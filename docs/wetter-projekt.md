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
- Wettertext erscheint wie Apple Intelligence (seit 07.12.2026, Option `tippen_v2`): Wort für Wort in Schüben wie beim KI-Streaming (1–3 Wörter am Stück, 30 ms auseinander, 0,05–0,13 s Pause, nach Satzende +0,2 s, gesamt ca. 3 s; Zufall fest je Text). Jedes Wort wird an Ort und Stelle aus ganz leichter Unschärfe (0,12 em) scharf (0,55 s, kein Aufsteigen), taucht himmelblau `#5aa8ff` auf und glüht leuchtgrün `#4cf08a` aus, mit dezentem, engem Glow in der Wortfarbe (`text-shadow: 0 0 .14em currentColor`) (Farbwechsel 1,15 s, Grün verglimmt langsam, Farbebene gesamt 2,3 s). Nur CSS-Animationen; Safari: keine Variablen/Clip-Text in Keyframes, Schrift nur über Deckkraft/Unschärfe (am Ende `filter:none`). Kein Tipp-Cursor.
- ELMO-Schriftzug (seit 07.12.2026): grau in Ruhe, halbfett, ELMO-Verlauf mit hellem Blau (`#2196f3 0 % → #2f7dff 30 % → #30d158 62 % → #00e5ff`, kein Dunkelblau – verschwindet auf dem Glas) blendet alle 10 s weich ein (je ca. 2 s ein, 2 s voll, 2 s aus); kein Filter auf der Verlaufsschrift (Safari). Beim Sprechen bleibt der Schriftzug unverändert.
- Grüner Punkt neben ELMO (= ELMO ist aufmerksam): 3 px neben ELMO, atmet ruhig (3,5 s, gedimmt ↔ hell, leicht größer mit Schein), kein Ring. Während der Wettertext erscheint, „spricht“ der Punkt: pulsiert im Silben-Takt (kurz – kurz – lang – Pause, 1,8 s, bis 150 %) und wechselt dabei weich zwischen ELMO-Blau `#2f7dff` und Grün (2,6 s); der Schein außen ist hellblau und eng (max. 3 px), damit er nicht über den Schriftzug läuft. Ist der Text fertig, gibt der Punkt ein Fertig-Signal: heller grüner Puls mit kleinem auslaufendem Ring (0,9 s), danach wieder ruhiges Atmen.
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
