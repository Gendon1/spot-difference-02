// Warm worlds: Desert Bazaar and Savanna Dusk.
'use strict';

function drawDesertBazaar(ctx, v, t) {
  A.sky(ctx, [[0, '#ffb35c'], [0.4, '#ffd98a'], [0.72, '#ffe9b0'], [1, '#fff3d6']]);
  A.sun(ctx, 700, 96, 40, '#fff3c9', 'rgba(255,220,150,.8)');
  A.cloud(ctx, 170, 70, 0.8, 'rgba(255,246,230,.95)');
  A.cloud(ctx, 470, 52, 0.65, 'rgba(255,246,230,.9)');
  // Distant dunes and the old town skyline.
  A.poly(ctx, [[0, 360], [180, 268], [420, 340], [620, 262], [800, 336], [800, 420], [0, 420]], '#e8a85c');
  A.poly(ctx, [[0, 420], [0, 356], [240, 316], [520, 372], [800, 330], [800, 440], [0, 440]], '#d98e42');
  // Mosque dome and minaret — Difference 1: the finial crescent flips.
  A.rrect(ctx, 596, 300, 130, 96, 6, '#fff1dc');
  ctx.beginPath(); ctx.arc(661, 302, 58, Math.PI, 0); ctx.closePath();
  ctx.fillStyle = '#12b5a5'; ctx.fill();
  A.line(ctx, 661, 244, 661, 214, '#8a5a00', 5);
  ctx.beginPath(); ctx.arc(661, 204, 13, Math.PI * (v === 0 ? 0.35 : 1.35), Math.PI * (v === 0 ? 1.65 : 2.65));
  ctx.strokeStyle = '#ffd23e'; ctx.lineWidth = 6; ctx.stroke();
  A.windowGrid(ctx, 618, 326, 3, 2, 34, 34, 18, 24, '#33406e', '#33406e', [0, 0, 0, 0, 0, 0]);
  A.rrect(ctx, 744, 196, 30, 200, 8, '#ffe3c2');
  A.poly(ctx, [[736, 200], [782, 200], [759, 152]], '#12b5a5');
  A.rrect(ctx, 738, 252, 42, 12, 5, '#c98d4e');
  A.rrect(ctx, 752, 282, 14, 26, 7, '#33406e');
  // Market ground.
  A.vgrad(ctx, 0, 396, PW, 204, [[0, '#f2c078'], [1, '#d98e42']]);
  const rnd = seededRandom(909);
  for (let i = 0; i < 46; i++) {
    A.ell(ctx, rnd() * PW, 440 + rnd() * 150, 14 + rnd() * 26, 4 + rnd() * 5, 'rgba(190,120,60,.35)');
  }
  // Palm trees — Difference 2: date clusters hang only on the left palm's twin.
  drawPalm(ctx, 70, 470, 1.15, v === 0);
  drawPalm(ctx, 742, 486, 0.95, true);
  // Big striped tent — Difference 3: stripe colour.
  drawTent(ctx, 212, 500, 1.18, A.pick(v, '#e83e5c', '#7a3fd1'), '#fff6e8');
  drawTent(ctx, 520, 470, 0.82, '#12b5a5', '#fff6e8');
  // Market stalls with awnings and goods.
  drawStall(ctx, 368, 528, '#ff8a3c', ['#e83e3e', '#ffd23e', '#2ecc8f', '#ff5c7a']);
  drawStall(ctx, 636, 540, '#c65df0', ['#4aa8ff', '#ffd23e', '#ff8a3c', '#2ecc8f']);
  // Difference 4: the spice stall sign changes its word.
  A.rrect(ctx, 322, 438, 92, 30, 6, '#5b3a29');
  A.text(ctx, A.pick(v, 'SPICE', 'SILK'), 368, 454, 19, '#ffe29a');
  // Carpets for sale — Difference 5: the hanging carpet pattern colour.
  drawCarpet(ctx, 108, 548, A.pick(v, '#c92a42', '#2753c9'));
  drawCarpet(ctx, 452, 562, '#7a3fd1');
  // Clay pots — Difference 6: one extra pot on the right.
  drawPot(ctx, 282, 566, '#c94f30'); drawPot(ctx, 316, 572, '#2e7db8'); drawPot(ctx, 348, 564, '#e8a13c');
  if (v === 1) drawPot(ctx, 382, 574, '#2e9e63');
  // Camel — Difference 7: saddle blanket colour.
  drawCamel(ctx, 560, 452, A.pick(v, '#e83e5c', '#ffd23e'));
  // Lantern string — Difference 8: the middle lantern changes colour.
  ctx.beginPath(); ctx.moveTo(120, 356);
  ctx.quadraticCurveTo(400, 428, 690, 348);
  ctx.strokeStyle = 'rgba(90,55,25,.8)'; ctx.lineWidth = 3; ctx.stroke();
  const lanternColors = ['#ff5c7a', '#ffd23e', '#2ecc8f', '#4aa8ff', '#ff9a5c', '#c65df0', '#ff5c7a'];
  lanternColors.forEach((c, i) => {
    const u = (i + 0.5) / lanternColors.length;
    const x = (1 - u) * (1 - u) * 120 + 2 * (1 - u) * u * 400 + u * u * 690;
    const y = (1 - u) * (1 - u) * 356 + 2 * (1 - u) * u * 428 + u * u * 348;
    const color = i === 3 ? A.pick(v, '#4aa8ff', '#ffd23e') : c;
    drawLantern(ctx, x, y + 16, color);
  });
  // Shoppers — Difference 9: one shopper's robe colour.
  A.person(ctx, 430, 584, 1.02, A.pick(v, '#12b5a5', '#e8641e'), '#5b3a29', '#a86a42', '#ffffff');
  A.person(ctx, 492, 590, 0.94, '#c92a42', '#2e3448', '#f2b183', '#ffd23e');
  A.person(ctx, 168, 592, 0.98, '#3a6ea8', '#fff1dc', '#a86a42', '#ffffff');
  // Difference 10: a cat naps on the carpet stack only on the right.
  A.rrect(ctx, 660, 552, 84, 16, 6, '#c92a42');
  A.rrect(ctx, 668, 538, 68, 15, 6, '#2753c9');
  if (v === 1) drawCat(ctx, 702, 534, '#3a3448');
  A.bird(ctx, 330, 128, 0.9, '#7a4a26', t * 3);
  A.bird(ctx, 384, 106, 0.75, '#7a4a26', t * 3 + 1.5);
}

