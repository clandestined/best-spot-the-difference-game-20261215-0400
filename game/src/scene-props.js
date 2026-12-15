// Shared painted props: every scene is drawn from these small vector shapes, no images, no emoji.
import { seededRandom } from './config.js';

export function sky(g, top, mid, bottom, w = 596, h = 500) {
  const grad = g.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, top); grad.addColorStop(0.55, mid); grad.addColorStop(1, bottom);
  g.fillStyle = grad; g.fillRect(0, 0, w, h);
}
export function circle(g, x, y, r, fill) {
  g.fillStyle = fill; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
}
export function ring(g, x, y, r, stroke, width = 3) {
  g.strokeStyle = stroke; g.lineWidth = width; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.stroke();
}
export function rect(g, x, y, w, h, fill) { g.fillStyle = fill; g.fillRect(x, y, w, h); }
export function tri(g, x1, y1, x2, y2, x3, y3, fill) {
  g.fillStyle = fill; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.lineTo(x3, y3); g.closePath(); g.fill();
}
export function line(g, x1, y1, x2, y2, stroke, width = 2) {
  g.strokeStyle = stroke; g.lineWidth = width; g.lineCap = 'round';
  g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
}
export function ellipse(g, x, y, rx, ry, fill) {
  g.fillStyle = fill; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); g.fill();
}
export function cloud(g, x, y, s, fill = 'rgba(255,250,238,0.92)') {
  ellipse(g, x, y, 34 * s, 15 * s, fill); ellipse(g, x + 26 * s, y + 3 * s, 26 * s, 12 * s, fill);
  ellipse(g, x - 28 * s, y + 4 * s, 24 * s, 11 * s, fill); ellipse(g, x + 2 * s, y - 9 * s, 22 * s, 13 * s, fill);
}
export function stars(g, seed, count, maxY = 220, color = 'rgba(255,246,210,0.9)') {
  const rnd = seededRandom(seed);
  for (let i = 0; i < count; i++) {
    const x = rnd() * 596, y = rnd() * maxY, r = 0.8 + rnd() * 1.7;
    circle(g, x, y, r, color);
    if (rnd() > 0.86) { line(g, x - 5, y, x + 5, y, color, 1); line(g, x, y - 5, x, y + 5, color, 1); }
  }
}
export function gull(g, x, y, s = 1, color = '#27435f') {
  g.strokeStyle = color; g.lineWidth = 2.4 * s; g.lineCap = 'round';
  g.beginPath(); g.arc(x - 9 * s, y, 9 * s, Math.PI * 1.15, Math.PI * 1.85); g.stroke();
  g.beginPath(); g.arc(x + 9 * s, y, 9 * s, Math.PI * 1.15, Math.PI * 1.85); g.stroke();
}
export function house(g, x, y, w, h, wall, roof, lit = '#ffd97a', dark = '#31506e', cols = 2, rows = 2, seed = 1) {
  rect(g, x, y, w, h, wall);
  tri(g, x - 6, y + 2, x + w / 2, y - h * 0.42, x + w + 6, y + 2, roof);
  rect(g, x + w * 0.42, y + h * 0.58, w * 0.18, h * 0.42, '#5b3a2e');
  circle(g, x + w * 0.55, y + h * 0.8, 2, '#ffd97a');
  const rnd = seededRandom(seed);
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const wx = x + 10 + c * ((w - 28) / Math.max(1, cols - 1 || 1));
    const wy = y + 14 + r * (h * 0.34);
    if (cols === 1) { /* single column stays centred below */ }
    rect(g, cols === 1 ? x + w / 2 - 8 : wx, wy, 15, 18, rnd() > 0.35 ? lit : dark);
    line(g, (cols === 1 ? x + w / 2 : wx + 7.5), wy, (cols === 1 ? x + w / 2 : wx + 7.5), wy + 18, 'rgba(18,35,61,0.55)', 1.5);
  }
}
export function pine(g, x, y, s = 1, green = '#1f6b4a', snow = null) {
  rect(g, x - 4 * s, y - 18 * s, 8 * s, 20 * s, '#5b3a2e');
  tri(g, x - 30 * s, y - 14 * s, x, y - 78 * s, x + 30 * s, y - 14 * s, green);
  tri(g, x - 24 * s, y - 48 * s, x, y - 104 * s, x + 24 * s, y - 48 * s, green);
  tri(g, x - 16 * s, y - 80 * s, x, y - 126 * s, x + 16 * s, y - 80 * s, green);
  if (snow) {
    tri(g, x - 16 * s, y - 80 * s, x, y - 126 * s, x + 16 * s, y - 80 * s, snow);
    tri(g, x - 10 * s, y - 102 * s, x, y - 126 * s, x + 10 * s, y - 102 * s, '#ffffff');
  }
}
export function roundTree(g, x, y, s = 1, leaf = '#2e8b57', fruit = '#ff6b5e') {
  rect(g, x - 5 * s, y - 52 * s, 10 * s, 54 * s, '#6b4630');
  line(g, x, y - 44 * s, x - 26 * s, y - 72 * s, '#6b4630', 6 * s);
  line(g, x, y - 48 * s, x + 28 * s, y - 78 * s, '#6b4630', 6 * s);
  circle(g, x, y - 92 * s, 42 * s, leaf); circle(g, x - 34 * s, y - 70 * s, 30 * s, leaf);
  circle(g, x + 34 * s, y - 72 * s, 31 * s, leaf); circle(g, x + 4 * s, y - 118 * s, 28 * s, leaf);
  const rnd = seededRandom(Math.floor(x * 7 + y));
  for (let i = 0; i < 9; i++) circle(g, x - 44 * s + rnd() * 88 * s, y - 128 * s + rnd() * 66 * s, 4 * s, fruit);
}
export function boat(g, x, y, s = 1, hull = '#8a4b32', sail = '#fff3d6', flag = '#ff6b5e') {
  line(g, x, y - 88 * s, x, y - 8 * s, '#5b3a2e', 4 * s);
  tri(g, x + 4 * s, y - 86 * s, x + 4 * s, y - 22 * s, x + 52 * s, y - 22 * s, sail);
  tri(g, x - 4 * s, y - 78 * s, x - 4 * s, y - 24 * s, x - 38 * s, y - 24 * s, sail);
  tri(g, x, y - 92 * s, x + 24 * s, y - 86 * s, x, y - 79 * s, flag);
  g.fillStyle = hull; g.beginPath();
  g.moveTo(x - 58 * s, y - 14 * s); g.lineTo(x + 58 * s, y - 14 * s);
  g.lineTo(x + 40 * s, y + 12 * s); g.lineTo(x - 38 * s, y + 12 * s); g.closePath(); g.fill();
  rect(g, x - 58 * s, y - 18 * s, 116 * s, 7 * s, '#5b3a2e');
  circle(g, x - 26 * s, y - 2 * s, 5 * s, '#ffd97a'); circle(g, x + 2 * s, y - 2 * s, 5 * s, '#ffd97a');
  circle(g, x + 30 * s, y - 2 * s, 5 * s, '#ffd97a');
}
export function lantern(g, x, y, s = 1, color = '#ffb347', lit = true) {
  line(g, x, y - 16 * s, x, y - 8 * s, '#3a2c22', 2 * s);
  ellipse(g, x, y + 4 * s, 11 * s, 14 * s, lit ? color : '#7a6a58');
  if (lit) { circle(g, x, y + 4 * s, 20 * s, 'rgba(255,190,90,0.20)'); }
  g.strokeStyle = 'rgba(90,50,20,0.65)'; g.lineWidth = 1.2 * s;
  for (const dx of [-7, 0, 7]) { g.beginPath(); g.ellipse(x + dx * s * 0.4, y + 4 * s, 6 * s, 13 * s, 0, 0, Math.PI * 2); g.stroke(); }
  rect(g, x - 6 * s, y - 11 * s, 12 * s, 4 * s, '#8a3324');
  line(g, x, y + 18 * s, x, y + 28 * s, '#c0392b', 2.5 * s);
}
export function lanternString(g, x1, y1, x2, y2, count, colors, unlitIndex = -1, sag = 26) {
  g.strokeStyle = 'rgba(30,30,40,0.75)'; g.lineWidth = 2; g.beginPath();
  g.moveTo(x1, y1);
  g.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag * 2, x2, y2); g.stroke();
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag * 2) + t * t * y2;
    lantern(g, x, y + 14, 0.82, colors[i % colors.length], i !== unlitIndex);
  }
}
export function crate(g, x, y, s = 1, wood = '#b07a45') {
  rect(g, x, y, 44 * s, 40 * s, wood);
  g.strokeStyle = 'rgba(70,42,20,0.8)'; g.lineWidth = 3 * s; g.strokeRect(x, y, 44 * s, 40 * s);
  line(g, x, y, x + 44 * s, y + 40 * s, 'rgba(70,42,20,0.55)', 3 * s);
  line(g, x + 44 * s, y, x, y + 40 * s, 'rgba(70,42,20,0.55)', 3 * s);
}
export function barrel(g, x, y, s = 1, wood = '#8a5a34', band = '#4a4a55') {
  ellipse(g, x, y - 34 * s, 19 * s, 7 * s, '#a87448');
  g.fillStyle = wood; g.beginPath();
  g.moveTo(x - 19 * s, y - 34 * s); g.quadraticCurveTo(x - 25 * s, y - 16 * s, x - 18 * s, y);
  g.lineTo(x + 18 * s, y); g.quadraticCurveTo(x + 25 * s, y - 16 * s, x + 19 * s, y - 34 * s);
  g.closePath(); g.fill();
  rect(g, x - 22 * s, y - 27 * s, 44 * s, 5 * s, band);
  rect(g, x - 21 * s, y - 10 * s, 42 * s, 5 * s, band);
}
export function jar(g, x, y, s = 1, color = '#2ec4b6') {
  ellipse(g, x, y - 16 * s, 16 * s, 19 * s, color);
  rect(g, x - 8 * s, y - 40 * s, 16 * s, 10 * s, color);
  ellipse(g, x, y - 40 * s, 10 * s, 4 * s, 'rgba(0,0,0,0.25)');
  g.strokeStyle = 'rgba(255,255,255,0.75)'; g.lineWidth = 3 * s;
  g.beginPath(); g.arc(x, y - 16 * s, 11 * s, Math.PI * 0.15, Math.PI * 0.85); g.stroke();
}
export function awning(g, x, y, w, colorA, colorB) {
  const stripes = 7;
  for (let i = 0; i < stripes; i++) {
    g.fillStyle = i % 2 ? colorB : colorA;
    g.beginPath();
    const x0 = x + (w / stripes) * i, x1 = x + (w / stripes) * (i + 1);
    g.moveTo(x0, y); g.lineTo(x1, y); g.lineTo(x1 + 7, y + 26); g.lineTo(x0 - 3, y + 26); g.closePath(); g.fill();
    circle(g, (x0 + x1) / 2 + 2, y + 26, w / stripes / 2, i % 2 ? colorB : colorA);
  }
}
export function water(g, y, h, deep, sparkle, seed = 5) {
  rect(g, 0, y, 596, h, deep);
  const rnd = seededRandom(seed);
  for (let i = 0; i < 70; i++) {
    const x = rnd() * 596, yy = y + 6 + rnd() * (h - 12), len = 12 + rnd() * 34;
    line(g, x, yy, x + len, yy, sparkle, 2);
  }
}
export function mountain(g, x, baseY, w, h, fill, snow = '#ffffff') {
  tri(g, x, baseY, x + w / 2, baseY - h, x + w, baseY, fill);
  tri(g, x + w * 0.36, baseY - h * 0.72, x + w / 2, baseY - h, x + w * 0.64, baseY - h * 0.72, snow);
  tri(g, x + w * 0.44, baseY - h * 0.72, x + w / 2, baseY - h * 0.58, x + w * 0.56, baseY - h * 0.72, snow);
}
export function flagPole(g, x, y, h, flagColor) {
  line(g, x, y, x, y - h, '#4a3a2c', 3);
  tri(g, x, y - h, x + 30, y - h + 8, x, y - h + 16, flagColor);
}
