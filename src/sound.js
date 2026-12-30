let context;
let enabled = true;
export function setSoundEnabled(value) { enabled = Boolean(value); }
export function isSoundEnabled() { return enabled; }
export function tone(frequency = 440, duration = 0.08, type = 'sine', volume = 0.035) {
  if (!enabled) return;
  try {
    context ||= new AudioContext();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = type;
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(volume, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + duration);
    oscillator.connect(gain); gain.connect(context.destination);
    oscillator.start(); oscillator.stop(context.currentTime + duration);
  } catch { /* Optional sound must never block gameplay. */ }
}
export function success() { tone(660, .07, 'triangle'); setTimeout(() => tone(880, .1, 'triangle'), 70); }
export function miss() { tone(170, .13, 'sawtooth', .025); }
export function start() { tone(440, .07); setTimeout(() => tone(660, .08), 90); setTimeout(() => tone(880, .12), 180); }