function drawPalm(ctx, x, y, s, dates) {
  ctx.beginPath(); ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x + 14 * s, y - 90 * s, x + 34 * s, y - 150 * s);
  ctx.strokeStyle = '#8a5a34'; ctx.lineWidth = 15 * s; ctx.lineCap = 'round'; ctx.stroke();
  for (let i = 0; i < 5; i++) A.line(ctx, x + 4 * s + i * 6 * s, y - (30 + i * 28) * s, x + 16 * s + i * 6 * s, y - (34 + i * 28) * s, '#6e4525', 4);
  const tx = x + 34 * s, ty = y - 150 * s;
  for (let i = 0; i < 7; i++) {
    const ang = Math.PI * (0.08 + i * 0.145);
    ctx.beginPath(); ctx.moveTo(tx, ty);
    ctx.quadraticCurveTo(tx + Math.cos(ang) * 62 * s, ty - Math.sin(ang) * 62 * s - 18 * s,
      tx + Math.cos(ang) * 104 * s, ty - Math.sin(ang) * 52 * s + 26 * s);
    ctx.strokeStyle = i % 2 ? '#2e9e63' : '#37b96e'; ctx.lineWidth = 9 * s; ctx.lineCap = 'round'; ctx.stroke();
  }
  if (dates) {
    for (const [dx, dy] of [[-12, 16], [0, 24], [12, 16], [-6, 32], [7, 32]]) {
      A.circ(ctx, tx + dx * s, ty + dy * s, 7 * s, '#e8641e');
    }
  }
}

