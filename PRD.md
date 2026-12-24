# PRD — power-mix

US power mix explorer. Drag sources on a radar chart of 2025 US generation and watch power,
running cost, build cost and land use change. Live at **power-mix.evanappel.me** by
Sun 2026-12-27.

Interview: 2026-12-23. Decisions are drafted in `DECISIONS.md` (D-001 to D-007) and need
Evan's confirmation.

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
   citation and source URL. Evan spot-checks it before production goes live. The agent
   produces the list and does not judge the figures.
4. **Deploy** on Cloudflare Pages via git integration: every PR gets a preview, and a merge to
   `main` deploys production. Custom domain `power-mix.evanappel.me`.
5. **Launch extras:**
   - `_headers` with a CSP (self + Google Fonts + Cloudflare Web Analytics), `nosniff`,
     `Referrer-Policy`, `frame-ancestors 'none'`.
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
- Python/uv is dropped from this repo (D-003). `project.toml` commands and the `CLAUDE.md`
  tool lines change to match.

## Check

- **Golden parity:** load the *original* `index.html` in jsdom and record the rendered text of
  `#stats`, `#fill`, `#bill`, `#lands`, `#lims` and `#tb` for: the 2025 baseline, each of the 3
  presets, and each preset with the `firm` and `gap` toggles flipped. The fixture is committed.
  The refactored page must match it byte for byte.
- **Model unit tests:** `model.js` functions test-first as they are extracted.
- **Site checks:** every `[[cite]]` resolves to a `REF` id; every `REF` is used; every
  script/style/font host is on the CSP allowlist; the page loads in jsdom without errors.
- Affected tests + lint + typecheck at each merge; the full suite before each merge to `main`.

## Review

A fresh-context adversarial subagent reviews every PR to `main`. High-severity findings go to
Evan to adjudicate; nothing is auto-actioned.

## Repo & release

- `EvanWAppel/power-mix`, **public** (D-005), with standard branch protection: PR required,
  0 approvals, stale approvals dismissed, no force-push or deletion.
- Nothing merges or deploys without Evan's explicit approval.

## Open questions

- Preview image source: a headless screenshot I generate (Playwright CLI, not the Chrome
  extension), or one Evan supplies? Decide at T-09.
