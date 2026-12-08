import Image from "next/image";
import { cn } from "@/lib/utils";

interface SlantedImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  /** Lado que recebe o corte diagonal, inspirado nos traços do "V" do logotipo. */
  slant?: "left" | "right";
  preload?: boolean;
  className?: string;
}

const CLIP_PATHS: Record<NonNullable<SlantedImageProps["slant"]>, string> = {
  left: "[clip-path:polygon(14%_0,100%_0,100%_100%,0_100%)]",
  right: "[clip-path:polygon(0_0,100%_0,86%_100%,0_100%)]",
};

/**
 * Fotografia com recorte diagonal e uma faixa laranja deslocada atrás.
 * Elemento gráfico recorrente da identidade digital (Hero e Sobre).
 */
const SlantedImage = ({
  src,
  alt,
  width,
  height,
  sizes,
  slant = "left",
  preload = false,
  className,
}: SlantedImageProps) => (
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
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      preload={preload}
      className={cn(
        "relative aspect-[16/11] w-full object-cover",
        CLIP_PATHS[slant],
      )}
    />
  </div>
);

export default SlantedImage;
