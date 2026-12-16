import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import type { RouteMeta } from '../data/portfolio';
import type { RouteKey } from '../lib/router';

export interface TransitionOriginRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface TransitionRequest {
  id: number;
  target: RouteMeta;
  originRect: TransitionOriginRect | null;
}

interface CurtainTransitionProps {
  request: TransitionRequest | null;
  onCommitRoute: (route: RouteKey) => void;
  onComplete: () => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vRot: number;
  alpha: number;
  color: string;
  square: boolean;
}

export function CurtainTransition({
  request,
  onCommitRoute,
  onComplete,
}: CurtainTransitionProps) {
  const curtainRef = useRef<HTMLDivElement | null>(null);
  const floodRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const copyRef = useRef<HTMLDivElement | null>(null);

  const commitRef = useRef(onCommitRoute);
  const completeRef = useRef(onComplete);
  commitRef.current = onCommitRoute;
  completeRef.current = onComplete;

  useEffect(() => {
    if (!request || typeof window === 'undefined') return;

    const curtainEl = curtainRef.current;
    const floodEl = floodRef.current;
    const canvasEl = canvasRef.current;
    const cardEl = cardRef.current;
    const copyEl = copyRef.current;
    if (!curtainEl || !floodEl || !canvasEl || !cardEl || !copyEl) return;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    canvasEl.width = vw;
    canvasEl.height = vh;
    const ctx = canvasEl.getContext('2d');

    let particles: Particle[] = [];
    let rafId = 0;

    function spawnParticles(
      count: number,
      originX: number,
      originY: number,
      mode: 'wake' | 'burst',
      baseVx = 0,
      baseVy = 0,
    ) {
      const palette = ['#FFFFFF', request!.target.curtainBg, '#111111'];
      for (let i = 0; i < count; i += 1) {
        if (mode === 'wake') {
          particles.push({
            x: originX + (Math.random() - 0.5) * 34,
            y: originY + (Math.random() - 0.5) * 44,
            vx: baseVx + (Math.random() - 0.5) * 3.2,
            vy: baseVy + (Math.random() - 0.5) * 3.2,
            size: 6 + Math.random() * 6,
            rot: Math.random() * Math.PI * 2,
            vRot: (Math.random() - 0.5) * 0.14,
            alpha: 0.78,
            color: palette[i % palette.length],
            square: i % 3 !== 0,
          });
        } else {
          const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
          const speed = 5.5 + Math.random() * 7.5;
          particles.push({
            x: originX + Math.cos(angle) * 26,
            y: originY + Math.sin(angle) * 26,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            size: 6 + Math.random() * 7,
            rot: Math.random() * Math.PI * 2,
            vRot: (Math.random() - 0.5) * 0.16,
            alpha: 0.85,
            color: i % 2 === 0 ? '#FFFFFF' : request!.target.curtainBg,
            square: i % 2 === 0,
          });
        }
      }
    }

    function tickParticles() {
      if (ctx && canvasEl) {
        ctx.clearRect(0, 0, canvasEl.width, canvasEl.height);
        particles = particles.filter((p) => p.alpha > 0.025);
        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.94;
          p.vy *= 0.94;
          p.rot += p.vRot;
          p.alpha *= 0.935;

          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          if (p.square) {
            ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 0.48, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }
      }
      rafId = window.requestAnimationFrame(tickParticles);
    }

    rafId = window.requestAnimationFrame(tickParticles);

    const cardW = cardEl.offsetWidth || Math.min(300, vw * 0.78);
    const cardH = cardEl.offsetHeight || 356;

    gsap.set(curtainEl, {
      clipPath: 'inset(0% 0% 0% 0%)',
      visibility: 'visible',
      pointerEvents: 'auto',
    });
    gsap.set(floodEl, { scale: 0.005, opacity: 1 });
    gsap.set(copyEl, { y: 12, opacity: 0.35 });

    const tl = gsap.timeline({
      onComplete: () => {
        window.cancelAnimationFrame(rafId);
        if (ctx && canvasEl) ctx.clearRect(0, 0, canvasEl.width, canvasEl.height);
        gsap.set(curtainEl, { visibility: 'hidden', pointerEvents: 'none' });
        completeRef.current();
      },
    });

    if (request.originRect) {
      const originX = request.originRect.left + request.originRect.width / 2;
      const originY = request.originRect.top + request.originRect.height / 2;
      const startX = originX - vw / 2;
      const startY = originY - vh / 2;
      const sx = Math.max(0.42, request.originRect.width / cardW);
      const sy = Math.max(0.42, request.originRect.height / cardH);

      gsap.set(cardEl, {
        x: startX,
        y: startY,
        scaleX: sx,
        scaleY: sy,
        rotation: 0,
        opacity: 1,
      });

      // Anticipation dip before card launches toward center
      tl.to(cardEl, {
        scaleX: sx * 0.94,
        scaleY: sy * 0.94,
        duration: 0.055,
        ease: 'power2.in',
      });

      tl.call(() => spawnParticles(7, originX, originY, 'wake', -startX * 0.015, -startY * 0.015));

      // Arc flight + enlargement to center
      tl.to(
        cardEl,
        {
          x: 0,
          scaleX: 1,
          scaleY: 1,
          rotation: -2,
          duration: 0.31,
          ease: 'power3.out',
        },
        0.055,
      );
      tl.to(
        cardEl,
        {
          keyframes: [
            { y: Math.min(startY, 0) - 34, duration: 0.155, ease: 'power1.out' },
            { y: 0, duration: 0.155, ease: 'power2.out' },
          ],
        },
        0.055,
      );

      tl.call(
        () => spawnParticles(6, (originX + vw / 2) * 0.5, (originY + vh / 2) * 0.5, 'wake', -startX * 0.01, 0),
        [],
        0.16,
      );
    } else {
      // No card on screen: sweep in along a graceful arc from the right viewport edge
      gsap.set(cardEl, {
        x: vw * 0.62,
        y: 26,
        scaleX: 0.88,
        scaleY: 0.88,
        rotation: 7,
        opacity: 1,
      });

      tl.call(() => spawnParticles(8, vw * 0.92, vh * 0.52, 'wake', 4.5, -1.2), [], 0.04);
      tl.to(
        cardEl,
        {
          x: 0,
          scaleX: 1,
          scaleY: 1,
          rotation: -2,
          duration: 0.32,
          ease: 'power3.out',
        },
        0,
      );
      tl.to(
        cardEl,
        {
          keyframes: [
            { y: -22, duration: 0.16, ease: 'power1.out' },
            { y: 0, duration: 0.16, ease: 'power2.out' },
          ],
        },
        0,
      );
      tl.call(() => spawnParticles(7, vw * 0.68, vh * 0.48, 'wake', 3.4, -0.6), [], 0.15);
    }

    // Radial color flood + particle burst radiate directly from centered hero card
    tl.call(() => spawnParticles(18, vw / 2, vh / 2, 'burst'), [], 0.22);
    tl.to(
      floodEl,
      {
        scale: 1,
        duration: 0.34,
        ease: 'power3.inOut',
      },
      0.22,
    );

    // 40ms follow-through settle of card inner typography
    tl.to(
      copyEl,
      {
        y: 0,
        opacity: 1,
        duration: 0.18,
        ease: 'power2.out',
      },
      0.32,
    );

    // Commit React route invisibly behind solid flood
    tl.call(() => commitRef.current(request.target.key), [], 0.52);

    // Lift card & wipe flood clean to reveal destination route
    tl.to(
      cardEl,
      {
        y: -36,
        scaleX: 0.96,
        scaleY: 0.96,
        opacity: 0,
        duration: 0.2,
        ease: 'power2.in',
      },
      0.6,
    );
    tl.to(
      curtainEl,
      {
        clipPath: 'inset(0% 0% 100% 0%)',
        duration: 0.3,
        ease: 'power3.inOut',
      },
      0.64,
    );

    return () => {
      tl.kill();
      window.cancelAnimationFrame(rafId);
    };
  }, [request]);

  return (
    <div
      ref={curtainRef}
      className="curtain"
      aria-hidden="true"
      style={{ visibility: 'hidden', pointerEvents: 'none' }}
    >
      <div
        ref={floodRef}
        className="transition-flood"
        style={{ background: request?.target.curtainBg ?? '#111111' }}
      />
      <canvas ref={canvasRef} className="transition-particles" />
      <div ref={cardRef} className="transition-hero-card">
        <span
          className="curtain-card-dot"
          style={{ background: request?.target.curtainDot ?? '#2A9D6F' }}
        />
        <div ref={copyRef} className="transition-card-copy">
          <div className="curtain-card-title">{request?.target.curtainTitle ?? ''}</div>
          <div className="muted-label">{request?.target.curtainSub ?? ''}</div>
        </div>
      </div>
    </div>
  );
}
