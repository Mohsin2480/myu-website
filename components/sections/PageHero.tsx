import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/format";
import { Container } from "@/components/ui/Container";
import { StationMarker } from "@/components/ui/Route";

/**
 * Interior page opening: the "you are here" station in the rail with a short run of line
 * leading into the page, the page title and lead, actions, and an optional aside (sticker).
 */
export function PageHero({
  id,
  station,
  title,
  lead,
  children,
  aside,
  className,
}: {
  id: string;
  station: string;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
  aside?: ReactNode;
  className?: string;
}) {
  return (
    <section aria-labelledby={id} className={cn("relative overflow-hidden", className)}>
      <Container className="relative pt-14 pb-14 md:pt-20 md:pb-20">
        <span
          aria-hidden
          className="absolute top-[calc(3.5rem+1rem)] bottom-0 left-[calc(var(--gutter)+var(--rail)/2-var(--line-w)/2)] w-[var(--line-w)] origin-top rounded-t-full bg-mint motion-safe:animate-[line-draw_900ms_var(--ease-out)_both] md:top-[calc(5rem+1rem)]"
        />
        <StationMarker name={station} terminus className="top-14 md:top-20" />
        <div
          className={cn(
            "grid items-center gap-10 pl-[var(--rail)]",
            Boolean(aside) && "lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]",
          )}
        >
          <div className="rise flex flex-col gap-6">
            <h1 id={id} className="max-w-[14ch] text-title text-ink" style={{ "--i": 0 } as CSSProperties}>
              {title}
            </h1>
            {lead ? (
              <p className="max-w-[38rem] text-lead text-ink-2" style={{ "--i": 1 } as CSSProperties}>
                {lead}
              </p>
            ) : null}
            {children ? <div style={{ "--i": 2 } as CSSProperties}>{children}</div> : null}
          </div>
          {aside}
        </div>
      </Container>
    </section>
  );
}
