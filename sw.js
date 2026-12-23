// Network first, and the browser's own cache is always checked, so a page never mixes old and new files. The saved copy is used only when offline.
const CACHE = 'ee-2';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n !== CACHE).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const { request } = e;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
  e.respondWith(fetch(request, { cache: 'no-cache' }).then((res) => {
    if (res.ok) { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then((c) => c.put(request, copy))); }
    return res;
  }).catch(async () => {
    const saved = await caches.match(request); if (saved) return saved;
    // Offline, a page not opened before can still be shown by its country's home page.
    const [, c, id] = request.mode === 'navigate' ? new URL(request.url).pathname.match(/\/(in|us|uk|ca|au)\/([\w/-]+)\/$/) || [] : [];
    const home = c && new URL(c + '/', registration.scope).href;
    return home && (await caches.match(home)) ? Response.redirect(`${home}#${id}`) : Response.error();
  }));
});
