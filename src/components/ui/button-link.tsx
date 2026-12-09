import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "whatsapp" | "inverse";
export type ButtonSize = "md" | "lg";

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Abre em nova aba com `rel="noopener noreferrer"`. */
  external?: boolean;
  icon?: ReactNode;
  children: ReactNode;
}

const BASE_CLASSES =
  "inline-flex items-center justify-center gap-2 rounded-control border font-semibold whitespace-nowrap transition-colors duration-150 active:translate-y-px";

// Contrastes verificados (WCAG AA): primary 5,3:1 · whatsapp 8,1:1 · secondary 15:1.
const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "border-brand-orange bg-brand-orange text-brand-navy hover:border-brand-orange-hover hover:bg-brand-orange-hover",
  secondary:
    "border-border bg-white text-brand-navy hover:border-brand-navy hover:bg-surface",
  whatsapp:
    "border-whatsapp bg-whatsapp text-brand-navy hover:border-whatsapp-hover hover:bg-whatsapp-hover",
  inverse:
    "border-white/25 bg-transparent text-white hover:border-white hover:bg-white/10",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  md: "h-11 px-5 text-[0.9375rem]",
  lg: "h-13 px-7 text-base",
};

/** Classes de botão reutilizáveis também em `<button>` (ex.: formulários). */
export const buttonClasses = (
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  className?: string,
): string =>
  cn(
    BASE_CLASSES,
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    "disabled:cursor-not-allowed disabled:opacity-70 disabled:active:translate-y-0",
    className,
  );

const ButtonLink = ({
  href,
  variant = "primary",
  size = "md",
  external = false,
  icon,
  className,
  children,
  ...rest
}: ButtonLinkProps) => (
  <a
    href={href}
    className={buttonClasses(variant, size, className)}
    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    {...rest}
  >
    {icon}
    {children}
  </a>
);

export default ButtonLink;
