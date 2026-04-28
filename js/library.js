/* ====== LIBRARY.JS — V2.0 with categories, tabs, tiers, coming soon ====== */

const Library = (() => {
  let currentTab = 'all';

  function renderList() {
    const container = document.getElementById('library-list');
    if (!container) return;

    bindTabs();

    switch (currentTab) {
      case 'all': renderAllTab(container); break;
      case 'active': renderActiveTab(container); break;
      case 'scholar': renderScholarTab(container); break;
    }
  }

  function bindTabs() {
    const tabs = document.querySelectorAll('.library-tab');
    tabs.forEach(tab => {
      tab.onclick = () => {
        currentTab = tab.dataset.tab;
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        renderList();
      };
    });
  }

  function renderAllTab(container) {
    let html = '<div class="library-banner">📚 Read articles to earn XP. Unlock daily quests. Level up your real life.</div>';

    LIBRARY_CATEGORIES.forEach(cat => {
      html += `<div class="library-category"><div class="library-category-header">${cat.name}</div>`;
      const articles = LIBRARY_DATA.filter(a => a.category === cat.id);
      articles.forEach(a => { html += renderArticleCard(a); });
      // Coming soon
      const soon = LIBRARY_COMING_SOON[cat.id] || [];
      soon.forEach(title => {
        html += `<div class="coming-soon-card"><div class="coming-soon-title">${title}</div><div class="coming-soon-badge">COMING SOON</div></div>`;
      });
      html += `</div>`;
    });

    container.innerHTML = html;
    bindCardClicks(container);
  }

  function renderActiveTab(container) {
    const tier2Articles = LIBRARY_DATA.filter(a => a.tier === 'tier2' || a.tier === 'tier2+tier3');
    if (tier2Articles.length === 0) {
      container.innerHTML = '<div class="empty-state"><div class="empty-state-icon">⚡</div><div class="empty-state-text">No active daily quests yet</div></div>';
      return;
    }

    let html = '<div class="library-banner">⚡ These articles have daily quests that reset at midnight. Complete all 4 for a bonus.</div>';
    tier2Articles.forEach(a => {
      const done = GameState.getTier2Status(a.id);
      const total = a.dailyQuests ? a.dailyQuests.length : 0;
      html += renderArticleCard(a, `${done.length}/${total} today`);
    });
    container.innerHTML = html;
    bindCardClicks(container);
  }

  function renderScholarTab(container) {
    const progress = GameState.getScholarProgress();
    let html = `
      <div class="library-banner" style="border-color:rgba(59,130,246,.2);color:var(--accent-blue)">
        📚 Scholar quests don't reset. Complete them at your own pace. ${progress.completed}/${progress.total} done.
      </div>
      <div style="text-align:center;margin-bottom:16px">
        <button class="btn btn-primary" id="open-scholar-log-btn" style="background:linear-gradient(135deg,#3b82f6,#2563eb);border-color:#3b82f6">OPEN FULL SCHOLAR LOG</button>
      </div>
    `;
    const scholarArticles = LIBRARY_DATA.filter(a => a.tier === 'tier3' || a.tier === 'tier2+tier3');
    scholarArticles.forEach(a => { html += renderArticleCard(a); });
    container.innerHTML = html;

    const btn = document.getElementById('open-scholar-log-btn');
    if (btn) btn.addEventListener('click', () => App.showScreen('scholar-log'));
    bindCardClicks(container);
  }

  function renderArticleCard(article, extraText) {
    const isRead = GameState.isLibraryRead(article.id);
    let badgeHTML = '';
    if (article.isNew) badgeHTML = '<span class="new-badge">NEW</span>';
    let tierBadge = '';
    if (article.tier === 'tier2') tierBadge = '<span style="font-size:.55rem;color:var(--accent-purple);font-weight:700;margin-left:6px">⚡ DAILY</span>';
    if (article.tier === 'tier3') tierBadge = '<span style="font-size:.55rem;color:var(--accent-blue);font-weight:700;margin-left:6px">📚 SCHOLAR</span>';
    if (article.tier === 'tier2+tier3') tierBadge = '<span style="font-size:.55rem;color:var(--accent-purple);font-weight:700;margin-left:6px">⚡📚</span>';

    let extraLine = '';
    if (extraText) extraLine = `<div style="font-size:.65rem;color:var(--accent-gold);margin-top:2px">${extraText}</div>`;

    return `
      <div class="library-card ${isRead ? 'read' : ''}" data-article-id="${article.id}">
        <div class="library-icon completion-ring ${isRead ? 'ring-gold' : ''}">${article.icon}</div>
        <div class="library-info">
          <div class="library-title">${article.title}${badgeHTML}${tierBadge}</div>
          <div class="library-desc">${article.subtitle}</div>
          <div class="library-xp">${isRead ? '✅ READ' : `+${article.xpReward} XP`}</div>
          ${extraLine}
        </div>
      </div>`;
  }

  function bindCardClicks(container) {
    container.querySelectorAll('.library-card').forEach(card => {
      card.addEventListener('click', () => {
        const id = card.dataset.articleId;
        if (id) openArticle(id);
      });
    });
  }

  function openArticle(articleId) {
    const article = LIBRARY_DATA.find(a => a.id === articleId);
    if (!article) return;

    const headerEl = document.getElementById('library-reader-header');
    const bodyEl = document.getElementById('library-reader-body');
    const questsEl = document.getElementById('library-reader-quests');
    const actionsEl = document.getElementById('library-reader-actions');

    if (headerEl) {
      headerEl.innerHTML = `<h1>${article.icon} ${article.title}</h1><p>${article.subtitle}</p>`;
    }
    if (bodyEl) bodyEl.innerHTML = article.content;
    if (questsEl) questsEl.innerHTML = '';
    if (actionsEl) actionsEl.innerHTML = '';

    // Tier 2 daily quests (purple, top)
    if (questsEl && (article.tier === 'tier2' || article.tier === 'tier2+tier3') && article.dailyQuests) {
      Tier2Quests.render(articleId, questsEl);
    }

    // Tier 3 scholar quests link (blue, below)
    if (questsEl && (article.tier === 'tier3' || article.tier === 'tier2+tier3')) {
      Tier2Quests.renderScholarSection(articleId, questsEl);
    }

    // Read-only completion button (replaces old CLAIM XP)
    if (actionsEl) {
      const isRead = GameState.isLibraryRead(articleId);
      const btnClass = isRead ? 'readonly-complete-btn completed' : 'readonly-complete-btn';
      const btnText = isRead ? '✅ QUEST COMPLETE — ALREADY READ' : `⚡ QUEST COMPLETE — MARK AS READ (+${article.xpReward} XP)`;

      actionsEl.innerHTML = `<button class="${btnClass}" id="lib-complete-btn" ${isRead ? 'disabled' : ''}>${btnText}</button>`;

      if (!isRead) {
        document.getElementById('lib-complete-btn').addEventListener('click', () => {
          GameState.markLibraryReadById(articleId);
          const result = GameState.addXP(article.xpReward);
          App.showXPNotification(`+${article.xpReward} XP`);
          if (result.leveledUp) App.showLevelUp(result.newLevel);
          // Update button
          const btn = document.getElementById('lib-complete-btn');
          if (btn) { btn.classList.add('completed'); btn.textContent = '✅ QUEST COMPLETE — ALREADY READ'; btn.disabled = true; }
          if (typeof FloatingTracker !== 'undefined') FloatingTracker.update();
        });
      }
    }

    // Back button
    const backBtn = document.getElementById('library-reader-back');
    if (backBtn) backBtn.onclick = () => App.showScreen('library');

    App.showScreen('library-reader');
  }

  return { renderList, openArticle };
})();
