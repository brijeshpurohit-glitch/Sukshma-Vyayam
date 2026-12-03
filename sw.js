const CACHE = 'sukshma_vyayam-pwa-v1';
const ASSETS = ['./index.html','./manifest.json','./icon-192.png','./icon-512.png','./pwa-init.js'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS))); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('sukshma_vyayam-pwa-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || e.request.mode !== 'navigate' || new URL(e.request.url).origin !== self.location.origin) return;
  e.respondWith(fetch(e.request).catch(async () => (await caches.open(CACHE)).match('./index.html')));
});
