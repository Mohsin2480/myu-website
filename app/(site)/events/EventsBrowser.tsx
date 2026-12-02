"use client";

import { CalendarX2, Search } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { syncUrlParams } from "@/lib/urlParams";
import type { EventRecord } from "@/lib/validators";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EventCard } from "@/components/ui/EventCard";
import { FilterTabs } from "@/components/ui/FilterTabs";
import { Input, Select } from "@/components/ui/form";
import { MeetupIcon, WhatsAppIcon } from "@/components/ui/icons";

type Props = { upcoming: EventRecord[]; past: EventRecord[]; whatsapp: string; meetup: string };
type Filters = { view: "upcoming" | "past"; q: string; category: string };
const DEFAULTS: Filters = { view: "upcoming", q: "", category: "all" };

/** Reads the initial filters from the URL (?view=past&category=Workshop&q=…). */
export function EventsBrowserFromUrl(props: Props) {
  const sp = useSearchParams();
  return (
    <EventsBrowser
      {...props}
      initial={{
        view: sp.get("view") === "past" ? "past" : "upcoming",
        q: sp.get("q") ?? "",
        category: sp.get("category") ?? "all",
      }}
    />
  );
}

export function EventsBrowser({
  upcoming,
  past,
  whatsapp,
  meetup,
  initial = DEFAULTS,
}: Props & { initial?: Filters }) {
  const [tab, setTabState] = useState<"upcoming" | "past">(initial.view);
  const [query, setQueryState] = useState(initial.q);
  const [category, setCategoryState] = useState(initial.category);
  const setTab = (v: "upcoming" | "past") => (setTabState(v), syncUrlParams({ view: v }, DEFAULTS));
  const setQuery = (v: string) => (setQueryState(v), syncUrlParams({ q: v }, DEFAULTS));
  const setCategory = (v: string) => (setCategoryState(v), syncUrlParams({ category: v }, DEFAULTS));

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
                placeholder="Search events…"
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
                ? "No upcoming events right now"
                : "No past events yet"}
          </h2>
          <p className="max-w-prose text-body text-text-2">
            {filtering
              ? "Try another keyword or category."
              : "New sessions are announced in our WhatsApp community and on Meetup first. Join to hear about the next one."}
          </p>
          {!filtering ? (
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={whatsapp} iconLeft={<WhatsAppIcon className="size-5" />}>
                WhatsApp Community
              </ButtonLink>
              <ButtonLink href={meetup} variant="secondary" iconLeft={<MeetupIcon className="size-5" />}>
                Meetup
              </ButtonLink>
            </div>
          ) : null}
        </Card>
      )}
    </div>
  );
}
