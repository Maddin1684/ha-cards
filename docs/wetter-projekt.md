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
- Radar: Regenstriche (eigene Schleife, kleine Masken-Canvas, 3 Stufen nach mm/h) und Schneeflocken (weiß mit feinem Rand) wieder drin; abschaltbar `rain_drops: false`, `snow_flakes: false`. Keine CSS-mask-image mit wechselnden Bildern (iOS-Speicher).
- Radar-Leistung: Kopfzeile 4x/s neu zeichnen; Flugzeuge jedes Bild (10x/s ruckelt sichtbar), Beschriftungsbreite gemerkt. Regenstriche hellblau mit weichem dunklem Schatten (nicht weiß = wirkt wie Schnee; klarer dunkler Rand sah nicht aus). Deckkraft leichter Regen .35/.55, leichter Schnee .50; Wolken cloud_strength 0,45 (iPad 0,5). Schneeflocken wie wetter-karte-card (1,2–2,5 px, weißer Verlauf, kräftiger bläulicher Schein, ~20 px/s), ohne harten Rand (sonst wie Ortspunkte), nicht lila. Messanzeige mit `perf: true` (nur Admin sichtbar). Flugzeug-Beschriftungen werden je Flugzeug einmal als kleines Bild vorgezeichnet und nur versetzt (iPad-Messung 08.12.: 28,8 fps, 5,9 ms/Bild, Flugzeuge 3,7 ms vorher). Sonnenstrahlen wie ursprünglich (am stärksten bei aufreißender Bewölkung); Sonnenfleck weichgezeichnet. Wolken-Stockwerke (`cloud_layers`) in beiden Dashboards aus – Cirrus bringt fürs Radar wenig und sah wie Strahlen aus. Cirrus (Wolken-Stockwerke) als weicher, breiter Schleier – fein gestreckte Streifen sahen wie wandernde Lichtstrahlen aus. Ortsnamen: weicher dunkler Schatten statt hartem Rand, Städte weiß, Dörfer weiß 75 % und kleiner. Satellitenbild aus Esri-Zoom 9 (`maxNativeZoom: 9`) mit 1 px Kachel-Überlappung – bei Zoom 9,75 sonst Nähte und kastenförmige Ersatzkacheln.
- Radar: Schneefelder lila (Flieder bis Violett), Weiß bleibt den Wolken; Flocken weiß. Regen/Schnee folgt in Elm `binary_sensor.niederschlagsart_schnee` (Template-Helfer, gleiche Regel wie Wettertext/Schneefall Nowcast, aber ohne „es regnet gerade“): weicht das Modell ab, wird dessen Schneefallgrenze überall so verschoben, dass Elm passt (Schnee: 250 m unter Elm, Regen: 150 m darüber; volle 2 h Schleife, dann bis +5 h auslaufend), Option `snow_entity`. „Schnee ab … m“ zeigt die angeglichene Grenze; Legende Regen/Schnee nach überwiegendem Niederschlag im Bild. Countdown-Wort gilt für den Beginn-Zeitpunkt; HA-Bilderliste mit 12 s Zeitlimit + 2. Versuch. Stand sonst wie 4.77.0 – die Umbauten vom 08.12.2026 (Regenstriche, Flocken, Cache, Wolken in Echtzeit, Sparmodus) waren fürs iPhone-Dashboard zu schwer (Ruckeln, Verbindungsabbrüche) und wurden zurückgenommen.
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
