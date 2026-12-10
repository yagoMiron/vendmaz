import { cn } from "@/lib/utils";

interface PatternProps {
  /** `dark` para fundos azul-marinho, `light` para fundos claros. */
  tone?: "dark" | "light";
  /** Lado em que o padrão aparece com força; some em direção ao lado oposto. */
  fade?: "left" | "right" | "bottom" | "top";
  className?: string;
}

const FADE_MASKS: Record<NonNullable<PatternProps["fade"]>, string> = {
  left: "[mask-image:linear-gradient(to_right,black,transparent_65%)]",
  right: "[mask-image:linear-gradient(to_left,black,transparent_65%)]",
  bottom: "[mask-image:linear-gradient(to_top,black,transparent_70%)]",
  top: "[mask-image:linear-gradient(to_bottom,black,transparent_70%)]",
};

/** Padrão decorativo de chevrons "V" da marca. Ocupa o elemento pai (posição relativa). */
const Pattern = ({ tone = "dark", fade = "right", className }: PatternProps) => (
  <div
    aria-hidden="true"
    className={cn(
      "pointer-events-none absolute inset-0",
      tone === "dark" ? "pattern-v-dark" : "pattern-v-light",
      FADE_MASKS[fade],
      className,
    )}
  />
);

export default Pattern;
