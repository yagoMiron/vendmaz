export interface EmailMessage {
  subject: string;
  text: string;
  html: string;
  /** E-mail do visitante, usado como "responder para" quando informado. */
  replyTo?: string;
}

/**
 * Contrato do provedor de e-mail. Para trocar de serviço, basta criar outra
 * implementação e selecioná-la em `src/lib/email/index.ts`.
 */
export interface EmailProvider {
  send: (message: EmailMessage) => Promise<void>;
}
