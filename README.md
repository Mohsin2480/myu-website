# AWS Student Builder Group MYU: website

The official website of the AWS Student Builder Group at Muslim Youth University (MYU). It has eight public pages and a password-protected admin panel, so chapter admins can manage events, team, gallery photos and announcements without touching code.

- **Public pages:** Home, Community, Events (listing and detail with `.ics` download), Team, Gallery (with lightbox), Sponsor Us and Speak at Our Events (application forms), Contact, plus a 404 page and error pages.
- **Admin panel (`/admin`):** dashboard, events (draft/publish, cover and photo uploads, markdown with preview), team (groups, order, hide/show), gallery (bulk upload, captions, albums, reorder), settings (announcement banner, giveaway notice, contact details, links, team groups, albums) and a contact-message inbox.
- **Owner's guide:** [`docs/OWNER_GUIDE.md`](docs/OWNER_GUIDE.md) is written for admins, not developers.

## Tech stack

| Concern    | Choice                                                                                                                                             |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Framework  | Next.js 16 (App Router, Cache Components) + TypeScript (strict)                                                                                    |
| Styling    | Tailwind CSS 4, driven by design tokens in [`styles/tokens.css`](styles/tokens.css)                                                                |
| Data       | Upstash Redis (Vercel Marketplace), via `@upstash/redis`                                                                                           |
| Images     | Vercel Blob client uploads (resized to 2000 px WebP in the browser)                                                                                |
| Admin auth | `ADMIN_PASSWORD` checked in constant time, signed httpOnly JWT cookie (7 days), `proxy.ts` gate + `requireAdmin()` in every page, action and route |
| Validation | Zod on every server action and route                                                                                                               |
| Forms      | Sponsor and speaker applications: emailed with the Resend REST API and saved to a Google Sheet through an Apps Script web app                      |
| Deployment | Vercel                                                                                                                                             |

## Run it locally

Requirements: Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local     # then set ADMIN_PASSWORD and SESSION_SECRET
npm run dev                    # http://localhost:3000, admin at /admin
```

You don't need Upstash or Blob to try it locally:

- Without `KV_REST_API_URL` / `KV_REST_API_TOKEN`, data is saved to `.data/db.json` (git-ignored).
- Without `BLOB_READ_WRITE_TOKEN`, uploads are saved to `public/uploads/` (git-ignored, dev only).

To use the real services locally, run `vercel link` then `vercel env pull .env.local`.

| Script              | What it does                                  |
| ------------------- | --------------------------------------------- |
| `npm run dev`       | Development server                            |
| `npm run build`     | Production build (must pass before deploying) |
| `npm run start`     | Serve the production build                    |
| `npm run lint`      | ESLint                                        |
| `npm run typecheck` | TypeScript check                              |
| `npm run format`    | Prettier                                      |

## Environment variables

| Variable                | Required         | Set by                | Purpose                                                 |
| ----------------------- | ---------------- | --------------------- | ------------------------------------------------------- |
| `ADMIN_PASSWORD`        | Yes              | You                   | Password for `/admin/login`                             |
| `SESSION_SECRET`        | Yes              | You                   | 32+ random characters that sign the admin cookie        |
| `KV_REST_API_URL`       | Yes (production) | Upstash integration   | Redis REST URL                                          |
| `KV_REST_API_TOKEN`     | Yes (production) | Upstash integration   | Redis REST token                                        |
| `BLOB_READ_WRITE_TOKEN` | Yes (production) | Blob store connection | Issues client upload tokens                             |
| `NEXT_PUBLIC_SITE_URL`  | No               | You                   | Canonical URL; defaults to the Vercel production domain |

`UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` also work if you connect Upstash outside Vercel.

Sponsor and speaker applications (set up at least one destination; see [Sponsor and speaker applications](#sponsor-and-speaker-applications)):

| Variable                       | Required    | Purpose                                                                                             |
| ------------------------------ | ----------- | --------------------------------------------------------------------------------------------------- |
| `RESEND_API_KEY`               | Recommended | Resend API key (`re_…`) for emailing each application                                               |
| `RESEND_FROM`                  | No          | Sender, e.g. `AWS SBG MYU Website <applications@your-domain.com>`; defaults to Resend's test sender |
| `APPLICATIONS_EMAIL_TO`        | No          | Inbox for applications; defaults to `awssbgmyu@gmail.com`                                           |
| `GOOGLE_SHEETS_WEBHOOK_URL`    | Recommended | Apps Script web app URL (ends in `/exec`)                                                           |
| `GOOGLE_SHEETS_WEBHOOK_SECRET` | Recommended | Shared secret; must match `SECRET` in `scripts/google-sheets-webhook.gs`                            |

## Deploy to Vercel

1. **Import the repo.** In Vercel, choose **Add New → Project**, pick this GitHub repository and keep the detected **Next.js** preset. Don't deploy yet, or let the first deploy fail; that's fine.
2. **Add Upstash Redis.** Open **Project → Storage → Create Database**, choose **Upstash for Redis** from the Marketplace, pick the free plan and a region close to Pakistan (for example Mumbai, `ap-south-1`). Connect it to the project for **Production, Preview and Development**. This adds `KV_REST_API_URL` and `KV_REST_API_TOKEN`.
3. **Add Vercel Blob.** Open **Storage → Create → Blob**, set access to **Public**, and tick **Add a read-write token env var to this connection**. Connect it to all environments. This adds `BLOB_READ_WRITE_TOKEN`.
4. **Add the admin secrets.** Open **Settings → Environment Variables** and add `ADMIN_PASSWORD` and `SESSION_SECRET` for Production and Preview. Generate the secret with:
   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('base64url'))"
   ```
