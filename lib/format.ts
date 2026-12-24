import { siteConfig } from "./siteConfig";

/** Joins class names, skipping falsy values. */
export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

const TZ = siteConfig.timeZone;

function parts(iso: string, opts: Intl.DateTimeFormatOptions) {
  const out: Record<string, string> = {};
  for (const p of new Intl.DateTimeFormat("en-GB", { timeZone: TZ, ...opts }).formatToParts(new Date(iso))) {
    out[p.type] = p.value;
  }
  return out;
}

/** Design-language date: `Sat 12 Dec 2026` (no commas, no ordinals). */
export function formatDate(iso: string) {
  const p = parts(iso, { weekday: "short", day: "numeric", month: "short", year: "numeric" });
  return `${p.weekday} ${p.day} ${p.month} ${p.year}`;
}

function time12(iso: string) {
  const p = parts(iso, { hour: "numeric", minute: "2-digit", hour12: true });
  return { hm: `${p.hour}:${p.minute}`, ampm: (p.dayPeriod ?? "").toUpperCase() };
}

/** Design-language time range: `2:00–5:00 PM`, or `11:00 AM–1:00 PM` across noon. */
export function formatTimeRange(startIso: string, endIso: string) {
  const s = time12(startIso);
  const e = time12(endIso);
  if (formatDate(startIso) !== formatDate(endIso)) {
    return `${s.hm} ${s.ampm} – ${formatDate(endIso)} ${e.hm} ${e.ampm}`;
  }
  return s.ampm === e.ampm ? `${s.hm}–${e.hm} ${e.ampm}` : `${s.hm} ${s.ampm}–${e.hm} ${e.ampm}`;
}

/** Machine-readable value for <time dateTime>. */
export const isoDate = (iso: string) => new Date(iso).toISOString();

/** `2026-12-12T14:00` in Pakistan time, for <input type="datetime-local">. */
export function toLocalInput(iso: string) {
  if (!iso) return "";
  const p = parts(iso, {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  const hour = p.hour === "24" ? "00" : p.hour;
  return `${p.year}-${p.month}-${p.day}T${hour}:${p.minute}`;
}

/** Interprets a datetime-local value as Pakistan time and returns an ISO string with offset. */
export function fromLocalInput(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value)) return "";
  return `${value}:00${siteConfig.utcOffset}`;
}

/** Design-language link: no protocol, lower case, no trailing slash. */
export function displayLink(url: string) {
  return url
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .replace(/\?.*$/, "")
    .replace(/\/$/, "")
    .toLowerCase();
}

/** `03228011414` → `tel:+923228011414` for tap-to-call (Pakistan numbers). */
export function telHref(phone: string) {
  const digits = phone.replace(/[^\d+]/g, "");
  if (digits.startsWith("+")) return `tel:${digits}`;
  if (digits.startsWith("0")) return `tel:+92${digits.slice(1)}`;
  return `tel:${digits}`;
}

/** `03228011414` → `0322 8011414` for display. */
export function displayPhone(phone: string) {
  const d = phone.replace(/\D/g, "");
  return d.length === 11 && d.startsWith("0") ? `${d.slice(0, 4)} ${d.slice(4)}` : phone;
}

export function slugify(input: string) {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

/** Public profile path of a team member, e.g. `/team/core-team/muhammad-abdullah`. */
export function teamProfilePath(groupName: string, memberSlug: string) {
  return `/team/${slugify(groupName) || "team"}/${memberSlug}`;
}

export const modeLabel: Record<string, string> = {
  "in-person": "In person",
  online: "Online",
  hybrid: "Hybrid",
};

export function venueText(e: { venue: string; mode: string }) {
  if (e.mode === "online") return "Online";
  if (e.mode === "hybrid") return e.venue ? `${e.venue} + Online` : "Hybrid";
  return e.venue || "Venue to be announced";
}
