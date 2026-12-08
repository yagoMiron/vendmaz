import { Phone } from "lucide-react";
import ButtonLink from "@/components/ui/button-link";
import SlantedImage from "@/components/ui/slanted-image";
import WhatsAppIcon from "@/components/icons/whatsapp-icon";
import { company } from "@/data/company";
import { SECTION_IDS } from "@/data/navigation";
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from "@/lib/whatsapp";

const Hero = () => (
  <section
    id={SECTION_IDS.home}
    aria-labelledby="hero-title"
    className="overflow-hidden bg-white"
  >
    <div className="container-site grid items-center gap-12 py-12 sm:py-16 lg:grid-cols-12 lg:gap-10 lg:py-24">
      <div className="lg:col-span-6">
        <h1
          id="hero-title"
          className="max-w-[16ch] text-hero font-bold text-brand-navy"
        >
          Tudo o que você precisa para construir, equipar e produzir.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-text/80">
          Encontre ferramentas, materiais de construção, equipamentos e
          suprimentos para diferentes necessidades.
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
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
          className="mt-7 inline-flex items-center gap-2 text-[0.9375rem] text-text/80 transition-colors hover:text-brand-navy"
        >
          <Phone className="size-4 text-brand-orange" aria-hidden="true" />
          <span>
            Ou ligue:{" "}
            <span className="font-semibold text-brand-navy">
              {company.phone.display}
            </span>
          </span>
        </a>
      </div>

      {/* Foto provisória da fachada (desatualizada). Substituir por foto atual da loja. */}
      <SlantedImage
        src="/images/hero/store-front.jpg"
        alt="Fachada da loja VENDMAZ com portões laranja e produtos expostos"
        width={1599}
        height={899}
        sizes="(min-width: 1264px) 600px, (min-width: 1024px) 48vw, 100vw"
        preload
        className="ml-3 sm:ml-4 lg:col-span-6 lg:ml-6"
      />
    </div>
  </section>
);

export default Hero;
