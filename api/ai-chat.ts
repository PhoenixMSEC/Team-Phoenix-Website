import type { IncomingMessage, ServerResponse } from 'http';
import fs from 'fs';
import path from 'path';

export interface GeminiChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface GeminiSource {
  title: string;
  url: string;
  domain: string;
}

export interface GeminiChatResponse {
  configured: boolean;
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
- Answer naturally, accurately, and concisely like Gemini—never invent unverified Team Phoenix officer details.
- For general/external questions (weather, science, coding, engineering salaries, news, comparisons), use Google Search grounding to give direct, up-to-date, sensible answers with clear formatting (short lead paragraph + clean bullet points).`;

function resolveGeminiKey(): string | undefined {
  const fromProcess =
    process.env.GEMINI_API_KEY ||
    process.env.GOOGLE_GENERATIVE_AI_API_KEY ||
    process.env.GOOGLE_API_KEY;
  if (fromProcess && fromProcess.trim()) return fromProcess.trim();

  try {
    const envPath = path.resolve(process.cwd(), '.env');
    if (fs.existsSync(envPath)) {
      const content = fs.readFileSync(envPath, 'utf-8');
      for (const line of content.split(/\r?\n/)) {
        const match = line.match(/^\s*(GEMINI_API_KEY|GOOGLE_GENERATIVE_AI_API_KEY|GOOGLE_API_KEY)\s*=\s*(.+)\s*$/);
        if (match && match[2]) {
          return match[2].replace(/^['"]|['"]$/g, '').trim();
        }
      }
    }
  } catch {
    // ignore file errors
  }
  return undefined;
}

export async function queryGeminiBackend(
  question: string,
  history: GeminiChatMessage[] = []
): Promise<GeminiChatResponse> {
  const apiKey = resolveGeminiKey();
  if (!apiKey) {
    return { configured: false };
  }

  const contents = [
    ...history.slice(-8).map((msg) => ({
      role: msg.role,
      parts: [{ text: msg.text }]
    })),
    {
      role: 'user' as const,
      parts: [{ text: question.trim() }]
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
          systemInstruction: {
            parts: [{ text: PHOENIX_SYSTEM_INSTRUCTION }]
          },
          contents,
          tools: [{ google_search: {} }],
          generationConfig: {
            temperature: 0.4,
            maxOutputTokens: 700
          }
        })
      }
    );

    if (!res.ok) {
      return { configured: true, error: `Gemini HTTP ${res.status}` };
    }

    const data = (await res.json()) as {
      candidates?: Array<{
        content?: { parts?: Array<{ text?: string }> };
        groundingMetadata?: {
          groundingChunks?: Array<{ web?: { uri?: string; title?: string } }>;
        };
      }>;
    };

    const candidate = data.candidates?.[0];
    const text = (candidate?.content?.parts || [])
      .map((p) => p.text || '')
      .join('')
      .trim();

    if (!text) {
      return { configured: true, error: 'Empty Gemini response' };
    }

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
        // keep default
      }
      sources.push({
        title: chunk.web?.title || domain,
        url,
        domain
      });
    }

    return {
      configured: true,
      answer: text,
      sources: sources.slice(0, 4),
      model: 'gemini-2.5-flash'
    };
  } catch (err: any) {
    return { configured: true, error: err?.message || 'Gemini request failed' };
  } finally {
    clearTimeout(timer);
  }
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
