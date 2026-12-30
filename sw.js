const CACHE_NAME = 'vsr1-offline-v65';
const CORE_ASSETS = [
  './',
  './index.html',
  './jogo_vacinas_sus_vsr1.html',
  './jogo_marcos_sbp_vsr1.html',
  './jogo_raiox_vsr1.html',
  './jogo_ausculta_vsr1.html',
  './jogo_ecg_vsr1.html',
  './atlas_anatomia_vsr1.html',
  './manifest.json?v=3',
  './icon-192.png?v=2',
  './icon-512.png?v=2',
  './app-icon-192.png?v=3',
  './app-icon-512.png?v=3',
  './apple-touch-icon.png?v=3',
  './Gemini_Generated_Image_e63c9b56.png',
  './lendario-misterio.jpg',
  './vsr1_como_instalar_9x16.html',
  './benef_cios_da_faculdade_motion_9_16.html',
  './qbank-index.js',
  './qbank-exp.js',
  './sabe-data.js'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache =>
      Promise.allSettled(
        CORE_ASSETS.map(url =>
          fetch(url, { cache: 'no-cache' })
            .then(res => (res && res.ok ? cache.put(url, res) : null))
            .catch(() => null)
        )
      )
    )
  );
});

self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  const host = url.hostname;

  // Never intercept Firebase Auth/Firestore, Analytics, or Worker API calls
  if (
    host.includes('googleapis.com') ||
    host.includes('firebase') ||
    (host.includes('gstatic.com') && !host.includes('fonts.gstatic.com')) ||
    host.includes('googletagmanager.com') ||
    host.includes('google-analytics.com') ||
    host.includes('workers.dev') ||
    host.includes('spotify.com')
  ) {
    return;
  }

  // HTML navigation: Network-First, caching each HTML page under its own URL
  if (req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html')) {
    event.respondWith(
      fetch(req, { cache: 'no-cache' })
        .then(res => {
          if (res && res.ok) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then(c => c.put(req, clone)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match(req).then(r => r || caches.match('./index.html') || caches.match('./')))
    );
    return;
  }

  // Same-origin assets (including qbank/*.js & resumos-data.js) & Google Fonts: Cache-First with background refresh
  if (url.origin === self.location.origin || host.includes('fonts.googleapis.com') || host.includes('fonts.gstatic.com')) {
    event.respondWith(
      caches.match(req).then(cached => {
        const net = fetch(req)
          .then(res => {
            if (res && res.ok) {
              const clone = res.clone();
              caches.open(CACHE_NAME).then(c => c.put(req, clone)).catch(() => {});
            }
            return res;
          })
          .catch(() => cached);
        return cached || net;
      })
    );
  }
});
