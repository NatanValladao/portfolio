export type RouteKey = 'home' | 'dito' | 'vip' | 'craft' | 'experience' | 'about';
export type Locale = 'en' | 'pt';

export const ALL_ROUTES: RouteKey[] = ['home', 'dito', 'vip', 'craft', 'experience', 'about'];
export const ALL_LOCALES: Locale[] = ['en', 'pt'];

export interface ParsedLocation {
  route: RouteKey;
  locale: Locale;
}

export function parseRoute(pathname: string): RouteKey {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const normalized = clean === '/pt' ? '/' : clean.startsWith('/pt/') ? clean.slice(3) : clean;
  switch (normalized) {
    case '/work/dito':
      return 'dito';
    case '/work/vip-training':
      return 'vip';
    case '/craft':
      return 'craft';
    case '/experience':
      return 'experience';
    case '/about':
      return 'about';
    default:
      return 'home';
  }
}

export function parseLocation(pathname: string): ParsedLocation {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/pt') {
    return { route: 'home', locale: 'pt' };
  }
  if (clean.startsWith('/pt/')) {
    return { route: parseRoute(clean.slice(3)), locale: 'pt' };
  }
  return { route: parseRoute(clean), locale: 'en' };
}

export function routeToPath(route: RouteKey, locale: Locale = 'en'): string {
  let basePath: string;
  switch (route) {
    case 'dito':
      basePath = '/work/dito';
      break;
    case 'vip':
      basePath = '/work/vip-training';
      break;
    case 'craft':
      basePath = '/craft';
      break;
    case 'experience':
      basePath = '/experience';
      break;
    case 'about':
      basePath = '/about';
      break;
    default:
      basePath = '/';
      break;
  }
  if (locale === 'pt') {
    return basePath === '/' ? '/pt' : `/pt${basePath}`;
  }
  return basePath;
}
