export interface Partner {
  /** Nome do fornecedor, usado como texto alternativo do logotipo. */
  name: string;
  /** Caminho público do logotipo em public/images/partners/. */
  logo: string;
  /** Site do fornecedor (opcional). */
  url?: string;
}

/*
 * Fornecedores parceiros. A lista será enviada pela empresa.
 * Enquanto estiver vazia, a seção "Nossos parceiros" não é exibida.
 *
 * Para adicionar um parceiro:
 * 1. salve o logotipo em public/images/partners/ (ver docs/IMAGES.md §7);
 * 2. inclua um item abaixo, por exemplo:
 *    { name: "Nome do fornecedor", logo: "/images/partners/nome-do-fornecedor.png" },
 */
export const partners: Partner[] = [];
