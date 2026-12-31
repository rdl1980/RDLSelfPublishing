import 'server-only';

import { latestReverseResults } from '@rdl/core';
import type { createClient } from '@/lib/supabase/server';

const PAGE_SIZE = 1000;

/**
 * Risultati dei Reverse ASIN di un Deep View, uno per coppia keyword + ASIN (vale il più recente:
 * rilanciare l'analisi o reinviare un blocco non deve contare due volte lo stesso libro).
 * Letti a pagine: PostgREST restituisce al massimo 1000 righe per richiesta.
 */
export async function loadReverseResults(
  supabase: Awaited<ReturnType<typeof createClient>>,
  runIds: string[],
) {
  if (!runIds.length) return [];
  const load = (from: number) =>
    supabase
      .from('reverse_asin_results')
      .select('id, keyword, asin, found, page, position, organic_position, total_results_est')
      .in('run_id', runIds)
      .order('id', { ascending: false })
      .range(from, from + PAGE_SIZE - 1);
  const all: NonNullable<Awaited<ReturnType<typeof load>>['data']> = [];
  for (let from = 0; ; from += PAGE_SIZE) {
    const { data, error } = await load(from);
    if (error) throw error;
    all.push(...data);
    if (data.length < PAGE_SIZE) break;
  }
  return latestReverseResults(all);
}
