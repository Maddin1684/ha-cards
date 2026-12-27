// elmo-sonnen-cam-card v1.88 (27.12.2026): Extra-Runde im Schatten erst ab ±50 % (ausserhalb weiter ±35 %), Anzeige im Kopf passend.
// elmo-sonnen-cam-card v1.87 (27.12.2026): Kopf 'Himmel' zeigt laufend 'Licht +xx % seit Foto' und wann die Station eine Extra-Runde ausloest (ab ±35 %, 5 Min lang; gesperrt nur beim Wechsel in den Hausschatten und unter 8 Grad im Schatten).
// elmo-sonnen-cam-card v1.86 (27.12.2026): Runden, die die Station wegen geaendertem Licht ausgeloest hat (Logbuch xr), stehen direkt in der Zeitleiste: 'Station ausgelöst · Licht +xx %' (gegen die letzte gueltige Runde davor), bei Gruppen 'x-mal Station ausgelöst'.
// elmo-sonnen-cam-card v1.85 (26.12.2026): Nacht-Checks - Knopf 'Stimmt' neben 'Korrigieren'; bestaetigte und korrigierte Bilder dienen der KI als Vergleichsbilder.
// elmo-sonnen-cam-card v1.84 (25.12.2026): Nacht-Checks einsortiert - Niesel (und ohne Ergebnis) bei Niederschlag, Nebel bei Himmel; eigene Spalte und Filter 'Nacht' entfallen, das Mond-Schild 'Nacht' bleibt im Verlauf.
// elmo-sonnen-cam-card v1.83 (25.12.2026): Niesel-Symbol ohne Sonne (Regenwolke).
// elmo-sonnen-cam-card v1.82 (25.12.2026): Nacht-Checks zeigen nur noch ein Hof-Bild (die KI vergleicht weiter zwei).
// elmo-sonnen-cam-card v1.81 (25.12.2026): Verlauf laedt auch neu, wenn zwei Nacht-Checks hintereinander dasselbe ergeben.
// elmo-sonnen-cam-card v1.80 (25.12.2026): Nacht-Checks (Niesel/Nebel, script.nachtwetter_check) in Verlauf, Filter und Kopf; nachts zeigt die linke Spalte 'Nacht'; Korrigieren (nur Admin) ueber script.nachtwetter_bewertung.
// elmo-sonnen-cam-card v1.79 (22.12.2026): Wolkenskala - sanfter Verlauf im geltenden Bereich.
// elmo-sonnen-cam-card v1.78 (22.12.2026): Wolkenskala - nur der geltende Bereich leuchtet (nach festgelegtem Wetter, nicht nach Prozent), die anderen grau; bei Nebel/unklar keiner.
// elmo-sonnen-cam-card v1.77 (22.12.2026): Wolkenskala unter jedem Himmel-Eintrag (Balken mit Dreieck wie Wind/Raumtemperatur, Umschaltpunkte 31 und 85 %), Prozent-Legende unten entfaellt; 'Station meldet Sonne', wenn trotz 85 % und mehr Teilweise gilt.
// elmo-sonnen-cam-card v1.76 (22.12.2026): Timeline-Eintrag 'Kameras im Ruhemodus' ueber der letzten Daemmerungsrunde, sobald beide Kameras im Infrarot sind (binary_sensor.kamera_nacht, Uhrzeit aus dem Verlauf, heute und gestern).
// elmo-sonnen-cam-card v1.75 (22.12.2026): Kopf - was ruht (Nacht, Regen-Pause, nicht nötig, ruht), klappt zu einem flachen ausgegrauten Kasten mit Grund und letztem Stand ein (Antippen zeigt alles); Aktives mit farbigem Rahmen und Status-Pille.
// elmo-sonnen-cam-card v1.74 (22.12.2026): Daemmerungsrunden (Sonne unter 1 Grad) heissen 'Dämmerung' statt 'Himmel grau', darunter 'kein Morgenrot' / 'kein Abendrot' bzw. 'Himmel rosa/rot/golden'; Symbol Sonne am Horizont ohne Pfeil.
// elmo-sonnen-cam-card v1.73 (22.12.2026): Timeline als Wetterband (Mockup B) - festgelegtes Wetter als Titel mit grossem Symbol, Linie in der Wetterfarbe, Entscheidung nur als kleiner Kreis rechts; darunter Legende mit den Prozentgrenzen (Sonnig bis 30, Teilweise 31-84, Bewölkt ab 85 % Wolken). Label 'Himmel' entfaellt.
// elmo-sonnen-cam-card v1.72 (22.12.2026): Runden-Kennung jetzt mit Datum (TTMM_HHMM statt Wochentag) - Bilanz liest beide Formate.
// elmo-sonnen-cam-card v1.71 (11.12.2026): Bewoelkung gesamt - Zeitleiste zeigt 'Ø xx % Wolken' je Runde, Details oben 'Bewoelkung gesamt: Ø xx % aus a / b / c % · staerkstes Bild → Kamera: Klasse'.
// elmo-sonnen-cam-card v1.70 (10.12.2026): Korrektur eines Niederschlag-Checks stellt auch die Grenzwerte nach (wie 'Niederschlagsart melden', Werte zur Zeit des Checks aus dem Verlauf, je Korrektur max. 0,3 °C, nur wenn die Wetterdaten damals daneben lagen) und zeigt, was sich geaendert hat.
// elmo-sonnen-cam-card v1.69 (10.12.2026): Niederschlag-Checks korrigieren (nur Admin): 'Korrigieren (optional)' im aufgeklappten Check -> Was fiel wirklich? / Lag Schnee? -> script.niederschlag_kamera_bewertung (Logbuch 'Niederschlag-Kamera Bewertung', Lernbeispiele fuer die KI); spaetere Checks mit derselben KI-Schneedecke zeigen 'mit korrigiert'.
// elmo-sonnen-cam-card v1.68 (09.12.2026): Timeline - Art-Label vor der zweiten Zeile ('Himmel' grau, 'Niederschlag' lila) und Filter Alle | Himmel | Niederschlag unter Heute/Gestern (Mockup A + C).
// elmo-sonnen-cam-card v1.67 (09.12.2026): Spaltenicons neutral statt gelb/lila; Himmel-Symbol nach letzter Einstufung (Sonne/teils/Wolken/Nebel/Nacht), Niederschlag-Symbol nach Niederschlagsart.
// elmo-sonnen-cam-card v1.66 (09.12.2026): Kopf in zwei Spalten 'Himmel' | 'Niederschlag' (Mockup A, Variante 2) - je eigener Status (im Takt/läuft/pausiert/Nacht bzw. aktiv/nicht nötig/ruht); nicht gebrauchte Spalte grau mit gestricheltem Rand, letztes Ergebnis bleibt farbig. Treffer/KI/von dir und Treffsicherheit in der Himmel-Spalte, Checks-Zähler in der Niederschlag-Spalte.
// elmo-sonnen-cam-card v1.65 (09.12.2026): Status-Kaesten unter dem Kopf farbig - letzte Himmel-Runde nach Ergebnis (gruen/cyan/rot, grau alt oder unklar), naechste Runde gruen im Takt, grau nachts; letzter Check auch lila bei liegender Schneedecke.
// elmo-sonnen-cam-card v1.64 (09.12.2026): Niederschlag-Check-Takt :10/:30/:50 (versetzt zu den Himmel-Runden); Chip 'nicht nötig – Himmel-Runde deckt ab' statt 'wartet'.
// elmo-sonnen-cam-card v1.63 (09.12.2026): Check nach Kamera-Schnee ohne neue Flocken, aber mit liegender Schneedecke = 'Schneedecke liegt · kein Zuwachs' (lila; orange 'kein neuer Schnee', wenn Wetterdaten nicht Schnee) statt 'Kamera sieht keinen Schnee mehr'.
// elmo-sonnen-cam-card v1.62 (09.12.2026): Kopf-Chips (übereinstimmend, KI-Eingriffe, von dir, Checks) linksbündig in eigener Zeile unter dem Titel; Timeline-Texte brechen um statt '…' abzuschneiden.
// elmo-sonnen-cam-card v1.61 (09.12.2026): Niederschlag-Checks ohne falsches 'unklar' - nichts Fallendes sichtbar ist ein Ergebnis: Kreis 'Schneedecke liegt' (lila) bzw. 'Boden nass' (blau) bzw. 'nichts zu sehen'; grau unklar nur bei Sicherheit < 60 %, 'Bild unbrauchbar' eigen; Detail zeigt 'fällt' und 'Boden'.
// elmo-sonnen-cam-card v1.60 (08.12.2026): Status als Pille 'an / aus / Fehler' hinter dem Titel (Mockup Variante 2) - an gruen pulsierend, aus grau, Fehler rot (KI ohne Antwort bei Runde oder Check).
// elmo-sonnen-cam-card v1.59 (08.12.2026): Status-Punkt direkt hinter der Ueberschrift (stand vorher wegen flex:1 des Titels ganz rechts).
// elmo-sonnen-cam-card v1.58 (08.12.2026): Status-Punkt neben dem Titel (gruen pulsierend aktiv, schneller wenn gerade eine Runde/ein Check laeuft; gelb pausiert; grau ruht).
// elmo-sonnen-cam-card v1.57 (08.12.2026): Check-Chips nach Farbkonzept - aktiv gruen, wartet/ruht grau, letzter Check nach Ergebnis (Schnee lila, Regen blau).
// elmo-sonnen-cam-card v1.56 (08.12.2026): Checks vergleichen mit den Wetterdaten ohne Kamera (wd) - 'Schnee bestaetigt' nur, wenn auch die Wetterdaten Schnee sagen, sonst 'Kamera sieht Schnee statt Eisregen'.
// elmo-sonnen-cam-card v1.55 (08.12.2026): Niederschlag-Checks Variante B - grosser Punkt = Wirkung (Schnee bestaetigt / Kamera stellt auf Schnee / ... bestaetigt / unklar), Abzeichen = was die Kamera sah (Flocke/Tropfen/Korn); gleiche Checks gebuendelt (xn seit); Kopf-Chip 'n Checks · m× Schnee'; 'Himmel-Treffsicherheit'.
// elmo-sonnen-cam-card v1.54 (08.12.2026): Tag 'mehr Schnee' mit Pfeil wieder neben 'Schnee gilt'.
// elmo-sonnen-cam-card v1.53 (08.12.2026): Niederschlag-Checks zeitlich in die Zeitlinie der Himmel-Runden eingereiht (eigener Block unten entfaellt), Tagesauswahl zaehlt Checks mit.
// elmo-sonnen-cam-card v1.52 (08.12.2026): Niederschlag-Checks als Zeitlinie wie die Himmel-Runden (Linie, Punkt, Titel + graue Unterzeile mit Schneedecke, mehr Schnee, Sicherheit).
// elmo-sonnen-cam-card v1.51 (08.12.2026): Niederschlag-Check-Chip nennt den Grund (aktiv: Art und Temperatur; wartet: Himmel-Runde gerade gelaufen; ruht: kein Niederschlag bzw. zu warm).
// elmo-sonnen-cam-card v1.50 (08.12.2026): Niederschlag-Check nachts nur mit Hof-Bild (Garten im Infrarot ohne Aussage).
// elmo-sonnen-cam-card v1.49 (08.12.2026): Kopf-Chips unterscheiden Himmel-Runde und Niederschlag-Check (letzter / naechster).
// elmo-sonnen-cam-card v1.48 (08.12.2026): heisst jetzt 'Wetter-Kamera'; neuer Block 'Niederschlag-Checks' (script.niederschlag_kamera_check, Logbuch 'Niederschlag-Kamera'): Art, Schneedecke, mehr Schnee, Sicherheit, Hof-/Garten-Bild beim Antippen.
// elmo-sonnen-cam-card v1.47 (29.11.2026): visueller Editor (wichtigste Felder + Weitere Optionen).
// ELMO Sonnen-Kamera-Karte v1.46 (25.11.2026) – Schleier-Chip je Runde (Logbuch sl/sq) und je Bild (schleier)
// v1.45 (24.11.2026) – Hof-Bild ohne Wolken/Himmel/Sonne, nur Schnee/Reif
// v1.44 (24.11.2026) – Kennzeichen Reif (Logbuch rf): eigener Chip statt Schnee, Hof-Bild heisst 'Hof · Schnee/Reif'
// v1.43 (19.11.2026) – Hoehe halten gegen Springen, grosses Bild mit fester 16:9-Flaeche
// v1.42 (17.11.2026) – Treffsicherheit: Runden unter der Schattengrenze zaehlen gar nicht mehr (vorher nur Treffer ausgenommen, Widersprueche gezaehlt - drueckte die Quote)
// v1.41 (16.11.2026) – bei Regen-Nowcast Chip 'Runden pausiert' statt 'naechste in xx Min' (binary_sensor.sonnen_regen_nowcast)
// v1.40 (15.11.2026) – Extra-Runde bei Lichtwechsel markiert (Logbuch xr)
// v1.39 (14.11.2026) – Sicherheit im Verlauf farbig (gruen/gelb/rot), Chip-Symbol Haken
// v1.38 (13.11.2026) – Sicherheit der Runde (Mittel der Bilder) auch im Verlauf, bei Gruppen als Ø
// v1.37 (13.11.2026) – KI-Sicherheit je Bild als Chip in der Auswertung (gruen ab 80, gelb 70-79, rot darunter = zaehlt nicht)
// v1.36 (11.11.2026) – Runden-Chips zweizeilig (Uhrzeit/Ergebnis in zweiter Zeile), umbrechend
// v1.35 (11.11.2026) – Runden-Zeile als Chips mit Icon
// v1.34 (11.11.2026) – Zeile 'Letzte Runde vor xx Min · naechste in xx Min' unter dem Kopf, minuetlich aktualisiert
// v1.33 (08.11.2026) – Giebel (Sueden) als erstes Himmelsbild, Reihenfolge Giebel · Schluechtern · Kohlewald, Hof nur bei Schnee-Auswertung (hf); Bilder waagerecht scrollbar in fester Groesse (3 sichtbar)
// v1.32 (04.11.2026) – Runden mit nur einem ausgewerteten Himmelsbild (ez): Hinweis-Chip, 'ein Bild' in der Kamerazeile, ueber der Grenze 'KI hat notiert' statt 'an die Kalibrierung uebergeben'
// v1.31 (04.11.2026) – Wolkenton und Glutfarbe je Runde (Chips mit Farbpunkt, Ton je Bild); Detailflaeche und markierte Zeile leicht dunkler
// v1.30 (03.11.2026) – Detailflaeche in der Farbe der markierten Zeile, nahtlos verbunden; Zeitlinie pro Zeile, unterbrochen hinter den Details
// Zeigt die Runden von automation.sonnen_cam_abgleich (Logbuch-Eintraege "Sonnen-Cam" an
// input_text.sonnen_cam_letzte_runde) und laesst Widersprueche nachtraeglich bewerten
// (script.sonnen_cam_bewertung). Bilder: /media/sonnen_cam/<f oder id>_{std,him,gar}.jpg, erst beim Aufklappen geladen.
const SCC_ENTITY = 'input_text.sonnen_cam_letzte_runde';
const SCC_BILANZ = 'input_text.sonnen_cam_bilanz';
const SCC_SONNE = 'input_boolean.sonnen_cam_sonnenfall_bestatigt';
const SCC_FREI = 'binary_sensor.sonnen_cam_lernen_freigeschaltet';
const SCC_ZIEL = 5;
const SCC_VIEWS = [['std', 'Hof', '', 0], ['him', 'Schlüchtern', 'W', 278], ['gar', 'Kohlewald', 'O', 75]];
// Seit 08.11.2026 (Runden mit gi): Giebel zuerst, Hof nur wenn fuer Schnee ausgewertet (hf)
const SCC_VIEWS_NEU = [['gie', 'Giebel', 'S', 180], ['him', 'Schlüchtern', 'W', 278], ['gar', 'Kohlewald', 'O', 75]];
const SCC_HOF = ['std', 'Hof · Schnee/Reif', '', 0];
const SCC_KOR = ['Sonnig', 'Teilweise bewölkt, etwas Sonne', 'Bewölkt', 'Nebel'];
// Einheitliche Farbskala (wie Jetzt-Zeile und Systemeinstufung): grau -> blassgelb -> gelb -> orange, Nebel lavendel
const SCC_FARBE = { 'klar': '#ffd60a', 'leicht bewölkt': '#e6d37a', 'teilweise bewölkt': '#d1cba0', 'überwiegend bewölkt': '#aaa89c', 'bedeckt': '#8e8e93', 'Nebel oder Dunst': '#a08cc8' };
// Wolkenton (v1.31): Farbpunkt in der Farbe, die auch die ELMO-Karte fuer die Wolken nutzt
const SCC_TON = { 'weiß': '#ffffff', 'hellgrau': '#e8e8ec', 'grau': '#bec0c6', 'dunkelgrau': '#96989f', 'schiefer': '#788091', 'gelblich': '#ecdebe' };

class ElmoSonnenCamCard extends HTMLElement {
  setConfig(config) {
    this._config = config || {};
    this._open = new Set();
    this._wahl = new Set();
    this._gross = {};
    this._urls = {};
    this._rounds = [];
    this._urteile = {};
    this._lokal = {};
    this._nkLokal = {}; // v1.69
    this._nwLokal = {}; // v1.80
    this._nkEdit = null; // v1.69: {id, art, sd} beim Korrigieren
    this._key = '';
    if (!this.shadowRoot) this.attachShadow({ mode: 'open' });
  }

