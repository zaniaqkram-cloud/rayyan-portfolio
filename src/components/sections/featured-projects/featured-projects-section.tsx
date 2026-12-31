"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { EXTERNAL_LINK_PROPS, SITE_LINKS } from "@/src/data/links";
import "./featured-projects.css";

export interface FeaturedProjectItem {
  id: string;
  index: string;
  title: string;
  role: string;
  domain: string;
  summary: string;
  scope: readonly string[];
  artifactLabel: string;
  href?: string;
  externalHref?: string;
  externalLabel?: string;
}

export const FEATURED_PROJECTS: readonly FeaturedProjectItem[] = [
  {
    id: "pohonch-safe-driving-game",
    index: "01",
    title: "POHONCH Safe Driving Game",
    role: "QA Verification · Hazard & Session States",
    domain: "Simulation",
    summary:
      "End-to-end functional and regression verification covering hazard triggers, scoring transitions, and build-to-build flow stability.",
    scope: ["Functional QA", "Regression", "Smoke Gates", "Test Strategy"],
    artifactLabel: "Plate 01 · Placeholder",
    href: "#contact",
  },
  {
    id: "q-hub",
    index: "02",
    title: "Q-HUB",
    role: "QA Verification · Workflow & Audit Integrity",
    domain: "Enterprise QA",
    summary:
      "Validation of role permissions, state guards, and release checklists across multi-step compliance workflows.",
    scope: ["RBAC Checks", "Integration", "Defect Triage", "Release Readiness"],
    artifactLabel: "Plate 02 · Placeholder",
    href: "#contact",
    externalHref: SITE_LINKS.qhub.href,
    externalLabel: SITE_LINKS.qhub.label,
  },
  {
    id: "vivamos-spanish",
    index: "03",
    title: "Vivamos Spanish",
    role: "QA Verification · Curriculum & State Reset",
    domain: "EdTech",
    summary:
      "Cross-flow verification for lesson progression, audio/prompt states, and clean recovery across elementary modules.",
    scope: ["Flow Testing", "Cross-Device", "Regression", "Edge Cases"],
    artifactLabel: "Plate 03 · Placeholder",
    href: "#contact",
    externalHref: SITE_LINKS.vivamos.href,
    externalLabel: SITE_LINKS.vivamos.label,
  },
  {
    id: "pohonch-fintech-app",
    index: "04",
    title: "POHONCH Fintech App",
    role: "QA Verification · Retry & Ledger Guards",
    domain: "FinTech",
    summary:
      "Targeted verification of idempotent actions, timeout fallbacks, error states, and reconciliation boundaries.",
    scope: ["API & State Guards", "Negative Testing", "Regression", "Audit Notes"],
    artifactLabel: "Plate 04 · Placeholder",
    href: "#contact",
  },
] as const;

export interface FeaturedProjectsSectionProps {
  projects?: readonly FeaturedProjectItem[];
  onInspectProject?: (projectId: string) => void;
}

