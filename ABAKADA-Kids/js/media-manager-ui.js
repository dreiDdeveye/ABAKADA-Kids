/**
 * media-manager-ui.js
 * ------------------------------------------------------------------
 * The screen where a parent/teacher can:
 *   - Record their own voice for any letter or word pronunciation
 *   - Upload their own photo/illustration for any word
 *
 * Everything uploaded here is used automatically everywhere that
 * letter/word appears — Learn, Games (Match the Picture, Listen and
 * Choose, Bubble Pop, Memory Game) and Quiz — because they all read
 * through the same MediaStore keys.
 * ------------------------------------------------------------------
 */

const MediaManagerUI = (() => {
  function render(root, letters, onBack) {
    root.innerHTML = '';
    const wrap = document.createElement('div');
    wrap.className = 'screen';
    wrap.innerHTML = `
      ${App.screenHeader('Media Manager', 'micFilled')}
      <div class="content-pad">
        <div class="mm-intro">
          <span class="mm-intro-icon">${getIcon('info')}</span>
          <p>Mag-record ng sariling boses o mag-upload ng larawan para sa bawat letra. Awtomatiko itong gagamitin sa Learn, Games, at Quiz.</p>
        </div>
        <div class="mm-search">
          <input type="search" id="mmSearch" placeholder="Hanapin ang letra o salita..." />
        </div>
        <div class="mm-list" id="mmList"></div>
      </div>
    `;
    root.appendChild(wrap);
    App.bindScreenHeader(wrap);

    const list = wrap.querySelector('#mmList');
    letters.forEach((letter) => list.appendChild(buildLetterCard(letter)));

    wrap.querySelector('#mmSearch').addEventListener('input', (e) => {
      const q = e.target.value.trim().toLowerCase();
      list.querySelectorAll('.mm-card').forEach((card) => {
        const match = card.dataset.search.includes(q);
        card.style.display = match ? '' : 'none';
      });
    });
  }

  function buildLetterCard(letter) {
    const card = document.createElement('div');
    card.className = 'mm-card';
    card.dataset.search = `${letter.upper} ${letter.lower} ${letter.word}`.toLowerCase();
    card.innerHTML = `
      <button class="mm-card-head">
        <span class="mm-card-letter" style="background:${letter.color}">${letter.upper}</span>
        <div class="mm-card-title">
          <strong>${letter.upper} / ${letter.lower}</strong>
          <span>${letter.word} &middot; ${letter.wordEn}</span>
        </div>
        <span class="chevron">${getIcon('arrowRight')}</span>
      </button>
      <div class="mm-card-body"></div>
    `;
    const head = card.querySelector('.mm-card-head');
    const body = card.querySelector('.mm-card-body');
    head.addEventListener('click', () => {
      const open = card.classList.toggle('open');
      if (open && !body.dataset.built) {
        buildBody(body, letter);
        body.dataset.built = '1';
      }
    });
    return card;
  }

  function buildBody(body, letter) {
    body.innerHTML = `
      <div class="mm-image-row">
        <div class="mm-image-preview" id="imgPreview-${letter.id}">${getIllustration(letter.icon)}</div>
        <div class="mm-image-actions">
          <label class="btn btn-secondary btn-sm mm-upload-label">
            ${getIcon('upload')} <span>Mag-upload ng Larawan</span>
            <input type="file" accept="image/*" class="mm-file-input" data-key="image:word:${letter.id}" hidden />
          </label>
          <button class="btn btn-ghost btn-sm mm-clear" data-key="image:word:${letter.id}" data-kind="image">
            ${getIcon('trash')} <span>Alisin</span>
          </button>
        </div>
      </div>

      ${mediaRow('Tunog ng Letra', `audio:letter:${letter.id}`, letter.upper)}
      ${mediaRow('Tunog ng Salita', `audio:word:${letter.id}`, letter.word)}
    `;

    refreshImagePreview(letter);
    refreshAudioRow(body, `audio:letter:${letter.id}`);
    refreshAudioRow(body, `audio:word:${letter.id}`);

    // Image upload
    body.querySelector('.mm-file-input').addEventListener('change', async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const key = e.target.dataset.key;
      await MediaStore.put(key, file);
      MediaStore.invalidate(key);
      refreshImagePreview(letter);
      App.toast('Na-save ang larawan!');
    });

    body.querySelector('.mm-clear[data-kind="image"]').addEventListener('click', async () => {
      const key = `image:word:${letter.id}`;
      await MediaStore.remove(key);
      MediaStore.invalidate(key);
      refreshImagePreview(letter);
      App.toast('Naibalik sa default na larawan.', 'info');
    });

    body.querySelectorAll('.mm-record-btn').forEach((btn) => {
      btn.addEventListener('click', () => handleRecordClick(btn, body));
    });
    body.querySelectorAll('.mm-play-btn').forEach((btn) => {
      btn.addEventListener('click', () => AudioEngine.playMediaKey(btn.dataset.key, btn.dataset.fallback));
    });
    body.querySelectorAll('.mm-clear[data-kind="audio"]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        await MediaStore.remove(btn.dataset.key);
        MediaStore.invalidate(btn.dataset.key);
        refreshAudioRow(body, btn.dataset.key);
        App.toast('Naibalik sa default na boses.', 'info');
      });
    });
  }

  function mediaRow(label, key, fallbackText) {
    return `
      <div class="mm-audio-row" data-audio-key="${key}">
        <div class="mm-audio-label">
          <span>${getIcon('speaker')}</span>
          <strong>${label}</strong>
          <span class="mm-audio-status" id="status-${cssKey(key)}"></span>
        </div>
        <div class="mm-audio-actions">
          <button class="btn-icon-round mm-play-btn" data-key="${key}" data-fallback="${fallbackText}" title="Play">
            ${getIcon('play')}
          </button>
          <button class="btn-icon-round mm-record-btn" data-key="${key}" title="Record">
            ${getIcon('mic')}
          </button>
          <button class="btn-icon-round mm-clear" data-key="${key}" data-kind="audio" title="Remove">
            ${getIcon('trash')}
          </button>
        </div>
      </div>
    `;
  }

  function cssKey(key) {
    return key.replace(/[^a-zA-Z0-9]/g, '-');
  }

  async function refreshImagePreview(letter) {
    const el = document.getElementById(`imgPreview-${letter.id}`);
    if (!el) return;
    const key = `image:word:${letter.id}`;
    const url = await MediaStore.getURL(key);
    if (url) {
      el.innerHTML = `<img src="${url}" alt="${letter.word}" />`;
      el.classList.add('has-custom');
    } else {
      el.innerHTML = getIllustration(letter.icon);
      el.classList.remove('has-custom');
    }
  }

  async function refreshAudioRow(body, key) {
    const statusEl = body.querySelector(`#status-${cssKey(key)}`);
    if (!statusEl) return;
    const exists = await MediaStore.has(key);
    statusEl.textContent = exists ? 'Custom recording' : 'Default voice';
    statusEl.classList.toggle('is-custom', exists);
  }

  // ---------------- Recording flow with a small modal ----------------
  async function handleRecordClick(btn, body) {
    const key = btn.dataset.key;
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.innerHTML = `
      <div class="modal-box record-box">
        <div class="record-pulse" id="recordPulse">${getIcon('micFilled')}</div>
        <p class="record-status" id="recordStatus">Pindutin para simulan mag-record</p>
        <div class="modal-actions">
          <button class="btn btn-ghost" id="recordCancel">Kanselahin</button>
          <button class="btn btn-primary" id="recordToggle">${getIcon('mic')} <span>Simulan</span></button>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);

    const toggleBtn = overlay.querySelector('#recordToggle');
    const statusEl = overlay.querySelector('#recordStatus');
    const pulse = overlay.querySelector('#recordPulse');
    let recording = false;
    let recordedBlob = null;

    toggleBtn.addEventListener('click', async () => {
      if (!recording && !recordedBlob) {
        try {
          await VoiceRecorder.start();
          recording = true;
          pulse.classList.add('active');
          statusEl.textContent = 'Nagre-record... pindutin para itigil';
          toggleBtn.innerHTML = `${getIcon('pause')} <span>Itigil</span>`;
        } catch (err) {
          statusEl.textContent = 'Hindi ma-access ang mikropono. Suriin ang permission.';
        }
      } else if (recording) {
        recordedBlob = await VoiceRecorder.stop();
        recording = false;
        pulse.classList.remove('active');
        statusEl.textContent = 'Tapos na! I-save o mag-record ulit.';
        toggleBtn.innerHTML = `${getIcon('check')} <span>I-save</span>`;
      } else if (recordedBlob) {
        await MediaStore.put(key, recordedBlob);
        MediaStore.invalidate(key);
        overlay.remove();
        refreshAudioRow(body, key);
        App.toast('Na-save ang recording!');
      }
    });

    overlay.querySelector('#recordCancel').addEventListener('click', () => {
      VoiceRecorder.cancel();
      overlay.remove();
    });
  }

  return { render };
})();
