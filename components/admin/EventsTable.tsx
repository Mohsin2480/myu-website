"use client";

import Link from "next/link";
import { Eye, EyeOff, Pencil } from "lucide-react";
import { useState } from "react";
import { deleteEventAction, setEventPublishedAction } from "@/app/admin/_actions/events";
import type { EventRecord } from "@/lib/validators";
import { formatDate } from "@/lib/format";
import { Badge } from "@/components/ui/Badge";
import { Button, buttonClasses } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FilterTabs } from "@/components/ui/FilterTabs";
import { Input } from "@/components/ui/form";
import { ConfirmButton } from "./ConfirmButton";
import { useAction } from "./useAction";

export function EventsTable({ events, pastIds }: { events: EventRecord[]; pastIds: string[] }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const { pending, run } = useAction();

  const shown = events.filter((e) => {
    if (status === "published" && !e.isPublished) return false;
    if (status === "draft" && e.isPublished) return false;
    const q = query.trim().toLowerCase();
    return !q || `${e.title} ${e.category} ${e.venue}`.toLowerCase().includes(q);
  });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <FilterTabs
          label="Filter by status"
          value={status}
          onChange={setStatus}
          options={[
            { value: "all", label: "All", count: events.length },
            { value: "published", label: "Published", count: events.filter((e) => e.isPublished).length },
            { value: "draft", label: "Drafts", count: events.filter((e) => !e.isPublished).length },
          ]}
        />
        <Input
          label="Search events"
          srLabel
          type="search"
          placeholder="Search events…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="md:w-72"
        />
      </div>

      {shown.length === 0 ? (
        <Card className="p-8 text-body text-ink-2">
          {events.length === 0 ? "No events yet. Create your first one." : "No events match."}
        </Card>
      ) : (
        <ul className="flex flex-col gap-3">
          {shown.map((e) => {
            const past = pastIds.includes(e.id);
            return (
              <li key={e.id}>
                <Card className="flex flex-col gap-4 p-4 md:flex-row md:items-center md:justify-between md:p-5">
                  <div className="flex min-w-0 flex-col gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      {e.isPublished ? <Badge variant="tag">Published</Badge> : <Badge>Draft</Badge>}
                      {e.isFeatured ? <Badge>Featured</Badge> : null}
                      {past ? <Badge>Past</Badge> : null}
                      <Badge>{e.category}</Badge>
                    </div>
                    <Link href={`/admin/events/${e.id}`} className="truncate text-subheading hover:underline">
                      {e.title}
                    </Link>
                    <span className="t-data text-label text-ink-3">
                      {formatDate(e.startDateTime)}
                      <span className="ml-3 text-ink-3">/events/{e.slug}</span>
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Link href={`/admin/events/${e.id}`} className={buttonClasses("secondary", "sm")}>
                      <Pencil aria-hidden className="size-4" /> Edit
                      <span className="sr-only"> {e.title}</span>
                    </Link>
                    <Button
                      variant="secondary"
                      size="sm"
                      disabled={pending}
                      iconLeft={e.isPublished ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                      onClick={() => run(() => setEventPublishedAction(e.id, !e.isPublished))}
                    >
                      {e.isPublished ? "Unpublish" : "Publish"}
                    </Button>
                    <ConfirmButton
                      title="Delete this event?"
                      body={
                        <>
                          <strong className="text-ink">{e.title}</strong> and its uploaded photos will be
                          removed permanently.
                        </>
                      }
                      pending={pending}
                      onConfirm={() => run(() => deleteEventAction(e.id))}
                    />
                  </div>
                </Card>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
