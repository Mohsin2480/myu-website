# AWS Student Builder Group MYU: website

The official website of the AWS Student Builder Group at Muslim Youth University (MYU). It has six public pages and a password-protected admin panel, so chapter admins can manage events, team, gallery photos and announcements without touching code.

- **Public pages:** Home, Community, Events (listing and detail with `.ics` download), Team, Gallery (with lightbox), Contact, plus a 404 page and error pages.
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

## Project structure

```
app/
  (site)/            public pages: page.tsx (Home), community, events, events/[slug], team, gallery, contact
  admin/             login, (panel)/ dashboard, events, team, gallery, settings, messages; _actions/ server actions
  api/admin/         upload (Vercel Blob client tokens), upload-local (dev only)
  not-found.tsx, global-error.tsx, sitemap.ts, robots.ts, icon.png, apple-icon.png
components/
  ui/                design-system components (Button, Card, Section, Container, Route/Stop, Accordion, Modal,
                     Badge, form Input/Textarea/Select/Checkbox, ImageGrid, EventCard, TeamCard, Sticker …)
  sections/          page sections (PageHero, NextSessionBoard, RewardsLine)
  layout/            Navbar, Footer, AnnouncementBanner, SiteChrome, SocialLinks
  admin/             admin-only client components (forms, lists, uploader, toasts)
lib/
  siteConfig.ts      name, email, phone, links (defaults), navigation
  validators.ts      Zod schemas and types for every data model
  db.ts / data.ts    data access (uncached for admin / cached + tagged for public pages)
  store.ts           Upstash Redis, with a local file fallback
  auth/              session tokens and requireAdmin()
  blob.ts, rateLimit.ts, format.ts
styles/tokens.css    the design language as tokens (the only place colours, type, radii are defined)
public/brand/        mark.png (logo), hero-home.webp, hero-community.webp, contact.webp, og.png
assets-src/          original illustrations; scripts/cutout.mjs re-creates the transparent WebPs
docs/                website spec, website design system, poster design language, owner's guide
```

## How content updates reach the site

Public pages are prerendered and cached (`"use cache"` with tags `events`, `team`, `gallery`, `settings`). Every admin save calls `updateTag(...)`, so changes show on the next page load. Event lists also refresh every 15 minutes, which moves finished events from Upcoming to Past automatically.

## Design system

The website uses the **Builder Line** identity, documented in [`docs/WEBSITE-DESIGN.md`](docs/WEBSITE-DESIGN.md):

- A student’s route into the cloud is drawn as a transit line in the logo’s mint, with a station for each section.
- The type is Overpass, a signage face, on white with navy sign panels.
- The owner’s sticker illustrations are placed on the page as stickers.

Every colour, size, radius, shadow and easing is a token in [`styles/tokens.css`](styles/tokens.css), and Tailwind’s default palette is switched off. Motion is CSS-only: scroll-driven line and stations, plus React `<ViewTransition>` for page changes. All of it is disabled with reduced motion.

The poster and social design language in [`docs/ASBG-MYU-Design-Language.md`](docs/ASBG-MYU-Design-Language.md) still applies to posters.

## Security notes

- No secrets in the repo. `.env*` files are git-ignored.
- Admin: constant-time password check, login rate limit (5 tries / 15 min / IP), httpOnly + `SameSite=Strict` + `Secure` cookie, and every server action re-checks the session.
- Inputs are validated with Zod. Links must be `http(s)`. Image URLs must come from our Blob store. Markdown is rendered without raw HTML.
- Contact form: honeypot field + rate limit (5 / hour / IP). IPs are hashed, never stored raw.
- Security headers (HSTS, `X-Frame-Options`, `nosniff`, Referrer and Permissions policies). Admin routes are `noindex`.

## Defaults you may want to change

All of these live in [`lib/siteConfig.ts`](lib/siteConfig.ts), and most can also be changed in **Admin → Settings**:

- University name: "Muslim Youth University" (assumed from the Meetup URL).
- Gallery albums: Workshops, Hackathons, Meetups, Socials.
- Contact form emails: not sent. Messages are stored in the admin inbox. Email alerts (for example with Resend) can be added later.
- Analytics and CAPTCHA: not included.
- AWS logo: the lockup uses the chapter mark and name only. The official AWS logo isn't in the repo, and AWS logos should only come from official files.
