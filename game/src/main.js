import { WIDTH, HEIGHT, HIT_RADIUS, LEVELS, LEVEL_TIME, HINTS, MISS_PENALTY } from './config.js';
import { drawScene } from './scene.js';
import { applyShot } from './shots.js';

const left = document.getElementById('left');
const right = document.getElementById('right');
const leftCtx = left.getContext('2d');
const rightCtx = right.getContext('2d');
const marksLeft = document.getElementById('marksLeft');
const marksRight = document.getElementById('marksRight');
const foundEl = document.getElementById('found');
const remainingEl = document.getElementById('remaining');
const timeEl = document.getElementById('time');
const hintsEl = document.getElementById('hints');
const scoreEl = document.getElementById('score');
const levelEl = document.getElementById('level');
const messageEl = document.getElementById('message');
const sceneNameEl = document.getElementById('sceneName');
const leftNoteEl = document.getElementById('leftNote');
const rightNoteEl = document.getElementById('rightNote');
const progressBar = document.getElementById('progressBar');
const overlay = document.getElementById('overlay');
const overlayEyebrow = document.getElementById('overlayEyebrow');
const overlayTitle = document.getElementById('overlayTitle');
const overlayText = document.getElementById('overlayText');
const playAgain = document.getElementById('playAgain');
const hintBtn = document.getElementById('hintBtn');
const restartBtn = document.getElementById('restartBtn');

const state = {
  mode: 'title',
  levelIndex: 0,
  found: new Set(),
  timeLeft: LEVEL_TIME[0],
  hintsLeft: HINTS,
  score: 0,
  misses: 0,
  hintId: null,
  lock: false
};

function currentLevel() { return LEVELS[state.levelIndex]; }
function fmtTime(t) { const s = Math.max(0, Math.ceil(t)); return String(Math.floor(s / 60)).padStart(2,'0') + ':' + String(s % 60).padStart(2,'0'); }
function totalFoundCount() { return LEVELS.slice(0, state.levelIndex).reduce((n, l) => n + l.differences.length, 0) + state.found.size; }

function setMessage(text, tone) {
  messageEl.textContent = text;
  messageEl.style.borderLeftColor = tone === 'good' ? '#2f9e6f' : tone === 'bad' ? '#d95858' : tone === 'warn' ? '#e8a23a' : '#3f8f7a';
}

function render() {
  const level = currentLevel();
  drawScene(leftCtx, level.id, 'left', state.found);
  drawScene(rightCtx, level.id, 'right', state.found);
}

function placeMark(container, x, y, cls) {
  const m = document.createElement('div');
  m.className = cls;
  m.style.left = (x / WIDTH * 100) + '%';
  m.style.top = (y / HEIGHT * 100) + '%';
  container.appendChild(m);
  return m;
}

function clearMarks() { marksLeft.innerHTML = ''; marksRight.innerHTML = ''; }

function syncHud() {
  const level = currentLevel();
  const remain = level.differences.length - state.found.size;
  foundEl.textContent = state.found.size + '/' + level.differences.length;
  remainingEl.textContent = String(remain);
  timeEl.textContent = fmtTime(state.timeLeft);
  hintsEl.textContent = String(state.hintsLeft);
  scoreEl.textContent = String(state.score);
  levelEl.textContent = (state.levelIndex + 1) + '/' + LEVELS.length;
  sceneNameEl.textContent = 'Level ' + (state.levelIndex + 1) + ': ' + level.name + ' • ' + remain + ' left';
  leftNoteEl.textContent = level.note;
  rightNoteEl.textContent = 'Find what changed';
  hintBtn.textContent = 'Hint (' + state.hintsLeft + ')';
  hintBtn.disabled = state.hintsLeft <= 0 || state.mode !== 'playing' || state.found.size >= level.differences.length;
  const pct = (totalFoundCount() / (LEVELS.length * 5)) * 100;
  progressBar.style.width = pct + '%';
}

function showOverlay(title, text, button, eyebrow) {
  overlayEyebrow.textContent = eyebrow;
  overlayTitle.textContent = title;
  overlayText.textContent = text;
  playAgain.textContent = button;
  overlay.classList.remove('hidden');
}
function hideOverlay() { overlay.classList.add('hidden'); }

function resetLevel(index, keepScore) {
  state.levelIndex = index;
  state.found = new Set();
  state.timeLeft = LEVEL_TIME[index];
  state.hintsLeft = HINTS;
  state.misses = 0;
  state.hintId = null;
  state.lock = false;
  if (!keepScore) state.score = 0;
  clearMarks();
  hideOverlay();
  state.mode = 'playing';
  render();
  syncHud();
  setMessage(currentLevel().intro, 'info');
}

function startGame() { resetLevel(0, false); }

function addFoundMarks(diff) {
  placeMark(marksLeft, diff.x, diff.y, 'mark found');
  placeMark(marksRight, diff.x, diff.y, 'mark found');
}

function handleFound(diff) {
  if (state.found.has(diff.id) || state.mode !== 'playing') return;
  state.found.add(diff.id);
  state.hintId = null;
  const timeBonus = Math.max(0, Math.round(state.timeLeft));
  state.score += 100 + timeBonus;
  clearMarks();
  for (const d of currentLevel().differences) { if (state.found.has(d.id)) addFoundMarks(d); }
  render();
  syncHud();
  const remain = currentLevel().differences.length - state.found.size;
  if (remain === 0) {
    levelComplete();
  } else {
    setMessage('Found: ' + diff.label + '. ' + remain + ' left.', 'good');
  }
}

