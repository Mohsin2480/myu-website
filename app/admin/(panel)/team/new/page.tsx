import type { Metadata } from "next";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { TeamForm } from "@/components/admin/TeamForm";
import { requireAdmin } from "@/lib/auth";
import { getUploadMode } from "@/lib/blob";
import { getSiteUrl } from "@/lib/siteConfig";
import { listTeam, readSettings } from "@/lib/db";

export const metadata: Metadata = { title: "Add team member" };

// Session-gated, always-fresh data: navigations may block (no instant-navigation validation).
export const instant = false;

export default async function NewTeamMemberPage() {
  await requireAdmin();
  const [team, settings] = await Promise.all([listTeam(), readSettings()]);
  return (
    <>
      <AdminHeader eyebrow="Team" title="Add team member" />
      <TeamForm
        groups={settings.teamGroups}
        uploadMode={getUploadMode()}
        nextOrder={team.reduce((m, t) => Math.max(m, t.order), -1) + 1}
        siteUrl={getSiteUrl()}
      />
    </>
  );
}
