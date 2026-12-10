import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  id: string;
  title: string;
  description?: ReactNode;
  /** `dark` para seções com fundo azul-marinho. */
  tone?: "light" | "dark";
  className?: string;
}

/** Título de seção (h2) com descrição opcional. O `id` liga a seção via aria-labelledby. */
const SectionHeading = ({
  id,
  title,
  description,
  tone = "light",
  className,
}: SectionHeadingProps) => (
  <div className={cn("max-w-2xl", className)}>
    <span
      aria-hidden="true"
      className="mb-4 block h-1 w-12 -skew-x-[24deg] bg-brand-orange"
    />
    <h2
      id={id}
      className={cn(
        "text-section",
        tone === "dark" ? "text-white" : "text-brand-navy",
      )}
    >
      {title}
    </h2>
    {description && (
      <p
        className={cn(
          "mt-4 text-[1.0625rem] leading-relaxed",
          tone === "dark" ? "text-white/75" : "text-text/80",
        )}
      >
        {description}
      </p>
    )}
  </div>
);

export default SectionHeading;
