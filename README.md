# ha-cards

Eigene Lovelace-Karten für Martins Home Assistant (Elm).

Enthält nur Karten-Code und Entitätsnamen, keine Zugangsdaten.

## Dokumentation

- [`CLAUDE.md`](CLAUDE.md) – Einstieg und wichtigste Regeln
- [`docs/design.md`](docs/design.md) – Farben, Zeilen, Pillen, Hinweise
- [`docs/arbeitsweise.md`](docs/arbeitsweise.md) – Workflow, Dashboards, Prüfschritte
- [`docs/karten.md`](docs/karten.md) – alle Karten mit Zweck
- [`docs/wetter-projekt.md`](docs/wetter-projekt.md) – Wetter-Text, ELMO, wetter-doku

## Ablauf

Geänderte Karten liegen unter `cards/`. Home Assistant lädt sie über die Integration „Downloader“
(`downloader.download_file`, Zielordner `/config/www`, Unterordner `cards`, überschreiben) von
`https://raw.githubusercontent.com/Maddin1684/ha-cards/main/cards/<datei>`; danach wird die Dashboard-Ressource
`/local/cards/<datei>?v=<version>` hochgezählt.

| Ordner | Ziel in HA |
|---|---|
| `cards/` | `/config/www/cards/` |
| `leaflet/` | `/config/www/leaflet/` (eigene Radarkarte + Leaflet 1.9.4 unverändert) |
| `python_scripts/` | `/config/python_scripts/` – **nicht** über den Downloader, von Hand kopieren, danach `python_script.reload` |