5. **Deploy.** Go to **Deployments → Redeploy** (environment variables only apply to new deployments).
6. **Check it.** Open `https://<project>.vercel.app/admin`, log in, and confirm the dashboard shows no "not connected" notices.

A custom domain can be added later in **Settings → Domains**. Set `NEXT_PUBLIC_SITE_URL` to it and redeploy.

## Sponsor and speaker applications

The forms on `/sponsor` and `/speak` send JSON to `/api/sponsor` and `/api/speak`. The server checks each application again with the same Zod rules as the form ([`lib/applications.ts`](lib/applications.ts)), then delivers it in two ways:

- **Email** to `awssbgmyu@gmail.com` through [Resend](https://resend.com). **Reply-To** is the applicant, so you can answer directly from Gmail.
- **Google Sheet**: one row per application, on the tab **Sponsors** or **Speakers**, through a small Apps Script web app ([`scripts/google-sheets-webhook.gs`](scripts/google-sheets-webhook.gs)).

The applicant sees a success message when at least one of the two worked. Failures are logged in Vercel (**Project → Logs**, search for `[applications]`). If neither is configured, the live forms show an error that asks people to email the chapter. In local development without either, applications are printed in the terminal.

### 1. Email with Resend

1. Sign up at [resend.com](https://resend.com) **with awssbgmyu@gmail.com** (the inbox that should receive applications). Until you verify a domain, Resend's test sender `onboarding@resend.dev` only delivers to the email address of your own Resend account.
2. Open **API Keys → Create API Key**. Name it `myu-website`, choose **Sending access** and create it. Copy the key (it starts with `re_` and is shown only once).
3. Optional, later: to send from your own domain, add it under **Domains**, create the DNS records Resend shows, then set `RESEND_FROM` (for example `AWS SBG MYU Website <applications@your-domain.com>`). With a verified domain, `APPLICATIONS_EMAIL_TO` can be any inbox.

The free plan allows 100 emails per day and 3,000 per month.

### 2. Google Sheet

1. Signed in as the chapter's Google account, create a Google Sheet, for example "Website applications".
2. In the sheet, open **Extensions → Apps Script**. Delete the sample code and paste the whole of [`scripts/google-sheets-webhook.gs`](scripts/google-sheets-webhook.gs).
3. Create a secret and paste it in place of `CHANGE-ME-to-a-long-random-value` on the line `var SECRET = …`:
   ```bash
   node -e "console.log(require('crypto').randomBytes(24).toString('base64url'))"
   ```
   Any long random string works (a password manager can generate one). Save the project.
4. Click **Deploy → New deployment**. Click the gear next to **Select type** and choose **Web app**. Set **Execute as: Me** and **Who has access: Anyone**, then **Deploy**. "Anyone" is needed because the website calls the script without a Google login; the secret is what keeps others out.
5. Click **Authorize access** and pick the chapter's account. Google warns that it "hasn't verified this app", because the script is yours and unpublished. Choose **Advanced → Go to (project name) (unsafe) → Allow**.
6. Copy the **Web app URL** (it ends in `/exec`).

The tabs and their header rows appear with the first application. Columns are matched by name, so you can reorder them, add your own columns (for example "Status") or freeze and filter freely. If you change the script later, publish it with **Deploy → Manage deployments → Edit (pencil) → Version: New version → Deploy**; the URL stays the same.

### 3. Vercel

1. Open the Vercel project that serves the live site, then **Settings → Environment Variables**.
2. Add, for **Production** and **Preview**:
   - `RESEND_API_KEY`: the Resend key
   - `GOOGLE_SHEETS_WEBHOOK_URL`: the web app URL
   - `GOOGLE_SHEETS_WEBHOOK_SECRET`: the same secret as in the script

   Mark the key and the secret as **Sensitive**. `RESEND_FROM` and `APPLICATIONS_EMAIL_TO` are only needed after you verify a domain.

3. Open **Deployments**, then **⋯ → Redeploy** on the latest production deployment. Environment variables only apply to new deployments.
4. Send a test application from `/sponsor` and from `/speak`. Check the inbox (and the spam folder the first time) and the two tabs in the sheet.

## Project structure

```
app/
  (site)/            public pages: page.tsx (Home), community, events, events/[slug], team, gallery, sponsor,
                     speak, contact (the sponsor, speaker and contact forms sit next to their pages)
  admin/             login, (panel)/ dashboard, events, team, gallery, settings, messages; _actions/ server actions
  api/admin/         upload (Vercel Blob client tokens), upload-local (dev only)
  api/sponsor/, api/speak/   application endpoints (email + Google Sheet)
  not-found.tsx, global-error.tsx, sitemap.ts, robots.ts, icon.png, apple-icon.png
components/
  ui/                design-system components (Button, Card, Section, Container, Accordion, Modal, Badge,
                     form Input/Textarea/Select/Checkbox/RadioGroup, ImageGrid, EventCard, TeamCard, SectionHeading,
                     Cells …; useApplicationForm + FormSent for the application forms)
  layout/            Navbar, Footer, AnnouncementBanner, SiteChrome, SocialLinks
  admin/             admin-only client components (forms, lists, uploader, toasts)
lib/
  siteConfig.ts      name, email, phone, links (defaults), navigation
  validators.ts      Zod schemas and types for every data model
  applications.ts    Zod rules and options for the sponsor and speaker forms (shared by browser and server)
  applicationHandler.ts, notify.ts   application endpoint logic; Resend email and Google Sheets delivery
  db.ts / data.ts    data access (uncached for admin / cached + tagged for public pages)
  store.ts           Upstash Redis, with a local file fallback
  auth/              session tokens and requireAdmin()
  blob.ts, rateLimit.ts, format.ts
styles/tokens.css    the design language as tokens (the only place colours, type, radii are defined)
public/brand/        mark.png (logo), hero-home.webp, hero-community.webp, contact.webp, og.png
assets-src/          original illustrations; scripts/cutout.mjs re-creates the transparent WebPs
scripts/google-sheets-webhook.gs   Apps Script that saves applications to the Google Sheet
docs/                website spec, design language, owner's guide
```

## How content updates reach the site

Public pages are prerendered and cached (`"use cache"` with tags `events`, `team`, `gallery`, `settings`). Every admin save calls `updateTag(...)`, so changes show on the next page load. Event lists also refresh every 15 minutes, which moves finished events from Upcoming to Past automatically.

## Design language

The visual identity comes from [`docs/ASBG-MYU-Design-Language.md`](docs/ASBG-MYU-Design-Language.md) (v2.1): a dark grid with mint as the signal colour, Noto Sans for text, Source Code Pro for data, and cells on a module grid.

- Every colour, font size, radius and shadow is a token in [`styles/tokens.css`](styles/tokens.css).
- Tailwind's default palette is switched off, so off-brand colours can't creep in.
- The poster type scale is adapted for the web with the same ratios between levels, fluid from 360 px to 1280 px.

## Security notes

- No secrets in the repo. `.env*` files are git-ignored.
- Admin: constant-time password check, login rate limit (5 tries / 15 min / IP), httpOnly + `SameSite=Strict` + `Secure` cookie, and every server action re-checks the session.
- Inputs are validated with Zod. Links must be `http(s)`. Image URLs must come from our Blob store. Markdown is rendered without raw HTML.
- Contact form: honeypot field + rate limit (5 / hour / IP). IPs are hashed, never stored raw.
- Sponsor and speaker forms: same-origin JSON only, 32 KB body limit, honeypot, Zod validation on the server, rate limit (5 / hour / IP per form). Email content is HTML-escaped. The Apps Script checks a shared secret, only writes to its two tabs and stores every value as plain text, so a submitted `=formula` never runs.
- Security headers (HSTS, `X-Frame-Options`, `nosniff`, Referrer and Permissions policies). Admin routes are `noindex`.

## Defaults you may want to change

All of these live in [`lib/siteConfig.ts`](lib/siteConfig.ts), and most can also be changed in **Admin → Settings**:

- University name: "Muslim Youth University" (assumed from the Meetup URL).
- Gallery albums: Workshops, Hackathons, Meetups, Socials.
- Contact form emails: not sent. Messages are stored in the admin inbox. Email alerts (for example with Resend) can be added later.
- Sponsor page cards ("Ways to support us") and the hero lists on `/sponsor` and `/speak`: placeholder text in the `ways`, `reasons` and `formats` lists at the top of `app/(site)/sponsor/page.tsx` and `app/(site)/speak/page.tsx`.
- Desktop navigation: shown from 1280 px wide; narrower screens use the menu button, because eight links do not fit beside the logo below that width.
- Analytics and CAPTCHA: not included.
- AWS logo: the navbar uses the "mark + name" lockup, because the design language only allows the official AWS logo file and it isn't in the repo yet. Once you add the official white AWS logo to `public/brand/`, update `components/ui/Lockup.tsx` to the full lockup (AWS logo, divider, mark, name).
