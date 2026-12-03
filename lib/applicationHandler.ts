import "server-only";
import { NextResponse } from "next/server";
import type { z } from "zod";
import { HONEYPOT_FIELD, toFieldErrors } from "./applications";
import { getSettings } from "./data";
import {
  appendToSheet,
  isEmailConfigured,
  isSheetConfigured,
  renderEmail,
  sendEmail,
  type NotifyField,
} from "./notify";
import { rateLimit } from "./rateLimit";

/**
 * Shared POST handler for the sponsor and speaker application routes:
 * same-origin JSON only, size limit, honeypot, Zod validation, rate limit, then email + sheet.
 */
export type ApplicationConfig<S extends z.ZodType> = {
  /** Rate-limit bucket and log label. */
  kind: "sponsor" | "speaker";
  /** Tab of the Google Sheet. */
  sheet: string;
  schema: S;
  describe: (data: z.output<S>) => { subject: string; replyTo: string; fields: NotifyField[] };
};

const MAX_BODY_CHARS = 32_000;

type Failure = { ok: false; message: string; errors?: Record<string, string> };

function reply(status: number, body: { ok: true } | Failure) {
  return NextResponse.json(body, { status });
}

function hostOf(value: string) {
  try {
    return new URL(value).host;
  } catch {
    return null;
  }
}

/** Keeps a header-safe, single-line subject. */
export function subjectLine(text: string) {
  return text.replace(/[\r\n]+/g, " ").slice(0, 150);
}

export async function handleApplication<S extends z.ZodType>(request: Request, config: ApplicationConfig<S>) {
  // Browsers always send Origin on POST; it must be this site (the host, or the proxy's forwarded host).
  const origin = request.headers.get("origin");
  const ownHosts = [request.headers.get("x-forwarded-host"), request.headers.get("host")].filter(Boolean);
  if (origin && !ownHosts.includes(hostOf(origin))) {
    return reply(403, { ok: false, message: "This request is not allowed." });
  }
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return reply(415, { ok: false, message: "This request is not supported." });
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_CHARS) {
    return reply(413, {
      ok: false,
      message: "Your application is too long. Please shorten it and try again.",
    });
  }
  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return reply(400, { ok: false, message: "This request could not be read." });
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return reply(400, { ok: false, message: "This request could not be read." });
  }

  // Honeypot: people never see this field. Report success so bots move on.
  const trap = (body as Record<string, unknown>)[HONEYPOT_FIELD];
  if (typeof trap === "string" && trap.trim() !== "") return reply(200, { ok: true });

  const parsed = config.schema.safeParse(body);
  if (!parsed.success) {
    return reply(400, {
      ok: false,
      message: "Please correct the highlighted fields.",
      errors: toFieldErrors(parsed.error),
    });
  }

  const { contact } = await getSettings();
  const emailUs = `email us at ${contact.email}`;

  if (!(await rateLimit(config.kind, 5, 60 * 60))) {
    return reply(429, {
      ok: false,
      message: `You have sent several applications in a short time. Please try again in an hour, or ${emailUs}.`,
    });
  }

  const { subject, replyTo, fields } = config.describe(parsed.data);
  const submittedAt = new Date();
  const deliveries: Array<{ name: "email" | "sheet"; run: Promise<void> }> = [];
  if (isEmailConfigured()) {
    deliveries.push({
      name: "email",
      run: sendEmail({
        subject: subjectLine(subject),
        replyTo,
        ...renderEmail(subject, fields, submittedAt),
      }),
    });
  }
  if (isSheetConfigured()) {
    deliveries.push({
      name: "sheet",
      run: appendToSheet(
        config.sheet,
        ["Submitted at", ...fields.map((f) => f.label)],
        [submittedAt.toISOString(), ...fields.map((f) => f.value)],
      ),
    });
  }

  if (deliveries.length === 0) {
    if (process.env.NODE_ENV !== "production") {
      // Local development without Resend or Google Sheets: show the submission in the terminal.
      console.info(
        `[applications] ${subject} (not sent: RESEND_API_KEY and GOOGLE_SHEETS_WEBHOOK_URL are not set)`,
      );
      console.table(fields.map((f) => ({ field: f.label, value: f.value })));
      return reply(200, { ok: true });
    }
    console.error(
      "[applications] No delivery configured. Set RESEND_API_KEY and/or GOOGLE_SHEETS_WEBHOOK_URL.",
    );
    return reply(503, {
      ok: false,
      message: `Applications cannot be received online at the moment. Please ${emailUs} instead.`,
    });
  }

  const results = await Promise.allSettled(deliveries.map((d) => d.run));
  results.forEach((result, i) => {
    if (result.status === "rejected") {
      console.error(`[applications] ${config.kind}: ${deliveries[i]!.name} delivery failed:`, result.reason);
    }
  });
  if (results.some((r) => r.status === "fulfilled")) return reply(200, { ok: true });

  return reply(502, {
    ok: false,
    message: `Your application could not be sent. Please try again later, or ${emailUs}.`,
  });
}
