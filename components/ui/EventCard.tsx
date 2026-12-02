import Image from "next/image";
import Link from "next/link";
import { CalendarDays, MapPin } from "lucide-react";
import type { EventRecord } from "@/lib/validators";
import { cn, formatDate, formatTimeRange, isoDate, modeLabel, venueText } from "@/lib/format";
import { Badge } from "./Badge";
import { ButtonLink } from "./Button";
import { Card } from "./Card";
import { Cells } from "./Cells";

/** Cover placeholder when an event has no image: the cell field, never a stock photo. */
export function EventCoverPlaceholder({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("overflow-hidden bg-bg-deep [--m:1.5rem]", className ?? "relative")}>
      <div className="absolute inset-0 texture [--tx:80%] [--ty:20%]" />
      <Cells
        cols={6}
        rows={4}
        className="top-0 right-0"
        outlineField={[1, 0, 5, 3]}
        cells={[
          { c: 4, r: 0, kind: "mint" },
          { c: 5, r: 1, kind: "grad" },
          { c: 3, r: 2, kind: "teal" },
        ]}
      />
    </div>
  );
}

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
    <Card as="article" featured={featured} interactive className="flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[16/9] overflow-hidden border-b-[1.5px] border-line-cell">
        {event.coverImageUrl ? (
          <Image
            src={event.coverImageUrl}
            alt=""
            fill
            sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
            placeholder={event.coverImageBlur ? "blur" : "empty"}
            blurDataURL={event.coverImageBlur || undefined}
          />
        ) : (
          <EventCoverPlaceholder className="absolute inset-0" />
        )}
      </div>
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="flex flex-wrap items-center gap-2">
          {featured ? <Badge variant="tag">Next up</Badge> : null}
          <Badge>{event.category}</Badge>
          {past ? <Badge>Past</Badge> : null}
        </div>
        <H className="text-subheading text-text-1">
          <Link
            href={href}
            className="after:absolute after:inset-0 after:content-[''] hover:underline hover:decoration-mint hover:decoration-2"
          >
            {event.title}
          </Link>
        </H>
        <ul className="flex flex-col gap-2 text-label text-text-2">
          <li className="flex items-start gap-2">
            <CalendarDays aria-hidden className="mt-px size-4 flex-none text-mint" />
            <span className="t-data">
              <time dateTime={isoDate(event.startDateTime)}>{formatDate(event.startDateTime)}</time>
              {" · "}
              {formatTimeRange(event.startDateTime, event.endDateTime)}
            </span>
          </li>
          <li className="flex items-start gap-2">
            <MapPin aria-hidden className="mt-px size-4 flex-none text-mint" />
            <span className="t-data">{venueText(event)}</span>
            <span className="sr-only">({modeLabel[event.mode]})</span>
          </li>
        </ul>
        <p className="line-clamp-3 text-body text-text-2">{event.shortDescription}</p>
        {event.registrationUrl && !past ? (
          <div className="relative z-10 mt-auto pt-2">
            <ButtonLink href={event.registrationUrl} size="sm" icon="external">
              Register now
            </ButtonLink>
          </div>
        ) : null}
      </div>
    </Card>
  );
}
