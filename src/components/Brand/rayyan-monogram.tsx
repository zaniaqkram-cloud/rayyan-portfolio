import type { SVGProps } from "react";

type RayyanMonogramProps = SVGProps<SVGSVGElement>;

export function RayyanMonogram({ className, ...props }: RayyanMonogramProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      {/* Replace with the paths from Primary Logo.svg, using currentColor */}
    </svg>
  );
}
