import "server-only";
import { siteConfig } from "./siteConfig";

/**
 * Outbound notifications for form submissions:
 * - email through the Resend REST API (https://resend.com/docs/api-reference/emails/send-email)
 * - a row in a Google Sheet through a Google Apps Script web app (scripts/google-sheets-webhook.gs)
 * Both are optional and switched on by environment variables.
 */

export type NotifyField = { label: string; value: string; long?: boolean };

const RESEND_ENDPOINT = "https://api.resend.com/emails";
const DEFAULT_FROM = "AWS SBG MYU Website <onboarding@resend.dev>";

export function isEmailConfigured() {
  return Boolean(process.env.RESEND_API_KEY);
}

export function isSheetConfigured() {
  return Boolean(process.env.GOOGLE_SHEETS_WEBHOOK_URL && process.env.GOOGLE_SHEETS_WEBHOOK_SECRET);
}

/** Where applications are emailed. Resend's test sender only delivers to the Resend account's own address. */
export function applicationsInbox() {
  return process.env.APPLICATIONS_EMAIL_TO || siteConfig.email;
}

const escapeHtml = (value: string) =>
  value.replace(
    /[&<>"']/g,
    (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]!,
  );

function formatSubmitted(date: Date) {
  return `${new Intl.DateTimeFormat("en-GB", {
    timeZone: siteConfig.timeZone,
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date)} (Pakistan time)`;
}

/** Plain-text and HTML bodies listing every field. All submitted values are escaped. */
export function renderEmail(title: string, fields: NotifyField[], submittedAt: Date) {
  const when = formatSubmitted(submittedAt);
  const text = [
    title,
    "",
    ...fields.map((f) => (f.long ? `${f.label}:\n${f.value || "-"}\n` : `${f.label}: ${f.value || "-"}`)),
    "",
    `Submitted ${when} through the website. Reply to this email to answer the applicant.`,
  ].join("\n");

  const rows = fields
    .map(
      (f) =>
        `<tr><th align="left" valign="top" style="padding:8px 16px 8px 0;color:#555;font-weight:600;white-space:nowrap">${escapeHtml(
          f.label,
        )}</th><td style="padding:8px 0;white-space:pre-wrap">${escapeHtml(f.value || "-")}</td></tr>`,
    )
    .join("");
  const html = `<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.5;color:#111">
<h2 style="margin:0 0 16px;font-size:18px">${escapeHtml(title)}</h2>
<table cellpadding="0" cellspacing="0" style="border-collapse:collapse">${rows}</table>
<p style="margin-top:24px;color:#666;font-size:13px">Submitted ${escapeHtml(when)} through the website. Reply to this email to answer the applicant.</p>
</div>`;
  return { text, html };
}

export async function sendEmail({
  subject,
  text,
  html,
  replyTo,
}: {
  subject: string;
  text: string;
  html: string;
  replyTo: string;
}) {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new Error("RESEND_API_KEY is not set.");
  const res = await fetch(RESEND_ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      // Resend rejects requests without a User-Agent.
      "User-Agent": "aws-sbg-myu-website",
    },
    body: JSON.stringify({
      from: process.env.RESEND_FROM || DEFAULT_FROM,
      to: [applicationsInbox()],
      subject,
      text,
      html,
      reply_to: replyTo,
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) {
    const detail = (await res.text().catch(() => "")).slice(0, 300);
    throw new Error(`Resend returned ${res.status}: ${detail}`);
  }
}

/**
 * Appends one row to a tab of the Google Sheet. The Apps Script creates the tab and the header
 * row the first time, and checks the shared secret on every request.
 */
export async function appendToSheet(sheet: string, headers: string[], values: string[]) {
  const url = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  const secret = process.env.GOOGLE_SHEETS_WEBHOOK_SECRET;
  if (!url || !secret)
    throw new Error("GOOGLE_SHEETS_WEBHOOK_URL or GOOGLE_SHEETS_WEBHOOK_SECRET is not set.");
  // Apps Script answers with a redirect to the script's output; fetch follows it.
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ secret, sheet, headers, values }),
    redirect: "follow",
    signal: AbortSignal.timeout(15_000),
  });
  const body = await res.text();
  let result: { ok?: boolean; error?: string } | null = null;
  try {
    result = JSON.parse(body) as { ok?: boolean; error?: string };
  } catch {
    throw new Error(
      `Google Sheets web app returned a non-JSON response (HTTP ${res.status}). Check that the deployment's access is "Anyone".`,
    );
  }
  if (!result?.ok) throw new Error(`Google Sheets web app error: ${result?.error ?? "unknown"}`);
}
