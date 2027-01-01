// Offline-Cache: Netz zuerst, beim Start aber höchstens WAIT ms warten – danach (oder bei Ausfall) aus dem Cache.
const CACHE = 'hausmeister-20270101-2111';
const FILES = ['./', 'index.html', 'css/app.css', 'js/seed.js', 'js/pflege.js', 'js/pflanzenbilder.js', 'js/ziffern.js', 'js/app.js', 'js/sync-config.js', 'js/sync.js','icon.svg','img/icon-192.png', 'img/icon-512.png', 'img/icon-180.png', 'manifest.webmanifest'];
const WAIT = 2500;
const BILDER = 'hausmeister-pflanzenbilder'; // bleibt über Updates hinweg erhalten, damit die Bilder nicht jedes Mal neu laden

// Umgeleitete Antworten dürfen nicht für Seitenaufrufe aus dem Cache kommen – deshalb ohne Umleitungs-Vermerk ablegen.
async function clean(r) {
  if (!r.redirected) return r;
  return new Response(await r.blob(), { status: r.status, statusText: r.statusText, headers: r.headers });
}
async function store(req, r) {
  if (!r || !r.ok || !['basic', 'default'].includes(r.type)) return; // keine Fehlerseiten, nichts Fremdes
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
  // Nur eigene alte Versionen löschen: Unter derselben Adresse liegt auch der Speicher anderer Apps.
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('hausmeister-') && k !== CACHE && k !== BILDER).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
let offlineBis = 0;
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  const start = req.mode === 'navigate';
  if (/\/img\/pflanzen-\w+\.json$/.test(new URL(req.url).pathname)) {
    e.respondWith((async () => {
      const c = await caches.open(BILDER), da = await c.match(req.url);
      if (da) return da;
      const r = await fetch(req.url); if (r.ok) e.waitUntil(c.put(req.url, r.clone()).catch(() => {}));
      return r;
    })());
    return;
  }
  const cached = async () => { const c = await caches.open(CACHE); return await c.match(req, { ignoreSearch: start }) || (start ? await c.match('index.html') : undefined); };
  const load = async () => { // beim Server nachfragen, sonst gilt bis zu 10 Minuten der alte Stand
    const r = await clean(await fetch(req.url, { cache: 'no-cache' }));
    if (r.ok) e.waitUntil(store(req, r.clone()).catch(() => {}));
    return r;
  };
  e.respondWith((async () => {
    // Langsames Netz: nach WAIT ms startet die gespeicherte Version, und zwar komplett, damit nie alte und neue Dateien gemischt werden
    if (start) offlineBis = 0;
    else if (Date.now() < offlineBis) { const r = await cached(); if (r) return r; }
    const net = load(); net.catch(() => {});
    try {
      const r = await (start ? Promise.race([net, new Promise((_, no) => setTimeout(() => no(new Error('zu langsam')), WAIT))]) : net);
      if (r.ok || !start) return r;
      throw new Error('Server ' + r.status);
    } catch (err) {
      if (start) offlineBis = Date.now() + 20000;
      return await cached() || net;
    }
  })());
});
