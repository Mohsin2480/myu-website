"use server";

import { updateTag } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { TAGS } from "@/lib/data";
import * as db from "@/lib/db";
import { fieldErrors, settingsSchema } from "@/lib/validators";
import { failure, type ActionResult } from "./result";

export async function saveSettingsAction(input: unknown): Promise<ActionResult> {
  await requireAdmin();
  const parsed = settingsSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, message: "Please fix the highlighted fields.", errors: fieldErrors(parsed.error) };
  }
  const ids = parsed.data.teamGroups.map((g) => g.id);
  if (new Set(ids).size !== ids.length) return { ok: false, message: "Team groups must be unique." };
  try {
    await db.writeSettings(parsed.data);
    updateTag(TAGS.settings);
    return { ok: true, message: "Settings saved. The live site is updated." };
  } catch (err) {
    return failure(err);
  }
}
