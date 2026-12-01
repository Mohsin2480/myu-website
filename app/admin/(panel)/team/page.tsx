import type { Metadata } from "next";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { TeamList } from "@/components/admin/TeamList";
import { ButtonLink } from "@/components/ui/Button";
import { requireAdmin } from "@/lib/auth";
import { listTeam, readSettings } from "@/lib/db";

export const metadata: Metadata = { title: "Team" };

// Session-gated, always-fresh data: navigations may block (no instant-navigation validation).
export const instant = false;

export default async function AdminTeamPage() {
  await requireAdmin();
  const [team, settings] = await Promise.all([listTeam(), readSettings()]);
  const known = new Set(settings.teamGroups.map((g) => g.id));
  const groups = settings.teamGroups.map((g) => ({ ...g, members: team.filter((m) => m.group === g.id) }));
  const orphans = team.filter((m) => !known.has(m.group));
  if (orphans.length)
    groups.push({ id: "__unassigned", name: "No group (edit to assign)", members: orphans });

  return (
    <>
      <AdminHeader
        eyebrow="Content"
        title="Team"
        description="Add, edit, hide and reorder team members. Rename or reorder the groups in Settings."
        actions={
          <>
            <ButtonLink href="/admin/settings#team-groups" variant="secondary" size="sm">
              Edit groups
            </ButtonLink>
            <ButtonLink href="/admin/team/new" icon="arrow">
              Add member
            </ButtonLink>
          </>
        }
      />
      <TeamList groups={groups} />
    </>
  );
}
