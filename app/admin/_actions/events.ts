"use server";

import { updateTag } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { deleteBlobs } from "@/lib/blob";
import { TAGS } from "@/lib/data";
import * as db from "@/lib/db";
import { eventInputSchema, fieldErrors } from "@/lib/validators";
import { failure, type ActionResult } from "./result";

export async function saveEventAction(id: string | null, input: unknown): Promise<ActionResult> {
  await requireAdmin();
  const parsed = eventInputSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, message: "Please fix the highlighted fields.", errors: fieldErrors(parsed.error) };
  }
  try {
    if (await db.isSlugTaken(parsed.data.slug, id ?? undefined)) {
      return {
        ok: false,
        message: "Another event already uses this slug.",
        errors: { slug: "Slug already in use." },
      };
    }
    const before = id ? await db.getEvent(id) : null;
    const saved = await db.saveEvent(parsed.data, id ?? undefined);
    if (before) {
      const kept = new Set([saved.coverImageUrl, ...saved.galleryImageUrls]);
      await deleteBlobs([before.coverImageUrl, ...before.galleryImageUrls].filter((u) => !kept.has(u)));
    }
    updateTag(TAGS.events);
    return { ok: true, message: id ? "Event updated." : "Event created.", id: saved.id };
  } catch (err) {
    return failure(err);
  }
}

export async function deleteEventAction(id: string): Promise<ActionResult> {
  await requireAdmin();
  try {
    const event = await db.getEvent(id);
    await db.deleteEvent(id);
    if (event) await deleteBlobs([event.coverImageUrl, ...event.galleryImageUrls]);
    updateTag(TAGS.events);
    return { ok: true, message: "Event deleted." };
  } catch (err) {
    return failure(err);
  }
}

export async function setEventPublishedAction(id: string, isPublished: boolean): Promise<ActionResult> {
  await requireAdmin();
  try {
    const event = await db.getEvent(id);
    if (!event) return { ok: false, message: "Event not found." };
    const { id: _id, createdAt: _c, updatedAt: _u, ...input } = event;
    await db.saveEvent({ ...input, isPublished }, id);
    updateTag(TAGS.events);
    return { ok: true, message: isPublished ? "Event published." : "Event moved to drafts." };
  } catch (err) {
    return failure(err);
  }
}
