"use client";

import { cn } from "@/lib/format";

/**
 * Filter chips as a toggle-button group (aria-pressed). Used for gallery albums and the
 * Upcoming / Past switch on Events.
 */
export function FilterTabs({
  label,
  options,
  value,
  onChange,
  className,
}: {
  label: string;
  options: Array<{ value: string; label: string; count?: number }>;
  value: string;
  onChange: (value: string) => void;
  className?: string;
}) {
  return (
    <div role="group" aria-label={label} className={cn("flex flex-wrap gap-2", className)}>
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(o.value)}
            className={cn(
              "inline-flex min-h-11 items-center gap-2 rounded-pill border-2 px-4 t-label tracking-[0.16em] transition-colors duration-150",
              active
                ? "border-mint bg-mint text-ink"
                : "border-line-divider text-text-2 hover:border-text-1 hover:text-text-1",
            )}
          >
            {o.label}
            {o.count !== undefined ? (
              <span className={cn("t-data", active ? "text-ink" : "text-text-3")}>{o.count}</span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
