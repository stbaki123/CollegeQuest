/* ====== QUESTS.JS — Quest viewer, quiz engine, scoring, unlock logic ====== */

const Quests = (() => {
  let currentQuiz = null;
  let currentQuestionIdx = 0;
  let selectedOption = null;
  let answers = [];

  function renderList() {
    const container = document.getElementById('quest-list');
    if (!container) return;
    container.innerHTML = '';
    const state = GameState.get();

    QUESTS_DATA.forEach((quest, i) => {
      const completed = state.questsCompleted[i];
      const unlocked = GameState.isQuestUnlocked(i);
      const isActive = unlocked && !completed;

      let statusText, statusClass, cardClass;
      if (completed) {
        statusText = 'COMPLETED'; statusClass = 'status-completed'; cardClass = 'completed';
      } else if (isActive) {
        statusText = 'AVAILABLE'; statusClass = 'status-active'; cardClass = 'active';
      } else {
        statusText = 'LOCKED'; statusClass = 'status-locked'; cardClass = 'locked';
      }

      const card = document.createElement('div');
      card.className = `quest-card ${cardClass} fade-in-up`;
      card.style.animationDelay = `${i * 0.08}s`;
      card.innerHTML = `
        <div class="quest-card-icon">${quest.icon}</div>
        <div class="quest-card-info">
          <div class="quest-card-title">Quest ${i + 1}: ${quest.title}</div>
          <div class="quest-card-subtitle">${quest.subtitle}</div>
          <span class="quest-card-status ${statusClass}">${statusText}</span>
        </div>
      `;

      if (!completed && unlocked) {
        card.addEventListener('click', () => openQuest(i));
      } else if (completed) {
        card.addEventListener('click', () => openQuest(i));
      }

      container.appendChild(card);
    });
  }

  function openQuest(index) {
    const quest = QUESTS_DATA[index];
    if (!quest) return;
    const state = GameState.get();
    const completed = state.questsCompleted[index];

    const header = document.getElementById('quest-detail-header');
    const content = document.getElementById('quest-detail-content');
    const actions = document.getElementById('quest-detail-actions');

    if (header) {
      header.innerHTML = `
        <h1>${quest.icon} Quest ${index + 1}: ${quest.title}</h1>
        <p class="quest-subtitle">${quest.subtitle}</p>
        <span class="quest-xp-badge">🏆 ${quest.xpReward} XP Reward</span>
      `;
    }

    if (content) {
      content.innerHTML = quest.content;
    }

    if (actions) {
      if (completed) {
        const score = state.quizScores[index];
        actions.innerHTML = `
          <button class="btn btn-secondary" id="quest-retake-quiz">RETAKE QUIZ (Score: ${score}%)</button>
        `;
        document.getElementById('quest-retake-quiz').onclick = () => startQuiz(index);
      } else {
        actions.innerHTML = `
          <button class="btn btn-primary btn-glow" id="quest-take-quiz">⚔️ TAKE THE QUIZ</button>
        `;
        document.getElementById('quest-take-quiz').onclick = () => startQuiz(index);
      }
    }

    const backBtn = document.getElementById('quest-detail-back');
    if (backBtn) backBtn.onclick = () => App.showScreen('quests');

    App.showScreen('quest-detail');
    // Scroll to top
    document.getElementById('screen-quest-detail').scrollTop = 0;
  }

  function startQuiz(questIndex) {
    const quest = QUESTS_DATA[questIndex];
    if (!quest || !quest.quiz) return;

    currentQuiz = { questIndex, questions: quest.quiz, questTitle: quest.title };
    currentQuestionIdx = 0;
    selectedOption = null;
    answers = [];

    renderQuestion();
    App.showScreen('quiz');
  }

  function renderQuestion() {
    if (!currentQuiz) return;
    const q = currentQuiz.questions[currentQuestionIdx];
    const total = currentQuiz.questions.length;

    document.getElementById('quiz-title').textContent = `QUEST ${currentQuiz.questIndex + 1} QUIZ`;
    document.getElementById('quiz-q-num').textContent = currentQuestionIdx + 1;
    document.getElementById('quiz-q-total').textContent = total;
    document.getElementById('quiz-progress-fill').style.width =
      ((currentQuestionIdx / total) * 100) + '%';

    document.getElementById('quiz-question').textContent = q.question;

    const optionsEl = document.getElementById('quiz-options');
    optionsEl.innerHTML = '';
    selectedOption = null;

    q.options.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.className = 'quiz-option';
      btn.textContent = opt;
      btn.addEventListener('click', () => selectOption(i));
      optionsEl.appendChild(btn);
    });

    document.getElementById('quiz-feedback').style.display = 'none';
    document.getElementById('quiz-submit-btn').style.display = 'block';
    document.getElementById('quiz-submit-btn').disabled = true;
    document.getElementById('quiz-next-btn').style.display = 'none';
  }

  function selectOption(index) {
    selectedOption = index;
    const options = document.querySelectorAll('#quiz-options .quiz-option');
    options.forEach((opt, i) => {
      opt.classList.toggle('selected', i === index);
    });
    document.getElementById('quiz-submit-btn').disabled = false;
  }

  function submitAnswer() {
    if (selectedOption === null || !currentQuiz) return;
    const q = currentQuiz.questions[currentQuestionIdx];
    const isCorrect = selectedOption === q.correct;

    answers.push({ selected: selectedOption, correct: q.correct, isCorrect });

    // Highlight options
    const options = document.querySelectorAll('#quiz-options .quiz-option');
    options.forEach((opt, i) => {
      opt.style.pointerEvents = 'none';
      if (i === q.correct) opt.classList.add('correct');
      if (i === selectedOption && !isCorrect) opt.classList.add('wrong');
    });

    // Show feedback
    const feedbackEl = document.getElementById('quiz-feedback');
    const feedbackText = document.getElementById('quiz-feedback-text');
    if (!isCorrect) {
      feedbackText.textContent = `❌ ${q.explanation}`;
      feedbackEl.style.display = 'block';
    } else {
      feedbackText.textContent = `✅ Correct! ${q.explanation}`;
      feedbackEl.style.display = 'block';
    }

    document.getElementById('quiz-submit-btn').style.display = 'none';

    if (currentQuestionIdx < currentQuiz.questions.length - 1) {
      document.getElementById('quiz-next-btn').style.display = 'block';
      document.getElementById('quiz-next-btn').textContent = 'NEXT →';
    } else {
      document.getElementById('quiz-next-btn').style.display = 'block';
      document.getElementById('quiz-next-btn').textContent = 'VIEW RESULTS';
    }
  }

  function nextQuestion() {
    if (currentQuestionIdx < currentQuiz.questions.length - 1) {
      currentQuestionIdx++;
      renderQuestion();
      document.getElementById('screen-quiz').scrollTop = 0;
    } else {
      showResults();
    }
  }

  function showResults() {
    const correctCount = answers.filter(a => a.isCorrect).length;
    const total = answers.length;
    const percentage = Math.round((correctCount / total) * 100);
    const passed = percentage >= 60;

    let label, icon, xpAmount;
    if (percentage === 100) {
      label = 'PERFECT RECALL'; icon = '⚡'; xpAmount = 100;
    } else if (percentage >= 60) {
      label = 'STRONG MEMORY'; icon = '💪'; xpAmount = 75;
    } else {
      label = 'KEEP TRAINING'; icon = '🔄'; xpAmount = 50;
    }

    document.getElementById('results-icon').textContent = icon;
    document.getElementById('results-title').textContent = passed ? 'QUEST COMPLETE!' : 'QUEST FAILED';
    document.getElementById('results-percentage').textContent = percentage + '%';
    document.getElementById('results-label').textContent = label;
    document.getElementById('results-xp-amount').textContent = `+${xpAmount} XP`;

    // Breakdown
    const breakdown = document.getElementById('results-breakdown');
    breakdown.innerHTML = '';
    answers.forEach((a, i) => {
      const q = currentQuiz.questions[i];
      const item = document.createElement('div');
      item.className = 'quiz-feedback';
      item.style.marginBottom = '8px';
      item.innerHTML = `<p style="font-size:0.8rem;">${a.isCorrect ? '✅' : '❌'} Q${i + 1}: ${q.question}</p>`;
      breakdown.appendChild(item);
    });

    // Retry button
    const retryBtn = document.getElementById('results-retry');
    retryBtn.style.display = passed ? 'none' : 'inline-flex';
    retryBtn.onclick = () => startQuiz(currentQuiz.questIndex);

    // Continue button
    const continueBtn = document.getElementById('results-continue');
    continueBtn.onclick = () => {
      if (passed) {
        const qi = currentQuiz.questIndex;
        const state = GameState.get();

        if (!state.questsCompleted[qi]) {
          GameState.setQuizScore(qi, percentage);
          GameState.completeQuest(qi);
          const result = GameState.addXP(xpAmount);
          App.showXPNotification(`+${xpAmount} XP — ${label}`);

          if (result.leveledUp) {
            setTimeout(() => App.showLevelUp(result.newLevel), 1200);
          }
        }
      }
      App.showScreen('quests');
    };

    App.showScreen('quiz-results');
  }

  function init() {
    document.getElementById('quiz-submit-btn').addEventListener('click', submitAnswer);
    document.getElementById('quiz-next-btn').addEventListener('click', nextQuestion);
  }

  return { renderList, openQuest, init };
})();
