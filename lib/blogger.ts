import {
  ArticleSection,
  BlogCategory,
  BlogPost,
  blogPosts as fallbackBlogPosts,
} from '@/lib/blogPosts';

interface BloggerImage {
  url?: string;
}

interface BloggerAuthor {
  displayName?: string;
}

interface BloggerPostItem {
  id: string;
  published?: string;
  updated?: string;
  url?: string;
  title?: string;
  content?: string;
  labels?: string[];
  author?: BloggerAuthor;
  images?: BloggerImage[];
}

interface BloggerFeedResponse {
  items?: BloggerPostItem[];
}

const FALLBACK_IMAGES = [
  '/blog_01.jpg',
  '/blog_02.jpg',
  '/blog_03.jpg',
  '/blog_04.jpg',
  '/blog_05.jpg',
  '/blog_06.jpg',
  '/blog_07.jpg',
  '/blog_08.jpg',
  '/blog_09.jpg',
];

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&rsquo;|&lsquo;/gi, "'")
    .replace(/&rdquo;|&ldquo;/gi, '"')
    .replace(/&ndash;/gi, '–')
    .replace(/&mdash;/gi, '—')
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)));
}

function stripHtmlTags(html: string): string {
  return decodeHtmlEntities(
    html
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<\/(p|div|li|h[1-6]|blockquote)>/gi, '\n')
      .replace(/<[^>]+>/g, ' ')
  )
    .replace(/[ \t]+/g, ' ')
    .replace(/\n\s*\n+/g, '\n')
    .trim();
}

function slugifyTitle(title: string, id: string): string {
  const base = title
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  if (!base) return `post-${id.slice(-6)}`;
  return base;
}

function extractImageUrl(item: BloggerPostItem, index: number): string {
  const explicitUrl = item.images?.[0]?.url;
  if (explicitUrl && /^https?:\/\//i.test(explicitUrl)) {
    return explicitUrl;
  }

  const imgMatch = item.content?.match(/<img[^>]+src=["']([^"']+)["']/i);
  if (imgMatch?.[1] && /^https?:\/\//i.test(imgMatch[1])) {
    return imgMatch[1];
  }

  return FALLBACK_IMAGES[index % FALLBACK_IMAGES.length];
}

function mapBloggerCategory(labels: string[] = []): BlogCategory {
  const joined = labels.join(' ').toLowerCase();
  if (
    joined.includes('health') ||
    joined.includes('ivf') ||
    joined.includes('fertility') ||
    joined.includes('clinic') ||
    joined.includes('lab') ||
    joined.includes('medical') ||
    joined.includes('acucare') ||
    joined.includes('ferticare')
  ) {
    return 'Healthcare Technology';
  }
  if (joined.includes('ai') || joined.includes('ml') || joined.includes('agent')) {
    return 'Artificial Intelligence';
  }
  if (joined.includes('design') || joined.includes('ui') || joined.includes('ux')) {
    return 'Design & Tools';
  }
  if (
    joined.includes('talent') ||
    joined.includes('intern') ||
    joined.includes('career') ||
    joined.includes('campus') ||
    joined.includes('academic')
  ) {
    return 'Talent & Mentorship';
  }
  return 'Engineering';
}

function extractSections(contentHtml: string, fallbackTitle: string): ArticleSection[] {
  const headingRegex = /<h[1-4][^>]*>([\s\S]*?)<\/h[1-4]>/gi;
  const sections: ArticleSection[] = [];
  let lastIndex = 0;
  let currentHeading = fallbackTitle;
  let match: RegExpExecArray | null;

  while ((match = headingRegex.exec(contentHtml)) !== null) {
    const chunk = contentHtml.slice(lastIndex, match.index);
    const chunkParagraphs = stripHtmlTags(chunk)
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line.length > 0);

    if (chunkParagraphs.length > 0) {
      sections.push({
        heading: currentHeading,
        paragraphs: chunkParagraphs,
      });
    }

    currentHeading = stripHtmlTags(match[1]) || 'Key Insights';
    lastIndex = headingRegex.lastIndex;
  }

  const tailParagraphs = stripHtmlTags(contentHtml.slice(lastIndex))
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  if (tailParagraphs.length > 0) {
    sections.push({
      heading: sections.length === 0 ? 'Overview' : currentHeading,
      paragraphs: tailParagraphs,
    });
  }

  if (sections.length === 0) {
    sections.push({
      heading: 'Overview',
      paragraphs: ['Read the full article dispatch from Acutix Soft LLP.'],
    });
  }

  return sections;
}

