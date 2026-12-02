import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CalendarPlus } from "lucide-react";
import { getPublishedEventBySlug, getPublishedEvents } from "@/lib/data";
import { cn, formatDate, formatTimeRange, isoDate, modeLabel, venueText } from "@/lib/format";
import { getSiteUrl, siteConfig } from "@/lib/siteConfig";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { MetaStrip } from "@/components/ui/CheckList";
import { Container } from "@/components/ui/Container";
import { CtaBar } from "@/components/ui/CtaBar";
import { EventCoverPlaceholder } from "@/components/ui/EventCard";
import { ImageGrid } from "@/components/ui/ImageGrid";
import { Markdown } from "@/components/ui/Markdown";
import { Eyebrow } from "@/components/ui/SectionHeading";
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

  return (
    <article>
      <script
        type="application/ld+json"
        // JSON.stringify output with "<" escaped cannot break out of the script tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <header className="relative isolate overflow-hidden border-b-[1.5px] border-line-cell">
        <div aria-hidden className="absolute inset-0 -z-10 texture" />
        <Container className="grid gap-10 py-[calc(var(--m)*1.25)] lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div className="flex flex-col gap-6">
            <div className="flex flex-wrap items-center gap-3">
              <Eyebrow>
                {event.category} · {modeLabel[event.mode]}
              </Eyebrow>
              {event.isPast ? <Badge>This event has ended</Badge> : null}
            </div>
            <h1 className="text-title text-balance">{event.title}</h1>
            <p className="max-w-xl text-body text-text-2">{event.shortDescription}</p>
            <MetaStrip
              items={[
                {
                  k: "Date",
                  v: <time dateTime={isoDate(event.startDateTime)}>{formatDate(event.startDateTime)}</time>,
                },
                { k: "Time", v: formatTimeRange(event.startDateTime, event.endDateTime) },
                { k: "Venue", v: venueText(event) },
              ]}
            />
            <div className="flex flex-wrap gap-3">
              <ButtonLink
                href={`/events/${event.slug}/calendar`}
                external={false}
                variant="secondary"
                iconLeft={<CalendarPlus className="size-5" />}
                download={`${event.slug}.ics`}
              >
                Add to calendar
              </ButtonLink>
              <ButtonLink href="/events" variant="ghost" icon="arrow">
                All events
              </ButtonLink>
            </div>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-tile border-[1.5px] border-line-cell">
            {event.coverImageUrl ? (
              <Image
                src={event.coverImageUrl}
                alt=""
                fill
                sizes="(min-width: 1024px) 480px, 100vw"
                className="object-cover"
                loading="eager"
                fetchPriority="high"
                placeholder={event.coverImageBlur ? "blur" : "empty"}
                blurDataURL={event.coverImageBlur || undefined}
              />
            ) : (
              <EventCoverPlaceholder className="absolute inset-0" />
            )}
          </div>
        </Container>
      </header>

      {event.registrationUrl && !event.isPast ? (
        <CtaBar href={event.registrationUrl} action="Register now" />
      ) : null}

      <Container className={cn("grid gap-12 section-y", hasMain && "lg:grid-cols-[1.6fr_1fr]")}>
        <div className={cn("flex flex-col gap-10", !hasMain && "hidden")}>
          {event.description ? (
            <section aria-labelledby="about-title" className="flex flex-col gap-4">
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

        <aside className={hasMain ? "flex flex-col gap-6" : "grid gap-6 md:grid-cols-2 lg:max-w-4xl"}>
          {event.speakers.length ? (
            <Card className="p-6">
              <h2 className="mb-4 t-label text-text-3">Speakers</h2>
              <ul className="flex flex-col divide-y-[1.5px] divide-line-cell">
                {event.speakers.map((s) => (
                  <li key={s.name} className="flex flex-col gap-1 py-3 first:pt-0 last:pb-0">
                    <span className="text-body font-semibold text-text-1">{s.name}</span>
                    {s.role ? <span className="text-label text-text-2">{s.role}</span> : null}
                  </li>
                ))}
              </ul>
            </Card>
          ) : null}
          <Card className="flex flex-col gap-4 p-6">
            <div className="flex flex-wrap gap-2">
              <Badge>{event.category}</Badge>
              <Badge>{modeLabel[event.mode]}</Badge>
            </div>
            <ShareButtons url={url} title={event.title} />
          </Card>
        </aside>
      </Container>
    </article>
  );
}
