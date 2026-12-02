import { cn } from "@/lib/format";

/** Mint circle with an ink tick, CAPS label (+8%). 2 to 4 items. */
export function CheckList({
  items,
  row,
  className,
}: {
  items: readonly string[];
  row?: boolean;
  className?: string;
}) {
  return (
    <ul className={cn("flex gap-4", row ? "flex-wrap items-center gap-x-6 gap-y-3" : "flex-col", className)}>
      {items.map((item) => (
        <li
          key={item}
          className="flex items-center gap-3 text-label font-semibold tracking-[0.08em] uppercase"
        >
          <span aria-hidden className="grid size-7 flex-none place-items-center rounded-pill bg-mint">
            <span className="mb-0.5 h-3 w-1.5 rotate-45 border-r-[3px] border-b-[3px] border-ink" />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Mono key/value pairs between two hairlines: date, time, venue. */
export function MetaStrip({
  items,
  className,
}: {
  items: ReadonlyArray<{ k: string; v: React.ReactNode }>;
  className?: string;
}) {
  return (
    <dl
      className={cn("flex flex-wrap gap-x-10 gap-y-4 border-y-[1.5px] border-line-divider py-4", className)}
    >
      {items.map(({ k, v }) => (
        <div key={k} className="flex flex-col gap-1">
          <dt className="font-mono text-label tracking-[0.1em] text-text-3 uppercase">{k}</dt>
          <dd className="t-data text-body text-text-1">{v}</dd>
        </div>
      ))}
    </dl>
  );
}
