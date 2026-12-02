import type { Metadata } from "next";
import { Users } from "lucide-react";
import { getSettings, getVisibleTeam } from "@/lib/data";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { Hl, SectionHeading } from "@/components/ui/SectionHeading";
import { TeamCard } from "@/components/ui/TeamCard";

const description =
  "Meet the faculty advisors, chapter leads, core team and volunteers behind AWS Student Builder Group MYU.";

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
              The <Hl>builders</Hl> behind MYU
            </>
          }
          description="Students and mentors who run the labs, plan the events and keep the community going."
        />
      </Section>

      <Section className="pt-0!">
        {withMembers.length === 0 ? (
          <Card className="flex flex-col items-start gap-4 p-8">
            <Users aria-hidden className="size-8 text-mint" />
            <h2 className="text-subheading">Team announcement coming soon</h2>
            <p className="max-w-prose text-body text-text-2">
              We&apos;re putting the team together. Want to help run the chapter? Say hi in the WhatsApp
              group.
            </p>
            <ButtonLink href={links.whatsapp} icon="external">
              Join WhatsApp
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
                      <TeamCard member={m} />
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
