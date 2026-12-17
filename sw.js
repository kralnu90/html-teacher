/* Service worker — keeps a copy of the app on the phone so it works offline.

   How it works:
   - "install": download every file in FILES into a cache.
   - "activate": delete caches from older versions.
   - "fetch": answer requests from the cache first; if a file isn't
     cached, get it from the network.

   When releasing a new version, change CACHE_NAME (it includes the
   version number) so phones throw away the old copy and fetch the new one. */

const CACHE_NAME = 'html-teacher-v0.1.2';

const FILES = [
  './',
  'index.html',
  'css/style.css',
  'js/lessons.js',
  'js/app.js',
  'manifest.json',
  'img/icon-192.png',
  'img/icon-512.png',
  'img/icon-maskable-192.png',
  'img/icon-maskable-512.png',
  'img/star.svg',
  'audio/ding.wav',
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))))
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);

  // Only handle this app's own files. Leave everything else alone.
  if (request.method !== 'GET' || url.origin !== location.origin) return;

  // version.json must always come fresh from the server, or the
  // "new version available" check could never spot an update.
  if (url.pathname.endsWith('version.json')) return;

  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then(cached => cached || fetch(request))
  );
});
