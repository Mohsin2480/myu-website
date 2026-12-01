"use client";

import { ImageUp, LoaderCircle } from "lucide-react";
import { useId, useState } from "react";
import type { UploadMode } from "@/lib/blob";
import { cn } from "@/lib/format";
import { uploadImage, type UploadedImage } from "./imageProcessing";
import { useToast } from "./Toast";

/**
 * File picker + drop zone. Images are resized and compressed in the browser, then uploaded
 * to Vercel Blob (or public/uploads in local dev).
 */
export function ImageUploader({
  mode,
  folder,
  multiple,
  label,
  hint = "JPG, PNG or WebP. Large photos are resized to 2000 px automatically.",
  onUploaded,
  onBusyChange,
}: {
  mode: UploadMode;
  folder: "events" | "team" | "gallery";
  multiple?: boolean;
  label: string;
  hint?: string;
  onUploaded: (images: UploadedImage[]) => void;
  onBusyChange?: (busy: boolean) => void;
}) {
  const id = useId();
  const toast = useToast();
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(null);
  const [dragging, setDragging] = useState(false);
  const busy = progress !== null;

  async function handle(files: FileList | File[]) {
    const list = Array.from(files).slice(0, multiple ? 50 : 1);
    if (!list.length) return;
    onBusyChange?.(true);
    setProgress({ done: 0, total: list.length });
    const ok: UploadedImage[] = [];
    const errors: string[] = [];
    for (const file of list) {
      try {
        ok.push(await uploadImage(file, folder, mode));
      } catch (err) {
        errors.push((err as Error).message);
      }
      setProgress((p) => (p ? { ...p, done: p.done + 1 } : p));
    }
    setProgress(null);
    onBusyChange?.(false);
    if (ok.length) onUploaded(ok);
    if (errors.length) toast(errors.slice(0, 3).join(" "), "error");
  }

  return (
    <div className="flex flex-col gap-2">
      <span id={`${id}-label`} className="text-label font-semibold text-text-1">
        {label}
      </span>
      <label
        htmlFor={id}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          if (!busy) handle(e.dataTransfer.files);
        }}
        className={cn(
          "flex min-h-28 cursor-pointer flex-col items-center justify-center gap-2 rounded-tag border-[1.5px] border-dashed px-4 py-6 text-center transition-colors focus-within:border-mint",
          dragging ? "border-mint bg-surface-2" : "border-line-divider bg-surface-1 hover:border-text-3",
          (busy || mode === "none") && "cursor-not-allowed opacity-70",
        )}
      >
        {busy ? (
          <LoaderCircle aria-hidden className="size-6 animate-spin text-mint" />
        ) : (
          <ImageUp aria-hidden className="size-6 text-mint" />
        )}
        <span className="text-label font-semibold text-text-1">
          {busy
            ? `Uploading ${progress.done + 1 > progress.total ? progress.total : progress.done + 1} of ${progress.total}…`
            : mode === "none"
              ? "Uploads are off until Vercel Blob is connected"
              : multiple
                ? "Choose photos or drop them here"
                : "Choose a photo or drop it here"}
        </span>
        <span className="text-label text-text-3">{hint}</span>
        <input
          id={id}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple={multiple}
          disabled={busy || mode === "none"}
          aria-labelledby={`${id}-label`}
          className="sr-only"
          onChange={(e) => {
            if (e.target.files) handle(e.target.files);
            e.target.value = "";
          }}
        />
      </label>
    </div>
  );
}
