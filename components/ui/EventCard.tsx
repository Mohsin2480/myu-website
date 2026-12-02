import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import type { EventRecord } from "@/lib/validators";
import { cn, formatTimeRange, isoDate, modeLabel, venueText } from "@/lib/format";
import { siteConfig } from "@/lib/siteConfig";
import { Badge } from "./Badge";
import { ButtonLink } from "./Button";
import { LineBullet } from "./LineBullet";

function dateParts(iso: string) {
  const parts: Record<string, string> = {};
  for (const p of new Intl.DateTimeFormat("en-GB", {
    timeZone: siteConfig.timeZone,
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).formatToParts(new Date(iso)))
    parts[p.type] = p.value;
  return parts;
}

/** Day / month / weekday block, like a timetable's departure column. */
export function DateBlock({ iso, inline, className }: { iso: string; inline?: boolean; className?: string }) {
  const p = dateParts(iso);
  return (
    <time
      dateTime={isoDate(iso)}
      className={cn(
        "flex leading-none",
        inline ? "flex-row items-baseline gap-2.5 md:flex-col md:items-start md:gap-0" : "flex-col",
        className,
      )}
    >
      <span className="t-data text-heading font-extrabold">{p.day}</span>
      <span className={cn("text-small font-bold text-ink", inline ? "md:mt-1.5" : "mt-1.5")}>
        {p.month} {p.year}
      </span>
      <span className="text-small text-ink-3">{p.weekday}</span>
    </time>
  );
}

/** Cover placeholder when an event has no image: a short route drawn in the event's colour. */
export function EventCoverPlaceholder({ category, className }: { category: string; className?: string }) {
  return (
    <div aria-hidden className={cn("overflow-hidden on-navy", className ?? "relative")}>
      <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
        <path
          d="M-10 150 H110 Q130 150 140 130 L170 70 Q180 50 200 50 H330"
          fill="none"
          stroke="#29455f"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <path
          d="M-10 150 H110 Q130 150 140 130 L170 70 Q180 50 200 50 H330"
          fill="none"
          stroke="#1ee37b"
          strokeWidth="6"
          strokeLinecap="round"
        />
        {[
          [60, 150],
          [155, 100],
          [250, 50],
        ].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="11" fill="#0b1d2e" stroke="#f2f6f9" strokeWidth="5" />
        ))}
      </svg>
      <LineBullet category={category} size="lg" className="absolute top-4 left-4" />
    </div>
  );
}

/** Shared-element name so a cover morphs from the list into the event page. */
export const coverTransitionName = (slug: string) => `event-cover-${slug}`;

/**
 * One event as a timetable row: date, line bullet and category, title, time and venue,
 * a short description, cover and the registration action.
 */
export function EventCard({
  event,
  featured,
  headingLevel: H = "h3",
  past,
}: {
  event: EventRecord;
  featured?: boolean;
  headingLevel?: "h2" | "h3";
  past?: boolean;
}) {
  const href = `/events/${event.slug}`;
  return (
    <article
      className={cn(
        "group relative grid gap-5 border-b border-rule py-8 md:grid-cols-[6.5rem_minmax(0,1fr)_16rem] md:gap-8",
        past && "text-ink-2",
      )}
    >
      <DateBlock iso={event.startDateTime} inline className="order-2 md:order-1" />

      <div className="order-3 flex min-w-0 flex-col gap-3 md:order-2">
        <div className="flex flex-wrap items-center gap-2.5">
          <LineBullet category={event.category} size="sm" />
          <span className="text-small font-bold text-ink">{event.category}</span>
          {featured ? <Badge variant="tag">Next up</Badge> : null}
          {past ? <Badge>Ended</Badge> : null}
        </div>
        <H className="text-subheading text-ink">
          <Link
            href={href}
            prefetch
            className="after:absolute after:inset-0 after:content-[''] hover:underline hover:decoration-mint-ink hover:decoration-2 hover:underline-offset-4"
          >
            {event.title}
          </Link>
        </H>
        <p className="t-data text-small font-semibold text-ink-2">
          {formatTimeRange(event.startDateTime, event.endDateTime)}
          <span aria-hidden className="mx-2 text-ink-3">
            /
          </span>
          {venueText(event)}
          <span className="sr-only"> ({modeLabel[event.mode]})</span>
        </p>
        <p className="line-clamp-2 max-w-prose text-body text-ink-2">{event.shortDescription}</p>
        {event.registrationUrl && !past ? (
          <div className="relative z-10 pt-1">
            <ButtonLink href={event.registrationUrl} size="sm" icon="external">
              Register now
            </ButtonLink>
          </div>
        ) : null}
      </div>

      <ViewTransition name={coverTransitionName(event.slug)} share="morph" default="none">
        <div className="relative order-1 aspect-[16/10] overflow-hidden rounded-md bg-concrete md:order-3">
          {event.coverImageUrl ? (
            <Image
              src={event.coverImageUrl}
              alt=""
              fill
              sizes="(min-width: 768px) 256px, 100vw"
              className={cn(
                "object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none",
                past && "grayscale-[0.6]",
              )}
              placeholder={event.coverImageBlur ? "blur" : "empty"}
              blurDataURL={event.coverImageBlur || undefined}
            />
          ) : (
            <EventCoverPlaceholder category={event.category} className="absolute inset-0" />
          )}
        </div>
      </ViewTransition>
    </article>
  );
}
