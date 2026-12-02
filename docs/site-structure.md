# Site structure (from December 2026)

wireforum.org is the permanent home of the WIRE Forum, with one section per year.

| Address | Page | Where the content lives |
| --- | --- | --- |
| `/` | Landing page (wildlife hero, editions, contact) | `web/src/pages/index.astro`, `web/src/lib/editions.ts` |
| `/editions` | All editions | `web/src/lib/editions.ts` |
| `/about` | About the WIRE Forum | `web/src/pages/about.astro` (partners from Sanity) |
| `/contact` | Contact | `CONTACT_EMAIL` in `web/src/lib/editions.ts` |
| `/2026` | WIRE 2026 overview and evaluation charts | `web/src/pages/2026/index.astro`, numbers in `WIRE_2026` in `editions.ts` |
| `/2026/programme` | The agenda, as held | Sanity (programme days and sessions) |
| `/2026/outcomes` | Final report, highlights per day, evaluation | Report files from Sanity; text in the page file |
| `/2026/gender-survey` | Gender survey summary + PDF | Page file; PDF in `web/public/documents/2026/` |
| `/2026/documents` | Documents (logistics notes left out) | Sanity documents |
| `/2026/gallery` | Photo albums | Sanity albums |
| `/2027` | WIRE 2027 · Hong Kong | `web/src/pages/2027/index.astro` |

## Publishing the final report

In the Studio, add one document per language (English, French, Portuguese) with **Category: Reports**, the PDF attached, the language set, and **Approved** ticked, then publish. The report then appears on `/2026/outcomes` (as language buttons) and `/2026/documents`. Use the public copy without the participant list (Annex B).

## Old addresses

Links from the single-event site redirect permanently (301), in `web/src/middleware.ts` (`MOVED`) and `redirects` in `web/astro.config.mjs`:

`/agenda`, `/programme` → `/2026/programme` · `/downloads`, `/resources` → `/2026/documents` · `/gallery/*` → `/2026/gallery/*` · `/announcements` → `/2026/outcomes` · `/participant-information/*`, `/ram-timetable/*` → `/2026`.

## Adding a year

Add the edition to `EDITIONS` in `web/src/lib/editions.ts` and create `web/src/pages/<year>/`. Moving editions into Sanity is a possible later step.

## Design

Simple, Apple-like layout. The landing page uses warm savanna tones (`savanna`, `acacia` colours in `global.css`). Frosted glass (`glass`, `glass-dark` utilities and the header) is used only on the header, menus and cards, with solid fallbacks for browsers without blur and for visitors who ask for reduced transparency.
