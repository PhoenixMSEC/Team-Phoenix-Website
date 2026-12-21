import { CHARTER_CHAPTERS, CHARTER_METADATA, CHARTER_PREAMBLE, CharterChapter, CharterSection } from '../data/charterData';
import { OFFICE_BEARER_ROLES } from '../data/officeBearersData';
import { CAREER_ROLES_DATA } from '../data/careers';
import { PROJECTS_DATA } from '../data/projects';
import { DIVISIONS_DATA } from '../data/divisions';
import { SPONSORSHIP_LEVELS } from '../data/partnerships';
import { ORGANIZATION_CONFIG } from '../data/organization';

export interface CharterCitation {
  chapterId: string;
  chapterRoman: string;
  chapterTitle: string;
  sectionNumber: string;
  sectionTitle: string;
  excerpt: string;
  score: number;
}

export interface CharterAnswerResult {
  headline: string;
  summary: string;
  bullets: string[];
  citations: CharterCitation[];
  needsExternalAI?: boolean;
  handoffPrompt?: string;
}

export interface AssistantAction {
  label: string;
  path?: string;
  openOrgChart?: boolean;
  externalUrl?: string;
  downloadUrl?: string;
  downloadFilename?: string;
}

export interface WebSourceCitation {
  title: string;
  url: string;
  domain: string;
  snippet?: string;
}

export interface ConversationTurn {
  sender: 'user' | 'assistant';
  markdown: string;
}

export interface SiteAssistantReply {
  markdown: string;
  sourceLabel?: string;
  webSources?: WebSourceCitation[];
  actions?: AssistantAction[];
  isWebResult?: boolean;
  poweredBy?: 'gemini' | 'openai' | 'anthropic' | 'phoenix' | 'web';
  headline?: string;
  summary?: string;
  bullets?: string[];
  sources?: string[];
  needsExternalAI?: boolean;
}

const STOP_WORDS = new Set([
  'the', 'is', 'a', 'an', 'of', 'in', 'on', 'for', 'to', 'and', 'or', 'how', 'what',
  'who', 'when', 'where', 'why', 'which', 'can', 'does', 'do', 'are', 'about', 'under',
  'with', 'by', 'from', 'tell', 'me', 'explain', 'team', 'phoenix', 'charter', 'student',
  'give', 'show', 'please', 'much', 'many', 'today', 'now', 'current', 'currently', 'there',
  'this', 'that', 'these', 'those', 'will', 'would', 'could', 'should', 'find', 'get',
  'download', 'open', 'view', 'pdf', 'file', 'document'
]);

const SYNONYM_MAP: Record<string, string[]> = {
  lead: ['chairperson', 'captain', 'coordinator', 'leadership', 'executive', 'head'],
  head: ['chairperson', 'captain', 'faculty', 'coordinator', 'director'],
  president: ['chairperson', 'executive'],
  join: ['membership', 'admission', 'induction', 'recruitment', 'probationary', 'eligibility'],
  recruit: ['membership', 'admission', 'induction', 'careers', 'openings'],
  money: ['financial', 'treasurer', 'budget', 'sponsorship', 'procurement', 'audit'],
  fund: ['financial', 'funds', 'treasurer', 'sponsorship', 'grants'],
  budget: ['financial', 'treasurer', 'budgeting', 'expenditure', 'procurement'],
  sponsor: ['sponsorship', 'branding', 'partnerships', 'prospectus', 'mous'],
  safety: ['ppe', 'goggles', 'gloves', 'helmets', 'negligence', 'testing', 'compliance'],
  drone: ['aeris', 'uav', 'aerial', 'flight', 'avionics', 'nidar'],
  uav: ['aeris', 'drone', 'aerial', 'avionics', 'nidar'],
  car: ['velocis', 'vehicle', 'baja', 'formula', 'chassis', 'powertrain'],
  baja: ['velocis', 'vehicle', 'automotive', 'chassis'],
  rc: ['ignis', 'foundation', 'prototyping', 'beginner'],
  vote: ['voting', 'quorum', 'gbm', 'election', 'confidence'],
  election: ['elections', 'appointment', 'oath', 'transition', 'succession'],
  punish: ['discipline', 'disciplinary', 'misconduct', 'impeachment', 'suspension', 'whistleblower'],
  complaint: ['grievance', 'whistleblower', 'mediation', 'retaliation', 'ethics'],
  oath: ['affirm', 'commitment', 'assumption'],
  review: ['pdr', 'cdr', 'design', 'captain', 'technical'],
  chart: ['hierarchy', 'organizational', 'structure', 'governance', 'advisory']
};

function tokenizeQuery(input: string): string[] {
  const rawTokens = input
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length > 1 && !STOP_WORDS.has(t));

  const expanded = new Set<string>(rawTokens);
  rawTokens.forEach((tok) => {
    Object.entries(SYNONYM_MAP).forEach(([key, syns]) => {
      if (tok.includes(key) || syns.some((s) => tok.includes(s))) {
        syns.forEach((s) => expanded.add(s));
        expanded.add(key);
      }
    });
  });

  return Array.from(expanded);
}

function getCoreKeywords(input: string): string[] {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length > 2 && !STOP_WORDS.has(t));
}

function sectionToSearchText(chapter: CharterChapter, section: CharterSection): string {
  const subText = (section.subsections || [])
    .map((s) => `${s.title} ${s.items.join(' ')}`)
    .join(' ');
  return `${chapter.roman} ${chapter.title} ${chapter.subtitle} ${chapter.summary} ${section.number} ${section.title} ${section.content.join(' ')} ${subText}`.toLowerCase();
}

function shortenSentence(text: string, maxLen = 200): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const cut = clean.slice(0, maxLen);
  const lastPeriod = cut.lastIndexOf('.');
  if (lastPeriod > 60) return cut.slice(0, lastPeriod + 1);
  const lastSpace = cut.lastIndexOf(' ');
  return `${cut.slice(0, lastSpace > 40 ? lastSpace : maxLen)}…`;
}

