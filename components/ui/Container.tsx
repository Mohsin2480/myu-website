import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/format";

/** Centred content column: 1240 px max, fluid side gutter. */
export function Container({
  as: Tag = "div",
  className,
  children,
}: {
  as?: ElementType;
  className?: string;
  children: ReactNode;
}) {
  return <Tag className={cn("wrap", className)}>{children}</Tag>;
}
