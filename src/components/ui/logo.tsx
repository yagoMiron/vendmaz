import Image from "next/image";
import { company } from "@/data/company";
import { cn } from "@/lib/utils";

type LogoTone = "dark" | "light";

interface LogoProps {
  /** `dark` para fundos claros (M preto), `light` para fundos escuros (M branco). */
  tone?: LogoTone;
  /** Defina a altura (ex.: `h-10`); a largura acompanha a proporção. */
  className?: string;
  preload?: boolean;
}

const LOGO_SOURCES: Record<LogoTone, string> = {
  dark: "/images/brand/logo-nome.svg",
  light: "/images/brand/logo-branco.svg",
};

// SVG vetorial (monograma VM com "VENDMAZ" abaixo): viewBox 85,85 × 61,49.
// Proporções preservadas (DESIGN_SYSTEM §2.1).
const LOGO_WIDTH = 172;
const LOGO_HEIGHT = 123;

const Logo = ({ tone = "dark", className, preload = false }: LogoProps) => (
  <Image
    src={LOGO_SOURCES[tone]}
    alt={company.legalName}
    width={LOGO_WIDTH}
    height={LOGO_HEIGHT}
    preload={preload}
    className={cn("w-auto", className)}
  />
);

export default Logo;
