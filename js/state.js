/* ====== STATE.JS — V2.0 State Management with Tier 2/3/Scholar Support ====== */

const GameState = (() => {
  const STORAGE_KEY = 'collegequest_v2';

  const LEVEL_CONFIG = [
    { level: 1, title: 'Freshman Player', xpRequired: 0, icon: '⚔️' },
    { level: 2, title: 'Rising Student', xpRequired: 200, icon: '🗡️' },
    { level: 3, title: 'Disciplined Scholar', xpRequired: 450, icon: '🛡️' },
    { level: 4, title: 'Quest Master', xpRequired: 750, icon: '👑' },
    { level: 5, title: 'College Legend', xpRequired: 1100, icon: '🏆' },
  ];

  const BADGE_CONFIG = [
    { id: 'quest1', name: 'Enemy Identified', icon: '🔍', quest: 0 },
    { id: 'quest2', name: 'Study Warrior', icon: '📖', quest: 1 },
    { id: 'quest3', name: 'Note Master', icon: '✏️', quest: 2 },
    { id: 'quest4', name: 'Daily Grinder', icon: '📋', quest: 3 },
    { id: 'quest5', name: 'Boss Slayer', icon: '👹', quest: 4 },
    { id: 'reflective-scholar', name: 'The Reflective Scholar', icon: '📚' },
    { id: 'week-streak', name: 'Week Warrior', icon: '🔥' },
    { id: 'legendary-streak', name: 'Legendary Streak', icon: '🏆' },
  ];

  const DEFAULT_STATE = {
    playerName: '',
    level: 1,
    xp: 0,
    questsCompleted: [false, false, false, false, false],
    quizScores: [null, null, null, null, null],
    badges: [],
    dailyLogs: [],
    streak: { current: 0, lastDate: null },
    libraryRead: {},
    ebookProgress: { lastChapter: 0 },
    onboardingComplete: false,
    createdAt: null,
    // V2 additions
    tier2Completions: {},
    scholarQuests: {},
    scholarXP: 0,
    scholarBadge: false,
    lastVisitDate: null,
    welcomeBackShown: {},
  };

  let state = null;
  let listeners = [];

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        state = { ...DEFAULT_STATE, ...parsed };
        // Migrate V1 libraryRead array to object
        if (Array.isArray(state.libraryRead)) {
          const old = state.libraryRead;
          state.libraryRead = {};
          const legacyIds = ['gym-training','financial-literacy','mental-health','time-management','good-habits'];
          old.forEach((read, i) => { if (read && legacyIds[i]) state.libraryRead[legacyIds[i]] = true; });
          save();
        }
      } else {
        // Try V1 migration
        const v1 = localStorage.getItem('collegequest_v1');
        if (v1) {
          const parsed = JSON.parse(v1);
          state = { ...DEFAULT_STATE, ...parsed };
          if (Array.isArray(state.libraryRead)) {
            const old = state.libraryRead;
            state.libraryRead = {};
            const legacyIds = ['gym-training','financial-literacy','mental-health','time-management','good-habits'];
            old.forEach((read, i) => { if (read && legacyIds[i]) state.libraryRead[legacyIds[i]] = true; });
          }
          save();
        } else {
          state = { ...DEFAULT_STATE };
        }
      }
    } catch (e) {
      console.warn('Failed to load state, resetting:', e);
      state = { ...DEFAULT_STATE };
    }
    return state;
  }

  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { console.warn('Save failed:', e); }
  }

  function get() { if (!state) load(); return state; }

  function update(changes) { state = { ...state, ...changes }; save(); notifyListeners(); return state; }

  function onChange(fn) { listeners.push(fn); }
  function notifyListeners() { listeners.forEach(fn => fn(state)); }

  // ── XP & Leveling ──
  function addXP(amount) {
    const oldLevel = getCurrentLevel();
    state.xp += amount;
    const newLevel = getCurrentLevel();
    state.level = newLevel.level;
    // Streak badges
    if (state.streak.current >= 7 && !state.badges.includes('week-streak')) state.badges.push('week-streak');
    if (state.streak.current >= 30 && !state.badges.includes('legendary-streak')) state.badges.push('legendary-streak');
    save(); notifyListeners();
    return { oldLevel, newLevel, leveledUp: newLevel.level > oldLevel.level };
  }

  function getCurrentLevel() {
    let current = LEVEL_CONFIG[0];
    for (const lv of LEVEL_CONFIG) { if (state.xp >= lv.xpRequired) current = lv; else break; }
    return current;
  }

  function getNextLevel() {
    const current = getCurrentLevel();
    const idx = LEVEL_CONFIG.findIndex(l => l.level === current.level);
    return idx < LEVEL_CONFIG.length - 1 ? LEVEL_CONFIG[idx + 1] : null;
  }

  function getXPProgress() {
    const current = getCurrentLevel();
    const next = getNextLevel();
    if (!next) return { current: state.xp, needed: current.xpRequired, percent: 100 };
    const xpInLevel = state.xp - current.xpRequired;
    const xpNeeded = next.xpRequired - current.xpRequired;
    return { current: state.xp, levelXP: xpInLevel, needed: xpNeeded, nextTotal: next.xpRequired,
      percent: Math.min(100, Math.floor((xpInLevel / xpNeeded) * 100)) };
  }

  // ── Main Quests ──
  function completeQuest(questIndex) {
    if (questIndex < 0 || questIndex > 4) return;
    state.questsCompleted[questIndex] = true;
    const badge = BADGE_CONFIG[questIndex];
    if (badge && !state.badges.includes(badge.id)) state.badges.push(badge.id);
    save(); notifyListeners();
  }
  function setQuizScore(qi, s) { state.quizScores[qi] = s; save(); }
  function isQuestUnlocked(qi) { return qi === 0 ? true : state.questsCompleted[qi - 1] === true; }

  // ── Streak ──
  function updateStreak() {
    const today = _todayStr();
    if (state.streak.lastDate === today) return false;
    const yesterday = _dateStr(Date.now() - 86400000);
    if (state.streak.lastDate === yesterday) { state.streak.current += 1; }
    else if (state.streak.lastDate !== today) { state.streak.current = 1; }
    state.streak.lastDate = today;
    save(); notifyListeners(); return true;
  }

  function isStreakBroken() {
    if (!state.streak.lastDate) return false;
    const today = _todayStr();
    const yesterday = _dateStr(Date.now() - 86400000);
    return state.streak.lastDate !== today && state.streak.lastDate !== yesterday && state.streak.current > 0;
  }

  function getStreakCountdown() {
    const now = new Date();
    const midnight = new Date(now); midnight.setHours(24, 0, 0, 0);
    const diff = midnight - now;
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    return { hours: h, minutes: m, text: `${h}h ${m}m` };
  }

  // ── Daily Log ──
  function saveDailyLog(log) {
    const today = _todayStr();
    const existingIdx = state.dailyLogs.findIndex(l => l.date === today);
    const entry = { ...log, date: today };
    if (existingIdx >= 0) state.dailyLogs[existingIdx] = entry; else state.dailyLogs.push(entry);
    save(); notifyListeners(); return entry;
  }
  function getTodayLog() { return state.dailyLogs.find(l => l.date === _todayStr()) || null; }

  // ── Library (ID-based) ──
  function markLibraryReadById(articleId) {
    if (state.libraryRead[articleId]) return false;
    state.libraryRead[articleId] = true;
    save(); notifyListeners(); return true;
  }
  function isLibraryRead(articleId) { return !!state.libraryRead[articleId]; }

  // ── Tier 2 Daily Quests ──
  function _todayStr() { return new Date().toISOString().split('T')[0]; }
  function _dateStr(ms) { return new Date(ms).toISOString().split('T')[0]; }

  function completeTier2Quest(articleId, questIndex) {
    const today = _todayStr();
    if (!state.tier2Completions[today]) state.tier2Completions[today] = {};
    if (!state.tier2Completions[today][articleId]) state.tier2Completions[today][articleId] = [];
    if (!state.tier2Completions[today][articleId].includes(questIndex)) {
      state.tier2Completions[today][articleId].push(questIndex);
    }
    save(); notifyListeners();
  }

  function getTier2Status(articleId) {
    const today = _todayStr();
    return (state.tier2Completions[today] && state.tier2Completions[today][articleId]) || [];
  }

  function getAllTier2Status() {
    const today = _todayStr();
    const todayData = state.tier2Completions[today] || {};
    let completed = 0, total = 0;
    const tier2Articles = LIBRARY_DATA ? LIBRARY_DATA.filter(a => a.tier === 'tier2' || a.tier === 'tier2+tier3') : [];
    tier2Articles.forEach(a => {
      const questCount = a.dailyQuests ? a.dailyQuests.length : 0;
      total += questCount;
      completed += (todayData[a.id] || []).length;
    });
    return { completed, total };
  }

  function checkMidnightReset() {
    const today = _todayStr();
    if (state.lastVisitDate && state.lastVisitDate !== today) {
      // Clean old tier2 data (keep last 7 days only)
      const keys = Object.keys(state.tier2Completions);
      keys.forEach(k => { if (k < _dateStr(Date.now() - 7 * 86400000)) delete state.tier2Completions[k]; });
    }
    state.lastVisitDate = today;
    save();
  }

  // ── Scholar Quests ──
  function completeScholarQuest(questId, inputValue) {
    state.scholarQuests[questId] = { completed: true, input: inputValue, date: _todayStr() };
    const questData = typeof SCHOLAR_QUESTS_DATA !== 'undefined' ? SCHOLAR_QUESTS_DATA.find(q => q.id === questId) : null;
    if (questData) state.scholarXP += questData.reward;
    // Check all-complete
    if (typeof SCHOLAR_QUESTS_DATA !== 'undefined') {
      const allDone = SCHOLAR_QUESTS_DATA.every(q => state.scholarQuests[q.id] && state.scholarQuests[q.id].completed);
      if (allDone && !state.scholarBadge) {
        state.scholarBadge = true;
        state.scholarXP += SCHOLAR_COMPLETION_REWARD.totalXP;
        if (!state.badges.includes('reflective-scholar')) state.badges.push('reflective-scholar');
      }
    }
    save(); notifyListeners();
  }

  function getScholarProgress() {
    if (typeof SCHOLAR_QUESTS_DATA === 'undefined') return { completed: 0, total: 0, xp: 0 };
    const completed = SCHOLAR_QUESTS_DATA.filter(q => state.scholarQuests[q.id] && state.scholarQuests[q.id].completed).length;
    return { completed, total: SCHOLAR_QUESTS_DATA.length, xp: state.scholarXP };
  }

  function isScholarQuestComplete(questId) {
    return !!(state.scholarQuests[questId] && state.scholarQuests[questId].completed);
  }

  // ── Welcome Back ──
  function shouldShowWelcomeBack() {
    if (!state.onboardingComplete) return false;
    const today = _todayStr();
    if (state.welcomeBackShown[today]) return false;
    if (!state.lastVisitDate) return false;
    return state.lastVisitDate !== today;
  }

  function markWelcomeBackShown() {
    state.welcomeBackShown[_todayStr()] = true;
    // Clean old entries
    const keys = Object.keys(state.welcomeBackShown);
    keys.forEach(k => { if (k < _dateStr(Date.now() - 3 * 86400000)) delete state.welcomeBackShown[k]; });
    save();
  }

  // ── Completion ──
  function getCompletionPercent() {
    let total = 0, completed = 0;
    total += 50; completed += state.questsCompleted.filter(Boolean).length * 10;
    const libCount = Object.keys(state.libraryRead).filter(k => state.libraryRead[k]).length;
    total += 50; completed += Math.min(10, libCount) * 5;
    total += 25; completed += Math.min(5, state.dailyLogs.length) * 5;
    return Math.round((completed / total) * 100);
  }

  function reset() { state = { ...DEFAULT_STATE }; save(); notifyListeners(); }

  return {
    load, save, get, update, onChange,
    addXP, getCurrentLevel, getNextLevel, getXPProgress,
    completeQuest, setQuizScore, isQuestUnlocked,
    updateStreak, isStreakBroken, getStreakCountdown,
    saveDailyLog, getTodayLog,
    markLibraryReadById, isLibraryRead,
    completeTier2Quest, getTier2Status, getAllTier2Status, checkMidnightReset,
    completeScholarQuest, getScholarProgress, isScholarQuestComplete,
    shouldShowWelcomeBack, markWelcomeBackShown,
    getCompletionPercent, reset,
    LEVEL_CONFIG, BADGE_CONFIG,
  };
})();
