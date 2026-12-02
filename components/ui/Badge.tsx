import type { ReactNode } from "react";
import { cn } from "@/lib/format";

/**
 * `tag`     = mint chip, ink text, 800 CAPS (LIVE, NEW, FEATURED). One per card.
 * `outline` = neutral status chip (DRAFT, HIDDEN, categories).
 */
export function Badge({
  variant = "outline",
  className,
  children,
}: {
  variant?: "tag" | "outline";
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-tag px-2.5 py-0.5 text-[0.75rem] leading-5 uppercase",
        variant === "tag"
          ? "bg-mint font-extrabold tracking-[0.12em] text-ink"
          : "border-[1.5px] border-line-divider font-semibold tracking-[0.12em] text-text-2",
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Outlined pill: edition, venue or mode. */
export function Pill({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-3 rounded-pill border-2 border-text-1 px-5 py-2 t-label tracking-[0.16em] text-text-1",
        className,
      )}
    >
      {children}
    </span>
  );
}
