import { z } from "zod";

/**
 * Sponsor and speaker applications: one set of rules shared by the browser forms
 * (instant inline errors) and the API routes (the real check). No server-only imports here.
 */

/** Hidden field that people never see. Bots fill it in; the API then drops the request. */
export const HONEYPOT_FIELD = "extra_info";

/* ---------- options ---------- */

export const SPONSORSHIP_TYPES = ["financial", "venue", "swag", "other"] as const;
export const sponsorshipTypeLabels: Record<(typeof SPONSORSHIP_TYPES)[number], string> = {
  financial: "Financial",
  venue: "Venue",
  swag: "Swag and prizes",
  other: "Other",
};

export const TALK_FORMATS = ["talk", "workshop", "panel"] as const;
export const talkFormatLabels: Record<(typeof TALK_FORMATS)[number], string> = {
  talk: "Talk",
  workshop: "Workshop",
  panel: "Panel",
};

export const AUDIENCE_LEVELS = ["beginner", "intermediate", "advanced"] as const;
export const audienceLevelLabels: Record<(typeof AUDIENCE_LEVELS)[number], string> = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
};

export const SESSION_MODES = ["in-person", "online", "either"] as const;
export const sessionModeLabels: Record<(typeof SESSION_MODES)[number], string> = {
  "in-person": "In person",
  online: "Online",
  either: "Either",
};

/** `{ value, label }` pairs for radio groups and selects. */
export function optionsOf<K extends string>(values: readonly K[], labels: Record<K, string>) {
  return values.map((value) => ({ value, label: labels[value] }));
}

/* ---------- field rules ---------- */

const required = (label: string, max: number) =>
  z.string().trim().min(1, `${label} is required.`).max(max, `${label} must be ${max} characters or fewer.`);

const longText = (label: string, min: number, max: number) =>
  z
    .string()
    .trim()
    .min(1, `${label} is required.`)
    .min(min, `${label} must be at least ${min} characters long.`)
    .max(max, `${label} must be ${max.toLocaleString("en-GB")} characters or fewer.`);

const emailAddress = (label: string) =>
  z
    .string()
    .trim()
    .min(1, `${label} is required.`)
    .max(120, `${label} must be 120 characters or fewer.`)
    .pipe(z.email("Please enter a valid email address."));

/** Accepts "example.com" or a full link; stores it with https:// in front. */
const webAddress = (label: string) =>
  z
    .string()
    .trim()
    .min(1, `${label} is required.`)
    .max(300, `${label} must be 300 characters or fewer.`)
    .transform((value) => (/^https?:\/\//i.test(value) ? value : `https://${value}`))
    .refine((value) => {
      try {
        const url = new URL(value);
        return /^https?:$/.test(url.protocol) && url.hostname.includes(".") && !/\s/.test(value);
      } catch {
        return false;
      }
    }, "Please enter a valid web address, for example example.com.");

const optionalPhone = z
  .string()
  .trim()
  .max(30, "Phone number must be 30 characters or fewer.")
  .refine(
    (value) => value === "" || /^\+?[0-9 ()-]{7,20}$/.test(value),
    "Please enter a valid phone number.",
  );

const optionalText = (label: string, max: number) =>
  z
    .string()
    .trim()
    .max(max, `${label} must be ${max.toLocaleString("en-GB")} characters or fewer.`);

/* ---------- forms ---------- */

export const sponsorApplicationSchema = z.object({
  companyName: required("Company name", 120),
  contactPerson: required("Contact person", 80),
  workEmail: emailAddress("Work email"),
  phone: optionalPhone,
  website: webAddress("Company website"),
  sponsorshipType: z.enum(SPONSORSHIP_TYPES, { message: "Please choose a sponsorship type." }),
  message: longText("Message", 20, 4000),
});

export const speakerApplicationSchema = z.object({
  fullName: required("Full name", 80),
  email: emailAddress("Email"),
  roleOrganization: required("Role and organization", 160),
  profileUrl: webAddress("LinkedIn or portfolio URL"),
  talkTitle: required("Talk title", 140),
  talkDescription: longText("Talk description", 30, 4000),
  format: z.enum(TALK_FORMATS, { message: "Please choose a format." }),
  audienceLevel: z.enum(AUDIENCE_LEVELS, { message: "Please choose a target audience level." }),
  mode: z.enum(SESSION_MODES, { message: "Please choose a preferred mode." }),
  experience: optionalText("Past speaking experience", 2000),
});

export type SponsorApplication = z.output<typeof sponsorApplicationSchema>;
export type SpeakerApplication = z.output<typeof speakerApplicationSchema>;

/** Field values as the forms hold them (every field is a string, empty when not filled in). */
export type SponsorFormValues = Record<keyof z.input<typeof sponsorApplicationSchema>, string>;
export type SpeakerFormValues = Record<keyof z.input<typeof speakerApplicationSchema>, string>;

/** First error message per field, keyed by field name, for inline errors. */
export function toFieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}
