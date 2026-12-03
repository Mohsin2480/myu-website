import type { Metadata } from "next";
import { getSettings } from "@/lib/data";
import { siteConfig } from "@/lib/siteConfig";
import { ButtonLink } from "@/components/ui/Button";
import { Card, FeatureCard } from "@/components/ui/Card";
import { Cells, CornerCluster } from "@/components/ui/Cells";
import { CheckList } from "@/components/ui/CheckList";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Eyebrow, Hl, SectionHeading } from "@/components/ui/SectionHeading";
import { SponsorForm } from "./SponsorForm";

const description =
  "Sponsor the AWS Student Builder Group MYU, the official AWS student community at Muslim Youth University, and connect your organization with motivated students in cloud computing and AI.";

export const metadata: Metadata = {
  title: "Sponsor Us",
  description,
  alternates: { canonical: "/sponsor" },
  openGraph: { url: "/sponsor", title: "Sponsor Us – AWS Student Builder Group MYU", description },
};

/* Reasons shown in the hero card. */
const reasons = [
  "Access to motivated students",
  "Visibility at chapter events",
  "Early recruitment opportunities",
  "Support free student events",
];

/*
 * "Ways to support us" cards.
 * PLACEHOLDER TEXT: edit the titles and descriptions below. Keep four cards so the grid stays even.
 */
const ways = [
  {
    title: "Financial",
    body: "Fund workshops, certification vouchers, hackathon prizes and event costs, so that chapter events remain free for every student.",
  },
  {
    title: "Venue",
    body: "Host a workshop, meetup or hackathon at your premises and give students a first view of a professional technology workplace.",
  },
  {
    title: "Swag and prizes",
    body: "Provide branded merchandise for attendees and prizes for competition winners, giving your organization a lasting presence at chapter events.",
  },
  {
    title: "Other",
    body: "Offer mentoring, cloud credits, internships or judges for hackathons. The chapter team also welcomes other proposals.",
  },
];

export default async function SponsorPage() {
  const { contact } = await getSettings();

  return (
    <>
      <section aria-labelledby="sponsor-title" className="relative isolate overflow-hidden">
        <div aria-hidden className="absolute inset-0 -z-10 texture [--tx:70%] [--ty:40%]" />
        <div aria-hidden className="absolute -top-40 -right-60 -z-10 size-[46rem] max-w-none glow-bg" />
        <Cells
          cols={3}
          rows={2}
          className="top-0 right-0 -z-10 hidden md:block"
          outlineField={[0, 0, 3, 2]}
          cells={[
            { c: 2, r: 0, kind: "mint" },
            { c: 0, r: 1, kind: "grad" },
            { c: 1, r: 0, kind: "teal" },
          ]}
        />
        <CornerCluster className="-z-10" />
        <Container className="grid items-center gap-10 py-[calc(var(--m)*1.5)] md:grid-cols-[1.2fr_1fr] md:py-[calc(var(--m)*2)]">
          <div className="flex flex-col gap-6">
            <Eyebrow>Sponsor us</Eyebrow>
            <h1 id="sponsor-title" className="text-display text-balance">
              Support student <Hl>builders.</Hl>
            </h1>
            <p className="max-w-xl text-body text-pretty text-text-2">
              The AWS Student Builder Group is the official AWS student community at{" "}
              {siteConfig.universityName}. The chapter runs hands-on cloud and AI labs, certification
              bootcamps, hackathons and sessions with industry experts. Sponsorship gives your organization
              direct access to motivated students who are developing practical cloud skills and preparing for
              careers in technology.
            </p>
            <div>
              <ButtonLink href="#apply" icon="arrow">
                Apply to sponsor
              </ButtonLink>
            </div>
          </div>
          <Card className="flex flex-col gap-6 p-6 md:p-8">
            <h2 className="t-label text-text-3">Why sponsor the chapter</h2>
            <CheckList items={reasons} />
          </Card>
        </Container>
      </section>

      <Section tone="deep" texture glow="left" labelledBy="ways-title">
        <SectionHeading
          id="ways-title"
          eyebrow="Sponsorship options"
          title={
            <>
              Ways to <Hl>support</Hl> us
            </>
          }
          description="Organizations can support the chapter in several ways. Please select the option that suits your organization in the application form below."
        />
        <ul className="mt-[var(--m)] grid gap-4 sm:grid-cols-2">
          {ways.map((w, i) => (
            <li key={w.title}>
              <FeatureCard index={i + 1} title={w.title}>
                {w.body}
              </FeatureCard>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="apply" labelledBy="apply-title">
        <div className="grid gap-10 md:grid-cols-[1fr_1.5fr]">
          <div className="flex flex-col gap-6">
            <SectionHeading
              id="apply-title"
              eyebrow="Application"
              size="heading"
              title={
                <>
                  Apply to <Hl>sponsor</Hl>
                </>
              }
              description="Fields marked optional may be left blank. The chapter team will reply to the work email address you provide."
            />
            <p className="text-body text-text-2">
              Prefer email? Write to{" "}
              <a
                href={`mailto:${contact.email}`}
                className="t-data break-words text-text-1 underline decoration-mint decoration-2 underline-offset-4 hover:text-mint"
              >
                {contact.email}
              </a>
              .
            </p>
          </div>
          <Card className="p-6 md:p-8">
            <SponsorForm contactEmail={contact.email} />
          </Card>
        </div>
      </Section>
    </>
  );
}
