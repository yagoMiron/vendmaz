import Image from "next/image";
import { cn } from "@/lib/utils";

interface VmWatermarkProps {
  /** Posição e tamanho (ex.: `-right-10 -bottom-6 w-96`). O elemento pai deve ser `relative overflow-hidden`. */
  className?: string;
}

/** Marca d'água decorativa com o monograma VM branco, em baixa opacidade, para fundos escuros. */
const VmWatermark = ({ className }: VmWatermarkProps) => (
  <Image
    src="/images/brand/vm-branco.svg"
    alt=""
    aria-hidden="true"
    width={858}
    height={451}
    className={cn("pointer-events-none absolute h-auto select-none opacity-[0.07]", className)}
  />
);

export default VmWatermark;
