// City and sky worlds: Neon Alley and Orbital Garden.
'use strict';

function drawNeonAlley(ctx, v, t) {
  A.sky(ctx, [[0, '#141038'], [0.5, '#2a1a5e'], [0.8, '#3d2468'], [1, '#241448']]);
  // Difference 1: the moon is full left, crescent right.
  A.glow(ctx, 716, 84, 74, 'rgba(220,230,255,.5)');
  A.circ(ctx, 716, 84, 34, '#f4f0ff');
  A.circ(ctx, 704, 74, 7, '#d8d2ee'); A.circ(ctx, 728, 96, 5, '#d8d2ee');
  if (v === 1) A.circ(ctx, 734, 76, 30, '#1d1450');
  const rnd = seededRandom(60606);
  for (let i = 0; i < 80; i++) {
    const x = rnd() * PW, y = rnd() * 300;
    A.circ(ctx, x, y, 1.4 + rnd() * 1.8, 'rgba(255,255,255,' + (0.4 + 0.5 * Math.abs(Math.sin(t * 2 + i))).toFixed(2) + ')');
  }
  // Back skyline.
  const towers = [[0, 150, 92], [96, 104, 76], [560, 122, 84], [648, 168, 70], [722, 128, 78]];
  towers.forEach(([x, y, w], i) => {
    A.rect(ctx, x, y, w, 470 - y, i % 2 ? '#241a52' : '#2c2060');
    A.windowGrid(ctx, x + 12, y + 18, 3, 6, (w - 24) / 2, 34, 13, 18, '#ffe29a', '#3a2f6e',
      [1, 0, 1, 0, 1, 1, 0, 1, 0, 1, 0, 0, 1, 1, 0, 1, 0, 1]);
  });
  // Left building with the big vertical sign — Difference 2: sign word.
  A.rect(ctx, 24, 196, 196, 330, '#3a2a6e');
  A.rect(ctx, 24, 196, 196, 14, '#ff5c7a');
  A.windowGrid(ctx, 44, 238, 3, 4, 52, 56, 32, 38, '#ffe29a', '#241a52',
    [1, 1, 0, 0, 1, 1, 1, 0, 0, 1, 0, 1]);
  A.rrect(ctx, 228, 210, 54, 216, 10, '#1a1038');
  ctx.save();
  ctx.shadowColor = '#ff5c9e'; ctx.shadowBlur = 18 + Math.sin(t * 7) * 4;
  A.text(ctx, A.pick(v, 'R', 'U'), 255, 248, 34, '#ff8ac2');
  A.text(ctx, 'A', 255, 292, 34, '#ff8ac2');
  A.text(ctx, A.pick(v, 'M', 'D'), 255, 336, 34, '#ff8ac2');
  A.text(ctx, 'E', 255, 380, 34, '#ff8ac2');
  A.text(ctx, 'N', 255, 424, 34, '#ff8ac2');
  ctx.restore();
  // Right building, hotel sign — Difference 3: neon arrow points the other way.
  A.rect(ctx, 586, 226, 190, 300, '#33255f');
  A.rect(ctx, 586, 226, 190, 14, '#2ee6c8');
  A.windowGrid(ctx, 606, 268, 3, 4, 52, 54, 32, 36, '#a8ecff', '#241a52',
    [0, 1, 1, 1, 0, 0, 0, 1, 1, 1, 0, 1]);
  A.rrect(ctx, 600, 150, 162, 52, 12, '#1a1038');
  ctx.save();
  ctx.shadowColor = '#2ee6c8'; ctx.shadowBlur = 16;
  A.text(ctx, 'HOTEL', 681, 177, 34, '#7ef2dc');
  ctx.restore();
  const arrowDir = v === 0 ? 1 : -1;
  ctx.save();
  ctx.shadowColor = '#ffd23e'; ctx.shadowBlur = 14;
  A.poly(ctx, [[681 - 34 * arrowDir, 216], [681 + 22 * arrowDir, 216], [681 + 22 * arrowDir, 206],
    [681 + 48 * arrowDir, 224], [681 + 22 * arrowDir, 242], [681 + 22 * arrowDir, 232],
    [681 - 34 * arrowDir, 232]], '#ffd23e');
  ctx.restore();
  // Middle shopfronts.
  A.rect(ctx, 300, 330, 128, 196, '#4a3578');
  A.rrect(ctx, 292, 306, 144, 34, 8, '#1a1038');
  ctx.save(); ctx.shadowColor = '#4aa8ff'; ctx.shadowBlur = 15;
  A.text(ctx, 'BAR 24H', 364, 324, 25, '#a8dcff'); ctx.restore();
  A.rrect(ctx, 316, 362, 96, 74, 6, '#ffe9b0');
  A.windowGrid(ctx, 328, 374, 3, 2, 28, 30, 20, 24, '#ff9a5c', '#8a5a34', [1, 1, 1, 1, 0, 1]);
  A.rrect(ctx, 338, 452, 52, 74, 6, '#2a1a5e');
  A.circ(ctx, 378, 490, 4, '#ffd23e');
  A.rect(ctx, 440, 352, 128, 174, '#42306e');
  A.rrect(ctx, 432, 328, 144, 34, 8, '#1a1038');
  ctx.save(); ctx.shadowColor = '#c65df0'; ctx.shadowBlur = 15;
  A.text(ctx, 'ARCADE', 504, 346, 25, '#e2b8ff'); ctx.restore();
  A.rrect(ctx, 458, 382, 92, 88, 8, '#1a2a52');
  A.star(ctx, 504, 416, 22, '#ffd23e');
  A.text(ctx, 'PLAY', 504, 452, 17, '#7ef2dc');
  // Wires and lanterns — Difference 4: one lantern changes colour.
  ctx.beginPath(); ctx.moveTo(40, 250); ctx.quadraticCurveTo(400, 330, 770, 262);
  ctx.strokeStyle = 'rgba(10,6,30,.85)'; ctx.lineWidth = 3; ctx.stroke();
  const lanterns = ['#ff5c7a', '#ffd23e', '#2ee6c8', '#ff9a5c', '#c65df0', '#4aa8ff', '#ff5c7a'];
  lanterns.forEach((c, i) => {
    const u = (i + 0.5) / lanterns.length;
    const x = (1 - u) * (1 - u) * 40 + 2 * (1 - u) * u * 400 + u * u * 770;
    const y = (1 - u) * (1 - u) * 250 + 2 * (1 - u) * u * 330 + u * u * 262;
    drawPaperLantern(ctx, x, y + 22, i === 3 ? A.pick(v, '#ff9a5c', '#2ee6c8') : c);
  });
  // Street with wet reflections.
  A.vgrad(ctx, 0, 520, PW, 80, [[0, '#2c2060'], [1, '#1a1038']]);
  for (let i = 0; i < 9; i++) {
    const colors = ['rgba(255,92,158,.5)', 'rgba(46,230,200,.45)', 'rgba(255,210,62,.45)', 'rgba(198,93,240,.45)'];
    A.ell(ctx, 70 + i * 88, 552 + (i % 3) * 14, 34, 6, colors[i % 4]);
  }
  A.line(ctx, 0, 522, PW, 522, '#57e6a9', 4);
  // Vending machine — Difference 5: the drink rows change colour.
  drawVendingMachine(ctx, 96, 524, v);
  // Scooter — Difference 6: body colour.
  drawScooter(ctx, 330, 552, A.pick(v, '#ff5c7a', '#2fb9e8'));
  // Dumpster and cat — Difference 7: the cat is there only on the left.
  A.rrect(ctx, 586, 478, 128, 58, 8, '#2e7d6e');
  A.rrect(ctx, 580, 464, 140, 20, 8, '#256a5e');
  A.line(ctx, 606, 492, 606, 524, 'rgba(10,40,34,.6)', 5);
  A.line(ctx, 650, 492, 650, 524, 'rgba(10,40,34,.6)', 5);
  A.line(ctx, 694, 492, 694, 524, 'rgba(10,40,34,.6)', 5);
  if (v === 0) drawCat(ctx, 650, 458, '#ffb35c');
  // Steam from a grate — Difference 8: steam plume only on the right.
  A.rrect(ctx, 452, 556, 84, 16, 5, '#241a52');
  for (let i = 0; i < 5; i++) A.line(ctx, 464 + i * 16, 558, 464 + i * 16, 570, '#57e6a9', 4);
  if (v === 1) {
    for (let i = 0; i < 4; i++) {
      const drift = Math.sin(t * 2 + i * 1.7) * 7;
      A.circ(ctx, 494 + drift + i * 5, 538 - i * 26, 13 + i * 6, 'rgba(230,240,255,.42)');
    }
  }
  // Poster — Difference 9: poster star colour.
  A.rrect(ctx, 238, 452, 52, 70, 4, '#fff6e8');
  A.star(ctx, 264, 480, 17, A.pick(v, '#ffd23e', '#ff5c7a'));
  A.rect(ctx, 248, 502, 32, 6, '#3a2a6e');
  A.rect(ctx, 254, 512, 20, 5, '#8a93a8');
  // Difference 10: a window on the left tower goes dark on the right.
  A.rrect(ctx, 132, 256, 20, 26, 3, A.pick(v, '#ffe29a', '#241a52'));
  // Rain sparkle.
  const rain = seededRandom(8181);
  ctx.strokeStyle = 'rgba(190,220,255,.35)'; ctx.lineWidth = 2;
  for (let i = 0; i < 42; i++) {
    const x = (rain() * PW + t * 60) % PW, y = (rain() * PH + t * 240) % PH;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 5, y + 15); ctx.stroke();
  }
}

