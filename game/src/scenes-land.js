// Landmark worlds: Kyoto Garden and Alpine Village.
'use strict';

function drawKyotoGarden(ctx, v, t) {
  A.sky(ctx, [[0, '#7ec8f7'], [0.45, '#bfe9ff'], [0.75, '#ffe9d2'], [1, '#fff3d6']]);
  // Difference 1: the pale morning disc turns rose on the right.
  A.sun(ctx, 128, 104, 38, A.pick(v, '#fff3c9', '#ff9ec4'), 'rgba(255,220,170,.7)');
  A.cloud(ctx, 330, 76, 0.85, 'rgba(255,255,255,.95)');
  A.cloud(ctx, 612, 58, 0.7, 'rgba(255,255,255,.92)');
  A.bird(ctx, 452, 118, 0.85, '#3a4a7a', t * 3);
  A.bird(ctx, 500, 140, 0.7, '#3a4a7a', t * 3 + 1.2);
  // Layered mountains with a snow cap.
  A.poly(ctx, [[0, 360], [130, 210], [270, 330], [400, 196], [560, 340], [680, 240], [800, 350], [800, 420], [0, 420]], '#7a9ec9');
  A.poly(ctx, [[372, 226], [400, 196], [430, 228], [414, 220], [400, 232], [386, 219]], '#ffffff');
  A.poly(ctx, [[0, 420], [0, 340], [170, 300], [360, 372], [560, 316], [800, 386], [800, 440], [0, 440]], '#4e9e6e');
  // Five-tier pagoda — Difference 2: its golden finial becomes a red orb.
  drawPagoda(ctx, 618, 428, v);
  // Tea house with a noren curtain.
  A.rrect(ctx, 66, 356, 150, 84, 6, '#fff1dc');
  A.poly(ctx, [[52, 362], [230, 362], [196, 322], [86, 322]], '#8a4a3a');
  A.rect(ctx, 82, 322, 118, 10, '#6e3a2e');
  A.windowGrid(ctx, 84, 378, 3, 1, 38, 0, 26, 34, '#ffe29a', '#5b7a9e', [1, 0, 1]);
  A.rect(ctx, 176, 392, 26, 48, '#5b3a29');
  // Difference 3: the tea-house sign swaps its character.
  A.rrect(ctx, 90, 326, 56, 38, 6, '#2e4a3a');
  A.text(ctx, A.pick(v, '茶', '花'), 118, 346, 27, '#ffe29a');
  // Torii gate — Difference 4: vermilion left, indigo right.
  drawTorii(ctx, 330, 452, A.pick(v, '#e83e3e', '#3a4ac9'));
  // Garden ground, path and pond.
  A.vgrad(ctx, 0, 428, PW, 172, [[0, '#57b96e'], [1, '#2e7d46']]);
  A.poly(ctx, [[300, 600], [356, 452], [404, 452], [486, 600]], '#e8d9b0');
  for (let i = 0; i < 6; i++) A.ell(ctx, 386 + (i % 2) * 26 - 12, 472 + i * 22, 24, 8, '#d9c48f');
  A.ell(ctx, 596, 526, 188, 62, '#3fb9d9');
  A.ell(ctx, 596, 518, 172, 52, '#5fd0ec');
  for (let i = 0; i < 12; i++) {
    const x = 462 + (i * 83) % 270, y = 492 + (i * 29) % 58;
    A.line(ctx, x, y, x + 26, y, 'rgba(255,255,255,' + (0.35 + 0.25 * Math.sin(t * 2.4 + i)).toFixed(2) + ')', 3);
  }
  // Arched bridge over the pond.
  ctx.beginPath(); ctx.arc(596, 560, 128, Math.PI * 1.14, Math.PI * 1.86);
  ctx.strokeStyle = '#c94f30'; ctx.lineWidth = 17; ctx.stroke();
  ctx.beginPath(); ctx.arc(596, 560, 146, Math.PI * 1.16, Math.PI * 1.84);
  ctx.strokeStyle = '#e8641e'; ctx.lineWidth = 6; ctx.stroke();
  for (let i = 0; i < 7; i++) {
    const ang = Math.PI * (1.2 + i * 0.1);
    A.line(ctx, 596 + Math.cos(ang) * 128, 560 + Math.sin(ang) * 128,
      596 + Math.cos(ang) * 148, 560 + Math.sin(ang) * 148, '#8a3a20', 6);
  }
  // Koi — Difference 5: a golden koi joins the pond on the right.
  drawKoi(ctx, 512, 540, '#ff8a3c', 1);
  drawKoi(ctx, 664, 556, '#ffffff', -1);
  if (v === 1) drawKoi(ctx, 588, 566, '#ffd23e', 1);
  // Lily pads and lotus.
  for (const [x, y] of [[478, 508], [700, 512], [640, 492]]) {
    A.ell(ctx, x, y, 24, 10, '#2e9e5b');
    A.tri(ctx, x, y, x + 24, y - 4, x + 20, y + 7, '#5fd0ec');
  }
  // Difference 6: the lotus blooms pink left, white right.
  drawLotus(ctx, 700, 500, A.pick(v, '#ff8ac2', '#ffffff'));
  // Cherry trees — Difference 7: one canopy turns peach on the right.
  A.roundTree(ctx, 96, 486, 1.25, '#5b3a29', '#ffb3d9', '#ff8ac2', '#ffffff');
  A.roundTree(ctx, 742, 470, 1.1, '#5b3a29', A.pick(v, '#ffb3d9', '#ffb37a'), A.pick(v, '#ff8ac2', '#ff9a5c'), '#ffffff');
  A.roundTree(ctx, 452, 452, 0.8, '#5b3a29', '#ffc9e2', '#ff9ec4', null);
  // Falling petals.
  const rnd = seededRandom(2026);
  for (let i = 0; i < 34; i++) {
    const x = (rnd() * PW + t * (12 + rnd() * 16)) % PW;
    const y = (rnd() * 430 + t * (16 + rnd() * 22)) % 470 + 40;
    A.ell(ctx, x, y, 6, 3.6, 'rgba(255,179,217,.9)', rnd() * 3);
  }
  // Stone lanterns — Difference 8: the path lantern is lit only on the left.
  drawStoneLantern(ctx, 282, 540, v === 0);
  drawStoneLantern(ctx, 500, 470, true);
  // Visitor with umbrella — Difference 9: umbrella colour changes.
  A.person(ctx, 392, 556, 1, '#3a6ea8', '#2e3448', '#f2b183', null);
  ctx.beginPath(); ctx.arc(392, 486, 44, Math.PI, 0); ctx.closePath();
  ctx.fillStyle = A.pick(v, '#e83e5c', '#12b5a5'); ctx.fill();
  for (let i = -2; i <= 2; i++) A.line(ctx, 392, 486, 392 + i * 21, 486 - Math.sqrt(44 * 44 - (i * 21) ** 2), 'rgba(255,255,255,.65)', 2.4);
  A.line(ctx, 392, 486, 392, 442, '#5b3a29', 4);
  // Bamboo fence — Difference 10: one extra stalk on the right.
  for (let i = 0; i < 9; i++) {
    const x = 24 + i * 17;
    A.rrect(ctx, x, 470 - (i % 3) * 8, 11, 96 + (i % 3) * 8, 5, i % 2 ? '#57b96e' : '#3f9e57');
    A.line(ctx, x, 500, x + 11, 500, '#2e7d46', 3);
    A.line(ctx, x, 534, x + 11, 534, '#2e7d46', 3);
  }
  if (v === 1) {
    A.rrect(ctx, 178, 454, 11, 112, 5, '#57b96e');
    A.line(ctx, 178, 492, 189, 492, '#2e7d46', 3);
    A.line(ctx, 178, 528, 189, 528, '#2e7d46', 3);
  }
  A.flowers(ctx, 5150, 26, 520, 66, ['#ff8ac2', '#ffffff', '#ffd23e', '#c9a8ff']);
}

