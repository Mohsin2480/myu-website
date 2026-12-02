import type { ReactNode } from "react";
import { cn } from "@/lib/format";

/**
 * A real sequence drawn as a short line: numbered stations joined by the mint track.
 * Horizontal from md up, vertical on phones.
 */
export function StepLine({
  steps,
  className,
}: {
  steps: ReadonlyArray<{ title: ReactNode; body?: ReactNode }>;
  className?: string;
}) {
  return (
    <ol
      className={cn("relative grid gap-8 md:grid-cols-[repeat(var(--n),minmax(0,1fr))] md:gap-6", className)}
      style={{ "--n": steps.length } as React.CSSProperties}
    >
      {steps.map((s, i) => (
        <li key={i} className="relative flex gap-5 md:flex-col md:gap-5">
          {/* track to the next station */}
          {i < steps.length - 1 ? (
            <span
              aria-hidden
              className="absolute top-12 bottom-[-2rem] left-[1.125rem] w-1 rounded-full bg-mint md:top-[1.125rem] md:right-[-1.5rem] md:bottom-auto md:left-12 md:h-1 md:w-auto"
            />
          ) : null}
          <span
            aria-hidden
            className="relative z-[1] grid size-10 flex-none place-items-center rounded-full bg-mint t-data text-lead font-extrabold text-navy"
          >
            {i + 1}
          </span>
          <div className="flex flex-col gap-1.5 pt-1.5 md:pt-0">
            <h3 className="text-subheading text-ink">{s.title}</h3>
            {s.body ? <p className="text-body text-ink-2">{s.body}</p> : null}
          </div>
        </li>
      ))}
    </ol>
  );
}
