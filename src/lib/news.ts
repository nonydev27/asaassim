import { cacheLife } from "next/cache";
import { newsSources, type NewsSource } from "@/data/news";
import type { NewsItem } from "@/types";

const PER_SOURCE = 3;
const MAX_ITEMS = 15;

// Latest headlines from every feed in data/news.ts, newest first.
// Cached for an hour so the site never hammers the feeds; a feed that is down
// is simply skipped.
export async function getNews(): Promise<NewsItem[]> {
  "use cache";
  cacheLife("hours");

  const results = await Promise.allSettled(newsSources.map(fetchSource));
  return results
    .flatMap((result) => (result.status === "fulfilled" ? result.value : []))
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, MAX_ITEMS);
}

async function fetchSource(source: NewsSource): Promise<NewsItem[]> {
  const res = await fetch(source.url, {
    headers: { "User-Agent": "Mozilla/5.0 (portfolio news reader)" },
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`${source.name}: HTTP ${res.status}`);
  const xml = await res.text();

  // RSS uses <item>, Atom uses <entry>
  const blocks = [...xml.matchAll(/<(item|entry)\b[\s\S]*?<\/\1>/g)].map((m) => m[0]);

  return blocks.slice(0, PER_SOURCE).flatMap((block) => {
    const title = clean(tag(block, "title"));
    const link =
      clean(tag(block, "link")) ||
      block.match(/<link\b[^>]*rel="alternate"[^>]*href="([^"]+)"/)?.[1] ||
      block.match(/<link\b[^>]*href="([^"]+)"/)?.[1] ||
      "";
    const rawDate = tag(block, "pubDate") || tag(block, "published") || tag(block, "updated");
    const date = new Date(clean(rawDate));
    const summary = clean(tag(block, "description") || tag(block, "summary") || tag(block, "content"));

    if (!title || !link.startsWith("http") || Number.isNaN(date.getTime())) return [];
    return [
      {
        title,
        link,
        date: date.toISOString(),
        summary: summary.length > 180 ? `${summary.slice(0, 177).trimEnd()}…` : summary,
        source: source.name,
        category: source.category,
      },
    ];
  });
}

function tag(block: string, name: string) {
  return block.match(new RegExp(`<${name}\\b[^>]*>([\\s\\S]*?)</${name}>`))?.[1] ?? "";
}

function clean(text: string) {
  return text
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&apos;|&#8217;|&rsquo;/g, "'")
    .replace(/&#8216;|&lsquo;/g, "'")
    .replace(/&#822[01];|&[lr]dquo;/g, '"')
    .replace(/&#8211;|&ndash;/g, "–")
    .replace(/&#8212;|&mdash;/g, "—")
    .replace(/&#8230;|&hellip;/g, "…")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}
