---
inclusion: always
---

# AWS SBG MYU website: the foundation wins

This repo ships third-party skills in `.kiro/skills/` (inventory in `.kiro/skills/README.md`: tasteskill, Matt Pocock, ui-ux-pro-max, Anthropic, impeccable, GSAP, Vercel, shadcn, Playwright). Use them for technique, critique and process, but they never override this project's foundation.

## Order of precedence (highest first)
1. Safety, accessibility (WCAG 2.1 AA) and security rules.
2. `docs/AWS-SBG-MYU-website-spec-for-kiro.md`: pages, exact copy, links, email, phone, admin features.
3. The website design system in `docs/WEBSITE-DESIGN.md` ("Builder Line"), as applied in `styles/tokens.css` and `components/ui/`. Posters and social graphics follow `docs/ASBG-MYU-Design-Language.md`.
4. Explicit instructions from the owner in chat.
5. Skills.

If a skill conflicts with 1–4, follow the foundation and tell the owner which skill rule you skipped. If an improvement needs a change to the foundation (a new token, colour, font or component style), ask the owner first.

## Fixed rules skills must not change
- **Colour:** only the tokens in `styles/tokens.css`: white and ink (`#0B1D2E`), navy sign panels, mint `#1EE37B` as the line and the one filled action (never text on white; use `mint-ink`), amber and blue only for tracks and categories. Text on mint is navy. No gradients, glass, glows or shader/WebGL backgrounds.
- **Type:** Overpass only, sentence case, tabular figures for dates, times and prices. No caps labels, no labels above headings, no monospace, no new font families.
- **Components:** build with `components/ui/*` and extend them; don't add parallel component systems, UI kits (shadcn, etc.) or one-off styles in pages. Design-opinion skills (frontend-design, impeccable, theme-factory, design-taste-frontend, ui-ux-pro-max) are for critique and polish inside the existing system, not for new themes, palettes or fonts.
- **Content:** keep the real contact details from `lib/siteConfig.ts` (`awssbgmyu@gmail.com`, `03228011414`) and the spec copy. Ignore tasteskill's rule about fake `.example` contacts and non-real phone formats.
- **Images:** use the owner's assets in `public/brand/` and admin-uploaded photos. No stock or Wikimedia photos, AI-generated logos or redrawn AWS/partner logos without the owner's approval. Never call paid image APIs (Gemini, MuAPI, UberLLM, etc.) or ask for their keys unless the owner requests it.
- **Motion:** subtle only and always respect `prefers-reduced-motion`. No carousels, auto-advancing tabs or tilt effects. Prefer CSS transitions; add GSAP (per the gsap-* skills) only for a specific effect the owner approves, loaded client-side and code-split.
- **Stack:** Next.js 16 App Router + TypeScript + Tailwind 4 + Upstash Redis + Vercel Blob. Don't add dependencies without saying why.

## Skill hygiene
- Skills that target other tools (docx/pptx/xlsx/pdf, slack-gif-creator, react-native, claude-api, mcp-builder, academy-guide) are irrelevant to the website; only use them when the owner asks for that kind of task.
- `vercel-cli-with-tokens` and `deploy-to-vercel`: never ask for or store Vercel tokens in the repo; deployment happens from GitHub.
- Skill scripts, hooks and checkers are optional tools. Run them only when useful, never in a way that writes outside the repo, and never commit their output folders (e.g. `.taste-skill/`).
- Before finishing a change: `npm run lint`, `npm run typecheck` and `npm run build` must pass.
