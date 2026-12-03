"use client";

import { CalendarX2, Search } from "lucide-react";
import { useMemo, useState } from "react";
import type { EventRecord } from "@/lib/validators";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EventCard } from "@/components/ui/EventCard";
import { FilterTabs } from "@/components/ui/FilterTabs";
import { Input, Select } from "@/components/ui/form";
import { MeetupIcon, WhatsAppIcon } from "@/components/ui/icons";

export function EventsBrowser({
  upcoming,
  past,
  whatsapp,
  meetup,
}: {
  upcoming: EventRecord[];
  past: EventRecord[];
  whatsapp: string;
  meetup: string;
}) {
  const [tab, setTab] = useState<"upcoming" | "past">("upcoming");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  const source = tab === "upcoming" ? upcoming : past;
  const categories = useMemo(
    () => [...new Set([...upcoming, ...past].map((e) => e.category))].sort(),
    [upcoming, past],
  );
  const shown = source.filter((e) => {
    if (category !== "all" && e.category !== category) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return [e.title, e.shortDescription, e.venue, e.category].some((f) => f.toLowerCase().includes(q));
  });
  const filtering = query.trim() !== "" || category !== "all";

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <FilterTabs
          label="Show events"
          value={tab}
          onChange={(v) => setTab(v as "upcoming" | "past")}
          options={[
            { value: "upcoming", label: "Upcoming", count: upcoming.length },
            { value: "past", label: "Past", count: past.length },
          ]}
        />
        {upcoming.length + past.length > 0 ? (
          <div className="grid gap-3 sm:grid-cols-[1fr_12rem] md:w-[30rem]">
            <div className="relative">
              <Input
                label="Search events"
                srLabel
                type="search"
                placeholder="Search events"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <Search
                aria-hidden
                className="pointer-events-none absolute top-3.5 right-4 size-5 text-text-3"
              />
            </div>
            <Select label="Category" srLabel value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="all">All categories</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </Select>
          </div>
        ) : null}
      </div>

      <p className="sr-only" aria-live="polite">
        {shown.length} {tab} {shown.length === 1 ? "event" : "events"} shown
      </p>

      {shown.length > 0 ? (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((e, i) => (
            <li key={e.id}>
              <EventCard
                event={e}
                past={tab === "past"}
                featured={tab === "upcoming" && i === 0 && !filtering}
              />
            </li>
          ))}
        </ul>
      ) : (
        <Card className="flex flex-col items-start gap-4 p-8">
          <CalendarX2 aria-hidden className="size-8 text-mint" />
          <h2 className="text-subheading">
            {filtering
              ? "No events match your search"
              : tab === "upcoming"
                ? "There are no upcoming events at present"
                : "No past events have been published yet"}
          </h2>
          <p className="max-w-prose text-body text-text-2">
            {filtering
              ? "Please try a different keyword or category."
              : "New sessions are announced first in our WhatsApp community and on Meetup. Please join either channel to be notified of the next event."}
          </p>
          {!filtering ? (
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={whatsapp} iconLeft={<WhatsAppIcon className="size-5" />}>
                Join on WhatsApp
              </ButtonLink>
              <ButtonLink href={meetup} variant="secondary" iconLeft={<MeetupIcon className="size-5" />}>
                Join on Meetup
              </ButtonLink>
            </div>
          ) : null}
        </Card>
      )}
    </div>
  );
}
