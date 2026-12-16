import { useEffect, useRef, useState } from 'react';
import { CRAFT_PILLARS } from '../data/portfolio';
import { prefersReducedMotion } from '../lib/useLenis';

export function CraftView() {
  const [selected, setSelected] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pillar = CRAFT_PILLARS[selected];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === 'undefined' || prefersReducedMotion()) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let t = 0;
    let rafId = 0;

    function resize() {
      if (!canvas) return;
      canvas.width = canvas.parentElement?.clientWidth || 1200;
      canvas.height = canvas.parentElement?.clientHeight || 220;
    }

    function tick() {
      if (!canvas || !ctx) return;
      t += 0.035;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      const cell = 18;
      const cols = Math.ceil(w / cell);
      for (let c = 0; c < cols; c++) {
        const yBase = h * 0.45 + Math.sin(c * 0.28 + t) * 28;
        for (let r = 0; r < 4; r++) {
          ctx.globalAlpha = 0.22 + (3 - r) * 0.18;
          ctx.fillStyle = '#2A9D6F';
          ctx.fillRect(c * cell, yBase + r * (cell + 2), cell - 4, cell - 4);
        }
      }
      rafId = window.requestAnimationFrame(tick);
    }

    resize();
    window.addEventListener('resize', resize);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section className="craft-split" aria-label="Craft and Stack">
      <div className="craft-upper">
        <div>
          <div className="pillar-list">
            {CRAFT_PILLARS.map((item, idx) => (
              <button
                key={item.label}
                type="button"
                className="pillar-btn"
                aria-pressed={idx === selected}
                onClick={() => setSelected(idx)}
              >
                <span>{item.label}</span>
                <span className="pillar-dot" />
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <h1 className="craft-detail-title">
            {pillar.titleBefore}
            <span className="serif-em">{pillar.titleEm}</span>
            {pillar.titleAfter}
          </h1>
          <p className="narrative-p">
            {pillar.bodyParts.map((part, idx) =>
              part.code ? <code key={idx}>{part.text}</code> : <span key={idx}>{part.text}</span>,
            )}
          </p>
        </div>
      </div>

      <div className="craft-wave-band">
        <canvas ref={canvasRef} className="craft-wave-canvas" aria-hidden="true" />
        <div className="craft-wave-meta">
          <span>Interactive pixel wave</span>
          <span>React 19, TypeScript, GSAP, Lenis, Matter.js, Cloudflare Workers</span>
        </div>
      </div>
    </section>
  );
}
