// wetterstation-liste-card v2.81 (01.01.2027): Ring der Regenwahrscheinlichkeit duenner (2,5 statt 4)
// wetterstation-liste-card v2.80 (28.12.2026): Rundung der Kaesten 18 statt 10 (gemeinsame Variable --kasten-rundung aus bewegung.js)
// wetterstation-liste-card v2.79 (28.12.2026): geaenderte Messwerte rollen Ziffer fuer Ziffer (bewegung.js)
// wetterstation-liste-card v2.78 (16.12.2026): Mond aus sensor.mondphase_elm (Phase nach tatsaechlicher Beleuchtung, gleich wie ELMO/Windrose/Wetterkarte/Wettertext).
// wetterstation-liste-card v2.77 (16.12.2026): Luftdruck-Pfeile kleiner (passend zu den anderen Listen-Icons).
// wetterstation-liste-card v2.76 (16.12.2026): Luftdrucktendenz mit denselben Pfeilen wie neben den Temperaturen (3 Winkel mit Thermometer-Animation, stark = grosser Pfeil, Apple-Farben).
// wetterstation-liste-card v2.75 (15.12.2026): Luftdruck 'Konstant' animiert wie die Luftdruck-Bilder (Winkel laufen nacheinander nach rechts und blenden aus).
// wetterstation-liste-card v2.74 (15.12.2026): Luftdrucktendenz 'Konstant' im Stil der Luftdruck-Bilder (4 weisse Winkel nach rechts, statisch).
// wetterstation-liste-card v2.73 (15.12.2026): Temperaturtendenz als Tendenz-Thermometer (Saeule in Farbe/Hoehe der Aussentemperatur, Pfeile rot/blau/weiss); Luftdrucktendenz 'Konstant' = weisser Pfeil zur Seite.
// wetterstation-liste-card v2.72 (13.12.2026): Pegel-Symbol mit 30-cm-Grenze (blaue Strichlinie + Beschriftung), Fuellung unter 30 blass, ab 30 kraeftig blau.
// wetterstation-liste-card v2.71 (13.12.2026): Pegel Elmbach ab 30 cm blau als Vorstufe (Hinweiszeile 'leicht erhöht'); ab 50 gelb heisst jetzt 'Meldestufe I' (offizielle HLNUG-Meldestufe), 70 rot bleibt.
// wetterstation-liste-card v2.70 (12.12.2026): 'Regen je Stunde' – Untertitel ergänzt '· von Martin korrigiert', wenn die kleine Kippung im Admin-Portal als Regen bzw. Tauwasser korrigiert wurde.
// wetterstation-liste-card v2.69 (10.12.2026): 'Regen je Stunde' – 'jetzt x mm/h' in eigener Zeile statt mit Trennpunkt.
// wetterstation-liste-card v2.68 (10.12.2026): 'Regen je Stunde' – 'heute ·' im Untertitel entfernt (Diagramm zeigt den Tag).
// wetterstation-liste-card v2.67 (10.12.2026): 'Regen je Stunde' – 'heute · max. x mm um hh Uhr' ohne Zeilenumbruch.
// wetterstation-liste-card v2.66 (10.12.2026): 'Regen je Stunde' – zusaetzlich aktuelle Regenrate 'jetzt x mm/h' (sensor.gw1100a_v2_2_5_rain_rate), solange es regnet.
// wetterstation-liste-card v2.65 (10.12.2026): 'Regen je Stunde' – Achse richtet sich enger nach dem hoechsten Balken (Stufen 0,5/1/1,5/2/3/4/5/6/8/10 …) statt Sprung auf 5 mm.
// wetterstation-liste-card v2.64 (10.12.2026): Boeen-Hinweis 'in den letzten 30 Min. mehrmals über 50 km/h · max. heute …' statt 'wiederholt ab 50 km/h …'.
// wetterstation-liste-card v2.63 (10.12.2026): Tendenz-Bilder (Temperatur/Luftdruck) als eingebettetes SVG in eigenem Element (wsl-anim-svg) statt <img> ohne will-change – Animation laeuft fluessig statt zu ruckeln.
// wetterstation-liste-card v2.62 (09.12.2026): 'Regen je Stunde' – Schmelzwasser-Kippung (Schnee taut im Trichter) wie Tauwasser grau, kein Regen; Beschriftung 'Schmelzwasser' statt 'Tauwasser', wenn input_text.regen_tau_artefakt_grund 'Schnee' enthaelt.
// wetterstation-liste-card v2.61 (09.12.2026): Zeitstrahl-Kaesten Morgens/Abends untereinander statt nebeneinander (iPhone lesbar), Schrift 13 px.
// wetterstation-liste-card v2.60 (08.12.2026): Sonnenbahn dezenter (duenner, 65 % Deckkraft, Stundenpunkte blasser).
// wetterstation-liste-card v2.59 (08.12.2026): Sonnenbahn – Windraeder drehen, Blinklicht und Haus-Puls laufen auch unter 'Sonne' (waren nur unter 'Mond' freigeschaltet).
// wetterstation-liste-card v2.58 (08.12.2026): Sonne aufgeklappt – Sonnenbahn auf dem Gelaende wie 'Himmel' (Blick Sued, alle Orte/Windraeder/Baeume/Turm/Kreuz), Himmel leuchtet je Phase (Goldene Stunde, Abendrot, Blaue Stunde mit Venusguertel), Zeiten an der Bergkante; darunter Zeitstrahl Morgens/Abends mit 'In … min'.
// wetterstation-liste-card v2.57 (08.12.2026): Beginn Niederschlag aus sensor.niederschlag_beginn (kennt Eisregen/Schneeregen), Eisregen rot.
// wetterstation-liste-card v2.56 (06.12.2026): 'gesamt' steht direkt hinter mm in einer Zeile (nicht mehr darunter, kollidierte mit 'jetzt')
// wetterstation-liste-card v2.55 (06.12.2026): 'Regen je Stunde' – Tau-/Reif-Kippung (input_boolean.regen_tau_artefakt an) als blasser grauer Balken 'Tauwasser', zaehlt nicht als Regen (gesamt 0 mm, Untertitel 'trocken · Tauwasser … mm um … Uhr', Symbol schmelzende Schneeflocke); bei echtem Regen hebt die Automation das auf
// wetterstation-liste-card v2.54 (03.12.2026): eigene Symbole auch als svg:NAME (/local/icons/); Temperatur am Windmesser mit Wetterstation-Symbol.
// wetterstation-liste-card v2.53 (03.12.2026): Pollen-Symbole ohne hass-fontawesome (SVG aus /local/icons/pollen/, folgen der Textfarbe).
// wetterstation-liste-card v2.52 (02.12.2026): Zeilenhoehe einheitlich 44 px (2 px Innenabstand oben/unten)
// wetterstation-liste-card v2.51 (01.12.2026): Hinweiszeilen im einheitlichen Stil – Titel in Warnfarbe (500), Details grau, Hintergrund 14 %, Abstand 6/10
// wetterstation-liste-card v2.50 (01.12.2026): Animation nach aktuellem Wert wie die Farbe – Windhose ab 39 (schneller ab 62), Boeen-Symbol ab 50 (schneller ab 65), keine Daueranimation mehr durch Tagesmax
// wetterstation-liste-card v2.49 (01.12.2026): Windhose flattert sichtbar (Schlauch blaeht sich und schlaegt, Mast bleibt stehen), ab Sturm (62 km/h) schneller
// wetterstation-liste-card v2.48 (01.12.2026): Blitz-Animation am Symbol und Gewitter-Warnzeile nur bis 30 min nach dem letzten registrierten Blitz (statt input_boolean.blitze bzw. ganzer Tag)
// wetterstation-liste-card v2.47 (01.12.2026): Windhose schwingt deutlich hin und her (Drehpunkt am Mast); Test-Gewitter mit Blitz-Animation (input_boolean.blitze an)
// wetterstation-liste-card v2.46 (01.12.2026): Boeen-Text 'wiederholt ab 65 km/h' statt 'um 72 km/h'; 'Regen je Stunde' ab kraeftigem Regen (7 mm/h) mit animierter Regenwolke statt Diagramm-Symbol; Windhose flattert ruhig im Wind (neue Animation)
// wetterstation-liste-card v2.45 (01.12.2026): Wind-Warnzeilen ohne Flackern und Ausreisser – Boeen nach 90. Perzentil der letzten 30 min (sensor.gw1100a_windboen_p90_30min), Mittelwind nach 10-min-Median (sensor.gw1100a_windgeschwindigkeit_10min); Test 'Einzelner Ausreisser'
// wetterstation-liste-card v2.44 (01.12.2026): Warnzeilen Wind mit Windhose bzw. Boeen-Symbol der Zeile; Regen: blau 'Kraeftiger Regen' ab 7 mm/h, dann DWD-Stufen Starkregen 15 (orange) / heftig 25 (rot) / extrem 40 (lila); Diagramm-Symbol 'Regen je Stunde' nicht mehr animiert
// wetterstation-liste-card v2.43 (01.12.2026): eigene Warnzeile fuer Windstaerke und Windboee, neue Warnzeilen UV-Index (ab 6/8/11) und Pegel Elmbach (ab 50/70 cm); Testauswahl erweitert
// wetterstation-liste-card v2.42 (01.12.2026): Warnzeilen je Kategorie (Wind/Boeen DWD + Beaufort, Starkregen, Gewitter-Entfernung) im Stil des Luftdruck-Hinweises; eingeklappt unter der Ueberschrift sichtbar; Testmodus (test: true) mit Auswahl aller Meldungen
// wetterstation-liste-card v2.41 (01.12.2026): Windstaerke (Mittelwind) nach Beaufort/Kuestenwarnung – gelb ab 39, orange ab 62, rot ab 89, lila ab 118, Skala 0 · 20 · 39 · 62 · 89 · 118; Boee bleibt DWD (50/65/105/140)
// wetterstation-liste-card v2.40 (01.12.2026): Wind/Boe genau nach DWD-Warnstufen – gelb ab 50, orange ab 65, rot ab 105, lila ab 140; Skalenwerte 0 · 20 · 50 · 65 · 105 · 140
// wetterstation-liste-card v2.39 (01.12.2026): Orange einheitlich #f56300 (wie DWD-Stufe 2) – Wind, UV-Index, Blitz-Entfernung, Luftdruck-Hinweis, Goldene Stunde
// wetterstation-liste-card v2.38 (01.12.2026): Wind/Boe – gemeinsame Beaufort-Skala (Stufen gleich breit), Farben und Symbolfarben nach DWD (50/62/89/118 km/h), Skalenwerte unter beiden Leisten
// wetterstation-liste-card v2.37 (01.12.2026): Regen je Stunde – gestrichelte Jetzt-Markierung mit 'jetzt'.
// wetterstation-liste-card v2.36 (01.12.2026): Regen je Stunde – Gesamtwert auf gleicher Hoehe wie der Name.
// wetterstation-liste-card v2.35 (01.12.2026): 'Regen je Stunde' zeigt nur den heutigen Tag (0–24 Uhr, kommende Stunden blass) statt der letzten 24 h.
// wetterstation-liste-card (30.11.2026): Bereiche auf-/zuklappen mit Plus/Minus im Kreis statt 'Anzeigen'/'Einklappen'.
// wetterstation-liste-card (30.11.2026): Kartentitel-Groesse aus dem Theme (--ha-card-header-font-size, wie native Karten z. B. Raumklima)
// wetterstation-liste-card v2.32 (30.11.2026): Regenbalken im Blau der Karte (#0a84ff, unten heller) und Achse links mit mm-Werten.
// wetterstation-liste-card v2.31 (30.11.2026): 'Regen je Stunde' nur sichtbar, wenn es in den letzten 24 h geregnet hat (sonst ausgeblendet).
// wetterstation-liste-card v2.30 (30.11.2026): Niederschlag – 'Regen je Stunde' als 24 kompakte Balken (letzte 24 h, Farbverlauf hell unten -> dunkel oben, Tippen/Wischen zeigt Uhrzeit und Menge) statt Skala 'Regen letzte Stunde'.
// wetterstation-liste-card v2.29 (29.11.2026): Hoch-Zone der Luftdruckskala wird gelb mit 'Hoch (sonnig/klar)', wenn es wirklich sonnig/klar ist, sonst hellgrau 'Hoch (stabil)'.
// wetterstation-liste-card v2.28 (29.11.2026): Hoch-Hinweis auch bei hohem Druck (ab 1020 hPa), sagt ehrlich ob sonnig/klar, trueb/Hochnebel oder Niederschlag (DWD-Zustand + Radar); Hoch-Zone der Skala hellgrau statt gelb, Beschriftung 'Hoch (stabil)'.
// wetterstation-liste-card v2.27 (29.11.2026): Luftdruck-Hinweis 'Hoch baut sich auf' passt sich dem echten Wetter an (faellt gerade Niederschlag -> 'laesst bald nach', bedeckt -> 'trueb, Hochnebel moeglich') statt immer 'ruhig und trocken'.
// wetterstation-liste-card v2.26 (29.11.2026): visueller Editor (wichtigste Felder + Weitere Optionen).
// wetterstation-liste-card v2.25 (28.11.2026: Himmel – Gipfelkreuz etwas groesser (6 px, Linie 0,7); v2.24 (28.11.2026: Himmel – Gipfelkreuz in passender Groesse zu Windraedern und Fernsehturm (fast massstabsgetreu, 4,5 px statt 9 px, feinere Linie); v2.23 (28.11.2026: Himmel – Beschriftung 'Weinberg' steht unter dem Gipfelkreuz; v2.22 (28.11.2026: Himmel – Gipfelkreuz am Weinberg (50.36228, 9.54781, 8 m, steht auf der Bergkante), Haeuser-Symbol bei Schluechtern entfernt (nur noch Name); v2.21 (27.11.2026: Himmel – Beschriftungen ueberlappen nie mehr: Textbreite grosszuegiger (iPad-Schrift breiter), Planeten-/Mondpunkte sind Hindernisse, Planetennamen probieren auch links/rechts daneben, 'Grosser Wagen' weicht Planeten aus; findet ein Name gar keinen freien Platz, wird er weggelassen statt ueberlappt; v2.20 (27.11.2026: Himmel – Sternschnuppen mit laengerem Schweif und schnellerem Flug; v2.19 (27.11.2026: Himmel – Sternschnuppen fliegen seitlich (leicht abwaerts, weg von der Radiant-Seite) statt nach oben; v2.18 (27.11.2026: Himmel – Fernmeldeturm noch etwas niedriger (Faktor 1,4, mind. 11 px); v2.17 (27.11.2026: Himmel – Fernmeldeturm etwas kleiner (Faktor 1,7 statt 2,2, mind. 13 px); v2.16 (27.11.2026: Himmel – Fernmeldeturm groesser (gut erkennbar), Betonschaft duenner, kein Blinklicht; v2.15 (27.11.2026: Himmel – Fernmeldeturm am Breiten Feld (50.37739, 9.56057) wie auf dem Foto: Betonschaft auf der Bergkante, Plattform mit Richtfunk-Antennen, rot-weisser Antennenmast, nachts rotes Blinklicht; Hoehe per sky_tower_h (Standard 70 m); v2.14 (27.11.2026: Polarlicht – Hinweiszeile korrigiert (Vorwarnung = Kp 6 in 24 h erwartet statt 'ab Kp 5'), Kp-Werte erst ab Kp 6- gruen / 7- lila, Kp 5 nicht mehr gelb; v2.13 (26.11.2026: Himmel – Windraeder stehen auf der Bergkante statt davor (Nabe kaum hoeher); v2.12: Himmel – ISS gleitet weich ueber den Himmel (alle 2 s, statt jede Minute zu springen); Windraeder weiter auseinander, Rotoren beruehren sich nicht; v2.11: Himmel – 'Grosser Wagen' steht neben dem Sternbild statt darauf (rechts/links/darunter, je nach Platz), andere Namen weichen dem Sternbild aus; v2.10: Himmel – Beschriftungen bleiben im Bild (Grosser Wagen war oben abgeschnitten); Windraeder drehen ohne Neustart (Drehzahl in Stufen, max. alle 10 min); v2.09: Himmel – Sternschnuppen ueber den ganzen Himmel (auch weit oben, Richtung vom Radianten weg); Sirius funkelt auch lila; Haus-Puls und Sirius drehen exakt um ihre Mitte (iPad); Grosser Wagen unverzerrt in echter Form; v2.08: Himmel – Sirius funkelt viel langsamer und ruhiger, ab und zu sanft blau und rot; v2.07: Himmel – Sirius als funkelnder Stern wie in echt (flackert, blitzt kurz rot/gruen/blau, feine Lichtstrahlen, weicher Schein); v2.06: Pegel gleichbleibend mit Pfeil nach rechts (→); v2.05: Pegelstand-Tendenz mit animiertem Pfeil wie Raumklima (↑ steigt / ↓ fällt) statt Dreieck; v2.04: unter 'Sonne' waehrend Goldener/Blauer Stunde deren Name in Weiss mit Endzeit, sonst Tageslaenge wie bisher; v2.03: Mond-Himmel und Sonnenbogen starten nach dem Neuladen immer zugeklappt (Auf-/Zuklappen gilt nur bis zum Neuladen); v2.02: Symbolfarbe bleibt nicht mehr haengen – Symbole mit geaenderter Farbe werden neu gesetzt; v2.01: ISS-Karte klappt schon bei der 10-Minuten-Warnung auf; v2.00: ISS-Karte klappt nur waehrend des Ueberflugs selbst auf, Polarlicht-Karte nur bei Sichtbarkeit in Elm; sonst starten beide nach dem Neuladen zugeklappt (Hand-Zustand wird nicht mehr gespeichert); v1.99: Himmel – ISS wie auf der ELMO-Hauskarte: kleiner warmweisser Punkt mit feinem Schein, schimmert 1,6 s; v1.98: Himmel – ISS als heller schimmernder Punkt; Raumstation-Symbol auf der ISS-Weltkarte kleiner (14 px); v1.97: Himmel – ISS als weisses Raumstation-Symbol wie auf der ISS-Weltkarte statt gelbem Punkt; Grosser Wagen mit feineren, leicht funkelnden Sternen; v1.96: Himmel wie ELMO-Karte – Abend-/Morgenglut am Horizont auf Sonnenseite, Sterne ab Sonnenuntergang langsam heller und teils funkelnd, sichtbare Planeten mit schimmerndem Lichthof in ihrer Farbe (ab -4 Grad Sonnenhoehe); v1.95: Himmel – Planetennamen weichen Windraedern und Baeumen aus; v1.94: Himmel – Fichten/Kiefern am Kohlewald groesser und deutlicher; v1.93: Himmel – Eiche mit laengerem Stamm; v1.92: Himmel – Eiche fest gesetzt, etwas hoeher und naeher ans Windrad; v1.91: Himmel – Eiche wieder oben auf der Kante, Krone etwas schmaler, rueckt automatisch aus Rotorkreis/Turm der Windraeder heraus; v1.90: Himmel – grosse Eiche mit breiterer Krone, so tief am Hang, dass die Krone unter der Gipfellinie bleibt; v1.89: Himmel – Eiche noch 1 px tiefer; v1.88: Himmel – Eiche 1 px tiefer; v1.87: Himmel – Kohlewald 9 Baeume (Fichten/Kiefern), Baeume etwas groesser, Eiche weiter rechts oben am Ebertsberg; v1.86: Himmel – Baeume ohne Ueberlappung: alte Eiche allein am Ebertsberg (weiter rechts), Kohlewald 6 Fichten/Kiefern mit Abstand, etwas deutlicher; v1.85: Himmel – alte Eiche teilweise morsch (kahle Aeste links und oben), etwas weiter rechts; Baeume am Ebertsberg vom linken Windrad weg, tiefer am Hang verteilt; v1.84: Himmel – Kohlewald mit Fichten und Kiefern (keine Laubbaeume mehr), am Ebertsberg die alte Eiche, vom Windrad weg etwas tiefer am Hang; v1.83: Himmel – Windraeder massstabsgetreu 241 m (Nabe 166 m, Rotor 75 m), Baeume im selben Massstab; Ortsname (Schluechtern) weicht Mond/Planeten aus (andere Seite oder eine Zeile hoeher); v1.82: Himmel – Beschriftungen ueberdecken sich nicht mehr (Bergnamen untereinander, Planetennamen weichen Orten/Bergen aus); ISS nur waehrend sichtbarem Ueberflug als gelber Punkt ohne Pfeil; v1.81: Himmel – Sternschnuppen als weisse animierte Leuchtspuren statt Radiant-Markierung, Sternschnuppen-Symbol in der Textzeile; ISS als heller gelber Punkt mit Richtungspfeil (ohne Bahn); wenige Baeume (Mischwald, meist Nadel) auf Kohlewald und Ebertsberg; Mond und Planeten gehen hinter der Bergkante auf (abgeschnitten); v1.80: Sonne im Tagesbogen natuerlich – Kern mit Farbverlauf, weicher Lichthof der leicht atmet, Farbe nach Sonnenhoehe (mittags weiss-gelb, goldene Stunde orange-rot, nachts matt grau); v1.79: Bergnamen immer komplett unter der Bergkante (tiefster Punkt ueber die Textbreite); v1.78: Orte (Schluechtern) als kleines Haeuser-Symbol auf der Horizontlinie mit Namen daneben statt Nadel – nicht mehr mit Bergnamen verwechselbar; v1.77: Himmel-Icon mdi:theme-light-dark (sun-moon-stars in HA nicht vorhanden); v1.76: Ueberschrift-Icon Himmel mdi:sun-moon-stars; v1.75: Ueberschrift-Icon Niederschlag mdi:weather-snowy-rainy; v1.74: Berghof/Breites Feld als Hoehenbeschriftung statt Nadel (nahe Namen zusammengefasst), Windradlicht etwas groesser/heller, Haus-Puls kleiner; v1.73: Windrad-Licht klein mit dezentem Schein, Takt 0,5 s an – aus – 1 s an – aus (3 s); v1.72: Windrad-Licht synchron, kleiner mit leichtem Schein; Haus pulsiert mit Ring nach aussen; hintere Hoehenzuege entfernt; v1.71: Windrad-Blinklicht kleiner, Standort als Haus-Symbol (mdi:home); v1.70: Himmel: Beschriftungen weichen einander aus, Windrad-Licht blinkt immer, Standort als kleines gruenes Haus, sanft pulsierend; v1.69: Himmel dezent wie ISS-Karte – grau-transparenter Grund, Berge halbtransparent weiss, Nadeln/Beschriftung grau, Windraeder drehen immer (Windstille langsam); v1.68: Zeile 'Mondphase' entfaellt – Mondbild als Icon der Zeile 'Mond', Phase als Untertext; Rotor dreht exakt um die Nabe; v1.67: Hoehendaten je Paket zuerst vom HA-Server, nur fehlende Pakete von Open-Meteo; Pause nennt Minuten-/Stunden-/Tageslimit; v1.66: Hoehendaten zuerst vom HA-Server (/local/sky/elev_XX.json), erst sonst Open-Meteo; v1.65: Hoehendaten mit Abruflimit: wartet bei Limit 1 Minute und laedt weiter, Zwischenstand wird gespeichert, Fortschritt in %; v1.64: Himmel: Bibliothek mit Ausweich-Adressen, Hoehendaten mit Wiederholung, Fehlermeldung nennt die Ursache (Tippen = neuer Versuch); Sirius; aktive Meteorstroeme mit Hoehepunkt, Rate und Radiant; v1.63: 'Mond' aufklappbar mit Himmel ueber Elm – Rundumblick vom Balkon (Mitte ONO), Horizont aus Copernicus-Hoehendaten (Open-Meteo, einmalig gespeichert), Berge/Orte beschriftet, zwei Windraeder (drehen nach Wind, nachts dunkel mit rotem Blinklicht), Planeten und Mond (Mondphasen-Bild) live berechnet (astronomy-engine), Grosser Wagen mit echten Sternpositionen, Textzeile mit Richtung/Hoehe und 'ueber dem …'; v1.62: ISS-Kaestchen unten 3 px mehr Luft fuers Plus; v1.61: Zeilen-Kaestchen im Apple-Grau (118,118,128 / 12 %) passend zu den Ueberschrift-Kacheln; v1.60: Zeilen-Kaestchen 5 % Weiss; v1.59: jede Zeile als eigenes, ganz leicht aufgehelltes Kaestchen (3 % Weiss, Radius 10, 4 px Abstand); v1.58: neue Option 'kaesten: true' – jede Kategorie als eigene Karte ohne grossen Rahmen drumherum (zum Vergleich); v1.57: zurueck auf Stand v1.54 – keine Kategorie-Kaesten, Ueberschriften wieder mit Linie darunter; v1.56/v1.55 Kaesten verworfen; v1.54: Plus/Minus 13 px, etwas tiefer; v1.53: Plus/Minus ohne zusaetzlichen Abstand (naeher am Wert, beim Polarlicht in der Hinweiszeile statt eigener Zeile); v1.52: Ueberschrift-Kachel 28 px mit 20-px-Icon, Zeilen-Icons mittig darunter, Plus/Minus 15 px; v1.51: Zeilen-Icons buendig unter dem Ueberschrift-Icon, Namen buendig unter dem Ueberschrift-Text; dezentes Plus/Minus im Kreis statt 'Karte'/'Verlauf'; v1.50: Ueberschriften 14 px in Grossbuchstaben, rechts 'Einklappen' / 'Anzeigen' statt Pfeil; v1.49: Ueberschriften mit grauer Icon-Kachel, 15 px, Trennlinie darunter; aufklappbare Zeilen mit Kapsel 'Karte' / 'Verlauf' statt Pfeil; v1.48: Sonne aufklappbar mit Tagesbogen als duenne Verlaufslinie (Nacht grau, Blaue Stunde blau, Goldene Stunde orange, Tag gelb), Sonnenpunkt, Hoechststand, 'noch … hell' und Zeiten der Goldenen/Blauen Stunde; v1.47: Polarlicht-Karte klappt nur noch selbst auf, wenn bei dir (Elm) etwas sichtbar ist; v1.46: Polarlicht-Karte klappt ueber 'Karte' am Ende der Hinweiszeile auf (Pfeil nicht mehr an der Skala), Elm-Puls kleiner; v1.45: Polarlicht-Zeile aufklappbar mit kleiner Deutschlandkarte – Helligkeitsklassen aus Theusners Karte (camera.aurora_mtwetter_de) pixelgenau ausgelesen, in Martins Farben (fotografisch gelb, schwach gruen, deutlich lila halb, hell lila), dezent; 'Bei dir' am Elm-Punkt; klappt bei Polarlicht in Deutschland selbst auf; Tipp auf die Karte oeffnet das Originalbild; v1.44: ISS 'jetzt sichtbar' nur noch nach dem Ueberflug-Sensor (auch waehrend die Integration den Start weiterschiebt), sonst 'zu tief am Horizont'; v1.43: Skalen 6 px hoch, rund, 3 px Luecke, Dreieck mit weichem Schatten, Max-Linie 16 px; v1.42: Tendenz-Bilder (Temperatur, Luftdruck) 3 px tiefer, auf Hoehe der uebrigen Icons; v1.41: Puls-Animation am Elm-Punkt laeuft nur bei aufgeklappter ISS-Karte (zugeklappt kein Dauer-Neuzeichnen mehr); v1.40: animierte Tendenz-Bilder (Pfeile) als eigene Grafikebene gegen Ruckeln auf dem iPad, ISS-Takt aendert nur noch bei offener Karte bzw. echter Aenderung; v1.39: ISS-Untertext direkt unter dem Namen wie bei Sonne/Taupunkt, Pfeil rechts unter dem Zeitpunkt, 'bei dir zu hell' heisst 'im Tageslicht'; v1.38: zusammengefuehrt mit der Parallel-Version: ISS-Bodenspur ein voller Umlauf ohne Luecken am Kartenrand; v1.37: schmale Karte (iPad): ISS-Zeitpunkt zweizeilig rechtsbuendig ('Heute' / 'um 16:11'), Grund in eigener Zeile; v1.36: ISS-Zeitpunkt rechtsbuendig ohne Umbruch, Aufklapp-Pfeil rechts unter dem Zeitpunkt, 'gerade ueber … · Grund' mit Trennpunkt; v1.35: Grund (Erdschatten usw.) in eigener Zeile unter 'gerade ueber'; v1.34: ISS-Karte mit Nachtseite, Untertext nennt den Grund (Erdschatten / bei dir zu hell / zu weit weg / jetzt sichtbar mit Blickrichtung); v1.33: Elm-Punkt wieder gruen, Beschriftung weiss; v1.32: v1.31: ISS laeuft live weiter (Bahnmodell, alle 2 s), 'gerade ueber' immer sichtbar, Beschriftung Elm; v1.30: ISS-Zeile aufklappbar mit Weltkarte – ISS-Position als Raumstation-Symbol mit Bodenspur +-45 min, Elm gruen pulsierend, 'gerade ueber ...'; klappt 30 min vor bis Ende eines sichtbaren Ueberflugs selbst auf; v1.29: Wind und Boeen ohne Nachkommastellen, aktuelle Windgeschwindigkeit farbig; v1.28: UV-Index mit Tagesmaximum (gestrichelt), nur Stufen, die mind. 5 min gehalten wurden; v1.27: Legenden ersetzt durch Inline-Symbol vor dem gestrichelt markierten Wert; v1.26: Legenden rechtsbuendig; v1.25: Legenden klein und dezent direkt unter der Skala (Luftdruck, Wind); v1.24: Tendenz-Aenderung farbig nach Vorzeichen, Luftdruck-Legende unter dem Hinweis; v1.23: 12-h-Wert farbig, Legende jetzt/vor 3 h, History-Werte gecacht gegen Nachrutschen; v1.22: Luftdruck mit 12-h-Aenderung, Marke Stand vor 3 h, Hinweis Wetterumschwung/Sturmgefahr/Hoch; v1.21: Pollen-Stufenstriche mit Abstand zum Icon; v1.20: UV-Beschriftung linksbuendig am Stufenbeginn; v1.19: Positions-Skalen (Luftdruck, Luftfeuchte, Blitz-Entfernung) nur aktiver Bereich hell, Rest 35 % statt 25 %; v1.18: kein Springen mehr – DOM wird nur noch gezielt aktualisiert, Pollen-Icons mit fester Hoehe; v1.17: Skalen mit Farbverlauf ueber die Stufen (ausser Polarlicht); v1.16: Umbruch nur an Wortgrenzen ohne Trennstriche, Wert/Status immer auf Hoehe der ersten Namenszeile; v1.15: lange Namen umbrechen; v1.14: Luftfeuchte-Icon immer weiss; v1.13: Untertext bei einzeiligem Wert ueber volle Breite, Warnmarken-Text weg, Kp schmal nebeneinander mit Kurzlabels, Sonne schmal zweizeilig; v1.12: schmale Karte (iPad): kleinere Zusatztexte, Umbruch nur zwischen Textbloecken, Kp-Werte 2x2, Skalen ohne doppelte Einheiten; v1.11: Mond-Icon optisch zentriert; v1.10: Ovation -> Sichtbarkeit Elm; v1.9: Glaette wieder entfernt (DWD-Warnung vorhanden); v1.8: Icons bei mehrzeiligen Zeilen neben dem Namen; v1.7: Pegel cm/h + Tagesmax (gestrichelt), Luftdruck-Skala Tief/normal/Hoch; v1.6: Skalen hoeher, Wert/Zeit bei mehrzeiligen Zeilen oben buendig, Kp-Werte als Spalten in Farbe + Schwellen; v1.5: Windstaerke-Max mit Umbruch, Pollen kompakt, Sonne mit Tageslaengen-Aenderung, Polarlicht Kp-Werte, Pegel-Pfeil animiert; v1.4: Boee + max. Boee zusammengefasst mit Legende, Max-Werte mit Uhrzeit, Pegel als Saeule, Pollen als senkrechte Pillen; v1.3: Grenzwerte linksbuendig, Tendenz-Aenderung unter dem Namen (Temp 1 h, Druck 3 h), Luftfeuchte-Skala Nebel/feucht/trocken, Pegel mit Tendenz, Pollen als fuellende Pillen, Haus in Blitz-Skala) – Wetterstation als Entitaetenliste wie die Ursprungskarte (Himmel/Klima/Niederschlag/Blitze/Wind aufklappbar),
// Farben und Animationen der bisherigen uix-Styles; bei UV, Polarlicht, Temperatur am Windmesser, Taupunkt, Wind und Blitz-Entfernung rechts eine Stufenskala
// (erreichte Stufen kraeftig, Rest blass, Dreieck = aktuell, gestrichelt = max. heute).
(() => {
  const TAG = 'wetterstation-liste-card';
  if (customElements.get(TAG)) return;

  const C = { green: '#30d158', yellow: '#ffd60a', orange: '#f56300', red: '#ff453a', purple: '#bf5af2', blue: '#0a84ff', white: '#f2f2f7', gray: '#8e8e93', gray2: '#636366', gray3: '#aeaeb2' };
  // v2.42: Testmodus – Werte je Szenario ueberschreiben die echten Sensorwerte
  const WTEST = { live: ['Live', null], boe50: ['Windböen', { gust: 56, gust_max: 61, wind: 22 }], boe65: ['Sturmböen', { gust: 72, gust_max: 78, wind: 31 }],
    boe90: ['Schwere Sturmböen', { gust: 95, gust_max: 98, wind: 48 }], boe105: ['Orkanartige Böen', { gust: 112, gust_max: 118, wind: 58 }],
    boe140: ['Extreme Orkanböen', { gust: 146, gust_max: 150, wind: 80 }], wind39: ['Starker Wind', { wind: 44, gust: 48, gust_max: 49 }],
    wind62: ['Stürmischer Wind', { wind: 66, gust: 49, gust_max: 49 }], spike: ['Einzelner Ausreißer', { wind: 18, gust: 72, gust_max: 72, gust_p90: 26 }], sturm: ['Wind + Böen', { wind: 66, gust: 95, gust_max: 98 }],
    uv6: ['UV hoch', { uv: 6 }], uv8: ['UV sehr hoch', { uv: 9 }], uv11: ['UV extrem', { uv: 11 }], pegel50: ['Pegel erhöht', { pegel: 55, pegel_trend: 1 }], pegel70: ['Pegel hoch', { pegel: 78, pegel_trend: 1 }], regen7: ['Kräftiger Regen', { rain_hour: 9 }], regen15: ['Starkregen', { rain_hour: 18 }], regen25: ['Heftiger Starkregen', { rain_hour: 31 }], regen40: ['Extremer Starkregen', { rain_hour: 45 }],
    blitz30: ['Gewitter 25 km', { lightning: 3, lightning_dist: 25, lightning_last: 'now' }], blitz20: ['Gewitter 15 km', { lightning: 8, lightning_dist: 15, lightning_last: 'now' }], blitz10: ['Gewitter 6 km', { lightning: 14, lightning_dist: 6, lightning_last: 'now' }],
    alles: ['Alles zusammen', { gust: 72, gust_max: 78, wind: 44, rain_hour: 18, lightning: 14, lightning_dist: 6, lightning_last: 'now', uv: 9, pegel: 55, pegel_trend: 1 }] };
  const DEF = {
    sun: 'sun.sun', uv: 'sensor.gw1100a_v2_2_5_uv_index', uv_text: 'sensor.uv_index_werte',
    moon: 'sensor.moon_api', moon_phase_text: 'sensor.mondphase_elm', moon_phase: 'sensor.mondphase_elm', /* v2.78: eine Mondphase fuer alle Karten */
    iss: 'sensor.iss_nachster_uberflug', iss_warning: 'binary_sensor.international_space_station_iss_10_minute_pass_warning',
    iss_pos: 'device_tracker.international_space_station_iss', iss_pass: 'sensor.international_space_station_iss_pass_0',
    aurora: 'sensor.polarlicht_wahrscheinlichkeit', aurora_camera: 'camera.aurora_mtwetter_de',
    temp_trend: 'sensor.temperaturtendenz', pressure_trend: 'sensor.luftdrucktendenz',
    temp_main: 'sensor.wohnen_wohnen_wohnen_aussen_temperature', pressure: 'sensor.gw1100a_v2_2_5_relative_pressure',
    temp: 'sensor.gw1100a_v2_2_5_outdoor_temperature', dewpoint: 'sensor.gw1100a_dewpoint_1', humidity: 'sensor.gw1100a_v2_2_5_humidity',
    rain_prob: 'sensor.regenwahrscheinlichkeit', rain_start: 'sensor.niederschlag_beginn', rain_hour: 'sensor.gw1100a_v2_2_5_hourly_rain_rate', rain_now: 'sensor.gw1100a_v2_2_5_rain_rate', rain_day: 'sensor.gw1100a_v2_2_5_daily_rain_rate', rain_artefakt: 'input_boolean.regen_tau_artefakt', rain_grund: 'input_text.regen_tau_artefakt_grund',
    pegel: 'sensor.elm_elmbach_pegelstand', pegel_trend: 'sensor.pegelstand_statistik',
    lightning: 'sensor.blitze', lightning_anim: 'input_boolean.blitze',
    lightning_last: 'sensor.gw1100a_v2_2_5_last_lightning_strike', lightning_dist: 'sensor.gw1100a_v2_2_5_lightning_strike_distance',
    wind_text: 'sensor.windstarke2', wind: 'sensor.gw1100a_v2_2_5_wind_speed', wind_max: 'input_number.wind_max_heute',
    gust: 'sensor.gw1100a_v2_2_5_wind_gust', gust_max: 'sensor.gw1100a_v2_2_5_max_daily_gust', gust_p90: 'sensor.gw1100a_windboen_p90_30min', wind_10: 'sensor.gw1100a_windgeschwindigkeit_10min',
    weather: 'weather.schluchtern_herolz',
  };
  const POLLEN = [
    ['sensor.pollenflug_ambrosia_91', 'fapro:ambrosia'], ['sensor.pollenflug_beifuss_91', 'fapro:beifuss'], ['sensor.pollenflug_birke_91', 'fapro:birke'],
    ['sensor.pollenflug_erle_91', 'fapro:erle'], ['sensor.pollenflug_esche_91', 'fapro:esche'], ['sensor.pollenflug_graeser_91', 'fapro:gras'],
    ['sensor.pollenflug_hasel_91', 'fapro:hasel'], ['sensor.pollenflug_roggen_91', 'fapro:roggen'],
  ];
  const STUFEN = ['sehr gering', 'gering', 'mäßig', 'Vorwarnung', 'hoch', 'sehr hoch', 'extrem hoch'];
  const STUFEN_C = [C.gray, C.gray, C.gray3, C.yellow, C.green, C.purple, C.purple];

  const CSS = `
    :host { display:block; container-type:inline-size; }
    ha-card { padding:4px 0 8px; overflow:hidden; }
    .nw { white-space:nowrap; }
    .sx { flex:0 0 calc(100% - 44px); min-width:0; margin:-12px 0 4px 44px; font-size:12px; line-height:1.35; color:var(--secondary-text-color); }
    .kg .s { display:none; }
    .wn { flex:0 0 calc(100% - 44px); box-sizing:border-box; margin:-3px 0 8px 44px; border-radius:10px; padding:6px 10px; font-size:12px; line-height:1.35; display:flex; gap:8px; align-items:center; color:var(--secondary-text-color); }
    .dsh { display:inline-block; width:2px; height:10px; background:repeating-linear-gradient(to bottom,#fff 0 2px,transparent 2px 4px); margin:0 4px -1px 1px; }
    .lgw { flex:0 0 calc(100% - 44px); margin:-2px 0 8px 44px; }
    .fold > .wh { margin:0 0 8px 44px; } .fold:not(.closed) > .wh { display:none; }
    .tst { display:flex; flex-wrap:wrap; gap:6px; padding:0 16px 10px; } .tst .lb { font-size:11px; color:var(--secondary-text-color); width:100%; margin-top:2px; }
    .tst button { font:inherit; font-size:12px; padding:4px 10px; border-radius:14px; border:0; background:rgba(118,118,128,.24); color:var(--primary-text-color); cursor:pointer; } .tst button.on { background:#f56300; color:#fff; }
    .wn ha-icon { --mdc-icon-size:16px; flex:0 0 16px; display:flex; color:var(--c); }
    .wn b { font-weight:500; color:var(--c); }
    .hd { font-size:var(--ha-card-header-font-size, 24px); font-weight:400; letter-spacing:-.012em; line-height:48px; padding:12px 16px 4px; color:var(--ha-card-header-color, var(--primary-text-color)); }
    .fold { padding:0 16px; }
    :host([kaesten]) ha-card { background:none; box-shadow:none; border:none; padding:0; overflow:visible; }
    :host([kaesten]) .hd { padding:0 4px 4px; }
    :host([kaesten]) .fold { margin-bottom:8px; background:var(--ha-card-background, var(--card-background-color)); border-radius:var(--ha-card-border-radius, 12px);
      box-shadow:var(--ha-card-box-shadow, none); border:var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color, transparent)); -webkit-backdrop-filter:var(--ha-card-backdrop-filter, none); backdrop-filter:var(--ha-card-backdrop-filter, none); }
    :host([kaesten]) .fold:last-of-type { margin-bottom:0; }
    :host([kaesten]) .fold.closed .fh { border-bottom-color:transparent; margin-bottom:0; }
    :host([kaesten]) .fold:not(.closed) .fi { padding-bottom:6px; }
    .fh { display:flex; align-items:center; gap:16px; height:44px; cursor:pointer; user-select:none; -webkit-tap-highlight-color:transparent; border-bottom:0.5px solid var(--divider-color, rgba(128,128,128,.3)); margin-bottom:4px; }
    .fold + .fold .fh { margin-top:8px; }
    .fh .ft { flex:0 0 28px; width:28px; height:28px; border-radius:7px; background:rgba(118,118,128,.28); display:flex; align-items:center; justify-content:center; }
    .fh .ft ha-icon { --mdc-icon-size:20px; color:#fff; display:flex; }
    .fh .lbl { flex:1; font-weight:500; font-size:14px; text-transform:uppercase; letter-spacing:.04em; color:var(--primary-text-color); }
    .fh .fx { display:flex; color:var(--secondary-text-color); opacity:.7; } .fh .fx ha-icon { --mdc-icon-size:13px; display:flex; } .fh .fx .fp, .fold.closed .fh .fx .fm { display:none; } .fold.closed .fh .fx .fp { display:flex; }
    .fb { display:grid; grid-template-rows:1fr; transition:grid-template-rows .3s ease; }
    .fold.closed .fb { grid-template-rows:0fr; }
    .fi { overflow:hidden; min-height:0; margin:0 -8px; }
    .fi > .r { padding:2px 8px; margin-bottom:4px; border-radius:var(--kasten-rundung,18px); background:rgba(118,118,128,.12); }
    .fi > .r:last-child { margin-bottom:8px; }
    .fi > .r > .cols, .fi > .r > .sst { padding-bottom:8px; }
    .fi > .r[data-iss] { padding-bottom:3px; }
    .rbw { flex:0 0 calc(100% - 44px); margin:16px 0 8px 44px; position:relative; }
    .rby { position:absolute; left:0; top:0; height:50px; width:26px; font-size:9px; line-height:10px; color:var(--secondary-text-color); font-variant-numeric:tabular-nums; }
    .rby span { position:absolute; right:0; transform:translateY(-50%); white-space:nowrap; }
    .rbs, .rbx { margin-left:30px; }
    .rbg { position:absolute; left:30px; right:0; height:.5px; background:rgba(235,235,245,.12); pointer-events:none; }
    .rbs { position:relative; height:50px; display:flex; align-items:flex-end; gap:2px; border-bottom:.5px solid rgba(235,235,245,.25); touch-action:none; cursor:pointer; }
    .rbs i { flex:1; border-radius:2px 2px 0 0; transition:opacity .15s; }
    .rbs i.on { background:linear-gradient(0deg,rgba(10,132,255,.35) 0%,${C.blue} 100%); }
    .rbs i.tau { background:rgba(235,235,245,.32); }
    .rbs i.dry { height:1px; background:rgba(235,235,245,.18); }
    .rbn { position:absolute; top:-4px; bottom:0; width:0; border-left:1px dashed rgba(255,255,255,.75); pointer-events:none; }
    .rbn b { position:absolute; top:-15px; left:0; transform:translateX(-50%); font-size:10px; line-height:11px; font-weight:400; color:#fff; white-space:nowrap; }
    .rbl { position:absolute; top:-4px; bottom:0; width:1px; background:rgba(255,255,255,.6); pointer-events:none; opacity:0; }
    .rbt { position:absolute; bottom:58px; transform:translateX(-50%); background:rgba(28,28,40,.85); border:.5px solid rgba(255,255,255,.15); border-radius:8px; padding:3px 7px; font-size:11px; color:#fff; white-space:nowrap; pointer-events:none; opacity:0; transition:opacity .15s; z-index:2; }
    .rbt b { font-weight:500; }
    .rbx { position:relative; height:13px; font-size:10px; color:var(--secondary-text-color); margin-top:3px; }
    .rbx span { position:absolute; top:0; white-space:nowrap; }
    .r { display:flex; flex-wrap:wrap; align-items:flex-start; min-height:40px; column-gap:16px; cursor:pointer; -webkit-tap-highlight-color:transparent; }
    .bar { flex:0 0 calc(100% - 44px); min-width:0; margin:-4px 0 8px 44px; }
    .r.top > .bar, .sx + .bar { margin-top:4px; }
    .r > .st, .r > .cols { padding-top:10px; }
    .r > svg { margin-top:1px; }
    .kg { display:grid; grid-template-columns:repeat(4,auto); justify-content:space-between; margin-top:8px; }
    .kg div { display:flex; flex-direction:column; font-size:10px; color:var(--secondary-text-color); }
    .kg b { font-size:13px; font-weight:500; font-variant-numeric:tabular-nums; margin-top:1px; }
    .kh { font-size:10px; color:var(--secondary-text-color); margin-top:6px; display:flex; flex-wrap:nowrap; justify-content:space-between; align-items:flex-end; column-gap:6px; }
    .kh > span:first-child { min-width:0; }
    .kh .akt { margin:0 -1px 0 auto; flex:0 0 auto; line-height:0; display:inline-flex; align-items:center; gap:1px; white-space:nowrap; }
    .kh .akt .ich { display:inline-flex; width:16px; --mdc-icon-size:16px; margin:0 -3px 0 0; }
    .lgd { display:flex; gap:10px; font-size:9px; line-height:10px; color:var(--secondary-text-color); opacity:.6; margin-top:3px; align-items:center; justify-content:flex-end; }
    .lgd .t { display:inline-block; width:0; height:0; border-left:3px solid transparent; border-right:3px solid transparent; border-bottom:4px solid #fff; margin-right:3px; vertical-align:1px; }
    .lgd i { display:inline-block; width:1.5px; height:8px; background:repeating-linear-gradient(to bottom,#fff 0 1.5px,transparent 1.5px 3px); margin:0 3px -1px 1px; }
    .vp { display:flex; justify-content:space-between; gap:4px; }
    .vp > div { display:flex; flex-direction:column; align-items:center; gap:5px; min-width:0; }
    .vp ha-icon { --mdc-icon-size:20px; display:flex; align-items:center; justify-content:center; width:24px; height:24px; }
    .vp .dt { display:flex; gap:2px; }
    .vp .dt i { width:5px; height:3px; border-radius:1.5px; background:rgba(128,128,128,.35); }
    .bar .seg { margin-bottom:2px; }
    .bd { flex:0 0 28px; width:28px; height:40px; display:flex; align-items:center; justify-content:center; }
    .bd ha-icon { --mdc-icon-size:24px; color:var(--state-icon-color, var(--paper-item-icon-color, #44739e)); display:inline-flex; }
    .bd img { flex:0 0 40px; margin:0 -6px; width:40px; height:40px; object-fit:contain; border-radius:50%; transform:translateZ(0); will-change:transform; }
    .bd img.tr { transform:translate3d(0,3px,0); }
    .bd wsl-anim-svg { flex:0 0 40px; margin:0 -6px; width:40px; height:40px; display:block; position:relative; top:3px; }
    .bd img.sm { flex-basis:24px; margin:0; width:24px; height:24px; }
    .nm { flex:1; min-width:0; font-size:14px; line-height:1.3; padding:10px 0 4px; color:var(--primary-text-color); }
    .nm .sec { display:block; font-size:12px; color:var(--secondary-text-color); white-space:normal; line-height:1.35; }
    .kp { font-size:11px; color:var(--secondary-text-color); margin-top:4px; }
    .kp b { color:var(--primary-text-color); font-weight:500; }
    .st { font-size:14px; line-height:1.3; color:var(--primary-text-color); text-align:right; white-space:nowrap; font-variant-numeric:tabular-nums; }
    .st small { font-size:12px; color:var(--secondary-text-color); margin-left:3px; }
    .cols { display:flex; gap:18px; text-align:center; }
    .cols div { display:flex; flex-direction:column; font-size:14px; line-height:1.3; color:var(--primary-text-color); }
    .cols span { font-size:12px; color:var(--secondary-text-color); }
    .mini { width:132px; flex:0 0 132px; display:flex; flex-direction:column; align-items:flex-end; gap:5px; padding:4px 0 6px; }
    .mini .v { font-size:14px; color:var(--primary-text-color); white-space:nowrap; font-variant-numeric:tabular-nums; }
    .mini .v small { font-size:12px; color:var(--secondary-text-color); margin-left:2px; }
    .seg { position:relative; width:100%; height:6px; display:flex; gap:3px; margin-bottom:2px; }
    .tk { position:relative; width:100%; height:12px; margin-top:12px; font-size:10px; line-height:12px; color:var(--secondary-text-color); }
    .tk.two { height:24px; }
    .tk span { position:absolute; top:0; white-space:nowrap; }
    .tk ha-icon { --mdc-icon-size:13px; margin-top:-1px; }
    .tk span.l { transform:none; } .tk span.r { transform:translateX(-100%); }
    .st2 { display:flex; flex-direction:column; align-items:flex-end; }
    .st2 small { font-size:12px; color:var(--secondary-text-color); white-space:nowrap; }
    .st2 small b { font-weight:500; }
    .seg > div { height:100%; border-radius:3px; opacity:.25; }
    .seg > div.pz { opacity:.35; }
    .seg > div.on { opacity:1; }
    .seg > .tri { position:absolute; top:8px; width:0; height:0; border-left:4px solid transparent; border-right:4px solid transparent; border-bottom:6px solid #fff;
      transform:translateX(-50%); filter:drop-shadow(0 1px 1.5px rgba(0,0,0,.45)); opacity:1; border-radius:0; }
    .seg > .mx { position:absolute; top:-5px; height:16px; width:2px; opacity:1; border-radius:0; transform:translateX(-1px);
      background:repeating-linear-gradient(to bottom,#fff 0 2px,transparent 2px 4px); }
    .chips { display:flex; gap:6px; flex-wrap:nowrap; overflow-x:auto; scrollbar-width:none; -webkit-overflow-scrolling:touch; padding-bottom:2px; }
    .chips::-webkit-scrollbar { display:none; }
    .chips div { flex:0 0 auto; display:flex; align-items:center; gap:4px; font-size:12px; font-weight:500; padding:3px 10px 3px 6px; border-radius:14px; border:1px solid; color:var(--primary-text-color); }
    .chips div span { font-weight:400; }
    .chips ha-icon { --mdc-icon-size:16px; }
    .ich { display:block; width:18px; --mdc-icon-size:18px; color:var(--secondary-text-color); margin:2px -3px 0 auto; transition:transform .25s; }
    .r.iopen .ich, .r.aopen .ich, .r.sopen .ich { transform:rotate(180deg); }
    .pw { display:block; text-align:right; margin:3px -1px -2px 0; line-height:0; }
    .pc { display:inline-flex; color:var(--secondary-text-color); opacity:.7; }
    .pc ha-icon { --mdc-icon-size:13px; display:flex; }
    .pc .m, .r.iopen .pc .p, .r.aopen .pc .p, .r.sopen .pc .p, .r.kopen .pc .p { display:none !important; }
    .r.iopen .pc .m, .r.aopen .pc .m, .r.sopen .pc .m, .r.kopen .pc .m { display:flex !important; }
    .pm { flex:0 0 calc(100% - 44px); margin:0 0 0 44px; display:grid; grid-template-rows:0fr; transition:grid-template-rows .3s ease; }
    .r.kopen .pm { grid-template-rows:1fr; }
    .pm > div { overflow:hidden; min-height:0; }
    .skysvg { display:block; width:100%; height:auto; margin-top:2px; border-radius:8px; }
    .skt { font-size:7.5px; }
    .skl { font-size:12px; color:var(--secondary-text-color); padding:6px 0 10px; }
    .sico { display:inline-block; width:10px; height:10px; margin-right:4px; vertical-align:-1px; }
    .wmt { stroke-width:.8; stroke-linecap:round; stroke-dasharray:.6 2; stroke-dashoffset:.6; opacity:0; animation:wmet 9s linear infinite; }
    @keyframes wmet { 0% { stroke-dashoffset:.6; opacity:0; } 1% { opacity:1; } 5% { stroke-dashoffset:-1; opacity:.9; } 6%, 100% { stroke-dashoffset:-1; opacity:0; } }
    .r:not(.kopen) .wmt { animation:none; }
    .sdot { display:inline-block; width:7px; height:7px; border-radius:50%; margin-right:4px; }
    @keyframes wspin { to { transform:rotate(360deg); } }
    @keyframes wblink { 0% { opacity:1; } 16.67% { opacity:0; } 33.33% { opacity:1; } 66.67% { opacity:0; } 100% { opacity:0; } }
    .wtr { animation:wspin 4s linear infinite; transform-box:view-box; }
    .wbl { animation:wblink 3s step-end infinite; }
    @keyframes whp { 0% { transform:scale(.8); opacity:.7; } 100% { transform:scale(1.5); opacity:0; } }
    .whp { animation:whp 2.4s ease-out infinite; transform-box:view-box; }
    .r:not(.kopen):not(.sopen) .whp { animation:none; opacity:0; }
    .r:not(.kopen):not(.sopen) .wtr, .r:not(.kopen):not(.sopen) .wbl { animation:none; }
    .r > .sst { padding-top:10px; }
    .sm { flex:0 0 calc(100% - 44px); margin:0 0 0 44px; display:grid; grid-template-rows:0fr; transition:grid-template-rows .3s ease; }
    .r.sopen .sm { grid-template-rows:1fr; }
    .sm > div { overflow:hidden; min-height:0; }
    @keyframes wsg { 0%, 100% { opacity:.85; transform:scale(1); } 50% { opacity:1; transform:scale(1.08); } }
    .wsg { animation:wsg 4s ease-in-out infinite; transform-box:fill-box; transform-origin:center; }
    @keyframes wpg { 0%, 100% { opacity:.75; transform:scale(.9); } 50% { opacity:1; transform:scale(1.12); } }
    .wpg { animation:wpg 5s ease-in-out infinite; transform-box:fill-box; transform-origin:center; }
    @keyframes wiss { 0%, 100% { opacity:.75; } 50% { opacity:1; } }
    .wiss { animation:wiss 1.6s ease-in-out infinite; }
    .wissm { transition:transform 2s linear, opacity .8s; }
    @keyframes wtw { 0%, 100% { opacity:1; } 45% { opacity:.25; } 55% { opacity:.9; } }
    .wtw { animation:wtw 4s ease-in-out infinite; }
    @keyframes wsir { 0%, 100% { opacity:1; transform:scale(1); } 30% { opacity:.82; transform:scale(.93); } 55% { opacity:1; transform:scale(1.04); } 78% { opacity:.88; transform:scale(.96); } }
    .wsir { animation:wsir 5s ease-in-out infinite; transform-box:view-box; }
    @keyframes wsic { 0%, 18%, 28%, 46%, 56%, 74%, 84%, 100% { fill:#f4f8ff; } 23% { fill:#8fb8ff; } 51% { fill:#c69bff; } 79% { fill:#ff8f8f; } }
    .wsic { animation:wsic 14s ease-in-out infinite; }
    .r:not(.kopen) .wpg, .r:not(.kopen) .wtw, .r:not(.kopen) .wsir, .r:not(.kopen) .wsic { animation:none; }
    .r:not(.sopen) .wsg { animation:none; }
    @keyframes wsgl { 0%, 100% { opacity:.78; } 50% { opacity:1; } }
    @keyframes wsgv { 0%, 100% { opacity:.55; } 50% { opacity:.85; } }
    .wsgl { animation:wsgl 7s ease-in-out infinite; } .wsgv { animation:wsgv 9s ease-in-out infinite; }
    .r:not(.sopen) .wsgl, .r:not(.sopen) .wsgv { animation:none; }
    .snx { display:flex; align-items:center; gap:6px; font-size:14px; color:var(--secondary-text-color); margin:8px 0 8px 2px; }
    .snx b { color:var(--primary-text-color); font-weight:600; }
    .snx i { width:8px; height:8px; border-radius:4px; margin-left:4px; flex:none; }
    .stl { display:flex; flex-direction:column; gap:8px; margin-bottom:10px; }
    .stc { background:rgba(118,118,128,.12); border-radius:var(--kasten-rundung,18px); padding:7px 9px 5px; min-width:0; }
    .sth { font-size:11px; letter-spacing:.6px; text-transform:uppercase; color:var(--secondary-text-color); margin-bottom:3px; }
    .ste { display:grid; grid-template-columns:42px 8px 1fr; align-items:center; gap:8px; font-size:13px; color:var(--secondary-text-color); padding:2px 0; }
    .ste b { font-weight:500; color:rgba(235,235,245,.85); font-variant-numeric:tabular-nums; }
    .ste i { width:7px; height:7px; border-radius:4px; }
    .ste span { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    .ste.on, .ste.on b { color:var(--primary-text-color); font-weight:600; }
    .ste.on i { box-shadow:0 0 0 3px rgba(255,255,255,.12); }
    .sarc { display:block; width:100%; max-width:420px; height:auto; margin-top:2px; }
    .sin { display:flex; flex-wrap:wrap; gap:3px 12px; font-size:11px; line-height:1.35; color:var(--secondary-text-color); margin:2px 0 10px; }
    .sin b { font-weight:500; color:var(--primary-text-color); }
    .am { flex:0 0 calc(100% - 44px); margin:0 0 0 44px; display:grid; grid-template-rows:0fr; transition:grid-template-rows .3s ease; }
    .r.aopen .am { grid-template-rows:1fr; }
    .am > div { overflow:hidden; min-height:0; display:flex; gap:14px; align-items:flex-start; }
    .amap { position:relative; flex:0 0 150px; width:150px; aspect-ratio:611/790; margin:4px 0 10px; border-radius:8px; background:rgba(255,255,255,.06); overflow:hidden; }
    .amap svg { position:absolute; inset:0; width:100%; height:100%; }
    .amap .ie { position:absolute; width:6px; height:6px; margin:-3px 0 0 -3px; border-radius:50%; background:${C.green}; }
    .amap .ie::after { content:''; position:absolute; inset:-3px; border-radius:50%; border:1.5px solid ${C.green}; animation:apulse 2s ease-out infinite; }
    @keyframes apulse { 0% { transform:scale(.6); opacity:1; } 100% { transform:scale(1.8); opacity:0; } }
    .r:not(.aopen) .amap .ie::after { animation:none; }
    .amap .il { position:absolute; transform:translate(7px,-50%); font-size:10px; line-height:12px; color:#fff; text-shadow:0 0 2px #000; font-style:normal; }
    .alg { display:flex; flex-direction:column; gap:4px; padding-top:6px; font-size:11px; line-height:1.3; color:var(--secondary-text-color); min-width:0; }
    .alg b { font-weight:500; }
    .alg > span:first-child { font-size:12px; margin-bottom:4px; }
    .alg .nw { white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    .alg i { display:inline-block; width:8px; height:8px; border-radius:50%; margin-right:6px; vertical-align:0; }
    .alg .ast { font-size:10px; opacity:.7; margin-top:4px; }
    .im { flex:0 0 calc(100% - 44px); margin:0 0 0 44px; display:grid; grid-template-rows:0fr; transition:grid-template-rows .3s ease; }
    .r.iopen .im { grid-template-rows:1fr; }
    .im > div { overflow:hidden; min-height:0; }
    .imap { position:relative; margin:2px 0 10px; border-radius:8px; background:rgba(255,255,255,.06); aspect-ratio:360/145; overflow:hidden; }
    .imap svg { position:absolute; inset:0; width:100%; height:100%; }
    .imap .ip { position:absolute; transform:translate(-50%,-50%); display:flex; }
    .imap .ip ha-icon { --mdc-icon-size:14px; color:#fff; filter:drop-shadow(0 0 2px #000) drop-shadow(0 0 1px #000); }
    .imap .il { position:absolute; transform:translate(7px,-50%); font-size:10px; line-height:12px; color:#fff; text-shadow:0 0 2px #000; font-style:normal; }
    .imap .ie { position:absolute; width:6px; height:6px; margin:-3px 0 0 -3px; border-radius:50%; background:${C.green}; }
    .imap .ie::after { content:''; position:absolute; inset:-3px; border-radius:50%; border:1.5px solid ${C.green}; animation:ipulse 2s ease-out infinite; }
    .r:not(.iopen) .imap .ie::after { animation:none; }
    @keyframes ipulse { 0% { transform:scale(.6); opacity:1; } 100% { transform:scale(3.2); opacity:0; } }

    @container (max-width: 400px) {
      .nm .sec { font-size:11px; }
      .tk { font-size:9px; }
      .cols { gap:12px; }
      .sx { font-size:11px; }
      .kg { font-size:9px; }
      .kg b { font-size:12px; }
      .kg .l { display:none; } .kg .s { display:inline; }
      .dot, .lg { display:none; } .dl2 { display:block; }
      .kh { font-size:9px; }
      .amap { flex-basis:128px; width:128px; } .am > div { gap:10px; } .alg { font-size:10px; } .alg > span:first-child { font-size:11px; }
      .iu, .iq { display:block; } .isep { display:none; }
    }
    @keyframes sunny { 70% { transform:rotate(360deg) scale(1); } 80% { transform:scale(1); } 90% { transform:scale(1.15); } 100% { transform:scale(1); } }
    .a-sunny { animation:sunny 1s ease-in-out infinite alternate; }
    @keyframes sparkle { 0%,69%,74%,79%,85% { clip-path:inset(0 0 0 0); } 70% { clip-path:polygon(0 100%,0 76%,75% 0,100% 0,100% 100%); } 75% { clip-path:polygon(0 100%,0 0,39% 0,100% 62%,100% 100%); } 80% { clip-path:polygon(0 100%,0 0,100% 0,100% 26%,25% 100%); } }
    @keyframes kadabra { 0%,80%,100% { transform:rotate(-10deg); } 70% { transform:rotate(10deg); } 75% { transform:rotate(5deg); } 80% { transform:rotate(15deg); } }
    @keyframes sockwave { 0%, 100% { transform:scaleX(1) skewY(0); } 25% { transform:scaleX(.86) skewY(-7deg); } 50% { transform:scaleX(1.07) skewY(3deg); } 75% { transform:scaleX(.9) skewY(-5deg); } }
    .a-sock { animation:sockwave .7s linear infinite; transform-origin:12% 30%; } .a-sock.fast { animation-duration:.45s; }
    @keyframes gusty { 0%,100% { transform:scaleX(1.2); } 30% { transform:scaleX(.9); } 45% { transform:scaleX(1.1); } 75% { transform:scaleX(.8); } }
    .a-gust { animation:gusty 1.6s ease-in-out infinite; transform-origin:15% 50%; } .a-gust.fast { animation-duration:.9s; }
    @keyframes cloudy { 0%,100% { transform:translateX(3px); } 30% { transform:translateX(-1px); } 45% { transform:translateX(1.5px); } 75% { transform:translateX(-3.2px); } }
    @keyframes rain { 0%,50%,100% { clip-path:inset(0 0 0 0); } 25% { clip-path:polygon(0 0,100% 0,100% 83%,54% 83%,62% 47%,47% 46%,38% 83%,0 83%); } 75% { clip-path:polygon(100% 2%,94% 91%,69% 70%,73% 61%,73% 50%,35% 44%,27% 63%,2% 76%,0 4%); } }
    .a-rain { animation:cloudy 10s ease-in-out infinite, rain 1s infinite; }
    @keyframes lightning { 10%,15% { clip-path:polygon(100% 2%,94% 91%,63% 70%,67% 56%,65% 45%,50% 44%,34% 70%,2% 76%,0 4%); transform:scale(1.1); } 10.1%,15.1% { clip-path:inset(0 0 0 0); transform:scale(1); } }
    .a-bolt { animation:cloudy 6s ease-in-out infinite, lightning 1.5s infinite; }
    @keyframes arrowUp { 0% { transform:translateY(6px); opacity:0; } 50% { opacity:1; } 100% { transform:translateY(0); opacity:1; } }
    @keyframes arrowDown { 0% { transform:translateY(-6px); opacity:0; } 50% { opacity:1; } 100% { transform:translateY(0); opacity:1; } }
    .a-up { animation:arrowUp 1.2s ease-in-out infinite; }
    .a-down { animation:arrowDown 1.2s ease-in-out infinite; }
    @keyframes focus { 50% { filter:blur(10px); } }
    .a-f2 { animation:focus 2s linear infinite alternate; }
    .a-f3 { animation:focus 3s linear infinite alternate; }
    .a-f4 { animation:focus 4s linear infinite alternate; }
  `;

  // DOM nur dort aendern, wo sich etwas geaendert hat (kein Neuaufbau -> kein Springen/Flackern)
  /* v2.63: animiertes SVG eingebettet (eigener Shadow-Root, IDs/Styles gekapselt); Abgleich laesst es unangetastet, solange src gleich bleibt */
  const SVGC = new Map();
  // Tendenz-Thermometer (15.12.2026): Saeule in der Farbe/Hoehe des Werts, Pfeile = Tendenz (hoch rot, runter blau, konstant weiss zur Seite)
  let thN = 0;
  const thermoSvg = (dir, col, fill) => {
    const id = 'th' + (++thN), y = (300 - Math.min(1, Math.max(0, fill)) * 150).toFixed(1), B = ['-1s', '-1.1s', '-1.2s'], ks = '.55, 0, .1, 1; .55, 0, .1, 1';
    const pc = dir === 'up' ? '#ff453a' : dir === 'down' ? '#0a84ff' : '#ffffff';
    const ch = B.map((b, n) => {
      const pts = dir === 'up' ? `326 ${281 - n * 27 + 22} 350 ${281 - n * 27} 374 ${281 - n * 27 + 22}` : dir === 'down' ? `326 ${237 + n * 27} 350 ${259 + n * 27} 374 ${237 + n * 27}` : `${340 + n * 27} 235 ${362 + n * 27} 259 ${340 + n * 27} 283`;
      const tv = dir === 'up' ? '0 30; 0 0; 0 -30' : dir === 'down' ? '0 -30; 0 0; 0 30' : '-20 0; 0 0; 20 0';
      return `<polyline points="${pts}" fill="none" stroke="${pc}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" opacity="0"><animateTransform attributeName="transform" type="translate" values="${tv}" begin="${b}" dur="3s" calcMode="spline" keySplines="${ks}" repeatCount="indefinite"/><animate attributeName="opacity" values="0; 1; 0" begin="${b}" dur="3s" calcMode="spline" keySplines="${ks}" repeatCount="indefinite"/></polyline>`;
    }).join('');
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><defs><linearGradient id="${id}a" x1="-7.17" y1="36.31" x2="116.44" y2="250.4" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#515a69" stop-opacity=".05"/><stop offset=".45" stop-color="#6b7280" stop-opacity=".05"/><stop offset="1" stop-color="#384354" stop-opacity=".1"/></linearGradient><linearGradient id="${id}b" x1="-8.67" y1="33.71" x2="117.94" y2="253" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#d4d7dd"/><stop offset=".45" stop-color="#d4d7dd"/><stop offset="1" stop-color="#bec1c6"/></linearGradient></defs>` +
      `<circle cx="256" cy="336" r="36" fill="${col}"/><path d="M256,${y}V336" fill="none" stroke="${col}" stroke-linecap="round" stroke-width="24"><animateTransform attributeName="transform" type="translate" values="0 0; 0 4; 0 0" dur="2s" calcMode="spline" keySplines=".42, 0, .58, 1; .42, 0, .58, 1" repeatCount="indefinite"/></path>` +
      `<path transform="translate(197 117)" d="M115,218.16C115,249.55,89.93,275,59,275S3,249.55,3,218.16a57,57,0,0,1,24-46.6V35.48a32,32,0,1,1,64,0V171.56A57,57,0,0,1,115,218.16ZM63,83H91M63,51H91M63,115H91" stroke-linecap="round" stroke-linejoin="round" stroke-width="6" fill="url(#${id}a)" stroke="url(#${id}b)"/>${ch}</svg>`;
  };
  const THDIR = { 'Steigend': 'up', 'Fallend': 'down', 'Konstant': 'flat' };
  // Aussentemperatur-Farben wie Grafik/Wetterkarte
  const TH = [[-5, [140, 52, 253]], [-2, [94, 92, 230]], [1, [10, 132, 255]], [6, [100, 210, 255]], [14, [48, 209, 88]], [19, [255, 214, 10]], [25, [255, 159, 10]], [30, [245, 99, 0]], [35, [255, 69, 58]]];
  const tcA = (v) => { if (v <= TH[0][0]) return `rgb(${TH[0][1]})`; for (let i = 1; i < TH.length; i++) if (v <= TH[i][0]) { const a = TH[i - 1], b = TH[i], f = (v - a[0]) / (b[0] - a[0]); return `rgb(${a[1].map((x, k) => Math.round(x + (b[1][k] - x) * f))})`; } return `rgb(${TH[TH.length - 1][1]})`; };
  // v2.76 (16.12.2026): Luftdrucktendenz mit denselben Pfeilen wie neben den Temperaturen (3 Winkel, Thermometer-Animation; stark = grosser Pfeil), Apple-Farben
  const pfeilSvg = (dir) => { const P = (d, k) => d === 'up' ? (y => `3 ${y + 5} 8 ${y} 13 ${y + 5}`)(17 - k * 5.5) : d === 'down' ? (y => `3 ${y} 8 ${y + 5} 13 ${y}`)(6 + k * 5.5) : (x => `${x} 9 ${x + 5} 14 ${x} 19`)(k * 5.5), c = dir === 'up' ? '#ff453a' : dir === 'down' ? '#0a84ff' : '#ffffff', mv = (a) => dir === 'up' ? `0 ${-a}` : dir === 'down' ? `0 ${a}` : `${a} 0`, ks = '.55, 0, .1, 1; .55, 0, .1, 1'; let s = '';
    ['-1s', '-1.1s', '-1.2s'].forEach((b, n) => { s += `<polyline points="${P(dir, n)}" fill="none" stroke="${c}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" opacity="0"><animateTransform attributeName="transform" type="translate" values="${mv(-5)}; 0 0; ${mv(5)}" begin="${b}" dur="2.4s" calcMode="spline" keySplines="${ks}" repeatCount="indefinite"/><animate attributeName="opacity" values="0; 1; 0" begin="${b}" dur="2.4s" calcMode="spline" keySplines="${ks}" repeatCount="indefinite"/></polyline>`; });
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-20 -10 56 48" overflow="visible">${s}</svg>`; };
  const bigPfeilSvg = (dir) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><polyline points="${dir === 'up' ? '32 44 32 20 26.21 26.89 32 20 37.78 26.89' : '32 20 32 44 26.21 37.11 32 44 37.78 37.11'}" fill="none" stroke="${dir === 'up' ? '#ff453a' : '#0a84ff'}" stroke-linecap="round" stroke-linejoin="round" stroke-width="3"><animateTransform attributeName="transform" type="translate" values="${dir === 'up' ? '0 -5; 0 -5; 0 -14; 0 -14' : '0 0; 0 0; 0 9; 0 9'}" dur="1.5s" keyTimes="0;0.5;0.9;1" repeatCount="indefinite"/><animate attributeName="opacity" values="0; 1; 1; 0; 0" dur="1.5s" keyTimes="0;0.3;0.8;0.9;1" repeatCount="indefinite"/></polyline></svg>`;
  const svgKey = (k, f) => { if (!SVGC.has(k)) SVGC.set(k, Promise.resolve(f())); return k; };
  const DRUCK_KONST = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g transform="rotate(90 256 256.5)"><path d="M293.51,213a7.67,7.67,0,0,1-5.31-2.09L256,180.24,223.8,210.91a7.76,7.76,0,0,1-10.6,0,6.9,6.9,0,0,1,0-10.1l37.5-35.72a7.76,7.76,0,0,1,10.6,0l37.5,35.72a6.9,6.9,0,0,1,0,10.1A7.66,7.66,0,0,1,293.51,213Z" fill="#ffffff" opacity="0"><animateTransform attributeName="transform" type="translate" values="0 30; 0 0; 0 -30" begin="-1.3s" dur="3s" calcMode="spline" keySplines=".55, 0, .1, 1; .55, 0, .1, 1" repeatCount="indefinite"/><animate attributeName="opacity" values="0; 1; 0" begin="-1.3s" dur="3s" calcMode="spline" keySplines=".55, 0, .1, 1; .55, 0, .1, 1" repeatCount="indefinite"/></path><path d="M293.51,258a7.67,7.67,0,0,1-5.31-2.09L256,225.24,223.8,255.91a7.76,7.76,0,0,1-10.6,0,6.9,6.9,0,0,1,0-10.1l37.5-35.72a7.76,7.76,0,0,1,10.6,0l37.5,35.72a6.9,6.9,0,0,1,0,10.1A7.66,7.66,0,0,1,293.51,258Z" fill="#ffffff" opacity="0"><animateTransform attributeName="transform" type="translate" values="0 30; 0 0; 0 -30" begin="-1.2s" dur="3s" calcMode="spline" keySplines=".55, 0, .1, 1; .55, 0, .1, 1" repeatCount="indefinite"/><animate attributeName="opacity" values="0; 1; 0" begin="-1.2s" dur="3s" calcMode="spline" keySplines=".55, 0, .1, 1; .55, 0, .1, 1" repeatCount="indefinite"/></path><path d="M293.51,303a7.67,7.67,0,0,1-5.31-2.09L256,270.24,223.8,300.91a7.76,7.76,0,0,1-10.6,0,6.9,6.9,0,0,1,0-10.1l37.5-35.72a7.76,7.76,0,0,1,10.6,0l37.5,35.72a6.9,6.9,0,0,1,0,10.1A7.66,7.66,0,0,1,293.51,303Z" fill="#ffffff" opacity="0"><animateTransform attributeName="transform" type="translate" values="0 30; 0 0; 0 -30" begin="-1.1s" dur="3s" calcMode="spline" keySplines=".55, 0, .1, 1; .55, 0, .1, 1" repeatCount="indefinite"/><animate attributeName="opacity" values="0; 1; 0" begin="-1.1s" dur="3s" calcMode="spline" keySplines=".55, 0, .1, 1; .55, 0, .1, 1" repeatCount="indefinite"/></path><path d="M293.51,348a7.67,7.67,0,0,1-5.31-2.09L256,315.24,223.8,345.91a7.76,7.76,0,0,1-10.6,0,6.9,6.9,0,0,1,0-10.1l37.5-35.72a7.76,7.76,0,0,1,10.6,0l37.5,35.72a6.9,6.9,0,0,1,0,10.1A7.66,7.66,0,0,1,293.51,348Z" fill="#ffffff" opacity="0"><animateTransform attributeName="transform" type="translate" values="0 30; 0 0; 0 -30" begin="-1.0s" dur="3s" calcMode="spline" keySplines=".55, 0, .1, 1; .55, 0, .1, 1" repeatCount="indefinite"/><animate attributeName="opacity" values="0; 1; 0" begin="-1.0s" dur="3s" calcMode="spline" keySplines=".55, 0, .1, 1; .55, 0, .1, 1" repeatCount="indefinite"/></path></g></svg>'; // wie wi_pressure-high/-low (4 Winkel, laufen nacheinander), weiss nach rechts
  if (!customElements.get('wsl-anim-svg')) customElements.define('wsl-anim-svg', class extends HTMLElement {
    static get observedAttributes() { return ['src']; }
    connectedCallback() { this._go(); }
    attributeChangedCallback() { if (this.isConnected) this._go(); }
    _go() {
      const src = this.getAttribute('src');
      if (!src || src === this._cur) return;
      this._cur = src;
      const r = this.shadowRoot || this.attachShadow({ mode: 'open' });
      const put = (t) => {
        if (this._cur !== src) return;
        r.innerHTML = '<style>:host{display:block}svg,img{width:100%;height:100%;display:block}</style>' + (t || '');
        if (!t) { const i = document.createElement('img'); i.src = src; i.alt = ''; r.appendChild(i); }
      };
      if (!/\.svg(\?|$)/i.test(src)) { put(''); return; }
      let pr = SVGC.get(src);
      if (!pr) {
        pr = fetch(src).then((x) => (x.ok ? x.text() : '')).then((t) => (/<svg[\s>]/i.test(t) && !/<script/i.test(t) ? t.replace(/<\?xml[^>]*>|<!DOCTYPE[^>]*>/gi, '') : '')).catch(() => '');
        SVGC.set(src, pr);
      }
      pr.then(put);
    }
  });

  const morph = (a, b) => {
    const an = Array.from(a.childNodes), bn = Array.from(b.childNodes);
    bn.forEach((y, i) => {
      const x = an[i];
      if (!x) { a.appendChild(y); return; }
      if (x.nodeType !== y.nodeType || x.nodeName !== y.nodeName) { a.replaceChild(y, x); return; }
      if (x.nodeType !== 1) { if (x.nodeValue !== y.nodeValue) x.nodeValue = y.nodeValue; return; }
      // Symbole mit geaenderter Farbe/Klasse komplett ersetzen, damit keine alte Farbe haengen bleibt
      if (x.localName === 'ha-icon' && (x.getAttribute('style') !== y.getAttribute('style') || x.getAttribute('class') !== y.getAttribute('class'))) { a.replaceChild(y, x); return; }
      if (!x.localName.includes('-')) Array.from(x.attributes).forEach((at) => { if (!y.hasAttribute(at.name)) x.removeAttribute(at.name); });
      Array.from(y.attributes).forEach((at) => { if (x.getAttribute(at.name) !== at.value) x.setAttribute(at.name, at.value); });
      morph(x, y);
    });
    for (let i = an.length - 1; i >= bn.length; i--) a.removeChild(an[i]);
  };
  const esc = (s) => String(s == null ? '' : s).replace(/[<>&"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
  const num = (v, d = 0) => { const n = parseFloat(v); return isNaN(n) ? d : n; };
  const fmt = (v, d = 1) => num(v).toFixed(d).replace('.', ',');
  const hhmm = (dt) => String(dt.getHours()).padStart(2, '0') + ':' + String(dt.getMinutes()).padStart(2, '0');
  // v2.53: Pollen-Symbole (fapro:*) als SVG-Maske aus /local/icons/pollen/ – hass-fontawesome nicht mehr noetig
  const ico = (icon, cls = '', col = '') => { if (/^(fapro|svg):/.test(String(icon))) { const n = String(icon), u = `url(/local/icons/${n.startsWith('fapro:') ? 'pollen/' + n.slice(6) : n.slice(4)}.svg) center/contain no-repeat`; return `<ha-icon${cls ? ` class="${cls}"` : ''} style="display:inline-block;flex:none;width:var(--mdc-icon-size,24px);height:var(--mdc-icon-size,24px);background:currentColor;-webkit-mask:${u};mask:${u};${col ? `color:${col};` : ''}"></ha-icon>`; } return `<ha-icon icon="${icon}"${cls ? ` class="${cls}"` : ''}${col ? ` style="color:${col}"` : ''}></ha-icon>`; };
  const rel = (d) => { if (!d) return ''; const m = Math.round((Date.now() - d) / 60000); return m < 1 ? 'Gerade eben' : m < 60 ? `Vor ${m} Minute${m === 1 ? '' : 'n'}` : m < 1440 ? `Vor ${Math.round(m / 60)} Stunde${Math.round(m / 60) === 1 ? '' : 'n'}` : `Vor ${Math.round(m / 1440)} Tag${Math.round(m / 1440) === 1 ? '' : 'en'}`; };

  class WetterstationListeCard extends HTMLElement {
    setConfig(c) {
      this._c = c || {};
      this._e = Object.assign({}, DEF, this._c.entities || {});
      this.toggleAttribute('kaesten', !!this._c.kaesten);
      this._sig = '';
      try { this._open = JSON.parse(localStorage.getItem('wslc-open') || 'null') || {}; } catch (e) { this._open = {}; }
      // letzte History-Werte sofort zeigen (kein Nachrutschen beim Laden), werden danach frisch geholt
      try { const h = JSON.parse(localStorage.getItem('wslc-hist') || 'null'); if (h && Date.now() - h.t < 1800000) { this._d3 = h.d3; this._p12 = h.p12; if (h.pm) this._pmax = { v: h.pm.v, t: new Date(h.pm.t) }; if (h.um) this._uvmax = { v: h.um.v, t: new Date(h.um.t) }; } } catch (e) {}
    }
    getCardSize() { return 14; }
    getGridOptions() { return { columns: 12, rows: 'auto' }; }
    connectedCallback() { this._iv = setInterval(() => { this._sig = ''; this._render(); }, 60000); this._iv2 = setInterval(() => this._issTick(), 2000); this._loadLand(); this._loadDE(); }
    disconnectedCallback() { clearInterval(this._iv); clearInterval(this._iv2); }
    set hass(h) { this._hass = h; this._hist(); this._rainHist(); this._loadAur(); this._render(); }

    _s(k) { const id = this._e[k]; return id ? this._hass.states[id] : undefined; }
    _v(k) { if (this._tv) { const A = { gust_p90: 'gust', wind_10: 'wind' }; if (k in this._tv) return this._tv[k] === 'now' ? new Date(Date.now() - 120000).toISOString() : String(this._tv[k]); if (A[k] && A[k] in this._tv) return String(this._tv[A[k]]); } const s = this._s(k); return s ? s.state : ''; }
    _a(k, a) { const s = this._s(k); return s && s.attributes ? s.attributes[a] : undefined; }
    _u(k) { return this._a(k, 'unit_of_measurement') || ''; }

    _render() {
      const H = this._hass; if (!H || !this._c) return;
      const ids = Object.values(this._e).filter(Boolean).concat(POLLEN.map((p) => p[0]));
      const sig = ids.map((id) => { const s = H.states[id]; return s ? s.state + '|' + (s.last_changed || '') : '-'; }).join(';') + '|' + new Date().getMinutes() + '|' + (this._wt || '');
      if (sig === this._sig) return;
      this._sig = sig;
      try {
        const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
        if (!root.querySelector('ha-card')) {
          root.innerHTML = `<style>${CSS}</style><ha-card></ha-card>`;
          root.querySelector('ha-card').addEventListener('click', (ev) => this._click(ev));
          { const hc = root.querySelector('ha-card');
            hc.addEventListener('pointerdown', (ev) => { if (ev.target.closest('.rbs')) { try { ev.target.closest('.rbs').setPointerCapture(ev.pointerId); } catch (e) {} this._rainScrub(ev); } });
            hc.addEventListener('pointermove', (ev) => { if (this._rbEl && (ev.buttons || ev.pointerType === 'mouse')) this._rainScrub(ev); else if (ev.pointerType === 'mouse' && ev.target.closest('.rbs')) this._rainScrub(ev); });
            ['pointerup', 'pointercancel'].forEach((n) => hc.addEventListener(n, (ev) => { if (this._rbEl) this._rainScrub(ev, true); }));
            hc.addEventListener('pointerleave', (ev) => { if (this._rbEl && ev.pointerType === 'mouse') this._rainScrub(ev, true); }); }
        }
        const html = this._html();
        if (html !== this._last) { const t = document.createElement('template'); t.innerHTML = html; const hc = root.querySelector('ha-card'), rz = window.__rolle ? window.__rolle(hc) : null; morph(hc, t.content); this._last = html; if (rz) rz(); }
      } catch (e) {
        console.error(TAG, e);
        (this.shadowRoot || this.attachShadow({ mode: 'open' })).innerHTML = `<ha-card style="padding:12px;color:#ff453a">${TAG} Fehler: ${esc(e && e.message || e)}</ha-card>`;
      }
    }

    _click(ev) {
      if (ev.target.closest('.rbs')) return;
      const tb = ev.target.closest('[data-wt]'); if (tb) { this._wt = tb.dataset.wt; this._tv = WTEST[this._wt] ? WTEST[this._wt][1] : null; this._sig = ''; this._render(); return; }
      const fh = ev.target.closest('.fh');
      if (fh) {
        const f = fh.parentElement; f.classList.toggle('closed');
        this._open[f.dataset.id] = f.classList.contains('closed') ? 'zu' : 'auf';
        try { localStorage.setItem('wslc-open', JSON.stringify(this._open)); } catch (e) {}
        return;
      }
      const ky = ev.target.closest('[data-sky]');
      if (ky && (this._astroErr || this._horErr) && ky.classList.contains('kopen') && ev.target.closest('.pm')) { this._astroErr = null; this._horErr = null; this._sig = ''; this._render(); return; }
      if (ky) { const o = ky.classList.contains('kopen'); ky.classList.toggle('kopen', !o); this._skyMan = !o; this._sig = ''; this._render(); return; }
      const su = ev.target.closest('[data-sun]');
      if (su) { const o = su.classList.contains('sopen'); su.classList.toggle('sopen', !o); this._sunMan = !o; this._sig = ''; this._render(); return; }
      const it = ev.target.closest('[data-iss]');
      if (it) { const o = it.classList.contains('iopen'); it.classList.toggle('iopen', !o); this._issMan = { open: !o, key: this._issKey(), soon: !!this._issSoon };
        try { localStorage.setItem('wslc-iss', JSON.stringify(this._issMan)); } catch (e) {} this._sig = ''; this._render(); return; }
      if (ev.target.closest('[data-aurcam]')) { const cam = this._e.aurora_camera; if (cam && this._hass.services.browser_mod) this._hass.callService('browser_mod', 'more_info', { entity: cam, large: false, ignore_popup_card: false }); else this._more(cam); return; }
      const ar = ev.target.closest('[data-aurora]');
      if (ar && this._de) { const o = ar.classList.contains('aopen'); ar.classList.toggle('aopen', !o); this._aurMan = { open: !o, auto: !!this._aurAuto };
        try { localStorage.setItem('wslc-aur', JSON.stringify(this._aurMan)); } catch (e) {} this._sig = ''; this._render(); return; }
      const t = ev.target.closest('[data-more],[data-aurora]'); if (!t) return;
      if (t.dataset.aurora) {
        const cam = this._e.aurora_camera;
        if (cam && this._hass.services.browser_mod) this._hass.callService('browser_mod', 'more_info', { entity: cam, large: false, ignore_popup_card: false });
        else this._more(this._e.aurora);
        return;
      }
      this._more(t.dataset.more);
    }
    _more(id) { if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); }

    /* Mini-Skala rechts: Wert oben, Stufenbalken darunter */
    _mini(valHtml, { min, max, zones, value, maxValue, activeOnly, ticks }) {
      const span = max - min, pct = (v) => Math.max(0, Math.min(100, (v - min) / span * 100)), pos = (v) => Math.max(1, Math.min(99, pct(v)));
      let prev = min;
      let p0 = min; const G = 'linear-gradient(90deg,' + zones.map((z) => { const a = (p0 - min) / span * 100, b = (Math.min(z.to, max) - min) / span * 100; p0 = z.to; return `${z.c} ${((a + b) / 2).toFixed(1)}%`; }).join(',') + ')';
      const gs = (s, w) => `background-image:${G};background-size:${(10000 / Math.max(w, 0.1)).toFixed(1)}% 100%;background-position:${w >= 99.9 ? 0 : (s / (100 - w) * 100).toFixed(2)}% 0`;
      const segs = zones.map((z, i) => {
        const w = (Math.min(z.to, max) - prev) / span * 100, s0 = (prev - min) / span * 100;
        const on = activeOnly ? (value >= prev && (value < z.to || i === zones.length - 1)) && activeOnly !== 'none' : (i === 0 || value > prev);
        prev = z.to;
        return `<div class="${on ? 'on' : ''}${activeOnly ? ' pz' : ''}" style="flex:0 0 calc(${w.toFixed(2)}% - 3px);${gs(s0, w)}"></div>`;
      }).join('');
      return `<div class="st">${valHtml}</div>` + this._bar(`${segs}${maxValue != null ? `<div class="mx" style="left:${pct(maxValue)}%"></div>` : ''}<i class="tri" style="left:${pos(value)}%"></i>`, ticks ? ticks.map(([v, t, col]) => [pct(v), t, col]) : null);
    }
    _bar(segHtml, ticks) {
      const two = ticks && ticks.some(([, t]) => String(t).includes('<br>'));
      const tk = ticks ? `<div class="tk${two ? ' two' : ''}">${ticks.map(([x, t, col]) => `<span style="${x >= 97 ? 'right:0;text-align:right' : `left:${x}%`};${col ? `color:${col}` : ''}">${t}</span>`).join('')}</div>` : '';
      return `<div class="bar"><div class="seg">${segHtml}</div>${tk}</div>`;
    }
    _row(ent, badge, name, right, extra = '') {
      const si = name.indexOf('<span class="sec">');
      if (si > 0 && ent !== 'iss' && right.startsWith('<div class="st"') && badge.startsWith('<ha-icon')) {
        const e = right.indexOf('</div>') + 6, sec = name.slice(si + 18, name.lastIndexOf('</span>'));
        name = name.slice(0, si); right = right.slice(0, e) + `<div class="sx">${sec}</div>` + right.slice(e);
      }
      const top = name.includes('class="sec"');
      return `<div class="r${top ? ' top' : ''}${top && badge.startsWith('<ha-icon') ? ' ti' : ''}" ${ent === 'aurora' ? 'data-aurora="1"' : ent === 'iss' ? 'data-iss="1"' : `data-more="${esc(ent)}"`}${extra}><div class="bd">${badge}</div><div class="nm">${name}</div>${right}</div>`;
    }
    _fold(id, label, rows, warn = '') {
      return `<div class="fold${this._open[id] === 'zu' ? ' closed' : ''}" data-id="${id}"><div class="fh"><span class="ft">${ico(({ himmel: 'mdi:theme-light-dark', klima: 'mdi:thermometer', niederschlag: 'mdi:weather-snowy-rainy', blitze: 'mdi:weather-lightning', wind: 'mdi:weather-windy' })[id] || 'mdi:circle-small')}</span><span class="lbl">${label}</span><span class="fx"><ha-icon class="fp" icon="mdi:plus-circle-outline"></ha-icon><ha-icon class="fm" icon="mdi:minus-circle-outline"></ha-icon></span></div>${warn ? warn.split('class="wn"').join('class="wn wh"') : ''}
        <div class="fb"><div class="fi">${rows}</div></div></div>`;
    }
    _ring(pct, color) {
      const r = 15.75, c = 2 * Math.PI * r;
      return `<svg width="38" height="38" viewBox="0 0 38 38" style="flex:0 0 38px"><circle cx="19" cy="19" r="${r}" fill="none" stroke="rgba(128,128,128,.3)" stroke-width="2.5"/>
        <circle cx="19" cy="19" r="${r}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="${c * Math.max(0, Math.min(100, pct)) / 100} ${c}" transform="rotate(-90 19 19)"/>
        <text x="19" y="22.5" text-anchor="middle" fill="var(--primary-text-color)" font-size="10" font-weight="600">${Math.round(pct)}%</text></svg>`;
    }
    // v2.30: Regen je Stunde der letzten 24 h aus dem Tageszaehler der Station (positive Zuwaechse je Stunde, Ruecksetzen um Mitternacht beachtet)
    async _rainHist() {
      const id = this._e.rain_day; if (!this._hass || !id || this._rhBusy || Date.now() - (this._rhAt || 0) < 300000) return;
      this._rhBusy = true; this._rhAt = Date.now();
      try {
        const h0 = new Date(); h0.setHours(0, 0, 0, 0); const start = +h0; // v2.35: nur heute ab 0 Uhr
        const r = await this._hass.callWS({ type: 'history/history_during_period', start_time: new Date(start - 3600000).toISOString(), entity_ids: [id], minimal_response: true, no_attributes: true, significant_changes_only: false });
        const rows = ((r && r[id]) || []).map((x) => [((x.lu || x.lc || 0) * 1000) || Date.parse(x.last_updated || x.last_changed), parseFloat(x.s != null ? x.s : x.state)]).filter((x) => !isNaN(x[1])).sort((a, b) => a[0] - b[0]);
        const v = new Array(24).fill(0); let prev = null;
        rows.forEach(([t, y]) => { if (prev != null) { const d = y >= prev ? y - prev : y; const k = Math.floor((t - start) / 3600000); if (k >= 0 && k < 24 && d > 0) v[k] += d; } prev = y; });
        this._rain = { start, v: v.map((x) => Math.round(x * 10) / 10) };
        try { localStorage.setItem('wslc-rain', JSON.stringify(this._rain)); } catch (e) {}
        this._sig = ''; this._render();
      } catch (e) { /* Verlauf nicht verfuegbar */ }
      this._rhBusy = false;
    }
    _rainBars() {
      if (!this._rain) { try { const c = JSON.parse(localStorage.getItem('wslc-rain') || 'null'); const m0 = new Date(); m0.setHours(0, 0, 0, 0); if (c && c.start === +m0) this._rain = c; } catch (e) {} }
      const R = this._rain; if (!R) return '';
      // v2.55: Tau-/Reif-Kippung (input_boolean.regen_tau_artefakt an) ist Tauwasser, kein Regen – blasser grauer Balken, Summe Regen 0
      const tauOn = this._v('rain_artefakt') === 'on';
      const tauW = String(this._v('rain_grund') || '').includes('Schnee') ? 'Schmelzwasser' : 'Tauwasser'; // v2.62
      const v = R.v, mx = Math.max(...v), sum = v.reduce((a, b) => a + b, 0), tot = tauOn ? 0 : sum, tau = tauOn ? Math.round(sum * 10) / 10 : 0, hh = (k) => new Date(R.start + k * 3600000).getHours();
      const im = v.indexOf(mx), sub = tauOn && mx > 0 ? `trocken · <span style="color:${C.gray3}">${tauW} ${fmt(tau)} mm um ${hh(im)} Uhr</span>` : mx > 0 ? `<span class="nw">max. <b style="color:${C.blue};font-weight:500">${fmt(mx)} mm</b> um ${hh(im)} Uhr</span>` : 'trocken';
      const korr = /^von Martin korrigiert/.test(String(this._v('rain_grund') || '')) && sum > 0 && sum <= 0.35 ? ` · <span style="color:${C.gray3}">von Martin korrigiert</span>` : ''; // v2.70
      const cur = Math.min(23, Math.floor((Date.now() - R.start) / 3600000));
      // v2.32: Achse links in mm (gerundeter Hoechstwert), Balken relativ dazu
      const top = [0.5, 1, 1.5, 2, 3, 4, 5, 6, 8, 10, 15, 20, 25, 30, 40, 50].find((t) => mx <= t) || Math.ceil(mx / 10) * 10, // v2.65: feinere Stufen, hoechster Balken fuellt die Hoehe fast aus
        yv = (y) => 50 - y / top * 48;
      const yax = `<div class="rby">${[top, top / 2, 0].map((y) => `<span style="top:${yv(y).toFixed(1)}px">${fmt(y)}</span>`).join('')}</div>` + [top, top / 2].map((y) => `<i class="rbg" style="top:${yv(y).toFixed(1)}px"></i>`).join('');
      const bars = v.map((x, k) => k > cur ? '<i class="dry" style="opacity:.25"></i>' : x > 0 ? `<i class="${tauOn ? 'tau' : 'on'}" style="height:${Math.max(3, x / top * 48).toFixed(1)}px"></i>` : '<i class="dry"></i>').join('');
      // v2.37: Jetzt-Markierung (gestrichelte Linie mit 'jetzt'), Achsenzahlen in der Naehe werden ausgeblendet
      const np = Math.max(0, Math.min(100, (Date.now() - R.start) / 86400000 * 100)), nb = np < 6 ? 'translateX(-2px)' : np > 94 ? 'translateX(calc(-100% + 2px))' : 'translateX(-50%)';
      const now = `<span class="rbn" style="left:${np.toFixed(2)}%"><b style="transform:${nb}">jetzt</b></span>`;
      const ax = [0, 6, 12, 18].map((k) => { const x = (k + 0.5) / 24 * 100; return `<span style="left:${x}%;transform:translateX(${k ? '-50%' : '0'})${Math.abs(x - np) < 7 ? ';opacity:0' : ''}">${hh(k)}${k ? '' : ' Uhr'}</span>`; }).join('') + `<span style="right:0${np > 93 ? ';opacity:0' : ''}">24</span>`;
      return { sub: sub + korr, tot, tau, html: `<div class="rbw"><div class="rbt"></div>${yax}<div class="rbs" data-rain="${R.start}|${v.join(',')}|${tauOn ? 'tau' : ''}">${bars}${now}<span class="rbl"></span></div><div class="rbx">${ax}</div></div>` };
    }
    // Tippen/Wischen ueber die Balken: Linie + Blase mit Uhrzeit und Menge (wie Energie-Kacheln)
    _rainScrub(ev, end) {
      const bs = ev.target.closest && ev.target.closest('.rbs'); const el = bs || this._rbEl; if (!el) return;
      const w = el.parentElement, tip = w.querySelector('.rbt'), ln = el.querySelector('.rbl'), bars = [...el.querySelectorAll('i')];
      if (end) { clearTimeout(this._rbT); this._rbT = setTimeout(() => { bars.forEach((b) => { b.style.opacity = ''; }); tip.style.opacity = 0; ln.style.opacity = 0; this._rbEl = null; }, 1500); return; }
      this._rbEl = el; clearTimeout(this._rbT);
      const [st, vs, tw] = el.dataset.rain.split('|'), v = vs.split(',').map(Number), r = el.getBoundingClientRect();
      const i = Math.max(0, Math.min(Math.min(23, Math.floor((Date.now() - +st) / 3600000)), Math.floor((ev.clientX - r.left) / r.width * 24))), h = new Date(+st + i * 3600000).getHours(), cx = (i + 0.5) / 24 * 100;
      bars.forEach((b, k) => { b.style.opacity = k === i ? '1' : '.45'; });
      ln.style.left = cx + '%'; ln.style.opacity = 1; tip.style.left = (30 + Math.max(44, Math.min(r.width - 44, cx / 100 * r.width))) + 'px'; tip.style.opacity = 1;
      tip.innerHTML = `<b>${String(h).padStart(2, '0')}–${String((h + 1) % 24).padStart(2, '0')} Uhr</b> · ${v[i] > 0 ? fmt(v[i]) + (tw === 'tau' ? ' mm ' + (String(this._v('rain_grund') || '').includes('Schnee') ? 'Schmelzwasser' : 'Tauwasser') : ' mm') : 'trocken'}`;
    }
    async _hist() {
      if (!this._hass || this._histBusy || Date.now() - (this._histAt || 0) < 600000) return;
      this._histBusy = true; this._histAt = Date.now();
      const ids = [this._e.temp_main, this._e.pressure, this._e.pegel, this._e.uv].filter(Boolean);
      const mid = new Date(); mid.setHours(0, 0, 0, 0);
      try {
        const r = await this._hass.callWS({ type: 'history/history_during_period', start_time: new Date(Math.min(mid, Date.now() - 12 * 3600000)).toISOString(),
          entity_ids: ids, minimal_response: true, no_attributes: true, significant_changes_only: false });
        const d = {};
        ids.forEach((id) => {
          const rows = ((r && r[id]) || []).map((x) => [x.lu * 1000, parseFloat(x.s)]).filter((x) => !isNaN(x[1]));
          const cur = parseFloat(this._hass.states[id] && this._hass.states[id].state);
          const h = id === this._e.pressure ? 3 : 1, cut = Date.now() - h * 3600000;
          let ref = null; rows.forEach(([t, v]) => { if (t <= cut || ref == null) ref = v; });
          if (ref != null && !isNaN(cur)) d[id] = { d: cur - ref, h };
          if (id === this._e.pressure && !isNaN(cur)) { const c12 = Date.now() - 12 * 3600000; let r12 = null; rows.forEach(([t, v]) => { if (t <= c12 || r12 == null) r12 = v; }); if (r12 != null) this._p12 = cur - r12; }
          if (id === this._e.pegel) {
            let mx = null, mt = null; rows.concat(isNaN(cur) ? [] : [[Date.now(), cur]]).forEach(([t, v]) => { if (t >= +mid && (mx == null || v > mx)) { mx = v; mt = t; } });
            if (mx != null) this._pmax = { v: mx, t: new Date(mt) };
          }
          if (id === this._e.uv) {
            // Tatsaechliches Tagesmaximum: hoechste Stufe, die mindestens 5 Minuten am Stueck gehalten wurde (kurze Spruenge bei Sonnenluecken zaehlen nicht)
            const seg = rows.filter(([t]) => t >= +mid - 86400000).map(([t, v], k, a) => [Math.max(t, +mid), k + 1 < a.length ? a[k + 1][0] : Date.now(), v]).filter(([a, b]) => b > a);
            let um = null;
            for (let L = 12; L >= 1 && !um; L--) {
              let st = null;
              for (const [a, b, v] of seg) { if (v >= L) { if (st == null) st = a; if (b - st >= 300000) { um = { v: L, t: new Date(st) }; break; } } else st = null; }
            }
            this._uvmax = um || { v: 0, t: null };
          }
        });
        this._d3 = d; this._sig = ''; this._render();
        try { localStorage.setItem('wslc-hist', JSON.stringify({ t: Date.now(), d3: d, p12: this._p12, pm: this._pmax ? { v: this._pmax.v, t: +this._pmax.t } : null, um: this._uvmax ? { v: this._uvmax.v, t: +this._uvmax.t } : null })); } catch (e) {}
      } catch (e) { /* History nicht verfuegbar */ }
      this._histBusy = false;
    }
    /* ---------- ISS-Weltkarte ---------- */
    async _loadLand() {
      if (this._land || this._landBusy) return;
      try { const c = localStorage.getItem('wslc-land1'); if (c) { this._setLand(JSON.parse(c)); return; } } catch (e) {}
      this._landBusy = true;
      try {
        const topo = await (await fetch('https://cdn.jsdelivr.net/npm/world-atlas@2/land-110m.json')).json();
        const { scale: k, translate: tr } = topo.transform;
        const arcs = topo.arcs.map((a) => { let x = 0, y = 0; return a.map(([dx, dy]) => { x += dx; y += dy; return [+(x * k[0] + tr[0]).toFixed(2), +(y * k[1] + tr[1]).toFixed(2)]; }); });
        const arc = (i) => (i >= 0 ? arcs[i] : arcs[~i].slice().reverse());
        const ring = (r) => r.reduce((pts, i, n) => pts.concat(n ? arc(i).slice(1) : arc(i)), []);
        const polys = [];
        (topo.objects.land.geometries || [topo.objects.land]).forEach((g) => { if (g.type === 'Polygon') polys.push(ring(g.arcs[0])); if (g.type === 'MultiPolygon') g.arcs.forEach((pp) => polys.push(ring(pp[0]))); });
        try { localStorage.setItem('wslc-land1', JSON.stringify(polys)); } catch (e) {}
        this._setLand(polys);
      } catch (e) { /* keine Karte verfuegbar */ }
      this._landBusy = false;
    }
    _setLand(polys) {
      this._land = polys;
      this._landPath = polys.map((r) => 'M' + r.map(([x, y]) => `${(x + 180).toFixed(1)},${(90 - y).toFixed(1)}`).join('L') + 'Z').join('');
      this._sig = ''; this._render();
    }
    _onLand(lon, lat) {
      return (this._land || []).some((r) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const [xi, yi] = r[i], [xj, yj] = r[j]; if ((yi > lat) !== (yj > lat) && lon < (xj - xi) * (lat - yi) / (yj - yi) + xi) c = !c; } return c; });
    }
    _region(lon, lat) {
      if (lat < -60) return this._onLand(lon, lat) ? 'der Antarktis' : 'dem Südpolarmeer';
      if (this._land && this._onLand(lon, lat)) {
        if (lon >= -170 && lon <= -50 && lat >= 7) return 'Nordamerika';
        if (lon >= -92 && lon <= -30 && lat < 13) return 'Südamerika';
        if (lon >= -25 && lon <= 45 && lat >= 36) return 'Europa';
        if (lon >= -20 && lon <= 52 && lat < 37) return 'Afrika';
        if (lon >= 110 && lon <= 180 && lat < -10) return 'Australien';
        return 'Asien';
      }
      if (lat > 66) return 'dem Nordpolarmeer';
      if (lat >= 30 && lat <= 46 && lon >= -5 && lon <= 36) return 'dem Mittelmeer';
      const atl = lat >= 10 ? (lon >= -100 && lon <= 0) || (lon > 0 && lon <= 20 && lat < 60) || (lon > -10 && lon <= 30 && lat >= 60) : lon >= -70 && lon <= 20;
      if (atl) return 'dem Atlantik';
      if (lon > 20 && lon <= 120 && lat < 30) return 'dem Indischen Ozean';
      return 'dem Pazifik';
    }
    /* ---------- Polarlicht-Deutschlandkarte (Daten: Theusner-Bild ueber camera.aurora_mtwetter_de) ---------- */
    // Kartenausschnitt (Grad) und Umrechnung in SVG-Koordinaten (laengentreu skaliert mit cos 51 Grad)
    static get AB() { return { lo0: 5.6, lo1: 15.3, la0: 47.2, la1: 55.1, k: 63 }; }
    async _loadDE() {
      if (this._de || this._deBusy) return;
      try { const c = localStorage.getItem('wslc-de1'); if (c) { this._de = JSON.parse(c); this._sig = ''; this._render(); return; } } catch (e) {}
      this._deBusy = true;
      try {
        const topo = await (await fetch('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-50m.json')).json();
        const { scale: k, translate: tr } = topo.transform, B = WetterstationListeCard.AB;
        const arcs = topo.arcs.map((a) => { let x = 0, y = 0; return a.map(([dx, dy]) => { x += dx; y += dy; return [+(x * k[0] + tr[0]).toFixed(3), +(y * k[1] + tr[1]).toFixed(3)]; }); });
        const arc = (i) => (i >= 0 ? arcs[i] : arcs[~i].slice().reverse());
        const ring = (r) => r.reduce((pts, i, n) => pts.concat(n ? arc(i).slice(1) : arc(i)), []);
        const near = (r) => r.some(([x, y]) => x > B.lo0 - 3 && x < B.lo1 + 3 && y > B.la0 - 3 && y < B.la1 + 3);
        const de = [], nb = [];
        topo.objects.countries.geometries.forEach((g) => {
          const polys = g.type === 'Polygon' ? [g.arcs] : g.type === 'MultiPolygon' ? g.arcs : [];
          polys.forEach((pp) => { const r = ring(pp[0]); if (!near(r)) return; (String(g.id) === '276' ? de : nb).push(r); });
        });
        this._de = { de, nb };
        try { localStorage.setItem('wslc-de1', JSON.stringify(this._de)); } catch (e) {}
        this._sig = ''; this._render();
      } catch (e) { /* keine Umrisse verfuegbar */ }
      this._deBusy = false;
    }
    // Theusner-Bild laden und je Kartenzelle die Helligkeitsklasse auslesen (0 keine, 1 fotografisch, 2 schwach, 3 deutlich, 4 hell)
    async _loadAur() {
      const s = this._s('aurora_camera'), url = s && s.attributes.entity_picture;
      if (!url || this._aurBusy || (this._aurUrl === url && Date.now() - (this._aurAt || 0) < 600000)) return;
      if (Date.now() - (this._aurAt || 0) < 240000 && this._aurGrid) return;
      this._aurBusy = true; this._aurUrl = url;
      try {
        const bmp = await createImageBitmap(await (await fetch(url)).blob());
        const cv = document.createElement('canvas'); cv.width = bmp.width; cv.height = bmp.height;
        const cx = cv.getContext('2d'); cx.drawImage(bmp, 0, 0);
        const W = bmp.width, H = bmp.height, px = cx.getImageData(0, 0, W, H).data, f = W / 768;
        const REF = [[248, 181, 0, 1], [120, 193, 33, 1], [255, 70, 0, 3], [132, 0, 71, 4], [248, 181, 0, 2]];
        // Theusner-Farben: gruen = fotografisch, gelb = schwach, orange = deutlich, weinrot = hell
        const CLS = [[120, 193, 33, 1], [248, 181, 0, 2], [255, 70, 0, 3], [132, 0, 71, 4]];
        const at = (x, y) => { x = Math.round(x * f); y = Math.round(y * f); if (x < 0 || y < 0 || x >= W || y >= H) return 0;
          if ((x < 152 * f && y < 342 * f) || y < 58 * f || y > 1012 * f) return 0;
          const i = (y * W + x) * 4, r = px[i], g = px[i + 1], b = px[i + 2]; if (Math.abs(r - g) < 14 && Math.abs(g - b) < 14) return 0;
          let best = 0, bd = 4000; CLS.forEach(([R, G, B2, c]) => { const d = (r - R) ** 2 + (g - G) ** 2 + (b - B2) ** 2; if (d < bd) { bd = d; best = c; } }); return best; };
        // Bild-Projektion (aus Grenzlinien eingemessen): x = 205 + (lon - 7,6) * 59,1 ; y = 443 + (52,5 - lat) * 98,4
        const ix = (lo) => 205 + (lo - 7.6) * 59.1, iy = (la) => 443 + (52.5 - la) * 98.4;
        const B = WetterstationListeCard.AB, GW = 97, GH = 132, grid = new Uint8Array(GW * GH);
        for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) {
          const lo = B.lo0 + (i + 0.5) / GW * (B.lo1 - B.lo0), la = B.la1 - (j + 0.5) / GH * (B.la1 - B.la0);
          const x = ix(lo), y = iy(la); let m = 0;
          for (let dy = -2; dy <= 2; dy += 2) for (let dx = -2; dx <= 2; dx += 2) { const c = at(x + dx, y + dy); if (c > m) m = c; }
          grid[j * GW + i] = m;
        }
        this._aurGrid = { grid, GW, GH }; this._aurAt = Date.now();
        const H2 = this._hass, el = H2.config && H2.config.latitude != null ? H2.config.latitude : 50.3, eo = H2.config && H2.config.longitude != null ? H2.config.longitude : 9.45;
        let me = 0; for (let dy = -3; dy <= 3; dy += 3) for (let dx = -3; dx <= 3; dx += 3) me = Math.max(me, at(ix(eo) + dx, iy(el) + dy));
        let top = 0; grid.forEach((c, n) => { if (c > top) { const i = n % GW, j = (n - i) / GW; if (this._inDE(B.lo0 + (i + 0.5) / GW * (B.lo1 - B.lo0), B.la1 - (j + 0.5) / GH * (B.la1 - B.la0))) top = c; } });
        this._aurElm = me; this._aurTop = top;
        // Farbflaeche als kleines Bild (wird in der Karte weich hochskaliert)
        const oc = document.createElement('canvas'); oc.width = GW; oc.height = GH; const o = oc.getContext('2d'), od = o.createImageData(GW, GH);
        const COL = [null, [255, 214, 10, 255], [48, 209, 88, 255], [191, 90, 242, 150], [191, 90, 242, 255]];
        grid.forEach((c, n) => { if (!c) return; const q = COL[c]; od.data.set(q, n * 4); });
        o.putImageData(od, 0, 0); this._aurImg = oc.toDataURL();
        this._sig = ''; this._render();
      } catch (e) { /* Bild nicht lesbar */ }
      this._aurBusy = false;
    }
    _inDE(lo, la) {
      return ((this._de && this._de.de) || []).some((r) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const [xi, yi] = r[i], [xj, yj] = r[j]; if ((yi > la) !== (yj > la) && lo < (xj - xi) * (la - yi) / (yj - yi) + xi) c = !c; } return c; });
    }
    _aurOpen() {
      const auto = (this._aurElm || 0) > 0;
      if (this._aurMan === undefined) this._aurMan = null; // nach dem Neuladen immer zu, ausser bei Polarlicht in Elm
      const m = this._aurMan; this._aurAuto = auto;
      // automatisch offen, sobald bei dir (Elm) laut Theusner etwas sichtbar ist, ausser du hast es in dieser Lage selbst zugeklappt
      if (auto) return m && m.auto ? m.open : true;
      return !!(m && !m.auto && m.open);
    }
    _aurMap() {
      if (!this._de) return '';
      const B = WetterstationListeCard.AB, X = (lo) => ((lo - B.lo0) * B.k).toFixed(1), Y = (la) => ((B.la1 - la) * 100).toFixed(1);
      const VW = Math.round((B.lo1 - B.lo0) * B.k), VH = Math.round((B.la1 - B.la0) * 100);
      const P = (r) => 'M' + r.map(([x, y]) => `${X(x)},${Y(y)}`).join('L') + 'Z';
      const de = this._de.de.map(P).join(''), nb = this._de.nb.map(P).join('');
      const H = this._hass, el = H.config && H.config.latitude != null ? H.config.latitude : 50.3, eo = H.config && H.config.longitude != null ? H.config.longitude : 9.45;
      const img = this._aurImg ? `<image href="${this._aurImg}" x="0" y="0" width="${VW}" height="${VH}" preserveAspectRatio="none"/>` : '';
      const NM = ['nicht sichtbar', 'fotografisch', 'schwach sichtbar', 'deutlich sichtbar', 'hell'], NC = ['', C.yellow, C.green, C.purple, C.purple];
      const me = this._aurElm || 0, t = this._aurAt ? hhmm(new Date(this._aurAt)) : '';
      return `<div class="am"><div><div class="amap" data-aurcam="1"><svg viewBox="0 0 ${VW} ${VH}">
        <defs><clipPath id="wdeclip"><path d="${de}"/></clipPath></defs>
        <path d="${nb}" fill="rgba(255,255,255,.05)" stroke="rgba(255,255,255,.18)" stroke-width="1" vector-effect="non-scaling-stroke"/>
        <g opacity=".1">${img}</g><g clip-path="url(#wdeclip)" opacity=".32">${img}</g>
        <path d="${de}" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="1" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>
        <i class="ie" style="left:${(X(eo) / VW * 100).toFixed(2)}%;top:${(Y(el) / VH * 100).toFixed(2)}%"></i><i class="il" style="left:${(X(eo) / VW * 100).toFixed(2)}%;top:${(Y(el) / VH * 100).toFixed(2)}%">Elm</i></div>
        <div class="alg"><span>Bei dir: <b style="color:${NC[me] || 'var(--primary-text-color)'}">${NM[me]}</b></span>
        <span class="nw"><i style="background:${C.yellow}"></i>fotografisch</span><span class="nw"><i style="background:${C.green}"></i>schwach</span><span class="nw"><i style="background:${C.purple};opacity:.6"></i>deutlich</span><span class="nw"><i style="background:${C.purple}"></i>hell</span>
        <span class="ast">Theusner${t ? ' · ' + t : ''}</span></div></div></div>`;
    }
    /* ---------- Sonnenbogen (aufklappbar unter 'Sonne') ---------- */
    _sunEl(ms) {
      const r = Math.PI / 180, H = this._hass, la = (H.config && H.config.latitude != null ? H.config.latitude : 50.3) * r, lo = H.config && H.config.longitude != null ? H.config.longitude : 9.45;
      const s = this._sun(ms);
      return Math.asin(Math.sin(la) * Math.sin(s.lat * r) + Math.cos(la) * Math.cos(s.lat * r) * Math.cos((lo - s.lon) * r)) / r;
    }
    _sunOpen() {
      if (this._sunMan === undefined) this._sunMan = false; // nach dem Neuladen immer zu
      return this._sunMan;
    }
    // Sonne natuerlich: weicher Lichthof, Farbe nach Sonnenhoehe (hoch weiss-gelb, goldene Stunde orange-rot, unter dem Horizont matt)
    _sunDot(x, y, el) {
      const t = Math.max(0, Math.min(1, (el + 2) / 14)); // 0 = am Horizont, 1 = ab ca. 12 Grad
      const mix = (a, b) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
      const core = el < -1 ? [150, 150, 160] : mix([255, 120, 60], [255, 248, 220]), mid = el < -1 ? [110, 110, 120] : mix([255, 69, 40], [255, 214, 10]);
      const rgb = (c, o = 1) => `rgba(${c[0]},${c[1]},${c[2]},${o})`, halo = el < -1 ? 0 : 0.75 - 0.2 * t, R = el < -1 ? 3.5 : 4.2;
      return `<defs><radialGradient id="wsunh"><stop offset="0" stop-color="${rgb(mid, halo)}"/><stop offset=".45" stop-color="${rgb(mid, halo * 0.35)}"/><stop offset="1" stop-color="${rgb(mid, 0)}"/></radialGradient>
        <radialGradient id="wsunc" cx=".4" cy=".38"><stop offset="0" stop-color="${rgb(core)}"/><stop offset=".7" stop-color="${rgb(mid)}"/><stop offset="1" stop-color="${rgb(mid, 0.9)}"/></radialGradient></defs>` +
        (halo ? `<circle class="wsg" cx="${x}" cy="${y}" r="${(R * 3.8).toFixed(1)}" fill="url(#wsunh)"/>` : '') + `<circle cx="${x}" cy="${y}" r="${R}" fill="url(#wsunc)"${el < -1 ? ' opacity=".6"' : ''}/>`;
    }
    // v2.58: Sonnenbahn auf dem Gelaende (gleiche Bergkante, Orte, Windraeder, Baeume, Turm, Kreuz wie 'Himmel'), Blick nach Sueden
    _sunArc() { return this._skyHtml('sun'); }
    // Tagesbahn der Sonne (alle 4 min), einmal je Tag berechnet
    _sunTrack(A, obs) {
      const m0 = new Date(); m0.setHours(0, 0, 0, 0); const t0 = +m0;
      if (this._sunTrk && this._sunTrk.t0 === t0) return this._sunTrk;
      const pts = []; for (let i = 0; i <= 360; i++) { const t = new Date(t0 + i * 240000), e = A.Equator('Sun', t, obs, true, true), h = A.Horizon(t, obs, e.ra, e.dec, 'normal'); pts.push({ t: +t, az: h.azimuth, el: h.altitude }); }
      this._sunTrk = { t0, pts }; return this._sunTrk;
    }
    /* ---------- Himmel ueber Elm (aufklappbar unter 'Mond'): Horizont aus Hoehendaten, Planeten, Mond, Grosser Wagen ---------- */
    static get SKY_MARKS() { return [
      { n: 'Ebertsberg', t: 'peak', lat: 50.36189, lon: 9.5689637 }, { n: 'Kohlewald', t: 'peak', lat: 50.3572083, lon: 9.5842084 },
      { n: 'Neuberg', t: 'peak', lat: 50.3506035, lon: 9.5889334 }, { n: 'Giebel', t: 'peak', lat: 50.3510537, lon: 9.5479394 },
      { n: 'Weinberg', t: 'peak', lat: 50.3537279, lon: 9.5448751 }, { n: 'Berghof', t: 'peak', lat: 50.3729703, lon: 9.5615709 },
      { n: 'Breites Feld', t: 'peak', lat: 50.3785, lon: 9.5620728 }, { n: 'Schlüchtern', t: 'pin', lat: 50.3480278, lon: 9.5250073 },
      { t: 'wind', lat: 50.3612398, lon: 9.5853037 }, { t: 'wind', lat: 50.3641666, lon: 9.5819463 }]; }
    _skyOpen() {
      if (this._skyMan === undefined) this._skyMan = false; // nach dem Neuladen immer zu
      return this._skyMan;
    }
    _loadAstro() {
      if (window.Astronomy || this._astroBusy || this._astroErr) return;
      this._astroBusy = true;
      const urls = ['https://cdn.jsdelivr.net/npm/astronomy-engine@2.1.19/astronomy.browser.min.js', 'https://cdn.jsdelivr.net/npm/astronomy-engine@2.1.19/astronomy.browser.js',
        'https://unpkg.com/astronomy-engine@2.1.19/astronomy.browser.min.js', 'https://cdn.jsdelivr.net/npm/astronomy-engine/astronomy.browser.js'];
      const tryN = (i) => {
        if (window.Astronomy) { this._astroBusy = false; this._sig = ''; this._render(); return; }
        if (i >= urls.length) { this._astroBusy = false; this._astroErr = 'Astronomie-Bibliothek nicht ladbar'; this._sig = ''; this._render(); return; }
        const sc = document.createElement('script'); sc.src = urls[i];
        sc.onload = () => tryN(window.Astronomy ? urls.length + 1 : i + 1); sc.onerror = () => tryN(i + 1);
        document.head.appendChild(sc);
      };
      tryN(0);
    }
    _dest(la, lo, az, d) {
      const r = Math.PI / 180, R = 6371000, p1 = la * r, dd = d / R;
      const p2 = Math.asin(Math.sin(p1) * Math.cos(dd) + Math.cos(p1) * Math.sin(dd) * Math.cos(az));
      return [p2 / r, lo + Math.atan2(Math.sin(az) * Math.sin(dd) * Math.cos(p1), Math.cos(dd) - Math.sin(p1) * Math.sin(p2)) / r];
    }
    _azDist(la, lo, la2, lo2) {
      const r = Math.PI / 180, dl = (lo2 - lo) * r, y = Math.sin(dl) * Math.cos(la2 * r), x = Math.cos(la * r) * Math.sin(la2 * r) - Math.sin(la * r) * Math.cos(la2 * r) * Math.cos(dl);
      const a = Math.sin((la2 - la) * r / 2) ** 2 + Math.cos(la * r) * Math.cos(la2 * r) * Math.sin(dl / 2) ** 2;
      return [((Math.atan2(y, x) / r) + 360) % 360, 12742000 * Math.asin(Math.sqrt(a))];
    }
    // Horizontlinie einmalig aus dem Copernicus-Hoehenmodell (Open-Meteo) berechnen und dauerhaft speichern
    async _loadHorizon() {
      if (this._hor || this._horBusy || this._horErr) return;
      const H = this._hass, la = H.config.latitude, lo = H.config.longitude, M = this._c.sky_marks || WetterstationListeCard.SKY_MARKS;
      const key = 'wslc-hor2:' + la.toFixed(4) + ',' + lo.toFixed(4) + ':' + M.length + ':' + M.reduce((t, m) => t + m.lat + m.lon, 0).toFixed(4);
      try { const c = localStorage.getItem(key); if (c) { this._hor = JSON.parse(c); this._sig = ''; this._render(); return; } } catch (e) {}
      this._horBusy = true;
      try {
        const D = [150, 300, 450, 600, 800, 1000, 1200, 1450, 1700, 2000, 2400, 2800, 3300, 4000, 5000, 6500, 8000, 10000, 13000], N = 180;
        const pts = [[la, lo]];
        for (let i = 0; i < N; i++) D.forEach((d) => pts.push(this._dest(la, lo, i * 2 * Math.PI / 180, d)));
        M.forEach((m) => pts.push([m.lat, m.lon]));
        // Zwischenstand merken: Open-Meteo erlaubt nur eine begrenzte Zahl Abrufe pro Minute -> bei Limit 1 Minute warten und weitermachen
        let el = [];
        try { const pc = JSON.parse(localStorage.getItem(key + ':part') || 'null'); if (pc && Array.isArray(pc)) el = pc; } catch (e) {}
        const wait = (ms) => new Promise((res) => setTimeout(res, ms));
        // je Paket zuerst die auf dem HA-Server vorgeladene Datei (/local/sky/elev_XX.json), erst wenn die fehlt/kaputt ist Open-Meteo
        const local = async (k) => { if (this._c.sky_no_local) return null; try { const r = await fetch(`/local/sky/elev_${String(k / 100).padStart(2, '0')}.json?v=2`, { cache: 'no-store' });
          const x = r.ok ? await r.json() : null; return x && Array.isArray(x.elevation) && x.elevation.length === Math.min(100, pts.length - k) ? x.elevation : null; } catch (e) { return null; } };
        el = el.slice(0, el.length - (el.length % 100));
        for (let k = el.length; k < pts.length; k += 100) {
          const lx = await local(k);
          if (lx) { el.push(...lx); try { localStorage.setItem(key + ':part', JSON.stringify(el)); } catch (e) {} this._horProg = { p: Math.round(el.length / pts.length * 100), pause: false }; continue; }
          const ch = pts.slice(k, k + 100);
          const u = `https://api.open-meteo.com/v1/elevation?latitude=${ch.map((q) => q[0].toFixed(4)).join(',')}&longitude=${ch.map((q) => q[1].toFixed(4)).join(',')}`;
          let j = null;
          for (let t = 0; t < 12 && !j; t++) {
            try { const r = await fetch(u); const x = await r.json(); if (x && x.elevation) j = x; else throw new Error((x && x.reason) || ('HTTP ' + r.status)); }
            catch (e) { this._horMsg = String(e && e.message || e); const lim = /limit|429/i.test(this._horMsg);
              this._horProg = { p: Math.round(k / pts.length * 100), pause: lim }; this._sig = ''; this._render(); await wait(lim ? 62000 : 2000 * (t + 1)); if (!lim && t >= 2) break; }
          }
          if (!j) throw new Error(this._horMsg || 'Hoehendaten');
          el.push(...j.elevation);
          try { localStorage.setItem(key + ':part', JSON.stringify(el)); } catch (e) {}
          this._horProg = { p: Math.round(el.length / pts.length * 100), pause: false }; this._sig = ''; this._render();
          await wait(700);
        }
        try { localStorage.removeItem(key + ':part'); } catch (e) {}
        const h0 = el[0] + (this._c.sky_eye_height != null ? this._c.sky_eye_height : 6), ang = (h, d) => Math.atan((h - h0 - d * d / 14700000) / d) * 180 / Math.PI;
        const near = [], far = []; let n = 1;
        for (let i = 0; i < N; i++) { let a1 = -3, a2 = -3; D.forEach((d) => { const a = ang(el[n++], d); if (d < 3000) a1 = Math.max(a1, a); else a2 = Math.max(a2, a); }); near.push(+a1.toFixed(2)); far.push(+a2.toFixed(2)); }
        const marks = M.map((m, i) => { const [az, d] = this._azDist(la, lo, m.lat, m.lon); return Object.assign({}, m, { az: +az.toFixed(1), d: Math.round(d), el: el[n + i] }); });
        this._hor = { h0, near, far, marks };
        try { localStorage.setItem(key, JSON.stringify(this._hor)); } catch (e) {}
        this._sig = ''; this._render();
      } catch (e) { this._horErr = 'Höhendaten nicht ladbar (' + (e && e.message || e) + ')'; this._sig = ''; this._render(); }
      this._horBusy = false;
    }
    _horAt(az, arr) {
      const a = arr || this._hor.near, f = (((az % 360) + 360) % 360) / 2, i = Math.floor(f) % a.length, j = (i + 1) % a.length;
      return a[i] + (a[j] - a[i]) * (f - Math.floor(f));
    }
    // v2.58: Himmel je Tagesphase getoent + Leuchten auf der Sonnenseite (Goldene Stunde warm, Abendrot rot/pink, Blaue Stunde tiefblau mit Venusguertel gegenueber)
    _sunSky(X, saz, el, W, hz, CK) {
      const f1 = (v) => v.toFixed(1), st = el >= 6 ? [['#3a6fd8', .3, 0], ['#8fb8ff', .12, 1]] : el >= -0.833 ? [['#3559b8', .3, 0], ['#d98a52', .2, .7], ['#ffb35c', .3, 1]]
        : el >= -4 ? [['#1e2f74', .4, 0], ['#8a4a8f', .24, .65], ['#ff7a45', .3, 1]] : el >= -6 ? [['#0e1a5c', .52, 0], ['#1f3fa8', .42, .7], ['#4a6fd8', .36, 1]] : [['#05081c', .3, 0], ['#101838', .2, 1]];
      let s = `<defs><linearGradient id="${CK}t" x1="0" y1="0" x2="0" y2="1">${st.map(([c, o, k]) => `<stop offset="${k}" stop-color="${c}" stop-opacity="${o}"/>`).join('')}</linearGradient></defs><rect width="${W}" height="${hz + 6}" fill="url(#${CK}t)" clip-path="url(#${CK})"/>`;
      if (el < 10 && el > -7) {
        const k = el >= 6 ? (10 - el) / 4 : el >= -4 ? 1 : (el + 7) / 3, ph = el >= -0.833 ? 0 : el >= -4 ? 1 : 2, sx = X(saz);
        const c1 = ['#ffb340', '#ff6a2b', '#ff6482'][ph], c2 = ['#ff8a3d', '#ff375f', '#7d5cff'][ph], R = ph === 2 ? 120 : 150;
        s += `<g clip-path="url(#${CK})"><defs><radialGradient id="${CK}l" gradientUnits="userSpaceOnUse" cx="${f1(sx)}" cy="${hz}" r="${R}" gradientTransform="translate(${f1(sx)} ${hz}) scale(1 .55) translate(${f1(-sx)} ${-hz})"><stop offset="0" stop-color="${c1}" stop-opacity="${(0.7 * k).toFixed(2)}"/><stop offset=".35" stop-color="${c2}" stop-opacity="${(0.34 * k).toFixed(2)}"/><stop offset="1" stop-color="${c2}" stop-opacity="0"/></radialGradient></defs><rect class="wsgl" width="${W}" height="${hz + 6}" fill="url(#${CK}l)"/>`;
        if (ph) { const ox = X((saz + 180) % 360), vy = hz - 22;
          s += `<defs><radialGradient id="${CK}v" gradientUnits="userSpaceOnUse" cx="${f1(ox)}" cy="${vy}" r="110" gradientTransform="translate(${f1(ox)} ${vy}) scale(1 .22) translate(${f1(-ox)} ${-vy})"><stop offset="0" stop-color="#ff8fb0" stop-opacity="${ph === 2 ? .5 : .32}"/><stop offset="1" stop-color="#ff8fb0" stop-opacity="0"/></radialGradient></defs><rect class="wsgv" width="${W}" height="${hz}" fill="url(#${CK}v)"/><rect y="${hz - 14}" width="${W}" height="20" fill="#2a3a78" opacity="${ph === 2 ? .35 : .18}"/>`; }
        s += '</g>';
      }
      return s;
    }
    // v2.58: Bahn, Stundenpunkte, Zeiten an der Bergkante, Sonne; darunter Zeitstrahl Morgens/Abends
    _sunOverlay(A, obs, X, Y, W, hz, CK, boxes, now, sH) {
      const f1 = (v) => v.toFixed(1), pts = this._sunTrack(A, obs).pts, T = (t) => hhmm(new Date(t)), nowT = +now;
      const cr = (fn, up) => { for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1], va = fn(a), vb = fn(b); if (up ? va < 0 && vb >= 0 : va >= 0 && vb < 0) { const k = va / (va - vb); return { t: a.t + k * (b.t - a.t), az: a.az + k * (b.az - a.az), el: a.el + k * (b.el - a.el) }; } } return null; };
      const at = (a, up) => cr((p) => p.el - a, up);
      const rise = at(-0.833, true), set = at(-0.833, false), g1 = at(6, true), g2 = at(6, false), b0 = at(-6, true), b1 = at(-4, true), b2 = at(-4, false), b3 = at(-6, false);
      if (!rise || !set) return { svg: '', tl: '' };
      const rU = cr((p) => p.el - this._horAt(p.az), true), rD = cr((p) => p.el - this._horAt(p.az), false), noon = pts.reduce((m, p) => (p.el > m.el ? p : m));
      const MK = this._hor.marks.filter((m) => m.n), nm = (az) => { const m = MK.reduce((b, q) => (Math.abs(((q.az - az + 540) % 360) - 180) < Math.abs(((b.az - az + 540) % 360) - 180) ? q : b)); return m.n; };
      const C2 = { y: C.yellow, o: C.orange, b: '#64a8ff' }, yN = Y(noon.el), yG = Y(6), yB = Y(-4), y6 = Y(-6), fr = (y) => Math.max(0, Math.min(1, (y - yN) / (y6 - yN))).toFixed(3);
      let s = `<defs><linearGradient id="${CK}a" gradientUnits="userSpaceOnUse" x1="0" y1="${f1(yN)}" x2="0" y2="${f1(y6)}"><stop offset="0" stop-color="${C2.y}"/><stop offset="${(fr(yG) * 0.92).toFixed(3)}" stop-color="${C2.y}"/><stop offset="${fr(yG)}" stop-color="${C2.o}"/><stop offset="${fr(yB)}" stop-color="${C2.o}"/><stop offset="1" stop-color="${C2.b}"/></linearGradient></defs>`;
      const sg = pts.filter((p) => p.el > -6.5), d = sg.map((p, i) => (i ? 'L' : 'M') + f1(X(p.az)) + ',' + f1(Y(p.el))).join('');
      s += `<path d="${d}" fill="none" stroke="rgba(255,255,255,.14)" stroke-width=".6" stroke-dasharray="1.4 2"/><path d="${d}" fill="none" stroke="url(#${CK}a)" stroke-opacity=".65" stroke-width=".9" stroke-linecap="round" stroke-linejoin="round" clip-path="url(#${CK})"/>`;
      const free = (cx, y, w) => { if (boxes.some((b) => Math.abs(b.x - cx) < (b.w + w) / 2 + 1 && Math.abs(b.y - y) < 8)) return false; boxes.push({ x: cx, y, w }); return true; };
      const tag = (p, col, dy, an) => { if (!p) return ''; const x = X(p.az), y = Y(p.el), w = 22, cx = x + (an === 'end' ? -14 : 14), dd = [dy, dy + 9, dy - 9, dy + 18].find((q) => free(cx, y + q - 2, w));
        return `<circle cx="${f1(x)}" cy="${f1(y)}" r="1.3" fill="${col}"/>` + (dd == null ? '' : `<text x="${f1(x + (an === 'end' ? -3 : 3))}" y="${f1(y + dd)}" class="skt" font-weight="600" fill="${col}" text-anchor="${an}">${T(p.t)}</text>`); };
      let lab = ''; const nx = X(noon.az), ny = yN - 8; free(nx, ny, 40); lab += `<text x="${f1(nx)}" y="${f1(ny)}" class="skt" font-weight="600" fill="rgba(235,235,245,.75)" text-anchor="middle">${T(noon.t)} · ${Math.round(noon.el)}°</text>`;
      lab += tag(rU, '#fff', -4, 'end') + tag(rD, '#fff', -4, 'start') + tag(g1, C2.o, 3, 'start') + tag(g2, C2.o, 3, 'end');
      for (let h = 0; h < 24; h++) { const p = pts[h * 15]; if (!p || p.el < this._horAt(p.az) + 1) continue; const x = X(p.az), y = Y(p.el);
        s += `<circle cx="${f1(x)}" cy="${f1(y)}" r=".7" fill="rgba(255,255,255,.4)"/>`; if (free(x, y - 5.5, 8)) lab += `<text x="${f1(x)}" y="${f1(y - 3.5)}" class="skt" fill="rgba(235,235,245,.42)" text-anchor="middle">${h}</text>`; }
      s += lab;
      // Sonne jetzt (hinter dem Berg blass)
      const el = sH.altitude; if (el > -7) { const x = X(sH.azimuth), y = Y(el); s += `<g${el > this._horAt(sH.azimuth) ? '' : ' opacity=".35"'}>${this._sunDot(f1(x), f1(y), el)}</g>`; }
      // Zeitstrahl
      const E = (p, col, txt) => (p ? { t: p.t, col, txt } : null);
      const mo = [E(b0, C2.b, 'Blaue Stunde'), E(b1, C2.o, 'Goldene Stunde'), E(rise, '#ff9f0a', 'Sonnenaufgang'), E(rU, '#fff', 'über ' + (rU ? nm(rU.az) : '')), E(g1, C2.y, 'Heller Tag')].filter(Boolean).sort((a, b) => a.t - b.t);
      const ab = [E(g2, C2.o, 'Goldene Stunde'), E(rD, '#fff', 'hinter ' + (rD ? nm(rD.az) : '')), E(set, '#ff6961', 'Untergang'), E(b2, C2.b, 'Blaue Stunde'), E(b3, '#8e8e93', 'Nacht')].filter(Boolean).sort((a, b) => a.t - b.t);
      const col = (ti, arr) => { let c = -1; if (arr.length && nowT >= arr[0].t && nowT <= arr[arr.length - 1].t + 3600000) arr.forEach((e, i) => { if (e.t <= nowT) c = i; });
        return `<div class="stc"><div class="sth">${ti}</div>${arr.map((e, i) => `<div class="ste${i === c ? ' on' : ''}"><b>${T(e.t)}</b><i style="background:${e.col}"></i><span>${esc(e.txt)}</span></div>`).join('')}</div>`; };
      const nxE = mo.concat(ab).find((e) => e.t > nowT), inn = (ms) => { const m = Math.round(ms / 60000); return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')} min`; };
      const tl = (nxE ? `<div class="snx">In <b>${inn(nxE.t - nowT)}</b><i style="background:${nxE.col}"></i><span style="color:${nxE.col}">${esc(nxE.txt)}</span></div>` : '') + `<div class="stl">${col('Morgens', mo)}${col('Abends', ab)}</div>`;
      return { svg: s, tl };
    }
    _skyHtml(mode) {
      const H = this._hass, A = window.Astronomy, SUN = mode === 'sun', WR = SUN ? 'sm' : 'pm', CK = SUN ? 'wssky' : 'wsky';
      if (SUN ? !this._sunOpen() && !this._sunHad : !this._skyOpen() && !this._skyHad) return `<div class="${WR}"><div></div></div>`;
      if (SUN) this._sunHad = true; else this._skyHad = true; this._loadAstro(); this._loadHorizon();
      if (!A || !this._hor) return `<div class="${WR}"><div><div class="skl">${this._astroErr || this._horErr ? esc([this._astroErr, this._horErr].filter(Boolean).join(' · ')) + ' – Tippen zum erneuten Versuch' : (this._horProg ? `Höhendaten werden geladen … ${this._horProg.p} %${this._horProg.pause ? ` (Pause: ${/hour/i.test(this._horMsg) ? 'Stundenlimit' : /day/i.test(this._horMsg) ? 'Tageslimit' : 'Minutenlimit'} von Open-Meteo)` : ''} – das passiert nur einmal` : 'Himmel wird berechnet …')}</div></div></div>`;
      const W = 320, HH = 140, hz = 100, CEN = SUN ? 180 : this._c.sky_center != null ? this._c.sky_center : 62;
      const X = (az) => ((az - CEN + 540) % 360) / 360 * W;
      const Y = SUN ? (al) => (al <= 0 ? hz - al * 4.3 : hz - 94 * (1 - Math.exp(-al / 22))) : (al) => (al <= 10 ? hz - al * 4 : hz - 40 - (Math.min(al, 85) - 10) * 0.76);
      // v2.12: Windraeder so weit auseinander, dass sich die Rotoren nicht beruehren (das rechte rueckt nach rechts)
      const WX = new Map(); { const rr = (m) => Math.max(3, Math.atan((this._c.sky_rotor || 75) / m.d) * 180 / Math.PI * 4);
        let pv = null; this._hor.marks.filter((m) => m.t === 'wind').map((m) => ({ m, x: X(m.az), r: rr(m) })).sort((a, b) => a.x - b.x)
          .forEach((q) => { if (pv) q.x = Math.max(q.x, pv.x + pv.r + q.r + 4); WX.set(q.m, q.x); pv = q; }); }
      // v2.13: Turmfuss steht auf der Bergkante (nicht davor); Nabe bleibt fast wo sie war (Turm hoechstens auf 75 % gekuerzt)
      const WY = (m, hubY, baseY) => { const x = WX.get(m), ry = Y(this._horAt(CEN - 180 + x / W * 360)), b = Math.min(baseY, ry), len = baseY - hubY;
        return { b, h: Math.min(hubY, b - len * 0.75) }; };
      if (!SUN) this._skyXY = { X, Y, W, HH };
      // v2.15: Fernmeldeturm am Breiten Feld – steht wie die Windraeder auf der Bergkante, Hoehe maszstabsgetreu (Standard 70 m)
      let TWR = null;
      { const tl = this._c.sky_tower || [50.3773939, 9.5605714], [taz, td] = this._azDist(H.config.latitude, H.config.longitude, tl[0], tl[1]);
        const gm = this._hor.marks.find((m) => m.n === 'Breites Feld') || this._hor.marks.find((m) => m.n === 'Berghof');
        if (gm && td > 200 && this._c.sky_tower !== false) { const dg = 180 / Math.PI, base = Math.atan((gm.el - this._hor.h0) / td) * dg, top = Math.atan((gm.el + (this._c.sky_tower_h || 70) - this._hor.h0) / td) * dg;
          const x = X(taz), b = Math.min(Y(base), Y(this._horAt(taz))), L = Math.max(11, (Y(base) - Y(top)) * (this._c.sky_tower_scale || 1.4)); TWR = { x, b, L }; } }
      // v2.22: Gipfelkreuz am Weinberg (8 m) – steht auf der Bergkante, leicht vergroessert damit es erkennbar ist
      let KRZ = null;
      if (this._c.sky_cross !== false) { const kl = this._c.sky_cross || [50.3622821, 9.5478081], [kaz, kd] = this._azDist(H.config.latitude, H.config.longitude, kl[0], kl[1]);
        if (kd > 100) { const x = X(kaz), b = Y(this._horAt(kaz)), L = Math.max(6, (Y(0) - Y(Math.atan((this._c.sky_cross_h || 8) / kd) * 180 / Math.PI)) * (this._c.sky_cross_scale || 2.6)); KRZ = { x, b, L, az: kaz }; } }
      const f1 = (v) => v.toFixed(1), now = new Date(), obs = new A.Observer(H.config.latitude, H.config.longitude, this._hor.h0);
      const hor = (body) => { const e = A.Equator(body, now, obs, true, true); return A.Horizon(now, obs, e.ra, e.dec, 'normal'); };
      const sH = hor('Sun'), sun = sH.altitude, night = sun < -6, dark = sun < -3;
      // Daemmerung wie ELMO-Karte: 0 bei Sonnenuntergang, 1 ab -10 Grad (Sterne/Planeten werden langsam kraeftiger)
      const dk = Math.max(0, Math.min(1, (-sun - 0.5) / 9.5));
      const DIR = ['N', 'NNO', 'NO', 'ONO', 'O', 'OSO', 'SO', 'SSO', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'], dir = (az) => DIR[Math.round(az / 22.5) % 16];
      const ridge = ['rgba(255,255,255,.07)', 'rgba(255,255,255,.14)', 'rgba(255,255,255,.45)'];

      const path = (arr) => { let d = ''; for (let i = 0; i <= W; i += 2) { const az = CEN - 180 + i / W * 360; d += (d ? 'L' : 'M') + i + ',' + f1(Y(this._horAt(az, arr))); } return d; };
      const near = path(this._hor.near);
      // Himmel oberhalb der Bergkante: Mond/Planeten/Sternschnuppen werden daran abgeschnitten (gehen hinter den Bergen auf)
      let s = `<svg class="skysvg" viewBox="0 0 ${W} ${HH}"><defs><clipPath id="${CK}"><path d="${near}L${W},0L0,0Z"/></clipPath></defs><rect width="${W}" height="${HH}" fill="rgba(255,255,255,.06)"/>`;
      // Abend-/Morgenglut am Horizont auf der Seite der Sonne (Sonne zwischen -6 und +6 Grad)
      const glut = SUN ? 0 : sun > -6 && sun < 6 ? 1 - Math.abs(sun) / 6 : 0;
      if (SUN) s += this._sunSky(X, sH.azimuth, sun, W, hz, CK);
      if (glut > 0) s += `<defs><radialGradient id="wglut" gradientUnits="userSpaceOnUse" cx="${f1(X(sH.azimuth))}" cy="${hz}" r="${W * 0.45}"><stop offset="0" stop-color="#ff9f0a" stop-opacity="${(0.42 * glut).toFixed(2)}"/><stop offset=".45" stop-color="#ff6482" stop-opacity="${(0.18 * glut).toFixed(2)}"/><stop offset="1" stop-color="#ff6482" stop-opacity="0"/></radialGradient></defs><rect width="${W}" height="${hz}" fill="url(#wglut)"/>`;
      // Sterne: ab Sonnenuntergang langsam heller, einige funkeln
      if (sun < (SUN ? -4 : -1.5)) for (let i = 0; i < 55; i++) s += `<circle${i % 5 === 0 ? ` class="wtw" style="animation-duration:${(3 + (i % 7) * 0.6).toFixed(1)}s;animation-delay:-${(i * 0.37 % 4).toFixed(2)}s"` : ''} cx="${f1((i * 73.3) % W)}" cy="${f1(4 + (i * 37.1) % (hz - 30))}" r="${i % 7 ? 0.4 : 0.65}" fill="#fff" opacity="${((i % 3 ? 0.2 : 0.4) * dk).toFixed(2)}"/>`;
      // Grosser Wagen (echte Sternpositionen)
      // Beschriftungen ohne Ueberlappung: oben, unten, weiter oben, weiter unten probieren
      const boxes = [];
      const TREES = { Kohlewald: [[-11.5, 'n', 29], [-8.6, 'k', 27], [-5.8, 'n', 33], [-3, 'n', 30], [-0.2, 'k', 28], [2.6, 'n', 35], [5.4, 'n', 31], [8.2, 'k', 27], [11, 'n', 29]],
        Ebertsberg: [[-3.2, 'e', 26, -0.4]] };
      // Hindernisse fuer Beschriftungen: Windraeder (Turm + Rotorkreis) und Baeume
      const obst = [];
      if (TWR) obst.push([TWR.x - TWR.L * 0.17, TWR.x + TWR.L * 0.17, TWR.b - TWR.L - 2, TWR.b]);
      if (KRZ) obst.push([KRZ.x - KRZ.L * 0.3, KRZ.x + KRZ.L * 0.3, KRZ.b - KRZ.L - 2, KRZ.b]);
      this._hor.marks.forEach((m) => {
        if (m.t === 'wind') { const hub = Math.atan((m.el + (this._c.sky_hub || 166) - this._hor.h0) / m.d) * 180 / Math.PI, base = Math.atan((m.el - this._hor.h0) / m.d) * 180 / Math.PI;
          const rot = Math.max(3, Math.atan((this._c.sky_rotor || 75) / m.d) * 180 / Math.PI * 4), x = WX.get(m), wy = WY(m, Y(hub), Y(base)); obst.push([x - rot - 1, x + rot + 1, wy.h - rot - 1, wy.b]); }
        (TREES[m.n] || []).forEach(([da, t, hm, dn]) => { const az = m.az + da, x = X(az), y = Y(this._horAt(az)) + 0.4 + (dn || 0), h = Math.max(4, Math.atan(hm / m.d) * 180 / Math.PI * 4.6) * (t === 'e' ? 1.25 : 1.45);
          obst.push([x - h * 0.6, x + h * 0.6, y - h - 1, y]); });
      });
      // v2.21: Beschriftung ohne Ueberlappung - ueber/unter dem Punkt, links/rechts daneben, weiter weg; gar kein Platz -> Name weglassen
      const lab = (x, y, r, txt, fill) => { const w = String(txt).length * 4.6 + 4;
        const c = [[x, y - r - 4, 'm'], [x, y + r + 9, 'm'], [x + r + 3, y + 2.5, 's'], [x - r - 3, y + 2.5, 'e'], [x, y - r - 13, 'm'], [x, y + r + 18, 'm'],
          [x + r + 3, y - 6.5, 's'], [x - r - 3, y - 6.5, 'e'], [x + r + 3, y + 11.5, 's'], [x - r - 3, y + 11.5, 'e'], [x, y - r - 22, 'm'], [x, y + r + 27, 'm']];
        const box = ([ax, t, an]) => { let xa = an === 's' ? 'start' : an === 'e' ? 'end' : 'middle'; if (xa === 'middle') xa = ax < w / 2 ? 'start' : ax > W - w / 2 ? 'end' : 'middle';
          const cx = xa === 'start' ? ax + w / 2 : xa === 'end' ? ax - w / 2 : ax; return { ax, t, xa, cx }; };
        const ok = ({ t, cx }) => t >= 8 && t <= HH - 14 && cx - w / 2 >= 1 && cx + w / 2 <= W - 1 && !boxes.some((b) => Math.abs(b.x - cx) < (b.w + w) / 2 && Math.abs(b.y - t) < 8.5) && !obst.some(([a0, a1, b0, b1]) => cx + w / 2 > a0 && cx - w / 2 < a1 && t > b0 && t - 6.5 < b1);
        const o = c.map(box).find(ok); if (!o) return '';
        boxes.push({ x: o.cx, y: o.t, w });
        return `<text x="${f1(o.ax)}" y="${f1(o.t)}" class="skt" fill="${fill}" text-anchor="${o.xa}">${txt}</text>`; };
      const BOD = [['Moon', 'Mond', '#d9d4c7', 0], ['Venus', 'Venus', '#fffbe6', 2.1], ['Jupiter', 'Jupiter', '#f5deb3', 2], ['Mars', 'Mars', '#ff6b4a', 1.5], ['Saturn', 'Saturn', '#e6c27a', 1.6], ['Mercury', 'Merkur', '#c7c7cc', 1.3]];
      const bodies = (SUN ? [] : BOD).map(([b, n, c, r]) => { const h = hor(b); const top = h.altitude > this._horAt(h.azimuth) + 0.3;
        return { b, n, c, r, az: h.azimuth, al: h.altitude, vis: top && (b === 'Moon' || sun < -4 || (b === 'Venus' && sun < -2)) }; });
      // v2.21: Punkte von Mond/Planeten als Hindernisse fuer alle Beschriftungen
      bodies.forEach((q) => { if (q.al < -6) return; const x = X(q.az), y = Y(q.al), rr = (q.b === 'Moon' ? 5 : q.r) + 1; if (y - rr < Y(this._horAt(q.az))) obst.push([x - rr, x + rr, y - rr, y + rr]); });
      // Feste Beschriftungen (Orte, Berge) zuerst vormerken, damit Planeten-/Sternnamen ihnen ausweichen und Bergnamen sich nicht ueberdecken
      const MT = this._c.sky_marks || WetterstationListeCard.SKY_MARKS, tOf = (m) => ((MT.find((x) => x.n && x.n === m.n) || m).t);
      const tw = (t) => String(t).length * 4.6 + 4, hit = (cx, y, w) => boxes.some((b) => Math.abs(b.x - cx) < (b.w + w) / 2 && Math.abs(b.y - y) < 8.5);
      const pins = []; this._hor.marks.filter((m) => tOf(m) === 'pin').sort((a, b) => a.az - b.az).forEach((m) => { const p = pins.find((q) => Math.abs(q.az - m.az) < 4); if (p) p.n += ' · ' + m.n; else pins.push({ az: m.az, n: m.n }); });
      let fixed = '';
      // Punkte von Mond/Planeten, damit Ortsnamen nicht darueber liegen
      const dots = bodies.filter((q) => q.al >= -6).map((q) => ({ x: X(q.az), y: Y(q.al), r: (q.b === 'Moon' ? 5 : q.r) + 1.5 })).filter((d) => d.y - d.r < Y(this._horAt((d.x / W * 360 + CEN - 180 + 360) % 360)));
      pins.forEach((q) => { const x = X(q.az), y = Y(this._horAt(q.az)), ix = Math.min(Math.max(x, 4), W - 4), w = q.n.length * 4.6;
        const free = (rt, ty) => { const x0 = rt ? ix + 5 : ix - 5 - w, x1 = x0 + w; return (rt ? ix < W - w - 6 : ix > w + 6) && !dots.some((d) => d.x + d.r > x0 - 4 && d.x - d.r < x1 && d.y + d.r > ty - 7 && d.y - d.r < ty + 1.5); };
        let right = ix < W - w - 10, ty = y - 2.5;
        const opt = [[right, y - 2.5], [!right, y - 2.5], [right, y - 11.5], [!right, y - 11.5]].find(([rt, t]) => free(rt, t)); if (opt) { right = opt[0]; ty = opt[1]; }
        boxes.push({ x: right ? ix + w / 2 : ix - 5 - w / 2, y: ty, w: w + 10 });
        fixed += `<text x="${f1(right ? ix + 5 : ix - 5)}" y="${f1(ty)}" class="skt" fill="rgba(235,235,245,.75)" text-anchor="${right ? 'start' : 'end'}">${esc(q.n)}</text>`; });
      const pk0 = []; this._hor.marks.filter((m) => tOf(m) === 'peak').map((m) => (KRZ && m.n === 'Weinberg' ? Object.assign({}, m, { az: KRZ.az }) : m)).sort((a, b) => a.az - b.az).forEach((m) => { const p = pk0.find((q) => Math.abs(q.az - m.az) < 4); if (p) p.n += ' · ' + m.n; else pk0.push({ az: m.az, n: m.n }); });
      const yUnder = (az, txt) => { const hw = (String(txt).length * 4.6 / 2 + 2) * 360 / W; let m = 0; for (let d = -hw; d <= hw; d += 1) m = Math.max(m, Y(this._horAt(az + d))); return m + 8.5; };
      pk0.map((m) => ({ x: X(m.az), y: yUnder(m.az, m.n), n: m.n })).sort((a, b) => a.x - b.x).forEach((q) => { const w = tw(q.n), an = q.x < w / 2 + 2 ? 'start' : q.x > W - w / 2 - 2 ? 'end' : 'middle', cx = an === 'start' ? q.x + w / 2 : an === 'end' ? q.x - w / 2 : q.x;
        let ty = q.y; for (let k = 0; k < 4 && hit(cx, ty, w); k++) ty += 9; boxes.push({ x: cx, y: ty, w });
        fixed += `<text x="${f1(q.x)}" y="${f1(ty)}" class="skt" fill="rgba(235,235,245,.55)" text-anchor="${an}">${esc(q.n)}</text>`; });
      let uma = null;
      if (night && !SUN) {
        const S = [[11.0621, 61.751, 1.8], [11.0307, 56.382, 2.4], [11.8972, 53.695, 2.4], [12.2571, 57.033, 3.3], [12.9005, 55.960, 1.8], [13.3988, 54.925, 2.2], [13.7923, 49.313, 1.9], [13.4204, 54.988, 4.0]]
          .map(([ra, de, m]) => { const h = A.Horizon(now, obs, ra, de, 'normal'); return { x: X(h.azimuth), y: Y(h.altitude), al: h.altitude, az: h.azimuth, r: Math.max(0.35, 1.05 - 0.2 * m) }; });
        // Panorama-Verzerrung (hoch am Himmel wird die Breite stark gedehnt) vermeiden: Form ueber eine lokale Projektion um die Mitte zeichnen
        { const rd = Math.PI / 180, vec = (az, al) => [Math.cos(al * rd) * Math.sin(az * rd), Math.cos(al * rd) * Math.cos(az * rd), Math.sin(al * rd)], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
          const vs = S.slice(0, 7).map((q) => vec(q.az, q.al)), m = [0, 1, 2].map((i) => vs.reduce((t, v) => t + v[i], 0)), ml = Math.hypot(...m), c = m.map((x) => x / ml);
          const caz = Math.atan2(c[0], c[1]) / rd, cal = Math.asin(c[2]) / rd, e = [Math.cos(caz * rd), -Math.sin(caz * rd), 0], nv = [-Math.sin(cal * rd) * Math.sin(caz * rd), -Math.sin(cal * rd) * Math.cos(caz * rd), Math.cos(cal * rd)];
          const cx0 = X(caz), cy0 = Y(cal), k = 0.85 / rd;
          S.forEach((q) => { const v = vec(q.az, q.al), d = dot(v, c) || 1; q.x = cx0 + dot(v, e) / d * k; q.y = cy0 - dot(v, nv) / d * k; }); }
        if (S.some((q) => q.al > 0)) {
          [[0, 1], [1, 2], [2, 3], [3, 0], [3, 4], [4, 5], [5, 6]].forEach(([a, b]) => { if (Math.abs(S[a].x - S[b].x) < W / 2) s += `<line x1="${f1(S[a].x)}" y1="${f1(S[a].y)}" x2="${f1(S[b].x)}" y2="${f1(S[b].y)}" stroke="rgba(255,255,255,.25)" stroke-width=".6"/>`; });
          // feine Sterne, die leicht funkeln (jeder im eigenen Takt)
          S.forEach((q, k) => { s += `<circle class="wtw" style="animation-duration:${(3.2 + k * 0.55).toFixed(2)}s;animation-delay:-${(k * 0.83).toFixed(2)}s" cx="${f1(q.x)}" cy="${f1(q.y)}" r="${q.r.toFixed(2)}" fill="#fff" opacity="${(0.9 * Math.max(0.4, dk)).toFixed(2)}"/>`; });
          // Beschriftung neben das Sternbild (nicht darauf): rechts, links, darunter oder darueber - was frei ist und im Bild bleibt
          { const P7 = S.slice(0, 7), x0 = Math.min(...P7.map((q) => q.x)) - 1.5, x1 = Math.max(...P7.map((q) => q.x)) + 1.5, y0 = Math.min(...P7.map((q) => q.y)) - 1.5, y1 = Math.max(...P7.map((q) => q.y)) + 1.5;
            obst.push([x0, x1, y0, y1]); const txt = 'Großer Wagen', w = txt.length * 4.6 + 4, ym = (y0 + y1) / 2 + 2.5;
            const opts = [[x1 + 3, ym, 'start'], [x0 - 3, ym, 'end'], [(x0 + x1) / 2, y1 + 8, 'middle'], [(x0 + x1) / 2, y0 - 3, 'middle'], [x1 + 3, ym + 9, 'start'], [x0 - 3, ym + 9, 'end'], [x1 + 3, ym - 9, 'start'], [x0 - 3, ym - 9, 'end'], [(x0 + x1) / 2, y1 + 17, 'middle'], [(x0 + x1) / 2, y0 - 12, 'middle']];
            const fits = ([x, y, an]) => { const cx = an === 'start' ? x + w / 2 : an === 'end' ? x - w / 2 : x; return cx - w / 2 >= 2 && cx + w / 2 <= W - 2 && y >= 8 && y <= HH - 14 && !obst.some(([a0, a1, b0, b1]) => cx + w / 2 > a0 && cx - w / 2 < a1 && y > b0 && y - 6.5 < b1) && !boxes.some((bx) => Math.abs(bx.x - cx) < (bx.w + w) / 2 && Math.abs(bx.y - y) < 8.5); };
            const o = opts.find(fits);
            if (o) { boxes.push({ x: o[2] === 'start' ? o[0] + w / 2 : o[2] === 'end' ? o[0] - w / 2 : o[0], y: o[1], w });
              s += `<text x="${f1(o[0])}" y="${f1(o[1])}" class="skt" fill="rgba(235,235,245,.5)" text-anchor="${o[2]}">${txt}</text>`; } }
          const al = S.slice(0, 7).map((q) => q.al); uma = { az: S[3].az, lo: Math.round(Math.min(...al)), hi: Math.round(Math.max(...al)) };
        }
      }
      // Sirius (hellster Fixstern) und Radiant aktiver Meteorstroeme
      let sir = null;
      if (night && !SUN) { const h = A.Horizon(now, obs, 6.7525, -16.716, 'normal'); if (h.altitude > this._horAt(h.azimuth) + 0.3) { sir = { az: h.azimuth, al: h.altitude };
        // Sirius funkelt ruhig: langsames sanftes Flackern, ab und zu kurz blau und rot; feine Lichtstrahlen
        const sx = f1(X(h.azimuth)), sy = f1(Y(h.altitude));
        s += `<g class="wsir" style="transform-origin:${sx}px ${sy}px"><g transform="translate(${sx},${sy})"><circle r="4.2" fill="url(#wsirh)"/>` +
          `<path d="M-4.6,0H4.6M0,-4.6V4.6" stroke="#eef4ff" stroke-width=".35" stroke-linecap="round" opacity=".75"/><path d="M-2.2,-2.2L2.2,2.2M-2.2,2.2L2.2,-2.2" stroke="#eef4ff" stroke-width=".25" stroke-linecap="round" opacity=".45"/>` +
          `<circle class="wsic" r="1.25" fill="#f4f8ff"/></g></g><defs><radialGradient id="wsirh"><stop offset="0" stop-color="#cfe0ff" stop-opacity=".55"/><stop offset=".4" stop-color="#cfe0ff" stop-opacity=".18"/><stop offset="1" stop-color="#cfe0ff" stop-opacity="0"/></radialGradient></defs>` + lab(X(h.azimuth), Y(h.altitude), 1.6, 'Sirius', 'rgba(219,233,255,.85)'); } }
      const MET = [['Quadrantiden', 1, 3, -3, 9, 15.3, 49, 110], ['Lyriden', 4, 22, -8, 3, 18.1, 34, 18], ['Eta-Aquariiden', 5, 6, -16, 22, 22.5, -1, 50], ['Perseiden', 8, 12, -25, 12, 3.2, 58, 100],
        ['Draconiden', 10, 8, -2, 2, 17.5, 54, 10], ['Orioniden', 10, 21, -19, 16, 6.3, 16, 20], ['Leoniden', 11, 17, -11, 13, 10.2, 22, 15], ['Geminiden', 12, 14, -10, 6, 7.5, 32, 150], ['Ursiden', 12, 22, -5, 4, 14.5, 75, 10]];
      let met = null;
      MET.forEach(([n, mo, dy, a, b, ra, de, zhr]) => { [now.getFullYear() - 1, now.getFullYear(), now.getFullYear() + 1].forEach((yr) => { const pk = new Date(yr, mo - 1, dy, 12); const dd = (now - pk) / 86400000;
        if ((dd >= a && dd <= b) || (dd < 0 && dd >= -10)) { if (!met || Math.abs(dd) < Math.abs(met.dd)) met = { n, pk, dd, ra, de, zhr, act: dd >= a && dd <= b }; } }); });
      // Sternschnuppen: weisse Leuchtspuren, die vom (unsichtbaren) Radianten wegfliegen; Anzahl nach Rate und Naehe zum Hoehepunkt
      if (met && night && met.act && !SUN) { const h = A.Horizon(now, obs, met.ra, met.de, 'normal'); met.az = h.azimuth; met.al = h.altitude;
        if (h.altitude > 0) { const rx = X(h.azimuth), ry = Y(h.altitude), n = Math.max(1, Math.min(6, Math.round(met.zhr * Math.exp(-((met.dd / 3) ** 2)) / 20)));
          let g = '';
          // ueber den ganzen Himmel verteilt (auch weit oben), seitlich vom Radianten weg und leicht abwaerts (nie nach oben); Orte wechseln alle 10 Minuten
          const seed = Math.floor(Date.now() / 600000) % 997;
          for (let i = 0, k = 0; i < n && k < 60; k++) { const u = ((k + 1) * 0.6180339 + seed * 0.3713) % 1, v = ((k + 1) * 0.4142135 + seed * 0.2871) % 1;
            const x1 = 8 + u * (W - 16), y1 = 5 + v * (hz - 30), th = (x1 >= rx ? 0 : Math.PI) + (x1 >= rx ? 1 : -1) * (0.18 + ((k * 0.37) % 1) * 0.3), ln = 24 + (k * 7) % 14;
            const x2 = x1 + ln * Math.cos(th), y2 = y1 + ln * Math.sin(th);
            if (Math.min(x1, x2) < 6 || Math.max(x1, x2) > W - 6 || Math.min(y1, y2) < 4 || Math.hypot(x1 - rx, y1 - ry) < 10) continue;
            const ridgeY = Y(this._horAt(CEN - 180 + x2 / W * 360)); if (y2 > ridgeY - 6) continue; i++;
            g += `<line class="wmt" pathLength="1" x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="url(#wmg${i})" style="animation-duration:${(7 + i * 2.3).toFixed(1)}s;animation-delay:${(i * 1.9).toFixed(1)}s"/>` +
              `<linearGradient id="wmg${i}" gradientUnits="userSpaceOnUse" x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff"/></linearGradient>`; }
          s += `<g clip-path="url(#${CK})">${g}</g>`; } }
      // Planeten und Mond
      const mPic = this._a('moon_phase_text', 'entity_picture');
      bodies.forEach((q) => {
        if (q.al < -6) return; const x = X(q.az), y = Y(q.al), rr = q.b === 'Moon' ? 5 : q.r, up = y - rr < Y(this._horAt(q.az)) - 0.5;
        if (!up) return; // ganz hinter dem Berg: nichts zeichnen
        if (q.b === 'Moon') { s += `<g clip-path="url(#${CK})">${mPic ? `<image href="${esc(mPic)}" x="${f1(x - 5)}" y="${f1(y - 5)}" width="10" height="10"/>` : `<circle cx="${f1(x)}" cy="${f1(y)}" r="4.5" fill="${q.c}"/>`}</g>`; s += lab(x, y, 5, 'Mond', 'rgba(235,235,245,.75)'); return; }
        // sichtbare Planeten leuchten: weicher Lichthof in Planetenfarbe, der sanft schimmert (wird mit der Dunkelheit kraeftiger)
        const gl = q.vis ? Math.max(0.35, dk) : 0, gid = 'wpg' + q.b;
        s += `<g clip-path="url(#${CK})">` + (gl ? `<defs><radialGradient id="${gid}"><stop offset="0" stop-color="${q.c}" stop-opacity="${(0.75 * gl).toFixed(2)}"/><stop offset=".35" stop-color="${q.c}" stop-opacity="${(0.28 * gl).toFixed(2)}"/><stop offset="1" stop-color="${q.c}" stop-opacity="0"/></radialGradient></defs>` +
          `<circle class="wpg" style="animation-delay:-${(q.r * 1.7).toFixed(1)}s" cx="${f1(x)}" cy="${f1(y)}" r="${(q.r * 3.4).toFixed(1)}" fill="url(#${gid})"/>` : '') +
          `<circle cx="${f1(x)}" cy="${f1(y)}" r="${q.r}" fill="${q.c}" opacity="${q.vis ? 1 : 0.35}"/>` + (gl ? `<circle cx="${f1(x - q.r * 0.25)}" cy="${f1(y - q.r * 0.25)}" r="${(q.r * 0.45).toFixed(2)}" fill="#fff" opacity=".7"/>` : '') + '</g>' +
          lab(x, y, q.r, q.n, q.vis ? '#fff' : 'rgba(235,235,245,.45)');
      });
      // Windraeder (hinter der vorderen Bergkante), Drehzahl nach Wind
      const ws = num(this._v('wind'));
      // Drehzahl in wenigen Stufen und hoechstens alle 10 Minuten aendern (jede Aenderung der Dauer laesst den Rotor springen)
      { const st = ws < 3 ? 12 : ws < 10 ? 8 : ws < 20 ? 6 : ws < 30 ? 4.5 : ws < 45 ? 3 : 2;
        if (!this._spin || (st !== this._spin.d && Date.now() - this._spin.t > 600000)) this._spin = { d: st, t: Date.now() }; }
      const spin = `animation-duration:${this._spin.d}s`;
      const tcol = 'rgba(255,255,255,.55)';
      
      const wpos = [];
      this._hor.marks.filter((m) => m.t === 'wind').forEach((m, k) => {
        const hub = Math.atan((m.el + (this._c.sky_hub || 166) - this._hor.h0) / m.d) * 180 / Math.PI, base = Math.atan((m.el - this._hor.h0) / m.d) * 180 / Math.PI;
        const rot = Math.max(3, Math.atan((this._c.sky_rotor || 75) / m.d) * 180 / Math.PI * 4), wy = WY(m, Y(hub), Y(base)), x = WX.get(m), yh = wy.h; wpos.push({ x, yh, r: rot, base: wy.b });
        s += `<line x1="${f1(x)}" x2="${f1(x)}" y1="${f1(wy.b)}" y2="${f1(yh)}" stroke="${tcol}" stroke-width="1"/><g class="wtr" style="${spin};animation-delay:-${k * 0.7}s;transform-origin:${f1(x)}px ${f1(yh)}px"><g transform="translate(${f1(x)},${f1(yh)})">${[0, 120, 240].map((d) => `<line x1="0" y1="0" x2="0" y2="-${rot.toFixed(1)}" stroke="${tcol}" stroke-width="1.1" stroke-linecap="round" transform="rotate(${d})"/>`).join('')}</g></g><circle cx="${f1(x)}" cy="${f1(yh)}" r="1" fill="${tcol}"/>` +
          (true ? `<g class="wbl"><circle cx="${f1(x)}" cy="${f1(yh - 1.3)}" r="2" fill="#ff453a" fill-opacity=".3"/><circle cx="${f1(x)}" cy="${f1(yh - 1.3)}" r="0.75" fill="#ff6b5e"/></g>` : '');
      });
      // Fernmeldeturm: schlanker Betonschaft, Plattform mit Antennen/Schuesseln, duenner rot-weisser Mast (ohne Blinklicht)
      if (TWR) { const { x, b, L } = TWR, u = L / 16, yy = (k) => f1(b - L * k), mk = (k) => b - L * k, pl = mk(0.6);
        s += `<g>` +
          `<path d="M${f1(x - 0.6 * u)},${f1(b)}L${f1(x - 0.42 * u)},${yy(0.74)}L${f1(x + 0.42 * u)},${yy(0.74)}L${f1(x + 0.6 * u)},${f1(b)}Z" fill="${tcol}"/>` +
          `<rect x="${f1(x - 2.4 * u)}" y="${f1(pl - 0.4 * u)}" width="${f1(4.8 * u)}" height="${f1(0.8 * u)}" rx="${f1(0.2 * u)}" fill="${tcol}"/>` +
          [-2, -1.2, 1.2, 2].map((dx, i) => `<line x1="${f1(x + dx * u)}" x2="${f1(x + dx * u)}" y1="${f1(pl)}" y2="${f1(pl - (i % 3 ? 1.8 : 1.2) * u)}" stroke="${tcol}" stroke-width="${(0.3 * u).toFixed(2)}"/>`).join('') +
          `<circle cx="${f1(x - 1.6 * u)}" cy="${f1(pl - 1.2 * u)}" r="${(0.5 * u).toFixed(2)}" fill="${tcol}"/><circle cx="${f1(x + 1.6 * u)}" cy="${f1(pl - 1.3 * u)}" r="${(0.5 * u).toFixed(2)}" fill="${tcol}"/>` +
          `<line x1="${f1(x)}" x2="${f1(x)}" y1="${yy(0.74)}" y2="${yy(0.92)}" stroke="${tcol}" stroke-width="${(0.4 * u).toFixed(2)}"/>` +
          `<line x1="${f1(x)}" x2="${f1(x)}" y1="${yy(0.92)}" y2="${yy(1)}" stroke="#ff453a" stroke-opacity=".8" stroke-width="${(0.4 * u).toFixed(2)}"/>` +
          `<line x1="${f1(x - 0.9 * u)}" x2="${f1(x + 0.9 * u)}" y1="${yy(0.86)}" y2="${yy(0.86)}" stroke="${tcol}" stroke-width="${(0.25 * u).toFixed(2)}"/></g>`; }
      // Gipfelkreuz: senkrechter Balken mit Querbalken im oberen Drittel
      if (KRZ) { const { x, b, L } = KRZ, sw = '0.7', qy = b - L * 0.7;
        s += `<g><line x1="${f1(x)}" x2="${f1(x)}" y1="${f1(b)}" y2="${f1(b - L)}" stroke="${tcol}" stroke-width="${sw}" stroke-linecap="round"/><line x1="${f1(x - L * 0.3)}" x2="${f1(x + L * 0.3)}" y1="${f1(qy)}" y2="${f1(qy)}" stroke="${tcol}" stroke-width="${sw}" stroke-linecap="round"/></g>`; }
      // ISS: heller gelber Punkt, nur waehrend eines sichtbaren Ueberflugs (keine Bahn, kein Pfeil)
      let iss = null; const im = SUN ? null : this._issModel();
      if (im) { const look = (lo, la) => { const r = Math.PI / 180, R = 6371, hS = 420, f0 = H.config.latitude * r, l0 = H.config.longitude * r, f = la * r, l = lo * r;
          const ox = R * Math.cos(f0) * Math.cos(l0), oy = R * Math.cos(f0) * Math.sin(l0), oz = R * Math.sin(f0), sx = (R + hS) * Math.cos(f) * Math.cos(l), sy = (R + hS) * Math.cos(f) * Math.sin(l), sz = (R + hS) * Math.sin(f);
          const dx = sx - ox, dy = sy - oy, dz = sz - oz, e = -Math.sin(l0) * dx + Math.cos(l0) * dy, nn = -Math.sin(f0) * Math.cos(l0) * dx - Math.sin(f0) * Math.sin(l0) * dy + Math.cos(f0) * dz, u = Math.cos(f0) * Math.cos(l0) * dx + Math.cos(f0) * Math.sin(l0) * dy + Math.sin(f0) * dz;
          return { az: (Math.atan2(e, nn) / r + 360) % 360, al: Math.atan2(u, Math.hypot(e, nn)) / r }; };
        const [lo, la] = im.pt(im.dt), a = look(lo, la);
        const wy = this._issWhy(lo, la).t;
        if (a.al > this._horAt(a.az) + 0.3 && /^jetzt sichtbar/.test(wy)) { const x = X(a.az), y = Y(a.al); iss = { az: a.az, al: a.al };
          // ISS wie auf der ELMO-Hauskarte: kleiner warmweisser Punkt (#fff9e8) mit feinem Schein, schimmert (Deckkraft 0,75-1, 1,6 s)
          this._issSky = { x, y };
          s += `<g class="wissm" style="transform:translate(${f1(x)}px,${f1(y)}px)"><g class="wiss"><circle r="2.6" fill="rgb(255,230,160)" fill-opacity=".22"/><circle r="1.5" fill="rgb(255,250,220)" fill-opacity=".55"/><circle r=".8" fill="#fff9e8"/></g><g transform="translate(${f1(-x)},${f1(-y)})">` + lab(x, y, 2.6, 'ISS', 'rgba(255,249,232,.9)') + '</g></g>'; } }
      s += `<path d="${near}L${W},${HH}L0,${HH}Z" fill="${ridge[1]}"/><path d="${near}" fill="none" stroke="${ridge[2]}" stroke-width=".8"/>`;
      // Baeume am Horizont: Mischwald, ueberwiegend Nadelbaeume (vor allem Kohlewald, wenige am Ebertsberg)
      // Hoehe in Metern, maszstabsgetreu wie die Windraeder (241 m) umgerechnet
      // n = Fichte, k = Kiefer, e = alte Eiche; [Versatz Grad, Art, Hoehe m, tiefer am Hang px]
      const tf0 = 'rgba(255,255,255,.3)';
      this._hor.marks.forEach((m) => { const L = TREES[m.n]; if (!L) return; L.forEach(([da, t, hm, dn]) => { let az = m.az + da; const h = Math.max(4, Math.atan(hm / m.d) * 180 / Math.PI * 4.6) * (t === 'e' ? 1 : 1.45), w = h * (t === 'n' ? 0.5 : 0.46), tf = t === 'e' ? tf0 : 'rgba(255,255,255,.42)';
        const x = X(az), y = Y(this._horAt(az)) + 0.4 + (dn || 0);
        if (t === 'n') s += `<path d="M${f1(x)},${f1(y - h)}L${f1(x + w * .28)},${f1(y - h * .66)}H${f1(x + w * .16)}L${f1(x + w * .4)},${f1(y - h * .38)}H${f1(x + w * .26)}L${f1(x + w * .5)},${f1(y - h * .12)}H${f1(x + w * .08)}V${f1(y)}H${f1(x - w * .08)}V${f1(y - h * .12)}H${f1(x - w * .5)}L${f1(x - w * .26)},${f1(y - h * .38)}H${f1(x - w * .4)}L${f1(x - w * .16)},${f1(y - h * .66)}H${f1(x - w * .28)}Z" fill="${tf}"/>`;
        // Kiefer: hoher kahler Stamm, flache unregelmaessige Schirmkrone
        else if (t === 'k') s += `<rect x="${f1(x - .25)}" y="${f1(y - h * .78)}" width=".5" height="${f1(h * .78)}" fill="${tf}"/><ellipse cx="${f1(x + h * .05)}" cy="${f1(y - h * .85)}" rx="${f1(h * .28)}" ry="${f1(h * .14)}" fill="${tf}"/><ellipse cx="${f1(x - h * .14)}" cy="${f1(y - h * .74)}" rx="${f1(h * .14)}" ry="${f1(h * .08)}" fill="${tf}"/>`;
        // alte Eiche: kurzer dicker Stamm, breite knorrige Krone aus mehreren Ballen
        // laengerer Stamm: ganze Eiche um tl angehoben, Stammstueck darunter ergaenzt
        else s += `<rect x="${f1(x - h * .065)}" y="${f1(y - h * .22)}" width="${f1(h * .14)}" height="${f1(h * .22)}" fill="${tf}"/><g transform="translate(0,${f1(-h * .2)})">` + `<path d="M${f1(x - h * .07)},${f1(y)}L${f1(x - h * .05)},${f1(y - h * .38)}L${f1(x - h * .2)},${f1(y - h * .55)}L${f1(x - h * .03)},${f1(y - h * .45)}L${f1(x + h * .04)},${f1(y - h * .6)}L${f1(x + h * .06)},${f1(y - h * .4)}L${f1(x + h * .22)},${f1(y - h * .52)}L${f1(x + h * .07)},${f1(y - h * .34)}L${f1(x + h * .08)},${f1(y)}Z" fill="${tf}"/>` +
          // teilweise morsch: linke Seite und Spitze kahle, abgestorbene Aeste
          `<path d="M${f1(x - h * .04)},${f1(y - h * .45)}L${f1(x - h * .39)},${f1(y - h * .73)}M${f1(x - h * .24)},${f1(y - h * .62)}L${f1(x - h * .33)},${f1(y - h * .87)}M${f1(x - h * .3)},${f1(y - h * .68)}L${f1(x - h * .54)},${f1(y - h * .67)}M${f1(x + h * .02)},${f1(y - h * .8)}L${f1(x - h * .02)},${f1(y - h * 1.02)}" stroke="${tf}" stroke-width=".45" stroke-linecap="round" fill="none"/>` +
          [[-.1, .74, .22, .17], [.17, .76, .28, .21], [.42, .6, .22, .17], [.05, .58, .3, .15], [-.25, .58, .17, .13]].map(([dx, dy, rx, ry]) => `<ellipse cx="${f1(x + h * dx)}" cy="${f1(y - h * dy)}" rx="${f1(h * rx)}" ry="${f1(h * ry)}" fill="${tf}"/>`).join('') + '</g>';
      }); });
      let sunTl = '';
      if (SUN) { const o = this._sunOverlay(A, obs, X, Y, W, hz, CK, boxes, now, sH); s += o.svg; sunTl = o.tl; }
      s += fixed;
      s += `<circle class="whp" style="transform-origin:${W / 2}px ${HH - 13.4}px" cx="${W / 2}" cy="${HH - 13.4}" r="4.5" fill="none" stroke="${C.green}" stroke-width=".6"/><path transform="translate(${W / 2 - 4.8},${HH - 18}) scale(.4)" d="M10,20V14H14V20H19V12H22L12,3L2,12H5V20H10Z" fill="${C.green}"/>`;
      [['N', 0], ['NO', 45], ['O', 90], ['SO', 135], ['S', 180], ['SW', 225], ['W', 270], ['NW', 315]].forEach(([d, a]) => { const x = X(a); if (x > 4 && x < W - 4) s += `<text x="${f1(x)}" y="${HH - 2}" class="skt" fill="rgba(235,235,245,.5)" text-anchor="middle">${d}</text>`; });
      s += '</svg>';
      if (SUN) return `<div class="sm"><div>${s}${sunTl}</div></div>`;
      // Textzeile: was gerade zu sehen ist
      const over = (q) => { if (q.al > 25) return ''; let best = null; this._hor.marks.forEach((m) => { const da = Math.abs(((m.az - q.az + 540) % 360) - 180); if (da < 9 && (!best || da < best.da)) best = { da, m }; });
        if (!best) return ''; const m = best.m; return ' · über ' + (m.t === 'wind' ? 'den Windrädern' : m.n === 'Schlüchtern' ? 'Schlüchtern' : m.n === 'Breites Feld' ? 'dem Breiten Feld' : 'dem ' + m.n); };
      const items = bodies.filter((q) => q.vis).sort((a, b) => b.al - a.al).slice(0, 4).map((q) => `<span><i class="sdot" style="background:${q.c}"></i><b>${q.n}</b> ${dir(q.az)} · ${Math.round(q.al)}°${over(q)}</span>`);
      if (sir) items.push(`<span><i class="sdot" style="background:#dbe9ff"></i><b>Sirius</b> ${dir(sir.az)} · ${Math.round(sir.al)}°${over(sir)}</span>`);
      if (iss) items.push(`<span><i class="sdot" style="background:#fff9e8;box-shadow:0 0 3px rgba(255,230,160,.6)"></i><b>ISS</b> ${dir(iss.az)} · ${Math.round(iss.al)}° · jetzt sichtbar</span>`);
      if (uma) items.push(`<span><i class="sdot" style="background:#aac8ff"></i><b>Großer Wagen</b> ${dir(uma.az)} · ${uma.lo}–${uma.hi}°</span>`);
      if (!bodies.some((q) => q.vis && q.b !== 'Moon')) {
        let nx = null; bodies.filter((q) => q.b !== 'Moon' && q.b !== 'Mercury' && !q.vis).forEach((q) => { try { const t = A.SearchRiseSet(q.b, obs, +1, now, 0.6); if (t && (!nx || t.date < nx.t)) nx = { t: t.date, n: q.n }; } catch (e) {} });
        items.push(`<span>${night ? 'gerade keine Planeten sichtbar' : 'Planeten erst bei Dunkelheit'}${nx ? ` · ${nx.n} geht um ${hhmm(nx.t)} auf` : ''}</span>`);
      }
      if (met) { const dd = Math.round(met.dd), dt = `${met.pk.getDate()}.${met.pk.getMonth() + 1}.`;
        items.push(`<span><svg class="sico" viewBox="0 0 24 24"><path d="M18.09 11.77L19.56 18.1L14 14.74L8.44 18.1L9.9 11.77L5 7.5L11.47 6.96L14 1L16.53 6.96L23 7.5L18.09 11.77M2 12.43C2.19 12.43 2.38 12.37 2.55 12.26L5.75 10.15L4.18 8.79L1.45 10.59C.989 10.89 .861 11.5 1.16 11.97C1.36 12.27 1.68 12.43 2 12.43M1.16 21.5C1.36 21.82 1.68 22 2 22C2.19 22 2.38 21.93 2.55 21.83L6.95 18.93L7.31 17.34L7.47 16.7L1.45 20.66C.989 20.96 .861 21.58 1.16 21.5M2.55 17.6L6.87 14.75L6.6 13.6L5.33 12.5L1.45 15.06C.989 15.36 .861 16 1.16 16.44C1.36 16.75 1.68 16.91 2 16.91C2.19 16.91 2.38 16.85 2.55 16.74Z" fill="#fff"/></svg><b>${met.n}</b> ${dd < 0 ? `Höhepunkt in ${-dd} ${dd === -1 ? 'Tag' : 'Tagen'} (${dt})` : dd === 0 ? 'heute Nacht Höhepunkt' : `aktiv · Höhepunkt war ${dt}`} · bis ${met.zhr}/h${met.act && night && met.al > 0 ? ` · aus ${dir(met.az)}` : ''}</span>`); }
      return `<div class="pm"><div>${s}<div class="sin">${items.join('')}</div></div></div>`;
    }
    _issKey() { return String(this._a('iss_pass', 'pass_start_unix') || ''); }
    _issOpen() {
      const s0 = +this._a('iss_pass', 'pass_start_unix') || 0, s1 = +this._a('iss_pass', 'pass_end_unix') || 0, now = Date.now() / 1000;
      // automatisch ab der 10-Minuten-Warnung bis zum Ende des Ueberflugs; manuelles Auf-/Zuklappen gilt nur bis zum Neuladen
      const soon = (s0 && now >= s0 - 600 && now <= (s1 || s0 + 900)) || this._v('iss_warning') === 'on' || /^ISS am Himmel/.test(this._v('iss'));
      if (this._issMan === undefined) this._issMan = null;
      const m = this._issMan; this._issSoon = soon;
      // im Ueberflug-Fenster automatisch offen, ausser du hast es in diesem Fenster selbst zugeklappt
      if (soon) return m && m.soon && m.key === this._issKey() ? m.open : true;
      return !!(m && !m.soon && m.open);
    }
    // Bahnmodell ab der letzten gemeldeten Position: liefert Position t Minuten spaeter (ISS laeuft live weiter, auch zwischen den Updates)
    _issModel() {
      const s = this._s('iss_pos'); if (!s) return null;
      const lat = num(s.attributes.latitude), lon = num(s.attributes.longitude), t0 = new Date(s.last_updated || Date.now()).getTime();
      if (!this._issLast || this._issLast.lat !== lat) {
        let prev = this._issLast; if (!prev) { try { prev = JSON.parse(localStorage.getItem('wslc-issl') || 'null'); } catch (e) { prev = null; } }
        if (prev && prev.lat !== lat && t0 - prev.t < 600000 && t0 > prev.t) this._issAsc = lat > prev.lat;
        this._issLast = { lat, lon, t: t0 }; try { localStorage.setItem('wslc-issl', JSON.stringify(this._issLast)); } catch (e) {}
      }
      const asc = this._issAsc !== undefined ? this._issAsc : true;
      const inc = 51.64 * Math.PI / 180, P = 92.7, rot = 360 / 1436, sl = Math.max(-1, Math.min(1, Math.sin(lat * Math.PI / 180) / Math.sin(inc)));
      const u0 = asc ? Math.asin(sl) : Math.PI - Math.asin(sl);
      const n0 = lon - Math.atan2(Math.cos(inc) * Math.sin(u0), Math.cos(u0)) * 180 / Math.PI;
      const pt = (t) => { const u = u0 + 2 * Math.PI * t / P; const la = Math.asin(Math.sin(inc) * Math.sin(u)) * 180 / Math.PI; let lo = n0 + Math.atan2(Math.cos(inc) * Math.sin(u), Math.cos(u)) * 180 / Math.PI - rot * t; lo = ((lo + 540) % 360 + 360) % 360 - 180; return [lo, la]; };
      return { pt, dt: Math.max(0, Math.min(15, (Date.now() - t0) / 60000)) };
    }
    // Sonnenstand: Bildpunkt der Sonne (Breite = Deklination, Laenge aus UTC + Zeitgleichung)
    _sun(now = Date.now()) {
      const r = Math.PI / 180, d = now / 86400000 - 10957.5;
      const g = (357.529 + 0.98560028 * d) * r, q = 280.459 + 0.98564736 * d, L = (q + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * r, e = (23.439 - 3.6e-7 * d) * r;
      const ra = Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L)) / r, dec = Math.asin(Math.sin(e) * Math.sin(L)) / r;
      const eot = ((q - ra) % 360 + 540) % 360 - 180, ut = (now % 86400000) / 3600000;
      return { lat: dec, lon: ((-15 * (ut - 12) - eot) % 360 + 540) % 360 - 180 };
    }
    // Warum (nicht) sichtbar: Erdschatten, bei dir zu hell, zu weit weg, oder jetzt sichtbar mit Blickrichtung
    _issWhy(lo, la) {
      const r = Math.PI / 180, s = this._sun(), H = this._hass, elat = H.config && H.config.latitude != null ? H.config.latitude : 50.3, elon = H.config && H.config.longitude != null ? H.config.longitude : 9.45;
      const ca = (a1, o1, a2, o2) => Math.acos(Math.max(-1, Math.min(1, Math.sin(a1 * r) * Math.sin(a2 * r) + Math.cos(a1 * r) * Math.cos(a2 * r) * Math.cos((o1 - o2) * r)))) / r;
      const by = Math.sin((lo - elon) * r) * Math.cos(la * r), bx = Math.cos(elat * r) * Math.sin(la * r) - Math.sin(elat * r) * Math.cos(la * r) * Math.cos((lo - elon) * r);
      const dir = ['N', 'NO', 'O', 'SO', 'S', 'SW', 'W', 'NW'][Math.round(((Math.atan2(by, bx) / r + 360) % 360) / 45) % 8];
      const s0 = +this._a('iss_pass', 'pass_start_unix') || 0, s1 = +this._a('iss_pass', 'pass_end_unix') || 0, now = Date.now() / 1000;
      // sichtbar nur, wenn der Ueberflug-Sensor es sagt (die Integration schiebt den Start waehrend des Ueberflugs jede Minute weiter)
      if (/^ISS am Himmel/.test(this._v('iss')) || (s0 && now >= s0 - 60 && now <= s1)) return { t: 'jetzt sichtbar – Blick nach ' + dir, c: C.yellow };
      if (ca(la, lo, s.lat, s.lon) > 110) return { t: 'im Erdschatten' };
      if (90 - ca(elat, elon, s.lat, s.lon) > -3) return { t: 'im Tageslicht' };
      if (ca(elat, elon, la, lo) > 14) return { t: 'zu weit weg' };
      return { t: 'zu tief am Horizont' };
    }
    _issTick() {
      const r = this.shadowRoot, ip = r && r.querySelector('.imap .ip'), w = r && r.querySelector('.iw'); if (!ip && !w && !(r && r.querySelector('.skysvg .wissm'))) return;
      const m = this._issModel(); if (!m) return; const [lo, la] = m.pt(m.dt);
      // nur bewegen, wenn die Karte offen ist, und nur bei echter Aenderung (spart Neuberechnungen, kein Ruckeln anderer Animationen)
      if (ip && ip.closest('.r.iopen')) { const L = ((lo + 180) / 360 * 100).toFixed(1) + '%', T = ((90 - la - 10) / 145 * 100).toFixed(1) + '%'; if (ip.style.left !== L) ip.style.left = L; if (ip.style.top !== T) ip.style.top = T; }
      // v2.12: ISS am Himmel gleitet alle 2 s weich weiter (statt einmal pro Minute zu springen)
      const sg = r && r.querySelector('.skysvg .wissm');
      if (sg && this._issSky && this._skyXY && this._hass) { const H = this._hass, rd = Math.PI / 180, R = 6371, hS = 420, f0 = H.config.latitude * rd, l0 = H.config.longitude * rd, f = la * rd, l = lo * rd;
        const dx = (R + hS) * Math.cos(f) * Math.cos(l) - R * Math.cos(f0) * Math.cos(l0), dy = (R + hS) * Math.cos(f) * Math.sin(l) - R * Math.cos(f0) * Math.sin(l0), dz = (R + hS) * Math.sin(f) - R * Math.sin(f0);
        const e = -Math.sin(l0) * dx + Math.cos(l0) * dy, nn = -Math.sin(f0) * Math.cos(l0) * dx - Math.sin(f0) * Math.sin(l0) * dy + Math.cos(f0) * dz, u = Math.cos(f0) * Math.cos(l0) * dx + Math.cos(f0) * Math.sin(l0) * dy + Math.sin(f0) * dz;
        const az = (Math.atan2(e, nn) / rd + 360) % 360, al = Math.atan2(u, Math.hypot(e, nn)) / rd, Q = this._skyXY;
        const tx = Q.X(az), ty = Q.Y(al), wrap = Math.abs(tx - this._issSky.x) > Q.W / 2; this._issSky = { x: tx, y: ty };
        if (wrap) sg.style.transition = 'none';
        sg.style.transform = `translate(${tx.toFixed(2)}px,${ty.toFixed(2)}px)`; sg.style.opacity = al > this._horAt(az) + 0.3 ? '1' : '0';
        if (wrap) requestAnimationFrame(() => { sg.style.transition = ''; }); }
      if (w) { const t = 'gerade über ' + this._region(lo, la); if (w.textContent !== t) w.textContent = t; }
      const wq = r && r.querySelector('.iq'); if (wq) { const q = this._issWhy(lo, la); if (wq.textContent !== q.t) wq.textContent = q.t; if ((wq.dataset.c || '') !== (q.c || '')) { wq.dataset.c = q.c || ''; wq.style.color = q.c || ''; } }
    }
    _issMap() {
      const M = this._issModel(); if (!M) return { html: '', where: '' };
      const [lon, lat] = M.pt(M.dt);
      if (!this._landPath) return { html: '', where: this._region(lon, lat), lo: lon, la: lat };
      // Bodenspur: ein voller Umlauf (92,7 min, halb Vergangenheit, halb Zukunft), Bahnneigung 51,6 Grad.
      // Am Kartenrand (Datumsgrenze) wird bis genau an den Rand weitergezeichnet und auf der anderen Seite fortgesetzt -> keine Luecken.
      const pt = (t) => M.pt(M.dt + t), HP = 92.7 / 2;
      const X = (lo) => (lo + 180).toFixed(1), Y = (la) => (90 - la).toFixed(1);
      const segs = []; let cur = '', prev = null;
      for (let t = -HP; t <= HP + 1e-6; t += 0.5) {
        const [lo, la] = pt(t);
        if (prev && Math.abs(lo - prev[0]) > 180) {
          const edge = prev[0] > 0 ? 180 : -180, lo2 = lo + (prev[0] > 0 ? 360 : -360), f = (edge - prev[0]) / (lo2 - prev[0]), lae = prev[1] + f * (la - prev[1]);
          cur += `L${X(edge)},${Y(lae)}`; segs.push(cur); cur = `M${X(-edge)},${Y(lae)}`;
        }
        cur += (cur ? 'L' : 'M') + `${X(lo)},${Y(la)}`; prev = [lo, la];
      }
      segs.push(cur);
      const H = this._hass, elat = H.config ? H.config.latitude : 50.3, elon = H.config ? H.config.longitude : 9.45;
      const px = (lo) => ((lo + 180) / 360 * 100).toFixed(2), py = (la) => ((90 - la - 10) / 145 * 100).toFixed(2);
      const sn = this._sun(), dc = Math.abs(sn.lat) < 0.5 ? (sn.lat < 0 ? -0.5 : 0.5) : sn.lat, ye = dc < 0 ? 0 : 180;
      let np = `M0,${ye}`; for (let o = -180; o <= 180; o += 3) { const a = Math.atan(-Math.cos((o - sn.lon) * Math.PI / 180) / Math.tan(dc * Math.PI / 180)) * 180 / Math.PI; np += `L${(o + 180).toFixed(1)},${(90 - a).toFixed(1)}`; } np += `L360,${ye}Z`;
      const html = `<div class="im"><div><div class="imap"><svg viewBox="0 10 360 145" preserveAspectRatio="none"><path d="${this._landPath}" fill="rgba(255,255,255,.2)"/><path d="${np}" fill="rgba(0,0,0,.35)"/>
        ${segs.map((d) => `<path d="${d}" fill="none" stroke="rgba(255,255,255,.6)" stroke-width="1" stroke-dasharray="3 3" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>`).join('')}</svg>
        <i class="ie" style="left:${px(elon)}%;top:${py(elat)}%"></i><i class="il" style="left:${px(elon)}%;top:${py(elat)}%">Elm</i><span class="ip" style="left:${px(lon)}%;top:${py(lat)}%"><ha-icon icon="mdi:space-station"></ha-icon></span></div></div></div>`;
      return { html, where: this._region(lon, lat), lo: lon, la: lat };
    }
    _trendSec(k, src, unit, pre = '', post = '', mk = false) {
      const x = this._d3 && src ? this._d3[src] : undefined, col = x && x.d >= 0.05 ? C.red : x && x.d <= -0.05 ? C.blue : 'var(--primary-text-color)';
      if (!x) return pre ? `<span class="sec">${pre}</span>` : '';
      return `<span class="sec">${pre ? `<span class="nw">${pre}</span> · ` : ''}<span class="nw">${mk ? '<i class="dsh"></i>' : ''}<b style="color:${col};font-weight:500">${x.d > 0 ? '+' : x.d < 0 ? '−' : '±'}${fmt(Math.abs(x.d))} ${unit}</b> in ${x.h} h</span>${post}</span>`;
    }
    _dayLen() {
      const H = this._hass, lat = H.config && H.config.latitude, lon = H.config && H.config.longitude;
      if (lat == null) return '';
      // waehrend Goldener / Blauer Stunde steht das statt der Tageslaenge da (weiss, mit Ende)
      { const el = this._sunEl(Date.now()), band = el >= -6 && el < -4 ? [-6, -4, 'Blaue Stunde'] : el >= -4 && el < 6 ? [-4, 6, 'Goldene Stunde'] : null;
        if (band) { let e = Date.now(); for (let i = 0; i < 240; i++) { const n = e + 60000, v = this._sunEl(n); if (v < band[0] || v >= band[1]) break; e = n; }
          return `<span class="sec"><span class="nw"><b style="color:#fff;font-weight:500">${band[2]}</b> bis ${hhmm(new Date(e + 60000))}</span></span>`; } }
      const t = (d) => { const r = Math.PI / 180, noon = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12), n = Math.ceil(noon / 86400000 + 2440587.5 - 2451545.0008), js = n - lon / 360,
        M = (357.5291 + 0.98560028 * js) % 360, L = (M + 1.9148 * Math.sin(M * r) + 0.02 * Math.sin(2 * M * r) + 180 + 102.9372) % 360,
        sd = Math.sin(L * r) * Math.sin(23.4397 * r), cw = (Math.sin(-0.833 * r) - Math.sin(lat * r) * sd) / (Math.cos(lat * r) * Math.cos(Math.asin(sd)));
        return Math.abs(cw) > 1 ? null : 2 * Math.acos(cw) / r / 360 * 24 * 60; };
      const now = new Date(), a = t(now), b = t(new Date(now - 86400000)); if (a == null || b == null) return '';
      const m = Math.round(a), dd = Math.round(a) - Math.round(b);
      return `<span class="sec"><span class="nw">Tag: ${Math.floor(m / 60)} h ${m % 60} min</span><span class="dot"> · </span><span class="nw dl2"><b style="color:var(--primary-text-color);font-weight:500">${dd === 0 ? 'gleich lang' : `${Math.abs(dd)} min ${dd > 0 ? 'länger' : 'kürzer'}`}</b><span class="lg"> als gestern</span></span></span>`;
    }
    _pegel(v, mx) {
      const H = 52, y = (x) => H - (Math.min(x, 100) / 100) * H, col = v >= 70 ? C.red : v >= 50 ? C.yellow : v >= 30 ? C.blue : 'rgba(10,132,255,.45)'; // v2.72: unter 30 blass, ab 30 kraeftig blau
      return `<svg width="40" height="58" viewBox="0 0 40 58" style="flex:0 0 40px"><rect x="8" y="2" width="12" height="${H}" rx="6" fill="rgba(128,128,128,.3)"/>
        <clipPath id="wlp"><rect x="8" y="2" width="12" height="${H}" rx="6"/></clipPath>
        <rect clip-path="url(#wlp)" x="8" y="${2 + y(v)}" width="12" height="${H - y(v)}" fill="${col}"/>
        <line x1="5" x2="23" y1="${2 + y(70)}" y2="${2 + y(70)}" stroke="${C.red}" stroke-width="1.2" stroke-dasharray="2 2"/>
        <line x1="5" x2="23" y1="${2 + y(50)}" y2="${2 + y(50)}" stroke="${C.yellow}" stroke-width="1.2" stroke-dasharray="2 2"/>
        <line x1="5" x2="23" y1="${2 + y(30)}" y2="${2 + y(30)}" stroke="${C.blue}" stroke-width="1.2" stroke-dasharray="2 2"/>
        ${mx != null && mx > v ? `<line x1="6" x2="22" y1="${2 + y(mx)}" y2="${2 + y(mx)}" stroke="#fff" stroke-width="1.5" stroke-dasharray="2 2"/>` : ''}
        <text x="25" y="${5 + y(70)}" fill="${C.red}" font-size="7">70</text><text x="25" y="${5 + y(50)}" fill="${C.yellow}" font-size="7">50</text><text x="25" y="${5 + y(30)}" fill="${C.blue}" font-size="7">30</text></svg>`;
    }
    _trendSt(k) { const t = this._v(k); return `<div class="st" style="color:${this._trendCol(t)}">${esc(t)}</div>`; }
    _trendCol(t) { return /Fallend/i.test(t) ? C.blue : /Steigend/i.test(t) ? C.red : 'var(--primary-text-color)'; }

    _html() {
      const H = this._hass, E = this._e, out = [];
      if (this._c.title !== false) out.push(`<div class="hd">${esc(this._c.title || 'Wetterstation')}</div>`);
      if (this._c.test) out.push(`<div class="tst"><span class="lb">Test Warnungen</span>${Object.entries(WTEST).map(([k, [a]]) => `<button data-wt="${k}" class="${(this._wt || 'live') === k ? 'on' : ''}">${esc(a)}</button>`).join('')}</div>`);
      // v2.42: Warnzeile im Stil des Luftdruck-Hinweises
      const wnL = (c, icon, t, sub) => `<div class="wn" style="--c:${c};background:${c}24">${ico(icon)}<span><b>${t}</b> · ${sub}</span></div>`;

      /* ---------- Himmel ---------- */
      const tm = (iso) => { const d = iso ? new Date(iso) : null; return d && !isNaN(d) ? hhmm(d) : '–'; };
      const uv = num(this._v('uv'));
      const uvCol = (x) => x <= 2 ? C.green : x <= 5 ? C.yellow : x <= 7 ? C.orange : x <= 10 ? C.red : C.purple;
      const uvC = uvCol(uv); let um = this._uvmax && this._uvmax.t && new Date(this._uvmax.t).toDateString() === new Date().toDateString() ? this._uvmax : null;
      { const lcu = this._s('uv') && new Date(this._s('uv').last_changed); if (uv > 0 && lcu && Date.now() - lcu >= 300000 && (!um || uv > um.v)) um = { v: uv, t: lcu }; }
      const uvIc = uv <= 2 ? '' : uvC;
      const uvTxt = String(this._v('uv_text')).replace(/^[\d.,]+\s*/, '');
      const uW = uv >= 11 ? wnL(C.purple, 'mdi:sun-wireless', 'Extremer UV-Index', `UV ${fmt(uv, 0)} · Aufenthalt im Freien meiden`) : uv >= 8 ? wnL(C.red, 'mdi:sun-wireless', 'Sehr hoher UV-Index', `UV ${fmt(uv, 0)} · mittags im Schatten bleiben`) : uv >= 6 ? wnL(C.orange, 'mdi:sun-wireless', 'Hoher UV-Index', `UV ${fmt(uv, 0)} · Sonnenschutz nötig`) : '';
      const iss = this._v('iss');
      const issSoon = iss.startsWith('Heute') || iss.startsWith('ISS am Himmel') || iss.includes('Minute');
      const im = this._issMap(), iOpen = this._issOpen(), iq = im.where ? this._issWhy(im.lo, im.la) : null;
      let aS = this._v('aurora'); if (aS === 'hoch - sehr hoch') aS = 'sehr hoch';
      const aI = Math.max(0, STUFEN.indexOf(aS));
      const aCol = aS === 'Vorwarnung' ? C.yellow : aS === 'hoch' ? C.green : aI >= 5 ? C.purple : '';
      const aAnim = aS === 'Vorwarnung' ? 'a-f3' : aI >= 4 ? 'a-f2' : '';
      const mPic = this._a('moon_phase_text', 'entity_picture');
      const full = (this._a('moon_phase', 'phase') || this._v('moon_phase')) === 'full_moon';
      const aOpen = this._aurOpen(), aMap = this._aurMap();
      const auroraMini = `<div class="st" style="color:${aCol || 'var(--primary-text-color)'}">${esc(aS)}</div>` + this._bar(
        STUFEN.map((x, i) => `<div class="${i <= aI ? 'on' : ''}" style="flex:1;background:${STUFEN_C[i]}"></div>`).join('') + `<i class="tri" style="left:${(aI + 0.5) / 7 * 100}%"></i>`,
        [[0, 'sehr<br>gering'], [3 / 7 * 100, 'Vorwarnung', C.yellow], [5 / 7 * 100, 'sehr<br>hoch', C.purple], [100, 'extrem', C.purple]])
        .replace(/<\/div>$/, () => {
          const kc = (v) => (v >= 6.67 ? C.purple : v >= 5.67 ? C.green : 'var(--primary-text-color)'); // v2.14: Grenzen wie Sensor (hoch ab Kp 6-, sehr hoch ab 7-), Kp 5 = maessig, nicht gelb
          const k = (a) => { const v = num(this._a('aurora', a)); return `<b style="color:${kc(v)}">${fmt(v)}</b>`; };
          const ov = num(this._a('aurora', 'ovation_elm_prozent')), oc = ov >= 50 ? C.purple : ov >= 30 ? C.green : ov >= 10 ? C.yellow : 'var(--primary-text-color)';
          return `<div class="kg"><div>Kp jetzt${k('kp_aktuell')}</div><div><span class="l">Kp in 3 h</span><span class="s">in 3 h</span>${k('kp_prognose_3h')}</div><div><span class="l">Kp max. 24 h</span><span class="s">max. 24 h</span>${k('kp_max_24h')}</div><div><span class="l">Sichtbarkeit Elm</span><span class="s">Sichtbar</span><b style="color:${oc}">${ov} %</b></div></div>
            <div class="kh"><span><span style="color:${C.yellow}">Vorwarnung</span> = Kp 6 in 24 h erwartet · <span style="color:${C.green}">sichtbar</span> ab Kp 6 · <span style="color:${C.purple}">stark</span> ab Kp 7</span>${aMap ? '<span class="akt"><span class="pc"><ha-icon class="p" icon="mdi:plus-circle-outline"></ha-icon><ha-icon class="m" icon="mdi:minus-circle-outline"></ha-icon></span></span>' : ''}</div></div>`;
        });
      out.push(this._fold('himmel', 'Himmel',
        (() => { const sa = this._sunArc(); return this._row(E.sun, ico('mdi:white-balance-sunny'), `Sonne${this._dayLen()}`, `<div class="sst"><div class="cols"><div>${tm(this._a('sun', 'next_setting'))}<span>Untergang</span></div><div>${tm(this._a('sun', 'next_rising'))}<span>Aufgang</span></div></div>${sa ? '<span class="pw"><span class="pc"><ha-icon class="p" icon="mdi:plus-circle-outline"></ha-icon><ha-icon class="m" icon="mdi:minus-circle-outline"></ha-icon></span></span>' : ''}</div>${sa}`, sa ? ' data-sun="1"' : '').replace('class="r', sa && this._sunOpen() ? 'class="r sopen' : 'class="r'); })() +
        this._row(E.uv, ico('mdi:sun-wireless', uv >= 8 ? 'a-sunny' : '', uvIc),
          `UV-Index${um && um.v > 0 ? `<span class="sec"><span class="nw">max. heute <i class="dsh"></i><b style="color:${uvCol(um.v)};font-weight:500">${um.v}</b></span>${um.t ? ` <span class="nw">um ${hhmm(um.t)}</span>` : ''}</span>` : ''}`,
          this._mini(`<span style="color:${uvC}">${uv} ${esc(uvTxt)}</span>`, { min: 0, max: 12, value: uv + 0.5, maxValue: um && um.v > 0 ? um.v + 0.5 : null,
            zones: Array.from({ length: 12 }, (_, i) => ({ to: i + 1, c: i <= 2 ? C.green : i <= 5 ? C.yellow : i <= 7 ? C.orange : i <= 10 ? C.red : C.purple })),
            ticks: [[0, 'UV 0'], [3, '3'], [6, '6'], [8, '8'], [11, '11+']] }) + uW) +
        this._row(E.moon, mPic ? `<img src="${esc(mPic)}" alt="" style="transform:scale(.6)">` : '<ha-icon icon="mdi:moon-waning-crescent" style="transform:translateX(4px)"></ha-icon>', `Mond<span class="sec"${full ? ` style="color:${C.yellow}"` : ''}>${esc(this._v('moon_phase_text'))}</span>`, `<div class="sst"><div class="cols"><div>${esc(this._a('moon', 'moonset') || '–')}<span>Untergang</span></div><div>${esc(this._a('moon', 'moonrise') || '–')}<span>Aufgang</span></div></div><span class="pw"><span class="pc"><ha-icon class="p" icon="mdi:plus-circle-outline"></ha-icon><ha-icon class="m" icon="mdi:minus-circle-outline"></ha-icon></span></span></div>${this._skyHtml()}`, ' data-sky="1"').replace('class="r', this._skyOpen() ? 'class="r kopen' : 'class="r') +
        this._row('iss', ico('mdi:space-station', this._v('iss_warning') === 'on' ? 'a-f4' : ''), `ISS Überflug${im.where ? `<span class="sec"><span class="iw">gerade über ${esc(im.where)}</span><span class="isep"> · </span><span class="iq nw"${iq.c ? ` style="color:${iq.c}"` : ''}>${iq.t}</span></span>` : ''}`,
          `<div class="st" style="color:${issSoon ? C.yellow : 'var(--primary-text-color)'}">${(() => { const k = iss.indexOf(' um '); return k > 0 ? `${esc(iss.slice(0, k))} <span class="iu">${esc(iss.slice(k + 1))}</span>` : esc(iss); })()}${im.html ? '<span class="pw"><span class="pc"><ha-icon class="p" icon="mdi:plus-circle-outline"></ha-icon><ha-icon class="m" icon="mdi:minus-circle-outline"></ha-icon></span></span>' : ''}</div>${im.html}`).replace('class="r', iOpen && im.html ? 'class="r iopen' : 'class="r') +
        this._row('aurora', ico('mdi:creation', aAnim, aCol), 'Chance Polarlichter', auroraMini + aMap).replace('class="r', aOpen && aMap ? 'class="r aopen' : 'class="r'), uW));

      /* ---------- Klima ---------- */
      const tT = this._v('temp_trend'), pT = this._v('pressure_trend');
      const tm0 = num(this._v('temp_main'));
      const tPic = THDIR[tT] && !isNaN(tm0) ? svgKey(`th-${THDIR[tT]}-${Math.round(tm0 * 2) / 2}.svg`, () => thermoSvg(THDIR[tT], tcA(tm0), (tm0 + 10) / 45)) : this._a('temp_trend', 'entity_picture');
      const pDir = /steigend/i.test(pT || '') ? 'up' : /fallend/i.test(pT || '') ? 'down' : /konstant|gleich/i.test(pT || '') ? 'flat' : '', pStark = /^stark/i.test(pT || '');
      const pPic = pDir ? svgKey(`druck-pf2-${pStark ? 'stark-' : ''}${pDir}.svg`, () => pStark ? bigPfeilSvg(pDir) : pfeilSvg(pDir)) : this._a('pressure_trend', 'entity_picture');
      const temp = num(this._v('temp')), dew = num(this._v('dewpoint')), spread = Math.max(0, temp - dew), hum = num(this._v('humidity'));
      const prs = num(this._v('pressure')), rh0 = num(this._v('rain_hour'));
      const p3 = this._d3 && this._d3[E.pressure] ? this._d3[E.pressure].d : null;
      const pw = p3 != null && p3 <= -6 ? ['Sturmgefahr', 'Sturmböen möglich', C.red, 'mdi:alert-outline']
        : p3 != null && p3 <= -3 ? ['Wetterumschwung', 'Regen und Wind wahrscheinlich', C.orange, 'mdi:alert-outline']
        : (this._p12 != null && this._p12 >= 5 && (p3 == null || p3 >= 0)) || (prs >= 1020 && (p3 == null || p3 > -1.5)) ? (() => {
          // v2.28: Hoch-Hinweis nach echtem Wetter - sonnig/klar nur wenn es wirklich so ist (DWD-Zustand), sonst trueb oder Niederschlag
          const auf = this._p12 != null && this._p12 >= 5, t0 = auf ? 'Hoch baut sich auf' : 'Hochdruck';
          const rs = String(this._v('rain_start')).toLowerCase(), jetzt = rs.startsWith('es '), bald = / in \d+ min/.test(rs), sn = /schnee|schneit/.test(rs);
          const ws = this._v('weather'), wc = num(this._a('weather', 'cloud_coverage'), -1), nacht = this._v('sun') === 'below_horizon';
          if (jetzt) return [t0, (sn ? 'es schneit trotzdem' : 'es regnet trotzdem') + ' – feuchte Luft unter dem Hoch' + (auf ? ', lässt bald nach' : ''), C.gray3, sn ? 'mdi:weather-snowy' : 'mdi:weather-rainy'];
          if (bald) return [t0, 'noch etwas Niederschlag möglich, dann ruhiger', C.gray3, 'mdi:weather-partly-snowy-rainy'];
          if (['sunny', 'clear-night'].includes(ws) || (wc >= 0 && wc < 30)) return [t0, nacht ? 'klar und trocken' : 'sonnig und trocken', C.green, nacht ? 'mdi:weather-night' : 'mdi:weather-sunny'];
          if (ws === 'partlycloudy' || (wc >= 30 && wc < 80)) return [t0, 'trocken, ' + (nacht ? 'teils klar' : 'teils sonnig'), C.green, nacht ? 'mdi:weather-night-partly-cloudy' : 'mdi:weather-partly-cloudy'];
          if (ws === 'fog') return [t0, 'trocken, aber Nebel', C.gray3, 'mdi:weather-fog'];
          return [t0, 'trocken, aber trüb – Hochnebel möglich', C.gray3, 'mdi:weather-cloudy']; })() : null;
      // v2.29: Hoch-Zone gelb, sobald es unter dem Hoch wirklich sonnig/klar ist, sonst hellgrau
      const hSon = !!pw && pw[2] === C.green, hNacht = this._v('sun') === 'below_horizon';
      const pHint = pw ? `<div class="wn" style="--c:${pw[2]};background:${pw[2]}24">${ico(pw[3])}<span><b>${pw[0]}</b> · ${pw[1]}</span></div>` : '';
      const rh = this._v('rain_artefakt') === 'on' ? 0 : rh0; // v2.55: Tau-/Reif-Kippung ist kein Regen
      const rT = `${fmt(rh)} mm in der letzten Stunde`;
      const rW = rh >= 40 ? wnL(C.purple, 'mdi:weather-pouring', 'Extrem heftiger Starkregen', rT) : rh >= 25 ? wnL(C.red, 'mdi:weather-pouring', 'Heftiger Starkregen', rT)
        : rh >= 15 ? wnL(C.orange, 'mdi:weather-pouring', 'Starkregen', rT) : rh >= 7 ? wnL(C.blue, 'mdi:weather-pouring', 'Kräftiger Regen', rT) : '';
      const tC = temp <= 0 ? C.blue : temp <= 25 ? C.green : temp <= 30 ? C.yellow : C.red;
      const pc = (v) => (v <= 1 ? C.green : v < 3 ? C.yellow : C.red);
      const pv = POLLEN.map(([id, icon]) => [id, icon, num(H.states[id] && H.states[id].state), (H.states[id] && H.states[id].attributes.friendly_name) || '']);
      const polMax = Math.max(...pv.map((p) => p[2]));
      const chips = pv.map(([id, icon, v, n]) => { const c = pc(v), f = Math.max(0, Math.min(100, v / 3 * 100));
        return `<div data-more="${id}" title="${esc(n)}">${ico(icon, '', v === 0 ? 'var(--secondary-text-color)' : c)}<span class="dt">${[1, 2, 3].map((k) => `<i style="${v >= k - 0.5 ? `background:${c}` : ''}"></i>`).join('')}</span></div>`; }).join('');
      out.push(this._fold('klima', 'Klima',
        this._row(E.temp_trend, tPic ? `<wsl-anim-svg class="tr" src="${esc(tPic)}"></wsl-anim-svg>` : ico('mdi:thermometer'), `Temperaturtendenz${this._trendSec('temp_trend', E.temp_main, '°C')}`, this._trendSt('temp_trend')) +
        this._row(E.temp, ico('svg:windmesser'), 'Temperatur am Windmesser', `<div class="st">${fmt(temp)} °C</div>`) +
        this._row(E.dewpoint, ico('mdi:water-opacity'), `Taupunkt<span class="sec"><span class="nw">Abstand ${fmt(spread)} °C</span> · <span class="nw">${spread <= 1.5 ? (temp <= 0 ? 'Reif / Nebel bildet sich' : 'Nebel / Tau bildet sich') : spread <= 4 ? 'feuchte Luft' : 'trockene Luft'}</span></span>`,
          `<div class="st">${fmt(dew)} °C</div>`) +
        this._row(E.humidity, ico('mdi:water-percent'), 'Luftfeuchte Außen',
          this._mini(`<span style="color:${hum >= 90 ? C.blue : 'var(--primary-text-color)'}">${hum}</span><small>%</small>`, { min: 0, max: 3, value: spread <= 1.5 ? spread / 1.5 : spread <= 4 ? 1 + (spread - 1.5) / 2.5 : 2 + Math.min(spread - 4, 6) / 6, activeOnly: 'zone',
            zones: [{ to: 1, c: C.blue }, { to: 2, c: C.gray3 }, { to: 3, c: C.gray2 }], ticks: [[0, temp <= 0 ? 'Reif / Nebel' : 'Nebel / Tau', C.blue], [1, 'feucht'], [2, 'trocken']] })) +
        this._row(E.pressure_trend, pPic ? `<wsl-anim-svg class="tr" src="${esc(pPic)}"></wsl-anim-svg>` : ico('mdi:gauge'), `Luftdrucktendenz${this._trendSec('pressure_trend', E.pressure, 'hPa', `${fmt(prs)} hPa`, this._p12 != null ? ` · <span class="nw"><b style="color:${this._p12 > 0 ? C.red : this._p12 < 0 ? C.blue : 'var(--primary-text-color)'};font-weight:500">${this._p12 > 0 ? '+' : this._p12 < 0 ? '−' : '±'}${fmt(Math.abs(this._p12))} hPa</b> in 12 h</span>` : '', true)}`,
          this._mini(`<span style="color:${this._trendCol(pT)}">${esc(pT)}</span>`, { min: 980, max: 1040, value: Math.max(980, Math.min(1040, prs)), activeOnly: 'zone',
            maxValue: p3 != null ? Math.max(980, Math.min(1040, prs - p3)) : null,
            zones: [{ to: 1000, c: C.blue }, { to: 1020, c: C.gray3 }, { to: 1040, c: hSon ? C.yellow : '#e5e5ea' }], ticks: [[980, '980 hPa · Tief'], [1000, '1000 · normal'], [1020, '1020 · Hoch (' + (hSon ? (hNacht ? 'klar' : 'sonnig') : 'stabil') + ')']] }) + pHint) +
        `<div class="r" data-more="${POLLEN[0][0]}"><div class="bd">${ico('mdi:flower-pollen')}</div><div class="nm">Pollen-Index</div>
          <div class="st" style="color:${pc(polMax)}">${polMax === 0 ? 'keine Belastung' : polMax <= 1 ? 'geringe Belastung' : polMax < 3 ? 'mittlere Belastung' : 'hohe Belastung'}</div>
          <div class="bar"><div class="vp">${chips}</div></div></div>`));

      /* ---------- Niederschlag ---------- */
      const st = this._v('rain_start');
      const peg = num(this._v('pegel')), pTr = num(this._v('pegel_trend'));
      const pRate = this._d3 && this._d3[E.pegel] ? this._d3[E.pegel].d : null, pm = this._pmax;
      const pegC = peg >= 70 ? C.red : peg >= 50 ? C.yellow : peg >= 30 ? C.blue : ''; // v2.71: ab 30 cm blau (Vorstufe)
      const pW = peg >= 30 ? wnL(pegC, pTr > 0 ? 'mdi:waves-arrow-up' : 'mdi:waves', peg >= 70 ? 'Hoher Pegel Elmbach' : peg >= 50 ? 'Erhöhter Pegel Elmbach · Meldestufe I' : 'Pegel Elmbach leicht erhöht', `${fmt(peg)} cm, ${pTr > 0 ? 'steigt' : pTr < 0 ? 'fällt' : 'gleichbleibend'}`) : '';
      out.push(this._fold('niederschlag', 'Niederschlag',
        this._row(E.rain_prob, ico('mdi:weather-partly-rainy'), 'Wahrscheinlichkeit Niederschlag', this._ring(num(this._v('rain_prob')), C.blue)) +
        this._row(E.rain_start, ico('mdi:cloud-clock'), 'Beginn Niederschlag', `<div class="st" style="color:${/eisregen/i.test(st) && /fällt/.test(st) ? (C.red || '#ff453a') : /regnet|schneit|fällt/.test(st) ? C.blue : 'var(--primary-text-color)'}">${esc(st)}</div>`) +
        (() => { const rb = this._rainBars(); if (rb && rb.tot <= 0 && !rb.tau && rh <= 0) return ''; // v2.31/v2.35: nur zeigen, wenn es heute geregnet hat
          if (!rb) return rh > 0 ? this._row(E.rain_hour, ico('mdi:weather-pouring', rh >= 7 ? 'a-rain' : '', rh >= 7 ? C.blue : ''), 'Regen letzte Stunde', `<div class="st">${fmt(rh)}<small>mm</small></div>` + rW) : '';
          // v2.30: Regen je Stunde (24 Balken, Farbverlauf, Tippen/Wischen zeigt Uhrzeit + Menge) statt Skala 'Regen letzte Stunde'
          return this._row(E.rain_day, (rh >= 7 ? ico('mdi:weather-pouring', 'a-rain', C.blue) : rb.tau && rb.tot <= 0 ? ico('mdi:snowflake-melt', '', C.gray3) : ico('mdi:chart-bar')), `Regen je Stunde<span class="sec">${rb.sub}${(() => { const rn = this._v('rain_artefakt') === 'on' ? 0 : num(this._v('rain_now')); return rn > 0 ? `<br><span class="nw">jetzt <b style="color:${C.blue};font-weight:500">${fmt(rn)} mm/h</b></span>` : ''; })()}</span>`, `<div class="st2" style="padding-top:10px"><div class="st">${fmt(rb.tot)}<small>mm gesamt</small></div></div>` + rb.html + rW); })() +
        this._row(E.pegel, ico(pTr > 0 ? 'mdi:waves-arrow-up' : pTr < 0 ? 'mdi:wave-arrow-down' : 'mdi:waves', pTr > 0 ? 'a-up' : pTr < 0 ? 'a-down' : '', pegC),
          `Pegelstand Elmbach${pm ? `<span class="sec"><span class="nw">max. heute <i class="dsh"></i><b style="color:${pm.v >= 70 ? C.red : pm.v >= 50 ? C.yellow : 'var(--primary-text-color)'};font-weight:500">${fmt(pm.v)} cm</b></span> <span class="nw">um ${hhmm(pm.t)}</span></span>` : ''}`,
          `<div class="st2" style="flex-direction:row;align-items:flex-start;gap:10px;padding:10px 0 4px"><div style="text-align:right"><div class="st"><span style="color:${pegC || 'var(--primary-text-color)'}">${fmt(peg)}</span><small>cm</small></div>
            <div style="font-size:12px;color:${pTr > 0 ? C.red : pTr < 0 ? C.blue : 'var(--secondary-text-color)'}"><span class="${pTr > 0 ? 'a-up' : pTr < 0 ? 'a-down' : ''}" style="display:inline-block;font-size:11px;font-weight:600;margin-right:2px">${pTr > 0 ? '↑' : pTr < 0 ? '↓' : '→'}</span>${pTr > 0 ? 'steigt' : pTr < 0 ? 'fällt' : 'gleich'}</div>${pRate != null ? `<div style="font-size:12px;color:var(--secondary-text-color);font-variant-numeric:tabular-nums">${pRate > 0 ? '+' : pRate < 0 ? '−' : '±'}${fmt(Math.abs(pRate))} cm/h</div>` : ''}</div>${this._pegel(peg, pm ? pm.v : null)}</div>` + pW), rW + pW));

      /* ---------- Blitze ---------- */
      const cnt = num(this._v('lightning')), act = cnt >= 1, dist = num(this._v('lightning_dist'));
      const li = this._v('lightning_last'); let lt = '–';
      // v2.48: Blitz gilt als aktuell bis 30 min nach dem letzten registrierten Blitz
      const bRec = act && !!li && !isNaN(Date.parse(li)) && Date.now() - Date.parse(li) <= 1800000;
      if (li && !isNaN(Date.parse(li))) { const d = new Date(li); lt = `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.${d.getFullYear()} ${hhmm(d)}`; }
      const bW = bRec && dist < 30 ? wnL(dist < 10 ? C.red : dist < 20 ? C.orange : C.yellow, 'mdi:weather-lightning', `Gewitter in ${dist} km`, `${cnt} ${cnt === 1 ? 'Blitz' : 'Blitze'} erfasst${lt !== '–' ? ', letzter um ' + lt.slice(-5) : ''}`) : '';
      out.push(this._fold('blitze', 'Blitze',
        this._row(E.lightning, ico('mdi:weather-lightning', bRec ? 'a-bolt' : '', act ? C.blue : ''), 'Blitze',
          `<div class="st" style="color:${act ? C.blue : 'var(--primary-text-color)'}">${esc((this._tv && 'lightning' in this._tv ? '' : this._a('lightning', 'sprechender_status')) || this._v('lightning'))}</div>`) +
        this._row(E.lightning_last, ico('mdi:flash'), 'Letzter Blitz', `<div class="st">${lt}</div>`) +
        this._row(E.lightning_dist, ico('mdi:signal-distance-variant'), 'Entfernung Blitze',
          this._mini(`<span style="color:${act ? (dist < 10 ? C.red : dist < 20 ? C.orange : dist < 30 ? C.yellow : 'var(--primary-text-color)') : 'var(--primary-text-color)'}">${dist}<small>km</small></span>`,
            { min: 0, max: 40, value: Math.min(dist, 40), activeOnly: act ? 'zone' : 'none', zones: [{ to: 10, c: C.red }, { to: 20, c: C.orange }, { to: 30, c: C.yellow }, { to: 40, c: C.gray }], ticks: [[0, '<ha-icon icon="mdi:home"></ha-icon>'], [10, '10 km'], [20, '20'], [30, '30'], [40, '40']] }) + bW), bW));

      /* ---------- Wind ---------- */
      const ws = num(this._v('wind')), wmax = E.wind_max && this._s('wind_max') ? num(this._v('wind_max')) : null;
      const g = num(this._v('gust')), gm = num(this._v('gust_max'));
      // v2.38: gemeinsame Skala fuer Wind und Boe – jede Beaufort-Stufe gleich breit; Farben nach DWD-Stufen (Windboeen 50, Sturm 62, schwerer Sturm 89, Orkan 118)
      const WC = (v) => (v < 50 ? C.green : v < 65 ? C.yellow : v < 105 ? C.orange : v < 140 ? C.red : C.purple), gC = WC;
      // v2.41: Mittelwind nach Beaufort/Kuestenwarnung (Starkwind Bft 6 ab 39, Sturm Bft 8 ab 62, schwerer Sturm ab 89, Orkan ab 118); Boee nach DWD
      const WM = (v) => (v < 39 ? C.green : v < 62 ? C.yellow : v < 89 ? C.orange : v < 118 ? C.red : C.purple), wC = WM(ws);
      const BU = [1, 6, 12, 20, 29, 39, 50, 62, 75, 89, 103, 118, 160], bft = (v) => { if (!(v > 0)) return 0; let b = 0; while (b < 12 && v >= BU[b]) b++; const lo = b ? BU[b - 1] : 0, hi = BU[b]; return Math.min(13, b + Math.min(1, (v - lo) / (hi - lo))); };
      const lc = (k) => { const s = this._s(k); return s && s.last_changed ? new Date(s.last_changed) : null; };
      const gz = [{ to: bft(50), c: C.green }, { to: bft(65), c: C.yellow }, { to: bft(105), c: C.orange }, { to: bft(140), c: C.red }, { to: 13, c: C.purple }], gt = [[0, '0 km/h'], [bft(20), '20'], [bft(50), '50'], [bft(65), '65'], [bft(105), '105'], [bft(140), '140']];
      const wz = [{ to: bft(39), c: C.green }, { to: bft(62), c: C.yellow }, { to: bft(89), c: C.orange }, { to: bft(118), c: C.red }, { to: 13, c: C.purple }], wt = [[0, '0 km/h'], [bft(20), '20'], [bft(39), '39'], [bft(62), '62'], [bft(89), '89'], [bft(118), '118']];
      const LV = [null, C.yellow, C.orange, C.red, C.purple];
      // v2.45: Warnung nach gefiltertem Wert – Boee: 90. Perzentil 30 min (einzelner Ausreisser zaehlt nicht), Mittelwind: 10-min-Median
      const okv = (k) => { const v = this._v(k); return v !== '' && !isNaN(parseFloat(v)); };
      const gP = okv('gust_p90') ? num(this._v('gust_p90')) : g, w10 = okv('wind_10') ? num(this._v('wind_10')) : ws;
      const gT = gP >= 140 ? 140 : gP >= 120 ? 120 : gP >= 105 ? 105 : gP >= 90 ? 90 : gP >= 65 ? 65 : 50;
      const gN = gP >= 140 ? ['Extreme Orkanböen', 4] : gP >= 120 ? ['Orkanböen', 3] : gP >= 105 ? ['Orkanartige Böen', 3] : gP >= 90 ? ['Schwere Sturmböen', 2] : gP >= 65 ? ['Sturmböen', 2] : gP >= 50 ? ['Windböen', 1] : null;
      const mN = w10 >= 118 ? ['Orkan', 4] : w10 >= 103 ? ['Orkanartiger Sturm', 3] : w10 >= 89 ? ['Schwerer Sturm', 3] : w10 >= 75 ? ['Sturm', 2] : w10 >= 62 ? ['Stürmischer Wind', 2] : w10 >= 50 ? ['Steifer Wind', 1] : w10 >= 39 ? ['Starker Wind', 1] : null;
      const wG = gN ? wnL(LV[gN[1]], 'mdi:weather-dust', gN[0], `in den letzten 30 Min. mehrmals über ${gT} km/h · max. heute ${fmt(gm, 0)} km/h${lc('gust_max') ? ' um ' + hhmm(lc('gust_max')) : ''}`) : '';
      const wM = mN ? wnL(LV[mN[1]], 'mdi:windsock', mN[0], `Mittelwind ${fmt(w10, 0)} km/h (10 Min.)`) : '';
      out.push(this._fold('wind', 'Wind',
        this._row(E.wind, ico('mdi:windsock', ws >= 39 ? (ws >= 62 ? 'a-sock fast' : 'a-sock') : '', ws >= 39 ? wC : ''), `Windstärke<span class="sec"><b style="color:${wC};font-weight:500">${fmt(ws, 0)} km/h</b>${wmax != null ? `<br><span class="nw">max. heute <i class="dsh"></i><b style="color:${WM(wmax)};font-weight:500">${fmt(wmax, 0)} km/h</b></span>${lc('wind_max') ? ' <span class="nw">um ' + hhmm(lc('wind_max')) + '</span>' : ''}` : ''}</span>`,
          this._mini(`<span style="color:${wC}">${esc(this._v('wind_text'))}</span>`, { min: 0, max: 13, value: bft(ws), maxValue: wmax != null ? bft(wmax) : null, zones: wz, ticks: wt }) + wM) +
        this._row(E.gust, ico('mdi:weather-dust', g >= 50 ? (g >= 65 ? 'a-gust fast' : 'a-gust') : '', g >= 50 ? gC(g) : ''),
          `Windböe<span class="sec"><span class="nw">max. heute <i class="dsh"></i><b style="color:${gC(gm)};font-weight:500">${fmt(gm, 0)} km/h</b></span>${lc('gust_max') ? ' <span class="nw">um ' + hhmm(lc('gust_max')) + '</span>' : ''}</span>`,
          this._mini(`<span style="color:${gC(g)}">${fmt(g, 0)}</span><small>km/h</small>`, { min: 0, max: 13, value: bft(g), maxValue: bft(gm), zones: gz, ticks: gt }) + wG), wM + wG));
      return out.join('');
    }
  }

  customElements.define(TAG, WetterstationListeCard);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: TAG, name: 'Wetterstation Liste', description: 'Wetterstation als Entitaetenliste mit Mini-Skalen' });
})();

