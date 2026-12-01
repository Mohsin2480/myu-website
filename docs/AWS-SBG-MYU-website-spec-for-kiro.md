# AWS Student Builder Group MYU: Website Build Specification

> **Instructions for Kiro (read first):**
> This file is the complete specification for the website of the **AWS Student Builder Group MYU** chapter. Build the whole website from it. The owner will separately teach you a **design language**. When they do, apply it to **every** page and component. Until then, do **not** invent your own visual style (see Section 3). If anything here is unclear or missing, ask before assuming.

---

## 1. Project Summary

- **Project name:** AWS Student Builder Group MYU
- **What it is:** The official website of the AWS Student Builder Group at MYU (assumed to be Muslim Youth University, based on the Meetup URL; confirm with the owner and use the correct full name everywhere).
- **Purpose:**
  1. Convert students into members (Meetup + WhatsApp).
  2. Promote AWS student rewards through AWS Builder Center.
  3. Show events, team, and gallery.
  4. Give the chapter admins an easy way to manage events, gallery, and team without touching code.
- **Reference site (structure and copy inspiration):** https://awsairuniversity.com/ (Air University Islamabad chapter). Use its structure, adapted for MYU. Do not copy its branding as MYU's own; replace every "Air University Islamabad" with the MYU name.
- **Hosting:** Vercel, using the free `*.vercel.app` domain for now. A custom domain may be added later.

---

## 2. Tech Stack (recommended; Kiro may propose a better fit if it explains why)

| Concern | Choice |
|---------|--------|
| Framework | Next.js (App Router) + TypeScript |
| Styling | Tailwind CSS driven by design tokens (see Section 3) |
| Data storage | Upstash Redis (via Vercel Marketplace) for events, team, gallery metadata, announcements |
| Image storage | Vercel Blob for gallery, event, and team photos |
| Admin auth | Password from environment variable, signed httpOnly session cookie, middleware-protected `/admin` routes |
| Forms | Server actions or API routes with validation (Zod) |
| Deployment | Vercel, deployed from a GitHub repo |

**Environment variables to document in a `.env.example`:**
- `ADMIN_PASSWORD`
- `SESSION_SECRET`
- `BLOB_READ_WRITE_TOKEN`
- `KV_REST_API_URL`, `KV_REST_API_TOKEN` (or the Upstash equivalents)

Never hard-code secrets. The site must run locally with a README explaining setup.

---

## 3. Design Language (TO BE PROVIDED BY THE OWNER)

**Status: pending.** The owner will teach you the design language in the chat.

Rules until then:
1. Do **not** choose your own colors, fonts, spacing, or component styles as final.
2. Build everything using **centralized design tokens** (colors, typography, spacing, radii, shadows, motion) in one place (for example `tailwind.config` plus a `tokens` file or CSS variables), so the owner's design language can be applied by editing tokens and shared components, not by rewriting pages.
3. Build a small **reusable component library** (Button, Card, Section, Container, Navbar, Footer, Accordion, Modal, Badge, Input, Textarea, ImageGrid, EventCard, TeamCard, SectionHeading). Every page must use only these components.
4. Once the design language is given, apply it consistently to **all** pages, including the admin panel, and tell the owner which tokens and components changed.
5. Requirements regardless of design: responsive (mobile first), accessible (contrast, focus states, alt text, keyboard navigation, semantic HTML), fast (optimized images, `next/image`), and light/dark support only if the design language asks for it.

---

## 4. Brand Assets

| Asset | Source / Status |
|-------|-----------------|
| Main logo (white, transparent) | Owner will supply files (e.g. `SBG-Logo-White-Transparent.png`). Place in `/public/brand/`. |
| MYU logo | Owner will supply if available. |
| Home hero image | Owner will supply (swag/lanyard style image). Placeholder until then. |
| Community hero image | Owner will supply (swag kit image). Placeholder until then. |
| Favicon / social share image | Generate from logo once supplied. |

Use clearly marked placeholders for any missing asset. Never hotlink assets from another website.

---

## 5. Global Information (store in one config file, e.g. `siteConfig.ts`)

```ts
export const siteConfig = {
  name: "AWS Student Builder Group MYU",
  shortName: "AWS SBG MYU",
  email: "awssbgmyu@gmail.com",
  phone: "03228011414",
  links: {
    meetup: "https://www.meetup.com/aws-sbg-at-muslim-youth-university/",
    whatsapp: "https://chat.whatsapp.com/K1Apv4qPphm21H7bYpgQLW",
    linkedin: "https://www.linkedin.com/company/aws-student-builder-group-myu",
    instagram: "https://www.instagram.com/awssbgmyu/",
    builderCenter: "https://builder.aws.com?inviteId=265f2c54-a546-4e97-889f-027f17e25645"
  }
};
```

