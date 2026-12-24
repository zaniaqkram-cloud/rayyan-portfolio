"use client";

import { useState } from "react";
import { ProjectCard01 } from "./project-card-01";
import "./project-card-01.css";

export function FeaturedProjectsSection() {
  const [briefIds, setBriefIds] = useState<string[]>([]);
  const [inspectedId, setInspectedId] = useState<string | null>(null);

  const toggleBrief = (id: string) => {
    setBriefIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative px-4 py-20 md:px-10"
    >
      <div className="mx-auto max-w-[1209px]">
        <header className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2
              id="projects-heading"
              className="font-['Montserrat',sans-serif] text-4xl font-bold tracking-tight text-white md:text-6xl"
            >
              Featured Projects
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#dfe4ff]/75">
            Verification scope, state guards, and release discipline across
            production builds.
          </p>
        </header>

        <ProjectCard01
          isInBrief={briefIds.includes("pohonch-safe-driving-game")}
          onToggleBrief={toggleBrief}
          onInspectScope={(id) => setInspectedId(id)}
        />

        {inspectedId ? (
          <div className="mt-4 rounded-xl border border-[#dfe4ff]/20 bg-[#0b0f21]/90 p-4 text-sm text-[#dfe4ff]">
            Inspecting QA scope for <strong>{inspectedId}</strong> — hazard
            triggers, scoring states, smoke gates, and regression coverage.
          </div>
        ) : null}
      </div>
    </section>
  );
}