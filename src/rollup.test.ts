import { describe, expect, test } from "bun:test";

import type { UsageRecord } from "./usage.ts";

import { findDuplicateIds, rollUpUsage, splitIntoBatches } from "./rollup.ts";

const recordFor = (id: string, tokens: number): UsageRecord => ({
  id,
  model: "gpt",
  tokens,
});

describe("splitIntoBatches", () => {
  test("splits an exact multiple into equal batches", () => {
    expect(splitIntoBatches([1, 2, 3, 4], 2)).toEqual([
      [1, 2],
      [3, 4],
    ]);
  });

  test("rejects a non-positive size", () => {
    expect(() => splitIntoBatches([1], 0)).toThrow("batch size must be positive");
  });
});

describe("findDuplicateIds", () => {
  test("reports an id shared by two records", () => {
    const records = [recordFor("a", 1), recordFor("a", 2), recordFor("b", 3)];
    expect(findDuplicateIds(records)).toEqual(["a"]);
  });

  test("reports nothing when every id is unique", () => {
    expect(findDuplicateIds([recordFor("a", 1), recordFor("b", 2)])).toEqual([]);
  });
});

describe("rollUpUsage", () => {
  test("counts tokens across a full batch", () => {
    const records = Array.from({ length: 100 }, (_, index) =>
      recordFor(`id-${index}`, 1)
    );
    const rolled = rollUpUsage(records);
    expect(rolled.batches).toBe(2);
    expect(rolled.tokens).toBe(100);
  });
});
