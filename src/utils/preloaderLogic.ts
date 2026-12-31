export type PreloaderPhase = 'active' | 'fading' | 'done';

export interface SkipPreloaderOptions {
  search: string;
  prefersReducedMotion: boolean;
}

export interface OverlayState {
  visible: boolean;
  opacity: number;
  pointerEvents: 'auto' | 'none';
}

export function shouldSkipPreloader(options: SkipPreloaderOptions): boolean {
  if (options.prefersReducedMotion) return true;
  if (!options.search) return false;
  const params = new URLSearchParams(options.search);
  return params.get('autostart') === '1';
}

export function hexToRgbNormalized(hex: string): [number, number, number] {
  const cleaned = hex.trim().replace(/^#/, '');
  const full =
    cleaned.length === 3
      ? cleaned
          .split('')
          .map((ch) => ch + ch)
          .join('')
      : cleaned;

  if (!/^[0-9a-fA-F]{6}$/.test(full)) {
    return [0, 0.1333, 1];
  }

  const r = parseInt(full.slice(0, 2), 16) / 255;
  const g = parseInt(full.slice(2, 4), 16) / 255;
  const b = parseInt(full.slice(4, 6), 16) / 255;
  return [r, g, b];
}

export function isSvgMarkup(input: string): boolean {
  const trimmed = input.trim();
  return trimmed.startsWith('<svg') || trimmed.startsWith('<?xml');
}

/**
 * Ensures serialized React SVG markup renders crisply as an isolated Image texture
 * (explicit XML namespace, pixel dimensions, and concrete ink color replacing currentColor).
 */
export function normalizeSvgForTexture(
  svgMarkup: string,
  size = 512,
  inkColor = '#ffffff'
): string {
  const trimmed = svgMarkup.trim();
  if (!trimmed) return '';

  let normalized = trimmed.replace(/\bcurrentColor\b/gi, inkColor);

  // Strip React class attributes that have no CSS context inside a standalone SVG image
  normalized = normalized.replace(/\sclass="[^"]*"/g, '');

  const safeSize = Math.max(64, Math.min(2048, Math.round(size)));

  normalized = normalized.replace(/<svg\b([^>]*)>/i, (_match, rawAttrs: string) => {
    let attrs = rawAttrs;
    if (!/\bxmlns=/.test(attrs)) {
      attrs += ' xmlns="http://www.w3.org/2000/svg"';
    }
    if (/\bwidth=/.test(attrs)) {
      attrs = attrs.replace(/\bwidth="[^"]*"/, `width="${safeSize}"`);
    } else {
      attrs += ` width="${safeSize}"`;
    }
    if (/\bheight=/.test(attrs)) {
      attrs = attrs.replace(/\bheight="[^"]*"/, `height="${safeSize}"`);
    } else {
      attrs += ` height="${safeSize}"`;
    }
    return `<svg${attrs}>`;
  });

  return normalized;
}

export function computeRevealProgress(
  elapsedMs: number,
  durationMs: number,
  loop: boolean
): number {
  if (durationMs <= 0) return 1;
  if (elapsedMs <= 0) return 0;
  if (loop) {
    return (elapsedMs % durationMs) / durationMs;
  }
  return Math.min(1, elapsedMs / durationMs);
}

export function computeOverlayState(phase: PreloaderPhase): OverlayState {
  if (phase === 'active') {
    return { visible: true, opacity: 1, pointerEvents: 'auto' };
  }
  if (phase === 'fading') {
    return { visible: true, opacity: 0, pointerEvents: 'none' };
  }
  return { visible: false, opacity: 0, pointerEvents: 'none' };
}
