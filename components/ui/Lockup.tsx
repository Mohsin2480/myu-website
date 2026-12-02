import Image from "next/image";
import mark from "@/public/brand/mark.png";
import { cn } from "@/lib/format";

/**
 * "Mark + name" lockup (design language Part 5). The full lockup also needs the official
 * white AWS logo; that slot stays empty until the file is added to /public/brand.
 */
export function Lockup({ className, size = "md" }: { className?: string; size?: "md" | "lg" }) {
  return (
    <span translate="no" className={cn("inline-flex items-center gap-3", className)}>
      <Image
        src={mark}
        alt=""
        aria-hidden
        className={cn("flex-none", size === "lg" ? "size-14" : "size-10")}
        sizes={size === "lg" ? "56px" : "40px"}
        preload={false}
      />
      <span
        className={cn(
          "font-medium tracking-[0.12em] text-text-1 uppercase",
          size === "lg" ? "text-[0.8125rem] leading-[1.25]" : "text-[0.6875rem] leading-[1.25]",
        )}
      >
        AWS Student
        <br />
        Builder Group
        <span className="block text-mint">MYU</span>
      </span>
    </span>
  );
}
