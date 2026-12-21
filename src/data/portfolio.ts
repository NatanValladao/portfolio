import type { Locale, RouteKey } from '../lib/router';
import { PT_CONTENT } from './portfolio.pt';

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
  role: 'Front-end developer & web designer',
  email: 'natan.valladao@gmail.com',
  githubUrl: 'https://github.com/NatanValladao',
  githubHandle: '@NatanValladao',
  linkedinUrl: 'https://www.linkedin.com/in/natan-motta-valladao/',
  ditoUrl: 'https://natanvalladao.com.br',
  resumeUrl: '/resume.pdf',
  portraitUrl: '/images/natan-portrait.jpg',
  domain: 'https://natan-valladao-portfolio.natan-valladao.workers.dev',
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
      'Natan Valladão, front-end developer and web designer in Brazil (UTC-3). Custom React, Next.js, TypeScript, and motion builds for remote agencies.',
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
      'Static Next.js 16 site, custom SVGs, and interactive scenario cards built for Dito private English mentoring.',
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
      'Live spec redesign for a rebranding gym in Cordeiro, built with React 19, Vite, GSAP ScrollTrigger, Lenis, and Vitest.',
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
      'Design tokens, 60fps Matter.js and GSAP motion, Figma-to-React handoff, and static Cloudflare Workers builds for remote agencies.',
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
      'Production front-end, remote English-first UX and QA collaboration, Next.js client sites, and technical SEO.',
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
      'Front-end developer and web designer in Brazil (UTC-3), available for freelance, white-label, and contract agency work.',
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
  nextTitle?: string;
  ticketBg?: string;
}

export interface CaseStudyData {
  key: 'dito' | 'vip';
  statusBadge: string;
  title: string;
  titleSub?: string;
  rows: Array<{ label: string; value: string; tabular?: boolean }>;
  narrativePrimary: string;
  narrativeSecondary: string;
  swatches: Array<{ name: string; hex: string }>;
  note: string;
  noteCode?: string;
  noteSuffix?: string;
  repoUrl: string;
  liveUrl?: string;
  liveLabel?: string;
  sheets: CaseSheet[];
}

export const CASE_STUDIES: Record<'dito' | 'vip', CaseStudyData> = {
  dito: {
    key: 'dito',
    statusBadge: 'Live product',
    title: 'Dito',
    titleSub: 'mentoring',
    rows: [
      { label: 'Role', value: 'Founder, Brand, Front-End' },
      { label: 'Status', value: 'Live Product (natanvalladao.com.br)' },
      { label: 'Stack', value: 'Next.js 16, TypeScript, Motion, Lenis' },
      { label: 'Deploy', value: 'Static Export on Cloudflare Workers' },
      { label: 'Year', value: '2026', tabular: true },
    ],
    narrativePrimary:
      "I designed and built Dito for my own private English mentoring practice to look nothing like franchise language schools. Instead of generic course grids, the page lays out real call scenarios and a sample weekly cheat sheet students keep open during meetings.",
    narrativeSecondary:
      'Shipped as a static Next.js 16 export on Cloudflare Workers for instant loads and zero hosting bills, pairing a 155vh pinned study-sheet preview with named student results.',
    swatches: [
      { name: 'Jade', hex: '#3dbe8b' },
      { name: 'Ochre', hex: '#f4c653' },
      { name: 'Coral', hex: '#f27d63' },
      { name: 'Petrol Ink', hex: '#0f171a' },
    ],
    note: '“Salvou minha redação... podia ter me esforçado menos para a prova.” (“Saved my essay... I could have studied less for the exam.”) — Andrew Y. Macedo, Cambridge FCE',
    repoUrl: 'https://github.com/NatanValladao/Dito',
    liveUrl: 'https://natanvalladao.com.br',
    liveLabel: 'Visit natanvalladao.com.br',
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
        nextTitle: 'VIP Training',
        ticketBg: 'var(--card-vip)',
        restX: 10,
        restRot: 2.2,
      },
    ],
  },
  vip: {
    key: 'vip',
    statusBadge: 'Spec pitch',
    title: 'VIP Training',
    rows: [
      { label: 'Role', value: 'Design, Front-End Architecture' },
      { label: 'Status', value: 'Live Spec Preview' },
      { label: 'Stack', value: 'Vite, React 19, GSAP, Lenis, Vitest' },
      { label: 'Deploy', value: 'SSR Prerender on Cloudflare Workers' },
      { label: 'Year', value: '2026', tabular: true },
    ],
    narrativePrimary:
      'I designed and coded a live spec redesign for a gym rebranding in Cordeiro, RJ, so the owners could test the finished site on their phones instead of reviewing static slides.',
    narrativeSecondary:
      'Built in React 19 and Vite with synchronized Lenis and GSAP scroll motion, a bottom dock that flips contrast per section, prerendered HTML with JSON-LD for local search, and Vitest tests.',
    swatches: [
      { name: 'Obsidian', hex: '#09090B' },
      { name: 'Crimson', hex: '#D40A18' },
      { name: 'Highlight', hex: '#F01E2B' },
      { name: 'Silver Ink', hex: '#F4F4F6' },
    ],
    note: 'Built as a local sales pitch with royalty-free photos wired into one typed config file (',
    noteCode: 'src/data/gym.ts',
    noteSuffix: "), so the gym's own photos, hours, and pricing swap in without touching components.",
    repoUrl: 'https://github.com/NatanValladao/vip-training-academia',
    liveUrl: 'https://vip-training-academia.natan-valladao.workers.dev/',
    liveLabel: 'Open live preview',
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
        nextTitle: 'Dito',
        ticketBg: 'var(--card-dito)',
        restX: -10,
        restRot: -2,
      },
    ],
  },
};

