# Connected Montgomery — concept prototype

> **Concept prototype by Vorentoe. Not an official Montgomery County product. Sample content.**

A clickable, mobile-first prototype of **Connected Montgomery**, a countywide resident app proposed in the December 2026
[Transition Committee Recommendations](https://www.willjawando.com/transition/recommendations/) for County Executive Will
Jawando's first 100 days ("Build Connected Montgomery, a countywide resident app"): a single digital hub for County services,
emergency alerts, County Council meetings, community events and 311. The prototype is built to be easier to use for residents
who face language or accessibility barriers.

The transition describes its recommendations as a starting point for the administration to consider, not final decisions. The
report is published on the transition's own site; a County-hosted copy (`/office-county-executive/about-office-county-executive/first-100-days-recommendations`)
returned 404 on 2026-12-17. The County's official transition page is [Our Moment Montgomery](https://www.montgomerycountymd.gov/office-county-executive/our-moment-montgomery).
Note that the County already runs a different app with a similar name, **Connect Montgomery** (cable access video, launched August 2026).

## It complements, it does not replace

Montgomery County already runs strong resident tools. This prototype is a **front door** to them, not a rebuild:

| County system | What the prototype does |
| --- | --- |
| **MC311** (311 / 240-777-0311) | The Report flow builds a ready-to-submit summary and **hands off to MC311**. The prototype never submits requests. |
| **Monty** (the County's AI chat assistant) | "Ask Montgomery" **links to the County's Monty page**, where the chat starts. There is no competing chatbot in this app. |
| **Alert Montgomery** | The Alerts tab shows sample alerts and links to the official sign-up page. |
| **County Council** | Meeting cards link to official agendas, staff reports and the live stream. |
| **Open data portal** | "Service pulse" shows totals computed from the County's public MC311 service request data. |
| **Community Connect Portal** | Left in place; a production app would link to it, not duplicate it. |

The same statement appears in the app on **More → About this prototype**.

## Screens

- **Home — Today in Montgomery:** latest alert, quick actions, sample trash-day lookup, next Council meeting, events, MC311 numbers.
- **Services:** plain-language, typo-tolerant search with synonyms ("pothole" → road repair, "couch" → bulk trash, "dog license" → pet licensing) and category filters. Every item links to an official County page.
- **Report (311):** guided form (category, location, local-only photo preview, description) → copyable summary → "Continue on MC311".
- **Alerts:** sample alert feed sorted by severity + Alert Montgomery sign-up.
- **Council:** upcoming sample meetings + official agendas and live stream.
- **Ask Montgomery:** explains the hand-off to Monty and links to it.
- **Service pulse:** MC311 request volume by month and category, with a data table view.
- **Language & accessibility:** English, Español, 中文, Français, 한국어, Tiếng Việt, አማርኛ; text size (100–150%); high contrast. Settings stay on the device.

Desktop shows the app inside a phone frame with a short pitch panel; mobile is full-screen with a bottom tab bar.

## What is sample or unverified

- All alerts, meetings and events are invented (`src/data/sample-content.ts`). The demo "today" is fixed at 2026-12-17.
- The trash-day result uses a made-up schedule (`src/lib/trash.ts`); the card links to the County's real lookup.
- Service pulse is **real data**: totals for MC311 requests opened 2026-06-01 to 2026-12-16, retrieved 2026-12-17. It is a snapshot, and December is a partial month. If the totals file is empty, the screen falls back to 500 synthetic rows (`src/data/mc311-sample.ts`) labeled *"Sample data"*.
- Non-English UI strings are **machine-drafted** and labeled in the app as needing review by a County translator. Service descriptions and sample content are English only.
- Official links live in `src/data/links.ts`, each with `sourceUrl` and `retrievedDate`. All were re-checked on their official pages on 2026-12-17. Entries marked `needsVerification: true` (currently only the ActiveMONTGOMERY registration site, which blocks automated checks) must be opened by hand before any real use (see the in-app About screen).

## Develop

```bash
npm ci            # .npmrc sets legacy-peer-deps=true
npm run dev       # http://localhost:3000
npm test          # Vitest: pure logic + screen tests
npm run typecheck
npm run build
```

Stack: Next.js 15 App Router, TypeScript, Tailwind CSS v4, Vitest + Testing Library, zod. Font: Source Sans 3 via `next/font/google`. The build needs internet access to Google Fonts. In an offline sandbox you can point `NEXT_FONT_GOOGLE_MOCKED_RESPONSES` at a mock file to check the build.

### Refreshing the MC311 data

Needs Node 22.18+ and internet access:

```bash
node scripts/fetch-mc311.mjs --from 2026-06-01 --to 2026-12-16   # the range committed now
node scripts/fetch-mc311.mjs                                     # last 6 full months + this month so far
```

The script reads three fields (opened, closed, area) from the County's public view [MC311ServiceRequests-API](https://data.montgomerycountymd.gov/d/jrcn-in39), about 20 MB for six months. It checks the column titles, counts requests by month and area, compares every count with the portal's own, and writes nothing if any differ. Only totals go into `src/data/mc311-live.json` (about 14 KB); no request rows, addresses or ZIP codes are kept.

- The parent dataset, `xtyh-brr2`, asked for a login when checked on 2026-12-17, and its CSV download link returned HTTP 410. The County could close the public view too; the committed totals would keep working.
- Keep `--to` on or before the demo "today" (2026-12-17), or move that date as well. A test checks this.
- To go back to sample data, reset the file to `{ "generatedAt": null, "totals": null }`.

## Layout

```
src/app/                 screens (/, /services, /report, /alerts, /council, /more, /ask, /pulse, /access, /about)
src/components/          app shell, prefs provider (language/text size/contrast), UI pieces, icons, bar charts
src/lib/                 pure, tested logic: search, i18n, report, mc311 aggregation, trash, council, alerts, prefs
src/data/                official links registry, services directory, sample content, MC311 sample + live loader
scripts/                 fetch-mc311.mjs + mc311-transform.mjs (tested from src/lib/mc311-transform.test.ts)
```

## Design and accessibility

- Palette: County-style deep blue `#003c71`, white, ink `#0b0d12`, gold `#f2b705` accent (never text on white), coral `#d64545` for alerts and errors only. Dark mode follows `prefers-color-scheme`.
- Landmarks (header, main, nav, footer), a skip link, labeled inputs, visible 3px focus rings, touch targets of 44px or more, no horizontal scroll at 360px (checked at 150% text in Amharic with high contrast), and charts with a table view.
- Simple inline SVG icons; no emoji.

## Deploy

`Jenkinsfile`: install → test → typecheck → build → Railway staging on `main`. The Railway service also deploys from GitHub on every push to `main`.

Railway settings live in `.railway/railway.ts` (Railway infrastructure as code), generated from `railway.json` with `railway config migrate`. Service variables are unmanaged, so the file never reads or writes secrets. Preview and apply changes from the repo root:

```bash
railway config plan    # preview only
railway config apply   # changes the linked Railway environment
```

`railway.json` is no longer read by the service and can be removed once the IaC file has been applied.
