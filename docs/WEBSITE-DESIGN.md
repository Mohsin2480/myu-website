# Website design system: "Builder Line"

The visual identity of the AWS Student Builder Group MYU website (December 2026 revamp). The poster and social-media design language in [`ASBG-MYU-Design-Language.md`](ASBG-MYU-Design-Language.md) still applies to posters; this file governs the website.

All values live in [`styles/tokens.css`](../styles/tokens.css). Components in `components/ui/` are the only way pages use them.

## The idea

A student's way into the cloud is drawn as a **transit line**. Every page is a stop, and the Home page is the whole route:

> Start here → Learn → Grow → Activate → Questions → Join

The line is the chapter's logo mint. Stations are dots on the line, level with each section heading, and they light up as you reach them. The owner's die-cut sticker illustrations are stuck onto the page the way students stick stickers on laptops and signposts.

Why a transit line:

- The spec's own promise is a journey ("Ready to start your cloud journey?").
- The real program is a sequence: create an account → verify → rewards at 7, 14 and 21 badges. The Community page draws it as a route.
- Wayfinding design is clear and plain by nature. It suits first-year students on phones.

## Colour

90% of every screen is white and ink. Mint is the line and the one filled action. Amber and blue only tell certification tracks and event categories apart.

| Token                  | Hex                   | Use                                                    | Contrast                      |
| ---------------------- | --------------------- | ------------------------------------------------------ | ----------------------------- |
| `ground`               | `#FFFFFF`             | Page                                                   | —                             |
| `concrete`             | `#EFF2F1`             | Alternate bands, sidebars, form panels                 | —                             |
| `ink`                  | `#0B1D2E`             | Text, pictograms, outlines                             | 17.1 on white                 |
| `ink-2`                | `#384A5A`             | Body text, leads                                       | 9.2 on white                  |
| `ink-3`                | `#56677A`             | Labels, meta                                           | 5.8 on white, 5.2 on concrete |
| `navy`                 | `#0B1D2E`             | Sign panels: next-session board, Activate band, footer | —                             |
| `mint`                 | `#1EE37B`             | The line, primary buttons, live dots                   | Ink on mint 10.0              |
| `mint-ink`             | `#0A7A45`             | Mint as text or an icon on white                       | 5.4                           |
| `amber`                | `#FFB020`             | Service alerts (giveaway notice, Sample, Ended)        | Ink on amber 9.3              |
| `blue`                 | `#2F6FE4`             | Second track colour (Bootcamp/Talk bullets)            | White on blue 4.7             |
| `rule` / `rule-strong` | `#D8DFDC` / `#7F8C88` | Hairlines / control borders                            | Control borders 3.5           |

Rules:

- Mint is never text on white. Use `mint-ink` for that.
- Text on mint is always `navy`.
- Inside a navy panel (`.on-navy`), every text token flips automatically. The focus ring turns mint there.
- No gradients, glass or glows.

## Type

**Overpass**, one family, self-hosted through `next/font`. It descends from Highway Gothic, the road-signage face.

| Token        | Size (360 → 1280 px) | Weight, line height, tracking |
| ------------ | -------------------- | ----------------------------- |
| `display`    | 48 → 96 px           | 800, 0.92, −3.5%              |
| `title`      | 40 → 72 px           | 800, 0.98, −3%                |
| `heading`    | 30 → 48 px           | 800, 1.04, −2.5%              |
| `subheading` | 20 → 26 px           | 700, 1.2                      |
| `lead`       | 18 → 22 px           | 400, 1.5                      |
| `body`       | 17 → 18 px           | 400, 1.6                      |
| `small`      | 15 px                |                               |
| `label`      | 13 px                | The floor: nothing smaller    |

Rules:

- Sentence case everywhere.
- No caps labels, no labels above headings, no monospace.
- Dates, times, prices and counts use tabular figures (`t-data`).
- Headings balance (`text-wrap: balance`).
- Body text stays under about 68 characters per line (`max-w-prose`).

## Layout

- **Column:** 1240 px max, with a fluid gutter of 20 to 48 px.
- **Rail:** a 96 px left column on desktop (24 px on phones) where the line and stations sit. All content starts after the rail, so every page shares one left edge.
- **Sections:** `--section` padding of 72 to 144 px. Bands alternate between white, concrete and navy.
- **Open layouts over boxes:**
  - Lists with hairlines (offers, FAQs, socials, events as timetable rows).
  - Columns with pictograms.
  - Panels only where a surface is real: forms, dialogs, the next-session board, admin cards.
- **Radii:** 8 px for controls, 14 px for images and panels, 24 px for sign panels. Buttons, stations and bullets are fully round.

## Components

| Component                                                                                                          | What it is                                                                       |
| ------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------- |
| `Route`, `Stop`, `StationMarker`                                                                                   | The line and its stations (Home); the terminus ring for origins and ends         |
| `PageHero`                                                                                                         | Interior page opening: "you are here" station and a run of line into the page    |
| `NextSessionBoard`                                                                                                 | Navy departure board with the next published event from the admin panel          |
| `RewardsLine`                                                                                                      | The AWS student rewards as stations ending at the $579 total                     |
| `StepLine`                                                                                                         | A real numbered sequence (Builder Center activation)                             |
| `EventCard`                                                                                                        | A timetable row: date block, line bullet, title, time and venue, cover, register |
| `LineBullet`                                                                                                       | Category bullet (letter in a circle), always next to the category name           |
| `Pictogram`                                                                                                        | Signage icon: a line icon reversed out of a circle                               |
| `Sticker`                                                                                                          | The owner's illustrations, tilted, with a real drop shadow                       |
| `Button`, `Badge`, `FilterTabs`, form controls, `Accordion`, `Modal`, `ImageGrid`, `TeamCard`, `Marquee`, `Lockup` | Shared primitives; the admin panel uses the same ones                            |

## Motion

There is one authored moment per page, then motion only in answer to the visitor.

| Motion                                                                                         | How                                                                                                                 | With reduced motion |
| ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- | ------------------- |
| Hero entrance: the headline lines rise in sequence and the sticker slaps on                    | CSS, once                                                                                                           | Off                 |
| Line fill and stations lighting up                                                             | CSS scroll-driven animation (`animation-timeline`), no JavaScript. Browsers without support show the finished state | Off                 |
| Sticker drift (parallax) and hover lift                                                        | CSS                                                                                                                 | Off                 |
| Page changes crossfade; event covers morph from the list into the event page                   | React `<ViewTransition>`                                                                                            | Off                 |
| Mobile menu: the route strip draws in and stations arrive one by one                           | CSS                                                                                                                 | Off                 |
| Buttons (press 0.97, arrow nudge), nav underline, accordion plus-to-cross, cover zoom on hover | CSS transitions, 140 to 240 ms, exponential ease-out                                                                | Unchanged           |

No animation library is needed. GSAP was considered and left out because the same effects cost no JavaScript in CSS.

## Voice

The voice is plain and direct, written builder to builder. The spec's copy is kept word for word where the spec defines it. New copy is short, names the action ("Register now", "Add to calendar"), and makes no claims the chapter can't back up.