function drawPaperLantern(ctx, x, y, color) {
  A.line(ctx, x, y - 24, x, y - 14, 'rgba(10,6,30,.8)', 2.6);
  A.glow(ctx, x, y, 36, 'rgba(255,220,160,.5)');
  A.ell(ctx, x, y, 17, 21, color);
  for (const dy of [-12, -4, 4, 12]) {
    ctx.beginPath(); ctx.ellipse(x, y + dy, 16, 5, 0, 0, Math.PI);
    ctx.strokeStyle = 'rgba(90,30,60,.45)'; ctx.lineWidth = 2; ctx.stroke();
  }
  A.rect(ctx, x - 7, y - 24, 14, 6, '#8a5a00');
  A.line(ctx, x, y + 21, x, y + 32, '#ffd23e', 3);
}

function drawVendingMachine(ctx, x, y, v) {
  A.rrect(ctx, x - 42, y - 132, 84, 132, 9, '#e83e5c');
  A.rrect(ctx, x - 34, y - 122, 48, 84, 6, '#cfeeff');
  const rows = v === 0
    ? [['#ff5c7a', '#ffd23e', '#2ecc8f'], ['#4aa8ff', '#ff9a5c', '#c65df0'], ['#2ee6c8', '#ff5c7a', '#ffd23e']]
    : [['#2ecc8f', '#4aa8ff', '#ff9a5c'], ['#ffd23e', '#2ee6c8', '#ff5c7a'], ['#c65df0', '#ffd23e', '#4aa8ff']];
  rows.forEach((row, r) => row.forEach((c, i) => {
    A.rrect(ctx, x - 29 + i * 15, y - 114 + r * 27, 11, 20, 3, c);
  }));
  A.rrect(ctx, x + 20, y - 116, 15, 30, 4, '#2a1a5e');
  A.circ(ctx, x + 27, y - 76, 6, '#ffd23e');
  A.rrect(ctx, x - 32, y - 30, 64, 20, 5, '#2a1a5e');
  A.glow(ctx, x, y - 80, 62, 'rgba(255,150,190,.4)');
}

