import type { Metadata } from "next";
import Image from "next/image";
import heroHome from "@/public/brand/hero-home.webp";
import { getEventBuckets, getSettings } from "@/lib/data";
import { siteConfig } from "@/lib/siteConfig";
import { Accordion } from "@/components/ui/Accordion";
import { ButtonLink } from "@/components/ui/Button";
import { Card, FeatureCard } from "@/components/ui/Card";
import { Cells, CornerCluster, glyphCells, glyphs } from "@/components/ui/Cells";
import { CheckList } from "@/components/ui/CheckList";
import { Container } from "@/components/ui/Container";
import { CtaBar } from "@/components/ui/CtaBar";
import { EventCard } from "@/components/ui/EventCard";
import { WhatsAppIcon } from "@/components/ui/icons";
import { Marquee } from "@/components/ui/Marquee";
import { Section } from "@/components/ui/Section";
import { Eyebrow, Hl, SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: { absolute: siteConfig.name },
  description: siteConfig.description,
  alternates: { canonical: "/" },
  openGraph: { url: "/", title: siteConfig.name, description: siteConfig.description },
};

const highlights = [
  "Official AWS Student Chapter",
  "Sessions with Industry Experts",
  "AWS Certification Preparation",
  "Exam Discount Vouchers",
  "Free AWS Cloud Credits",
  "Official AWS Swags & Badges",
  "MYU",
] as const;

const bridging = [
  {
    title: "Hands-on cloud labs",
    body: "Go beyond theory. Launch virtual servers on EC2, configure secure S3 storage, build serverless Lambda workflows, and experiment with generative AI on Amazon Bedrock.",
  },
  {
    title: "Peer-to-peer learning",
    body: "Collaborate with fellow students across all academic semesters. Share development tips, work on group hackathon projects, and build software portfolios together.",
  },
  {
    title: "Industry career growth",
    body: "Build industry-demanded skills, prepare for high-value AWS certifications, and network with cloud professionals and tech recruiters worldwide.",
  },
];

const offers = [
  {
    title: "Sessions with industry experts",
    body: "Learn directly from certified AWS Solutions Architects, DevOps leads, and cloud consultants. Join live technical masterclasses, architectural reviews, and career AMAs.",
  },
  {
    title: "AWS certification prep & vouchers",
    body: "Structured study cohorts for AWS Certified Cloud Practitioner (CLF-C02) and Solutions Architect Associate (SAA-C03), featuring practice exams and official discount vouchers.",
  },
  {
    title: "Free AWS cloud credits",
    body: "Build without cloud bill anxiety. We distribute promotional AWS credits to active community members and student teams so you can deploy prototypes on real AWS services.",
  },
  {
    title: "Official AWS swags & recognition",
    body: "Active community participants and hackathon builders earn official AWS merchandise, stickers, t-shirts, pins, and recognized certificates.",
  },
];

const faqs = [
  {
    q: "Who can join the AWS Student Builder Group at MYU?",
    a: "Any student enrolled at MYU can join. Membership is 100% free and open to all degree programs.",
  },
  {
    q: "Do I need prior cloud or programming experience?",
    a: "No. We start with foundational cloud concepts (AWS Cloud Practitioner level) and step-by-step console navigation before advancing to architectural design and deployments.",
  },
  {
    q: "How do I receive AWS Exam Discount Vouchers and Cloud Credits?",
    a: "Official AWS exam discount vouchers and promotional credits are awarded to active community members who participate in certification study bootcamps, complete hands-on labs, and contribute to chapter projects.",
  },
  {
    q: "How do I get official AWS Swags?",
    a: "Official AWS merchandise (t-shirts, stickers, notebooks, pins, badges) is distributed during in-person workshops, bootcamps, hackathons, and community challenge events.",
  },
];

