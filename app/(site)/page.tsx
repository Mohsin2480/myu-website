import type { Metadata } from "next";
import {
  BadgeCheck,
  BriefcaseBusiness,
  Check,
  Cloud,
  FlaskConical,
  Presentation,
  Shirt,
  UsersRound,
} from "lucide-react";
import heroHome from "@/public/brand/hero-home.webp";
import heroCommunity from "@/public/brand/hero-community.webp";
import { getEventBuckets, getSettings } from "@/lib/data";
import { siteConfig } from "@/lib/siteConfig";
import { NextSessionBoard } from "@/components/sections/NextSessionBoard";
import { Accordion } from "@/components/ui/Accordion";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { WhatsAppIcon } from "@/components/ui/icons";
import { Marquee } from "@/components/ui/Marquee";
import { Pictogram } from "@/components/ui/Pictogram";
import { Route, StationMarker, Stop } from "@/components/ui/Route";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StepLine } from "@/components/ui/StepLine";
import { Sticker } from "@/components/ui/Sticker";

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

const labServices = ["EC2", "S3", "Lambda", "Bedrock"];

const bridging = [
  {
    icon: FlaskConical,
    title: "Hands-on cloud labs",
    body: "Go beyond theory. Launch virtual servers on EC2, configure secure S3 storage, build serverless Lambda workflows, and experiment with generative AI on Amazon Bedrock.",
  },
  {
    icon: UsersRound,
    title: "Peer-to-peer learning",
    body: "Collaborate with fellow students across all academic semesters. Share development tips, work on group hackathon projects, and build software portfolios together.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Industry career growth",
    body: "Build industry-demanded skills, prepare for high-value AWS certifications, and network with cloud professionals and tech recruiters worldwide.",
  },
];

const offers = [
  {
    icon: Presentation,
    title: "Sessions with industry experts",
    body: "Learn directly from certified AWS Solutions Architects, DevOps leads, and cloud consultants. Join live technical masterclasses, architectural reviews, and career AMAs.",
  },
  {
    icon: BadgeCheck,
    title: "AWS certification prep & vouchers",
    body: "Structured study cohorts for AWS Certified Cloud Practitioner (CLF-C02) and Solutions Architect Associate (SAA-C03), featuring practice exams and official discount vouchers.",
  },
  {
    icon: Cloud,
    title: "Free AWS cloud credits",
    body: "Build without cloud bill anxiety. We distribute promotional AWS credits to active community members and student teams so you can deploy prototypes on real AWS services.",
  },
  {
    icon: Shirt,
    title: "Official AWS swags & recognition",
    body: "Active community participants and hackathon builders earn official AWS merchandise, stickers, t-shirts, pins, and recognized certificates.",
  },
];

