import { Plus } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/format";

/**
 * FAQ built on native <details>/<summary>: keyboard and screen-reader support built in,
 * several items can be open at once. `numbered` shows the order as station bullets.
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
    <div className={cn("border-t border-rule", className)}>
      {items.map((item, i) => (
        <details key={item.q} className="group border-b border-rule">
          <summary className="flex min-h-16 cursor-pointer list-none items-start gap-4 py-6 [&::-webkit-details-marker]:hidden">
            {numbered ? (
              <span
                aria-hidden
                className="mt-0.5 grid size-8 flex-none place-items-center rounded-full bg-ink t-data text-small font-extrabold text-ground"
              >
                {i + 1}
              </span>
            ) : null}
            <H className="flex-1 pt-1 text-subheading text-ink">{item.q}</H>
            <span
              aria-hidden
              className="grid size-10 flex-none place-items-center rounded-full border-2 border-ink text-ink transition-[transform,background-color,color] duration-[var(--dur)] ease-out group-open:rotate-45 group-open:bg-ink group-open:text-ground group-hover:bg-concrete group-open:group-hover:bg-ink"
            >
              <Plus className="size-5" strokeWidth={2.5} />
            </span>
          </summary>
          <div className={cn("max-w-prose pr-14 pb-7 text-body text-ink-2", numbered && "pl-12")}>
            {item.a}
          </div>
        </details>
      ))}
    </div>
  );
}
