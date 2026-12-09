export interface CategoryImage {
  /** Caminho público, ex.: `/images/categories/parafusos.jpg`. */
  src: string;
  alt: string;
}

export interface ProductCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  /** Foto representativa (4:3, 1200 × 900). Ver docs/IMAGES.md. */
  image: CategoryImage;
}

/*
 * Categorias da propaganda institucional (docs/CONTENT.md §5).
 * Descrições preliminares: confirmar com a empresa antes da publicação.
 * Fotos em public/images/categories/ (docs/IMAGES.md).
 */
export const categories: ProductCategory[] = [
  {
    id: "1",
    name: "Parafusos",
    slug: "parafusos",
    description: "Parafusos, fixadores e componentes para diferentes aplicações.",
    image: {
      src: "/images/categories/parafusos.jpg",
      alt: "Parafusos, porcas e arruelas de aço sobre fundo claro",
    },
  },
  {
    id: "2",
    name: "Máquinas elétricas",
    slug: "maquinas-eletricas",
    description: "Máquinas e equipamentos elétricos para diferentes atividades.",
    image: {
      src: "/images/categories/maquinas-eletricas.jpg",
      alt: "Esmerilhadeira elétrica sobre uma bancada de madeira",
    },
  },
  {
    id: "3",
    name: "Ferramentas",
    slug: "ferramentas",
    description: "Ferramentas para aplicações profissionais e manutenção.",
    image: {
      src: "/images/categories/ferramentas.jpg",
      alt: "Bancada de oficina com chaves, ferramentas manuais e equipamentos organizados",
    },
  },
  {
    id: "4",
    name: "Hidráulica",
    slug: "hidraulica",
    description: "Materiais e componentes para instalações hidráulicas.",
    image: {
      src: "/images/categories/hidraulica.jpg",
      alt: "Tubulações e conexões hidráulicas de PVC",
    },
  },
  {
    id: "5",
    name: "Elétrica",
    slug: "eletrica",
    description: "Materiais e componentes para instalações elétricas.",
    image: {
      src: "/images/categories/eletrica.jpg",
      alt: "Quadro de distribuição elétrica com disjuntores e cabos",
    },
  },
  {
    id: "6",
    name: "Utilidades",
    slug: "utilidades",
    description: "Produtos e acessórios para diferentes necessidades.",
    image: {
      src: "/images/categories/utilidades.jpg",
      alt: "Fita adesiva, espátula e outros itens de uso geral sobre uma bancada",
    },
  },
  {
    id: "7",
    name: "EPIs",
    slug: "epis",
    description: "Equipamentos de proteção individual.",
    image: {
      src: "/images/categories/epis.jpg",
      alt: "Luvas e máscara de proteção sobre uma bancada",
    },
  },
  {
    id: "8",
    name: "Selantes",
    slug: "selantes",
    description: "Produtos para vedação e aplicações de selagem.",
    image: {
      src: "/images/categories/selantes.jpg",
      alt: "Aplicação de selante com pistola em uma junta do piso",
    },
  },
  {
    id: "9",
    name: "Abrasivos",
    slug: "abrasivos",
    description: "Produtos abrasivos para corte, desbaste e acabamento.",
    image: {
      src: "/images/categories/abrasivos.jpg",
      alt: "Lixadeira e discos de lixa sobre piso de madeira",
    },
  },
  {
    id: "10",
    name: "Solda",
    slug: "solda",
    description: "Materiais e produtos para aplicações de soldagem.",
    image: {
      src: "/images/categories/solda.jpg",
      alt: "Profissional realizando soldagem com faíscas e fumaça",
    },
  },
  {
    id: "11",
    name: "Tinta",
    slug: "tinta",
    description: "Tintas e materiais relacionados a pintura e acabamento.",
    image: {
      src: "/images/categories/tinta.jpg",
      alt: "Bandeja de pintura com rolo e pincel",
    },
  },
  {
    id: "12",
    name: "Ferragens",
    slug: "ferragens",
    description: "Ferragens e componentes para aplicações diversas.",
    image: {
      src: "/images/categories/ferragens.jpg",
      alt: "Maçaneta e fechadura de aço inox em uma porta",
    },
  },
  {
    id: "13",
    name: "Correias",
    slug: "correias",
    description: "Correias e componentes para aplicações mecânicas e industriais.",
    image: {
      src: "/images/categories/correias.jpg",
      alt: "Correias industriais empilhadas em prateleiras",
    },
  },
  {
    id: "14",
    name: "Lonas",
    slug: "lonas",
    description: "Lonas e materiais para proteção e cobertura.",
    image: {
      src: "/images/categories/lonas.jpg",
      alt: "Reboque coberto com lona azul",
    },
  },
  {
    id: "15",
    name: "Material para construção",
    slug: "material-para-construcao",
    description: "Materiais e produtos utilizados em diferentes etapas da construção.",
    image: {
      src: "/images/categories/material-para-construcao.jpg",
      alt: "Pilhas de blocos de concreto",
    },
  },
  {
    id: "16",
    name: "Ferro e aço",
    slug: "ferro-e-aco",
    description:
      "Materiais metálicos e componentes para aplicações estruturais e industriais.",
    image: {
      src: "/images/categories/ferro-e-aco.jpg",
      alt: "Perfis e vigas de aço empilhados em um pátio",
    },
  },
];
