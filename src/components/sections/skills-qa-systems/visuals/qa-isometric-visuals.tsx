import 'react-isokit/styles.css';
import { useEffect, useId, useRef, useState } from 'react';
import {
  Box,
  Plate,
  project,
  top,
  type Box3,
} from 'react-isokit';
import {
  clamp,
  computeLoupePosition,
  computeRiffleLift,
  computeSettleFactor,
  computeSlowBlockProgress,
  computeTerrainHeight,
} from '../iso-math';
import { DeployPipeline } from './deploy-pipeline';

export { DeployPipeline };

/**
 * Shared IntersectionObserver + horizontal viewport paused ~24fps loop
 * respecting prefers-reduced-motion.
 */
function useIsoLoop(
  containerRef: React.RefObject<HTMLDivElement | null>,
  onTick: (dt: number) => void,
  initialPhase: number = 0.6,
) {
  const phaseRef = useRef(initialPhase);
  const visibleRef = useRef(true);
  const hoveredRef = useRef(false);
  const onTickRef = useRef(onTick);
  onTickRef.current = onTick;
  const [, setTick] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setTick(1);
      return;
    }

    const onEnter = () => {
      hoveredRef.current = true;
    };
    const onLeave = () => {
      hoveredRef.current = false;
    };
    el.addEventListener('pointerenter', onEnter);
    el.addEventListener('pointerleave', onLeave);

    const observer = new IntersectionObserver(
      (entries) => {
        visibleRef.current = entries.some((entry) => entry.isIntersecting);
      },
      { threshold: 0.05 },
    );
    observer.observe(el);

    let rafId = 0;
    let lastTime = performance.now();
    let accum = 0;

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (visibleRef.current && !document.hidden) {
        const rect = el.getBoundingClientRect();
        const inH = rect.right > 0 && rect.left < window.innerWidth;
        const inV = rect.bottom > 0 && rect.top < window.innerHeight;
        if (inH && inV) {
          phaseRef.current += dt;
          onTickRef.current(dt);
          accum += dt;
          const step = hoveredRef.current ? 1 / 15 : 1 / 8;
          if (accum >= step) {
            accum = 0;
            setTick((t) => (t + 1) % 100000);
          }
        }
      }
      rafId = window.requestAnimationFrame(frame);
    };

    rafId = window.requestAnimationFrame(frame);
    return () => {
      el.removeEventListener('pointerenter', onEnter);
      el.removeEventListener('pointerleave', onLeave);
      observer.disconnect();
      window.cancelAnimationFrame(rafId);
    };
  }, [containerRef]);

  return phaseRef;
}

