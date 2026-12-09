import type { EmailMessage, EmailProvider } from "@/lib/email/types";

interface ResendConfig {
  apiKey: string;
  from: string;
  to: string;
}

const RESEND_ENDPOINT = "https://api.resend.com/emails";
const REQUEST_TIMEOUT_MS = 10_000;

/**
 * Envio via API HTTP do Resend (https://resend.com/docs/api-reference).
 * Usa `fetch` nativo: nenhuma dependência adicional.
 */
export const createResendProvider = ({
  apiKey,
  from,
  to,
}: ResendConfig): EmailProvider => ({
  send: async (message: EmailMessage): Promise<void> => {
    const response = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject: message.subject,
        text: message.text,
        html: message.html,
        ...(message.replyTo ? { reply_to: message.replyTo } : {}),
      }),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });

    if (!response.ok) {
      throw new Error(`Resend respondeu com status ${response.status}`);
    }
  },
});