function drawPagoda(ctx, x, baseY, v) {
  const tiers = 5;
  for (let i = 0; i < tiers; i++) {
    const w = 118 - i * 17, y = baseY - i * 52;
    A.rrect(ctx, x - w / 2 + 12, y - 40, w - 24, 42, 4, i % 2 ? '#fff1dc' : '#ffe3c2');
    A.windowGrid(ctx, x - 16, y - 30, 2, 1, 20, 0, 12, 16, '#ffe29a', '#5b3a29', [1, 1]);
    A.poly(ctx, [[x - w / 2 - 12, y - 38], [x + w / 2 + 12, y - 38], [x + w / 2 - 14, y - 62], [x - w / 2 + 14, y - 62]], '#3a4a6e');
    A.poly(ctx, [[x - w / 2 - 12, y - 38], [x + w / 2 + 12, y - 38], [x + w / 2 + 2, y - 46], [x - w / 2 - 2, y - 46]], '#2e3a57');
  }
  const topY = baseY - tiers * 52 - 58;
  A.line(ctx, x, topY + 26, x, topY - 16, '#8a5a00', 5);
  A.circ(ctx, x, topY - 24, 11, A.pick(v, '#ffd23e', '#e83e3e'));
  A.sparkle(ctx, x + 14, topY - 34, 7, '#fff3c9');
}