function cleanWebText(text: string): string {
  return text
    .replace(/\[\d+\]/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

export function buildExternalAiUrls(question: string): {
  gemini: string;
  chatgpt: string;
  claude: string;
  perplexity: string;
} {
  const q = question.trim();
  const enc = encodeURIComponent(q);
  return {
    gemini: `https://gemini.google.com/app`,
    chatgpt: `https://chatgpt.com/?q=${enc}`,
    claude: `https://claude.ai/new?q=${enc}`,
    perplexity: `https://www.perplexity.ai/search?q=${enc}`
  };
}

export function answerCharterQuestion(question: string): CharterAnswerResult {
  const trimmed = question.trim();
  if (!trimmed) {
    return {
      headline: 'Ask anything about the Team Phoenix Charter',
      summary: 'Query any rule across all 13 Charter chapters — governance, divisions, PDR/CDR, elections, or discipline.',
      bullets: [
        'Leadership roles & Chairperson / Captain authority (Chapters III & V)',
        'Phoenix Aeris, Velocis & Ignis mandates (Chapters I & IV)',
        'PDR/CDR design reviews, safety PPE & IP rules (Chapter IX)'
      ],
      citations: []
    };
  }

  const lowerQ = trimmed.toLowerCase();

  if (
    (lowerQ.includes('student') || lowerQ.includes('who')) &&
    (lowerQ.includes('lead') || lowerQ.includes('chair') || lowerQ.includes('head') || lowerQ.includes('captain') || lowerQ.includes('advisor'))
  ) {
    const ch3 = CHARTER_CHAPTERS.find((c) => c.id === 'chapter-3')!;
    const ch5 = CHARTER_CHAPTERS.find((c) => c.id === 'chapter-5')!;
    return {
      headline: 'Student Chairperson Akhilesh V S leads Team Phoenix under Faculty Advisor Dr. J. Thanikachalam',
      summary:
        'Under Chapters III & V of the Charter and the ratified 2026–2027 council, governance flows from faculty mentorship through the Student Chairperson to technical and operational directors:',
      bullets: [
        'Faculty Coordinator & Senior Advisor: Dr. J. Thanikachalam (Faculty Advisory Board)',
        'Student Chairperson & Technical Review Lead: Akhilesh V S (Highest student executive authority)',
        'Executive Chair & Vice Chairperson: Prabhakaran S & Haridev S D (alongside Head of Operations Hasiq Fiyas R)',
        'Team Captain / Head of Technical Affairs: Navena R (Highest student technical authority across Aeris, Velocis & Ignis)'
      ],
      citations: [
        {
          chapterId: ch3.id,
          chapterRoman: ch3.roman,
          chapterTitle: ch3.title,
          sectionNumber: 'Section 1–4',
          sectionTitle: 'Six-Tier Hierarchy & Office Bearers',
          excerpt: 'Student Chairperson is the highest student executive authority coordinating between Faculty Advisory Board and teams.',
          score: 98
        },
        {
          chapterId: ch5.id,
          chapterRoman: ch5.roman,
          chapterTitle: ch5.title,
          sectionNumber: 'Section 1–3',
          sectionTitle: 'Office of the Captain',
          excerpt: 'The Captain serves as the highest student technical authority across Aeris, Velocis, and Ignis.',
          score: 95
        }
      ]
    };
  }

  if (lowerQ.includes('preamble') || lowerQ.includes('motto') || lowerQ.includes('rebuild')) {
    const ch1 = CHARTER_CHAPTERS[0];
    return {
      headline: `Motto: "${CHARTER_METADATA.motto}" (Founding Preamble & Chapter I)`,
      summary:
        'The Charter establishes Team Phoenix as a student-driven engineering ecosystem under SAEINDIA Collegiate Club at Mepco Schlenk Engineering College.',
      bullets: [
        'Rebuild: Resilience through adversity, perseverance, and iterative engineering refinement.',
        'Reinvent: Continuous innovation across aerial systems, mobility, embedded tech, and simulation.',
        'Rise: Ascending to regional, national, and international competitions with ethical integrity.'
      ],
      citations: [
        {
          chapterId: ch1.id,
          chapterRoman: ch1.roman,
          chapterTitle: ch1.title,
          sectionNumber: 'Section 6–14',
          sectionTitle: 'Motto, Headquarters & Language',
          excerpt: CHARTER_PREAMBLE.text,
          score: 100
        }
      ]
    };
  }

  const tokens = tokenizeQuery(trimmed);
  const scored: { cit: CharterCitation; sec: CharterSection }[] = [];

  CHARTER_CHAPTERS.forEach((chapter) => {
    chapter.sections.forEach((sec) => {
      const haystack = sectionToSearchText(chapter, sec);
      let score = 0;

      if (haystack.includes(lowerQ)) score += 14;
      tokens.forEach((tok) => {
        if (sec.title.toLowerCase().includes(tok)) score += 5;
        if (chapter.title.toLowerCase().includes(tok)) score += 3;
        if (haystack.includes(tok)) score += 2;
      });

      if (score >= 4) {
        const subItem = sec.subsections?.[0]?.items?.[0];
        const excerpt = sec.content[0] || subItem || chapter.summary;
        scored.push({
          cit: {
            chapterId: chapter.id,
            chapterRoman: chapter.roman,
            chapterTitle: chapter.title,
            sectionNumber: sec.number,
            sectionTitle: sec.title,
            excerpt,
            score
          },
          sec
        });
      }
    });
  });

  scored.sort((a, b) => b.cit.score - a.cit.score);
  const top = scored.slice(0, 3);

  if (top.length === 0) {
    return {
      headline: 'Team Phoenix Official Charter (V1.0 · 13 Chapters · 268 Pages)',
      summary:
        'You can open or download the full 268-page ratified Charter PDF or browse all 13 chapters directly in the inline reader.',
      bullets: [
        'Chapters I–III: Formation, Vision & Executive Organizational Structure',
        'Chapters IV–VI: Divisional Structure (Aeris, Velocis, Ignis), Captain Authority & Membership',
        'Chapters VII–XIII: Meetings, Finances, Technical PDR/CDR & Safety PPE, Elections, Ethics & Ratification'
      ],
      citations: []
    };
  }

  const primary = top[0];
  const bullets: string[] = [];

  primary.sec.content.forEach((p) => {
    p.split(/(?<=\.)\s+/).forEach((sent) => {
      if (sent.trim().length > 20 && bullets.length < 3) {
        bullets.push(shortenSentence(sent, 155));
      }
    });
  });

  if (primary.sec.subsections) {
    primary.sec.subsections.forEach((sub) => {
      sub.items.forEach((it) => {
        if (bullets.length < 4) bullets.push(shortenSentence(it, 155));
      });
    });
  }

  return {
    headline: `Chapter ${primary.cit.chapterRoman} (${primary.cit.sectionNumber}): ${primary.cit.sectionTitle}`,
    summary: shortenSentence(primary.sec.content[0] || primary.cit.excerpt, 200),
    bullets: bullets.slice(0, 4),
    citations: top.map((t) => t.cit)
  };
}

// ---------- Multi-AI Agent Backend Integration (Gemini / ChatGPT / Claude / Groq / OpenRouter) ----------

async function tryServerAiAgents(
  question: string,
  history: ConversationTurn[]
): Promise<SiteAssistantReply | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 14500);

  try {
    const res = await fetch('/api/ai-chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        question,
        history: history.map((m) => ({
          role: m.sender === 'user' ? 'user' : 'model',
          text: m.markdown
        }))
      })
    });

    const ct = res.headers.get('content-type') || '';
    if (!res.ok || !ct.includes('application/json')) return null;

    const data = (await res.json()) as {
      configured?: boolean;
      provider?: 'gemini' | 'openai' | 'anthropic' | 'groq' | 'openrouter';
      answer?: string;
      sources?: { title: string; url: string; domain: string }[];
    };

    if (!data.configured || !data.answer) return null;

    const lower = question.toLowerCase();
    const actions: AssistantAction[] = [];
    if (lower.includes('charter') || lower.includes('bylaw') || lower.includes('constitution')) {
      actions.push({
        label: 'Download Charter PDF',
        downloadUrl: CHARTER_METADATA.pdfPath,
        downloadFilename: 'Team-Phoenix-Charter-V1.0.pdf'
      });
      actions.push({ label: 'Official Charter', path: '/charter' });
    } else if (lower.includes('prospectus') || lower.includes('sponsor')) {
      actions.push({
        label: 'Download Prospectus PDF',
        downloadUrl: '/assets/docs/Sponsorship_TP.pdf',
        downloadFilename: 'Team-Phoenix-Sponsorship-Prospectus.pdf'
      });
      actions.push({ label: 'Partnerships', path: '/partnerships' });
    } else if (lower.includes('org') || lower.includes('hierarchy') || lower.includes('crew') || lower.includes('lead')) {
      actions.push({ label: 'Organizational Chart', openOrgChart: true });
      actions.push({ label: 'The Crew', path: '/crew' });
    } else if (lower.includes('join') || lower.includes('recruit')) {
      actions.push({ label: 'Student Recruitment', path: '/careers' });
    }

    return {
      markdown: data.answer,
      webSources: (data.sources || []).map((s) => ({
        title: s.title,
        url: s.url,
        domain: s.domain
      })),
      actions: actions.length > 0 ? actions : undefined,
      poweredBy: data.provider === 'openai' || data.provider === 'anthropic' ? data.provider : 'gemini'
    };
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

// ---------- Deterministic Helpers (Math, Date/Time, Live Weather, Dictionary) ----------

function tryUnitConversion(input: string): string | null {
  const m = input
    .toLowerCase()
    .replace(/°/g, '')
    .match(
      /(?:convert\s+|what is\s+)?(-?\d+(?:\.\d+)?)\s*(km\/h|kmph|kph|m\/s|mps|mph|c|celsius|f|fahrenheit|kg|lbs?|pounds?|hp|kw|nm|ft-lb|mm|cm|m|in|inch|inches|ft|feet)\s+(?:to|in|into)\s+(km\/h|kmph|kph|m\/s|mps|mph|c|celsius|f|fahrenheit|kg|lbs?|pounds?|hp|kw|nm|ft-lb|mm|cm|m|in|inch|inches|ft|feet)\b/i
    );
  if (!m) return null;

  const val = parseFloat(m[1]);
  const norm = (u: string) => {
    if (u === 'kmph' || u === 'kph') return 'km/h';
    if (u === 'mps') return 'm/s';
    if (u === 'celsius') return 'c';
    if (u === 'fahrenheit') return 'f';
    if (u === 'lb' || u === 'pound' || u === 'pounds') return 'lbs';
    if (u === 'inch' || u === 'inches') return 'in';
    if (u === 'feet') return 'ft';
    return u;
  };
  const from = norm(m[2]);
  const to = norm(m[3]);
  if (from === to || Number.isNaN(val)) return null;

  const fmt = (n: number) => Number(n.toFixed(4));
  let out: number | null = null;

  // Speed -> base m/s
  const speedToMs: Record<string, number> = { 'm/s': 1, 'km/h': 1 / 3.6, mph: 0.44704 };
  if (from in speedToMs && to in speedToMs) {
    out = (val * speedToMs[from]) / speedToMs[to];
  }
  // Temperature
  if (from === 'c' && to === 'f') out = (val * 9) / 5 + 32;
  if (from === 'f' && to === 'c') out = ((val - 32) * 5) / 9;
  // Mass
  if (from === 'kg' && to === 'lbs') out = val * 2.20462262;
  if (from === 'lbs' && to === 'kg') out = val / 2.20462262;
  // Power
  if (from === 'hp' && to === 'kw') out = val * 0.74569987;
  if (from === 'kw' && to === 'hp') out = val / 0.74569987;
  // Torque
  if (from === 'nm' && to === 'ft-lb') out = val * 0.73756215;
  if (from === 'ft-lb' && to === 'nm') out = val / 0.73756215;
  // Length -> base meters
  const lenToM: Record<string, number> = { mm: 0.001, cm: 0.01, m: 1, in: 0.0254, ft: 0.3048 };
  if (from in lenToM && to in lenToM) {
    out = (val * lenToM[from]) / lenToM[to];
  }

  if (out === null) return null;
  return `${val} ${m[2]} = **${fmt(out)} ${m[3]}**`;
}

