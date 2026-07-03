/**
 * progress.js
 * ------------------------------------------------------------------
 * Tracks and persists the child's learning progress in localStorage:
 *   - which letters have been viewed/completed in Learn mode
 *   - total stars earned (from games + quizzes)
 *   - best quiz scores
 *   - total play time (minutes)
 * ------------------------------------------------------------------
 */

const Progress = (() => {
  const KEY = 'abakadaKids.progress.v1';

  function defaults() {
    return {
      lettersCompleted: {},   // { A: true, B: true, ... }
      stars: 0,
      quizScores: [],         // [{ date, score, total }]
      gamesPlayed: {},        // { matchPicture: 3, listenChoose: 1, ... }
      totalPlaySeconds: 0,
      lastSession: null,
    };
  }

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return defaults();
      return { ...defaults(), ...JSON.parse(raw) };
    } catch (e) {
      return defaults();
    }
  }

  function save(state) {
    localStorage.setItem(KEY, JSON.stringify(state));
  }

  let state = load();
  let sessionStart = Date.now();

  function markLetterComplete(letterId) {
    state.lettersCompleted[letterId] = true;
    save(state);
  }

  function isLetterComplete(letterId) {
    return !!state.lettersCompleted[letterId];
  }

  function completedCount(total) {
    const done = Object.keys(state.lettersCompleted).length;
    return { done, total, percent: total ? Math.round((done / total) * 100) : 0 };
  }

  function addStars(n) {
    state.stars += n;
    save(state);
  }

  function getStars() {
    return state.stars;
  }

  function recordQuizScore(score, total) {
    state.quizScores.push({ date: new Date().toISOString(), score, total });
    if (state.quizScores.length > 20) state.quizScores.shift();
    save(state);
  }

  function bestQuizScore() {
    if (!state.quizScores.length) return null;
    return state.quizScores.reduce((best, s) => (s.score / s.total > best.score / best.total ? s : best));
  }

  function recordGamePlayed(gameId) {
    state.gamesPlayed[gameId] = (state.gamesPlayed[gameId] || 0) + 1;
    save(state);
  }

  function tickPlayTime() {
    const now = Date.now();
    const diffSec = Math.round((now - sessionStart) / 1000);
    if (diffSec > 0) {
      state.totalPlaySeconds += diffSec;
      sessionStart = now;
      save(state);
    }
  }

  function getTotalPlayMinutes() {
    return Math.round(state.totalPlaySeconds / 60);
  }

  function reset() {
    state = defaults();
    save(state);
  }

  function getAll() {
    return state;
  }

  // Save play time when the tab is hidden/closed
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) tickPlayTime();
    else sessionStart = Date.now();
  });
  window.addEventListener('beforeunload', tickPlayTime);
  setInterval(tickPlayTime, 30000);

  return {
    markLetterComplete,
    isLetterComplete,
    completedCount,
    addStars,
    getStars,
    recordQuizScore,
    bestQuizScore,
    recordGamePlayed,
    getTotalPlayMinutes,
    reset,
    getAll,
  };
})();
