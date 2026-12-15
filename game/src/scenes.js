// Six twin scenes, 57 differences: each painter draws the same picture twice, and the
// right-hand twin applies its scene's difference list (colour swaps, missing props,
// extra props, changed patterns) at the exact spots the click targets name.
import {
  sky, circle, ring, rect, tri, line, ellipse, cloud, stars, gull, house, pine, roundTree,
  boat, lantern, lanternString, crate, barrel, jar, awning, water, mountain, flagPole,
} from './scene-props.js';

function diff(x, y, r, label) { return { x, y, r, label }; }

function paintHarborDawn(g, alt) {
  sky(g, '#7ec8e3', '#f7d9a0', '#ffb38a');
  circle(g, 502, 84, 52, 'rgba(255,205,110,0.35)'); circle(g, 502, 84, 34, '#ffd97a');
  cloud(g, 150, 62, 1); cloud(g, 330, 44, 0.75); cloud(g, 452, 128, 0.6, 'rgba(255,240,220,0.8)');
  gull(g, 118, 96); gull(g, 182, 74, 0.8);
  if (!alt.has(2)) gull(g, 470, 92, 1.05);            // difference: a gull is gone
  gull(g, 538, 52, 0.75);
  mountain(g, -60, 300, 300, 150, '#6b8cae', '#eaf4fb');
  mountain(g, 380, 300, 300, 120, '#7d9cba', '#eaf4fb');
  // lighthouse with striped bands
  rect(g, 70, 168, 46, 196, '#fff6e3');
  rect(g, 70, 196, 46, 30, alt.has(0) ? '#ff6b5e' : '#2a9d8f');   // difference: band colour
  rect(g, 70, 256, 46, 30, '#e4572e'); rect(g, 70, 316, 46, 30, '#2a9d8f');
  rect(g, 64, 150, 58, 20, '#27435f'); rect(g, 78, 124, 30, 28, '#ffd97a');
  tri(g, 72, 124, 93, 100, 114, 124, '#e4572e');
  circle(g, 93, 138, 8, '#fff3b0');
  rect(g, 86, 330, 15, 34, '#5b3a2e');
  house(g, 148, 276, 86, 88, '#f4e3bb', '#c75146', '#ffd97a', '#31506e', 2, 2, 11);
  house(g, 246, 258, 98, 106, '#f9ead2', '#2a7f8f', '#ffd97a', '#31506e', 3, 2, 12);
  house(g, 356, 280, 82, 84, '#f6d8b8', '#8a4b6e', '#ffd97a', '#31506e', 2, 2, 13);
  house(g, 448, 266, 94, 98, '#eef0d8', '#38618c', '#ffd97a', '#31506e', 2, 2, 14);
  rect(g, 291, 272, 15, 18, alt.has(3) ? '#31506e' : '#ffd97a');  // difference: window goes dark
  lanternString(g, 126, 216, 566, 206, 7, ['#ffb347', '#ff6b5e', '#2ec4b6', '#ffd97a'], alt.has(6) ? 2 : -1);
  water(g, 364, 136, '#2a7f9e', 'rgba(255,220,160,0.55)', 21);
  rect(g, 0, 360, 596, 14, '#8a7a68'); rect(g, 0, 360, 596, 5, '#a89478');
  for (let x = 24; x < 596; x += 72) rect(g, x, 374, 10, 20, '#6b5a48');
  ellipse(g, 502, 392, 46, 7, 'rgba(255,205,110,0.65)');
  boat(g, 182, 424, 0.85, '#7a4a30', '#fff3d6', '#2ec4b6');
  boat(g, 330, 406, 1.05, '#8a4b32', alt.has(1) ? '#ff8c69' : '#fff3d6', '#ffd97a'); // difference: sail colour
  boat(g, 478, 432, 0.8, '#5e6e8c', '#eef6ff', alt.has(5) ? '#2ec4b6' : '#ff6b5e');  // difference: flag colour
  rect(g, 0, 464, 596, 36, '#7a5236');
  for (let x = 8; x < 596; x += 46) line(g, x, 464, x, 500, 'rgba(60,36,18,0.6)', 3);
  crate(g, 30, 424, 0.95); crate(g, 76, 438, 0.8, '#c08a52');
  barrel(g, 138, 482, 0.95); barrel(g, 556, 484, 0.9);
  if (alt.has(4)) barrel(g, 512, 482, 0.95, '#9c6a3d', '#c75146');  // difference: extra barrel
}

