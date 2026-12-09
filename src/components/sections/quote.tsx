import ButtonLink from "@/components/ui/button-link";
import SectionHeading from "@/components/ui/section-heading";
import QuoteForm from "@/components/forms/quote-form";
import WhatsAppIcon from "@/components/icons/whatsapp-icon";
import { SECTION_IDS } from "@/data/navigation";
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from "@/lib/whatsapp";

const Quote = () => (
  <section
    id={SECTION_IDS.quote}
    aria-labelledby="quote-title"
    className="section-y border-y border-border bg-surface"
  >
    <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-5">
        <SectionHeading
          id="quote-title"
          title="Vamos encontrar o que você precisa?"
          description="Entre em contato com nossa equipe comercial. Escolha a melhor forma de atendimento e solicite seu orçamento."
        />

        <div className="mt-8 rounded-card bg-brand-navy p-6 text-white/75 sm:p-7 lg:mt-10">
          <h3 className="text-card font-semibold text-white">
            Prefere atendimento direto?
          </h3>
          <p className="mt-2 text-[0.9375rem] leading-relaxed">
            Converse com um vendedor pelo WhatsApp e tire suas dúvidas sobre
            nossos produtos.
          </p>
          <ButtonLink
            href={buildWhatsAppUrl(WHATSAPP_MESSAGES.quote)}
            variant="whatsapp"
            external
            icon={<WhatsAppIcon className="size-5" />}
            className="mt-6"
          >
            Falar pelo WhatsApp
          </ButtonLink>
        </div>
      </div>

      <div className="rounded-card border border-border bg-white p-5 sm:p-8 lg:col-span-7">
        <h3 className="text-[1.625rem] leading-tight font-semibold">
          Solicite um orçamento.
        </h3>
        <p className="mt-2 mb-7 text-[0.9375rem] text-muted">
          Preencha os campos abaixo para que nossa equipe possa entrar em
          contato.
        </p>
        <QuoteForm />
      </div>
    </div>
  </section>
);

export default Quote;
