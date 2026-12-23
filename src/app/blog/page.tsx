import type { Metadata } from 'next';
import Link from 'next/link';
import { getSiteUrl } from '@/data/blog';
import { BlogIndexClient } from '@/components/blog/BlogIndexClient';

export const metadata: Metadata = {
  title: 'City of Forgotten Words — Blog | Dheeraj Kumar',
  description:
    'Publishing archive for Dheeraj Kumar — web development, Shopify, WordPress, and UI/UX engineering articles.',
  alternates: {
    canonical: `${getSiteUrl()}/blog`,
  },
};

export default function BlogIndexPage() {
  return (
    <main className="web-page-shell">
      <div className="web-page-inner">
        <nav className="web-page-nav" aria-label="Blog navigation">
          <Link href="/">← Back to Interactive Story</Link>
          <div style={{ display: 'flex', gap: 16 }}>
            <Link href="/projects">Projects</Link>
            <a href="/rss.xml">RSS</a>
          </div>
        </nav>

        <header style={{ marginTop: 28 }}>
          <p
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 11,
              letterSpacing: '0.24em',
              textTransform: 'uppercase',
              color: '#f4c368',
            }}
          >
            Chapter 07 · City of Forgotten Words
          </p>
          <h1
            style={{
              marginTop: 8,
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(2.2rem, 5vw, 3.6rem)',
            }}
          >
            The Knowledge Archive
          </h1>
          <p style={{ marginTop: 8, color: 'rgba(251,243,228,0.8)', maxWidth: '60ch' }}>
            Standard, crawlable, high-readability publishing routes integrated directly with the interactive story.
          </p>
        </header>

        <BlogIndexClient />
      </div>
    </main>
  );
}
