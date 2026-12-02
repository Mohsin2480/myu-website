"use client";

import { cn } from "@/lib/format";

/**
 * Segmented filter: a toggle-button group (aria-pressed). Used for event views, gallery
 * albums, admin status filters and the markdown write/preview switch.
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
    <div
      role="group"
      aria-label={label}
      className={cn("inline-flex max-w-full flex-wrap gap-1 rounded-[1.375rem] bg-concrete p-1", className)}
    >
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(o.value)}
            className={cn(
              "inline-flex h-10 items-center gap-2 rounded-full px-4 pt-[0.12em] text-small font-bold transition-[background-color,color,box-shadow] duration-[var(--dur)] ease-out",
              active
                ? "bg-panel text-ink shadow-[0_1px_2px_rgb(11_29_46/0.12),0_4px_12px_-4px_rgb(11_29_46/0.18)]"
                : "text-ink-2 hover:text-ink",
            )}
          >
            {o.label}
            {o.count !== undefined ? (
              <span className={cn("t-data text-label", active ? "text-ink-2" : "text-ink-3")}>{o.count}</span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
