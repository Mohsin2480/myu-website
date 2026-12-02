"use client";

import { X } from "lucide-react";
import { useEffect, useId, useRef, type ReactNode } from "react";
import { cn } from "@/lib/format";

/**
 * Native <dialog> modal: focus is trapped and restored by the browser, Esc closes it.
 */
export function Modal({
  open,
  onClose,
  title,
  children,
  className,
  hideTitle,
  size = "md",
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  className?: string;
  hideTitle?: boolean;
  size?: "md" | "full";
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose(); // click on backdrop
      }}
      className={cn(
        "m-auto max-h-[calc(100dvh-2rem)] w-[calc(100vw-2rem)] overflow-visible bg-transparent p-0 text-text-1 backdrop:backdrop-blur-sm",
        size === "md" ? "max-w-lg" : "h-[calc(100dvh-2rem)] max-w-none",
      )}
    >
      {open ? (
        <div
          className={cn(
            "relative flex max-h-[calc(100dvh-2rem)] flex-col overflow-auto overscroll-contain rounded-tile border-[1.5px] border-line-cell bg-surface-1",
            size === "full" ? "h-full bg-bg-deep" : "p-6",
            className,
          )}
        >
          <div className={cn("flex items-start justify-between gap-4", size === "full" ? "p-4" : "mb-4")}>
            <h2 id={titleId} className={cn("text-subheading", hideTitle && "sr-only")}>
              {title}
            </h2>
            <button
              type="button"
              onClick={onClose}
              className="-m-2 ml-auto grid size-11 place-items-center rounded-tag text-text-2 hover:text-text-1"
            >
              <X aria-hidden className="size-6" />
              <span className="sr-only">Close</span>
            </button>
          </div>
          {children}
        </div>
      ) : null}
    </dialog>
  );
}