  set hass(hass) {
    this._hass = hass;
    const key = [SCC_ENTITY, SCC_BILANZ, SCC_SONNE, SCC_FREI, 'input_text.niederschlag_kamera', 'sensor.nachtwetter_kamera', 'binary_sensor.kamera_nacht'].map((e) => (hass.states[e] ? hass.states[e].last_changed + hass.states[e].state : '')).join('|');
    if (key !== this._key) {
      this._key = key;
      this._load();
    }
    // v1.81: gleiches Ergebnis hintereinander aendert nur das Attribut zeit; das Logbuch schreibt ein paar Sekunden spaeter
    const nz = ((hass.states['sensor.nachtwetter_kamera'] || {}).attributes || {}).zeit || '';
    if (nz !== this._nwZeit) {
      const erst = this._nwZeit === undefined; this._nwZeit = nz;
      if (!erst) for (const ms of [5000, 15000]) setTimeout(() => { if (this.isConnected) this._load(); }, ms);
    }
    const au = hass.states['automation.sonnen_cam_abgleich'];
    const mk = Math.floor(Date.now() / 60000) + '|' + (au && au.attributes ? au.attributes.current : '');
    if (mk !== this._minRunde) {
      this._minRunde = mk;
      const el = this.shadowRoot && this.shadowRoot.querySelector('.kcols');
      if (el) el.innerHTML = this._kamChips();
      const dot = this.shadowRoot && this.shadowRoot.querySelector('.sdot');
      if (dot) { const sd = this._statusDot(); dot.className = 'sdot ' + sd[0]; dot.title = sd[2]; dot.innerHTML = '<i></i>' + sd[1]; }
    }
  }

  getCardSize() { return 3; }

  // Kamera-Runde: wann zuletzt, wann als naechstes (v1.34, 11.11.2026). Bildet die Ausloeser von automation.sonnen_cam_abgleich nach:
  // :00 immer, :20/:40 nur unter 20 Grad, im Schattenfenster (+2 Grad) oder bei unruhigem Licht; nur ab -4 Grad und im Tagmodus beider Kameras.
  _st(id) { const e = this._hass && this._hass.states[id]; return e ? e.state : ''; }

