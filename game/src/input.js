// Mouse and keyboard: click either twin, arrow-key crosshair mirrored on both panels,
// H hint, M lens, P pause, R restart, Enter to advance.
import { PANEL, panelX, clamp, RULES } from './config.js';
import { game, guess, useHint, startCampaign, startScene, restartScene } from './state.js';
import { BUTTONS } from './render.js';
import { burst, ripple, celebrate, floatText } from './particles.js';
import { playFind, playMiss, playHint, playWin, toggleMute } from './audio.js';

const statusEl = () => document.getElementById('status');
function announce() { const el = statusEl(); if (el) el.textContent = game.message; }

export function advance() {
  if (game.mode === 'title' || game.mode === 'campaignDone') startCampaign();
  else if (game.mode === 'sceneDone') startScene(game.sceneIndex + 1);
  else if (game.mode === 'timeUp') restartScene();
  announce();
}

function applyGuess(px, py, stageX, stageY) {
  const result = guess(px, py);
  if (result === 'found') {
    playFind(game.combo);
    const gained = RULES.findScore + (game.combo - 1) * RULES.comboStep;
    for (const side of [0, 1]) {
      burst(panelX(side) + px, PANEL.y + py);
      floatText(panelX(side) + px, PANEL.y + py - 34, `+${gained}`, '#ffc857');
    }
    if (game.mode === 'sceneDone' || game.mode === 'campaignDone') { playWin(); celebrate(); }
  } else if (result === 'miss') {
    playMiss(); ripple(stageX, stageY);
    floatText(stageX, stageY - 30, `-${RULES.wrongTimePenalty}s`, '#ff6b5e');
  }
  announce();
  return result;
}

function pressButton(id) {
  if (id === 'hint') { if (useHint()) playHint(); }
  else if (id === 'lens') game.lens = !game.lens;
  else if (id === 'pause') {
    if (game.mode === 'play') game.mode = 'paused';
    else if (game.mode === 'paused') game.mode = 'play';
  } else if (id === 'restart') { if (game.mode !== 'title') restartScene(); }
  else if (id === 'sound') toggleMute();
  else if (id === 'next') advance();
  announce();
}

export function attachInput(canvas, toStage) {
  canvas.addEventListener('pointermove', (e) => {
    const p = toStage(e);
    game.mouse.x = p.x; game.mouse.y = p.y; game.mouse.inside = true;
  });
  canvas.addEventListener('pointerleave', () => { game.mouse.inside = false; });
  canvas.addEventListener('pointerdown', (e) => {
    const p = toStage(e);
    game.mouse.x = p.x; game.mouse.y = p.y; game.mouse.inside = true;
    for (const b of BUTTONS) {
      if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) { pressButton(b.id); return; }
    }
    if (game.mode === 'title' || game.mode === 'sceneDone' || game.mode === 'timeUp' || game.mode === 'campaignDone') {
      advance(); return;
    }
    if (game.mode !== 'play') return;
    for (const side of [0, 1]) {
      const px = p.x - panelX(side), py = p.y - PANEL.y;
      if (px >= 0 && px <= PANEL.w && py >= 0 && py <= PANEL.h) {
        game.crosshair.x = px; game.crosshair.y = py;
        applyGuess(px, py, p.x, p.y);
        return;
      }
    }
  });
  window.addEventListener('keydown', (e) => {
    const key = e.key.toLowerCase();
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(key)) e.preventDefault();
    if (key === 'enter' || key === ' ') {
      if (game.mode === 'play' && game.crosshair.active) {
        applyGuess(game.crosshair.x, game.crosshair.y,
          panelX(0) + game.crosshair.x, PANEL.y + game.crosshair.y);
      } else advance();
    } else if (key.startsWith('arrow')) {
      game.crosshair.active = true;
      const step = e.shiftKey ? 42 : 14;
      if (key === 'arrowleft') game.crosshair.x -= step;
      if (key === 'arrowright') game.crosshair.x += step;
      if (key === 'arrowup') game.crosshair.y -= step;
      if (key === 'arrowdown') game.crosshair.y += step;
      game.crosshair.x = clamp(game.crosshair.x, 0, PANEL.w);
      game.crosshair.y = clamp(game.crosshair.y, 0, PANEL.h);
    } else if (key === 'h') pressButton('hint');
    else if (key === 'm' || key === 'l') pressButton('lens');
    else if (key === 'p' || key === 'escape') pressButton('pause');
    else if (key === 'r') pressButton('restart');
    else if (key >= '1' && key <= '6' && game.mode !== 'title') {
      // scene jump for replaying a favourite twin: rewind first, never farm score
      game.score = game.sceneStartScore;
      game.totalFound = game.sceneStartFound;
      startScene(Number(key) - 1); announce();
    }
  });
}