function Readout({ label, tone = 'live' }: { label: string; tone?: 'live' | 'active' }) {
  return (
    <span className="dp-readout">
      <span
        className={`dp-status-dot ${tone === 'live' ? 'is-live' : 'is-active'}`}
        aria-hidden="true"
      />
      {label}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/*  01 · TerrainVisual — Unified rounded hardware elevation matrix            */
/* -------------------------------------------------------------------------- */
const TERRAIN_BASE: Box3 = { x: -12, y: -12, z: -12, w: 184, d: 184, h: 12 };
const TERRAIN_FIT: readonly Box3[] = [
  TERRAIN_BASE,
  { x: 0, y: 0, z: 0, w: 160, d: 160, h: 52 },
];

export function TerrainVisual() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pointerRef = useRef<{ col: number | null; row: number | null; strength: number }>({
    col: null,
    row: null,
    strength: 0,
  });
  const targetStrengthRef = useRef(0);

  const phaseRef = useIsoLoop(
    containerRef,
    (dt) => {
      pointerRef.current.strength +=
        (targetStrengthRef.current - pointerRef.current.strength) * Math.min(1, dt * 8);
    },
    0.85,
  );

  const GRID = 6;
  const STEP = 27;
  const SIZE = 22;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    // Soft normalized diagonal-isometric mapping onto 6x6 cells
    pointerRef.current.col = clamp((nx - 0.15) / 0.7 * (GRID - 1), 0, GRID - 1);
    pointerRef.current.row = clamp((ny - 0.15) / 0.7 * (GRID - 1), 0, GRID - 1);
    targetStrengthRef.current = 1;
  };

  const cells: { col: number; row: number; h: number }[] = [];
  for (let row = 0; row < GRID; row += 1) {
    for (let col = 0; col < GRID; col += 1) {
      cells.push({
        col,
        row,
        h: Math.round(computeTerrainHeight(
          col,
          row,
          phaseRef.current * 1.1,
          pointerRef.current.col,
          pointerRef.current.row,
          pointerRef.current.strength,
          8,
          32,
        ) * 0.65),
      });
    }
  }
  cells.sort((a, b) => a.col + a.row - (b.col + b.row));
  const maxH = Math.max(...cells.map((c) => c.h));

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        targetStrengthRef.current = 0;
      }}
      className="fig-deploy-pipeline iso-stage"
      style={{ aspectRatio: '5 / 4' }}
    >
      <Plate
        label="Interactive rounded isometric risk matrix representing test strategy and risk triage"
        fit={TERRAIN_FIT}
        aspect={5 / 4}
        pad={0.12}
        theme="light"
        look="paper"
        fig="RISK MAP"
        readout={<Readout label="6×6 MATRIX" tone="live" />}
        credit={false}
        className="dp-plate"
      >
        <Box
          x={TERRAIN_BASE.x}
          y={TERRAIN_BASE.y}
          z={TERRAIN_BASE.z}
          w={TERRAIN_BASE.w}
          d={TERRAIN_BASE.d}
          h={TERRAIN_BASE.h}
          r={12}
          top={
            <g>
              <rect
                x="8"
                y="8"
                width={TERRAIN_BASE.w - 16}
                height={TERRAIN_BASE.d - 16}
                rx="8"
                className="dp-inner-frame"
              />
            </g>
          }
          front={
            <g>
              <line x1="20" y1="6" x2="54" y2="6" className="ik-detail" />
              <circle cx={TERRAIN_BASE.w - 18} cy="6" r="1.8" className="dp-led is-live" />
            </g>
          }
        />

        {cells.map(({ col, row, h }) => {
          const isPeak = h >= maxH - 3.5 || h > 21;
          const isMid = !isPeak && h > 14.5;
          const x = col * STEP + 2;
          const y = row * STEP + 2;
          return (
            <Box
              key={`${col}-${row}`}
              x={x}
              y={y}
              z={0}
              w={SIZE}
              d={SIZE}
              h={Math.max(4, h)}
              r={4.5}
              className={isPeak ? 'iso-pillar is-peak' : isMid ? 'iso-pillar is-mid' : 'iso-pillar'}
              top={
                isPeak ? (
                  <g>
                    <circle cx={SIZE / 2} cy={SIZE / 2} r="2.2" className="dp-led is-active" />
                  </g>
                ) : undefined
              }
            />
          );
        })}
      </Plate>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  02 · SettleVisual — Seamless rounded hub & satellite tiles                */
/* -------------------------------------------------------------------------- */
const SETTLE_BASE: Box3 = { x: -16, y: -16, z: -11, w: 186, d: 186, h: 11 };
const SETTLE_FIT: readonly Box3[] = [
  SETTLE_BASE,
  { x: -16, y: -16, z: 0, w: 186, d: 186, h: 38 },
];

const SETTLE_SLOTS = [
  { id: 'nw', gx: 0, gy: 0, dx: -10, dy: -8, dz: 14 },
  { id: 'n', gx: 1, gy: 0, dx: 0, dy: -12, dz: 11 },
  { id: 'ne', gx: 2, gy: 0, dx: 10, dy: -8, dz: 16 },
  { id: 'w', gx: 0, gy: 1, dx: -12, dy: 2, dz: 12 },
  { id: 'e', gx: 2, gy: 1, dx: 12, dy: -2, dz: 13 },
  { id: 'sw', gx: 0, gy: 2, dx: -10, dy: 10, dz: 15 },
  { id: 's', gx: 1, gy: 2, dx: 2, dy: 12, dz: 9 },
  { id: 'se', gx: 2, gy: 2, dx: 10, dy: 10, dz: 18 },
] as const;

