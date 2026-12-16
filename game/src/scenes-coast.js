// Coastal worlds: Harbor Dawn and Coral Reef.
'use strict';

function drawHarborDawn(ctx, v, t) {
  A.sky(ctx, [[0, '#3a4a9e'], [0.34, '#c65d8f'], [0.58, '#ff9a5c'], [0.72, '#ffd98a'], [1, '#ffe9b0']]);
  // Difference 1: the rising sun burns gold on the left, ember-orange on the right.
  A.sun(ctx, 618, 168, 44, A.pick(v, '#ffd23e', '#ff7a3c'), 'rgba(255,190,90,.75)');
  A.cloud(ctx, 120, 84, 1.05, 'rgba(255,214,225,.92)');
  A.cloud(ctx, 392, 62, 0.8, 'rgba(255,226,214,.9)');
  A.cloud(ctx, 716, 76, 0.72, 'rgba(255,205,220,.88)');
  // Difference 2: an extra dawn cloud drifts in on the right.
  if (v === 1) A.cloud(ctx, 238, 128, 0.85, 'rgba(255,236,220,.95)');
  // Difference 3: one more gull joins the morning flight on the right.
  A.bird(ctx, 300, 150, 1, '#2e2a55', t * 3);
  A.bird(ctx, 352, 128, 0.8, '#2e2a55', t * 3 + 1.4);
  A.bird(ctx, 470, 104, 0.9, '#2e2a55', t * 3 + 2.6);
  if (v === 1) A.bird(ctx, 408, 168, 1.05, '#2e2a55', t * 3 + 0.7);
  // Distant headland and harbor town.
  A.poly(ctx, [[0, 386], [0, 300], [90, 262], [190, 292], [300, 268], [392, 330], [430, 386]], '#5b4a8e');
  A.poly(ctx, [[430, 386], [520, 318], [640, 344], [800, 306], [800, 386]], '#6e559c');
  const houses = [
    [26, 300, 62, 86, '#ff8a7a', '#8e2de2'], [94, 282, 58, 104, '#ffd166', '#d63d6e'],
    [158, 306, 66, 80, '#7ee0c8', '#2753c9'], [230, 288, 56, 98, '#ffb3d9', '#7a3b2e'],
    [292, 314, 60, 72, '#a8ecff', '#e8641e'],
  ];
  houses.forEach(([x, y, w, h, wall, roof], i) => {
    A.rect(ctx, x, y, w, h, wall);
    A.tri(ctx, x - 6, y, x + w + 6, y, x + w / 2, y - 30, roof);
    A.rect(ctx, x + w / 2 - 8, y + h - 30, 16, 30, '#5b3a29');
    // Difference 4: the middle house wakes up with lit windows on the right.
    const lit = i === 2 && v === 1 ? [1, 1, 1, 1] : [1, 0, 0, 1];
    A.windowGrid(ctx, x + 10, y + 14, 2, 2, w - 30, 26, 13, 16, '#ffe29a', '#33406e', lit);
  });
  // Lighthouse on its rocky point.
  A.poly(ctx, [[592, 420], [646, 372], [706, 378], [752, 424], [736, 448], [610, 448]], '#4a4468');
  A.poly(ctx, [[628, 392], [642, 392], [640, 452], [620, 452]], '#3a3557');
  A.poly(ctx, [[640, 392], [700, 392], [716, 452], [700, 452]], '#443e63');
  const towerX = 668;
  for (let i = 0; i < 5; i++) {
    const y = 392 - i * 42, wTop = 30 - i * 2.4, wBot = 33 - i * 2.4;
    // Difference 5: lighthouse bands are coral-red left, lagoon-teal right.
    const band = i % 2 === 0 ? '#fff6e8' : A.pick(v, '#e83e5c', '#12b5a5');
    A.poly(ctx, [[towerX - wBot, y], [towerX + wBot, y], [towerX + wTop, y - 42], [towerX - wTop, y - 42]], band);
  }
  A.rrect(ctx, towerX - 24, 150, 48, 34, 5, '#2e2a55');
  A.rrect(ctx, towerX - 15, 157, 30, 20, 4, '#ffe29a');
  A.glow(ctx, towerX, 167, 66, 'rgba(255,226,154,.8)');
  A.tri(ctx, towerX - 30, 152, towerX + 30, 152, towerX, 116, '#2e2a55');
  A.rrect(ctx, towerX - 9, 356, 18, 36, 8, '#2e2a55');
  // Sea with dawn sparkle.
  A.vgrad(ctx, 0, 386, PW, 214, [[0, '#2fb9c9'], [0.4, '#1787b8'], [1, '#0d4d8e']]);
  const rnd = seededRandom(4242);
  for (let i = 0; i < 90; i++) {
    const x = rnd() * PW, y = 396 + rnd() * 190, len = 12 + rnd() * 30;
    const shimmer = 0.35 + 0.3 * Math.sin(t * 2 + i * 1.7);
    A.line(ctx, x, y, x + len, y, 'rgba(255,240,200,' + shimmer.toFixed(2) + ')', 2.6);
  }
  A.ell(ctx, 618, 430, 66, 12, 'rgba(255,190,90,.5)');
  A.ell(ctx, 618, 472, 46, 9, 'rgba(255,190,90,.4)');
  // House and lighthouse reflections, foam arcs and distant sails fill the bay.
  const reflectColors = ['rgba(255,138,122,.4)', 'rgba(255,209,102,.4)', 'rgba(126,224,200,.4)',
    'rgba(255,179,217,.4)', 'rgba(168,236,255,.4)'];
  reflectColors.forEach((c, i) => {
    for (let j = 0; j < 4; j++) {
      A.line(ctx, 40 + i * 68 + (j % 2) * 14, 404 + j * 17, 84 + i * 68 + (j % 2) * 14, 404 + j * 17, c, 5);
    }
  });
  for (let j = 0; j < 5; j++) {
    A.line(ctx, 636 + (j % 2) * 18, 462 + j * 20, 700 + (j % 2) * 18, 462 + j * 20, 'rgba(255,246,232,.4)', 6);
  }
  for (let i = 0; i < 10; i++) {
    const x = 30 + i * 82, y = 428 + (i % 4) * 38;
    ctx.beginPath(); ctx.arc(x, y, 17, Math.PI * 1.12, Math.PI * 1.88);
    ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 3.4; ctx.stroke();
  }
  drawSailboat(ctx, 86, 438, 0.42, '#ffe9b0', '#ff8ac2', '#5b4a8e');
  drawSailboat(ctx, 726, 446, 0.46, '#a8ecff', '#ffd23e', '#4a4468');
  A.bunting(ctx, 40, 292, 330, 282, 26, ['#ff5c7a', '#ffd23e', '#2ecc8f', '#4aa8ff'], 10);
  for (const px of [356, 402, 448]) {
    A.rect(ctx, px, 540, 11, 60, '#6e4525');
    A.ell(ctx, px + 5, 544, 20, 6, 'rgba(255,255,255,.45)');
  }
  // Sailboat one — Difference 6: its big sail changes colour.
  drawSailboat(ctx, 196, 486, 1.05, A.pick(v, '#fff6e8', '#ffd23e'), '#e83e5c', '#7a3b2e');
  drawSailboat(ctx, 448, 512, 0.82, '#a8ecff', '#2753c9', '#5b3a29');
  // Fishing boat — Difference 7: a pennant flies from its mast only on the left.
  drawFishingBoat(ctx, 566, 548, v);
  // Difference 8: the channel buoy swaps red for yellow.
  A.poly(ctx, [[322, 560], [352, 560], [344, 528], [330, 528]], A.pick(v, '#e83e3e', '#ffd23e'));
  A.rect(ctx, 326, 540, 22, 7, '#ffffff');
  A.circ(ctx, 337, 520, 6, '#2e2a55');
  A.ell(ctx, 337, 566, 30, 6, 'rgba(255,255,255,.4)');
  // Foreground dock with crates, barrels and the harbor lamp.
  A.poly(ctx, [[0, 600], [0, 548], [316, 548], [356, 600]], '#8a5a34');
  for (let i = 0; i < 7; i++) A.line(ctx, 8 + i * 46, 550, 26 + i * 46, 600, '#6e4525', 4);
  A.line(ctx, 0, 548, 316, 548, '#a87344', 7);
  // Difference 9: a third crate is stacked on the dock on the right.
  drawCrate(ctx, 58, 512, 44);
  drawCrate(ctx, 104, 512, 44);
  if (v === 1) drawCrate(ctx, 81, 468, 44);
  drawBarrel(ctx, 168, 516, '#c94f30');
  drawBarrel(ctx, 204, 522, '#2e7db8');
  A.person(ctx, 252, 548, 0.92, '#ffd23e', '#2753c9', '#f2b183', '#e83e5c');
  A.line(ctx, 266, 512, 322, 478, '#5b3a29', 3.4);
  A.line(ctx, 322, 478, 322, 516, 'rgba(255,255,255,.8)', 1.6);
  // Difference 10: the dock lamp is still burning on the left, out on the right.
  A.lampPost(ctx, 306, 556, 0.95, v === 0);
  A.bunting(ctx, 196, 402, 448, 438, 34, ['#ff5c7a', '#ffd23e', '#2ecc8f', '#4aa8ff', '#ff9a5c'], 9);
}

