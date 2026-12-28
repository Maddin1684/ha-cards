# Designkonzept (Stand 07.12.2026)

Grundsatz: Alles sieht einheitlich aus – gleiche Bausteine auf allen Karten, Apple-Designsprache, Glas/Blur-Optik. Kein Flackern, keine unnötigen Animationen, kein Dauerblinken.

## Farben

| Farbe | Wert | Verwendung |
|---|---|---|
| Grün | `#30d158` | erledigt / bereit / läuft, optionale Aktion |
| Gelb | `#ffd60a` | Achtung / Empfehlung, Tiere (Kamera), Bearbeiten |
| Rot | `#ff453a` | dringend / Frist / Problem / Sicherheit, Personen (Kamera), Löschen/Schließen |
| Orange | `#f56300` („mein Orange“, statt Apple-Orange) | **nur Wetter**: DWD-Stufe 2, Wind, UV, Blitz, Goldene Stunde |
| Blau | `#0a84ff` | kalt / Wasser / Frost – **nicht** für „geplant“ |
| Lila | `#bf5af2` | Extremstufen (z. B. Böen ab 140, extremer Frost) |
| Weiß/Grau | – | Info |

- Kein Hellblau/Cyan, kein Schwarz als Signalfarbe.
- **Ausnahmen Cyan:** `rgb(64,200,224)` nur für den Enyaq und seine Batterie. Das Ladekabel am Enyaq-Bild (Fahrzeug-Ansicht) leuchtet beim Laden in Cyan; die Zeile „Ladekabel“ in der enyaq-card ist eine normale Statuszeile: nicht eingesteckt grün, eingesteckt rot mit Hinweis (kompakt als eigene Zeile). KI-Farbe = Verlauf des ELMO-Schriftzugs (Blau → Grün → Cyan), z. B. Wort „KI“ in Titeln, Dynamic-Island-Pille „Wetter-Check“ (Himmel-Runde, Symbol nach Lage vor dem Check: `mdi:weather-sunny`/`-partly-cloudy`/`-cloudy`/`-fog`, Sonne unter 1° `-sunset-up`/`-sunset-down`; bleibt ausgefahren, bis die Kameras zurück sind) (fließt einmal beim Einblenden durch).
- Wind/Böen wie Wetterstation: Böen ab 65 orange, 105 rot, 140 lila · Mittelwind ab 62 orange, 89 rot, 118 lila.
- ELMO-Radar-Legende bleibt einzeilig: bei Böen-Chip blendet das Windfeld alle 4 s weich (1,2 s, nur Deckkraft) zwischen Wind (0/39/62/89/118) und Böen (0/50/65/105/140) um. Böen-Puls der Windpartikel wird nach Böen-Stufen gefärbt (gelb erst ab 50 km/h, darunter weiß).
- Fortschrittsbalken: links Rot → rechts Grün (= fertig).
- Status-Chips (z. B. Wetter-Kamera): läuft/aktiv grün, wartet/ruht grau (Info), Ergebnis in der Farbe der Sache (Schnee lila, Regen blau).
- Status-Pille direkt hinter einem Kartentitel (Wetter-Kamera): „● an“ grün getönt mit pulsierendem Punkt (schneller, solange gerade etwas läuft), „● aus“ grau, „● Fehler“ rot getönt. Nur drei Zustände – warum etwas aus ist, steht in den Chips darunter. Kopf-Chips einer Karte stehen in eigener Zeile linksbündig unter dem Titel (eingerückt auf Titelanfang), nicht rechts daneben. Wetter-Kamera: Kopf in zwei Spalten „Himmel“ | „Niederschlag“ mit eigenem Status rechts im Spaltenkopf; eine gerade nicht gebrauchte Spalte klappt zu einem flachen, ausgegrauten Kasten ein (Pille mit `mdi:sleep`, darunter Grund und letzter Stand; Antippen zeigt alles), Aktives hat Rahmen und Pille in der Statusfarbe (seit 22.12.2026). Spaltenicons neutral (Textfarbe), Symbol nach Lage (Einstufung bzw. Niederschlagsart) – Farbe tragen nur Status und Kästen. Timeline als Wetterband (seit 22.12.2026): 10-px-Linie in der Wetterfarbe, großes Symbol (26 px) und das festgelegte Wetter als Titel (15 px halbfett), darunter „x % Wolken · x % sicher“; wer entschieden hat, nur als 24-px-Kreis rechts, Symbol-Legende unter der Liste. Unter jedem Himmel-Eintrag Wolkenskala wie Wind/Raumtemperatur (6-px-Balken, weißes Dreieck darunter, farbig (sanfter Verlauf) nur der geltende Bereich – Gelb nur bei Sonnig –, Rest grau, bei Nebel/unklar alles grau, Umschaltpunkte 31 und 85 – bei Änderung der Kamera-Klasse mitziehen: `_wolkenSkala`), nicht bei den Einzelrunden einer Gruppe. Dämmerungsrunden (Sonne unter 1°, kein Wetter festgelegt): Titel „Dämmerung“, darunter „kein Morgenrot/Abendrot“ bzw. „Himmel rosa/rot/golden“, Symbol `mdi:weather-sunset`. Abends grauer Eintrag „Kameras im Ruhemodus“ (`mdi:sleep`, Zeit = `binary_sensor.kamera_nacht` an). Gemischte Einträge: Art-Label nur bei „Niederschlag“ (lila), dazu ein Filter Alle | Himmel | Niederschlag mit Anzahl; im gefilterten Zustand entfällt das Label. Timeline-Zeilen brechen um, kein Abschneiden mit „…“. Status-Kästen (letzte/nächste Runde, letzter/nächster Check) sind nach Zustand getönt: grün = läuft/Treffer, cyan = KI-Eingriff, lila = Schnee, blau = Regen/pausiert wegen Regen, orange = wartet auf Person, rot = Ausfall, grau = aus/alt/unklar.
- Aufteilungs-Linien (z. B. Herkunft Hausverbrauch): nicht knallig, jeder Abschnitt sanft von zart nach satt, kleine Lücken.

