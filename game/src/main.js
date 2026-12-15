// Harborlight Hunt entry point: fits the 1280x720 stage to the window, runs the
// timer and particle loop, and honours ?shot= poses for the maker's screenshots.
import { W, H } from './config.js';
import { game, tick, startScene } from './state.js';
import { render } from './render.js';
import { attachInput } from './input.js';
import { updateParticles } from './particles.js';
import { applyShotPose } from './shots.js';
import { playTick } from './audio.js';

const canvas = document.getElementById('game');
const g = canvas.getContext('2d');
let scale = 1, offsetX = 0, offsetY = 0;

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(window.innerWidth * dpr);
  canvas.height = Math.floor(window.innerHeight * dpr);
  scale = Math.min(canvas.width / W, canvas.height / H);
  offsetX = (canvas.width - W * scale) / 2;
  offsetY = (canvas.height - H * scale) / 2;
}
window.addEventListener('resize', resize);
resize();

function toStage(e) {
  const rect = canvas.getBoundingClientRect();
  const dpr = canvas.width / rect.width;
  return {
    x: ((e.clientX - rect.left) * dpr - offsetX) / scale,
    y: ((e.clientY - rect.top) * dpr - offsetY) / scale,
  };
}
attachInput(canvas, toStage);

const params = new URLSearchParams(location.search);
const shot = params.get('shot');
const frozen = Boolean(shot && applyShotPose(shot));
const sceneParam = Number(params.get('scene'));
if (!frozen && sceneParam >= 1 && sceneParam <= 6) {
  startScene(sceneParam - 1);
} else if (!frozen) {
  startScene(0);
  game.mode = 'title';
  game.message = '57 differences across 6 twin scenes. Start the hunt.';
}
let last = performance.now();
const frame = (now) => {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!frozen) {
    if (tick(dt)) playTick();
    updateParticles(dt);
  }
  draw();
  requestAnimationFrame(frame);
};
requestAnimationFrame(frame);

function draw() {
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.fillStyle = '#0d1626';
  g.fillRect(0, 0, canvas.width, canvas.height);
  g.setTransform(scale, 0, 0, scale, offsetX, offsetY);
  render(g);
}
