"use client";

import { Pause, Play } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/format";

/**
 * The service-announcement strip under the hero. Infinite loop that pauses on hover/focus
 * and with its own button (WCAG 2.2.2); with reduced motion it becomes a static, wrapped
 * list. Screen readers get the list once.
 */
export function Marquee({ items, className }: { items: readonly string[]; className?: string }) {
  const [paused, setPaused] = useState(false);
  const row = (dup: boolean) =>
    items.map((item, i) => (
      <li
        key={`${dup ? "d" : "o"}-${i}`}
        data-dup={dup || undefined}
        aria-hidden={dup || undefined}
        className="flex flex-none items-center gap-7 pr-7 text-lead font-bold whitespace-nowrap text-on-navy"
      >
        <span>{item}</span>
        <span aria-hidden className="size-2.5 flex-none rounded-full bg-mint" />
      </li>
    ));
  return (
    <div
      data-paused={paused || undefined}
      className={cn("marquee relative flex items-center on-navy", className)}
    >
      <div className="min-w-0 flex-1 overflow-hidden py-5">
        <ul aria-label="Highlights" className="marquee-track flex w-max gap-y-3">
          {row(false)}
          {row(true)}
        </ul>
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        className="marquee-toggle mx-3 grid size-11 flex-none place-items-center rounded-full border border-navy-line text-on-navy-2 transition-colors duration-[var(--dur-fast)] hover:border-mint hover:text-mint-ink"
      >
        {paused ? <Play aria-hidden className="size-4" /> : <Pause aria-hidden className="size-4" />}
        <span className="sr-only">{paused ? "Play highlights" : "Pause highlights"}</span>
      </button>
    </div>
  );
}
