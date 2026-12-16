import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Manages native smooth scrolling via a single Lenis instance synchronized with GSAP's ticker.
 * Paused cleanly when overlays or scrolljacked desktop views take control.
 */
export function usePageLenis(enabled: boolean, paused: boolean): void {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !enabled || prefersReducedMotion()) {
      return;
    }

    const lenis = new Lenis({
      autoRaf: false,
      smoothWheel: true,
      lerp: 0.2,
      respectReducedMotion: true,
    });
    lenisRef.current = lenis;

    const update = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(update);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [enabled]);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (paused) lenis.stop();
    else lenis.start();
  }, [paused]);
}

export interface PrinterLenisScrollPayload {
  animatedScroll: number;
  velocity: number;
  progress: number;
}

export interface VirtualPrinterLenisHandle {
  lenis: Lenis;
  destroy: () => void;
}

/**
 * Mounts a dedicated virtual-proxy Lenis instance that captures window wheel events
 * into an off-screen proxy container so `window.scrollY` stays strictly 0 while
 * emitting damped `animatedScroll`, `velocity`, and `progress` to the physics printer.
 */
export function createVirtualPrinterLenis(options: {
  wrapper: HTMLElement;
  content: HTMLElement;
  onScroll: (payload: PrinterLenisScrollPayload) => void;
  shouldPrevent?: (node: HTMLElement) => boolean;
}): VirtualPrinterLenisHandle {
  const lenis = new Lenis({
    wrapper: options.wrapper,
    content: options.content,
    eventsTarget: window,
    smoothWheel: true,
    lerp: 0.24,
    wheelMultiplier: 1.15,
    autoRaf: false,
    autoToggle: false,
    respectReducedMotion: true,
    prevent: options.shouldPrevent,
  });

  const unsubscribe = lenis.on('scroll', (instance) => {
    const limit = instance.dimensions.limit.y || 1;
    const progress = Math.max(0, Math.min(1, instance.animatedScroll / limit));
    options.onScroll({
      animatedScroll: instance.animatedScroll,
      velocity: instance.velocity,
      progress,
    });
  });

  lenis.resize();

  const update = (time: number) => {
    lenis.raf(time * 1000);
  };

  gsap.ticker.add(update);
  gsap.ticker.lagSmoothing(0);

  return {
    lenis,
    destroy: () => {
      gsap.ticker.remove(update);
      unsubscribe();
      lenis.destroy();
    },
  };
}
