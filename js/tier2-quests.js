/* ====== TIER2-QUESTS.JS — Daily quest cards + auto-complete gold button ====== */

const Tier2Quests = (() => {
  function render(articleId, containerEl) {
    const article = LIBRARY_DATA.find(a => a.id === articleId);
    if (!article || !article.dailyQuests) return;

    const completedIndices = GameState.getTier2Status(articleId);
    const allDone = completedIndices.length >= article.dailyQuests.length;

    let questHTML = '';
    article.dailyQuests.forEach((q, i) => {
      const done = completedIndices.includes(i);
      questHTML += `
        <div class="tier2-quest-card ${done ? 'completed' : ''}" id="t2-card-${articleId}-${i}">
          <span class="tier2-quest-icon">${q.icon}</span>
          <span class="tier2-quest-text">${q.text}</span>
          <button class="tier2-quest-btn ${done ? 'done' : ''}" id="t2-btn-${articleId}-${i}" ${done ? 'disabled' : ''}>
            ${done ? '\u2705 DONE' : '+10 XP'}
          </button>
        </div>`;
    });

    let allDoneHTML = '';
    if (allDone) {
      allDoneHTML = `<div class="tier2-all-done"><div class="tier2-all-done-text">\uD83C\uDFC6 ALL DAILY QUESTS COMPLETE \u2014 +40 XP BONUS</div></div>`;
    }

    const section = document.createElement('div');
    section.className = 'tier2-quest-section';
    section.innerHTML = `
      <div class="tier2-quest-header">\u26A1 DAILY ACTIVE QUESTS \u2014 RESETS AT MIDNIGHT</div>
      ${questHTML}
      ${allDoneHTML}
    `;
    containerEl.appendChild(section);

    // Bind buttons
    article.dailyQuests.forEach((q, i) => {
      if (completedIndices.includes(i)) return;
      const btn = document.getElementById(`t2-btn-${articleId}-${i}`);
      if (btn) {
        btn.addEventListener('click', () => completeQuest(articleId, i, article));
      }
    });
  }

  function completeQuest(articleId, index, article) {
    GameState.completeTier2Quest(articleId, index);
    const result = GameState.addXP(10);
    App.showXPNotification('+10 XP');
    if (result.leveledUp) App.showLevelUp(result.newLevel);

    // Update the quest card UI directly
    const card = document.getElementById(`t2-card-${articleId}-${index}`);
    const btn = document.getElementById(`t2-btn-${articleId}-${index}`);
    if (card) card.classList.add('completed');
    if (btn) { btn.classList.add('done'); btn.textContent = '\u2705 DONE'; btn.disabled = true; }

    // Check if all 4 done now
    const completedIndices = GameState.getTier2Status(articleId);
    const justCompletedAll = completedIndices.length >= article.dailyQuests.length;

    if (justCompletedAll) {
      // Show the all-done banner
      const section = card ? card.closest('.tier2-quest-section') : null;
      if (section && !section.querySelector('.tier2-all-done')) {
        const allDoneEl = document.createElement('div');
        allDoneEl.className = 'tier2-all-done';
        allDoneEl.innerHTML = `<div class="tier2-all-done-text">\uD83C\uDFC6 ALL DAILY QUESTS COMPLETE \u2014 +40 XP BONUS</div>`;
        section.appendChild(allDoneEl);
      }

      // Award 40 XP bonus
      const bonusResult = GameState.addXP(40);
      setTimeout(() => App.showXPNotification('+40 XP BONUS \u2014 ALL QUESTS COMPLETE!'), 800);
      if (bonusResult.leveledUp) setTimeout(() => App.showLevelUp(bonusResult.newLevel), 1200);

      // AUTO-COMPLETE: Trigger gold button after 1.5s delay
      // Only for articles with tier2 daily quests (active-recall, exam-strategies, gym-training, financial-literacy)
      setTimeout(() => {
        autoCompleteGoldButton(articleId, article);
      }, 1500);
    }

    FloatingTracker.update();
  }

  function autoCompleteGoldButton(articleId, article) {
    const goldBtn = document.getElementById('lib-complete-btn');
    if (!goldBtn) return;
    if (goldBtn.classList.contains('completed')) return; // Already claimed
    if (GameState.isLibraryRead(articleId)) return; // Already read

    // Pulse animation on button
    goldBtn.style.animation = 'goldPulse 0.6s ease 2';

    setTimeout(() => {
      // Mark as read
      GameState.markLibraryReadById(articleId);
      const result = GameState.addXP(article.xpReward || 25);

      // Update button to green completed state
      goldBtn.classList.add('completed');
      goldBtn.textContent = '\u2705 ALL OBJECTIVES CLEARED';
      goldBtn.disabled = true;
      goldBtn.style.animation = 'none';

      // Show celebration message above button
      const celebrationEl = document.createElement('div');
      celebrationEl.className = 'auto-claim-celebration';
      celebrationEl.innerHTML = `
        <div class="auto-claim-text">All objectives cleared, Player.</div>
        <div class="auto-claim-xp">+${article.xpReward || 25} XP automatically awarded.</div>
      `;
      goldBtn.parentNode.insertBefore(celebrationEl, goldBtn);

      // Show XP notification
      App.showXPNotification(`+${article.xpReward || 25} XP \u2014 Auto Claimed`);
      if (result.leveledUp) setTimeout(() => App.showLevelUp(result.newLevel), 500);

      // Show total session XP
      setTimeout(() => {
        const totalXP = 40 + (article.xpReward || 25) + (article.dailyQuests.length * 10);
        App.showXPNotification(`+${totalXP} XP earned this session`);
      }, 1500);

      // Fade celebration after 3 seconds
      setTimeout(() => {
        celebrationEl.style.opacity = '0';
        celebrationEl.style.transition = 'opacity 0.5s ease';
        setTimeout(() => { if (celebrationEl.parentNode) celebrationEl.parentNode.removeChild(celebrationEl); }, 500);
      }, 3000);

      FloatingTracker.update();
    }, 600);
  }

  function renderScholarSection(articleId, containerEl) {
    const quests = typeof SCHOLAR_QUESTS_DATA !== 'undefined' ? SCHOLAR_QUESTS_DATA.filter(q => q.articleId === articleId) : [];
    if (quests.length === 0) return;

    const section = document.createElement('div');
    section.className = 'tier2-quest-section';
    section.style.borderColor = 'rgba(59,130,246,.2)';

    const done = quests.filter(q => GameState.isScholarQuestComplete(q.id)).length;
    section.innerHTML = `
      <div class="tier2-quest-header" style="color:var(--accent-blue)">\uD83D\uDCDA SCHOLAR QUESTS \u2014 ${done}/${quests.length} COMPLETE</div>
      <p style="font-size:.8rem;color:var(--text-muted);margin-bottom:12px">These reflection quests don't reset. Complete them at your own pace.</p>
      <button class="btn btn-secondary btn-sm" id="go-scholar-log" style="border-color:rgba(59,130,246,.3);color:var(--accent-blue)">OPEN SCHOLAR LOG \u2192</button>
    `;
    containerEl.appendChild(section);

    document.getElementById('go-scholar-log').addEventListener('click', () => {
      App.showScreen('scholar-log');
    });
  }

  return { render, renderScholarSection };
})();
