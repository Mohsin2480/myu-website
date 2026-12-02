import type { ReactNode } from "react";
import { cn } from "@/lib/format";

/**
 * `tag`     = mint chip, navy text: one live state per item (Next up, Published, New)
 * `outline` = neutral status chip (Draft, Hidden, Past, categories)
 * `alert`   = amber service-alert chip (Sample, Ended)
 */
export function Badge({
  variant = "outline",
  className,
  children,
}: {
  variant?: "tag" | "outline" | "alert";
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex h-6 items-center gap-1.5 rounded-full px-2.5 pt-[0.12em] text-label font-bold whitespace-nowrap",
        variant === "tag" && "bg-mint text-navy",
        variant === "outline" && "border border-rule-strong text-ink-2",
        variant === "alert" && "bg-amber text-navy",
        className,
      )}
    >
      {children}
    </span>
  );
}
