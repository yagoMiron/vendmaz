export interface HeroSlide {
  src: string;
  alt: string;
}

/*
 * Imagens do carrossel do Hero. Fotos stock de uso livre (Pexels/Unsplash/Freepik).
 * Para trocar, substitua os arquivos mantendo os nomes
 * ou edite esta lista (de 1 a 5 imagens). Ver docs/IMAGES.md §4.
 */
export const heroSlides: HeroSlide[] = [
  {
    src: "/images/hero/hero-1.jpg",
    alt: "Canteiro de obra com formas, armações de ferro e equipe trabalhando",
  },
  {
    src: "/images/hero/hero-2.jpg",
    alt: "Trabalhador de capacete e colete avaliando armações de ferro em uma obra",
  },
  {
    src: "/images/hero/hero-3.jpg",
    alt: "Parede de oficina com chaves e ferramentas manuais organizadas",
  },
];
