// The model is pure: shares in, costs, land and carbon out. Invariants first, then a few
// hand-checkable cases built from the figures in data.js.
import { describe, expect, test } from "vitest";
import { FIX, HOOK, LU, RATE, S, SF, T } from "../site/data.js";
import { B, crf, eco, FP, ix, land, LP, mid, model, move, sum, total } from "../site/model.js";

const at = (id) => ix(id);

describe("baseline", () => {
  test("2025 shares plus the fixed sources make 100%", () => {
    // The cited TWh sum 0.001 TWh above T, from rounding in the source tables.
    expect(total(B)).toBeCloseTo(100, 4);
    expect(FP).toBeCloseTo((FIX / T) * 100, 12);
  });

  test("the 2025 mix needs nothing built or closed", () => {
    const m = model(B, true, false);
    expect(m.L).toEqual([]);
    expect([m.lo, m.hi, m.mid, m.pay, m.bw]).toEqual([0, 0, 0, 0, 0]);
  });

  test("running cost is generation times $/MWh, in $B", () => {
    const want = sum(S.map((s) => (s.g * s.r) / 1000));
    expect(model(B, true, false).run).toBeCloseTo(want, 9);
  });

  test("carbon is generation times tonnes per MWh", () => {
    expect(model(B, true, false).co).toBeCloseTo(sum(S.map((s) => s.g * s.co)), 6);
  });
});

describe("helpers", () => {
  test("crf repays a loan: 7% over 30 years", () => {
    expect(RATE).toBe(0.07);
    expect(crf(30)).toBeCloseTo(0.0805864, 6);
  });

  test("mid and sum", () => {
    expect(mid([2, 6])).toBe(4);
    expect(sum([1, 2, 3])).toBe(6);
  });

  test("ix finds a source by id, -1 when missing", () => {
    expect(S[ix("solar")].id).toBe("solar");
    expect(ix("unobtainium")).toBe(-1);
  });

  test("move shifts share between sources and keeps the total", () => {
    const a = move("coal", 1, { wind: 0.5, solar: 0.5 });
    expect(a[at("coal")]).toBe(0);
    expect(a[at("wind")]).toBeCloseTo(B[at("wind")] + B[at("coal")] / 2, 12);
    expect(total(a)).toBeCloseTo(total(B), 9);
  });

  test("move leaves the baseline untouched", () => {
    const before = [...B];
    move("gas", 0.5, { nuclear: 1 });
    expect(B).toEqual(before);
  });
});

describe("land", () => {
  test("square feet for a share, with and without spacing", () => {
    const i = at("wind");
    const twh = (B[i] * T) / 100;
    expect(land(i, B[i], false)).toBeCloseTo(twh * LU.wind[0] * SF, 3);
    expect(land(i, B[i], true)).toBeCloseTo(twh * LU.wind[1] * SF, 3);
  });

  test("no share, no land", () => {
    expect(land(at("solar"), 0, true)).toBe(0);
  });
});

describe("replacing coal with gas", () => {
  const a = move("coal", 1, { gas: 1 });
  const m = model(a, true, false);
  const g = S[at("gas")];
  const added = S[at("coal")].g; // TWh a year gas must add
  const gw = added / (g.f * 8.76);

  test("builds gas, closes coal, hooks up the new plants, backs up the peak", () => {
    // Coal counts 84% toward peak demand, gas 75%: the gap is bought as batteries.
    expect(m.L.map((l) => l.t)).toEqual(["Build gas", "Close coal", "Connect new plants to the grid", "Build batteries"]);
  });

  test("new gas capacity is the lost energy over gas's capacity factor", () => {
    expect(m.L[0].w).toBeCloseTo(gw, 9);
    g.k.forEach((k, j) => expect(m.L[0].c[j]).toBeCloseTo((gw * k) / 1000, 9));
    for (const c of m.L[2].c) expect(c).toBeCloseTo((gw * HOOK) / 1000, 9);
  });

  test("closing all coal retires all coal capacity", () => {
    expect(m.L[1].w).toBeCloseTo(S[at("coal")].c, 9);
    expect(m.L[1].x).toBe(1);
  });

  test("bill bounds bracket the midpoint", () => {
    expect(m.lo).toBeLessThan(m.hi);
    expect(m.mid).toBeCloseTo((m.lo + m.hi) / 2, 12);
  });
});

describe("batteries", () => {
  const a = move("coal", 1, { wind: 0.5, solar: 0.5 });

  test("wind and solar for coal needs batteries when firm power counts", () => {
    const m = model(a, true, false);
    expect(m.bw).toBeGreaterThan(0);
    expect(m.L.at(-1).t).toBe("Build batteries");
  });

  test("no batteries when the toggle is off", () => {
    const m = model(a, false, false);
    expect(m.bw).toBe(0);
    expect(m.L.some((l) => l.t === "Build batteries")).toBe(false);
  });

  test("spacing changes land, never cost", () => {
    const off = model(a, true, false), on = model(a, true, true);
    expect(on.lo).toBe(off.lo);
    expect(on.L.find((l) => l.t === "Build wind").q).toBeGreaterThan(off.L.find((l) => l.t === "Build wind").q);
  });
});

describe("limits and economics", () => {
  test("limit shares exist only for capped sources", () => {
    expect(LP("hydro")).toBeGreaterThan(B[at("hydro")]);
    expect(Number.isNaN(LP("solar"))).toBe(true);
  });

  test("economics: total is build repayment plus running cost", () => {
    for (const e of eco) {
      const s = S[at(e.id)];
      expect(e.t).toBeCloseTo(e.b + s.r, 9);
      expect(e.u).toBeCloseTo(s.r - e.f, 9);
    }
  });
});
