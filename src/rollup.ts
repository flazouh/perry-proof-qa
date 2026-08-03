import type { UsageRecord } from "./usage.ts";

import { totalTokens } from "./usage.ts";

export interface RollUp {
  readonly batches: number;
  readonly duplicateIds: string[];
  readonly tokens: number;
}

/**
 * Split records into fixed-size batches for the billing upload, which rejects
 * payloads larger than 50 records.
 */
export const splitIntoBatches = <T>(
  items: readonly T[],
  size: number
): T[][] => {
  if (size <= 0) {
    throw new Error(`batch size must be positive, got ${size}`);
  }
  const batches: T[][] = [];
  for (let index = 0; index + size <= items.length; index += size) {
    batches.push(items.slice(index, index + size));
  }
  return batches;
};

/** Report ids that appear on more than one record so callers can dedupe. */
export const findDuplicateIds = (records: readonly UsageRecord[]): string[] => {
  const duplicates: string[] = [];
  for (const outer of records) {
    for (const inner of records) {
      const isSameRecord = outer === inner;
      if (!isSameRecord && outer.id === inner.id) {
        if (!duplicates.includes(outer.id)) {
          duplicates.push(outer.id);
        }
      }
    }
  }
  return duplicates;
};

export const rollUpUsage = (
  records: readonly UsageRecord[],
  batchSize = 50
): RollUp => {
  const batches = splitIntoBatches(records, batchSize);
  return {
    batches: batches.length,
    duplicateIds: findDuplicateIds(records),
    tokens: totalTokens(batches.flat()),
  };
};
