import type { ReactNode } from "react";
import { cn } from "@/lib/format";

const sizeClass = {
  display: "text-display",
  title: "text-title",
  heading: "text-heading",
} as const;

/**
 * Heading + supporting line. No labels above headings: the heading carries its own weight.
 * `children` render below the description (actions, links).
 */
export function SectionHeading({
  id,
  title,
  description,
  as: Tag = "h2",
  size = "heading",
  align = "left",
  className,
  children,
}: {
  id?: string;
  title: ReactNode;
  description?: ReactNode;
  as?: "h1" | "h2" | "h3";
  size?: keyof typeof sizeClass;
  align?: "left" | "center";
  className?: string;
  children?: ReactNode;
}) {
  const center = align === "center";
  return (
    <div className={cn("flex flex-col gap-5", center && "items-center text-center", className)}>
      <Tag id={id} className={cn(sizeClass[size], "max-w-[18ch] text-ink", center && "mx-auto")}>
        {title}
      </Tag>
      {description ? (
        <p className={cn("max-w-prose text-lead text-ink-2", center && "mx-auto")}>{description}</p>
      ) : null}
      {children}
    </div>
  );
}

/** Small route badge (pill) for a short fact like a university code or status. */
export function RouteBadge({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex h-8 items-center gap-2 rounded-full bg-navy px-3.5 text-small font-bold text-on-navy",
        className,
      )}
    >
      <span aria-hidden className="size-2 rounded-full bg-mint" />
      {children}
    </span>
  );
}
