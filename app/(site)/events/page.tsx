import type { Metadata } from "next";
import { Suspense } from "react";
import { getEventBuckets, getSettings } from "@/lib/data";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";
import { EventsBrowser, EventsBrowserFromUrl } from "./EventsBrowser";

const description =
  "Upcoming and past AWS Student Builder Group MYU events: hands-on workshops, certification bootcamps, hackathons and meetups.";

export const metadata: Metadata = {
  title: "Events",
  description,
  alternates: { canonical: "/events" },
  openGraph: { url: "/events", title: "Events – AWS Student Builder Group MYU", description },
};

export default async function EventsPage() {
  const [{ upcoming, past }, { links }] = await Promise.all([getEventBuckets(), getSettings()]);
  const props = { upcoming, past, whatsapp: links.whatsapp, meetup: links.meetup };
  return (
    <>
      <PageHero
        id="events-title"
        station="Events"
        title="Events"
        lead="Workshops, certification bootcamps, hackathons and meetups. Free for MYU students."
      />
      <Container className="pb-[var(--section)]">
        <div className="pl-[var(--rail)]">
          <Suspense fallback={<EventsBrowser {...props} />}>
            <EventsBrowserFromUrl {...props} />
          </Suspense>
        </div>
      </Container>
    </>
  );
}
