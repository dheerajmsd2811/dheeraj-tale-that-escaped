export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  publishedAt: string;
  updatedAt?: string;
  readingTimeMinutes: number;
  featured?: boolean;
  coverAccent: string;
  content: BlogSection[];
}

export type BlogSection =
  | { type: 'heading'; id: string; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'code'; language: string; filename?: string; code: string };

/**
 * Verified Blog Publishing Archive.
 * Per Stage 1 Audit & Part 07/12 integrity rules: ZERO fabricated articles are
 * presented as published work. Add real authored posts to this array and they
 * automatically populate /blog, /blog/[slug], search, categories, tags, TOC,
 * related posts, RSS (/rss.xml), sitemap (/sitemap.xml), and BlogPosting JSON-LD.
 */
export const PUBLISHED_POSTS: BlogPost[] = [];

export function getAllCategories(posts: BlogPost[] = PUBLISHED_POSTS): string[] {
  return Array.from(new Set(posts.map((p) => p.category))).sort();
}

export function getAllTags(posts: BlogPost[] = PUBLISHED_POSTS): string[] {
  return Array.from(new Set(posts.flatMap((p) => p.tags))).sort();
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return PUBLISHED_POSTS.find((p) => p.slug === slug);
}

export function getRelatedPosts(post: BlogPost, limit = 3): BlogPost[] {
  return PUBLISHED_POSTS.filter((p) => p.slug !== post.slug)
    .filter(
      (p) =>
        p.category === post.category ||
        p.tags.some((t) => post.tags.includes(t))
    )
    .slice(0, limit);
}

export function getSiteUrl(): string {
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (envUrl) return envUrl.replace(/\/+$/, '');
  return 'https://dheeraj-the-developer.vercel.app';
}
