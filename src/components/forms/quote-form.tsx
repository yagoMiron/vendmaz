"use client";

import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { CircleAlert, CircleCheck, LoaderCircle } from "lucide-react";
import FormField, { FIELD_CONTROL_CLASSES } from "@/components/forms/form-field";
import WhatsAppIcon from "@/components/icons/whatsapp-icon";
import { buttonClasses } from "@/components/ui/button-link";
import { categories } from "@/data/categories";
import {
  formatPhone,
  getCategoryName,
  normalizeQuoteRequest,
  QUOTE_LIMITS,
  validateQuoteRequest,
} from "@/lib/contact-validation";
import {
  buildCategoryQuoteMessage,
  buildWhatsAppUrl,
  WHATSAPP_MESSAGES,
} from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import type {
  QuoteApiResponse,
  QuoteErrorCode,
  QuoteField,
  QuoteFieldErrors,
  QuotePayload,
  QuoteRequest,
} from "@/types/contact";

type FormStatus = "idle" | "submitting" | "success" | "error";

const EMPTY_FORM: QuoteRequest = {
  name: "",
  company: "",
  phone: "",
  email: "",
  category: "",
  message: "",
};

// Textos de docs/CONTENT.md §7.
const SUCCESS_MESSAGE =
  "Solicitação enviada com sucesso! Nossa equipe comercial recebeu seus dados.";
const VALIDATION_ERROR_MESSAGE =
  "Não foi possível enviar sua solicitação. Verifique os dados e tente novamente.";
// Falhas do servidor: os dados estão corretos, então o texto orienta outra via.
const SERVER_ERROR_MESSAGE =
  "Não foi possível enviar sua solicitação agora. Tente novamente em alguns minutos ou fale com nossa equipe pelo WhatsApp.";

const getErrorMessage = (code: QuoteErrorCode): string =>
  code === "validation_error" || code === "invalid_request"
    ? VALIDATION_ERROR_MESSAGE
    : SERVER_ERROR_MESSAGE;