function drawScooter(ctx, x, y, body) {
  A.ell(ctx, x, y + 16, 86, 9, 'rgba(0,0,0,.4)');
  A.circ(ctx, x - 56, y, 21, '#1d1830');
  A.circ(ctx, x - 56, y, 10, '#c9d2e0');
  A.circ(ctx, x + 62, y, 21, '#1d1830');
  A.circ(ctx, x + 62, y, 10, '#c9d2e0');
  A.poly(ctx, [[x - 62, y - 8], [x - 30, y - 44], [x + 26, y - 44], [x + 52, y - 10], [x + 30, y + 2], [x - 40, y + 2]], body);
  A.rrect(ctx, x - 44, y - 58, 62, 16, 8, '#2e2a3a');
  ctx.beginPath(); ctx.moveTo(x + 44, y - 40);
  ctx.quadraticCurveTo(x + 66, y - 74, x + 60, y - 96);
  ctx.strokeStyle = body; ctx.lineWidth = 15; ctx.lineCap = 'round'; ctx.stroke();
  A.line(ctx, x + 44, y - 98, x + 78, y - 104, '#2e2a3a', 7);
  A.circ(ctx, x + 70, y - 88, 10, '#ffe29a');
  A.glow(ctx, x + 78, y - 86, 34, 'rgba(255,226,154,.65)');
  A.rrect(ctx, x - 78, y - 66, 34, 28, 6, '#ffd23e');
  A.line(ctx, x - 78, y - 52, x - 44, y - 52, '#c98d00', 4);
}

