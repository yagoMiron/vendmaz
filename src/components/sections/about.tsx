import ButtonLink from "@/components/ui/button-link";
import SectionHeading from "@/components/ui/section-heading";
import SlantedImage from "@/components/ui/slanted-image";
import WhatsAppIcon from "@/components/icons/whatsapp-icon";
import { SECTION_IDS } from "@/data/navigation";
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from "@/lib/whatsapp";

/*
 * CONTEÚDO A CONFIRMAR: texto institucional provisório (docs/CONTENT.md §6).
 * Mascote não utilizado por enquanto (decisão de 08/12/2026).
 */
const About = () => (
  <section
    id={SECTION_IDS.about}
    aria-labelledby="about-title"
    className="section-y overflow-hidden bg-brand-navy"
  >
    <div className="container-site grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
      {/* Foto provisória do interior da loja (desatualizada). Substituir por foto atual. */}
      <SlantedImage
        src="/images/sections/store-interior.jpg"
        alt="Interior da loja VENDMAZ com ferramentas, cabos e materiais expostos"
        width={1599}
        height={899}
        sizes="(min-width: 1264px) 560px, (min-width: 1024px) 45vw, 100vw"
        slant="right"
        className="mr-3 sm:mr-4 lg:col-span-6"
      />

      <div className="lg:col-span-6">
        <SectionHeading
          id="about-title"
          title="Conheça a VENDMAZ."
          tone="dark"
          description="A VENDMAZ Comércio e Representações atua na comercialização de materiais, ferramentas, equipamentos e suprimentos para os segmentos de construção, manutenção e indústria."
        />
        <p className="mt-4 max-w-2xl text-[1.0625rem] leading-relaxed text-white/75">
          Nosso objetivo é oferecer opções de produtos que atendam às diferentes
          necessidades de nossos clientes, com atendimento comercial próximo e
          eficiente.
        </p>

        <ButtonLink
          href={buildWhatsAppUrl(WHATSAPP_MESSAGES.seller)}
          variant="whatsapp"
          size="lg"
          external
          icon={<WhatsAppIcon className="size-5" />}
          className="mt-9"
        >
          Entre em contato
        </ButtonLink>
      </div>
    </div>
  </section>
);

export default About;
