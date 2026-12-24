import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { TeamForm } from "@/components/admin/TeamForm";
import { requireAdmin } from "@/lib/auth";
import { getUploadMode } from "@/lib/blob";
import { getSiteUrl } from "@/lib/siteConfig";
import { getTeamMember, readSettings } from "@/lib/db";

export const metadata: Metadata = { title: "Edit team member" };

// Session-gated, always-fresh data: navigations may block (no instant-navigation validation).
export const instant = false;

export default async function EditTeamMemberPage({ params }: PageProps<"/admin/team/[id]">) {
  await requireAdmin();
  const { id } = await params;
  const [member, settings] = await Promise.all([getTeamMember(id), readSettings()]);
  if (!member) notFound();
  return (
    <>
      <AdminHeader eyebrow="Team" title={`Edit: ${member.name}`} />
      <TeamForm
        member={member}
        groups={settings.teamGroups}
        uploadMode={getUploadMode()}
        nextOrder={member.order}
        siteUrl={getSiteUrl()}
      />
    </>
  );
}