function drawTorii(ctx, x, baseY, color) {
  A.rrect(ctx, x - 64, baseY - 168, 128, 17, 7, color);
  A.rrect(ctx, x - 50, baseY - 128, 100, 12, 5, color);
  A.rrect(ctx, x - 46, baseY - 168, 17, 168, 6, color);
  A.rrect(ctx, x + 29, baseY - 168, 17, 168, 6, color);
  A.rrect(ctx, x - 7, baseY - 150, 14, 34, 4, color);
  A.rect(ctx, x - 52, baseY - 14, 28, 14, '#5b4a3a');
  A.rect(ctx, x + 24, baseY - 14, 28, 14, '#5b4a3a');
}

function drawKoi(ctx, x, y, color, dir) {
  ctx.save(); ctx.translate(x, y); ctx.scale(dir, 1);
  A.tri(ctx, -24, 0, -40, -11, -40, 11, color);
  A.ell(ctx, 0, 0, 27, 11, color);
  A.circ(ctx, -6, -3, 6, 'rgba(232,62,62,.75)');
  A.circ(ctx, 10, 3, 5, 'rgba(232,62,62,.6)');
  A.circ(ctx, 18, -3, 3, '#10233d');
  ctx.restore();
}

function drawLotus(ctx, x, y, color) {
  for (const [dx, rot] of [[-14, -0.6], [0, 0], [14, 0.6]]) {
    ctx.save(); ctx.translate(x + dx, y); ctx.rotate(rot);
    A.ell(ctx, 0, -9, 8, 15, color);
    ctx.restore();
  }
  A.circ(ctx, x, y - 4, 5, '#ffd23e');
}

function drawStoneLantern(ctx, x, y, lit) {
  A.rrect(ctx, x - 16, y - 8, 32, 10, 3, '#8a93a8');
  A.rect(ctx, x - 6, y - 44, 12, 38, '#9aa5ba');
  A.rrect(ctx, x - 17, y - 72, 34, 30, 5, '#8a93a8');
  A.rrect(ctx, x - 10, y - 65, 20, 16, 3, lit ? '#ffe29a' : '#4a5568');
  if (lit) A.glow(ctx, x, y - 57, 42, 'rgba(255,214,110,.7)');
  A.poly(ctx, [[x - 24, y - 72], [x + 24, y - 72], [x + 12, y - 90], [x - 12, y - 90]], '#6e7a90');
  A.circ(ctx, x, y - 96, 6, '#8a93a8');
}

registerScene({
  id: 'kyoto', name: 'Kyoto Garden', sub: 'Pagoda, pond and petals',
  diffs: [
    { x: 128 / 800, y: 104 / 600, r: 0.06, label: 'Morning disc' },
    { x: 618 / 800, y: 90 / 600, r: 0.05, label: 'Pagoda finial' },
    { x: 118 / 800, y: 346 / 600, r: 0.05, label: 'Tea-house sign' },
    { x: 330 / 800, y: 368 / 600, r: 0.065, label: 'Torii colour' },
    { x: 588 / 800, y: 566 / 600, r: 0.055, label: 'Golden koi' },
    { x: 700 / 800, y: 500 / 600, r: 0.05, label: 'Lotus bloom' },
    { x: 742 / 800, y: 392 / 600, r: 0.07, label: 'Blossom canopy' },
    { x: 282 / 800, y: 486 / 600, r: 0.055, label: 'Stone lantern' },
    { x: 392 / 800, y: 470 / 600, r: 0.06, label: 'Umbrella colour' },
    { x: 184 / 800, y: 510 / 600, r: 0.05, label: 'Bamboo stalk' },
  ],
  draw: drawKyotoGarden,
});

