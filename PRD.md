# PRD — power-mix

US power mix explorer. Drag sources on a radar chart of 2025 US generation and watch power,
running cost, build cost and land use change. Live at **power-mix.evanappel.me** by
Sun 2026-12-27.

Interview: 2026-12-23. Decisions D-001 to D-007 in `DECISIONS.md`, confirmed 2026-12-24.

## Starting point

- `site/index.html`, 108 KB, imported unchanged from claude.ai artifact
  `Vj4tZNeAHjK814X9cZLmLX`. One file: markup, CSS, and a single inline script holding the
  data tables, the model math, the DOM rendering and persistence.
- Fully static. No backend, no API keys, no paid services. `window.claude?.hot` is
  optional-chained and is a no-op off claude.ai. `localStorage` (`powermix1`) holds the
  viewer's mix, and is wrapped in try/catch.
- External requests: Google Fonts (CSS + font files) only. The citation links are plain anchors.

## Goals

1. **Refactor** the single file into ES modules served without a build step:
   - `site/index.html`: markup + CSS
   - `site/data.js`: sources, refs, numeric figures
   - `site/content.js`: plant guides, glossary, prose
   - `site/model.js`: pure math, no DOM, unit-tested
   - `site/ui.js`: radar, DOM, tooltips, persistence
2. **Parity.** The refactored page renders exactly what the original renders. Proven by a
   golden test captured from the original file *before* any refactoring (see Check).
3. **Data review gate.** `DATA-REVIEW.md` lists every hard-coded figure with its value,
   citation and source URL. That covers numbers in `data.js` *and* numeric literals in
   `content.js` and the `index.html` prose (e.g. "4,425 TWh", "about 1%"). Evan spot-checks it before production goes live. The agent
   produces the list and does not judge the figures.
4. **Deploy** as an assets-only Cloudflare Worker (`wrangler.jsonc`, D-008) via Workers Builds:
   a merge to `main` runs `npx wrangler deploy`; other branches get Worker Previews
   (`npx wrangler preview`, noindex). Custom domain `power-mix.evanappel.me` via a `routes` entry with
   `custom_domain: true`, added after the data check. `workers_dev`/`preview_urls` stay
  explicit in `wrangler.jsonc`, since adding routes would otherwise turn them off.
5. **Launch extras:**
   - `_headers`, shipped only after group B (the inline script would violate `script-src 'self'`):
     - `default-src 'self'`
     - `script-src 'self' https://static.cloudflareinsights.com` (the edge-injected analytics
       beacon)
     - `style-src 'self' 'unsafe-inline' https://fonts.googleapis.com` (inline `style=`
       attributes are part of the parity baseline)
     - `font-src https://fonts.gstatic.com`
     - `connect-src 'self' https://cloudflareinsights.com`
     - `img-src 'self' data:`
     - `frame-ancestors 'none'`, `base-uri 'none'`, `form-action 'none'`
     - plus `X-Content-Type-Options: nosniff` and `Referrer-Policy: strict-origin-when-cross-origin`
     - Verify on the deployed preview with curl, and check for CSP violations once by eye.
   - Cloudflare Web Analytics (cookieless), enabled in the dashboard.
   - Open Graph / Twitter meta and a preview image.
   - A portfolio card on evanappel.me (enki repo, separate PR).

## Non-goals

- Changes to copy, data or UX. Bugs found during the refactor go to the backlog unless Evan
  approves a fix (parity bar, D-006).
- A bundler, minification or a framework.
- Accounts, a server, or anything that needs a secret.

## Stack

- Node 26 + **npm**. Dev dependencies only; nothing ships to production but `site/`.
- **Vitest** for the model unit tests, golden parity (jsdom), and site checks.
- **ESLint** for lint, **`tsc --checkJs`** (JSDoc types) for typecheck.
- **prek** runs lint + typecheck + tests on commit.
- `tsc` runs with `strict: false` (the terse original would drown in strict errors); tighten
  per module later.
- prek is already installed (`~/.local/bin/prek`); a fresh machine needs `brew install prek`.
- Python/uv is dropped from this repo (D-003). `project.toml` commands and the `CLAUDE.md`
  tool lines change to match.

## Check

- **Golden parity:** `tests/fixtures/original.html` is a frozen, sha-guarded copy of the
  artifact. It *is* the golden. `tests/golden.test.js` replays the same scripted journeys
  against both it and `site/index.html` in fresh jsdom instances and compares the full
  `<main>` markup, the tooltip and the saved `localStorage` state.
  - Journeys cover the baseline, presets × toggles, the shortfall and over-100 branches,
    radar drags, keyboard steps, undo/reset, table steppers, fill buttons, guide
    views/paging/tabs, tooltips, and saved-state restore and reject.
  - jsdom gaps (`ResizeObserver`, `matchMedia`, `scrollTo`, layout boxes, pointer
    capture) get the same deterministic stubs for both pages.
  - jsdom won't run `type=module` scripts, so the harness bundles module entry points to a
    classic IIFE with esbuild. This is test-only; production ships unbundled.
  - Limit: no real layout or fonts. Evan eyeballs the rendered preview once before launch.
- **Model unit tests:** `model.js` functions test-first as they are extracted.
- **Site checks:** every citation resolves; every source is cited; refs are https; every
  script/style/font host is on the allowlist; no `fetch`/XHR/beacon in code; the page loads
  without script errors.
- **CI:** a GitHub Actions `check` workflow runs `npm run check` on every PR and on pushes to
  `main`.
- Affected tests + lint + typecheck at each merge; the full suite before each merge to `main`.

## Review

A fresh-context adversarial subagent reviews every PR to `main`. High-severity findings go to
Evan to adjudicate; nothing is auto-actioned.

## Repo & release

- `EvanWAppel/power-mix`, **public** (D-005), created 2026-12-23 with standard branch
  protection: PR required, 0 approvals, stale approvals dismissed, no force-push or deletion.
- Worker `power-mix`: no build command; Workers Builds installs dev dependencies (that's how
  it gets the locked `wrangler`) on Node 26 from `.node-version`. `site/_headers` applies as on
  Pages; asset caching defaults to `max-age=0, must-revalidate` with ETags.
- Nothing merges or deploys without Evan's explicit approval.

## Open questions

- Keep the `*.workers.dev` URL on? On (proposed): PR preview URLs work; the page is public
  anyway, so a second address costs nothing. Off: origin closed for the domain atlas, no
  previews. Decide when confirming D-008.
