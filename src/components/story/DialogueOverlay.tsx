'use client';

import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';
import { CHAPTER_CHOICE_PROGRESS } from '@/data/story';
import { PROFILE } from '@/data/portfolio';

interface DialogueOverlayProps {
  progress: number;
  storyStarted: boolean;
  choiceAccepted: boolean;
  onStart: () => void;
  onHelpInk: () => void;
  onOpenPortfolio: () => void;
}

/**
 * Chapter 01 cinematic text beats mapped to master 00%–08% timeline.
 * Chapters 02–09 render their interactive diegetic panels via ChapterPanels.tsx.
 */
export function DialogueOverlay({
  progress,
  storyStarted,
  choiceAccepted,
  onStart,
  onHelpInk,
  onOpenPortfolio,
}: DialogueOverlayProps) {
  const showBegin = !storyStarted && progress < 0.006;
  const showEpigraph1 = storyStarted && progress >= 0.008 && progress < 0.0155;
  const showEpigraph2 = storyStarted && progress >= 0.0155 && progress < 0.0235;
  const showKeeper1 = progress >= 0.036 && progress < 0.0415;
  const showKeeper2 = progress >= 0.0415 && progress < CHAPTER_CHOICE_PROGRESS - 0.0015;
  const showChoice =
    progress >= CHAPTER_CHOICE_PROGRESS - 0.0015 &&
    progress < 0.052 &&
    !choiceAccepted;
  const showIdentity = progress >= 0.054 && progress < 0.07;

  if (progress >= 0.08) return null;

  return (
    <>
      <AnimatePresence>
        {showBegin && (
          <motion.div
            key="begin-curtain"
            className="begin-curtain"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
          >
            <button
              type="button"
              className="begin-spark-btn"
              onClick={onStart}
              aria-label="Begin the interactive story"
            >
              <Sparkles size={16} aria-hidden="true" />
              <span>Begin the Tale</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {progress < 0.08 && (
        <div className="cinematic-center-copy" aria-live="polite">
          <AnimatePresence mode="wait">
            {showEpigraph1 && (
              <motion.p
                key="epi-1"
                className="opening-epigraph"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.18 }}
              >
                There are stories that have never been told.
              </motion.p>
            )}
            {showEpigraph2 && (
              <motion.p
                key="epi-2"
                className="opening-epigraph"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.18 }}
              >
                And stories that have forgotten how to end.
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      )}

      <AnimatePresence>
        {showIdentity && (
          <motion.div
            key="identity-portal"
            className="identity-portal-overlay"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.25 }}
          >
            <div className="identity-scrim">
              <span className="identity-kicker">{PROFILE.role}</span>
              <h1 className="identity-name">{PROFILE.shortName}</h1>
              <p className="identity-tagline">{PROFILE.identityBanner}</p>
              <button
                type="button"
                className="identity-contact-shortcut"
                onClick={onOpenPortfolio}
              >
                <span>{PROFILE.location} · Contact</span>
                <ArrowRight size={13} aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="hud-bottom-stage">
        <AnimatePresence mode="wait">
          {showKeeper1 && (
            <motion.div
              key="keeper-1"
              className="dialogue-card"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
            >
              <div className="dialogue-speaker is-keeper">The Keeper</div>
              <p className="dialogue-line">&ldquo;The final chapter is gone.&rdquo;</p>
            </motion.div>
          )}
          {showKeeper2 && (
            <motion.div
              key="keeper-2"
              className="dialogue-card"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
            >
              <div className="dialogue-speaker is-keeper">The Keeper</div>
              <p className="dialogue-line">
                &ldquo;Without it, these worlds will never know how their story ends.&rdquo;
              </p>
            </motion.div>
          )}
          {showChoice && (
            <motion.div
              key="choice-witness"
              className="dialogue-card"
              initial={{ opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
            >
              <div className="dialogue-speaker is-prompt">
                The story needs a witness.
              </div>
              <p className="dialogue-line">
                INK holds out a glowing torn page from the spine.
              </p>
              <button
                type="button"
                className="cta-help-ink"
                onClick={onHelpInk}
              >
                <Sparkles size={14} aria-hidden="true" />
                <span>Help INK find the ending</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
