import { useEffect, useRef, useState } from 'react';
import Matter from 'matter-js';
import type Lenis from 'lenis';
import type { CaseStudyData, PortfolioContent } from '../data/portfolio';
import type { RouteKey } from '../lib/router';
import {
  PRINTER_SCROLL_STEP_PX,
  SHEET_COLLISION_CATEGORY,
  WALL_COLLISION_CATEGORY,
  computeEjectionImpulse,
  computePaperStopY,
  computeRunwaySheetCount,
  computeVirtualSheetCount,
} from '../lib/physics';
import { createVirtualPrinterLenis } from '../lib/useLenis';
import { PrinterSvg } from './PrinterSvg';

export type PrinterMode = 'scrolljack' | 'sticky-runway' | 'static';

interface PrinterCaseStudyProps {
  study: CaseStudyData;
  ui: PortfolioContent['ui']['printer'];
  active: boolean;
  mode: PrinterMode;
  modalOpen: boolean;
  onNavigate: (route: RouteKey, originRect?: DOMRect) => void;
  onOpenLightbox: (src: string, caption: string) => void;
}

interface DragState {
  idx: number;
  startX: number;
  startY: number;
  moved: boolean;
  constraint: Matter.Constraint;
}

interface SheetPhysicsMeta {
  stopY: number;
  flutterPhase: number;
  airborne: boolean;
  bounced: boolean;
  plopTimer: number | null;
}

