// warnung-ticker-card v1.48 (12.12.2026): glas_aus: zweit - schaltet nur die zweite Glas-Schicht (Theme-Variable --ha-card-backdrop-filter-2) ab, die Karte selbst bleibt weichgezeichnet.
// warnung-ticker-card v1.47 (12.12.2026): Testoption glas_aus: true - schaltet den Glas-Weichzeichner aller Karten ab, solange der Ticker angezeigt wird (Ruckel-Test beim Scrollen auf dem iPad).
// warnung-ticker-card v1.46 (08.12.2026): Schein ab Stufe 3 folgt der eckigen Form der Symbol-Kachel (abgerundetes Quadrat) statt rund.
// warnung-ticker-card v1.45 (08.12.2026): Glow ab Stufe 3 als weicher Schein hinter der Symbol-Kachel (Variante D, einmal glimmen, 1,8 s) statt Lichtring.
// warnung-ticker-card v1.44 (08.12.2026): Glow ab Stufe 3 jetzt als Lichtring an der Symbol-Kachel (Variante A) statt Leisten-Glimmen.
// warnung-ticker-card v1.43 (08.12.2026): Kurzer Glow der Leiste (Schein rundherum + Farbschimmer von links, ca. 1,3 s), wenn eine Meldung ab Stufe 3 hereinlaeuft.
// warnung-ticker-card v1.42 (07.12.2026): Symbolwechsel weich – altes Symbol blendet aus, neues blendet ein und waechst leicht auf.
// warnung-ticker-card v1.41 (07.12.2026): Tempo etwas langsamer – Standard 150 statt 180 px/s.
// warnung-ticker-card v1.40 (07.12.2026): Ticker liegt in der Stapelreihenfolge ueber den Nachbarkarten – ELMO-Effekte direkt darunter liessen ihn auf dem iPad ruckeln.
// warnung-ticker-card v1.39 (07.12.2026): Modus klassisch (modus: klassisch) – Technik wie der alte YAML-Ticker: kleine Einzel-Elemente, alle vorab gezeichnet, kein Band, kein Rand-Verlauf.
// warnung-ticker-card v1.38 (07.12.2026): Testoptionen maske: false und ebene: false (Ruckel-Suche auf dem iPad).
// warnung-ticker-card v1.37 (07.12.2026): Symbol und Punkte wechseln rechtzeitig, bevor die naechste Meldung hereinlaeuft.
// warnung-ticker-card v1.36 (07.12.2026): Ruckeln behoben – alle Meldungen auf einem durchgehenden Band (CSS-Animation, einmal gezeichnet), keine Luecken mehr beim Wechsel; v1.35-Ebenen-Trick zurueck.
// warnung-ticker-card v1.35 (07.12.2026): Lauftext ruckelfrei – Strecke in festen Pixeln statt calc(%), Laufbereich als eigene Grafik-Ebene (contain).
// warnung-ticker-card v1.34 (07.12.2026): Jede Meldung laeuft mit gleichem Tempo (180 px/s, Option speed) statt fester 4 s – lange Texte rasen nicht mehr.
// warnung-ticker-card v1.33 (07.12.2026): DWD-Vorabinformationen (sensor.stadt_schluchtern_vorwarnstufe, Option vorab_sensor) laufen im Ticker mit und stehen in der Warnkarte ('Vorabinformation · Stufe x').
// warnung-ticker-card v1.32 (06.12.2026): Warnkarten-Fenster laesst sich zuverlaessig am X schliessen – X reagiert direkt auf Touch, Fenster liegt ganz oben (ueber Kopfleisten), nie zwei Fenster uebereinander, Abstand zur Notch.
// warnung-ticker-card v1.31 (05.12.2026): Einsatz – roter Glow pulsiert jetzt sichtbar um den Ticker (wie Kamera-Karte); vorher vom Theme verdeckt.
// warnung-ticker-card v1.30 (04.12.2026): Einsatz 'seit …' mit Tag, wenn nicht von heute.
// warnung-ticker-card v1.29 (03.12.2026): Fenster schliesst nur noch ueber das X (kein Wischen, kein Tippen daneben).
// warnung-ticker-card v1.28 (03.12.2026): Kopfzeile mit Schliessen-Knopf bleibt beim Scrollen oben stehen.
// warnung-ticker-card v1.27 (02.12.2026): Warnkarte auch von aussen aufrufbar (window.warnkarteOeffnen) – fuer das Kartensymbol in den Warnungen der Wetterkarte.
// warnung-ticker-card v1.26 (02.12.2026): Warnkarte liegt ueber allem; solange sie offen ist, blendet sich die Personen-Leiste aus (Ereignis 'warnkarte-fenster').
// warnung-ticker-card v1.25 (02.12.2026): Warnkarte ohne Quellenhinweis-Rest unten links; Suedspitze (Allgaeu) nicht mehr abgeschnitten.
// warnung-ticker-card v1.24 (02.12.2026): Warnkarte im Apple-Stil – schwebendes Glas-Fenster, Liste 'Für Elm' wie Einstellungen (aufklappbar), Elm wie Polarlicht (gruener Punkt, gruen pulsierender Ring), Deutschland auf volle Breite, nach unten wischen schliesst.
// warnung-ticker-card v1.23 (02.12.2026): Warnkarte ohne Sprung zum DWD-Original (Karte nicht mehr antippbar).
// warnung-ticker-card v1.22 (02.12.2026): Tipp auf den Ticker oeffnet die DWD-Warnkarte (Fenster von unten, Apple-Farben 38 %, Kreisgrenzen dezent, Elm markiert) mit den Warnungen fuer Elm; kleiner Pfeil rechts. Option karte: false schaltet ab.
// warnung-ticker-card v1.21 (01.12.2026): aktive DWD-Warnung mit Restzeit ('bis 18:00 · noch 2 Std. 15 Min.', bis 12 Std. vorher); Feuerwehr-Einsatz mit Beginn und Dauer ('seit 14:32 · 38 Min.').
// warnung-ticker-card v1.20 (29.11.2026): Warn-Symbole werden vorab geladen und wiederverwendet - erscheinen sofort im Kasten.
// warnung-ticker-card v1.19 (29.11.2026): visueller Editor (wichtigste Felder + Weitere Optionen).
// warnung-ticker-card v1.18 (29.11.2026): Punkte dezenter und transparenter (Pille 13 px, Fuellung 62 % Weiss).
// v1.17 (29.11.2026): Punkte rechts – der aktive wird zur Pille und fuellt sich waehrend der Anzeigedauer, dann Wechsel.
// v1.16 (29.11.2026): hoeher eingestufte Vorwarnung, die in den naechsten 3 Std. beginnt (Option vorwarnung_vorn), steht vor den aktuellen DWD-Warnungen.
// v1.15 (29.11.2026): Reihenfolge Feuerwehr > NINA > DWD aktiv nach Stufe > Vorwarnungen.
// v1.14 (29.11.2026): Symbol-Kachel 28 px (Symbol 18 px, NINA-Logo 21 px) wie Entitaeten-Symbole, Karte 56 px hoch.
// v1.13 (29.11.2026): wieder eigene Karte im Kartenstil, 72 px hoch (Kartenradius wirkt nicht mehr wie Pille), Symbol-Kachel 36 px.
// v1.12 (29.11.2026): Form wie die Entitaeten-Bereiche (Radius 14, Apple-Grau 12 %, keine Kartenflaeche, 56 px hoch).
// v1.11 (29.11.2026): Symbol-Kachel kleiner (34 statt 40 px, Symbol 21 px, NINA-Logo 25 px).
// v1.10 (29.11.2026): Stufe 4 / NINA Extreme in Apple Lila #bf5af2.
// v1.9 (29.11.2026): Stufe 4 / NINA Extreme in hellem Magenta #ff2d95 statt Weinrot (auf dunklem Hintergrund lesbar).
// v1.8 (29.11.2026): Doppeltipp auf den Ticker waehrend eines Feuerwehr-Einsatzes -> Frage 'Einsatz beenden?' (Ja/Nein), nur fuer den Benutzer aus beenden_user (Standard Martin).
// v1.7 (29.11.2026): Stand v1.6 + Vorwarnung mit Countdown ('ab 18:00 · in 2 Std. 15 Min.', unter 1 Std. 'in 45 Min.').
// v1.6 (29.11.2026): NINA-Kachel ohne Rand.
// v1.5 (29.11.2026): NINA-Logo auf leicht transparenter grauer Kachel mit feinem Rand; Testschalter unter der Karte; Einsatz-Rand wie Kamera-Vorschau (feine rote Linie, Glow nach aussen pulsiert), Feuerwehrauto im selben Takt.
// v1.4 (29.11.2026): Ticker wieder in normaler Karte (Kartenhintergrund wie der bisherige Ticker); Rand-Blinken und Feuerwehrauto blinken im selben Takt.
// v1.3 (29.11.2026): Wechsel erst, wenn der Text wirklich ganz links hinaus ist (Weg aus der echten Textbreite, auch wenn sie sich nach dem Laden aendert); Feuerwehr links als rotes Warndreieck ohne Blinken.
// v1.2 (29.11.2026): Lauftext ueber Web-Animation (laeuft auf der Grafikkarte, ruckelt nicht wenn HA beschaeftigt ist); bei Feuerwehr-Einsatz dauerhaft blinkendes Feuerwehr-Symbol neben den Punkten.
// v1.1 (29.11.2026): je Warnung 4 s von rechts herein und links hinaus, dann Wechsel (wie bisher); Rand rundum, nichts mehr oben abgeschnitten; Feuerwehr-Symbol mdi:fire-truck rot.
// v1.0 (29.11.2026): Warnungs-Ticker als eigene Karte (Konzept: claude/warnung-ticker-konzept.md).
// Endlos-Laufband von rechts: alle Warnungen (Feuerwehr > NINA > DWD) laufen gleichmaessig hintereinander durch,
// Symbol links passend zur vorderen Warnung, Punkte rechts zeigen welche. Feuerwehr-Einsatz: Rand und Symbol blinken.
// DWD: Stufe als Pille, Ueberschrift in Warnfarbe, Zeitraum grau; beginnt die Warnung spaeter, steht 'ab xx:xx' als umrandete Pille davor.
// NINA mit eigenem Logo ohne Hinterlegung. Icons nach der DWD-Icon-Map des bisherigen Tickers.
// Konfiguration: test: true -> Testleiste mit Schaltern; speed (px/s, Standard 150 – gleiches Tempo fuer jede Meldung); nina_logo, fw_logo.
// Zeitangabe fuer Hinweise: heute 'seit 22:30 Uhr', sonst 'seit gestern 22:30 Uhr', 'seit Montag 22:30 Uhr', aelter 'seit 28.11. 22:30 Uhr'
const SEIT_TXT = (t) => { const d = new Date(t); if (isNaN(d)) return ''; const n = new Date(), dd = Math.round((new Date(n.toDateString()) - new Date(d.toDateString())) / 864e5);
  const tag = dd <= 0 ? '' : dd === 1 ? 'gestern ' : dd < 7 ? ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'][d.getDay()] + ' ' : d.getDate() + '.' + (d.getMonth() + 1) + '. ';
  return 'seit ' + tag + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0') + ' Uhr'; };
(() => {
  const TAG = 'warnung-ticker-card';
  if (customElements.get(TAG)) return;

  const STICHWORT_TEXT = {
    'F1': 'Kleinfeuer', 'F2': 'Gebäudebrand', 'F2 Y': 'Gebäudebrand – Menschenleben in Gefahr', 'F3': 'Ausgedehnter Brand in Sondergebäuden',
    'F3 Y': 'Ausgedehnter Brand – Menschenleben in Gefahr', 'F4': 'Großbrand mit Großschadenslage', 'F BMA': 'Brandmeldeanlage ausgelöst',
    'F RWM': 'Rauchwarnmelder ausgelöst', 'F BUS Y': 'Busbrand – Menschenleben in Gefahr', 'F FLUG 1 Y': 'Brand nach Flugunfall eines kleineren Luftfahrzeugs',
    'F FLUG 2 Y': 'Brand nach Flugunfall eines Großflugzeugs', 'F GAS 1': 'Brand einer Gasflasche oder Gasleitung', 'F GAS 2': 'Brand eines Gasbehälters oder Gastransportfahrzeugs',
    'F LKW': 'Brand eines schweren Fahrzeugs', 'F ZUG': 'Brand eines Schienenfahrzeugs', 'F ZUG Y': 'Schienenfahrzeugbrand – Menschenleben in Gefahr',
    'F SCHIFF 1': 'Brand eines Sportboots', 'F SCHIFF 2': 'Brand eines Frachtschiffs', 'F SCHIFF 2 Y': 'Schiffsbrand – Menschenleben in Gefahr',
    'F SCHIFF 2 GEFAHR': 'Schiffsbrand mit Gefahrgut', 'F WALD 1': 'Vegetationsbrand mit geringer Ausbreitungsgefahr', 'F WALD 2': 'Vegetationsbrand mit Ausbreitungsgefahr',
    'H1': 'Kleine technische Hilfeleistung', 'H1 Y': 'Hilfeleistung – Menschenleben in Gefahr', 'H2': 'Größere technische Hilfeleistung',
    'H ABST Y': 'Person in Absturzgefahr', 'H ELEK': 'Unfall in elektrischer Anlage', 'H EINST Y': 'Einsturz oder Verschüttung – Menschenleben in Gefahr',
    'H KLEMM 1 Y': 'Person eingeklemmt oder verschüttet', 'H KLEMM 2 Y': 'Mehrere Personen eingeklemmt oder verschüttet',
    'H E-CALL Y': 'Automatischer Fahrzeugnotruf – möglicher Verkehrsunfall', 'H ZUG 1 Y': 'Personenrettung nach Schienenverkehrsunfall',
    'H ZUG 2 Y': 'Schwerer Schienenverkehrsunfall – viele Menschenleben in Gefahr', 'H GAS 1': 'Gasgeruch – Verdacht auf Gasaustritt', 'H GAS 2': 'Unfall mit Gasaustritt',
    'H GEFAHR 1': 'Gefahrstoffaustritt in begrenztem Umfang', 'H GEFAHR 2': 'Gefahrstoffaustritt in großem Umfang', 'H RADIOAKTIV': 'Unfall mit radioaktiven Stoffen',
    'H ÖL FLUSS': 'Ölverschmutzung auf einem Fluss', 'H ÖL WASS': 'Ölverschmutzung auf einem Gewässer', 'H FLUSS': 'Technische Hilfeleistung auf einem Fluss',
    'H FLUSS Y': 'Menschenrettung aus einem Fluss', 'H WASS Y': 'Menschenrettung aus einem Gewässer', 'H SCHIFF': 'Schiffsunfall',
    'H SCHIFF 1 Y': 'Schiffsunfall – Menschenleben in Gefahr', 'H SCHIFF 2 Y': 'Schiffsunfall – viele Menschenleben in Gefahr',
    'H UNWETTER STURM': 'Unwetterschäden durch Wind, Schnee oder Hagel', 'H UNWETTER WASSER': 'Wasserschäden durch Unwetter',
  };
  const kwNorm = (k) => String(k || '').toUpperCase().replace(/[^A-Z0-9ÄÖÜ]/g, '');
  const KW = {}; Object.keys(STICHWORT_TEXT).forEach((k) => { KW[kwNorm(k)] = STICHWORT_TEXT[k]; });

  // Icon-Map aus dem bisherigen Ticker (DWD-Ereigniscode -> mdi)
  const ICONS = {
    11: 'mdi:weather-windy', 12: 'mdi:weather-windy', 13: 'mdi:weather-windy', 14: 'mdi:weather-windy', 15: 'mdi:weather-windy', 16: 'mdi:weather-windy',
    22: 'mdi:thermometer-chevron-down', 82: 'mdi:thermometer-chevron-down',
    31: 'mdi:weather-lightning', 33: 'mdi:weather-lightning-rainy', 34: 'mdi:weather-lightning-rainy', 36: 'mdi:weather-lightning-rainy', 38: 'mdi:weather-lightning-rainy',
    40: 'mdi:weather-lightning-rainy', 41: 'mdi:weather-lightning-rainy', 42: 'mdi:weather-lightning-rainy', 44: 'mdi:weather-lightning-rainy', 45: 'mdi:weather-lightning-rainy',
    46: 'mdi:weather-hail', 48: 'mdi:weather-hail', 49: 'mdi:weather-hail', 90: 'mdi:weather-lightning', 91: 'mdi:weather-lightning-rainy', 92: 'mdi:weather-lightning-rainy',
    93: 'mdi:weather-lightning-rainy', 95: 'mdi:weather-hail', 96: 'mdi:weather-hail',
    51: 'mdi:weather-windy', 52: 'mdi:weather-windy', 53: 'mdi:weather-windy', 54: 'mdi:weather-windy', 55: 'mdi:weather-windy', 56: 'mdi:weather-windy', 57: 'mdi:weather-windy', 58: 'mdi:weather-windy',
    59: 'mdi:weather-fog',
    61: 'mdi:weather-pouring', 62: 'mdi:weather-pouring', 63: 'mdi:weather-pouring', 64: 'mdi:weather-pouring', 65: 'mdi:weather-pouring', 66: 'mdi:weather-pouring',
    70: 'mdi:weather-snowy', 71: 'mdi:weather-snowy', 72: 'mdi:weather-snowy-heavy', 73: 'mdi:weather-snowy-heavy', 74: 'mdi:weather-snowy-heavy', 75: 'mdi:weather-snowy-heavy', 76: 'mdi:weather-snowy-heavy',
    83: 'mdi:snowflake-thermometer', 84: 'mdi:car-traction-control', 85: 'mdi:car-traction-control', 86: 'mdi:car-traction-control', 87: 'mdi:car-traction-control',
    88: 'mdi:snowflake-melt', 89: 'mdi:snowflake-melt', 98: 'mdi:alert', 99: 'mdi:alert',
    246: 'mdi:sun-wireless', 247: 'mdi:sun-thermometer', 248: 'mdi:sun-thermometer',
  };
  const iconOf = (code) => ICONS[Number(code)] || 'mdi:alert';
  const LV = { 1: '#ffd60a', 2: '#f56300', 3: '#ff453a', 4: '#bf5af2' };
  const colOf = (l) => LV[l] || '#30d158';
  const ninaCol = (sev, head) => (String(head || '').toLowerCase().includes('entwarn') ? '#30d158' : { Minor: '#ffd60a', Moderate: '#f56300', Severe: '#ff453a', Extreme: '#bf5af2' }[sev] || '#ff453a');
  const esc = (s) => String(s == null ? '' : s).replace(/[<>&"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
  const WD = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
  const hm = (d) => String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  const tg = (d) => (d.toDateString() === new Date().toDateString() ? '' : WD[d.getDay()] + ' ');
  const okv = (v) => v && !['unavailable', 'unknown', ''].includes(v);

  // Testdaten (Testleiste)
  const TESTS = [
    ['fw', 'Feuerwehr'], ['nina', 'NINA'], ['sturm', 'Orkan Stufe 4'], ['glaette', 'Glätte ab 18 Uhr'], ['frost', 'Frost'],
  ];
  const testItems = (T) => {
    const now = new Date(), at = (h, dd = 0) => { const d = new Date(now); d.setDate(d.getDate() + dd); d.setHours(h, 0, 0, 0); return d.toISOString(); };
    const L = [];
    if (T.fw) L.push({ type: 'feuerwehr', headline: 'EINSATZ FEUERWEHR ➔ F2 · Gebäudebrand ➜ Schlüchtern, Hauptstraße', level: null, since: new Date(Date.now() - 38 * 60000).toISOString() });
    if (T.nina) L.push({ type: 'nina', headline: 'Gefahreninformation: Hochwasser an der Kinzig', level: 3, severity: 'Severe' });
    if (T.sturm) L.push({ type: 'dwd', code: 41, headline: 'Amtliche UNWETTERWARNUNG vor SCHWEREM GEWITTER mit ORKANBÖEN', level: 4, end: at(22) });
    if (T.glaette) L.push({ type: 'dwd', code: 87, headline: 'Amtliche WARNUNG vor MARKANTER GLÄTTE', level: 2, start: new Date(Date.now() + 135 * 60000).toISOString(), end: at(6, 1) });
    if (T.frost) L.push({ type: 'dwd', code: 22, headline: 'Amtliche WARNUNG vor FROST', level: 1, end: at(Math.min(23, now.getHours() + 3)) });
    return L;
  };

  const CSS = `
    :host { display:block; position:relative; z-index:3; } /* v1.40: Ticker liegt UEBER Nachbarkarten (ELMO zeichnet Effekte ueber seinen Rand) -> Safari muss die Laufschrift nicht mit deren Animationen verrechnen */
    :host([leer]) { display:none; }
    ha-card { position:relative; padding:0; overflow:visible; } /* v1.13: wieder eigene Karte im Kartenstil, aber hoeher */
    /* v1.31: Glow am Kartenrahmen des Elements selbst (das Theme ueberschreibt box-shadow der ha-card mit !important) */
    :host([fw]) { border-radius:var(--ha-card-border-radius, 12px); animation:wt-ring 1.4s ease-in-out infinite; }
    /* v1.43: kurzer Glow, wenn eine Meldung ab Stufe 3 (rot/violett) hereinlaeuft – nur Deckkraft, kostet Safari nichts */
    .gl { position:absolute; inset:0; border-radius:var(--ha-card-border-radius, 12px); pointer-events:none; z-index:1; }
    .gl::before, .gl::after { content:''; position:absolute; inset:0; border-radius:inherit; opacity:0; pointer-events:none; }
    .gl::before { box-shadow:0 0 0 1px var(--g, #ff453a), 0 0 22px 2px var(--g, #ff453a); }
    .gl::after { background:linear-gradient(90deg, var(--g, #ff453a) 0%, transparent 55%); }
    .gl.on::before { animation:wt-gl 1.3s ease-out 1; }
    .gl.on::after { animation:wt-gl2 1.3s ease-out 1; }
    @keyframes wt-gl { 0% { opacity:0; } 25% { opacity:.9; } 100% { opacity:0; } }
    @keyframes wt-gl2 { 0% { opacity:0; } 25% { opacity:.22; } 100% { opacity:0; } }
    /* v1.44: Variante A – weicher Lichtring in Stufenfarbe geht von der Symbol-Kachel aus und verblasst (nur Deckkraft + Zoom) */
    /* v1.45: Variante D – weicher Schein in Stufenfarbe glimmt hinter der Symbol-Kachel nach aussen auf und verblasst (nur Deckkraft) */
    .ich { position:absolute; left:16px; top:calc(50% - 14px); width:28px; height:28px; border-radius:8px; box-shadow:0 0 12px 4px var(--g, #ff453a); opacity:0; pointer-events:none; } /* v1.46: Schein eckig wie die Symbol-Kachel */
    .ich.glo { animation:wt-ich 1.8s ease-in-out 1; }
    @keyframes wt-ich { 0% { opacity:0; } 40% { opacity:.6; } 100% { opacity:0; } }
    ha-card.fw::after { content:''; position:absolute; inset:0; border-radius:inherit; box-shadow:inset 0 0 0 1px rgba(255,69,58,.85); pointer-events:none; }
    @keyframes wt-ring { 0%,100% { box-shadow:0 0 7px 1px rgba(255,69,58,.75); } 50% { box-shadow:0 0 2px 0 rgba(255,69,58,.2); } }
    .bn { position:relative; border-radius:var(--ha-card-border-radius, 12px); display:flex; align-items:center; gap:12px; height:56px; padding:0 18px 0 16px; overflow:hidden; box-sizing:border-box; }
    .bn.fw { background:rgba(255,69,58,.12); }
    .ic { position:relative; flex:0 0 28px; width:28px; height:28px; border-radius:8px; display:flex; align-items:center; justify-content:center; transition:background .3s, color .3s; }
    .ic ha-icon { --mdc-icon-size:18px; display:flex; }
    .ic > * { position:absolute; left:50%; top:50%; transform:translate(-50%,-50%); transition:opacity .35s ease, transform .45s cubic-bezier(.2,.9,.25,1.2), color .35s; } /* v1.42 */
    .ic > .wt-pre, .ic > .wt-out { opacity:0; transform:translate(-50%,-50%) scale(.55); }
    .ic img { display:block; }
    .ic.blink > * { animation:wt-bl 1s steps(1) infinite; }
    @keyframes wt-bl { 0% { opacity:1; } 50% { opacity:.22; } }
    .vp { flex:1; min-width:0; height:100%; position:relative; overflow:hidden;
      -webkit-mask:linear-gradient(90deg, transparent, #000 10px, #000 calc(100% - 16px), transparent); mask:linear-gradient(90deg, transparent, #000 10px, #000 calc(100% - 16px), transparent); }
    .rail { position:absolute; top:0; left:100%; height:100%; display:inline-flex; align-items:center; white-space:nowrap; will-change:transform; backface-visibility:hidden; -webkit-backface-visibility:hidden; -webkit-font-smoothing:antialiased; font-size:15px; }
    .it { display:inline-flex; align-items:center; flex:none; }
    /* v1.39 Modus klassisch (wie der alte YAML-Ticker): alle Meldungen fertig gezeichnet uebereinander, je Meldung ein kleines Element, nur die aktive sichtbar und in Bewegung */
    .kl { position:absolute; inset:0; display:flex; align-items:center; overflow:hidden; white-space:nowrap; opacity:0; visibility:hidden; }
    .kl.on { opacity:1; visibility:visible; }
    .kl > .kt { display:inline-flex; align-items:center; padding-left:100%; font-size:15px; }
    .kl.on > .kt { animation:wt-kl var(--kd, 6s) linear 1 forwards; }
    @keyframes wt-kl { from { transform:translateX(0); } to { transform:translateX(-100%); } }
    :host([klassisch]) .vp { -webkit-mask:none; mask:none; }
    /* v1.38 Testoptionen: maske:false -> kein Ausblend-Verlauf am Rand; ebene:false -> keine eigene Grafik-Ebene vorgeben */
    :host([ohnemaske]) .vp { -webkit-mask:none; mask:none; }
    :host([flach]) .rail { will-change:auto; backface-visibility:visible; -webkit-backface-visibility:visible; }
    .lv { font-size:11px; font-weight:500; line-height:14px; padding:2px 7px; border-radius:8px; margin-right:7px; }
    .ab { font-size:11px; font-weight:500; line-height:14px; padding:1px 7px; border-radius:8px; margin-right:7px; border:1px solid; }
    .zt { color:rgba(235,235,245,.55); margin-left:8px; font-size:13px; }
    .sep { display:inline-block; width:4px; height:4px; border-radius:50%; background:rgba(255,255,255,.3); margin:0 26px; }
    .dots { flex:none; display:flex; gap:4px; }
    .mpi { flex:none; display:flex; --mdc-icon-size:16px; color:rgba(235,235,245,.4); margin:0 -10px 0 -6px; } /* v1.22: Hinweis, dass ein Tipp die Warnkarte oeffnet */
    .fwi { flex:none; display:none; --mdc-icon-size:18px; color:#ff453a; margin-right:-4px; animation:wt-fwi 1.4s ease-in-out infinite; }
    @keyframes wt-fwi { 0%,100% { opacity:1; } 50% { opacity:.3; } }
    .bn.fw .fwi { display:flex; }
    .dots i { position:relative; width:5px; height:5px; border-radius:3px; background:rgba(255,255,255,.16); display:block; overflow:hidden; transition:width .35s cubic-bezier(.3,1.2,.4,1); }
    /* v1.17: aktiver Punkt wird zur kleinen Pille und fuellt sich in der Anzeigedauer, dann geht es zum naechsten */
    .dots i.on { width:13px; }
    .dots i.on::after { content:''; position:absolute; inset:0; border-radius:inherit; background:rgba(255,255,255,.62); transform-origin:left center; transform:scaleX(0); animation:wt-fill var(--d, 4s) linear var(--dl, 0s) forwards; }
    @keyframes wt-fill { to { transform:scaleX(1); } }
    @media (prefers-reduced-motion: reduce) { .dots i.on::after { animation:none; transform:none; } }
    .tst { display:flex; flex-wrap:wrap; gap:6px; padding:12px 2px 2px; }
    .tst button { font:inherit; font-size:12px; padding:4px 10px; border-radius:14px; border:0; cursor:pointer; background:rgba(118,118,128,.24); color:var(--primary-text-color); }
    .tst button.on { background:#f56300; color:#fff; }
    .tst span { font-size:12px; color:var(--secondary-text-color); align-self:center; margin-right:4px; }
    .leer { font-size:13px; color:var(--secondary-text-color); padding:0 4px; }
    .bn { -webkit-tap-highlight-color:transparent; user-select:none; -webkit-user-select:none; }
    .ask { position:absolute; inset:0; display:flex; align-items:center; justify-content:flex-end; gap:8px; padding:0 12px; background:rgba(28,28,30,.92); opacity:0; pointer-events:none; transition:opacity .25s; z-index:2; }
    .ask.on { opacity:1; pointer-events:auto; }
    .ask span { flex:1; font-size:15px; color:#ff453a; padding-left:44px; }
    .ask button { font:inherit; font-size:13px; padding:6px 14px; border-radius:15px; border:0; cursor:pointer; background:rgba(118,118,128,.32); color:#fff; }
    .ask button.ja { background:#ff453a; }
  `;

  // ---------- v1.22/v1.24 (02.12.2026): Warnkarte – Tipp auf den Ticker oeffnet ein Fenster mit der DWD-Warnkarte (Apple-Farben) und den Warnungen fuer Elm ----------
  // Daten: Bild der Kamera mit der DWD-Warnkarte (Standard camera.www_dwd_de), im Browser ausgelesen und neu eingefaerbt (wie die Polarlicht-Karte).
  // v1.24: Apple-Stil (schwebendes Glas-Fenster, Liste wie Einstellungen), Elm wie Polarlicht (gruener Punkt, gruen pulsierender Ring), Karte auf volle Breite, nach unten wischen schliesst.
  const KREF = [[1, 197, 229, 102], [2, 255, 235, 59], [3, 251, 140, 0], [4, 229, 57, 53], [5, 136, 14, 79], [3, 204, 153, 255], [4, 158, 70, 248]];
  const KCOL = { 2: [255, 214, 10], 3: [245, 99, 0], 4: [255, 69, 58], 5: [191, 90, 242] };
  const KAB = { x0: 27, y0: 64, x1: 464, y1: 613 }; // Ausschnitt im 500er-Bild (Deutschland ganz, randlos)
  const kPos = (lo, la) => [29 + (lo - 5.866) / 9.176 * 432, 68 + (55.058 - la) / 7.788 * 536]; // Bildlage aus den Landesgrenzen eingemessen
  const kartenCache = {};
  async function warnKarte(H, cam) {
    const s = H.states[cam], url = s && s.attributes.entity_picture; if (!url) return null;
    const c = kartenCache[cam]; if (c && Date.now() - c.t < 300000) return c;
    const bmp = await createImageBitmap(await (await fetch(url, { cache: 'no-store' })).blob());
    const W = bmp.width, Hh = bmp.height, f = W / 500, cv = document.createElement('canvas'); cv.width = W; cv.height = Hh;
    const cx = cv.getContext('2d'); cx.drawImage(bmp, 0, 0); const px = cx.getImageData(0, 0, W, Hh).data, N = W * Hh;
    const cls = new Uint8Array(N), ins = new Uint8Array(N);
    for (let y = 0; y < Hh; y++) for (let x = 0; x < W; x++) {
      const i = y * W + x, p = i * 4; if (px[p + 3] < 128) continue;
      if (y < 58 * f || y > 612 * f || (x < 150 * f && y > 603 * f) || (x > 425 * f && y > 538 * f)) continue; // Titel, Quellenhinweis unten links, DWD-Logo
      ins[i] = 1; let best = 0, bd = 1300;
      for (const [k, R, G, B] of KREF) { const d = (px[p] - R) ** 2 + (px[p + 1] - G) ** 2 + (px[p + 2] - B) ** 2; if (d < bd) { bd = d; best = k; } }
      cls[i] = best;
    }
    const line = new Uint8Array(N); for (let i = 0; i < N; i++) if (ins[i] && !cls[i]) line[i] = 1;
    for (let pass = 0; pass < 4; pass++) { const c0 = cls.slice(); for (let i = W; i < N - W; i++) if (ins[i] && !c0[i]) { const n = c0[i - 1] || c0[i + 1] || c0[i - W] || c0[i + W]; if (n) cls[i] = n; } }
    const X0 = Math.round(KAB.x0 * f), Y0 = Math.round(KAB.y0 * f), OW = Math.round((KAB.x1 - KAB.x0) * f), OH = Math.round((KAB.y1 - KAB.y0) * f);
    const oc = document.createElement('canvas'); oc.width = OW; oc.height = OH; const o = oc.getContext('2d'), od = o.createImageData(OW, OH), q = od.data;
    const over = (d, j, r, g, b, a) => { const da = d[j + 3] / 255, na = a + da * (1 - a); if (!na) return; d[j] = (r * a + d[j] * da * (1 - a)) / na; d[j + 1] = (g * a + d[j + 1] * da * (1 - a)) / na; d[j + 2] = (b * a + d[j + 2] * da * (1 - a)) / na; d[j + 3] = na * 255; };
    for (let y = 0; y < OH; y++) for (let x = 0; x < OW; x++) {
      const i = (y + Y0) * W + (x + X0), j = (y * OW + x) * 4;
      if (ins[i]) { over(q, j, 255, 255, 255, 0.05); const k = cls[i]; if (KCOL[k]) over(q, j, ...KCOL[k], 0.38); if (line[i]) over(q, j, 255, 255, 255, 0.09); }
      else if (ins[i - 1] || ins[i + 1] || ins[i - W] || ins[i + W]) over(q, j, 255, 255, 255, 0.55); // Landesgrenze wie Polarlicht
    }
    o.putImageData(od, 0, 0);
    const lo = H.config && H.config.longitude != null ? H.config.longitude : 9.45, la = H.config && H.config.latitude != null ? H.config.latitude : 50.3, [ex, ey] = kPos(lo, la);
    const res = { t: Date.now(), img: oc.toDataURL(), ex: (ex - KAB.x0) / (KAB.x1 - KAB.x0) * 100, ey: (ey - KAB.y0) / (KAB.y1 - KAB.y0) * 100 };
    kartenCache[cam] = res; return res;
  }
  const SCSS = `
    :host { position:fixed; inset:0; z-index:2147483000; font-family:var(--paper-font-body1_-_font-family, -apple-system, system-ui, sans-serif); color:#fff; -webkit-font-smoothing:antialiased; }
    .w { position:absolute; inset:0; }
    .dim { position:absolute; inset:0; background:rgba(0,0,0,.35); opacity:0; transition:opacity .3s; }
    .sh { position:absolute; left:8px; right:8px; bottom:calc(8px + env(safe-area-inset-bottom)); max-height:calc(100% - 64px - env(safe-area-inset-top)); overflow-y:auto; overscroll-behavior:contain; scrollbar-width:none;
      border-radius:34px; padding:0 16px 20px; box-sizing:border-box;
      background:rgba(30,30,34,.72); -webkit-backdrop-filter:blur(40px) saturate(1.6); backdrop-filter:blur(40px) saturate(1.6);
      box-shadow:inset 0 .5px 0 rgba(255,255,255,.28), inset 0 0 0 .5px rgba(255,255,255,.1), 0 20px 60px rgba(0,0,0,.5);
      transform:translateY(calc(100% + 20px)); transition:transform .45s cubic-bezier(.2,.9,.25,1); }
    .sh::-webkit-scrollbar { display:none; }
    .on .dim { opacity:1; } .on .sh { transform:none; }
    .drag .sh { transition:none; }
    @media (min-width:700px) { .sh { left:50%; right:auto; width:440px; bottom:auto; top:50%; max-height:calc(100% - 80px); transform:translate(-50%,-46%); opacity:0; transition:transform .35s cubic-bezier(.2,.9,.25,1), opacity .25s; }
      .on .sh { transform:translate(-50%,-50%); opacity:1; } .gr { visibility:hidden; } }
    .gr { width:36px; height:5px; border-radius:3px; background:rgba(235,235,245,.28); margin:7px auto 0; }
    .top { display:flex; align-items:center; gap:10px; padding:10px 0 6px; }
    .sh > .top, .fo > .top { position:sticky; top:0; z-index:5; margin:0 -16px; padding:10px 16px 8px; background:rgba(30,30,34,.82); -webkit-backdrop-filter:blur(24px); backdrop-filter:blur(24px); } /* Schliessen-Knopf bleibt beim Scrollen sichtbar */
    .top h2 { flex:1; margin:0; font-size:22px; font-weight:700; letter-spacing:-.02em; line-height:1.2; }
    .x { flex:none; width:32px; height:32px; border-radius:50%; border:0; padding:0; background:rgba(120,120,128,.32); color:rgba(235,235,245,.75); display:flex; align-items:center; justify-content:center; cursor:pointer; box-shadow:inset 0 .5px 0 rgba(255,255,255,.25); -webkit-tap-highlight-color:transparent; }
    .x ha-icon { --mdc-icon-size:18px; display:flex; }
    .map { position:relative; margin:6px 0 0; }
    .map img { display:block; width:100%; height:auto; }
    .ld { display:flex; align-items:center; justify-content:center; font-size:12px; color:rgba(235,235,245,.6); }
    .ie { position:absolute; width:6px; height:6px; margin:-3px 0 0 -3px; border-radius:50%; background:#30d158; }
    .ie::after { content:''; position:absolute; inset:-3px; border-radius:50%; border:1.5px solid #30d158; animation:wkp 2s ease-out infinite; }
    @keyframes wkp { 0% { transform:scale(.6); opacity:1; } 100% { transform:scale(1.8); opacity:0; } }
    .il { position:absolute; transform:translate(7px,-50%); font-size:10px; line-height:12px; color:#fff; text-shadow:0 0 2px #000; font-style:normal; }
    .chips { display:flex; gap:6px; justify-content:center; flex-wrap:wrap; margin:12px 0 0; }
    .chips span { display:inline-flex; align-items:center; gap:5px; font-size:11px; color:rgba(235,235,245,.6); padding:3px 9px 3px 7px; border-radius:12px; background:rgba(118,118,128,.18); }
    .chips i { width:7px; height:7px; border-radius:50%; }
    .sec { font-size:12px; color:rgba(235,235,245,.6); text-transform:uppercase; letter-spacing:.02em; margin:22px 16px 6px; }
    .list { border-radius:14px; background:rgba(118,118,128,.16); overflow:hidden; }
    .row { position:relative; display:flex; align-items:flex-start; gap:12px; min-height:44px; padding:0 14px 0 6px; -webkit-tap-highlight-color:transparent; }
    .row.k { cursor:pointer; }
    .row + .row::before, .det + .row::before { content:''; position:absolute; top:0; left:58px; right:0; height:.5px; background:rgba(84,84,88,.6); }
    .wi { flex:0 0 40px; height:44px; display:flex; align-items:center; justify-content:center; }
    .wi ha-icon { --mdc-icon-size:24px; display:flex; } .wi img { display:block; }
    .nm { flex:1; min-width:0; padding:12px 0 8px; font-size:14px; line-height:1.3; }
    .l1 { display:flex; justify-content:space-between; gap:10px; } .l1 span:last-child { white-space:nowrap; color:rgba(235,235,245,.6); font-variant-numeric:tabular-nums; }
    .nm small { display:block; font-size:12px; color:rgba(235,235,245,.6); margin-top:1px; }
    .cv { flex:none; height:44px; display:flex; align-items:center; color:rgba(235,235,245,.3); transition:transform .25s; }
    .cv ha-icon { --mdc-icon-size:18px; display:flex; }
    .row.op .cv { transform:rotate(180deg); }
    .det { display:grid; grid-template-rows:0fr; transition:grid-template-rows .3s ease; } .det > div { overflow:hidden; }
    .det p { margin:0; padding:0 14px 12px 58px; font-size:12px; color:rgba(235,235,245,.6); line-height:1.45; white-space:pre-line; }
    .row.op + .det { grid-template-rows:1fr; }
    .foot { text-align:center; font-size:11px; color:rgba(235,235,245,.3); margin:16px 0 0; }
    @media (prefers-reduced-motion: reduce) { .ie::after { animation:none; } }
  `;
  const tc = (s) => String(s || '').toLowerCase().replace(/(^|[\s-])(\p{L})/gu, (m, a, b) => a + b.toUpperCase());
  function warnFenster(card) {
    const H = card._hass, C = card._c, cam = C.karte_kamera || 'camera.www_dwd_de', ws = C.warn_sensor || 'sensor.stadt_schluchtern_aktuelle_warnstufe', ort = C.ort || 'Elm', vs = C.vorab_sensor || 'sensor.stadt_schluchtern_vorwarnstufe';
    const host = document.createElement('div'); host.className = 'warnkarte-fenster';
    const r = host.attachShadow({ mode: 'open' });
    const s = (H.states[ws] || {}).attributes || {}, now = new Date(), rows = [];
    const cv = '<span class="cv"><ha-icon icon="mdi:chevron-down"></ha-icon></span>';
    // v1.33: DWD-Vorabinformationen (Vorwarnstufe) mit in der Liste
    [[s, false], [(H.states[vs] || {}).attributes || {}, true]].forEach(([s, vb]) => [1, 2, 3, 4, 5, 6].forEach((n) => { const code = Number(s[`warning_${n}_type`]); if (!code) return; const lv = Number(s[`warning_${n}_level`] || 0), c = colOf(lv);
      const a = s[`warning_${n}_start`] ? new Date(s[`warning_${n}_start`]) : null, e = s[`warning_${n}_end`] ? new Date(s[`warning_${n}_end`]) : null;
      const zeit = a && a > now ? 'ab ' + tg(a) + hm(a) : e && !isNaN(e) ? 'bis ' + tg(e) + hm(e) : '';
      const det = String(s[`warning_${n}_instruction`] || '').replace(/Hinweis auf:\s*/i, '').replace(/\s*Handlungsempfehlungen:\s*/i, ' · ').trim();
      rows.push({ lv, html: `<div class="row${det ? ' k' : ''}"><span class="wi"><ha-icon icon="${iconOf(code)}" style="color:${c}"></ha-icon></span><span class="nm"><span class="l1"><span>${esc(tc(s[`warning_${n}_name`] || ''))}</span><span>${zeit}</span></span><small>${vb ? 'Vorabinformation · ' : ''}Stufe ${lv}${s[`warning_${n}_description`] ? ' · ' + esc(String(s[`warning_${n}_description`]).replace(/^Es (tritt|besteht) /, (m) => m)) : ''}</small></span>${det ? cv : ''}</div>` +
        (det ? `<div class="det"><div><p>${esc(det)}</p></div></div>` : '') }); }));
    (card._L || []).filter((w) => w.type === 'nina').forEach((w) => { const c = ninaCol(w.severity, w.headline);
      rows.push({ lv: w.level || 0, html: `<div class="row"><span class="wi"><img src="${esc(C.nina_logo)}" width="22" alt=""></span><span class="nm"><span class="l1"><span style="color:${c}">${esc(w.headline)}</span><span></span></span><small>NINA${w.level ? ' · Stufe ' + w.level : ''}</small></span></div>` }); });
    rows.sort((a, b) => b.lv - a.lv);
    const lu = s.last_update ? new Date(s.last_update) : null;
    const liste = rows.length ? rows.map((x) => x.html).join('') : `<div class="row"><span class="wi"><ha-icon icon="mdi:check-circle-outline" style="color:#30d158"></ha-icon></span><span class="nm">Keine Warnung<small>laut Deutschem Wetterdienst</small></span></div>`;
    r.innerHTML = `<style>${SCSS}</style><div class="w"><div class="dim"></div><div class="sh" role="dialog" aria-label="Unwetterwarnungen"><div class="gr"></div>
      <div class="top"><h2>Unwetterwarnungen</h2><button class="x" data-zu="1" aria-label="Schließen"><ha-icon icon="mdi:close"></ha-icon></button></div>
      <div class="map"><div class="ld" style="aspect-ratio:${(KAB.x1 - KAB.x0) / (KAB.y1 - KAB.y0)}">Karte wird geladen …</div></div>
      <div class="chips"><span><i style="background:#ffd60a"></i>Wetterwarnung</span><span><i style="background:#f56300"></i>markant</span><span><i style="background:#ff453a"></i>Unwetter</span><span><i style="background:#bf5af2"></i>extrem</span></div>
      <div class="sec">Für ${esc(ort)}</div><div class="list">${liste}</div>
      <div class="foot">Deutscher Wetterdienst${lu && !isNaN(lu) ? ' · Stand ' + hm(lu) : ''}</div></div></div>`;
    const wrap = r.querySelector('.w'), sh = r.querySelector('.sh');
    const zu = () => { window.dispatchEvent(new CustomEvent('warnkarte-fenster', { detail: { offen: false } })); host.style.pointerEvents = 'none'; wrap.classList.remove('drag'); sh.style.transform = ''; wrap.classList.remove('on'); document.removeEventListener('keydown', esc1); setTimeout(() => host.remove(), 480); };
    const esc1 = (e) => { if (e.key === 'Escape') zu(); };
    // v1.32: X reagiert sofort auch auf Touch (pointerup) – auf iPhone/iPad kam der Klick teils nicht an
    let zuL = false; const zuX = () => { if (zuL) return; zuL = true; zu(); };
    r.querySelector('[data-zu]').addEventListener('pointerup', (e) => { e.preventDefault(); e.stopPropagation(); zuX(); });
    r.addEventListener('click', (e) => {
      if (e.target.closest('[data-zu]')) { zuX(); return; }
      const rw = e.target.closest('.row.k'); if (rw) rw.classList.toggle('op');
    });
    // nach unten wischen schliesst (nur wenn ganz oben gescrollt)
    let y0 = null, dy = 0;
    sh.addEventListener('touchstart', (e) => { if (true) { y0 = null; return; } /* Wischen schliesst nicht mehr */ y0 = e.touches[0].clientY; dy = 0; }, { passive: true });
    sh.addEventListener('touchmove', (e) => { if (y0 == null) return; dy = Math.max(0, e.touches[0].clientY - y0); if (dy > 4) { wrap.classList.add('drag'); sh.style.transform = `translateY(${dy}px)`; } }, { passive: true });
    sh.addEventListener('touchend', () => { if (y0 == null) return; y0 = null; wrap.classList.remove('drag'); if (dy > 110) zu(); else sh.style.transform = ''; });
    document.addEventListener('keydown', esc1);
    window.dispatchEvent(new CustomEvent('warnkarte-fenster', { detail: { offen: true } })); // v1.26: Personen-Leiste kurz ausblenden
    document.querySelectorAll('.warnkarte-fenster').forEach((o) => o.remove()); // v1.32: nie zwei Fenster uebereinander (sonst schliesst das X nur das obere)
    document.body.appendChild(host); requestAnimationFrame(() => requestAnimationFrame(() => wrap.classList.add('on')));
    const fehl = () => { const m = r.querySelector('.map'); if (m) m.innerHTML = '<div class="ld" style="padding:30px 0">Karte nicht verfügbar</div>'; };
    warnKarte(H, cam).then((k) => { const m = r.querySelector('.map'); if (!m) return; if (!k) { fehl(); return; }
      m.innerHTML = `<img src="${k.img}" alt="Warnkarte Deutschland"><i class="ie" style="left:${k.ex.toFixed(2)}%;top:${k.ey.toFixed(2)}%"></i><i class="il" style="left:${k.ex.toFixed(2)}%;top:${k.ey.toFixed(2)}%">${esc(ort)}</i>`; }).catch(fehl);
  }

  // v1.27: von aussen oeffnen (z. B. Wetterkarte): window.warnkarteOeffnen(hass) – nutzt den zuletzt gezeichneten Ticker (Einstellungen, NINA-Meldungen)
  window.warnkarteOeffnen = (hass) => { const t = window._warnTicker; warnFenster(t && t._hass ? t : { _hass: hass, _c: { nina_logo: '/local/IMG_0074.png' }, _L: [] }); };
  class WarnungTickerCard extends HTMLElement {
    setConfig(c) { this._c = Object.assign({ speed: 150, nina_logo: '/local/IMG_0074.png', fw_logo: '/local/code-red.svg' }, c || {}); this._T = this._T || {}; this._sig = null; this.toggleAttribute('ohnemaske', this._c.maske === false); this.toggleAttribute('flach', this._c.ebene === false); this.toggleAttribute('klassisch', this._c.modus === 'klassisch'); }
    getCardSize() { return 1; }
    getGridOptions() { return { columns: 12, rows: 'auto' }; }
    _glas() { const b = document.body; if (!b) return; const g = this.isConnected && this._c ? this._c.glas_aus : null; const v = g === 'zweit' ? '--ha-card-backdrop-filter-2' : '--ha-card-backdrop-filter'; b.style.removeProperty('--ha-card-backdrop-filter'); b.style.removeProperty('--ha-card-backdrop-filter-2'); if (g) b.style.setProperty(v, 'none'); } // v1.47: Test - Glas-Weichzeichner aller Karten aus, solange diese Karte (mit glas_aus: true) angezeigt wird
    connectedCallback() { this._glas(); if (this._L && this._L.length && !this._anim) this._load(); }
    disconnectedCallback() { if (this._c && this._c.glas_aus) { document.body.style.removeProperty('--ha-card-backdrop-filter'); document.body.style.removeProperty('--ha-card-backdrop-filter-2'); } this._stop(); if (this._ro) { this._ro.disconnect(); this._ro = null; } }
    set hass(h) { this._hass = h; window._warnTicker = this; this._render(); }

    _items() {
      const H = this._hass, st = (id) => H.states[id], T = this._T;
      if (Object.keys(T).some((k) => T[k])) return testItems(T);
      const raw = [];
      // Feuerwehr
      if (st('input_boolean.einsatz_feuerwehr') && st('input_boolean.einsatz_feuerwehr').state === 'on') {
        let kw = (st('input_text.apager_keyword') || {}).state; const loc = (st('input_text.apager_location') || {}).state, msg = (st('input_text.apager_message') || {}).state;
        if (!kw || !kw.trim()) kw = 'Funktionsprüfung';
        const info = KW[kwNorm(kw)]; if (info) kw = `${kw.trim()} · ${info}`;
        let t = `EINSATZ FEUERWEHR ➔ ${kw}`; if (loc && loc.trim()) t += ` ➜ ${loc}`; if (msg && msg.trim()) t += ` ➜ ${msg}`;
        raw.push({ type: 'feuerwehr', headline: t, level: null, since: st('input_boolean.einsatz_feuerwehr').last_changed });
      }
      // DWD
      const s = (st('sensor.stadt_schluchtern_aktuelle_warnstufe') || {}).attributes || {}, sState = (st('sensor.stadt_schluchtern_aktuelle_warnstufe') || {}).state;
      [1, 2, 3, 4].forEach((n) => { const code = Number(s[`warning_${n}_type`]), head = s[`warning_${n}_headline`];
        if (code && head) raw.push({ type: 'dwd', code, headline: head, level: Number(s[`warning_${n}_level`] || (n === 1 ? sState : 0)), start: s[`warning_${n}_start`], end: s[`warning_${n}_end`] }); });
      // v1.33: DWD-Vorabinformation (eigener Sensor) – laeuft wie eine Vorwarnung mit 'ab … · in …'
      const v = (st((this._c && this._c.vorab_sensor) || 'sensor.stadt_schluchtern_vorwarnstufe') || {}).attributes || {};
      [1, 2, 3, 4].forEach((n) => { const code = Number(v[`warning_${n}_type`]), head = v[`warning_${n}_headline`];
        if (code && head) raw.push({ type: 'dwd', vorab: true, code, headline: head, level: Number(v[`warning_${n}_level`] || 0), start: v[`warning_${n}_start`], end: v[`warning_${n}_end`] }); });
      // NINA
      const P = 'sensor.schluchtern_stadt_main_kinzig_kreis_hessen_';
      [1, 2, 3].forEach((n) => { const b = st('binary_sensor.warning_schluchtern_stadt_main_kinzig_kreis_hessen_' + n), head = (st(P + 'uberschrift_' + n) || {}).state, sv = (st(P + 'schweregrad_' + n) || {}).state;
        if (!b || b.state !== 'on' || !okv(head)) return; const sev = okv(sv) ? sv.charAt(0).toUpperCase() + sv.slice(1) : null;
        raw.push({ type: 'nina', headline: head, severity: sev, level: { Minor: 1, Moderate: 2, Severe: 3, Extreme: 4 }[sev] || null }); });
      return raw;
    }
    _sorted(raw) {
      const prio = { feuerwehr: 3, nina: 2, dwd: 1 }, acc = {};
      raw.forEach((w) => { const k = w.headline; if (!acc[k] || (w.level != null && w.level > (acc[k].level || 0))) acc[k] = w; });
      // v1.15: Reihenfolge Feuerwehr > NINA > aktive DWD-Warnungen (hoechste Stufe zuerst) > Vorwarnungen (beginnen spaeter; hoechste Stufe, dann fruehester Beginn)
      const now = Date.now(), vor = (w) => (w.type === 'dwd' && w.start && Date.parse(w.start) > now ? 1 : 0);
      // v1.16: Ausnahme – Vorwarnung mit hoeherer Stufe als alle aktuellen DWD-Warnungen, die in den naechsten 3 Std. beginnt, steht vor den aktuellen
      const L0 = Object.values(acc), maxAkt = Math.max(0, ...L0.filter((w) => w.type === 'dwd' && !vor(w)).map((w) => w.level || 0)), fenster = ((this._c && this._c.vorwarnung_vorn) || 3) * 3600e3;
      const bald = (w) => vor(w) && (w.level || 0) > maxAkt && Date.parse(w.start) - now <= fenster;
      const rank = (w) => (w.type === 'dwd' ? (bald(w) ? 1.5 : vor(w) ? 0 : 1) : prio[w.type] || 0);
      return Object.values(acc).sort((a, b) => (rank(b) - rank(a)) || ((b.level || 0) - (a.level || 0)) || ((Date.parse(a.start) || 0) - (Date.parse(b.start) || 0)));
    }
    _col(w) { return w.type === 'nina' ? ninaCol(w.severity, w.headline) : w.type === 'feuerwehr' ? '#ff453a' : colOf(w.level); }
    _html(w) {
      const dauer = (m) => (m < 60 ? `${m} Min.` : `${Math.floor(m / 60)} Std.${m % 60 ? ' ' + (m % 60) + ' Min.' : ''}`);
      const c = this._col(w); let pre = '', zt = '';
      if (w.level != null && w.type !== 'feuerwehr') pre += `<span class="lv" style="background:${c}38;color:${c}">Stufe ${w.level}</span>`;
      if (w.type === 'dwd') { const a = w.start ? new Date(w.start) : null, e = w.end ? new Date(w.end) : null, n = new Date();
        if (a && !isNaN(a) && a > n) { const m = Math.max(1, Math.round((a - n) / 60000)), cd = 'in ' + dauer(m);
          pre += `<span class="ab" style="border-color:${c};color:${c}">ab ${tg(a)}${hm(a)} · ${cd}</span>`; if (e && !isNaN(e)) zt = 'bis ' + tg(e) + hm(e); }
        else if (e && !isNaN(e)) { zt = 'bis ' + tg(e) + hm(e); const m = Math.round((e - n) / 60000); if (m > 0 && m <= 12 * 60) zt += ' · noch ' + dauer(m); } }
      // v1.21: Einsatzdauer ('seit 14:32 · 38 Min.')
      if (w.type === 'feuerwehr' && w.since) { const a = new Date(w.since); if (!isNaN(a)) zt = SEIT_TXT(a) + ' · ' + dauer(Math.max(0, Math.round((Date.now() - a) / 60000))); }
      return `${pre}<span style="color:${c}">${esc(w.headline)}</span>${zt ? `<span class="zt">${zt}</span>` : ''}`;
    }
    _icon(w) {
      const c = this._col(w);
      if (w.type === 'nina') return { bg: 'rgba(118,118,128,.24)', key: 'nina', col: '' };
      if (w.type === 'feuerwehr') return { bg: c + '38', key: 'mdi:alert', col: c };
      return { bg: c + '38', key: iconOf(w.code), col: c };
    }
    // v1.20: Symbole einmal vorab laden und wiederverwenden (fertig gezeichnet) - kein leerer Kasten beim Wechsel der Warnung
    _icEl(k) {
      const C = this._icC || (this._icC = new Map()); let e = C.get(k);
      if (!e) { if (k === 'nina') { e = document.createElement('img'); e.src = this._c.nina_logo; e.width = 21; e.alt = ''; e.decoding = 'async'; }
        else { e = document.createElement('ha-icon'); e.setAttribute('icon', k); }
        C.set(k, e); const h = this.shadowRoot && this.shadowRoot.getElementById('icv'); if (h) h.appendChild(e); }
      return e;
    }

    _render() {
      const H = this._hass; if (!H || !this._c) return;
      if (!this.shadowRoot) {
        const r = this.attachShadow({ mode: 'open' });
        r.innerHTML = `<style>${CSS}</style><style id="kf"></style><ha-card><div class="gl" id="gl"></div><div class="bn" id="bn"><div class="ich" id="ich"></div><div class="ic" id="ic"></div><div id="icv" style="position:absolute;width:0;height:0;overflow:hidden;opacity:0;pointer-events:none"></div><div class="vp" id="vp"><div class="rail" id="rl"></div></div><ha-icon class="fwi" icon="mdi:fire-truck"></ha-icon><div class="dots" id="dots"></div><ha-icon class="mpi" icon="mdi:chevron-right"></ha-icon><div class="ask" id="ask"><span>Einsatz beenden?</span><button data-a="nein">Nein</button><button class="ja" data-a="ja">Ja</button></div></div></ha-card>${this._c.test ? '<div class="tst" id="tst"></div>' : ''}`;
        [...new Set(Object.values(ICONS).concat(['mdi:alert', 'nina']))].forEach((k) => this._icEl(k)); // alle Symbole vorab zeichnen
        const tst = r.getElementById('tst'); if (tst) tst.addEventListener('click', (e) => { const b = e.target.closest('[data-t]'); if (!b) return;
          if (b.dataset.t === 'live') this._T = {}; else this._T[b.dataset.t] = !this._T[b.dataset.t]; this._sig = null; this._render(); });
        // v1.8: Doppeltipp waehrend Feuerwehr-Einsatz -> Einsatz beenden (nur eingestellter Benutzer, mit Ja/Nein)
        const ask = r.getElementById('ask'), zu = () => { ask.classList.remove('on'); clearTimeout(this._askT); };
        let lt = 0;
        r.getElementById('bn').addEventListener('click', (e) => {
          const a = e.target.closest('[data-a]');
          if (a) { e.stopPropagation(); if (a.dataset.a === 'ja') { if (Object.keys(this._T).some((k) => this._T[k])) { this._T.fw = false; this._sig = null; this._render(); }
            else this._hass.callService('input_boolean', 'turn_off', { entity_id: this._c.einsatz_entity || 'input_boolean.einsatz_feuerwehr' }); } zu(); return; }
          const n = Date.now(); if (n - lt > 350) { lt = n; clearTimeout(this._oT); this._oT = setTimeout(() => { if (this._c.karte !== false) warnFenster(this); }, 360); return; } lt = 0; clearTimeout(this._oT); // v1.22: einfacher Tipp -> Warnkarte, Doppeltipp bleibt fuer 'Einsatz beenden'
          const me = (this._hass.user && this._hass.user.name) || '';
          if (!(this._L || []).some((w) => w.type === 'feuerwehr') || me !== (this._c.beenden_user || 'Martin')) return;
          ask.classList.add('on'); clearTimeout(this._askT); this._askT = setTimeout(zu, 6000); });
      }
      const r = this.shadowRoot, L = this._sorted(this._items());
      if (this._c.test) { const tst = r.getElementById('tst'), any = Object.keys(this._T).some((k) => this._T[k]);
        const h = `<span>Test:</span><button data-t="live" class="${any ? '' : 'on'}">Live</button>` + TESTS.map(([k, n]) => `<button data-t="${k}" class="${this._T[k] ? 'on' : ''}">${n}</button>`).join('');
        if (tst.innerHTML !== h) tst.innerHTML = h; }
      const now = Date.now(), sig = JSON.stringify(L) + '|' + L.map((w) => (w.start && Date.parse(w.start) > now ? 1 : 0)).join('') + '|' + new Date().toDateString(); // neu aufbauen nur bei neuen Daten, Beginn einer Vorwarnung oder Tageswechsel
      if (sig === this._sig) return; this._sig = sig; this._L = L;
      const bn = r.getElementById('bn');
      if (!L.length) { this.toggleAttribute('leer', !this._c.test); r.getElementById('rl').innerHTML = this._c.test ? '<span class="leer">Keine Warnungen</span>' : '';
        [...r.getElementById('ic').children].forEach((x) => r.getElementById('icv').appendChild(x)); r.getElementById('ic').style.background = 'transparent'; r.getElementById('dots').innerHTML = ''; bn.classList.remove('fw'); r.querySelector('ha-card').classList.remove('fw'); this.removeAttribute('fw'); this._stop(); r.getElementById('rl').style.transform = ''; return; }
      this.removeAttribute('leer');
      const fw = L.some((w) => w.type === 'feuerwehr'), card = r.querySelector('ha-card');
      if (fw !== card.classList.contains('fw')) { bn.classList.toggle('fw', fw); card.classList.toggle('fw', fw); this.toggleAttribute('fw', fw);
        // Rand und Feuerwehrauto im selben Takt: beide Animationen auf die volle Sekunde der Seiten-Zeitleiste ausrichten
        const d = -((performance.now() % 1400) / 1000).toFixed(3) + 's'; card.style.animationDelay = d; this.style.animationDelay = d; const fi = r.querySelector('.fwi'); if (fi) fi.style.animationDelay = d; }
      r.getElementById('dots').innerHTML = L.length > 1 ? L.map(() => '<i></i>').join('') : '';
      // v1.1: je Warnung ein Durchlauf (4 s von rechts herein, links hinaus), dann die naechste
      this._load();
    }
    // v1.36: alle Meldungen auf EINEM durchgehenden Band, einmal gezeichnet, laeuft als CSS-Animation endlos (Grafikkarte).
    // Abstand zwischen zwei Meldungen = Feldbreite -> wie vorher: die naechste kommt rechts herein, sobald die vorige links hinaus ist.
    // Neu aufgebaut wird nur bei neuen Daten/Breite oder am Rundenende (dann ist das Band ganz ausserhalb), nie mitten im Lauf.
    _stop() { clearTimeout(this._tT); this._tT = null; this._anim = null; { const b = this.shadowRoot && this.shadowRoot.getElementById('klbox'); if (b) b.innerHTML = ''; } const r = this.shadowRoot, rl = r && r.getElementById('rl'); if (rl) rl.style.animation = 'none'; }
    _load() {
      if (this._c && this._c.modus === 'klassisch') return this._loadK();
      const r = this.shadowRoot, L = this._L; if (!r || !L || !L.length) return;
      const vp = r.getElementById('vp'), rl = r.getElementById('rl'), vw = vp.clientWidth;
      if (!vw) { requestAnimationFrame(() => { if (this.isConnected) this._load(); }); return; } // noch nicht sichtbar -> naechstes Bild
      const v = Number(this._c && this._c.speed) || 150, html = L.map((w) => this._html(w));
      rl.style.animation = 'none';
      rl.innerHTML = html.map((h) => `<span class="it" style="margin-right:${vw}px">${h}</span>`).join('');
      const its = [...rl.children], o = [0];
      its.forEach((e) => o.push(o[o.length - 1] + Math.ceil(e.getBoundingClientRect().width) + vw));
      const tot = o[o.length - 1], dur = tot / v; this._o = o; this._v = v; this._htmlNow = html.join('|'); this._vw = vw; this._built = Date.now();
      const k = 'wt-run-' + (this._kn = (this._kn || 0) + 1);
      r.getElementById('kf').textContent = `@keyframes ${k} { from { transform:translate3d(0,0,0); } to { transform:translate3d(${-tot}px,0,0); } }`;
      void rl.offsetWidth; rl.style.animation = `${k} ${dur.toFixed(3)}s linear infinite`;
      this._anim = (rl.getAnimations && rl.getAnimations()[0]) || { t0: performance.now() };
      this._i = -1; this._tick();
      if (!this._ro && window.ResizeObserver) { this._ro = new ResizeObserver(() => { const w = vp.clientWidth; if (this._anim && w && Math.abs(w - (this._vw || 0)) > 2) this._load(); }); this._ro.observe(vp); }
    }
    // v1.39: Modus klassisch – Technik des alten Tickers: jede Meldung ein eigenes kleines Element (padding-left:100% -> translateX(-100%)),
    // alle vorab gezeichnet, Wechsel nur per Sichtbarkeit; Tempo trotzdem gleich (Dauer je Meldung aus ihrer Breite).
    _loadK() {
      const r = this.shadowRoot, L = this._L; if (!r || !L || !L.length) return;
      const vp = r.getElementById('vp'), rl = r.getElementById('rl'), vw = vp.clientWidth;
      if (!vw) { requestAnimationFrame(() => { if (this.isConnected) this._load(); }); return; }
      clearTimeout(this._tT); rl.style.animation = 'none'; rl.style.transform = ''; rl.innerHTML = '';
      const v = Number(this._c.speed) || 150, html = L.map((w) => this._html(w));
      let box = r.getElementById('klbox'); if (!box) { box = document.createElement('div'); box.id = 'klbox'; box.style.cssText = 'position:absolute;inset:0'; vp.appendChild(box); }
      box.innerHTML = html.map((h) => `<div class="kl"><div class="kt">${h}</div></div>`).join('');
      const els = [...box.children];
      this._kd = els.map((e) => { const t = e.firstElementChild; return (t.getBoundingClientRect().width) / v; }); // Breite inkl. padding-left (= Feldbreite) -> gleiche px/s
      this._htmlNow = html.join('|'); this._built = Date.now(); this._vw = vw; this._anim = { kl: true };
      const step = (i) => {
        if (!this._anim || !this._anim.kl || !box.isConnected) return;
        if (i === 0 && this._i >= 0 && Date.now() - (this._built || 0) > 300e3 && this._L.map((w) => this._html(w)).join('|') !== this._htmlNow) { this._i = -1; this._loadK(); return; }
        els.forEach((e, n) => { if (n !== i) e.classList.remove('on'); });
        const e = els[i]; e.style.setProperty('--kd', this._kd[i].toFixed(3) + 's'); e.classList.remove('on'); void e.offsetWidth; e.classList.add('on');
        this._i = i; this._show(this._L[i], this._kd[i], this._kd[i]);
        e.firstElementChild.onanimationend = () => { e.firstElementChild.onanimationend = null; step((i + 1) % els.length); };
      };
      this._i = -1; step(0);
      if (!this._ro && window.ResizeObserver) { this._ro = new ResizeObserver(() => { const w = vp.clientWidth; if (this._anim && w && Math.abs(w - (this._vw || 0)) > 2) this._load(); }); this._ro.observe(vp); }
    }
    _tick() {
      clearTimeout(this._tT); const A = this._anim, o = this._o, v = this._v, L = this._L; if (!A || !o || !L || !L.length) return;
      const tot = o[o.length - 1], ms = A.currentTime != null ? Number(A.currentTime) : performance.now() - A.t0;
      const px = ((ms / 1000) * v + 40) % tot; let i = 0; while (i < L.length - 1 && px >= o[i + 1]) i++; // v1.37: 40 px Vorlauf -> Symbol wechselt kurz bevor die naechste Meldung rechts erscheint (auch beim Rundenwechsel)
      // Rundenende: Band ist ganz draussen -> Texte (z. B. 'noch 3 Std.') frisch bauen, nur wenn sich etwas geaendert hat
      if (i < this._i && Date.now() - (this._built || 0) > 300e3 && L.map((w) => this._html(w)).join('|') !== this._htmlNow) { this._load(); return; } // hoechstens alle 5 Min. neu zeichnen
      if (i !== this._i) { this._i = i; this._show(L[i], (o[i + 1] - o[i]) / v, ((o[i + 1] - px) / v)); }
      this._tT = setTimeout(() => this._tick(), Math.max(30, ((o[i + 1] - px) / v) * 1000 + 15));
    }
    _show(w, D, rest) {
      const r = this.shadowRoot;
      const ic = r.getElementById('ic'), I = this._icon(w); ic.style.background = I.bg; ic.style.boxShadow = I.bd || ''; { const el = this._icEl(I.key), hv = r.getElementById('icv');
        // v1.42: Symbolwechsel weich – altes blendet aus und schrumpft, neues blendet ein und waechst auf (Variante C)
        if (el.parentNode === ic && !el.classList.contains('wt-out')) el.style.color = I.col;
        else {
          [...ic.children].forEach((x) => { if (x === el) return; x.classList.add('wt-out'); clearTimeout(x._wtT); x._wtT = setTimeout(() => { if (x.classList.contains('wt-out') && x.parentNode === ic) { x.classList.remove('wt-out'); hv.appendChild(x); } }, 480); });
          clearTimeout(el._wtT); el.classList.remove('wt-out'); el.classList.add('wt-pre'); el.style.color = I.col; ic.appendChild(el); void el.offsetWidth; el.classList.remove('wt-pre');
        } } ic.classList.toggle('blink', !!I.blink);
      { const ih = r.getElementById('ich'); if (ih && w.type !== 'feuerwehr' && (w.level || 0) >= 3 && !this.hasAttribute('fw')) { ih.style.setProperty('--g', this._col(w)); ih.classList.remove('glo'); void ih.offsetWidth; ih.classList.add('glo'); } } // v1.45: Variante D – Kachel glimmt nach aussen
      { const ds = r.getElementById('dots'); ds.style.setProperty('--d', D + 's'); [...ds.children].forEach((d) => { d.classList.remove('on'); d.style.animationDelay = ''; }); const cur = ds.children[this._i]; if (cur) { void cur.offsetWidth; cur.style.setProperty('--dl', -(D - rest) + 's'); cur.classList.add('on'); } }
    }
  }
  customElements.define(TAG, WarnungTickerCard);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: TAG, name: 'Warnungs-Ticker', description: 'Endlos-Laufband fuer Feuerwehr-, NINA- und DWD-Warnungen' });
})();

// ---------- visueller Editor (29.11.2026): Felder fuer die wichtigsten Optionen, alle uebrigen unter 'Weitere Optionen' ----------
(() => {
  const TAG = "warnung-ticker-card", SCHEMA = [{"type": "grid", "name": "", "schema": [{"name": "speed", "selector": {"number": {"mode": "box", "step": "any", "unit_of_measurement": "px/s"}}}]}, {"name": "vorwarnung_vorn", "selector": {"number": {"mode": "box", "step": "any", "unit_of_measurement": "h"}}}, {"type": "grid", "name": "", "schema": [{"name": "einsatz_entity", "selector": {"entity": {"domain": "input_boolean"}}}, {"name": "beenden_user", "selector": {"text": {}}}]}, {"type": "grid", "name": "", "schema": [{"name": "nina_logo", "selector": {"text": {}}}, {"name": "fw_logo", "selector": {"text": {}}}]}, {"name": "test", "selector": {"boolean": {}}}], LBL = {"speed": "Laufgeschwindigkeit", "dauer": "Anzeigedauer je Meldung", "vorwarnung_vorn": "Vorwarnung vorziehen (innerhalb von)", "einsatz_entity": "Feuerwehr-Einsatz", "beenden_user": "Einsatz beenden durch (Benutzer)", "nina_logo": "NINA-Logo", "fw_logo": "Feuerwehr-Logo", "test": "Testmodus", "title": "Titel"};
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
