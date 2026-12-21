import type { IncomingMessage, ServerResponse } from 'http';
import fs from 'fs';
import path from 'path';
import { performLiveWebSearch } from './web-search';

export interface GeminiChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface GeminiSource {
  title: string;
  url: string;
  domain: string;
}

export interface UnifiedAiChatResponse {
  configured: boolean;
  provider?: 'gemini' | 'openai' | 'anthropic' | 'groq' | 'openrouter';
  answer?: string;
  sources?: GeminiSource[];
  model?: string;
  error?: string;
}

const PHOENIX_SYSTEM_INSTRUCTION = `You are Phoenix AI, the helpful, concise conversational assistant built into the official website of Team Phoenix (SAEINDIA Collegiate Chapter 2005-TN) at Mepco Schlenk Engineering College (Autonomous), Sivakasi, Tamil Nadu, India.

Verified Team Phoenix facts (2026-2027 ratified council & structure):
- Motto: "Rebuild. Reinvent. Rise." | Official Contact: teamphoenix@mepcoeng.ac.in
- Level 00 (Faculty Advisory): Dr. J. Thanikachalam (Faculty Coordinator & Senior Advisor, Dept. of Mechanical Engineering).
- Level 01 (Chairperson): Akhilesh V S (Student Chairperson & Technical Review Lead).
- Level 02 (Executive Wing): Prabhakaran S (Executive Chair), Haridev S D (Vice Chairperson), Hasiq Fiyas R (Head of Operations).
- Level 03 Wings:
  * Secretariat: Kaliyappan K (Secretary), Saravana Guru M (Joint Secretary).
  * Technical Affairs: Navena R (Head of Technical Affairs / Team Captain) overseeing 3 chartered divisions: Phoenix Aeris (UAVs/aerial robotics/NIDAR), Phoenix Velocis (all-terrain & track vehicles/BAJA SAEINDIA), Phoenix Ignis (RC, CAD/simulation & beginner prototyping).
  * R&D & Programs: Arangamal Sriram V (Program Chair & R&D Lead, Dept. of EEE) with Nirupama V (Reception Chair) reporting under him.
  * Finance & Assets: Sri Ram S R (Treasurer), Shyam Sankar M (Head of Finance), Jivin M S (Head of Resource Management).
  * Human Capital & PR: Kavipriya M (Head of Human Capital), Kishore B (Membership Chair), Kishore B (Head of External Relations, Dept. of Electrical & Electronics Engineering), Udhayakumar S (Publicity Chair).
- Active Projects & Arenas: 2027 BAJA SAEINDIA ATV (Velocis), NIDAR 2027 Dual-UAV autonomy & compliant Perching UAV (Aeris), VISTAAR & SYNTRA Autonomous Ground Vehicle (AGV), AgriFlex Bio-Exosuit (R&D).
- Governance: Governed by a 13-Chapter Official Charter (Preamble p.11; PDR/CDR design gates & mandatory PPE under Chapter IX; Official Oath of Office under Chapter X Sec 11; Ethics & Vote of No Confidence protocols). Students from all branches can apply on the Student Recruitment page. Corporate sponsorships use Sponsorship_TP.pdf on Partnerships.

Behavior rules:
- Answer naturally, accurately, and concisely—never invent unverified Team Phoenix officer details.
- For general/external questions (weather, science, coding, engineering salaries, news, comparisons), use provided web search context (or Google Search grounding) to give direct, up-to-date, sensible answers formatted with crisp paragraphs and clean bullet points.`;

function readEnvFileMap(): Record<string, string> {
  const map: Record<string, string> = {};
  try {
    const envPath = path.resolve(process.cwd(), '.env');
    if (fs.existsSync(envPath)) {
      const content = fs.readFileSync(envPath, 'utf-8');
      for (const line of content.split(/\r?\n/)) {
        const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.+)\s*$/);
        if (match && match[1] && match[2]) {
          map[match[1]] = match[2].replace(/^['"]|['"]$/g, '').trim();
        }
      }
    }
  } catch {
    // ignore file errors
  }
  return map;
}

function getEnvKey(fileEnv: Record<string, string>, ...names: string[]): string | undefined {
  for (const name of names) {
    const val = process.env[name] || fileEnv[name];
    if (val && val.trim()) return val.trim();
  }
  return undefined;
}

