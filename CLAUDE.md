# Einstieg für Claude

Dieses Repo enthält Martins eigene Home-Assistant-Karten (Elm). Bevor du an Karten, Dashboards oder am Wetter-Projekt arbeitest, lies die passende Datei in `docs/` – nur die, die du für die Aufgabe brauchst:

| Datei | Wann lesen |
|---|---|
| `docs/design.md` | jede Änderung an Optik, Farben, Zeilen, Pillen, Hinweisen |
| `docs/arbeitsweise.md` | vor jedem Schreiben nach HA oder ins Repo (Workflow, Prüfschritte) |
| `docs/karten.md` | um die richtige Karten-Datei zu finden |
| `docs/wetter-projekt.md` | Wetter-Text, ELMO-Karte, wetter-doku, Kalibrierung |

## Die fünf wichtigsten Regeln

1. Antworten auf Deutsch, per „du“, kurz und direkt – lieber fixen als erklären.
2. Neue Designs zuerst als Mockup zeigen; live erst bei „Los“, „baue ein“, „mache das“, „live stellen“.
3. Änderungen immer in **beiden** Dashboards (`lovelace` = „Übersicht“, `dashboard-ipad`).
4. Karten-Code nur als Datei: hier committen, per Downloader nach HA holen, Ressource `?v=` hochzählen. Versionszeile oben in der Datei ergänzen.
5. Vor neuen Helfern/Sensoren prüfen, ob es schon etwas Passendes gibt.

## Pflege

- Neue dauerhafte Entscheidungen (Design, Workflow, neue Karte) am Ende einer Aufgabe hier in `docs/` eintragen – kurz, ohne Verlauf.
- Das Repo ist **öffentlich**: keine Zugangsdaten, Schlüssel, E-Mail-Adressen, User-IDs, Tagesabläufe oder Angaben zu Personen/Hauslage hier ablegen.
