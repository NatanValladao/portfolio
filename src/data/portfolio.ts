import type { RouteKey } from '../lib/router';

export interface RouteMeta {
  key: RouteKey;
  label: string;
  curtainTitle: string;
  curtainSub: string;
  curtainBg: string;
  curtainDot: string;
  cardClass: string;
  pageTitle: string;
  description: string;
}

export const SITE = {
  name: 'Natan Valladão',
  role: 'Front-end developer and web designer',
  email: 'natan.valladao@gmail.com',
  githubUrl: 'https://github.com/NatanValladao',
  githubHandle: '@NatanValladao',
  linkedinUrl: 'https://www.linkedin.com/in/natan-motta-valladao/',
  ditoUrl: 'https://natanvalladao.com.br',
  resumeUrl: '/resume.pdf',
  portraitUrl: '/images/natan-portrait.jpg',
  domain: 'https://natanvalladao.com.br',
} as const;

export const ROUTE_LIST: RouteMeta[] = [
  {
    key: 'home',
    label: 'Home',
    curtainTitle: 'Home',
    curtainSub: 'Portfolio',
    curtainBg: '#111111',
    curtainDot: '#2A9D6F',
    cardClass: '',
    pageTitle: 'Natan Valladão — Front-End Developer & Web Designer',
    description:
      'Natan Valladão — Front-end developer and web designer crafting tactile interfaces, design systems, and fast production websites.',
  },
  {
    key: 'dito',
    label: 'Dito',
    curtainTitle: 'Dito',
    curtainSub: 'Case Study',
    curtainBg: '#2A9D6F',
    curtainDot: '#2A9D6F',
    cardClass: 'card-dito',
    pageTitle: 'Dito Mentoring Case Study — Natan Valladão',
    description:
      'Editorial brand, custom SVG marks, and static Next.js 16 architecture for Dito private English mentoring.',
  },
  {
    key: 'vip',
    label: 'VIP Training',
    curtainTitle: 'VIP Training',
    curtainSub: 'Case Study',
    curtainBg: '#C83742',
    curtainDot: '#C83742',
    cardClass: 'card-vip',
    pageTitle: 'VIP Training Academia Case Study — Natan Valladão',
    description:
      'Editorial dark gym pitch site built with React 19, Vite, GSAP ScrollTrigger, Lenis, and Vitest.',
  },
  {
    key: 'craft',
    label: 'Craft',
    curtainTitle: 'Craft',
    curtainSub: 'Engineering & Systems',
    curtainBg: '#2E5BD8',
    curtainDot: '#2E5BD8',
    cardClass: 'card-craft',
    pageTitle: 'Craft & Stack — Natan Valladão',
    description:
      'How Natan Valladão pairs design systems, Matter.js physics, Lenis, GSAP, and React 19 TypeScript engineering.',
  },
  {
    key: 'experience',
    label: 'Experience',
    curtainTitle: 'Experience',
    curtainSub: 'Production Record',
    curtainBg: '#DFA82A',
    curtainDot: '#DFA82A',
    cardClass: 'card-exp',
    pageTitle: 'Experience — Natan Valladão',
    description:
      'Production front-end, remote international software collaboration in English, and design engineering work.',
  },
  {
    key: 'about',
    label: 'About',
    curtainTitle: 'About',
    curtainSub: 'Natan Valladão',
    curtainBg: '#6B53C8',
    curtainDot: '#6B53C8',
    cardClass: 'card-about',
    pageTitle: 'About — Natan Valladão',
    description:
      'Front-end developer and web designer based in Brazil (UTC-3), available for remote agency roles.',
  },
];

export const ROUTE_MAP: Record<RouteKey, RouteMeta> = Object.fromEntries(
  ROUTE_LIST.map((r) => [r.key, r]),
) as Record<RouteKey, RouteMeta>;

export const DECK_CARDS: RouteMeta[] = ROUTE_LIST.filter((r) => r.key !== 'home');

export interface CaseSheet {
  id: string;
  kind: 'shot' | 'ticket';
  title: string;
  src?: string;
  alt?: string;
  narrow?: boolean;
  restX: number;
  restRot: number;
  nextRoute?: RouteKey;
  nextTitlePrefix?: string;
  nextTitleEm?: string;
  ticketBg?: string;
}