function stall(g, x, y, awnA, awnB, goods) {
  rect(g, x, y, 150, 96, '#6b4630');
  rect(g, x + 6, y + 44, 138, 10, '#8a5a34');
  line(g, x + 8, y, x + 8, y + 96, '#4a3220', 6); line(g, x + 142, y, x + 142, y + 96, '#4a3220', 6);
  awning(g, x - 6, y - 34, 162, awnA, awnB);
  goods.forEach((c, i) => {
    const gx = x + 22 + (i % 4) * 34, gy = y + 34 - Math.floor(i / 4) * 16;
    circle(g, gx, gy, 11, c); circle(g, gx + 12, gy + 3, 9, c);
  });
}

function paintNightMarket(g, alt) {
  sky(g, '#16264a', '#2b3a67', '#4a3a63');
  stars(g, 31, 90, 200);
  circle(g, 522, 66, 30, '#f7ead0'); circle(g, 510, 58, 26, '#16264a');
  rect(g, 0, 150, 130, 220, '#24365e'); rect(g, 440, 132, 156, 238, '#1f3054');
  rect(g, 150, 176, 120, 194, '#2b3f6b'); rect(g, 330, 164, 100, 206, '#263a63');
  for (const [bx, by, bw] of [[0, 150, 130], [150, 176, 120], [330, 164, 100], [440, 132, 156]]) {
    for (let r = 0; r < 4; r++) for (let c = 0; c < Math.floor(bw / 34); c++) {
      const i = r * 7 + c + bx;
      rect(g, bx + 14 + c * 34, by + 22 + r * 42, 14, 18, i % 3 ? '#ffd97a' : '#3d5a80');
    }
  }
  rect(g, 198, 198, 14, 18, alt.has(6) ? '#ff6b5e' : '#2ec4b6');   // difference: curtain colour
  line(g, 205, 198, 205, 216, 'rgba(18,35,61,0.6)', 2);
  // rooftop cat silhouette
  if (!alt.has(2)) {
    ellipse(g, 52, 140, 20, 11, '#050a16'); circle(g, 70, 132, 9, '#050a16'); circle(g, 67, 131, 1.8, '#ffd97a'); circle(g, 73, 131, 1.8, '#ffd97a');
    tri(g, 64, 126, 66, 116, 71, 124, '#050a16'); tri(g, 72, 124, 77, 116, 78, 126, '#050a16');
    g.strokeStyle = '#050a16'; g.lineWidth = 5; g.beginPath();
    g.moveTo(34, 138); g.quadraticCurveTo(16, 128, 20, 108); g.stroke();
  }
  lanternString(g, 8, 96, 588, 84, 9, ['#ffb347', '#ff6b5e', '#ffd97a', '#2ec4b6'], alt.has(1) ? 4 : -1, 30);
  lanternString(g, 30, 252, 566, 244, 7, ['#ff8c69', '#ffd97a', '#ff6b5e'], -1, 20);
  stall(g, 34, 330, '#c75146', '#fff3d6', ['#ff8c42', '#ffd23f', '#e4572e', '#f4a259', '#ff8c42', '#ffd23f']);
  stall(g, 224, 330, alt.has(0) ? '#2a9d8f' : '#7b4b94', alt.has(0) ? '#ffd97a' : '#fff3d6',
    ['#8ac926', '#ffca3a', '#6a4c93', '#8ac926', '#ff595e', '#ffca3a']); // difference: awning colours
  stall(g, 414, 330, '#38618c', '#ffd97a', ['#ff6b5e', '#ffb347', '#2ec4b6', '#ffd97a', '#ff6b5e', '#ffb347']);
  // hanging sign over the right stall: disc becomes a diamond
  line(g, 489, 238, 489, 262, '#3a2c22', 3);
  if (alt.has(4)) { tri(g, 489, 258, 512, 282, 489, 306, '#ffd97a'); tri(g, 489, 258, 466, 282, 489, 306, '#ffb347'); }
  else { circle(g, 489, 282, 23, '#ffd97a'); ring(g, 489, 282, 15, '#c75146', 4); }
  rect(g, 0, 470, 596, 30, '#1c2a4a');
  for (let x = 20; x < 596; x += 58) ellipse(g, x, 486, 22, 5, 'rgba(255,210,140,0.20)');
  jar(g, 118, 478, 1.05, alt.has(3) ? '#ff6b5e' : '#2ec4b6');       // difference: jar colour
  jar(g, 158, 482, 0.85, '#ffb347'); jar(g, 452, 480, 0.95, '#7b4b94');
  crate(g, 250, 446, 0.95); crate(g, 296, 458, 0.8, '#c08a52');
  if (alt.has(5)) jar(g, 520, 482, 0.95, '#2a9d8f');                 // difference: extra jar
  // string of peppers beside the middle stall
  line(g, 392, 330, 392, 404, '#3a2c22', 2);
  for (let i = 0; i < 5; i++) {
    if (alt.has(7) && i === 2) continue;                              // difference: a pepper bunch is gone
    ellipse(g, 392, 344 + i * 15, 7, 11, i % 2 ? '#e4572e' : '#c0392b');
  }
} 

