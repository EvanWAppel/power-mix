// site/_headers: the CSP must allow what the page loads and nothing it doesn't need.
import { readdirSync, readFileSync } from "node:fs";
import { expect, test } from "vitest";

const headers = readFileSync("site/_headers", "utf8");
const csp = Object.fromEntries(
  /Content-Security-Policy:\s*(.+)/.exec(headers)[1].split(";").map((d) => {
    const [k, ...v] = d.trim().split(/\s+/);
    return [k, v];
  }),
);
const site = readdirSync("site").filter((f) => /\.(html|js)$/.test(f)).map((f) => readFileSync(`site/${f}`, "utf8"));
const html = readFileSync("site/index.html", "utf8");

test("headers apply to every path", () => {
  expect(headers).toMatch(/^\/\*$/m);
});

test("scripts: self plus the Cloudflare analytics beacon, nothing inline", () => {
  expect(csp["script-src"]).toEqual(["'self'", "https://static.cloudflareinsights.com"]);
  expect(csp["connect-src"]).toEqual(["'self'", "https://cloudflareinsights.com"]);
  expect(html).not.toMatch(/<script(?![^>]*\bsrc=)[^>]*>/);
});

test("no inline event handlers anywhere, since script-src forbids them", () => {
  for (const text of site) expect(text).not.toMatch(/\son[a-z]+\s*=\s*["'`]/);
});

test("fonts and styles allow Google Fonts and the page's inline styles", () => {
  expect(csp["style-src"]).toEqual(["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"]);
  expect(csp["font-src"]).toEqual(["https://fonts.gstatic.com"]);
  expect(html).toContain("https://fonts.googleapis.com/css2");
});

test("locked down otherwise", () => {
  expect(csp["default-src"]).toEqual(["'self'"]);
  for (const d of ["frame-ancestors", "base-uri", "form-action", "object-src"]) expect(csp[d], d).toEqual(["'none'"]);
  expect(headers).toMatch(/X-Content-Type-Options: nosniff/);
  expect(headers).toMatch(/Referrer-Policy: strict-origin-when-cross-origin/);
});