registerScene({
  id: 'neon', name: 'Neon Alley', sub: 'Rain, ramen and neon signs',
  diffs: [
    { x: 716 / 800, y: 84 / 600, r: 0.06, label: 'Moon phase' },
    { x: 255 / 800, y: 336 / 600, r: 0.065, label: 'Neon sign word' },
    { x: 681 / 800, y: 224 / 600, r: 0.06, label: 'Neon arrow' },
    { x: 405 / 800, y: 318 / 600, r: 0.05, label: 'Paper lantern' },
    { x: 96 / 800, y: 446 / 600, r: 0.06, label: 'Drink rows' },
    { x: 330 / 800, y: 526 / 600, r: 0.065, label: 'Scooter colour' },
    { x: 650 / 800, y: 454 / 600, r: 0.055, label: 'Dumpster cat' },
    { x: 494 / 800, y: 500 / 600, r: 0.06, label: 'Steam plume' },
    { x: 264 / 800, y: 480 / 600, r: 0.05, label: 'Poster star' },
    { x: 142 / 800, y: 269 / 600, r: 0.05, label: 'Tower window' },
  ],
  draw: drawNeonAlley,
});

function drawOrbitalGarden(ctx, v, t) {
  A.sky(ctx, [[0, '#0a0e33'], [0.55, '#17245e'], [1, '#243a7a']]);
  const rnd = seededRandom(424242);
  for (let i = 0; i < 150; i++) {
    const x = rnd() * PW, y = rnd() * PH, r = 0.8 + rnd() * 2;
    A.circ(ctx, x, y, r, 'rgba(255,255,255,' + (0.35 + 0.6 * Math.abs(Math.sin(t * 1.8 + i * 1.3))).toFixed(2) + ')');
  }
  A.sparkle(ctx, 120, 90, 9, '#cfeeff');
  A.sparkle(ctx, 700, 150, 8, '#ffe9b0');
  A.sparkle(ctx, 520, 60, 7, '#ffffff');
  // Difference 1: a comet streaks by only on the right.
  if (v === 1) {
    const cx = 618, cy = 104;
    const grad = ctx.createLinearGradient(cx, cy, cx - 150, cy + 62);
    grad.addColorStop(0, 'rgba(190,240,255,.95)');
    grad.addColorStop(1, 'rgba(190,240,255,0)');
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx - 150, cy + 62); ctx.lineTo(cx - 138, cy + 78);
    ctx.closePath(); ctx.fillStyle = grad; ctx.fill();
    A.glow(ctx, cx, cy, 40, 'rgba(190,240,255,.8)');
    A.circ(ctx, cx, cy, 11, '#eaf9ff');
  }
  // The blue planet — Difference 2: a continent patch changes colour.
  A.glow(ctx, 176, 452, 230, 'rgba(90,170,255,.45)');
  ctx.save();
  ctx.beginPath(); ctx.arc(176, 452, 168, 0, Math.PI * 2); ctx.clip();
  A.vgrad(ctx, 8, 284, 336, 336, [[0, '#4ab8f0'], [0.6, '#2277c9'], [1, '#144a8e']]);
  A.ell(ctx, 120, 392, 74, 44, '#37b96e', -0.4);
  A.ell(ctx, 216, 470, 62, 52, A.pick(v, '#2e9e63', '#e8a13c'), 0.5);
  A.ell(ctx, 104, 512, 52, 34, '#57c98a', 0.3);
  A.ell(ctx, 262, 384, 40, 26, '#37b96e', -0.6);
  for (const [x, y, w] of [[110, 350, 120], [190, 430, 140], [120, 540, 110], [240, 520, 90]]) {
    A.ell(ctx, x, y, w / 2, 13, 'rgba(255,255,255,.75)');
  }
  A.ell(ctx, 176, 296, 92, 26, 'rgba(255,255,255,.9)');
  ctx.restore();
  ctx.beginPath(); ctx.arc(176, 452, 168, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(168,236,255,.8)'; ctx.lineWidth = 4; ctx.stroke();
  // Station ring with greenhouse dome.
  const sx = 548, sy = 330;
  ctx.beginPath(); ctx.ellipse(sx, sy + 66, 196, 44, 0, 0, Math.PI * 2);
  ctx.strokeStyle = '#8a97ad'; ctx.lineWidth = 17; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(sx, sy + 66, 196, 44, 0, 0, Math.PI * 2);
  ctx.strokeStyle = '#c9d2e0'; ctx.lineWidth = 7; ctx.stroke();
  for (let i = 0; i < 10; i++) {
    const ang = i / 10 * Math.PI * 2;
    const x = sx + Math.cos(ang) * 196, y = sy + 66 + Math.sin(ang) * 44;
    // Difference 3: ring lights alternate; one turns red on the right.
    const color = i === 2 ? A.pick(v, '#57e6a9', '#ff5c5c') : (i % 2 ? '#ffe29a' : '#7ef2dc');
    A.circ(ctx, x, y, 6.5, color);
  }
  // Central hub and spokes.
  A.line(ctx, sx - 120, sy + 44, sx, sy + 10, '#8a97ad', 12);
  A.line(ctx, sx + 120, sy + 44, sx, sy + 10, '#8a97ad', 12);
  A.line(ctx, sx, sy + 108, sx, sy + 16, '#8a97ad', 12);
  A.rrect(ctx, sx - 58, sy - 26, 116, 62, 16, '#e8eef7');
  A.rrect(ctx, sx - 58, sy - 26, 116, 18, 9, '#ffb35c');
  A.windowGrid(ctx, sx - 42, sy + 2, 4, 1, 26, 0, 17, 20, '#7ec8f7', '#33406e', [1, 1, 1, 1]);
  // Greenhouse dome — Difference 4: the great flower inside changes colour.
  ctx.save();
  ctx.beginPath(); ctx.arc(sx, sy - 26, 86, Math.PI, 0); ctx.closePath(); ctx.clip();
  A.vgrad(ctx, sx - 86, sy - 112, 172, 86, [[0, 'rgba(168,236,255,.85)'], [1, 'rgba(120,220,190,.75)']]);
  A.ell(ctx, sx, sy - 24, 84, 16, '#3f9e57');
  A.roundTree(ctx, sx - 38, sy - 26, 0.72, '#5b3a29', '#37b96e', '#57c98a', '#ff5c7a');
  A.roundTree(ctx, sx + 42, sy - 26, 0.6, '#5b3a29', '#2e9e63', '#4cc79a', '#ffd23e');
  drawSpaceFlower(ctx, sx + 2, sy - 58, A.pick(v, '#ff5c7a', '#c65df0'));
  ctx.restore();
  ctx.beginPath(); ctx.arc(sx, sy - 26, 86, Math.PI, 0);
  ctx.strokeStyle = 'rgba(220,250,255,.95)'; ctx.lineWidth = 5; ctx.stroke();
  for (const dx of [-56, -28, 0, 28, 56]) {
    ctx.beginPath(); ctx.moveTo(sx + dx, sy - 26);
    ctx.quadraticCurveTo(sx + dx * 0.8, sy - 84, sx, sy - 112);
    ctx.strokeStyle = 'rgba(220,250,255,.55)'; ctx.lineWidth = 3; ctx.stroke();
  }
  A.circ(ctx, sx, sy - 116, 8, '#ffd23e');
  A.glow(ctx, sx, sy - 116, 30, 'rgba(255,210,62,.7)');
  // Solar wings — Difference 5: one panel cell goes amber on the right.
  A.line(ctx, sx - 60, sy - 44, 356, 226, '#8a97ad', 8);
  A.line(ctx, sx + 60, sy - 44, 640, 226, '#8a97ad', 8);
  drawSolarWing(ctx, 356, 196, -1, v);
  drawSolarWing(ctx, 640, 196, 1, v);
  // Docked rocket — Difference 6: window count.
  drawRocket(ctx, 724, 470, v);
  // Satellite — Difference 7: dish light colour.
  drawSatellite(ctx, 372, 128, A.pick(v, '#57e6a9', '#ff5c5c'), t);
  // Astronaut gardener — Difference 8: flag colour.
  drawAstronaut(ctx, 330, 300, A.pick(v, '#ff5c7a', '#2fb9e8'), t);
  // Floating plant pods — Difference 9: one pod's sprout blooms only on the left.
  drawPlantPod(ctx, 448, 492, true);
  drawPlantPod(ctx, 150, 196, v === 0);
  // Difference 10: the little moon gains a crater ring on the right.
  A.circ(ctx, 96, 96, 30, '#e8e4d8');
  A.circ(ctx, 84, 86, 7, '#c9c2ae'); A.circ(ctx, 108, 108, 5.4, '#c9c2ae');
  if (v === 1) {
    ctx.beginPath(); ctx.arc(102, 82, 10, 0, Math.PI * 2);
    ctx.strokeStyle = '#a89e86'; ctx.lineWidth = 4; ctx.stroke();
    A.circ(ctx, 102, 82, 4, '#c9c2ae');
  }
}

