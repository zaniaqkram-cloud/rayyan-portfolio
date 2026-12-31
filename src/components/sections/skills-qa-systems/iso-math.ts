export interface Point2D {
  x: number;
  y: number;
}

export function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.max(min, Math.min(max, value));
}

export function clamp01(value: number): number {
  return clamp(value, 0, 1);
}

/**
 * Crisp orthographic isometric projection (2:1 dimetric proportions).
 */
export function isoProject(
  x: number,
  y: number,
  z: number,
  originX: number,
  originY: number,
  unitX: number = 1,
  unitY: number = 0.56,
): Point2D {
  return {
    x: originX + (x - y) * unitX,
    y: originY + (x + y) * unitY - z,
  };
}

/**
 * Calculates pillar elevation for the 01 Terrain visual:
 * combines an idle diagonal wave with a pointer-reactive Gaussian peak.
 */
export function computeTerrainHeight(
  col: number,
  row: number,
  phase: number,
  pointerCol: number | null,
  pointerRow: number | null,
  pointerStrength: number,
  baseHeight: number = 10,
  maxBoost: number = 58,
): number {
  const wave =
    0.5 +
    0.34 * Math.sin(phase * 1.4 - col * 0.65 - row * 0.45) +
    0.16 * Math.cos(phase * 0.9 + col * 0.4 - row * 0.72);

  let peak = 0;
  if (pointerCol !== null && pointerRow !== null && pointerStrength > 0) {
    const dc = col - pointerCol;
    const dr = row - pointerRow;
    const distSq = dc * dc + dr * dr;
    peak = Math.exp(-distSq / 2.6) * pointerStrength * maxBoost;
  }

  return baseHeight + Math.max(0, wave) * 26 + peak;
}

/**
 * Computes settle factor [0 = drifted/unaligned, 1 = flush/aligned] for the 02 Settle visual.
 * Loops smoothly from drifted -> settling -> locked flush -> gentle drift.
 */
export function computeSettleFactor(phase: number, forceSettled: boolean): number {
  if (forceSettled) return 1;
  const cycle = ((phase * 0.28) % 1 + 1) % 1;
  if (cycle < 0.2) {
    const t = cycle / 0.2;
    return 1 - t * t * (3 - 2 * t);
  }
  if (cycle < 0.38) {
    return 0;
  }
  if (cycle < 0.72) {
    const t = (cycle - 0.38) / 0.34;
    return t * t * (3 - 2 * t);
  }
  return 1;
}

/**
 * Computes lift [0..1] for each card (0..7) in the 03 Riffle visual.
 * Priority: focused/hovered card peaks strongly, while idle state sweeps a staggered wave.
 */
export function computeRiffleLift(
  cardIndex: number,
  totalCards: number,
  phase: number,
  activeIndex: number | null,
): number {
  if (activeIndex !== null && activeIndex >= 0 && activeIndex < totalCards) {
    const dist = Math.abs(cardIndex - activeIndex);
    if (dist === 0) return 1;
    if (dist === 1) return 0.42;
    if (dist === 2) return 0.14;
    return 0;
  }
  const norm = totalCards > 1 ? cardIndex / (totalCards - 1) : 0;
  const wave = Math.sin(phase * 2.1 - norm * Math.PI * 2.2);
  return Math.max(0, wave) ** 1.8 * 0.78;
}

/**
 * Converts a closed polygon vertex list into a smoothly rounded SVG path
 * using quadratic corner curves clamped to adjacent edge half-lengths.
 */
export function roundedPolyPath(points: readonly Point2D[], radius: number): string {
  const n = points.length;
  if (n === 0) return '';
  if (n < 3 || radius <= 0) {
    return (
      points
        .map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`)
        .join(' ') + ' Z'
    );
  }

  const segments: string[] = [];
  for (let i = 0; i < n; i += 1) {
    const prev = points[(i - 1 + n) % n];
    const curr = points[i];
    const next = points[(i + 1) % n];

    const dx1 = prev.x - curr.x;
    const dy1 = prev.y - curr.y;
    const len1 = Math.hypot(dx1, dy1);

    const dx2 = next.x - curr.x;
    const dy2 = next.y - curr.y;
    const len2 = Math.hypot(dx2, dy2);

    const r = Math.min(radius, len1 * 0.42, len2 * 0.42);
    if (len1 < 0.001 || len2 < 0.001 || r < 0.01) {
      segments.push(`${i === 0 ? 'M' : 'L'}${curr.x.toFixed(1)},${curr.y.toFixed(1)}`);
      continue;
    }

    const pStartX = curr.x + (dx1 / len1) * r;
    const pStartY = curr.y + (dy1 / len1) * r;
    const pEndX = curr.x + (dx2 / len2) * r;
    const pEndY = curr.y + (dy2 / len2) * r;

    segments.push(
      `${i === 0 ? 'M' : 'L'}${pStartX.toFixed(1)},${pStartY.toFixed(1)} Q${curr.x.toFixed(1)},${curr.y.toFixed(1)} ${pEndX.toFixed(1)},${pEndY.toFixed(1)}`,
    );
  }

  return `${segments.join(' ')} Z`;
}

/**
 * Computes damped position for the 04 Loupe gliding over a ruled isometric sheet.
 * Coordinates stay bounded inside [-bound, bound].
 */
export function computeLoupePosition(
  phase: number,
  pointerX: number | null,
  pointerY: number | null,
  boundX: number = 46,
  boundY: number = 46,
): Point2D {
  if (pointerX !== null && pointerY !== null) {
    return {
      x: clamp(pointerX, -boundX, boundX),
      y: clamp(pointerY, -boundY, boundY),
    };
  }
  return {
    x: Math.sin(phase * 0.85) * boundX * 0.72,
    y: Math.sin(phase * 1.7) * boundY * 0.48,
  };
}

/**
 * Computes progress [0..1] for each block in the 05 Slow inspection arch loop.
 * When `slowed` is true, traversal gently slows while passing through the arch center.
 */
export function computeSlowBlockProgress(
  slotIndex: number,
  totalBlocks: number,
  phase: number,
  slowed: boolean = false,
): { progress: number; inArch: boolean } {
  const offset = totalBlocks > 0 ? slotIndex / totalBlocks : 0;
  const raw = ((phase * 0.16 + offset) % 1 + 1) % 1;
  // Subtle ease slowdown around the inspection arch (raw near 0.5)
  const archPull = slowed ? 0.085 : 0.04;
  const progress = clamp01(raw - Math.sin((raw - 0.5) * Math.PI * 2) * archPull);
  const inArch = progress >= 0.36 && progress <= 0.64;
  return { progress, inArch };
}

/**
 * Computes state and track progress for each build token in the 06 Queue conveyor visual.
 */
export function computeQueueRunner(
  slotIndex: number,
  totalJobs: number,
  phase: number,
): { progress: number; state: 'queued' | 'running' | 'passed' } {
  const offset = totalJobs > 0 ? slotIndex / totalJobs : 0;
  const progress = ((phase * 0.22 + offset) % 1 + 1) % 1;
  if (progress < 0.36) return { progress, state: 'queued' };
  if (progress <= 0.64) return { progress, state: 'running' };
  return { progress, state: 'passed' };
}

/**
 * Maps scroll progress [0..1] to the active card index (0..count-1).
 */
export function getActiveSkillIndex(progress: number, count: number): number {
  if (count <= 1) return 0;
  const p = clamp01(progress);
  return Math.min(count - 1, Math.floor(p * count));
}
