import nodemailer from "nodemailer";
import type { EmailMessage, EmailProvider } from "@/lib/email/types";

interface SmtpConfig {
  host: string;
  port: number;
  user: string;
  password: string;
  /** Remetente exibido (deve ser a própria conta ou um alias dela no Google Workspace). */
  from: string;
  to: string;
}

const TIMEOUT_MS = 10_000;

/** Envio por SMTP (Google Workspace: smtp.gmail.com com "senha de app"). */
export const createSmtpProvider = ({
  host,
  port,
  user,
  password,
  from,
  to,
}: SmtpConfig): EmailProvider => {
  const transporter = nodemailer.createTransport({
    host,
    port,
    // 465 usa TLS direto; 587 usa STARTTLS.
    secure: port === 465,
    auth: { user, pass: password },
    connectionTimeout: TIMEOUT_MS,
    greetingTimeout: TIMEOUT_MS,
    socketTimeout: TIMEOUT_MS,
  });

  return {
    send: async (message: EmailMessage): Promise<void> => {
      await transporter.sendMail({
        from,
        to,
        subject: message.subject,
        text: message.text,
        html: message.html,
        replyTo: message.replyTo,
      });
    },
  };
};