function drawTent(ctx, x, baseY, s, stripe, cloth) {
  A.poly(ctx, [[x - 92 * s, baseY], [x + 92 * s, baseY], [x, baseY - 128 * s]], cloth);
  for (let i = -3; i <= 3; i++) {
    if (i % 2 === 0) continue;
    A.poly(ctx, [[x + i * 24 * s - 11 * s, baseY], [x + i * 24 * s + 11 * s, baseY],
      [x + i * 7 * s, baseY - 128 * s]], stripe);
  }
  A.poly(ctx, [[x - 26 * s, baseY], [x + 26 * s, baseY], [x, baseY - 74 * s]], '#4a2c1a');
  A.line(ctx, x, baseY - 128 * s, x, baseY - 152 * s, '#5b3a29', 4);
  A.tri(ctx, x, baseY - 152 * s, x, baseY - 134 * s, x + 30 * s, baseY - 143 * s, stripe);
  A.line(ctx, x - 92 * s, baseY, x - 118 * s, baseY + 4, 'rgba(90,55,25,.7)', 3);
  A.line(ctx, x + 92 * s, baseY, x + 118 * s, baseY + 4, 'rgba(90,55,25,.7)', 3);
}

function drawStall(ctx, x, baseY, awning, goods) {
  A.rrect(ctx, x - 66, baseY - 52, 132, 52, 6, '#8a5a34');
  A.rect(ctx, x - 66, baseY - 52, 132, 10, '#a87344');
  for (let i = 0; i < 4; i++) {
    const gx = x - 46 + i * 30;
    A.poly(ctx, [[gx - 14, baseY - 52], [gx + 14, baseY - 52], [gx, baseY - 80]], goods[i]);
    A.circ(ctx, gx - 7, baseY - 56, 6, goods[(i + 1) % 4]);
    A.circ(ctx, gx + 7, baseY - 56, 6, goods[(i + 2) % 4]);
  }
  A.line(ctx, x - 62, baseY - 52, x - 62, baseY - 118, '#5b3a29', 6);
  A.line(ctx, x + 62, baseY - 52, x + 62, baseY - 118, '#5b3a29', 6);
  for (let i = 0; i < 6; i++) {
    A.poly(ctx, [[x - 78 + i * 26, baseY - 112], [x - 52 + i * 26, baseY - 112],
      [x - 58 + i * 26, baseY - 140], [x - 72 + i * 26, baseY - 140]], i % 2 ? '#fff6e8' : awning);
  }
  for (let i = 0; i < 6; i++) A.circ(ctx, x - 65 + i * 26, baseY - 110, 8, i % 2 ? '#fff6e8' : awning);
}

function drawCarpet(ctx, x, y, main) {
  A.line(ctx, x - 44, y - 74, x + 44, y - 74, '#5b3a29', 6);
  A.rrect(ctx, x - 40, y - 72, 80, 76, 4, main);
  A.rrect(ctx, x - 31, y - 63, 62, 58, 3, '#ffd98a');
  A.rrect(ctx, x - 22, y - 54, 44, 40, 3, main);
  A.poly(ctx, [[x, y - 50], [x + 15, y - 34], [x, y - 18], [x - 15, y - 34]], '#ffd23e');
  for (let i = 0; i < 7; i++) A.line(ctx, x - 36 + i * 12, y + 4, x - 36 + i * 12, y + 14, '#ffd98a', 3);
}

function drawPot(ctx, x, y, color) {
  ctx.beginPath();
  ctx.moveTo(x - 10, y - 44);
  ctx.bezierCurveTo(x - 26, y - 30, x - 24, y - 6, x - 12, y);
  ctx.lineTo(x + 12, y);
  ctx.bezierCurveTo(x + 24, y - 6, x + 26, y - 30, x + 10, y - 44);
  ctx.closePath(); ctx.fillStyle = color; ctx.fill();
  A.ell(ctx, x, y - 44, 13, 5, '#5b3a29');
  A.ell(ctx, x - 8, y - 26, 6, 12, 'rgba(255,255,255,.4)', 0.3);
  A.line(ctx, x - 20, y - 18, x + 20, y - 18, 'rgba(255,243,214,.8)', 4);
}

