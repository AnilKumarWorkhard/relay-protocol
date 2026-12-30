import test from 'node:test';
import assert from 'node:assert/strict';
import { SIGNALS, PHASES, createRound, evaluateSelection, gradeRun, createRunSummary } from '../src/game-engine.js';
function seeded(seed) { let value = seed >>> 0; return () => { value = (value * 1664525 + 1013904223) >>> 0; return value / 4294967296; }; }
test('each phase generates a unique route of the required length', () => {
  PHASES.forEach((phase, index) => { const round = createRound(index, seeded(index + 1)); assert.equal(round.route.length, phase.count); assert.equal(new Set(round.route).size, phase.count); assert.equal(round.board.length, SIGNALS.length); });
});
test('board contains all available signal identifiers exactly once', () => {
  const round = createRound(0, seeded(42)); assert.deepEqual(new Set(round.board.map((item) => item.id)), new Set(SIGNALS.map((item) => item.id)));
});
test('correct selection awards base points and speed bonus', () => {
  const result = evaluateSelection({ route: ['arc', 'orbit', 'flare'] }, ['arc'], 500, 0); assert.equal(result.correct, true); assert.equal(result.delta, 187); assert.equal(result.multiplier, 1); assert.equal(result.errors, 0);
});
test('streak increases the score multiplier on subsequent correct signals', () => {
  const result = evaluateSelection({ route: ['arc', 'orbit', 'flare'] }, ['arc', 'orbit'], 500, 0, 1); assert.equal(result.correct, true); assert.equal(result.multiplier, 1.1); assert.equal(result.delta, 206);
});
test('incorrect selection is penalized and does not advance route', () => {
  const result = evaluateSelection({ route: ['arc', 'orbit', 'flare'] }, ['wave'], 800, 0); assert.equal(result.correct, false); assert.equal(result.complete, false); assert.equal(result.target, 'arc'); assert.equal(result.delta, -45); assert.equal(result.errors, 1);
});
test('final correct selection marks the route complete', () => {
  const result = evaluateSelection({ route: ['arc', 'orbit', 'flare'] }, ['arc', 'orbit', 'flare'], 900, 0); assert.equal(result.correct, true); assert.equal(result.complete, true);
});
test('grades reward complete, accurate and high-scoring runs', () => {
  assert.equal(gradeRun({ score: 1300, accuracy: 100, routesCleared: 3 }), 'S'); assert.equal(gradeRun({ score: 700, accuracy: 80, routesCleared: 2 }), 'A'); assert.equal(gradeRun({ score: 300, accuracy: 60, routesCleared: 1 }), 'B'); assert.equal(gradeRun({ score: 100, accuracy: 40, routesCleared: 0 }), 'D');
});
test('run summary computes accuracy and average response time', () => {
  const summary = createRunSummary({ callsign: 'NORTHSTAR', mode: 'coop', score: 1200, attempts: 5, hits: 4, bestStreak: 3, routesCleared: 2, responseTimes: [500, 700, 900], errors: 1 }); assert.equal(summary.accuracy, 80); assert.equal(summary.averageResponseMs, 700); assert.equal(summary.grade, 'A'); assert.equal(summary.callsign, 'NORTHSTAR');
});
test('unknown phase is rejected', () => { assert.throws(() => createRound(9), RangeError); });