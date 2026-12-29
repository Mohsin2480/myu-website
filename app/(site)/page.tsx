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
import "./home.css";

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
  "Promotional AWS Credits",
  "Official AWS Merchandise",
  siteConfig.universityName,
] as const;

const bridging = [
  {
    title: "Practical cloud labs",
    body: "Members move beyond theory by launching virtual servers on Amazon EC2, configuring secure storage on Amazon S3, building serverless workflows with AWS Lambda and exploring generative AI on Amazon Bedrock.",
  },
  {
    title: "Peer learning",
    body: "Students from every semester collaborate, share development practices, work together on hackathon projects and build their software portfolios.",
  },
  {
    title: "Career development",
    body: "Members develop the skills employers seek, prepare for valuable AWS certifications and build connections with cloud professionals and technology recruiters worldwide.",
  },
];

const offers = [
  {
    title: "Sessions with industry experts",
    body: "Members learn directly from certified AWS Solutions Architects, DevOps leads and cloud consultants through live technical masterclasses, architecture reviews and career question-and-answer sessions.",
  },
  {
    title: "Certification preparation and vouchers",
    body: "Structured study cohorts prepare members for the AWS Certified Cloud Practitioner (CLF-C02) and AWS Certified Solutions Architect Associate (SAA-C03) examinations, with practice exams and official discount vouchers.",
  },
  {
    title: "Promotional AWS credits",
    body: "Active members and student teams receive promotional AWS credits, so that they can deploy prototypes on AWS services without concern for cloud costs.",
  },
  {
    title: "Official AWS merchandise and recognition",
    body: "Active participants and hackathon teams receive official AWS merchandise, including stickers, t-shirts and pins, as well as recognized certificates.",
  },
];

const faqs = [
  {
    q: "Who may join the AWS Student Builder Group at MYU?",
    a: "Membership is open to every student enrolled at Muslim Youth University, in any degree programme. There is no membership fee.",
  },
  {
    q: "Is prior experience in cloud computing or programming required?",
    a: "No prior experience is required. The programme begins with foundational cloud concepts at the AWS Cloud Practitioner level and guided use of the AWS Management Console, before progressing to architectural design and deployment.",
  },
  {
    q: "How are AWS exam discount vouchers and cloud credits awarded?",
    a: "Official AWS exam discount vouchers and promotional credits are awarded to active members who take part in certification study bootcamps, complete hands-on labs and contribute to chapter projects.",
  },
  {
    q: "How is official AWS merchandise distributed?",
    a: "Official AWS merchandise, such as t-shirts, stickers, notebooks, pins and badges, is distributed at in-person workshops, bootcamps, hackathons and community challenge events.",
  },
];

const involvement = [
  {
    title: "Sponsor the chapter",
    body: "Support workshops, hackathons and certification preparation, and connect your organization with motivated student talent.",
    href: "/sponsor",
    action: "Become a sponsor",
  },
  {
    title: "Speak at our events",
    body: "Share your experience with students through a talk, a hands-on workshop or a panel discussion, in person or online.",
    href: "/speak",
    action: "Apply to speak",
  },
];

