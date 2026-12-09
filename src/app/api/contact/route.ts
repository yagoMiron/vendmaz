import { NextResponse } from "next/server";
import {
  normalizeQuoteRequest,
  validateQuoteRequest,
} from "@/lib/contact-validation";
import { getEmailProvider } from "@/lib/email";
import { buildQuoteEmail } from "@/lib/email/quote-template";
import type { QuoteApiResponse, QuoteErrorCode } from "@/types/contact";

const MAX_BODY_BYTES = 10_000;
/** Envios mais rápidos que isso a partir da abertura da página são tratados como robôs. */
const MIN_FILL_TIME_MS = 3_000;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;

/*
 * Limite simples por IP, em memória. Reduz abusos em um único servidor;
 * em hospedagem serverless cada instância tem sua própria contagem.
 */
const requestLog = new Map<string, number[]>();

const isRateLimited = (ip: string, now: number): boolean => {
  const recent = (requestLog.get(ip) ?? []).filter(
    (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS,
  );

  if (recent.length >= RATE_LIMIT_MAX) {
    requestLog.set(ip, recent);
    return true;
  }

  recent.push(now);
  requestLog.set(ip, recent);
  return false;
};

const getClientIp = (request: Request): string =>
  request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
  request.headers.get("x-real-ip") ||
  "unknown";

const STATUS_BY_ERROR: Record<QuoteErrorCode, number> = {
  invalid_request: 400,
  validation_error: 422,
  rate_limited: 429,
  not_configured: 503,
  delivery_failed: 502,
};

const respond = (body: QuoteApiResponse): NextResponse<QuoteApiResponse> =>
  NextResponse.json(body, {
    status: body.ok ? 200 : STATUS_BY_ERROR[body.error],
  });

export const POST = async (
  request: Request,
): Promise<NextResponse<QuoteApiResponse>> => {
  const rawBody = await request.text();

  if (rawBody.length > MAX_BODY_BYTES) {
    return respond({ ok: false, error: "invalid_request" });
  }

  let payload: unknown;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return respond({ ok: false, error: "invalid_request" });
  }

  const source =
    typeof payload === "object" && payload !== null
      ? (payload as Record<string, unknown>)
      : {};
  const now = Date.now();

  // Honeypot preenchido ou envio rápido demais: resposta neutra, nada é enviado.
  const honeypot = typeof source.website === "string" ? source.website : "";
  const startedAt =
    typeof source.startedAt === "number" ? source.startedAt : now;
  if (honeypot.trim() !== "" || now - startedAt < MIN_FILL_TIME_MS) {
    return respond({ ok: false, error: "invalid_request" });
  }

  if (isRateLimited(getClientIp(request), now)) {
    return respond({ ok: false, error: "rate_limited" });
  }

  const data = normalizeQuoteRequest(payload);
  const fieldErrors = validateQuoteRequest(data);
  if (Object.keys(fieldErrors).length > 0) {
    return respond({ ok: false, error: "validation_error", fieldErrors });
  }

  const provider = getEmailProvider();
  if (!provider) {
    console.error("[contact] Envio de e-mail não configurado.");
    return respond({ ok: false, error: "not_configured" });
  }

  try {
    await provider.send(buildQuoteEmail(data));
  } catch (error) {
    // Registra apenas a falha técnica, sem dados pessoais do visitante.
    console.error(
      "[contact] Falha no envio:",
      error instanceof Error ? error.message : "erro desconhecido",
    );
    return respond({ ok: false, error: "delivery_failed" });
  }

  return respond({ ok: true });
};
