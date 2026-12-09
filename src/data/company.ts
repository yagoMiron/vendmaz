import { siteConfig } from "@/lib/site-config";

/**
 * Informações comerciais da VENDMAZ.
 * Telefone, WhatsApp e site vêm de variáveis de ambiente (src/lib/site-config.ts).
 *
 * Endereço e link do mapa são opcionais (NEXT_PUBLIC_ADDRESS e NEXT_PUBLIC_MAPS_URL).
 * Pendentes (não inventar): e-mail comercial, horário de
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
  /** Opcional: definido por variável de ambiente. */
  address?: string;
  mapsUrl?: string;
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
  address: siteConfig.address,
  mapsUrl: siteConfig.mapsUrl,
  website: siteConfig.website,
};
