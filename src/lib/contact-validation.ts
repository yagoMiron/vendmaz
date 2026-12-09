import { categories } from "@/data/categories";
import type { QuoteFieldErrors, QuoteRequest } from "@/types/contact";

/** Regras compartilhadas entre o formulário (cliente) e a API (servidor). */
export const QUOTE_LIMITS = {
  nameMin: 3,
  nameMax: 100,
  companyMax: 120,
  emailMax: 160,
  messageMin: 10,
  messageMax: 2000,
} as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const CATEGORY_SLUGS: ReadonlySet<string> = new Set(
  categories.map((category) => category.slug),
);

export const onlyDigits = (value: string): string => value.replace(/\D/g, "");

/** Formata telefone brasileiro enquanto o usuário digita: (67) 98457-5415. */
export const formatPhone = (value: string): string => {
  const digits = onlyDigits(value).slice(0, 11);

  if (digits.length <= 2) {
    return digits.length ? `(${digits}` : "";
  }

  const area = digits.slice(0, 2);
  const rest = digits.slice(2);
  const splitAt = rest.length > 8 ? 5 : 4;

  if (rest.length <= splitAt) {
    return `(${area}) ${rest}`;
  }

  return `(${area}) ${rest.slice(0, splitAt)}-${rest.slice(splitAt)}`;
};

const asTrimmedString = (value: unknown): string =>
  typeof value === "string" ? value.trim() : "";

/** Normaliza qualquer entrada (ex.: JSON recebido) para o formato do formulário. */
export const normalizeQuoteRequest = (input: unknown): QuoteRequest => {
  const source =
    typeof input === "object" && input !== null
      ? (input as Record<string, unknown>)
      : {};

  return {
    name: asTrimmedString(source.name).replace(/\s+/g, " "),
    company: asTrimmedString(source.company),
    phone: asTrimmedString(source.phone),
    email: asTrimmedString(source.email).toLowerCase(),
    category: asTrimmedString(source.category),
    message: asTrimmedString(source.message),
  };
};

export const validateQuoteRequest = (data: QuoteRequest): QuoteFieldErrors => {
  const errors: QuoteFieldErrors = {};

  if (
    data.name.length < QUOTE_LIMITS.nameMin ||
    data.name.length > QUOTE_LIMITS.nameMax
  ) {
    errors.name = "Informe seu nome completo.";
  }

  if (data.company.length > QUOTE_LIMITS.companyMax) {
    errors.company = `Use no máximo ${QUOTE_LIMITS.companyMax} caracteres.`;
  }

  const phoneDigits = onlyDigits(data.phone);
  if (phoneDigits.length < 10 || phoneDigits.length > 11) {
    errors.phone = "Informe um telefone com DDD.";
  }

  if (
    data.email &&
    (!EMAIL_PATTERN.test(data.email) ||
      data.email.length > QUOTE_LIMITS.emailMax)
  ) {
    errors.email = "Informe um e-mail válido ou deixe o campo em branco.";
  }

  if (!CATEGORY_SLUGS.has(data.category)) {
    errors.category = "Selecione uma categoria.";
  }

  if (data.message.length < QUOTE_LIMITS.messageMin) {
    errors.message = `Descreva o que você precisa (mínimo de ${QUOTE_LIMITS.messageMin} caracteres).`;
  } else if (data.message.length > QUOTE_LIMITS.messageMax) {
    errors.message = `Use no máximo ${QUOTE_LIMITS.messageMax} caracteres.`;
  }

  return errors;
};

export const getCategoryName = (slug: string): string | undefined =>
  categories.find((category) => category.slug === slug)?.name;
