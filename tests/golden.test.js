// Golden parity: the live site must say and do exactly what the frozen original does.
// Since the redesign (DECISIONS D-012) it may look different: see meaning() in harness.js
// for what is set aside. Wording changed on purpose is listed in REWORDED.
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { describe, expect, test } from "vitest";
import { play, reword } from "./harness.js";
import { SCENARIOS } from "./scenarios.js";

const ORIGINAL = "tests/fixtures/original.html";
const SITE = "site/index.html";
// sha256 of the artifact as imported (commit 151e0f2). The baseline must never drift.
const ORIGINAL_SHA = "3e4419b0fb3f2dce2eb6af6072715b79402f4e44807a82424b299c35e0e9ea27";

/** Original wording → the redesign's wording. @type {[string, string][]} */
const REWORDED = [["The black line on each bar is 2025.", "Squares are to scale. The dashed outline is 2025."]];

test("frozen original is untouched", () => {
  const sha = createHash("sha256").update(readFileSync(ORIGINAL)).digest("hex");
  expect(sha).toBe(ORIGINAL_SHA);
});

describe.each(SCENARIOS)("$name", (scenario) => {
  test("matches the original", async () => {
    const [want, got] = await Promise.all([play(ORIGINAL, scenario).then((r) => reword(r, REWORDED)), play(SITE, scenario)]);
    // Section text first: a readable diff when parity breaks.
    expect(got.sections).toEqual(want.sections);
    expect(got).toEqual(want);
  });
});
