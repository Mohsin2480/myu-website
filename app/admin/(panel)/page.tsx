import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarDays, Images, Inbox, Users } from "lucide-react";
import { AdminHeader, Notice } from "@/components/admin/AdminHeader";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { requireAdmin } from "@/lib/auth";
import { getUploadMode } from "@/lib/blob";
import * as db from "@/lib/db";
import { formatDate } from "@/lib/format";
import { isDatabaseConfigured } from "@/lib/store";

export const metadata: Metadata = { title: "Dashboard" };

// Session-gated, always-fresh data: navigations may block (no instant-navigation validation).
export const instant = false;

export default async function DashboardPage() {
  await requireAdmin();
  const [events, team, gallery, messages] = await Promise.all([
    db.listEvents(),
    db.listTeam(),
    db.listGallery(),
    db.listMessages(),
  ]);
  const unread = messages.filter((m) => !m.isRead).length;
  const upcoming = events.filter((e) => e.isPublished && !db.isPastEvent(e));
  const drafts = events.filter((e) => !e.isPublished).length;
  const samples = team.filter((m) => m.isSample).length;

  const stats = [
    {
      label: "Events",
      value: events.length,
      sub: `${upcoming.length} upcoming · ${drafts} drafts`,
      href: "/admin/events",
      Icon: CalendarDays,
    },
    {
      label: "Team members",
      value: team.length,
      sub: samples ? `${samples} sample cards to replace` : "All real profiles",
      href: "/admin/team",
      Icon: Users,
    },
    {
      label: "Gallery photos",
      value: gallery.length,
      sub: `${gallery.filter((g) => !g.isVisible).length} hidden`,
      href: "/admin/gallery",
      Icon: Images,
    },
    {
      label: "Unread messages",
      value: unread,
      sub: `${messages.length} total`,
      href: "/admin/messages",
      Icon: Inbox,
    },
  ];

  return (
    <>
      <AdminHeader
        eyebrow="Admin"
        title="Dashboard"
        description="Manage events, team, gallery and site settings. Changes go live as soon as you save."
        actions={
          <ButtonLink href="/admin/events/new" icon="arrow">
            New event
          </ButtonLink>
        }
      />

      <div className="mb-8 flex flex-col gap-3">
        {!isDatabaseConfigured() ? (
          <Notice>
            <strong>Database not connected.</strong> Changes are saved to a local file in development only. On
            Vercel, add the Upstash Redis integration (see docs/OWNER_GUIDE.md).
          </Notice>
        ) : null}
        {getUploadMode() !== "blob" ? (
          <Notice>
            <strong>Vercel Blob not connected.</strong>{" "}
            {getUploadMode() === "local"
              ? "Uploads are saved to public/uploads for local testing."
              : "Image uploads are disabled until Blob storage is connected in Vercel."}
          </Notice>
        ) : null}
      </div>

      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ label, value, sub, href, Icon }) => (
          <li key={label}>
            <Card interactive className="h-full p-5">
              <Link href={href} className="flex h-full flex-col gap-3 after:absolute after:inset-0">
                <span className="flex items-center justify-between">
                  <span className="t-label text-text-2">{label}</span>
                  <Icon aria-hidden className="size-5 text-mint" />
                </span>
                <span className="text-title text-text-1">{value}</span>
                <span className="text-label text-text-3">{sub}</span>
              </Link>
            </Card>
          </li>
        ))}
      </ul>

      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        <Card className="p-6">
          <h2 className="mb-4 t-label text-text-3">Next events</h2>
          {upcoming.length ? (
            <ul className="flex flex-col divide-y-[1.5px] divide-line-cell">
              {upcoming.slice(0, 4).map((e) => (
                <li key={e.id} className="flex items-center justify-between gap-4 py-3">
                  <div className="min-w-0">
                    <Link
                      href={`/admin/events/${e.id}`}
                      className="block truncate font-semibold hover:underline"
                    >
                      {e.title}
                    </Link>
                    <span className="t-data text-label text-text-3">{formatDate(e.startDateTime)}</span>
                  </div>
                  <ArrowRight aria-hidden className="size-4 flex-none text-text-3" />
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-body text-text-2">No upcoming published events.</p>
          )}
        </Card>
        <Card className="p-6">
          <h2 className="mb-4 t-label text-text-3">Latest messages</h2>
          {messages.length ? (
            <ul className="flex flex-col divide-y-[1.5px] divide-line-cell">
              {messages.slice(0, 4).map((m) => (
                <li key={m.id} className="flex items-center gap-3 py-3">
                  {!m.isRead ? (
                    <span aria-label="Unread" className="size-2 flex-none rounded-bar bg-mint" />
                  ) : null}
                  <div className="min-w-0">
                    <p className="truncate font-semibold">{m.subject}</p>
                    <p className="truncate text-label text-text-3">
                      {m.name} · {formatDate(m.createdAt)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-body text-text-2">No messages yet.</p>
          )}
          <div className="mt-4">
            <ButtonLink href="/admin/messages" variant="ghost" size="sm" icon="arrow">
              Open inbox
            </ButtonLink>
          </div>
        </Card>
      </div>
    </>
  );
}
