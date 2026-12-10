import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type Slant = "left" | "right";

interface SlantedFrameProps {
  /** Lado que recebe o corte diagonal, inspirado nos traços do "V" do logotipo. */
  slant?: Slant;
  children: ReactNode;
  className?: string;
}

const CLIP_PATHS: Record<Slant, string> = {
  left: "[clip-path:polygon(14%_0,100%_0,100%_100%,0_100%)]",
  right: "[clip-path:polygon(0_0,100%_0,86%_100%,0_100%)]",
};

/**
 * Moldura com recorte diagonal e uma faixa laranja deslocada atrás.
 * Elemento gráfico recorrente da identidade digital.
 */
const SlantedFrame = ({ slant = "left", children, className }: SlantedFrameProps) => (
  <div className={cn("relative", className)}>
    <div
      aria-hidden="true"
      className={cn(
        "absolute inset-0 translate-y-3 bg-brand-orange sm:translate-y-4",
        slant === "left"
          ? "-translate-x-3 sm:-translate-x-4"
          : "translate-x-3 sm:translate-x-4",
        CLIP_PATHS[slant],
      )}
    />
    <div className={cn("relative aspect-[16/11] overflow-hidden", CLIP_PATHS[slant])}>
      {children}
    </div>
  </div>
);

export default SlantedFrame;