export interface CaseStudyData {
  key: 'dito' | 'vip';
  statusBadge: string;
  titlePrefix: string;
  titleEm: string;
  rows: Array<{ label: string; value: string; tabular?: boolean }>;
  narrativePrimary: string;
  narrativeSecondary: string;
  swatches: Array<{ name: string; hex: string }>;
  note: string;
  noteCode?: string;
  noteSuffix?: string;
  repoUrl: string;
  liveUrl?: string;
  sheets: CaseSheet[];
}

export const CASE_STUDIES: Record<'dito' | 'vip', CaseStudyData> = {
  dito: {
    key: 'dito',
    statusBadge: 'Live product',
    titlePrefix: 'Dito',
    titleEm: 'mentoring',
    rows: [
      { label: 'Role', value: 'Founder, Brand, Front-End' },
      { label: 'Status', value: 'Live Product (natanvalladao.com.br)' },
      { label: 'Stack', value: 'Next.js 16, TypeScript, Motion, Lenis' },
      { label: 'Deploy', value: 'Static Export on Cloudflare Workers' },
      { label: 'Year', value: '2026', tabular: true },
    ],
    narrativePrimary:
      "An anti-franchise editorial site for private English mentoring, designed around a mentor's desk of stacked warm sheets, live scenario cards, and a weekly cheat sheet preview.",
    narrativeSecondary:
      'Static Next.js 16 export on Cloudflare Workers Assets with clip-path CTA sweeps, a 155vh pinned showcase, live Brazil clock, and verified student quotes.',
    swatches: [
      { name: 'Jade', hex: '#3dbe8b' },
      { name: 'Ochre', hex: '#f4c653' },
      { name: 'Coral', hex: '#f27d63' },
      { name: 'Petrol Ink', hex: '#0f171a' },
    ],
    note: '“Salvou minha redação... podia ter me esforçado menos para a prova.” — Andrew Y. Macedo, Cambridge FCE',
    repoUrl: 'https://github.com/NatanValladao/Dito',
    liveUrl: 'https://natanvalladao.com.br',
    sheets: [
      {
        id: 'dito-hero',
        kind: 'shot',
        title: 'Desktop hero',
        src: '/images/dito-desktop-hero.png',
        alt: 'Dito desktop hero with perimeter proof cards',
        restX: -14,
        restRot: -2.4,
      },
      {
        id: 'dito-showcase',
        kind: 'shot',
        title: 'Pinned dark showcase',
        src: '/images/dito-desktop-showcase.png',
        alt: 'Dito dark petrol-ink showcase featuring interactive sample cheat sheet',
        restX: 18,
        restRot: 3.2,
      },
      {
        id: 'dito-mobile',
        kind: 'shot',
        title: 'Mobile viewport',
        src: '/images/dito-mobile.png',
        alt: 'Dito mobile viewport',
        narrow: true,
        restX: -16,
        restRot: -3,
      },
      {
        id: 'dito-next',
        kind: 'ticket',
        title: 'Next project',
        nextRoute: 'vip',
        nextTitlePrefix: 'VIP',
        nextTitleEm: 'Training',
        ticketBg: 'var(--card-vip)',
        restX: 10,
        restRot: 2.2,
      },
    ],
  },
  vip: {
    key: 'vip',
    statusBadge: 'Spec pitch',
    titlePrefix: 'VIP',
    titleEm: 'Training',
    rows: [
      { label: 'Role', value: 'Design, Front-End Architecture' },
      { label: 'Status', value: 'Spec Pitch Concept' },
      { label: 'Stack', value: 'Vite, React 19, GSAP, Lenis, Vitest' },
      { label: 'Deploy', value: 'SSR Prerender on Cloudflare Workers' },
      { label: 'Year', value: '2026', tabular: true },
    ],
    narrativePrimary:
      'A production-ready editorial pitch site built for a rebranding gym in Cordeiro, pairing obsidian and crimson poster typography, GSAP ScrollTrigger stretch, an adaptive bottom dock, and Vite SSR prerendering.',
    narrativeSecondary:
      'IntersectionObserver bottom dock that flips obsidian and crimson polarity, synchronized Lenis and GSAP ScrollTrigger stretch, JSON-LD prerendering, and Vitest test coverage.',
    swatches: [
      { name: 'Obsidian', hex: '#09090B' },
      { name: 'Crimson', hex: '#D40A18' },
      { name: 'Highlight', hex: '#F01E2B' },
      { name: 'Silver Ink', hex: '#F4F4F6' },
    ],
    note: 'Built as an honest local sales pitch using curated royalty-free photography wired to a single typed config file (',
    noteCode: 'src/data/gym.ts',
    noteSuffix: ') for instant post-sale replacement.',
    repoUrl: 'https://github.com/NatanValladao/vip-training-academia',
    sheets: [
      {
        id: 'vip-hero',
        kind: 'shot',
        title: 'Desktop hero',
        src: '/images/vip-desktop-hero.png',
        alt: 'VIP Training Academia dark editorial hero',
        restX: 14,
        restRot: 2.3,
      },
      {
        id: 'vip-bands',
        kind: 'shot',
        title: 'Modalidades showcase',
        src: '/images/vip-desktop-bands.png',
        alt: 'VIP Training Modalidades rolling crimson display',
        restX: -18,
        restRot: -3.2,
      },
      {
        id: 'vip-mobile',
        kind: 'shot',
        title: 'Mobile viewport',
        src: '/images/vip-mobile.png',
        alt: 'VIP Training mobile viewport',
        narrow: true,
        restX: 16,
        restRot: 2.6,
      },
      {
        id: 'vip-next',
        kind: 'ticket',
        title: 'Next project',
        nextRoute: 'dito',
        nextTitlePrefix: 'Dito',
        nextTitleEm: 'mentoring',
        ticketBg: 'var(--card-dito)',
        restX: -10,
        restRot: -2,
      },
    ],
  },
};

