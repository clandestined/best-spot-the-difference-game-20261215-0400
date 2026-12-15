// Synthesized WebAudio feedback: a bright chime ladder on finds, a soft thud on misses.
let ctx = null;
export let muted = false;
export function toggleMute() { muted = !muted; return muted; }
function ensure() {
  if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { ctx = null; } }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  const ac = ensure(); if (!ac || muted) return;
  const osc = ac.createOscillator(), env = ac.createGain();
  osc.type = type; osc.frequency.value = freq;
  env.gain.setValueAtTime(gain, ac.currentTime + at);
  env.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + at + dur);
  osc.connect(env).connect(ac.destination);
  osc.start(ac.currentTime + at); osc.stop(ac.currentTime + at + dur + 0.02);
}
export function playFind(combo = 0) {
  const base = 660 * Math.pow(1.059, Math.min(combo, 8));
  tone(base, 0, 0.22, 'sine', 0.18); tone(base * 1.5, 0.07, 0.3, 'sine', 0.15);
  tone(base * 2, 0.14, 0.36, 'triangle', 0.1);
}
export function playMiss() { tone(160, 0, 0.22, 'triangle', 0.14); tone(118, 0.05, 0.26, 'sine', 0.12); }
export function playHint() { tone(880, 0, 0.16, 'sine', 0.1); tone(1174, 0.1, 0.24, 'sine', 0.1); }
export function playWin() { [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, i * 0.11, 0.42, 'triangle', 0.15)); }
export function playTick() { tone(1046, 0, 0.07, 'square', 0.045); }
