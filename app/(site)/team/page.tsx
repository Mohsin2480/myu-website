import type { Metadata } from "next";
import { getSettings, getVisibleTeam } from "@/lib/data";
import { PageHero } from "@/components/sections/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { WhatsAppIcon } from "@/components/ui/icons";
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
      <PageHero
        id="team-title"
        station="Team"
        title="The people behind the chapter"
        lead="Students and mentors who run the labs, plan the events and keep the community going."
      />
      <Container className="pb-[var(--section)]">
        <div className="pl-[var(--rail)]">
          {withMembers.length === 0 ? (
            <div className="flex flex-col items-start gap-5 border-t border-rule py-14">
              <h2 className="text-heading">The team is being announced</h2>
              <p className="max-w-prose text-lead text-ink-2">
                Want to help run the chapter? Say hi in the WhatsApp community.
              </p>
              <ButtonLink href={links.whatsapp} iconLeft={<WhatsAppIcon className="size-5" />}>
                Join WhatsApp
              </ButtonLink>
            </div>
          ) : (
            <div className="flex flex-col gap-20">
              {withMembers.map((group) => (
                <section key={group.id} aria-labelledby={`group-${group.id}`}>
                  <div className="mb-8 flex items-baseline justify-between gap-4 border-t-4 border-ink pt-4">
                    <h2 id={`group-${group.id}`} className="text-heading">
                      {group.name}
                    </h2>
                    <span className="t-data text-small font-bold text-ink-3">
                      {group.members.length} {group.members.length === 1 ? "person" : "people"}
                    </span>
                  </div>
                  <ul className="grid grid-cols-2 gap-x-5 gap-y-12 sm:grid-cols-3 lg:grid-cols-4">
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
        </div>
      </Container>
    </>
  );
}
