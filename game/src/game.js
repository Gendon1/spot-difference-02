// Twin Worlds Atlas engine: state, input, markers, magnifier, atlas, campaign.
'use strict';

const $ = (id) => document.getElementById(id);
const panelCanvases = [$('panelLeft'), $('panelRight')];
const panelCtx = panelCanvases.map((c) => c.getContext('2d'));
const stageEl = $('stage');
const magnifierEl = $('magnifier');
const magnifierCtx = magnifierEl.getContext('2d');

const state = {
  sceneIndex: 0,
  foundByScene: SCENES.map(() => new Set()),
  completed: new Set(),
  score: 0,
  streak: 0,
  bestStreak: 0,
  mistakes: 0,
  sceneMistakes: 0,
  hintsLeft: 3,
  sceneElapsed: 0,
  totalElapsed: 0,
  frozen: false,
  reticle: { panel: 0, x: 0.5, y: 0.5, visible: false },
  magnifier: { on: false, panel: 1, x: 0.32, y: 0.56 },
  hintPulse: null,
  wrongMarks: [],
  bestScore: 0,
};

function currentScene() { return SCENES[state.sceneIndex]; }
function foundSet() { return state.foundByScene[state.sceneIndex]; }
function totalFound() { return state.foundByScene.reduce((sum, s) => sum + s.size, 0); }

function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return m + ':' + String(s).padStart(2, '0');
}

function loadSavedProgress() {
  try {
    state.bestScore = Number(localStorage.getItem('twin-worlds-best') || 0);
    const done = JSON.parse(localStorage.getItem('twin-worlds-done') || '[]');
    for (const id of done) {
      const idx = SCENES.findIndex((s) => s.id === id);
      if (idx >= 0) state.completed.add(idx);
    }
  } catch (err) { /* private mode: play without saving */ }
}

function saveProgress() {
  try {
    if (state.score > state.bestScore) state.bestScore = state.score;
    localStorage.setItem('twin-worlds-best', String(state.bestScore));
    localStorage.setItem('twin-worlds-done',
      JSON.stringify([...state.completed].map((i) => SCENES[i].id)));
  } catch (err) { /* ignore */ }
}

let toastTimer = null;
function showToast(message, bad) {
  const toast = $('toast');
  toast.textContent = message;
  toast.className = bad ? 'bad' : '';
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 1900);
}

function refreshHud() {
  const scene = currentScene();
  const found = foundSet().size;
  $('hudScene').textContent = scene.name;
  $('hudFound').textContent = found + ' / ' + scene.diffs.length;
  $('hudLeft').textContent = (scene.diffs.length - found) + ' left';
  $('hudScore').textContent = state.score;
  $('hudStreak').textContent = 'x' + state.streak;
  $('hudTime').textContent = formatTime(state.sceneElapsed);
  $('hudHints').textContent = state.hintsLeft;
  const total = totalFound();
  $('campaignFill').style.width = (total / 80 * 100) + '%';
  $('campaignText').textContent = 'Campaign ' + total + ' / 80 differences'
    + (state.bestScore ? ' · Best ' + state.bestScore : '');
  document.querySelectorAll('.atlasCell').forEach((cell, i) => {
    cell.classList.toggle('active', i === state.sceneIndex);
    const badge = cell.querySelector('.cellDone');
    if (badge) {
      badge.textContent = state.completed.has(i) ? '✓ done'
        : state.foundByScene[i].size + '/10';
    }
  });
  $('btnMagnifier').classList.toggle('on', state.magnifier.on);
}

function drawFoundMarker(ctx, diff, now) {
  const x = diff.x * PW, y = diff.y * PH;
  const r = Math.max(30, diff.r * PW * 0.84);
  const pulse = 1 + Math.sin(now * 4) * 0.045;
  ctx.beginPath(); ctx.arc(x, y, r * pulse, 0, Math.PI * 2);
  ctx.strokeStyle = '#123d24'; ctx.lineWidth = 9; ctx.stroke();
  ctx.beginPath(); ctx.arc(x, y, r * pulse, 0, Math.PI * 2);
  ctx.strokeStyle = '#57e6a9'; ctx.lineWidth = 5.5; ctx.stroke();
  ctx.beginPath(); ctx.arc(x, y, (r - 7) * pulse, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,255,255,.92)'; ctx.lineWidth = 2.4; ctx.stroke();
  const bx = x + r * 0.72, by = y - r * 0.72;
  A.circ(ctx, bx, by, 13, '#57e6a9');
  ctx.beginPath(); ctx.arc(bx, by, 13, 0, Math.PI * 2);
  ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3; ctx.stroke();
  A.line(ctx, bx - 6, by, bx - 1.5, by + 5, '#123d24', 3.6);
  A.line(ctx, bx - 1.5, by + 5, bx + 7, by - 5, '#123d24', 3.6);
}

