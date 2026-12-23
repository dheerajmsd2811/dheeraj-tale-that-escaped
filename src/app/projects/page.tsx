import type { Metadata } from 'next';
import Link from 'next/link';
import { ExternalLink } from 'lucide-react';
import { PROJECTS, PROFILE } from '@/data/portfolio';
import { getSiteUrl } from '@/data/blog';

export const metadata: Metadata = {
  title: 'Projects — 12 Verified Client Websites | Dheeraj Kumar',
  description:
    'Verified live websites built by Dheeraj Kumar across India, Australia, and the UAE — Shopify stores, WordPress sites, and responsive custom web engineering.',
  alternates: { canonical: `${getSiteUrl()}/projects` },
};

export default function ProjectsPage() {
  return (
    <main className="web-page-shell">
      <div className="web-page-inner">
        <nav className="web-page-nav" aria-label="Projects navigation">
          <Link href="/">← Back to Interactive Story</Link>
          <div style={{ display: 'flex', gap: 16 }}>
            <Link href="/blog">Blog</Link>
            <a href={`mailto:${PROFILE.email}`}>Contact</a>
          </div>
        </nav>

        <header style={{ marginTop: 28 }}>
          <p
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 11,
              letterSpacing: '0.24em',
              textTransform: 'uppercase',
              color: '#7ce8e0',
            }}
          >
            Chapter 03 · The Painted Ocean
          </p>
          <h1
            style={{
              marginTop: 8,
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(2.2rem, 5vw, 3.6rem)',
            }}
          >
            12 Verified Live Client Projects
          </h1>
          <p style={{ marginTop: 8, color: 'rgba(251,243,228,0.8)', maxWidth: '64ch' }}>
            Accessible index of all 12 projects verified in the Stage 1 Audit across India, Australia, and the UAE.
          </p>
        </header>

        <div className="portfolio-cards-grid" style={{ marginTop: 28 }}>
          {PROJECTS.map((proj) => (
            <article
              key={proj.id}
              className="portfolio-mini-card"
              style={{ borderTop: `3px solid ${proj.accent}` }}
            >
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: proj.accent }}>
                {proj.index} · {proj.region} · {proj.shortCategory}
              </span>
              <h2 style={{ marginTop: 6, fontFamily: 'var(--font-serif)', fontSize: '1.45rem' }}>
                {proj.title}
              </h2>
              <p style={{ marginTop: 6, fontSize: '0.84rem', color: 'rgba(251,243,228,0.8)', lineHeight: 1.55 }}>
                {proj.description}
              </p>
              <div className="tag-row">
                {proj.tags.map((t) => (
                  <span key={t} className="tag-chip">
                    {t}
                  </span>
                ))}
              </div>
              <a
                href={proj.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  marginTop: 12,
                }}
              >
                <span>Open {proj.domain}</span>
                <ExternalLink size={12} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
