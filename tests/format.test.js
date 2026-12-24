// Formatters: every branch boundary, with expected strings worked out by hand.
import { describe, expect, test } from "vitest";
import { SQMI } from "../site/data.js";
import { like, list, money, num, pts, range, sg, sq, sqs, usd, usr } from "../site/format.js";

describe("money, $B", () => {
  test.each([
    [0, "$0"], [0.04, "$0"], [-0.04, "$0"],
    [5, "$5.0B"], [9.94, "$9.9B"], [9.95, "$10B"], [12.4, "$12B"],
    [-3, "−$3.0B"], [-250, "−$250B"],
    [999.4, "$999B"], [999.5, "$1.0T"], [1500, "$1.5T"], [9995, "$10T"], [12000, "$12T"],
  ])("%s → %s", (b, want) => expect(money(b)).toBe(want));
});

test("range collapses when low and high match", () => {
  expect(range([1, 1.02])).toBe("");
  expect(range([1, 5])).toBe("$1.0B to $5.0B");
});

test("num: one decimal below 10, grouped whole numbers above", () => {
  expect(num(3.14159)).toBe("3.1");
  expect(num(12345.6)).toBe("12,346");
});

test("sg signs a change with a true minus", () => {
  expect(sg(1.234)).toBe("+1.2");
  expect(sg(-2)).toBe("−2.0");
});

test("pts pluralises", () => {
  expect(pts(1)).toBe("1.0 point");
  expect(pts(2.5)).toBe("2.5 points");
});

test("list joins with commas and a final and", () => {
  expect(list([])).toBe("");
  expect(list(["a"])).toBe("a");
  expect(list(["a", "b"])).toBe("a and b");
  expect(list(["a", "b", "c"])).toBe("a, b and c");
});

describe("square feet", () => {
  test.each([
    [4e5, "0"], [2.5e6, "2.5 million"], [1.5e9, "1.5 billion"],
    [2e10, "20 billion"], [1.234e12, "1.23 trillion"], [-2.5e6, "2.5 million"],
  ])("sq %s → %s", (q, want) => expect(sq(q)).toBe(want));

  test("sqs abbreviates", () => {
    expect(sqs(2e10)).toBe("20B");
    expect(sqs(1.234e12)).toBe("1.23T");
    expect(sqs(2.5e6)).toBe("2.5M");
  });
});

describe("like: compares an area with a state", () => {
  test("exact match", () => expect(like(1545 * SQMI)).toBe("about the size of Rhode Island"));
  test("a bit under and over", () => {
    expect(like(0.9 * 268596 * SQMI)).toBe("a little smaller than Texas");
    expect(like(1.1 * 268596 * SQMI)).toBe("a little larger than Texas");
  });
  test("far outside the list", () => {
    expect(like(100 * SQMI)).toBe("less than half of Rhode Island");
    expect(like(2e6 * SQMI)).toBe("more than Alaska");
  });
});

describe("usd, $ millions", () => {
  test.each([[500, "$500 million"], [994, "$990 million"], [995, "$1.0 billion"], [1234, "$1.2 billion"], [12000, "$12 billion"]])(
    "%s → %s", (x, want) => expect(usd(x)).toBe(want),
  );
  test("usr shares the unit when both ends use it", () => {
    expect(usr(500, 500)).toBe("$500 million");
    expect(usr(1200, 3400)).toBe("$1.2 to $3.4 billion");
    expect(usr(500, 1200)).toBe("$500 million to $1.2 billion");
  });
});
