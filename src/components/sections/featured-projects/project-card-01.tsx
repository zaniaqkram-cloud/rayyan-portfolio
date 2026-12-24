"use client";

import { useState, type ReactNode } from "react";

export interface ProjectCard01Props {
  /** Optional interactive hardware bench (e.g. <DeployPipeline />). Falls back to a lightweight schematic. */
  benchVisual?: ReactNode;
  /** Called when the user toggles this project in the shortlist/brief bar. */
  onToggleBrief?: (projectId: string) => void;
  isInBrief?: boolean;
  /** Optional callback to open a QA scope / test-plan drawer. */
  onInspectScope?: (projectId: string) => void;
  /** Controls fade-in / fade-out state when switching plates. */
  isVisible?: boolean;
  className?: string;
}

const QA_SKILLS = [
  "Functional Testing",
  "Regression",
  "Smoke Testing",
  "Integration",
  "Agile",
  "Test Plan & Strategy",
] as const;

const FLOW_STEPS = [
  { id: "input", label: "Driver Input", state: "READY" },
  { id: "hazard", label: "Hazard Trigger", state: "GUARDED" },
  { id: "sync", label: "Session Sync", state: "VERIFIED" },
] as const;

export function ProjectCard01({
  benchVisual,
  onToggleBrief,
  isInBrief = false,
  onInspectScope,
  isVisible = true,
  className = "",
}: ProjectCard01Props) {
  const [activeNode, setActiveNode] = useState<number>(1);

  return (
    <article
      data-project="pohonch-safe-driving-game"
      data-index="0"
      className={`qa-plate ${isVisible ? "is-visible" : "is-fading"} ${className}`}
    >
      <div className="qa-plate_inner">
        {/* Left Pane: Index, Domain, Brief & Actions */}
        <div className="qa-plate_info">
          <div className="qa-plate_top">
            <span className="qa-plate_num" aria-hidden="true">
              01
            </span>
            <span className="qa-plate_group">Interactive Simulation · QA</span>
          </div>

          <h3 className="qa-plate_name">POHONCH Safe Driving Game</h3>
          <p className="qa-plate_sub">Hazard states &amp; release stability</p>

          <p className="qa-plate_desc">
            End-to-end functional and regression verification for a
            scenario-based driving game—validating hazard triggers, scoring
            logic, session state transitions, and frame-to-flow stability
            across builds.
          </p>

          <ul className="qa-plate_tags" aria-label="QA focus areas">
            {QA_SKILLS.map((skill) => (
              <li key={skill} className="qa-plate_tag">
                {skill}
              </li>
            ))}
          </ul>

          <div className="qa-plate_meta">
            <div>
              <span className="qa-plate_meta-label">Verification Scope</span>
              <span className="qa-plate_meta-value">
                Smoke gates · Regression · SDLC/STLC
              </span>
            </div>
          </div>

          <div className="qa-plate_actions">
            <button
              type="button"
              onClick={() => onToggleBrief?.("pohonch-safe-driving-game")}
              className={`qa-btn is-ghost ${isInBrief ? "is-selected" : ""}`}
              aria-pressed={isInBrief}
            >
              <span>{isInBrief ? "In QA Brief" : "+ Add to Brief"}</span>
              <span className="qa-btn_sep" aria-hidden="true" />
              <ArrowIcon className="qa-btn_arrow" />
            </button>

            <button
              type="button"
              onClick={() => onInspectScope?.("pohonch-safe-driving-game")}
              className="qa-btn is-light"
            >
              <span>Inspect Scope</span>
              <span className="qa-btn_sep is-dark" aria-hidden="true" />
              <ArrowIcon className="qa-btn_arrow" />
            </button>
          </div>
        </div>

        {/* Right Pane: Spotlight + Dot-Grid Bench */}
        <div className="qa-plate_bench">
          <div className="qa-plate_spot" aria-hidden="true" />
          <div className="qa-plate_dots" aria-hidden="true" />

          <div className="qa-plate_stage">
            {benchVisual ? (
              benchVisual
            ) : (
              <div
                className="qa-schematic"
                role="group"
                aria-label="POHONCH Safe Driving Game QA state schematic"
              >
                <div className="qa-schematic_header">
                  <span className="qa-schematic_dot" aria-hidden="true" />
                  <span>STATE GUARD · DRIVING LOOP</span>
                </div>

                <div className="qa-schematic_lanes">
                  {FLOW_STEPS.map((step, idx) => {
                    const isActive = activeNode === idx;
                    return (
                      <button
                        key={step.id}
                        type="button"
                        onClick={() => setActiveNode(idx)}
                        className={`qa-node ${isActive ? "is-active" : ""}`}
                      >
                        <span className="qa-node_index">0{idx + 1}</span>
                        <span className="qa-node_title">{step.label}</span>
                        <span className="qa-node_state">{step.state}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="qa-schematic_footer">
                  <span>BUILD → TEST → ROLLBACK GUARD</span>
                  <span>NO SYNTHETIC KPIs</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M5.5 14.5L14.5 5.5M14.5 5.5H7M14.5 5.5V13"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}