function drawPanelOverlays(ctx, panel, now) {
  const scene = currentScene();
  for (const idx of foundSet()) drawFoundMarker(ctx, scene.diffs[idx], now);
  if (state.hintPulse && now < state.hintPulse.until) {
    const diff = scene.diffs[state.hintPulse.index];
    const x = diff.x * PW, y = diff.y * PH;
    const grow = 34 + Math.sin(now * 9) * 12;
    ctx.beginPath(); ctx.arc(x, y, grow, 0, Math.PI * 2);
    ctx.strokeStyle = '#ffd23e'; ctx.lineWidth = 7; ctx.stroke();
    ctx.beginPath(); ctx.arc(x, y, grow + 15, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,210,62,.55)'; ctx.lineWidth = 4; ctx.stroke();
    A.sparkle(ctx, x, y - grow - 14, 12, '#ffd23e');
  }
  for (const mark of state.wrongMarks) {
    if (mark.panel !== panel || now > mark.until) continue;
    const x = mark.x * PW, y = mark.y * PH, s = 17;
    A.circ(ctx, x, y, 24, 'rgba(232,62,62,.28)');
    A.line(ctx, x - s, y - s, x + s, y + s, '#ff3b3b', 8);
    A.line(ctx, x + s, y - s, x - s, y + s, '#ff3b3b', 8);
    A.line(ctx, x - s, y - s, x + s, y + s, '#ffffff', 3);
    A.line(ctx, x + s, y - s, x - s, y + s, '#ffffff', 3);
  }
  if (state.reticle.visible && state.reticle.panel === panel) {
    const x = state.reticle.x * PW, y = state.reticle.y * PH;
    ctx.beginPath(); ctx.arc(x, y, 30, 0, Math.PI * 2);
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 6; ctx.stroke();
    ctx.beginPath(); ctx.arc(x, y, 30, 0, Math.PI * 2);
    ctx.strokeStyle = '#e83e8c'; ctx.lineWidth = 3.4; ctx.stroke();
    A.line(ctx, x - 44, y, x - 16, y, '#e83e8c', 4);
    A.line(ctx, x + 16, y, x + 44, y, '#e83e8c', 4);
    A.line(ctx, x, y - 44, x, y - 16, '#e83e8c', 4);
    A.line(ctx, x, y + 16, x, y + 44, '#e83e8c', 4);
    A.circ(ctx, x, y, 4.5, '#e83e8c');
  }
}

function renderFrame(nowMs) {
  const now = nowMs / 1000;
  const scene = currentScene();
  for (let panel = 0; panel < 2; panel++) {
    const ctx = panelCtx[panel];
    ctx.clearRect(0, 0, PW, PH);
    scene.draw(ctx, panel, now);
    drawPanelOverlays(ctx, panel, now);
  }
  if (state.magnifier.on) drawMagnifier();
  requestAnimationFrame(renderFrame);
}

function drawMagnifier() {
  const { panel, x, y } = state.magnifier;
  const src = panelCanvases[panel];
  const half = 55;
  const sx = Math.max(0, Math.min(PW - half * 2, x * PW - half));
  const sy = Math.max(0, Math.min(PH - half * 2, y * PH - half));
  magnifierCtx.clearRect(0, 0, 220, 220);
  magnifierCtx.drawImage(src, sx, sy, half * 2, half * 2, 0, 0, 220, 220);
  magnifierCtx.beginPath(); magnifierCtx.arc(110, 110, 26, 0, Math.PI * 2);
  magnifierCtx.strokeStyle = 'rgba(232,62,140,.9)'; magnifierCtx.lineWidth = 3; magnifierCtx.stroke();
  magnifierCtx.beginPath();
  magnifierCtx.moveTo(110, 72); magnifierCtx.lineTo(110, 92);
  magnifierCtx.moveTo(110, 128); magnifierCtx.lineTo(110, 148);
  magnifierCtx.moveTo(72, 110); magnifierCtx.lineTo(92, 110);
  magnifierCtx.moveTo(128, 110); magnifierCtx.lineTo(148, 110);
  magnifierCtx.stroke();
  positionMagnifier();
}

function positionMagnifier() {
  const { panel, x, y } = state.magnifier;
  const panelRect = panelCanvases[panel].getBoundingClientRect();
  const stageRect = stageEl.getBoundingClientRect();
  const px = panelRect.left - stageRect.left + x * panelRect.width;
  const py = panelRect.top - stageRect.top + y * panelRect.height;
  magnifierEl.style.left = (px - 110) + 'px';
  magnifierEl.style.top = (py - 110) + 'px';
}

