'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { X, RotateCcw, Briefcase, Check } from 'lucide-react';
import { CHAPTERS, type ChapterId } from '@/data/story';

interface StoryIndexProps {
  currentChapter: ChapterId;
  completedChapters: ChapterId[];
  onClose: () => void;
  onJump: (progress: number) => void;
  onRestart: () => void;
  onSkipToPortfolio: () => void;
}

export function StoryIndex({
  currentChapter,
  completedChapters,
  onClose,
  onJump,
  onRestart,
  onSkipToPortfolio,
}: StoryIndexProps) {
  return (
    <motion.div
      className="drawer-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="The Story Index"
    >
      <motion.div
        className="book-drawer"
        initial={{ opacity: 0, y: 20, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: 0.22 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="book-drawer-header">
          <div>
            <p className="book-drawer-eyebrow">The Story Index · All 9 Chapters Unlocked</p>
            <h2 className="book-drawer-title">The Tale That Escaped Its Book</h2>
          </div>
          <button
            type="button"
            className="icon-close-btn"
            onClick={onClose}
            aria-label="Close Story Index"
          >
            <X size={18} />
          </button>
        </div>

        <div className="chapter-grid">
          {CHAPTERS.map((ch) => {
            const isCurrent = ch.id === currentChapter;
            const isDone = completedChapters.includes(ch.id);
            return (
              <button
                key={ch.id}
                type="button"
                className="chapter-card is-live"
                style={isCurrent ? { borderColor: '#f4c368' } : undefined}
                onClick={() => {
                  onJump(ch.jumpProgress);
                  onClose();
                }}
              >
                <div
                  className="chapter-swatch"
                  style={{
                    background: `linear-gradient(90deg, ${ch.palette[0]}, ${ch.palette[1]}, ${ch.palette[2]})`,
                  }}
                />
                <div className="chapter-meta">
                  <span>
                    Ch {ch.number} · {ch.range}
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    {isDone && <Check size={11} color="#7de0b8" />}
                    {isCurrent ? 'Current' : 'Visit'}
                  </span>
                </div>
                <div className="chapter-name">{ch.title}</div>
                <p className="chapter-desc">{ch.portfolioSection}</p>
              </button>
            );
          })}
        </div>

        <div className="drawer-footer-actions">
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button
              type="button"
              className="arrival-secondary-btn"
              onClick={() => {
                onRestart();
                onClose();
              }}
            >
              <RotateCcw
                size={13}
                aria-hidden="true"
                style={{ marginRight: 6, verticalAlign: '-2px' }}
              />
              Restart Story
            </button>
            <Link href="/blog" className="arrival-secondary-btn" style={{ textDecoration: 'none' }}>
              Blog (/blog)
            </Link>
            <Link href="/projects" className="arrival-secondary-btn" style={{ textDecoration: 'none' }}>
              Projects (/projects)
            </Link>
          </div>
          <button
            type="button"
            className="story-pill-btn"
            onClick={() => {
              onClose();
              onSkipToPortfolio();
            }}
          >
            <Briefcase size={14} aria-hidden="true" />
            <span>Skip to Verified Portfolio</span>
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
