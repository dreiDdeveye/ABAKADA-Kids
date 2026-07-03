/**
 * audio.js
 * ------------------------------------------------------------------
 * Central place for anything that makes sound.
 *
 * Priority order when the app needs to say a letter or word:
 *   1. A custom recording stored by the user in the Media Manager
 *      (assets/audio equivalent, stored in IndexedDB — fully offline)
 *   2. The device's built-in speech synthesis voice (offline, no
 *      internet needed, works as a friendly fallback narrator)
 *
 * It also provides small UI feedback sounds (correct / wrong / pop /
 * tap) generated with the Web Audio API so the app needs zero extra
 * audio asset files to feel alive.
 * ------------------------------------------------------------------
 */

const AudioEngine = (() => {
  let currentAudioEl = null;
  let muted = false;
  let ttsVoice = null;
  let audioCtx = null;

  function setMuted(value) {
    muted = value;
  }

  function isMuted() {
    return muted;
  }

  function getCtx() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AC();
    }
    return audioCtx;
  }

  // Pick a nice-sounding voice once voices are loaded.
  function pickVoice() {
    const voices = window.speechSynthesis ? window.speechSynthesis.getVoices() : [];
    if (!voices.length) return null;
    const tagalog = voices.find((v) => /fil|tl-PH/i.test(v.lang));
    const enPH = voices.find((v) => /en-PH/i.test(v.lang));
    const female = voices.find((v) => /en/i.test(v.lang));
    return tagalog || enPH || female || voices[0];
  }

  if (window.speechSynthesis) {
    window.speechSynthesis.onvoiceschanged = () => {
      ttsVoice = pickVoice();
    };
    ttsVoice = pickVoice();
  }

  function speak(text, rate = 0.85) {
    if (muted) return;
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = rate;
    utter.pitch = 1.15;
    if (ttsVoice) utter.voice = ttsVoice;
    window.speechSynthesis.speak(utter);
  }

  function stopCurrent() {
    if (currentAudioEl) {
      currentAudioEl.pause();
      currentAudioEl.currentTime = 0;
    }
    if (window.speechSynthesis) window.speechSynthesis.cancel();
  }

  /**
   * Plays the best available audio for a given media key.
   * fallbackText is spoken via TTS if no custom recording exists.
   */
  async function playMediaKey(key, fallbackText) {
    if (muted) return;
    stopCurrent();
    try {
      const url = await MediaStore.getURL(key);
      if (url) {
        currentAudioEl = new Audio(url);
        currentAudioEl.play().catch(() => speak(fallbackText));
        return;
      }
    } catch (e) {
      /* fall through to TTS */
    }
    speak(fallbackText);
  }

  function playLetter(letterObj) {
    playMediaKey(`audio:letter:${letterObj.id}`, letterObj.upper);
  }

  function playWord(letterObj) {
    playMediaKey(`audio:word:${letterObj.id}`, letterObj.word);
  }

  // ---------------- Little UI sound effects (Web Audio, no files) ----------------

  function tone(freq, duration, type = 'sine', gainStart = 0.18, delay = 0) {
    if (muted) return;
    const ctx = getCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.value = gainStart;
    osc.connect(gain).connect(ctx.destination);
    const t0 = ctx.currentTime + delay;
    gain.gain.setValueAtTime(gainStart, t0);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + duration);
    osc.start(t0);
    osc.stop(t0 + duration + 0.02);
  }

  function playTap() {
    tone(520, 0.08, 'sine', 0.12);
  }

  function playCorrect() {
    tone(523.25, 0.14, 'triangle', 0.16, 0);
    tone(659.25, 0.14, 'triangle', 0.16, 0.1);
    tone(783.99, 0.22, 'triangle', 0.18, 0.2);
  }

  function playWrong() {
    tone(220, 0.18, 'sawtooth', 0.12, 0);
    tone(180, 0.22, 'sawtooth', 0.12, 0.12);
  }

  function playPop() {
    tone(300 + Math.random() * 300, 0.12, 'sine', 0.15);
  }

  function playWin() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, 0.2, 'triangle', 0.16, i * 0.12));
  }

  return {
    setMuted,
    isMuted,
    speak,
    stopCurrent,
    playLetter,
    playWord,
    playMediaKey,
    playTap,
    playCorrect,
    playWrong,
    playPop,
    playWin,
  };
})();
