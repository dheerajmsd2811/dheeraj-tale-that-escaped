'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { X, ExternalLink, Mail, Phone, MapPin } from 'lucide-react';
import {
  PROFILE,
  DISCIPLINES,
  PROJECTS,
  EXPERIENCE,
  TESTIMONIALS,
  CORE_FAQS,
} from '@/data/portfolio';

interface QuickPortfolioDrawerProps {
  onClose: () => void;
}

/**
 * Accessible HTML view of ALL verified Stage 1 portfolio information so visitors
 * never need to complete a puzzle or wait through animations to read career data.
 */
export function QuickPortfolioDrawer({ onClose }: QuickPortfolioDrawerProps) {
  return (
    <motion.div
      className="drawer-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Dheeraj Kumar verified portfolio"
    >
      <motion.div
        className="book-drawer"
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12 }}
        transition={{ duration: 0.26 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="book-drawer-header">
          <div>
            <p className="book-drawer-eyebrow">
              Verified Portfolio · {PROFILE.yearsExperience} · {PROFILE.websitesLive} Live Sites
            </p>
            <h2 className="book-drawer-title">{PROFILE.name}</h2>
            <p style={{ fontSize: '0.88rem', color: 'rgba(251,243,228,0.8)', marginTop: 4 }}>
              {PROFILE.role} · {PROFILE.location}
            </p>
          </div>
          <button
            type="button"
            className="icon-close-btn"
            onClick={onClose}
            aria-label="Close portfolio drawer"
          >
            <X size={18} />
          </button>
        </div>

        <section className="portfolio-section">
          <h3>About</h3>
          <p style={{ lineHeight: 1.6, fontSize: '0.92rem', color: '#f3e7d1' }}>
            {PROFILE.aboutLead}
          </p>
          {PROFILE.about.map((para, i) => (
            <p
              key={i}
              style={{
                marginTop: 8,
                lineHeight: 1.58,
                fontSize: '0.84rem',
                color: 'rgba(251,243,228,0.78)',
              }}
            >
              {para}
            </p>
          ))}
        </section>

        <section className="portfolio-section">
          <h3>Disciplines & Verified Stack</h3>
          <div className="portfolio-cards-grid">
            {DISCIPLINES.map((d) => (
              <div key={d.index} className="portfolio-mini-card">
                <div style={{ fontWeight: 600, marginBottom: 4 }}>{d.title}</div>
                <p style={{ fontSize: '0.79rem', color: 'rgba(251,243,228,0.74)' }}>
                  {d.summary}
                </p>
                <div className="tag-row">
                  {d.tools.map((t) => (
                    <span key={t} className="tag-chip">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="portfolio-section">
          <h3>Selected Live Projects ({PROJECTS.length})</h3>
          <div className="portfolio-cards-grid">
            {PROJECTS.map((proj) => (
              <div key={proj.id} className="portfolio-mini-card">
                <div style={{ fontWeight: 600 }}>{proj.title}</div>
                <div
                  style={{
                    fontSize: '0.72rem',
                    color: 'rgba(251,243,228,0.58)',
                    marginTop: 2,
                  }}
                >
                  {proj.category} · {proj.region}
                </div>
                <p
                  style={{
                    fontSize: '0.78rem',
                    color: 'rgba(251,243,228,0.76)',
                    marginTop: 6,
                    lineHeight: 1.45,
                  }}
                >
                  {proj.summary}
                </p>
                <a
                  href={proj.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                    marginTop: 8,
                  }}
                >
                  <span>{proj.domain}</span>
                  <ExternalLink size={11} aria-hidden="true" />
                </a>
              </div>
            ))}
          </div>
        </section>

        <section className="portfolio-section">
          <h3>Experience & Education</h3>
          <div style={{ display: 'grid', gap: 10 }}>
            {EXPERIENCE.map((e, i) => (
              <div key={i} className="portfolio-mini-card">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: 6,
                  }}
                >
                  <strong>
                    {e.role} — {e.company}
                  </strong>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.72rem',
                      color: 'var(--gold)',
                    }}
                  >
                    {e.period}
                  </span>
                </div>
                <p
                  style={{
                    marginTop: 5,
                    fontSize: '0.8rem',
                    color: 'rgba(251,243,228,0.76)',
                  }}
                >
                  {e.details}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="portfolio-section">
          <h3>Testimonials</h3>
          <div className="portfolio-cards-grid">
            {TESTIMONIALS.map((t) => (
              <blockquote key={t.index} className="portfolio-mini-card">
                <p
                  style={{
                    fontStyle: 'italic',
                    fontSize: '0.8rem',
                    lineHeight: 1.5,
                    color: '#f5e9d3',
                  }}
                >
                  &ldquo;{t.quote}&rdquo;
                </p>
                <footer
                  style={{
                    marginTop: 8,
                    fontSize: '0.74rem',
                    color: 'var(--gold)',
                  }}
                >
                  {t.author} · {t.role}
                </footer>
              </blockquote>
            ))}
          </div>
        </section>

        <section className="portfolio-section">
          <h3>FAQ</h3>
          <div style={{ display: 'grid', gap: 8 }}>
            {CORE_FAQS.map((faq) => (
              <div key={faq.question} className="portfolio-mini-card">
                <strong style={{ fontSize: '0.86rem' }}>{faq.question}</strong>
                <p
                  style={{
                    marginTop: 4,
                    fontSize: '0.8rem',
                    color: 'rgba(251,243,228,0.75)',
                  }}
                >
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="portfolio-section">
          <h3>Contact & Social</h3>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 14,
              fontSize: '0.84rem',
              alignItems: 'center',
            }}
          >
            <a
              href={`mailto:${PROFILE.email}`}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--gold)' }}
            >
              <Mail size={14} /> {PROFILE.email}
            </a>
            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--turquoise)' }}
            >
              <Phone size={14} /> {PROFILE.phone}
            </a>
            <a
              href={PROFILE.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
            >
              <MapPin size={14} /> {PROFILE.location}
            </a>
          </div>
          <div className="tag-row" style={{ marginTop: 12 }}>
            {PROFILE.socials.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="tag-chip"
                style={{ textDecoration: 'none' }}
              >
                {s.label} ({s.handle}) ↗
              </a>
            ))}
          </div>
        </section>
      </motion.div>
    </motion.div>
  );
}
