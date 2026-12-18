import { useEffect, useRef, useState } from 'react';

export type UnionParticleColor = '#0022ff' | '#111111';

export interface UnionParticleLogoProps {
  /** Particle fill color. Defaults to #0022ff; #111111 is also supported. */
  color?: UnionParticleColor;
  /** Relative particle column density multiplier (0.25–3). Defaults to 1. */
  density?: number;
  /** Relative particle dot radius multiplier (0.1–4). Defaults to 1. */
  particleSize?: number;
  /** Cursor repulsion radius in CSS pixels (8–600). Defaults to 128. */
  dispersion?: number;
  /** Public path to Union.svg for alpha-mask sampling and reduced-motion fallback. */
  svgUrl?: string;
  /** Optional accessible label for the interactive canvas. */
  ariaLabel?: string;
  /** Optional classes applied to the scoped container element. */
  className?: string;
}

const DEFAULT_SVG_URL = '/Union.svg';

// Exact copy of Union.svg used only if pixel reads from svgUrl fail (e.g. offline/file://).
const FALLBACK_SVG_DATA_URI =
  'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzQ5NSIgaGVpZ2h0PSIzNjk0IiB2aWV3Qm94PSIwIDAgMzQ5NSAzNjk0IiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8cGF0aCBkPSJNOTkzLjE1NSAzNjg2Ljg0TDk5NC4zNzQgMzY4OC4wNkw5ODguNTI1IDM2OTMuOTdIMFYyNzQ1LjY0TDk5My4xNTUgMzY4Ni44NFpNMjk4Ni4wNiAyMzc3Ljg3QzMyNjYuNiAyMzc3Ljg3IDM0OTQuMDMgMjYwNS4yOSAzNDk0LjAzIDI4ODUuODNWMzY5My45N0gyMTgzLjE4VjIzNzcuODdIMjk4Ni4wNlpNMjkwNS4yNCAwQzMxNTguMjYgMC4wMDAxMTY1MTMgMzM3OC42OSAxMzkuNTUxIDM0OTMuNzUgMzQ1Ljg3OUw4NjMuOTE5IDMwMDUuMDhMMjE5Ljg1OSAyMzk0LjcxTDEwMDIuODQgMTYwMi4zNEMxMDEzLjIxIDE1OTQuNTggMTAyMi4zOCAxNTg1LjMxIDEwMzAgMTU3NC44NUMxMDQ1LjU4IDE1NTMuNSAxMDU0Ljc3IDE1MjcuMTkgMTA1NC43NyAxNDk4Ljc0QzEwNTQuNzcgMTQzMi42NiAxMDA1LjE5IDEzNzguMTYgOTQxLjIwMSAxMzcwLjQxQzkzNi4wNDkgMTM2OS43OSA5MzAuODE0IDEzNjkuNDcgOTI1LjQ5OCAxMzcwLjQ3QzkyMC4xODMgMTM2OS40NyA5MTQuOTM1IDEzNjkuNzkgOTA5Ljc4MiAxMzcwLjQxSDAuNjI1VjBIMjkwNS4yNFoiIGZpbGw9IiMwMDIyRkYiLz4KPC9zdmc+Cg==';

const SVG_ASPECT = 3495 / 3694;
const ALLOWED_COLORS: readonly UnionParticleColor[] = ['#0022ff', '#111111'];

const SAMPLE_EDGE = 1200; // longest edge of the offscreen sampling canvas
const BASE_COLUMNS = 82; // particle columns across the mark at density 1
const BASE_RADIUS = 0.195; // dot radius as a fraction of grid spacing
const MAX_DPR = 3;
const SPRING = 105; // spring stiffness (1/s^2)
const DAMPING = 10.5; // velocity damping (1/s)
const PUSH = 9000; // repulsion acceleration at cursor centre (px/s^2)
const MAX_DT = 1 / 30;
const QUIET_FRAMES = 12;
const VEL_EPS2 = 0.0025;
const DISP_EPS2 = 0.01;
const TAU = Math.PI * 2;

interface AlphaMask {
  width: number;
  height: number;
  bits: Uint8Array;
  filled: number;
  coverage: number;
}

interface Particle {
  ox: number;
  oy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
}

