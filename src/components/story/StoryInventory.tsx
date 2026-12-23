'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { X, Sparkles } from 'lucide-react';
import { INVENTORY_ITEMS, type InventoryObjectId } from '@/data/story';

interface StoryInventoryProps {
  discoveredObjects: InventoryObjectId[];
  onClose: () => void;
}

export function StoryInventory({
  discoveredObjects,
  onClose,
}: StoryInventoryProps) {
  return (
    <motion.div
      className="drawer-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Story Inventory"
    >
      <motion.div
        className="book-drawer"
        initial={{ opacity: 0, y: 20, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: 0.25 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="book-drawer-header">
          <div>
            <p className="book-drawer-eyebrow">
              Recovered Artifacts · {discoveredObjects.length} / {INVENTORY_ITEMS.length}
            </p>
            <h2 className="book-drawer-title">The Book&rsquo;s Inventory</h2>
          </div>
          <button
            type="button"
            className="icon-close-btn"
            onClick={onClose}
            aria-label="Close inventory"
          >
            <X size={18} />
          </button>
        </div>

        <div className="inventory-grid">
          {INVENTORY_ITEMS.map((item) => {
            const found = discoveredObjects.includes(item.id);
            return (
              <div
                key={item.id}
                className={`inventory-slot ${found ? 'is-found' : ''}`}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: 6,
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 10,
                      letterSpacing: '0.16em',
                      textTransform: 'uppercase',
                      color: found ? item.accent : 'rgba(251,243,228,0.45)',
                    }}
                  >
                    {found ? 'Collected' : 'Undiscovered'}
                  </span>
                  {found && <Sparkles size={13} color={item.accent} aria-hidden="true" />}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.15rem',
                    fontWeight: 600,
                    color: found ? '#fbf3e4' : 'rgba(251,243,228,0.52)',
                  }}
                >
                  {item.title}
                </div>
                <p
                  style={{
                    marginTop: 4,
                    fontSize: '0.76rem',
                    color: 'rgba(251,243,228,0.68)',
                    lineHeight: 1.4,
                  }}
                >
                  {found ? item.purpose : item.originChapter}
                </p>
              </div>
            );
          })}
        </div>
      </motion.div>
    </motion.div>
  );
}
