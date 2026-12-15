// Twin Crystal Atelier — game state, input, markers and HUD.
// Two canvases paint the twin pictures; two overlay canvases carry
// the found-rings, the keyboard lens, hint pulses and sparkles.

import {
  LEVELS, W, H, HINTS_PER_LEVEL, POINTS_PER_FIND,
  STREAK_BONUS, MISS_PENALTY, HINT_PENALTY,
} from './config.js';
import { PAINTERS } from './scenes.js';
import { sparkle } from './draw.js';
import {
  foundSound, missSound, hintSound, fanfare, clickSound, setMuted, isMuted,
} from './audio.js';

const $ = (id) => document.getElementById(id);
const sceneCtx = [$('sceneA').getContext('2d'), $('sceneB').getContext('2d')];
const overCtx = [$('overlayA').getContext('2d'), $('overlayB').getContext('2d')];
const overlays = [$('overlayA'), $('overlayB')];

const state = {
  level: 0,
  found: new Set(),
  completed: new Set(),
  score: 0,
  levelScore: 0,
  mistakes: 0,
  streak: 0,
  hints: HINTS_PER_LEVEL,
  startedAt: performance.now(),
  frozenTime: null,
  lens: { panel: 1, x: W / 2, y: H / 2, visible: false },
  hintAt: null,
  hintUntil: 0,
  missMark: null,
  particles: [],
  over: false,
};

function level() { return LEVELS[state.level]; }
function remain() { return level().diffs.length - state.found.size; }
function elapsed() {
  const end = state.frozenTime ?? performance.now();
  return Math.max(0, Math.floor((end - state.startedAt) / 1000));
}
function fmtTime(s) { return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }

function paintScenes() {
  const paint = PAINTERS[level().id];
  paint(sceneCtx[0], false);
  paint(sceneCtx[1], true);
}

function buildTabs() {
  const tabs = $('levelTabs');
  tabs.innerHTML = '';
  LEVELS.forEach((lv, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = lv.name.split('·')[1].trim();
    b.className = (i === state.level ? 'active' : '') + (state.completed.has(i) ? ' done' : '');
    b.addEventListener('click', () => { clickSound(); startLevel(i); });
    tabs.appendChild(b);
  });
}

function refreshHud() {
  $('remainCount').textContent = String(remain());
  $('foundCount').textContent = `${state.found.size} / ${level().diffs.length}`;
  $('score').textContent = String(state.score);
  $('timer').textContent = fmtTime(elapsed());
  $('mistakes').textContent = String(state.mistakes);
  $('levelTitle').textContent = `${level().name} — ${level().blurb}`;
  $('hintCount').textContent = `(${state.hints})`;
  $('hintBtn').disabled = state.hints <= 0 || state.over;
  const progress = $('progress');
  progress.innerHTML = '';
  level().diffs.forEach((_, i) => {
    const dot = document.createElement('i');
    if (state.found.has(i)) dot.className = 'found';
    progress.appendChild(dot);
  });
}

function say(text) { $('message').textContent = text; }

function startLevel(index, keepScore = true) {
  state.level = index;
  state.found = new Set();
  state.mistakes = 0;
  state.streak = 0;
  state.hints = HINTS_PER_LEVEL;
  state.levelScore = 0;
  state.startedAt = performance.now();
  state.frozenTime = null;
  state.hintAt = null;
  state.missMark = null;
  state.particles = [];
  state.over = false;
  state.lens = { panel: 1, x: W / 2, y: H / 2, visible: false };
  if (!keepScore) state.score = 0;
  $('overlay').classList.add('hidden');
  paintScenes();
  buildTabs();
  refreshHud();
  say(`Find all ${level().diffs.length} differences. ${remain()} remain — a correct tap rings both pictures.`);
}

function burst(x, y) {
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2 + Math.random() * 0.3;
    const speed = 0.6 + Math.random() * 1.7;
    state.particles.push({
      x, y, vx: Math.cos(a) * speed, vy: Math.sin(a) * speed - 0.5,
      life: 1, size: 3 + Math.random() * 6,
    });
  }
}

