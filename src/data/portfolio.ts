/**
 * Verified portfolio data sourced directly from Stage 1 Audit of
 * https://dheeraj-the-developer.vercel.app/data/portfolio.json
 * Do NOT add unverified projects, certifications, tech stacks, or links.
 */

export interface VerifiedProject {
  id: string;
  index: string;
  featured: boolean;
  title: string;
  shortCategory: string;
  category: string;
  region: string;
  accent: string;
  domain: string;
  kicker: string;
  summary: string;
  description: string;
  tags: string[];
  liveUrl: string;
}

export interface VerifiedExperience {
  period: string;
  role: string;
  company: string;
  type: 'Work' | 'Education';
  details: string;
}

export interface VerifiedTestimonial {
  index: string;
  author: string;
  role: string;
  quote: string;
}

export interface VerifiedDiscipline {
  index: string;
  title: string;
  summary: string;
  tools: string[];
}

export const PROFILE = {
  name: 'Dheeraj Kumar',
  shortName: 'DHEERAJ',
  initials: 'DK',
  role: 'Web Developer & UI/UX Designer',
  headline: 'Digital Experiences Built for Clarity & Impact.',
  identityBanner:
    'Building digital experiences through design, code and creativity.',
  tagline:
    'Bangalore-based Web Developer & UI/UX Designer with 5+ years building custom websites, Shopify stores, and responsive interfaces for clients across India, Australia, and the UAE.',
  location: 'Bengaluru, Karnataka, India',
  coordinates: '12.9126° N · 77.6278° E',
  dob: '28 November 1998',
  education: 'BSc UX Design & Development',
  yearsExperience: '5+ Years',
  websitesLive: '100+',
  email: 'dheerajmsd2404@gmail.com',
  phone: '+91 8074 887 687',
  mapUrl: 'https://maps.app.goo.gl/f84uevp2HYFhYZpP6',
  availability: 'Available for select projects',
  philosophy:
    'Clarity in structure, intention in every pixel, reliability in production.',
  aboutLead:
    "I'm Dheeraj Kumar — a Bangalore-based Web Developer & UI/UX Designer turning complex business ideas into clear, dependable websites.",
  about: [
    'Holding a Bachelor of Science in UX Design & Development, I bridge visual hierarchy with practical front-end, Shopify, and CMS engineering so websites feel intentional and load reliably on every device.',
    "Over 5 years across companies and agency teams (Bova Technologies, Shopamarketing, Buzzzcraft, Brandshark) and freelance collaborations, I've delivered 100+ live websites for real estate, healthcare, retail, e-commerce, and corporate clients in India, Australia, and the UAE.",
    'My focus stays consistent across every build: structured layout systems, responsive precision, clean handoff, and thoughtful interactive details that serve the user rather than distract.',
  ],
  socials: [
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/dheerajmsd/',
      handle: '/in/dheerajmsd',
    },
    {
      label: 'Instagram',
      url: 'https://instagram.com/dheeraj_klaus/',
      handle: '@dheeraj_klaus',
    },
    {
      label: 'Facebook',
      url: 'https://facebook.com/dheeraj2811/',
      handle: '/dheeraj2811',
    },
  ],
} as const;

export const DISCIPLINES: VerifiedDiscipline[] = [
  {
    index: '01',
    title: 'UI/UX & Visual Systems',
    summary:
      'Information architecture, wireframes, and visual hierarchy designed before code.',
    tools: ['UI/UX Design', 'Adobe XD', 'Adobe Photoshop', 'Responsive Grids'],
  },
  {
    index: '02',
    title: 'Shopify & CMS Development',
    summary:
      'Shopify storefronts, custom themes, and intuitive content editing so teams can run their own sites.',
    tools: ['Shopify', 'WordPress', 'On-Page SEO', 'CMS Handoff'],
  },
  {
    index: '03',
    title: 'Frontend Engineering',
    summary:
      'Semantic markup, fluid typography, interactive UI components, and cross-device QA.',
    tools: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap'],
  },
];

