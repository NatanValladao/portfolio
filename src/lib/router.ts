export type RouteKey = 'home' | 'dito' | 'vip' | 'craft' | 'experience' | 'about';

export const ALL_ROUTES: RouteKey[] = ['home', 'dito', 'vip', 'craft', 'experience', 'about'];

export function parseRoute(pathname: string): RouteKey {
  const clean = pathname.replace(/\/+$/, '') || '/';
  switch (clean) {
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

export function routeToPath(route: RouteKey): string {
  switch (route) {
    case 'dito':
      return '/work/dito';
    case 'vip':
      return '/work/vip-training';
    case 'craft':
      return '/craft';
    case 'experience':
      return '/experience';
    case 'about':
      return '/about';
    default:
      return '/';
  }
}
