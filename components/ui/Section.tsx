import type { ReactNode } from "react";
import { cn } from "@/lib/format";
import { Container } from "./Container";

/**
 * Page section on the module rhythm. `tone` picks the surface; `texture` adds the faint grid,
 * `glow` the radial mint glow (both decorative).
 */
export function Section({
  id,
  tone = "bg",
  texture = false,
  glow,
  className,
  containerClassName,
  labelledBy,
  children,
}: {
  id?: string;
  tone?: "bg" | "deep" | "surface";
  texture?: boolean;
  glow?: "left" | "right";
  className?: string;
  containerClassName?: string;
  labelledBy?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(
        "relative isolate overflow-hidden section-y",
        tone === "deep" && "bg-bg-deep",
        tone === "surface" && "bg-surface-1",
        className,
      )}
    >
      {texture ? <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 texture" /> : null}
      {glow ? (
        <div
          aria-hidden
          className={cn(
            "pointer-events-none absolute -z-10 size-[44rem] max-w-none glow-bg",
            glow === "right" ? "-top-48 -right-72" : "-top-48 -left-72",
          )}
        />
      ) : null}
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
