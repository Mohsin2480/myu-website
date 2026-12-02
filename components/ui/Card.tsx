import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/format";

/** surface-1 tile, 18 px radius, 1.5 px cell-line border. `featured` tints the border mint (the card glow is reserved for QR cards). */
export function Card({
  as: Tag = "div",
  featured,
  interactive,
  className,
  children,
}: {
  as?: ElementType;
  featured?: boolean;
  interactive?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Tag
      className={cn(
        "relative rounded-tile border-[1.5px] border-line-cell bg-surface-1",
        featured && "border-mint/60",
        interactive &&
          "transition-colors duration-150 ease-brand focus-within:border-line-divider hover:border-line-divider",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

/** Numbered feature card used for the "what we offer" style grids. */
export function FeatureCard({
  index,
  title,
  children,
  headingLevel: H = "h3",
}: {
  index?: number;
  title: string;
  children: ReactNode;
  headingLevel?: "h3" | "h4";
}) {
  return (
    <Card className="flex h-full flex-col gap-4 p-6 md:p-8">
      {index !== undefined ? (
        <span aria-hidden className="t-data text-label text-text-3">
          {String(index).padStart(2, "0")}
        </span>
      ) : null}
      <H className="text-subheading text-text-1">{title}</H>
      <p className="text-body text-text-2">{children}</p>
    </Card>
  );
}