function drawOverlay(panel, now) {
  const ctx = overCtx[panel];
  ctx.clearRect(0, 0, W, H);

  // hint pulse
  if (state.hintAt && now < state.hintUntil) {
    const t = 1 - (state.hintUntil - now) / 1600;
    const r = 26 + Math.sin(t * Math.PI * 4) * 7;
    ctx.beginPath();
    ctx.arc(state.hintAt.x, state.hintAt.y, r, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,210,61,.95)';
    ctx.lineWidth = 4;
    ctx.setLineDash([8, 6]);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  // found rings on both twins
  for (const i of state.found) {
    const d = level().diffs[i];
    ctx.beginPath();
    ctx.arc(d.x, d.y, 34, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(46,204,113,.95)';
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(d.x, d.y, 40, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,.85)';
    ctx.lineWidth = 2.4;
    ctx.stroke();
    sparkle(ctx, d.x + 30, d.y - 30, 9, '#ffeeb8');
  }

  // miss cross
  if (state.missMark && state.missMark.panel === panel && now < state.missMark.until) {
    const { x, y } = state.missMark;
    ctx.strokeStyle = 'rgba(231,76,60,.95)';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x - 15, y - 15); ctx.lineTo(x + 15, y + 15);
    ctx.moveTo(x + 15, y - 15); ctx.lineTo(x - 15, y + 15);
    ctx.stroke();
  }

  // sparkle particles (same burst mirrored on both panels)
  for (const p of state.particles) {
    sparkle(ctx, p.x, p.y, p.size * p.life, `rgba(255,233,168,${p.life})`);
  }

  // keyboard lens
  if (state.lens.visible && state.lens.panel === panel && !state.over) {
    const { x, y } = state.lens;
    ctx.beginPath();
    ctx.arc(x, y, 30, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,217,138,.98)';
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x, y, 3.5, 0, Math.PI * 2);
    ctx.fillStyle = '#ffd98a';
    ctx.fill();
    ctx.strokeStyle = 'rgba(58,33,16,.8)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x - 40, y); ctx.lineTo(x - 34, y);
    ctx.moveTo(x + 34, y); ctx.lineTo(x + 40, y);
    ctx.moveTo(x, y - 40); ctx.lineTo(x, y - 34);
    ctx.moveTo(x, y + 34); ctx.lineTo(x, y + 40);
    ctx.stroke();
  }
}

function frame(now) {
  state.particles = state.particles.filter((p) => p.life > 0);
  for (const p of state.particles) {
    p.x += p.vx; p.y += p.vy; p.vy += 0.03; p.life -= 0.022;
  }
  drawOverlay(0, now);
  drawOverlay(1, now);
  if (!state.over) $('timer').textContent = fmtTime(elapsed());
  requestAnimationFrame(frame);
}

function finishLevel() {
  state.over = true;
  state.frozenTime = performance.now();
  state.completed.add(state.level);
  const secs = elapsed();
  const timeBonus = Math.max(0, (level().par - secs) * 2);
  state.score += timeBonus;
  state.levelScore += timeBonus;
  fanfare();
  const stars = state.mistakes === 0 ? 3 : state.mistakes <= 3 ? 2 : 1;
  const allDone = state.completed.size === LEVELS.length;
  $('overlayTitle').textContent = allDone ? 'The twins are solved!' : 'Picture complete!';
  $('overlayText').textContent = allDone
    ? `All three pictures solved. Final score ${state.score} — the atelier twins bow to your eyes.`
    : `${level().name} solved in ${fmtTime(secs)} with ${state.mistakes} miss${state.mistakes === 1 ? '' : 'es'}.`
      + (timeBonus ? ` Time bonus +${timeBonus}.` : '');
  $('stars').textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars);
  $('overlayBtn').textContent = allDone ? 'Play again' : 'Next picture';
  $('overlay').classList.remove('hidden');
  buildTabs();
  refreshHud();
  say(`All ${level().diffs.length} found — 0 remain.`);
}

function guess(panel, x, y) {
  if (state.over) return;
  let best = -1;
  let bestDist = Infinity;
  level().diffs.forEach((d, i) => {
    const dist = Math.hypot(d.x - x, d.y - y);
    if (dist < bestDist) { bestDist = dist; best = i; }
  });
  const d = level().diffs[best];
  if (bestDist <= d.r && !state.found.has(best)) {
    state.found.add(best);
    state.streak += 1;
    const gained = POINTS_PER_FIND + (state.streak - 1) * STREAK_BONUS;
    state.score += gained;
    state.levelScore += gained;
    if (state.hintAt && Math.hypot(state.hintAt.x - d.x, state.hintAt.y - d.y) < 2) {
      state.hintAt = null;
    }
    burst(d.x, d.y);
    foundSound(state.streak);
    say(`Found: ${d.label}. +${gained} — ${remain()} remain.`);
    refreshHud();
    if (remain() === 0) finishLevel();
  } else if (bestDist <= d.r && state.found.has(best)) {
    say(`Already found: ${d.label}. ${remain()} remain.`);
  } else {
    state.mistakes += 1;
    state.streak = 0;
    state.score = Math.max(0, state.score - MISS_PENALTY);
    state.missMark = { panel, x, y, until: performance.now() + 650 };
    missSound();
    say(`Not there — the twins are identical at that spot. −${MISS_PENALTY}, ${remain()} remain.`);
    refreshHud();
  }
}

