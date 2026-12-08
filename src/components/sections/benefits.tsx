import type { LucideIcon } from "lucide-react";
import { Boxes, Factory, Handshake, Headset } from "lucide-react";
import SectionHeading from "@/components/ui/section-heading";

interface Benefit {
  title: string;
  description: string;
  icon: LucideIcon;
}

/*
 * Propostas editoriais de docs/CONTENT.md §4.
 * CONTEÚDO A CONFIRMAR: validar diferenciais com a empresa antes da publicação.
 */
const benefits: Benefit[] = [
  {
    title: "Variedade de produtos",
    description: "Diversas categorias de produtos para diferentes necessidades.",
    icon: Boxes,
  },
  {
    title: "Atendimento comercial",
    description:
      "Entre em contato com nossa equipe para consultar produtos e solicitar orçamentos.",
    icon: Headset,
  },
  {
    title: "Soluções para diferentes necessidades",
    description:
      "Produtos voltados para construção, manutenção e aplicações industriais.",
    icon: Factory,
  },
  {
    title: "Suporte comercial",
    description:
      "Conte com nossa equipe para consultar opções e encontrar os produtos adequados à sua necessidade.",
    icon: Handshake,
  },
];

const Benefits = () => (
  <section
    aria-labelledby="benefits-title"
    className="section-y border-y border-border bg-surface"
  >
    <div className="container-site">
      <SectionHeading id="benefits-title" title="Por que escolher a VENDMAZ?" />

      <ul className="mt-10 grid gap-px overflow-hidden rounded-card border border-border bg-border sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
        {benefits.map(({ title, description, icon: Icon }) => (
          <li key={title} className="bg-white p-6 lg:p-7">
            <Icon
              className="size-7 text-brand-orange"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <h3 className="mt-5 text-card font-semibold">{title}</h3>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">
              {description}
            </p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Benefits;