function paintAlpineVillage(g, alt) {
  sky(g, '#a8d8ea', '#dff3fb', '#fdf6e3');
  circle(g, 84, 70, 30, '#fff3b0'); circle(g, 84, 70, 44, 'rgba(255,240,180,0.4)');
  cloud(g, 300, 56, 0.9); cloud(g, 500, 88, 0.7);
  gull(g, 420, 64, 0.9, '#3d5a80');
  mountain(g, -40, 320, 320, 230, '#7d9cba');
  mountain(g, 210, 320, 340, 260, '#8fb0cc');
  mountain(g, 420, 320, 280, 190, '#7d9cba');
  rect(g, 0, 318, 596, 182, '#eef6fb');
  pine(g, 44, 392, 1.05, '#1f6b4a', alt.has(3) ? null : '#ffffff');  // difference: snow cap gone
  pine(g, 116, 404, 0.85, '#256f4e', '#ffffff'); pine(g, 540, 396, 1.0, '#1f6b4a', '#ffffff');
  pine(g, 492, 410, 0.8, '#256f4e', '#ffffff'); pine(g, 196, 386, 0.7, '#1f6b4a', '#ffffff');
  house(g, 150, 300, 104, 92, '#a9744f', '#6b4630', '#ffd97a', '#31506e', 2, 2, 41);
  house(g, 300, 286, 116, 106, '#b98a5e', '#7a4a30', '#ffd97a', '#31506e', 3, 2, 42);
  if (!alt.has(8)) tri(g, 300, 288, 358, 244, 416, 288, '#ffffff'); // difference: roof snow gone
  rect(g, 354, 300, 15, 18, alt.has(4) ? '#31506e' : '#ffd97a');     // difference: window goes dark
  rect(g, 382, 252, 16, 34, '#8a8a92');
  if (!alt.has(2)) { cloud(g, 392, 232, 0.5, 'rgba(255,255,255,0.95)'); cloud(g, 406, 210, 0.38, 'rgba(255,255,255,0.85)'); }
  flagPole(g, 272, 392, 74, alt.has(5) ? '#2ec4b6' : '#ff6b5e');     // difference: flag colour
  // frozen lake with a crack
  ellipse(g, 300, 456, 240, 38, '#bfe6f5'); ellipse(g, 300, 456, 240, 38, 'rgba(255,255,255,0.25)');
  g.strokeStyle = alt.has(6) ? '#5b8cae' : '#ffffff'; g.lineWidth = 3; g.beginPath();
  g.moveTo(180, 452); g.lineTo(232, 444); g.lineTo(268, 458); g.lineTo(330, 448); g.stroke();
  g.beginPath(); g.moveTo(268, 458); g.lineTo(292, 472); g.stroke();
  // snowman with a scarf
  ellipse(g, 478, 482, 34, 7, 'rgba(120,160,190,0.35)');
  circle(g, 478, 452, 30, '#ffffff'); circle(g, 478, 406, 21, '#ffffff'); circle(g, 478, 372, 15, '#ffffff');
  rect(g, 462, 384, 32, 9, alt.has(0) ? '#2a9d8f' : '#e4572e');      // difference: scarf colour
  rect(g, 484, 392, 9, 24, alt.has(0) ? '#2a9d8f' : '#e4572e');
  circle(g, 472, 368, 2.4, '#12233d'); circle(g, 484, 368, 2.4, '#12233d');
  tri(g, 478, 374, 494, 378, 478, 380, '#ff8c42');
  line(g, 458, 404, 430, 386, '#6b4630', 4); line(g, 498, 404, 524, 388, '#6b4630', 4);
  circle(g, 478, 404, 3, '#12233d'); circle(g, 478, 420, 3, '#12233d');
  // sled
  rect(g, 96, 448, 84, 10, alt.has(1) ? '#38618c' : '#c75146');      // difference: sled colour
  line(g, 104, 458, 104, 470, '#6b4630', 5); line(g, 168, 458, 168, 470, '#6b4630', 5);
  g.strokeStyle = '#6b4630'; g.lineWidth = 5; g.beginPath();
  g.moveTo(88, 472); g.lineTo(192, 472); g.quadraticCurveTo(208, 472, 206, 456); g.stroke();
  crate(g, 228, 420, 0.8); barrel(g, 428, 478, 0.85);
  if (alt.has(7)) pine(g, 24, 452, 0.55, '#256f4e', '#ffffff');      // difference: an extra pine sprouted
}