function drawCamel(ctx, x, y, blanket) {
  for (const dx of [-42, -24, 30, 46]) {
    A.line(ctx, x + dx, y - 34, x + dx - 2, y + 34, '#c98d4e', 11);
    A.ell(ctx, x + dx - 2, y + 38, 10, 5, '#a87344');
  }
  A.ell(ctx, x, y - 52, 66, 34, '#d99a5b');
  A.ell(ctx, x - 18, y - 84, 26, 22, '#d99a5b');
  A.ell(ctx, x + 22, y - 82, 24, 20, '#d99a5b');
  A.rrect(ctx, x - 30, y - 96, 62, 34, 8, blanket);
  A.rrect(ctx, x - 30, y - 96, 62, 10, 5, '#ffd23e');
  for (let i = 0; i < 5; i++) A.tri(ctx, x - 26 + i * 13, y - 62, x - 16 + i * 13, y - 62, x - 21 + i * 13, y - 48, blanket);
  ctx.beginPath(); ctx.moveTo(x + 56, y - 66);
  ctx.quadraticCurveTo(x + 88, y - 104, x + 92, y - 138);
  ctx.strokeStyle = '#d99a5b'; ctx.lineWidth = 21; ctx.lineCap = 'round'; ctx.stroke();
  A.ell(ctx, x + 104, y - 142, 24, 13, '#d99a5b', -0.25);
  A.circ(ctx, x + 96, y - 150, 3.6, '#2e2015');
  A.ell(ctx, x + 84, y - 156, 8, 5, '#c98d4e', -0.6);
  A.arc(ctx, x + 112, y - 136, 8, 0.2, Math.PI - 0.8, '#8a5a34', 3);
  ctx.beginPath(); ctx.moveTo(x - 64, y - 66);
  ctx.quadraticCurveTo(x - 80, y - 34, x - 72, y - 6);
  ctx.strokeStyle = '#c98d4e'; ctx.lineWidth = 8; ctx.stroke();
  A.circ(ctx, x - 72, y - 2, 7, '#8a5a34');
}

function drawLantern(ctx, x, y, color) {
  A.line(ctx, x, y - 18, x, y - 8, 'rgba(90,55,25,.8)', 2.6);
  A.glow(ctx, x, y + 8, 30, 'rgba(255,220,150,.55)');
  A.rrect(ctx, x - 11, y - 8, 22, 32, 9, color);
  A.rect(ctx, x - 8, y - 12, 16, 6, '#8a5a00');
  A.rect(ctx, x - 8, y + 22, 16, 6, '#8a5a00');
  A.ell(ctx, x, y + 8, 6, 11, 'rgba(255,255,255,.65)');
}

function drawCat(ctx, x, y, color) {
  A.ell(ctx, x, y, 30, 13, color);
  A.circ(ctx, x + 26, y - 8, 13, color);
  A.tri(ctx, x + 16, y - 18, x + 22, y - 30, x + 26, y - 17, color);
  A.tri(ctx, x + 28, y - 19, x + 36, y - 29, x + 38, y - 15, color);
  ctx.beginPath(); ctx.moveTo(x - 28, y + 2);
  ctx.quadraticCurveTo(x - 48, y - 4, x - 44, y - 20);
  ctx.strokeStyle = color; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.stroke();
  A.arc(ctx, x + 22, y - 8, 4, 0.2, Math.PI - 0.2, '#ffd9e8', 2.2);
  A.arc(ctx, x + 33, y - 8, 4, 0.2, Math.PI - 0.2, '#ffd9e8', 2.2);
}

registerScene({
  id: 'bazaar', name: 'Desert Bazaar', sub: 'Spices, silk and a camel',
  diffs: [
    { x: 661 / 800, y: 204 / 600, r: 0.05, label: 'Crescent finial' },
    { x: 104 / 800, y: 316 / 600, r: 0.055, label: 'Date clusters' },
    { x: 212 / 800, y: 428 / 600, r: 0.065, label: 'Tent stripes' },
    { x: 368 / 800, y: 454 / 600, r: 0.055, label: 'Stall sign' },
    { x: 108 / 800, y: 514 / 600, r: 0.06, label: 'Carpet colour' },
    { x: 382 / 800, y: 548 / 600, r: 0.05, label: 'Extra clay pot' },
    { x: 561 / 800, y: 372 / 600, r: 0.06, label: 'Camel blanket' },
    { x: 405 / 800, y: 408 / 600, r: 0.05, label: 'Middle lantern' },
    { x: 430 / 800, y: 542 / 600, r: 0.055, label: 'Shopper robe' },
    { x: 702 / 800, y: 530 / 600, r: 0.055, label: 'Napping cat' },
  ],
  draw: drawDesertBazaar,
});