function drawSpaceFlower(ctx, x, y, color) {
  A.line(ctx, x, y + 34, x, y + 6, '#2e7d46', 6);
  A.ell(ctx, x - 13, y + 22, 13, 6, '#37b96e', -0.5);
  A.ell(ctx, x + 13, y + 26, 13, 6, '#2e9e63', 0.5);
  for (let p = 0; p < 8; p++) {
    const ang = p / 8 * Math.PI * 2;
    A.ell(ctx, x + Math.cos(ang) * 17, y + Math.sin(ang) * 17, 13, 8, color, ang);
  }
  A.circ(ctx, x, y, 11, '#ffd23e');
  A.circ(ctx, x - 3, y - 3, 3, '#c98d00');
  A.circ(ctx, x + 4, y + 3, 2.6, '#c98d00');
}

function drawSolarWing(ctx, x, y, dir, v) {
  A.line(ctx, x, y + 30, x + dir * 26, y + 30, '#8a97ad', 9);
  for (let i = 0; i < 2; i++) {
    const px = x + dir * (34 + i * 44);
    A.rrect(ctx, dir > 0 ? px : px - 40, y, 40, 62, 5, '#2753c9');
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 2; c++) {
        const amber = dir > 0 && i === 1 && r === 1 && c === 0 && v === 1;
        A.rrect(ctx, (dir > 0 ? px : px - 40) + 5 + c * 17, y + 6 + r * 19, 14, 15, 2,
          amber ? '#ffb35c' : '#4aa8ff');
      }
    }
  }
}