function palm(g, x, y, s, fronds = 7, skipFrond = -1) {
  g.strokeStyle = '#8a6a42'; g.lineWidth = 11 * s; g.lineCap = 'round'; g.beginPath();
  g.moveTo(x, y); g.quadraticCurveTo(x + 14 * s, y - 80 * s, x + 34 * s, y - 140 * s); g.stroke();
  const tx = x + 34 * s, ty = y - 140 * s;
  for (let i = 0; i < fronds; i++) {
    if (i === skipFrond) continue;
    const a = Math.PI * (0.08 + i * 0.15);
    g.strokeStyle = '#2e8b57'; g.lineWidth = 7 * s; g.beginPath();
    g.moveTo(tx, ty);
    g.quadraticCurveTo(tx + Math.cos(a) * 62 * s, ty - Math.sin(a) * 52 * s,
      tx + Math.cos(a) * 96 * s, ty - Math.sin(a) * 30 * s + 34 * s);
    g.stroke();
  }
  circle(g, tx - 8 * s, ty + 8 * s, 8 * s, '#6b4630'); circle(g, tx + 9 * s, ty + 10 * s, 8 * s, '#6b4630');
}

function paintDesertOasis(g, alt) {
  sky(g, '#f7c873', '#f9dfae', '#fbeed3');
  circle(g, 512, 76, 40, '#ffdf8a'); circle(g, 512, 76, 58, 'rgba(255,210,120,0.35)');
  cloud(g, 140, 60, 0.8, 'rgba(255,250,238,0.85)'); cloud(g, 340, 42, 0.6, 'rgba(255,250,238,0.8)');
  gull(g, 250, 92, 0.8, '#8a6a42');
  ellipse(g, 90, 330, 300, 90, '#eec27f'); ellipse(g, 540, 316, 300, 100, '#e5b96f');
  ellipse(g, 300, 420, 380, 110, '#f2cd8d');
  palm(g, 96, 392, 1.05, 7, alt.has(0) ? 1 : -1);                    // difference: a palm frond is gone
  palm(g, 470, 386, 0.92); palm(g, 528, 410, 0.72);
  // tent with a striped flap
  tri(g, 150, 396, 228, 292, 306, 396, '#c98a5e');
  tri(g, 196, 396, 228, 330, 262, 396, alt.has(5) ? '#2a9d8f' : '#8a4b6e'); // difference: tent flap colour
  line(g, 150, 396, 228, 292, '#8a5a34', 4); line(g, 306, 396, 228, 292, '#8a5a34', 4);
  line(g, 228, 292, 228, 248, '#4a3a2c', 3);
  if (!alt.has(7)) tri(g, 228, 248, 258, 256, 228, 264, '#ff6b5e');  // difference: tent flag gone
  // camel with a patterned blanket
  const cx = 392, cy = 384;
  line(g, cx - 34, cy + 8, cx - 38, cy + 52, '#b98a5e', 9); line(g, cx - 12, cy + 10, cx - 10, cy + 52, '#b98a5e', 9);
  line(g, cx + 30, cy + 10, cx + 34, cy + 52, '#a87c50', 9); line(g, cx + 48, cy + 8, cx + 52, cy + 52, '#a87c50', 9);
  ellipse(g, cx, cy - 16, 58, 30, '#c99a68');
  ellipse(g, cx - 6, cy - 44, 30, 20, '#c99a68');
  g.strokeStyle = '#c99a68'; g.lineWidth = 17; g.lineCap = 'round'; g.beginPath();
  g.moveTo(cx + 48, cy - 28); g.quadraticCurveTo(cx + 74, cy - 58, cx + 72, cy - 88); g.stroke();
  ellipse(g, cx + 82, cy - 92, 17, 11, '#c99a68');
  circle(g, cx + 86, cy - 96, 2.6, '#3a2c22');
  line(g, cx - 56, cy - 26, cx - 68, cy + 14, '#a87c50', 6);
  rect(g, cx - 34, cy - 52, 56, 34, alt.has(2) ? '#38618c' : '#c75146'); // difference: blanket colour
  for (let i = 0; i < 4; i++) tri(g, cx - 30 + i * 15, cy - 26, cx - 23 + i * 15, cy - 40, cx - 16 + i * 15, cy - 26,
    alt.has(2) ? '#ffd97a' : '#fff3d6');
  if (!alt.has(9)) circle(g, cx + 62, cy - 58, 6, '#ffd97a');        // difference: camel bell gone
  // oasis pool with lilies
  ellipse(g, 290, 462, 190, 34, '#3fa7c4'); ellipse(g, 290, 456, 170, 26, '#57bcd8');
  for (let i = 0; i < 5; i++) line(g, 150 + i * 62, 458 + (i % 2) * 10, 196 + i * 62, 458 + (i % 2) * 10, 'rgba(255,255,255,0.65)', 3);
  if (!alt.has(6)) { ellipse(g, 222, 452, 17, 7, '#2e8b57'); circle(g, 222, 446, 6, '#ff9ecb'); } // difference: lily gone
  ellipse(g, 368, 466, 15, 6, '#2e8b57'); circle(g, 368, 460, 5, '#ffd97a');
  // cactus with a flower
  rect(g, 52, 386, 24, 78, '#2e8b57'); circle(g, 64, 386, 12, '#2e8b57');
  rect(g, 30, 410, 16, 34, '#2e8b57'); rect(g, 30, 410, 24, 14, '#2e8b57');
  rect(g, 82, 400, 16, 30, '#2e8b57'); rect(g, 74, 418, 24, 14, '#2e8b57');
  circle(g, 64, 372, 9, alt.has(3) ? '#ffd97a' : '#ff6b9e');          // difference: cactus flower colour
  jar(g, 330, 478, 0.95, alt.has(1) ? '#7b4b94' : '#c75146');         // difference: jar colour
  jar(g, 368, 484, 0.75, '#2a9d8f');
  ellipse(g, 130, 470, 26, 13, '#b8a58c'); ellipse(g, 168, 478, 18, 10, '#a89478');
  if (alt.has(4)) ellipse(g, 516, 468, 30, 16, '#b8a58c');           // difference: extra rock
  for (let i = 0; i < 7; i++) {
    const gx = 60 + i * 78;
    line(g, gx, 492, gx - 7, 472, alt.has(8) && i === 5 ? '#c75146' : '#7a9a4e', 3); // difference: grass tuft colour
    line(g, gx, 492, gx + 2, 468, '#7a9a4e', 3); line(g, gx, 492, gx + 9, 474, '#8fae5e', 3);
  }
  gull(g, 150, 150, 0.7, '#8a6a42');
}