export interface CraftPillar {
  label: string;
  title: string;
  bodyParts: Array<{ text: string; code?: boolean }>;
}

export const CRAFT_PILLARS: CraftPillar[] = [
  {
    label: 'Tokens before components',
    title: 'Design tokens that survive handoff.',
    bodyParts: [
      {
        text: 'I lock down colors, type scales, contrast ratios, and custom SVGs in shared tokens before writing components, so any developer on your team can restyle pages without breaking layouts.',
      },
    ],
  },
  {
    label: 'Motion without jank',
    title: 'Interactive motion at 60fps.',
    bodyParts: [
      {
        text: 'I run Matter.js, GSAP, and Lenis on GPU transforms only, disable hover lifts on touchscreens, and respect reduced-motion settings so animations stay smooth on real phones.',
      },
    ],
  },
  {
    label: 'Clean design handoff',
    title: 'Your Figma file, built as designed.',
    bodyParts: [
      {
        text: 'Spacing, type hierarchy, hover states, and responsive breakpoints make it into React and TypeScript intact, without an art director filing 40 QA tickets.',
      },
    ],
  },
  {
    label: 'Static builds & conversion',
    title: 'Fast, tracked, easy to hand off.',
    bodyParts: [
      {
        text: 'I ship prerendered Vite and Next.js builds to Cloudflare Workers or Vercel with JSON-LD SEO, GTM/GA4 tracking, and Vitest tests, so client sites load fast and cost nothing to host.',
      },
    ],
  },
];

export const EXPERIENCE_ROWS = [
  {
    period: '2026 Founder',
    role: 'Dito Private English Mentoring',
    summary:
      'Built the brand, custom SVGs, static Next.js site, and weekly visual study sheets I use with private English students.',
    meta: 'natanvalladao.com.br',
  },
  {
    period: '2024 – 2025',
    role: 'Freelance Web & Conversion Front-End',
    summary:
      'Built static Next.js and headless CMS (Sanity) client sites with zero recurring hosting costs, technical SEO, and GTM/GA4 tracking for paid campaigns.',
    meta: 'Next.js, Sanity, SEO',
  },
  {
    period: '3 Years Remote',
    role: 'International Remote Team (UX & QA)',
    summary:
      'Worked remotely in English with an international product team, reproducing production bugs, writing QA reports, and refining user flows across time zones.',
    meta: 'Cambridge FCE English',
  },
  {
    period: '2024 – 2026',
    role: 'Mackenzie Presbyterian University',
    summary:
      'Completing a degree in Systems Analysis and Development while taking on contract front-end and web design work for agencies.',
    meta: 'Brazil (UTC-3)',
  },
];

