import { CircleAlert, CircleCheck } from "lucide-react";
import { useId, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { cn } from "@/lib/format";

/* White field, 1.5 px control border (3.4:1), ink border and ring on focus. */
const control =
  "w-full rounded-sm border border-rule-strong bg-panel px-4 text-body text-ink placeholder:text-ink-3 transition-[border-color,box-shadow] duration-[var(--dur-fast)] hover:border-ink-3 focus:border-ink focus:shadow-[0_0_0_3px_var(--color-mint)] focus-visible:outline-none aria-[invalid=true]:border-ink aria-[invalid=true]:bg-amber-wash disabled:opacity-60";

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
      <label htmlFor={id} className={cn("text-small font-bold text-ink", srLabel && "sr-only")}>
        {label}
        {optional ? <span className="font-normal text-ink-3"> (optional)</span> : null}
      </label>
      {children}
      {hint && !error ? (
        <p id={`${id}-hint`} className="text-label text-ink-3">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className="flex items-start gap-1.5 text-small font-semibold text-ink">
          <CircleAlert aria-hidden className="mt-0.5 size-4 flex-none" strokeWidth={2.5} />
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
        className={cn(control, "h-12")}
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
        className={cn(control, "h-12 pr-10")}
        {...rest}
      >
        {children}
      </select>
    </FieldShell>
  );
}

/** Checkbox with its label to the right; the whole row is the hit target. */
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
        className="mt-0.5 size-5 flex-none cursor-pointer accent-ink"
        {...rest}
      />
      <div className="flex flex-col gap-0.5">
        <label htmlFor={id} className="cursor-pointer text-body font-semibold text-ink">
          {label}
        </label>
        {hint ? (
          <p id={`${id}-hint`} className="text-label text-ink-3">
            {hint}
          </p>
        ) : null}
      </div>
    </div>
  );
}

/** Form-level status message (success or error), announced to screen readers. */
export function FormStatus({ tone, children }: { tone: "success" | "error"; children: ReactNode }) {
  const Icon = tone === "success" ? CircleCheck : CircleAlert;
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={cn(
        "flex items-start gap-3 rounded-sm px-4 py-3 text-body text-ink",
        tone === "success" ? "bg-mint-wash" : "bg-amber-wash",
      )}
    >
      <Icon
        aria-hidden
        className={cn("mt-1 size-5 flex-none", tone === "success" ? "text-mint-ink" : "text-ink")}
        strokeWidth={2.5}
      />
      <div>{children}</div>
    </div>
  );
}
