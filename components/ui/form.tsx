import { useId, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { cn } from "@/lib/format";

/* surface-1 fill, 1.5 px divider border, mint border on focus. */
const control =
  "w-full rounded-tag border-[1.5px] border-line-divider bg-surface-1 px-4 text-body text-text-1 placeholder:text-text-3 transition-colors duration-150 focus:border-mint focus-visible:outline-offset-0 aria-[invalid=true]:border-text-1 disabled:opacity-60";

type FieldProps = {
  label: string;
  hint?: ReactNode;
  error?: string;
  optional?: boolean;
  className?: string;
  /** Hide the label visually (still read by screen readers). */
  srLabel?: boolean;
};

function FieldShell({
  id,
  label,
  hint,
  error,
  optional,
  className,
  srLabel,
  children,
}: FieldProps & { id: string; children: ReactNode }) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={id} className={cn("text-label font-semibold text-text-1", srLabel && "sr-only")}>
        {label}
        {optional ? <span className="font-normal text-text-3"> (optional)</span> : null}
      </label>
      {children}
      {hint && !error ? (
        <p id={`${id}-hint`} className="text-label text-text-3">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className="flex items-center gap-2 text-label font-semibold text-text-1">
          <span aria-hidden className="inline-block size-2 flex-none rounded-bar bg-mint" />
          {error}
        </p>
      ) : null}
    </div>
  );
}

function describedBy(id: string, hint?: ReactNode, error?: string) {
  return (
    [error ? `${id}-error` : null, hint && !error ? `${id}-hint` : null].filter(Boolean).join(" ") ||
    undefined
  );
}

export function Input({
  label,
  hint,
  error,
  optional,
  className,
  srLabel,
  id: idProp,
  ...rest
}: FieldProps & ComponentPropsWithoutRef<"input">) {
  const auto = useId();
  const id = idProp ?? auto;
  return (
    <FieldShell {...{ id, label, hint, error, optional, className, srLabel }}>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={cn(control, "min-h-12")}
        {...rest}
      />
    </FieldShell>
  );
}

export function Textarea({
  label,
  hint,
  error,
  optional,
  className,
  srLabel,
  id: idProp,
  rows = 5,
  ...rest
}: FieldProps & ComponentPropsWithoutRef<"textarea">) {
  const auto = useId();
  const id = idProp ?? auto;
  return (
    <FieldShell {...{ id, label, hint, error, optional, className, srLabel }}>
      <textarea
        id={id}
        rows={rows}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={cn(control, "py-3")}
        {...rest}
      />
    </FieldShell>
  );
}

export function Select({
  label,
  hint,
  error,
  optional,
  className,
  srLabel,
  id: idProp,
  children,
  ...rest
}: FieldProps & ComponentPropsWithoutRef<"select">) {
  const auto = useId();
  const id = idProp ?? auto;
  return (
    <FieldShell {...{ id, label, hint, error, optional, className, srLabel }}>
      <select
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={cn(control, "min-h-12 pr-10")}
        {...rest}
      >
        {children}
      </select>
    </FieldShell>
  );
}

/** Mint toggle checkbox with a label to its right. */
export function Checkbox({
  label,
  hint,
  className,
  id: idProp,
  ...rest
}: { label: string; hint?: string; className?: string } & Omit<ComponentPropsWithoutRef<"input">, "type">) {
  const auto = useId();
  const id = idProp ?? auto;
  return (
    <div className={cn("flex items-start gap-3", className)}>
      <input
        id={id}
        type="checkbox"
        aria-describedby={hint ? `${id}-hint` : undefined}
        className="mt-0.5 size-5 flex-none cursor-pointer accent-mint"
        {...rest}
      />
      <div className="flex flex-col gap-1">
        <label htmlFor={id} className="cursor-pointer text-body font-semibold text-text-1">
          {label}
        </label>
        {hint ? (
          <p id={`${id}-hint`} className="text-label text-text-3">
            {hint}
          </p>
        ) : null}
      </div>
    </div>
  );
}

/**
 * Radio buttons styled as pills (the FilterTabs look). Native radios keep arrow-key
 * navigation; the pill shows the focus ring of its hidden input.
 */
export function RadioGroup({
  label,
  name,
  options,
  value,
  onChange,
  hint,
  error,
  optional,
  className,
}: {
  label: string;
  name: string;
  options: ReadonlyArray<{ value: string; label: string }>;
  value: string;
  onChange: (value: string) => void;
  hint?: ReactNode;
  error?: string;
  optional?: boolean;
  className?: string;
}) {
  const id = useId();
  // The hint or error describes the whole group (aria-invalid is not valid on a radio).
  // data-invalid lets the form move focus to the first radio of an invalid group.
  return (
    <fieldset className={className} aria-describedby={describedBy(id, hint, error)}>
      <legend className="mb-2 text-label font-semibold text-text-1">
        {label}
        {optional ? <span className="font-normal text-text-3"> (optional)</span> : null}
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const checked = value === o.value;
          return (
            <label
              key={o.value}
              className={cn(
                "inline-flex min-h-11 cursor-pointer items-center rounded-pill border-2 px-4 t-label tracking-[0.16em] transition-colors duration-150",
                "has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-mint",
                checked
                  ? "border-mint bg-mint text-ink"
                  : error
                    ? "border-text-1 text-text-1 hover:bg-surface-2"
                    : "border-line-divider text-text-2 hover:border-text-1 hover:text-text-1",
              )}
            >
              <input
                type="radio"
                name={name}
                value={o.value}
                checked={checked}
                onChange={() => onChange(o.value)}
                data-invalid={error ? "true" : undefined}
                className="sr-only"
              />
              {o.label}
            </label>
          );
        })}
      </div>
      {hint && !error ? (
        <p id={`${id}-hint`} className="mt-2 text-label text-text-3">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className="mt-2 flex items-center gap-2 text-label font-semibold text-text-1">
          <span aria-hidden className="inline-block size-2 flex-none rounded-bar bg-mint" />
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}

/** Spam trap: off-screen, hidden from assistive tech and the tab order. Bots fill it in. */
export function Honeypot({ name }: { name: string }) {
  return (
    <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Extra information
        <input type="text" name={name} tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );
}

/** Form-level status message (success or error), announced to screen readers. */
export function FormStatus({ tone, children }: { tone: "success" | "error"; children: ReactNode }) {
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={cn(
        "rounded-tag border-[1.5px] px-4 py-3 text-body",
        tone === "success"
          ? "border-mint bg-surface-2 text-text-1"
          : "border-text-1 bg-surface-2 text-text-1",
      )}
    >
      {children}
    </div>
  );
}