function guessAt(panel, x, y) {
  SoundKit.unlock();
  const scene = currentScene();
  let best = -1, bestDist = Infinity;
  scene.diffs.forEach((diff, i) => {
    const dx = (x - diff.x) * PW, dy = (y - diff.y) * PH;
    const dist = Math.hypot(dx, dy);
    const reach = Math.max(34, diff.r * PW);
    if (dist <= reach && dist < bestDist) { best = i; bestDist = dist; }
  });
  if (best >= 0 && foundSet().has(best)) {
    showToast('Already found: ' + scene.diffs[best].label);
    return 'already';
  }
  if (best >= 0) {
    foundSet().add(best);
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const gained = 100 + (state.streak - 1) * 15;
    state.score += gained;
    if (state.hintPulse && state.hintPulse.index === best) state.hintPulse = null;
    SoundKit.found(state.streak);
    const left = scene.diffs.length - foundSet().size;
    showToast('Found: ' + scene.diffs[best].label + '  +' + gained
      + (left ? '  ·  ' + left + ' left' : ''));
    refreshHud(); saveProgress();
    if (left === 0) completeScene();
    return 'found';
  }
  state.streak = 0;
  state.mistakes += 1;
  state.sceneMistakes += 1;
  state.score = Math.max(0, state.score - 25);
  state.sceneElapsed += 5;
  state.wrongMarks.push({ panel, x, y, until: performance.now() / 1000 + 0.85 });
  const wrap = panel === 0 ? $('wrapLeft') : $('wrapRight');
  wrap.classList.remove('shake');
  void wrap.offsetWidth;
  wrap.classList.add('shake');
  SoundKit.mistake();
  showToast('Not there — +5s penalty', true);
  refreshHud();
  return 'wrong';
}

function completeScene() {
  const scene = currentScene();
  state.completed.add(state.sceneIndex);
  saveProgress();
  const allDone = state.completed.size === SCENES.length;
  const stars = state.sceneMistakes === 0 ? 3 : state.sceneMistakes <= 3 ? 2 : 1;
  $('completeBadge').textContent = allDone ? 'CAMPAIGN COMPLETE' : 'WORLD COMPLETE';
  $('completeTitle').textContent = allDone
    ? 'All 8 twin worlds cleared!'
    : scene.name + ' cleared!';
  $('completeStats').innerHTML =
    '10 / 10 differences found in ' + formatTime(state.sceneElapsed)
    + '<br>Mistakes ' + state.sceneMistakes + ' · Best streak x' + state.bestStreak
    + ' · Score ' + state.score
    + '<br>Campaign ' + totalFound() + ' / 80 differences · '
    + state.completed.size + ' / 8 worlds done';
  $('completeStars').textContent = '★★★'.slice(0, stars) + '☆☆☆'.slice(0, 3 - stars);
  $('btnCompleteNext').textContent = allDone ? 'Play again' : 'Next world';
  setTimeout(() => { $('completeOverlay').hidden = false; }, state.frozen ? 0 : 650);
  if (allDone) SoundKit.campaign(); else SoundKit.complete();
  refreshHud();
}

function loadScene(index, keepScore) {
  state.sceneIndex = ((index % SCENES.length) + SCENES.length) % SCENES.length;
  state.hintsLeft = 3;
  state.sceneElapsed = 0;
  state.sceneMistakes = 0;
  state.streak = 0;
  state.hintPulse = null;
  state.wrongMarks = [];
  if (!keepScore) { /* score is campaign-wide and always kept */ }
  $('completeOverlay').hidden = true;
  refreshHud();
}

function restartScene() {
  foundSet().clear();
  state.completed.delete(state.sceneIndex);
  loadScene(state.sceneIndex);
  showToast(currentScene().name + ' restarted — 10 differences hiding');
  SoundKit.click();
}

function useHint() {
  const scene = currentScene();
  const unfound = scene.diffs.map((d, i) => i).filter((i) => !foundSet().has(i));
  if (!unfound.length) { showToast('Nothing left to find here'); return false; }
  if (state.hintsLeft <= 0) { showToast('No hints left in this world', true); return false; }
  state.hintsLeft -= 1;
  state.score = Math.max(0, state.score - 30);
  const pick = unfound[Math.floor(Math.random() * unfound.length)];
  state.hintPulse = { index: pick, until: performance.now() / 1000 + 2.1 };
  SoundKit.hint();
  showToast('Hint: watch the golden ring (−30)');
  refreshHud();
  return true;
}

