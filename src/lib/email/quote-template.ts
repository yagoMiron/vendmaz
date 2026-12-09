import { getCategoryName } from "@/lib/contact-validation";
import type { EmailMessage } from "@/lib/email/types";
import type { QuoteRequest } from "@/types/contact";

const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const NOT_INFORMED = "Não informado";

/** Monta o e-mail enviado à equipe comercial a partir de uma solicitação válida. */
export const buildQuoteEmail = (data: QuoteRequest): EmailMessage => {
  const categoryName = getCategoryName(data.category) ?? data.category;

  const rows: Array<[string, string]> = [
    ["Nome", data.name],
    ["Empresa", data.company || NOT_INFORMED],
    ["Telefone / WhatsApp", data.phone],
    ["E-mail", data.email || NOT_INFORMED],
    ["Categoria de interesse", categoryName],
  ];

  const text = [
    "Nova solicitação de orçamento pelo site VENDMAZ.",
    "",
    ...rows.map(([label, value]) => `${label}: ${value}`),
    "",
    "Mensagem:",
    data.message,
  ].join("\n");

  const htmlRows = rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:6px 16px 6px 0;color:#6b7280;vertical-align:top">${escapeHtml(label)}</td><td style="padding:6px 0;color:#171717;font-weight:600">${escapeHtml(value)}</td></tr>`,
    )
    .join("");

  const html = `<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.5;color:#252525">
  <h1 style="font-size:20px;color:#101f46;margin:0 0 16px">Nova solicitação de orçamento</h1>
  <table style="border-collapse:collapse">${htmlRows}</table>
  <h2 style="font-size:16px;color:#101f46;margin:24px 0 8px">Mensagem</h2>
  <p style="white-space:pre-wrap;margin:0">${escapeHtml(data.message)}</p>
</div>`;

  return {
    subject: `Orçamento pelo site: ${categoryName} - ${data.name}`,
    text,
    html,
    replyTo: data.email || undefined,
  };
};