- Admin-„warum?“-Seiten: Kopf-Pillen in der Farbe der Sache, darunter ein Hinweis mit der Begründung in einem Satz, dann Bedingungs-Zeilen (erfüllt = grüner Haken `mdi:check-circle`, nicht erfüllt = grauer Kreis, unbekannt = gelbes Fragezeichen) in Gruppen mit Urteil-Pille rechts im Abschnittskopf („trifft zu“ in der Farbe der Sache / „trifft nicht zu“ grau, Gruppe dann ausgegraut) und Zwischenzeilen „Muss alles stimmen“ / „Dazu eins davon“, Details im Aufklapper „So funktioniert …“. Niederschlagsarten: Schnee lila, Regen blau, Schneeregen Blau→Lila-Verlauf, Eisregen rot, trocken grau; warme Höhenschicht Wetter-Orange, 0-°C-Linie blau.

## Hintergrund (seit 26.12.2026)

- Gesetzt im Dashboard auf oberster Ebene (`background.image`), nicht im Theme `ios26`; gilt so für alle Ansichten.
- Übersicht: „Wellen“ (Elm mit Windrädern zwischen Lichtwellen) `/local/bg/elm-wellen.webp`, Deckkraft 100. Vorher `/local/bg/bgneu2.webp` (Theme).
- iPad: eigene Hochformat-Fassung 3:4 `/local/bg/elm-wellen-ipad.webp`, Deckkraft 75 (Test seit 26.12.2026). Vorher `/local/bg-ipad3.png`.
- Quellen in `images/bg/`; nicht genutzte Alternativen: `elm-nebel.webp`, `elm-ort.webp`.
- Neues Bild per Downloader (Unterordner `bg`) holen und `?v=` hochzählen.

## Zeilen und Schrift

- Zeile wie Wetterstation: graue Box `rgba(118,118,128,.12)`, Radius `var(--kasten-rundung,18px)`, Höhe 44 px, Icon frei (ohne Kreis) in 40-px-Spalte.
- Wert/Status in der ersten Zeile neben dem Namen (nicht mittig), Untertext darunter über volle Breite.
- Zusatzangaben grau mit Trennpunkt „·“ (z. B. „6,5 kWh heute · 57 %“); Klammern nur direkt neben einem großen Wert.
- Schriftgrößen: Werte/Titel 14 px · Zweittext 12 px grau · Labels 11 px. Kartentitel aus dem Theme (`--ha-card-header-font-size`).
- Schriften: System-Stack (`-apple-system, BlinkMacSystemFont`), Überschriften Space Grotesk Variable. Theming über UIX (`ios26.yaml`), nicht card_mod.
- Icons: die schon genutzten verwenden; keine Pulsier-Effekte bei Geräten. Eigenes Icon-Set `mein:` (`cards/mein-icons.js`, Quellen von Iconify) bzw. `svg:NAME` aus `/local/icons`; kein hass-fontawesome.

## Bewegung (seit 28.12.2026, `cards/bewegung.js`, beide Dashboards)

