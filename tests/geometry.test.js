// What the drawings say. golden.test.js sets looks aside, so sizes and positions are
// checked here against the frozen original, on a restored mix (drawn without animation).
import { afterAll, beforeAll, expect, test } from "vitest";
import { S } from "../site/data.js";
import { load, run } from "./harness.js";

const storage = { powermix1: JSON.stringify({ v: [10, 30, 20, 5, 1, 1, 20, 12.3], firm: true, space: false, view: "how" }) };
/** @type {import("jsdom").JSDOM[]} */
let pages;
beforeAll(() => {
  pages = ["tests/fixtures/original.html", "site/index.html"].map((p) => load(p, { storage }));
});
afterAll(() => pages.forEach((p) => p.window.close()));

/** @param {string} sel @param {(e: any) => any} read */
const both = (sel, read) => pages.map((p) => [...p.window.document.querySelectorAll(sel)].map(read));

test("radar handles sit where the original puts them", () => {
  const [want, got] = both("#radar .h", (e) => e.getAttribute("transform"));
  expect(want).toHaveLength(S.length);
  expect(got).toEqual(want);
});

test("each facet's tip is its source's handle", () => {
  const [, handles] = both("#radar .h", (e) => /\((.+)\)/.exec(e.getAttribute("transform"))[1]);
  const tips = [...pages[1].window.document.querySelectorAll("#now g")].map((g) => [...g.children].map((p) => p.getAttribute("points").split(" ").at(-1)));
  expect(tips).toEqual(handles.map((h) => [h, h]));
});

test.each(["#fill .bar i", "#lims .meter i", "#car .cmp .b i", "#car .ab i"])("%s has the original's widths", (sel) => {
  const [want, got] = both(sel, (e) => e.style.width);
  expect(want.length).toBeGreaterThan(2);
  expect(got).toEqual(want);
});

test("land squares cover the area the original's bars showed", () => {
  const [now] = both(".lr i", (e) => parseFloat(e.style.width));
  const [was] = both(".lr u", (e) => parseFloat(e.style.left));
  const [, sides] = both(".lr", (e) => ["--now", "--was"].map((k) => Number(e.style.getPropertyValue(k))));
  sides.forEach(([a, b], i) => {
    expect(a ** 2 * 100).toBeCloseTo(now[i], 1);
    expect(b ** 2 * 100).toBeCloseTo(was[i], 1);
  });
});

test("grabbing a handle while it glides doesn't change its value", () => {
  const dom = load("site/index.html");
  const doc = dom.window.document;
  run(dom, [["preset", 2]]); // starts the glide; no frame has run yet
  const gas = () => Number(doc.querySelector("#h-gas").getAttribute("aria-valuenow"));
  const before = gas();
  const ev = (/** @type {string} */ t) => new dom.window.PointerEvent(t, { bubbles: true, pointerId: 1, clientX: 420, clientY: 160 });
  doc.querySelector("#h-gas .hit").dispatchEvent(ev("pointerdown"));
  doc.querySelector("#radar").dispatchEvent(ev("pointermove"));
  expect(gas()).toBeCloseTo(before, 1);
  dom.window.close();
});
