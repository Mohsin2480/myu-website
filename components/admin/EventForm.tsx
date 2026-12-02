"use client";

import { useRouter } from "next/navigation";
import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { saveEventAction } from "@/app/admin/_actions/events";
import type { UploadMode } from "@/lib/blob";
import { fromLocalInput, slugify, toLocalInput } from "@/lib/format";
import type { EventInput, EventRecord } from "@/lib/validators";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FilterTabs } from "@/components/ui/FilterTabs";
import { Checkbox, FormStatus, Input, Select, Textarea } from "@/components/ui/form";
import { Markdown } from "@/components/ui/Markdown";
import { ImageUploader } from "./ImageUploader";
import { Thumb } from "./Thumb";
import { useAction } from "./useAction";
import { useUnsavedChanges } from "./useUnsavedChanges";

type FormState = Omit<EventInput, "startDateTime" | "endDateTime"> & { start: string; end: string };

function toForm(e?: EventRecord): FormState {
  return {
    slug: e?.slug ?? "",
    title: e?.title ?? "",
    shortDescription: e?.shortDescription ?? "",
    description: e?.description ?? "",
    start: e ? toLocalInput(e.startDateTime) : "",
    end: e ? toLocalInput(e.endDateTime) : "",
    venue: e?.venue ?? "",
    mode: e?.mode ?? "in-person",
    category: e?.category ?? "Workshop",
    coverImageUrl: e?.coverImageUrl ?? "",
    coverImageBlur: e?.coverImageBlur ?? "",
    galleryImageUrls: e?.galleryImageUrls ?? [],
    speakers: e?.speakers ?? [],
    registrationUrl: e?.registrationUrl ?? "",
    isFeatured: e?.isFeatured ?? false,
    isPublished: e?.isPublished ?? false,
  };
}

function Fieldset({ legend, children }: { legend: string; children: React.ReactNode }) {
  return (
    <Card as="fieldset" className="flex flex-col gap-5 p-5 md:p-6">
      <legend className="sr-only">{legend}</legend>
      <h2 aria-hidden className="t-label text-text-3">
        {legend}
      </h2>
      {children}
    </Card>
  );
}