- Druckgefühl: Alles Antippbare gibt beim Drücken leicht nach (`scale`, je größer desto weniger) und federt zurück; dazu ein kurzer Haptik-Tick, wenn die Karte nicht selbst einen auslöst. Regler, Wisch-Knöpfe und große Flächen ausgenommen. Neue Karten brauchen dafür nichts – `cursor:pointer` bzw. `button` genügt. Breite Zeilen (über 160 px) werden nur kurz blasser statt kleiner – Symbole und Text dürfen sich dabei nie verschieben.
- Werte rollen: Ablauf und Kennwerte wie iOS 26 (SwiftUI `numericText`, Konstanten in `NT`/`BLENDE`/`WEG` in `bewegung.js` – nicht nach Gefühl ändern): vom ersten bis zum letzten geänderten Zeichen wird getauscht, steigend nach oben, fallend nach unten, leicht versetzt, 0,8 s je Zeichen (nach gut 0,3 s lesbar); der Rest gleitet an seinen Platz; nur reine Werte (Zahl + Einheit), keine Uhrzeiten/Dauern. In Karten: `const r = window.__rolle && window.__rolle(el); … Inhalt setzen … r && r();`.
- Symbolwechsel (Türen/Fenster, Schloss): altes Symbol zieht sich zusammen, neues federt auf, Zeile färbt sich in 0,45 s. `window.__wechsel(el, art)`.
- Aufklapper gleiten in 0,46 s auf (zu 0,34 s), die Zeilen blenden kurz nacheinander ein (ohne Verschieben); Plus/Minus bleiben. Greift automatisch bei `grid-template-rows`-Aufklappern und den Klassen in `KLAPP`/`NEU` (`bewegung.js`) – neue Karten mit `.fb` brauchen nichts.
- Bewegt wird nur beim Tippen oder bei Wertänderung, nur sichtbare Elemente, nie dauernd; „Bewegung reduzieren“ schaltet alles ab.
- Alarm-Schalter (`alarm-kompakt-card`, `kapsel: true`): gewählter Modus als gleitende Pille, zart getönt (24 %) mit Schrift und Symbol in Rot/Grün (Rundung wie die Kästen), auch ziehbar. Beim Antippen gleitet sie sofort mit, grau bis zur Bestätigung, Farbe erst mit dem echten Zustand; Rückfrage als zwei gleich breite Knöpfe. `demo: true` schaltet nichts.
- Kopfzeile: kein Balken, sondern Glas-Kapseln (46 px, `rgba(70,60,110,.5)`, Weichzeichner 18 px), beim Scrollen dunkler Verlauf am oberen Rand. **iPhone eine Kapsel:** Seiten als Symbole (Auswahl = echter Kreis, auch ziehbar) | Personen ohne Überschneidung, Ring und Status-Symbol wie gehabt. Beim Runterscrollen gehört die ganze Kapsel den Live-Werten: zwei Werte zum aktuellen Bereich plus Ring für das Wichtigste, was läuft (Sauna, Enyaq, Waschmaschine, Trockner, Sauger; läuft nichts, dritter Wert); Hochscrollen oder Antippen holt die Seiten zurück. **iPad/Desktop:** Seiten links und Personen mittig bleiben stehen, Live-Werte als eigene Kapsel rechts. Kein Bereichsname oben (zeigen Daumen-Kapsel bzw. Schnellwahl-Pille). Langer Druck/Rechtsklick auf die Kapsel = Menü (Benachrichtigungen, Seitenleiste, Suche, Assist, Bearbeiten); oranger Punkt links oben an der Kapsel = Benachrichtigungen.
- Szenen-Pillen (`szenen-pille.js`): keine Rückfrage. Tippen startet sofort, die Szenenfarbe füllt die Pille 5 s lang, solange steht „Rückgängig“ darin (stellt Lampen, Wohnwand, Kerzen und die vorherige Szene zurück); danach Haken, laufende Szene getönt 24 % wie beim Alarm. „Gute Nacht“ startet erst nach den 5 s (`start: script.gute_nacht_verzoegert`), weil sich Alarm und Geräte nicht sauber zurückstellen lassen.
- Rundung der Innenkästen (Zeilen, Kacheln, Alarm-Pille) seit 28.12.2026: **18 px**, zentral in `bewegung.js` als `--kasten-rundung`; Karten nutzen `var(--kasten-rundung,18px)`, keine festen Werte. Kästen in Kästen (Hinweise unter einer Zeile) bleiben 10. Schriften bleiben.

## Aktionspillen (oben rechts)

