// Liest Zählerstände aus einem Bildausschnitt – komplett auf dem Gerät, es wird nichts verschickt.
// Verglichen wird mit Mustern für Digitalanzeigen (7 Segmente) und für Rollenzählwerke (gedruckte Ziffern).
// Das Ergebnis ist nur ein Vorschlag: Der Mensch prüft ihn vor dem Speichern.
(function () {
  'use strict';
  const ZIFFERN_MIX = [0.5, 0.5];
  // TT.MM.JJJJ: Digitale Wasserzähler zeigen abwechselnd Stand und Datum (eine schmale 1 am Anfang fehlt manchmal)
  const DATUM = /^[0-3]?\d(0[1-9]|1[0-2])20[1-6]\d$/;
  const SEG = ['abcdef', 'bc', 'abged', 'abgcd', 'fgbc', 'afgcd', 'afgedc', 'abc', 'abcdefg', 'abcdfg'];
  // Gedruckte Ziffern als Striche in einem Feld von 60 x 100 (die 9 ist eine gedrehte 6)
  const ROLLE = ['M30 7C12 7 7 28 7 50S12 93 30 93S53 72 53 50S48 7 30 7Z', 'M14 26L34 8L34 99', 'M8 30C8 14 18 7 30 7C44 7 52 17 52 28C52 45 38 55 8 93L54 93',
    'M8 24C11 12 20 7 30 7C42 7 50 16 50 27C50 40 40 47 25 47C42 47 53 56 53 70C53 84 43 93 29 93C17 93 9 86 7 74', 'M42 99L42 7L6 70L56 70',
    'M50 7L16 7L10 50C16 42 23 39 31 39C45 39 53 50 53 65C53 82 43 93 29 93C17 93 9 86 7 75', 'M51 24C48 12 41 7 32 7C14 7 7 28 7 55C7 80 14 93 31 93C44 93 53 82 53 66C53 50 44 40 31 40C17 40 8 50 7 62',
    'M7 7L53 7C36 32 25 60 22 99', 'M30 7C19 7 11 15 11 27S19 47 30 47S49 39 49 27S41 7 30 7ZM30 47C17 47 7 56 7 70S17 93 30 93S53 84 53 70S43 47 30 47Z', 'M51 24C48 12 41 7 32 7C14 7 7 28 7 55C7 80 14 93 31 93C44 93 53 82 53 66C53 50 44 40 31 40C17 40 8 50 7 62'];
  const VIER = 'M22 7L7 64L56 64M41 34L41 99'; // offene 4, wie auf vielen Wasserzählern
  const muster = {};
  // Muster als Zahlenfeld (Mittelwert 0, Länge 1), h = Ziffernhöhe in Pixeln
  function bauen(art, h) {
    const key = art + h; if (muster[key]) return muster[key];
    const F = 8, seg = art.startsWith('seg'), w = Math.round(h * (seg ? 0.62 : 0.74)), H = h + 2, L = [];
    for (let nr = 0; nr < (seg ? 10 : 11); nr++) {
      const d = nr === 10 ? 4 : nr, c = document.createElement('canvas'); c.width = w * F; c.height = H * F;
      const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.fillStyle = '#000'; g.scale(F, F); g.translate(0, 1);
      if (seg) {
        const t = h * 0.13, b = h * (art === 'segs' ? 0.43 : 0.5), x = (w - b) / 2, s = SEG[d], m = h / 2;
        const R = { a: [x + t * 0.5, 0, b - t, t], d: [x + t * 0.5, h - t, b - t, t], g: [x + t * 0.5, m - t / 2, b - t, t], f: [x, t * 0.5, t, m - t * 0.8], b: [x + b - t, t * 0.5, t, m - t * 0.8], e: [x, m + t * 0.3, t, m - t * 0.8], c: [x + b - t, m + t * 0.3, t, m - t * 0.8] };
        for (const k of s) g.fillRect(...R[k]);
      } else {
        g.translate(w / 2, 0); g.scale(h / 100 * ({ schmal: 0.72, eng: 0.86, weit: 1.04 }[art]), h / 100); g.translate(-30, 0);
        if (d === 9) { g.translate(60, 100); g.scale(-1, -1); }
        g.lineWidth = 13; g.lineJoin = 'round'; g.stroke(new Path2D(nr === 10 ? VIER : ROLLE[d]));
      }
      const k = document.createElement('canvas'); k.width = w; k.height = H;
      const kg = k.getContext('2d', { willReadFrequently: true }); kg.imageSmoothingQuality = 'high'; kg.drawImage(c, 0, 0, w, H);
      const p = kg.getImageData(0, 0, w, H).data, a = new Float32Array(w * H); let s = 0;
      for (let i = 0; i < a.length; i++) s += a[i] = -p[i * 4];
      s /= a.length; let q = 0; for (let i = 0; i < a.length; i++) { a[i] -= s; q += a[i] * a[i]; }
      q = Math.sqrt(q); for (let i = 0; i < a.length; i++) a[i] /= q;
      L.push({ d, a });
    }
    return muster[key] = { w, h: H, L };
  }
  // Ausschnitt gerade rücken (dreh = Schräglage der Zeile, neig = Neigung der Ziffern) und auf Ziffernhöhe h bringen
  function gerade(bild, h, anteil, dreh, neig) {
    const s = h / anteil / bild.height, W = Math.round(bild.width * s), H = Math.round(bild.height * s), c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high';
    g.fillStyle = '#888'; g.fillRect(0, 0, W, H);
    g.translate(W / 2, H / 2); g.transform(1, -dreh, neig, 1, 0, 0); g.scale(s, s); g.drawImage(bild, -bild.width / 2, -bild.height / 2);
    const p = g.getImageData(0, 0, W, H).data, a = new Float32Array(W * H); let m = 0, q = 0;
    for (let i = 0; i < a.length; i++) { a[i] = p[i * 4 + 1] * 0.65 + p[i * 4 + 2] * 0.35; /* ohne Rot: rote Ziffern wirken so dunkel */ m += a[i]; q += a[i] * a[i]; }
    m /= a.length; return { a, W, H, v: Math.max(4, q / a.length - m * m) };
  }
  // Ähnlichkeit je Ziffer, Zeile und Spalte; dunkel auf hell positiv
  function karten(B, M) {
    const nx = B.W - M.w + 1, ny = B.H - M.h + 1, n = M.w * M.h; if (nx < 1 || ny < 1) return null;
    const S = new Float32Array(nx * ny * 10), patch = new Float32Array(n);
    for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) {
      let m = 0, q = 0, k = 0;
      for (let j = 0; j < M.h; j++) { let o = (y + j) * B.W + x; for (let i = 0; i < M.w; i++, o++, k++) { const v = B.a[o]; patch[k] = v; m += v; q += v * v; } }
      const varianz = q / n - (m / n) * (m / n), nenner = -Math.sqrt(n * (varianz + B.v * 0.06));
      const o0 = (y * nx + x) * 10; for (let d = 0; d < 10; d++) S[o0 + d] = 9;
      for (const { d, a: T } of M.L) { let s = 0; for (let i = 0; i < n; i++) s += patch[i] * T[i]; const e = -s / nenner; if (S[o0 + d] === 9 || Math.abs(e) > Math.abs(S[o0 + d])) S[o0 + d] = e; }
    }
    return { S, nx, ny, w: M.w };
  }
  // Gleichmäßig verteilte Stellen suchen, die den Rahmen ausfüllen
  function reihe(K, B, h, hell, fest, weit) {
    const { S, nx, ny, w } = K, sg = hell ? 1 : -1, best = new Float32Array(nx), [von, bis] = Array.isArray(fest) ? fest : fest ? [fest, fest] : [4, 9]; let top = null;
    for (let y = 0; y < ny; y++) {
      for (let x = 0; x < nx; x++) { let b = -1; for (let d = 0; d < 10; d++) { const v = sg * S[(y * nx + x) * 10 + d]; if (v > b) b = v; } best[x] = b; }
      for (let N = von; N <= bis; N++) for (let p = Math.max(h * 0.5, B.W * 0.74 / N); p <= Math.min(h * weit, /* sonst wird jede zweite Ziffer übersprungen */ (B.W - w) / (N - 1)); p += 0.5) {
        for (let x0 = 0; x0 + (N - 1) * p < nx && x0 < p * 0.75; x0++) {
          const rest = B.W - (x0 + (N - 1) * p + w); if (rest > p * 0.75) continue;
          let s = 0, min = 1; const X = [];
          for (let i = 0; i < N; i++) {
            const c = Math.round(x0 + i * p); let b = -1, bx = c;
            for (let e = -1; e <= 1; e++) { const v = c + e >= 0 && c + e < nx ? best[c + e] : -1; if (v > b) { b = v; bx = c + e; } }
            s += b; if (b < min) min = b; X.push(bx);
          }
          const wert = s / N + 0.15 * min;
          if (!top || wert > top.wert) top = { wert, y, X, N, p, hell };
        }
      }
    }
    if (top) top.Z = top.X.map(x => Array.from({ length: 10 }, (_, d) => [d, sg * S[(top.y * nx + x) * 10 + d]]).sort((a, b) => b[1] - a[1]));
    return top;
  }
  const versuch = (bild, art, h, f, dreh, neig, fest) => {
    const B = gerade(bild, h, f, dreh, neig), M = bauen(art, h), K = karten(B, M); if (!K) return [];
    return (art === 'seg' ? [false, true] : [false, true]).map(hell => { const r = reihe(K, B, h, hell, fest, art === 'seg' ? 1.05 : 1.7); return r && Object.assign(r, { art, f, dreh, neig }); }).filter(Boolean);
  };
  // Jede gefundene Stelle einzeln und genauer vergleichen: kleine Verschiebungen, Größen und Breiten ausprobieren
  function genau(bild, r, h0) {
    const h = 28, B = gerade(bild, h, r.f, r.dreh, r.neig), z = h / h0, M0 = bauen(r.art, h0), sg = r.hell ? 1 : -1;
    const arten = r.art === 'seg' ? ['seg', 'segs'] : ['schmal', 'eng', 'weit'];
    return r.X.map(x => {
      const mx = (x + M0.w / 2) * z, my = (r.y + M0.h / 2) * z, best = new Array(10).fill(-1);
      for (const art of arten) for (const gr of [0.86, 0.93, 1, 1.08]) {
        const M = bauen(art, Math.round(h * gr)), n = M.w * M.h;
        for (let dy = -4; dy <= 4; dy += 2) for (let dx = -4; dx <= 4; dx += 2) {
          const x0 = Math.round(mx - M.w / 2 + dx), y0 = Math.round(my - M.h / 2 + dy); if (x0 < 0 || y0 < 0 || x0 + M.w > B.W || y0 + M.h > B.H) continue;
          let m = 0, q = 0; const P = new Float32Array(n); let k = 0;
          for (let j = 0; j < M.h; j++) for (let i = 0; i < M.w; i++) { const v = B.a[(y0 + j) * B.W + x0 + i]; P[k++] = v; m += v; q += v * v; }
          const nenner = Math.sqrt(n * (q / n - (m / n) * (m / n) + B.v * 0.06));
          for (const { d, a } of M.L) { let s = 0; for (let i = 0; i < n; i++) s += P[i] * a[i]; s = sg * s / nenner; if (s > best[d]) best[d] = s; }
        }
      }
      return best.map((v, d) => [d, v]).sort((a, b) => b[1] - a[1]);
    });
  }
  // Komma so setzen, dass der Wert zum letzten Stand passt
  function komma(text, letzter, fest) {
    const roh = +text; if (fest != null) return { wert: roh / Math.pow(10, fest), k: fest }; if (!(letzter > 0)) return { wert: roh, k: 0 };
    let best = null;
    for (let k = 0; k <= 3; k++) { const v = roh / Math.pow(10, k), a = Math.abs(Math.log((v + 1) / (letzter + 1))) + (v < letzter ? 0.02 : 0); if (!best || a < best.a) best = { wert: v, k, a }; }
    return best;
  }
  // anzeige: 'digital' oder 'rolle' (leer = beides versuchen)
  // stellen, nachkomma: von früheren Ablesungen bekannt (sonst leer)
  // hoechstens: größter Stand, der nach der Zeit seit der letzten Ablesung zu erwarten ist
  // bild: Canvas mit dem Ausschnitt; letzter: vorheriger Stand. Ergebnis { text, wert, stellen, sicher } oder null
  window.zahlLesen = async function (bild, letzter, anzeige, stellen, nachkomma, hoechstens) {
    const pause = () => new Promise(r => setTimeout(r)), L = [];
    if (anzeige === 'schirm') stellen = stellen || [2, 5];
    for (const art of anzeige === 'rolle' || anzeige === 'schirm' ? ['eng', 'weit'] : anzeige === 'digital' ? ['seg'] : ['seg', 'eng', 'weit']) for (const f of [0.5, 0.6, 0.7, 0.82, 0.94]) {
      for (const dreh of [-0.1, -0.05, 0, 0.05, 0.1]) for (const neig of art === 'seg' ? [-0.05, 0.05, 0.15] : [0]) L.push(...versuch(bild, art, 12, f, dreh, neig, stellen));
      await pause();
    }
    L.sort((a, b) => b.wert - a.wert);
    const fein = [];
    for (const r of L.slice(0, 5)) {
      for (const df of [-0.06, 0, 0.06]) for (const dd of [-0.025, 0, 0.025]) for (const dn of r.art === 'seg' ? [-0.05, 0, 0.05] : [-0.04, 0, 0.04]) if (r.f + df <= 1) fein.push(...versuch(bild, r.art, 20, r.f + df, r.dreh + dd, r.neig + dn, stellen));
      await pause();
    }
    fein.sort((a, b) => b.wert - a.wert);
    // Mehrere Lesungen stimmen gemeinsam ab: je Stellenzahl die Werte der besten Ausrichtungen mitteln
    const gruppen = {};
    for (const r of fein) { const g = gruppen[r.N + (r.hell ? 'h' : 'd')] || (gruppen[r.N + (r.hell ? 'h' : 'd')] = []); if (g.length < 7) g.push(r); }
    const kand = Object.values(gruppen).sort((a, b) => b[0].wert - a[0].wert).slice(0, 3); let best = null, datum = false;
    for (const g of kand) {
      const N = g[0].N, sum = Array.from({ length: N }, () => new Array(10).fill(0));
      for (const r of g) { const zg = genau(bild, r, 20); for (let i = 0; i < N; i++) { r.Z[i].forEach(([d, v]) => sum[i][d] += v * ZIFFERN_MIX[0]); zg[i].forEach(([d, v]) => sum[i][d] += v * ZIFFERN_MIX[1]); } }
      const Z = sum.map(s => s.map((v, d) => [d, v / g.length]).sort((a, b) => b[1] - a[1]));
      // Zahlen aus den je drei besten Ziffern bilden; was zum letzten Stand passt, bekommt einen Vorteil
      if (g[0].art === 'seg' && g[0].wert > kand[0][0].wert - 0.08 && DATUM.test(Z.map(z => z[0][0]).join(''))) datum = true;
      let L = [['', 0]];
      Z.forEach((z, i) => { const n = []; for (const [tx, s] of L) for (let j = 0; j < 3; j++) n.push([tx + z[j][0], s + z[j][1]]); L = n.sort((a, b) => b[1] - a[1]).slice(0, 1500); });
      for (const [tx, s] of L) {
        const k = komma(tx, letzter, nachkomma), plus = !(letzter > 0) ? 0 : k.wert >= letzter * 0.9995 && k.wert <= (hoechstens || letzter * 1.3 + 20) ? 0.12 : 0;
        const ges = s / N + plus + g[0].wert * 0.5; if (!best || ges > best.ges) best = { ges, tx, k, Z, r: g[0], passt: plus > 0 };
      }
      await pause();
    }
    if (!best || best.r.wert < 0.5) return null;
    const stellen2 = best.Z.map((z, i) => { const d = +best.tx[i], v = z.find(x => x[0] === d)[1]; return { ziffer: d, wert: v, abstand: v - Math.max(...z.filter(x => x[0] !== d).map(x => x[1])) }; });
    return { text: best.tx, wert: best.k.wert, k: best.k.k, stellen: stellen2, passt: best.passt, datum, guete: best.r.wert, art: best.r.art, hell: best.r.hell, f: best.r.f, dreh: best.r.dreh, neig: best.r.neig };
  };
})();
