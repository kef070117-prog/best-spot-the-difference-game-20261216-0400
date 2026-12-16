export function applyShot(state, api) {
  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  if (!shot) return false;
  const { LEVELS, LEVEL_TIME, HINTS, clearMarks, addFoundMarks, setMessage, showOverlay, hideOverlay, currentLevel } = api;

  function setupLevel(index, foundIds, timeLeft, score, misses, hintsLeft) {
    state.mode = 'playing';
    state.levelIndex = index;
    state.found = new Set(foundIds);
    state.timeLeft = timeLeft;
    state.hintsLeft = hintsLeft;
    state.score = score;
    state.misses = misses;
    state.hintId = null;
    clearMarks();
    for (const d of LEVELS[index].differences) { if (state.found.has(d.id)) addFoundMarks(d); }
    hideOverlay();
  }

  if (shot === 'market') {
    setupLevel(0, ['apple','bird'], 58, 240, 1, 2);
    setMessage('Level 1: Sunny Market. 3 differences remain.', 'info');
  } else if (shot === 'harbor') {
    setupLevel(1, ['flag','moon','crate'], 41, 860, 1, 1);
    setMessage('Level 2: Harbor Dusk. 2 differences remain.', 'info');
  } else if (shot === 'cafe') {
    setupLevel(2, ['lamp','cake','poster','clock','cup'], 29, 1960, 2, 0);
    state.mode = 'won';
    setMessage('All scenes cleared. 15/15 found.', 'good');
    showOverlay('All scenes cleared!', 'You found all 15 differences across 3 levels. Final score: 1960.', 'Play again', 'Victory');
  } else if (shot === 'title') {
    setupLevel(0, [], LEVEL_TIME[0], 0, 0, HINTS);
    setMessage('Triptych Hunt: 3 scenes, 15 differences. Click either picture.', 'info');
  } else {
    return false;
  }
  return true;
}
