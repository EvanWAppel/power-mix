// One color per source, used everywhere that source is drawn.
import { readFileSync } from "node:fs";
import { afterAll, beforeAll, expect, test } from "vitest";
import { S } from "../site/data.js";
import { load, run } from "./harness.js";

const html = readFileSync("site/index.html", "utf8");
const IDS = S.map((s) => s.id);
/** @type {import("jsdom").JSDOM} */
let dom;
/** @type {Document} */
let doc;
beforeAll(() => {
  dom = load("site/index.html");
  doc = dom.window.document;
});
afterAll(() => dom.window.close());

test("every source has its own light and dark color", () => {
  const colors = IDS.map((id) => new RegExp(`\\[data-s=${id}\\]\\{--c:light-dark\\((#\\w{6}),(#\\w{6})\\)\\}`).exec(html)?.slice(1));
  expect(colors).not.toContain(undefined);
  expect(new Set(colors.map((c) => c[0])).size).toBe(S.length);
  expect(new Set(colors.map((c) => c[1])).size).toBe(S.length);
});

test.each(["#now", "#m1", "#fill", "#lands", "#lims", "#tabs", "#tb", "#car"])("%s tags each source once with its color key", (sel) => {
  const keys = [...doc.querySelector(sel).children].map((e) => e.getAttribute("data-s")).filter(Boolean);
  expect([...keys].sort()).toEqual([...IDS].sort());
});

/** Width of every segment of the power meter, percent of the bar. */
const widths = () => [...doc.querySelectorAll("#m1 i")].map((e) => parseFloat(/** @type {HTMLElement} */ (e).style.width));
/** Where the 100% mark sits, percent of the bar. */
const mark = () => parseFloat(/** @type {HTMLElement} */ (doc.querySelector("#pw u")).style.left);

test("the power meter stacks the sources to the total and never overflows", () => {
  expect(widths().reduce((a, b) => a + b, 0)).toBeCloseTo(80, 1); // 100% sits at the 80% mark
  run(dom, IDS.flatMap((id) => Array.from({ length: 16 }, () => ["key", `#h-${id}`, "PageUp"])));
  const full = widths().reduce((a, b) => a + b, 0);
  expect(full).toBeCloseTo(100, 1);
  // The mark must stay true to the segments: total ÷ mark = the total on show.
  expect((full / mark()) * 100).toBeCloseTo(parseFloat(doc.querySelector("#s1").textContent), 0);
  run(dom, [["click", "#reset"]]);
});

test("the chart's center repeats the total, hidden from screen readers", () => {
  run(dom, [["key", "#h-coal", "Home"]]);
  const hub = doc.querySelector("#hub");
  expect(hub.textContent).toBe(doc.querySelector("#s1").textContent);
  expect(hub.getAttribute("aria-hidden")).toBe("true");
  run(dom, [["click", "#reset"]]);
});
