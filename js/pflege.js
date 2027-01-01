// Pflegevorlagen für gängige Gartenpflanzen: eigene, allgemeine Texte. Die App schlägt sie bei neuen Pflanzen vor.
// de = Suchwörter für den Namen, bot = Anfang des botanischen Namens (alles klein, ohne Leer- und Sonderzeichen).
// Gewinnt das längste passende Wort; passen mehrere Vorlagen gleich gut (z. B. „Hortensie“), darf man wählen.
(function () {
  'use strict';
  const c = (typ, titel, monate, anleitung) => ({ typ, titel, monate, anleitung });
  const kompost = () => c('duengen', 'Mit Kompost versorgen', [3, 4], '2–3 Liter reifen Kompost und eine Handvoll Hornspäne im Wurzelbereich verteilen und flach einharken.');
  const baumscheibe = () => c('duengen', 'Baumscheibe düngen', [3, 4], 'Etwa 3 Liter reifen Kompost pro m² auf der Baumscheibe verteilen, dazu Hornspäne. Die Baumscheibe frei von Gras halten und mulchen.');
  const sauer = () => c('duengen', 'Sauer düngen', [3, 4], 'Rhododendron- oder Hortensiendünger nach Packungsangabe geben und gut einwässern. Keinen Kalk verwenden. Möglichst mit Regenwasser gießen.');
  const nachBluete = monate => c('schnitt', 'Auslichten nach der Blüte', monate, 'Blüht am vorjährigen Holz, deshalb nicht im Frühjahr vor der Blüte schneiden. Alle 2–3 Jahre direkt nach der Blüte die ältesten Triebe bodennah herausnehmen (höchstens ein Drittel). Nicht rundum einkürzen, sonst verkahlt der Strauch innen.');
  const fruehjahr = text => c('schnitt', 'Rückschnitt im Frühjahr', [2, 3], text);
  const hecke = (monate, text) => c('schnitt', 'Hecke in Form schneiden', monate, text + ' Unten etwas breiter lassen als oben. An einem bedeckten Tag schneiden und vorher nach Vogelnestern schauen. Starke Rückschnitte sind in Deutschland nur vom 1. Oktober bis Ende Februar erlaubt, schonende Formschnitte das ganze Jahr.');
  const kernobst = () => [
    c('schnitt', 'Winterschnitt', [2, 3], 'An einem frostfreien, trockenen Tag: Totes und Krankes entfernen, dann nach innen wachsende, sich kreuzende und steil nach oben stehende Triebe. Altes, hängendes Fruchtholz auf einen jüngeren Trieb zurücknehmen. Keine Stummel stehen lassen.'),
    c('sonst', 'Früchte ausdünnen', [6], 'Nach dem natürlichen Fruchtfall im Juni pro Büschel nur 1–2 Früchte hängen lassen. Das ergibt größeres Obst und regelmäßigere Ernten.'),
    baumscheibe()
  ];
  const V = (name, kat, bluete, de, bot, pflege) => ({ name, kat, bluete, de, bot, pflege });

  window.PFLEGE = [
    // ---------- Ziersträucher ----------
    V('Rose (Beet- und Edelrose)', 'Rose', [6, 7, 8, 9], ['rose', 'beetrose', 'edelrose', 'bodendeckerrose', 'apfelrose'], ['rosa'], [
      c('schnitt', 'Frühjahrsschnitt', [3, 4], 'Wenn die Forsythien blühen: Erfrorenes, Krankes und Dünnes ganz entfernen. Die kräftigen Triebe auf 3–5 Knospen kürzen, schräg knapp über einer nach außen zeigenden Knospe. Einmal blühende Sorten erst nach der Blüte auslichten.'),
      c('schnitt', 'Verblühtes abschneiden', [6, 7, 8], 'Verwelkte Blüten bis zum ersten voll entwickelten Blatt abschneiden. Öfter blühende Sorten treiben dann neu aus. Bei Sorten mit Hagebutten stehen lassen.'),
      c('duengen', 'Rosen düngen', [3, 4, 6], 'Erste Gabe organischer Rosendünger nach dem Schnitt, zweite nach der ersten Blüte im Juni. Ab Juli keinen Stickstoff mehr geben, damit die Triebe vor dem Winter ausreifen.'),
      c('schutz', 'Anhäufeln', [11], 'Vor stärkerem Frost die Veredelungsstelle 15–20 cm hoch mit Erde oder Kompost anhäufeln. Im Frühjahr beim Schnitt wieder abtragen.')]),
    V('Kletterrose', 'Kletterpflanze', [6, 7, 8, 9], ['kletterrose', 'ramblerrose'], [], [
      c('schnitt', 'Seitentriebe kürzen', [3, 4], 'Öfter blühende Sorten: lange Haupttriebe stehen lassen und möglichst waagrecht anbinden, Seitentriebe auf 3–5 Knospen kürzen. Einmal blühende Sorten (viele Rambler) erst nach der Blüte auslichten.'),
      c('schnitt', 'Verblühtes abschneiden', [6, 7, 8], 'Bei öfter blühenden Sorten Verwelktes bis zum ersten kräftigen Blatt abschneiden.'),
      c('duengen', 'Rosen düngen', [3, 4, 6], 'Organischer Rosendünger im Frühjahr und nach der ersten Blüte. Ab Juli keinen Stickstoff mehr geben.')]),
    V('Bauernhortensie / Tellerhortensie', 'Zierstrauch', [6, 7, 8, 9], ['hortensie', 'bauernhortensie', 'tellerhortensie', 'gartenhortensie', 'samthortensie', 'eichenblatthortensie'], ['hydrangeamacrophylla', 'hydrangeaserrata', 'hydrangeaaspera', 'hydrangeaquercifolia', 'hydrangea'], [
      c('schnitt', 'Nur alte Blüten abschneiden', [3, 4], 'Die Blüten für dieses Jahr sitzen schon fertig in den Triebspitzen. Deshalb nur die alten Blütenbälle knapp über dem obersten kräftigen Knospenpaar abschneiden und Erfrorenes entfernen. Bei alten Sträuchern einzelne älteste Triebe am Boden herausnehmen.'),
      sauer(),
      c('sonst', 'Bei Trockenheit gießen', [6, 7, 8], 'Hortensien brauchen viel Wasser. Lieber selten und durchdringend gießen, möglichst morgens.')]),
    V('Rispenhortensie', 'Zierstrauch', [7, 8, 9], ['hortensie', 'rispenhortensie'], ['hydrangeapaniculata', 'hydrangea'], [
      fruehjahr('Blüht am neuen Holz und verträgt einen kräftigen Schnitt: Triebe vom Vorjahr bis auf ein Drittel oder wenige Knospenpaare kürzen, schwache Triebe ganz entfernen.'),
      sauer()]),
    V('Ballhortensie (z. B. Annabelle)', 'Zierstrauch', [6, 7, 8, 9], ['hortensie', 'ballhortensie', 'schneeballhortensie', 'annabelle', 'hortensieannabelle'], ['hydrangeaarborescens', 'hydrangea'], [
      fruehjahr('Blüht am neuen Holz. Triebe auf etwa 20–40 cm zurückschneiden. Wer mehr stehen lässt, bekommt kleinere Blüten auf stabileren Stielen.'),
      sauer()]),
    V('Flieder', 'Zierstrauch', [5], ['flieder', 'edelflieder', 'zwergflieder'], ['syringa'], [
      c('schnitt', 'Verblühtes ausschneiden', [5, 6], 'Gleich nach der Blüte, spätestens bis Ende Juni, die verwelkten Rispen knapp über den jungen Trieben abschneiden. Nicht tiefer, denn dort entstehen die Blüten fürs nächste Jahr.'),
      c('sonst', 'Wurzelausläufer entfernen', [6, 7], 'Triebe, die neben dem Strauch aus dem Boden kommen, möglichst an der Wurzel abreißen.'),
      kompost()]),
    V('Sommerflieder (Schmetterlingsflieder)', 'Zierstrauch', [7, 8, 9], ['sommerflieder', 'schmetterlingsflieder'], ['buddleja'], [
      fruehjahr('Blüht am neuen Holz. An einem frostfreien Tag alle Triebe vom Vorjahr auf 2–3 Knospenpaare zurückschneiden, Zwergsorten auf 20–30 cm. Je kräftiger der Schnitt, desto größer die Rispen.'),
      c('schnitt', 'Verblühtes ausschneiden', [7, 8, 9], 'Verwelkte Rispen laufend bis zum nächsten Blattpaar abschneiden. Das verlängert die Blüte und verhindert die Selbstaussaat.'),
      kompost()]),
    V('Forsythie', 'Zierstrauch', [3, 4], ['forsythie'], ['forsythia'], [nachBluete([4, 5]), kompost()]),
    V('Weigelie', 'Zierstrauch', [5, 6], ['weigelie'], ['weigela'], [nachBluete([6, 7]), kompost()]),
    V('Deutzie', 'Zierstrauch', [5, 6], ['deutzie', 'maiblumenstrauch', 'sternchenstrauch'], ['deutzia'], [nachBluete([6, 7]), kompost()]),
    V('Blutjohannisbeere', 'Zierstrauch', [4, 5], ['blutjohannisbeere'], ['ribessanguineum'], [nachBluete([5]), kompost()]),
    V('Kolkwitzie (Perlmuttstrauch)', 'Zierstrauch', [5, 6], ['kolkwitzie', 'perlmuttstrauch'], ['kolkwitzia'], [nachBluete([6, 7]), kompost()]),
    V('Mandelbäumchen', 'Zierstrauch', [4], ['mandelbäumchen'], ['prunustriloba'], [
      c('schnitt', 'Kräftig schneiden nach der Blüte', [4, 5], 'Gleich nach der Blüte alle abgeblühten Triebe auf 2–4 Knospen (etwa 10–20 cm) kürzen. Daraus wachsen die Triebe, die nächstes Jahr blühen.'),
      c('sonst', 'Auf Spitzendürre achten', [5, 6], 'Welke, braune Triebspitzen deuten auf einen Pilz (Monilia) hin. Sofort 15–20 cm bis ins gesunde Holz zurückschneiden, in den Restmüll geben und die Schere reinigen.'),
      c('sonst', 'Wildtriebe entfernen', [6, 7], 'Bei Stämmchen Triebe aus dem Stamm und aus dem Boden abreißen, sonst überwuchern sie die Krone.'), kompost()]),
    V('Gartenjasmin (Pfeifenstrauch)', 'Zierstrauch', [5, 6], ['gartenjasmin', 'bauernjasmin', 'pfeifenstrauch'], ['philadelphus'], [nachBluete([7]), kompost()]),
    V('Frühlingsspiere (weiß)', 'Zierstrauch', [4, 5], ['spiere', 'brautspiere', 'prachtspiere', 'schneespiere', 'rispenspiere'], ['spiraeavanhouttei', 'spiraeacinerea', 'spiraeaarguta', 'spiraea'], [nachBluete([5, 6]), kompost()]),
    V('Sommerspiere', 'Zierstrauch', [6, 7, 8], ['spiere', 'sommerspiere', 'rosaspiere'], ['spiraeajaponica', 'spiraea'], [
      fruehjahr('Blüht am neuen Holz. Alle Triebe auf 10–15 cm zurückschneiden, dann bleibt die Spiere kompakt und blüht reich.'),
      c('schnitt', 'Verblühtes abschneiden', [7], 'Nach der ersten Blüte die verwelkten Dolden abnehmen, oft folgt eine zweite Blüte.'), kompost()]),
    V('Hartriegel', 'Zierstrauch', [5, 6], ['hartriegel'], ['cornusalba', 'cornussanguinea', 'cornussericea'], [
      fruehjahr('Junge Triebe haben die schönste Rindenfarbe. Alle 2–3 Jahre ein Drittel der ältesten Triebe bodennah entfernen. Blumenhartriegel (Cornus kousa, Cornus florida) dagegen nicht schneiden.'), kompost()]),
    V('Felsenbirne', 'Zierstrauch', [4, 5], ['felsenbirne'], ['amelanchier'], [
      c('schnitt', 'Nur bei Bedarf auslichten', [2, 3], 'Wächst von allein schön. Nur alle paar Jahre einzelne alte oder störende Triebe am Ansatz entfernen, nicht einkürzen.'),
      kompost(), c('ernte', 'Beeren ernten', [6, 7], 'Reif, wenn sie dunkelviolett sind. Schmecken roh oder als Marmelade; die Vögel sind meist schnell.')]),
    V('Hibiskus (Garteneibisch)', 'Zierstrauch', [7, 8, 9], ['hibiskus', 'garteneibisch', 'strauchmalve'], ['hibiscussyriacus'], [
      fruehjahr('Blüht am neuen Holz. Triebe vom Vorjahr um ein Drittel bis die Hälfte kürzen, Erfrorenes entfernen. Treibt spät aus (oft erst im Mai), also nicht zu früh aufgeben.'),
      kompost(), c('schutz', 'Junge Pflanzen schützen', [11], 'In den ersten Jahren den Wurzelbereich mit Laub oder Reisig abdecken.')]),
    V('Magnolie', 'Ziergehölz', [3, 4, 5], ['magnolie', 'sternmagnolie', 'tulpenmagnolie'], ['magnolia'], [
      c('schnitt', 'Möglichst nicht schneiden', [8], 'Magnolien wachsen am schönsten ohne Schnitt. Nur wenn nötig im Spätsommer störende oder tote Äste ganz am Ansatz entfernen.'),
      sauer(), c('sonst', 'Mulchen statt hacken', [4], 'Die Wurzeln liegen dicht unter der Oberfläche. Nicht hacken oder umgraben, sondern mit Rindenhumus oder Laub mulchen.')]),
    V('Rhododendron / Azalee', 'Zierstrauch', [5, 6], ['rhododendron', 'azalee', 'japanischeazalee'], ['rhododendron'], [
      c('schnitt', 'Verblühtes ausbrechen', [5, 6], 'Verwelkte Blütenstände mit den Fingern vorsichtig abdrehen. Direkt darunter sitzen schon die neuen Knospen, sie dürfen nicht abbrechen.'),
      c('duengen', 'Rhododendron düngen', [3, 4, 6], 'Rhododendrondünger im Frühjahr und noch einmal direkt nach der Blüte. Keinen Kalk, nicht hacken.'),
      c('sonst', 'Gießen', [7, 8, 11], 'Bei Trockenheit durchdringend mit kalkarmem Wasser gießen. Auch vor dem Winter noch einmal, denn die Blätter verdunsten weiter.')]),

    // ---------- Halbsträucher, Stauden, Gräser ----------
    V('Lavendel', 'Halbstrauch', [6, 7, 8], ['lavendel'], ['lavandula'], [
      c('schnitt', 'Frühjahrsschnitt', [3, 4], 'Nach den letzten starken Frösten bis zu zwei Drittel einkürzen. Immer im beblätterten Bereich bleiben, aus dem alten braunen Holz treibt Lavendel kaum noch aus.'),
      c('schnitt', 'Sommerschnitt', [7, 8], 'Nach der Blüte die Stiele mit etwa einem Drittel des Triebs abschneiden, spätestens Mitte August. Nicht düngen und nicht mit Rinde mulchen.')]),
    V('Katzenminze', 'Staude', [5, 6, 7, 8, 9], ['katzenminze'], ['nepeta'], [
      c('schnitt', 'Nach der ersten Blüte halbieren', [7], 'Um etwa die Hälfte zurückschneiden und gießen, dann blüht sie ein zweites Mal.'),
      fruehjahr('Altes Laub handbreit über dem Boden abschneiden, bevor sie neu austreibt.')]),
    V('Storchschnabel', 'Staude', [5, 6, 7], ['storchschnabel'], ['geranium'], [
      c('schnitt', 'Rückschnitt nach der Blüte', [7], 'Verwelkte Stiele bis auf eine Handbreit abschneiden. Viele Sorten treiben frisch aus und blühen nach. Immergrüne Sorten im Winter nicht schneiden.'), kompost()]),
    V('Pfingstrose (Staude)', 'Staude', [5, 6], ['pfingstrose', 'päonie'], ['paeonialactiflora', 'paeoniaofficinalis', 'paeonia'], [
      c('schnitt', 'Verblühtes abschneiden', [6], 'Verwelkte Blüten bis zum ersten kräftigen Blatt abschneiden. Das Laub stehen lassen, es sammelt Kraft fürs nächste Jahr.'),
      c('schnitt', 'Bodennaher Rückschnitt', [2, 3], 'Abgestorbene Stiele kurz über dem Boden abschneiden, bevor sie neu austreibt. Strauch-Pfingstrosen haben holzige Triebe und werden nicht zurückgeschnitten.'),
      c('duengen', 'Sparsam düngen', [3, 4], 'Wenig Kompost rund um die Pflanze geben, nicht direkt auf die Triebknospen.')]),
    V('Funkie (Hosta)', 'Staude', [6, 7, 8], ['funkie', 'hosta'], ['hosta'], [
      c('schutz', 'Vor Schnecken schützen', [4, 5, 6], 'Der junge Austrieb ist bei Schnecken sehr beliebt. Abends absammeln oder einen Schneckenkragen setzen.'),
      c('schnitt', 'Altes Laub entfernen', [11], 'Nach dem ersten Frost die matschigen Blätter bodennah abschneiden.'), kompost()]),
    V('Sonnenhut', 'Staude', [7, 8, 9], ['sonnenhut', 'scheinsonnenhut', 'purpursonnenhut'], ['echinacea', 'rudbeckia'], [
      fruehjahr('Samenstände über den Winter für die Vögel stehen lassen, jetzt bodennah abschneiden. Im Sommer verlängert das Ausschneiden von Verblühtem die Blüte.'), kompost()]),
    V('Fetthenne (Sedum)', 'Staude', [8, 9, 10], ['fetthenne', 'fettblatt', 'sedum'], ['sedum', 'hylotelephium'], [
      fruehjahr('Die Blütenstände sehen mit Raureif schön aus und bleiben bis jetzt stehen. Alte Stiele am Boden abschneiden, ohne die neuen Triebe zu verletzen. Nicht düngen.')]),
    V('Rittersporn', 'Staude', [6, 7, 9], ['rittersporn'], ['delphinium'], [
      c('schnitt', 'Nach der ersten Blüte zurückschneiden', [7], 'Handbreit über dem Boden abschneiden, düngen und gießen. Dann blüht er im September noch einmal. Giftig: Handschuhe tragen.'),
      c('schutz', 'Stützen und vor Schnecken schützen', [4, 5], 'Hohe Stiele früh an Stäbe binden, jungen Austrieb vor Schnecken schützen.'), kompost()]),
    V('Flammenblume (Phlox)', 'Staude', [7, 8, 9], ['flammenblume', 'phlox'], ['phloxpaniculata'], [
      c('schnitt', 'Verblühtes abschneiden', [8, 9], 'Verwelkte Blütendolden unter dem Blütenstand abschneiden. Das fördert die Nachblüte.'),
      fruehjahr('Alte Stiele bodennah abschneiden. Polster-Phlox wird dagegen nur nach der Blüte leicht gestutzt.'), kompost()]),
    V('Herbstaster', 'Staude', [8, 9, 10], ['aster', 'herbstaster', 'kissenaster'], ['symphyotrichum', 'aster'], [
      c('schnitt', 'Hohe Sorten einkürzen', [6], 'Ein Drittel der Triebe leicht kürzen. Die Pflanze wird standfester und blüht länger.'),
      fruehjahr('Alte Stiele bodennah abschneiden.'), kompost()]),
    V('Ziergras (sommergrün)', 'Gras', [8, 9, 10], ['ziergras', 'chinaschilf', 'lampenputzergras', 'federborstengras', 'reitgras', 'rutenhirse'], ['miscanthus', 'pennisetum', 'calamagrostis', 'panicum'], [
      c('schnitt', 'Rückschnitt im Frühjahr', [3], 'Erst jetzt handbreit über dem Boden abschneiden, bevor neue Halme kommen. Der alte Schopf schützt im Winter vor Nässe. Immergrüne Gräser nur mit Handschuhen auskämmen. Pampasgras ebenfalls erst im Frühjahr schneiden.')]),

    // ---------- Kletterpflanzen ----------
    V('Clematis, Frühblüher', 'Kletterpflanze', [4, 5], ['clematis', 'waldrebe', 'bergwaldrebe'], ['clematismontana', 'clematisalpina', 'clematis'], [
      c('schnitt', 'Nur nach der Blüte schneiden', [5, 6], 'Blüht am Holz vom Vorjahr. Nur auslichten, wenn sie zu groß wird, und dann direkt nach der Blüte.'),
      kompost(), c('sonst', 'Fuß beschatten', [5], 'Clematis mag den Kopf in der Sonne und den Fuß im Schatten: unten bepflanzen oder mulchen.')]),
    V('Clematis, Sommerblüher', 'Kletterpflanze', [6, 7, 8, 9], ['clematis', 'waldrebe', 'italienischewaldrebe'], ['clematisviticella', 'clematis'], [
      c('schnitt', 'Kräftiger Rückschnitt', [2, 3], 'Blüht am neuen Holz. Alle Triebe auf 20–50 cm über kräftigen Knospen zurückschneiden. Großblumige Sorten, die schon im Mai/Juni blühen, nur leicht um etwa ein Drittel kürzen.'),
      kompost(), c('sonst', 'Fuß beschatten', [5], 'Unten bepflanzen oder mulchen, damit die Wurzeln kühl bleiben.')]),
    V('Blauregen (Glyzinie)', 'Kletterpflanze', [4, 5, 6], ['blauregen', 'glyzinie'], ['wisteria'], [
      c('schnitt', 'Sommerschnitt', [7, 8], 'Etwa zwei Monate nach der Blüte die langen neuen Seitentriebe auf 30–50 cm kürzen.'),
      c('schnitt', 'Winterschnitt', [2], 'Dieselben Seitentriebe auf 2–3 Knospen zurückschneiden. Giftig: Handschuhe tragen und Samenhülsen von Kindern fernhalten.')]),

    // ---------- Hecken und Immergrüne ----------
    V('Lebensbaum (Thuja)', 'Hecke', [], ['lebensbaum', 'thuja'], ['thuja'], [
      hecke([6, 7], 'Einmal im Jahr ab Ende Juni. Nur im grünen Bereich schneiden, aus dem braunen Holz treibt Thuja nicht mehr aus.'),
      c('sonst', 'Bei Trockenheit gießen', [7, 8], 'Flache Wurzeln: in trockenen Wochen durchdringend gießen, sonst werden Triebe braun. Die Pflanze ist giftig.')]),
    V('Kirschlorbeer', 'Hecke', [4, 5], ['kirschlorbeer', 'lorbeerkirsche'], ['prunuslaurocerasus'], [
      hecke([6, 7, 8], 'Einmal im Sommer, am besten mit der Handschere, weil zerschnittene Blätter braune Ränder bekommen. Treibt auch aus altem Holz wieder aus. Giftig: Handschuhe tragen.'), kompost()]),
    V('Hainbuche', 'Hecke', [], ['hainbuche', 'weißbuche'], ['carpinus'], [
      hecke([6, 7], 'Rund um den Johannistag (24. Juni) die neuen Triebe kürzen. Starker Rückschnitt ist im Februar gut möglich.'), kompost()]),
    V('Liguster', 'Hecke', [6, 7], ['liguster'], ['ligustrum'], [
      hecke([6, 8], 'Erster Schnitt um den Johannistag (24. Juni), bei Bedarf ein zweiter im August. Verträgt auch kräftige Schnitte. Die Beeren sind giftig.'), kompost()]),
    V('Buchsbaum', 'Hecke', [], ['buchsbaum', 'buchs'], ['buxus'], [
      hecke([5, 6, 8], 'Ende Mai bis Juni in Form bringen, letzter Schnitt spätestens im August. Nicht bei praller Sonne.'),
      c('schutz', 'Auf Buchsbaumzünsler prüfen', [4, 5, 6, 7, 8, 9], 'Alle zwei Wochen innen nach grün-schwarzen Raupen, Gespinsten und kahlen Stellen schauen. Früh entdeckt, lassen sie sich absammeln.')]),
    V('Eibe', 'Hecke', [], ['eibe'], ['taxus'], [
      hecke([6, 8], 'Ein- bis zweimal im Jahr. Die Eibe treibt als eines der wenigen Nadelgehölze auch aus altem Holz wieder aus. Stark giftig: Handschuhe tragen, Schnittgut von Kindern und Tieren fernhalten.')]),
    V('Ahorn (Zierahorn)', 'Ziergehölz', [4, 5], ['ahorn', 'fächerahorn', 'kugelahorn', 'zierahorn'], ['acer'], [
      c('schnitt', 'Möglichst nicht schneiden', [8], 'Wenn nötig im Spätsommer, denn im Frühjahr tropft viel Saft aus den Wunden. Nur tote oder störende Zweige am Ansatz entfernen.'), kompost()]),

    // ---------- Obst ----------
    V('Apfel', 'Obstbaum', [4, 5], ['apfel', 'apfelbaum'], ['malusdomestica'], kernobst().concat([
      c('schutz', 'Leimringe anbringen', [9, 10], 'Leimringe eng um Stamm und Pfahl legen, gegen den Frostspanner. Im Februar wieder abnehmen.'),
      c('ernte', 'Äpfel ernten', [8, 9, 10], 'Reif, wenn sich der Apfel durch Anheben und leichtes Drehen löst. Der genaue Monat hängt von der Sorte ab.')])),
    V('Birne', 'Obstbaum', [4], ['birne', 'birnbaum', 'birnenbaum'], ['pyruscommunis'], kernobst().concat([
      c('ernte', 'Birnen ernten', [8, 9, 10], 'Etwas vor der Vollreife pflücken, wenn sich der Stiel beim Anheben löst, und im Haus nachreifen lassen.')])),
    V('Kirsche', 'Obstbaum', [4], ['kirsche', 'süßkirsche', 'kirschbaum', 'sauerkirsche'], ['prunusavium', 'prunuscerasus'], [
      c('schnitt', 'Schnitt nach der Ernte', [7, 8], 'Im Sommer an einem trockenen Tag schneiden, dann heilen die Wunden gut. Steile und nach innen wachsende Triebe entfernen. Bei vielen Sauerkirschen zusätzlich die abgetragenen, hängenden Triebe auf junge Seitentriebe kürzen.'),
      baumscheibe(), c('schutz', 'Vogelschutznetz', [6], 'Engmaschiges Netz straff spannen und unten schließen, damit sich keine Vögel verfangen.'),
      c('ernte', 'Kirschen ernten', [6, 7], 'Mit Stiel pflücken, dann halten sie länger.')]),
    V('Pflaume / Zwetschge', 'Obstbaum', [4], ['pflaume', 'zwetschge', 'zwetsche', 'mirabelle', 'reneklode'], ['prunusdomestica'], [
      c('schnitt', 'Schnitt nach der Ernte', [8, 9], 'Steile, nach innen wachsende und abgetragene Triebe an einem trockenen Tag entfernen.'),
      c('sonst', 'Früchte ausdünnen', [6], 'Bei sehr vielen Früchten einen Teil von Hand entfernen, sonst brechen Äste.'), baumscheibe(),
      c('ernte', 'Früchte ernten', [8, 9], 'Reif, wenn sie auf leichten Druck nachgeben und sich gut vom Stiel lösen. Mehrmals durchpflücken.')]),
    V('Pfirsich / Nektarine', 'Obstbaum', [3, 4], ['pfirsich', 'nektarine', 'weinbergpfirsich'], ['prunuspersica'], [
      c('schnitt', 'Schnitt zur Blüte', [3, 4], 'Trägt am Holz vom Vorjahr und braucht jedes Jahr einen kräftigen Schnitt. Kurz vor oder während der Blüte abgetragene Triebe entfernen und junge Triebe kürzen. Die Krone luftig halten.'),
      c('sonst', 'Auf Kräuselkrankheit achten', [5, 6], 'Blasige, rötliche Blätter sind ein Pilzbefall: früh abpflücken und im Hausmüll entsorgen. Ein Platz unter dem Dachvorstand beugt vor.'),
      c('sonst', 'Früchte ausdünnen', [6], 'Etwa alle 10 cm eine Frucht hängen lassen.'), baumscheibe(),
      c('ernte', 'Pfirsiche ernten', [7, 8, 9], 'Reif, wenn sie duften und leicht nachgeben.')]),
    V('Walnuss', 'Obstbaum', [4, 5], ['walnuss', 'walnussbaum', 'nussbaum'], ['juglans'], [
      c('schnitt', 'Nur im Spätsommer schneiden', [8, 9], 'Von Mitte August bis Ende September tritt am wenigsten Saft aus. Nur tote, kranke oder störende Äste entfernen, im Frühjahr nie.'),
      c('ernte', 'Nüsse auflesen', [9, 10], 'Abgefallene Nüsse täglich aufsammeln, Schalenreste abbürsten und luftig in einer Schicht trocknen.')]),
    V('Weinrebe', 'Obst', [6], ['weinrebe', 'weinstock', 'tafeltraube', 'weintraube'], ['vitisvinifera'], [
      c('schnitt', 'Winterschnitt', [2, 3], 'An einem frostfreien Tag vor dem Austrieb: Triebe vom Vorjahr am festen Gerüst auf kurze Zapfen mit 2 Knospen schneiden. Ein später Schnitt tropft, das schadet kaum.'),
      c('schnitt', 'Sommerschnitt', [6, 7, 8], 'Überzählige Triebe entfernen, lange Triebe kürzen und Seitentriebe in den Blattachseln ausbrechen. Im August einzelne Blätter vor den Trauben wegnehmen.'),
      kompost(), c('ernte', 'Trauben ernten', [8, 9, 10], 'Nach Geschmack ernten, Trauben reifen nach dem Pflücken nicht nach.')]),

    // ---------- Beeren ----------
    V('Sommer-Himbeere', 'Beerenobst', [5, 6], ['himbeere', 'sommerhimbeere'], ['rubusidaeus'], [
      c('schnitt', 'Abgeerntete Ruten entfernen', [7, 8], 'Trägt an den Ruten vom Vorjahr. Nach der Ernte nur die abgeernteten, braunen Ruten bodennah abschneiden. Von den neuen grünen 8–10 pro Meter stehen lassen und anbinden.'),
      c('duengen', 'Kompost und Mulch', [3, 4], 'Kompost flach verteilen, nicht hacken, dann mulchen.'), c('ernte', 'Himbeeren ernten', [6, 7], 'Alle 2–3 Tage pflücken. Reife Beeren lösen sich leicht.')]),
    V('Herbst-Himbeere', 'Beerenobst', [6, 7, 8], ['himbeere', 'herbsthimbeere'], ['rubusidaeus'], [
      fruehjahr('Trägt an den Ruten desselben Jahres: alle Ruten bodennah abschneiden. Neue Triebe im Mai auf etwa 15 pro Meter ausdünnen.'),
      c('duengen', 'Kompost und Mulch', [3, 4], 'Kompost flach verteilen, nicht hacken, dann mulchen.'), c('ernte', 'Himbeeren ernten', [8, 9, 10], 'Alle 2–3 Tage pflücken, bis zum ersten Frost.')]),
    V('Brombeere', 'Beerenobst', [6, 7], ['brombeere'], ['rubusfruticosus'], [
      fruehjahr('Abgeerntete Ruten bodennah herausschneiden, 4–6 kräftige junge Ruten am Draht anbinden.'),
      c('schnitt', 'Seitentriebe einkürzen', [7, 8], 'Seitentriebe der neuen Ruten auf 2–3 Blätter kürzen.'), kompost(),
      c('ernte', 'Brombeeren ernten', [8, 9], 'Erst pflücken, wenn sie mattschwarz sind und sich leicht lösen.')]),
    V('Rote / Weiße Johannisbeere', 'Beerenobst', [4, 5], ['johannisbeere', 'rotejohannisbeere', 'weißejohannisbeere'], ['ribesrubrum'], [
      c('schnitt', 'Auslichten nach der Ernte', [7, 8], 'Jedes Jahr die 2–3 ältesten, dunklen Haupttriebe bodennah entfernen und gleich viele kräftige junge nachziehen. 8–12 Haupttriebe sind ideal.'),
      kompost(), c('ernte', 'Johannisbeeren ernten', [6, 7], 'Ganze Trauben pflücken.')]),
    V('Schwarze Johannisbeere', 'Beerenobst', [4, 5], ['johannisbeere', 'schwarzejohannisbeere'], ['ribesnigrum'], [
      c('schnitt', 'Kräftiger Schnitt nach der Ernte', [7, 8], 'Trägt am besten an einjährigen Trieben. Alles, was älter als 3 Jahre ist, bodennah entfernen und abgetragene Triebe auf junge Seitentriebe kürzen.'),
      kompost(), c('ernte', 'Johannisbeeren ernten', [7], 'Reif, wenn sie tiefschwarz sind.')]),
    V('Stachelbeere', 'Beerenobst', [4], ['stachelbeere', 'jostabeere'], ['ribesuvacrispa'], [
      fruehjahr('Triebe ab etwa 4 Jahren bodennah entfernen und innen auslichten. Eine luftige Pflanze bekommt seltener Mehltau. Weiße Triebspitzen abschneiden und im Hausmüll entsorgen.'),
      kompost(), c('ernte', 'Stachelbeeren ernten', [6, 7], 'Zum Kochen halbreif, zum Naschen weich und voll ausgefärbt pflücken.')]),
    V('Heidelbeere (Kulturheidelbeere)', 'Beerenobst', [4, 5], ['heidelbeere', 'kulturheidelbeere', 'blaubeere'], ['vacciniumcorymbosum'], [
      fruehjahr('Ab dem 4.–5. Jahr an einem frostfreien Tag die ältesten, stark verzweigten Triebe bodennah entfernen. Vorher nicht schneiden.'),
      c('duengen', 'Sauer düngen', [4, 6], 'Sauren Beeren- oder Rhododendrondünger sparsam geben. Kein Kompost, kein Mist, kein Kalk: Heidelbeeren brauchen sauren Boden (pH 4–5,5).'),
      c('sonst', 'Gießen', [5, 6, 7, 8], 'Gleichmäßig feucht halten, möglichst mit Regenwasser.'), c('ernte', 'Heidelbeeren ernten', [7, 8, 9], 'Erst einige Tage nach dem Blauwerden sind sie richtig süß.')]),
    V('Erdbeere', 'Beerenobst', [4, 5], ['erdbeere'], ['fragaria'], [
      c('sonst', 'Stroh unterlegen', [5], 'Nach der Blüte Stroh unter die Früchte legen, so bleiben sie sauber und faulen weniger.'),
      c('ernte', 'Erdbeeren ernten', [6, 7], 'Morgens mit Kelch pflücken, alle 2–3 Tage.'),
      c('schnitt', 'Nach der Ernte putzen', [7, 8], 'Einmal tragende Sorten: altes Stroh, kranke und äußere Blätter sowie Ausläufer entfernen. Das Herz in der Mitte nicht verletzen.'),
      c('duengen', 'Nach der Ernte düngen', [8], 'Organischen Beerendünger geben, jetzt entstehen die Blüten fürs nächste Jahr.')]),
    V('Holunder', 'Beerenobst', [5, 6], ['holunder'], ['sambucusnigra'], [
      fruehjahr('Trägt an den Trieben vom Vorjahr. Abgetragene Triebe entfernen und 10–12 kräftige junge stehen lassen.'), kompost(),
      c('ernte', 'Beeren ernten', [8, 9], 'Ganze Dolden schneiden, wenn alle Beeren schwarz sind. Nur gekocht verwenden.')])
  ];
  // Klingen ähnlich, sind aber etwas anderes: dafür nichts vorschlagen
  const NEIN = ['blumenhartriegel', 'stockrose', 'christrose', 'lenzrose', 'schneerose', 'seerose', 'zierquitte', 'apfelbeere', 'apfeldorn', 'apfelminze', 'granatapfel', 'zierapfel', 'zierbirne', 'zierkirsche',
    'kornelkirsche', 'heckenkirsche', 'blasenspiere', 'zierjohannisbeere', 'kletterhortensie', 'zwergmispel', 'sommeraster', 'rosenkohl', 'rosenwaldmeister', 'haselnussbaum'];
  const glatt = s => String(s || '').toLowerCase().replace(/[^a-zäöüß]/g, '');

  // Passende Vorlagen zu einer Pflanze (leer, eine oder mehrere zur Auswahl)
  window.pflegeVorschlag = function (p) {
    const n = glatt(p.name), b = glatt(String(p.botanisch || '').replace(/\s[×x]\s/g, ' '));
    let best = 0, out = [];
    const nimm = (len, v) => { if (len > best) { best = len; out = v ? [v] : []; } else if (len === best && len && v && !out.includes(v)) out.push(v); };
    // Der botanische Name ist eindeutiger als der deutsche, deshalb zuerst
    if (b) window.PFLEGE.forEach(v => v.bot.forEach(w => { if (b.startsWith(w)) nimm(w.length, v); }));
    if (out.length === 1) return out;
    const ausBot = out; best = 0; out = [];
    NEIN.forEach(w => { if (n.includes(w)) nimm(w.length, null); });
    const nein = best;
    window.PFLEGE.forEach(v => {
      v.de.forEach(w => { if (n.includes(w)) nimm(w.length, v); });
      if (!b) v.bot.forEach(w => { if (w.length > 4 && n.startsWith(w)) nimm(w.length, v); });
    });
    if (best && best === nein) out = [];
    if (!ausBot.length) return out;
    const beide = out.filter(v => ausBot.includes(v));
    return beide.length ? beide : ausBot;
  };
})();
