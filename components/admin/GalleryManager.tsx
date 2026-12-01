"use client";

import { ArrowDown, ArrowUp, Save } from "lucide-react";
import { useState } from "react";
import {
  addGalleryItemsAction,
  deleteGalleryItemsAction,
  moveGalleryItemAction,
  updateGalleryItemAction,
} from "@/app/admin/_actions/gallery";
import type { UploadMode } from "@/lib/blob";
import type { GalleryItem } from "@/lib/validators";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FilterTabs } from "@/components/ui/FilterTabs";
import { Checkbox, Input, Select } from "@/components/ui/form";
import { ConfirmButton } from "./ConfirmButton";
import { ImageUploader } from "./ImageUploader";
import { Thumb } from "./Thumb";
import { useAction } from "./useAction";

type EventOption = { id: string; title: string };

function ItemCard({
  item,
  albums,
  events,
  selected,
  onSelect,
  isFirst,
  isLast,
}: {
  item: GalleryItem;
  albums: string[];
  events: EventOption[];
  selected: boolean;
  onSelect: (v: boolean) => void;
  isFirst: boolean;
  isLast: boolean;
}) {
  const { pending, run } = useAction();
  const [caption, setCaption] = useState(item.caption);
  const [album, setAlbum] = useState(item.album);
  const [eventId, setEventId] = useState(item.eventId);
  const [isVisible, setVisible] = useState(item.isVisible);
  const dirty =
    caption !== item.caption ||
    album !== item.album ||
    eventId !== item.eventId ||
    isVisible !== item.isVisible;
  const { id: _id, createdAt: _c, ...base } = item;
  const label = item.caption || `photo in ${item.album}`;

  return (
    <Card className="flex flex-col gap-3 p-3">
      <div className="relative">
        <Thumb src={item.imageUrl} alt={item.caption} />
        <div className="absolute top-2 left-2 flex gap-1">
          {!item.isVisible ? <Badge className="bg-bg">Hidden</Badge> : null}
        </div>
      </div>
      <Checkbox
        label="Select"
        checked={selected}
        onChange={(e) => onSelect(e.target.checked)}
        aria-label={`Select ${label}`}
      />
      <Input label="Caption" value={caption} maxLength={200} onChange={(e) => setCaption(e.target.value)} />
      <Select label="Album" value={album} onChange={(e) => setAlbum(e.target.value)}>
        {[...new Set([...albums, item.album])].map((a) => (
          <option key={a} value={a}>
            {a}
          </option>
        ))}
      </Select>
      {events.length ? (
        <Select label="Event" optional value={eventId} onChange={(e) => setEventId(e.target.value)}>
          <option value="">None</option>
          {events.map((ev) => (
            <option key={ev.id} value={ev.id}>
              {ev.title}
            </option>
          ))}
        </Select>
      ) : null}
      <Checkbox label="Visible" checked={isVisible} onChange={(e) => setVisible(e.target.checked)} />
      <div className="mt-auto flex flex-wrap items-center gap-2 pt-1">
        <Button
          size="sm"
          disabled={!dirty || pending}
          iconLeft={<Save className="size-4" />}
          onClick={() =>
            run(() => updateGalleryItemAction(item.id, { ...base, caption, album, eventId, isVisible }))
          }
        >
          Save
        </Button>
        <button
          type="button"
          disabled={pending || isFirst}
          onClick={() => run(() => moveGalleryItemAction(item.id, -1), { quiet: true })}
          className="grid size-10 place-items-center rounded-tag border-[1.5px] border-line-cell hover:bg-surface-2 disabled:opacity-40"
        >
          <ArrowUp aria-hidden className="size-4" />
          <span className="sr-only">Move {label} earlier</span>
        </button>
        <button
          type="button"
          disabled={pending || isLast}
          onClick={() => run(() => moveGalleryItemAction(item.id, 1), { quiet: true })}
          className="grid size-10 place-items-center rounded-tag border-[1.5px] border-line-cell hover:bg-surface-2 disabled:opacity-40"
        >
          <ArrowDown aria-hidden className="size-4" />
          <span className="sr-only">Move {label} later</span>
        </button>
        <ConfirmButton
          title="Delete this photo?"
          body="The photo will be removed from the gallery and storage."
          pending={pending}
          onConfirm={() => run(() => deleteGalleryItemsAction([item.id]))}
        >
          <span className="sr-only">Delete {label}</span>
        </ConfirmButton>
      </div>
    </Card>
  );
}