function drawSavannaDusk(ctx, v, t) {
  A.sky(ctx, [[0, '#5b3a8e'], [0.36, '#c94f7a'], [0.62, '#ff8a5c'], [0.8, '#ffb35c'], [1, '#ffd98a']]);
  // Difference 1: the great sun is gold left, blood-orange right.
  A.sun(ctx, 400, 330, 92, A.pick(v, '#ffd23e', '#ff6a3c'), 'rgba(255,170,90,.8)');
  A.cloud(ctx, 140, 110, 1, 'rgba(255,190,200,.75)');
  A.cloud(ctx, 640, 84, 0.85, 'rgba(255,205,190,.72)');
  A.cloud(ctx, 400, 150, 0.7, 'rgba(255,220,200,.6)');
  // Difference 2: one more bird in the evening flock on the right.
  const flock = [[210, 170], [258, 150], [306, 176], [540, 140], [588, 164]];
  flock.forEach(([x, y], i) => A.bird(ctx, x, y, 0.85, '#3a2a55', t * 3 + i));
  if (v === 1) A.bird(ctx, 492, 182, 0.95, '#3a2a55', t * 3 + 0.5);
  // Far hills and grassland.
  A.poly(ctx, [[0, 420], [0, 366], [220, 336], [470, 382], [800, 344], [800, 440], [0, 440]], '#8e5a6e');
  A.vgrad(ctx, 0, 414, PW, 186, [[0, '#e8a13c'], [0.55, '#c97a2e'], [1, '#9a5a26']]);
  A.grassTufts(ctx, 3131, 90, 452, 140, ['#b5762e', '#d98e42', '#8a5a26']);
  // Acacia trees — Difference 3: one canopy turns russet on the right.
  drawAcacia(ctx, 128, 492, 1.15, '#5e7a2e', '#7a9e3a');
  drawAcacia(ctx, 688, 478, 1, A.pick(v, '#5e7a2e', '#b5762e'), A.pick(v, '#7a9e3a', '#d98e42'));
  drawAcacia(ctx, 330, 448, 0.66, '#6e8a34', '#8aab42');
  // Watering hole with hippo eyes — Difference 4: hippo surfaces only on the left.
  A.ell(ctx, 470, 556, 196, 40, '#e8645c');
  A.ell(ctx, 470, 550, 178, 33, '#ff9a7a');
  for (let i = 0; i < 7; i++) {
    A.line(ctx, 340 + i * 42, 542 + (i % 3) * 10, 372 + i * 42, 542 + (i % 3) * 10, 'rgba(255,240,210,.8)', 3);
  }
  if (v === 0) {
    A.ell(ctx, 528, 544, 30, 13, '#8a7a9e');
    A.circ(ctx, 514, 534, 7, '#8a7a9e'); A.circ(ctx, 542, 534, 7, '#8a7a9e');
    A.circ(ctx, 514, 533, 3, '#2e2015'); A.circ(ctx, 542, 533, 3, '#2e2015');
    A.ell(ctx, 528, 550, 12, 6, '#a894ba');
    A.circ(ctx, 522, 549, 2.6, '#5b4a6e'); A.circ(ctx, 534, 549, 2.6, '#5b4a6e');
  }
  // Giraffe — Difference 5: a big spot on its flank changes colour.
  drawGiraffe(ctx, 238, 500, v);
  // Elephants — Difference 6: the calf wears a flower only on the right.
  drawElephant(ctx, 612, 506, 1.05, false);
  drawElephant(ctx, 716, 532, 0.62, v === 1);
  // Zebra — Difference 7: stripe count on its barrel.
  drawZebra(ctx, 96, 556, v);
  // Safari jeep — Difference 8: its flag colour.
  drawJeep(ctx, 392, 540, A.pick(v, '#2ecc8f', '#ff5c7a'));
  // Lion resting — Difference 9: mane colour.
  drawLion(ctx, 712, 584, A.pick(v, '#b5762e', '#8a4a1e'));
  // Difference 10: a termite mound sprouts flowers only on the right.
  A.poly(ctx, [[36, 600], [58, 522], [84, 500], [104, 540], [118, 600]], '#a86a42');
  A.poly(ctx, [[58, 600], [76, 540], [96, 560], [104, 600]], '#8a5a34');
  if (v === 1) {
    for (const [x, y, c] of [[70, 532, '#ff5c7a'], [88, 518, '#ffd23e'], [56, 552, '#ff8ac2']]) {
      for (let p = 0; p < 5; p++) {
        const ang = p / 5 * Math.PI * 2;
        A.circ(ctx, x + Math.cos(ang) * 6, y + Math.sin(ang) * 6, 5, c);
      }
      A.circ(ctx, x, y, 4, '#fff3d6');
    }
  }
  A.flowers(ctx, 6060, 18, 520, 70, ['#ffd23e', '#ff8ac2', '#ffffff']);
}

