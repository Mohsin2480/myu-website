import type { ReactNode } from "react";
import { cn } from "@/lib/format";

/** The mint payoff phrase. Use once per section. */
export function Hl({ children }: { children: ReactNode }) {
  return <span className="hl">{children}</span>;
}

/** CAPS label with the 6 px mint bar (bar is dropped when centred). */
export function Eyebrow({
  children,
  center,
  className,
}: {
  children: ReactNode;
  center?: boolean;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 t-label text-text-2",
        center
          ? "justify-center"
          : "before:h-[1.25em] before:w-1.5 before:flex-none before:rounded-bar before:bg-mint",
        className,
      )}
    >
      {children}
    </p>
  );
}

const sizeClass = {
  display: "text-display",
  title: "text-title",
  heading: "text-heading",
} as const;

/**
 * Eyebrow → hook → supporting line: the three text levels of every section.
 * Wrap the payoff word of `title` in <Hl>.
 */
export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  as: Tag = "h2",
  size = "title",
  align = "left",
  className,
  children,
}: {
  id?: string;
  eyebrow?: ReactNode;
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
    <div className={cn("flex flex-col gap-4", center && "items-center text-center", className)}>
      {eyebrow ? <Eyebrow center={center}>{eyebrow}</Eyebrow> : null}
      <Tag id={id} className={cn(sizeClass[size], "text-balance text-text-1")}>
        {title}
      </Tag>
      {description ? (
        <p className={cn("max-w-prose text-body text-pretty text-text-2", center && "mx-auto")}>
          {description}
        </p>
      ) : null}
      {children}
    </div>
  );
}
