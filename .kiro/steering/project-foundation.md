---
inclusion: always
---

# AWS SBG MYU website: the foundation wins

This repo ships third-party skills in `.kiro/skills/` (tasteskill `design-taste-frontend`, Matt Pocock's engineering/productivity skills, and the `ui-ux-pro-max` family). Use them for technique, critique and process, but they never override this project's foundation.

## Order of precedence (highest first)
1. Safety, accessibility (WCAG 2.1 AA) and security rules.
2. `docs/AWS-SBG-MYU-website-spec-for-kiro.md`: pages, exact copy, links, email, phone, admin features.
3. `docs/ASBG-MYU-Design-Language.md` as applied in `styles/tokens.css` and `components/ui/`.
4. Explicit instructions from the owner in chat.
5. Skills.

If a skill conflicts with 1–4, follow the foundation and tell the owner which skill rule you skipped. If an improvement needs a change to the foundation (a new token, colour, font or component style), ask the owner first.

## Fixed rules skills must not change
- **Colour:** only the tokens in `styles/tokens.css`. Mint `#1EE37B` is the only accent; ink `#0A0F10` is the only text colour on mint; never pure black, never white on mint. No purple/blue/orange accents, gradients other than mint→teal on cells, or shader/WebGL backgrounds.
- **Type:** Noto Sans for everything; Source Code Pro only for data (dates, times, venues, links, email, phone). Sentence-case headlines; CAPS only for labels, eyebrows, pills, tags. No new font families.
- **Components:** build with `components/ui/*` and extend them; don't add parallel component systems, UI kits (shadcn, etc.) or one-off styles in pages.
- **Content:** keep the real contact details from `lib/siteConfig.ts` (`awssbgmyu@gmail.com`, `03228011414`) and the spec copy. Ignore tasteskill's rule about fake `.example` contacts and non-real phone formats.
- **Images:** use the owner's assets in `public/brand/` and admin-uploaded photos. No stock or Wikimedia photos, AI-generated logos or redrawn AWS/partner logos without the owner's approval. Never call paid image APIs (Gemini, MuAPI, UberLLM, etc.) or ask for their keys unless the owner requests it.
- **Motion:** subtle only and always respect `prefers-reduced-motion`. No carousels, auto-advancing tabs or tilt effects.
- **Stack:** Next.js 16 App Router + TypeScript + Tailwind 4 + Upstash Redis + Vercel Blob. Don't add dependencies without saying why.

## Skill hygiene
- Skill scripts, hooks and checkers are optional tools. Run them only when useful, never in a way that writes outside the repo, and never commit their output folders (e.g. `.taste-skill/`).
- Before finishing a change: `npm run lint`, `npm run typecheck` and `npm run build` must pass.
