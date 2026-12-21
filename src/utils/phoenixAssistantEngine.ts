import { CHARTER_CHAPTERS, CHARTER_METADATA, CHARTER_PREAMBLE, CharterChapter, CharterSection } from '../data/charterData';
import { OFFICE_BEARER_ROLES } from '../data/officeBearersData';
import { CAREER_ROLES_DATA } from '../data/careers';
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
  poweredBy?: 'gemini' | 'phoenix' | 'web';
  // Backward-compatible optional fields if referenced elsewhere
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
  'this', 'that', 'these', 'those', 'will', 'would', 'could', 'should', 'find', 'get'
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
      headline: 'No Direct Charter Match Found',
      summary:
        'I could not find an exact clause matching that question in the Charter text. Try asking about divisions, leadership roles, PDR/CDR reviews, safety PPE, elections, or ask an external AI below.',
      bullets: [],
      citations: [],
      needsExternalAI: true,
      handoffPrompt: trimmed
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

// ---------- Gemini Backend Integration ----------

async function tryGeminiServer(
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
      answer?: string;
      sources?: { title: string; url: string; domain: string }[];
    };

    if (!data.configured || !data.answer) return null;

    const lower = question.toLowerCase();
    const actions: AssistantAction[] = [];
    if (lower.includes('org') || lower.includes('hierarchy') || lower.includes('crew') || lower.includes('lead')) {
      actions.push({ label: 'Organizational Chart', openOrgChart: true });
      actions.push({ label: 'The Crew', path: '/crew' });
    } else if (lower.includes('charter') || lower.includes('oath') || lower.includes('pdr') || lower.includes('cdr')) {
      actions.push({ label: 'Official Charter', path: '/charter' });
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
      poweredBy: 'gemini'
    };
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

// ---------- Deterministic Helpers (Math, Date/Time, Live Weather) ----------

