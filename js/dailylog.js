/* ====== DAILYLOG.JS — V2.1 Daily quest log with live-sync to floating tracker ====== */

const DailyLog = (() => {
  let todaySaved = false;
  let liveDebounce = null;

  function render() {
    const today = new Date();
    const dateStr = today.toLocaleDateString('en-US', {
      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    });
    const dateEl = document.getElementById('dailylog-date');
    if (dateEl) dateEl.textContent = dateStr;

    // Load today's log if exists
    const existing = GameState.getTodayLog();
    if (existing) {
      populateForm(existing);
      todaySaved = true;
    } else {
      clearForm();
      todaySaved = false;
    }

    bindEvents();
    bindLiveSync();
  }

  function populateForm(log) {
    const morning = document.getElementById('log-morning');
    if (morning) morning.value = log.morningQuest || '';

    for (let i = 1; i <= 3; i++) {
      const input = document.getElementById(`main-q${i}`);
      const check = document.getElementById(`main-q${i}-check`);
      if (input && log.mainQuests) input.value = log.mainQuests[i - 1]?.text || '';
      if (check && log.mainQuests) check.checked = log.mainQuests[i - 1]?.done || false;
    }

    for (let i = 1; i <= 2; i++) {
      const input = document.getElementById(`side-q${i}`);
      const check = document.getElementById(`side-q${i}-check`);
      if (input && log.sideQuests) input.value = log.sideQuests[i - 1]?.text || '';
      if (check && log.sideQuests) check.checked = log.sideQuests[i - 1]?.done || false;
    }

    const boss = document.getElementById('log-boss');
    if (boss) boss.value = log.bossPrep || '';

    const reflection = document.getElementById('log-reflection');
    if (reflection) reflection.value = log.reflection || '';
  }

  function clearForm() {
    const fields = ['log-morning', 'main-q1', 'main-q2', 'main-q3', 'side-q1', 'side-q2', 'log-boss', 'log-reflection'];
    fields.forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = '';
    });
    const checks = ['main-q1-check', 'main-q2-check', 'main-q3-check', 'side-q1-check', 'side-q2-check'];
    checks.forEach(id => {
      const el = document.getElementById(id);
      if (el) el.checked = false;
    });
  }

  function gatherFormData() {
    return {
      morningQuest: document.getElementById('log-morning')?.value || '',
      mainQuests: [
        { text: document.getElementById('main-q1')?.value || '', done: document.getElementById('main-q1-check')?.checked || false },
        { text: document.getElementById('main-q2')?.value || '', done: document.getElementById('main-q2-check')?.checked || false },
        { text: document.getElementById('main-q3')?.value || '', done: document.getElementById('main-q3-check')?.checked || false },
      ],
      sideQuests: [
        { text: document.getElementById('side-q1')?.value || '', done: document.getElementById('side-q1-check')?.checked || false },
        { text: document.getElementById('side-q2')?.value || '', done: document.getElementById('side-q2-check')?.checked || false },
      ],
      bossPrep: document.getElementById('log-boss')?.value || '',
      reflection: document.getElementById('log-reflection')?.value || '',
    };
  }

  // ── Live-sync: auto-save on every input/check change ──
  function bindLiveSync() {
    const textFields = ['log-morning', 'main-q1', 'main-q2', 'main-q3', 'side-q1', 'side-q2', 'log-boss', 'log-reflection'];
    const checkFields = ['main-q1-check', 'main-q2-check', 'main-q3-check', 'side-q1-check', 'side-q2-check'];

    // Text inputs: debounced auto-save as player types
    textFields.forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('input', () => {
        if (liveDebounce) clearTimeout(liveDebounce);
        liveDebounce = setTimeout(() => liveSave(), 300);
      });
    });

    // Checkboxes: immediate save on change
    checkFields.forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('change', () => liveSave());
    });
  }

  function liveSave() {
    const data = gatherFormData();
    // Only live-save if the form has at least some content
    const hasContent = data.morningQuest || data.mainQuests.some(q => q.text) || data.sideQuests.some(q => q.text) || data.bossPrep;
    if (hasContent) {
      GameState.saveDailyLog(data);
      todaySaved = true;
      // GameState.saveDailyLog calls notifyListeners(),
      // which triggers FloatingTracker.update() via the onChange listener
    }
  }

  function saveLog() {
    const data = gatherFormData();
    if (!data.morningQuest && !data.mainQuests.some(q => q.text)) {
      alert('Please fill in at least your Morning Quest or one Main Quest!');
      return;
    }

    GameState.saveDailyLog(data);

    if (!todaySaved) {
      const streakUpdated = GameState.updateStreak();
      const result = GameState.addXP(10);
      App.showXPNotification('+10 XP \u2014 Daily Log Saved!');
      if (result.leveledUp) {
        setTimeout(() => App.showLevelUp(result.newLevel), 1200);
      }
      todaySaved = true;
    } else {
      App.showXPNotification('\uD83D\uDCDD Log Updated!');
    }
  }

  function exportLog() {
    const data = gatherFormData();
    const today = new Date().toLocaleDateString('en-US', {
      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    });

    let text = `\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\n`;
    text += `  COLLEGEQUEST DAILY LOG\n`;
    text += `  ${today}\n`;
    text += `\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\n\n`;
    text += `\uD83C\uDF05 MORNING QUEST\n   ${data.morningQuest || '(empty)'}\n\n`;
    text += `\u2694\uFE0F MAIN QUESTS\n`;
    data.mainQuests.forEach((q, i) => {
      text += `   ${q.done ? '\u2705' : '\u2610'} ${q.text || '(empty)'}\n`;
    });
    text += `\n\uD83C\uDFAF SIDE QUESTS\n`;
    data.sideQuests.forEach((q, i) => {
      text += `   ${q.done ? '\u2705' : '\u2610'} ${q.text || '(empty)'}\n`;
    });
    text += `\n\uD83D\uDC79 BOSS PREP\n   ${data.bossPrep || '(empty)'}\n\n`;
    text += `\uD83D\uDD2E REFLECTION\n   ${data.reflection || '(empty)'}\n\n`;
    text += `\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\n`;
    text += `  Generated by CollegeQuest\n`;
    text += `\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550`;

    navigator.clipboard.writeText(text).then(() => {
      App.showXPNotification('\uD83D\uDCCB Copied to clipboard!');
    }).catch(() => {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      App.showXPNotification('\uD83D\uDCCB Copied to clipboard!');
    });
  }

  function renderHistory() {
    const container = document.getElementById('history-list');
    if (!container) return;
    const state = GameState.get();
    const logs = [...state.dailyLogs].reverse();

    if (logs.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">\uD83D\uDCDD</div>
          <p class="empty-state-text">No logs yet. Start your first daily quest!</p>
        </div>
      `;
      return;
    }

    container.innerHTML = '';
    logs.forEach(log => {
      const card = document.createElement('div');
      card.className = 'history-card fade-in-up';
      let itemsHtml = '';
      if (log.morningQuest) itemsHtml += `<div class="history-card-item">\uD83C\uDF05 ${log.morningQuest}</div>`;
      if (log.mainQuests) {
        log.mainQuests.forEach(q => {
          if (q.text) itemsHtml += `<div class="history-card-item">${q.done ? '\u2705' : '\u2694\uFE0F'} ${q.text}</div>`;
        });
      }
      if (log.reflection) itemsHtml += `<div class="history-card-item">\uD83D\uDD2E ${log.reflection}</div>`;

      card.innerHTML = `
        <div class="history-card-date">${new Date(log.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</div>
        ${itemsHtml}
      `;
      container.appendChild(card);
    });
  }

  function bindEvents() {
    const saveBtn = document.getElementById('log-save');
    const exportBtn = document.getElementById('log-export');
    const tabToday = document.getElementById('tab-today');
    const tabHistory = document.getElementById('tab-history');

    if (saveBtn) saveBtn.onclick = saveLog;
    if (exportBtn) exportBtn.onclick = exportLog;

    if (tabToday) tabToday.onclick = () => {
      tabToday.classList.add('active');
      tabHistory.classList.remove('active');
      document.getElementById('dailylog-form').style.display = 'block';
      document.getElementById('dailylog-history').style.display = 'none';
    };

    if (tabHistory) tabHistory.onclick = () => {
      tabHistory.classList.add('active');
      tabToday.classList.remove('active');
      document.getElementById('dailylog-form').style.display = 'none';
      document.getElementById('dailylog-history').style.display = 'block';
      renderHistory();
    };
  }

  return { render };
})();
