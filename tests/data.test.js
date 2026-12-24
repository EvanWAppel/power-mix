// Shape of the figures: catches a typo'd id or a missing entry before the page does.
import { expect, test } from "vitest";
import { ENV, LU, REF, S } from "../site/data.js";

const ids = S.map((s) => s.id);

test("source and reference ids are unique", () => {
  expect(new Set(ids).size).toBe(ids.length);
  expect(new Set(REF.map((r) => r[0])).size).toBe(REF.length);
});

test("every source has land and environment figures", () => {
  expect(Object.keys(LU).sort()).toEqual([...ids].sort());
  expect(Object.keys(ENV).sort()).toEqual([...ids].sort());
});

test("build cost ranges run low to high", () => {
  for (const s of S) expect(s.k[0], s.id).toBeLessThanOrEqual(s.k[1]);
});

test("shares and factors are fractions", () => {
  for (const s of S) {
    for (const k of /** @type {const} */ (["f", "e"])) {
      expect(s[k], `${s.id}.${k}`).toBeGreaterThan(0);
      expect(s[k], `${s.id}.${k}`).toBeLessThanOrEqual(1);
    }
  }
});