export interface CraftPillar {
  label: string;
  titleBefore: string;
  titleEm: string;
  titleAfter: string;
  bodyParts: Array<{ text: string; code?: boolean }>;
}

export const CRAFT_PILLARS: CraftPillar[] = [
  {
    label: 'Design systems that hold',
    titleBefore: 'Tokenized palettes and ',
    titleEm: 'expressive',
    titleAfter: ' typography.',
    bodyParts: [
      { text: 'Every build starts with explicit tokens in ' },
      { text: 'DESIGN.md', code: true },
      { text: ' and ' },
      { text: 'GLOSSARY.md', code: true },
      { text: ': surface-calibrated colors, verified WCAG AA contrast, tabular numerals, and authored SVGs instead of generic icon packs.' },
    ],
  },
  {
    label: 'Physics and motion that hooks',
    titleBefore: 'Physics and motion that ',
    titleEm: 'hooks',
    titleAfter: ' naturally.',
    bodyParts: [
      { text: 'Combining Matter.js physics, GSAP ScrollTrigger, Lenis, and Motion while animating GPU-compositor transforms, gating hover lifts behind fine pointers, and honoring reduced-motion preferences.' },
    ],
  },
  {
    label: 'Faithful engineering',
    titleBefore: 'Your design, ',
    titleEm: 'faithfully',
    titleAfter: ' engineered.',
    bodyParts: [
      { text: 'Zero handoff loss between comps and React 19 TypeScript components, preserving micro-spacing, responsive fluid scales, and tactile state feedback down to the pixel.' },
    ],
  },
  {
    label: 'Tested static speed',
    titleBefore: 'Fast, tested and ',
    titleEm: 'easy',
    titleAfter: ' to hand over.',
    bodyParts: [
      { text: 'Vite SSR prerendering and Next.js static exports targeting Cloudflare Workers Static Assets, complete with JSON-LD structured data, sitemaps, and Vitest test coverage.' },
    ],
  },
];

export const EXPERIENCE_ROWS = [
  {
    period: '2026 Founder',
    role: 'Dito Private English Mentoring',
    summary:
      'Designed and engineered the brand, custom SVG marks, Next.js static export, and weekly visual study sheets powering a live mentoring practice.',
    meta: 'natanvalladao.com.br',
  },
  {
    period: '2 Years Remote',
    role: 'International Software Team',
    summary:
      'Full-time remote collaboration in English on distributed engineering work covering async specs, code reviews, and cross-timezone delivery.',
    meta: 'Fluent English',
  },
  {
    period: 'Ongoing Practice',
    role: 'Web Design, Front-End and Translation',
    summary:
      'Editorial pitch sites (VIP Training Academia), zero-recurring-cost client sites, English instruction since age 17, and academic translation in engineering and law.',
    meta: 'React, TS, GSAP, Vitest',
  },
];
