import type { Metadata } from "next";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { GalleryManager } from "@/components/admin/GalleryManager";
import { requireAdmin } from "@/lib/auth";
import { getUploadMode } from "@/lib/blob";
import { listEvents, listGallery, readSettings } from "@/lib/db";

export const metadata: Metadata = { title: "Gallery" };

// Session-gated, always-fresh data: navigations may block (no instant-navigation validation).
export const instant = false;

export default async function AdminGalleryPage() {
  await requireAdmin();
  const [items, settings, events] = await Promise.all([listGallery(), readSettings(), listEvents()]);
  return (
    <>
      <AdminHeader
        eyebrow="Content"
        title="Gallery"
        description="Upload photos in bulk, add captions, sort them into albums, reorder, hide or delete."
      />
      <GalleryManager
        items={items}
        albums={settings.albums}
        events={[...events].reverse().map((e) => ({ id: e.id, title: e.title }))}
        uploadMode={getUploadMode()}
      />
    </>
  );
}