export const PROJECTS: VerifiedProject[] = [
  {
    id: 'oud-alfaisal',
    index: '01',
    featured: true,
    title: 'Oud Alfaisal',
    shortCategory: 'Shopify',
    category: 'Shopify Development',
    region: 'UAE',
    accent: '#c9a24b',
    domain: 'oudalfaisalll.com',
    kicker: 'Oud & Fragrance E-commerce',
    summary:
      'Bilingual Shopify storefront for an oud and fragrance house, with multi-currency checkout and a rich product catalogue.',
    description:
      'Built the Oud Alfaisal Shopify store with English and Arabic versions, AED, QAR, SAR and USD pricing, and clearly organised collections for oud, perfumes, bakhoor, home fragrances, and gifting.',
    tags: ['Shopify', 'E-commerce', 'Multi-Language'],
    liveUrl: 'https://oudalfaisalll.com/',
  },
  {
    id: 'house-of-favola',
    index: '02',
    featured: true,
    title: 'House of Favola',
    shortCategory: 'Shopify',
    category: 'Shopify Development',
    region: 'UAE',
    accent: '#d8a7a0',
    domain: 'houseofavola.com',
    kicker: 'Perfumery & Brand Storytelling',
    summary:
      'Story-led Shopify experience for a perfume house, pairing editorial brand pages with a smooth shopping flow.',
    description:
      'Developed the House of Favola Shopify site around its brand narrative, with dedicated pages for the perfumery, discovery sets, and upcoming collections alongside a streamlined cart experience.',
    tags: ['Shopify', 'E-commerce', 'Brand Storytelling'],
    liveUrl: 'https://houseofavola.com/',
  },
  {
    id: 'fifth-designs',
    index: '03',
    featured: true,
    title: 'Fifth Designs',
    shortCategory: 'Development',
    category: 'Website Design & Development',
    region: 'UAE',
    accent: '#8b5cf6',
    domain: 'fifthdesigns.com/ae',
    kicker: 'Creative & Technology Agency',
    summary:
      "Agency website for Fifth Designs' UAE presence, presenting services, featured case studies, and client enquiry paths.",
    description:
      'Worked on the Fifth Designs UAE website, structuring its services, portfolio case studies, and contact flow into a clear, responsive experience for prospective clients.',
    tags: ['Web Development', 'Agency', 'Responsive'],
    liveUrl: 'https://fifthdesigns.com/ae/',
  },
  {
    id: 'sbl-corp',
    index: '04',
    featured: true,
    title: 'SBL Corp',
    shortCategory: 'UI/UX & Dev',
    category: 'UI UX Design & Website Development',
    region: 'India',
    accent: '#3b82f6',
    domain: 'sblcorp.com',
    kicker: 'Enterprise Digital Presence',
    summary:
      'End-to-end UI/UX architecture and corporate website built for clarity, enterprise credibility, and cross-device reach.',
    description:
      'Designed the complete visual structure and production website for SBL Corp, balancing clear corporate storytelling with an intuitive navigation flow across service divisions and inquiry touchpoints.',
    tags: ['UI/UX Design', 'Website Development', 'Responsive'],
    liveUrl: 'https://sblcorp.com/',
  },
  {
    id: 'the-estates',
    index: '05',
    featured: true,
    title: 'The Estates',
    shortCategory: 'Development',
    category: 'Website Development',
    region: 'India',
    accent: '#d97706',
    domain: 'theestates.in',
    kicker: 'Luxury Real Estate Showcase',
    summary:
      'Custom real estate website crafted for architectural property presentation and qualified buyer inquiries.',
    description:
      'Created a structured, visually driven web experience for The Estates highlighting property listings, architectural atmosphere, and direct consultation forms.',
    tags: ['WordPress', 'Elementor', 'Web Design'],
    liveUrl: 'https://theestates.in/',
  },
  {
    id: 'maharshi',
    index: '06',
    featured: true,
    title: 'Maharshi',
    shortCategory: 'Development',
    category: 'Website Development',
    region: 'India',
    accent: '#10b981',
    domain: 'maharshi.com',
    kicker: 'Industrial Systems & Brand',
    summary:
      'Responsive corporate platform structured for industrial product discovery and consistent global brand presentation.',
    description:
      'Developed and launched the Maharshi corporate web presence with clear information architecture, clean typography, and reliable mobile performance.',
    tags: ['Website Development', 'HTML / CSS', 'Responsive'],
    liveUrl: 'https://maharshi.com/',
  },
  {
    id: 'firststage',
    index: '07',
    featured: true,
    title: 'Firststage',
    shortCategory: 'UI/UX & Dev',
    category: 'UI UX Design & Website Development',
    region: 'India',
    accent: '#ff5c28',
    domain: 'firststage.in',
    kicker: 'Modern Brand & Web Build',
    summary:
      'Modern UI/UX design and full website build giving Firststage an expressive, conversion-ready digital presence.',
    description:
      "Combined UX planning and front-end engineering to deliver an engaging, responsive web experience tailored to Firststage's audience.",
    tags: ['UI/UX Design', 'Web Development', 'JavaScript'],
    liveUrl: 'https://firststage.in/',
  },
  {
    id: 'rs-dental-group',
    index: '08',
    featured: false,
    title: 'RS Dental Group',
    shortCategory: 'Development',
    category: 'Website Development',
    region: 'Australia',
    accent: '#0ea5e9',
    domain: 'rsdentalgroup.com.au',
    kicker: 'Clinical & Patient Care',
    summary:
      'Patient-centered website for RS Dental Group in Australia with clear service and booking pathways.',
    description:
      'Designed a welcoming, accessible dental practice website making treatments, clinic details, and appointment inquiries effortless for patients.',
    tags: ['WordPress', 'Healthcare', 'Web Design'],
    liveUrl: 'https://rsdentalgroup.com.au/',
  },
  {
    id: 'rolys-mobiles',
    index: '09',
    featured: false,
    title: "Roly's Mobiles",
    shortCategory: 'Development',
    category: 'Website Development',
    region: 'Australia',
    accent: '#ef4444',
    domain: 'rolysmobiles.com.au',
    kicker: 'Retail & Device Service',
    summary:
      'Conversion-oriented retail & mobile service website built for quick local browsing.',
    description:
      'Crafted a sharp, easy-to-navigate retail website highlighting devices, repair offerings, and store contact details.',
    tags: ['WordPress', 'Retail', 'Elementor'],
    liveUrl: 'https://rolysmobiles.com.au/',
  },
  {
    id: '1-heart-care',
    index: '10',
    featured: false,
    title: '1 Heart Care Services',
    shortCategory: 'Development',
    category: 'Website Development',
    region: 'Australia',
    accent: '#e11d48',
    domain: '1heartcare.com.au',
    kicker: 'Disability & Community Care',
    summary:
      'Compassionate care services website focused on trust, readability, and accessible contact.',
    description:
      'Structured a warm, readable website helping families and clients explore support services and reach care coordinators.',
    tags: ['WordPress', 'Accessibility', 'Web Design'],
    liveUrl: 'https://1heartcare.com.au/',
  },
  {
    id: 'beginnings-early-learners',
    index: '11',
    featured: false,
    title: 'Beginnings Early Learners',
    shortCategory: 'Design',
    category: 'Website Design',
    region: 'Australia',
    accent: '#f59e0b',
    domain: 'beginningsearlylearners.com.au',
    kicker: 'Early Childhood Education',
    summary:
      'Warm, parent-friendly website design showcasing early learning programs and enrollment tours.',
    description:
      'Created an inviting layout highlighting curriculum, learning spaces, and straightforward enrollment inquiries for parents.',
    tags: ['Website Design', 'UI/UX', 'Responsive'],
    liveUrl: 'https://beginningsearlylearners.com.au/',
  },
  {
    id: 'complete-care-support',
    index: '12',
    featured: false,
    title: 'Complete Care Support Services',
    shortCategory: 'Development',
    category: 'Website Development',
    region: 'Australia',
    accent: '#14b8a6',
    domain: 'completecaresupportservices.au',
    kicker: 'Support Services Platform',
    summary:
      'Dedicated support services web platform built for clarity, accessibility, and fast mobile navigation.',
    description:
      'Developed a clean, responsive service website enabling visitors to review support options and contact the team smoothly.',
    tags: ['Website Development', 'Responsive', 'Accessibility'],
    liveUrl: 'https://completecaresupportservices.au/',
  },
];