export function GalleryManager({
  items,
  albums,
  events,
  uploadMode,
}: {
  items: GalleryItem[];
  albums: string[];
  events: EventOption[];
  uploadMode: UploadMode;
}) {
  const { pending, run } = useAction();
  const [uploadAlbum, setUploadAlbum] = useState(albums[0] ?? "");
  const [uploadEvent, setUploadEvent] = useState("");
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const shown = filter === "All" ? items : items.filter((i) => i.album === filter);

  return (
    <div className="flex flex-col gap-8">
      <Card className="grid gap-5 p-5 md:grid-cols-[1fr_1.4fr] md:p-6">
        <div className="flex flex-col gap-4">
          <h2 className="t-label text-text-3">Upload photos</h2>
          <Select
            label="Album for new photos"
            value={uploadAlbum}
            onChange={(e) => setUploadAlbum(e.target.value)}
          >
            {albums.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </Select>
          {events.length ? (
            <Select
              label="Link to event"
              optional
              value={uploadEvent}
              onChange={(e) => setUploadEvent(e.target.value)}
            >
              <option value="">None</option>
              {events.map((ev) => (
                <option key={ev.id} value={ev.id}>
                  {ev.title}
                </option>
              ))}
            </Select>
          ) : null}
          <p className="text-label text-text-3">Add captions after uploading. Manage albums in Settings.</p>
        </div>
        <ImageUploader
          mode={uploadMode}
          folder="gallery"
          multiple
          label="Photos"
          hint="Select up to 50 at once. JPG, PNG or WebP."
          onUploaded={(imgs) =>
            run(() =>
              addGalleryItemsAction(
                imgs.map((img) => ({
                  imageUrl: img.url,
                  blurDataUrl: img.blurDataUrl,
                  width: img.width,
                  height: img.height,
                  caption: "",
                  album: uploadAlbum,
                  eventId: uploadEvent,
                  order: 0,
                  isVisible: true,
                })),
              ),
            )
          }
        />
      </Card>

      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <FilterTabs
          label="Filter by album"
          value={filter}
          onChange={setFilter}
          options={["All", ...albums].map((a) => ({
            value: a,
            label: a,
            count: a === "All" ? items.length : items.filter((i) => i.album === a).length,
          }))}
        />
        {selected.size ? (
          <ConfirmButton
            title={`Delete ${selected.size} photo${selected.size === 1 ? "" : "s"}?`}
            body="The selected photos will be removed from the gallery and storage."
            pending={pending}
            onConfirm={() =>
              run(() => deleteGalleryItemsAction([...selected]), { onSuccess: () => setSelected(new Set()) })
            }
          >
            Delete selected ({selected.size})
          </ConfirmButton>
        ) : null}
      </div>

      {shown.length === 0 ? (
        <Card className="p-8 text-body text-text-2">No photos here yet.</Card>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {shown.map((item) => {
            const idx = items.indexOf(item);
            return (
              <li key={`${item.id}-${item.caption}-${item.album}-${item.isVisible}-${item.eventId}`}>
                <ItemCard
                  item={item}
                  albums={albums}
                  events={events}
                  isFirst={idx === 0}
                  isLast={idx === items.length - 1}
                  selected={selected.has(item.id)}
                  onSelect={(v) =>
                    setSelected((s) => {
                      const n = new Set(s);
                      if (v) n.add(item.id);
                      else n.delete(item.id);
                      return n;
                    })
                  }
                />
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
