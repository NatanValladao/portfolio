import { describe, expect, it } from 'vitest';
import { ALL_LOCALES, ALL_ROUTES, parseLocation, parseRoute, routeToPath } from './router';

describe('router', () => {
  it('round-trips every route cleanly', () => {
    for (const r of ALL_ROUTES) {
      expect(parseRoute(routeToPath(r))).toBe(r);
    }
  });

  it('normalizes trailing slashes and unknown paths', () => {
    expect(parseRoute('/work/dito/')).toBe('dito');
    expect(parseRoute('/work/vip-training/')).toBe('vip');
    expect(parseRoute('/unknown/route')).toBe('home');
  });

  it('round-trips every route and locale pair cleanly', () => {
    for (const locale of ALL_LOCALES) {
      for (const route of ALL_ROUTES) {
        const path = routeToPath(route, locale);
        expect(parseLocation(path)).toEqual({ route, locale });
      }
    }
  });

  it('normalizes /pt trailing slashes and unknown paths', () => {
    expect(parseLocation('/pt/')).toEqual({ route: 'home', locale: 'pt' });
    expect(parseLocation('/pt/work/dito/')).toEqual({ route: 'dito', locale: 'pt' });
    expect(parseLocation('/pt/unknown/route')).toEqual({ route: 'home', locale: 'pt' });
    expect(parseLocation('/unknown/route')).toEqual({ route: 'home', locale: 'en' });
  });
});
