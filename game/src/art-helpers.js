// Shared procedural-art toolkit for every Twin Worlds scene.
// All scenes draw in an 800x600 panel space and receive (ctx, variant, t):
// variant 0 is the left world, variant 1 the right world, t is seconds.
'use strict';

const SCENES = [];
const PW = 800, PH = 600;

function registerScene(scene) { SCENES.push(scene); }

// Deterministic scatter so both panels agree pixel for pixel.
function seededRandom(seed) {
  let s = seed >>> 0;
  return function next() {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

const A = {
  // pick(variant, leftValue, rightValue) — the heart of every difference.
  pick(variant, left, right) { return variant === 0 ? left : right; },

  sky(ctx, stops) {
    const g = ctx.createLinearGradient(0, 0, 0, PH);
    for (const [at, color] of stops) g.addColorStop(at, color);
    ctx.fillStyle = g; ctx.fillRect(0, 0, PW, PH);
  },
  vgrad(ctx, x, y, w, h, stops) {
    const g = ctx.createLinearGradient(0, y, 0, y + h);
    for (const [at, color] of stops) g.addColorStop(at, color);
    ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
    return g;
  },
  rect(ctx, x, y, w, h, color) { ctx.fillStyle = color; ctx.fillRect(x, y, w, h); },
  rrect(ctx, x, y, w, h, r, color) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath(); ctx.fillStyle = color; ctx.fill();
  },
  circ(ctx, x, y, r, color) {
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = color; ctx.fill();
  },
  ell(ctx, x, y, rx, ry, color, rot) {
    ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot || 0, 0, Math.PI * 2);
    ctx.fillStyle = color; ctx.fill();
  },
  tri(ctx, x1, y1, x2, y2, x3, y3, color) {
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x3, y3);
    ctx.closePath(); ctx.fillStyle = color; ctx.fill();
  },
  poly(ctx, points, color) {
    ctx.beginPath(); ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.closePath(); ctx.fillStyle = color; ctx.fill();
  },
  line(ctx, x1, y1, x2, y2, color, width) {
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
    ctx.strokeStyle = color; ctx.lineWidth = width || 3; ctx.lineCap = 'round'; ctx.stroke();
  },
  arc(ctx, x, y, r, a0, a1, color, width) {
    ctx.beginPath(); ctx.arc(x, y, r, a0, a1);
    ctx.strokeStyle = color; ctx.lineWidth = width || 3; ctx.lineCap = 'round'; ctx.stroke();
  },
  text(ctx, str, x, y, size, color, align, weight) {
    ctx.fillStyle = color;
    ctx.font = (weight || 800) + ' ' + size + 'px "Trebuchet MS", Verdana, sans-serif';
    ctx.textAlign = align || 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(str, x, y);
  },
  glow(ctx, x, y, r, color) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color); g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  },
  sun(ctx, x, y, r, core, halo) {
    A.glow(ctx, x, y, r * 3.1, halo);
    A.circ(ctx, x, y, r, core);
    A.circ(ctx, x - r * 0.28, y - r * 0.3, r * 0.55, 'rgba(255,255,255,.55)');
  },
  cloud(ctx, x, y, s, color) {
    ctx.fillStyle = color;
    for (const [dx, dy, r] of [[0, 0, 26], [-30, 6, 19], [30, 6, 20], [-12, -10, 18], [14, -8, 16]]) {
      ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, r * s, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillRect(x - 46 * s, y, 92 * s, 14 * s);
  },
  bird(ctx, x, y, s, color, flap) {
    const lift = Math.sin(flap) * 5 * s;
    ctx.beginPath();
    ctx.moveTo(x - 16 * s, y - lift);
    ctx.quadraticCurveTo(x - 6 * s, y - 9 * s, x, y);
    ctx.quadraticCurveTo(x + 6 * s, y - 9 * s, x + 16 * s, y - lift);
    ctx.strokeStyle = color; ctx.lineWidth = 3.2 * s; ctx.lineCap = 'round'; ctx.stroke();
  },
  star(ctx, x, y, r, color) {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const ang = -Math.PI / 2 + i * Math.PI / 5;
      const rad = i % 2 === 0 ? r : r * 0.45;
      const px = x + Math.cos(ang) * rad, py = y + Math.sin(ang) * rad;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath(); ctx.fillStyle = color; ctx.fill();
  },
  sparkle(ctx, x, y, r, color) {
    ctx.beginPath();
    ctx.moveTo(x, y - r); ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.quadraticCurveTo(x, y, x, y + r); ctx.quadraticCurveTo(x, y, x - r, y);
    ctx.quadraticCurveTo(x, y, x, y - r);
    ctx.fillStyle = color; ctx.fill();
  },
  pine(ctx, x, y, s, dark, light, snow) {
    A.rect(ctx, x - 4 * s, y - 14 * s, 8 * s, 16 * s, '#6b4226');
    for (let i = 0; i < 3; i++) {
      const w = (46 - i * 11) * s, top = y - (86 - i * 24) * s;
      A.tri(ctx, x - w / 2, top + 34 * s, x + w / 2, top + 34 * s, x, top, i % 2 ? light : dark);
      if (snow) A.tri(ctx, x - w * 0.22, top + 15 * s, x + w * 0.22, top + 15 * s, x, top, '#ffffff');
    }
  },
  roundTree(ctx, x, y, s, trunk, leafA, leafB, fruit) {
    A.poly(ctx, [[x - 6 * s, y], [x + 6 * s, y], [x + 3 * s, y - 44 * s], [x - 3 * s, y - 44 * s]], trunk);
    A.line(ctx, x, y - 36 * s, x - 22 * s, y - 58 * s, trunk, 6 * s);
    A.line(ctx, x, y - 40 * s, x + 24 * s, y - 62 * s, trunk, 6 * s);
    const blobs = [[0, -78, 36], [-30, -60, 26], [30, -62, 27], [-12, -92, 24], [16, -94, 22]];
    blobs.forEach(([dx, dy, r], i) => A.circ(ctx, x + dx * s, y + dy * s, r * s, i % 2 ? leafB : leafA));
    if (fruit) {
      const rnd = seededRandom(Math.floor(x * 7 + y));
      for (let i = 0; i < 9; i++) {
        A.circ(ctx, x + (rnd() - 0.5) * 74 * s, y + (-96 + rnd() * 44) * s, 4.4 * s, fruit);
      }
    }
  },
  person(ctx, x, y, s, shirt, pants, skin, hat) {
    A.line(ctx, x, y - 26 * s, x - 9 * s, y, pants, 7 * s);
    A.line(ctx, x, y - 26 * s, x + 10 * s, y, pants, 7 * s);
    A.rrect(ctx, x - 10 * s, y - 52 * s, 20 * s, 30 * s, 7 * s, shirt);
    A.line(ctx, x - 9 * s, y - 46 * s, x - 19 * s, y - 28 * s, shirt, 6 * s);
    A.line(ctx, x + 9 * s, y - 46 * s, x + 19 * s, y - 30 * s, shirt, 6 * s);
    A.circ(ctx, x, y - 62 * s, 10 * s, skin);
    if (hat) {
      A.ell(ctx, x, y - 69 * s, 15 * s, 4.5 * s, hat);
      A.rrect(ctx, x - 9 * s, y - 80 * s, 18 * s, 11 * s, 4 * s, hat);
    }
  },
  lampPost(ctx, x, y, s, lit) {
    A.rect(ctx, x - 3 * s, y - 74 * s, 6 * s, 74 * s, '#2e3448');
    A.rrect(ctx, x - 11 * s, y - 96 * s, 22 * s, 26 * s, 5 * s, '#2e3448');
    A.rrect(ctx, x - 7 * s, y - 92 * s, 14 * s, 18 * s, 3 * s, lit ? '#ffe29a' : '#8fa3bf');
    if (lit) A.glow(ctx, x, y - 83 * s, 44 * s, 'rgba(255,214,110,.65)');
    A.tri(ctx, x - 14 * s, y - 96 * s, x + 14 * s, y - 96 * s, x, y - 108 * s, '#2e3448');
  },
  windowGrid(ctx, x, y, cols, rows, dx, dy, w, h, litColor, darkColor, litPattern) {
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const lit = litPattern[(r * cols + c) % litPattern.length];
        A.rrect(ctx, x + c * dx, y + r * dy, w, h, 2, lit ? litColor : darkColor);
      }
    }
  },
  bunting(ctx, x1, y1, x2, y2, sag, colors, count) {
    ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
    ctx.strokeStyle = 'rgba(40,30,60,.75)'; ctx.lineWidth = 2.4; ctx.stroke();
    for (let i = 0; i < count; i++) {
      const u = (i + 0.5) / count;
      const px = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * ((x1 + x2) / 2) + u * u * x2;
      const py = (1 - u) * (1 - u) * y1 + 2 * (1 - u) * u * (Math.max(y1, y2) + sag) + u * u * y2;
      A.tri(ctx, px - 9, py, px + 9, py, px, py + 20, colors[i % colors.length]);
    }
  },
  grassTufts(ctx, seed, count, yBase, spread, colors) {
    const rnd = seededRandom(seed);
    for (let i = 0; i < count; i++) {
      const x = rnd() * PW, y = yBase + rnd() * spread, s = 0.7 + rnd() * 0.9;
      const color = colors[i % colors.length];
      for (let b = -1; b <= 1; b++) {
        A.line(ctx, x, y, x + b * 7 * s, y - (16 + rnd() * 12) * s, color, 3);
      }
    }
  },
  flowers(ctx, seed, count, yBase, spread, colors) {
    const rnd = seededRandom(seed);
    for (let i = 0; i < count; i++) {
      const x = 14 + rnd() * (PW - 28), y = yBase + rnd() * spread;
      A.line(ctx, x, y + 10, x, y, '#2e7d46', 2.6);
      for (let p = 0; p < 5; p++) {
        const ang = p / 5 * Math.PI * 2;
        A.circ(ctx, x + Math.cos(ang) * 5, y + Math.sin(ang) * 5, 4.2, colors[i % colors.length]);
      }
      A.circ(ctx, x, y, 3.4, '#ffd23e');
    }
  },
};