All buttons and links across the site must read from this config so the owner can change a link in one place.

### 5.1 Navigation (all pages)
`HOME` · `COMMUNITY` · `EVENTS` · `TEAM` · `GALLERY` · `CONTACT US`
- Header call-to-action button: **"Community →"** (links to Meetup).
- Mobile: collapsible menu with the same links.
- Highlight the active page.

### 5.2 Footer (all pages)
- Logo, short description.
- Navigation links.
- Social icons: WhatsApp, LinkedIn, Instagram, Meetup.
- Email and phone.
- Text: "© 2026 AWS Student Builder Group • MYU" (use the current year dynamically).

### 5.3 SEO and Meta
- Page titles in the pattern: `Page Name – AWS Student Builder Group MYU`.
- Meta descriptions, canonical URLs, Open Graph and Twitter cards, `sitemap.xml`, `robots.txt`.
- Admin routes must be `noindex`.

---

## 6. Pages and Features

### 6.1 Home (`/`)

**Hero**
- Headline: **"LEARN, BUILD. & GROW WITH AWS."**
- Subtext: "AWS Student Builder Group at MYU — the official AWS student community. Get hands-on with Cloud & AI, prepare for AWS certifications, earn promotional cloud credits, and build real-world software with industry experts."
- Buttons: **Become Member →** (Meetup) and **WhatsApp Community**.
- Hero image (supplied by owner).

**Scrolling highlights ticker (marquee, infinite loop, pause on hover, respects reduced-motion)**
Official AWS Student Chapter · Sessions with Industry Experts · AWS Certification Preparation · Exam Discount Vouchers · Free AWS Cloud Credits · Official AWS Swags & Badges · MYU

**Section: "Bridging Classrooms with AWS Cloud"**
Intro: "AWS Student Builder Groups are university communities supported directly by Amazon Web Services. We give students direct access to AWS technologies, mentorship from certified cloud architects, and career pathways."
Three cards:
1. **Hands-On Cloud Labs:** Go beyond theory. Launch virtual servers on EC2, configure secure S3 storage, build serverless Lambda workflows, and experiment with generative AI on Amazon Bedrock.
2. **Peer-to-Peer Learning:** Collaborate with fellow students across all academic semesters. Share development tips, work on group hackathon projects, and build software portfolios together.
3. **Industry Career Growth:** Build industry-demanded skills, prepare for high-value AWS certifications, and network with cloud professionals and tech recruiters worldwide.

**Section: "What We Offer to Every Member"**
Subtitle: "Practical workshops, certified cloud mentors, and official AWS opportunities." Button: **Become Member →**. Four cards:
1. **Sessions with Industry Experts:** Learn directly from certified AWS Solutions Architects, DevOps leads, and cloud consultants. Join live technical masterclasses, architectural reviews, and career AMAs.
2. **AWS Certification Prep & Vouchers:** Structured study cohorts for AWS Certified Cloud Practitioner (CLF-C02) and Solutions Architect Associate (SAA-C03), featuring practice exams and official discount vouchers.
3. **Free AWS Cloud Credits:** Build without cloud bill anxiety. We distribute promotional AWS credits to active community members and student teams so you can deploy prototypes on real AWS services.
4. **Official AWS Swags & Recognition:** Active community participants and hackathon builders earn official AWS merchandise, stickers, t-shirts, pins, and recognized certificates.

**Section: "Activate Your Free AWS Builder Center Account"**
Text: "Access 900+ guided hands-on labs, 12 months of Skill Builder Premium, and certification roadmaps. Sign up through our chapter link to claim your student rewards."
Button: **Sign Up on Builder Center ↗** (Builder Center link, opens in a new tab).

**Section: FAQ (accordion, accessible, one or more open at a time)**
1. *Who can join the AWS Student Builder Group at MYU?* Any student enrolled at MYU can join. Membership is 100% free and open to all degree programs.
2. *Do I need prior cloud or programming experience?* No. We start with foundational cloud concepts (AWS Cloud Practitioner level) and step-by-step console navigation before advancing to architectural design and deployments.
3. *How do I receive AWS Exam Discount Vouchers and Cloud Credits?* Official AWS exam discount vouchers and promotional credits are awarded to active community members who participate in certification study bootcamps, complete hands-on labs, and contribute to chapter projects.
4. *How do I get official AWS Swags?* Official AWS merchandise (t-shirts, stickers, notebooks, pins, badges) is distributed during in-person workshops, bootcamps, hackathons, and community challenge events.

**Section: Final call to action**
"Ready to Start Your Cloud Journey?" + text "Join fellow students and builders at MYU. Connect with cloud mentors, earn official certifications, and accelerate your tech career." + buttons **Become Member →** and **WhatsApp Community**.