function trySimpleMath(input: string): string | null {
  const unitAns = tryUnitConversion(input);
  if (unitAns) return unitAns;

  const sqrtMatch = input.toLowerCase().match(/(?:square root|sqrt)\s+(?:of\s+)?(\d+(?:\.\d+)?)/i);
  if (sqrtMatch) {
    const n = parseFloat(sqrtMatch[1]);
    if (n >= 0) return `√${n} = **${Number(Math.sqrt(n).toFixed(6))}**`;
  }

  const cleaned = input
    .toLowerCase()
    .replace(/^(what is|calculate|compute|evaluate|solve)\s+/i, '')
    .replace(/\?+$/, '')
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/\^/g, '**')
    .replace(/\bplus\b/g, '+')
    .replace(/\bminus\b/g, '-')
    .replace(/\btimes\b|\bmultiplied by\b/g, '*')
    .replace(/\bdivided by\b/g, '/')
    .trim();

  const pctMatch = cleaned.match(/^(\d+(?:\.\d+)?)\s*%\s*of\s*(\d+(?:\.\d+)?)$/);
  if (pctMatch) {
    const val = (parseFloat(pctMatch[1]) / 100) * parseFloat(pctMatch[2]);
    return `${pctMatch[1]}% of ${pctMatch[2]} is **${Number(val.toFixed(6))}**.`;
  }

  if (!/^[\d\s+\-*/().]+$/.test(cleaned) || !/\d/.test(cleaned) || !/[+\-*/]/.test(cleaned)) {
    return null;
  }

  try {
    const result = new Function(`"use strict"; return (${cleaned});`)();
    if (typeof result === 'number' && Number.isFinite(result)) {
      return `\`${cleaned.replace(/\*\*/g, '^')}\` = **${Number(result.toFixed(8))}**`;
    }
  } catch {
    return null;
  }
  return null;
}

