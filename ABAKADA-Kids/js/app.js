/**
 * app.js
 * ------------------------------------------------------------------
 * Main application controller: loads data, renders the home screen,
 * handles navigation between screens (Learn, Games, Quiz, Progress,
 * Settings) and hosts the Media Manager (record / upload custom
 * audio + images for every letter, word, and game).
 * ------------------------------------------------------------------
 */

const App = (() => {
  const root = document.getElementById('app');
  let DATA = null;
  let currentScreen = 'home';
  let deferredPrompt = null;
  let isInstalled = window.matchMedia('(display-mode: standalone)').matches ||
                    window.navigator.standalone === true;

  // Listen for install prompt
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    // Re-render current screen to show install button
    if (currentScreen === 'home') renderHome();
  });

  // Listen for successful install
  window.addEventListener('appinstalled', () => {
    isInstalled = true;
    deferredPrompt = null;
    if (currentScreen === 'home') renderHome();
  });

  // ---------------------------------------------------------------
  // Bootstrapping
  // ---------------------------------------------------------------
  async function init() {
    DATA = await loadData();
    window.ABAKADA_DATA = DATA; // exposed for other modules
    AudioEngine.setMuted(localStorage.getItem('abakadaKids.muted') === '1');

    // Show onboarding if first visit
    const onboardingDone = localStorage.getItem('abakadaKids.onboardingDone') === '1';
    if (onboardingDone) {
      render('home');
    } else {
      renderOnboarding();
    }
  }

  async function loadData() {
    try {
      const res = await fetch('data/abakada.json');
      if (!res.ok) throw new Error('bad response');
      return await res.json();
    } catch (e) {
      // Works when opened directly as a file (no server) too
      return window.ABAKADA_DATA_FALLBACK;
    }
  }

  function getLetters() {
    return DATA.letters;
  }

  function getLetterById(id) {
    return DATA.letters.find((l) => l.id === id);
  }

  // ---------------------------------------------------------------
  // Onboarding screens
  // ---------------------------------------------------------------
  function renderOnboarding() {
    let currentSlide = 0;
    const slides = [
      {
        img: 'assets/images/onboarding-1.png',
        title: 'Matuto ng ABAKADA!',
        text: 'Masayang pag-aaral ng alpabetong Filipino para sa mga bata — with pictures, games, at quiz!'
      },
      {
        img: 'assets/images/onboarding-2.png',
        title: 'Laro at Quiz!',
        text: 'Subukan ang iyong natutunan sa pamamagitan ng masasayang laro at pagsusulit — lahat ay offline!'
      }
    ];

    const wrap = document.createElement('div');
    wrap.className = 'onboarding-screen';

    const slidesContainer = document.createElement('div');
    slidesContainer.className = 'onboarding-slides';

    slides.forEach((slide, i) => {
      const slideEl = document.createElement('div');
      slideEl.className = 'onboarding-slide';
      slideEl.innerHTML = `
        <div class="onboarding-image">
          <img src="${slide.img}" alt="" />
        </div>
        <div class="onboarding-content">
          <h2>${slide.title}</h2>
          <p>${slide.text}</p>
        </div>
      `;
      slidesContainer.appendChild(slideEl);
    });

    wrap.appendChild(slidesContainer);

    const footer = document.createElement('div');
    footer.className = 'onboarding-footer';
    footer.innerHTML = `
      <div class="onboarding-dots">
        ${slides.map((_, i) => `<button class="onboarding-dot${i === 0 ? ' active' : ''}" data-slide="${i}"></button>`).join('')}
      </div>
      <button class="onboarding-btn" id="onboardingActionBtn">Simulan na!</button>
      <button class="onboarding-skip" id="onboardingSkipBtn">Laktawan</button>
    `;
    wrap.appendChild(footer);
    root.appendChild(wrap);

    function updateSlide(index) {
      currentSlide = index;
      slidesContainer.style.transform = `translateX(-${index * 100}%)`;
      footer.querySelectorAll('.onboarding-dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
      });
      const actionBtn = footer.querySelector('#onboardingActionBtn');
      actionBtn.textContent = index === slides.length - 1 ? 'Magsimula na!' : 'Susunod';
    }

    function finishOnboarding() {
      localStorage.setItem('abakadaKids.onboardingDone', '1');
      render('home');
    }

    // Dot clicks
    footer.querySelectorAll('.onboarding-dot').forEach((dot) => {
      dot.addEventListener('click', () => updateSlide(parseInt(dot.dataset.slide)));
    });

    // Action button (Next / Start)
    footer.querySelector('#onboardingActionBtn').addEventListener('click', () => {
      if (currentSlide < slides.length - 1) {
        updateSlide(currentSlide + 1);
      } else {
        finishOnboarding();
      }
    });

    // Skip button
    footer.querySelector('#onboardingSkipBtn').addEventListener('click', finishOnboarding);

    // Swipe/touch support
    let startX = 0;
    let isDragging = false;
    wrap.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
      isDragging = true;
    }, { passive: true });
    wrap.addEventListener('touchend', (e) => {
      if (!isDragging) return;
      isDragging = false;
      const diff = e.changedTouches[0].clientX - startX;
      if (Math.abs(diff) > 50) {
        if (diff < 0 && currentSlide < slides.length - 1) {
          updateSlide(currentSlide + 1);
        } else if (diff > 0 && currentSlide > 0) {
          updateSlide(currentSlide - 1);
        }
      }
    }, { passive: true });
  }

  // ---------------------------------------------------------------
  // Screen router
  // ---------------------------------------------------------------
  function render(screen, params = {}) {
    currentScreen = screen;
    root.innerHTML = '';
    root.classList.remove('fade-in');
    void root.offsetWidth; // restart animation
    root.classList.add('fade-in');

    switch (screen) {
      case 'home':
        renderHome();
        break;
      case 'learn':
        Lessons.render(root, params);
        break;
      case 'games':
        Games.renderHub(root);
        break;
      case 'game':
        Games.renderGame(root, params.gameId);
        break;
      case 'quiz':
        Quiz.render(root);
        break;
      case 'progress':
        renderProgress();
        break;
      case 'settings':
        renderSettings();
        break;
      default:
        renderHome();
    }
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  }

  function goTo(screen, params) {
    AudioEngine.playTap();
    render(screen, params);
  }

  // ---------------------------------------------------------------
  // Home screen
  // ---------------------------------------------------------------
  function renderHome() {
    root.innerHTML = '';
    const progress = Progress.completedCount(getLetters().length);
    const wrap = document.createElement('div');
    wrap.className = 'screen home-screen';
    wrap.innerHTML = `
      <header class="app-header home-header">
        <div class="brand">
          <span class="brand-badge brand-badge-img"><img src="assets/images/app-logo.png" alt="ABAKADA Kids" /></span>
          <div>
            <h1>ABAKADA Kids</h1>
            <p class="tagline">Matuto ng mga letra nang masaya!</p>
          </div>
        </div>
        <button class="icon-btn mute-btn" id="muteToggle" aria-label="Toggle sound">
          ${AudioEngine.isMuted() ? getIcon('speakerMute') : getIcon('speaker')}
        </button>
      </header>

      <div class="home-progress-strip">
        <div class="hp-bar"><div class="hp-fill" style="width:${progress.percent}%"></div></div>
        <span>${progress.done}/${progress.total} letra natutunan &middot; ${Progress.getStars()} bituin</span>
      </div>

      <div class="card-grid">
        ${homeCard('learn', 'book', 'Learn ABAKADA', 'Matuto ng letra', 'card-blue')}
        ${homeCard('games', 'gamepad', 'Games', 'Maglaro at matuto', 'card-orange')}
        ${homeCard('quiz', 'quiz', 'Quiz', 'Subukan ang alam mo', 'card-purple')}
        ${homeCard('progress', 'trophy', 'Progress', 'Tingnan ang bituin', 'card-green')}
        ${homeCard('settings', 'gear', 'Settings', 'Ayusin ang app', 'card-pink')}
      </div>

      ${!isInstalled && deferredPrompt ? `
        <div class="install-banner" id="installBanner">
          <span class="install-banner-icon">${getIcon('download')}</span>
          <div class="install-banner-text">
            <strong>I-download ang App</strong>
            <span>Gamitin offline kahit walang internet</span>
          </div>
          <button class="btn btn-sm btn-primary" id="installBtn">I-install</button>
          <button class="install-banner-close" id="installBannerClose" aria-label="Isara">${getIcon('close')}</button>
        </div>
      ` : ''}

      <footer class="home-footer">
        <span>${getIcon('info')}</span>
        <p>Ginawa para sa mga batang mahilig matuto — 100% gumagana offline.</p>
      </footer>
    `;
    root.appendChild(wrap);

    wrap.querySelectorAll('.home-card').forEach((el) => {
      el.addEventListener('click', () => goTo(el.dataset.target));
    });
    wrap.querySelector('#muteToggle').addEventListener('click', () => {
      const next = !AudioEngine.isMuted();
      AudioEngine.setMuted(next);
      localStorage.setItem('abakadaKids.muted', next ? '1' : '0');
      renderHome();
    });

    // Install prompt handler
    const installBtn = wrap.querySelector('#installBtn');
    if (installBtn) {
      installBtn.addEventListener('click', () => {
        if (deferredPrompt) {
          deferredPrompt.prompt();
          deferredPrompt.userChoice.then((choice) => {
            if (choice.outcome === 'accepted') {
              isInstalled = true;
              deferredPrompt = null;
              renderHome();
            }
            deferredPrompt = null;
          });
        }
      });
    }
    const closeBanner = wrap.querySelector('#installBannerClose');
    if (closeBanner) {
      closeBanner.addEventListener('click', () => {
        const banner = wrap.querySelector('#installBanner');
        if (banner) banner.remove();
      });
    }
  }

  function homeCard(target, icon, title, subtitle, colorClass) {
    return `
      <button class="home-card ${colorClass}" data-target="${target}">
        <span class="home-card-icon">${getIcon(icon)}</span>
        <span class="home-card-title">${title}</span>
        <span class="home-card-subtitle">${subtitle}</span>
      </button>
    `;
  }

  // ---------------------------------------------------------------
  // Progress screen
  // ---------------------------------------------------------------
  function renderProgress() {
    const stats = Progress.getAll();
    const total = getLetters().length;
    const comp = Progress.completedCount(total);
    const best = Progress.bestQuizScore();
    const wrap = document.createElement('div');
    wrap.className = 'screen';
    wrap.innerHTML = `
      ${screenHeader('Progress', 'trophy')}
      <div class="content-pad">
        <div class="stat-grid">
          <div class="stat-card">
            <span class="stat-icon">${getIcon('book')}</span>
            <span class="stat-value">${comp.done}/${comp.total}</span>
            <span class="stat-label">Letra natutunan</span>
          </div>
          <div class="stat-card">
            <span class="stat-icon">${getIcon('star')}</span>
            <span class="stat-value">${Progress.getStars()}</span>
            <span class="stat-label">Kabuuang bituin</span>
          </div>
          <div class="stat-card">
            <span class="stat-icon">${getIcon('medal')}</span>
            <span class="stat-value">${best ? `${best.score}/${best.total}` : '—'}</span>
            <span class="stat-label">Pinakamataas sa Quiz</span>
          </div>
          <div class="stat-card">
            <span class="stat-icon">${getIcon('clock')}</span>
            <span class="stat-value">${Progress.getTotalPlayMinutes()}m</span>
            <span class="stat-label">Oras ng laro</span>
          </div>
        </div>

        <h3 class="section-title">Alpabeto</h3>
        <div class="letter-progress-grid">
          ${getLetters()
            .map(
              (l) => `
            <div class="letter-chip ${Progress.isLetterComplete(l.id) ? 'done' : ''}" style="--chip-color:${l.color}">
              ${l.upper}${Progress.isLetterComplete(l.id) ? `<span class="chip-check">${getIcon('check')}</span>` : ''}
            </div>`
            )
            .join('')}
        </div>

        <button class="btn btn-ghost danger" id="resetProgressBtn">
          ${getIcon('reset')} <span>I-reset ang Progress</span>
        </button>
      </div>
    `;
    root.appendChild(wrap);
    bindScreenHeader(wrap);
    wrap.querySelector('#resetProgressBtn').addEventListener('click', () => {
      showConfirm('I-reset ang lahat ng progress?', () => {
        Progress.reset();
        renderProgress();
      });
    });
  }

  // ---------------------------------------------------------------
  // Settings screen (incl. Media Manager entry point)
  // ---------------------------------------------------------------
  function renderSettings() {
    const wrap = document.createElement('div');
    wrap.className = 'screen';
    wrap.innerHTML = `
      ${screenHeader('Settings', 'gear')}
      <div class="content-pad">
        <div class="settings-row">
          <span class="settings-row-icon">${getIcon('volumeSettings')}</span>
          <div class="settings-row-text">
            <strong>Tunog</strong>
            <span>Buksan o patayin ang lahat ng tunog</span>
          </div>
          <label class="switch">
            <input type="checkbox" id="soundSwitch" ${AudioEngine.isMuted() ? '' : 'checked'} />
            <span class="switch-track"><span class="switch-thumb"></span></span>
          </label>
        </div>

        <button class="settings-row settings-row-btn" id="openMediaManager">
          <span class="settings-row-icon">${getIcon('micFilled')}</span>
          <div class="settings-row-text">
            <strong>Media Manager</strong>
            <span>Mag-record ng boses o mag-upload ng larawan</span>
          </div>
          <span class="chevron">${getIcon('arrowRight')}</span>
        </button>

        <button class="settings-row settings-row-btn" id="resetAllBtn">
          <span class="settings-row-icon">${getIcon('trash')}</span>
          <div class="settings-row-text">
            <strong>I-reset ang Lahat</strong>
            <span>Burahin ang progress, larawan, at recordings</span>
          </div>
          <span class="chevron">${getIcon('arrowRight')}</span>
        </button>

        <h3 class="section-title">Tungkol sa App</h3>
        <div class="about-box">
          <p><strong>ABAKADA Kids</strong> v1.0.0</p>
          <p>Isang offline na app para matuto ang mga bata ng klasikong 20-letrang ABAKADA.</p>
        </div>
      </div>
    `;
    root.appendChild(wrap);
    bindScreenHeader(wrap);

    wrap.querySelector('#soundSwitch').addEventListener('change', (e) => {
      const muted = !e.target.checked;
      AudioEngine.setMuted(muted);
      localStorage.setItem('abakadaKids.muted', muted ? '1' : '0');
      if (!muted) AudioEngine.playTap();
    });

    wrap.querySelector('#openMediaManager').addEventListener('click', () => {
      AudioEngine.playTap();
      MediaManagerUI.render(root, getLetters(), () => renderSettings());
    });

    wrap.querySelector('#resetAllBtn').addEventListener('click', () => {
      showConfirm('Burahin ang LAHAT ng progress, larawan, at recordings? Hindi na ito mababawi.', async () => {
        Progress.reset();
        const keys = await MediaStore.allKeys();
        for (const k of keys) {
          MediaStore.invalidate(k);
          await MediaStore.remove(k);
        }
        renderSettings();
      });
    });
  }

  // ---------------------------------------------------------------
  // Shared UI helpers
  // ---------------------------------------------------------------
  function screenHeader(title, icon, extraRight = '') {
    return `
      <header class="app-header">
        <button class="icon-btn back-btn" data-nav="home" aria-label="Back">${getIcon('arrowLeft')}</button>
        <div class="header-title"><span class="header-icon">${getIcon(icon)}</span><h2>${title}</h2></div>
        <div class="header-right">${extraRight}</div>
      </header>
    `;
  }

  function bindScreenHeader(container) {
    const btn = container.querySelector('[data-nav="home"]');
    if (btn) btn.addEventListener('click', () => goTo('home'));
  }

  function showConfirm(message, onConfirm) {
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.innerHTML = `
      <div class="modal-box">
        <p class="modal-message">${message}</p>
        <div class="modal-actions">
          <button class="btn btn-ghost" id="modalCancel">Kanselahin</button>
          <button class="btn btn-danger" id="modalConfirm">Oo, itutuloy</button>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);
    overlay.querySelector('#modalCancel').addEventListener('click', () => overlay.remove());
    overlay.querySelector('#modalConfirm').addEventListener('click', () => {
      overlay.remove();
      onConfirm();
    });
  }

  function toast(message, type = 'success') {
    const t = document.createElement('div');
    t.className = `toast toast-${type}`;
    t.innerHTML = `${getIcon(type === 'success' ? 'check' : 'info')} <span>${message}</span>`;
    document.body.appendChild(t);
    requestAnimationFrame(() => t.classList.add('show'));
    setTimeout(() => {
      t.classList.remove('show');
      setTimeout(() => t.remove(), 300);
    }, 2200);
  }

  return { init, goTo, render, getLetters, getLetterById, screenHeader, bindScreenHeader, showConfirm, toast };
})();

document.addEventListener('DOMContentLoaded', () => App.init());