export function SettleVisual() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const engagedRef = useRef(false);
  const phaseRef = useIsoLoop(containerRef, () => {}, 0.6);

  const settle = computeSettleFactor(phaseRef.current, engagedRef.current);
  const drift = 1 - settle;
  const isAligned = settle > 0.92;

  const CELL = 52;
  const TILE = 38;
  const PAD = (CELL - TILE) / 2;

  const hubX = CELL + 3;
  const hubY = CELL + 3;
  const hubSize = 46;
  const hubH = 22;

  const renderOrder = [
    ...SETTLE_SLOTS.map((s) => ({
      ...s,
      isHub: false,
      x: s.gx * CELL + PAD + s.dx * drift,
      y: s.gy * CELL + PAD + s.dy * drift,
      z: s.dz * drift,
      depth: s.gx + s.gy,
    })),
    { id: 'hub', gx: 1, gy: 1, dx: 0, dy: 0, dz: 0, isHub: true, x: hubX, y: hubY, z: 0, depth: 2 },
  ].sort((a, b) => a.depth - b.depth);

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      onMouseEnter={() => {
        engagedRef.current = true;
      }}
      onMouseLeave={() => {
        engagedRef.current = false;
      }}
      onFocus={() => {
        engagedRef.current = true;
      }}
      onBlur={() => {
        engagedRef.current = false;
      }}
      className="fig-deploy-pipeline iso-stage sqs-visual-focusable"
      style={{ aspectRatio: '5 / 4' }}
    >
      <Plate
        label="Interactive rounded isometric alignment hub representing state, edge, and negative testing"
        fit={SETTLE_FIT}
        aspect={5 / 4}
        pad={0.12}
        theme="light"
        look="paper"
        fig="STATE HUB"
        readout={
          <Readout
            label={isAligned ? 'STATE LOCKED' : 'ALIGNING GUARDS'}
            tone={isAligned ? 'live' : 'active'}
          />
        }
        credit={false}
        className="dp-plate"
      >
        <Box
          x={SETTLE_BASE.x}
          y={SETTLE_BASE.y}
          z={SETTLE_BASE.z}
          w={SETTLE_BASE.w}
          d={SETTLE_BASE.d}
          h={SETTLE_BASE.h}
          r={12}
          top={
            <g>
              <rect
                x="9"
                y="9"
                width={SETTLE_BASE.w - 18}
                height={SETTLE_BASE.d - 18}
                rx="8"
                className="dp-inner-frame"
              />
              {/* Delicate etched crosshairs */}
              <line
                x1="14"
                y1={SETTLE_BASE.d / 2}
                x2={SETTLE_BASE.w - 14}
                y2={SETTLE_BASE.d / 2}
                className="ik-dash"
              />
              <line
                x1={SETTLE_BASE.w / 2}
                y1="14"
                x2={SETTLE_BASE.w / 2}
                y2={SETTLE_BASE.d - 14}
                className="ik-dash"
              />
              {/* Recessed target footprints */}
              {SETTLE_SLOTS.map((s) => (
                <rect
                  key={`ghost-${s.id}`}
                  x={s.gx * CELL + PAD - SETTLE_BASE.x}
                  y={s.gy * CELL + PAD - SETTLE_BASE.y}
                  width={TILE}
                  height={TILE}
                  rx="6"
                  className={isAligned ? 'iso-footprint is-locked' : 'iso-footprint'}
                />
              ))}
            </g>
          }
          front={
            <g>
              <line x1="20" y1="6" x2="54" y2="6" className="ik-detail" />
              <circle
                cx={SETTLE_BASE.w - 18}
                cy="6"
                r="1.8"
                className={isAligned ? 'dp-led is-live' : 'dp-led is-active'}
              />
            </g>
          }
        />

        {/* Subtle alignment guide lines */}
        {renderOrder
          .filter((item) => !item.isHub)
          .map((item) => {
            const pHub = project(hubX + hubSize / 2, hubY + hubSize / 2, hubH);
            const pTile = project(item.x + TILE / 2, item.y + TILE / 2, item.z + 9);
            return (
              <line
                key={`link-${item.id}`}
                x1={pHub[0]}
                y1={pHub[1]}
                x2={pTile[0]}
                y2={pTile[1]}
                className={isAligned ? 'dp-cable is-active' : 'dp-cable'}
              />
            );
          })}

        {renderOrder.map((item) => {
          if (item.isHub) {
            return (
              <Box
                key="hub"
                x={item.x}
                y={item.y}
                z={0}
                w={hubSize}
                d={hubSize}
                h={hubH}
                r={7}
                className={isAligned ? 'dp-pod is-active' : 'iso-hub'}
                top={
                  <g>
                    <rect
                      x="6"
                      y="6"
                      width={hubSize - 12}
                      height={hubSize - 12}
                      rx="4.5"
                      className="ik-well"
                    />
                    <text
                      x={hubSize / 2}
                      y={hubSize / 2 + 2.5}
                      textAnchor="middle"
                      className={isAligned ? 'dp-pod-title is-active' : 'dp-pod-title'}
                    >
                      CORE
                    </text>
                    <circle
                      cx={hubSize - 10}
                      cy="10"
                      r="2.4"
                      className={isAligned ? 'dp-led is-live' : 'dp-led is-active'}
                    />
                  </g>
                }
                front={
                  <g>
                    <line x1="10" y1="8" x2="26" y2="8" className="ik-detail" />
                    <line x1="10" y1="12" x2="20" y2="12" className="ik-detail" />
                  </g>
                }
              />
            );
          }

          return (
            <Box
              key={item.id}
              x={item.x}
              y={item.y}
              z={item.z}
              w={TILE}
              d={TILE}
              h={9}
              r={6}
              className={isAligned ? 'iso-tile is-locked' : 'iso-tile'}
              top={
                <g>
                  <line x1="9" y1="11" x2={TILE - 11} y2="11" className="ik-detail" />
                  <circle
                    cx={TILE - 9}
                    cy={TILE - 9}
                    r="2.2"
                    className={isAligned ? 'dp-led is-active' : 'dp-led'}
                  />
                </g>
              }
            />
          );
        })}
      </Plate>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  03 · RiffleVisual — Minimalist rounded tray & fanned spec cards           */
