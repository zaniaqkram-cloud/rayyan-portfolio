"use client";

import * as React from "react";
import { LiquidGlassLogoReveal } from "@/components/ui/liquid-glass-logo-reveal";
import { RayyanMonogram } from "@/components/Brand/rayyan-monogram";

interface LiquidGlassPreloaderProps {
  children: React.ReactNode;
  /** Surface polarity matching the initial fold */
  look?: "light" | "dark";
  /** Total preloader hold before fading out (ms) */
  durationMs?: number;
}

export function LiquidGlassPreloader({
  children,
  look = "light",
  durationMs = 2600,
}: LiquidGlassPreloaderProps) {
  const [dismissed, setDismissed] = React.useState(false);
  const [fading, setFading] = React.useState(false);
  const [svgMarkup, setSvgMarkup] = React.useState<string>("/Fevicon.svg");
  const hostRef = React.useRef<HTMLDivElement | null>(null);

  // Grab the exact monogram SVG markup so the WebGL2 SDF engine renders Rayyan's "R"
  React.useEffect(() => {
    const svg = hostRef.current?.querySelector("svg");
    if (svg) {
      setSvgMarkup(svg.outerHTML);
    }
  }, []);

  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDismissed(true);
      return;
    }

    const fadeTimer = window.setTimeout(() => setFading(true), durationMs);
    const doneTimer = window.setTimeout(() => setDismissed(true), durationMs + 520);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [durationMs]);

  return (
    <>
      {/* Hidden reference host to serialize RayyanMonogram with exact casing */}
      <div className="sr-only" aria-hidden="true" ref={hostRef}>
        <RayyanMonogram />
      </div>

      {!dismissed && (
        <div
          role="status"
          aria-label="Loading Rayyan Rao portfolio"
          className={[
            "fixed inset-0 z-50 flex items-center justify-center transition-opacity duration-500 ease-out",
            look === "light" ? "bg-[#f5f5f5]" : "bg-[#111111]",
            fading ? "opacity-0 pointer-events-none" : "opacity-100",
          ].join(" ")}
        >
          <div className="w-[260px] sm:w-[320px] aspect-square">
            <LiquidGlassLogoReveal
              logo={svgMarkup}
              look={look}
              className="w-full h-full"
            />
          </div>
        </div>
      )}

      {children}
    </>
  );
}