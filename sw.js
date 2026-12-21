// SpeakQuest Network-First PWA Service Worker v73
const CACHE_NAME = 'speakquest-pwa-v73';
const ASSETS = [
  './',
  './index.html',
  './privacy.html',
  './styles/speakquest.css',
  './scripts/sq-core.js',
  './scripts/sq-curriculum-data.js',
  './scripts/sq-engines.js',
  './scripts/sq-ai-coach.js',
  './scripts/sq-progress.js',
  './scripts/sq-auth.js',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './icon-192.svg',
  './icon-512.svg',
  './screenshot-1.png',
  './screenshot-2.png',
  './assets/speakquest/hero_banner_master.png',
  './assets/speakquest/welcome_screen2_clean.png',
  './assets/speakquest/s_bubble_logo.png',
  './assets/speakquest/avatar_navdeep_clean.png',
  './assets/speakquest/hero_banner_exact.png',
  './assets/speakquest/goal_streak_exact.png',
  './assets/speakquest/card1_daily_lessons.png',
  './assets/speakquest/card2_listen_learn.png',
  './assets/speakquest/card3_practice_speaking.png',
  './assets/speakquest/card4_build_vocab.png',
  './assets/speakquest/card5_grammar_easy.png',
  './assets/speakquest/card6_real_conversations.png',
  './assets/speakquest/fluency_challenge_exact.png',
  './assets/speakquest/header_brand_exact.png',
  './assets/speakquest/speakquest_logo.png',
  './assets/speakquest/header_bell_exact.png',
  './assets/speakquest/header_avatar_exact.png',
  './assets/speakquest/welcome_hero_clean.png',
  './assets/speakquest/track_basics_clean.png',
  './assets/speakquest/track_conv_clean.png',
  './assets/speakquest/track_grammar_clean.png',
  './assets/speakquest/track_vocab_clean.png',
  './assets/speakquest/course_cafe_clean.png',
  './assets/speakquest/lesson_video_clean.png',
  './assets/speakquest/conv_airport_clean.png',
  './assets/speakquest/trophy_challenge_clean.png',
  './assets/speakquest/topic_work_clean.png',
  './assets/speakquest/avatar_navdeep_clean.png',
  './assets/speakquest/kids_zippy_hero_owl.png',
  './assets/speakquest/kids_mystery_egg.png',
  './assets/speakquest/kids_avatar_explorer.png',
  './assets/speakquest/kids_closet_spotlight.png',
  './assets/speakquest/kids_bear_balloon.png',
  './assets/speakquest/kids_puppy_playful.png',
  './assets/speakquest/kids_ico_quests.png',
  './assets/speakquest/kids_ico_story.png',
  './assets/speakquest/kids_ico_speak.png',
  './assets/speakquest/kids_ico_words.png',
  './assets/speakquest/kids_ico_bubbles.png',
  './assets/speakquest/kids_ico_chats.png',
  './assets/speakquest/kids_stk_owl.png',
  './assets/speakquest/kids_stk_frog.png',
  './assets/speakquest/kids_stk_dino.png',
  './assets/speakquest/kids_stk_cat.png',
  './assets/speakquest/kids_stk_dog.png',
  './assets/speakquest/kids_stk_uni.png',
  './assets/speakquest/kids_stk_bunny.png',
  './assets/speakquest/kids_stk_panda.png',
  './assets/speakquest/kids_stk_bear.png',
  './assets/speakquest/kids_stk_koala.png',
  './assets/speakquest/kids_stk_parrot.png',
  './assets/speakquest/kids_stk_penguin.png',
  './assets/speakquest/kids_hatch_dino.png',
  './assets/speakquest/kids_playroom_dino.png'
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
