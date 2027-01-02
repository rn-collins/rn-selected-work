// Only the five privately projected historical DDW families require an explicit
// display marker. No other portfolio account changes behavior.
const HISTORICAL = new Set(["dda", "ddw27", "editions", "makers", "venues"]);

export function historicalProjectionReady(account: string, value: unknown): boolean {
  if (!HISTORICAL.has(account)) return true;
  return !!value && typeof value === "object" &&
    (value as Record<string, unknown>).publicProjection === true;
}

// A sources-only record (Jan 2, 2027): the dated sources page may open with its title, source list and image credits
// while its article stays held. Legacy and essay rows stay empty, the essay stays hidden, and no Polymath link shows.
// The date and hold still come from data/releases.json through the sources page's own release gate.
export function historicalSourcesReady(account: string, value: unknown): boolean {
  if (historicalProjectionReady(account, value)) return true;
  return !!value && typeof value === "object" && (value as Record<string, unknown>).sourcesOnly === true;
}
