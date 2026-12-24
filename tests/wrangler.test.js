// wrangler.jsonc: an assets-only Worker serving site/ as-is. Workers Builds fails if the
// dashboard name and this name differ, so pin it.
import { existsSync, readFileSync } from "node:fs";
import { expect, test } from "vitest";

// JSONC: drop // comments (none of our strings contain //... except URLs, so only full-line ones).
const config = JSON.parse(readFileSync("wrangler.jsonc", "utf8").replace(/^\s*\/\/.*$/gm, ""));

test("named power-mix, matching the Workers Builds project", () => {
  expect(config.name).toBe("power-mix");
});

test("serves site/ with no Worker script", () => {
  expect(config.assets.directory).toBe("./site");
  expect(config.main).toBeUndefined();
  expect(config.assets.run_worker_first).toBeUndefined();
});

test("_headers sits in the assets directory, where Workers applies it", () => {
  expect(existsSync("site/_headers")).toBe(true);
});

test("workers.dev and preview URLs are set explicitly", () => {
  // Adding routes later makes wrangler infer workers_dev = false (and previews follow) unless
  // both are spelled out. Keep them explicit and in agreement.
  expect(typeof config.workers_dev).toBe("boolean");
  expect(config.preview_urls).toBe(config.workers_dev);
});

test("serves power-mix.evanappel.me as a custom domain", () => {
  expect(config.routes).toEqual([{ pattern: "power-mix.evanappel.me", custom_domain: true }]);
});

test("has a previews block, which wrangler preview requires", () => {
  expect(config.previews).toEqual({});
});

test("has a compatibility date", () => {
  expect(config.compatibility_date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
});

test("build Node matches CI", () => {
  const ci = readFileSync(".github/workflows/check.yml", "utf8");
  const pinned = readFileSync(".node-version", "utf8").trim();
  expect(ci).toContain(`node-version: ${pinned}`);
});
