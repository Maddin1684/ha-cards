// wetter-karte-card v2.83 (28.12.2026): Auswahl-Pille in Glas statt festem Grau (--auswahl-pille aus bewegung.js)
// wetter-karte-card v2.82 (28.12.2026): eigene animierte Symbole fuer Sonnenaufgang/-untergang (halbe Sonne am Horizont, Pfeil wippt) – bei icon_stil optimiert/weich/flach erschien dort das Unwetter-Dreieck
// wetter-karte-card v2.81 (28.12.2026): Umschalter wie beim Alarm – gewaehlter Teil gleitet (bewegung.js), auch ziehbar
// wetter-karte-card v2.80 (28.12.2026): Rundung der Kaesten 18 statt 10 (gemeinsame Variable --kasten-rundung aus bewegung.js)
// wetter-karte-card v2.79 (28.12.2026): aktuelle Temperatur rollt Ziffer fuer Ziffer (bewegung.js)
// wetter-karte-card v2.78 (23.12.2026): Regenstriche kuerzer (10-14 px, hinten 7-10 px) und duenner (1 px, tropfen: fein 0,5 px), dafuer etwas deckender; halbe Breite per Skalierung, weil 0,5 px auf 1 px aufgerundet wurde.
// wetter-karte-card v2.77 (23.12.2026): Regen (effekte: neu) als laengere, blauere Striche (14-21 px, hinten 10-15 px, ohne weisse Spitze) – die kurzen hellen Tropfen sahen aus wie Schnee.
// wetter-karte-card v2.76 (23.12.2026): Regen im Kopf faellt rund 30 % schneller (0,46-0,54 s statt 0,66-0,78 s, Starkregen/Gewitter 0,32-0,40 s statt 0,46-0,58 s).
// wetter-karte-card v2.75 (23.12.2026): Option tropfen: fein – Regentropfen im Kopf schmaler (1 / hinten 0,5 px statt 1,5 / 1 px), auf dem iPad aktiv.
// wetter-karte-card v2.74 (17.12.2026): Datum naeher an den Wochentag (margin-top -2 px statt 1 px, Zeilenhoehe 1,1).
// wetter-karte-card v2.73 (17.12.2026): Datum unter dem Wochentag enger – proportionale statt gleich breite Ziffern, leicht engerer Zeichenabstand.
// wetter-karte-card v2.72 (17.12.2026): Datum unter dem Wochentag kleiner (9,5 statt 11 px).
// wetter-karte-card v2.71 (17.12.2026): Datum klein unter dem Wochentag in der Vorhersage (Variante A, z. B. 18.12.), Heute in Orange.
// wetter-karte-card v2.70 (17.12.2026): Temperaturverlauf (letzte 24 h) duenner – heute 1,1 statt 1,5, gestern 1 statt 1,2.
// wetter-karte-card v2.69 (16.12.2026): weniger Sterne im Kopf (44 statt 60).
// wetter-karte-card v2.68 (16.12.2026): Sterne (effekte: neu) funkeln wie auf ELMO – Helligkeit .25–.6 mit sanftem Atmen (Groesse .88–1,08), 3–5,5 s, ohne Sonder-Funkeln der hellen Sterne; Animation nur ueber Deckkraft/Transform (GPU).
// wetter-karte-card v2.67 (16.12.2026): Sterne-Funkeln wieder ruhiger – Helligkeit .2–.8 weich ohne Aufblitzen, 1,6x langsamer, Schein etwas zarter.
// wetter-karte-card v2.66 (16.12.2026): Sterne (effekte: neu) funkeln deutlicher – Helligkeit .15 bis voll mit kurzem Aufblitzen, etwas kraeftigerer Schein.
// wetter-karte-card v2.65 (16.12.2026): Mondphase aus sensor.mondphase_elm (eine Quelle fuer alle Karten).
// wetter-karte-card v2.64 (16.12.2026): keine Sterne mehr direkt an der Temperatur - kleiner sternfreier Abstand (10 px) um GARTEN, Zahl und Tendenz.
// wetter-karte-card v2.63 (16.12.2026): Nachtwolken wieder im helleren Blaugrau von v1.67 (auf der Wetterkarte besser erkennbar), mehr Wolken (v2.62) bleiben.
// wetter-karte-card v2.62 (16.12.2026): nachts mehr Wolken im aktuellen Wetter (teils bewoelkt 6 statt 4, bewoelkt 8 statt 6).
// wetter-karte-card v2.61 (16.12.2026): Nachtwolken im aktuellen Wetter in derselben Farbe wie ELMO (kuehles Blau-Violett statt Blaugrau).
// wetter-karte-card v2.60 (16.12.2026): Heute-Symbol aus dem Tagesverlauf von Weather Fusion (bisherige Tagesstunden + restliche Tagesstunden) statt Fusion-Tageswert – der zaehlte abends nur noch die Nachtstunden (klar -> Sonne).
// wetter-karte-card v2.59 (16.12.2026): Tendenz-Pfeile wieder exakt Thermometer-Kurven (Ein-/Ausblenden), nur Takt 2,4 s statt 3 s.
// wetter-karte-card v2.58 (16.12.2026): Tendenz-Pfeile kuerzere Pause zwischen Aus- und Einblenden (2,6 s, schneller sichtbar, laenger sichtbar).
// wetter-karte-card v2.57 (16.12.2026): animation thermo – Winkel duenner (2,1) und mehr Abstand (5,5).
// wetter-karte-card v2.56 (16.12.2026): Option animation: thermo – kleine Tendenz-Winkel mit der Thermometer-Animation.
// wetter-karte-card v2.55 (16.12.2026): Option animation: aufbau – Tendenz-Winkel bauen sich 1 → 3 weich auf und verblassen gemeinsam.
// wetter-karte-card v2.54 (16.12.2026): Tendenz-Pfeile Strich 2,5 statt 2 (besser erkennbar).
// wetter-karte-card v2.53 (16.12.2026): Tendenz-Pfeile wieder 12x16 und alte Hoehe (wie v2.51).
// wetter-karte-card v2.52 (16.12.2026): Tendenz-Pfeile 14x18 und 2 px tiefer (Mitte der Ziffern).
// wetter-karte-card v2.51 (16.12.2026): tendenz pfeile – grosse Pfeile in Apple-Farben, steigend startet hoeher.
// wetter-karte-card v2.50 (16.12.2026): Konstant-Winkel gleiche Form wie steigend/fallend (10 x 5, nur gedreht).
// wetter-karte-card v2.49 (16.12.2026): Option animation: fluss – Tendenz-Pfeile (klein, im Thermometer, gross) als weiches Laufband.
// wetter-karte-card v2.48 (16.12.2026): kleine Pfeile enger (Abstand wie konstant), grosse Stark-Pfeile auf Hoehe der kleinen.
// wetter-karte-card v2.47 (16.12.2026): tendenz pfeile – stark steigend/fallend wieder mit den bisherigen grossen Pfeilen; neue Option tendenz: thermo_pfeile (Thermometer + 3 kleine Pfeile).
// wetter-karte-card v2.46 (16.12.2026): Testmodus – Knoepfe 'Test Tendenz' (stark steigend … stark fallend) zum Simulieren der Tendenz-Anzeige.
// wetter-karte-card v2.45 (16.12.2026): Option tendenz: pfeile – Tendenz als 3 kleine animierte Winkel (rot/weiss/blau) statt Thermometer.
// wetter-karte-card v2.44 (15.12.2026): Windpfeile der Vorhersage minimal kleiner (12 statt 14 px).
// wetter-karte-card v2.43 (15.12.2026): Windpfeile der Vorhersage wie der Pfeil der Windrose (schmal, Kontur, zur Spitze ausgeblendet, Farbe nach Windstaerke).
// wetter-karte-card v2.42 (15.12.2026): Sterne nur noch direkt hinter der Mondscheibe ausgespart (v2.40 sparte das ganze Icon-Feld aus -> links und neben dem Mond fehlten Sterne).
// wetter-karte-card v2.41 (15.12.2026): optimiert – Zustandstext (z. B. 'Klar') naeher am grossen Icon (14 px, schmal 11 px).
// wetter-karte-card v2.40 (15.12.2026): grosses Icon immer vor den Effekten – keine Sterne/Sternschnuppen hinter dem grossen Icon (z. B. klare Nacht: Sterne lagen auf dem Mond).
// wetter-karte-card v2.39 (15.12.2026): Option effekte: neu – Wolken in zwei Ebenen (hinten kleiner/blasser/langsamer), Blitz als Lichtebene statt Helligkeitsfilter + Kopf hellt kurz mit auf, Regen/Schnee mit Tiefe (jedes 3. weiter hinten), Tropfen ohne Einzel-Schein, Sterne funkeln nur ueber Helligkeit, Flocken mit 4 Schaukel-Rhythmen.
// wetter-karte-card v2.38 (15.12.2026): zurueck auf Stand v2.36 (Apple-Himmel v2.37 verworfen).
// wetter-karte-card v2.36 (15.12.2026): optimiert – grosses Icon oben weiter rechts (eigene Icons brauchen weniger Ausgleich links).
// wetter-karte-card v2.35 (15.12.2026): optimiert – Nebel als Dunstschleier (weiche Bahnen ueber der Wolke), Wind als treibende Wolke mit Windlinien.
// wetter-karte-card v2.34 (15.12.2026): optimiert – Sonne nur noch golden zur goldenen Stunde (kein Rot), Mond wiegt deutlicher (±11 Grad, 8 s).
// wetter-karte-card v2.33 (15.12.2026): icon_stil: optimiert – bisherige Icons in Apple-Farben, Mond in echter Phase (wiegt, Goldsterne), Schnee mit Tiefe, Gewitter grau mit doppelt blinkendem Blitz; Sonne oben in der Karte golden (Sonne unter 10 Grad) bzw. rot-orange bei Morgen-/Abendrot (unter 4 Grad).
// wetter-karte-card v2.32 (15.12.2026): Option icon_stil: flach – eigene Icons ohne Verlaeufe/Schatten/Schein (klare Apple-Farben), sonst wie weich.
// wetter-karte-card v2.31 (15.12.2026): Option icon_stil: weich – eigene Wetter-Icons (Stil Weich, alle animiert, klein langsamer): Sonne atmend (Option sonne_dreht: true = Strahlen drehen zusaetzlich), goldener Mond in aktueller Phase (sensor.astroweather_moon_phase / sensor.moon_phase), Pulverschnee, Gewitter mit dauerhaftem Blitz der abwechselnd hell aufblitzt.
// wetter-karte-card v2.30 (15.12.2026): Kopf symmetrisch - Wolke links und Tendenz-Pfeile rechts buendig mit dem Inhalt darunter (gleicher Randabstand).
// wetter-karte-card v2.29 (15.12.2026): Tendenz-Thermometer naeher an die Zahl, Temperatur-Block weiter nach rechts.
// wetter-karte-card v2.28 (15.12.2026): Tendenz-Thermometer wieder in alter Groesse (v2.27 war viel zu gross), bleibt dicht an der Zahl.
// wetter-karte-card v2.27 (15.12.2026): Tendenz-Thermometer auf Inhalt zugeschnitten - naeher an der Temperatur, Block rechtsbuendig.
// wetter-karte-card v2.26 (15.12.2026): Tendenz-Thermometer naeher an die Temperatur (Abstand optimiert).
// wetter-karte-card v2.25 (15.12.2026): Tendenz-Thermometer eingebettet - Saeule in Farbe/Hoehe der Aussentemperatur (Skala wie Grafik), Pfeile rot steigend / blau fallend / weiss konstant; stark steigend/fallend weiter pressure-high/-low.
// wetter-karte-card v2.24 (12.12.2026): zurueck auf Stand v2.22 (Wolken-Aenderung v2.23 verworfen, Martin meinte die ELMO-Karte).
// wetter-karte-card v2.22 (12.12.2026): Ruhe-Pause - Effekte halten ausserhalb des Bildschirms und bei Safari im Hintergrund an; Minuten-Neuzeichnen wird dann beim Zurueckkommen nachgeholt.
// wetter-karte-card v2.21 (11.12.2026): Wolken hoeher (Variante B, 1,5 : 1) mit zweiter Ballenreihe wie ELMO.
// wetter-karte-card v2.20 (11.12.2026): realistischere Haufenwolken wie ELMO (wolkeBg) - flache Unterkante, Licht von links oben, keine runden Kanten.
// wetter-karte-card v2.19 (09.12.2026): Fix - Effekte (Regen, Wolken) fehlten komplett (Kommentar in v2.17 hatte 'let cur' auskommentiert).
// wetter-karte-card v2.18 (09.12.2026): Regen wieder sichtbar - v2.17 war zu schwach (1 px, sehr transparent); jetzt Mittelweg: 26/36 Tropfen, 1,5 px, 8-12 px lang, etwas transparenter als v2.16.
// wetter-karte-card v2.17 (09.12.2026): Regen-Effekt dezenter (22 statt 34 Tropfen, Starkregen 30 statt 46; duenner, kuerzer, transparenter, schwaecherer Schein, etwas langsamer).
// wetter-karte-card v2.16 (08.12.2026): Eisregen-Menge in den Stunden einzeilig (Symbol und Zahl nebeneinander) - Temperaturlinie bleibt auf einer Hoehe.
// wetter-karte-card v2.15 (08.12.2026): Eisregen nur noch aus der Vorhersage (Open-Meteo-Code 56/57/66/67), nicht mehr aus dem aktuellen sensor.niederschlagsart.
// wetter-karte-card v2.14 (08.12.2026): Eisregen in Vorhersage und Ausblick - laut sensor.niederschlagsart (laufende Stunden) bzw. Open-Meteo-Code 56/57/66/67 in mm statt Schnee in cm, rot wie im Radar; Kurzfazit 'Eisregen ab ca.'.
// wetter-karte-card v2.13 (07.12.2026): Schnee-Effekt weniger und dezenter (26 statt 48 Flocken, kleiner, transparenter, schwaecherer Schein, etwas langsamer).
// wetter-karte-card v2.12 (07.12.2026): Schnee/Regen fallen nur noch bis zum Ende ihres Bereichs; Effekt-Bereich als eigene Ebene, damit Safari (iPad) nichts unten herauslaufen laesst.
// wetter-karte-card v2.11 (07.12.2026): Effekte (Wolken, Regen, Schnee) mit festen Keyframes statt var(), Wolken ohne Weichzeichner, Effekt-Bereich schneidet auch auf dem iPad sauber ab (Schnee lief aus der Karte) – entlastet Safari, Warn-Ticker ruckelt nicht.
// wetter-karte-card v2.10 (06.12.2026): Temperatur-Hinweis ab -5 °C heisst 'Kräftiger Frost' (wie der Wetter-Text).
// wetter-karte-card v2.09 (06.12.2026): Temperatur-Hinweis ab -5 °C heisst 'Starker Frost', neu ab -20 °C 'Extremer Frost' (lila, Warnsymbol).
// wetter-karte-card v2.08 (06.12.2026): Ausblick zeigt je Stunde auch die Niederschlagsmenge (Schnee cm / Regen mm); Vorhersage-Tag antippen klappt dessen Stunden auf (wischbar, mit Kurzfazit Schnee/Regen ab ...).
// wetter-karte-card v2.07 (06.12.2026): Vorhersage-Niederschlag aus der Stundenvorhersage der Wetter-Entitaet (Schnee/Regen je Stunde nach Zustand und Temperatur) statt Open-Meteo; Mischniederschlag zweizeilig (❄ cm + 💧 mm) mit zweifarbigem Balken; Schnee ab 0,5 cm.
// wetter-karte-card v2.06 (06.12.2026): Frostbereich unter 0 °C ganz dezent blau (#0a84ff, 9 % nach unten ausblendend).
// wetter-karte-card v2.05 (06.12.2026): Linien/Verlaeufe ab -5 °C wieder altes Lila #8c34fd (deutlicher Abstand zu Indigo).
// wetter-karte-card v2.04 (06.12.2026): Temperatur-Pillen ohne Rahmen (Warnsymbol bei strengem Frost / extremer Hitze bleibt).
// wetter-karte-card v2.03 (06.12.2026): Linien/Verlaeufe ab -5 °C Mischung Indigo/Purple #7d3cf0; Temperatur-Pillen wieder in den bisherigen Warnfarben (Frost blau, strenger Frost und extreme Hitze lila #bf5af2), Rahmen + Warnsymbol bleiben.
// wetter-karte-card v2.02 (06.12.2026): Vergleich – Lila wieder das bisherige #8c34fd (Kurve, Vorhersage, Frost-Pillen) statt Apple Purple #af52de.
// wetter-karte-card v2.01 (06.12.2026): 24-h-Kurve zeigt den Temperatur-Farbverlauf jetzt auch auf iPhone/iPad (Linie als Maske ueber Farbverlauf-Flaeche).
// wetter-karte-card v2.0 (06.12.2026): Temperaturfarben (Kurve, Vorhersage, Stundenleiste) auf Apple-Farben – Lila (Purple #af52de) schon ab -5 °C, Indigo, Blau bei 0, Cyan, Gruen, Gelb, Orange ab 25, Wetter-Orange ab 30, Rot ab 35; Pillen: Frost ab -5 lila, strenger Frost ab -10 und extreme Hitze ab 38 mit Rahmen und Warnsymbol.
// wetter-karte-card v1.99 (06.12.2026): Frostbereich transparenter (6 %), 0-Rasterlinie etwas dezenter.
// wetter-karte-card v1.98 (06.12.2026): 24-h-Verlauf – Raster auf runden Werten, bei Frost liegt eine Rasterlinie genau auf 0 (keine Doppellinie); Frostbereich mit Verlauf nach unten ausblendend.
// wetter-karte-card v1.97 (06.12.2026): 24-h-Verlauf – Bereich unter 0 °C leicht transparent hinterlegt mit feiner durchgezogener Kante statt gestrichelter blauer 0°-Linie (Verwechslung mit Gestern-Kurve).
// wetter-karte-card v1.96 (06.12.2026): Temperaturverlauf (letzte 24 h) mit 0-Grad-Linie wie in der Vorhersage – fein gestrichelt hellblau, '0°' an der Achse, wenn Platz ist.
// wetter-karte-card v1.95 (02.12.2026): Kartensymbol links unter dem Warn-Symbol (Spalte des Symbols), kleiner (15 px) und dezenter (45 %) – Text verschiebt sich nicht.
// wetter-karte-card v1.94 (02.12.2026): Kartensymbol ohne eigene Zeile – unten rechts auf Hoehe der letzten Textzeile.
// wetter-karte-card v1.93 (02.12.2026): aufgeklappte DWD-Warnung mit kleinem Kartensymbol unten rechts – oeffnet die Warnkarte des Tickers.
// wetter-karte-card v1.92 (02.12.2026): bei neuem Messwert der Wetterstation einmaliger Glanz ueber 'GARTEN' und kurzes Aufleuchten der Temperatur
// wetter-karte-card v1.91 (02.12.2026): Temperatur bleibt exakt auf Hoehe von 'Bewoelkt' (Ausrichtung misst die Zahl statt die Hoehe von 'GARTEN')
// wetter-karte-card v1.90 (02.12.2026): 'GARTEN' 3 px naeher an der Zahl
// wetter-karte-card v1.89 (02.12.2026): 'GARTEN' noch kleiner (6,5 px)
// wetter-karte-card v1.88 (02.12.2026): 'GARTEN' deutlich kleiner (7,5 px) und dicht ueber der Zahl; Tendenz-Symbol schliesst unten mit der Temperatur ab
// wetter-karte-card v1.87 (02.12.2026): Titel wieder 'Wetter Elm' (Warnungen/Vorhersage betreffen Elm), keine Ueberschrift ueber dem Zustand; 'GARTEN' linksbuendig ueber der Temperatur, Tendenz-Symbol rechts daneben mittig zu beiden Zeilen; Wert auf Hoehe von 'Bewoelkt'
// wetter-karte-card v1.86 (02.12.2026): Titel 'Wetter'; kleine Ueberschriften 'ELM' ueber dem Zustand und 'GARTEN' ueber der Temperatur (Optionen ort_label / temp_label); Diagramm-Titel wieder nur 'Letzte 24 Stunden'
// wetter-karte-card v1.85 (02.12.2026): Test-Option temp_live – ganz klein 'LIVE' (gruen) ueber 'Garten' (grau) links neben der aktuellen Temperatur
// wetter-karte-card v1.84 (02.12.2026): Test-Option temp_pille – aktuelle Temperatur in einer leichten Glas-Kapsel (gleiche Schriftgroesse)
// wetter-karte-card v1.83 (02.12.2026): Live-Punkt wieder entfernt; Quelle steht in der Ueberschrift des Temperaturverlaufs ('Letzte 24 Stunden · Garten', schmal '24 Std. · Garten', Option verlauf_quelle)
// wetter-karte-card v1.82 (02.12.2026): Live-Punkt vor der aktuellen Temperatur – pulsiert gruen, solange die Wetterstation Garten in den letzten 10 Min. gemeldet hat, sonst grau
// wetter-karte-card v1.81 (02.12.2026): Quellen-Zeile 'Garten' unter der Temperatur wieder aus (Option temp_quelle bleibt, Standard leer)
// wetter-karte-card v1.80 (02.12.2026): unter der aktuellen Temperatur klein und grau die Quelle 'Garten' (Wetterstation) mit Stations-Symbol (Option temp_quelle); ein Frost-/Hitze-Hinweis ersetzt die Zeile
// wetter-karte-card v1.79 (01.12.2026): Uhrzeiten am Rand (z. B. 0 Uhr ganz links) werden wieder angezeigt statt abgeschnitten
// wetter-karte-card v1.78 (01.12.2026): Min-Kaestchen sitzt direkt ueber dem tiefsten Punkt der Linie (statt unten auf der Zeitachse), alle Uhrzeiten wieder sichtbar
// wetter-karte-card v1.77 (01.12.2026): Min/Max/Ø-Tabelle unter dem Temperaturverlauf entfernt; Max-/Min-Kaestchen im Verlauf bleiben (v1.76 rueckgaengig)
// wetter-karte-card v1.75 (01.12.2026): Uhrzeit der Zeitachse wird ausgeblendet, wenn das Min-Kaestchen darueber liegt (keine Ueberschneidung)
// wetter-karte-card v1.74 (01.12.2026): Min/Max/Ø-Tabelle mit ganz leichtem, transparentem Rahmen
// wetter-karte-card v1.73 (01.12.2026): Zeitachse naeher ans Diagramm (9 px hoeher)
// wetter-karte-card v1.72 (01.12.2026): Tabelle naeher an die Zeitachse geruckt
// wetter-karte-card v1.71 (01.12.2026): Min/Max/Ø-Tabelle ohne Kaestchen, kompakter, nur feine Trennlinien, buendig mit dem Diagramm
// wetter-karte-card v1.70 (01.12.2026): Min/Max/Ø-Tabelle im Kaestchen ueber volle Breite, Spalten gleichmaessig, feine Trennlinien zwischen den Zeilen
// wetter-karte-card v1.69 (01.12.2026): Legende unter dem Temperaturverlauf als Tabelle – Heute und Gestern untereinander, Spalten Min / Max / Ø
// wetter-karte-card v1.68 (01.12.2026): Symbole (Warnungen, Wetter-SVGs, Tendenz, NINA-Bild) werden beim Laden der Seite vorgeladen – kein leeres Aufploppen mehr
// wetter-karte-card v1.67 (01.12.2026): Wolken nachts besser sichtbar (helleres Blaugrau, etwas deckender) – bewoelkt/teils bewoelkt Nacht
// wetter-karte-card v1.66 (01.12.2026): Wolken ziehen bei Wind schneller (ab 20 km/h 1,6x, ab 39 km/h 2,6x, ab 62 km/h 4x; Zustand 'windig' mind. 2,6x); Test 'Wind' und 'Regen + Sturm'
// wetter-karte-card v1.65 (01.12.2026): Gewitterwolken dunkler schiefergrau (Blitz-Aufleuchten wirkt staerker), Regen/Schnee bleiben hell
// wetter-karte-card v1.64 (01.12.2026): helle Sterne dezenter (kleiner, schwaecherer Schein, ruhigeres Funkeln)
// wetter-karte-card v1.63 (01.12.2026): Sonnenstrahlen groesser, weiter reichend und etwas kraeftiger; Lichtschein der Sonne groesser
// wetter-karte-card v1.62 (01.12.2026): Schnee sichtbarer (mehr und groessere Flocken mit blaeulichem Rand), Nacht mit 60 Sternen, hellere Sterne funkeln kraeftiger, zwei Sternschnuppen
// wetter-karte-card v1.61 (01.12.2026): Regen deutlich sichtbar – mehr, laengere (9–14 px), breitere hellblaue Tropfen mit Schein
// wetter-karte-card v1.60 (01.12.2026): Regentropfen kraeftiger blau und etwas breiter (auf den helleren Wolken wieder gut sichtbar)
// wetter-karte-card v1.59 (01.12.2026): Wolken-Effekt bei Regen, Gewitter und Schnee heller (hellgrau-blaeulich statt dunkelgrau), tags und nachts
// wetter-karte-card v1.58 (01.12.2026): Hitze und starke Hitze mit Symbol mdi:thermometer-chevron-up
// wetter-karte-card v1.57 (01.12.2026): Hitze dreistufig – Hitze ab 30 (orange), starke Hitze ab 35 (rot), extreme Hitze ab 38 (lila)
// wetter-karte-card v1.56 (01.12.2026): Temperatur-Hinweis – Wert bleibt weiss, nur Kasten farbig; Schwellen wie Wetter-Text/DWD: Hitze ab 30 (orange), extreme Hitze ab 35 (rot), Frost ab -5 (blau), strenger Frost ab -10 (lila)
// wetter-karte-card v1.55 (01.12.2026): Temperatur-Hinweis als kleiner Kasten direkt unter der aktuellen Temperatur (Hitze ab 30 gelb, 35 orange, 38 rot; Frost ab -10 gelb, -15 lila) und Testauswahl 'Test Temperatur'
// wetter-karte-card v1.54 (01.12.2026): Wind der Vorhersage (Mittelwind) nach Beaufort/Kuestenwarnung – gelb ab 39, orange ab 62, rot ab 89, lila ab 118
// wetter-karte-card v1.53 (01.12.2026): Wind in der Vorhersage genau nach DWD-Warnstufen (50 / 65 / 105 / 140 km/h)
// wetter-karte-card v1.52 (01.12.2026): Wind in der Vorhersage nach DWD-Stufen eingefaerbt (wie Wetterstation und Wind-Kompass)
// wetter-karte-card v1.49 (30.11.2026): Temperaturverlauf als runde, geglaettete Linie statt Treppenstufen.
// wetter-karte-card (30.11.2026): Vorhersage auf-/zuklappen mit Plus/Minus im Kreis statt 'Anzeigen'/'Einklappen'.
// wetter-karte-card (30.11.2026): Kartentitel-Groesse aus dem Theme (--ha-card-header-font-size, wie native Karten z. B. Raumklima)
// wetter-karte-card v1.48 (30.11.2026): Legende in der Blase nur Strich (durchgezogen = heute, gestrichelt = gestern), 'waermer als gestern' in Apple-Rot; v1.47 (30.11.2026): Ziehlinie – Blase zweizeilig mit Legende (voller Punkt/Linie = heute, Ring/gestrichelt = gestern) und Unterschied 'waermer/kaelter als gestern'; Gestern-Punkt als Ring; v1.46 (30.11.2026): Temperaturverlauf mit ziehbarer Linie – Tippen/Wischen zeigt Uhrzeit, Temperatur heute und gestern (Punkte auf beiden Kurven); Antippen des Verlaufs oeffnet nicht mehr den Verlauf-Dialog (dafuer die Temperatur oben); v1.45 (29.11.2026: animierte Wettersymbole auf eigener Grafikebene, damit die Glas-Unschaerfe der Karte nicht bei jedem Animationsbild neu berechnet wird (Regen lief ruckelig); v1.44 (29.11.2026: animierte Wettersymbole (z. B. Regen) laufen wieder - ID-Verweise in Symbol-CSS und SMIL-Startzeiten werden mit umbenannt; v1.43 (29.11.2026: Wolken wie ELMO – bauschige Form mit festem Seitenverhaeltnis und Pixelgroesse statt flacher, lang gezogener Streifen auf der breiten Karte, weichere Kanten; v1.42 (29.11.2026: Warnstufe 4 in Apple Lila #bf5af2; v1.41 (29.11.2026: Warnstufe 4 in hellem Magenta #ff2d95 statt Weinrot; v1.40 (28.11.2026: Tendenz-Symbol oben rechts nochmals groesser (38 px, schmal 34 px); v1.39 (28.11.2026: Temperatur oben rechts naeher am Tendenz-Symbol, Symbol groesser (30 px); v1.38 (28.11.2026: Morgen-/Abendrot nur noch rund um Sonnenauf-/-untergang (Sonnenhoehe -4° bis 4° statt unter 10°, im Winter sonst bis 9:30 Uhr); v1.37 (27.11.2026: Blitz wieder wie vorher (kurzes Doppel-Flackern), nur abwechselnd ueber alle Wolken verteilt; v1.36: Gewitter – alle Wolken blitzen abwechselnd; goldene Stunde: Morgenrot (rosa-rot) bzw. Abendrot (orange-rot) als Himmelsfarbe, Wolken warm angestrahlt – bei Sonnig und Teils bewoelkt; Test-Auswahl Sonne/Teils bewoelkt Morgen-/Abendrot; v1.35 (27.11.2026: aktuelles Wetter-Icon groesser (80 statt 60 px, schmale Karte/iPad 66 statt 50 px); v1.34 (27.11.2026: Umschalter mit Text 'Rueckblick' / 'Ausblick' statt Icons; v1.33: Umschalter als Ueberschrift mit Mini-Icons (Verlauf/Stunden); v1.32: Temperaturachse links am Verlauf; Effekte nur im Kopfblock (nicht hinter Umschalter/Verlauf); v1.31: Legende kompakt in einer Zeile (Min/Max, Durchschnitt); Effekte bei 'Letzte 24 h' nur ueber der Kopfzeile, nicht hinter dem Verlauf; v1.30: Vortageslinie mit Farbverlauf; Legende Min/Durchschnitt/Max fuer heute und gestern unter dem Verlauf; v1.29: Verlauf deutlich hoeher (124 px, Kurve nutzt mehr Hoehe); Max/Min-Werte weiss; v1.28: Umschalter 'Letzte 24 h' (Standard) / 'Naechste Stunden'; Verlauf hoeher; Temperatur auf Hoehe der ersten Zustandszeile, naeher am Tendenz-Icon; v1.27: Verlauf als Streifen ueber volle Breite unter Zustand/Temperatur, Zeitachse (Gitter 3 h, Beschriftung 6 h), kleinere Max/Min-Kaestchen ohne Beschriftung; Kopfzeile vertikal zentriert; v1.26: Temperatur mit °C rechtsbuendig; Untertitel unter Zustand entfernt; Max/Min als Pillen (Wert und Uhrzeit untereinander); v1.25: Zustand zweizeilig; Aussentemperatur gleiche Groesse/Hoehe wie Zustand; Mini-Verlauf groesser mit Gitter und Max/Min mit Uhrzeit; v1.24: statt grosser Grafik Mini-Verlauf (24 h, Flaeche + Linie in Temperaturfarben, Vortag gestrichelt) rechts unter Temperatur und Tendenz-Icon; v1.23: Kopfbereich neu (Variante B): Zustand mit Symbol links, Aussentemperatur mit Tendenz-Icon rechts, darunter Aussentemperatur-Grafik (statistics-graph-chart-card wie bisher) und Stundenleiste; v1.22: Kopfbereich-Hintergrund etwas kraeftiger (.09); v1.21: Niederschlagsbalken halbtransparent; Kopfbereich transparenter; v1.20: grafischer Editor (Wetter-Entitaet, Titel, Darstellung, Quellen, Warnungen, Anzeige); v1.19: Warnungszaehler mit Doppelpunkt (DWD: 2 · NINA: 1); v1.18: alle Wettersymbole als eingebettetes SVG (fluessig, je Einfuegung eigene IDs); Sonnenauf-/-untergang in der Stundenleiste (eigene Symbole sunrise/sunset.svg, Uhrzeit, interpolierte Temperatur); v1.17: Effekte wieder ueber den ganzen Kopfbereich; Hauptsymbol 70 px (schmal 62 px); v1.16: Hauptsymbol als eingebettetes SVG statt <img> (fluessige Animation), 60 px, Text kleiner; v1.15: Effekte nur noch im Stundenbereich (rechts der Trennlinie); Wolken per transform statt left (ruckelfrei), Zustandssymbol auf eigener Ebene; v1.14: Zustandssymbol 45 px; v1.13: Vorhersage-Icons wieder kleiner (40 px); v1.12: Stunden: Wahrscheinlichkeit ueber, Temperatur unter der Linie, kleinere Punkte; Zustandssymbol 50 px, Zustandstext groesser; v1.11: Vorhersage-Icons 50 px; Stunden-Verlaufslinie duenner mit Punkt je Stunde; v1.10: Stunden mit Temperatur und durchgehendem Verlaufsbalken in Temperaturfarben; v1.9: Vorhersage zeigt nur ganze Tage (Spaltenbreite passend zur Kartenbreite), Wischen rastet tageweise ein; v1.8: Vorhersage-Icons groesser (42 px); v1.7: schmale Karte (iPad 3 Spalten) – kompakter Kopf, weniger Stunden, Vorhersage seitlich scrollbar (mind. 54 px je Tag); v1.6: Regen-/Schneesymbol kleiner; Punkt aktuelle Temperatur in den Balken entfernt; v1.5: Warn-Symbole wie Warn-Laufband (DWD-Warncode, Glaette mdi:car-traction-control, NINA-Bild); v1.4: Neuschnee in cm direkt von Open-Meteo (snowfall_sum) statt Schaetzung; Schnee nur, wenn er mind. die Haelfte des Niederschlags ist; ohne Open-Meteo Schnee nur bei Tageszustand Schnee (in mm); v1.3: Standard Balken; Niederschlag nur zwei Farben (Regen blau, Schnee weiss) mit Tropfen-/Schneesymbol; Wind Pfeil ueber dem Wert (keine Ueberschneidung); Test 'Teils bewoelkt Nacht'; v1.2: Regen feiner; Sonne nur als Licht und Strahlen ohne Scheibe; groesseres Zustandssymbol; Stunden mit 'Uhr' ohne 'Jetzt'; Vorhersage im Spaltenraster wie weather-forecast-card (gestrichelte Trenner, Min gepunktet, 0-Grad-Linie), Niederschlag in mm/cm, Wind mit Richtungspfeil in Windfarben; Varianten Linie und Balken (Zeilen entfallen); v1.1: Effekte wie ELMO-Hauskarte per CSS (Wolken, Regen, Schnee, Sterne, Sternschnuppe, Sonne mit Strahlenkranz, Blitz in der Wolke, Nebelbaender) statt Canvas; Balken-Variante durch Linien-Variante ersetzt; v1.0: erste Version – Kopf mit aktuellem Zustand und Wettereffekt (Sonne, Regen, Schnee, klare Nacht, Gewitter, Nebel, Wolken) plus naechste Stunden;
// Warnungen DWD (aktuell + Vorabinfo) und NINA mit Farben der NINA-DWD-Karte, antippen zeigt Beschreibung; Vorhersage als Zeilen (Apple-Stil) oder Balken,
// Temperaturfarben nach den Schwellen der Aussentemperatur-Grafik, Niederschlag in mm bzw. Schnee ca. cm; Testauswahl fuer Wetter und Warnungen)
(() => {
  const TAG = 'wetter-karte-card';
  // Ruhe-Pause (12.12.2026): ausserhalb des Bildschirms oder bei Safari im Hintergrund halten alle CSS-Animationen der Karte an.
  const RUHE_CSS = ':host([data-ruhe]) *, :host([data-ruhe]) *::before, :host([data-ruhe]) *::after { animation-play-state: paused !important; }';
  function ruheAn(el, weck) {
    if (el._ruhe) return;
    let sicht = true;
    const upd = () => {
      const r = el.shadowRoot;
      if (r) {
        try {
          if (!el._ruheSheet) { el._ruheSheet = new CSSStyleSheet(); el._ruheSheet.replaceSync(RUHE_CSS); }
          if (!r.adoptedStyleSheets.includes(el._ruheSheet)) r.adoptedStyleSheets = [...r.adoptedStyleSheets, el._ruheSheet];
        } catch (e) {
          if (!r.querySelector('style[data-ruhe]')) { const s = document.createElement('style'); s.setAttribute('data-ruhe', ''); s.textContent = RUHE_CSS; r.appendChild(s); }
        }
      }
      const war = el.hasAttribute('data-ruhe'), ruhe = !sicht || document.visibilityState === 'hidden';
      el.toggleAttribute('data-ruhe', ruhe);
      if (war && !ruhe && weck) weck();
    };
    const io = window.IntersectionObserver ? new IntersectionObserver((es) => { sicht = es[es.length - 1].isIntersecting; upd(); }, { rootMargin: '150px 0px' }) : null;
    if (io) io.observe(el);
    document.addEventListener('visibilitychange', upd);
    el._ruhe = { upd, aus: () => { if (io) io.disconnect(); document.removeEventListener('visibilitychange', upd); el.removeAttribute('data-ruhe'); el._ruhe = null; } };
    upd();
  }
  if (customElements.get(TAG)) return;

  const C = { green: '#30d158', yellow: '#ffd60a', orange: '#f56300', red: '#ff453a', purple: '#bf5af2', blue: '#0a84ff', teal: '#64d2ff', gray: '#8e8e93', gray3: '#aeaeb2' };
  const DEF = {
    entity: 'weather.weather_fusion_ai_elm', icons_path: '/local/wettericons', sun: 'sun.sun',
    temperature_entity: 'sensor.wohnen_wohnen_wohnen_aussen_temperature', trend_entity: 'sensor.temperaturtendenz', trend_icons_path: '/local/icons2', temp_chart: true,
    dwd_entity: 'sensor.stadt_schluchtern_aktuelle_warnstufe', dwd_advance_entity: 'sensor.stadt_schluchtern_vorwarnstufe',
    nina_match: 'warning_schluchtern_stadt_main_kinzig_kreis_hessen_', temp_quelle: '', verlauf_quelle: '', ort_label: '', temp_label: 'Garten', title: 'Wetter Elm', forecast_style: 'balken', hours: 5, days: 7, test: false,
  };
  // Farbschwellen wie Aussentemperatur-Grafik (statistics-graph-chart-card)
  // v2.0: Apple-Farben – ab -5 Purple #af52de, -2 Indigo #5e5ce6, 1 Blue #0a84ff, 6 Cyan #64d2ff, 14 Green, 19 Yellow, 25 Orange #ff9f0a, 30 Wetter-Orange #f56300, 35 Red
  const TH = [[-5, [140, 52, 253]], [-2, [94, 92, 230]], [1, [10, 132, 255]], [6, [100, 210, 255]], [14, [48, 209, 88]], [19, [255, 214, 10]], [25, [255, 159, 10]], [30, [245, 99, 0]], [35, [255, 69, 58]]];
  // v2.08: Schnee-/Regenanteil einer Stunde (Zustand, Temperatur) und Neuschnee in cm je mm Wasser
  const SFR = (c, t) => (/^snowy$/.test(c) ? 1 : c === 'snowy-rainy' ? 0.5 : /rainy|pouring|hail/.test(c) ? 0 : t <= 0.5 ? 1 : t >= 2 ? 0 : (2 - t) / 1.5);
  const FZC = '#ff9f9a', FZB = 'rgba(255,69,58,.6)', FZI = 'mdi:snowflake-alert'; // v2.14: Eisregen (Farben wie Radar)
  const SRT = (t) => (t <= -5 ? 1.5 : t <= -2 ? 1 : 0.7);
  const WDL = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
  const tc = (v) => {
    if (v <= TH[0][0]) return `rgb(${TH[0][1]})`;
    for (let i = 1; i < TH.length; i++) if (v <= TH[i][0]) { const a = TH[i - 1], b = TH[i], f = (v - a[0]) / (b[0] - a[0]); return `rgb(${a[1].map((x, k) => Math.round(x + (b[1][k] - x) * f))})`; }
    return `rgb(${TH[TH.length - 1][1]})`;
  };
  // Warnfarben wie NINA-DWD-Karte (color_overrides)
  const LV = { 0: C.green, 1: C.yellow, 2: C.orange, 3: C.red, 4: '#bf5af2' };
  const LVN = { 1: 'Stufe 1', 2: 'Stufe 2', 3: 'Stufe 3', 4: 'Stufe 4' };
  const NSEV = { minor: [1, 'gering'], moderate: [2, 'mäßig'], severe: [3, 'schwer'], extreme: [4, 'extrem'], unknown: [1, 'Info'] };
  const NAMES = { 'clear-night': 'Klar', cloudy: 'Bewölkt', exceptional: 'Unwetter', fog: 'Nebel', hail: 'Hagel', lightning: 'Gewitter', 'lightning-rainy': 'Gewitter', partlycloudy: 'Teils bewölkt',
    'partlycloudy-night': 'Teils bewölkt', pouring: 'Starkregen', rainy: 'Regen', snowy: 'Schnee', 'snowy-rainy': 'Schneeregen', sunny: 'Sonnig', windy: 'Windig', 'windy-variant': 'Windig' };
  const MDI = { 'clear-night': 'mdi:weather-night', cloudy: 'mdi:weather-cloudy', exceptional: 'mdi:alert-circle-outline', fog: 'mdi:weather-fog', hail: 'mdi:weather-hail', lightning: 'mdi:weather-lightning',
    'lightning-rainy': 'mdi:weather-lightning-rainy', partlycloudy: 'mdi:weather-partly-cloudy', 'partlycloudy-night': 'mdi:weather-night-partly-cloudy', pouring: 'mdi:weather-pouring', rainy: 'mdi:weather-rainy',
    snowy: 'mdi:weather-snowy', 'snowy-rainy': 'mdi:weather-snowy-rainy', sunny: 'mdi:weather-sunny', windy: 'mdi:weather-windy', 'windy-variant': 'mdi:weather-windy-variant', sunrise: 'mdi:weather-sunset-up', sunset: 'mdi:weather-sunset-down' };
  // Effekt je Zustand
  const FXOF = { sunny: 'sun', 'clear-night': 'night', partlycloudy: 'cloud', 'partlycloudy-night': 'night', cloudy: 'cloud', fog: 'fog', rainy: 'rain', pouring: 'rain', 'snowy-rainy': 'snow', snowy: 'snow',
    hail: 'rain', lightning: 'storm', 'lightning-rainy': 'storm', windy: 'cloud', 'windy-variant': 'cloud', exceptional: 'storm' };
  // Warn-Icons (wird durch icon_map aus der Konfiguration ergaenzt/ersetzt)
  const WICO = [[/gewitter/i, 'mdi:weather-lightning'], [/orkan|sturm|wind|b(oe|ö)en/i, 'mdi:weather-windy'], [/starkregen|dauerregen|regen/i, 'mdi:weather-pouring'], [/schnee/i, 'mdi:weather-snowy-heavy'],
    [/glatteis|gl(ae|ä)tte|reif/i, 'mdi:car-traction-control'], [/frost/i, 'mdi:snowflake-thermometer'], [/nebel/i, 'mdi:weather-fog'], [/hitze/i, 'mdi:thermometer-high'], [/uv/i, 'mdi:weather-sunny-alert'],
    [/tauwetter/i, 'mdi:snowflake-melt'], [/hochwasser|flut|pegel/i, 'mdi:home-flood'], [/brand|feuer/i, 'mdi:fire'], [/strom/i, 'mdi:flash-off'], [/gefahrstoff|chemi/i, 'mdi:biohazard'], [/.*/, 'mdi:alert-outline']];
  // Icon-Map wie Warn-Laufband (DWD-Warncode -> Symbol)
  const DWDICO = (() => { const m = {}, set = (ks, i) => ks.forEach((k) => { m[k] = i; });
    set([11, 12, 13, 14, 15, 16, 51, 52, 53, 54, 55, 56, 57, 58], 'mdi:weather-windy'); set([22, 82], 'mdi:thermometer-chevron-down');
    set([31, 90], 'mdi:weather-lightning'); set([33, 34, 36, 38, 40, 41, 42, 44, 45, 91, 92, 93], 'mdi:weather-lightning-rainy'); set([46, 48, 49, 95, 96], 'mdi:weather-hail');
    set([59], 'mdi:weather-fog'); set([61, 62, 63, 64, 65, 66], 'mdi:weather-pouring'); set([70, 71], 'mdi:weather-snowy'); set([72, 73, 74, 75, 76], 'mdi:weather-snowy-heavy');
    set([83], 'mdi:snowflake-thermometer'); set([84, 85, 86, 87], 'mdi:car-traction-control'); set([88, 89], 'mdi:snowflake-melt'); set([98, 99], 'mdi:alert');
    set([246], 'mdi:sun-wireless'); set([247, 248], 'mdi:sun-thermometer'); return m; })();
  const NINA_IMG = '/local/IMG_0074.png';
  // Tendenz-Icons wie Aussentemperatur-Titel
  const TRI = { 'Fallend': 'Fallend.svg', 'Steigend': 'Steigend.svg', 'Stark Steigend': 'pressure-high.svg', 'Stark Fallend': 'pressure-low.svg', 'Konstant': 'thermometer-glass.svg' };
  const TESTS = [['live', 'Live'], ['sunny', 'Sonne'], ['partlycloudy', 'Teils bewölkt'], ['partlycloudy-night', 'Teils bewölkt Nacht'], ['sunny-dawn', 'Sonne Morgenrot'], ['sunny-dusk', 'Sonne Abendrot'], ['partlycloudy-dawn', 'Teils bewölkt Morgenrot'], ['partlycloudy-dusk', 'Teils bewölkt Abendrot'], ['cloudy', 'Wolken'], ['rainy', 'Regen'], ['snowy', 'Schnee'], ['clear-night', 'Klare Nacht'], ['lightning-rainy', 'Gewitter'], ['fog', 'Nebel'], ['windy', 'Wind'], ['rainy-windy', 'Regen + Sturm']];
  const TRTESTS = [['live', 'Live'], ['Stark Steigend', 'Stark steigend'], ['Steigend', 'Steigend'], ['Konstant', 'Konstant'], ['Fallend', 'Fallend'], ['Stark Fallend', 'Stark fallend']];
  const TTESTS = [['live', 'Live'], ['31', 'Hitze 31°'], ['36', 'Starke Hitze 36°'], ['39', 'Extreme Hitze 39°'], ['-6', 'Frost −6°'], ['-12', 'Strenger Frost −12°']];
  const WTESTS = [['live', 'Live'], ['keine', 'Keine'], ['beispiel', 'Beispiel']];

  const CSS = `
    :host { display:block; container-type:inline-size; }
    ha-card { padding:4px 0 8px; overflow:hidden; }
    .hd { font-size:var(--ha-card-header-font-size, 24px); font-weight:400; letter-spacing:-.012em; line-height:48px; padding:12px 16px 4px; color:var(--ha-card-header-color, var(--primary-text-color)); }
    .tst { display:flex; flex-wrap:wrap; gap:6px; padding:0 16px 10px; }
    .tst .lb { font-size:11px; color:var(--secondary-text-color); width:100%; margin-top:2px; }
    .tst button { font:inherit; font-size:12px; padding:4px 10px; border-radius:14px; border:0; background:rgba(118,118,128,.24); color:var(--primary-text-color); cursor:pointer; }
    .tst button.on { background:${C.orange}; color:#fff; }
    .hero { position:relative; margin:0 16px; padding:10px 12px 12px; border-radius:12px; overflow:hidden; background:rgba(118,118,128,.09); cursor:pointer; -webkit-tap-highlight-color:transparent; }
    .htop { position:relative; margin:-10px -12px 0; padding:10px 12px 10px; border-radius:12px 12px 0 0; overflow:hidden; }
    .efx { position:absolute; inset:0; overflow:hidden; clip-path:inset(0); -webkit-clip-path:inset(0); isolation:isolate; transform:translateZ(0); will-change:transform; /* v2.12: eigene Ebene -> Safari schneidet Flocken sicher ab */ pointer-events:none; -webkit-mask-image:linear-gradient(#000 65%, transparent); mask-image:linear-gradient(#000 65%, transparent); }
    .efx > div { position:absolute; pointer-events:none; }
    /* v2.39 effekte: neu */
    .rain-drop.n2 { box-shadow:none; background:linear-gradient(to bottom, rgba(120,190,255,0), rgba(120,190,255,var(--drop-alpha,1)) 45%, rgba(150,206,255,var(--drop-alpha,1))); }
    .star.n2, .star.br.n2 { animation-name:wk-star2; box-shadow:0 0 3px rgba(255,255,255,.8); backface-visibility:hidden; }
    @keyframes wk-star2 { 0%, 100% { opacity:.25; transform:scale(.88); } 50% { opacity:.6; transform:scale(1.08); } }
    .cloud.fl2 { filter:blur(var(--cb,2.4px)); }
    .cloud.fl2::after { content:""; position:absolute; inset:0; width:auto; height:auto; background:inherit; filter:brightness(4.5); opacity:0; animation:wk-fl2 24s linear infinite; animation-delay:var(--fd,0s); }
    @keyframes wk-fl2 { 0% { opacity:0; } .25% { opacity:1; } .5% { opacity:.12; } .75% { opacity:.8; } 1.125%, 100% { opacity:0; } }
    .hflash { z-index:0; inset:0; background:radial-gradient(ellipse 90% 130% at 50% 0%, rgba(215,225,255,.2), rgba(215,225,255,.05) 70%, transparent); opacity:0; animation:wk-fl2 24s linear infinite; }
    /* Effekte wie ELMO-Hauskarte (Regen, Schnee, Wolken, Sterne, Sternschnuppe, Sonne, Blitz, Nebel) */
    .cloud { z-index:1; left:-45%; aspect-ratio:1.5/1; background:radial-gradient(closest-side, rgba(var(--cloud-rgb,255,255,255),.95) 0%, rgba(var(--cloud-rgb,255,255,255),.6) 40%, rgba(var(--cloud-rgb,255,255,255),.18) 75%, rgba(var(--cloud-rgb,255,255,255),0) 100%);
      animation-name:wk-cloud-drift; animation-timing-function:linear; animation-iteration-count:infinite; will-change:transform, opacity; backface-visibility:hidden; }
    .cloud::before, .cloud::after { content:none; }
    .cloud::before { width:55%; height:170%; top:-55%; left:12%; }
    .cloud::after { width:42%; height:130%; top:-35%; right:10%; }
    .cloud.flash { animation-name:wk-cloud-drift, wk-cloud-flash; animation-timing-function:linear, ease-out; }
    /* Gewitter mit mehreren Wolken: gleicher Blitz wie vorher (0,27 s Flackern), je Wolke alle 24 s, versetzt -> insgesamt wie vorher etwa alle 3 s ein Blitz */
    .cloud.flash.l { animation-name:wk-cloud-drift, wk-cloud-flash-l; }
    @keyframes wk-cloud-flash-l { 0% { filter:blur(var(--cb,2.4px)) brightness(1); } .25% { filter:blur(var(--cb,2.4px)) brightness(5); } .5% { filter:blur(var(--cb,2.4px)) brightness(1.5); } .75% { filter:blur(var(--cb,2.4px)) brightness(4.2); } 1.125%, 100% { filter:blur(var(--cb,2.4px)) brightness(1); } }
    @keyframes wk-cloud-drift { 0% { transform:translate3d(0,0,0); opacity:0; } 16% { opacity:var(--cloud-opacity,.35); } 93% { opacity:var(--cloud-opacity,.35); } 100% { transform:translate3d(var(--dx,200%),0,0); opacity:0; } }
    @keyframes wk-cloud-flash { 0% { filter:blur(var(--cb,2.4px)) brightness(1); } 2% { filter:blur(var(--cb,2.4px)) brightness(5); } 4% { filter:blur(var(--cb,2.4px)) brightness(1.5); } 6% { filter:blur(var(--cb,2.4px)) brightness(4.2); } 9%, 100% { filter:blur(var(--cb,2.4px)) brightness(1); } }
    .rain-drop { z-index:2; top:-6%; border-radius:1px; background:linear-gradient(to bottom, rgba(190,225,255,0), rgba(170,215,255,var(--drop-alpha,1))); box-shadow:0 0 3px rgba(120,190,255,calc(var(--glow-alpha,1) * .6));
      animation-name:wk-rain; animation-timing-function:linear; animation-iteration-count:infinite; will-change:transform, opacity; backface-visibility:hidden; }
    @keyframes wk-rain { 0% { transform:translateY(0); opacity:0; } 10% { opacity:1; } 90% { opacity:.9; } 97% { opacity:.5; } 100% { transform:translateY(var(--fall,130px)); opacity:0; } }
    .snow-flake { z-index:2; top:-4%; border-radius:50%; background:radial-gradient(circle, rgba(255,255,255,.9) 35%, rgba(255,255,255,.45)); box-shadow:0 0 2px rgba(190,215,255,.45);
      animation-name:wk-snow; animation-timing-function:linear; animation-iteration-count:infinite; will-change:transform, opacity; backface-visibility:hidden; }
    @keyframes wk-snow { 0% { transform:translate(0,0); opacity:0; } 10% { opacity:.6; } 50% { transform:translate(8px, calc(var(--fall,130px) / 2)); } 100% { transform:translate(-6px, var(--fall,130px)); opacity:.15; } }
    .star { z-index:0; border-radius:50%; background:#fff; box-shadow:0 0 3px rgba(255,255,255,.8); animation-name:wk-star; animation-timing-function:ease-in-out; animation-iteration-count:infinite; }
    @keyframes wk-star { 0%, 100% { opacity:.25; transform:scale(.88); } 50% { opacity:.6; transform:scale(1.08); } }
    .star.br { box-shadow:0 0 3px rgba(220,232,255,.6); animation-name:wk-star-br; }
    @keyframes wk-star-br { 0%, 100% { opacity:.35; transform:scale(.9); } 40% { opacity:.75; transform:scale(1.05); } 55% { opacity:.5; transform:scale(.97); } 70% { opacity:.7; transform:scale(1.03); } }
    .shooting-star { z-index:1; width:2px; height:2px; animation-name:wk-shoot; animation-timing-function:ease-in-out; animation-iteration-count:infinite; opacity:0; }
    .shooting-star::before { content:""; position:absolute; top:0; left:0; width:22px; height:1px; background:linear-gradient(to right, rgba(255,255,255,.95), rgba(255,255,255,0)); transform:rotate(var(--trail-rotate,-32deg)); transform-origin:0 0; }
    @keyframes wk-shoot { 0%, 72% { opacity:0; transform:translate(0,0); } 75% { opacity:1; transform:translate(calc(var(--mx,24px) * .12), calc(var(--my,17px) * .12)); } 92% { opacity:1; transform:translate(calc(var(--mx,24px) * .96), calc(var(--my,17px) * .96)); } 100% { opacity:0; transform:translate(var(--mx,24px), var(--my,17px)); } }
    .sun-glow { z-index:0; width:14px; height:14px; border-radius:50%; background:radial-gradient(circle, #fffdf6 0%, #fff2cf 55%, #ffe6a8 100%);
      box-shadow:0 0 5px 1px rgba(255,255,255,.95), 0 0 7px 3px rgba(255,205,100,.6), 0 0 12px 5px rgba(255,170,60,.32), 0 0 19px 7px rgba(255,150,40,.15); animation:wk-sun-pulse 2.2s ease-in-out infinite; }
    .sun-glow::before { content:""; position:absolute; inset:-260%; border-radius:50%; background:repeating-conic-gradient(rgba(255,222,160,.16) 0deg 2deg, rgba(255,222,160,0) 2deg 14deg); filter:blur(2px); animation:wk-sun-rays 55s linear infinite; }
    .sun-glow.gold { background:radial-gradient(circle, #fff5ee 0%, #ffb494 45%, #ff7a5c 100%); box-shadow:0 0 5px 1px rgba(255,238,228,.95), 0 0 7px 3px rgba(255,130,100,.65), 0 0 12px 5px rgba(240,90,70,.38), 0 0 19px 7px rgba(220,70,60,.18); }
    .sky-gold { z-index:0; inset:0; animation:wk-gold 9s ease-in-out infinite; }
    .sky-gold.mo { background:linear-gradient(180deg, rgba(255,120,150,.30) 0%, rgba(255,160,140,.16) 45%, rgba(255,200,160,0) 100%), radial-gradient(ellipse 70% 90% at 15% 100%, rgba(255,140,120,.22), transparent 70%); }
    .sky-gold.ab { background:linear-gradient(180deg, rgba(255,105,60,.32) 0%, rgba(255,150,70,.18) 45%, rgba(255,190,110,0) 100%), radial-gradient(ellipse 70% 90% at 85% 100%, rgba(255,90,50,.25), transparent 70%); }
    @keyframes wk-gold { 0%, 100% { opacity:.85; } 50% { opacity:1; } }
    .sun-light { z-index:0; left:-40%; top:-110%; width:150%; height:260%; background:radial-gradient(closest-side, rgba(255,214,120,.26), rgba(255,214,120,.1) 45%, rgba(255,214,120,0) 100%); }
    .sun-light.gold { background:radial-gradient(closest-side, rgba(255,140,90,.3), rgba(255,120,80,.1) 45%, rgba(255,120,80,0) 100%); }
    .sun-rays { z-index:0; left:-370px; top:-370px; width:800px; height:800px; border-radius:50%; background:repeating-conic-gradient(from 0deg, rgba(255,226,160,.2) 0deg 3.5deg, rgba(255,226,160,0) 3.5deg 15deg);
      -webkit-mask-image:radial-gradient(circle, transparent 6%, #000 11%, rgba(0,0,0,.65) 45%, transparent 82%); mask-image:radial-gradient(circle, transparent 6%, #000 11%, rgba(0,0,0,.65) 45%, transparent 82%);
      filter:blur(1.5px); animation:wk-sun-rays 90s linear infinite, wk-sun-breathe 7s ease-in-out infinite; }
    .sun-rays.gold { background:repeating-conic-gradient(from 0deg, rgba(255,150,100,.22) 0deg 3.5deg, rgba(255,150,100,0) 3.5deg 15deg); }
    @keyframes wk-sun-breathe { 0%, 100% { opacity:.75; } 50% { opacity:1; } }
    .sun-sweep { z-index:0; top:-30%; height:160%; left:0; width:30%; background:linear-gradient(90deg, rgba(255,240,200,0), rgba(255,240,200,.12), rgba(255,240,200,0)); animation:wk-sun-sweep 14s linear infinite; will-change:transform; }
    .sun-sweep.gold { background:linear-gradient(90deg, rgba(255,170,120,0), rgba(255,170,120,.14), rgba(255,170,120,0)); }
    @keyframes wk-sun-sweep { 0% { transform:translateX(-130%) skewX(-25deg); } 45%, 100% { transform:translateX(420%) skewX(-25deg); } }
    .sun-halo { z-index:0; border-radius:50%; background:radial-gradient(circle, rgba(255,150,170,.4) 0%, rgba(255,150,170,.15) 55%, transparent 75%); }
    @keyframes wk-sun-pulse { 0%, 100% { transform:scale(1); opacity:.92; } 50% { transform:scale(1.1); opacity:1; } }
    @keyframes wk-sun-rays { from { transform:rotate(0deg); } to { transform:rotate(360deg); } }
    .fog-band { z-index:1; left:-1%; width:102%; filter:blur(5px); opacity:var(--fog-opacity,.15); animation-name:wk-fog; animation-timing-function:ease-in-out; animation-iteration-count:infinite;
      background:radial-gradient(ellipse 42% 100% at 12% 55%, rgba(240,244,248,.95) 0%, rgba(240,244,248,0) 72%), radial-gradient(ellipse 38% 85% at 38% 35%, rgba(240,244,248,.85) 0%, rgba(240,244,248,0) 72%),
        radial-gradient(ellipse 44% 100% at 66% 60%, rgba(240,244,248,.9) 0%, rgba(240,244,248,0) 72%), radial-gradient(ellipse 36% 90% at 90% 40%, rgba(240,244,248,.85) 0%, rgba(240,244,248,0) 72%); }
    @keyframes wk-fog { 0% { transform:translateX(-4%) scaleX(1) scaleY(.96); opacity:calc(var(--fog-opacity,.15) * .62); } 50% { transform:translateX(4%) scaleX(1.06) scaleY(1.04); opacity:var(--fog-opacity,.15); } 100% { transform:translateX(-4%) scaleX(1) scaleY(.96); opacity:calc(var(--fog-opacity,.15) * .62); } }

    .top, .spr, .hrs { position:relative; z-index:2; }
    .top { display:flex; align-items:flex-start; gap:10px; }
    .cur { flex:1; min-width:0; display:flex; align-items:center; gap:12px; min-height:80px; }
    .cur img, .cur ha-icon, .cur .mi, .cur .mi svg { width:80px; height:80px; --mdc-icon-size:80px; display:flex; align-items:center; justify-content:center; color:#c7c7cc; flex:none; }
    .cur .ct { min-width:0; overflow:hidden; }
    .cur .cs { white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    .cur .cn { font-size:17px; font-weight:500; line-height:22px; color:var(--primary-text-color); display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; overflow-wrap:anywhere; hyphens:auto; }
    .cur .cn .w1 { display:block; }
    .cur .cs { font-size:12px; line-height:1.3; color:var(--secondary-text-color); margin-top:2px; }
    .tmp { display:flex; flex-direction:column; align-items:flex-end; gap:2px; flex:none; cursor:pointer; }
    .tmp .tr0 { display:flex; align-items:center; justify-content:flex-end; gap:1px; height:22px; align-self:flex-end; margin-right:-4px; }
    .tmp .tv0 { font-size:17px; font-weight:500; line-height:22px; color:var(--primary-text-color); font-variant-numeric:tabular-nums; white-space:nowrap; }
    .tmp .tr0.pi { background:rgba(255,255,255,.08); box-shadow:inset 0 0 0 .5px rgba(255,255,255,.16); border-radius:14px; height:28px; padding:0 6px 0 10px; margin:-3px -2px -3px 0; }
    .cur .ck, .tmp .ck { font-size:10px; font-weight:500; letter-spacing:.06em; text-transform:uppercase; color:var(--secondary-text-color); line-height:13px; white-space:nowrap; }
    .tmp .tg { display:flex; align-items:flex-end; } .tmp .tl { display:flex; flex-direction:column; align-items:flex-start; } .tmp .tg .si { margin:0 -7px -5px -3px; }
    .tmp .tl .ck { font-size:6.5px; line-height:7px; letter-spacing:.09em; margin:0 0 -3px 1px; }
    /* v1.92: Glanz bei neuem Messwert */
    .tmp .tl .ck.go { background:linear-gradient(100deg, var(--secondary-text-color) 40%, #fff 50%, var(--secondary-text-color) 60%); background-size:300% 100%; background-position:100% 0; -webkit-background-clip:text; background-clip:text; color:transparent; animation:wk-sh 1.2s ease-in-out 1 forwards; }
    @keyframes wk-sh { from { background-position:100% 0; } to { background-position:0 0; } }
    .tmp .tv0 { transition:color .6s, text-shadow .6s; } .tmp .tv0.go { color:#fff; text-shadow:0 0 8px rgba(255,255,255,.35); }
    @media (prefers-reduced-motion: reduce) { .tmp .tl .ck.go { animation:none; } }
    .tmp .lq { display:flex; flex-direction:column; align-items:flex-end; justify-content:center; margin-right:6px; line-height:9px; text-align:right; } .tmp .lq b { font-size:7.5px; font-weight:600; letter-spacing:.08em; color:#30d158; } .tmp .lq span { font-size:9px; color:var(--secondary-text-color); margin-top:1px; }
    .tmp .lv { width:7px; height:7px; border-radius:50%; background:#8e8e93; flex:none; margin-right:6px; align-self:center; } .tmp .lv.on { background:#30d158; animation:wklv 2s ease-out infinite; }
    @keyframes wklv { 0% { box-shadow:0 0 0 0 rgba(48,209,88,.55); } 70% { box-shadow:0 0 0 6px rgba(48,209,88,0); } 100% { box-shadow:0 0 0 0 rgba(48,209,88,0); } }
    .tmp .tq { display:inline-flex; align-items:center; gap:3px; font-size:12px; line-height:16px; color:var(--secondary-text-color); white-space:nowrap; margin-top:1px; } .tmp .tq ha-icon { --mdc-icon-size:13px; display:flex; }
    .tmp .th { display:inline-flex; align-items:center; gap:4px; font-size:11px; font-weight:500; line-height:18px; padding:0 8px; border-radius:9px; white-space:nowrap; margin-top:4px; } .tmp .th ha-icon { --mdc-icon-size:13px; display:flex; }
    .tmp .si, .tmp .si svg, .tmp img { width:38px; height:38px; } .tmp .tr0 .si { margin:-8px -6px -8px -7px; }
    .tmp .tg .tpf { display:inline-block; width:12px; height:16px; margin:0 0 4px 4px; flex:none; } .tmp .tg .tpf.tp2 { margin-left:13px; } .tmp .tg .si.spu { margin:0 -7px -10px -9px; } .tmp .tg .si.spd { margin:0 -7px -4px -9px; } .tmp .tg .si.th, .tmp .tg .si.th svg { width:19px; height:23px; } .tmp .tg .si.th { margin:0 -14px 2px -1px; } .cur .mi { margin-left:-18px; } .cur .mi.o { margin-left:-7px; margin-right:-14px; } /* v2.41: Zustandstext naeher am Icon */ /* v2.36: eigene Icons haben weniger Rand links */ /* v2.30: Wolke und Pfeile buendig mit 'LETZTE 24 STUNDEN' bzw. Rueckblick/Ausblick */ /* v2.28: zugeschnitten, Thermometer so gross wie vorher (~21 px), dicht an der Zahl, rechtsbuendig */
    .spr { cursor:pointer; } .spr:empty { display:none; }
    .spk { position:relative; height:124px; } .spi { position:absolute; top:0; bottom:0; left:30px; right:0; } .spi svg { position:absolute; inset:0; display:block; width:100%; height:100%; }
    .yax { position:absolute; left:0; top:0; bottom:0; width:28px; } .yax span { position:absolute; right:0; transform:translateY(-50%); font-size:9px; line-height:10px; color:var(--secondary-text-color); font-variant-numeric:tabular-nums; white-space:nowrap; }
    .sax { position:relative; height:12px; margin:-9px 0 0 30px; z-index:1; } .sax span { position:absolute; top:1px; transform:translateX(-50%); font-size:9px; line-height:10px; color:var(--secondary-text-color); white-space:nowrap; }
    .spk .ml { position:absolute; display:flex; flex-direction:column; align-items:center; padding:0 4px; border-radius:5px; background:rgba(28,28,30,.7); border:.5px solid rgba(255,255,255,.1);
      font-size:9px; line-height:10px; white-space:nowrap; color:var(--primary-text-color); font-variant-numeric:tabular-nums; }
    .slg { margin:4px 0 0 30px; padding:5px 10px 3px; border:.5px solid rgba(255,255,255,.07); border-radius:10px; background:rgba(255,255,255,.015); display:grid; grid-template-columns:1.3fr 1fr 1fr 1fr; align-items:stretch; column-gap:0; font-size:11px; line-height:14px; color:var(--secondary-text-color); font-variant-numeric:tabular-nums; }
    .slg > span { display:flex; align-items:center; justify-content:flex-end; white-space:nowrap; padding:3px 0 3px 12px; border-top:.5px solid rgba(235,235,245,.12); } .slg > span:nth-child(-n+4) { border-top:0; padding-top:0; padding-bottom:2px; } .slg > .ll { padding-left:0; justify-content:flex-start; gap:5px; } .slg > .lh { font-size:10px; } .slg > .ll { display:inline-flex; align-items:center; gap:5px; text-align:left; } .slg b { font-weight:500; color:var(--primary-text-color); }
    .lgr { display:inline-flex; align-items:center; gap:3px; font-size:10px; line-height:13px; color:var(--secondary-text-color); font-variant-numeric:tabular-nums; white-space:nowrap; }
    .lgr b { font-weight:500; color:var(--primary-text-color); }
    .lgr em { font-style:normal; margin:0 1px; }
    .lgr .sw { width:10px; height:2px; border-radius:1px; margin-right:2px; background:linear-gradient(90deg,var(--c1),var(--c2)); }
    .lgr .sw.d { background:repeating-linear-gradient(90deg,var(--c1) 0 3px,transparent 3px 5px); }
    .spk .ml i { font-style:normal; color:var(--secondary-text-color); }
    .spi { touch-action:pan-y; cursor:pointer; }
    .spi .scl { position:absolute; top:12%; bottom:10%; width:1px; margin-left:-.5px; background:rgba(255,255,255,.65); opacity:0; pointer-events:none; transition:opacity .15s; }
    .spi .scd, .spi .scy { position:absolute; width:9px; height:9px; margin:-4.5px 0 0 -4.5px; border-radius:50%; border:2px solid #fff; box-sizing:border-box; opacity:0; pointer-events:none; transition:opacity .15s; }
    .spi .scy { width:7px; height:7px; margin:-3.5px 0 0 -3.5px; border-width:1.5px; border-color:rgba(255,255,255,.7); }
    .spi .sct { position:absolute; top:-8px; transform:translateX(-50%); background:rgba(28,28,40,.88); border:.5px solid rgba(255,255,255,.15); border-radius:8px; padding:3px 7px; font-size:11px; line-height:14px; color:#fff; white-space:nowrap; pointer-events:none; opacity:0; transition:opacity .15s; z-index:3; font-variant-numeric:tabular-nums; }
    .spi .sct b { font-weight:500; }
    .spi .sct .tr { display:flex; align-items:center; gap:5px; }
    .spi .sct .tv { margin-left:auto; padding-left:8px; }
    .spi .sct .ty { color:var(--secondary-text-color); }
    .spi .sct .td { color:var(--secondary-text-color); font-size:10px; margin-top:1px; border-top:.5px solid rgba(255,255,255,.12); padding-top:2px; }
    .spi .sct .lg { display:inline-flex; align-items:center; width:18px; position:relative; }
    .spi .sct .lgd { position:absolute; left:5px; width:7px; height:7px; border-radius:50%; box-sizing:border-box; z-index:1; }
    .spi .sct .lgl { width:18px; height:2px; border-radius:1px; }
    .spi .sct .lgl.d { background:repeating-linear-gradient(90deg,var(--c) 0 3px,transparent 3px 5px); }
    .spi.scr .ml { opacity:.25; }
    .seg { position:relative; z-index:2; display:flex; align-items:center; justify-content:space-between; margin:2px 0 6px; }
    .seg .sh .kz { display:none; } @container (max-width: 380px) { .seg .sh .lg { display:none; } .seg .sh .kz { display:inline; } }
    .seg .sh { font-size:11px; font-weight:500; letter-spacing:.05em; text-transform:uppercase; color:var(--secondary-text-color); }
    .seg .ic { position:relative; isolation:isolate; touch-action:pan-y; display:inline-flex; background:rgba(118,118,128,.2); border-radius:var(--kasten-rundung,18px); padding:2px; }
    .seg .ic span { font-size:11px; line-height:14px; padding:5px 11px; border-radius:var(--kasten-rundung,18px); color:var(--secondary-text-color); cursor:pointer; -webkit-tap-highlight-color:transparent; }
    .seg .ic span.on { background:var(--auswahl-pille,rgba(255,255,255,.2)); color:#fff; }
    .hero.s-past .hrs, .hero.s-next .spr { display:none; }
    .hrs { display:flex; }
    .h { flex:1; display:flex; flex-direction:column; align-items:center; gap:2px; font-size:11px; color:var(--secondary-text-color); min-width:0; }
    .si { display:flex; align-items:center; justify-content:center; flex:none; }
    /* v1.45: animierte Symbole auf eigener Grafikebene - jedes Animationsbild zeichnet sonst die ganze Glas-Karte (Unschaerfe) neu -> Ruckeln */
    .si, .cur .mi { will-change:transform; transform:translateZ(0); contain:layout paint; backface-visibility:hidden; }
    .si svg, .si ha-icon { display:block; }
    .h .tv { font-size:13px; color:var(--primary-text-color); font-variant-numeric:tabular-nums; }
    .h .tb { position:relative; display:block; align-self:stretch; height:2px; margin:3px 0 4px; }
    .h .tb b { position:absolute; left:50%; top:50%; width:5px; height:5px; margin:-2.5px 0 0 -2.5px; border-radius:50%; }
    .h:first-child .tb { border-radius:2px 0 0 2px; margin-left:6px; } .h:last-child .tb { border-radius:0 2px 2px 0; margin-right:6px; }
    .h .t { color:var(--primary-text-color); opacity:.85; }
    .h .t.n { color:${C.orange}; opacity:1; }
    .h img, .h ha-icon, .h .si, .h .si svg { width:26px; height:26px; --mdc-icon-size:22px; display:flex; align-items:center; justify-content:center; color:#c7c7cc; }
    .h .p { font-variant-numeric:tabular-nums; }
    .h .p.wet { color:${C.teal}; }
    .fold { padding:0 16px; }
    .fh { display:flex; align-items:center; gap:16px; height:44px; cursor:pointer; user-select:none; -webkit-tap-highlight-color:transparent; border-bottom:0.5px solid var(--divider-color, rgba(128,128,128,.3)); margin:8px 0 4px; }
    .fh .ft { flex:0 0 28px; width:28px; height:28px; border-radius:7px; background:rgba(118,118,128,.28); display:flex; align-items:center; justify-content:center; }
    .fh .ft ha-icon { --mdc-icon-size:20px; color:#fff; display:flex; }
    .fh .lbl { flex:1; font-weight:500; font-size:14px; text-transform:uppercase; letter-spacing:.04em; color:var(--primary-text-color); }
    .fh .fx { font-size:11px; color:var(--secondary-text-color); display:flex; align-items:center; gap:4px; white-space:nowrap; }
    .fh .fx ha-icon { --mdc-icon-size:15px; display:flex; }
    .fh .fx .cnt { font-size:12px; }
    .fb { display:grid; grid-template-rows:1fr; transition:grid-template-rows .3s ease; }
    .fold.closed .fb { grid-template-rows:0fr; }
    .fi { overflow:hidden; min-height:0; }
    .w { background:rgba(118,118,128,.12); border-radius:var(--kasten-rundung,18px); padding:8px 10px; margin-bottom:4px; cursor:pointer; -webkit-tap-highlight-color:transparent; }
    .w:last-child { margin-bottom:8px; }
    .w .row { display:flex; align-items:center; gap:10px; }
    .w .bx { flex:0 0 30px; width:30px; height:30px; border-radius:8px; display:flex; align-items:center; justify-content:center; }
    .w .bx ha-icon { --mdc-icon-size:18px; display:flex; }
    .w .bx img { width:24px; height:24px; object-fit:contain; }
    .w .tx { flex:1; min-width:0; }
    .w .nm { font-size:14px; line-height:1.3; color:var(--primary-text-color); }
    .w .tg { font-size:11px; padding:1px 6px; border-radius:6px; margin-left:4px; white-space:nowrap; }
    .w .sb { font-size:12px; line-height:1.35; color:var(--secondary-text-color); }
    .w .cv { --mdc-icon-size:18px; color:var(--secondary-text-color); display:flex; transition:transform .25s; }
    .w.op .cv { transform:rotate(180deg); }
    .w .ds { display:grid; grid-template-rows:0fr; transition:grid-template-rows .25s ease; }
    .w.op .ds { grid-template-rows:1fr; }
    .w .ds > div { overflow:hidden; min-height:0; font-size:12px; line-height:1.5; color:var(--primary-text-color); opacity:.85; padding-left:40px; white-space:pre-line; }
    .w.op .ds > div { padding-top:6px; padding-bottom:2px; }
    .w .ds > div { position:relative; } .w .km { position:absolute; left:0; top:6px; width:30px; display:flex; justify-content:center; padding:2px 0; color:var(--secondary-text-color); opacity:.45; cursor:pointer; } .w .km ha-icon { --mdc-icon-size:15px; display:flex; } /* v1.93: Kartensymbol unten rechts -> Warnkarte */
    .w .ds b { font-weight:400; color:var(--secondary-text-color); }
    .w.adv { opacity:.7; }
    .fsc { overflow-x:auto; overflow-y:hidden; -webkit-overflow-scrolling:touch; scrollbar-width:none; overscroll-behavior-x:contain; }
    .fsc::-webkit-scrollbar { display:none; }
    .fsc.snap { scroll-snap-type:x mandatory; }
    .fsc.snap .fin > .cg:first-child > .cc { scroll-snap-align:start; }
    /* schmale Karte (iPad 3 Spalten): kompakter Kopf, Vorhersage seitlich scrollbar */
    @container (max-width: 380px) {
      .hd { font-size:var(--ha-card-header-font-size, 22px); line-height:40px; padding:10px 12px 2px; }
      .hero, .tst { margin-left:12px; margin-right:12px; } .tst { padding:0 0 10px; }
      .fold { padding:0 12px; }
      .cur img, .cur ha-icon, .cur .mi, .cur .mi svg { width:66px; height:66px; --mdc-icon-size:66px; } .cur .mi { margin-left:-15px; } .cur .mi.o { margin-left:-6px; margin-right:-11px; } .cur { min-height:66px; } .cur { gap:8px; } .cur .cn { font-size:15px; } .tmp .tv0 { font-size:15px; } .cur .cs .cl { display:none; } .tmp .si, .tmp .si svg { width:34px; height:34px; } .spk { height:112px; } .hero { padding:8px 8px 10px; } .htop { margin:-8px -8px 0; padding:8px 8px 10px; }
      .fh .fx .vb, .fh .fx .vb + .dt { display:none; }

      .h img, .h ha-icon, .h .si, .h .si svg { width:22px; height:22px; --mdc-icon-size:20px; }
    }
    @container (max-width: 300px) { .h:nth-child(n+5) { display:none; } .h:nth-child(4) .tb { border-radius:0 2px 2px 0; margin-right:6px; } }
    .h .pa { font-size:11px; line-height:13px; color:var(--secondary-text-color); white-space:nowrap; display:flex; align-items:center; gap:1px; font-variant-numeric:tabular-nums; } .h .pa small { font-size:9px; } .h .pa ha-icon { --mdc-icon-size:9px; width:9px; height:9px; display:flex; }
    .cg .cc.dc { cursor:pointer; border-radius:8px; padding:2px 0; -webkit-tap-highlight-color:transparent; transition:background .2s; } .cg .cc.dc.sel { background:rgba(255,255,255,.1); }
    .dp { background:rgba(118,118,128,.14); border-radius:var(--kasten-rundung,18px); padding:8px 4px 8px; margin:0 0 10px; }
    .dpt { display:flex; align-items:center; justify-content:space-between; gap:8px; padding:0 6px 6px; font-size:12px; color:var(--secondary-text-color); } .dpt b { font-weight:500; color:var(--primary-text-color); }
    .dpx { display:flex; cursor:pointer; padding:2px; } .dpx ha-icon { --mdc-icon-size:16px; display:flex; }
    .dh { display:flex; overflow-x:auto; scrollbar-width:none; -webkit-overflow-scrolling:touch; overscroll-behavior-x:contain; } .dh::-webkit-scrollbar { display:none; } .dh .h { flex:0 0 48px; display:flex !important; }
    .cg { display:grid; text-align:center; font-variant-numeric:tabular-nums; }
    .cc { display:flex; flex-direction:column; align-items:center; min-width:0; }
    .cg .d { font-size:15px; color:var(--primary-text-color); }
    .cg .d.n { color:${C.orange}; }
    .cg .dt { font-size:9.5px; line-height:1.1; font-variant-numeric:proportional-nums; letter-spacing:-.15px; margin-top:-2px; color:var(--secondary-text-color); } .cg .dt.n { color:${C.orange}; opacity:.8; }
    .cg .cc > img, .cg .cc > ha-icon, .cg .cc > .si, .cg .cc > .si svg { width:40px; height:40px; --mdc-icon-size:38px; margin-top:4px; display:flex; align-items:center; justify-content:center; color:#c7c7cc; }
    .ca { position:relative; margin:2px 0 0; }
    .ca .sp { position:absolute; top:4px; bottom:4px; border-left:1px dashed rgba(255,255,255,.14); }
    .ca .z0 { position:absolute; left:0; right:0; border-top:1px dashed rgba(100,210,255,.28); }
    .ca .z0l { position:absolute; left:0; font-size:9px; color:rgba(100,210,255,.6); }
    .ca .pt { position:absolute; width:9px; height:9px; margin:-4.5px 0 0 -4.5px; border-radius:50%; }
    .ca .bar { position:absolute; width:9px; margin-left:-4.5px; border-radius:5px; }
    .ca .tn { position:absolute; width:9px; height:9px; margin:-4.5px 0 0 -4.5px; border-radius:50%; background:#fff; box-shadow:0 0 0 2px var(--ha-card-background, var(--card-background-color, #1c1c1e)); }
    .ca .vh, .ca .vl { position:absolute; transform:translateX(-50%); font-size:13px; line-height:14px; white-space:nowrap; font-variant-numeric:tabular-nums; }
    .ca .vh { color:var(--primary-text-color); }
    .ca .vl { color:var(--secondary-text-color); }
    .cg.pr { margin-top:2px; }
    .cg .pb { height:12px; width:62%; display:flex; align-items:flex-end; }
    .cg .pb span { display:block; width:100%; border-radius:2px; }
    .cg .pv { font-size:12px; margin-top:3px; color:var(--secondary-text-color); white-space:nowrap; display:flex; align-items:center; justify-content:center; gap:1px; }
    .cg .pv small { font-size:10px; }
    .cg .pv ha-icon { --mdc-icon-size:9px; width:9px; height:9px; display:flex; flex:none; margin-right:1px; }
    .cg.wd { margin:6px 0 10px; }
    .cg.wd .cc { gap:2px; font-size:12px; color:var(--secondary-text-color); white-space:nowrap; }
    .cg.wd .wa { width:16px; height:16px; display:flex; align-items:center; justify-content:center; }
    .cg.wd .wa ha-icon { --mdc-icon-size:14px; width:14px; height:14px; display:flex; } .cg.wd .wa svg { width:12px; height:12px; display:block; }
    .cg.wd .wv { line-height:14px; }
    .cg.wd small { font-size:10px; }
    .bsvg { display:block; width:100%; }
    .err { padding:10px 16px; font-size:12px; color:${C.red}; }
  `;

  // SVG-Dateien einmal laden und zwischenspeichern; IDs eindeutig machen (Verlaeufe/Masken kollidieren sonst)
  const SVGC = {};
  let svgN = 0;
  const svgText = (url) => SVGC[url] || (SVGC[url] = fetch(url).then((r) => { if (!r.ok) throw new Error(r.status); return r.text(); }).then((t) => {
    const i = t.indexOf('<svg'); if (i < 0) throw new Error('kein svg');
    // v1.44: auch ID-Verweise in <style> (#id) und in SMIL-Startzeiten (begin/end="id.end") umschreiben - sonst starten animierte Regentropfen nicht
    let x = t.slice(i).replace(/<script[\s\S]*?<\/script>/gi, '').replace(/\son\w+="[^"]*"/gi, '');
    const ids = []; x.replace(/\bid="([^"]+)"/g, (m, k) => { ids.push(k); return m; });
    const rx = (k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    if (ids.length) {
      const alt = ids.map(rx).sort((p, q) => q.length - p.length).join('|');
      x = x.replace(/<style([^>]*)>([\s\S]*?)<\/style>/gi, (m, at, css) => `<style${at}>${css.replace(new RegExp('#(' + alt + ')(?![\\w-])', 'g'), '#@@P@@$1')}</style>`);
      x = x.replace(/\b(begin|end)="([^"]*)"/g, (m, k, v) => `${k}="${v.replace(new RegExp('(^|[;\\s])(' + alt + ')\\.', 'g'), '$1@@P@@$2.')}"`);
    }
    return x.replace(/\bid="([^"]+)"/g, 'id="@@P@@$1"').replace(/url\(#([^)]+)\)/g, 'url(#@@P@@$1)').replace(/href="#([^"]+)"/g, 'href="#@@P@@$1"');
  }).catch((e) => { delete SVGC[url]; throw e; }));
  // jede Einfuegung bekommt eigene IDs (gleiches Symbol mehrfach in der Karte)
  // Tendenz-Thermometer (15.12.2026): Saeule in der Farbe/Hoehe des Werts, Pfeile = Tendenz (hoch rot, runter blau, konstant weiss zur Seite)
  let thN = 0;

  // v2.49 (16.12.2026): Option animation: fluss – Tendenz-Winkel als gleichmaessiges Laufband, grosser Pfeil weich und durchgehend
  let FL = false;
  const FLG = { s: [4.5, 2.5, (d, k) => d === 'up' ? (y => `3 ${y + 5} 8 ${y} 13 ${y + 5}`)(16 - k * 4.5) : d === 'down' ? (y => `3 ${y} 8 ${y + 5} 13 ${y}`)(7 + k * 4.5) : (x => `${x} 9 ${x + 5} 14 ${x} 19`)(1 + k * 4.5)],
    t: [27, 9, (d, k) => d === 'up' ? (y => `326 ${y + 22} 350 ${y} 374 ${y + 22}`)(281 - k * 27) : d === 'down' ? (y => `326 ${y} 350 ${y + 22} 374 ${y}`)(237 + k * 27) : (x => `${x} 235 ${x + 22} 259 ${x} 283`)(340 + k * 27)] };
  const flMv = (d, a) => d === 'up' ? `0 ${-a}` : d === 'down' ? `0 ${a}` : `${a} 0`;
  const flussCh = (dir, g) => { const [st, w, P] = FLG[g], c = dir === 'up' ? '#ff453a' : dir === 'down' ? '#0a84ff' : '#ffffff', o = [0, .55, 1, .55, 0]; let s = '';
    for (let k = 0; k < 4; k++) s += `<polyline points="${P(dir, k - 0.5)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o[k]}"><animateTransform attributeName="transform" type="translate" values="0 0;${flMv(dir, st)}" dur="1.6s" repeatCount="indefinite"/><animate attributeName="opacity" values="${o[k]};${o[k + 1]}" dur="1.6s" repeatCount="indefinite"/></polyline>`;
    return s; };
  const bigFluss = (dir) => { const c = dir === 'up' ? '#ff453a' : '#0a84ff', p = dir === 'up' ? '32 44 32 20 26.21 26.89 32 20 37.78 26.89' : '32 20 32 44 26.21 37.11 32 44 37.78 37.11'; let s = '';
    for (let j = 0; j < 2; j++) s += `<polyline points="${p}" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity="0"><animateTransform attributeName="transform" type="translate" values="${flMv(dir, -5)};${flMv(dir, 5)}" calcMode="spline" keySplines="0.3 0 0.7 1" dur="1.2s" begin="${-j * 0.6}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;0" keyTimes="0;.45;1" dur="1.2s" begin="${-j * 0.6}s" repeatCount="indefinite"/></polyline>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${s}</svg>`; };
  // v2.51: grosser Pfeil (stark) fuer tendenz pfeile – Apple-Farben, steigend startet etwas hoeher
  const bigPf = (dir) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><polyline points="${dir === 'up' ? '32 44 32 20 26.21 26.89 32 20 37.78 26.89' : '32 20 32 44 26.21 37.11 32 44 37.78 37.11'}" fill="none" stroke="${dir === 'up' ? '#ff453a' : '#0a84ff'}" stroke-linecap="round" stroke-linejoin="round" stroke-width="3"><animateTransform attributeName="transform" type="translate" values="${dir === 'up' ? '0 -5; 0 -5; 0 -14; 0 -14' : '0 0; 0 0; 0 9; 0 9'}" dur="1.5s" keyTimes="0;0.5;0.9;1" repeatCount="indefinite"/><animate attributeName="opacity" values="0; 1; 1; 0; 0" dur="1.5s" keyTimes="0;0.3;0.8;0.9;1" repeatCount="indefinite"/></polyline></svg>`;
  // v2.55 (16.12.2026): Option animation: aufbau – Winkel erscheinen 1 → 2 → 3 weich, wandern leicht, verblassen gemeinsam
  let AB = false;
  const aufbauPf = (dir) => { const P = FLG.s[2], c = dir === 'up' ? '#ff453a' : dir === 'down' ? '#0a84ff' : '#ffffff', sp = 'calcMode="spline" keySplines="0 0 1 1;0.4 0 0.6 1;0 0 1 1;0.4 0 0.6 1;0 0 1 1"'; let s = '';
    for (let i = 0; i < 3; i++) { const a = (i * 0.13).toFixed(2), b = (i * 0.13 + 0.22).toFixed(2), kt = `0;${a};${b};.6;.86;1`;
      s += `<polyline points="${P(dir, i)}" fill="none" stroke="${c}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" opacity="0"><animateTransform attributeName="transform" type="translate" values="${flMv(dir, -2)};${flMv(dir, -2)};0 0;${flMv(dir, 1)};${flMv(dir, 3)};${flMv(dir, 3)}" keyTimes="${kt}" ${sp} dur="2.8s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;0;.95;.95;0;0" keyTimes="${kt}" ${sp} dur="2.8s" repeatCount="indefinite"/></polyline>`; }
    return `<svg viewBox="0 0 16 28" xmlns="http://www.w3.org/2000/svg" style="display:block;width:100%;height:100%;overflow:visible">${s}</svg>`; };
  // v2.56 (16.12.2026): Option animation: thermo – kleine Winkel mit derselben Animation wie die Winkel im Tendenz-Thermometer (3 s, fast gleichzeitig, weich rein/raus)
  let TA = false;
  const thermoPf = (dir) => { const P = (d, k) => d === 'up' ? (y => `3 ${y + 5} 8 ${y} 13 ${y + 5}`)(17 - k * 5.5) : d === 'down' ? (y => `3 ${y} 8 ${y + 5} 13 ${y}`)(6 + k * 5.5) : (x => `${x} 9 ${x + 5} 14 ${x} 19`)(k * 5.5), c = dir === 'up' ? '#ff453a' : dir === 'down' ? '#0a84ff' : '#ffffff', ks = '.55, 0, .1, 1; .55, 0, .1, 1'; let s = '';
    ['-1s', '-1.1s', '-1.2s'].forEach((b, n) => { s += `<polyline points="${P(dir, n)}" fill="none" stroke="${c}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" opacity="0"><animateTransform attributeName="transform" type="translate" values="${flMv(dir, -5)}; 0 0; ${flMv(dir, 5)}" begin="${b}" dur="2.4s" calcMode="spline" keySplines="${ks}" repeatCount="indefinite"/><animate attributeName="opacity" values="0; 1; 0" begin="${b}" dur="2.4s" calcMode="spline" keySplines="${ks}" repeatCount="indefinite"/></polyline>`; });
    return `<svg viewBox="0 0 16 28" xmlns="http://www.w3.org/2000/svg" style="display:block;width:100%;height:100%;overflow:visible">${s}</svg>`; };
  const thermoSvg = (dir, col, fill) => {
    const id = 'th' + (++thN), y = (300 - Math.min(1, Math.max(0, fill)) * 150).toFixed(1), B = ['-1s', '-1.1s', '-1.2s'], ks = '.55, 0, .1, 1; .55, 0, .1, 1';
    const pc = dir === 'up' ? '#ff453a' : dir === 'down' ? '#0a84ff' : '#ffffff';
    const ch = FL ? flussCh(dir, 't') : B.map((b, n) => {
      const pts = dir === 'up' ? `326 ${281 - n * 27 + 22} 350 ${281 - n * 27} 374 ${281 - n * 27 + 22}` : dir === 'down' ? `326 ${237 + n * 27} 350 ${259 + n * 27} 374 ${237 + n * 27}` : `${340 + n * 27} 235 ${362 + n * 27} 259 ${340 + n * 27} 283`;
      const tv = dir === 'up' ? '0 30; 0 0; 0 -30' : dir === 'down' ? '0 -30; 0 0; 0 30' : '-20 0; 0 0; 20 0';
      return `<polyline points="${pts}" fill="none" stroke="${pc}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" opacity="0"><animateTransform attributeName="transform" type="translate" values="${tv}" begin="${b}" dur="3s" calcMode="spline" keySplines="${ks}" repeatCount="indefinite"/><animate attributeName="opacity" values="0; 1; 0" begin="${b}" dur="3s" calcMode="spline" keySplines="${ks}" repeatCount="indefinite"/></polyline>`;
    }).join('');
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><defs><linearGradient id="${id}a" x1="-7.17" y1="36.31" x2="116.44" y2="250.4" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#515a69" stop-opacity=".05"/><stop offset=".45" stop-color="#6b7280" stop-opacity=".05"/><stop offset="1" stop-color="#384354" stop-opacity=".1"/></linearGradient><linearGradient id="${id}b" x1="-8.67" y1="33.71" x2="117.94" y2="253" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#d4d7dd"/><stop offset=".45" stop-color="#d4d7dd"/><stop offset="1" stop-color="#bec1c6"/></linearGradient></defs>` +
      `<circle cx="256" cy="336" r="36" fill="${col}"/><path d="M256,${y}V336" fill="none" stroke="${col}" stroke-linecap="round" stroke-width="24"><animateTransform attributeName="transform" type="translate" values="0 0; 0 4; 0 0" dur="2s" calcMode="spline" keySplines=".42, 0, .58, 1; .42, 0, .58, 1" repeatCount="indefinite"/></path>` +
      `<path transform="translate(197 117)" d="M115,218.16C115,249.55,89.93,275,59,275S3,249.55,3,218.16a57,57,0,0,1,24-46.6V35.48a32,32,0,1,1,64,0V171.56A57,57,0,0,1,115,218.16ZM63,83H91M63,51H91M63,115H91" stroke-linecap="round" stroke-linejoin="round" stroke-width="6" fill="url(#${id}a)" stroke="url(#${id}b)"/>${ch}</svg>`;
  };
  // v2.45 (16.12.2026): Option tendenz: pfeile – statt Thermometer nur 3 kleine animierte Winkel (rot steigend, weiss konstant, blau fallend; stark = schneller)
  const tendPfeile = (dir, fast) => { if (AB) return aufbauPf(dir); if (TA) return thermoPf(dir); if (FL) return `<svg viewBox="0 0 16 28" xmlns="http://www.w3.org/2000/svg" style="display:block;width:100%;height:100%;overflow:visible">${flussCh(dir, 's')}</svg>`; const d = fast ? 1.4 : 2.4, c = dir === 'up' ? '#ff453a' : dir === 'down' ? '#0a84ff' : '#ffffff'; let s = '';
    for (let i = 0; i < 3; i++) { const b = (-i * d / 3).toFixed(2); let pts, mv;
      if (dir === 'up') { const y = 16 - i * 4.5; pts = `3 ${y + 5} 8 ${y} 13 ${y + 5}`; mv = '0 4;0 -4'; }
      else if (dir === 'down') { const y = 7 + i * 4.5; pts = `3 ${y} 8 ${y + 5} 13 ${y}`; mv = '0 -4;0 4'; }
      else { const x = 1 + i * 4.5; pts = `${x} 9 ${x + 5} 14 ${x} 19`; mv = '-2 0;2 0'; }
      s += `<polyline points="${pts}" fill="none" stroke="${c}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" opacity="0"><animateTransform attributeName="transform" type="translate" values="${mv}" dur="${d}s" begin="${b}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;.95;0" dur="${d}s" begin="${b}s" repeatCount="indefinite"/></polyline>`; }
    return `<svg viewBox="0 0 16 28" xmlns="http://www.w3.org/2000/svg" style="display:block;width:100%;height:100%;overflow:visible">${s}</svg>`; };
  const TPF = { 'Stark Steigend': ['up', 1], 'Steigend': ['up', 0], 'Konstant': ['flat', 0], 'Fallend': ['down', 0], 'Stark Fallend': ['down', 1] };
  const THDIR = { 'Steigend': 'up', 'Fallend': 'down', 'Konstant': 'flat' };
  // v2.31 (15.12.2026): Wetter-Icons im Stil 'Weich' (Option icon_stil: weich) - in der Karte erzeugt statt aus /local/wettericons
  let wN = 0, wF = false; // wF = flacher Stil (Option icon_stil: flach)
  const WCL = 'M19.5 44.5h26a8.2 8.2 0 0 0 .9-16.35A12.2 12.2 0 0 0 23.3 26a9.3 9.3 0 0 0-3.8 18.5z';
  const wCloud = (x, y, s, dark, flash, sl) => {
    const id = 'wc' + (++wN), c0 = dark ? '#d1d1d6' : '#ffffff', c1 = dark ? '#aeaeb2' : '#f2f2f7', c2 = dark ? '#636366' : '#c7c7cc';
    const fl = flash ? `<path d="${WCL}" fill="#fff6c2" opacity="0"><animate attributeName="opacity" values="0;0;.8;0;0;.6;0;0" keyTimes="0;.3;.33;.38;.7;.73;.78;1" dur="${3.4 * sl}s" repeatCount="indefinite"/></path>` : '';
    return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c0}"/><stop offset=".55" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient><filter id="${id}f" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="1.6" stdDeviation="1.6" flood-color="#000" flood-opacity=".28"/></filter></defs>` +
      `<g transform="translate(${x} ${y}) scale(${s})"><g><animateTransform attributeName="transform" type="translate" values="0 0;1.3 0;0 0" dur="${5 * sl}s" repeatCount="indefinite"/>${wF ? `<path d="${WCL}" fill="${dark ? '#8e8e93' : '#ffffff'}"/>` : `<path d="${WCL}" fill="url(#${id})" filter="url(#${id}f)"/>`}${fl}</g></g>`;
  };
  const wSun = (cx, cy, r, sl, dreht) => {
    const id = 'ws' + (++wN), L = r + 5, a1 = (r + 4.5).toFixed(1);
    const rays = Array.from({ length: 8 }, (_, i) => `<line x1="${cx}" y1="${(cy - r - 3.5).toFixed(1)}" x2="${cx}" y2="${(cy - L).toFixed(1)}" transform="rotate(${i * 45} ${cx} ${cy})"><animate attributeName="y2" values="${(cy - a1).toFixed(1)};${(cy - r - 8.5).toFixed(1)};${(cy - a1).toFixed(1)}" dur="${2 * sl}s" repeatCount="indefinite"/></line>`).join('');
    const spin = dreht ? `<animateTransform attributeName="transform" type="rotate" from="0 ${cx} ${cy}" to="360 ${cx} ${cy}" dur="${14 * sl}s" repeatCount="indefinite"/>` : '';
    return `<defs><radialGradient id="${id}" cx="38%" cy="35%" r="72%"><stop offset="0" stop-color="#fff6c8"/><stop offset=".5" stop-color="#ffd60a"/><stop offset="1" stop-color="#ff9f0a"/></radialGradient></defs>` +
      `<g stroke="#ffd60a" stroke-width="${(r / 4).toFixed(1)}" stroke-linecap="round">${spin}${rays}</g><circle cx="${cx}" cy="${cy}" r="${r}" fill="${wF ? '#ffd60a' : `url(#${id})`}"/>`;
  };
  // Mond in der aktuellen Phase (k = beleuchteter Anteil 0..1, zu = zunehmend), goldene Farbe wie Variante 'Goldener Mond'
  const wMoon = (cx, cy, r, k, zu, sl) => {
    const id = 'wm' + (++wN); k = Math.max(0, Math.min(1, isNaN(k) ? 0.5 : k));
    const side = zu ? 1 : 0, rx = Math.abs(1 - 2 * k) * r, sw = k < 0.5 ? 1 - side : side;
    const mf = wF ? '#ffd60a' : `url(#${id})`, lit = k > 0.97 ? `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${mf}"/>` : k < 0.03 ? '' : `<path d="M${cx} ${cy - r}A${r} ${r} 0 0 ${side} ${cx} ${cy + r}A${rx.toFixed(2)} ${r} 0 0 ${sw} ${cx} ${cy - r}Z" fill="${mf}"/>`;
    return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset="1" stop-color="#ffcc33"/></linearGradient></defs>` +
      `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffe680" opacity=".12"/><g${wF ? '' : ' style="filter:drop-shadow(0 0 4px rgba(255,214,10,.45))"'}>${lit}<animate attributeName="opacity" values=".88;1;.88" dur="${4 * sl}s" repeatCount="indefinite"/></g>`;
  };
  const wStars = (sl) => [[48, 14, 1.4, 0], [55, 28, 1, 0.9], [42, 8, 0.9, 1.7]].map(([x, y, r, d]) => `<path d="M${x} ${y - r * 2}l${r * .5} ${r * 1.5} ${r * 1.5} ${r * .5}-${r * 1.5} ${r * .5}-${r * .5} ${r * 1.5}-${r * .5}-${r * 1.5}-${r * 1.5}-${r * .5} ${r * 1.5}-${r * .5}z" fill="${wF ? '#ffd60a' : '#ffe680'}"><animate attributeName="opacity" values="1;.2;1" dur="${2.6 * sl}s" begin="${d}s" repeatCount="indefinite"/></path>`).join('');
  const wDrops = (xs, y0, sl) => xs.map((x, i) => { const t = (0.95 * sl).toFixed(2), b = (i * 0.27 * sl).toFixed(2); return `<line x1="${x + 2}" y1="${y0}" x2="${x - 2}" y2="${y0 + 8}" stroke="${wF ? '#0a84ff' : '#409cff'}" stroke-width="2.3" stroke-linecap="round"><animateTransform attributeName="transform" type="translate" values="1.5 -4;-1.5 5" dur="${t}s" begin="${b}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.2;.7;1" dur="${t}s" begin="${b}s" repeatCount="indefinite"/></line>`; }).join('');
  const wSnow = (pts, sl) => pts.map(([x, y, r], i) => { const t = (2.8 * sl).toFixed(2), b = (i * 0.93 * sl).toFixed(2); return `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"><animateTransform attributeName="transform" type="translate" values="0 -4;1.5 3;-0.5 9" dur="${t}s" begin="${b}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.15;.75;1" dur="${t}s" begin="${b}s" repeatCount="indefinite"/></circle>`; }).join('');
  const wGrains = (xs, y0, sl) => xs.map((x, i) => `<circle cx="${x}" cy="${y0}" r="2" fill="#f2f2f7"><animateTransform attributeName="transform" type="translate" values="0 -3;0 6" dur="${(0.9 * sl).toFixed(2)}s" begin="${(i * 0.3 * sl).toFixed(2)}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;0" dur="${(0.9 * sl).toFixed(2)}s" begin="${(i * 0.3 * sl).toFixed(2)}s" repeatCount="indefinite"/></circle>`).join('');
  // Blitz immer sichtbar, blitzt abwechselnd hell auf (zweimal je Zyklus)
  const wBolt = (sl) => { const id = 'wb' + (++wN), P = 'M35 36l-9 14h6.5l-4.5 12 13-16.5h-6.5l4.5-9.5z', d = (3.4 * sl).toFixed(2);
    return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe066"/><stop offset="1" stop-color="#ff9f0a"/></linearGradient></defs><path d="${P}" fill="${wF ? '#ffd60a' : `url(#${id})`}"/>` +
      `<path d="${P}" fill="#fffbe6" opacity="0"${wF ? '' : ' style="filter:drop-shadow(0 0 4px rgba(255,214,10,.95))"'}><animate attributeName="opacity" values="0;0;1;0;0;1;0;0" keyTimes="0;.3;.33;.38;.7;.73;.78;1" dur="${d}s" repeatCount="indefinite"/></path>`; };
  const wIcon = (c, o) => {
    const sl = o.klein ? 1.4 : 1; let b = ''; wF = !!o.flach;
    switch (c) {
      case 'sunny': b = wSun(32, 32, 11, sl, o.dreht); break;
      case 'clear-night': b = wMoon(30, 34, 14, o.k, o.zu, sl) + wStars(sl); break;
      case 'partlycloudy': b = wSun(24, 22, 9, sl, o.dreht) + wCloud(4, 6, 0.95, false, false, sl); break;
      case 'partlycloudy-night': b = wMoon(24, 22, 10, o.k, o.zu, sl) + wCloud(4, 6, 0.95, false, false, sl); break;
      case 'cloudy': b = wCloud(-8, -4, 0.85, true, false, sl) + wCloud(2, 4, 1, false, false, sl); break;
      case 'fog': b = wCloud(0, -6, 1, false, false, sl) + [44, 50, 56].map((y, i) => `<line x1="${14 + i * 3}" y1="${y}" x2="${50 - i * 2}" y2="${y}" stroke="#c7c7cc" stroke-width="2" stroke-linecap="round" opacity=".85"><animateTransform attributeName="transform" type="translate" values="0 0;${i % 2 ? -3 : 3} 0;0 0" dur="${4 * sl}s" repeatCount="indefinite"/></line>`).join(''); break;
      case 'rainy': b = wCloud(0, -9, 1, false, false, sl) + wDrops([24, 33, 42], 44, sl); break;
      case 'pouring': b = wCloud(0, -9, 1, false, false, sl) + wDrops([20, 28, 36, 44], 44, sl) + wDrops([32], 54, sl); break;
      case 'snowy': b = wCloud(0, -9, 1, false, false, sl) + wSnow([[23, 49, 1.6], [33, 52, 2.1], [42, 48, 1.4]], sl); break;
      case 'snowy-rainy': b = wCloud(0, -9, 1, false, false, sl) + wDrops([23, 41], 44, sl) + wSnow([[32, 51, 1.9]], sl); break;
      case 'hail': b = wCloud(0, -9, 1, false, false, sl) + wGrains([23, 33, 43], 48, sl) + wGrains([28, 38], 56, sl); break;
      case 'lightning': b = wCloud(0, -10, 1, true, true, sl) + wBolt(sl); break;
      case 'lightning-rainy': b = wCloud(0, -10, 1, true, true, sl) + wBolt(sl) + wDrops([20, 46], 42, sl); break;
      case 'windy': case 'windy-variant': b = [['M8 24h30a6 6 0 1 0-6-6', 0.8], ['M8 32h42a6 6 0 1 1-6 6', 1], ['M8 40h22a5 5 0 1 1-5 5', 0.8]].map(([p, op], i) => `<path d="${p}" fill="none" stroke="#fff" stroke-opacity="${op}" stroke-width="2.1" stroke-linecap="round" stroke-dasharray="70"><animate attributeName="stroke-dashoffset" values="70;0;0;-70" keyTimes="0;.4;.7;1" dur="${3 * sl}s" begin="${i * 0.3}s" repeatCount="indefinite"/></path>`).join(''); break;
      default: b = `<path d="M32 10l24 42H8z" fill="none" stroke="#ff453a" stroke-width="3" stroke-linejoin="round"/><line x1="32" y1="26" x2="32" y2="38" stroke="#ff453a" stroke-width="3.2" stroke-linecap="round"/><circle cx="32" cy="45" r="2" fill="#ff453a"/>`;
    }
    return `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" style="overflow:visible">${b}</svg>`;
  };
  // v2.33 (15.12.2026): icon_stil 'optimiert' – Martins bisherige Icons (Meteocons-Form) in Apple-Farben, Mond in echter Phase (wiegt, 2 Goldsterne), Schnee mit Tiefe, Gewitter mit grauer Wolke und doppelt blinkendem Blitz; Sonne golden/rot zur goldenen Stunde bzw. Morgen-/Abendrot
  let oN = 0;
  const OCL = 'M46.5,31.5l-.32,0a10.49,10.49,0,0,0-19.11-8,7,7,0,0,0-10.57,6,7.21,7.21,0,0,0,.1,1.14A7.5,7.5,0,0,0,18,45.5a4.19,4.19,0,0,0,.5,0v0h28a7,7,0,0,0,0-14Z';
  const oCloud = (dark, drift, glow) => { const id = 'oc' + (++oN);
    return `<defs><linearGradient id="${id}" x1="22.56" y1="21.96" x2="39.2" y2="50.8" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${dark ? '#d1d5db' : '#f3f7fe'}"/><stop offset=".45" stop-color="${dark ? '#c7cbd3' : '#f3f7fe'}"/><stop offset="1" stop-color="${dark ? '#9ca3af' : '#deeafb'}"/></linearGradient></defs>` +
      `<g>${drift ? `<animateTransform attributeName="transform" type="translate" values="-${drift} 0;${drift} 0;-${drift} 0" dur="7s" repeatCount="indefinite"/>` : ''}<path d="${OCL}" stroke="${dark ? '#b8bdc6' : '#e6effc'}" stroke-miterlimit="10" stroke-width=".5" fill="url(#${id})"/>${glow || ''}</g>`; };
  const OSUN = { normal: ['#ffd60a', '#ff9f0a', '#ffc300', '#ffd60a'], gold: ['#ffc93c', '#ff8c1a', '#ffa31a', '#ffb340'], rot: ['#ff9f0a', '#ff5e3a', '#ff7a2e', '#ff8a3d'] };
  const oSun = (big, tint) => { const id = 'os' + (++oN), c = OSUN[tint] || OSUN.normal;
    const g = `<defs><linearGradient id="${id}" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset=".45" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient></defs>`;
    return big ? g + `<circle cx="32" cy="32" r="10.5" stroke="${c[2]}" stroke-miterlimit="10" stroke-width=".5" fill="url(#${id})"/><path d="M32,15.71V9.5m0,45V48.29M43.52,20.48l4.39-4.39M16.09,47.91l4.39-4.39m0-23-4.39-4.39M47.91,47.91l-4.39-4.39M15.71,32H9.5m45,0H48.29" fill="none" stroke="${c[3]}" stroke-linecap="round" stroke-miterlimit="10" stroke-width="3"><animateTransform attributeName="transform" dur="45s" values="0 32 32; 360 32 32" repeatCount="indefinite" type="rotate"/></path>`
      : g + `<circle cx="19" cy="24" r="5" stroke="${c[2]}" stroke-miterlimit="10" stroke-width=".5" fill="url(#${id})"/><path d="M19,15.67V12.5m0,23V32.33m5.89-14.22,2.24-2.24M10.87,32.13l2.24-2.24m0-11.78-2.24-2.24M27.13,32.13l-2.24-2.24M7.5,24h3.17M30.5,24H27.33" fill="none" stroke="${c[3]}" stroke-linecap="round" stroke-miterlimit="10" stroke-width="2"><animateTransform attributeName="transform" type="rotate" values="0 19 24; 360 19 24" dur="45s" repeatCount="indefinite"/></path>`; };
  // v2.82: Sonnenauf-/-untergang – halbe Sonne am Horizont, Pfeil wippt nach oben (golden) bzw. unten (Abendrot)
  const oHoriz = (up) => { const id = 'oh' + (++oN), c = up ? OSUN.normal : OSUN.rot;
    return `<defs><linearGradient id="${id}" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset=".45" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient><clipPath id="${id}c"><rect x="0" y="0" width="64" height="37"/></clipPath></defs>` +
      `<g clip-path="url(#${id}c)"><circle cx="32" cy="37" r="10.5" fill="url(#${id})" stroke="${c[2]}" stroke-width=".5"/><path d="M32 20.5V15.5M43.7 25.3L47.2 21.8M20.3 25.3L16.8 21.8M48.5 35.5H53.5M15.5 35.5H10.5" fill="none" stroke="${c[3]}" stroke-width="3" stroke-linecap="round"/></g>` +
      `<line x1="10" y1="40" x2="54" y2="40" stroke="#e6effc" stroke-width="3" stroke-linecap="round"/>` +
      `<path d="${up ? 'M26 54.5L32 48.5L38 54.5' : 'M26 48.5L32 54.5L38 48.5'}" fill="none" stroke="${c[3]}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><animateTransform attributeName="transform" type="translate" values="${up ? '0 1.5;0 -1;0 1.5' : '0 -1;0 1.5;0 -1'}" dur="2.4s" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1" repeatCount="indefinite"/></path>`; };
  // Mond (N2): echte Phase, zarte Krater, wiegt langsam (A7); sterne = 2 goldene Funkelsterne (A8)
  let wpN = 0; // v2.43: IDs der Windpfeil-Verlaeufe
  const oMoon = (cx, cy, r, k, zu, sterne) => { const id = 'om' + (++oN); k = Math.max(0, Math.min(1, isNaN(k) ? 0.5 : k));
    const side = zu ? 1 : 0, rx = Math.abs(1 - 2 * k) * r, sw = k < 0.5 ? 1 - side : side;
    const sh = k > 0.97 ? `<circle cx="${cx}" cy="${cy}" r="${r}"/>` : k < 0.03 ? '' : `<path d="M${cx} ${cy - r}A${r} ${r} 0 0 ${side} ${cx} ${cy + r}A${rx.toFixed(2)} ${r} 0 0 ${sw} ${cx} ${cy - r}Z"/>`;
    const f = (a, b, s) => `<circle cx="${(cx + a * r).toFixed(1)}" cy="${(cy + b * r).toFixed(1)}" r="${(s * r).toFixed(2)}"/>`;
    const sp = (x, y, s, b) => `<path d="M${x} ${y - s}Q${x} ${y} ${x + s} ${y}Q${x} ${y} ${x} ${y + s}Q${x} ${y} ${x - s} ${y}Q${x} ${y} ${x} ${y - s}Z" fill="#ffd60a" opacity="0"><animate attributeName="opacity" values="0;1;0" dur="3.2s" begin="${b}s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="rotate" values="0 ${x} ${y};45 ${x} ${y}" dur="3.2s" begin="${b}s" repeatCount="indefinite"/></path>`;
    return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset="1" stop-color="#ffcc33"/></linearGradient><clipPath id="${id}c">${sh}</clipPath></defs>` +
      (sterne ? sp(52, 16, 2.6, 0) + sp(54, 40, 1.8, -1.6) : '') +
      `<g style="filter:drop-shadow(0 0 3px rgba(255,214,10,.5))"><animateTransform attributeName="transform" type="rotate" values="-11 ${cx} ${cy};11 ${cx} ${cy};-11 ${cx} ${cy}" dur="8s" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1" repeatCount="indefinite"/>` +
      `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffe680" opacity=".12"/><g fill="url(#${id})">${sh}</g><g clip-path="url(#${id}c)" fill="#c9a227" opacity=".35">${f(0.6, -0.33, 0.147)}${f(0.73, 0.27, 0.1)}${f(0.4, 0.53, 0.073)}</g></g>`; };
  const oRainDefs = () => { const id = 'or' + (++oN); return [id, `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#409cff"/><stop offset="1" stop-color="#0a84ff"/></linearGradient></defs>`]; };
  const oRain = (id, xs, dur = 0.7, begins = [0, -0.4, -0.2]) => xs.map((x, i) => `<line x1="${x + 0.39}" y1="43.03" x2="${x - 0.39}" y2="47.97" fill="none" stroke-linecap="round" stroke-miterlimit="10" stroke-width="2" stroke="url(#${id})"><animateTransform attributeName="transform" type="translate" values="1 -5; -2 10" begin="${begins[i] || 0}s" dur="${dur}s" repeatCount="indefinite"/><animate attributeName="opacity" begin="${begins[i] || 0}s" values="0;1;1;0" dur="${dur}s" repeatCount="indefinite"/></line>`).join('');
  const oDot = (x, r, vals, dur, b) => `<circle cx="${x}" cy="45" r="${r}" fill="#fff"><animateTransform attributeName="transform" type="translate" values="${vals}" dur="${dur}s" begin="${b}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;1;1;0" dur="${dur}s" begin="${b}s" repeatCount="indefinite"/></circle>`;
  const oSnow = () => oDot(23, 1.9, '1 -6; -1 13', 3, 0) + oDot(37, 1.6, '1 -6; -1 13', 3, -1.5) + oDot(30, 1, '0 -6; 0 12', 5.4, -1.2) + oDot(41, 0.8, '0 -6; 0 12', 5.4, -3.9) + oDot(27, 1.3, '0 -6; 0 12.5', 4.2, -2.6);
  const OKT = 'keyTimes="0;.35;.38;.43;.47;.52;.6;1" dur="3s" repeatCount="indefinite"';
  const oStorm = () => { const id = 'ob' + (++oN), P = '30 36 26 48 30 48 28 58 38 44 32 44 36 36 30 36';
    return oCloud(true, 0, `<path d="${OCL}" fill="#fff3b0" opacity="0"><animate attributeName="opacity" values="0;0;.7;.1;.7;.2;0;0" ${OKT}/></path>`) +
      `<defs><linearGradient id="${id}" x1="26.74" y1="37.88" x2="35.76" y2="53.52" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffd60a"/><stop offset="1" stop-color="#ff9f0a"/></linearGradient></defs><polygon points="${P}" stroke="#ffb800" stroke-width=".5" fill="url(#${id})" opacity="0"><animate attributeName="opacity" values="0;0;1;.15;1;.6;0;0" ${OKT}/></polygon><polygon points="${P}" fill="#fffbe6" opacity="0"><animate attributeName="opacity" values="0;0;.9;0;.9;0;0;0" ${OKT}/></polygon>`; };
  const oIcon = (c, o) => { let b = '';
    switch (c) {
      case 'sunrise': b = oHoriz(true); break;
      case 'sunset': b = oHoriz(false); break;
      case 'sunny': b = oSun(true, o.sonne); break;
      case 'clear-night': b = oMoon(32, 32, 15, o.k, o.zu, true); break;
      case 'partlycloudy': b = oSun(false, o.sonne) + oCloud(false, 0); break;
      case 'partlycloudy-night': b = oMoon(19, 24, 10.5, o.k, o.zu, false) + oCloud(false, 0); break;
      case 'cloudy': b = oCloud(false, 3); break;
      case 'fog': { const f = 'of' + (++oN); b = `<g transform="translate(0 -4)" opacity=".9">${oCloud(false, 0)}</g><defs><filter id="${f}" x="-20%" y="-200%" width="140%" height="500%"><feGaussianBlur stdDeviation="1.6"/></filter></defs>` + [[10, 46, 40, 0], [18, 56, 48, -3], [8, 42, 56, -6]].map(([x1, x2, y, bg]) => `<rect x="${x1}" y="${y - 2.5}" width="${x2 - x1}" height="5" rx="2.5" fill="#f3f4f6" opacity=".75" filter="url(#${f})"><animateTransform attributeName="transform" type="translate" values="-5 0;5 0;-5 0" dur="9s" begin="${bg}s" repeatCount="indefinite"/></rect>`).join(''); break; } // v2.35: Dunstschleier (F4)
      case 'rainy': { const [id, d] = oRainDefs(); b = oCloud(false, 0) + d + oRain(id, [24, 31, 38]); break; }
      case 'pouring': { const [id, d] = oRainDefs(); b = oCloud(true, 2) + d + oRain(id, [21, 28, 35, 42], 0.6, [0, -0.3, -0.15, -0.45]); break; }
      case 'snowy': b = oCloud(false, 0) + oSnow(); break;
      case 'snowy-rainy': { const [id, d] = oRainDefs(); b = oCloud(false, 0) + d + oDot(24, 1.6, '1 -6; -1 13', 3, 0) + oDot(38, 1.2, '0 -6; 0 12', 5, -2) + oRain(id, [31], 1.2, [-0.4]); break; }
      case 'hail': b = oCloud(false, 0) + [24, 31, 38].map((x, i) => `<circle cx="${x}" cy="45" r="1.5" fill="#fff"><animateTransform attributeName="transform" type="translate" values="1 -5; -2 18; -4 14" dur=".6s" begin="${[0, -0.4, -0.2][i]}s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;1;0" dur=".6s" begin="${[0, -0.4, -0.2][i]}s" repeatCount="indefinite"/></circle>`).join(''); break;
      case 'lightning': b = oStorm(); break;
      case 'lightning-rainy': { const [id, d] = oRainDefs(); b = oStorm() + d + oRain(id, [24, 38], 0.7, [0, -0.2]); break; }
      case 'windy': case 'windy-variant': { const ln = (d, len, gap, dur, bg) => `<path d="${d}" fill="none" stroke="#e5e7eb" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="${len} ${gap}"><animate attributeName="stroke-dashoffset" values="${len + gap};-${len + gap}" dur="${dur}s" begin="${bg}s" repeatCount="indefinite"/></path>`;
        b = `<g><animateTransform attributeName="transform" type="translate" values="-4 -6;4 -6;-4 -6" dur="3s" repeatCount="indefinite"/>${oCloud(false, 0)}</g>` + ln('M6 46h28', 14, 26, 1.2, 0) + ln('M14 53h36', 18, 30, 1.4, -0.6); break; } // v2.35: Wolke im Wind (W4)
      default: b = `<path d="M32 12l21 37H11z" fill="none" stroke="#ff453a" stroke-width="3" stroke-linejoin="round"/><line x1="32" y1="26" x2="32" y2="37" stroke="#ff453a" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="43" r="1.8" fill="#ff453a"/>`;
    }
    return `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" style="overflow:visible">${b}</svg>`; };
  const svgUse = (t) => t.replace(/@@P@@/g, 'wk' + (++svgN) + '-');
  // v1.68: Symbole gleich beim Laden der Seite vorladen – Warn-Symbole (MDI), Wetter-/Tendenz-SVGs und NINA-Bild erschienen sonst erst nach einigen Sekunden leer -> gefuellt
  (() => { if (window.__wkPre) return; window.__wkPre = true;
    const mdi = new Set(['mdi:alert-outline', 'mdi:chevron-down', 'mdi:shield-check-outline', 'mdi:plus-circle-outline', 'mdi:minus-circle-outline', 'mdi:calendar-month-outline', 'mdi:water', 'mdi:snowflake', 'mdi:navigation',
      'mdi:thermometer-chevron-up', 'mdi:access-point', 'mdi:thermometer-alert', 'mdi:snowflake-thermometer', 'mdi:thermometer', FZI].concat(WICO.map((x) => x[1]), Object.values(DWDICO), Object.values(MDI)));
    const go = () => { const d = document.createElement('div'); d.setAttribute('aria-hidden', 'true'); d.style.cssText = 'position:fixed;left:-9999px;top:0;width:1px;height:1px;overflow:hidden;opacity:0;pointer-events:none';
      mdi.forEach((i) => { const e = document.createElement('ha-icon'); e.setAttribute('icon', i); d.appendChild(e); }); document.body.appendChild(d); };
    const later = window.requestIdleCallback || ((f) => setTimeout(f, 800));
    customElements.whenDefined('ha-icon').then(() => later(go));
    later(() => { const img = new Image(); img.src = NINA_IMG; (window.__wkImg = window.__wkImg || []).push(img);
      ['sunny', 'clear-night', 'partlycloudy', 'partlycloudy-night', 'cloudy', 'rainy', 'pouring', 'snowy', 'snowy-rainy', 'fog', 'lightning', 'lightning-rainy', 'hail', 'windy', 'windy-variant', 'exceptional', 'sunrise', 'sunset']
        .forEach((c) => svgText(DEF.icons_path + '/' + c + '.svg').catch(() => {}));
      Object.values(TRI).forEach((f) => svgText(DEF.trend_icons_path + '/' + f).catch(() => {})); }); })();
  const esc = (s) => String(s == null ? '' : s).replace(/[<>&"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
  const num = (v, d = 0) => { const n = parseFloat(v); return isNaN(n) ? d : n; };
  const r0 = (v) => { const x = Math.round(v); return x === 0 ? '0' : String(x).replace('-', '−'); };
  const dc = (v) => (Math.round(v * 10) / 10).toString().replace('.', ',');
  const hhmm = (d) => String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  const WD = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
  const ico = (i, col) => `<ha-icon icon="${i}"${col ? ` style="color:${col}"` : ''}></ha-icon>`;
  const sameDay = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  const when = (d) => {
    if (!d || isNaN(d)) return '';
    const n = new Date(), t = new Date(n); t.setDate(n.getDate() + 1);
    return (sameDay(d, n) ? 'heute' : sameDay(d, t) ? 'morgen' : WD[d.getDay()] + ' ' + d.getDate() + '.' + (d.getMonth() + 1) + '.') + ' ' + hhmm(d);
  };

  class WetterKarteCard extends HTMLElement {
    setConfig(c) {
      this._c = Object.assign({}, DEF, c || {});
      this._test = 'live'; this._wtest = 'live'; this._ttest = 'live'; this._trtest = 'live'; this._open = {}; this._wop = {};
      this._fc = { daily: null, hourly: null };
      this._last = {}; this._hist = null; this._histAt = 0;
      if (this._root) this._build();
    }
    getCardSize() { return 8; }
    getGridOptions() { return { columns: 12, rows: 'auto' }; }
    static getStubConfig() { return {}; }
    static getConfigElement() { return document.createElement('wetter-karte-card-editor'); }

    connectedCallback() {
      this._on = true;
      if (!this._root) this._build();
      this._sub();
      this._iv = setInterval(() => { if (this.hasAttribute('data-ruhe')) { this._ruheNach = true; return; } this._render(true); }, 60000);
      ruheAn(this, () => { if (this._ruheNach) { this._ruheNach = false; this._render(true); } });
    }
    disconnectedCallback() {
      this._on = false; clearInterval(this._iv); if (this._ruhe) this._ruhe.aus();
      this._unsub();
    }
    set hass(h) {
      const first = !this._hass; this._hass = h;
      if (first && this._on) this._sub();
      this._loadHist();
      this._render();
    }
    // Verlauf Aussentemperatur: letzte 24 h und Vortag (alle 10 min neu)
    async _loadHist() {
      if (this._c.temp_chart === false || !this._hass || this._histBusy || Date.now() - (this._histAt || 0) < 600000) return;
      this._histBusy = true; this._histAt = Date.now();
      try {
        const e = this._c.temperature_entity, now = Date.now();
        const r = await this._hass.callWS({ type: 'history/history_during_period', start_time: new Date(now - 48 * 3600000).toISOString(), end_time: new Date(now).toISOString(),
          entity_ids: [e], minimal_response: true, no_attributes: true, significant_changes_only: false });
        const L = (r && r[e]) || [];
        const pts = L.map((x) => ({ t: (x.lu || x.lc || 0) * 1000 || Date.parse(x.last_updated || x.last_changed), v: parseFloat(x.s != null ? x.s : x.state) })).filter((x) => isFinite(x.v) && isFinite(x.t));
        // auf 15-min-Raster verdichten (letzter Wert je Intervall)
        const bin = (from, to) => { const o = []; let k = 0, last = null; for (let t = from; t <= to; t += 900000) { while (k < pts.length && pts[k].t <= t) last = pts[k++].v; if (last != null) o.push({ t, v: last }); } return o; };
        this._hist = { today: bin(now - 24 * 3600000, now), yest: bin(now - 48 * 3600000, now - 24 * 3600000).map((x) => ({ t: x.t + 24 * 3600000, v: x.v })), from: now - 24 * 3600000, to: now };
        this._last.spark = null; this._render(true);
      } catch (err) { console.warn(TAG, 'Verlauf', err); }
      this._histBusy = false;
    }
    _scrub(ev) {
      const sp = this._scrOn, K = this._sk; if (!sp || !K || !K.t.length) return;
      clearTimeout(this._scrT);
      const r = sp.getBoundingClientRect(), f = Math.max(0, Math.min(1, (ev.clientX - r.left) / r.width)), tm = K.from + f * (K.to - K.from);
      const near = (a) => { let b = null, d = 1e15; a.forEach((p) => { const x = Math.abs(p.t - tm); if (x < d) { d = x; b = p; } }); return d < 1800000 ? b : null; };
      const p = near(K.t), q = near(K.y || []); if (!p) return;
      const x = (p.t - K.from) / (K.to - K.from) * 100, Y = (v) => 19 + (K.hi - v) / K.sp * 64, f1 = (v) => String(Math.round(v * 10) / 10).replace('.', ',').replace('-', '−') + '°';
      const L = sp.querySelector('.scl'), D = sp.querySelector('.scd'), Dy = sp.querySelector('.scy'), T = sp.querySelector('.sct');
      sp.classList.add('scr'); L.style.left = x + '%'; L.style.opacity = 1;
      D.style.left = x + '%'; D.style.top = Y(p.sv != null ? p.sv : p.v) + '%'; D.style.background = tc(p.v); D.style.opacity = 1;
      if (q) { Dy.style.left = ((q.t - K.from) / (K.to - K.from) * 100) + '%'; Dy.style.top = Y(q.sv != null ? q.sv : q.v) + '%'; Dy.style.background = 'transparent'; Dy.style.borderColor = tc(q.v); Dy.style.opacity = 1; } else Dy.style.opacity = 0;
      const d = q ? Math.round((p.v - q.v) * 10) / 10 : null;
      // v1.47: zweizeilig mit Legende – voller Punkt + Linie = heute, Ring + gestrichelt = gestern (gleiche Uhrzeit)
      T.innerHTML = `<div class="tr"><span class="lg"><i class="lgl" style="background:${tc(p.v)}"></i></span>Heute <b>${hhmm(new Date(p.t))}</b><b class="tv" style="color:${tc(p.v)}">${f1(p.v)}</b></div>` +
        (q ? `<div class="tr ty"><span class="lg"><i class="lgl d" style="--c:${tc(q.v)}"></i></span>Gestern <b>${hhmm(new Date(q.t))}</b><b class="tv">${f1(q.v)}</b></div>` +
          (d ? `<div class="tr td">${d > 0 ? 'wärmer' : 'kälter'} als gestern: <b style="color:${d > 0 ? C.red : C.blue}">${d > 0 ? '+' : '−'}${String(Math.abs(d)).replace('.', ',')}°</b></div>` : `<div class="tr td">gleich wie gestern</div>`) : '');
      T.style.left = Math.max(18, Math.min(82, x)) + '%'; T.style.opacity = 1;
    }
    _scrEnd(now) {
      const sp = this._scrOn; this._scrOn = null; if (!sp) return; clearTimeout(this._scrT);
      this._scrT = setTimeout(() => { sp.classList.remove('scr'); sp.querySelectorAll('.scl,.scd,.scy,.sct').forEach((e) => { e.style.opacity = 0; }); }, now ? 0 : 1800);
    }
    _spark() {
      const H = this._hist; if (!H || H.today.length < 2) return '';
      // Koordinaten in Prozent (Breite) bzw. 0..100 (Hoehe); oben/unten Platz fuer Max-/Min-Beschriftung
      const t = H.today, all = t.concat(H.yest).map((x) => x.v), lo = Math.min(...all), hi = Math.max(...all), sp = Math.max(1, hi - lo);
      const X = (tm) => (tm - H.from) / (H.to - H.from) * 100, Y = (v) => 19 + (hi - v) / sp * 64;
      this._sk = { from: H.from, to: H.to, hi, sp, t, y: H.yest }; // v1.46: fuer die ziehbare Linie
      // v1.49: Linie rund – Werte leicht geglaettet (gewichtetes Mittel ueber ±30 min) und als monotone Kurve gezeichnet (keine Treppenstufen, kein Ueberschwingen)
      const sm = (a) => a.map((p, i) => { let su = 0, w = 0; for (let k = -2; k <= 2; k++) { const q = a[i + k]; if (!q) continue; const g = 3 - Math.abs(k); su += q.v * g; w += g; } p.sv = su / w; return p; });
      sm(t); sm(H.yest);
      const line = (a) => { const P = a.map((p) => [X(p.t), Y(p.sv != null ? p.sv : p.v)]), n = P.length; if (n < 3) return P.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(2)},${y.toFixed(2)}`).join('');
        const dx = [], m = [], tg = []; for (let i = 0; i < n - 1; i++) { dx[i] = P[i + 1][0] - P[i][0] || 1e-6; m[i] = (P[i + 1][1] - P[i][1]) / dx[i]; }
        tg[0] = m[0]; tg[n - 1] = m[n - 2]; for (let i = 1; i < n - 1; i++) tg[i] = m[i - 1] * m[i] <= 0 ? 0 : (3 * (dx[i - 1] + dx[i])) / ((2 * dx[i] + dx[i - 1]) / m[i - 1] + (dx[i] + 2 * dx[i - 1]) / m[i]);
        let d = `M${P[0][0].toFixed(2)},${P[0][1].toFixed(2)}`;
        for (let i = 0; i < n - 1; i++) { const h = dx[i] / 3; d += `C${(P[i][0] + h).toFixed(2)},${(P[i][1] + tg[i] * h).toFixed(2)} ${(P[i + 1][0] - h).toFixed(2)},${(P[i + 1][1] - tg[i + 1] * h).toFixed(2)} ${P[i + 1][0].toFixed(2)},${P[i + 1][1].toFixed(2)}`; }
        return d; };
      const g = 'wks' + (this._gid || (this._gid = Math.random().toString(36).slice(2, 7)));
      const stops = [0, 0.25, 0.5, 0.75, 1].map((k) => `<stop offset="${k}" stop-color="${tc(hi - sp * k)}"/>`).join('');
      const lst = t[t.length - 1];
      // Gitter: 3 waagerecht, senkrecht alle 6 h (volle Stunden)
      // v1.98: Raster auf runden Werten (Schritt 0,5/1/2/5/10 °C) – geht die Kurve ueber und unter 0, liegt eine Rasterlinie genau auf 0 (keine Doppellinie)
      const stp = [0.5, 1, 2, 5, 10, 20].find((s) => sp / s <= 3.5) || 20, tks = []; for (let v = Math.ceil(lo / stp) * stp; v <= hi + 1e-9; v += stp) tks.push(Math.round(v * 10) / 10);
      if (tks.length < 2) tks.splice(0, tks.length, lo, hi);
      let grid = tks.map((v) => `<line x1="0" x2="100" y1="${Y(v).toFixed(2)}" y2="${Y(v).toFixed(2)}" stroke="rgba(255,255,255,${v === 0 && lo < 0 && hi > 0 ? '.18' : '.12'})" stroke-width=".8" vector-effect="non-scaling-stroke"/>`).join('');
      // v1.96: 0-Grad-Linie wie in der Vorhersage (fein gestrichelt, hellblau), wenn der Verlauf ueber und unter 0 °C liegt
      const z0 = lo < 0 && hi > 0 ? Y(0) : null, gz = 'wkz' + (this._gid || (this._gid = Math.random().toString(36).slice(2, 7)));
      if (z0 != null) grid = `<defs><linearGradient id="${gz}" x1="0" y1="${z0.toFixed(2)}" x2="0" y2="87" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#0a84ff" stop-opacity=".09"/><stop offset="1" stop-color="#0a84ff" stop-opacity="0"/></linearGradient></defs><rect x="0" y="${z0.toFixed(2)}" width="100" height="${Math.max(0, 87 - z0).toFixed(2)}" fill="url(#${gz})"/>` + grid; // v1.98: Frostbereich unter 0 mit Verlauf (oben leicht, nach unten ausblendend)
      const d0 = new Date(H.from); d0.setMinutes(0, 0, 0); for (let tm = d0.getTime(); tm <= H.to; tm += 3600000) { if (new Date(tm).getHours() % 3) continue; const x = X(tm); if (x > 1 && x < 99) grid += `<line x1="${x.toFixed(2)}" x2="${x.toFixed(2)}" y1="15" y2="87" stroke="rgba(255,255,255,.08)" stroke-width=".8" vector-effect="non-scaling-stroke"/>`; }
      const svg = `<svg viewBox="0 0 100 100" preserveAspectRatio="none"><defs><linearGradient id="${g}l" x1="0" y1="${Y(hi)}" x2="0" y2="${Y(lo)}" gradientUnits="userSpaceOnUse">${stops}</linearGradient>
        <linearGradient id="${g}a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".6"/><stop offset="1" stop-color="#fff" stop-opacity=".05"/></linearGradient>
        <mask id="${g}m"><rect width="100" height="100" fill="url(#${g}a)"/></mask></defs>${grid}
        ${H.yest.length > 1 ? `<mask id="${g}y" maskUnits="userSpaceOnUse" x="-5" y="-5" width="110" height="110"><path d="${line(H.yest)}" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="1" stroke-dasharray="3 3" vector-effect="non-scaling-stroke"/></mask><rect x="0" y="0" width="100" height="100" fill="url(#${g}l)" mask="url(#${g}y)"/>` : ''}
        <path d="${line(t)}L${X(lst.t).toFixed(2)},87L${X(t[0].t).toFixed(2)},87Z" fill="url(#${g}l)" mask="url(#${g}m)"/>
        <mask id="${g}t" maskUnits="userSpaceOnUse" x="-5" y="-5" width="110" height="110"><path d="${line(t)}" fill="none" stroke="#fff" stroke-width="1.1" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></mask><rect x="0" y="0" width="100" height="100" fill="url(#${g}l)" mask="url(#${g}t)"/></svg>`; // v2.01: Linie als Maske ueber Farbflaeche – Safari/iOS zeichnet Farbverlauf auf Linien mit non-scaling-stroke sonst einfarbig
      // Max/Min (letzte 24 h) mit Uhrzeit
      let mx = t[0], mn = t[0]; t.forEach((p) => { if (p.v > mx.v) mx = p; if (p.v < mn.v) mn = p; });
      const lab = (p, top) => { const x = X(p.t), tr = x < 18 ? '0' : x > 82 ? '-100%' : '-50%';
        return `<span class="ml" style="left:${x.toFixed(1)}%;${top ? 'top:0' : `top:calc(${Y(p.sv != null ? p.sv : p.v).toFixed(1)}% - 27px)`};transform:translateX(${tr})"><span>${String(Math.round(p.v * 10) / 10).replace('.', ',').replace('-', '−')}°</span><i>${hhmm(new Date(p.t))}</i></span>`; };
      // Zeitachse: volle 3-Stunden-Marken
      let ax = ''; for (let tm = d0.getTime(); tm <= H.to; tm += 3600000) { const h = new Date(tm).getHours(); if (h % 6) continue; const x = X(tm); if (x >= 0 && x <= 100) ax += `<span style="left:${x.toFixed(2)}%${x > 95 ? ';transform:translateX(-100%)' : ''}">${h} Uhr</span>`; }
      // Legende wie Aussentemperatur-Grafik: Min / Durchschnitt / Max heute und gestern
      const st = (a) => { if (!a.length) return null; let mi = Infinity, ma = -Infinity, su = 0; a.forEach((p) => { mi = Math.min(mi, p.v); ma = Math.max(ma, p.v); su += p.v; }); return [mi, su / a.length, ma]; };
      const f1 = (v) => String(Math.round(v * 10) / 10).replace('.', ',').replace('-', '−') + '°';
      // v1.69: Legende als kleine Tabelle – Zeilen Heute / Gestern, Spalten Min / Max / Ø (Werte untereinander)
      const row = (lb, a, dash) => { const v = st(a); return v ? `<span class="ll lgr"><i class="sw${dash ? ' d' : ''}" style="--c1:${tc(v[0])};--c2:${tc(v[2])}"></i>${lb}</span><span><b>${f1(v[0])}</b></span><span><b>${f1(v[2])}</b></span><span><b>${f1(v[1])}</b></span>` : ''; };
      const f0 = (v) => String(Math.round(v * 10) / 10).replace('.', ',').replace('-', '−') + '°';
      const yl = tks.map((v) => `<span style="top:${Y(v).toFixed(1)}%">${f0(v)}</span>`).join('');
      return `<div class="spk"><div class="yax">${yl}</div><div class="spi">${svg}${lab(mx, true)}${lab(mn, false)}<i class="scl"></i><i class="scd"></i><i class="scy"></i><span class="sct"></span></div></div><div class="sax">${ax}</div>`;
    }

    /* ---------- Vorhersage abonnieren ---------- */
    _sub() {
      if (!this._hass || this._subs || !this._on) return;
      this._subs = [];
      ['daily', 'hourly'].forEach((type) => {
        const p = this._hass.connection.subscribeMessage((m) => { this._fc[type] = (m && m.forecast) || []; this._render(true); },
          { type: 'weather/subscribe_forecast', forecast_type: type, entity_id: this._c.entity });
        this._subs.push(p);
        p.catch((e) => { console.warn(TAG, type, e); });
      });
    }
    _unsub() { if (!this._subs) return; this._subs.forEach((p) => p.then((u) => u && u()).catch(() => {})); this._subs = null; }

    /* ---------- Aufbau ---------- */
    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      this._root = root;
      root.innerHTML = `<style>${CSS}</style><ha-card>
        <div class="hd"></div>
        <div class="tst" id="tst"></div>
        <div class="hero" id="hero"><div class="htop"><div class="efx" id="fx"></div><div class="top"><div class="cur" id="cur"></div><div class="tmp" id="tmp"></div></div></div><div class="seg" id="seg"><span class="sh" id="segh">Letzte 24 Stunden</span><span class="ic"><span data-seg="past">Rückblick</span><span data-seg="next">Ausblick</span></span></div><div class="spr" id="spk"></div><div class="hrs" id="hrs"></div></div>
        <div id="ex"></div>
        <div class="fold" data-id="warn"><div class="fh"><span class="ft">${ico('mdi:alert-outline')}</span><span class="lbl">Warnungen</span><span class="fx" id="wfx"></span></div><div class="fb"><div class="fi" id="wl"></div></div></div>
        <div class="fold" data-id="fc"><div class="fh"><span class="ft">${ico('mdi:calendar-month-outline')}</span><span class="lbl">Vorhersage</span><span class="fx" id="ffx"></span></div><div class="fb"><div class="fi" id="fl"></div></div></div>
      </ha-card>`;
      this._last = {};
      const card = root.querySelector('ha-card');
      card.addEventListener('click', (ev) => this._click(ev));
      // v1.46: Linie im Temperaturverlauf ziehen (Tippen/Wischen) -> Uhrzeit, Temperatur heute und gestern
      card.addEventListener('pointerdown', (ev) => { const sp = ev.target.closest('.spi'); if (!sp) return; this._scrOn = sp; this._scrX0 = ev.clientX; this._scrub(ev); });
      card.addEventListener('pointermove', (ev) => { if (this._scrOn && (ev.buttons || ev.pointerType !== 'mouse')) { if (Math.abs(ev.clientX - this._scrX0) > 6) { try { this._scrOn.setPointerCapture(ev.pointerId); } catch (e) {} } this._scrub(ev); } else if (ev.pointerType === 'mouse' && ev.target.closest('.spi')) { this._scrOn = ev.target.closest('.spi'); this._scrub(ev); } });
      ['pointerup', 'pointercancel'].forEach((n) => card.addEventListener(n, () => this._scrEnd()));
      card.addEventListener('pointerleave', (ev) => { if (ev.pointerType === 'mouse') this._scrEnd(true); });
      if ('ResizeObserver' in window) { this._ro = new ResizeObserver(() => { const w = root.getElementById('fl').clientWidth; if (w && Math.abs(w - (this._fw || 0)) > 2) { this._fw = w; this._render(true); } }); this._ro.observe(root.getElementById('fl')); }
      this._render(true);
    }
    _segUpd() {
      const s = this._c.temp_chart === false ? 'next' : (this._seg || 'past'), h = this._root.getElementById('hero'); if (!h) return;
      h.classList.toggle('s-past', s === 'past'); h.classList.toggle('s-next', s === 'next');
      this._root.querySelectorAll('#seg [data-seg]').forEach((x) => x.classList.toggle('on', x.dataset.seg === s));
      const sh = this._root.getElementById('segh'), q = this._c.verlauf_quelle, txt = s === 'past' ? (q ? `<span class="lg">Letzte 24 Stunden</span><span class="kz">24 Std.</span> · ${esc(q)}` : 'Letzte 24 Stunden') : 'Nächste Stunden'; if (sh && sh.innerHTML !== txt) sh.innerHTML = txt;
      this._root.getElementById('seg').style.display = this._c.temp_chart === false ? 'none' : '';

    }
    // Temperatur auf Hoehe der ersten Zeile des Zustands
    _alignTop() {
      requestAnimationFrame(() => {
        const r = this._root; if (!r) return; const top = r.querySelector('.top'), l = r.querySelector('#cur .ck') || r.querySelector('#cur .cn'), tm = r.getElementById('tmp'); if (!top || !l || !tm) return;
        const lk = r.querySelector('#cur .ck'), tv = tm.querySelector('.tv0'), cur0 = parseFloat(tm.style.marginTop) || 0, dv = !lk && tv ? tv.getBoundingClientRect().top - tm.getBoundingClientRect().top : 0, off = Math.max(0, Math.round(l.getBoundingClientRect().top - top.getBoundingClientRect().top - dv)); void cur0; if (tm.style.marginTop !== off + 'px') tm.style.marginTop = off + 'px';
        this._segUpd();
      });
    }
    _set(id, html) { if (this._last[id] === html) return; this._last[id] = html; const e = this._root.getElementById(id); if (e) { const rz = id === 'tmp' && window.__rolle ? window.__rolle(e) : null; e.innerHTML = html; this._hydrate(e); if (rz) rz(); } }
    // Wettersymbole als eingebettetes SVG (fluessige Animation), sonst MDI-Ersatz
    _hydrate(root) {
      root.querySelectorAll('.si:not([data-ok])').forEach((el) => {
        el.setAttribute('data-ok', '1');
        svgText(el.dataset.src).then((t) => { if (el.isConnected) el.innerHTML = svgUse(t); })
          .catch(() => { if (el.isConnected) el.innerHTML = ico(el.dataset.f); });
      });
    }
    _click(ev) {
      const t = ev.target;
      if (t.closest('[data-dayx]')) { this._dsel = null; this._render(true); return; }
      const dy = t.closest('[data-day]'); if (dy) { const k = Number(dy.dataset.day); this._dsel = this._dsel === k ? null : k; this._render(true); return; }
      const sg = t.closest('[data-seg]'); if (sg) { this._seg = sg.dataset.seg; this._segUpd(); requestAnimationFrame(() => this._segUpd()); return; }
      const tb = t.closest('[data-t]'); if (tb) { this._test = tb.dataset.t; this._render(true); return; }
      const trb = t.closest('[data-trt]'); if (trb) { this._trtest = trb.dataset.trt; this._render(true); return; }
      const ttb = t.closest('[data-tt]'); if (ttb) { this._ttest = ttb.dataset.tt; this._render(true); return; }
      const wb = t.closest('[data-wt]'); if (wb) { this._wtest = wb.dataset.wt; this._render(true); return; }
      const fh = t.closest('.fh'); if (fh) { const f = fh.parentElement, id = f.dataset.id; this._open[id] = f.classList.toggle('closed') ? 'zu' : 'auf'; this._render(true); return; }
      if (t.closest('[data-karte]')) { if (window.warnkarteOeffnen) window.warnkarteOeffnen(this._hass); return; }
      const w = t.closest('.w[data-k]'); if (w) { const k = w.dataset.k; this._wop[k] = !this._wop[k]; w.classList.toggle('op', !!this._wop[k]); this._last.wl = null; return; }
      if (t.closest('.spi')) return;
      if (t.closest('#tmp') || t.closest('#spk')) { const e = new Event('hass-more-info', { bubbles: true, composed: true }); e.detail = { entityId: this._c.temperature_entity }; this.dispatchEvent(e); return; }
      if (t.closest('#hero')) { const e = new Event('hass-more-info', { bubbles: true, composed: true }); e.detail = { entityId: this._c.entity }; this.dispatchEvent(e); }
    }

    /* ---------- Hilfen ---------- */
    _night() { const s = this._hass && this._hass.states[this._c.sun]; return s ? s.state === 'below_horizon' : false; }
    _cond(c, night) { if (night && c === 'sunny') return 'clear-night'; if (night && c === 'partlycloudy') return 'partlycloudy-night'; return c || 'exceptional'; }
    _wo(klein) { const H = this._hass && this._hass.states, m = H && H[this._c.mond_entity || 'sensor.astroweather_moon_phase'], ph = H && H[this._c.mondphase_entity || 'sensor.mondphase_elm'];
      return { klein, flach: this._c.icon_stil === 'flach', dreht: !!this._c.sonne_dreht, k: m ? parseFloat(m.state) / 100 : NaN, zu: ph ? /waxing|first|new/.test((ph.attributes && ph.attributes.phase) || ph.state) : true }; }
    _img(cond) {
      if (this._c.icon_stil === 'optimiert' || (/^(weich|flach)$/.test(this._c.icon_stil || '') && /^sun(rise|set)$/.test(cond))) return `<span class="si" data-ok="1">${oIcon(cond, this._wo(true))}</span>`;
      if (/^(weich|flach)$/.test(this._c.icon_stil || '')) return `<span class="si" data-ok="1">${wIcon(cond, this._wo(true))}</span>`;
      const p = this._c.icons_path;
      if (!p) return ico(MDI[cond] || 'mdi:weather-cloudy');
      return `<span class="si" data-src="${esc(p.replace(/\/$/, ''))}/${esc(cond)}.svg" data-f="${MDI[cond] || 'mdi:weather-cloudy'}"></span>`;
    }
    _isNightAt(d) {
      const s = this._hass.states[this._c.sun]; if (!s) return d.getHours() < 7 || d.getHours() >= 17;
      const rise = new Date(s.attributes.next_rising), set = new Date(s.attributes.next_setting);
      if (isNaN(rise) || isNaN(set)) return d.getHours() < 7 || d.getHours() >= 17;
      const m = d.getHours() * 60 + d.getMinutes(), rm = rise.getHours() * 60 + rise.getMinutes(), sm = set.getHours() * 60 + set.getMinutes();
      return m < rm || m >= sm;
    }

    /* ---------- Rendern ---------- */
    _render(force) {
      const H = this._hass; if (!H || !this._root) return;
      const we = H.states[this._c.entity];
      const sig = [we && we.last_updated, this._c.dwd_entity && H.states[this._c.dwd_entity] && H.states[this._c.dwd_entity].last_updated,
        this._c.dwd_advance_entity && H.states[this._c.dwd_advance_entity] && H.states[this._c.dwd_advance_entity].last_updated,
        H.states[this._c.sun] && H.states[this._c.sun].state, this._ninaIds().map((id) => H.states[id].state + H.states[id].last_updated).join(),
        this._c.temperature_entity && H.states[this._c.temperature_entity] && H.states[this._c.temperature_entity].state, this._c.trend_entity && H.states[this._c.trend_entity] && H.states[this._c.trend_entity].state, this._fzAt || 0].join('|');
      if (!force && sig === this._sig) return;
      this._sig = sig;
      try {
        this._root.querySelector('.hd').textContent = this._c.title || '';
        this._root.querySelector('.hd').style.display = this._c.title ? '' : 'none';
        this._root.querySelectorAll('.fold').forEach((f) => f.classList.toggle('closed', this._open[f.dataset.id] === 'zu'));
        this._set('tst', this._c.test ? this._tests() : '');
        this._root.getElementById('tst').style.display = this._c.test ? '' : 'none';
        if (!we) { this._set('ex', `<div class="err">Entität ${esc(this._c.entity)} nicht gefunden</div>`); return; }
        this._set('ex', '');
        this._hero(we);
        this._warn();
        this._fcast(we);
      } catch (e) {
        console.error(TAG, e);
        this._set('ex', `<div class="err">${TAG} Fehler: ${esc(e && e.message || e)}</div>`);
      }
    }
    _tests() {
      const b = (a, v, cur, k) => `<button data-${k}="${v}" class="${v === cur ? 'on' : ''}">${esc(a)}</button>`;
      return `<span class="lb">Test Wetter</span>${TESTS.map(([v, a]) => b(a, v, this._test, 't')).join('')}<span class="lb">Test Temperatur</span>${TTESTS.map(([v, a]) => b(a, v, this._ttest || 'live', 'tt')).join('')}<span class="lb">Test Tendenz</span>${TRTESTS.map(([v, a]) => b(a, v, this._trtest || 'live', 'trt')).join('')}<span class="lb">Test Warnungen</span>${WTESTS.map(([v, a]) => b(a, v, this._wtest, 'wt')).join('')}`;
    }

    _hero(we) {
      // Test 'xyz-dawn' / 'xyz-dusk': Zustand xyz bei tiefer Sonne (Morgenrot / Abendrot)
      const tm = /^(.*)-(dawn|dusk)$/.exec(this._test), sunS = this._hass.states[this._c.sun];
      const c = this._test === 'live' ? this._cond(we.state, this._night()) : tm ? tm[1] : this._test;
      const el = this._test === 'live' ? num(sunS && sunS.attributes.elevation, 30) : tm ? 2 : 30;
      // Morgen oder Abend: live ueber sun.sun 'rising' (steigt = Morgen), sonst Uhrzeit
      const phase = tm ? (tm[2] === 'dawn' ? 'm' : 'a') : (sunS && sunS.attributes.rising != null ? (sunS.attributes.rising ? 'm' : 'a') : (new Date().getHours() < 12 ? 'm' : 'a'));
      const night = this._test === 'live' ? this._night() : c === 'clear-night' || c === 'partlycloudy-night';
      const hh = Math.round(((this._root.getElementById('hero') || {}).clientHeight || 0) / 40) + 'x' + Math.round(((this._root.getElementById('hero') || {}).clientWidth || 0) / 80);
      // v1.66: Wolkentempo nach Wind – Zustand 'windig' oder Wind der Wetter-Entitaet (ab 20 km/h schneller, ab 39 km/h schnell, ab 62 km/h Sturm)
      const wtm = /^(.*)-windy$/.exec(c), cc = wtm ? wtm[1] : c, wsp = this._test === 'live' ? num(we.attributes.wind_speed) : wtm ? 70 : /windy/.test(c) ? 45 : 0;
      const wf = wsp >= 62 ? 4 : wsp >= 39 ? 2.6 : wsp >= 20 ? 1.6 : /windy/.test(cc) ? 2.6 : 1;
      const key = [c, wf, night ? 'n' : 't', el < 4 && el > -4 && !night ? 'g' + phase : '', Math.floor(Date.now() / 3600000), hh].join('|');
      if (key !== this._fxKey) { this._fxKey = key; const e = this._root.getElementById('fx'); if (e) e.innerHTML = this._fxHtml(cc, night, el, phase, wf); }
      // Hauptsymbol als eingebettetes SVG (nicht als <img>): Animation laeuft dann wie bei der weather-forecast-card fluessig
      const wo = /^(weich|flach|optimiert)$/.test(this._c.icon_stil || '') ? this._wo(false) : null;
      // Sonne zur goldenen Stunde golden, bei Morgen-/Abendrot (wie Hintergrund: Sonne unter 4 Grad) rot-orange
      if (wo) wo.sonne = !night && el < 10 && el > -4 ? 'gold' : 'normal'; // v2.34: nur goldene Stunde, kein Morgen-/Abendrot mehr
      const curKey = cc + (wo ? '|' + Math.round((wo.k || 0) * 40) + (wo.zu ? 'z' : 'a') + wo.sonne : '');
      if (this._last.cur !== curKey) {
        this._last.cur = curKey;
        const el = this._root.getElementById('cur');
        el.innerHTML = `<div class="mi"></div><div class="ct">${this._c.ort_label ? `<div class="ck">${esc(this._c.ort_label)}</div>` : ''}<div class="cn">${esc(NAMES[cc] || cc).split(' ').map((w) => `<span class="w1">${w}</span>`).join('')}</div></div>`;
        const mi = el.firstChild, path = this._c.icons_path;
        if (wo) { mi.innerHTML = this._c.icon_stil === 'optimiert' ? oIcon(cc, wo) : wIcon(cc, wo); mi.classList.add('o'); }
        else if (!path) mi.innerHTML = ico(MDI[cc] || 'mdi:weather-cloudy');
        else svgText(`${path.replace(/\/$/, '')}/${cc}.svg`).then((t) => { if (this._last.cur === cc && mi.isConnected) mi.innerHTML = svgUse(t); })
          .catch(() => { if (this._last.cur === cc) mi.innerHTML = ico(MDI[cc] || 'mdi:weather-cloudy'); });
      }
      // Aussentemperatur + Tendenz
      const ts = this._hass.states[this._c.temperature_entity], tr = this._hass.states[this._c.trend_entity];
      const tval = this._ttest && this._ttest !== 'live' ? Number(this._ttest) : ts ? num(ts.state, NaN) : NaN, trs = this._trtest && this._trtest !== 'live' ? this._trtest : tr ? tr.state : '';
      // v1.55: Hinweis zur aktuellen Temperatur
      const PF = '#8c34fd', tw = isNaN(tval) ? null : tval >= 38 ? [C.purple, 'mdi:alert', 'Extreme Hitze', 1] : tval >= 35 ? [C.red, 'mdi:thermometer-chevron-up', 'Starke Hitze'] : tval >= 30 ? [C.orange, 'mdi:thermometer-chevron-up', 'Hitze']
        : tval <= -20 ? [C.purple, 'mdi:alert', 'Extremer Frost', 1] : tval <= -10 ? [C.purple, 'mdi:alert', 'Strenger Frost', 1] : tval <= -5 ? [C.blue, 'mdi:snowflake-thermometer', 'Kräftiger Frost'] : null;
      const tpath = (this._c.trend_icons_path || '').replace(/\/$/, '');
            FL = this._c.animation === 'fluss'; AB = this._c.animation === 'aufbau'; TA = this._c.animation === 'thermo';
            this._set('tmp', isNaN(tval) ? '' : `<div class="tg"><div class="tl">${this._c.temp_label ? `<div class="ck">${esc(this._c.temp_label)}</div>` : ''}<span class="tv0">${String(Math.round(tval * 10) / 10).replace('.', ',').replace('-', '−')} °C</span></div>${this._c.tendenz === 'pfeile' && THDIR[trs] ? `<span class="tpf">${tendPfeile(THDIR[trs], 0)}</span>` : THDIR[trs] ? `<span class="si th" data-ok="1">${thermoSvg(THDIR[trs], tc(tval), (tval + 10) / 45).replace('viewBox="0 0 512 512"', 'viewBox="190 105 250 300"')}</span>${this._c.tendenz === 'thermo_pfeile' ? `<span class="tpf tp2">${tendPfeile(THDIR[trs], 0)}</span>` : ''}` : (FL || /^(pfeile|thermo_pfeile)$/.test(this._c.tendenz || '')) && TPF[trs] && TPF[trs][1] ? `<span class="si ${TPF[trs][0] === 'up' ? 'spu' : 'spd'}" data-ok="1">${FL ? bigFluss(TPF[trs][0]) : bigPf(TPF[trs][0])}</span>` : tpath ? `<span class="si${/^(pfeile|thermo_pfeile)$/.test(this._c.tendenz || '') && TPF[trs] && TPF[trs][1] ? (TPF[trs][0] === 'up' ? ' spu' : ' spd') : ''}" data-src="${esc(tpath)}/${TRI[trs] || 'thermometer-glass.svg'}" data-f="mdi:thermometer"></span>` : ''}</div>${tw ? `<div class="th" style="color:${tw[0]};background:${tw[0]}26">${ico(tw[1])}${tw[2]}</div>` : ''}`);
      // v1.92: neuer Messwert der Wetterstation (last_updated aendert sich) -> einmal Glanz ueber 'GARTEN', Zahl leuchtet kurz auf
      { const lu = ts ? (ts.last_reported || ts.last_updated) : ''; if (lu && this._tLu && lu !== this._tLu && !this._ttest) requestAnimationFrame(() => { const r = this._root, k = r && r.querySelector('#tmp .ck'), v = r && r.querySelector('#tmp .tv0');
          [k, v].forEach((e) => { if (!e) return; e.classList.remove('go'); void e.offsetWidth; e.classList.add('go'); }); clearTimeout(this._tGo); this._tGo = setTimeout(() => { if (v) v.classList.remove('go'); }, 900); });
        if (lu) this._tLu = lu; }
      this._set('spk', this._c.temp_chart === false ? '' : this._spark());
      
      // naechste Stunden
      const hf = (this._fc.hourly || []).filter((x) => Date.parse(x.datetime) > Date.now()).slice(0, Math.max(3, num(this._c.hours, 5)));
      const FZh = this._fzMap(), it = hf.map((x) => this._hItem(x, FZh));
      // Sonnenauf-/-untergang an passender Stelle einfuegen (Temperatur dazwischen interpoliert)
      const su = this._hass.states[this._c.sun];
      if (su && it.length > 1) {
        const end = it[it.length - 1].d.getTime();
        [['next_rising', 'sunrise', 'Aufg.', '#ffd60a'], ['next_setting', 'sunset', 'Unterg.', '#a937f5']].forEach(([k, ic, lb, col]) => {
          const ev = new Date(su.attributes[k]); if (isNaN(ev) || ev <= Date.now() || ev >= end) return;
          const j = it.findIndex((x) => x.d > ev);
          const A = j > 0 ? it[j - 1] : null, B = it[j], f = A ? (ev - A.d) / (B.d - A.d) : 0;
          it.splice(j, 0, { d: ev, t: A ? A.t + (B.t - A.t) * f : B.t, c: ic, sun: lb, col });
        });
      }
      const hrs = this._hCols(it);
      this._set('hrs', hrs);
      this._segUpd(); this._alignTop();
    }

    /* ---------- Warnungen ---------- */
    _ninaIds() {
      const m = this._c.nina_match; if (!m || !this._hass) return [];
      if (this._nIds && Date.now() - this._nAt < 300000) return this._nIds.filter((id) => this._hass.states[id]);
      this._nAt = Date.now();
      this._nIds = Object.keys(this._hass.states).filter((id) => id.startsWith('binary_sensor.') && id.includes(m) && /_\d+$/.test(id)).sort();
      return this._nIds;
    }
    _wicon(name) {
      const map = this._c.icon_map || {};
      for (const k of Object.keys(map)) if (name.toLowerCase().includes(k.toLowerCase())) return map[k];
      for (const [re, i] of WICO) if (re.test(name)) return i;
      return 'mdi:alert-outline';
    }
    _collect() {
      const H = this._hass, out = [];
      if (this._wtest === 'keine') return out;
      if (this._wtest === 'beispiel') {
        const n = new Date(), e = new Date(Date.now() + 18 * 3600000);
        return [
          { k: 'x1', src: 'DWD', code: 52, lv: 2, name: 'Sturmböen', head: 'Amtliche WARNUNG vor STURMBÖEN', desc: 'Es treten Sturmböen mit Geschwindigkeiten um 70 km/h aus westlicher Richtung auf.', ins: 'Achten Sie auf herabstürzende Äste und herumfliegende Gegenstände.', s: n, e },
          { k: 'x2', src: 'DWD', code: 84, lv: 1, name: 'Glätte', head: 'Amtliche WARNUNG vor GLÄTTE', desc: 'Es besteht Glättegefahr.', ins: 'Verhalten im Straßenverkehr anpassen.', s: n, e },
          { k: 'x3', src: 'DWD', code: 41, lv: 3, name: 'Schwere Gewitter', adv: true, head: 'Vorabinformation UNWETTER vor schwerem Gewitter', desc: 'Für morgen Nachmittag sind schwere Gewitter mit Hagel möglich.', ins: '', s: new Date(Date.now() + 20 * 3600000), e: new Date(Date.now() + 28 * 3600000) },
          { k: 'x4', src: 'NINA', lv: 2, sev: 'mäßig', name: 'Stromausfall Schlüchtern', head: 'Stromausfall im Stadtgebiet', desc: 'Im Stadtgebiet Schlüchtern kommt es zu einem großflächigen Stromausfall.', ins: 'Informieren Sie sich über Radio und Warn-Apps. Halten Sie Notrufnummern frei.', s: n, e: null },
        ];
      }
      const dwd = (id, adv) => {
        const s = id && H.states[id]; if (!s) return;
        const a = s.attributes, n = num(a.warning_count, 0);
        for (let i = 1; i <= n; i++) {
          const nm = a[`warning_${i}_name`]; if (!nm) continue;
          const name = String(nm).charAt(0) + String(nm).slice(1).toLowerCase();
          out.push({ k: `${adv ? 'v' : 'd'}${i}${nm}`, src: 'DWD', adv, code: num(a[`warning_${i}_type`], 0), lv: Math.max(1, Math.min(4, num(a[`warning_${i}_level`], 1))), name,
            head: a[`warning_${i}_headline`], desc: a[`warning_${i}_description`], ins: a[`warning_${i}_instruction`], s: new Date(a[`warning_${i}_start`]), e: new Date(a[`warning_${i}_end`]) });
        }
      };
      dwd(this._c.dwd_entity, false);
      dwd(this._c.dwd_advance_entity, true);
      this._ninaIds().forEach((id) => {
        const s = H.states[id]; if (s.state !== 'on') return;
        const a = s.attributes, sv = NSEV[String(a.severity || 'unknown').toLowerCase()] || NSEV.unknown;
        const ra = Array.isArray(a.recommended_actions) ? a.recommended_actions.join('\n') : (a.recommended_actions || '');
        out.push({ k: 'n' + id + (a.id || ''), src: 'NINA', lv: sv[0], sev: sv[1], name: a.headline || 'NINA-Meldung', head: a.sender || '', desc: a.description || '', ins: ra,
          s: a.start ? new Date(a.start) : (a.sent ? new Date(a.sent) : null), e: a.expires ? new Date(a.expires) : null });
      });
      out.sort((x, y) => (x.adv - y.adv) || (y.lv - x.lv));
      return out;
    }
    _warn() {
      const L = this._collect(), closed = this._open.warn === 'zu';
      const nd = L.filter((x) => x.src === 'DWD' && !x.adv), nv = L.filter((x) => x.src === 'DWD' && x.adv), nn = L.filter((x) => x.src === 'NINA');
      const mx = (a) => a.reduce((m, x) => Math.max(m, x.lv), 0);
      let fx;
      if (!L.length) fx = `<span class="cnt" style="color:${C.green}">Keine Warnungen</span>${ico('mdi:shield-check-outline', C.green)}`;
      else if (closed) fx = `${L.length} aktiv<ha-icon icon="mdi:plus-circle-outline" style="--mdc-icon-size:13px;opacity:.7"></ha-icon>`;
      else {
        const p = [];
        p.push(`<span class="cnt" style="color:${nd.length ? LV[mx(nd)] : 'var(--secondary-text-color)'}">DWD: ${nd.length}</span>`);
        if (nv.length) p.push(`<span class="cnt vb" style="color:var(--secondary-text-color)">Vorab: ${nv.length}</span>`);
        p.push(`<span class="cnt" style="color:${nn.length ? LV[mx(nn)] : 'var(--secondary-text-color)'}">NINA: ${nn.length}</span>`);
        fx = p.join('<span class="dt">·</span>');
      }
      this._set('wfx', fx);
      const rows = L.map((w) => {
        const col = LV[w.lv] || C.yellow, tag = w.src === 'NINA' ? `NINA · ${w.sev}` : `DWD · ${w.adv ? 'Vorabinfo' : LVN[w.lv]}`;
        const sub = w.e && !isNaN(w.e) ? (w.s && w.s > Date.now() ? `ab ${when(w.s)}` : `bis ${when(w.e)}`) : (w.s && !isNaN(w.s) ? `seit ${when(w.s)}` : '');
        const left = w.e && !isNaN(w.e) && w.e > Date.now() && (!w.s || w.s <= Date.now()) ? (() => { const m = Math.round((w.e - Date.now()) / 60000); return m < 60 ? `noch ${m} min` : `noch ${Math.round(m / 60)} h`; })() : '';
        const det = [w.head && `<b>${esc(w.head)}</b>`, w.desc && esc(w.desc), w.ins && `<b>Empfehlung:</b> ${esc(String(w.ins).replace(/^Hinweis auf:.*?\n?Handlungsempfehlungen:\s*\n?/s, '').trim())}`,
          (w.s || w.e) && `<b>Gültig:</b> ${w.s && !isNaN(w.s) ? when(w.s) : ''}${w.e && !isNaN(w.e) ? ' bis ' + when(w.e) : ''}`].filter(Boolean).join('\n');
        return `<div class="w${w.adv ? ' adv' : ''}${this._wop[w.k] ? ' op' : ''}" data-k="${esc(w.k)}"><div class="row"><span class="bx" style="background:${col}26">${w.src === 'NINA' ? `<img src="${NINA_IMG}" alt="">` : ico(this._c.icon_map && this._wicon(w.name) !== 'mdi:alert-outline' ? this._wicon(w.name) : (DWDICO[w.code] || this._wicon(w.name + ' ' + (w.head || ''))), col)}</span>
          <div class="tx"><div class="nm">${esc(w.name)}<span class="tg" style="color:${col};background:${col}22">${esc(tag)}</span></div><div class="sb">${esc([sub, left].filter(Boolean).join(' · '))}</div></div>${ico('mdi:chevron-down')}</div>
          <div class="ds"><div>${det}${w.src === 'DWD' ? '<span class="km" data-karte="1" title="Warnkarte"><ha-icon icon="mdi:map-outline"></ha-icon></span>' : ''}</div></div></div>`.replace('<ha-icon icon="mdi:chevron-down">', '<ha-icon class="cv" icon="mdi:chevron-down">');
      }).join('');
      this._set('wl', rows);
    }

    /* ---------- Vorhersage ---------- */
    /* Neuschnee in cm direkt von Open-Meteo (snowfall_sum), alle 30 min, zwischengespeichert */
    async _loadSnow(we) {
      if (this._snowBusy || Date.now() - (this._snowAt || 0) < 1800000) return;
      const lat = num(we.attributes.latitude, num(this._hass.config && this._hass.config.latitude, NaN)), lon = num(we.attributes.longitude, num(this._hass.config && this._hass.config.longitude, NaN));
      if (isNaN(lat) || isNaN(lon)) return;
      if (!this._snow) { try { const c = JSON.parse(localStorage.getItem('wkc-snow') || 'null'); if (c && Date.now() - c.t < 3 * 3600000) { this._snow = c.d; this._snowAt = c.t; if (Date.now() - c.t < 1800000) return; } } catch (e) {} }
      this._snowBusy = true; this._snowAt = Date.now();
      try {
        const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat.toFixed(4)}&longitude=${lon.toFixed(4)}&daily=snowfall_sum,precipitation_sum&timezone=Europe%2FBerlin&forecast_days=9`);
        const j = await r.json(), dd = j && j.daily;
        if (dd && Array.isArray(dd.time)) {
          const m = {}; dd.time.forEach((t, k) => { m[t] = { cm: num(dd.snowfall_sum[k]), mm: num(dd.precipitation_sum[k]) }; });
          this._snow = m; try { localStorage.setItem('wkc-snow', JSON.stringify({ t: Date.now(), d: m })); } catch (e) {}
          this._render(true);
        }
      } catch (e) { console.warn(TAG, 'Open-Meteo Schnee', e); }
      this._snowBusy = false;
    }
    /* v2.14/2.15: Eisregen nur laut Open-Meteo-Wettercode 56/57/66/67 (Vorhersage) */
    async _loadFz(we) {
      if (this._fzBusy || Date.now() - (this._fzTry || 0) < 1800000) return;
      const lat = num(we.attributes.latitude, num(this._hass.config && this._hass.config.latitude, NaN)), lon = num(we.attributes.longitude, num(this._hass.config && this._hass.config.longitude, NaN));
      if (isNaN(lat) || isNaN(lon)) return;
      this._fzBusy = true; this._fzTry = Date.now();
      try {
        const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat.toFixed(4)}&longitude=${lon.toFixed(4)}&hourly=weather_code&models=icon_seamless&timezone=UTC&forecast_days=8`);
        const j = await r.json(), hh = j && j.hourly;
        if (hh && Array.isArray(hh.time)) { const m = {}; hh.time.forEach((t, k) => { if ([56, 57, 66, 67].includes(num(hh.weather_code[k], 0))) m[Date.parse(t + 'Z')] = 1; }); this._fzOm = m; this._fzAt = Date.now(); this._render(true); }
      } catch (e) { console.warn(TAG, 'Open-Meteo Eisregen', e); }
      this._fzBusy = false;
    }
    // Stundenbeginn (ms) -> Eisregen? v2.15: nur was die Vorhersage (Open-Meteo-Code) sagt - der aktuelle Messwert gehoert nicht in die Vorhersage
    _fzMap() { return this._fzOm || {}; }
    // v2.08: Stunde aufbereiten (inkl. Niederschlagsmenge: Schnee in cm, sonst mm); v2.14: Eisregen in mm
    _hItem(x, FZ) {
      const d = new Date(x.datetime), t = num(x.temperature), pr = num(x.precipitation), f = SFR(x.condition || '', t), fz = !!(FZ || this._fzMap())[d.getTime()] && t <= 2;
      return { d, t, c: this._cond(x.condition, this._isNightAt(d)), p: Math.round(num(x.precipitation_probability)), pr, fz, sn: !fz && f >= 0.5, cm: pr * f * SRT(t) };
    }
    _hCols(it) {
      const T = it.map((x) => x.t);
      return it.map((x, i) => {
        // Verlaufsbalken: Farbe gleitet von Stunde zu Stunde (Temperaturfarben der Aussentemperatur-Grafik)
        const t = T[i], a = i ? (T[i - 1] + t) / 2 : t, b = i < T.length - 1 ? (T[i + 1] + t) / 2 : t;
        const am = x.sun ? '&nbsp;' : x.pr < 0.05 ? '–' : x.fz ? `<ha-icon icon="${FZI}" style="color:${FZC}"></ha-icon><span style="color:${FZC}">${dc(Math.max(0.1, x.pr))}<small> mm</small></span>` : x.sn ? `<ha-icon icon="mdi:snowflake" style="color:#fff"></ha-icon>${dc(Math.max(0.1, x.cm))}<small> cm</small>` : `<ha-icon icon="mdi:water" style="color:${C.blue}"></ha-icon>${dc(Math.max(0.1, x.pr))}<small> mm</small>`;
        const top = x.sun ? `<span class="t" style="color:${x.col}">${hhmm(x.d)}</span>${this._img(x.c)}<span class="p" style="color:${x.col}">${x.sun}</span>`
          : `<span class="t">${x.d.getHours()} Uhr</span>${this._img(x.c)}<span class="p${x.p >= 30 ? ' wet' : ''}">${x.p} %</span>`;
        return `<div class="h">${top}<span class="pa">${am}</span><i class="tb" style="background:linear-gradient(90deg,${tc(a)},${tc(t)},${tc(b)})"><b style="background:${tc(t)}"></b></i><span class="tv">${r0(t)}°</span></div>`;
      }).join('');
    }
    // v2.08: Stunden eines angetippten Vorhersagetags
    _dayPanel(D) {
      const x = D.find((q) => q.i === this._dsel); if (!x) return '';
      const nm = this._dayName(x) === 'Heute' ? 'Heute' : WDL[x.d.getDay()];
      const FZd = this._fzMap(), it = (this._fc.hourly || []).filter((h) => sameDay(new Date(h.datetime), x.d) && Date.parse(h.datetime) > Date.now() - 3600000).map((h) => this._hItem(h, FZd));
      let sum = 'Keine Stundenwerte für diesen Tag';
      if (it.length) {
        const w = it.filter((h) => h.pr >= 0.1), fs = w.find((h) => h.sn), fr = w.find((h) => !h.sn && !h.fz), fe = w.find((h) => h.fz);
        const q = []; if (fe) q.push([fe.d, `Eisregen ab ca. ${fe.d.getHours()} Uhr`]); if (fs) q.push([fs.d, `Schnee ab ca. ${fs.d.getHours()} Uhr`]); if (fr) q.push([fr.d, `Regen ab ca. ${fr.d.getHours()} Uhr`]);
        const p = q.sort((a, b) => a[0] - b[0]).map((z) => z[1]); sum = p.length ? p.join(', ') : 'Kein nennenswerter Niederschlag';
      }
      return `<div class="dp"><div class="dpt"><span><b>${nm}</b> · ${sum}</span><span class="dpx" data-dayx="1"><ha-icon icon="mdi:close"></ha-icon></span></div>${it.length ? `<div class="dh">${this._hCols(it)}</div>` : ''}</div>`;
    }
    // v2.07: Schnee/Regen aus der Stundenvorhersage der eigenen Wetter-Entitaet (KI) statt Open-Meteo – je Stunde Zustand + Temperatur -> Schnee- bzw. Regenanteil,
    // Neuschnee temperaturabhaengig (um 0 °C 0,7 cm je mm, bis -5 °C 1 cm, darunter 1,5 cm); Tagessumme bleibt die der Entitaet
    _days(we) {
      const D = (this._fc.daily || []).slice(0, Math.max(3, num(this._c.days, 7)));
      const key = (d) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
      const fr = SFR, rt = SRT;
      const FZ = this._fzMap(), H = {}; (this._fc.hourly || []).forEach((h) => { const p = num(h.precipitation); if (p <= 0) return; const d = new Date(h.datetime), k = key(d), t = num(h.temperature, 0), f = fr(h.condition || '', t);
        const o = H[k] || (H[k] = { p: 0, sw: 0, cm: 0, fz: 0 }); o.p += p; if (FZ[d.getTime()] && t <= 2) { o.fz += p; return; } o.sw += p * f; o.cm += p * f * rt(t); });
      return D.map((x, i) => {
        const d = new Date(x.datetime), pr = num(x.precipitation), hi = num(x.temperature), lo = num(x.templow, hi - 3), h = H[key(d)];
        let share, cmw, fzs = 0;
        if (h && h.p >= 0.05) { share = h.sw / h.p; cmw = h.sw > 0 ? h.cm / h.sw : 0.7; fzs = h.fz / h.p; }
        else { const c = x.condition || ''; share = c === 'snowy' ? 1 : c === 'snowy-rainy' ? 0.5 : 0; cmw = rt((hi + lo) / 2); }
        const fz = pr * fzs, sw = pr * share, cm = sw * cmw, rain = Math.max(0, pr - sw - fz), snow = cm >= 0.5, fzv = fz >= 0.1 ? fz : 0;
        return { ws: num(x.wind_speed, NaN), wb: num(x.wind_bearing, NaN), d, i, cond: (i === 0 && sameDay(d, new Date()) ? this._todayCond(x.condition) : x.condition), hi, lo, pr, pp: Math.round(num(x.precipitation_probability)), snow, cm, sw: snow ? sw : 0, fz: fzv, rain: (snow ? rain : pr - fzv) };
      });
    }
    // v2.60: Heute-Symbol = haeufigster Zustand der Fusion-Entitaet ueber die Tagesstunden (seit Mitternacht verlaufen + restliche Stundenvorhersage).
    // Fusions eigener Tageswert fuer heute rechnet nur die noch kommenden Stunden – abends also nur Nacht (klar -> „sunny“).
    _loadDay() {
      if (!this._hass || this._dayBusy || Date.now() - (this._dayAt || 0) < 600000) return;
      this._dayBusy = true; this._dayAt = Date.now();
      const st = new Date(); st.setHours(0, 0, 0, 0);
      this._hass.callWS({ type: 'history/history_during_period', start_time: st.toISOString(), end_time: new Date().toISOString(), entity_ids: [this._c.entity],
        minimal_response: true, no_attributes: true, significant_changes_only: false })
        .then((r) => { const a = (r && r[this._c.entity]) || []; this._dayHist = a.map((x) => ({ t: (x.lu || x.lc) * 1000, s: x.s })).filter((x) => x.s && !/unknown|unavailable/.test(x.s)); this._render(true); })
        .catch((e) => console.warn(TAG, 'heute', e)).finally(() => { this._dayBusy = false; });
    }
    _todayCond(fus) {
      this._loadDay();
      const W = {}, add = (c, m) => { if (!c || m <= 0) return; c = c === 'clear-night' ? 'sunny' : c === 'partlycloudy-night' ? 'partlycloudy' : c; W[c] = (W[c] || 0) + m; };
      const now = Date.now(), st = new Date(); st.setHours(0, 0, 0, 0);
      const Hs = this._dayHist || [];
      for (let i = 0; i < Hs.length; i++) {
        const a = Math.max(Hs[i].t, st.getTime()), b = i + 1 < Hs.length ? Hs[i + 1].t : now;
        for (let t = a; t < b; t += 600000) if (!this._isNightAt(new Date(t))) add(Hs[i].s, Math.min(10, (b - t) / 60000));
      }
      (this._fc.hourly || []).forEach((h) => { const d = new Date(h.datetime); if (d.getTime() > now && sameDay(d, new Date()) && !this._isNightAt(d)) add(h.condition, 60); });
      const k = Object.keys(W); if (!k.length) return fus;
      return k.reduce((x, y) => (W[y] > W[x] ? y : x));
    }
    _fcast(we) {
      this._loadFz(we);
      const D = this._days(we);
      if (!D.length) { this._set('fl', `<div class="lg">Vorhersage wird geladen …</div>`); this._set('ffx', ''); return; }
      const style = /linie/.test(this._c.forecast_style || '') ? 'linie' : 'balken';
      this._set('ffx', `<ha-icon icon="${this._open.fc === 'zu' ? 'mdi:plus-circle-outline' : 'mdi:minus-circle-outline'}" style="--mdc-icon-size:13px;opacity:.7"></ha-icon>`);
      const tNow = this._c.temperature_entity && this._hass.states[this._c.temperature_entity] ? num(this._hass.states[this._c.temperature_entity].state, num(we.attributes.temperature)) : num(we.attributes.temperature);
      const fw = this._fw || (this._root.getElementById('fl') || {}).clientWidth || 0, n = D.length;
      // nur ganze Tage sichtbar: so viele Spalten wie (mind. 54 px) passen, Rest per Wischen, rastet tageweise ein
      const k = fw ? Math.max(3, Math.min(n, Math.floor(fw / 54))) : n, iw = k < n ? `width:${(fw * n / k).toFixed(1)}px` : 'width:100%';
      this._set('fl', `<div class="fsc${k < n ? ' snap' : ''}"><div class="fin" style="${iw}">${this._chart(D, tNow, style)}</div></div>${this._dayPanel(D)}`);
    }
    _dayName(x) { return x.i === 0 && sameDay(x.d, new Date()) ? 'Heute' : WD[x.d.getDay()]; }
    _chart(D, tNow, mode) {
      const n = D.length, CH = 118, PT = 24, PB = 24, lo = Math.min(...D.map((x) => x.lo)), hi = Math.max(...D.map((x) => x.hi));
      const y = (v) => PT + (hi - v) / Math.max(1, hi - lo) * (CH - PT - PB), X = (i) => (i + 0.5) / n * 100;
      const col = `grid-template-columns:repeat(${n},minmax(0,1fr))`, today0 = this._dayName(D[0]) === 'Heute';
      const pMax = Math.max(2, ...D.map((x) => x.pr));
      // v2.43: Windpfeil wie in der Windrose (schmaler Pfeil mit Kontur, zur Spitze weich ausgeblendet); Spitze zeigt, wohin der Wind weht
      const wPfeil = (col, b) => { const id = 'wp' + (++wpN); return `<svg viewBox="-2 -2 26 30" style="transform:rotate(${b}deg)"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${col}"/><stop offset="1" stop-color="${col}" stop-opacity=".25"/></linearGradient></defs><path d="M11,28 L0,0 L11,8 L22,0 Z" fill="url(#${id})" stroke="${col}" stroke-width="1.4" stroke-linejoin="round"/></svg>`; };
      const wc = (v) => (v < 39 ? C.green : v < 62 ? C.yellow : v < 89 ? C.orange : v < 118 ? C.red : C.purple); // v1.54: Mittelwind der Vorhersage nach Beaufort/Kuestenwarnung (wie Windstaerke in der Wetterstation)
      // Kopf: Tag + Icon
      let s = `<div class="cg" style="${col}">${D.map((x) => `<div class="cc dc${this._dsel === x.i ? ' sel' : ''}" data-day="${x.i}"><div class="d${this._dayName(x) === 'Heute' ? ' n' : ''}">${this._dayName(x)}</div><div class="dt${this._dayName(x) === 'Heute' ? ' n' : ''}">${x.d.getDate()}.${x.d.getMonth() + 1}.</div>${this._img(x.cond)}</div>`).join('')}</div>`;
      // Diagramm
      s += `<div class="ca" style="height:${CH}px">`;
      for (let i = 1; i < n; i++) s += `<i class="sp" style="left:${(i / n * 100).toFixed(2)}%"></i>`;
      if (lo < 0 && hi > 0) s += `<i class="z0" style="top:${y(0).toFixed(1)}px"></i><span class="z0l" style="top:${(y(0) - 7).toFixed(1)}px">0°</span>`;
      if (mode === 'linie') {
        const path = (k) => { let d = `M${X(0)},${y(D[0][k])}`; for (let i = 1; i < n; i++) { const x0 = X(i - 1), x1 = X(i), y0 = y(D[i - 1][k]), y1 = y(D[i][k]), m = (x1 - x0) / 2; d += ` C${x0 + m},${y0} ${x1 - m},${y1} ${x1},${y1}`; } return d; };
        s += `<svg viewBox="0 0 100 ${CH}" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%;overflow:visible"><defs><linearGradient id="wkg" x1="0" y1="${y(hi)}" x2="0" y2="${y(lo)}" gradientUnits="userSpaceOnUse">${[0, 0.25, 0.5, 0.75, 1].map((k) => `<stop offset="${k}" stop-color="${tc(hi - (hi - lo) * k)}"/>`).join('')}</linearGradient></defs>
          <path d="${path('hi')}" fill="none" stroke="url(#wkg)" stroke-width="3" stroke-linecap="round" vector-effect="non-scaling-stroke"/>
          <path d="${path('lo')}" fill="none" stroke="url(#wkg)" stroke-width="3" stroke-linecap="round" stroke-dasharray="4 5" vector-effect="non-scaling-stroke"/></svg>`;
        D.forEach((x, i) => { s += `<b class="pt" style="left:${X(i)}%;top:${y(x.hi).toFixed(1)}px;background:${tc(x.hi)}"></b><b class="pt" style="left:${X(i)}%;top:${y(x.lo).toFixed(1)}px;background:${tc(x.lo)}"></b>`; });
      } else {
        D.forEach((x, i) => {
          const t = y(x.hi), b = y(x.lo), h = Math.max(8, b - t);
          s += `<b class="bar" style="left:${X(i)}%;top:${t.toFixed(1)}px;height:${h.toFixed(1)}px;background:linear-gradient(180deg,${tc(x.hi)},${tc((x.hi + x.lo) / 2)},${tc(x.lo)})"></b>`;
        });
      }
      D.forEach((x, i) => { s += `<span class="vh" style="left:${X(i)}%;top:${(y(x.hi) - 21).toFixed(1)}px">${r0(x.hi)}°</span><span class="vl" style="left:${X(i)}%;top:${(y(x.lo) + 7).toFixed(1)}px">${r0(x.lo)}°</span>`; });
      s += `</div>`;
      // Niederschlag (v2.07: Mischniederschlag – Balken oben weiss = Schnee, unten blau = Regen; darunter cm Neuschnee und mm Regen)
      s += `<div class="cg pr" style="${col}">${D.map((x) => {
        const h = x.pr > 0.04 ? Math.max(3, x.pr / pMax * 12) : 0, hs = x.snow ? Math.max(2, h * x.sw / Math.max(x.pr, 0.01)) : 0, hf = x.fz ? Math.max(2, h * x.fz / Math.max(x.pr, 0.01)) : 0, hr = Math.max(0, h - hs - hf);
        const sv = x.snow ? `<div class="pv"><ha-icon icon="mdi:snowflake" style="color:#fff"></ha-icon>${dc(x.cm)}<small> cm</small></div>` : '';
        const fv = x.fz ? `<div class="pv" style="color:${FZC}${x.snow ? ';margin-top:1px' : ''}"><ha-icon icon="${FZI}" style="color:${FZC}"></ha-icon>${dc(x.fz)}<small> mm</small></div>` : '';
        const rv = (!x.snow && !x.fz) || x.rain >= 0.1 ? `<div class="pv"${x.snow || x.fz ? ' style="margin-top:1px"' : ''}><ha-icon icon="mdi:water" style="color:${C.blue}"></ha-icon>${dc(x.rain)}<small> mm</small></div>` : '';
        const segs = [[hs, 'rgba(255,255,255,.55)'], [hf, FZB], [hr > 0.5 ? hr : 0, 'rgba(10,132,255,.55)']].filter((z) => z[0] > 0);
        return `<div class="cc"><div class="pb" style="flex-direction:column;justify-content:flex-end">${segs.map((z, j) => `<span style="height:${z[0].toFixed(1)}px;background:${z[1]};border-radius:${segs.length === 1 ? '2px' : j === 0 ? '2px 2px 0 0' : j === segs.length - 1 ? '0 0 2px 2px' : '0'}"></span>`).join('')}</div>${sv}${fv}${rv}</div>`;
      }).join('')}</div>`;
      // Wind
      s += `<div class="cg wd" style="${col}">${D.map((x) => isNaN(x.ws) ? '<div class="cc"></div>' : `<div class="cc"><span class="wa">${wPfeil(wc(x.ws), isNaN(x.wb) ? 180 : Math.round(x.wb))}</span><span class="wv">${Math.round(x.ws)}<small> km/h</small></span></div>`).join('')}</div>`;
      return s;
    }

    /* ---------- Effekte (CSS wie ELMO-Hauskarte, Startzeit nach Uhrzeit -> kein Neustart) ---------- */
    _fxHtml(c, night, el, phase, wf = 1) {
      const nz = this._c.effekte === 'neu'; // v2.39
      const fein = this._c.tropfen === 'fein'; // v2.75: schmalere Regentropfen (iPad)
      const now = Date.now() / 1000, neg = (d, off) => (-((now + (off || 0)) % d)).toFixed(2);
      let sd = Math.floor(now / 3600) * 7919 + 17; const R = () => { sd = (sd * 16807) % 2147483647; return (sd - 1) / 2147483646; };
      const rain = /rainy|pouring|hail|lightning/.test(c) && c !== 'snowy-rainy', snow = /snowy/.test(c), storm = /lightning|exceptional/.test(c);
      const fog = c === 'fog', partly = /partlycloudy/.test(c), sun = c === 'sunny' || (c === 'partlycloudy' && !night), stars = c === 'clear-night' || (partly && night);
      const showClouds = c === 'cloudy' || partly || rain || snow || /windy/.test(c);
      const fall = Math.max(80, ((this._root.getElementById('fx') || {}).clientHeight || 130) + 6); // v2.12: Fallweg nur bis zum Ende des Effekt-Bereichs (vorher ganze Kartenhoehe)
      let h = '';
      if (stars) {
        // v1.62: mehr Sterne, jeder 8. heller mit kraeftigem Funkeln; zwei Sternschnuppen versetzt
        // v2.40: keine Sterne hinter dem grossen Icon (dunkle Mondseite ist durchsichtig -> Sterne sahen aus wie auf dem Mond)
        const fxEl = this._root.getElementById('fx'), miEl = this._root.querySelector('#cur .mi');
        const fr = fxEl && fxEl.getBoundingClientRect(), mr = miEl && miEl.getBoundingClientRect();
        const FW = (fr && fr.width) || 480, FH = (fr && fr.height) || 130;
        const kf = c === 'clear-night' ? 0.25 : 0.42; // v2.42: nur die Mondscheibe (bzw. Wolke+Mond) freihalten, nicht das ganze Icon-Feld
        const ic = mr && mr.width ? { x: mr.left - fr.left + mr.width / 2, y: mr.top - fr.top + mr.height / 2, r: mr.width * kf + 3 } : { x: 38, y: 50, r: 80 * kf + 3 };
        // v2.64: auch um die Temperatur (GARTEN + Zahl + Tendenz) einen kleinen sternfreien Abstand halten
        const tEl = this._root.getElementById('tmp'), trc = tEl && tEl.getBoundingClientRect(), PAD = 10;
        const tz = (trc && trc.width && fr) ? { l: trc.left - fr.left - PAD, r: trc.right - fr.left + PAD, t: trc.top - fr.top - PAD, b: trc.bottom - fr.top + PAD } : null;
        const frei = (lx, ty) => { const px = lx / 100 * FW, py = ty / 100 * FH; return Math.hypot(px - ic.x, py - ic.y) > ic.r && !(tz && px > tz.l && px < tz.r && py > tz.t && py < tz.b); };
        for (let i = 0; i < 44; i++) {
          const br = i % 8 === 0, sz = (br ? 1.8 + R() * 0.4 : 0.9 + R() * 1.1).toFixed(1), d = nz ? 3 + R() * 2.5 : (br ? 5 + R() * 3 : 3 + R() * 2.5);
          let lx = R() * 100, ty = R() * 92; for (let t = 0; t < 8 && !frei(lx, ty); t++) { lx = R() * 100; ty = R() * 92; }
          if (!frei(lx, ty)) continue;
          h += `<div class="star${br ? ' br' : ''}${nz ? ' n2' : ''}" style="left:${lx.toFixed(1)}%;top:${ty.toFixed(1)}%;width:${sz}px;height:${sz}px;animation-duration:${d.toFixed(2)}s;animation-delay:${neg(d, i * 1.3)}s"></div>`;
        }
        const dirs = [[60, 22], [-60, 22], [56, 28], [-56, 28]];
        [[11, 0], [17, 6]].forEach(([md, off]) => { const dr = dirs[Math.floor(R() * dirs.length)], ang = (Math.atan2(dr[1], dr[0]) * 180 / Math.PI + 180).toFixed(1);
          h += `<div class="shooting-star" style="top:${(6 + R() * 18).toFixed(1)}%;left:${Math.max(dr[0] > 0 ? 20 + R() * 35 : 50 + R() * 35, (ic.x + ic.r + 4) / FW * 100 + (dr[0] < 0 ? 60 / FW * 100 : 0)).toFixed(1)}%;--mx:${dr[0]}px;--my:${dr[1]}px;--trail-rotate:${ang}deg;animation-duration:${md}s;animation-delay:${neg(md, off)}s"></div>`; });
      }
      // goldene Stunde (Sonne zwischen -4° und 4°, also etwa 30–50 min um Auf-/Untergang): Morgenrot (rosa-rot) bzw. Abendrot (orange-rot) am Himmel, Wolken warm angestrahlt
      const golden = !night && el < 4 && el > -4 && !/rainy|pouring|snowy|lightning|fog|hail|exceptional/.test(c);
      if (golden) h += `<div class="sky-gold ${phase === 'm' ? 'mo' : 'ab'}"></div>`;
      if (sun) {
        const gold = el < 4;
        h += `<div class="sun-light${gold ? ' gold' : ''}"></div><div class="sun-rays${gold ? ' gold' : ''}" style="animation-delay:${neg(90)}s, ${neg(7)}s"></div><div class="sun-sweep${gold ? ' gold' : ''}" style="animation-delay:${neg(14)}s"></div>`;
      }
      // Haufenwolke (11.12.2026, Hoehe B): zwei Reihen runder Ballen mit gemeinsamer flacher Unterkante, Kern verbindet die Reihen,
      // Licht von der Sonnenseite, festere Oberkante, weich ausfransende Unterseite. Jeder Ballen bleibt in der Box (keine harte Kante),
      // kein Weichzeichner. A = Breite/Hoehe der Box (1,5), sunSide -1 = Sonne links, 1 = rechts, 0 = diffus; hiRgb optional (Glut-Kern).
      const wolkeBg = (rgb, rnd, sunSide, hiRgb, A = 1.5) => {
        const c = String(rgb).split(',').map(Number);
        const mx = (b, f) => c.map((v, j) => Math.round(v + (b[j] - v) * f)).join(',');
        const sh = mx([80, 88, 110], 0.38), hi = hiRgb || mx([255, 255, 255], 0.6);
        const ST_W = [[1, 0], [0.9, 30], [0.66, 52], [0.38, 70], [0.14, 86], [0, 100]];
        const ST_F = [[1, 0], [0.95, 40], [0.8, 62], [0.45, 80], [0.12, 92], [0, 100]];
        const g = (rw, x, y, col, a, sq = 1, fest = false) => `radial-gradient(${rw.toFixed(1)}% ${(rw * A * sq).toFixed(1)}% at ${x.toFixed(1)}% ${y.toFixed(1)}%, ${(fest ? ST_F : ST_W).map(([f, p]) => `rgba(${col},${(a * f).toFixed(2)}) ${p}%`).join(', ')})`;
        const P = [[15, 28, 68], [17, 45, 62], [16, 62, 63], [13, 76, 69], [11, 16, 73], [10, 85, 73], [13, 40, 42], [12, 56, 38]].map(([rw, x, y], i) => {
          rw *= 0.92 + rnd(i) * 0.16; x += (rnd(i + 8) - 0.5) * 4; y += (rnd(i + 16) - 0.5) * 4;
          return [Math.min(rw, x, 100 - x, y / A, (100 - y) / A), x, y];
        });
        const topY = Math.min(...P.map((p) => p[2]));
        const L = [];
        if (sunSide) {
          L.push(g(24, 50 + sunSide * 16, topY + 8, hi, 0.42, 0.55, true));
          L.push(g(26, 50 - sunSide * 14, 82, sh, 0.4, 0.3));
        }
        L.push(g(40, 50, 84, sh, 0.45, 0.16));
        const midY = (topY + 80) / 2, ry = (80 - topY) / 2 + 6;
        L.push(g(30, 50, midY, rgb, 0.5, Math.min(ry / (30 * A), (100 - midY) / (30 * A), midY / (30 * A))));
        for (const [rw, x, y] of P) L.push(g(rw, x, y, rgb, 0.66 * Math.min(1, rw / 14), 1, y < 70));
        L.push(g(38, 50, 76, rgb, 0.6, 0.22));
        return L.join(', ');
      };
      const sunSide = (sun || golden) && !(rain || snow) ? -1 : 0; // Sonnenlicht kommt in dieser Karte von links oben
      if (showClouds) {
        const stormy = rain || snow, n = partly && !stormy ? (night ? 6 : 4) : stormy ? 8 : (night ? 8 : 6), /* v2.62: nachts mehr Wolken */ dark = Math.floor(R() * n), stag = 31.5 / n;
        // Gewitter: alle Wolken blitzen, versetzt nacheinander (je Wolke eigener Takt)
        const fP = 24, fOff = R() * fP;
        // v1.59: Regen-/Gewitter-/Schneewolken heller (auf der dunklen Glas-Karte wirkten die ELMO-Grautoene fast schwarz)
        const rainSh = ['200,204,212', '180,184,194', '165,170,182', '215,218,226'], nightSh = ['128,133,156', '112,117,142', '145,150,170', '102,107,132'] /* v2.63: zurueck auf das hellere Blaugrau (besser erkennbar als das ELMO-Blau-Violett) */, nightRainSh = ['150,152,166', '135,137,152', '162,164,178', '142,144,160'];
        for (let i = 0; i < n; i++) {
          // v1.43: Wolken in Pixelgroesse wie ELMO (bauschig, ca. 2,7 : 1) statt Prozent der breiten Karte (wurden flach und lang gezogen)
          const W = Math.max(240, (this._root.getElementById('hero') || {}).clientWidth || 480), big = i % 3 === 0;
          const far = nz && (i % 5 === 1 || i % 5 === 3), wp = Math.min(W * 0.42, big ? 140 + R() * 50 : 85 + R() * 45) * (!nz ? 1 : far ? 0.6 : 1.08), w = wp / W * 100, top = (!nz ? 2 + R() * 44 : far ? R() * 24 : 8 + R() * 40).toFixed(0);
          const op = (stormy ? (0.55 + R() * 0.3) : night ? (0.42 + R() * 0.2) : (0.25 + R() * 0.2)) * (far ? 0.6 : 1);
          const d = (25 + R() * 13) * (!nz ? 1 : far ? 1.75 : 0.85) / wf, del = (Number(neg(d)) - i * stag / wf).toFixed(2);
          const goldSh = phase === 'm' ? ['255,196,206', '255,176,186', '255,214,214', '250,160,175'] : ['255,190,150', '255,168,120', '255,206,170', '245,150,105'];
          const rgb = stormy ? (storm ? (night ? ['92,96,112', '78,82,98', '104,108,124', '86,90,106'] : ['128,133,148', '110,115,132', '96,101,118', '142,146,160']) : night ? nightRainSh : rainSh)[Math.floor(R() * 4)] : night ? nightSh[Math.floor(R() * 4)] : golden ? goldSh[Math.floor(R() * 4)] : (i === dark ? '175,172,168' : '255,255,255');
          const fl = storm, fp = fP.toFixed(2), fd = (-(((now + fOff + i * fP / n + R() * 0.8) % Number(fp)))).toFixed(2);
          const kx = (W * 1.04 + wp * 0.2).toFixed(0), ko = op.toFixed(2), kn = `wkc${kx}o${ko.replace('.', '')}`; // v2.11: feste Zahlen statt var() in Keyframes (Safari/iPad)
          h += `<style>@keyframes ${kn}{0%{transform:translate3d(0,0,0);opacity:0}16%{opacity:${ko}}93%{opacity:${ko}}100%{transform:translate3d(${kx}px,0,0);opacity:0}}</style>`;
          const rs = Array.from({ length: 24 }, () => R());
          h += `<div class="cloud${fl ? (nz ? ' fl2' : ' flash l') : ''}" style="${nz ? `z-index:${far ? 0 : 1};` : ''}animation-name:${fl && !nz ? kn + ', wk-cloud-flash-l' : kn};top:${top}px;width:${wp.toFixed(0)}px;margin-top:-${(wp * 0.12).toFixed(0)}px;background:${wolkeBg(rgb, (k) => rs[k % 24], sunSide, null, 1.5)};--cb:${(wp / 50).toFixed(1)}px;--cloud-opacity:${op.toFixed(2)};--cloud-rgb:${rgb};left:-${(wp * 0.6).toFixed(0)}px;--dx:${(W * 1.04 + wp * 0.2).toFixed(0)}px;animation-duration:${d.toFixed(1)}s${fl && !nz ? ', ' + fp + 's' : ''};animation-delay:${del}s${fl && !nz ? ', ' + fd + 's' : ''}${fl && nz ? `;--fd:${fd}s` : ''}"></div>${fl && nz ? `<div class="hflash" style="animation-delay:${fd}s"></div>` : ''}`;
        }
      }
      if (rain) {
        const sx = nz && fein ? ' scaleX(.5)' : ''; // v2.78: halbe Breite per Skalierung – width:0.5px wird auf 1 px aufgerundet
        h += `<style>@keyframes wkr${fall}{0%{transform:translateY(0)${sx};opacity:0}10%{opacity:.9}90%{opacity:.8}97%{opacity:.45}100%{transform:translateY(${fall}px)${sx};opacity:0}}</style>`;
        const n = c === 'pouring' || storm ? 36 : 26, gap = 108 / n; let cur = -4; // v2.18: dezenter, aber sichtbar
        const fw = (this._root.getElementById('fx') || {}).clientWidth || 0, dp = window.devicePixelRatio || 1; // v2.78: auf ganze Geraete-Pixel setzen, damit der Strich scharf bleibt
        const lx = (p) => (fw ? (Math.round(p / 100 * fw * dp) / dp).toFixed(3) + 'px' : p.toFixed(1) + '%');
        for (let i = 0; i < n; i++) {
          cur += gap * (0.45 + R() * 1.1);
          const d = (c === 'pouring' || storm ? 0.32 : 0.46) + R() * 0.08, len = (8 + R() * 4).toFixed(1);
          if (nz) { const far = i % 3 === 0, dd = far ? d * 1.35 : d, a0 = (0.78 + R() * 0.17) * (far ? 0.6 : 1);
            h += `<div class="rain-drop n2" style="animation-name:wkr${fall};left:${lx(cur)};width:1px;transform-origin:0 0;height:${(len * (far ? 0.85 : 1.2)).toFixed(1)}px;--fall:${fall}px;--drop-alpha:${a0.toFixed(2)};animation-duration:${dd.toFixed(2)}s;animation-delay:${neg(dd, i * 0.37)}s"></div>`; continue; }
          h += `<div class="rain-drop" style="animation-name:wkr${fall};left:${cur.toFixed(1)}%;width:${fein ? 1 : 1.5}px;height:${len}px;--fall:${fall}px;--drop-alpha:${(0.62 + R() * 0.2).toFixed(2)};--glow-alpha:${(0.4 + R() * 0.25).toFixed(2)};animation-duration:${d.toFixed(2)}s;animation-delay:${neg(d, i * 0.37)}s"></div>`;
        }
      }
      if (snow && nz) {
        // v2.39: 4 Schaukel-Rhythmen, jede 3. Flocke weiter hinten (kleiner, blasser, langsamer)
        [[8, -6], [-7, 5], [11, -9], [5, -4]].forEach(([m, e], k) => { [0, 1].forEach((f) => { const o = f ? 0.55 : 1;
          h += `<style>@keyframes wkn${fall}_${k}${f}{0%{transform:translate(0,0);opacity:0}10%{opacity:${(0.6 * o).toFixed(2)}}50%{transform:translate(${m}px,${fall / 2}px)}100%{transform:translate(${e}px,${fall}px);opacity:${(0.15 * o).toFixed(2)}}}</style>`; }); });
        for (let i = 0; i < 26; i++) {
          const far = i % 3 === 0, sz = ((1.2 + R() * 1.3) * (far ? 0.6 : 1)).toFixed(1), d = (4.5 + R() * 2.5) * (far ? 1.35 : 1), k = Math.floor(R() * 4);
          h += `<div class="snow-flake" style="animation-name:wkn${fall}_${k}${far ? 1 : 0};left:${(R() * 104).toFixed(1)}%;width:${sz}px;height:${sz}px;--fall:${fall}px;animation-duration:${d.toFixed(2)}s;animation-delay:${neg(d, i * 1.6)}s"></div>`;
        }
      } else if (snow) {
        h += `<style>@keyframes wks${fall}{0%{transform:translate(0,0);opacity:0}10%{opacity:.6}50%{transform:translate(8px,${fall / 2}px)}100%{transform:translate(-6px,${fall}px);opacity:.15}}</style>`;
        for (let i = 0; i < 26; i++) {
          const sz = (1.2 + R() * 1.3).toFixed(1), d = 4.5 + R() * 2.5;
          h += `<div class="snow-flake" style="animation-name:wks${fall};left:${(R() * 104).toFixed(1)}%;width:${sz}px;height:${sz}px;--fall:${fall}px;animation-duration:${d.toFixed(2)}s;animation-delay:${neg(d, i * 1.6)}s"></div>`;
        }
      }
      if (fog) {
        for (let i = 0; i < 5; i++) {
          const d = 7 + i * 1.6 + R() * 2;
          h += `<div class="fog-band" style="top:${(18 + i * 15 + R() * 4).toFixed(1)}%;height:${(22 + R() * 8).toFixed(1)}%;--fog-opacity:${(0.5 - i * 0.045).toFixed(2)};animation-duration:${d.toFixed(2)}s;animation-delay:${neg(d)}s"></div>`;
        }
      }
      return h;
    }
  }

  customElements.define(TAG, WetterKarteCard);

  /* ---------- Grafischer Editor ---------- */
  const LBL = { entity: 'Wetter-Entität', title: 'Titel', forecast_style: 'Darstellung Vorhersage', icons_path: 'Ordner Wetter-Icons', temperature_entity: 'Außentemperatur (Sensor)', trend_entity: 'Temperaturtendenz (Sensor)', trend_icons_path: 'Ordner Tendenz-Icons', temp_chart: 'Mini-Verlauf Außentemperatur anzeigen',
    dwd_entity: 'DWD aktuelle Warnungen', dwd_advance_entity: 'DWD Vorabwarnungen', nina_match: 'NINA-Sensoren (Namensteil)', hours: 'Stunden im Kopfbereich', days: 'Tage in der Vorhersage', test: 'Test-Auswahl anzeigen' };
  const SCHEMA = [
    { name: 'entity', required: true, selector: { entity: { domain: 'weather' } } },
    { name: 'title', selector: { text: {} } },
    { name: 'forecast_style', selector: { select: { mode: 'dropdown', options: [{ value: 'balken', label: 'Balken' }, { value: 'linie', label: 'Linie' }] } } },
    { type: 'expandable', name: 'g_quellen', title: 'Quellen', flatten: true, schema: [
      { name: 'temperature_entity', selector: { entity: { domain: 'sensor' } } },
      { name: 'trend_entity', selector: { entity: { domain: 'sensor' } } },
      { name: 'icons_path', selector: { text: {} } },
      { name: 'trend_icons_path', selector: { text: {} } },
    ] },
    { type: 'expandable', name: 'g_warn', title: 'Warnungen', flatten: true, schema: [
      { name: 'dwd_entity', selector: { entity: { domain: 'sensor' } } },
      { name: 'dwd_advance_entity', selector: { entity: { domain: 'sensor' } } },
      { name: 'nina_match', selector: { text: {} } },
    ] },
    { type: 'expandable', name: 'g_anz', title: 'Anzeige', flatten: true, schema: [
      { name: 'hours', selector: { number: { min: 3, max: 8, step: 1, mode: 'slider' } } },
      { name: 'days', selector: { number: { min: 3, max: 8, step: 1, mode: 'slider' } } },
      { name: 'temp_chart', selector: { boolean: {} } },
      { name: 'test', selector: { boolean: {} } },
    ] },
  ];
  class WetterKarteCardEditor extends HTMLElement {
    setConfig(c) { this._config = Object.assign({}, c || {}); this._render(); }
    set hass(h) { this._hass = h; if (this._form) this._form.hass = h; }
    _render() {
      if (!this._form) {
        this._form = document.createElement('ha-form');
        this._form.computeLabel = (sc) => LBL[sc.name] || sc.title || sc.name;
        this._form.addEventListener('value-changed', (ev) => {
          const v = ev.detail.value || {}, out = { type: this._config.type || 'custom:' + TAG };
          // nur Abweichungen vom Standard speichern (YAML bleibt kurz)
          Object.keys(v).forEach((k) => { const x = v[k]; if (x === undefined || x === null || x === '') return; if (k !== 'entity' && k !== 'title' && x === DEF[k]) return; out[k] = x; });
          Object.keys(this._config).forEach((k) => { if (!(k in out) && !(k in DEF) && k !== 'type') out[k] = this._config[k]; });
          this._config = out;
          this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: out }, bubbles: true, composed: true }));
        });
        this.appendChild(this._form);
      }
      this._form.hass = this._hass;
      this._form.schema = SCHEMA;
      const d = {}; Object.keys(LBL).forEach((k) => { d[k] = k in this._config ? this._config[k] : DEF[k]; });
      this._form.data = d;
    }
  }
  if (!customElements.get(TAG + '-editor')) customElements.define(TAG + '-editor', WetterKarteCardEditor);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: TAG, name: 'Wetter-Karte', description: 'Aktuelles Wetter mit Effekten, Warnungen (DWD/NINA) und Vorhersage' });
})();
