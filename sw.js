// SpeakQuest Network-First PWA Service Worker v90
const CACHE_NAME = 'speakquest-pwa-v90';
const ASSETS = [
  './',
  './index.html',
  './privacy.html',
  './styles/speakquest.css',
  './scripts/sq-core.js',
  './scripts/sq-curriculum-data.js',
  './scripts/sq-i18n.js',
  './scripts/sq-pro-tutor.js',
  './scripts/sq-character-video.js',
  './scripts/sq-engines.js',
  './scripts/sq-ai-coach.js',
  './scripts/sq-progress.js',
  './scripts/sq-auth.js',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './screenshot-1.png',
  './screenshot-2.png',
  './assets/speakquest/conv_airport_clean.png',
  './assets/speakquest/course_cafe_clean.png',
  './assets/speakquest/hero_banner_exact.png',
  './assets/speakquest/hero_banner_master.png',
  './assets/speakquest/lesson_video_clean.png',
  './assets/speakquest/s_bubble_logo.png',
  './assets/speakquest/speakquest_logo.png',
  './assets/speakquest/splash_skyline_clean.png',
  './assets/speakquest/topic_work_clean.png',
  './assets/speakquest/track_basics_clean.png',
  './assets/speakquest/track_conv_clean.png',
  './assets/speakquest/track_grammar_clean.png',
  './assets/speakquest/track_vocab_clean.png',
  './assets/speakquest/trophy_challenge_clean.png',
  './assets/speakquest/welcome_hero_clean.png',
  './assets/speakquest/welcome_screen2_clean.png'
];

self.addEventListener('install', (evt) => {
  self.skipWaiting();
  evt.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
});

self.addEventListener('activate', (evt) => {
  evt.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((k) => {
          if (k !== CACHE_NAME) {
            console.log('[SW] Deleting old cache:', k);
            return caches.delete(k);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (evt) => {
  if (evt.request.method !== 'GET') return;

  // For HTML navigation: Network-First bypassing HTTP cache (always fresh, offline fallback)
  if (evt.request.mode === 'navigate' || evt.request.destination === 'document') {
    evt.respondWith(
      fetch(evt.request, { cache: 'no-cache' }).then((res) => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(evt.request, clone));
        }
        return res;
      }).catch(() => caches.match(evt.request) || caches.match('./index.html'))
    );
    return;
  }

  // For assets: Network-First with cache fallback
  evt.respondWith(
    fetch(evt.request).then((res) => {
      if (res && res.status === 200) {
        const clone = res.clone();
        caches.open(CACHE_NAME).then((c) => c.put(evt.request, clone));
      }
      return res;
    }).catch(() => caches.match(evt.request))
  );
});