export function PrinterCaseStudy({
  study,
  ui,
  active,
  mode,
  modalOpen,
  onNavigate,
  onOpenLightbox,
}: PrinterCaseStudyProps) {
  const studyRef = useRef(study);
  studyRef.current = study;
  const sheetCount = study.sheets.length;
  const isScrolljack = mode === 'scrolljack';
  const isRunway = mode === 'sticky-runway';
  const usePhysics = mode !== 'static';

  const [printedCount, setPrintedCount] = useState(1);
  const [printing, setPrinting] = useState(false);
  const [kicking, setKicking] = useState(false);
  const [spitting, setSpitting] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const proxyWrapperRef = useRef<HTMLDivElement | null>(null);
  const proxyContentRef = useRef<HTMLDivElement | null>(null);
  const runwayRef = useRef<HTMLDivElement | null>(null);
  const bedRef = useRef<HTMLDivElement | null>(null);
  const sheetRefs = useRef<Array<HTMLElement | null>>([]);
  const lenisRef = useRef<Lenis | null>(null);

  const physicsRef = useRef<{
    engine: Matter.Engine;
    floor: Matter.Body;
    leftWall: Matter.Body;
    rightWall: Matter.Body;
    bodies: Array<Matter.Body | null>;
    metas: Array<SheetPhysicsMeta | null>;
    drag: DragState | null;
    ejectedCount: number;
    targetCount: number;
    topZ: number;
    lastVelocity: number;
    staggerTimer: number | null;
    kickTimer: number | null;
    spitTimer: number | null;
    ledTimer: number | null;
    reprintTimers: number[];
    spawnSheetBody: (idx: number, speedScale: number) => void;
    removeSheetBody: (idx: number) => void;
    syncTargetCount: (nextTarget: number) => void;
  } | null>(null);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (modalOpen) lenis.stop();
    else lenis.start();
  }, [modalOpen]);

  useEffect(() => {
    if (!active || !usePhysics || typeof window === 'undefined') {
      setPrintedCount(study.sheets.length);
      setScrollProgress(0);
      setKicking(false);
      setSpitting(false);
      return;
    }

    window.scrollTo(0, 0);
    setPrintedCount(1);
    setScrollProgress(0);
    setKicking(false);
    setSpitting(false);

    const bedEl = bedRef.current;
    const runwayEl = runwayRef.current;
    const wrapper = proxyWrapperRef.current;
    const content = proxyContentRef.current;
    if (!bedEl) return;
    if (isScrolljack && (!wrapper || !content)) return;
    if (isRunway && !runwayEl) return;

    if (wrapper) wrapper.scrollTop = 0;

    const { Engine, Bodies, Composite, Body } = Matter;
    // Tactile paper-glide gravity with wall-only collision so sheets overlap naturally
    const engine = Engine.create({ gravity: { x: 0, y: 0.68 } });

    const getBedDims = () => ({
      w: bedEl.clientWidth || (isRunway ? 354 : 620),
      h: bedEl.clientHeight || (isRunway ? 520 : 640),
    });

    const BOTTOM_CLEARANCE = isRunway ? 92 : 88;
    const dims = getBedDims();
    const wallFilter = { category: WALL_COLLISION_CATEGORY, mask: SHEET_COLLISION_CATEGORY };

    const floor = Bodies.rectangle(
      dims.w / 2,
      dims.h - BOTTOM_CLEARANCE + 40,
      dims.w + 260,
      80,
      {
        isStatic: true,
        restitution: 0.24,
        friction: 0.55,
        collisionFilter: wallFilter,
      },
    );
    const leftWall = Bodies.rectangle(-28, dims.h / 2, 56, dims.h * 3, {
      isStatic: true,
      restitution: 0.24,
      friction: 0.4,
      collisionFilter: wallFilter,
    });
    const rightWall = Bodies.rectangle(dims.w + 28, dims.h / 2, 56, dims.h * 3, {
      isStatic: true,
      restitution: 0.24,
      friction: 0.4,
      collisionFilter: wallFilter,
    });

    Composite.add(engine.world, [floor, leftWall, rightWall]);

    const state = {
      engine,
      floor,
      leftWall,
      rightWall,
      bodies: study.sheets.map(() => null as Matter.Body | null),
      metas: study.sheets.map(() => null as SheetPhysicsMeta | null),
      drag: null as DragState | null,
      ejectedCount: 0,
      targetCount: 1,
      topZ: 20,
      lastVelocity: 0,
      staggerTimer: null as number | null,
      kickTimer: null as number | null,
      spitTimer: null as number | null,
      ledTimer: null as number | null,
      reprintTimers: [] as number[],
      spawnSheetBody: (_idx: number, _speedScale: number) => {},
      removeSheetBody: (_idx: number) => {},
      syncTargetCount: (_nextTarget: number) => {},
    };
    physicsRef.current = state;

    function triggerLed() {
      setPrinting(true);
      if (state.ledTimer) window.clearTimeout(state.ledTimer);
      state.ledTimer = window.setTimeout(() => setPrinting(false), 300);
    }

    function spawnSheetBody(idx: number, speedScale: number) {
      const el = sheetRefs.current[idx];
      if (!el || state.bodies[idx]) return;
      const { w: bedW, h: bedH } = getBedDims();
      const cardW = el.offsetWidth || 360;
      const cardH = el.offsetHeight || 240;

      const impulse = computeEjectionImpulse(idx, bedW, Math.random, speedScale);
      const minX = cardW / 2 + 12;
      const maxX = Math.max(minX, bedW - cardW / 2 - 12);
      const spawnX = Math.max(minX, Math.min(maxX, impulse.spawnX));
      const spawnY = Math.max(-48, -cardH * 0.22);

      // Sheets only collide with boundary walls so larger prints overlap like paper
      const body = Bodies.rectangle(spawnX, spawnY, cardW, cardH, {
        restitution: 0.24,
        friction: 0.55,
        frictionAir: 0.044,
        density: 0.0018,
        chamfer: { radius: 6 },
        collisionFilter: {
          category: SHEET_COLLISION_CATEGORY,
          mask: WALL_COLLISION_CATEGORY,
        },
      });

      Body.setVelocity(body, { x: impulse.vx, y: impulse.vy });
      Body.setAngularVelocity(body, impulse.angularVelocity);

      state.topZ += 1;
      state.bodies[idx] = body;
      state.metas[idx] = {
        stopY: computePaperStopY(idx, study.sheets.length, bedH, cardH, BOTTOM_CLEARANCE),
        flutterPhase: impulse.flutterPhase,
        airborne: true,
        bounced: false,
        plopTimer: null,
      };
      Composite.add(engine.world, body);

      el.style.zIndex = String(state.topZ);
      el.setAttribute('data-airborne', 'true');
      el.removeAttribute('data-plop');
      el.style.transform = `translate3d(${(spawnX - cardW / 2).toFixed(1)}px, ${(spawnY - cardH / 2).toFixed(1)}px, 0) rotate(0rad)`;
      triggerLed();
    }

    function removeSheetBody(idx: number) {
      const body = state.bodies[idx];
      if (!body) return;
      const meta = state.metas[idx];
      if (meta?.plopTimer) window.clearTimeout(meta.plopTimer);
      if (state.drag?.idx === idx) {
        Composite.remove(engine.world, state.drag.constraint);
        state.drag = null;
      }
      Composite.remove(engine.world, body);
      state.bodies[idx] = null;
      state.metas[idx] = null;
      const el = sheetRefs.current[idx];
      if (el) {
        el.removeAttribute('data-airborne');
        el.removeAttribute('data-plop');
        el.style.transform = 'translate3d(-9999px, -9999px, 0)';
      }
    }

    function advanceQueue() {
      state.staggerTimer = null;
      if (state.ejectedCount >= state.targetCount) return;

      const idx = state.ejectedCount;
      // 55ms anticipation roller press followed by subtle 100ms recoil stretch on release
      setSpitting(false);
      setKicking(true);
      state.kickTimer = window.setTimeout(() => {
        state.kickTimer = null;
        setKicking(false);
        if (state.ejectedCount >= state.targetCount) return;

        setSpitting(true);
        if (state.spitTimer) window.clearTimeout(state.spitTimer);
        state.spitTimer = window.setTimeout(() => {
          state.spitTimer = null;
          setSpitting(false);
        }, 100);

        state.ejectedCount += 1;
        setPrintedCount(state.ejectedCount);
        const speedScale = Math.min(1.45, 0.94 + Math.abs(state.lastVelocity) * 0.013);
        spawnSheetBody(idx, speedScale);

        if (state.ejectedCount < state.targetCount) {
          state.staggerTimer = window.setTimeout(advanceQueue, 95);
        }
      }, 55);
    }

    function syncTargetCount(nextTarget: number) {
      state.targetCount = nextTarget;
      if (nextTarget > state.ejectedCount) {
        if (!state.staggerTimer && !state.kickTimer) {
          advanceQueue();
        }
      } else if (nextTarget < state.ejectedCount) {
        if (state.staggerTimer) {
          window.clearTimeout(state.staggerTimer);
          state.staggerTimer = null;
        }
        if (state.kickTimer) {
          window.clearTimeout(state.kickTimer);
          state.kickTimer = null;
          setKicking(false);
        }
        if (state.spitTimer) {
          window.clearTimeout(state.spitTimer);
          state.spitTimer = null;
          setSpitting(false);
        }
        while (state.ejectedCount > nextTarget && state.ejectedCount > 1) {
          state.ejectedCount -= 1;
          removeSheetBody(state.ejectedCount);
        }
        setPrintedCount(state.ejectedCount);
      }
    }

    state.spawnSheetBody = spawnSheetBody;
    state.removeSheetBody = removeSheetBody;
    state.syncTargetCount = syncTargetCount;

    // Eject Sheet 0 briskly on mount
    const initTimer = window.setTimeout(() => {
      syncTargetCount(1);
    }, 30);

    let cleanupDriver = () => {};

    if (isScrolljack && wrapper && content) {
      const virtualLenis = createVirtualPrinterLenis({
        wrapper,
        content,
        onScroll: ({ animatedScroll, velocity, progress }) => {
          state.lastVelocity = velocity;
          setScrollProgress(progress);
          const desired = computeVirtualSheetCount(
            animatedScroll,
            study.sheets.length,
            PRINTER_SCROLL_STEP_PX,
          );
          syncTargetCount(desired);
        },
        shouldPrevent: (node) => {
          const scrollable = node.closest('[data-lenis-prevent]') as HTMLElement | null;
          if (!scrollable) return false;
          return scrollable.scrollHeight > scrollable.clientHeight + 2;
        },
      });
      lenisRef.current = virtualLenis.lenis;

      function onKeyDown(e: KeyboardEvent) {
        if (modalOpen) return;
        const target = e.target as HTMLElement | null;
        if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

        if (e.key === 'ArrowDown' || e.key === 'PageDown' || (e.key === ' ' && !e.shiftKey)) {
          if (target?.tagName === 'BUTTON' || target?.tagName === 'A') {
            if (e.key === ' ') return;
          }
          e.preventDefault();
          const nextIdx = Math.min(study.sheets.length - 1, state.targetCount);
          virtualLenis.lenis.scrollTo(nextIdx * PRINTER_SCROLL_STEP_PX);
        } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
          e.preventDefault();
          const prevIdx = Math.max(0, state.targetCount - 2);
          virtualLenis.lenis.scrollTo(prevIdx * PRINTER_SCROLL_STEP_PX);
        }
      }
      window.addEventListener('keydown', onKeyDown);

      cleanupDriver = () => {
        window.removeEventListener('keydown', onKeyDown);
        virtualLenis.destroy();
        lenisRef.current = null;
      };
    } else if (isRunway && runwayEl) {
      let lastScrolled = 0;
      const onRunwayScroll = () => {
        const rect = runwayEl.getBoundingClientRect();
        const stickyH = Math.max(320, window.innerHeight - 64);
        const scrollable = Math.max(1, runwayEl.offsetHeight - stickyH);
        const scrolled = Math.max(0, 64 - rect.top);
        const progress = Math.max(0, Math.min(1, scrolled / scrollable));
        state.lastVelocity = Math.abs(scrolled - lastScrolled);
        lastScrolled = scrolled;
        setScrollProgress(progress);
        const desired = computeRunwaySheetCount(progress, study.sheets.length);
        // Keep spilled sheets on the desk when scrolling back up from details
        if (desired > state.targetCount) {
          syncTargetCount(desired);
        }
      };

      onRunwayScroll();
      window.addEventListener('scroll', onRunwayScroll, { passive: true });
      window.addEventListener('resize', onRunwayScroll);

      cleanupDriver = () => {
        window.removeEventListener('scroll', onRunwayScroll);
        window.removeEventListener('resize', onRunwayScroll);
      };
    }

    const ro = new ResizeObserver(() => {
      const { w, h } = getBedDims();
      Body.setPosition(floor, { x: w / 2, y: h - BOTTOM_CLEARANCE + 40 });
      Body.setPosition(leftWall, { x: -28, y: h / 2 });
      Body.setPosition(rightWall, { x: w + 28, y: h / 2 });
    });
    ro.observe(bedEl);

    function onPointerMove(e: PointerEvent) {
      const drag = state.drag;
      if (!drag) return;
      const rect = bedEl!.getBoundingClientRect();
      const x = Math.max(16, Math.min(rect.width - 16, e.clientX - rect.left));
      const y = Math.max(16, Math.min(rect.height - BOTTOM_CLEARANCE, e.clientY - rect.top));
      drag.constraint.pointA = { x, y };
      if (Math.hypot(e.clientX - drag.startX, e.clientY - drag.startY) > 6) {
        drag.moved = true;
      }
    }

    function finishDrag() {
      const drag = state.drag;
      if (!drag) return;
      Composite.remove(engine.world, drag.constraint);
      const sheet = studyRef.current.sheets[drag.idx];
      const body = state.bodies[drag.idx];
      const meta = state.metas[drag.idx];
      const el = sheetRefs.current[drag.idx];
      const wasClick = !drag.moved;

      if (body && meta && el) {
        const { h: bedH } = getBedDims();
        const halfH = (el.offsetHeight || 220) / 2;
        const maxCenter = Math.max(halfH + 18, bedH - BOTTOM_CLEARANCE - halfH * 0.5);
        meta.stopY = Math.max(halfH + 18, Math.min(maxCenter, body.position.y + body.velocity.y * 4));
        meta.bounced = false;
        meta.airborne = Math.hypot(body.velocity.x, body.velocity.y) > 0.4;
        el.setAttribute('data-airborne', String(meta.airborne));
      }
      state.drag = null;

      if (wasClick && sheet) {
        if (sheet.kind === 'shot' && sheet.src) {
          onOpenLightbox(sheet.src, sheet.title);
        } else if (sheet.kind === 'ticket' && sheet.nextRoute) {
          onNavigate(sheet.nextRoute, el?.getBoundingClientRect());
        }
      }
    }

    if (isScrolljack) {
      window.addEventListener('pointermove', onPointerMove);
      window.addEventListener('pointerup', finishDrag);
      window.addEventListener('pointercancel', finishDrag);
    }

    const startTs = performance.now();
    let lastTs = startTs;
    let rafId = 0;

    function tick(now: number) {
      const dt = Math.min(20, Math.max(8, now - lastTs));
      const elapsedSec = (now - startTs) * 0.001;
      lastTs = now;
      const { w: bedW, h: bedH } = getBedDims();

      for (let i = 0; i < study.sheets.length; i += 1) {
        const body = state.bodies[i];
        const meta = state.metas[i];
        const el = sheetRefs.current[i];
        if (!body || !meta || !el) continue;

        const isDragged = state.drag?.idx === i;
        if (!isDragged) {
          if (body.position.y < meta.stopY) {
            // Subtle aerodynamic flutter while airborne
            Body.applyForce(body, body.position, {
              x: Math.sin(elapsedSec * 4.5 + meta.flutterPhase) * 0.00044,
              y: 0,
            });
          } else if (!meta.bounced) {
            // First landing contact: restrained micro-settle & volume-preserving squash-pop
            meta.bounced = true;
            Body.setVelocity(body, {
              x: body.velocity.x * 0.78,
              y: -Math.min(0.9, Math.max(0.35, Math.abs(body.velocity.y) * 0.12)),
            });
            el.setAttribute('data-plop', 'true');
            if (meta.plopTimer) window.clearTimeout(meta.plopTimer);
            meta.plopTimer = window.setTimeout(() => {
              el.setAttribute('data-plop', 'false');
            }, 180);
          } else {
            // Settled: counteract gravity & brake smoothly, grounding shadow 40ms after landing
            Body.applyForce(body, body.position, {
              x: 0,
              y: -body.mass * engine.gravity.y * engine.gravity.scale,
            });
            Body.setVelocity(body, {
              x: body.velocity.x * 0.82,
              y: body.velocity.y * 0.74,
            });
            Body.setAngularVelocity(body, body.angularVelocity * 0.78);
            if (meta.airborne && Math.hypot(body.velocity.x, body.velocity.y) < 0.2) {
              meta.airborne = false;
              if (meta.plopTimer) window.clearTimeout(meta.plopTimer);
              meta.plopTimer = window.setTimeout(() => {
                el.setAttribute('data-airborne', 'false');
              }, 40);
            }
          }
        }

        // Upright tilt restoration (~±22deg refined scatter)
        if (Math.abs(body.angle) > 0.38) {
          Body.setAngularVelocity(body, body.angularVelocity * 0.74 - Math.sign(body.angle) * 0.038);
        } else {
          Body.setAngularVelocity(body, body.angularVelocity * 0.93);
        }

        // Desk boundary containment
        const halfW = (el.offsetWidth || 340) / 2;
        const halfH = (el.offsetHeight || 220) / 2;
        if (body.position.x < halfW - 14) {
          Body.setPosition(body, { x: halfW - 14, y: body.position.y });
          Body.setVelocity(body, { x: Math.abs(body.velocity.x) * 0.45, y: body.velocity.y });
        } else if (body.position.x > bedW - halfW + 14) {
          Body.setPosition(body, { x: bedW - halfW + 14, y: body.position.y });
          Body.setVelocity(body, { x: -Math.abs(body.velocity.x) * 0.45, y: body.velocity.y });
        }
        const maxCenterY = bedH - BOTTOM_CLEARANCE - halfH * 0.5;
        if (body.position.y > maxCenterY) {
          Body.setPosition(body, { x: body.position.x, y: maxCenterY });
          Body.setVelocity(body, { x: body.velocity.x * 0.84, y: 0 });
        }

        const tx = body.position.x - el.offsetWidth / 2;
        const ty = body.position.y - el.offsetHeight / 2;
        el.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotate(${body.angle.toFixed(4)}rad)`;
      }

      Engine.update(engine, dt);
      rafId = window.requestAnimationFrame(tick);
    }

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.clearTimeout(initTimer);
      if (state.staggerTimer) window.clearTimeout(state.staggerTimer);
      if (state.kickTimer) window.clearTimeout(state.kickTimer);
      if (state.spitTimer) window.clearTimeout(state.spitTimer);
      if (state.ledTimer) window.clearTimeout(state.ledTimer);
      state.metas.forEach((m) => {
        if (m?.plopTimer) window.clearTimeout(m.plopTimer);
      });
      state.reprintTimers.forEach((id) => window.clearTimeout(id));
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      if (isScrolljack) {
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerup', finishDrag);
        window.removeEventListener('pointercancel', finishDrag);
      }
      cleanupDriver();
      Composite.clear(engine.world, false);
      Engine.clear(engine);
      physicsRef.current = null;
    };
  }, [active, mode, isScrolljack, isRunway, usePhysics, study.key, sheetCount]);

  function startCardDrag(e: React.PointerEvent<HTMLElement>, idx: number) {
    if (!isScrolljack) return;
    const phys = physicsRef.current;
    const bedEl = bedRef.current;
    if (!phys || !bedEl) return;
    const body = phys.bodies[idx];
    const meta = phys.metas[idx];
    if (!body || !meta) return;

    e.preventDefault();
    const rect = bedEl.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const constraint = Matter.Constraint.create({
      pointA: { x, y },
      bodyB: body,
      pointB: { x: x - body.position.x, y: y - body.position.y },
      stiffness: 0.28,
      damping: 0.16,
      length: 0,
    });
    Matter.Composite.add(phys.engine.world, constraint);

    // Pulling a sheet brings it to the top of the paper pile
    phys.topZ += 1;
    meta.airborne = true;
    const el = sheetRefs.current[idx];
    if (el) {
      el.style.zIndex = String(phys.topZ);
      el.setAttribute('data-airborne', 'true');
    }

    phys.drag = {
      idx,
      startX: e.clientX,
      startY: e.clientY,
      moved: false,
      constraint,
    };
  }

  function handleNextSheet() {
    if (!usePhysics) return;
    const phys = physicsRef.current;
    if (!phys) return;

    if (isScrolljack) {
      const lenis = lenisRef.current;
      if (!lenis) return;
      if (phys.targetCount < study.sheets.length) {
        lenis.scrollTo(phys.targetCount * PRINTER_SCROLL_STEP_PX);
      } else {
        phys.bodies.forEach((body, idx) => {
          const meta = phys.metas[idx];
          const el = sheetRefs.current[idx];
          if (!body || !meta || !el) return;
          meta.bounced = false;
          meta.airborne = true;
          el.setAttribute('data-airborne', 'true');
          Matter.Body.setVelocity(body, {
            x: (idx % 2 === 0 ? -1 : 1) * 2.2,
            y: -4.8,
          });
        });
      }
      return;
    }

    if (isRunway) {
      const runwayEl = runwayRef.current;
      if (phys.targetCount < study.sheets.length && runwayEl) {
        const nextCount = phys.targetCount + 1;
        const stickyH = Math.max(320, window.innerHeight - 64);
        const scrollable = Math.max(1, runwayEl.offsetHeight - stickyH);
        const runwayTopDoc = runwayEl.getBoundingClientRect().top + window.scrollY - 64;
        const targetProgress = (nextCount - 1) / Math.max(1, study.sheets.length - 1);
        window.scrollTo({
          top: Math.max(0, runwayTopDoc + targetProgress * scrollable),
          behavior: 'smooth',
        });
      } else {
        phys.bodies.forEach((body, idx) => {
          const meta = phys.metas[idx];
          const el = sheetRefs.current[idx];
          if (!body || !meta || !el) return;
          meta.bounced = false;
          meta.airborne = true;
          el.setAttribute('data-airborne', 'true');
          Matter.Body.setVelocity(body, {
            x: (idx % 2 === 0 ? -1 : 1) * 2.0,
            y: -4.2,
          });
        });
      }
    }
  }

  function handleReprint() {
    if (!usePhysics) return;
    const phys = physicsRef.current;
    if (!phys) return;

    phys.reprintTimers.forEach((id) => window.clearTimeout(id));
    phys.reprintTimers = [];

    if (isScrolljack) {
      const lenis = lenisRef.current;
      if (!lenis) return;
      lenis.scrollTo(0, { immediate: true });
      for (let idx = 1; idx < study.sheets.length; idx += 1) {
        const id = window.setTimeout(() => {
          lenis.scrollTo(idx * PRINTER_SCROLL_STEP_PX);
        }, idx * 170);
        phys.reprintTimers.push(id);
      }
      return;
    }

    if (isRunway) {
      if (phys.staggerTimer) {
        window.clearTimeout(phys.staggerTimer);
        phys.staggerTimer = null;
      }
      if (phys.kickTimer) {
        window.clearTimeout(phys.kickTimer);
        phys.kickTimer = null;
        setKicking(false);
      }
      if (phys.spitTimer) {
        window.clearTimeout(phys.spitTimer);
        phys.spitTimer = null;
        setSpitting(false);
      }
      for (let i = 0; i < study.sheets.length; i += 1) {
        phys.removeSheetBody(i);
      }
      phys.ejectedCount = 0;
      phys.targetCount = 0;
      setPrintedCount(0);
      setScrollProgress(0);
      for (let idx = 0; idx < study.sheets.length; idx += 1) {
        const id = window.setTimeout(() => {
          phys.syncTargetCount(idx + 1);
          setScrollProgress((idx + 1) / study.sheets.length);
        }, idx * 170);
        phys.reprintTimers.push(id);
      }
    }
  }

  const pastMid = printedCount >= 3;
  const narrative = pastMid ? study.narrativeSecondary : study.narrativePrimary;

  return (
    <>
      {isScrolljack && (
        <div ref={proxyWrapperRef} className="virtual-scroll-proxy" aria-hidden="true">
          <div
            ref={proxyContentRef}
            style={{ height: `${100 + (study.sheets.length - 1) * PRINTER_SCROLL_STEP_PX}px` }}
          />
        </div>
      )}

      <section
        className={`case-page${isScrolljack ? ' case-page--scrolljack' : ''}`}
        aria-label={`${study.title} ${ui.caseStudyAriaSuffix}`}
      >
        <div
          ref={runwayRef}
          className={`printer-col${isRunway ? ' printer-col--runway' : ''}`}
          data-printer={study.key}
        >
          <div className={isRunway ? 'printer-sticky-frame' : 'printer-frame'}>
            <div
              className="printer-unit"
              data-printing={String(printing)}
              data-kick={String(kicking)}
              data-spit={String(spitting)}
            >
              <div className="printer-controls">
                <div className="printer-progress-group">
                  <span className="muted-label tabular">
                    {printedCount} / {study.sheets.length}
                  </span>
                  {usePhysics && (
                    <div className="printer-progress-track" aria-hidden="true">
                      <div
                        className="printer-progress-fill"
                        style={{
                          transform: `scaleX(${Math.max(0.25, Math.min(1, scrollProgress || printedCount / study.sheets.length))})`,
                        }}
                      />
                    </div>
                  )}
                </div>
                {usePhysics && (
                  <div className="printer-controls-actions">
                    <button type="button" className="printer-link" onClick={handleNextSheet}>
                      {ui.nextSheet}
                    </button>
                    <button type="button" className="printer-link" onClick={handleReprint}>
                      {ui.reprint}
                    </button>
                  </div>
                )}
              </div>
              <PrinterSvg printerId={study.key} />
            </div>

            {usePhysics ? (
              <div
                ref={bedRef}
                className="print-bed--physics"
                data-touch-scroll={isRunway ? 'true' : 'false'}
                aria-label={ui.printedCardsAria}
              >
                {study.sheets.map((sheet, idx) => {
                  const isVisible = idx < printedCount;
                  if (sheet.kind === 'ticket') {
                    return (
                      <button
                        key={sheet.id}
                        ref={(el) => {
                          sheetRefs.current[idx] = el;
                        }}
                        type="button"
                        data-sheet-idx={idx}
                        data-printed={String(isVisible)}
                        className="physics-sheet-ticket"
                        style={{
                          visibility: isVisible ? 'visible' : 'hidden',
                          pointerEvents: isVisible ? 'auto' : 'none',
                          zIndex: 15 + idx,
                          transform: 'translate3d(-9999px, -9999px, 0)',
                        }}
                        onPointerDown={isScrolljack ? (e) => startCardDrag(e, idx) : undefined}
                        onClick={
                          isRunway
                            ? (e) =>
                                sheet.nextRoute &&
                                onNavigate(sheet.nextRoute, e.currentTarget.getBoundingClientRect())
                            : undefined
                        }
                      >
                        <span
                          className="physics-sheet-ticket-inner"
                          style={{
                            background: sheet.ticketBg ?? 'var(--card-vip)',
                            color: '#FFFFFF',
                          }}
                        >
                          <span style={{ fontSize: '0.82rem', opacity: 0.88 }}>{sheet.title}</span>
                          <span
                            style={{
                              fontSize: '1.85rem',
                              fontWeight: 600,
                              lineHeight: 0.95,
                              letterSpacing: '-0.03em',
                            }}
                          >
                            {sheet.nextTitle}
                          </span>
                          <span style={{ fontSize: '0.9rem' }}>{ui.openTicket}</span>
                        </span>
                      </button>
                    );
                  }

                  return (
                    <article
                      key={sheet.id}
                      ref={(el) => {
                        sheetRefs.current[idx] = el;
                      }}
                      data-sheet-idx={idx}
                      data-printed={String(isVisible)}
                      className={`physics-sheet${sheet.narrow ? ' physics-sheet--narrow' : ''}`}
                      style={{
                        visibility: isVisible ? 'visible' : 'hidden',
                        pointerEvents: isVisible ? 'auto' : 'none',
                        zIndex: 15 + idx,
                        transform: 'translate3d(-9999px, -9999px, 0)',
                      }}
                      onPointerDown={isScrolljack ? (e) => startCardDrag(e, idx) : undefined}
                      onClick={
                        isRunway && sheet.src
                          ? () => onOpenLightbox(sheet.src!, sheet.title)
                          : undefined
                      }
                    >
                      <div className="physics-sheet-inner">
                        <img src={sheet.src} alt={sheet.alt ?? sheet.title} draggable={false} />
                        <div className="print-meta">
                          <span>{sheet.title}</span>
                          <button
                            type="button"
                            className="enlarge-cue"
                            onPointerDown={(e) => e.stopPropagation()}
                            onClick={(e) => {
                              e.stopPropagation();
                              if (sheet.src) onOpenLightbox(sheet.src, sheet.title);
                            }}
                          >
                            {ui.enlarge}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="print-bed">
                {study.sheets.map((sheet, idx) => {
                  if (sheet.kind === 'ticket') {
                    return (
                      <button
                        key={sheet.id}
                        type="button"
                        data-sheet-idx={idx}
                        data-printed="true"
                        className="next-ticket"
                        style={{
                          background: sheet.ticketBg ?? 'var(--card-vip)',
                          color: '#FFFFFF',
                          transform: `translate3d(${sheet.restX}px, 0, 0) rotate(${sheet.restRot}deg)`,
                        }}
                        onClick={(e) =>
                          sheet.nextRoute &&
                          onNavigate(sheet.nextRoute, e.currentTarget.getBoundingClientRect())
                        }
                      >
                        <span style={{ fontSize: '0.82rem', opacity: 0.88 }}>{sheet.title}</span>
                        <span
                          style={{
                            fontSize: '2rem',
                            fontWeight: 600,
                            lineHeight: 0.95,
                            letterSpacing: '-0.03em',
                          }}
                        >
                          {sheet.nextTitle}
                        </span>
                        <span style={{ fontSize: '0.9rem' }}>{ui.openTicket}</span>
                      </button>
                    );
                  }

                  return (
                    <article
                      key={sheet.id}
                      data-sheet-idx={idx}
                      data-printed="true"
                      className={`print-sheet${sheet.narrow ? ' print-sheet--narrow' : ''}`}
                      style={{
                        transform: `rotate(${sheet.restRot}deg)`,
                      }}
                    >
                      <button
                        type="button"
                        className="print-img-btn"
                        onClick={() => sheet.src && onOpenLightbox(sheet.src, sheet.title)}
                      >
                        <img src={sheet.src} alt={sheet.alt ?? sheet.title} />
                      </button>
                      <div className="print-meta">
                        <span>{sheet.title}</span>
                        <button
                          type="button"
                          className="enlarge-cue"
                          onClick={() => sheet.src && onOpenLightbox(sheet.src, sheet.title)}
                        >
                          {ui.enlarge}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        <div className="case-right-sticky" data-lenis-prevent>
          <div>
            <div className="kv-table">
              {study.rows.map((row) => (
                <div key={row.label} className="kv-row">
                  <span className="muted-label">{row.label}</span>
                  <span className={`kv-v${row.tabular ? ' tabular' : ''}`}>{row.value}</span>
                </div>
              ))}
            </div>

            <div className="narrative-box">
              <p className="narrative-p">{narrative}</p>

              <div className="swatch-row">
                {study.swatches.map((swatch) => (
                  <span key={swatch.name} className="swatch-item">
                    <span className="swatch-dot" style={{ background: swatch.hex }} />
                    {swatch.name}
                  </span>
                ))}
              </div>

              <div className="quote-note">
                {study.note}
                {study.noteCode && <code>{study.noteCode}</code>}
                {study.noteSuffix}
              </div>

              <div style={{ display: 'flex', gap: '18px', flexWrap: 'wrap', marginTop: '10px' }}>
                <a className="rule-link" href={study.repoUrl} target="_blank" rel="noreferrer">
                  {ui.viewGithubRepo}
                </a>
                {study.liveUrl && (
                  <a className="rule-link" href={study.liveUrl} target="_blank" rel="noreferrer">
                    {study.liveLabel ?? ui.openLiveFallback} ↗
                  </a>
                )}
              </div>
            </div>
          </div>

          <h1 className="case-giant-h1">
            {study.title}
            {study.titleSub && (
              <>
                {' '}
                <span className="title-setup">{study.titleSub}</span>
              </>
            )}
          </h1>
        </div>
      </section>
    </>
  );
}
