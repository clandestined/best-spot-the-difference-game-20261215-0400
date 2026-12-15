// Rendering: header counter and timer, the two twin panels with found markers on both,
// hint pulse, magnifier lens, footer controls and the overlay cards.
import { W, H, PANEL, COLORS, RULES, panelX } from './config.js';
import { game, scene, remaining, accuracy, TOTAL_DIFFS, SCENES } from './state.js';
import { drawParticles } from './particles.js';
import { muted } from './audio.js';

export const BUTTONS = [
  { id: 'hint', x: 28, y: 656, w: 150, h: 44, label: () => `HINT  (H)  x${game.hintsLeft}` },
  { id: 'lens', x: 192, y: 656, w: 170, h: 44, label: () => `LENS  (M)  ${game.lens ? 'ON' : 'OFF'}` },
  { id: 'pause', x: 376, y: 656, w: 140, h: 44, label: () => (game.mode === 'paused' ? 'RESUME' : 'PAUSE  (P)') },
  { id: 'restart', x: 530, y: 656, w: 160, h: 44, label: () => 'RESTART SCENE' },
  { id: 'sound', x: 704, y: 656, w: 140, h: 44, label: () => (muted ? 'SOUND OFF' : 'SOUND ON') },
  { id: 'next', x: 1010, y: 656, w: 242, h: 44, label: () => nextLabel() },
];
function nextLabel() {
  if (game.mode === 'title') return 'START THE HUNT';
  if (game.mode === 'sceneDone') return 'NEXT SCENE  >';
  if (game.mode === 'timeUp') return 'TRY THIS SCENE AGAIN';
  if (game.mode === 'campaignDone') return 'PLAY AGAIN';
  return `SCENE ${game.sceneIndex + 1} / ${SCENES.length}`;
}

function roundRect(g, x, y, w, h, r, fill) {
  g.fillStyle = fill; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill();
}
function text(g, str, x, y, size, color, align = 'left', weight = 800) {
  g.fillStyle = color; g.font = `${weight} ${size}px system-ui, sans-serif`;
  g.textAlign = align; g.textBaseline = 'middle'; g.fillText(str, x, y);
}

function drawHeader(g) {
  const grad = g.createLinearGradient(0, 0, W, 0);
  grad.addColorStop(0, '#16264a'); grad.addColorStop(0.5, '#1d3560'); grad.addColorStop(1, '#16264a');
  g.fillStyle = grad; g.fillRect(0, 0, W, PANEL.y - 14);
  text(g, 'HARBORLIGHT HUNT', 28, 30, 27, COLORS.paper);
  text(g, `${scene().name}  ·  ${scene().sub}`, 28, 62, 16, '#bcd3ee', 'left', 600);
  // the counter the whole game is about: how many differences remain
  const left = remaining(), total = scene().diffs.length;
  const pulse = left <= 2 && game.mode === 'play' ? 1 + Math.sin(game.elapsed * 6) * 0.04 : 1;
  g.save(); g.translate(W / 2, 42); g.scale(pulse, pulse);
  roundRect(g, -118, -30, 236, 60, 30, left === 0 ? '#2a9d8f' : COLORS.gold);
  text(g, left === 0 ? 'ALL FOUND!' : `${left} LEFT`, 0, -6, 34, COLORS.ink, 'center', 900);
  text(g, `${game.found.size} of ${total} found`, 0, 18, 14, '#5a4a1e', 'center', 700);
  g.restore();
  for (let i = 0; i < total; i++) {
    g.beginPath(); g.arc(W / 2 - (total - 1) * 13 + i * 26, 82, 6.5, 0, Math.PI * 2);
    g.fillStyle = i < game.found.size ? COLORS.teal : 'rgba(255,246,227,0.25)'; g.fill();
    g.strokeStyle = 'rgba(255,246,227,0.7)'; g.lineWidth = 1.6; g.stroke();
  }
  const secs = Math.ceil(game.timeLeft);
  const clock = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;
  text(g, clock, W - 28, 30, 32, secs <= 30 && game.mode === 'play' ? COLORS.coral : COLORS.paper, 'right', 900);
  text(g, `SCORE ${game.score}   ·   COMBO x${Math.max(1, game.combo)}   ·   MISSES ${game.mistakes}`,
    W - 28, 62, 15, '#bcd3ee', 'right', 700);
  // timer bar: drains across the whole stage, turns coral under 30 seconds
  const frac = game.timeTotal ? game.timeLeft / game.timeTotal : 1;
  roundRect(g, 28, 93, W - 56, 7, 4, 'rgba(255,246,227,0.18)');
  if (frac > 0) roundRect(g, 28, 93, (W - 56) * frac, 7, 4, secs <= 30 ? COLORS.coral : COLORS.teal);
}

