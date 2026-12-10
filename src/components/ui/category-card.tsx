import Image from "next/image";
import type { ProductCategory } from "@/data/categories";
import { SECTION_IDS } from "@/data/navigation";

interface CategoryCardProps {
  category: ProductCategory;
}

const CategoryCard = ({ category }: CategoryCardProps) => {
  const { name, slug, description, image } = category;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-card border border-border bg-white transition-[border-color,box-shadow] duration-200 hover:border-brand-navy hover:shadow-[0_14px_30px_-18px_rgb(16_31_70/0.5)]">
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 z-10 h-1 origin-left scale-x-0 bg-brand-orange transition-transform duration-300 group-hover:scale-x-100"
      />
      <div className="overflow-hidden">
        <Image
          src={image.src}
          alt={image.alt}
          width={1200}
          height={900}
          sizes="(min-width: 1264px) 280px, (min-width: 1024px) 23vw, (min-width: 640px) 45vw, 100vw"
          className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
        />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-card font-semibold">{name}</h3>
        <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">
          {description}
        </p>

        {/* O formulário de orçamento escuta cliques em `data-category` e seleciona a categoria. */}
        <a
          href={`#${SECTION_IDS.quote}`}
          data-category={slug}
          className="mt-auto inline-flex self-start pt-5 text-[0.9375rem] font-semibold text-brand-navy underline decoration-brand-orange decoration-2 underline-offset-[6px] transition-colors group-hover:decoration-brand-navy after:absolute after:inset-0"
        >
          Consultar categoria
          <span className="sr-only">: {name}</span>
        </a>
      </div>
    </article>
  );
};

export default CategoryCard;
