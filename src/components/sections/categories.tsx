import Pattern from "@/components/ui/pattern";
import CategoryCard from "@/components/ui/category-card";
import SectionHeading from "@/components/ui/section-heading";
import { categories } from "@/data/categories";
import { SECTION_IDS } from "@/data/navigation";

const Categories = () => (
  <section
    id={SECTION_IDS.products}
    aria-labelledby="categories-title"
    className="section-y relative overflow-hidden bg-white"
  >
    <Pattern tone="light" fade="left" className="h-72 [mask-image:linear-gradient(to_bottom_left,black,transparent_60%)]" />
    <div className="container-site relative">
      <SectionHeading
        id="categories-title"
        title="Encontre o que você precisa."
        description="Conheça nossas principais categorias de produtos e consulte nossa equipe comercial para encontrar as soluções adequadas à sua necessidade."
      />

      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-5">
        {categories.map((category) => (
          <li key={category.id} className="reveal">
            <CategoryCard category={category} />
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Categories;
