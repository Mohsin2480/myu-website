import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/format";

/** Centred content column: 1200 px max, side margins of half a module (16 px / 32 px). */
export function Container({
  as: Tag = "div",
  className,
  children,
}: {
  as?: ElementType;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Tag className={cn("mx-auto w-full max-w-content px-[calc(var(--m)/2)]", className)}>{children}</Tag>
  );
}
