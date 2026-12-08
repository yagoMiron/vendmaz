import ButtonLink from "@/components/ui/button-link";
import WhatsAppIcon from "@/components/icons/whatsapp-icon";
import { SECTION_IDS } from "@/data/navigation";
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

/*
 * TEMPORÁRIO (Fase 2): placeholders das seções apenas para validar
 * header, navegação por âncoras, tokens e footer.
 * Cada bloco será substituído pelo componente real na Fase 3/4.
 */
interface SectionPlaceholder {
  id: string;
  title: string;
  tone: "light" | "surface" | "dark";
}

const placeholders: SectionPlaceholder[] = [
  { id: SECTION_IDS.home, title: "Hero", tone: "light" },
  { id: SECTION_IDS.products, title: "Categorias de produtos", tone: "surface" },
  { id: SECTION_IDS.about, title: "Sobre a VENDMAZ", tone: "dark" },
  { id: SECTION_IDS.quote, title: "Orçamento", tone: "light" },
  { id: SECTION_IDS.contact, title: "Contato", tone: "surface" },
];

const TONE_CLASSES: Record<SectionPlaceholder["tone"], string> = {
  light: "bg-white",
  surface: "bg-surface",
  dark: "bg-brand-navy text-white/75 [&_h2]:text-white",
};

const Home = () => (
  <>
    {placeholders.map((section, index) => (
      <section
        key={section.id}
        id={section.id}
        aria-labelledby={`${section.id}-title`}
        className={cn("section-y", TONE_CLASSES[section.tone])}
      >
        <div className="container-site min-h-[40vh]">
          <h2 id={`${section.id}-title`} className="text-section">
            {section.title}
          </h2>
          <p className="mt-3 max-w-xl">
            Seção em desenvolvimento. Este bloco é temporário e serve apenas
            para validar a fundação visual.
          </p>

          {index === 0 && (
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={`#${SECTION_IDS.quote}`} size="lg">
                Solicitar orçamento
              </ButtonLink>
              <ButtonLink
                href={`#${SECTION_IDS.products}`}
                variant="secondary"
                size="lg"
              >
                Conheça nossos produtos
              </ButtonLink>
              <ButtonLink
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.seller)}
                variant="whatsapp"
                size="lg"
                external
                icon={<WhatsAppIcon className="size-5" />}
              >
                Fale com um vendedor
              </ButtonLink>
            </div>
          )}
        </div>
      </section>
    ))}
  </>
);

export default Home;
