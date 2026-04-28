/* ====== APP.JS — V2.0 Main app controller ====== */

const App = (() => {
  const NAV_SCREENS = ['dashboard', 'quests', 'dailylog', 'ebook', 'library', 'founder'];
  const ALL_SCREENS = [
    'onboarding', 'dashboard', 'quests', 'quest-detail', 'quiz',
    'quiz-results', 'dailylog', 'ebook', 'ebook-reader',
    'library', 'library-reader', 'founder', 'levelup',
    'scholar-log'
  ];
  let currentScreen = 'onboarding';
  let xpNotifTimeout = null;
  let midnightTimer = null;

  function init() {
    GameState.load();
    ParticleSystem.init();
    Quests.init();
    setupNav();

    const state = GameState.get();
    if (state.onboardingComplete && state.playerName) {
      // Run midnight reset before showing anything
      GameState.checkMidnightReset();

      // Check welcome back BEFORE showing dashboard
      if (GameState.shouldShowWelcomeBack()) {
        const onboarding = document.getElementById('screen-onboarding');
        if (onboarding) onboarding.style.display = 'none';
        showScreen('dashboard');
        // Small delay so dashboard is visible behind overlay
        setTimeout(() => WelcomeBack.check(), 300);
      } else {
        skipOnboarding();
      }

      // Init floating tracker
      setTimeout(() => FloatingTracker.init(), 500);
    } else {
      Onboarding.init();
    }

    // Scholar log back button
    const scholarBack = document.getElementById('scholar-log-back');
    if (scholarBack) scholarBack.addEventListener('click', () => showScreen('library'));

    // State change listener
    GameState.onChange(() => {
      if (currentScreen === 'dashboard') Dashboard.render();
    });

    // Midnight reset check every 60s
    midnightTimer = setInterval(() => {
      GameState.checkMidnightReset();
      if (typeof FloatingTracker !== 'undefined') FloatingTracker.update();
    }, 60000);
  }

  function setupNav() {
    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const screen = btn.dataset.screen;
        if (screen) showScreen(screen);
      });
    });
  }

  function showScreen(screenId) {
    ALL_SCREENS.forEach(id => {
      const el = document.getElementById(`screen-${id}`);
      if (el) { el.style.display = 'none'; el.classList.remove('active-screen'); }
    });

    const target = document.getElementById(`screen-${screenId}`);
    if (target) {
      target.style.display = 'block';
      target.classList.add('active-screen', 'screen-enter');
      setTimeout(() => target.classList.remove('screen-enter'), 400);
    }

    currentScreen = screenId;

    // Show/hide bottom nav
    const nav = document.getElementById('bottom-nav');
    const showNav = screenId !== 'onboarding' && screenId !== 'levelup';
    if (nav) nav.style.display = showNav ? 'flex' : 'none';

    // Update active nav button
    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.screen === screenId);
    });

    // Update floating tracker per screen
    if (typeof FloatingTracker !== 'undefined') FloatingTracker.setScreen(screenId);

    // Render screen content
    switch (screenId) {
      case 'dashboard': Dashboard.render(); break;
      case 'quests': Quests.renderList(); break;
      case 'dailylog': DailyLog.render(); break;
      case 'ebook': Ebook.renderList(); break;
      case 'library': Library.renderList(); break;
      case 'founder': Founder.render(); break;
      case 'scholar-log': ScholarLog.render(); break;
    }

    if (target) target.scrollTop = 0;
  }

  function skipOnboarding() {
    const onboarding = document.getElementById('screen-onboarding');
    if (onboarding) onboarding.style.display = 'none';
    showScreen('dashboard');
    // Init tracker after first screen for new onboarding completions
    if (typeof FloatingTracker !== 'undefined') setTimeout(() => FloatingTracker.init(), 300);
  }

  function showXPNotification(text) {
    const notif = document.getElementById('xp-notification');
    const textEl = document.getElementById('xp-notification-text');
    if (!notif || !textEl) return;
    textEl.textContent = text;
    notif.style.display = 'block';
    notif.className = 'xp-notification xp-pop';
    if (xpNotifTimeout) clearTimeout(xpNotifTimeout);
    xpNotifTimeout = setTimeout(() => {
      notif.style.display = 'none';
      notif.className = 'xp-notification';
    }, 2500);
  }

  function showLevelUp(levelData) {
    const rankEl = document.getElementById('levelup-rank');
    const xpEl = document.getElementById('levelup-xp');
    const flashEl = document.querySelector('.levelup-flash');
    const iconEl = document.querySelector('.levelup-icon');
    if (rankEl) rankEl.textContent = `Level ${levelData.level}: ${levelData.title}`;
    if (xpEl) xpEl.textContent = levelData.icon;
    if (flashEl) flashEl.style.animation = 'levelUpFlash 1.2s ease forwards';
    if (iconEl) iconEl.style.animation = 'levelUpBounce 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards';
    showScreen('levelup');
    const continueBtn = document.getElementById('levelup-continue');
    if (continueBtn) {
      continueBtn.onclick = () => {
        if (flashEl) flashEl.style.animation = 'none';
        if (iconEl) iconEl.style.animation = 'none';
        showScreen('dashboard');
      };
    }
  }

  document.addEventListener('DOMContentLoaded', init);

  return { showScreen, skipOnboarding, showXPNotification, showLevelUp };
})();
