// Screenshot poses (?shot=cover|alpine|market|finale): real game states mid-hunt that
// sell every criterion at a glance: rings spread on both twins, several differences
// still hidden, counter showing, plus the lens, an active hint ring, low-time coral
// pressure, a find burst with its +score popup and a -5s miss ripple. HUD numbers
// are states the real scoring rules can actually reach.
import { PANEL, panelX } from './config.js';
import { game, startScene, scene } from './state.js';
import { burst, ripple, floatText, ageParticles } from './particles.js';

const POSES = {
  cover: {
    scene: 0, found: [0, 1, 2, 4], score: 1500, combo: 4, mistakes: 0, timeLeft: 104, hintsLeft: 3,
    message: 'Found: The middle sail turned coral. +450 · combo x4', burstOn: 1, popup: '+450',
  },
  alpine: {
    scene: 2, found: [0, 1, 5, 8], score: 9200, combo: 4, mistakes: 0, timeLeft: 132, hintsLeft: 3,
    message: 'Found: The snowman swapped his scarf. +450 · combo x4', lensAt: { x: 361, y: 309 },
  },
  market: {
    scene: 1, found: [0, 2, 3, 6], score: 4800, combo: 0, mistakes: 1, timeLeft: 18, hintsLeft: 2,
    message: 'Hint: watch the pulsing ring. -150 points.', hintOn: 4, missAt: { x: 205, y: 135 },
  },
  finale: {
    scene: 5, found: [0, 1, 4, 7, 10, 11], score: 26850, combo: 6, mistakes: 0, timeLeft: 24, hintsLeft: 3,
    message: 'Found: The ferris hub changed colour. +550 · combo x6', burstOn: 10, popup: '+550',
  },
};

export function applyShotPose(name) {
  const pose = POSES[name];
  if (!pose) return false;
  startScene(pose.scene);
  game.found = new Set(pose.found);
  game.totalFound = pose.found.length;
  game.score = pose.score;
  game.combo = pose.combo;
  game.mistakes = pose.mistakes;
  game.sceneMistakes = pose.mistakes;
  game.timeLeft = pose.timeLeft;
  game.hintsLeft = pose.hintsLeft;
  game.completed = Array.from({ length: pose.scene }, (_, i) => ({ found: 7 + i, total: 7 + i, stars: 3, secondsLeft: 60 }));
  game.lastFind = { index: pose.found[pose.found.length - 1], at: -10 };
  game.message = pose.message;
  game.messageAt = 0;
  game.elapsed = 1;
  if (pose.hintOn !== undefined) {
    const d = scene().diffs[pose.hintOn];
    game.hintTarget = { x: d.x, y: d.y, until: 99 };
  }
  if (pose.lensAt) {
    game.lens = true;
    game.mouse = { x: panelX(1) + pose.lensAt.x, y: PANEL.y + pose.lensAt.y, inside: true };
  }
  if (pose.burstOn !== undefined) {
    const d = scene().diffs[pose.burstOn];
    for (const side of [0, 1]) {
      burst(panelX(side) + d.x, PANEL.y + d.y);
      floatText(panelX(side) + d.x, PANEL.y + d.y - 40, pose.popup, '#ffc857');
    }
    ageParticles(0.32);
  }
  if (pose.missAt) {
    ripple(panelX(0) + pose.missAt.x, PANEL.y + pose.missAt.y);
    floatText(panelX(0) + pose.missAt.x, PANEL.y + pose.missAt.y - 34, '-5s', '#ff6b5e');
    ageParticles(0.22);
  }
  return true;
}