function drawAcacia(ctx, x, y, s, dark, light) {
  ctx.beginPath(); ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x - 8 * s, y - 70 * s, x - 30 * s, y - 104 * s);
  ctx.strokeStyle = '#5b3a29'; ctx.lineWidth = 13 * s; ctx.lineCap = 'round'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, y - 40 * s);
  ctx.quadraticCurveTo(x + 26 * s, y - 80 * s, x + 52 * s, y - 102 * s);
  ctx.strokeStyle = '#5b3a29'; ctx.lineWidth = 10 * s; ctx.stroke();
  A.ell(ctx, x + 8 * s, y - 118 * s, 96 * s, 26 * s, dark);
  A.ell(ctx, x - 26 * s, y - 132 * s, 62 * s, 20 * s, light);
  A.ell(ctx, x + 52 * s, y - 128 * s, 54 * s, 18 * s, light);
  A.ell(ctx, x + 10 * s, y - 142 * s, 44 * s, 15 * s, dark);
}

function drawGiraffe(ctx, x, y, v) {
  for (const dx of [-34, -16, 26, 42]) {
    A.line(ctx, x + dx, y - 52, x + dx, y + 34, '#e8b45c', 13);
    A.rect(ctx, x + dx - 8, y + 30, 16, 9, '#8a5a34');
  }
  A.ell(ctx, x, y - 72, 62, 36, '#f2c078');
  ctx.beginPath(); ctx.moveTo(x + 48, y - 88);
  ctx.quadraticCurveTo(x + 84, y - 150, x + 92, y - 196);
  ctx.strokeStyle = '#f2c078'; ctx.lineWidth = 27; ctx.lineCap = 'round'; ctx.stroke();
  A.ell(ctx, x + 106, y - 202, 25, 14, '#f2c078', -0.3);
  A.circ(ctx, x + 98, y - 210, 3.8, '#2e2015');
  A.ell(ctx, x + 124, y - 196, 8, 6, '#d99a5b');
  for (const dx of [-8, 8]) {
    A.line(ctx, x + 92 + dx, y - 214, x + 90 + dx, y - 234, '#b5763f', 6);
    A.circ(ctx, x + 90 + dx, y - 237, 6, '#8a5a34');
  }
  A.ell(ctx, x + 78, y - 208, 11, 6, '#e8b45c', -0.7);
  const spots = [[-40, -84, 13], [-8, -96, 15], [26, -82, 12], [-24, -56, 11], [14, -52, 10], [66, -140, 10], [80, -172, 9]];
  spots.forEach(([dx, dy, r], i) => {
    const color = i === 1 ? A.pick(v, '#b5763f', '#7a3fd1') : '#b5763f';
    A.circ(ctx, x + dx, y + dy, r, color);
  });
  ctx.beginPath(); ctx.moveTo(x - 60, y - 84);
  ctx.quadraticCurveTo(x - 76, y - 44, x - 68, y - 12);
  ctx.strokeStyle = '#e8b45c'; ctx.lineWidth = 8; ctx.stroke();
  A.ell(ctx, x - 68, y - 6, 8, 13, '#8a5a34');
}