function toggleMagnifier(force) {
  state.magnifier.on = typeof force === 'boolean' ? force : !state.magnifier.on;
  magnifierEl.hidden = !state.magnifier.on;
  if (state.magnifier.on) positionMagnifier();
  refreshHud();
  return state.magnifier.on;
}

function buildAtlasStrip() {
  const strip = $('atlasStrip');
  strip.innerHTML = '';
  SCENES.forEach((scene, i) => {
    const cell = document.createElement('button');
    cell.type = 'button';
    cell.className = 'atlasCell';
    cell.title = scene.name + ' — ' + scene.sub;
    const thumb = document.createElement('canvas');
    thumb.width = 240; thumb.height = 150;
    const ctx = thumb.getContext('2d');
    ctx.scale(240 / PW, 150 / PH);
    scene.draw(ctx, 0, 1.35);
    cell.appendChild(thumb);
    const label = document.createElement('span');
    label.className = 'cellName';
    label.innerHTML = '<span>' + (i + 1) + '. ' + scene.name + '</span><span class="cellDone"></span>';
    cell.appendChild(label);
    cell.addEventListener('click', () => { loadScene(i); SoundKit.click(); });
    strip.appendChild(cell);
  });
}

function buildAtlasGrid() {
  const grid = $('atlasGrid');
  grid.innerHTML = '';
  SCENES.forEach((scene, i) => {
    const cell = document.createElement('button');
    cell.type = 'button';
    cell.className = 'atlasCardCell';
    const thumb = document.createElement('canvas');
    thumb.width = 400; thumb.height = 300;
    const ctx = thumb.getContext('2d');
    ctx.scale(400 / PW, 300 / PH);
    scene.draw(ctx, 0, 1.35);
    cell.appendChild(thumb);
    const meta = document.createElement('div');
    meta.className = 'cardMeta';
    const done = state.completed.has(i);
    meta.innerHTML = '<div><div class="cardName">' + (i + 1) + '. ' + scene.name + '</div>'
      + '<div class="cardSub">' + scene.sub + '</div></div>'
      + '<span class="cardBadge' + (done ? ' done' : '') + '">'
      + (done ? '✓ cleared' : state.foundByScene[i].size + ' / 10 found') + '</span>';
    cell.appendChild(meta);
    cell.addEventListener('click', () => {
      $('atlasOverlay').hidden = true;
      loadScene(i);
      SoundKit.click();
    });
    grid.appendChild(cell);
  });
}

function openAtlas() {
  buildAtlasGrid();
  $('atlasOverlay').hidden = false;
}

function panelPoint(event, panel) {
  const rect = panelCanvases[panel].getBoundingClientRect();
  return {
    x: Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width)),
    y: Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height)),
  };
}

function bindInput() {
  panelCanvases.forEach((canvas, panel) => {
    canvas.addEventListener('click', (event) => {
      const p = panelPoint(event, panel);
      state.reticle = { panel, x: p.x, y: p.y, visible: state.reticle.visible };
      guessAt(panel, p.x, p.y);
    });
    canvas.addEventListener('mousemove', (event) => {
      const p = panelPoint(event, panel);
      state.magnifier.panel = panel;
      state.magnifier.x = p.x;
      state.magnifier.y = p.y;
      if (state.magnifier.on) positionMagnifier();
    });
  });
  $('btnHint').addEventListener('click', useHint);
  $('btnMagnifier').addEventListener('click', () => toggleMagnifier());
  $('btnAtlas').addEventListener('click', openAtlas);
  $('btnRestart').addEventListener('click', restartScene);
  $('btnNext').addEventListener('click', () => loadScene(state.sceneIndex + 1));
  $('btnCloseAtlas').addEventListener('click', () => { $('atlasOverlay').hidden = true; });
  $('btnCompleteAtlas').addEventListener('click', () => {
    $('completeOverlay').hidden = true;
    openAtlas();
  });
  $('btnCompleteNext').addEventListener('click', () => {
    if (state.completed.size === SCENES.length) {
      state.foundByScene = SCENES.map(() => new Set());
      state.completed.clear();
      state.score = 0;
      loadScene(0);
    } else {
      loadScene(state.sceneIndex + 1);
    }
  });
  document.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    const step = event.shiftKey ? 0.09 : 0.035;
    const move = (dx, dy) => {
      state.reticle.visible = true;
      state.reticle.x = Math.max(0.01, Math.min(0.99, state.reticle.x + dx));
      state.reticle.y = Math.max(0.01, Math.min(0.99, state.reticle.y + dy));
      state.magnifier.panel = state.reticle.panel;
      state.magnifier.x = state.reticle.x;
      state.magnifier.y = state.reticle.y;
    };
    if (key === 'arrowleft' || key === 'a') { move(-step, 0); event.preventDefault(); }
    else if (key === 'arrowright' || key === 'd') { move(step, 0); event.preventDefault(); }
    else if (key === 'arrowup' || key === 'w') { move(0, -step); event.preventDefault(); }
    else if (key === 'arrowdown' || key === 's') { move(0, step); event.preventDefault(); }
    else if (key === 'tab') {
      state.reticle.panel = state.reticle.panel === 0 ? 1 : 0;
      state.reticle.visible = true;
      event.preventDefault();
    } else if (key === 'enter' || key === ' ') {
      state.reticle.visible = true;
      guessAt(state.reticle.panel, state.reticle.x, state.reticle.y);
      event.preventDefault();
    } else if (key === 'h') useHint();
    else if (key === 'm') toggleMagnifier();
    else if (key === 'n') loadScene(state.sceneIndex + 1);
    else if (key === 'escape') {
      if (!$('atlasOverlay').hidden) $('atlasOverlay').hidden = true;
      else openAtlas();
    } else if (/^[1-8]$/.test(key)) loadScene(Number(key) - 1);
  });
  window.addEventListener('resize', () => { if (state.magnifier.on) positionMagnifier(); });
}

