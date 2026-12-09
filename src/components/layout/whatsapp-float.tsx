import WhatsAppIcon from "@/components/icons/whatsapp-icon";
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from "@/lib/whatsapp";

/** Atalho fixo para o WhatsApp comercial, visível em toda a página. */
const WhatsAppFloat = () => (
  <a
    href={buildWhatsAppUrl(WHATSAPP_MESSAGES.seller)}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Conversar pelo WhatsApp"
    title="Conversar pelo WhatsApp"
    className="fixed right-4 bottom-4 z-30 flex size-14 items-center justify-center rounded-full bg-whatsapp text-brand-navy shadow-[0_6px_20px_-4px_rgb(16_31_70/0.45)] transition-[background-color,transform] duration-200 hover:scale-105 hover:bg-whatsapp-hover sm:right-6 sm:bottom-6 sm:size-15"
  >
    <WhatsAppIcon className="size-7 sm:size-8" />
  </a>
);

export default WhatsAppFloat;
