// The harness must notice when the page breaks. Each case plants a known regression in a
// copy of the original and checks that parity fails. Found by the PR #2 review (H1–H3).
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { expect, test } from "vitest";
import { play } from "./harness.js";
import { SCENARIOS } from "./scenarios.js";

const ORIGINAL = "tests/fixtures/original.html";
const dir = mkdtempSync(join(tmpdir(), "power-mix-mutant-"));

/** Write a copy of the original with one exact substring replaced. */
function mutant(name, from, to) {
  const html = readFileSync(ORIGINAL, "utf8");
  expect(html.split(from).length - 1, `anchor for ${name}`).toBe(1);
  const path = join(dir, `${name}.html`);
  writeFileSync(path, html.replace(from, to));
  return path;
}

const scenario = (name) => {
  const s = SCENARIOS.find((x) => x.name === name);
  if (!s) throw new Error(`no scenario ${name}`);
  return s;
};

/** Play a scenario on the original and a mutant; the harness must tell them apart. */
async function differs(path, name) {
  const s = scenario(name);
  const want = await play(ORIGINAL, s);
  const got = await play(path, s);
  return JSON.stringify(want) !== JSON.stringify(got);
}

test("H1: checkbox state restored from storage is compared", async () => {
  const path = mutant("no-gap-restore", "$('gap').checked=space;", "");
  expect(await differs(path, "restore saved mix")).toBe(true);
});

test("H2: keyboard focus is compared", async () => {
  const path = mutant("no-drag-focus", "h.focus({focusVisible:false});", "");
  expect(await differs(path, "drag gas inward")).toBe(true);
});

test("H3: an error thrown by a handler during a step fails the run", async () => {
  const path = mutant("key-throws", "if(k){step(i,k);e.preventDefault()}", "if(k){throw new Error('planted')}");
  await expect(play(path, scenario("nuclear down by keys"))).rejects.toThrow(/planted/);
});

test("H3: an error thrown later from a timer fails the run", async () => {
  const path = mutant(
    "timer-throws",
    "$('firm').onchange=e=>{firm=e.target.checked;draw()};",
    "$('firm').onchange=e=>{firm=e.target.checked;draw();setTimeout(()=>{throw new Error('late')},50)};",
  );
  await expect(play(path, scenario("preset 0, batteries off"))).rejects.toThrow(/late/);
});

test("timers run before the snapshot: the glossary tip hides after blur", async () => {
  const snap = await play(ORIGINAL, scenario("glossary tip, blur"));
  expect(snap.tip).toMatch(/hidden/);
});