export const EXPERIENCE: VerifiedExperience[] = [
  {
    period: '2026 – Present',
    role: 'Web Developer',
    company: 'Bova Technologies (KlipIt)',
    type: 'Work',
    details:
      'Building and shipping web experiences for KlipIt, with a focus on clean, responsive interfaces and reliable performance.',
  },
  {
    period: '2023 – 2025',
    role: 'WordPress Developer',
    company: 'Shopamarketing',
    type: 'Work',
    details:
      'Built and maintained conversion-focused WordPress websites, custom Elementor layouts, and responsive client experiences.',
  },
  {
    period: '2022 – 2023',
    role: 'Web Developer',
    company: 'Buzzzcraft',
    type: 'Work',
    details:
      'Designed and developed user-friendly, visually engaging brand platforms aligned with client business goals.',
  },
  {
    period: '2021 – 2022',
    role: 'Web Developer',
    company: 'Brandshark',
    type: 'Work',
    details:
      'Delivered front-end web interfaces, UI/UX enhancements, and responsive layouts across client projects.',
  },
  {
    period: 'Degree',
    role: 'Bachelor of Science (BSc UX Design & Development)',
    company: 'University Education',
    type: 'Education',
    details:
      'Formal foundation in user experience design, visual systems, interface prototyping, and web engineering.',
  },
];

