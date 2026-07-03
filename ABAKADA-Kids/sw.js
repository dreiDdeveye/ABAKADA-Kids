/**
 * sw.js - Service Worker for ABAKADA Kids
 * ---------------------------------------------------------------
 * Caches all app assets on first visit so the app works fully
 * offline. Handles install prompt events for "Add to Home Screen".
 * ---------------------------------------------------------------
 */

const CACHE = 'abakada-kids-v1';

const PRECACHE_URLS = [
  'index.html',
  'manifest.json',
  'css/style.css',
  'css/animations.css',
  'css/responsive.css',
  'js/abakada-data.js',
  'js/icons.js',
  'js/media.js',
  'js/audio.js',
  'js/progress.js',
  'js/lessons.js',
  'js/games.js',
  'js/quiz.js',
  'js/media-manager-ui.js',
  'js/app.js',
  'data/abakada.json',
  'assets/icons/favicon.svg',
  'assets/icons/icon-192.svg',
  'assets/icons/icon-512.svg',
  'assets/images/app-logo.png',
  'assets/images/onboarding-1.png',
  'assets/images/onboarding-2.png'
];

// Install: cache all pre-defined assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => {
      return cache.addAll(PRECACHE_URLS).catch((err) => {
        // Individual asset failures shouldn't break the whole install
        console.warn('[SW] Pre-cache failed for some assets:', err);
      });
    })
  );
  self.skipWaiting();
});

// Activate: clean old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))
      );
    })
  );
  self.clients.claim();
});

// Fetch: serve from cache first, fallback to network
self.addEventListener('fetch', (event) => {
  // Skip non-GET requests and browser extension requests
  if (event.request.method !== 'GET') return;

  // Handle Google Fonts and other external resources separately
  if (event.request.url.startsWith('https://fonts.googleapis.com') ||
      event.request.url.startsWith('https://fonts.gstatic.com')) {
    event.respondWith(
      caches.match(event.request).then((cached) => {
        return cached || fetch(event.request).then((response) => {
          // Cache font responses for offline use
          if (response.ok) {
            const clone = response.clone();
            caches.open(CACHE).then((cache) => cache.put(event.request, clone));
          }
          return response;
        });
      })
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => {
      // Return cached asset immediately, update in background
      const fetchPromise = fetch(event.request).then((response) => {
        if (response.ok && response.type === 'basic') {
          const clone = response.clone();
          caches.open(CACHE).then((cache) => cache.put(event.request, clone));
        }
        return response;
      }).catch(() => cached);
      return cached || fetchPromise;
    })
  );
});
