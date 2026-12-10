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
    className="section-y relative bg-surface"
  >
    <div className="container-site">
      <SectionHeading id="benefits-title" title="Por que escolher a VENDMAZ?" />

      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-5">
        {benefits.map(({ title, description, icon: Icon }) => (
          <li
            key={title}
            className="reveal group relative overflow-hidden rounded-card border border-border bg-white p-6 transition-shadow duration-200 hover:shadow-[0_12px_28px_-16px_rgb(16_31_70/0.4)] lg:p-7"
          >
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-brand-orange transition-transform duration-300 group-hover:scale-x-100"
            />
            <span className="flex size-12 items-center justify-center rounded-control bg-brand-navy text-brand-orange">
              <Icon className="size-6" strokeWidth={1.75} aria-hidden="true" />
            </span>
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
