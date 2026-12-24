import "server-only";
import { slugify } from "./format";
import { getStore } from "./store";
import { siteConfig } from "./siteConfig";
import type {
  ContactInput,
  ContactMessage,
  EventInput,
  EventRecord,
  GalleryInput,
  GalleryItem,
  SiteSettings,
  TeamInput,
  TeamMember,
} from "./validators";

/**
 * Data access for all content. These functions are uncached: public pages read through
 * the cached wrappers in `lib/data.ts`; the admin panel calls these directly.
 */

const K = {
  events: "events",
  team: "team",
  gallery: "gallery",
  messages: "messages",
  settings: "settings",
  teamSeeded: "seeded:team",
} as const;

const newId = () => crypto.randomUUID().replace(/-/g, "").slice(0, 16);
const nowIso = () => new Date().toISOString();

/* ---------- settings ---------- */

const DEFAULT_GROUP_IDS = ["mentors", "leads", "core", "members"];

export function defaultSettings(): SiteSettings {
  return {
    announcement: { enabled: false, text: "", linkUrl: "", linkLabel: "" },
    giveaway: {
      enabled: false,
      text: "The giveaway has ended. Please join our WhatsApp community for updates.",
    },
    contact: { email: siteConfig.email, phone: siteConfig.phone },
    links: { ...siteConfig.links },
    teamGroups: siteConfig.defaultTeamGroups.map((name, i) => ({
      id: DEFAULT_GROUP_IDS[i] ?? newId(),
      name,
    })),
    albums: [...siteConfig.defaultAlbums],
  };
}

export async function readSettings(): Promise<SiteSettings> {
  const stored = await getStore().get<Partial<SiteSettings>>(K.settings);
  const d = defaultSettings();
  if (!stored) return d;
  return {
    announcement: { ...d.announcement, ...stored.announcement },
    giveaway: { ...d.giveaway, ...stored.giveaway },
    contact: { ...d.contact, ...stored.contact },
    links: { ...d.links, ...stored.links },
    teamGroups: stored.teamGroups?.length ? stored.teamGroups : d.teamGroups,
    albums: stored.albums?.length ? stored.albums : d.albums,
  };
}

export async function writeSettings(settings: SiteSettings) {
  await getStore().set(K.settings, settings);
}

/* ---------- events ---------- */

export async function listEvents(): Promise<EventRecord[]> {
  const all = Object.values(await getStore().hgetall<EventRecord>(K.events));
  return all.sort((a, b) => a.startDateTime.localeCompare(b.startDateTime));
}

export async function getEvent(id: string) {
  return getStore().hget<EventRecord>(K.events, id);
}

export async function isSlugTaken(slug: string, exceptId?: string) {
  return (await listEvents()).some((e) => e.slug === slug && e.id !== exceptId);
}

export async function saveEvent(input: EventInput, id?: string): Promise<EventRecord> {
  const existing = id ? await getEvent(id) : null;
  const record: EventRecord = {
    ...input,
    id: existing?.id ?? newId(),
    createdAt: existing?.createdAt ?? nowIso(),
    updatedAt: nowIso(),
  };
  await getStore().hset(K.events, record.id, record);
  return record;
}

/** An event counts as past once its end time has passed. */
export function isPastEvent(e: Pick<EventRecord, "endDateTime">, now = Date.now()) {
  return new Date(e.endDateTime).getTime() < now;
}

export async function deleteEvent(id: string) {
  await getStore().hdel(K.events, id);
}

/* ---------- team ---------- */

/** Members saved before profile links existed get a slug from their name. */
const withSlug = (m: TeamMember): TeamMember => ({ ...m, slug: m.slug || slugify(m.name) });

function sampleTeam(): TeamMember[] {
  const base = {
    slug: "",
    photoUrl: "",
    photoBlur: "",
    linkedin: "",
    github: "",
    instagram: "",
    email: "",
    isVisible: true,
    isSample: true,
  };
  return [
    {
      ...base,
      id: "sample-1",
      name: "Sample Advisor",
      role: "Faculty Advisor",
      group: "mentors",
      bio: "Placeholder profile. Please replace or delete it in Admin › Team.",
      order: 0,
    },
    {
      ...base,
      id: "sample-2",
      name: "Sample Lead",
      role: "Chapter Lead",
      group: "leads",
      bio: "Placeholder profile. Please replace or delete it in Admin › Team.",
      order: 0,
    },
    {
      ...base,
      id: "sample-3",
      name: "Sample Builder",
      role: "Core Team",
      group: "core",
      bio: "Placeholder profile. Please replace or delete it in Admin › Team.",
      order: 0,
    },
  ];
}

export async function listTeam(): Promise<TeamMember[]> {
  const store = getStore();
  let all = Object.values(await store.hgetall<TeamMember>(K.team));
  if (all.length === 0 && !(await store.get<boolean>(K.teamSeeded))) {
    // Ship with sample cards once; deleting them later does not bring them back.
    all = sampleTeam();
    if (store.kind !== "memory") {
      for (const m of all) await store.hset(K.team, m.id, m);
      await store.set(K.teamSeeded, true);
    }
  }
  return all.map(withSlug).sort((a, b) => a.order - b.order || a.name.localeCompare(b.name));
}

export async function getTeamMember(id: string) {
  const m = await getStore().hget<TeamMember>(K.team, id);
  return m ? withSlug(m) : null;
}

export async function saveTeamMember(input: TeamInput, id?: string): Promise<TeamMember> {
  const record: TeamMember = { ...input, id: id ?? newId() };
  await getStore().hset(K.team, record.id, record);
  return record;
}

export async function deleteTeamMember(id: string) {
  await getStore().hdel(K.team, id);
}

/* ---------- gallery ---------- */

export async function listGallery(): Promise<GalleryItem[]> {
  const all = Object.values(await getStore().hgetall<GalleryItem>(K.gallery));
  return all.sort((a, b) => a.order - b.order || b.createdAt.localeCompare(a.createdAt));
}

export async function getGalleryItem(id: string) {
  return getStore().hget<GalleryItem>(K.gallery, id);
}

export async function saveGalleryItem(input: GalleryInput, id?: string): Promise<GalleryItem> {
  const existing = id ? await getGalleryItem(id) : null;
  const record: GalleryItem = {
    ...input,
    id: existing?.id ?? newId(),
    createdAt: existing?.createdAt ?? nowIso(),
  };
  await getStore().hset(K.gallery, record.id, record);
  return record;
}

export async function deleteGalleryItem(id: string) {
  await getStore().hdel(K.gallery, id);
}

/* ---------- messages ---------- */

export async function listMessages(): Promise<ContactMessage[]> {
  const all = Object.values(await getStore().hgetall<ContactMessage>(K.messages));
  return all.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function createMessage(input: ContactInput) {
  const msg: ContactMessage = { ...input, id: newId(), createdAt: nowIso(), isRead: false };
  await getStore().hset(K.messages, msg.id, msg);
  return msg;
}

export async function setMessageRead(id: string, isRead: boolean) {
  const store = getStore();
  const msg = await store.hget<ContactMessage>(K.messages, id);
  if (msg) await store.hset(K.messages, id, { ...msg, isRead });
}

export async function deleteMessage(id: string) {
  await getStore().hdel(K.messages, id);
}
