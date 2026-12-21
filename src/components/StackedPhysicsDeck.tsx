import { useEffect, useRef, useState } from 'react';
import Matter from 'matter-js';
import type { PortfolioContent, RouteMeta } from '../data/portfolio';
import type { RouteKey } from '../lib/router';
import { REST_POSE, computeSpreadTargets } from '../lib/physics';
import { prefersReducedMotion } from '../lib/useLenis';

interface StackedPhysicsDeckProps {
  active: boolean;
  cards: RouteMeta[];
  ui: PortfolioContent['ui']['deck'];
  onNavigate: (route: RouteKey, originRect?: DOMRect) => void;
}

function CardArtwork({ route }: { route: RouteKey }) {
  switch (route) {
    case 'dito':
      return (
        <svg viewBox="0 0 140 100" fill="none">
          <circle cx="34" cy="18" r="5" fill="currentColor" />
          <circle cx="52" cy="18" r="5" fill="currentColor" />
          <circle cx="70" cy="18" r="5" fill="currentColor" />
          <circle cx="88" cy="18" r="5" fill="currentColor" opacity="0.35" />
          <circle cx="34" cy="36" r="5" fill="currentColor" />
          <circle cx="88" cy="36" r="5" fill="currentColor" />
          <circle cx="106" cy="36" r="5" fill="currentColor" />
          <circle cx="52" cy="52" r="5" fill="currentColor" />
          <circle cx="106" cy="52" r="5" fill="currentColor" />
          <circle cx="34" cy="68" r="5" fill="currentColor" />
          <circle cx="88" cy="68" r="5" fill="currentColor" />
          <circle cx="106" cy="68" r="5" fill="currentColor" />
          <circle cx="34" cy="84" r="5" fill="currentColor" />
          <circle cx="52" cy="84" r="5" fill="currentColor" />
          <circle cx="70" cy="84" r="5" fill="currentColor" />
          <circle cx="88" cy="84" r="5" fill="currentColor" opacity="0.35" />
        </svg>
      );
    case 'vip':
      return (
        <svg viewBox="0 0 140 100" fill="none">
          <circle cx="30" cy="80" r="4.8" fill="currentColor" />
          <circle cx="30" cy="62" r="4.8" fill="currentColor" />
          <circle cx="50" cy="80" r="4.8" fill="currentColor" />
          <circle cx="50" cy="62" r="4.8" fill="currentColor" />
          <circle cx="50" cy="44" r="4.8" fill="currentColor" />
          <circle cx="50" cy="26" r="4.8" fill="currentColor" />
          <circle cx="70" cy="80" r="4.8" fill="currentColor" />
          <circle cx="70" cy="62" r="4.8" fill="currentColor" />
          <circle cx="70" cy="44" r="4.8" fill="currentColor" />
          <circle cx="70" cy="26" r="4.8" fill="currentColor" />
          <circle cx="70" cy="10" r="4.8" fill="currentColor" />
          <circle cx="90" cy="80" r="4.8" fill="currentColor" />
          <circle cx="90" cy="62" r="4.8" fill="currentColor" />
          <circle cx="90" cy="44" r="4.8" fill="currentColor" />
          <circle cx="90" cy="26" r="4.8" fill="currentColor" />
          <circle cx="110" cy="80" r="4.8" fill="currentColor" />
          <circle cx="110" cy="62" r="4.8" fill="currentColor" />
        </svg>
      );
    case 'craft':
      return (
        <svg viewBox="0 0 140 100" fill="none">
          <circle cx="42" cy="34" r="4.8" fill="currentColor" />
          <circle cx="28" cy="50" r="4.8" fill="currentColor" />
          <circle cx="42" cy="66" r="4.8" fill="currentColor" />
          <circle cx="98" cy="34" r="4.8" fill="currentColor" />
          <circle cx="112" cy="50" r="4.8" fill="currentColor" />
          <circle cx="98" cy="66" r="4.8" fill="currentColor" />
          <circle cx="78" cy="22" r="4.8" fill="currentColor" opacity="0.45" />
          <circle cx="70" cy="50" r="5" fill="currentColor" />
          <circle cx="62" cy="78" r="4.8" fill="currentColor" opacity="0.45" />
          <path
            d="M56 76 C 66 76, 74 24, 84 24"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.6"
          />
        </svg>
      );
    case 'experience':
      return (
        <svg viewBox="0 0 140 100" fill="none">
          <line x1="28" y1="74" x2="56" y2="48" stroke="currentColor" strokeWidth="2" opacity="0.4" />
          <line x1="56" y1="48" x2="84" y2="58" stroke="currentColor" strokeWidth="2" opacity="0.4" />
          <line x1="84" y1="58" x2="112" y2="26" stroke="currentColor" strokeWidth="2" opacity="0.4" />
          <circle cx="28" cy="74" r="5.5" fill="currentColor" />
          <circle cx="56" cy="48" r="5.5" fill="currentColor" />
          <circle cx="84" cy="58" r="5.5" fill="currentColor" />
          <circle cx="112" cy="26" r="7" fill="currentColor" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 140 100" fill="none">
          <circle cx="70" cy="32" r="13" stroke="currentColor" strokeWidth="3.2" />
          <circle cx="70" cy="32" r="4.5" fill="currentColor" />
          <circle cx="46" cy="78" r="4.8" fill="currentColor" opacity="0.35" />
          <circle cx="54" cy="64" r="4.8" fill="currentColor" />
          <circle cx="70" cy="60" r="4.8" fill="currentColor" />
          <circle cx="86" cy="64" r="4.8" fill="currentColor" />
          <circle cx="94" cy="78" r="4.8" fill="currentColor" opacity="0.35" />
        </svg>
      );
  }
}

