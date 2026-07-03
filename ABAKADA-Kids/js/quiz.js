/**
 * quiz.js
 * ------------------------------------------------------------------
 * A short randomized quiz mixing two question types:
 *   - "Alin ang larawan ng ___?" (picture recognition)
 *   - "Alin ang letrang ___?" (letter-sound recognition)
 * Shows correct/wrong animation, running score, and awards stars.
 * ------------------------------------------------------------------
 */

const Quiz = (() => {
  const QUESTION_COUNT = 10;

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function sample(arr, n) {
    return shuffle(arr).slice(0, n);
  }

  async function imageMarkup(letter) {
    const url = await MediaStore.getURL(`image:word:${letter.id}`);
    return url ? `<img src="${url}" alt="${letter.word}" />` : getIllustration(letter.icon);
  }

  function buildQuestions() {
    const letters = App.getLetters();
    const chosen = sample(letters, Math.min(QUESTION_COUNT, letters.length));
    return chosen.map((target) => ({
      type: Math.random() > 0.5 ? 'picture' : 'letter',
      target,
    }));
  }

  function render(root) {
    const wrap = document.createElement('div');
    wrap.className = 'screen quiz-screen';
    wrap.innerHTML = `
      ${App.screenHeader('Quiz', 'quiz', `<span class="game-score" id="quizScore">${getIcon('star')} 0</span>`)}
      <div class="content-pad">
        <div class="quiz-progress"><div class="quiz-progress-fill" id="quizProgressFill"></div></div>
        <div id="quizArea" class="game-area"></div>
      </div>
    `;
    root.appendChild(wrap);
    App.bindScreenHeader(wrap);

    const questions = buildQuestions();
    let qi = 0;
    let score = 0;
    const area = wrap.querySelector('#quizArea');
    const progressFill = wrap.querySelector('#quizProgressFill');

    async function nextQuestion() {
      progressFill.style.width = `${(qi / questions.length) * 100}%`;
      if (qi >= questions.length) return showResults();
      const q = questions[qi];
      if (q.type === 'picture') await renderPictureQuestion(q);
      else await renderLetterQuestion(q);
    }

    async function renderPictureQuestion(q) {
      const target = q.target;
      const options = shuffle([target, ...sample(App.getLetters().filter((l) => l.id !== target.id), 3)]);
      const imgs = await Promise.all(options.map(imageMarkup));
      area.innerHTML = `
        <p class="game-instruction">Alin ang larawan ng <strong>"${target.word}"</strong>?</p>
        <div class="picture-grid">
          ${options.map((opt, i) => `<button class="picture-option" data-id="${opt.id}"><span class="picture-option-img">${imgs[i]}</span></button>`).join('')}
        </div>
      `;
      AudioEngine.playWord(target);
      bindOptions('.picture-option', target);
    }

    async function renderLetterQuestion(q) {
      const target = q.target;
      const options = shuffle([target, ...sample(App.getLetters().filter((l) => l.id !== target.id), 3)]);
      area.innerHTML = `
        <p class="game-instruction">Alin ang letrang <strong>"${target.upper}"</strong> (${target.word})?</p>
        <button class="replay-sound-btn" id="replaySound">${getIcon('speaker')} <span>Ulitin ang Tunog</span></button>
        <div class="letter-option-grid">
          ${options.map((opt) => `<button class="letter-option" data-id="${opt.id}" style="--opt-color:${opt.color}">${opt.upper}</button>`).join('')}
        </div>
      `;
      AudioEngine.playLetter(target);
      area.querySelector('#replaySound').addEventListener('click', () => AudioEngine.playLetter(target));
      bindOptions('.letter-option', target);
    }

    function bindOptions(selector, target) {
      area.querySelectorAll(selector).forEach((btn) => {
        btn.addEventListener('click', () => {
          const correct = btn.dataset.id === target.id;
          btn.classList.add(correct ? 'feedback-correct' : 'feedback-wrong');
          if (correct) {
            score++;
            AudioEngine.playCorrect();
            showBigFeedback(true);
          } else {
            AudioEngine.playWrong();
            showBigFeedback(false);
          }
          wrap.querySelector('#quizScore').innerHTML = `${getIcon('star')} ${score}`;
          qi++;
          setTimeout(nextQuestion, 850);
        });
      });
    }

    function showBigFeedback(correct) {
      const badge = document.createElement('div');
      badge.className = `big-feedback ${correct ? 'good' : 'bad'}`;
      badge.innerHTML = getIcon(correct ? 'check' : 'close');
      area.appendChild(badge);
      setTimeout(() => badge.remove(), 800);
    }

    function showResults() {
      progressFill.style.width = '100%';
      const stars = Math.max(1, Math.round((score / questions.length) * 3));
      Progress.addStars(stars);
      Progress.recordQuizScore(score, questions.length);
      AudioEngine.playWin();
      area.innerHTML = `
        <div class="results-panel">
          <div class="results-stars">
            ${[1, 2, 3].map((n) => `<span class="${n <= stars ? 'star-lit' : 'star-dim'}">${getIcon(n <= stars ? 'star' : 'starOutline')}</span>`).join('')}
          </div>
          <h3>Tapos na ang Quiz!</h3>
          <p>${score} sa ${questions.length} tama</p>
          <div class="results-actions">
            <button class="btn btn-secondary" id="backHomeBtn">${getIcon('home')} <span>Home</span></button>
            <button class="btn btn-primary" id="retryQuizBtn">${getIcon('refresh')} <span>Ulitin</span></button>
          </div>
        </div>
      `;
      area.querySelector('#backHomeBtn').addEventListener('click', () => App.goTo('home'));
      area.querySelector('#retryQuizBtn').addEventListener('click', () => App.goTo('quiz'));
    }

    nextQuestion();
  }

  return { render };
})();
