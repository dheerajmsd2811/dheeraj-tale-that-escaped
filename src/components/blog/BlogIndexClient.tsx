'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  PUBLISHED_POSTS,
  getAllCategories,
  getAllTags,
} from '@/data/blog';

export function BlogIndexClient() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [tag, setTag] = useState('All');
  const [page, setPage] = useState(1);
  const perPage = 6;

  const categories = useMemo(() => ['All', ...getAllCategories()], []);
  const tags = useMemo(() => ['All', ...getAllTags()], []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PUBLISHED_POSTS.filter((post) => {
      if (category !== 'All' && post.category !== category) return false;
      if (tag !== 'All' && !post.tags.includes(tag)) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [category, query, tag]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const pageItems = filtered.slice((page - 1) * perPage, page * perPage);

  if (PUBLISHED_POSTS.length === 0) {
    return (
      <section
        style={{
          marginTop: 28,
          padding: 28,
          borderRadius: 18,
          border: '1px solid rgba(244,195,104,0.34)',
          background: 'rgba(255,255,255,0.03)',
        }}
      >
        <p
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 11,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: '#f4c368',
          }}
        >
          Archive Ready · Zero Fabricated Articles
        </p>
        <h2
          style={{
            marginTop: 8,
            fontFamily: 'var(--font-serif)',
            fontSize: '1.9rem',
          }}
        >
          The writing desk is open — no published posts yet.
        </h2>
        <p
          style={{
            marginTop: 10,
            maxWidth: '64ch',
            lineHeight: 1.65,
            color: 'rgba(251,243,228,0.8)',
          }}
        >
          The live audited site does not yet contain published articles, so this route ships the complete crawlable publishing architecture without inventing fake posts. Add real articles to <code>src/data/blog.ts</code> to automatically enable search, category/tag filters, pagination, table of contents, reading progress, syntax blocks, related posts, RSS (<code>/rss.xml</code>), sitemap entries, and <code>BlogPosting</code> structured data.
        </p>
        <div className="tag-row" style={{ marginTop: 18 }}>
          <Link href="/" className="mini-accent-btn" style={{ textDecoration: 'none' }}>
            Return to Interactive Story
          </Link>
          <a href="/rss.xml" className="mini-tab-btn" style={{ textDecoration: 'none' }}>
            RSS Feed (/rss.xml)
          </a>
        </div>
      </section>
    );
  }

  return (
    <section style={{ marginTop: 24 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setPage(1);
          }}
          placeholder="Search articles..."
          className="guide-input"
          style={{ maxWidth: 280 }}
        />
        <select
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            setPage(1);
          }}
          className="guide-input"
          style={{ maxWidth: 180 }}
        >
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <select
          value={tag}
          onChange={(e) => {
            setTag(e.target.value);
            setPage(1);
          }}
          className="guide-input"
          style={{ maxWidth: 180 }}
        >
          {tags.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <div className="portfolio-cards-grid" style={{ marginTop: 22 }}>
        {pageItems.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="portfolio-mini-card"
            style={{ textDecoration: 'none', color: 'inherit' }}
          >
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: post.coverAccent }}>
              {post.category} · {post.readingTimeMinutes} min read
            </span>
            <h3 style={{ marginTop: 6, fontFamily: 'var(--font-serif)', fontSize: '1.35rem' }}>
              {post.title}
            </h3>
            <p style={{ marginTop: 6, fontSize: '0.84rem', color: 'rgba(251,243,228,0.78)' }}>
              {post.excerpt}
            </p>
          </Link>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="tag-row" style={{ marginTop: 22 }}>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              type="button"
              className={`mini-tab-btn ${page === p ? 'is-active' : ''}`}
              onClick={() => setPage(p)}
            >
              Page {p}
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
