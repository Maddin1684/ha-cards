# Wetter-Projekt (Wetter-Text · ELMO · wetter-doku)

## Wetter-Text

- Template-Sensor `sensor.wetter_dashboard_text`, max. 255 Zeichen, natürliches Deutsch, Aufbau Rückblick / Aktuell / Ausblick in 11 Zeitblöcken.
- Makros `assemble()`, `assemble_priority()`, `fill_rueckblick()`; Varianten-Rotation über Seed.
- Direktes Schreiben in den Helfer per API war unzuverlässig → Template als Datei liefern, Martin fügt im Helfer-Editor ein.
- Stil: Zahlen als Ziffern, keine technischen Angaben (Prozent, „Sonnenstunden“); Astro-Sätze beschreibend und nur in passenden Zeitblöcken; Mond nur im Text, nicht auf ELMO; Trockenperiode im Winter aussetzen; bei Schmelzschnee keine mm; Saharastaub nicht erwähnen.

## ELMO-Karte

- Desktop: `cards/elmo-wetter-card.js` · iPad: `cards/elmo-wetter-ipad.js` (eigene, kleinere Effektgrößen!).
- Zusatzdateien: `elmo-frost-fx.js`, `elmo-sonne-visuell.js`, `elmo-sonnen-cam-card.js`, `elmo-kalibrierung-card.js`, `elmo-preload.js`.
- Radar: `leaflet/elmo-radar-card.js` (Nowcast, Wind, Wolken, Blitze, Flugzeuge).
- Radar-Sparmodus automatisch auf iPhone/iPad (`eco: true/false`): 20 statt 30 Bilder/s, Regen 30 statt 60, ~55 % Windpartikel, Licht-Ebene (soft-light) aus, Nachtlichter ohne Blur, Sonnenstrahlen seltener. Grund: volle Karte liess das iPhone-Dashboard ruckeln und die Verbindung abbrechen.
- Radar-Wolken ziehen in Echtzeit sanft mit dem Wind (`cloud_speed`, Standard 90 = 1 s zeigt 1,5 min Wetter), zeigen die Bewölkung von jetzt, Neuaufbau alle 5 s.
- Radar: Regnet/schneit es auf >35 % des sichtbaren Ausschnitts (Radarbild für jetzt, nicht das abgespielte; zurück unter 25 %, alle 2 s geprüft), werden Wolken-, Licht- und Nebelebene weich ausgeblendet und nicht mehr gerechnet (Leistung; `clouds_in_precip: true` = immer zeigen); unter Regen/Schnee liegt dann eine dichte hellgraue Wolkenschicht (0,86 deckend), damit es nicht durchsichtig wirkt.
- Radar-Niederschlag: Schnee lila (Flieder bis Violett) – Weiß bleibt den Wolken. Darüber dezente Flocken (klein, sinken langsam, nicht mit dem Wind) und Regen wie in der ELMO-Karte: helle Striche mit feinem dunklen Rand, in 3 Stufen nach mm/h (ab 0,1 / 0,7 / 2,5 – mehr und schneller, 120/165/220 px/s), schräg nach Wind (max. 25°); in eigener leichter Zeichenschleife mit voller Bildrate auf eigenem Canvas (Musterkachel + kleine Masken-Canvas, wiederverwendet; nicht im schweren Radar-Takt, sonst ruckelt es). KEINE CSS-mask-image mit wechselnden Bildern – iOS lud die Seite wegen Speicher neu (Canvas-Striche ruckelten auf dem iPhone). Abschaltbar: `snow_flakes: false`, `rain_drops: false`.
- Radar: beim Frontend-Start wird nur die Bilderliste (index.json, 12 s Zeitlimit + 2. Versuch) geholt; Bilder NICHT vorladen (hingen auf dem iPhone bis zum Zeitlimit). Umgerechnete Bilder und Bewegungsfelder bleiben im Speicher (`window.__erPre`) fürs erneute Öffnen. Zusätzlich merkt sich die Karte den letzten Radar (Index + PNGs) im Browser-Cache `er-radar-v1` und zeigt ihn beim Öffnen sofort (max. 3 h alt), bis die frischen Bilder da sind.
- Radar-Countdown („Schnee/Regen in X min“): Wort gilt für den Beginn-Zeitpunkt am Heimatort (Schneefallgrenze vs. Höhe), nicht für die gerade abgespielte Animationszeit.
- Wettertext erscheint wie Apple Intelligence (seit 07.12.2026, Option `tippen_v2`): Wort für Wort in Schüben wie beim KI-Streaming (1–3 Wörter am Stück, 30 ms auseinander, 0,05–0,13 s Pause, nach Satzende +0,2 s, gesamt ca. 3 s; Zufall fest je Text). Jedes Wort wird an Ort und Stelle aus ganz leichter Unschärfe (0,12 em) scharf (0,55 s, kein Aufsteigen), taucht himmelblau `#5aa8ff` auf und glüht leuchtgrün `#4cf08a` aus, mit dezentem, engem Glow in der Wortfarbe (`text-shadow: 0 0 .14em currentColor`) (Farbwechsel 1,15 s, Grün verglimmt langsam, Farbebene gesamt 2,3 s). Nur CSS-Animationen; Safari: keine Variablen/Clip-Text in Keyframes, Schrift nur über Deckkraft/Unschärfe (am Ende `filter:none`). Kein Tipp-Cursor.
- ELMO-Schriftzug (seit 07.12.2026): grau in Ruhe, halbfett, ELMO-Verlauf mit hellem Blau (`#2196f3 0 % → #2f7dff 30 % → #30d158 62 % → #00e5ff`, kein Dunkelblau – verschwindet auf dem Glas) blendet alle 10 s weich ein (je ca. 2 s ein, 2 s voll, 2 s aus); kein Filter auf der Verlaufsschrift (Safari). Beim Sprechen bleibt der Schriftzug unverändert.
- Grüner Punkt neben ELMO (= ELMO ist aufmerksam): 2,2 px, 3 px neben ELMO, mittig zur Schrift (`top:-.1em`), atmet ruhig grün (3,5 s). Während der Wettertext erscheint, „spricht“ er synchron: bei jedem Wort-Schub ein kurzer Blitz, 0,14 s nach dem Start des Schubs, wenn die Wörter sichtbar werden (Hellblau → Blau → Grün, hellblauer enger Schein, max. 3 px, nicht über den Schriftzug). Kurz nach dem letzten Wort Fertig-Signal: heller grüner Puls, dazu läuft ein grüner Ring weit nach außen aus (bis 5,5-fach, 1,4 s, verblasst dabei), danach wieder Atmen.
- Hausbild Schnee (seit 07.12.2026): Kamera sieht Schnee (`sensor.schneedecke` angezuckert/geschlossen oder `binary_sensor.schneefall_kamera`) **oder** `input_boolean.schnee_hausbild` ist an. Den Helfer schaltet die Automation „Schnee-Hausbild steuern“: an nach 20 Min. `binary_sensor.schneefall_nowcast` (Nowcast-Niederschlag + Schnee-Regel wie Wettertext); aus nach 1 h über +2 °C oder wenn eine Kamera-Runde bei Tag keinen Schnee sieht und es nicht schneit. Weather Fusion „snowy“ allein → nur Flocken, Haus Frost. Energie-Karte übernimmt das ELMO-Hausbild, prüft Schnee aber selbst (gleiche Sensoren + `input_boolean.schnee_hausbild`), damit sie auch ohne frisch gezeichnete ELMO-Karte stimmt.
- Wetter-Vorhersage-Karte, Schnee-Effekt (seit 07.12.2026): dezent – 26 kleine Flocken (1,2–2,5 px), max. 60 % Deckkraft, schwacher Schein, 4,5–7 s Fallzeit.
- Schneeflocken iPad (seit 07.12.2026): 0,8–1,3 px, Deckkraft .95, Schein 2,5 px (vorher 0,4–0,8 px, kaum sichtbar). Desktop unverändert.
- ELMO blickt nach Westen; Sonne und Mond immer sichtbar; Sterne ohne Namen, funkeln mit dezentem Strahlenkreuz.

## wetter-doku (Admin-Portal)

- Jede Änderung an Template, ELMO, Kalibrierung oder Automationen bekommt sofort einen datierten Eintrag im Versionsverlauf (neueste oben, vorheriges `<details open>` zuklappen).
- Pfad des Versionsverlaufs vor dem Schreiben per Titel suchen (in Notizen stand mal `sections[1]`, mal `sections[2]`).

## Quellen und Grundsätze

- Station Ecowitt GW1100A am Dachgiebel; Regenmesser ist eine Wippe → misst keinen Schnee.
- Vorhersage bevorzugt aus `weather.weather_fusion_ai_elm`; Nowcast `sensor.dwd_nowcast_minuten_forecast`.
- Sonnenklassifikation: drei Stufen (Bewölkt / Teilweise / Sonnig); Kamera und Martins Meldungen gelten immer als Realität. „Teilweise“ = Sonne scheint durch und Wolken sichtbar, oder häufiger Wechsel hell/dunkel.
- Luftdruck-Bausteine nur aus Druckänderung 12 h, keine Regen-Aussagen daraus.
- Polarlicht: Quelle Theusner (nicht NOAA).
