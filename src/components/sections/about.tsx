import BrandMark from "@/components/ui/brand-mark";
import ButtonLink from "@/components/ui/button-link";
import Pattern from "@/components/ui/pattern";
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
    className="section-y relative overflow-hidden bg-brand-navy"
  >
    <Pattern tone="dark" fade="left" />
    <BrandMark
      animated={false}
      className="absolute right-8 -bottom-6 hidden h-auto w-80 lg:block"
    />
    <div className="container-site relative grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
      {/* Foto provisória (stock). Substituir conforme docs/IMAGES.md. */}
      <SlantedImage
        src="/images/sections/about.jpg"
        alt="Perfis e vigas de aço empilhados em um pátio de armazenamento"
        sizes="(min-width: 1264px) 560px, (min-width: 1024px) 45vw, 100vw"
        slant="right"
        className="reveal mr-3 sm:mr-4 lg:col-span-6"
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