function drawRocket(ctx, x, y, v) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(0.5);
  A.poly(ctx, [[-26, 66], [-58, 116], [-24, 104]], '#e83e5c');
  A.poly(ctx, [[26, 66], [58, 116], [24, 104]], '#e83e5c');
  ctx.beginPath();
  ctx.moveTo(0, -118);
  ctx.bezierCurveTo(34, -70, 36, 20, 28, 92);
  ctx.lineTo(-28, 92);
  ctx.bezierCurveTo(-36, 20, -34, -70, 0, -118);
  ctx.closePath(); ctx.fillStyle = '#f4f7fc'; ctx.fill();
  A.poly(ctx, [[-19, -78], [19, -78], [0, -118]], '#ff8a3c');
  A.rect(ctx, -29, 62, 58, 13, '#ffb35c');
  const windows = v === 0 ? [-38, 2, 42] : [-38, 2];
  for (const wy of windows) {
    A.circ(ctx, 0, wy, 13, '#7ec8f7');
    ctx.beginPath(); ctx.arc(0, wy, 13, 0, Math.PI * 2);
    ctx.strokeStyle = '#8a97ad'; ctx.lineWidth = 4; ctx.stroke();
    A.circ(ctx, -4, wy - 4, 4, '#ffffff');
  }
  A.poly(ctx, [[-16, 92], [16, 92], [8, 122], [-8, 122]], '#5b6a84');
  ctx.restore();
  A.ell(ctx, x - 52, y + 108, 26, 12, 'rgba(255,170,90,.75)');
  A.ell(ctx, x - 70, y + 122, 18, 9, 'rgba(255,140,80,.6)');
}

