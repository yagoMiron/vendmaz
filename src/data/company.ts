/**
 * Informações comerciais da VENDMAZ.
 * Somente dados confirmados em docs/PROJECT.md e docs/CONTENT.md.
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
  phone: {
    display: "(67) 2525-1312",
    href: "tel:+556725251312",
  },
  website: {
    display: "www.vendmaz.com.br",
    url: "https://www.vendmaz.com.br",
  },
};
