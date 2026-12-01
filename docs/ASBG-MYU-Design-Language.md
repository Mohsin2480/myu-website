# AWS Student Builder Group MYU: Design Language

**Version 2.1 · 1 December 2026** (replaces v2 of 30 November 2026)

This file is the complete design language for posts, posters and event graphics of AWS Student Builder Group MYU. It is self-contained: the rules, every colour and size, the templates, the full source of the poster toolkit and placeholder logos are all in here. With this one file you can rebuild the system on a new Kiro account, in a new repository, or by hand in Canva or Figma.

- **Designers working by hand:** Parts 1 to 8 hold every value you need. Part 9.6 is the checklist.
- **Setting up Kiro:** start with Part 0. Appendix A rebuilds the toolkit with one command.
- **Changing the system:** read Part 10 first.

## Contents

0. [Set up on a new account](#part-0-set-up-on-a-new-account)
1. [Foundations](#part-1-foundations)
2. [Colour](#part-2-colour)
3. [Typography](#part-3-typography)
4. [Layout](#part-4-layout)
5. [Components](#part-5-components)
6. [Templates](#part-6-templates)
7. [Logos and partners](#part-7-logos-and-partners)
8. [QR codes](#part-8-qr-codes)
9. [Production workflow](#part-9-production-workflow)
10. [Governance](#part-10-governance)
- [Appendix A: Toolkit source](#appendix-a-toolkit-source)
- [Appendix B: Kiro steering file](#appendix-b-kiro-steering-file)
- [Appendix C: Glossary](#appendix-c-glossary)

---

## Part 0. Set up on a new account

### 0.1 What this file contains, and what you add yourself

| Included in this file | Add yourself (binary files can't live in a text file) |
|---|---|
| All rules, tokens, components and templates | Fonts: `SourceCodePro-Regular.ttf` and `SourceCodePro-Bold.ttf` |
| Full toolkit source: render, layout check, QR maker, QR verifier | Noto Sans, if the machine doesn't have it installed |
| Seven reference posters as editable HTML | Official partner logos (AWS, Kiro, sponsors) |
| Our chip mark as SVG | |
| Placeholder SVGs for the AWS, Kiro and ABHI logos | |
| A ready-made Kiro steering file (Appendix B) | |

Both fonts are free under the SIL Open Font License. Get them from Google Fonts: [Source Code Pro](https://fonts.google.com/specimen/Source+Code+Pro) (use the files in the `static` folder of the download) and [Noto Sans](https://fonts.google.com/noto/specimen/Noto+Sans).

### 0.2 Option A: Kiro Web with a GitHub repository (recommended)

Kiro Web sessions start in a fresh sandbox every time, and files attached in chat are not saved into it. A connected repository is the documented way to bring files into a session ([Kiro Web setup](https://kiro.dev/docs/web/setup.md), [GitHub](https://kiro.dev/docs/web/github.md)). It also carries the steering file, so every session follows the rules. Kiro Web needs a paid plan (Pro or higher).

1. **Create a repository** on GitHub, for example `asbg-myu-design`.
2. **Add this file** at the repository root as `ASBG-MYU-Design-Language.md`.
3. **Add the fonts** to `poster/fonts/`: `SourceCodePro-Regular.ttf` and `SourceCodePro-Bold.ttf`.
4. **Add official logos** to `poster/assets/` using the file names in [Part 7.3](#73-asset-files). On github.com you can do this with **Add file > Upload files**.
5. **Connect GitHub to Kiro:** in Kiro Web open **Settings > Integrations > Connect GitHub**, authorize the Kiro Agent app and give it access to the repository.
6. **Start a session with the repository:** **New session > Select repo**. Kiro clones the default branch unless you pick another one.
7. **First prompt:** "Rebuild the poster toolkit from ASBG-MYU-Design-Language.md, render the samples and run the checks." Kiro runs the commands in [0.5](#05-rebuild-and-test-the-toolkit). The rebuild writes the steering file from Appendix B to `.kiro/steering/`.
8. **Ask Kiro to commit and push** the rebuilt toolkit. Steering files are picked up from the next session on, and the repository's `.kiro/steering/` folder loads automatically ([steering docs](https://kiro.dev/docs/steering)).

From then on, start every poster session with this repository selected, and ask Kiro to push finished posters to it.

### 0.3 Option B: rules on every session of your account (Cloud Config)

Account-level steering applies to every cloud session on your account, even without a repository ([Configuration Sync](https://kiro.dev/docs/web/cloud-configuration.md)).

1. On your computer, create a folder `.kiro/steering/` and save Appendix B in it as `asbg-myu-design-language.md`.
2. Open **Agent Config > Cloud Config** in Kiro Web and drag the `steering` folder onto the upload area.
3. Review the files and choose **Upload**. You can later edit them under **Agent Config > Steering**.

Keep in mind:
- Cloud Config is personal. Each teammate uploads to their own account.
- It can't carry fonts or logos, so posters still need the repository from Option A.
- Cloud steering is merged with the repository's own steering. Don't use file references (`#[[file:...]]`) in account-level steering: the docs don't say what they resolve against.

### 0.4 Option C: Canva, Figma or any editor

1. **Brand kit colours:** add every hex value from [2.1](#21-colour-tokens) with its token name.
2. **Fonts:** Noto Sans (weights 300, 400, 600, 700, 800) and Source Code Pro (400, 700). Both are Google Fonts.
3. **Frames:** 1080×1080, 1080×1350, 1080×1920 and 1920×1080 ([4.1](#41-formats)).
4. **Layout grid:** square grid with the module size from 4.1 (90 px or 120 px), plus side margins of 90 px (96 px on 16:9).
5. **Build the components** in [Part 5](#part-5-components) once as reusable elements, then copy a template layout from [Part 6](#part-6-templates).
6. **Check every post** against the checklist in [9.6](#96-pre-publish-checklist).

### 0.5 Rebuild and test the toolkit

Requirements: Node 18 or newer and Playwright with Chromium. Kiro Web sandboxes have both. Elsewhere, run `npm i playwright && npx playwright install chromium` in the folder.

**1. Write all toolkit files from this document.** Run this from the folder that contains the document. It writes every block in Appendix A and B to its path and refuses absolute paths and `..`.

```bash
node -e 'const fs=require("fs"),p=require("path");const md=fs.readFileSync(process.argv[1],"utf8").replace(/\r\n/g,"\n");const re=/<!-- file: (\S+) -->\n(\x60{3,})[^\n]*\n([\s\S]*?)\n\2\n/g;let m,n=0;while((m=re.exec(md))){const f=m[1];if(p.isAbsolute(f)||f.split("/").includes(".."))throw new Error("unsafe path: "+f);fs.mkdirSync(p.dirname(f),{recursive:true});fs.writeFileSync(f,m[3]+"\n");n++}console.log(n+" files written")' ASBG-MYU-Design-Language.md
```

**2. Add the fonts** to `poster/fonts/`. In a Kiro Web sandbox without internet, a copy of Source Code Pro ships with Ruby's documentation tools:

```bash
mkdir -p poster/fonts
for w in Regular Bold; do cp "$(find / -name "SourceCodePro-$w.ttf" 2>/dev/null | head -1)" poster/fonts/; done
```

**3. Make the QR code** used by the announcement example:

```bash
node poster/qr/make-qr.js "https://luma.com/julzfohj" poster/hackathon/qr-luma.svg
```

**4. Render and check a sample:**

```bash
node poster/render.js poster/v2/sample-1-workshop-4x5.html poster/v2/sample-1-workshop-4x5.png 1080 1350
node poster/check.js poster/v2/sample-1-workshop-4x5.html 1080 1350
node poster/qr/verify-qr.js poster/hackathon/post-1-announcement-1x1.html 1080 1080 "https://luma.com/julzfohj"
```

`check.js` must print `PASS`. If it reports `font missing`, step 2 didn't work, and the posters would silently render in a fallback font.

---

## Part 1. Foundations

### 1.1 Principle: dark grid, mint signal

A calm, technical dark surface with a faint grid. Mint marks the single most important thing on the post. Square cells, sitting exactly on the grid, carry the brand.

### 1.2 Voice

- **Builder to builder.** Short, direct, confident. Write the way a senior student talks to a first-year: friendly, never salesy.
- **Short lines.** Headlines are two to five words: "Join the club.", "Hosted at ABHI.", "48 hrs left."
- **The data voice is monospace.** Dates, times, venues and links are set in Source Code Pro, like values in code. Everything else is Noto Sans.

### 1.3 Where it comes from

| Source | What we kept |
|---|---|
| AWS re:Invent Watch & Build agenda poster | Dark navy base, left-aligned table with hairlines, gradient corner cells, one accent bar on the key row |
| AWS re:Invent teaser poster | Centred flagship layout, edge strips of cells, outlined pill |
| Fresher's Week and campus posters | Logo bar, eyebrow line, check-mark feature row, faint grid texture |
| Our logo (chip mark, MYU in mint) | Mint as the only signal colour |
| "Join the club" grid card | Whole-cell mint blocks, monospace "code" feel (now limited to data) |

### 1.4 Do and don't

| Do | Don't |
|---|---|
| One mint phrase per post | Two accent colours, or mint on several phrases |
| Tinted near-black backgrounds (`#0F1517`) | Pure black (`#000`) |
| Dark ink text on mint | White text on mint (1.7:1 contrast) |
| Cells on whole grid modules | Cells at random positions or sizes |
| Monospace for dates, times, venues, links | Monospace headlines |
| Official partner logos, each once per post | Redrawn, recoloured or repeated logos |
| A clear action on every post (CTA bar, QR card, link) | Posts that end without telling people what to do |
| Leave a logo slot empty and flag it | Publish a stand-in that looks like a partner's logo |

---

## Part 2. Colour

### 2.1 Colour tokens

| Token | Hex | Role |
|---|---|---|
| `bg` | `#0F1517` | Default background |
| `bg-deep` | `#0A0F10` | Flagship posters only |
| `surface-1` | `#151D1F` | Highlighted rows, cards |
| `surface-2` | `#1B2527` | Cards on cards |
| `line-cell` | `#2A3735` | Cell outlines (decorative) |
| `line-divider` | `#44524F` | Hairlines and dividers (decorative) |
| `texture` | `rgba(68, 90, 87, 0.30)` | Background grid lines |
| `text-1` | `#F2F5F4` | Headlines, key information |
| `text-2` | `#B3BFBC` | Body, taglines, eyebrows |
| `text-3` | `#8C9A97` | Labels, fine print |
| `mint` | `#1EE37B` | The signal: one phrase, icons, CTA bar, QR card |
| `mint-600` | `#19C26A` | Large fills, so big mint areas don't glare |
| `teal` | `#14B8A6` | Secondary cell fill, never text |
| `ink` | `#0A0F10` | The only text colour allowed on mint |

### 2.2 Measured contrast

WCAG 2.2 level AA asks for 4.5:1 for normal text and 3:1 for large text. Every text token passes AA on every surface.

| Text on | `bg-deep` | `bg` | `surface-1` | `surface-2` |
|---|---|---|---|---|
| `text-1` | 17.6 | 16.8 | 15.6 | 14.3 |
| `text-2` | 10.2 | 9.7 | 9.0 | 8.3 |
| `text-3` | 6.6 | 6.3 | 5.9 | 5.4 |
| `mint` | 11.3 | 10.8 | 10.0 | 9.2 |

| Pair | Ratio | Verdict |
|---|---|---|
| `ink` on `mint` | 11.3 | Use for all text on mint |
| `ink` on `mint-600` | 8.2 | Fine |
| White on `mint` | 1.7 | Never |
| Kiro purple `#9046FF` on `bg` | 3.95 | Fails AA; purple is never text |
| `line-divider` on `bg` | 2.25 | Decorative lines only |

### 2.3 Rules

- Mint appears on one phrase per post (the payoff word), plus check icons, the eyebrow bar, the CTA bar, the QR card and cells.
- Use `mint-600` instead of `mint` for any filled area bigger than about two cells, such as the base of a pixel glyph.
- No other accent colours. Purple, orange, blue and magenta are not brand colours.
- Never pure black, never white on mint.

### 2.4 Partner colours

Partner brand colours appear only inside the partner's own logo, logo tile or plate. They never become text, cells or backgrounds. Examples: Kiro purple stays inside the Kiro app tile, ABHI navy and teal stay inside the white ABHI tile, Ranchers red and gold stay inside their dark tile.

### 2.5 Effects

| Effect | Spec | Where |
|---|---|---|
| Gradient | `linear-gradient(135deg, #1EE37B 0%, #14B8A6 100%)` | Filled cells only |
| Text glow | `text-shadow: 0 0 48px rgba(30, 227, 123, 0.30)` | The mint payoff phrase |
| Background glow | Radial mint: 16% at the centre, 5% at 35%, transparent from 62% | Behind the cell field, partly off-canvas |
| Texture | 1 px lines in `texture`, spaced at half a module (45 px or 60 px), faded out with a radial mask | Full background |
| Card glow | `box-shadow: 0 0 60px rgba(30, 227, 123, 0.18)` | QR card only |

---

## Part 3. Typography

### 3.1 Fonts

| Font | Use | Weights | Source |
|---|---|---|---|
| **Noto Sans** | Everything except data | 300 light, 400 regular, 600 semibold, 700 bold, 800 extrabold | [Google Fonts](https://fonts.google.com/noto/specimen/Noto+Sans), SIL OFL 1.1 |
| **Source Code Pro** | Data: dates, times, venues, links, agenda times | 400 regular, 700 bold | [Google Fonts](https://fonts.google.com/specimen/Source+Code+Pro), SIL OFL 1.1 |

The toolkit expects Noto Sans installed on the machine and loads Source Code Pro from `poster/fonts/`.

### 3.2 Type scale

Sizes are defined at scale 1 and multiplied by the format's scale factor `s` ([4.1](#41-formats)).

| Role | Weight and style | Base size (s = 1) | 1:1 and 4:5 (s = 0.85) | 9:16 (s = 0.95) |
|---|---|---|---|---|
| Display (the hook) | 800, line height 0.95, tracking −3% | 128 px | 109 px (series posts use 112) | 136 px (set directly) |
| Title | 700, line height 1.0, tracking −2% | 80 px | 68 px | 76 px |
| Heading | 700, line height 1.12, tracking −1% | 48 px | 41 px | 46 px |
| Body | 400, line height 1.4, `text-2` | 30 px | 26 px | 29 px |
| Label and eyebrow | 600, CAPS, tracking +20%, `text-2` | 24 px | 20 px | 23 px |
| Check item | 600, CAPS, tracking +8% | 26 px | 22 px | 25 px |
| Data value | Source Code Pro 700 | 30 px | 26 px (27 in series stacks) | 29 px |
| Data key | Source Code Pro 400, CAPS, `text-3` | 24 px | 20 px | 23 px |

The 16:9 flagship sets its display line at 170 px, with a 64 px light (300) line above it.

### 3.3 Rules

- **Three levels per post:** hook, supporting line, details. Each level is at least about 1.6 times the next (display 128 to heading 48 is 2.7 times; heading 48 to body 30 is 1.6 times).
- **Minimum size:** 20 px for any running text on a 1080 px wide canvas. Two exceptions: the group name inside the logo lockup (16 px, part of the logo) and tags (17 px bold caps).
- **Tracking:** tighten display type (−3% to −4%), widen labels (+20%).
- **Case:** sentence case for headlines and body; CAPS only for labels, eyebrows, check items, pills and tags.
- **Highlight:** the payoff word gets `mint` and the text glow ("Join the **club.**", "Community **Day**", "Build with **Kiro**"). Never highlight filler words.
- **Monospace only for data,** never for headlines or sentences.

### 3.4 Copy conventions

| Item | Format | Example |
|---|---|---|
| Date | Short weekday, day, short month, year. No commas, no ordinals | `Sat 12 Dec 2026` |
| Time on posters | 12-hour, en dash, one AM/PM | `2:00–5:00 PM` |
| Time in agendas | 24-hour, en dash | `09:00–09:45` |
| Venue | Building on the first line; area and city on the second | `ABHI Head Office` / `D-12 Markaz, Islamabad` |
| Link | No `https://`, lower case | `luma.com/julzfohj` |
| Eyebrow | `Event · Role` or `Category · Level`, under 40 characters | `AI Hackathon · Venue sponsor` |
| Headline | 2 to 5 words; end with a period when it's a statement | `Fuelled by Ranchers.` |
| CTA | Verb first | `Apply now`, `Register now`, `Save your seat`, `Scan to apply` |
| Numbers | Numerals | `12 talks`, `48 hrs` |
| Spelling | British with -ize (Oxford) | organized, fuelled, centre |

---

## Part 4. Layout

### 4.1 Formats

One module (`--m`) per format. Cells, margins and the background texture (half a module) all derive from it.

| Format | Size | Module | Grid | Side margin | Type scale `s` | Use |
|---|---|---|---|---|---|---|
| Square 1:1 | 1080×1080 | 90 px | 12×12 | 90 px | 0.85 | Instagram and LinkedIn feed posts, event series |
| Portrait 4:5 | 1080×1350 | 90 px | 12×15 | 90 px | 0.85 | Instagram feed (largest feed size), LinkedIn |
| Story 9:16 | 1080×1920 | 120 px | 9×16 | 90 px | 0.95 | Instagram stories, reminders |
| Landscape 16:9 | 1920×1080 | 120 px | 16×9 | 96 px | 1.00 | Screens, slides, banners, flagship key visuals |

### 4.2 Safe zones and crops

| Where | What happens | Rule |
|---|---|---|
| Instagram profile grid, 4:5 post | Shown as a 3:4 tile, about 34 px cut from each side | The 90 px margin covers it |
| Instagram profile grid, 1:1 post | Shown as a 3:4 tile, about 135 px cut from each side | The feed view is uncropped. If the grid matters, keep the hook inside x 135 to 945, or post 4:5 on Instagram and 1:1 on LinkedIn |
| Instagram story | App controls cover the top and bottom | No text or logos in the top 270 px or bottom 340 px. Cells may bleed into these bands |
| Instagram carousel | Every slide takes the first slide's ratio | Keep one format per carousel |
| All formats | Edges | Cells may bleed off any edge. Text never does. `check.js` enforces a hard floor of 6% of the short side (65 px); the design margin is 90 px |

### 4.3 Cells

Cells are the signature element. They are drawn with `cells.js` in module coordinates.

| Kind | Look | Code |
|---|---|---|
| Outlined field | A block of 1.5 px `line-cell` squares | `Cells.outline(col, row, w, h)` |
| Fill | Solid `mint`, `mint-600`, `teal`, gradient or `surface-1` square | `Cells.fill(col, row, w, h, kind)` |
| Pixel glyph | Fills that draw a simple icon | `Cells.glyph(col, row, rows)` |

Rules:
- Cells sit on whole modules. Never place one at a fractional position or size.
- **Without a glyph:** 3 to 12 fills. Flagship edge strips use up to 12.
- **With a glyph:** one glyph plus at most 3 accent fills. The glyph is at most 7×7 cells, and its outlined field covers at most 25% of the canvas.
- **Corner cluster:** 1 to 4 cells in the corner opposite the main cell field, one of them gradient.
- **Edge strips:** flagship posters only, two outlined columns on each side with scattered fills.
- **No text on cells.** Text on mint only appears in the CTA bar, tags and the QR card.

### 4.4 Pixel glyph library

Legend for `Cells.glyph`: `X` mint, `D` mint-600, `T` teal, `G` gradient, `S` surface, `o` outline, `.` empty.

```text
Deploy arrow (workshops,     Hourglass (deadlines,       Kiro ghost (Kiro events)
deploy, launch)              countdowns)
..X..                        XXXXX                       .XXXX.
.XXX.                        .XXX.                       XXXXXX
XXXXX                        ..G..                       XX.X.X
..G..                        .TTT.                       XX.X.X
..G..                        DDDDD                       XXXXXX
DDDDD                                                    X.XX.X
```

Making a new glyph: draw it on a 5×5 to 7×7 grid, keep the silhouette readable in under a second, use `mint-600` for the heaviest row, and test it at full poster size before using it. A first attempt at a cloud glyph read as a staircase and was dropped.

---

## Part 5. Components

All sizes are at scale 1. Multiply by `s` unless the size is marked "fixed". Class names refer to `tokens.css` (Appendix A).

| Component | Spec | Rules |
|---|---|---|
| **Logo lockup** (`.lockup`) | AWS logo 92 px wide, 1.5×56 px `line-divider` bar, chip mark 56 px, group name 19 px weight 500 CAPS +12% tracking in two lines, "MYU" in mint; gaps 28 px | Top-left at x 90, y 78 on 1080 px formats; centred on flagship. Clear space on all sides: the height of the chip mark |
| **Lockup variants** | Full (AWS, bar, mark, name); AWS + mark (when an "Organized by" footer names the group); mark + name (when AWS sits in the sponsor row) | Each logo appears once per post |
| **Eyebrow** (`.eyebrow`) | 6 px mint bar, 1.25 em tall, then a label in CAPS | Directly above the hook. Centred version (`.eyebrow.center`) drops the bar |
| **Hook** | Display, title or heading; payoff word in `.hl` | One hook per post |
| **Check list** (`.checks`, `.check`) | 40 px mint circle with an ink check; CAPS label 26 px; row version separated by 1.5 px dividers with 32 px spacing | 2 to 4 items |
| **Pill** (`.pill`) | 2 px `text-1` outline, full radius, padding 16×32 px, CAPS label 24 px, optional divider | One per post. Edition or venue |
| **Meta strip** (`.meta`) | Mono key/value pairs between two hairlines; key 24 px `text-3` CAPS, value 30 px bold; 48 px gap | Full content width. Date, time, venue |
| **Details stack** (`.stack`, fixed sizes) | Mono rows between hairlines; key 20 px, value 27 px bold; 15 px row padding, or equal-height rows when aligned to a tile | Narrow columns in 1:1 series posts |
| **Agenda table** (fixed sizes) | Time column 210 px, mono 24 px bold `text-2`; item 34 px bold; detail 24 px `text-2`; 20 px row padding; hairlines | One key row: `surface-1` background, 6 px mint left bar, mint time |
| **Tag** (`.tag`, fixed) | Mint chip, ink text 17 px weight 800 CAPS +12%, radius 6 px, padding 3×12 px | One per post: LIVE, NEW, FULL |
| **CTA bar** (`.cta`) | Mint block, height 96 px, ink text; action in Noto Sans 800 36 px on the left, link in Source Code Pro 700 28 px on the right; 36 px side padding | At the bottom of the content. 1:1 series: 84 px tall, 30 px and 23 px text |
| **QR card** (`.tile.qr`, fixed) | 300 px wide mint card, radius 18 px, padding 18 px (24 px at the bottom); QR image 264 px; "SCAN TO APPLY" 22 px weight 800 +16%; link in mono 20 px bold; card glow | See Part 8 |
| **Sponsor tile** (`.tile`, fixed) | 340×340 px, radius 18 px. White tile for logos made for light backgrounds (34 px side padding). Dark tile `#1A1A1A` with a 1.5 px `line-cell` border for logos that bring their own dark background (logo fills the tile) | One sponsor per spotlight post |
| **Tile label** (`.tile-label`, fixed) | CAPS 20 px weight 600 +20% `text-3`, centred, 42 px above the tile | "FOOD SPONSOR", "VENUE SPONSOR" |
| **Sponsor row** (`.sponsors`, fixed) | Hairline on top, 24 px above the logos; label on the left; logos on the right, 28 px apart, separated by 1.5×44 px dividers | Logos at equal visual height (about 44 px). Light-background logos sit on a white plate (radius 10 px, padding 8×14 px) |
| **Footer** | "ORGANIZED BY" label 20 px CAPS `text-3`, then the name 24 px bold | Information posts |
| **Texture and glow** (`.texture`, `.glow`) | See 2.5 | Every post |

---

## Part 6. Templates

Every template exists as a working HTML file in Appendix A. To make a new post, copy the closest one, change the words, move the cells, and render. Coordinates below are measured by `check.js` on the reference files (x across, y down, in px).

### 6.1 Poster types

| Type | Background | Alignment | Hero | Ends with | Reference file |
|---|---|---|---|---|---|
| **Announcement** (workshops, recruitment) | `bg` + texture | Left | Pixel glyph in an outlined field | Meta strip + CTA bar | `poster/v2/sample-1-workshop-4x5.html` |
| **Flagship** (Community Day, re:Invent watch party) | `bg-deep` | Centred | Edge strips, display at full size | Mono date line | `poster/v2/sample-2-flagship-16x9.html` |
| **Information** (agenda, speakers, results) | `bg` | Left | Table or list | "Organized by" footer | `poster/v2/sample-3-agenda-4x5.html` |
| **Story** (reminders, countdowns) | `bg` | Left | Glyph in the top half | CTA bar above the bottom UI band | `poster/v2/sample-4-story-9x16.html` |
| **Series announcement 1:1** (event + QR) | `bg` + texture | Left | QR card | Sponsor row | `poster/hackathon/post-1-announcement-1x1.html` |
| **Sponsor spotlight 1:1** | `bg` + texture | Left | Sponsor tile | CTA bar | `poster/hackathon/post-2-food-sponsor-1x1.html`, `post-3-venue-sponsor-1x1.html` |

### 6.2 Announcement, 4:5 (1080×1350)

```text
┌──────────────────────────────────────┐ 0
│ aws | ▣ AWS STUDENT     ┌┬┬┬┬┬┬┐     │ 78   lockup
│          BUILDER GROUP  │ glyph  │     │      outlined field: cols 5-11, rows 0-5
│                         │ field  │     │
│                         └┴┴┴┴┴┴┘     │
│ ▌ HANDS-ON WORKSHOP · BEGINNER        │ 610  eyebrow
│ Cloud 101                             │      display
│ Deploy your first website …           │      heading, payoff in mint
│ ✓ BEGINNER  | ✓ LAPTOP  | ✓ SWAG      │ 951  check row
│ DATE        TIME         VENUE        │ 1035 meta strip (mono)
│ Register now          asbg-myu.dev/…  │ 1172 CTA bar (to 1254)
│▣▢                                     │      corner cluster
└──────────────────────────────────────┘ 1350
```

Limits: hook up to 12 characters per line at display size; heading up to two lines; 3 check items.

### 6.3 Flagship, 16:9 (1920×1080)

```text
┌──┬──────────────────────────────────────────┬──┐ 0
│▣ │        aws | ▣ AWS STUDENT BUILDER GROUP   │ ▣│ 110  lockup, centred
│ ▣│     FLAGSHIP EVENT · SECOND EDITION        │  │ 296  content block starts
│▣ │                  AWS                        │▣ │      64 px light line
│  │          Community Day                      │ ▣│      170 px display, one line
│ ▣│     ( MYU 2027 | MAIN AUDITORIUM )          │▣ │      pill
│▣ │  ✓ FREE ENTRY | ✓ 12 TALKS | ✓ 3 WORKSHOPS   │  │      check row
│  │      SAT 20 MAR 2027 // 9:00 AM – 5:00 PM   │ ▣│ 900  mono date line
└──┴──────────────────────────────────────────┴──┘ 1080
  edge strips: cols 0-1 and 14-15, scattered fills
```

Limits: the display line must fit on one line (`white-space: nowrap`); up to 4 check items.

### 6.4 Information (agenda), 4:5 (1080×1350)

```text
┌──────────────────────────────────────┐ 0
│ aws | ▣                ┌┬┬┲━┓        │ 78   lockup: AWS + mark
│                        └┴┴┺━┛        │      cells: 4x2 field top-right
│ ▌ AWS COMMUNITY DAY MYU 2027          │ 196  eyebrow
│ Event Agenda                          │      title, payoff in mint
│ Sat 20 Mar 2027 · Main Auditorium …   │      mono subline
│ ───────────────────────────────────── │ 418  table starts
│ 09:00–09:45   Check-in and breakfast  │
│ ▌10:30–13:00  Builder tracks  LIVE    │      key row: surface-1, mint bar
│ …                                     │
│ ───────────────────────────────────── │ 1144 table ends
│      ORGANIZED BY                     │ 1212 footer, x 180 (clears corner cell)
│▣     AWS Student Builder Group MYU    │
└──────────────────────────────────────┘ 1350
```

Limits: up to 7 rows with up to 3 detail lines in total; one key row.

### 6.5 Story, 9:16 (1080×1920)

```text
┌──────────────────────────┐ 0
│   (UI band, no text)  ▢  │ 270
│ aws | ▣ AWS STUDENT…  ▣  │ 282  lockup, just below the band
│  ┌┬┬┬┬┬┬┐                │      outlined field: cols 1-7, rows 3-7
│  │ glyph │               │      hourglass
│  └┴┴┴┴┴┴┘                │ 960
│ ▌ CLOUD 101 · SAT 16 JAN  │ 1036 eyebrow
│ 48 hrs left.             │      display 136 px, one line
│ Registrations close …    │      heading
│ Only 12 seats are left…  │      body
│ Save your seat  link in bio │ 1468 CTA bar (to 1559)
│   (UI band, no text)     │ 1580
│▣▢                        │
└──────────────────────────┘ 1920
```

Limits: display up to about 12 characters; keep the CTA's bottom above y 1580.

### 6.6 Series announcement with QR, 1:1 (1080×1080)

```text
┌──────────────────────────────────────┐ 0
│ ▣ AWS STUDENT            ┌┬┲━━┓      │ 78   lockup: mark + name (AWS is a sponsor)
│   BUILDER GROUP MYU      └┲┹┴┴┘      │
│ ▌ APPLICATIONS OPEN                   │ 214  eyebrow
│ AI Hackathon                          │      display 112 px
│ Build with Kiro                       │ 440  heading, payoff in mint
│ ─────────────────────  ┌──────────┐   │ 506  details stack | QR card
│ DATE  Sat 12 Dec 2026  │  QR 264  │   │      equal-height rows
│ VENUE ABHI Head Office │ SCAN TO  │   │
│ TEAMS Solo or up to 4  │  APPLY   │   │
│ ─────────────────────  └──────────┘   │ 878
│ OFFICIAL SPONSORS   Kiro | aws | ABHI │ 909  sponsor row (to 990)
│▣                                      │      corner cell
└──────────────────────────────────────┘ 1080
  details: x 90-630 · QR card: x 690-990
```

### 6.7 Sponsor spotlight, 1:1 (1080×1080)

```text
┌──────────────────────────────────────┐ 0
│ aws | ▣ AWS STUDENT      ┌┬┬┲┓       │ 78   full lockup
│          BUILDER GROUP   ┺┹┴┴┘       │
│ ▌ AI HACKATHON · FOOD SPONSOR         │ 214  eyebrow: Event · Role
│ Fuelled by                            │      display 112 px, two lines
│ Ranchers.                             │      payoff in mint
│ Every builder eats well …             │ 531  body
│                         FOOD SPONSOR  │ 556  tile label
│ ───────────────────   ┌───────────┐   │ 598  details | sponsor tile
│ DATE  …               │  340×340  │   │
│ VENUE …               │   logo    │   │
│ ───────────────────   │           │   │
│ Apply now  luma.com/… │           │   │
│                       └───────────┘   │ 938  CTA bottom = tile bottom
│▣                                      │
└──────────────────────────────────────┘ 1080
  details: x 90-590 · tile: x 650-990, y 598-938
```

Headline formula: "Fuelled by **[Sponsor].**" for food, "Hosted at **[Sponsor].**" for venue, "Powered by **[Sponsor].**" for tech partners.

---

## Part 7. Logos and partners

### 7.1 Our chip mark

The mark is a square ring with three teeth on each side, built on a 9×9 grid, always in `mint` on a dark background.

```text
. . X . X . X . .
. . X X X X X . .
X X . . . . . X X
. X . . . . . X .
X X . . . . . X X
. X . . . . . X .
X X . . . . . X X
. . X X X X X . .
. . X . X . X . .
```

- Minimum size: 40 px on a 1080 px canvas (the lockup uses 48 px).
- The group name sits to the right in two lines, "AWS STUDENT / BUILDER GROUP", with "MYU" in mint below.
- Never recolour, rotate, outline or add effects to the mark.

### 7.2 Partner logos

| Partner | How to show it |
|---|---|
| **AWS** | Official file only. Never alter or recolour it. On dark backgrounds use the white version with no box. Follow the [AWS Trademark Guidelines](https://aws.amazon.com/trademark-guidelines/) and check co-branded posts with your AWS community contact |
| **Kiro** | Official app tile (white ghost on purple), unchanged, with the word "Kiro" beside it in `text-1` |
| **Light-background logos** (example: ABHI Microfinance Bank) | Full colour on a white tile or white plate |
| **Logos with their own dark background** (example: Ranchers) | Full colour on their own background, or on the `#1A1A1A` dark tile |
| **Any partner** | Official file only; never recolour to mint; their colours stay inside their tile; equal visual height in sponsor rows |

### 7.3 Asset files

| File in `poster/assets/` | Status in this document |
|---|---|
| `asbg-myu-mark.svg` | Included (our mark) |
| `aws-logo.svg` | Placeholder redrawing. Replace with the official file |
| `kiro-logo.svg` | Placeholder redrawing. Replace with the official file |
| `abhi-logo.svg` | Placeholder redrawing. Replace with the official file |
| `ranchers-logo.png` | Not included. Add the official file; post 2 picks it up automatically |

### 7.4 Placeholder policy

- Placeholders are marked with a `PLACEHOLDER` comment inside the SVG.
- Never publish a redrawn partner logo.
- If an official file is missing, leave the slot empty, say so, and publish only after the file is in place.

---

## Part 8. QR codes

### 8.1 Spec

| Property | Value |
|---|---|
| Content | The shortest working link, ASCII only. Up to 26 characters gives version 2 (25×25 modules) |
| Error correction | Level M |
| Quiet zone | 4 modules on every side, in mint, part of the card |
| Colours | Mint field `#1EE37B`, ink modules `#0A0F10` (11.3:1) |
| Finder and alignment patterns | Solid, so phones lock on fast |
| Data modules | Squares inset 8% on each side, echoing the grid cells |
| Size on a 1080 px canvas | 264 px for version 2 (8 px per module). Never under 7 px per module |
| Caption | "SCAN TO APPLY" (or another verb) and the link in mono below the code, so people without a camera can type it |

Longer links make bigger codes: `make-qr.js` prints the version and the display size to use, and warns above version 3. Use a short link instead of shrinking the modules.

### 8.2 Make and verify

```bash
node poster/qr/make-qr.js "https://luma.com/julzfohj" poster/hackathon/qr-luma.svg
node poster/qr/verify-qr.js poster/hackathon/post-1-announcement-1x1.html 1080 1080 "https://luma.com/julzfohj"
```

`verify-qr.js` renders the finished poster, screenshots it as PNG and as a JPEG at quality 60 (similar to social-media compression), reads every module from the screenshot and decodes it with a Reed-Solomon check. It must print `MATCH` for both and `PASS`. It supports versions 1 to 6. Still scan the final post with a phone before publishing.

---

## Part 9. Production workflow

### 9.1 Toolkit layout

```text
ASBG-MYU-Design-Language.md     this file
.kiro/steering/
  asbg-myu-design-language.md   rules Kiro loads in every session (Appendix B)
poster/
  render.js                     HTML -> PNG
  check.js                      layout and font QA
  lib/browser.js                finds Playwright and Chromium, launches headless
  qr/encode.js                  QR matrix (uses the QR library bundled with npm)
  qr/make-qr.js                 styled QR SVG
  qr/verify-qr.js               decodes the QR from the finished poster
  v2/tokens.css                 colours, type scale, components
  v2/cells.js                   draws cells on the module grid
  v2/sample-*.html              reference templates (4:5, 16:9, 4:5, 9:16)
  hackathon/series.css          1:1 series layout
  hackathon/post-*.html         1:1 series templates (announcement + QR, sponsor spotlight)
  assets/                       logos (official files go here)
  fonts/                        SourceCodePro-Regular.ttf, SourceCodePro-Bold.ttf
```

For a new event, copy `poster/hackathon/` to `poster/<event-name>/` and edit the copies. Templates link to `../v2/tokens.css`, `../v2/cells.js` and `../assets/`, so keep the folder one level below `poster/`.

### 9.2 Making a post

1. **Write the copy first:** hook (2 to 5 words), payoff word, supporting line, details, action. Follow [3.4](#34-copy-conventions).
2. **Pick the template** from [6.1](#61-poster-types) and copy it.
3. **Set the format** on `.poster`: `--w`, `--h`, `--m` and `--s` from [4.1](#41-formats).
4. **Place the cells** in the `<script>` block with `Cells.outline`, `Cells.fill` and `Cells.glyph`, following [4.3](#43-cells).
5. **Render:** `node poster/render.js <file.html> <file.png> <width> <height>`.
6. **Check:** `node poster/check.js <file.html> <width> <height>` (add `story` for 9:16). It must print `PASS`.
7. **QR posts:** run `verify-qr.js` ([8.2](#82-make-and-verify)).
8. **Look at the PNG** at full size and at phone size. Fix anything that looks crowded even if the check passes.
9. **Run the checklist** in [9.6](#96-pre-publish-checklist).

### 9.3 Commands

| Task | Command |
|---|---|
| Render | `node poster/render.js <in.html> <out.png> <width> <height>` |
| Layout and font check | `node poster/check.js <in.html> <width> <height> [story]` |
| Make a QR code | `node poster/qr/make-qr.js "<link>" <out.svg>` |
| Verify a QR code | `node poster/qr/verify-qr.js <poster.html> <width> <height> "<link>" [selector]` |
| Rebuild the toolkit | The one-line command in [0.5](#05-rebuild-and-test-the-toolkit) |
| Use a specific browser | Set `CHROME_PATH=/path/to/chrome` before any command |

### 9.4 Export and publishing

- **File names:** `<event>/post-<n>-<slug>-<ratio>.png`, for example `hackathon/post-2-food-sponsor-1x1.png`.
- **Export:** PNG, sRGB, 1080 px wide (1920 px for 16:9). Instagram stores feed images at most 1080 px wide.
- **Instagram:** use 1:1 or 4:5 in the feed and 9:16 for stories. Links in captions aren't clickable, so say "link in bio" and keep the QR card on the post.
- **LinkedIn:** 1:1 and 4:5 show fully in the feed. Links in the post text are clickable; put the registration link in the first line.
- **Alt text:** both platforms let you add alt text when posting. Write the hook, date, venue and link, for example: "AI Hackathon, Build with Kiro. Saturday 12 December 2026 at ABHI Head Office, D-12 Markaz, Islamabad. Apply at luma.com/julzfohj."
- **Caption template:**

```text
[Hook as a sentence.] [One line on what people get.]

📅 [Sat 12 Dec 2026]
📍 [ABHI Head Office, D-12 Markaz, Islamabad]
🔗 Apply: [luma.com/julzfohj]

Organized by AWS Student Builder Group MYU · Sponsored by [Kiro, AWS, ABHI Microfinance Bank]
#AWS #Kiro #[event tag]
```

### 9.5 Kiro Web limits and workarounds

| Limit | Workaround |
|---|---|
| Files attached in chat are visible to the agent as images but are not saved into the workspace | Put logos, fonts and photos in the connected GitHub repository ([0.2](#02-option-a-kiro-web-with-a-github-repository-recommended)) |
| The Files tab in the side panel is read-only and downloads one file at a time | Ask Kiro to push to the repository, or download files one by one |
| Sandbox internet can be limited to repository traffic | Change **Settings > Environments > Internet access** if Kiro must download something ([docs](https://kiro.dev/docs/web/sandbox/internet-access.md)) |
| The home folder may be read-only, which crashes Chromium | `lib/browser.js` points Chromium at the temp folder automatically |
| An image preview can show an older render of a file | Render to a new file name, check it, then rename it |

### 9.6 Pre-publish checklist

1. One mint phrase only, plus icons, the eyebrow bar, the CTA bar or QR card, and cells.
2. Three text levels, each clearly bigger than the next. No running text under 20 px on a 1080 px canvas.
3. Dates, times, venues and links in Source Code Pro, written as in [3.4](#34-copy-conventions).
4. Every colour is a token from [2.1](#21-colour-tokens). No white text on mint, no pure black.
5. Cells sit on whole modules; glyph rules from [4.3](#43-cells) are met.
6. `check.js` prints `PASS` (no overlaps, margins kept, story bands clear, fonts present).
7. QR posts: `verify-qr.js` prints `PASS`, and a phone scan opens the right page.
8. Every logo is the official file, appears once, and keeps its own colours inside its tile.
9. The post ends with an action and says where to act.
10. Event details are confirmed by the organizers; anything assumed is flagged.
11. Spelling and names checked: sponsor names exactly as the sponsor writes them.
12. Alt text and caption are written.

---

## Part 10. Governance

### 10.1 Changelog

| Version | Date | Changes |
|---|---|---|
| v1 | 29 Nov 2026 | Language derived from the inspiration posters: dark navy grid, white type, purple accent, corner cells, three poster types |
| v2 | 30 Nov 2026 | Audit and research. Mint became the only signal colour; measured contrast; one module per format; three-level type scale with 1.6× steps; Source Code Pro for data; mint-to-teal gradient; CTA bar; format specs and safe zones; logo rules; `tokens.css`, `cells.js`, `check.js` |
| v2.1 | 1 Dec 2026 | 1:1 format and the event-series templates; QR card and QR spec with automatic verification; sponsor tile, tile label, sponsor row and details stack; "each logo once per post"; partner colours stay in their tile; empty slot instead of stand-in logos; copy conventions; minimum-size and cell-count rules clarified; Instagram 1:1 grid crop; portable toolkit (finds Playwright and Chromium itself, checks fonts, measures every text line and painted box) |

### 10.2 Decisions

| Decision | Reason |
|---|---|
| Mint is the only signal colour | It is the colour of our logo. With purple as a second accent, v1 posters drifted between two brands |
| Tinted near-black, never `#000` | Pure black makes white text glow (halation), which is worse for people with astigmatism |
| Dark ink on mint | White on mint measures 1.7:1, far below WCAG AA |
| Noto Sans | Free, very complete, already used in our inspiration agenda poster, and installed on Kiro sandboxes |
| Source Code Pro for data only | Keeps the "code" feel of the grid card while headlines stay easy to read |
| One module per format | In v1, cells, margins and texture used different sizes and never lined up |
| Three text levels, about 1.6× apart | Similar sizes make readers' eyes stall; v1 had four sizes within 8 px of each other |
| Empty logo slot instead of a stand-in | A redrawn partner logo misrepresents their brand |
| Self-checking toolkit | Overlaps, a missing font or a broken QR code are easy to miss by eye and costly once posted |

### 10.3 Changing the system

1. Discuss the change with the design lead and note the reason in 10.2.
2. Edit this file: the rule in Parts 1 to 8, and the matching code in Appendix A.
3. Rebuild the toolkit from this file ([0.5](#05-rebuild-and-test-the-toolkit)), re-render all seven reference posters, and run `check.js` on each.
4. Bump the version at the top and add a line to 10.1.
5. Commit the file and the rebuilt toolkit together.

In Appendix A, every file starts with a marker line `<!-- file: path/to/file -->` directly above its code block. The rebuild command uses these markers, so keep them when editing.

### 10.4 Research sources

Checked 29 to 30 November 2026. Content was rephrased for compliance with licensing restrictions.

- **Contrast:** WCAG 2.2 AA asks for 4.5:1 for normal text and 3:1 for large text ([WebAIM](https://webaim.org/articles/contrast/), [Web2Generators](https://www.web2generators.com/blog/design-an-accessible-color-system-contrast-states-dark-mode-and-css-tokens/)).
- **Dark design:** pure black causes halation; use tinted surfaces and calmer accents ([Prototypr](https://blog.prototypr.io/dark-mode-done-right-and-why-most-apps-get-it-wrong-a75f90aab30a), [superdesign.dev](https://superdesign.dev/styles/dark-mode)).
- **Hierarchy:** three levels, each at least about 1.6× the next ([4over4](https://www.4over4.com/guide/poster-typography-design-tips-for-eye-catching-prints)); hook, body, CTA on mobile ([usevisuals](https://usevisuals.com/blog/typography-hierarchy-social-media-posts)).
- **Instagram sizes:** 1080×1350 feed, 1080×1920 stories ([creatorflow](https://creatorflow.so/blog/instagram-post-size-guide/)); the profile grid previews at 3:4, trimming about 34 px per side from 4:5 and 135 px per side from 1:1 ([fooh](https://fooh.com/tools/safe-zones/instagram-grid)).
- **Story safe zones:** about 250 px top and 340 px bottom ([Coinis](https://www.coinis.com/how-to/best-way-to-design-instagram-story-ad)); Meta's ads guide gives about 14% top and 35% bottom ([xo3d](https://labs.xo3d.co.uk/instagram-story-dimensions/)).
- **LinkedIn sizes:** 1080×1350 portrait, 1080×1080 square, 1200×627 link previews ([postplanify](https://postplanify.com/blog/linkedin-image-size), [sendible](https://sendible.com/insights/linkedin-post-size)).
- **AWS marks:** don't alter the AWS logo, including its colour ([AWS re:Post](https://repost.aws/questions/QUTD9WyXXSRgyNLs-ZUoM1Kg/can-i-use-the-aws-logo-on-my-s3-static-website), [AWS Trademark Guidelines](https://aws.amazon.com/trademark-guidelines/)).
- **Kiro setup:** [steering](https://kiro.dev/docs/steering), [Kiro Web setup](https://kiro.dev/docs/web/setup.md), [GitHub](https://kiro.dev/docs/web/github.md), [Configuration Sync](https://kiro.dev/docs/web/cloud-configuration.md), [internet access](https://kiro.dev/docs/web/sandbox/internet-access.md).

---

## Appendix A: Toolkit source

Every block below is a complete file. The rebuild command in [0.5](#05-rebuild-and-test-the-toolkit) writes each one to the path in its heading.

### A.1 Design system

#### `poster/v2/tokens.css`

Colours, type scale and components. Every poster links this file.

<!-- file: poster/v2/tokens.css -->
````css
/* ASBG MYU design language v2 — shared tokens and components.
   Every poster sets --w, --h, --m (module) and --s (type scale) on .poster. */

@font-face { font-family: "Source Code Pro"; src: url("../fonts/SourceCodePro-Regular.ttf"); font-weight: 400; }
@font-face { font-family: "Source Code Pro"; src: url("../fonts/SourceCodePro-Bold.ttf"); font-weight: 700; }

:root {
  /* surfaces (green-tinted neutrals, never pure black) */
  --bg: #0F1517;
  --bg-deep: #0A0F10;
  --surface-1: #151D1F;
  --surface-2: #1B2527;
  /* lines */
  --line-cell: #2A3735;
  --line-divider: #44524F;
  --texture: rgba(68, 90, 87, 0.30);
  /* text (all pass WCAG AA 4.5:1 on every surface) */
  --text-1: #F2F5F4;
  --text-2: #B3BFBC;
  --text-3: #8C9A97;
  /* signal */
  --mint: #1EE37B;
  --mint-600: #19C26A;
  --teal: #14B8A6;
  --ink: #0A0F10;            /* the only text colour allowed on mint */
  --grad: linear-gradient(135deg, #1EE37B 0%, #14B8A6 100%);
  --glow: 0 0 48px rgba(30, 227, 123, 0.30);
  /* type */
  --font-sans: "Noto Sans", sans-serif;
  --font-mono: "Source Code Pro", monospace;
}

* { margin: 0; padding: 0; box-sizing: border-box; }
html, body { background: #000; }

.poster {
  position: relative; overflow: hidden;
  width: var(--w); height: var(--h);
  background: var(--bg); color: var(--text-1);
  font-family: var(--font-sans);
}
.poster.deep { background: var(--bg-deep); }
.abs { position: absolute; }

/* ---------- atmosphere ---------- */
.texture {
  position: absolute; inset: 0;
  background-image:
    linear-gradient(var(--texture) 1px, transparent 1px),
    linear-gradient(90deg, var(--texture) 1px, transparent 1px);
  background-size: calc(var(--m) / 2) calc(var(--m) / 2);
  background-position: -0.5px -0.5px;
  -webkit-mask-image: radial-gradient(ellipse 80% 80% at var(--tx, 70%) var(--ty, 40%), #000 20%, transparent 100%);
}
.glow {
  position: absolute; border-radius: 50%;
  background: radial-gradient(circle, rgba(30,227,123,0.16) 0%, rgba(30,227,123,0.05) 35%, transparent 62%);
}

/* ---------- cells (drawn by cells.js on the module grid) ---------- */
.cells { position: absolute; inset: 0; }
.cell { position: absolute; }
.cell.o { border: 1.5px solid var(--line-cell); }
.cell.mint { background: var(--mint); }
.cell.mint-600 { background: var(--mint-600); }
.cell.teal { background: var(--teal); }
.cell.grad { background: var(--grad); }
.cell.surface { background: var(--surface-1); }

/* ---------- type: three levels per poster, each ~1.6x the next ---------- */
.t-display { font-size: calc(128px * var(--s)); font-weight: 800; line-height: 0.95; letter-spacing: -0.03em; }
.t-title   { font-size: calc(80px * var(--s));  font-weight: 700; line-height: 1.0;  letter-spacing: -0.02em; }
.t-heading { font-size: calc(48px * var(--s));  font-weight: 700; line-height: 1.12; letter-spacing: -0.01em; }
.t-body    { font-size: calc(30px * var(--s));  font-weight: 400; line-height: 1.4;  color: var(--text-2); }
.t-label   { font-size: calc(24px * var(--s));  font-weight: 600; letter-spacing: 0.2em; text-transform: uppercase; color: var(--text-2); }
.t-mono    { font-family: var(--font-mono); letter-spacing: 0; }
.hl { color: var(--mint); text-shadow: var(--glow); }
.strong { color: var(--text-1); font-weight: 600; }

.eyebrow { display: flex; align-items: center; gap: calc(16px * var(--s)); }
.eyebrow::before { content: ""; width: calc(6px * var(--s)); height: 1.25em; background: var(--mint); border-radius: 2px; flex: none; }
.eyebrow.center { justify-content: center; }
.eyebrow.center::before { display: none; }

/* ---------- logo lockup ---------- */
.lockup { display: flex; align-items: center; gap: calc(28px * var(--s)); }
.lockup .aws { width: calc(92px * var(--s)); height: auto; }
.lockup .vbar { width: 1.5px; height: calc(56px * var(--s)); background: var(--line-divider); }
.lockup .mark { width: calc(56px * var(--s)); height: calc(56px * var(--s)); }
.lockup .org { font-size: calc(19px * var(--s)); font-weight: 500; letter-spacing: 0.12em; line-height: 1.25; text-transform: uppercase; }
.lockup .org span { display: block; color: var(--mint); margin-top: 2px; }

/* ---------- check list ---------- */
.checks { display: flex; flex-direction: column; gap: calc(22px * var(--s)); }
.checks.row { flex-direction: row; align-items: center; gap: 0; }
.checks.row .check + .check { border-left: 1.5px solid var(--line-divider); margin-left: calc(32px * var(--s)); padding-left: calc(32px * var(--s)); }
.check { display: flex; align-items: center; gap: calc(16px * var(--s)); font-size: calc(26px * var(--s)); font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; white-space: nowrap; }
.check i { width: calc(40px * var(--s)); height: calc(40px * var(--s)); border-radius: 50%; background: var(--mint); display: grid; place-items: center; flex: none; }
.check i::after { content: ""; width: calc(9px * var(--s)); height: calc(17px * var(--s)); border: solid var(--ink); border-width: 0 calc(4px * var(--s)) calc(4px * var(--s)) 0; transform: translateY(-12%) rotate(45deg); }

/* ---------- pill ---------- */
.pill { display: inline-flex; align-items: center; gap: calc(18px * var(--s)); padding: calc(16px * var(--s)) calc(32px * var(--s)); border: 2px solid var(--text-1); border-radius: 999px; font-size: calc(24px * var(--s)); font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase; white-space: nowrap; }
.pill .sep { width: 1.5px; height: 1.1em; background: var(--line-divider); }

/* ---------- meta strip: the "data" voice, always mono ---------- */
.meta { display: flex; gap: calc(48px * var(--s)); padding: calc(22px * var(--s)) 0; border-top: 1.5px solid var(--line-divider); border-bottom: 1.5px solid var(--line-divider); }
.meta > div { display: flex; flex-direction: column; gap: calc(8px * var(--s)); }
.meta .k { font-family: var(--font-mono); font-size: calc(24px * var(--s)); color: var(--text-3); text-transform: uppercase; letter-spacing: 0.1em; }
.meta .v { font-family: var(--font-mono); font-size: calc(30px * var(--s)); font-weight: 700; color: var(--text-1); white-space: nowrap; }

/* ---------- CTA block: the only big mint surface with text ---------- */
.cta { display: flex; align-items: center; justify-content: space-between; background: var(--mint); color: var(--ink); padding: 0 calc(36px * var(--s)); height: calc(96px * var(--s)); }
.cta b { font-size: calc(36px * var(--s)); font-weight: 800; letter-spacing: -0.01em; }
.cta span { font-family: var(--font-mono); font-size: calc(28px * var(--s)); font-weight: 700; }
````

#### `poster/v2/cells.js`

Draws outlined cells, fills and pixel glyphs in module coordinates.

<!-- file: poster/v2/cells.js -->
````js
// Draws cells on the poster's module grid. Coordinates are in modules, not pixels.
window.Cells = (() => {
  const host = () => document.querySelector('.cells');
  const m = () => parseFloat(getComputedStyle(document.querySelector('.poster')).getPropertyValue('--m'));
  const mk = (c, r, w, h, cls) => {
    const u = m(), d = document.createElement('div');
    d.className = 'cell ' + cls;
    Object.assign(d.style, {
      left: (c * u - 0.75) + 'px', top: (r * u - 0.75) + 'px',
      width: (w * u + 1.5) + 'px', height: (h * u + 1.5) + 'px',
    });
    host().appendChild(d);
  };
  const KIND = { X: 'mint', D: 'mint-600', T: 'teal', G: 'grad', S: 'surface', o: 'o' };
  return {
    // outlined field of cells
    outline(c, r, w, h) { for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) mk(c + i, r + j, 1, 1, 'o'); },
    // one filled block, optionally larger than one cell
    fill(c, r, w = 1, h = 1, kind = 'mint') { mk(c, r, w, h, kind); },
    // pixel glyph from strings: X mint, D mint-600, T teal, G gradient, S surface, o outline, . empty
    glyph(c, r, rows) { rows.forEach((row, j) => [...row].forEach((ch, i) => { if (KIND[ch]) mk(c + i, r + j, 1, 1, KIND[ch]); })); },
  };
})();
````

### A.2 Tools

#### `poster/lib/browser.js`

Finds Playwright and Chromium and launches a headless browser. Every tool uses it.

<!-- file: poster/lib/browser.js -->
````js
// Launches headless Chromium for the poster toolkit on any machine.
// It finds Playwright and a Chromium binary by itself. Override with
// PLAYWRIGHT_CORE=/path/to/playwright-core or CHROME_PATH=/path/to/chrome.
const fs = require('fs');
const os = require('os');
const path = require('path');

function findPlaywright() {
  const names = [process.env.PLAYWRIGHT_CORE, 'playwright-core', 'playwright'].filter(Boolean);
  const bin = path.dirname(process.execPath);
  const roots = [path.resolve(bin, '..', 'lib', 'node_modules'), '/usr/lib/node_modules', '/usr/local/lib/node_modules'];
  // nvm keeps one global folder per Node version. Kiro sandboxes ship playwright-core
  // inside the global @playwright/mcp package of one of them.
  const versions = path.resolve(bin, '..', '..');
  if (versions.endsWith(path.join('.nvm', 'versions', 'node'))) {
    try { for (const v of fs.readdirSync(versions)) roots.push(path.join(versions, v, 'lib', 'node_modules')); } catch {}
  }
  for (const r of roots) {
    names.push(path.join(r, 'playwright-core'), path.join(r, 'playwright'),
      path.join(r, '@playwright', 'mcp', 'node_modules', 'playwright-core'));
  }
  for (const name of names) {
    try { return require(name); } catch {}
  }
  throw new Error('Playwright not found. Install it: npm i playwright && npx playwright install chromium');
}

function findChrome() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  const dirs = [process.env.PLAYWRIGHT_BROWSERS_PATH, '/inner_container/opt/playwright', '/opt/playwright',
    path.join(os.homedir(), '.cache', 'ms-playwright'), '/root/.cache/ms-playwright'].filter(Boolean);
  for (const d of dirs) {
    let entries;
    try { entries = fs.readdirSync(d).filter(e => /^chromium-\d+$/.test(e)).sort().reverse(); } catch { continue; }
    for (const e of entries) {
      for (const sub of ['chrome-linux64/chrome', 'chrome-linux/chrome']) {
        const p = path.join(d, e, sub);
        if (fs.existsSync(p)) return p;
      }
    }
  }
  for (const p of ['/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/google-chrome']) {
    if (fs.existsSync(p)) return p;
  }
  return undefined; // Playwright falls back to the browser it downloaded itself
}

async function launch() {
  const { chromium } = findPlaywright();
  const tmp = os.tmpdir();
  return chromium.launch({
    executablePath: findChrome(),
    args: ['--disable-crash-reporter', '--no-zygote', '--disable-gpu', '--crash-dumps-dir=' + tmp],
    // Chromium's crash handler needs a writable home; sandboxes often mount HOME read-only
    env: { ...process.env, HOME: tmp, XDG_CONFIG_HOME: tmp, XDG_CACHE_HOME: tmp },
  });
}

module.exports = { launch };
````

#### `poster/render.js`

Renders an HTML poster to PNG.

<!-- file: poster/render.js -->
````js
// HTML -> PNG. Usage: node render.js <input.html> <output.png> [width=1920] [height=1080]
const path = require('path');
const { launch } = require('./lib/browser');

(async () => {
  const [, , input, output, w = '1920', h = '1080'] = process.argv;
  if (!input || !output) {
    console.error('Usage: node render.js <input.html> <output.png> [width] [height]');
    process.exit(1);
  }
  const browser = await launch();
  const page = await browser.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: 1 });
  await page.goto('file://' + path.resolve(input));
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: output, fullPage: false });
  await browser.close();
  console.log(`rendered ${output} (${w}x${h})`);
})().catch(e => { console.error(e.message); process.exit(1); });
````

#### `poster/check.js`

Layout and font QA.

<!-- file: poster/check.js -->
````js
// Layout QA. Usage: node check.js <input.html> <width> <height> [story]
// Checks every absolutely placed block (.poster > .abs) and fails when:
//  - two blocks overlap (text ink plus any box with a background or border, e.g. CTA bars, tiles)
//  - a block sits closer to an edge than 6% of the short side (65 px on 1080 px canvases)
//  - story mode: a block enters the top 270 px or the bottom 340 px (Instagram UI bands)
//  - a brand font (Noto Sans, Source Code Pro) is missing and text falls back to another font
const path = require('path');
const { launch } = require('./lib/browser');

(async () => {
  const [, , input, w, h, mode] = process.argv;
  if (!input || !w || !h) {
    console.error('Usage: node check.js <input.html> <width> <height> [story]');
    process.exit(1);
  }
  const browser = await launch();
  const page = await browser.newPage({ viewport: { width: +w, height: +h } });
  await page.goto('file://' + path.resolve(input));
  await page.evaluate(() => document.fonts.ready);

  const res = await page.evaluate(({ W, H, story }) => {
    const hasBox = el => {
      const cs = getComputedStyle(el);
      const bg = cs.backgroundColor;
      const filled = (bg !== 'transparent' && !/rgba\(.*,\s*0\)$/.test(bg)) || cs.backgroundImage !== 'none';
      const bordered = ['Top', 'Right', 'Bottom', 'Left'].some(s => parseFloat(cs['border' + s + 'Width']) > 0);
      return filled || bordered;
    };
    const blocks = [...document.querySelectorAll('.poster > .abs')].map(el => {
      let t = Infinity, b = -Infinity, l = Infinity, r = -Infinity;
      const add = q => {
        if (!q.width || !q.height) return;
        t = Math.min(t, q.top); b = Math.max(b, q.bottom); l = Math.min(l, q.left); r = Math.max(r, q.right);
      };
      // text ink: every non-empty text node, including text next to icons or highlighted spans
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      const range = document.createRange();
      while (walker.nextNode()) {
        if (!walker.currentNode.textContent.trim()) continue;
        range.selectNodeContents(walker.currentNode);
        add(range.getBoundingClientRect());
      }
      // images and boxes that paint something (CTA bars, tiles, pills, hairlines)
      [el, ...el.querySelectorAll('*')].forEach(e => {
        if (e.tagName === 'IMG' || e.tagName === 'svg' || hasBox(e)) add(e.getBoundingClientRect());
      });
      return { name: el.className.replace('abs ', ''), t: Math.round(t), b: Math.round(b), l: Math.round(l), r: Math.round(r) };
    }).filter(x => x.t !== Infinity);

    const issues = [];
    const margin = Math.round(Math.min(W, H) * 0.06);
    for (const x of blocks) {
      if (x.l < margin - 1 || x.r > W - margin + 1 || x.t < margin - 1 || x.b > H - margin + 1) {
        issues.push(`${x.name}: closer than ${margin}px to an edge (x ${x.l}..${x.r}, y ${x.t}..${x.b})`);
      }
      if (story && (x.t < 270 || x.b > H - 340)) issues.push(`${x.name}: inside story UI band (y ${x.t}..${x.b})`);
    }
    for (let i = 0; i < blocks.length; i++) for (let j = i + 1; j < blocks.length; j++) {
      const a = blocks[i], c = blocks[j];
      if (a.l < c.r && c.l < a.r && a.t < c.b && c.t < a.b) issues.push(`overlap: ${a.name} (y ${a.t}-${a.b}) and ${c.name} (y ${c.t}-${c.b})`);
    }
    return { blocks, issues };
  }, { W: +w, H: +h, story: mode === 'story' });

  // brand fonts: ask Chromium which installed font actually draws each family
  await page.evaluate(async () => {
    await document.fonts.load('700 40px "Source Code Pro"').catch(() => {});
    for (const [id, font] of [['probe-sans', '800 40px "Noto Sans", sans-serif'], ['probe-mono', '700 40px "Source Code Pro", monospace']]) {
      const s = document.createElement('span');
      s.id = id; s.style.font = font; s.textContent = 'Probe 0123';
      document.body.appendChild(s);
    }
    void document.body.offsetHeight; // force layout, then let a frame paint
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  });
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('DOM.enable');
  await cdp.send('CSS.enable');
  const { root } = await cdp.send('DOM.getDocument');
  for (const [id, want] of [['probe-sans', 'Noto Sans'], ['probe-mono', 'Source Code Pro']]) {
    const { nodeId } = await cdp.send('DOM.querySelector', { nodeId: root.nodeId, selector: '#' + id });
    let fonts = [];
    for (let attempt = 0; attempt < 10 && !fonts.length; attempt++) {
      if (attempt) await new Promise(r => setTimeout(r, 100)); // font data can lag the first layout
      ({ fonts } = await cdp.send('CSS.getPlatformFontsForNode', { nodeId }));
    }
    const used = fonts.map(f => f.familyName);
    if (!used.some(f => f.toLowerCase().startsWith(want.toLowerCase()))) {
      res.issues.push(`font missing: ${want} (text is drawn with ${used.join(', ') || 'an unknown font'})`);
    }
  }

  res.blocks.forEach(b => console.log(`  ${b.name.padEnd(10)} y ${b.t}-${b.b}  x ${b.l}-${b.r}`));
  console.log(res.issues.length ? 'FAIL\n  ' + res.issues.join('\n  ') : 'PASS');
  if (res.issues.length) process.exitCode = 1;
  await browser.close();
})().catch(e => { console.error(e.message); process.exit(1); });
````

#### `poster/qr/encode.js`

Turns a link into a QR module matrix.

<!-- file: poster/qr/encode.js -->
````js
// QR encoder for the poster toolkit. encode(text) returns the module matrix as an array of
// '0'/'1' strings, error correction level M. It uses the QR library that ships inside npm
// (qrcode-terminal), so it needs no install and no internet. ASCII links only.
const fs = require('fs');
const path = require('path');

function findLib() {
  const bin = path.dirname(process.execPath);
  const roots = [path.resolve(bin, '..', 'lib', 'node_modules'), '/usr/lib/node_modules', '/usr/local/lib/node_modules'];
  try {
    for (const d of fs.readdirSync('/usr/lib')) if (d.startsWith('nodejs')) roots.push(path.join('/usr/lib', d, 'lib', 'node_modules'));
  } catch {}
  const candidates = [];
  try { candidates.push(path.dirname(require.resolve('qrcode-terminal/package.json'))); } catch {}
  for (const r of roots) candidates.push(path.join(r, 'npm', 'node_modules', 'qrcode-terminal'), path.join(r, 'qrcode-terminal'));
  const hit = candidates.find(c => fs.existsSync(path.join(c, 'vendor', 'QRCode', 'index.js')));
  if (!hit) throw new Error('QR library not found. Install it: npm i qrcode-terminal');
  return hit;
}

function encode(text) {
  const lib = findLib();
  const QRCode = require(path.join(lib, 'vendor', 'QRCode'));
  const Level = require(path.join(lib, 'vendor', 'QRCode', 'QRErrorCorrectLevel'));
  const qr = new QRCode(-1, Level.M);
  qr.addData(text);
  qr.make();
  const n = qr.getModuleCount();
  const rows = [];
  for (let r = 0; r < n; r++) {
    let s = '';
    for (let c = 0; c < n; c++) s += qr.isDark(r, c) ? '1' : '0';
    rows.push(s);
  }
  return rows;
}

module.exports = { encode };
````

#### `poster/qr/make-qr.js`

Writes the styled QR code as SVG.

<!-- file: poster/qr/make-qr.js -->
````js
// Styled QR code for posters. Usage: node make-qr.js "<link>" <out.svg>
// Style: mint field, ink modules. Finder and alignment patterns are solid so phones lock on
// fast; data modules are slightly inset squares that echo the poster's grid cells.
const fs = require('fs');
const { encode } = require('./encode');

const [, , text, outFile] = process.argv;
if (!text || !outFile) {
  console.error('Usage: node make-qr.js "<link>" <out.svg>');
  process.exit(1);
}

const rows = encode(text);
const n = rows.length;
const version = (n - 17) / 4;
const q = 4;                    // quiet zone, in modules (QR spec minimum)
const N = n + 2 * q;
const INSET = 0.08;             // gap on each side of a data module
const MINT = '#1EE37B', INK = '#0A0F10';

const finders = [[0, 0], [0, n - 7], [n - 7, 0]];
// versions 2-6 have exactly one alignment pattern; its top-left corner sits at (n-9, n-9)
const align = version >= 2 && version <= 6 ? [[n - 9, n - 9]] : [];
const inBox = (r, c, [r0, c0], s) => r >= r0 && r < r0 + s && c >= c0 && c < c0 + s;
const isFunction = (r, c) => finders.some(f => inBox(r, c, f, 7)) || align.some(a => inBox(r, c, a, 5));

let out = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${N} ${N}" shape-rendering="crispEdges">`;
out += `<rect width="${N}" height="${N}" fill="${MINT}"/><g fill="${INK}">`;
// solid finder patterns: 7x7 ring + 3x3 centre
for (const [r0, c0] of finders) {
  const x = c0 + q, y = r0 + q;
  out += `<path fill-rule="evenodd" d="M${x} ${y}h7v7h-7z M${x + 1} ${y + 1}v5h5v-5z"/>`;
  out += `<rect x="${x + 2}" y="${y + 2}" width="3" height="3"/>`;
}
// solid alignment pattern: 5x5 ring + 1x1 centre
for (const [r0, c0] of align) {
  const x = c0 + q, y = r0 + q;
  out += `<path fill-rule="evenodd" d="M${x} ${y}h5v5h-5z M${x + 1} ${y + 1}v3h3v-3z"/>`;
  out += `<rect x="${x + 2}" y="${y + 2}" width="1" height="1"/>`;
}
// inset data and timing modules
const s = 1 - 2 * INSET;
rows.forEach((row, r) => [...row].forEach((ch, c) => {
  if (ch === '1' && !isFunction(r, c)) out += `<rect x="${c + q + INSET}" y="${r + q + INSET}" width="${s}" height="${s}"/>`;
}));
out += '</g></svg>';
fs.writeFileSync(outFile, out);

const px = Math.floor(264 / N);
console.log(`wrote ${outFile}: QR version ${version}, ${n}x${n} modules + quiet zone = ${N}.`);
console.log(`Display it at ${N * px} px (${px} px per module) on a 1080 px canvas.`);
if (version > 3) console.log('Warning: long link. Shorten it so the code stays version 2 or 3.');
````

#### `poster/qr/verify-qr.js`

Decodes the QR code from a screenshot of the finished poster.

<!-- file: poster/qr/verify-qr.js -->
````js
// Proves a QR code on a finished poster scans to the right link.
// Usage: node verify-qr.js <poster.html> <width> <height> "<expected link>" [selector=#qr]
// Renders the poster, screenshots it as PNG and as JPEG quality 60 (social-media compression),
// samples every module from the screenshot, then decodes it with a Reed-Solomon check.
// Supports what make-qr.js produces: error correction level M, versions 1-6.
const path = require('path');
const { launch } = require('../lib/browser');
const { encode } = require('./encode');

// GF(256) arithmetic for Reed-Solomon syndromes
const EXP = new Array(512), LOG = new Array(256);
for (let i = 0, x = 1; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 256) x ^= 0x11d; }
for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
const mul = (a, b) => (a && b ? EXP[LOG[a] + LOG[b]] : 0);
const syndromesZero = (cw, ec) => {
  for (let i = 0; i < ec; i++) {
    let s = 0;
    for (const b of cw) s = mul(s, EXP[i]) ^ b;
    if (s) return false;
  }
  return true;
};

// level M block structure: version -> [blocks, codewords per block, EC codewords per block]
const BLOCKS_M = { 1: [1, 26, 10], 2: [1, 44, 16], 3: [1, 70, 26], 4: [2, 50, 18], 5: [2, 67, 24], 6: [4, 43, 16] };
const MASKS = [
  (i, j) => (i + j) % 2 === 0,
  (i) => i % 2 === 0,
  (i, j) => j % 3 === 0,
  (i, j) => (i + j) % 3 === 0,
  (i, j) => (Math.floor(i / 2) + Math.floor(j / 3)) % 2 === 0,
  (i, j) => ((i * j) % 2) + ((i * j) % 3) === 0,
  (i, j) => (((i * j) % 2) + ((i * j) % 3)) % 2 === 0,
  (i, j) => (((i + j) % 2) + ((i * j) % 3)) % 2 === 0,
];

function decode(m) {
  const n = m.length, version = (n - 17) / 4, spec = BLOCKS_M[version];
  if (!spec) return { error: `version ${version} is not supported (1-6 only)` };
  const [blocks, perBlock, ec] = spec;
  // function patterns carry no data
  const res = Array.from({ length: n }, () => new Array(n).fill(false));
  const box = (r0, c0, s) => {
    for (let r = r0; r < r0 + s; r++) for (let c = c0; c < c0 + s; c++) if (r >= 0 && c >= 0 && r < n && c < n) res[r][c] = true;
  };
  box(0, 0, 8); box(0, n - 8, 8); box(n - 8, 0, 8);               // finders + separators
  if (version >= 2) box(n - 9, n - 9, 5);                          // alignment pattern
  for (let i = 0; i < n; i++) { res[6][i] = true; res[i][6] = true; }     // timing
  for (let i = 0; i < 9; i++) { res[8][i] = true; res[i][8] = true; }     // format info, top-left
  for (let i = n - 8; i < n; i++) { res[8][i] = true; res[i][8] = true; } // format info, other corners
  for (let k = 0; k < 8; k++) {
    const bits = [];
    let up = true;
    for (let col = n - 1; col > 0; col -= 2) {
      if (col === 6) col--;
      for (let t = 0; t < n; t++) {
        const r = up ? n - 1 - t : t;
        for (const c of [col, col - 1]) if (!res[r][c]) bits.push(m[r][c] ^ (MASKS[k](r, c) ? 1 : 0));
      }
      up = !up;
    }
    const cw = [];
    for (let i = 0; i < blocks * perBlock; i++) cw.push(parseInt(bits.slice(8 * i, 8 * i + 8).join(''), 2));
    // de-interleave: data codewords first, then EC codewords, round-robin across blocks
    const dataLen = perBlock - ec;
    const D = Array.from({ length: blocks }, () => []), E = Array.from({ length: blocks }, () => []);
    let p = 0;
    for (let i = 0; i < dataLen; i++) for (let b = 0; b < blocks; b++) D[b].push(cw[p++]);
    for (let i = 0; i < ec; i++) for (let b = 0; b < blocks; b++) E[b].push(cw[p++]);
    if (!D.every((d, b) => syndromesZero(d.concat(E[b]), ec))) continue;
    const stream = D.flat().map(x => x.toString(2).padStart(8, '0')).join('');
    if (parseInt(stream.slice(0, 4), 2) !== 4) return { error: 'data is not in byte mode' };
    const len = parseInt(stream.slice(4, 12), 2), bytes = [];
    for (let i = 0; i < len; i++) bytes.push(parseInt(stream.slice(12 + 8 * i, 20 + 8 * i), 2));
    return { text: Buffer.from(bytes).toString('utf8'), mask: k, version };
  }
  return { error: 'no mask gives a valid Reed-Solomon codeword' };
}

(async () => {
  const [, , input, w, h, want, selector = '#qr'] = process.argv;
  if (!input || !w || !h || !want) {
    console.error('Usage: node verify-qr.js <poster.html> <width> <height> "<expected link>" [selector=#qr]');
    process.exit(1);
  }
  const expected = encode(want), n = expected.length, N = n + 8;
  const browser = await launch();
  const page = await browser.newPage({ viewport: { width: +w, height: +h } });
  await page.goto('file://' + path.resolve(input));
  await page.evaluate(() => document.fonts.ready);
  const rect = await page.evaluate(sel => {
    const e = document.querySelector(sel);
    if (!e) return null;
    const r = e.getBoundingClientRect();
    return { x: r.left, y: r.top, w: r.width };
  }, selector);
  if (!rect) { console.error(`No element matches ${selector}`); await browser.close(); process.exit(1); }
  const u = rect.w / N;
  console.log(`QR on poster: ${Math.round(rect.w)} px, ${u.toFixed(1)} px per module, version ${(n - 17) / 4}`);
  if (u < 7) console.log('Warning: modules are under 7 px. Make the code bigger or the link shorter.');

  const shots = {
    png: 'data:image/png;base64,' + (await page.screenshot({ type: 'png' })).toString('base64'),
    'jpeg q60': 'data:image/jpeg;base64,' + (await page.screenshot({ type: 'jpeg', quality: 60 })).toString('base64'),
  };
  let ok = true;
  for (const [name, url] of Object.entries(shots)) {
    const lum = await page.evaluate(async ({ url, rect, n, u }) => {
      const img = new Image();
      img.src = url;
      await img.decode();
      const cv = document.createElement('canvas');
      cv.width = img.width; cv.height = img.height;
      const g = cv.getContext('2d');
      g.drawImage(img, 0, 0);
      const out = [];
      for (let r = 0; r < n; r++) {
        const row = [];
        for (let c = 0; c < n; c++) {
          const d = g.getImageData(Math.floor(rect.x + (c + 4.5) * u), Math.floor(rect.y + (r + 4.5) * u), 1, 1).data;
          row.push(0.2126 * d[0] + 0.7152 * d[1] + 0.0722 * d[2]);
        }
        out.push(row);
      }
      return out;
    }, { url, rect, n, u });
    const flat = lum.flat(), cut = (Math.min(...flat) + Math.max(...flat)) / 2;
    const m = lum.map(row => row.map(v => (v < cut ? 1 : 0)));
    let diff = 0;
    m.forEach((row, r) => row.forEach((v, c) => { if (String(v) !== expected[r][c]) diff++; }));
    const res = decode(m), pass = res.text === want;
    ok = ok && pass;
    console.log(`[${name}] ${diff}/${n * n} modules differ from the encoder | decoded: ${res.text !== undefined ? JSON.stringify(res.text) : res.error} | ${pass ? 'MATCH' : 'NO MATCH'}`);
  }
  await browser.close();
  console.log(ok ? 'PASS' : 'FAIL');
  if (!ok) process.exitCode = 1;
})().catch(e => { console.error(e.message); process.exit(1); });
````

### A.3 Logos

#### `poster/assets/asbg-myu-mark.svg`

Our chip mark.

<!-- file: poster/assets/asbg-myu-mark.svg -->
````xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9 9" shape-rendering="crispEdges">
  <!-- AWS Student Builder Group MYU chip mark, 9x9 grid -->
  <g fill="#1EE37B">
    <!-- top bar + teeth -->
    <rect x="2" y="1" width="5" height="1"/>
    <rect x="2" y="0" width="1" height="1"/><rect x="4" y="0" width="1" height="1"/><rect x="6" y="0" width="1" height="1"/>
    <!-- bottom bar + teeth -->
    <rect x="2" y="7" width="5" height="1"/>
    <rect x="2" y="8" width="1" height="1"/><rect x="4" y="8" width="1" height="1"/><rect x="6" y="8" width="1" height="1"/>
    <!-- left bar + teeth -->
    <rect x="1" y="2" width="1" height="5"/>
    <rect x="0" y="2" width="1" height="1"/><rect x="0" y="4" width="1" height="1"/><rect x="0" y="6" width="1" height="1"/>
    <!-- right bar + teeth -->
    <rect x="7" y="2" width="1" height="5"/>
    <rect x="8" y="2" width="1" height="1"/><rect x="8" y="4" width="1" height="1"/><rect x="8" y="6" width="1" height="1"/>
  </g>
</svg>
````

#### `poster/assets/aws-logo.svg`

Placeholder. Replace with the official AWS logo (white version).

<!-- file: poster/assets/aws-logo.svg -->
````xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 116 70">
  <!-- PLACEHOLDER redrawing. Replace with the official AWS logo file before publishing. -->
  <text x="58" y="40" text-anchor="middle" font-family="Noto Sans" font-weight="700" font-size="48" fill="#fff" letter-spacing="-1">aws</text>
  <path d="M12 52 Q58 72 100 52" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>
  <path d="M90 47 L103 50 L98 62" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
````

#### `poster/assets/kiro-logo.svg`

Placeholder. Replace with the official Kiro logo.

<!-- file: poster/assets/kiro-logo.svg -->
````xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
  <!-- PLACEHOLDER redrawing of the Kiro logo. Replace with the official file before publishing. -->
  <rect width="640" height="640" rx="132" fill="#9046FF"/>
  <path fill="#FFFFFF" d="M186 240
    C195 150 260 95 335 95
    C420 95 480 150 492 250
    C505 340 485 420 445 475
    C420 510 385 530 360 528
    C345 527 335 515 330 500
    C300 518 265 530 235 525
    C205 520 195 490 210 438
    C190 445 165 448 152 432
    C140 415 150 390 162 375
    C178 352 180 300 186 240 Z"/>
  <ellipse cx="340" cy="260" rx="21" ry="33" fill="#000"/>
  <ellipse cx="411" cy="260" rx="21" ry="33" fill="#000"/>
</svg>
````

#### `poster/assets/abhi-logo.svg`

Placeholder. Replace with the official ABHI Microfinance Bank logo.

<!-- file: poster/assets/abhi-logo.svg -->
````xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="80 70 660 260">
  <!-- TRACED approximation of the ABHI Microfinance Bank logo. Replace with the official file before publishing. -->
  <g fill="#1F1B4D">
    <!-- A mark -->
    <polygon points="98,222 150,88 186,88 238,222 204,222 168,124 132,222"/>
  </g>
  <!-- pixel cross inside the A -->
  <g fill="#3DCB9B">
    <rect x="160" y="150" width="11" height="11"/>
    <rect x="148" y="162" width="11" height="11"/><rect x="172" y="162" width="11" height="11"/><rect x="184" y="162" width="11" height="11"/>
    <rect x="136" y="174" width="11" height="11"/><rect x="148" y="174" width="11" height="11"/><rect x="172" y="174" width="11" height="11"/><rect x="196" y="174" width="11" height="11"/>
    <rect x="160" y="186" width="11" height="11"/><rect x="184" y="186" width="11" height="11"/>
  </g>
  <g fill="#1F1B4D">
    <rect x="160" y="162" width="11" height="11"/><rect x="160" y="174" width="11" height="11"/><rect x="184" y="174" width="11" height="11"/>
    <rect x="172" y="198" width="11" height="11"/>
    <polygon points="196,196 214,222 200,222 190,206"/>
  </g>
  <!-- divider -->
  <rect x="276" y="112" width="9" height="104" rx="4.5" fill="#3DCB9B"/>
  <!-- wordmark -->
  <text x="318" y="216" font-family="Noto Sans" font-weight="800" font-size="146" fill="#1F1B4D" textLength="402" lengthAdjust="spacingAndGlyphs">ABHI</text>
  <text x="98" y="306" font-family="Noto Sans" font-weight="600" font-size="80" fill="#1F1B4D" textLength="622" lengthAdjust="spacingAndGlyphs">microfinance bank</text>
</svg>
````

### A.4 Reference templates

#### `poster/v2/sample-1-workshop-4x5.html`

Announcement, 4:5 (render at 1080×1350).

<!-- file: poster/v2/sample-1-workshop-4x5.html -->
````html
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<link rel="stylesheet" href="tokens.css">
<script src="cells.js"></script>
<style>
  .poster { --w: 1080px; --h: 1350px; --m: 90px; --s: 0.85; --tx: 75%; --ty: 25%; }
  .glow { width: 1000px; height: 1000px; right: -380px; top: -300px; }
  .lockup { left: 90px; top: 78px; }
  .main { left: 90px; top: 610px; width: 900px; }
  .main .t-display { margin-top: 22px; margin-left: -5px; }
  .main .t-heading { margin-top: 22px; }
  .main .checks { margin-top: 40px; }
  .meta { left: 90px; right: 90px; top: 1035px; }
  .cta { left: 90px; right: 90px; top: 1172px; }
</style>
</head>
<body>
<div class="poster">
  <div class="texture"></div>
  <div class="glow"></div>
  <div class="cells"></div>

  <div class="abs lockup">
    <img class="aws" src="../assets/aws-logo.svg" alt="AWS">
    <div class="vbar"></div>
    <img class="mark" src="../assets/asbg-myu-mark.svg" alt="">
    <div class="org">AWS Student<br>Builder Group<span>MYU</span></div>
  </div>

  <div class="abs main">
    <div class="eyebrow t-label">Hands-on workshop · Beginner</div>
    <div class="t-display">Cloud 101</div>
    <div class="t-heading">Deploy your <span class="hl">first website</span><br>on AWS in one afternoon.</div>
    <div class="checks row">
      <div class="check"><i></i>Beginner friendly</div>
      <div class="check"><i></i>Bring a laptop</div>
      <div class="check"><i></i>Free swag</div>
    </div>
  </div>

  <div class="abs meta">
    <div><span class="k">Date</span><span class="v">Sat 16 Jan</span></div>
    <div><span class="k">Time</span><span class="v">2:00–5:00 PM</span></div>
    <div><span class="k">Venue</span><span class="v">Lab 3, CS Block</span></div>
  </div>

  <div class="abs cta"><b>Register now</b><span>asbg-myu.dev/cloud101</span></div>
</div>
<script>
  // outlined field top-right with a pixel "deploy" arrow inside it
  Cells.outline(5, 0, 7, 6);
  Cells.glyph(6, 0, [
    '..X..',
    '.XXX.',
    'XXXXX',
    '..G..',
    '..G..',
    'DDDDD',
  ]);
  Cells.fill(11, 2, 1, 1, 'teal');
  // bottom-left corner cluster
  Cells.outline(0, 14, 2, 1);
  Cells.fill(0, 14, 1, 1, 'grad');
</script>
</body>
</html>
````

#### `poster/v2/sample-2-flagship-16x9.html`

Flagship, 16:9 (render at 1920×1080).

<!-- file: poster/v2/sample-2-flagship-16x9.html -->
````html
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<link rel="stylesheet" href="tokens.css">
<script src="cells.js"></script>
<style>
  /* FLAGSHIP: deep background, centred, cell columns on both edges */
  .poster { --w: 1920px; --h: 1080px; --m: 120px; --s: 1; --tx: 50%; --ty: 50%; }
  .glow { width: 1400px; height: 1400px; left: 260px; top: -160px; }
  .lockup { left: 0; right: 0; top: 110px; justify-content: center; }
  .main { left: 240px; right: 240px; top: 296px; display: flex; flex-direction: column; align-items: center; text-align: center; }
  .pre { font-size: 64px; font-weight: 300; letter-spacing: -0.01em; line-height: 1; color: var(--text-1); }
  .big { white-space: nowrap; font-size: 170px; font-weight: 800; line-height: 0.92; letter-spacing: -0.04em; margin-top: 10px; }
  .main .pill { margin-top: 44px; }
  .main .checks { margin-top: 52px; }
  .date { margin-top: 56px; font-family: var(--font-mono); font-size: 32px; font-weight: 700; }
  .date span { color: var(--mint); }
</style>
</head>
<body>
<div class="poster deep">
  <div class="texture"></div>
  <div class="glow"></div>
  <div class="cells"></div>

  <div class="abs lockup">
    <img class="aws" src="../assets/aws-logo.svg" alt="AWS">
    <div class="vbar"></div>
    <img class="mark" src="../assets/asbg-myu-mark.svg" alt="">
    <div class="org">AWS Student<br>Builder Group<span>MYU</span></div>
  </div>

  <div class="abs main">
    <div class="eyebrow center t-label">Flagship event · Second edition</div>
    <div class="pre" style="margin-top:40px">AWS</div>
    <div class="big">Community <span class="hl">Day</span></div>
    <div class="pill">MYU 2027<span class="sep"></span>Main Auditorium</div>
    <div class="checks row">
      <div class="check"><i></i>Free entry</div>
      <div class="check"><i></i>12 talks</div>
      <div class="check"><i></i>3 workshops</div>
      <div class="check"><i></i>Swag</div>
    </div>
    <div class="date">SAT 20 MAR 2027 <span>//</span> 9:00 AM – 5:00 PM</div>
  </div>

</div>
<script>
  // two-column cell strips on both edges; fills stay inside the mint family
  Cells.outline(0, 0, 2, 9);
  Cells.outline(14, 0, 2, 9);
  [[0,0,'G'],[1,1,'X'],[0,3,'T'],[1,4,'X'],[0,6,'D'],[1,7,'G'],
   [15,0,'X'],[14,2,'G'],[15,3,'T'],[14,5,'X'],[15,6,'D'],[14,8,'X']]
    .forEach(([c, r, k]) => Cells.glyph(c, r, [k]));
</script>
</body>
</html>
````

#### `poster/v2/sample-3-agenda-4x5.html`

Information (agenda), 4:5 (render at 1080×1350).

<!-- file: poster/v2/sample-3-agenda-4x5.html -->
````html
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<link rel="stylesheet" href="tokens.css">
<script src="cells.js"></script>
<style>
  /* INFORMATION: left aligned, table with hairlines, one highlighted row */
  .poster { --w: 1080px; --h: 1350px; --m: 90px; --s: 0.85; --tx: 80%; --ty: 10%; }
  .glow { width: 800px; height: 800px; right: -360px; top: -360px; }
  .lockup { left: 90px; top: 78px; }
  .head { left: 90px; top: 196px; width: 900px; }
  .head .t-title { margin-top: 18px; }
  .head .sub { margin-top: 18px; font-family: var(--font-mono); font-size: 26px; color: var(--text-2); }
  .head .sub b { color: var(--text-1); }

  .agenda { left: 90px; right: 90px; top: 418px; border-top: 1.5px solid var(--line-divider); }
  .item { display: grid; grid-template-columns: 210px 1fr; align-items: baseline; padding: 20px 0 20px 18px; border-bottom: 1.5px solid var(--line-divider); position: relative; }
  .item .time { font-family: var(--font-mono); font-size: 24px; font-weight: 700; color: var(--text-2); white-space: nowrap; }
  .item .what { font-size: 34px; font-weight: 700; line-height: 1.2; }
  .item .what small { display: block; margin-top: 6px; font-size: 24px; font-weight: 400; color: var(--text-2); line-height: 1.4; }
  .item.key { background: var(--surface-1); }
  .item.key::before { content: ""; position: absolute; left: 0; top: -1.5px; bottom: -1.5px; width: 6px; background: var(--mint); }
  .item.key .time { color: var(--mint); }
  .tag { display: inline-block; margin-left: 14px; padding: 3px 12px; border-radius: 6px; background: var(--mint); color: var(--ink); font-size: 17px; font-weight: 800; letter-spacing: 0.12em; vertical-align: 6px; }

  .foot { left: 180px; right: 90px; bottom: 70px; display: flex; justify-content: space-between; align-items: flex-end; }
  .foot .k { font-size: 20px; font-weight: 600; letter-spacing: 0.2em; color: var(--text-3); text-transform: uppercase; }
  .foot .v { margin-top: 8px; font-size: 24px; font-weight: 700; }
</style>
</head>
<body>
<div class="poster">
  <div class="texture"></div>
  <div class="glow"></div>
  <div class="cells"></div>

  <div class="abs lockup">
    <img class="aws" src="../assets/aws-logo.svg" alt="AWS">
    <div class="vbar"></div>
    <img class="mark" src="../assets/asbg-myu-mark.svg" alt="">
  </div>

  <div class="abs head">
    <div class="eyebrow t-label">AWS Community Day MYU 2027</div>
    <div class="t-title">Event <span class="hl">Agenda</span></div>
    <div class="sub"><b>Sat 20 Mar 2027</b> · Main Auditorium · 9:00 AM–5:00 PM</div>
  </div>

  <div class="abs agenda">
    <div class="item"><span class="time">09:00–09:45</span><span class="what">Check-in and breakfast<small>Badge pickup at the main entrance</small></span></div>
    <div class="item"><span class="time">09:45–10:30</span><span class="what">Opening keynote</span></div>
    <div class="item key"><span class="time">10:30–13:00</span><span class="what">Builder tracks<span class="tag">LIVE</span><small>Serverless, GenAI on Bedrock and a Kiro build-along, running in parallel halls.</small></span></div>
    <div class="item"><span class="time">13:00–14:00</span><span class="what">Lunch and networking</span></div>
    <div class="item"><span class="time">14:00–16:00</span><span class="what">Hands-on workshops<small>Bring a laptop. Seats are first come, first served.</small></span></div>
    <div class="item"><span class="time">16:00–16:45</span><span class="what">Lightning talks</span></div>
    <div class="item"><span class="time">16:45–17:00</span><span class="what">Closing and group photo</span></div>
  </div>

  <div class="abs foot">
    <div><div class="k">Organized by</div><div class="v">AWS Student Builder Group MYU</div></div>
  </div>
</div>
<script>
  Cells.outline(8, 0, 4, 2);
  Cells.fill(10, 0, 2, 1, 'grad');
  Cells.fill(9, 1, 1, 1, 'teal');
  Cells.outline(0, 13, 1, 2);
  Cells.fill(0, 14, 1, 1, 'grad');
</script>
</body>
</html>
````

#### `poster/v2/sample-4-story-9x16.html`

Story, 9:16 (render at 1080×1920, check with `story`).

<!-- file: poster/v2/sample-4-story-9x16.html -->
````html
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<link rel="stylesheet" href="tokens.css">
<script src="cells.js"></script>
<style>
  /* STORY 1080x1920: keep text out of the top 270px and bottom 340px;
     cells may bleed into those bands, text and CTA may not. */
  .poster { --w: 1080px; --h: 1920px; --m: 120px; --s: 0.95; --tx: 50%; --ty: 30%; }
  .glow { width: 1200px; height: 1200px; left: -60px; top: 120px; }
  .lockup { left: 90px; top: 282px; }
  .main { left: 90px; right: 90px; top: 1036px; }
  .main .t-display { margin-top: 24px; font-size: 136px; white-space: nowrap; }
  .main .t-heading { margin-top: 28px; }
  .main .t-body { margin-top: 26px; }
  .cta { left: 90px; right: 90px; top: 1468px; }
  .safe-note { display: none; }
</style>
</head>
<body>
<div class="poster">
  <div class="texture"></div>
  <div class="glow"></div>
  <div class="cells"></div>

  <div class="abs lockup">
    <img class="aws" src="../assets/aws-logo.svg" alt="AWS">
    <div class="vbar"></div>
    <img class="mark" src="../assets/asbg-myu-mark.svg" alt="">
    <div class="org">AWS Student<br>Builder Group<span>MYU</span></div>
  </div>

  <div class="abs main">
    <div class="eyebrow t-label">Cloud 101 · Sat 16 Jan</div>
    <div class="t-display"><span class="hl">48 hrs</span> left.</div>
    <div class="t-heading">Registrations close<br>Thursday at midnight.</div>
    <div class="t-body">Only <span class="strong">12 seats</span> are left in Lab 3.</div>
  </div>

  <div class="abs cta"><b>Save your seat</b><span>link in bio</span></div>
</div>
<script>
  // a pixel hourglass in an outlined field, bleeding off the top edge
  Cells.outline(1, 3, 7, 5);
  Cells.glyph(2, 3, [
    'XXXXX',
    '.XXX.',
    '..G..',
    '.TTT.',
    'DDDDD',
  ]);
  Cells.fill(8, 2, 1, 1, 'grad');
  Cells.outline(8, 0, 1, 2);
  Cells.outline(0, 15, 2, 1);
  Cells.fill(0, 15, 1, 1, 'grad');
</script>
</body>
</html>
````

### A.5 Event series, 1:1

#### `poster/hackathon/series.css`

Shared layout for the 1:1 series.

<!-- file: poster/hackathon/series.css -->
````css
/* AI Hackathon 1:1 series. Built on design language v2 tokens.
   Shared layout: lockup top-left, cells top-right, hook in the middle,
   details bottom-left, hero tile bottom-right (QR or sponsor logo). */
.poster { --w: 1080px; --h: 1080px; --m: 90px; --s: 0.85; --tx: 80%; --ty: 15%; }
.glow { width: 900px; height: 900px; right: -380px; top: -380px; }

.lockup { left: 90px; top: 78px; }
.hook { left: 90px; right: 90px; top: 214px; }
.hook .t-display { margin-top: 20px; margin-left: -5px; font-size: 112px; }
.hook .t-heading { margin-top: 22px; }
.hook .t-body { margin-top: 22px; max-width: 880px; }

/* bottom-left details */
.details { left: 90px; width: 540px; }
.stack { display: flex; flex-direction: column; border-top: 1.5px solid var(--line-divider); }
.stack > div { display: flex; flex-direction: column; gap: 6px; padding: 15px 0; border-bottom: 1.5px solid var(--line-divider); }
.stack .k { font-family: var(--font-mono); font-size: 20px; color: var(--text-3); letter-spacing: 0.1em; text-transform: uppercase; }
.stack .v { font-family: var(--font-mono); font-size: 27px; font-weight: 700; line-height: 1.3; }
.details .cta { margin-top: 26px; height: 84px; }
.details .cta b { font-size: 30px; }
.details .cta span { font-size: 23px; }

/* bottom-right hero tile, 300 px wide */
.tile { right: 90px; width: 300px; border-radius: 18px; overflow: hidden; }
.tile.white { background: #FFFFFF; }
.tile-label { right: 90px; width: 300px; text-align: center; font-size: 20px; font-weight: 600; letter-spacing: 0.2em; text-transform: uppercase; color: var(--text-3); }

/* QR card: mint, so it reads as the poster's call to action */
.tile.qr { background: var(--mint); color: var(--ink); padding: 18px 18px 24px; box-shadow: 0 0 60px rgba(30, 227, 123, 0.18); }
.tile.qr img { display: block; width: 264px; height: 264px; }   /* 8 px per module, crisp */
.tile.qr .cap { margin-top: 4px; text-align: center; font-size: 22px; font-weight: 800; letter-spacing: 0.16em; text-transform: uppercase; }
.tile.qr .link { margin-top: 6px; text-align: center; font-family: var(--font-mono); font-size: 20px; font-weight: 700; }

/* sponsor row */
.sponsors { left: 90px; right: 90px; bottom: 90px; display: flex; align-items: center; gap: 28px; padding-top: 24px; border-top: 1.5px solid var(--line-divider); }
.sponsors .label { font-size: 20px; font-weight: 600; letter-spacing: 0.2em; text-transform: uppercase; color: var(--text-3); margin-right: auto; }
.sponsors .vbar { width: 1.5px; height: 44px; background: var(--line-divider); }
.sponsors .kiro { display: flex; align-items: center; gap: 12px; font-size: 30px; font-weight: 700; }
.sponsors .plate { background: #fff; border-radius: 10px; padding: 8px 14px; display: flex; }
````

#### `poster/hackathon/post-1-announcement-1x1.html`

Series announcement with QR card. Needs `qr-luma.svg` from `make-qr.js`.

<!-- file: poster/hackathon/post-1-announcement-1x1.html -->
````html
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<link rel="stylesheet" href="../v2/tokens.css">
<link rel="stylesheet" href="series.css">
<script src="../v2/cells.js"></script>
<style>
  .details { top: 506px; }
  .details .stack { height: 372px; }
  .details .stack > div { flex: 1; justify-content: center; padding: 0; }
  .tile { top: 506px; height: 372px; }
</style>
</head>
<body>
<div class="poster">
  <div class="texture"></div>
  <div class="glow"></div>
  <div class="cells"></div>

  <!-- AWS is listed with the sponsors, so the lockup carries only the group mark -->
  <div class="abs lockup">
    <img class="mark" src="../assets/asbg-myu-mark.svg" alt="">
    <div class="org">AWS Student<br>Builder Group<span>MYU</span></div>
  </div>

  <div class="abs hook">
    <div class="eyebrow t-label">Applications open</div>
    <div class="t-display">AI Hackathon</div>
    <div class="t-heading">Build with <span class="hl">Kiro</span></div>
  </div>

  <div class="abs details">
    <div class="stack">
      <div><span class="k">Date</span><span class="v">Sat 12 Dec 2026</span></div>
      <div><span class="k">Venue</span><span class="v">ABHI Head Office<br>D-12 Markaz, Islamabad</span></div>
      <div><span class="k">Teams</span><span class="v">Solo or up to 4</span></div>
    </div>
  </div>

  <div class="abs tile qr">
    <img id="qr" src="qr-luma.svg" alt="QR code to luma.com/julzfohj">
    <div class="cap">Scan to apply</div>
    <div class="link">luma.com/julzfohj</div>
  </div>

  <div class="abs sponsors">
    <span class="label">Official sponsors</span>
    <div class="kiro"><img src="../assets/kiro-logo.svg" width="46" height="46" alt="">Kiro</div>
    <div class="vbar"></div>
    <img src="../assets/aws-logo.svg" width="78" alt="AWS">
    <div class="vbar"></div>
    <div class="plate"><img src="../assets/abhi-logo.svg" height="40" alt="ABHI Microfinance Bank"></div>
  </div>
</div>
<script>
  Cells.outline(8, 0, 4, 2);
  Cells.fill(10, 0, 2, 1, 'grad');
  Cells.fill(9, 1, 1, 1, 'teal');
  Cells.fill(0, 11, 1, 1, 'grad');
</script>
</body>
</html>
````

#### `poster/hackathon/post-2-food-sponsor-1x1.html`

Sponsor spotlight, dark tile. Shows `poster/assets/ranchers-logo.png` when the file exists.

<!-- file: poster/hackathon/post-2-food-sponsor-1x1.html -->
````html
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<link rel="stylesheet" href="../v2/tokens.css">
<link rel="stylesheet" href="series.css">
<script src="../v2/cells.js"></script>
<style>
  /* Square slot for the official Ranchers logo (square artwork, own dark background).
     Rendered automatically from ../assets/ranchers-logo.png when that file exists.
     Manual placement: x 650, y 598, 340 x 340 px. */
  .details { top: 598px; width: 500px; }
  .tile-label { top: 556px; width: 340px; }
  .tile { top: 598px; width: 340px; height: 340px; background: #1A1A1A; border: 1.5px solid var(--line-cell); }
  .tile > img { width: 100%; height: 100%; object-fit: cover; display: block; }
</style>
</head>
<body>
<div class="poster">
  <div class="texture"></div>
  <div class="glow"></div>
  <div class="cells"></div>

  <div class="abs lockup">
    <img class="aws" src="../assets/aws-logo.svg" alt="AWS">
    <div class="vbar"></div>
    <img class="mark" src="../assets/asbg-myu-mark.svg" alt="">
    <div class="org">AWS Student<br>Builder Group<span>MYU</span></div>
  </div>

  <div class="abs hook">
    <div class="eyebrow t-label">AI Hackathon · Official food sponsor</div>
    <div class="t-display">Fuelled by<br><span class="hl">Ranchers.</span></div>
    <div class="t-body">Every builder eats well on the day, courtesy of <span class="strong">Ranchers Cafe</span>.</div>
  </div>

  <div class="abs details">
    <div class="stack">
      <div><span class="k">Date</span><span class="v">Sat 12 Dec 2026</span></div>
      <div><span class="k">Venue</span><span class="v">ABHI Head Office<br>D-12 Markaz, Islamabad</span></div>
    </div>
    <div class="cta"><b>Apply now</b><span>luma.com/julzfohj</span></div>
  </div>

  <div class="abs tile-label">Food sponsor</div>
  <div class="abs tile">
    <img src="../assets/ranchers-logo.png" alt="Ranchers Cafe" onerror="this.remove()">
  </div>
</div>
<script>
  Cells.outline(8, 0, 4, 2);
  Cells.fill(11, 0, 1, 1, 'grad');
  Cells.fill(8, 1, 1, 1, 'mint');
  Cells.fill(0, 11, 1, 1, 'grad');
</script>
</body>
</html>
````

#### `poster/hackathon/post-3-venue-sponsor-1x1.html`

Sponsor spotlight, white tile.

<!-- file: poster/hackathon/post-3-venue-sponsor-1x1.html -->
````html
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<link rel="stylesheet" href="../v2/tokens.css">
<link rel="stylesheet" href="series.css">
<script src="../v2/cells.js"></script>
<style>
  .details { top: 598px; width: 500px; }
  .tile-label { top: 556px; width: 340px; }
  .tile { top: 598px; width: 340px; height: 340px; display: grid; place-items: center; padding: 0 34px; }
  .tile img { width: 100%; height: auto; }
</style>
</head>
<body>
<div class="poster">
  <div class="texture"></div>
  <div class="glow"></div>
  <div class="cells"></div>

  <div class="abs lockup">
    <img class="aws" src="../assets/aws-logo.svg" alt="AWS">
    <div class="vbar"></div>
    <img class="mark" src="../assets/asbg-myu-mark.svg" alt="">
    <div class="org">AWS Student<br>Builder Group<span>MYU</span></div>
  </div>

  <div class="abs hook">
    <div class="eyebrow t-label">AI Hackathon · Venue sponsor</div>
    <div class="t-display">Hosted at<br><span class="hl">ABHI.</span></div>
    <div class="t-body"><span class="strong">ABHI Microfinance Bank</span> opens its Head Office to Islamabad's builders.</div>
  </div>

  <div class="abs details">
    <div class="stack">
      <div><span class="k">Date</span><span class="v">Sat 12 Dec 2026</span></div>
      <div><span class="k">Venue</span><span class="v">ABHI Head Office<br>D-12 Markaz, Islamabad</span></div>
    </div>
    <div class="cta"><b>Apply now</b><span>luma.com/julzfohj</span></div>
  </div>

  <div class="abs tile-label">Venue sponsor</div>
  <div class="abs tile white">
    <img src="../assets/abhi-logo.svg" alt="ABHI Microfinance Bank">
  </div>
</div>
<script>
  Cells.outline(8, 0, 4, 2);
  Cells.fill(9, 0, 1, 1, 'teal');
  Cells.fill(11, 1, 1, 1, 'grad');
  Cells.fill(0, 11, 1, 1, 'grad');
</script>
</body>
</html>
````

---

## Appendix B: Kiro steering file

Kiro loads steering files from `.kiro/steering/` at the start of a session. This one keeps the rules short, so it costs little context, and points Kiro to this document for everything else. The rebuild command writes it automatically. For account-wide use, upload it through Cloud Config ([0.3](#03-option-b-rules-on-every-session-of-your-account-cloud-config)).

#### `.kiro/steering/asbg-myu-design-language.md`

<!-- file: .kiro/steering/asbg-myu-design-language.md -->
````markdown
---
inclusion: always
---

# AWS Student Builder Group MYU: poster and post design rules (v2.1)

All posters, social posts and event graphics for AWS Student Builder Group MYU follow the design language in `ASBG-MYU-Design-Language.md` at the repository root. Read it before designing: it holds every token, component and template, and the toolkit source. If the `poster/` toolkit is missing, rebuild it with the command in Part 0.5 of that file. If the file itself is missing, ask the user to attach the design repository.

## Non-negotiables
- Dark grid, mint signal. Background `#0F1517` (flagship `#0A0F10`). Mint `#1EE37B` is the only accent: one payoff phrase per post, plus icons, the eyebrow bar, the CTA bar, the QR card and cells.
- Text on mint is ink `#0A0F10`, never white. Never pure black. Text colours: `#F2F5F4`, `#B3BFBC`, `#8C9A97`.
- Noto Sans for everything except data; Source Code Pro for dates, times, venues and links. Three text levels, about 1.6× apart. Running text at least 20 px on 1080 px canvases.
- Module 90 px on 1:1 and 4:5, 120 px on 9:16 and 16:9. Side margins 90 px (96 px on 16:9). Cells sit on whole modules; cells may bleed off edges, text never does. Stories: no text in the top 270 px or bottom 340 px.
- Official logo files only, each logo once per post. Never alter or recolour the AWS logo. Partner colours stay inside the partner's tile. If an official file is missing, leave the slot empty and tell the user; never publish a redrawn partner logo.
- Every post ends with an action: CTA bar, QR card or link.

## Before delivering a post
- `node poster/check.js <file.html> <width> <height> [story]` prints PASS.
- QR posts: `node poster/qr/verify-qr.js <file.html> <width> <height> "<link>"` prints PASS.
- Look at the rendered PNG. If a preview shows an old image, render to a new file name.
- Tell the user which details are placeholders or assumptions.
````

---

## Appendix C: Glossary

| Term | Meaning |
|---|---|
| **Module** | The grid unit of a format: 90 px on 1:1 and 4:5, 120 px on 9:16 and 16:9 |
| **Cell** | One module-sized square: outlined, or filled with mint, mint-600, teal or the gradient |
| **Outlined field** | A block of outlined cells, usually holding a glyph |
| **Pixel glyph** | A small icon drawn with filled cells |
| **Corner cluster** | One to four cells in the corner opposite the main cell field |
| **Edge strips** | Columns of cells down both sides of a flagship poster |
| **Hook** | The biggest line on a post, the first thing people read |
| **Payoff word** | The word in the hook set in mint |
| **Eyebrow** | The small CAPS line with a mint bar above the hook |
| **Meta strip** | Mono key/value row for date, time and venue between two hairlines |
| **Details stack** | Vertical version of the meta strip for narrow columns |
| **CTA bar** | The mint block with the action and the link |
| **QR card** | The mint card holding the QR code, its caption and the link |
| **Sponsor tile** | The square that holds one sponsor's logo on a spotlight post |
| **Lockup** | Our logo group: AWS logo, divider, chip mark and group name |
| **Ink** | `#0A0F10`, the dark colour used for text on mint |
| **Scale factor `s`** | The multiplier that adapts the type scale to a format |
| **Steering** | Kiro's instruction files in `.kiro/steering/`, loaded into every session |
