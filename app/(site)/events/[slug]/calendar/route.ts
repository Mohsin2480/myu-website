import { getPublishedEventBySlug } from "@/lib/data";
import { getSiteUrl, siteConfig } from "@/lib/siteConfig";
import { venueText } from "@/lib/format";

/** iCalendar (.ics) download for "Add to calendar". */

const icsDate = (iso: string) =>
  new Date(iso)
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}/, "");

// RFC 5545 text escaping, then fold lines at 75 octets.
const esc = (s: string) =>
  s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
const fold = (line: string) => line.match(/.{1,73}/g)?.join("\r\n ") ?? line;

export async function GET(_req: Request, { params }: RouteContext<"/events/[slug]/calendar">) {
  const { slug } = await params;
  const event = await getPublishedEventBySlug(slug);
  if (!event) return new Response("Not found", { status: 404 });

  const url = `${getSiteUrl()}/events/${event.slug}`;
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//AWS Student Builder Group MYU//Events//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${event.id}@aws-sbg-myu`,
    `DTSTAMP:${icsDate(event.updatedAt)}`,
    `DTSTART:${icsDate(event.startDateTime)}`,
    `DTEND:${icsDate(event.endDateTime)}`,
    `SUMMARY:${esc(event.title)}`,
    `DESCRIPTION:${esc(`${event.shortDescription}\n\n${event.registrationUrl ? `Register: ${event.registrationUrl}\n` : ""}${url}`)}`,
    `LOCATION:${esc(venueText(event))}`,
    `URL:${url}`,
    `ORGANIZER;CN=${esc(siteConfig.name)}:mailto:${siteConfig.email}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].map(fold);

  return new Response(lines.join("\r\n") + "\r\n", {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `attachment; filename="${event.slug}.ics"`,
      "Cache-Control": "public, max-age=300",
    },
  });
}
