"use client";

import { upload } from "@vercel/blob/client";
import type { UploadMode } from "@/lib/blob";

export type UploadedImage = { url: string; blurDataUrl: string; width: number; height: number };

const ACCEPTED = ["image/jpeg", "image/png", "image/webp"];
const MAX_INPUT_BYTES = 20 * 1024 * 1024; // before compression
const MAX_OUTPUT_BYTES = 5 * 1024 * 1024; // after compression (server limit)
const MAX_EDGE = 2000;

export function validateImageFile(file: File): string | null {
  if (!ACCEPTED.includes(file.type)) return `${file.name}: use a JPG, PNG or WebP image.`;
  if (file.size > MAX_INPUT_BYTES) return `${file.name}: image is larger than 20 MB.`;
  return null;
}

async function toCanvas(bitmap: ImageBitmap, maxEdge: number) {
  const scale = Math.min(1, maxEdge / Math.max(bitmap.width, bitmap.height));
  const w = Math.max(1, Math.round(bitmap.width * scale));
  const h = Math.max(1, Math.round(bitmap.height * scale));
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, w, h);
  return canvas;
}

const toBlob = (canvas: HTMLCanvasElement, type: string, quality: number) =>
  new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, quality));

/** Resizes to 2000 px on the long edge, re-encodes as WebP and makes a tiny blur placeholder. */
export async function compressImage(file: File) {
  const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
  const canvas = await toCanvas(bitmap, MAX_EDGE);
  let blob = await toBlob(canvas, "image/webp", 0.82);
  // Some Safari versions can't encode WebP and silently return PNG; fall back to JPEG.
  if (!blob || blob.type !== "image/webp") blob = await toBlob(canvas, "image/jpeg", 0.85);
  if (!blob) throw new Error(`${file.name}: couldn't process this image.`);
  if (blob.size > MAX_OUTPUT_BYTES) throw new Error(`${file.name}: still over 5 MB after compression.`);

  const tiny = await toCanvas(bitmap, 16);
  let blurDataUrl = tiny.toDataURL("image/webp", 0.5);
  if (!blurDataUrl.startsWith("data:image/webp")) blurDataUrl = tiny.toDataURL("image/jpeg", 0.5);
  bitmap.close();
  return { blob, blurDataUrl, width: canvas.width, height: canvas.height };
}

export async function uploadImage(file: File, folder: "events" | "team" | "gallery", mode: UploadMode) {
  const invalid = validateImageFile(file);
  if (invalid) throw new Error(invalid);
  if (mode === "none") throw new Error("Image uploads need Vercel Blob. Connect it in Vercel › Storage.");

  const { blob, blurDataUrl, width, height } = await compressImage(file);
  const ext = blob.type === "image/webp" ? "webp" : "jpg";
  const base =
    file.name
      .replace(/\.[^.]+$/, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .slice(0, 40) || "image";

  let url: string;
  if (mode === "blob") {
    const res = await upload(`${folder}/${base}.${ext}`, blob, {
      access: "public",
      handleUploadUrl: "/api/admin/upload",
      contentType: blob.type,
    });
    url = res.url;
  } else {
    const fd = new FormData();
    fd.append("file", new File([blob], `${base}.${ext}`, { type: blob.type }));
    fd.append("folder", folder);
    const res = await fetch("/api/admin/upload-local", { method: "POST", body: fd });
    if (!res.ok) throw new Error((await res.json().catch(() => ({})))?.error ?? "Upload failed");
    url = (await res.json()).url;
  }
  return { url, blurDataUrl, width, height } satisfies UploadedImage;
}
