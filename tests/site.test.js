// Site-level guards: citations wired up, sources all used, nothing loaded off-allowlist.
import { readdirSync, readFileSync } from "node:fs";
import { beforeAll, describe, expect, test } from "vitest";
import { load } from "./harness.js";

const SITE = "site/index.html";
/** Hosts the page may load code, styles or fonts from. Mirrors the CSP in site/_headers. */
export const ALLOWED_HOSTS = ["fonts.googleapis.com", "fonts.gstatic.com"];

/** @type {import("jsdom").JSDOM} */
let dom;
/** @type {Document} */
let doc;
beforeAll(() => {
  dom = load(SITE);
  doc = dom.window.document;
});

describe("citations", () => {
  test("no raw [[cite]] markers survive rendering", () => {
    expect(doc.querySelector("main").innerHTML).not.toMatch(/\[\[[\w,]+\]\]/);
  });

  test("every citation points at a listed source", () => {
    const links = [...doc.querySelectorAll("sup.c a")];
    expect(links.length).toBeGreaterThan(50);
    const missing = links.map((a) => a.getAttribute("href")).filter((h) => !doc.querySelector(h));
    expect(missing).toEqual([]);
  });

  test("every listed source is cited somewhere", () => {
    const cited = new Set([...doc.querySelectorAll("sup.c a")].map((a) => a.getAttribute("href")));
    const uncited = [...doc.querySelectorAll("#refs li")].map((li) => `#${li.id}`).filter((id) => !cited.has(id));
    expect(uncited).toEqual([]);
  });

  test("sources link out over https", () => {
    const bad = [...doc.querySelectorAll("#refs a")].map((a) => a.getAttribute("href")).filter((h) => !h.startsWith("https://"));
    expect(bad).toEqual([]);
  });
});

describe("external loads", () => {
  const files = readdirSync("site").filter((f) => /\.(html|js|css)$/.test(f));
  const text = files.map((f) => readFileSync(`site/${f}`, "utf8")).join("\n");

  test("scripts, styles and images come from self or the allowlist", () => {
    const urls = [
      ...[...doc.querySelectorAll("script[src], img[src], iframe[src]")].map((e) => e.getAttribute("src")),
      ...[...doc.querySelectorAll("link[href]")].map((e) => e.getAttribute("href")),
      ...[...text.matchAll(/url\(\s*["']?(https?:[^"')]+)/g)].map((m) => m[1]),
      ...[...text.matchAll(/@import\s+["'](https?:[^"']+)/g)].map((m) => m[1]),
    ];
    const off = urls.filter((u) => /^https?:/.test(u) && !ALLOWED_HOSTS.includes(new URL(u).host));
    expect(off).toEqual([]);
  });

  test("no network calls from code", () => {
    expect(text).not.toMatch(/\bfetch\(|XMLHttpRequest|new WebSocket|sendBeacon|EventSource/);
  });
});
