// Offline-Cache: Netz zuerst, aber höchstens WAIT ms warten – danach (oder bei Ausfall) aus dem Cache.
const CACHE = 'hausmeister-20270101-1607';
const FILES = ['./', 'index.html', 'css/app.css', 'js/pflanzen.js', 'js/seed.js', 'js/app.js', 'js/sync-config.js', 'js/sync.js','icon.svg','img/icon-192.png', 'img/icon-512.png', 'img/icon-180.png', 'manifest.webmanifest'];
const WAIT = 2500;

// Umgeleitete Antworten dürfen nicht für Seitenaufrufe aus dem Cache kommen – deshalb ohne Umleitungs-Vermerk ablegen.
async function clean(r) {
  if (!r.redirected) return r;
  return new Response(await r.blob(), { status: r.status, statusText: r.statusText, headers: r.headers });
}
async function store(req, r) {
  if (!r || !r.ok || r.type !== 'basic') return; // keine Fehlerseiten, nichts Fremdes
  const c = await caches.open(CACHE);
  await c.put(req, await clean(r));
}

self.addEventListener('install', e => {
  e.waitUntil(Promise.all(FILES.map(f => fetch(f, { cache: 'no-cache' }).then(r => {
    if (!r.ok) throw new Error('Datei fehlt: ' + f);
    return store(f, r);
  }))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  const net = fetch(req).then(r => {
    e.waitUntil(store(req, r.clone()).catch(() => {}));
    return r;
  });
  e.respondWith((async () => {
    const cached = await caches.match(req) || (req.mode === 'navigate' ? await caches.match('index.html') : undefined);
    if (!cached) return net;
    const timeout = new Promise(res => setTimeout(() => res(cached), WAIT));
    return Promise.race([net.catch(() => cached), timeout]);
  })());
});
