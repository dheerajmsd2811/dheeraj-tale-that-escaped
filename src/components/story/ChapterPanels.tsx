'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  X,
  ExternalLink,
  Compass,
  Sparkles,
  KeyRound,
  Feather,
  BookOpen,
  Mail,
  Phone,
  MapPin,
  CheckCircle2,
  ArrowRight,
  RotateCcw,
} from 'lucide-react';
import {
  PROFILE,
  PROJECTS,
  EXPERIENCE,
  TESTIMONIALS,
} from '@/data/portfolio';
import {
  SKILL_DOORS,
  LEARNING_PILLARS,
  ALL_FAQS,
  VERIFIED_SERVICES,
  type SkillDoorId,
} from '@/data/portfolioExtended';
import type { BridgePieceId, StoryState } from '@/state/storyStore';
import type { InventoryObjectId } from '@/data/story';

interface ChapterPanelsProps {
  progress: number;
  state: StoryState;
  activeProjectId: string | null;
  onSelectProject: (id: string | null) => void;
  onPlacePiece: (piece: BridgePieceId) => void;
  onSkipBridge: () => void;
  onCollect: (id: InventoryObjectId) => void;
  onRecordSkill: (id: string) => void;
  onRecordExperience: (id: string) => void;
  onRecordEducation: (id: string) => void;
  onRecordTestimonial: (id: string) => void;
  onJump: (p: number) => void;
  onContactState: (s: 'idle' | 'submitting' | 'success' | 'error') => void;
  onRestart: () => void;
}

