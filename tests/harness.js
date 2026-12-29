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
  // Count pending timeouts so play() can wait for the page to go quiet.
  const pending = new Set();
  const { setTimeout: st, clearTimeout: ct } = win;
  win.setTimeout = (fn, ms, ...args) => {
    const id = st.call(win, (...a) => {
      pending.delete(id);
      fn(...a);
    }, ms, ...args);
    pending.add(id);
    return id;
  };
  win.clearTimeout = (id) => {
    pending.delete(id);
    ct.call(win, id);
  };
  PENDING.set(win, pending);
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
    // Modules are strict; the bundle must be too, or a strict-only error would pass here.
    const out = buildSync({ ...opts, bundle: true, format: "iife", banner: { js: '"use strict";' }, write: false, logLevel: "silent" });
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
  ERRORS.set(dom, errors);
  if (errors.length) throw errors[0];
  return dom;
}

/** Uncaught script errors per page, from load, steps and timers alike. */
const ERRORS = new WeakMap();

/** Throw the first uncaught error the page has reported, if any. @param {JSDOM} dom */
export function rethrow(dom) {
  const errors = ERRORS.get(dom) ?? [];
  if (errors.length) throw errors[0];
}

/** Resolve once the load event has fired. @param {JSDOM} dom */
const loaded = (dom) =>
  dom.window.document.readyState === "complete"
    ? Promise.resolve()
    : new Promise((r) => dom.window.addEventListener("load", r, { once: true }));

/** Pending page timeouts per window. */
const PENDING = new WeakMap();

/** Give up if the page keeps scheduling timers for longer than this. */
const SETTLE_LIMIT_MS = 3000;

/** Wait until the page has no pending timeouts (e.g. the tooltip's 150 ms hide). @param {JSDOM} dom */
async function settle(dom) {
  const pending = PENDING.get(dom.window);
  const start = Date.now();
  while (pending.size) {
    if (Date.now() - start > SETTLE_LIMIT_MS) throw new Error(`page still has ${pending.size} timers after ${SETTLE_LIMIT_MS} ms`);
    await new Promise((r) => setTimeout(r, 10));
  }
}

/**
 * Load a page, replay a scenario, let timers run, and snapshot it.
 * Throws if the page reported any uncaught error along the way.
 * @param {string} path
 * @param {{storage?: Record<string,string>, steps: any[][]}} scenario
 */
export async function play(path, { storage, steps }) {
  const dom = load(path, { storage });
  try {
    await loaded(dom);
    run(dom, steps);
    await settle(dom);
    rethrow(dom);
    return { sections: sections(dom), ...snapshot(dom) };
  } finally {
    dom.window.close();
  }
}

/** A stable name for an element: its id, or its tag path from the nearest id. @param {Element|null} el */
function describe(el) {
  if (!el) return null;
  const parts = [];
  for (let e = el; e && e.nodeType === 1; e = e.parentElement) {
    if (e.id) {
      parts.unshift(`#${e.id}`);
      break;
    }
    const sib = e.parentElement ? [...e.parentElement.children].indexOf(e) : 0;
    parts.unshift(`${e.tagName.toLowerCase()}:${sib}`);
  }
  return parts.join(">");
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
      const copy = /** @type {Element} */ (el.cloneNode(true));
      copy.querySelector("#hub")?.remove(); // repeats #s1
      return [id, squash(copy.textContent)];
    }),
  );
}

/** Drawing shapes. They carry no words, links or state unless they hold a <title>. */
const SHAPES = "polygon, polyline, line, circle, rect, path";

/**
 * The page's markup with its looks removed: every word, link, control, label and state
 * stays, and so does the order they come in. Set aside are classes, inline styles, color
 * keys, geometry, purely visual elements (empty, or hidden from screen readers) and the
 * text placement inside the radar.
 * @param {Element} main
 */
function meaning(main) {
  const el = /** @type {Element} */ (main.cloneNode(true));
  for (const e of el.querySelectorAll("#hub")) e.remove();
  for (const e of el.querySelectorAll("#radar *"))
    for (const a of ["x", "y", "x1", "x2", "y1", "y2", "text-anchor", "transform", "points"]) e.removeAttribute(a);
  for (const e of el.querySelectorAll(SHAPES)) if (e.closest("#radar") && !e.querySelector("title")) e.remove();
  for (const e of [el, ...el.querySelectorAll("*")]) for (const a of ["class", "style", "data-s"]) e.removeAttribute(a);
  // Empty bars, ticks and swatches, innermost first.
  for (const e of [...el.querySelectorAll("i, u, g, span, div")].reverse())
    if (!e.firstChild && !e.id && ![...e.attributes].some((a) => a.name !== "id")) e.remove();
  for (const e of el.querySelectorAll("#now, #was, #m1, #spk, #rings")) e.remove();
  return el.innerHTML;
}

/** Apply intended wording changes to a snapshot. @template T @param {T} snap @param {[string, string][]} pairs @returns {T} */
export function reword(snap, pairs) {
  let text = JSON.stringify(snap);
  for (const [from, to] of pairs) text = text.replaceAll(from, to);
  return JSON.parse(text);
}

/**
 * Everything the page rendered plus what it saved. The strict parity check.
 * @param {JSDOM} dom
 */
export function snapshot(dom) {
  const doc = dom.window.document;
  return {
    main: meaning(doc.querySelector("main")),
    tip: doc.getElementById("tip").outerHTML,
    saved: dom.window.localStorage.getItem("powermix1"),
    // Live properties that markup doesn't carry.
    controls: [...doc.querySelectorAll("input, button, select, textarea")].map((e) => {
      const el = /** @type {HTMLInputElement} */ (e);
      return [describe(el), el.checked ?? null, el.value ?? null, el.disabled ?? null];
    }),
    active: describe(doc.activeElement),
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
    } else if (act === "press") {
      // Focus then click, as a keyboard or pointer user would. Checks focus survives redraws.
      const el = /** @type {HTMLElement} */ (doc.querySelectorAll(a)[b ?? 0]);
      if (!el) throw new Error(`no match ${b} for ${a}`);
      el.focus();
      el.click();
    } else if (act === "blur") {
      /** @type {HTMLElement} */ (doc.activeElement)?.blur();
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
