import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import * as db from "./db";
import type { EventRecord } from "./validators";

/**
 * Cached reads for public pages. Admin mutations call `updateTag(tag)` so changes show
 * immediately; otherwise entries refresh on the lifetimes below.
 */
export const TAGS = {
  events: "events",
  team: "team",
  gallery: "gallery",
  settings: "settings",
} as const;

export async function getSettings() {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.settings);
  return db.readSettings();
}

export async function getPublishedEvents(): Promise<EventRecord[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.events);
  return (await db.listEvents()).filter((e) => e.isPublished);
}

/**
 * Splits events into upcoming and past using the current time. Refreshes every 15 minutes
 * so events move to "Past" on their own once they end.
 */
export async function getEventBuckets() {
  "use cache";
  cacheLife({ stale: 300, revalidate: 900, expire: 86400 });
  cacheTag(TAGS.events);
  const events = (await db.listEvents()).filter((e) => e.isPublished);
  const now = Date.now();
  const upcoming = events
    .filter((e) => new Date(e.endDateTime).getTime() >= now)
    .sort((a, b) => a.startDateTime.localeCompare(b.startDateTime));
  const past = events
    .filter((e) => new Date(e.endDateTime).getTime() < now)
    .sort((a, b) => b.startDateTime.localeCompare(a.startDateTime));
  return { upcoming, past };
}

/** One published event plus whether it has ended (refreshed every 15 minutes, like the lists). */
export async function getPublishedEventBySlug(slug: string) {
  "use cache";
  cacheLife({ stale: 300, revalidate: 900, expire: 86400 });
  cacheTag(TAGS.events);
  const event = (await db.listEvents()).find((e) => e.slug === slug && e.isPublished);
  return event ? { ...event, isPast: db.isPastEvent(event) } : null;
}

export async function getVisibleTeam() {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.team, TAGS.settings);
  const [members, settings] = await Promise.all([db.listTeam(), db.readSettings()]);
  const visible = members.filter((m) => m.isVisible);
  const groups = settings.teamGroups.map((g) => ({
    ...g,
    members: visible.filter((m) => m.group === g.id),
  }));
  // Members whose group was removed still show, under the last group.
  const known = new Set(settings.teamGroups.map((g) => g.id));
  const orphans = visible.filter((m) => !known.has(m.group));
  if (orphans.length && groups.length) groups[groups.length - 1]!.members.push(...orphans);
  return groups;
}

export async function getVisibleGallery() {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.gallery);
  return (await db.listGallery()).filter((g) => g.isVisible);
}
