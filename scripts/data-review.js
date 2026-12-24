// Build DATA-REVIEW.md: every figure the page shows, with the source the page credits.
// Run: npm run data-review. Ticks ([x]) in the existing file survive regeneration.
// The list is for a human to check against the sources; this script judges nothing.
import { readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { pathToFileURL } from "node:url";
import { JSDOM } from "jsdom";
import * as D from "../site/data.js";
import * as C from "../site/content.js";

export const OUT = "DATA-REVIEW.md";

const REF = Object.fromEntries(D.REF.map(([id, title, url]) => [id, { title, url }]));
const hash = (s) => createHash("sha1").update(s).digest("hex").slice(0, 8);
const fossil = (id) => /gas|coal/.test(id);

/** Which [[cite]] ids the page credits for each Source field, per its "How the numbers work" notes. */
const FIELD = {
  g: { what: "2025 generation, TWh", refs: () => ["gen25"] },
  c: { what: "Plant capacity, GW", refs: () => ["cap"] },
  f: { what: "Capacity factor", refs: (id) => [fossil(id) ? "cff" : "cfn"] },
  r: { what: "Cost to run, $/MWh", refs: (id) => (id === "hydro" ? ["opex"] : id === "biomass" ? ["aeo"] : ["laz"]) },
  k: { what: "Cost to build, $/kW low–high", refs: (id) => (/hydro|biomass/.test(id) ? ["aeo"] : ["laz"]) },
  d: { what: "Cost to close, $/kW", refs: (id) => (id === "nuclear" ? ["nrc"] : ["rff"]) },
  e: { what: "Dependable share at peak", refs: (id) => (/biomass|geothermal/.test(id) ? [] : ["pjm"]) },
  y: { what: "Working life, years", refs: (id) => (/hydro|biomass/.test(id) ? [] : ["laz"]) },
  co: { what: "CO₂ at the stack, t/MWh", refs: (id) => (fossil(id) ? ["co2"] : []) },
};

/** Source expression for a constant, so derived limits show their inputs. */
function expr(name) {
  const src = readFileSync("site/data.js", "utf8");
  const m = new RegExp(`export const ${name} = ([^;]+);`).exec(src);
  if (!m) throw new Error(`no export ${name} in data.js`);
  return m[1];
}

/** @returns {{id: string, what: string, value: string, refs: string[]}[]} */
function dataRows() {
  const rows = [];
  const row = (id, what, value, refs) => rows.push({ id, what, value: String(value), refs });
  row("T", "US net generation 2025, TWh", D.T, ["gen25"]);
  row("FIX", "Oil and other minor sources, TWh", D.FIX, ["gen25"]);
  for (const s of D.S)
    for (const [k, f] of Object.entries(FIELD))
      row(`S.${s.id}.${k}`, `${s.n}: ${f.what}`, Array.isArray(s[k]) ? s[k].join(" – ") : s[k], f.refs(s.id));
  row("HOOK", "Grid hookup, $/kW", D.HOOK, ["hook"]);
  row("BAT", "4-hour batteries, $/kWh low–high", D.BAT.join(" – "), ["laz"]);
  row("BE", "Batteries' dependable share", D.BE, ["pjm"]);
  row("RATE", "Interest rate on build costs (assumption)", D.RATE, []);
  for (const [id, [used, spaced]] of Object.entries(D.LU))
    row(`LU.${id}`, `Land, ha per TWh a year: used / with spacing`, `${used} / ${spaced}`, ["land"]);
  const limRefs = { hydro: ["doehydro"], geothermal: ["geoconv"], biomass: ["btr"] };
  const lim = expr("LIM");
  for (const id of Object.keys(D.LIM)) {
    const part = new RegExp(`${id}:([^,}]+)`).exec(lim)[1];
    row(`LIM.${id}`, `Room to grow, TWh a year (${part})`, D.LIM[id].toFixed(1), limRefs[id]);
  }
  row("EGS", `Geothermal with enhanced systems, TWh a year (${expr("EGS")})`, D.EGS.toFixed(1), ["geoconv", "egs"]);
  for (const [name, mi2] of D.ST) row(`ST.${name}`, `${name}, total area, sq mi`, mi2.toLocaleString("en-US"), ["census"]);
  for (const [id, [g, water, deaths]] of Object.entries(D.ENV))
    row(`ENV.${id}`, `${id}: lifetime g CO₂e/kWh · gallons/MWh · deaths/TWh`, `${g} · ${water} · ${deaths ?? "n/a"}`, ["ipcc", "water", "owid"]);
  for (const [id, f] of Object.entries(D.FUEL))
    row(`FUEL.${id}`, `${id}: fuel, $/MWh`, f, id === "nuclear" ? ["opex"] : ["price", "heat"]);
  return rows;
}

const CITE = /\[\[([\w,]+)\]\]/g;
const citesIn = (s) => [...s.matchAll(CITE)].flatMap((m) => m[1].split(","));
const plain = (s) => s.replace(CITE, "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
/** Sentences, keeping each one's citations. */
const sentences = (s) => s.split(/(?<=[.!?](?:\[\[[\w,]+\]\])?)\s+(?=[A-Z0-9$])/);

/** Every sentence with a digit in it, from strings anywhere inside a content export. */
function proseRows() {
  const rows = [];
  const seen = new Set();
  const visit = (v, path) => {
    if (typeof v === "string") {
      for (const sent of sentences(v)) {
        const text = plain(sent);
        if (!/\d/.test(text)) continue;
        const id = `${path}~${hash(text)}`;
        if (seen.has(id)) continue;
        seen.add(id);
        rows.push({ id, what: path, value: text, refs: citesIn(sent) });
      }
    } else if (Array.isArray(v) && v.length && v.every((x) => typeof x !== "object" || x === null)) {
      // A [label, value, bar] tuple: list the whole thing so the label gives context.
      const strs = v.filter((x) => typeof x === "string");
      if (v.some((x) => typeof x === "number") || strs.some((x) => /\d/.test(x))) {
        const text = v.map((x) => (typeof x === "string" ? plain(x) : String(x))).join(" | ");
        const id = `${path}~${hash(text)}`;
        if (!seen.has(id)) {
          seen.add(id);
          rows.push({ id, what: path, value: text, refs: strs.flatMap(citesIn) });
        }
      }
    } else if (v && typeof v === "object") {
      for (const [k, x] of Object.entries(v)) if (typeof x !== "function") visit(x, `${path}.${k}`);
    }
  };
  // Page order. Explicit: namespace key order differs between Node and Vitest.
  for (const name of ["PL", "ET", "CT", "IM", "NM", "GP", "GL"]) visit(C[name], name);
  const missed = Object.keys(C).filter((k) => !["PL", "ET", "CT", "IM", "NM", "GP", "GL"].includes(k));
  if (missed.length) throw new Error(`content.js exports not reviewed: ${missed}`);
  // Build times are cited where the page shows them ("Time to build" tiles), not in the table.
  for (const r of rows)
    if (/^CT\.\w+\.t~/.test(r.id)) r.refs = /hydro|biomass/.test(r.id) ? ["aeo"] : ["laz"];
  return rows;
}

/** Sentences with digits in the page's static copy (headings, notes, captions). Scripts don't run. */
function pageRows() {
  const doc = new JSDOM(readFileSync("site/index.html", "utf8")).window.document;
  const rows = [];
  const seen = new Set();
  for (const el of doc.querySelectorAll("main :is(h1, h2, h3, p, li, small, th, label > span)")) {
    if (el.querySelector("p, li, small")) continue; // the inner element is listed on its own
    for (const sent of sentences(el.innerHTML)) {
      const text = plain(sent);
      const id = `index.html~${hash(text)}`;
      if (!/\d/.test(text) || seen.has(id)) continue;
      seen.add(id);
      rows.push({ id, what: "index.html", value: text, refs: citesIn(sent) });
    }
  }
  // Link-preview text in <head> (descriptions, image alt) can quote figures too.
  for (const m of doc.querySelectorAll("head meta[content]:not([name=viewport])")) {
    const text = m.getAttribute("content");
    const id = `index.html~${hash(text)}`;
    if (!/\d/.test(text) || /^\d+$/.test(text) || /^https?:/.test(text) || seen.has(id)) continue;
    seen.add(id);
    rows.push({ id, what: `index.html <meta ${m.getAttribute("property") ?? m.getAttribute("name")}>`, value: text, refs: [] });
  }
  return rows;
}

const md = (s) => s.replace(/\|/g, "\\|");
const refList = (ids) =>
  ids.length ? [...new Set(ids)].map((r) => (REF[r] ? `[${r}](${REF[r].url})` : `**${r}?**`)).join(", ") : "_none on the page_";

/** Ticked ids from an existing review file. */
export function ticks(text) {
  return new Set([...text.matchAll(/^- \[x\] `([^`]+)`/gm)].map((m) => m[1]));
}

/** @param {Set<string>} done */
export function render(done = new Set()) {
  /** @type {[string, string, {id: string, what: string, value: string, refs: string[]}[]][]} */
  const groups = [
    ["Figures in `site/data.js`", "These drive every calculation.", dataRows()],
    ["Numbers in the guide and glossary (`site/content.js`)", "Prose and table entries, one per sentence.", proseRows()],
    ["Numbers in the page copy (`site/index.html`)", "Headings, notes and captions.", pageRows()],
  ];
  const total = groups.reduce((n, g) => n + g[2].length, 0);
  const out = [
    "# DATA-REVIEW — check the figures against their sources",
    "",
    "Generated by `npm run data-review` from the site files; don't edit rows by hand.",
    "Tick a row (`[x]`) once you've checked it against the linked source. Ticks survive",
    "regeneration; a row whose figure or sentence changes comes back unticked.",
    "",
    "Sources are those the page credits, per its own notes. \"none on the page\" means the",
    "page gives no citation for that figure. The agent lists; Evan judges.",
    "",
    `**${[...done].filter((id) => groups.some((g) => g[2].some((r) => r.id === id))).length} of ${total} checked.**`,
    "",
  ];
  for (const [title, blurb, rows] of groups) {
    out.push(`## ${title}`, "", blurb, "");
    for (const r of rows)
      out.push(`- [${done.has(r.id) ? "x" : " "}] \`${r.id}\` ${md(r.what)}: **${md(r.value)}** — ${refList(r.refs)}`);
    out.push("");
  }
  return out.join("\n");
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  let prev = "";
  try {
    prev = readFileSync(OUT, "utf8");
  } catch {
    // First run: nothing ticked yet.
  }
  writeFileSync(OUT, render(ticks(prev)));
  console.log(`wrote ${OUT}`);
}
