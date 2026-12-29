# DECISIONS — the Ledger

The durable *why*. One entry per decision with a **real trade-off** — what was chosen, what was rejected, and why. Append-only; newest at the bottom. The agent drafts the entry; the human confirms it.

> Entries D-001 to D-007 come from the 2026-12-23 interview; confirmed by Evan 2026-12-24.

## D-001 · Host on Cloudflare Pages (2026-12-23) — hosting superseded by D-008
**Chose:** Cloudflare Pages. **Rejected:** Vercel (mondaugen precedent), Railway (most apps).
**Why:** the site is one static directory and DNS already lives on Cloudflare, so the custom
domain needs no cross-provider CNAME. Railway is a container host, overkill for static files.
Likely sets the pattern for the sibling interactives.

## D-002 · ES modules, no build step (2026-12-23)
**Chose:** split into `data.js` / `content.js` / `model.js` / `ui.js`, served as native ES
modules. **Rejected:** Vite (build step, npm deps in the deploy path); data as fetched JSON
(an async load and a flash before render). **Why:** testable seams with nothing to build. Pages
serves `site/` as-is.

## D-003 · Vitest; drop Python from this repo (2026-12-23)
**Chose:** Vitest (+ jsdom) for all tests, ESLint, `tsc --checkJs`, npm. **Rejected:**
node:test + pytest (two runners), pytest shelling out to node (clunky). **Why:** the code is
JavaScript, and one toolchain beats two. Overrides the uv/pytest/ruff/ty house rules for this
repo only.

## D-004 · Deploy via Pages git integration (2026-12-23) — deploy superseded by D-008
**Chose:** Pages watches GitHub: PR → preview, merge to `main` → production. **Rejected:**
local `wrangler pages deploy` (no previews); GitHub Action + API token (one more secret).
**Why:** previews for free and no tokens to manage. Tests gate the *merge*: a GitHub Actions
`check` workflow (no secrets) runs on every PR. Pages itself runs no build or tests.

## D-005 · Public repo (2026-12-23)
**Chose:** public `EvanWAppel/power-mix` with standard branch protection. **Rejected:**
private. **Why:** a portfolio piece, and the source holds no secrets. `project.toml`
visibility changes to public.

## D-006 · Refactor bar is golden-output parity (2026-12-23)
**Chose:** capture rendered outputs from the original file first; the refactor must match them
exactly. **Rejected:** parity with allowed fixes along the way. **Why:** a refactor that also
changes behaviour can't be verified. Bugs found go to the backlog.

## D-007 · Data review via DATA-REVIEW.md (2026-12-23)
**Chose:** a checklist generated from `data.js`, which Evan ticks off before launch.
**Rejected:** a claude.ai artifact page; no gate. **Why:** tracked in git, regenerated when
the data changes, and the human (not the agent) judges the figures.

## D-008 · Host as an assets-only Worker, not Pages (2026-12-24)
**Chose:** an assets-only Cloudflare Worker configured in `wrangler.jsonc`, deployed by
Workers Builds (`npx wrangler deploy` on `main`, Worker Previews via `npx wrangler preview` on
other branches). **Rejected:** Pages (D-001/D-004's original choice). **Why:** Cloudflare is moving
static hosting from Pages to Workers; the config lives in the repo instead of a dashboard;
`_headers` and default caching carry over unchanged, verified locally with `wrangler dev`.
The custom domain is a `routes` entry, so changes are reviewed in a PR (the first one was
added in the dashboard on 2026-12-24 and codified in `routes` the same day). From then on,
domains are managed in config only: each deploy sets `routes` as the Worker's full set. Supersedes the hosting
part of D-001 and the deploy part of D-004. Confirmed by Evan 2026-12-24, with the
`*.workers.dev` URL and preview URLs kept on: PR previews work, and a second address to a
public page costs nothing.

## D-009 · Launch on a spot-check, not a full tick-through (2026-12-24)
**Chose:** go live after Evan spot-checked `DATA-REVIEW.md` against its sources. **Rejected:**
ticking all 276 rows first. **Why:** the figures come from a page already built on cited
sources; a spot-check catches systematic errors at a fraction of the time. Accepted cost: rows
stay unticked in the file, so it does not record which ones were checked.

## D-010 · Require the CI check on main (2026-12-25)
**Chose:** branch protection on `main` requires the GitHub Actions `check` job (lint,
typecheck, tests) to pass before merging; everything else stays at the standard protection.
**Rejected:** the standard protection as-is (no required checks), which let a PR merge on red;
also requiring the Workers Builds preview check. **Why:** the tests are the deploy gate (D-004,
D-008: Workers Builds deploys whatever lands on `main`), so a red PR shouldn't be mergeable.
The Cloudflare check stays optional so a Cloudflare outage can't block merges. Departs from
the standard protection in Evan's global rules for this repo only. Confirmed by Evan
2026-12-25.

## D-011 · Pin the radar; figures go below it on narrow screens (2026-12-28)
**Chose:** top-align the chart beside the text on wide screens, and put it above the figures
below 880px. **Rejected:** keeping the figures on top and reserving room for their tallest
text. **Why:** the figures and the limit warning change height on every drag, which moved the
chart: dragging one source in and out shifted it by as much as 74px on desktop and 147px at
phone width. Reserved heights break whenever the copy
or font changes; this order can't push the chart. Cost: on narrow screens the chart now comes before
the numbers, and Tab still reaches the citation links in the numbers before the chart. Confirmed by Evan
2026-12-28 (merged in PR #11).

## D-012 · One color per source; parity covers meaning, not looks (2026-12-28) — draft, awaiting Evan
**Chose:** give each of the eight sources its own color and use it wherever that source is drawn
(radar facets, stacked power meter, cost bars, land squares, guide), set in Archivo, with the
guide on black in both themes. **Rejected:** restyling around the single orange, which can't say
which source is which. **Why:** the page is about eight things trading places, so color does that
work. Cost: eight hues is the most a chart can carry. Biomass green and geothermal red are the
closest pair for color-blind readers, and coal is deliberately near-black, so every colored mark
sits next to its name.
Land is now squares to scale instead of bars: area reads as area, but close values are harder to
compare by eye, so each keeps its figure.
The golden test (D-006) compared exact markup, which no redesign can pass. It now strips looks
(classes, inline styles, shapes, empty bars) from both pages and still compares every word, link,
control, label, state and saved value, in order. **Rejected:** deleting it, or re-freezing the
baseline on the new page. `tests/geometry.test.js` checks sizes and positions against the original
instead, on one saved mix.