**Dynamic addition:** show the **next upcoming event** (from the admin-managed events) as a highlighted card on Home, and the **announcement banner** if one is active (see 8.5).

---

### 6.2 Community (`/community`)

**Hero**
- Eyebrow: "MYU"
- Headline: **"Unlock rewards"**
- Text: "AWS Student Builder Group is the official student-led AWS chapter on campus. We run hands-on labs, certification preparation, events, and community meetups so members build together and grow into cloud careers."
- Button: **Join Community** (WhatsApp, new tab). Hero image (owner-supplied).

**Rewards section: "Claim up to $579 of AWS rewards"**
Text: "Create your AWS Builder account, verify with your student email or documents, and claim AWS student rewards. No credit card."
Three reward cards:
- **$449:** 12 months of Skill Builder Premium
- **$30:** AWS credits at 7 and 14 badges
- **$100:** AWS certification voucher at 21 badges

Footnote: "Values from the AWS student rewards program."
Button: **Claim Rewards** (Builder Center invite link, new tab).
**Giveaway status:** an admin-controlled notice (e.g. "Giveaway ended. Join our WhatsApp community for updates."). Default hidden, toggled from the admin panel.

**Stay connected:** WhatsApp, LinkedIn, Instagram, Meetup links with icons.

**Questions (numbered FAQ):**
1. *Who can claim the student rewards?* Any currently enrolled student at an accredited university or college. AWS verifies enrollment through SheerID.
2. *Do I need a credit card?* No. Verification only needs your university email address or proof of enrollment through SheerID.
3. *How long does SheerID verification take?* Usually instant with a university email address. If a document review is needed, it normally finishes within 24 to 48 hours.
4. *Which exams does the voucher cover?* Either AWS Certified Cloud Practitioner (CLF-C02) or AWS Certified AI Practitioner (AIF-C01).
5. *What if I get stuck during verification?* Ask in the WhatsApp group. Chapter leads and other members walk people through it.

---

### 6.3 Events (`/events`, `/events/[slug]`)

The reference site's Events page is only a placeholder. Build a real one:

- **Listing page** with tabs/filters: **Upcoming** and **Past**, sorted by date (upcoming ascending, past descending). Optional search and category filter.
- **Event card:** cover image, title, date and time, venue (or "Online"), short description, category tag, registration button.
- **Event detail page:** full description, date/time, venue, speakers (optional), registration link, share buttons, gallery of event photos (optional), "Add to calendar" (.ics download).
- **Empty state:** friendly message when there are no upcoming events, with links to WhatsApp and Meetup.
- Events automatically move from Upcoming to Past based on date.
- **Event data model:**
  `id, slug, title, shortDescription, description (rich text/markdown), startDateTime, endDateTime, venue, mode (in-person/online/hybrid), category, coverImageUrl, galleryImageUrls[], speakers[], registrationUrl, isFeatured, isPublished, createdAt, updatedAt`

---

### 6.4 Team (`/team`)

- Grid of team member cards: photo, name, role/position, short bio (optional), social links (LinkedIn, GitHub, Instagram, email).
- Group by category, in this order: **Faculty Advisor / Mentors**, **Chapter Leads**, **Core Team**, **Members/Volunteers** (admin can rename/reorder groups).
- **The owner will add names, roles, and links later through the admin panel.** Ship with clean empty state and 2-3 clearly marked sample placeholder cards that can be deleted.
- **Team data model:** `id, name, role, group, photoUrl, bio, linkedin, github, instagram, email, order, isVisible`

---

### 6.5 Gallery (`/gallery`)

- Responsive photo grid (masonry or uniform, per design language) with lazy loading.
- Filter by **album/event** (e.g. All, Workshops, Hackathons, Meetups).
- Click opens a **lightbox** (keyboard arrows, Esc to close, swipe on mobile, captions).
- Optimized images via `next/image` with blur placeholders.
- **Gallery data model:** `id, imageUrl, caption, album, eventId (optional), order, createdAt, isVisible`

---

### 6.6 Contact Us (`/contact`)

- **Contact details:** Email `awssbgmyu@gmail.com`, Phone `03228011414` (tap-to-call and tap-to-email links), social links, WhatsApp and Meetup buttons.
- **Contact form:** name, email, subject, message. Validation (Zod), spam protection (honeypot field plus rate limiting; add Cloudflare Turnstile or similar only if the owner approves).
- Messages are saved in the database and viewable in the admin panel (Inbox), with read/unread status. Optionally email the owner using Resend (ask the owner before adding paid or external services).
- Success and error states. Show campus location text/map only if the owner provides it.

---

### 6.7 Other required routes
- Custom **404 page** and **error page**, styled with the design language.
- `loading` states/skeletons for data pages.
- `sitemap.xml`, `robots.txt`.

---

## 7. Admin Panel (`/admin`): Core Requirement

