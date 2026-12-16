import { renderToString } from 'react-dom/server';
import App from './App';
import { ROUTE_MAP, SITE } from './data/portfolio';
import { ALL_ROUTES, routeToPath, type RouteKey } from './lib/router';

export { ALL_ROUTES, ROUTE_MAP, SITE, routeToPath };

export function render(route: RouteKey): string {
  return renderToString(<App initialRoute={route} />);
}