function paintForestTreehouses(g, alt) {
  sky(g, '#1d4038', '#2b5a4a', '#3d7263');
  stars(g, 61, 40, 150, 'rgba(220,255,230,0.7)');
  circle(g, 540, 58, 24, '#f7ead0'); circle(g, 530, 52, 20, '#1d4038');
  for (const [x, y, r, c] of [[60, 70, 74, '#26594a'], [190, 44, 84, '#2b6452'], [340, 60, 78, '#26594a'],
    [480, 40, 80, '#2b6452'], [110, 150, 62, '#2f6e58'], [420, 140, 66, '#2f6e58']]) circle(g, x, y, r, c);
  if (alt.has(6)) {                                                  // difference: a canopy patch turns gold
    circle(g, 248, 104, 24, '#74904a'); circle(g, 278, 92, 20, '#81985a'); circle(g, 262, 118, 18, '#6b8a44');
  }
  rect(g, 66, 272, 26, 178, '#5b4230'); rect(g, 286, 252, 30, 198, '#63482f'); rect(g, 500, 274, 26, 176, '#5b4230');
  line(g, 79, 282, 44, 216, '#5b4230', 9); line(g, 301, 262, 262, 196, '#63482f', 9);
  line(g, 513, 284, 548, 220, '#5b4230', 9);
  // treehouses
  house(g, 28, 196, 104, 86, '#a9744f', '#6b4630', '#ffd97a', '#31506e', 2, 2, 71);
  house(g, 246, 168, 112, 94, '#b98a5e', '#7a4a30', '#ffd97a', '#31506e', 2, 2, 72);
  house(g, 452, 200, 108, 84, '#a9744f', '#5e6e3c', '#ffd97a', '#31506e', 2, 2, 73);
  rect(g, 254, 180, 19, 22, alt.has(8) ? '#ff6b5e' : '#2ec4b6');      // difference: curtain colour
  line(g, 263, 180, 263, 202, 'rgba(18,35,61,0.6)', 2);
  // bookshelf window on the middle house
  rect(g, 318, 182, 30, 34, '#3a2c22');
  ['#c75146', '#2a9d8f', '#ffd97a', '#7b4b94'].forEach((c, i) =>
    rect(g, 321 + i * 7, 188, 5, 22, alt.has(3) && i === 1 ? '#ff8c42' : c)); // difference: one book colour
  // rope bridge between left and middle houses
  g.strokeStyle = '#8a6a42'; g.lineWidth = 3;
  g.beginPath(); g.moveTo(132, 238); g.quadraticCurveTo(189, 268, 246, 232); g.stroke();
  g.beginPath(); g.moveTo(132, 262); g.quadraticCurveTo(189, 292, 246, 256); g.stroke();
  for (let i = 0; i < 7; i++) {
    const t = (i + 0.5) / 7, x = 132 + t * 114, y = 262 + Math.sin(t * Math.PI) * 18 - t * 6;
    rect(g, x - 7, y, 14, 6, alt.has(4) && i === 3 ? '#c75146' : '#a9744f'); // difference: one bridge plank colour
  }
  // owl on a branch
  line(g, 420, 300, 492, 286, '#5b4230', 8);
  if (!alt.has(0)) {
    ellipse(g, 458, 272, 15, 19, '#8a6a8c'); circle(g, 458, 252, 13, '#9c7ba0');
    circle(g, 452, 250, 5, '#fff6e3'); circle(g, 464, 250, 5, '#fff6e3');
    circle(g, 452, 250, 2.4, '#12233d'); circle(g, 464, 250, 2.4, '#12233d');
    tri(g, 455, 256, 461, 256, 458, 262, '#ffb347');
    tri(g, 448, 242, 450, 232, 455, 240, '#8a6a8c'); tri(g, 461, 240, 466, 232, 468, 242, '#8a6a8c');
  }
  lanternString(g, 90, 300, 520, 292, 6, ['#ffb347', '#ffd97a', '#ff9ecb'], -1, 22);
  // ladder and rope swing
  line(g, 96, 282, 96, 420, '#8a6a42', 4); line(g, 118, 282, 118, 420, '#8a6a42', 4);
  for (let y = 296; y < 416; y += 20) {
    if (alt.has(2) && y === 356) continue;                            // difference: a ladder rung is missing
    line(g, 96, y, 118, y, '#a9744f', 4);
  }
  line(g, 386, 262, 386, 356, '#8a6a42', 3);
  rect(g, 362, 356, 48, 9, alt.has(9) ? '#2a9d8f' : '#c75146');       // difference: swing seat colour
  // signpost: arrow flips direction
  rect(g, 196, 388, 8, 62, '#6b4630');
  if (alt.has(10)) { rect(g, 162, 392, 42, 15, '#a9744f'); tri(g, 162, 392, 146, 399, 162, 407, '#a9744f'); }
  else { rect(g, 196, 392, 42, 15, '#a9744f'); tri(g, 238, 392, 254, 399, 238, 407, '#a9744f'); }
  rect(g, 0, 448, 596, 52, '#24473c');
  ellipse(g, 300, 478, 280, 22, '#3fa7c4');
  for (let i = 0; i < 6; i++) line(g, 80 + i * 82, 474 + (i % 2) * 8, 128 + i * 82, 474 + (i % 2) * 8, 'rgba(255,255,255,0.6)', 3);
  // mushrooms
  const mushroom = (x, y, s, cap) => {
    rect(g, x - 5 * s, y - 18 * s, 10 * s, 18 * s, '#f4e3bb');
    g.fillStyle = cap; g.beginPath(); g.arc(x, y - 16 * s, 17 * s, Math.PI, 0); g.fill();
    circle(g, x - 7 * s, y - 24 * s, 3 * s, '#fff6e3'); circle(g, x + 6 * s, y - 20 * s, 2.4 * s, '#fff6e3');
  };
  mushroom(52, 452, 1.1, alt.has(1) ? '#7b4b94' : '#c75146');         // difference: mushroom cap colour
  mushroom(150, 458, 0.8, '#e4572e'); mushroom(540, 454, 0.95, '#c75146');
  if (alt.has(7)) mushroom(452, 450, 0.85, '#ff8c42');                // difference: extra mushroom
  roundTree(g, 566, 448, 0.62, '#2f6e58', '#ffd97a');
  for (let i = 0; i < 18; i++) {
    const x = 30 + ((i * 97) % 540), y = 320 + ((i * 53) % 110);
    circle(g, x, y, 2.6, 'rgba(255,240,160,0.95)'); circle(g, x, y, 6, 'rgba(255,240,160,0.22)');
  }
  rect(g, 70, 238, 20, 30, alt.has(5) ? '#38618c' : '#8a4b6e');       // difference: door colour
}

