import { renderToString } from 'react-dom/server';
import App from './App';
import { PORTFOLIO_BY_LOCALE } from './data/portfolio';
import { ALL_LOCALES, ALL_ROUTES, routeToPath, type Locale, type RouteKey } from './lib/router';

export { ALL_LOCALES, ALL_ROUTES, PORTFOLIO_BY_LOCALE, routeToPath, type Locale, type RouteKey };

export function render(route: RouteKey, locale: Locale = 'en'): string {
  return renderToString(<App initialRoute={route} initialLocale={locale} />);
}
