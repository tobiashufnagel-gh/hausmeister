/* Haushalts-Abgleich über Firebase Realtime Database (eigenes Projekt, siehe sync-config.js).
   Datenaufbau:  households/<Code>/hm/d/<Liste>/<Eintrags-ID> = JSON-Text   (Eintrag für Eintrag, damit gleichzeitige Änderungen nichts überschreiben)
                 households/<Code>/hm/b/<ID>                  = Bild als Text (Zählerfotos, Luftbild) – wird nur bei Bedarf geladen
   Zusammenführen: Auf dem Gerät wird der letzte gemeinsame Stand gemerkt („base“). Damit lässt sich unterscheiden,
   was hier (auch ohne Netz) geändert wurde und was auf anderen Geräten – beides bleibt erhalten. */
(function () {
  'use strict';
  const HM = window.HM;
  if (!HM) return;
  const SDK = 'https://www.gstatic.com/firebasejs/11.0.2/';
  const KEY = 'hausmeister.haushalt', KEY_BASE = 'hausmeister.base', KEY_UPL = 'hausmeister.upl';
  const COLLS = HM.colls;
  const lsGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const lsSet = (k, v) => { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { /* voll */ } };
  const encK = k => encodeURIComponent(k).replace(/\./g, '%2E');

  const st = { db: null, api: null, code: lsGet(KEY), status: 'off', error: '', base: {}, unsub: null, pending: 0, joining: false, loading: null, flushing: false };
  try { const b = JSON.parse(lsGet(KEY_BASE)); if (b && b.code === st.code && b.base && typeof b.base === 'object') st.base = b.base; } catch (e) { /* kein gemerkter Stand */ }

  function setStatus(s, err) { st.status = s; st.error = err || ''; HM.status(); }
  // nur merken, wenn der Server diesen Stand sicher hat (nichts mehr unterwegs)
  function persistBase() { if (!st.pending && st.code) lsSet(KEY_BASE, JSON.stringify({ code: st.code, base: st.base })); }

  // Lokalen Stand in einzelne Einträge zerlegen: "<Liste>/<ID>" -> JSON-Text
  function flat(S) {
    const o = {};
    for (const c of COLLS) for (const x of (S[c] || [])) if (x && x.id != null) o[c + '/' + encK(String(x.id))] = JSON.stringify(x);
    return o;
  }
  // Aus den zusammengeführten Einträgen wieder Listen bauen; die bisherige Reihenfolge bleibt, Neues kommt ans Ende.
  function build(S, merged) {
    const next = Object.assign({}, S);
    for (const c of COLLS) {
      const seen = new Set(), arr = [];
      const add = k => { try { arr.push(JSON.parse(merged[k])); } catch (e) { /* defekter Eintrag */ } };
      for (const x of (S[c] || [])) { const k = c + '/' + encK(String(x.id)); if (k in merged && !seen.has(k)) { seen.add(k); add(k); } }
      for (const k in merged) if (k.startsWith(c + '/') && !seen.has(k)) add(k);
      next[c] = arr;
    }
    return next;
  }

  function ensure() {
    return st.loading || (st.loading = (async () => {
      const [{ initializeApp }, auth, db] = await Promise.all([
        import(SDK + 'firebase-app.js'), import(SDK + 'firebase-auth.js'), import(SDK + 'firebase-database.js')]);
      const app = initializeApp(FIREBASE_CONFIG, 'hausmeister');
      await auth.signInAnonymously(auth.getAuth(app));
      st.db = db.getDatabase(app); st.api = db;
    })().catch(e => { st.loading = null; throw e; }));
  }
  const ref = p => st.api.ref(st.db, 'households/' + st.code + '/hm/' + p);

  // Nur Geändertes hochladen
  async function push() {
    if (!st.db || !st.code || st.status !== 'live') return;
    const cur = flat(HM.get()), upd = {};
    for (const k in cur) if (cur[k] !== st.base[k]) upd[k] = cur[k];
    for (const k in st.base) if (!(k in cur)) upd[k] = null;
    if (!Object.keys(upd).length) return;
    const code = st.code;
    st.base = cur; st.pending++;
    try { await st.api.update(ref('d'), upd); }
    catch (e) { if (code === st.code) { st.base = {}; setStatus('error', e.message || String(e)); } }
    finally { st.pending--; if (code === st.code) persistBase(); }
  }

  // Änderungen der anderen Geräte übernehmen und mit dem eigenen Stand zusammenführen
  function onRemote(snap) {
    const v = snap.val() || {}, remote = {};
    for (const c of COLLS) for (const k in (v[c] || {})) if (typeof v[c][k] === 'string') remote[c + '/' + k] = v[c][k];
    const leer = !Object.keys(remote).length;
    if (leer && st.joining) { // Tippfehler im Code: nichts verändern, nichts hochladen
      leave(); HM.toast('Zu diesem Code gibt es keinen Haushalt – bitte den Code prüfen', true); return;
    }
    const neu = st.joining;
    st.joining = false;
    const cur = flat(HM.get()), base = leer ? {} : st.base, merged = {};
    let changed = false;
    // Beim Beitreten: unveränderte Startdaten dieses Geräts nicht zurückbringen, wenn der Haushalt sie schon gelöscht hat
    const start = neu ? flat(HM.seed()) : {};
    const nurStart = k => neu && (/^(tasks|projekte)\//.test(k) && cur[k] === start[k] || /^pflanzen\/s\d+$/.test(k));
    for (const k of new Set(Object.keys(remote).concat(Object.keys(cur)))) {
      const r = remote[k], l = cur[k], b = base[k];
      let take;
      if (l === r) take = l;
      else if (r === undefined && nurStart(k)) take = undefined;
      else if (l === b) take = r;              // nur woanders geändert oder gelöscht
      else if (r === b) take = l;              // nur hier geändert oder neu
      else take = r === undefined ? l : r;     // beides geändert: der Stand des Haushalts gilt
      if (take !== undefined) merged[k] = take;
      if (take !== l) changed = true;
    }
    st.base = remote; persistBase();
    const war = st.status;
    st.status = 'live'; st.error = '';
    if (changed) HM.set(build(HM.get(), merged));
    if (war !== 'live') HM.status();
    if (neu) HM.toast('Mit dem Haushalt verbunden ✓');
    push(); flushBlobs();
  }

  function connect() {
    if (st.unsub) st.unsub();
    st.unsub = st.api.onValue(ref('d'), onRemote, e => setStatus('error', e.message || String(e)));
    // Messwert der eigenen Wetterstation: households/<Code>/hm/w = { t: °C, ts: Unix-Sekunden } (schreibt Home Assistant)
    if (st.unsubW) st.unsubW();
    st.unsubW = st.api.onValue(ref('w'), s => HM.station(s.val()), () => {});
  }
  async function start() {
    setStatus('connecting');
    try { await ensure(); if (st.code) connect(); }
    catch (e) { setStatus('error', e.message || String(e)); }
  }
  function leave() {
    if (st.unsub) st.unsub();
    if (st.unsubW) st.unsubW();
    st.unsubW = null; HM.station(null);
    st.unsub = null; st.code = null; st.base = {}; st.joining = false;
    lsSet(KEY, null); lsSet(KEY_BASE, null); lsSet(KEY_UPL, null);
    setStatus('ready');
  }
  function newCode() {
    const a = new Uint8Array(15); crypto.getRandomValues(a);
    return Array.from(a, b => 'abcdefghijkmnpqrstuvwxyz23456789'[b % 32]).join('');
  }

  // ----- Bilder -----
  const upl = () => { try { const a = JSON.parse(lsGet(KEY_UPL)); return Array.isArray(a) ? a : []; } catch (e) { return []; } };
  const dropUpl = id => lsSet(KEY_UPL, JSON.stringify(upl().filter(x => x !== id)));
  async function flushBlobs() {
    if (st.status !== 'live' || st.flushing) return;
    st.flushing = true;
    try {
      for (let id; (id = upl()[0]) && st.code;) { // jedes Mal neu nachsehen: währenddessen kann etwas dazukommen
        const data = await HM.blobData(id), ziel = ref('b/' + encK(id));
        if (data) await st.api.set(ziel, data);
        if (data && !upl().includes(id)) await st.api.set(ziel, null); // währenddessen gelöscht
        dropUpl(id);
      }
    } catch (e) { /* beim nächsten Verbinden erneut */ }
    st.flushing = false;
  }

  window.HMSync = {
    get status() { return st.status; }, get error() { return st.error; }, get code() { return st.code; },
    onLocalSave: push,
    create() { st.code = newCode(); lsSet(KEY, st.code); st.base = {}; lsSet(KEY_BASE, null); st.joining = false; start(); },
    join(code) { st.code = code; lsSet(KEY, code); st.base = {}; lsSet(KEY_BASE, null); st.joining = true; start(); },
    leave,
    link: () => location.origin + location.pathname + '#haushalt=' + st.code,
    async fetchBlob(id) {
      if (!st.db || !st.code) return null;
      try { const v = (await st.api.get(ref('b/' + encK(id)))).val(); return typeof v === 'string' ? v : null; } catch (e) { return null; }
    },
    queueBlob(id) { const a = upl(); if (!a.includes(id)) { a.push(id); lsSet(KEY_UPL, JSON.stringify(a)); } flushBlobs(); },
    delBlob(id) { dropUpl(id); if (st.status === 'live') st.api.set(ref('b/' + encK(id)), null).catch(() => {}); }
  };

  if (typeof FIREBASE_CONFIG === 'undefined' || !FIREBASE_CONFIG) setStatus('unconfigured');
  else if (st.code) start();
  else setStatus('ready');
  // Nach einem Start ohne Netz: erneut versuchen, sobald wieder Verbindung besteht
  window.addEventListener('online', () => { if (st.code && st.status === 'error') start(); });
})();
