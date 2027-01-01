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
    check: '<path d="M20 6 9 17l-5-5"/>', plus: '<path d="M12 5v14M5 12h14"/>', x: '<path d="M18 6 6 18M6 6l12 12"/>',
    chev: '<path d="m9 18 6-6-6-6"/>', edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    schnitt: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.12 15.88M14.47 14.48 20 20M8.12 8.12 12 12"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>'
  };
  const icon = n => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + I[n] + '</svg>';

  // ---------- Speicher ----------
  const KEY = 'hausmeister.v1', KEY_IMG = 'hausmeister.plan';
  const isDate = s => typeof s === 'string' && /^\d{4}-\d\d-\d\d$/.test(s);
  const isNum = v => typeof v === 'number' && isFinite(v);
  // Bringt geladene oder eingespielte Daten in die erwartete Form, damit fehlende Felder die App nicht lahmlegen.
  function norm(d) {
    const objs = a => Array.isArray(a) ? a.filter(x => x && typeof x === 'object') : [];
    const months = a => Array.isArray(a) ? a.map(Number).filter(m => m >= 1 && m <= 12) : [];
    ['tasks', 'log', 'zaehler', 'ablesungen', 'pflanzen', 'projekte'].forEach(k => { d[k] = objs(d[k]); });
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
    if (!d) d = window.SEED();
    try { planImg = localStorage.getItem(KEY_IMG); } catch (e) { /* kein Speicher */ }
    if (d.plan) { // früherer Stand: Bild lag in den Hauptdaten
      const old = d.plan.img; delete d.plan;
      if (old && !planImg) { planImg = old; try { localStorage.setItem(KEY, JSON.stringify(d)); localStorage.setItem(KEY_IMG, old); } catch (e) { /* bleibt bis zum Neustart im Speicher */ } }
    }
    return d;
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); return true; }
    catch (e) { toast('Nicht gespeichert – der Speicher des Geräts ist voll. Bitte unter „Mehr“ eine Sicherung herunterladen.', true); return false; }
  }
  function setPlanImg(v) {
    planImg = v || null;
    try { if (planImg) localStorage.setItem(KEY_IMG, planImg); else localStorage.removeItem(KEY_IMG); return true; } catch (e) { return false; }
  }
  const ui = { gartenTab: 'aufgaben', monat: new Date().getMonth() + 1, pflFilter: 'gepflanzt', hausKat: 'Alle', ctx: null };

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
    const meters = S.zaehler.map(z => {
      const r = readings(z.id), l = r[r.length - 1];
      const alt = l ? days(parse(l.datum), today()) : null;
      return '<div class="row"><span class="grow"><b>' + esc(z.name) + '</b><br><span class="muted small">' +
        (l ? num(l.stand, 3) + ' ' + esc(z.einheit) + ' · ' + (alt === 0 ? 'heute' : 'vor ' + alt + ' Tagen') : 'noch kein Stand erfasst') +
        '</span></span><button class="btn sm' + (alt == null || alt >= 28 ? ' primary' : '') + '" data-a="readAdd" data-id="' + z.id + '">Ablesen</button></div>';
    }).join('');
    return '<div class="head"><div><h1>' + gruss + '</h1><p>' + esc(datum) + '</p></div></div>' +
      '<div class="tiles">' +
      '<a class="tile ' + (jetzt.length ? 'warn' : 'good') + '" href="#/heute"><b>' + jetzt.length + '</b><span>jetzt zu tun</span></a>' +
      '<a class="tile" href="#/heute"><b>' + bald.length + '</b><span>in den nächsten 14 Tagen</span></a>' +
      '<a class="tile" href="#/garten"><b>' + blueht.length + '</b><span>blühen im ' + MONL[m - 1] + '</span></a>' +
      '</div>' +
      (jetzt.length ? '' : '<h2 class="sec">Jetzt zu tun</h2><div class="empty">Alles erledigt – nichts ist gerade fällig. 🌿</div>') +
      (jHaus.length ? '<h2 class="sec">Haus – jetzt zu tun <span>' + jHaus.length + '</span></h2><div class="stack">' + jHaus.map(x => taskCard(x.t, x.st)).join('') + '</div>' : '') +
      (jGarten.length ? '<h2 class="sec">Garten – jetzt zu tun <span>' + jGarten.length + '</span></h2><div class="stack">' + jGarten.map(x => taskCard(x.t, x.st)).join('') + '</div>' : '') +
      (bald.length ? '<h2 class="sec">Demnächst <span>' + bald.length + '</span></h2><div class="stack">' + bald.map(x => taskCard(x.t, x.st)).join('') + '</div>' : '') +
      '<h2 class="sec">Zählerstände</h2><div class="card">' + (meters || '<span class="muted">Noch keine Zähler angelegt.</span>') + '</div>' +
      (neu.length ? '<h2 class="sec">Noch nie protokolliert <span>' + neu.length + '</span></h2><div class="card"><p class="muted">Diese Wartungen haben noch kein Datum. Trage beim nächsten Mal einfach „Erledigt“ ein (auch rückwirkend mit dem letzten bekannten Datum) – ab dann erinnert dich die App rechtzeitig.</p><p style="margin-top:10px"><a class="btn sm" href="#/haus">Zur Wartungsliste</a></p></div>' : '') +
      (blueht.length ? '<h2 class="sec">Blüht gerade</h2><div class="pills">' + blueht.map(p => '<button data-a="plant" data-id="' + p.id + '">' + esc(plantName(p)) + '</button>').join('') + '</div>' : '');
  };

  V.haus = () => {
    const tasks = S.tasks.filter(t => t.bereich === 'haus');
    const kats = ['Alle'].concat([...new Set(tasks.map(t => t.kat))]);
    if (!kats.includes(ui.hausKat)) ui.hausKat = 'Alle';
    const list = sorted(tasks.filter(t => ui.hausKat === 'Alle' || t.kat === ui.hausKat));
    return '<div class="head"><div><h1>Haus & Wartung</h1><p>' + tasks.length + ' wiederkehrende Aufgaben</p></div>' +
      '<button class="btn primary" data-a="taskNew" data-id="haus">' + icon('plus') + 'Aufgabe</button></div>' +
      '<div class="pills">' + kats.map(k => '<button class="' + (k === ui.hausKat ? 'on' : '') + '" data-a="hausKat" data-id="' + esc(k) + '">' + esc(k) + '</button>').join('') + '</div>' +
      '<div class="stack">' + list.map(x => taskCard(x.t, x.st)).join('') + '</div>';
  };

  // ----- Zähler -----
  const readings = zid => S.ablesungen.filter(a => a.zaehlerId === zid).sort((a, b) => a.datum < b.datum ? -1 : a.datum > b.datum ? 1 : 0);
  V.zaehler = () => {
    const cards = S.zaehler.map(z => {
      const r = readings(z.id), l = r[r.length - 1], p = r[r.length - 2];
      let delta = '';
      if (l && p) {
        const d = l.stand - p.stand, t = Math.max(1, days(parse(p.datum), parse(l.datum)));
        delta = '<p class="muted small">' + (d >= 0 ? '+' : '') + num(d, 3) + ' ' + esc(z.einheit) + ' seit ' + fmtDate(p.datum) +
          ' · ⌀ ' + num(d / t, 2) + ' ' + esc(z.einheit) + '/Tag · hochgerechnet ' + num(d / t * 365, 0) + ' ' + esc(z.einheit) + '/Jahr</p>';
      }
      // Verbrauch pro Tag zwischen den Ablesungen
      const seg = [];
      for (let i = 1; i < r.length; i++) {
        const t = Math.max(1, days(parse(r[i - 1].datum), parse(r[i].datum)));
        seg.push({ v: Math.max(0, (r[i].stand - r[i - 1].stand) / t), bis: r[i].datum, von: r[i - 1].datum, d: r[i].stand - r[i - 1].stand });
      }
      const s12 = seg.slice(-12), max = Math.max.apply(null, s12.map(s => s.v).concat([0.0001]));
      const chart = s12.length >= 2 ? '<div class="bars" role="img" aria-label="Verbrauch pro Tag je Ableseintervall">' +
        s12.map(s => '<div style="height:' + Math.max(3, s.v / max * 100) + '%" title="' + fmtShort(s.von) + '–' + fmtShort(s.bis) + ': ' + num(s.d, 3) + ' ' + esc(z.einheit) + ' (' + num(s.v, 2) + '/Tag)"></div>').join('') +
        '</div><div class="bars-x"><span>' + fmtShort(s12[0].bis) + '</span><span>Verbrauch pro Tag</span><span>' + fmtShort(s12[s12.length - 1].bis) + '</span></div>' : '';
      const hist = r.slice(-6).reverse().map(a => '<div class="row"><span class="grow">' + fmtDate(a.datum) + (a.notiz ? ' <span class="muted small">· ' + esc(a.notiz) + '</span>' : '') +
        '</span><span class="num">' + num(a.stand, 3) + ' ' + esc(z.einheit) + '</span><button class="x" data-a="readDel" data-id="' + a.id + '" aria-label="Ablesung löschen">' + icon('x') + '</button></div>').join('');
      return '<div class="card"><div class="meter-top"><div><h3>' + esc(z.name) + '</h3><span class="muted small">' + (z.nummer ? 'Nr. ' + esc(z.nummer) : 'Zählernummer nicht hinterlegt') + '</span></div>' +
        '<button class="x" data-a="meterEdit" data-id="' + z.id + '" aria-label="Zähler bearbeiten">' + icon('edit') + '</button></div>' +
        '<div class="meter-val">' + (l ? num(l.stand, 3) : '–') + ' <small>' + esc(z.einheit) + '</small></div>' +
        '<p class="muted small">' + (l ? 'Stand vom ' + fmtDate(l.datum) : 'Noch keine Ablesung') + '</p>' + delta + chart +
        '<p style="margin-top:14px"><button class="btn primary block" data-a="readAdd" data-id="' + z.id + '">' + icon('plus') + 'Zählerstand eintragen</button></p>' +
        (hist ? '<div class="rows">' + hist + '</div>' : '') + '</div>';
    }).join('');
    return '<div class="head"><div><h1>Zählerstände</h1><p>Ablesen, Verbrauch im Blick behalten</p></div>' +
      '<button class="btn" data-a="meterNew">' + icon('plus') + 'Zähler</button></div>' +
      (cards ? '<div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(300px,1fr))">' + cards + '</div>' : '<div class="empty">Noch keine Zähler angelegt.</div>');
  };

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
        '<button class="card plant" data-a="plant" data-id="' + p.id + '"><span><b>' + esc(plantName(p)) + '</b>' + ((p.anzahl || 1) > 1 ? ' <span class="chip">' + p.anzahl + ' ×</span>' : '') + '</span>' +
        '<em>' + esc(p.botanisch || '') + '</em><span class="small muted">' + esc(p.kat || '') + '</span>' +
        '<span class="months" aria-label="Blütezeit">' + MON.map((n, i) => '<span class="' + ((p.bluete || []).includes(i + 1) ? 'on' : '') + (i + 1 === cur ? ' cur' : '') + '">' + n[0] + '</span>').join('') + '</span></button>').join('') + '</div>').join('')
        : '<div class="empty">Keine Pflanzen in dieser Ansicht.</div>');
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
      g.forEach((p, i) => { const xy = p.pos && isNum(p.pos.x) && isNum(p.pos.y) ? [p.pos.x, p.pos.y] : along(line, (i + 0.5) / g.length); out.push({ p, x: xy[0], y: xy[1] }); });
    });
    return out;
  }
  const pinKind = p => /obst/i.test(p.kat || '') ? 'obst' : /staude|gras|halbstrauch/i.test(p.kat || '') ? 'staude' : 'gehoelz';
  function gartenPlan() {
    const img = planImg || 'img/grundstueck.png';
    const pins = planPositions().map(o => '<button class="pin k-' + pinKind(o.p) + '" style="left:' + o.x.toFixed(2) + '%;top:' + o.y.toFixed(2) + '%" data-pid="' + o.p.id + '" ' +
      'data-s="' + esc((plantName(o.p) + ' ' + (o.p.botanisch || '') + ' ' + (o.p.standort || '') + ' ' + (o.p.kat || '')).toLowerCase()) + '" ' +
      (ui.planEdit ? '' : 'data-a="plant" data-id="' + o.p.id + '" ') + 'aria-label="' + esc(plantName(o.p)) + '"><span>' + esc(plantName(o.p)) + '</span></button>').join('');
    return '<form class="f" style="margin-bottom:12px" onsubmit="return false"><input type="search" id="planSearch" placeholder="Pflanze suchen, z. B. Lavendel oder Flieder" value="' + esc(ui.planQ || '') + '" aria-label="Pflanze auf dem Plan suchen"></form>' +
      '<div class="pills"><button class="' + (ui.planShow ? 'on' : '') + '" data-a="planShow">Alle Punkte zeigen</button>' +
      '<button class="' + (ui.planEdit ? 'on' : '') + '" data-a="planEdit">' + (ui.planEdit ? 'Fertig mit Verschieben' : 'Positionen anpassen') + '</button>' +
      '<button data-a="planImg">Eigenes Luftbild</button>' + (planImg ?'<button data-a="planImgReset">Standardbild</button>' : '') + '</div>' +
      '<div class="plan' + (ui.planShow || ui.planEdit ? ' show' : '') + (ui.planEdit ? ' edit' : '') + '" id="plan"><img src="' + esc(img) + '" alt="Luftbild des Grundstücks" draggable="false" onerror="this.parentNode.classList.add(\'leer\');this.remove()">' + pins + '</div>' +
      '<input type="file" id="planFile" accept="image/*" hidden>' +
      '<p class="muted small" id="planHint" style="margin:10px 4px">' + (ui.planEdit ? 'Ziehe jeden Punkt an die richtige Stelle – die Position wird sofort gespeichert.'
        : 'Die Pflanzen liegen unsichtbar über dem Bild: Tippe auf eine Stelle oder suche nach einem Namen. Die Startpositionen sind geschätzt – mit „Positionen anpassen“ schiebst du sie zurecht.') + '</p>' +
      '<div class="legend"><span><i class="k-gehoelz"></i>Ziergehölz</span><span><i class="k-obst"></i>Obst & Beeren</span><span><i class="k-staude"></i>Stauden & Gräser</span></div>';
  }
  function planFilter() {
    const q = (ui.planQ || '').trim().toLowerCase(), plan = $('#plan');
    if (!plan) return;
    let n = 0;
    plan.querySelectorAll('.pin').forEach(el => { const hit = !!q && el.dataset.s.includes(q); el.classList.toggle('hit', hit); if (hit) n++; });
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
      '<h2 class="sec">Datensicherung</h2><div class="card"><p class="muted">Alle Daten liegen nur auf diesem Gerät im Browser (' + kb + ' kB, ' + S.log.length + ' Protokolleinträge). Mit einer Sicherungsdatei kannst du sie aufbewahren oder auf ein anderes Gerät übertragen.</p>' +
      '<p style="margin-top:12px;display:flex;gap:10px;flex-wrap:wrap"><button class="btn" data-a="export">Sicherung herunterladen</button><button class="btn" data-a="import">Sicherung einspielen</button></p>' +
      '<input type="file" id="importFile" accept="application/json,.json" hidden></div>' +
      '<h2 class="sec">Protokoll</h2><div class="card">' + (S.log.length ? '<div class="rows" style="margin-top:0;border-top:0">' +
        S.log.slice().sort((a, b) => a.datum < b.datum ? 1 : -1).slice(0, 30).map(l => { const t = findTask(l.taskId); return '<div class="row"><span class="grow">' + esc(t ? t.titel : 'Gelöschte Aufgabe') + '<br><span class="muted small">' + fmtDate(l.datum) + (l.wer ? ' · ' + esc(l.wer) : '') + (l.notiz ? ' · ' + esc(l.notiz) : '') + '</span></span></div>'; }).join('') + '</div>'
        : '<p class="muted">Noch nichts protokolliert.</p>') + '</div>' +
      '<h2 class="sec">Zurücksetzen</h2><div class="card"><p class="muted">Löscht alle Einträge und stellt die Startdaten wieder her.</p><p style="margin-top:12px"><button class="btn danger" data-a="reset">Alles zurücksetzen</button></p></div>';
  };

  // ---------- Navigation / Rendern ----------
  const NAV = [['heute', 'Heute'], ['haus', 'Haus'], ['zaehler', 'Zähler'], ['garten', 'Garten'], ['projekte', 'Projekte'], ['mehr', 'Mehr']];
  function route() {
    const p = location.hash.replace(/^#\/?/, '').split('/');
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
    const active = r.name === 'projekt' ? 'projekte' : r.name;
    $('#nav').innerHTML = '<div class="brand"><img src="icon.svg" alt="">Hausmeister</div>' + NAV.map(x =>
      '<a href="#/' + x[0] + '" class="' + (active === x[0] ? 'on' : '') + '"' + (active === x[0] ? ' aria-current="page"' : '') + '>' + icon(x[0]) + '<span>' + x[1] + '</span>' +
      (x[0] === 'heute' && n ? '<span class="badge">' + n + '</span>' : '') + '</a>').join('');
    $('#view').innerHTML = html;
    window.scrollTo(0, keepScroll ? y : 0);
    planFilter();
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

  function field(f) {
    const v = f.value == null ? '' : f.value, req = f.required ? ' required' : '';
    if (f.type === 'monate') return '<label>' + esc(f.label) + '</label><div class="mchips">' + MON.map((n, i) =>
      '<label><input type="checkbox" name="' + f.name + '" value="' + (i + 1) + '"' + ((v || []).includes(i + 1) ? ' checked' : '') + '><span>' + n + '</span></label>').join('') + '</div>';
    if (f.type === 'select') return '<label>' + esc(f.label) + '<select name="' + f.name + '">' + f.options.map(o => '<option value="' + esc(o[0]) + '"' + (o[0] === v ? ' selected' : '') + '>' + esc(o[1]) + '</option>').join('') + '</select></label>';
    if (f.type === 'textarea') return '<label>' + esc(f.label) + '<textarea name="' + f.name + '"' + req + '>' + esc(v) + '</textarea></label>';
    if (f.type === 'dec') return '<label>' + esc(f.label) + '<input name="' + f.name + '" inputmode="decimal" value="' + esc(v === '' ? '' : String(v).replace('.', ',')) + '"' + req + ' placeholder="' + esc(f.ph || '') + '"></label>';
    return '<label>' + esc(f.label) + '<input type="' + (f.type || 'text') + '" name="' + f.name + '" value="' + esc(v) + '"' + req + (f.list ? ' list="dl-' + f.name + '"' : '') + ' placeholder="' + esc(f.ph || '') + '">' +
      (f.list ? '<datalist id="dl-' + f.name + '">' + f.list.map(o => '<option value="' + esc(o) + '">').join('') + '</datalist>' : '') + '</label>';
  }
  function formSheet(title, name, fields, opts) {
    opts = opts || {};
    openSheet(title, '<form class="f" data-f="' + name + '">' + fields.map(f => Array.isArray(f) ? '<div class="two">' + f.map(field).join('') + '</div>' : field(f)).join('') +
      '<div class="acts">' + (opts.del ? '<button type="button" class="btn danger" data-a="' + opts.del + '">Löschen</button>' : '') + '<button class="btn primary">' + (opts.ok || 'Speichern') + '</button></div></form>');
  }

  // ----- Aufgaben-Detail -----
  function taskSheet(id) {
    const t = findTask(id); if (!t) return;
    ui.ctx = { taskId: id };
    const st = status(t);
    const hist = S.log.filter(l => l.taskId === id).sort((a, b) => a.datum < b.datum ? 1 : -1);
    openSheet(t.titel,
      '<p style="display:flex;gap:6px;flex-wrap:wrap"><span class="chip st-' + st.state + '">' + esc(stLabel(st)) + '</span><span class="chip">' + esc(t.kat) + '</span>' + (rhythm(t) ? '<span class="chip">' + esc(rhythm(t)) + '</span>' : '') + '</p>' +
      (t.anleitung ? '<div class="box"><h4>So geht’s</h4><p class="prose">' + esc(t.anleitung) + '</p></div>' : '') +
      (t.material ? '<div class="box"><h4>Material</h4><p>' + esc(t.material) + '</p></div>' : '') +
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
    ], { del: t ? 'taskDel' : null });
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
      '<p class="muted"><em>' + esc(p.botanisch || '') + '</em></p>' +
      '<p style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px"><span class="chip ' + (p.status === 'gepflanzt' ? 'green' : '') + '">' + (p.status === 'gepflanzt' ? 'Gepflanzt' : 'Idee / Vorschlag') + '</span>' +
      (p.kat ? '<span class="chip">' + esc(p.kat) + '</span>' : '') + ((p.anzahl || 1) > 1 ? '<span class="chip">' + p.anzahl + ' Stück</span>' : '') + (p.preis ? '<span class="chip">' + eur(p.preis) + '</span>' : '') + '</p>' +
      '<div class="box"><h4>Standort</h4><p>' + esc(p.standort || 'noch nicht eingetragen') + '</p></div>' +
      '<div class="box"><h4>Blütezeit</h4><div class="months">' + MON.map((n, i) => '<span class="' + ((p.bluete || []).includes(i + 1) ? 'on' : '') + (i + 1 === cur ? ' cur' : '') + '">' + n[0] + '</span>').join('') + '</div></div>' +
      (p.notiz ? '<div class="box"><h4>Notiz</h4><p class="prose">' + esc(p.notiz) + '</p></div>' : '') +
      '<h2 class="sec" style="margin-left:0">Pflege im Jahreslauf</h2>' + (care || '<p class="muted small">Noch keine Pflegehinweise.</p>') +
      '<p style="margin-top:16px;display:flex;gap:10px"><button class="btn" style="flex:1" data-a="careNew">' + icon('plus') + 'Pflegehinweis</button><button class="btn" style="flex:1" data-a="plantEdit">' + icon('edit') + 'Bearbeiten</button></p>');
  }
  function plantForm(p) {
    ui.ctx = { plantId: p ? p.id : null };
    const orte = [...new Set(S.pflanzen.map(x => x.standort).filter(Boolean))], kats = [...new Set(S.pflanzen.map(x => x.kat).filter(Boolean))];
    formSheet(p ? 'Pflanze bearbeiten' : 'Neue Pflanze', 'plant', [
      [{ name: 'name', label: 'Name', value: p && p.name, required: true }, { name: 'sorte', label: 'Sorte', value: p && p.sorte }],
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
    hausKat: el => { ui.hausKat = el.dataset.id; render(true); },
    gTab: el => { ui.gartenTab = el.dataset.id; render(true); },
    mon: el => { ui.monat = ((ui.monat - 1 + Number(el.dataset.id) + 12) % 12) + 1; render(true); },
    pflFilter: el => { ui.pflFilter = el.dataset.id; render(true); },
    planShow: () => { ui.planShow = !ui.planShow; render(true); },
    planEdit: () => { ui.planEdit = !ui.planEdit; render(true); },
    planImg: () => $('#planFile').click(),
    planImgReset: () => { setPlanImg(null); render(true); },
    plant: el => plantSheet(el.dataset.id),
    plantNew: () => plantForm(null),
    plantEdit: () => plantForm(S.pflanzen.find(p => p.id === ui.ctx.plantId)),
    plantDel: () => { if (!confirm('Pflanze löschen?')) return; S.pflanzen = S.pflanzen.filter(p => p.id !== ui.ctx.plantId); done('Pflanze gelöscht'); },
    careNew: () => careForm(null),
    careEdit: el => careForm(S.pflanzen.find(p => p.id === ui.ctx.plantId).pflege.find(c => c.id === el.dataset.id)),
    careDel: () => { const p = S.pflanzen.find(x => x.id === ui.ctx.plantId); p.pflege = p.pflege.filter(c => c.id !== ui.ctx.careId); save(); render(true); plantSheet(p.id); },
    readAdd: el => {
      const z = S.zaehler.find(x => x.id === el.dataset.id), r = readings(z.id), l = r[r.length - 1];
      ui.ctx = { meterId: z.id };
      formSheet(z.name + ' ablesen', 'reading', [
        { name: 'stand', label: 'Zählerstand in ' + z.einheit + (l ? ' (zuletzt ' + num(l.stand, 3) + ')' : ''), type: 'dec', required: true },
        { name: 'datum', label: 'Datum', type: 'date', value: iso(today()), required: true },
        { name: 'notiz', label: 'Notiz (optional)' }
      ], { ok: 'Eintragen' });
      const inp = sheet.querySelector('[name=stand]'); if (inp) inp.focus();
    },
    readDel: el => { if (!confirm('Ablesung löschen?')) return; S.ablesungen = S.ablesungen.filter(a => a.id !== el.dataset.id); save(); render(true); },
    meterNew: () => { ui.ctx = { meterId: null }; meterForm(null); },
    meterEdit: el => { ui.ctx = { meterId: el.dataset.id }; meterForm(S.zaehler.find(z => z.id === el.dataset.id)); },
    meterDel: () => { if (!confirm('Zähler samt allen Ablesungen löschen?')) return; S.zaehler = S.zaehler.filter(z => z.id !== ui.ctx.meterId); S.ablesungen = S.ablesungen.filter(a => a.zaehlerId !== ui.ctx.meterId); done('Zähler gelöscht'); },
    projNew: () => { ui.ctx = { projId: null }; projForm(null); },
    projEdit: el => { ui.ctx = { projId: el.dataset.id }; projForm(S.projekte.find(p => p.id === el.dataset.id)); },
    projDel: () => { if (!confirm('Projekt löschen?')) return; S.projekte = S.projekte.filter(p => p.id !== ui.ctx.projId); save(); closeSheet(); location.hash = '#/projekte'; toast('Projekt gelöscht'); },
    matNew: () => { ui.ctx = { matId: null }; matForm(null); },
    matEdit: el => { ui.ctx = { matId: el.dataset.id }; matForm(curProj().material.find(m => m.id === el.dataset.id)); },
    matDel: () => { const p = curProj(); p.material = p.material.filter(m => m.id !== ui.ctx.matId); done('Position gelöscht'); },
    linkNew: () => formSheet('Link hinzufügen', 'link', [{ name: 'url', label: 'Adresse (URL)', type: 'url', required: true, ph: 'https://…' }, { name: 'titel', label: 'Titel (optional)' }], { ok: 'Hinzufügen' }),
    linkDel: el => { const p = curProj(); p.links = p.links.filter(l => l.id !== el.dataset.id); save(); render(true); },
    export: () => {
      const a = document.createElement('a');
      const out = planImg ? Object.assign({}, S, { plan: { img: planImg } }) : S;
      a.href = URL.createObjectURL(new Blob([JSON.stringify(out, null, 2)], { type: 'application/json' }));
      a.download = 'hausmeister-sicherung-' + iso(today()) + '.json'; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    },
    import: () => $('#importFile').click(),
    reset: () => { if (!confirm('Wirklich ALLE Einträge löschen und die Startdaten wiederherstellen?')) return; S = window.SEED(); setPlanImg(null); save(); render(); toast('Zurückgesetzt'); }
  };
  function done(msg) { save(); closeSheet(); render(true); if (msg) toast(msg); }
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
      done('Gespeichert');
    },
    plant: fd => {
      let p = S.pflanzen.find(x => x.id === ui.ctx.plantId);
      if (!p) { p = { id: uid(), pflege: [] }; S.pflanzen.push(p); }
      Object.assign(p, { name: fd.get('name').trim(), sorte: fd.get('sorte').trim(), botanisch: fd.get('botanisch').trim(), kat: fd.get('kat').trim(), status: fd.get('status'),
        standort: fd.get('standort').trim(), anzahl: Math.max(1, parseInt(fd.get('anzahl'), 10) || 1), preis: toNum(fd.get('preis')) || 0, bluete: fd.getAll('bluete').map(Number), notiz: fd.get('notiz').trim() });
      save(); render(true); plantSheet(p.id); toast('Gespeichert');
    },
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
      S.ablesungen.push({ id: uid(), zaehlerId: ui.ctx.meterId, datum, stand, notiz: fd.get('notiz').trim() });
      done('Zählerstand eingetragen ✓');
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
          if (!confirm('Die aktuellen Daten auf diesem Gerät werden durch die Sicherung ersetzt. Fortfahren?')) return;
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
  // Grundstücksplan: Suche, eigenes Luftbild, Punkte verschieben
  document.addEventListener('input', e => { if (e.target.id === 'planSearch') { ui.planQ = e.target.value; planFilter(); } });
  document.addEventListener('change', e => {
    if (e.target.id !== 'planFile' || !e.target.files[0]) return;
    // Über eine Objekt-Adresse laden (keine Kopie als Text im Speicher) und Riesenfotos vor dem Entpacken ablehnen.
    const url = URL.createObjectURL(e.target.files[0]), im = new Image();
    e.target.value = '';
    im.onload = () => {
      if (!im.width || !im.height || im.width * im.height > 40e6) {
        URL.revokeObjectURL(url);
        toast('Das Bild ist zu groß (über 40 Megapixel). Bitte einen Bildschirmausschnitt oder ein kleineres Foto wählen.', true);
        return;
      }
      const k = Math.min(1, 1600 / Math.max(im.width, im.height)), c = document.createElement('canvas');
      c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
      c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      const data = c.toDataURL('image/jpeg', 0.8), old = planImg;
      c.width = c.height = 0;
      if (setPlanImg(data)) { render(true); toast('Luftbild übernommen – Positionen bitte prüfen'); }
      else { setPlanImg(old); toast('Das Luftbild passt nicht in den Speicher des Geräts – es wurde nicht übernommen.', true); }
    };
    im.onerror = () => { URL.revokeObjectURL(url); toast('Das Bild konnte nicht gelesen werden'); };
    im.src = url;
  });
  let drag = null;
  document.addEventListener('pointerdown', e => {
    const pin = e.target.closest('.plan.edit .pin');
    if (!pin) return;
    e.preventDefault(); drag = pin; pin.setPointerCapture(e.pointerId); pin.classList.add('hit');
  });
  document.addEventListener('pointermove', e => {
    if (!drag) return;
    const plan = $('#plan');
    if (!plan || !plan.contains(drag)) { drag = null; return; } // Ansicht hat inzwischen gewechselt
    const r = plan.getBoundingClientRect();
    if (!r.width || !r.height) return;
    drag.style.left = Math.max(0, Math.min(100, (e.clientX - r.left) / r.width * 100)).toFixed(2) + '%';
    drag.style.top = Math.max(0, Math.min(100, (e.clientY - r.top) / r.height * 100)).toFixed(2) + '%';
  });
  const endDrag = () => {
    if (!drag) return;
    const p = S.pflanzen.find(x => x.id === drag.dataset.pid);
    const x = parseFloat(drag.style.left), y = parseFloat(drag.style.top);
    if (p && isNum(x) && isNum(y)) { p.pos = { x, y }; save(); }
    drag.classList.remove('hit'); drag = null;
  };
  document.addEventListener('pointerup', endDrag);
  document.addEventListener('pointercancel', endDrag);

  window.addEventListener('hashchange', () => { closeSheet(); render(); });

  render();
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
