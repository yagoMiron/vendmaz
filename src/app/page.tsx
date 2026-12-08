import Hero from "@/components/sections/hero";
import Benefits from "@/components/sections/benefits";
import Categories from "@/components/sections/categories";
import About from "@/components/sections/about";
import { SECTION_IDS } from "@/data/navigation";
import { cn } from "@/lib/utils";

/*
 * TEMPORÁRIO: placeholders de Orçamento e Contato apenas para manter as
 * âncoras funcionando. Serão substituídos pelos componentes reais na Fase 4.
 */
interface SectionPlaceholder {
  id: string;
  title: string;
  className: string;
}

const pendingSections: SectionPlaceholder[] = [
  { id: SECTION_IDS.quote, title: "Orçamento", className: "bg-surface" },
  { id: SECTION_IDS.contact, title: "Contato", className: "bg-white" },
];

const Home = () => (
  <>
    <Hero />
    <Benefits />
    <Categories />
    <About />
    {pendingSections.map((section) => (
      <section
        key={section.id}
        id={section.id}
        aria-labelledby={`${section.id}-title`}
        className={cn("section-y", section.className)}
      >
        <div className="container-site">
          <h2 id={`${section.id}-title`} className="text-section">
            {section.title}
          </h2>
          <p className="mt-3 max-w-xl text-text/80">
            Seção em desenvolvimento (Fase 4).
          </p>
        </div>
      </section>
    ))}
  </>
);

export default Home;
