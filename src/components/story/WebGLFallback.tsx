'use client';

import React from 'react';
import { PROFILE, PROJECTS } from '@/data/portfolio';

export function WebGLFallback({ onOpenPortfolio }: { onOpenPortfolio: () => void }) {
  return (
    <main
      style={{
        minHeight: '100dvh',
        padding: '48px 24px',
        background: 'linear-gradient(160deg, #1b0d26, #35163f 55%, #16091f)',
        color: '#fbf3e4',
        overflowY: 'auto',
      }}
    >
      <div style={{ maxWidth: 820, margin: '0 auto' }}>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.24em', color: '#f4c368' }}>
          THE TALE THAT ESCAPED ITS BOOK · ACCESSIBLE EDITION
        </p>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', marginTop: 10 }}>
          {PROFILE.name}
        </h1>
        <p style={{ marginTop: 8, fontSize: '1.05rem', color: '#f2e4c9' }}>
          {PROFILE.role} · {PROFILE.location}
        </p>
        <p style={{ marginTop: 16, lineHeight: 1.65, color: 'rgba(251,243,228,0.82)' }}>
          {PROFILE.aboutLead} (3D WebGL is unavailable on this browser/device, so the full verified portfolio is presented directly below.)
        </p>
        <button
          type="button"
          className="cta-help-ink"
          onClick={onOpenPortfolio}
          style={{ marginTop: 22 }}
        >
          Open Complete Verified Portfolio
        </button>

        <section style={{ marginTop: 36 }}>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem', marginBottom: 12 }}>
            Featured Live Websites
          </h2>
          <div className="portfolio-cards-grid">
            {PROJECTS.slice(0, 6).map((p) => (
              <div key={p.id} className="portfolio-mini-card">
                <strong>{p.title}</strong>
                <p style={{ fontSize: '0.82rem', marginTop: 4, color: 'rgba(251,243,228,0.75)' }}>
                  {p.summary}
                </p>
                <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-block', marginTop: 8 }}>
                  {p.domain} ↗
                </a>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
