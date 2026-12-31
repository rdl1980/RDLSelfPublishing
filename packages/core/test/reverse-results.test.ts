import { describe, expect, it } from 'vitest';
import { latestReverseResults } from '../src';

describe('latestReverseResults', () => {
  it('conta una volta sola lo stesso libro per keyword, tenendo il risultato più recente', () => {
    const rows = [
      { id: 4, keyword: 'agenda 2027', asin: 'B000000001', found: false },
      { id: 3, keyword: 'agenda 2027', asin: 'B000000002', found: true },
      { id: 2, keyword: 'agenda 2027', asin: 'B000000001', found: true },
      { id: 1, keyword: 'planner', asin: 'B000000001', found: true },
    ];
    expect(latestReverseResults(rows).map((r) => r.id)).toEqual([4, 3, 1]);
  });
});
