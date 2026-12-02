"use client";

import { Pause, Play } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/format";

/**
 * Infinite highlights ticker. Pauses on hover/focus and with its own pause button
 * (WCAG 2.2.2); with reduced motion it becomes a static, wrapped list. Screen readers get
 * the list once (the duplicate is hidden).
 */
export function Marquee({ items, className }: { items: readonly string[]; className?: string }) {
  const [paused, setPaused] = useState(false);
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
      data-paused={paused || undefined}
      className={cn(
        "marquee relative flex items-center border-y-[1.5px] border-line-divider bg-bg-deep",
        className,
      )}
    >
      <div className="min-w-0 flex-1 overflow-hidden py-4">
        <ul aria-label="Highlights" className="marquee-track flex w-max gap-y-3">
          {row(false)}
          {row(true)}
        </ul>
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        className="marquee-toggle grid size-11 flex-none place-items-center border-l-[1.5px] border-line-divider text-text-2 transition-colors duration-150 hover:text-mint"
      >
        {paused ? <Play aria-hidden className="size-4" /> : <Pause aria-hidden className="size-4" />}
        <span className="sr-only">{paused ? "Play highlights" : "Pause highlights"}</span>
      </button>
    </div>
  );
}
