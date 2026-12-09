import Image from "next/image";
import SectionHeading from "@/components/ui/section-heading";
import { partners } from "@/data/partners";
import { SECTION_IDS } from "@/data/navigation";

/** Logotipos dos fornecedores. Não renderiza nada enquanto não houver parceiros. */
const Partners = () => {
  if (partners.length === 0) {
    return null;
  }

  return (
    <section
      id={SECTION_IDS.partners}
      aria-labelledby="partners-title"
      className="section-y border-y border-border bg-surface"
    >
      <div className="container-site">
        <SectionHeading id="partners-title" title="Nossos parceiros" />

        <ul className="mt-10 flex flex-wrap justify-center gap-3 lg:mt-12 lg:gap-4">
          {partners.map((partner) => {
            const logo = (
              <Image
                src={partner.logo}
                alt={partner.name}
                width={240}
                height={96}
                sizes="(min-width: 1024px) 200px, 45vw"
                className="h-12 w-auto max-w-full object-contain opacity-80 grayscale transition duration-200 group-hover:opacity-100 group-hover:grayscale-0 sm:h-14"
              />
            );

            return (
              <li
                key={partner.name}
                className="w-[calc(50%-0.375rem)] overflow-hidden rounded-card border border-border bg-white sm:w-[calc(33.333%-0.5rem)] lg:w-[calc(20%-0.8rem)]"
              >
                {partner.url ? (
                  <a
                    href={partner.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-28 items-center justify-center px-6"
                  >
                    {logo}
                  </a>
                ) : (
                  <div className="group flex h-28 items-center justify-center px-6">
                    {logo}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default Partners;