function drawAlpineVillage(ctx, v, t) {
  A.sky(ctx, [[0, '#4a90d9'], [0.5, '#9fd8f7'], [0.8, '#e3f4ff'], [1, '#ffffff']]);
  A.sun(ctx, 96, 88, 34, '#fff3c9', 'rgba(255,240,190,.75)');
  A.cloud(ctx, 300, 70, 0.9, 'rgba(255,255,255,.96)');
  A.cloud(ctx, 590, 96, 0.75, 'rgba(255,255,255,.94)');
  // Peaks.
  A.poly(ctx, [[-30, 400], [150, 130], [330, 400]], '#6e8fc0');
  A.poly(ctx, [[104, 196], [150, 130], [198, 198], [172, 182], [150, 202], [128, 180]], '#ffffff');
  A.poly(ctx, [[210, 400], [430, 96], [650, 400]], '#5b7fb5');
  A.poly(ctx, [[368, 182], [430, 96], [494, 184], [458, 162], [430, 192], [402, 160]], '#ffffff');
  A.poly(ctx, [[540, 400], [700, 170], [830, 400]], '#7a9ec9');
  A.poly(ctx, [[662, 224], [700, 170], [740, 226], [718, 210], [700, 230], [682, 208]], '#ffffff');
  // Cable-car line — Difference 1: the gondola is red left, teal right.
  A.line(ctx, 60, 150, 760, 250, 'rgba(40,50,80,.65)', 2.6);
  A.line(ctx, 60, 162, 760, 262, 'rgba(40,50,80,.4)', 2);
  const gx = 520, gy = 216;
  A.line(ctx, gx, gy - 26, gx, gy, '#2e3448', 5);
  A.rrect(ctx, gx - 34, gy, 68, 48, 10, A.pick(v, '#e83e3e', '#12b5a5'));
  A.rrect(ctx, gx - 26, gy + 8, 52, 22, 5, '#cfeeff');
  A.line(ctx, gx, gy + 8, gx, gy + 30, 'rgba(40,50,80,.5)', 3);
  // Snowy ground and frozen lake.
  A.vgrad(ctx, 0, 392, PW, 208, [[0, '#ffffff'], [1, '#cfe4f7']]);
  A.ell(ctx, 560, 536, 230, 56, '#a8dcf7');
  A.ell(ctx, 560, 528, 208, 46, '#c4ecff');
  for (let i = 0; i < 8; i++) {
    A.line(ctx, 400 + i * 42, 516 + (i % 3) * 16, 436 + i * 42, 510 + (i % 3) * 16, 'rgba(255,255,255,.85)', 3);
  }
  // Pine forest edges.
  const pines = [[36, 470, 1.15], [84, 492, 0.95], [756, 478, 1.1], [712, 500, 0.9], [150, 452, 0.8], [664, 448, 0.78]];
  for (const [x, y, s] of pines) A.pine(ctx, x, y, s, '#1f6e4a', '#2e9e63', true);
  // Chalets — Difference 2: shutters on the big chalet change colour.
  drawChalet(ctx, 196, 486, 1.12, '#a87344', '#7a3b2e', A.pick(v, '#2e9e63', '#e83e5c'));
  drawChalet(ctx, 372, 462, 0.88, '#c98d4e', '#5b4a8e', '#3a6ea8');
  // Difference 3: chimney smoke puffs — three left, two right.
  drawSmoke(ctx, 252, 368, v === 0 ? 3 : 2, t);
  drawSmoke(ctx, 404, 372, 2, t + 2);
  // Church with clock — Difference 4: the clock shows a different hour.
  drawChurch(ctx, 96, 500, v);
  // Skaters on the lake — Difference 5: one skater's dress changes colour.
  drawSkater(ctx, 500, 548, A.pick(v, '#ff5c7a', '#8e2de2'));
  drawSkater(ctx, 616, 532, '#2fb9e8');
  // Snowman — Difference 6: scarf colour; Difference 7: carrot nose flips side.
  drawSnowman(ctx, 316, 566, v);
  // Deer — Difference 8: antlers only on the left.
  drawDeer(ctx, 700, 500, v === 0);
  // Sled and gifts — Difference 9: gift ribbon colour.
  A.poly(ctx, [[150, 566], [226, 566], [240, 552], [252, 552], [238, 574], [158, 578]], '#c94f30');
  A.line(ctx, 168, 578, 168, 560, '#8a3a20', 5);
  A.line(ctx, 216, 578, 216, 560, '#8a3a20', 5);
  A.rrect(ctx, 172, 532, 34, 30, 4, '#2e9e63');
  A.rect(ctx, 185, 532, 8, 30, A.pick(v, '#ffd23e', '#ff5c7a'));
  A.rect(ctx, 172, 543, 34, 7, A.pick(v, '#ffd23e', '#ff5c7a'));
  A.rrect(ctx, 208, 542, 26, 22, 4, '#8e2de2');
  A.rect(ctx, 218, 542, 6, 22, '#ffd23e');
  // Flag on the village pole — Difference 10: flag colour.
  A.line(ctx, 452, 500, 452, 404, '#5b3a29', 6);
  ctx.beginPath(); ctx.moveTo(452, 406);
  ctx.quadraticCurveTo(482, 398 + Math.sin(t * 4) * 3, 506, 408);
  ctx.quadraticCurveTo(482, 420, 452, 428); ctx.closePath();
  ctx.fillStyle = A.pick(v, '#e83e3e', '#2fb9e8'); ctx.fill();
  A.circ(ctx, 452, 402, 6, '#ffd23e');
  // Falling snow.
  const rnd = seededRandom(1212);
  for (let i = 0; i < 70; i++) {
    const x = (rnd() * PW + Math.sin(t + i) * 8 + PW) % PW;
    const y = (rnd() * PH + t * (18 + rnd() * 26)) % PH;
    A.circ(ctx, x, y, 2 + rnd() * 2.6, 'rgba(255,255,255,.92)');
  }
  A.sparkle(ctx, 250, 520, 7, '#ffffff');
  A.sparkle(ctx, 660, 570, 6, '#ffffff');
}

