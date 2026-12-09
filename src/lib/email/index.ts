import { createSmtpProvider } from "@/lib/email/smtp";
import type { EmailProvider } from "@/lib/email/types";

const DEFAULT_SMTP_HOST = "smtp.gmail.com";
const DEFAULT_SMTP_PORT = 465;

/**
 * Retorna o provedor configurado ou `null` quando faltam variáveis de
 * ambiente. Nesse caso a API responde erro: o envio nunca é simulado.
 * Variáveis documentadas em .env.example.
 */
export const getEmailProvider = (): EmailProvider | null => {
  const user = process.env.SMTP_USER;
  const password = process.env.SMTP_PASSWORD;
  const to = process.env.CONTACT_TO_EMAIL;

  if (!user || !password || !to) {
    return null;
  }

  return createSmtpProvider({
    host: process.env.SMTP_HOST || DEFAULT_SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || DEFAULT_SMTP_PORT,
    user,
    password,
    from: process.env.CONTACT_FROM_EMAIL || user,
    to,
  });
};

export type { EmailMessage, EmailProvider } from "@/lib/email/types";