The chapter admins must manage content **without editing code**.

### 7.1 Authentication
- `/admin/login` with a single password stored in `ADMIN_PASSWORD` (server-side check, constant-time comparison).
- Signed, httpOnly, secure, sameSite cookie session (e.g. 7-day expiry). Logout button.
- Middleware protects every `/admin/*` route and every admin API/server action.
- Brute-force protection (rate limit login attempts).
- Design should allow upgrading later to multiple admin accounts (keep auth in a separate module).

### 7.2 Dashboard (`/admin`)
Counts of events, team members, gallery photos, unread messages, with quick links.

### 7.3 Manage Events (`/admin/events`)
- List with search, status (draft/published), edit and delete (with confirmation).
- Create/edit form: all fields from the Event data model, cover image upload, multiple gallery images, rich text or markdown description with preview, featured toggle, **draft/publish** toggle.
- Image upload to Vercel Blob with size/type validation (jpg, png, webp; max about 5 MB; auto-resize/compress).

### 7.4 Manage Team (`/admin/team`)
Add, edit, delete, reorder (drag and drop or order number), hide/show, group assignment, photo upload.

### 7.5 Manage Gallery (`/admin/gallery`)
Bulk upload, caption, album, delete, reorder, hide/show.

### 7.6 Site Settings and Announcements (`/admin/settings`)
- **Announcement banner:** text, optional link, on/off toggle, shown at the top of the site.
- **Giveaway notice toggle and text** (Community page).
- Edit all social links, email, and phone (overrides `siteConfig` defaults).

### 7.7 Inbox (`/admin/messages`)
List contact form messages, mark read/unread, delete.

### 7.8 Admin UX
Responsive and usable on a phone. Success/error toasts, confirmation dialogs for destructive actions, loading states. Styled with the same design language.

---

## 8. Non-Functional Requirements

- **Performance:** Lighthouse 90+ for Performance, Accessibility, Best Practices, SEO on public pages.
- **Security:** validate and sanitize all input (including markdown/rich text), CSRF-safe mutations, no secrets in client code, secure headers, safe file uploads.
- **Accessibility:** WCAG 2.1 AA target.
- **Browser support:** latest Chrome, Safari, Firefox, Edge; iOS Safari and Android Chrome.
- **Code quality:** TypeScript strict mode, ESLint and Prettier, clear folder structure, reusable components, comments only where non-obvious.
- **Analytics:** optional; add Vercel Analytics only if the owner agrees.

---

## 9. Suggested Project Structure

```
/app
  /(public)  page.tsx, community, events, events/[slug], team, gallery, contact
  /admin     login, dashboard, events, team, gallery, settings, messages
  /api       (only if not using server actions)
/components  ui/, layout/, sections/, admin/
/lib         siteConfig.ts, db.ts, auth.ts, validators.ts, blob.ts
/styles      tokens, globals
/public      brand/, images/
```

---

## 10. Deliverables and Acceptance Criteria

**Deliverables**
1. Complete Next.js project, ready to push to GitHub.
2. `README.md` with local setup, environment variables, and Vercel deployment steps.
3. `.env.example`.
4. A short **Owner's Guide** (`docs/OWNER_GUIDE.md`): how to log in to admin, add an event, upload gallery photos, add team members, change the announcement, and update links.

**Done when**
- [ ] All 6 public pages exist with the exact content above.
- [ ] Every link and contact detail comes from the config and is correct.
- [ ] Admin login works; the owner can add/edit/delete events, team members, and gallery photos, and read messages.
- [ ] Draft events never appear publicly.
- [ ] The design language provided by the owner is applied to all pages, the admin panel, 404, and error pages.
- [ ] Site is responsive from 360px to large desktop.
- [ ] Deployed successfully on Vercel with a `*.vercel.app` URL.

---

## 11. Work Plan for Kiro (follow in order)

1. Read this entire spec and ask any clarifying questions (especially the full MYU name and confirm services like Upstash and Vercel Blob).
2. **Wait for the owner to teach the design language** (Section 3). Summarize it back to confirm understanding.
3. Create the design tokens and base component library.
4. Build the layout (navbar, footer, announcement banner) and the Home page.
5. Build Community, Contact, Team, Gallery, and Events pages.
6. Build the admin panel with auth and all management screens.
7. Add SEO, accessibility, and performance polish.
8. Write the README and Owner's Guide.
9. Prepare for the Vercel deployment and walk the owner through it.

---

## 12. Open Questions for the Owner (Kiro should confirm before building)

1. Is the full university name "Muslim Youth University"? How should it appear on the site?
2. Final logo files and any MYU brand colors (or will the design language cover this)?
3. Do you want an email notification when someone submits the contact form (requires an email service)?
4. Which gallery albums/categories do you want at launch?
5. Do you need a campus location or map on the Contact page?
