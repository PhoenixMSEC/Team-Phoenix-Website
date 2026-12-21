import type { IncomingMessage, ServerResponse } from 'http';

export interface WebSearchResult {
  title: string;
  url: string;
  snippet: string;
  domain: string;
}

const QUERY_STOP_WORDS = new Set([
  'the', 'is', 'a', 'an', 'of', 'in', 'on', 'for', 'to', 'and', 'or', 'how', 'what',
  'who', 'when', 'where', 'why', 'which', 'can', 'does', 'do', 'are', 'about', 'under',
  'with', 'by', 'from', 'tell', 'me', 'explain', 'give', 'show', 'please'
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

function stripTags(html: string): string {
  return decodeHtmlEntities(html.replace(/<[^>]+>/g, ' '))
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
    const title = stripTags(anchorMatch[1]);
    if (url.startsWith('http') && title) {
      links.push({ url, title });
    }
  }

  const snippets: string[] = [];
  let snipMatch: RegExpExecArray | null;
  while ((snipMatch = snippetRegex.exec(html)) !== null) {
    snippets.push(stripTags(snipMatch[1]));
  }

  const seenUrls = new Set<string>();
  for (let i = 0; i < links.length && results.length < maxResults; i++) {
    const { url, title } = links[i];
    const snippet = snippets[i] || '';
    if (!snippet || snippet.length < 20) continue;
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
  const timer = setTimeout(() => controller.abort(), 7500);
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

function getCoreTerms(query: string): string[] {
  return query
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 2 && !QUERY_STOP_WORDS.has(w) && w !== 'mepco' && w !== 'schlenk' && w !== 'college');
}

export async function performLiveMepcoSearch(query: string): Promise<WebSearchResult[]> {
  const cleanQuery = query.trim();
  if (!cleanQuery) return [];

  const coreTerms = getCoreTerms(cleanQuery);
  const termsForSearch = coreTerms.length > 0 ? coreTerms.join(' ') : cleanQuery;

  const [siteHits, collegeHits] = await Promise.allSettled([
    fetchDuckDuckGoLite(`site:mepcoeng.ac.in ${termsForSearch}`, 8),
    fetchDuckDuckGoLite(`${termsForSearch} "Mepco Schlenk Engineering College"`, 6)
  ]);

  const rawPool: WebSearchResult[] = [];
  if (siteHits.status === 'fulfilled') rawPool.push(...siteHits.value);
  if (collegeHits.status === 'fulfilled') rawPool.push(...collegeHits.value);

  const scored: { item: WebSearchResult; score: number }[] = [];
  const seenUrls = new Set<string>();

  for (const item of rawPool) {
    if (!item.url || seenUrls.has(item.url)) continue;
    seenUrls.add(item.url);

    const hay = `${item.title} ${item.snippet}`.toLowerCase();
    // Ensure ALL core query terms actually appear in the hit (avoid unrelated PDFs)
    if (coreTerms.length > 0 && !coreTerms.every((t) => hay.includes(t))) {
      continue;
    }

    let score = 0;
    if (item.domain.includes('mepcoeng.ac.in') || item.domain.includes('mepcoeng.irins.org')) score += 6;
    if (hay.includes('mepco schlenk engineering college')) score += 10;
    else if (hay.includes('mepco')) score += 6;
    if (/\b(professor|head of|head in|principal|faculty|department of|hod|dean|placement|nirf|accredited|sivakasi)\b/i.test(hay)) {
      score += 5;
    }
    if (/\b(is currently|is working as|is presently serving|areas of specialisation|research interests|years of teaching|ph\.d|personal information)\b/i.test(hay)) {
      score += 7;
    }
    if (/\b(form 8|application filing receipt|agent number|patent আবেদন|দখল)\b/i.test(hay)) {
      score -= 10;
    }
    if (/\b(kalasalingam|klu\.ac\.in|annamalai|psg)\b/i.test(hay) && !hay.includes('mepco')) {
      score -= 8;
    }

    if (score >= 8) {
      scored.push({ item, score });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, 5).map((s) => s.item);
}

export async function performLiveWebSearch(query: string): Promise<WebSearchResult[]> {
  const cleanQuery = query.trim();
  if (!cleanQuery) return [];

  const ddgHits = await fetchDuckDuckGoLite(cleanQuery, 6);
  if (ddgHits.length > 0) return ddgHits;

  try {
    const wikiRes = await fetch(
      `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(cleanQuery)}&srlimit=4&format=json`,
      { headers: { 'User-Agent': 'PhoenixWebsiteBot/1.0' } }
    );
    if (wikiRes.ok) {
      const json = (await wikiRes.json()) as {
        query?: { search?: { title: string; snippet: string }[] };
      };
      return (json.query?.search || []).map((item) => ({
        title: `${item.title} — Wikipedia`,
        url: `https://en.wikipedia.org/wiki/${encodeURIComponent(item.title.replace(/\s+/g, '_'))}`,
        snippet: stripTags(item.snippet),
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
