import type { ReactNode } from "react";

interface FormFieldProps {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  className?: string;
  /** Recebe os atributos de acessibilidade que o controle deve aplicar. */
  children: (control: {
    id: string;
    "aria-invalid": boolean;
    "aria-describedby": string | undefined;
  }) => ReactNode;
}

export const FIELD_CONTROL_CLASSES =
  "block w-full rounded-control border border-border bg-white px-3.5 text-base text-ink transition-colors placeholder:text-muted hover:border-muted focus:border-brand-navy focus:outline-2 focus:outline-offset-0 focus:outline-brand-navy/15 aria-invalid:border-error";

/** Rótulo, controle e mensagem de erro associados por id. */
const FormField = ({
  id,
  label,
  optional = false,
  error,
  className,
  children,
}: FormFieldProps) => {
  const errorId = `${id}-error`;

  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="mb-1.5 block text-sm font-semibold text-brand-navy"
      >
        {label}
        {optional && (
          <span className="ml-1 font-normal text-muted">(opcional)</span>
        )}
      </label>
      {children({
        id,
        "aria-invalid": Boolean(error),
        "aria-describedby": error ? errorId : undefined,
      })}
      {error && (
        <p id={errorId} className="mt-1.5 text-sm text-error">
          {error}
        </p>
      )}
    </div>
  );
};

export default FormField;
