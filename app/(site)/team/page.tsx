import type { Metadata } from "next";
import { Users } from "lucide-react";
import { getSettings, getVisibleTeam } from "@/lib/data";
import { buildIdCards, groupIntoRods } from "@/lib/teamCards";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { Hl, SectionHeading } from "@/components/ui/SectionHeading";
import { IdCard, IdCardRack } from "@/components/ui/IdCard";
import { LanyardDefs } from "@/components/ui/Lanyard";

const description =
  "The faculty advisors, chapter leads, core team members and volunteers of the AWS Student Builder Group MYU.";

export const metadata: Metadata = {
  title: "Team",
  description,
  alternates: { canonical: "/team" },
  openGraph: { url: "/team", title: "Team – AWS Student Builder Group MYU", description },
};

export default async function TeamPage() {
  const [groups, { links }] = await Promise.all([getVisibleTeam(), getSettings()]);
  // One flat, ordered list of cards (leader first, then Core Team, then the other groups).
  const cards = buildIdCards(groups);
  const rods = groupIntoRods(cards);

  return (
    <>
      <Section texture glow="right" labelledBy="team-title" className="pb-[var(--m)]!">
        <SectionHeading
          id="team-title"
          as="h1"
          size="display"
          eyebrow="Team"
          title={
            <>
              Our <Hl>team</Hl>
            </>
          }
          description="The faculty advisors, chapter leads and student volunteers who organize the chapter's labs and events."
        />
      </Section>

      <Section className="idc-scope pt-0!">
        {cards.length === 0 ? (
          <Card className="flex flex-col items-start gap-4 p-8">
            <Users aria-hidden className="size-8 text-mint" />
            <h2 className="text-subheading">The team will be announced soon</h2>
            <p className="max-w-prose text-body text-text-2">
              The chapter team is currently being formed. Students who would like to help run the chapter are
              welcome to get in touch through the WhatsApp group.
            </p>
            <ButtonLink href={links.whatsapp} icon="external">
              Join on WhatsApp
            </ButtonLink>
          </Card>
        ) : (
          <div className="flex flex-col gap-[calc(var(--m)*1.5)]">
            <LanyardDefs />
            {rods.map((rod) => (
              <section key={rod.id} aria-labelledby={`rod-${rod.id}`}>
                <h2
                  id={`rod-${rod.id}`}
                  className="mb-12 flex items-center gap-3 border-b-[1.5px] border-line-divider pb-3 t-label text-text-2"
                >
                  {rod.title}
                  <span className="t-data text-text-3">{String(rod.cards.length).padStart(2, "0")}</span>
                </h2>
                <IdCardRack>
                  {rod.cards.map((card) => (
                    <IdCard key={card.key} card={card} index={cards.indexOf(card)} />
                  ))}
                </IdCardRack>
              </section>
            ))}
          </div>
        )}
      </Section>
    </>
  );
}