function drawSailboat(ctx, x, y, s, sailMain, sailStripe, hull) {
  A.ell(ctx, x, y + 26 * s, 58 * s, 8 * s, 'rgba(255,255,255,.35)');
  A.line(ctx, x, y - 96 * s, x, y + 8 * s, '#5b3a29', 5 * s);
  A.tri(ctx, x + 4 * s, y - 94 * s, x + 4 * s, y - 8 * s, x + 52 * s, y - 8 * s, sailMain);
  A.tri(ctx, x - 4 * s, y - 84 * s, x - 4 * s, y - 8 * s, x - 40 * s, y - 8 * s, sailStripe);
  A.poly(ctx, [[x - 54 * s, y + 6 * s], [x + 58 * s, y + 6 * s], [x + 40 * s, y + 28 * s], [x - 36 * s, y + 28 * s]], hull);
  A.rect(ctx, x - 54 * s, y + 2 * s, 112 * s, 7 * s, '#fff6e8');
  A.circ(ctx, x - 18 * s, y + 16 * s, 5 * s, '#ffe29a');
  A.circ(ctx, x + 8 * s, y + 16 * s, 5 * s, '#ffe29a');
  A.circ(ctx, x + 32 * s, y + 16 * s, 5 * s, '#ffe29a');
}

