"use client";

import { Mail, MailOpen, Reply } from "lucide-react";
import { useState } from "react";
import { deleteMessageAction, setMessageReadAction } from "@/app/admin/_actions/messages";
import type { ContactMessage } from "@/lib/validators";
import { cn, formatDate } from "@/lib/format";
import { Badge } from "@/components/ui/Badge";
import { Button, buttonClasses } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FilterTabs } from "@/components/ui/FilterTabs";
import { ConfirmButton } from "./ConfirmButton";
import { useAction } from "./useAction";

function time(iso: string) {
  return new Intl.DateTimeFormat("en-GB", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Karachi",
  })
    .format(new Date(iso))
    .toUpperCase();
}

export function MessagesList({ messages }: { messages: ContactMessage[] }) {
  const { pending, run } = useAction();
  const [filter, setFilter] = useState("all");
  const [open, setOpen] = useState<string | null>(null);
  const shown = filter === "unread" ? messages.filter((m) => !m.isRead) : messages;

  return (
    <div className="flex flex-col gap-6">
      <FilterTabs
        label="Filter messages"
        value={filter}
        onChange={setFilter}
        options={[
          { value: "all", label: "All", count: messages.length },
          { value: "unread", label: "Unread", count: messages.filter((m) => !m.isRead).length },
        ]}
      />
      {shown.length === 0 ? (
        <Card className="p-8 text-body text-text-2">
          {messages.length ? "No unread messages." : "No messages yet. Contact form submissions appear here."}
        </Card>
      ) : (
        <ul className="flex flex-col gap-3">
          {shown.map((m) => {
            const expanded = open === m.id;
            return (
              <li key={m.id}>
                <Card className={cn("overflow-hidden", !m.isRead && "border-mint/50")}>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={`msg-${m.id}`}
                    onClick={() => {
                      setOpen(expanded ? null : m.id);
                      if (!m.isRead && !expanded)
                        run(() => setMessageReadAction(m.id, true), { quiet: true });
                    }}
                    className="flex w-full flex-col gap-1 p-4 text-left hover:bg-surface-2 md:flex-row md:items-center md:gap-4 md:p-5"
                  >
                    <span className="flex min-w-0 flex-1 items-center gap-3">
                      {!m.isRead ? <Badge variant="tag">New</Badge> : null}
                      <span className="truncate text-body font-semibold">{m.subject}</span>
                    </span>
                    <span className="text-label text-text-2">{m.name}</span>
                    <span className="t-data text-label text-text-3">
                      {formatDate(m.createdAt)} · {time(m.createdAt)}
                    </span>
                  </button>
                  {expanded ? (
                    <div
                      id={`msg-${m.id}`}
                      className="flex flex-col gap-4 border-t-[1.5px] border-line-cell p-4 md:p-5"
                    >
                      <p className="t-data text-label break-all text-text-2">{m.email}</p>
                      <p className="text-body whitespace-pre-wrap text-text-1">{m.message}</p>
                      <div className="flex flex-wrap gap-2">
                        <a
                          href={`mailto:${m.email}?subject=${encodeURIComponent(`Re: ${m.subject}`)}`}
                          className={buttonClasses("primary", "sm")}
                        >
                          <Reply aria-hidden className="size-4" /> Reply by email
                        </a>
                        <Button
                          variant="secondary"
                          size="sm"
                          disabled={pending}
                          iconLeft={m.isRead ? <Mail className="size-4" /> : <MailOpen className="size-4" />}
                          onClick={() => run(() => setMessageReadAction(m.id, !m.isRead))}
                        >
                          {m.isRead ? "Mark unread" : "Mark read"}
                        </Button>
                        <ConfirmButton
                          title="Delete this message?"
                          body={`The message from ${m.name} will be deleted permanently.`}
                          pending={pending}
                          onConfirm={() => run(() => deleteMessageAction(m.id))}
                        />
                      </div>
                    </div>
                  ) : null}
                </Card>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
