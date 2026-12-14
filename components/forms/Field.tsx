import type { ReactNode } from "react";

/** Label, hint and error wiring for a single form control. The control receives ids via render prop. */
export function Field({
  id,
  label,
  hint,
  error,
  required,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children: (props: { id: string; "aria-describedby"?: string; "aria-invalid": boolean; "aria-required"?: boolean }) => ReactNode;
}) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;
  return (
    <div className={error ? "field field--error" : "field"}>
      <label htmlFor={id} className="field__label">
        {label}
        {required ? <span className="field__req"> (required)</span> : <span className="field__opt"> (optional)</span>}
      </label>
      {hint ? <p id={hintId} className="field__hint">{hint}</p> : null}
      {children({ id, "aria-describedby": describedBy, "aria-invalid": Boolean(error), "aria-required": required || undefined })}
      {error ? <p id={errorId} className="field__error">{error}</p> : null}
    </div>
  );
}
