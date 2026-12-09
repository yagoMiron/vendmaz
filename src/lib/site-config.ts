/*
 * Dados de contato lidos de variáveis de ambiente (ver .env.example).
 * O acesso é literal (`process.env.NEXT_PUBLIC_X`) para que o Next.js
 * substitua os valores no build, inclusive nos Client Components.
 * Se alguma variável faltar, o build falha em vez de publicar dados inventados.
 */
const requireValue = (name: string, value: string | undefined): string => {
  if (!value || value.trim() === "") {
    throw new Error(
      `Variável de ambiente ${name} não definida. Copie .env.example para .env.local e preencha.`,
    );
  }
  return value.trim();
};

/** Variável opcional: vazia ou ausente significa "ainda não informado". */
const optionalValue = (value: string | undefined): string | undefined => {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
};

const digitsOnly = (value: string): string => value.replace(/\D/g, "");

/** Formata telefone brasileiro com DDI: 556725251312 → (67) 2525-1312. */
export const formatBrazilianPhone = (internationalNumber: string): string => {
  const local = internationalNumber.replace(/^55/, "");
  const area = local.slice(0, 2);
  const subscriber = local.slice(2);

  return `(${area}) ${subscriber.slice(0, -4)}-${subscriber.slice(-4)}`;
};

const phoneDigits = digitsOnly(
  requireValue("NEXT_PUBLIC_PHONE", process.env.NEXT_PUBLIC_PHONE),
);
const whatsappDigits = digitsOnly(
  requireValue(
    "NEXT_PUBLIC_WHATSAPP_NUMBER",
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER,
  ),
);
const siteUrl = requireValue(
  "NEXT_PUBLIC_SITE_URL",
  process.env.NEXT_PUBLIC_SITE_URL,
).replace(/\/+$/, "");

const address = optionalValue(process.env.NEXT_PUBLIC_ADDRESS);
const mapsUrl = optionalValue(process.env.NEXT_PUBLIC_MAPS_URL);

export const siteConfig = {
  /** Endereço da loja (NEXT_PUBLIC_ADDRESS). Quando ausente, a página não exibe o bloco. */
  address,
  /** Link do Google Maps (NEXT_PUBLIC_MAPS_URL). Quando ausente, o botão "Ver localização" não aparece. */
  mapsUrl,
  /** Telefone fixo no formato internacional, só dígitos. */
  phone: {
    number: phoneDigits,
    display: formatBrazilianPhone(phoneDigits),
    href: `tel:+${phoneDigits}`,
  },
  /** WhatsApp comercial no formato internacional, só dígitos. */
  whatsappNumber: whatsappDigits,
  website: {
    url: siteUrl,
    display: siteUrl.replace(/^https?:\/\//, ""),
  },
} as const;