function drawSatellite(ctx, x, y, light, t) {
  A.rrect(ctx, x - 26, y - 20, 52, 40, 8, '#e8eef7');
  A.rrect(ctx, x - 26, y - 20, 52, 12, 6, '#ffb35c');
  A.circ(ctx, x, y + 2, 11, '#33406e');
  A.circ(ctx, x, y + 2, 7.5, light);
  if (Math.sin(t * 4) > 0) A.glow(ctx, x, y + 2, 24, 'rgba(255,255,255,.55)');
  for (const dir of [-1, 1]) {
    A.line(ctx, x + dir * 26, y, x + dir * 44, y, '#8a97ad', 7);
    A.rrect(ctx, dir > 0 ? x + 44 : x - 104, y - 17, 60, 34, 5, '#2753c9');
    for (let i = 0; i < 3; i++) {
      A.rrect(ctx, (dir > 0 ? x + 44 : x - 104) + 5 + i * 19, y - 12, 15, 24, 2, '#4aa8ff');
    }
  }
  ctx.beginPath(); ctx.arc(x + 6, y + 34, 20, Math.PI * 0.15, Math.PI * 0.95);
  ctx.strokeStyle = '#c9d2e0'; ctx.lineWidth = 7; ctx.stroke();
  A.line(ctx, x + 6, y + 30, x + 6, y + 48, '#8a97ad', 4);
  A.circ(ctx, x + 6, y + 50, 5, light);
}

