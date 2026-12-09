/** Dados enviados pelo formulário de orçamento. */
export interface QuoteRequest {
  name: string;
  company: string;
  phone: string;
  email: string;
  /** Slug de uma categoria de src/data/categories.ts. */
  category: string;
  message: string;
}

export type QuoteField = keyof QuoteRequest;

export type QuoteFieldErrors = Partial<Record<QuoteField, string>>;

/** Campos extras usados apenas para proteção contra spam. */
export interface QuoteAntiSpam {
  /** Honeypot: campo invisível que pessoas não preenchem. */
  website: string;
  /** Momento (ms) em que o formulário foi exibido. */
  startedAt: number;
}

export type QuotePayload = QuoteRequest & QuoteAntiSpam;

export type QuoteErrorCode =
  | "invalid_request"
  | "validation_error"
  | "rate_limited"
  | "not_configured"
  | "delivery_failed";

export type QuoteApiResponse =
  | { ok: true }
  | { ok: false; error: QuoteErrorCode; fieldErrors?: QuoteFieldErrors };
