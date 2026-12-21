export interface CardPose {
  tx: number;
  ty: number;
  tRot: number;
}

export const REST_POSE: Array<{ x: number; y: number; rot: number; z: number }> = [
  { x: -5, y: 4, rot: -3.2, z: 5 },
  { x: 5, y: -2, rot: 2.6, z: 4 },
  { x: -3, y: 3, rot: -1.6, z: 3 },
  { x: 5, y: -3, rot: 3.0, z: 2 },
  { x: 0, y: 0, rot: -0.4, z: 1 },
];

export function computeSpreadTargets(
  stageWidth: number,
  cardWidth: number,
  isMobile: boolean,
  rng: () => number = Math.random,
): CardPose[] {
  if (isMobile) {
    // Staggered 2-row scatter (3 top / 2 bottom) so every card title stays readable on mobile
    const safeW = stageWidth > 0 ? stageWidth : 358;
    const maxX = Math.max(58, (safeW - cardWidth - 12) / 2);

    return [0, 1, 2, 3, 4].map((slotIdx) => {
      const isTop = slotIdx < 3;
      const col = isTop ? slotIdx - 1 : slotIdx === 3 ? -1 : 1;
      const baseX = isTop ? col * Math.min(108, maxX) : col * Math.min(76, maxX * 0.76);
      const baseY = isTop ? -80 : 80;
      const rotBias = isTop ? col * 4.5 : col * -3.5;
      const jx = (rng() - 0.5) * 12;
      const jy = (rng() - 0.5) * 10;
      const jRot = (rng() - 0.5) * 9 + rotBias;
      return {
        tx: Math.max(-maxX, Math.min(maxX, baseX + jx)),
        ty: baseY + jy,
        tRot: jRot,
      };
    });
  }

  const safeW = stageWidth > 0 ? stageWidth : 1000;
  const maxOffset = Math.max(66, (safeW - cardWidth - 24) / 2);
  const step = Math.min(196, maxOffset / 2);

  return [0, 1, 2, 3, 4].map((slotIdx) => {
    const base = slotIdx - 2;
    const jx = (rng() - 0.5) * 32;
    const jy = (rng() - 0.5) * 30;
    const jRot = (rng() - 0.5) * 16 + base * 2.4;
    return {
      tx: Math.max(-maxOffset, Math.min(maxOffset, base * step + jx)),
      ty: jy,
      tRot: jRot,
    };
  });
}

export const WALL_COLLISION_CATEGORY = 0x0001;
export const SHEET_COLLISION_CATEGORY = 0x0002;

export interface EjectionImpulse {
  spawnX: number;
  vx: number;
  vy: number;
  angularVelocity: number;
  flutterPhase: number;
}

export function computeEjectionImpulse(
  sheetIndex: number,
  bedWidth: number,
  rng: () => number = Math.random,
  velocityScale = 1,
): EjectionImpulse {
  const safeBed = Math.max(260, bedWidth);
  const centerX = safeBed * 0.5;
  const sideBias = sheetIndex % 2 === 0 ? -1 : 1;
  const clampedScale = Math.max(0.75, Math.min(1.5, velocityScale));
  const offsetBase = Math.min(36, safeBed * 0.08);
  const offsetSpan = Math.min(34, safeBed * 0.08);

  return {
    spawnX: centerX + sideBias * (offsetBase + rng() * offsetSpan),
    vx: sideBias * (1.6 + rng() * 1.4) * clampedScale,
    vy: (4.8 + rng() * 1.6) * clampedScale,
    angularVelocity: sideBias * (0.024 + rng() * 0.022),
    flutterPhase: rng() * Math.PI * 2,
  };
}

export function computePaperStopY(
  sheetIndex: number,
  totalSheets: number,
  bedHeight: number,
  cardHeight: number,
  bottomClearance = 88,
): number {
  const minCenterY = cardHeight * 0.55 + 24;
  const maxCenterY = Math.max(minCenterY + 12, bedHeight - bottomClearance - cardHeight * 0.5);
  if (totalSheets <= 1) return (minCenterY + maxCenterY) * 0.5;

  // Stagger resting landing zones down-then-mid so sheets overlap naturally like stacked photo paper
  const ratios = [0.68, 0.38, 0.78, 0.28];
  const frac = ratios[sheetIndex % ratios.length] ?? sheetIndex / Math.max(1, totalSheets - 1);
  return minCenterY + (maxCenterY - minCenterY) * frac;
}

export const PRINTER_SCROLL_STEP_PX = 360;

export function computeVirtualSheetCount(
  animatedScroll: number,
  totalSheets: number,
  stepPx: number = PRINTER_SCROLL_STEP_PX,
): number {
  if (totalSheets <= 1) return totalSheets;
  const safeStep = Math.max(1, stepPx);
  const raw = Math.floor((Math.max(0, animatedScroll) + safeStep * 0.45) / safeStep) + 1;
  return Math.min(totalSheets, Math.max(1, raw));
}

export function computeRunwaySheetCount(progress: number, totalSheets: number): number {
  if (totalSheets <= 1) return totalSheets;
  const p = Math.max(0, Math.min(1, progress));
  return Math.min(totalSheets, Math.max(1, Math.floor(p * (totalSheets - 1) + 0.35) + 1));
}
