/* ====== FLOATING-TRACKER.JS — V2.1 Live quest tracker with real content ====== */

const FloatingTracker = (() => {
  let btn = null, panel = null, overlayEl = null;
  let isOpen = false;
  let currentScreen = 'dashboard';

  const MAX_TEXT = 35;
  function trunc(text) {
    if (!text) return '';
    return text.length > MAX_TEXT ? text.slice(0, MAX_TEXT) + '\u2026' : text;
  }

  function init() {
    createElements();
    update();
    GameState.onChange(() => update());
  }

  function createElements() {
    btn = document.createElement('button');
    btn.className = 'floating-tracker-btn';
    btn.id = 'floating-tracker-btn';
    btn.innerHTML = '\u2694\uFE0F<span class="tracker-badge" id="tracker-badge" style="display:none"></span>';
    btn.addEventListener('click', toggle);
    document.body.appendChild(btn);

    overlayEl = document.createElement('div');
    overlayEl.className = 'floating-tracker-overlay';
    overlayEl.id = 'floating-tracker-overlay';
    overlayEl.addEventListener('click', close);
    document.body.appendChild(overlayEl);

    panel = document.createElement('div');
    panel.className = 'floating-tracker-panel';
    panel.id = 'floating-tracker-panel';
    document.body.appendChild(panel);
  }

  function toggle() {
    if (btn.classList.contains('dot-mode')) return;
    isOpen ? close() : open();
  }

  function open() {
    isOpen = true;
    renderPanel();
    panel.classList.add('open');
    overlayEl.classList.add('open');
  }

  function close() {
    isOpen = false;
    panel.classList.remove('open');
    overlayEl.classList.remove('open');
  }

  function setScreen(screen) {
    currentScreen = screen;
    if (!btn) return;
    if (screen === 'dailylog') { btn.style.display = 'none'; return; }
    btn.style.display = 'flex';
    if (screen === 'ebook-reader') { btn.classList.add('dot-mode'); }
    else { btn.classList.remove('dot-mode'); }
    update();
  }

  function update() {
    if (!btn) return;
    const todayLog = GameState.getTodayLog();
    const tier2 = GameState.getAllTier2Status();
    const badge = document.getElementById('tracker-badge');

    btn.classList.remove('urgent', 'normal', 'alldone');

    if (!todayLog) {
      btn.classList.add('urgent');
      if (badge) { badge.style.display = 'flex'; badge.className = 'tracker-badge red-bg'; badge.textContent = '!'; }
    } else if (tier2.completed < tier2.total) {
      btn.classList.add('normal');
      const remaining = tier2.total - tier2.completed;
      if (badge) { badge.style.display = 'flex'; badge.className = 'tracker-badge purple-bg'; badge.textContent = remaining; }
    } else {
      btn.classList.add('alldone');
      if (badge) { badge.style.display = 'flex'; badge.className = 'tracker-badge gold-bg'; badge.textContent = '\u2713'; }
    }

    if (isOpen) renderPanel();
  }

  function renderPanel() {
    const state = GameState.get();
    const todayLog = GameState.getTodayLog();
    const tier2 = GameState.getAllTier2Status();
    const countdown = GameState.getStreakCountdown();

    let logHTML = '';
    if (!todayLog) {
      // ── Empty state ──
      logHTML = `
        <div class="ftp-quest-item empty">\u26A0\uFE0F Quest log is empty.<br>Fill it now, Player.</div>
        <div style="margin-top:8px"><button class="btn btn-primary btn-sm" id="ftp-fill-log">FILL MY LOG \u2192</button></div>`;
    } else {
      logHTML = renderQuestItems(todayLog);
    }

    // Tier 2 active quests
    let tier2HTML = '';
    const tier2Articles = typeof LIBRARY_DATA !== 'undefined' ? LIBRARY_DATA.filter(a => a.tier === 'tier2' || a.tier === 'tier2+tier3') : [];
    tier2Articles.forEach(a => {
      const done = GameState.getTier2Status(a.id);
      const questCount = a.dailyQuests ? a.dailyQuests.length : 0;
      const icon = done.length >= questCount ? '\u2705' : '\u26A1';
      tier2HTML += `<div class="ftp-quest-item ${done.length >= questCount ? 'done' : ''}">${icon} ${a.title} (${done.length}/${questCount})</div>`;
    });

    panel.innerHTML = `
      <div class="ftp-header">
        <div>
          <div class="ftp-title">\u2694\uFE0F DAILY QUESTS</div>
          <div class="ftp-stats">\uD83D\uDD25 Streak: ${state.streak.current} days &nbsp;\u00B7&nbsp; Resets in: ${countdown.text}</div>
        </div>
        <button class="ftp-close" id="ftp-close">\u2715</button>
      </div>
      <div class="ftp-section">
        <div class="ftp-section-title">\u2694\uFE0F TODAY'S MAIN QUEST LOG</div>
        ${logHTML}
      </div>
      <div class="ftp-divider"></div>
      <div class="ftp-section">
        <div class="ftp-section-title">\u26A1 ACTIVE DAILY QUESTS</div>
        ${tier2HTML || '<div class="ftp-quest-item empty">No active daily quests</div>'}
      </div>
    `;

    document.getElementById('ftp-close').addEventListener('click', close);
    const fillBtn = document.getElementById('ftp-fill-log');
    if (fillBtn) fillBtn.addEventListener('click', () => { close(); App.showScreen('dailylog'); });
    const viewBtn = document.getElementById('ftp-view-log');
    if (viewBtn) viewBtn.addEventListener('click', () => { close(); App.showScreen('dailylog'); });
  }

  function renderQuestItems(log) {
    const mq = log.mainQuests || [];
    const sq = log.sideQuests || [];
    let html = '';

    // ── Morning Quest (text-only, no checkbox) ──
    if (log.morningQuest && log.morningQuest.trim()) {
      html += `<div class="ftp-quest-item done ftp-morning">\uD83C\uDF05 \u2705 ${trunc(log.morningQuest)}</div>`;
    } else {
      html += `<div class="ftp-quest-item ftp-empty-field">\uD83C\uDF05 <em>[No morning quest set]</em></div>`;
    }

    // ── Main Quests (3 slots) ──
    for (let i = 0; i < 3; i++) {
      const q = mq[i];
      const text = q && q.text && q.text.trim() ? q.text : null;
      const done = q ? q.done : false;
      if (text) {
        html += `<div class="ftp-quest-item ${done ? 'done' : ''}">\u2694\uFE0F ${done ? '\u2705' : '\u2610'} ${trunc(text)}</div>`;
      } else {
        html += `<div class="ftp-quest-item ftp-empty-field">\u2694\uFE0F <em>[Not set]</em></div>`;
      }
    }

    // ── Side Quests (2 slots) ──
    for (let i = 0; i < 2; i++) {
      const q = sq[i];
      const text = q && q.text && q.text.trim() ? q.text : null;
      const done = q ? q.done : false;
      if (text) {
        html += `<div class="ftp-quest-item ${done ? 'done' : ''}">\uD83C\uDFAF ${done ? '\u2705' : '\u2610'} ${trunc(text)}</div>`;
      } else {
        html += `<div class="ftp-quest-item ftp-empty-field">\uD83C\uDFAF <em>[Not set]</em></div>`;
      }
    }

    // ── Boss Prep (text-only, no checkbox) ──
    if (log.bossPrep && log.bossPrep.trim()) {
      html += `<div class="ftp-quest-item ftp-boss">\uD83D\uDC7E ${trunc(log.bossPrep)}</div>`;
    } else {
      html += `<div class="ftp-quest-item ftp-empty-field">\uD83D\uDC7E <em>[No boss fight today]</em></div>`;
    }

    html += `<div style="margin-top:8px"><button class="btn btn-secondary btn-sm" id="ftp-view-log">View Full Log \u2192</button></div>`;
    return html;
  }

  return { init, update, setScreen, close };
})();