// ---------- visueller Editor (29.11.2026): Felder fuer die wichtigsten Optionen, alle uebrigen unter 'Weitere Optionen' ----------
(() => {
  const TAG = "wetterstation-liste-card", SCHEMA = [{"name": "title", "selector": {"text": {}}}, {"name": "kaesten", "selector": {"boolean": {}}}, {"name": "entities", "selector": {"object": {}}}], LBL = {"title": "Titel", "kaesten": "Zeilen als Kästen", "entities": "Sensoren"};
  if (customElements.get(TAG + '-editor')) return;
  const known = new Set(), walk = (a) => a.forEach((s) => { if (s.schema) walk(s.schema); else known.add(s.name); }); walk(SCHEMA);
  const SKIP = ['type', 'uix', 'card_mod', 'visibility', 'grid_options', 'view_layout', 'layout_options', 'disabled'];
  const sel = (v) => (typeof v === 'boolean' ? { boolean: {} } : typeof v === 'number' ? { number: { mode: 'box', step: 'any' } }
    : typeof v === 'string' ? (/^[a-z_]+\.[a-z0-9_]+$/.test(v) ? { entity: {} } : { text: {} }) : { object: {} });
  class Ed extends HTMLElement {
    setConfig(c) {
      this._c = Object.assign({}, c || {});
      if (!this._x) this._x = Object.keys(this._c).filter((k) => !known.has(k) && !SKIP.includes(k)).map((k) => ({ name: k, selector: sel(this._c[k]) }));
      this._r();
    }
    set hass(h) { this._h = h; this._r(); }
    _r() {
      if (!this._h || !this._c) return;
      if (!this._f) {
        const f = this._f = document.createElement('ha-form');
        f.computeLabel = (s) => LBL[s.name] || s.name;
        f.schema = this._x.length ? SCHEMA.concat([{ type: 'expandable', name: '', flatten: true, title: 'Weitere Optionen', schema: this._x }]) : SCHEMA;
        f.addEventListener('value-changed', (ev) => {
          const v = Object.assign({}, ev.detail.value); Object.keys(v).forEach((k) => { if (v[k] === '' || v[k] == null) delete v[k]; });
          this._c = v; this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: v }, bubbles: true, composed: true }));
        });
        this.appendChild(f);
      }
      this._f.hass = this._h; this._f.data = this._c;
    }
  }
  customElements.define(TAG + '-editor', Ed);
  const C = customElements.get(TAG);
  if (C && !C.getConfigElement) C.getConfigElement = () => document.createElement(TAG + '-editor');
})();
