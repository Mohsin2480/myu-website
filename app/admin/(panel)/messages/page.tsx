import type { Metadata } from "next";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { MessagesList } from "@/components/admin/MessagesList";
import { requireAdmin } from "@/lib/auth";
import { listMessages } from "@/lib/db";

export const metadata: Metadata = { title: "Inbox" };

// Session-gated, always-fresh data: navigations may block (no instant-navigation validation).
export const instant = false;

export default async function AdminMessagesPage() {
  await requireAdmin();
  const messages = await listMessages();
  return (
    <>
      <AdminHeader
        eyebrow="Inbox"
        title="Messages"
        description="Submissions from the Contact page. Opening a message marks it as read."
      />
      <MessagesList messages={messages} />
    </>
  );
}
