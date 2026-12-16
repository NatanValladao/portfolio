import { describe, expect, it } from 'vitest';
import { ALL_ROUTES, parseRoute, routeToPath } from './router';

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
});
