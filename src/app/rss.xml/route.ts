import { PUBLISHED_POSTS, getSiteUrl } from '@/data/blog';

export function GET() {
  const siteUrl = getSiteUrl();
  const itemsXml = PUBLISHED_POSTS.map(
    (p) => `
    <item>
      <title><![CDATA[${p.title}]]></title>
      <link>${siteUrl}/blog/${p.slug}</link>
      <guid>${siteUrl}/blog/${p.slug}</guid>
      <description><![CDATA[${p.excerpt}]]></description>
      <pubDate>${new Date(p.publishedAt).toUTCString()}</pubDate>
    </item>`
  ).join('');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Dheeraj Kumar — The City of Forgotten Words</title>
    <link>${siteUrl}/blog</link>
    <description>Verified publishing feed for Dheeraj Kumar — Web Developer &amp; UI/UX Designer.</description>
    <language>en-in</language>${itemsXml}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
    },
  });
}
