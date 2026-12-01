import type { Metadata } from "next";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { EventForm } from "@/components/admin/EventForm";
import { requireAdmin } from "@/lib/auth";
import { getUploadMode } from "@/lib/blob";
import { listEvents } from "@/lib/db";

export const metadata: Metadata = { title: "New event" };

// Session-gated, always-fresh data: navigations may block (no instant-navigation validation).
export const instant = false;

export default async function NewEventPage() {
  await requireAdmin();
  const categories = [...new Set((await listEvents()).map((e) => e.category))];
  return (
    <>
      <AdminHeader
        eyebrow="Events"
        title="New event"
        description="Save as a draft first if you're not ready to publish."
      />
      <EventForm uploadMode={getUploadMode()} categories={categories} />
    </>
  );
}
