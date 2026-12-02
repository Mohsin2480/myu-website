"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/format";
import { Modal } from "./Modal";

export type GridImage = {
  id: string;
  src: string;
  alt: string;
  caption?: string;
  blurDataUrl?: string;
  width: number;
  height: number;
};

/**
 * Photo wall: a masonry of natural aspect ratios (CSS columns, no JS), with a lightbox that
 * works with arrow keys, Esc and swipe. Images lazy-load through next/image with blur
 * placeholders.
 */
export function ImageGrid({ images, className }: { images: GridImage[]; className?: string }) {
  const [index, setIndex] = useState<number | null>(null);
  const touchX = useRef<number | null>(null);
  const count = images.length;

  const go = useCallback(
    (delta: number) => setIndex((i) => (i === null ? i : (i + delta + count) % count)),
    [count],
  );
  const current = index === null ? null : images[index];
  const isOpen = index !== null;

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, go]);

  return (
    <>
      <ul className={cn("columns-2 gap-3 sm:columns-3 sm:gap-4 lg:columns-4", className)}>
        {images.map((img, i) => (
          <li key={img.id} className="mb-3 break-inside-avoid sm:mb-4">
            <button
              type="button"
              onClick={() => setIndex(i)}
              className="group relative block w-full overflow-hidden rounded-md bg-concrete text-left"
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                sizes="(min-width: 1024px) 300px, (min-width: 640px) 33vw, 50vw"
                className="h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                placeholder={img.blurDataUrl ? "blur" : "empty"}
                blurDataURL={img.blurDataUrl || undefined}
              />
              {img.caption ? (
                <span className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-1 bg-[linear-gradient(transparent,rgb(11_29_46/0.85))] px-3 pt-8 pb-3 text-small font-semibold text-white opacity-0 transition-[opacity,transform] duration-[var(--dur)] ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                  {img.caption}
                </span>
              ) : null}
              <span className="sr-only">Open larger view</span>
            </button>
          </li>
        ))}
      </ul>

      <Modal
        open={current !== null}
        onClose={() => setIndex(null)}
        title="Photo viewer"
        hideTitle
        size="full"
      >
        {current ? (
          <div
            className="flex min-h-0 flex-1 flex-col"
            onTouchStart={(e) => (touchX.current = e.touches[0]?.clientX ?? null)}
            onTouchEnd={(e) => {
              const start = touchX.current;
              const end = e.changedTouches[0]?.clientX;
              if (start !== null && end !== undefined && Math.abs(end - start) > 40) go(end < start ? 1 : -1);
              touchX.current = null;
            }}
          >
            <figure className="flex min-h-0 flex-1 flex-col">
              <div className="relative min-h-0 flex-1">
                <Image
                  key={current.id}
                  src={current.src}
                  alt={current.alt}
                  fill
                  sizes="100vw"
                  className="object-contain"
                  placeholder={current.blurDataUrl ? "blur" : "empty"}
                  blurDataURL={current.blurDataUrl || undefined}
                />
              </div>
              <figcaption className="flex flex-wrap items-center justify-between gap-4 px-5 py-4">
                <span className="text-body text-on-navy">{current.caption || "\u00a0"}</span>
                <span className="t-data text-small text-on-navy-2" aria-live="polite">
                  {index! + 1} of {count}
                </span>
              </figcaption>
            </figure>
            {count > 1 ? (
              <div className="flex justify-center gap-3 px-4 pb-5">
                <LightboxButton label="Previous photo" onClick={() => go(-1)}>
                  <ChevronLeft aria-hidden className="size-6" />
                </LightboxButton>
                <LightboxButton label="Next photo" onClick={() => go(1)}>
                  <ChevronRight aria-hidden className="size-6" />
                </LightboxButton>
              </div>
            ) : null}
          </div>
        ) : null}
      </Modal>
    </>
  );
}

function LightboxButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="grid size-12 place-items-center rounded-full border-2 border-on-navy text-on-navy transition-colors hover:bg-navy-2"
    >
      {children}
      <span className="sr-only">{label}</span>
    </button>
  );
}
