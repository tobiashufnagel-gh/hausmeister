/* Hausmeister – Haus & Garten. Alle Daten liegen lokal im Browser (localStorage). */
(function () {
  'use strict';

  // ---------- Helfer ----------
  const MON = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'];
  const MONL = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
  const DAY = 86400000;
  const $ = s => document.querySelector(s);
  const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const uid = () => 'u' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const sod = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const today = () => sod(new Date());
  const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const days = (a, b) => Math.round((sod(b) - sod(a)) / DAY);
  const fmtDate = d => (typeof d === 'string' ? parse(d) : d).toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' });
  const fmtShort = d => (typeof d === 'string' ? parse(d) : d).toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit' });
  const num = (v, max) => Number(v).toLocaleString('de-DE', { maximumFractionDigits: max == null ? 2 : max });
  const eur = v => Number(v || 0).toLocaleString('de-DE', { style: 'currency', currency: 'EUR' });
  const toNum = v => { const n = parseFloat(String(v == null ? '' : v).replace(/\s/g, '').replace(',', '.')); return isNaN(n) ? null : n; };

  const I = {
    heute: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    haus: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
    zaehler: '<path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>',
    garten: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
    projekte: '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
    mehr: '<circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>',
    kalender: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    check: '<path d="M20 6 9 17l-5-5"/>', plus: '<path d="M12 5v14M5 12h14"/>', x: '<path d="M18 6 6 18M6 6l12 12"/>',
    chev: '<path d="m9 18 6-6-6-6"/>', tipp: '<path d="M9 18h6"/><path d="M10 21.5h4"/><path d="M12 2.5a6.5 6.5 0 0 0-4 11.6c.7.6 1 1.3 1 2.1h6c0-.8.3-1.5 1-2.1a6.5 6.5 0 0 0-4-11.6Z"/>', dreh: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>', edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    schnitt: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.12 15.88M14.47 14.48 20 20M8.12 8.12 12 12"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    datei: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
    bild: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>',
    foto: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>'
  };
  const icon = n => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + I[n] + '</svg>';

  // ---------- Speicher ----------
  const VERSION = '20270101-2132'; // setzt upload-vorbereiten.ps1
  const KEY = 'hausmeister.v1', KEY_IMG = 'hausmeister.plan', KEY_IMGT = 'hausmeister.planT';
  // Diese Listen werden im Haushalt abgeglichen (Eintrag für Eintrag). Der Name in den Einstellungen bleibt pro Gerät.
  const COLLS = ['tasks', 'log', 'zaehler', 'ablesungen', 'pflanzen', 'projekte', 'reparaturen', 'muell', 'abfallinfo', 'geraete', 'notfall', 'meta'];
  const lsGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const lsSet = (k, v) => { try { if (v == null || v === '') localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { /* voll */ } };
  const isDate = s => typeof s === 'string' && /^\d{4}-\d\d-\d\d$/.test(s);
  const isNum = v => typeof v === 'number' && isFinite(v);
  // Bringt geladene oder eingespielte Daten in die erwartete Form, damit fehlende Felder die App nicht lahmlegen.
  function norm(d) {
    const objs = a => Array.isArray(a) ? a.filter(x => x && typeof x === 'object') : [];
    const months = a => Array.isArray(a) ? a.map(Number).filter(m => m >= 1 && m <= 12) : [];
    COLLS.forEach(k => { d[k] = objs(d[k]); });
    d.reparaturen = d.reparaturen.filter(r => r.id != null);
    d.reparaturen.forEach(r => {
      r.titel = String(r.titel || 'Reparatur');
      if (!['hoch', 'normal', 'niedrig'].includes(r.prio)) r.prio = 'normal';
      if (!isDate(r.erstellt)) r.erstellt = iso(new Date());
    });
    d.muell.forEach(k => { k.name = String(k.name || 'Abfuhrkalender'); k.termine = objs(k.termine).filter(e => isDate(e.d)).map(e => ({ d: e.d, t: String(e.t || 'Abfuhr') })); });
    d.abfallinfo.forEach(h => { h.titel = String(h.titel || 'Info'); });
    d.geraete.forEach(g => { g.name = String(g.name || 'Gerät'); if (g.dateien) g.dateien = objs(g.dateien).filter(x => x.id).map(x => ({ id: String(x.id), name: String(x.name || 'Datei'), typ: x.typ === 'pdf' ? 'pdf' : 'bild', b: Number(x.b) || 0 })); });
    d.notfall.forEach(n => { n.titel = String(n.titel || 'Eintrag'); n.art = n.art === 'kontakt' ? 'kontakt' : 'ort'; });
    // Einmalige Umstellung: aus „Wasser“ wird der Hauptwasserzähler, dazu kommt der Gartenwasserzähler.
    if (!d.meta.some(m => m.id === 'zaehler2')) {
      d.zaehler.forEach(z => { if (z.name === 'Wasser') z.name = 'Hauptwasserzähler'; });
      if (!d.zaehler.some(z => z.id === 'zgarten' || /garten/i.test(z.name || ''))) d.zaehler.push({ id: 'zgarten', name: 'Gartenwasserzähler', einheit: 'm³', nummer: '' });
      d.meta.push({ id: 'zaehler2' });
    }
    if (!d.settings || typeof d.settings !== 'object') d.settings = {};
    if (typeof d.settings.name !== 'string') d.settings.name = '';
    d.tasks = d.tasks.filter(t => t.id != null);
    d.tasks.forEach(t => {
      t.titel = String(t.titel || 'Ohne Titel'); t.kat = String(t.kat || 'Allgemein');
      t.bereich = t.bereich === 'garten' ? 'garten' : 'haus';
      if (t.monate) t.monate = months(t.monate);
      if (Number(t.tage) > 0) t.tage = Number(t.tage); else delete t.tage;
    });
    d.log = d.log.filter(l => isDate(l.datum));
    d.ablesungen = d.ablesungen.filter(a => isDate(a.datum) && isNum(a.stand));
    d.zaehler.forEach(z => { z.name = String(z.name || 'Zähler'); z.einheit = String(z.einheit || ''); });
    d.pflanzen.forEach(p => {
      p.name = String(p.name || 'Pflanze');
      p.bluete = months(p.bluete);
      p.pflege = objs(p.pflege);
      p.pflege.forEach(c => { c.monate = months(c.monate); c.titel = String(c.titel || ''); });
      if (p.pos && !(isNum(p.pos.x) && isNum(p.pos.y))) delete p.pos;
      if (p.pos2) p.pos2 = (Array.isArray(p.pos2) ? p.pos2 : []).slice(0, 500).map(ortOk); // Punkt 2, 3 … auf dem Plan, null = noch nicht gesetzt
      if (p.fotos) p.fotos = objs(p.fotos).filter(x => x.id).map(x => ({ id: String(x.id), d: isDate(x.d) ? x.d : '' }));
    });
    d.projekte.forEach(p => {
      p.titel = String(p.titel || 'Projekt');
      p.material = objs(p.material); p.links = objs(p.links);
      p.links.forEach(l => { l.url = String(l.url || ''); });
    });
    return d;
  }
  // Das eigene Luftbild liegt getrennt, damit es nicht bei jedem Speichern mitgeschrieben wird.
  let planImg = null;
  let S = load();
  function load() {
    let d = null;
    try { const r = JSON.parse(localStorage.getItem(KEY)); if (r && r.v) d = norm(r); } catch (e) { /* defekt -> neu */ }
    if (!d) d = norm(window.SEED());
    try { planImg = localStorage.getItem(KEY_IMG); } catch (e) { /* kein Speicher */ }
    if (d.plan) { // früherer Stand: Bild lag in den Hauptdaten
      const old = d.plan.img; delete d.plan;
      if (old && !planImg) { planImg = old; try { localStorage.setItem(KEY, JSON.stringify(d)); localStorage.setItem(KEY_IMG, old); } catch (e) { /* bleibt bis zum Neustart im Speicher */ } }
    }
    return d;
  }
  function saveLocal() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); return true; }
    catch (e) { toast('Nicht gespeichert – der Speicher des Geräts ist voll. Bitte unter „Mehr“ eine Sicherung herunterladen.', true); return false; }
  }
  function save() { const ok = saveLocal(); if (window.HMSync) window.HMSync.onLocalSave(); return ok; }
  function setPlanImg(v) {
    planImg = v || null;
    try { if (planImg) localStorage.setItem(KEY_IMG, planImg); else localStorage.removeItem(KEY_IMG); return true; } catch (e) { return false; }
  }
  // Vom Nutzer gesetztes/entferntes Luftbild: zusätzlich im Haushalt vermerken, damit die anderen Geräte es nachladen.
  function userPlanImg(v) {
    if (!setPlanImg(v)) return false;
    S.meta = S.meta.filter(x => x.id !== 'plan');
    if (v) { const t = Date.now(); S.meta.push({ id: 'plan', t }); lsSet(KEY_IMGT, String(t)); if (window.HMSync) window.HMSync.queueBlob('plan'); }
    else { lsSet(KEY_IMGT, ''); if (window.HMSync) window.HMSync.delBlob('plan'); }
    save();
    return true;
  }
  const planMeta = () => S.meta.find(x => x.id === 'plan');
  // Nach einem Abgleich: hat ein anderes Gerät das Luftbild geändert, hier nachladen.
  function syncPlanImg() {
    const m = planMeta(), t = m ? String(m.t) : '', have = lsGet(KEY_IMGT) || '';
    if (t === have) return;
    if (!m) { setPlanImg(null); lsSet(KEY_IMGT, ''); return; }
    if (window.HMSync) window.HMSync.fetchBlob('plan').then(v => {
      if (!v) return;
      if (setPlanImg(v)) { lsSet(KEY_IMGT, t); if (route().name === 'garten') render(true); }
    });
  }
  // Fotos (Zählerbilder) liegen in der Browser-Datenbank, nicht im kleinen Hauptspeicher.
  const blobs = (() => {
    let dbp = null;
    const mem = new Map();
    const db = () => dbp || (dbp = new Promise((res, rej) => {
      const r = indexedDB.open('hausmeister', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('b');
      r.onsuccess = () => res(r.result);
      r.onerror = () => { dbp = null; rej(r.error); };
    }));
    const tx = async (mode, fn) => { const d = await db(); return new Promise((res, rej) => { const t = d.transaction('b', mode), q = fn(t.objectStore('b')); t.oncomplete = () => res(q.result); t.onerror = t.onabort = () => rej(t.error); }); };
    const local = async id => { if (mem.has(id)) return mem.get(id); let v = null; try { v = await tx('readonly', s => s.get(id)) || null; } catch (e) { /* keine Datenbank */ } if (v) mem.set(id, v); return v; };
    return {
      local,
      async get(id) {
        let v = await local(id);
        if (!v && window.HMSync) { v = await window.HMSync.fetchBlob(id); if (v) { mem.set(id, v); try { await tx('readwrite', s => s.put(v, id)); } catch (e) { /* nur im Speicher */ } } }
        return v;
      },
      async put(id, v) { await tx('readwrite', s => s.put(v, id)); mem.set(id, v); },
      async del(id) { mem.delete(id); try { await tx('readwrite', s => s.delete(id)); } catch (e) { /* egal */ } }
    };
  })();
  // Bild verkleinern; Riesenfotos werden vor dem Entpacken abgelehnt.
  function scaleImage(file, max, q) {
    return new Promise((res, rej) => {
      const url = URL.createObjectURL(file), im = new Image();
      im.onload = () => {
        if (!im.width || !im.height || im.width * im.height > 40e6) { URL.revokeObjectURL(url); rej(new Error('gross')); return; }
        const k = Math.min(1, max / Math.max(im.width, im.height)), c = document.createElement('canvas');
        c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
        c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        const data = c.toDataURL('image/jpeg', q);
        c.width = c.height = 0;
        res(data);
      };
      im.onerror = () => { URL.revokeObjectURL(url); rej(new Error('lesen')); };
      im.src = url;
    });
  }
  const imgError = e => e && e.message === 'gross' ? 'Das Bild ist zu groß (über 40 Megapixel). Bitte ein kleineres Foto wählen.' : 'Das Bild konnte nicht gelesen werden';
  const ui = { gartenTab: 'aufgaben', monat: new Date().getMonth() + 1, pflFilter: 'gepflanzt', hausKat: 'Alle', hausTab: 'wartung', ctx: null };

  // ---------- Aufgaben-Logik ----------
  const CARE = { schnitt: 'Schnitt', duengen: 'Düngen', ernte: 'Ernte', schutz: 'Schutz', sonst: 'Pflege' };
  const plantName = p => p.name + (p.sorte ? ' „' + p.sorte + '“' : '');

  function allTasks() {
    const out = S.tasks.slice();
    S.pflanzen.forEach(p => {
      if (p.status !== 'gepflanzt') return;
      (p.pflege || []).forEach(c => out.push({
        id: 'p:' + p.id + ':' + c.id, bereich: 'garten', kat: CARE[c.typ] || 'Pflege', typ: c.typ,
        titel: plantName(p) + ': ' + c.titel, monate: c.monate, anleitung: c.anleitung, material: '', pflanzeId: p.id
      }));
    });
    return out;
  }
  const findTask = id => allTasks().find(t => t.id === id);
  function lastDone(id) {
    let m = null;
    for (const l of S.log) if (l.taskId === id && (!m || l.datum > m)) m = l.datum;
    return m ? parse(m) : null;
  }
  function nextSeasonStart(monate, from) {
    for (let i = 1; i <= 12; i++) {
      const d = new Date(from.getFullYear(), from.getMonth() + i, 1);
      const m = d.getMonth() + 1, prev = m === 1 ? 12 : m - 1;
      if (monate.includes(m) && (!monate.includes(prev) || monate.length === 12)) return d;
    }
    return new Date(from.getFullYear() + 1, from.getMonth(), 1);
  }
  function seasonEnd(monate, from) {
    let d = new Date(from.getFullYear(), from.getMonth(), 1);
    for (let i = 0; i < 12; i++) {
      const nx = new Date(d.getFullYear(), d.getMonth() + 1, 1);
      if (!monate.includes(nx.getMonth() + 1)) return addDays(nx, -1);
      d = nx;
    }
    return d;
  }
  const byDue = due => {
    const diff = days(today(), due);
    return { state: diff < 0 ? 'ueber' : diff === 0 ? 'faellig' : diff <= 14 ? 'bald' : 'ok', due, diff };
  };
  function status(t) {
    const now = today(), last = lastDone(t.id), m = now.getMonth() + 1;
    if (t.monate && t.monate.length) {
      const inSeason = t.monate.includes(m);
      const ns = nextSeasonStart(t.monate, now);
      const rest = () => ({ state: days(now, ns) <= 14 ? 'bald' : 'ruht', due: ns, diff: days(now, ns), last });
      if (t.tage) { // wiederkehrend innerhalb der Saison
        if (!inSeason) return rest();
        const r = byDue(last && days(last, now) < 200 ? addDays(last, t.tage) : now);
        r.last = last; return r;
      }
      const thr = Math.min(300, t.monate.length * 31 + 5);
      const done = last && days(last, now) <= thr;
      if (inSeason && !done) return { state: 'faellig', due: now, diff: 0, bis: seasonEnd(t.monate, now), last };
      if (inSeason && done) return { state: 'ok', due: ns, diff: days(now, ns), last, erledigt: true };
      return rest();
    }
    if (!last) return { state: 'neu', due: now, diff: 0, last: null };
    const r = byDue(addDays(last, t.tage || 365)); r.last = last; return r;
  }
  const ORDER = { ueber: 0, faellig: 1, bald: 2, neu: 3, ok: 4, ruht: 5 };
  const sorted = list => list.map(t => ({ t, st: status(t) })).sort((a, b) => ORDER[a.st.state] - ORDER[b.st.state] || a.st.due - b.st.due || a.t.titel.localeCompare(b.t.titel, 'de'));

  function monthsText(monate) {
    const s = monate.slice().sort((a, b) => a - b);
    if (s.length === 12) return 'ganzjährig';
    if (s.length === 1) return MON[s[0] - 1];
    // zusammenhängend (auch über den Jahreswechsel)?
    const start = s.find(m => !s.includes(m === 1 ? 12 : m - 1));
    let contiguous = s.filter(m => !s.includes(m === 1 ? 12 : m - 1)).length === 1;
    if (contiguous) { const end = ((start - 1 + s.length - 1) % 12) + 1; return MON[start - 1] + '–' + MON[end - 1]; }
    return s.map(m => MON[m - 1]).join(', ');
  }
  function intervalText(n) {
    if (n === 1) return 'täglich';
    if (n === 7) return 'wöchentlich';
    if (n === 365) return 'jährlich';
    if (n % 365 === 0) return 'alle ' + n / 365 + ' Jahre';
    if (n % 30 === 0) return n === 30 ? 'monatlich' : 'alle ' + n / 30 + ' Monate';
    if (n % 7 === 0) return 'alle ' + n / 7 + ' Wochen';
    return 'alle ' + n + ' Tage';
  }
  function rhythm(t) {
    const a = [];
    if (t.tage) a.push(intervalText(t.tage));
    if (t.monate && t.monate.length) a.push(monthsText(t.monate));
    return a.join(' · ');
  }
  function stLabel(st) {
    switch (st.state) {
      case 'ueber': return st.diff === -1 ? '1 Tag überfällig' : -st.diff + ' Tage überfällig';
      case 'faellig': return st.bis ? 'Jetzt · bis ' + fmtShort(st.bis) : 'Heute fällig';
      case 'bald': return st.diff === 1 ? 'morgen' : 'in ' + st.diff + ' Tagen';
      case 'neu': return 'Noch nie erledigt';
      case 'ok': return st.erledigt ? 'Erledigt ✓' : 'am ' + fmtShort(st.due);
      default: return 'ab ' + MON[st.due.getMonth()];
    }
  }
  const taskIcon = t => t.bereich === 'haus' ? 'haus' : (t.typ === 'schnitt' ? 'schnitt' : 'garten');
  function taskCard(t, st) {
    st = st || status(t);
    return '<button class="card task st-' + st.state + '" data-a="task" data-id="' + esc(t.id) + '">' +
      '<span class="ic">' + icon(taskIcon(t)) + '</span>' +
      '<span class="main"><b>' + esc(t.titel) + '</b><small>' + esc(t.kat) + (rhythm(t) ? ' · ' + esc(rhythm(t)) : '') + '</small></span>' +
      '<span class="chip st-' + st.state + '">' + esc(stLabel(st)) + '</span></button>';
  }
  const openCount = () => allTasks().filter(t => ['ueber', 'faellig'].includes(status(t).state)).length;

  // ---------- Müllabfuhr & Reparaturen (Helfer) ----------
  const muellFarbe = t => /bio|braun/i.test(t) ? 'bio' : /papier|pappe|blau/i.test(t) ? 'papier' : /gelb|wertstoff|leicht|plastik/i.test(t) ? 'gelb' : /glas/i.test(t) ? 'glas' : /rest|grau|schwarz/i.test(t) ? 'rest' : 'sonst';
  function muellTermine(n) {
    const from = iso(today()), by = {};
    S.muell.forEach(k => k.termine.forEach(e => { if (e.d >= from) (by[e.d] = by[e.d] || []).push(e.t); }));
    return Object.keys(by).sort().slice(0, n).map(d => ({ d, arten: [...new Set(by[d])] }));
  }
  function muellRow(x) {
    const n = days(today(), parse(x.d));
    const tag = n === 0 ? 'Heute' : n === 1 ? 'Morgen' : parse(x.d).toLocaleDateString('de-DE', { weekday: 'short', day: '2-digit', month: '2-digit' });
    return '<div class="row"><span class="grow"><b>' + esc(tag) + '</b>' + (n > 1 ? ' <span class="muted small">in ' + n + ' Tagen</span>' : n === 1 ? ' <span class="muted small">heute Abend rausstellen</span>' : '') + '</span>' +
      '<span class="mtags">' + x.arten.map(a => '<span class="chip m-' + muellFarbe(a) + '">' + esc(a) + '</span>').join('') + '</span></div>';
  }
  // Liest die Termine aus einer Kalenderdatei (.ics) der Müllabfuhr.
  function parseIcs(text) {
    const lines = String(text).replace(/\r\n?/g, '\n').replace(/\n[ \t]/g, '').split('\n');
    const un = s => s.replace(/\\n/gi, ' ').replace(/\\([,;\\])/g, '$1').trim();
    let name = '', ev = null, rrule = false;
    const seen = new Set(), out = [];
    for (const line of lines) {
      const i = line.indexOf(':');
      if (i < 0) continue;
      const key = line.slice(0, i).split(';')[0].trim().toUpperCase(), val = line.slice(i + 1);
      if (key === 'BEGIN' && val.trim().toUpperCase() === 'VEVENT') ev = {};
      else if (key === 'END' && val.trim().toUpperCase() === 'VEVENT') {
        if (ev && ev.d && ev.t && !seen.has(ev.d + ev.t)) { seen.add(ev.d + ev.t); out.push({ d: ev.d, t: ev.t }); }
        ev = null;
      }
      else if (!ev) { if (key === 'X-WR-CALNAME') name = un(val); }
      else if (key === 'SUMMARY') ev.t = un(val).replace(/\s+/g, ' ').replace(/ [-–] Abfuhrkalender.*$/i, '').slice(0, 60);
      else if (key === 'DTSTART') { const m = val.match(/(\d{4})(\d\d)(\d\d)/); if (m) ev.d = m[1] + '-' + m[2] + '-' + m[3]; }
      else if (key === 'RRULE') rrule = true;
    }
    out.sort((a, b) => a.d < b.d ? -1 : a.d > b.d ? 1 : 0);
    return { name, termine: out, rrule };
  }
  // Macht aus den gespeicherten Terminen wieder eine Kalenderdatei: ganztägig, mit Erinnerung am Vortag um 18 Uhr.
  // Gleicher Termin = gleiche UID, damit ein zweiter Import im Kalender möglichst nichts doppelt anlegt.
  function makeIcs(k) {
    const txt = s => String(s).replace(/([\\,;])/g, '\\$1').replace(/\s+/g, ' ');
    const utf = new TextEncoder(), tag = d => d.replace(/-/g, '');
    const falten = z => { let out = '', n = 0; for (const c of z) { const l = utf.encode(c).length; if (n + l > 74) { out += '\r\n '; n = 1; } out += c; n += l; } return out; }; // höchstens 75 Byte je Zeile
    const stamp = new Date().toISOString().replace(/[-:]|\.\d+/g, '');
    const z = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Hausmeister//Abfuhrkalender//DE', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'X-WR-CALNAME:' + txt(k.name)];
    k.termine.forEach(e => z.push('BEGIN:VEVENT', 'UID:' + tag(e.d) + '-' + (e.t.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'abfuhr') + '@hausmeister', 'DTSTAMP:' + stamp,
      'DTSTART;VALUE=DATE:' + tag(e.d), 'DTEND;VALUE=DATE:' + tag(iso(addDays(parse(e.d), 1))), 'SUMMARY:' + txt(e.t), 'TRANSP:TRANSPARENT',
      'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + txt('Morgen Abholung: ' + e.t), 'TRIGGER:-PT6H', 'END:VALARM', 'END:VEVENT'));
    return z.concat('END:VCALENDAR', '').map(falten).join('\r\n');
  }
  const PRIO = { hoch: 'Dringend', normal: 'Normal', niedrig: 'Irgendwann' }, PORD = { hoch: 0, normal: 1, niedrig: 2 };
  const repOffen = () => S.reparaturen.filter(r => r.status !== 'erledigt').sort((a, b) => PORD[a.prio] - PORD[b.prio] || (a.erstellt < b.erstellt ? -1 : 1));
  function repCard(r) {
    const done = r.status === 'erledigt';
    return '<button class="card task st-' + (done ? 'ok' : r.prio === 'hoch' ? 'ueber' : 'neu') + '" data-a="rep" data-id="' + esc(r.id) + '">' +
      '<span class="ic">' + icon('haus') + '</span><span class="main"><b>' + esc(r.titel) + '</b><small>' +
      esc([r.ort, done && r.erledigtAm ? 'erledigt am ' + fmtShort(r.erledigtAm) : 'seit ' + fmtShort(r.erstellt), r.wer].filter(Boolean).join(' · ')) + '</small></span>' +
      '<span class="chip st-' + (done ? 'ok' : r.prio === 'hoch' ? 'ueber' : 'neu') + '">' + (done ? 'Erledigt ✓' : PRIO[r.prio]) + '</span></button>';
  }

  // ---------- Ansichten ----------
  const V = {};

  V.heute = () => {
    const all = sorted(allTasks());
    const jetzt = all.filter(x => x.st.state === 'ueber' || x.st.state === 'faellig');
    const bald = all.filter(x => x.st.state === 'bald');
    const neu = all.filter(x => x.st.state === 'neu');
    const m = new Date().getMonth() + 1;
    const blueht = S.pflanzen.filter(p => p.status === 'gepflanzt' && (p.bluete || []).includes(m));
    const h = new Date().getHours();
    const gruss = (h < 11 ? 'Guten Morgen' : h < 18 ? 'Hallo' : 'Guten Abend') + (S.settings.name ? ', ' + esc(S.settings.name) : '');
    const datum = new Date().toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' });
    const jHaus = jetzt.filter(x => x.t.bereich === 'haus'), jGarten = jetzt.filter(x => x.t.bereich === 'garten');
    const mt = muellTermine(3).filter(x => days(today(), parse(x.d)) <= 14), rep = repOffen();
    const meters = zaehlerSortiert().map(z => {
      const r = readings(z.id), l = r[r.length - 1];
      const alt = l ? days(parse(l.datum), today()) : null;
      return '<div class="row"><span class="grow"><b>' + esc(z.name) + '</b><br><span class="muted small">' +
        (l ? num(l.stand, 3) + ' ' + esc(z.einheit) + ' · ' + (alt === 0 ? 'heute' : 'vor ' + alt + ' Tagen') : 'noch kein Stand erfasst') +
        '</span></span><button class="btn sm' + (alt == null || alt >= 28 ? ' primary' : '') + '" data-a="readAdd" data-id="' + z.id + '">Ablesen</button></div>';
    }).join('');
    const gar = S.geraete.filter(g => { const t = garantieTage(g); return t != null && t >= 0 && t <= 60; });
    return '<div class="head"><div><h1>' + gruss + '</h1><p>' + esc(datum) + '</p></div><a class="btn sos" href="#/notfall">Notfall</a></div>' +
      '<div class="tiles">' +
      '<a class="tile ' + (jetzt.length ? 'warn' : 'good') + '" href="#/heute"><b>' + jetzt.length + '</b><span>jetzt zu tun</span></a>' +
      '<a class="tile" href="#/heute"><b>' + bald.length + '</b><span>in den nächsten 14 Tagen</span></a>' +
      '<a class="tile" href="#/garten"><b>' + blueht.length + '</b><span>blühen im ' + MONL[m - 1] + '</span></a>' +
      '</div>' +
      (jetzt.length ? '' : '<h2 class="sec">Jetzt zu tun</h2><div class="empty">Alles erledigt – nichts ist gerade fällig. 🌿</div>') +
      (jHaus.length ? '<h2 class="sec">Haus – jetzt zu tun <span>' + jHaus.length + '</span></h2><div class="stack">' + jHaus.map(x => taskCard(x.t, x.st)).join('') + '</div>' : '') +
      (jGarten.length ? '<h2 class="sec">Garten – jetzt zu tun <span>' + jGarten.length + '</span></h2><div class="stack">' + jGarten.map(x => taskCard(x.t, x.st)).join('') + '</div>' : '') +
      (bald.length ? '<h2 class="sec">Demnächst <span>' + bald.length + '</span></h2><div class="stack">' + bald.map(x => taskCard(x.t, x.st)).join('') + '</div>' : '') +
      wxCard() +
      (gar.length ? '<h2 class="sec">Garantie läuft ab</h2><div class="card">' + gar.map(g => '<div class="row"><button class="grow" data-a="ger" data-id="' + esc(g.id) + '"><b>' + esc(g.name) + '</b><br><span class="muted small">bis ' + fmtDate(g.garantie) + ' · noch ' + garantieTage(g) + ' Tage</span></button></div>').join('') + '</div>' : '') +
      (mt.length ? '<h2 class="sec">Müllabfuhr</h2><div class="card">' + mt.map(muellRow).join('') + '</div>' : '') +
      (rep.length ? '<h2 class="sec">Offene Reparaturen <span>' + rep.length + '</span></h2><div class="stack">' + rep.slice(0, 5).map(repCard).join('') + '</div>' : '') +
      '<h2 class="sec">Zählerstände</h2><div class="card">' + (meters ||'<span class="muted">Noch keine Zähler angelegt.</span>') + '</div>' +
      (neu.length ? '<h2 class="sec">Noch nie protokolliert <span>' + neu.length + '</span></h2><div class="card"><p class="muted">Diese Wartungen haben noch kein Datum. Trage beim nächsten Mal einfach „Erledigt“ ein (auch rückwirkend mit dem letzten bekannten Datum) – ab dann erinnert dich die App rechtzeitig.</p><p style="margin-top:10px"><a class="btn sm" href="#/haus">Zur Wartungsliste</a></p></div>' : '') +
      (blueht.length ? '<h2 class="sec">Blüht gerade</h2><div class="pills">' + blueht.map(p => '<button data-a="plant" data-id="' + p.id + '">' + esc(plantName(p)) + '</button>').join('') + '</div>' : '');
  };

  // ----- Gemeinsamer Kalender: Wartung, Garten, Müllabfuhr -----
  // Voraussichtliche Tage einer Aufgabe mit festem Abstand. Überfälliges steht auf heute, ab da wird weitergerechnet.
  function geplant(t, von, bis) {
    const st = status(t), out = [], saison = t.monate && t.monate.length ? t.monate : null;
    if (!t.tage && saison) return out; // nur an Monate gebunden -> kein fester Tag
    if (st.state === 'neu') return out; // noch nie erledigt -> Datum unbekannt
    const schritt = Math.max(1, t.tage || 365), now = today();
    let d = st.due < now ? now : st.due;
    for (let i = 0; i < 2000 && d <= bis; i++) {
      if (saison && !saison.includes(d.getMonth() + 1)) { d = nextSeasonStart(saison, d); continue; }
      if (d >= von) out.push({ d, ueber: i === 0 && st.state === 'ueber' ? st : null });
      d = addDays(d, schritt);
    }
    return out;
  }
  const KAL = { haus: 'Haus', garten: 'Garten', muell: 'Müll' };
  function kalMonat(y, m) {
    const von = new Date(y, m - 1, 1), bis = new Date(y, m, 0), a = iso(von), b = iso(bis), ev = [], monat = [], all = allTasks(), byId = new Map(all.map(t => [t.id, t]));
    let ohne = 0;
    all.forEach(t => {
      geplant(t, von, bis).forEach(x => ev.push({ d: iso(x.d), art: t.bereich, titel: t.titel, id: t.id, chip: x.ueber ? stLabel(x.ueber) : '', st: x.ueber ? 'ueber' : '' }));
      if (!t.tage && t.monate && t.monate.includes(m)) monat.push(t);
      else if (status(t).state === 'neu') ohne++;
    });
    const seen = new Set();
    S.muell.forEach(k => k.termine.forEach(e => { if (e.d >= a && e.d <= b && !seen.has(e.d + e.t)) { seen.add(e.d + e.t); ev.push({ d: e.d, art: 'muell', titel: e.t, chip: 'Abholung', st: '' }); } }));
    S.log.forEach(l => { const t = byId.get(l.taskId); if (t && l.datum >= a && l.datum <= b) ev.push({ d: l.datum, art: t.bereich, titel: t.titel, id: t.id, chip: 'Erledigt ✓', st: 'ok', fertig: true }); });
    S.geraete.forEach(g => { if (isDate(g.garantie) && g.garantie >= a && g.garantie <= b) ev.push({ d: g.garantie, art: 'haus', titel: 'Garantie endet: ' + g.name, ger: g.id, chip: '', st: '' }); });
    ev.sort((x, z) => x.d < z.d ? -1 : x.d > z.d ? 1 : x.titel.localeCompare(z.titel, 'de'));
    return { ev, monat, ohne };
  }
  const kalRow = e => {
    const in_ = '<i class="kp k-' + e.art + '"></i><span class="grow">' + esc(e.titel) + '</span>' + (e.chip ? '<span class="chip' + (e.st ? ' st-' + e.st : '') + '">' + esc(e.chip) + '</span>' : '');
    return e.id || e.ger ? '<button class="krow" data-a="' + (e.ger ? 'ger' : 'task') + '" data-id="' + esc(e.ger || e.id) + '">' + in_ + '</button>' : '<div class="krow">' + in_ + '</div>';
  };
  V.kalender = () => {
    const now = today(), h = iso(now), k = ui.kal || (ui.kal = { y: now.getFullYear(), m: now.getMonth() + 1, f: 'alle', tag: null });
    const { ev, monat, ohne } = kalMonat(k.y, k.m), passt = a => k.f === 'alle' || k.f === a, L = ev.filter(e => passt(e.art)), M = monat.filter(t => passt(t.bereich));
    const by = {}; L.forEach(e => (by[e.d] = by[e.d] || []).push(e));
    const leer = (new Date(k.y, k.m - 1, 1).getDay() + 6) % 7, n = new Date(k.y, k.m, 0).getDate(), jetzt = k.y === now.getFullYear() && k.m === now.getMonth() + 1;
    let zellen = '<span></span>'.repeat(leer);
    for (let i = 1; i <= n; i++) {
      const d = iso(new Date(k.y, k.m - 1, i)), x = by[d] || [], arten = Object.keys(KAL).filter(a => x.some(e => e.art === a));
      zellen += '<button class="' + [d === h ? 'heute' : '', d === k.tag ? 'on' : ''].join(' ').trim() + '" data-a="kalTag" data-id="' + d + '" aria-label="' + i + '. ' + MONL[k.m - 1] + ', ' + x.length + ' Einträge"' + (d === k.tag ? ' aria-pressed="true"' : '') + '>' + i +
        '<span class="kps">' + arten.map(a => '<i class="kp k-' + a + '"></i>').join('') + '</span></button>';
    }
    const lang = d => parse(d).toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' }) + (d === h ? ' · heute' : '');
    const tage = k.tag ? [k.tag] : Object.keys(by).sort().filter(d => !jetzt || d >= h);
    const agenda = tage.map(d => '<h2 class="sec">' + esc(lang(d)) + '</h2>' + (by[d] ? '<div class="card klist">' + by[d].map(kalRow).join('') + '</div>' : '<div class="empty">An diesem Tag steht nichts an.</div>')).join('');
    const block = (art, titel) => {
      const x = M.filter(t => t.bereich === art).sort((a, b) => a.titel.localeCompare(b.titel, 'de'));
      return x.length ? '<details class="card kdet"' + (x.length <= 8 ? ' open' : '') + '><summary>' + titel + ' <span class="chip">' + x.length + '</span></summary><div class="klist">' +
        x.map(t => { const st = jetzt ? status(t) : null; return kalRow({ art, titel: t.titel, id: t.id, chip: st && st.erledigt ? 'Erledigt ✓' : '', st: 'ok' }); }).join('') + '</div></details>' : '';
    };
    return '<div class="head"><div><h1>Kalender</h1><p>Wartung, Garten und Müllabfuhr auf einen Blick</p></div>' + (jetzt ? '' : '<button class="btn" data-a="kalHeute">Heute</button>') + '</div>' +
      '<div class="pills">' + [['alle', 'Alles']].concat(Object.entries(KAL)).map(x => '<button class="' + (k.f === x[0] ? 'on' : '') + '" data-a="kalF" data-id="' + x[0] + '">' + (KAL[x[0]] ? '<i class="kp k-' + x[0] + '"></i> ' : '') + x[1] + '</button>').join('') + '</div>' +
      '<div class="monthnav"><button class="btn sm" data-a="kalMon" data-id="-1" aria-label="Vorheriger Monat">‹</button><h2>' + MONL[k.m - 1] + ' ' + k.y + '</h2><button class="btn sm" data-a="kalMon" data-id="1" aria-label="Nächster Monat">›</button></div>' +
      '<div class="card kal"><div class="kg kopf">' + ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'].map(d => '<span>' + d + '</span>').join('') + '</div><div class="kg">' + zellen + '</div></div>' +
      (k.tag ? '<p style="margin-top:12px"><button class="btn sm" data-a="kalTag" data-id="' + k.tag + '">Ganzen Monat zeigen</button></p>' : '') +
      (agenda || (M.length ? '' : '<div class="empty" style="margin-top:14px">In diesem Monat steht ' + (jetzt ? 'ab heute ' : '') + 'nichts an.</div>')) +
      (!k.tag && M.length ? '<h2 class="sec">Irgendwann in diesem Monat</h2><div class="stack">' + block('haus', 'Haus') + block('garten', 'Garten') + '</div>' : '') +
      (!k.tag && ohne && k.f !== 'muell' ? '<p class="muted small" style="margin-top:16px">' + ohne + ' wiederkehrende Aufgaben fehlen hier, weil sie noch nie als erledigt eingetragen wurden. Sobald du das letzte Datum einträgst, erscheint der nächste Termin. <a href="#/haus">Zur Wartungsliste</a></p>' : '');
  };

  V.haus = () => {
    const offen = repOffen().length;
    const tabs = [['wartung', 'Wartung'], ['reparatur', 'Reparaturen' + (offen ? ' (' + offen + ')' : '')], ['zaehler', 'Zähler'], ['geraete', 'Geräte'], ['muell', 'Müll']];
    if (!tabs.some(t => t[0] === ui.hausTab)) ui.hausTab = 'wartung';
    const T = {
      wartung: ['Wartung im Blick behalten', '<button class="btn primary" data-a="taskNew" data-id="haus">' + icon('plus') + 'Aufgabe</button>', hausWartung],
      reparatur: ['Was kaputt ist und gemacht werden muss', '<button class="btn primary" data-a="repNew">' + icon('plus') + 'Reparatur</button>', hausRep],
      zaehler: ['Ablesen, Verbrauch im Blick behalten', '<button class="btn" data-a="meterNew">' + icon('plus') + 'Zähler</button>', zaehlerBody],
      geraete: ['Modell, Seriennummer, Garantie, Ersatzteile', '<button class="btn primary" data-a="gerNew">' + icon('plus') + 'Gerät</button>', hausGeraete],
      muell: ['Abfuhrtermine und Wertstoffhöfe', '', hausMuell]
    }[ui.hausTab];
    return '<div class="head"><div><h1>Haus</h1><p>' + T[0] + '</p></div>' + T[1] + '</div>' +
      '<div class="tabs">' + tabs.map(t => '<button class="' + (ui.hausTab === t[0] ? 'on' : '') + '" data-a="hausTab" data-id="' + t[0] + '">' + t[1] + '</button>').join('') + '</div>' + T[2]();
  };
  function hausWartung() {
    const tasks = S.tasks.filter(t => t.bereich === 'haus');
    const kats = ['Alle'].concat([...new Set(tasks.map(t => t.kat))]);
    if (!kats.includes(ui.hausKat)) ui.hausKat = 'Alle';
    const list = sorted(tasks.filter(t => ui.hausKat === 'Alle' || t.kat === ui.hausKat));
    return '<div class="pills">' + kats.map(k => '<button class="' + (k === ui.hausKat ? 'on' : '') + '" data-a="hausKat" data-id="' + esc(k) + '">' + esc(k) + '</button>').join('') + '</div>' +
      '<div class="stack">' + list.map(x => taskCard(x.t, x.st)).join('') + '</div>';
  }
  function hausRep() {
    const offen = repOffen();
    const fertig = S.reparaturen.filter(r => r.status === 'erledigt').sort((a, b) => (a.erledigtAm || '') < (b.erledigtAm || '') ? 1 : -1).slice(0, 10);
    return (offen.length ? '<div class="stack">' + offen.map(repCard).join('') + '</div>'
      : '<div class="empty">Nichts zu reparieren. Fällt dir etwas auf – tropfender Hahn, klemmende Tür –, trag es hier ein, damit es alle im Haushalt sehen.</div>') +
      (fertig.length ? '<h2 class="sec">Zuletzt erledigt</h2><div class="stack">' + fertig.map(repCard).join('') + '</div>' : '');
  }
  function hausMuell() {
    const next = muellTermine(10);
    const kal = S.muell.map(k => '<div class="row"><span class="grow">' + esc(k.name) + '<br><span class="muted small">' + k.termine.length + ' Termine' +
      (k.termine.length ? ' · bis ' + fmtDate(k.termine[k.termine.length - 1].d) : '') + '</span></span>' +
      (k.termine.length ? '<button class="btn sm" data-a="icsExport" data-id="' + esc(k.id) + '">In meinen Kalender</button>' : '') +
      '<button class="x" data-a="muellDel" data-id="' + esc(k.id) + '" aria-label="Kalender löschen">' + icon('x') + '</button></div>').join('');
    const infos = S.abfallinfo.map(h => '<button class="card hof" data-a="hof" data-id="' + esc(h.id) + '"><b>' + esc(h.titel) + '</b>' +
      (h.adresse ? '<span class="muted small">' + esc(h.adresse) + '</span>' : '') +
      (h.zeiten ? '<span class="prose">' + esc(h.zeiten) + '</span>' : '') +
      (h.notiz ? '<span class="muted small prose">' + esc(h.notiz) + '</span>' : '') + '</button>').join('');
    return '<h2 class="sec">Nächste Abholungen</h2>' +
      (next.length ? '<div class="card">' + next.map(muellRow).join('') + '</div>'
        : '<div class="empty">Noch keine Termine. Lade bei deinem Abfallbetrieb den Abfuhrkalender als Kalenderdatei (.ics) herunter und importiere ihn hier.</div>') +
      '<div class="card" style="margin-top:12px">' + (kal ? '<div class="rows" style="margin-top:0;border-top:0">' + kal + '</div>' : '') +
      '<p style="margin-top:' + (kal ? 12 : 0) + 'px"><button class="btn primary block" data-a="icsImport">' + icon('plus') + 'Abfuhrkalender importieren (.ics)</button></p>' +
      '<input type="file" id="icsFile" accept=".ics,text/calendar" hidden></div>' +
      '<h2 class="sec">Wertstoffhöfe & Infos</h2>' +
      (infos ? '<div class="grid">' + infos + '</div>' : '<div class="empty">Hier ist Platz für Öffnungszeiten vom Wertstoffhof, Sperrmüll-Regeln oder was in welche Tonne gehört.</div>') +
      '<p style="margin-top:12px"><button class="btn block" data-a="hofNew">' + icon('plus') + 'Info hinzufügen</button></p>';
  }

  // ----- Zähler -----
  const readings = zid => S.ablesungen.filter(a => a.zaehlerId === zid).sort((a, b) => a.datum < b.datum ? -1 : a.datum > b.datum ? 1 : (a.zeit || '') < (b.zeit || '') ? -1 : (a.zeit || '') > (b.zeit || '') ? 1 : 0);
  const wann = a => fmtDate(a.datum) + (a.zeit ? ', ' + esc(a.zeit) + ' Uhr' : '');
  const NOTIZEN = ['nach Sauna', 'nach Infrarot', 'nach Urlaub', 'Heizung an', 'Heizung aus', 'Pellets geliefert', 'Pumpe aus', 'Zähler getauscht'];
  const WETTER = ['sonnig', 'aufgelockert', 'bewölkt', 'bedeckt', 'regnerisch', 'neblig', 'windig', 'Schnee', 'Gewitter'], TEMP = ['heiß', 'warm', 'mild', 'kühl', 'kalt'];
  const hinweis = a => [a.notiz, [a.wetter, a.temp].filter(Boolean).join(', ')].filter(Boolean).join(' · ');
  const readRow = (a, z, kurz) => '<div class="row"><span class="grow">' + wann(a) + (hinweis(a) ? '<br><span class="muted small">' + esc(hinweis(a)) + '</span>' : '') +
    '</span><span class="num">' + num(a.stand, 3) + ' ' + esc(z.einheit) + '</span>' +
    (kurz ? '' : (a.foto ? '<button class="x" data-a="fotoShow" data-id="' + a.id + '" aria-label="Foto ansehen">' + icon('foto') + '</button>' : '') + '<button class="x" data-a="readDel" data-id="' + a.id + '" aria-label="Ablesung löschen">' + icon('x') + '</button>') + '</div>';
  function alleSheet(id) {
    const z = S.zaehler.find(x => x.id === id); if (!z) return;
    const J = {}; readings(id).reverse().forEach(a => { const y = a.datum.slice(0, 4); (J[y] = J[y] || []).push(a); });
    const jahre = Object.keys(J).sort().reverse();
    openSheet(z.name + ' – alle Ablesungen', jahre.map((y, i) => '<details class="kdet"' + (i ? '' : ' open') + '><summary>' + y + ' <span class="chip">' + J[y].length + '</span></summary><div class="rows">' + J[y].map(a => readRow(a, z, true)).join('') + '</div></details>').join(''));
  }
  // Reihenfolge: Strom (Bezug, Einspeisung), Wasser (Haupt, Garten), Heizung, Rest
  const Z_GRUPPEN = ['Strom', 'Wasser', 'Heizung', 'Weitere Zähler'];
  function zRang(z) {
    const n = z.name.toLowerCase();
    if (/pellet|heiz|gas|öl|wärme/.test(n)) return [2, 0];
    if (/strom|einspeis|bezug|photovolt|\bpv\b/.test(n)) return [0, /einspeis|280|2\.8\.0/.test(n) ? 1 : 0];
    if (/wasser/.test(n)) return [1, /haupt/.test(n) ? 0 : /garten/.test(n) ? 1 : 2];
    return [3, 0];
  }
  const zaehlerSortiert = () => S.zaehler.slice().sort((a, b) => { const x = zRang(a), y = zRang(b); return x[0] - y[0] || x[1] - y[1]; });
  // Balken je Monat (die letzten 12), mit Wert darüber; angefangene Monate sind heller
  function monatsBalken(vt, was, einheit, f) {
    if (!vt.length) return '';
    const M = {}; vt.forEach(x => { const d = new Date(x[0] * DAY), k = d.getUTCFullYear() * 12 + d.getUTCMonth(), m = M[k] || (M[k] = { v: 0, t: 0 }); m.v += x[1]; m.t++; });
    const keys = Object.keys(M).map(Number), ende = Math.max.apply(null, keys), von = Math.max(ende - 11, Math.min.apply(null, keys)), L = [];
    for (let k = von; k <= ende; k++) L.push(Object.assign({ k }, M[k] || { v: 0, t: 0 }));
    const max = Math.max.apply(null, L.map(x => x.v).concat([0.0001])), voll = x => x.t >= new Date(Date.UTC(Math.floor(x.k / 12), x.k % 12 + 1, 0)).getUTCDate();
    return '<h4 class="mb-h">' + was + ' pro Monat in ' + esc(einheit) + '</h4><div class="mb" role="img" aria-label="' + was + ' pro Monat: ' + esc(L.map(x => MONL[x.k % 12] + ' ' + f(x.v)).join(', ')) + '">' +
      L.map(x => '<div><span>' + f(x.v) + '</span><i class="' + (voll(x) ? '' : 'teil') + '" style="height:' + Math.max(2, x.v / max * 84).toFixed(0) + 'px"></i><small>' + MON[x.k % 12].slice(0, 3) + '</small>' + (x.k === von || x.k % 12 === 0 ? '<small class="j">' + Math.floor(x.k / 12) + '</small>' : '<small class="j">&nbsp;</small>') + '</div>').join('') + '</div>' +
      (L.some(x => !voll(x)) ? '<p class="muted small">Heller Balken: Monat noch nicht vollständig abgelesen.</p>' : '');
  }
  // Die letzten 8 abgelesenen Wochen gegen dieselben Wochen im Vorjahr; null, wenn die Daten nicht reichen
  function vorjahr(vt) {
    if (!vt.length) return null;
    const ende = vt[vt.length - 1][0], W = 56, heute = Date.UTC(today().getFullYear(), today().getMonth(), today().getDate()) / DAY;
    if (heute - ende > 60) return null;
    const sum = (a, b) => { const l = vt.filter(x => x[0] > a && x[0] <= b); return l.length === W ? l.reduce((n, x) => n + x[1], 0) : null; };
    const neu = sum(ende - W, ende), alt = sum(ende - 365 - W, ende - 365);
    return neu == null || !alt || alt / W < 0.05 ? null : { neu, alt, p: Math.round((neu / alt - 1) * 100) };
  }
  function vorjahrText(z, vt, f) {
    const v = vorjahr(vt), ein = /einspeis|280/i.test(z.name), g = zRang(z)[0]; if (!v) return '';
    const e = esc(z.einheit), zahl = ' (' + f(v.neu) + ' statt ' + f(v.alt) + ' ' + e + ')', wer = ein ? 'eingespeist' : 'verbraucht';
    if (Math.abs(v.p) < 10) return '<p class="vj">Letzte 8 Wochen: etwa wie im Vorjahr' + zahl + '.</p>';
    const mehr = v.p > 0, rat = ein ? (mehr ? '' : ' Kann am Wetter liegen oder daran, dass mehr selbst genutzt wurde. Sonst prüfen, ob die Anlage ohne Störung läuft.') : !mehr ? '' :
      g === 2 ? ' Ein kälterer Winter erklärt oft einen Teil. Sonst Heizzeiten und Vorlauftemperatur prüfen.' :
      g === 1 ? ' Bei trockenem Wetter normal, wenn mehr gegossen wurde. Sonst Spülkästen und Hähne auf Undichtigkeit prüfen.' :
      ' Ist ein Gerät dazugekommen oder lief etwas länger, zum Beispiel Sauna, Infrarot oder Heizlüfter?';
    return '<p class="vj' + (mehr === ein ? ' gut' : ' acht') + '">Letzte 8 Wochen: <b>' + Math.abs(v.p) + ' % ' + (mehr ? 'mehr' : 'weniger') + '</b> ' + wer + ' als im Vorjahr' + zahl + '.' + rat + '</p>';
  }
  const TIPPS = [
    ['Dauerläufer finden: Wenn alle schlafen, abends und morgens den Zähler ablesen. Was dazwischen verbraucht wird, läuft ständig, zum Beispiel Pumpen, alte Kühlgeräte oder Standby.',
      'Kühlschrank auf 7 °C und Gefriergerät auf −18 °C stellen, dickes Eis abtauen.',
      'Waschen mit 30–40 °C und voller Trommel, Wäsche möglichst an der Luft trocknen.',
      'Sauna und Infrarot nur so lange vorheizen wie nötig. Heizlüfter brauchen besonders viel Strom.',
      'Steckdosenleisten mit Schalter für Fernseher, Computer und Ladegeräte.'],
    ['Lecktest: Abends ablesen, nachts kein Wasser benutzen, morgens wieder ablesen. Steht mehr auf dem Zähler, ist etwas undicht.',
      'Spülkasten prüfen: Ein Streifen Papier hinten im Becken muss trocken bleiben.',
      'Garten morgens früh gießen, lieber selten und kräftig als täglich ein wenig. Regenwasser nutzen.',
      'Sparduschkopf und Perlatoren einsetzen und regelmäßig entkalken.'],
    ['1 °C weniger Raumtemperatur spart grob 6 % Heizenergie. Richtwerte: Wohnräume etwa 20 °C, Schlafzimmer etwa 17 °C, nie unter 16 °C wegen Schimmel.',
      'Heizkurve in kleinen Schritten senken, solange alle Räume noch warm werden.',
      'Heizkörper entlüften, wenn sie gluckern, und nicht mit Möbeln oder Vorhängen verdecken.',
      'Mehrmals am Tag 5–10 Minuten mit weit offenem Fenster lüften, nicht dauerhaft kippen.',
      'Heizzeiten und Zirkulationspumpe per Zeitschaltung an den Alltag anpassen. Warmwasser im Speicher wegen Legionellen nicht unter 60 °C.',
      'Kessel regelmäßig reinigen und warten lassen. Nach einem hydraulischen Abgleich fragen, falls Räume ungleich warm werden.']
  ];
  const TIPPS_SONNE = ['Eigenen Strom selbst nutzen: Waschmaschine, Spülmaschine und Trockner nacheinander mittags laufen lassen, wenn die Sonne scheint. Das ist meist mehr wert als die Einspeisung.',
    'Warmwasser, Akkus von Gartengeräten, E-Bike oder Auto möglichst bei Sonne laden.',
    'Einspeisung im Sommer mit dem Vorjahr vergleichen: Ein deutlicher Rückgang ohne schlechtes Wetter kann auf eine Störung, Schatten oder Schmutz hinweisen.'];
  // Spartipps in der Zählerkarte, aufklappbar über den Knopf neben „Bearbeiten“
  function tippsFuer(z) {
    const g = zRang(z); if (!TIPPS[g[0]]) return [];
    if (!g[0] && g[1]) return TIPPS_SONNE;
    return !g[0] && S.zaehler.some(x => zRang(x)[0] === 0 && zRang(x)[1]) ? [TIPPS_SONNE[0]].concat(TIPPS[0]) : TIPPS[g[0]];
  }
  function zaehlerBody() {
    const karte = z => {
      const r = readings(z.id), l = r[r.length - 1], p = r[r.length - 2], e = esc(z.einheit), vt = verbrauch(r), was = /einspeis/i.test(z.name) ? 'Einspeisung' : 'Verbrauch';
      const f = v => num(v, v < 10 ? 1 : 0);
      let delta = '';
      if (l && p) {
        const d = l.stand - p.stand, n = days(parse(p.datum), parse(l.datum));
        if (d >= 0 && n > 0) delta = '<p class="muted small">Seit ' + fmtDate(p.datum) + ': <b>' + num(d, 2) + ' ' + e + '</b>, im Schnitt ' + num(d / n, d / n < 1 ? 2 : 1) + ' ' + e + ' pro Tag</p>';
      }
      if (vt.length >= 365) {
        const sum = l => l.reduce((n, x) => n + x[1], 0), jahr = sum(vt.slice(-365)), davor = vt.length >= 730 ? sum(vt.slice(-730, -365)) : null;
        delta += '<p class="muted small">Letzte 12 Monate: <b>' + f(jahr) + ' ' + e + '</b>' + (davor != null ? ' (im Jahr davor ' + f(davor) + ')' : '') + '</p>';
      }
      return { r, l, delta: delta + vorjahrText(z, vt, f), chart: monatsBalken(vt, was, z.einheit, f) };
    };
    const html = z => {
      const { r, l, delta, chart } = karte(z), tl = tippsFuer(z), offen = (ui.tippAuf || []).includes(z.id);
      const fl = r.filter(a => a.foto).slice(-4).reverse();
      const fotos = fl.length ? '<h4 class="fotos-h">Fotos</h4><div class="fotos">' + fl.map(a => '<button data-a="fotoShow" data-id="' + a.id + '"><img data-foto="' + a.id + '" alt="Zählerfoto vom ' + fmtDate(a.datum) + '"><span>' + fmtShort(a.datum) + ' · ' + num(a.stand, 3) + '</span></button>').join('') + '</div>' : '';
      const hist = r.slice(-6).reverse().map(a => readRow(a, z)).join('');
      return '<div class="card"><div class="meter-top"><div><h3>' + esc(z.name) + '</h3><span class="muted small">' + (z.nummer ? 'Nr. ' + esc(z.nummer) : 'Zählernummer nicht hinterlegt') + '</span></div>' +
        '<span class="meter-kn">' + (tl.length ? '<button class="btn sm tipp-kn" data-a="tippAuf" data-id="' + esc(z.id) + '" aria-label="Spartipps" aria-expanded="' + offen + '">' + icon('tipp') + 'Tipps</button>' : '') +
        '<button class="x" data-a="meterEdit" data-id="' + z.id + '" aria-label="Zähler bearbeiten">' + icon('edit') + '</button></span></div>' +
        (tl.length ? '<ul class="tipps"' + (offen ? '' : ' hidden') + '>' + tl.map(x => '<li>' + x + '</li>').join('') + '</ul>' : '') +
        '<div class="meter-val">' + (l ? num(l.stand, 3) : '–') + ' <small>' + esc(z.einheit) + '</small></div>' +
        '<p class="muted small">' + (l ? 'Stand vom ' + wann(l) : 'Noch keine Ablesung') + '</p>' + delta + chart +
        '<p style="margin-top:14px"><button class="btn primary block" data-a="readAdd" data-id="' + z.id + '">' + icon('plus') + 'Zählerstand eintragen</button></p>' +
        (r.length >= 2 ? '<p style="margin-top:8px"><button class="btn block" data-a="jahre" data-id="' + esc(z.id) + '">Jahresvergleich</button></p>' : '') +
        fotos + (hist ? '<div class="rows">' + hist + '</div>' : '') + (r.length > 6 ? '<p style="margin-top:10px"><button class="btn sm" data-a="alleAbl" data-id="' + esc(z.id) + '">Alle ' + r.length + ' Ablesungen</button></p>' : '') + '</div>';
    };
    const sortiert = zaehlerSortiert(), cards = Z_GRUPPEN.map((g, i) => { const l = sortiert.filter(z => zRang(z)[0] === i); return l.length ? '<h2 class="sec">' + g + '</h2><div class="grid zgrid">' + l.map(html).join('') + '</div>' : ''; }).join('');
    return (cards || '<div class="empty">Noch keine Zähler angelegt.</div>') +
      '<h2 class="sec">Bisherige Zählerstände einlesen</h2><div class="card"><p class="muted">Alte Ablesungen aus Excel oder einer Liste übernehmen: als CSV-Datei mit dem Datum in der ersten Spalte und je einer Spalte pro Zähler, auf Wunsch auch „Uhrzeit“, „Wetter“, „Temperatur“ und „Allgemein“. Zähler, die es noch nicht gibt, werden angelegt.</p>' +
      '<p style="margin-top:12px;display:flex;gap:10px;flex-wrap:wrap"><button class="btn" data-a="csvVorlage">Vorlage herunterladen</button><button class="btn" data-a="csvImport">CSV einlesen</button></p>' +
      '<input type="file" id="csvFile" accept=".csv,.txt,text/csv,text/plain" hidden></div>';
  }
  // Verbrauch je Tag: zwischen zwei Ablesungen gleichmäßig verteilt. Fällt der Stand auf weniger als die Hälfte,
  // wurde der Zähler getauscht oder (Pellets) neu befüllt – dann zählt der neue Stand ab 0. Kleine Rückschritte (Ablesefehler) zählen nicht.
  function verbrauch(r) {
    const tag = s => Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10)) / DAY, out = []; // [Tag, Menge]
    for (let i = 1; i < r.length; i++) {
      const a = tag(r[i - 1].datum), b = tag(r[i].datum), d = r[i].stand - r[i - 1].stand;
      if (b <= a) continue;
      const v = (d >= 0 ? d : r[i].stand < r[i - 1].stand / 2 ? r[i].stand : 0) / (b - a);
      for (let t = a; t < b; t++) out.push([t, v]);
    }
    return out;
  }
  function jahreSheet(id) {
    const z = S.zaehler.find(x => x.id === id); if (!z) return;
    const vt = verbrauch(readings(id)), J = {};
    if (!vt.length) { toast('Dafür braucht es mindestens zwei Ablesungen an verschiedenen Tagen'); return; }
    vt.forEach(x => {
      const d = new Date(x[0] * DAY), y = d.getUTCFullYear(), m = d.getUTCMonth();
      const j = J[y] || (J[y] = { sum: 0, tage: 0, m: Array.from({ length: 12 }, () => ({ v: 0, t: 0 })) });
      j.sum += x[1]; j.tage++; j.m[m].v += x[1]; j.m[m].t++;
    });
    const jahre = Object.keys(J).map(Number).sort((a, b) => b - a), e = esc(z.einheit);
    const gross = Math.max.apply(null, jahre.map(y => J[y].sum)), f = v => num(v, gross < 100 ? 1 : 0);
    const lang = y => new Date(Date.UTC(y, 1, 29)).getUTCMonth() === 1 ? 366 : 365;
    const dm = t => { const d = new Date(t * DAY); return String(d.getUTCDate()).padStart(2, '0') + '.' + String(d.getUTCMonth() + 1).padStart(2, '0') + '.'; };
    const erst = vt[0][0], letzt = vt[vt.length - 1][0] + 1, neu = jahre[0], vor = neu - 1;
    // Neuestes Jahr gegen denselben Zeitraum im Vorjahr (nur wenn das Vorjahr ihn ganz abdeckt)
    let vergleich = '';
    const von = Math.max(erst, Date.UTC(neu, 0, 1) / DAY), vj = t => { const d = new Date(t * DAY); return Date.UTC(d.getUTCFullYear() - 1, d.getUTCMonth(), d.getUTCDate()) / DAY; };
    if (J[vor] && vj(von) >= erst && letzt - von >= 7) {
      const s = (a, b) => vt.reduce((n, x) => x[0] >= a && x[0] < b ? n + x[1] : n, 0), jetzt = s(von, letzt), alt = s(vj(von), vj(letzt));
      const p = alt > 0 ? Math.round((jetzt / alt - 1) * 100) : null;
      vergleich = '<div class="box"><h4>' + neu + ' bis ' + dm(letzt) + ' gegenüber ' + vor + '</h4><p><b>' + f(jetzt) + ' ' + e + '</b> statt ' + f(alt) + ' ' + e +
        (p == null ? '' : ' – ' + (p === 0 ? 'gleich viel' : Math.abs(p) + ' % ' + (p > 0 ? 'mehr' : 'weniger'))) + '</p></div>';
    }
    openSheet(z.name + ' – Jahresvergleich',
      '<div class="jb">' + jahre.map(y => '<div><b>' + y + '</b><span class="jb-b"><i style="width:' + (gross > 0 ? Math.max(1, J[y].sum / gross * 100) : 0).toFixed(1) + '%"></i></span><span>' + f(J[y].sum) + ' ' + e + '</span>' +
        (J[y].tage < lang(y) ? '<small>unvollständig: nur ' + J[y].tage + ' Tage erfasst</small>' : '') + '</div>').join('') + '</div>' + vergleich +
      '<div class="cal-wrap" style="margin-top:14px"><table class="jt"><thead><tr><th>' + e + '</th>' + jahre.map(y => '<th>' + y + '</th>').join('') + '</tr></thead><tbody>' +
      MON.map((n, i) => '<tr><th>' + n + '</th>' + jahre.map(y => { const c = J[y].m[i]; return '<td class="' + (c.t && c.t < new Date(Date.UTC(y, i + 1, 0)).getUTCDate() ? 'teil' : '') + '">' + (c.t ? f(c.v) : '–') + '</td>'; }).join('') + '</tr>').join('') +
      '<tr class="sum"><th>Summe</th>' + jahre.map(y => '<td>' + f(J[y].sum) + '</td>').join('') + '</tr></tbody></table></div>' +
      '<p class="muted small" style="margin-top:10px">Zwischen zwei Ablesungen wird der Verbrauch gleichmäßig auf die Tage verteilt. Graue Werte: Monat nur teilweise erfasst. Nach einem Zählerwechsel oder einer Pelletbefüllung wird ab 0 weitergezählt; was zwischen der letzten Ablesung und dem Wechsel verbraucht wurde, fehlt.</p>');
  }
  // Zählerstände aus CSV: erste Spalte Datum, weitere Spalten „Zählername (Einheit)“. Trennzeichen ; Tab oder Komma.
  function csvReadings(text) {
    const lines = text.replace(/^\uFEFF/, '').split(/\r?\n/).filter(l => l.trim());
    if (lines.length < 2) throw new Error('leer');
    const sep = lines[0].includes(';') ? ';' : lines[0].includes('\t') ? '\t' : ',';
    const cells = l => l.split(sep).map(c => c.trim().replace(/^"(.*)"$/, '$1').trim());
    const datum = s => {
      let m = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(s);
      if (!m) { m = /^(\d{1,2})\.(\d{1,2})\.(\d{4}|\d{2})(?!\d)/.exec(s); if (m) m = [0, m[3].length === 2 ? '20' + m[3] : m[3], m[2], m[1]]; }
      if (!m) return null;
      const d = new Date(+m[1], +m[2] - 1, +m[3]);
      return d.getMonth() === +m[2] - 1 && d.getDate() === +m[3] ? iso(d) : null;
    };
    const zahl = s => {
      s = s.replace(/[\s']/g, '');
      if (!s) return null;
      if (s.includes(',')) s = sep === ',' ? s : s.replace(/\./g, '').replace(',', '.');
      const n = Number(s);
      return isFinite(n) && n >= 0 ? n : NaN;
    };
    const cols = cells(lines[0]).slice(1).map(h => { const m = /^(.*?)\s*[\(\[]\s*([^\)\]]*)\s*[\)\]]\s*$/.exec(h); return { name: (m ? m[1] : h).trim().slice(0, 60), einheit: m ? m[2].trim().slice(0, 10) : '' }; });
    const iz = cols.findIndex(c => /^uhrzeit$/i.test(c.name)), spalte = re => cols.findIndex(c => re.test(c.name)), ih = { wetter: spalte(/^wetter$/i), temp: spalte(/^temperatur$/i), notiz: spalte(/^(allgemein|hinweis|notiz|bemerkung(en)?)$/i) };
    if (iz >= 0) cols[iz].name = ''; Object.values(ih).forEach(i => { if (i >= 0) cols[i].name = ''; });
    if (!cols.some(c => c.name)) throw new Error('kopf');
    const rows = [];
    let fehler = 0;
    lines.slice(1).forEach(l => {
      const c = cells(l), d = datum(c[0] || '');
      if (!d) { fehler++; return; }
      const zm = iz >= 0 && /^(\d{1,2})[:.](\d{2})/.exec(c[iz + 1] || ''), zeit = zm && +zm[1] < 24 && +zm[2] < 60 ? zm[1].padStart(2, '0') + ':' + zm[2] : '';
      const mehr = zeit ? { zeit } : {};
      for (const k in ih) { const v = ih[k] >= 0 && c[ih[k] + 1]; if (v) mehr[k] = v.slice(0, 200); }
      cols.forEach((col, i) => { if (!col.name) return; const n = zahl(c[i + 1] || ''); if (n == null) return; if (isNaN(n)) { fehler++; return; } rows.push({ col: i, datum: d, stand: n, mehr }); });
    });
    return { cols, rows, fehler };
  }

  // ----- Garten -----
  V.garten = () => {
    const tabs = [['aufgaben', 'Monatsplan'], ['kalender', 'Jahreskalender'], ['pflanzen', 'Pflanzen'], ['plan', 'Grundstück']];
    const planted = S.pflanzen.filter(p => p.status === 'gepflanzt');
    let body = '';
    if (ui.gartenTab === 'aufgaben') body = gartenMonat();
    else if (ui.gartenTab === 'plan') body = gartenPlan();
    else if (ui.gartenTab === 'kalender') body = gartenKalender();
    else body = gartenPflanzen();
    return '<div class="head"><div><h1>Garten</h1><p>' + planted.reduce((s, p) => s + (p.anzahl || 1), 0) + ' Pflanzen in ' + planted.length + ' Arten und Sorten</p></div>' +
      '<div style="display:flex;gap:8px"><button class="btn" data-a="taskNew" data-id="garten">' + icon('plus') + 'Aufgabe</button><button class="btn primary" data-a="plantNew">' + icon('plus') + 'Pflanze</button></div></div>' +
      '<div class="tabs">' + tabs.map(t => '<button class="' + (ui.gartenTab === t[0] ? 'on' : '') + '" data-a="gTab" data-id="' + t[0] + '">' + t[1] + '</button>').join('') + '</div>' + body;
  };
  function gartenMonat() {
    const m = ui.monat, cur = new Date().getMonth() + 1;
    const list = allTasks().filter(t => t.bereich === 'garten' && t.monate && t.monate.includes(m));
    const groups = {};
    list.forEach(t => { (groups[t.kat] = groups[t.kat] || []).push(t); });
    const order = ['Schnitt', 'Düngen', 'Ernte', 'Schutz', 'Pflege', 'Rasen', 'Beete', 'Allgemein'];
    const keys = Object.keys(groups).sort((a, b) => (order.indexOf(a) + 1 || 99) - (order.indexOf(b) + 1 || 99));
    const bl = S.pflanzen.filter(p => p.status === 'gepflanzt' && (p.bluete || []).includes(m));
    return '<div class="monthnav"><button class="btn sm" data-a="mon" data-id="-1" aria-label="Vorheriger Monat">‹</button>' +
      '<h2>' + MONL[m - 1] + (m === cur ? ' <span class="chip green">jetzt</span>' : '') + '</h2>' +
      '<button class="btn sm" data-a="mon" data-id="1" aria-label="Nächster Monat">›</button></div>' +
      (keys.length ? keys.map(k => '<h2 class="sec">' + esc(k) + ' <span>' + groups[k].length + '</span></h2><div class="stack">' +
        groups[k].sort((a, b) => a.titel.localeCompare(b.titel, 'de')).map(t => taskCard(t, m === cur ? status(t) : { state: 'ruht', due: new Date(2000, m - 1, 1) })).join('') + '</div>').join('')
        : '<div class="empty">Im ' + MONL[m - 1] + ' steht nichts an.</div>') +
      (bl.length ? '<h2 class="sec">Blüte im ' + MONL[m - 1] + '</h2><div class="pills">' + bl.map(p => '<button data-a="plant" data-id="' + p.id + '">' + esc(plantName(p)) + '</button>').join('') + '</div>' : '');
  }
  function gartenKalender() {
    const cur = new Date().getMonth() + 1;
    const list = S.pflanzen.filter(p => p.status === 'gepflanzt');
    const groups = {};
    list.forEach(p => { (groups[p.standort || 'Ohne Standort'] = groups[p.standort || 'Ohne Standort'] || []).push(p); });
    const head = '<thead><tr><th class="name">Pflanze</th>' + MON.map((n, i) => '<th class="' + (i + 1 === cur ? 'now' : '') + '">' + n + '</th>').join('') + '</tr></thead>';
    const rows = Object.keys(groups).map(g => '<tr class="grp"><th colspan="13">' + esc(g) + '</th></tr>' + groups[g].map(p => {
      let tds = '';
      for (let m = 1; m <= 12; m++) {
        const k = [];
        if ((p.bluete || []).includes(m)) k.push('bluete');
        (p.pflege || []).forEach(c => { if (c.monate.includes(m) && !k.includes(c.typ)) k.push(c.typ); });
        tds += '<td class="' + (m === cur ? 'now' : '') + '">' + k.map(x => '<i class="k-' + x + '"></i>').join('') + '</td>';
      }
      return '<tr><th class="name" data-a="plant" data-id="' + p.id + '">' + esc(p.name) + (p.sorte ? '<small>' + esc(p.sorte) + '</small>' : '') + '</th>' + tds + '</tr>';
    }).join('')).join('');
    return '<div class="legend"><span><i class="k-bluete"></i>Blüte</span><span><i class="k-schnitt"></i>Schnitt</span><span><i class="k-duengen"></i>Düngen</span><span><i class="k-ernte"></i>Ernte</span><span><i class="k-schutz"></i>Schutz</span><span><i class="k-sonst"></i>Sonstige Pflege</span></div>' +
      '<div class="cal-wrap"><table class="cal">' + head + '<tbody>' + rows + '</tbody></table></div>' +
      '<p class="muted small" style="margin:10px 4px">Tippe auf einen Pflanzennamen für Steckbrief und Schnittanleitung.</p>';
  }
  function gartenPflanzen() {
    const cur = new Date().getMonth() + 1;
    const hasV = S.pflanzen.some(p => p.status !== 'gepflanzt');
    const list = S.pflanzen.filter(p => ui.pflFilter === 'alle' || p.status === ui.pflFilter);
    const groups = {};
    list.forEach(p => { (groups[p.standort || 'Ohne Standort'] = groups[p.standort || 'Ohne Standort'] || []).push(p); });
    const f = [['gepflanzt', 'Gepflanzt'], ['vorschlag', 'Ideen & Vorschläge'], ['alle', 'Alle']];
    return (hasV ? '<div class="pills">' + f.map(x => '<button class="' + (ui.pflFilter === x[0] ? 'on' : '') + '" data-a="pflFilter" data-id="' + x[0] + '">' + x[1] + '</button>').join('') + '</div>' : '') +
      (list.length ? Object.keys(groups).map(g => '<h2 class="sec">' + esc(g) + ' <span>' + groups[g].length + '</span></h2><div class="grid">' + groups[g].map(p =>
        '<button class="card plant" data-a="plant" data-id="' + p.id + '"><span class="pkopf"><span><b>' + esc(plantName(p)) + '</b>' + ((p.anzahl || 1) > 1 ? ' <span class="chip">' + p.anzahl + ' ×</span>' : '') +
        '<em>' + esc(p.botanisch || '') + '</em><span class="small muted">' + esc(p.kat || '') + '</span></span>' + (p.fotos && p.fotos.length ? '<img data-foto="' + esc(p.fotos[0].id) + '_t" alt="">' : bspKlein(p)) + '</span>' +
        '<span class="months" aria-label="Blütezeit">' + MON.map((n, i) => '<span class="' + ((p.bluete || []).includes(i + 1) ? 'on' : '') + (i + 1 === cur ? ' cur' : '') + '">' + n[0] + '</span>').join('') + '</span></button>').join('') + '</div>').join('')
        : '<div class="empty">' + (S.pflanzen.length ? 'Keine Pflanzen in dieser Ansicht.' : 'Noch keine Pflanzen. Lege sie oben mit „Pflanze“ an oder lies unten eine Pflanzenliste ein.') + '</div>') +
      '<h2 class="sec">Pflanzenliste als Datei</h2><div class="card"><p class="muted">Mit einer Pflanzendatei bekommt jeder Haushalt seine eigene Bepflanzung – samt Pflegeplan und Position im Plan.</p>' +
      '<p style="margin-top:12px;display:flex;gap:10px;flex-wrap:wrap"><button class="btn" data-a="pflExport">Liste herunterladen</button><button class="btn" data-a="pflImport">Liste einlesen</button></p>' +
      '<input type="file" id="pflFile" accept="application/json,.json" hidden></div>';
  }

  // ----- Grundstücksplan -----
  // Startpositionen in % des Luftbilds, je Standort entlang einer Linie verteilt (Schätzung – per Verschieben korrigierbar).
  const ZONES = [
    ['Rundbogen', [[74, 38], [80, 55], [82, 72], [74, 82], [60, 86]]],
    ['Hausbaum', [[22, 72]]],
    ['vorne zur Straße', [[12, 64], [22, 82]]],
    ['Seite zum Haus', [[17, 58], [32, 78]]],
    ['Acker', [[72, 16], [78, 36]]],
    ['Spalier', [[58, 22], [66, 34]]],
    ['Feldgraben', [[56, 13], [70, 11]]]
  ];
  function along(line, t) {
    if (line.length === 1) return line[0];
    const len = [];
    let total = 0;
    for (let i = 1; i < line.length; i++) { const l = Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]); len.push(l); total += l; }
    let d = t * total;
    for (let i = 0; i < len.length; i++) {
      if (d <= len[i] || i === len.length - 1) { const f = len[i] ? Math.min(1, d / len[i]) : 0; return [line[i][0] + (line[i + 1][0] - line[i][0]) * f, line[i][1] + (line[i + 1][1] - line[i][1]) * f]; }
      d -= len[i];
    }
    return line[0];
  }
  function ortOk(o) { return o && isNum(o.x) && isNum(o.y) ? { x: Math.min(100, Math.max(0, o.x)), y: Math.min(100, Math.max(0, o.y)) } : null; } // Funktion, weil schon load() sie braucht
  function planPositions() {
    const list = S.pflanzen.filter(p => p.status === 'gepflanzt');
    const groups = {};
    list.forEach(p => {
      const z = ZONES.findIndex(x => (p.standort || '').includes(x[0]));
      (groups[z] = groups[z] || []).push(p);
    });
    const out = [];
    Object.keys(groups).forEach(z => {
      const g = groups[z], line = z === '-1' ? [[8, 95], [92, 95]] : ZONES[z][1];
      g.forEach((p, i) => { const xy = p.pos && isNum(p.pos.x) && isNum(p.pos.y) ? [p.pos.x, p.pos.y] : along(line, (i + 0.5) / g.length); out.push({ p, i: 0, x: xy[0], y: xy[1] }); for (let k = 1; k < punkte(p); k++) {
        const o = (p.pos2 || [])[k - 1], r = 3.2 * Math.sqrt(k), w = k * 2.4; // noch nicht gesetzt: dicht neben dem ersten Punkt
        out.push({ p, i: k, x: o ? o.x : Math.max(1, Math.min(99, xy[0] + r * Math.cos(w))), y: o ? o.y : Math.max(1, Math.min(99, xy[1] + r * Math.sin(w))) });
      } });
    });
    return out;
  }
  // So viele Punkte wie Pflanzen: Die Anzahl bestimmt, wie oft ein Eintrag auf dem Plan liegt
  const punkte = p => Math.max(1, Math.min(200, Math.round(p.anzahl) || 1));
  const punktOffen = p => { for (let i = 0; i < punkte(p); i++) if (!(i ? (p.pos2 || [])[i - 1] : p.pos)) return i; return -1; };
  // Text und Knöpfe der Leiste „Positionen anpassen“; ui.planIdx = Nummer des gewählten Punkts
  function planLeiste() {
    const p = ui.planEdit && ui.planSel && S.pflanzen.find(x => x.id === ui.planSel), n = p ? punkte(p) : 0;
    return {
      tipp: !p ? 'Punkt antippen oder Pflanze aus der Liste wählen.' : (n > 1 ? 'Punkt ' + ((ui.planIdx || 0) + 1) + ' von ' + n + ': ' : '') + 'Jetzt auf die richtige Stelle im Bild tippen.',
      kn: p ? '<button class="btn sm" data-a="planMehr">' + icon('plus') + 'Noch eine</button>' + (n > 1 ? '<button class="btn sm" data-a="planWeg">Diese entfernen</button><button class="btn sm" data-a="planFertig">Fertig</button>' : '') : ''
    };
  }
  const pinKind = p => /obst/i.test(p.kat || '') ? 'obst' : /staude|gras|halbstrauch/i.test(p.kat || '') ? 'staude' : 'gehoelz';
  function gartenPlan() {
    const img = planImg || 'img/grundstueck.png';
    const pins = planPositions().map(o => '<button class="pin k-' + pinKind(o.p) + (ui.planEdit && o.p.id === ui.planSel && o.i === ui.planIdx ? ' wahl' : '') + '" style="left:' + o.x.toFixed(2) + '%;top:' + o.y.toFixed(2) + '%" data-pid="' + o.p.id + '" data-i="' + o.i + '" ' +
      'data-s="' + esc((plantName(o.p) + ' ' + (o.p.botanisch || '') + ' ' + (o.p.standort || '') + ' ' + (o.p.kat || '')).toLowerCase()) + '" ' +
      (ui.planEdit ? '' : 'data-a="plant" data-id="' + o.p.id + '" ') + 'aria-label="' + esc(plantName(o.p)) + '"><span>' + esc(plantName(o.p)) + '</span></button>').join('');
    const z = ui.planZoom || 1, wahl = ui.planEdit && ui.planSel;
    return '<form class="f" style="margin-bottom:12px" onsubmit="return false"><input type="search" id="planSearch" placeholder="Pflanze suchen, z. B. Lavendel oder Flieder" value="' + esc(ui.planQ || '') + '" aria-label="Pflanze auf dem Plan suchen"></form>' +
      '<div class="pills"><button class="' + (ui.planShow ? 'on' : '') + '" data-a="planShow">Alle Punkte zeigen</button>' +
      '<button class="' + (ui.planEdit ? 'on' : '') + '" data-a="planEdit">' + (ui.planEdit ? 'Fertig mit Verschieben' : 'Positionen anpassen') + '</button>' +
      '<button data-a="planImg">Eigenes Luftbild</button>' + (planImg ?'<button data-a="planImgReset">Standardbild</button>' : '') + '</div>' +
      (ui.planEdit ? '<div class="card planbar"><p class="small" id="planTipp">' + planLeiste().tipp + '</p><div><select id="planSel" aria-label="Pflanze wählen"><option value="">Pflanze wählen …</option>' +
        S.pflanzen.filter(p => p.status === 'gepflanzt').sort((a, b) => plantName(a).localeCompare(plantName(b), 'de')).map(p => '<option value="' + esc(p.id) + '"' + (p.id === wahl ? ' selected' : '') + '>' + esc(plantName(p) + (p.standort ? ' – ' + p.standort : '')) + '</option>').join('') +
        '</select><button class="btn sm" id="planUndo" data-a="planUndo"' + (ui.planUndo ? '' : ' disabled') + '>Zurück</button></div><div id="planKn">' + planLeiste().kn + '</div></div>' : '') +
      '<div class="planrahmen"><div class="zoom"><button data-a="planZ" data-id="1" aria-label="Vergrößern">+</button><span id="planStufe">' + z + '×</span><button data-a="planZ" data-id="-1" aria-label="Verkleinern">−</button></div><div class="planbox' + (z > 1 ? ' gross' : '') + '" id="planbox">' +
      '<div class="plan' + (ui.planShow || ui.planEdit ? ' show' : '') + (ui.planEdit ? ' edit' : '') + (wahl ? ' setzen' : '') + '" style="width:' + z * 100 + '%" id="plan"><img src="' + esc(img) + '" alt="Luftbild des Grundstücks" draggable="false" onerror="this.parentNode.classList.add(\'leer\');this.remove()">' + pins + '</div></div></div>' +
      '<input type="file" id="planFile" hidden>' + // ohne Filter: so bietet das Handy neben der Fotomediathek auch „Dateien“ an
      '<p class="muted small" id="planHint" style="margin:10px 4px">' + (ui.planEdit ? 'Erst die Pflanze wählen, dann auf ihre Stelle tippen – die Position wird sofort gespeichert. Jede Pflanze hat so viele Punkte, wie bei „Anzahl“ steht. Mit + wird das Bild größer, verschieben kannst du es mit dem Finger.'
        : 'Die Pflanzen liegen unsichtbar über dem Bild: Tippe auf eine Stelle oder suche nach einem Namen. Die Startpositionen sind geschätzt – mit „Positionen anpassen“ schiebst du sie zurecht.') + '</p>' +
      '<div class="legend"><span><i class="k-gehoelz"></i>Ziergehölz</span><span><i class="k-obst"></i>Obst & Beeren</span><span><i class="k-staude"></i>Stauden & Gräser</span></div>';
  }
  function planFilter() {
    const q = (ui.planQ || '').trim().toLowerCase(), plan = $('#plan');
    if (!plan) return;
    const arten = new Set();
    plan.querySelectorAll('.pin').forEach(el => { const hit = !!q && el.dataset.s.includes(q); el.classList.toggle('hit', hit); if (hit) arten.add(el.dataset.pid); });
    const n = arten.size;
    plan.classList.toggle('searching', !!q);
    const hint = $('#planHint');
    if (hint && q) hint.textContent = n ? n + (n === 1 ? ' Treffer' : ' Treffer') + ' – auf dem Bild markiert. Antippen öffnet den Steckbrief.' : 'Keine Pflanze gefunden.';
  }

  // ----- Projekte -----
  const PST ={ idee: 'Idee', geplant: 'Geplant', laeuft: 'Läuft', fertig: 'Fertig' };
  const projSum = p => (p.material || []).reduce((s, m) => s + (m.menge || 0) * (m.preis || 0), 0);
  const projPaid = p => (p.material || []).filter(m => m.gekauft).reduce((s, m) => s + (m.menge || 0) * (m.preis || 0), 0);
  const safeUrl = u => /^https?:\/\//i.test(u) ? u : '';
  V.projekte = () => {
    const cards = S.projekte.map(p => {
      const sum = projSum(p), b = p.budget || 0, pct = b ? Math.min(100, sum / b * 100) : 0;
      return '<a class="card proj" href="#/projekt/' + p.id + '"><span class="chip ' + (p.status === 'laeuft' ? 'st-faellig' : p.status === 'fertig' ? 'st-ok' : '') + '">' + PST[p.status] + '</span>' +
        '<h3>' + esc(p.titel) + '</h3><span class="muted small">' + (p.material || []).length + ' Positionen · ' + (p.links || []).length + ' Links</span>' +
        '<div class="progress' + (b && sum > b ? ' over' : '') + '"><i style="width:' + pct + '%"></i></div>' +
        '<span class="small"><b>' + eur(sum) + '</b>' + (b ? ' <span class="muted">von ' + eur(b) + ' Budget</span>' : ' <span class="muted">geplant</span>') + '</span></a>';
    }).join('');
    const total = S.projekte.filter(p => p.status !== 'fertig').reduce((s, p) => s + projSum(p), 0);
    return '<div class="head"><div><h1>Projekte</h1><p>Ideen, Materiallisten, Budget · ' + eur(total) + ' offen geplant</p></div>' +
      '<button class="btn primary" data-a="projNew">' + icon('plus') + 'Projekt</button></div>' +
      (cards ? '<div class="grid">' + cards + '</div>' : '<div class="empty">Noch keine Projekte. Lege dein erstes an – z. B. „Gartenhaus“ oder „Terrassenüberdachung“.</div>');
  };
  V.projekt = id => {
    const p = S.projekte.find(x => x.id === id);
    if (!p) return '<a class="back" href="#/projekte">' + icon('chev') + 'Projekte</a><div class="empty">Projekt nicht gefunden.</div>';
    const sum = projSum(p), paid = projPaid(p), b = p.budget || 0;
    const mat = (p.material || []).map(m => '<div class="row' + (m.gekauft ? ' done' : '') + '"><input class="check" type="checkbox" ' + (m.gekauft ? 'checked' : '') + ' data-c="matCheck" data-id="' + m.id + '" aria-label="gekauft">' +
      '<button class="grow" data-a="matEdit" data-id="' + m.id + '">' + esc(m.name) + '<br><span class="muted small">' + num(m.menge) + ' ' + esc(m.einheit || '') + ' × ' + eur(m.preis) + '</span></button>' +
      '<span class="num">' + eur((m.menge || 0) * (m.preis || 0)) + '</span></div>').join('');
    const links = (p.links || []).map(l => '<div class="row"><span class="grow"><a href="' + esc(safeUrl(l.url)) + '" target="_blank" rel="noopener noreferrer">' + esc(l.titel || l.url) + '</a>' +
      (l.titel ? '<br><span class="muted small">' + esc(l.url.replace(/^https?:\/\//, '').slice(0, 48)) + '</span>' : '') + '</span>' +
      '<button class="x" data-a="linkDel" data-id="' + l.id + '" aria-label="Link löschen">' + icon('x') + '</button></div>').join('');
    return '<a class="back" href="#/projekte">' + icon('chev') + 'Projekte</a>' +
      '<div class="head"><div><span class="chip">' + PST[p.status] + '</span><h1 style="margin-top:6px">' + esc(p.titel) + '</h1></div>' +
      '<button class="btn" data-a="projEdit" data-id="' + p.id + '">' + icon('edit') + 'Bearbeiten</button></div>' +
      '<div class="tiles"><div class="tile"><b>' + eur(sum) + '</b><span>Material geplant</span></div>' +
      '<div class="tile"><b>' + eur(paid) + '</b><span>davon gekauft</span></div>' +
      (b ? '<div class="tile ' + (sum > b ? 'warn' : 'good') + '"><b>' + eur(b - sum) + '</b><span>' + (sum > b ? 'über Budget (' + eur(b) + ')' : 'Rest vom Budget (' + eur(b) + ')') + '</span></div>' : '') + '</div>' +
      (p.notiz ? '<div class="box prose" style="margin-top:16px">' + esc(p.notiz) + '</div>' : '') +
      '<h2 class="sec">Materialliste <span>' + (p.material || []).length + ' Positionen</span></h2><div class="card">' +
      (mat ? '<div class="rows" style="margin-top:0;border-top:0">' + mat + '</div>' : '<p class="muted">Noch kein Material erfasst.</p>') +
      '<p style="margin-top:12px"><button class="btn block" data-a="matNew">' + icon('plus') + 'Position hinzufügen</button></p></div>' +
      '<h2 class="sec">Links & Ideen</h2><div class="card">' +
      (links ? '<div class="rows" style="margin-top:0;border-top:0">' + links + '</div>' : '<p class="muted">Noch keine Links gesammelt.</p>') +
      '<p style="margin-top:12px"><button class="btn block" data-a="linkNew">' + icon('link') + 'Link hinzufügen</button></p></div>';
  };

  V.mehr = () => {
    const kb = Math.round((JSON.stringify(S).length + (planImg ? planImg.length : 0)) / 1024);
    return '<div class="head"><div><h1>Mehr</h1><p>Einstellungen und Datensicherung</p></div></div>' +
      '<div class="card"><form class="f" data-f="settings"><label>Dein Name (für die Begrüßung und das Protokoll)<input name="name" value="' + esc(S.settings.name) + '" autocomplete="given-name"></label>' +
      '<div class="acts"><button class="btn primary">Speichern</button></div></form></div>' +
      syncCard() + wxSettings() +
      '<h2 class="sec">App-Version</h2><div class="card"><p class="muted">Version ' + esc(VERSION) + '. Neue Versionen meldet die App von selbst. Deine Einträge und Fotos bleiben bei einem Update erhalten.</p><p style="margin-top:12px"><button class="btn" data-a="updPruefen">Nach Update suchen</button></p></div>' +
      '<h2 class="sec">Datensicherung</h2><div class="card"><p class="muted">Auf diesem Gerät liegen ' + kb + ' kB Daten und ' + S.log.length + ' Protokolleinträge. Mit einer Sicherungsdatei kannst du sie zusätzlich aufbewahren. Zählerfotos sind nicht in der Datei enthalten.</p>' +
      '<p style="margin-top:12px;display:flex;gap:10px;flex-wrap:wrap"><button class="btn" data-a="export">Sicherung herunterladen</button><button class="btn" data-a="import">Sicherung einspielen</button></p>' +
      '<input type="file" id="importFile" accept="application/json,.json" hidden></div>' +
      '<h2 class="sec">Protokoll</h2><div class="card">' + (S.log.length ? '<div class="rows" style="margin-top:0;border-top:0">' +
        S.log.slice().sort((a, b) => a.datum < b.datum ? 1 : -1).slice(0, 30).map(l => { const t = findTask(l.taskId); return '<div class="row"><span class="grow">' + esc(t ? t.titel : 'Gelöschte Aufgabe') + '<br><span class="muted small">' + fmtDate(l.datum) + (l.wer ? ' · ' + esc(l.wer) : '') + (l.notiz ? ' · ' + esc(l.notiz) : '') + '</span></span></div>'; }).join('') + '</div>'
        : '<p class="muted">Noch nichts protokolliert.</p>') + '</div>' +
      '<h2 class="sec">Zurücksetzen</h2><div class="card"><p class="muted">Löscht alle Einträge und stellt die Startdaten wieder her.</p><p style="margin-top:12px"><button class="btn danger" data-a="reset">Alles zurücksetzen</button></p></div>';
  };

  // ----- Wetter & Frostwarnung -----
  // Aktuelle Temperatur: zuerst die eigene Wetterstation (kommt über Home Assistant in den Haushalt), sonst der Wetterdienst.
  // Die Vorhersage für die nächsten Nächte kommt immer vom Wetterdienst (Open-Meteo, kostenlos, ohne Anmeldung).
  const KEY_WX = 'hausmeister.wx', KEY_ST = 'hausmeister.station';
  let wxBusy = false, ortHits = null, station = null;
  try { station = JSON.parse(lsGet(KEY_ST)); } catch (e) { /* keine */ }
  const ort = () => S.meta.find(x => x.id === 'ort');
  const grad = v => num(v, 1) + ' °C';
  const stationOk = () => !!station && isNum(station.t) && isNum(station.ts) && Date.now() - station.ts * 1000 < 2 * 3600e3;
  // Wettercode des Wetterdienstes (WMO) -> Symbol und Beschreibung
  function wxSym(c) {
    if (!isNum(c)) return null;
    return c === 0 ? ['☀️', 'sonnig'] : c === 1 ? ['🌤️', 'überwiegend sonnig'] : c === 2 ? ['⛅', 'wolkig'] : c === 3 ? ['☁️', 'bedeckt'] :
      c <= 48 ? ['🌫️', 'Nebel'] : c <= 57 ? ['🌦️', 'Nieselregen'] : c <= 67 ? ['🌧️', 'Regen'] : c <= 77 ? ['🌨️', 'Schnee'] :
      c <= 82 ? ['🌦️', 'Regenschauer'] : c <= 86 ? ['🌨️', 'Schneeschauer'] : ['⛈️', 'Gewitter'];
  }
  function wxData() { try { const c = JSON.parse(lsGet(KEY_WX)), o = ort(); return c && o && c.lat === o.lat && c.lon === o.lon ? c : null; } catch (e) { return null; } }
  async function wxLoad(force) {
    const o = ort();
    if (!o || wxBusy) return;
    const c = wxData();
    if (force !== true && c && c.d && c.d.weather_code && Date.now() - c.t < 3600e3) return;
    wxBusy = true;
    try {
      const j = await fetch('https://api.open-meteo.com/v1/forecast?latitude=' + o.lat + '&longitude=' + o.lon + '&timezone=Europe%2FBerlin&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_min,temperature_2m_max,precipitation_sum&forecast_days=4').then(r => r.json());
      if (j && j.daily && Array.isArray(j.daily.temperature_2m_min)) {
        lsSet(KEY_WX, JSON.stringify({ t: Date.now(), lat: o.lat, lon: o.lon, cur: j.current ? j.current.temperature_2m : null, code: j.current ? j.current.weather_code : null, d: j.daily }));
        if (route().name === 'heute') render(true);
      }
    } catch (e) { /* ohne Netz: später erneut */ } finally { wxBusy = false; }
  }
  function wxCard() {
    const o = ort(), c = wxData(), stOk = stationOk();
    if (!o && !stOk) return '<h2 class="sec">Frostwarnung</h2><div class="card"><p class="muted">Gib unter „Mehr“ euren Ort an – dann warnt die App vor Frost und erinnert bei Hitze ans Gießen.</p><p style="margin-top:10px"><a class="btn sm" href="#/mehr">Ort einstellen</a></p></div>';
    if (o && (!c || !c.d.weather_code || Date.now() - c.t > 3600e3)) setTimeout(wxLoad, 300);
    const cur = stOk ? station.t : c && isNum(c.cur) ? c.cur : null;
    const d = c && c.d, m = new Date().getMonth() + 1, tips = [];
    const mins = d ? d.temperature_2m_min.slice(0, 3) : [], maxs = d ? (d.temperature_2m_max || []).slice(0, 3) : [];
    let minN = null, minTag = 0;
    mins.forEach((v, i) => { if (isNum(v) && (minN == null || v < minN)) { minN = v; minTag = i; } });
    const tag = ['heute', 'morgen', 'übermorgen'][minTag];
    const frostJetzt = cur != null && cur <= 0, frostBald = minN != null && minN <= 0;
    let level = '';
    if (frostJetzt || frostBald) {
      level = 'frost';
      tips.push(frostJetzt ? 'Es friert gerade (' + grad(cur) + ').' + (frostBald ? ' Tiefstwert ' + tag + ': ' + grad(minN) + '.' : '') : 'Frost angesagt: ' + tag + ' bis ' + grad(minN) + '.');
      if (m >= 4 && m <= 5) tips.push('Spätfrost: Obstblüte und frisch Gepflanztes über Nacht mit Vlies abdecken, Kübelpflanzen an die Hauswand stellen.');
      else if (m >= 9 && m <= 11) tips.push('Außenwasserhahn absperren und entleeren, Gartenschlauch leeren, Kübelpflanzen einräumen oder einpacken.');
      else if (m >= 6 && m <= 8) tips.push('Empfindliche Pflanzen über Nacht abdecken.');
      else tips.push('Außenwasser abgesperrt und entleert? Immergrüne an frostfreien Tagen gießen, Streugut bereithalten.');
    } else if ((minN != null && minN <= 3) || (cur != null && cur <= 3)) {
      level = 'boden';
      tips.push(minN != null && minN <= 3 ? 'Bodenfrost möglich: ' + tag + ' bis ' + grad(minN) + '. Empfindliche Pflanzen abdecken.' : 'Nur noch ' + grad(cur) + ' – Bodenfrost möglich.');
    }
    const hot = maxs.filter(isNum), regen = d && d.precipitation_sum ? d.precipitation_sum.slice(0, 3).filter(isNum).reduce((a, b) => a + b, 0) : null;
    if (hot.length && Math.max.apply(null, hot) >= 30 && regen != null && regen < 2) {
      level = level || 'hitze';
      tips.push('Hitze bis ' + grad(Math.max.apply(null, hot)) + ' ohne nennenswerten Regen: morgens oder abends durchdringend gießen, Rasen nicht zu kurz mähen.');
    }
    const alt = stOk ? Math.max(0, Math.round((Date.now() - station.ts * 1000) / 60000)) : null;
    const quelle = stOk ? 'eigene Wetterstation · ' + (alt < 2 ? 'gerade eben' : 'vor ' + alt + ' Min.') : o ? 'Wetterdienst für ' + esc(o.n) : '';
    const codes = d && d.weather_code || [], mm = d && d.precipitation_sum || [];
    const tage = mins.map((v, i) => isNum(v) ? '<div><span class="muted small">' + ['Heute', 'Morgen', 'Übermorgen'][i] + '</span>' +
      (wxSym(codes[i]) ? '<span class="wx-sym" role="img" aria-label="' + wxSym(codes[i])[1] + '" title="' + wxSym(codes[i])[1] + '">' + wxSym(codes[i])[0] + '</span>' : '') +
      '<b class="' + (v <= 0 ? 'kalt' : '') + '">' + num(v, 0) + '°</b><span class="muted small">bis ' + (isNum(maxs[i]) ? num(maxs[i], 0) + '°' : '–') + '</span>' +
      '<span class="muted small">' + (isNum(mm[i]) && mm[i] >= 0.5 ? num(mm[i], 0) + ' mm' : 'trocken') + '</span></div>' : '').join('');
    const jetzt = stOk && station.regen ? ['🌧️', 'Regen'] : wxSym(c && c.code);
    return '<h2 class="sec">Wetter</h2><div class="card wx ' + level + '"><div class="wx-top">' + (jetzt ? '<span class="wx-sym gross" role="img" aria-label="' + jetzt[1] + '" title="' + jetzt[1] + '">' + jetzt[0] + '</span>' : '') + '<div class="wx-cur">' + (cur != null ? grad(cur) : '–') + '</div><div class="muted small">Außentemperatur<br>' + quelle + '</div></div>' +
      (tage ? '<div class="wx-tage">' + tage + '</div>' : o ? '<p class="muted small" style="margin-top:8px">Vorhersage wird geladen …</p>' : '<p class="muted small" style="margin-top:8px">Für die Vorhersage der nächsten Nächte bitte unter „Mehr“ den Ort angeben.</p>') +
      (stOk ? wxStation() : '') +
      tips.map((t, i) => '<p class="wx-tip' + (i === 0 ? ' erste' : '') + '">' + esc(t) + '</p>').join('') + '</div>';
  }
  // Kurzprognose aus der eigenen Station: Text von Home Assistant, sonst Barometer-Regel aus der Druckänderung (hPa je Stunde).
  function wxStation() {
    const s = station, dt = s.dt;
    const regel = !isNum(dt) ? '' : dt <= -1.5 ? 'Luftdruck fällt stark – Sturm oder kräftiger Regen möglich' : dt <= -0.5 ? 'Luftdruck fällt – es wird unbeständiger' :
      dt >= 1.5 ? 'Luftdruck steigt stark – rasche Besserung, oft windig' : dt >= 0.5 ? 'Luftdruck steigt – es wird freundlicher' : 'Luftdruck stabil – das Wetter bleibt, wie es ist';
    const text = s.tend || regel;
    const pfeil = !isNum(dt) ? '' : dt <= -0.5 ? ' ↓' : dt >= 0.5 ? ' ↑' : ' →';
    const werte = [
      s.regen ? 'es regnet' : '',
      isNum(s.wind) ? 'Wind ' + num(s.wind, 0) + ' km/h' + (isNum(s.boen) ? ', Böen ' + num(s.boen, 0) : '') : '',
      isNum(s.feuchte) ? 'Luftfeuchte ' + num(s.feuchte, 0) + ' %' : '',
      isNum(s.druck) ? num(s.druck, 0) + ' hPa' + pfeil : ''
    ].filter(Boolean).join(' · ');
    if (!text && !werte) return '';
    return '<div class="wx-st"><span class="muted small">Nächste Stunden laut eigener Station</span>' + (text ? '<b>' + esc(text) + '</b>' : '') + (werte ? '<span class="muted small">' + esc(werte) + '</span>' : '') + '</div>';
  }
  function wxSettings() {
    const o = ort(), stOk = stationOk();
    return '<h2 class="sec">Frostwarnung</h2><div class="card">' +
      (o ? '<p>Ort: <b>' + esc(o.n) + '</b></p><p class="muted small" style="margin-top:6px">Die Vorhersage kommt vom freien Wetterdienst Open-Meteo. Dorthin wird nur die ungefähre Lage (auf etwa 1 km gerundet) geschickt.</p><p style="margin-top:10px"><button class="btn sm" data-a="ortReset">Ort ändern</button></p>'
        : '<form class="f" data-f="ort"><label>Euer Ort (für die Frost- und Hitzewarnung)<input name="q" placeholder="Ort oder Postleitzahl" maxlength="40" required></label><div class="acts"><button class="btn primary">Suchen</button></div></form>' +
          (ortHits ? (ortHits.length ? '<div class="pills" style="margin-top:10px">' + ortHits.map((h, i) => '<button data-a="ortPick" data-id="' + i + '">' + esc(h.name + (h.admin1 ? ', ' + h.admin1 : '') + (h.country_code && h.country_code !== 'DE' ? ' (' + h.country_code + ')' : '')) + '</button>').join('') + '</div>' : '<p class="muted small" style="margin-top:10px">Nichts gefunden.</p>') : '') +
          '<p class="muted small" style="margin-top:10px">Die Suche und die Vorhersage laufen über den freien Wetterdienst Open-Meteo, bei Postleitzahlen notfalls über das freie Verzeichnis zippopotam.us. Der Ort wird im Haushalt gespeichert, nicht im öffentlichen Code.</p>') +
      '<p class="muted small" style="margin-top:10px">' + (stOk ? 'Die eigene Wetterstation liefert Daten: ' + grad(station.t) + '.' : 'Keine eigene Wetterstation verbunden – die aktuelle Temperatur kommt vom Wetterdienst.') + '</p></div>';
  }

  // ----- Notfall-Karte -----
  const telNr = t => String(t || '').replace(/[^\d+]/g, '');
  const NF_ORTE = ['Hauptwasserhahn', 'Sicherungskasten', 'Heizungs-Notschalter', 'Gas-Absperrhahn', 'Feuerlöscher'];
  const NF_KONTAKTE = ['Installateur (Wasser)', 'Elektriker', 'Heizungsbauer', 'Störung Strom / Wasser', 'Versicherung'];
  V.notfall = () => {
    const orte = S.notfall.filter(n => n.art !== 'kontakt'), kont = S.notfall.filter(n => n.art === 'kontakt');
    const vor = (list, have, art) => { const f = list.filter(t => !have.some(o => o.titel === t)); return f.length ? '<div class="pills" style="margin-top:10px">' + f.map(t => '<button data-a="nfNew" data-id="' + art + '" data-t="' + esc(t) + '">+ ' + esc(t) + '</button>').join('') + '</div>' : ''; };
    return '<a class="back" href="#/heute">' + icon('chev') + 'Heute</a>' +
      '<div class="head"><div><h1>Notfall</h1><p>Was ist wo – und wen rufe ich an?</p></div></div>' +
      '<div class="tiles"><a class="tile sos" href="tel:112"><b>112</b><span>Feuerwehr · Rettungsdienst</span></a><a class="tile" href="tel:110"><b>110</b><span>Polizei</span></a></div>' +
      '<h2 class="sec">Absperren & Abschalten</h2>' +
      (orte.length ? '<div class="grid">' + orte.map(n => '<div class="card nf"><div class="nf-top"><b>' + esc(n.titel) + '</b><button class="x" data-a="nf" data-id="' + esc(n.id) + '" aria-label="Bearbeiten">' + icon('edit') + '</button></div>' +
        (n.text ? '<p class="prose">' + esc(n.text) + '</p>' : '') +
        (n.foto ? '<button class="nf-foto" data-a="bild" data-id="' + esc(n.foto) + '" data-t="' + esc(n.titel) + '"><img data-foto="' + esc(n.foto) + '" alt="Foto: ' + esc(n.titel) + '"></button>' : '') + '</div>').join('') + '</div>'
        : '<div class="empty">Noch nichts eingetragen. Geh einmal mit dem Handy durchs Haus und halte fest, wo Wasser, Strom und Heizung abgestellt werden – am besten mit Foto.</div>') +
      vor(NF_ORTE, orte, 'ort') +
      '<p style="margin-top:12px"><button class="btn block" data-a="nfNew" data-id="ort">' + icon('plus') + 'Eintrag hinzufügen</button></p>' +
      '<h2 class="sec">Wichtige Nummern</h2>' +
      (kont.length ? '<div class="card"><div class="rows" style="margin-top:0;border-top:0">' + kont.map(n => '<div class="row"><button class="grow" data-a="nf" data-id="' + esc(n.id) + '"><b>' + esc(n.titel) + '</b><br><span class="muted small">' + esc([n.tel, n.text].filter(Boolean).join(' · ')) + '</span></button>' +
        (telNr(n.tel) ? '<a class="btn sm primary" href="tel:' + telNr(n.tel) + '">Anrufen</a>' : '') + '</div>').join('') + '</div></div>'
        : '<div class="empty">Noch keine Nummern hinterlegt.</div>') +
      vor(NF_KONTAKTE, kont, 'kontakt') +
      '<p style="margin-top:12px"><button class="btn block" data-a="nfNew" data-id="kontakt">' + icon('plus') + 'Nummer hinzufügen</button></p>';
  };
  function nfForm(n, art, titel) {
    art = n ? n.art : art;
    ui.ctx = { nfId: n ? n.id : null, nfArt: art };
    formSheet(n ? 'Eintrag bearbeiten' : art === 'kontakt' ? 'Neue Nummer' : 'Neuer Eintrag', 'nf', art === 'kontakt' ? [
      { name: 'titel', label: 'Wer?', value: n ? n.titel : titel, required: true, ph: 'z. B. Installateur' },
      { name: 'tel', label: 'Telefonnummer', type: 'tel', value: n && n.tel, required: true },
      { name: 'text', label: 'Notiz (Name, Kundennummer, Zeiten)', value: n && n.text }
    ] : [
      { name: 'titel', label: 'Was?', value: n ? n.titel : titel, required: true, ph: 'z. B. Hauptwasserhahn' },
      { name: 'text', label: 'Wo genau – und was ist zu tun?', type: 'textarea', value: n && n.text },
      { name: 'foto', label: n && n.foto ? 'Foto ersetzen (optional)' : 'Foto (optional)', type: 'foto' }
    ], { del: n ? 'nfDel' : null });
  }

  // ----- Gerätepass -----
  const garantieTage = g => isDate(g.garantie) ? days(today(), parse(g.garantie)) : null;
  function hausGeraete() {
    const list = S.geraete.slice().sort((a, b) => a.name.localeCompare(b.name, 'de'));
    return (list.length ? '<div class="grid">' + list.map(g => {
      const gt = garantieTage(g);
      return '<button class="card ger" data-a="ger" data-id="' + esc(g.id) + '"><b>' + esc(g.name) + '</b>' +
        '<span class="muted small">' + esc([g.hersteller, g.modell].filter(Boolean).join(' ') || 'Modell nicht hinterlegt') + (g.ort ? ' · ' + esc(g.ort) : '') + '</span>' +
        (gt != null ? '<span><span class="chip ' + (gt < 0 ? '' : gt <= 60 ? 'st-bald' : 'green') + '">' + (gt < 0 ? 'Garantie abgelaufen' : 'Garantie bis ' + fmtDate(g.garantie)) + '</span></span>' : '') + '</button>';
    }).join('') + '</div>'
      : '<div class="empty">Noch keine Geräte. Hier stehen Modell, Seriennummer, Garantie und das passende Verbrauchsmaterial – griffbereit, wenn etwas kaputtgeht oder ein Filter bestellt werden muss.</div>') +
      '<p style="margin-top:12px"><button class="btn block" data-a="gerImport">Geräteliste importieren (.json)</button></p><input type="file" id="gerFile" accept="application/json,.json" hidden>';
  }
  function gerSheet(id) {
    const g = S.geraete.find(x => x.id === id); if (!g) return;
    ui.ctx = { gerId: id };
    const gt = garantieTage(g), tasks = S.tasks.filter(t => t.geraetId === id);
    const zeile = (l, v) => v ? '<div class="row"><span class="muted" style="min-width:110px">' + l + '</span><span class="grow">' + esc(v) + '</span></div>' : '';
    openSheet(g.name,
      '<div class="rows" style="margin-top:0">' + zeile('Hersteller', g.hersteller) + zeile('Modell', g.modell) + zeile('Seriennr.', g.serie) + zeile('Standort', g.ort) +
      zeile('Gekauft', isDate(g.kauf) ? fmtDate(g.kauf) : '') + zeile('Garantie', isDate(g.garantie) ? 'bis ' + fmtDate(g.garantie) + (gt < 0 ? ' (abgelaufen)' : gt <= 60 ? ' (noch ' + gt + ' Tage)' : '') : '') + '</div>' +
      (g.verbrauch ? '<div class="box"><h4>Verbrauchsmaterial</h4><p class="prose">' + esc(g.verbrauch) + '</p></div>' : '') +
      (g.notiz ? '<div class="box"><h4>Notiz</h4><p class="prose">' + esc(g.notiz) + '</p></div>' : '') +
      (g.foto ? '<p class="foto-gross"><img data-foto="' + esc(g.foto) + '" alt="Foto: ' + esc(g.name) + '"></p>' : '') +
      dateienBox(g) +
      (tasks.length ? '<h2 class="sec" style="margin-left:0">Wartung dazu</h2><div class="stack">' + tasks.map(t => taskCard(t)).join('') + '</div>' : '') +
      '<p style="margin-top:16px;display:flex;gap:10px">' + (safeUrl(g.link || '') ? '<a class="btn" style="flex:1" href="' + esc(g.link) + '" target="_blank" rel="noopener noreferrer">' + icon('link') + 'Anleitung</a>' : '') +
      '<button class="btn" style="flex:1" data-a="gerEdit">' + icon('edit') + 'Bearbeiten</button></p>');
    hydrateFotos();
  }
  // ----- Dateien am Gerät (Rechnung, Handbuch): PDF und Bilder. Der Inhalt liegt wie die Fotos in der Browser-Datenbank. -----
  const DATEI_MAX = 5 * 1024 * 1024, DATEI_ANZAHL = 20;
  const groesse = b => b >= 1048576 ? num(b / 1048576, 1) + ' MB' : Math.max(1, Math.round(b / 1024)) + ' kB';
  const leseDatei = file => new Promise((res, rej) => { const rd = new FileReader(); rd.onload = () => res(rd.result); rd.onerror = () => rej(rd.error); rd.readAsDataURL(file); });
  function dateienBox(g) {
    const l = g.dateien || [];
    return '<h2 class="sec" style="margin-left:0">Dateien' + (l.length ? ' <span>' + l.length + '</span>' : '') + '</h2>' +
      (l.length ? '<div class="card klist">' + l.map(d => '<button class="krow" data-a="datei" data-g="' + esc(g.id) + '" data-id="' + esc(d.id) + '">' + icon(d.typ === 'pdf' ? 'datei' : 'foto') + '<span class="grow">' + esc(d.name) + '</span><span class="muted small">' + groesse(d.b) + '</span></button>').join('') + '</div>'
        : '<p class="muted small">Rechnung, Garantieschein oder Handbuch als PDF oder Foto ablegen.</p>') +
      fotoKnoepfe('#datFile', 'Dateien hinzufügen', 'plus') + '<input type="file" id="datFile" accept="application/pdf,.pdf,image/*" multiple hidden>';
  }
  async function dateienDazu(gid, files) {
    let ok = 0; const fehler = [];
    toast(files.length > 1 ? 'Dateien werden gespeichert …' : 'Datei wird gespeichert …');
    for (const file of files) {
      const g = S.geraete.find(x => x.id === gid); if (!g) return;
      const name = (file.name || 'Datei').slice(0, 100), pdf = file.type === 'application/pdf' || /\.pdf$/i.test(name);
      if ((g.dateien || []).length >= DATEI_ANZAHL) { fehler.push(name + ': höchstens ' + DATEI_ANZAHL + ' Dateien je Gerät'); continue; }
      if (!pdf && !/^image\//.test(file.type)) { fehler.push(name + ': nur PDF und Bilder möglich'); continue; }
      if (pdf && file.size > DATEI_MAX) { fehler.push(name + ': ' + groesse(file.size) + ' ist zu groß (höchstens 5 MB). Trage stattdessen unter „Bearbeiten“ den Link zur Anleitung ein'); continue; }
      try {
        if (pdf && !(await file.slice(0, 1024).text()).includes('%PDF')) { fehler.push(name + ': das ist keine gültige PDF-Datei'); continue; }
        const data = pdf ? 'data:application/pdf;base64,' + (await leseDatei(file)).split(',')[1] : await scaleImage(file, 1800, 0.75);
        const id = gid + '_' + uid();
        await blobs.put(id, data);
        const ziel = S.geraete.find(x => x.id === gid); // kann sich durch den Abgleich inzwischen erneuert haben
        if (!ziel) { blobs.del(id); return; }
        ziel.dateien = (ziel.dateien || []).concat({ id, name, typ: pdf ? 'pdf' : 'bild', b: pdf ? file.size : Math.round(data.length * 0.75) });
        save(); ok++;
        if (window.HMSync) window.HMSync.queueBlob(id);
      } catch (err) { fehler.push(name + ': ' + (err && err.message === 'gross' ? 'Bild ist zu groß' : 'konnte nicht gespeichert werden')); }
    }
    if ($('#sheet').open && ui.ctx && ui.ctx.gerId === gid && $('#datFile')) gerSheet(gid);
    if (fehler.length) toast((ok ? ok + ' gespeichert. ' : '') + 'Nicht gespeichert – ' + fehler.join('; '), true);
    else toast(ok === 1 ? 'Datei gespeichert' : ok + ' Dateien gespeichert');
  }
  let dateiUrl = null;
  async function dateiSheet(gid, id) {
    const g = S.geraete.find(x => x.id === gid), d = g && (g.dateien || []).find(x => x.id === id); if (!d) return;
    const fuss = '<p style="margin-top:16px;display:flex;gap:10px;flex-wrap:wrap"><button class="btn" data-a="ger" data-id="' + esc(gid) + '">Zurück zum Gerät</button><button class="btn" data-a="dateiName">Umbenennen</button><button class="btn danger" data-a="dateiDel">Löschen</button></p>';
    ui.ctx = { dGer: gid, dId: id };
    openSheet(d.name, '<div id="datInhalt"><p class="muted">Wird geladen …</p></div>' + fuss);
    const data = await blobs.get(id), ziel = $('#datInhalt');
    if (!ziel || !ui.ctx || ui.ctx.dId !== id) return; // inzwischen etwas anderes geöffnet
    const m = /^data:(application\/pdf|image\/jpeg);base64,/.exec(data || ''); // nur diese Arten öffnen, nie HTML o. Ä.
    if (!m) { ziel.innerHTML = '<p class="muted">Diese Datei ist auf diesem Gerät noch nicht verfügbar. Prüfe die Internetverbindung; eventuell lädt das andere Gerät sie noch hoch.</p>'; return; }
    const roh = atob(data.slice(m[0].length)), bytes = new Uint8Array(roh.length);
    for (let i = 0; i < roh.length; i++) bytes[i] = roh.charCodeAt(i);
    if (dateiUrl) URL.revokeObjectURL(dateiUrl);
    dateiUrl = URL.createObjectURL(new Blob([bytes], { type: m[1] }));
    const pdf = m[1] === 'application/pdf', dn = pdf ? (/\.pdf$/i.test(d.name) ? d.name : d.name + '.pdf') : d.name.replace(/\.[a-z0-9]{2,5}$/i, '') + '.jpg';
    ziel.innerHTML = (pdf ? '<p class="muted">PDF · ' + groesse(d.b) + '</p>' : '<p class="foto-gross"><img src="' + dateiUrl + '" alt="' + esc(d.name) + '"></p>') +
      '<p style="margin-top:12px;display:flex;gap:10px;flex-wrap:wrap"><a class="btn primary" style="text-decoration:none" href="' + dateiUrl + '" target="_blank" rel="noopener">Öffnen</a><a class="btn" style="text-decoration:none" href="' + dateiUrl + '" download="' + esc(dn) + '">Herunterladen</a></p>';
  }
  function gerForm(g) {
    ui.ctx = { gerId: g ? g.id : null };
    const orte = [...new Set(S.geraete.map(x => x.ort).filter(Boolean))];
    formSheet(g ? 'Gerät bearbeiten' : 'Neues Gerät', 'ger', [
      { name: 'name', label: 'Bezeichnung', value: g && g.name, required: true, ph: 'z. B. Lüftungsanlage' },
      [{ name: 'hersteller', label: 'Hersteller', value: g && g.hersteller }, { name: 'modell', label: 'Modell', value: g && g.modell }],
      [{ name: 'serie', label: 'Seriennummer', value: g && g.serie }, { name: 'ort', label: 'Standort', value: g && g.ort, list: orte }],
      [{ name: 'kauf', label: 'Gekauft am', type: 'date', value: g && g.kauf }, { name: 'garantie', label: 'Garantie bis', type: 'date', value: g && g.garantie }],
      { name: 'verbrauch', label: 'Verbrauchsmaterial (Filtertyp, Ersatzteile)', type: 'textarea', value: g && g.verbrauch },
      { name: 'link', label: 'Anleitung (Link)', type: 'url', value: g && g.link, ph: 'https://…' },
      { name: 'notiz', label: 'Notiz', type: 'textarea', value: g && g.notiz },
      { name: 'foto', label: g && g.foto ? 'Foto ersetzen (optional)' : 'Foto vom Typenschild (optional)', type: 'foto' }
    ], { del: g ? 'gerDel' : null });
  }
  // Foto aus einem Formular verkleinern, ablegen und am Eintrag vermerken; danach geht es mit fertig() weiter.
  function withFoto(fd, item, fertig) {
    const file = fd.get('foto');
    if (!file || !file.size) { fertig(); return; }
    const bid = item.id + '_' + Date.now().toString(36);
    scaleImage(file, 1280, 0.7).then(data => blobs.put(bid, data)).then(() => {
      if (item.foto) dropFoto(item.foto);
      item.foto = bid; fertig();
      if (window.HMSync) window.HMSync.queueBlob(bid);
    }).catch(err => { toast((err && err.message === 'gross' ? imgError(err) : 'Das Foto konnte nicht gespeichert werden') + ' – der Eintrag wurde ohne Foto gespeichert', true); fertig(); });
  }

  // ----- Gemeinsam nutzen (Abgleich im Haushalt) -----
  const codeText = c => (c.match(/.{1,5}/g) || []).join('-');
  function syncCard() {
    const y = window.HMSync;
    if (!y || y.status === 'unconfigured') return '';
    const stTxt = { connecting: 'Verbinde …', live: 'Verbunden ✓', error: 'Gerade keine Verbindung – Änderungen werden beim nächsten Mal abgeglichen', ready: 'Nicht verbunden', off: 'Nicht verbunden' }[y.status] || '';
    if (y.code) return '<h2 class="sec">Gemeinsam nutzen</h2><div class="card"><p><span class="chip ' + (y.status === 'live' ? 'green' : '') + '">' + stTxt + '</span></p>' +
      '<p class="muted" style="margin-top:10px">Dieses Gerät gehört zu einem Haushalt. Alle Geräte mit diesem Code sehen dieselben Aufgaben, Zählerstände, Reparaturen, Pflanzen und Projekte.</p>' +
      '<p class="code">' + esc(codeText(y.code)) + '</p>' +
      '<p class="muted small">Der Code ist wie ein Schlüssel: Wer ihn kennt, kann eure Daten lesen und ändern. Gib ihn nur im Haushalt weiter.</p>' +
      '<p style="margin-top:12px;display:flex;gap:10px;flex-wrap:wrap"><button class="btn primary" data-a="syncShare">Einladung teilen</button><button class="btn" data-a="syncLeave">Verbindung trennen</button></p></div>';
    return '<h2 class="sec">Gemeinsam nutzen</h2><div class="card"><p class="muted">Verbinde mehrere Handys oder den Computer zu einem Haushalt. Dann gleichen sich alle Einträge automatisch ab. Für einen zweiten Haushalt (z. B. die Eltern) erstellt ihr dort einen eigenen Code.</p>' +
      '<p style="margin-top:12px;display:flex;gap:10px;flex-wrap:wrap"><button class="btn primary" data-a="syncCreate">Haushalt erstellen</button><button class="btn" data-a="syncJoin">Mit Code verbinden</button></p></div>';
  }
  // Vor dem Verbinden: Fotos und Luftbild dieses Geräts zum Hochladen vormerken.
  function prepSync() {
    const y = window.HMSync;
    if (planImg && !planMeta()) { const t = Date.now(); S.meta.push({ id: 'plan', t }); lsSet(KEY_IMGT, String(t)); saveLocal(); }
    if (planImg) y.queueBlob('plan');
    S.ablesungen.forEach(a => { if (a.foto) y.queueBlob(a.id); });
    S.notfall.concat(S.geraete).forEach(x => { if (x.foto) y.queueBlob(x.foto); (x.dateien || []).forEach(d => y.queueBlob(d.id)); });
    S.pflanzen.forEach(p => (p.fotos || []).forEach(f => { y.queueBlob(f.id + '_t'); y.queueBlob(f.id); }));
  }
  function joinCode(raw) {
    const code = String(raw || '').toLowerCase().replace(/[^a-z0-9]/g, ''), y = window.HMSync;
    if (!y) return;
    if (code.length < 15) { toast('Der Code ist zu kurz – er hat 15 Zeichen', true); return; }
    if (y.code === code) { toast('Dieses Gerät ist schon mit dem Haushalt verbunden'); return; }
    if (!confirm('Dieses Gerät mit dem Haushalt verbinden?\n\nDie Einträge hier werden mit denen des Haushalts zusammengeführt. Wo beide etwas anderes haben, gilt der Stand des Haushalts.')) return;
    prepSync(); y.join(code); closeSheet();
  }
  function checkJoinLink() {
    const m = location.hash.match(/^#haushalt=([a-z0-9-]{15,60})$/i);
    if (!m) return;
    history.replaceState(null, '', location.pathname + location.search + '#/mehr');
    render();
    setTimeout(() => joinCode(m[1]), 50);
  }
  // Fotos nachladen, sobald die Ansicht steht.
  // Beispielfotos liegen in Paketen: eines mit allen kleinen Bildern für die Liste, die großen zu je acht
  const bspPakete = {};
  function bspLaden(paket) {
    return bspPakete[paket] || (bspPakete[paket] = fetch('img/pflanzen-' + paket + '.json?v=' + window.PFLANZENBILDER_V).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .catch(err => { delete bspPakete[paket]; throw err; }));
  }
  function hydrateFotos() {
    document.querySelectorAll('img[data-bsp]:not([src])').forEach(el => {
      bspLaden(el.dataset.paket || 'klein').then(d => { if (d[el.dataset.bsp]) el.src = 'data:image/jpeg;base64,' + d[el.dataset.bsp]; else el.style.display = 'none'; }).catch(() => { el.style.display = 'none'; });
    });
    document.querySelectorAll('img[data-foto]:not([src])').forEach(el => {
      blobs.get(el.dataset.foto).then(v => { if (v) el.src = v; else el.closest('button, p').classList.add('fehlt'); }).catch(() => {});
    });
  }

  // ---------- Navigation / Rendern ----------
  const NAV = [['heute', 'Heute'], ['haus', 'Haus'], ['garten', 'Garten'], ['kalender', 'Kalender'], ['projekte', 'Projekte'], ['mehr', 'Mehr']];
  function route() {
    const p = location.hash.replace(/^#\/?/, '').split('/');
    if (p[0] === 'zaehler') { p[0] = 'haus'; ui.hausTab = 'zaehler'; } // frühere Adresse
    let arg = null;
    try { arg = p[1] ? decodeURIComponent(p[1]) : null; } catch (e) { /* kaputte Adresse */ }
    return { name: V[p[0]] ? p[0] : 'heute', arg };
  }
  function render(keepScroll) {
    const r = route(), y = window.scrollY;
    let n = 0, html;
    try { n = openCount(); html = V[r.name](r.arg); }
    catch (err) {
      console.error(err);
      html = '<div class="head"><div><h1>Anzeige-Fehler</h1><p>Diese Ansicht konnte nicht aufgebaut werden.</p></div></div>' +
        '<div class="card"><p class="muted">Deine Daten sind noch da. Lade am besten zuerst eine Sicherung herunter. Tritt der Fehler immer wieder auf, stellt „Alles zurücksetzen“ die Startdaten wieder her.</p>' +
        '<p style="margin-top:12px;display:flex;gap:10px;flex-wrap:wrap"><button class="btn" data-a="export">Sicherung herunterladen</button><button class="btn danger" data-a="reset">Alles zurücksetzen</button></p>' +
        '<p class="muted small" style="margin-top:10px">' + esc(err && err.message) + '</p></div>';
    }
    const active = r.name === 'projekt' ? 'projekte' : r.name === 'notfall' ? 'heute' : r.name;
    $('#nav').innerHTML = '<div class="brand"><img src="icon.svg" alt="">Hausmeister</div>' + NAV.map(x =>
      '<a href="#/' + x[0] + '" class="' + (active === x[0] ? 'on' : '') + '"' + (active === x[0] ? ' aria-current="page"' : '') + '>' + icon(x[0]) + '<span>' + x[1] + '</span>' +
      (x[0] === 'heute' && n ? '<span class="badge">' + n + '</span>' : '') + '</a>').join('');
    $('#view').innerHTML = html;
    window.scrollTo(0, keepScroll ? y : 0);
    planFilter();
    const pb = $('#planbox'); if (pb && ui.planPos) { pb.scrollLeft = ui.planPos[0]; pb.scrollTop = ui.planPos[1]; }
    hydrateFotos();
    const on = document.querySelector('.tabs .on'); // aktiven Reiter sichtbar halten, falls die Leiste scrollt
    if (on && on.parentNode.scrollWidth > on.parentNode.clientWidth) on.parentNode.scrollLeft = on.offsetLeft - 40;
  }
  // Wichtige Meldungen (z. B. Speicherfehler) bleiben stehen und werden nicht von Erfolgsmeldungen überschrieben.
  function toast(msg, wichtig) {
    if (!wichtig && toast.lock > Date.now()) return;
    if (wichtig) toast.lock = Date.now() + 6000;
    const t = $('#toast'); t.textContent = msg; t.classList.add('on');
    clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), wichtig ? 6000 : 2400);
  }

  // ---------- Sheet & Formulare ----------
  const sheet = $('#sheet');
  function openSheet(title, html) {
    sheet.innerHTML = '<div class="sheet-in"><div class="sheet-head"><h2>' + esc(title) + '</h2><button class="x" data-a="close" aria-label="Schließen">' + icon('x') + '</button></div>' + html + '</div>';
    if (!sheet.open) sheet.showModal();
    sheet.querySelector('.sheet-in').scrollTop = 0;
  }
  const closeSheet = () => { if (sheet.open) sheet.close(); };
  sheet.addEventListener('click', e => { if (e.target === sheet) closeSheet(); });

  // Foto direkt mit der Kamera aufnehmen oder ein vorhandenes wählen (am PC gibt es nur die Auswahl)
  const MIT_KAMERA = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 0 && matchMedia('(pointer: coarse)').matches);
  const fotoKnoepfe = (ziel, galerie, ic) => '<div class="fotokn">' + (MIT_KAMERA ? '<button type="button" class="btn" data-a="fotoKamera" data-id="' + ziel + '">' + icon('foto') + 'Foto aufnehmen</button>' : '') +
    '<button type="button" class="btn" data-a="fotoWahl" data-id="' + ziel + '">' + icon(ic || 'bild') + (MIT_KAMERA ? galerie : galerie === 'Aus Galerie' ? 'Foto auswählen' : galerie) + '</button></div>';
  function fotoOeffnen(ziel, kamera) {
    const i = sheet.querySelector('input[type=file]' + ziel); if (!i) return;
    if (!i.dataset.acc) i.dataset.acc = i.accept;
    i.accept = kamera ? 'image/*' : i.dataset.acc; // die Kamera öffnet sich nur, wenn ausschließlich Bilder erlaubt sind
    if (kamera) i.setAttribute('capture', 'environment'); else i.removeAttribute('capture');
    i.click();
  }
  function fotoVorschau(i) {
    const v = i.closest('.fotowahl') && i.closest('.fotowahl').querySelector('.fotowahl-v'), file = i.files[0]; if (!v) return;
    v.innerHTML = '';
    if (!file) return;
    v.innerHTML = '<img alt="Gewähltes Foto"><span>Foto ausgewählt – wird beim Speichern übernommen</span>';
    const im = v.querySelector('img'), url = URL.createObjectURL(file);
    im.onload = () => URL.revokeObjectURL(url); im.onerror = () => { URL.revokeObjectURL(url); im.remove(); }; im.src = url;
  }
  function field(f) {
    const v = f.value == null ? '' : f.value, req = f.required ? ' required' : '';
    if (f.type === 'monate') return '<label>' + esc(f.label) + '</label><div class="mchips">' + MON.map((n, i) =>
      '<label><input type="checkbox" name="' + f.name + '" value="' + (i + 1) + '"' + ((v || []).includes(i + 1) ? ' checked' : '') + '><span>' + n + '</span></label>').join('') + '</div>';
    if (f.type === 'select') return '<label>' + esc(f.label) + '<select name="' + f.name + '">' + f.options.map(o => '<option value="' + esc(o[0]) + '"' + (o[0] === v ? ' selected' : '') + '>' + esc(o[1]) + '</option>').join('') + '</select></label>';
    if (f.type === 'foto') return '<div class="fotowahl" role="group" aria-label="' + esc(f.label) + '"><span>' + esc(f.label) + '</span>' + fotoKnoepfe('[name=' + f.name + ']', 'Aus Galerie') + '<input type="file" name="' + f.name + '" accept="image/*" hidden><div class="fotowahl-v" aria-live="polite"></div></div>';
    if (f.type === 'textarea') return '<label>' + esc(f.label) + '<textarea name="' + f.name + '"' + req + '>' + esc(v) + '</textarea></label>';
    if (f.type === 'dec') return '<label>' + esc(f.label) + '<input name="' + f.name + '" inputmode="decimal" value="' + esc(v === '' ? '' : String(v).replace('.', ',')) + '"' + req + ' placeholder="' + esc(f.ph || '') + '"></label>';
    return '<label>' + esc(f.label) + '<input type="' + (f.type || 'text') + '" name="' + f.name + '" value="' + esc(v) + '"' + req + (f.list ? ' list="dl-' + f.name + '"' : '') + ' placeholder="' + esc(f.ph || '') + '">' +
      (f.list ? '<datalist id="dl-' + f.name + '">' + f.list.map(o => '<option value="' + esc(o) + '">').join('') + '</datalist>' : '') + '</label>';
  }
  function formSheet(title, name, fields, opts) {
    opts = opts || {};
    openSheet(title, '<form class="f" data-f="' + name + '">' + fields.map(f => Array.isArray(f) ? '<div class="two">' + f.map(field).join('') + '</div>' : field(f)).join('') +
      '<div class="acts">' + (opts.del ? '<button type="button" class="btn danger" data-a="' + opts.del + '">Löschen</button>' : '') + (opts.extra || '') + '<button class="btn primary">' + (opts.ok || 'Speichern') + '</button></div></form>');
  }

  // ----- Aufgaben-Detail -----
  function taskSheet(id) {
    const t = findTask(id); if (!t) return;
    ui.ctx = { taskId: id };
    const st = status(t);
    const hist = S.log.filter(l => l.taskId === id).sort((a, b) => a.datum < b.datum ? 1 : -1);
    const ger = t.geraetId && S.geraete.find(g => g.id === t.geraetId);
    openSheet(t.titel,
      '<p style="display:flex;gap:6px;flex-wrap:wrap"><span class="chip st-' + st.state + '">' + esc(stLabel(st)) + '</span><span class="chip">' + esc(t.kat) + '</span>' + (rhythm(t) ? '<span class="chip">' + esc(rhythm(t)) + '</span>' : '') + '</p>' +
      (t.anleitung ? '<div class="box"><h4>So geht’s</h4><p class="prose">' + esc(t.anleitung) + '</p></div>' : '') +
      (t.material ? '<div class="box"><h4>Material</h4><p>' + esc(t.material) + '</p></div>' : '') +
      (ger ? '<div class="box"><h4>Gerät: ' + esc(ger.name) + '</h4><p class="prose">' + esc([[ger.hersteller, ger.modell].filter(Boolean).join(' '), ger.verbrauch].filter(Boolean).join('\n') || 'Noch keine Angaben hinterlegt.') + '</p>' +
        '<p style="margin-top:8px"><button class="btn sm" data-a="ger" data-id="' + esc(ger.id) + '">Zum Gerätepass</button></p></div>' : '') +
      '<form class="f" data-f="done"><div class="two">' + field({ name: 'datum', label: 'Erledigt am', type: 'date', value: iso(today()), required: true }) +
      field({ name: 'notiz', label: 'Notiz (optional)', ph: 'z. B. Filter F7 getauscht' }) + '</div>' +
      '<div class="acts"><button class="btn primary">' + icon('check') + 'Als erledigt eintragen</button></div></form>' +
      '<h2 class="sec" style="margin-left:0">Verlauf <span>' + hist.length + '</span></h2>' +
      (hist.length ? '<div class="rows" style="margin-top:0">' + hist.slice(0, 12).map(l => '<div class="row"><span class="grow">' + fmtDate(l.datum) + (l.wer ? ' <span class="muted small">· ' + esc(l.wer) + '</span>' : '') + (l.notiz ? '<br><span class="muted small">' + esc(l.notiz) + '</span>' : '') + '</span>' +
        '<button class="x" data-a="logDel" data-id="' + l.id + '" aria-label="Eintrag löschen">' + icon('x') + '</button></div>').join('') + '</div>' : '<p class="muted small">Noch nie protokolliert.</p>') +
      '<p style="margin-top:16px">' + (t.pflanzeId ? '<button class="btn block" data-a="plant" data-id="' + t.pflanzeId + '">Zum Pflanzen-Steckbrief</button>' : '<button class="btn block" data-a="taskEdit" data-id="' + esc(id) + '">' + icon('edit') + 'Aufgabe bearbeiten</button>') + '</p>');
  }
  function taskForm(t, bereich) {
    ui.ctx = { taskId: t ? t.id : null, bereich: t ? t.bereich : bereich };
    const kats = [...new Set(S.tasks.filter(x => x.bereich === ui.ctx.bereich).map(x => x.kat))];
    formSheet(t ? 'Aufgabe bearbeiten' : 'Neue Aufgabe', 'task', [
      { name: 'titel', label: 'Titel', value: t && t.titel, required: true },
      [{ name: 'kat', label: 'Kategorie', value: t ? t.kat : kats[0], list: kats, required: true },
       { name: 'tage', label: 'Wiederholen alle … Tage', type: 'number', value: t && t.tage, ph: 'z. B. 90' }],
      { name: 'monate', label: 'Nur in diesen Monaten (leer = ganzjährig)', type: 'monate', value: t && t.monate },
      { name: 'anleitung', label: 'Anleitung', type: 'textarea', value: t && t.anleitung },
      { name: 'material', label: 'Material', value: t && t.material }
    ].concat(ui.ctx.bereich === 'haus' && S.geraete.length ? [{ name: 'geraet', label: 'Gehört zu Gerät', type: 'select', value: (t && t.geraetId) || '', options: [['', '– kein Gerät –']].concat(S.geraete.map(g => [g.id, g.name])) }] : []),
    { del: t ? 'taskDel' : null });
  }

  // ----- Pflanzen-Detail -----
  function plantSheet(id) {
    const p = S.pflanzen.find(x => x.id === id); if (!p) return;
    ui.ctx = { plantId: id };
    const cur = new Date().getMonth() + 1;
    const order = { schnitt: 0, duengen: 1, schutz: 2, sonst: 3, ernte: 4 };
    const care = (p.pflege || []).slice().sort((a, b) => order[a.typ] - order[b.typ]).map(c =>
      '<div class="care t-' + c.typ + '"><h4><span>' + esc(CARE[c.typ]) + ': ' + esc(c.titel) + ' <span class="chip' + (c.monate.includes(cur) ? ' st-faellig' : '') + '">' + esc(monthsText(c.monate)) + '</span></span>' +
      '<button class="x" data-a="careEdit" data-id="' + c.id + '" aria-label="Pflege bearbeiten">' + icon('edit') + '</button></h4><p>' + esc(c.anleitung) + '</p></div>').join('');
    openSheet(plantName(p),
      '<p class="muted"><em>' + esc(p.botanisch || '') + '</em></p>' + pflFotos(p) +
      '<p style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px"><span class="chip ' + (p.status === 'gepflanzt' ? 'green' : '') + '">' + (p.status === 'gepflanzt' ? 'Gepflanzt' : 'Idee / Vorschlag') + '</span>' +
      (p.kat ? '<span class="chip">' + esc(p.kat) + '</span>' : '') + ((p.anzahl || 1) > 1 ? '<span class="chip">' + p.anzahl + ' Stück</span>' : '') + (p.preis ? '<span class="chip">' + eur(p.preis) + '</span>' : '') + '</p>' +
      '<div class="box"><h4>Standort</h4><p>' + esc(p.standort || 'noch nicht eingetragen') + '</p></div>' +
      '<div class="box"><h4>Blütezeit</h4><div class="months">' + MON.map((n, i) => '<span class="' + ((p.bluete || []).includes(i + 1) ? 'on' : '') + (i + 1 === cur ? ' cur' : '') + '">' + n[0] + '</span>').join('') + '</div></div>' +
      (p.notiz ? '<div class="box"><h4>Notiz</h4><p class="prose">' + esc(p.notiz) + '</p></div>' : '') +
      '<h2 class="sec" style="margin-left:0">Pflege im Jahreslauf</h2>' + (care || '<p class="muted small">Noch keine Pflegehinweise.</p>') + vorlagenBox(p) +
      '<div class="box"><h4>Mehr im Internet</h4><p style="display:flex;gap:8px;flex-wrap:wrap"><a class="btn sm" style="text-decoration:none" href="' + esc(suchLink(p)) + '" target="_blank" rel="noopener noreferrer">Pflege im Web suchen</a><a class="btn sm" style="text-decoration:none" href="' + esc(suchLink(p, 'baumschule-horstmann.de')) + '" target="_blank" rel="noopener noreferrer">Bei Horstmann suchen</a></p></div>' +
      '<p style="margin-top:16px;display:flex;gap:10px"><button class="btn" style="flex:1" data-a="careNew">' + icon('plus') + 'Pflegehinweis</button><button class="btn" style="flex:1" data-a="plantEdit">' + icon('edit') + 'Bearbeiten</button></p>');
    hydrateFotos();
  }
  // ----- Zählerstand aus dem Foto vorschlagen (js/ziffern.js, rechnet nur auf diesem Gerät) -----
  async function zlStart(file) {
    const alt = $('#zl'); if (alt) alt.remove();
    const feld = sheet.querySelector('[data-f=reading] [name=foto]'), z = S.zaehler.find(x => x.id === ui.ctx.meterId); ui.lesen = null;
    if (!feld || !file || !z || !window.zahlLesen) return;
    const img = new Image(), url = URL.createObjectURL(file);
    try { img.src = url; await img.decode(); } catch (err) { URL.revokeObjectURL(url); return; } // z. B. HEIC: Foto wird trotzdem gespeichert oder beim Speichern gemeldet
    const s = Math.min(1, 2400 / Math.max(img.naturalWidth, img.naturalHeight)), c = document.createElement('canvas');
    c.width = Math.round(img.naturalWidth * s); c.height = Math.round(img.naturalHeight * s); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
    const art = z.lesen && z.lesen.a || (/garten/i.test(z.name) ? 'rolle' : /pellet|heiz|brennstoff/i.test(z.name) ? 'schirm' : 'digital'), L = ui.lesen = { zid: z.id, bild: c, art, rahmen: null, erg: null, lauf: 0 };
    feld.closest('.fotowahl').insertAdjacentHTML('afterend', '<div id="zl"><p><b>Ziehe einen Rahmen um die Ziffern</b><br><span class="muted small">Möglichst knapp und ohne Einheit. Danach liest die App die Zahl.</span></p>' +
      '<div class="pills"><button type="button" data-a="zlArt" data-id="digital"' + (art === 'digital' ? ' class="on"' : '') + '>Digitalanzeige</button><button type="button" data-a="zlArt" data-id="rolle"' + (art === 'rolle' ? ' class="on"' : '') + '>Rollenzählwerk</button><button type="button" data-a="zlArt" data-id="schirm"' + (art === 'schirm' ? ' class="on"' : '') + '>Bildschirm</button><button type="button" data-a="zlDreh">' + icon('dreh') + 'Drehen</button></div>' +
      '<div class="zl-bild"><canvas aria-label="Zählerfoto, Rahmen um die Ziffern ziehen"></canvas><i hidden></i></div><div id="zlErg" aria-live="polite"></div></div>');
    const box = $('#zl .zl-bild'), cv = box.querySelector('canvas'), ra = box.querySelector('i');
    cv.width = c.width; cv.height = c.height; cv.getContext('2d').drawImage(c, 0, 0);
    let an = null; const ort = e => { const r = cv.getBoundingClientRect(); return [Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), Math.min(1, Math.max(0, (e.clientY - r.top) / r.height))]; };
    const zeig = (a, b) => { const x = Math.min(a[0], b[0]), y = Math.min(a[1], b[1]), w = Math.abs(a[0] - b[0]), h = Math.abs(a[1] - b[1]); ra.hidden = false; ra.style.cssText = 'left:' + x * 100 + '%;top:' + y * 100 + '%;width:' + w * 100 + '%;height:' + h * 100 + '%'; return [x, y, w, h]; };
    box.addEventListener('pointerdown', e => { an = ort(e); try { box.setPointerCapture(e.pointerId); } catch (err) { /* nicht schlimm */ } e.preventDefault(); });
    box.addEventListener('pointermove', e => { if (an) zeig(an, ort(e)); });
    box.addEventListener('pointerup', e => {
      if (!an) return; const r = zeig(an, ort(e)); an = null;
      if (r[2] * L.bild.width < 20 || r[3] * L.bild.height < 12) { ra.hidden = true; return; }
      L.rahmen = r; zlLesen();
    });
    box.addEventListener('pointercancel', () => { an = null; });
    $('#zl').scrollIntoView({ block: 'start' });
  }
  async function zlLesen() {
    const L = ui.lesen, aus = $('#zlErg'), z = L && S.zaehler.find(x => x.id === L.zid); if (!L || !aus || !z) return;
    const lauf = ++L.lauf, [x, y, w, h] = L.rahmen, b = L.bild, H = Math.min(140, Math.round(h * b.height)), W = Math.round(H * (w * b.width) / (h * b.height)), c = document.createElement('canvas');
    c.width = Math.max(20, Math.min(1400, W)); c.height = H; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(b, x * b.width, y * b.height, w * b.width, h * b.height, 0, 0, c.width, H);
    L.erg = null; aus.innerHTML = '<p class="muted">Zahl wird gelesen …</p>';
    const r = readings(z.id), l = r[r.length - 1], vt = verbrauch(r).slice(-365), tage = l ? Math.max(1, days(parse(l.datum), today())) : 0;
    const mittel = v => v.length ? v.reduce((n, x) => n + x[1], 0) / v.length : 0, schnitt = Math.max(mittel(vt) * 4, mittel(vt.slice(-28)) * 2.5);
    const hoechstens = l ? l.stand + Math.max(schnitt * tage, l.stand * (vt.length > 60 ? 0.01 : 0.3), 3) : 0, m = z.lesen && z.lesen.a === L.art ? z.lesen : {};
    let e = null; try { e = await window.zahlLesen(c, l ? l.stand : 0, L.art, m.n, m.k, hoechstens); } catch (err) { console.warn('Zahl lesen', err); }
    if (ui.lesen !== L || lauf !== L.lauf || !aus.isConnected) return;
    if (!e) { aus.innerHTML = '<p class="vj acht">Keine Zahl erkannt. Ziehe den Rahmen enger um die Ziffern oder tippe den Stand ein.</p>'; return; }
    const feld = sheet.querySelector('[name=stand]'), unsicher = e.stellen.map(s => s.abstand < 0.07 || s.wert < 0.5), komma = e.text.length - e.k;
    if (e.datum && !(m.n && e.passt)) { aus.innerHTML = '<p class="vj acht">Das sieht nach einem Datum aus, nicht nach dem Zählerstand. Die Anzeige wechselt: Warte, bis der Stand mit der Einheit ' + esc(z.einheit || 'm³') + ' erscheint, und fotografiere dann.</p>'; return; }
    if (unsicher.filter(Boolean).length > unsicher.length * 0.6) { aus.innerHTML = '<p class="vj acht">Die Ziffern sind auf dem Foto nicht sicher zu lesen. Gehe näher heran, halte das Handy gerade und vermeide Spiegelungen, oder tippe den Stand ein. Das Foto wird trotzdem gespeichert.</p>'; return; }
    L.erg = e;
    feld.value = String(e.wert).replace('.', ',');
    aus.innerHTML = '<div class="zl-erg"><img alt="Gewählter Ausschnitt"><div class="zl-zahl">' + [...e.text].map((d, i) => (i === komma ? '<span>,</span>' : '') + '<span class="' + (unsicher[i] ? 'u' : '') + '">' + d + '</span>').join('') + '</div><p class="small">' +
      (unsicher.some(Boolean) ? 'Orange Ziffern sind unsicher. ' : '') + '<b>Bitte mit dem Foto vergleichen</b> und unten verbessern, falls etwas nicht stimmt.' + (l && !e.passt ? ' Die Zahl passt nicht gut zum letzten Stand (' + num(l.stand, 3) + ').' : '') + '</p></div>';
    aus.querySelector('img').src = c.toDataURL('image/jpeg', 0.8);
    aus.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }
  // ----- Fotos einer Pflanze: das erste ist das Titelbild; zu jedem gibt es eine kleine Fassung (<id>_t) für die Liste. -----
  const FOTO_MAX = 12;
  // Beispielfoto (js/pflanzenbilder.js), solange es kein eigenes gibt
  const bspBild = p => window.pflanzenBild ? window.pflanzenBild(p) : null;
  function bspKlein(p) { const b = bspBild(p); return b ? '<img data-bsp="' + b.k + '" alt="">' : ''; }
  function bspGross(p) {
    const b = bspBild(p); if (!b) return '';
    return '<p class="foto-gross bsp"><img data-bsp="' + b.k + '" data-paket="' + b.paket + '" alt="Beispielfoto: ' + esc(p.name) + '"></p><p class="muted small bsp-q">Beispielfoto, deine Sorte kann anders aussehen. Foto: <a href="' + esc(b.seite) + '" target="_blank" rel="noopener">' + esc(b.autor || 'unbekannt') + '</a>, ' +
      (b.lizUrl ? '<a href="' + esc(b.lizUrl) + '" target="_blank" rel="noopener">' + esc(b.liz) + '</a>' : esc(b.liz)) + ', Wikimedia Commons, verkleinert. Sobald du ein eigenes Foto hinzufügst, ersetzt es dieses.</p>';
  }
  function pflFotos(p) {
    const l = p.fotos || [];
    return (l.length ? '<button class="nf-foto pfl-titel" data-a="pfFoto" data-id="' + esc(l[0].id) + '"><img data-foto="' + esc(l[0].id) + '" alt="Foto: ' + esc(plantName(p)) + '"></button>' : bspGross(p)) +
      (l.length > 1 ? '<div class="fotos" style="margin-top:8px">' + l.slice(1).map(f => '<button data-a="pfFoto" data-id="' + esc(f.id) + '"><img data-foto="' + esc(f.id) + '_t" alt="Foto vom ' + (f.d ? fmtDate(f.d) : 'unbekannten Datum') + '"><span>' + (f.d ? fmtDate(f.d) : '') + '</span></button>').join('') + '</div>' : '') +
      (l.length < FOTO_MAX ? fotoKnoepfe('#pfFile', 'Aus Galerie') + '<input type="file" id="pfFile" accept="image/*" multiple hidden>' : '');
  }
  const dropPflFotos = p => (p.fotos || []).forEach(f => { dropFoto(f.id); dropFoto(f.id + '_t'); });
  async function pflFotosDazu(pid, files) {
    let ok = 0, fehler = '';
    toast(files.length > 1 ? 'Fotos werden gespeichert …' : 'Foto wird gespeichert …');
    for (const file of files) {
      const p = S.pflanzen.find(x => x.id === pid); if (!p) return;
      if ((p.fotos || []).length >= FOTO_MAX) { fehler = 'höchstens ' + FOTO_MAX + ' Fotos je Pflanze'; break; }
      try {
        const id = pid + '_' + uid(), gross = await scaleImage(file, 1280, 0.7), klein = await scaleImage(file, 240, 0.65);
        await blobs.put(id, gross); await blobs.put(id + '_t', klein);
        const ziel = S.pflanzen.find(x => x.id === pid); // kann sich durch den Abgleich erneuert haben
        if (!ziel) { blobs.del(id); blobs.del(id + '_t'); return; }
        ziel.fotos = (ziel.fotos || []).concat({ id, d: iso(new Date(Math.min(file.lastModified || Date.now(), Date.now()))) });
        save(); ok++;
        if (window.HMSync) { window.HMSync.queueBlob(id + '_t'); window.HMSync.queueBlob(id); }
      } catch (err) { fehler = err && err.message ? imgError(err) : 'Ein Foto konnte nicht gespeichert werden'; }
    }
    render(true);
    if (sheet.open && ui.ctx && ui.ctx.plantId === pid && $('#pfFile')) plantSheet(pid);
    if (fehler) toast((ok ? ok + ' gespeichert – ' : '') + fehler, true); else toast(ok === 1 ? 'Foto gespeichert' : ok + ' Fotos gespeichert');
  }
  function pflFotoSheet(pid, id) {
    const p = S.pflanzen.find(x => x.id === pid), i = p ? (p.fotos || []).findIndex(f => f.id === id) : -1; if (i < 0) return;
    ui.ctx = { pfPlant: pid, pfId: id };
    openSheet(plantName(p), (p.fotos[i].d ? '<p class="muted">Foto vom ' + fmtDate(p.fotos[i].d) + '</p>' : '') + '<p class="foto-gross"><img data-foto="' + esc(id) + '" alt="Foto: ' + esc(plantName(p)) + '"></p>' +
      '<p style="margin-top:14px;display:flex;gap:10px;flex-wrap:wrap"><button class="btn" data-a="plant" data-id="' + esc(pid) + '">Zurück zur Pflanze</button>' + (i ? '<button class="btn" data-a="pfTitel">Als Titelbild</button>' : '') + '<button class="btn danger" data-a="pfDel">Löschen</button></p>');
    hydrateFotos();
  }
  // ----- Pflegevorlagen (js/pflege.js) und Websuche -----
  const suchLink = (p, seite) => 'https://www.google.com/search?q=' + encodeURIComponent((seite ? 'site:' + seite + ' ' : '') + [p.name, p.sorte, p.botanisch].filter(Boolean).join(' ') + (seite ? '' : ' Pflege schneiden'));
  function vorlageNehmen(i) {
    const p = S.pflanzen.find(x => x.id === ui.ctx.plantId), v = (window.PFLEGE || [])[i]; if (!p || !v) return;
    if ((p.pflege || []).length) { plantSheet(p.id); return; } // schon übernommen (Doppeltipp)
    p.pflege = v.pflege.map(c => ({ id: uid(), typ: c.typ, titel: c.titel, monate: c.monate.slice(), anleitung: c.anleitung }));
    if (!(p.bluete || []).length) p.bluete = v.bluete.slice();
    if (!p.kat) p.kat = v.kat;
    save(); render(true); plantSheet(p.id); toast(v.pflege.length + ' Pflegetipps übernommen – du kannst sie anpassen');
  }
  function vorlagenBox(p) {
    const alle = window.PFLEGE || [];
    if (!alle.length || (p.pflege || []).length) return '';
    const treffer = window.pflegeVorschlag(p), einer = treffer.length === 1;
    return '<div class="box"><h4>' + (einer ? 'Pflegetipps gefunden' : treffer.length ? 'Welche Art ist es?' : 'Pflegetipps aus Vorlage') + '</h4>' +
      (einer ? '<p class="prose">' + esc(treffer[0].name + ':\n' + treffer[0].pflege.map(c => '• ' + c.titel + ' (' + monthsText(c.monate) + ')').join('\n')) + '</p>' :
        '<p>' + (treffer.length ? 'Davon hängt ab, wann geschnitten wird.' : 'Zu diesem Namen gibt es keinen sicheren Treffer.') + '</p>') +
      '<p style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap">' + treffer.map(v => '<button class="btn sm primary" data-a="vorlage" data-i="' + alle.indexOf(v) + '">' + (einer ? 'Tipps übernehmen' : esc(v.name)) + '</button>').join('') +
      '<button class="btn sm" data-a="vorlagen">' + (treffer.length ? 'Andere Vorlage' : 'Vorlage wählen') + '</button></p></div>';
  }
  function plantForm(p) {
    ui.ctx = { plantId: p ? p.id : null };
    const orte = [...new Set(S.pflanzen.map(x => x.standort).filter(Boolean))], kats = [...new Set(S.pflanzen.map(x => x.kat).concat((window.PFLEGE || []).map(v => v.kat)).filter(Boolean))];
    formSheet(p ? 'Pflanze bearbeiten' : 'Neue Pflanze', 'plant', [
      [{ name: 'name', label: 'Name', value: p && p.name, required: true, ph: 'z. B. Lavendel' }, { name: 'sorte', label: 'Sorte', value: p && p.sorte }],
      { name: 'botanisch', label: 'Botanischer Name', value: p && p.botanisch },
      [{ name: 'kat', label: 'Kategorie', value: p && p.kat, list: kats }, { name: 'status', label: 'Status', type: 'select', value: p ? p.status : 'gepflanzt', options: [['gepflanzt', 'Gepflanzt'], ['vorschlag', 'Idee / Vorschlag']] }],
      { name: 'standort', label: 'Standort im Garten', value: p && p.standort, list: orte },
      [{ name: 'anzahl', label: 'Anzahl', type: 'number', value: p ? p.anzahl : 1 }, { name: 'preis', label: 'Preis gesamt (€)', type: 'dec', value: p && p.preis }],
      { name: 'bluete', label: 'Blütezeit', type: 'monate', value: p && p.bluete },
      { name: 'notiz', label: 'Notiz', type: 'textarea', value: p && p.notiz }
    ], { del: p ? 'plantDel' : null });
  }
  function careForm(c) {
    ui.ctx.careId = c ? c.id : null;
    formSheet(c ? 'Pflegehinweis bearbeiten' : 'Neuer Pflegehinweis', 'care', [
      [{ name: 'typ', label: 'Art', type: 'select', value: c ? c.typ : 'schnitt', options: Object.keys(CARE).map(k => [k, CARE[k]]) },
       { name: 'titel', label: 'Titel', value: c && c.titel, required: true }],
      { name: 'monate', label: 'In diesen Monaten', type: 'monate', value: c && c.monate },
      { name: 'anleitung', label: 'Anleitung', type: 'textarea', value: c && c.anleitung }
    ], { del: c ? 'careDel' : null });
  }

  // ---------- Aktionen ----------
  const curProj = () => S.projekte.find(p => p.id === route().arg);
  const A = {
    close: closeSheet,
    task: el => taskSheet(el.dataset.id),
    taskNew: el => taskForm(null, el.dataset.id),
    taskEdit: el => taskForm(S.tasks.find(t => t.id === el.dataset.id)),
    taskDel: () => { if (!confirm('Aufgabe samt Verlauf löschen?')) return; const id = ui.ctx.taskId; S.tasks = S.tasks.filter(t => t.id !== id); S.log = S.log.filter(l => l.taskId !== id); done('Aufgabe gelöscht'); },
    logDel: el => { S.log = S.log.filter(l => l.id !== el.dataset.id); save(); render(true); taskSheet(ui.ctx.taskId); },
    kalMon: el => { const d = new Date(ui.kal.y, ui.kal.m - 1 + Number(el.dataset.id), 1); Object.assign(ui.kal, { y: d.getFullYear(), m: d.getMonth() + 1, tag: null }); render(true); },
    kalHeute: () => { const f = ui.kal.f; ui.kal = null; V.kalender(); ui.kal.f = f; render(true); },
    kalTag: el => { ui.kal.tag = ui.kal.tag === el.dataset.id ? null : el.dataset.id; render(true); },
    kalF: el => { ui.kal.f = el.dataset.id; render(true); },
    hausKat: el => { ui.hausKat = el.dataset.id; render(true); },
    gTab: el => { ui.gartenTab = el.dataset.id; render(true); },
    mon: el => { ui.monat = ((ui.monat - 1 + Number(el.dataset.id) + 12) % 12) + 1; render(true); },
    pflFilter: el => { ui.pflFilter = el.dataset.id; render(true); },
    planShow: () => { ui.planShow = !ui.planShow; render(true); },
    planEdit: () => { ui.planEdit = !ui.planEdit; ui.planSel = null; ui.planUndo = null; render(true); if (ui.planEdit && window.innerWidth < 700 && (ui.planZoom || 1) < 2) planZoom(2); const pb = $('.planbar'); if (pb) window.scrollTo({ top: pb.getBoundingClientRect().top + window.scrollY - 10 }); },
    planZ: el => planZoom((ui.planZoom || 1) + Number(el.dataset.id)),
    planUndo: () => { const u = ui.planUndo; if (!u) return; const p = S.pflanzen.find(x => x.id === u.id); ui.planUndo = null; ui.planSel = null; if (p) { if (u.pos) p.pos = u.pos; else delete p.pos; if (u.pos2) p.pos2 = u.pos2; else delete p.pos2; p.anzahl = u.anzahl; save(); } render(true); toast('Letzte Änderung zurückgenommen'); },
    planImg: () => $('#planFile').click(),
    planMehr: () => {
      const p = S.pflanzen.find(x => x.id === ui.planSel); if (!p) return;
      planMerken(p); p.anzahl = punkte(p) + 1; ui.planIdx = punkte(p) - 1; save(); render(true); toast('Anzahl ist jetzt ' + p.anzahl);
    },
    planWeg: () => {
      const p = S.pflanzen.find(x => x.id === ui.planSel), i = ui.planIdx || 0; if (!p || punkte(p) < 2) return;
      planMerken(p);
      const l = [p.pos || null].concat(Array.from({ length: punkte(p) - 1 }, (_, k) => (p.pos2 || [])[k] || null)); l.splice(i, 1);
      if (l[0]) p.pos = l[0]; else delete p.pos;
      p.pos2 = l.slice(1); p.anzahl = l.length; ui.planSel = null; save(); render(true); toast('Entfernt, Anzahl ist jetzt ' + p.anzahl + ' – „Zurück“ macht es rückgängig');
    },
    planFertig: () => planWahl(null),
    planImgReset: () => { userPlanImg(null); render(true); },
    plant: el => plantSheet(el.dataset.id),
    plantNew: () => plantForm(null),
    plantEdit: () => plantForm(S.pflanzen.find(p => p.id === ui.ctx.plantId)),
    fotoKamera: el => fotoOeffnen(el.dataset.id, true),
    fotoWahl: el => fotoOeffnen(el.dataset.id, false),
    pfFoto: el => pflFotoSheet(ui.ctx.plantId, el.dataset.id),
    pfTitel: () => {
      const { pfPlant, pfId } = ui.ctx, p = S.pflanzen.find(x => x.id === pfPlant), f = p && (p.fotos || []).find(x => x.id === pfId); if (!f) return;
      p.fotos = [f].concat(p.fotos.filter(x => x !== f)); save(); render(true); plantSheet(pfPlant); toast('Titelbild geändert');
    },
    pfDel: () => {
      const { pfPlant, pfId } = ui.ctx, p = S.pflanzen.find(x => x.id === pfPlant); if (!p || !confirm('Dieses Foto endgültig löschen?')) return;
      p.fotos = (p.fotos || []).filter(x => x.id !== pfId); dropFoto(pfId); dropFoto(pfId + '_t'); save(); render(true); plantSheet(pfPlant); toast('Foto gelöscht');
    },
    plantDel: () => { const px = S.pflanzen.find(p => p.id === ui.ctx.plantId), nf = px && px.fotos ? px.fotos.length : 0; if (!confirm('Pflanze' + (nf ? ' samt Fotos' : '') + ' löschen?')) return; if (nf) dropPflFotos(px); S.pflanzen = S.pflanzen.filter(p => p.id !== ui.ctx.plantId); done('Pflanze gelöscht'); },
    careNew: () => careForm(null),
    vorlage: el => vorlageNehmen(+el.dataset.i),
    vorlagen: () => {
      const p = S.pflanzen.find(x => x.id === ui.ctx.plantId); if (!p) return;
      formSheet('Pflegevorlage für ' + plantName(p), 'vorlage', [{ name: 'i', label: 'Vorlage', type: 'select', options: window.PFLEGE.map((v, i) => [String(i), v.name]).sort((a, b) => a[1].localeCompare(b[1], 'de')) }], { ok: 'Übernehmen' });
    },
    careEdit: el => careForm(S.pflanzen.find(p => p.id === ui.ctx.plantId).pflege.find(c => c.id === el.dataset.id)),
    careDel: () => { const p = S.pflanzen.find(x => x.id === ui.ctx.plantId); p.pflege = p.pflege.filter(c => c.id !== ui.ctx.careId); save(); render(true); plantSheet(p.id); },
    readAdd: el => {
      const z = S.zaehler.find(x => x.id === el.dataset.id), r = readings(z.id), l = r[r.length - 1];
      ui.ctx = { meterId: z.id };
      formSheet(z.name + ' ablesen', 'reading', [
        { name: 'foto', label: 'Foto vom Zähler (optional) – die App schlägt den Stand vor', type: 'foto' },
        { name: 'stand', label: 'Zählerstand in ' + z.einheit + (l ? ' (zuletzt ' + num(l.stand, 3) + ')' : ''), type: 'dec', required: true },
        [{ name: 'datum', label: 'Datum', type: 'date', value: iso(today()), required: true }, { name: 'zeit', label: 'Uhrzeit', type: 'time', value: new Date().toTimeString().slice(0, 5) }],
        [{ name: 'wetter', label: 'Wetter (optional)', ph: 'z. B. sonnig', list: WETTER }, { name: 'temp', label: 'Temperatur (optional)', ph: 'z. B. mild oder 12 °C', list: TEMP }],
        { name: 'notiz', label: 'Allgemein (optional)', ph: 'z. B. nach Sauna, Heizung aus', list: NOTIZEN }
      ], { ok: 'Eintragen' });
      const inp = sheet.querySelector('[name=stand]'); if (inp) inp.focus();
    },
    zlDreh: () => {
      const L = ui.lesen, cv = $('#zl canvas'); if (!L || !cv) return;
      const a = L.bild, c = document.createElement('canvas'); c.width = a.height; c.height = a.width;
      const g = c.getContext('2d'); g.translate(0, c.height); g.rotate(-Math.PI / 2); g.drawImage(a, 0, 0);
      L.bild = c; L.rahmen = null; L.erg = null; L.lauf++; cv.width = c.width; cv.height = c.height; cv.getContext('2d').drawImage(c, 0, 0);
      $('#zl .zl-bild i').hidden = true; $('#zlErg').innerHTML = '';
    },
    zlArt: el => { if (!ui.lesen) return; ui.lesen.art = el.dataset.id; document.querySelectorAll('[data-a=zlArt]').forEach(b => b.classList.toggle('on', b === el)); if (ui.lesen.rahmen) zlLesen(); },
    readDel: el => {
      if (!confirm('Ablesung löschen?')) return;
      const a = S.ablesungen.find(x => x.id === el.dataset.id);
      if (a && a.foto) dropFoto(a.id);
      S.ablesungen = S.ablesungen.filter(x => x.id !== el.dataset.id); save(); render(true);
    },
    fotoShow: el => {
      const a = S.ablesungen.find(x => x.id === el.dataset.id); if (!a) return;
      const z = S.zaehler.find(x => x.id === a.zaehlerId);
      openSheet('Zählerfoto', '<p class="muted">' + esc(z ? z.name : 'Zähler') + ' · ' + wann(a) + ' · Stand ' + num(a.stand, 3) + ' ' + esc(z ? z.einheit : '') + (hinweis(a) ? ' · ' + esc(hinweis(a)) : '') + '</p>' +
        '<p class="foto-gross"><img data-foto="' + a.id + '" alt="Zählerfoto vom ' + fmtDate(a.datum) + '"></p>');
      hydrateFotos();
    },
    hausTab: el => { ui.hausTab = el.dataset.id; render(true); },
    bild: el => { openSheet(el.dataset.t || 'Foto', '<p class="foto-gross"><img data-foto="' + esc(el.dataset.id) + '" alt=""></p>'); hydrateFotos(); },
    nf: el => nfForm(S.notfall.find(n => n.id === el.dataset.id)),
    nfNew: el => nfForm(null, el.dataset.id === 'kontakt' ? 'kontakt' : 'ort', el.dataset.t || ''),
    nfDel: () => {
      if (!confirm('Diesen Eintrag löschen?')) return;
      const n = S.notfall.find(x => x.id === ui.ctx.nfId);
      if (n && n.foto) dropFoto(n.foto);
      S.notfall = S.notfall.filter(x => x.id !== ui.ctx.nfId); done('Gelöscht');
    },
    ger: el => { ui.hausTab = 'geraete'; gerSheet(el.dataset.id); },
    gerNew: () => gerForm(null),
    gerEdit: () => gerForm(S.geraete.find(g => g.id === ui.ctx.gerId)),
    gerDel: () => {
      const g = S.geraete.find(x => x.id === ui.ctx.gerId), nd = g && g.dateien ? g.dateien.length : 0;
      if (!confirm('Dieses Gerät' + (nd ? ' samt ' + (nd === 1 ? 'einer Datei' : nd + ' Dateien') : '') + ' löschen?')) return;
      if (nd) g.dateien.forEach(d => dropFoto(d.id));
      if (g && g.foto) dropFoto(g.foto);
      S.tasks.forEach(t => { if (t.geraetId === ui.ctx.gerId) delete t.geraetId; });
      S.geraete = S.geraete.filter(x => x.id !== ui.ctx.gerId); done('Gelöscht');
    },
    gerImport: () => $('#gerFile').click(),
    datei: el => dateiSheet(el.dataset.g, el.dataset.id),
    dateiName: () => {
      const { dGer, dId } = ui.ctx, d = (S.geraete.find(x => x.id === dGer).dateien || []).find(x => x.id === dId); if (!d) return;
      const n = (prompt('Name der Datei', d.name) || '').trim().slice(0, 100); if (!n) return;
      d.name = n; save(); dateiSheet(dGer, dId);
    },
    dateiDel: () => {
      const { dGer, dId } = ui.ctx, g = S.geraete.find(x => x.id === dGer); if (!g || !confirm('Diese Datei endgültig löschen?')) return;
      g.dateien = (g.dateien || []).filter(x => x.id !== dId); dropFoto(dId); save(); gerSheet(dGer); toast('Datei gelöscht');
    },
    ortPick: el => {
      const h = (ortHits || [])[Number(el.dataset.id)]; if (!h) return;
      S.meta = S.meta.filter(x => x.id !== 'ort');
      S.meta.push({ id: 'ort', n: h.name, lat: Math.round(h.latitude * 100) / 100, lon: Math.round(h.longitude * 100) / 100 });
      ortHits = null; save(); render(true); wxLoad(true); toast('Ort gespeichert');
    },
    ortReset: () => { S.meta = S.meta.filter(x => x.id !== 'ort'); lsSet(KEY_WX, ''); save(); render(true); },
    rep: el => repForm(S.reparaturen.find(r => r.id === el.dataset.id)),
    repNew: () => repForm(null),
    repDel: () => { if (!confirm('Reparatur löschen?')) return; S.reparaturen = S.reparaturen.filter(r => r.id !== ui.ctx.repId); done('Gelöscht'); },
    repDone: () => {
      const r = S.reparaturen.find(x => x.id === ui.ctx.repId); if (!r) return;
      r.status = 'erledigt'; r.erledigtAm = iso(today()); done('Erledigt ✓');
    },
    icsImport: () => $('#icsFile').click(),
    icsExport: el => {
      const k = S.muell.find(x => x.id === el.dataset.id); if (!k) return;
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([makeIcs(k)], { type: 'text/calendar;charset=utf-8' }));
      a.download = (k.name.replace(/[^\wäöüÄÖÜß-]+/g, '-').replace(/^-+|-+$/g, '') || 'Abfuhrkalender') + '.ics'; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 10000);
      toast('Kalenderdatei geladen – öffnen und im Kalender „Alle hinzufügen“ wählen');
    },
    muellDel: el => { if (!confirm('Diesen Abfuhrkalender mit allen Terminen entfernen?')) return; S.muell = S.muell.filter(k => k.id !== el.dataset.id); save(); render(true); },
    hof: el => hofForm(S.abfallinfo.find(h => h.id === el.dataset.id)),
    hofNew: () => hofForm(null),
    hofDel: () => { if (!confirm('Diese Info löschen?')) return; S.abfallinfo = S.abfallinfo.filter(h => h.id !== ui.ctx.hofId); done('Gelöscht'); },
    syncCreate: () => { const y = window.HMSync; if (!y) return; prepSync(); y.create(); },
    syncJoin: () => formSheet('Mit Code verbinden', 'join', [{ name: 'code', label: 'Haushalts-Code (15 Zeichen, steht auf dem anderen Gerät unter „Mehr“)', required: true, ph: 'abcde-fghij-klmno' }], { ok: 'Verbinden' }),
    syncLeave: () => {
      if (!confirm('Verbindung zum Haushalt trennen?\n\nDie Daten bleiben auf diesem Gerät, werden aber nicht mehr abgeglichen.')) return;
      window.HMSync.leave(); toast('Verbindung getrennt');
    },
    syncShare: () => {
      const y = window.HMSync, url = y.link(), text = 'Hausmeister-App: Öffne diesen Link, um unserem Haushalt beizutreten. Code: ' + codeText(y.code);
      if (navigator.share) navigator.share({ title: 'Hausmeister', text, url }).catch(() => {});
      else if (navigator.clipboard) navigator.clipboard.writeText(url).then(() => toast('Einladungslink kopiert'), () => toast('Kopieren nicht möglich – bitte den Code abtippen', true));
      else toast('Bitte den Code abtippen', true);
    },
    meterNew: () => { ui.ctx = { meterId: null }; meterForm(null); },
    tippAuf: el => {
      const id = el.dataset.id, l = ui.tippAuf || [], auf = !l.includes(id);
      ui.tippAuf = auf ? l.concat(id) : l.filter(x => x !== id);
      el.setAttribute('aria-expanded', auf); el.closest('.card').querySelector('.tipps').hidden = !auf;
    },
    meterEdit: el => { ui.ctx = { meterId: el.dataset.id }; meterForm(S.zaehler.find(z => z.id === el.dataset.id)); },
    meterDel: () => { if (!confirm('Zähler samt allen Ablesungen löschen?')) return; S.ablesungen.forEach(a => { if (a.zaehlerId === ui.ctx.meterId && a.foto) dropFoto(a.id); }); S.zaehler = S.zaehler.filter(z => z.id !== ui.ctx.meterId); S.ablesungen = S.ablesungen.filter(a => a.zaehlerId !== ui.ctx.meterId); done('Zähler gelöscht'); },
    projNew: () => { ui.ctx = { projId: null }; projForm(null); },
    projEdit: el => { ui.ctx = { projId: el.dataset.id }; projForm(S.projekte.find(p => p.id === el.dataset.id)); },
    projDel: () => { if (!confirm('Projekt löschen?')) return; S.projekte = S.projekte.filter(p => p.id !== ui.ctx.projId); save(); closeSheet(); location.hash = '#/projekte'; toast('Projekt gelöscht'); },
    matNew: () => { ui.ctx = { matId: null }; matForm(null); },
    matEdit: el => { ui.ctx = { matId: el.dataset.id }; matForm(curProj().material.find(m => m.id === el.dataset.id)); },
    matDel: () => { const p = curProj(); p.material = p.material.filter(m => m.id !== ui.ctx.matId); done('Position gelöscht'); },
    linkNew: () => formSheet('Link hinzufügen', 'link', [{ name: 'url', label: 'Adresse (URL)', type: 'url', required: true, ph: 'https://…' }, { name: 'titel', label: 'Titel (optional)' }], { ok: 'Hinzufügen' }),
    linkDel: el => { const p = curProj(); p.links = p.links.filter(l => l.id !== el.dataset.id); save(); render(true); },
    updPruefen: () => updPruefen(true),
    updLaden: () => location.reload(),
    updSpaeter: () => { const b = $('#updbar'); if (b) b.remove(); },
    export: () => {
      const a = document.createElement('a');
      const out = planImg ? Object.assign({}, S, { plan: { img: planImg } }) : S;
      a.href = URL.createObjectURL(new Blob([JSON.stringify(out, null, 2)], { type: 'application/json' }));
      a.download = 'hausmeister-sicherung-' + iso(today()) + '.json'; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    },
    import: () => $('#importFile').click(),
    pflExport: () => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([JSON.stringify({ hausmeister: 'pflanzen', pflanzen: S.pflanzen }, null, 2)], { type: 'application/json' }));
      a.download = 'hausmeister-pflanzen-' + iso(today()) + '.json'; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    },
    pflImport: () => $('#pflFile').click(),
    jahre: el => jahreSheet(el.dataset.id),
    alleAbl: el => alleSheet(el.dataset.id),
    csvImport: () => $('#csvFile').click(),
    csvVorlage: () => {
      const kopf = ['Datum', 'Uhrzeit'].concat(S.zaehler.map(z => z.name + (z.einheit ? ' (' + z.einheit + ')' : '')), 'Wetter', 'Temperatur', 'Allgemein');
      const leer = '08:00;' + S.zaehler.map(() => '').join(';') + ';;;';
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob(['\uFEFF' + kopf.join(';') + '\r\n01.01.2026;' + leer + '\r\n02.01.2026;' + leer + '\r\n'], { type: 'text/csv;charset=utf-8' }));
      a.download = 'zaehlerstaende-vorlage.csv'; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    },
    reset: () => {
      const y = window.HMSync, verbunden = y && y.code;
      if (!confirm('Wirklich ALLE Einträge auf diesem Gerät löschen und die Startdaten wiederherstellen?' + (verbunden ? '\n\nDie Verbindung zum Haushalt wird dabei getrennt; die Daten der anderen Geräte bleiben erhalten.' : ''))) return;
      if (verbunden) y.leave();
      S = norm(window.SEED()); setPlanImg(null); lsSet(KEY_IMGT, ''); saveLocal(); render(); toast('Zurückgesetzt');
    }
  };
  function done(msg) { save(); closeSheet(); render(true); if (msg) toast(msg); }
  function dropFoto(id) { blobs.del(id); if (window.HMSync) window.HMSync.delBlob(id); }
  function repForm(r) {
    ui.ctx = { repId: r ? r.id : null };
    const orte = [...new Set(S.reparaturen.map(x => x.ort).filter(Boolean))];
    formSheet(r ? 'Reparatur' : 'Neue Reparatur', 'rep', [
      { name: 'titel', label: 'Was ist zu tun?', value: r && r.titel, required: true, ph: 'z. B. Wasserhahn im Bad tropft' },
      [{ name: 'ort', label: 'Wo?', value: r && r.ort, list: orte, ph: 'z. B. Bad oben' },
       { name: 'prio', label: 'Dringlichkeit', type: 'select', value: r ? r.prio : 'normal', options: Object.keys(PRIO).map(k => [k, PRIO[k]]) }],
      { name: 'notiz', label: 'Notiz (Material, Maße, wer kümmert sich)', type: 'textarea', value: r && r.notiz }
    ].concat(r && r.status === 'erledigt' ? [{ name: 'status', label: 'Status', type: 'select', value: 'erledigt', options: [['erledigt', 'Erledigt'], ['offen', 'Wieder offen']] }] : []),
    { del: r ? 'repDel' : null, extra: r && r.status !== 'erledigt' ? '<button type="button" class="btn" data-a="repDone">' + icon('check') + 'Erledigt</button>' : '' });
  }
  function hofForm(h) {
    ui.ctx = { hofId: h ? h.id : null };
    formSheet(h ? 'Info bearbeiten' : 'Neue Info', 'hof', [
      { name: 'titel', label: 'Bezeichnung', value: h && h.titel, required: true, ph: 'z. B. Wertstoffhof Musterstadt' },
      { name: 'adresse', label: 'Adresse', value: h && h.adresse },
      { name: 'zeiten', label: 'Öffnungszeiten', type: 'textarea', value: h && h.zeiten },
      { name: 'link', label: 'Internetseite', type: 'url', value: h && h.link, ph: 'https://…' },
      { name: 'notiz', label: 'Notiz (was wird angenommen, Gebühren …)', type: 'textarea', value: h && h.notiz }
    ], { del: h ? 'hofDel' : null, extra: h && safeUrl(h.link || '') ? '<a class="btn" href="' + esc(h.link) + '" target="_blank" rel="noopener noreferrer">Seite öffnen</a>' : '' });
  }
  function meterForm(z) {
    formSheet(z ? 'Zähler bearbeiten' : 'Neuer Zähler', 'meter', [
      { name: 'name', label: 'Bezeichnung', value: z && z.name, required: true, ph: 'z. B. Gartenwasser, PV-Einspeisung' },
      [{ name: 'einheit', label: 'Einheit', value: z ? z.einheit : 'kWh', list: ['kWh', 'm³', 'l'], required: true }, { name: 'nummer', label: 'Zählernummer', value: z && z.nummer }]
    ], { del: z ? 'meterDel' : null });
  }
  function projForm(p) {
    formSheet(p ? 'Projekt bearbeiten' : 'Neues Projekt', 'proj', [
      { name: 'titel', label: 'Titel', value: p && p.titel, required: true },
      [{ name: 'status', label: 'Status', type: 'select', value: p ? p.status : 'idee', options: Object.keys(PST).map(k => [k, PST[k]]) }, { name: 'budget', label: 'Budget (€)', type: 'dec', value: p && p.budget }],
      { name: 'notiz', label: 'Beschreibung / Notizen', type: 'textarea', value: p && p.notiz }
    ], { del: p ? 'projDel' : null });
  }
  function matForm(m) {
    formSheet(m ? 'Position bearbeiten' : 'Neue Position', 'mat', [
      { name: 'name', label: 'Material', value: m && m.name, required: true, ph: 'z. B. KVH 60 × 120 mm, 4 m' },
      [{ name: 'menge', label: 'Menge', type: 'dec', value: m ? m.menge : 1, required: true }, { name: 'einheit', label: 'Einheit', value: m ? m.einheit : 'Stk', list: ['Stk', 'm', 'm²', 'm³', 'kg', 'l', 'Pkg'] }],
      { name: 'preis', label: 'Einzelpreis (€)', type: 'dec', value: m && m.preis }
    ], { del: m ? 'matDel' : null });
  }

  // ---------- Formular-Handler ----------
  const F = {
    settings: fd => { S.settings.name = fd.get('name').trim(); save(); render(true); toast('Gespeichert'); },
    done: fd => {
      S.log.push({ id: uid(), taskId: ui.ctx.taskId, datum: fd.get('datum'), notiz: fd.get('notiz').trim(), wer: S.settings.name });
      done('Erledigt eingetragen ✓');
    },
    task: fd => {
      const tage = parseInt(fd.get('tage'), 10), monate = fd.getAll('monate').map(Number);
      if (!(tage > 0) && !monate.length) { toast('Bitte Intervall oder Monate angeben'); return; }
      const data = { titel: fd.get('titel').trim(), kat: fd.get('kat').trim() || 'Allgemein', anleitung: fd.get('anleitung').trim(), material: fd.get('material').trim() };
      let t = S.tasks.find(x => x.id === ui.ctx.taskId);
      if (!t) { t = { id: uid(), bereich: ui.ctx.bereich }; S.tasks.push(t); }
      Object.assign(t, data); delete t.tage; delete t.monate;
      if (tage > 0) t.tage = tage; if (monate.length) t.monate = monate;
      if (fd.get('geraet')) t.geraetId = fd.get('geraet'); else if (fd.has('geraet')) delete t.geraetId;
      done('Gespeichert');
    },
    plant: fd => {
      let p = S.pflanzen.find(x => x.id === ui.ctx.plantId);
      if (!p) { p = { id: uid(), pflege: [] }; S.pflanzen.push(p); }
      Object.assign(p, { name: fd.get('name').trim(), sorte: fd.get('sorte').trim(), botanisch: fd.get('botanisch').trim(), kat: fd.get('kat').trim(), status: fd.get('status'),
        standort: fd.get('standort').trim(), anzahl: Math.max(1, parseInt(fd.get('anzahl'), 10) || 1), preis: toNum(fd.get('preis')) || 0, bluete: fd.getAll('bluete').map(Number), notiz: fd.get('notiz').trim() });
      save(); render(true); plantSheet(p.id); toast('Gespeichert');
    },
    vorlage: fd => vorlageNehmen(+fd.get('i')),
    care: fd => {
      const monate = fd.getAll('monate').map(Number);
      if (!monate.length) { toast('Bitte mindestens einen Monat wählen'); return; }
      const p = S.pflanzen.find(x => x.id === ui.ctx.plantId);
      let c = p.pflege.find(x => x.id === ui.ctx.careId);
      if (!c) { c = { id: uid() }; p.pflege.push(c); }
      Object.assign(c, { typ: fd.get('typ'), titel: fd.get('titel').trim(), monate, anleitung: fd.get('anleitung').trim() });
      save(); render(true); plantSheet(p.id);
    },
    reading: fd => {
      const stand = toNum(fd.get('stand'));
      if (stand == null || stand < 0) { toast('Bitte einen gültigen Zählerstand eingeben'); return; }
      const datum = fd.get('datum'), r = readings(ui.ctx.meterId);
      const before = r.filter(a => a.datum <= datum).pop();
      if (before && stand < before.stand && !confirm('Der Stand ist niedriger als am ' + fmtDate(before.datum) + ' (' + num(before.stand, 3) + '). Trotzdem eintragen (z. B. nach Zählerwechsel)?')) return;
      const a = { id: uid(), zaehlerId: ui.ctx.meterId, datum, stand, notiz: fd.get('notiz').trim() };
      if (/^\d\d:\d\d/.test(fd.get('zeit') || '')) a.zeit = fd.get('zeit').slice(0, 5);
      ['wetter', 'temp'].forEach(k => { const v = fd.get(k).trim().slice(0, 60); if (v) a[k] = v; });
      // Vom Menschen bestätigt: Anzeigeart, Stellenzahl und Komma für die nächste Erkennung merken
      const z = S.zaehler.find(x => x.id === a.zaehlerId), v = ui.lesen && ui.lesen.zid === a.zaehlerId && ui.lesen.erg;
      if (z && v && Math.floor(v.wert) === Math.floor(stand)) z.lesen = { a: ui.lesen.art, n: v.text.length, k: v.k };
      const file = fd.get('foto'), fertig = () => { S.ablesungen.push(a); done('Zählerstand eingetragen ✓'); };
      if (!file || !file.size) { fertig(); return; }
      scaleImage(file, 1280, 0.7).then(data => blobs.put(a.id, data)).then(() => {
        a.foto = 1; fertig();
        if (window.HMSync) window.HMSync.queueBlob(a.id);
      }).catch(err => { toast(err && err.message ? imgError(err) + ' – der Stand wurde ohne Foto eingetragen' : 'Das Foto konnte nicht gespeichert werden – der Stand wurde ohne Foto eingetragen', true); fertig(); });
    },
    rep: fd => {
      let r = S.reparaturen.find(x => x.id === ui.ctx.repId);
      if (!r) { r = { id: uid(), status: 'offen', erstellt: iso(today()), wer: S.settings.name }; S.reparaturen.push(r); }
      Object.assign(r, { titel: fd.get('titel').trim(), ort: fd.get('ort').trim(), prio: fd.get('prio'), notiz: fd.get('notiz').trim() });
      if (fd.get('status') === 'offen') { r.status = 'offen'; delete r.erledigtAm; }
      done('Gespeichert');
    },
    hof: fd => {
      const link = fd.get('link').trim();
      if (link && !safeUrl(link)) { toast('Die Internetseite muss mit http:// oder https:// beginnen'); return; }
      let h = S.abfallinfo.find(x => x.id === ui.ctx.hofId);
      if (!h) { h = { id: uid() }; S.abfallinfo.push(h); }
      Object.assign(h, { titel: fd.get('titel').trim(), adresse: fd.get('adresse').trim(), zeiten: fd.get('zeiten').trim(), link, notiz: fd.get('notiz').trim() });
      done('Gespeichert');
    },
    join: fd => joinCode(fd.get('code')),
    nf: fd => {
      let n = S.notfall.find(x => x.id === ui.ctx.nfId);
      const neu = !n;
      if (!n) n = { id: uid(), art: ui.ctx.nfArt };
      Object.assign(n, { titel: fd.get('titel').trim(), text: (fd.get('text') || '').trim() });
      if (n.art === 'kontakt') n.tel = fd.get('tel').trim();
      withFoto(fd, n, () => { if (neu) S.notfall.push(n); done('Gespeichert'); });
    },
    ger: fd => {
      const link = fd.get('link').trim();
      if (link && !safeUrl(link)) { toast('Der Link muss mit http:// oder https:// beginnen'); return; }
      let g = S.geraete.find(x => x.id === ui.ctx.gerId);
      const neu = !g;
      if (!g) g = { id: uid() };
      Object.assign(g, { name: fd.get('name').trim(), hersteller: fd.get('hersteller').trim(), modell: fd.get('modell').trim(), serie: fd.get('serie').trim(), ort: fd.get('ort').trim(),
        kauf: fd.get('kauf'), garantie: fd.get('garantie'), verbrauch: fd.get('verbrauch').trim(), link, notiz: fd.get('notiz').trim() });
      withFoto(fd, g, () => { if (neu) S.geraete.push(g); save(); render(true); gerSheet(g.id); toast('Gespeichert'); });
    },
    ort: fd => {
      const q = fd.get('q').trim();
      if (q.length < 2) return;
      const geo = cc => fetch('https://geocoding-api.open-meteo.com/v1/search?name=' + encodeURIComponent(q) + '&count=10&language=de&format=json' + (cc ? '&countryCode=' + cc : '')).then(r => r.json()).then(j => j.results || []);
      const rank = c => ({ DE: 0, AT: 1, CH: 2 }[c] == null ? 3 : { DE: 0, AT: 1, CH: 2 }[c]);
      // Postleitzahlen kennt der Wetterdienst nur lückenhaft – dann hilft das freie PLZ-Verzeichnis zippopotam.us.
      const plz = () => fetch('https://api.zippopotam.us/de/' + q).then(r => r.ok ? r.json() : { places: [] }).then(j => (j.places || []).map(p => (
        { name: p['place name'], admin1: p.state, country_code: 'DE', latitude: Number(p.latitude), longitude: Number(p.longitude) })).filter(p => p.name && isNum(p.latitude) && isNum(p.longitude)));
      (/^\d{5}$/.test(q) ? geo('DE').then(a => a.length ? a : plz()) : geo()).then(a => { ortHits = a.sort((x, y) => rank(x.country_code) - rank(y.country_code)).slice(0, 6); render(true); },
        () => toast('Keine Verbindung zum Wetterdienst – bitte später noch einmal', true));
    },
    meter: fd => {
      let z = S.zaehler.find(x => x.id === ui.ctx.meterId);
      if (!z) { z = { id: uid() }; S.zaehler.push(z); }
      Object.assign(z, { name: fd.get('name').trim(), einheit: fd.get('einheit').trim(), nummer: fd.get('nummer').trim() });
      done('Gespeichert');
    },
    proj: fd => {
      let p = S.projekte.find(x => x.id === ui.ctx.projId);
      const neu = !p;
      if (!p) { p = { id: uid(), links: [], material: [] }; S.projekte.push(p); }
      Object.assign(p, { titel: fd.get('titel').trim(), status: fd.get('status'), budget: toNum(fd.get('budget')) || 0, notiz: fd.get('notiz').trim() });
      save(); closeSheet();
      if (neu) location.hash = '#/projekt/' + p.id; else render(true);
    },
    mat: fd => {
      const p = curProj(); let m = p.material.find(x => x.id === ui.ctx.matId);
      if (!m) { m = { id: uid(), gekauft: false }; p.material.push(m); }
      Object.assign(m, { name: fd.get('name').trim(), menge: toNum(fd.get('menge')) || 0, einheit: fd.get('einheit').trim(), preis: toNum(fd.get('preis')) || 0 });
      done();
    },
    link: fd => {
      const url = fd.get('url').trim();
      if (!safeUrl(url)) { toast('Der Link muss mit http:// oder https:// beginnen'); return; }
      curProj().links.push({ id: uid(), url, titel: fd.get('titel').trim() });
      done();
    }
  };

  // ---------- Ereignisse ----------
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-a]');
    if (el && A[el.dataset.a]) { e.preventDefault(); A[el.dataset.a](el); }
  });
  document.addEventListener('submit', e => {
    const f = e.target.closest('form[data-f]');
    if (f && F[f.dataset.f]) { e.preventDefault(); F[f.dataset.f](new FormData(f)); }
  });
  document.addEventListener('change', e => {
    const el = e.target;
    if (el.dataset && el.dataset.c === 'matCheck') {
      const m = curProj().material.find(x => x.id === el.dataset.id); m.gekauft = el.checked; save(); render(true);
    } else if (el.id === 'importFile' && el.files[0]) {
      const rd = new FileReader();
      rd.onload = () => {
        try {
          const d = JSON.parse(rd.result);
          if (!d || !d.v || !Array.isArray(d.tasks) || !Array.isArray(d.pflanzen)) throw new Error('Format');
          if (!confirm('Die aktuellen Daten auf diesem Gerät werden durch die Sicherung ersetzt.' + (window.HMSync && window.HMSync.code ? ' Das gilt dann auch für alle anderen Geräte im Haushalt.' : '') + ' Fortfahren?')) return;
          d.settings = S.settings;
          const img = d.plan && typeof d.plan.img === 'string' && d.plan.img.startsWith('data:image/') ? d.plan.img : null;
          delete d.plan;
          S = norm(d);
          const ok = save(), okImg = setPlanImg(img);
          render();
          if (ok && !okImg) toast('Sicherung eingespielt – das Luftbild passte nicht in den Speicher', true);
          else if (ok) toast('Sicherung eingespielt');
        } catch (err) { toast('Das ist keine gültige Sicherungsdatei'); }
      };
      rd.readAsText(el.files[0]);
    }
  });
  // Bisherige Zählerstände (.csv) einlesen
  document.addEventListener('change', e => {
    if (e.target.id !== 'csvFile' || !e.target.files[0]) return;
    const rd = new FileReader();
    rd.onload = () => {
      try {
        let text;
        try { text = new TextDecoder('utf-8', { fatal: true }).decode(rd.result); } catch (x) { text = new TextDecoder('windows-1252').decode(rd.result); } // Excel speichert oft nicht in UTF-8
        const r = csvReadings(text);
        if (!r.rows.length) throw new Error('leer');
        const neuZ = r.cols.filter(c => c.name && !S.zaehler.some(z => z.name.toLowerCase() === c.name.toLowerCase()));
        if (!confirm(r.rows.length + ' Zählerstände gefunden für: ' + r.cols.filter(c => c.name).map(c => c.name).join(', ') + '.' +
          (neuZ.length ? '\n\nNeu angelegt werden: ' + neuZ.map(c => c.name + (c.einheit ? ' (' + c.einheit + ')' : '')).join(', ') + '.' : '') +
          (r.fehler ? '\n\n' + r.fehler + ' Einträge sind unlesbar und werden übersprungen.' : '') + '\n\nJetzt einlesen?')) return;
        const ids = r.cols.map(c => {
          if (!c.name) return null;
          let z = S.zaehler.find(x => x.name.toLowerCase() === c.name.toLowerCase());
          if (!z) { z = { id: uid(), name: c.name, einheit: c.einheit, nummer: '' }; S.zaehler.push(z); }
          return z.id;
        });
        const da = new Set(S.ablesungen.map(a => a.zaehlerId + '|' + a.datum));
        let neu = 0;
        r.rows.forEach(x => {
          const k = ids[x.col] + '|' + x.datum;
          if (da.has(k)) return; // für diesen Tag gibt es schon einen Stand
          da.add(k); S.ablesungen.push(Object.assign({ id: uid(), zaehlerId: ids[x.col], datum: x.datum, stand: x.stand, notiz: '' }, x.mehr)); neu++;
        });
        save(); render(true);
        toast(neu + ' Zählerstände eingelesen' + (r.rows.length - neu ? ', ' + (r.rows.length - neu) + ' waren schon vorhanden' : ''), true);
      } catch (err) { toast('Die Datei konnte nicht gelesen werden – bitte die Vorlage als Muster nehmen', true); }
    };
    rd.readAsArrayBuffer(e.target.files[0]);
    e.target.value = '';
  });
  // Pflanzenliste (.json) einlesen – ersetzt die vorhandene Liste oder ergänzt sie
  document.addEventListener('change', e => {
    if (e.target.id !== 'pflFile' || !e.target.files[0]) return;
    const rd = new FileReader();
    rd.onload = () => {
      try {
        const j = JSON.parse(rd.result), list = Array.isArray(j) ? j : j && j.pflanzen;
        if (!Array.isArray(list)) throw new Error('Format');
        const txt = (v, n) => typeof v === 'string' ? v.trim().slice(0, n || 200) : '';
        const neu = list.filter(x => x && typeof x === 'object' && txt(x.name)).map(x => {
          const p = { id: uid(), name: txt(x.name), botanisch: txt(x.botanisch), sorte: txt(x.sorte), kat: txt(x.kat), standort: txt(x.standort),
            status: x.status === 'vorschlag' ? 'vorschlag' : 'gepflanzt', bluete: x.bluete, anzahl: isNum(x.anzahl) && x.anzahl > 0 ? Math.round(x.anzahl) : 1, notiz: txt(x.notiz, 2000),
            pflege: (Array.isArray(x.pflege) ? x.pflege : []).filter(c => c && typeof c === 'object').map(c => ({ id: uid(), typ: txt(c.typ, 20) || 'sonst', titel: txt(c.titel), monate: c.monate, anleitung: txt(c.anleitung, 4000) })) };
          if (isNum(x.preis) && x.preis > 0) p.preis = x.preis;
          if (x.pos && isNum(x.pos.x) && isNum(x.pos.y)) p.pos = { x: Math.min(100, Math.max(0, x.pos.x)), y: Math.min(100, Math.max(0, x.pos.y)) };
          if (Array.isArray(x.pos2)) p.pos2 = x.pos2.slice(0, 500).map(ortOk);
          return p;
        });
        if (!neu.length) throw new Error('leer');
        const ersetzen = S.pflanzen.length > 0 && confirm(neu.length + ' Pflanzen gefunden.\n\nOK = die vorhandenen ' + S.pflanzen.length + ' Pflanzen durch diese Liste ERSETZEN' + (S.pflanzen.some(p => p.fotos && p.fotos.length) ? ' (ihre Fotos werden gelöscht)' : '') + '.\nAbbrechen = weitere Auswahl.');
        if (!ersetzen && S.pflanzen.length && !confirm('Die ' + neu.length + ' Pflanzen zur vorhandenen Liste HINZUFÜGEN?')) return;
        if (ersetzen) S.pflanzen.forEach(dropPflFotos);
        S.pflanzen = ersetzen ? neu : S.pflanzen.concat(neu);
        S = norm(S); save(); render(true);
        toast(neu.length + ' Pflanzen ' + (ersetzen ? 'eingelesen, alte Liste ersetzt' : 'hinzugefügt'));
      } catch (err) { toast('Das ist keine gültige Pflanzenliste', true); }
    };
    rd.readAsText(e.target.files[0]);
    e.target.value = '';
  });
  // Geräteliste (.json) einlesen – z. B. aus dem Anlagen-Steckbrief erzeugt
  document.addEventListener('change', e => {
    if (e.target.id !== 'gerFile' || !e.target.files[0]) return;
    const rd = new FileReader();
    rd.onload = () => {
      try {
        const j = JSON.parse(rd.result), list = Array.isArray(j) ? j : j && j.geraete;
        if (!Array.isArray(list)) throw new Error('Format');
        const txt = v => typeof v === 'string' ? v.trim().slice(0, 2000) : '';
        let neu = 0;
        list.forEach(x => {
          if (!x || typeof x !== 'object' || !txt(x.name)) return;
          if (S.geraete.some(g => g.name === txt(x.name))) return; // schon vorhanden
          const link = txt(x.link);
          S.geraete.push({ id: uid(), name: txt(x.name), hersteller: txt(x.hersteller), modell: txt(x.modell), serie: txt(x.serie), ort: txt(x.ort),
            kauf: isDate(x.kauf) ? x.kauf : '', garantie: isDate(x.garantie) ? x.garantie : '', verbrauch: txt(x.verbrauch), link: safeUrl(link) ? link : '', notiz: txt(x.notiz) });
          neu++;
        });
        save(); render(true);
        toast(neu ? neu + (neu === 1 ? ' Gerät' : ' Geräte') + ' importiert' : 'Alle Geräte aus der Datei sind schon vorhanden');
      } catch (err) { toast('Das ist keine gültige Geräteliste', true); }
    };
    rd.readAsText(e.target.files[0]);
    e.target.value = '';
  });
  // Fotos zu einer Pflanze hinzufügen
  document.addEventListener('change', e => {
    if (e.target.id !== 'pfFile' || !e.target.files.length) return;
    const files = Array.from(e.target.files);
    e.target.value = '';
    pflFotosDazu(ui.ctx.plantId, files);
  });
  document.addEventListener('change', e => { if (e.target.name !== 'foto' || e.target.type !== 'file') return; fotoVorschau(e.target); if (e.target.closest('[data-f=reading]')) zlStart(e.target.files[0]); });
  // Dateien zu einem Gerät hinzufügen
  document.addEventListener('change', e => {
    if (e.target.id !== 'datFile' || !e.target.files.length) return;
    const neu = e.target.hasAttribute('capture'); // Kamerafotos heißen sonst alle „image.jpg“
    const files = Array.from(e.target.files).map(f => neu ? new File([f], 'Foto vom ' + fmtDate(today()) + '.jpg', { type: f.type || 'image/jpeg' }) : f);
    e.target.value = '';
    dateienDazu(ui.ctx.gerId, files);
  });
  // Abfuhrkalender (.ics) einlesen
  document.addEventListener('change', e => {
    if (e.target.id !== 'icsFile' || !e.target.files[0]) return;
    const file = e.target.files[0], rd = new FileReader();
    e.target.value = '';
    rd.onload = () => {
      const k = parseIcs(rd.result);
      if (!k.termine.length) { toast(k.rrule ? 'Diese Datei enthält nur Serientermine – bitte beim Abfallbetrieb die Datei mit Einzelterminen laden' : 'In dieser Datei wurden keine Termine gefunden', true); return; }
      const grenze = iso(addDays(today(), -60));
      const termine = k.termine.filter(t => t.d >= grenze);
      if (!termine.length) { toast('Alle Termine in dieser Datei liegen in der Vergangenheit', true); return; }
      const name = (k.name || file.name.replace(/\.[^.]+$/, '') || 'Abfuhrkalender').slice(0, 60);
      const alt = S.muell.find(x => x.name === name);
      if (alt) alt.termine = termine; else S.muell.push({ id: uid(), name, termine });
      save(); render(true);
      toast(termine.length + ' Termine ' + (alt ? 'aktualisiert' : 'importiert') + (k.rrule ? ' – Serientermine wurden übersprungen' : ''), !!k.rrule);
    };
    rd.onerror = () => toast('Die Datei konnte nicht gelesen werden', true);
    rd.readAsText(file);
  });
  // Grundstücksplan: Suche, eigenes Luftbild, Punkte verschieben
  document.addEventListener('input', e => { if (e.target.id === 'planSearch') { ui.planQ = e.target.value; planFilter(); } });
  document.addEventListener('change', e => {
    if (e.target.id !== 'planFile' || !e.target.files[0]) return;
    const file = e.target.files[0];
    e.target.value = '';
    scaleImage(file, 1600, 0.8).then(data => {
      const old = planImg;
      if (userPlanImg(data)) { render(true); toast('Luftbild übernommen – Positionen bitte prüfen'); }
      else { setPlanImg(old); toast('Das Luftbild passt nicht in den Speicher des Geräts – es wurde nicht übernommen.', true); }
    }).catch(err => toast(imgError(err), true));
  });
  // Positionen anpassen: Pflanze wählen (Punkt antippen oder aus der Liste), dann auf die richtige Stelle tippen.
  // Mit der Maus lässt sich ein Punkt zusätzlich ziehen; am Handy würde der Finger ihn verdecken.
  let drag = null, gezogen = false;
  const planProzent = e => { const r = $('#plan').getBoundingClientRect(); return r.width && r.height ? { x: +Math.max(0, Math.min(100, (e.clientX - r.left) / r.width * 100)).toFixed(2), y: +Math.max(0, Math.min(100, (e.clientY - r.top) / r.height * 100)).toFixed(2) } : null; };
  const planPin = id => [...document.querySelectorAll('#plan .pin')].find(el => el.dataset.pid === id && +el.dataset.i === (ui.planIdx || 0));
  function planWahl(id, zeigen, idx) {
    ui.planSel = id || null; ui.planIdx = idx || 0;
    const plan = $('#plan'), sel = $('#planSel'); if (!plan) return;
    plan.classList.toggle('setzen', !!id);
    plan.querySelectorAll('.pin').forEach(el => el.classList.toggle('wahl', el.dataset.pid === id && +el.dataset.i === ui.planIdx));
    if (sel) sel.value = id || '';
    const h = $('#planTipp'); const le = planLeiste(), kn = $('#planKn'); if (h) h.textContent = le.tipp; if (kn) kn.innerHTML = le.kn;
    const pin = id && planPin(id), box = $('#planbox');
    if (zeigen && pin && box) box.scrollTo({ left: pin.offsetLeft - box.clientWidth / 2, top: pin.offsetTop - box.clientHeight / 2, behavior: 'smooth' });
  }
  const planMerken = p => { ui.planUndo = { id: p.id, pos: p.pos ? Object.assign({}, p.pos) : null, pos2: p.pos2 ? p.pos2.map(o => o && Object.assign({}, o)) : null, anzahl: p.anzahl }; };
  function planSetzen(id, pos) {
    const p = S.pflanzen.find(x => x.id === id), pin = planPin(id), i = ui.planIdx || 0; if (!p || !pos) return;
    planMerken(p);
    if (i) { p.pos2 = Array.from({ length: Math.max(i, (p.pos2 || []).length) }, (_, k) => (p.pos2 || [])[k] || null); p.pos2[i - 1] = pos; } else p.pos = pos;
    save();
    if (pin) { pin.style.left = pos.x + '%'; pin.style.top = pos.y + '%'; }
    const u = $('#planUndo'); if (u) u.disabled = false;
  }
  function planZoom(z) {
    const box = $('#planbox'), plan = $('#plan'); if (!box || !plan) return;
    const mx = (box.scrollLeft + box.clientWidth / 2) / plan.offsetWidth, my = (box.scrollTop + box.clientHeight / 2) / plan.offsetHeight;
    ui.planZoom = Math.max(1, Math.min(4, z));
    box.classList.toggle('gross', ui.planZoom > 1); plan.style.width = ui.planZoom * 100 + '%';
    box.scrollLeft = mx * plan.offsetWidth - box.clientWidth / 2; box.scrollTop = my * plan.offsetHeight - box.clientHeight / 2;
    const s = $('#planStufe'); if (s) s.textContent = ui.planZoom + '×';
  }
  // Ausschnitt merken, damit ein Neuzeichnen (z. B. durch den Abgleich) ihn nicht verschiebt
  document.addEventListener('scroll', e => { if (e.target.id === 'planbox') ui.planPos = [e.target.scrollLeft, e.target.scrollTop]; }, true);
  document.addEventListener('pointerdown', e => {
    gezogen = false;
    const pin = e.pointerType === 'mouse' && !ui.planSel && e.target.closest('.plan.edit .pin');
    if (pin) drag = { pin, x: e.clientX, y: e.clientY };
  });
  document.addEventListener('pointermove', e => {
    if (!drag) return;
    const plan = $('#plan');
    if (!plan || !plan.contains(drag.pin)) { drag = null; return; } // Ansicht hat inzwischen gewechselt
    if (!gezogen && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 5) return;
    gezogen = true;
    const pos = planProzent(e); if (!pos) return;
    drag.pos = pos; drag.pin.classList.add('hit'); drag.pin.style.left = pos.x + '%'; drag.pin.style.top = pos.y + '%';
  });
  const endDrag = () => { if (!drag) return; if (gezogen && drag.pos) { ui.planIdx = +drag.pin.dataset.i; planSetzen(drag.pin.dataset.pid, drag.pos); } drag.pin.classList.remove('hit'); drag = null; };
  document.addEventListener('pointerup', endDrag);
  document.addEventListener('pointercancel', endDrag);
  document.addEventListener('click', e => {
    if (!e.target.closest('.plan.edit')) return;
    if (gezogen) { gezogen = false; return; } // gehört noch zum Ziehen
    if (ui.planSel) {
      const id = ui.planSel; planSetzen(id, planProzent(e)); const p = S.pflanzen.find(x => x.id === id), o = p ? punktOffen(p) : -1;
      if (o < 0) planWahl(null); else planWahl(id, false, o); // gleich der nächste noch offene Punkt
      toast('Position gespeichert'); return;
    }
    const pin = e.target.closest('.pin'); if (pin) planWahl(pin.dataset.pid, false, +pin.dataset.i);
  });
  document.addEventListener('change', e => { if (e.target.id !== 'planSel') return; const p = S.pflanzen.find(x => x.id === e.target.value); planWahl(e.target.value, true, p ? Math.max(0, punktOffen(p)) : 0); });

  window.addEventListener('hashchange', () => { if (/^#haushalt=/i.test(location.hash)) { checkJoinLink(); return; } closeSheet(); render(); });

  // Schnittstelle für den Abgleich (js/sync.js)
  window.HM = {
    colls: COLLS,
    get: () => S,
    seed: () => norm(window.SEED()),
    set(next) { next.settings = S.settings; next.v = S.v; S = norm(next); saveLocal(); syncPlanImg(); render(true); },
    status() { if (route().name === 'mehr' && !(document.activeElement && document.activeElement.form)) render(true); },
    toast,
    // Messwert der eigenen Wetterstation (von Home Assistant in den Haushalt geschrieben)
    station(v) {
      station = v && typeof v === 'object' && isNum(v.t) && isNum(v.ts) ? { t: v.t, ts: v.ts } : null;
      if (station) {
        ['druck', 'dt', 'wind', 'boen', 'feuchte'].forEach(k => { if (isNum(v[k])) station[k] = v[k]; });
        if (typeof v.tend === 'string' && v.tend && !/^(unknown|unavailable|none)$/i.test(v.tend)) station.tend = v.tend.slice(0, 80);
        if (v.regen === true || v.regen === 'on') station.regen = true;
      }
      lsSet(KEY_ST, station ? JSON.stringify(station) : '');
      if (route().name === 'heute') render(true);
    },
    // Daten für das Hochladen: Luftbild nur, wenn es von diesem Gerät stammt bzw. dem Haushaltsstand entspricht
    async blobData(id) {
      if (id !== 'plan') return blobs.local(id);
      const m = planMeta();
      return planImg && m && String(m.t) === (lsGet(KEY_IMGT) || '') ? planImg : null;
    }
  };

  render();
  window.addEventListener('load', checkJoinLink);
  // ----- Updates: Die Version steht in sw.js. Einträge liegen getrennt davon im Gerätespeicher und bleiben beim Neuladen erhalten. -----
  let updNeu = false, updReg = null;
  const updFrei = () => !sheet.open && !/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName || '');
  async function updPruefen(laut) {
    try {
      if (updReg) updReg.update().catch(() => {});
      const m = /hausmeister-(\d{8}-\d{4})/.exec(await fetch('sw.js', { cache: 'no-store' }).then(r => r.ok ? r.text() : ''));
      if (!m) throw new Error('keine Version');
      if (VERSION === 'dev' || m[1] === VERSION) { if (laut) toast('Du hast die neueste Version ✓'); return; }
      updNeu = true;
      if ($('#updbar')) return;
      const b = document.createElement('div'); b.id = 'updbar'; b.className = 'updbar'; b.setAttribute('role', 'status');
      b.innerHTML = '<span>Neue Version ist da</span><button class="btn primary sm" data-a="updLaden">Jetzt laden</button><button class="x" data-a="updSpaeter" aria-label="Später">' + icon('x') + '</button>';
      document.body.appendChild(b);
    } catch (e) { if (laut) toast('Gerade keine Verbindung – bitte später noch einmal versuchen', true); }
  }
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') updPruefen();
    else if (updNeu && updFrei()) location.reload(); // im Hintergrund still aktualisieren, nie bei offenem Formular
  });
  setInterval(() => updPruefen(), 3600e3);
  setTimeout(() => updPruefen(), 4000);
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').then(r => { updReg = r; }).catch(() => {});
})();