function useHint() {
  if (state.over || state.hints <= 0) return;
  const missing = level().diffs.filter((_, i) => !state.found.has(i));
  if (!missing.length) return;
  const d = missing[Math.floor(Math.random() * missing.length)];
  state.hints -= 1;
  state.score = Math.max(0, state.score - HINT_PENALTY);
  state.hintAt = { x: d.x, y: d.y };
  state.hintUntil = performance.now() + 1600;
  hintSound();
  say(`A golden ring shimmers near one secret… −${HINT_PENALTY}, ${remain()} remain.`);
  refreshHud();
}

overlays.forEach((canvas, panel) => {
  canvas.addEventListener('pointerdown', (ev) => {
    const rect = canvas.getBoundingClientRect();
    const x = ((ev.clientX - rect.left) / rect.width) * W;
    const y = ((ev.clientY - rect.top) / rect.height) * H;
    state.lens = { panel, x, y, visible: false };
    guess(panel, x, y);
  });
});

$('hintBtn').addEventListener('click', useHint);
$('restartBtn').addEventListener('click', () => {
  state.score = Math.max(0, state.score - state.levelScore);
  clickSound();
  startLevel(state.level);
});
$('soundBtn').addEventListener('click', () => {
  setMuted(!isMuted());
  $('soundBtn').textContent = isMuted() ? 'Sound off' : 'Sound on';
  if (!isMuted()) clickSound();
});
$('overlayBtn').addEventListener('click', () => {
  clickSound();
  if (state.completed.size === LEVELS.length) {
    state.completed.clear();
    startLevel(0, false);
  } else {
    startLevel((state.level + 1) % LEVELS.length);
  }
});

window.addEventListener('keydown', (ev) => {
  const step = ev.shiftKey ? 28 : 14;
  const lens = state.lens;
  switch (ev.key) {
    case 'ArrowLeft': case 'a': lens.x = Math.max(8, lens.x - step); lens.visible = true; break;
    case 'ArrowRight': case 'd': lens.x = Math.min(W - 8, lens.x + step); lens.visible = true; break;
    case 'ArrowUp': case 'w': lens.y = Math.max(8, lens.y - step); lens.visible = true; break;
    case 'ArrowDown': case 's': lens.y = Math.min(H - 8, lens.y + step); lens.visible = true; break;
    case 'Tab':
      ev.preventDefault();
      lens.panel = 1 - lens.panel; lens.visible = true;
      say(lens.panel === 0 ? 'Lens on the Original.' : 'Lens on the Twin.');
      return;
    case 'Enter': case ' ':
      if (state.over) { $('overlayBtn').click(); return; }
      ev.preventDefault();
      guess(lens.panel, lens.x, lens.y);
      return;
    case 'h': case 'H': useHint(); return;
    case 'r': case 'R': $('restartBtn').click(); return;
    case 'm': case 'M': $('soundBtn').click(); return;
    case '1': case '2': case '3': startLevel(Number(ev.key) - 1); return;
    default: return;
  }
  ev.preventDefault();
});

// Screenshot staging: ?shot=atelier|harbor|garden|complete arranges a
// real game state (some secrets found, several still hidden) so a
// still frame shows the markers and the remaining counter honestly.
function stageShot(name) {
  const plans = {
    atelier: { level: 0, found: [0, 2, 5], score: 340, secs: 47 },
    harbor: { level: 1, found: [0, 2], score: 215, secs: 63 },
    garden: { level: 2, found: [0, 2, 4, 6], score: 455, secs: 82 },
    complete: { level: 0, found: [0, 1, 2, 3, 4, 5, 6], score: 760, secs: 74 },
  };
  const plan = plans[name];
  if (!plan) return;
  startLevel(plan.level);
  state.found = new Set(plan.found);
  state.score = plan.score;
  state.levelScore = plan.score;
  state.streak = plan.found.length;
  state.startedAt = performance.now() - plan.secs * 1000;
  state.lens = { panel: 1, x: 430, y: 84, visible: name === 'atelier' };
  if (name === 'harbor') {
    const d = level().diffs[5];
    state.hintAt = { x: d.x, y: d.y };
    state.hintUntil = performance.now() + 60000;
  }
  refreshHud();
  if (name === 'complete') finishLevel();
  else say(`${state.found.size} found, ${remain()} remain — keep looking, the twins are sneaky.`);
}

startLevel(0);
const shot = new URLSearchParams(location.search).get('shot');
if (shot) stageShot(shot);
requestAnimationFrame(frame);

// A small handle for automated play-testing.
window.__twinAtelier = state;
window.__twinGuess = guess;
