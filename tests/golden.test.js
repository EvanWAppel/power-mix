// Golden parity: the live site must render exactly what the frozen original renders.
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { describe, expect, test } from "vitest";
import { play } from "./harness.js";
import { SCENARIOS } from "./scenarios.js";

const ORIGINAL = "tests/fixtures/original.html";
const SITE = "site/index.html";
// sha256 of the artifact as imported (commit 151e0f2). The baseline must never drift.
const ORIGINAL_SHA = "3e4419b0fb3f2dce2eb6af6072715b79402f4e44807a82424b299c35e0e9ea27";

test("frozen original is untouched", () => {
  const sha = createHash("sha256").update(readFileSync(ORIGINAL)).digest("hex");
  expect(sha).toBe(ORIGINAL_SHA);
});

describe.each(SCENARIOS)("$name", (scenario) => {
  test("matches the original", async () => {
    const [want, got] = await Promise.all([play(ORIGINAL, scenario), play(SITE, scenario)]);
    // Section text first: a readable diff when parity breaks.
    expect(got.sections).toEqual(want.sections);
    expect(got).toEqual(want);
  });
});
