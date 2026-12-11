import { MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";
import Pattern from "@/components/ui/pattern";
import VmWatermark from "@/components/ui/vm-watermark";
import Logo from "@/components/ui/logo";
import ButtonLink from "@/components/ui/button-link";
import WhatsAppIcon from "@/components/icons/whatsapp-icon";
import { company } from "@/data/company";
import { mainNavigation, quoteCta } from "@/data/navigation";
import {
  buildWhatsAppUrl,
  formatWhatsAppNumber,
  WHATSAPP_MESSAGES,
} from "@/lib/whatsapp";

interface FooterContactItem {
  label: string;
  value: string;
  href?: string;
  icon: ReactNode;
  external?: boolean;
}

const contactItems: FooterContactItem[] = [
  {
    label: "Telefone",
    value: company.phone.display,
    href: company.phone.href,
    icon: <Phone className="size-4.5" aria-hidden="true" />,
  },
  {
    label: "WhatsApp",
    value: formatWhatsAppNumber(),
    href: buildWhatsAppUrl(WHATSAPP_MESSAGES.seller),
    icon: <WhatsAppIcon className="size-4.5" />,
    external: true,
  },
];

if (company.address) {
  contactItems.push({
    label: "Endereço",
    value: company.address,
    href: company.mapsUrl,
    icon: <MapPin className="size-4.5" aria-hidden="true" />,
    external: Boolean(company.mapsUrl),
  });
}

const navigationLinks = [...mainNavigation, quoteCta];

const FOOTER_HEADING_CLASSES =
  "font-display text-xl font-semibold tracking-wide text-white";

const Footer = () => (
  <footer className="relative overflow-hidden border-t-4 border-brand-orange bg-brand-navy-deep text-white/75">
    <Pattern tone="dark" fade="top" className="opacity-60" />
    <VmWatermark className="-right-14 -bottom-10 hidden w-[24rem] lg:block" />
    <div className="container-site relative grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-18">
      <div className="md:col-span-2 lg:col-span-5">
        <Logo tone="light" className="h-16" />
        <p className="mt-6 max-w-sm text-[0.9375rem] leading-relaxed">
          {company.shortDescription}
        </p>
        <ButtonLink
          href={buildWhatsAppUrl(WHATSAPP_MESSAGES.seller)}
          variant="whatsapp"
          external
          icon={<WhatsAppIcon className="size-5" />}
          className="mt-8"
        >
          Conversar pelo WhatsApp
        </ButtonLink>
      </div>

      <nav aria-label="Navegação do rodapé" className="lg:col-span-3">
        <h2 className={FOOTER_HEADING_CLASSES}>Navegação</h2>
        <ul className="mt-5 space-y-3">
          {navigationLinks.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-[0.9375rem] transition-colors hover:text-brand-orange"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="lg:col-span-4">
        <h2 className={FOOTER_HEADING_CLASSES}>Contato</h2>
        <ul className="mt-5 space-y-4">
          {contactItems.map((item) => {
            const content = (
              <>
                <span className="flex size-10 shrink-0 items-center justify-center rounded-control bg-white/8 text-brand-orange transition-colors group-hover:bg-brand-orange group-hover:text-brand-navy">
                  {item.icon}
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="text-[0.8125rem]">{item.label}</span>
                  <span className="mt-0.5 font-semibold text-white">
                    {item.value}
                  </span>
                </span>
              </>
            );

            return (
              <li key={item.label}>
                {item.href ? (
                  <a
                    href={item.href}
                    className="group flex items-center gap-3"
                    {...(item.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    {content}
                  </a>
                ) : (
                  <div className="group flex items-center gap-3">{content}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>

    <div className="border-t border-white/10">
      <div className="container-site py-6 text-[0.8125rem]">
        <p>
          © {company.legalName}. Todos os direitos reservados.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
