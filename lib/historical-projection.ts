// Only the five privately projected historical DDW families require an explicit
// display marker. No other portfolio account changes behavior.
const HISTORICAL = new Set(["dda", "ddw27", "editions", "makers", "venues"]);

export function historicalProjectionReady(account: string, value: unknown): boolean {
  if (!HISTORICAL.has(account)) return true;
  return !!value && typeof value === "object" &&
    (value as Record<string, unknown>).publicProjection === true;
}
