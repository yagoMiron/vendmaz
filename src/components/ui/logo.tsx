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
  dark: "/images/brand/logo-header.png",
  light: "/images/brand/logo-footer.png",
};

// Arquivo original: 528 × 108 px (horizontal, com "Comércio e Representações").
// Proporções preservadas (DESIGN_SYSTEM §2.1).
const LOGO_WIDTH = 528;
const LOGO_HEIGHT = 108;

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
