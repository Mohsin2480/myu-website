"use client";

import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { saveSettingsAction } from "@/app/admin/_actions/settings";
import type { SiteSettings } from "@/lib/validators";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Checkbox, FormStatus, Input, Textarea } from "@/components/ui/form";
import { useAction } from "./useAction";
import { useUnsavedChanges } from "./useUnsavedChanges";

function move<T>(list: T[], i: number, d: -1 | 1) {
  const j = i + d;
  if (j < 0 || j >= list.length) return list;
  const out = [...list];
  [out[i], out[j]] = [out[j]!, out[i]!];
  return out;
}

const iconBtn =
  "grid size-11 flex-none place-items-center rounded-tag border-[1.5px] border-line-cell text-text-1 hover:bg-surface-2 disabled:opacity-40";

function Section({
  id,
  title,
  description,
  children,
}: {
  id: string;
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <Card as="section" aria-labelledby={`${id}-h`} className="flex flex-col gap-5 p-5 md:p-6">
      <div id={id} className="flex scroll-mt-24 flex-col gap-1">
        <h2 id={`${id}-h`} className="text-subheading">
          {title}
        </h2>
        {description ? <p className="text-label text-text-3">{description}</p> : null}
      </div>
      {children}
    </Card>
  );
}

export function SettingsForm({
  settings,
  memberCounts,
  albumCounts,
}: {
  settings: SiteSettings;
  memberCounts: Record<string, number>;
  albumCounts: Record<string, number>;
}) {
  const [s, setS] = useState(settings);
  const [savedSnapshot, setSavedSnapshot] = useState(() => JSON.stringify(settings));
  useUnsavedChanges(JSON.stringify(s) !== savedSnapshot);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [newAlbum, setNewAlbum] = useState("");
  const { pending, run } = useAction();

  const patch = <K extends keyof SiteSettings>(k: K, v: Partial<SiteSettings[K]>) =>
    setS((p) => ({ ...p, [k]: Array.isArray(v) ? v : { ...(p[k] as object), ...v } }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const res = await run(() => saveSettingsAction(s), {
      onSuccess: () => setSavedSnapshot(JSON.stringify(s)),
    });
    setErrors(!res.ok && res.errors ? res.errors : {});
  }

  const linkFields: Array<{ key: keyof SiteSettings["links"]; label: string }> = [
    { key: "meetup", label: "Meetup" },
    { key: "whatsapp", label: "WhatsApp community" },
    { key: "linkedin", label: "LinkedIn" },
    { key: "instagram", label: "Instagram" },
    { key: "builderCenter", label: "AWS Builder Center invite" },
  ];

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-6">
      {Object.keys(errors).length ? (
        <FormStatus tone="error">Please fix the highlighted fields.</FormStatus>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-2">
        <Section
          id="announcement"
          title="Announcement banner"
          description="A mint strip at the top of every public page."
        >
          <Checkbox
            label="Show the banner"
            checked={s.announcement.enabled}
            onChange={(e) => patch("announcement", { enabled: e.target.checked })}
          />
          <Input
            label="Text"
            maxLength={200}
            placeholder="Registrations for Cloud 101 are open!"
            value={s.announcement.text}
            error={errors["announcement.text"]}
            onChange={(e) => patch("announcement", { text: e.target.value })}
          />
          <div className="grid gap-5 sm:grid-cols-2">
            <Input
              label="Link"
              optional
              type="url"
              value={s.announcement.linkUrl}
              error={errors["announcement.linkUrl"]}
              onChange={(e) => patch("announcement", { linkUrl: e.target.value })}
            />
            <Input
              label="Link text"
              optional
              maxLength={40}
              placeholder="Register now"
              value={s.announcement.linkLabel}
              onChange={(e) => patch("announcement", { linkLabel: e.target.value })}
            />
          </div>
        </Section>

        <Section
          id="giveaway"
          title="Giveaway notice"
          description="Shown in the rewards section of the Community page."
        >
          <Checkbox
            label="Show the notice"
            checked={s.giveaway.enabled}
            onChange={(e) => patch("giveaway", { enabled: e.target.checked })}
          />
          <Textarea
            label="Notice text"
            rows={3}
            maxLength={200}
            value={s.giveaway.text}
            error={errors["giveaway.text"]}
            onChange={(e) => patch("giveaway", { text: e.target.value })}
          />
        </Section>

        <Section
          id="contact"
          title="Contact details"
          description="Used in the footer, Contact page and calendar invites."
        >
          <Input
            label="Email"
            type="email"
            spellCheck={false}
            value={s.contact.email}
            error={errors["contact.email"]}
            onChange={(e) => patch("contact", { email: e.target.value })}
          />
          <Input
            label="Phone"
            type="tel"
            value={s.contact.phone}
            error={errors["contact.phone"]}
            onChange={(e) => patch("contact", { phone: e.target.value })}
          />
        </Section>

        <Section id="links" title="Links" description="Every button on the site reads these.">
          {linkFields.map(({ key, label }) => (
            <Input
              key={key}
              label={label}
              type="url"
              value={s.links[key]}
              error={errors[`links.${key}`]}
              onChange={(e) => patch("links", { [key]: e.target.value })}
            />
          ))}
        </Section>

        <Section
          id="team-groups"
          title="Team groups"
          description="Rename and reorder the groups on the Team page."
        >
          <ul className="flex flex-col gap-3">
            {s.teamGroups.map((g, i) => (
              <li key={g.id} className="flex items-end gap-2">
                <Input
                  label={`Group ${i + 1}`}
                  className="flex-1"
                  value={g.name}
                  maxLength={60}
                  error={errors[`teamGroups.${i}.name`]}
                  hint={`${memberCounts[g.id] ?? 0} member(s)`}
                  onChange={(e) =>
                    setS((p) => ({
                      ...p,
                      teamGroups: p.teamGroups.map((x, j) => (j === i ? { ...x, name: e.target.value } : x)),
                    }))
                  }
                />
                <div className="mb-7 flex gap-2">
                  <button
                    type="button"
                    className={iconBtn}
                    disabled={i === 0}
                    onClick={() => setS((p) => ({ ...p, teamGroups: move(p.teamGroups, i, -1) }))}
                  >
                    <ArrowUp aria-hidden className="size-4" />
                    <span className="sr-only">Move {g.name} up</span>
                  </button>
                  <button
                    type="button"
                    className={iconBtn}
                    disabled={i === s.teamGroups.length - 1}
                    onClick={() => setS((p) => ({ ...p, teamGroups: move(p.teamGroups, i, 1) }))}
                  >
                    <ArrowDown aria-hidden className="size-4" />
                    <span className="sr-only">Move {g.name} down</span>
                  </button>
                  <button
                    type="button"
                    className={iconBtn}
                    disabled={(memberCounts[g.id] ?? 0) > 0 || s.teamGroups.length === 1}
                    title={
                      (memberCounts[g.id] ?? 0) > 0 ? "Move its members to another group first" : undefined
                    }
                    onClick={() =>
                      setS((p) => ({ ...p, teamGroups: p.teamGroups.filter((_, j) => j !== i) }))
                    }
                  >
                    <Trash2 aria-hidden className="size-4" />
                    <span className="sr-only">Remove {g.name}</span>
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <div>
            <Button
              variant="secondary"
              size="sm"
              iconLeft={<Plus className="size-4" />}
              disabled={s.teamGroups.length >= 12}
              onClick={() =>
                setS((p) => ({
                  ...p,
                  teamGroups: [...p.teamGroups, { id: `g${Date.now().toString(36)}`, name: "New group" }],
                }))
              }
            >
              Add group
            </Button>
          </div>
        </Section>

        <Section id="albums" title="Gallery albums" description="Filters on the Gallery page, in this order.">
          <ul className="flex flex-col gap-2">
            {s.albums.map((a, i) => (
              <li
                key={a}
                className="flex items-center gap-2 rounded-tag border-[1.5px] border-line-cell px-3 py-1"
              >
                <span className="flex-1 text-body">{a}</span>
                <span className="t-data text-label text-text-3">{albumCounts[a] ?? 0}</span>
                <button
                  type="button"
                  className={iconBtn}
                  disabled={i === 0}
                  onClick={() => setS((p) => ({ ...p, albums: move(p.albums, i, -1) }))}
                >
                  <ArrowUp aria-hidden className="size-4" />
                  <span className="sr-only">Move {a} up</span>
                </button>
                <button
                  type="button"
                  className={iconBtn}
                  disabled={i === s.albums.length - 1}
                  onClick={() => setS((p) => ({ ...p, albums: move(p.albums, i, 1) }))}
                >
                  <ArrowDown aria-hidden className="size-4" />
                  <span className="sr-only">Move {a} down</span>
                </button>
                <button
                  type="button"
                  className={iconBtn}
                  disabled={s.albums.length === 1}
                  onClick={() => setS((p) => ({ ...p, albums: p.albums.filter((x) => x !== a) }))}
                >
                  <Trash2 aria-hidden className="size-4" />
                  <span className="sr-only">Remove {a}</span>
                </button>
              </li>
            ))}
          </ul>
          <div className="flex items-end gap-2">
            <Input
              label="New album"
              className="flex-1"
              maxLength={40}
              value={newAlbum}
              onChange={(e) => setNewAlbum(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") e.preventDefault();
              }}
            />
            <Button
              variant="secondary"
              iconLeft={<Plus className="size-4" />}
              disabled={!newAlbum.trim() || s.albums.includes(newAlbum.trim())}
              onClick={() => {
                setS((p) => ({ ...p, albums: [...p.albums, newAlbum.trim()] }));
                setNewAlbum("");
              }}
            >
              Add
            </Button>
          </div>
          <p className="text-label text-text-3">
            Photos in a removed album keep their album name and still show under it.
          </p>
        </Section>
      </div>

      <div className="sticky bottom-0 z-10 -mx-4 flex justify-end border-t-[1.5px] border-line-cell bg-bg/95 px-4 py-4 backdrop-blur md:-mx-8 md:px-8">
        <Button type="submit" disabled={pending}>
          {pending ? "Saving…" : "Save settings"}
        </Button>
      </div>
    </form>
  );
}
