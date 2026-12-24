// Drive the page in jsdom and read back what it renders. Used for golden parity:
// the frozen original and the refactored site must produce identical outputs.
import { JSDOM, VirtualConsole } from "jsdom";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { buildSync } from "esbuild";

/** Sections whose rendered text is compared. Geometry is skipped: jsdom has no layout. */
export const SECTIONS = ["stats", "fill", "bill", "lands", "lims", "tb", "refs", "radar"];

/** Browser APIs jsdom lacks. No-ops are enough: they only drive layout. */
function stub(win) {
  win.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} };
  win.matchMedia = (q) => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {} });
  win.Element.prototype.scrollTo = function () {};
  win.scrollTo = () => {};
  win.Element.prototype.setPointerCapture = () => {};
  win.Element.prototype.releasePointerCapture = () => {};
  // Fixed layout so size() draws the radar the same way every run.
  for (const k of ["clientWidth", "offsetWidth"])
    Object.defineProperty(win.Element.prototype, k, { get: () => 900 });
  win.innerWidth = 1280;
  // One on-screen box for everything, so tooltips don't think they're scrolled away.
  const box = { x: 100, y: 100, top: 100, left: 100, bottom: 120, right: 140, width: 40, height: 20 };
  win.Element.prototype.getClientRects = () => /** @type {any} */ ([box]);
  win.Element.prototype.getBoundingClientRect = () => /** @type {any} */ ({ ...box, toJSON() {} });
}

/**
 * jsdom won't run `<script type="module">`. Bundle each module script into an
 * equivalent classic IIFE so it runs in the page's own global scope. Test-only;
 * the site itself ships unbundled.
 * @param {string} html @param {string} baseDir
 */
function inlineModules(html, baseDir) {
  return html.replace(/<script type="?module"?([^>]*)>([\s\S]*?)<\/script>/g, (_, attrs, body) => {
    const src = /src="?([^" >]+)"?/.exec(attrs)?.[1];
    const opts = src
      ? { entryPoints: [resolve(baseDir, src)] }
      : { stdin: { contents: body, resolveDir: baseDir, sourcefile: "inline.js" } };
    const out = buildSync({ ...opts, bundle: true, format: "iife", write: false, logLevel: "silent" });
    return `<script>${out.outputFiles[0].text.replace(/<\/script/g, "<\\/script")}</script>`;
  });
}

/**
 * Load an HTML file in a fresh jsdom with scripts enabled.
 * Throws on any script error so a broken page can't pass as "renders nothing".
 * @param {string} path
 * @param {{storage?: Record<string,string>}} [opts] localStorage to seed before scripts run
 */
export function load(path, { storage = {} } = {}) {
  const errors = [];
  const vc = new VirtualConsole();
  vc.on("jsdomError", (e) => errors.push(e));
  const html = inlineModules(readFileSync(path, "utf8"), dirname(path));
  const dom = new JSDOM(html, {
    url: "https://power-mix.test/",
    runScripts: "dangerously",
    pretendToBeVisual: true,
    virtualConsole: vc,
    beforeParse(win) {
      stub(win);
      for (const [k, v] of Object.entries(storage)) win.localStorage.setItem(k, v);
    },
  });
  if (errors.length) throw errors[0];
  return dom;
}

const squash = (s) => s.replace(/\s+/g, " ").trim();

/**
 * Text of the key result sections. Readable diffs when parity breaks.
 * @param {JSDOM} dom
 */
export function sections(dom) {
  const doc = dom.window.document;
  return Object.fromEntries(
    SECTIONS.map((id) => {
      const el = doc.getElementById(id);
      if (!el) throw new Error(`missing #${id}`);
      return [id, squash(el.textContent)];
    }),
  );
}

/**
 * Everything the page rendered plus what it saved. The strict parity check.
 * @param {JSDOM} dom
 */
export function snapshot(dom) {
  const doc = dom.window.document;
  return {
    main: doc.querySelector("main").innerHTML,
    tip: doc.getElementById("tip").outerHTML,
    saved: dom.window.localStorage.getItem("powermix1"),
  };
}

/** @param {JSDOM} dom @param {string} selector */
export function click(dom, selector) {
  const el = dom.window.document.querySelector(selector);
  if (!el) throw new Error(`nothing matches ${selector}`);
  el.click();
}

/** Keydown on an element, bubbling, as a keyboard user would send it. @param {JSDOM} dom @param {string} selector @param {string} key */
export function key(dom, selector, key) {
  const el = dom.window.document.querySelector(selector);
  if (!el) throw new Error(`nothing matches ${selector}`);
  el.dispatchEvent(new dom.window.KeyboardEvent("keydown", { key, bubbles: true }));
}

/** @param {JSDOM} dom @param {string} label */
export function clickPreset(dom, label) {
  const btn = [...dom.window.document.querySelectorAll("#pre button")].find(
    (b) => b.textContent === label,
  );
  if (!btn) throw new Error(`no preset ${label}`);
  btn.click();
}

/** @param {JSDOM} dom @param {string} id */
export function toggle(dom, id) {
  const box = dom.window.document.getElementById(id);
  box.click();
}

/** Preset labels as rendered, in order. @param {JSDOM} dom */
export const presets = (dom) =>
  [...dom.window.document.querySelectorAll("#pre button")].map((b) => b.textContent);

/**
 * Replay scenario steps. "clickAll" clicks the nth match of a selector.
 * @param {JSDOM} dom @param {any[][]} steps
 */
export function run(dom, steps) {
  const doc = dom.window.document;
  for (const [act, a, b] of steps) {
    if (act === "preset") doc.querySelectorAll("#pre button")[a].click();
    else if (act === "click") click(dom, a);
    else if (act === "clickAll") {
      const el = doc.querySelectorAll(a)[b];
      if (!el) throw new Error(`no match ${b} for ${a}`);
      el.click();
    } else if (act === "key") key(dom, a, b);
    else if (act === "focus") {
      const el = doc.querySelector(a);
      if (!el) throw new Error(`nothing matches ${a}`);
      el.focus();
      el.dispatchEvent(new dom.window.FocusEvent("focusin", { bubbles: true }));
    } else if (act === "drag") {
      // Press a radar handle, move the pointer through the given client points, release.
      const h = doc.querySelector(`#h-${a} .hit`) ?? doc.querySelector(`#h-${a}`);
      if (!h) throw new Error(`no handle ${a}`);
      const svg = doc.getElementById("radar");
      const ev = (type, x = 0, y = 0) =>
        new dom.window.PointerEvent(type, { bubbles: true, pointerId: 1, clientX: x, clientY: y });
      h.dispatchEvent(ev("pointerdown"));
      for (const [x, y] of b) svg.dispatchEvent(ev("pointermove", x, y));
      svg.dispatchEvent(ev("pointerup"));
    } else throw new Error(`unknown step ${act}`);
  }
}
