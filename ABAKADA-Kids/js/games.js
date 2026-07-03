/**
 * games.js
 * ------------------------------------------------------------------
 * Four mini-games that reuse the same letters/words dataset and the
 * same MediaStore-backed images/audio used in Learn ABAKADA, so any
 * custom photo or recording a parent adds shows up in every game.
 * ------------------------------------------------------------------
 */

const Games = (() => {
  const GAME_LIST = [
    { id: 'matchPicture', title: 'Match the Picture', icon: 'puzzle', desc: 'Piliin ang larawan ng salita', color: 'card-blue' },
    { id: 'listenChoose', title: 'Listen and Choose', icon: 'ear', desc: 'Pakinggan at piliin ang letra', color: 'card-orange' },
    { id: 'bubblePop', title: 'Bubble Pop', icon: 'bubble', desc: 'Sabugin ang tamang letra', color: 'card-purple' },
    { id: 'memoryGame', title: 'Memory Game', icon: 'cards', desc: 'Ipares ang larawan at salita', color: 'card-green' },
  ];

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

  // ---------------------------------------------------------------
  // Hub
  // ---------------------------------------------------------------
  function renderHub(root) {
    const wrap = document.createElement('div');
    wrap.className = 'screen';
    wrap.innerHTML = `
      ${App.screenHeader('Games', 'gamepad')}
      <div class="content-pad">
        <div class="card-grid two-col">
          ${GAME_LIST.map(
            (g) => `
            <button class="home-card ${g.color}" data-game="${g.id}">
              <span class="home-card-icon">${getIcon(g.icon)}</span>
              <span class="home-card-title">${g.title}</span>
              <span class="home-card-subtitle">${g.desc}</span>
            </button>`
          ).join('')}
        </div>
      </div>
    `;
    root.appendChild(wrap);
    App.bindScreenHeader(wrap);
    wrap.querySelectorAll('[data-game]').forEach((btn) => {
      btn.addEventListener('click', () => App.goTo('game', { gameId: btn.dataset.game }));
    });
  }

  function renderGame(root, gameId) {
    switch (gameId) {
      case 'matchPicture':
        return matchPicture(root);
      case 'listenChoose':
        return listenChoose(root);
      case 'bubblePop':
        return bubblePop(root);
      case 'memoryGame':
        return memoryGame(root);
      default:
        return renderHub(root);
    }
  }

  function gameShell(root, title, icon) {
    const wrap = document.createElement('div');
    wrap.className = 'screen game-screen';
    wrap.innerHTML = `
      ${App.screenHeader(title, icon, `<span class="game-score" id="gameScore">${getIcon('star')} 0</span>`)}
      <div class="content-pad game-area" id="gameArea"></div>
    `;
    root.appendChild(wrap);
    App.bindScreenHeader(wrap);
    return wrap;
  }

  function updateScore(wrap, score) {
    wrap.querySelector('#gameScore').innerHTML = `${getIcon('star')} ${score}`;
  }

  function flashFeedback(el, correct) {
    el.classList.add(correct ? 'feedback-correct' : 'feedback-wrong');
    setTimeout(() => el.classList.remove('feedback-correct', 'feedback-wrong'), 600);
  }

  function resultsPanel(area, score, total, gameId, replay) {
    const stars = Math.max(1, Math.round((score / total) * 3));
    Progress.addStars(stars);
    Progress.recordGamePlayed(gameId);
    AudioEngine.playWin();
    area.innerHTML = `
      <div class="results-panel">
        <div class="results-stars">
          ${[1, 2, 3].map((n) => `<span class="${n <= stars ? 'star-lit' : 'star-dim'}">${getIcon(n <= stars ? 'star' : 'starOutline')}</span>`).join('')}
        </div>
        <h3>Magaling!</h3>
        <p>${score} sa ${total} tama</p>
        <div class="results-actions">
          <button class="btn btn-secondary" id="backHubBtn">${getIcon('home')} <span>Games</span></button>
          <button class="btn btn-primary" id="replayBtn">${getIcon('refresh')} <span>Ulitin</span></button>
        </div>
      </div>
    `;
    area.querySelector('#backHubBtn').addEventListener('click', () => App.goTo('games'));
    area.querySelector('#replayBtn').addEventListener('click', replay);
  }

  // ---------------------------------------------------------------
  // Game 1: Match the Picture
  // ---------------------------------------------------------------
  async function matchPicture(root) {
    const wrap = gameShell(root, 'Match the Picture', 'puzzle');
    const area = wrap.querySelector('#gameArea');
    const rounds = sample(App.getLetters(), 8);
    let roundIndex = 0;
    let score = 0;

    async function nextRound() {
      if (roundIndex >= rounds.length) return resultsPanel(area, score, rounds.length, 'matchPicture', () => matchPicture(root).then(() => root.replaceChildren(root.lastChild)));
      const target = rounds[roundIndex];
      const options = shuffle([target, ...sample(App.getLetters().filter((l) => l.id !== target.id), 3)]);
      const optionImgs = await Promise.all(options.map(imageMarkup));

      area.innerHTML = `
        <p class="game-instruction">Alin ang larawan ng <strong>"${target.word}"</strong>?</p>
        <div class="picture-grid">
          ${options
            .map(
              (opt, i) => `
            <button class="picture-option" data-id="${opt.id}">
              <span class="picture-option-img">${optionImgs[i]}</span>
            </button>`
            )
            .join('')}
        </div>
      `;
      AudioEngine.playWord(target);

      area.querySelectorAll('.picture-option').forEach((btn) => {
        btn.addEventListener('click', () => {
          const correct = btn.dataset.id === target.id;
          flashFeedback(btn, correct);
          if (correct) {
            score++;
            AudioEngine.playCorrect();
          } else {
            AudioEngine.playWrong();
          }
          updateScore(wrap, score);
          roundIndex++;
          setTimeout(nextRound, 700);
        });
      });
    }
    nextRound();
  }

  // ---------------------------------------------------------------
  // Game 2: Listen and Choose
  // ---------------------------------------------------------------
  async function listenChoose(root) {
    const wrap = gameShell(root, 'Listen and Choose', 'ear');
    const area = wrap.querySelector('#gameArea');
    const rounds = sample(App.getLetters(), 8);
    let roundIndex = 0;
    let score = 0;

    function nextRound() {
      if (roundIndex >= rounds.length) return resultsPanel(area, score, rounds.length, 'listenChoose', () => listenChoose(root));
      const target = rounds[roundIndex];
      const options = shuffle([target, ...sample(App.getLetters().filter((l) => l.id !== target.id), 3)]);

      area.innerHTML = `
        <p class="game-instruction">Pakinggan at piliin ang tamang letra</p>
        <button class="replay-sound-btn" id="replaySound">${getIcon('speaker')} <span>Ulitin ang Tunog</span></button>
        <div class="letter-option-grid">
          ${options.map((opt) => `<button class="letter-option" data-id="${opt.id}" style="--opt-color:${opt.color}">${opt.upper}</button>`).join('')}
        </div>
      `;
      AudioEngine.playLetter(target);

      area.querySelector('#replaySound').addEventListener('click', () => AudioEngine.playLetter(target));

      area.querySelectorAll('.letter-option').forEach((btn) => {
        btn.addEventListener('click', () => {
          const correct = btn.dataset.id === target.id;
          flashFeedback(btn, correct);
          if (correct) {
            score++;
            AudioEngine.playCorrect();
          } else {
            AudioEngine.playWrong();
          }
          updateScore(wrap, score);
          roundIndex++;
          setTimeout(nextRound, 700);
        });
      });
    }
    nextRound();
  }

  // ---------------------------------------------------------------
  // Game 3: Bubble Pop
  // ---------------------------------------------------------------
  async function bubblePop(root) {
    const wrap = gameShell(root, 'Bubble Pop', 'bubble');
    const area = wrap.querySelector('#gameArea');
    const rounds = sample(App.getLetters(), 6);
    let roundIndex = 0;
    let score = 0;
    let timer = null;

    function nextRound() {
      clearInterval(timer);
      if (roundIndex >= rounds.length) return resultsPanel(area, score, rounds.length, 'bubblePop', () => bubblePop(root));
      const target = rounds[roundIndex];
      const bubbleLetters = shuffle([target, ...sample(App.getLetters().filter((l) => l.id !== target.id), 5)]);

      area.innerHTML = `
        <p class="game-instruction">Sabugin ang letrang naririnig mo</p>
        <button class="replay-sound-btn" id="replaySound">${getIcon('speaker')} <span>Pakinggan Ulit</span></button>
        <div class="bubble-field" id="bubbleField"></div>
      `;
      AudioEngine.playLetter(target);
      area.querySelector('#replaySound').addEventListener('click', () => AudioEngine.playLetter(target));

      const field = area.querySelector('#bubbleField');
      bubbleLetters.forEach((l, i) => {
        const b = document.createElement('button');
        b.className = 'bubble-item';
        b.style.setProperty('--bubble-color', l.color);
        b.style.left = `${8 + (i % 3) * 30 + Math.random() * 6}%`;
        b.style.top = `${10 + Math.floor(i / 3) * 38 + Math.random() * 8}%`;
        b.style.animationDelay = `${i * 0.25}s`;
        b.dataset.id = l.id;
        b.innerHTML = `<span>${l.upper}</span>`;
        b.addEventListener('click', () => {
          const correct = l.id === target.id;
          if (correct) {
            b.classList.add('pop-correct');
            AudioEngine.playCorrect();
            score++;
            updateScore(wrap, score);
            roundIndex++;
            setTimeout(nextRound, 650);
          } else {
            b.classList.add('pop-wrong');
            AudioEngine.playWrong();
            setTimeout(() => b.classList.remove('pop-wrong'), 400);
          }
          AudioEngine.playPop();
        });
        field.appendChild(b);
      });
    }
    nextRound();
  }

  // ---------------------------------------------------------------
  // Game 4: Memory Game (match picture card with word card)
  // ---------------------------------------------------------------
  async function memoryGame(root) {
    const wrap = gameShell(root, 'Memory Game', 'cards');
    const area = wrap.querySelector('#gameArea');
    const pairs = sample(App.getLetters(), 6);
    let score = 0;
    let matchedCount = 0;
    let firstPick = null;
    let lock = false;

    const imgs = await Promise.all(pairs.map(imageMarkup));
    const cards = [];
    pairs.forEach((l, i) => {
      cards.push({ pairId: l.id, type: 'image', content: imgs[i], letter: l });
      cards.push({ pairId: l.id, type: 'word', content: l.word, letter: l });
    });
    const shuffled = shuffle(cards);

    area.innerHTML = `
      <p class="game-instruction">I-tap ang dalawang card para maghanap ng pares</p>
      <div class="memory-grid">
        ${shuffled
          .map(
            (c, i) => `
          <button class="memory-card" data-index="${i}" data-pair="${c.pairId}">
            <span class="memory-face memory-front">${getIcon('quiz')}</span>
            <span class="memory-face memory-back ${c.type === 'word' ? 'memory-word' : ''}">${c.type === 'image' ? c.content : c.content}</span>
          </button>`
          )
          .join('')}
      </div>
    `;

    area.querySelectorAll('.memory-card').forEach((cardEl, i) => {
      cardEl.addEventListener('click', () => {
        if (lock || cardEl.classList.contains('flipped') || cardEl.classList.contains('matched')) return;
        cardEl.classList.add('flipped');
        AudioEngine.playTap();

        if (!firstPick) {
          firstPick = { el: cardEl, data: shuffled[i] };
          return;
        }

        const secondPick = { el: cardEl, data: shuffled[i] };
        lock = true;
        const isMatch = firstPick.data.pairId === secondPick.data.pairId && firstPick.data.type !== secondPick.data.type;

        setTimeout(() => {
          if (isMatch) {
            firstPick.el.classList.add('matched');
            secondPick.el.classList.add('matched');
            AudioEngine.playCorrect();
            score++;
            matchedCount++;
            updateScore(wrap, score);
            if (matchedCount === pairs.length) {
              setTimeout(() => resultsPanel(area, score, pairs.length, 'memoryGame', () => memoryGame(root)), 500);
            }
          } else {
            AudioEngine.playWrong();
            firstPick.el.classList.remove('flipped');
            secondPick.el.classList.remove('flipped');
          }
          firstPick = null;
          lock = false;
        }, 700);
      });
    });
  }

  return { renderHub, renderGame };
})();
