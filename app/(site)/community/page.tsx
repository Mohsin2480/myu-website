import type { Metadata } from "next";
import { TriangleAlert } from "lucide-react";
import heroCommunity from "@/public/brand/hero-community.webp";
import { getSettings } from "@/lib/data";
import { PageHero } from "@/components/sections/PageHero";
import { RewardsLine } from "@/components/sections/RewardsLine";
import { SocialList } from "@/components/layout/SocialLinks";
import { Accordion } from "@/components/ui/Accordion";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/icons";
import { Section } from "@/components/ui/Section";
import { RouteBadge, SectionHeading } from "@/components/ui/SectionHeading";
import { Sticker } from "@/components/ui/Sticker";

const description =
  "AWS Student Builder Group is the official student-led AWS chapter on campus. Claim up to $579 of AWS student rewards and join the MYU builder community.";

export const metadata: Metadata = {
  title: "Community",
  description,
  alternates: { canonical: "/community" },
  openGraph: { url: "/community", title: "Community – AWS Student Builder Group MYU", description },
};

const questions = [
  {
    q: "Who can claim the student rewards?",
    a: "Any currently enrolled student at an accredited university or college. AWS verifies enrollment through SheerID.",
  },
  {
    q: "Do I need a credit card?",
    a: "No. Verification only needs your university email address or proof of enrollment through SheerID.",
  },
  {
    q: "How long does SheerID verification take?",
    a: "Usually instant with a university email address. If a document review is needed, it normally finishes within 24 to 48 hours.",
  },
  {
    q: "Which exams does the voucher cover?",
    a: "Either AWS Certified Cloud Practitioner (CLF-C02) or AWS Certified AI Practitioner (AIF-C01).",
  },
  {
    q: "What if I get stuck during verification?",
    a: "Ask in the WhatsApp group. Chapter leads and other members walk people through it.",
  },
];

export default async function CommunityPage() {
  const { links, giveaway } = await getSettings();

  return (
    <>
      <PageHero
        id="community-title"
        station="Community"
        title="Unlock rewards"
        lead="AWS Student Builder Group is the official student-led AWS chapter on campus. We run hands-on labs, certification preparation, events, and community meetups so members build together and grow into cloud careers."
        aside={
          <Sticker
            src={heroCommunity}
            alt="Sticker of an AWS swag kit: purple t-shirt, water bottle, tote bag, notebook, pen and sticker card"
            tilt={4}
            sizes="(min-width: 1024px) 38vw, 80vw"
            priority
            entrance
            drift
            className="mx-auto w-full max-w-[26rem] lg:max-w-none"
          />
        }
      >
        <div className="flex flex-wrap items-center gap-4">
          <ButtonLink href={links.whatsapp} iconLeft={<WhatsAppIcon className="size-5" />} icon="external">
            Join Community
          </ButtonLink>
          <RouteBadge>MYU</RouteBadge>
        </div>
      </PageHero>

      <Section tone="concrete" labelledBy="rewards-title" className="[--stop-bg:var(--color-concrete)]">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="rewards-title"
            title="Claim up to $579 of AWS rewards"
            description="Create your AWS Builder account, verify with your student email or documents, and claim AWS student rewards. No credit card."
          />
          <div className="flex-none">
            <ButtonLink href={links.builderCenter} icon="external">
              Claim Rewards
            </ButtonLink>
          </div>
        </div>

        {giveaway.enabled && giveaway.text ? (
          <div role="status" className="mt-10 flex items-start gap-4 rounded-md bg-amber px-5 py-4 text-navy">
            <TriangleAlert aria-hidden className="mt-0.5 size-6 flex-none" strokeWidth={2.25} />
            <p className="text-body font-semibold">{giveaway.text}</p>
          </div>
        ) : null}

        <RewardsLine className="mt-16" />
        <p className="mt-10 text-small text-ink-3">Values from the AWS student rewards program.</p>
      </Section>

      <Section labelledBy="connected-title">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <SectionHeading
            id="connected-title"
            title="Stay connected"
            description="Event dates, study groups and giveaways are posted here first."
          />
          <SocialList links={links} />
        </div>
      </Section>

      <Section tone="concrete" labelledBy="questions-title">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <SectionHeading id="questions-title" title="Questions about rewards" />
          <Accordion items={questions} numbered />
        </div>
      </Section>
    </>
  );
}
