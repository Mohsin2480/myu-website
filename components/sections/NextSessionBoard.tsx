import Link from "next/link";
import type { EventRecord } from "@/lib/validators";
import { cn, formatDate, formatTimeRange, isoDate, venueText } from "@/lib/format";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/icons";
import { LineBullet } from "@/components/ui/LineBullet";

/**
 * The departure board under the hero: the next published session from the admin panel,
 * or where to hear about the next one when none is scheduled.
 */
export function NextSessionBoard({
  event,
  whatsapp,
  className,
}: {
  event: EventRecord | null;
  whatsapp: string;
  className?: string;
}) {
  return (
    <aside aria-labelledby="next-session" className={cn("rounded-lg on-navy p-6 md:p-7", className)}>
      <p id="next-session" className="flex items-center gap-2.5 text-small font-bold text-ink-2">
        <span aria-hidden className="live-dot relative size-2.5 rounded-full bg-mint" />
        {event ? "Next session" : "No session on the board yet"}
      </p>
      {event ? (
        <div className="mt-4 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="flex min-w-0 flex-col gap-2">
            <p className="flex items-center gap-3 text-subheading text-ink">
              <LineBullet category={event.category} size="sm" />
              <Link
                href={`/events/${event.slug}`}
                prefetch
                className="underline decoration-transparent decoration-2 underline-offset-4 transition-colors hover:decoration-mint"
              >
                {event.title}
              </Link>
            </p>
            <p className="flex flex-wrap gap-x-4 gap-y-1 t-data text-small font-semibold text-ink-2">
              <time dateTime={isoDate(event.startDateTime)}>{formatDate(event.startDateTime)}</time>
              <span>{formatTimeRange(event.startDateTime, event.endDateTime)}</span>
              <span>{venueText(event)}</span>
            </p>
          </div>
          <div className="flex flex-none flex-wrap gap-2">
            {event.registrationUrl ? (
              <ButtonLink href={event.registrationUrl} size="sm" icon="external">
                Register now
              </ButtonLink>
            ) : (
              <ButtonLink href={`/events/${event.slug}`} size="sm" icon="arrow">
                See details
              </ButtonLink>
            )}
          </div>
        </div>
      ) : (
        <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p className="max-w-md text-body text-ink-2">
            New dates go to the WhatsApp community first. Join to hear about the next workshop.
          </p>
          <ButtonLink href={whatsapp} size="sm" iconLeft={<WhatsAppIcon className="size-4" />}>
            Join WhatsApp
          </ButtonLink>
        </div>
      )}
    </aside>
  );
}
