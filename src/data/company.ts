import { siteConfig } from "@/lib/site-config";

/**
 * Informações comerciais da VENDMAZ.
 * Telefone, WhatsApp e site vêm de variáveis de ambiente (src/lib/site-config.ts).
 *
 * Pendentes (não inventar): endereço, e-mail comercial, horário de
 * funcionamento, redes sociais e política de privacidade.
 */

export interface PhoneContact {
  display: string;
  href: string;
}

export interface CompanyInfo {
  name: string;
  legalName: string;
  /** Texto institucional provisório — validar com a empresa antes da publicação. */
  shortDescription: string;
  phone: PhoneContact;
  website: {
    display: string;
    url: string;
  };
}

export const company: CompanyInfo = {
  name: "VENDMAZ",
  legalName: "VENDMAZ Comércio e Representações",
  shortDescription:
    "Comercialização de materiais, ferramentas, equipamentos e suprimentos para os segmentos de construção, manutenção e indústria.",
  phone: siteConfig.phone,
  website: siteConfig.website,
};