function drawMarkers(g, originX) {
  const diffs = scene().diffs;
  game.found.forEach((i) => {
    const d = diffs[i];
    let scale = 1;
    if (game.lastFind && game.lastFind.index === i) {
      const age = game.elapsed - game.lastFind.at;
      if (age < 0.45) scale = 1 + Math.sin((age / 0.45) * Math.PI) * 0.45;
    }
    const r = Math.max(18, Math.min(30, d.r * 0.68)) * scale;
    g.strokeStyle = 'rgba(18,35,61,0.85)'; g.lineWidth = 5;
    g.beginPath(); g.arc(originX + d.x, PANEL.y + d.y, r, 0, Math.PI * 2); g.stroke();
    g.strokeStyle = COLORS.gold; g.lineWidth = 4;
    g.beginPath(); g.arc(originX + d.x, PANEL.y + d.y, r, 0, Math.PI * 2); g.stroke();
    g.strokeStyle = '#ffffff'; g.lineWidth = 1.8;
    g.beginPath(); g.arc(originX + d.x, PANEL.y + d.y, r - 5, 0, Math.PI * 2); g.stroke();
    // tick badge on the ring
    const bx = originX + d.x + r * 0.72, by = PANEL.y + d.y - r * 0.72;
    g.fillStyle = COLORS.teal; g.beginPath(); g.arc(bx, by, 11, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#ffffff'; g.lineWidth = 3; g.lineCap = 'round'; g.beginPath();
    g.moveTo(bx - 5, by); g.lineTo(bx - 1.5, by + 4); g.lineTo(bx + 5.5, by - 4.5); g.stroke();
  });
  if (game.hintTarget && game.elapsed < game.hintTarget.until) {
    const t = game.hintTarget, k = 0.5 + 0.5 * Math.sin(game.elapsed * 9);
    g.strokeStyle = `rgba(255,107,94,${0.55 + k * 0.45})`; g.lineWidth = 5;
    g.setLineDash([12, 9]); g.lineDashOffset = -game.elapsed * 40;
    g.beginPath(); g.arc(originX + t.x, PANEL.y + t.y, 52 + k * 14, 0, Math.PI * 2); g.stroke();
    g.setLineDash([]);
  }
}

function drawPanel(g, side) {
  const x = panelX(side);
  g.save();
  g.shadowColor = 'rgba(0,0,0,0.45)'; g.shadowBlur = 18; g.shadowOffsetY = 6;
  roundRect(g, x - 5, PANEL.y - 5, PANEL.w + 10, PANEL.h + 10, 16, COLORS.panelEdge);
  g.restore();
  g.save();
  g.beginPath(); g.roundRect(x, PANEL.y, PANEL.w, PANEL.h, 12); g.clip();
  g.translate(x, PANEL.y);
  const alt = side === 1 ? new Set(scene().diffs.map((_, i) => i)) : new Set();
  scene().paint(g, alt);
  g.restore();
  drawMarkers(g, x);
  if (game.mode === 'play' && game.timeLeft <= 30) {
    // low-time pressure you can feel in the frame: pulsing coral inner border
    const k = 0.45 + 0.35 * Math.sin(game.elapsed * 7);
    g.strokeStyle = `rgba(255,107,94,${k})`; g.lineWidth = 7;
    g.beginPath(); g.roundRect(x + 4, PANEL.y + 4, PANEL.w - 8, PANEL.h - 8, 12); g.stroke();
  }
  roundRect(g, x + 14, PANEL.y + 12, 118, 30, 15, 'rgba(13,22,38,0.72)');
  text(g, side === 0 ? 'ORIGINAL' : 'TWIN', x + 73, PANEL.y + 27, 15, COLORS.paper, 'center', 800);
}

function drawLens(g) {
  if (!game.lens || !game.mouse.inside || game.mode !== 'play') return;
  const { x, y } = game.mouse;
  const side = x < PANEL.rightX - 14 ? 0 : 1;
  const px = x - panelX(side), py = y - PANEL.y;
  if (px < 0 || px > PANEL.w || py < 0 || py > PANEL.h) return;
  g.save();
  g.beginPath(); g.arc(x, y, RULES.lensRadius, 0, Math.PI * 2); g.clip();
  g.translate(x, y); g.scale(RULES.lensZoom, RULES.lensZoom); g.translate(-px, -py);
  const alt = side === 1 ? new Set(scene().diffs.map((_, i) => i)) : new Set();
  scene().paint(g, alt);
  game.found.forEach((i) => {
    const d = scene().diffs[i];
    g.strokeStyle = 'rgba(18,35,61,0.85)'; g.lineWidth = 3;
    g.beginPath(); g.arc(d.x, d.y, Math.max(18, Math.min(30, d.r * 0.68)), 0, Math.PI * 2); g.stroke();
    g.strokeStyle = COLORS.gold; g.lineWidth = 2.4;
    g.beginPath(); g.arc(d.x, d.y, Math.max(18, Math.min(30, d.r * 0.68)), 0, Math.PI * 2); g.stroke();
  });
  g.restore();
  g.strokeStyle = COLORS.gold; g.lineWidth = 5;
  g.beginPath(); g.arc(x, y, RULES.lensRadius, 0, Math.PI * 2); g.stroke();
  g.strokeStyle = '#8a6a42'; g.lineWidth = 13; g.lineCap = 'round';
  g.beginPath(); g.moveTo(x + RULES.lensRadius * 0.72, y + RULES.lensRadius * 0.72);
  g.lineTo(x + RULES.lensRadius * 1.18, y + RULES.lensRadius * 1.18); g.stroke();
  text(g, 'x1.9', x, y - RULES.lensRadius - 14, 15, COLORS.gold, 'center', 900);
}

function drawCrosshair(g) {
  if (!game.crosshair.active || game.mode !== 'play') return;
  for (const side of [0, 1]) {
    const x = panelX(side) + game.crosshair.x, y = PANEL.y + game.crosshair.y;
    g.strokeStyle = '#ffffff'; g.lineWidth = 3;
    g.beginPath(); g.arc(x, y, 17, 0, Math.PI * 2); g.stroke();
    g.strokeStyle = COLORS.coral;
    g.beginPath();
    g.moveTo(x - 26, y); g.lineTo(x - 9, y); g.moveTo(x + 9, y); g.lineTo(x + 26, y);
    g.moveTo(x, y - 26); g.lineTo(x, y - 9); g.moveTo(x, y + 9); g.lineTo(x, y + 26); g.stroke();
  }
}

function drawFooter(g) {
  g.fillStyle = '#101d33'; g.fillRect(0, PANEL.y + PANEL.h + 14, W, H - PANEL.y - PANEL.h - 14);
  const fresh = game.elapsed - game.messageAt < 6;
  text(g, game.message, 28, 634, 17, fresh ? COLORS.paper : '#93a9c9', 'left', 700);
  text(g, 'Click either picture · Arrows + Enter · H hint · M lens · P pause',
    W - 28, 634, 14, '#7e96ba', 'right', 600);
  for (const b of BUTTONS) {
    const primary = b.id === 'next' && game.mode !== 'play';
    const dim = b.id === 'hint' && game.hintsLeft <= 0;
    roundRect(g, b.x, b.y, b.w, b.h, 12, primary ? COLORS.coral : dim ? '#22345a' : '#24365e');
    g.strokeStyle = primary ? '#ffb0a6' : 'rgba(188,211,238,0.5)'; g.lineWidth = 1.6;
    g.beginPath(); g.roundRect(b.x, b.y, b.w, b.h, 12); g.stroke();
    text(g, b.label(), b.x + b.w / 2, b.y + b.h / 2 + 1, primary ? 18 : 15,
      dim || (b.id === 'next' && game.mode === 'play') ? '#bcd3ee' : '#ffffff', 'center', 850);
  }
  // campaign progress dots between the buttons
  SCENES.forEach((s, i) => {
    const x = 878 + i * 22, y = 678;
    g.beginPath(); g.arc(x, y, 8, 0, Math.PI * 2);
    g.fillStyle = game.completed[i] ? COLORS.teal : i === game.sceneIndex ? COLORS.gold : 'rgba(255,246,227,0.22)';
    g.fill();
    text(g, String(s.diffs.length), x, y + 1, 10, COLORS.ink, 'center', 900);
  });
}

function overlayCard(g, title, lines, accent = COLORS.gold) {
  g.fillStyle = 'rgba(9,16,30,0.55)'; g.fillRect(0, PANEL.y, W, PANEL.h + 10);
  const w = 640, h = 92 + lines.length * 34;
  const x = (W - w) / 2, y = PANEL.y + (PANEL.h - h) / 2;
  g.save(); g.shadowColor = 'rgba(0,0,0,0.5)'; g.shadowBlur = 26;
  roundRect(g, x, y, w, h, 22, '#16264a'); g.restore();
  g.strokeStyle = accent; g.lineWidth = 3;
  g.beginPath(); g.roundRect(x, y, w, h, 22); g.stroke();
  text(g, title, W / 2, y + 44, 36, COLORS.paper, 'center', 900);
  lines.forEach((ln, i) => text(g, ln, W / 2, y + 92 + i * 34, 19, '#d7e5f7', 'center', 650));
}

function drawOverlay(g) {
  if (game.mode === 'title') {
    overlayCard(g, '57 DIFFERENCES · 6 TWIN SCENES', [
      'Two near-identical pictures. Click every difference, in either one.',
      'Wrong clicks cost 5 seconds. Hints pulse a ring. The lens zooms x1.9.',
      'Scenes grow from 7 differences to 12. Clear all six to win.',
      'Press START THE HUNT, or hit Enter.',
    ]);
  } else if (game.mode === 'paused') {
    overlayCard(g, 'PAUSED', ['The twins wait for you.', 'Press P or RESUME to keep hunting.'], COLORS.teal);
  } else if (game.mode === 'sceneDone') {
    const done = game.completed[game.sceneIndex];
    overlayCard(g, `${scene().name.toUpperCase()} COMPLETE`, [
      `All ${done.total} differences found with ${done.secondsLeft}s to spare.`,
      `Stars: ${'★'.repeat(done.stars)}${'☆'.repeat(3 - done.stars)}    Score: ${game.score}    Accuracy: ${accuracy()}%`,
      `Next: ${SCENES[game.sceneIndex + 1].name}, ${SCENES[game.sceneIndex + 1].diffs.length} differences.`,
    ], COLORS.teal);
  } else if (game.mode === 'timeUp') {
    overlayCard(g, 'TIME UP', [
      `${remaining()} difference${remaining() === 1 ? '' : 's'} stayed hidden in ${scene().name}.`,
      'The gold rings show what you found. Try the scene again.',
      `Score so far: ${game.score}`,
    ], COLORS.coral);
  } else if (game.mode === 'campaignDone') {
    const stars = game.completed.reduce((s, c) => s + (c ? c.stars : 0), 0);
    overlayCard(g, 'HARBORLIGHT MASTER', [
      `All ${TOTAL_DIFFS} differences across 6 twin scenes, found.`,
      `Final score: ${game.score}    Accuracy: ${accuracy()}%    Misses: ${game.mistakes}`,
      `Stars: ${stars} of 18. The harbour lights are yours.`,
    ], COLORS.gold);
  }
}

export function render(g) {
  g.fillStyle = COLORS.deep; g.fillRect(0, 0, W, H);
  drawHeader(g);
  drawPanel(g, 0);
  drawPanel(g, 1);
  drawCrosshair(g);
  drawLens(g);
  drawFooter(g);
  drawOverlay(g);
  drawParticles(g);
}
