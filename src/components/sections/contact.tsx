import type { ReactNode } from "react";
import { Globe, Phone } from "lucide-react";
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
 * CONTEÚDO A CONFIRMAR (CONTENT.md §8): endereço, e-mail, horário de
 * funcionamento e localização. O botão "Ver localização" entra quando o
 * endereço for confirmado.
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
            <span className="flex items-center gap-2.5 text-sm font-semibold text-muted">
              <span className="text-brand-orange">{channel.icon}</span>
              {channel.label}
            </span>
            <p className="mt-3 font-display text-[1.875rem] leading-none font-bold text-brand-navy">
              {channel.value}
            </p>
            {channel.action && <div className="mt-6 sm:mt-auto sm:pt-6">{channel.action}</div>}
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Contact;
