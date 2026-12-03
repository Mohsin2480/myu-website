import type { Metadata } from "next";
import Image from "next/image";
import { Info } from "lucide-react";
import heroCommunity from "@/public/brand/hero-community.webp";
import { getSettings } from "@/lib/data";
import { siteConfig } from "@/lib/siteConfig";
import { Accordion } from "@/components/ui/Accordion";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Cells, CornerCluster } from "@/components/ui/Cells";
import { Container } from "@/components/ui/Container";
import { WhatsAppIcon } from "@/components/ui/icons";
import { Section } from "@/components/ui/Section";
import { Eyebrow, Hl, SectionHeading } from "@/components/ui/SectionHeading";
import { SocialLinks } from "@/components/layout/SocialLinks";

const description =
  "The official student-led AWS chapter at Muslim Youth University. Students can claim AWS rewards worth up to $579 and join the chapter community.";

export const metadata: Metadata = {
  title: "Community",
  description,
  alternates: { canonical: "/community" },
  openGraph: { url: "/community", title: "Community – AWS Student Builder Group MYU", description },
};

const rewards = [
  { value: "$449", label: "12 months of AWS Skill Builder Premium" },
  { value: "$30", label: "AWS credits on earning 7 and 14 badges" },
  { value: "$100", label: "AWS certification voucher on earning 21 badges" },
];

const questions = [
  {
    q: "Who is eligible for the student rewards?",
    a: "Any student currently enrolled at an accredited university or college is eligible. AWS verifies enrolment through SheerID.",
  },
  {
    q: "Is a credit card required?",
    a: "No. Verification requires only a university email address or proof of enrolment, submitted through SheerID.",
  },
  {
    q: "How long does SheerID verification take?",
    a: "Verification with a university email address is usually immediate. Where a document review is required, it is normally completed within 24 to 48 hours.",
  },
  {
    q: "Which examinations does the voucher cover?",
    a: "The voucher may be used for either the AWS Certified Cloud Practitioner (CLF-C02) or the AWS Certified AI Practitioner (AIF-C01) examination.",
  },
  {
    q: "What should I do if I encounter difficulties during verification?",
    a: "Please ask in the chapter's WhatsApp group. Chapter leads and experienced members will guide you through the process.",
  },
];

export default async function CommunityPage() {
  const { links, giveaway } = await getSettings();

  return (
    <>
      <section aria-labelledby="community-title" className="relative isolate overflow-hidden">
        <div aria-hidden className="absolute inset-0 -z-10 texture [--tx:70%] [--ty:40%]" />
        <div aria-hidden className="absolute -top-40 -right-60 -z-10 size-[46rem] max-w-none glow-bg" />
        <Cells
          cols={3}
          rows={2}
          className="top-0 right-0 -z-10 hidden md:block"
          outlineField={[0, 0, 3, 2]}
          cells={[
            { c: 2, r: 0, kind: "mint" },
            { c: 1, r: 1, kind: "grad" },
            { c: 0, r: 0, kind: "teal" },
          ]}
        />
        <CornerCluster className="-z-10" />
        <Container className="grid items-center gap-10 py-[calc(var(--m)*1.5)] md:grid-cols-[1.1fr_1fr] md:py-[calc(var(--m)*2)]">
          <div className="flex flex-col gap-6">
            <Eyebrow>{siteConfig.universityName}</Eyebrow>
            <h1 id="community-title" className="text-display">
              Membership and <Hl>rewards</Hl>
            </h1>
            <p className="max-w-xl text-body text-pretty text-text-2">
              The AWS Student Builder Group is the official student-led AWS chapter at{" "}
              {siteConfig.universityName}. The chapter organizes hands-on labs, certification preparation,
              technical events and community meetups that help members develop the skills required for a
              career in cloud computing.
            </p>
            <div>
              <ButtonLink
                href={links.whatsapp}
                iconLeft={<WhatsAppIcon className="size-5" />}
                icon="external"
              >
                Join on WhatsApp
              </ButtonLink>
            </div>
          </div>
          <div className="mx-auto w-full max-w-md md:max-w-none">
            <Image
              src={heroCommunity}
              alt="Illustration of an AWS merchandise kit: purple t-shirt, water bottle, tote bag, notebook, pen and sticker card"
              sizes="(min-width: 768px) 45vw, 90vw"
              className="h-auto w-full drop-shadow-[0_24px_48px_rgb(10_15_16/0.6)]"
              loading="eager"
              fetchPriority="high"
              placeholder="blur"
            />
          </div>
        </Container>
      </section>

      <Section tone="deep" texture glow="left" labelledBy="rewards-title">
        <SectionHeading
          id="rewards-title"
          eyebrow="AWS student rewards"
          title={
            <>
              AWS rewards worth up to <Hl>$579</Hl>
            </>
          }
          description="Create an AWS Builder account, verify your student status with a university email address or supporting documents, and claim your AWS student rewards. No credit card is required."
        />

        {giveaway.enabled && giveaway.text ? (
          <div
            role="status"
            className="mt-8 flex items-start gap-3 rounded-tag border-[1.5px] border-line-divider bg-surface-1 px-4 py-3"
          >
            <Info aria-hidden className="mt-0.5 size-5 flex-none text-mint" />
            <p className="text-body text-text-1">{giveaway.text}</p>
          </div>
        ) : null}

        <ul className="mt-[var(--m)] grid gap-4 md:grid-cols-3">
          {rewards.map((r) => (
            <li key={r.value}>
              <Card className="flex h-full flex-col gap-3 p-6 md:p-8">
                <p className="text-title text-text-1">{r.value}</p>
                <p className="text-body text-text-2">{r.label}</p>
              </Card>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="text-label text-text-3">Values as published by the AWS student rewards programme.</p>
          <ButtonLink href={links.builderCenter} icon="external">
            Claim your rewards
          </ButtonLink>
        </div>
      </Section>

      <Section labelledBy="connected-title">
        <div className="grid gap-8 md:grid-cols-[1fr_1fr] md:items-end">
          <SectionHeading
            id="connected-title"
            eyebrow="Stay connected"
            size="heading"
            title={
              <>
                Follow the <Hl>chapter</Hl>
              </>
            }
            description="Event announcements, study groups and giveaways are published on these channels first."
          />
          <SocialLinks links={links} withLabels className="md:justify-end" />
        </div>
      </Section>

      <Section tone="deep" labelledBy="questions-title">
        <div className="grid gap-10 md:grid-cols-[1fr_1.6fr]">
          <SectionHeading
            id="questions-title"
            eyebrow="Rewards · FAQ"
            size="heading"
            title={
              <>
                Frequently asked <Hl>questions</Hl>
              </>
            }
          />
          <Accordion items={questions} numbered />
        </div>
      </Section>
    </>
  );
}
