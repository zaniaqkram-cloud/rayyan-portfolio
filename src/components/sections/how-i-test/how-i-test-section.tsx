import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  getActiveStageIndex,
  getCardReveal,
  getExplosionFactor,
  getLayerZ,
  getStageCaption,
  projectIsometricPoint,
} from './how-i-test-math';
import './how-i-test.css';

gsap.registerPlugin(ScrollTrigger);

interface TestStage {
  id: string;
  index: string;
  title: string;
  description: string;
  meta: readonly string[];
  side: 'left' | 'right';
  layerLabel: string;
  slabVariant: 'glass-top' | 'glass-mid' | 'void-gate' | 'void-base';
  staticZ: number;
  mobileStaticZ: number;
}

const TEST_STAGES: readonly TestStage[] = [
  {
    id: 'triage-risk',
    index: '01',
    title: 'Triage & Risk',
    description:
      'Isolate critical user flows and likely failure seams before writing a single test case.',
    meta: ['Blast radius', 'Priority paths', 'Entry criteria'],
    side: 'left',
    layerLabel: 'Risk Matrix',
    slabVariant: 'glass-top',
    staticZ: 148,
    mobileStaticZ: 72,
  },
  {
    id: 'state-edge-coverage',
    index: '02',
    title: 'State & Edge Coverage',
    description:
      'Exercise transitions, empty inputs, retries, and clean session resets across devices.',
    meta: ['State guards', 'Boundaries', 'Recovery paths'],
    side: 'left',
    layerLabel: 'State Map',
    slabVariant: 'glass-mid',
    staticZ: 49.33,
    mobileStaticZ: 24,
  },
  {
    id: 'release-gates',
    index: '03',
    title: 'Release Gates',
    description:
      'Enforce repeatable smoke and regression gates so broken builds stop well before launch.',
    meta: ['Smoke gates', 'Regression runs', 'Build sign-off'],
    side: 'right',
    layerLabel: 'Gate Checks',
    slabVariant: 'void-gate',
    staticZ: -49.33,
    mobileStaticZ: -24,
  },
  {
    id: 'post-release-loop',
    index: '04',
    title: 'Post-Release Loop',
    description:
      'Feed real production defects back into deterministic checks so the same seam never breaks twice.',
    meta: ['Defect triage', 'Root cause', 'Suite updates'],
    side: 'right',
    layerLabel: 'Feedback Loop',
    slabVariant: 'void-base',
    staticZ: -148,
    mobileStaticZ: -72,
  },
] as const;

function SlabSchematic({ variant }: { variant: TestStage['slabVariant'] }) {
  if (variant === 'glass-top') {
    return (
      <svg className="hit-slab-svg" viewBox="0 0 180 120" fill="none" aria-hidden="true">
        <rect x="6" y="6" width="168" height="108" rx="8" stroke="rgba(17,17,17,0.14)" strokeWidth="1" />
        <line x1="90" y1="6" x2="90" y2="114" stroke="rgba(17,17,17,0.14)" strokeDasharray="3 4" />
        <line x1="6" y1="60" x2="174" y2="60" stroke="rgba(17,17,17,0.14)" strokeDasharray="3 4" />
        <rect x="96" y="12" width="72" height="42" rx="4" fill="rgba(0,34,255,0.11)" stroke="#0022ff" strokeWidth="1.25" />
        <circle cx="132" cy="33" r="6" fill="#0022ff" />
        <circle cx="132" cy="33" r="14" stroke="rgba(0,34,255,0.35)" strokeWidth="1" />
        <circle cx="48" cy="33" r="3.5" fill="rgba(17,17,17,0.28)" />
        <circle cx="48" cy="87" r="3.5" fill="rgba(17,17,17,0.2)" />
        <circle cx="132" cy="87" r="3.5" fill="rgba(0,34,255,0.45)" />
      </svg>
    );
  }

  if (variant === 'glass-mid') {
    return (
      <svg className="hit-slab-svg" viewBox="0 0 180 120" fill="none" aria-hidden="true">
        <path
          d="M28 60 H72 V28 H118 M72 60 V92 H118 M118 28 H152 V60 H118 M118 92 H152 V60"
          stroke="rgba(17,17,17,0.28)"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M28 60 H72 V28 H118" stroke="#0022ff" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="28" cy="60" r="6" fill="#111111" />
        <circle cx="72" cy="60" r="6" fill="#0022ff" />
        <circle cx="118" cy="28" r="5" fill="#f5f5f5" stroke="#0022ff" strokeWidth="1.75" />
        <circle cx="118" cy="92" r="5" fill="#f5f5f5" stroke="rgba(17,17,17,0.45)" strokeWidth="1.5" />
        <circle cx="152" cy="60" r="6" fill="#111111" />
      </svg>
    );
  }

  if (variant === 'void-gate') {
    return (
      <svg className="hit-slab-svg" viewBox="0 0 180 120" fill="none" aria-hidden="true">
        {[24, 60, 96].map((y, i) => (
          <g key={y}>
            <rect x="14" y={y - 11} width="152" height="22" rx="5" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.12)" />
            <circle cx="30" cy={y} r="4.5" fill={i < 2 ? '#4ade80' : '#0022ff'} />
            <rect x="44" y={y - 3} width={i === 0 ? 78 : i === 1 ? 94 : 64} height="6" rx="3" fill="rgba(245,245,245,0.58)" />
            <rect x="146" y={y - 2.5} width="10" height="5" rx="2.5" fill="rgba(74,222,128,0.65)" />
          </g>
        ))}
      </svg>
    );
  }

  return (
    <svg className="hit-slab-svg" viewBox="0 0 180 120" fill="none" aria-hidden="true">
      <circle cx="90" cy="60" r="38" stroke="rgba(255,255,255,0.16)" strokeWidth="1.25" strokeDasharray="4 4" />
      <path d="M90 22 A38 38 0 0 1 128 60" stroke="#0022ff" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M90 98 A38 38 0 0 1 52 60" stroke="#4ade80" strokeWidth="2.25" strokeLinecap="round" />
      <circle cx="90" cy="22" r="4.5" fill="#0022ff" />
      <circle cx="128" cy="60" r="4" fill="#f5f5f5" />
      <circle cx="90" cy="98" r="4.5" fill="#4ade80" />
      <circle cx="52" cy="60" r="4" fill="#f5f5f5" />
      <path d="M18 18 H34 M18 18 V34 M162 18 H146 M162 18 V34 M18 102 H34 M18 102 V86 M162 102 H146 M162 102 V86" stroke="rgba(0,34,255,0.75)" strokeWidth="1.5" />
    </svg>
  );
}

