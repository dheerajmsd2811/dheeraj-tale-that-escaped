export interface VerifiedService {
  index: string;
  id: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export interface SkillNode {
  id: string;
  label: string;
  doorId: SkillDoorId;
  purpose: string;
  related: string[];
}

export type SkillDoorId =
  | 'structure'
  | 'logic'
  | 'expression'
  | 'commerce'
  | 'refinement';

export interface SkillDoor {
  id: SkillDoorId;
  letter: 'A' | 'B' | 'C' | 'D' | 'E';
  title: string;
  theme: string;
  accent: string;
  visualNote: string;
  skills: SkillNode[];
}

export interface LearningPillar {
  id: string;
  hall: string;
  title: string;
  period: string;
  summary: string;
  highlights: string[];
  accent: string;
}

export interface VerifiedFaqItem {
  category: string;
  question: string;
  answer: string;
}

export const VERIFIED_SERVICES: VerifiedService[] = [
  {
    index: '01',
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    summary:
      'User-centered wireframes, interface systems, and visual prototypes crafted to guide visitors effortlessly.',
    deliverables: [
      'User Flows',
      'Wireframes',
      'Adobe XD Prototypes',
      'Visual Hierarchy',
    ],
  },
  {
    index: '02',
    id: 'web-development',
    title: 'Web Development',
    summary:
      'Custom websites and web apps for businesses — corporate sites, landing pages, and CMS-driven platforms — engineered for speed, reliability, and clean maintainability.',
    deliverables: [
      'HTML5 / CSS3 / JS',
      'Interactive Components',
      'Form Workflows',
      'Clean Architecture',
    ],
  },
  {
    index: '03',
    id: 'shopify-development',
    title: 'Shopify Development',
    summary:
      'End-to-end Shopify stores and custom themes — from design to launch — built to showcase products and convert visitors into customers.',
    deliverables: [
      'Custom Theme Development',
      'Product & Collection Pages',
      'Multi-Language & Multi-Currency',
      'Store Setup & Launch',
    ],
  },
  {
    index: '04',
    id: 'responsive-design',
    title: 'Responsive Design',
    summary:
      'Fluid, mobile-first layouts tested across desktops, tablets, and smartphones for seamless usability.',
    deliverables: [
      'Fluid Typography',
      'Mobile Navigation',
      'Touch Ergonomics',
      'Cross-Device QA',
    ],
  },
  {
    index: '05',
    id: 'cms-development',
    title: 'CMS Development',
    summary:
      'Tailored WordPress and other CMS-based websites with easy content management, speed optimization, and SEO readiness.',
    deliverables: [
      'Custom Theme Builds',
      'Theme Customization',
      'CMS Handover',
      'On-Page SEO Setup',
    ],
  },
  {
    index: '06',
    id: 'website-management',
    title: 'Website Management',
    summary:
      'Ongoing updates, backups, security hardening, and performance monitoring to keep your site running smoothly.',
    deliverables: [
      'Content Updates',
      'Plugin Maintenance',
      'Uptime & Backups',
      'Speed Checks',
    ],
  },
];

/**
 * 5 Ability Doors strictly containing verified technologies/disciplines from the
 * Stage 1 Audit of https://dheeraj-the-developer.vercel.app/. Zero fake percentages!
 */
export const SKILL_DOORS: SkillDoor[] = [
  {
    id: 'structure',
    letter: 'A',
    title: 'Structure',
    theme: 'Platforms & CMS Foundations',
    accent: '#ff7b6b',
    visualNote: 'Interconnected rooms assembling into manageable content architectures.',
    skills: [
      {
        id: 'wordpress',
        label: 'WordPress',
        doorId: 'structure',
        purpose:
          'Tailored content-managed business sites built for simple editing, speed, and reliable client handoff.',
        related: ['elementor', 'cms-themes', 'on-page-seo', 'cms-handoff'],
      },
      {
        id: 'elementor',
        label: 'Elementor',
        doorId: 'structure',
        purpose:
          'Custom responsive Elementor layouts engineered for conversion clarity and effortless updates.',
        related: ['wordpress', 'responsive-grids', 'css3'],
      },
      {
        id: 'cms-themes',
        label: 'Custom Theme Builds',
        doorId: 'structure',
        purpose:
          'Bespoke WordPress & Shopify theme builds faithful to approved designs with clean structure.',
        related: ['wordpress', 'shopify', 'html5', 'css3'],
      },
      {
        id: 'cms-handoff',
        label: 'CMS Handover',
        doorId: 'structure',
        purpose:
          'Intuitive editing workflows and walkthrough guidance so client teams run their sites independently.',
        related: ['wordpress', 'shopify', 'maintenance'],
      },
    ],
  },
  {
    id: 'logic',
    letter: 'B',
    title: 'Logic',
    theme: 'Interactivity & Clean Engineering',
    accent: '#ff9f4a',
    visualNote: 'Moving mechanisms linking components, forms, and user flows.',
    skills: [
      {
        id: 'javascript',
        label: 'JavaScript',
        doorId: 'logic',
        purpose:
          'Interactive UI components, navigation logic, filtering, and client-side state engineering.',
        related: ['html5', 'css3', 'form-workflows', 'interactive-components'],
      },
      {
        id: 'interactive-components',
        label: 'Interactive Components',
        doorId: 'logic',
        purpose:
          'Tabs, modals, filters, and responsive controls designed for smooth everyday usability.',
        related: ['javascript', 'ui-ux-design', 'accessibility'],
      },
      {
        id: 'form-workflows',
        label: 'Form Workflows',
        doorId: 'logic',
        purpose:
          'Structured enquiry and contact workflows with clear validation and reliable routing.',
        related: ['javascript', 'html5', 'shopify'],
      },
      {
        id: 'clean-architecture',
        label: 'Clean Architecture',
        doorId: 'logic',
        purpose:
          'Maintainable, semantic, documented front-end builds that remain easy to extend and hand over.',
        related: ['html5', 'css3', 'javascript', 'performance'],
      },
    ],
  },
  {
    id: 'expression',
    letter: 'C',
    title: 'Expression',
    theme: 'Visual Systems & Responsive Craft',
    accent: '#b5a0e8',
    visualNote: 'A blank canvas crystallizing into balanced multi-device interfaces.',
    skills: [
      {
        id: 'html5',
        label: 'HTML5',
        doorId: 'expression',
        purpose:
          'Semantic markup structured for accessibility, clarity, and strong search discoverability.',
        related: ['css3', 'javascript', 'on-page-seo', 'accessibility'],
      },
      {
        id: 'css3',
        label: 'CSS3',
        doorId: 'expression',
        purpose:
          'Fluid typography, balanced spacing systems, visual hierarchy, and crisp layout control.',
        related: ['html5', 'bootstrap', 'responsive-grids'],
      },
      {
        id: 'bootstrap',
        label: 'Bootstrap',
        doorId: 'expression',
        purpose:
          'Consistent grid systems and responsive UI utilities for dependable multi-device builds.',
        related: ['css3', 'responsive-grids', 'html5'],
      },
      {
        id: 'ui-ux-design',
        label: 'UI/UX Design',
        doorId: 'expression',
        purpose:
          'Information architecture, user flows, wireframes, and visual hierarchy designed before code.',
        related: ['adobe-xd', 'photoshop', 'responsive-grids'],
      },
      {
        id: 'adobe-xd',
        label: 'Adobe XD',
        doorId: 'expression',
        purpose:
          'Clickable prototypes and layout specifications reviewed collaboratively before engineering.',
        related: ['ui-ux-design', 'photoshop', 'cms-themes'],
      },
      {
        id: 'photoshop',
        label: 'Adobe Photoshop',
        doorId: 'expression',
        purpose:
          'Visual asset preparation, image treatment, and brand-consistent web imagery.',
        related: ['ui-ux-design', 'adobe-xd'],
      },
    ],
  },
  {
    id: 'commerce',
    letter: 'D',
    title: 'Commerce',
    theme: 'Shopify & Global Storefronts',
    accent: '#ffe373',
    visualNote: 'Multi-language product galleries uniting into conversion-ready stores.',
    skills: [
      {
        id: 'shopify',
        label: 'Shopify',
        doorId: 'commerce',
        purpose:
          'End-to-end online stores and custom themes built to showcase products and convert visitors.',
        related: ['multi-currency', 'cms-themes', 'cms-handoff', 'responsive-grids'],
      },
      {
        id: 'multi-currency',
        label: 'Multi-Language & Currency',
        doorId: 'commerce',
        purpose:
          'Delivered bilingual English/Arabic storefronts with AED, QAR, SAR, and USD pricing flows.',
        related: ['shopify', 'ui-ux-design', 'responsive-grids'],
      },
      {
        id: 'responsive-grids',
        label: 'Responsive Design',
        doorId: 'commerce',
        purpose:
          'Mobile-first layouts engineered for thumb ergonomics and cross-device consistency.',
        related: ['css3', 'bootstrap', 'accessibility', 'shopify'],
      },
    ],
  },
  {
    id: 'refinement',
    letter: 'E',
    title: 'Refinement',
    theme: 'SEO, Performance & Care',
    accent: '#2ec4b6',
    visualNote: 'Polishing structures, removing friction, and protecting live sites.',
    skills: [
      {
        id: 'on-page-seo',
        label: 'On-Page SEO',
        doorId: 'refinement',
        purpose:
          'Search-friendly HTML hierarchy, clean URLs, titles, descriptions, and structured metadata.',
        related: ['html5', 'wordpress', 'performance'],
      },
      {
        id: 'performance',
        label: 'Performance Checks',
        doorId: 'refinement',
        purpose:
          'Lighter layouts, optimized media delivery, and cross-browser speed reviews.',
        related: ['clean-architecture', 'maintenance', 'on-page-seo'],
      },
      {
        id: 'maintenance',
        label: 'Security & Backups',
        doorId: 'refinement',
        purpose:
          'Routine plugin updates, backups, uptime checks, and security hardening for live websites.',
        related: ['wordpress', 'performance', 'cms-handoff'],
      },
      {
        id: 'accessibility',
        label: 'Accessibility & QA',
        doorId: 'refinement',
        purpose:
          'Readable hierarchy, clear navigation, and cross-device testing across phones, tablets, and desktops.',
        related: ['html5', 'responsive-grids', 'interactive-components'],
      },
    ],
  },
];

/** Verified education & continuous craft pillars for Chapter 05 (zero fabricated certificates!) */
export const LEARNING_PILLARS: LearningPillar[] = [
  {
    id: 'bsc-ux-dev',
    hall: 'The Hall of Foundations',
    title: 'BSc UX Design & Development',
    period: 'University Degree',
    summary:
      'Formal foundation in user experience design, visual systems, interface prototyping, and web engineering.',
    highlights: [
      'User Experience Design & Research Principles',
      'Visual Hierarchy & Layout Systems',
      'Interface Prototyping & Wireframing',
      'Front-End Web Engineering Fundamentals',
    ],
    accent: '#ffd94a',
  },
  {
    id: 'design-lab',
    hall: 'The Laboratory of Design',
    title: 'UI/UX & Visual Systems Craft',
    period: 'Continuous Practice',
    summary:
      'Applied interface design turning business goals into clear user flows, clickable prototypes, and faithful design-to-code handoffs.',
    highlights: [
      'Adobe XD Prototypes & Wireframes',
      'Adobe Photoshop Asset Craft',
      'Mobile-First Responsive Grids',
      'Accessibility & Readability Standards',
    ],
    accent: '#c5a8f0',
  },
  {
    id: 'dev-chamber',
    hall: 'The Chamber of Development',
    title: 'Production Web & E-Commerce Craft',
    period: '5+ Years · 100+ Live Sites',
    summary:
      'Real-world continuous learning across custom HTML/CSS/JS builds, Shopify storefronts, and WordPress sites for India, Australia, and the UAE.',
    highlights: [
      'Bilingual & Multi-Currency Shopify Stores',
      'Custom WordPress & Elementor Builds',
      'On-Page SEO & Structured Metadata',
      'Security Hardening & Performance Checks',
    ],
    accent: '#7de0b8',
  },
];

/** Full verified FAQ collection sourced from live site pages (Stage 1 Audit) */
export const ALL_FAQS: VerifiedFaqItem[] = [
  {
    category: 'General',
    question: 'Are you available for freelance web development?',
    answer:
      'Yes. I take on freelance web development, Shopify and UI/UX projects. Send your requirements through the contact form, by email or by phone.',
  },
  {
    category: 'General',
    question: 'Do you only work with businesses in Bangalore?',
    answer:
      'No. I am based in Bengaluru and have built websites for clients in India, Australia and the UAE, working remotely.',
  },
  {
    category: 'General',
    question: 'Which platforms do you build websites on?',
    answer:
      'Shopify for online stores, WordPress (including Elementor) for content-managed sites, and HTML, CSS and JavaScript for custom builds.',
  },
  {
    category: 'General',
    question: 'Can you maintain or fix an existing website?',
    answer:
      'Yes. I handle content updates, plugin maintenance, backups, security and speed checks, including on sites I did not build.',
  },
  {
    category: 'UI/UX',
    question: 'Can the same person design and develop my website?',
    answer:
      'Yes. I do both, which keeps the finished website faithful to the design and avoids handoff problems.',
  },
  {
    category: 'Shopify',
    question: 'Do you support Arabic and multiple currencies?',
    answer:
      'Yes. I have worked on a Shopify store with English and Arabic versions and pricing in several currencies.',
  },
  {
    category: 'Web Dev',
    question: 'How long does a website take to build?',
    answer:
      'It depends on the number of pages and features. A focused business website usually takes a few weeks, while larger platforms take longer. I confirm a timeline once I understand your requirements.',
  },
  {
    category: 'Web Dev',
    question: 'Will my website be SEO friendly?',
    answer:
      'Yes. I use semantic HTML, fast-loading pages, clean URLs, proper page titles and descriptions, and structured data so search engines can understand your site.',
  },
  {
    category: 'CMS',
    question: 'Will I be able to edit my own pages?',
    answer:
      'Yes. I build the site so common changes such as text, images and new pages are simple, and I walk you through it at handover.',
  },
  {
    category: 'Hiring',
    question: 'How do we get started?',
    answer:
      "Send a short brief through the contact form with what you need, your timeline and any reference websites you like. I'll reply with questions or a proposed scope and next steps.",
  },
];
