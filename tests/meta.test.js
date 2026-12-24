// Link previews: Open Graph and Twitter tags, with an image that exists at the right size.
import { readFileSync } from "node:fs";
import { JSDOM } from "jsdom";
import { expect, test } from "vitest";

const doc = new JSDOM(readFileSync("site/index.html", "utf8")).window.document;
const meta = (k) => doc.querySelector(`meta[property="${k}"], meta[name="${k}"]`)?.getAttribute("content");
const URL_ = "https://power-mix.evanappel.me/";

test("Open Graph basics", () => {
  expect(meta("og:type")).toBe("website");
  expect(meta("og:url")).toBe(URL_);
  expect(meta("og:title")).toBe(doc.querySelector("h1").textContent);
  expect(meta("og:description")?.length).toBeGreaterThan(50);
  expect(meta("description")).toBe(meta("og:description"));
});

test("preview image is absolute, sized 1200×630, and present in site/", () => {
  expect(meta("og:image")).toBe(`${URL_}og.png`);
  expect(meta("og:image:width")).toBe("1200");
  expect(meta("og:image:height")).toBe("630");
  expect(meta("og:image:alt")?.length).toBeGreaterThan(20);
  const png = readFileSync("site/og.png");
  expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630]);
});

test("Twitter uses the large card", () => {
  expect(meta("twitter:card")).toBe("summary_large_image");
});
