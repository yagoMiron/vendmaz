import { createResendProvider } from "@/lib/email/resend";
import type { EmailProvider } from "@/lib/email/types";

/**
 * Retorna o provedor configurado ou `null` quando faltam variáveis de
 * ambiente. Nesse caso a API responde erro: o envio nunca é simulado.
 *
 * Variáveis (ver .env.example):
 * - RESEND_API_KEY
 * - CONTACT_FROM_EMAIL  remetente verificado no provedor
 * - CONTACT_TO_EMAIL    e-mail comercial que recebe as solicitações
 */
export const getEmailProvider = (): EmailProvider | null => {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL;

  if (!apiKey || !from || !to) {
    return null;
  }

  return createResendProvider({ apiKey, from, to });
};

export type { EmailMessage, EmailProvider } from "@/lib/email/types";
