export const ISO_ROTATE_X_DEG = 56;
export const ISO_ROTATE_Z_DEG = -38;

export const LAYER_STACKED_Z = [23, 7.67, -7.67, -23] as const;
export const LAYER_EXPLODED_Z = [148, 49.33, -49.33, -148] as const;

export interface ProjectedPoint {
  x: number;
  y: number;
}

export function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

export function smoothstep(t: number): number {
  const c = clamp01(t);
  return c * c * (3 - 2 * c);
}

/**
 * Maps scroll progress [0..1] into the isometric explosion factor [0..1].
 * Holds assembled briefly on entry (0..0.10), explodes smoothly (0.10..0.78),
 * and dwells fully exploded (0.78..1.0) before unpinning.
 */
export function getExplosionFactor(progress: number): number {
  const p = clamp01(progress);
  return smoothstep((p - 0.1) / 0.68);
}

export function getLayerZ(index: number, explosion: number): number {
  const clampedIdx = Math.max(0, Math.min(LAYER_EXPLODED_Z.length - 1, index));
  const e = clamp01(explosion);
  const start = LAYER_STACKED_Z[clampedIdx];
  const end = LAYER_EXPLODED_Z[clampedIdx];
  return start + (end - start) * e;
}

/**
 * Staggered reveal progress [0..1] for each QA card (0..3).
 * Ensures all four cards reach full legibility before the pin releases.
 */
export function getCardReveal(index: number, progress: number): number {
  const p = clamp01(progress);
  const windows: readonly [number, number][] = [
    [0.14, 0.4],
    [0.26, 0.52],
    [0.38, 0.64],
    [0.5, 0.76],
  ];
  const [start, end] = windows[Math.max(0, Math.min(windows.length - 1, index))];
  return smoothstep((p - start) / (end - start));
}

/**
 * Returns the active layer index (-1 while compactly stacked, 0..3 as cards reveal).
 */
export function getActiveStageIndex(progress: number): number {
  const p = clamp01(progress);
  if (p < 0.14) return -1;
  if (p < 0.34) return 0;
  if (p < 0.52) return 1;
  if (p < 0.7) return 2;
  return 3;
}

/**
 * Orthographic isometric projection matching CSS:
 * transform: rotateX(rotateXDeg) rotateZ(rotateZDeg)
 * (Applied right-to-left: rotateZ first, then rotateX.)
 */
export function projectIsometricPoint(
  lx: number,
  ly: number,
  lz: number,
  rotateXDeg: number = ISO_ROTATE_X_DEG,
  rotateZDeg: number = ISO_ROTATE_Z_DEG,
): ProjectedPoint {
  const rz = (rotateZDeg * Math.PI) / 180;
  const rx = (rotateXDeg * Math.PI) / 180;

  const x1 = lx * Math.cos(rz) - ly * Math.sin(rz);
  const y1 = lx * Math.sin(rz) + ly * Math.cos(rz);
  const z1 = lz;

  const x2 = x1;
  const y2 = y1 * Math.cos(rx) - z1 * Math.sin(rx);

  return { x: x2, y: y2 };
}

export function getStageCaption(progress: number): string {
  const p = clamp01(progress);
  if (p < 0.12) return 'Core assembled';
  if (p < 0.76) return 'Layers separating';
  return 'System exposed';
}
