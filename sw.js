// Network first, so updates show up; the cached copy is used when offline, and for page loads when the network is slow or failing.
const CACHE = 'glass-cup-1';
const FILES = ['./', 'manifest.json', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); });
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('glass-cup-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const net = fetch(e.request);
  // Registered now, not once the response is in, so a late response still updates the cache after the page has been served.
  e.waitUntil(net.then(r => { if (r.ok) { const copy = r.clone(); return caches.open(CACHE).then(c => c.put(e.request, copy)); } }).catch(() => {}));
  const cached = () => caches.match(e.request).then(r => r || caches.match(e.request, { ignoreSearch: true })).catch(() => {});
  const offline = () => cached().then(r => r || caches.match('./'));
  if (e.request.mode !== 'navigate') { e.respondWith(net.catch(offline)); return; }
  const slow = new Promise(done => setTimeout(done, 2500)).then(cached);
  e.respondWith(Promise.race([net, slow]).then(r => r || net)   // slow gives nothing when there is no copy: keep waiting
    .then(r => r.ok || r.type === 'opaqueredirect' ? r : cached().then(c => c || r))   // let redirects through, in case the site moves
    .catch(offline));
});