function drawFishingBoat(ctx, x, y, v) {
  A.ell(ctx, x, y + 30, 74, 9, 'rgba(255,255,255,.35)');
  A.poly(ctx, [[x - 72, y], [x + 76, y], [x + 54, y + 30], [x - 48, y + 30]], '#12a594');
  A.rect(ctx, x - 72, y - 6, 148, 9, '#fff6e8');
  A.rrect(ctx, x - 44, y - 44, 58, 40, 6, '#fff6e8');
  A.rrect(ctx, x - 36, y - 36, 20, 18, 3, '#33406e');
  A.rrect(ctx, x - 8, y - 36, 16, 18, 3, '#ffe29a');
  A.tri(ctx, x - 52, y - 44, x + 22, y - 44, x - 15, y - 66, '#e8641e');
  A.line(ctx, x + 44, y - 4, x + 44, y - 86, '#5b3a29', 5);
  if (v === 0) A.tri(ctx, x + 44, y - 86, x + 44, y - 66, x + 78, y - 76, '#ff5c7a');
  A.line(ctx, x + 44, y - 80, x + 74, y - 6, 'rgba(40,30,60,.6)', 2);
  A.circ(ctx, x + 34, y + 14, 6, '#ffd23e');
  A.circ(ctx, x + 56, y + 14, 6, '#ffd23e');
  A.text(ctx, 'MIRA', x - 14, y + 15, 15, '#ffffff');
}