function drawChalet(ctx, x, baseY, s, wall, roof, shutter) {
  A.rrect(ctx, x - 62 * s, baseY - 86 * s, 124 * s, 86 * s, 6, wall);
  for (let i = 0; i < 4; i++) A.line(ctx, x - 62 * s, baseY - (20 + i * 20) * s, x + 62 * s, baseY - (20 + i * 20) * s, 'rgba(90,55,25,.4)', 3);
  A.poly(ctx, [[x - 80 * s, baseY - 84 * s], [x + 80 * s, baseY - 84 * s], [x + 44 * s, baseY - 132 * s], [x - 44 * s, baseY - 132 * s]], roof);
  A.poly(ctx, [[x - 80 * s, baseY - 84 * s], [x + 80 * s, baseY - 84 * s], [x + 68 * s, baseY - 96 * s], [x - 68 * s, baseY - 96 * s]], '#ffffff');
  A.rect(ctx, x + 34 * s, baseY - 128 * s, 16 * s, 30 * s, '#8a93a8');
  for (const dx of [-38, 38]) {
    A.rrect(ctx, x + (dx - 13) * s, baseY - 66 * s, 26 * s, 30 * s, 3, '#ffe29a');
    A.rrect(ctx, x + (dx - 24) * s, baseY - 66 * s, 9 * s, 30 * s, 2, shutter);
    A.rrect(ctx, x + (dx + 15) * s, baseY - 66 * s, 9 * s, 30 * s, 2, shutter);
    A.line(ctx, x + dx * s, baseY - 66 * s, x + dx * s, baseY - 36 * s, '#8a5a34', 3);
  }
  A.rrect(ctx, x - 14 * s, baseY - 44 * s, 28 * s, 44 * s, 10 * s, '#5b3a29');
  A.circ(ctx, x + 8 * s, baseY - 22 * s, 3.4 * s, '#ffd23e');
  A.rrect(ctx, x - 52 * s, baseY - 34 * s, 104 * s, 8 * s, 3, '#7a4a26');
  for (let i = 0; i < 5; i++) A.circ(ctx, x + (-40 + i * 20) * s, baseY - 38 * s, 5 * s, ['#ff5c7a', '#ffd23e', '#ff8ac2'][i % 3]);
}

