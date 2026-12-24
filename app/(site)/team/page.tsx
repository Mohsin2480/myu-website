import type { Metadata } from "next";
import { Users } from "lucide-react";
import { getSettings, getVisibleTeam } from "@/lib/data";
import { teamProfilePath } from "@/lib/format";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { Hl, SectionHeading } from "@/components/ui/SectionHeading";
import { TeamCard } from "@/components/ui/TeamCard";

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
  const withMembers = groups.filter((g) => g.members.length > 0);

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

      <Section className="pt-0!">
        {withMembers.length === 0 ? (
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
          <div className="flex flex-col gap-[calc(var(--m)*1.25)]">
            {withMembers.map((group) => (
              <section key={group.id} aria-labelledby={`group-${group.id}`}>
                <h2
                  id={`group-${group.id}`}
                  className="mb-6 flex items-center gap-3 border-b-[1.5px] border-line-divider pb-3 t-label text-text-2"
                >
                  {group.name}
                  <span className="t-data text-text-3">{String(group.members.length).padStart(2, "0")}</span>
                </h2>
                <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                  {group.members.map((m) => (
                    <li key={m.id}>
                      <TeamCard member={m} href={teamProfilePath(group.name, m.slug)} />
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )}
      </Section>
    </>
  );
}