/* -------------------------------------------------------------------------- */
const RIFFLE_TRAY: Box3 = { x: -12, y: -12, z: -12, w: 122, d: 192, h: 12 };
const RIFFLE_FIT: readonly Box3[] = [
  RIFFLE_TRAY,
  { x: 0, y: 0, z: 0, w: 98, d: 168, h: 72 },
];

export function RiffleVisual() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activeRef = useRef<number | null>(null);
  activeRef.current = activeIndex;
  const phaseRef = useIsoLoop(containerRef, () => {}, 0.4);

  const CARD_COUNT = 8;
  const CARD_W = 86;
  const CARD_D = 6;
  const CARD_H = 44;
  const SPACING = 21;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width) return;
    const nx = (e.clientX - rect.left) / rect.width;
    setActiveIndex(clamp(Math.floor((1 - nx) * CARD_COUNT * 1.15 - 0.5), 0, CARD_COUNT - 1));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % CARD_COUNT));
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev === null ? CARD_COUNT - 1 : (prev - 1 + CARD_COUNT) % CARD_COUNT));
    } else if (e.key === 'Escape') {
      setActiveIndex(null);
    }
  };

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setActiveIndex(null)}
      onKeyDown={handleKeyDown}
      onFocus={() => {
        if (activeIndex === null) setActiveIndex(2);
      }}
      onBlur={() => setActiveIndex(null)}
      className="fig-deploy-pipeline iso-stage sqs-visual-focusable"
      style={{ aspectRatio: '5 / 4' }}
      role="group"
      aria-label="Interactive tray of eight rounded isometric regression cards. Use left and right arrow keys to inspect each card."
    >
      <Plate
        label="Interactive tray of eight rounded isometric regression cards"
        fit={RIFFLE_FIT}
        aspect={5 / 4}
        pad={0.12}
        theme="light"
        look="paper"
        fig="SUITE TRAY"
        readout={
          <Readout
            label={activeIndex !== null ? `CARD 0${activeIndex + 1} / 0${CARD_COUNT}` : `0${CARD_COUNT} SPEC CARDS`}
            tone="live"
          />
        }
        credit={false}
        className="dp-plate"
      >
        <Box
          x={RIFFLE_TRAY.x}
          y={RIFFLE_TRAY.y}
          z={RIFFLE_TRAY.z}
          w={RIFFLE_TRAY.w}
          d={RIFFLE_TRAY.d}
          h={RIFFLE_TRAY.h}
          r={11}
          top={
            <g>
              <rect
                x="8"
                y="8"
                width={RIFFLE_TRAY.w - 16}
                height={RIFFLE_TRAY.d - 16}
                rx="7"
                className="dp-inner-frame"
              />
            </g>
          }
          front={
            <g>
              <line x1="18" y1="6" x2="48" y2="6" className="ik-detail" />
              <circle cx={RIFFLE_TRAY.w - 18} cy="6" r="1.8" className="dp-led is-live" />
            </g>
          }
        />

        {Array.from({ length: CARD_COUNT }).map((_, i) => {
          const lift = computeRiffleLift(i, CARD_COUNT, phaseRef.current, activeRef.current);
          const zLift = 2 + lift * 20;
          const yPos = 8 + i * SPACING;
          const isFocused = lift > 0.62;
          return (
            <Box
              key={i}
              x={6}
              y={yPos}
              z={zLift}
              w={CARD_W}
              d={CARD_D}
              h={CARD_H}
              r={2.8}
              className={isFocused ? 'iso-card is-focused' : 'iso-card'}
              front={
                <g>
                  {isFocused ? (
                    <line x1="10" y1="7" x2={CARD_W - 10} y2="7" className="iso-accent-stroke" />
                  ) : (
                    <line x1="10" y1="7" x2={CARD_W - 22} y2="7" className="ik-detail" />
                  )}
                  <line x1="10" y1="15" x2={CARD_W - 18} y2="15" className="ik-detail" />
                  <line x1="10" y1="22" x2={CARD_W - 34} y2="22" className="ik-detail" />
                  <circle
                    cx="12"
                    cy="34"
                    r="2.1"
                    className={isFocused ? 'dp-led is-live' : 'dp-led'}
                  />
                  <text x="19" y="36.5" className="dp-pod-index">
                    {String(i + 1).padStart(2, '0')}
                  </text>
                </g>
              }
            />
          );
        })}
      </Plate>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  04 · LoupeVisual — Rounded stand loupe over ruled isometric sheet         */
