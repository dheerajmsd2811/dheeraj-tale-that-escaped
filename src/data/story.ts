export type ChapterId =
  | 'library'
  | 'kingdom'
  | 'ocean'
  | 'mountains'
  | 'academy'
  | 'theatre'
  | 'words'
  | 'last-page'
  | 'new-beginning';

export type InventoryObjectId =
  | 'first-fragment'
  | 'brass-compass'
  | 'blue-ribbon'
  | 'golden-key'
  | 'mechanical-bird'
  | 'knowledge-fragment'
  | 'theatre-fragment'
  | 'archive-fragment';

export interface ChapterDefinition {
  id: ChapterId;
  number: string;
  title: string;
  range: string;
  start: number;
  end: number;
  jumpProgress: number;
  portfolioSection: string;
  description: string;
  palette: [string, string, string];
}

export interface InventoryItemDefinition {
  id: InventoryObjectId;
  title: string;
  originChapter: string;
  purpose: string;
  accent: string;
}

/**
 * Exact master timeline ranges (0.00 -> 1.00 = 00% -> 100%) locked in Part 03/11.
 */
export const CHAPTERS: ChapterDefinition[] = [
  {
    id: 'library',
    number: '01',
    title: 'The Library Between Worlds',
    range: '00–08%',
    start: 0.0,
    end: 0.08,
    jumpProgress: 0.042,
    portfolioSection: 'Introduction & Identity',
    description:
      'A spark in darkness reveals an impossible library where INK escapes a book missing its final chapter.',
    palette: ['#231130', '#f2a65a', '#2ec4b6'],
  },
  {
    id: 'kingdom',
    number: '02',
    title: 'Kingdom of Unfinished Things',
    range: '08–19%',
    start: 0.08,
    end: 0.19,
    jumpProgress: 0.115,
    portfolioSection: 'About & 5 Skill Doors',
    description:
      'Repair the broken bridge, cross through verified About fragments, unlock five Skill Doors, and find the Brass Compass.',
    palette: ['#ff7b6b', '#b5a0e8', '#ffe373'],
  },
  {
    id: 'ocean',
    number: '03',
    title: 'The Painted Ocean',
    range: '19–33%',
    start: 0.19,
    end: 0.33,
    jumpProgress: 0.245,
    portfolioSection: '12 Verified Projects',
    description:
      'Sail liquid-paint waves aboard the illustrated ship to explore all 12 live client websites and earn the Blue Ribbon.',
    palette: ['#1bb3b8', '#1e4b9e', '#ffa3b5'],
  },
  {
    id: 'mountains',
    number: '04',
    title: 'Clockwork Mountains',
    range: '33–47%',
    start: 0.33,
    end: 0.47,
    jumpProgress: 0.39,
    portfolioSection: '4 Work Experience Roles',
    description:
      'Explore Brandshark, Buzzzcraft, Shopamarketing, and Bova Technologies, retrieve the Golden Key, and revive the Mechanical Bird.',
    palette: ['#c87544', '#1e8a6e', '#22489e'],
  },
  {
    id: 'academy',
    number: '05',
    title: 'Upside-Down Academy',
    range: '47–59%',
    start: 0.47,
    end: 0.59,
    jumpProgress: 0.525,
    portfolioSection: 'Education & Learning',
    description:
      'Explore BSc UX Design & Development foundations and continuous craft across three floating pavilions to recover the Knowledge Fragment.',
    palette: ['#4a2a7a', '#ffd94a', '#7de0b8'],
  },
  {
    id: 'theatre',
    number: '06',
    title: 'Theatre of Many Voices',
    range: '59–70%',
    start: 0.59,
    end: 0.7,
    jumpProgress: 0.64,
    portfolioSection: 'Collaboration & Testimonials',
    description:
      'Step beneath the golden spotlight for genuine voices from Chaital Shah, Ashok S, and Bhargav — and collect CONNECTION.',
    palette: ['#8f1d32', '#1b1e4b', '#e5b84b'],
  },
  {
    id: 'words',
    number: '07',
    title: 'City of Forgotten Words',
    range: '70–83%',
    start: 0.7,
    end: 0.83,
    jumpProgress: 0.755,
    portfolioSection: 'Blog Publishing Archive (/blog)',
    description:
      'Journey through a landscape carved from language, inspect the real /blog architecture, and release the Archive Fragment bird.',
    palette: ['#1f6bff', '#ff6e6c', '#9ce64a'],
  },
  {
    id: 'last-page',
    number: '08',
    title: 'The Last Page',
    range: '83–94%',
    start: 0.83,
    end: 0.94,
    jumpProgress: 0.88,
    portfolioSection: 'Mystery & Climax',
    description:
      'Return to the restored library, reunite every discovered artifact, and discover why the final page is blank.',
    palette: ['#231130', '#f4c368', '#fbf3e4'],
  },
  {
    id: 'new-beginning',
    number: '09',
    title: 'A New Beginning',
    range: '94–100%',
    start: 0.94,
    end: 1.0,
    jumpProgress: 0.975,
    portfolioSection: 'FAQ & Contact',
    description:
      'Cross the luminous doorway to open the FAQ Book, send a real message, and plant the seed for the next chapter.',
    palette: ['#fbf3e4', '#f4c368', '#7ce8e0'],
  },
];

