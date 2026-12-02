import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/format";

/**
 * Panel: a raised white surface with a hairline. Used for forms, dialogs and the admin
 * panel; public pages prefer open layouts over boxes.
 */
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
        "relative rounded-md border border-rule bg-panel",
        featured && "border-ink",
        interactive &&
          "transition-[border-color,transform] duration-[var(--dur)] ease-out focus-within:border-ink-3 hover:border-ink-3",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
