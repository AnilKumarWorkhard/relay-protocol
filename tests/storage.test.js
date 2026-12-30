import test from 'node:test';
import assert from 'node:assert/strict';
import { readRuns, saveRun, clearRuns } from '../src/storage.js';
class MemoryStorage { constructor() { this.data = new Map(); } getItem(key) { return this.data.has(key) ? this.data.get(key) : null; } setItem(key, value) { this.data.set(key, String(value)); } removeItem(key) { this.data.delete(key); } }
test('saveRun persists and ranks runs by score', () => {
  const storage = new MemoryStorage(); const low = saveRun({ callsign: 'LOW', score: 100, createdAt: '2026-12-30T00:00:00Z' }, storage); const high = saveRun({ callsign: 'HIGH', score: 500, createdAt: '2026-12-30T00:00:01Z' }, storage); const runs = readRuns(storage); assert.equal(runs[0].id, high.id); assert.equal(runs[1].id, low.id);
});
test('corrupt local data safely falls back to an empty board', () => { const storage = new MemoryStorage(); storage.setItem('relay-protocol-runs-v1', '{broken'); assert.deepEqual(readRuns(storage), []); });
test('clearRuns removes the local leaderboard', () => { const storage = new MemoryStorage(); saveRun({ callsign: 'RESET', score: 1, createdAt: '2026-12-30T00:00:00Z' }, storage); clearRuns(storage); assert.deepEqual(readRuns(storage), []); });
test('storage quota or privacy errors do not prevent a session report', () => { const storage = { getItem: () => '[]', setItem: () => { throw new Error('storage blocked'); } }; const saved = saveRun({ callsign: 'LOCAL', score: 42, createdAt: '2026-12-30T00:00:00Z' }, storage); assert.equal(saved.score, 42); assert.match(saved.id, /^RP-/); });