- Nur für Aktionen (erforderlich oder möglich), dynamisch eingeblendet – nie Status.
- Graue Pille mit farbigem Icon; Texte mit „zuschalten / abschalten / anschalten / aktivieren“ (z. B. „Leise aktivieren“, „Sonnenschutz · Alle schließen“).
- Größen: Pille 30 px hoch, 13 px Schrift, Rundung 15.

## Schaltflächen in Aufklappern / Formularen (iOS-Stil)

- Pillen 30 px, Rundung 15, Text ohne Icon: Bearbeiten/eintragen **gelb getönt** (`rgba(255,214,10,.2)`, Schrift `#ffd60a`), Speichern **grün gefüllt** (`#30d158`, schwarze Schrift, halbfett), Löschen **rot getönt** (`rgba(255,69,58,.2)`, Schrift `#ff453a`), Abbrechen grau (`rgba(118,118,128,.3)`). Kein Blau.
- Aufklapper kompakt halten: Übersicht als Balken/Raster, Antippen erklärt einen Punkt in einem Satz statt langer Listen; Erklärungen und Änderungen als eingeklappte Zeilen darunter (Vorbild: Zirkulations-Lernplan).
- Umschalter (iOS-Segment, seit 28.12.2026 überall gleich): Spur `rgba(118,118,128,.2)`, Rundung `var(--kasten-rundung,18px)`, gewählter Teil in Glas `var(--auswahl-pille,rgba(255,255,255,.2))` mit weißer Schrift, gleitet zur neuen Stelle und ist ziehbar (`bewegung.js`). Aufbau: Container `.seg`/`.sg`/`.pm`/`.fl`/`.ic` mit `position:relative; isolation:isolate; touch-action:pan-y`, Kinder `button`/`span`, gewählt = Klasse `on` – kein Code in der Karte nötig. Farbig (getönt 24 %) nur Alarm (rot/grün) und Sauna-Ambiente je Auswahl – letzteres nur, wenn Bankbeleuchtung oder Lampe an ist, sonst Glas: Afrika orange, Wald grün, Curacao blau, Berge eisblau `#a5d8ff`, Oman magenta `#ff2d95` (Farben am Knopf als `--pb`/`--pt`); Ansichten, Geschoss, Zeiträume und Luftstufe bleiben Glas. Alle flach ohne Glanz und Schatten.
- Tags (NEU/MEHR/SPART …): getönt mit Alpha .22 in der Bedeutungsfarbe (Orange `#ff9f0a` = mehr, Grün = weniger/spart).
- Auswahl in Logo-Reihen (Radio-Favoriten): Logo füllt das Kästchen ganz (cover), gewählter Eintrag mit drei kleinen Spielt-Balken in Textfarbe darunter (bewegt nur bei Wiedergabe) – kein farbiger Ring.

## Hinweise

- Kleine Kästen, eingerückt unter der zugehörigen Zeile (wie Wetterstation / Hindernisse beim Sauger), Farbe nach Bedeutung (s. o.).
- Abfalltermine: kein Kasten – Hinweis rot in der Datumszeile („Mi 23.12. · heute Abend rausstellen“), nach „Rausgestellt“ (Pille oben rechts) grün „steht draußen“. Die Pille „heute“/„morgen“ bleibt immer rot, auch nach dem Rausstellen.
- Zeitangaben mit Tag, wenn nicht heute: „seit gestern 22:30“, „seit Montag 22:30“.
- Zeilen-Hinweise (z. B. Badfenster) zweizeilig: fetter Titel, darunter Zusatzangaben, Texte bündig unter dem Zeilennamen, Hinweis-Icon (18 px) mittig in der Symbolspalte unter dem Zeilen-Icon; Zahl und Einheit nie trennen (`&nbsp;`). Kopf-Pillen werden nur dann zum reinen Symbol, wenn der Kartentitel sonst abgeschnitten würde (gemessen, keine feste Breitengrenze).
- Türschloss (Haustür-Zeile): kleines Schloss (13 px) ohne Kreis unten rechts am Tür-Symbol, Hinweiszeile darunter ohne eigenes Symbol; Statustexte rechts bleiben in allen Zeilen bündig. Farben: abgeschlossen rot (wie Alarm scharf), aufgeschlossen zart grau (Normalzustand, soll nicht auffallen – bewusst nicht grün), nachts Tür offen gelb; Hinweis grau, bei Gelb gelb. Nur Probleme (klemmt, nicht erreichbar, hat nicht geklappt) als gelber Kreis (16 px) mit Warnzeichen. Die Zeile einer offenen Tür bleibt immer rot. Kein Weiß. Tippen auf „Geschlossen“, das Tür- oder das Schloss-Symbol zeigt darunter Pillen Abschließen (rot) / Aufschließen (grün) + Abbrechen (nach 6 s zu, nie die Tür öffnen); Aufschließen fragt zusätzlich „Wirklich aufschließen?“. Wartezeit vor dem automatischen Abschließen als Countdown („Schließt in 45 Sek. ab“); „Wird abgeschlossen …“ erst, wenn es wirklich so weit ist. Automatisch aufgeschlossen (Rauchmelder, Feuerwehreinsatz) = gelbes Schloss und gelber Hinweis mit Grund und Uhrzeit.
- Dauern: unter 1 Std. „x Min.“, darüber „x Std. y Min.“ (z. B. Alarm ausgelöst „seit 1 Std. 5 Min.“); „seit“-Uhrzeiten immer mit „Uhr“, auch in der Alarm-Karte (dort ohne Dauer dahinter).

