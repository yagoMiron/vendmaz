import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

interface BrandMarkProps {
  className?: string;
  /** Desenha os traços ao carregar. */
  animated?: boolean;
}

/*
 * Composição geométrica "V" + "M" inspirada no símbolo da marca: chevrons
 * encaixados e degraus. É um elemento decorativo, não substitui o logotipo.
 */
const BRAND_PATHS = {
  outer: "M0 0 L120 210 L240 0",
  middle: "M52 0 L120 118 L188 0",
  inner: "M96 0 L120 42 L144 0",
  stepsLeft: "M280 210 V0 L350 120",
  stepsRight: "M350 120 L420 0 V210",
} as const;

const BrandMark = ({ className, animated = true }: BrandMarkProps) => (
  <svg
    viewBox="-8 -8 436 226"
    fill="none"
    strokeLinejoin="miter"
    aria-hidden="true"
    focusable="false"
    className={cn("pointer-events-none", className)}
  >
    <g stroke="#f36b21" strokeWidth="14" strokeOpacity="0.55">
      {(["outer", "middle", "inner"] as const).map((key, index) => (
        <path
          key={key}
          d={BRAND_PATHS[key]}
          pathLength={1}
          className={animated ? "draw-in" : undefined}
          style={{ "--draw-delay": `${index * 220}ms` } as CSSProperties}
        />
      ))}
    </g>
    <g stroke="#ffffff" strokeWidth="14" strokeOpacity="0.14">
      {(["stepsLeft", "stepsRight"] as const).map((key, index) => (
        <path
          key={key}
          d={BRAND_PATHS[key]}
          pathLength={1}
          className={animated ? "draw-in" : undefined}
          style={{ "--draw-delay": `${700 + index * 250}ms` } as CSSProperties}
        />
      ))}
    </g>
  </svg>
);

export default BrandMark;
