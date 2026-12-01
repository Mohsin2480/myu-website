import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { EventForm } from "@/components/admin/EventForm";
import { ButtonLink } from "@/components/ui/Button";
import { requireAdmin } from "@/lib/auth";
import { getUploadMode } from "@/lib/blob";
import { getEvent, listEvents } from "@/lib/db";

export const metadata: Metadata = { title: "Edit event" };

// Session-gated, always-fresh data: navigations may block (no instant-navigation validation).
export const instant = false;

export default async function EditEventPage({ params }: PageProps<"/admin/events/[id]">) {
  await requireAdmin();
  const { id } = await params;
  const [event, all] = await Promise.all([getEvent(id), listEvents()]);
  if (!event) notFound();
  return (
    <>
      <AdminHeader
        eyebrow="Events"
        title={`Edit: ${event.title}`}
        actions={
          event.isPublished ? (
            <ButtonLink href={`/events/${event.slug}`} variant="secondary" size="sm" icon="external" external>
              View live
            </ButtonLink>
          ) : null
        }
      />
      <EventForm
        event={event}
        uploadMode={getUploadMode()}
        categories={[...new Set(all.map((e) => e.category))]}
      />
    </>
  );
}