function drawSmoke(ctx, x, y, puffs, t) {
  for (let i = 0; i < puffs; i++) {
    const drift = Math.sin(t * 1.3 + i * 1.8) * 5;
    A.circ(ctx, x + i * 13 + drift, y - i * 24, 11 + i * 5, 'rgba(255,255,255,.88)');
  }
}

function drawChurch(ctx, x, baseY, v) {
  A.rrect(ctx, x - 44, baseY - 92, 88, 92, 5, '#fff6e8');
  A.poly(ctx, [[x - 54, baseY - 90], [x + 54, baseY - 90], [x, baseY - 132]], '#8a4a6e');
  A.rrect(ctx, x - 22, baseY - 196, 44, 108, 5, '#fff1dc');
  A.poly(ctx, [[x - 32, baseY - 194], [x + 32, baseY - 194], [x, baseY - 252]], '#3a6ea8');
  A.line(ctx, x, baseY - 252, x, baseY - 272, '#ffd23e', 5);
  A.line(ctx, x - 10, baseY - 264, x + 10, baseY - 264, '#ffd23e', 5);
  A.circ(ctx, x, baseY - 162, 19, '#ffffff');
  ctx.beginPath(); ctx.arc(x, baseY - 162, 19, 0, Math.PI * 2);
  ctx.strokeStyle = '#3a4460'; ctx.lineWidth = 4; ctx.stroke();
  // Hands: four o'clock on the left, nine o'clock on the right.
  A.line(ctx, x, baseY - 162, x, baseY - 178, '#2e3448', 5.5);
  if (v === 0) A.line(ctx, x, baseY - 162, x + 13, baseY - 152, '#2e3448', 5.5);
  else A.line(ctx, x, baseY - 162, x - 15, baseY - 162, '#2e3448', 5.5);
  A.circ(ctx, x, baseY - 162, 3.4, '#e83e3e');
  A.rrect(ctx, x - 13, baseY - 128, 26, 36, 12, '#7ec8f7');
  A.rrect(ctx, x - 15, baseY - 52, 30, 52, 13, '#5b3a29');
  A.windowGrid(ctx, x - 34, baseY - 74, 1, 1, 0, 0, 16, 26, '#ffe29a', '#5b7a9e', [1]);
  A.windowGrid(ctx, x + 20, baseY - 74, 1, 1, 0, 0, 16, 26, '#ffe29a', '#5b7a9e', [1]);
}

function drawSkater(ctx, x, y, dress) {
  A.ell(ctx, x, y + 16, 34, 6, 'rgba(255,255,255,.7)');
  A.line(ctx, x, y - 16, x - 18, y + 12, '#2e3448', 6);
  A.line(ctx, x, y - 16, x + 24, y + 4, '#2e3448', 6);
  A.line(ctx, x - 26, y + 15, x - 8, y + 15, '#8a93a8', 3);
  A.line(ctx, x + 18, y + 8, x + 34, y + 8, '#8a93a8', 3);
  A.poly(ctx, [[x - 13, y - 44], [x + 13, y - 44], [x + 20, y - 12], [x - 20, y - 12]], dress);
  A.line(ctx, x - 10, y - 40, x - 30, y - 56, dress, 6);
  A.line(ctx, x + 10, y - 40, x + 30, y - 30, dress, 6);
  A.circ(ctx, x, y - 56, 10, '#f2b183');
  A.arc(ctx, x, y - 58, 11, Math.PI, Math.PI * 2, '#5b3a29', 7);
  A.circ(ctx, x + 9, y - 66, 5, '#5b3a29');
}

