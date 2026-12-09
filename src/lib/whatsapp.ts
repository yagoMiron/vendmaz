import { formatBrazilianPhone, siteConfig } from "@/lib/site-config";

/** Número comercial (variável NEXT_PUBLIC_WHATSAPP_NUMBER), formato internacional sem símbolos. */
export const WHATSAPP_NUMBER = siteConfig.whatsappNumber;

/** Mensagens iniciais documentadas em docs/CONTENT.md. */
export const WHATSAPP_MESSAGES = {
  seller:
    "Olá! Acessei o site da VENDMAZ e gostaria de conversar com um vendedor.",
  quote:
    "Olá! Gostaria de solicitar um orçamento e obter mais informações sobre os produtos da VENDMAZ.",
} as const;

/** Mensagem de orçamento com a categoria escolhida (variação da mensagem `quote`). */
export const buildCategoryQuoteMessage = (categoryName: string): string =>
  `Olá! Gostaria de solicitar um orçamento e obter mais informações sobre os produtos da categoria ${categoryName} da VENDMAZ.`;

/** Gera um link oficial `https://wa.me/` com a mensagem codificada. */
export const buildWhatsAppUrl = (message?: string): string => {
  const baseUrl = `https://wa.me/${WHATSAPP_NUMBER}`;

  if (!message) {
    return baseUrl;
  }

  return `${baseUrl}?text=${encodeURIComponent(message)}`;
};

/** Formata o número para exibição: (67) 98457-5415. */
export const formatWhatsAppNumber = (number: string = WHATSAPP_NUMBER): string =>
  formatBrazilianPhone(number);
