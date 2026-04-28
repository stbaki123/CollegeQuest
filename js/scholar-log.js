/* ====== SCHOLAR-LOG.JS — Blue-themed scholar quest system ====== */

const ScholarLog = (() => {
  function render() {
    const container = document.getElementById('scholar-log-content');
    if (!container) return;
    const progress = GameState.getScholarProgress();

    let questsHTML = '';
    const articleGroups = {};
    SCHOLAR_QUESTS_DATA.forEach(q => {
      if (!articleGroups[q.articleId]) articleGroups[q.articleId] = [];
      articleGroups[q.articleId].push(q);
    });

    for (const [articleId, quests] of Object.entries(articleGroups)) {
      const article = LIBRARY_DATA.find(a => a.id === articleId);
      const articleTitle = article ? article.title : articleId;
      questsHTML += `<h3 style="color:var(--accent-blue);font-family:var(--font-display);font-size:.75rem;letter-spacing:.06em;margin:20px 0 10px">${article ? article.icon : '📚'} ${articleTitle}</h3>`;
      quests.forEach(q => { questsHTML += renderQuestCard(q); });
    }

    let rewardHTML = '';
    if (progress.completed >= progress.total && progress.total > 0) {
      rewardHTML = `
        <div class="scholar-reward-card">
          <div class="scholar-reward-badge">📚</div>
          <h3>SCHOLAR LOG COMPLETE</h3>
          <p>${SCHOLAR_COMPLETION_REWARD.message.replace(/\n/g, '<br>')}</p>
          <p style="color:var(--accent-blue);font-weight:700">+${SCHOLAR_COMPLETION_REWARD.totalXP} Scholar XP Earned</p>
          <p style="color:var(--accent-gold);font-weight:700">🏅 Badge: "${SCHOLAR_COMPLETION_REWARD.badgeName}"</p>
        </div>`;
    }

    container.innerHTML = `
      <div class="scholar-log-header">
        <h2>📚 SCHOLAR QUEST LOG</h2>
        <p>These are your bonus missions, Player.<br>No daily reset. No streak pressure. Complete them at your own pace.</p>
      </div>
      <div class="scholar-log-progress">
        <div class="completion-bar-container">
          <div class="completion-bar"><div class="completion-bar-fill" style="width:${progress.total ? Math.round(progress.completed/progress.total*100) : 0}%;background:linear-gradient(135deg,#3b82f6,#2563eb)"></div></div>
          <span class="completion-label" style="color:var(--accent-blue)">${progress.completed}/${progress.total}</span>
        </div>
        <div style="text-align:right;font-size:.75rem;color:var(--text-muted);margin-top:4px">Scholar XP: ${progress.xp}</div>
      </div>
      ${questsHTML}
      ${rewardHTML}
    `;

    // Bind submit buttons
    SCHOLAR_QUESTS_DATA.forEach(q => {
      if (GameState.isScholarQuestComplete(q.id)) return;
      const submitBtn = document.getElementById(`scholar-submit-${q.id}`);
      if (submitBtn) {
        submitBtn.addEventListener('click', () => submitQuest(q));
      }
    });
  }

  function renderQuestCard(q) {
    const done = GameState.isScholarQuestComplete(q.id);
    const savedData = GameState.get().scholarQuests[q.id];

    if (done) {
      return `
        <div class="scholar-quest-card completed">
          <div class="scholar-quest-icon">${q.icon}</div>
          <div class="scholar-quest-title">${q.title}</div>
          <div class="scholar-quest-desc">${q.description}</div>
          <div class="scholar-quest-done-mark">✅ Scholar Quest Complete</div>
          <div class="scholar-quest-reward" style="color:var(--accent-emerald)">+${q.reward} Scholar XP earned</div>
        </div>`;
    }

    let inputHTML = '';
    if (q.inputType === 'text') {
      inputHTML = `<input type="text" class="scholar-quest-input" id="scholar-input-${q.id}" placeholder="${q.inputPlaceholder || ''}" />`;
    } else if (q.inputType === 'number') {
      inputHTML = `<input type="number" class="scholar-quest-input" id="scholar-input-${q.id}" placeholder="${q.inputPlaceholder || ''}" min="0" />`;
    } else if (q.inputType === 'select') {
      const opts = q.selectOptions.map(o => `<option value="${o}">${o}</option>`).join('');
      inputHTML = `<select class="scholar-quest-select" id="scholar-input-${q.id}"><option value="">Select...</option>${opts}</select>`;
    } else if (q.inputType === 'multitext') {
      inputHTML = q.multiFields.map((f, i) => `<label style="font-size:.7rem;color:var(--text-muted);margin-top:6px;display:block">${f.label}</label><input type="text" class="scholar-quest-input" id="scholar-input-${q.id}-${i}" placeholder="${f.placeholder || ''}" />`).join('');
    }

    return `
      <div class="scholar-quest-card">
        <div class="scholar-quest-icon">${q.icon}</div>
        <div class="scholar-quest-title">${q.title}</div>
        <div class="scholar-quest-desc">${q.description}</div>
        ${inputHTML}
        <button class="scholar-quest-submit" id="scholar-submit-${q.id}">SUBMIT QUEST</button>
        <div class="scholar-quest-reward">+${q.reward} Scholar XP</div>
      </div>`;
  }

  function submitQuest(q) {
    let value = '';
    if (q.inputType === 'multitext') {
      const parts = q.multiFields.map((f, i) => {
        const el = document.getElementById(`scholar-input-${q.id}-${i}`);
        return el ? el.value.trim() : '';
      });
      if (parts.every(p => !p)) return;
      value = parts.join(' | ');
    } else {
      const el = document.getElementById(`scholar-input-${q.id}`);
      if (!el || !el.value.trim()) return;
      value = el.value.trim();
    }

    GameState.completeScholarQuest(q.id, value);
    App.showXPNotification(`+${q.reward} Scholar XP`);
    render(); // Re-render
  }

  return { render };
})();
