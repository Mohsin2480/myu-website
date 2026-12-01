"use server";

import { updateTag } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth";
import { deleteBlobs } from "@/lib/blob";
import { TAGS } from "@/lib/data";
import * as db from "@/lib/db";
import { fieldErrors, galleryInputSchema } from "@/lib/validators";
import { failure, type ActionResult } from "./result";

export async function addGalleryItemsAction(inputs: unknown): Promise<ActionResult> {
  await requireAdmin();
  const parsed = z.array(galleryInputSchema).min(1).max(50).safeParse(inputs);
  if (!parsed.success)
    return { ok: false, message: "Some photos had invalid details.", errors: fieldErrors(parsed.error) };
  try {
    const existing = await db.listGallery();
    let next = existing.reduce((max, g) => Math.max(max, g.order), -1) + 1;
    for (const item of parsed.data) await db.saveGalleryItem({ ...item, order: next++ });
    updateTag(TAGS.gallery);
    const n = parsed.data.length;
    return { ok: true, message: `${n} photo${n === 1 ? "" : "s"} added.` };
  } catch (err) {
    return failure(err);
  }
}

export async function updateGalleryItemAction(id: string, input: unknown): Promise<ActionResult> {
  await requireAdmin();
  const parsed = galleryInputSchema.safeParse(input);
  if (!parsed.success)
    return { ok: false, message: "Please check the photo details.", errors: fieldErrors(parsed.error) };
  try {
    if (!(await db.getGalleryItem(id))) return { ok: false, message: "Photo not found." };
    await db.saveGalleryItem(parsed.data, id);
    updateTag(TAGS.gallery);
    return { ok: true, message: "Photo updated." };
  } catch (err) {
    return failure(err);
  }
}

export async function deleteGalleryItemsAction(ids: string[]): Promise<ActionResult> {
  await requireAdmin();
  const parsed = z.array(z.string().min(1).max(40)).min(1).max(200).safeParse(ids);
  if (!parsed.success) return { ok: false, message: "Nothing selected." };
  try {
    const urls: string[] = [];
    for (const id of parsed.data) {
      const item = await db.getGalleryItem(id);
      if (item) urls.push(item.imageUrl);
      await db.deleteGalleryItem(id);
    }
    await deleteBlobs(urls);
    updateTag(TAGS.gallery);
    return {
      ok: true,
      message: parsed.data.length === 1 ? "Photo deleted." : `${parsed.data.length} photos deleted.`,
    };
  } catch (err) {
    return failure(err);
  }
}

/** Moves a photo one place earlier/later in the overall order. */
export async function moveGalleryItemAction(id: string, direction: -1 | 1): Promise<ActionResult> {
  await requireAdmin();
  try {
    const all = await db.listGallery();
    const i = all.findIndex((g) => g.id === id);
    const j = i + direction;
    if (i < 0) return { ok: false, message: "Photo not found." };
    if (j < 0 || j >= all.length) return { ok: true, message: "Already at the edge." };
    [all[i], all[j]] = [all[j]!, all[i]!];
    for (const [order, g] of all.entries()) {
      if (g.order !== order) {
        const { id: gid, createdAt: _c, ...input } = g;
        await db.saveGalleryItem({ ...input, order }, gid);
      }
    }
    updateTag(TAGS.gallery);
    return { ok: true, message: "Order updated." };
  } catch (err) {
    return failure(err);
  }
}
