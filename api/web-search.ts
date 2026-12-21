import type { IncomingMessage, ServerResponse } from 'http';

export interface WebSearchResult {
  title: string;
  url: string;
  snippet: string;
  domain: string;
}

interface MepcoFacultyEntry {
  name: string;
  qualification: string;
  designation: string;
  experience: string;
  phone: string;
  email: string;
  department: string;
  deptId: number;
}

const MEPCO_DEPT_MAP: { id: number; name: string; aliases: string[] }[] = [
  { id: 5, name: 'Mechanical Engineering', aliases: ['mech', 'mechanical'] },
  { id: 2, name: 'Electrical and Electronics Engineering', aliases: ['eee', 'electrical'] },
  { id: 3, name: 'Electronics and Communication Engineering', aliases: ['ece', 'electronics communication', 'communication'] },
  { id: 4, name: 'Computer Science and Engineering', aliases: ['cse', 'computer science'] },
  { id: 6, name: 'Information Technology', aliases: ['it', 'information technology'] },
  { id: 1, name: 'Civil Engineering', aliases: ['civil'] },
  { id: 30, name: 'Biomedical Engineering', aliases: ['bme', 'biomedical'] },
  { id: 7, name: 'Biotechnology', aliases: ['biotech', 'biotechnology', 'bt'] },
  { id: 8, name: 'Management Studies (MBA)', aliases: ['mba', 'management'] },
  { id: 9, name: 'Computer Applications (MCA)', aliases: ['mca', 'applications'] },
  { id: 11, name: 'Mathematics', aliases: ['maths', 'mathematics'] }
];

const mepcoFacultyCache = new Map<number, { ts: number; rows: MepcoFacultyEntry[] }>();
let placementCache: { ts: number; snippet: string } | null = null;
const CACHE_TTL_MS = 10 * 60 * 1000;

const QUERY_STOP_WORDS = new Set([
  'the', 'is', 'a', 'an', 'of', 'in', 'on', 'for', 'to', 'and', 'or', 'how', 'what',
  'who', 'when', 'where', 'why', 'which', 'can', 'does', 'do', 'are', 'about', 'under',
  'with', 'by', 'from', 'tell', 'me', 'explain', 'give', 'show', 'please', 'work', 'works'
]);

function decodeHtmlEntities(str: string): string {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&#(\d+);/g, (_, num) => String.fromCharCode(Number(num)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)));
}

function stripHtmlClean(html: string): string {
  return decodeHtmlEntities(
    html
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
      .replace(/<!--[\s\S]*?-->/g, ' ')
      .replace(/<[^>]+>/g, ' ')
  )
    .replace(/\s+/g, ' ')
    .trim();
}

function unwrapDuckDuckGoUrl(rawHref: string): string {
  const decoded = decodeHtmlEntities(rawHref);
  try {
    const full = decoded.startsWith('//') ? `https:${decoded}` : decoded;
    const parsed = new URL(full);
    const uddg = parsed.searchParams.get('uddg');
    return uddg || full;
  } catch {
    return decoded;
  }
}

