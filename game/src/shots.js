// Screenshot poses (?shot=cover|market|forest|finale): real game states mid-hunt,
// several differences ringed on both twins, several still hidden, counter showing.
import { game, startScene } from './state.js';

const POSES = {
  cover: { scene: 0, found: [0, 1, 3, 6], score: 1350, combo: 4, mistakes: 1, timeLeft: 104, hintsLeft: 2 },
  market: { scene: 1, found: [0, 2, 3, 4, 6], score: 2900, combo: 3, mistakes: 2, timeLeft: 88, hintsLeft: 1 },
  forest: { scene: 4, found: [0, 1, 4, 7, 9, 10], score: 6400, combo: 5, mistakes: 2, timeLeft: 121, hintsLeft: 2 },
  finale: { scene: 5, found: [0, 1, 2, 4, 8, 10, 11], score: 9100, combo: 6, mistakes: 3, timeLeft: 96, hintsLeft: 1 },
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
  game.timeLeft = pose.timeLeft;
  game.hintsLeft = pose.hintsLeft;
  game.completed = Array.from({ length: pose.scene }, (_, i) => ({ found: 7 + i, total: 7 + i, stars: 3, secondsLeft: 60 }));
  game.lastFind = { index: pose.found[pose.found.length - 1], at: -10 };
  game.message = `Found: keep hunting, ${game.found.size} ringed on both pictures.`;
  game.messageAt = 0;
  game.elapsed = 1;
  return true;
}