const builderCenter = [
  "900+ guided hands-on labs",
  "12 months of Skill Builder Premium",
  "Certification roadmaps",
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

function JoinButtons({ meetup, whatsapp }: { meetup: string; whatsapp: string }) {
  return (
    <div className="flex flex-wrap gap-3">
      <ButtonLink href={meetup} icon="arrow">
        Become Member
      </ButtonLink>
      <ButtonLink href={whatsapp} variant="secondary" iconLeft={<WhatsAppIcon className="size-5" />}>
        WhatsApp Community
      </ButtonLink>
    </div>
  );
}

export default async function HomePage() {
  const [{ links }, { upcoming }] = await Promise.all([getSettings(), getEventBuckets()]);
  const next = upcoming.find((e) => e.isFeatured) ?? upcoming[0] ?? null;

  return (
    <Route>
      {/* ---------- origin: hero ---------- */}
      <section aria-labelledby="hero-title" className="relative overflow-hidden">
        <Container className="relative pt-14 pb-16 md:pt-20 md:pb-24">
          <StationMarker name="Start here" terminus className="top-14 md:top-20" />
          <div className="grid items-center gap-10 pl-[var(--rail)] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-6">
            <div className="rise flex flex-col gap-7">
              <h1
                id="hero-title"
                className="max-w-[11ch] text-display text-ink"
                style={{ "--i": 0 } as React.CSSProperties}
              >
                Learn, build &amp; grow with AWS.
              </h1>
              <p className="max-w-[36rem] text-lead text-ink-2" style={{ "--i": 1 } as React.CSSProperties}>
                AWS Student Builder Group at MYU — the official AWS student community. Get hands-on with Cloud
                &amp; AI, prepare for AWS certifications, earn promotional cloud credits, and build real-world
                software with industry experts.
              </p>
              <div style={{ "--i": 2 } as React.CSSProperties}>
                <JoinButtons meetup={links.meetup} whatsapp={links.whatsapp} />
              </div>
            </div>
            <Sticker
              src={heroHome}
              alt="Sticker of a blue AWS Student Builder Group lanyard with a friendly ghost and sparkles"
              tilt={-5}
              sizes="(min-width: 1024px) 40vw, 80vw"
              priority
              entrance
              drift
              className="mx-auto w-full max-w-[26rem] lg:max-w-none lg:translate-x-4"
            />
          </div>
          <div className="mt-12 pl-[var(--rail)] lg:mt-6 lg:max-w-[52rem]">
            <NextSessionBoard event={next} whatsapp={links.whatsapp} />
          </div>
        </Container>
      </section>

      <Marquee items={highlights} />

      {/* ---------- learn ---------- */}
      <Stop name="Learn" labelledBy="bridging-title">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end">
          <SectionHeading id="bridging-title" title="Bridging classrooms with AWS Cloud" />
          <p className="max-w-prose text-lead text-ink-2">
            AWS Student Builder Groups are university communities supported directly by Amazon Web Services.
            We give students direct access to AWS technologies, mentorship from certified cloud architects,
            and career pathways.
          </p>
        </div>
        <ul className="mt-16 grid gap-y-12 border-t border-rule pt-10 md:grid-cols-3 md:gap-x-10">
          {bridging.map((c, i) => (
            <li key={c.title} className="flex flex-col gap-5">
              <Pictogram icon={c.icon} />
              <h3 className="text-subheading text-ink">{c.title}</h3>
              <p className="text-body text-ink-2">{c.body}</p>
              {i === 0 ? (
                <ol
                  aria-label="Services you use in the labs"
                  className="relative mt-2 grid max-w-sm grid-cols-4 before:absolute before:top-[0.4375rem] before:right-[12.5%] before:left-[12.5%] before:h-1 before:rounded-full before:bg-mint before:content-['']"
                >
                  {labServices.map((s) => (
                    <li key={s} className="relative flex flex-col items-center gap-2">
                      <span
                        aria-hidden
                        className="size-[1.125rem] rounded-full border-[3px] border-ink bg-ground"
                      />
                      <span className="text-label font-bold text-ink">{s}</span>
                    </li>
                  ))}
                </ol>
              ) : null}
            </li>
          ))}
        </ul>
      </Stop>

      {/* ---------- member perks ---------- */}
      <Stop name="Grow" tone="concrete" labelledBy="offer-title">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="offer-title"
            title="What we offer to every member"
            description="Practical workshops, certified cloud mentors, and official AWS opportunities."
          />
          <div className="flex-none">
            <ButtonLink href={links.meetup} icon="arrow">
              Become Member
            </ButtonLink>
          </div>
        </div>
        <ul className="mt-16 grid gap-x-16 md:grid-cols-2">
          {offers.map((o) => (
            <li key={o.title} className="flex gap-6 border-t border-rule py-8">
              <Pictogram icon={o.icon} className="bg-mint text-navy" />
              <div className="flex flex-col gap-2">
                <h3 className="text-subheading text-ink">{o.title}</h3>
                <p className="text-body text-ink-2">{o.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </Stop>

      {/* ---------- activate ---------- */}
      <Stop name="Activate" tone="navy" labelledBy="builder-title">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <SectionHeading
            id="builder-title"
            title="Activate your free AWS Builder Center account"
            description="Access 900+ guided hands-on labs, 12 months of Skill Builder Premium, and certification roadmaps. Sign up through our chapter link to claim your student rewards."
          >
            <div className="pt-2">
              <ButtonLink href={links.builderCenter} icon="external">
                Sign Up on Builder Center
              </ButtonLink>
            </div>
          </SectionHeading>
          <ul className="flex flex-col self-end border-t border-rule">
            {builderCenter.map((b) => (
              <li
                key={b}
                className="flex items-center gap-4 border-b border-rule py-5 text-lead font-bold text-ink"
              >
                <span
                  aria-hidden
                  className="grid size-8 flex-none place-items-center rounded-full bg-mint text-navy"
                >
                  <Check className="size-4" strokeWidth={3} />
                </span>
                {b}
              </li>
            ))}
          </ul>
        </div>
        <StepLine
          className="mt-16 md:mt-20"
          steps={[
            { title: "Create your account", body: "Sign up through our chapter link on AWS Builder Center." },
            {
              title: "Verify you're a student",
              body: "Your student email or enrolment documents, checked by SheerID.",
            },
            {
              title: "Claim your rewards",
              body: "Skill Builder Premium, AWS credits and a certification voucher.",
            },
          ]}
        />
      </Stop>

      {/* ---------- questions ---------- */}
      <Stop name="Questions" labelledBy="faq-title">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <SectionHeading
            id="faq-title"
            title="Questions students ask first"
            description="Still unsure? Ask in the WhatsApp community and a chapter lead will answer."
          />
          <Accordion items={faqs} />
        </div>
      </Stop>

      {/* ---------- terminus: join ---------- */}
      <section
        aria-labelledby="cta-title"
        className="relative z-[3] overflow-hidden bg-concrete [--stop-bg:var(--color-concrete)]"
      >
        <Container className="relative section-y">
          <span
            aria-hidden
            className="absolute top-0 left-[calc(var(--gutter)+var(--rail)/2-var(--line-w)/2)] h-[var(--section)] w-[var(--line-w)] rounded-b-full bg-mint"
          />
          <StationMarker name="Join" terminus className="top-[var(--section)]" />
          <div className="grid items-center gap-12 pl-[var(--rail)] lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
            <div className="flex flex-col gap-7">
              <h2 id="cta-title" className="max-w-[14ch] text-title text-ink">
                Ready to start your cloud journey?
              </h2>
              <p className="max-w-[36rem] text-lead text-ink-2">
                Join fellow students and builders at MYU. Connect with cloud mentors, earn official
                certifications, and accelerate your tech career.
              </p>
              <JoinButtons meetup={links.meetup} whatsapp={links.whatsapp} />
            </div>
            <Sticker
              src={heroCommunity}
              alt="Sticker of an AWS swag kit: t-shirt, bottle, tote bag and notebook"
              tilt={4}
              sizes="(min-width: 1024px) 30vw, 70vw"
              drift
              className="mx-auto w-full max-w-[22rem]"
            />
          </div>
        </Container>
      </section>
    </Route>
  );
}
