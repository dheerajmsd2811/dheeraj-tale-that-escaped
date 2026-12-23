import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  PUBLISHED_POSTS,
  getPostBySlug,
  getRelatedPosts,
  getSiteUrl,
} from '@/data/blog';

export function generateStaticParams() {
  return PUBLISHED_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: 'Article Not Found | Dheeraj Kumar' };
  const url = `${getSiteUrl()}/blog/${post.slug}`;
  return {
    title: `${post.title} | Dheeraj Kumar`,
    description: post.excerpt,
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      url,
      publishedTime: post.publishedAt,
    },
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const related = getRelatedPosts(post);
  const headings = post.content.filter((s) => s.type === 'heading');
  const articleUrl = `${getSiteUrl()}/blog/${post.slug}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    author: { '@type': 'Person', name: 'Dheeraj Kumar' },
    mainEntityOfPage: articleUrl,
  };

  return (
    <main className="web-page-shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="web-page-inner" style={{ maxWidth: 780 }}>
        <nav className="web-page-nav" aria-label="Article navigation">
          <Link href="/blog">← Back to Archive</Link>
          <Link href="/">Interactive Story</Link>
        </nav>

        <article style={{ marginTop: 28 }}>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: post.coverAccent }}>
            {post.category} · {post.publishedAt} · {post.readingTimeMinutes} min read
          </p>
          <h1
            style={{
              marginTop: 8,
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(2rem, 4.5vw, 3.1rem)',
              lineHeight: 1.15,
            }}
          >
            {post.title}
          </h1>
          <p style={{ marginTop: 12, fontSize: '1.05rem', color: 'rgba(251,243,228,0.82)' }}>
            {post.excerpt}
          </p>

          {headings.length > 0 && (
            <aside
              style={{
                marginTop: 22,
                padding: 16,
                borderRadius: 12,
                border: '1px solid rgba(244,195,104,0.22)',
                background: 'rgba(255,255,255,0.03)',
              }}
            >
              <strong style={{ fontSize: '0.78rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: '#f4c368' }}>
                Table of Contents
              </strong>
              <ul style={{ marginTop: 8, paddingLeft: 18, display: 'grid', gap: 4 }}>
                {headings.map((h) => (
                  <li key={h.id}>
                    <a href={`#${h.id}`} style={{ color: '#fbf3e4', fontSize: '0.88rem' }}>
                      {h.text}
                    </a>
                  </li>
                ))}
              </ul>
            </aside>
          )}

          <div style={{ marginTop: 26, display: 'grid', gap: 16, lineHeight: 1.72 }}>
            {post.content.map((block, i) => {
              if (block.type === 'heading') {
                return (
                  <h2
                    key={i}
                    id={block.id}
                    style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', marginTop: 10 }}
                  >
                    {block.text}
                  </h2>
                );
              }
              if (block.type === 'list') {
                return (
                  <ul key={i} style={{ paddingLeft: 20, display: 'grid', gap: 6 }}>
                    {block.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                );
              }
              if (block.type === 'code') {
                return (
                  <pre
                    key={i}
                    style={{
                      padding: 16,
                      borderRadius: 12,
                      background: '#0f0818',
                      border: '1px solid rgba(244,195,104,0.2)',
                      overflowX: 'auto',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.82rem',
                    }}
                  >
                    <code>{block.code}</code>
                  </pre>
                );
              }
              return <p key={i}>{block.text}</p>;
            })}
          </div>

          <div className="tag-row" style={{ marginTop: 28 }}>
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(articleUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mini-tab-btn"
              style={{ textDecoration: 'none' }}
            >
              Share on LinkedIn ↗
            </a>
          </div>

          {related.length > 0 && (
            <section style={{ marginTop: 36 }}>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem' }}>
                Related Articles
              </h2>
              <div className="portfolio-cards-grid" style={{ marginTop: 12 }}>
                {related.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/blog/${r.slug}`}
                    className="portfolio-mini-card"
                    style={{ textDecoration: 'none', color: 'inherit' }}
                  >
                    <strong>{r.title}</strong>
                    <p style={{ marginTop: 4, fontSize: '0.8rem', color: 'rgba(251,243,228,0.75)' }}>
                      {r.excerpt}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </article>
      </div>
    </main>
  );
}