## Akuthinweis-Banner (seit 17.12.2026, `akuthinweis-card`)

- Ersetzt die Footer-Kachel. Banner oben, wächst aus der Dynamic Island und leuchtet dabei kurz in der Meldungsfarbe nach außen auf (0,2 s nach Start, 0,6 s); auf iPad/Desktop nach 8 s Pille (Icon + Kurzwort), Tippen klappt auf.
- Aussehen wie bisher: Mattglas `rgba(48,46,66,.58)`, Blur 18 + Sättigung 1.5, Farbschein von links in der Meldungsfarbe, Icon ohne Kreis, Titel 14 px + graue Zeile 12 px; oben mit weichem Schatten.
- Pille (iPad/Desktop): linksbündig, genau so breit wie Inhalt, keine feste Breite. Mit Kamerabild: Bild 26 px ganz links (4 px Rand), Text 6 px dahinter, rechts 13 px. Mit Icon: 10 px links, Icon 17 px, 6 px Abstand, rechts 12 px.
- Lage richtet sich nach den Personenbildern (`personen-leiste-card`): Banner mittig unter der Kopfleiste; Pille auf iPad/Desktop (ab 700 px) rechts neben den Personen, auf dem iPhone gibt es keine Pille – das Banner bleibt groß unter der Kopfleiste stehen. Banner liegt in der obersten Ebene (Popover), nichts darüber.
- Immer nur eine Meldung, nach Rang. Antippen: Bestätigen per Fenster von unten (grüner Hauptknopf), danach automatisch Sprung zur Karte; Infos springen direkt zur Karte; Person/Tier öffnet den Live-Stream (Kamerabild rechts im Banner, in der Pille rund). Einsatz nur „Gesehen“, kein Sprung.
- Hochwischen = gesehen (kein ×). Seitlich wischen oder „Später“ im Fenster = verschieben: kommt beim nächsten Öffnen der App wieder. Gesehene Meldungen kommen beim gleichen Anlass nie wieder, bei neuem Anlass erst nach ihrer Ruhezeit.
- Rauchalarm (seit 27.12.2026): einzige Meldung als volle Fläche über das ganze Dashboard, dunkelrot mit pulsierendem Rot, Rauchmelder-Symbol, Räume als Pillen. „Verkleinern“ → rotes Banner über den Karten (nicht wegwischbar, Antippen springt zum roten Kasten unter „Sicherheit“). Neuer Melder = wieder volle Fläche; weg erst, wenn alle Melder aus sind. Auf allen Ansichten; Schnellwahl „Sicherheit“ zeigt dazu rot „Rauch · Raum“ vor allem anderen.
- Keine DWD-Warnungen im Banner (stehen im Ticker); UV aus dem eigenen Messwert.
- Farben: Stromausfall, Person, Tür rot · Tier gelb · Wetter `#f56300` · Wind/Böen nach Wetterstation-Stufen · Enyaq Cyan · Polarlicht lila.

## Freundliche Hinweise als Karte (seit 21.12.2026)

- Hinweise ohne Dringlichkeit (z. B. Nachtbericht-Banner) stehen als eigene ha-card mit Theme-Glas, keine eigenen dunklen/grauen Hintergründe; Effekte zurückhaltend (kein Glanz, nur leise Bewegung) – auffällig bleibt nur Wichtiges (Warnungen, Einsatz, Alarm).

## Schnellwahl-Raster: aktive Bereiche