export const TESTIMONIALS: VerifiedTestimonial[] = [
  {
    index: '01',
    author: 'Chaital Shah',
    role: 'CEO · Buzzzcraft',
    quote:
      'Working with Dheeraj was a game-changer for our online presence. His expertise and creativity transformed our website into a user-friendly, visually stunning platform that perfectly aligns with our brand. Exceptional work and timely delivery.',
  },
  {
    index: '02',
    author: 'Ashok S',
    role: 'WordPress Designer · Shopamarketing',
    quote:
      'Working alongside Dheeraj has been an absolute pleasure. His dedication and work ethic are truly commendable. Not only is Dheeraj a hard worker, but his creativity shines through in every task he undertakes—swiftly grasping new concepts and elevating our collective work.',
  },
  {
    index: '03',
    author: 'Bhargav',
    role: 'Designer · ABC Tech Solutions',
    quote:
      'Dheeraj surpassed our expectations in web development. His attention to detail, problem-solving skills, and commitment to excellence resulted in a sleek, responsive website that truly represents the quality of our products.',
  },
];

export const CORE_FAQS = [
  {
    question: 'Are you available for freelance web development?',
    answer:
      'Yes. I take on freelance web development, Shopify and UI/UX projects. Send your requirements through the contact form, by email or by phone.',
  },
  {
    question: 'Do you only work with businesses in Bangalore?',
    answer:
      'No. I am based in Bengaluru and have built websites for clients in India, Australia and the UAE, working remotely.',
  },
  {
    question: 'Which platforms do you build websites on?',
    answer:
      'Shopify for online stores, WordPress (including Elementor) for content-managed sites, and HTML, CSS and JavaScript for custom builds.',
  },
  {
    question: 'Can you maintain or fix an existing website?',
    answer:
      'Yes. I handle content updates, plugin maintenance, backups, security and speed checks, including on sites I did not build.',
  },
];
