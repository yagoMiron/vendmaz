import type { ReactNode } from "react";
import { Globe, MapPin, Phone } from "lucide-react";
import ButtonLink from "@/components/ui/button-link";
import SectionHeading from "@/components/ui/section-heading";
import WhatsAppIcon from "@/components/icons/whatsapp-icon";
import { company } from "@/data/company";
import { SECTION_IDS } from "@/data/navigation";
import {
  buildWhatsAppUrl,
  formatWhatsAppNumber,
  WHATSAPP_MESSAGES,
} from "@/lib/whatsapp";

interface ContactChannel {
  label: string;
  value: string;
  icon: ReactNode;
  action?: ReactNode;
}

const channels: ContactChannel[] = [
  {
    label: "Telefone",
    value: company.phone.display,
    icon: <Phone className="size-5" strokeWidth={1.75} aria-hidden="true" />,
    action: (
      <ButtonLink
        href={company.phone.href}
        variant="secondary"
        icon={<Phone className="size-4.5" aria-hidden="true" />}
      >
        Ligar agora
      </ButtonLink>
    ),
  },
  {
    label: "WhatsApp",
    value: formatWhatsAppNumber(),
    icon: <WhatsAppIcon className="size-5" />,
    action: (
      <ButtonLink
        href={buildWhatsAppUrl(WHATSAPP_MESSAGES.seller)}
        variant="whatsapp"
        external
        icon={<WhatsAppIcon className="size-5" />}
      >
        Conversar pelo WhatsApp
      </ButtonLink>
    ),
  },
  {
    label: "Website",
    value: company.website.display,
    icon: <Globe className="size-5" strokeWidth={1.75} aria-hidden="true" />,
  },
];

/*
 * Endereço e link do mapa são opcionais (NEXT_PUBLIC_ADDRESS e
 * NEXT_PUBLIC_MAPS_URL). CONTEÚDO A CONFIRMAR: e-mail e horário de funcionamento.
 */
const Contact = () => (
  <section
    id={SECTION_IDS.contact}
    aria-labelledby="contact-title"
    className="section-y bg-white"
  >
    <div className="container-site">
      <SectionHeading
        id="contact-title"
        title="Estamos à disposição para atender você."
      />

      <ul className="mt-10 grid gap-px overflow-hidden rounded-card border border-border bg-border sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
        {channels.map((channel) => (
          <li key={channel.label} className="flex flex-col bg-white p-6 lg:p-7">
            <span className="flex items-center gap-3 text-sm font-semibold text-muted">
              <span className="flex size-10 items-center justify-center rounded-control bg-brand-navy text-brand-orange">
                {channel.icon}
              </span>
              {channel.label}
            </span>
            <p className="mt-3 font-display text-[1.875rem] leading-none font-bold text-brand-navy">
              {channel.value}
            </p>
            {channel.action && <div className="mt-6 sm:mt-auto sm:pt-6">{channel.action}</div>}
          </li>
        ))}
      </ul>

      {company.address && (
        <div className="mt-4 flex flex-col gap-5 rounded-card border border-border p-6 sm:flex-row sm:items-center sm:justify-between lg:p-7">
          <div className="flex items-start gap-3">
            <MapPin
              className="mt-1 size-5 shrink-0 text-brand-orange"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <div>
              <h3 className="text-sm font-semibold text-muted">Endereço</h3>
              <address className="mt-1 text-lg leading-snug font-semibold text-brand-navy not-italic">
                {company.address}
              </address>
            </div>
          </div>
          {company.mapsUrl && (
            <ButtonLink
              href={company.mapsUrl}
              variant="secondary"
              external
              icon={<MapPin className="size-4.5" aria-hidden="true" />}
              className="shrink-0"
            >
              Ver localização
            </ButtonLink>
          )}
        </div>
      )}
    </div>
  </section>
);

export default Contact;