function tryDateTime(input: string): SiteAssistantReply | null {
  const lower = input.toLowerCase().trim();
  const isTimeQuery = /\b(what time|current time|time now|time in india)\b/i.test(lower);
  const isDateQuery = /\b(what day|today'?s date|what date|date today|what is the date)\b/i.test(lower);

  if (!isTimeQuery && !isDateQuery) return null;

  const now = new Date();
  const formattedDate = now.toLocaleDateString('en-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  const formattedTime = now.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  });

  if (isTimeQuery && !isDateQuery) {
    return {
      markdown: `It is currently **${formattedTime}** (${formattedDate}).`,
      poweredBy: 'phoenix'
    };
  }
  return {
    markdown: `Today is **${formattedDate}** (${formattedTime} local time).`,
    poweredBy: 'phoenix'
  };
}

function wmoWeatherDescription(code: number): string {
  if (code === 0) return 'Clear sky';
  if (code === 1) return 'Mainly clear';
  if (code === 2) return 'Partly cloudy';
  if (code === 3) return 'Overcast';
  if (code === 45 || code === 48) return 'Foggy';
  if ([51, 53, 55, 56, 57].includes(code)) return 'Light drizzle';
  if ([61, 63, 65, 66, 67].includes(code)) return 'Rain';
  if ([71, 73, 75, 77].includes(code)) return 'Snow';
  if ([80, 81, 82].includes(code)) return 'Rain showers';
  if ([95, 96, 99].includes(code)) return 'Thunderstorm';
  return 'Mixed conditions';
}

async function tryLiveWeather(input: string): Promise<SiteAssistantReply | null> {
  const lower = input.toLowerCase();
  const isWeatherQuery = /\b(weather|temperature|forecast|rain|raining|humidity|climate)\b/i.test(lower);
  if (!isWeatherQuery) return null;

  let cityQuery = '';
  const inMatch = input.match(/\b(?:in|at|for|of)\s+([a-zA-Z\s]{2,32}?)(?:\s+(?:today|now|tonight|tomorrow)|\?|$)/i);
  if (inMatch && inMatch[1]) {
    const candidate = inMatch[1].trim().replace(/\b(the|today|now)\b/gi, '').trim();
    if (candidate.length >= 2) cityQuery = candidate;
  }

  let locationLabel = 'Sivakasi, Tamil Nadu';
  let lat = 9.524;
  let lon = 77.854;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5500);

  try {
    if (cityQuery) {
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityQuery)}&count=1&language=en&format=json`,
        { signal: controller.signal }
      );
      if (geoRes.ok) {
        const geo = (await geoRes.json()) as {
          results?: Array<{ name: string; admin1?: string; country?: string; latitude: number; longitude: number }>;
        };
        const hit = geo.results?.[0];
        if (hit) {
          lat = hit.latitude;
          lon = hit.longitude;
          locationLabel = [hit.name, hit.admin1, hit.country].filter(Boolean).join(', ');
        }
      }
    }

    const forecastUrl =
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
      `&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m` +
      `&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max` +
      `&forecast_days=1&timezone=auto`;

    const wRes = await fetch(forecastUrl, { signal: controller.signal });
    if (!wRes.ok) return null;

    const w = (await wRes.json()) as {
      current?: {
        temperature_2m: number;
        relative_humidity_2m: number;
        apparent_temperature: number;
        weather_code: number;
        wind_speed_10m: number;
      };
      daily?: {
        temperature_2m_max?: number[];
        temperature_2m_min?: number[];
        precipitation_probability_max?: number[];
      };
    };

    if (!w.current) return null;

    const cond = wmoWeatherDescription(w.current.weather_code);
    const high = w.daily?.temperature_2m_max?.[0];
    const low = w.daily?.temperature_2m_min?.[0];
    const rainProb = w.daily?.precipitation_probability_max?.[0];

    const bullets = [
      `- **Condition:** ${cond}`,
      `- **Temperature:** **${w.current.temperature_2m}°C** (feels like ${w.current.apparent_temperature}°C)`,
      high !== undefined && low !== undefined
        ? `- **Today's Range:** ${low}°C – ${high}°C${rainProb !== undefined ? ` · Rain probability: ${rainProb}%` : ''}`
        : undefined,
      `- **Humidity & Wind:** ${w.current.relative_humidity_2m}% humidity · ${w.current.wind_speed_10m} km/h wind`
    ].filter(Boolean) as string[];

    return {
      markdown: [
        `Here is the live weather for **${locationLabel}**${!cityQuery ? ' (campus default — ask *"weather in [city]"* for any other location)' : ''}:`,
        '',
        ...bullets
      ].join('\n'),
      webSources: [
        {
          title: 'Open-Meteo Live Weather',
          url: 'https://open-meteo.com/',
          domain: 'open-meteo.com'
        }
      ],
      isWebResult: true,
      poweredBy: 'web'
    };
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function tryDictionaryDefinition(input: string): Promise<SiteAssistantReply | null> {
  const match = input.match(/^(?:define|meaning of|what does\s+(.+?)\s+mean|definition of)\s+([a-zA-Z-]{2,32})\??$/i);
  const word = (match?.[1] || match?.[2] || '').trim().toLowerCase();
  if (!word) return null;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4000);
  try {
    const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`, {
      signal: controller.signal
    });
    if (!res.ok) return null;
    const data = (await res.json()) as Array<{
      word?: string;
      meanings?: Array<{
        partOfSpeech?: string;
        definitions?: Array<{ definition?: string; example?: string }>;
      }>;
    }>;
    const entry = data[0];
    if (!entry?.meanings?.length) return null;

    const bullets: string[] = [];
    entry.meanings.slice(0, 3).forEach((m) => {
      const def = m.definitions?.[0]?.definition;
      if (def) {
        bullets.push(`- **${m.partOfSpeech || 'Meaning'}:** ${def}`);
      }
    });
    if (bullets.length === 0) return null;

    return {
      markdown: [`**${entry.word || word}**`, '', ...bullets].join('\n'),
      isWebResult: true,
      poweredBy: 'web'
    };
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

// ---------- Complete Website Knowledge Index (Covers All Pages, Patrons, Mepco & Downloads) ----------

function resolveFollowupEntity(question: string, history: ConversationTurn[]): string {
  const lower = question.toLowerCase();
  const hasPronoun = /\b(he|him|his|she|her|they|their|them)\b/i.test(lower);
  if (!hasPronoun || history.length === 0) return question;

  const recentAssistant = [...history].reverse().find((m) => m.sender === 'assistant')?.markdown || '';
  const mentionedOfficer = OFFICE_BEARER_ROLES.find((r) =>
    recentAssistant.toLowerCase().includes(r.defaultName.toLowerCase())
  );
  if (mentionedOfficer) {
    return `${question} (${mentionedOfficer.defaultName})`;
  }
  return question;
}

function tryMepcoComprehensive(lower: string): SiteAssistantReply | null {
  // Specific verified Mepco leadership lookup (observed from official mepcoeng.ac.in / erp.mepcoeng.ac.in)
  if (lower.includes('nagaraj') && !lower.includes('kannada') && !lower.includes('actor')) {
    return {
      markdown: [
        '**Dr. P. Nagaraj** serves as **Professor & Head of the Department of Mechanical Engineering** at **Mepco Schlenk Engineering College (Autonomous), Sivakasi**—the home department of Team Phoenix.',
        '',
        '- **Academic Background:** B.E. (Mechanical Engineering) & M.E. (Industrial Engineering) from Madurai Kamaraj University; Ph.D. from Bharathiar University.',
        '- **Experience & Focus:** Over 25 years of teaching and research experience in Operations Research, Fuzzy Logic, and Inventory Control.',
        '- **Team Phoenix Connection:** Heads the Mechanical Engineering department hosting SAEINDIA Chapter No. 2005-TN and Team Phoenix workshops.'
      ].join('\n'),
      webSources: [
        {
          title: 'Mepco IRINS Profile — Dr. P. Nagaraj',
          url: 'https://mepcoeng.irins.org/profile/534194',
          domain: 'mepcoeng.irins.org'
        },
        {
          title: 'Mepco Official Website',
          url: 'https://www.mepcoeng.ac.in/',
          domain: 'mepcoeng.ac.in'
        }
      ],
      actions: [
        { label: 'Mepco Website', externalUrl: 'https://www.mepcoeng.ac.in/' },
        { label: 'The Crew', path: '/crew' }
      ],
      poweredBy: 'phoenix'
    };
  }

  if (lower.includes('arivazhagan') || (lower.includes('principal') && (lower.includes('mepco') || lower.length < 30))) {
    return {
      markdown: [
        '**Dr. S. Arivazhagan, M.E., Ph.D.** serves as the **Principal of Mepco Schlenk Engineering College (Autonomous), Sivakasi**.',
        '',
        '- **Academic Standing:** Over 35+ years of academic experience and member of IEEE/IETE/CSI/ISTE.',
        '- **Campus Contact:** `+91-4562-235103` (Office of the Principal, Mepco Schlenk Engineering College).'
      ].join('\n'),
      webSources: [
        {
          title: 'Office of the Principal — Mepco',
          url: 'https://www.mepcoeng.ac.in/administration/Principal.aspx',
          domain: 'mepcoeng.ac.in'
        }
      ],
      actions: [{ label: 'Mepco Website', externalUrl: 'https://www.mepcoeng.ac.in/' }],
      poweredBy: 'phoenix'
    };
  }

  if (!lower.includes('mepco') && !lower.includes('schlenk') && !lower.includes('sivakasi')) {
    return null;
  }

  // Specific sub-aspects of Mepco Schlenk Engineering College
  if (lower.includes('establish') || lower.includes('founded') || lower.includes('history') || lower.includes('when') || lower.includes('age') || lower.includes('year')) {
    return {
      markdown: [
        '**Mepco Schlenk Engineering College (Autonomous), Sivakasi** was established on **October 17, 1984** under **Mepco Schlenk Charities**.',
        '',
        '- **Status & Affiliation:** Attained **UGC Autonomous** status in **2013–14** and is permanently affiliated to **Anna University, Chennai**.',
        '- **Accreditations & Rankings:** Accredited with **NAAC "A" Grade**, **NBA Tier-I** across engineering programs, and ranked in the **NIRF 101–150 band**.',
        '- **SAEINDIA Milestones:** Chartered **SAEINDIA Collegiate Chapter No. 2005-TN** on **January 30, 2005** under the Department of Mechanical Engineering, winning **60+ national awards** across 2005–2020 before uniting into Team Phoenix (2026).'
      ].join('\n'),
      actions: [
        { label: 'About Our Journey', path: '/about' },
        { label: 'Mepco Official Site', externalUrl: 'https://www.mepcoeng.ac.in/' }
      ],
      poweredBy: 'phoenix'
    };
  }

  if (lower.includes('location') || lower.includes('where') || lower.includes('address') || lower.includes('pin') || lower.includes('contact') || lower.includes('website') || lower.includes('reach')) {
    return {
      markdown: [
        '**Mepco Schlenk Engineering College (Autonomous)** is located at **Mepco Schlenk Engineering College Post, Sivakasi, Virudhunagar District, Tamil Nadu – 626005, India**.',
        '',
        '- **Team Phoenix Base:** Department of Mechanical Engineering, Mepco Schlenk Engineering College',
        '- **Team Contact Email:** `teamphoenix@mepcoeng.ac.in`',
        '- **Official College Website:** [mepcoeng.ac.in](https://www.mepcoeng.ac.in/)'
      ].join('\n'),
      actions: [
        { label: 'Mepco Website', externalUrl: 'https://www.mepcoeng.ac.in/' },
        { label: 'Media & Contact Us', path: '/media' }
      ],
      poweredBy: 'phoenix'
    };
  }

  if (lower.includes('facility') || lower.includes('lab') || lower.includes('workshop') || lower.includes('department') || lower.includes('machine')) {
    return {
      markdown: [
        'Mepco supports **Team Phoenix** with dedicated academic laboratories, fabrication workshops, and multidisciplinary student participation across **Mechanical, ECE, EEE, and CSE**:',
        '',
        '- **CAD / CAE Design Laboratory:** 3D modeling in SOLIDWORKS alongside Ansys Fluent CFD, Ansys Mechanical FEA, MuJoCo biomechanics, and Gazebo simulation.',
        '- **Mechanical Workshop Block:** In-house machining of shafts, sprockets, brackets, and spaceframes using lathes, milling machines, gear hobbing, TIG welding, and surface grinders.',
        '- **Thermal & Mechatronics Labs:** IC engine computerized test benches, pneumatic trainers, load cells, and embedded sensor calibration.'
      ].join('\n'),
      actions: [
        { label: 'About Pipeline & Labs', path: '/about' },
        { label: 'Partners & Patrons', path: '/partnerships' }
      ],
      poweredBy: 'phoenix'
    };
  }

  // If query asks something broader outside site facts (e.g. "mepco placements", "mepco admissions", "mepco courses", "mepco tnea cutoff"), return null so live web search can also enrich it!
  if (
    lower.includes('placement') ||
    lower.includes('cutoff') ||
    lower.includes('admission') ||
    lower.includes('fee') ||
    lower.includes('hostel') ||
    lower.includes('bus') ||
    lower.includes('principal') ||
    lower.includes('courses') ||
    lower.includes('syllabus')
  ) {
    return null;
  }

  // Comprehensive general Mepco summary covering institutional, academic, and Team Phoenix facts
  return {
    markdown: [
      '**Mepco Schlenk Engineering College (Autonomous), Sivakasi** is the institutional host and patron behind **Team Phoenix** (SAEINDIA Collegiate Chapter No. 2005-TN).',
      '',
      '- **Established:** October 17, 1984 (Mepco Schlenk Charities) · Permanently affiliated to **Anna University, Chennai**',
      '- **Status & Standing:** **UGC Autonomous** (since 2013–14) · **NAAC "A" Grade** · **NBA Tier-I** accredited · **NIRF 101–150 band**',
      '- **Phoenix Ecosystem:** Hosted in the **Department of Mechanical Engineering**, uniting **50+ engineers** across Mechanical, ECE, EEE, and CSE, mentored by **Dr. J. Thanikachalam**',
      '- **Facilities:** Workshop block, CAD/CAE Design Labs (SOLIDWORKS & Ansys), Thermal & Mechatronics benches, plus campus test support'
    ].join('\n'),
    actions: [
      { label: 'Mepco Official Website', externalUrl: 'https://www.mepcoeng.ac.in/' },
      { label: 'About & History', path: '/about' },
      { label: 'Partners & Patrons', path: '/partnerships' }
    ],
    poweredBy: 'phoenix'
  };
}

function tryTeamPhoenixKnowledge(rawQuery: string, history: ConversationTurn[] = []): SiteAssistantReply | null {
  const q = resolveFollowupEntity(rawQuery, history).trim();
  const lower = q.toLowerCase();

  // Greetings & conversational small talk
  if (/^(hi|hello|hey|good morning|good afternoon|good evening|hii+|yo)[!.\s]*$/i.test(lower)) {
    return {
      markdown:
        "Hey! I'm **Phoenix AI**. Ask me anything about **Team Phoenix**, **Mepco Schlenk Engineering College**, our **Charter**, **Crew**, **Projects**, or **Sponsorships**—plus live questions like weather, math, definitions, or web topics.",
      poweredBy: 'phoenix'
    };
  }

  if (/^(thanks|thank you|thx|ty|cool|awesome|great|nice)[!.\s]*$/i.test(lower)) {
    return {
      markdown: "You're welcome! Let me know if there's anything else I can help with.",
      poweredBy: 'phoenix'
    };
  }

  if (lower.includes('who are you') || lower.includes('what can you do')) {
    return {
      markdown: [
        "I'm **Phoenix AI**, your assistant for **Team Phoenix** (SAEINDIA Collegiate Chapter 2005-TN at Mepco Schlenk Engineering College) and live general queries.",
        '',
        '- **Website & Institutional Info:** Leadership, Organizational Chart, Divisions (`Aeris`, `Velocis`, `Ignis`), 2027 projects, Mepco Schlenk Engineering College, Patrons, and Downloads',
        '- **Official Charter & Sponsorships:** Direct access and Q&A across all 13 Charter chapters plus the Sponsorship Prospectus PDF',
        '- **Live External Queries:** Real-time weather, dictionary definitions, calculations, and multi-agent / web answers'
      ].join('\n'),
      actions: [
        { label: 'Organizational Chart', openOrgChart: true },
        { label: 'Official Charter', path: '/charter' }
      ],
      poweredBy: 'phoenix'
    };
  }

  const mathRes = trySimpleMath(q);
  if (mathRes) return { markdown: mathRes, poweredBy: 'phoenix' };

  const dateRes = tryDateTime(q);
  if (dateRes) return dateRes;

  const mentionsPhoenixContext =
    lower.includes('phoenix') ||
    lower.includes('mepco') ||
    lower.includes('crew') ||
    lower.includes('team') ||
    lower.includes('chapter');

  // 1. Direct Charter / Constitution / Download / PDF queries (ALWAYS handle cleanly — never punt!)
  const charterKeywords = [
    'charter', 'oath', 'pdr', 'cdr', 'ppe', 'impeach', 'no confidence',
    'quorum', 'gbm', 'whistleblower', 'probation', 'chapter ', 'disciplinary',
    'tenure', 'handover', 'ratification', 'constitution', 'bylaw', 'preamble', 'motto'
  ];
  const wantsCharterDoc = charterKeywords.some((kw) => lower.includes(kw));

  if (wantsCharterDoc) {
    const charterRes = answerCharterQuestion(q);
    const wantsPdfDownload =
      lower.includes('download') ||
      lower.includes('pdf') ||
      lower.includes('copy') ||
      lower.includes('file') ||
      lower.includes('document') ||
      lower === 'charter' ||
      lower === 'phoenix charter' ||
      lower === 'team phoenix charter';

    if (wantsPdfDownload || charterRes.citations.length === 0) {
      return {
        markdown: [
          `The **Official Team Phoenix Charter (V1.0)** spans **${CHARTER_METADATA.totalChapters} Chapters (${CHARTER_METADATA.totalPages} Pages)** governing identity, leadership, divisions, safety, elections, and ethics under SAEINDIA Chapter 2005-TN.`,
          '',
          '- **Founding Motto:** *"Rebuild. Reinvent. Rise."* (Founding Preamble, Page 11)',
          '- **Download PDF:** Use **Download Charter PDF** below to save `Team-Phoenix-Charter-V1.0.pdf` directly.',
          '- **Interactive Reader:** Open **Official Charter** to read inline or ask chapter-specific governance questions.'
        ].join('\n'),
        actions: [
          {
            label: 'Download Charter PDF',
            downloadUrl: CHARTER_METADATA.pdfPath,
            downloadFilename: 'Team-Phoenix-Charter-V1.0.pdf'
          },
          { label: 'Official Charter', path: '/charter' }
        ],
        poweredBy: 'phoenix'
      };
    }

    const bullets = charterRes.bullets.map((b) => `- ${b}`);
    return {
      markdown: [
        `**${charterRes.headline}**`,
        '',
        charterRes.summary,
        ...(bullets.length > 0 ? ['', ...bullets] : [])
      ].join('\n'),
      actions: [
        { label: 'Official Charter', path: '/charter' },
        {
          label: 'Download Charter PDF',
          downloadUrl: CHARTER_METADATA.pdfPath,
          downloadFilename: 'Team-Phoenix-Charter-V1.0.pdf'
        }
      ],
      poweredBy: 'phoenix'
    };
  }

  // 2. Mepco Schlenk Engineering College (all institutional & campus details)
  const mepcoHit = tryMepcoComprehensive(lower);
  if (mepcoHit) return mepcoHit;

  // 3. Sponsorship Prospectus PDF & Partnership Tiers
  if (
    lower.includes('prospectus') ||
    lower.includes('sponsor') ||
    lower.includes('partnership') ||
    lower.includes('founding partner') ||
    lower.includes('principal partner') ||
    lower.includes('tier')
  ) {
    const tiers = SPONSORSHIP_LEVELS.map((t) => `- **${t.title}:** ${t.subtitle} (${t.investmentScale})`);
    return {
      markdown: [
        'Team Phoenix welcomes corporate sponsorships, component/tooling grants, and technical mentorships managed by **Kishore B** (Head of External Relations, EEE Dept.).',
        '',
        ...tiers,
        '',
        '- **Prospectus Document:** Download `Sponsorship_TP.pdf` directly below or visit **Partnerships**.'
      ].join('\n'),
      actions: [
        {
          label: 'Download Prospectus PDF',
          downloadUrl: '/assets/docs/Sponsorship_TP.pdf',
          downloadFilename: 'Team-Phoenix-Sponsorship-Prospectus.pdf'
        },
        { label: 'Partnerships & Patrons', path: '/partnerships' }
      ],
      poweredBy: 'phoenix'
    };
  }

  // 4. SAEINDIA / Ansys / SolidWorks Patrons when asked in patron/Team Phoenix context
  if (lower.includes('saeindia') || lower.includes('2005-tn') || lower.includes('saeiss')) {
    return {
      markdown: [
        '**SAEINDIA Collegiate Chapter No. 2005-TN** (chartered **January 30, 2005** under the Dept. of Mechanical Engineering at Mepco) is the governing student mobility society behind Team Phoenix.',
        '',
        '- **National Body:** Established in 1994 as an official affiliate of **SAE International**.',
        '- **Regional Section:** Operates under **SAEINDIA Southern Section (SAEISS, Chennai)**, founded in 1996.',
        '- **Legacy:** Over **60+ national competition awards** earned across 2005–2020 before uniting into Team Phoenix in 2026.'
      ].join('\n'),
      actions: [
        { label: 'Partners & Patrons', path: '/partnerships' },
        { label: 'SAEINDIA Official', externalUrl: 'https://saeindia.org/' }
      ],
      poweredBy: 'phoenix'
    };
  }

  if (lower.includes('ansys') && (mentionsPhoenixContext || lower.includes('patron') || lower.includes('partner') || lower.includes('how do we use'))) {
    return {
      markdown: [
        '**Ansys Simulation Suite (Part of Synopsys)** backs Team Phoenix as a **Simulation Partner** under the Ansys Student Team Partnership program.',
        '',
        '- **CFD Validation:** **Ansys Fluent** models multi-element race aerodynamics, airflow profiles, and UAV propwash.',
        '- **Structural & Explicit FEA:** **Ansys Mechanical** verifies tubular chassis crashworthiness, impact attenuation, and suspension loads.'
      ].join('\n'),
      actions: [
        { label: 'Partners & Patrons', path: '/partnerships' },
        { label: 'Ansys Official', externalUrl: 'https://www.ansys.com/' }
      ],
      poweredBy: 'phoenix'
    };
  }

  if (lower.includes('solidworks') && (mentionsPhoenixContext || lower.includes('patron') || lower.includes('partner') || lower.includes('how do we use'))) {
    return {
      markdown: [
        '**SOLIDWORKS (Dassault Systèmes)** is Team Phoenix’s **3D CAD Platform Partner** powering mechanical subsystem packaging across Aeris, Velocis, and Ignis.',
        '',
        '- **Key Capabilities:** Parametric 3D assemblies, tubular chassis weldments, interference checking, and neutral STEP exchange.',
        '- **Certifications:** Supports student **CSWA & CSWP** mechanical design certification tracks.'
      ].join('\n'),
      actions: [
        { label: 'Partners & Patrons', path: '/partnerships' },
        { label: 'SOLIDWORKS Official', externalUrl: 'https://www.solidworks.com/' }
      ],
      poweredBy: 'phoenix'
    };
  }

  // 5. Team leadership overview
  if (
    lower.includes('who leads') ||
    lower.includes('student lead') ||
    lower.includes('office bearers') ||
    (lower.includes('leadership') && (mentionsPhoenixContext || lower.length < 36))
  ) {
    return {
      markdown: [
        'Team Phoenix operates under institutional mentorship at **Mepco Schlenk Engineering College** with a ratified **2026–2027 Executive Council**:',
        '',
        '- **Faculty Coordinator & Senior Advisor:** Dr. J. Thanikachalam (Dept. of Mechanical Engineering)',
        '- **Student Chairperson & Technical Review Lead:** Akhilesh V S',
        '- **Executive Wing:** Prabhakaran S (Executive Chair), Haridev S D (Vice Chairperson), Hasiq Fiyas R (Head of Operations)',
        '- **Technical & R&D Leads:** Navena R (Head of Technical Affairs / Team Captain across Aeris, Velocis & Ignis) and Arangamal Sriram V (Program Chair & R&D Lead)'
      ].join('\n'),
      actions: [
        { label: 'The Crew', path: '/crew' },
        { label: 'Organizational Chart', openOrgChart: true }
      ],
      poweredBy: 'phoenix'
    };
  }

  // 6. Specific Office Bearer lookup
  const matchedRoles = OFFICE_BEARER_ROLES.filter((role) => {
    const firstWord = role.defaultName.toLowerCase().split(' ')[0];
    const nameMatch =
      role.defaultName.toLowerCase().includes(lower) ||
      (firstWord.length > 3 && new RegExp(`\\b${firstWord}\\b`, 'i').test(lower));
    const titleWords = role.title.toLowerCase().split(/\s+/).filter((w) => w.length > 4);
    const titleMatch =
      titleWords.some((w) => new RegExp(`\\b${w}\\b`, 'i').test(lower)) &&
      (lower.includes('who') ||
        lower.includes('head') ||
        lower.includes('chair') ||
        lower.includes('advisor') ||
        lower.includes('email') ||
        lower.includes('captain') ||
        lower.includes('treasurer') ||
        lower.includes('secretary')) &&
      !lower.includes('salary') &&
      !lower.includes('package');
    return nameMatch || titleMatch;
  });

  if (matchedRoles.length > 0) {
    const primary = matchedRoles[0];
    const bullets =
      matchedRoles.length > 1
        ? matchedRoles.map(
            (r) => `- **${r.defaultName}** — ${r.title}${r.department ? ` (${r.department})` : ''} · \`${r.defaultEmail}\``
          )
        : [
            ...primary.keyDuties.slice(0, 3).map((d) => `- ${d}`),
            `- **Contact:** \`${primary.defaultEmail}\``
          ];

    return {
      markdown: [
        `**${primary.defaultName}** serves as **${primary.title}**${primary.department ? ` (${primary.department})` : ''}.`,
        '',
        primary.personBio || primary.scopeSummary,
        '',
        ...bullets
      ].join('\n'),
      actions: [
        { label: 'View The Crew', path: '/crew' },
        { label: 'Organizational Chart', openOrgChart: true }
      ],
      poweredBy: 'phoenix'
    };
  }

  // 7. Specific Projects & Hardware Details across ProjectsData
  const specificProject = PROJECTS_DATA.find((p) => {
    if (lower.includes('vistaar') || lower.includes('syntra') || (lower.includes('agv') && mentionsPhoenixContext)) {
      return p.id === 'autonomous-ground-vehicle';
    }
    if (lower.includes('perching')) return p.id === 'fpv-perching-mechanism';
    if (lower.includes('nidar')) return p.id === 'nidar-autonomous-system';
    if (lower.includes('formula bharat')) return p.id === 'formula-bharat-prototype';
    if (lower.includes('bms') || lower.includes('battery management')) return p.id === 'ignis-power-platform';
    return false;
  });

  if (specificProject) {
    return {
      markdown: [
        `**${specificProject.title}** (${specificProject.divisionName} · *${specificProject.status}*)`,
        '',
        specificProject.shortSummary,
        '',
        ...specificProject.keyComponents.slice(0, 4).map((c) => `- **Hardware / Stack:** ${c}`)
      ].join('\n'),
      actions: [
        { label: 'Explore Projects', path: '/projects' },
        { label: 'Divisions', path: '/divisions' }
      ],
      poweredBy: 'phoenix'
    };
  }

  if (lower.includes('agriflex') || lower.includes('exosuit')) {
    return {
      markdown: [
        '**AgriFlex Bio-Exosuit** is Team Phoenix’s R&D bio-robotics capstone uniting biomechanical posture assistance with soft-pneumatic actuation and wearable sensors.',
        '',
        '- **Focus Track:** Soft Bio-Robotics & Applied R&D under Division 05 (R&D Division)',
        '- **Engineering Domain:** Assistive load-bearing kinematics, pneumatic actuators, and simulation-to-hardware validation'
      ].join('\n'),
      actions: [
        { label: 'Explore Projects', path: '/projects' },
        { label: 'The Crew (R&D)', path: '/crew' }
      ],
      poweredBy: 'phoenix'
    };
  }

  if (mentionsPhoenixContext && (lower.includes('project') || lower.includes('baja') || lower.includes('arena') || lower.includes('competition'))) {
    return {
      markdown: [
        'Team Phoenix develops competition mobility platforms, autonomous aerial systems, and applied R&D prototypes:',
        '',
        '- **Phoenix Velocis:** 2027 **BAJA SAEINDIA** off-road endurance vehicle & Formula Bharat prototype',
        '- **Phoenix Aeris:** **NIDAR 2027** Dual-UAV autonomy stack & compliant **Perching UAV**',
        '- **R&D & Phoenix Ignis:** **VISTAAR & SYNTRA** Autonomous Ground Vehicle (AGV), **AgriFlex Bio-Exosuit**, and **BMS Safety Platform**'
      ].join('\n'),
      actions: [
        { label: 'Projects & Arenas', path: '/projects' },
        { label: 'Divisions', path: '/divisions' }
      ],
      poweredBy: 'phoenix'
    };
  }

  // 8. Divisions & Simulators
  if (lower.includes('aeris') || lower.includes('velocis') || lower.includes('ignis') || lower.includes('simulator') || (mentionsPhoenixContext && lower.includes('division'))) {
    const bullets = DIVISIONS_DATA.map((d) => `- **${d.name}** (*${d.tagline}*): ${d.shortDescription}`);
    return {
      markdown: [
        'Engineering builds at Team Phoenix operate across **three chartered divisions** plus interactive web telemetry/physics simulators:',
        '',
        ...bullets
      ].join('\n'),
      actions: [
        { label: 'Divisions & Simulators', path: '/divisions' },
        { label: 'Projects & Arenas', path: '/projects' }
      ],
      poweredBy: 'phoenix'
    };
  }

  // 9. Recruitment / Joining
  const isExternalJobQuestion =
    lower.includes('salary') ||
    lower.includes('package') ||
    lower.includes('ctc') ||
    lower.includes('lpa') ||
    lower.includes('pay');

  if (
    !isExternalJobQuestion &&
    (lower.includes('join team phoenix') ||
      lower.includes('join phoenix') ||
      lower.includes('student recruitment') ||
      lower.includes('how do i join') ||
      lower.includes('how to join') ||
      (mentionsPhoenixContext && (lower.includes('join') || lower.includes('recruit') || lower.includes('apply') || lower.includes('career') || lower.includes('opening'))))
  ) {
    return {
      markdown: [
        `Team Phoenix has **${CAREER_ROLES_DATA.length} open student recruitment tracks** at Mepco Schlenk Engineering College across all engineering branches:`,
        '',
        ...CAREER_ROLES_DATA.slice(0, 4).map((c) => `- **${c.title}** (${c.divisionName}) — ${c.eligibility}`),
        '- **How to Apply:** Submit your application directly from the Student Recruitment portal.'
      ].join('\n'),
      actions: [
        { label: 'Student Recruitment', path: '/careers' },
        { label: 'Divisions', path: '/divisions' }
      ],
      poweredBy: 'phoenix'
    };
  }

  // 10. Org Chart / Hierarchy
  if (
    (mentionsPhoenixContext && (lower.includes('org') || lower.includes('hierarchy') || lower.includes('structure'))) ||
    lower.includes('organizational chart') ||
    lower.includes('org chart')
  ) {
    return {
      markdown: [
        "Team Phoenix's constitutional reporting hierarchy flows across four clear tiers:",
        '',
        '- **Level 00 → 01:** Faculty Advisor (**Dr. J. Thanikachalam**) → Student Chairperson (**Akhilesh V S**)',
        '- **Level 02:** **Prabhakaran S** (Exec Chair), **Haridev S D** (Vice Chair), and **Hasiq Fiyas R** (Head of Operations)',
        '- **Level 03 Functional Wings:** Secretariat, Technical Affairs (**Navena R** → Aeris / Velocis / Ignis), R&D (**Arangamal Sriram V** → **Nirupama V**), Finance & Assets, and Human Capital & PR'
      ].join('\n'),
      actions: [
        { label: 'Open Organizational Chart', openOrgChart: true },
        { label: 'The Crew', path: '/crew' }
      ],
      poweredBy: 'phoenix'
    };
  }

  // 11. Media, Blogs, Login, Contact
  if (lower.includes('blog') || lower.includes('chronicle') || lower.includes('portal') || lower.includes('login')) {
    return {
      markdown: [
        "Team Phoenix's **Engineering Blogs & Member Portal** are currently listed as **Coming Soon** while the new dispatches and authenticated portal roll out.",
        '',
        '- **Media & Contact:** You can explore our Media page or send inquiries directly using the Contact Us form.',
        '- **Direct Inquiries:** Email `teamphoenix@mepcoeng.ac.in`.'
      ].join('\n'),
      actions: [{ label: 'Media & Contact Us', path: '/media' }],
      poweredBy: 'phoenix'
    };
  }

  if (mentionsPhoenixContext && (lower.includes('contact') || lower.includes('location') || lower.includes('address') || lower.includes('email'))) {
    return {
      markdown: [
        `Team Phoenix is headquartered at **${ORGANIZATION_CONFIG.department}, ${ORGANIZATION_CONFIG.institution}** (${ORGANIZATION_CONFIG.location}).`,
        '',
        `- **Official Email:** \`${ORGANIZATION_CONFIG.email}\``,
        '- You can also send inquiries directly from the Media & Contact Us page.'
      ].join('\n'),
      actions: [{ label: 'Media & Contact Us', path: '/media' }],
      poweredBy: 'phoenix'
    };
  }

  // 12. About / Phoenix History
  if (mentionsPhoenixContext && (lower.includes('about') || lower.includes('history') || lower.includes('story') || lower.includes('awards'))) {
    return {
      markdown: [
        '**Team Phoenix** unites Mepco Schlenk Engineering College’s collegiate motorsport and robotics legacy (chartered under **SAEINDIA Chapter No. 2005-TN** in January 2005) into a modern 50+ engineer multidisciplinary guild.',
        '',
        '- **Heritage:** **60+ national awards** across 15 continuous competition seasons (2005–2020).',
        '- **2026–2027 Mission:** Reborn across **Aeris** (UAVs), **Velocis** (Vehicles), and **Ignis** (Robotics & RC), preparing for BAJA SAEINDIA 2027, NIDAR, VISTAAR AGV, Perching UAV, and AgriFlex Exosuit.'
      ].join('\n'),
      actions: [
        { label: 'About Team Phoenix', path: '/about' },
        { label: 'Meet The Crew', path: '/crew' }
      ],
      poweredBy: 'phoenix'
    };
  }

  return null;
}

