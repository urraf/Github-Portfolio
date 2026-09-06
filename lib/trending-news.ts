/**
 * Real-time trending tech news scraper.
 * 
 * Fetches the latest trending tech stories from FREE sources:
 * - Hacker News (Firebase API - no key needed)
 * - Dev.to (Public API - no key needed)
 * - Google News RSS (Tech section - no key needed)
 * 
 * Used by the AI blog generator to write about CURRENT events.
 */

interface TrendingHeadline {
  title: string;
  description?: string;
  source: string;
  url?: string;
}

/**
 * Fetch top stories from Hacker News API.
 * Returns the top 10 story titles.
 */
async function fetchHackerNewsTop(): Promise<TrendingHeadline[]> {
  try {
    const res = await fetch('https://hacker-news.firebaseio.com/v0/topstories.json', {
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return [];
    
    const storyIds: number[] = await res.json();
    const top10Ids = storyIds.slice(0, 10);
    
    const stories = await Promise.all(
      top10Ids.map(async (id) => {
        try {
          const storyRes = await fetch(`https://hacker-news.firebaseio.com/v0/item/${id}.json`, {
            signal: AbortSignal.timeout(5000),
          });
          if (!storyRes.ok) return null;
          const story = await storyRes.json();
          return {
            title: story.title || '',
            description: story.text ? story.text.substring(0, 200) : '',
            source: 'Hacker News',
            url: story.url || `https://news.ycombinator.com/item?id=${id}`,
          } as TrendingHeadline;
        } catch {
          return null;
        }
      })
    );
    
    return stories.filter((s): s is TrendingHeadline => s !== null && s.title.length > 0);
  } catch (error) {
    console.warn('[TrendingNews] Hacker News fetch failed:', error);
    return [];
  }
}

/**
 * Fetch trending articles from Dev.to API.
 * Returns the top 10 trending articles from the past day.
 */
async function fetchDevToTrending(): Promise<TrendingHeadline[]> {
  try {
    const res = await fetch('https://dev.to/api/articles?top=1&per_page=10', {
      signal: AbortSignal.timeout(8000),
      headers: { 'Accept': 'application/json' },
    });
    if (!res.ok) return [];
    
    const articles = await res.json();
    
    return articles.map((article: any) => ({
      title: article.title || '',
      description: article.description || '',
      source: 'Dev.to',
      url: article.url || '',
    })).filter((a: TrendingHeadline) => a.title.length > 0);
  } catch (error) {
    console.warn('[TrendingNews] Dev.to fetch failed:', error);
    return [];
  }
}

/**
 * Fetch latest tech news from Google News RSS feed.
 * Parses the XML RSS feed without any external library.
 */
async function fetchGoogleNewsTech(): Promise<TrendingHeadline[]> {
  try {
    // Google News Technology topic RSS
    const res = await fetch(
      'https://news.google.com/rss/topics/CAAqJggKIiBDQkFTRWdvSUwyMHZNRGRqTVhZU0FtVnVHZ0pWVXlnQVAB?hl=en-US&gl=US&ceid=US:en',
      {
        signal: AbortSignal.timeout(8000),
        headers: { 'Accept': 'application/rss+xml, application/xml, text/xml' },
      }
    );
    if (!res.ok) return [];
    
    const xml = await res.text();
    
    // Simple XML parsing without external library
    const items: TrendingHeadline[] = [];
    const itemRegex = /<item>([\s\S]*?)<\/item>/g;
    const titleRegex = /<title><!\[CDATA\[(.*?)\]\]>|<title>(.*?)<\/title>/;
    
    let match;
    let count = 0;
    while ((match = itemRegex.exec(xml)) !== null && count < 10) {
      const itemXml = match[1];
      const titleMatch = titleRegex.exec(itemXml);
      const title = titleMatch ? (titleMatch[1] || titleMatch[2] || '') : '';
      
      if (title && title.length > 5) {
        items.push({
          title: title.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#39;/g, "'").replace(/&quot;/g, '"'),
          source: 'Google News',
        });
        count++;
      }
    }
    
    return items;
  } catch (error) {
    console.warn('[TrendingNews] Google News fetch failed:', error);
    return [];
  }
}

/**
 * Aggregate trending headlines from all sources.
 * Returns up to 15 headlines sorted by relevance/recency.
 * 
 * Falls back gracefully — if one source fails, others still work.
 */
export async function getTrendingNewsHeadlines(): Promise<TrendingHeadline[]> {
  console.log('[TrendingNews] Fetching real-time trending tech news...');
  
  // Fetch from all sources in parallel
  const [hnStories, devtoArticles, googleNews] = await Promise.all([
    fetchHackerNewsTop(),
    fetchDevToTrending(),
    fetchGoogleNewsTech(),
  ]);
  
  console.log(`[TrendingNews] Fetched: HN=${hnStories.length}, Dev.to=${devtoArticles.length}, Google=${googleNews.length}`);
  
  // Combine and shuffle to get a good mix
  const all: TrendingHeadline[] = [];
  
  // Take top 5 from each source for diversity
  all.push(...hnStories.slice(0, 5));
  all.push(...devtoArticles.slice(0, 5));
  all.push(...googleNews.slice(0, 5));
  
  // Shuffle the combined list
  for (let i = all.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [all[i], all[j]] = [all[j], all[i]];
  }
  
  return all.slice(0, 15);
}

/**
 * Format trending headlines into a string for the AI prompt.
 */
export function formatHeadlinesForPrompt(headlines: TrendingHeadline[]): string {
  if (headlines.length === 0) return '';
  
  return headlines
    .map((h, i) => {
      let line = `${i + 1}. [${h.source}] "${h.title}"`;
      if (h.description) line += ` — ${h.description.substring(0, 100)}`;
      return line;
    })
    .join('\n');
}