async function tryGemini(
  apiKey: string,
  question: string,
  history: GeminiChatMessage[]
): Promise<UnifiedAiChatResponse | null> {
  const contents = [
    ...history.slice(-8).map((msg) => ({
      role: msg.role,
      parts: [{ text: msg.text }]
    })),
    {
      role: 'user' as const,
      parts: [{ text: question }]
    }
  ];

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 14000);
  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: PHOENIX_SYSTEM_INSTRUCTION }] },
          contents,
          tools: [{ google_search: {} }],
          generationConfig: { temperature: 0.4, maxOutputTokens: 700 }
        })
      }
    );
    if (!res.ok) return null;

    const data = (await res.json()) as {
      candidates?: Array<{
        content?: { parts?: Array<{ text?: string }> };
        groundingMetadata?: {
          groundingChunks?: Array<{ web?: { uri?: string; title?: string } }>;
        };
      }>;
    };

    const candidate = data.candidates?.[0];
    const text = (candidate?.content?.parts || []).map((p) => p.text || '').join('').trim();
    if (!text) return null;

    const seenUrls = new Set<string>();
    const sources: GeminiSource[] = [];
    for (const chunk of candidate?.groundingMetadata?.groundingChunks || []) {
      const url = chunk.web?.uri;
      if (!url || seenUrls.has(url)) continue;
      seenUrls.add(url);
      let domain = 'web';
      try {
        domain = new URL(url).hostname.replace(/^www\./, '');
      } catch {
        // default
      }
      sources.push({ title: chunk.web?.title || domain, url, domain });
    }

    return {
      configured: true,
      provider: 'gemini',
      answer: text,
      sources: sources.slice(0, 4),
      model: 'gemini-2.5-flash'
    };
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function tryOpenAICompatible(opts: {
  provider: 'openai' | 'groq' | 'openrouter';
  endpoint: string;
  apiKey: string;
  model: string;
  question: string;
  history: GeminiChatMessage[];
  webContextText: string;
  webSources: GeminiSource[];
}): Promise<UnifiedAiChatResponse | null> {
  const systemText = opts.webContextText
    ? `${PHOENIX_SYSTEM_INSTRUCTION}\n\nLive web search context for this query:\n${opts.webContextText}`
    : PHOENIX_SYSTEM_INSTRUCTION;

  const messages = [
    { role: 'system', content: systemText },
    ...opts.history.slice(-8).map((m) => ({
      role: m.role === 'model' ? 'assistant' : 'user',
      content: m.text
    })),
    { role: 'user', content: opts.question }
  ];

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 14000);
  try {
    const res = await fetch(opts.endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${opts.apiKey}`
      },
      signal: controller.signal,
      body: JSON.stringify({
        model: opts.model,
        messages,
        temperature: 0.4,
        max_tokens: 700
      })
    });
    if (!res.ok) return null;

    const data = (await res.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    const text = data.choices?.[0]?.message?.content?.trim();
    if (!text) return null;

    return {
      configured: true,
      provider: opts.provider,
      answer: text,
      sources: opts.webSources.slice(0, 4),
      model: opts.model
    };
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function tryAnthropicClaude(
  apiKey: string,
  question: string,
  history: GeminiChatMessage[],
  webContextText: string,
  webSources: GeminiSource[]
): Promise<UnifiedAiChatResponse | null> {
  const systemText = webContextText
    ? `${PHOENIX_SYSTEM_INSTRUCTION}\n\nLive web search context for this query:\n${webContextText}`
    : PHOENIX_SYSTEM_INSTRUCTION;

  const messages = [
    ...history.slice(-8).map((m) => ({
      role: m.role === 'model' ? ('assistant' as const) : ('user' as const),
      content: m.text
    })),
    { role: 'user' as const, content: question }
  ];

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 14000);
  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      signal: controller.signal,
      body: JSON.stringify({
        model: 'claude-3-5-haiku-latest',
        max_tokens: 700,
        temperature: 0.4,
        system: systemText,
        messages
      })
    });
    if (!res.ok) return null;

    const data = (await res.json()) as {
      content?: Array<{ type?: string; text?: string }>;
    };
    const text = (data.content || [])
      .filter((c) => c.type === 'text')
      .map((c) => c.text || '')
      .join('')
      .trim();
    if (!text) return null;

    return {
      configured: true,
      provider: 'anthropic',
      answer: text,
      sources: webSources.slice(0, 4),
      model: 'claude-3-5-haiku-latest'
    };
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function queryGeminiBackend(
  question: string,
  history: GeminiChatMessage[] = []
): Promise<UnifiedAiChatResponse> {
  const cleanQ = question.trim();
  const fileEnv = readEnvFileMap();

  const geminiKey = getEnvKey(fileEnv, 'GEMINI_API_KEY', 'GOOGLE_GENERATIVE_AI_API_KEY', 'GOOGLE_API_KEY');
  const openaiKey = getEnvKey(fileEnv, 'OPENAI_API_KEY');
  const anthropicKey = getEnvKey(fileEnv, 'ANTHROPIC_API_KEY');
  const groqKey = getEnvKey(fileEnv, 'GROQ_API_KEY');
  const openrouterKey = getEnvKey(fileEnv, 'OPENROUTER_API_KEY');

  const hasAnyProvider = !!(geminiKey || openaiKey || anthropicKey || groqKey || openrouterKey);
  if (!hasAnyProvider) {
    return { configured: false };
  }

  // 1. Try Google Gemini 2.5 Flash first (built-in Google Search grounding)
  if (geminiKey) {
    const geminiOut = await tryGemini(geminiKey, cleanQ, history);
    if (geminiOut) return geminiOut;
  }

  // 2. Fetch live web context once so ChatGPT / Claude / Groq / OpenRouter have fresh search grounding
  let webContextText = '';
  let webSources: GeminiSource[] = [];
  if (openaiKey || anthropicKey || groqKey || openrouterKey) {
    try {
      const hits = await performLiveWebSearch(cleanQ);
      if (hits.length > 0) {
        webSources = hits.slice(0, 4).map((h) => ({ title: h.title, url: h.url, domain: h.domain }));
        webContextText = hits
          .slice(0, 4)
          .map((h, i) => `[${i + 1}] ${h.title} (${h.domain}): ${h.snippet}`)
          .join('\n');
      }
    } catch {
      // continue without extra web context
    }
  }

  // 3. Try OpenAI (ChatGPT - gpt-4o-mini)
  if (openaiKey) {
    const openaiOut = await tryOpenAICompatible({
      provider: 'openai',
      endpoint: 'https://api.openai.com/v1/chat/completions',
      apiKey: openaiKey,
      model: 'gpt-4o-mini',
      question: cleanQ,
      history,
      webContextText,
      webSources
    });
    if (openaiOut) return openaiOut;
  }

  // 4. Try Anthropic Claude (claude-3-5-haiku-latest)
  if (anthropicKey) {
    const claudeOut = await tryAnthropicClaude(anthropicKey, cleanQ, history, webContextText, webSources);
    if (claudeOut) return claudeOut;
  }

  // 5. Try Groq (llama-3.3-70b-versatile)
  if (groqKey) {
    const groqOut = await tryOpenAICompatible({
      provider: 'groq',
      endpoint: 'https://api.groq.com/openai/v1/chat/completions',
      apiKey: groqKey,
      model: 'llama-3.3-70b-versatile',
      question: cleanQ,
      history,
      webContextText,
      webSources
    });
    if (groqOut) return groqOut;
  }

  // 6. Try OpenRouter
  if (openrouterKey) {
    const orOut = await tryOpenAICompatible({
      provider: 'openrouter',
      endpoint: 'https://openrouter.ai/api/v1/chat/completions',
      apiKey: openrouterKey,
      model: 'google/gemini-2.0-flash-001',
      question: cleanQ,
      history,
      webContextText,
      webSources
    });
    if (orOut) return orOut;
  }

  return { configured: true, error: 'All configured AI providers failed or timed out' };
}

export default async function handler(
  req: IncomingMessage & { body?: any },
  res: ServerResponse
) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.end(JSON.stringify({ configured: false, error: 'Method Not Allowed' }));
    return;
  }

  let payload: { question?: string; history?: GeminiChatMessage[] } = {};
  if (req.body && typeof req.body === 'object') {
    payload = req.body;
  } else {
    const chunks: Buffer[] = [];
    for await (const chunk of req) {
      chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
    }
    try {
      payload = JSON.parse(Buffer.concat(chunks).toString('utf-8') || '{}');
    } catch {
      payload = {};
    }
  }

  const question = (payload.question || '').trim();
  if (!question) {
    res.statusCode = 400;
    res.end(JSON.stringify({ configured: false, error: 'Question required' }));
    return;
  }

  const result = await queryGeminiBackend(question, payload.history || []);
  res.statusCode = 200;
  res.end(JSON.stringify(result));
}
