export interface HeroSlide {
  src: string;
  alt: string;
}

/*
 * Imagens do carrossel do Hero. Hoje são fotos stock provisórias (cópias de
 * fotos de categorias). Para trocar, substitua os arquivos mantendo os nomes
 * ou edite esta lista (de 1 a 5 imagens). Ver docs/IMAGES.md §4.
 */
export const heroSlides: HeroSlide[] = [
  {
    src: "/images/hero/hero-1.jpg",
    alt: "Bancada de oficina com ferramentas e equipamentos organizados",
  },
  {
    src: "/images/hero/hero-2.jpg",
    alt: "Pilhas de blocos de concreto para construção",
  },
  {
    src: "/images/hero/hero-3.jpg",
    alt: "Quadro de distribuição elétrica com disjuntores e cabos",
  },
];
