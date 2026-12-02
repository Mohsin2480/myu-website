import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarPlus } from "lucide-react";
import { getPublishedEventBySlug, getPublishedEvents } from "@/lib/data";
import { formatTimeRange, modeLabel, venueText } from "@/lib/format";
import { getSiteUrl, siteConfig } from "@/lib/siteConfig";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { coverTransitionName, DateBlock, EventCoverPlaceholder } from "@/components/ui/EventCard";
import { ImageGrid } from "@/components/ui/ImageGrid";
import { LineBullet } from "@/components/ui/LineBullet";
import { Markdown } from "@/components/ui/Markdown";
import { StationMarker } from "@/components/ui/Route";
import { ShareButtons } from "@/components/ui/ShareButtons";

const PLACEHOLDER = "__placeholder__";

// The page awaits params before streaming so unknown or draft slugs get a real 404 status.
// New events are rendered on first visit, then cached (ISR).
export const instant = false;

export async function generateStaticParams() {
  const events = await getPublishedEvents();
  // Cache Components needs at least one param to validate the route at build time.
  return events.length ? events.map((e) => ({ slug: e.slug })) : [{ slug: PLACEHOLDER }];
}

export async function generateMetadata({ params }: PageProps<"/events/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const event = await getPublishedEventBySlug(slug);
  if (!event) return { title: "Event not found", robots: { index: false } };
  const path = `/events/${event.slug}`;
  const images = event.coverImageUrl ? [{ url: event.coverImageUrl, alt: event.title }] : undefined;
  return {
    title: event.title,
    description: event.shortDescription,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: path,
      title: `${event.title} – ${siteConfig.name}`,
      description: event.shortDescription,
      ...(images ? { images } : {}),
    },
    twitter: images ? { card: "summary_large_image", images: images.map((i) => i.url) } : undefined,
  };
}