function JoinButtons({ meetup, whatsapp, center }: { meetup: string; whatsapp: string; center?: boolean }) {
  return (
    <div className={`flex flex-wrap gap-3 ${center ? "justify-center" : ""}`}>
      <ButtonLink href={meetup} icon="arrow" className="hx-shine">
        Become a member
      </ButtonLink>
      <ButtonLink href={whatsapp} variant="secondary" iconLeft={<WhatsAppIcon className="size-5" />}>
        Join on WhatsApp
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
          eyebrow="Events · Upcoming"
          size="heading"
          title={
            <>
              Join our next <Hl>session.</Hl>
            </>
          }
          description="Registration is now open. Full details are available on the event page."
        >
          <div>
            <ButtonLink href="/events" variant="ghost" icon="arrow">
              View all events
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
        <div
          aria-hidden
          className="hx-breathe absolute -top-40 -right-60 -z-10 size-[48rem] max-w-none glow-bg"
        />
        <div aria-hidden className="hx-beam" />
        <Cells
          cols={4}
          rows={3}
          className="hx-twinkle top-0 right-0 -z-10 hidden md:block"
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
              Develop cloud skills with <Hl>AWS.</Hl>
            </h1>
            <p className="max-w-xl text-body text-pretty text-text-2">
              The AWS Student Builder Group at {siteConfig.universityName} is the official AWS student
              community. Members gain hands-on experience in cloud computing and AI, prepare for AWS
              certifications, earn promotional AWS credits and build real-world software alongside industry
              experts.
            </p>
            <JoinButtons meetup={links.meetup} whatsapp={links.whatsapp} />
          </div>
          <div className="hx-float relative mx-auto w-full max-w-md md:max-w-none">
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
          className="hx-reveal"
          eyebrow="About the chapter"
          title={
            <>
              From the classroom to the <Hl>AWS Cloud</Hl>
            </>
          }
          description="AWS Student Builder Groups are university communities supported directly by Amazon Web Services. Our chapter provides students with access to AWS technologies, mentorship from certified cloud architects and clear pathways into cloud careers."
        />
        <ul className="hx-lift hx-stagger mt-[var(--m)] grid gap-4 md:grid-cols-3">
          {bridging.map((c, i) => (
            <li key={c.title}>
              <FeatureCard index={i + 1} title={c.title}>
                {c.body}
              </FeatureCard>
            </li>
          ))}
        </ul>
      </Section>

      {/* ---------- what we offer ---------- */}
      <Section tone="deep" texture glow="right" labelledBy="offer-title">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            id="offer-title"
            className="hx-reveal"
            eyebrow="Member benefits"
            title={
              <>
                Benefits for every <Hl>member</Hl>
              </>
            }
            description="Members have access to practical workshops, certified cloud mentors and official AWS opportunities."
          />
          <div className="flex-none">
            <ButtonLink href={links.meetup} icon="arrow">
              Become a member
            </ButtonLink>
          </div>
        </div>
        <ul className="hx-lift hx-stagger mt-[var(--m)] grid gap-4 sm:grid-cols-2">
          {offers.map((c, i) => (
            <li key={c.title}>
              <FeatureCard index={i + 1} title={c.title}>
                {c.body}
              </FeatureCard>
            </li>
          ))}
        </ul>
      </Section>

      {/* ---------- builder center ---------- */}
      <Section labelledBy="builder-title">
        <Card className="hx-reveal overflow-hidden">
          <div className="relative grid gap-8 p-6 md:grid-cols-[1.4fr_1fr] md:p-10">
            <SectionHeading
              id="builder-title"
              eyebrow="Student rewards"
              size="heading"
              title={
                <>
                  Create your free AWS <Hl>Builder Center</Hl> account
                </>
              }
              description="The account provides access to more than 900 guided hands-on labs, 12 months of AWS Skill Builder Premium and certification roadmaps. Please register through the chapter link to claim your student rewards."
            />
            <div className="flex items-center md:justify-end">
              <CheckList items={["900+ guided labs", "Skill Builder Premium", "Certification roadmaps"]} />
            </div>
          </div>
          <CtaBar href={links.builderCenter} action="Register on Builder Center" className="hx-shine" />
        </Card>
      </Section>

      {/* ---------- FAQ ---------- */}
      <Section tone="deep" labelledBy="faq-title">
        <div className="grid gap-10 md:grid-cols-[1fr_1.6fr]">
          <SectionHeading
            id="faq-title"
            className="hx-reveal"
            eyebrow="Getting started"
            size="heading"
            title={
              <>
                Frequently asked <Hl>questions</Hl>
              </>
            }
          />
          <Accordion items={faqs} />
        </div>
      </Section>

      {/* ---------- get involved: sponsor and speak (continues the FAQ band) ---------- */}
      <Section tone="deep" labelledBy="involved-title" className="pt-0!">
        <SectionHeading
          id="involved-title"
          className="hx-reveal"
          eyebrow="Get involved"
          title={
            <>
              Support the <Hl>chapter</Hl>
            </>
          }
          description={`Organizations and professionals can support students at ${siteConfig.universityName} by sponsoring the chapter or by speaking at its events.`}
        />
        <ul className="hx-lift hx-stagger mt-[var(--m)] grid gap-4 md:grid-cols-2">
          {involvement.map((c) => (
            <li key={c.href}>
              <Card className="flex h-full flex-col items-start gap-4 p-6 md:p-8">
                <h3 className="text-subheading text-text-1">{c.title}</h3>
                <p className="text-body text-text-2">{c.body}</p>
                <ButtonLink href={c.href} variant="secondary" icon="arrow" className="mt-auto">
                  {c.action}
                </ButtonLink>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      {/* ---------- final CTA ---------- */}
      <section aria-labelledby="cta-title" className="relative isolate overflow-hidden section-y">
        <div aria-hidden className="absolute inset-0 -z-10 texture [--tx:50%] [--ty:50%]" />
        <div
          aria-hidden
          className="hx-breathe absolute top-1/2 left-1/2 -z-10 size-[44rem] max-w-none -translate-x-1/2 -translate-y-1/2 glow-bg"
        />
        <Cells
          cols={7}
          rows={8}
          className="hx-signal top-0 right-0 -z-10 hidden [--m:1.75rem] xl:block"
          outlineField={[0, 0, 7, 8]}
          cells={glyphCells(glyphs.deploy, 1, 1)}
        />
        <Container className="hx-reveal flex flex-col items-center gap-6 text-center">
          <Eyebrow center>Membership</Eyebrow>
          <h2 id="cta-title" className="max-w-3xl text-title text-balance">
            Begin your cloud <Hl>journey.</Hl>
          </h2>
          <p className="max-w-2xl text-body text-text-2">
            Join fellow students at {siteConfig.universityName}, connect with experienced cloud mentors, earn
            official AWS certifications and advance your career in technology.
          </p>
          <JoinButtons meetup={links.meetup} whatsapp={links.whatsapp} center />
        </Container>
      </section>
    </>
  );
}
