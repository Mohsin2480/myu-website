import type { ReactNode } from "react";
import { cn } from "@/lib/format";
import { Container } from "./Container";

export type Tone = "ground" | "concrete" | "navy";

const toneClass: Record<Tone, string> = {
  ground: "bg-ground [--stop-bg:var(--color-ground)]",
  concrete: "bg-concrete [--stop-bg:var(--color-concrete)]",
  navy: "on-navy [--stop-bg:var(--color-navy)]",
};

/** Full-bleed band on the section rhythm; content sits in the 1240 px column. */
export function Section({
  id,
  tone = "ground",
  className,
  containerClassName,
  labelledBy,
  railed = true,
  children,
}: {
  id?: string;
  tone?: Tone;
  className?: string;
  containerClassName?: string;
  labelledBy?: string;
  /** Indent content to the rail so every page shares one left edge. */
  railed?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("relative section-y", toneClass[tone], className)}
    >
      <Container className={containerClassName}>
        {railed ? <div className="pl-[var(--rail)]">{children}</div> : children}
      </Container>
    </section>
  );
}
