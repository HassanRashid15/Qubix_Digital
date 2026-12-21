const DEVTO_BASE = 'https://dev.to/api';

const FALLBACK_IMAGES: Record<string, string> = {
  'Web Development': 'https://images.unsplash.com/photo-1593720213428-28a5b9e94613?w=800&q=80',
  'Design': 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80',
  'AI/ML': 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80',
  'DevOps': 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=800&q=80',
  'Mobile': 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80',
  'Technology': 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80',
};

const DEFAULT_AVATAR = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80';

const TAG_TO_CATEGORY: Record<string, string> = {
  webdev: 'Web Development',
  javascript: 'Web Development',
  typescript: 'Web Development',
  react: 'Web Development',
  nextjs: 'Web Development',
  node: 'Web Development',
  html: 'Web Development',
  css: 'Web Development',
  design: 'Design',
  ux: 'Design',
  ui: 'Design',
  figma: 'Design',
  ai: 'AI/ML',
  machinelearning: 'AI/ML',
  artificialintelligence: 'AI/ML',
  llm: 'AI/ML',
  devops: 'DevOps',
  docker: 'DevOps',
  kubernetes: 'DevOps',
  cicd: 'DevOps',
  mobile: 'Mobile',
  ios: 'Mobile',
  android: 'Mobile',
  flutter: 'Mobile',
  reactnative: 'Mobile',
  technology: 'Technology',
  programming: 'Technology',
  software: 'Technology',
  opensource: 'Technology',
};

function mapCategory(tags: string[]): string {
  for (const tag of tags) {
    const cat = TAG_TO_CATEGORY[tag.toLowerCase()];
    if (cat) return cat;
  }
  return 'Technology';
}

function formatReadTime(minutes: number): string {
  return `${Math.max(1, minutes)} min read`;
}

function formatDate(dateStr: string): string {
  try {
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  } catch {
    return dateStr;
  }
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  category: string;
  date: string;
  readTime: string;
  author: {
    name: string;
    avatar: string;
  };
  tags: string[];
  url: string;
}

interface DevToArticle {
  id: number;
  title: string;
  description: string;
  cover_image: string | null;
  social_image: string;
  tag_list: string[];
  readable_publish_date: string;
  published_at: string;
  reading_time_minutes: number;
  user: {
    name: string;
    profile_image: string;
    profile_image_90: string;
  };
  slug: string;
  url: string;
  body_html?: string;
  body_markdown?: string;
}

function mapArticle(article: DevToArticle): BlogPost {
  const category = mapCategory(article.tag_list);
  return {
    id: String(article.id),
    title: article.title,
    excerpt: article.description || '',
    content: article.body_html || article.body_markdown || '',
    image:
      article.cover_image ||
      article.social_image ||
      FALLBACK_IMAGES[category] ||
      FALLBACK_IMAGES['Technology'],
    category,
    date:
      article.readable_publish_date || formatDate(article.published_at),
    readTime: formatReadTime(article.reading_time_minutes || 5),
    author: {
      name: article.user.name,
      avatar:
        article.user.profile_image_90 ||
        article.user.profile_image ||
        DEFAULT_AVATAR,
    },
    tags: article.tag_list,
    url: article.url,
  };
}

let postsCache: BlogPost[] | null = null;
let cacheTimestamp = 0;
const CACHE_TTL = 5 * 60 * 1000;

const FETCH_CONFIG = [
  { tag: 'webdev', count: 8 },
  { tag: 'react', count: 5 },
  { tag: 'typescript', count: 4 },
  { tag: 'ai', count: 5 },
  { tag: 'devops', count: 4 },
  { tag: 'design', count: 4 },
  { tag: 'mobile', count: 3 },
];

async function fetchAllArticles(): Promise<BlogPost[]> {
  if (postsCache && Date.now() - cacheTimestamp < CACHE_TTL) {
    return postsCache;
  }

  const requests = FETCH_CONFIG.map(({ tag, count }) =>
    fetch(
      `${DEVTO_BASE}/articles?tag=${tag}&per_page=${count}&state=rising`,
    )
      .then((r) => (r.ok ? r.json() : []))
      .catch(() => [] as DevToArticle[]),
  );

  const results = await Promise.all(requests);
  const seen = new Set<number>();
  const all: BlogPost[] = [];

  for (const articles of results) {
    if (!Array.isArray(articles)) continue;
    for (const article of articles) {
      if (
        !seen.has(article.id) &&
        article.title &&
        article.description
      ) {
        seen.add(article.id);
        all.push(mapArticle(article));
      }
    }
  }

  postsCache = all;
  cacheTimestamp = Date.now();
  return all;
}

export async function fetchBlogPosts(_language = 'en'): Promise<BlogPost[]> {
  return fetchAllArticles();
}

export async function fetchBlogPost(
  id: string,
  _language = 'en',
): Promise<BlogPost | null> {
  try {
    const numericId = parseInt(id, 10);
    if (!isNaN(numericId)) {
      const res = await fetch(`${DEVTO_BASE}/articles/${numericId}`);
      if (!res.ok) return null;
      const article: DevToArticle = await res.json();
      return mapArticle(article);
    }
    const all = await fetchAllArticles();
    return all.find((p) => p.id === id) ?? null;
  } catch {
    return null;
  }
}

export async function searchBlogPosts(query: string): Promise<BlogPost[]> {
  const all = await fetchAllArticles();
  const q = query.toLowerCase();
  return all.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.excerpt.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q)),
  );
}

export async function getPostsByCategory(
  category: string,
): Promise<BlogPost[]> {
  const all = await fetchAllArticles();
  if (category === 'All') return all;
  return all.filter((p) => p.category === category);
}
