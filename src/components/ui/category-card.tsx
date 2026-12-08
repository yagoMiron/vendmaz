import Image from "next/image";
import type { ProductCategory } from "@/data/categories";
import { SECTION_IDS } from "@/data/navigation";
import { cn } from "@/lib/utils";

interface CategoryCardProps {
  category: ProductCategory;
}

const CategoryCard = ({ category }: CategoryCardProps) => {
  const { name, slug, description, image, icon: Icon } = category;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-card border border-border bg-white transition-colors duration-200 hover:border-brand-navy">
      {image && (
        // Foto da categoria (4:3). Definida em src/data/categories.ts.
        <Image
          src={image.src}
          alt={image.alt}
          width={640}
          height={480}
          sizes="(min-width: 1024px) 280px, (min-width: 640px) 50vw, 100vw"
          className="aspect-[4/3] w-full object-cover"
        />
      )}

      {/*
       * Sem foto: ícone ao lado do texto no mobile (card compacto) e acima
       * dele a partir de `sm`. Ver "Imagem desejada" em categories.ts.
       */}
      <div
        className={cn(
          "flex flex-1 gap-4 p-5 sm:flex-col sm:gap-5 sm:p-6",
          image && "flex-col",
        )}
      >
        {!image && (
          <span className="flex size-11 shrink-0 items-center justify-center rounded-control bg-surface text-brand-navy transition-colors duration-200 group-hover:bg-brand-orange sm:size-12">
            <Icon className="size-6" strokeWidth={1.75} aria-hidden="true" />
          </span>
        )}

        <div className="flex flex-1 flex-col">
          <h3 className="text-card font-semibold">{name}</h3>
          <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted sm:mt-2">
            {description}
          </p>

          {/*
           * Fase 4: ao clicar, o formulário de orçamento deve selecionar a
           * categoria a partir de `data-category`.
           */}
          <a
            href={`#${SECTION_IDS.quote}`}
            data-category={slug}
            className="mt-auto inline-flex self-start pt-4 text-[0.9375rem] font-semibold text-brand-navy underline decoration-brand-orange decoration-2 underline-offset-[6px] transition-colors group-hover:decoration-brand-navy after:absolute after:inset-0 sm:pt-5"
          >
            Consultar categoria
            <span className="sr-only">: {name}</span>
          </a>
        </div>
      </div>
    </article>
  );
};

export default CategoryCard;