- Ist in einem Bereich etwas Besonderes, bekommt die Kachel einen zarten Farbschein, einen feinen Rahmen mit sanft atmendem Glow (3 s), ein farbiges Symbol und eine kurze Statuszeile (z. B. „heizt · 64°“).
- Wenig Bewegung: Das Symbol bleibt ruhig (kein Zoom, kein Wackeln), nur der Glow atmet, und das nur bei offenem Raster.
- Rot = Handlungsbedarf (Einsatz, Tür offen, Glätte, Müll heute, hoher Netzbezug). Im Alltag bleiben die meisten Kacheln grau.
- Sauger (Schnellwahl + Überschrift, seit 27.12.2026): Rot „Fehler“ nur bei echtem Fehler (`sensor.p70_pro_ultra_error`), Wasser/Station gelb. `binary_sensor.p70_pro_ultra_problem` nie als Fehler werten – er meldet auch Hinweise der Station (z. B. Frischwasser niedrig).
- Farben passend zum Inhalt: Warnungen nach Stufe (gelb/orange/rot/lila, Einsatz rot), Müll in Tonnenfarbe (Rest grau, Bio braun, Papier blau, Gelber Sack gelb, Garten grün), Energie: Sonne gelb, Einspeisung grün, Enyaq cyan, hoher Bezug rot; Sauna orange, Wäsche blau, Unterhaltung lila, Polarlicht grün, Glätte eisblau.
- Unterhaltung: Grundsymbol `mdi:youtube-tv`; leuchtet die Kachel, zeigt sie das Symbol des laufenden Geräts (Priorität TV Wohnen, TV Schlafen, Soundbar, dann Sonos/Toniebox). Kamera-Erkennungen wie in der Kamera-Karte (Person rot, Tier gelb).
- iPad (`dashboard-ipad`): Schnellwahl als Pille in der HA-Kopfzeile links direkt hinter den Ansichts-Symbolen (`modus: pille`, `pille_pos: kopf`, dunkel-deckend mit Weichzeichner, ohne Kante, immer sichtbar, zeigt beim Scrollen den aktuellen Bereich); Tipp klappt das Raster direkt unter der Kopfzeile in 2 Reihen x 7 auf. Keine Kapsel am Rand. Nach dem Laden erst sichtbar, wenn ihre Lage steht (gemerkt pro Bildschirmgröße) – kein Springen.
- Nach dem Sprung (nur iPad; Übersicht hat `sprung_effekt: aus`): Unterstrich in „meinem Orange“ #f56300 direkt unter Symbol und Überschrift (zieht sich nach rechts auf und fährt nach links wieder ein) plus Überschrift kurz orange und Symbol springt kurz groß auf (orange); alles gleich lang, ca. 3 s (Option glow_farbe). Raster/Schiene ohne sichtbare Scrollleiste; Seiten-Scrollleiste aus (Option scrollleiste: aus, beide Dashboards).
- Aktueller Bereich im Raster: nur ein kleiner weißer Strich unten in der Kachel (nicht unterlegt), damit er nicht wie „leuchtet“ aussieht.
- Gesteuert per `aktiv:`-Template je Bereich in der `schnellwahl-card`; das Template kann die Farbe mitliefern (`rot|Text`).
- Sprung bei aktivem Bereich (seit 19.12.2026): direkt zur passenden Karte (Option `ziel` je Bereich bzw. Template-Ende `|@karten-tag`), Oberkante direkt unter der Kopfzeile, ohne Sprung-Effekt; nicht aktiv = zur Überschrift. Türen/Fenster-Klartext aus `sensor.turen_fenster_offen` (`packages/turen_fenster_offen.yaml`, Fenster = Name enthält „fenster“), auch in der Sicherheits-Überschrift.

## Kamera-Alarm-Chip (Dynamic Island)

- Zähl-Pillen unter dem Kamerabild (Aufnahmen heute je Kamera) bleiben neutral grau, ohne Tönung/Rahmen und ohne Pfeil (Tippen öffnet die Liste) – laufende Erkennungen zeigen schon Bildrahmen, Alarm-Chip und Akuthinweis (geprüft 21.12.2026: Kacheln und getönte Pillen verworfen).

- Erscheint direkt in seiner Farbe (Tier gelb mit dunkler Schrift, rot sobald Person dabei), keine dunkle Start-Pille.
- Blitz-Meldung: 3× aufblinken beim Erscheinen, danach nur Symbol ruhig pulsieren.
- Animationen nur über `transform`/`opacity` und **ohne `var()` in `@keyframes`** – Safari (iPad) spielt solche sonst nicht auf der Grafikkarte ab, und Nachbarkarten (z. B. Ticker) ruckeln. Werte je Element als feste Zahlen in eigene Keyframes schreiben.

