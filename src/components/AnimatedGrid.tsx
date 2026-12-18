import * as React from "react";

export interface AnimatedGridProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Base grid cell size in pixels. */
  size?: number;
  /** Line color (any CSS color). */
  color?: string;
  /** Accent color for the ambient glow (any CSS color). */
  accent?: string;
  /** Overall opacity of the grid lines (0–1). */
  opacity?: number;
  /** Radial mask so the grid fades toward the edges. */
  fade?: boolean;
}

function joinClasses(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export function AnimatedGrid({
  size = 36,
  color = "var(--color-border, rgba(17, 17, 17, 0.11))",
  accent = "var(--color-accent, #0022ff)",
  opacity = 0.65,
  fade = true,
  className,
  style,
  ...props
}: AnimatedGridProps) {
  const uid = React.useId().replace(/[^a-zA-Z0-9]/g, "");
  const cls = `mk-grid-${uid}`;
  const major = size * 4;

  const css = `
.${cls}::before,
.${cls}::after { content: ""; position: absolute; inset: -${major}px; }
.${cls}::before {
  background-image:
    linear-gradient(to right, ${color} 1px, transparent 1px),
    linear-gradient(to bottom, ${color} 1px, transparent 1px);
  background-size: ${size}px ${size}px;
  opacity: ${opacity * 0.7};
  animation: ${cls}-drift 26s linear infinite;
  will-change: background-position;
}
.${cls}::after {
  background-image:
    linear-gradient(to right, color-mix(in oklab, ${accent} 22%, ${color}) 1.2px, transparent 1.2px),
    linear-gradient(to bottom, color-mix(in oklab, ${accent} 22%, ${color}) 1.2px, transparent 1.2px);
  background-size: ${major}px ${major}px;
  opacity: ${opacity * 0.6};
  animation: ${cls}-drift 26s linear infinite;
  will-change: background-position;
}
.${cls} > .${cls}-glow {
  position: absolute; inset: 0;
  background: radial-gradient(48% 48% at 28% 45%, color-mix(in oklab, ${accent} 9%, transparent), transparent 70%);
  animation: ${cls}-pulse 9s ease-in-out infinite;
  will-change: transform, opacity;
}
@keyframes ${cls}-drift {
  from { background-position: 0 0, 0 0; }
  to   { background-position: ${major}px ${major}px, ${major}px ${major}px; }
}
@keyframes ${cls}-pulse {
  0%, 100% { transform: scale(1); opacity: 0.7; }
  50%      { transform: scale(1.12); opacity: 1; }
}
@media (prefers-reduced-motion: reduce) {
  .${cls}::before, .${cls}::after, .${cls} > .${cls}-glow { animation: none; }
}
.${cls} > .${cls}-fc { display: none; }
@media (forced-colors: active) {
  .${cls}::before, .${cls}::after, .${cls} > .${cls}-glow { display: none; }
  .${cls} > .${cls}-fc {
    display: block; position: absolute; inset: 0;
    forced-color-adjust: none;
    background-image:
      linear-gradient(to right, CanvasText 1px, transparent 1px),
      linear-gradient(to bottom, CanvasText 1px, transparent 1px);
    background-size: ${major}px ${major}px;
    opacity: 0.3;
  }
}`.trim();

  return (
    <div
      aria-hidden="true"
      data-surface="dot-grid"
      className={joinClasses(
        "pointer-events-none absolute inset-0 overflow-hidden",
        cls,
        className,
      )}
      style={{
        ...(fade
          ? {
              WebkitMaskImage:
                "radial-gradient(ellipse at 35% 48%, #000 40%, transparent 82%)",
              maskImage:
                "radial-gradient(ellipse at 35% 48%, #000 40%, transparent 82%)",
            }
          : null),
        ...style,
      }}
      {...props}
    >
      <span className={`${cls}-glow`} />
      <span className={`${cls}-fc`} />
      <style dangerouslySetInnerHTML={{ __html: css }} />
    </div>
  );
}

export default AnimatedGrid;