function JoinButtons({ meetup, whatsapp, center }: { meetup: string; whatsapp: string; center?: boolean }) {
  return (
    <div className={`flex flex-wrap gap-3 ${center ? "justify-center" : ""}`}>
      <ButtonLink href={meetup} icon="arrow">
        Become Member
      </ButtonLink>
      <ButtonLink href={whatsapp} variant="secondary" iconLeft={<WhatsAppIcon className="size-5" />}>
        WhatsApp Community
      </ButtonLink>
    </div>
  );
}

async function NextEvent() {
  const { upcoming } = await getEventBuckets();
  const next = upcoming.find((e) => e.isFeatured) ?? upcoming[0];
  if (!next) return null;
  return (
    <Section labelledBy="next-event-title" className="pb-0!">
      <div className="grid items-center gap-8 md:grid-cols-[1fr_1.2fr]">
        <SectionHeading
          id="next-event-title"
          eyebrow="Events · Next up"
          size="heading"
          title={
            <>
              Save your <Hl>seat.</Hl>
            </>
          }
          description="Our next session is open for registration. Bring a laptop and a friend."
        >
          <div>
            <ButtonLink href="/events" variant="ghost" icon="arrow">
              See all events
            </ButtonLink>
          </div>
        </SectionHeading>
        <EventCard event={next} featured />
      </div>
    </Section>
  );
}