- Animierte SVG-Symbole (z. B. Tendenz-Pfeile) nicht als `<img>` mit `will-change`/`translateZ` einbinden, sondern eingebettet (Beispiel `wsl-anim-svg` in `wetterstation-liste-card.js`) – sonst ruckelt die Animation.

## iPad-Startseite (hochkant, 3 Spalten)
- Oben über zwei Spalten: Aktuell, Ticker, ELMO groß (`gross: 1.35`); darunter eine Zeile „Wetter“ über beide Spalten. Rechte Spalte eigener Abschnitt.
- Links: Wetterstation, Raumklima, Raumluft, Heizung, Wäsche · Mitte: Wetter Elm, Radar, Wind, Unterhaltung, Sauna, Müll · Rechts: Sicherheit, Energie, Licht, Rollos & Sauger.
- Linke und mittlere Spalte als `vertical-stack` (12 von 24 Spalten); Überschriften darin mit `min-height: 56px`, Text unten – wie in normalen Abschnitten.
- Personen-Leiste (fixiert in der Kopfzeile) als letzter Abschnitt, sonst belegt sie eine leere Spalte.
- Alter Stand als versteckte Unteransicht `ipad-alt` (nur Martin).
- Sauna-Temperaturkurven (aktuell, Rückblick): weiche Linie wie die Außentemperatur, Farbverlauf nach Wert, fließend ineinander (Rot ~90 °C → Orange `#f56300` ~72 → Gelb ~52 → Grau ~32); Fläche darunter nur zart in derselben Farbe, nach unten ausblendend. Gänge als zarte rote Felder mit Höchstwert-Pille.
- Tendenz-Thermometer (eingebettetes SVG `thermoSvg` in wetter-karte- und tuer-kopf-card): Säule in Farbe und Höhe des Werts (Außen = Skala der Außentemperatur-Grafik, Solar-Puffer fließend: bis 40 blau, 50 gelb, 60 `#f56300`, ab 70 rot – gilt auch für die Puffer-Kurve (Linie und zarte Fläche nach Wert)), Pfeile = Tendenz (steigend rot nach oben, fallend blau nach unten, konstant weiß zur Seite). Stark steigend/fallend bleiben die großen Pfeile `pressure-high`/`pressure-low`. Einheitlicher Stil (Wetterkarte, Sauna, Solar-Puffer): Wert 17 px halbfett mit „ °C“, Thermometer auf Inhalt zugeschnitten (viewBox 190 105 250 300) in 19 × 23 px direkt hinter der Zahl (Oberkante 4 px über, Unterkante 1 px über der Textbox; sichtbarer Abstand Zahl–Thermometer wie Wetterkarte (~8 px; Solar-Puffer/Sauna margin-left 6,5/7,5 px); auf schmaler Karte (iPhone) Zahl 15 px wie Wetterkarte), großer Pfeil 38 px. Die Temperaturzahl selbst ist immer weiß (keine Status-Färbung); Farbe tragen nur Thermometer, Kurve und Hinweise. Sauna: diese Größe nur bei aufgeklapptem Diagramm und laufender Sauna, sonst normale Zeilengröße (Icon 15 × 18 px). Auch in wetterstation-liste-card (Temperaturtendenz; Luftdrucktendenz „Konstant“ = 4 weiße Winkel nach rechts wie `wi_pressure-high/-low`, animiert (laufen nacheinander nach rechts)) und sauna-card (nur beim Heizen neben der Temperatur, Sauna-Skala, Pfeile nach Rate: ab ±0,15 °C/min steigend/fallend, ab 1 °C/min großer roter Pfeil; ersetzt das Heiz-Symbol am Titel).
- Tendenz neben Temperaturzahlen (Wetterkarte, Sauna, Solar-Puffer in tuer-kopf-card; Option `tendenz: pfeile`, live in beiden Dashboards): statt Thermometer 3 kleine animierte Winkel (12 × 16 px, Strich 2,1, Abstand 5,5, gleiche Form in allen Richtungen; Animation wie die Winkel im Tendenz-Thermometer: 3 s, fast gleichzeitig weich rein/raus – Wetter/Sauna `animation: thermo`, Solar fest) – steigend rot `#ff453a` nach oben, fallend blau `#0a84ff` nach unten, konstant weiß nach rechts; stark steigend/fallend = großer Pfeil (38 px, Apple-Farben) auf gleicher Höhe. In der wetterstation-liste bleibt die Temperaturtendenz ein Thermometer; die Luftdrucktendenz nutzt dieselben Pfeile (größer im 40-px-Iconfeld).
- Überschrift „Wetter“ (beide Dashboards, 15.12.2026): keine Temperatur mehr (steht in der Karte), nur Ausnahmen aus eigenen Messwerten – Gewitter (Blitz ≤ 30 min, unter 10 km rot, bis 20 `#f56300`, bis 30 gelb; ersetzt Regen), Regen nur ab 7 mm/h (bis 15 blau, bis 25 `#f56300`, bis 40 rot, darüber lila; nicht bei Tau-Artefakt), Böen, Frost, Polarlicht nachts (Vorwarnung gelb, ab hoch grün), ISS gleich sichtbar (weiß), UV ab 6 `#f56300`, ab 8 rot, ab 11 lila. Keine DWD-Warnungen (kommen schon unter „Aktuell“), keine Hitze (steht unter der Temperatur).
- Wetter-Icons (wetter-karte-card, `icon_stil: optimiert`, live seit 15.12.2026 in beiden Dashboards): Martins Meteocons-Set in Apple-Farben, in der Karte erzeugt (Originale gesichert unter `icons/wetter/original/`). Sonne wie Original (golden zur goldenen Stunde, Sonne unter 10°), Mond in echter Phase mit Kratern, wiegt ±11° (bei „Klar“ 2 goldene Funkelsterne), Regen Original in `#0a84ff`, Starkregen graue Wolke + 4 Striche, Schnee 5 runde Flocken mit Tiefe, Schneeregen dazu passend, Hagel weiß, Gewitter graue Wolke + doppelt blinkender Blitz, Nebel als Dunstschleier, Wind als treibende Wolke mit Windlinien. Bewölkt bleibt eine weiße Wolke; Grau nur für Gewitter/Starkregen.
- Sonnenauf-/-untergang in den Stundenspalten der wetter-karte-card (seit 28.12.2026): eigene Symbole im gleichen Stil (`oHoriz`): halbe Sonne mit Strahlen über hellem Horizont, darunter ein leicht wippender Pfeil – Aufgang golden/Pfeil hoch, Untergang Abendrot/Pfeil runter.
- Vorhersage-Tage der wetter-karte-card (seit 17.12.2026): unter dem Wochentag klein das Datum (9,5 px, proportionale Ziffern, dicht am Wochentag, grau, „18.12.“), bei Heute orange.
- Windpfeile in der Vorhersage der wetter-karte-card (seit 15.12.2026): gleicher Pfeil wie in der wind-kompass-card (schmal, Kontur, zur Spitze auf 25 % ausgeblendet), Farbe nach Windstärke, Spitze zeigt, wohin der Wind weht.
- Wetter-Effekte im Kopf der wetter-karte-card (`effekte: neu`, live seit 15.12.2026 in beiden Dashboards): bisheriger CSS-Look, aber Wolken in zwei Ebenen (2 von 5 hinten: kleiner, blasser, höher, langsamer; vorne etwas größer/schneller), Gewitter-Blitz als eingeblendete Lichtebene je Wolke (gleiches Doppel-Flackern, kein animierter Helligkeitsfilter) + Kopf hellt dezent von oben mit auf, jeder 3. Tropfen/jede 3. Flocke weiter hinten, Tropfen ohne Einzel-Schein (iPad schmaler: `tropfen: fein`, 0,5 px statt 1 px), Fallzeit 0,46–0,54 s, Starkregen/Gewitter 0,32–0,40 s, hinten 1,35x länger, als feine blaue Striche 10–14 px (hinten 7–10 px; 14–21 px war zu lang), nie mit weißer Spitze – sieht sonst wie Schnee aus, Sterne (max. 44) funkeln wie auf ELMO (Helligkeit .25–.6 mit sanftem Atmen .88–1,08, 3–5,5 s; stärkeres Aufblitzen war zu schnell/stark), Flocken mit 4 Schaukel-Rhythmen. Ein Canvas-Himmel im Apple-Stil (Himmelsverlauf, Wolkenebenen) wurde verworfen – CSS-Effekte bleiben. Das große Icon liegt immer vor den Effekten: direkt hinter der Mondscheibe (bzw. Wolke+Mond) entstehen keine Sterne, drumherum schon (dunkle Mondseite ist durchsichtig).

- Eigene Fenster (Sheets): ausgeblendete Ebenen (opacity 0) immer mit `pointer-events:none` – sonst fangen sie auf breiten Bildschirmen (iPad) unsichtbar alle Tipps ab.