/* -------------------------------------------------------------------------- */
const LOUPE_SHEET: Box3 = { x: -12, y: -12, z: -12, w: 184, d: 164, h: 12 };
const LOUPE_FIT: readonly Box3[] = [
  LOUPE_SHEET,
  { x: 0, y: 0, z: 0, w: 160, d: 140, h: 52 },
];

export function LoupeVisual() {
  const clipId = useId().replace(/:/g, '');
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pointerRef = useRef<{ x: number | null; y: number | null; curX: number; curY: number }>({
    x: null,
    y: null,
    curX: 80,
    curY: 66,
  });

  const phaseRef = useIsoLoop(
    containerRef,
    (dt) => {
      const target = computeLoupePosition(
        phaseRef.current,
        pointerRef.current.x,
        pointerRef.current.y,
        42,
        36,
      );
      const damp = Math.min(1, dt * 6);
      pointerRef.current.curX += (80 + target.x - pointerRef.current.curX) * damp;
      pointerRef.current.curY += (68 + target.y - pointerRef.current.curY) * damp;
    },
    0.8,
  );

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    pointerRef.current.x = nx * 90;
    pointerRef.current.y = ny * 76;
  };

  const footPt = project(pointerRef.current.curX, pointerRef.current.curY, 0);
  const lensPt = project(pointerRef.current.curX, pointerRef.current.curY, 24);
  const lensR = 30;
  const rows = [20, 38, 56, 74, 92, 110];

  const renderRows = (magnified: boolean) => (
    <g transform={top(0, 0, 0)}>
      {rows.map((ry, idx) => {
        const isKey = idx === 1 || idx === 3;
        return (
          <g key={`${magnified ? 'm' : 'b'}-${ry}`}>
            <circle
              cx="18"
              cy={ry}
              r={magnified ? 3.2 : 2.3}
              className={magnified ? (isKey ? 'dp-led is-live' : 'dp-led is-active') : 'dp-led'}
            />
            <line
              x1="28"
              y1={ry}
              x2={idx % 2 === 0 ? 132 : 108}
              y2={ry}
              className={
                magnified
                  ? isKey
                    ? 'iso-accent-stroke'
                    : 'ik-line'
                  : 'ik-detail'
              }
            />
          </g>
        );
      })}
    </g>
  );

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        pointerRef.current.x = null;
        pointerRef.current.y = null;
      }}
      className="fig-deploy-pipeline iso-stage"
      style={{ aspectRatio: '5 / 4' }}
    >
      <Plate
        label="Interactive rounded isometric stand loupe scanning an API payload sheet"
        fit={LOUPE_FIT}
        aspect={5 / 4}
        pad={0.12}
        theme="light"
        look="paper"
        fig="PAYLOAD LOUPE"
        readout={<Readout label="SCHEMA SCAN" tone="live" />}
        credit={false}
        className="dp-plate"
      >
        <defs>
          <clipPath id={`ik-loupe-${clipId}`}>
            <circle cx={lensPt[0]} cy={lensPt[1]} r={lensR - 2} />
          </clipPath>
        </defs>

        <Box
          x={LOUPE_SHEET.x}
          y={LOUPE_SHEET.y}
          z={LOUPE_SHEET.z}
          w={LOUPE_SHEET.w}
          d={LOUPE_SHEET.d}
          h={LOUPE_SHEET.h}
          r={12}
          top={
            <g>
              <rect
                x="10"
                y="10"
                width={LOUPE_SHEET.w - 20}
                height={LOUPE_SHEET.d - 20}
                rx="8"
                className="ik-well"
              />
            </g>
          }
          front={
            <g>
              <line x1="20" y1="6" x2="54" y2="6" className="ik-detail" />
              <circle cx={LOUPE_SHEET.w - 18} cy="6" r="1.8" className="dp-led is-live" />
            </g>
          }
        />

        {renderRows(false)}

        {/* Foot scan ring & drafting strut */}
        <ellipse
          cx={footPt[0]}
          cy={footPt[1]}
          rx="22"
          ry="12.5"
          className="iso-scan-ring"
        />
        <line
          x1={footPt[0]}
          y1={footPt[1]}
          x2={lensPt[0]}
          y2={lensPt[1] + lensR - 3}
          className="ik-line"
        />

        {/* Magnified lens interior */}
        <circle cx={lensPt[0]} cy={lensPt[1]} r={lensR} className="iso-lens-bg" />
        <g clipPath={`url(#ik-loupe-${clipId})`}>
          <g
            transform={`translate(${lensPt[0]} ${lensPt[1]}) scale(1.36) translate(${-footPt[0]} ${-footPt[1]})`}
          >
            {renderRows(true)}
          </g>
          <circle cx={lensPt[0]} cy={lensPt[1]} r="8" className="iso-reticle" />
          <line x1={lensPt[0] - 12} y1={lensPt[1]} x2={lensPt[0] + 12} y2={lensPt[1]} className="iso-reticle" />
          <line x1={lensPt[0]} y1={lensPt[1] - 12} x2={lensPt[0]} y2={lensPt[1] + 12} className="iso-reticle" />
        </g>

        {/* Rounded bezel, glass arc, and minimalist cylindrical handle */}
        <circle cx={lensPt[0]} cy={lensPt[1]} r={lensR} className="iso-lens-rim" />
        <circle cx={lensPt[0]} cy={lensPt[1]} r={lensR + 3.5} className="ik-detail" />
        <path
          d={`M ${(lensPt[0] - 16).toFixed(1)} ${(lensPt[1] - 12).toFixed(1)} Q ${(lensPt[0] - 6).toFixed(1)} ${(lensPt[1] - 21).toFixed(1)} ${(lensPt[0] + 5).toFixed(1)} ${(lensPt[1] - 17).toFixed(1)}`}
          className="iso-glass-arc"
        />
        <line
          x1={lensPt[0] + lensR * 0.72}
          y1={lensPt[1] + lensR * 0.72}
          x2={lensPt[0] + lensR * 0.72 + 16}
          y2={lensPt[1] + lensR * 0.72 + 13}
          className="iso-handle"
        />
      </Plate>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  05 · SlowVisual — Distinct rounded cobalt inspection arch                 */