export default async function HomePage() {
  const { links } = await getSettings();

  return (
    <>
      {/* ---------- hero ---------- */}
      <section aria-labelledby="hero-title" className="relative isolate overflow-hidden">
        <div aria-hidden className="absolute inset-0 -z-10 texture [--tx:75%] [--ty:35%]" />
        <div aria-hidden className="absolute -top-40 -right-60 -z-10 size-[48rem] max-w-none glow-bg" />
        <Cells
          cols={4}
          rows={3}
          className="top-0 right-0 -z-10 hidden md:block"
          outlineField={[0, 0, 4, 3]}
          cells={[
            { c: 3, r: 0, kind: "mint" },
            { c: 2, r: 1, kind: "teal" },
            { c: 3, r: 2, kind: "grad" },
          ]}
        />
        <CornerCluster position="bottom-left" className="-z-10" />
        <Container className="grid items-center gap-10 py-[calc(var(--m)*1.5)] md:grid-cols-[1.15fr_1fr] md:py-[calc(var(--m)*2)]">
          <div className="flex flex-col gap-6">
            <Eyebrow>AWS Student Builder Group · MYU</Eyebrow>
            <h1 id="hero-title" className="text-display text-balance">
              Learn, build &amp; grow with <Hl>AWS.</Hl>
            </h1>
            <p className="max-w-xl text-body text-pretty text-text-2">
              AWS Student Builder Group at MYU — the official AWS student community. Get hands-on with Cloud
              &amp; AI, prepare for AWS certifications, earn promotional cloud credits, and build real-world
              software with industry experts.
            </p>
            <JoinButtons meetup={links.meetup} whatsapp={links.whatsapp} />
          </div>
          <div className="relative mx-auto w-full max-w-md md:max-w-none">
            <Image
              src={heroHome}
              alt="Illustration of a blue AWS Student Builder Group lanyard with a friendly ghost and sparkles"
              sizes="(min-width: 768px) 45vw, 90vw"
              className="h-auto w-full drop-shadow-[0_24px_48px_rgb(10_15_16/0.6)]"
              loading="eager"
              fetchPriority="high"
              placeholder="blur"
            />
          </div>
        </Container>
      </section>

      <Marquee items={highlights} />

      <NextEvent />

      {/* ---------- bridging ---------- */}
      <Section labelledBy="bridging-title">
        <SectionHeading
          id="bridging-title"
          eyebrow="Why join"
          title={
            <>
              Bridging classrooms with <Hl>AWS Cloud</Hl>
            </>
          }
          description="AWS Student Builder Groups are university communities supported directly by Amazon Web Services. We give students direct access to AWS technologies, mentorship from certified cloud architects, and career pathways."
        />
        <ul className="mt-[var(--m)] grid border-t-[1.5px] border-line-divider md:grid-cols-3">
          {bridging.map((c) => (
            <li
              key={c.title}
              className="flex flex-col gap-3 border-b-[1.5px] border-line-divider py-6 md:border-b-0 md:py-8 md:pr-8 md:[&+&]:border-l-[1.5px] md:[&+&]:pl-8"
            >
              <span aria-hidden className="size-4 bg-mint" />
              <h3 className="text-subheading text-text-1">{c.title}</h3>
              <p className="text-body text-pretty text-text-2">{c.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* ---------- what we offer ---------- */}
      <Section tone="deep" texture glow="right" labelledBy="offer-title">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            id="offer-title"
            eyebrow="Member benefits"
            title={
              <>
                What we offer to every <Hl>member</Hl>
              </>
            }
            description="Practical workshops, certified cloud mentors, and official AWS opportunities."
          />
          <div className="flex-none">
            <ButtonLink href={links.meetup} icon="arrow">
              Become Member
            </ButtonLink>
          </div>
        </div>
        <ul className="mt-[var(--m)] grid gap-4 sm:grid-cols-2">
          {offers.map((c) => (
            <li key={c.title}>
              <FeatureCard title={c.title}>{c.body}</FeatureCard>
            </li>
          ))}
        </ul>
      </Section>

      {/* ---------- builder center ---------- */}
      <Section labelledBy="builder-title">
        <Card className="overflow-hidden">
          <div className="relative grid gap-8 p-6 md:grid-cols-[1.4fr_1fr] md:p-10">
            <SectionHeading
              id="builder-title"
              eyebrow="Student rewards"
              size="heading"
              title={
                <>
                  Activate your free AWS <Hl>Builder Center</Hl> account
                </>
              }
              description="Access 900+ guided hands-on labs, 12 months of Skill Builder Premium, and certification roadmaps. Sign up through our chapter link to claim your student rewards."
            />
            <div className="flex items-center md:justify-end">
              <CheckList items={["900+ labs", "Skill Builder Premium", "Cert roadmaps"]} />
            </div>
          </div>
          <CtaBar href={links.builderCenter} action="Sign Up on Builder Center" />
        </Card>
      </Section>

      {/* ---------- FAQ ---------- */}
      <Section tone="deep" labelledBy="faq-title">
        <div className="grid gap-10 md:grid-cols-[1fr_1.6fr]">
          <SectionHeading
            id="faq-title"
            eyebrow="FAQ"
            size="heading"
            title={
              <>
                Questions, <Hl>answered.</Hl>
              </>
            }
          />
          <Accordion items={faqs} />
        </div>
      </Section>

      {/* ---------- final CTA ---------- */}
      <section aria-labelledby="cta-title" className="relative isolate overflow-hidden section-y">
        <div aria-hidden className="absolute inset-0 -z-10 texture [--tx:50%] [--ty:50%]" />
        <div
          aria-hidden
          className="absolute top-1/2 left-1/2 -z-10 size-[44rem] max-w-none -translate-x-1/2 -translate-y-1/2 glow-bg"
        />
        <Cells
          cols={7}
          rows={8}
          className="top-0 right-0 -z-10 hidden [--m:1.75rem] xl:block"
          outlineField={[0, 0, 7, 8]}
          cells={glyphCells(glyphs.deploy, 1, 1)}
        />
        <Container className="flex flex-col items-center gap-6 text-center">
          <Eyebrow center>Join the club</Eyebrow>
          <h2 id="cta-title" className="max-w-3xl text-title text-balance">
            Ready to start your cloud <Hl>journey?</Hl>
          </h2>
          <p className="max-w-2xl text-body text-text-2">
            Join fellow students and builders at MYU. Connect with cloud mentors, earn official
            certifications, and accelerate your tech career.
          </p>
          <JoinButtons meetup={links.meetup} whatsapp={links.whatsapp} center />
        </Container>
      </section>
    </>
  );
}
