import type { RouteKey } from '../lib/router';
import type { CaseStudyData, CraftPillar, PortfolioContent, RouteMeta } from './portfolio';

const PT_ROUTES: RouteMeta[] = [
  {
    key: 'home',
    label: 'Início',
    curtainTitle: 'Início',
    curtainSub: 'Portfólio',
    curtainBg: '#111111',
    curtainDot: '#2A9D6F',
    cardClass: '',
    pageTitle: 'Natan Valladão — Desenvolvedor Front-end e Web Designer',
    description:
      'Sites feitos do zero em React e Next.js por Natan Valladão. Rápidos no celular, prontos para o Google e com custo zero de servidor.',
  },
  {
    key: 'dito',
    label: 'Dito',
    curtainTitle: 'Dito',
    curtainSub: 'Estudo de caso',
    curtainBg: '#2A9D6F',
    curtainDot: '#2A9D6F',
    cardClass: 'card-dito',
    pageTitle: 'Estudo de caso Dito Mentoria — Natan Valladão',
    description:
      'Site estático em Next.js 16, ícones próprios em SVG e prévia interativa de material para a Dito mentoria de inglês.',
  },
  {
    key: 'vip',
    label: 'VIP Training',
    curtainTitle: 'VIP Training',
    curtainSub: 'Estudo de caso',
    curtainBg: '#C83742',
    curtainDot: '#C83742',
    cardClass: 'card-vip',
    pageTitle: 'Estudo de caso VIP Training Academia — Natan Valladão',
    description:
      'Proposta interativa no ar para academia em Cordeiro (RJ), feita em React 19, Vite, GSAP, Lenis e Vitest.',
  },
  {
    key: 'craft',
    label: 'Processo',
    curtainTitle: 'Processo',
    curtainSub: 'Design e código',
    curtainBg: '#2E5BD8',
    curtainDot: '#2E5BD8',
    cardClass: 'card-craft',
    pageTitle: 'Processo e tecnologia — Natan Valladão',
    description:
      'Sistema visual consistente, animações leves no celular, entrega fiel ao Figma e sites estáticos rápidos com SEO técnico.',
  },
  {
    key: 'experience',
    label: 'Experiência',
    curtainTitle: 'Experiência',
    curtainSub: 'Histórico',
    curtainBg: '#DFA82A',
    curtainDot: '#DFA82A',
    cardClass: 'card-exp',
    pageTitle: 'Experiência — Natan Valladão',
    description:
      'Sites sob encomenda com SEO local no topo do Google em 24h, três anos em time remoto internacional de produto e formação no Mackenzie.',
  },
  {
    key: 'about',
    label: 'Sobre',
    curtainTitle: 'Sobre',
    curtainSub: 'Natan Valladão',
    curtainBg: '#6B53C8',
    curtainDot: '#6B53C8',
    cardClass: 'card-about',
    pageTitle: 'Sobre — Natan Valladão',
    description:
      'Desenvolvedor front-end e web designer no Brasil (UTC-3), disponível para criação de sites, reformulações e contratos remotos.',
  },
];

const PT_ROUTE_MAP: Record<RouteKey, RouteMeta> = Object.fromEntries(
  PT_ROUTES.map((r) => [r.key, r]),
) as Record<RouteKey, RouteMeta>;

