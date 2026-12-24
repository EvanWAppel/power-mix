// DATA-REVIEW.md must list exactly what the site shows today, so the human check stays honest.
import { readFileSync } from "node:fs";
import { expect, test } from "vitest";
import { OUT, render, ticks } from "../scripts/data-review.js";

test("DATA-REVIEW.md is current (run npm run data-review)", () => {
  const file = readFileSync(OUT, "utf8");
  expect(file).toBe(render(ticks(file)));
});

test("every credited source exists", () => {
  expect(render()).not.toMatch(/\*\*\w+\?\*\*/);
});

test("ticks survive regeneration, and only for rows that still exist", () => {
  const blank = render();
  const id = /^- \[ \] `([^`]+)`/m.exec(blank)[1];
  const done = ticks(render(new Set([id, "gone~deadbeef"])));
  expect(done).toEqual(new Set([id]));
});

test("covers data, content and page copy", () => {
  const out = render();
  for (const id of ["`T`", "`S.solar.k`", "`LU.wind`", "`ENV.coal`", "`GL.", "`index.html~"]) expect(out).toContain(id);
});
