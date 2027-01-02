// Lets the scorekeeper open with no signal.
// Online, it always fetches the newest version first and keeps a copy.
const CACHE = 'flip7-scorekeeper';
const FILES = ['./', 'manifest.webmanifest', 'icon.svg', 'icon-180.png', 'icon-192.png', 'winner.mp3',
  'fonts/bagel-fat-one-latin.woff2', 'fonts/bagel-fat-one-latin-ext.woff2',
  'fonts/gabarito-latin.woff2', 'fonts/gabarito-latin-ext.woff2'];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE)
    .then(cache => cache.addAll(FILES.map(file => new Request(file, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const saved = await cache.match(request, { ignoreSearch: true });
    const fresh = fetch(request).then(async response => {
      if (response.ok) await cache.put(request.url.split(/[?#]/)[0], response.clone());
      return response;
    });
    event.waitUntil(fresh.catch(() => {}));
    if (!saved) return fresh;
    // On a bad connection, stop waiting after 3 seconds and use the saved copy.
    const giveUp = new Promise(resolve => setTimeout(resolve, 3000, saved));
    return Promise.race([fresh.catch(() => saved), giveUp]);
  })());
});
