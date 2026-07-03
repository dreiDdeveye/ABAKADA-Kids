/**
 * media.js
 * ------------------------------------------------------------------
 * Handles all "custom media" features:
 *   - Recording pronunciation audio with the microphone (MediaRecorder)
 *   - Uploading photo/illustration files from the device
 *   - Storing everything locally in IndexedDB (works fully offline,
 *     survives reloads, and can store larger files than localStorage)
 *   - Serving that media back to lessons.js / games.js / quiz.js
 *
 * Media is stored under simple string keys, e.g.:
 *   audio:letter:A        -> Blob (pronunciation of the letter "A")
 *   audio:word:A          -> Blob (pronunciation of the word "Aso")
 *   image:word:A          -> Blob (photo/illustration for "Aso")
 * ------------------------------------------------------------------
 */

const MediaStore = (() => {
  const DB_NAME = 'abakada-kids-media';
  const DB_VERSION = 1;
  const STORE = 'media';
  let dbPromise = null;

  function openDB() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE)) {
          db.createObjectStore(STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    return dbPromise;
  }

  async function put(key, blob) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, 'readwrite');
      tx.objectStore(STORE).put(blob, key);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error);
    });
  }

  async function get(key) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, 'readonly');
      const req = tx.objectStore(STORE).get(key);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  }

  async function remove(key) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, 'readwrite');
      tx.objectStore(STORE).delete(key);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error);
    });
  }

  async function has(key) {
    const blob = await get(key);
    return !!blob;
  }

  async function allKeys() {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, 'readonly');
      const req = tx.objectStore(STORE).getAllKeys();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  }

  // Object URL cache so we don't leak/re-create URLs constantly
  const urlCache = new Map();

  async function getURL(key) {
    if (urlCache.has(key)) return urlCache.get(key);
    const blob = await get(key);
    if (!blob) return null;
    const url = URL.createObjectURL(blob);
    urlCache.set(key, url);
    return url;
  }

  function invalidate(key) {
    if (urlCache.has(key)) {
      URL.revokeObjectURL(urlCache.get(key));
      urlCache.delete(key);
    }
  }

  return { put, get, remove, has, allKeys, getURL, invalidate };
})();

/**
 * VoiceRecorder — thin wrapper around MediaRecorder for capturing
 * short pronunciation clips from the microphone.
 */
const VoiceRecorder = (() => {
  let mediaRecorder = null;
  let chunks = [];
  let stream = null;

  async function start() {
    stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    chunks = [];
    const mime = MediaRecorder.isTypeSupported('audio/webm')
      ? 'audio/webm'
      : '';
    mediaRecorder = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);
    mediaRecorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) chunks.push(e.data);
    };
    mediaRecorder.start();
  }

  function stop() {
    return new Promise((resolve) => {
      if (!mediaRecorder) return resolve(null);
      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: mediaRecorder.mimeType || 'audio/webm' });
        stream.getTracks().forEach((t) => t.stop());
        stream = null;
        mediaRecorder = null;
        resolve(blob);
      };
      mediaRecorder.stop();
    });
  }

  function isRecording() {
    return !!mediaRecorder && mediaRecorder.state === 'recording';
  }

  function cancel() {
    if (mediaRecorder && mediaRecorder.state === 'recording') {
      mediaRecorder.stop();
    }
    if (stream) stream.getTracks().forEach((t) => t.stop());
    stream = null;
    mediaRecorder = null;
    chunks = [];
  }

  return { start, stop, isRecording, cancel };
})();