// ---------- Relevance-Filtered Live Web Search ----------

function isRelevantWebHit(coreTokens: string[], item: WebSourceCitation, queryLower: string, relaxed = false): boolean {
  const titleLower = item.title.toLowerCase();
  const hay = `${item.title} ${item.snippet || ''}`.toLowerCase();

  const isMediaQuery = /\b(tv|show|movie|film|series|episode|album|song)\b/i.test(queryLower);
  if (!isMediaQuery && /\((american |british |indian )?(tv |television )?(program|series|film|album|song|band|novel)|disambiguation\)/i.test(titleLower)) {
    return false;
  }

  if (coreTokens.length === 0) return true;

  let hits = 0;
  for (const tok of coreTokens) {
    const stem = tok.length > 4 ? tok.slice(0, tok.length - 1) : tok;
    if (hay.includes(tok) || hay.includes(stem)) {
      hits++;
    }
  }

  const ratio = hits / coreTokens.length;
  if (relaxed) return hits >= 1;
  return coreTokens.length <= 2 ? hits === coreTokens.length : ratio >= 0.6;
}

async function fetchBackendWebSearch(query: string): Promise<WebSourceCitation[]> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5500);
  try {
    const res = await fetch(`/api/web-search?q=${encodeURIComponent(query)}`, {
      signal: controller.signal
    });
    const ct = res.headers.get('content-type') || '';
    if (!res.ok || !ct.includes('application/json')) return [];
    const data = (await res.json()) as { results?: WebSourceCitation[] };
    return (data.results || []).map((r) => ({
      title: cleanWebText(r.title),
      url: r.url,
      domain: r.domain,
      snippet: cleanWebText(r.snippet || '')
    }));
  } catch {
    return [];
  } finally {
    clearTimeout(timer);
  }
}

