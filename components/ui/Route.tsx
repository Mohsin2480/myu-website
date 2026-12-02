import type { ReactNode } from "react";
import { cn } from "@/lib/format";
import { Container } from "./Container";
import type { Tone } from "./Section";

/**
 * The Builder Line. <Route> draws one continuous track through its <Stop>s; the mint fill
 * follows the reader down the page (CSS scroll-driven, static where unsupported or with
 * reduced motion). Each <Stop> is a full-bleed band whose station dot sits on the track,
 * level with the stop's heading.
 */
export function Route({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("route [--route-end:0px] [--route-start:4.5rem] md:[--route-start:6rem]", className)}>
      {children}
    </div>
  );
}

const toneClass: Record<Tone, string> = {
  ground: "bg-ground [--stop-bg:var(--color-ground)]",
  concrete: "bg-concrete [--stop-bg:var(--color-concrete)]",
  navy: "on-navy [--stop-bg:var(--color-navy)]",
};

export function Stop({
  id,
  name,
  tone = "ground",
  labelledBy,
  terminus,
  className,
  contentClassName,
  children,
}: {
  id?: string;
  /** Station name shown beside the dot (screen readers get it through the heading). */
  name: string;
  tone?: Tone;
  labelledBy?: string;
  terminus?: boolean;
  className?: string;
  contentClassName?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("relative section-y", toneClass[tone], className)}
    >
      <Container className="relative">
        <StationMarker name={name} terminus={terminus} />
        <div className={cn("pl-[var(--rail)]", contentClassName)}>{children}</div>
      </Container>
    </section>
  );
}

/** The dot (or terminus ring) and the station name, placed in the rail. */
export function StationMarker({
  name,
  terminus,
  className,
}: {
  name: string;
  terminus?: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute top-0 left-[var(--gutter)] z-[3] flex w-[var(--rail)] flex-col items-center gap-2",
        className,
      )}
    >
      {terminus ? (
        <span className="grid size-7 place-items-center rounded-full bg-ink shadow-[0_0_0_5px_var(--stop-bg,var(--color-ground))]">
          <span className="size-3 rounded-full bg-mint" />
        </span>
      ) : (
        <span className="station-dot" />
      )}
      <span className="hidden max-w-[5.5rem] rounded-xs bg-[var(--stop-bg,var(--color-ground))] px-1.5 py-0.5 text-center t-label text-ink-2 md:block">
        {name}
      </span>
    </div>
  );
}
