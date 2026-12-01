"use server";

import { requireAdmin } from "@/lib/auth";
import * as db from "@/lib/db";
import { failure, type ActionResult } from "./result";

export async function setMessageReadAction(id: string, isRead: boolean): Promise<ActionResult> {
  await requireAdmin();
  try {
    await db.setMessageRead(id, isRead);
    return { ok: true, message: isRead ? "Marked as read." : "Marked as unread." };
  } catch (err) {
    return failure(err);
  }
}

export async function deleteMessageAction(id: string): Promise<ActionResult> {
  await requireAdmin();
  try {
    await db.deleteMessage(id);
    return { ok: true, message: "Message deleted." };
  } catch (err) {
    return failure(err);
  }
}
