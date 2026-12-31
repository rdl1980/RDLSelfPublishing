/** Tiene un solo risultato per keyword + ASIN: il primo incontrato, quindi passare le righe dalla più recente. */
export function latestReverseResults<T extends { keyword: string; asin: string | null }>(rows: T[]): T[] {
  const seen = new Set<string>();
  return rows.filter((r) => {
    const key = `${r.keyword}|${r.asin ?? ''}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
