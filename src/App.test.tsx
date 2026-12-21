import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import App from './App';
import {
  PRINTER_SCROLL_STEP_PX,
  SHEET_COLLISION_CATEGORY,
  WALL_COLLISION_CATEGORY,
  computeEjectionImpulse,
  computePaperStopY,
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
});
