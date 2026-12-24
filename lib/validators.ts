import { z } from "zod";

/* ---------- shared field rules ---------- */

const trimmed = (max: number) => z.string().trim().max(max);
const required = (label: string, max: number) =>
  z.string().trim().min(1, `${label} is required.`).max(max, `${label} is too long.`);

/** http(s) links only, so no `javascript:` URLs can ever be stored. */
export const httpUrl = z
  .string()
  .trim()
  .max(500)
  .refine((v) => {
    try {
      const u = new URL(v);
      return u.protocol === "https:" || u.protocol === "http:";
    } catch {
      return false;
    }
  }, "Enter a full link starting with https://");

export const optionalUrl = z.union([z.literal(""), httpUrl]).default("");

/** Images must come from our Blob store, or from /uploads (local dev) or /brand. */
export const imageUrl = z
  .string()
  .trim()
  .max(600)
  .refine(
    (v) =>
      /^https:\/\/[a-z0-9-]+\.public\.blob\.vercel-storage\.com\/[^\s"'<>]+$/i.test(v) ||
      /^\/(uploads|brand)\/[\w./-]+$/.test(v),
    "Upload the image from the admin panel.",
  );
export const optionalImageUrl = z.union([z.literal(""), imageUrl]).default("");

/** Tiny base64 placeholder generated in the browser at upload time. */
export const blurDataUrl = z
  .string()
  .max(4000)
  .regex(/^data:image\/(webp|jpeg|png);base64,[A-Za-z0-9+/=]+$/)
  .or(z.literal(""))
  .default("");

export const slugRule = z
  .string()
  .trim()
  .toLowerCase()
  .min(1, "Slug is required.")
  .max(80)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lower-case letters, numbers and dashes only.");

/* ---------- events ---------- */

export const eventModes = ["in-person", "online", "hybrid"] as const;

export const speakerSchema = z.object({
  name: required("Speaker name", 80),
  role: trimmed(120).default(""),
});

export const eventInputSchema = z
  .object({
    slug: slugRule,
    title: required("Title", 120),
    shortDescription: required("Short description", 280),
    description: trimmed(20000).default(""),
    startDateTime: z.iso.datetime({ offset: true, message: "Start date and time is required." }),
    endDateTime: z.iso.datetime({ offset: true, message: "End date and time is required." }),
    venue: trimmed(160).default(""),
    mode: z.enum(eventModes),
    category: required("Category", 40),
    coverImageUrl: optionalImageUrl,
    coverImageBlur: blurDataUrl,
    galleryImageUrls: z.array(imageUrl).max(40).default([]),
    speakers: z.array(speakerSchema).max(20).default([]),
    registrationUrl: optionalUrl,
    isFeatured: z.boolean().default(false),
    isPublished: z.boolean().default(false),
  })
  .refine((e) => new Date(e.endDateTime) >= new Date(e.startDateTime), {
    message: "End must be after the start.",
    path: ["endDateTime"],
  });

export type EventInput = z.infer<typeof eventInputSchema>;
export type EventRecord = EventInput & { id: string; createdAt: string; updatedAt: string };

/* ---------- team ---------- */

export const teamInputSchema = z.object({
  name: required("Name", 80),
  role: required("Role", 80),
  group: required("Group", 60),
  /** Last part of the profile link (/team/<group>/<slug>). Empty = generated from the name. */
  slug: z.union([z.literal(""), slugRule]).default(""),
  photoUrl: optionalImageUrl,
  photoBlur: blurDataUrl,
  bio: trimmed(400).default(""),
  linkedin: optionalUrl,
  github: optionalUrl,
  instagram: optionalUrl,
  email: z.union([z.literal(""), z.email("Enter a valid email.").max(120)]).default(""),
  order: z.coerce.number().int().min(0).max(9999).default(0),
  isVisible: z.boolean().default(true),
  isSample: z.boolean().default(false),
});

export type TeamInput = z.infer<typeof teamInputSchema>;
export type TeamMember = TeamInput & { id: string };

/* ---------- gallery ---------- */

export const galleryInputSchema = z.object({
  imageUrl,
  blurDataUrl,
  width: z.coerce.number().int().min(1).max(10000).default(1600),
  height: z.coerce.number().int().min(1).max(10000).default(1200),
  caption: trimmed(200).default(""),
  album: required("Album", 40),
  eventId: trimmed(40).default(""),
  order: z.coerce.number().int().min(0).max(99999).default(0),
  isVisible: z.boolean().default(true),
});

export type GalleryInput = z.infer<typeof galleryInputSchema>;
export type GalleryItem = GalleryInput & { id: string; createdAt: string };

/* ---------- contact messages ---------- */

export const contactInputSchema = z.object({
  name: required("Name", 80),
  email: z.email("Please enter a valid email address.").max(120),
  subject: required("Subject", 140),
  message: z
    .string()
    .trim()
    .min(10, "Your message must be at least 10 characters long.")
    .max(4000, "Your message is too long (maximum 4,000 characters)."),
});

export type ContactInput = z.infer<typeof contactInputSchema>;
export type ContactMessage = ContactInput & { id: string; createdAt: string; isRead: boolean };

/* ---------- site settings ---------- */

export const teamGroupSchema = z.object({ id: z.string().min(1).max(40), name: required("Group name", 60) });

export const settingsSchema = z.object({
  announcement: z.object({
    enabled: z.boolean().default(false),
    text: trimmed(200).default(""),
    linkUrl: optionalUrl,
    linkLabel: trimmed(40).default(""),
  }),
  giveaway: z.object({
    enabled: z.boolean().default(false),
    text: trimmed(200).default(""),
  }),
  contact: z.object({
    email: z.email("Enter a valid email.").max(120),
    phone: z
      .string()
      .trim()
      .regex(/^\+?[0-9 ()-]{7,20}$/, "Enter a valid phone number."),
  }),
  links: z.object({
    meetup: httpUrl,
    whatsapp: httpUrl,
    linkedin: httpUrl,
    instagram: httpUrl,
    builderCenter: httpUrl,
  }),
  teamGroups: z.array(teamGroupSchema).min(1).max(12),
  albums: z.array(required("Album", 40)).min(1).max(20),
});

export type SiteSettings = z.infer<typeof settingsSchema>;

/** Turns Zod issues into `{ field: message }` for inline form errors. */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path.join(".") || "form";
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}