function trySimpleMath(input: string): string | null {
  const cleaned = input
    .toLowerCase()
    .replace(/^(what is|calculate|compute|evaluate|solve)\s+/i, '')
    .replace(/\?+$/, '')
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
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
      return `\`${cleaned}\` = **${Number(result.toFixed(8))}**`;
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

  // Extract location if specified, e.g., "weather in Chennai" or "Madurai weather"
  let cityQuery = '';
  const inMatch = input.match(/\b(?:in|at|for|of)\s+([a-zA-Z\s]{2,32}?)(?:\s+(?:today|now|tonight|tomorrow)|\?|$)/i);
  if (inMatch && inMatch[1]) {
    const candidate = inMatch[1].trim().replace(/\b(the|today|now)\b/gi, '').trim();
    if (candidate.length >= 2) cityQuery = candidate;
  }

  // Default to Sivakasi (Mepco Schlenk Engineering College campus)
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
        `Here is the live weather for **${locationLabel}**${!cityQuery ? ' (campus default — ask *"weather in [city]"* for any other place)' : ''}:`,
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

// ---------- Team Phoenix Knowledge Matching ----------

function resolveFollowupEntity(question: string, history: ConversationTurn[]): string {
  const lower = question.toLowerCase();
  const hasPronoun = /\b(he|him|his|she|her|they|their|them)\b/i.test(lower);
  if (!hasPronoun || history.length === 0) return question;

  // Look at the most recent assistant message to find an officer mentioned
  const recentAssistant = [...history].reverse().find((m) => m.sender === 'assistant')?.markdown || '';
  const mentionedOfficer = OFFICE_BEARER_ROLES.find((r) =>
    recentAssistant.toLowerCase().includes(r.defaultName.toLowerCase())
  );
  if (mentionedOfficer) {
    return `${question} (${mentionedOfficer.defaultName})`;
  }
  return question;
}

function tryTeamPhoenixKnowledge(rawQuery: string, history: ConversationTurn[] = []): SiteAssistantReply | null {
  const q = resolveFollowupEntity(rawQuery, history).trim();
  const lower = q.toLowerCase();

  if (/^(hi|hello|hey|good morning|good afternoon|good evening|hii+|yo)[!.\s]*$/i.test(lower)) {
    return {
      markdown:
        "Hey! I'm **Phoenix AI**. Ask me anything about **Team Phoenix** (leadership, divisions, 2027 projects, joining, or our Official Charter) or general questions like weather, math, and engineering topics.",
      poweredBy: 'phoenix'
    };
  }

  if (/^(thanks|thank you|thx|ty|cool|awesome|great|nice)[!.\s]*$/i.test(lower)) {
    return {
      markdown: "You're welcome! Let me know if you need anything else.",
      poweredBy: 'phoenix'
    };
  }

  if (lower.includes('who are you') || lower.includes('what can you do')) {
    return {
      markdown: [
        "I'm **Phoenix AI**, your assistant for **Team Phoenix** (SAEINDIA Collegiate Chapter 2005-TN at Mepco Schlenk Engineering College) and general questions.",
        '',
        '- **Team Info:** Officer roles, contacts, divisions (`Aeris`, `Velocis`, `Ignis`), and 2027 builds',
        '- **Charter Rules:** Governance, PDR/CDR milestones, safety protocols, and elections across all 13 chapters',
        '- **Live Answers:** Weather forecasts, calculations, engineering concepts, and web lookups'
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

  if (
    matchedRoles.length > 0 &&
    !lower.includes('charter') &&
    !lower.includes('quorum') &&
    !lower.includes('oath') &&
    !lower.includes('impeach')
  ) {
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

  const isExternalJobQuestion =
    lower.includes('salary') ||
    lower.includes('package') ||
    lower.includes('ctc') ||
    lower.includes('lpa') ||
    lower.includes('pay') ||
    lower.includes('compensation');

  if (
    !isExternalJobQuestion &&
    (lower.includes('join team phoenix') ||
      lower.includes('join phoenix') ||
      lower.includes('student recruitment') ||
      lower.includes('how do i join') ||
      lower.includes('how to join') ||
      (mentionsPhoenixContext && (lower.includes('join') || lower.includes('recruit') || lower.includes('apply') || lower.includes('opening'))))
  ) {
    return {
      markdown: [
        `Team Phoenix currently lists **${CAREER_ROLES_DATA.length} open student induction tracks** at Mepco Schlenk Engineering College—open across all engineering branches:`,
        '',
        '- **Technical Guilds:** **Phoenix Aeris** (UAVs), **Phoenix Velocis** (BAJA/ATVs), and **Phoenix Ignis** (RC & Foundation Prototyping)',
        '- **Onboarding:** New members begin with orientation and a probationary period aligned with **Charter Chapter VI**',
        '- **How to Apply:** Submit your interest online through the Student Recruitment page'
      ].join('\n'),
      actions: [
        { label: 'Student Recruitment', path: '/careers' },
        { label: 'Divisions', path: '/divisions' }
      ],
      poweredBy: 'phoenix'
    };
  }

  if (
    lower.includes('prospectus') ||
    lower.includes('patron') ||
    lower.includes('sponsor') ||
    lower.includes('partnership') ||
    lower.includes('mepco')
  ) {
    return {
      markdown: [
        'Backed by **Mepco Schlenk Engineering College (Autonomous), Sivakasi** and **SAEINDIA Chapter 2005-TN**, Team Phoenix partners with industry patrons and CAE/CAD toolchain providers:',
        '',
        '- **Institutional & Ecosystem Patrons:** Mepco Schlenk Engineering College, SAEINDIA, ANSYS, and SOLIDWORKS',
        '- **Sponsorship Tiers & Branding:** Detailed inside the official **Sponsorship Prospectus (`Sponsorship_TP.pdf`)** on Partnerships',
        '- **Outreach Point of Contact:** Kishore B, Head of External Relations (EEE Dept.)'
      ].join('\n'),
      actions: [{ label: 'Partnerships & Prospectus', path: '/partnerships' }],
      poweredBy: 'phoenix'
    };
  }

  if (
    lower.includes('vistaar') ||
    lower.includes('syntra') ||
    lower.includes('agriflex') ||
    lower.includes('exosuit') ||
    lower.includes('nidar') ||
    lower.includes('perching uav') ||
    (mentionsPhoenixContext && (lower.includes('project') || lower.includes('baja') || lower.includes('arena')))
  ) {
    return {
      markdown: [
        'Team Phoenix develops competition mobility platforms, autonomous aerial systems, and applied R&D prototypes:',
        '',
        '- **Phoenix Velocis:** 2027 BAJA SAEINDIA off-road all-terrain endurance vehicle',
        '- **Phoenix Aeris:** NIDAR 2027 Dual-UAV autonomy stack and compliant **Perching UAV** research',
        '- **R&D & Phoenix Ignis:** **VISTAAR & SYNTRA** Autonomous Ground Vehicle (AGV) and **AgriFlex Bio-Exosuit**'
      ].join('\n'),
      actions: [
        { label: 'Projects & Arenas', path: '/projects' },
        { label: 'Divisions', path: '/divisions' }
      ],
      poweredBy: 'phoenix'
    };
  }

  if (
    lower.includes('aeris') ||
    lower.includes('velocis') ||
    lower.includes('ignis') ||
    (mentionsPhoenixContext && lower.includes('division'))
  ) {
    return {
      markdown: [
        'Under Chapters I & IV of the Official Charter, engineering work runs through three specialized divisions:',
        '',
        '- **Phoenix Aeris:** Aerial Systems, UAV avionics, propulsion, aerodynamics, and autonomous flight',
        '- **Phoenix Velocis:** Off-road and track mobility engineering for BAJA SAE, SUPRA, and Formula Bharat',
        '- **Phoenix Ignis:** RC engineering, CAD/simulation onboarding, foundational electronics, and cadet induction'
      ].join('\n'),
      actions: [
        { label: 'Divisions & Simulators', path: '/divisions' },
        { label: 'Official Charter', path: '/charter' }
      ],
      poweredBy: 'phoenix'
    };
  }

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

  const charterKeywords = [
    'charter', 'oath', 'pdr', 'cdr', 'ppe', 'impeach', 'no confidence',
    'quorum', 'gbm', 'whistleblower', 'probation', 'chapter ', 'disciplinary',
    'tenure', 'handover', 'ratification', 'constitution', 'bylaw'
  ];
  const hasCharterIntent =
    charterKeywords.some((kw) => lower.includes(kw)) ||
    (mentionsPhoenixContext && (lower.includes('rule') || lower.includes('policy') || lower.includes('election') || lower.includes('safety')));
  const charterRes = hasCharterIntent ? answerCharterQuestion(q) : null;

  if (charterRes && charterRes.citations.length > 0 && charterRes.citations[0].score >= 8) {
    const bullets = charterRes.bullets.map((b) => `- ${b}`);
    return {
      markdown: [
        `**${charterRes.headline}**`,
        '',
        charterRes.summary,
        ...(bullets.length > 0 ? ['', ...bullets] : [])
      ].join('\n'),
      actions: [
        { label: 'Open Official Charter', path: '/charter' },
        { label: 'Organizational Chart', openOrgChart: true }
      ],
      poweredBy: 'phoenix'
    };
  }

  return null;
}

// ---------- Relevance-Filtered Web Search Fallback ----------

function isRelevantWebHit(coreTokens: string[], item: WebSourceCitation, queryLower: string): boolean {
  const titleLower = item.title.toLowerCase();
  const hay = `${item.title} ${item.snippet || ''}`.toLowerCase();

  // Reject noisy TV/film/disambiguation articles unless user asked about TV/film/shows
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
  // Require strict match threshold so off-topic pages never leak in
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

async function fetchWikipediaExtracts(query: string): Promise<WebSourceCitation[]> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5500);
  try {
    const searchQuery = query
      .replace(/^(what is|what are|who is|explain|tell me about|how much is|how does)\s+/i, '')
      .replace(/\?+$/, '')
      .trim();

    const url =
      `https://en.wikipedia.org/w/api.php?action=query&generator=search` +
      `&gsrsearch=${encodeURIComponent(searchQuery || query)}` +
      `&gsrlimit=4&prop=extracts|info&inprop=url&exintro=1&explaintext=1&exsentences=4&format=json&origin=*`;

    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) return [];
    const data = (await res.json()) as {
      query?: {
        pages?: Record<string, { title: string; extract?: string; fullurl?: string; index?: number }>;
      };
    };

    const pages = Object.values(data.query?.pages || {}).sort((a, b) => (a.index ?? 99) - (b.index ?? 99));
    return pages
      .filter(
        (p) =>
          p.extract &&
          p.extract.trim().length > 35 &&
          !p.title.toLowerCase().includes('(disambiguation)') &&
          !p.extract.toLowerCase().includes('may refer to:')
      )
      .map((p) => ({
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

  const primarySnippet = primary.snippet ? shortenSentence(primary.snippet, 300) : primary.title;
  const paragraphs: string[] = [primarySnippet];

  const bullets: string[] = [];
  const usedStarts = new Set<string>([primarySnippet.slice(0, 40).toLowerCase()]);

  secondary.forEach((src) => {
    const cleanTitle = src.title.replace(/\s+[-|—]\s+[^-|—]+$/, '').trim();
    const rawSnip = src.snippet ? shortenSentence(src.snippet, 185) : '';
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
      '*Tip: Specify a role and location (for example, "Mechanical engineer salary in India") for exact compensation figures.*'
    );
  }

  return paragraphs.join('\n');
}

export async function surfInternetAndAnswer(question: string): Promise<SiteAssistantReply> {
  const q = question.trim();
  const qLower = q.toLowerCase();
  const coreTokens = getCoreKeywords(q);

  // 1. Live weather check (exact live data instead of Wikipedia articles about "Weather" & "Today show")
  const weatherHit = await tryLiveWeather(q);
  if (weatherHit) return weatherHit;

  // 2. Parallel web retrieval (live DDG web snippets + Wikipedia + DDG Instant Answer)
  const [backendRes, wikiRes, ddgRes] = await Promise.allSettled([
    fetchBackendWebSearch(q),
    fetchWikipediaExtracts(q),
    fetchDuckDuckGoInstant(q)
  ]);

  const combined: WebSourceCitation[] = [];
  const seenUrls = new Set<string>();

  const pushSource = (item: WebSourceCitation | null | undefined) => {
    if (!item || !item.url || seenUrls.has(item.url)) return;
    if (!isRelevantWebHit(coreTokens, item, qLower)) return;
    seenUrls.add(item.url);
    combined.push(item);
  };

  if (ddgRes.status === 'fulfilled' && ddgRes.value) {
    pushSource(ddgRes.value);
  }
  if (backendRes.status === 'fulfilled') {
    backendRes.value.forEach(pushSource);
  }
  if (wikiRes.status === 'fulfilled') {
    wikiRes.value.forEach(pushSource);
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

  const ext = buildExternalAiUrls(q);
  return {
    markdown:
      "I couldn't find a direct, verified live answer for that open-ended question right now. For full reasoning and conversational help on that topic, open it directly in **Gemini**, **ChatGPT**, or **Perplexity** below:",
    actions: [
      { label: 'Ask Perplexity', externalUrl: ext.perplexity },
      { label: 'Open Gemini', externalUrl: ext.gemini },
      { label: 'Ask ChatGPT', externalUrl: ext.chatgpt }
    ],
    poweredBy: 'web'
  };
}

export async function askPhoenixChatbot(
  question: string,
  history: ConversationTurn[] = []
): Promise<{
  mode: 'local' | 'web' | 'gemini';
  reply: SiteAssistantReply;
}> {
  // 1. Deterministic fast paths (greetings, math, date/time, live weather, verified Team Phoenix directory/Charter)
  const dateHit = tryDateTime(question);
  if (dateHit) return { mode: 'local', reply: dateHit };

  const weatherHit = await tryLiveWeather(question);
  if (weatherHit) return { mode: 'web', reply: weatherHit };

  // 2. If Google Gemini 2.5 Flash is configured in .env / Vercel Env, route general/Team questions through Gemini + Google Search Grounding!
  const geminiReply = await tryGeminiServer(question, history);
  if (geminiReply) {
    return { mode: 'gemini', reply: geminiReply };
  }

  // 3. Verified Team Phoenix knowledge & Charter fallback
  const localHit = tryTeamPhoenixKnowledge(question, history);
  if (localHit) {
    return { mode: 'local', reply: localHit };
  }

  // 4. Relevance-filtered live web search fallback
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
