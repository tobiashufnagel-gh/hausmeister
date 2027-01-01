// Pflanzen-Startdaten: Hauptbepflanzung laut Angebot Nr. 445 (GartenBaumschule Geiger, 19.10.2023)
// plus spätere Nachkäufe (Katzenminze, zusätzlicher Lavendel).
window.SEED_PFLANZEN = function (id) {
  const care = (typ, titel, monate, anleitung) => ({ id: id(), typ, titel, monate, anleitung });
  const P = (name, botanisch, sorte, kat, standort, bluete, pflege, extra) =>
    Object.assign({ id: id(), name, botanisch, sorte, kat, standort, status: 'gepflanzt', bluete, pflege, anzahl: 1, notiz: '' }, extra || {});

  const kompost = () => care('duengen', 'Mit Kompost versorgen', [3, 4],
    '2–3 Liter reifen Kompost und eine Handvoll Hornspäne im Wurzelbereich verteilen und flach einharken.');
  const baumscheibe = () => care('duengen', 'Baumscheibe düngen', [3, 4],
    '3 Liter reifen Kompost pro m² auf der Baumscheibe verteilen, dazu Hornspäne. Baumscheibe frei von Gras halten und mulchen.');

  // Sträucher, die am vorjährigen Holz blühen: Schnitt direkt nach der Blüte.
  const nachBluete = monate => [
    care('schnitt', 'Auslichten nach der Blüte', monate,
      'Blüht am vorjährigen Holz – deshalb nie im Frühjahr vor der Blüte schneiden. Alle 2–3 Jahre direkt nach der Blüte ein Viertel bis ein Drittel der ältesten Triebe bodennah herausnehmen. Verblühte Triebspitzen auf einen kräftigen jungen Seitentrieb ableiten. Nicht rundum einkürzen – der Strauch verkahlt sonst von innen und blüht nur noch außen.'),
    kompost()
  ];
  const sommerflieder = hoehe => [
    care('schnitt', 'Starker Rückschnitt', [2, 3],
      'Blüht am diesjährigen Holz. Ende Februar bis März an einem frostfreien Tag alle Vorjahrestriebe auf 2–3 Augenpaare (' + hoehe + ') zurückschneiden. Schwache und sich kreuzende Triebe ganz entfernen. Je stärker der Rückschnitt, desto größer die Blütenrispen.'),
    care('schnitt', 'Verblühte Rispen ausschneiden', [7, 8, 9],
      'Verblühtes laufend bis zum nächsten Blattpaar abschneiden: verlängert die Blüte und verhindert, dass er sich selbst aussät.'),
    kompost()
  ];
  const sonnenhut = () => [
    care('schnitt', 'Rückschnitt im Spätwinter', [2, 3],
      'Samenstände über den Winter für die Vögel stehen lassen, im Spätwinter bodennah abschneiden. Verblühtes im Sommer ausschneiden verlängert die Blüte.'),
    kompost()
  ];
  const aronia = () => [
    care('schnitt', 'Auslichtungsschnitt', [2, 3],
      'In den ersten Jahren kaum schneiden. Ab dem 4.–5. Standjahr alle 2–3 Jahre im Spätwinter die ältesten, dunklen Triebe bodennah herausnehmen, damit junge Triebe nachkommen. Nicht einkürzen – Aronia fruchtet an den Triebspitzen.'),
    kompost(),
    care('ernte', 'Beeren ernten', [8, 9],
      'Reif, wenn die Beeren durchgehend schwarz und auch innen dunkelrot sind (ab Mitte/Ende August). Ganze Dolden abschneiden. Roh herb – ideal für Saft, Gelee oder getrocknet.')
  ];
  const honigbeere = () => [
    care('schnitt', 'Auslichten nach der Ernte', [6, 7],
      'Die ersten 3–4 Jahre gar nicht schneiden. Danach nach der Ernte nur die ältesten Triebe bodennah entfernen und zu dichte Stellen auslichten. Triebspitzen nicht einkürzen – dort sitzen die Blütenknospen fürs nächste Jahr.'),
    kompost(),
    care('ernte', 'Beeren ernten', [5, 6],
      'Die ersten Beeren des Jahres (Ende Mai/Juni). Erst ernten, wenn sie auch innen durchgefärbt sind – außen blau heißt noch nicht reif. Vögel lieben sie: bei Bedarf Netz überlegen.')
  ];
  const spalierApfel = (ernteMonate, ernteText) => [
    care('schnitt', 'Winterschnitt', [2, 3],
      'An einem frostfreien, trockenen Tag (nicht unter −5 °C). Reihenfolge: 1. Totes und Krankes raus. 2. Nach innen wachsende und sich kreuzende Triebe entfernen. 3. Konkurrenztriebe zum Mitteltrieb und zu den Leitästen wegnehmen. 4. Altes, abgetragenes Fruchtholz auf jüngere Triebe ableiten. Am Spalier die Leitäste waagrecht oder flach schräg anbinden – flache Triebe tragen Früchte. Immer auf Astring schneiden, keine Stummel.'),
    care('schnitt', 'Sommerschnitt am Spalier', [6, 7, 8],
      'Der wichtigste Schnitt fürs Spalier: Neue Seitentriebe an den Leitästen ab Ende Juni auf 4–6 Blätter einkürzen, senkrechte Wasserschosse ganz ausreißen ("Juniriss"). Verlängerungen der Leitäste nur anbinden, nicht kürzen, bis die gewünschte Länge erreicht ist.'),
    care('sonst', 'Fruchtbehang ausdünnen', [6],
      'Nach dem Junifruchtfall pro Fruchtbüschel 1–2 Äpfel stehen lassen – ergibt größere Früchte und regelmäßigen Ertrag.'),
    baumscheibe(),
    care('schutz', 'Leimringe anbringen', [9, 10],
      'Ende September Leimringe eng am Stamm (und am Pfahl) anlegen – gegen die Weibchen des Frostspanners. Im Februar wieder abnehmen.'),
    care('ernte', 'Äpfel ernten', ernteMonate, ernteText)
  ];

  const BOGEN = 'Einfassung Rundbogen';
  const VORNE = 'Einfahrtsbeet – vorne zur Straße';
  const HAUSSEITE = 'Einfahrtsbeet – Seite zum Haus';
  const ACKER = 'Nach dem Stromkasten zum Acker';
  const SPALIER = 'Hinter dem Haus (Spalier)';
  const BEEREN = 'Hinten zum Feldgraben';

  return [
    // --- Einfassung um das Grundstück (Rundbogen), 11 Sträucher auf 16 m ---
    P('Sommerflieder', 'Buddleja davidii', 'Pink Delight', 'Zierstrauch', BOGEN, [7, 8, 9], sommerflieder('ca. 30–50 cm'),
      { preis: 37.29, notiz: 'Schmetterlingsflieder Nr. 1 von 3.' }),
    P('Forsythie', 'Forsythia × intermedia', 'Lynwood', 'Zierstrauch', BOGEN, [3, 4], nachBluete([4, 5]), { preis: 25.70 }),
    P('Hartriegel', 'Cornus alba', 'Miracle', 'Zierstrauch', BOGEN, [5, 6], [
      care('schnitt', 'Verjüngungsschnitt', [3],
        'Die jungen Triebe haben die schönste rote Rinde. Alle 2–3 Jahre im März ein Drittel der ältesten Triebe bodennah entfernen.'),
      kompost()
    ], { preis: 25.70 }),
    P('Blasenspiere', 'Physocarpus opulifolius', 'Diabolo', 'Zierstrauch', BOGEN, [6], nachBluete([7]), { preis: 27.94 }),
    P('Prachtspiere', 'Spiraea × vanhouttei', '', 'Zierstrauch', BOGEN, [5, 6], nachBluete([6, 7]), { preis: 25.70 }),
    P('Weiße Rispenspiere', 'Spiraea × cinerea', 'Grefsheim', 'Zierstrauch', BOGEN, [4, 5], nachBluete([5, 6]), { preis: 32.24 }),
    P('Sternchenstrauch', 'Deutzia × hybrida', 'Strawberry Fields', 'Zierstrauch', BOGEN, [6], nachBluete([7]), { preis: 47.50 }),
    P('Weigelie', 'Weigela florida', 'Majorie', 'Zierstrauch', BOGEN, [5, 6], nachBluete([6, 7]), { preis: 25.70 }),
    P('Winterschneeball', 'Viburnum × bodnantense', 'Dawn', 'Zierstrauch', BOGEN, [11, 12, 1, 2, 3], [
      care('schnitt', 'Bei Bedarf auslichten', [4],
        'Wächst von Natur aus schön und braucht kaum Schnitt. Nur alle paar Jahre nach der Blüte einzelne alte Triebe bodennah entfernen.'),
      kompost()
    ], { preis: 35.05 }),
    P('Winter-Heckenkirsche', 'Lonicera × purpusii', '', 'Zierstrauch', BOGEN, [12, 1, 2, 3], nachBluete([4]), { preis: 25.70 }),
    P('Weigelie', 'Weigela', 'Styriaca', 'Zierstrauch', BOGEN, [5, 6], nachBluete([6, 7]), { preis: 27.94 }),

    // --- Hausbaum ---
    P('Amberbaum', 'Liquidambar styraciflua', 'Gumball', 'Hausbaum', 'Hausbaum', [5], [
      care('schnitt', 'Krone kontrollieren', [2, 3],
        'Die Kugelkrone bleibt von selbst rund und braucht keinen regelmäßigen Schnitt. Nur abgestorbene oder herausragende Triebe im Spätwinter zurücknehmen. Wildtriebe am Stamm unterhalb der Veredlung sofort entfernen.'),
      care('schutz', 'Anbindung und Baumpfähle prüfen', [3, 10],
        'Kokosstrick darf nicht einschnüren – bei Bedarf lockern und neu binden. Pfähle nach 2–3 Standjahren entfernen, wenn der Baum fest steht.'),
      baumscheibe()
    ], { preis: 327.10, notiz: 'Hochstamm, Stammhöhe 220 cm. Mit 2 Baumpfählen und Kokosstrick gepflanzt. Schöne Herbstfärbung.' }),

    // --- Vorderes Beet bei der Einfahrt (ca. 10 m²) ---
    P('Sommerspiere', 'Spiraea japonica', 'Magic Carpet', 'Zierstrauch', VORNE, [6, 7, 8], [
      care('schnitt', 'Rückschnitt im Frühjahr', [3],
        'Blüht am diesjährigen Holz. Im März alle Triebe auf etwa eine Handbreit (10–15 cm) über dem Boden zurückschneiden – so bleibt die Spiere kompakt, treibt leuchtend rot-orange aus und blüht reich.'),
      care('schnitt', 'Verblühtes abschneiden', [7],
        'Nach der ersten Blüte die verblühten Dolden mit der Heckenschere abnehmen – oft folgt eine zweite Blüte.'),
      kompost()
    ], { anzahl: 6, preis: 98.13, notiz: 'Vor der Sedumaussaat.' }),
    P('Lavendel', 'Lavandula angustifolia', 'Hidcote Blue', 'Halbstrauch', HAUSSEITE + ', bei der Katzenminze', [6, 7, 8], [
      care('schnitt', 'Frühjahrsschnitt (zwei Drittel)', [3, 4],
        'Nach den letzten starken Frösten die Triebe um bis zu zwei Drittel einkürzen. Wichtig: immer im beblätterten Bereich bleiben – aus dem alten, braunen Holz treibt Lavendel nicht mehr aus.'),
      care('schnitt', 'Sommerschnitt nach der Blüte (ein Drittel)', [7, 8],
        'Sobald die Blüten verblasst sind, alle Blütenstiele samt etwa einem Drittel des Triebs abschneiden. Spätestens Mitte August – später reift der Neuaustrieb nicht mehr aus.')
    ], { anzahl: 6, preis: 51.00, notiz: 'Mager und trocken halten: nicht düngen, nicht mit Rinde mulchen. Im Angebot waren 3 Stück vorgesehen, später 6 Stück gekauft – Anzahl bitte prüfen.' }),
    P('Geaderte Katzenminze', 'Nepeta nervosa', '', 'Staude', HAUSSEITE + ', beim Lavendel', [7, 8, 9], [
      care('schnitt', 'Rückschnitt nach der ersten Blüte', [8],
        'Nach dem ersten Flor um etwa die Hälfte zurückschneiden und einmal gießen – sie treibt neu aus und blüht bis in den Herbst nach.'),
      care('schnitt', 'Bodennaher Rückschnitt', [2, 3],
        'Altes Laub über den Winter als Schutz stehen lassen. Im Spätwinter vor dem Neuaustrieb alles handbreit über dem Boden abschneiden.')
    ], { anzahl: 3, preis: 14.70 }),
    P('Maiblumenstrauch', 'Deutzia × rosea', 'Yuki Snowflake', 'Zierstrauch', HAUSSEITE, [5, 6], nachBluete([6, 7]), { preis: 18.60 }),
    P('Zwerg-Sommerflieder', 'Buddleja davidii', 'Butterfly Candy Little Purple', 'Zierstrauch', HAUSSEITE, [7, 8, 9], sommerflieder('ca. 20–30 cm'),
      { preis: 22.90, notiz: 'Schmetterlingsflieder Nr. 2 von 3. Zwergsorte, bleibt unter 1 m.' }),
    P('Weigelie', 'Weigela florida', 'Wings of Fire', 'Zierstrauch', HAUSSEITE, [5, 6], nachBluete([6, 7]), { preis: 27.94 }),
    P('Scheinsonnenhut weiß', 'Echinacea purpurea', 'Alba', 'Staude', HAUSSEITE, [7, 8, 9], sonnenhut(), { anzahl: 3, preis: 8.41 }),
    P('Scheinsonnenhut', 'Echinacea', 'Sortiment', 'Staude', HAUSSEITE, [7, 8, 9], sonnenhut(), { anzahl: 3, preis: 27.76 }),
    P('Federborstengras', 'Pennisetum alopecuroides', 'Hameln', 'Gras', HAUSSEITE, [8, 9, 10], [
      care('schnitt', 'Rückschnitt im Frühjahr', [3, 4],
        'Nicht im Herbst schneiden – das Laub schützt das Herz vor Nässe und sieht mit Raureif schön aus. Im Frühjahr vor dem Neuaustrieb handbreit über dem Boden abschneiden.')
    ], { preis: 13.55 }),

    // --- Fläche nach dem Stromkasten zum Acker hin (7 Sträucher auf ca. 11,5 m) ---
    P('Zwergflieder', 'Syringa meyeri', 'Palibin', 'Zierstrauch', ACKER, [5, 6], [
      care('schnitt', 'Verblühtes ausschneiden', [6],
        'Verblühte Rispen direkt über dem nächsten Blattpaar abschneiden. Sonst kaum Schnitt nötig – er bleibt von selbst kompakt.'),
      kompost()
    ], { preis: 22.90 }),
    P('Zwerg-Sommerflieder', 'Buddleja', 'Buzz Velvet', 'Zierstrauch', ACKER, [7, 8, 9], sommerflieder('ca. 20–30 cm'),
      { preis: 16.36, notiz: 'Schmetterlingsflieder Nr. 3 von 3. Zwergsorte, ca. 1–1,2 m.' }),
    P('Rosa Maiblumenstrauch', 'Deutzia × rosea', '', 'Zierstrauch', ACKER, [5, 6], nachBluete([6, 7]), { preis: 18.60 }),
    P('Forsythie', 'Forsythia', "Mêlée d'Or", 'Zierstrauch', ACKER, [3, 4], nachBluete([4, 5]), { preis: 37.29, notiz: 'Zwergsorte, bleibt um 1 m.' }),
    P('Weigelie', 'Weigela florida', 'Picobella Rosa', 'Zierstrauch', ACKER, [5, 6], nachBluete([6, 7]), { preis: 22.90, notiz: 'Zwergsorte.' }),
    P('Zierapfel', 'Malus sargentii', 'Tina', 'Ziergehölz', ACKER, [5], [
      care('schnitt', 'Bei Bedarf auslichten', [2, 3],
        'Zwergsorte, braucht kaum Schnitt. Nur sich kreuzende oder nach innen wachsende Triebe entfernen.'),
      kompost()
    ], { preis: 37.29 }),
    P('Gartenjasmin', 'Philadelphus', 'Belle Etoile', 'Zierstrauch', ACKER, [6], nachBluete([7]), { preis: 22.90 }),

    // --- Hinter dem Haus: Obst am Spalier ---
    P('Apfel', 'Malus domestica', 'Rebella', 'Obstbaum', SPALIER, [4, 5],
      spalierApfel([9], '"Rebella" reift etwa Mitte bis Ende September und ist ab Baum genussreif, lagerfähig bis ca. Dezember. Reif, wenn sich der Apfel durch leichtes Anheben und Drehen löst.'),
      { preis: 32.71, notiz: 'Robuste, schorfresistente Sorte. Buschbaum, 2-jährig.' }),
    P('Apfel', 'Malus domestica', 'Pilot', 'Obstbaum', SPALIER, [4, 5],
      spalierApfel([10], '"Pilot" ist ein später Lagerapfel: Mitte bis Ende Oktober pflücken. Frisch vom Baum noch hart und säuerlich – er entwickelt sein Aroma im Lager und schmeckt von Februar bis ins Frühjahr am besten.'),
      { preis: 32.71, notiz: 'Später Lagerapfel. Buschbaum, 2-jährig.' }),
    P('Pflaume', 'Prunus domestica', 'The Czar', 'Obstbaum', SPALIER, [4], [
      care('schnitt', 'Schnitt nach der Ernte', [8, 9],
        'Steinobst im Sommer nach der Ernte schneiden – die Wunden heilen dann schnell. Konkurrenztriebe zur Mitte, nach innen wachsende und steile Wasserschosse entfernen. Abgetragenes Fruchtholz auf jüngere Seitentriebe ableiten. Am Spalier neue Seitentriebe schon im Juni/Juli auf ca. 6 Blätter einkürzen.'),
      care('sonst', 'Fruchtbehang ausdünnen', [6],
        'Bei sehr starkem Behang nach dem Junifruchtfall von Hand ausdünnen (eine Frucht alle 5–7 cm) – verhindert Astbruch und dass der Baum nur jedes zweite Jahr trägt.'),
      baumscheibe(),
      care('ernte', 'Pflaumen ernten', [8],
        '"The Czar" reift mittelfrüh, etwa Anfang bis Mitte August. Reif, wenn die Früchte auf leichten Druck nachgeben und sich leicht vom Stiel lösen. Mehrmals durchpflücken.')
    ], { preis: 32.71, notiz: 'Selbstfruchtbar. Buschbaum, 2-jährig.' }),
    P('Süßkirsche', 'Prunus avium', 'Sunburst', 'Obstbaum', SPALIER, [4], [
      care('schnitt', 'Sommerschnitt nach der Ernte', [7, 8],
        'Kirschen nur im Sommer direkt nach der Ernte schneiden – im Winter droht Gummifluss und Pilzbefall. Steil nach oben und nach innen wachsende Triebe entfernen, zu lange Äste auf einen flacheren Seitenast ableiten. An einem trockenen Tag schneiden, keine Aststummel stehen lassen.'),
      baumscheibe(),
      care('schutz', 'Vogelschutznetz anbringen', [6],
        'Sobald sich die Kirschen färben, Netz überziehen – straff spannen und unten schließen, damit sich keine Vögel verfangen.'),
      care('ernte', 'Kirschen ernten', [7],
        '"Sunburst" reift in der 5. Kirschwoche, also etwa Anfang bis Mitte Juli. Mit Stiel pflücken, dann halten sie länger.')
    ], { preis: 32.71, notiz: 'Laut Angebot bestätigt: Sorte "Sunburst", selbstfruchtbar, 5. Kirschwoche.' }),

    // --- Beerensträucher ---
    P('Sommer-Himbeere', 'Rubus idaeus', 'TulaMagic', 'Beerenobst', BEEREN, [5, 6], [
      care('schnitt', 'Abgetragene Ruten entfernen', [7, 8],
        'Sommerhimbeeren tragen an den Ruten vom Vorjahr. Direkt nach der Ernte alle abgeernteten (braunen, verholzten) Ruten bodennah abschneiden. Von den neuen grünen Ruten die 8–10 kräftigsten pro laufendem Meter stehen lassen und am Draht anbinden.'),
      care('duengen', 'Kompost und Mulch', [3, 4],
        'Flachwurzler: Kompost nur oberflächlich verteilen, nicht hacken. Dick mit Laub oder Rasenschnitt mulchen.'),
      care('ernte', 'Himbeeren ernten', [6, 7], 'Alle 2–3 Tage durchpflücken. Reife Beeren lösen sich leicht vom Zapfen.')
    ], { preis: 9.25 }),
    P('Herbst-Himbeere', 'Rubus idaeus', 'Himbotop', 'Beerenobst', BEEREN, [6, 7, 8], [
      care('schnitt', 'Alle Ruten bodennah abschneiden', [2, 3],
        'Herbsthimbeeren tragen an den Ruten desselben Jahres. Deshalb ganz einfach: im Spätwinter sämtliche Ruten bodennah abschneiden. Im Mai schwache Neutriebe ausdünnen (ca. 15 Ruten pro Meter).'),
      care('duengen', 'Kompost und Mulch', [3, 4],
        'Flachwurzler: Kompost nur oberflächlich verteilen, nicht hacken. Dick mulchen.'),
      care('ernte', 'Himbeeren ernten', [8, 9, 10], 'Trägt von August bis zum ersten Frost. Alle 2–3 Tage durchpflücken.')
    ], { preis: 9.25 }),
    P('Brombeere', 'Rubus fruticosus', 'Asterina', 'Beerenobst', BEEREN, [6, 7], [
      care('schnitt', 'Abgetragene Ruten entfernen', [2, 3],
        'Trägt an den Ruten vom Vorjahr. Abgeerntete Ruten im Spätwinter bodennah herausschneiden (sie schützen über den Winter die jungen). 4–6 kräftige Jungruten fächerförmig am Draht anbinden.'),
      care('schnitt', 'Seitentriebe einkürzen', [7, 8],
        'Die Seitentriebe ("Geiztriebe") der neuen Ruten im Sommer auf 2–3 Blätter einkürzen – dort sitzen nächstes Jahr die Früchte.'),
      kompost(),
      care('ernte', 'Brombeeren ernten', [8, 9], 'Erst pflücken, wenn die Beeren matt-schwarz sind und sich leicht lösen – glänzende sind noch sauer.')
    ], { preis: 9.25, notiz: 'Stachellose Sorte.' }),
    P('Rote Johannisbeere', 'Ribes rubrum', 'Jonkheer van Tets', 'Beerenobst', BEEREN, [4], [
      care('schnitt', 'Auslichten nach der Ernte', [7, 8],
        'Rote Johannisbeeren tragen am 2- bis 3-jährigen Holz. Jedes Jahr die 2–3 ältesten Haupttriebe (dunkle Rinde, älter als 4 Jahre) bodennah entfernen und dafür 2–3 kräftige Jungtriebe nachziehen. Ziel: 8–12 Haupttriebe unterschiedlichen Alters. Alternativ im Spätwinter schneiden.'),
      kompost(),
      care('ernte', 'Johannisbeeren ernten', [6, 7], 'Frühe Sorte, reift ab Mitte/Ende Juni. Ganze Trauben pflücken.')
    ], { preis: 11.68 }),
    P('Schwarze Johannisbeere', 'Ribes nigrum', 'Tsema', 'Beerenobst', BEEREN, [4, 5], [
      care('schnitt', 'Schnitt nach der Ernte', [7, 8],
        'Schwarze Johannisbeeren tragen am besten an einjährigen Langtrieben – deshalb kräftiger schneiden als die roten. Jedes Jahr alle Triebe, die älter als 3 Jahre sind, bodennah entfernen und abgetragene Triebe auf einen jungen Seitentrieb ableiten. 8–10 Haupttriebe stehen lassen.'),
      kompost(),
      care('ernte', 'Johannisbeeren ernten', [7], 'Reif, wenn die Beeren tiefschwarz sind und leicht nachgeben.')
    ], { preis: 18.60 }),
    P('Schwarzer Holunder', 'Sambucus nigra', 'Haschberg', 'Beerenobst', BEEREN, [6], [
      care('schnitt', 'Fruchtholz erneuern', [2, 3],
        'Holunder trägt an den Trieben vom Vorjahr. Im Spätwinter alle abgetragenen Triebe entfernen und etwa 10–12 kräftige einjährige Triebe stehen lassen. Zu lange Triebe um ein Drittel einkürzen.'),
      kompost(),
      care('ernte', 'Blüten ernten', [6], 'Blütendolden für Sirup an einem trockenen Vormittag schneiden – nur einen Teil, sonst gibt es keine Beeren.'),
      care('ernte', 'Beeren ernten', [9], 'Ganze Dolden schneiden, wenn alle Beeren schwarz sind. Nur gekocht verwenden – roh sind die Beeren unbekömmlich.')
    ], { preis: 22.90 }),
    P('Kornelkirsche', 'Cornus mas', '', 'Wildobst', BEEREN, [2, 3, 4], [
      care('schnitt', 'Bei Bedarf auslichten', [4, 5],
        'Wächst langsam und braucht kaum Schnitt. Wenn nötig, direkt nach der Blüte einzelne störende Triebe herausnehmen.'),
      kompost(),
      care('ernte', 'Früchte ernten', [8, 9], 'Erst vollreif (dunkelrot, weich) ernten – am einfachsten Tuch unterlegen und schütteln. Für Marmelade und Saft.')
    ], { preis: 27.94, notiz: 'Sehr frühe Bienenweide.' }),
    P('Apfelbeere', 'Aronia melanocarpa', 'Hugin', 'Beerenobst', BEEREN, [5], aronia(),
      { preis: 22.70, notiz: 'Steht zwischen Zwetschge und Apfel.' }),
    P('Apfelbeere', 'Aronia melanocarpa', 'Aron', 'Beerenobst', BEEREN, [5], aronia(),
      { preis: 23.90, notiz: 'Steht zwischen Zwetschge und Apfel.' }),
    P('Honigbeere', 'Lonicera kamtschatica', 'Balalaika', 'Beerenobst', BEEREN, [3, 4], honigbeere(),
      { preis: 32.80, notiz: 'Sibirische Blaubeere. Braucht eine zweite Sorte als Befruchter – "Eisbär" steht daneben. Zwischen Zwetschge und Apfel.' }),
    P('Honigbeere', 'Lonicera kamtschatica', 'Eisbär', 'Beerenobst', BEEREN, [3, 4], honigbeere(),
      { preis: 32.80, notiz: 'Befruchterpartner von "Balalaika". Zwischen Zwetschge und Apfel.' }),

    // --- Noch offen: Alternative aus dem Angebot ---
    Object.assign(P('Segge', 'Carex', '', 'Gras', VORNE, [], [
      care('schnitt', 'Auskämmen im Frühjahr', [3, 4],
        'Immergrüne Seggen nicht zurückschneiden – nur mit den Fingern (Handschuhe) trockene Halme auskämmen.')
    ], { anzahl: 6, notiz: 'Im Angebot als Alternative zur Spiere genannt – nur übernehmen, falls tatsächlich gepflanzt.' }), { status: 'vorschlag' })
  ];
};