function applyShotState(shot) {
  state.frozen = true;
  if (shot === 'cover') {
    loadScene(0);
    [0, 4, 5, 8].forEach((i) => foundSet().add(i));
    state.score = 460; state.streak = 4; state.bestStreak = 4;
    state.hintsLeft = 2; state.sceneElapsed = 74;
    showToast('Found: Sail colour!  +145  ·  6 left');
  } else if (shot === 'atlas') {
    loadScene(0);
    state.completed.add(0); state.completed.add(1);
    SCENES[0].diffs.forEach((d, i) => state.foundByScene[0].add(i));
    SCENES[1].diffs.forEach((d, i) => state.foundByScene[1].add(i));
    [2, 5, 7].forEach((i) => state.foundByScene[2].add(i));
    state.score = 2180; state.sceneElapsed = 42;
    openAtlas();
  } else if (shot === 'magnifier') {
    const neon = SCENES.findIndex((s) => s.id === 'neon');
    loadScene(neon);
    [0, 5, 6].forEach((i) => foundSet().add(i));
    state.score = 1730; state.streak = 3; state.bestStreak = 5;
    state.hintsLeft = 3; state.sceneElapsed = 96;
    state.magnifier = { on: true, panel: 1, x: 255 / 800, y: 336 / 600 };
    magnifierEl.hidden = false;
    showToast('Magnifier on — read the neon sign');
    requestAnimationFrame(positionMagnifier);
  } else if (shot === 'complete') {
    const alpine = SCENES.findIndex((s) => s.id === 'alpine');
    [0, 1].forEach((idx) => {
      state.completed.add(idx);
      SCENES[idx].diffs.forEach((d, i) => state.foundByScene[idx].add(i));
    });
    loadScene(alpine);
    SCENES[alpine].diffs.forEach((d, i) => foundSet().add(i));
    state.score = 3260; state.streak = 7; state.bestStreak = 7;
    state.sceneMistakes = 1; state.mistakes = 3; state.sceneElapsed = 148;
    state.hintsLeft = 1;
    completeScene();
  }
  refreshHud();
}

function init() {
  loadSavedProgress();
  buildAtlasStrip();
  bindInput();
  const params = new URLSearchParams(location.hash.replace(/^#/, ''));
  const sceneParam = params.get('scene');
  if (sceneParam) {
    const idx = SCENES.findIndex((s) => s.id === sceneParam);
    if (idx >= 0) state.sceneIndex = idx;
  }
  loadScene(state.sceneIndex);
  const shot = params.get('shot');
  if (shot) applyShotState(shot);
  setInterval(() => {
    if (state.frozen) return;
    if (!$('completeOverlay').hidden || !$('atlasOverlay').hidden) return;
    state.sceneElapsed += 0.25;
    state.totalElapsed += 0.25;
    $('hudTime').textContent = formatTime(state.sceneElapsed);
  }, 250);
  refreshHud();
  requestAnimationFrame(renderFrame);
}

// Small public surface for automated play-tests.
window.TwinWorlds = {
  scenes: SCENES,
  state,
  guessAt,
  loadScene,
  useHint,
  toggleMagnifier,
  totalFound,
};

init();