export interface LocalizedSite {
  name: string;
  role: string;
  email: string;
  githubUrl: string;
  githubHandle: string;
  linkedinUrl: string;
  ditoUrl: string;
  resumeUrl: string;
  resumeDownloadName: string;
  portraitUrl: string;
  domain: string;
  htmlLang: string;
  ogLocale: string;
}

export interface UiCopy {
  topBar: {
    brandAriaLabel: string;
    clockPrefix: string;
    navAriaLabel: string;
    workWithMe: string;
    menu: string;
    langToggleAriaLabel: string;
  };
  home: {
    introBlurb: string;
    linksAriaLabel: string;
    copyEmailTitle: string;
    copyEmailAria: string;
    copiedEmailShort: string;
    copiedEmailFull: string;
    ditoLiveTitle: string;
    ditoLiveAria: string;
    resumeTitle: string;
    resumeAria: string;
    h1Setup: string;
    h1Main: string;
  };
  deck: {
    sectionAriaLabel: string;
    stackCards: string;
    dealCards: string;
  };
  printer: {
    caseStudyAriaSuffix: string;
    nextSheet: string;
    reprint: string;
    printedCardsAria: string;
    openTicket: string;
    enlarge: string;
    viewGithubRepo: string;
    openLiveFallback: string;
  };
  craft: {
    sectionAriaLabel: string;
    waveLabel: string;
    waveStack: string;
  };
  experience: {
    sectionAriaLabel: string;
    heading: string;
  };
  about: {
    sectionAriaLabel: string;
    portraitAlt: string;
    heading: string;
    bio: string;
    workWithMe: string;
    resumePdf: string;
  };
  contactDrawer: {
    heading: string;
    closeAria: string;
    emailLabel: string;
    copy: string;
    copied: string;
    linkedinAction: string;
    resumeLabel: string;
    footerNote: string;
  };
  tiltedMenu: {
    menuAriaLabel: string;
    close: string;
    routesAriaLabel: string;
    sayHello: string;
    copied: string;
    availabilityLabel: string;
    availabilityValue: string;
    locationLabel: string;
    clockPrefix: string;
    elsewhereLabel: string;
    cvLabel: string;
  };
  floatingPill: {
    ariaLabel: string;
    resumePrompt: string;
    emailPrompt: string;
    copyEmailTitle: string;
    copyEmailAria: string;
    downloadResumeTitle: string;
    downloadResumeAria: string;
  };
  lightbox: {
    defaultAria: string;
    close: string;
  };
}

export interface PortfolioContent {
  site: LocalizedSite;
  routes: RouteMeta[];
  routeMap: Record<RouteKey, RouteMeta>;
  deckCards: RouteMeta[];
  caseStudies: Record<'dito' | 'vip', CaseStudyData>;
  craftPillars: CraftPillar[];
  experienceRows: Array<{ period: string; role: string; summary: string; meta: string }>;
  ui: UiCopy;
}

