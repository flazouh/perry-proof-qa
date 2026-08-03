export interface UsageRecord {
  readonly id: string;
  readonly model: string;
  readonly tokens: number;
}

export const totalTokens = (records: readonly UsageRecord[]): number =>
  records.reduce((sum, record) => sum + record.tokens, 0);

export const byModel = (
  records: readonly UsageRecord[]
): Map<string, UsageRecord[]> => {
  const grouped = new Map<string, UsageRecord[]>();
  for (const record of records) {
    const existing = grouped.get(record.model);
    if (existing === undefined) {
      grouped.set(record.model, [record]);
      continue;
    }
    existing.push(record);
  }
  return grouped;
};
