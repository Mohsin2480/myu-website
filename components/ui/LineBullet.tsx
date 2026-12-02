import { cn } from "@/lib/format";

/**
 * Transit-style line bullet: a circle with a letter that tells event categories apart,
 * like line colours on a map. Colour is never the only signal: the category name is
 * always shown next to it.
 */
const known: Record<string, string> = {
  workshop: "bg-mint text-navy",
  bootcamp: "bg-blue text-white",
  hackathon: "bg-amber text-navy",
  meetup: "bg-navy text-on-navy",
  talk: "bg-blue text-white",
};
const fallback = ["bg-mint text-navy", "bg-blue text-white", "bg-amber text-navy", "bg-navy text-on-navy"];

export function categoryTone(category: string) {
  const key = category.trim().toLowerCase();
  if (known[key]) return known[key]!;
  let h = 0;
  for (const ch of key) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return fallback[h % fallback.length]!;
}

export function LineBullet({
  category,
  size = "md",
  className,
}: {
  category: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-grid flex-none place-items-center rounded-full leading-none font-extrabold",
        size === "sm" && "size-6 text-[0.75rem]",
        size === "md" && "size-8 text-small",
        size === "lg" && "size-11 text-lead",
        categoryTone(category),
        className,
      )}
    >
      {category.trim().charAt(0).toUpperCase() || "E"}
    </span>
  );
}
