import test from 'node:test';
import assert from 'node:assert/strict';
import { createRound, evaluateSelection, createRunSummary } from '../src/game-engine.js';
function seeded(seed) { let value = seed >>> 0; return () => { value = (value * 1664525 + 1013904223) >>> 0; return value / 4294967296; }; }
test('500 complete simulated sessions preserve valid scores and metrics', () => {
  for (let runIndex = 0; runIndex < 500; runIndex += 1) {
    const state = { callsign: `TEAM-${runIndex}`, mode: 'coop', score: 0, attempts: 0, hits: 0, errors: 0, streak: 0, bestStreak: 0, routesCleared: 0, responseTimes: [] };
    for (let phase = 0; phase < 3; phase += 1) {
      const round = createRound(phase, seeded(runIndex * 3 + phase + 1)); const selected = [];
      for (const signalId of round.route) {
        const next = [...selected, signalId]; const result = evaluateSelection(round, next, 350 + (runIndex % 900), state.errors, state.streak);
        assert.equal(result.correct, true); state.score += result.delta; state.attempts += 1; state.hits += 1; state.streak += 1; state.bestStreak = Math.max(state.bestStreak, state.streak); state.responseTimes.push(350 + (runIndex % 900)); selected.push(signalId);
      }
      state.routesCleared += 1;
    }
    const summary = createRunSummary(state); assert.equal(summary.routesCleared, 3); assert.equal(summary.accuracy, 100); assert.equal(summary.grade, 'S'); assert.ok(Number.isFinite(summary.score) && summary.score > 0); assert.ok(Number.isFinite(summary.averageResponseMs));
  }
});