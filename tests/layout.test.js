// The radar must stay put while a handle is dragged. The figures and the warning change
// height on every move, so nothing that resizes may sit above the chart or centre it.
// jsdom has no layout: these check the CSS rules, not pixels.
import { beforeAll, expect, test } from "vitest";
import { load } from "./harness.js";

/** @type {CSSStyleSheet} */
let sheet;
beforeAll(() => {
  const dom = load("site/index.html");
  sheet = /** @type {HTMLStyleElement} */ (dom.window.document.querySelector("style")).sheet;
});

/** Every value a property is given for a selector, media queries included. @param {string} selector @param {string} prop */
function values(selector, prop) {
  /** @param {CSSRuleList} rules @returns {string[]} */
  const walk = (rules) =>
    [...rules].flatMap((r) => {
      const rule = /** @type {any} */ (r);
      if (rule.cssRules?.length) return walk(rule.cssRules);
      const hit = rule.selectorText?.split(",").some((s) => s.trim() === selector);
      const value = hit && rule.style.getPropertyValue(prop);
      return value ? [value] : [];
    });
  return walk(sheet.cssRules);
}

test("the chart is pinned to the top of its grid area, not centred in it", () => {
  expect(values("#chart", "align-self")).toEqual(["start"]);
});

test("no layout puts the figures above the chart in the same column", () => {
  const layouts = values("#top", "grid-template-areas");
  expect(layouts).toHaveLength(2);
  for (const areas of layouts) {
    const rows = [...areas.matchAll(/"([^"]+)"/g)].map((m) => m[1].split(/\s+/));
    const chart = rows.findIndex((r) => r.includes("chart"));
    const col = rows[chart].indexOf("chart");
    expect(rows.slice(0, chart).map((r) => r[col])).not.toContain("stat");
  }
});

test("grabbing a handle never scrolls the page", () => {
  const win = load("site/index.html").window;
  const handle = /** @type {any} */ (win.document.querySelector("#h-gas"));
  /** @type {any[]} */
  const calls = [];
  handle.focus = (/** @type {any} */ opts) => calls.push(opts);
  handle.querySelector(".hit").dispatchEvent(new win.PointerEvent("pointerdown", { bubbles: true, pointerId: 1 }));
  win.close();
  expect(calls).toEqual([{ focusVisible: false, preventScroll: true }]);
});
