'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Canvas } from '@react-three/fiber';
import gsap from 'gsap';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Package, Briefcase, Sparkles, HelpCircle } from 'lucide-react';
import { FullStoryStage } from '../canvas/FullStoryStage';
import { DialogueOverlay } from './DialogueOverlay';
import { ChapterPanels } from './ChapterPanels';
import { StoryIndex } from './StoryIndex';
import { StoryInventory } from './StoryInventory';
import { QuickPortfolioDrawer } from './QuickPortfolioDrawer';
import { KeeperGuide } from './KeeperGuide';
import { WebGLFallback } from './WebGLFallback';
import { useStory } from '@/state/storyStore';
import {
  CHAPTER_CHOICE_PROGRESS,
  INVENTORY_ITEMS,
  getChapterForProgress,
  type ChapterId,
} from '@/data/story';

function detectWebGL(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

export function StoryApplication() {
  const router = useRouter();
  const {
    state,
    startStory,
    acceptHelpInk,
    setProgressScene,
    collectObject,
    placeBridgePiece,
    skipBridgePuzzle,
    recordProject,
    recordExperience,
    recordSkill,
    recordEducation,
    recordTestimonial,
    setContactState,
    restartStory,
  } = useStory();

  const progressRef = useRef<number>(0);
  const lastUiSyncRef = useRef<number>(0);
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const [progress, setProgress] = useState(0);

  // Prevent GSAP from capping frame deltas so playback keeps true wall-clock pace on slower GPUs/mobile
  useEffect(() => {
    gsap.ticker.lagSmoothing(0);
  }, []);
  const [webglReady, setWebglReady] = useState(true);
  const [indexOpen, setIndexOpen] = useState(false);
  const [inventoryOpen, setInventoryOpen] = useState(false);
  const [portfolioOpen, setPortfolioOpen] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);

  useEffect(() => {
    setWebglReady(detectWebGL());
  }, []);

  const syncStoryStateFromProgress = useCallback(
    (p: number) => {
      const ch = getChapterForProgress(p);
      const bookState =
        state.contactSubmissionState === 'success'
          ? 'closed-to-be-continued'
          : p < 0.017
            ? 'closed'
            : p < 0.023
              ? 'vibrating'
              : p < 0.03
                ? 'open'
                : p < 0.048
                  ? 'wind-burst'
                  : p < 0.072
                    ? 'portal-wide'
                    : p < 0.19
                      ? 'sketch-revealed'
                      : p < 0.83
                        ? state.discoveredObjects.includes('blue-ribbon')
                          ? 'ribbon-tied'
                          : 'sketch-revealed'
                        : p < 0.94
                          ? 'reunited'
                          : 'doorway-open';

      const inkState =
        state.contactSubmissionState === 'success'
          ? 'celebrating'
          : p < 0.026
            ? 'hidden'
            : p < 0.036
              ? 'emerging'
              : p < 0.04
                ? 'curious'
                : p < 0.043
                  ? 'worried'
                  : p < 0.049
                    ? 'offering'
                    : p < 0.054
                      ? 'excited'
                      : p < 0.19
                        ? 'running'
                        : p < 0.33
                          ? 'sailing'
                          : p < 0.47
                            ? 'climbing'
                            : p < 0.59
                              ? 'floating'
                              : 'curious';

      setProgressScene(ch.id, ch.number, bookState, inkState);
    },
    [setProgressScene, state.contactSubmissionState, state.discoveredObjects]
  );

  const animateTo = useCallback(
    (target: number, duration: number, ease = 'power1.inOut') => {
      tweenRef.current?.kill();
      if (!state.storyStarted && target > 0.005) startStory();
      const clamped = Math.max(0, Math.min(1, target));
      const proxy = { v: progressRef.current };
      tweenRef.current = gsap.to(proxy, {
        v: clamped,
        duration: state.reducedMotionEnabled ? 0.25 : duration,
        ease,
        onUpdate: () => {
          progressRef.current = proxy.v;
          const now = performance.now();
          if (
            now - lastUiSyncRef.current >= 32 ||
            Math.abs(proxy.v - clamped) < 0.0005
          ) {
            lastUiSyncRef.current = now;
            setProgress(proxy.v);
            syncStoryStateFromProgress(proxy.v);
          }
        },
        onComplete: () => {
          progressRef.current = clamped;
          setProgress(clamped);
          syncStoryStateFromProgress(clamped);
        },
      });
    },
    [startStory, state.reducedMotionEnabled, state.storyStarted, syncStoryStateFromProgress]
  );

  const handleStart = useCallback(() => {
    startStory();
    animateTo(CHAPTER_CHOICE_PROGRESS, 8.2, 'none');
  }, [animateTo, startStory]);

  const handleHelpInk = useCallback(() => {
    acceptHelpInk();
    animateTo(0.095, 6.2);
  }, [acceptHelpInk, animateTo]);

  const handleJump = useCallback(
    (target: number) => {
      if (target > CHAPTER_CHOICE_PROGRESS && !state.choiceAccepted) {
        acceptHelpInk();
      }
      animateTo(target, 2.1);
    },
    [acceptHelpInk, animateTo, state.choiceAccepted]
  );

  const handleScrub = useCallback(
    (next: number) => {
      tweenRef.current?.kill();
      if (!state.storyStarted && next > 0.004) startStory();
      if (next > CHAPTER_CHOICE_PROGRESS && !state.choiceAccepted) acceptHelpInk();
      const clamped = Math.max(0, Math.min(1, next));
      progressRef.current = clamped;
      setProgress(clamped);
      syncStoryStateFromProgress(clamped);
    },
    [acceptHelpInk, startStory, state.choiceAccepted, state.storyStarted, syncStoryStateFromProgress]
  );

  const handleRestart = useCallback(() => {
    tweenRef.current?.kill();
    setActiveProjectId(null);
    restartStory();
    progressRef.current = 0;
    setProgress(0);
  }, [restartStory]);

  // Continuous wheel scrubbing across all 9 chapters (locks gently only at Ch 01 choice pause)
  useEffect(() => {
    const anyModal =
      indexOpen || inventoryOpen || portfolioOpen || guideOpen || Boolean(activeProjectId);
    const onWheel = (e: WheelEvent) => {
      if (anyModal || !state.storyStarted) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest('.chapter-dock-panel')) return;
      e.preventDefault();
      tweenRef.current?.kill();
      let next = Math.max(0, Math.min(1, progressRef.current + e.deltaY * 0.00022));
      if (!state.choiceAccepted && next > CHAPTER_CHOICE_PROGRESS) {
        next = CHAPTER_CHOICE_PROGRESS;
      }
      progressRef.current = next;
      setProgress(next);
      syncStoryStateFromProgress(next);
    };
    window.addEventListener('wheel', onWheel, { passive: false });
    return () => window.removeEventListener('wheel', onWheel);
  }, [
    activeProjectId,
    guideOpen,
    indexOpen,
    inventoryOpen,
    portfolioOpen,
    state.choiceAccepted,
    state.storyStarted,
    syncStoryStateFromProgress,
  ]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIndexOpen(false);
        setInventoryOpen(false);
        setPortfolioOpen(false);
        setGuideOpen(false);
        setActiveProjectId(null);
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, []);

  useEffect(() => () => { tweenRef.current?.kill(); }, []);

  const currentChapterDef = getChapterForProgress(progress);
  const completedChapters = useMemo<ChapterId[]>(() => {
    const out: ChapterId[] = [];
    if (state.choiceAccepted) out.push('library');
    if (state.discoveredObjects.includes('brass-compass')) out.push('kingdom');
    if (state.discoveredObjects.includes('blue-ribbon')) out.push('ocean');
    if (state.discoveredObjects.includes('mechanical-bird')) out.push('mountains');
    if (state.discoveredObjects.includes('knowledge-fragment')) out.push('academy');
    if (state.discoveredObjects.includes('theatre-fragment')) out.push('theatre');
    if (state.discoveredObjects.includes('archive-fragment')) out.push('words');
    if (progress >= 0.94) out.push('last-page');
    if (state.storyCompleted) out.push('new-beginning');
    return out;
  }, [progress, state.choiceAccepted, state.discoveredObjects, state.storyCompleted]);

  const isDaylight =
    (progress >= 0.068 && progress < 0.34) || progress >= 0.935;
  const hudVisible = state.storyStarted || progress >= 0.008;
  const toastItem = INVENTORY_ITEMS.find((i) => i.id === state.lastCollectedToast);

  if (!webglReady) {
    return (
      <>
        <WebGLFallback onOpenPortfolio={() => setPortfolioOpen(true)} />
        <AnimatePresence>
          {portfolioOpen && (
            <QuickPortfolioDrawer onClose={() => setPortfolioOpen(false)} />
          )}
        </AnimatePresence>
      </>
    );
  }

  return (
    <div className="story-root">
      <div className="story-canvas-layer" aria-hidden="true">
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: [0, 1.72, 3.65], fov: 42, near: 0.1, far: 160 }}
          gl={{ antialias: true, powerPreference: 'high-performance' }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener('webglcontextlost', (e) => {
              e.preventDefault();
              setWebglReady(false);
            });
          }}
        >
          <FullStoryStage
            progressRef={progressRef}
            inkState={state.inkState}
            reducedMotion={state.reducedMotionEnabled}
            placedPieces={state.bridgePlacedPieces}
            compassCollected={state.discoveredObjects.includes('brass-compass')}
            ribbonAttached={state.discoveredObjects.includes('blue-ribbon')}
            birdAttached={state.discoveredObjects.includes('mechanical-bird')}
            openedProjects={state.openedProjects}
            discoveredCount={state.discoveredObjects.length}
            contactSuccess={state.contactSubmissionState === 'success'}
            onPlacePiece={placeBridgePiece}
            onCollectCompass={() => collectObject('brass-compass')}
            onSelectProject={(id) => {
              setActiveProjectId(id);
              recordProject(id);
            }}
            onSelectRole={(company) => recordExperience(company)}
            onSelectPillar={(id) => recordEducation(id)}
            onSelectTestimonial={(author) => recordTestimonial(author)}
            onOpenBlog={() => router.push('/blog')}
          />
        </Canvas>
      </div>

      <div className={`story-vignette ${isDaylight ? 'is-daylight' : ''}`} />

      <div className="sr-only">
        <h1>Dheeraj Kumar — The Tale That Escaped Its Book</h1>
        <p>
          Interactive 9-chapter 3D portfolio of Dheeraj Kumar, Web Developer &amp; UI/UX
          Designer in Bengaluru, India with 5+ years of experience and 100+ live websites.
        </p>
      </div>

      <AnimatePresence>
        {toastItem && (
          <motion.div
            key={toastItem.id}
            className="fragment-toast"
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            role="status"
          >
            <Sparkles size={14} color={toastItem.accent} aria-hidden="true" />
            <span>Collected: {toastItem.title}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="story-hud">
        <AnimatePresence>
          {hudVisible && (
            <motion.header
              className="hud-top-bar"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <button
                type="button"
                className={`story-pill-btn pointer-auto ${isDaylight ? 'is-daylight' : ''}`}
                onClick={() => setIndexOpen(true)}
                aria-label="Open The Story Index"
              >
                <BookOpen size={15} color="#f4c368" aria-hidden="true" />
                <span className="btn-text-desktop">Story Index</span>
              </button>

              <div className="hud-right-cluster">
                <button
                  type="button"
                  className={`story-pill-btn pointer-auto ${isDaylight ? 'is-daylight' : ''}`}
                  onClick={() => setGuideOpen(true)}
                  aria-label="Open The Keeper's Guide"
                >
                  <HelpCircle size={15} color="#ffa3b5" aria-hidden="true" />
                  <span className="btn-text-desktop">Guide</span>
                </button>
                <button
                  type="button"
                  className={`story-pill-btn pointer-auto ${isDaylight ? 'is-daylight' : ''}`}
                  onClick={() => setInventoryOpen(true)}
                  aria-label="Open collected artifacts inventory"
                >
                  <Package size={15} color="#2ec4b6" aria-hidden="true" />
                  <span className="btn-text-desktop">Inventory</span>
                  <span className="inventory-badge-count">
                    {state.discoveredObjects.length}
                  </span>
                </button>
                <button
                  type="button"
                  className={`story-pill-btn pointer-auto ${isDaylight ? 'is-daylight' : ''}`}
                  onClick={() => setPortfolioOpen(true)}
                  aria-label="Skip to verified portfolio information"
                >
                  <Briefcase size={15} color="#f4c368" aria-hidden="true" />
                  <span className="btn-text-desktop">Portfolio</span>
                </button>
              </div>
            </motion.header>
          )}
        </AnimatePresence>

        {/* Ch 01 opening text beats */}
        <DialogueOverlay
          progress={progress}
          storyStarted={state.storyStarted}
          choiceAccepted={state.choiceAccepted}
          onStart={handleStart}
          onHelpInk={handleHelpInk}
          onOpenPortfolio={() => setPortfolioOpen(true)}
        />

        {/* Ch 02–09 interactive diegetic panels */}
        <ChapterPanels
          progress={progress}
          state={state}
          activeProjectId={activeProjectId}
          onSelectProject={(id) => {
            setActiveProjectId(id);
            if (id) recordProject(id);
          }}
          onPlacePiece={placeBridgePiece}
          onSkipBridge={skipBridgePuzzle}
          onCollect={collectObject}
          onRecordSkill={recordSkill}
          onRecordExperience={recordExperience}
          onRecordEducation={recordEducation}
          onRecordTestimonial={recordTestimonial}
          onJump={handleJump}
          onContactState={setContactState}
          onRestart={handleRestart}
        />

        {/* Master 00–100% Continuous Timeline Scrubber */}
        <AnimatePresence>
          {hudVisible && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                bottom: 0,
                display: 'flex',
                justifyContent: 'center',
                padding: '0 16px 14px',
                pointerEvents: 'none',
              }}
            >
              <div className="timeline-strip">
                <span className="timeline-label">
                  Ch {currentChapterDef.number} · {currentChapterDef.title}
                </span>
                <div className="timeline-track">
                  <div
                    className="timeline-fill"
                    style={{ width: `${progress * 100}%` }}
                  />
                  <input
                    type="range"
                    min={0}
                    max={1000}
                    step={1}
                    value={Math.round(progress * 1000)}
                    aria-label="Scrub master story timeline"
                    className="timeline-range"
                    onChange={(e) => handleScrub(Number(e.target.value) / 1000)}
                  />
                </div>
                <span className="timeline-percent">
                  {Math.round(progress * 100).toString().padStart(2, '0')}%
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {indexOpen && (
          <StoryIndex
            currentChapter={state.currentChapter}
            completedChapters={completedChapters}
            onClose={() => setIndexOpen(false)}
            onJump={handleJump}
            onRestart={handleRestart}
            onSkipToPortfolio={() => setPortfolioOpen(true)}
          />
        )}
        {inventoryOpen && (
          <StoryInventory
            discoveredObjects={state.discoveredObjects}
            onClose={() => setInventoryOpen(false)}
          />
        )}
        {portfolioOpen && (
          <QuickPortfolioDrawer onClose={() => setPortfolioOpen(false)} />
        )}
        {guideOpen && <KeeperGuide onClose={() => setGuideOpen(false)} />}
      </AnimatePresence>
    </div>
  );
}
