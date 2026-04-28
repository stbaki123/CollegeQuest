/* ====== WELCOME-BACK.JS — V2.1 with actual quest text in card ====== */

const WelcomeBack = (() => {
  let overlay = null;
  const MAX_TEXT = 35;

  function trunc(t) { return !t ? '' : t.length > MAX_TEXT ? t.slice(0, MAX_TEXT) + '\u2026' : t; }

  function check() {
    if (!GameState.shouldShowWelcomeBack()) return;
    GameState.markWelcomeBackShown();
    show();
  }

  function show() {
    overlay = document.createElement('div');
    overlay.className = 'welcome-back-overlay';
    overlay.id = 'welcome-back-overlay';
    overlay.innerHTML = `
      <div class="wb-text-block" id="wb-text-block">
        <p class="wb-line" id="wb-line-1"></p>
        <p class="wb-line" id="wb-line-2"></p>
        <p class="wb-line" id="wb-line-3"></p>
        <p class="wb-line" id="wb-line-4"></p>
      </div>
      <div id="wb-card-container" style="display:none;width:100%;max-width:400px"></div>
    `;
    document.body.appendChild(overlay);
    runSequence();
  }

  async function runSequence() {
    const state = GameState.get();
    const name = state.playerName || 'PLAYER';
    const streakBroken = GameState.isStreakBroken();

    await typeText('wb-line-1', 'SYSTEM ONLINE...', 40);
    await wait(500);
    await typeText('wb-line-2', `WELCOME BACK, ${name.toUpperCase()}`, 30);
    await wait(500);
    await typeText('wb-line-3', 'CHECKING QUEST STATUS...', 35);
    await wait(500);
    await typeText('wb-line-4', 'YOUR DAILY QUESTS AWAIT, PLAYER.', 30);
    await wait(600);

    showCard(state, streakBroken);

    setTimeout(() => { if (overlay && overlay.parentNode) dismiss(); }, 8000);
  }

  function showCard(state, streakBroken) {
    const todayLog = GameState.getTodayLog();
    const tier2 = GameState.getAllTier2Status();
    const cardContainer = document.getElementById('wb-card-container');
    if (!cardContainer) return;

    let streakHTML = '';
    if (streakBroken) {
      streakHTML = `<div class="wb-streak-msg"><span class="wb-flame out">\uD83D\uDD25</span> YOUR STREAK HAS ENDED.<br>But every legend has a restart.<br>Begin again today, ${state.playerName}.</div>`;
    } else if (state.streak.current > 0) {
      streakHTML = `<div class="wb-streak-msg active"><span class="wb-flame">\uD83D\uDD25</span> STREAK: ${state.streak.current} days</div>`;
    }

    let logSection = '';
    if (!todayLog) {
      logSection = `<div class="wb-card-section"><div class="wb-card-label">\u2694\uFE0F YOUR QUEST LOG FOR TODAY</div><div class="wb-card-text" style="color:var(--accent-red)">\u26A0\uFE0F Quest log not filled yet.<br>Start here first, Player.</div></div>`;
    } else {
      logSection = buildLogSection(todayLog);
    }

    let activeSection = '';
    if (tier2.total > 0) {
      activeSection = `<div class="wb-card-section"><div class="wb-card-label">\u26A1 ACTIVE QUESTS AVAILABLE</div><div class="wb-card-text">${tier2.completed}/${tier2.total} daily quests complete</div></div>`;
    }

    cardContainer.innerHTML = `
      <div class="wb-card">
        ${streakHTML}
        ${logSection}
        ${activeSection}
        <div class="wb-card-actions">
          <button class="btn btn-primary btn-glow" id="wb-fill-log">${todayLog ? 'VIEW LOG' : 'FILL MY LOG'}</button>
          <button class="btn btn-secondary" id="wb-dashboard">DASHBOARD</button>
        </div>
      </div>
    `;
    cardContainer.style.display = 'flex';
    cardContainer.style.justifyContent = 'center';

    document.getElementById('wb-fill-log').addEventListener('click', () => { dismiss(); App.showScreen('dailylog'); });
    document.getElementById('wb-dashboard').addEventListener('click', () => { dismiss(); App.showScreen('dashboard'); });
  }

  function buildLogSection(log) {
    const mq = log.mainQuests || [];
    const mainDone = mq.filter(q => q.done).length;
    const mainTotal = mq.filter(q => q.text && q.text.trim()).length;

    let items = '';

    // Morning quest
    if (log.morningQuest && log.morningQuest.trim()) {
      items += `<div class="wb-log-item done">\uD83C\uDF05 \u2705 ${trunc(log.morningQuest)}</div>`;
    } else {
      items += `<div class="wb-log-item muted">\uD83C\uDF05 <em>[No morning quest set]</em></div>`;
    }

    // Main quests summary
    if (mainTotal > 0) {
      items += `<div class="wb-log-item">\u2694\uFE0F ${mainDone}/${mainTotal} Main Quests complete</div>`;
      mq.forEach(q => {
        if (q.text && q.text.trim()) {
          items += `<div class="wb-log-subitem ${q.done ? 'done' : ''}">${q.done ? '\u2705' : '\u2610'} ${trunc(q.text)}</div>`;
        }
      });
    } else {
      items += `<div class="wb-log-item muted">\u2694\uFE0F <em>[No main quests set]</em></div>`;
    }

    // Boss prep
    if (log.bossPrep && log.bossPrep.trim()) {
      items += `<div class="wb-log-item boss">\uD83D\uDC7E ${trunc(log.bossPrep)}</div>`;
    }

    return `<div class="wb-card-section"><div class="wb-card-label">\u2694\uFE0F YOUR QUEST LOG FOR TODAY</div><div class="wb-card-text">${items}</div></div>`;
  }

  function dismiss() {
    if (overlay && overlay.parentNode) {
      overlay.style.opacity = '0';
      overlay.style.transition = 'opacity 0.4s ease';
      setTimeout(() => { if (overlay.parentNode) overlay.parentNode.removeChild(overlay); overlay = null; }, 400);
    }
  }

  function typeText(elementId, text, speed) {
    return new Promise(resolve => {
      const el = document.getElementById(elementId);
      if (!el) { resolve(); return; }
      let i = 0;
      el.classList.add('typewriter-cursor');
      const interval = setInterval(() => {
        el.textContent = text.slice(0, ++i);
        if (i >= text.length) { clearInterval(interval); el.classList.remove('typewriter-cursor'); resolve(); }
      }, speed);
    });
  }

  function wait(ms) { return new Promise(r => setTimeout(r, ms)); }

  return { check, dismiss };
})();
