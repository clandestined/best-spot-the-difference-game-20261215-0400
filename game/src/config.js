// Harborlight Hunt layout: one 1280x720 stage, two twin panels, header counter, footer controls.
export const W = 1280;
export const H = 720;
export const PANEL = { y: 108, w: 596, h: 500, leftX: 28, rightX: 656 };
export const COLORS = {
  ink: '#12233d', paper: '#fff6e3', gold: '#ffc857', coral: '#ff6b5e',
  teal: '#2ec4b6', mint: '#8ff0d2', deep: '#0d1626', panelEdge: '#f4e3bb',
};
export const RULES = {
  wrongTimePenalty: 5,        // seconds lost on a wrong click, shown in the frame
  hintScoreCost: 150,
  findScore: 300,
  comboStep: 50,              // each chained find without a miss adds this
  lensZoom: 1.9,
  lensRadius: 92,
};
export function panelX(side) { return side === 0 ? PANEL.leftX : PANEL.rightX; }
export function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
export function seededRandom(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
