/* ====== ONBOARDING.JS — Welcome sequence with typewriter animation ====== */

const Onboarding = (() => {
  const LINES = [
    { id: 'sys-line-1', text: 'SYSTEM INITIALIZING...', delay: 0 },
    { id: 'sys-line-2', text: 'NEW PLAYER DETECTED', delay: 1500 },
    { id: 'sys-line-3', text: 'LOADING QUEST LOG...', delay: 3000 },
  ];

  function typeWriter(element, text, speed = 50) {
    return new Promise(resolve => {
      let i = 0;
      element.textContent = '';
      element.classList.add('typewriter-cursor');
      const interval = setInterval(() => {
        element.textContent += text.charAt(i);
        i++;
        if (i >= text.length) {
          clearInterval(interval);
          element.classList.remove('typewriter-cursor');
          resolve();
        }
      }, speed);
    });
  }

  async function playSequence() {
    const skipBtn = document.getElementById('onboarding-skip');
    if (skipBtn) skipBtn.style.display = 'block';

    for (const line of LINES) {
      await new Promise(r => setTimeout(r, line.delay ? 800 : 0));
      const el = document.getElementById(line.id);
      if (el) await typeWriter(el, line.text, 45);
    }

    await new Promise(r => setTimeout(r, 1000));
    const inputGroup = document.getElementById('onboarding-input');
    if (inputGroup) {
      inputGroup.style.display = 'flex';
      inputGroup.classList.add('fade-in-up');
      const nameInput = document.getElementById('player-name-input');
      if (nameInput) setTimeout(() => nameInput.focus(), 500);
    }
  }

  async function playWelcome(name) {
    const inputGroup = document.getElementById('onboarding-input');
    if (inputGroup) inputGroup.style.display = 'none';

    const welcomeGroup = document.getElementById('onboarding-welcome');
    if (welcomeGroup) {
      welcomeGroup.style.display = 'block';
      welcomeGroup.classList.add('fade-in');
    }

    const nameEl = document.getElementById('welcome-name');
    const rankEl = document.getElementById('welcome-rank');
    const questEl = document.getElementById('welcome-quest');

    if (nameEl) await typeWriter(nameEl, `WELCOME, ${name.toUpperCase()}`, 50);
    await new Promise(r => setTimeout(r, 600));
    if (rankEl) await typeWriter(rankEl, 'RANK: FRESHMAN PLAYER', 40);
    await new Promise(r => setTimeout(r, 600));
    if (questEl) await typeWriter(questEl, '✦ QUEST LOG ACTIVATED ✦', 40);

    await new Promise(r => setTimeout(r, 1500));
    return true;
  }

  function init() {
    const state = GameState.get();
    if (state.onboardingComplete) {
      App.skipOnboarding();
      return;
    }

    const submitBtn = document.getElementById('onboarding-submit');
    const nameInput = document.getElementById('player-name-input');
    const skipBtn = document.getElementById('onboarding-skip');

    if (submitBtn) {
      submitBtn.addEventListener('click', handleSubmit);
    }
    if (nameInput) {
      nameInput.addEventListener('keydown', e => {
        if (e.key === 'Enter') handleSubmit();
      });
    }
    if (skipBtn) {
      skipBtn.addEventListener('click', () => {
        const s = GameState.get();
        if (s.onboardingComplete) {
          App.skipOnboarding();
        }
      });
    }

    playSequence();
  }

  async function handleSubmit() {
    const nameInput = document.getElementById('player-name-input');
    const name = nameInput ? nameInput.value.trim() : '';
    if (!name) {
      nameInput.classList.add('shake');
      setTimeout(() => nameInput.classList.remove('shake'), 500);
      return;
    }

    GameState.update({
      playerName: name,
      onboardingComplete: true,
      createdAt: new Date().toISOString(),
    });

    await playWelcome(name);
    App.showScreen('dashboard');
  }

  return { init };
})();
