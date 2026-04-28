/* ====== EBOOK.JS — Chapter reader and navigation ====== */

const Ebook = (() => {
  let currentChapter = 0;

  function renderList() {
    const container = document.getElementById('chapter-list');
    if (!container) return;
    container.innerHTML = '';

    EBOOK_DATA.forEach((ch, i) => {
      const card = document.createElement('div');
      card.className = 'chapter-card fade-in-up';
      card.style.animationDelay = `${i * 0.08}s`;
      card.innerHTML = `
        <div class="chapter-number">${ch.chapter}</div>
        <div class="chapter-info">
          <div class="chapter-title">${ch.title}</div>
          <div class="chapter-desc">${ch.subtitle}</div>
        </div>
      `;
      card.addEventListener('click', () => openChapter(i));
      container.appendChild(card);
    });
  }

  function openChapter(index) {
    if (index < 0 || index >= EBOOK_DATA.length) return;
    currentChapter = index;
    const ch = EBOOK_DATA[index];

    GameState.update({ ebookProgress: { lastChapter: index } });

    const header = document.getElementById('reader-header');
    if (header) {
      header.innerHTML = `
        <h1>${ch.icon} Chapter ${ch.chapter}: ${ch.title}</h1>
        <p>${ch.subtitle}</p>
      `;
    }

    const body = document.getElementById('reader-body');
    if (body) body.innerHTML = ch.content;

    // Nav buttons
    const prevBtn = document.getElementById('reader-prev');
    const nextBtn = document.getElementById('reader-next');
    if (prevBtn) {
      prevBtn.style.visibility = index > 0 ? 'visible' : 'hidden';
      prevBtn.onclick = () => openChapter(index - 1);
    }
    if (nextBtn) {
      nextBtn.style.visibility = index < EBOOK_DATA.length - 1 ? 'visible' : 'hidden';
      nextBtn.onclick = () => openChapter(index + 1);
    }

    const backBtn = document.getElementById('ebook-reader-back');
    if (backBtn) backBtn.onclick = () => App.showScreen('ebook');

    App.showScreen('ebook-reader');
    document.getElementById('screen-ebook-reader').scrollTop = 0;
  }

  return { renderList, openChapter };
})();