const PT_CASE_STUDIES: Record<'dito' | 'vip', CaseStudyData> = {
  dito: {
    key: 'dito',
    statusBadge: 'No ar',
    title: 'Dito',
    titleSub: 'mentoria',
    rows: [
      { label: 'Papel', value: 'Fundador, Marca e Front-end' },
      { label: 'Status', value: 'Site no ar (natanvalladao.com.br)' },
      { label: 'Tecnologia', value: 'Next.js 16, TypeScript, Motion, Lenis' },
      { label: 'Publicação', value: 'Exportação estática na Cloudflare Workers' },
      { label: 'Ano', value: '2026', tabular: true },
    ],
    narrativePrimary:
      'Criei o Dito para a minha mentoria particular de inglês fugir da cara padrão de franquia de idiomas. Em vez de grade genérica de cursos, a página mostra situações reais de reunião e um exemplo do resumo semanal que os alunos deixam aberto durante chamadas.',
    narrativeSecondary:
      'Publiquei como site estático em Next.js 16 na Cloudflare Workers: abre quase na hora no celular e tem custo zero de hospedagem mensal. A seção escura trava na tela para mostrar o material de apoio ao lado de depoimentos reais com nome e resultado.',
    swatches: [
      { name: 'Jade', hex: '#3dbe8b' },
      { name: 'Ocre', hex: '#f4c653' },
      { name: 'Coral', hex: '#f27d63' },
      { name: 'Petróleo', hex: '#0f171a' },
    ],
    note: '“Salvou minha redação... podia ter me esforçado menos para a prova.” — Andrew Y. Macedo, aprovação no Cambridge FCE',
    repoUrl: 'https://github.com/NatanValladao/Dito',
    liveUrl: 'https://natanvalladao.com.br',
    liveLabel: 'Visitar natanvalladao.com.br',
    sheets: [
      {
        id: 'dito-hero',
        kind: 'shot',
        title: 'Capa no computador',
        src: '/images/dito-desktop-hero.png',
        alt: 'Capa do site Dito no computador com cartões de prova',
        restX: -14,
        restRot: -2.4,
      },
      {
        id: 'dito-showcase',
        kind: 'shot',
        title: 'Seção interativa de material',
        src: '/images/dito-desktop-showcase.png',
        alt: 'Seção escura do Dito com prévia interativa do resumo semanal',
        restX: 18,
        restRot: 3.2,
      },
      {
        id: 'dito-mobile',
        kind: 'shot',
        title: 'Versão para celular',
        src: '/images/dito-mobile.png',
        alt: 'Tela do Dito no celular',
        narrow: true,
        restX: -16,
        restRot: -3,
      },
      {
        id: 'dito-next',
        kind: 'ticket',
        title: 'Próximo projeto',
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
    statusBadge: 'Proposta no ar',
    title: 'VIP Training',
    rows: [
      { label: 'Papel', value: 'Design e Front-end' },
      { label: 'Status', value: 'Proposta interativa no ar' },
      { label: 'Tecnologia', value: 'Vite, React 19, GSAP, Lenis, Vitest' },
      { label: 'Publicação', value: 'HTML pré-renderizado na Cloudflare Workers' },
      { label: 'Ano', value: '2026', tabular: true },
    ],
    narrativePrimary:
      'Desenhei e programei uma proposta de novo site para uma academia em reformulação de marca em Cordeiro (RJ). Os donos puderam abrir e testar o site pronto direto no celular, em vez de aprovar imagem estática em apresentação.',
    narrativeSecondary:
      'Feito em React 19 e Vite com rolagem suave sincronizada (Lenis e GSAP), barra inferior que adapta o contraste a cada seção, HTML pré-renderizado com dados estruturados (JSON-LD) para busca local no Google e testes automatizados em Vitest.',
    swatches: [
      { name: 'Obsidiana', hex: '#09090B' },
      { name: 'Carmesim', hex: '#D40A18' },
      { name: 'Destaque', hex: '#F01E2B' },
      { name: 'Prata', hex: '#F4F4F6' },
    ],
    note: 'Montado como proposta comercial com fotos de banco de imagens concentradas num único arquivo de configuração (',
    noteCode: 'src/data/gym.ts',
    noteSuffix:
      '). Quando a academia quiser publicar, basta trocar fotos, horários e planos ali sem mexer no layout.',
    repoUrl: 'https://github.com/NatanValladao/vip-training-academia',
    liveUrl: 'https://vip-training-academia.natan-valladao.workers.dev/',
    liveLabel: 'Abrir prévia no ar',
    sheets: [
      {
        id: 'vip-hero',
        kind: 'shot',
        title: 'Capa no computador',
        src: '/images/vip-desktop-hero.png',
        alt: 'Capa escura editorial da VIP Training Academia',
        restX: 14,
        restRot: 2.3,
      },
      {
        id: 'vip-bands',
        kind: 'shot',
        title: 'Vitrine de modalidades',
        src: '/images/vip-desktop-bands.png',
        alt: 'Vitrine de modalidades da VIP Training',
        restX: -18,
        restRot: -3.2,
      },
      {
        id: 'vip-mobile',
        kind: 'shot',
        title: 'Versão para celular',
        src: '/images/vip-mobile.png',
        alt: 'Tela da VIP Training no celular',
        narrow: true,
        restX: 16,
        restRot: 2.6,
      },
      {
        id: 'vip-next',
        kind: 'ticket',
        title: 'Próximo projeto',
        nextRoute: 'dito',
        nextTitle: 'Dito',
        ticketBg: 'var(--card-dito)',
        restX: -10,
        restRot: -2,
      },
    ],
  },
};

const PT_CRAFT_PILLARS: CraftPillar[] = [
  {
    label: 'Visual consistente',
    title: 'Sistema visual que não desmancha.',
    bodyParts: [
      {
        text: 'Defino cores, tipografia, contraste e ícones próprios antes de montar as telas. O site fica com cara única da marca e qualquer desenvolvedor consegue atualizar páginas depois sem quebrar o layout.',
      },
    ],
  },
  {
    label: 'Animação sem travar',
    title: 'Movimento fluido no celular.',
    bodyParts: [
      {
        text: 'Uso Matter.js, GSAP e Lenis rodando direto na placa gráfica, desativo efeitos de mouse em telas de toque e respeito a preferência de movimento reduzido do aparelho. Fica leve até em celular mais simples.',
      },
    ],
  },
  {
    label: 'Do design ao código',
    title: 'O que você aprova vai pro ar igual.',
    bodyParts: [
      {
        text: 'Espaçamentos, hierarquia de texto, botões e adaptação para celular saem do Figma para React e TypeScript do jeito combinado, sem retrabalho nem surpresa na entrega.',
      },
    ],
  },
  {
    label: 'Rápido e achável',
    title: 'Google, métricas e custo baixo.',
    bodyParts: [
      {
        text: 'Publico sites pré-renderizados em Vite ou Next.js na Cloudflare Workers ou Vercel, com SEO técnico (JSON-LD), rastreamento no Google Analytics e GTM e testes em Vitest. Carrega rápido, aparece nas buscas e dispensa servidor caro.',
      },
    ],
  },
];

const PT_EXPERIENCE_ROWS = [
  {
    period: '2026 Fundador',
    role: 'Dito Mentoria de Inglês',
    summary:
      'Criei a marca, os ícones próprios, o site estático em Next.js e os resumos visuais semanais usados com alunos particulares.',
    meta: 'natanvalladao.com.br',
  },
  {
    period: '2024 – 2025',
    role: 'Sites sob encomenda e SEO técnico',
    summary:
      'Entreguei sites estáticos em Next.js com painel de edição (Sanity) sem mensalidade de hospedagem e configurei SEO local e medição de campanhas pagas (GTM e GA4). Em projetos da área de saúde, o site chegou ao 1º lugar da busca local no Google em 24 horas.',
    meta: 'Next.js, Sanity, SEO',
  },
  {
    period: '3 anos remoto',
    role: 'Time internacional de produto (UX e QA)',
    summary:
      'Trabalhei por três anos remotamente em inglês num time de produto fora do Brasil, reproduzindo erros em produção, documentando falhas e ajustando fluxos de uso.',
    meta: 'Inglês Cambridge FCE',
  },
  {
    period: '2024 – 2026',
    role: 'Universidade Presbiteriana Mackenzie',
    summary:
      'Cursando Análise e Desenvolvimento de Sistemas enquanto desenvolvo sites e interfaces para empresas e agências.',
    meta: 'Brasil (UTC-3)',
  },
];

export const PT_CONTENT: PortfolioContent = {
  site: {
    name: 'Natan Valladão',
    role: 'Desenvolvedor front-end e web designer',
    email: 'natan.valladao@gmail.com',
    githubUrl: 'https://github.com/NatanValladao',
    githubHandle: '@NatanValladao',
    linkedinUrl: 'https://www.linkedin.com/in/natan-motta-valladao/',
    ditoUrl: 'https://natanvalladao.com.br',
    resumeUrl: '/curriculo.pdf',
    resumeDownloadName: 'Natan-Valladao-Curriculo.pdf',
    portraitUrl: '/images/natan-portrait.jpg',
    domain: 'https://natan-valladao-portfolio.natan-valladao.workers.dev',
    htmlLang: 'pt-BR',
    ogLocale: 'pt_BR',
  },
  routes: PT_ROUTES,
  routeMap: PT_ROUTE_MAP,
  deckCards: PT_ROUTES.filter((r) => r.key !== 'home'),
  caseStudies: PT_CASE_STUDIES,
  craftPillars: PT_CRAFT_PILLARS,
  experienceRows: PT_EXPERIENCE_ROWS,
  ui: {
    topBar: {
      brandAriaLabel: 'Natan Valladão Início',
      clockPrefix: 'Brasil',
      navAriaLabel: 'Seções',
      workWithMe: 'Fale comigo',
      menu: 'Menu',
      langToggleAriaLabel: 'Idioma',
    },
    home: {
      introBlurb:
        'Desenho e programo sites do zero em React e Next.js. Rápidos no celular, prontos para o Google e sem mensalidade de servidor.',
      linksAriaLabel: 'Links',
      copyEmailTitle: 'Copiar e-mail',
      copyEmailAria: 'Copiar endereço de e-mail',
      copiedEmailShort: 'E-mail copiado ✓',
      copiedEmailFull: 'Copiado: natan.valladao@gmail.com ✓',
      ditoLiveTitle: 'Dito no ar',
      ditoLiveAria: 'Site da Dito no ar',
      resumeTitle: 'Currículo PDF',
      resumeAria: 'Baixar currículo em PDF',
      h1Setup: 'Web design,',
      h1Main: 'do zero ao ar',
    },
    deck: {
      sectionAriaLabel: 'Baralho do portfólio',
      stackCards: 'Empilhar cartões',
      dealCards: 'Abrir cartões',
    },
    printer: {
      caseStudyAriaSuffix: 'Estudo de caso',
      nextSheet: 'Próxima folha ↓',
      reprint: 'Reimprimir',
      printedCardsAria: 'Folhas impressas do projeto',
      openTicket: 'Abrir ↗',
      enlarge: 'Ampliar',
      viewGithubRepo: 'Ver código no GitHub ↗',
      openLiveFallback: 'Abrir site no ar',
    },
    craft: {
      sectionAriaLabel: 'Processo e tecnologia',
      waveLabel: 'Onda em canvas',
      waveStack: 'React 19, TypeScript, GSAP, Lenis, Matter.js, Cloudflare Workers',
    },
    experience: {
      sectionAriaLabel: 'Experiência',
      heading: 'Onde já entreguei',
    },
    about: {
      sectionAriaLabel: 'Sobre Natan Valladão',
      portraitAlt: 'Foto de Natan Valladão',
      heading: 'Oi, sou o Natan',
      bio: 'Sou desenvolvedor front-end e web designer no Brasil (horário de Brasília). Cuido do projeto inteiro, do desenho da página ao site publicado no ar, com atenção ao que aparece no Google e ao que traz contato real para o negócio. Passei três anos num time remoto internacional de produto (UX e QA), tenho certificação Cambridge FCE em inglês e me formo em Análise e Desenvolvimento de Sistemas no Mackenzie.',
      workWithMe: 'Fale comigo ↗',
      resumePdf: 'Currículo PDF ↓',
    },
    contactDrawer: {
      heading: 'Fale comigo',
      closeAria: 'Fechar janela de contato',
      emailLabel: 'Mande um e-mail',
      copy: 'Copiar',
      copied: 'Copiado ✓',
      linkedinAction: 'Conectar ↗',
      resumeLabel: 'Currículo',
      footerNote:
        'Brasil (horário de Brasília). Disponível para projetos de sites, reformulações e contratos com empresas e agências.',
    },
    tiltedMenu: {
      menuAriaLabel: 'Menu de navegação',
      close: 'Fechar',
      routesAriaLabel: 'Páginas',
      sayHello: 'Contato',
      copied: 'Copiado ✓',
      availabilityLabel: 'Disponibilidade',
      availabilityValue: 'Aberto para novos projetos',
      locationLabel: 'Localização',
      clockPrefix: 'Brasil',
      elsewhereLabel: 'Links',
      cvLabel: 'CV ↓',
    },
    floatingPill: {
      ariaLabel: 'Ações rápidas de contato',
      resumePrompt: 'Baixe o currículo',
      emailPrompt: 'Copiar meu e-mail',
      copyEmailTitle: 'Copiar e-mail',
      copyEmailAria: 'Copiar endereço de e-mail',
      downloadResumeTitle: 'Baixar currículo',
      downloadResumeAria: 'Baixar currículo em PDF',
    },
    lightbox: {
      defaultAria: 'Prévia',
      close: 'Fechar',
    },
  },
};
