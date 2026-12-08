type ClassValue = string | false | null | undefined;

/** Concatena classes condicionalmente, ignorando valores falsos. */
export const cn = (...classes: ClassValue[]): string =>
  classes.filter(Boolean).join(" ");