export function EventForm({
  event,
  uploadMode,
  categories,
}: {
  event?: EventRecord;
  uploadMode: UploadMode;
  categories: string[];
}) {
  const router = useRouter();
  const [initial] = useState<FormState>(() => toForm(event));
  const [f, setF] = useState<FormState>(initial);
  const [saved, setSaved] = useState(false);
  useUnsavedChanges(!saved && JSON.stringify(f) !== JSON.stringify(initial));
  const [slugTouched, setSlugTouched] = useState(Boolean(event));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [descTab, setDescTab] = useState("write");
  const [uploading, setUploading] = useState(false);
  const { pending, run } = useAction();

  const set = <K extends keyof FormState>(k: K, v: FormState[K]) => setF((p) => ({ ...p, [k]: v }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const { start, end, ...rest } = f;
    const payload = { ...rest, startDateTime: fromLocalInput(start), endDateTime: fromLocalInput(end) };
    const res = await run(() => saveEventAction(event?.id ?? null, payload), {
      onSuccess: () => {
        setSaved(true);
        router.push("/admin/events");
      },
    });
    setErrors(!res.ok && res.errors ? res.errors : {});
    if (!res.ok) window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const errorCount = Object.keys(errors).length;

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-6">
      {errorCount ? (
        <FormStatus tone="error">
          {errorCount === 1 ? "One field needs attention." : `${errorCount} fields need attention.`}
        </FormStatus>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <div className="flex flex-col gap-6">
          <Fieldset legend="Basics">
            <Input
              label="Title"
              value={f.title}
              maxLength={120}
              required
              error={errors.title}
              onChange={(e) => {
                const title = e.target.value;
                setF((p) => ({ ...p, title, slug: slugTouched ? p.slug : slugify(title) }));
              }}
            />
            <Input
              label="Slug"
              hint={<span className="t-data">/events/{f.slug || "your-event"}</span>}
              value={f.slug}
              maxLength={80}
              error={errors.slug}
              onChange={(e) => {
                setSlugTouched(true);
                set("slug", slugify(e.target.value));
              }}
            />
            <Textarea
              label="Short description"
              hint="Shown on event cards and in link previews (max 280 characters)."
              rows={3}
              maxLength={280}
              value={f.shortDescription}
              error={errors.shortDescription}
              onChange={(e) => set("shortDescription", e.target.value)}
            />
            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-label font-semibold text-text-1">Full description (markdown)</span>
                <FilterTabs
                  label="Description view"
                  value={descTab}
                  onChange={setDescTab}
                  options={[
                    { value: "write", label: "Write" },
                    { value: "preview", label: "Preview" },
                  ]}
                />
              </div>
              {descTab === "write" ? (
                <Textarea
                  label="Full description"
                  srLabel
                  rows={12}
                  hint="Use ## for headings, **bold**, - for lists and [text](https://link) for links."
                  value={f.description}
                  error={errors.description}
                  onChange={(e) => set("description", e.target.value)}
                />
              ) : (
                <div className="min-h-48 rounded-tag border-[1.5px] border-line-divider bg-bg p-4">
                  {f.description ? (
                    <Markdown>{f.description}</Markdown>
                  ) : (
                    <p className="text-text-3">Nothing to preview yet.</p>
                  )}
                </div>
              )}
            </div>
          </Fieldset>

          <Fieldset legend="When and where">
            <p className="text-label text-text-3">Times are Pakistan time (PKT).</p>
            <div className="grid gap-5 sm:grid-cols-2">
              <Input
                label="Starts"
                type="datetime-local"
                value={f.start}
                error={errors.startDateTime}
                onChange={(e) => {
                  const start = e.target.value;
                  setF((p) => ({ ...p, start, end: p.end && p.end > start ? p.end : start }));
                }}
              />
              <Input
                label="Ends"
                type="datetime-local"
                value={f.end}
                min={f.start || undefined}
                error={errors.endDateTime}
                onChange={(e) => set("end", e.target.value)}
              />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <Select
                label="Format"
                value={f.mode}
                onChange={(e) => set("mode", e.target.value as FormState["mode"])}
              >
                <option value="in-person">In person</option>
                <option value="online">Online</option>
                <option value="hybrid">Hybrid</option>
              </Select>
              <Input
                label="Venue"
                optional={f.mode === "online"}
                placeholder="e.g. Main Auditorium, MYU"
                value={f.venue}
                maxLength={160}
                error={errors.venue}
                onChange={(e) => set("venue", e.target.value)}
              />
            </div>
            <Input
              label="Registration link"
              optional
              type="url"
              placeholder="https://www.meetup.com/…"
              value={f.registrationUrl}
              error={errors.registrationUrl}
              onChange={(e) => set("registrationUrl", e.target.value)}
            />
          </Fieldset>

          <Fieldset legend="Speakers">
            {f.speakers.length === 0 ? (
              <p className="text-body text-text-2">No speakers added (optional).</p>
            ) : null}
            {f.speakers.map((s, i) => (
              <div key={i} className="grid items-end gap-3 sm:grid-cols-[1fr_1fr_auto]">
                <Input
                  label={`Speaker ${i + 1} name`}
                  value={s.name}
                  error={errors[`speakers.${i}.name`]}
                  onChange={(e) =>
                    set(
                      "speakers",
                      f.speakers.map((x, j) => (j === i ? { ...x, name: e.target.value } : x)),
                    )
                  }
                />
                <Input
                  label="Role"
                  optional
                  value={s.role}
                  placeholder="e.g. Solutions Architect, AWS"
                  onChange={(e) =>
                    set(
                      "speakers",
                      f.speakers.map((x, j) => (j === i ? { ...x, role: e.target.value } : x)),
                    )
                  }
                />
                <Button
                  variant="secondary"
                  size="sm"
                  className="mb-1"
                  iconLeft={<Trash2 className="size-4" />}
                  onClick={() =>
                    set(
                      "speakers",
                      f.speakers.filter((_, j) => j !== i),
                    )
                  }
                >
                  Remove<span className="sr-only"> speaker {i + 1}</span>
                </Button>
              </div>
            ))}
            <div>
              <Button
                variant="secondary"
                size="sm"
                iconLeft={<Plus className="size-4" />}
                onClick={() => set("speakers", [...f.speakers, { name: "", role: "" }])}
              >
                Add speaker
              </Button>
            </div>
          </Fieldset>
        </div>

        <div className="flex flex-col gap-6">
          <Fieldset legend="Publishing">
            <Checkbox
              label="Published"
              hint="Off = draft. Drafts are only visible here."
              checked={f.isPublished}
              onChange={(e) => set("isPublished", e.target.checked)}
            />
            <Checkbox
              label="Featured"
              hint="Highlighted as the next event on the Home page when upcoming."
              checked={f.isFeatured}
              onChange={(e) => set("isFeatured", e.target.checked)}
            />
            <Input
              label="Category"
              list="event-categories"
              value={f.category}
              maxLength={40}
              error={errors.category}
              onChange={(e) => set("category", e.target.value)}
            />
            <datalist id="event-categories">
              {[...new Set(["Workshop", "Bootcamp", "Hackathon", "Meetup", "Talk", ...categories])].map(
                (c) => (
                  <option key={c} value={c} />
                ),
              )}
            </datalist>
          </Fieldset>

          <Fieldset legend="Cover image">
            {f.coverImageUrl ? (
              <Thumb
                src={f.coverImageUrl}
                className="aspect-[16/9]"
                removeLabel="Remove cover image"
                onRemove={() => setF((p) => ({ ...p, coverImageUrl: "", coverImageBlur: "" }))}
              />
            ) : null}
            <ImageUploader
              mode={uploadMode}
              folder="events"
              label={f.coverImageUrl ? "Replace cover" : "Upload cover"}
              onBusyChange={setUploading}
              onUploaded={([img]) =>
                img && setF((p) => ({ ...p, coverImageUrl: img.url, coverImageBlur: img.blurDataUrl }))
              }
            />
            {errors.coverImageUrl ? <p className="text-label text-text-1">{errors.coverImageUrl}</p> : null}
          </Fieldset>

          <Fieldset legend="Event photos">
            {f.galleryImageUrls.length ? (
              <ul className="grid grid-cols-3 gap-2">
                {f.galleryImageUrls.map((url, i) => (
                  <li key={url}>
                    <Thumb
                      src={url}
                      removeLabel={`Remove photo ${i + 1}`}
                      onRemove={() =>
                        set(
                          "galleryImageUrls",
                          f.galleryImageUrls.filter((u) => u !== url),
                        )
                      }
                    />
                  </li>
                ))}
              </ul>
            ) : null}
            <ImageUploader
              mode={uploadMode}
              folder="events"
              multiple
              label="Add photos"
              hint="Optional. Shown on the event page."
              onBusyChange={setUploading}
              onUploaded={(imgs) =>
                setF((p) => ({ ...p, galleryImageUrls: [...p.galleryImageUrls, ...imgs.map((i) => i.url)] }))
              }
            />
          </Fieldset>
        </div>
      </div>

      <div className="sticky bottom-0 z-10 -mx-4 flex flex-wrap items-center justify-end gap-3 border-t-[1.5px] border-line-cell bg-bg/95 px-4 py-4 backdrop-blur md:-mx-8 md:px-8">
        <ButtonLink href="/admin/events" variant="ghost">
          Cancel
        </ButtonLink>
        <Button type="submit" disabled={pending || uploading}>
          {pending ? "Saving…" : uploading ? "Uploading…" : event ? "Save changes" : "Create event"}
        </Button>
      </div>
    </form>
  );
}
