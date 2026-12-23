'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Send, HelpCircle } from 'lucide-react';

interface GuideMessage {
  role: 'guide' | 'user';
  text: string;
}

interface KeeperGuideProps {
  onClose: () => void;
}

const SUGGESTIONS = [
  'What skills & platforms does Dheeraj use?',
  'Which companies has he worked with?',
  'Tell me about his education.',
  'How can I contact or hire him?',
];

/**
 * THE KEEPER'S GUIDE — honestly labelled FAQ-based guide backed by /api/guide
 * (verified Stage 1 portfolio knowledge base; uses server-side LLM only if configured,
 * otherwise transparently runs verified keyword/FAQ matching — zero fake AI pretense!).
 */
export function KeeperGuide({ onClose }: KeeperGuideProps) {
  const [messages, setMessages] = useState<GuideMessage[]>([
    {
      role: 'guide',
      text: "Welcome, traveler. I'm The Keeper's Guide — an FAQ-based lookup powered strictly by Dheeraj's verified portfolio records. Ask about his skills, 12 projects, 4 work roles, BSc degree, or contact details.",
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [modeLabel, setModeLabel] = useState('Verified FAQ Guide');

  const ask = async (query: string) => {
    const trimmed = query.trim();
    if (!trimmed || loading) return;
    setMessages((m) => [...m, { role: 'user', text: trimmed }]);
    setInput('');
    setLoading(true);
    try {
      const res = await fetch('/api/guide', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: trimmed }),
      });
      const data = (await res.json()) as { answer?: string; mode?: string };
      if (data.mode) setModeLabel(data.mode);
      setMessages((m) => [
        ...m,
        {
          role: 'guide',
          text:
            data.answer ??
            'I could not look that up right now. Email dheerajmsd2404@gmail.com directly.',
        },
      ]);
    } catch {
      setMessages((m) => [
        ...m,
        {
          role: 'guide',
          text: 'Connection hiccup. You can view the Portfolio drawer anytime or email dheerajmsd2404@gmail.com.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      className="drawer-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="The Keeper's Guide"
    >
      <motion.div
        className="book-drawer"
        style={{ maxWidth: 580 }}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 10 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="book-drawer-header">
          <div>
            <p className="book-drawer-eyebrow" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <HelpCircle size={12} /> {modeLabel}
            </p>
            <h2 className="book-drawer-title">The Keeper&rsquo;s Guide</h2>
          </div>
          <button
            type="button"
            className="icon-close-btn"
            onClick={onClose}
            aria-label="Close Keeper's Guide"
          >
            <X size={18} />
          </button>
        </div>

        <div className="guide-messages">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`guide-bubble ${msg.role === 'user' ? 'is-user' : 'is-guide'}`}
            >
              {msg.text}
            </div>
          ))}
          {loading && <div className="guide-bubble is-guide">Searching verified records…</div>}
        </div>

        <div className="tag-row" style={{ marginTop: 10 }}>
          {SUGGESTIONS.map((q) => (
            <button
              key={q}
              type="button"
              className="mini-tab-btn"
              onClick={() => ask(q)}
            >
              {q}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            ask(input);
          }}
          style={{ display: 'flex', gap: 8, marginTop: 12 }}
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about skills, projects, experience, contact..."
            aria-label="Ask The Keeper's Guide"
            className="guide-input"
          />
          <button type="submit" className="mini-accent-btn" disabled={loading}>
            <Send size={14} /> Send
          </button>
        </form>
      </motion.div>
    </motion.div>
  );
}