function drawCrate(ctx, x, y, s) {
  A.rect(ctx, x, y, s, s, '#c98d4e');
  A.rect(ctx, x, y, s, 7, '#a87344'); A.rect(ctx, x, y + s - 7, s, 7, '#a87344');
  A.line(ctx, x + 3, y + 3, x + s - 3, y + s - 3, '#a87344', 5);
  A.line(ctx, x + s - 3, y + 3, x + 3, y + s - 3, '#a87344', 5);
}

function drawBarrel(ctx, x, y, color) {
  A.rrect(ctx, x - 17, y - 34, 34, 42, 10, color);
  A.ell(ctx, x, y - 34, 17, 6, '#e8c39a');
  A.rect(ctx, x - 17, y - 18, 34, 5, 'rgba(40,30,60,.55)');
  A.rect(ctx, x - 17, y + 0, 34, 5, 'rgba(40,30,60,.55)');
}

registerScene({
  id: 'harbor', name: 'Harbor Dawn', sub: 'Lighthouse cove at sunrise',
  diffs: [
    { x: 618 / 800, y: 168 / 600, r: 0.062, label: 'Sun colour' },
    { x: 238 / 800, y: 128 / 600, r: 0.06, label: 'Extra cloud' },
    { x: 408 / 800, y: 168 / 600, r: 0.05, label: 'Extra gull' },
    { x: 191 / 800, y: 334 / 600, r: 0.055, label: 'Lit windows' },
    { x: 668 / 800, y: 272 / 600, r: 0.055, label: 'Lighthouse bands' },
    { x: 222 / 800, y: 440 / 600, r: 0.06, label: 'Sail colour' },
    { x: 626 / 800, y: 472 / 600, r: 0.05, label: 'Mast pennant' },
    { x: 337 / 800, y: 542 / 600, r: 0.05, label: 'Buoy colour' },
    { x: 103 / 800, y: 490 / 600, r: 0.06, label: 'Stacked crate' },
    { x: 306 / 800, y: 478 / 600, r: 0.055, label: 'Dock lamp' },
  ],
  draw: drawHarborDawn,
});