function firework(g, x, y, r, color) {
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    line(g, x + Math.cos(a) * r * 0.35, y + Math.sin(a) * r * 0.35,
      x + Math.cos(a) * r, y + Math.sin(a) * r, color, 3);
    circle(g, x + Math.cos(a) * r, y + Math.sin(a) * r, 3.4, color);
  }
  circle(g, x, y, 5, '#fff6e3');
}

function paintFestivalNight(g, alt) {
  sky(g, '#101d3d', '#233763', '#3d2f5e');
  stars(g, 91, 80, 190);
  circle(g, 64, 60, 24, '#f7ead0'); circle(g, 54, 54, 20, '#101d3d');
  firework(g, 168, 92, 46, '#ff6b9e');
  if (!alt.has(0)) firework(g, 330, 66, 38, '#2ec4b6');              // difference: a firework is gone
  firework(g, 452, 120, 34, '#ffd97a');
  // ferris wheel
  const fx = 452, fy = 262, fr = 104;
  line(g, fx, fy, fx - 58, 448, '#8fb0cc', 7); line(g, fx, fy, fx + 58, 448, '#8fb0cc', 7);
  ring(g, fx, fy, fr, '#cfe3f5', 5); ring(g, fx, fy, fr * 0.62, 'rgba(207,227,245,0.7)', 3);
  const cabinColors = ['#ff6b5e', '#ffb347', '#2ec4b6', '#ffd97a', '#ff9ecb', '#7b9e4b', '#ff8c69', '#6a8caf'];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.4;
    const x = fx + Math.cos(a) * fr, y = fy + Math.sin(a) * fr;
    line(g, fx, fy, x, y, 'rgba(207,227,245,0.75)', 3);
    const color = alt.has(1) && i === 5 ? '#ffffff' : cabinColors[i]; // difference: one cabin colour
    rect(g, x - 15, y - 4, 30, 24, color);
    tri(g, x - 17, y - 4, x, y - 18, x + 17, y - 4, '#27435f');
    rect(g, x - 8, y + 2, 16, 11, '#fff3b0');
  }
  circle(g, fx, fy, 15, alt.has(10) ? '#2ec4b6' : '#ffd97a');         // difference: wheel hub colour
  ring(g, fx, fy, 21, '#ffb347', 3);
  // town and stalls on the left
  house(g, 24, 268, 92, 96, '#3d4e73', '#8a4b6e', '#ffd97a', '#22345a', 2, 2, 101);
  house(g, 128, 252, 104, 112, '#46587e', '#38618c', '#ffd97a', '#22345a', 3, 2, 102);
  rect(g, 176, 266, 15, 18, alt.has(6) ? '#22345a' : '#ffd97a');      // difference: window goes dark
  rect(g, 0, 364, 400, 84, '#24365e'); rect(g, 0, 364, 400, 6, '#31497a');
  stall(g, 24, 352, alt.has(4) ? '#2a9d8f' : '#c75146', '#fff3d6',
    ['#ff8c42', '#ffd23f', '#ff6b9e', '#2ec4b6', '#ffb347', '#ffd97a']); // difference: awning colour
  lanternString(g, 10, 196, 330, 186, 7, ['#ffb347', '#ff6b9e', '#2ec4b6', '#ffd97a'], alt.has(3) ? 3 : -1, 24);
  // banner between two poles: pennant shape changes
  line(g, 250, 330, 250, 430, '#8a6a42', 5); line(g, 336, 330, 336, 430, '#8a6a42', 5);
  line(g, 250, 338, 336, 338, '#3a2c22', 2);
  for (let i = 0; i < 5; i++) {
    const x = 258 + i * 16;
    if (alt.has(11) && i === 2) rect(g, x, 338, 13, 20, '#ffd97a');   // difference: one pennant shape
    else tri(g, x, 338, x + 13, 338, x + 6.5, 360, ['#ff6b5e', '#ffb347', '#2ec4b6', '#ff9ecb', '#ffd97a'][i]);
  }
  water(g, 448, 52, '#1d3a5f', 'rgba(255,210,140,0.6)', 111);
  boat(g, 208, 476, 0.58, '#7a4a30', alt.has(2) ? '#ff9ecb' : '#fff3d6', '#ffd97a'); // difference: sail colour
  boat(g, 300, 478, 0.55, '#5e6e8c', '#eef6ff', alt.has(5) ? '#2ec4b6' : '#ff6b5e'); // difference: flag colour
  if (!alt.has(7)) ellipse(g, 452, 470, 40, 6, 'rgba(255,217,122,0.75)'); // difference: light reflection gone
  ellipse(g, 168, 486, 34, 5, 'rgba(255,107,158,0.55)');
  barrel(g, 150, 494, 0.75);
  if (alt.has(8)) barrel(g, 360, 444, 0.8, '#9c6a3d', '#c75146');     // difference: extra barrel
  if (!alt.has(9)) gull(g, 262, 128, 0.85, '#8fa8cc');                // difference: a bird silhouette is gone
  crate(g, 540, 452, 0.85);
}

