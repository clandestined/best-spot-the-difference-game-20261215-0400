// Find bursts, miss ripples and drifting celebration sparks, all in stage coordinates.
const parts = [];
export function burst(x, y, color = '#ffc857') {
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2, sp = 60 + (i % 5) * 34;
    parts.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 30, life: 0, ttl: 0.75, r: 2.5 + (i % 3), color });
  }
}
export function floatText(x, y, text, color = '#ffc857', preAge = 0) {
  parts.push({ x, y, vx: 0, vy: -46, life: preAge, ttl: 1.15, r: 0, color, text });
}
export function ageParticles(seconds) {
  for (const p of parts) { p.life += seconds; p.x += p.vx * seconds; p.y += p.vy * seconds; }
}
export function ripple(x, y) {
  parts.push({ x, y, vx: 0, vy: 0, life: 0, ttl: 0.55, r: 6, color: '#ff6b5e', ring: true });
}
export function celebrate(width = 1280) {
  for (let i = 0; i < 90; i++) {
    parts.push({
      x: Math.random() * width, y: -10 - Math.random() * 160,
      vx: -30 + Math.random() * 60, vy: 90 + Math.random() * 130,
      life: 0, ttl: 2.6, r: 2.5 + Math.random() * 3.5,
      color: ['#ffc857', '#ff6b5e', '#2ec4b6', '#ff9ecb', '#fff3d6'][i % 5],
    });
  }
}
export function updateParticles(dt) {
  for (let i = parts.length - 1; i >= 0; i--) {
    const p = parts[i]; p.life += dt;
    if (p.life >= p.ttl) { parts.splice(i, 1); continue; }
    p.x += p.vx * dt; p.y += p.vy * dt;
    if (!p.ring && !p.text) p.vy += 190 * dt;
  }
}
export function drawParticles(g) {
  for (const p of parts) {
    const k = 1 - p.life / p.ttl;
    g.globalAlpha = Math.max(0, k);
    if (p.text) {
      g.font = '900 26px system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.lineWidth = 5; g.strokeStyle = 'rgba(13,22,38,0.85)'; g.strokeText(p.text, p.x, p.y);
      g.fillStyle = p.color; g.fillText(p.text, p.x, p.y);
    } else if (p.ring) {
      g.strokeStyle = p.color; g.lineWidth = 4;
      g.beginPath(); g.arc(p.x, p.y, p.r + p.life * 90, 0, Math.PI * 2); g.stroke();
      g.lineWidth = 5; const s = 11;
      g.beginPath();
      g.moveTo(p.x - s, p.y - s); g.lineTo(p.x + s, p.y + s);
      g.moveTo(p.x + s, p.y - s); g.lineTo(p.x - s, p.y + s); g.stroke();
    } else {
      g.fillStyle = p.color; g.beginPath(); g.arc(p.x, p.y, p.r, 0, Math.PI * 2); g.fill();
    }
  }
  g.globalAlpha = 1;
}