export function HowITestSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const arenaRef = useRef<HTMLDivElement | null>(null);
  const captionRef = useRef<HTMLSpanElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const slabRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const pathRefs = useRef<(SVGPathElement | null)[]>([]);
  const dotRefs = useRef<(SVGCircleElement | null)[]>([]);
  const terminalRefs = useRef<(SVGCircleElement | null)[]>([]);
  const progressRef = useRef(0);
  const activeRef = useRef(-1);

  const [activeStage, setActiveStage] = useState(-1);
  const [hoveredStage, setHoveredStage] = useState<number | null>(null);
  const [isStaticLayout, setIsStaticLayout] = useState(false);

  const updateGeometry = useCallback((progress: number) => {
    const stageEl = stageRef.current;
    const arenaEl = arenaRef.current;
    const svgEl = svgRef.current;
    if (!stageEl || !arenaEl) return;

    const explosion = getExplosionFactor(progress);
    stageEl.style.setProperty('--hit-progress', progress.toFixed(4));
    stageEl.style.setProperty('--hit-explosion', explosion.toFixed(4));

    if (captionRef.current) {
      captionRef.current.textContent = getStageCaption(progress);
    }

    const nextActive = getActiveStageIndex(progress);
    if (nextActive !== activeRef.current) {
      activeRef.current = nextActive;
      setActiveStage(nextActive);
    }

    const arenaRect = arenaEl.getBoundingClientRect();
    const w = arenaRect.width || 1200;
    const h = arenaRect.height || 520;
    const cx = w * 0.5;
    const cy = h * 0.5;

    if (svgEl) {
      svgEl.setAttribute('viewBox', `0 0 ${w} ${h}`);
    }

    const isDesktop = window.matchMedia('(min-width: 960px)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const halfSlab = 140;

    // Fit scaled 280px slab cleanly inside arena height and center column width without crowding SYSTEM EXPOSED or side cards
    const centerWidthFit = Math.max(360, w - 680) / 425;
    const heightFit = h / 565;
    const isoScale = isDesktop ? Math.max(0.76, Math.min(1.06, centerWidthFit, heightFit)) : 1;
    stageEl.style.setProperty('--iso-scale', isoScale.toFixed(3));

    TEST_STAGES.forEach((stage, idx) => {
      const slabEl = slabRefs.current[idx];
      const cardEl = cardRefs.current[idx];
      const z = isDesktop && !reduced ? getLayerZ(idx, explosion) : isDesktop ? stage.staticZ : stage.mobileStaticZ;

      if (slabEl) {
        slabEl.style.setProperty('--slab-z', `${z.toFixed(2)}px`);
        slabEl.style.setProperty('--slab-static-z', `${isDesktop ? stage.staticZ : stage.mobileStaticZ}px`);
      }

      const reveal = isDesktop && !reduced ? getCardReveal(idx, progress) : 1;
      if (cardEl && isDesktop && !reduced) {
        const yOffset = (1 - reveal) * 18;
        cardEl.style.opacity = reveal.toFixed(3);
        cardEl.style.transform = `translate3d(0, ${yOffset.toFixed(2)}px, 0)`;
      }

      // Leader geometry matched to exact orthographic slab corners
      if (isDesktop && !reduced && cardEl) {
        const pathEl = pathRefs.current[idx];
        const dotEl = dotRefs.current[idx];
        const termEl = terminalRefs.current[idx];
        const cardRect = cardEl.getBoundingClientRect();

        const isLeft = stage.side === 'left';
        const anchorLocal = isLeft
          ? projectIsometricPoint(-halfSlab, -halfSlab, z)
          : projectIsometricPoint(halfSlab, halfSlab, z);
        const sx = cx + anchorLocal.x * isoScale;
        const sy = cy + anchorLocal.y * isoScale;

        const tx = isLeft ? cardRect.right - arenaRect.left : cardRect.left - arenaRect.left;
        const ty = cardRect.top - arenaRect.top + cardRect.height * 0.5;
        const gap = Math.abs(sx - tx);
        const elbowOffset = isLeft ? -Math.min(64, gap * 0.45) : Math.min(64, gap * 0.45);
        const ex = sx + elbowOffset;

        const d = `M ${sx.toFixed(1)} ${sy.toFixed(1)} L ${ex.toFixed(1)} ${sy.toFixed(1)} L ${ex.toFixed(1)} ${ty.toFixed(1)} L ${tx.toFixed(1)} ${ty.toFixed(1)}`;
        const lineOpacity = Math.max(0, Math.min(1, reveal * 1.15));

        if (pathEl) {
          pathEl.setAttribute('d', d);
          pathEl.style.opacity = lineOpacity.toFixed(3);
          const length = pathEl.getTotalLength?.() || 200;
          pathEl.style.strokeDasharray = `${length}`;
          pathEl.style.strokeDashoffset = `${(length * (1 - reveal)).toFixed(2)}`;
        }
        if (dotEl) {
          dotEl.setAttribute('cx', sx.toFixed(1));
          dotEl.setAttribute('cy', sy.toFixed(1));
          dotEl.style.opacity = explosion.toFixed(3);
        }
        if (termEl) {
          termEl.setAttribute('cx', tx.toFixed(1));
          termEl.setAttribute('cy', ty.toFixed(1));
          termEl.style.opacity = lineOpacity.toFixed(3);
        }
      }
    });
  }, []);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const stageEl = stageRef.current;
    const arenaEl = arenaRef.current;
    if (!sectionEl || !stageEl || !arenaEl) return;

    const mm = gsap.matchMedia();

    const applyStaticState = () => {
      setIsStaticLayout(true);
      progressRef.current = 1;
      updateGeometry(1);
    };

    mm.add(
      {
        isDesktop: '(min-width: 960px)',
        reduceMotion: '(prefers-reduced-motion: reduce)',
      },
      (context) => {
        const { isDesktop, reduceMotion } = context.conditions ?? {};
        if (!isDesktop || reduceMotion) {
          applyStaticState();
          return undefined;
        }

        setIsStaticLayout(false);
        updateGeometry(0);

        const st = ScrollTrigger.create({
          trigger: sectionEl,
          start: 'top top',
          end: '+=220%',
          pin: stageEl,
          pinSpacing: true,
          scrub: 0.45,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            progressRef.current = self.progress;
            updateGeometry(self.progress);
          },
          onRefresh: (self) => {
            progressRef.current = self.progress;
            updateGeometry(self.progress);
          },
        });

        const resizeObserver = new ResizeObserver(() => {
          updateGeometry(progressRef.current);
          ScrollTrigger.refresh();
        });
        resizeObserver.observe(arenaEl);

        return () => {
          resizeObserver.disconnect();
          st.kill();
        };
      },
    );

    return () => {
      mm.revert();
    };
  }, [updateGeometry]);

  const highlightedStage = hoveredStage !== null ? hoveredStage : activeStage;

  const leftStages = TEST_STAGES.filter((s) => s.side === 'left');
  const rightStages = TEST_STAGES.filter((s) => s.side === 'right');

  const renderCard = (stage: TestStage, idx: number) => {
    const isHighlighted = highlightedStage === idx;
    return (
      <button
        key={stage.id}
        ref={(node) => {
          cardRefs.current[idx] = node;
        }}
        type="button"
        onMouseEnter={() => setHoveredStage(idx)}
        onMouseLeave={() => setHoveredStage(null)}
        onFocus={() => setHoveredStage(idx)}
        onBlur={() => setHoveredStage(null)}
        className={`hit-card ${isHighlighted ? 'is-highlighted' : ''}`}
      >
        <div className="hit-card-head">
          <span className="hit-card-num">{stage.index}</span>
          <h3 className="hit-card-title">{stage.title}</h3>
        </div>
        <p className="hit-card-desc">{stage.description}</p>
        <div className="hit-card-meta">
          {stage.meta.map((item, metaIdx) => (
            <span key={item} className="inline-flex items-center gap-1.5">
              {metaIdx > 0 ? (
                <span className="hit-meta-sep" aria-hidden="true">
                  ·
                </span>
              ) : null}
              <span>{item}</span>
            </span>
          ))}
        </div>
      </button>
    );
  };

  return (
    <section
      ref={sectionRef}
      id="how-i-test"
      aria-labelledby="how-i-test-heading"
      data-active-stage={highlightedStage}
      data-static={isStaticLayout ? 'true' : 'false'}
      className={`hit-section ${isStaticLayout ? 'is-static' : ''}`}
    >
      <div ref={stageRef} className="hit-pin-stage">
        <div className="hit-inner">
          <header className="hit-header">
            <p className="hit-kicker">
              <span className="hit-kicker-rule" aria-hidden="true" />
              <span>QA Process</span>
              <span className="hit-kicker-rule" aria-hidden="true" />
            </p>
            <h2 id="how-i-test-heading" className="hit-title">
              How I Test
            </h2>
            <p className="hit-subtitle">
              A four-layer verification core that separates risk triage, state coverage, release gates, and feedback into repeatable engineering steps.
            </p>
            <div className="hit-progress-wrap" aria-hidden="true">
              <div className="hit-progress-track">
                <div className="hit-progress-fill" />
              </div>
              <span ref={captionRef} className="hit-progress-caption">
                Core assembled
              </span>
            </div>
          </header>

          <div ref={arenaRef} className="hit-arena">
            {/* Dynamic SVG leader overlay matching isometric corner math */}
            <svg ref={svgRef} className="hit-leaders-svg" aria-hidden="true">
              {TEST_STAGES.map((stage, idx) => {
                const isActive = highlightedStage === idx;
                return (
                  <g key={stage.id}>
                    <path
                      ref={(node) => {
                        pathRefs.current[idx] = node;
                      }}
                      className={`hit-leader-path ${isActive ? 'is-active' : ''}`}
                    />
                    <circle
                      ref={(node) => {
                        dotRefs.current[idx] = node;
                      }}
                      r="3.5"
                      className={`hit-leader-dot ${isActive ? 'is-active' : ''}`}
                    />
                    <circle
                      ref={(node) => {
                        terminalRefs.current[idx] = node;
                      }}
                      r="3"
                      className={`hit-leader-terminal ${isActive ? 'is-active' : ''}`}
                    />
                  </g>
                );
              })}
            </svg>

            {/* Left column: 01 & 02 */}
            <div className="hit-col hit-col--left">
              {leftStages.map((stage, i) => renderCard(stage, i))}
            </div>

            {/* Center: Exploded 4-layer isometric glass & void slab core */}
            <div className="hit-core-slot" role="img" aria-label="Exploded four-layer isometric QA process diagram">
              <div className="hit-iso-scene">
                <div className="hit-core-shadow" aria-hidden="true" />
                <div className="hit-axis-guide" aria-hidden="true" />

                {TEST_STAGES.slice()
                  .reverse()
                  .map((stage) => {
                    const originalIdx = TEST_STAGES.findIndex((s) => s.id === stage.id);
                    const isHighlighted = highlightedStage === originalIdx;
                    return (
                      <div
                        key={stage.id}
                        ref={(node) => {
                          slabRefs.current[originalIdx] = node;
                        }}
                        style={
                          {
                            '--slab-static-z': `${stage.staticZ}px`,
                          } as React.CSSProperties
                        }
                        className={`hit-slab hit-slab--${stage.slabVariant} ${isHighlighted ? 'is-highlighted' : ''}`}
                      >
                        <div className="hit-slab-extrude hit-slab-extrude--2" aria-hidden="true" />
                        <div className="hit-slab-extrude hit-slab-extrude--1" aria-hidden="true" />
                        <div className="hit-slab-face">
                          <div className="hit-slab-label">
                            <span className="hit-slab-idx">{stage.index}</span>
                            <span>{stage.layerLabel}</span>
                          </div>
                          <SlabSchematic variant={stage.slabVariant} />
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>

            {/* Right column: 03 & 04 */}
            <div className="hit-col hit-col--right">
              {rightStages.map((stage, i) => renderCard(stage, i + 2))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
