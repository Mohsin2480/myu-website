import type { Metadata } from "next";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { EventsTable } from "@/components/admin/EventsTable";
import { ButtonLink } from "@/components/ui/Button";
import { requireAdmin } from "@/lib/auth";
import { isPastEvent, listEvents } from "@/lib/db";

export const metadata: Metadata = { title: "Events" };

// Session-gated, always-fresh data: navigations may block (no instant-navigation validation).
export const instant = false;

export default async function AdminEventsPage() {
  await requireAdmin();
  const events = await listEvents();
  return (
    <>
      <AdminHeader
        eyebrow="Content"
        title="Events"
        description="Drafts are never shown publicly. Published events move from Upcoming to Past automatically after they end."
        actions={
          <ButtonLink href="/admin/events/new" icon="arrow">
            New event
          </ButtonLink>
        }
      />
      <EventsTable
        events={[...events].reverse()}
        pastIds={events.filter((e) => isPastEvent(e)).map((e) => e.id)}
      />
    </>
  );
}
