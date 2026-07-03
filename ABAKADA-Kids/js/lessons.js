/**
 * lessons.js
 * ------------------------------------------------------------------
 * "Learn ABAKADA" screen: browse each letter with its uppercase and
 * lowercase form, an example Tagalog word, an illustration (custom
 * image if the user uploaded one, otherwise a built-in vector), and
 * speaker buttons for letter/word pronunciation.
 * ------------------------------------------------------------------
 */

const Lessons = (() => {
  let index = 0;
  let letters = [];

  function render(root, params = {}) {
    letters = App.getLetters();
    index = params.index ? Math.max(0, Math.min(params.index, letters.length - 1)) : 0;

    const wrap = document.createElement('div');
    wrap.className = 'screen learn-screen';
    wrap.innerHTML = `
      ${App.screenHeader('Learn ABAKADA', 'book')}
      <div class="letter-dots" id="letterDots"></div>
      <div class="learn-stage" id="learnStage"></div>
      <div class="learn-nav">
        <button class="nav-arrow" id="prevBtn" aria-label="Previous">${getIcon('arrowLeft')}</button>
        <button class="btn btn-complete" id="completeBtn">${getIcon('check')} <span>Tapos na!</span></button>
        <button class="nav-arrow" id="nextBtn" aria-label="Next">${getIcon('arrowRight')}</button>
      </div>
    `;
    root.appendChild(wrap);
    App.bindScreenHeader(wrap);

    buildDots(wrap);
    renderCard(wrap);

    wrap.querySelector('#prevBtn').addEventListener('click', () => step(wrap, -1));
    wrap.querySelector('#nextBtn').addEventListener('click', () => step(wrap, 1));
    wrap.querySelector('#completeBtn').addEventListener('click', () => {
      const letter = letters[index];
      const already = Progress.isLetterComplete(letter.id);
      if (!already) {
        Progress.markLetterComplete(letter.id);
        Progress.addStars(1);
        AudioEngine.playCorrect();
        App.toast(`Magaling! +1 bituin para sa letrang ${letter.upper}`);
      }
      renderCard(wrap);
      buildDots(wrap);
    });
  }

  function buildDots(wrap) {
    const dotsEl = wrap.querySelector('#letterDots');
    dotsEl.innerHTML = letters
      .map(
        (l, i) => `<button class="letter-dot ${i === index ? 'active' : ''} ${Progress.isLetterComplete(l.id) ? 'done' : ''}"
          data-index="${i}" style="--dot-color:${l.color}">${l.upper}</button>`
      )
      .join('');
    dotsEl.querySelectorAll('.letter-dot').forEach((d) => {
      d.addEventListener('click', () => {
        index = parseInt(d.dataset.index, 10);
        renderCard(wrap);
        buildDots(wrap);
      });
    });
    const activeDot = dotsEl.querySelector('.letter-dot.active');
    if (activeDot) activeDot.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
  }

  function step(wrap, dir) {
    index = (index + dir + letters.length) % letters.length;
    renderCard(wrap, dir);
    buildDots(wrap);
  }

  async function renderCard(wrap, dir = 0) {
    const letter = letters[index];
    const stage = wrap.querySelector('#learnStage');
    const imgUrl = await MediaStore.getURL(`image:word:${letter.id}`);

    stage.innerHTML = `
      <div class="letter-card ${dir >= 0 ? 'slide-in-right' : 'slide-in-left'}" style="--letter-color:${letter.color}">
        <div class="letter-card-top">
          <button class="letter-glyphs" id="letterSoundBtn">
            <span class="glyph-upper">${letter.upper}</span>
            <span class="glyph-lower">${letter.lower}</span>
          </button>
          <button class="speaker-fab" id="letterSpeakerBtn" aria-label="Play letter sound">${getIcon('speaker')}</button>
        </div>

        <button class="learn-illustration" id="wordImageBtn">
          ${imgUrl ? `<img src="${imgUrl}" alt="${letter.word}" />` : getIllustration(letter.icon)}
        </button>

        <button class="learn-word" id="wordSoundBtn">
          <span>${letter.word}</span>
          <span class="word-en">(${letter.wordEn})</span>
          <span class="mini-speaker">${getIcon('speaker')}</span>
        </button>

        ${Progress.isLetterComplete(letter.id) ? `<div class="learned-badge">${getIcon('check')} Natutunan na</div>` : ''}
      </div>
    `;

    stage.querySelector('#letterSoundBtn').addEventListener('click', () => {
      AudioEngine.playLetter(letter);
      pulse(stage.querySelector('#letterSoundBtn'));
    });
    stage.querySelector('#letterSpeakerBtn').addEventListener('click', () => {
      AudioEngine.playLetter(letter);
      pulse(stage.querySelector('#letterSpeakerBtn'));
    });
    stage.querySelector('#wordImageBtn').addEventListener('click', () => {
      AudioEngine.playWord(letter);
      pulse(stage.querySelector('#wordImageBtn'));
    });
    stage.querySelector('#wordSoundBtn').addEventListener('click', () => {
      AudioEngine.playWord(letter);
      pulse(stage.querySelector('#wordSoundBtn'));
    });

    // Auto play the letter sound softly when a new card appears
    AudioEngine.playLetter(letter);

    const completeBtn = wrap.querySelector('#completeBtn');
    if (completeBtn) {
      const done = Progress.isLetterComplete(letter.id);
      completeBtn.innerHTML = done
        ? `${getIcon('check')} <span>Natutunan na</span>`
        : `${getIcon('check')} <span>Tapos na!</span>`;
      completeBtn.classList.toggle('is-done', done);
    }
  }

  function pulse(el) {
    el.classList.remove('pulse-anim');
    void el.offsetWidth;
    el.classList.add('pulse-anim');
  }

  return { render };
})();
