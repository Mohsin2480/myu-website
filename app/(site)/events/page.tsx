import type { Metadata } from "next";
import { getEventBuckets, getSettings } from "@/lib/data";
import { Section } from "@/components/ui/Section";
import { Hl, SectionHeading } from "@/components/ui/SectionHeading";
import { Suspense } from "react";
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
  return (
    <>
      <Section texture glow="right" labelledBy="events-title" className="pb-[var(--m)]!">
        <SectionHeading
          id="events-title"
          as="h1"
          size="display"
          eyebrow="Events"
          title={
            <>
              Show up and <Hl>build.</Hl>
            </>
          }
          description="Workshops, certification bootcamps, hackathons and meetups. Free for MYU students."
        />
      </Section>
      <Section className="pt-0!">
        <Suspense
          fallback={
            <EventsBrowser upcoming={upcoming} past={past} whatsapp={links.whatsapp} meetup={links.meetup} />
          }
        >
          <EventsBrowserFromUrl
            upcoming={upcoming}
            past={past}
            whatsapp={links.whatsapp}
            meetup={links.meetup}
          />
        </Suspense>
      </Section>
    </>
  );
}
