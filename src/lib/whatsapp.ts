/** Número comercial no formato internacional, sem símbolos (docs/ARCHITECTURE.md §7). */
export const WHATSAPP_NUMBER = "5567984575415";

/** Mensagens iniciais documentadas em docs/CONTENT.md. */
export const WHATSAPP_MESSAGES = {
  seller:
    "Olá! Acessei o site da VENDMAZ e gostaria de conversar com um vendedor.",
  quote:
    "Olá! Gostaria de solicitar um orçamento e obter mais informações sobre os produtos da VENDMAZ.",
} as const;

/**
 * Mensagem de orçamento com a categoria escolhida.
 * Variação da mensagem `quote` (CONTENT.md §7). Texto a validar com a empresa.
 */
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
export const formatWhatsAppNumber = (number: string = WHATSAPP_NUMBER): string => {
  const local = number.replace(/^55/, "");
  const areaCode = local.slice(0, 2);
  const subscriber = local.slice(2);

  return `(${areaCode}) ${subscriber.slice(0, -4)}-${subscriber.slice(-4)}`;
};
