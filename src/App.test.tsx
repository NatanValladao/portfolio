import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import App from './App';
import {
  PRINTER_SCROLL_STEP_PX,
  SHEET_COLLISION_CATEGORY,
  WALL_COLLISION_CATEGORY,
  computeEjectionImpulse,
  computePaperStopY,
  computeRunwaySheetCount,
  computeSpreadTargets,
  computeVirtualSheetCount,
} from './lib/physics';

beforeAll(() => {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
  Object.defineProperty(window, 'scrollTo', {
    writable: true,
    value: vi.fn(),
  });
  globalThis.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});

afterEach(() => {
  cleanup();
});

describe('App & Physics', () => {
  it('omits the Menu trigger and gray scroll gag on Homepage, and renders Menu on inner routes', () => {
    const { container, unmount } = render(<App initialRoute="home" />);
    expect(screen.queryByRole('button', { name: /menu/i })).toBeNull();
    expect(screen.getByRole('button', { name: /work with me/i })).toBeTruthy();
    expect(container.querySelector('.scroll-gag')).toBeNull();
    unmount();

    render(<App initialRoute="dito" />);
    expect(screen.getByRole('button', { name: /menu/i })).toBeTruthy();
  });

  it('renders Dito and VIP Training as 2-column case studies without left sidebar', () => {
    const { container, unmount } = render(<App initialRoute="dito" />);
    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('Dito');
    expect(container.querySelector('.case-left-sticky')).toBeNull();
    unmount();

    const vip = render(<App initialRoute="vip" />);
    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('VIP');
    expect(vip.container.querySelector('.case-left-sticky')).toBeNull();
  });

  it('computes bounded scatter targets, overlapping paper depths, and scrolljack sheet thresholds', () => {
    const targets = computeSpreadTargets(1000, 192, false, () => 0.5);
    expect(targets).toHaveLength(5);
    expect(targets[0].tx).toBeLessThan(0);
    expect(targets[4].tx).toBeGreaterThan(0);

    expect(WALL_COLLISION_CATEGORY).not.toBe(SHEET_COLLISION_CATEGORY);

    const impulse = computeEjectionImpulse(1, 620, () => 0.5, 1.3);
    expect(impulse.vy).toBeGreaterThan(3);
    expect(impulse.vx).toBeGreaterThan(0);
    expect(impulse.flutterPhase).toBeCloseTo(Math.PI);

    const stopYs = [0, 1, 2, 3].map((i) => computePaperStopY(i, 4, 640, 220, 88));
    expect(new Set(stopYs).size).toBe(4);
    for (const y of stopYs) {
      expect(y).toBeGreaterThanOrEqual(220 * 0.55 + 24);
      expect(y).toBeLessThanOrEqual(640 - 88 - 220 * 0.5);
    }

    expect(computeVirtualSheetCount(0, 4, PRINTER_SCROLL_STEP_PX)).toBe(1);
    expect(computeVirtualSheetCount(360, 4, PRINTER_SCROLL_STEP_PX)).toBe(2);
    expect(computeVirtualSheetCount(720, 4, PRINTER_SCROLL_STEP_PX)).toBe(3);
    expect(computeVirtualSheetCount(1080, 4, PRINTER_SCROLL_STEP_PX)).toBe(4);
    expect(computeVirtualSheetCount(2400, 4, PRINTER_SCROLL_STEP_PX)).toBe(4);
  });

  it('uses 2-row staggered mobile scatter targets and runway scroll thresholds', () => {
    const mobileTargets = computeSpreadTargets(358, 136, true, () => 0.5);
    expect(mobileTargets).toHaveLength(5);
    // Top row (indices 0..2) above center, bottom row (indices 3..4) below center
    expect(mobileTargets[0].ty).toBeLessThan(0);
    expect(mobileTargets[1].ty).toBeLessThan(0);
    expect(mobileTargets[2].ty).toBeLessThan(0);
    expect(mobileTargets[3].ty).toBeGreaterThan(0);
    expect(mobileTargets[4].ty).toBeGreaterThan(0);
    const maxX = Math.max(58, (358 - 136 - 12) / 2);
    for (const t of mobileTargets) {
      expect(Math.abs(t.tx)).toBeLessThanOrEqual(maxX);
    }

    expect(computeRunwaySheetCount(0, 4)).toBe(1);
    expect(computeRunwaySheetCount(0.25, 4)).toBe(2);
    expect(computeRunwaySheetCount(0.6, 4)).toBe(3);
    expect(computeRunwaySheetCount(0.92, 4)).toBe(4);
    expect(computeRunwaySheetCount(1, 4)).toBe(4);
  });

  it('deals stacked cards on first tap on touch devices instead of navigating immediately', () => {
    const { container } = render(<App initialRoute="home" />);
    const stage = container.querySelector('.deck-stage')!;
    const ditoCard = container.querySelector('.deck-card.card-dito')!;
    expect(stage.getAttribute('data-spread')).toBe('false');

    fireEvent.click(ditoCard);
    expect(stage.getAttribute('data-spread')).toBe('true');
    expect(container.querySelector('.home-stage')).not.toBeNull();
    expect(screen.getByRole('button', { name: /stack cards/i })).toBeTruthy();

    // Tapping empty background re-stacks
    fireEvent.click(container.querySelector('.home-h1')!);
    expect(stage.getAttribute('data-spread')).toBe('false');
  });

  it('renders PT-BR copy and /curriculo.pdf links when initialized on pt locale', () => {
    render(<App initialRoute="home" initialLocale="pt" />);
    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('do zero ao ar');
    expect(screen.getByRole('button', { name: /fale comigo/i })).toBeTruthy();
    expect(document.documentElement.lang).toBe('pt-BR');
    const cvLinks = screen.getAllByRole('link', { name: /baixar currículo em pdf/i });
    expect(cvLinks.length).toBeGreaterThanOrEqual(2);
    for (const link of cvLinks) {
      expect(link.getAttribute('href')).toBe('/curriculo.pdf');
    }
  });

  it('toggles cleanly between EN and PT on home without altering EN copy', () => {
    window.history.replaceState(null, '', '/');
    render(<App initialRoute="home" initialLocale="en" />);

    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('built to ship');
    expect(screen.getByRole('button', { name: /work with me/i })).toBeTruthy();
    for (const link of screen.getAllByRole('link', { name: /download resume pdf/i })) {
      expect(link.getAttribute('href')).toBe('/resume.pdf');
    }

    fireEvent.click(screen.getByRole('button', { name: 'PT' }));
    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('do zero ao ar');
    expect(screen.getByRole('button', { name: /fale comigo/i })).toBeTruthy();
    expect(document.documentElement.lang).toBe('pt-BR');
    expect(window.location.pathname).toBe('/pt');

    fireEvent.click(screen.getByRole('button', { name: 'EN' }));
    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('built to ship');
    expect(screen.getByRole('button', { name: /work with me/i })).toBeTruthy();
    for (const link of screen.getAllByRole('link', { name: /download resume pdf/i })) {
      expect(link.getAttribute('href')).toBe('/resume.pdf');
    }
    expect(document.documentElement.lang).toBe('en');
    expect(window.location.pathname).toBe('/');
  });

  it('preserves the current inner route when toggling EN and PT', () => {
    window.history.replaceState(null, '', '/work/dito');
    render(<App initialRoute="dito" initialLocale="en" />);

    expect(screen.getByText('Role')).toBeTruthy();
    expect(screen.getByRole('link', { name: /view github repo/i })).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: 'PT' }));
    expect(window.location.pathname).toBe('/pt/work/dito');
    expect(screen.getByText('Papel')).toBeTruthy();
    expect(screen.getByRole('link', { name: /ver código no github/i })).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: 'EN' }));
    expect(window.location.pathname).toBe('/work/dito');
    expect(screen.getByText('Role')).toBeTruthy();
  });
});