function cleanSearchTopic(query: string): string {
  return query
    .replace(/^(what is|what are|who is|explain|tell me about|how much is|how does|how do|why does|where is)\s+/i, '')
    .replace(/^(a|an|the)\s+/i, '')
    .replace(/\s+(work|works|function|functions|mean)\??$/i, '')
    .replace(/\?+$/, '')
    .trim();
}

async function fetchWikipediaExtracts(query: string): Promise<WebSourceCitation[]> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5500);
  try {
    const topic = cleanSearchTopic(query) || query;
    const topicLower = topic.toLowerCase();

    const url =
      `https://en.wikipedia.org/w/api.php?action=query&generator=search` +
      `&gsrsearch=${encodeURIComponent(topic)}` +
      `&gsrlimit=6&prop=extracts|info&inprop=url&exintro=1&explaintext=1&exsentences=4&format=json&origin=*`;

    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) return [];
    const data = (await res.json()) as {
      query?: {
        pages?: Record<string, { title: string; extract?: string; fullurl?: string; index?: number }>;
      };
    };

    const topicWords = topicLower.split(/\s+/).filter((w) => w.length > 2);
    const pages = Object.values(data.query?.pages || {})
      .filter(
        (p) =>
          p.extract &&
          p.extract.trim().length > 35 &&
          !p.title.toLowerCase().includes('(disambiguation)') &&
          !p.extract.toLowerCase().includes('may refer to:')
      )
      .sort((a, b) => {
        const aTitle = a.title.toLowerCase();
        const bTitle = b.title.toLowerCase();
        const aScore =
          (aTitle === topicLower ? 10 : 0) +
          topicWords.filter((w) => aTitle.includes(w)).length * 3 -
          (a.index ?? 10) * 0.2;
        const bScore =
          (bTitle === topicLower ? 10 : 0) +
          topicWords.filter((w) => bTitle.includes(w)).length * 3 -
          (b.index ?? 10) * 0.2;
        return bScore - aScore;
      });

    return pages.slice(0, 4).map((p) => ({
      title: `${p.title} — Wikipedia`,
      url: p.fullurl || `https://en.wikipedia.org/wiki/${encodeURIComponent(p.title.replace(/\s+/g, '_'))}`,
      domain: 'en.wikipedia.org',
      snippet: cleanWebText(p.extract || '')
    }));
  } catch {
    return [];
  } finally {
    clearTimeout(timer);
  }
}