export function parseDuckDuckGoLiteHtml(html: string, maxResults = 8): WebSearchResult[] {
  const results: WebSearchResult[] = [];
  const anchorRegex = /<a\b[^>]*class=['"][^'"]*result-link[^'"]*['"][^>]*>([\s\S]*?)<\/a>/gi;
  const snippetRegex = /<td\b[^>]*class=['"][^'"]*result-snippet[^'"]*['"][^>]*>([\s\S]*?)<\/td>/gi;

  const links: { url: string; title: string }[] = [];
  let anchorMatch: RegExpExecArray | null;
  while ((anchorMatch = anchorRegex.exec(html)) !== null) {
    const tag = anchorMatch[0];
    const hrefMatch = tag.match(/href=['"]([^'"]+)['"]/i);
    if (!hrefMatch) continue;
    const url = unwrapDuckDuckGoUrl(hrefMatch[1]);
    const title = stripHtmlClean(anchorMatch[1]);
    if (url.startsWith('http') && title) {
      links.push({ url, title });
    }
  }

  const snippets: string[] = [];
  let snipMatch: RegExpExecArray | null;
  while ((snipMatch = snippetRegex.exec(html)) !== null) {
    snippets.push(stripHtmlClean(snipMatch[1]));
  }

  const seenUrls = new Set<string>();
  for (let i = 0; i < links.length && results.length < maxResults; i++) {
    const { url, title } = links[i];
    const snippet = snippets[i] || '';
    if (!snippet || snippet.length < 20) continue;
    // Skip search engine robots-blocked placeholder text
    if (/site won['’]t allow us|no information is available for this page/i.test(snippet)) continue;
    let domain = '';
    try {
      domain = new URL(url).hostname.replace(/^www\./, '');
    } catch {
      domain = 'web';
    }
    if (seenUrls.has(url)) continue;
    seenUrls.add(url);
    results.push({ title, url, snippet, domain });
  }

  return results;
}

async function fetchDuckDuckGoLite(query: string, maxResults = 6): Promise<WebSearchResult[]> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 7000);
  try {
    const ddgUrl = `https://lite.duckduckgo.com/lite/?q=${encodeURIComponent(query)}`;
    const response = await fetch(ddgUrl, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
        Accept: 'text/html,application/xhtml+xml'
      },
      signal: controller.signal
    });
    if (response.ok) {
      const html = await response.text();
      return parseDuckDuckGoLiteHtml(html, maxResults);
    }
  } catch {
    // ignore fetch error
  } finally {
    clearTimeout(timer);
  }
  return [];
}

