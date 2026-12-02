import { cn } from "@/lib/format";

/**
 * Infinite highlights ticker. Pauses on hover/focus; with reduced motion it becomes a
 * static, wrapped list. Screen readers get the list once (the duplicate is hidden).
 */
export function Marquee({ items, className }: { items: readonly string[]; className?: string }) {
  const row = (dup: boolean) =>
    items.map((item, i) => (
      <li
        key={`${dup ? "d" : "o"}-${i}`}
        data-dup={dup || undefined}
        aria-hidden={dup || undefined}
        className="flex flex-none items-center gap-6 pr-6 t-label text-text-1"
      >
        <span>{item}</span>
        <span aria-hidden className="size-2.5 flex-none bg-mint" />
      </li>
    ));
  return (
    <div
      className={cn(
        "marquee overflow-hidden border-y-[1.5px] border-line-divider bg-bg-deep py-4",
        className,
      )}
    >
      <ul aria-label="Highlights" className="marquee-track flex w-max gap-y-3">
        {row(false)}
        {row(true)}
      </ul>
    </div>
  );
}
