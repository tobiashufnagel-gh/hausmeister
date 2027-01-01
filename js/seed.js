// Startdaten: Wartungsaufgaben, Zähler, Beispielprojekt.
// Wird nur beim allerersten Start (oder nach "Zurücksetzen") geladen.
window.SEED = function () {
  let n = 0;
  const id = () => 's' + (++n);

  // ---------- Haus: Wartung ----------
  const T = (kat, titel, rhythm, anleitung, material) =>
    Object.assign({ id: id(), bereich: 'haus', kat, titel, anleitung, material: material || '' }, rhythm);
  const alle = tage => ({ tage });
  const imMonat = (...monate) => ({ monate });

  const haus = [
    T('Lüftung', 'Filter der Lüftungsanlage wechseln', alle(90),
      'Anlage ausschalten. Filterklappen öffnen, alte Filter herausziehen (Einbaurichtung merken – Pfeil = Luftrichtung). Filterschacht aussaugen, neue Filter einsetzen, Filteranzeige am Gerät zurücksetzen.\nIn der Pollenzeit und bei Baustellen in der Nähe öfter prüfen.',
      'Ersatzfilter (Zuluft + Abluft), Staubsauger'),
    T('Lüftung', 'Lüftungsanlage reinigen (Wärmetauscher)', alle(365),
      'Gerät stromlos machen. Wärmetauscher nach Herstelleranleitung herausziehen, mit lauwarmem Wasser (max. ca. 40 °C, ohne Reiniger) durchspülen und vollständig trocknen lassen. Gehäuse innen feucht auswischen, Kondensatablauf prüfen und mit etwas Wasser testen.',
      'Tuch, lauwarmes Wasser'),
    T('Lüftung', 'Zu- und Abluftventile reinigen', alle(180),
      'Ventilteller abnehmen (Einstellung nicht verdrehen – vorher Position markieren), in Spülwasser reinigen, trocknen und wieder einsetzen. Abluftfilter in Küche/Bad mit auswaschen oder tauschen.',
      'Spülmittel, Tuch'),
    T('Lüftung', 'Außenluft- und Fortluftgitter kontrollieren', alle(180),
      'Gitter außen auf Laub, Spinnweben und Nester prüfen und abbürsten.', 'Handfeger'),

    T('Wasser', 'Hauswasserfilter rückspülen', alle(60),
      'Eimer unter den Filter stellen bzw. Ablauf prüfen. Rückspülknauf/Handrad langsam bis zum Anschlag drehen, bis klares Wasser kommt, dann wieder schließen. Datumsring am Filter neu einstellen.\nMindestens alle 6 Monate vorgeschrieben, viele Hersteller empfehlen alle 2 Monate.',
      'Eimer'),
    T('Wasser', 'Perlatoren und Duschköpfe entkalken', alle(180),
      'Strahlregler abschrauben, in Essig- oder Zitronensäurelösung einlegen, abbürsten und wieder einschrauben.', 'Zitronensäure, alte Zahnbürste'),
    T('Wasser', 'Absperr- und Eckventile bewegen', alle(365),
      'Alle Eckventile und den Haupthahn einmal ganz zu- und wieder aufdrehen, damit sie nicht festsitzen. Zum Schluss eine Vierteldrehung zurück.', ''),
    T('Wasser', 'Abflüsse und Siphons reinigen', alle(180),
      'Siphons unter Waschbecken abschrauben und reinigen, Haarsiebe in Dusche/Wanne säubern.', 'Eimer, Handschuhe'),
    T('Wasser', 'Silikonfugen in Bad und Küche prüfen', alle(365),
      'Fugen auf Risse, Ablösungen und Schimmel prüfen. Schadhafte Fugen komplett entfernen und neu ziehen.', 'ggf. Sanitärsilikon'),
    T('Wasser', 'Außenwasserhahn winterfest machen', imMonat(10, 11),
      'Absperrventil innen schließen, Außenhahn öffnen und offen lassen, Entleerungsventil öffnen. Schläuche leeren und frostfrei lagern.', ''),
    T('Wasser', 'Außenwasser wieder in Betrieb nehmen', imMonat(4),
      'Entleerungsventil schließen, Außenhahn zudrehen, Absperrventil innen öffnen und auf Dichtheit prüfen.', ''),

    T('Heizung', 'Heizungswartung durch Fachbetrieb', alle(365),
      'Jährlichen Wartungstermin vereinbaren und Protokoll ablegen.', ''),
    T('Heizung', 'Anlagendruck prüfen, Heizkörper entlüften', imMonat(9, 10),
      'Druck am Manometer ablesen (Sollwert steht in der Anleitung, oft 1,5–2 bar). Heizkörper bei Gluckern entlüften, danach Druck erneut prüfen.', 'Entlüftungsschlüssel, Becher'),

    T('Fenster & Türen', 'Fensterdichtungen reinigen und pflegen', alle(365),
      'Fenster öffnen, Gummidichtungen mit feuchtem Tuch und etwas Spülmittel säubern, trocknen lassen. Danach dünn mit Gummipflegestift oder Silikonpflege einreiben – so bleiben sie geschmeidig und frieren nicht fest.\nAm besten im Herbst vor dem ersten Frost.',
      'Tuch, Spülmittel, Gummipflegestift / Silikonpflege'),
    T('Fenster & Türen', 'Fensterbeschläge ölen und einstellen', alle(365),
      'Alle beweglichen Beschlagteile und Verriegelungen mit einem Tropfen harz- und säurefreiem Öl oder Beschlagfett versorgen (kein Silikonspray auf Metall). Fenster mehrmals öffnen/kippen. Schließdruck prüfen: Papierstreifen einklemmen – er soll sich nur schwer herausziehen lassen.',
      'Beschlagöl oder -fett, Inbusschlüssel'),
    T('Fenster & Türen', 'Entwässerungsöffnungen der Fenster freimachen', alle(365),
      'Im unteren Rahmenfalz die kleinen Schlitze suchen und mit Wattestäbchen oder Pinsel von Schmutz befreien.', 'Wattestäbchen, Staubsauger'),
    T('Fenster & Türen', 'Haustür warten', alle(365),
      'Dichtungen reinigen und pflegen (wie bei den Fenstern). Bänder und Schlossfalle leicht ölen, Schließzylinder nur mit Graphit- oder Schließzylinderspray behandeln (kein Öl). Schrauben an Bändern und Schließblech nachziehen.',
      'Gummipflege, Beschlagöl, Schließzylinderspray'),
    T('Fenster & Türen', 'Innentüren: Bänder schmieren, Schrauben nachziehen', alle(365),
      'Quietschende Bänder mit einem Tropfen Öl oder etwas Fett versorgen. Drückergarnituren auf festen Sitz prüfen.', 'Öl, Schraubendreher'),
    T('Fenster & Türen', 'Garagentor warten', alle(365),
      'Laufschienen mit trockenem Tuch reinigen – nicht fetten. Rollen, Scharniere und Lager mit Sprühfett oder Silikonspray schmieren. Dichtungen säubern und mit Gummipflege behandeln. Federn und Seile nur per Sichtprüfung kontrollieren – niemals selbst spannen. Kraftabschaltung testen: Hindernis (z. B. Karton) in den Torweg – das Tor muss stoppen und umkehren.',
      'Tuch, Sprühfett, Gummipflege'),
    T('Fenster & Türen', 'Rollläden / Raffstores prüfen', alle(365),
      'Führungsschienen ausbürsten, Lamellen feucht abwischen, Endlagen und Gurte bzw. Motoren prüfen.', 'Bürste, Tuch'),

    T('Sicherheit', 'Rauchmelder testen', alle(365),
      'Prüftaste an jedem Melder drücken, Raucheintrittsöffnungen absaugen. Batterie bzw. Ablaufdatum des Melders (10 Jahre) kontrollieren.', 'Staubsauger, Leiter'),
    T('Sicherheit', 'FI-Schutzschalter testen', alle(180),
      'Prüftaste (T) an jedem FI-Schalter im Sicherungskasten drücken – er muss sofort auslösen. Danach wieder einschalten. Uhren an Geräten müssen eventuell neu gestellt werden.', ''),
    T('Sicherheit', 'Feuerlöscher prüfen lassen', alle(730),
      'Prüfplakette kontrollieren, alle 2 Jahre durch Fachbetrieb prüfen lassen. Manometer im grünen Bereich?', ''),

    T('Außen', 'Dachrinnen und Fallrohre reinigen', imMonat(11),
      'Nach dem Laubfall Rinnen ausräumen, Fallrohre mit Wasser durchspülen. Leiter sichern, nicht allein arbeiten.', 'Leiter, Handschuhe, Eimer'),
    T('Außen', 'Dach und Fassade Sichtkontrolle', imMonat(3, 4),
      'Nach dem Winter vom Boden aus (Fernglas) auf verschobene Ziegel, Risse im Putz und Schäden an Anschlüssen prüfen.', 'Fernglas'),
    T('Außen', 'Terrasse, Wege und Hofabläufe reinigen', imMonat(4, 5),
      'Beläge kehren und reinigen, Fugen prüfen, Abläufe und Lichtschächte von Laub befreien.', 'Besen, ggf. Hochdruckreiniger'),

    T('Geräte', 'Waschmaschine: Flusensieb und Maschinenreinigung', alle(90),
      'Flusensieb unten öffnen (Tuch unterlegen) und reinigen, Waschmittelschublade säubern, einmal bei 60–90 °C leer mit Maschinenreiniger laufen lassen. Türdichtung auswischen.', 'Maschinenreiniger'),
    T('Geräte', 'Spülmaschine: Siebe reinigen, Maschinenpflege', alle(60),
      'Siebe herausnehmen und abbürsten, Sprüharme auf verstopfte Düsen prüfen, Salz und Klarspüler auffüllen, Pflegeprogramm laufen lassen.', 'Maschinenpfleger, Regeneriersalz'),
    T('Geräte', 'Dunstabzug: Fettfilter reinigen', alle(60),
      'Metall-Fettfilter in der Spülmaschine oder mit heißem Spülwasser reinigen. Aktivkohlefilter (bei Umluft) nach Herstellerangabe tauschen.', ''),
    T('Geräte', 'Kühl- und Gefriergerät abtauen und reinigen', alle(365),
      'Abtauen, Innenraum auswischen, Türdichtungen reinigen, Lüftungsgitter und Rückseite entstauben.', '')
  ];

  // ---------- Garten: allgemeine Aufgaben ----------
  const G = (kat, titel, rhythm, anleitung, material) =>
    Object.assign({ id: id(), bereich: 'garten', kat, titel, anleitung, material: material || '' }, rhythm);
  const saison = (monate, tage) => ({ monate, tage });

  const garten = [
    G('Rasen', 'Rasen mähen', saison([4, 5, 6, 7, 8, 9, 10], 7),
      'Sport- und Spielrasen: Schnitthöhe 3,5–4,5 cm, im Hochsommer und im Schatten 5 cm. In der Hauptwachstumszeit (Mai/Juni) lieber alle 5–7 Tage mähen – häufiges Mähen macht die Narbe dicht und trittfest. Nie mehr als ein Drittel der Halmlänge auf einmal abschneiden. Nur bei trockenem Rasen mähen. Erster Schnitt, wenn das Gras ca. 8 cm hoch ist; letzter Schnitt vor dem Winter auf ca. 5 cm.', 'Rasenmäher'),
    G('Rasen', 'Rasen düngen – Frühjahr', { monate: [3, 4] },
      'Wenn die Forsythien blühen: Langzeit-Rasendünger mit dem Streuwagen ausbringen (Bahnen nicht überlappen). Vorher mähen, danach wässern, falls kein Regen kommt.', 'Rasen-Langzeitdünger, Streuwagen'),
    G('Rasen', 'Rasen düngen – Sommer', { monate: [6] },
      'Zweite Düngung ca. 8–10 Wochen nach der ersten. Nicht bei Hitze und Trockenheit düngen, danach gut wässern.', 'Rasen-Langzeitdünger'),
    G('Rasen', 'Rasen düngen – Spätsommer (bei starker Nutzung)', { monate: [8] },
      'Sport- und Spielrasen ist nährstoffhungrig: Wird viel darauf gespielt, verträgt er im August eine dritte Düngung mit Langzeitdünger. Bei Trockenheit auslassen oder vorher gründlich wässern.', 'Rasen-Langzeitdünger'),
    G('Rasen', 'Kahle Spielstellen nachsäen', { monate: [9] },
      'Abgespielte Stellen (Tor, Schaukel, Laufwege) aufrauen, mit Sport-und-Spiel-Nachsaat einsäen, dünn mit Erde abdecken, andrücken und 3 Wochen feucht halten. September ist dafür ideal: Boden warm, Tau reichlich.', 'Nachsaat Sport- und Spielrasen, Rasenerde'),
    G('Rasen', 'Rasen düngen – Herbst', { monate: [9, 10] },
      'Kaliumbetonten Herbstrasendünger ausbringen – er macht die Gräser frosthart. Keinen stickstoffreichen Dünger mehr verwenden.', 'Herbstrasendünger'),
    G('Rasen', 'Vertikutieren und nachsäen', { monate: [4, 5] },
      'Etwa 2 Wochen nach der Frühjahrsdüngung, bei trockenem Boden. Rasen kurz mähen (ca. 2–3 cm), längs und quer vertikutieren (Messer ritzen nur 2–3 mm ein), Filz abrechen. Kahle Stellen nachsäen und 3 Wochen feucht halten.', 'Vertikutierer, Nachsaat'),
    G('Rasen', 'Rasenkanten stechen / schneiden', saison([5, 6, 7, 8, 9], 30),
      'Kanten zu Beeten und Wegen mit Kantenstecher oder Rasenkantenschere sauber nachziehen.', 'Kantenstecher'),
    G('Rasen', 'Laub vom Rasen entfernen', saison([10, 11], 14),
      'Laub regelmäßig abrechen, sonst fault der Rasen darunter. Laub unter Sträuchern als Mulch und Winterquartier liegen lassen.', 'Laubrechen'),
    G('Rasen', 'Rasenmäher warten', { monate: [2, 3] },
      'Messer schärfen oder tauschen, Mähdeck reinigen. Bei Benzinmähern Öl, Luftfilter und Zündkerze prüfen; bei Akku-Geräten Akku laden und Kontakte reinigen.', ''),
    G('Beete', 'Beete jäten und lockern', saison([4, 5, 6, 7, 8, 9], 21),
      'Unkraut mit Wurzel entfernen, bevor es Samen bildet. Boden oberflächlich lockern.', 'Hacke, Unkrautstecher'),
    G('Beete', 'Kompost verteilen und mulchen', { monate: [3, 4] },
      'Unter Sträuchern und Obstgehölzen 2–3 Liter reifen Kompost pro m² oberflächlich einarbeiten, dazu etwas Hornspäne. Danach 3–5 cm mulchen (Rindenkompost, Rasenschnitt). Lavendel und Sedum nicht mulchen und nicht düngen.', 'Kompost, Hornspäne, Mulch'),
    G('Beete', 'Neupflanzungen wässern', saison([5, 6, 7, 8, 9], 7),
      'Gehölze in den ersten zwei Jahren bei Trockenheit durchdringend gießen: lieber einmal pro Woche 10–20 Liter pro Pflanze als täglich ein bisschen.', 'Gießkanne / Schlauch'),
    G('Beete', 'Sedumstreifen durchputzen', { monate: [3] },
      'Abgestorbene Triebe und eingewehtes Laub entfernen, Unkraut ziehen. Nicht düngen.', ''),
    G('Allgemein', 'Gartengeräte reinigen und einwintern', { monate: [11] },
      'Scheren reinigen, schärfen und ölen. Holzstiele mit Leinöl pflegen. Akkus frostfrei bei ca. 50 % Ladung lagern.', 'Öl, Schleifstein'),
    G('Allgemein', 'Bewässerung und Regentonne winterfest machen', { monate: [10, 11] },
      'Schläuche und Bewässerungsleitungen entleeren, Regentonne leeren oder auf zwei Drittel absenken, Pumpen frostfrei lagern.', '')
  ];

  // Keine Start-Pflanzen: Jeder Haushalt legt seine eigenen an oder liest eine Pflanzendatei ein.
  // Früher gab es hier welche (IDs s47–s206). Zähler und Projekte behalten ihre bisherigen IDs, sonst wären sie beim Abgleich doppelt.
  n = 206;

  return {
    v: 1,
    settings: { name: '' },
    tasks: haus.concat(garten),
    log: [],
    zaehler: [
      { id: id(), name: 'Strom', einheit: 'kWh', nummer: '' },
      { id: id(), name: 'Hauptwasserzähler', einheit: 'm³', nummer: '' },
      { id: 'zgarten', name: 'Gartenwasserzähler', einheit: 'm³', nummer: '' } // feste ID, damit die übrigen Start-IDs gleich bleiben
    ],
    ablesungen: [],
    pflanzen: [],
    projekte: [
      {
        id: id(), titel: 'Beispiel: Hochbeet aus Lärche', status: 'idee', budget: 250,
        notiz: 'Beispielprojekt – zeigt, wie Materialliste, Preise und Links funktionieren. Kann gelöscht werden.',
        links: [],
        material: [
          { id: id(), name: 'Lärchenbretter 28 × 145 mm, 2 m', menge: 12, einheit: 'Stk', preis: 11.9, gekauft: false },
          { id: id(), name: 'Kantholz 70 × 70 mm, 2,5 m', menge: 2, einheit: 'Stk', preis: 9.5, gekauft: false },
          { id: id(), name: 'Edelstahlschrauben 5 × 60', menge: 1, einheit: 'Pkg', preis: 14.9, gekauft: false },
          { id: id(), name: 'Noppenfolie', menge: 6, einheit: 'm', preis: 3.2, gekauft: false }
        ]
      }
    ]
  };
};
