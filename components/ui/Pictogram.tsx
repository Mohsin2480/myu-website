import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/format";

/** Signage pictogram: a line icon reversed out of an ink circle. Decorative. */
export function Pictogram({ icon: Icon, className }: { icon: LucideIcon; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("grid size-12 flex-none place-items-center rounded-full bg-ink text-ground", className)}
    >
      <Icon className="size-6" strokeWidth={2} />
    </span>
  );
}