async function fetchMepcoDepartmentFaculty(dept: { id: number; name: string }): Promise<MepcoFacultyEntry[]> {
  const cached = mepcoFacultyCache.get(dept.id);
  if (cached && Date.now() - cached.ts < CACHE_TTL_MS) {
    return cached.rows;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  try {
    const res = await fetch(`https://www.mepcoeng.ac.in/FacultyList.aspx?deptid=${dept.id}`, {
      headers: { 'User-Agent': 'Mozilla/5.0' },
      signal: controller.signal
    });
    if (!res.ok) return [];
    const html = await res.text();
    const cleanText = stripHtmlClean(html);

    const rows: MepcoFacultyEntry[] = [];
    const entryRegex =
      /Name:\s*(.+?)\s+Qualification:\s*(.+?)\s+Designation:\s*(.+?)\s+Teaching Exp\.:\s*([0-9.]+\s*Years?)\s*([0-9-]+)?\s*([a-zA-Z0-9._%+-]+@mepcoeng\.ac\.in)?/gi;

    let m: RegExpExecArray | null;
    while ((m = entryRegex.exec(cleanText)) !== null) {
      rows.push({
        name: m[1].trim(),
        qualification: m[2].trim(),
        designation: m[3].trim(),
        experience: m[4].trim(),
        phone: (m[5] || '').trim(),
        email: (m[6] || '').trim(),
        department: dept.name,
        deptId: dept.id
      });
    }

    mepcoFacultyCache.set(dept.id, { ts: Date.now(), rows });
    return rows;
  } catch {
    return [];
  } finally {
    clearTimeout(timer);
  }
}

async function fetchMepcoPlacementText(): Promise<string> {
  if (placementCache && Date.now() - placementCache.ts < CACHE_TTL_MS) {
    return placementCache.snippet;
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  try {
    const res = await fetch('https://www.mepcoeng.ac.in/placement/PlacementHome.aspx', {
      headers: { 'User-Agent': 'Mozilla/5.0' },
      signal: controller.signal
    });
    if (!res.ok) return '';
    const html = await res.text();
    const cleanText = stripHtmlClean(html);
    const idx = cleanText.indexOf('Our college placement cell');
    const excerpt = idx !== -1 ? cleanText.slice(idx, idx + 420) : '';
    placementCache = { ts: Date.now(), snippet: excerpt };
    return excerpt;
  } catch {
    return '';
  } finally {
    clearTimeout(timer);
  }
}

function getCoreTerms(query: string): string[] {
  return query
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 1 && !QUERY_STOP_WORDS.has(w) && w !== 'mepco' && w !== 'schlenk' && w !== 'college');
}

function expandMepcoTerms(terms: string[]): string[] {
  const out = new Set(terms);
  if (out.has('hod')) {
    out.add('head');
    out.add('hod');
  }
  if (out.has('tpo')) out.add('placement');
  return Array.from(out);
}

export async function performLiveMepcoSearch(query: string): Promise<WebSearchResult[]> {
  const cleanQuery = query.trim();
  if (!cleanQuery) return [];
  const lowerQ = cleanQuery.toLowerCase();

  // 1. Check live Mepco department faculty pages (FacultyList.aspx?deptid=...)
  const matchedDepts = MEPCO_DEPT_MAP.filter((d) =>
    d.aliases.some((alias) => new RegExp(`\\b${alias}\\b`, 'i').test(lowerQ))
  );

  const asksPersonOrRole =
    /\b(who|hod|head|dean|principal|professor|faculty|dr|sir|madam|email|contact)\b/i.test(lowerQ) ||
    matchedDepts.length > 0;

  const directFacultyResults: WebSearchResult[] = [];
  if (asksPersonOrRole) {
    const targetDepts = matchedDepts.length > 0 ? matchedDepts : MEPCO_DEPT_MAP.slice(0, 7);
    const deptLists = await Promise.all(targetDepts.map((d) => fetchMepcoDepartmentFaculty(d)));
    const allFaculty = deptLists.flat();

    const searchTerms = expandMepcoTerms(getCoreTerms(cleanQuery)).filter(
      (t) => !matchedDepts.some((d) => d.aliases.includes(t))
    );

    const isHodLookup = /\b(hod|head)\b/i.test(lowerQ);
    const scoredFaculty: { f: MepcoFacultyEntry; score: number }[] = [];

    for (const f of allFaculty) {
      const fHay = `${f.name} ${f.designation} ${f.qualification} ${f.department}`.toLowerCase();
      let score = 0;

      if (isHodLookup && /\b(hod|head)\b/i.test(f.designation)) {
        score += 12;
      }

      if (searchTerms.length === 0 && isHodLookup) {
        score += 2;
      } else {
        for (const term of searchTerms) {
          if (f.name.toLowerCase().replace(/\./g, ' ').includes(term)) score += 10;
          else if (fHay.includes(term)) score += 4;
        }
      }

      if (score >= 8) {
        scoredFaculty.push({ f, score });
      }
    }

    scoredFaculty.sort((a, b) => b.score - a.score);
    for (const { f } of scoredFaculty.slice(0, 4)) {
      directFacultyResults.push({
        title: `${f.name} — ${f.designation} (${f.department})`,
        url: `https://www.mepcoeng.ac.in/FacultyList.aspx?deptid=${f.deptId}`,
        snippet: `${f.name} (${f.qualification}) serves as ${f.designation} in the Department of ${f.department} at Mepco Schlenk Engineering College (${f.experience} experience${f.email ? `, ${f.email}` : ''}${f.phone ? `, ${f.phone}` : ''}).`,
        domain: 'mepcoeng.ac.in'
      });
    }
  }

  if (directFacultyResults.length > 0) {
    return directFacultyResults;
  }

  // 2. Placement page + Live site:mepcoeng.ac.in & institutional web search
  const coreTerms = expandMepcoTerms(getCoreTerms(cleanQuery));
  const nonYearTerms = coreTerms.filter((t) => !/^20\d{2}$/.test(t));
  const termsForSearch = (nonYearTerms.length > 0 ? nonYearTerms : coreTerms).join(' ') || cleanQuery;

  const [placementExcerpt, siteHits, collegeHits] = await Promise.allSettled([
    /\b(placement|placements|tpo|salary|package|recruiter|company|companies|internship)\b/i.test(lowerQ)
      ? fetchMepcoPlacementText()
      : Promise.resolve(''),
    fetchDuckDuckGoLite(`site:mepcoeng.ac.in ${termsForSearch}`, 8),
    fetchDuckDuckGoLite(`${termsForSearch} "Mepco Schlenk Engineering College"`, 6)
  ]);

  const results: WebSearchResult[] = [];
  if (placementExcerpt.status === 'fulfilled' && placementExcerpt.value) {
    results.push({
      title: 'Placement Cell — Mepco Schlenk Engineering College',
      url: 'https://www.mepcoeng.ac.in/placement/PlacementHome.aspx',
      snippet: placementExcerpt.value,
      domain: 'mepcoeng.ac.in'
    });
  }

  const rawPool: WebSearchResult[] = [];
  if (siteHits.status === 'fulfilled') rawPool.push(...siteHits.value);
  if (collegeHits.status === 'fulfilled') rawPool.push(...collegeHits.value);

  const scored: { item: WebSearchResult; score: number }[] = [];
  const seenUrls = new Set<string>(results.map((r) => r.url));

  for (const item of rawPool) {
    if (!item.url || seenUrls.has(item.url)) continue;
    seenUrls.add(item.url);

    const hay = `${item.title} ${item.snippet}`.toLowerCase();
    const checkTerms = nonYearTerms.length > 0 ? nonYearTerms : coreTerms;
    let termMatches = 0;
    for (const t of checkTerms) {
      if (hay.includes(t)) termMatches++;
    }
    if (checkTerms.length > 0 && termMatches / checkTerms.length < 0.5) continue;

    let score = termMatches * 3;
    if (item.domain.includes('mepcoeng.ac.in') || item.domain.includes('mepcoeng.irins.org')) score += 6;
    if (hay.includes('mepco schlenk engineering college')) score += 10;
    else if (hay.includes('mepco')) score += 6;
    if (/\b(professor|head of|head in|principal|faculty|department of|hod|dean|placement|nirf|accredited|sivakasi|lpa|package)\b/i.test(hay)) {
      score += 5;
    }
    if (/\b(is currently|is working as|is presently serving|areas of specialisation|research interests|years of teaching|ph\.d|personal information)\b/i.test(hay)) {
      score += 7;
    }
    if (/\b(form 8|application filing receipt|agent number)\b/i.test(hay)) {
      score -= 10;
    }
    if (/\b(kalasalingam|klu\.ac\.in|annamalai|psg)\b/i.test(hay) && !hay.includes('mepco')) {
      score -= 8;
    }

    if (score >= 9) {
      scored.push({ item, score });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return [...results, ...scored.map((s) => s.item)].slice(0, 5);
}

export async function performLiveWebSearch(query: string): Promise<WebSearchResult[]> {
  const cleanQuery = query.trim();
  if (!cleanQuery) return [];

  const ddgHits = await fetchDuckDuckGoLite(cleanQuery, 6);
  if (ddgHits.length > 0) return ddgHits;

  try {
    const wikiRes = await fetch(
      `https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(cleanQuery)}&gsrlimit=4&prop=extracts|info&inprop=url&exintro=1&explaintext=1&exsentences=4&format=json`,
      { headers: { 'User-Agent': 'PhoenixWebsiteBot/1.0' } }
    );
    if (wikiRes.ok) {
      const json = (await wikiRes.json()) as {
        query?: {
          pages?: Record<string, { title: string; extract?: string; fullurl?: string; index?: number }>;
        };
      };
      const pages = Object.values(json.query?.pages || {}).sort((a, b) => (a.index ?? 99) - (b.index ?? 99));
      return pages
        .filter((p) => p.extract && p.extract.trim().length > 35 && !p.title.toLowerCase().includes('(disambiguation)'))
        .map((item) => ({
          title: `${item.title} — Wikipedia`,
          url: item.fullurl || `https://en.wikipedia.org/wiki/${encodeURIComponent(item.title.replace(/\s+/g, '_'))}`,
          snippet: item.extract || '',
          domain: 'en.wikipedia.org'
        }));
    }
  } catch {
    // Final empty fallback handled client-side
  }

  return [];
}

export default async function handler(
  req: IncomingMessage & { query?: Record<string, string | string[]> },
  res: ServerResponse
) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  const reqUrl = new URL(req.url || '/', 'http://localhost');
  const qParam = req.query?.q;
  const scopeParam = req.query?.scope;
  const query = (Array.isArray(qParam) ? qParam[0] : qParam) || reqUrl.searchParams.get('q') || '';
  const scope = (Array.isArray(scopeParam) ? scopeParam[0] : scopeParam) || reqUrl.searchParams.get('scope') || 'web';

  const results =
    scope === 'mepco'
      ? await performLiveMepcoSearch(query)
      : await performLiveWebSearch(query);

  res.statusCode = 200;
  res.end(JSON.stringify({ query, scope, results }));
}