export default async function EventDetailPage({ params }: PageProps<"/events/[slug]">) {
  const { slug } = await params;
  const event = slug === PLACEHOLDER ? null : await getPublishedEventBySlug(slug);
  if (!event) notFound();

  const url = `${getSiteUrl()}/events/${event.slug}`;
  const hasMain = Boolean(event.description) || event.galleryImageUrls.length > 0;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.title,
    description: event.shortDescription,
    startDate: event.startDateTime,
    endDate: event.endDateTime,
    eventAttendanceMode:
      event.mode === "online"
        ? "https://schema.org/OnlineEventAttendanceMode"
        : event.mode === "hybrid"
          ? "https://schema.org/MixedEventAttendanceMode"
          : "https://schema.org/OfflineEventAttendanceMode",
    location:
      event.mode === "online"
        ? { "@type": "VirtualLocation", url: event.registrationUrl || url }
        : { "@type": "Place", name: event.venue || siteConfig.universityName },
    organizer: { "@type": "Organization", name: siteConfig.name, url: getSiteUrl() },
    ...(event.coverImageUrl ? { image: [event.coverImageUrl] } : {}),
  };

  const facts = [
    { k: "Time", v: formatTimeRange(event.startDateTime, event.endDateTime) },
    { k: "Venue", v: venueText(event) },
    { k: "Format", v: modeLabel[event.mode] ?? event.mode },
  ];

  return (
    <article>
      <script
        type="application/ld+json"
        // JSON.stringify output with "<" escaped cannot break out of the script tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <header className="relative overflow-hidden">
        <Container className="relative pt-10 pb-14 md:pt-14 md:pb-20">
          <span
            aria-hidden
            className="absolute top-[calc(6.5rem+1rem)] bottom-0 left-[calc(var(--gutter)+var(--rail)/2-var(--line-w)/2)] w-[var(--line-w)] rounded-t-full bg-mint md:top-[calc(7.5rem+1rem)]"
          />
          <div className="pl-[var(--rail)]">
            <Link
              href="/events"
              className="inline-flex min-h-11 items-center gap-2 text-small font-bold text-ink-2 transition-colors hover:text-ink"
            >
              <ArrowLeft aria-hidden className="size-4" strokeWidth={2.5} />
              All events
            </Link>
          </div>
          <StationMarker name={event.category} terminus className="top-[6.5rem] md:top-[7.5rem]" />
          <div className="mt-8 grid gap-10 pl-[var(--rail)] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-start">
            <div className="rise flex flex-col gap-6">
              <div className="flex flex-wrap items-center gap-3" style={{ "--i": 0 } as React.CSSProperties}>
                <LineBullet category={event.category} size="sm" />
                <span className="text-small font-bold text-ink">{event.category}</span>
                {event.isPast ? <Badge variant="alert">This event has ended</Badge> : null}
              </div>
              <h1 className="max-w-[18ch] text-title" style={{ "--i": 1 } as React.CSSProperties}>
                {event.title}
              </h1>
              <p className="max-w-[36rem] text-lead text-ink-2" style={{ "--i": 2 } as React.CSSProperties}>
                {event.shortDescription}
              </p>
              <div className="flex flex-wrap gap-3" style={{ "--i": 3 } as React.CSSProperties}>
                {event.registrationUrl && !event.isPast ? (
                  <ButtonLink href={event.registrationUrl} icon="external">
                    Register now
                  </ButtonLink>
                ) : null}
                <ButtonLink
                  href={`/events/${event.slug}/calendar`}
                  external={false}
                  variant="secondary"
                  iconLeft={<CalendarPlus className="size-5" />}
                  download={`${event.slug}.ics`}
                >
                  Add to calendar
                </ButtonLink>
              </div>
            </div>
            <ViewTransition name={coverTransitionName(event.slug)} share="morph" default="none">
              <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-concrete">
                {event.coverImageUrl ? (
                  <Image
                    src={event.coverImageUrl}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 560px, 100vw"
                    className="object-cover"
                    loading="eager"
                    fetchPriority="high"
                    placeholder={event.coverImageBlur ? "blur" : "empty"}
                    blurDataURL={event.coverImageBlur || undefined}
                  />
                ) : (
                  <EventCoverPlaceholder category={event.category} className="absolute inset-0" />
                )}
              </div>
            </ViewTransition>
          </div>
        </Container>
      </header>

      {/* departure board: the facts people check */}
      <section aria-label="When and where" className="on-navy">
        <Container className="grid gap-8 py-10 pl-[calc(var(--gutter)+var(--rail))] md:grid-cols-[auto_1fr] md:items-center md:gap-14">
          <DateBlock iso={event.startDateTime} />
          <dl className="grid gap-6 sm:grid-cols-3">
            {facts.map((f) => (
              <div key={f.k} className="flex flex-col gap-1">
                <dt className="text-small font-bold text-ink-3">{f.k}</dt>
                <dd className="t-data text-lead font-bold text-ink">{f.v}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <Container className="section-y">
        <div
          className={
            hasMain
              ? "grid gap-14 pl-[var(--rail)] lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]"
              : "pl-[var(--rail)]"
          }
        >
          {hasMain ? (
            <div className="flex flex-col gap-14">
              {event.description ? (
                <section aria-labelledby="about-title" className="flex flex-col gap-5">
                  <h2 id="about-title" className="text-heading">
                    About this event
                  </h2>
                  <Markdown>{event.description}</Markdown>
                </section>
              ) : null}
              {event.galleryImageUrls.length ? (
                <section aria-labelledby="photos-title" className="flex flex-col gap-6">
                  <h2 id="photos-title" className="text-heading">
                    Photos
                  </h2>
                  <ImageGrid
                    className="lg:columns-3"
                    images={event.galleryImageUrls.map((src, i) => ({
                      id: `${i}`,
                      src,
                      alt: `${event.title}, photo ${i + 1}`,
                      width: 1600,
                      height: 1200,
                    }))}
                  />
                </section>
              ) : null}
            </div>
          ) : null}

          <aside className={hasMain ? "flex flex-col gap-10" : "grid gap-10 md:grid-cols-2"}>
            {event.speakers.length ? (
              <section aria-labelledby="speakers-title">
                <h2 id="speakers-title" className="mb-4 text-subheading">
                  Speakers
                </h2>
                <ul className="flex flex-col border-t border-rule">
                  {event.speakers.map((s) => (
                    <li key={s.name} className="flex flex-col gap-0.5 border-b border-rule py-4">
                      <span className="text-lead font-bold text-ink">{s.name}</span>
                      {s.role ? <span className="text-small text-ink-2">{s.role}</span> : null}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
            <ShareButtons url={url} title={event.title} />
          </aside>
        </div>
      </Container>
    </article>
  );
}
