import type { IncomingMessage, ServerResponse } from 'http';

export interface WebSearchResult {
  title: string;
  url: string;
  snippet: string;
  domain: string;
}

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

export function parseDuckDuckGoLiteHtml(html: string): WebSearchResult[] {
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

  const seenDomains = new Set<string>();
  for (let i = 0; i < links.length && results.length < 6; i++) {
    const { url, title } = links[i];
    const snippet = snippets[i] || '';
    if (!snippet || snippet.length < 20) continue;
    let domain = '';
    try {
      domain = new URL(url).hostname.replace(/^www\./, '');
    } catch {
      domain = 'web';
    }
    const key = `${domain}:${title.slice(0, 28).toLowerCase()}`;
    if (seenDomains.has(key)) continue;
    seenDomains.add(key);
    results.push({ title, url, snippet, domain });
  }

  return results;
}

export async function performLiveWebSearch(query: string): Promise<WebSearchResult[]> {
  const cleanQuery = query.trim();
  if (!cleanQuery) return [];

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 7500);

  try {
    const ddgUrl = `https://lite.duckduckgo.com/lite/?q=${encodeURIComponent(cleanQuery)}`;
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
      const parsed = parseDuckDuckGoLiteHtml(html);
      if (parsed.length > 0) return parsed;
    }
  } catch {
    // Fallback to Wikimedia search below
  } finally {
    clearTimeout(timer);
  }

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
  const query = (Array.isArray(qParam) ? qParam[0] : qParam) || reqUrl.searchParams.get('q') || '';

  const results = await performLiveWebSearch(query);
  res.statusCode = 200;
  res.end(JSON.stringify({ query, results }));
}
