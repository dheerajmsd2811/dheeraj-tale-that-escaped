import type { MetadataRoute } from 'next';
import { PUBLISHED_POSTS, getSiteUrl } from '@/data/blog';

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const now = new Date();
  return [
    { url: `${siteUrl}/`, lastModified: now, priority: 1.0 },
    { url: `${siteUrl}/projects`, lastModified: now, priority: 0.9 },
    { url: `${siteUrl}/blog`, lastModified: now, priority: 0.8 },
    ...PUBLISHED_POSTS.map((p) => ({
      url: `${siteUrl}/blog/${p.slug}`,
      lastModified: new Date(p.updatedAt ?? p.publishedAt),
      priority: 0.7,
    })),
  ];
}
