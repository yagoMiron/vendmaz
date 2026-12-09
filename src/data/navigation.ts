export interface NavigationItem {
  label: string;
  href: `#${string}`;
}

/** Âncoras das seções da página única. Ver docs/CONTENT.md (Header). */
export const SECTION_IDS = {
  home: "inicio",
  products: "produtos",
  partners: "parceiros",
  about: "sobre",
  quote: "orcamento",
  contact: "contato",
} as const;

export const mainNavigation: NavigationItem[] = [
  { label: "Início", href: `#${SECTION_IDS.home}` },
  { label: "Produtos", href: `#${SECTION_IDS.products}` },
  { label: "Sobre", href: `#${SECTION_IDS.about}` },
  { label: "Contato", href: `#${SECTION_IDS.contact}` },
];

export const quoteCta: NavigationItem = {
  label: "Solicitar orçamento",
  href: `#${SECTION_IDS.quote}`,
};