function isFineHover(): boolean {
  return (
    typeof window !== 'undefined' &&
    Boolean(window.matchMedia?.('(hover: hover) and (pointer: fine)').matches)
  );
}

export function StackedPhysicsDeck({ active, cards, ui, onNavigate }: StackedPhysicsDeckProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [spread, setSpread] = useState(false);

  const stateRef = useRef({
    isSpread: false,
    hoveredIdx: -1,
    targets: REST_POSE.map((p) => ({ tx: p.x, ty: p.y, tRot: p.rot })),
    scales: [1, 1, 1, 1, 1],
    bodies: [] as Matter.Body[],
    engine: null as Matter.Engine | null,
    dealTimers: [] as number[],
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduced = prefersReducedMotion();
    const { Engine, Bodies, Composite, Body } = Matter;

    const s = stateRef.current;
    if (!reduced) {
      s.engine = Engine.create({ gravity: { x: 0, y: 0 } });
      s.bodies = cards.map((_, i) => {
        const body = Bodies.rectangle(REST_POSE[i].x, REST_POSE[i].y, 180, 210, {
          frictionAir: 0.16,
          density: 0.002,
          collisionFilter: { mask: 0 },
        });
        Body.setAngle(body, (REST_POSE[i].rot * Math.PI) / 180);
        Composite.add(s.engine!.world, body);
        return body;
      });
    }

    let rafId = 0;
    function tick() {
      if (active) {
        if (reduced) {
          cards.forEach((_, i) => {
            const el = cardRefs.current[i];
            if (!el) return;
            const target = s.targets[i];
            const liftY = s.hoveredIdx === i ? -18 : 0;
            const sc = s.hoveredIdx === i ? 1.04 : 1;
            const rot = s.hoveredIdx === i ? 0 : target.tRot;
            el.style.transform = `translate3d(${target.tx}px, ${target.ty + liftY}px, 0) rotate(${rot}deg) scale(${sc})`;
          });
        } else if (s.engine && s.bodies.length === cards.length) {
          cards.forEach((_, i) => {
            const body = s.bodies[i];
            const target = s.targets[i];
            const targetY = target.ty + (s.hoveredIdx === i ? -22 : 0);
            const targetRotRad = ((s.hoveredIdx === i ? 0 : target.tRot) * Math.PI) / 180;
            const targetScale = s.hoveredIdx === i ? 1.05 : 1;

            const fx = (target.tx - body.position.x) * 0.0028;
            const fy = (targetY - body.position.y) * 0.0028;
            Body.applyForce(body, body.position, { x: fx, y: fy });
            const angDiff = targetRotRad - body.angle;
            Body.setAngularVelocity(body, body.angularVelocity * 0.78 + angDiff * 0.24);
            s.scales[i] += (targetScale - s.scales[i]) * 0.24;
          });

          Engine.update(s.engine, 1000 / 60);

          cards.forEach((_, i) => {
            const el = cardRefs.current[i];
            const body = s.bodies[i];
            if (!el || !body) return;
            const deg = (body.angle * 180) / Math.PI;
            el.style.transform = `translate3d(${body.position.x.toFixed(1)}px, ${body.position.y.toFixed(1)}px, 0) rotate(${deg.toFixed(2)}deg) scale(${s.scales[i].toFixed(3)})`;
          });
        }
      }
      rafId = window.requestAnimationFrame(tick);
    }

    rafId = window.requestAnimationFrame(tick);

    return () => {
      s.dealTimers.forEach((id) => window.clearTimeout(id));
      s.dealTimers = [];
      window.cancelAnimationFrame(rafId);
      if (s.engine) {
        Composite.clear(s.engine.world, false);
        Engine.clear(s.engine);
      }
      s.engine = null;
      s.bodies = [];
    };
  }, [active, cards.length]);

  // Tapping empty background on touch devices re-stacks the dealt deck
  useEffect(() => {
    if (!active || !spread || typeof window === 'undefined') return;
    const onOutsideClick = (e: MouseEvent) => {
      if (isFineHover() || !stateRef.current.isSpread) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest('.deck-card, .deck-mobile-toggle')) return;
      applySpread(false);
    };
    window.addEventListener('click', onOutsideClick);
    return () => window.removeEventListener('click', onOutsideClick);
  }, [active, spread]);

  function applySpread(nextSpread: boolean) {
    const s = stateRef.current;
    s.dealTimers.forEach((id) => window.clearTimeout(id));
    s.dealTimers = [];
    s.isSpread = nextSpread;
    setSpread(nextSpread);

    if (nextSpread) {
      const w = stageRef.current?.clientWidth || 1000;
      const isMob = typeof window !== 'undefined' && window.innerWidth < 1024;
      const spreadTargets = computeSpreadTargets(w, isMob ? 136 : 192, isMob);
      spreadTargets.forEach((target, idx) => {
        const timerId = window.setTimeout(() => {
          s.targets[idx] = target;
          const el = cardRefs.current[idx];
          if (el && s.hoveredIdx !== idx) el.style.zIndex = String(10 + idx);
          const body = s.bodies[idx];
          if (body) {
            Matter.Body.setVelocity(body, {
              x: (target.tx - body.position.x) * 0.14,
              y: -2.2 + (Math.random() - 0.5) * 2.0,
            });
          }
        }, idx * 24);
        s.dealTimers.push(timerId);
      });
    } else {
      s.hoveredIdx = -1;
      s.targets = REST_POSE.map((p) => ({ tx: p.x, ty: p.y, tRot: p.rot }));
      cards.forEach((_, idx) => {
        const el = cardRefs.current[idx];
        if (el) el.style.zIndex = String(REST_POSE[idx].z);
      });
    }
  }

  return (
    <section className="deck-wrap" aria-label={ui.sectionAriaLabel}>
      <div
        ref={stageRef}
        className="deck-stage"
        data-spread={String(spread)}
        onPointerEnter={() => {
          if (isFineHover()) {
            applySpread(true);
          }
        }}
        onPointerLeave={() => {
          if (isFineHover()) {
            applySpread(false);
          }
        }}
      >
        {cards.map((card, i) => (
          <button
            key={card.key}
            ref={(el) => {
              cardRefs.current[i] = el;
            }}
            type="button"
            className={`deck-card ${card.cardClass}`}
            style={{
              zIndex: REST_POSE[i].z,
              transform: `translate3d(${REST_POSE[i].x}px, ${REST_POSE[i].y}px, 0) rotate(${REST_POSE[i].rot}deg)`,
            }}
            onPointerEnter={() => {
              if (!isFineHover()) return;
              if (!stateRef.current.isSpread) applySpread(true);
              stateRef.current.hoveredIdx = i;
              const el = cardRefs.current[i];
              if (el) el.style.zIndex = '30';
            }}
            onPointerLeave={() => {
              if (!isFineHover()) return;
              if (stateRef.current.hoveredIdx === i) stateRef.current.hoveredIdx = -1;
              const el = cardRefs.current[i];
              if (el && stateRef.current.isSpread) el.style.zIndex = String(10 + i);
            }}
            onClick={(e) => {
              e.stopPropagation();
              if (!isFineHover() && !stateRef.current.isSpread) {
                applySpread(true);
                return;
              }
              onNavigate(card.key, e.currentTarget.getBoundingClientRect());
            }}
          >
            <h2 className="card-title">{card.label}</h2>
            <div className="card-svg-art" aria-hidden="true">
              <CardArtwork route={card.key} />
            </div>
            <div className="card-foot">↗</div>
          </button>
        ))}
      </div>

      <button
        type="button"
        className="deck-mobile-toggle"
        onClick={(e) => {
          e.stopPropagation();
          applySpread(!spread);
        }}
      >
        {spread ? ui.stackCards : ui.dealCards}
      </button>
    </section>
  );
}
