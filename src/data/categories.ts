import type { LucideIcon } from "lucide-react";
import {
  Bolt,
  BrickWall,
  Cable,
  Cog,
  Disc3,
  Drill,
  Droplets,
  Flame,
  HardHat,
  KeyRound,
  Layers,
  Package,
  PaintRoller,
  Pipette,
  Tent,
  Wrench,
} from "lucide-react";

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
  /** Ícone exibido enquanto a categoria não possui foto. */
  icon: LucideIcon;
  /** Foto representativa. Pendente para todas as categorias. */
  image?: CategoryImage;
}

/*
 * Categorias da propaganda institucional (docs/CONTENT.md §5).
 * Descrições preliminares: confirmar com a empresa antes da publicação.
 *
 * IMAGENS PENDENTES: cada item traz um comentário "Imagem desejada".
 * Ao adicionar a foto em public/images/categories/, preencha `image`.
 * Padrão sugerido para todas: fotografia real do produto, sem marca de
 * terceiros em destaque, enquadramento 4:3, fundo neutro e iluminação
 * semelhante entre as categorias.
 */
export const categories: ProductCategory[] = [
  {
    id: "1",
    name: "Parafusos",
    slug: "parafusos",
    description: "Parafusos, fixadores e componentes para diferentes aplicações.",
    icon: Bolt,
    // Imagem desejada: close de parafusos sextavados, porcas e arruelas de aço.
  },
  {
    id: "2",
    name: "Máquinas elétricas",
    slug: "maquinas-eletricas",
    description: "Máquinas e equipamentos elétricos para diferentes atividades.",
    icon: Drill,
    // Imagem desejada: furadeira ou esmerilhadeira elétrica em bancada de trabalho.
  },
  {
    id: "3",
    name: "Ferramentas",
    slug: "ferramentas",
    description: "Ferramentas para aplicações profissionais e manutenção.",
    icon: Wrench,
    // Imagem desejada: jogo de chaves combinadas e alicates organizados.
  },
  {
    id: "4",
    name: "Hidráulica",
    slug: "hidraulica",
    description: "Materiais e componentes para instalações hidráulicas.",
    icon: Droplets,
    // Imagem desejada: conexões e tubos de PVC (joelhos, luvas, registros).
  },
  {
    id: "5",
    name: "Elétrica",
    slug: "eletrica",
    description: "Materiais e componentes para instalações elétricas.",
    icon: Cable,
    // Imagem desejada: rolos de cabo elétrico e disjuntores.
  },
  {
    id: "6",
    name: "Utilidades",
    slug: "utilidades",
    description: "Produtos e acessórios para diferentes necessidades.",
    icon: Package,
    // Imagem desejada: itens de uso geral (fitas, abraçadeiras, organizadores).
  },
  {
    id: "7",
    name: "EPIs",
    slug: "epis",
    description: "Equipamentos de proteção individual.",
    icon: HardHat,
    // Imagem desejada: capacete, luvas, óculos e protetor auricular juntos.
  },
  {
    id: "8",
    name: "Selantes",
    slug: "selantes",
    description: "Produtos para vedação e aplicações de selagem.",
    icon: Pipette,
    // Imagem desejada: aplicação de silicone/selante com pistola em junta.
  },
  {
    id: "9",
    name: "Abrasivos",
    slug: "abrasivos",
    description: "Produtos abrasivos para corte, desbaste e acabamento.",
    icon: Disc3,
    // Imagem desejada: discos de corte e desbaste, lixas.
  },
  {
    id: "10",
    name: "Solda",
    slug: "solda",
    description: "Materiais e produtos para aplicações de soldagem.",
    icon: Flame,
    // Imagem desejada: soldagem em andamento com faíscas, ou eletrodos e máscara.
  },
  {
    id: "11",
    name: "Tinta",
    slug: "tinta",
    description: "Tintas e materiais relacionados a pintura e acabamento.",
    icon: PaintRoller,
    // Imagem desejada: rolo e bandeja de pintura, latas sem rótulo de marca.
  },
  {
    id: "12",
    name: "Ferragens",
    slug: "ferragens",
    description: "Ferragens e componentes para aplicações diversas.",
    icon: KeyRound,
    // Imagem desejada: dobradiças, fechaduras, cadeados e puxadores.
  },
  {
    id: "13",
    name: "Correias",
    slug: "correias",
    description: "Correias e componentes para aplicações mecânicas e industriais.",
    icon: Cog,
    // Imagem desejada: correias em V e polias.
  },
  {
    id: "14",
    name: "Lonas",
    slug: "lonas",
    description: "Lonas e materiais para proteção e cobertura.",
    icon: Tent,
    // Imagem desejada: lona dobrada ou cobrindo material em obra.
  },
  {
    id: "15",
    name: "Material para construção",
    slug: "material-para-construcao",
    description: "Materiais e produtos utilizados em diferentes etapas da construção.",
    icon: BrickWall,
    // Imagem desejada: tijolos, sacos de cimento e blocos em obra.
  },
  {
    id: "16",
    name: "Ferro e aço",
    slug: "ferro-e-aco",
    description:
      "Materiais metálicos e componentes para aplicações estruturais e industriais.",
    icon: Layers,
    // Imagem desejada: barras de vergalhão, perfis e chapas de aço empilhados.
  },
];
