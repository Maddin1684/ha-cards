// energie-karte-card v10.59 (28.12.2026): Auswahl-Pille in Glas statt festem Grau (--auswahl-pille aus bewegung.js)
// energie-karte-card v10.58 (28.12.2026): Umschalter wie beim Alarm – gewaehlter Teil gleitet (bewegung.js), auch ziehbar
// energie-karte-card v10.57 (28.12.2026): Kacheln mit gemeinsamer Rundung (--kasten-rundung, 18 statt 16)
// energie-karte-card v10.56 (28.12.2026): Leistungswerte rollen Ziffer fuer Ziffer (bewegung.js)
// energie-karte-card v10.55 (16.12.2026): Enyaq-Kachel heisst unten 'Batterie' statt 'Akku'.
// energie-karte-card v10.54 (12.12.2026): Ruhe-Pause - Animationen (Fluss, Akku-Welle, Leuchten) halten ausserhalb des Bildschirms und bei Safari im Hintergrund an.
// energie-karte-card v10.53 (08.12.2026): bei Eisregen nie Schnee-Hofbild, auch wenn die Kamera Schnee liegen sah - wie ELMO.
// energie-karte-card v10.52 (08.12.2026): bei Eisregen (sensor.niederschlagsart) kein Schnee-Hofbild aus input_boolean.schnee_hausbild - wie ELMO.
// energie-karte-card v10.51 (08.12.2026): Schnee-Hofbild direkt aus HA (Kamera/input_boolean.schnee_hausbild) statt nur ueber die ELMO-Karte im selben Browser.
// energie-karte-card v10.50 (07.12.2026): Enyaq unterwegs/zurueck sofort ueber die Hof-Kamera (KI prueft den Stellplatz, wenn Martin oder Ramona gehen/kommen) – gilt, bis Skoda eine neuere Position meldet.
// energie-karte-card v10.49 (06.12.2026): Monats-/Wochenansicht – Heute-Punkt bei Netz und Batterie sitzt direkt unter dem Balken (gespiegelte Balken), nicht mehr am unteren Rand.
// energie-karte-card v10.48 (05.12.2026): Hausverbrauch-Kachel – Enyaq als eigener cyanfarbener Anteil in Balken, Leiste und Legende (aus dem Netz-Bezug herausgerechnet; Netz (Haus) + Enyaq + Solar + Batterie = 100 %).
// energie-karte-card v10.47 (05.12.2026): alle Kacheln wie die Enyaq-Kachel – unten links der Wert, rechts der Zusatz (Anteil %, Ladestand, laedt/entlaedt) ohne Trennpunkt; Batterie-Symbol 8 px direkt an der Zahl; schmale Leerzeichen vor Einheiten.
// energie-karte-card v10.46 (05.12.2026): Enyaq-Kachel – Batterie-Symbol 8 px, schmale Leerzeichen vor % und kWh, damit '27,9 kWh 🔋43 %' auf dem iPhone ganz passt.
// energie-karte-card v10.45 (05.12.2026): Enyaq-Kachel – Batterie-Symbol direkt an der Ladestand-Zahl.
// energie-karte-card v10.44 (05.12.2026): Enyaq-Kachel – Ladestand rechts direkt ueber der Ladeleiste (links kWh), nicht mehr unter dem Titel.
// energie-karte-card v10.43 (05.12.2026): Enyaq-Kachel – Ladestand als Zusatzzeile unter dem Titel (wie 'Bezug' bei Netz) statt rechts oben (ueberlappte den Titel).
// energie-karte-card v10.42 (05.12.2026): Enyaq-Kachel – Ladestand beim Laden oben rechts neben dem Titel, unten nur 'xx kWh heute' (war auf dem iPhone abgeschnitten).
// energie-karte-card v10.41 (05.12.2026): Enyaq-Kachel – Trennpunkt vor dem Ladestand entfernt, damit '20,9 kWh 🔋 34 %' auf schmalen Kacheln (iPhone) ganz lesbar bleibt.
// energie-karte-card v10.40 (05.12.2026): Hofbild ohne Enyaq – fehlgeschlagenes Laden wird nach 5 Min erneut versucht (vorher bis zum Neuladen gesperrt); Bilder ohne Auto neu auf HA geladen.
// energie-karte-card v10.39 (05.12.2026): Haus-Modus: bei Einspeisung keine graue gepunktete Bezug-Linie mehr ueber der gruenen Einspeise-Linie (gleicher Weg).
// energie-karte-card v10.38 (05.12.2026): Lichtwelle: eine laengere Welle, fast ohne Pause, Tempo nach Leistung (Enyaq fest ruhig).
// energie-karte-card v10.37 (05.12.2026): Lichtwellen laufen als enge Gruppe (Abstand gut eine Wellenlaenge) mit Pause dazwischen; Enyaq (Linie + Kachel) mit fester ruhiger Laufzeit 2,6 s.
// energie-karte-card v10.36 (05.12.2026): Lichtwelle-Linien mit mehreren Wellen (Option wellen: 1-4 oder 'auto' = 2, ab Erfahrungswert je Fluss 3).
// energie-karte-card v10.35 (05.12.2026): Enyaq-Kachel laedt mit Lichtwelle (heller Streif + Spitze blitzt, Tempo nach Ladeleistung) statt Streifen; Option fluss: 'welle' (heller Streif) / 'welle_farbe' (Streif in Linienfarbe) fuer die Linien.
// energie-karte-card v10.34 (05.12.2026): Option fluss: 'doppel' – ab Erfahrungswert je Fluss laufen zwei Kometen versetzt; Variante 'fein' wieder entfernt.
// energie-karte-card v10.32 (05.12.2026): Option fluss: 'puls' – Leuchtpuls auf den Linien (Gluehpunkt mit Lichthof) statt Komet; zuerst im Test-Bereich.
// energie-karte-card v10.31 (04.12.2026): Netz-Kachel (Verlauf) – Strommast-Symbol wechselt: Export (gruen), wenn im Zeitraum/Balken mehr eingespeist als bezogen wurde, sonst Import (rot).
// energie-karte-card v10.30 (02.12.2026): Hauskachel (schmal) – jeder Tipp wechselt zwischen Linie und Aufteilung; bleibt offen bis zum naechsten Tipp.
// energie-karte-card v10.29 (02.12.2026): Ladestand-Symbol so hoch wie die Ziffern (9 px, auf der Grundlinie).
// energie-karte-card v10.28 (02.12.2026): Ladestand-Symbol kleiner (10 px).
// energie-karte-card v10.27 (02.12.2026): Ladestand (Batterie, Enyaq) mit kleinem Batterie-Symbol – nicht mit den Anteils-Prozenten zu verwechseln.
// energie-karte-card v10.26 (02.12.2026): Tagesanteil in den Live-Kacheln mit Trennpunkt ('6,5 kWh heute · 57 %') statt Klammern.
// energie-karte-card v10.25 (02.12.2026): Option haus_mix – Batterie-Kachel im Verlauf aus Sicht des Hauses wie Netz: Entladung oben (lila, mit Anteil), Laden unten (gruen).
// energie-karte-card v10.24 (02.12.2026): Aufteilungs-Linien (Haus, Solar, Hausverbrauch) mit sanftem Verlauf je Abschnitt statt voller Farben.
// energie-karte-card v10.23 (02.12.2026): Netz-Kachel im Verlauf wie Zaehler und Live-Kachel – Bezug oben (rot), Einspeisung unten (gruen); keine kW-Zahl mehr auf der Einspeise-Linie oben (steht in der Netz-Kachel).
// energie-karte-card v10.22 (02.12.2026): Simulations-Leiste mit Knopf 'Verlauf-Test' – erfundener sonniger Tag fuer die Kacheln unten (Einspeisung, Batterie, Enyaq, Prozente) zum Ansehen.
// energie-karte-card v10.21 (02.12.2026): Option haus_mix – Netz-Kachel im Verlauf zeigt bei Einspeisung beide Richtungen wie die Batterie: ↑ Einspeisung gruen (Anteil an der Solarproduktion) und ↓ Bezug rot (Anteil am Hausverbrauch); ohne Einspeisung wie bisher.
// energie-karte-card v10.20 (02.12.2026): Hausverbrauch-Kachel – gestapelte Balken mit Verlauf (unten schwach, oben kraeftig) wie die anderen Mini-Kacheln.
// energie-karte-card v10.19 (02.12.2026): Option haus_mix – Live-Kacheln Solar und Netz zeigen hinter 'kWh heute' klein den Tagesanteil am Hausverbrauch.
// energie-karte-card v10.18 (02.12.2026): Solar-Kachel im Verlauf zeigt den Anteil von 'Solar direkt' am Hausverbrauch statt der Eigenverbrauchsquote.
// energie-karte-card v10.17 (02.12.2026): Option haus_mix – Verlauf: Netz/Batterie mit Anteil am Hausverbrauch, Solar mit Eigenverbrauchsquote in Klammern; neue Kachel 'Hausverbrauch' unter den vier Kacheln (Solar direkt / Batterie-Entladung / Netz mit kWh und %, davon Enyaq, gestapelte Balken). Batterie laedt nur aus Solar (Gartenhaus).
// energie-karte-card v10.16 (02.12.2026): Aufklapp-Pfeil der schmalen Haus-Kachel rechtsbuendig unter der Linie (Zeile 'kWh heute') statt neben der Linie.
// energie-karte-card v10.15 (02.12.2026): aufgeklappte schmale Haus-Kachel zeigt neben der Leistung auch den Anteil in Prozent.
// energie-karte-card v10.14 (02.12.2026): schmale Hausverbrauch-Kachel (iPhone/iPad) – kleiner Pfeil hinter der Aufteilungs-Linie; Antippen zeigt 4 s die Aufteilung (Quelle, Leistung), zweites Antippen oeffnet die Details.
// energie-karte-card v10.13 (02.12.2026): breite Hausverbrauch-Kachel mit gleichen Schriftgroessen und Abstaenden wie die anderen Kacheln (Tageswert 9,5 px, schmal 17/9 px)
// energie-karte-card v10.12 (02.12.2026): Option haus_kachel: 'breit' – Hausverbrauch-Kachel so breit wie Solar, Wert links, Herkunft (Solar/Netz/Batterie/Enyaq mit Watt) rechts wie bei Solar; zuerst nur in der Test-Ansicht
// energie-karte-card v10.11 (01.12.2026): Tagesverlauf in den Kacheln erst ab 1 Uhr (vorher nur heller Strich am linken Rand).
// energie-karte-card v10.10 (01.12.2026): Hausbilder in Anzeigegroesse (*-520.webp, sauber verkleinert) – keine hellen Kanten mehr durch grobe Safari-Skalierung; Schatten wieder wie vorher.
// energie-karte-card v10.9 (01.12.2026): Hausbild ohne CSS-Schatten-Filter (verursachte auf dem iPad helle Raender beim Laden), Bodenschatten als eigene weiche Flaeche.
// energie-karte-card (30.11.2026): Kartentitel-Groesse aus dem Theme (--ha-card-header-font-size, wie native Karten z. B. Raumklima)
// energie-karte-card v10.8 (30.11.2026): Hausbild erst einblenden, wenn es fertig geladen und dekodiert ist (keine weissen Striche beim Neuladen), Bild auf eigener Grafik-Ebene.
// energie-karte-card (30.11.2026): Groessen/Rundungen vereinheitlicht – Werte-Kacheln Rundung 12.
// energie-karte-card v10.6 (30.11.2026): 'unterwegs' klein unter 'Enyaq' wie 'Bezug' bei Netz; Wert bleibt Ladestand, darunter Reichweite.
// energie-karte-card v10.5 (30.11.2026): Enyaq unterwegs -> keine (gestrichelte) Linie zum leeren Stellplatz.
// energie-karte-card v10.4 (30.11.2026): Vorbereitung 'Enyaq unterwegs' (Option enyaq_tracker): Hofbild ohne Auto (Option haus_ohne_auto, Standard '-ohne-auto'; fehlt das Bild, bleibt das normale), Enyaq-Kachel blass mit 'unterwegs · Ladestand · Reichweite'; Simulation 'Enyaq weg'.
// energie-karte-card v10.3 (29.11.2026: Hausbild nach Wetterlage wie die ELMO-Karte (Option haus_wetter: '/local/energie/hof-', 11 Bilder Tag/Nacht/Regen/Frost/Schnee), Bildwechsel erst nach dem Laden; v10.2: Minikachel heisst Batterie statt Akku; Werte brechen auf schmalen Kacheln (iPad) in zwei Zeilen um statt rechts hinauszulaufen; v10.1: Akku-Minikachel: kWh wieder bei beiden Werten; v10.0: Akku-Minikachel kompakter (Pfeile vor den Werten, kWh einmal) – laeuft auf dem iPad nicht mehr aus der Kachel; kleine Mengen mit 2 Nachkommastellen; v9.9: Aufteilungs-Pillen auf 1 W genau; v9.8: Aufteilungs-Pillen kleiner und dezenter, nicht mehr am Hausbild; v9.7: Solar-Aufteilung (Haus/Akku/Netz) klein auf den Linien, nur wenn Solar gerade auf mindestens zwei Ziele verteilt wird (Option aufteilung, Standard an); v9.6: Akku-Minikachel wieder lila wie vorher; v9.4: Akku-Minikachel zeigt geladen (gruen, nach oben) und entladen (lila, nach unten); v9.3: Batterie-Welle ohne Linie an der Uebergangskante (Deckkraft auf der ganzen Fuellung); v9.2: Batterie-Fuellung mit Welle erst ab 20 %; v9.1: Batterie-Verlauf nur, wenn sich der Ladestand heute geaendert hat; v9.0: Hausbilder werden schon beim Laden der Ressource vorgeladen und sofort gezeigt; v8.9: Verlauf endet ohne senkrechten Strich beim aktuellen Wert; v8.8: Batterie-Fuellfarbe wieder gesetzt (war versehentlich auskommentiert); v8.7: Verlauf ohne gestrichelte Jetzt-Linie, endet senkrecht in eigener Farbe; v8.6:  Batterie-Welle bei 10 % vollstaendig ausgeblendet; v8.5 (28.11.2026: Verlauf dezenter; Netz: Bezug oben, Einspeisung unten mit eigener Nulllinie (nur wenn heute eingespeist wurde); Wasser als Tagesverbrauchs-Linie; Batterie-Welle bei 10 % ausgeblendet; v8.4 (28.11.2026: Option verlauf: Tagesverlauf (0-24 Uhr, 5-Minuten-Faecher) als sehr transparente Flaeche im Hintergrund jeder Kachel, ohne Aktivitaet heute keine Linie; v8.3 (28.11.2026: Solar-Kachel: Dachgaube/Gartenhaus nur sichtbar, solange produziert wird; v8.2 (28.11.2026: Option linien: Bogen wird rechnerisch an die abgerundete Kachel angelegt (beruehrt sie, ragt auf keiner Breite hinein – auch iPad); v8.1 (28.11.2026: Heute-Markierung als kleiner Punkt statt Dreieck; v8.0 (28.11.2026: Heute-Markierung in Woche/Monat nur noch als kleines Dreieck unter dem Balken, Achsbeschriftung unveraendert; v7.9 (28.11.2026: Mini-Kacheln Woche/Monat: heutiger Tag markiert (Punkt unter dem Balken, Achse 'Heute'); v7.8 (28.11.2026: Option linien: Bogen minimal nach rechts, liegt aussen an der Kachel an statt hineinzuragen; v7.7 (28.11.2026: Option linien: Bogen liegt sicher auf der Kachelkante an (beruecksichtigt die abgerundete Ecke); v7.6 (28.11.2026: Option linien: Schlaufe startet auf gleicher Hoehe wie die Wasser-Linie rechts (Kellertuer), Bogen liegt an der Enyaq-Kachel an; v7.5 (28.11.2026: Option linien: Schlaufe als runder Ellipsenbogen – oben aus dem Haus, beruehrt links die Enyaq-Kachel, unten herum weit ausgeholt und von unten links in die Autoseite, ohne Knick; v7.4 (28.11.2026: Option linien: unterer Bogen der Schlaufe weich (ein Bogen ohne Knick) bis in die linke Autoseite; v7.3 (28.11.2026: Option linien: Schlaufe kommt waagerecht von links in die linke Autoseite (nicht mehr ueber die Motorhaube); v7.2 (28.11.2026: Option linien: Schlaufe laeuft in die linke Fahrzeugseite des Enyaq statt vorne links; v7.1 (28.11.2026: Option linien: Schlaufe endet ganz an der linken Aussenseite des Enyaq; v7.0 (28.11.2026: Option linien: Schlaufe endet vorne links am Enyaq (linker Scheinwerfer); v6.9 (28.11.2026: Option linien nach Skizze 3: runde Schlaufe – aus der Hauswand ueber dem Autodach nach links, runder Bogen der die Enyaq-Kachel beruehrt, unten zurueck nach rechts in die linke Autoseite; v6.8 (28.11.2026: Option linien nach Skizze: schmale Schlaufe – aus der Hauswand knapp ueber dem Autodach schraeg nach links unten, Spitze beruehrt die Enyaq-Kachel auf etwa 40 % Hoehe, eng zurueck nach rechts oben in die linke Autoseite; v6.7 (28.11.2026: Option linien: beide Linien (Haus -> Kachel, Kachel -> Auto) an der Enyaq-Kachel mit einem runden Bogen zu einer durchgehenden Linie verbunden; v6.6 (28.11.2026: Option linien: Linie aus dem Haus in die Enyaq-Kachel jetzt auch cyan (gleiche Farbe wie Kachel -> Auto); v6.5 (28.11.2026: Option kabel nach Skizze: schmale Haarnadel-Schleife zwischen Haus und Enyaq-Kachel – aus dem Haus schraeg nach links unten, Spitze beruehrt die Kachelkante etwa auf halber Hoehe, zurueck nach rechts oben ins Auto; v6.4 (28.11.2026: Option kabel nach Skizze 2: Linie aus dem Haus trifft oben die rechte Kante der Enyaq-Kachel, laeuft auf der Kachelkante nach unten und schwingt unten im Bogen nach rechts oben ins Auto (eine durchgehende Linie); v6.3 (28.11.2026: Option kabel: Linie aus dem Haus trifft die Enyaq-Kachel weiter unten (endet dort wie die anderen Linien), knapp darunter laeuft sie wieder aus der Kachel heraus und im Bogen ins Auto – zusammen ein C; v6.2 (28.11.2026: Option kabel: C-Bogen beruehrt die Kachel und sitzt tiefer; v6.1 (28.11.2026: Option kabel: Linie ohne geraden Abschnitt – weich geschwungene Schulter aus dem Haus, runder C-Bogen an der Kachel, Bogen zurueck ins Auto (nach Skizze); v6.0 (28.11.2026: Option kabel nach Martins Skizze: Linie verlaesst das Haus auf Hoehe der Kellertuer waagerecht nach links, C-Bogen der die Enyaq-Kachel oben rechts beruehrt, unterer Bogen fuehrt nach rechts oben ins Auto; v5.9 (28.11.2026: Option kabel: Linie aus dem Haus oben an die Enyaq-Kachel, dort als C-Bogen (beruehrt die Kachelkante) zurueck ins Auto; v5.8 (28.11.2026: Option kabel: eine durchgehende Linie wie die anderen (gleiche Staerke): aus dem Haus oben in die Enyaq-Kachel, in der Kachel umgelenkt und mit einer S-Schwingung (halbe 8) zurueck ins Auto; v5.7 (28.11.2026: Option kabel neu: Kabel aus dem Haus (Kellertuer) oben in die Enyaq-Kachel, unten aus der Kachel zurueck ins Auto – beide cyan, als Kabel (immer sichtbar); v5.6 (28.11.2026: Option enyaq_vom_haus: 'kabel' – cyanfarbenes Ladekabel als Schleife aus dem Haus (Kellertuer), streift die Enyaq-Kachel und endet im Auto; Kabel immer sichtbar, Licht laeuft beim Laden; v5.5 (28.11.2026: Wasser-Linie endet naeher am Haus (Wand verlaeuft unten schraeg nach innen); v5.4 (28.11.2026: Haus-Modus: Wasser-Linie endet an der rechten Hausaussenkante, auf gleicher Hoehe wie die Enyaq-Zuleitung links (Kellertuer); v5.3 (28.11.2026: Haus-Modus: Einspeisung laeuft nicht mehr direkt Solar -> Netz, sondern Solar -> Haus -> Netz (gruene Linie aus der Hauswand zur Netz-Kachel, Solar-Linie traegt den eingespeisten Anteil mit); v5.2 (28.11.2026: Option enyaq_vom_haus: Linie verlaesst das Haus auf Hoehe der Kellertuer, in Netzfarbe (rot); ab der Enyaq-Kachel cyan; v5.1 (28.11.2026: Option enyaq_vom_haus: Ladestrom laeuft aus der Hauswand in die Enyaq-Kachel und von dort weiter ins Auto (zwei Linien, gleiche Richtung); v5.0 (28.11.2026: Option enyaq_vom_haus vereinfacht: eine Linie aus dem Haus (am Auto) zur Enyaq-Kachel, Licht laeuft zum Enyaq; im 'jetzt'-Balken des Hausverbrauchs ist der Enyaq-Anteil cyan statt rot (keine zweite Zeile); v4.9 (28.11.2026: neue Option enyaq_vom_haus (Test): Ladestrom fliesst vom Hausverbrauch zum Auto (Kette Netz -> Haus -> Enyaq), Enyaq-Kachel ruhig per gestrichelter Linie am Auto, in der Hausverbrauch-Kachel zweite Zeile 'Enyaq' mit Anteil; v4.8 (28.11.2026: Enyaq-Ladebalken als Cyan-Verlauf (dunkles Petrol -> Cyan -> helles Eisblau), Ladestreifen dezent; v4.7 (28.11.2026: Haus-Modus: Enyaq-Linie laeuft von der Kachel zum Auto und endet an dessen Aussenkante; Enyaq-Ladebalken in der Kachelfarbe (Cyan); v4.6 (28.11.2026: Hausverbrauch-Titel gleich gross wie Netz/Solar usw.; passt er nicht in die Kachel, steht dort 'Haus'; v4.5 (28.11.2026: Haus etwas kleiner (ca. 8 %); v4.4 (28.11.2026: 'Bezug'/'Einspeisung' naeher am Titel, Wert und Tageswert enger zusammen; v4.3 (28.11.2026: 'Bezug'/'Einspeisung' gleich eingerueckt wie 'Netz'; v4.2 (28.11.2026: Hausverbrauch-Kachel hoeher, Tageswert nicht mehr abgeschnitten; v4.1 (28.11.2026: Titel Hausverbrauch mit Icon linksbuendig; v4.0 (28.11.2026: Haus-Modus: Hausverbrauch-Kachel gleich transparent wie die anderen, mit Titel 'Hausverbrauch'; v3.9 (28.11.2026: Haus-Modus: Seitenkacheln schmaler (Haus gleich gross), mehr sichtbare Linie; v3.8 (28.11.2026: Linien Netz/Batterie enden genau an der Hausaussenkante; v3.7 (28.11.2026: Haus wieder groesser; Netz/Batterie nur noch eine Linie (Netz->Akku laeuft auf gleicher Hoehe hinter dem Haus und erscheint nur, wenn aktiv); v3.6 (28.11.2026: Haus kleiner, damit die Linien zu Netz/Batterie mit Flussrichtung sichtbar sind; v3.5 (28.11.2026: optional Hausbild als Mittelpunkt (haus_bild_tag / haus_bild_nacht, wechselt mit sun.sun): Kacheln rundherum, Fluesse enden am Haus, Solar laeuft hinter das Dach (Gaube hinten), Enyaq-Fluss startet am Auto (links), Wasser zur Garage (rechts), Haus-Werte als Chip unter dem Haus; v3.4: Schieberegler noch dezenter (2px Linie, 11px Knopf); v3.3: Schieberegler mit eigener Endstufe 'Gesamt' (Standard), links davon Stunden/Tage; kein x mehr am Regler; v3.2: Schieberegler ohne Auswahl ohne Knopf (ganze Linie = ganzer Zeitraum, Hinweis), Knopf erst beim Tippen/Ziehen; Zeitmarken mit 'Uhr'; v3.1: Zeitmarken unter dem Schieberegler, Anzahl je nach Breite, gewaehlte Marke hervorgehoben; v3.0: kleines x auch rechts neben dem Schieberegler (setzt Auswahl zurueck); v2.9: Schieberegler endet bei der laufenden Stunde / dem heutigen Tag (keine Zukunft), Zukunftsbalken nicht waehlbar; v2.8: Schieberegler dezenter (kleiner, duenner, gedaempft); v2.7: Schieberegler unter den Mini-Kacheln zum Waehlen von Stunde/Tag; v2.6: kleines x neben gewaehlter Stunde/Tag setzt auf Gesamt zurueck; v2.5: Verlauf enthaelt die laufende Stunde bzw. den laufenden Tag (Live-Zaehlerstand minus letzter Statistikstand), aktualisiert jede Minute; v2.4: Umschalter bleibt rechts, Ueberschrift bricht bei Platzmangel um; v2.3: Verlauf-Kopf bricht um statt abzuschneiden; v2.2: Verlauf-Ueberschrift wie andere Karten (Icon-Kachel, 14px, Trennlinie); v2.1: Balken der Mini-Kacheln mit Verlauf schwach (unten) zu kraeftig (oben); v2.0: Kachel-Flaeche passt sich der Kartenbreite an (iPad/schmale Spalten: Schrift bleibt lesbar statt alles zu verkleinern), Zeitachse Mini-Kacheln kuerzer; v1.9: Mini-Kacheln mit Zeitachse (Uhrzeit, Wochentag, Datum); v1.8: Verlauf unten als Mini-Kacheln (Netz, Solar, Akku, Wasser) mit Tagessumme und Balken, ein Umschalter Tag/Woche/Monat; Kachel-Namen weiss und groesser; v1.7: Netz-Titel bleibt 'Netz', darunter Bezug/Einspeisung; v1.6: Netz zeigt Bezug/Einspeisung mit Strommast-Import/Export-Icon und Titel; v1.5: Icons wie Energiefluss-Karte (mdi), Kachel-Hintergrund wie andere Karten (Apple-Grau .12); v1.4: Batterie-Balken in Kachelfarbe (gruen laedt, lila entlaedt, grau Ruhe), Kacheln noch transparenter; v1.3: Ladestandsbalken einfarbig nach Stand (rot < 20, gelb < 40, gruen) mit Verlauf schwach zu kraeftig; v1.2: Wasser-Balken im Blau der Kachel, Kacheln noch transparenter; v1.1: drehende Sonne weiter links oben, Tagesdaten-Pille standardmaessig aus, Ladestandsbalken als Verlauf rot-gelb-gruen, Kacheln transparenter; v1.0: erste Version – Live-Energiefluss als Kacheln mit atmenden Linien und weichem Lichtschweif (Farben und Glow-Regeln wie Energiefluss-Karte),
// Solar aufgeteilt in Dachgaube/Gartenhaus, Haus-Herkunft jetzt, Batterie- und Enyaq-Ladestand als Balken, Wasser fliesst zum Haus; einklappbare Diagramme Strom und Wasser
// (Tag/Woche/Monat aus der Langzeitstatistik); Simulations-Schalter zum Testen; grafischer Editor fuer alle Entitaeten)
(() => {
  const TAG = 'energie-karte-card';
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
  // v9.0: Hausbilder schon beim Laden der Ressource vorladen (zuletzt benutzte Pfade aus localStorage), damit das Haus sofort da ist
  const PRE = []; const preload = (u) => { if (u && !PRE.includes(u)) { PRE.push(u); const im = new Image(); im.decoding = 'async'; im.src = u; } };
  try { (JSON.parse(localStorage.getItem('ek_haus') || '[]') || []).forEach(preload); } catch (e) {}
  const lastHaus = () => { try { return localStorage.getItem('ek_haus_last') || ''; } catch (e) { return ''; } };

  // v10.3: Hausbild der ELMO-Karte (Wetterlage) -> eigenes Hausbild
  const HWK = { 'haus-tag': 'sonne', 'haus-bewoelkt-tag': 'bewoelkt', 'haus-regen-tag': 'regen-tag', 'haus-nacht': 'nacht', 'haus-regen-nacht': 'regen-nacht',
    'haus-frost-nacht': 'frost-nacht', 'haus-schnee-nacht': 'schnee-nacht', 'haus-bewoelkt-frost-tag': 'frost-tag', 'haus-sonnig-frost-tag': 'frost-sonnig',
    'haus-bewoelkt-schnee-tag': 'schnee-tag', 'haus-sonnig-schnee-tag': 'schnee-sonnig' };
  const C = { red: '#ff453a', green: '#30d158', solar: '#fbbf24', solar2: '#ffe08a', lila: '#bf5af2', blue: '#0a84ff', cyan: 'rgb(64,200,224)', orange: '#f56300', yellow: '#ffd60a', t2: 'rgba(235,235,245,.6)' };
  const DEF = {
    title: 'Energie', link: '', link_label: 'Tagesdaten', simulation: false, charts: true, verlauf: false,
    solar_power: 'sensor.balkonkraftwerk_summe', solar_dachgaube: 'sensor.smart_plug_2212096903668551080548e1e9b26bfc_power', solar_gartenhaus: 'sensor.solarbank_2_e1600_pro_solarleistung', solar_day: 'sensor.solar_kwh_helfer',
    grid_power: 'sensor.stromverbrauch', grid_day: 'sensor.tagesverbrauch_strom', home_day: 'sensor.tagesgesamt',
    battery_power: 'sensor.solarbank_2_e1600_pro_akkuleistung', battery_soc: 'sensor.solarbank_2_e1600_pro_ladestand', battery_invert: false,
    water_flow: 'sensor.flowiq_2200_flow', water_day: 'sensor.tagesverbrauch_wasser_berechnet',
    car_power: 'sensor.wallbox_modbus_ladeleistung', car_day: 'sensor.wallbox_tagesverbrauch', car_soc: 'sensor.enyaq_batterieladezustand', car_grid_power: 'sensor.enyaq_netzladeleistung',
    stat_grid: 'sensor.bezug_stromnetz', stat_solar: ['sensor.smart_plug_2212096903668551080548e1e9b26bfc_energy', 'sensor.system_alt_ertrag_gesamt'],
    stat_charge: 'sensor.aufladeleistung_integral', stat_discharge: 'sensor.entladeleistung_integral', stat_water: 'sensor.watermeter_value',
    stat_export: 'sensor.integral_einspeisung_plus', stat_car: 'sensor.wallbox_tagesverbrauch', haus_mix: false,
  };
  // Testszenarien (W, L/min, Tageswerte)
  const SIM = {
    mittag: { n: 'Mittag', solar: 1950, sg: 1170, grid: -420, bat: 900, soc: 64, water: 0, wall: 0, car: 83, gday: 4.1, hday: 9.5, sday: 6.8, wday: 180, wallday: 0 },
    akku: { n: 'Akku entlädt', solar: 0, sg: 0, grid: 120, bat: -850, soc: 72, water: 0, wall: 0, car: 83, gday: 9.9, hday: 14.6, sday: 5.2, wday: 310, wallday: 0 },
    enyaq: { n: 'Enyaq lädt', solar: 200, sg: 140, grid: 11250, bat: 0, soc: 12, water: 0, wall: 11000, wallNetz: 10600, car: 46, gday: 28.7, hday: 29.7, sday: 1.2, wday: 240, wallday: 18.4 },
    wasser: { n: 'Wasser läuft', solar: 350, sg: 230, grid: 600, bat: 0, soc: 30, water: 14, wall: 0, car: 83, gday: 12.2, hday: 14.0, sday: 1.9, wday: 395, wallday: 0 },
    weg: { n: 'Enyaq weg', solar: 900, sg: 540, grid: 150, bat: 300, soc: 55, water: 0, wall: 0, car: 73, km: 278, weg: true, gday: 6.0, hday: 11.2, sday: 4.4, wday: 210, wallday: 0 },
    voll: { n: 'Alles an', solar: 2100, sg: 1300, grid: 2400, bat: -900, soc: 18, water: 12, wall: 3600, wallNetz: 2000, car: 61, gday: 15.3, hday: 22.8, sday: 7.4, wday: 260, wallday: 6.2 },
  };
  const ICON = {
    solar: 'M4 3h16l2 10H2L4 3zm1.6 2-.9 6h4.6l.4-6H5.6zm5.9 0-.3 6h1.6l-.3-6h-1zm3 0 .4 6h4.6l-.9-6h-4.1zM11 15h2v4h3v2H8v-2h3v-4z',
    grid: 'M8.28 5.45 6.5 4.55 7.76 2h8.48l1.26 2.55-1.78.9L15 4H9zM18.62 8h-4.53l-.79-3h-2.6l-.79 3H5.38L4.1 10.55l1.79.89.4-.79h11.42l.4.79 1.79-.89zM17 22h-2l-3-11h-.01-.01L9 22H7l3.73-13.73h2.54z',
    home: 'M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z',
    bat: 'M16 4h-1V2H9v2H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z',
    water: 'M12 20a6 6 0 0 1-6-6c0-4 6-10.75 6-10.75S18 10 18 14a6 6 0 0 1-6 6z',
    car: 'M18.92 6.01A1.5 1.5 0 0 0 17.5 5h-11a1.5 1.5 0 0 0-1.42 1.01L3 12v8a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1v-1h12v1a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1v-8l-2.08-5.99zM6.5 16A1.5 1.5 0 1 1 8 14.5 1.5 1.5 0 0 1 6.5 16zm11 0a1.5 1.5 0 1 1 1.5-1.5 1.5 1.5 0 0 1-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z',
    ev: 'M5 3h8a2 2 0 0 1 2 2v7h1a2 2 0 0 1 2 2v3a1 1 0 0 0 2 0v-7.5L18.5 8 20 6.5l2 2v8.5a3 3 0 0 1-6 0v-3h-1v7H3V5a2 2 0 0 1 2-2zm0 2v5h8V5H5zm3 6-2 4h2v3l2-4H8v-3z',
    chart: 'M3 13h2v7H3zm4-4h2v11H7zm4-6h2v17h-2zm4 9h2v8h-2zm4-4h2v12h-2z',
    bolt: 'M11 15H6l7-14v8h5l-7 14v-8z',
    chev: 'M7.4 8.6 12 13.2l4.6-4.6L18 10l-6 6-6-6z',
  };
  const num = (v, d = 0) => { const n = parseFloat(v); return isNaN(n) ? d : n; };
  const dc = (v, d = 1) => Number(v).toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d });
  const ROLLT = /^(v-|sd$|sg$|hp$)/; // v10.56: diese Werte rollen (bewegung.js)
  const fmtW = (w) => Math.abs(w) >= 1000 ? dc(Math.abs(w) / 1000, 1) + ' kW' : Math.round(Math.abs(w)) + ' W';
  const ic = (k, col) => `<svg viewBox="0 0 24 24" fill="${col}"><path d="${ICON[k]}"/></svg>`;
  const socCol = (p) => p < 20 ? C.red : p < 40 ? C.yellow : C.green;
  const sum = (a) => a.reduce((m, x) => m + x, 0);
  const niceMax = (v) => { const p = Math.pow(10, Math.floor(Math.log10(v || 1))); for (const m of [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]) if (v <= m * p) return m * p; return 10 * p; };
  const WD = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
  const MON = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];

  // Verteilung wie Energiefluss-Karte: Solar zuerst ins Netz/Akku, Rest ins Haus
  function split(s) {
    const gIn = Math.max(0, s.grid), gOut = Math.max(0, -s.grid), bCh = Math.max(0, s.bat), bDis = Math.max(0, -s.bat);
    const sToGrid = Math.min(s.solar, gOut), sToBat = Math.min(s.solar - sToGrid, bCh), sToHome = Math.max(0, s.solar - sToGrid - sToBat);
    const gToBat = Math.max(0, bCh - sToBat), gToHome = Math.max(0, gIn - gToBat), bToHome = bDis;
    return { sToGrid, sToBat, sToHome, gToBat, gToHome, bToHome, home: sToHome + gToHome + bToHome };
  }
  // Glow-Regeln wie bisher (uix-Styles der Energiefluss-Karte)
  const glowOf = (s) => ({ solar: s.solar >= 1800 ? C.solar : '', grid: s.grid >= 2000 ? C.red : s.grid <= -300 ? C.green : '', bat: s.bat >= 1500 ? C.green : s.bat <= -800 ? C.lila : '',
    water: s.water >= 10 ? C.blue : '', car: s.wall >= 10000 && (s.wallNetz || 0) >= s.wall * 0.95 ? C.cyan : '', home: '' });

  // Geometrie: Breite Wd passt sich der Karte an (330–440 px), erst darueber/darunter wird skaliert
  const VH = 350, TH = 94, FKEYS = [['sToHome', C.solar], ['sToGrid', C.green], ['sToBat', C.solar], ['gToHome', C.red], ['gToBat', C.red], ['bToHome', C.lila], ['water', C.blue], ['wall', C.cyan]];
  function geo(Wd, house, carHouse, wide) {
    if (house) return geoHouse(Wd, carHouse, wide);
    const m = 4, tw = Math.max(90, Math.min(110, (Wd - 2 * m - 2 * 30) / 3)), xl = m + tw / 2, xr = Wd - m - tw / 2, xc = Wd / 2;
    const sw = Math.min(220, Wd - 2 * m - tw - 24), sL = xc - sw / 2, sR = xc + sw / 2, h = tw / 2;
    const T = { solar: [xc, 46, sw], grid: [xl, 180, tw], home: [xc, 180, tw], bat: [xr, 180, tw], water: [xl, 302, tw], car: [xr, 302, tw] };
    const f = (v) => v.toFixed(1);
    const P = [
      `M${f(xc)},93 L${f(xc)},133`,
      `M${f(sL)},46 C${f(sL - (sL - xl) * 0.74)},46 ${f(xl)},80 ${f(xl)},133`,
      `M${f(sR)},46 C${f(sR + (xr - sR) * 0.74)},46 ${f(xr)},80 ${f(xr)},133`,
      `M${f(xl + h)},180 L${f(xc - h)},180`,
      `M${f(xl)},227 C${f(xl)},250 ${f(xc - 60)},246 ${f(xc)},246 C${f(xc + 60)},246 ${f(xr)},250 ${f(xr)},227`,
      `M${f(xr - h)},180 L${f(xc + h)},180`,
      `M${f(xl + h)},302 C${f(xl + h + 52)},302 ${f(xc - 18)},276 ${f(xc - 18)},227`,
      `M${f(xc + 18)},227 C${f(xc + 18)},276 ${f(xr - h - 52)},302 ${f(xr - h)},302`];
    return { Wd, VH, T, flows: FKEYS.map(([k, col], i) => [P[i], k, col]) };
  }
  // Haus-Modus: Hausbild 'Hof' (1131 x 1391, freigestellt) in der Mitte, Kacheln rundherum.
  // Bildmasse als Anteil: Waende links/rechts, Dachfirst (Solar kommt von hinten), Auto (links unten), Garage (rechts unten)
  const HOF = { ar: 1131 / 1391, wl: 0.046, wr: 0.98, wy: 0.45, roof: [0.6, 0.05], car: [0.2, 0.86], carEdge: [0.045, 0.86], water: [0.78, 0.9] };
  function geoHouse(Wd, carHouse, wide) {
    const P0 = HOF, m = 4, tw0 = Math.max(90, Math.min(110, (Wd - 2 * m - 2 * 30) / 3)), tw = Math.max(86, tw0 - 14), xl = m + tw / 2, xr = Wd - m - tw / 2, xc = Wd / 2, h = tw / 2;
    const sw = Math.min(220, Wd - 2 * m - tw0 - 24), sL = xc - sw / 2, sR = xc + sw / 2;
    // Hausbreite wie bisher (aus der normalen Kachelbreite), Kacheln schmaler -> mehr Linie sichtbar
    const HW = Math.max(110, Math.min(212, 0.92 * (Wd - 2 * (m + tw0) - 30) / (P0.wr - P0.wl))), HH = HW / P0.ar, x0 = xc - HW * (P0.wl + P0.wr) / 2, y0 = 112;
    const X = (fx) => x0 + fx * HW, Y = (fy) => y0 + fy * HH, f = (v) => v.toFixed(1);
    const gy = Math.round(Y(P0.wy)), by = Math.round(Math.max(y0 + HH - 22, gy + TH + 10)), ih = 84, iy = Math.max(y0 + HH + 4, by + TH / 2 - ih);
    const VHh = Math.round(Math.max(by + TH / 2, iy + ih) + 6);
    // Enyaq links unten (Auto steht links), Wasser rechts unten (Garage)
    const T = { solar: [xc, 46, sw], grid: [xl, gy, tw], bat: [xr, gy, tw], car: [xl, by, tw], water: [xr, by, tw], home: [xc, iy + ih / 2, wide ? Math.min(sw, Wd - 2 * (m + tw) - 20) : Math.min(150, Wd - 2 * (m + tw) - 14), ih] };
    const P = [
      `M${f(xc)},93 L${f(xc)},${f(Y(0.12))}`,
      `M${f(X(P0.wl) - 1)},${gy} L${f(xl + h)},${gy}`,
      `M${f(sR)},46 C${f(sR + (xr - sR) * 0.74)},46 ${f(xr)},${f(gy - 80)} ${f(xr)},${f(gy - TH / 2)}`,
      `M${f(xl + h)},${gy} L${f(X(P0.wl) - 1)},${gy}`,
      `M${f(xl + h)},${gy} L${f(xr - h)},${gy}`,
      `M${f(xr - h)},${gy} L${f(X(P0.wr) + 1)},${gy}`,
      `M${f(xr - h)},${f(by - TH / 2 + 22)} C${f(xr - h - 16)},${f(by - TH / 2 + 22)} ${f(X(0.915) + 16)},${f(Y(0.77))} ${f(X(0.915))},${f(Y(0.77))}`,
      `M${f(xl + h)},${by} C${f(xl + h + 14)},${by} ${f(X(P0.carEdge[0]) - 10)},${f(Y(P0.carEdge[1]))} ${f(X(P0.carEdge[0]))},${f(Y(P0.carEdge[1]))}`];
    // Option: Ladestrom kommt aus dem Haus -> Linie von der Hausverbrauch-Kachel zum Auto, Enyaq-Kachel nur gestrichelt am Auto
    let link = '';
    const extra = [];
    if (carHouse === 'kabel') { const ax = X(P0.wl) - 1, ay = Y(0.77), ty = by - 24, oy = by + 6, ex = X(P0.carEdge[0]), ey = Y(P0.carEdge[1]);
      let kx = xl + h; const my = (ty + oy) / 2;
      // rein (oben), in der Kachel als Bogen umgelenkt (verdeckt), unten raus und als S-Schwingung ins Auto
      const tip = by - 6;
      // Haarnadel: aus dem Haus schraeg nach links unten, Spitze an der Kachelkante, eng zurueck nach rechts oben ins Auto
      P[7] = `M${f(ax)},${f(ay)} C${f(ax - 24)},${f(ay + 2)} ${f(kx + 2)},${f(tip - 34)} ${f(kx + 1)},${f(tip)} C${f(kx + 1)},${f(tip + 18)} ${f(ex - 8)},${f(ey + 40)} ${f(ex)},${f(ey)}`; }
    else if (carHouse) { const T = by - TH / 2, kx = xl + h, ax = X(P0.wl) + 1, ay = Y(0.77), ex = X(0.04), ey = Y(0.855);
      // runde Schlaufe als Ellipsenbogen: oben aus dem Haus nach links, beruehrt links die Kachel, unten herum und von unten links in die Autoseite
      const ph = 8 * Math.PI / 180, ry = Math.max((ey - ay) / (1 + Math.sin(ph)), Math.min(T + 18 - ay, (Y(0.9) - ay) / (1 + Math.sin(ph)))), cyy = ay + ry, cr = 16, dy = Math.max(0, T + cr - cyy), ins = dy > 0 ? cr - Math.sqrt(Math.max(0, cr * cr - dy * dy)) : 0;
      // v8.2: linken Rand so legen, dass die Ellipse die abgerundete Kachel ueberall nur aussen beruehrt (Bisektion ueber die Eindringtiefe)
      const B = by + TH / 2, edge = (y) => (y < T || y > B) ? -1e9 : y < T + cr ? kx - cr + Math.sqrt(Math.max(0, cr * cr - (T + cr - y) ** 2)) : y > B - cr ? kx - cr + Math.sqrt(Math.max(0, cr * cr - (y - B + cr) ** 2)) : kx;
      const pen = (l) => { const r = (ex - l) / (1 + Math.cos(ph)), c = l + r; let mx = -1e9; for (let i = 0; i <= 160; i++) { const a = ph + (1.5 * Math.PI - ph) * i / 160, x = c + r * Math.cos(a), y = cyy + ry * Math.sin(a); if (x > xl - h) mx = Math.max(mx, edge(y) + 0.8 - x); } return mx; };
      let lo = kx - cr - 20, hi = kx + 6; for (let i = 0; i < 30; i++) { const mid = (lo + hi) / 2; if (pen(mid) > 0) lo = mid; else hi = mid; }
      const lx = Math.max(hi, kx - ins + 1), rx = (ex - lx) / (1 + Math.cos(ph)), cx0 = lx + rx, top = ay, ey2 = ay + ry * (1 + Math.sin(ph));
      P[7] = `M${f(ax)},${f(top)} C${f((ax + cx0) / 2)},${f(top)} ${f((ax + cx0) / 2)},${f(top)} ${f(cx0)},${f(top)} A${f(rx)},${f(ry)} 0 1 0 ${f(ex)},${f(ey2)}`; }
    // Solar (0) und Netz->Akku (4) laufen hinter dem Haus
    return { Wd, VH: VHh, T, house: { x: x0, y: y0, w: HW, h: HH }, back: [0, 4], link, flows: FKEYS.map(([k, col], i) => [P[i], k, col]).concat(extra) };
  }
  // Dauer je Leistung (0,75 – 6 s wie bisher, log), in Stufen damit die Animation nicht bei jeder kleinen Aenderung neu startet
  // v10.34: Doppelkomet – ab dieser Leistung je Fluss laufen zwei Kometen (Erfahrungswerte Statistik 6 Monate: Solar ~2,5 kW Spitze, Akku 1,9/0,8 kW, Einspeisung ~1,3 kW, Wasser l/min*120, Wallbox 11 kW)
  const FDBL = { sToHome: 1000, sToBat: 700, sToGrid: 500, gToHome: 2500, gToBat: 700, bToHome: 400, water: 8 * 120, wall: 5500 };
  const WP = 140; // v10.38: Periode der Lichtwelle – Welle laeuft fast ohne Pause nach
  const WALL_T = 2.6; // v10.37: Enyaq laedt fast immer mit ~11 kW -> feste, ruhige Laufzeit statt Hoechsttempo (Linie und Kachel)
  const durOf = (w) => { const k = Math.min(1, Math.log10(1 + w) / Math.log10(20001)); return Math.round((3.2 - 2.4 * k) * 5) / 5; };

  const CSS = `
    :host { display:block; }
    ha-card { padding:4px 16px 10px; overflow:hidden; }
    .hd { display:flex; align-items:center; gap:8px; padding:12px 0 2px; }
    .ttl { flex:1; font-size:var(--ha-card-header-font-size, 24px); font-weight:400; letter-spacing:-.012em; line-height:48px; color:var(--ha-card-header-color, var(--primary-text-color)); }
    .pl { display:inline-flex; align-items:center; gap:6px; height:30px; padding:0 12px 0 10px; border-radius:15px; background:rgba(118,118,128,.24); font-size:13px; white-space:nowrap; cursor:pointer; color:var(--primary-text-color); }
    .pl svg { width:16px; height:16px; }
    .sim { display:flex; flex-wrap:wrap; gap:6px; margin:2px 0 6px; }
    .sim span { font-size:12px; padding:4px 10px; border-radius:14px; background:rgba(118,118,128,.24); cursor:pointer; user-select:none; }
    .sim span.on { background:${C.orange}; color:#fff; }
    .fw { position:relative; width:100%; }
    .tflow { position:relative; height:${VH}px; margin:2px 0 4px; transform-origin:0 0; }
    .tln { position:absolute; inset:0; width:100%; height:100%; overflow:visible; }
    .hbild { position:absolute; object-fit:contain; pointer-events:none; filter:drop-shadow(0 10px 18px rgba(0,0,0,.45)); opacity:0; transition:opacity .25s; } /* v10.10: Schatten wieder wie vorher; Bild in Anzeigegroesse (520 px) statt 1131 px -> Safari skaliert nicht mehr grob (helle Kanten an Dach, Solar, Garage) */
    .hbild.ok { opacity:1; }
    /* Haus-Modus: Haus-Werte als kompakter Chip unter dem Haus */
    .hm .tk.hs { flex-direction:column; align-items:center; justify-content:center; padding:6px 10px; border-radius:12px; background:rgba(118,118,128,.12); box-shadow:inset 0 0 0 1px rgba(255,255,255,.06); }
    .hm .tk.hs .th { align-self:stretch; justify-content:flex-start; overflow:hidden; } .hm .tk.hs .tv { margin:0; font-size:16px; line-height:20px; } .hm .tk.hs .td { width:100%; text-align:center; margin:0; font-size:10px; line-height:12px; }
    .hm .tk.hs .jr { margin:2px 0 1px; }
    /* v10.12: Option haus_kachel 'breit' – Hausverbrauch wie die Solar-Kachel: Wert links, Herkunft rechts (Punkt, Name, Watt, Balken) */
    .hm .tk.hs.hb { align-items:stretch; justify-content:flex-start; padding:9px 10px 8px; }
    .hm .tk.hs.hb { padding:8px 8px 7px; } .hm .tk.hs.hb .th { justify-content:flex-start; } .hm .tk.hs.hb .tv { margin-top:auto; font-size:18px; line-height:22px; } .hm .tk.hs.hb .td { text-align:left; font-size:9.5px; letter-spacing:-.01em; line-height:12px; margin-top:1px; }
    .hm.nar .tk.hs.hb { padding:8px 6px 7px; } .hm.nar .tk.hs.hb .tv { font-size:17px; } .hm.nar .tk.hs.hb .td { font-size:9px; letter-spacing:-.02em; } .hm .tk.hb .hp { right:8px; top:8px; bottom:7px; }
    .tk .hp { width:100px; justify-content:flex-end; gap:3px; } .tk.hb.sm .hp { display:none; }
    /* v10.14: schmale Haus-Kachel – kleiner Pfeil hinter der Linie, Antippen klappt die Aufteilung auf (4 s) */
    .tk .hl { display:flex; align-items:center; justify-content:space-between; } .tk .hl .hx { --mdc-icon-size:12px; width:12px; height:12px; flex:none; margin-right:-2px; color:rgba(235,235,245,.45); display:inline-flex; }
    .hm .tk.hs.hb.sm.op .hp { display:flex; left:8px; right:8px; width:auto; top:30px; bottom:7px; justify-content:flex-end; }
    .tk.hb.sm.op .tv, .tk.hb.sm.op .td, .tk.hb.sm.op .spk { visibility:hidden; }
    /* v10.15: aufgeklappt zusaetzlich Anteil in Prozent (grau, rechtsbuendig) */
    .tk .hp .pc { display:none; } .tk.hb.sm.op .hp .pc { display:inline-block; min-width:28px; text-align:right; margin-left:6px; font-weight:400; color:rgba(235,235,245,.6); font-variant-numeric:tabular-nums; } .hm .tk.hs.hb.sm .jr { margin:3px 0 2px; }
    .hm .tk:not(.hs) { padding:8px 8px 7px; } .hm .tk:not(.hs) .td { font-size:9.5px; letter-spacing:-.01em; } .hm .tk:not(.hs) .soc2 { left:8px; right:8px; } .hm .tk .gs { top:23px; left:32px; font-size:9.5px; letter-spacing:-.01em; } .hm.nar .tk .gs { left:30px; font-size:9px; } .hm.nar .tk:not(.hs) { padding:8px 6px 7px; } .hm.nar .tk:not(.hs) .td { font-size:9px; letter-spacing:-.02em; }
    @keyframes comet { from { stroke-dashoffset:100; } to { stroke-dashoffset:0; } }
    @keyframes welle { from { stroke-dashoffset:140; } to { stroke-dashoffset:0; } }
    @keyframes breath { 0%,100% { stroke-opacity:.4; } 50% { stroke-opacity:.65; } }
    .tk { position:absolute; border-radius:var(--kasten-rundung,18px); padding:9px 10px 8px; overflow:hidden; background:rgba(118,118,128,.12); box-shadow:inset 0 0 0 1px rgba(255,255,255,.06);
      display:flex; flex-direction:column; transition:background .4s, box-shadow .4s; cursor:pointer; box-sizing:border-box; color:#fff; }
    .tk.on { background:linear-gradient(155deg, color-mix(in srgb, var(--c) 22%, rgba(118,118,128,.12)) 0%, rgba(118,118,128,.12) 65%); box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--c) 40%, transparent); }
    .tk.hs { background:linear-gradient(155deg, rgba(255,255,255,.14), rgba(118,118,128,.12) 65%); box-shadow:inset 0 0 0 1px rgba(255,255,255,.18); }
    .tk.gl { animation:tglow 1.6s ease-in-out infinite; }
    @keyframes tglow { 0%,100% { box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--gc) 50%, transparent), 0 0 0 transparent; } 50% { box-shadow:inset 0 0 0 1px var(--gc), 0 0 22px color-mix(in srgb, var(--gc) 55%, transparent); } }
    .tk .spk { position:absolute; left:0; right:0; bottom:0; width:100%; height:62%; pointer-events:none; z-index:0; }
    .tk .th { position:relative; z-index:1; display:flex; align-items:center; gap:6px; font-size:12.5px; font-weight:500; white-space:nowrap; color:#fff; }
    .tk .th ha-icon { --mdc-icon-size:18px; width:18px; height:18px; display:inline-flex; transition:color .4s; }
    .tk.weg { opacity:.55; }
    .tk .tv { position:relative; z-index:1; font-size:18px; font-weight:600; letter-spacing:-.01em; line-height:22px; margin-top:auto; font-variant-numeric:tabular-nums; white-space:nowrap; transition:color .4s; }
    .tk .td { position:relative; z-index:1; font-size:10.5px; line-height:12px; color:rgba(235,235,245,.6); white-space:nowrap; font-variant-numeric:tabular-nums; margin-top:1px; overflow:hidden; text-overflow:ellipsis; }
    .tk.bt .td, .tk.cr .td { margin-bottom:5px; }
    .nar .tk { padding:8px 8px 7px; } .nar .tk .td { font-size:10px; } .nar .tk .tv { font-size:17px; } .nar .tk .gs { left:32px; }
    .nar .tk .soc2 { left:8px; right:8px; }
    .tk .gs { position:absolute; left:34px; top:24px; z-index:1; font-size:10px; line-height:12px; font-weight:500; transition:color .4s; }
    .tk .jr { position:relative; z-index:1; display:flex; align-items:center; gap:6px; margin:3px 0 2px; font-size:10px; line-height:12px; color:rgba(235,235,245,.6); }
    .tk .mx { flex:1; display:flex; height:4px; gap:2px; border-radius:2px; overflow:hidden; background:rgba(118,118,128,.3); }
    .tk .mx i { display:block; height:100%; border-radius:2px; transition:flex-grow .6s; }
    .tk .sp { transition:opacity .4s; position:absolute; right:10px; top:9px; bottom:8px; width:100px; z-index:1; display:flex; flex-direction:column; justify-content:center; gap:5px; }
    .tk .spr { display:flex; justify-content:space-between; gap:4px; font-size:9.5px; line-height:12px; color:rgba(235,235,245,.6); white-space:nowrap; }
    .tk .spr b { font-weight:600; color:${C.solar}; font-variant-numeric:tabular-nums; } .tk .spr b.z { color:rgba(235,235,245,.6); }
    .tk .dot { display:inline-block; width:6px; height:6px; border-radius:50%; margin-right:4px; vertical-align:1px; }
    .tk .spb { display:flex; gap:2px; height:4px; border-radius:2px; background:rgba(118,118,128,.3); overflow:hidden; } .tk .spb i { display:block; height:100%; border-radius:2px; transition:flex-grow .6s; }
    .tk .fill { position:absolute; left:0; right:0; bottom:0; background:var(--fc); opacity:.22; transition:height .8s, background .4s; } /* v9.3: Deckkraft auf der ganzen Gruppe -> keine doppelte Linie, wo Welle und Flaeche ueberlappen */
    .tk .fill .wave { position:absolute; left:0; top:-6px; width:200%; height:7px; fill:var(--fc); animation:wave 3s linear infinite; }
    @keyframes wave { from { transform:translateX(0); } to { transform:translateX(-50%); } }
    .tk .soc2 { position:absolute; left:10px; right:10px; bottom:5px; height:3px; border-radius:2px; background:rgba(118,118,128,.3); z-index:1; }
    .tk .soc2 i { display:block; height:100%; border-radius:2px; transition:width .8s, background .4s; background:linear-gradient(90deg, color-mix(in srgb, var(--sc) 35%, transparent), var(--sc)); }
    .tk .soc2 i { position:relative; overflow:hidden; }
    .tk.cr .soc2 i { background:linear-gradient(90deg, rgba(22,120,140,.55) 0%, rgb(64,200,224) 70%, rgb(170,238,250) 100%); }
    /* v10.35: Lade-Animation Lichtwelle – heller Streif laeuft durch den Balken, Spitze blitzt kurz auf; Tempo nach Ladeleistung (--ct) */
    .tk .soc2 i.chg::after { content:''; position:absolute; top:0; bottom:0; width:40%; left:-40%; background:linear-gradient(90deg, transparent, rgba(230,252,255,.95), transparent); animation:swp var(--ct, 2s) ease-in infinite; }
    @keyframes swp { 0% { left:-40%; } 80%, 100% { left:100%; } }
    .tk .soc2 b.tip { position:absolute; top:50%; width:8px; height:8px; margin:-4px 0 0 -4px; border-radius:50%; background:rgba(170,238,250,.9); filter:blur(2px); opacity:0; pointer-events:none; }
    .tk .soc2 i.chg ~ b.tip { animation:tipf var(--ct, 2s) ease-out infinite; }
    @keyframes tipf { 0%, 70% { opacity:0; transform:scale(.6); } 82% { opacity:.9; transform:scale(1.2); } 100% { opacity:0; transform:scale(1.6); } }
    @keyframes stripes { from { background-position:0 0; } to { background-position:24px 0; } }
    .tk .rays { position:absolute; left:-34px; top:-56px; width:110px; height:110px; border-radius:50%; background:repeating-conic-gradient(rgba(251,191,36,.18) 0deg 6deg, transparent 6deg 20deg);
      -webkit-mask:radial-gradient(circle, transparent 18%, #000 30%, transparent 70%); mask:radial-gradient(circle, transparent 18%, #000 30%, transparent 70%); animation:rot 18s linear infinite; transition:opacity .6s; }
    @keyframes rot { to { transform:rotate(360deg); } }
    .tk .rip { position:absolute; left:0; right:0; bottom:0; height:18px; overflow:hidden; transition:opacity .6s; }
    .tk .rip svg { position:absolute; left:0; bottom:0; width:200%; height:100%; fill:rgba(10,132,255,.25); animation:wave 1.4s linear infinite; }
    .off { opacity:0; }
    /* Verlauf als Mini-Kacheln */
    .vh { display:flex; align-items:center; gap:12px; min-height:44px; padding:8px 0; box-sizing:border-box; border-bottom:0.5px solid var(--divider-color, rgba(128,128,128,.3)); margin:8px 0 10px; }
    .vh .ft { flex:0 0 28px; width:28px; height:28px; border-radius:7px; background:rgba(118,118,128,.28); display:flex; align-items:center; justify-content:center; }
    .vh .vx { display:inline-flex; align-items:center; justify-content:center; width:20px; height:20px; margin-left:8px; border-radius:50%; background:rgba(118,118,128,.32); font-size:11px; line-height:1; vertical-align:2px; cursor:pointer; text-transform:none; }
    .slw { margin:8px 2px 0; }
    .slr { display:flex; align-items:center; gap:10px; }
    .slw input { -webkit-appearance:none; appearance:none; width:100%; height:20px; margin:0; background:transparent; cursor:pointer; touch-action:none; }
    .slw input::-webkit-slider-runnable-track { height:2px; border-radius:1px; background:linear-gradient(90deg, rgba(255,255,255,.32) var(--p, 0%), rgba(118,118,128,.2) var(--p, 0%)); }
    .slw input::-moz-range-track { height:2px; border-radius:1px; background:linear-gradient(90deg, rgba(255,255,255,.32) var(--p, 0%), rgba(118,118,128,.2) var(--p, 0%)); }
    .slw input::-webkit-slider-thumb { -webkit-appearance:none; width:11px; height:11px; margin-top:-4.5px; border-radius:50%; background:rgba(255,255,255,.92); box-shadow:0 0.5px 2px rgba(0,0,0,.35), 0 0 0 0.5px rgba(0,0,0,.08); transition:transform .15s, opacity .3s; }
    .slw input::-moz-range-thumb { width:11px; height:11px; border:0; border-radius:50%; background:rgba(255,255,255,.92); box-shadow:0 0.5px 2px rgba(0,0,0,.35); }
    .slw input:active::-webkit-slider-thumb { transform:scale(1.3); }
    .slw .sll { position:relative; height:14px; margin:2px 0 0; font-size:10px; line-height:14px; color:var(--secondary-text-color); font-variant-numeric:tabular-nums; }
    .slw .sll span { position:absolute; top:0; transform:translateX(-50%); white-space:nowrap; transition:color .2s; }
    .slw .sll span.l { transform:translateX(-5.5px); } .slw .sll span.r { transform:translateX(calc(-100% + 5.5px)); }
    .slw .sll span.on { color:var(--primary-text-color); font-weight:500; }
    .vh .ft ha-icon { --mdc-icon-size:20px; color:#fff; display:flex; }
    .vh .t { flex:1 1 auto; min-width:0; line-height:17px; font-weight:500; font-size:14px; text-transform:uppercase; letter-spacing:.04em; color:var(--primary-text-color); }
    .seg { position:relative; isolation:isolate; touch-action:pan-y; display:flex; background:rgba(118,118,128,.2); border-radius:var(--kasten-rundung,18px); padding:2px; flex:none; margin-left:auto; }
    .seg span { text-align:center; font-size:11px; line-height:16px; padding:4px 11px; border-radius:var(--kasten-rundung,18px); color:var(--secondary-text-color); cursor:pointer; user-select:none; -webkit-user-select:none; }
    .seg span.on { background:var(--auswahl-pille,rgba(255,255,255,.2)); color:#fff; }
    .g4 { display:grid; grid-template-columns:1fr 1fr; gap:8px; }
    .mt { border-radius:12px; padding:9px 11px 10px; background:linear-gradient(155deg, color-mix(in srgb, var(--c) 16%, rgba(118,118,128,.12)), rgba(118,118,128,.12) 65%); box-shadow:inset 0 0 0 1px rgba(255,255,255,.06); min-width:0; }
    .mt .n { display:flex; align-items:center; gap:6px; font-size:12.5px; font-weight:500; color:#fff; }
    .mt .n ha-icon { --mdc-icon-size:18px; width:18px; height:18px; display:inline-flex; color:var(--c); }
    .mt .v { font-size:18px; font-weight:600; color:var(--c); margin:2px 0 6px; font-variant-numeric:tabular-nums; white-space:nowrap; }
    .mt .v span { font-size:11px; color:var(--secondary-text-color); font-weight:500; margin-left:3px; }
    .mc { position:relative; height:40px; }
    .bars { position:absolute; inset:0; display:flex; align-items:flex-end; }
    .bc { flex:1; height:100%; position:relative; cursor:pointer; }
    .bc .st { position:absolute; left:0; right:0; bottom:0; border-radius:3px; transition:height .5s, opacity .2s; background:linear-gradient(to top, color-mix(in srgb, var(--c) 35%, transparent), var(--c)); background-size:100% 40px; background-position:bottom; }
    .bc.e .st { background:rgba(118,118,128,.22) !important; }
    .mt .v.v2 { display:flex; flex-wrap:wrap; align-items:baseline; column-gap:7px; row-gap:0; font-size:15px; line-height:1.2; min-width:0; } /* v10.2: bricht um statt rechts hinauszulaufen (iPad) */ .mt .v.v2 b { font-weight:600; white-space:nowrap; } .mt .v.v2 b i { font-style:normal; font-size:11px; font-weight:500; margin-right:2px; opacity:.85; } .mt .v.v2 span { margin-left:2px; font-size:10px; }
    .mc .ml { position:absolute; left:0; right:0; top:50%; height:1px; background:rgba(255,255,255,.12); }
    .bc.m .up, .bc.m .dn { position:absolute; left:0; right:0; transition:height .5s, opacity .2s; }
    .bc.m .up { bottom:50%; border-radius:3px 3px 0 0; background:linear-gradient(to bottom, var(--c), color-mix(in srgb, var(--c) 35%, transparent)); }
    .bc.m .dn { top:50%; border-radius:0 0 3px 3px; background:linear-gradient(to top, var(--c), color-mix(in srgb, var(--c) 35%, transparent)); }
    .bars.sel .bc.m .up, .bars.sel .bc.m .dn { opacity:.3; } .bars.sel .bc.m.on .up, .bars.sel .bc.m.on .dn { opacity:1; }
    .bars.sel .bc .st { opacity:.3; } .bars.sel .bc.on .st { opacity:1; }
    .bc.m.cur::after { bottom:auto; top:calc(50% + var(--db, 0px) + 3px); } /* v10.49: gespiegelte Kacheln (Netz, Batterie) – Punkt direkt unter dem Balken statt am unteren Rand */
    .bc.cur::after { content:''; position:absolute; left:50%; bottom:-6px; margin-left:-2px; width:4px; height:4px; border-radius:50%; background:#fff; opacity:.9; }
    .mxa { position:relative; height:12px; margin-top:9px; font-size:9.5px; line-height:12px; color:var(--secondary-text-color); font-variant-numeric:tabular-nums; }
    .mxa span { position:absolute; top:0; transform:translateX(-50%); white-space:nowrap; }
    .mxa span.l { transform:none; } .mxa span.r { transform:translateX(-100%); }
    /* v10.17: Option haus_mix – Prozent in Klammern an den Tageswerten, Hausverbrauch-Kachel (Herkunft) unter den vier Kacheln */
    .mt .v.vq { display:flex; flex-wrap:wrap; align-items:baseline; column-gap:5px; white-space:normal; } .mt .v .pq, .mt .v.v2 .pq { font-size:11px; font-weight:500; color:var(--secondary-text-color); margin-left:0; white-space:nowrap; }
    .mt.hv { grid-column:1/-1; } .mt.hv .n ha-icon { color:#fff; }
    .hvt { display:flex; align-items:baseline; justify-content:space-between; gap:8px; } .hve { font-size:11px; color:var(--secondary-text-color); white-space:nowrap; } .hve i { display:inline-block; width:6px; height:6px; border-radius:50%; margin-right:4px; vertical-align:1px; } .hve b { font-weight:600; margin-left:2px; }
    .hvl { display:flex; gap:2px; height:4px; border-radius:2px; overflow:hidden; background:rgba(118,118,128,.3); margin:0 0 6px; } .hvl i { display:block; height:100%; border-radius:2px; }
    .hvs { display:flex; flex-direction:column; gap:3px; margin:0 0 8px; } .hvs .lg { display:grid; grid-template-columns:10px 1fr auto 38px; align-items:center; font-size:11px; line-height:14px; color:var(--secondary-text-color); font-variant-numeric:tabular-nums; } .hvs .lg i { width:6px; height:6px; border-radius:50%; } .hvs .lg b { font-weight:600; text-align:right; } .hvs .lg em { font-style:normal; text-align:right; }
    .bc .stk { position:absolute; left:0; right:0; bottom:0; display:flex; flex-direction:column-reverse; border-radius:3px; overflow:hidden; background:rgba(118,118,128,.22); transition:opacity .2s; } .bc .stk i { display:block; flex:none; } .mt.hv .bc .stk:not(:empty) { background:none; -webkit-mask-image:linear-gradient(to top, rgba(0,0,0,.35), #000 40px); mask-image:linear-gradient(to top, rgba(0,0,0,.35), #000 40px); } /* v10.20: Verlauf schwach unten -> kraeftig oben wie die anderen Kacheln */ .bars.sel .bc .stk { opacity:.3; } .bars.sel .bc.on .stk { opacity:1; }
    .tk .td .lpq { float:right; margin-left:3px; } /* v10.47: Zusatzwert rechtsbuendig wie beim Enyaq */ .nar .tk .td .hz { display:none; } /* schmal: 'heute' weg, damit der Anteil passt */ /* v10.19: Tagesanteil am Hausverbrauch klein und dezent */
    /* v10.24: Aufteilungs-Linien sanft – jeder Abschnitt laeuft von zart (links) nach satt (rechts), Variante A */
    .tk .mx i, .tk .spb i, .hvl i { -webkit-mask-image:linear-gradient(90deg, rgba(0,0,0,.45), rgba(0,0,0,.85)); mask-image:linear-gradient(90deg, rgba(0,0,0,.45), rgba(0,0,0,.85)); }
    .tk .cs { position:absolute; right:10px; top:12px; z-index:1; font-size:10.5px; line-height:12px; color:rgba(235,235,245,.6); white-space:nowrap; font-variant-numeric:tabular-nums; } .tk .cs .bi { --mdc-icon-size:9px; width:9px; height:9px; display:inline-flex; vertical-align:-1px; margin-right:2px; }
    .tk .td .bi { --mdc-icon-size:8px; width:8px; height:8px; display:inline-flex; vertical-align:0; margin-right:0; color:rgba(235,235,245,.6); }
    .ld { font-size:12px; color:var(--secondary-text-color); padding:20px 0; text-align:center; }
  `;

  class EnergieKarteCard extends HTMLElement {
    setConfig(c) {
      this._c = Object.assign({}, DEF, c || {});
      { const L = [this._c.haus_bild, this._c.haus_bild_tag, this._c.haus_bild_nacht].filter(Boolean); L.forEach(preload);
        if (L.length) try { const old = JSON.parse(localStorage.getItem('ek_haus') || '[]') || []; const nw = [...new Set([...L, ...old])].slice(0, 6); localStorage.setItem('ek_haus', JSON.stringify(nw)); } catch (e) {} }
      if (!Array.isArray(this._c.stat_solar)) this._c.stat_solar = this._c.stat_solar ? [this._c.stat_solar] : [];
      this._rng = this._rng || 'tag'; this._sel = null;
      this._stat = {}; this._statAt = {}; this._sim = this._sim || '';
      if (this._root) this._build();
    }
    getCardSize() { return 9; }
    getGridOptions() { return { columns: 12, rows: 'auto' }; }
    static getStubConfig() { return {}; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    connectedCallback() {
      if (!this._root && this._c) this._build();
      clearInterval(this._iv); this._iv = setInterval(() => { this._statAt = {}; this._loadStats(); }, 600000);
      if (!this._eh) this._eh = () => this._render(); window.addEventListener('elmo-haus', this._eh);
      if (this._hass) this._loadStats();
      ruheAn(this);
    }
    disconnectedCallback() { if (this._ruhe) this._ruhe.aus(); if (this._eh) window.removeEventListener('elmo-haus', this._eh); clearInterval(this._iv); if (this._ro) this._ro.disconnect(); }
    set hass(h) { if (this._c && this._c.verlauf && Date.now() - (this._spkAt || 0) > 300000) { this._spkAt = Date.now(); this._spark(h); }
      const first = !this._hass; this._hass = h; if (!this._root) this._build(); if (first) this._loadStats(); this._render(); if (Date.now() - (this._chAt || 0) > 60000) { this._chAt = Date.now(); const hk = new Date().getHours(); if (this._hk != null && hk !== this._hk) { this._statAt = {}; this._loadStats(); } this._hk = hk; this._chart(); } }

    _build() {
      const r = this.shadowRoot || this.attachShadow({ mode: 'open' });
      this._root = r; this._last = {}; this._fl = []; this._Wd = null; this._k = null;
      const c = this._c;
      const tile = (k, nm, cls, inner) => {
        return `<div class="tk ${cls}" id="t-${k}" data-k="${k}" style="height:${TH}px">${c.verlauf ? `<svg class="spk" id="s-${k}" viewBox="0 0 288 100" preserveAspectRatio="none"></svg>` : ''}${inner}<div class="th"><ha-icon id="i-${k}"></ha-icon><span id="n-${k}">${nm}</span></div><div class="tv" id="v-${k}"></div><div class="td" id="d-${k}"></div></div>`;
      };
      // untere Linien-Ebene (Netz -> Akku laeuft hinter dem Haus), Hausbild, obere Linien-Ebene, Kacheln
      const hm = !!(c.haus_bild || c.haus_bild_tag || c.haus_bild_nacht), back = hm ? [0, 4] : [4];
      const flowSvg = `<svg class="tln" id="tln0"><path id="clink" fill="none" stroke="rgba(64,200,224,.6)" stroke-width="1.2" stroke-dasharray="2 3"/>${back.map((i) => `<g id="f${i}"></g>`).join('')}</svg>${hm ? `<img class="hbild" id="hbild" alt="" decoding="async" src="${lastHaus() || c.haus_bild_tag || c.haus_bild || c.haus_bild_nacht}">` : ''}<svg class="tln" id="tln"><defs><filter id="gl" filterUnits="userSpaceOnUse" x="0" y="0" width="600" height="600"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>${FKEYS.map((_, i) => back.includes(i) ? '' : `<g id="f${i}"></g>`).join('')}<g id="f${FKEYS.length}"></g><g id="flbl" style="pointer-events:none"></g></svg>`;
      const tiles = tile('solar', 'Solar', 'sol', `<span class="rays off" id="rays"></span><span class="sp" id="sp"><span class="spr"><span><i class="dot" style="background:${C.solar}"></i>Dachgaube</span><b id="sd"></b></span><span class="spr"><span><i class="dot" style="background:${C.solar2}"></i>Gartenhaus</span><b id="sg"></b></span><span class="spb"><i id="sdb" style="background:${C.solar};flex-grow:0"></i><i id="sgb" style="background:${C.solar2};flex-grow:0"></i></span></span>`)
        + tile('grid', 'Netz', '', '<span class="gs" id="gs"></span>')
        + tile('home', 'Haus', 'hs' + (c.haus_kachel === 'breit' ? ' hb' : ''), c.haus_kachel === 'breit' ? '<span class="sp hp" id="hp"></span>' : '')
        + tile('bat', 'Batterie', 'bt', `<span class="fill" id="bfill"><svg class="wave" viewBox="0 0 120 10" preserveAspectRatio="none"><path d="M0,5 Q15,0 30,5 T60,5 T90,5 T120,5 V10 H0Z"/></svg></span><span class="soc2"><i id="bsoc"></i></span>`)
        + tile('water', 'Wasser', '', `<span class="rip off" id="rip"><svg viewBox="0 0 120 12" preserveAspectRatio="none"><path d="M0,6 Q10,0 20,6 T40,6 T60,6 T80,6 T100,6 T120,6 V12 H0Z"/></svg></span>`)
        + tile('car', 'Enyaq', 'cr', `<span class="gs" id="cgs"></span><span class="soc2" id="csoc2"><i id="csoc"></i><b class="tip" id="ctip"></b></span>`);
      r.innerHTML = `<style>${CSS}</style><ha-card>
        <div class="hd"><div class="ttl">${c.title || ''}</div>${c.link ? `<span class="pl" id="lnk">${ic('chart', 'currentColor')}${c.link_label || ''}</span>` : ''}</div>
        ${c.simulation ? `<div class="sim" id="sim"></div>` : ''}
        <div class="fw" id="fw"><div class="tflow" id="tf">${flowSvg}${tiles}</div></div>
        ${c.charts ? `<div class="vh"><span class="ft"><ha-icon icon="mdi:chart-bar"></ha-icon></span><span class="t" id="vt">Heute</span><span class="seg" id="vseg"></span></div><div class="g4" id="g4"><div class="ld" style="grid-column:1/-1">Lade Verlauf …</div></div><div class="slw idle" id="slw"><div class="slr"><input type="range" id="sl" min="0" max="23" step="1" value="0" aria-label="Zeit wählen"></div><div class="sll" id="sll"></div></div>` : ''}
      </ha-card>`;
      { const hb = r.getElementById('hbild'); if (hb) { let done = false; const show = () => { if (done) return; done = true; requestAnimationFrame(() => hb.classList.add('ok')); };
        if (hb.complete && hb.naturalWidth && !hb.decode) show(); else { (hb.decode ? hb.decode() : new Promise((res) => { hb.onload = res; })).then(show, show); setTimeout(show, 3000); } } }
      const card = r.querySelector('ha-card');
      card.addEventListener('click', (ev) => {
        const sm = ev.target.closest('[data-sim]'); if (sm) { this._sim = sm.dataset.sim; this._render(); return; }
        if (ev.target.closest('[data-vt]')) { this._vt = !this._vt; this._sel = null; this._mixDay = null; this._render(); this._chart(); return; } // v10.22: Verlauf-Test
        if (ev.target.closest('#lnk')) { history.pushState(null, '', c.link); window.dispatchEvent(new CustomEvent('location-changed', { detail: { replace: false } })); return; }
        const sg = ev.target.closest('[data-rng]'); if (sg) { this._rng = sg.dataset.rng; this._sel = null; this._loadStats(); this._chart(); return; }
        if (ev.target.closest('[data-clr]')) { this._sel = null; this._chart(); return; }
        const bc = ev.target.closest('.bc'); if (bc) { const i = +bc.dataset.i; if (this._cur != null && i > this._cur) return; this._sel = this._sel === i ? null : i; this._chart(); return; }
        const t0 = ev.target.closest('.tk');
        if (t0 && t0.dataset.k === 'home' && c.haus_kachel === 'breit' && this._hbSm) { clearTimeout(this._hT);
          this._hOpen = !this._hOpen; this._render(); return; } // v10.30: jeder Tipp wechselt die Ansicht (kein Zuklappen nach 4 s, keine Details beim zweiten Tipp)
        const t = t0; if (t) { const id = { solar: c.solar_power, grid: c.grid_power, home: c.home_day, bat: c.battery_power, water: c.water_flow, car: c.car_power }[t.dataset.k]; if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); }
      });
      // feste 400er-Flaeche auf Kartenbreite skalieren (Schrift waechst mit)
      if (this._ro) this._ro.disconnect();
      this._ro = new ResizeObserver(() => this._fit()); this._ro.observe(r.getElementById('fw'));
      this._fit();
      const sl = r.getElementById('sl');
      if (sl) {
        sl.addEventListener('input', () => { const v = +sl.value; this._sel = this._cur != null && v > this._cur ? null : v; this._chart(); });
        sl.addEventListener('pointerdown', () => { this._drag = true; }); sl.addEventListener('pointerup', () => { this._drag = false; });
      }
      if (this._hass) this._render();
      if (c.charts) this._chart();
    }
    _fit() {
      const fw = this._root && this._root.getElementById('fw'), tf = this._root && this._root.getElementById('tf'); if (!fw || !tf) return;
      const cw = fw.clientWidth || 400, Wd = Math.round(Math.max(330, Math.min(500, cw))), k = Math.min(1.2, cw / Wd);
      if (this._Wd !== Wd) {
        this._Wd = Wd; this._homeShort = false; this._g = geo(Wd, !!(this._c.haus_bild || this._c.haus_bild_tag || this._c.haus_bild_nacht), this._evm(), this._c.haus_kachel === 'breit'); this._fl = []; this._k = null;
        { const cl = this._root.getElementById('clink'); if (cl) { if (this._g.link) cl.setAttribute('d', this._g.link); else cl.removeAttribute('d');
          if (this._evm() === 'kabel') { cl.setAttribute('stroke', 'rgba(64,200,224,.28)'); cl.setAttribute('stroke-width', '4'); cl.setAttribute('stroke-linecap', 'round'); cl.removeAttribute('stroke-dasharray'); } } }
        const G = this._g; tf.style.width = Wd + 'px'; tf.style.height = G.VH + 'px'; tf.classList.toggle('nar', Wd < 380); tf.classList.toggle('hm', !!G.house);
        ['tln', 'tln0'].forEach((id) => this._root.getElementById(id).setAttribute('viewBox', `0 0 ${Wd} ${G.VH}`));
        const hb = this._root.getElementById('hbild'); if (hb && G.house) Object.assign(hb.style, { left: G.house.x + 'px', top: G.house.y + 'px', width: G.house.w + 'px', height: G.house.h + 'px' });
        Object.entries(G.T).forEach(([key, [x, y, w, hh]]) => { const e = this._root.getElementById('t-' + key); if (e) { const th = hh || TH; e.style.left = (x - w / 2) + 'px'; e.style.top = (y - th / 2) + 'px'; e.style.width = w + 'px'; e.style.height = th + 'px'; } });
        if (this._hass) this._render();
      }
      if (this._c.charts) requestAnimationFrame(() => this._chart());
      if (this._k === k) return; this._k = k;
      tf.style.transform = `scale(${k})`; tf.style.marginLeft = Math.max(0, (cw - Wd * k) / 2) + 'px'; fw.style.height = (this._g.VH * k + 6) + 'px';
    }
    _set(id, prop, val) { const key = id + '|' + prop; if (this._last[key] === val) return; this._last[key] = val; const e = this._root.getElementById(id); if (!e) return; if (prop === 'html') { const rz = ROLLT.test(id) && window.__rolle ? window.__rolle(e) : null; e.innerHTML = val; if (rz) rz(); } else if (prop === 'cls') e.className = val; else if (prop === 'icon') e.setAttribute('icon', val); else if (prop === 'src') e.setAttribute('src', val); else if (prop.startsWith('--')) e.style.setProperty(prop, val); else e.style[prop] = val; }
    // Enyaq vom Haus: aus / linien / kabel (true = linien)
    _evm() { const v = this._c.enyaq_vom_haus; return v === 'kabel' ? 'kabel' : v === true || v === 'linien' ? 'linien' : false; }
    _st(id) { const s = id && this._hass && this._hass.states[id]; return s ? s.state : undefined; }

    /* ---------- v8.4: Tagesverlauf als transparente Flaeche im Kachel-Hintergrund (Option verlauf) ---------- */
    async _spark(H) {
      const c = this._c, d0 = new Date(); d0.setHours(0, 0, 0, 0);
      const ids = { solar: c.solar_power, grid: c.grid_power, bat: c.battery_power, soc: c.battery_soc, water: c.water_day, car: c.car_power };
      let res; try { res = await H.callWS({ type: 'history/history_during_period', start_time: d0.toISOString(), entity_ids: Object.values(ids).filter(Boolean), minimal_response: true, no_attributes: true, significant_changes_only: false }); } catch (e) { return; }
      const N = 288, BW = 300000, now = Date.now(), cur = Math.min(N - 1, Math.floor((now - d0) / BW));
      // v10.11: erst ab 1 Std. Tagesverlauf zeigen (kurz nach Mitternacht war es nur ein heller Strich am linken Kachelrand)
      if (cur < 12) { ['solar', 'grid', 'bat', 'water', 'car', 'home'].forEach((k) => this._set('s-' + k, 'html', '')); return; }
      // je 5-Minuten-Fach: Mittelwert (Wasser: Hoechstwert), dazwischen letzter bekannter Wert
      const ser = (id, mode) => { const out = Array(N).fill(null); if (!id || !res[id]) return out; const sum = Array(N).fill(0), cnt = Array(N).fill(0), mx = Array(N).fill(null); let last = null;
        const pts = res[id].map((x) => [(x.lu || x.lc) * 1000, parseFloat(x.s)]).filter((x) => !isNaN(x[1]));
        pts.forEach(([t, v]) => { const i = Math.max(0, Math.min(N - 1, Math.floor((t - d0) / BW))); sum[i] += v; cnt[i]++; mx[i] = mx[i] == null ? v : Math.max(mx[i], v); });
        for (let i = 0; i <= cur; i++) { if (cnt[i]) { out[i] = mode === 'max' ? mx[i] : sum[i] / cnt[i]; last = pts.filter((p) => p[0] < +d0 + (i + 1) * BW).pop()[1]; } else out[i] = last; }
        return out; };
      const so = ser(ids.solar), gr = ser(ids.grid), ba = ser(ids.bat).map((v) => (v == null ? null : v * (c.battery_invert ? -1 : 1))), soc = ser(ids.soc), wa = ser(ids.water), ca = ser(ids.car);
      const home = so.map((v, i) => (gr[i] == null && v == null ? null : Math.max(0, (gr[i] || 0) + (v || 0) - (ba[i] || 0))));
      // v8.5: dezenter (Flaeche 4 %, Linie 14 %); base/h = Nulllinie und Hoehe (Netz: Bezug nach oben, Einspeisung nach unten)
      const area = (vals, col, top, base = 100, h = 92, dn = false) => { const pos = vals.map((v) => (v == null ? null : Math.max(0, v))); const m = top || Math.max(0, ...pos.filter((v) => v != null)); if (!(m > 0)) return '';
        let d = '', first = -1, lastI = -1; pos.forEach((v, i) => { if (v == null) return; const x = (i + 0.5).toFixed(1), y = (base + (dn ? 1 : -1) * Math.min(1, v / m) * h).toFixed(1); d += (first < 0 ? 'M' : 'L') + x + ',' + y; if (first < 0) first = i; lastI = i; });
        if (first < 0) return ''; return `<path d="${d}L${(lastI + 0.5).toFixed(1)},${base}L${(first + 0.5).toFixed(1)},${base}Z" fill="${col}" fill-opacity=".04"/><path d="${d}" fill="none" stroke="${col}" stroke-opacity=".14" stroke-width="1.2" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>`; };
      const mx = (a) => Math.max(0, ...a.filter((v) => v != null).map(Math.abs));
      // v8.9: keine Jetzt-Linie; Linie endet beim aktuellen Wert, Flaeche darunter gefuellt
      // nichts zeigen, wenn heute nichts passiert ist (keine flachen Linien)
      const out = {
        solar: mx(so) >= 5 ? area(so, C.solar) : '',
        grid: mx(gr) >= 5 ? (() => { const imp = Math.max(0, ...gr.filter((v) => v != null)), exp = Math.max(0, ...gr.filter((v) => v != null).map((v) => -v)), m = Math.max(imp, exp);
          // Nulllinie so, dass Bezug (oben) und Einspeisung (unten) im gleichen Massstab Platz haben; ohne Einspeisung ganz unten
          const b = exp >= 5 ? 8 + 92 * imp / (imp + exp) : 100; return area(gr, C.red, imp, b, exp >= 5 ? 92 * imp / (imp + exp) : 92) + (exp >= 5 ? area(gr.map((v) => (v == null ? null : -v)), C.green, exp, b, 92 * exp / (imp + exp), true) : ''); })() : '',
        bat: (() => { const v = soc.filter((x) => x != null); return v.length && Math.max(...v) - Math.min(...v) >= 2 ? area(soc, C.green, 100) : ''; })(), // v9.1: nur wenn sich der Ladestand heute geaendert hat (keine flache Linie)
        water: mx(wa) >= 1 ? area(wa, C.blue) : '', // Tagesverbrauch (steigende Linie) statt Durchfluss-Spitzen
        car: mx(ca) >= 50 ? area(ca, C.cyan) : '',
        home: mx(home) >= 5 ? area(home, '#ffffff') : '' };
      Object.entries(out).forEach(([k, h]) => this._set('s-' + k, 'html', h || ''));
    }
    _values() {
      const c = this._c;
      if (this._sim && SIM[this._sim]) return Object.assign({ sd: SIM[this._sim].solar - SIM[this._sim].sg }, SIM[this._sim]);
      const solar = Math.max(0, num(this._st(c.solar_power)));
      const sg = Math.max(0, num(this._st(c.solar_gartenhaus))), sd = Math.max(0, num(this._st(c.solar_dachgaube)));
      const bat = num(this._st(c.battery_power)) * (c.battery_invert ? -1 : 1);
      return { solar, sg, sd, grid: num(this._st(c.grid_power)), bat, soc: Math.round(num(this._st(c.battery_soc))), water: Math.max(0, num(this._st(c.water_flow))),
        wall: Math.max(0, num(this._st(c.car_power))), wallNetz: num(this._st(c.car_grid_power)), car: Math.round(num(this._st(c.car_soc))),
        gday: num(this._st(c.grid_day)), hday: num(this._st(c.home_day)), sday: num(this._st(c.solar_day)), wday: Math.round(num(this._st(c.water_day))), wallday: num(this._st(c.car_day)),
        km: Math.round(num(this._st(c.car_range || 'sensor.enyaq_elektrische_reichweite'))), weg: this._weg() };
    }
    // v10.4: Enyaq unterwegs? (Option enyaq_tracker = device_tracker/person; nur 'not_home'/Zone gilt als weg, unbekannt/nicht verfuegbar = da; laedt an der Wallbox = immer da)
    // v10.50: Hof-Kamera (input_select.enyaq_hof_kamera, Option enyaq_kamera) ist schneller als die Skoda-Cloud:
    // ihr Ergebnis gilt, solange es neuer ist als die letzte Skoda-Position; meldet Skoda danach 'unbekannt' (faehrt), bleibt 'weg' stehen.
    _weg() { const t = this._c.enyaq_tracker; if (!t) return false;
      if (Math.max(0, num(this._st(this._c.car_power))) > 0) return false;
      const H = this._hass, ts = H && H.states[t], ks = H && H.states[this._c.enyaq_kamera || 'input_select.enyaq_hof_kamera'];
      const v = ts ? ts.state : undefined, k = ks && ['da', 'weg'].includes(ks.state) ? ks.state : null;
      if (k && ts && new Date(ks.last_changed) > new Date(ts.last_changed)) return k === 'weg';
      if (k === 'weg' && v === 'unknown') return true;
      if (!v || ['home', 'unavailable', 'unknown'].includes(v)) return false;
      return true; }

    _render() {
      if (!this._root || !this._hass) return;
      const c = this._c, s = this._values(), f = split(s), G = glowOf(s);
      if (c.simulation) this._set('sim', 'html', [['', 'Live'], ...Object.entries(SIM).map(([k, v]) => [k, v.n])].map(([k, n]) => `<span data-sim="${k}" class="${this._sim === k ? 'on' : ''}">${n}</span>`).join('') + (c.charts ? `<span data-vt="1" class="${this._vt ? 'on' : ''}">Verlauf-Test</span>` : ''));
      // Linien: nur neu zeichnen, wenn aktiv/inaktiv oder Tempostufe wechselt (kein Springen)
      const W = Object.assign({}, f, { water: s.water * 120, wall: s.wall });
      // Haus-Modus: eingespeister Solarstrom laeuft erst ins Haus, dann ins Netz
      if (this._g && this._g.house) W.sToHome = f.sToHome + f.sToGrid;
      if (!this._g) return;
      this._g.flows.forEach(([d, key, col], i) => {
        const w = W[key], on = w > 0.5, t = on ? (key === 'wall' ? WALL_T : durOf(w)) : 0, dbl = on && this._c.fluss === 'doppel' && w >= (FDBL[key] || 2000), hid = !on && this._g.house && key === 'gToHome' && W.sToGrid > 0.5, wv = !on ? 1 : this._c.wellen === 'auto' ? (w >= (FDBL[key] || 2000) ? 3 : 2) : Math.max(1, Math.min(4, +this._c.wellen || 1)), sig = key === 'wall' && s.weg ? 'weg' : on ? 'a' + t + (dbl ? 'd' : '') + 'w' + wv : 'z' + (hid ? 'x' : '');
        if (key === 'wall' && s.weg) { if (this._fl[i] !== sig) { this._fl[i] = sig; this._set('f' + i, 'html', ''); } return; } // v10.5: Enyaq weg -> keine Linie ins Leere
        if (this._fl[i] === sig) return; this._fl[i] = sig;
        let h;
        if (on && this._c.fluss === 'puls') { // v10.32: Variante Leuchtpuls – weicher Gluehpunkt mit Lichthof wandert ueber eine zarte Linie
          const an = (dly) => `animation:comet ${t}s linear infinite;animation-delay:-${dly.toFixed(3)}s`;
          h = `<path d="${d}" fill="none" stroke="${col}" stroke-opacity=".22" stroke-width="1.4"/>`
            + `<path d="${d}" pathLength="100" fill="none" stroke="${col}" stroke-opacity=".8" stroke-width="6" stroke-linecap="round" stroke-dasharray="6 94" filter="url(#gl)" style="${an(0)}"/>`
            + `<path d="${d}" pathLength="100" fill="none" stroke="${col}" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="3 97" style="${an(t * 0.015)}"/>`;
        } else if (on && (this._c.fluss === 'welle' || this._c.fluss === 'welle_farbe')) { // v10.36: Option wellen (Zahl 1-4 oder 'auto' = 2, ab Erfahrungswert 3) – mehrere Wellen hintereinander; v10.35: Lichtwelle wie Enyaq-Ladebalken – weicher Streif (Mitte hell, Enden weich) laeuft ueber die Linie, danach kurze Pause
          const hell = this._c.fluss === 'welle', Lm = !d.includes('C') ? 44 : 36, n = 10, sc = hell ? '#fff' : col, op = hell ? 0.13 : 0.16;
          h = (hell ? `<path d="${d}" fill="none" stroke="${col}" stroke-width="2.2" stroke-linecap="round" style="animation:breath ${(t * 1.2).toFixed(2)}s ease-in-out infinite"/>`
            : `<path d="${d}" fill="none" stroke="${col}" stroke-opacity=".3" stroke-width="2.2" stroke-linecap="round"/>`) + '<g filter="url(#gl)">'
            + Array.from({ length: n }, (_, j) => Lm * (1 - j / n)).map((L) => `<path d="${d}" pathLength="100" fill="none" stroke="${sc}" stroke-opacity="${op}" stroke-width="${hell ? 2 : 2.6}" stroke-linecap="round" stroke-dasharray="${[...Array.from({ length: wv - 1 }, () => [L, Lm * 1.15 - L]).flat(), L, WP - (wv - 1) * Lm * 1.15 - L].map((x) => x.toFixed(2)).join(' ')}" style="animation:welle ${(t * 1.3).toFixed(2)}s linear infinite;animation-delay:-${(t * 1.3 * (Lm - L) / 2 / WP).toFixed(3)}s"/>`).join('') + '</g>';
        } else if (on) {
          const short = !d.includes('C');
          const [tl, ld, n, op] = short ? [58, 40, 28, 0.032] : [70, 22, 16, 0.07];
          let off = 0; // v10.34: Doppelkomet = zweiter Komet um halbe Laufzeit versetzt
          h = `<path d="${d}" fill="none" stroke="${col}" stroke-width="2.2" stroke-linecap="round" style="animation:breath ${(t * 1.2).toFixed(2)}s ease-in-out infinite"/><g filter="url(#gl)">#K#`;
          const mk = () => Array.from({ length: n }, (_, j) => [tl * (1 - j / n), ld * (1 - j / n)]).map(([a, b]) => `<path d="${d}" pathLength="100" fill="none" stroke="${col}" stroke-opacity="${op}" stroke-width="2.2" stroke-dasharray="${(a + b).toFixed(2)} ${(100 - a - b).toFixed(2)}" style="animation:comet ${t}s linear infinite;animation-delay:-${(t * (tl - a) / 100 + off).toFixed(3)}s"/>`).join('');
          h = h.replace('#K#', (dbl ? [0, t / 2] : [0]).map((v) => { off = v; return mk(); }).join('')) + '</g>';
        } else h = hid || this._g.house && (key === 'gToBat' || key === 'sToGrid') ? '' : `<path d="${d}" fill="none" stroke="rgba(189,189,189,.35)" stroke-width="1" stroke-dasharray="2 4"/>`;
        this._set('f' + i, 'html', h);
      });
      // v9.7: Aufteilung des Solarstroms klein auf den Linien – nur wenn Solar gerade auf mindestens zwei Ziele verteilt wird
      if (this._c.aufteilung !== false) {
        const SK = { sToHome: f.sToHome, sToBat: f.sToBat, sToGrid: f.sToGrid }, act = Object.keys(SK).filter((k) => SK[k] > 5);
        let lh = '';
        if (act.length >= 2) {
          const svg = this._root.getElementById('tln'), NS = 'http://www.w3.org/2000/svg';
          this._g.flows.forEach(([d, key, col]) => { if (!act.includes(key) || key === 'sToGrid') return; // v10.23: keine Zahl auf der Einspeise-Linie (steht in der Netz-Kachel)
            const pc = this._lblPt || (this._lblPt = {}), ck = d; let pt = pc[ck];
            if (!pt) { const pe = document.createElementNS(NS, 'path'); pe.setAttribute('d', d); svg.appendChild(pe); try { const L = pe.getTotalLength(), Hs = this._g.house, M = 7; // v9.8: Pille nicht auf das Hausbild setzen (Stelle auf der Linie ausserhalb des Hauses suchen)
                const inH = (q) => Hs && q.x > Hs.x - M && q.x < Hs.x + Hs.w + M && q.y > Hs.y - M && q.y < Hs.y + Hs.h + M;
                let q = null; for (const t of [0.5, 0.4, 0.6, 0.3, 0.7, 0.22, 0.78, 0.15, 0.85]) { const r = pe.getPointAtLength(L * t); if (!inH(r)) { q = r; break; } }
                q = q || pe.getPointAtLength(L * 0.5); pt = pc[ck] = [q.x, q.y]; } catch (e) { pt = null; } pe.remove(); }
            if (!pt) return; const w = Math.round(SK[key]), /* v9.9: auf 1 W genau wie die Kacheln */ tx = w >= 1000 ? dc(w / 1000, 1) + ' kW' : w + ' W', tw = tx.length * 4.1 + 7;
            lh += `<g transform="translate(${pt[0].toFixed(1)},${pt[1].toFixed(1)})"><rect x="${(-tw / 2).toFixed(1)}" y="-5" width="${tw.toFixed(1)}" height="10" rx="5" fill="rgba(16,16,28,.72)" stroke="${col}" stroke-opacity=".28" stroke-width=".6"/><text x="0" y="2.6" text-anchor="middle" font-size="7.5" font-weight="500" fill="${col}" fill-opacity=".8" style="font-variant-numeric:tabular-nums">${tx}</text></g>`; });
        }
        this._set('flbl', 'html', lh);
      }
      // Hausbild Tag/Nacht nach sun.sun
      if (c.haus_bild || c.haus_bild_tag || c.haus_bild_nacht) {
        const nacht = this._sim ? false : this._st('sun.sun') === 'below_horizon';
        let hsrc = (nacht ? c.haus_bild_nacht : c.haus_bild_tag) || c.haus_bild || c.haus_bild_tag || c.haus_bild_nacht;
        // v10.3: Hausbild nach Wetterlage wie die ELMO-Karte (Option haus_wetter = Pfad-Anfang, z. B. /local/energie/hof-)
        if (c.haus_wetter && !this._sim) { let ek = window.__elmoHaus; if (!ek) { try { ek = localStorage.getItem('elmo_haus_key') || ''; } catch (er) { ek = ''; } }
          let k = HWK[ek] || (nacht ? 'nacht' : 'bewoelkt');
          // v10.51 (08.12.2026): Schnee direkt aus HA wie die ELMO-Karte (Kamera oder input_boolean.schnee_hausbild) - unabhaengig davon,
          // ob die ELMO-Karte in diesem Browser gerade neu gezeichnet hat (sonst blieb hier das alte Frost-Bild stehen)
          const schneeHA = this._st('sensor.niederschlagsart') !== 'Eisregen' && (['angezuckert', 'geschlossen'].includes(this._st('sensor.schneedecke')) || this._st('binary_sensor.schneefall_kamera') === 'on' || this._st('input_boolean.schnee_hausbild') === 'on'); // v10.53: bei Eisregen nie Schnee-Hofbild (wie ELMO)
          if (schneeHA && !k.startsWith('schnee')) k = nacht ? 'schnee-nacht' : (/sonn/.test(k) ? 'schnee-sonnig' : 'schnee-tag');
          else if (!schneeHA && k.startsWith('schnee')) k = k.replace('schnee', 'frost');
          hsrc = c.haus_wetter + k + (c.haus_wetter_endung || '-520.webp');
          // v10.4: Enyaq unterwegs -> Hofbild ohne Auto (gleicher Name + '-ohne-auto'); fehlt das Bild, bleibt das normale
          if (s.weg && c.haus_ohne_auto !== false) { const alt = c.haus_wetter + k + (c.haus_ohne_auto || '-ohne-auto') + (c.haus_wetter_endung || '-520.webp'); if (!(Date.now() - ((this._noImg || {})[alt] || 0) < 300000)) hsrc = alt; } }
        if (this._last['hbild|src'] !== hsrc && this._hWant !== hsrc) { const e = this._root.getElementById('hbild');
          if (e && e.getAttribute('src') === hsrc) this._last['hbild|src'] = hsrc;
          else { // erst fertig laden und dekodieren, dann tauschen (kein Aufblitzen)
            this._hWant = hsrc; const im = new Image(); im.src = hsrc; (im.decode ? im.decode() : Promise.resolve()).then(() => true, () => false).then((ok) => { if (this._hWant !== hsrc) return; this._hWant = null;
              if (ok || im.naturalWidth) this._set('hbild', 'src', hsrc); else { (this._noImg = this._noImg || {})[hsrc] = Date.now(); setTimeout(() => this._render(), 300500); this._render(); } }); }
          try { localStorage.setItem('ek_haus_last', hsrc); const L = JSON.parse(localStorage.getItem('ek_haus') || '[]') || []; if (!L.includes(hsrc)) localStorage.setItem('ek_haus', JSON.stringify([hsrc, ...L].slice(0, 6))); } catch (er) {} }
      }
      // Kacheln
      const tk = (k, col, active, cls) => { this._set('t-' + k, 'cls', `tk ${cls}${active ? ' on' : ''}${G[k] ? ' gl' : ''}`); this._set('t-' + k, '--c', col); this._set('t-' + k, '--gc', G[k] || 'transparent'); };
      const val = (k, txt, col) => { this._set('v-' + k, 'html', txt); this._set('v-' + k, 'color', col); };
      const MDI = { solar: 'mdi:solar-power-variant', grid: s.grid > 0 ? 'mdi:transmission-tower-import' : s.grid < 0 ? 'mdi:transmission-tower-export' : 'mdi:transmission-tower', home: 'mdi:home', water: 'mdi:water', car: 'mdi:car-electric', ev: 'mdi:ev-station',
        bat: s.soc >= 80 ? 'mdi:battery-high' : s.soc >= 45 ? 'mdi:battery-medium' : s.soc >= 15 ? 'mdi:battery-low' : 'mdi:battery-outline' };
      const icon = (k, name, col) => { this._set('i-' + k, 'icon', MDI[name]); this._set('i-' + k, 'color', col); };
      // Solar
      const sOn = s.solar > 0; tk('solar', C.solar, sOn, 'sol'); icon('solar', 'solar', sOn ? C.solar : C.t2);
      val('solar', fmtW(s.solar), sOn ? C.solar : C.t2); const mp = (k) => (this._c.haus_mix && this._mixDay && this._mixDay[k] != null && !this._sim ? `<span class="lpq">${this._mixDay[k]}\u202f%</span>` : ''); this._set('d-solar', 'html', `${mp('solar')}${dc(s.sday)}\u202fkWh heute`);
      this._set('rays', 'cls', 'rays' + (sOn ? '' : ' off')); this._set('sp', 'cls', 'sp' + (s.sd > 0 || s.sg > 0 ? '' : ' off'));
      this._set('sd', 'html', fmtW(s.sd)); this._set('sd', 'cls', s.sd > 0 ? '' : 'z'); this._set('sg', 'html', fmtW(s.sg)); this._set('sg', 'cls', s.sg > 0 ? '' : 'z');
      this._set('sdb', 'flexGrow', String(s.sd)); this._set('sgb', 'flexGrow', String(s.sg));
      // Netz
      const gCol = s.grid > 0 ? C.red : s.grid < 0 ? C.green : C.t2; tk('grid', gCol, s.grid !== 0, ''); icon('grid', 'grid', s.grid ? gCol : C.t2);
      val('grid', fmtW(s.grid), gCol); this._set('d-grid', 'html', mp('grid') ? `${mp('grid')}${dc(s.gday)}\u202fkWh<span class="hz"> heute</span>` : `${dc(s.gday)}\u202fkWh heute`);
      this._set('gs', 'html', s.grid > 0 ? 'Bezug' : s.grid < 0 ? 'Einspeisung' : ''); this._set('gs', 'color', gCol);
      // Haus: Herkunft jetzt
      tk('home', '#fff', false, 'hs' + (this._c.haus_kachel === 'breit' ? ' hb' + (this._hbSm ? ' sm' + (this._hOpen ? ' op' : '') : '') : '')); this._set('n-home', 'html', this._g && this._g.house && !this._homeShort ? 'Hausverbrauch' : 'Haus');
      if (this._g && this._g.house && !this._homeShort && !this._homeChk) { this._homeChk = true; requestAnimationFrame(() => { this._homeChk = false; const e = this._root.getElementById('n-home'), th = e && e.closest('.th');
        if (th && th.clientWidth > 0 && th.scrollWidth > th.clientWidth + 1) { this._homeShort = true; this._set('n-home', 'html', 'Haus'); } }); } icon('home', 'home', '#fff'); val('home', fmtW(f.home), '#fff');
      let parts = [[f.sToHome, C.solar], [f.gToHome, C.red], [f.bToHome, C.lila]];
      // Option: Enyaq-Anteil im Balken cyan (zuerst vom Netzanteil abgezogen, dann Akku, dann Solar)
      if (this._evm() && s.wall > 0) { let r = Math.min(s.wall, f.home); const take = (v) => { const t = Math.min(v, r); r -= t; return v - t; };
        const g = take(f.gToHome), b = take(f.bToHome), so = take(f.sToHome); parts = [[so, C.solar], [g, C.red], [b, C.lila], [Math.min(s.wall, f.home), C.cyan]]; }
      if (this._c.haus_kachel === 'breit') { // v10.12: Herkunft als Liste wie Solar (nur beteiligte Quellen), Balken darunter
        const NM = { [C.solar]: 'Solar', [C.red]: 'Netz', [C.lila]: 'Batterie', [C.cyan]: 'Enyaq' }, act = parts.filter(([v]) => v > 0.5);
        const L = act.length ? act : [[0, C.solar]];
        if (act.length >= 3 && !this._hbSm) this._set('n-home', 'html', 'Haus'); // drei Quellen: Liste reicht bis zur Titelzeile
        const tot = act.reduce((m, [v]) => m + v, 0);
        this._set('hp', 'html', L.map(([v, col]) => `<span class="spr"><span><i class="dot" style="background:${col}"></i>${NM[col] || ''}</span><span><b style="color:${v > 0.5 ? col : 'rgba(235,235,245,.6)'}">${fmtW(v)}</b><span class="pc">${tot > 0 ? Math.round(v / tot * 100) : 0} %</span></span></span>`).join('') + `<span class="spb">${act.map(([v, col]) => `<i style="flex-grow:${Math.round(v)};background:${col}"></i>`).join('')}</span>`);
        this._set('d-home', 'html', (this._hbSm ? `<span class="jr"><span class="mx">${act.map(([v, col]) => `<i style="flex-grow:${Math.round(v)};background:${col}"></i>`).join('')}</span></span><span class="hl">${dc(s.hday)}\u202fkWh heute<ha-icon class="hx" icon="mdi:chevron-right"></ha-icon></span>` : `${dc(s.hday)}\u202fkWh heute`));
        if (this._hbSm && this._hOpen) this._set('n-home', 'html', 'Haus · ' + fmtW(f.home));
        { const th = this._root.getElementById('t-home'), sm = !!th && th.clientWidth > 0 && th.clientWidth < 190; if (sm !== !!this._hbSm) { this._hbSm = sm; requestAnimationFrame(() => this._render && this._render(true)); } }
      } else
      this._set('d-home', 'html', `<span class="jr" style="margin:0 0 2px"><span>jetzt</span><span class="mx">${parts.map(([v, col]) => v > 0 ? `<i style="flex-grow:${Math.round(v)};background:${col}"></i>` : '').join('')}</span></span>${dc(s.hday)}\u202fkWh heute`);
      // Batterie
      const bCol = s.bat > 0 ? C.green : s.bat < 0 ? C.lila : 'rgba(118,118,128,.6)'; tk('bat', bCol, s.bat !== 0, 'bt'); icon('bat', 'bat', s.bat ? bCol : C.t2);
      val('bat', fmtW(s.bat), s.bat ? bCol : C.t2); this._set('d-bat', 'html', `${s.bat > 0 ? '<span class="lpq">lädt</span>' : s.bat < 0 ? '<span class="lpq">entlädt</span>' : ''}<ha-icon class="bi" icon="${MDI.bat}"></ha-icon>${s.soc}\u202f%`); // v10.27: Batterie-Symbol kennzeichnet den Ladestand
      this._set('bfill', 'height', (s.soc >= 20 ? s.soc : 0) + '%'); this._set('bfill', 'display', s.soc >= 20 ? '' : 'none'); /* v9.2: Fuellung/Welle erst ab 20 % (darunter nur eine Linie ueber dem Balken) */ this._set('bfill', '--fc', bCol); // v8.6: bei 10 % (Reserve) Welle ganz weg (die Welle sass sonst noch am Boden)
      this._set('bsoc', 'width', Math.max(0.5, s.soc) + '%'); this._set('bsoc', '--sc', s.bat ? bCol : '#8e8e93');
      // Wasser
      const wOn = s.water > 0; tk('water', C.blue, wOn, ''); icon('water', 'water', wOn ? C.blue : C.t2);
      val('water', dc(s.water, 0) + ' L/min', wOn ? C.blue : C.t2); this._set('d-water', 'html', `${s.wday}\u202fL heute`); this._set('rip', 'cls', 'rip' + (wOn ? '' : ' off'));
      // Enyaq
      const cOn = s.wall > 0; tk('car', C.cyan, cOn, 'cr' + (s.weg ? ' weg' : '')); icon('car', cOn ? 'ev' : 'car', cOn ? C.cyan : C.t2);
      this._set('cgs', 'html', s.weg ? 'unterwegs' : ''); this._set('cgs', 'color', C.t2); // v10.6: wie 'Bezug' bei Netz
      if (s.weg) { val('car', `${s.car} %`, C.t2); this._set('d-car', 'html', s.km ? `${s.km}\u202fkm` : 'Batterie'); }
      else { val('car', cOn ? fmtW(s.wall) : `${s.car} %`, cOn ? C.cyan : C.t2); this._set('d-car', 'html', cOn ? `<span class="lpq"><ha-icon class="bi" icon="mdi:battery-medium"></ha-icon>${s.car}\u202f%</span>${dc(s.wallday)}\u202fkWh` : s.wallday > 0 ? `${dc(s.wallday)}\u202fkWh heute` : 'Batterie'); }
      // v10.44: Ladestand beim Laden rechts direkt ueber der Ladeleiste, links die geladenen kWh
      this._set('csoc', 'width', Math.max(0.5, s.car) + '%'); this._set('ctip', 'left', Math.max(0.5, s.car) + '%'); if (cOn) this._set('csoc2', '--ct', WALL_T + 's'); this._set('csoc', '--sc', C.cyan); this._set('csoc', 'cls', cOn ? 'chg' : '');
    }

    /* ---------- Diagramme aus der Langzeitstatistik ---------- */
    _range(rng) {
      const now = new Date(), d0 = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      if (rng === 'tag') return { start: d0, n: 24, period: 'hour', step: (i) => new Date(d0.getFullYear(), d0.getMonth(), d0.getDate(), i), done: now.getHours() + now.getMinutes() / 60 };
      if (rng === 'woche') { const s = new Date(d0); s.setDate(s.getDate() - 6); return { start: s, n: 7, period: 'day', step: (i) => new Date(s.getFullYear(), s.getMonth(), s.getDate() + i), done: 6 + (now - d0) / 864e5 }; }
      const s = new Date(now.getFullYear(), now.getMonth(), 1), n = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
      return { start: s, n, period: 'day', step: (i) => new Date(s.getFullYear(), s.getMonth(), 1 + i), done: now.getDate() - 1 + (now - d0) / 864e5 };
    }
    async _loadStats() {
      const c = this._c; if (!this._hass || !c.charts) return;
      const rng = this._rng;
      if (this._statAt[rng] && Date.now() - this._statAt[rng] < 600000) { this._chart(); return; }
      this._statAt[rng] = Date.now();
      const R = this._range(rng);
      const ids = [c.stat_grid, ...c.stat_solar, c.stat_charge, c.stat_discharge, c.stat_water, ...(c.haus_mix ? [c.stat_export, c.stat_car] : [])].filter(Boolean);
      try {
        // eine Periode frueher starten, damit der Zaehlerstand vor dem ersten Balken bekannt ist
        const pre = new Date(+R.start - (R.period === 'hour' ? 3600e3 : 864e5));
        const res = await this._hass.callWS({ type: 'recorder/statistics_during_period', start_time: pre.toISOString(), statistic_ids: ids, period: R.period, types: ['change', 'state'] });
        const base = {}, last = {};
        ids.forEach((id) => {
          const out = Array(R.n).fill(0);
          (res[id] || []).forEach((p) => {
            const t = typeof p.start === 'number' ? p.start : Date.parse(p.start);
            if (p.state != null) last[id] = p.state;
            for (let i = 0; i < R.n; i++) { if (t >= +R.step(i) && t < +R.step(i + 1)) { out[i] += Math.max(0, p.change || 0); break; } }
          });
          base[id] = out;
        });
        this._stat[rng] = { R, base, last };
      } catch (e) { this._stat[rng] = { err: String(e && e.message || e) }; }
      this._chart();
    }
    // Werte je Kachel: abgeschlossene Perioden aus der Statistik + laufende Periode aus dem Live-Zaehler
    _series(D) {
      const c = this._c, R = D.R, now = Date.now();
      let cur = -1; for (let i = 0; i < R.n; i++) if (now >= +R.step(i) && now < +R.step(i + 1)) cur = i;
      const v = (id) => { const out = (D.base[id] || Array(R.n).fill(0)).slice(); const st = this._st(id);
        if (cur >= 0 && D.last[id] != null && st != null && !isNaN(parseFloat(st))) out[cur] += Math.max(0, parseFloat(st) - D.last[id]); return out; };
      const sol = Array(R.n).fill(0); c.stat_solar.forEach((id) => v(id).forEach((x, i) => { sol[i] += x; }));
      const st = this._hass.states[c.stat_water], fac = st && st.attributes.unit_of_measurement === 'm³' ? 1000 : 1;
      const T = [
        { k: 'grid', n: 'Netz', icon: 'mdi:transmission-tower-import', c: C.red, unit: 'kWh', dec: 1, v: v(c.stat_grid) },
        { k: 'solar', n: 'Solar', icon: 'mdi:solar-power-variant', c: C.solar, unit: 'kWh', dec: 1, v: sol },
        { k: 'bat', n: 'Batterie', icon: 'mdi:battery-sync-outline', c: C.lila, unit: 'kWh', dec: 1, v: v(c.stat_discharge), v2: c.stat_charge ? v(c.stat_charge) : null, c2: C.green }, // v9.4: geladen (gruen, oben) + entladen (lila, unten)
        { k: 'water', n: 'Wasser', icon: 'mdi:water', c: C.blue, unit: 'L', dec: 0, v: v(c.stat_water).map((x) => x * fac) }];
      // v10.17: Hausverbrauch-Mix – Batterie laedt nur aus Solar (Gartenhaus), nie aus dem Netz: Solar direkt = Ertrag - Einspeisung - Ladung; Batterie = Entladung; Netz = Bezug
      if (c.haus_mix) T.mix = { grid: T[0].v, dis: T[2].v, chg: T[2].v2 || Array(R.n).fill(0), exp: c.stat_export ? v(c.stat_export) : Array(R.n).fill(0), car: c.stat_car ? v(c.stat_car) : Array(R.n).fill(0) };
      // v10.21: Netz-Kachel zeigt Einspeisung (gruen, nach oben) nur, wenn im Zeitraum eingespeist wurde
      // v10.23: wie Zaehler/Live-Kachel – Bezug (+) nach oben rot, Einspeisung (−) nach unten gruen
      // v10.25: Batterie aus Sicht des Hauses wie Netz – Entladung (liefert ins Haus) oben lila, Laden unten gruen
      if (T.mix && T[2].v2) Object.assign(T[2], { v: T.mix.chg, v2: T.mix.dis, c2: C.lila, cd: C.green, ic1: C.lila, sw: true });
      if (T.mix && sum(T.mix.exp) > 0.01) Object.assign(T[0], { v: T.mix.exp, v2: T.mix.grid, c2: C.red, cd: C.green, ic1: C.red, ex: true });
      return T;
    }
    // v10.22: Verlauf-Test – erfundener sonniger Tag (Einspeisung, Batterie, Enyaq) fuer die Kacheln unten, ohne echte Statistik
    _fake(rng) {
      const c = this._c, R = this._range(rng), n = R.n, hr = R.period === 'hour', base = {};
      const pat = (i) => { if (!hr) { const k = 0.6 + 0.4 * Math.abs(Math.sin(i * 1.7)); return { g: 5 * k, s: 9 * k, ch: 2 * k, dis: 1.8 * k, w: 180 * k, ex: 2.2 * k, car: i % 3 === 0 ? 8 : 0 }; }
        const sol = i >= 7 && i <= 17 ? Math.sin((i - 7) / 10 * Math.PI) * 1.6 : 0, use = 0.3 + (i >= 6 && i <= 8 ? 0.4 : 0) + (i >= 17 && i <= 21 ? 0.6 : 0), car = i === 19 || i === 20 ? 3.5 : 0;
        const ch = sol > use ? Math.min(0.5, sol - use) : 0, ex = Math.max(0, sol - use - ch), dis = sol < use && (i >= 18 || i <= 1) ? Math.min(0.5, use - sol) : 0, g = Math.max(0, use - Math.min(sol, use) - dis) + car;
        return { g, s: sol, ch, dis, w: i >= 6 && i <= 22 ? 15 : 0, ex, car }; };
      const now = Date.now(), cur = (() => { for (let i = 0; i < n; i++) if (now >= +R.step(i) && now < +R.step(i + 1)) return i; return n - 1; })();
      const ids = { g: c.stat_grid, ch: c.stat_charge, dis: c.stat_discharge, w: c.stat_water, ex: c.stat_export, car: c.stat_car };
      Object.entries(ids).forEach(([k, id]) => { if (id) base[id] = Array.from({ length: n }, (_, i) => (i <= cur ? pat(i)[k] : 0)); });
      const so = c.stat_solar || []; so.forEach((id, j) => { base[id] = Array.from({ length: n }, (_, i) => (i <= cur ? pat(i).s * (j === 0 ? 0.5 : 0.5) : 0)); });
      return { R, base, last: {} };
    }
    _chart() {
      if (!this._root || !this._c.charts) return;
      const rng = this._rng, D = this._vt ? this._fake(rng) : this._stat[rng], sel = this._sel;
      this._set('vseg', 'html', [['tag', 'Tag'], ['woche', 'Woche'], ['monat', 'Monat']].map(([v, l]) => `<span data-rng="${v}" class="${rng === v ? 'on' : ''}">${l}</span>`).join(''));
      if (!D || D.err) { this._set('g4', 'html', `<div class="ld" style="grid-column:1/-1">${D ? 'Statistik nicht verfügbar' : 'Lade Verlauf …'}</div>`); return; }
      const R = D.R, tiles = this._series(D), n = R.n, gap = n > 24 ? 1 : n > 7 ? 2 : 4;
      const lab = (i) => { const d = R.step(i); return R.period === 'hour' ? `${i}–${i + 1} Uhr` : `${WD[d.getDay()]} ${d.getDate()}.${d.getMonth() + 1}.`; };
      this._set('vt', 'html', sel != null ? `${lab(sel)}<span class="vx" data-clr="1">✕</span>` : rng === 'tag' ? 'Heute' : rng === 'woche' ? 'Letzte 7 Tage' : MON[R.start.getMonth()]);
      // Zeitachse: Uhrzeit (Tag), Wochentag (Woche), Datum (Monat)
      const ctr = (i) => ((i + 0.5) / n * 100).toFixed(2);
      // heutiger Tag (nur Woche/Monat)
      let cn = -1; if (R.period === 'day') { const nw = Date.now(); for (let i = 0; i < n; i++) if (nw >= +R.step(i) && nw < +R.step(i + 1)) cn = i; }
      const ax = R.period === 'hour' ? [[0, '0', 'l'], [6, '6'], [12, '12'], [18, '18']].map(([i, l, k]) => `<span class="${k || ''}" style="left:${(i / 24 * 100).toFixed(2)}%">${l}</span>`).join('')
        : n === 7 ? Array.from({ length: 7 }, (_, i) => `<span style="left:${ctr(i)}%">${WD[R.step(i).getDay()]}</span>`).join('')
        : [0, 7, 14, 21, 28].filter((i) => i < n).map((i) => `<span style="left:${ctr(i)}%">${i + 1}.</span>`).join('');
      const M = tiles.mix; let mixH = '', pq = {}, pu = {};
      if (M) { const g = M.grid, so = tiles[1].v, dis = M.dis, chg = M.chg;
        const sd = so.map((x, i) => Math.max(0, x - M.exp[i] - chg[i])), hs = sd.map((x, i) => x + dis[i] + g[i]);
        const pick = (a) => (sel == null ? sum(a) : a[sel]), H = pick(hs), P = (x) => (H > 0 ? Math.round(x / H * 100) : 0), soT = pick(so), exT = pick(M.exp);
        if (rng === 'tag') { const Ht = sum(hs), pd = (x) => (Ht > 0 ? Math.round(x / Ht * 100) : null), np = { grid: pd(sum(g)), solar: pd(sum(sd)), bat: pd(sum(dis)) };
          if (JSON.stringify(np) !== JSON.stringify(this._mixDay)) { this._mixDay = np; requestAnimationFrame(() => this._render()); } } // v10.19: Tagesanteile fuer die Live-Kacheln oben
        const exP = soT > 0.05 && pick(M.exp) > 0 ? `${Math.round(pick(M.exp) / soT * 100)} %` : '', gP = H > 0 ? `${P(pick(g))} %` : '';
        if (tiles[0].ex) { pu.grid = gP; } // Bezug oben
        if (tiles[2].sw) { pu.bat = H > 0 ? `${P(pick(dis))} %` : ''; } // Entladung oben
        pq = { grid: tiles[0].ex ? exP : gP, bat: tiles[2].sw ? '' : H > 0 ? `${P(pick(dis))} %` : '', solar: H > 0 ? `${P(pick(sd))} %` : '' }; // v10.18: Solar = Anteil 'Solar direkt' am Hausverbrauch (Solar + Batterie + Netz = 100 %)
        const en = g.map((x, i) => Math.min(x, Math.max(0, M.car[i] || 0))), gh = g.map((x, i) => x - en[i]), cv = pick(en); // v10.48: Enyaq als eigener Anteil (aus dem Netz-Bezug)
        const src = [['Solar direkt', pick(sd), C.solar], ['Batterie', pick(dis), C.lila], [cv > 0.05 ? 'Netz (Haus)' : 'Netz', pick(gh), C.red]].concat(cv > 0.05 ? [['Enyaq', cv, C.cyan]] : []);
        const mxh = Math.max(...hs.filter((_, i) => this._cur == null || i <= Math.max(this._cur, 0)), 0.0001);
        const sb = hs.map((h, i) => { const e = !(h > 0), k = 40 / mxh; return `<div class="bc${e ? ' e' : ''}${sel === i ? ' on' : ''}${i === cn ? ' cur' : ''}" data-i="${i}" style="margin:0 ${gap / 2}px"><div class="stk"${e ? ' style="height:3px"' : ''}>${e ? '' : [[en[i], C.cyan], [gh[i], C.red], [dis[i], C.lila], [sd[i], C.solar]].map(([x, col]) => `<i style="height:${(x * k).toFixed(1)}px;background:${col}"></i>`).join('')}</div></div>`; }).join('');
        mixH = `<div class="mt hv" style="--c:#ffffff"><div class="n"><ha-icon icon="mdi:home-lightning-bolt-outline"></ha-icon>Hausverbrauch</div><div class="hvt"><div class="v" style="color:#fff">${dc(H, 1)}<span>kWh</span></div></div>`
          + `<div class="hvl">${src.filter(([, x]) => x > 0.005).map(([, x, col]) => `<i style="flex-grow:${Math.round(x * 1000)};background:${col}"></i>`).join('')}</div>`
          + `<div class="hvs">${src.map(([nm, x, col]) => `<span class="lg"><i style="background:${col}"></i>${nm}<b style="color:${x > 0.005 ? col : 'rgba(235,235,245,.6)'}">${dc(x, x > 0 && x < 1 ? 2 : 1)} kWh</b><em>${P(x)} %</em></span>`).join('')}</div>`
          + `<div class="mc"><div class="bars${sel != null ? ' sel' : ''}">${sb}</div></div><div class="mxa">${ax}</div></div>`; }
      const html = tiles.map((t) => {
        if (t.v2) { // v9.4: Akku gespiegelt – Ladung nach oben (gruen), Entladung nach unten (lila)
          const mx2 = Math.max(...t.v, ...t.v2), H2 = 19, hh = (x) => (x > 0 && mx2 > 0 ? Math.max(2, x / mx2 * H2) : 0);
          const vu = sel == null ? sum(t.v2) : t.v2[sel], vd = sel == null ? sum(t.v) : t.v[sel];
          // v10.0: kleine Mengen mit 2 Nachkommastellen (sonst steht 0,0 obwohl ein Balken da ist)
          const fk = (x) => (x > 0 && x < 1 ? dc(x, 2) : dc(x, 1));
          const bars2 = t.v.map((d, i) => `<div class="bc m${d > 0 || t.v2[i] > 0 ? '' : ' e'}${sel === i ? ' on' : ''}${i === cn ? ' cur' : ''}" data-i="${i}" style="margin:0 ${gap / 2}px${i === cn ? `;--db:${hh(d)}px` : ''}"><div class="up" style="height:${hh(t.v2[i])}px;--c:${t.c2}"></div><div class="dn" style="height:${hh(d)}px${t.cd ? ';--c:' + t.cd : ''}"></div></div>`).join('');
          // v10.31: Netz-Kachel – Strommast je nach Ueberwiegen: Einspeisung (Export, gruen) oder Bezug (Import, rot)
          const ico = t.ex ? (vd > vu ? ['mdi:transmission-tower-export', t.cd || C.green] : ['mdi:transmission-tower-import', t.c2]) : [t.icon, t.ic1 || t.c2];
          return `<div class="mt mt2" style="--c:${t.c};--c2:${t.c2}"><div class="n"><ha-icon icon="${ico[0]}" style="color:${ico[1]}"></ha-icon>${t.n}</div><div class="v v2"><b style="color:${t.c2}"><i>↑</i>${fk(vu)}<span>kWh</span></b>${pu[t.k] ? `<span class="pq">(${pu[t.k]})</span>` : ''}<b${t.cd ? ` style="color:${t.cd}"` : ''}><i>↓</i>${fk(vd)}<span>kWh</span></b>${pq[t.k] ? `<span class="pq">(${pq[t.k]})</span>` : ''}</div><div class="mc"><div class="ml"></div><div class="bars${sel != null ? ' sel' : ''}">${bars2}</div></div><div class="mxa">${ax}</div></div>`;
        }
        const mx = Math.max(...t.v), val = sel == null ? sum(t.v) : t.v[sel];
        const bars = t.v.map((v, i) => `<div class="bc${v > 0 ? '' : ' e'}${sel === i ? ' on' : ''}${i === cn ? ' cur' : ''}" data-i="${i}" style="margin:0 ${gap / 2}px"><div class="st" style="height:${v > 0 && mx > 0 ? Math.max(3, v / mx * 40) : 3}px"></div></div>`).join('');
        const vt = t.unit === 'L' && val >= 1000 && sel == null ? `${dc(val / 1000, 2)}<span>m³</span>` : `${dc(val, t.dec)}<span>${t.unit}</span>`;
        const q = pq[t.k];
        return `<div class="mt" style="--c:${t.c}"><div class="n"><ha-icon icon="${t.icon}"></ha-icon>${t.n}</div><div class="v${q ? ' vq' : ''}">${vt}${q ? `<span class="pq">(${q})</span>` : ''}</div><div class="mc"><div class="bars${sel != null ? ' sel' : ''}">${bars}</div></div><div class="mxa">${ax}</div></div>`;
      }).join('') + mixH;
      this._set('g4', 'html', html);
      // Schieberegler: letzte Stufe = Gesamt (Standard), davor die Stunden / Tage bis jetzt
      const sl = this._root.getElementById('sl');
      if (sl) {
        let cur = n - 1; const now = Date.now(); for (let i = 0; i < n; i++) if (now >= +R.step(i) && now < +R.step(i + 1)) cur = i;
        const v = sel != null ? sel : cur + 1;
        this._cur = cur;
        if (sl.max !== String(cur + 1)) sl.max = String(cur + 1);
        if (!this._drag && sl.value !== String(v)) sl.value = String(v);
        sl.style.setProperty('--p', (+sl.value / (cur + 1) * 100) + '%');
        this._set('slw', 'cls', 'slw' + (sel == null ? ' idle' : ''));
        // Zeitmarken: so viele wie Platz (ca. 34 px je Marke), immer auf runden Schritten
        const w = Math.max(80, (sl.clientWidth || 280) - 11), steps = R.period === 'hour' ? [1, 2, 3, 4, 6, 12] : [1, 2, 3, 5, 7, 10, 14];
        const fit = Math.max(1, Math.floor(w / (R.period === 'hour' ? 46 : 38)));
        const N = cur + 1, st = steps.find((x) => N / x <= fit) || steps[steps.length - 1];
        const txt = (i) => R.period === 'hour' ? `${i} Uhr` : n === 7 ? WD[R.step(i).getDay()] : `${R.step(i).getDate()}.`;
        const gap = R.period === 'hour' ? 44 : 30;
        const marks = []; for (let i = 0; i <= cur; i += st) marks.push(i);
        while (marks.length > 1 && (N - marks[marks.length - 1]) / N * w < 58) marks.pop();
        const pos = (i) => 5.5 + i / N * w;
        if (sel != null && !marks.includes(sel)) for (let j = marks.length - 1; j >= 0; j--) if (Math.abs(marks[j] - sel) / N * w < gap) marks.splice(j, 1);
        let h = marks.map((i) => `<span class="${i === 0 ? 'l' : ''}${sel === i ? ' on' : ''}" style="left:${pos(i).toFixed(1)}px">${txt(i)}</span>`).join('');
        h += `<span class="r${sel == null ? ' on' : ''}" style="left:${pos(N).toFixed(1)}px">Gesamt</span>`;
        if (sel != null && !marks.includes(sel) && (N - sel) / N * w >= 58) h += `<span class="on" style="left:${pos(sel).toFixed(1)}px;background:var(--ha-card-background, rgba(28,28,30,.95));padding:0 3px;border-radius:4px">${txt(sel)}</span>`;
        this._set('sll', 'html', h);
      }
    }
  }
  customElements.define(TAG, EnergieKarteCard);

  /* ---------- Grafischer Editor ---------- */
  const E = (domain) => ({ entity: domain ? { domain } : {} });
  const SCHEMA = [
    { name: 'title', selector: { text: {} } },
    { type: 'grid', name: '', schema: [{ name: 'link', selector: { text: {} } }, { name: 'link_label', selector: { text: {} } }] },
    { type: 'expandable', name: '', title: 'Solar', schema: [
      { name: 'solar_power', selector: E('sensor') }, { name: 'solar_dachgaube', selector: E('sensor') }, { name: 'solar_gartenhaus', selector: E('sensor') }, { name: 'solar_day', selector: E('sensor') } ] },
    { type: 'expandable', name: '', title: 'Netz und Haus', schema: [
      { name: 'grid_power', selector: E('sensor') }, { name: 'grid_day', selector: E('sensor') }, { name: 'home_day', selector: E('sensor') } ] },
    { type: 'expandable', name: '', title: 'Batterie', schema: [
      { name: 'battery_power', selector: E('sensor') }, { name: 'battery_soc', selector: E('sensor') }, { name: 'battery_invert', selector: { boolean: {} } } ] },
    { type: 'expandable', name: '', title: 'Wasser', schema: [
      { name: 'water_flow', selector: E('sensor') }, { name: 'water_day', selector: E('sensor') } ] },
    { type: 'expandable', name: '', title: 'Enyaq / Wallbox', schema: [
      { name: 'car_power', selector: E('sensor') }, { name: 'car_grid_power', selector: E('sensor') }, { name: 'car_day', selector: E('sensor') }, { name: 'car_soc', selector: E('sensor') } ] },
    { type: 'expandable', name: '', title: 'Diagramme (Zähler der Langzeitstatistik)', schema: [
      { name: 'charts', selector: { boolean: {} } },
      { name: 'stat_grid', selector: E('sensor') }, { name: 'stat_solar', selector: { entity: { domain: 'sensor', multiple: true } } },
      { name: 'stat_discharge', selector: E('sensor') }, { name: 'stat_water', selector: E('sensor') },
    ] },
    { type: 'expandable', name: '', title: 'Hausbild (optional, als Mittelpunkt)', schema: [{ name: 'haus_bild_tag', selector: { text: {} } }, { name: 'haus_bild_nacht', selector: { text: {} } }, { name: 'enyaq_vom_haus', selector: { select: { mode: 'dropdown', options: [{ value: 'aus', label: 'Aus (Kachel -> Auto)' }, { value: 'linien', label: 'Haus -> Kachel -> Auto' }, { value: 'kabel', label: 'Ladekabel als Schleife' }] } } }] },
    { type: 'expandable', name: '', title: 'Test', schema: [{ name: 'simulation', selector: { boolean: {} } }] },
  ];
  const LBL = {
    title: 'Titel', link: 'Link (Pille oben rechts)', link_label: 'Beschriftung Link',
    solar_power: 'Solar gesamt (W)', solar_dachgaube: 'Solar Dachgaube (W)', solar_gartenhaus: 'Solar Gartenhaus (W)', solar_day: 'Solar heute (kWh)',
    grid_power: 'Netz (W, + Bezug / − Einspeisung)', grid_day: 'Netz heute (kWh)', home_day: 'Haus heute (kWh)',
    battery_power: 'Batterie (W, + lädt / − entlädt)', battery_soc: 'Batterie Ladestand (%)', battery_invert: 'Vorzeichen Batterie umkehren',
    water_flow: 'Wasser Durchfluss (L/min)', water_day: 'Wasser heute (L)',
    car_power: 'Wallbox Ladeleistung (W)', car_grid_power: 'Enyaq Netzladeleistung (W)', car_day: 'Wallbox heute (kWh)', car_soc: 'Enyaq Ladestand (%)',
    charts: 'Verlauf (Mini-Kacheln) anzeigen', stat_grid: 'Netzbezug (kWh-Zähler)', stat_solar: 'Solarertrag (kWh-Zähler)', stat_charge: 'Akku geladen (kWh-Zähler)',
    stat_discharge: 'Akku entladen (kWh-Zähler)', stat_water: 'Wasserzähler (m³ oder L)',
    simulation: 'Simulations-Schalter anzeigen', haus_bild_tag: 'Hausbild Tag (z. B. /local/elmo/hof-tag.png)', haus_bild_nacht: 'Hausbild Nacht (z. B. /local/elmo/hof-nacht.png)', enyaq_vom_haus: 'Enyaq-Ladestrom vom Haus zeigen (Netz -> Haus -> Auto)',
  };
  class EnergieKarteEditor extends HTMLElement {
    setConfig(c) { this._c = Object.assign({}, c || {}); this._draw(); }
    set hass(h) { this._hass = h; if (this._f) this._f.hass = h; else this._draw(); }
    _draw() {
      if (!this._hass || !this._c) return;
      if (!this._f) {
        this._f = document.createElement('ha-form');
        this._f.computeLabel = (s) => LBL[s.name] || s.name;
        this._f.addEventListener('value-changed', (ev) => {
          const v = Object.assign({}, this._c, ev.detail.value);
          Object.keys(v).forEach((k) => { if (k !== 'type' && (v[k] === '' || v[k] == null || (k in DEF && JSON.stringify(v[k]) === JSON.stringify(DEF[k])))) delete v[k]; });
          this._c = v; this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: v }, bubbles: true, composed: true }));
        });
        this.appendChild(this._f);
      }
      this._f.hass = this._hass; this._f.schema = SCHEMA;
      const d = Object.assign({}, DEF, this._c); delete d.type; this._f.data = d;
    }
  }
  if (!customElements.get(TAG + '-editor')) customElements.define(TAG + '-editor', EnergieKarteEditor);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: TAG, name: 'Energie-Karte', description: 'Live-Energiefluss als Kacheln mit Lichtfluss, Diagramme Strom und Wasser' });
})();