export function ChapterPanels(props: ChapterPanelsProps) {
  const { progress, state } = props;

  const [activeDoor, setActiveDoor] = useState<SkillDoorId>('structure');
  const [activeSkillId, setActiveSkillId] = useState<string>('wordpress');
  const [showAbout, setShowAbout] = useState(false);
  const [activeRole, setActiveRole] = useState<string>('Brandshark');
  const [activePillar, setActivePillar] = useState<string>('bsc-ux-dev');
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);
  const [faqOpen, setFaqOpen] = useState(false);

  useEffect(() => {
    if (!faqOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFaqOpen(false);
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [faqOpen]);

  // Contact form state (never persisted in localStorage!)
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formSubject, setFormSubject] = useState('General Inquiry');
  const [formMessage, setFormMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [formFeedback, setFormFeedback] = useState<string | null>(null);

  const activeProject = PROJECTS.find((p) => p.id === props.activeProjectId);
  const currentDoor = SKILL_DOORS.find((d) => d.id === activeDoor) ?? SKILL_DOORS[0];
  const allSkills = SKILL_DOORS.flatMap((d) => d.skills);
  const selectedSkill =
    allSkills.find((s) => s.id === activeSkillId) ?? currentDoor.skills[0];

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormFeedback(null);
    if (!formName.trim() || !formEmail.trim() || !formMessage.trim()) {
      setFormFeedback('Please fill in your name, email, and message.');
      return;
    }
    props.onContactState('submitting');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formName.trim(),
          email: formEmail.trim(),
          phone: formPhone.trim(),
          service: formSubject,
          message: formMessage.trim(),
          website: honeypot, // honeypot
        }),
      });
      const data = (await res.json()) as { ok?: boolean; message?: string; error?: string };
      if (!res.ok || !data.ok) {
        props.onContactState('error');
        setFormFeedback(data.error ?? 'Could not send message. Please try again.');
        return;
      }
      props.onContactState('success');
      setFormFeedback(data.message ?? 'Message received.');
      setFormName('');
      setFormEmail('');
      setFormPhone('');
      setFormMessage('');
    } catch {
      props.onContactState('error');
      setFormFeedback('Network error. You can email dheerajmsd2404@gmail.com directly.');
    }
  };

  // --- CHAPTER 02 (0.08–0.19): Bridge Puzzle, About Reveal, 5 Skill Doors, Brass Compass ---
  if (progress >= 0.08 && progress < 0.19) {
    const bridgeDone = state.bridgePlacedPieces.length >= 3;
    const hasCompass = state.discoveredObjects.includes('brass-compass');
    const pieces: { id: BridgePieceId; label: string; color: string }[] = [
      { id: 'structural', label: 'Structural Arch', color: '#ff7b6b' },
      { id: 'connection', label: 'Connection Beam', color: '#b5a0e8' },
      { id: 'surface', label: 'Surface Deck', color: '#ffe373' },
    ];

    return (
      <div className="chapter-dock-panel">
        <div className="dock-header-row">
          <div>
            <span className="dock-eyebrow">Ch 02 · Kingdom of Unfinished Things</span>
            <p className="dock-quote">
              {hasCompass
                ? '“We’re learning how this world works. Maybe that’s how we find the missing page.”'
                : '“Looks like somebody forgot to finish this place.”'}
            </p>
          </div>
          <div className="dock-chip-actions">
            <button
              type="button"
              className="mini-tab-btn"
              onClick={() => setShowAbout((v) => !v)}
            >
              {showAbout ? 'Hide About' : 'Read About'}
            </button>
            {!hasCompass && (
              <button
                type="button"
                className="mini-accent-btn"
                onClick={() => props.onCollect('brass-compass')}
              >
                <Compass size={13} /> Collect Brass Compass
              </button>
            )}
          </div>
        </div>

        {/* Interactive Bridge Repair (Click/Tap or Skip) */}
        {!bridgeDone && (
          <div className="dock-sub-row">
            <span className="dock-sub-label">Repair the bridge:</span>
            {pieces.map((pc) => {
              const placed = state.bridgePlacedPieces.includes(pc.id);
              return (
                <button
                  key={pc.id}
                  type="button"
                  disabled={placed}
                  className={`mini-tab-btn ${placed ? 'is-done' : ''}`}
                  style={{ borderColor: placed ? pc.color : undefined }}
                  onClick={() => props.onPlacePiece(pc.id)}
                >
                  {placed ? `✓ ${pc.label}` : `+ Place ${pc.label}`}
                </button>
              );
            })}
            <button
              type="button"
              className="mini-link-btn"
              onClick={props.onSkipBridge}
            >
              Skip puzzle
            </button>
          </div>
        )}

        {/* Concise About Reveal */}
        {showAbout && (
          <div className="dock-content-box">
            <strong>{PROFILE.aboutLead}</strong>
            <p style={{ marginTop: 6 }}>{PROFILE.about[0]}</p>
            <p style={{ marginTop: 6 }}>{PROFILE.about[1]}</p>
          </div>
        )}

        {/* 5 Ability Doors — Verified Skills Graph (zero fake percentages!) */}
        <div className="dock-sub-row" style={{ marginTop: 8 }}>
          {SKILL_DOORS.map((door) => (
            <button
              key={door.id}
              type="button"
              className={`mini-tab-btn ${activeDoor === door.id ? 'is-active' : ''}`}
              style={
                activeDoor === door.id
                  ? { borderColor: door.accent, color: door.accent }
                  : undefined
              }
              onClick={() => {
                setActiveDoor(door.id);
                setActiveSkillId(door.skills[0].id);
              }}
            >
              Door {door.letter} · {door.title}
            </button>
          ))}
        </div>

        <div className="dock-content-box" style={{ marginTop: 8 }}>
          <div className="tag-row" style={{ marginTop: 0 }}>
            {currentDoor.skills.map((sk) => {
              const isSelected = sk.id === selectedSkill.id;
              const isRelated = selectedSkill.related.includes(sk.id);
              return (
                <button
                  key={sk.id}
                  type="button"
                  className="mini-skill-chip"
                  style={{
                    borderColor: isSelected
                      ? currentDoor.accent
                      : isRelated
                        ? '#2ec4b6'
                        : 'rgba(251,243,228,0.18)',
                    background: isSelected
                      ? 'rgba(244,195,104,0.2)'
                      : isRelated
                        ? 'rgba(46,196,182,0.16)'
                        : 'rgba(255,255,255,0.04)',
                  }}
                  onClick={() => {
                    setActiveSkillId(sk.id);
                    props.onRecordSkill(sk.id);
                  }}
                >
                  {sk.label}
                </button>
              );
            })}
          </div>
          <p style={{ marginTop: 8, fontSize: '0.8rem', lineHeight: 1.48 }}>
            <strong>{selectedSkill.label}:</strong> {selectedSkill.purpose}
          </p>
          <p style={{ marginTop: 4, fontSize: '0.72rem', color: 'rgba(251,243,228,0.62)' }}>
            Connected skills:{' '}
            {selectedSkill.related
              .map((rid) => allSkills.find((s) => s.id === rid)?.label ?? rid)
              .join(' · ')}
          </p>
        </div>

        {hasCompass && (
          <div className="dock-next-row">
            <button
              type="button"
              className="mini-accent-btn"
              onClick={() => props.onJump(0.24)}
            >
              Sail to Painted Ocean <ArrowRight size={13} />
            </button>
          </div>
        )}
      </div>
    );
  }

  // --- CHAPTER 03 (0.19–0.33): Painted Ocean & 12 Verified Projects ---
  if (progress >= 0.19 && progress < 0.33) {
    const hasRibbon = state.discoveredObjects.includes('blue-ribbon');
    return (
      <>
        <div className="chapter-dock-panel">
          <div className="dock-header-row">
            <div>
              <span className="dock-eyebrow">
                Ch 03 · The Painted Ocean · {state.openedProjects.length} / {PROJECTS.length} explored
              </span>
              <p className="dock-quote">
                Painter: &ldquo;Everything we create leaves something behind.&rdquo;
              </p>
            </div>
            <div className="dock-chip-actions">
              <Link href="/projects" className="mini-tab-btn" style={{ textDecoration: 'none' }}>
                All Projects Page ↗
              </Link>
              {!hasRibbon && (
                <button
                  type="button"
                  className="mini-accent-btn"
                  onClick={() => props.onCollect('blue-ribbon')}
                >
                  <Sparkles size={13} /> Claim Blue Ribbon
                </button>
              )}
              {hasRibbon && (
                <button
                  type="button"
                  className="mini-accent-btn"
                  onClick={() => props.onJump(0.39)}
                >
                  Clockwork Mountains <ArrowRight size={13} />
                </button>
              )}
            </div>
          </div>

          <div className="dock-scroll-chips">
            {PROJECTS.map((proj) => (
              <button
                key={proj.id}
                type="button"
                className="mini-tab-btn"
                style={{
                  borderColor: state.openedProjects.includes(proj.id)
                    ? proj.accent
                    : undefined,
                }}
                onClick={() => props.onSelectProject(proj.id)}
              >
                {proj.index} · {proj.title}
              </button>
            ))}
          </div>
        </div>

        {/* Project Showcase Modal */}
        {activeProject && (
          <motion.div
            className="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => props.onSelectProject(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${activeProject.title} project details`}
          >
            <div className="book-drawer" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 620 }}>
              <div className="book-drawer-header">
                <div>
                  <p className="book-drawer-eyebrow">
                    {activeProject.category} · {activeProject.region}
                  </p>
                  <h2 className="book-drawer-title">{activeProject.title}</h2>
                  <p style={{ fontSize: '0.84rem', color: 'rgba(251,243,228,0.72)' }}>
                    {activeProject.kicker}
                  </p>
                </div>
                <button
                  type="button"
                  className="icon-close-btn"
                  onClick={() => props.onSelectProject(null)}
                  aria-label="Close project"
                >
                  <X size={18} />
                </button>
              </div>
              <div
                style={{
                  marginTop: 18,
                  padding: 18,
                  borderRadius: 14,
                  background: `linear-gradient(135deg, ${activeProject.accent}28, rgba(20,10,29,0.85))`,
                  border: `1px solid ${activeProject.accent}66`,
                }}
              >
                <p style={{ fontSize: '0.92rem', lineHeight: 1.6 }}>
                  {activeProject.description}
                </p>
                <div className="tag-row" style={{ marginTop: 12 }}>
                  {activeProject.tags.map((t) => (
                    <span key={t} className="tag-chip">
                      {t}
                    </span>
                  ))}
                </div>
                <p style={{ marginTop: 12, fontSize: '0.74rem', color: 'rgba(251,243,228,0.6)' }}>
                  Note: Source screenshots under `/assets/uploads/*` were unavailable (HTTP 404) on the audited live site; visit the live website below to view current production screens.
                </p>
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-help-ink"
                  style={{ marginTop: 14, textDecoration: 'none' }}
                >
                  <span>Visit Live Website ({activeProject.domain})</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </>
    );
  }

  // --- CHAPTER 04 (0.33–0.47): Clockwork Mountains (4 Verified Chronological Roles + Key + Bird) ---
  if (progress >= 0.33 && progress < 0.47) {
    const workRoles = [...EXPERIENCE.filter((e) => e.type === 'Work')].reverse();
    const roleEntry =
      workRoles.find((r) => r.company === activeRole) ?? workRoles[0];
    const hasKey = state.discoveredObjects.includes('golden-key');
    const hasBird = state.discoveredObjects.includes('mechanical-bird');

    return (
      <div className="chapter-dock-panel">
        <div className="dock-header-row">
          <div>
            <span className="dock-eyebrow">
              Ch 04 · Clockwork Mountains · {hasBird ? 'Engine Running' : 'Engine Frozen'}
            </span>
            <p className="dock-quote">
              Four chronological builder stages powering one connected craft.
            </p>
          </div>
          <div className="dock-chip-actions">
            {!hasKey && (
              <button
                type="button"
                className="mini-accent-btn"
                onClick={() => props.onCollect('golden-key')}
              >
                <KeyRound size={13} /> Retrieve Golden Key
              </button>
            )}
            {hasKey && !hasBird && (
              <button
                type="button"
                className="mini-accent-btn"
                onClick={() => props.onCollect('mechanical-bird')}
              >
                <Feather size={13} /> Repair Mechanical Bird
              </button>
            )}
            {hasBird && (
              <button
                type="button"
                className="mini-accent-btn"
                onClick={() => props.onJump(0.525)}
              >
                Upside-Down Academy <ArrowRight size={13} />
              </button>
            )}
          </div>
        </div>

        <div className="dock-sub-row">
          {workRoles.map((r) => (
            <button
              key={r.company}
              type="button"
              className={`mini-tab-btn ${roleEntry.company === r.company ? 'is-active' : ''}`}
              onClick={() => {
                setActiveRole(r.company);
                props.onRecordExperience(r.company);
              }}
            >
              {r.period} · {r.company.split(' ')[0]}
            </button>
          ))}
        </div>

        <div className="dock-content-box" style={{ marginTop: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 6 }}>
            <strong>
              {roleEntry.role} — {roleEntry.company}
            </strong>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: '#f4c368' }}>
              {roleEntry.period}
            </span>
          </div>
          <p style={{ marginTop: 6, fontSize: '0.82rem', lineHeight: 1.5 }}>
            {roleEntry.details}
          </p>
        </div>
      </div>
    );
  }

  // --- CHAPTER 05 (0.47–0.59): Upside-Down Academy (BSc & Verified Learning Pillars) ---
  if (progress >= 0.47 && progress < 0.59) {
    const pillar =
      LEARNING_PILLARS.find((p) => p.id === activePillar) ?? LEARNING_PILLARS[0];
    const hasKnowledge = state.discoveredObjects.includes('knowledge-fragment');

    return (
      <div className="chapter-dock-panel">
        <div className="dock-header-row">
          <div>
            <span className="dock-eyebrow">Ch 05 · Upside-Down Academy</span>
            <p className="dock-quote">Verified education & continuous craft pillars.</p>
          </div>
          <div className="dock-chip-actions">
            {!hasKnowledge ? (
              <button
                type="button"
                className="mini-accent-btn"
                onClick={() => props.onCollect('knowledge-fragment')}
              >
                <BookOpen size={13} /> Collect Knowledge Fragment
              </button>
            ) : (
              <button
                type="button"
                className="mini-accent-btn"
                onClick={() => props.onJump(0.64)}
              >
                Theatre of Many Voices <ArrowRight size={13} />
              </button>
            )}
          </div>
        </div>

        <div className="dock-sub-row">
          {LEARNING_PILLARS.map((lp) => (
            <button
              key={lp.id}
              type="button"
              className={`mini-tab-btn ${pillar.id === lp.id ? 'is-active' : ''}`}
              style={pillar.id === lp.id ? { borderColor: lp.accent } : undefined}
              onClick={() => {
                setActivePillar(lp.id);
                props.onRecordEducation(lp.id);
              }}
            >
              {lp.hall}
            </button>
          ))}
        </div>

        <div className="dock-content-box" style={{ marginTop: 8 }}>
          <strong>
            {pillar.title} <span style={{ color: pillar.accent, fontWeight: 400 }}>· {pillar.period}</span>
          </strong>
          <p style={{ marginTop: 5, fontSize: '0.82rem' }}>{pillar.summary}</p>
          <div className="tag-row">
            {pillar.highlights.map((h) => (
              <span key={h} className="tag-chip">
                {h}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // --- CHAPTER 06 (0.59–0.70): Theatre of Many Voices (3 Genuine Testimonials) ---
  if (progress >= 0.59 && progress < 0.7) {
    const t = TESTIMONIALS[activeTestimonialIdx] ?? TESTIMONIALS[0];
    const hasTheatre = state.discoveredObjects.includes('theatre-fragment');

    return (
      <div className="chapter-dock-panel">
        <div className="dock-header-row">
          <div>
            <span className="dock-eyebrow">Ch 06 · Theatre of Many Voices</span>
            <p className="dock-quote">
              Keeper: &ldquo;Every creation carries the fingerprints of the people who helped make it.&rdquo;
            </p>
          </div>
          <div className="dock-chip-actions">
            {!hasTheatre ? (
              <button
                type="button"
                className="mini-accent-btn"
                onClick={() => props.onCollect('theatre-fragment')}
              >
                <Sparkles size={13} /> Collect &ldquo;CONNECTION&rdquo;
              </button>
            ) : (
              <button
                type="button"
                className="mini-accent-btn"
                onClick={() => props.onJump(0.755)}
              >
                City of Forgotten Words <ArrowRight size={13} />
              </button>
            )}
          </div>
        </div>

        <div className="dock-sub-row">
          {TESTIMONIALS.map((item, idx) => (
            <button
              key={item.author}
              type="button"
              className={`mini-tab-btn ${activeTestimonialIdx === idx ? 'is-active' : ''}`}
              onClick={() => {
                setActiveTestimonialIdx(idx);
                props.onRecordTestimonial(item.author);
              }}
            >
              Spotlight {item.index} · {item.author}
            </button>
          ))}
        </div>

        <blockquote className="dock-content-box" style={{ marginTop: 8 }}>
          <p style={{ fontStyle: 'italic', fontSize: '0.86rem', lineHeight: 1.55 }}>
            &ldquo;{t.quote}&rdquo;
          </p>
          <footer style={{ marginTop: 6, fontSize: '0.75rem', color: '#f4c368' }}>
            {t.author} — {t.role}
          </footer>
        </blockquote>
      </div>
    );
  }

  // --- CHAPTER 07 (0.70–0.83): City of Forgotten Words (/blog Archive) ---
  if (progress >= 0.7 && progress < 0.83) {
    const hasArchive = state.discoveredObjects.includes('archive-fragment');

    return (
      <div className="chapter-dock-panel">
        <div className="dock-header-row">
          <div>
            <span className="dock-eyebrow">Ch 07 · City of Forgotten Words</span>
            <p className="dock-quote">
              Keeper: &ldquo;Everything you have discovered belongs to the ending.&rdquo;
            </p>
          </div>
          <div className="dock-chip-actions">
            <Link href="/blog" className="mini-tab-btn" style={{ textDecoration: 'none' }}>
              Open /blog Archive ↗
            </Link>
            {!hasArchive ? (
              <button
                type="button"
                className="mini-accent-btn"
                onClick={() => props.onCollect('archive-fragment')}
              >
                <Feather size={13} /> Fold Archive Bird
              </button>
            ) : (
              <button
                type="button"
                className="mini-accent-btn"
                onClick={() => props.onJump(0.88)}
              >
                Return to Library <ArrowRight size={13} />
              </button>
            )}
          </div>
        </div>
        <div className="dock-content-box">
          <p style={{ fontSize: '0.82rem', lineHeight: 1.52 }}>
            The unfinished manuscript reveals the final page was <strong>never destroyed</strong> — it was removed deliberately so its discoveries could converge back at the Library. Real publishing routes (<code>/blog</code>, <code>/blog/[slug]</code>, RSS, sitemap, structured data) are live and ready for genuine authored articles (zero fabricated posts).
          </p>
        </div>
      </div>
    );
  }

  // --- CHAPTER 08 (0.83–0.94): The Last Page (Climax) ---
  if (progress >= 0.83 && progress < 0.94) {
    return (
      <div className="chapter-dock-panel">
        <div className="dock-header-row">
          <div>
            <span className="dock-eyebrow">
              Ch 08 · The Last Page · {state.discoveredObjects.length} / 8 Artifacts Reunited
            </span>
            <p className="dock-quote">
              Keeper: &ldquo;Some stories are not finished by their authors. Some are finished by the people who discover them.&rdquo;
            </p>
          </div>
          <button
            type="button"
            className="mini-accent-btn"
            onClick={() => props.onJump(0.975)}
          >
            Step Through Doorway <ArrowRight size={13} />
          </button>
        </div>
        <div className="dock-content-box">
          <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.08rem', color: '#f4c368' }}>
            EVERYTHING THAT EXISTS BEGINS WITH AN IDEA. AND EVERY IDEA CAN BECOME SOMETHING MORE.
          </p>
          <p style={{ marginTop: 4, fontSize: '0.82rem', color: 'rgba(251,243,228,0.78)' }}>
            Keeper: &ldquo;The next chapter is yours.&rdquo;
          </p>
        </div>
      </div>
    );
  }

  // --- CHAPTER 09 (0.94–1.00): A New Beginning (Functional Contact Form + FAQ Book) ---
  if (progress >= 0.94) {
    const succeeded = state.contactSubmissionState === 'success';

    return (
      <>
        <div className="chapter-dock-panel is-finale">
          <div className="dock-header-row">
            <div>
              <span className="dock-eyebrow">Ch 09 · A New Beginning</span>
              <p className="dock-quote">
                {succeeded
                  ? 'TO BE CONTINUED...'
                  : 'Every story needs a next chapter. What shall we create?'}
              </p>
            </div>
            <div className="dock-chip-actions">
              <button
                type="button"
                className="mini-tab-btn"
                onClick={() => setFaqOpen(true)}
              >
                <BookOpen size={13} /> Open FAQ Book
              </button>
              {succeeded && (
                <button
                  type="button"
                  className="mini-accent-btn"
                  onClick={props.onRestart}
                >
                  <RotateCcw size={13} /> Experience Again
                </button>
              )}
            </div>
          </div>

          {succeeded ? (
            <div className="dock-content-box" style={{ textAlign: 'center', padding: 18 }}>
              <CheckCircle2 size={28} color="#7de0b8" style={{ margin: '0 auto 8px' }} />
              <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', color: '#fbf3e4' }}>
                A new seed has been planted on the final page.
              </p>
              <p style={{ marginTop: 6, fontSize: '0.82rem', color: 'rgba(251,243,228,0.78)' }}>
                {formFeedback}
              </p>
            </div>
          ) : (
            <form onSubmit={handleContactSubmit} className="finale-contact-form" noValidate>
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                style={{ position: 'absolute', left: '-9999px', width: 1, height: 1 }}
              />
              <div className="form-grid-2">
                <label className="form-field">
                  <span>Name *</span>
                  <input
                    type="text"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="Your name"
                  />
                </label>
                <label className="form-field">
                  <span>Email *</span>
                  <input
                    type="email"
                    required
                    value={formEmail}
                    onChange={(e) => setFormEmail(e.target.value)}
                    placeholder="you@example.com"
                  />
                </label>
                <label className="form-field">
                  <span>Subject</span>
                  <select
                    value={formSubject}
                    onChange={(e) => setFormSubject(e.target.value)}
                  >
                    <option value="General Inquiry">General Inquiry</option>
                    {VERIFIED_SERVICES.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="form-field">
                  <span>Phone (optional)</span>
                  <input
                    type="tel"
                    value={formPhone}
                    onChange={(e) => setFormPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                  />
                </label>
              </div>
              <label className="form-field" style={{ marginTop: 8 }}>
                <span>Message *</span>
                <textarea
                  rows={2}
                  required
                  value={formMessage}
                  onChange={(e) => setFormMessage(e.target.value)}
                  placeholder="Tell me about your website, timeline, or idea..."
                />
              </label>
              <div className="finale-form-footer">
                <div className="finale-contact-links">
                  <a href={`mailto:${PROFILE.email}`}>
                    <Mail size={12} /> {PROFILE.email}
                  </a>
                  <a href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}>
                    <Phone size={12} /> {PROFILE.phone}
                  </a>
                  <a href={PROFILE.mapUrl} target="_blank" rel="noopener noreferrer">
                    <MapPin size={12} /> Bengaluru
                  </a>
                  {PROFILE.socials.map((s) => (
                    <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer">
                      {s.label} ↗
                    </a>
                  ))}
                </div>
                <button
                  type="submit"
                  className="cta-help-ink"
                  disabled={state.contactSubmissionState === 'submitting'}
                  style={{ marginTop: 0, padding: '10px 20px' }}
                >
                  {state.contactSubmissionState === 'submitting'
                    ? 'Sending…'
                    : 'Write Next Chapter ↗'}
                </button>
              </div>
              {formFeedback && (
                <p
                  role="alert"
                  style={{
                    marginTop: 6,
                    fontSize: '0.78rem',
                    color: state.contactSubmissionState === 'error' ? '#ff9d90' : '#7de0b8',
                  }}
                >
                  {formFeedback}
                </p>
              )}
            </form>
          )}
        </div>

        {/* Independent FAQ Book Modal */}
        {faqOpen && (
          <motion.div
            className="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFaqOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Frequently asked questions book"
          >
            <div className="book-drawer" onClick={(e) => e.stopPropagation()}>
              <div className="book-drawer-header">
                <div>
                  <p className="book-drawer-eyebrow">The Companion FAQ Book</p>
                  <h2 className="book-drawer-title">Verified Questions & Answers</h2>
                </div>
                <button
                  type="button"
                  className="icon-close-btn"
                  onClick={() => setFaqOpen(false)}
                  aria-label="Close FAQ book"
                >
                  <X size={18} />
                </button>
              </div>
              <div style={{ display: 'grid', gap: 10, marginTop: 16 }}>
                {ALL_FAQS.map((item) => (
                  <div key={item.question} className="portfolio-mini-card">
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: '#f4c368' }}>
                      {item.category}
                    </span>
                    <div style={{ fontWeight: 600, marginTop: 2 }}>{item.question}</div>
                    <p style={{ fontSize: '0.82rem', marginTop: 4, color: 'rgba(251,243,228,0.8)', lineHeight: 1.5 }}>
                      {item.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </>
    );
  }

  return null;
}