function drawAstronaut(ctx, x, y, flag, t) {
  const bob = Math.sin(t * 1.6) * 5;
  ctx.save(); ctx.translate(x, y + bob); ctx.rotate(-0.12);
  A.rrect(ctx, -34, -34, 26, 52, 9, '#ffb35c');
  A.line(ctx, -6, 22, -26, 58, '#e8eef7', 17);
  A.line(ctx, 12, 22, 30, 52, '#e8eef7', 17);
  A.ell(ctx, -30, 62, 13, 8, '#e83e5c');
  A.ell(ctx, 36, 56, 13, 8, '#e83e5c');
  A.rrect(ctx, -26, -40, 54, 66, 18, '#f4f7fc');
  A.rrect(ctx, -14, -26, 30, 26, 6, '#33406e');
  A.circ(ctx, -5, -17, 5, '#57e6a9');
  A.circ(ctx, 8, -17, 5, '#ff5c5c');
  A.rect(ctx, -14, -6, 30, 6, '#7ec8f7');
  A.line(ctx, -24, -30, -52, -6, '#f4f7fc', 15);
  A.circ(ctx, -55, -3, 10, '#e83e5c');
  A.line(ctx, 26, -32, 52, -58, '#f4f7fc', 15);
  A.circ(ctx, 55, -61, 10, '#e83e5c');
  A.line(ctx, 55, -61, 55, -118, '#c9d2e0', 5);
  ctx.beginPath(); ctx.moveTo(55, -118);
  ctx.quadraticCurveTo(82, -126, 104, -114);
  ctx.quadraticCurveTo(82, -102, 55, -96);
  ctx.closePath(); ctx.fillStyle = flag; ctx.fill();
  A.star(ctx, 76, -110, 8, '#ffffff');
  A.circ(ctx, 2, -66, 27, '#f4f7fc');
  A.ell(ctx, 6, -66, 19, 16, '#ffb35c');
  A.ell(ctx, 0, -72, 9, 6, 'rgba(255,255,255,.8)', -0.4);
  A.circ(ctx, -2, -60, 3, '#5b3a29');
  A.arc(ctx, 4, -56, 7, 0.3, Math.PI - 0.6, '#5b3a29', 2.6);
  ctx.restore();
  A.line(ctx, x - 40, y + 30 + bob, x - 96, y + 84, 'rgba(220,240,255,.65)', 3);
}

function drawPlantPod(ctx, x, y, bloom) {
  A.ell(ctx, x, y + 16, 34, 13, '#c9d2e0');
  A.rrect(ctx, x - 30, y - 6, 60, 24, 10, '#e8eef7');
  A.ell(ctx, x, y - 6, 28, 9, '#5b3a29');
  A.line(ctx, x, y - 8, x, y - 34, '#2e9e63', 6);
  A.ell(ctx, x - 14, y - 28, 15, 8, '#37b96e', -0.55);
  A.ell(ctx, x + 14, y - 34, 15, 8, '#57c98a', 0.55);
  if (bloom) {
    for (let p = 0; p < 6; p++) {
      const ang = p / 6 * Math.PI * 2;
      A.circ(ctx, x + Math.cos(ang) * 10, y - 46 + Math.sin(ang) * 10, 7.5, '#ff8ac2');
    }
    A.circ(ctx, x, y - 46, 6, '#ffd23e');
  } else {
    A.ell(ctx, x, y - 44, 8, 13, '#37b96e');
  }
  A.circ(ctx, x - 18, y + 8, 4, '#57e6a9');
  A.circ(ctx, x + 18, y + 8, 4, '#ffd23e');
}

registerScene({
  id: 'orbital', name: 'Orbital Garden', sub: 'A greenhouse among the stars',
  diffs: [
    { x: 600 / 800, y: 112 / 600, r: 0.06, label: 'Passing comet' },
    { x: 216 / 800, y: 470 / 600, r: 0.07, label: 'Continent colour' },
    { x: 608 / 800, y: 438 / 600, r: 0.05, label: 'Ring light' },
    { x: 550 / 800, y: 272 / 600, r: 0.06, label: 'Great flower' },
    { x: 730 / 800, y: 228 / 600, r: 0.05, label: 'Solar cell' },
    { x: 706 / 800, y: 512 / 600, r: 0.055, label: 'Rocket window' },
    { x: 372 / 800, y: 130 / 600, r: 0.055, label: 'Satellite light' },
    { x: 406 / 800, y: 190 / 600, r: 0.06, label: 'Astronaut flag' },
    { x: 150 / 800, y: 150 / 600, r: 0.055, label: 'Pod bloom' },
    { x: 102 / 800, y: 82 / 600, r: 0.05, label: 'Moon crater' },
  ],
  draw: drawOrbitalGarden,
});