/* -------------------------------------------------------------------------- */
const SLOW_TRACK: Box3 = { x: -10, y: -12, z: -12, w: 228, d: 88, h: 12 };
const SLOW_FIT: readonly Box3[] = [
  SLOW_TRACK,
  { x: 0, y: -8, z: 0, w: 208, d: 80, h: 66 },
];

export function SlowVisual() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const slowedRef = useRef(false);
  const phaseRef = useIsoLoop(containerRef, () => {}, 0.42);

  const blocks = [0, 1, 2, 3].map((idx) => {
    const info = computeSlowBlockProgress(idx, 4, phaseRef.current, slowedRef.current);
    const bx = 6 + info.progress * 168;
    return { idx, bx, inArch: info.inArch, progress: info.progress };
  });
  const anyInArch = blocks.some((b) => b.inArch);

  const ARCH_X = 94;
  const ARCH_W = 20;

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      onMouseEnter={() => {
        slowedRef.current = true;
      }}
      onMouseLeave={() => {
        slowedRef.current = false;
      }}
      onFocus={() => {
        slowedRef.current = true;
      }}
      onBlur={() => {
        slowedRef.current = false;
      }}
      className="fig-deploy-pipeline iso-stage sqs-visual-focusable"
      style={{ aspectRatio: '5 / 4' }}
    >
      <Plate
        label="Interactive isometric release gate showing rounded blocks passing through a cobalt inspection arch"
        fit={SLOW_FIT}
        aspect={5 / 4}
        pad={0.12}
        theme="light"
        look="paper"
        fig="GATE ARCH"
        readout={
          <Readout
            label={anyInArch ? 'GATE INSPECTING' : 'SMOKE QUEUE'}
            tone={anyInArch ? 'live' : 'active'}
          />
        }
        credit={false}
        className="dp-plate"
      >
        <Box
          x={SLOW_TRACK.x}
          y={SLOW_TRACK.y}
          z={SLOW_TRACK.z}
          w={SLOW_TRACK.w}
          d={SLOW_TRACK.d}
          h={SLOW_TRACK.h}
          r={12}
          top={
            <g>
              <rect
                x="10"
                y="14"
                width={SLOW_TRACK.w - 20}
                height={SLOW_TRACK.d - 28}
                rx="8"
                className="ik-well"
              />
              <line
                x1="18"
                y1={SLOW_TRACK.d / 2}
                x2={SLOW_TRACK.w - 18}
                y2={SLOW_TRACK.d / 2}
                className="ik-dash"
              />
            </g>
          }
          front={
            <g>
              <line x1="20" y1="6" x2="54" y2="6" className="ik-detail" />
              <circle
                cx={SLOW_TRACK.w - 18}
                cy="6"
                r="1.8"
                className={anyInArch ? 'dp-led is-live' : 'dp-led is-active'}
              />
            </g>
          }
        />

        {/* Rear arch pillar */}
        <Box x={ARCH_X} y={-2} z={0} w={ARCH_W} d={12} h={52} r={5} className="iso-arch" />

        {/* Moving rounded build blocks */}
        {blocks
          .sort((a, b) => a.bx - b.bx)
          .map(({ idx, bx, inArch, progress }) => {
            const passed = progress > 0.64;
            return (
              <Box
                key={idx}
                x={bx}
                y={18}
                z={0}
                w={26}
                d={28}
                h={inArch ? 22 : 16}
                r={5.5}
                className={inArch ? 'iso-pillar is-peak' : passed ? 'iso-pillar is-mid' : 'iso-pillar'}
                top={
                  <g>
                    <circle
                      cx="13"
                      cy="14"
                      r="2.4"
                      className={passed ? 'dp-led is-live' : inArch ? 'dp-led is-active' : 'dp-led'}
                    />
                  </g>
                }
              />
            );
          })}

        {/* Front arch pillar & overhead inspection beam */}
        <Box x={ARCH_X} y={54} z={0} w={ARCH_W} d={12} h={52} r={5} className="iso-arch" />
        <Box
          x={ARCH_X}
          y={-2}
          z={44}
          w={ARCH_W}
          d={68}
          h={12}
          r={5}
          className="iso-arch-beam"
          top={
            <g>
              <line x1="10" y1="12" x2="10" y2="56" className="ik-detail" />
              <circle
                cx="10"
                cy="34"
                r="2.8"
                className={anyInArch ? 'dp-led is-live' : 'dp-led is-active'}
              />
            </g>
          }
        />
      </Plate>
    </div>
  );
}