export const SCENES = [
  {
    name: 'Harbor Dawn', sub: 'Scene 1 of 6 · gentle warm-up', time: 150, paint: paintHarborDawn,
    diffs: [
      diff(93, 211, 40, 'The lighthouse band changed colour'),
      diff(352, 362, 44, 'The middle sail turned coral'),
      diff(470, 92, 36, 'A gull vanished from the sky'),
      diff(298, 281, 34, 'A lit window went dark'),
      diff(512, 462, 38, 'An extra barrel appeared on the dock'),
      diff(490, 362, 36, 'The boat flag changed colour'),
      diff(283, 242, 38, 'One harbour lantern went out'),
    ],
  },
  {
    name: 'Night Market', sub: 'Scene 2 of 6 · lanterns and stalls', time: 165, paint: paintNightMarket,
    diffs: [
      diff(299, 310, 48, 'The middle awning changed colours'),
      diff(298, 126, 40, 'One lantern on the top string went out'),
      diff(58, 132, 40, 'The rooftop cat slipped away'),
      diff(118, 452, 38, 'The big jar turned red'),
      diff(489, 282, 40, 'The round sign became a diamond'),
      diff(520, 452, 38, 'An extra jar appeared'),
      diff(205, 207, 34, 'A curtain changed colour'),
      diff(392, 374, 36, 'A bunch of peppers is missing'),
    ],
  },
  {
    name: 'Alpine Village', sub: 'Scene 3 of 6 · snow and chalets', time: 180, paint: paintAlpineVillage,
    diffs: [
      diff(478, 394, 40, 'The snowman swapped his scarf'),
      diff(138, 454, 44, 'The sled changed colour'),
      diff(398, 220, 40, 'The chimney smoke stopped'),
      diff(44, 322, 42, 'A pine lost its snow cap'),
      diff(361, 309, 34, 'A chalet window went dark'),
      diff(288, 330, 38, 'The village flag changed colour'),
      diff(258, 452, 46, 'The lake crack turned blue'),
      diff(24, 414, 38, 'An extra pine sprouted'),
      diff(358, 266, 46, 'Snow slid off the chalet roof'),
    ],
  },
  {
    name: 'Desert Oasis', sub: 'Scene 4 of 6 · palms and a camel', time: 195, paint: paintDesertOasis,
    diffs: [
      diff(176, 268, 48, 'A palm frond is missing'),
      diff(330, 452, 38, 'The clay jar changed colour'),
      diff(386, 350, 46, 'The camel blanket changed colour'),
      diff(64, 372, 36, 'The cactus flower turned gold'),
      diff(516, 462, 40, 'An extra rock appeared'),
      diff(228, 368, 42, 'The tent flap changed colour'),
      diff(222, 450, 38, 'A water lily vanished'),
      diff(242, 258, 38, 'The tent flag is gone'),
      diff(450, 480, 36, 'A grass tuft turned red'),
      diff(454, 326, 36, 'The camel bell is gone'),
    ],
  },
  {
    name: 'Forest Treehouses', sub: 'Scene 5 of 6 · owls and rope bridges', time: 210, paint: paintForestTreehouses,
    diffs: [
      diff(458, 264, 42, 'The owl flew away'),
      diff(52, 428, 40, 'A mushroom cap turned purple'),
      diff(107, 356, 38, 'A ladder rung is missing'),
      diff(333, 198, 34, 'One book on the shelf changed colour'),
      diff(189, 282, 40, 'One bridge plank turned red'),
      diff(80, 252, 36, 'A treehouse door changed colour'),
      diff(262, 96, 44, 'A patch of canopy turned gold'),
      diff(452, 428, 38, 'An extra mushroom sprouted'),
      diff(263, 191, 34, 'A curtain changed colour'),
      diff(386, 360, 40, 'The swing seat changed colour'),
      diff(200, 400, 42, 'The signpost arrow flipped'),
    ],
  },
  {
    name: 'Festival Night', sub: 'Scene 6 of 6 · the grand finale', time: 225, paint: paintFestivalNight,
    diffs: [
      diff(330, 66, 44, 'A whole firework vanished'),
      diff(411, 172, 42, 'One ferris cabin turned white'),
      diff(224, 444, 42, 'A sail turned pink'),
      diff(170, 222, 40, 'One festival lantern went out'),
      diff(99, 334, 48, 'The stall awning changed colour'),
      diff(310, 432, 36, 'A boat flag changed colour'),
      diff(183, 275, 34, 'A window went dark'),
      diff(452, 468, 44, 'The wheel light reflection vanished'),
      diff(360, 426, 38, 'An extra barrel appeared'),
      diff(262, 128, 36, 'A bird silhouette vanished'),
      diff(452, 262, 40, 'The ferris hub changed colour'),
      diff(296, 348, 38, 'One pennant changed shape'),
    ],
  },
];

export const TOTAL_DIFFS = SCENES.reduce((sum, s) => sum + s.diffs.length, 0);
