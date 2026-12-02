import Image from "next/image";
import mark from "@/public/brand/mark.png";
import { cn } from "@/lib/format";

/**
 * Logo lockup: the mint chip mark on its navy sign tile, then the group name. The tile keeps
 * the mark at full contrast on white pages.
 */
export function Lockup({
  className,
  size = "md",
  onDark,
}: {
  className?: string;
  size?: "md" | "lg";
  onDark?: boolean;
}) {
  return (
    <span translate="no" className={cn("inline-flex items-center gap-3", className)}>
      <span
        className={cn(
          "grid flex-none place-items-center rounded-sm",
          onDark ? "bg-navy-2 ring-1 ring-navy-line" : "bg-navy",
          size === "lg" ? "size-14 rounded-md" : "size-10",
        )}
      >
        <Image
          src={mark}
          alt=""
          aria-hidden
          className={size === "lg" ? "size-10" : "size-7"}
          sizes={size === "lg" ? "40px" : "28px"}
        />
      </span>
      <span className="flex min-w-0 flex-col leading-tight whitespace-nowrap">
        <span
          className={cn(
            "font-extrabold tracking-[-0.01em] text-ink",
            size === "lg" ? "text-lead" : "text-small",
          )}
        >
          AWS Student Builder Group
        </span>
        <span className={cn("font-semibold text-ink-3", size === "lg" ? "text-small" : "text-label")}>
          Muslim Youth University
        </span>
      </span>
    </span>
  );
}
