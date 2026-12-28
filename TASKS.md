# TASKS — power-mix

`[ ]` todo · `[~]` in progress · `[x]` done · `[!]` blocked.

Target: power-mix.evanappel.me live by Sun 2026-12-27. Groups run in order.

## A — Foundation (linear)

- [x] T-00 Requirements interview → PRD, TASKS, DECISIONS drafts
- [x] T-01 Tooling: `package.json` (npm), Vitest + jsdom, ESLint, `tsc --checkJs` (strict off),
      prek config, GitHub Actions `check` workflow; `.gitignore` node_modules; update
      `project.toml` commands + `CLAUDE.md` tool lines
- [x] T-02 Golden baseline: freeze the original as a sha-guarded fixture; jsdom harness
      (stubs + esbuild for modules) replays journeys against original and site, incl. the
      shortfall/over-100 branches, drags, keys, undo/reset, guide, tooltips, restore
- [x] T-03 Site checks: citations resolve, all refs used, host allowlist, page loads clean

## B — Refactor (linear: every step touches index.html, so no fan-out)

- [x] T-04 Extract `data.js` (T, FIX, REF, sources S, B, LU, LIM …); golden stays green
- [x] T-05 Extract `content.js` (PL guides, ENV, IM, NM, GL glossary)
- [x] T-06 Extract `model.js`, pure; unit tests first for model/land/limits/bill; formatters
      to `format.js` (also pure, unit-tested)
- [x] T-07 Extract `ui.js`; `index.html` is markup + CSS + one module tag
- [x] T-08 Review + merge group B (full suite first)
- [x] T-17 `ui.js` type-checked: `$` lookups typed `any`, a handful of casts; a planted
      missing `model()` argument now fails `tsc`. Values read from the DOM stay unchecked.
      (2026-12-25)

## C — Launch extras (parallel-eligible: disjoint files)

- [x] T-09 `DATA-REVIEW.md` generated from `data.js` plus numeric literals in `content.js` and
      `index.html` prose (script + test that it's current) → Evan checks
- [x] T-10 `site/_headers`: CSP per PRD + security headers (after group B); test it matches
      the allowlist; curl-verify on the preview
- [x] T-11 OG/Twitter meta + preview image (headless Chrome screenshot, 1600×840 → 1200×630)
- [x] T-12 enki: portfolio card for power-mix, live at evanappel.me/projects/power-mix
      (enki#92 closed; its changes landed in a later enki PR)

## D — Deploy

- [x] T-13 Create public `EvanWAppel/power-mix`, push, apply branch protection (2026-12-23)
- [x] T-14a `wrangler.jsonc` (assets-only Worker), wrangler dev dep, `.node-version`; verified
      locally with `wrangler dev` + curl (D-008)
- [x] T-14 Workers Builds: Worker `power-mix`, previews on (2026-12-24)
- [x] T-14b CI `check` required on `main` (Evan's OK 2026-12-25); Workers preview build not
      required, so a Cloudflare hiccup can't block merges (D-010)
- [x] T-15 Custom domain power-mix.evanappel.me (added in dashboard, codified in `routes`)
- [x] T-15b Web Analytics: zone-wide automatic setup on evanappel.me; beacon injection confirmed 2026-12-25
- [x] T-16 Verified with curl 2026-12-24: both hosts 200, headers + CSP, modules
      text/javascript, `_headers` 404, live files byte-identical to main; `project.toml` [deploy]
- [x] T-16b Domain atlas refreshed 2026-12-24 (power-mix: new → public)
- [ ] T-16c Re-scrape the link preview in the Facebook/LinkedIn debuggers (optional, Evan:
      both need a signed-in browser)

## E — Redesign

- [~] T-18 Visual redesign: one color per source, Archivo, land squares to scale, new preview
      image; parity test covers meaning, geometry tested separately (D-012). In review.
