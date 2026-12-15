// Campaign state and rules: six scenes, rising difference counts, timer, hints, combo scoring.
import { SCENES, TOTAL_DIFFS } from './scenes.js';
import { RULES } from './config.js';

export const game = {
  mode: 'title',           // title | play | paused | sceneDone | timeUp | campaignDone
  sceneIndex: 0,
  found: new Set(),
  score: 0,
  combo: 0,
  mistakes: 0,
  sceneMistakes: 0,
  sceneStartScore: 0,
  sceneStartFound: 0,
  hintsLeft: 3,
  timeLeft: 0,
  timeTotal: 0,
  message: '',
  messageAt: 0,
  hintTarget: null,        // {x, y, until} in panel coordinates
  lastFind: null,          // {index, at} for the marker pop animation
  lens: false,
  mouse: { x: 640, y: 360, inside: false },
  crosshair: { x: 298, y: 250, active: false },
  completed: [],           // per-scene {found, total, stars, secondsLeft}
  totalFound: 0,
  elapsed: 0,
};

export function scene() { return SCENES[game.sceneIndex]; }
export function remaining() { return scene().diffs.length - game.found.size; }

export function startCampaign() {
  game.score = 0; game.mistakes = 0; game.completed = []; game.totalFound = 0; game.elapsed = 0;
  startScene(0);
}
export function startScene(index) {
  game.sceneIndex = index;
  game.sceneMistakes = 0;
  game.sceneStartScore = game.score;
  game.sceneStartFound = game.totalFound;
  game.found = new Set();
  game.combo = 0;
  game.hintsLeft = 3;
  game.hintTarget = null;
  game.lastFind = null;
  game.timeTotal = scene().time;
  game.timeLeft = scene().time;
  game.mode = 'play';
  setMessage(`${scene().name}: find ${scene().diffs.length} differences. Click either picture.`);
}
export function setMessage(text) { game.message = text; game.messageAt = game.elapsed; }

// Returns 'found' | 'already' | 'miss' for a click in panel coordinates.
export function guess(px, py) {
  if (game.mode !== 'play') return 'miss';
  const diffs = scene().diffs;
  let best = -1, bestDist = Infinity;
  diffs.forEach((d, i) => {
    const dist = Math.hypot(px - d.x, py - d.y);
    if (dist < d.r && dist < bestDist) { best = i; bestDist = dist; }
  });
  if (best >= 0 && game.found.has(best)) {
    setMessage('Already marked. Keep hunting.');
    return 'already';
  }
  if (best >= 0) {
    game.found.add(best);
    game.totalFound++;
    game.combo++;
    const gained = RULES.findScore + (game.combo - 1) * RULES.comboStep;
    game.score += gained;
    game.lastFind = { index: best, at: game.elapsed };
    if (game.hintTarget && Math.hypot(px - game.hintTarget.x, py - game.hintTarget.y) < 90) game.hintTarget = null;
    setMessage(`Found: ${diffs[best].label}. +${gained}${game.combo > 1 ? ` · combo x${game.combo}` : ''}`);
    if (remaining() === 0) finishScene();
    return 'found';
  }
  game.mistakes++;
  game.sceneMistakes++;
  game.combo = 0;
  game.timeLeft = Math.max(0, game.timeLeft - RULES.wrongTimePenalty);
  setMessage(`Not a difference. -${RULES.wrongTimePenalty} seconds.`);
  if (game.timeLeft <= 0) timeUp();
  return 'miss';
}

export function restartScene() {
  // Replaying a scene never farms score: rewind to the scene-entry snapshot.
  game.score = game.sceneStartScore;
  game.totalFound = game.sceneStartFound;
  startScene(game.sceneIndex);
}
export function useHint() {
  if (game.hintTarget && game.elapsed < game.hintTarget.until) {
    setMessage('A hint ring is already pulsing. Watch it.');
    return null;
  }
  if (game.mode !== 'play' || game.hintsLeft <= 0) {
    if (game.mode === 'play') setMessage('No hints left in this scene.');
    return null;
  }
  const open = scene().diffs.map((d, i) => ({ d, i })).filter(({ i }) => !game.found.has(i));
  if (!open.length) return null;
  const pick = open[Math.floor(Math.random() * open.length)].d;
  game.hintsLeft--;
  game.score = Math.max(0, game.score - RULES.hintScoreCost);
  game.combo = 0;
  game.hintTarget = { x: pick.x, y: pick.y, until: game.elapsed + 4.5 };
  setMessage(`Hint: watch the pulsing ring. -${RULES.hintScoreCost} points.`);
  return pick;
}

function starsFor() {
  const frac = game.timeLeft / game.timeTotal;
  if (game.sceneMistakes === 0 && frac > 0.35) return 3;
  if (frac > 0.15) return 2;
  return 1;
}
function finishScene() {
  const bonus = Math.round(game.timeLeft) * 5;
  game.score += bonus;
  game.completed[game.sceneIndex] = {
    found: game.found.size, total: scene().diffs.length,
    stars: starsFor(), secondsLeft: Math.round(game.timeLeft),
  };
  game.mode = game.sceneIndex >= SCENES.length - 1 ? 'campaignDone' : 'sceneDone';
  setMessage(`Scene complete. Time bonus +${bonus}.`);
}
function timeUp() {
  game.completed[game.sceneIndex] = {
    found: game.found.size, total: scene().diffs.length, stars: 0, secondsLeft: 0,
  };
  game.mode = 'timeUp';
  setMessage(`Time up. ${remaining()} difference${remaining() === 1 ? '' : 's'} stayed hidden.`);
}
export function tick(dt) {
  game.elapsed += dt;
  if (game.mode !== 'play') return false;
  const before = Math.ceil(game.timeLeft);
  game.timeLeft = Math.max(0, game.timeLeft - dt);
  if (game.timeLeft <= 0) { timeUp(); return false; }
  return Math.ceil(game.timeLeft) !== before && game.timeLeft <= 10;
}
export function accuracy() {
  const tries = game.totalFound + game.mistakes;
  return tries ? Math.round((game.totalFound / tries) * 100) : 100;
}
export { TOTAL_DIFFS, SCENES };
