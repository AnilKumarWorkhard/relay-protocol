export const SIGNALS = [
  { id: 'arc', glyph: '△', name: 'TRIANGLE', descriptor: 'three-point signal', tone: 'cyan' },
  { id: 'orbit', glyph: '◉', name: 'ORBIT', descriptor: 'ring signal', tone: 'violet' },
  { id: 'flare', glyph: '✳', name: 'FLARE', descriptor: 'burst signal', tone: 'amber' },
  { id: 'wave', glyph: '≈', name: 'WAVE', descriptor: 'double-wave signal', tone: 'blue' },
  { id: 'prism', glyph: '◇', name: 'PRISM', descriptor: 'diamond signal', tone: 'mint' },
  { id: 'pulse', glyph: '⊙', name: 'PULSE', descriptor: 'target signal', tone: 'rose' },
  { id: 'comet', glyph: '↗', name: 'COMET', descriptor: 'arrow signal', tone: 'lime' },
  { id: 'anchor', glyph: '⬡', name: 'ANCHOR', descriptor: 'hex signal', tone: 'orange' },
  { id: 'echo', glyph: '⌁', name: 'ECHO', descriptor: 'echo signal', tone: 'sky' }
];
export const PHASES = [
  { id: 1, name: 'CALIBRATE', title: 'CALIBRATION RUN', count: 3, seconds: 18, hint: 'SAY THE SYMBOL NAME. DO NOT TOUCH THE BOARD.', description: 'A clean channel. Establish trust and set your pace.' },
  { id: 2, name: 'INTERFERENCE', title: 'SIGNAL INTERFERENCE', count: 4, seconds: 20, hint: 'DESCRIBE THE SHAPE IF THE CHANNEL GETS NOISY.', description: 'The channel is getting crowded. Stay precise.' },
  { id: 3, name: 'BLACKOUT', title: 'BLACKOUT PROTOCOL', count: 5, seconds: 22, hint: 'ONE LAST ROUTE. MAKE EVERY CALL COUNT.', description: 'The route is unstable. One clean handoff wins it.' }
];
export function shuffle(items, random = Math.random) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
export function createRound(phaseIndex, random = Math.random) {
  const phase = PHASES[phaseIndex];
  if (!phase) throw new RangeError('Unknown phase index');
  const board = shuffle(SIGNALS, random);
  const route = shuffle(board, random).slice(0, phase.count);
  return { phase: { ...phase }, board, route: route.map((signal) => signal.id), startedAt: null, completedAt: null };
}
export function evaluateSelection(round, selected, elapsedMs, errors = 0, streak = 0) {
  const target = round.route[selected.length - 1];
  const correct = target === selected[selected.length - 1];
  const complete = selected.length === round.route.length && correct;
  const multiplier = 1 + Math.min(streak, 10) * 0.1;
  const base = correct ? Math.round(120 * multiplier) : 0;
  const speedBonus = correct ? Math.round(Math.max(0, 70 - elapsedMs / 180) * multiplier) : 0;
  const penalty = correct ? 0 : 45;
  return { correct, complete, target, multiplier, delta: base + speedBonus - penalty, speedBonus, penalty, errors: errors + (correct ? 0 : 1) };
}
export function gradeRun({ score, accuracy, routesCleared, totalRoutes = 3 }) {
  const ratio = totalRoutes ? routesCleared / totalRoutes : 0;
  if (ratio === 1 && accuracy >= 90 && score >= 1050) return 'S';
  if (ratio >= 0.66 && accuracy >= 75) return 'A';
  if (ratio >= 0.33 && accuracy >= 55) return 'B';
  if (ratio > 0) return 'C';
  return 'D';
}
export function createRunSummary(state) {
  const accuracy = state.attempts ? Math.round((state.hits / state.attempts) * 100) : 0;
  const averageResponse = state.responseTimes.length ? state.responseTimes.reduce((sum, value) => sum + value, 0) / state.responseTimes.length : 0;
  return {
    callsign: state.callsign, mode: state.mode, score: Math.max(0, state.score), accuracy,
    averageResponseMs: Math.round(averageResponse), bestStreak: state.bestStreak,
    routesCleared: state.routesCleared, totalRoutes: PHASES.length,
    grade: gradeRun({ score: state.score, accuracy, routesCleared: state.routesCleared }),
    attempts: state.attempts, hits: state.hits, errors: state.errors, createdAt: new Date().toISOString()
  };
}