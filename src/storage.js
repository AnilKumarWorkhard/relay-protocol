const KEY = 'relay-protocol-runs-v1';
const MAX_RUNS = 20;
export function readRuns(storage = globalThis.localStorage) {
  try {
    const parsed = JSON.parse(storage.getItem(KEY) || '[]');
    return Array.isArray(parsed) ? parsed.filter((item) => item && typeof item.score === 'number') : [];
  } catch { return []; }
}
export function saveRun(run, storage = globalThis.localStorage) {
  const runs = readRuns(storage);
  const saved = { ...run, id: `RP-${Date.now().toString(36).toUpperCase()}` };
  runs.push(saved);
  runs.sort((a, b) => b.score - a.score || a.createdAt.localeCompare(b.createdAt));
  try { storage.setItem(KEY, JSON.stringify(runs.slice(0, MAX_RUNS))); } catch { /* Storage must not block a finished run. */ }
  return saved;
}
export function clearRuns(storage = globalThis.localStorage) { storage.removeItem(KEY); }