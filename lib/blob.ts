import "server-only";
import { del } from "@vercel/blob";

export type UploadMode = "blob" | "local" | "none";

/**
 * blob  = Vercel Blob (production)
 * local = files written to public/uploads (only in `next dev` without a Blob token)
 * none  = uploads disabled (production without Blob connected)
 */
export function getUploadMode(): UploadMode {
  if (process.env.BLOB_READ_WRITE_TOKEN) return "blob";
  if (process.env.NODE_ENV !== "production") return "local";
  return "none";
}

export const UPLOAD_FOLDERS = ["events", "team", "gallery"] as const;
export const UPLOAD_TYPES = ["image/webp", "image/jpeg", "image/png"];
export const UPLOAD_MAX_BYTES = 5 * 1024 * 1024;

const isBlobUrl = (u: string) => /^https:\/\/[a-z0-9-]+\.public\.blob\.vercel-storage\.com\//i.test(u);

/** Best-effort removal of images that are no longer referenced. Never throws. */
export async function deleteBlobs(urls: Array<string | undefined | null>) {
  const targets = urls.filter((u): u is string => Boolean(u) && isBlobUrl(u!));
  if (!targets.length || !process.env.BLOB_READ_WRITE_TOKEN) return;
  try {
    await del(targets);
  } catch (err) {
    console.error("Blob delete failed", err);
  }
}