function drawElephant(ctx, x, y, s, flower) {
  for (const dx of [-38, -14, 30, 50]) {
    A.rrect(ctx, x + (dx - 11) * s, y - 40 * s, 22 * s, 52 * s, 8 * s, '#9aa5ba');
    A.ell(ctx, x + dx * s, y + 14 * s, 13 * s, 6 * s, '#7a869c');
  }
  A.ell(ctx, x, y - 66 * s, 68 * s, 44 * s, '#aab6c9');
  A.circ(ctx, x + 66 * s, y - 84 * s, 34 * s, '#aab6c9');
  A.ell(ctx, x + 48 * s, y - 82 * s, 24 * s, 30 * s, '#8a97ad', 0.25);
  A.ell(ctx, x + 48 * s, y - 82 * s, 15 * s, 21 * s, '#c9b8cc', 0.25);
  ctx.beginPath(); ctx.moveTo(x + 92 * s, y - 74 * s);
  ctx.bezierCurveTo(x + 116 * s, y - 50 * s, x + 110 * s, y - 16 * s, x + 96 * s, y + 2 * s);
  ctx.strokeStyle = '#aab6c9'; ctx.lineWidth = 17 * s; ctx.lineCap = 'round'; ctx.stroke();
  A.tri(ctx, x + 84 * s, y - 52 * s, x + 112 * s, y - 44 * s, x + 86 * s, y - 36 * s, '#fff6e8');
  A.circ(ctx, x + 74 * s, y - 94 * s, 4.4 * s, '#2e2015');
  ctx.beginPath(); ctx.moveTo(x - 66 * s, y - 84 * s);
  ctx.quadraticCurveTo(x - 82 * s, y - 48 * s, x - 76 * s, y - 22 * s);
  ctx.strokeStyle = '#9aa5ba'; ctx.lineWidth = 7 * s; ctx.stroke();
  if (flower) {
    const fx = x + 58 * s, fy = y - 116 * s;
    for (let p = 0; p < 6; p++) {
      const ang = p / 6 * Math.PI * 2;
      A.circ(ctx, fx + Math.cos(ang) * 8 * s, fy + Math.sin(ang) * 8 * s, 6.4 * s, '#ff5c7a');
    }
    A.circ(ctx, fx, fy, 5 * s, '#ffd23e');
  }
}

