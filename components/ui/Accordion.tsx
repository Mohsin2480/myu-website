import { Plus } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/format";

/**
 * Accessible FAQ built on native <details>/<summary>: keyboard and screen-reader support
 * come for free, and several items can be open at once.
 */
export function Accordion({
  items,
  numbered,
  headingLevel: H = "h3",
  className,
}: {
  items: ReadonlyArray<{ q: string; a: ReactNode }>;
  numbered?: boolean;
  headingLevel?: "h3" | "h4";
  className?: string;
}) {
  return (
    <div className={cn("border-t-[1.5px] border-line-divider", className)}>
      {items.map((item, i) => (
        <details key={item.q} className="group border-b-[1.5px] border-line-divider">
          <summary className="flex min-h-14 cursor-pointer list-none items-start gap-4 py-5 [&::-webkit-details-marker]:hidden">
            {numbered ? (
              <span aria-hidden className="pt-0.5 t-data text-label text-text-3">
                {String(i + 1).padStart(2, "0")}
              </span>
            ) : null}
            <H className="flex-1 text-body font-semibold text-text-1">{item.q}</H>
            <Plus
              aria-hidden
              className="mt-0.5 size-6 flex-none text-mint transition-transform duration-150 ease-brand group-open:rotate-45"
              strokeWidth={2.5}
            />
          </summary>
          <div className={cn("pb-6 text-body text-text-2", numbered && "pl-10")}>{item.a}</div>
        </details>
      ))}
    </div>
  );
}
