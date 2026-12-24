// What the jsdom harness can't see: it bundles modules, so a bad import path or a module
// missing from the preload list would pass there and break in a real browser.
import { readdirSync, readFileSync } from "node:fs";
import { expect, test } from "vitest";

const files = readdirSync("site").filter((f) => f.endsWith(".js"));
const html = readFileSync("site/index.html", "utf8");

test("every relative import names a real file, exact case", () => {
  const bad = [];
  for (const f of files)
    for (const [, path] of readFileSync(`site/${f}`, "utf8").matchAll(/^import [^'"]+ from ['"](\.\/[^'"]+)['"]/gm))
      if (!files.includes(path.slice(2))) bad.push(`${f} → ${path}`);
  expect(bad).toEqual([]);
});

test("every module is preloaded, so the page isn't a two-hop fetch chain", () => {
  const preloaded = [...html.matchAll(/<link rel="modulepreload" href="\.\/([^"]+)">/g)].map((m) => m[1]);
  expect(preloaded.sort()).toEqual([...files].sort());
});

test("preloads sit in the head", () => {
  expect(html.indexOf("modulepreload")).toBeLessThan(html.indexOf("</head>"));
});
