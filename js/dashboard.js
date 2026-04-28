/* ====== DASHBOARD.JS — V2.0 Dashboard with 3 widgets ====== */

const Dashboard = (() => {
  const LEVEL_AVATARS = ['⚔️', '🗡️', '🛡️', '👑', '🏆'];

  function render() {
    const state = GameState.get();
    const level = GameState.getCurrentLevel();
    const xpProgress = GameState.getXPProgress();
    const completion = GameState.getCompletionPercent();

    // Player Info
    const avatarEl = document.getElementById('dash-avatar');
    const nameEl = document.getElementById('dash-player-name');
    const levelEl = document.getElementById('dash-player-level');
    if (avatarEl) avatarEl.textContent = LEVEL_AVATARS[level.level - 1] || '⚔️';
    if (nameEl) nameEl.textContent = state.playerName || 'Player';
    if (levelEl) levelEl.textContent = `Level ${level.level}: ${level.title}`;

    // XP Bar
    const xpCurrent = document.getElementById('dash-xp-current');
    const xpNext = document.getElementById('dash-xp-next');
    const xpFill = document.getElementById('dash-xp-fill');
    if (xpCurrent) xpCurrent.textContent = state.xp;
    if (xpNext) xpNext.textContent = xpProgress.nextTotal || state.xp;
    if (xpFill) xpFill.style.width = xpProgress.percent + '%';

    // Streak
    const streakEl = document.getElementById('dash-streak');
    if (streakEl) {
      const count = state.streak.current || 0;
      streakEl.textContent = count + (count === 1 ? ' day' : ' days');
    }

    // V2 Widgets
    renderWidgets(state);

    // Quest Log Summary
    renderQuestLog(state);

    // Badges
    renderBadges(state);

    // Completion
    const compFill = document.getElementById('dash-completion-fill');
    const compText = document.getElementById('dash-completion-text');
    if (compFill) compFill.style.width = completion + '%';
    if (compText) compText.textContent = completion + '%';

    // Quick action buttons
    bindActions();
  }

  function renderWidgets(state) {
    const container = document.getElementById('dash-widgets');
    if (!container) return;

    const todayLog = GameState.getTodayLog();
    const tier2 = GameState.getAllTier2Status();
    const scholar = GameState.getScholarProgress();
    const countdown = GameState.getStreakCountdown();

    // Widget 1: Today's Quest Log
    let logStatus = '';
    if (!todayLog) {
      logStatus = `<div class="dash-widget-row"><span style="color:var(--accent-red)">⚠️ Your daily log is empty</span></div>`;
    } else {
      const mainDone = todayLog.mainQuests ? todayLog.mainQuests.filter(q => q.done).length : 0;
      logStatus = `
        <div class="dash-widget-row"><span>🌅 Morning Quest</span><span>${todayLog.morningQuest ? '✅' : '☐'}</span></div>
        <div class="dash-widget-row"><span>⚔️ Main Quests</span><span>${mainDone}/3</span></div>
      `;
    }

    // Widget 2: Active Quests
    let activeStatus = '';
    if (tier2.total > 0) {
      const pct = Math.round(tier2.completed / tier2.total * 100);
      activeStatus = `
        <div class="completion-bar-container">
          <div class="completion-bar"><div class="completion-bar-fill" style="width:${pct}%"></div></div>
          <span class="completion-label">${tier2.completed}/${tier2.total}</span>
        </div>
        <div class="dash-widget-row" style="margin-top:8px"><span>⏰ Resets in</span><span style="color:var(--accent-gold)">${countdown.text}</span></div>
      `;
    } else {
      activeStatus = `<div class="dash-widget-row"><span style="color:var(--text-dim)">Read articles in the Library to unlock daily quests</span></div>`;
    }

    // Widget 3: Scholar Log
    let scholarStatus = '';
    if (scholar.total > 0) {
      const pct = Math.round(scholar.completed / scholar.total * 100);
      scholarStatus = `
        <div class="completion-bar-container">
          <div class="completion-bar"><div class="completion-bar-fill" style="width:${pct}%;background:linear-gradient(135deg,#3b82f6,#2563eb)"></div></div>
          <span class="completion-label" style="color:var(--accent-blue)">${scholar.completed}/${scholar.total}</span>
        </div>
        <div class="dash-widget-row" style="margin-top:4px"><span>Scholar XP</span><span style="color:var(--accent-blue)">${scholar.xp}</span></div>
      `;
    }

    container.innerHTML = `
      <div class="dash-widget">
        <div class="dash-widget-title">📋 TODAY'S QUEST LOG</div>
        ${logStatus}
        <div class="dash-widget-link" id="widget-log-link">${todayLog ? 'VIEW LOG →' : 'FILL MY LOG →'}</div>
      </div>
      <div class="dash-widget">
        <div class="dash-widget-title">⚡ ACTIVE DAILY QUESTS</div>
        ${activeStatus}
        <div class="dash-widget-link" id="widget-library-link">VIEW IN LIBRARY →</div>
      </div>
      <div class="dash-widget scholar">
        <div class="dash-widget-title">📚 SCHOLAR QUEST LOG</div>
        ${scholarStatus || '<div class="dash-widget-row"><span style="color:var(--text-dim)">Reflection quests — no time pressure</span></div>'}
        <div class="dash-widget-link" id="widget-scholar-link">OPEN SCHOLAR LOG →</div>
      </div>
    `;

    document.getElementById('widget-log-link').addEventListener('click', () => App.showScreen('dailylog'));
    document.getElementById('widget-library-link').addEventListener('click', () => App.showScreen('library'));
    document.getElementById('widget-scholar-link').addEventListener('click', () => App.showScreen('scholar-log'));
  }

  function renderQuestLog(state) {
    const container = document.getElementById('dash-quest-log');
    if (!container) return;
    container.innerHTML = '';
    QUESTS_DATA.forEach((quest, i) => {
      const completed = state.questsCompleted[i];
      const unlocked = GameState.isQuestUnlocked(i);
      const isActive = unlocked && !completed;
      let icon, statusClass;
      if (completed) { icon = '✅'; statusClass = 'completed-name'; }
      else if (isActive) { icon = '⚔️'; statusClass = 'active-name'; }
      else { icon = '🔒'; statusClass = 'locked-name'; }
      const item = document.createElement('div');
      item.className = 'quest-log-item';
      item.innerHTML = `<span class="quest-log-icon">${icon}</span><span class="quest-log-name ${statusClass}">Quest ${i + 1}: ${quest.title}</span>`;
      container.appendChild(item);
    });
  }

  function renderBadges(state) {
    const container = document.getElementById('dash-badges');
    if (!container) return;
    container.innerHTML = '';
    GameState.BADGE_CONFIG.forEach(badge => {
      const earned = state.badges.includes(badge.id);
      const el = document.createElement('div');
      el.className = `badge-item ${earned ? 'earned' : 'locked'}`;
      el.textContent = badge.icon;
      el.title = badge.name;
      container.appendChild(el);
    });
  }

  function bindActions() {
    const viewQuests = document.getElementById('dash-view-quests');
    const actionDaily = document.getElementById('dash-action-daily');
    const actionEbook = document.getElementById('dash-action-ebook');
    const actionLibrary = document.getElementById('dash-action-library');
    if (viewQuests) viewQuests.onclick = () => App.showScreen('quests');
    if (actionDaily) actionDaily.onclick = () => App.showScreen('dailylog');
    if (actionEbook) actionEbook.onclick = () => App.showScreen('ebook');
    if (actionLibrary) actionLibrary.onclick = () => App.showScreen('library');
  }

  return { render };
})();
