import type { CSSProperties } from "react";
import { Phone } from "lucide-react";
import ButtonLink from "@/components/ui/button-link";
import Pattern from "@/components/ui/pattern";
import WhatsAppIcon from "@/components/icons/whatsapp-icon";
import HeroSlider from "@/components/sections/hero-slider";
import { company } from "@/data/company";
import { heroSlides } from "@/data/hero-slides";
import { SECTION_IDS } from "@/data/navigation";
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from "@/lib/whatsapp";

/** Atraso da animação de entrada, para a sequência título → texto → botões. */
const enterDelay = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });

const Hero = () => (
  <section
    id={SECTION_IDS.home}
    aria-labelledby="hero-title"
    className="relative overflow-hidden bg-brand-navy"
  >
    <Pattern tone="dark" fade="right" />

    <div className="container-site relative grid items-center gap-12 pt-12 pb-24 sm:pt-16 sm:pb-28 lg:grid-cols-12 lg:gap-10 lg:pt-20 lg:pb-32">
      <div className="lg:col-span-6">
        <h1
          id="hero-title"
          className="max-w-[16ch] animate-rise text-hero font-bold text-white"
        >
          Tudo o que você precisa para construir, equipar e produzir.
        </h1>
        <p
          className="mt-6 max-w-xl animate-rise text-lg leading-relaxed text-white/75"
          style={enterDelay(150)}
        >
          Encontre ferramentas, materiais de construção, equipamentos e
          suprimentos para diferentes necessidades.
        </p>

        <div
          className="mt-9 flex animate-rise flex-col gap-3 sm:flex-row"
          style={enterDelay(300)}
        >
          <ButtonLink href={`#${SECTION_IDS.products}`} size="lg">
            Conheça nossos produtos
          </ButtonLink>
          <ButtonLink
            href={buildWhatsAppUrl(WHATSAPP_MESSAGES.seller)}
            variant="whatsapp"
            size="lg"
            external
            icon={<WhatsAppIcon className="size-5" />}
          >
            Fale com um vendedor
          </ButtonLink>
        </div>

        <a
          href={company.phone.href}
          className="mt-7 inline-flex animate-rise items-center gap-2 text-[0.9375rem] text-white/75 transition-colors hover:text-white"
          style={enterDelay(420)}
        >
          <Phone className="size-4 text-brand-orange" aria-hidden="true" />
          <span>
            Ou ligue:{" "}
            <span className="font-semibold text-white">
              {company.phone.display}
            </span>
          </span>
        </a>
      </div>

      <HeroSlider
        slides={heroSlides}
        className="ml-3 animate-rise sm:ml-4 lg:col-span-6 lg:ml-6"
      />
    </div>

    {/* Base diagonal: ecoa o recorte das fotos e funde com a seção seguinte (cinza-claro). */}
    <div
      aria-hidden="true"
      className="absolute inset-x-0 bottom-0 h-10 bg-surface [clip-path:polygon(0_100%,100%_0,100%_100%)] sm:h-16"
    />
  </section>
);

export default Hero;
