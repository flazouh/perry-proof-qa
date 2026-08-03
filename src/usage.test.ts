import { describe, expect, test } from "bun:test";

import type { UsageRecord } from "./usage.ts";

import { byModel, totalTokens } from "./usage.ts";

const records: UsageRecord[] = [
  { id: "a", model: "gpt", tokens: 10 },
  { id: "b", model: "claude", tokens: 20 },
  { id: "c", model: "gpt", tokens: 5 },
];

describe("totalTokens", () => {
  test("sums every record", () => {
    expect(totalTokens(records)).toBe(35);
  });

  test("returns 0 for no records", () => {
    expect(totalTokens([])).toBe(0);
  });
});

describe("byModel", () => {
  test("groups records under their model", () => {
    const grouped = byModel(records);
    expect(grouped.get("gpt")).toHaveLength(2);
    expect(grouped.get("claude")).toHaveLength(1);
  });
});