function levelComplete() {
  state.mode = 'levelclear';
  state.score += 250;
  syncHud();
  const last = state.levelIndex === LEVELS.length - 1;
  if (last) {
    state.mode = 'won';
    showOverlay('All scenes cleared!', 'Score: ' + state.score + '. You found all 15 differences across 3 levels.', 'Play again', 'Victory');
    setMessage('You cleared every scene. Great eye.', 'good');
  } else {
    showOverlay('Level clear!', currentLevel().name + ' complete. Score: ' + state.score + '. Ready for the next scene?', 'Next level', 'Level ' + (state.levelIndex + 1) + ' clear');
    setMessage('Level clear. Press Next level when ready.', 'good');
  }
}

function failLevel() {
  state.mode = 'lost';
  syncHud();
  showOverlay('Time is up', 'You found ' + state.found.size + '/5 in ' + currentLevel().name + '. Score: ' + state.score + '.', 'Try level again', 'Out of time');
  setMessage('Time ran out. Try this level again.', 'bad');
}

function localPos(evt, canvas) {
  const rect = canvas.getBoundingClientRect();
  return { x: (evt.clientX - rect.left) * (WIDTH / rect.width), y: (evt.clientY - rect.top) * (HEIGHT / rect.height) };
}

function onPick(evt, side) {
  if (state.mode !== 'playing' || state.lock) return;
  const canvas = side === 'left' ? left : right;
  const p = localPos(evt, canvas);
  const level = currentLevel();
  const hit = level.differences.find(d => !state.found.has(d.id) && Math.hypot(d.x - p.x, d.y - p.y) <= HIT_RADIUS);
  if (hit) {
    handleFound(hit);
    return;
  }
  state.misses += 1;
  state.timeLeft = Math.max(0, state.timeLeft - MISS_PENALTY);
  const miss = placeMark(side === 'left' ? marksLeft : marksRight, p.x, p.y, 'miss');
  miss.textContent = 'x';
  setTimeout(() => miss.remove(), 650);
  setMessage('Not there. -' + MISS_PENALTY + ' seconds.', 'bad');
  if (state.timeLeft <= 0) failLevel();
  syncHud();
}

function useHint() {
  if (state.mode !== 'playing' || state.hintsLeft <= 0) return;
  const remaining = currentLevel().differences.filter(d => !state.found.has(d.id));
  if (!remaining.length) return;
  const target = remaining[Math.floor(Math.random() * remaining.length)];
  state.hintsLeft -= 1;
  state.hintId = target.id;
  clearMarks();
  for (const d of currentLevel().differences) { if (state.found.has(d.id)) addFoundMarks(d); }
  if (!state.found.has(target.id)) {
    placeMark(marksLeft, target.x, target.y, 'mark hint');
    placeMark(marksRight, target.x, target.y, 'mark hint');
  }
  setMessage('Hint: look near "' + target.label.toLowerCase() + '".', 'warn');
  syncHud();
}

function tick(dt) {
  if (state.mode !== 'playing') return;
  state.timeLeft -= dt;
  if (state.timeLeft <= 0) { state.timeLeft = 0; failLevel(); }
  syncHud();
}

let last = 0;
function loop(ts) {
  const dt = Math.min(0.05, (ts - last) / 1000 || 0);
  last = ts;
  tick(dt);
  requestAnimationFrame(loop);
}

left.addEventListener('click', (e) => onPick(e, 'left'));
right.addEventListener('click', (e) => onPick(e, 'right'));
hintBtn.addEventListener('click', useHint);
restartBtn.addEventListener('click', startGame);
playAgain.addEventListener('click', () => {
  if (state.mode === 'won') startGame();
  else if (state.mode === 'lost') resetLevel(state.levelIndex, true);
  else if (state.mode === 'levelclear') resetLevel(state.levelIndex + 1, true);
  else startGame();
});

window.advanceTime = (ms) => {
  const steps = Math.max(1, Math.round(ms / (1000 / 60)));
  for (let i = 0; i < steps; i++) tick(1 / 60);
  render();
  syncHud();
};

window.render_game_to_text = () => {
  const level = currentLevel();
  const payload = {
    coordinateSystem: 'origin top-left, x right, y down, units match canvas pixels 640x480',
    mode: state.mode,
    level: { index: state.levelIndex + 1, total: LEVELS.length, id: level.id, name: level.name },
    found: state.found.size,
    total: level.differences.length,
    remaining: level.differences.map(d => d.id).filter(id => !state.found.has(id)),
    timeLeft: Number(state.timeLeft.toFixed(2)),
    score: state.score,
    misses: state.misses,
    hintsLeft: state.hintsLeft,
    differences: level.differences.map(d => ({ id: d.id, x: d.x, y: d.y, r: d.r, found: state.found.has(d.id) }))
  };
  return JSON.stringify(payload);
};

render();
syncHud();
if (applyShot(state, { LEVELS, LEVEL_TIME, HINTS, render, syncHud, clearMarks, addFoundMarks, setMessage, showOverlay, hideOverlay, placeMark, currentLevel })) {
  render();
  syncHud();
} else {
  startGame();
}
requestAnimationFrame(loop);

