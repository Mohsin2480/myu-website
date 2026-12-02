import Image, { type StaticImageData } from "next/image";
import type { CSSProperties } from "react";
import { cn } from "@/lib/format";

/**
 * The owner's die-cut sticker illustrations, stuck onto the page: a slight tilt, a real
 * drop shadow, a lift on hover, a slap-on entrance and a gentle scroll drift (both off with
 * reduced motion).
 */
export function Sticker({
  src,
  alt,
  tilt = -3,
  sizes,
  priority,
  entrance,
  drift,
  className,
}: {
  src: StaticImageData;
  alt: string;
  tilt?: number;
  sizes: string;
  priority?: boolean;
  entrance?: boolean;
  drift?: boolean;
  className?: string;
}) {
  return (
    <div className={cn(drift && "sticker-drift", className)}>
      <Image
        src={src}
        alt={alt}
        sizes={sizes}
        placeholder="empty"
        className={cn("sticker h-auto w-full", entrance && "sticker-slap")}
        style={{ "--tilt": `${tilt}deg` } as CSSProperties}
        {...(priority ? { loading: "eager" as const, fetchPriority: "high" as const } : {})}
      />
    </div>
  );
}
