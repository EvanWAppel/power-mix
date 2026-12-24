# TASKS — power-mix

`[ ]` todo · `[~]` in progress · `[x]` done · `[!]` blocked.

Target: power-mix.evanappel.me live by Sun 2026-12-27. Groups run in order.

## A — Foundation (linear)

- [x] T-00 Requirements interview → PRD, TASKS, DECISIONS drafts
- [ ] T-01 Tooling: `package.json` (npm), Vitest + jsdom, ESLint, `tsc --checkJs`, prek
      config; `.gitignore` node_modules; update `project.toml` commands + `CLAUDE.md` tool lines
- [ ] T-02 Golden baseline: jsdom harness over the **original** `index.html`; capture
      rendered outputs for 2025, the 3 presets, and the `firm`/`gap` toggles → committed fixture
- [ ] T-03 Site checks: citations resolve, all refs used, host allowlist, page loads clean

## B — Refactor (linear: every step touches index.html, so no fan-out)

- [ ] T-04 Extract `data.js` (T, FIX, REF, sources S, B, LU, LIM …); golden stays green
- [ ] T-05 Extract `content.js` (PL guides, ENV, IM, NM, GL glossary)
- [ ] T-06 Extract `model.js`, pure; unit tests first for model/land/limits/bill
- [ ] T-07 Extract `ui.js`; `index.html` is markup + CSS + one module tag
- [ ] T-08 Review + merge group B (full suite first)

## C — Launch extras (parallel-eligible: disjoint files)

- [ ] T-09 `DATA-REVIEW.md` generated from `data.js` (script + test that it's current) → Evan checks
- [ ] T-10 `site/_headers`: CSP + security headers; test the CSP matches what the page loads
- [ ] T-11 OG/Twitter meta + preview image (source: see PRD open questions)
- [ ] T-12 enki: portfolio card for power-mix (separate repo, separate PR)

## D — Deploy

- [ ] T-13 Create public `EvanWAppel/power-mix`, push, apply branch protection
- [ ] T-14 Cloudflare Pages: connect repo (Evan, dashboard), output dir `site`, no build cmd
- [ ] T-15 Custom domain power-mix.evanappel.me + Web Analytics (Evan, dashboard)
- [ ] T-16 Verify with curl (200, headers, CSP, assets); update `project.toml` [deploy];
      refresh domain atlas