interface ParticleController {
  setDensity: (value: number) => void;
  setParticleSize: (value: number) => void;
  setDispersion: (value: number) => void;
  setColor: (value: UnionParticleColor) => void;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function makeOffscreen(width: number, height: number): OffscreenCanvas | HTMLCanvasElement {
  if (typeof OffscreenCanvas !== 'undefined') {
    return new OffscreenCanvas(width, height);
  }
  const c = document.createElement('canvas');
  c.width = width;
  c.height = height;
  return c;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Could not load ${src.slice(0, 64)}`));
    img.src = src;
  });
}

function rasterizeToMask(img: HTMLImageElement): AlphaMask {
  const naturalW = img.naturalWidth || img.naturalHeight * SVG_ASPECT || 3495;
  const naturalH = img.naturalHeight || naturalW / SVG_ASPECT || 3694;
  const aspect = naturalW / naturalH;
  let w: number;
  let h: number;

  if (aspect >= 1) {
    w = SAMPLE_EDGE;
    h = Math.max(1, Math.round(SAMPLE_EDGE / aspect));
  } else {
    h = SAMPLE_EDGE;
    w = Math.max(1, Math.round(SAMPLE_EDGE * aspect));
  }

  const off = makeOffscreen(w, h);
  const octx = off.getContext('2d', { willReadFrequently: true }) as
    | OffscreenCanvasRenderingContext2D
    | CanvasRenderingContext2D
    | null;
  if (!octx) throw new Error('2D canvas is unavailable');

  octx.clearRect(0, 0, w, h);
  octx.drawImage(img, 0, 0, w, h);
  const pixels = octx.getImageData(0, 0, w, h).data;
  const bits = new Uint8Array(w * h);
  let filled = 0;

  for (let i = 0, p = 3; i < bits.length; i += 1, p += 4) {
    if (pixels[p] > 128) {
      bits[i] = 1;
      filled += 1;
    }
  }

  return { width: w, height: h, bits, filled, coverage: filled / bits.length };
}

async function loadMask(svgUrl: string): Promise<AlphaMask> {
  let firstError: unknown = null;
  try {
    const img = await loadImage(svgUrl);
    if (typeof img.decode === 'function') {
      await img.decode().catch(() => {});
    }
    return rasterizeToMask(img);
  } catch (error) {
    firstError = error;
  }

  try {
    const img = await loadImage(FALLBACK_SVG_DATA_URI);
    if (typeof img.decode === 'function') {
      await img.decode().catch(() => {});
    }
    return rasterizeToMask(img);
  } catch (error) {
    throw firstError || error;
  }
}

export function UnionParticleLogo({
  color = '#0022ff',
  density = 1.35,
  particleSize = 1.25,
  dispersion = 148,
  svgUrl = DEFAULT_SVG_URL,
  ariaLabel = 'Interactive particle rendering of the Union mark. Move your cursor or drag a finger across it.',
  className = '',
}: UnionParticleLogoProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const controllerRef = useRef<ParticleController | null>(null);

  const initialReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const [isReduced, setIsReduced] = useState(initialReduced);
  const [isLive, setIsLive] = useState(false);

  const initialPropsRef = useRef({ color, density, particleSize, dispersion });
  initialPropsRef.current = { color, density, particleSize, dispersion };

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const startProps = initialPropsRef.current;

    const settings = {
      density: clamp(Number(startProps.density) || 1.35, 0.25, 3),
      size: clamp(Number(startProps.particleSize) || 1.25, 0.1, 4),
      dispersion: clamp(Number(startProps.dispersion) || 148, 8, 600),
      color: (ALLOWED_COLORS.includes(startProps.color)
        ? startProps.color
        : '#0022ff') as UnionParticleColor,
    };

    const view = { w: 0, h: 0, dpr: 1, logoX: 0, logoY: 0, logoW: 0, logoH: 0 };

    let mask: AlphaMask | null = null;
    let maskReady = false;
    let particles: Particle[] = [];
    let radius = 1;
    let reduced = motionQuery.matches;
    let live = false;
    let isVisible = true;
    let destroyed = false;

    const pointers = new Map<number, { x: number; y: number }>();
    let rafId = 0;
    let lastTime = 0;
    let quietFrames = 0;
    let layoutRaf = 0;
    let resizeObserver: ResizeObserver | null = null;
    let intersectionObserver: IntersectionObserver | null = null;
    let dprPollId = 0;

    function currentDpr(): number {
      return clamp(window.devicePixelRatio || 1, 0.5, MAX_DPR);
    }

    function applyLayout() {
      layoutRaf = 0;
      if (destroyed || !container || !canvas) return;

      const rect = container.getBoundingClientRect();
      const w = Math.round(rect.width);
      const h = Math.round(rect.height);
      if (w < 2 || h < 2) return;

      const dpr = currentDpr();
      if (w === view.w && h === view.h && dpr === view.dpr && view.logoW > 0) return;

      view.w = w;
      view.h = h;
      view.dpr = dpr;

      // Keep compact perimeter padding so the mark fills its hero slot cleanly while allowing edge scatter.
      const pad = Math.max(8, Math.min(Math.min(w, h) * 0.025, 18));
      const availW = Math.max(1, w - pad * 2);
      const availH = Math.max(1, h - pad * 2);
      let logoH = availH;
      let logoW = logoH * SVG_ASPECT;
      if (logoW > availW) {
        logoW = availW;
        logoH = logoW / SVG_ASPECT;
      }

      view.logoW = logoW;
      view.logoH = logoH;
      view.logoX = (w - logoW) / 2;
      view.logoY = (h - logoH) / 2;

      container.style.setProperty('--logo-x', `${(view.logoX + logoW / 2).toFixed(2)}px`);
      container.style.setProperty('--logo-y', `${(view.logoY + logoH / 2).toFixed(2)}px`);
      container.style.setProperty('--logo-w', `${logoW.toFixed(2)}px`);
      container.style.setProperty('--logo-h', `${logoH.toFixed(2)}px`);

      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));

      if (mask) {
        buildParticles();
        if (live && isVisible) {
          draw();
          wake();
        }
      }
    }

    function requestLayout() {
      if (layoutRaf || destroyed) return;
      layoutRaf = window.requestAnimationFrame(applyLayout);
    }

    function checkDpr() {
      if (destroyed) return;
      if (Math.abs(currentDpr() - view.dpr) > 0.001) requestLayout();
    }

    function buildParticles() {
      if (!mask || view.logoW <= 0 || !canvas) return;
      const { logoX, logoY, logoW, logoH } = view;
      const cols = Math.max(4, Math.round(BASE_COLUMNS * settings.density));
      const cellW = logoW / cols;
      const rows = Math.max(4, Math.round(logoH / cellW));
      const cellH = logoH / rows;
      radius = Math.sqrt(cellW * cellH) * BASE_RADIUS;

      const next: Particle[] = [];
      const mw = mask.width;
      const mh = mask.height;
      const bits = mask.bits;

      for (let row = 0; row < rows; row += 1) {
        const my = Math.min(mh - 1, Math.floor(((row + 0.5) / rows) * mh));
        const py = logoY + (row + 0.5) * cellH;
        const rowOffset = my * mw;

        for (let col = 0; col < cols; col += 1) {
          const mx = Math.min(mw - 1, Math.floor(((col + 0.5) / cols) * mw));
          if (bits[rowOffset + mx]) {
            const px = logoX + (col + 0.5) * cellW;
            next.push({ ox: px, oy: py, x: px, y: py, vx: 0, vy: 0 });
          }
        }
      }

      particles = next;
      quietFrames = 0;
      canvas.dataset.particles = String(particles.length);
    }

    function draw() {
      if (!ctx || view.w < 2 || view.h < 2) return;
      ctx.setTransform(view.dpr, 0, 0, view.dpr, 0, 0);
      ctx.clearRect(0, 0, view.w, view.h);
      if (!particles.length) return;

      const r = Math.max(0.25, radius * settings.size);
      ctx.fillStyle = settings.color;
      ctx.beginPath();
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        ctx.moveTo(p.x + r, p.y);
        ctx.arc(p.x, p.y, r, 0, TAU);
      }
      ctx.fill();
    }

    function step(dt: number) {
      const pts = Array.from(pointers.values());
      const pointerCount = pts.length;
      const reach = settings.dispersion;
      const reach2 = reach * reach;
      const damp = Math.exp(-DAMPING * dt);
      let maxDisp2 = 0;
      let maxVel2 = 0;

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        let ax = (p.ox - p.x) * SPRING;
        let ay = (p.oy - p.y) * SPRING;

        for (let k = 0; k < pointerCount; k += 1) {
          const pt = pts[k];
          const dx = p.x - pt.x;
          const dy = p.y - pt.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < reach2) {
            const d = Math.sqrt(d2);
            const falloff = 1 - d / reach;
            const force = PUSH * falloff * falloff;
            if (d > 0.0001) {
              ax += (dx / d) * force;
              ay += (dy / d) * force;
            }
          }
        }

        p.vx = (p.vx + ax * dt) * damp;
        p.vy = (p.vy + ay * dt) * damp;
        p.x += p.vx * dt;
        p.y += p.vy * dt;

        const rx = p.x - p.ox;
        const ry = p.y - p.oy;
        const disp2 = rx * rx + ry * ry;
        const vel2 = p.vx * p.vx + p.vy * p.vy;
        if (disp2 > maxDisp2) maxDisp2 = disp2;
        if (vel2 > maxVel2) maxVel2 = vel2;
      }

      return { maxDisp2, maxVel2 };
    }

    function stopLoop() {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = 0;
    }

    function wake() {
      if (destroyed || !live || reduced || !isVisible || document.hidden || rafId) return;
      quietFrames = 0;
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(frame);
    }

    function frame(now: number) {
      rafId = 0;
      if (destroyed || !live || reduced || !isVisible || document.hidden) return;

      const dt = clamp((now - lastTime) / 1000, 0, MAX_DT);
      lastTime = now;

      if (dt > 0) {
        const stats = step(dt);
        const hasPointers = pointers.size > 0;
        const settled =
          stats.maxVel2 < VEL_EPS2 && (hasPointers || stats.maxDisp2 < DISP_EPS2);
        quietFrames = settled ? quietFrames + 1 : 0;

        if (quietFrames >= QUIET_FRAMES) {
          quietFrames = 0;
          if (!hasPointers) {
            for (let i = 0; i < particles.length; i += 1) {
              const p = particles[i];
              p.x = p.ox;
              p.y = p.oy;
              p.vx = 0;
              p.vy = 0;
            }
          }
          draw();
          return;
        }
      }

      draw();
      rafId = window.requestAnimationFrame(frame);
    }

    function updatePointer(event: PointerEvent) {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      pointers.set(event.pointerId, {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
      });
    }

    function removePointer(event: PointerEvent) {
      if (pointers.delete(event.pointerId)) wake();
    }

    function onPointerEnter(event: PointerEvent) {
      if (event.pointerType !== 'mouse') return;
      updatePointer(event);
      wake();
    }

    function onPointerDown(event: PointerEvent) {
      updatePointer(event);
      if (event.pointerType !== 'mouse' && canvas) {
        try {
          canvas.setPointerCapture(event.pointerId);
        } catch {
          // noop
        }
      }
      if (event.cancelable) event.preventDefault();
      wake();
    }

    function onPointerMove(event: PointerEvent) {
      if (
        pointers.has(event.pointerId) ||
        event.pointerType === 'mouse' ||
        event.buttons > 0
      ) {
        updatePointer(event);
        wake();
      }
    }

    function onPointerUp(event: PointerEvent) {
      if (event.pointerType !== 'mouse') removePointer(event);
    }

    function onPointerLeave(event: PointerEvent) {
      if (event.pointerType !== 'touch') removePointer(event);
    }

    function onPointerCancel(event: PointerEvent) {
      removePointer(event);
    }

    function onContextMenu(event: MouseEvent) {
      event.preventDefault();
    }

    function clearPointers() {
      if (!pointers.size) return;
      pointers.clear();
      wake();
    }

    function onVisibilityChange() {
      if (document.hidden) {
        pointers.clear();
        stopLoop();
      } else if (live && !reduced && isVisible) {
        draw();
        wake();
      }
    }

    function clearCanvas() {
      if (!ctx || !canvas || view.w < 2) return;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }

    function syncMotionState() {
      reduced = motionQuery.matches;
      live = maskReady && !reduced && !destroyed;
      setIsReduced(reduced);
      setIsLive(live);

      if (canvas) {
        canvas.dataset.state = live ? 'live' : reduced ? 'reduced' : 'loading';
      }

      if (live) {
        draw();
        quietFrames = 0;
        if (isVisible) wake();
      } else {
        stopLoop();
        pointers.clear();
        quietFrames = 0;
        clearCanvas();
      }
    }

    function onMotionChange() {
      if (!motionQuery.matches && mask) buildParticles();
      syncMotionState();
    }

    controllerRef.current = {
      setDensity(value: number) {
        const clamped = clamp(Number(value) || 1, 0.25, 3);
        if (Math.abs(clamped - settings.density) < 0.0001) return;
        settings.density = clamped;
        if (!mask) return;
        buildParticles();
        if (live && isVisible) {
          draw();
          if (pointers.size) wake();
        }
      },
      setParticleSize(value: number) {
        const clamped = clamp(Number(value) || 1, 0.1, 4);
        if (Math.abs(clamped - settings.size) < 0.0001) return;
        settings.size = clamped;
        if (live && isVisible) draw();
      },
      setDispersion(value: number) {
        const clamped = clamp(Number(value) || 128, 8, 600);
        if (Math.abs(clamped - settings.dispersion) < 0.0001) return;
        settings.dispersion = clamped;
        if (live && isVisible && pointers.size) wake();
      },
      setColor(value: UnionParticleColor) {
        const next = String(value).toLowerCase() as UnionParticleColor;
        if (!ALLOWED_COLORS.includes(next) || next === settings.color) return;
        settings.color = next;
        if (live && isVisible) draw();
      },
    };

    canvas.addEventListener('pointerenter', onPointerEnter);
    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointercancel', onPointerCancel);
    canvas.addEventListener('pointerleave', onPointerLeave);
    canvas.addEventListener('lostpointercapture', removePointer);
    canvas.addEventListener('contextmenu', onContextMenu);
    window.addEventListener('blur', clearPointers);
    document.addEventListener('visibilitychange', onVisibilityChange);

    applyLayout();
    dprPollId = window.setInterval(checkDpr, 250);

    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(requestLayout);
      resizeObserver.observe(container);
    }

    if (typeof IntersectionObserver !== 'undefined') {
      intersectionObserver = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          const nextVisible = Boolean(entry?.isIntersecting);
          if (nextVisible === isVisible) return;
          isVisible = nextVisible;
          if (!isVisible) {
            pointers.clear();
            stopLoop();
          } else if (live && !reduced) {
            draw();
            wake();
          }
        },
        { threshold: 0.01 }
      );
      intersectionObserver.observe(container);
    }

    window.addEventListener('resize', requestLayout);
    motionQuery.addEventListener('change', onMotionChange);

    loadMask(svgUrl)
      .then((result) => {
        if (destroyed) return;
        mask = result;
        maskReady = true;
        buildParticles();
        syncMotionState();
      })
      .catch((error) => {
        if (canvas) canvas.dataset.state = 'error';
        console.error('[Union particles] Could not sample ' + svgUrl, error);
      });

    return () => {
      destroyed = true;
      controllerRef.current = null;
      stopLoop();
      if (layoutRaf) window.cancelAnimationFrame(layoutRaf);
      layoutRaf = 0;
      if (resizeObserver) resizeObserver.disconnect();
      if (intersectionObserver) intersectionObserver.disconnect();
      if (dprPollId) window.clearInterval(dprPollId);
      motionQuery.removeEventListener('change', onMotionChange);
      window.removeEventListener('resize', requestLayout);
      window.removeEventListener('blur', clearPointers);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      canvas.removeEventListener('pointerenter', onPointerEnter);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerCancel);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      canvas.removeEventListener('lostpointercapture', removePointer);
      canvas.removeEventListener('contextmenu', onContextMenu);
    };
  }, [svgUrl]);

  useEffect(() => {
    const ctrl = controllerRef.current;
    if (!ctrl) return;
    ctrl.setColor(color);
    ctrl.setDensity(density);
    ctrl.setParticleSize(particleSize);
    ctrl.setDispersion(dispersion);
  }, [color, density, particleSize, dispersion]);

  return (
    <div
      ref={containerRef}
      data-live={isLive ? 'true' : 'false'}
      data-reduced={isReduced ? 'true' : 'false'}
      className={`relative w-full aspect-[3495/3694] overflow-hidden isolate ${className}`}
    >
      <img
        src={svgUrl}
        width={3495}
        height={3694}
        alt="Union mark"
        draggable={false}
        aria-hidden={isLive && !isReduced ? 'true' : 'false'}
        className={`absolute left-[var(--logo-x,50%)] top-[var(--logo-y,50%)] w-[var(--logo-w,88%)] h-[var(--logo-h,auto)] aspect-[3495/3694] -translate-x-1/2 -translate-y-1/2 block object-contain pointer-events-none select-none z-[1] ${
          isReduced ? 'transition-none' : 'transition-opacity duration-300 ease-out'
        } ${isLive && !isReduced ? 'opacity-0' : 'opacity-100'} ${
          color === '#111111' ? 'brightness-0' : ''
        }`}
      />
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={ariaLabel}
        aria-hidden={isLive && !isReduced ? 'false' : 'true'}
        className={`absolute inset-0 z-[2] block w-full h-full cursor-crosshair outline-none touch-none select-none ${
          isReduced
            ? 'hidden'
            : `transition-opacity duration-300 ease-out ${isLive ? 'opacity-100' : 'opacity-0'}`
        }`}
      />
    </div>
  );
}