export const INVENTORY_ITEMS: InventoryItemDefinition[] = [
  {
    id: 'first-fragment',
    title: 'First Page Fragment',
    originChapter: 'Ch 01 · Library Between Worlds',
    purpose: 'The glowing torn page INK offers to its witness — ignites the bridge portal.',
    accent: '#f4c368',
  },
  {
    id: 'brass-compass',
    title: 'Brass Compass',
    originChapter: 'Ch 02 · Unfinished Kingdom',
    purpose: 'Points toward the Painted Ocean and guides the ship back to the Library.',
    accent: '#2ec4b6',
  },
  {
    id: 'blue-ribbon',
    title: 'Blue Ribbon',
    originChapter: 'Ch 03 · Painted Ocean',
    purpose: 'Gift from the Painter binding the storybook to completed creations.',
    accent: '#3b82f6',
  },
  {
    id: 'golden-key',
    title: 'Golden Key',
    originChapter: 'Ch 04 · Clockwork Mountains',
    purpose: 'Unlocks the clock tower housing the broken mechanical bird.',
    accent: '#eab308',
  },
  {
    id: 'mechanical-bird',
    title: 'Mechanical Bird',
    originChapter: 'Ch 04 · Clockwork Mountains',
    purpose: 'Restarts the mountain engine and rides on INK’s shoulder.',
    accent: '#1e8a6e',
  },
  {
    id: 'knowledge-fragment',
    title: 'Knowledge Fragment',
    originChapter: 'Ch 05 · Upside-Down Academy',
    purpose: 'Restores the learning milestone pages inside the manuscript.',
    accent: '#a78bfa',
  },
  {
    id: 'theatre-fragment',
    title: 'Theatre Fragment',
    originChapter: 'Ch 06 · Theatre of Many Voices',
    purpose: 'Carries the word CONNECTION gathered beneath the golden spotlight.',
    accent: '#e07a90',
  },
  {
    id: 'archive-fragment',
    title: 'Archive Fragment',
    originChapter: 'Ch 07 · City of Forgotten Words',
    purpose: 'Folds into a paper bird guiding INK straight back to the library.',
    accent: '#60a5fa',
  },
];

export const CHAPTER_CHOICE_PROGRESS = 0.048;

export function getChapterForProgress(p: number): ChapterDefinition {
  const clamped = Math.max(0, Math.min(1, p));
  for (let i = CHAPTERS.length - 1; i >= 0; i--) {
    if (clamped >= CHAPTERS[i].start) return CHAPTERS[i];
  }
  return CHAPTERS[0];
}