export function FeaturedProjectsSection({
  projects = FEATURED_PROJECTS,
  onInspectProject,
}: FeaturedProjectsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement | null>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const rafRef = useRef<number | null>(null);
  const activeRef = useRef(0);

  const syncFromScroll = useCallback(() => {
    rafRef.current = null;
    const section = sectionRef.current;
    const els = itemRefs.current.filter(
      (el): el is HTMLDivElement => el !== null,
    );
    if (!section || els.length === 0) return;

    const vh = window.innerHeight || 1;
    const anchorY = vh * 0.5;
    const maxDist = vh * 0.62;

    let bestIdx = 0;
    let bestDist = Number.POSITIVE_INFINITY;

    els.forEach((el, idx) => {
      const rect = el.getBoundingClientRect();
      const centerY = rect.top + rect.height * 0.5;
      const dist = Math.abs(centerY - anchorY);
      const proximity = Math.max(0, Math.min(1, 1 - dist / maxDist));
      // Smooth ease-out curve for pop-in / settle
      const progress = proximity * proximity * (3 - 2 * proximity);
      el.style.setProperty("--fp-progress", progress.toFixed(3));

      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = idx;
      }
    });

    if (bestIdx !== activeRef.current) {
      activeRef.current = bestIdx;
      setActiveIndex(bestIdx);
    }
  }, []);

  useEffect(() => {
    const schedule = () => {
      if (rafRef.current !== null) return;
      rafRef.current = window.requestAnimationFrame(syncFromScroll);
    };

    syncFromScroll();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, [syncFromScroll, projects.length]);

  const active = projects[activeIndex] ?? projects[0];

  const scrollToProject = (idx: number) => {
    activeRef.current = idx;
    setActiveIndex(idx);
    const el = itemRefs.current[idx];
    if (!el) return;
    const isDesktop = window.matchMedia("(min-width: 961px)").matches;
    const rect = el.getBoundingClientRect();
    const top = isDesktop
      ? rect.top + window.scrollY - (window.innerHeight * 0.5 - rect.height * 0.5)
      : rect.top + window.scrollY - 110;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      id="projects"
      aria-labelledby="featured-projects-heading"
      className="fp-section"
    >
      <div className="fp-wrap">
        <header className="fp-header">
          <div>
            <p className="fp-eyebrow">Selected Work</p>
            <h2 id="featured-projects-heading" className="fp-title">
              Featured Projects
            </h2>
          </div>
          <p className="fp-lead">
            Sticky case-study index paired with vertical plate slots—built on a
            white ground to separate cleanly from the About section.
          </p>
        </header>

        <div className="fp-grid">
          <aside className="fp-rail" aria-label="Active project details">
            <div className="fp-rail-top">
              <span className="fp-index">{active.index}</span>
              <span className="fp-domain">{active.domain}</span>
            </div>

            <h3 className="fp-active-title">{active.title}</h3>
            <p className="fp-active-role">{active.role}</p>
            <p className="fp-active-summary">{active.summary}</p>

            <ul className="fp-tags" aria-label="Verification areas">
              {active.scope.map((item) => (
                <li key={item} className="fp-tag">
                  {item}
                </li>
              ))}
            </ul>

            <div className="fp-links">
              <button
                type="button"
                onClick={() => onInspectProject?.(active.id)}
                className="fp-link"
              >
                <span>Inspect QA notes</span>
                <span className="fp-link-arrow" aria-hidden="true">
                  ↗
                </span>
              </button>
              {active.externalHref && active.externalLabel ? (
                <a
                  href={active.externalHref}
                  {...EXTERNAL_LINK_PROPS}
                  className="fp-link fp-link-external"
                >
                  <span>{active.externalLabel}</span>
                  <span className="fp-link-arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              ) : active.href ? (
                <a href={active.href} className="fp-link">
                  <span>Discuss scope</span>
                  <span className="fp-link-arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              ) : null}
            </div>

            <nav className="fp-selector" aria-label="Jump to project">
              {projects.map((project, idx) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => scrollToProject(idx)}
                  aria-current={idx === activeIndex ? "true" : undefined}
                  className="fp-selector-btn"
                >
                  <span className="fp-selector-num">{project.index}</span>
                  <span>{project.title}</span>
                </button>
              ))}
            </nav>
          </aside>

          <div className="fp-stack">
            {projects.map((project, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={project.id}
                  ref={(node) => {
                    itemRefs.current[idx] = node;
                  }}
                  data-index={idx}
                  className={`fp-plate-item ${isActive ? "is-active" : ""}`}
                >
                  <div className="fp-mobile-head">
                    <span className="fp-mobile-num">{project.index}</span>
                    <div>
                      <div className="fp-mobile-title">{project.title}</div>
                      <div className="fp-mobile-role">{project.role}</div>
                    </div>
                  </div>

                  <div
                    className="fp-blue-box"
                    role={project.externalHref ? 'group' : 'img'}
                    aria-label={
                      project.externalHref
                        ? `${project.title} project plate`
                        : `${project.title} placeholder visual`
                    }
                  >
                    <div className="fp-blue-box-meta">
                      <span>{project.index}</span>
                      <span>{project.domain}</span>
                    </div>
                    <div className="fp-blue-box-title">{project.title}</div>
                    <div className="fp-blue-box-foot">
                      <span>{project.artifactLabel}</span>
                      {project.externalHref && project.externalLabel ? (
                        <a
                          href={project.externalHref}
                          {...EXTERNAL_LINK_PROPS}
                          className="fp-plate-link"
                        >
                          <span>{project.externalLabel}</span>
                          <span aria-hidden="true">↗</span>
                        </a>
                      ) : (
                        <span>Ready for swap</span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
