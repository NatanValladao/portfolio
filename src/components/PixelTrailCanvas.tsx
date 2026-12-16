import { useEffect, useRef } from 'react';

interface PixelTrailCanvasProps {
  active: boolean;
}

interface Square {
  x: number;
  y: number;
  size: number;
  color: string;
  alpha: number;
}

const COLORS = ['#2A9D6F', '#C83742', '#2E5BD8', '#DFA82A', '#6B53C8'];

export function PixelTrailCanvas({ active }: PixelTrailCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const host = canvas.parentElement;
    let squares: Square[] = [];
    let lastSpawn = 0;
    let rafId = 0;

    function resize() {
      if (!canvas || !host) return;
      canvas.width = host.clientWidth;
      canvas.height = host.clientHeight;
    }

    function onMove(e: PointerEvent) {
      if (!active || !canvas) return;
      const now = performance.now();
      if (now - lastSpawn < 26) return;
      lastSpawn = now;
      const rect = canvas.getBoundingClientRect();
      squares.push({
        x: e.clientX - rect.left + (Math.random() - 0.5) * 14,
        y: e.clientY - rect.top + (Math.random() - 0.5) * 14,
        size: 8 + Math.random() * 4,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        alpha: 0.42,
      });
      if (squares.length > 28) squares.shift();
    }

    function tick() {
      if (!canvas || !ctx) return;
      if (active && squares.length > 0) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        squares = squares.filter((s) => s.alpha > 0.02);
        for (const s of squares) {
          ctx.globalAlpha = s.alpha;
          ctx.fillStyle = s.color;
          ctx.fillRect(s.x, s.y, s.size, s.size);
          s.alpha *= 0.92;
        }
      } else if (squares.length === 0) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
      rafId = window.requestAnimationFrame(tick);
    }

    resize();
    window.addEventListener('resize', resize);
    host?.addEventListener('pointermove', onMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      host?.removeEventListener('pointermove', onMove);
    };
  }, [active]);

  return <canvas ref={canvasRef} className="pixel-trail-canvas" aria-hidden="true" />;
}
