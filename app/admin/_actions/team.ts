"use server";

import { updateTag } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { deleteBlobs } from "@/lib/blob";
import { TAGS } from "@/lib/data";
import * as db from "@/lib/db";
import { slugify } from "@/lib/format";
import { fieldErrors, teamInputSchema } from "@/lib/validators";
import { failure, type ActionResult } from "./result";

export async function saveTeamMemberAction(id: string | null, input: unknown): Promise<ActionResult> {
  await requireAdmin();
  const parsed = teamInputSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, message: "Please fix the highlighted fields.", errors: fieldErrors(parsed.error) };
  }
  try {
    const before = id ? await db.getTeamMember(id) : null;
    const taken = new Set((await db.listTeam()).filter((m) => m.id !== id).map((m) => m.slug));
    let slug = parsed.data.slug;
    if (slug && taken.has(slug)) {
      return {
        ok: false,
        message: "Another team member already uses this profile link.",
        errors: { slug: "Profile link already in use." },
      };
    }
    if (!slug) {
      // Two people with the same name get muhammad-ali, muhammad-ali-2, ...
      const base = slugify(parsed.data.name) || "member";
      slug = base;
      for (let n = 2; taken.has(slug); n++) slug = `${base}-${n}`;
    }
    // Editing a sample card turns it into a real one.
    const saved = await db.saveTeamMember({ ...parsed.data, slug, isSample: false }, id ?? undefined);
    if (before && before.photoUrl !== saved.photoUrl) await deleteBlobs([before.photoUrl]);
    updateTag(TAGS.team);
    return { ok: true, message: id ? "Team member updated." : "Team member added.", id: saved.id };
  } catch (err) {
    return failure(err);
  }
}

export async function deleteTeamMemberAction(id: string): Promise<ActionResult> {
  await requireAdmin();
  try {
    const m = await db.getTeamMember(id);
    await db.deleteTeamMember(id);
    if (m) await deleteBlobs([m.photoUrl]);
    updateTag(TAGS.team);
    return { ok: true, message: "Team member deleted." };
  } catch (err) {
    return failure(err);
  }
}

export async function setTeamVisibleAction(id: string, isVisible: boolean): Promise<ActionResult> {
  await requireAdmin();
  try {
    const m = await db.getTeamMember(id);
    if (!m) return { ok: false, message: "Team member not found." };
    const { id: _id, ...input } = m;
    await db.saveTeamMember({ ...input, isVisible }, id);
    updateTag(TAGS.team);
    return { ok: true, message: isVisible ? "Shown on the Team page." : "Hidden from the Team page." };
  } catch (err) {
    return failure(err);
  }
}

/** Moves a member one place up or down within their group and renumbers the group. */
export async function moveTeamMemberAction(id: string, direction: -1 | 1): Promise<ActionResult> {
  await requireAdmin();
  try {
    const all = await db.listTeam();
    const me = all.find((m) => m.id === id);
    if (!me) return { ok: false, message: "Team member not found." };
    const group = all.filter((m) => m.group === me.group);
    const i = group.findIndex((m) => m.id === id);
    const j = i + direction;
    if (j < 0 || j >= group.length) return { ok: true, message: "Already at the edge." };
    [group[i], group[j]] = [group[j]!, group[i]!];
    for (const [order, m] of group.entries()) {
      if (m.order !== order) {
        const { id: mid, ...input } = m;
        await db.saveTeamMember({ ...input, order }, mid);
      }
    }
    updateTag(TAGS.team);
    return { ok: true, message: "Order updated." };
  } catch (err) {
    return failure(err);
  }
}