function drawZebra(ctx, x, y, v) {
  for (const dx of [-30, -14, 24, 38]) {
    A.line(ctx, x + dx, y - 30, x + dx, y + 26, '#f4f0e8', 11);
    A.line(ctx, x + dx, y - 8, x + dx, y + 2, '#2e2a3a', 11);
    A.rect(ctx, x + dx - 7, y + 24, 14, 8, '#2e2a3a');
  }
  A.ell(ctx, x, y - 48, 56, 30, '#f4f0e8');
  const stripes = v === 0 ? [-38, -20, -2, 16, 34] : [-38, -11, 16, 38];
  for (const dx of stripes) {
    ctx.beginPath(); ctx.moveTo(x + dx, y - 76);
    ctx.quadraticCurveTo(x + dx + 8, y - 48, x + dx, y - 22);
    ctx.strokeStyle = '#2e2a3a'; ctx.lineWidth = 9; ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(x + 46, y - 62);
  ctx.quadraticCurveTo(x + 70, y - 92, x + 78, y - 112);
  ctx.strokeStyle = '#f4f0e8'; ctx.lineWidth = 23; ctx.lineCap = 'round'; ctx.stroke();
  for (let i = 0; i < 3; i++) {
    A.line(ctx, x + 56 + i * 9, y - 84 - i * 12, x + 70 + i * 9, y - 76 - i * 12, '#2e2a3a', 6);
  }
  A.ell(ctx, x + 92, y - 116, 22, 12, '#f4f0e8', -0.35);
  A.ell(ctx, x + 108, y - 108, 9, 7, '#4a4258');
  A.circ(ctx, x + 84, y - 122, 3.6, '#2e2015');
  A.tri(ctx, x + 68, y - 124, x + 76, y - 142, x + 82, y - 122, '#f4f0e8');
  for (let i = 0; i < 6; i++) {
    A.tri(ctx, x + 40 + i * 8, y - 84 - i * 7, x + 52 + i * 8, y - 92 - i * 7, x + 46 + i * 8, y - 72 - i * 7, '#2e2a3a');
  }
  ctx.beginPath(); ctx.moveTo(x - 54, y - 60);
  ctx.quadraticCurveTo(x - 68, y - 32, x - 62, y - 8);
  ctx.strokeStyle = '#f4f0e8'; ctx.lineWidth = 7; ctx.stroke();
  A.ell(ctx, x - 62, y - 2, 7, 12, '#2e2a3a');
}

function drawJeep(ctx, x, y, flag) {
  A.rrect(ctx, x - 78, y - 44, 156, 42, 10, '#5e7a2e');
  A.rrect(ctx, x - 78, y - 44, 156, 13, 6, '#7a9e3a');
  A.rrect(ctx, x - 52, y - 86, 88, 46, 8, '#4a6626');
  A.rrect(ctx, x - 44, y - 78, 34, 30, 4, '#cfeeff');
  A.rrect(ctx, x - 4, y - 78, 32, 30, 4, '#cfeeff');
  A.person(ctx, x - 26, y - 40, 0.62, '#ff8a3c', '#2e3448', '#a86a42', '#ffd23e');
  A.rrect(ctx, x + 44, y - 66, 38, 26, 6, '#5e7a2e');
  A.circ(ctx, x + 76, y - 30, 9, '#ffe29a');
  A.rrect(ctx, x - 84, y - 30, 12, 16, 4, '#2e3448');
  for (const dx of [-48, 50]) {
    A.circ(ctx, x + dx, y - 2, 23, '#2e2a3a');
    A.circ(ctx, x + dx, y - 2, 11, '#c9d2e0');
    A.circ(ctx, x + dx, y - 2, 4.6, '#5b4a3a');
  }
  A.line(ctx, x - 70, y - 44, x - 70, y - 104, '#5b3a29', 5);
  A.tri(ctx, x - 70, y - 104, x - 70, y - 84, x - 36, y - 94, flag);
  A.rrect(ctx, x - 96, y - 62, 20, 30, 5, '#8a5a34');
}

function drawLion(ctx, x, y, mane) {
  A.ell(ctx, x, y - 16, 56, 24, '#e8b45c');
  A.ell(ctx, x + 44, y - 8, 26, 11, '#e8b45c');
  A.ell(ctx, x - 40, y - 6, 24, 10, '#d99a5b');
  ctx.beginPath(); ctx.moveTo(x - 54, y - 22);
  ctx.quadraticCurveTo(x - 84, y - 30, x - 88, y - 52);
  ctx.strokeStyle = '#e8b45c'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.stroke();
  A.circ(ctx, x - 88, y - 56, 9, mane);
  for (let i = 0; i < 12; i++) {
    const ang = i / 12 * Math.PI * 2;
    A.circ(ctx, x + 52 + Math.cos(ang) * 27, y - 44 + Math.sin(ang) * 27, 15, mane);
  }
  A.circ(ctx, x + 52, y - 44, 27, '#f2c078');
  A.circ(ctx, x + 43, y - 50, 3.6, '#2e2015');
  A.circ(ctx, x + 61, y - 50, 3.6, '#2e2015');
  A.ell(ctx, x + 52, y - 36, 9, 6, '#c94f30');
  A.arc(ctx, x + 52, y - 34, 10, 0.3, Math.PI - 0.3, '#8a4a1e', 3);
  A.ell(ctx, x + 34, y - 68, 9, 7, '#e8b45c', -0.5);
  A.ell(ctx, x + 70, y - 68, 9, 7, '#e8b45c', 0.5);
}

registerScene({
  id: 'savanna', name: 'Savanna Dusk', sub: 'Giraffe, elephants and jeep',
  diffs: [
    { x: 400 / 800, y: 330 / 600, r: 0.09, label: 'Setting sun' },
    { x: 492 / 800, y: 182 / 600, r: 0.05, label: 'Extra bird' },
    { x: 696 / 800, y: 360 / 600, r: 0.075, label: 'Acacia canopy' },
    { x: 528 / 800, y: 540 / 600, r: 0.055, label: 'Hippo eyes' },
    { x: 230 / 800, y: 404 / 600, r: 0.055, label: 'Giraffe spot' },
    { x: 752 / 800, y: 460 / 600, r: 0.05, label: 'Calf flower' },
    { x: 96 / 800, y: 508 / 600, r: 0.06, label: 'Zebra stripes' },
    { x: 339 / 800, y: 446 / 600, r: 0.05, label: 'Jeep flag' },
    { x: 764 / 800, y: 540 / 600, r: 0.055, label: 'Lion mane' },
    { x: 76 / 800, y: 534 / 600, r: 0.055, label: 'Mound flowers' },
  ],
  draw: drawSavannaDusk,
});
