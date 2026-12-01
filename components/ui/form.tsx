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