function drawCoralReef(ctx, v, t) {
  A.sky(ctx, [[0, '#37c8e8'], [0.45, '#1287c9'], [0.8, '#0b5a9e'], [1, '#083d78']]);
  // Sun rays slanting through the water.
  ctx.save(); ctx.globalAlpha = 0.16; ctx.fillStyle = '#fff6c9';
  for (let i = 0; i < 5; i++) {
    const x = 60 + i * 165 + Math.sin(t * 0.7 + i) * 8;
    A.poly(ctx, [[x, 0], [x + 54, 0], [x + 150, 600], [x + 40, 600]], '#fff6c9');
  }
  ctx.restore();
  A.ell(ctx, 400, -26, 520, 62, 'rgba(255,255,255,.35)');
  // Sandy floor.
  A.poly(ctx, [[0, 600], [0, 522], [180, 500], [420, 522], [640, 502], [800, 526], [800, 600]], '#f2d492');
  A.poly(ctx, [[0, 600], [0, 556], [260, 536], [560, 556], [800, 542], [800, 600]], '#e8c078');
  const rnd = seededRandom(777);
  for (let i = 0; i < 60; i++) {
    A.ell(ctx, rnd() * PW, 536 + rnd() * 56, 5 + rnd() * 9, 3 + rnd() * 4, 'rgba(190,150,90,.5)');
  }
  // Background rock arches.
  A.poly(ctx, [[-20, 540], [30, 400], [120, 356], [196, 420], [210, 540]], '#2e6ea8');
  A.poly(ctx, [[600, 540], [640, 414], [726, 372], [820, 430], [820, 540]], '#2a64a0');
  // Difference 1: the great staghorn coral blushes pink left, violet right.
  drawCoralBranch(ctx, 104, 540, 1.25, A.pick(v, '#ff7a9e', '#9a6bff'), '#ffd3e2');
  drawCoralBranch(ctx, 700, 546, 1.05, '#ff9a5c', '#ffe0b8');
  drawFanCoral(ctx, 238, 548, 1, '#c65df0');
  drawFanCoral(ctx, 560, 552, 0.85, '#ff5c7a');
  drawTubeSponges(ctx, 330, 556, ['#ffd23e', '#ff9a5c', '#c65df0']);
  drawTubeSponges(ctx, 648, 560, ['#2ecc8f', '#ffd23e', '#4aa8ff']);
  // Seaweed ribbons.
  for (const [x, h, c] of [[44, 150, '#1fae72'], [70, 118, '#2ecc8f'], [756, 142, '#1fae72'], [728, 104, '#37d99a'], [486, 92, '#1fae72']]) {
    ctx.beginPath(); ctx.moveTo(x, 556);
    ctx.bezierCurveTo(x - 18, 556 - h * 0.4, x + 20, 556 - h * 0.7, x + Math.sin(t * 1.6 + x) * 9, 556 - h);
    ctx.strokeStyle = c; ctx.lineWidth = 11; ctx.lineCap = 'round'; ctx.stroke();
  }
  // Fish school — Difference 2: one fish in the school changes colour.
  const school = [[356, 218], [404, 196], [452, 220], [500, 198], [380, 262], [430, 246], [478, 266], [526, 240], [406, 300], [458, 292]];
  school.forEach(([x, y], i) => {
    const bob = Math.sin(t * 2.4 + i * 1.3) * 4;
    const color = i === 5 ? A.pick(v, '#ffd23e', '#ff5c7a') : (i % 2 ? '#ffb35c' : '#ffd23e');
    drawFish(ctx, x, y + bob, 0.92, color, '#e8641e', 1);
  });
  drawFish(ctx, 150, 330 + Math.sin(t * 2) * 5, 1.25, '#4aa8ff', '#2753c9', 1);
  drawFish(ctx, 636, 330 + Math.cos(t * 1.8) * 5, 1.15, '#c65df0', '#7a2ea8', -1);
  drawFish(ctx, 560, 128 + Math.sin(t * 2.2) * 4, 0.9, '#2ecc8f', '#177a52', -1);
  // Difference 3: the jellyfish glows pink left, sky-blue right.
  drawJellyfish(ctx, 668, 150 + Math.sin(t * 1.4) * 7, A.pick(v, '#ff8ac2', '#5cc8ff'));
  drawJellyfish(ctx, 120, 138 + Math.cos(t * 1.2) * 6, '#c9a8ff');
  // Difference 4: the turtle's shell spots turn gold on the right.
  drawTurtle(ctx, 246, 196 + Math.sin(t * 1.1) * 6, v);
  // Treasure chest — Difference 5: lid open with gems left, shut right.
  drawChest(ctx, 424, 540, v === 0);
  // Difference 6: the clam guards a pearl only on the left.
  drawClam(ctx, 150, 552, v === 0);
  // Difference 7: a starfish rests on the sand only on the right.
  if (v === 1) drawStarfish(ctx, 316, 566, '#ff8a3c');
  drawStarfish(ctx, 596, 574, '#ff5c7a');
  // Octopus — Difference 8: its head spots change colour.
  drawOctopus(ctx, 624, 486, v);
  // Anchor and rope.
  A.line(ctx, 84, 420, 84, 500, '#3a4460', 9);
  A.arc(ctx, 84, 412, 13, 0, Math.PI * 2, '#3a4460', 7);
  A.line(ctx, 56, 444, 112, 444, '#3a4460', 8);
  ctx.beginPath(); ctx.arc(84, 486, 34, 0.25, Math.PI - 0.25);
  ctx.strokeStyle = '#3a4460'; ctx.lineWidth = 9; ctx.stroke();
  A.tri(ctx, 44, 500, 66, 506, 52, 478, '#3a4460');
  A.tri(ctx, 124, 500, 102, 506, 116, 478, '#3a4460');
  // Bubbles — Difference 9: one big bubble joins the column on the right.
  const bubbles = [[516, 420, 7], [528, 386, 9], [514, 348, 6], [530, 316, 8], [518, 282, 5]];
  for (const [x, y, r] of bubbles) drawBubble(ctx, x, y - (t * 14 + x) % 26, r);
  if (v === 1) drawBubble(ctx, 548, 352, 15);
  drawBubble(ctx, 268, 300 - (t * 11) % 22, 6);
  drawBubble(ctx, 282, 338 - (t * 11) % 22, 8);
  // Difference 10: the anemone by the right rocks blooms teal left, coral right.
  drawAnemone(ctx, 738, 540, A.pick(v, '#2ee6c8', '#ff7a59'));
  drawAnemone(ctx, 196, 562, '#ff8ac2');
  // Caustic sparkles on the sand.
  for (let i = 0; i < 16; i++) {
    const x = 30 + (i * 173) % 750, y = 540 + (i * 37) % 48;
    A.sparkle(ctx, x, y, 5 + 3 * Math.sin(t * 3 + i * 2.1), 'rgba(255,255,255,.75)');
  }
}