function drawSnowman(ctx, x, y, v) {
  A.ell(ctx, x, y + 6, 52, 10, 'rgba(160,200,235,.6)');
  A.circ(ctx, x, y - 26, 34, '#ffffff');
  A.circ(ctx, x, y - 78, 25, '#ffffff');
  A.circ(ctx, x, y - 118, 18, '#ffffff');
  A.circ(ctx, x - 6, y - 124, 3, '#2e3448');
  A.circ(ctx, x + 6, y - 124, 3, '#2e3448');
  if (v === 0) A.tri(ctx, x + 2, y - 118, x + 30, y - 113, x + 2, y - 110, '#ff8a3c');
  else A.tri(ctx, x - 2, y - 118, x - 30, y - 113, x - 2, y - 110, '#ff8a3c');
  A.arc(ctx, x, y - 112, 9, 0.3, Math.PI - 0.3, '#2e3448', 2.6);
  A.rrect(ctx, x - 19, y - 146, 38, 9, 4, '#2e3448');
  A.rrect(ctx, x - 13, y - 168, 26, 24, 4, '#2e3448');
  A.rect(ctx, x - 13, y - 150, 26, 7, '#e83e3e');
  const scarf = A.pick(v, '#e83e3e', '#2fb9e8');
  A.rrect(ctx, x - 20, y - 104, 40, 13, 6, scarf);
  A.rrect(ctx, x + 8, y - 96, 13, 34, 5, scarf);
  A.line(ctx, x + 10, y - 66, x + 19, y - 66, '#ffffff', 3);
  A.circ(ctx, x, y - 80, 4, '#2e3448');
  A.circ(ctx, x, y - 62, 4, '#2e3448');
  A.line(ctx, x - 22, y - 84, x - 56, y - 106, '#7a4a26', 5);
  A.line(ctx, x + 22, y - 84, x + 54, y - 98, '#7a4a26', 5);
}

function drawDeer(ctx, x, y, antlers) {
  A.ell(ctx, x, y - 44, 44, 26, '#b5763f');
  A.ell(ctx, x - 6, y - 38, 30, 17, '#d99a5b');
  for (const dx of [-30, -16, 22, 36]) {
    A.line(ctx, x + dx, y - 28, x + dx - 3, y + 8, '#9a6234', 7);
    A.rect(ctx, x + dx - 8, y + 6, 12, 6, '#5b3a29');
  }
  A.poly(ctx, [[x + 34, y - 58], [x + 52, y - 88], [x + 66, y - 82], [x + 50, y - 48]], '#b5763f');
  A.ell(ctx, x + 62, y - 88, 17, 12, '#c98a4e', -0.4);
  A.circ(ctx, x + 76, y - 84, 5, '#e83e3e');
  A.circ(ctx, x + 60, y - 94, 3.6, '#2e2015');
  A.ell(ctx, x + 48, y - 100, 10, 5, '#d99a5b', -0.7);
  if (antlers) {
    for (const s of [-1, 1]) {
      A.line(ctx, x + 54 + s * 4, y - 100, x + 46 + s * 14, y - 132, '#7a4a26', 5);
      A.line(ctx, x + 50 + s * 9, y - 118, x + 38 + s * 16, y - 128, '#7a4a26', 4);
      A.line(ctx, x + 47 + s * 12, y - 128, x + 52 + s * 20, y - 142, '#7a4a26', 4);
    }
  }
  A.tri(ctx, x - 44, y - 58, x - 58, y - 44, x - 42, y - 36, '#ffffff');
  for (const [dx, dy] of [[-24, -52], [2, -58], [20, -46]]) A.circ(ctx, x + dx, y + dy, 5, 'rgba(255,255,255,.8)');
}

registerScene({
  id: 'alpine', name: 'Alpine Village', sub: 'Chalets, church and ice lake',
  diffs: [
    { x: 520 / 800, y: 240 / 600, r: 0.06, label: 'Gondola colour' },
    { x: 158 / 800, y: 436 / 600, r: 0.06, label: 'Chalet shutters' },
    { x: 278 / 800, y: 330 / 600, r: 0.055, label: 'Smoke puffs' },
    { x: 96 / 800, y: 338 / 600, r: 0.05, label: 'Church clock' },
    { x: 500 / 800, y: 520 / 600, r: 0.055, label: 'Skater dress' },
    { x: 316 / 800, y: 472 / 600, r: 0.055, label: 'Snowman scarf' },
    { x: 316 / 800, y: 452 / 600, r: 0.05, label: 'Carrot nose' },
    { x: 700 / 800, y: 382 / 600, r: 0.06, label: 'Deer antlers' },
    { x: 189 / 800, y: 547 / 600, r: 0.05, label: 'Gift ribbon' },
    { x: 480 / 800, y: 414 / 600, r: 0.055, label: 'Village flag' },
  ],
  draw: drawAlpineVillage,
});
