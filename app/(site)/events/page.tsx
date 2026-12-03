import type { Metadata } from "next";
import { getEventBuckets, getSettings } from "@/lib/data";
import { Section } from "@/components/ui/Section";
import { Hl, SectionHeading } from "@/components/ui/SectionHeading";
import { EventsBrowser } from "./EventsBrowser";

const description =
  "Upcoming and past events of the AWS Student Builder Group MYU, including hands-on workshops, certification bootcamps, hackathons and meetups.";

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
              Chapter <Hl>events</Hl>
            </>
          }
          description="Workshops, certification bootcamps, hackathons and meetups, open to all MYU students at no cost."
        />
      </Section>
      <Section className="pt-0!">
        <EventsBrowser upcoming={upcoming} past={past} whatsapp={links.whatsapp} meetup={links.meetup} />
      </Section>
    </>
  );
}
