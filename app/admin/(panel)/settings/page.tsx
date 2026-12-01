import type { Metadata } from "next";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { SettingsForm } from "@/components/admin/SettingsForm";
import { requireAdmin } from "@/lib/auth";
import { listGallery, listTeam, readSettings } from "@/lib/db";

export const metadata: Metadata = { title: "Settings" };

// Session-gated, always-fresh data: navigations may block (no instant-navigation validation).
export const instant = false;

export default async function AdminSettingsPage() {
  await requireAdmin();
  const [settings, team, gallery] = await Promise.all([readSettings(), listTeam(), listGallery()]);
  const memberCounts: Record<string, number> = {};
  for (const m of team) memberCounts[m.group] = (memberCounts[m.group] ?? 0) + 1;
  const albumCounts: Record<string, number> = {};
  for (const g of gallery) albumCounts[g.album] = (albumCounts[g.album] ?? 0) + 1;

  return (
    <>
      <AdminHeader
        eyebrow="Site"
        title="Settings & announcements"
        description="These override the defaults in lib/siteConfig.ts. Saving updates the live site immediately."
      />
      <SettingsForm settings={settings} memberCounts={memberCounts} albumCounts={albumCounts} />
    </>
  );
}
