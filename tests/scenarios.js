// User journeys replayed against both the frozen original and the live site.
// Each step: [action, ...args]. Covers presets, the shortfall and over-100 branches,
// toggles, undo/reset, the fill list, the guide, tooltips and saved-state restore.

const k = (id, key, n = 1) => Array.from({ length: n }, () => ["key", `#h-${id}`, key]);

/** @type {{name: string, storage?: Record<string,string>, steps: any[][]}[]} */
export const SCENARIOS = [
  { name: "2025 baseline", steps: [] },
  ...[0, 1, 2].flatMap((p) => [
    { name: `preset ${p}`, steps: [["preset", p]] },
    { name: `preset ${p}, batteries off`, steps: [["preset", p], ["click", "#firm"]] },
    { name: `preset ${p}, open space on`, steps: [["preset", p], ["click", "#gap"]] },
  ]),
  { name: "coal to zero: shortfall", steps: [["key", "#h-coal", "Home"]] },
  { name: "shortfall, batteries off", steps: [["key", "#h-coal", "Home"], ["click", "#firm"]] },
  { name: "shortfall, fill with gas", steps: [["key", "#h-coal", "Home"], ["click", "#f-gas"]] },
  { name: "shortfall, fill with solar", steps: [["key", "#h-coal", "Home"], ["click", "#f-solar"]] },
  { name: "nuclear down by keys", steps: [...k("nuclear", "PageDown", 2), ...k("nuclear", "ArrowLeft", 3)] },
  { name: "solar over 100%", steps: k("solar", "PageUp", 14) },
  { name: "wind over, batteries off", steps: [...k("wind", "PageUp", 10), ["click", "#firm"]] },
  { name: "every source at max", steps: ["gas", "coal", "nuclear", "hydro", "biomass", "geothermal", "wind", "solar"].flatMap((id) => k(id, "PageUp", 16)) },
  { name: "drag gas inward", steps: [["drag", "gas", [[500, 300], [480, 340], [470, 360]]]] },
  { name: "drag solar outward", steps: [["drag", "solar", [[200, 200], [100, 100], [0, 0]]]] },
  { name: "drag then undo", steps: [["drag", "coal", [[600, 400]]], ["click", "#undo"]] },
  { name: "click handle without moving", steps: [["drag", "wind", []]] },
  { name: "undo", steps: [["preset", 1], ["key", "#h-gas", "PageDown"], ["click", "#undo"]] },
  { name: "undo to empty", steps: [["preset", 0], ["click", "#undo"], ["click", "#undo"]] },
  { name: "reset", steps: [["preset", 2], ["click", "#gap"], ["click", "#reset"]] },
  { name: "table steppers", steps: [["clickAll", "#tb .st button", 3]] },
  ...["env", "eco", "imp", "num"].map((v) => ({ name: `guide view ${v}`, steps: [["click", `#v-${v}`]] })),
  { name: "guide paging", steps: [["click", "#next"], ["click", "#next"], ["click", "#prev"], ["key", "#car", "ArrowRight"]] },
  { name: "guide tab + view", steps: [["clickAll", "#tabs button", 5], ["click", "#v-eco"]] },
  { name: "economics view after preset", steps: [["preset", 0], ["click", "#v-eco"], ["clickAll", "#tabs button", 1]] },
  { name: "glossary tip", steps: [["focus", ".gl"]] },
  { name: "glossary tip, blur", steps: [["focus", ".gl"], ["blur"]] },
  { name: "stepper keeps focus", steps: [["press", "#tb .st button", 1], ["press", "#tb .st button", 1]] },
  { name: "fill button keeps focus", steps: [["key", "#h-coal", "Home"], ["press", "#f-wind"], ["press", "#f-wind"]] },
  { name: "glossary tip, escape", steps: [["focus", ".gl"], ["key", "body", "Escape"]] },
  {
    name: "restore saved mix",
    storage: { powermix1: JSON.stringify({ v: [10, 30, 20, 5, 1, 1, 20, 12.3], firm: false, space: true, view: "env" }) },
    steps: [],
  },
  { name: "reject bad saved mix", storage: { powermix1: JSON.stringify({ v: [999, -1] }) }, steps: [] },
  { name: "reject garbage storage", storage: { powermix1: "{not json" }, steps: [] },
];