  _sonne(date, lat, lon) {
    const d = (date.getTime() - Date.UTC(2000, 0, 1, 12)) / 86400000;
    const g = ((357.529 + 0.98560028 * d) % 360) * Math.PI / 180;
    const q = (280.459 + 0.98564736 * d) % 360;
    const L = ((q + 1.915 * Math.sin(g) + 0.020 * Math.sin(2 * g)) % 360) * Math.PI / 180;
    const e = (23.439 - 0.00000036 * d) * Math.PI / 180;
    const ra = Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L));
    const dec = Math.asin(Math.sin(e) * Math.sin(L));
    const gmst = (18.697374558 + 24.06570982441908 * d) % 24;
    const ha = ((gmst * 15 + lon) * Math.PI / 180) - ra;
    const la = lat * Math.PI / 180;
    return Math.asin(Math.sin(la) * Math.sin(dec) + Math.cos(la) * Math.cos(dec) * Math.cos(ha)) * 180 / Math.PI;
  }

  _dauer(min) { return min < 60 ? min + ' Min' : Math.floor(min / 60) + ' Std ' + (min % 60) + ' Min'; }

  _kamRunde() {
    const h = this._hass;
    if (!h) return '';
    const lr = this._st(SCC_ENTITY).split('|');
    const t0 = Date.parse(lr[0]);
    const vor = isNaN(t0) ? null : Math.max(0, Math.round((Date.now() - t0) / 60000));
    const zuletzt = vor === null ? 'Noch keine Runde' : 'Letzte Runde vor ' + this._dauer(vor) + ' (' + this._zeit(t0) + (lr[1] ? ', ' + lr[1] : '') + ')';
    const auto = h.states['automation.sonnen_cam_abgleich'];
    if (auto && auto.attributes && auto.attributes.current > 0) return zuletzt + ' · Runde läuft gerade';
    const cfg = h.config || {};
    const lat = cfg.latitude || 50.36, lon = cfg.longitude || 9.56;
    const unruhig = this._st('binary_sensor.sonnenstrahlung_wechselhaft') === 'on' || this._st('binary_sensor.sonnen_helle_wolken') === 'on';
    const gr = parseFloat(this._st('sensor.sonnen_schattengrenze'));
    const grenze = isNaN(gr) ? 8 : gr;
    const jetzt = new Date();
    let t = new Date(jetzt); t.setSeconds(0, 0); t.setMinutes(Math.floor(t.getMinutes() / 20) * 20 + 20);
    let naechste = null, takt = '';
    for (let i = 0; i < 80; i++) {
      const el = this._sonne(t, lat, lon);
      if (el > -4) {
        const zwanzig = el < 20 || unruhig || el < grenze + 2;
        if (t.getMinutes() === 0 || zwanzig) { naechste = t; takt = zwanzig ? '20-Min-Takt' : 'stündlich'; break; }
      }
      t = new Date(t.getTime() + 20 * 60000);
    }
    if (!naechste) return zuletzt;
    const inMin = Math.max(1, Math.ceil((naechste - jetzt) / 60000));
    const morgen = naechste.toDateString() !== jetzt.toDateString();
    let wann = morgen ? 'morgen um ' + this._zeit(naechste) : (inMin <= 90 ? 'in ' + inMin + ' Min (' + this._zeit(naechste) + ', ' + takt + ')' : 'um ' + this._zeit(naechste));
    const tagmodus = this._st('sensor.hof_tag_nacht_zustand') === 'day' && this._st('sensor.garten_tag_nacht_zustand_2') === 'day';
    if (!tagmodus) wann = 'sobald die Kameras auf Tagmodus schalten' + (morgen ? '' : ' (frühestens ' + this._zeit(naechste) + ')');
    const person = this._st('binary_sensor.reolink_trackmix_poe_person') === 'on' || this._st('binary_sensor.garten_person_2') === 'on';
    return zuletzt + ' · nächste ' + wann + (person ? ' – wartet, solange jemand im Bild ist' : '');
  }

  // v1.66 (Mockup A, Variante 2): Kopf in zwei Spalten 'Himmel' | 'Niederschlag'. Jede Spalte mit eigenem Status;
  // wird sie gerade nicht gebraucht (Nacht, Regen-Pause, Check nicht noetig/ruht), ist sie zurueckgenommen: Kopf und Kaesten grau,
  // das letzte Ergebnis (Klasse keep) behaelt seine Farbe. Chips (Treffer, KI, von dir) und Treffsicherheit kommen aus _render (this._kHim/_kNk).
  _kamChips() {
    const txt = this._kamRunde();
    const ch = (ic, t, f, keep) => {
      const m = /^(.*?) \((.*)\)$/.exec(t);
      const inhalt = m ? '<span class="rz"><span>' + this._esc(m[1]) + '</span><small>' + this._esc(m[2].replace(', ', ' · ')) + '</small></span>' : '<span class="rz"><span>' + this._esc(t) + '</span></span>';
      return '<span class="kc rc' + (keep ? ' keep' : '') + '"' + (f ? ' style="background:' + f + '2e;color:' + f + '"' : '') + '><ha-icon icon="' + ic + '"></ha-icon>' + inhalt + '</span>';
    };
    const teile = (txt || 'Noch keine Runde').split(' · ');
    const r0 = (this._rounds || [])[0];
    const rAlt = !r0 || Date.now() - new Date(r0.t).getTime() > 90 * 60000;
    const rF = rAlt ? '' : (this._ausfall(r0) ? '#ff453a' : ({ treffer: '#30d158', farbe: '#30d158', widerspruch: '#32ade6' }[r0.s] || ''));
    let hh = ch('mdi:history', teile[0].replace('Letzte Runde ', 'letzte Runde ').replace('Noch keine Runde', 'noch keine Runde'), rF, true);
    const rest = teile.slice(1).join(' · ');
    let hs = ['aktiv', '#30d158', true], nacht = false;
    if (/läuft gerade/.test(rest)) { hh += ch('mdi:progress-clock', 'Runde läuft gerade', '#32ade6'); hs = ['läuft', '#32ade6', true]; }
    else if (this._st('binary_sensor.sonnen_regen_nowcast') === 'on') { hh += ch('mdi:weather-pouring', 'Himmel-Runden pausiert (Regen-Nowcast, weiter nach dem Regen)', '#0a84ff'); hs = ['pausiert · Regen', '', false]; }
    else if (rest) {
      const p = rest.split(' – ');
      nacht = /Tagmodus|morgen/.test(p[0]);
      hh += ch(/Tagmodus/.test(p[0]) ? 'mdi:weather-night' : 'mdi:timer-sand', p[0].replace(/^nächste /, 'nächste Runde '), nacht || p[1] ? '' : '#30d158');
      if (p[1]) { hh += ch('mdi:account-alert', p[1], '#ff9f0a'); hs = ['wartet', '#ff9f0a', true]; }
      if (nacht) hs = ['Nacht', '', false];
      const lj = nacht ? null : this._lichtJetzt(); // v1.87
      if (lj) hh += ch('mdi:brightness-6', lj[0], lj[1]);
    } else { nacht = true; hs = ['Nacht', '', false]; }
    const nk = this._nkChips(ch);
    // v1.75: ruhende Spalte eingeklappt und ausgegraut, Antippen klappt auf (this._kolAuf); aktive mit Rahmen in der Statusfarbe
    this._kolAuf = this._kolAuf || new Set();
    const spalte = (ic, titel, st, inhalt, kurz) => {
      const an = st[2], auf = an || this._kolAuf.has(titel);
      const pille = '<span class="s"' + (an && st[1] ? ' style="background:' + st[1] + '2e;color:' + st[1] + '"' : '') + '>' + (an ? '<i></i>' : '<ha-icon icon="mdi:sleep"></ha-icon>') + this._esc(st[0]) + '</span>';
      return '<div class="col' + (an ? ' akt' : ' aus' + (auf ? '' : ' zu')) + '"' + (an ? (st[1] ? ' style="background:' + st[1] + '17;border-color:' + st[1] + '66"' : '') : ' data-kol="' + titel + '"') + '><div class="ch"><ha-icon icon="' + ic + '"></ha-icon>' + titel + pille + (an ? '' : '<ha-icon class="kv" icon="mdi:chevron-' + (auf ? 'up' : 'down') + '"></ha-icon>') + '</div>' + (auf ? inhalt : '<div class="kz">' + this._esc(kurz) + '</div>') + '</div>';
    };
    const zuletzt = (iso) => {
      const t = new Date(iso); if (isNaN(t)) return '';
      const tage = Math.round((new Date().setHours(0, 0, 0, 0) - new Date(t).setHours(0, 0, 0, 0)) / 86400000);
      return 'zuletzt ' + (tage <= 0 ? this._zeit(t) : tage === 1 ? 'gestern ' + this._zeit(t) : t.getDate() + '.' + (t.getMonth() + 1) + '.');
    };
    const ab = /(\d\d:\d\d)/.exec(rest);
    const hKurz = [nacht ? (ab ? 'schläft bis ca. ' + ab[1] : 'schläft bis morgen früh') : 'weiter nach dem Regen', zuletzt(this._st(SCC_ENTITY).split('|')[0])].filter((x) => x).join(' · ');
    const nKurz = [nk.kurz, zuletzt(this._st('input_text.niederschlag_kamera').split('|')[0])].filter((x) => x).join(' · ');
    // v1.67: Himmel-Icon neutral (kein Gelb) und passend zur letzten Einstufung
    const ein = (this._st(SCC_ENTITY).split('|')[1] || '').toLowerCase();
    const hIc = nacht ? 'mdi:weather-night' : /sonn|klar/.test(ein) ? 'mdi:weather-sunny' : /leicht|teilweise|teils|heiter/.test(ein) ? 'mdi:weather-partly-cloudy' : /nebel|dunst/.test(ein) ? 'mdi:weather-fog' : /bewölkt|bedeckt|trüb/.test(ein) ? 'mdi:weather-cloudy' : 'mdi:weather-partly-cloudy';
    // v1.84: Nacht-Checks einsortiert (Martin): Niesel ist Niederschlag, Nebel ist Himmel - keine eigene Spalte 'Nacht' mehr.
    // Laeuft kein normaler Niederschlag-Check, zeigt die Spalte Niederschlag nachts den Nacht-Check (Lage, letzter, naechster).
    const nl = nacht && !nk.st[2] ? this._nwLage() : null;
    const nw0 = (this._nw || [])[0], nwA = nw0 ? this._nwArt(nw0) : null, nwVor = nw0 ? Math.max(0, Math.round((Date.now() - new Date(nw0.t)) / 60000)) : 9999;
    let nSt = nk.st, nHtml = nk.html + (nk.mini ? '<div class="nmini">' + this._esc(nk.mini) + '</div>' : ''), nK = nKurz;
    if (nl) {
      const lz = nw0 ? ch(nwA[2], (nwVor < 720 ? 'letzter Nacht-Check vor ' + this._dauer(nwVor) : 'letzter Nacht-Check gestern') + ' (' + this._zeit(nw0.t) + ', ' + nwA[0] + ')', nwA[1] === '#8e8e93' ? '' : nwA[1], true) : ch('mdi:history', 'noch kein Nacht-Check', '', true);
      nSt = nl.laeuft ? ['läuft', '#32ade6', true] : nl.an ? ['aktiv', '#30d158', true] : ['ruht', '', false];
      nHtml = lz + ch(nl.an ? 'mdi:timer-sand' : 'mdi:sleep', nl.txt.replace('nächster Check', 'nächster Nacht-Check'), nl.an ? '#30d158' : '');
      nK = [nl.txt.split(' (')[0], nw0 ? zuletzt(nw0.t) : ''].filter((x) => x).join(' · ');
    }
    // Nebel vom Nacht-Check (gilt wie im Wettertext 45 Min) gehoert in die Spalte Himmel
    let hIcN = hIc;
    if (nacht && nwA && nwA[0] === 'Nebel' && nwVor <= 45) { hs = ['Nebel', '#a08cc8', true]; hIcN = 'mdi:weather-fog'; hh = ch('mdi:weather-fog', 'Nebel laut Nacht-Check (' + this._zeit(nw0.t) + (nw0.kor ? (nw0.ok ? ', von dir bestätigt' : ', von dir korrigiert') : ', ' + Math.round(+nw0.si || 0) + ' % sicher') + ')', '#a08cc8', true) + hh; }
    return spalte(hIcN, 'Himmel', hs, hh + (this._kHim || ''), hKurz) +
      spalte({ Schnee: 'mdi:weather-snowy', Regen: 'mdi:weather-rainy', Schneeregen: 'mdi:weather-snowy-rainy', Eisregen: 'mdi:weather-hail' }[this._st('sensor.niederschlagsart')] || 'mdi:weather-snowy-rainy', 'Niederschlag', nSt, nHtml + (this._kNk || ''), nK);
  }

  _nkChips(ch) {
    // v1.51: mit Grund, warum der Check laeuft oder ruht (Bedingungen von automation.niederschlag_kamera_check:
    // Niederschlag faellt laut sensor.niederschlagsart, hoechstens 3 Grad, letzte Himmel-Runde aelter als 25 Min; Takt :10/:30/:50 (seit v1.64), dazu 2 Min nach Niederschlagsbeginn)
    const nk = this._st('input_text.niederschlag_kamera').split('|');
    const t0 = Date.parse(nk[0]);
    const vor = isNaN(t0) ? null : Math.max(0, Math.round((Date.now() - t0) / 60000));
    const art = this._st('sensor.niederschlagsart');
    const temp = parseFloat(this._st('sensor.wohnen_wohnen_wohnen_aussen_temperature'));
    const tTxt = isNaN(temp) ? '' : (Math.round(temp * 10) / 10).toString().replace('.', ',') + ' °C';
    const nass = ['Regen', 'Schneeregen', 'Schnee', 'Eisregen'].includes(art);
    const kalt = !isNaN(temp) && temp <= 3;
    const hr = Date.parse(this._st(SCC_ENTITY).split('|')[0]);
    const hrVor = isNaN(hr) ? 999 : Math.round((Date.now() - hr) / 60000);
    let html = '';
    // v1.57 Farben nach Konzept: letzter Check nach Ergebnis (Schnee lila, Regen blau, sonst grau), aktiv = gruen (laeuft), wartet/ruht = grau (Info)
    const nkF = (nk[1] === 'Schneeflocken' || nk[4] === 'ja' || nk[3] === 'angezuckert' || nk[3] === 'geschlossen') && (+nk[2] || 0) >= 60 ? '#bf5af2' : (nk[1] === 'Regen' ? '#0a84ff' : '');
    if (vor !== null && vor <= 180) html += ch(nkF === '#bf5af2' ? 'mdi:snowflake' : (nkF ? 'mdi:water' : 'mdi:weather-snowy-rainy'), 'letzter Check vor ' + this._dauer(vor) + ' (' + this._zeit(t0) + (nk[1] ? ', ' + ((nk[1] === 'nichts zu sehen' || nk[1] === 'nicht beurteilbar') && (nk[3] === 'angezuckert' || nk[3] === 'geschlossen') ? 'Schneedecke liegt' : nk[1]) : '') + ')', nkF, true);
    else html += ch('mdi:history', vor === null ? 'noch kein Niederschlag-Check' : 'letzter Check ' + (vor < 1440 ? 'um ' + this._zeit(t0) : 'am ' + new Date(t0).toLocaleDateString('de-DE')), '', true);
    let st, kurz = '';
    const wd = this._st('sensor.niederschlagsart_wetterdaten');
    const mini = nass ? art + (tTxt ? ', ' + tTxt : '') + (wd && wd !== 'unknown' && wd !== 'unavailable' ? ' · Wetterdaten: ' + wd : '') : '';
    // v1.64: Takt :10/:30/:50 (versetzt zu den Himmel-Runden :00/:20/:40) - naechster Slot nach jetzt
    const slot = (ab) => { const x = new Date(ab); x.setSeconds(0, 0); x.setMinutes(x.getMinutes() + 1); for (let i = 0; i < 60 && x.getMinutes() % 20 !== 10; i++) x.setMinutes(x.getMinutes() + 1); return x; };
    const n = slot(Date.now());
    const inMin = Math.max(1, Math.ceil((n - Date.now()) / 60000));
    if (nass && kalt && hrVor > 25) {
      html += ch('mdi:timer-sand', 'nächster Check in ' + inMin + ' Min (' + this._zeit(n) + ' · Takt :10/:30/:50)', '#30d158');
      st = this._st('script.niederschlag_kamera_check') === 'on' ? ['läuft', '#32ade6', true] : ['aktiv', '#30d158', true];
    } else if (nass && kalt) {
      const ab = slot(hr + 25 * 60000 - 60000);
      html += ch('mdi:camera-iris', 'Himmel-Runde deckt ab (vor ' + hrVor + ' Min · Check frühestens ' + this._zeit(ab) + ')', '');
      st = ['nicht nötig', '', false]; kurz = 'Himmel-Runde deckt ab';
    } else {
      const grund = !nass ? 'kein Niederschlag' + (art && art !== 'trocken' && art !== 'unknown' && art !== 'unavailable' ? '' : ' laut Nowcast') : 'zu warm: ' + tTxt + ', aktiv bis 3 °C';
      html += ch('mdi:sleep', 'ruht (' + grund + ' · startet bei Niederschlag und höchstens 3 °C)', '');
      st = ['ruht', '', false]; kurz = !nass ? (art === 'trocken' ? 'trocken' : 'kein Niederschlag') : art + ' · zu warm (' + tTxt + ')';
    }
    return { html, st, mini, kurz };
  }

  // v1.58: Status-Punkt neben dem Titel - gruen pulsierend = Kamera ueberwacht (Himmel-Runden im Takt oder Niederschlag-Check aktiv,
  // schneller, solange gerade eine Runde/ein Check laeuft); gelb = pausiert (Himmel-Runden wegen Regen-Nowcast, Check greift nicht);
  // grau ruhig = ruht (Nacht oder trocken, nichts zu pruefen)
  _statusDot() {
    // v1.60 (Variante 2): Status-Pille an / aus / Fehler. Fehler = letzte Himmel-Runde (hoechstens 90 Min alt) ohne KI-Antwort
    // oder letzter Niederschlag-Check gestartet, aber nach 3 Min kein Ergebnis (KI hat nicht geantwortet).
    const h = this._hass;
    if (!h) return ['aus', 'aus', ''];
    const au = h.states['automation.sonnen_cam_abgleich'];
    const laeuft = (au && au.attributes && au.attributes.current > 0) || this._st('script.niederschlag_kamera_check') === 'on';
    const tag = this._st('sensor.hof_tag_nacht_zustand') === 'day' && this._st('sensor.garten_tag_nacht_zustand_2') === 'day';
    const regen = this._st('binary_sensor.sonnen_regen_nowcast') === 'on';
    const art = this._st('sensor.niederschlagsart');
    const temp = parseFloat(this._st('sensor.wohnen_wohnen_wohnen_aussen_temperature'));
    const check = ['Regen', 'Schneeregen', 'Schnee', 'Eisregen'].includes(art) && !isNaN(temp) && temp <= 3;
    const r0 = (this._rounds || [])[0];
    const rFehler = r0 && this._ausfall(r0) && Date.now() - new Date(r0.t).getTime() <= 90 * 60000;
    const sc = h.states['script.niederschlag_kamera_check'];
    const tStart = sc && sc.attributes && sc.attributes.last_triggered ? new Date(sc.attributes.last_triggered).getTime() : 0;
    const tErg = Date.parse(this._st('input_text.niederschlag_kamera').split('|')[0]) || 0;
    const cFehler = !laeuft && tStart && tStart - tErg > 60000 && Date.now() - tStart > 3 * 60000 && Date.now() - tStart <= 90 * 60000;
    if (rFehler || cFehler) return ['err', 'Fehler', rFehler ? 'Fehler – KI hat bei der letzten Himmel-Runde nicht geantwortet' : 'Fehler – letzter Niederschlag-Check ohne Ergebnis (KI hat nicht geantwortet)'];
    if (laeuft) return ['an jetzt', 'an', 'an – Kamera schaut gerade'];
    const hr = Date.parse(this._st(SCC_ENTITY).split('|')[0]);
    if (check && !isNaN(hr) && Date.now() - hr <= 25 * 60000) return ['an', 'an', 'an – Himmel-Runden decken den Niederschlag ab'];
    if (check) return ['an', 'an', 'an – Niederschlag-Check im 20-Min-Takt (:10/:30/:50)'];
    if (tag && !regen) return ['an', 'an', 'an – Himmel-Runden im Takt'];
    if (tag && regen) return ['aus', 'aus', 'aus – Himmel-Runden pausiert wegen Regen, Niederschlag-Check erst ab höchstens 3 °C'];
    const nl = this._nwLage(); if (nl && nl.an) return [nl.laeuft ? 'an jetzt' : 'an', 'an', 'an – Nacht-Check auf Niesel und Nebel (:05/:35)'];
    return ['aus', 'aus', 'aus – Nacht und kein Niederschlag, nichts zu prüfen'];
  }

  _views(r) {
    if (!r || !r.gi) return SCC_VIEWS;
    return r.hf ? SCC_VIEWS_NEU.concat([SCC_HOF]) : SCC_VIEWS_NEU;
  }

  // Sicherheit der Runde (v1.38): Mittel der KI-Sicherheit aller beurteilbaren Himmelsbilder
  _sicher(r) {
    if (!r || !r.v) return null;
    const w = ['gie', 'him', 'gar'].map((k) => r.v[k]).filter((d) => d && typeof d.sicherheit === 'number' && d.himmel_zustand !== 'nicht beurteilbar').map((d) => d.sicherheit);
    return w.length ? Math.round(w.reduce((a, b) => a + b, 0) / w.length) : null;
  }

  _sicherGrp(liste) {
    const w = liste.map((r) => this._sicher(r)).filter((x) => x !== null);
    return w.length ? Math.round(w.reduce((a, b) => a + b, 0) / w.length) : null;
  }

  // v1.39: Sicherheit im Verlauf farbig - gruen ab 80, gelb 70-79, rot darunter
  _siSpan(v, vor) {
    const f = v >= 80 ? '#30d158' : (v >= 70 ? '#ffd60a' : '#ff453a');
    return '<span style="color:' + f + ';font-weight:500">' + (vor || '') + v + '&nbsp;%&nbsp;sicher</span>';
  }

  async _load() {
    if (!this._hass) return;
    const ende = new Date();
    const start = new Date(); start.setDate(start.getDate() - 1); start.setHours(0, 0, 0, 0);
    let ev = [];
    try {
      ev = await this._hass.callWS({ type: 'logbook/get_events', start_time: start.toISOString(), end_time: ende.toISOString(), entity_ids: [SCC_ENTITY, 'input_text.sonnen_schwellen_grund', 'input_text.niederschlag_kamera', 'sensor.nachtwetter_kamera'] });
    } catch (e) { ev = []; }
    // v1.76: Beginn des Ruhemodus je Abend (aus -> an nach 12 Uhr; Neustart-Luecken 'unavailable' zaehlen nicht als Wechsel)
    try {
      const KN = 'binary_sensor.kamera_nacht';
      const hv = await this._hass.callWS({ type: 'history/history_during_period', start_time: start.toISOString(), end_time: ende.toISOString(), entity_ids: [KN], minimal_response: true, no_attributes: true });
      let alt = '';
      const ruhe = [];
      for (const x of (hv && hv[KN]) || []) {
        if (x.s !== 'on' && x.s !== 'off') continue;
        const t = (x.lc || x.lu) * 1000;
        if (x.s === 'on' && alt === 'off' && new Date(t).getHours() >= 12) ruhe.push(t);
        alt = x.s;
      }
      this._ruhe = ruhe;
    } catch (e) { /* letzter Stand bleibt */ }
    const rounds = [];
    const urteile = {};
    const lern = [];
    const nkKor = {}; // v1.69: Korrekturen der Niederschlag-Checks
    const nw = [], nwKor = {}; // v1.80: Nacht-Checks
    const nk = []; // v1.48: Niederschlag-Checks (script.niederschlag_kamera_check)
    for (const x of ev || []) {
      if (x.entity_id === 'input_text.sonnen_schwellen_grund' && x.state && /^(\d\d:\d\d\s+)?Kamera[^:]*:/.test(x.state)) {
        const w = x.state.split('→').slice(1).join('→');
        let art = 'info';
        if (/gelernt/.test(w)) art = 'gelernt'; else if (/[Pp]asst/.test(w)) art = 'passt'; else if (/notiert/.test(w)) art = 'notiert'; else if (/Pause/.test(w)) art = 'pause';
        lern.push({ when: new Date(typeof x.when === 'number' ? x.when * 1000 : x.when).getTime(), art: art, text: w.trim() });
        continue;
      }
      if (!x.message) continue;
      let d = null;
      try { d = JSON.parse(x.message); } catch (e) { continue; }
      if (x.name === 'Nachtwetter' && d && d.id) { nw.push(d); continue; }
      if (x.name === 'Nachtwetter Bewertung' && d && d.id) { nwKor[d.id + '|' + d.t] = d; continue; }
      if (x.name === 'Niederschlag-Kamera' && d && d.id) { nk.push(d); continue; }
      if (x.name === 'Niederschlag-Kamera Bewertung' && d && d.id) { nkKor[d.id] = d; continue; } // v1.69
      if (x.name === 'Sonnen-Cam' && d && d.id) rounds.push(d);
      else if (x.name === 'Sonnen-Cam Bewertung' && d && d.id) urteile[d.id] = d;
    }
    rounds.sort((a, b) => (a.t < b.t ? 1 : -1));
    const grenze = start.getTime();
    this._rounds = rounds.filter((r) => new Date(r.t).getTime() >= grenze);
    for (const id of Object.keys(this._lokal)) {
      if (urteile[id]) delete this._lokal[id];
      else urteile[id] = this._lokal[id];
    }
    this._urteile = urteile;
    this._lern = lern;
    nw.sort((a, b) => (a.t < b.t ? 1 : -1));
    for (const k of Object.keys(this._nwLokal)) { if (nwKor[k]) delete this._nwLokal[k]; else nwKor[k] = this._nwLokal[k]; }
    this._nw = nw.filter((r) => new Date(r.t).getTime() >= grenze).map((r) => { const k = nwKor[r.id + '|' + r.t]; return k ? Object.assign({}, r, { ak: r.art, art: k.art, si: 100, kor: true, ok: k.art === r.art }) : r; });
    nk.sort((a, b) => (a.t < b.t ? 1 : -1));
    for (const id of Object.keys(this._nkLokal)) { if (nkKor[id]) delete this._nkLokal[id]; else nkKor[id] = this._nkLokal[id]; }
    this._nkKorAlt = nkKor;
    this._nkRaw = nk.filter((r) => new Date(r.t).getTime() >= grenze);
    this._nk = this._nkKorr(this._nkRaw, nkKor);
    if (this._rounds.length && !this._init) {
      this._init = true;
      const off = this._rounds.find((r) => r.s === 'widerspruch' && !urteile[r.id]);
      if (!off) this._open.add(this._rounds[0].id);
    }
    this._render();
  }

  async _url(id, v, f) {
    const k = id + '_' + v;
    if (this._urls[k]) return this._urls[k];
    this._pend = this._pend || {};
    if (this._pend[k]) return this._pend[k];
    this._pend[k] = this._resolve(k, (f || id) + '_' + v);
    return this._pend[k];
  }

  async _resolve(k, datei) {
    try {
      const r = await this._hass.callWS({ type: 'media_source/resolve_media', media_content_id: 'media-source://media_source/local/sonnen_cam/' + datei + '.jpg' });
      this._urls[k] = this._hass.hassUrl(r.url);
    } catch (e) { this._urls[k] = 'x'; }
    return this._urls[k];
  }

  _zeit(t) {
    const d = new Date(t);
    return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  }

  _kurz(e) {
    if (!e) return '–';
    if (e.startsWith('Teilweise')) return 'Teilweise';
    return e;
  }

  // v1.86: Lichtaenderung in % beim Start einer Extra-Runde, gerechnet wie binary_sensor.sonnen_licht_geaendert
  // (Strahlung 10-Min-Mittel, normiert auf Klarhimmel, gegen die letzte gueltige Runde davor); null = nicht berechenbar
  _lichtDiff(r) {
    const norm = (x) => {
      const rad = x && x.kx ? parseFloat(x.kx.rad) : NaN, el = x ? parseFloat(x.el) : NaN;
      if (isNaN(rad) || isNaN(el)) return null;
      const s = Math.sin(Math.max(el, 0.5) * Math.PI / 180);
      return rad / (1098 * s * Math.exp(-0.057 / s));
    };
    const vor = (this._rounds || []).find((x) => x.t < r.t && x.s !== 'unklar' && x.s !== 'ausfall');
    const a = norm(vor), b = norm(r);
    return a === null || b === null || a <= 0.01 ? null : Math.round((b / a - 1) * 100);
  }

  // v1.87: Licht jetzt gegen das letzte gueltige Foto; Regeln wie binary_sensor.sonnen_licht_geaendert (Feld 21 der Runde = Schattengrenze
  // beim Foto) und wie der Ausloeser 'extra' in automation.sonnen_cam_abgleich. Ergebnis [Text, Farbe] oder null.
  _lichtJetzt() {
    const c = this._st('input_text.sonnen_cam_letzte_gueltige_runde').split('|'), m = (c[14] || '').split(':').map(parseFloat);
    const sun = this._hass.states['sun.sun'], el = sun ? parseFloat(sun.attributes.elevation) : NaN;
    const rad = parseFloat(this._st('sensor.gw1100a_solar_radiation_mittel_10min')), foto = Date.parse(c[0]);
    if (m.length !== 2 || m.some(isNaN) || isNaN(el) || el <= 3 || isNaN(rad) || isNaN(foto)) return null;
    const hc = (e) => { const s = Math.sin(Math.max(e, 0.5) * Math.PI / 180); return 1098 * s * Math.exp(-0.057 / s); };
    const r0 = m[0] / hc(m[1]);
    if (r0 <= 0.01) return null;
    const d = Math.round((rad / hc(el) / r0 - 1) * 100);
    const kopf = 'Licht ' + (d > 0 ? '+' : (d < 0 ? '−' : '±')) + Math.abs(d) + ' % seit Foto ' + this._zeit(foto);
    const g = parseFloat(this._st('sensor.sonnen_schattengrenze')), gr = isNaN(g) ? 8 : g, gf = parseFloat(c[20]);
    if (!(el >= gr || (el >= 8 && m[1] < gf))) return [kopf + ' (Extra-Runde gesperrt, Station im Schatten)', ''];
    const mel = this._hass.states['binary_sensor.sonnen_licht_geaendert'];
    if (!mel || mel.state !== 'on') return [kopf + ' (Extra-Runde ab ±' + (el >= gr ? 35 : 50) + ' %)', ''];
    const lr = Date.parse(this._st(SCC_ENTITY).split('|')[0]), lx = Date.parse(this._st('input_datetime.sonnen_cam_extra_runde_zuletzt').replace(' ', 'T'));
    const ab = Math.max(Date.parse(mel.last_changed) + 300000, isNaN(lr) ? 0 : lr + 600000, isNaN(lx) ? 0 : lx + 1200000);
    return [kopf + ' (Extra-Runde ' + (ab > Date.now() ? 'um ' + this._zeit(ab) + ', wenn es so bleibt' : 'startet gleich') + ')', '#ffd60a'];
  }

  _ausloeser(r) {
    if (!r.xr) return '';
    const d = this._lichtDiff(r);
    return 'Station ausgelöst' + (d === null ? '' : ' · Licht ' + (d > 0 ? '+' : (d < 0 ? '−' : '±')) + Math.abs(d) + '&nbsp;%');
  }

  _kam(r) {
    const k = r.k === 'unklar' ? 'unklar' : r.k.toLowerCase();
    return 'Kamera ' + k + (r.m !== null && r.m !== undefined && r.k !== 'unklar' ? ' · ' + r.m + ' % Wolken' : '') + (r.ez ? ' · ein Bild' : '') + (r.xr ? ' · Extra-Runde (Station)' : '');
  }

  _wirkung(r) {
    if (r.s !== 'widerspruch') return null;
    const gr = r.kx && r.kx.gr !== undefined ? r.kx.gr : 8;
    if (r.el < gr) return { art: 'uebernommen', text: 'Sonne unter der Berggrenze – hier setzt die Kamera die Einstufung direkt.' };
    if (r.ez) return { art: 'notiert', text: 'Nur ein Himmelsbild ausgewertet (für das andere hat die KI nicht geantwortet) – nur notiert, die Kalibrierung lernt daraus nicht.' };
    const t0 = new Date(r.t).getTime();
    const e = (this._lern || []).filter((x) => x.when >= t0 - 60000 && x.when <= t0 + 15 * 60000).sort((a, b) => a.when - b.when)[0];
    if (e) return { art: e.art, text: e.text };
    if (r.el < 20) return { art: 'uebernommen', text: 'Zwischen Berggrenze und 20° korrigiert die Kamera die Einstufung direkt, wenn die Messung zwei Stufen daneben liegt.' };
    return { art: 'uebernommen', text: 'An die Kalibrierung übergeben.' };
  }

  _chip(z) {
    const f = SCC_FARBE[z];
    if (!f) return '<span class="kc" style="background:var(--secondary-background-color);color:var(--secondary-text-color)">' + this._esc(z) + '</span>';
    return '<span class="kc" style="background:' + f + '2e;color:' + f + '">' + this._esc(z) + '</span>';
  }

  /* v1.55 (Variante B): Status eines Niederschlag-Checks - grosser Punkt = was der Check bewirkt, kleines Abzeichen = was die Kamera gesehen hat */
  _nkSchnee(r) { return Math.round(+r.si || 0) >= 60 && (r.art === 'Schneeflocken' || r.mehr === 'ja'); }
  _nkStatus(r) {
    // v1.56: Vergleich mit den Wetterdaten OHNE Kamera (Logbuch wd = sensor.niederschlagsart_wetterdaten) - eine Bestaetigung
    // durch die eigene, schon gesetzte Kamera waere nicht aussagekraeftig (Martin)
    const si = Math.round(+r.si || 0), schnee = this._nkSchnee(r), wd = r.wd;
    // v1.61: 'nicht beurteilbar' (alte Checks) heisst nur: nichts Fallendes sichtbar - nachts normal. Unklar nur noch bei
    // unbrauchbarem Bild oder Sicherheit unter 60 %. Nichts faellt sichtbar, aber Schnee liegt / Boden nass => eigene Zustaende.
    if (r.art === 'Bild unbrauchbar') return ['Bild unbrauchbar', '#8e8e93', 'mdi:image-broken-variant'];
    if (si < 60) return ['unklar', '#8e8e93', 'mdi:close-thick'];
    if (schnee) {
      if (wd === 'Schnee') return ['Schnee bestätigt', '#30d158', 'mdi:check-bold'];
      return [wd ? 'Kamera sieht Schnee statt ' + wd : 'Kamera stellt auf Schnee', '#bf5af2', 'mdi:camera'];
    }
    // v1.63: Kamera-Schnee war an, jetzt keine Flocken/kein Zuwachs - liegt aber Schnee, ist 'sieht keinen Schnee mehr' falsch
    const liegt = r.sd === 'angezuckert' || r.sd === 'geschlossen' || r.bo === 'weiß';
    if (r.kv === true && liegt) return wd === 'Schnee' ? ['Schneedecke liegt · kein Zuwachs', '#bf5af2', 'mdi:layers-outline'] : ['Schneedecke liegt · kein neuer Schnee', '#f56300', 'mdi:camera-off-outline'];
    if (r.kv === true) return ['Kamera sieht keinen Schnee mehr', '#f56300', 'mdi:camera-off-outline'];
    if (this._nkNichts(r)) {
      if (r.sd === 'angezuckert' || r.sd === 'geschlossen' || r.bo === 'weiß') return [wd === 'Schnee' ? 'Schneedecke liegt · passt zu Schnee' : 'Schneedecke liegt', '#bf5af2', 'mdi:layers-outline'];
      if (r.bo === 'nass') return [wd && wd !== 'Schnee' ? 'Boden nass · passt zu ' + wd : 'Boden nass', '#0a84ff', 'mdi:water-outline'];
      return ['nichts zu sehen', '#8e8e93', 'mdi:minus'];
    }
    if (wd && wd !== 'Schnee') return [wd + ' bestätigt', '#30d158', 'mdi:check-bold'];
    if (wd === 'Schnee') return ['Kamera sieht ' + r.art + ' – nur notiert', '#8e8e93', 'mdi:robot'];
    return [r.art + ' gesehen', '#0a84ff', 'mdi:weather-rainy'];
  }
  /* v1.68: Art-Label vor der zweiten Timeline-Zeile, seit v1.73 nur noch fuer Niederschlag */
  _lab() { return '<span class="lb ln"><ha-icon icon="mdi:weather-snowy-rainy"></ha-icon>Niederschlag</span>'; }
  _nkNichts(r) { return r.art === 'nichts zu sehen' || r.art === 'nicht beurteilbar'; }
  _nkBadge(r) {
    if (r.art === 'Schneeflocken' || (r.mehr === 'ja' && r.art !== 'Regen')) return ['#bf5af2', 'mdi:snowflake', '#fff'];
    if (r.art === 'Regen') return ['#0a84ff', 'mdi:water', '#fff'];
    if (r.art === 'Eiskörner') return ['#ff453a', 'mdi:snowflake-alert', '#fff'];
    if (r.art === 'Bild unbrauchbar') return ['#8e8e93', 'mdi:help', '#fff'];
    if (r.sd === 'angezuckert' || r.sd === 'geschlossen' || r.bo === 'weiß') return ['#bf5af2', 'mdi:layers-outline', '#fff'];
    if (r.bo === 'nass') return ['#0a84ff', 'mdi:water-outline', '#fff'];
    return ['#8e8e93', 'mdi:minus', '#fff'];
  }
  _nkKreis(r) {
    const st = this._nkStatus(r);
    return '<span class="wer" title="' + this._esc(st[0]) + '" style="background:' + st[1] + '"><ha-icon icon="' + st[2] + '"></ha-icon></span>';
  }
  /* v1.73: Band und grosses Symbol vor der Zeile (Niederschlag: was die Kamera sah) */
  _nkBand(r) {
    const bd = this._nkBadge(r);
    return this._band(bd[0], bd[1], bd[0]);
  }
  /* v1.77: Wolkenskala im Stil der Wetterstation-Liste: Zonen Sonnig / Teilweise / Bewölkt, Luecken = Umschaltpunkte.
     v1.78: farbig nur der Bereich des festgelegten Wetters - Gelb also nur, wenn es sonnig ist */
  _wolkenSkala(m, wetter) {
    const an = /onnig/.test(wetter) ? 0 : wetter === 'Teilweise' ? 1 : wetter === 'Bewölkt' ? 2 : -1;
    return '<span class="ws">' + [[30.5, '#ffd60a,#ecd66a'], [54, '#e6dca0,#a9a694'], [15.5, '#e5e5ea,#a5a5ab']].map(([w, f], i) =>
      '<i style="flex:0 0 calc(' + w + '% - ' + (i === 2 ? 0 : 3) + 'px)' + (i === an ? ';background:linear-gradient(90deg,' + f + ')' : '') + '"></i>').join('') +
      '<u style="left:' + Math.max(1, Math.min(99, Math.round(m))) + '%"></u></span><span class="wt"><span style="left:30.5%">31</span><span style="left:84.5%">85</span></span>';
  }
  _band(farbe, icon, iconFarbe) {
    return '<span class="vk" style="background:' + farbe + '"></span><span class="wi" style="color:' + (iconFarbe === '#8e8e93' || iconFarbe === '#636366' ? 'var(--primary-text-color)' : iconFarbe) + '"><ha-icon icon="' + icon + '"></ha-icon></span>';
  }
  /* v1.69: Korrekturen anwenden - eigener Check: Art und Schneedecke ersetzt (r.kor); spaetere Checks mit derselben
     KI-Schneedecke uebernehmen die korrigierte Schneedecke (r.korMit), bis die KI etwas anderes sagt oder 12 h vergangen sind */
  _nkKorr(liste, kor) {
    const ART = { Schnee: 'Schneeflocken', Schneeregen: 'Schneeregen', Regen: 'Regen', nichts: 'nichts zu sehen' };
    const asc = liste.slice().sort((a, b) => (a.t < b.t ? -1 : 1));
    let c = null;
    const out = asc.map((r0) => {
      const k = kor[r0.id];
      if (k) {
        c = { sk: r0.sd, sd: k.sd, t: new Date(r0.t).getTime() };
        return Object.assign({}, r0, { ak: r0.art, sk: r0.sd, art: ART[k.art] || k.art, sd: k.sd, mehr: k.sd === 'keine' ? 'nein' : r0.mehr, bo: k.sd === 'keine' && r0.bo === 'weiß' ? 'nass' : r0.bo, kor: true, kv: false });
      }
      if (c && r0.sd === c.sk && c.sd !== c.sk && new Date(r0.t).getTime() - c.t <= 43200000) {
        return Object.assign({}, r0, { sk: r0.sd, sd: c.sd, mehr: c.sd === 'keine' ? 'nein' : r0.mehr, bo: c.sd === 'keine' && r0.bo === 'weiß' ? 'nass' : r0.bo, korMit: true, kv: false });
      }
      if (c && r0.sd !== c.sk) c = null;
      return r0;
    });
    return out.reverse();
  }
  /* v1.70 (Martin: Korrektur soll auch die Grenzwerte anheben wie 'Niederschlagsart melden'): Werte zur Zeit des Checks aus dem
     Verlauf holen (Temperatur, Feuchte, Warmschicht) und dieselben Regeln wie niederschlag-warum-card _melden anwenden -
     je Korrektur hoechstens 0,3 °C; nur, wenn die Grenze nicht zur Korrektur passt. Radar-Band (Open-Meteo) bleibt dem Melde-Knopf. */
  async _nkGrenzen(r, art) {
    if (!['Schnee', 'Schneeregen', 'Regen'].includes(art)) return [];
    if (r.wd === art) return []; // Wetterdaten lagen damals schon richtig - Fehler war nur die Kamera, Grenzen nicht anfassen
    const h = this._hass, E = { T: 'sensor.wohnen_wohnen_wohnen_aussen_temperature', rh: 'sensor.gw1100a_humidity_1', W: 'sensor.hoehe_warmschicht' };
    const GE = { gS: 'input_number.grenze_schnee_feuchttemperatur', gM: 'input_number.grenze_schneeregen_feuchttemperatur', gT: 'input_number.grenze_tauschicht_oben', gE: 'input_number.grenze_eisregen_warmschicht' };
    const GR = { gS: [1.0, -1, 3], gM: [2.0, 0, 4], gT: [0.5, -0.5, 2], gE: [1.0, 0, 3] };
    const t = Date.parse(r.t);
    let hist = {};
    try { hist = await h.callWS({ type: 'history/history_during_period', start_time: new Date(t - 3 * 3600000).toISOString(), end_time: new Date(t + 60000).toISOString(), entity_ids: Object.values(E), minimal_response: true, no_attributes: true }); } catch (e) { return []; }
    const wert = (id) => { let v = null; for (const x of hist[id] || []) { const ts = (x.lu || x.lc || 0) * 1000; const n = parseFloat(x.s); if (ts <= t + 60000 && isFinite(n)) v = n; } return v; };
    const T = wert(E.T), rhRaw = wert(E.rh), W = wert(E.W);
    if (T == null) return [];
    const rh = Math.min(100, Math.max(5, rhRaw == null ? 50 : rhRaw));
    const tw = rhRaw == null ? T - 0.5 : T * Math.atan(0.151977 * Math.sqrt(rh + 8.313659)) + Math.atan(T + rh) - Math.atan(rh - 1.676331) + 0.00391838 * Math.pow(rh, 1.5) * Math.atan(0.023101 * rh) - 4.686035;
    const g = {}; for (const k of Object.keys(GE)) { const v = parseFloat((h.states[GE[k]] || {}).state); g[k] = isFinite(v) ? v : GR[k][0]; }
    const g0 = Object.assign({}, g);
    const rauf = (k, z) => { g[k] = Math.min(g[k] + 0.3, Math.max(g[k], z)); }, runter = (k, z) => { g[k] = Math.max(g[k] - 0.3, Math.min(g[k], z)); };
    const eis = T <= 0.5 && W != null && W >= g.gE;
    if (art === 'Schnee') { if (tw > g.gS) rauf('gS', tw + 0.1); if (W != null && W >= g.gT) rauf('gT', W + 0.1); if (eis) rauf('gE', W + 0.1); }
    if (art === 'Schneeregen') { if (tw <= g.gS && (W == null || W < g.gT)) { if (W != null && W > 0) runter('gT', W - 0.1); else runter('gS', tw - 0.1); } if (tw > g.gM) rauf('gM', tw + 0.1); if (eis) rauf('gE', W + 0.1); }
    if (art === 'Regen') { if (tw <= g.gM) runter('gM', tw - 0.1); if (eis) rauf('gE', W + 0.1); }
    g.gS = Math.min(g.gS, g.gM - 0.3);
    const neu = [];
    for (const k of Object.keys(GE)) { g[k] = Math.round(Math.max(GR[k][1], Math.min(GR[k][2], g[k])) * 10) / 10; if (Math.abs(g[k] - g0[k]) > 0.05) neu.push([k, g0[k], g[k]]); }
    for (const [k, , v] of neu) { try { await h.callService('input_number', 'set_value', { entity_id: GE[k], value: v }); } catch (e) { /* weiter */ } }
    return neu;
  }
  _nkKorUI(r) {
    if (!this._hass || !this._hass.user || !this._hass.user.is_admin) return '';
    const SDN = { keine: 'kein Schnee', angezuckert: 'angezuckert', geschlossen: 'geschlossen' };
    const GN = { gS: 'Schnee-Grenze', gM: 'Schneeregen-Grenze', gT: 'Tauschicht oben', gE: 'Eisregen-Warmschicht' };
    const gz = this._nkGz && this._nkGz[r.id];
    const gzTxt = !gz ? '' : (gz.length ? '<div class="hinweis">Grenzwerte nachgestellt: ' + gz.map((x) => GN[x[0]] + ' ' + String(x[1].toFixed(1)).replace('.', ',') + ' → ' + String(x[2].toFixed(1)).replace('.', ',') + ' °C').join(' · ') + '</div>' : '<div class="hinweis">Grenzwerte passten schon (Wetterdaten lagen richtig) – nichts nachgestellt.</div>');
    if (r.kor) return '<div class="hinweis">Von dir korrigiert · KI sagte: ' + this._esc((r.ak || '–') + ' · ' + (SDN[r.sk] || r.sk || '–')) + '</div>' + gzTxt;
    const e = this._nkEdit && this._nkEdit.id === r.id ? this._nkEdit : null;
    const mit = r.korMit ? '<div class="hinweis">Schneedecke mit korrigiert (KI sagte: ' + this._esc(SDN[r.sk] || r.sk) + ')</div>' : '';
    if (!e) return mit + '<div class="btns"><button class="nkkb" data-act="nkk" data-id="' + r.id + '">Korrigieren (optional)</button></div>';
    const sg = (act, wert, txt, an) => '<button class="sg' + (an ? ' an' : '') + '" data-act="' + act + '" data-id="' + r.id + '" data-w="' + wert + '"><b>' + txt + '</b></button>';
    return '<div class="hinweis">Was fiel wirklich?</div><div class="seg">' + ['Schnee', 'Schneeregen', 'Regen', 'nichts'].map((a) => sg('nka', a, a, e.art === a)).join('') + '</div>' +
      '<div class="hinweis">Und lag Schnee?</div><div class="seg">' + [['keine', 'keiner'], ['angezuckert', 'angezuckert'], ['geschlossen', 'geschlossen']].map((x) => sg('nks', x[0], x[1], e.sd === x[0])).join('') + '</div>' +
      '<div class="btns"><button class="nkok" data-act="nkok" data-id="' + r.id + '">Speichern</button><button class="nkab" data-act="nkab" data-id="' + r.id + '">Abbrechen</button></div>';
  }
  _nkDetail(r) {
    let th = '';
    for (const [v, name] of (r.g === false ? [['hof', 'Hof']] : [['hof', 'Hof'], ['gar', 'Garten']])) {
      const url = this._urls[r.id + '_' + v];
      const bild = url && url !== 'x' ? '<img src="' + url + '" alt="' + name + '">' : '<div class="leer">' + (url === 'x' ? 'kein Bild' : '…') + '</div>';
      th += '<div class="th">' + bild + '<span class="lab">' + name + '</span></div>';
      if (!url) this._url(r.id, v).then(() => this._render());
    }
    const SD = { keine: 'kein Schnee', angezuckert: 'angezuckert', geschlossen: 'Schnee geschlossen' };
    const info = ['fällt: ' + (this._nkNichts(r) ? 'nichts sichtbar' : (r.art || '–')), r.bo ? 'Boden ' + r.bo : '', r.sd ? (SD[r.sd] || r.sd) : '', r.mehr === 'ja' ? 'mehr Schnee als zuvor' : (r.mehr === 'nein' ? 'nicht mehr als zuvor' : ''), r.wd ? 'Wetterdaten: ' + r.wd : '', r.g === false ? 'nur Hof (Nacht)' : ''].filter((x) => x).join(' · ');
    return '<div class="inl"><div class="txt">' + this._esc(info) + '</div><div class="txt">' + this._esc(r.b || '') + (r.vg ? ' · verglichen mit ' + this._esc(String(r.vg).slice(-4, -2) + ':' + String(r.vg).slice(-2)) : '') + '</div><div class="nkb">' + th + '</div>' + this._nkKorUI(r) + '</div>';
  }
  /* v1.80: Nacht-Checks - Niesel/Nebel, die Nowcast und Regenmesser nicht zeigen */
  _nwArt(r) { const u = r.art === 'unklar' || Math.round(+r.si || 0) < 60; return u ? ['unklar', '#8e8e93', 'mdi:help-circle-outline'] : ({ Niesel: ['Niesel', '#0a84ff', 'mdi:weather-rainy'], Nebel: ['Nebel', '#a08cc8', 'mdi:weather-fog'], nichts: ['weder Niesel noch Nebel', '#8e8e93', 'mdi:weather-night'] }[r.art] || ['unklar', '#8e8e93', 'mdi:help-circle-outline']); }
  _nwHimmel(r) { return this._nwArt(r)[0] === 'Nebel'; }
  _nwKreis(r) {
    const u = this._nwArt(r)[0] === 'unklar';
    const st = r.ok ? ['von dir bestätigt', '#30d158', 'mdi:account'] : r.kor ? ['von dir korrigiert', '#ff453a', 'mdi:account'] : u ? ['zählt nicht', '#8e8e93', 'mdi:close-thick'] : ['Kamera entscheidet', '#bf5af2', 'mdi:camera'];
    return '<span class="wer" title="' + st[0] + '" style="background:' + st[1] + '"><ha-icon icon="' + st[2] + '"></ha-icon></span>';
  }
  _nwDetail(r) {
    let th = '';
    for (const [v, name] of [['hof', 'Hof'], ['gar', 'Garten']]) {
      if ((v === 'hof' && !(r.h >= 1)) || (v === 'gar' && !r.g)) continue;
      const url = this._urls[r.id + '_' + v];
      th += '<div class="th">' + (url && url !== 'x' ? '<img src="' + url + '" alt="' + name + '" onerror="this.outerHTML=\'<div class=&quot;leer&quot;>kein Bild</div>\'">' : '<div class="leer">' + (url === 'x' ? 'kein Bild' : '…') + '</div>') + '<span class="lab">' + name + '</span></div>';
      if (!url) this._url(r.id, v).then(() => this._render());
    }
    const zahl = (x) => String(x).replace('.', ',');
    const info = [r.rf != null ? 'Feuchte ' + zahl(r.rf) + ' %' : '', r.sp != null ? 'Taupunkt-Abstand ' + zahl(r.sp) + ' °C' : '', r.rr != null ? 'Regenmesser ' + (r.rr > 0 ? zahl(r.rr) + ' mm/h' : 'nichts') : '', r.src ? r.src : ''].filter((x) => x).join(' · ');
    let kor = '';
    if (this._hass && this._hass.user && this._hass.user.is_admin) {
      if (r.kor) kor = '<div class="hinweis">' + (r.ok ? 'Von dir bestätigt' : 'Von dir korrigiert · KI sagte: ' + this._esc(r.ak)) + ' · dient der KI als Vergleichsbild</div>';
      else if (this._nwEdit === r.id + '|' + r.t) kor = '<div class="hinweis">Was war wirklich?</div><div class="btns">' + ['Niesel', 'Nebel', 'nichts'].map((a) => '<button data-act="nwok" data-id="' + r.id + '" data-t="' + this._esc(r.t) + '" data-w="' + a + '">' + (a === 'nichts' ? 'keins von beidem' : a) + '</button>').join('') + '<button class="nkab" data-act="nwab" data-id="' + r.id + '">Abbrechen</button></div>';
      else kor = '<div class="btns">' + (this._nwArt(r)[0] === 'unklar' ? '' : '<button class="nkst" data-act="nwok" data-id="' + r.id + '" data-t="' + this._esc(r.t) + '" data-w="' + this._esc(r.art) + '"><ha-icon icon="mdi:check"></ha-icon>Stimmt</button>') + '<button class="nkkb" data-act="nwk" data-id="' + r.id + '" data-t="' + this._esc(r.t) + '">Korrigieren</button></div>';
    }
    return '<div class="inl"><div class="txt">' + this._esc(r.b || '') + '</div><div class="txt">' + this._esc(info) + '</div><div class="nkb">' + th + '</div>' + kor + '</div>';
  }
  _nwGruppe(g) {
    const n = g.r.length, r0 = g.r[0], rN = g.r[n - 1], key = (r) => 'nw|' + r.id + '|' + r.t, a = this._nwArt(rN);
    const offen = n > 1 && this._gx.has(key(r0)), sel = (r) => this._nwSel === key(r), einzelAuf = n === 1 && sel(rN);
    const sq = Math.round(g.r.reduce((x, r) => x + Math.round(+r.si || 0), 0) / n);
    const lab = '<span class="lb" style="background:#5e5ce62e;color:#8e8cff"><ha-icon icon="mdi:weather-night"></ha-icon>Nacht</span>';
    const kt = g.r.some((r) => r.kor) ? (g.r.every((r) => !r.kor || r.ok) ? 'von dir bestätigt' : 'von dir korrigiert') : this._siSpan(sq, n > 1 ? 'Ø ' : '');
    let h = '<div class="vr' + (einzelAuf ? ' an' : '') + '" data-act="' + (n > 1 ? 'grp' : 'nw') + '" data-id="' + this._esc(key(r0)) + '"><span class="vz">' + this._zeit(rN.t) + (n > 1 ? '<small>ab ' + this._zeit(r0.t) + '</small>' : '') + '</span>' + this._band(a[1], a[2], a[1]) + '<span class="vt"><span class="vt1 vw">' + a[0] + '</span><span class="vt2">' + lab + (n > 1 ? '×' + n + ' · ' : '') + kt + '</span></span>' + this._nwKreis(rN) + '<ha-icon class="vch" icon="mdi:chevron-' + (offen || einzelAuf ? 'up' : 'down') + '"></ha-icon></div>';
    if (offen) for (const r of g.r.slice().reverse()) {
      h += '<div class="vr sub' + (sel(r) ? ' an' : '') + '" data-act="nw" data-id="' + this._esc(key(r)) + '"><span class="vz">' + this._zeit(r.t) + '</span>' + this._band(this._nwArt(r)[1], this._nwArt(r)[2], this._nwArt(r)[1]) + '<span class="vt"><span class="vt2">' + this._nwArt(r)[0] + ' · ' + (r.kor ? (r.ok ? 'von dir bestätigt' : 'von dir korrigiert') : this._siSpan(Math.round(+r.si || 0))) + '</span></span>' + this._nwKreis(r) + '</div>';
      if (sel(r)) h += this._nwDetail(r);
    } else if (einzelAuf) h += this._nwDetail(rN);
    return h;
  }
  /* Laeuft der Nacht-Check? Bedingungen wie automation.nachtwetter_check: Kameras im Infrarot, Feuchte ab 97 %, Taupunkt-Abstand
     hoechstens 0,5 °C, Nowcast in den naechsten 5 Min trocken; Takt :05/:35 */
  _nwLage() {
    const rf = parseFloat(this._st('sensor.gw1100a_v2_2_5_humidity')), sp = parseFloat(this._st('sensor.gw1100a_v2_2_5_outdoor_temperature')) - parseFloat(this._st('sensor.gw1100a_v2_2_5_dewpoint'));
    const au = this._st('automation.nachtwetter_check');
    if (!au || au === 'unavailable' || this._st('binary_sensor.kamera_nacht') !== 'on') return null;
    const fc = ((this._hass.states['sensor.dwd_nowcast_minuten_forecast'] || {}).attributes || {}).forecast || [];
    if (this._st('script.nachtwetter_check') === 'on') return { an: true, laeuft: true, txt: 'schaut gerade' };
    if (au !== 'on') return { an: false, txt: 'Automatik ist aus' };
    if (!(rf >= 97 && sp <= 0.5)) return { an: false, txt: 'Luft nicht gesättigt' + (isNaN(rf) ? '' : ' (' + Math.round(rf) + ' %, nötig ab 97 %)') };
    if (fc.slice(0, 6).some((x) => parseFloat(x.precipitation || 0) >= 0.1)) return { an: false, txt: 'Nowcast meldet schon Regen' };
    const n = new Date(); n.setSeconds(0, 0); do { n.setMinutes(n.getMinutes() + 1); } while (n.getMinutes() % 30 !== 5);
    return { an: true, txt: 'nächster Check in ' + Math.max(1, Math.ceil((n - Date.now()) / 60000)) + ' Min (' + this._zeit(n) + ' · Takt :05/:35)' };
  }
  /* Gruppe gleicher Checks (r = neueste zuerst im Array g.r: aelteste zuerst) wie die Runden-Gruppen */
  _nkGruppe(g) {
    const n = g.r.length, r0 = g.r[0], rN = g.r[n - 1];
    const st = this._nkStatus(rN);
    const offen = n > 1 && this._gx.has(r0.id);
    const istSel = g.r.some((r) => r.id === this._nkSel);
    const sis = g.r.map((r) => Math.round(+r.si || 0));
    const sq = Math.round(sis.reduce((x, y) => x + y, 0) / n);
    const SD = { keine: 'kein Schnee', angezuckert: 'angezuckert', geschlossen: 'Schnee geschlossen' };
    const mehr = g.r.some((r) => r.mehr === 'ja');
    const zusatz = (this._lbl === false ? '' : this._lab()) + [n > 1 ? '×' + n + ' seit ' + this._zeit(r0.t) : '', rN.sd ? (SD[rN.sd] || rN.sd) : '', rN.g === false ? 'nur Hof' : '', '%SI%'].filter((x) => x).map((x) => x === '%SI%' ? this._siSpan(sq, n > 1 ? 'Ø ' : '') : this._esc(x)).join(' · ');
    const tag = (mehr ? ' <span class="kc" style="background:#bf5af22e;color:#bf5af2"><ha-icon icon="mdi:arrow-up-bold"></ha-icon>mehr Schnee</span>' : '') + (g.r.some((r) => r.kor) ? ' <span class="kc" style="background:#0a84ff2e;color:#0a84ff"><ha-icon icon="mdi:pencil"></ha-icon>von dir korrigiert</span>' : (g.r.some((r) => r.korMit) ? ' <span class="kc" style="background:#8e8e932e;color:#aeaeb2"><ha-icon icon="mdi:pencil-outline"></ha-icon>mit korrigiert</span>' : '')); // v1.69
    const einzelAuf = n === 1 && istSel;
    let h = '<div class="vr' + (istSel && !offen ? ' an' : '') + '" data-act="' + (n > 1 ? 'grp' : 'nk') + '" data-id="' + (n > 1 ? r0.id : rN.id) + '"><span class="vz">' + this._zeit(rN.t) + '</span>' + this._nkBand(rN) + '<span class="vt"><span class="vt1 vw nkt">' + this._esc(st[0]) + tag + '</span><span class="vt2">' + zusatz + '</span></span>' + this._nkKreis(rN) + '<ha-icon class="vch" icon="mdi:chevron-' + ((offen || einzelAuf) ? 'up' : 'down') + '"></ha-icon></div>';
    if (offen) {
      for (const r of g.r.slice().reverse()) {
        h += '<div class="vr sub' + (r.id === this._nkSel ? ' an' : '') + '" data-act="nk" data-id="' + r.id + '"><span class="vz">' + this._zeit(r.t) + '</span>' + this._nkBand(r) + '<span class="vt"><span class="vt2">' + this._esc(this._nkStatus(r)[0]) + (r.mehr === 'ja' ? ' · mehr Schnee' : '') + (r.kor ? ' · von dir korrigiert' : (r.korMit ? ' · mit korrigiert' : '')) + ' · ' + this._siSpan(Math.round(+r.si || 0)) + '</span></span>' + this._nkKreis(r) + '</div>';
        if (r.id === this._nkSel) h += this._nkDetail(r);
      }
    } else if (einzelAuf) h += this._nkDetail(rN);
    return h;
  }

  _esc(s) {
    return String(s === null || s === undefined ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  }

  // Farbpunkt-Chip (v1.31) fuer Wolkenton und Glutfarbe
  _farbChip(farbe, text) {
    return '<span class="kc fc"><span class="sw" style="background:' + farbe + '"></span>' + this._esc(text) + '</span>';
  }

  _wetter(r, ur) {
    if (!ur && (r.s === 'unklar' || r.s === 'ausfall')) return null;
    let e = ur ? (ur.kor || (ur.u === 'kamera' ? r.k : r.e)) : (r.s === 'widerspruch' ? r.k : r.e);
    if (!e || e === 'unklar') return null;
    if (e.startsWith('Teilweise')) e = 'Teilweise';
    const m = {
      'Bewölkt': ['#8e8e93', 'mdi:weather-cloudy', '#fff'],
      'Teilweise': ['#d1cba0', 'mdi:weather-partly-cloudy', '#1c1c1e'],
      'Sonnig': ['#ffd60a', 'mdi:weather-sunny', '#1c1c1e'],
      'Sehr sonnig': ['#ffab00', 'mdi:weather-sunny', '#1c1c1e'],
      'Außergewöhnlich sonnig': ['#ff6f00', 'mdi:weather-sunny', '#1c1c1e'],
      'Nebel': ['#a08cc8', 'mdi:weather-fog', '#fff'],
      'Nacht': ['#636366', 'mdi:weather-night', '#fff'],
    };
    return m[e] || null;
  }

  _wetterName(r, ur) {
    if (!ur && (r.s === 'unklar' || r.s === 'ausfall')) return '';
    let e = ur ? (ur.kor || (ur.u === 'kamera' ? r.k : r.e)) : (r.s === 'widerspruch' ? r.k : r.e);
    if (!e || e === 'unklar' || r.s === 'farbe') return '';
    if (e.startsWith('Teilweise')) return 'Teilweise';
    return e;
  }

  _kamEnt(r) {
    const gr = r.kx && r.kx.gr !== undefined ? r.kx.gr : 8;
    return r.s === 'treffer' && r.el > 1 && r.el < gr;
  }

  // v1.42: unter der Schattengrenze entscheidet die Kamera selbst - Treffer UND Widerspruch zaehlen dort nicht fuer die Treffsicherheit
  _unterGr(r) {
    const gr = r.kx && r.kx.gr !== undefined ? r.kx.gr : 8;
    return r.el > 1 && r.el < gr;
  }

  _ausfall(r) {
    return r.s === 'ausfall' || (r.s === 'unklar' && r.v && !r.v.std && !r.v.him && !r.v.gar && !r.v.gie);
  }

  _render() {
    if (!this.shadowRoot) return;
    const rs = this._rounds;
    const u = this._urteile;
    const eindeutig = rs.filter((r) => (r.s === 'treffer' || r.s === 'widerspruch') && !this._unterGr(r));
    const treffer = rs.filter((r) => r.s === 'treffer' && !this._unterGr(r)).length;
    const eingriffe = rs.filter((r) => r.s === 'widerspruch' && !u[r.id]).length;
    const vonDir = rs.filter((r) => (r.s === 'widerspruch' || r.s === 'unklar') && u[r.id]).length;
    const heuteS = new Date().toDateString();
    const quoteVon = (liste) => { const e = liste.filter((r) => (r.s === 'treffer' || r.s === 'widerspruch') && !this._unterGr(r)); return e.length ? e.filter((r) => r.s === 'treffer').length / e.length : null; };
    const qGes = eindeutig.length ? treffer / eindeutig.length : null;
    const qHeute = quoteVon(rs.filter((r) => new Date(r.t).toDateString() === heuteS));
    const qGestern = quoteVon(rs.filter((r) => new Date(r.t).toDateString() !== heuteS));
    let trend = '';
    if (qHeute !== null && qGestern !== null) {
      const dq = qHeute - qGestern;
      trend = dq >= 0.05 ? '<ha-icon class="tr" style="color:#30d158" icon="mdi:trending-up" title="heute besser als gestern"></ha-icon>' : (dq <= -0.05 ? '<ha-icon class="tr" style="color:#ff9f0a" icon="mdi:trending-down" title="heute schlechter als gestern"></ha-icon>' : '<ha-icon class="tr" style="color:var(--secondary-text-color)" icon="mdi:trending-neutral" title="gleich wie gestern"></ha-icon>');
    }
    const balken = qGes === null ? '' : '<div class="ts"><span class="tsl">Himmel-Treffsicherheit</span><div class="tsb"><div class="tsf" style="width:' + Math.max(1, Math.round(qGes * 100)) + '%;--w:' + Math.max(1, Math.round(qGes * 100)) + '"></div></div><span class="tsw">' + Math.round(qGes * 100) + ' %</span>' + trend + '</div>';
    const bl = this._hass.states[SCC_BILANZ];
    const marken = (bl ? bl.state : '').split(',').filter((x) => /^([A-Za-z]{3}|[0-9]{4})_[0-9]{4}:(k|ks|e|b)$/.test(x)).map((x) => x.split(':')[1]);
    const nb = marken.length;
    const nk = marken.filter((m) => m === 'k' || m === 'ks').length;
    const quote = nb ? Math.round(nk / nb * 100) : 0;
    const sonnenfall = this._hass.states[SCC_SONNE] && this._hass.states[SCC_SONNE].state === 'on';
    const frei = this._hass.states[SCC_FREI] && this._hass.states[SCC_FREI].state === 'on';
    if (!this._manuell || !rs.find((r) => r.id === this._sel)) { this._sel = rs.length ? rs[0].id : null; this._manuell = false; }
    if (this._auf === undefined) this._auf = true;
    const zeigen = rs.filter((r) => r.id === this._sel);
    const glutFarbe = { 'keine': '#8e8e93', 'golden': '#f0a500', 'leicht': '#ff7a90', 'kräftig': '#ff3b30' };
    const punkt = (r) => {
      if (r.s === 'farbe') return [glutFarbe[r.gl] || '#8e8e93', 'mdi:weather-sunset'];
      if (u[r.id]) return ['#ff453a', 'mdi:account'];
      if (this._ausfall(r)) return ['#8e8e93', 'mdi:cloud-alert'];
      if (this._kamEnt(r)) return ['#bf5af2', 'mdi:camera'];
      return { treffer: ['#30d158', 'mdi:check-bold'], widerspruch: ['#32ade6', 'mdi:robot'], unklar: ['#8e8e93', 'mdi:close-thick'] }[r.s] || ['#8e8e93', 'mdi:close-thick'];
    };
    const heute = new Date().toDateString();
    const tage = [['Heute', rs.filter((r) => new Date(r.t).toDateString() === heute).reverse()], ['Gestern', rs.filter((r) => new Date(r.t).toDateString() !== heute).reverse()]];
    const nkTag = (t) => (this._nk || []).filter((r) => (new Date(r.t).toDateString() === heute) === (t === 'Heute')); // v1.53
    const nwTag = (t) => (this._nw || []).filter((r) => (new Date(r.t).toDateString() === heute) === (t === 'Heute')); // v1.80
    let leiste = '';
    const anzahl = { Heute: tage[0][1].length + nkTag('Heute').length + nwTag('Heute').length, Gestern: tage[1][1].length + nkTag('Gestern').length + nwTag('Gestern').length };
    if (!this._tag || !anzahl[this._tag]) this._tag = anzahl.Heute ? 'Heute' : 'Gestern';
    if (anzahl.Heute || anzahl.Gestern) {
      leiste += '<div class="seg">' + ['Heute', 'Gestern'].map((t) => {
        const l = tage[t === 'Heute' ? 0 : 1][1], nl = nkTag(t).concat(nwTag(t));
        const dd = l.length ? new Date(l[0].t) : (nl.length ? new Date(nl[0].t) : null);
        const sub = dd ? ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'][dd.getDay()] + ', ' + dd.getDate() + '.' + (dd.getMonth() + 1) + '. · ' + l.length + (l.length === 1 ? ' Runde' : ' Runden') + (nl.length ? ' · ' + nl.length + ' Check' + (nl.length === 1 ? '' : 's') : '') : 'keine Runden';
        return '<button class="sg' + (this._tag === t ? ' an' : '') + '"' + (l.length || nl.length ? ' data-act="tag" data-t="' + t + '"' : ' disabled') + '><b>' + t + '</b><span>' + sub + '</span></button>';
      }).join('') + '</div>';
      // v1.68: Filter Alle | Himmel | Niederschlag fuer den gewaehlten Tag (Mockup C)
      const wH = nwTag(this._tag).filter((r) => this._nwHimmel(r)).length; // v1.84: Nebel zaehlt zu Himmel, der Rest zu Niederschlag
      const tl = tage[this._tag === 'Heute' ? 0 : 1][1].length + wH, tn = nkTag(this._tag).length + nwTag(this._tag).length - wH;
      if (!(this._filt === 'him' && tl) && !(this._filt === 'nk' && tn)) this._filt = 'alle';
      if (tl && tn) leiste += '<div class="seg fl">' + [['alle', 'Alle', tl + tn], ['him', 'Himmel', tl], ['nk', 'Niederschlag', tn]].map((f) => '<button class="sg' + (this._filt === f[0] ? ' an' : '') + '" data-act="filt" data-f="' + f[0] + '"><b>' + f[1] + ' · ' + f[2] + '</b></button>').join('') + '</div>';
      else this._filt = 'alle';
    }
    this._lbl = this._filt === 'alle';
    const sunSt = this._hass.states['sun.sun'];
    const sunTag = (attr, tagStr) => {
      if (!sunSt || !sunSt.attributes[attr]) return null;
      let t = new Date(sunSt.attributes[attr]).getTime();
      for (let i = 0; i < 3 && new Date(t).toDateString() !== tagStr; i++) t -= 24 * 3600 * 1000;
      return new Date(t).toDateString() === tagStr ? t : null;
    };
    const glutName = { 'keine': 'grau', 'golden': 'golden', 'leicht': 'rosa', 'kräftig': 'rot' };
    const label0 = (r) => {
      if (r.s === 'farbe') return 'Himmel ' + (glutName[r.gl] || 'grau');
      if (u[r.id]) return 'von dir ' + (u[r.id].u === 'kamera' ? 'bestätigt' : 'korrigiert');
      if (this._ausfall(r)) return 'KI nicht erreichbar';
      if (this._kamEnt(r)) return 'Kamera entscheidet';
      if (r.s === 'treffer') return 'Übereinstimmung';
      if (r.s === 'unklar') return 'unklar';
      const wk = this._wirkung(r);
      return { gelernt: 'KI hat gelernt', uebernommen: 'Kamera übernimmt', notiert: 'KI hat notiert', pause: 'KI: Pause', passt: 'KI-Eingriff', info: 'KI-Eingriff' }[wk ? wk.art : 'info'];
    };
    const art = (r) => (r.s === 'farbe' ? 'f:' + r.gl : (u[r.id] || this._ausfall(r) || r.s === 'widerspruch' || r.s === 'unklar') ? 'e:' + r.id : (this._kamEnt(r) ? 'k' : 't'));
    // v1.73 (Mockup B): Wetter vorn (Band + Symbol + Titel), Entscheidung als kleiner Kreis rechts
    const band = (r) => {
      if (r.s === 'farbe') { const pf = punkt(r); return this._band(r.gl && r.gl !== 'keine' ? pf[0] : '#636366', pf[1], pf[0]); }
      const wz = this._wetter(r, u[r.id]);
      return wz ? this._band(wz[0], wz[1], wz[0]) : this._band('rgba(127,127,127,.3)', this._ausfall(r) ? 'mdi:cloud-alert' : 'mdi:cloud-question', '#8e8e93');
    };
    const legende = new Map();
    const wer = (r) => {
      if (r.s === 'farbe') return '';
      const pp = punkt(r);
      legende.set(pp[1], [pp[0], { 'mdi:camera': 'Kamera entscheidet', 'mdi:check-bold': 'Übereinstimmung', 'mdi:robot': 'KI greift ein', 'mdi:account': 'von dir', 'mdi:cloud-alert': 'KI nicht erreichbar' }[pp[1]] || 'unklar']);
      return '<span class="wer" title="' + this._esc(label0(r)) + '" style="background:' + pp[0] + '"><ha-icon icon="' + pp[1] + '"></ha-icon></span>';
    };
    const titel = (r) => r.s === 'farbe' ? 'Dämmerung' : this._wetterName(r, u[r.id]) || label0(r);
    const abends = (r) => (r.kx && typeof r.kx.auf === 'boolean' ? !r.kx.auf : new Date(r.t).getHours() >= 12);
    const unter = (r, si, n, grp) => [
      r.s === 'farbe' ? (r.gl && r.gl !== 'keine' ? label0(r) : (abends(r) ? 'kein Abendrot' : 'kein Morgenrot')) : '',
      r.m != null && r.s !== 'farbe' && !this._ausfall(r) ? Math.round(r.m) + '&nbsp;% Wolken' : '',
      si !== null ? this._siSpan(si, '') : '',
      n > 1 ? '×' + n : '',
      grp && grp.length > 1 ? (grp.some((x) => x.xr) ? grp.filter((x) => x.xr).length + '-mal Station ausgelöst' : '') : this._ausloeser(r), // v1.86
      !u[r.id] && r.m >= 85 && String(r.k || '').startsWith('Teilweise') ? 'Station meldet Sonne' : '',
      // Eingriffe unterscheiden sich im Wortlaut (gelernt, uebernommen, notiert ...) - der steht deshalb dabei
      this._wetterName(r, u[r.id]) && (u[r.id] || r.s === 'widerspruch') ? label0(r) : '',
    ].filter((x) => x).join(' · ');
    this._gx = this._gx || new Set();
    this._platz = false;
    for (const [name, liste] of tage) {
      const nl = nkTag(name), wl = nwTag(name);
      if ((!liste.length && !nl.length && !wl.length) || name !== this._tag) continue;
      const gruppen = [];
      for (const r of liste) {
        const g = gruppen[gruppen.length - 1];
        const a = art(r);
        const wn = this._wetterName(r, u[r.id]);
        if (g && g.a === a && !a.startsWith('e:') && g.w === wn) g.r.push(r);
        else gruppen.push({ a: a, w: wn, r: [r] });
      }
      const tagStr = new Date((liste[0] || nl[0] || wl[0]).t).toDateString();
      const ev = gruppen.map((g) => ({ t: new Date(g.r[0].t).getTime(), g: g }));
      { // v1.55: Checks zeitlich eingereiht, gleiche hintereinander gebuendelt (wie die Runden)
        const ng = [];
        for (const r of nl.slice().reverse()) {
          const k = this._nkStatus(r)[0] + '|' + this._nkBadge(r)[1] + '|' + (r.g === false) + '|' + (r.kor ? 'k' : (r.korMit ? 'm' : ''));
          const g = ng[ng.length - 1];
          if (g && g.k === k) g.r.push(r); else ng.push({ k: k, r: [r] });
        }
        for (const g of ng) ev.push({ t: new Date(g.r[g.r.length - 1].t).getTime(), nkg: g });
      }
      { // v1.80: Nacht-Checks, gleiche hintereinander gebuendelt (Luecke hoechstens 65 Min)
        const wg = [];
        for (const r of wl.slice().reverse()) {
          const k = this._nwArt(r)[0] + (r.kor && !r.ok ? '|k' : ''), g = wg[wg.length - 1];
          if (g && g.k === k && new Date(r.t) - new Date(g.r[g.r.length - 1].t) <= 65 * 60000) g.r.push(r); else wg.push({ k: k, r: [r] });
        }
        for (const g of wg) ev.push({ t: new Date(g.r[g.r.length - 1].t).getTime(), nwg: g });
      }
      const auf = sunTag('next_rising', tagStr);
      const sunUnter = sunTag('next_setting', tagStr);
      if (auf) ev.push({ t: auf, m: 'auf' });
      if (sunUnter) ev.push({ t: sunUnter, m: 'unter' });
      for (const t of this._ruhe || []) if (new Date(t).toDateString() === tagStr) ev.push({ t: t, ruhe: true });
      ev.forEach((e) => { if (e.g) e.t = new Date(e.g.r[e.g.r.length - 1].t).getTime(); });
      ev.sort((x, y) => y.t - x.t);
      let html = '';
      for (const e of ev) {
        if (e.nkg) { if (this._filt === 'alle' || this._filt === 'nk') html += this._nkGruppe(e.nkg); continue; }
        if (e.nwg) { if (this._filt === 'alle' || this._filt === (this._nwHimmel(e.nwg.r[0]) ? 'him' : 'nk')) html += this._nwGruppe(e.nwg); continue; }
        if (e.g && this._filt === 'nk') continue;
        if (e.ruhe) {
          html += '<div class="vr rm"><span class="vz">' + this._zeit(e.t) + '</span>' + this._band('rgba(127,127,127,.3)', 'mdi:sleep', 'var(--secondary-text-color)') + '<span class="vt"><span class="vt1 vw">Kameras im Ruhemodus</span><span class="vt2">nur noch Infrarot · Himmel ab Tageslicht weiter</span></span></div>';
          continue;
        }
        if (e.m) {
          const kommt = e.t > Date.now();
          html += '<div class="vr sm' + (kommt ? ' kommt' : '') + '"><span class="vz"><ha-icon icon="' + (e.m === 'auf' ? 'mdi:weather-sunset-up' : 'mdi:weather-sunset-down') + '"></ha-icon>' + this._zeit(e.t) + '</span><span class="vk"></span><span class="vt">' + (e.m === 'auf' ? 'Sonnenaufgang' : 'Sonnenuntergang') + (kommt ? ' · kommt noch' : '') + '</span></div>';
          continue;
        }
        const g = e.g;
        const n = g.r.length;
        const r0 = g.r[0];
        const rN = g.r[n - 1];
        const offen = n > 1 && this._gx.has(r0.id);
        const istSel = g.r.some((r) => r.id === this._sel);
        const sq = r0.s === 'farbe' ? null : this._sicherGrp(g.r);
        const zusatz = unter(rN, sq, n, g.r);
        const einzelAuf = n === 1 && istSel && this._auf;
        html += '<div class="vr' + (istSel && !offen ? ' an' : '') + '" data-act="' + (n > 1 ? 'grp' : 'pt') + '" data-id="' + (n > 1 ? r0.id : rN.id) + '"><span class="vz">' + this._zeit(rN.t) + (n > 1 ? '<small>ab ' + this._zeit(r0.t) + '</small>' : '') + '</span>' + band(rN) + '<span class="vt"><span class="vt1 vw">' + titel(rN) + '</span>' + (zusatz ? '<span class="vt2">' + zusatz + '</span>' : '') + (rN.m != null && rN.s !== 'farbe' && !this._ausfall(rN) ? this._wolkenSkala(rN.m, this._wetterName(rN, u[rN.id])) : '') + '</span>' + wer(rN) + '<ha-icon class="vch" icon="mdi:chevron-' + ((offen || einzelAuf) ? 'up' : 'down') + '"></ha-icon></div>';
        if (offen) {
          for (const r of g.r.slice().reverse()) {
            html += '<div class="vr sub' + (r.id === this._sel ? ' an' : '') + '" data-act="pt" data-id="' + r.id + '"><span class="vz">' + this._zeit(r.t) + '</span>' + band(r) + '<span class="vt"><span class="vt2"><b>' + titel(r) + '</b>' + (unter(r, r.s === 'farbe' ? null : this._sicher(r), 1) ? ' · ' + unter(r, r.s === 'farbe' ? null : this._sicher(r), 1) : '') + '</span></span>' + wer(r) + '</div>';
            if (r.id === this._sel && !this._platz) { html += '%%DETAIL%%'; this._platz = true; }
          }
        } else if (istSel && !this._platz) { html += '%%DETAIL%%'; this._platz = true; }
      }
      html = html.replace(/<div class="vr([^"]*)"(?![\s\S]*<div class="vr)/, '<div class="vr$1 letzte"');
      leiste += '<div class="vl">' + html + '</div>';
      // v1.73: Legende der Entscheidungs-Symbole
      if (this._filt !== 'nk' && liste.length) {
        leiste += (legende.size ? '<div class="lg"><b>Entschieden:</b>' + [...legende].map(([ic, v]) => '<span><ha-icon icon="' + ic + '" style="color:' + v[0] + '"></ha-icon>' + v[1] + '</span>').join('') + '</div>' : '');
      }
    }

    let rows = '';
    for (const r of zeigen) {
      const ur = u[r.id];
      let rechts;
      if (this._kamEnt(r)) rechts = '<span class="chip indigo">Kamera entscheidet</span>';
      else if (r.s === 'treffer') rechts = '<ha-icon class="ok" icon="mdi:check-circle-outline"></ha-icon>';
      else if (r.s === 'farbe') rechts = '<span class="chip grau">nur Farbe</span>';
      else if (ur) rechts = '<span class="chip blau">von dir ' + (ur.u === 'kamera' ? 'bestätigt' : 'korrigiert') + '</span>';
      else if (this._ausfall(r)) rechts = '<span class="chip grau">KI nicht erreichbar</span>';
      else if (r.s === 'unklar') rechts = '<span class="chip grau">unklar</span>';
      else {
        const wk = this._wirkung(r);
        const wt = { gelernt: 'KI hat gelernt', uebernommen: 'Kamera übernimmt', notiert: 'KI hat notiert', pause: 'KI: Pause', passt: 'passt', info: 'verarbeitet' }[wk.art];
        rechts = '<span class="chip ' + (wk.art === 'gelernt' || wk.art === 'uebernommen' ? 'cyan' : 'grau') + '">' + wt + '</span>';
      }
      const trenn = r.s === 'widerspruch' ? '↔' : '·';
      const auf = !!this._auf;
      let det = '';
      if (auf) {
        let th = '';
        let info = '';
        for (const [v, name, ri, grad] of this._views(r)) {
          const kompass = ri ? ' <span class="ri"><ha-icon icon="mdi:navigation" style="transform:rotate(' + grad + 'deg)"></ha-icon>' + ri + '</span>' : '';
          const url = this._urls[r.id + '_' + v];
          const d = r.v ? r.v[v] : null;
          const bild = url && url !== 'x' ? '<img src="' + url + '" alt="' + name + '" onerror="this.outerHTML=\'<div class=&quot;leer&quot;>kein Bild</div>\'">' : '<div class="leer">' + (url === 'x' ? 'kein Bild' : '…') + '</div>';
          th += '<div class="th" data-act="gross" data-id="' + r.id + '" data-v="' + v + '">' + bild + '<span class="lab">' + name + kompass + '</span></div>';
          if (!url) this._url(r.id, v, r.f).then(() => this._render());
          // Wolkenton je Bild (v1.31), nur Himmelsbilder, nur wenn beurteilbar
          const tonBild = d && v !== 'std' && SCC_TON[d.wolkenton] ? ' ' + this._farbChip(SCC_TON[d.wolkenton], d.wolkenton) : '';
          // Sicherheit der KI je Bild (v1.37): ab 80 gruen, 70-79 gelb, darunter rot = zaehlt nicht
          const si = d && d.sicherheit !== undefined ? Math.round(d.sicherheit) : null;
          const siF = si === null ? '' : (si >= 80 ? '#30d158' : (si >= 70 ? '#ffd60a' : '#ff453a'));
          const sichChip = si === null ? '' : ' <span class="kc" title="' + (si >= 70 ? 'Sicherheit der KI' : 'unter 70 % – Bild zählt nicht') + '" style="background:' + siF + '2e;color:' + siF + '"><ha-icon icon="mdi:check-circle-outline"></ha-icon>' + si + ' % sicher</span>';
          // Hof-Bild (v1.45): nur Schnee/Reif, keine Wolken, kein Himmel, keine Sonne
          if (v === 'std' && r.gi) {
            const hofC = [];
            if (r.sd && r.sd !== 'keine') hofC.push('<span class="kc" style="background:#81d4fa2e;color:#4fa3e0"><ha-icon icon="mdi:snowflake"></ha-icon>Schnee ' + r.sd + '</span>');
            if (r.rf === true) hofC.push('<span class="kc" style="background:#bfe3ff2e;color:#9fd0ff"><ha-icon icon="mdi:snowflake-variant"></ha-icon>Reif</span>');
            const hofT = hofC.length ? hofC.join(' ') : '<span class="kc" style="background:#8e8e932e;color:#aeaeb2"><ha-icon icon="mdi:check"></ha-icon>kein Schnee, kein Reif</span>';
            info += '<div class="info"><b>' + name + ':</b> ' + (d ? hofT + sichChip + (d.begruendung ? ' · ' + this._esc(d.begruendung) : '') : 'keine Auswertung') + '</div>';
            continue;
          }
          info += '<div class="info"><b>' + name + kompass + ':</b> ' + (d ? this._chip(d.himmel_zustand) + ' ' + Math.round(d.bewoelkung_prozent) + ' % Wolken' + tonBild + (d.schleier === 'leicht' || d.schleier === 'dicht' ? ' <span class="kc" style="background:#e6ecf52e;color:#dfe8f5"><ha-icon icon="mdi:weather-hazy"></ha-icon>Schleier' + (d.schleier === 'dicht' ? ' dicht' : '') + '</span>' : '') + (d.sonne_direkt ? ' <span class="kc" style="background:#f0a5002e;color:#f0a500"><ha-icon icon="mdi:weather-sunny"></ha-icon>Sonne</span>' : '') + sichChip + ' · ' + this._esc(d.begruendung) : 'keine Auswertung') + '</div>';
        }
        // v1.71: Bewoelkung gesamt (Mittel der sicher erkannten Himmelsbilder, damit rechnet der Abgleich) oben in den Details
        const bwL = ['gie', 'him', 'gar'].map((k) => (r.v ? r.v[k] : null)).filter((d) => d && d.himmel_zustand !== 'nicht beurteilbar' && Number(d.sicherheit) >= 70).map((d) => Math.round(Number(d.bewoelkung_prozent)));
        if (bwL.length && r.m != null) info = '<div class="info"><b>Bewölkung gesamt:</b> <span class="kc" style="background:#e6ecf52e;color:#dfe8f5"><ha-icon icon="mdi:weather-cloudy"></ha-icon>Ø ' + Math.round(r.m) + ' %</span> aus ' + bwL.join(' / ') + ' % · stärkstes Bild ' + Math.max(...bwL) + ' % → Kamera: ' + this._esc(r.k) + '</div>' + info;
        const g = this._gross[r.id];
        const gross = g && this._urls[r.id + '_' + g] && this._urls[r.id + '_' + g] !== 'x' ? '<img class="gross" data-act="gross" data-id="' + r.id + '" data-v="' + g + '" src="' + this._urls[r.id + '_' + g] + '" onerror="this.remove()">' : '';
        let knopf = '';
        const korr = this._wahl.has(r.id)
          ? '<div class="hinweis">Nur falls die Kamera danebenlag – was war richtig?</div><div class="btns">' + SCC_KOR.map((k) => '<button data-act="kor2" data-id="' + r.id + '" data-k="' + k + '">' + this._kurz(k) + '</button>').join('') + '</div>'
          : '<div class="btns"><button class="klein" data-act="beide" data-id="' + r.id + '"><ha-icon icon="mdi:pencil-outline"></ha-icon> Korrigieren (optional)</button></div>';
        if (r.s === 'widerspruch' && !ur) {
          knopf = '<div class="hinweis">Automatisch verarbeitet: ' + this._esc(this._wirkung(r).text) + '</div>' + korr;
        } else if (r.s === 'farbe') {
          knopf = '<div class="hinweis">Sonne unter 1° – diese Runde prüft nur Himmelsfarbe und Schnee, sie zählt nicht für Abgleich und Lernen.</div>';
        } else if (this._kamEnt(r)) {
          knopf = '<div class="hinweis">Sonne unter der Berggrenze – hier setzt die Kamera die Einstufung selbst. Ein Abgleich ist nicht nötig, die Runde zählt nicht für die Treffsicherheit.</div>';
        } else if (r.s === 'treffer') {
          knopf = '<div class="hinweis">Übereinstimmung – Kamera und Einstufung sagen dasselbe, kein Eingriff nötig.</div>';
        } else if (this._ausfall(r) && !ur) {
          knopf = '<div class="hinweis">Die KI hat bei keinem der drei Bilder geantwortet (Google überlastet), auch nicht bei den Wiederholungen nach 3 und 10 Minuten. Die Runde zählt nicht.</div>' + korr;
        } else if (r.s === 'unklar' && !ur) {
          knopf = '<div class="hinweis">Weniger als zwei Himmelsbilder sicher erkannt (Sicherheit ab 70 %) – bis 13.11. reichte auch ein Abstand von mehr als 30 Punkten zwischen zwei Bildern. Die Runde zählt nicht.</div>' + korr;
        } else if (ur && (ur.u === 'beide' || ur.u === 'manuell')) {
          knopf = '<div class="hinweis">' + (ur.u === 'manuell' ? 'Bewertet: ' : 'Korrigiert auf: ') + this._esc(ur.kor) + '</div>';
        }
        const extra = [];
        if (r.gl && r.gl !== 'keine') extra.push('<span class="kc" style="background:#ff6f002e;color:#ff6f00"><ha-icon icon="mdi:weather-sunset"></ha-icon>' + (r.gl === 'golden' ? 'goldenes Licht' : (r.gl === 'kräftig' ? 'kräftiges' : 'leichtes') + ' ' + (r.kx && r.kx.auf ? 'Morgenrot' : 'Abendrot')) + '</span>');
        // Wolkenton und Glutfarbe der Runde (v1.31, Konsens der Himmelsbilder, so wie die ELMO-Karte sie nutzt)
        if (r.wt && SCC_TON[r.wt]) extra.push(this._farbChip(SCC_TON[r.wt], 'Wolken ' + r.wt + (r.wd ? ' · ' + r.wd + ' dunkel' : '')));
        if (r.gf && /^#[0-9a-f]{6}$/i.test(r.gf)) extra.push(this._farbChip(r.gf, 'Glutfarbe ' + r.gf.toLowerCase()));
        if (r.ez) extra.push(this._farbChip('#8e8e93', 'nur ein Himmelsbild'));
        if (r.xr) extra.push('<span class="kc" style="background:#64d2ff2e;color:#64d2ff"><ha-icon icon="mdi:camera-flip-outline"></ha-icon>Extra-Runde: ' + this._ausloeser(r) + '</span>');
        if (r.sf === true) extra.push('<span class="kc" style="background:#81d4fa2e;color:#4fa3e0"><ha-icon icon="mdi:weather-snowy-heavy"></ha-icon>Schneefall</span>');
        // Schleier (v1.46): hohe duenne Cirren, durch die die Sonne scheint - Merkmal, keine Stufe
        if (r.sl === 'leicht' || r.sl === 'dicht') extra.push('<span class="kc" style="background:#e6ecf52e;color:#dfe8f5" title="Hohe, dünne Schleierwolken (Cirren)' + (r.sq ? ' – dazu Quellwolken' : '') + '"><ha-icon icon="mdi:weather-hazy"></ha-icon>Schleier' + (r.sl === 'dicht' ? ' dicht' : '') + (r.sq ? ' + Wolken' : '') + '</span>');
        if (r.rf === true) extra.push('<span class="kc" style="background:#bfe3ff2e;color:#9fd0ff" title="Reif oder Raureif erkannt – kein Schnee"><ha-icon icon="mdi:snowflake-variant"></ha-icon>Reif</span>');
        if (r.sd && r.sd !== 'keine') extra.push('<span class="kc" style="background:#81d4fa2e;color:#4fa3e0"><ha-icon icon="mdi:snowflake"></ha-icon>Schnee ' + r.sd + '</span>');
        const extraHtml = extra.length ? '<div class="info">' + extra.join(' ') + '</div>' : '';
        det = '<div class="det"><div class="thumbs">' + th + '</div>' + gross + extraHtml + info + knopf + '</div>';
      }
      rows += '<div class="row"><span class="txt">Einstufung ' + this._esc(this._kurz(r.e)) + ' <span class="mut">' + trenn + '</span> ' + this._esc(this._kam(r)) + '</span>' + rechts + '</div>' + det;
    }
    if (!rs.length) rows = '<div class="hinweis pad">Noch keine Kamera-Runde seit gestern.</div>';
    if (this._filt === 'nk') rows = ''; // v1.68: Runden-Detail nicht unter der Niederschlag-Ansicht
    if (leiste.includes('%%DETAIL%%')) { leiste = leiste.replace('%%DETAIL%%', this._auf && rs.length ? '<div class="inl">' + rows + '</div>' : ''); rows = rs.length ? '' : rows; }

    // Flaeche der markierten Zeile und der Details (v1.31: leicht abgedunkelt, beide gleich fuer den nahtlosen Anschluss)
    const SCC_FL = 'linear-gradient(rgba(0,0,0,.1),rgba(0,0,0,.1)),rgba(127,127,127,.16)';
    /* v1.43 (19.11.2026): Hoehe 1,5 s halten - beim Neuaufbau (Bilder laden neu) sprang die Seite */
    try { const hh = this.getBoundingClientRect().height; if (hh > 0) { this.style.minHeight = Math.ceil(hh) + 'px'; clearTimeout(this._haltT); this._haltT = setTimeout(() => { this.style.minHeight = ''; }, 1500); } } catch (e) { /* egal */ }
    this.shadowRoot.innerHTML = '<style>' +
      ':host{display:block}ha-card{padding:12px 16px}' +
      '.runde{display:flex;flex-wrap:wrap;gap:6px;margin:-2px 0 8px}.kc.rc{font-size:12px;padding:4px 9px;border-radius:8px;background:rgba(127,127,127,.18);color:var(--primary-text-color);gap:6px;white-space:normal;max-width:100%;box-sizing:border-box;line-height:1.25}.kc.rc ha-icon{--mdc-icon-size:16px;flex:none}.rz{display:flex;flex-direction:column;min-width:0}.rz small{font-size:10.5px;opacity:.75;font-weight:400}.kopf{display:flex;align-items:center;gap:8px;margin-bottom:8px;flex-wrap:wrap}.titel{flex:1;font-size:16px;font-weight:500}.lb{display:inline-flex;align-items:center;gap:3px;font-size:10.5px;font-weight:700;padding:1px 6px;border-radius:5px;margin-right:6px;vertical-align:1px;line-height:1.4}.lb ha-icon{--mdc-icon-size:12px}.ln{background:#bf5af22e;color:#bf5af2}.seg.fl{margin-top:-4px}.seg.fl .sg{padding:5px 6px}.seg.fl .sg b{font-size:12px}.kcols{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:8px 10px;margin:0 0 10px;align-items:start}.col{min-width:0;border-radius:12px;padding:10px;background:rgba(127,127,127,.07);display:flex;flex-direction:column;align-items:flex-start;gap:7px;box-sizing:border-box;border:1px solid transparent}.col .kc.rc{width:100%}.col .ts{width:100%;margin:0}.ch{display:flex;align-items:center;gap:6px;width:100%;font-size:13px;font-weight:600}.ch ha-icon{--mdc-icon-size:17px}.ch .s{margin-left:auto;display:inline-flex;align-items:center;gap:5px;font-size:11px;font-weight:600;padding:2px 8px;border-radius:999px;white-space:nowrap;background:rgba(127,127,127,.22);color:var(--secondary-text-color)}.ch .s i{width:6px;height:6px;border-radius:50%;background:currentColor}.ch .s ha-icon{--mdc-icon-size:13px}.ch .kv{--mdc-icon-size:16px}.col.aus{cursor:pointer}.col.zu{gap:2px;padding:8px 10px;opacity:.6;filter:grayscale(1)}.col.zu .ch{color:var(--secondary-text-color)}.kz{padding-left:23px;font-size:12px;color:var(--secondary-text-color)}.cchips{display:flex;flex-wrap:wrap;gap:5px}.nmini{font-size:11.5px;color:var(--secondary-text-color)}.col.aus{background:transparent;border:1px solid var(--divider-color)}.col.aus .ch,.col.aus .ch ha-icon{color:var(--secondary-text-color) !important}.col.aus .kc.rc:not(.keep){background:rgba(127,127,127,.12) !important;color:var(--secondary-text-color) !important}.col.aus .kc.keep{opacity:.8}.col.aus .chip{opacity:.6}' +
      '.chip{font-size:12px;padding:2px 8px;border-radius:8px;white-space:nowrap}' +
      '.gruen{background:rgba(48,209,88,.2);color:#30d158}.cyan{background:rgba(50,173,230,.22);color:#32ade6}' +
      '.gelb{background:rgba(var(--rgb-warning-color,255,166,0),.18);color:var(--warning-color,#ffa600)}' +
      '.grau{background:rgba(127,127,127,.2);color:var(--secondary-text-color)}.blau{background:#ff453a;color:#fff}.indigo{background:rgba(191,90,242,.22);color:#bf5af2}button.klein{font-size:12px;padding:3px 8px;color:var(--secondary-text-color)}' +
      '.lern{font-size:12px;color:var(--secondary-text-color);margin-bottom:4px}' +
      '.bar{height:4px;background:var(--divider-color);border-radius:2px;margin-bottom:6px}.bar div{height:4px;border-radius:2px;background:#30d158}' +
      '.row{display:flex;align-items:center;gap:10px;padding:10px 0;border-top:1px solid var(--divider-color);cursor:pointer}' +
      '.zeit{font-size:13px;color:var(--secondary-text-color);width:40px;flex:none}.txt{flex:1;font-size:14px;min-width:0}' +
      '.mut{color:var(--secondary-text-color)}.pf{--mdc-icon-size:18px}.ok{color:#30d158;--mdc-icon-size:20px}' +
      '.det{padding:0 0 10px}.thumbs{display:flex;gap:6px;margin-bottom:8px;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;scrollbar-width:thin;padding-bottom:2px}' +
      '.th{position:relative;flex:0 0 calc((100% - 12px) / 3);height:64px;border-radius:6px;overflow:hidden;background:var(--secondary-background-color);cursor:zoom-in;scroll-snap-align:start}' +
      '.th img{width:100%;height:100%;object-fit:cover;display:block}.th .lab{position:absolute;left:3px;bottom:2px;right:3px;font-size:8.5px;line-height:1.1;color:rgba(255,255,255,.88);text-shadow:0 0 2px rgba(0,0,0,.9);display:inline-flex;align-items:center;gap:2px;white-space:nowrap;overflow:hidden}.ri{display:inline-flex;align-items:center;gap:1px;font-weight:400}.ri ha-icon{--mdc-icon-size:12px;display:inline-flex}.th .lab .ri ha-icon{--mdc-icon-size:8px}' +
      '.leer{display:flex;align-items:center;justify-content:center;height:100%;font-size:11px;color:var(--secondary-text-color)}' +
      'img.gross{width:100%;aspect-ratio:16/9;object-fit:contain;background:var(--secondary-background-color);border-radius:8px;margin-bottom:8px;cursor:zoom-out;display:block}' +
      '.info{font-size:12px;color:var(--secondary-text-color);margin-bottom:5px;line-height:1.5}.kc{display:inline-flex;align-items:center;gap:2px;font-size:11px;font-weight:500;padding:0 6px;border-radius:6px;white-space:nowrap;vertical-align:1px}.kc ha-icon{--mdc-icon-size:12px}.info b{font-weight:500;color:var(--primary-text-color)}' +
      '.kc.fc{gap:4px;background:rgba(127,127,127,.18);color:var(--primary-text-color)}.sw{display:inline-block;width:9px;height:9px;border-radius:50%;flex:none;box-shadow:0 0 0 1px rgba(127,127,127,.55)}' +
      '.hinweis{font-size:12px;color:var(--secondary-text-color);margin-top:6px}.pad{padding:10px 0;border-top:1px solid var(--divider-color)}' +
      '.btns{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}' +
      '.inl button.nkst{display:inline-flex;align-items:center;gap:5px;height:30px;border-radius:15px;border:none;padding:0 14px;background:rgba(48,209,88,.2);color:#30d158;--mdc-icon-size:16px}.inl button.nkkb{height:30px;border-radius:15px;border:none;padding:0 14px;background:rgba(255,214,10,.2);color:#ffd60a}.inl button.nkok{height:30px;border-radius:15px;border:none;padding:0 14px;background:#30d158;color:#000;font-weight:600}.inl button.nkab{height:30px;border-radius:15px;border:none;padding:0 14px;background:rgba(118,118,128,.3)}.inl .hinweis{font-size:12px;color:var(--secondary-text-color);margin:8px 0 2px}' + // v1.69
      'button{font:inherit;font-size:13px;padding:6px 10px;border-radius:8px;border:1px solid var(--divider-color);background:transparent;color:var(--primary-text-color);cursor:pointer;display:inline-flex;align-items:center;gap:4px}' +
      'button ha-icon{--mdc-icon-size:16px}button:active{transform:scale(.98)}' +
      '.zl{padding:6px 0 8px;border-top:1px solid var(--divider-color)}' +
      '.seg{display:flex;gap:2px;padding:2px;border-radius:9px;background:rgba(127,127,127,.1);margin:4px 0 8px}.sg{flex:1;display:flex;flex-direction:column;align-items:center;gap:0;border:none;border-radius:7px;padding:4px 6px;background:transparent;color:var(--secondary-text-color);font-size:13px;line-height:1.2}.sg b{font-weight:600}.sg span{font-size:10px}.sg.an{background:rgba(127,127,127,.28);color:var(--primary-text-color)}.sg:disabled{opacity:.4;cursor:default}' +
      '.ts{display:flex;align-items:center;gap:8px;margin:2px 0 8px;font-size:12px;color:var(--secondary-text-color)}.tsl{flex:none}.tsb{flex:1;height:6px;border-radius:3px;background:var(--divider-color);overflow:hidden}.tsf{height:100%;border-radius:3px;background:linear-gradient(90deg,#ff453a,#ff9f0a 45%,#30d158 85%);background-size:calc(100% * 100 / var(--w,100)) 100%}.tsw{font-weight:500;color:var(--primary-text-color);flex:none}.tr{--mdc-icon-size:18px;flex:none}' +
      '.vl{padding:2px 0}' +
      '.vr{position:relative;display:flex;align-items:center;gap:6px;padding:5px 6px;margin:0 -6px;border-radius:8px;cursor:pointer;min-height:36px}.vr.an{background:' + SCC_FL + '}.vr.sub{min-height:26px;padding-left:24px}.vr.sm{cursor:default;min-height:22px}.vr.kommt{opacity:.5}.vr.rm{cursor:default}.vr.rm .vw{color:var(--secondary-text-color)}' +
      '.vz{width:44px;flex:none;font-size:12px;color:var(--secondary-text-color);font-variant-numeric:tabular-nums}.vr.sub .vz{width:26px;font-size:11px}' +
      '.vz small{display:block;font-size:10.5px;opacity:.8;white-space:nowrap}.vk{width:10px;flex:none;align-self:stretch;margin:-5px 0}.wi{width:30px;flex:none;display:flex;justify-content:center}.wi ha-icon{--mdc-icon-size:26px;display:inline-flex}.vr.sub .wi ha-icon{--mdc-icon-size:18px}.vw{font-size:15px;font-weight:600}.vt2 b{font-weight:600;color:var(--primary-text-color)}.wer{width:24px;height:24px;border-radius:50%;flex:none;display:inline-flex;align-items:center;justify-content:center;color:#fff}.wer ha-icon{--mdc-icon-size:15px;display:inline-flex}.vr.sub .wer{width:18px;height:18px;margin-right:24px}.vr.sub .wer ha-icon{--mdc-icon-size:11px}.ws{position:relative;display:flex;gap:3px;height:6px;margin-top:6px}.ws i{height:100%;border-radius:3px;background:rgba(127,127,127,.3)}.ws u{position:absolute;top:8px;width:0;height:0;border-left:4px solid transparent;border-right:4px solid transparent;border-bottom:6px solid #fff;transform:translateX(-50%);filter:drop-shadow(0 1px 1.5px rgba(0,0,0,.45))}.wt{position:relative;display:block;height:12px;margin-top:9px;font-size:10px;line-height:12px;color:var(--secondary-text-color)}.wt span{position:absolute;transform:translateX(-50%)}.lg{display:flex;flex-wrap:wrap;gap:3px 10px;margin-top:8px;font-size:12px;color:var(--secondary-text-color)}.lg b{font-weight:600;color:var(--primary-text-color)}.lg span{display:inline-flex;align-items:center;gap:4px;white-space:nowrap}.lg ha-icon{--mdc-icon-size:15px;display:inline-flex}.vt{flex:1;min-width:0;font-size:14px;line-height:1.25}.vt1{display:block;white-space:normal;overflow-wrap:anywhere}.vt2{display:block;font-size:12px;color:var(--secondary-text-color);white-space:normal;overflow-wrap:anywhere}.vr.sm .vt{font-size:12px;color:var(--secondary-text-color)}.vch{--mdc-icon-size:18px;color:var(--secondary-text-color)}' +
      '.vr.sm .vz{display:flex;align-items:center;gap:2px;color:#ff9f0a}.vr.sm .vz ha-icon{--mdc-icon-size:13px}.vr.sm{min-height:18px;padding-top:2px;padding-bottom:2px}' +
      '.inl{position:relative;z-index:2;margin:0 -6px 8px;padding:6px 10px 2px;border-radius:0 0 10px 10px;background:' + SCC_FL + '}.vr.an:has(+ .inl){border-radius:10px 10px 0 0}.inl .row{border-top:none;padding:2px 0 6px;cursor:default}.inl .txt{font-size:12px;color:var(--secondary-text-color)}.inl .det{padding-bottom:6px}' +
      '.fuss{border-top:1px solid var(--divider-color);padding-top:8px;font-size:12px;color:var(--secondary-text-color)}' +
      '.sdot{display:inline-flex;align-items:center;gap:5px;margin:0 0 0 8px;padding:2px 8px;border-radius:999px;font-size:11px;font-weight:600;vertical-align:middle;background:rgba(127,127,127,.16);color:#8e8e93}.sdot i{width:6px;height:6px;border-radius:50%;background:currentColor}.sdot.an{background:#30d1582e;color:#30d158}.sdot.an i{animation:sdp 2.4s ease-in-out infinite}.sdot.an.jetzt i{animation-duration:1s}.sdot.err{background:#ff453a2e;color:#ff453a}@keyframes sdp{50%{opacity:.35}}@media (prefers-reduced-motion:reduce){.sdot i{animation:none !important}}' +
      '.nkh{display:flex;align-items:center;flex-wrap:wrap;gap:6px;margin:12px 0 4px;font-size:14px;font-weight:600}.nkh ha-icon{--mdc-icon-size:18px;color:#bf5af2}.nks{font-size:12px;font-weight:400;color:var(--secondary-text-color)}.nkt{display:flex !important;align-items:center;flex-wrap:wrap;gap:4px 6px}.nkm{padding:4px 0 0 72px;font-size:12px;color:var(--secondary-text-color);cursor:pointer}.chip.lila{background:#bf5af22e;color:#bf5af2}.nkb{display:flex;gap:8px;margin:6px 0}.nkb .th{flex:1;min-width:0;height:auto;cursor:default}.nkb img,.nkb .leer{width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:8px;display:block}' +
      '</style><ha-card>' +
      '<div class="kopf"><ha-icon icon="mdi:camera-iris"></ha-icon><span class="titel">Wetter-Kamera' + (() => { const sd = this._statusDot(); return '<span class="sdot ' + sd[0] + '" title="' + this._esc(sd[2]) + '"><i></i>' + sd[1] + '</span>'; })() + '</span></div>' + (() => { this._kHim = balken.replace('Himmel-Treffsicherheit', 'Treffsicherheit') + '<div class="cchips">' +
      (eindeutig.length ? '<span class="chip gruen" title="Runden von gestern und heute, in denen Kamera und Einstufung übereinstimmen">' + treffer + ' von ' + eindeutig.length + ' übereinstimmend</span>' : '') +
      (eingriffe ? '<span class="chip cyan" title="Runden, in denen die KI selbst eingegriffen hat (gelernt oder Einstufung übernommen)">' + eingriffe + ' KI-Eingriff' + (eingriffe === 1 ? '' : 'e') + '</span>' : '') +
      (vonDir ? '<span class="chip blau" title="Runden, die du selbst bewertet hast">' + vonDir + ' von dir</span>' : '') + '</div>';
      this._kNk = (this._nk || []).length ? '<div class="cchips">' + ((this._nk || []).length ? '<span class="chip lila" title="Niederschlag-Checks seit gestern, davon mit Schnee">' + this._nk.length + ' Check' + (this._nk.length === 1 ? '' : 's') + ' · ' + this._nk.filter((r) => this._nkSchnee(r)).length + '× Schnee</span>' : '') + '</div>' : '';
      return ''; })() + '<div class="kcols">' + this._kamChips() + '</div>' +
      (frei
        ? '<div class="lern">Kamera kalibriert selbstständig mit vollem Gewicht · unklare Runden werden nach 3 Min. wiederholt</div>'
        : '<div class="lern">Kamera-Lernen: ' + Math.min(nb, SCC_ZIEL) + ' von ' + SCC_ZIEL + ' bewertet' + (nb ? ' · Kamera ' + quote + ' % richtig (nötig 80 %)' : '') + ' · Sonnenfall ' + (sonnenfall ? 'bestätigt' : 'fehlt noch') + '</div><div class="bar"><div style="width:' + Math.round(Math.min(nb, SCC_ZIEL) / SCC_ZIEL * 100) + '%"></div></div>') +
      (leiste ? '<div class="zl">' + leiste + '</div>' : '') +
      rows +
      '</ha-card>';

    // v1.75: am Behaelter, weil der Inhalt jede Minute neu geschrieben wird
    const kc = this.shadowRoot.querySelector('.kcols');
    if (kc) kc.addEventListener('click', (ev) => {
      const c = ev.target.closest('[data-kol]'); if (!c) return;
      const k = c.dataset.kol;
      if (this._kolAuf.has(k)) this._kolAuf.delete(k); else this._kolAuf.add(k);
      kc.innerHTML = this._kamChips();
    });
    this.shadowRoot.querySelectorAll('[data-act]').forEach((el) => {
      el.addEventListener('click', (ev) => { ev.stopPropagation(); this._klick(el.dataset); });
    });
  }

  async _klick(d) {
    const id = d.id;
    if (d.act === 'tg') {
      this._auf = !this._auf;
      this._render();
    } else if (d.act === 'nk') {
      this._nkSel = this._nkSel === id ? null : id;
      this._render();
    } else if (d.act === 'nw') { // v1.80
      this._nwSel = this._nwSel === id ? null : id; this._nwEdit = null;
      this._render();
    } else if (d.act === 'nwk') {
      this._nwEdit = id + '|' + d.t;
      this._render();
    } else if (d.act === 'nwab') {
      this._nwEdit = null;
      this._render();
    } else if (d.act === 'nwok') {
      const k = id + '|' + d.t, r = (this._nw || []).find((x) => x.id + '|' + x.t === k); if (!r) return;
      this._nwEdit = null; this._nwLokal[k] = { id: id, t: r.t, art: d.w };
      this._nw = this._nw.map((x) => (x === r ? Object.assign({}, x, { ak: x.art, art: d.w, si: 100, kor: true, ok: x.art === d.w }) : x));
      this._render();
      try { await this._hass.callService('script', 'nachtwetter_bewertung', { id: id, zeit: r.t, ki: r.art, art: d.w }); } catch (err) { delete this._nwLokal[k]; }
      setTimeout(() => this._load(), 2000);
    } else if (d.act === 'nkk') { // v1.69: Niederschlag-Check korrigieren
      const r = (this._nk || []).find((x) => x.id === id); if (!r) return;
      const A = { Schneeflocken: 'Schnee', Regen: 'Regen', Schneeregen: 'Schneeregen' };
      this._nkEdit = { id: id, art: A[r.art] || 'nichts', sd: r.sd || 'keine' };
      this._render();
    } else if (d.act === 'nka' || d.act === 'nks') {
      if (!this._nkEdit || this._nkEdit.id !== id) return;
      this._nkEdit[d.act === 'nka' ? 'art' : 'sd'] = d.w;
      this._render();
    } else if (d.act === 'nkab') {
      this._nkEdit = null;
      this._render();
    } else if (d.act === 'nkok') {
      const r = (this._nk || []).find((x) => x.id === id), e = this._nkEdit;
      if (!r || !e || e.id !== id) return;
      const daten = { id: id, zeit: r.t, art_ki: r.ak || r.art || '', sd_ki: r.sk || r.sd || '', art: e.art, sd: e.sd, tag: r.g !== false };
      this._nkLokal[id] = { id: id, art: e.art, sd: e.sd };
      this._nkEdit = null;
      this._nk = this._nkKorr(this._nkRaw || [], Object.assign({}, this._nkKorAlt || {}, this._nkLokal));
      this._render();
      try { await this._hass.callService('script', 'niederschlag_kamera_bewertung', daten); } catch (err) { delete this._nkLokal[id]; this._render(); }
      try { this._nkGz = this._nkGz || {}; this._nkGz[id] = await this._nkGrenzen(r, daten.art); this._render(); } catch (err) { /* Grenzen optional */ }
      setTimeout(() => this._load(), 2000);
    } else if (d.act === 'nkalle') {
      this._nkAlle = !this._nkAlle;
      this._render();
    } else if (d.act === 'grp') {
      if (this._gx.has(id)) this._gx.delete(id); else this._gx.add(id);
      this._render();
    } else if (d.act === 'pt') {
      if (this._sel === id && this._auf) { this._auf = false; this._render(); return; }
      this._sel = id;
      this._manuell = id !== (this._rounds[0] && this._rounds[0].id);
      this._auf = true;
      this._render();
    } else if (d.act === 'filt') {
      this._filt = d.f;
      this._render();
    } else if (d.act === 'tag') {
      this._tag = d.t;
      const heute = new Date().toDateString();
      const liste = this._rounds.filter((r) => (new Date(r.t).toDateString() === heute) === (d.t === 'Heute'));
      if (liste.length) { this._sel = liste[0].id; this._manuell = this._sel !== (this._rounds[0] && this._rounds[0].id); }
      this._render();
    } else if (d.act === 'gross') {
      this._gross[id] = this._gross[id] === d.v ? null : d.v;
      this._render();
    } else if (d.act === 'beide') {
      this._wahl.add(id);
      this._render();
    } else if (d.act === 'kor2') {
      if (this._urteile[id] || this._lokal[id]) return;
      const rr = this._rounds.find((x) => x.id === id);
      if (!rr) return;
      const grp = (x) => (!x ? '' : x.startsWith('Teilweise') ? 'Teilweise' : (['Sonnig', 'Sehr sonnig', 'Außergewöhnlich sonnig'].includes(x) ? 'Sonnig' : x));
      const wahl = grp(d.k);
      let urteil;
      if (rr.s === 'widerspruch' && wahl === rr.k) urteil = 'kamera';
      else if (wahl === grp(rr.e)) urteil = 'einstufung';
      else urteil = (rr.s === 'unklar' || rr.s === 'ausfall') ? 'manuell' : 'beide';
      const daten = { id: id, urteil: urteil, kamera_klasse: rr.k, einstufung: rr.e, elevation: rr.el, zeit: rr.t };
      if (urteil !== 'kamera' && rr.kx) daten.kontext = rr.kx;
      if (urteil === 'beide' || urteil === 'manuell') daten.korrektur = d.k;
      this._lokal[id] = { id: id, u: daten.urteil, kor: d.k || '' };
      this._urteile[id] = this._lokal[id];
      this._wahl.delete(id);
      this._open.delete(id);
      this._render();
      try { await this._hass.callService('script', 'sonnen_cam_bewertung', daten); } catch (e) { delete this._lokal[id]; delete this._urteile[id]; this._render(); }
      setTimeout(() => this._load(), 2000);
    }
  }
}

if (!customElements.get('elmo-sonnen-cam-card')) {
  customElements.define('elmo-sonnen-cam-card', ElmoSonnenCamCard);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: 'elmo-sonnen-cam-card', name: 'ELMO Wetter-Kamera', description: 'Kamera-Abgleich der Sonnenklassifikation mit nachträglicher Bewertung, dazu die Niederschlag-Checks (nachts und bei Niederschlag)' });
}

// ---------- visueller Editor (29.11.2026): Felder fuer die wichtigsten Optionen, alle uebrigen unter 'Weitere Optionen' ----------
(() => {
  const TAG = "elmo-sonnen-cam-card", SCHEMA = [], LBL = {"title": "Titel"};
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