async function fetchWikidataEntities(query: string): Promise<WebSourceCitation[]> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4000);
  try {
    const topic = cleanSearchTopic(query);
    if (!topic) return [];
    const res = await fetch(
      `https://www.wikidata.org/w/api.php?action=wbsearchentities&search=${encodeURIComponent(topic)}&language=en&limit=3&format=json&origin=*`,
      { signal: controller.signal }
    );
    if (!res.ok) return [];
    const data = (await res.json()) as {
      search?: Array<{ label?: string; description?: string; concepturi?: string; id?: string }>;
    };
    return (data.search || [])
      .filter((s) => s.label && s.description && s.description.length > 12)
      .slice(0, 2)
      .map((s) => ({
        title: `${s.label} — Wikidata`,
        url: s.concepturi || `https://www.wikidata.org/wiki/${s.id}`,
        domain: 'wikidata.org',
        snippet: `${s.label}: ${s.description}.`
      }));
  } catch {
    return [];
  } finally {
    clearTimeout(timer);
  }
}

async function fetchDuckDuckGoInstant(query: string): Promise<WebSourceCitation | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4500);
  try {
    const res = await fetch(
      `https://api.duckduckgo.com/?q=${encodeURIComponent(query)}&format=json&no_html=1&skip_disambig=1`,
      { signal: controller.signal }
    );
    if (!res.ok) return null;
    const data = (await res.json()) as {
      Heading?: string;
      AbstractText?: string;
      AbstractURL?: string;
      AbstractSource?: string;
      Answer?: string;
    };
    const text = cleanWebText(data.AbstractText || data.Answer || '');
    if (text && text.length > 20) {
      let domain = (data.AbstractSource || 'duckduckgo.com').toLowerCase();
      if (data.AbstractURL) {
        try {
          domain = new URL(data.AbstractURL).hostname.replace(/^www\./, '');
        } catch {
          // keep fallback domain
        }
      }
      return {
        title: data.Heading || data.AbstractSource || 'Web Summary',
        url: data.AbstractURL || `https://duckduckgo.com/?q=${encodeURIComponent(query)}`,
        domain,
        snippet: text
      };
    }
    return null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function formatWebSynthesizedMarkdown(query: string, sources: WebSourceCitation[]): string {
  const primary = sources[0];
  const secondary = sources.slice(1, 4);

  const primarySnippet = primary.snippet ? shortenSentence(primary.snippet, 310) : primary.title;
  const paragraphs: string[] = [primarySnippet];

  const bullets: string[] = [];
  const usedStarts = new Set<string>([primarySnippet.slice(0, 40).toLowerCase()]);

  secondary.forEach((src) => {
    const cleanTitle = src.title.replace(/\s+[-|—]\s+[^-|—]+$/, '').trim();
    const rawSnip = src.snippet ? shortenSentence(src.snippet, 190) : '';
    if (!rawSnip || rawSnip.length < 25) return;
    const sig = rawSnip.slice(0, 40).toLowerCase();
    if (usedStarts.has(sig)) return;
    usedStarts.add(sig);

    const label = cleanTitle.length > 48 ? src.domain : cleanTitle;
    bullets.push(`- **${label}:** ${rawSnip}`);
  });

  if (bullets.length > 0) {
    paragraphs.push('', ...bullets);
  }

  const qLower = query.toLowerCase();
  if (
    (qLower.includes('salary') || qLower.includes('package')) &&
    !qLower.includes('engineer') &&
    !qLower.includes('developer') &&
    !qLower.includes('india') &&
    !qLower.includes('us')
  ) {
    paragraphs.push(
      '',
      '*Specify a role and location (for example, "Mechanical engineer salary in India") for exact compensation figures.*'
    );
  }

  return paragraphs.join('\n');
}

async function tryComparisonQuery(question: string): Promise<SiteAssistantReply | null> {
  const match = question.match(
    /(?:compare\s+|difference\s+between\s+|vs\.?\s*)?([a-zA-Z0-9\s/-]{2,40}?)\s+(?:vs\.?|versus|compared\s+to|and)\s+([a-zA-Z0-9\s/-]{2,40})\??$/i
  );
  if (!match || (!/compare|difference|\bvs\b|versus/i.test(question))) return null;

  const sideA = match[1].replace(/^(compare|difference between)\s+/i, '').trim();
  let sideB = match[2].trim();
  // Preserve shared trailing noun if user wrote "compare lipo vs lifepo4 battery" -> "lipo battery" vs "lifepo4 battery"
  const bWords = sideB.split(/\s+/);
  const aWords = sideA.split(/\s+/);
  const queryA = aWords.length === 1 && bWords.length > 1 ? `${sideA} ${bWords[bWords.length - 1]}` : sideA;
  const queryB = sideB;

  const [wikiA, wikiB, webCompare] = await Promise.allSettled([
    fetchWikipediaExtracts(queryA),
    fetchWikipediaExtracts(queryB),
    fetchBackendWebSearch(`${queryA} vs ${queryB}`)
  ]);

  const hitA = wikiA.status === 'fulfilled' ? wikiA.value[0] : undefined;
  const hitB = wikiB.status === 'fulfilled' ? wikiB.value[0] : undefined;
  const webHits = webCompare.status === 'fulfilled' ? webCompare.value : [];

  if (!hitA && !hitB && webHits.length === 0) return null;

  const lines: string[] = [`Here is a quick comparison between **${queryA}** and **${queryB}**:`, ''];
  const sources: WebSourceCitation[] = [];

  if (hitA?.snippet) {
    lines.push(`- **${queryA}:** ${shortenSentence(hitA.snippet, 220)}`);
    sources.push(hitA);
  }
  if (hitB?.snippet) {
    lines.push(`- **${queryB}:** ${shortenSentence(hitB.snippet, 220)}`);
    sources.push(hitB);
  }
  if (webHits[0]?.snippet) {
    lines.push(`- **Key Comparison:** ${shortenSentence(webHits[0].snippet, 210)}`);
    sources.push(webHits[0]);
  }

  return {
    markdown: lines.join('\n'),
    webSources: sources.slice(0, 4),
    isWebResult: true,
    poweredBy: 'web'
  };
}

export async function surfInternetAndAnswer(question: string): Promise<SiteAssistantReply> {
  const q = question.trim();
  const qLower = q.toLowerCase();
  const coreTokens = getCoreKeywords(q);

  const [weatherHit, dictHit, compareHit, backendRes, wikiRes, ddgRes, wikidataRes] = await Promise.allSettled([
    tryLiveWeather(q),
    tryDictionaryDefinition(q),
    tryComparisonQuery(q),
    fetchBackendWebSearch(q),
    fetchWikipediaExtracts(q),
    fetchDuckDuckGoInstant(q),
    fetchWikidataEntities(q)
  ]);

  if (weatherHit.status === 'fulfilled' && weatherHit.value) return weatherHit.value;
  if (dictHit.status === 'fulfilled' && dictHit.value) return dictHit.value;
  if (compareHit.status === 'fulfilled' && compareHit.value) return compareHit.value;

  const rawPool: WebSourceCitation[] = [];
  const seenUrls = new Set<string>();
  const addRaw = (item: WebSourceCitation | null | undefined) => {
    if (!item || !item.url || seenUrls.has(item.url)) return;
    seenUrls.add(item.url);
    rawPool.push(item);
  };

  if (ddgRes.status === 'fulfilled' && ddgRes.value) addRaw(ddgRes.value);
  if (backendRes.status === 'fulfilled') backendRes.value.forEach(addRaw);
  if (wikiRes.status === 'fulfilled') wikiRes.value.forEach(addRaw);
  if (wikidataRes.status === 'fulfilled') wikidataRes.value.forEach(addRaw);

  let combined = rawPool.filter((item) => isRelevantWebHit(coreTokens, item, qLower, false));
  if (combined.length === 0 && rawPool.length > 0) {
    // Relaxed second pass so valid multi-word queries aren't dropped unnecessarily
    combined = rawPool.filter((item) => isRelevantWebHit(coreTokens, item, qLower, true)).slice(0, 2);
  }

  if (combined.length > 0) {
    const topSources = combined.slice(0, 4);
    return {
      markdown: formatWebSynthesizedMarkdown(q, topSources),
      sourceLabel: `Searched ${topSources.length} web source${topSources.length > 1 ? 's' : ''}`,
      webSources: topSources,
      isWebResult: true,
      poweredBy: 'web'
    };
  }

  return {
    markdown:
      "I couldn't retrieve live web results for that specific wording right now. Try rephrasing with clearer keywords (or ask directly about Team Phoenix leadership, divisions, Mepco Schlenk Engineering College, projects, weather, or definitions).",
    poweredBy: 'web'
  };
}

async function surfMepcoResources(question: string): Promise<SiteAssistantReply | null> {
  const q = question.trim();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5500);
  try {
    const res = await fetch(`/api/web-search?q=${encodeURIComponent(q)}&scope=mepco`, {
      signal: controller.signal
    });
    const ct = res.headers.get('content-type') || '';
    if (!res.ok || !ct.includes('application/json')) return null;
    const data = (await res.json()) as { results?: WebSourceCitation[] };
    const hits = (data.results || []).map((r) => ({
      title: cleanWebText(r.title),
      url: r.url,
      domain: r.domain,
      snippet: cleanWebText(r.snippet || '')
    }));
    if (hits.length === 0) return null;

    return {
      markdown: formatWebSynthesizedMarkdown(q, hits),
      sourceLabel: `Mepco resources (${hits.length} match${hits.length > 1 ? 'es' : ''})`,
      webSources: hits.slice(0, 4),
      isWebResult: true,
      poweredBy: 'phoenix'
    };
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function askPhoenixChatbot(
  question: string,
  history: ConversationTurn[] = []
): Promise<{
  mode: 'local' | 'web' | 'gemini';
  reply: SiteAssistantReply;
}> {
  // TIER 1: Team Phoenix Website & Local Knowledge (Crew, Charter, Projects, Divisions, Mepco Core, Downloads, Weather, Date/Math)
  const dateHit = tryDateTime(question);
  if (dateHit) return { mode: 'local', reply: dateHit };

  const weatherHit = await tryLiveWeather(question);
  if (weatherHit) return { mode: 'web', reply: weatherHit };

  const localHit = tryTeamPhoenixKnowledge(question, history);
  if (localHit) {
    return { mode: 'local', reply: localHit };
  }

  // TIER 2: Mepco Schlenk Engineering College Complete Data on Internet (site:mepcoeng.ac.in + official Mepco records)
  const mepcoLiveHit = await surfMepcoResources(question);
  if (mepcoLiveHit) {
    return { mode: 'local', reply: mepcoLiveHit };
  }

  // TIER 3: External AI Agents (Gemini -> ChatGPT -> Claude -> Groq -> OpenRouter) & General Internet Search
  const aiAgentReply = await tryServerAiAgents(question, history);
  if (aiAgentReply) {
    return { mode: 'gemini', reply: aiAgentReply };
  }

  const webReply = await surfInternetAndAnswer(question);
  return { mode: 'web', reply: webReply };
}

export function answerSiteQuestion(question: string): SiteAssistantReply {
  return (
    tryTeamPhoenixKnowledge(question) || {
      markdown: 'Thinking…'
    }
  );
}
