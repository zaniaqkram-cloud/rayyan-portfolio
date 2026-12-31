import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { clamp01, getActiveSkillIndex } from './iso-math';
import { SKILLS_ALL, type SkillItem } from './skills-data';
import {
  DeployPipeline,
  LoupeVisual,
  RiffleVisual,
  SettleVisual,
  SlowVisual,
  TerrainVisual,
} from './visuals/qa-isometric-visuals';
import './skills-qa-systems.css';

gsap.registerPlugin(ScrollTrigger);

function renderVisual(visual: SkillItem['visual']) {
  switch (visual) {
    case 'terrain':
      return <TerrainVisual />;
    case 'settle':
      return <SettleVisual />;
    case 'riffle':
      return <RiffleVisual />;
    case 'loupe':
      return <LoupeVisual />;
    case 'slow':
      return <SlowVisual />;
    case 'queue':
      return <DeployPipeline />;
  }
}

export function SkillsQaSystemsSection({
  items = SKILLS_ALL,
}: {
  items?: readonly SkillItem[];
}) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const activeRef = useRef(0);
  const canHoverTiltRef = useRef(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const syncProgress = useCallback(
    (progress: number) => {
      const stageEl = stageRef.current;
      if (!stageEl) return;
      stageEl.style.setProperty('--sqs-progress', progress.toFixed(4));
      const next = getActiveSkillIndex(progress, items.length);
      if (next !== activeRef.current) {
        activeRef.current = next;
        setActiveIndex(next);
      }
    },
    [items.length],
  );

  useEffect(() => {
    const mqDesktop = window.matchMedia('(min-width: 960px)');
    const mqMotion = window.matchMedia('(prefers-reduced-motion: no-preference)');
    const updateTiltFlag = () => {
      canHoverTiltRef.current = mqDesktop.matches && mqMotion.matches;
    };
    updateTiltFlag();
    mqDesktop.addEventListener('change', updateTiltFlag);
    mqMotion.addEventListener('change', updateTiltFlag);
    return () => {
      mqDesktop.removeEventListener('change', updateTiltFlag);
      mqMotion.removeEventListener('change', updateTiltFlag);
    };
  }, []);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const stageEl = stageRef.current;
    const trackEl = trackRef.current;
    if (!sectionEl || !stageEl || !trackEl) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: '(min-width: 960px)',
        reduceMotion: '(prefers-reduced-motion: reduce)',
      },
      (context) => {
        const { isDesktop, reduceMotion } = context.conditions ?? {};
        if (!isDesktop || reduceMotion) {
          gsap.set(trackEl, { clearProps: 'transform' });
          syncProgress(0);
          return undefined;
        }

        const getScrollDistance = () => Math.max(0, trackEl.scrollWidth - stageEl.clientWidth);

        const tween = gsap.to(trackEl, {
          x: () => -getScrollDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: sectionEl,
            start: 'top top',
            end: () => `+=${Math.max(window.innerHeight * 2.2, getScrollDistance() * 1.1)}`,
            pin: stageEl,
            pinSpacing: true,
            scrub: 0.45,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              syncProgress(self.progress);
            },
            onRefresh: (self) => {
              syncProgress(self.progress);
            },
          },
        });

        triggerRef.current = tween.scrollTrigger ?? null;
        syncProgress(0);

        let cancelled = false;
        document.fonts?.ready?.then(() => {
          if (!cancelled) ScrollTrigger.refresh();
        });

        return () => {
          cancelled = true;
          triggerRef.current = null;
          tween.scrollTrigger?.kill();
          tween.kill();
        };
      },
    );

    return () => {
      mm.revert();
    };
  }, [syncProgress, items.length]);

  const handleCardPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!canHoverTiltRef.current || e.pointerType === 'touch') return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const mx = clamp01((e.clientX - rect.left) / rect.width);
    const my = clamp01((e.clientY - rect.top) / rect.height);
    const rx = (0.5 - my) * 3.2;
    const ry = (mx - 0.5) * 3.6;
    el.setAttribute('data-hovered', 'true');
    el.style.setProperty('--mx', mx.toFixed(3));
    el.style.setProperty('--my', my.toFixed(3));
    el.style.setProperty('--hover', '1');
    el.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
    el.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
  };

  const handleCardPointerLeave = (e: React.PointerEvent<HTMLElement>) => {
    const el = e.currentTarget;
    el.removeAttribute('data-hovered');
    el.style.setProperty('--hover', '0');
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
    el.style.setProperty('--mx', '0.5');
    el.style.setProperty('--my', '0.5');
  };

  const jumpToCard = (idx: number) => {
    const st = triggerRef.current;
    if (!st) return;
    const ratio = items.length > 1 ? idx / (items.length - 1) : 0;
    const targetY = st.start + (st.end - st.start) * ratio;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const totalLabel = String(items.length).padStart(2, '0');
  const activeLabel = String(activeIndex + 1).padStart(2, '0');

  return (
    <section
      ref={sectionRef}
      id="skills-qa-systems"
      aria-labelledby="skills-qa-systems-heading"
      data-active-skill={activeIndex}
      className="sqs-section"
    >
      <div ref={stageRef} className="sqs-pin-stage">
        <header className="sqs-header">
          <div>
            <p className="sqs-kicker">Core Capabilities · 01–{totalLabel}</p>
            <h2 id="skills-qa-systems-heading" className="sqs-title">
              Skills &amp; QA Systems
            </h2>
          </div>
          <p className="sqs-subtitle">
            Structured verification disciplines spanning risk modeling, boundary coverage, API inspection, and repeatable release execution.
          </p>
        </header>

        <div className="sqs-track-viewport">
          <div ref={trackRef} className="sqs-track">
            {items.map((item, idx) => (
              <article
                key={item.id}
                onPointerMove={handleCardPointerMove}
                onPointerLeave={handleCardPointerLeave}
                className={`sqs-card ${idx === activeIndex ? 'is-active' : ''}`}
              >
                <div className="sqs-card-body">
                  <div className="sqs-card-top">
                    <span className="sqs-card-index">{item.index}</span>
                    <span className="sqs-card-tag">{item.tag}</span>
                  </div>
                  <div className="sqs-card-copy">
                    <h3 className="sqs-card-title">{item.title}</h3>
                    <p className="sqs-card-scope">{item.scope}</p>
                  </div>
                </div>
                <div className="sqs-card-visual-pane">
                  {renderVisual(item.visual)}
                </div>
              </article>
            ))}
          </div>
        </div>

        <footer className="sqs-footer-bar" aria-label="Skills track progress">
          <nav className="sqs-index-nav" aria-label="Jump to capability">
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-current={idx === activeIndex ? 'true' : undefined}
                onClick={() => jumpToCard(idx)}
                className="sqs-index-btn"
              >
                <span>{item.index}</span>
              </button>
            ))}
          </nav>

          <div className="sqs-progress-rail" aria-hidden="true">
            <div className="sqs-progress-fill" />
          </div>

          <span className="sqs-counter">
            {activeLabel} / {totalLabel}
          </span>
        </footer>
      </div>
    </section>
  );
}