const QuoteForm = () => {
  const [values, setValues] = useState<QuoteRequest>(EMPTY_FORM);
  const [errors, setErrors] = useState<QuoteFieldErrors>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [hasSubmitted, setHasSubmitted] = useState<boolean>(false);
  const [honeypot, setHoneypot] = useState<string>("");
  const startedAtRef = useRef<number>(0);
  const feedbackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAtRef.current = Date.now();

    // "Consultar categoria" nos cards: pré-seleciona a categoria no formulário.
    const handleCategoryClick = (event: MouseEvent): void => {
      const target = event.target;
      if (!(target instanceof Element)) {
        return;
      }

      const link = target.closest<HTMLAnchorElement>("a[data-category]");
      const slug = link?.dataset.category;
      if (!slug || !getCategoryName(slug)) {
        return;
      }

      setValues((current) => ({ ...current, category: slug }));
      setErrors((current) => ({ ...current, category: undefined }));
    };

    document.addEventListener("click", handleCategoryClick);
    return () => document.removeEventListener("click", handleCategoryClick);
  }, []);

  useEffect(() => {
    if (status === "success" || status === "error") {
      feedbackRef.current?.focus();
    }
  }, [status]);

  const updateField = (field: QuoteField, value: string): void => {
    const nextValues = { ...values, [field]: value };
    setValues(nextValues);

    // Depois da primeira tentativa, revalida enquanto o usuário corrige.
    if (hasSubmitted) {
      const nextErrors = validateQuoteRequest(normalizeQuoteRequest(nextValues));
      setErrors((current) => ({ ...current, [field]: nextErrors[field] }));
    }
  };

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ): void => {
    const field = event.target.name as QuoteField;
    const value =
      field === "phone" ? formatPhone(event.target.value) : event.target.value;
    updateField(field, value);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    setHasSubmitted(true);

    const data = normalizeQuoteRequest(values);
    const validationErrors = validateQuoteRequest(data);
    setErrors(validationErrors);

    const firstInvalid = Object.keys(validationErrors)[0];
    if (firstInvalid) {
      document.getElementById(`quote-${firstInvalid}`)?.focus();
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    const payload: QuotePayload = {
      ...data,
      website: honeypot,
      startedAt: startedAtRef.current,
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as QuoteApiResponse;

      if (result.ok) {
        setStatus("success");
        setValues(EMPTY_FORM);
        setErrors({});
        setHasSubmitted(false);
        return;
      }

      if (result.fieldErrors) {
        setErrors(result.fieldErrors);
      }
      setErrorMessage(getErrorMessage(result.error));
      setStatus("error");
    } catch {
      setErrorMessage(SERVER_ERROR_MESSAGE);
      setStatus("error");
    }
  };

  const isSubmitting = status === "submitting";
  const selectedCategoryName = getCategoryName(values.category);
  const whatsAppFallbackUrl = buildWhatsAppUrl(
    selectedCategoryName
      ? buildCategoryQuoteMessage(selectedCategoryName)
      : WHATSAPP_MESSAGES.quote,
  );

  return (
    <form onSubmit={handleSubmit} noValidate aria-describedby="quote-required-note">
      <p id="quote-required-note" className="sr-only">
        Campos sem a indicação opcional são obrigatórios.
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="quote-name" label="Nome completo" error={errors.name} className="sm:col-span-2">
          {(control) => (
            <input
              {...control}
              name="name"
              type="text"
              autoComplete="name"
              required
              maxLength={QUOTE_LIMITS.nameMax}
              value={values.name}
              onChange={handleChange}
              className={cn(FIELD_CONTROL_CLASSES, "h-12")}
            />
          )}
        </FormField>

        <FormField id="quote-company" label="Empresa" optional error={errors.company}>
          {(control) => (
            <input
              {...control}
              name="company"
              type="text"
              autoComplete="organization"
              maxLength={QUOTE_LIMITS.companyMax}
              value={values.company}
              onChange={handleChange}
              className={cn(FIELD_CONTROL_CLASSES, "h-12")}
            />
          )}
        </FormField>

        <FormField id="quote-phone" label="Telefone / WhatsApp" error={errors.phone}>
          {(control) => (
            <input
              {...control}
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              placeholder="(00) 00000-0000"
              required
              value={values.phone}
              onChange={handleChange}
              className={cn(FIELD_CONTROL_CLASSES, "h-12")}
            />
          )}
        </FormField>

        <FormField id="quote-email" label="E-mail" optional error={errors.email}>
          {(control) => (
            <input
              {...control}
              name="email"
              type="email"
              autoComplete="email"
              maxLength={QUOTE_LIMITS.emailMax}
              value={values.email}
              onChange={handleChange}
              className={cn(FIELD_CONTROL_CLASSES, "h-12")}
            />
          )}
        </FormField>

        <FormField id="quote-category" label="Categoria de interesse" error={errors.category}>
          {(control) => (
            <select
              {...control}
              name="category"
              required
              value={values.category}
              onChange={handleChange}
              className={cn(
                FIELD_CONTROL_CLASSES,
                "h-12 appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23101f46%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-size-[1.25rem] bg-position-[right_0.875rem_center] bg-no-repeat pr-10",
                !values.category && "text-muted",
              )}
            >
              <option value="" disabled>
                Selecione
              </option>
              {categories.map((category) => (
                <option key={category.slug} value={category.slug} className="text-ink">
                  {category.name}
                </option>
              ))}
            </select>
          )}
        </FormField>

        <FormField id="quote-message" label="Mensagem" error={errors.message} className="sm:col-span-2">
          {(control) => (
            <textarea
              {...control}
              name="message"
              rows={5}
              required
              maxLength={QUOTE_LIMITS.messageMax}
              placeholder="Informe os produtos, quantidades e outros detalhes."
              value={values.message}
              onChange={handleChange}
              className={cn(FIELD_CONTROL_CLASSES, "min-h-32 resize-y py-3")}
            />
          )}
        </FormField>
      </div>

      {/* Honeypot: invisível para pessoas, preenchido por robôs. */}
      <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
        <label htmlFor="quote-website">Não preencha este campo</label>
        <input
          id="quote-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(event) => setHoneypot(event.target.value)}
        />
      </div>

      <div
        ref={feedbackRef}
        tabIndex={-1}
        role="status"
        aria-live="polite"
        className="outline-none"
      >
        {status === "success" && (
          <p className="mt-6 flex gap-3 rounded-control border border-success/30 bg-success/8 p-4 text-[0.9375rem] font-medium text-success">
            <CircleCheck className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
            {SUCCESS_MESSAGE}
          </p>
        )}
        {status === "error" && (
          <div className="mt-6 rounded-control border border-error/30 bg-error/6 p-4 text-[0.9375rem]">
            <p className="flex gap-3 font-medium text-error">
              <CircleAlert className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
              {errorMessage}
            </p>
            {errorMessage === SERVER_ERROR_MESSAGE && (
              <a
                href={whatsAppFallbackUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 ml-8 inline-flex items-center gap-2 font-semibold text-brand-navy underline decoration-whatsapp decoration-2 underline-offset-4"
              >
                <WhatsAppIcon className="size-4" />
                Enviar pelo WhatsApp
              </a>
            )}
          </div>
        )}
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        {/* CONTEÚDO A CONFIRMAR: aviso de privacidade (LGPD) até existir a política aprovada. */}
        <p className="text-[0.8125rem] leading-relaxed text-muted sm:max-w-xs">
          Seus dados serão usados apenas para responder a esta solicitação.
        </p>
        <button
          type="submit"
          disabled={isSubmitting}
          className={buttonClasses("primary", "lg", "shrink-0")}
        >
          {isSubmitting && (
            <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />
          )}
          {isSubmitting ? "Enviando..." : "Enviar solicitação"}
        </button>
      </div>
    </form>
  );
};

export default QuoteForm;