function drawFish(ctx, x, y, s, body, fin, dir) {
  ctx.save(); ctx.translate(x, y); ctx.scale(dir * s, s);
  A.tri(ctx, -22, 0, -40, -14, -40, 14, fin);
  A.ell(ctx, 0, 0, 27, 15, body);
  A.tri(ctx, -4, -12, 12, -12, 3, -24, fin);
  A.ell(ctx, 6, 4, 13, 6, 'rgba(255,255,255,.45)', 0.5);
  A.circ(ctx, 16, -4, 4, '#10233d');
  A.circ(ctx, 17.5, -5.5, 1.5, '#ffffff');
  ctx.restore();
}

function drawJellyfish(ctx, x, y, color) {
  A.glow(ctx, x, y, 58, 'rgba(255,255,255,.35)');
  ctx.beginPath(); ctx.arc(x, y, 30, Math.PI, 0); ctx.closePath();
  ctx.fillStyle = color; ctx.fill();
  A.ell(ctx, x - 9, y - 14, 12, 8, 'rgba(255,255,255,.55)', -0.4);
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath(); ctx.moveTo(x + i * 12, y + 2);
    ctx.bezierCurveTo(x + i * 12 - 8, y + 26, x + i * 12 + 8, y + 42, x + i * 12, y + 66);
    ctx.strokeStyle = color; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.stroke();
  }
  A.circ(ctx, x - 9, y - 6, 3.4, '#10233d');
  A.circ(ctx, x + 9, y - 6, 3.4, '#10233d');
  A.arc(ctx, x, y - 2, 7, 0.25, Math.PI - 0.25, '#10233d', 2.6);
}

function drawTurtle(ctx, x, y, v) {
  A.ell(ctx, x - 52, y + 22, 26, 11, '#37b98a', 0.6);
  A.ell(ctx, x + 48, y + 26, 28, 11, '#37b98a', -0.5);
  A.ell(ctx, x + 40, y - 26, 24, 10, '#2ea87c', 0.7);
  A.circ(ctx, x + 76, y - 8, 17, '#4cc79a');
  A.circ(ctx, x + 82, y - 13, 3.6, '#10233d');
  A.arc(ctx, x + 80, y - 4, 6, 0.3, Math.PI - 0.6, '#14532d', 2.4);
  A.ell(ctx, x, y, 66, 44, '#1f8a5f');
  A.ell(ctx, x, y - 4, 56, 36, '#27a873');
  const spot = A.pick(v, '#14532d', '#ffd23e');
  for (const [dx, dy, r] of [[-30, -14, 13], [2, -22, 15], [32, -10, 12], [-14, 12, 12], [20, 14, 11]]) {
    A.circ(ctx, x + dx, y + dy, r, spot);
    A.circ(ctx, x + dx, y + dy, r * 0.55, '#27a873');
  }
}