export const EN_CONTENT: PortfolioContent = {
  site: {
    ...SITE,
    resumeDownloadName: 'Natan-Valladao-Resume.pdf',
    htmlLang: 'en',
    ogLocale: 'en_US',
  },
  routes: ROUTE_LIST,
  routeMap: ROUTE_MAP,
  deckCards: DECK_CARDS,
  caseStudies: CASE_STUDIES,
  craftPillars: CRAFT_PILLARS,
  experienceRows: EXPERIENCE_ROWS,
  ui: {
    topBar: {
      brandAriaLabel: 'Natan Valladão Home',
      clockPrefix: 'Brazil',
      navAriaLabel: 'Sections',
      workWithMe: 'Work with me',
      menu: 'Menu',
      langToggleAriaLabel: 'Language',
    },
    home: {
      introBlurb:
        'I design and build custom React and Next.js sites for remote agencies, from Figma comps to live deploys.',
      linksAriaLabel: 'Links',
      copyEmailTitle: 'Copy email',
      copyEmailAria: 'Copy email address',
      copiedEmailShort: 'Copied email ✓',
      copiedEmailFull: `Copied ${SITE.email} ✓`,
      ditoLiveTitle: 'Dito Live',
      ditoLiveAria: 'Dito Live Site',
      resumeTitle: 'Resume PDF',
      resumeAria: 'Download Resume PDF',
      h1Setup: 'Web design,',
      h1Main: 'built to ship',
    },
    deck: {
      sectionAriaLabel: 'Portfolio Deck',
      stackCards: 'Stack cards',
      dealCards: 'Tap deck to deal',
    },
    printer: {
      caseStudyAriaSuffix: 'Case Study',
      nextSheet: 'Next sheet ↓',
      reprint: 'Reprint',
      printedCardsAria: 'Printed project cards',
      openTicket: 'Open ↗',
      enlarge: 'Enlarge',
      viewGithubRepo: 'View GitHub Repo ↗',
      openLiveFallback: 'Open live site',
    },
    craft: {
      sectionAriaLabel: 'Craft and Stack',
      waveLabel: 'Canvas pixel wave',
      waveStack: 'React 19, TypeScript, GSAP, Lenis, Matter.js, Cloudflare Workers',
    },
    experience: {
      sectionAriaLabel: 'Experience',
      heading: "Where I've shipped",
    },
    about: {
      sectionAriaLabel: 'About Natan Valladão',
      portraitAlt: 'Portrait of Natan Valladão',
      heading: "Hey, I'm Natan",
      bio: "I'm a front-end developer and web designer in Brazil (UTC-3), overlapping US and European work hours. I'm Cambridge FCE certified, spent three years on a remote English-first product team, and understand conversion tracking and technical SEO, so I plug straight into agency delivery without hand-holding.",
      workWithMe: 'Work with me ↗',
      resumePdf: 'Resume PDF ↓',
    },
    contactDrawer: {
      heading: 'Work with me',
      closeAria: 'Close contact drawer',
      emailLabel: 'Email me',
      copy: 'Copy',
      copied: 'Copied ✓',
      linkedinAction: 'Connect ↗',
      resumeLabel: 'Resume',
      footerNote:
        'Brazil (UTC-3). Available for freelance, white-label, and contract web projects with agencies worldwide.',
    },
    tiltedMenu: {
      menuAriaLabel: 'Navigation Menu',
      close: 'Close',
      routesAriaLabel: 'Routes',
      sayHello: 'Say hello',
      copied: 'Copied ✓',
      availabilityLabel: 'Availability',
      availabilityValue: 'Open for agency contracts',
      locationLabel: 'Location',
      clockPrefix: 'Brazil',
      elsewhereLabel: 'Elsewhere',
      cvLabel: 'CV ↓',
    },
    floatingPill: {
      ariaLabel: 'Quick contact actions',
      resumePrompt: 'Take the resume with you',
      emailPrompt: 'Copy my email',
      copyEmailTitle: 'Copy email',
      copyEmailAria: 'Copy email address',
      downloadResumeTitle: 'Download resume',
      downloadResumeAria: 'Download resume PDF',
    },
    lightbox: {
      defaultAria: 'Preview',
      close: 'Close',
    },
  },
};

export const PORTFOLIO_BY_LOCALE: Record<Locale, PortfolioContent> = {
  en: EN_CONTENT,
  pt: PT_CONTENT,
};

export function getPortfolioContent(locale: Locale): PortfolioContent {
  return PORTFOLIO_BY_LOCALE[locale];
}