function formatPublishedDate(iso?: string): string {
  if (!iso) return 'Recent Dispatch';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return 'Recent Dispatch';
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

function estimateReadTime(plainText: string): string {
  const words = plainText.split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(2, Math.ceil(words / 200));
  return `${minutes} min read`;
}

function normalizeBloggerPost(
  item: BloggerPostItem,
  index: number,
  seenSlugs: Set<string>
): BlogPost {
  const rawTitle = decodeHtmlEntities((item.title || 'Acutix Journal Dispatch').trim());
  let slug = slugifyTitle(rawTitle, item.id);
  if (seenSlugs.has(slug)) {
    slug = `${slug}-${item.id.slice(-4)}`;
  }
  seenSlugs.add(slug);

  const rawHtml = item.content || '';
  const plainText = stripHtmlTags(rawHtml);
  const summary =
    plainText.length > 220
      ? `${plainText.slice(0, 217).replace(/\s+\S*$/, '')}...`
      : plainText || 'Engineering, healthcare SaaS, and digital growth insights from Acutix Soft LLP.';

  const sections = extractSections(rawHtml, rawTitle);
  const takeaways = sections
    .map((sec) => sec.paragraphs[0])
    .filter(Boolean)
    .slice(0, 3)
    .map((line) => (line.length > 150 ? `${line.slice(0, 147).replace(/\s+\S*$/, '')}...` : line));

  return {
    slug,
    image: extractImageUrl(item, index),
    title: rawTitle,
    summary,
    category: mapBloggerCategory(item.labels),
    publishedAt: formatPublishedDate(item.published),
    readTime: estimateReadTime(plainText),
    author: item.author?.displayName?.trim() || 'Acutix Editorial Team',
    authorRole: 'Acutix Journal',
    featured: index === 0,
    popularRank: index < 4 ? index + 1 : undefined,
    takeaways:
      takeaways.length > 0
        ? takeaways
        : ['Curated insights from Acutix Soft LLP product engineering and research.'],
    sections,
  };
}

/**
 * Fetches blog posts server-side from Google Blogger API v3 using server-only
 * BLOGGER_API_KEY and BLOGGER_BLOG_ID environment variables, merging cleanly with
 * curated local articles as resilient fallback.
 */
export async function getAllBlogPosts(): Promise<BlogPost[]> {
  const apiKey = process.env.BLOGGER_API_KEY?.trim();
  const blogId = process.env.BLOGGER_BLOG_ID?.trim();

  if (!apiKey || !blogId) {
    return fallbackBlogPosts;
  }

  try {
    const endpoint = `https://www.googleapis.com/blogger/v3/blogs/${encodeURIComponent(
      blogId
    )}/posts?key=${encodeURIComponent(apiKey)}&maxResults=25&fetchImages=true&fetchBodies=true`;

    const res = await fetch(endpoint, {
      next: { revalidate: 300 },
    });

    if (!res.ok) {
      return fallbackBlogPosts;
    }

    const data = (await res.json()) as BloggerFeedResponse;
    const items = Array.isArray(data.items) ? data.items : [];

    if (items.length === 0) {
      return fallbackBlogPosts;
    }

    const seenSlugs = new Set<string>();
    const bloggerPosts = items.map((item, idx) =>
      normalizeBloggerPost(item, idx, seenSlugs)
    );

    const staticAdditions = fallbackBlogPosts
      .filter((p) => !seenSlugs.has(p.slug))
      .map((p) => ({
        ...p,
        featured: false,
      }));

    return [...bloggerPosts, ...staticAdditions];
  } catch {
    return fallbackBlogPosts;
  }
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | undefined> {
  const posts = await getAllBlogPosts();
  return posts.find((post) => post.slug === slug);
}