function drawChest(ctx, x, y, open) {
  A.rrect(ctx, x - 52, y - 30, 104, 46, 8, '#8a5a34');
  A.rect(ctx, x - 52, y - 30, 104, 9, '#6e4525');
  A.rect(ctx, x - 40, y - 30, 11, 46, '#5b3a29');
  A.rect(ctx, x + 29, y - 30, 11, 46, '#5b3a29');
  if (open) {
    ctx.save(); ctx.translate(x - 52, y - 30); ctx.rotate(-0.62);
    A.rrect(ctx, 0, -30, 104, 32, 12, '#a87344');
    A.rect(ctx, 12, -30, 11, 32, '#5b3a29'); A.rect(ctx, 81, -30, 11, 32, '#5b3a29');
    ctx.restore();
    A.ell(ctx, x, y - 30, 46, 13, '#ffd23e');
    A.circ(ctx, x - 26, y - 38, 8, '#ffe29a'); A.circ(ctx, x + 4, y - 42, 9, '#ffd23e');
    A.circ(ctx, x + 30, y - 37, 7, '#ffe29a');
    A.star(ctx, x - 12, y - 46, 9, '#ff5c7a');
    A.star(ctx, x + 20, y - 48, 8, '#4aa8ff');
    A.sparkle(ctx, x - 38, y - 52, 8, '#ffffff');
    A.sparkle(ctx, x + 42, y - 56, 7, '#ffffff');
  } else {
    A.rrect(ctx, x - 52, y - 58, 104, 32, 13, '#a87344');
    A.rect(ctx, x - 40, y - 58, 11, 32, '#5b3a29');
    A.rect(ctx, x + 29, y - 58, 11, 32, '#5b3a29');
  }
  A.rrect(ctx, x - 11, y - 38, 22, 26, 5, '#ffd23e');
  A.circ(ctx, x, y - 28, 5, '#8a5a00');
}

function drawClam(ctx, x, y, pearl) {
  ctx.beginPath(); ctx.arc(x, y, 42, Math.PI * 0.95, Math.PI * 2.02); ctx.closePath();
  ctx.fillStyle = '#c65df0'; ctx.fill();
  for (let i = 0; i < 5; i++) {
    const ang = Math.PI + i * Math.PI / 4;
    A.line(ctx, x, y, x + Math.cos(ang) * 40, y + Math.sin(ang) * 40, '#9a3fd1', 4);
  }
  A.ell(ctx, x, y + 8, 44, 16, '#a84fe0');
  A.ell(ctx, x, y + 2, 34, 11, '#f3d9ff');
  if (pearl) {
    A.glow(ctx, x, y - 12, 34, 'rgba(255,255,255,.8)');
    A.circ(ctx, x, y - 12, 13, '#ffffff');
    A.circ(ctx, x - 4, y - 17, 4.5, '#ffe3f2');
  }
}

function drawStarfish(ctx, x, y, color) {
  A.star(ctx, x, y, 24, color);
  A.circ(ctx, x, y, 5, '#fff3d6');
  for (let i = 0; i < 5; i++) {
    const ang = -Math.PI / 2 + i * Math.PI * 2 / 5;
    A.circ(ctx, x + Math.cos(ang) * 14, y + Math.sin(ang) * 14, 3, '#fff3d6');
  }
}

function drawOctopus(ctx, x, y, v) {
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath(); ctx.moveTo(x + i * 17, y + 30);
    ctx.bezierCurveTo(x + i * 22, y + 54, x + i * 12, y + 62, x + i * 20, y + 76);
    ctx.strokeStyle = '#e8649e'; ctx.lineWidth = 13; ctx.lineCap = 'round'; ctx.stroke();
  }
  ctx.beginPath(); ctx.arc(x, y + 6, 42, Math.PI, 0); ctx.closePath();
  ctx.fillStyle = '#f27bb0'; ctx.fill();
  A.ell(ctx, x - 14, y - 20, 15, 10, 'rgba(255,255,255,.5)', -0.4);
  const spot = A.pick(v, '#c94f86', '#ffd23e');
  for (const [dx, dy] of [[-26, -16], [24, -22], [2, -34], [-8, -6]]) A.circ(ctx, x + dx, y + dy, 6, spot);
  A.circ(ctx, x - 14, y + 8, 5.5, '#10233d');
  A.circ(ctx, x + 14, y + 8, 5.5, '#10233d');
  A.circ(ctx, x - 12, y + 6, 2, '#ffffff');
  A.circ(ctx, x + 16, y + 6, 2, '#ffffff');
  A.arc(ctx, x, y + 14, 9, 0.3, Math.PI - 0.3, '#8e2a56', 3);
  A.ell(ctx, x - 26, y + 16, 8, 5, 'rgba(255,120,170,.8)');
  A.ell(ctx, x + 26, y + 16, 8, 5, 'rgba(255,120,170,.8)');
}

