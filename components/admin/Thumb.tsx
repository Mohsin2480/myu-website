import Image from "next/image";
import { X } from "lucide-react";
import { cn } from "@/lib/format";

/** Square image preview with an optional remove button. */
export function Thumb({
  src,
  alt = "",
  onRemove,
  removeLabel = "Remove image",
  className,
}: {
  src: string;
  alt?: string;
  onRemove?: () => void;
  removeLabel?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative aspect-square overflow-hidden rounded-md border border-rule bg-panel-2",
        className,
      )}
    >
      <Image src={src} alt={alt} fill sizes="160px" className="object-cover" />
      {onRemove ? (
        <button
          type="button"
          onClick={onRemove}
          className="absolute top-1.5 right-1.5 grid size-9 place-items-center rounded-sm bg-ground/90 text-ink hover:bg-ground"
        >
          <X aria-hidden className="size-4" />
          <span className="sr-only">{removeLabel}</span>
        </button>
      ) : null}
    </div>
  );
}