function drawCoralBranch(ctx, x, y, s, main, tip) {
  const branches = [[0, 0, -6, -96], [-6, -60, -44, -116], [-4, -78, 34, -128], [-20, -96, -58, -140], [16, -104, 52, -146], [0, -96, -2, -158]];
  for (const [x1, y1, x2, y2] of branches) {
    A.line(ctx, x + x1 * s, y + y1 * s, x + x2 * s, y + y2 * s, main, 15 * s);
    A.circ(ctx, x + x2 * s, y + y2 * s, 9 * s, tip);
  }
  A.ell(ctx, x, y + 4, 44 * s, 13 * s, main);
}

function drawFanCoral(ctx, x, y, s, color) {
  ctx.save(); ctx.globalAlpha = 0.9;
  ctx.beginPath(); ctx.moveTo(x, y);
  ctx.arc(x, y, 62 * s, Math.PI * 1.08, Math.PI * 1.92); ctx.closePath();
  ctx.fillStyle = color; ctx.fill();
  ctx.restore();
  for (let i = 0; i < 7; i++) {
    const ang = Math.PI * (1.12 + i * 0.127);
    A.line(ctx, x, y, x + Math.cos(ang) * 60 * s, y + Math.sin(ang) * 60 * s, 'rgba(255,255,255,.55)', 2.6);
  }
}

function drawTubeSponges(ctx, x, y, colors) {
  colors.forEach((c, i) => {
    const tx = x + (i - 1) * 26, h = 44 + (i % 2) * 22;
    A.rrect(ctx, tx - 11, y - h, 22, h, 9, c);
    A.ell(ctx, tx, y - h + 3, 11, 5, 'rgba(16,35,61,.65)');
  });
}

function drawAnemone(ctx, x, y, color) {
  A.ell(ctx, x, y + 8, 30, 12, '#7a4a9e');
  for (let i = -4; i <= 4; i++) {
    ctx.beginPath(); ctx.moveTo(x + i * 6, y + 4);
    ctx.quadraticCurveTo(x + i * 9, y - 18, x + i * 11, y - 30 - Math.abs(4 - Math.abs(i)) * 3);
    ctx.strokeStyle = color; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.stroke();
    A.circ(ctx, x + i * 11, y - 32 - Math.abs(4 - Math.abs(i)) * 3, 4.4, '#ffffff');
  }
}

function drawBubble(ctx, x, y, r) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(210,245,255,.28)'; ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 2; ctx.stroke();
  A.circ(ctx, x - r * 0.35, y - r * 0.35, r * 0.28, 'rgba(255,255,255,.9)');
}

registerScene({
  id: 'reef', name: 'Coral Reef', sub: 'Treasure under the waves',
  diffs: [
    { x: 104 / 800, y: 440 / 600, r: 0.065, label: 'Coral colour' },
    { x: 430 / 800, y: 246 / 600, r: 0.055, label: 'Odd fish out' },
    { x: 668 / 800, y: 150 / 600, r: 0.06, label: 'Jellyfish glow' },
    { x: 246 / 800, y: 192 / 600, r: 0.07, label: 'Turtle spots' },
    { x: 424 / 800, y: 505 / 600, r: 0.065, label: 'Treasure lid' },
    { x: 150 / 800, y: 540 / 600, r: 0.06, label: 'Hidden pearl' },
    { x: 316 / 800, y: 566 / 600, r: 0.05, label: 'Starfish' },
    { x: 624 / 800, y: 462 / 600, r: 0.06, label: 'Octopus spots' },
    { x: 548 / 800, y: 352 / 600, r: 0.05, label: 'Big bubble' },
    { x: 738 / 800, y: 518 / 600, r: 0.055, label: 'Anemone bloom' },
  ],
  draw: drawCoralReef,
});
