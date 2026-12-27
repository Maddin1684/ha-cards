// admin-fenster.js v3.33 (27.12.2026): Kachel 'Wettertext & Sonne' geteilt in 'Himmel & Sonne' (Einstufung, Kamera, Station) und 'Wettertext' (aktueller Text, neu wuerfeln, Verlauf).
// admin-fenster.js v3.32 (24.12.2026): Anlass 'Santa am Himmel' gilt am 24.12. ganztaegig.
// admin-fenster.js v3.31 (15.12.2026): Anstehend – unklarer KI-Clip verschwand, weil der alte Gesehen-Stempel neuere Clips abdeckte; jetzt nur noch per 'Passt'/'Korrigieren' je Clip weg (48 h).
// admin-fenster.js v3.30 (15.12.2026): Anstehend – KI-Clips einzeln untereinander mit Vorschaubild, nur noch wenn die KI nichts erkannt hat (unklar/leer); 'Passt' je Clip, KI-Training öffnen = alle durchgesehen.
// admin-fenster.js v3.29 (15.12.2026): Winter-Kacheln (Niederschlag · melden, Schnee-Hausbild, Radar-Angleichung) grau mit Pille 'nur bei Frost', solange es über 5 °C ist und weder Schnee noch Eisregen/Schneedecke/Meldung vorliegt (30 min Nachlauf); bleiben antippbar.
// admin-fenster.js v3.28 (12.12.2026): Anstehend – Stellplatz nur noch bei KI unter 90 % oder Nachkontrolle; bewertete Prüfung taucht nicht erneut auf (doppeltes 'stimmt'); Vorschaubild auch bei neuen KI-Clips (Standbild aus script.kamera_ki_auswerten).
// admin-fenster.js v3.27 (12.12.2026): Anstehend – kleines Vorschaubild rechts bei Enyaq-Stellplatz und Wetter-Kamera-Check (Bild aus /media/sonnen_cam), Antippen vergrößert.
// admin-fenster.js v3.26 (12.12.2026): Anstehend · Durchsehen: kleine Regenmesser-Kippung (≤ 0,35 mm) – 'Passt' oder 'War Regen'/'War Tauwasser' (script.regen_tau_korrektur stellt die Tauwasser-Grenzen nach); Herkunftszeile öffnet die Wetterstation.
// admin-fenster.js v3.25 (11.12.2026): Anstehend gleicht sich mit den Originalkarten ab – Stellplatz-Bewertung und Wetter-Kamera-Korrektur (Logbuch) verschwinden nach dem Schliessen des Fensters, KI-Training öffnen = Clips durchgesehen; Niederschlag-Meldung nur noch, wenn die Kamera etwas anderes sieht.
// admin-fenster.js v3.24 (11.12.2026): Startseite 'Anstehend' (Durchsehen: Wetter-Kamera-Check, neue KI-Clips · Bestätigen: Enyaq-Stellplatz, Zirkulations-Lernplan · Schalten: Niederschlag-Meldung) mit Sprung zur Originalkarte; Status, Chips und Kacheln per morph statt Neuaufbau (Springen behoben), Bausteine einzeilig, Kachel-Untertitel fest 2 Zeilen; Zigbee-Watchdog im Status.
// admin-fenster.js v3.23 (10.12.2026): Knopf heißt 'Neuen Satz würfeln' – zählt counter.wettertext_wurf hoch (verschiebt alle Satz-Seeds) und rechnet sofort neu.
// admin-fenster.js v3.22 (10.12.2026): 'Wettertext neu berechnen' zeigt das Ergebnis (neuer Text oder unverändert, Block, Länge) unter dem Knopf.
// admin-fenster.js v3.21 (10.12.2026): Status aufgeklappt springt nicht mehr – kein Neuaufbau alle 4 s, nur geaenderte Chips werden ersetzt, Scrollstand der Chip-Zeilen bleibt.
// admin-fenster.js v3.20 (10.12.2026): 'Wettertext-Sensor einstellen' ersetzt durch 'Wettertext neu berechnen' (Event wettertext_neu) und 'Wettertext-Verlauf' – der Sensor kommt seit 10.12. aus einem Paket, im Helfer-Editor gibt es nichts mehr einzustellen.
// admin-fenster.js v3.19 (09.12.2026): Kacheln nach Themen (Wetter, Kamera-KI, Haus); Namen 'Wettertext & Sonne', 'Niederschlag · melden', 'KI · Wetter & Stellplatz', 'KI · Training'; Radar-Untertitel zeigt die Verschiebung live.
// admin-fenster.js v3.18 (09.12.2026): Kacheln 'Schnee-Hausbild' und 'Radar-Angleichung' (hausbild-warum-card, radar-angleich-card); Kachelfarben Niederschlagsart blau, Hausbild lila, Radar orange (kein Hellblau).
// admin-fenster.js v3.17 (09.12.2026): Status meldet 'DWD-Warnungen fehlen' (Warn-Sensor > 15 Min. nicht erreichbar) und 'Höhendaten fehlen/veraltet' (Open-Meteo-Hoehenwerte > 2 h ohne neuen Wert).
// admin-fenster.js v3.16 (09.12.2026): Werkzeug-Kachel 'Niederschlagsart' (Lage jetzt) oeffnet niederschlag-warum-card - warum Regen/Schnee/Eisregen, Hoehenprofil, 12 h.
// admin-fenster.js v3.15 (09.12.2026): Werkzeug-Kacheln sortiert: KI · Zustände, KI · Ereignisse, Kalibrierung, Sauna-Aufgüsse, ELMO-Studio, Abfallkalender (Wunsch Martin).
// admin-fenster.js v3.14 (08.12.2026): Kachel 'KI · Zustände' Untertitel 'Wetter-Kamera · Stellplatz' (Sonnen-Kamera-Karte heisst jetzt Wetter-Kamera, zeigt auch die Niederschlag-Checks).
// admin-fenster.js v3.13 – (v3.13, 07.12.2026: Abfallkalender kommt jetzt aus der Integration Waste Collection Schedule "Abfall Elm" (Main-Kinzig-Kreis, calendar.abfall_elm) statt aus der ICS-Datei; ICS-Einspielen entfernt, dafür Quelle, Terminzeitraum, letzter Abruf und "Jetzt abrufen")
// admin-fenster.js v3.12 – (v3.12: Bereiche 'KI · Ereignisse' (Kamera-KI) und neu 'KI · Zustände' (Option zustaende: Sonnen-Kamera, Stellplatz); Wort 'KI' in Titeln im ELMO-Verlauf)
// admin-fenster.js v3.11 – (v3.11: iPad – Status volle Breite, Nachschlagen unter den Werkzeugen)
// admin-fenster.js v3.10 – (v3.10: Admin-Portal auf breiten Bildschirmen zweispaltig, Werkzeuge in einer Reihe)
// admin-fenster.js v3.9 – (v3.9: Diagnose-Logeintrag fuer Statistik-Graphen entfernt)
// v3.8 – Verwaltungsfenster im Stil der Aufguss-Karte
//  • KI-Anweisungen: todo.kamera_ki_hinweise (Hinweise) + todo.kamera_ki_korrekturen (Korrekturen)
//  • Abfallkalender: Termine aus der Integration "Abfall Elm" (calendar.abfall_elm, Abruf per waste_collection_schedule.fetch_data), Kalender-Foto in input_text.abfallkalender_bild
// Oeffnen: tap_action { action: fire-dom-event, admin_fenster: 'ki' | 'abfall' } oder window.adminFenster.oeffnen(hass, art)
// Karte fuer popup-card: { type: custom:abfall-kalender-bild }
(() => {
  if (window.adminFenster) return;
  const HINW = 'todo.kamera_ki_hinweise', KORR = 'todo.kamera_ki_korrekturen';
  const KAL = 'calendar.abfall_elm', KAL_SENS = 'sensor.abfallrestmuell', BILD = 'input_text.abfallkalender_bild', BILD0 = '/local/IMG_8063.jpeg';
  const ART = {
    Restmuell: ['Restmüll', 'mdi:trash-can', '#8e8e93', '#fff', 'sensor.abfallrestmuell'],
    BioTonne: ['Biotonne', 'mdi:leaf', '#8d6e4a', '#fff', 'sensor.abfallbiotonne'],
    PapierTonne: ['Papiertonne', 'mdi:newspaper-variant-outline', '#0a84ff', '#fff', 'sensor.abfallpapiertonne'],
    GelberSack: ['Gelber Sack', 'mdi:recycle', '#ffd60a', '#000', 'sensor.abfallgelbersack'],
  };
  const esc = (x) => String(x == null ? '' : x).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const WT = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'], MO = ['Jan', 'Feb', 'März', 'Apr', 'Mai', 'Juni', 'Juli', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'];
  const tag0 = (d) => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };
  const ymd = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const inTagen = (d) => { const n = Math.round((tag0(d) - tag0(new Date())) / 864e5); return n === 0 ? 'heute' : n === 1 ? 'morgen' : `in ${n} Tagen`; };
  const datum = (d) => `${WT[d.getDay()]}, ${d.getDate()}. ${MO[d.getMonth()]}`;

  // ---------- Todo-Listen live halten ----------
  const T = {};
  const store = (id) => T[id] || (T[id] = { items: [], geladen: false, hoerer: new Set(), unsub: null, laeuft: false });
  const setze = (id, items) => { const s = store(id); s.items = (items || []).filter((i) => i.status !== 'completed'); s.geladen = true; s.hoerer.forEach((f) => { try { f(); } catch (e) {} }); };
  const holen = async (h, id) => { const r = await h.callWS({ type: 'todo/item/list', entity_id: id }); setze(id, r.items); };
  const laden = (h, id, cb) => { const s = store(id); if (cb) s.hoerer.add(cb);
    if (s.unsub || s.laeuft || !h || !h.states[id]) return; s.laeuft = true;
    h.connection.subscribeMessage((m) => setze(id, m.items), { type: 'todo/item/subscribe', entity_id: id })
      .then((u) => { s.unsub = u; }).catch(() => holen(h, id).catch(() => {})).finally(() => { s.laeuft = false; }); };

  // Foto hochladen (Kalender: gross lassen, Original ausliefern)
  const hochladen = (h, file, max) => new Promise((ok, no) => {
    const im = new Image(), u = URL.createObjectURL(file);
    im.onload = () => { const k = Math.min(1, max / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
      c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u);
      c.toBlob(async (b) => { try { const fd = new FormData(); fd.append('file', b, 'kalender.jpg');
        const r = h.fetchWithAuth ? await h.fetchWithAuth('/api/image/upload', { method: 'POST', body: fd })
          : await fetch('/api/image/upload', { method: 'POST', body: fd, headers: { Authorization: 'Bearer ' + h.auth.data.access_token } });
        if (!r.ok) throw new Error('Upload ' + r.status); const j = await r.json(); ok(`/api/image/serve/${j.id}/original`); } catch (e) { no(e); } }, 'image/jpeg', 0.9); };
    im.onerror = () => { URL.revokeObjectURL(u); no(new Error('Bild nicht lesbar')); }; im.src = u;
  });
  const bildUrl = (h) => { const s = h && h.states[BILD]; const v = s && s.state; return v && v !== 'unknown' && v !== 'unavailable' ? v : BILD0; };

  const CSS = `    :host { position:fixed; inset:0; z-index:999; font-family:var(--paper-font-body1_-_font-family, -apple-system, system-ui, sans-serif); color:#fff; -webkit-font-smoothing:antialiased; }
    .w { position:absolute; inset:0; }
    .dim { position:absolute; inset:0; background:rgba(0,0,0,.35); opacity:0; transition:opacity .3s; }
    .sh, .fo { position:absolute; left:8px; right:8px; bottom:calc(8px + env(safe-area-inset-bottom)); max-height:calc(100% - 64px); overflow-y:auto; overscroll-behavior:contain; scrollbar-width:none;
      border-radius:34px; padding:0 16px 24px; box-sizing:border-box; background:rgba(30,30,34,.72); -webkit-backdrop-filter:blur(40px) saturate(1.6); backdrop-filter:blur(40px) saturate(1.6);
      box-shadow:inset 0 .5px 0 rgba(255,255,255,.28), inset 0 0 0 .5px rgba(255,255,255,.1), 0 20px 60px rgba(0,0,0,.5); transform:translateY(calc(100% + 20px)); transition:transform .45s cubic-bezier(.2,.9,.25,1); }
    .fo { background:rgba(36,36,40,.94); transform:translateX(110%); transition:transform .38s cubic-bezier(.2,.9,.25,1); z-index:2; height:calc(100% - 64px); }
    .sh::-webkit-scrollbar, .fo::-webkit-scrollbar { display:none; }
    .on .dim { opacity:1; } .on .sh { transform:none; } .fo.auf { transform:none; }
    .drag .sh { transition:none; }
    @media (min-width:700px) { .sh, .fo { left:50%; right:auto; width:460px; bottom:auto; top:50%; max-height:calc(100% - 80px); transform:translate(-50%,-46%); opacity:0; transition:transform .35s cubic-bezier(.2,.9,.25,1), opacity .25s; }
      .fo { height:min(760px, calc(100% - 80px)); } .on .sh { transform:translate(-50%,-50%); opacity:1; } .fo.auf { transform:translate(-50%,-50%); opacity:1; } .gr { visibility:hidden; } }
    .gr { width:36px; height:5px; border-radius:3px; background:rgba(235,235,245,.28); margin:7px auto 0; }
    .top { display:flex; align-items:center; gap:10px; padding:10px 0 6px; }
    .sh > .top, .fo > .top { position:sticky; top:0; z-index:5; margin:0 -16px; padding:10px 16px 8px; background:rgba(30,30,34,.95); -webkit-backdrop-filter:blur(24px); backdrop-filter:blur(24px); }
    .ki { background:linear-gradient(90deg,#2196f3,#1565c0,#30d158,#00e5ff); -webkit-background-clip:text; background-clip:text; color:transparent; -webkit-text-fill-color:transparent; }
    .top h2 { flex:1; margin:0; font-size:22px; font-weight:700; letter-spacing:-.02em; line-height:1.2; }
    .fo .top h2 { text-align:center; font-size:17px; font-weight:600; }
    .tb { flex:none; height:32px; border-radius:16px; border:0; padding:0 12px; background:rgba(120,120,128,.32); color:#fff; font:inherit; font-size:14px; font-weight:600; cursor:pointer; box-shadow:inset 0 .5px 0 rgba(255,255,255,.25); -webkit-tap-highlight-color:transparent; }
    .tb.y { color:#f56300; } .tb:disabled { opacity:.4; } /* v2.2: Bearbeiten/Fertig/Sichern in Martins Orange */
    .x { flex:none; width:32px; height:32px; border-radius:50%; border:0; padding:0; background:rgba(120,120,128,.32); color:rgba(235,235,245,.75); display:flex; align-items:center; justify-content:center; cursor:pointer; box-shadow:inset 0 .5px 0 rgba(255,255,255,.25); -webkit-tap-highlight-color:transparent; }
    .x ha-icon { --mdc-icon-size:18px; display:flex; }
    .hero { position:relative; height:160px; border-radius:20px; overflow:hidden; margin:6px 0 0; display:flex; align-items:flex-end; padding:14px; background-size:cover; background-position:center; }
    .hero::after { content:''; position:absolute; inset:0; background:linear-gradient(180deg, transparent 30%, rgba(0,0,0,.7)); }
    .hero div { position:relative; z-index:1; } .hero small { display:block; font-size:11px; text-transform:uppercase; letter-spacing:.04em; color:rgba(255,255,255,.75); }
    .hero strong { display:block; font-size:22px; line-height:1.15; font-weight:700; } .hero span { font-size:13px; color:rgba(255,255,255,.85); }
    .chips { display:flex; gap:6px; flex-wrap:wrap; margin:12px 0 0; }
    .chips button { border:0; font:inherit; font-size:12.5px; color:rgba(235,235,245,.75); padding:5px 11px; border-radius:14px; background:rgba(118,118,128,.18); cursor:pointer; -webkit-tap-highlight-color:transparent; }
    .chips button.on { background:#fff; color:#111; }
    .sec { font-size:12px; color:rgba(235,235,245,.6); text-transform:uppercase; letter-spacing:.02em; margin:20px 16px 6px; }
    .list { border-radius:14px; background:rgba(118,118,128,.16); overflow:hidden; }
    .row { position:relative; display:flex; align-items:center; gap:12px; min-height:56px; padding:6px 12px 6px 10px; cursor:pointer; -webkit-tap-highlight-color:transparent; }
    .row + .row::before { content:''; position:absolute; top:0; left:62px; right:0; height:.5px; background:rgba(84,84,88,.6); }
    .th { flex:0 0 40px; height:40px; border-radius:10px; display:flex; align-items:center; justify-content:center; background-size:cover; background-position:center; color:rgba(255,255,255,.9); }
    .th ha-icon { --mdc-icon-size:20px; display:flex; }
    .nm { flex:1; min-width:0; font-size:15px; line-height:1.25; } .nm small { display:block; font-size:12px; color:rgba(235,235,245,.6); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    .neu { display:inline-block; font-size:10px; font-weight:700; color:#000; background:#f56300; border-radius:6px; padding:1px 5px; margin-left:6px; vertical-align:2px; }
    .ok { color:#30d158; display:flex; } .ok ha-icon { --mdc-icon-size:20px; }
    .mv { display:none; flex:none; width:30px; height:30px; border-radius:50%; border:0; padding:0; background:rgba(118,118,128,.24); color:rgba(235,235,245,.8); align-items:center; justify-content:center; cursor:pointer; }
    .mv ha-icon { --mdc-icon-size:18px; display:flex; } .mv:disabled { opacity:.25; }
    .ed .mv { display:flex; } .ed .ok { display:none; }
    .add { color:#30d158; font-weight:600; } .add .th { background:rgba(48,209,88,.18); color:#30d158; }
    .hint { font-size:12px; color:rgba(235,235,245,.6); margin:8px 16px 0; }
    .pic { position:relative; height:170px; border-radius:20px; margin:6px 0 0; display:flex; align-items:center; justify-content:center; cursor:pointer; overflow:hidden; background-size:cover; background-position:center; }
    .pic span { display:flex; align-items:center; gap:6px; font-size:14px; font-weight:600; background:rgba(0,0,0,.38); padding:6px 12px; border-radius:14px; -webkit-backdrop-filter:blur(10px); backdrop-filter:blur(10px); }
    .pic span ha-icon { --mdc-icon-size:18px; display:flex; } .pic input { display:none; }
    .fl { border-radius:14px; background:rgba(118,118,128,.16); overflow:hidden; }
    .fr { position:relative; display:flex; align-items:center; gap:12px; min-height:46px; padding:0 14px; }
    .fr + .fr::before { content:''; position:absolute; top:0; left:14px; right:0; height:.5px; background:rgba(84,84,88,.6); }
    .fr label { flex:0 0 72px; font-size:15px; } .fr label.l { flex:1; }
    .fr input { flex:1; min-width:0; background:none; border:0; color:#fff; font:inherit; font-size:16px; padding:12px 0; outline:none; }
    .fr input::placeholder { color:rgba(235,235,245,.3); }
    .sw { flex:none; width:51px; height:31px; border-radius:16px; background:rgba(120,120,128,.32); position:relative; border:0; cursor:pointer; transition:background .2s; padding:0; }
    .sw::after { content:''; position:absolute; top:2px; left:2px; width:27px; height:27px; border-radius:50%; background:#fff; transition:transform .2s; box-shadow:0 2px 6px rgba(0,0,0,.3); }
    .sw.on { background:#30d158; } .sw.on::after { transform:translateX(20px); }
    .icons { display:grid; grid-template-columns:repeat(6, minmax(0,1fr)); gap:8px; padding:12px; }
    .icons button { height:44px; border-radius:12px; border:0; background:rgba(118,118,128,.2); color:#fff; display:flex; align-items:center; justify-content:center; cursor:pointer; }
    .icons button.on { background:#fff; color:#111; } .icons ha-icon { --mdc-icon-size:22px; display:flex; }
    .dbtn { width:100%; height:46px; margin-top:20px; border:0; border-radius:14px; background:rgba(118,118,128,.16); color:#ff453a; font:inherit; font-size:16px; font-weight:600; cursor:pointer; }
    .err { color:#ff453a; font-size:13px; margin:10px 16px 0; min-height:16px; }
    button:focus-visible, .row:focus-visible { outline:2px solid #fff; outline-offset:2px; }
    .seg { display:flex; background:rgba(118,118,128,.24); border-radius:9px; padding:2px; margin:8px 0 0; }
    .seg button { flex:1; border:0; background:none; color:#fff; font:inherit; font-size:13px; font-weight:600; height:30px; border-radius:7px; cursor:pointer; -webkit-tap-highlight-color:transparent; }
    .seg button.on { background:rgba(99,99,102,.9); box-shadow:0 3px 8px rgba(0,0,0,.12); }
    .tx { flex:1; min-width:0; font-size:15px; line-height:1.3; padding:8px 0; overflow-wrap:anywhere; }
    .tx small { display:block; font-size:12px; color:rgba(235,235,245,.6); margin-top:2px; }
    .tx b { font-weight:600; }
    textarea { width:100%; box-sizing:border-box; min-height:140px; resize:vertical; background:none; border:0; color:#fff; font:inherit; font-size:16px; line-height:1.35; padding:12px 14px; outline:none; }
    textarea::placeholder { color:rgba(235,235,245,.3); }
    .ki { margin:0; padding:12px 14px; font-size:14px; color:rgba(235,235,245,.75); line-height:1.35; }
    .gbtn { width:100%; height:46px; margin-top:12px; border:0; border-radius:14px; background:rgba(118,118,128,.16); color:#f56300; font:inherit; font-size:16px; font-weight:600; cursor:pointer; }
    .warn { display:flex; gap:10px; align-items:flex-start; margin:12px 0 0; padding:12px 14px; border-radius:14px; background:rgba(255,159,10,.16); color:#ffd60a; font-size:13.5px; line-height:1.35; }
    .warn ha-icon { --mdc-icon-size:20px; display:flex; flex:none; }
    .dat { flex:none; text-align:right; font-size:13px; color:rgba(235,235,245,.6); }
    .kbild { display:block; width:100%; border-radius:16px; cursor:zoom-in; background:rgba(118,118,128,.16); min-height:120px; object-fit:cover; max-height:220px; }
    .voll { overflow:auto; border-radius:16px; margin-top:6px; } .voll img { display:block; width:100%; }
    .zoom .voll img { width:200%; }
    .rot { color:#ff453a; }
    .kbox { margin-top:12px; display:flex; flex-direction:column; gap:12px; --ha-card-background:rgba(118,118,128,.14); --card-background-color:rgba(118,118,128,.14); --ha-card-box-shadow:none; --ha-card-border-width:0; --ha-card-border-radius:16px; }
    .kbox > div, .kombi { display:flex; flex-direction:column; gap:12px; }
    .seg.viel button { font-size:12px; padding:0 2px; }
    .sh > .kopf { position:sticky; top:0; z-index:5; margin:0 -16px; padding:0 16px 8px; background:rgba(30,30,34,.95); -webkit-backdrop-filter:blur(24px); backdrop-filter:blur(24px); }
    .kopf .top { padding:10px 0 6px; }
    .sprung { display:flex; gap:6px; overflow-x:auto; scrollbar-width:none; padding:2px 0 2px; -webkit-overflow-scrolling:touch; }
    .sprung::-webkit-scrollbar { display:none; }
    .sprung button { flex:none; border:0; font:inherit; font-size:12.5px; color:#cfe3ff; padding:6px 12px; border-radius:14px; background:linear-gradient(150deg,rgba(14,30,90,.75),rgba(8,12,44,.75)); box-shadow:inset 0 0 0 1px rgba(64,156,255,.38), 0 0 10px rgba(30,110,255,.15); cursor:pointer; white-space:nowrap; -webkit-tap-highlight-color:transparent; }
    .sprung button.on { background:linear-gradient(90deg,#3d8bff,#22d3ee 60%,#39e58c); color:#fff; font-weight:600; box-shadow:0 0 12px rgba(34,211,238,.45); }
    /* ---- v3.0 Vollbild-Seiten (wie iOS-Einstellungen) ---- */
    :host { --px: max(16px, calc((100vw - 760px) / 2)); }
    .dim { display:none; }
    .sh, .fo { left:0 !important; right:0 !important; top:0 !important; bottom:0 !important; width:auto !important; height:100% !important; max-height:none !important;
      border-radius:0 !important; padding:0 var(--px) calc(28px + env(safe-area-inset-bottom)) !important; opacity:1 !important;
      background:linear-gradient(170deg,#0a1140 0%,#130e4a 45%,#1c0e3e 100%) !important; box-shadow:none !important;
      transform:translateX(100%) !important; transition:transform .38s cubic-bezier(.2,.9,.25,1) !important; -webkit-backdrop-filter:none !important; backdrop-filter:none !important; }
    .fo { background:linear-gradient(170deg,#0c1446 0%,#160f50 60%,#1e1044 100%) !important; }
    .on .sh, .fo.auf { transform:none !important; }
    .gr { display:none !important; }
    .sh > .top, .fo > .top, .sh > .kopf { position:sticky; top:0; z-index:5; margin:0 calc(-1 * var(--px)) !important; padding:calc(env(safe-area-inset-top) + 8px) var(--px) 8px !important;
      background:#0b1244 !important; -webkit-backdrop-filter:none !important; backdrop-filter:none !important; box-shadow:0 .5px 0 rgba(64,156,255,.25); }
    .sh > .kopf > .top { padding:0 0 8px; }
    .top { min-height:40px; }
    .sh .top h2 { font-size:17px !important; font-weight:600; text-align:center; }
    .zur { flex:none; display:flex; align-items:center; gap:0; border:0; background:none; color:#22d3ee; font:inherit; font-size:16px; padding:6px 8px 6px 0; cursor:pointer; -webkit-tap-highlight-color:transparent; min-width:84px; }
    .zur ha-icon { --mdc-icon-size:26px; display:flex; margin-left:-6px; }
    .platz { flex:none; min-width:84px; display:flex; justify-content:flex-end; }
    .list, .fl { background:rgba(20,36,100,.42) !important; box-shadow:inset 0 0 0 1px rgba(64,156,255,.18); }
    .seg { background:rgba(20,36,100,.55) !important; }
    .seg button.on { background:linear-gradient(90deg,#3d8bff,#22d3ee) !important; }
    .kbox { --ha-card-background:rgba(20,36,100,.42); --card-background-color:rgba(20,36,100,.42); }
  `;

  // v3.12: Wort 'KI' in Titeln im ELMO-Verlauf
  const kiT = (t) => esc(t).replace(/\bKI\b/g, '<span class="ki">KI</span>');
  function rahmen(h, titel) {
    const host = document.createElement('div'), r = host.attachShadow({ mode: 'open' });
    r.innerHTML = `<style>${CSS}</style><div class="w"><div class="dim"></div><div class="sh" role="dialog" aria-label="${esc(titel)}"></div><div class="fo" role="dialog"></div></div>`;
    const wrap = r.querySelector('.w'), sh = r.querySelector('.sh'), fo = r.querySelector('.fo');
    const F = { host, r, wrap, sh, fo, beimZu: [] };
    F.zu = () => { window.dispatchEvent(new CustomEvent('warnkarte-fenster', { detail: { offen: false } })); host.style.pointerEvents = 'none'; wrap.classList.remove('drag'); sh.style.transform = ''; fo.classList.remove('auf'); wrap.classList.remove('on');
      F.beimZu.forEach((f) => f()); document.removeEventListener('keydown', esc1); setTimeout(() => host.remove(), 480); };
    const esc1 = (e) => { if (e.key === 'Escape') { if (fo.classList.contains('auf')) fo.classList.remove('auf'); else F.zu(); } };
    F.fehler = (e) => { const x = r.getElementById('ferr') && fo.classList.contains('auf') ? r.getElementById('ferr') : r.getElementById('err'); if (x) x.textContent = 'Fehler: ' + (e && e.message ? e.message : e); };
    let y0 = null, dy = 0;
    sh.addEventListener('touchstart', (e) => { if (true) { y0 = null; return; } /* Wischen schliesst nicht mehr */ y0 = e.touches[0].clientY; dy = 0; }, { passive: true });
    sh.addEventListener('touchmove', (e) => { if (y0 == null) return; dy = Math.max(0, e.touches[0].clientY - y0); if (dy > 4) { wrap.classList.add('drag'); sh.style.transform = `translateY(${dy}px)`; } }, { passive: true });
    sh.addEventListener('touchend', () => { if (y0 == null) return; y0 = null; wrap.classList.remove('drag'); if (dy > 110) F.zu(); else sh.style.transform = ''; });
    r.addEventListener('click', (e) => { if (e.target.closest('[data-zu]')) F.zu(); else if (e.target.closest('[data-fx]')) fo.classList.remove('auf'); });
    document.addEventListener('keydown', esc1);
    F.zeigen = () => { window.dispatchEvent(new CustomEvent('warnkarte-fenster', { detail: { offen: true } }));
      // im HA-Baum einhaengen: HA-Karten (Markdown, Diagramme) holen sich dort ihre Daten-Kontexte – ausserhalb bleiben sie leer
      const ha = document.querySelector('home-assistant'); (ha && ha.shadowRoot ? ha.shadowRoot : document.body).appendChild(host); requestAnimationFrame(() => requestAnimationFrame(() => wrap.classList.add('on'))); };
    F.zur = '<button class="zur" data-zu="1" aria-label="Zurück"><ha-icon icon="mdi:chevron-left"></ha-icon>Zurück</button>';
    F.kopf = (t, extra) => `<div class="top">${F.zur}<h2>${kiT(t)}</h2><span class="platz">${extra || ''}</span></div>`;
    F.fkopf = (t, rechts) => `<div class="gr"></div><div class="top"><button class="tb" data-fx="1">${rechts === false ? 'Zurück' : 'Abbrechen'}</button><h2>${esc(t)}</h2>${rechts === false ? '<span style="width:70px"></span>' : '<button class="tb y" data-fs="1">Sichern</button>'}</div>`;
    return F;
  }

  // ---------- KI-Anweisungen ----------
  const korrTeile = (it) => { const d = it.description || ''; const p = d.split(' · ').filter((x) => !/^key=/.test(x)); const ki = (p[0] || '').replace(/^KI:\s*/, ''); return { ki, ort: p.slice(1).join(' · ') }; };

  function kiFenster(h, opt) {
    opt = opt || {};
    const F = rahmen(h, 'Kamera-KI'), { r, sh, fo } = F;
    let tab = 'hinw', sort = false, busy = false, cur = null, trainBox = null;
    const zeichnen = () => {
      if (tab === 'train') {
        sh.innerHTML = F.kopf('KI · Training') + segHtml() + '<div class="kbox" id="tb"></div>';
        if (!trainBox) { trainBox = document.createElement('div'); karten(opt.training, trainBox); }
        r.getElementById('tb').appendChild(trainBox); return;
      }
      const H = store(HINW), K = store(KORR), L = tab === 'hinw' ? H.items : K.items, n = L.length;
      const seg = segHtml();
      let rows = '';
      if (tab === 'hinw') {
        rows = (sort ? '' : `<div class="row add" data-neu="1" tabindex="0"><span class="th"><ha-icon icon="mdi:plus"></ha-icon></span><span class="nm">Neuer Hinweis</span></div>`) +
          L.map((it, i) => `<div class="row" data-uid="${esc(it.uid)}" tabindex="0"><span class="th" style="background:rgba(10,132,255,.18);color:#0a84ff"><ha-icon icon="mdi:lightbulb-on-outline"></ha-icon></span><span class="tx">${esc(it.summary)}</span><button class="mv" data-hoch="${i}" ${i === 0 ? 'disabled' : ''} aria-label="nach oben"><ha-icon icon="mdi:chevron-up"></ha-icon></button><button class="mv" data-runter="${i}" ${i === n - 1 ? 'disabled' : ''} aria-label="nach unten"><ha-icon icon="mdi:chevron-down"></ha-icon></button></div>`).join('');
      } else {
        rows = L.slice().reverse().map((it) => { const t = korrTeile(it); return `<div class="row" data-uid="${esc(it.uid)}" tabindex="0"><span class="th" style="background:rgba(48,209,88,.16);color:#30d158"><ha-icon icon="mdi:check-decagram-outline"></ha-icon></span><span class="tx"><b>${esc(it.summary)}</b><small>KI sah: ${esc(t.ki)}${t.ort ? ' · ' + esc(t.ort) : ''}</small></span></div>`; }).join('');
      }
      const geladen = tab === 'hinw' ? H.geladen : K.geladen;
      const leer = !geladen ? '<div class="row"><span class="nm">wird geladen …</span></div>' : (!n && tab === 'korr' ? '<div class="row"><span class="nm">Keine Korrekturen</span></div>' : '');
      sh.innerHTML = F.kopf('KI · Training', tab === 'hinw' && n > 1 ? `<button class="tb y" data-sort="1">${sort ? 'Fertig' : 'Sortieren'}</button>` : '') + seg +
        `<div class="sec">${tab === 'hinw' ? 'Was die Kamera-KI über euer Grundstück wissen soll' : 'So hättest du es beschrieben – neueste oben'}</div>
        <div class="list${sort ? ' ed' : ''}">${rows}${leer}</div>
        <p class="hint">${tab === 'hinw' ? (sort ? 'Pfeile ändern die Reihenfolge' : 'Antippen zum Ändern. Die KI liest alle Hinweise bei jeder Meldung mit.') : 'Antippen zum Ändern, Löschen oder als festen Hinweis übernehmen.'}</p>
        ${tab === 'korr' && n ? '<button class="dbtn" data-alle="1">Alle Korrekturen löschen</button>' : ''}<p class="err" id="err"></p>`;
    };
    const segHtml = () => { const H = store(HINW), K = store(KORR); return `<div class="seg">${opt.training ? `<button class="${tab === 'train' ? 'on' : ''}" data-tab="train">Training</button>` : ''}<button class="${tab === 'hinw' ? 'on' : ''}" data-tab="hinw">Hinweise · ${H.items.length}</button><button class="${tab === 'korr' ? 'on' : ''}" data-tab="korr">Korrekturen · ${K.items.length}</button></div>`; };
    const formHinweis = (it) => {
      cur = it ? { uid: it.uid, t: it.summary } : { t: '' };
      fo.innerHTML = F.fkopf(it ? 'Hinweis ändern' : 'Neuer Hinweis') + `<div class="sec">Hinweis</div><div class="fl"><textarea id="ft" placeholder="z. B. Hinter dem Gartenhaus steht der Komposter – Personen dort sind meist wir.">${esc(cur.t)}</textarea></div>
        <p class="hint">Kurz und konkret: Ort, was dort normal ist, was ein Fehlalarm ist.</p>${it ? '<button class="dbtn" data-del="1">Hinweis löschen</button>' : ''}<p class="err" id="ferr"></p>`;
      fo.scrollTop = 0; fo.classList.add('auf'); fo.dataset.art = 'hinw';
    };
    const formKorr = (it) => {
      const t = korrTeile(it); cur = { uid: it.uid, t: it.summary, d: it.description || '' };
      fo.innerHTML = F.fkopf('Korrektur') + `<div class="sec">Richtige Beschreibung</div><div class="fl"><textarea id="ft" style="min-height:90px">${esc(cur.t)}</textarea></div>
        <div class="sec">Das hat die KI gesagt</div><div class="fl"><p class="ki">${esc(t.ki)}${t.ort ? '<br><small>' + esc(t.ort) + '</small>' : ''}</p></div>
        <button class="gbtn" data-uebern="1">Als festen Hinweis übernehmen</button><button class="dbtn" data-del="1">Korrektur löschen</button><p class="err" id="ferr"></p>`;
      fo.scrollTop = 0; fo.classList.add('auf'); fo.dataset.art = 'korr';
    };
    const sichern = async () => {
      if (busy) return; const txt = r.getElementById('ft').value.replace(/\s+/g, ' ').trim(); if (!txt) { r.getElementById('ft').focus(); return; }
      const id = fo.dataset.art === 'hinw' ? HINW : KORR; busy = true;
      try {
        if (cur.uid) await h.callService('todo', 'update_item', { entity_id: id, item: cur.uid, rename: txt });
        else await h.callService('todo', 'add_item', { entity_id: id, item: txt });
        await holen(h, id); busy = false; fo.classList.remove('auf'); zeichnen();
      } catch (e) { busy = false; F.fehler(e); }
    };
    const loeschen = async () => {
      const b = fo.querySelector('[data-del]'); if (busy || !cur || !cur.uid) return; if (!b.dataset.sicher) { b.dataset.sicher = '1'; b.textContent = 'Wirklich löschen?'; return; }
      const id = fo.dataset.art === 'hinw' ? HINW : KORR; busy = true;
      try { await h.callService('todo', 'remove_item', { entity_id: id, item: [cur.uid] }); await holen(h, id); busy = false; fo.classList.remove('auf'); zeichnen(); } catch (e) { busy = false; F.fehler(e); }
    };
    const uebernehmen = async () => {
      if (busy) return; const txt = r.getElementById('ft').value.replace(/\s+/g, ' ').trim(); if (!txt) return; busy = true;
      try { await h.callService('todo', 'add_item', { entity_id: HINW, item: txt }); await holen(h, HINW); busy = false; fo.classList.remove('auf'); tab = 'hinw'; zeichnen(); } catch (e) { busy = false; F.fehler(e); }
    };
    const verschieben = async (i, d) => {
      if (busy) return; const L = store(HINW).items, j = i + d; if (j < 0 || j >= L.length) return; busy = true;
      try { const m = { type: 'todo/item/move', entity_id: HINW, uid: L[i].uid }; const vor = d < 0 ? (j > 0 ? L[j - 1].uid : null) : L[j].uid; if (vor) m.previous_uid = vor;
        await h.callWS(m); await holen(h, HINW); busy = false; zeichnen(); } catch (e) { busy = false; F.fehler(e); }
    };
    const alleWeg = async (b) => {
      if (busy) return; if (!b.dataset.sicher) { b.dataset.sicher = '1'; b.textContent = `Wirklich alle ${store(KORR).items.length} löschen?`; return; } busy = true;
      try { await h.callService('todo', 'remove_item', { entity_id: KORR, item: store(KORR).items.map((x) => x.uid) }); await holen(h, KORR); busy = false; zeichnen(); } catch (e) { busy = false; F.fehler(e); }
    };
    r.addEventListener('click', (e) => {
      const t = e.target;
      const tb = t.closest('[data-tab]'); if (tb) { tab = tb.dataset.tab; sort = false; zeichnen(); return; }
      if (t.closest('[data-sort]')) { sort = !sort; zeichnen(); return; }
      const hb = t.closest('[data-hoch]'); if (hb) { verschieben(+hb.dataset.hoch, -1); return; }
      const rb = t.closest('[data-runter]'); if (rb) { verschieben(+rb.dataset.runter, 1); return; }
      if (t.closest('[data-neu]')) { formHinweis(null); return; }
      if (t.closest('[data-fs]')) { sichern(); return; }
      if (t.closest('[data-del]')) { loeschen(); return; }
      if (t.closest('[data-uebern]')) { uebernehmen(); return; }
      const al = t.closest('[data-alle]'); if (al) { alleWeg(al); return; }
      const row = t.closest('[data-uid]'); if (row && sh.contains(row) && !sort) {
        const L = store(tab === 'hinw' ? HINW : KORR).items, it = L.find((x) => x.uid === row.dataset.uid); if (!it) return;
        if (tab === 'hinw') formHinweis(it); else formKorr(it); }
    });
    const neu = () => { if (tab !== 'train') zeichnen(); };
    if (opt.tab) tab = opt.tab;
    [HINW, KORR].forEach((id) => { laden(h, id, neu); if (!store(id).geladen) holen(h, id).catch(F.fehler); });
    F.beimZu.push(() => { [HINW, KORR].forEach((id) => store(id).hoerer.delete(neu)); if (trainBox) LIVE.delete(trainBox); });
    zeichnen(); F.zeigen();
  }

  // ---------- Abfallkalender ----------
  // Termine kommen aus der Integration Waste Collection Schedule (Main-Kinzig-Kreis, Elm) – kein ICS mehr.
  const kalLesen = async (h) => { const v = new Date(); v.setHours(0, 0, 0, 0); const b = new Date(v); b.setFullYear(b.getFullYear() + 2);
    const L = await h.callApi('GET', `calendars/${KAL}?start=${encodeURIComponent(v.toISOString())}&end=${encodeURIComponent(b.toISOString())}`);
    const ds = [], arten = {}; (L || []).forEach((e) => { const d = (e.start && (e.start.date || e.start.dateTime)) || ''; const m = d.match(/^(\d{4})-(\d{2})-(\d{2})/); if (!m) return;
      ds.push(new Date(+m[1], +m[2] - 1, +m[3])); const s = String(e.summary || '').trim(); if (s) arten[s] = (arten[s] || 0) + 1; });
    ds.sort((x, y) => x - y); return { n: ds.length, von: ds[0], bis: ds[ds.length - 1], arten }; };
  const abruf = (h) => { const s = h.states[KAL_SENS], a = s && s.attributes && s.attributes.attribution; const m = a && String(a).match(/(\d{2})\/(\d{2})\/(\d{2}) (\d{2}):(\d{2})/);
    return m ? new Date(2000 + +m[3], +m[1] - 1, +m[2], +m[4], +m[5]) : null; };
  const dlang = (d) => d ? `${d.getDate()}.${d.getMonth() + 1}.${d.getFullYear()}` : '–';
  const zeit = (d) => d ? `${dlang(d)}, ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')} Uhr` : '–';

  function abfallFenster(h, opt) {
    const F = rahmen(h, 'Abfallkalender'), { r, sh } = F, fo = F.fo;
    const admin = !!(h.user && h.user.is_admin) && !!opt.bearbeiten;
    let akt = null, busy = false, ok = '';
    const zeichnen = () => {
      const st = akt ? (akt.n ? `${akt.n} Termine · ${dlang(akt.von)} bis ${dlang(akt.bis)}` : 'keine Termine gefunden') : 'wird geprüft …';
      const ab = abruf(h), abAlt = !ab || (Date.now() - ab) / 864e5 > 3;
      const alt = akt && (!akt.n || (akt.bis && (tag0(akt.bis) - tag0(new Date())) / 864e5 < 45));
      const ark = akt && akt.n ? Object.keys(akt.arten).map((k) => `${esc(k)} ${akt.arten[k]}`).join(' · ') : '';
      const zl = (ic, c, nm, sm) => `<div class="row"><span class="th" style="background:${c === 'y' ? 'rgba(255,159,10,.2);color:#ff9f0a' : c === 'b' ? 'rgba(10,132,255,.18);color:#0a84ff' : 'rgba(48,209,88,.16);color:#30d158'}"><ha-icon icon="${ic}"></ha-icon></span><span class="nm">${nm}<small>${sm}</small></span></div>`;
      sh.innerHTML = F.kopf('Abfallkalender') +
        (admin ? `<div class="sec">Termine (Integration)</div><div class="list">
          ${zl('mdi:cloud-sync-outline', 'b', 'Quelle', 'Abfall Elm · Main-Kinzig-Kreis')}
          ${zl(alt ? 'mdi:calendar-alert' : 'mdi:calendar-check', alt ? 'y' : 'g', 'Termine', st)}
          ${zl(abAlt ? 'mdi:update' : 'mdi:check-circle-outline', abAlt ? 'y' : 'g', 'Letzter Abruf', zeit(ab))}
        </div>
        ${ark ? `<p class="hint">${ark}</p>` : ''}
        ${alt ? '<p class="hint" style="color:#ff9f0a">Der Kreis hat noch keine weiteren Termine veröffentlicht – die Integration holt sie automatisch, sobald es sie gibt.</p>' : ''}
        <button class="gbtn" data-abruf="1">Jetzt abrufen</button>
        <p class="hint">${ok ? esc(ok) : 'Die Termine werden jede Nacht automatisch abgerufen.'}</p>` : '') +
        `<div class="sec">Kalender Elm (Foto)</div><img class="kbild" src="${esc(bildUrl(h))}" alt="Abfallkalender" data-voll="1">
        ${admin ? '<label class="gbtn" style="display:flex;align-items:center;justify-content:center;gap:8px" id="upl"><ha-icon icon="mdi:camera"></ha-icon><span>Kalender-Foto ersetzen</span><input type="file" accept="image/*" id="datei" style="display:none"></label>' : ''}
        <p class="hint">Foto antippen für die große Ansicht.</p><p class="err" id="err"></p>`;
      const dat = r.getElementById('datei'); if (dat) dat.addEventListener('change', hoch);
    };
    const laden0 = async () => { try { akt = await kalLesen(h); } catch (e) { akt = { n: 0, arten: {} }; } zeichnen(); };
    const abrufen = async () => {
      if (busy) return; busy = true; const b = r.querySelector('[data-abruf]'); b.textContent = 'wird abgerufen …';
      try { await h.callService('waste_collection_schedule', 'fetch_data', {}); await new Promise((x) => setTimeout(x, 2500));
        akt = await kalLesen(h); ICSZEIT = 0; busy = false; ok = 'Abgerufen – die Startseite zeigt die aktuellen Termine.'; zeichnen(); } catch (e) { b.textContent = 'Jetzt abrufen'; busy = false; F.fehler(e); }
    };
    const hoch = async (e) => { const f = e.target.files && e.target.files[0]; if (!f || busy) return; busy = true; const s = r.querySelector('#upl span'); s.textContent = 'wird geladen …';
      try { const u = await hochladen(h, f, 2400); await h.callService('input_text', 'set_value', { entity_id: BILD, value: u }); busy = false; setTimeout(zeichnen, 400); }
      catch (er) { busy = false; s.textContent = 'Kalender-Foto ersetzen'; F.fehler(er); } };
    r.addEventListener('click', (e) => {
      if (e.target.closest('[data-abruf]')) { abrufen(); return; }
      if (e.target.closest('[data-voll]')) { fo.innerHTML = F.fkopf('Kalender Elm', false) + `<div class="voll"><img src="${esc(bildUrl(h))}" alt="Abfallkalender" data-z="1"></div><p class="hint">Doppelt tippen zum Vergrößern.</p>`; fo.scrollTop = 0; fo.classList.add('auf'); }
    });
    r.addEventListener('dblclick', (e) => { if (e.target.closest('[data-z]')) fo.classList.toggle('zoom'); });
    zeichnen(); F.zeigen(); if (admin) laden0();
  }

  // ---------- Lovelace-Karten in Fenstern ----------
  const LIVE = new Set(); let HASS = null;
  let hassT = 0, hassW = null;
  const hassSetzen = (h) => { HASS = h; const jetzt = Date.now(); if (jetzt - hassT < 1500) { if (!hassW) hassW = setTimeout(() => { hassW = null; hassSetzen(HASS); }, 1600); return; } hassT = jetzt; LIVE.forEach((box) => box.querySelectorAll(':scope > *, :scope > .kombi > *').forEach((el) => { if (el.classList.contains('kombi')) return; try { el.hass = h; } catch (e) {} })); };
  const karten = (liste, box) => {
    LIVE.add(box);
    (async () => { const hp = window.loadCardHelpers ? await window.loadCardHelpers() : null;
      // Eingebaute Karten werden in HA nachgeladen und melden sich dann mit 'll-rebuild' – dann neu erzeugen.
      const mk = (c) => { let el;
        if (c && c.type === 'markdown') return mdKarte(c, box);
        // Kombi-Karten aufloesen: Kinder selbst erzeugen (Diagramme/Markdown laden sonst im Fenster nicht sauber)
        if (c && c.type === 'custom:kombi-karte-card') { const w = document.createElement('div'); w.className = 'kombi'; (c.cards || []).forEach((x) => w.appendChild(mk(x))); return w; }
        try { el = hp ? hp.createCardElement(c) : document.createElement(c.type && c.type.startsWith('custom:') ? c.type.slice(7) : 'hui-' + c.type + '-card'); if (!hp && el.setConfig) el.setConfig(c); }
        catch (e) { el = document.createElement('div'); el.textContent = 'Karte nicht ladbar: ' + (e.message || e); return el; }
        el.addEventListener('ll-rebuild', (ev) => { ev.stopPropagation(); const n = mk(c); el.replaceWith(n); }, { once: true });
        el.hass = HASS; return el; };
      for (const c of (liste || [])) box.appendChild(mk(c));
      // Diagramme (statistics-graph) zeichnen sich erst nach einer Groessenaenderung – kurz anstossen
      })();
  };
  // Markdown selbst darstellen (ha-markdown + render_template) – die HA-Markdown-Karte blieb im Fenster leer
  const mdKarte = (c, box) => {
    const card = document.createElement('ha-card'); card.style.cssText = 'display:block;padding:14px 16px;overflow:hidden';
    if (c.title) { const t = document.createElement('div'); t.textContent = c.title; t.style.cssText = 'font-size:18px;font-weight:600;margin:2px 0 8px'; card.appendChild(t); }
    const ziel = document.createElement('div'); ziel.className = 'mdz'; card.appendChild(ziel);
    const zeigen = async (txt) => {
      try { if (!customElements.get('ha-markdown')) { const hp = window.loadCardHelpers ? await window.loadCardHelpers() : null; if (hp) hp.createCardElement({ type: 'markdown', content: '' });
          await Promise.race([customElements.whenDefined('ha-markdown'), new Promise((r) => setTimeout(r, 6000))]); }
        if (customElements.get('ha-markdown')) { let md = ziel.firstElementChild; if (!md || md.tagName !== 'HA-MARKDOWN') { ziel.innerHTML = ''; md = document.createElement('ha-markdown'); md.breaks = true; ziel.appendChild(md); } md.content = txt; }
        else { ziel.style.whiteSpace = 'pre-wrap'; ziel.textContent = txt; diag('ha-markdown fehlt'); } } catch (e) { ziel.textContent = 'Fehler: ' + (e.message || e); diag('md ' + (e.message || e)); } };
    const txt = String(c.content || '');
    if (/\{\{|\{%/.test(txt) && HASS) {
      ziel.textContent = 'wird geladen …';
      HASS.connection.subscribeMessage((m) => { if (m && m.result != null) zeigen(String(m.result)); else if (m && m.error) zeigen('Template-Fehler: ' + m.error); },
        { type: 'render_template', template: txt, strict: false, report_errors: true })
        .then((u) => { (box._unsubs = box._unsubs || []).push(u); }).catch((e) => { zeigen('Template-Fehler: ' + (e.message || e.code || e)); });
    } else zeigen(txt);
    return card;
  };
  const diagGraph = (el) => { try { const sr = el.shadowRoot; const cb = sr && sr.querySelector('statistics-chart, ha-chart-base'); diag(`graph ${el.tagName} w=${el.offsetWidth} h=${el.offsetHeight} sr=${!!sr} chart=${cb ? cb.tagName + ' ' + cb.offsetWidth + 'x' + cb.offsetHeight : 'keins'} txt=${sr ? sr.textContent.trim().slice(0, 60) : ''}`); } catch (e) { diag('graph ' + e.message); } };
  // Diagnose in das HA-Systemprotokoll (nur fuer Fehlersuche)
  const diag = (msg) => { try { if (HASS) HASS.callService('system_log', 'write', { message: 'admin-fenster: ' + msg, level: 'warning', logger: 'admin_fenster' }); } catch (e) {} };

  // tabs: [{ name, karten: [...] }], start: Index
  // Sprungmarken: Ueberschriften und oberste Aufklapp-Titel im Inhalt (auch in Shadow-DOMs)
  const tiefSuchen = (root, out) => { if (!root) return out; root.querySelectorAll('*').forEach((el) => {
      if (/^H[1-3]$/.test(el.tagName) || (el.tagName === 'SUMMARY' && el.parentElement && !(el.parentElement.parentElement && el.parentElement.parentElement.closest('details')))) out.push(el);
      if (el.shadowRoot) tiefSuchen(el.shadowRoot, out); }); return out; };
  function kartenFenster(h, titel, tabs, start, extra, sprung) {
    const F = rahmen(h, titel), { r, sh } = F; let tab = start || 0; const boxen = {}; let marken = [];
    const sprungBauen = () => { const box = boxen[tab], sp = r.getElementById('sp'); if (!box || !sp) return false;
      marken = tiefSuchen(box, []).filter((el) => el.textContent.trim()).slice(0, 40);
      if (!marken.length) return false;
      sp.innerHTML = marken.map((el, i) => `<button data-sp="${i}">${esc(el.textContent.trim().replace(/\s+/g, ' ').slice(0, 42))}</button>`).join(''); sp.hidden = false; return true; };
    const springen = (i) => { const el = marken[i]; if (!el) return; const d = el.tagName === 'SUMMARY' ? el.parentElement : el.closest('details'); if (d && !d.open) d.open = true;
      const kopf = r.querySelector('.kopf'), off = kopf ? kopf.offsetHeight : 60;
      requestAnimationFrame(() => sh.scrollTo({ top: el.getBoundingClientRect().top - sh.getBoundingClientRect().top + sh.scrollTop - off - 10, behavior: 'smooth' }));
      [...r.querySelectorAll('[data-sp]')].forEach((b, j) => b.classList.toggle('on', j === i)); };
    const zeichnen = () => {
      sh.innerHTML = (sprung ? `<div class="kopf"><div class="top">${F.zur}<h2>${esc(titel)}</h2><span class="platz"></span></div><div class="sprung" id="sp" hidden></div></div>` : F.kopf(titel)) + (tabs.length > 1 ? `<div class="seg${tabs.length > 3 ? ' viel' : ''}">${tabs.map((t, i) => `<button class="${i === tab ? 'on' : ''}" data-kt="${i}">${esc(t.name)}</button>`).join('')}</div>` : '') + (extra || '') + '<div class="kbox" id="kb"></div>';
      if (!boxen[tab]) { boxen[tab] = document.createElement('div'); karten(tabs[tab].karten, boxen[tab]); }
      r.getElementById('kb').appendChild(boxen[tab]); sh.scrollTop = 0;
      if (sprung) { let n = 0; const versuch = () => { if (sprungBauen() || ++n > 20) return; setTimeout(versuch, 500); }; setTimeout(versuch, 300); }
    };
    r.addEventListener('click', (e) => { const b = e.target.closest('[data-kt]'); if (b) { tab = +b.dataset.kt; zeichnen(); return; }
      const sp = e.target.closest('[data-sp]'); if (sp) { springen(+sp.dataset.sp); return; }
      if (e.target.closest('[data-sensor]')) { const ev = new Event('hass-more-info', { bubbles: true, composed: true }); ev.detail = { entityId: 'sensor.wetter_dashboard_text' }; (document.querySelector('home-assistant') || document.body).dispatchEvent(ev); return; }
      const nb = e.target.closest('[data-neu]'); if (nb) { const hh = HASS || h; const vor = (hh.states['sensor.wetter_dashboard_text'] || {}).state || '';
        let info = nb.nextElementSibling; if (!info || !info.classList.contains('neuinfo')) { info = document.createElement('div'); info.className = 'neuinfo'; info.style.cssText = 'margin:8px 4px 0;font-size:13px;line-height:1.35;opacity:.85'; nb.after(info); }
        nb.disabled = true; nb.textContent = 'Neuer Satz wird gewürfelt …'; info.textContent = '';
        hh.callService('counter', 'increment', { entity_id: 'counter.wettertext_wurf' }).then(() => hh.callWS({ type: 'fire_event', event_type: 'wettertext_neu' })).then(() => new Promise((ok) => setTimeout(ok, 2000))).then(() => {
          const t = (HASS || h).states['sensor.wetter_dashboard_text'] || {}, a = t.attributes || {}, txt = t.state || '';
          info.innerHTML = `<b>${txt === vor ? 'Gleicher Text (Lage lässt kaum Varianten zu)' : 'Neuer Text'}</b> · Block ${esc(a.block || '–')} · ${txt.length}/255<br><span style="opacity:.8">${esc(txt)}</span>`;
          const wt = r.querySelector('[data-wt]'), wl = r.querySelector('[data-wl]'); if (wt) { wt.textContent = txt; wl.textContent = txt.length + '/255'; info.textContent = (txt === vor ? 'Gleicher Text (Lage lässt kaum Varianten zu)' : 'Neuer Text') + ' · Block ' + (a.block || '–'); }
          nb.textContent = 'Neu gewürfelt ✓'; }).catch(() => { nb.textContent = 'Fehlgeschlagen'; info.textContent = 'Event konnte nicht ausgelöst werden.'; })
          .finally(() => setTimeout(() => { nb.disabled = false; nb.textContent = 'Neuen Satz würfeln'; }, 2500)); } });
    F.beimZu.push(() => Object.values(boxen).forEach((b) => { LIVE.delete(b); (b._unsubs || []).forEach((u) => { try { u(); } catch (e) {} }); }));
    setTimeout(() => { const b = boxen[tab]; if (!b) return; const leer = [...b.querySelectorAll('.mdz')].filter((z) => { const m = z.firstElementChild; return !m || (m.shadowRoot ? !m.shadowRoot.textContent.trim() : !m.textContent.trim()); }).length; if (leer) diag(`${titel}/${tabs[tab].name}: ${leer} Markdown leer`); }, 5000);
    zeichnen(); F.zeigen(); return F;
  }

  const oeffnen = (h, art, opt) => { if (!h) return; opt = opt || {}; if (!HASS) HASS = h; if (art === 'ki') { if (h.user && h.user.is_admin) kiFenster(h, opt); } else if (art === 'abfall') abfallFenster(h, opt); };
  window.adminFenster = { oeffnen, hass: hassSetzen, kartenFenster };
  window.addEventListener('ll-custom', (e) => { const d = e.detail || {}; if (!d.admin_fenster) return;
    const ha = document.querySelector('home-assistant'); const h = ha && ha.hass; if (h) oeffnen(h, d.admin_fenster, { bearbeiten: !!d.bearbeiten }); });

  // Karte: aktuelles Kalender-Foto (fuer die bestehenden popup-cards)
  if (!customElements.get('abfall-kalender-bild')) customElements.define('abfall-kalender-bild', class extends HTMLElement {
    setConfig(c) { this._c = c || {}; } getCardSize() { return 6; }
    set hass(h) { const u = bildUrl(h); if (u === this._u) return; this._u = u;
      if (!this.shadowRoot) this.attachShadow({ mode: 'open' }).innerHTML = '<style>ha-card{overflow:hidden} img{display:block;width:100%}</style><ha-card><img alt="Abfallkalender"></ha-card>';
      this.shadowRoot.querySelector('img').src = u; }
  });

  // ---------- Admin-Portal-Karte ----------
  // { type: custom:admin-portal-card, status_karte: {...}, training: [...], kalibrierung: [...], nachschlagen: [{ name, icon, karten: [...] }] }
  const G = '#30d158', Y = '#ff9f0a', R = '#ff453a';
  const PCSS = `
    :host { display:block; container-type:inline-size; }
    .card { color:var(--primary-text-color); }
    /* v3.11: breite Ansicht (iPad) – Status volle Breite, Werkzeuge in einer Reihe, Nachschlagen darunter */
    @container (min-width:640px) {
      #gr { grid-template-columns:repeat(5,minmax(0,1fr)); }
      .tile { min-height:104px; }
    }
    .stat { border-radius:18px; background:linear-gradient(135deg,rgba(14,30,90,.55),rgba(8,14,48,.55)); border:1px solid rgba(64,156,255,.28); box-shadow:0 0 18px rgba(30,110,255,.18), inset 0 .5px 0 rgba(255,255,255,.18); overflow:hidden; -webkit-backdrop-filter:blur(18px); backdrop-filter:blur(18px); }
    .sh { display:flex; align-items:center; gap:12px; padding:12px 14px; cursor:pointer; -webkit-tap-highlight-color:transparent; }
    .dot { flex:none; width:30px; height:30px; border-radius:50%; display:flex; align-items:center; justify-content:center; }
    .dot ha-icon { --mdc-icon-size:18px; display:flex; }
    .sh .t { flex:1; min-width:0; font-size:15px; font-weight:600; } .sh .t small { display:block; font-weight:400; font-size:12.5px; opacity:.65; margin-top:1px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    .chev { opacity:.5; display:flex; transition:transform .25s; } .open .chev { transform:rotate(90deg); }
    .sb { display:none; } .open .sb { display:block; }
    .it { display:flex; align-items:center; gap:10px; padding:9px 14px; border-top:.5px solid rgba(127,127,127,.3); font-size:14px; cursor:pointer; }
    .it ha-icon { --mdc-icon-size:18px; display:flex; } .it span { flex:1; } .it em { font-style:normal; font-size:12.5px; opacity:.6; }
    .chips { border-top:.5px solid rgba(64,156,255,.22); padding:4px 8px 12px; }
    .grp { padding:12px 0 6px; } .grp + .grp { border-top:.5px solid rgba(64,156,255,.18); margin-top:6px; }
    .gt { font-size:12px; font-weight:700; letter-spacing:.12em; text-transform:uppercase; margin:0 6px 10px; background:linear-gradient(90deg,#3d8bff,#22d3ee,#39e58c); -webkit-background-clip:text; background-clip:text; color:transparent; width:max-content; }
    .ur { display:flex; flex-direction:column; gap:6px; margin-bottom:12px; } .ut { font-size:11px; letter-spacing:.08em; text-transform:uppercase; opacity:.55; text-align:center; }
    .chips .chiprow { overflow:visible !important; padding:0 6px !important; }
    .chips .chiprow > div { display:grid !important; grid-template-columns:repeat(auto-fit,minmax(98px,1fr)); gap:8px !important; width:100% !important; padding:0 !important; margin:0 !important; }
    .chips .chiprow > div > span { position:relative; display:flex !important; flex-direction:column; align-items:flex-start !important; justify-content:flex-start; gap:3px !important; height:66px; overflow:hidden; box-sizing:border-box;
      padding:10px 11px !important; border-radius:12px !important; white-space:normal !important; text-align:left; background:rgba(20,36,100,.5) !important; font-size:10.5px !important; line-height:1.2; }
    .chips .chiprow > div > span > span:nth-child(1):not(:only-child) { position:absolute; top:10px; right:10px; }
    .chips .chiprow > div > span > span:nth-child(2) { opacity:.7; }
    .chips .chiprow > div > span > span:nth-child(3) { font-size:13px; font-weight:700; overflow-wrap:anywhere; hyphens:auto; -webkit-hyphens:auto; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }
    .chips .chiprow > div > span > span:nth-child(2) { white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:100%; }
    .chips .chiprow > div > span > span:nth-child(2) { padding-right:12px; }
    .chips .chiprow > div > span > ha-icon { --mdc-icon-size:20px !important; margin-bottom:auto; }
    /* Bausteine: klein, dezent, eckig */
    /* v3.24: Bausteine in EINER Zeile (waagerecht scrollbar) – vorher Umbruch, jede neue Bausteinzahl liess alles darunter springen */
    .chips .chiprow:has(> div > span > ha-icon) { overflow-x:auto !important; overflow-y:hidden !important; scrollbar-width:none; }
    .chips .chiprow > div:has(> span > ha-icon) { display:flex !important; flex-wrap:nowrap !important; justify-content:flex-start; gap:6px !important; width:max-content !important; min-width:100%; }
    .chips .chiprow > div > span:has(> ha-icon) { flex-direction:row !important; align-items:center !important; min-height:0 !important; height:auto !important; flex:none; white-space:nowrap !important; gap:5px !important; padding:5px 8px !important; border-radius:7px !important;
      font-size:11px !important; background:rgba(20,36,100,.28) !important; opacity:.85; border-color:rgba(127,160,255,.22) !important; }
    .chips .chiprow > div > span:has(> ha-icon) > ha-icon { --mdc-icon-size:13px !important; margin:0 !important; }
    .lbl { font-size:11px; letter-spacing:.12em; text-transform:uppercase; margin:20px 6px 8px; font-weight:600; background:linear-gradient(90deg,#3d8bff,#22d3ee,#39e58c); -webkit-background-clip:text; background-clip:text; color:transparent; width:max-content; }
    .grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(150px,1fr)); gap:10px; }
    .tile { position:relative; border-radius:18px; padding:13px; background:linear-gradient(150deg,rgba(14,30,90,.6),rgba(8,12,44,.6)); border:1px solid color-mix(in srgb, var(--c) 38%, transparent); box-shadow:0 0 16px color-mix(in srgb, var(--c) 18%, transparent), inset 0 .5px 0 rgba(255,255,255,.16); -webkit-backdrop-filter:blur(18px); backdrop-filter:blur(18px); cursor:pointer; min-height:92px; display:flex; flex-direction:column; justify-content:space-between; transition:transform .12s; -webkit-tap-highlight-color:transparent; }
    .tile:active { transform:scale(.97); }
    .tile.ruht { border-color:rgba(255,255,255,.1); box-shadow:inset 0 .5px 0 rgba(255,255,255,.1); } .tile.ruht .ic, .tile.ruht .n, .tile.ruht .s { filter:grayscale(1); opacity:.45; }
    .sz { position:absolute; top:12px; right:10px; font-size:11px; line-height:16px; padding:0 7px; border-radius:8px; color:rgba(255,255,255,.6); background:rgba(118,118,128,.24); white-space:nowrap; }
    .ic { width:34px; height:34px; border-radius:10px; display:flex; align-items:center; justify-content:center; background:color-mix(in srgb, var(--c) 20%, transparent); color:var(--c); box-shadow:0 0 12px color-mix(in srgb, var(--c) 35%, transparent); } .ic ha-icon { --mdc-icon-size:20px; display:flex; }
    .ki { background:linear-gradient(90deg,#2196f3,#1565c0,#30d158,#00e5ff); -webkit-background-clip:text; background-clip:text; color:transparent; -webkit-text-fill-color:transparent; }
    .n { font-size:15px; font-weight:600; margin-top:10px; line-height:1.2; } .s { font-size:12px; opacity:.65; margin-top:2px; line-height:1.25; height:2.5em; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; } .s.w { color:#ffb340; opacity:1; }
    .pt { position:absolute; top:12px; right:12px; width:9px; height:9px; border-radius:50%; background:#ffb340; box-shadow:0 0 10px #ff9f0a; }
    .docs { display:grid; grid-template-columns:repeat(5,minmax(0,1fr)); gap:8px; }
    .doc { border-radius:14px; padding:10px 2px 9px; background:rgba(10,22,70,.5); border:1px solid rgba(34,211,238,.22); -webkit-backdrop-filter:blur(18px); backdrop-filter:blur(18px); text-align:center; cursor:pointer; -webkit-tap-highlight-color:transparent; }
    .doc ha-icon { --mdc-icon-size:20px; color:#22d3ee; display:flex; justify-content:center; } .doc span { font-size:11.5px; display:block; margin-top:4px; line-height:1.15; opacity:.85; }
  `;
  const alterMin = (s) => s ? (Date.now() - Date.parse(s.last_updated || s.last_changed)) / 60000 : Infinity;
  const fmtMin = (m) => !isFinite(m) ? '–' : m < 60 ? Math.round(m) + ' min' : m < 1440 ? Math.round(m / 60) + ' h' : Math.round(m / 1440) + ' Tage';
  const schlecht = (s) => !s || s.state === 'unavailable' || s.state === 'unknown';
  let ICSINFO = null, ICSZEIT = 0, ANL = null, ANLZEIT = 0;
  const icsHolen = async (h) => { if (Date.now() - ICSZEIT < 30 * 60000) return; ICSZEIT = Date.now();
    try { ICSINFO = await kalLesen(h); } catch (e) {} };
  const anlHolen = async (h) => { if (Date.now() - ANLZEIT < 10 * 60000) return; ANLZEIT = Date.now();
    try { const r = await h.callWS({ type: 'todo/item/list', entity_id: 'todo.elmo_anlasse' }); const L = (r.items || []).filter((i) => i.status !== 'completed');
      const liste = L.map((i) => { let d = {}; try { d = JSON.parse(i.description || '{}') || {}; } catch (e) {} return { n: i.summary, key: d.key, an: d.an !== false, von: d.von, bis: d.bis }; });
      ANL = { n: L.length, an: liste.filter((x) => x.an).length, liste }; } catch (e) {} };

  // Kamera-KI: Meldungen aus todo.kamera_ki (Titel 'Ort|Unixzeit')
  let KI = null, KIZEIT = 0;
  const kiHolen = async (h) => { if (Date.now() - KIZEIT < 5 * 60000) return; KIZEIT = Date.now();
    try { const r = await h.callWS({ type: 'todo/item/list', entity_id: 'todo.kamera_ki' }); const ts = (r.items || []).map((i) => +String(i.summary || '').split('|')[1] || 0).filter(Boolean);
      const jetzt = Date.now() / 1000; KI = { letzte: ts.length ? Math.max(...ts) * 1000 : 0, tag: ts.filter((t) => jetzt - t < 86400).length }; } catch (e) {} };
  // ELMO-Anlaesse: Zeitfenster wie in der Karte (eigene Zeitraeume haben Vorrang)
  const ostern = (y) => { const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), hh = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - hh - k) % 7, m = Math.floor((a + 11 * hh + 22 * l) / 451), mo = Math.floor((hh + l - 7 * m + 114) / 31), da = ((hh + l - 7 * m + 114) % 31) + 1; return new Date(y, mo - 1, da); };
  const advent1 = (y) => { const d = new Date(y, 11, 24); d.setDate(24 - d.getDay() - 21); return d; };
  const D = (y, m, d, h = 0) => new Date(y, m - 1, d, h);
  const FENSTER = { nikolaus: (y) => [D(y, 12, 6), D(y, 12, 7, 9)], weihnachtsbaum: (y) => [advent1(y), D(y, 12, 26, 23)], santa: (y) => [D(y, 12, 24), D(y, 12, 25, 9)],
    feuerwerk: (y) => [D(y, 12, 31, 18), D(y + 1, 1, 2, 9)], halloween: (y) => [D(y, 10, 31, 17), D(y, 11, 1, 9)],
    hase: (y) => { const o = ostern(y); return [new Date(o.getFullYear(), o.getMonth(), o.getDate() - 2), new Date(o.getFullYear(), o.getMonth(), o.getDate() + 1, 23)]; }, herzfeuerwerk: (y) => [D(y, 8, 17), D(y, 8, 17, 23)] };
  const anlStand = () => { if (!ANL || !ANL.liste) return null; const jetzt = new Date(), y = jetzt.getFullYear(); const laeuft = [], kommt = [];
    ANL.liste.forEach((a) => { if (!a.an) return; let fx = FENSTER[a.key];
      if (a.von && a.bis) { const [vm, vd] = a.von.split('-').map(Number), [bm, bd] = a.bis.split('-').map(Number); fx = (yy) => { const v = D(yy, vm, vd), b = D(yy + ((bm < vm || (bm === vm && bd < vd)) ? 1 : 0), bm, bd, 23); return [v, b]; }; }
      if (!fx) return; [y - 1, y, y + 1].forEach((yy) => { const [v, b] = fx(yy); if (jetzt >= v && jetzt <= b) laeuft.push(a.n); else if (v > jetzt) kommt.push([v, a.n]); }); });
    kommt.sort((p, q) => p[0] - q[0]); return { laeuft: [...new Set(laeuft)], naechst: kommt[0] || null }; };

  // v3.16: Kachel 'Niederschlagsart' - Untertitel jetzt/Lage
  const nwText = (S) => { const a = (S['sensor.niederschlagsart'] || {}).state || '–', e = (S['binary_sensor.eisregen_lage'] || {}).state === 'on', sn = (S['binary_sensor.niederschlagsart_schnee'] || {}).state === 'on';
    return `Jetzt ${a} · Lage ${e ? 'Eisregen' : sn ? 'Schnee' : 'Regen'}`; };
  // v3.19: Radar-Untertitel live (Verschiebung aus niederschlag-warum-card, die das Wettermodell selbst holt)
  const raText = (h) => { const W_ = window.wetterWarum; if (!W_) return 'Schneefallgrenze Modell · Elm'; const d = W_.verschoben(h); return d == null ? 'Schneefallgrenze Modell · Elm' : d === 0 ? 'Modell passt zu Elm' : 'verschoben ' + (d > 0 ? '+' : '−') + Math.abs(Math.round(d / 10) * 10) + ' m'; };
  const hbText = (S) => { const d = (S['sensor.schneedecke'] || {}).state, an = ['angezuckert', 'geschlossen'].includes(d) || (S['binary_sensor.schneefall_kamera'] || {}).state === 'on' || (S['input_boolean.schnee_hausbild'] || {}).state === 'on';
    return an ? 'Schneebild aktiv' : 'kein Schneebild'; };
  // ---------- v3.24 Anstehend: Durchsehen / Bestaetigen / Schalten aus allen Karten gesammelt ----------
  // Gesehen/Spaeter/erledigt je Benutzer in den HA-Benutzerdaten (frontend user data 'admin_anstehend') – geraeteuebergreifend, kein Helfer noetig.
  // Herkunftszeile (›) oeffnet die Originalkarte; was dort erledigt wird, verschwindet auch hier (gleiche Helfer/Listen).
  // Kein Springen: alles wird per morph() nur dort geaendert, wo sich wirklich etwas geaendert hat (ha-icon bleibt erhalten).
  const morphKinder = (a, b) => {
    const an = [...a.childNodes], bn = [...b.childNodes];
    const keyed = bn.length && bn.every((n) => n.nodeType === 1 && n.dataset && n.dataset.k);
    if (keyed) {
      const map = new Map(); an.forEach((n) => { if (n.nodeType === 1 && n.dataset && n.dataset.k) map.set(n.dataset.k, n); });
      bn.forEach((y, i) => { let x = map.get(y.dataset.k);
        if (x && x.nodeName === y.nodeName) { map.delete(y.dataset.k); morphEl(x, y); } else x = y.cloneNode(true);
        const ref = a.childNodes[i] || null; if (ref !== x) a.insertBefore(x, ref); });
      while (a.childNodes.length > bn.length) a.removeChild(a.lastChild);
      return; }
    for (let i = 0; i < bn.length; i++) { const x = a.childNodes[i], y = bn[i];
      if (!x) { a.appendChild(y.cloneNode(true)); continue; }
      if (x.nodeType !== y.nodeType || x.nodeName !== y.nodeName || (x.nodeType === 1 && (x.dataset.k || '') !== (y.dataset.k || ''))) { a.replaceChild(y.cloneNode(true), x); continue; }
      if (x.nodeType !== 1) { if (x.nodeValue !== y.nodeValue) x.nodeValue = y.nodeValue; continue; }
      morphEl(x, y); }
    while (a.childNodes.length > bn.length) a.removeChild(a.lastChild);
  };
  const morphEl = (x, y) => {
    for (const at of [...x.attributes]) if (!y.hasAttribute(at.name)) x.removeAttribute(at.name);
    for (const at of [...y.attributes]) if (x.getAttribute(at.name) !== at.value) x.setAttribute(at.name, at.value);
    if (x.tagName === 'HA-ICON' || x.hasAttribute('data-fest')) return;
    morphKinder(x, y);
  };
  const morph = (ziel, html) => { const t = document.createElement('template'); t.innerHTML = html; morphKinder(ziel, t.content); };

  const AN = { u: null, uAbo: false, sp: null, spK: '', spT: 0, nwK: new Set(), nwT: 0, lp: null, lpK: '', hoerer: new Set(), weg: new Set(), lv: null };
  const anMelden = () => AN.hoerer.forEach((f) => { try { f(); } catch (e) {} });
  // v3.27: Vorschaubilder aus /media/sonnen_cam (Stellplatz, Wetter-Kamera) – signierte URL 1 h, nach 50 Min. neu holen
  const ANBILD = {};
  const anBildUrl = (h, datei) => { const b = ANBILD[datei], jetzt = Date.now();
    if (b && (b.u === null || jetzt - b.t < 3000e3)) return b.u; if (b && b.u === '') return '';
    ANBILD[datei] = { u: b && b.u ? b.u : '', t: jetzt };
    h.callWS({ type: 'media_source/resolve_media', media_content_id: 'media-source://media_source/local/' + datei + '.jpg', expires: 3600 })
      .then((r) => { const u = h.hassUrl ? h.hassUrl(r.url) : r.url, im = new Image(); // v3.28: erst anzeigen, wenn das Bild wirklich da ist
        im.onload = () => { ANBILD[datei] = { u, t: Date.now() }; anMelden(); }; im.onerror = () => { ANBILD[datei] = { u: null, t: Date.now() }; anMelden(); }; im.src = u; })
      .catch(() => { ANBILD[datei] = { u: null, t: Date.now() }; anMelden(); });
    return ANBILD[datei].u; };
  const anUser = (h) => { if (AN.uAbo) return; AN.uAbo = true;
    h.connection.subscribeMessage((m) => { AN.u = (m && m.value) || {}; anMelden(); }, { type: 'frontend/subscribe_user_data', key: 'admin_anstehend' })
      .catch(() => h.callWS({ type: 'frontend/get_user_data', key: 'admin_anstehend' }).then((r) => { AN.u = (r && r.value) || {}; anMelden(); }).catch(() => { AN.u = {}; anMelden(); })); };
  const heuteStr = () => new Date().toDateString();
  const anSetzen = (h, f) => { const u = AN.u = Object.assign({}, AN.u || {}); f(u);
    u.erl = (u.erl || []).filter((x) => new Date(x.t).toDateString() === heuteStr()).slice(0, 20);
    const jetzt = Date.now(); u.spaeter = Object.fromEntries(Object.entries(u.spaeter || {}).filter(([, t]) => t > jetzt));
    h.callWS({ type: 'frontend/set_user_data', key: 'admin_anstehend', value: u }).catch(() => {}); anMelden(); };
  const erledigt = (u, n) => { u.erl = [{ n, t: Date.now() }].concat(u.erl || []); };
  const morgenFrueh = () => { const d = new Date(); d.setDate(d.getDate() + 1); d.setHours(6, 0, 0, 0); return +d; };
  const hm2 = (d) => String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  const zeitTxt = (d) => { if (!d || isNaN(d)) return ''; const n = Math.round((tag0(new Date()) - tag0(d)) / 864e5); return (n === 0 ? '' : n === 1 ? 'gestern ' : WT[d.getDay()] + ' ') + hm2(d); };

  // Enyaq-Stellplatz: Pruefungen aus dem Logbuch (Funktionen aus kamera-ki-training-card / window.kiStellplatz)
  const spLaden = async (h, zwingen) => { const s = h.states['input_select.enyaq_hof_kamera']; if (!s || !window.kiStellplatz) return;
    const k = s.last_updated; if (!zwingen && k === AN.spK && Date.now() - AN.spT < 120000) return; AN.spK = k; AN.spT = Date.now();
    try { AN.sp = await window.kiStellplatz.laden(h, 'input_select.enyaq_hof_kamera', 2); } catch (e) { AN.sp = AN.sp || []; } anMelden(); };
  // v3.25: Korrekturen von Wetter-Kamera-Checks aus dem Logbuch (auch aeltere Checks, die das Skript nicht mehr umschreibt)
  const nwLaden = async (h, zwingen) => { if (!zwingen && Date.now() - AN.nwT < 120000) return; AN.nwT = Date.now();
    try { const ev = await h.callWS({ type: 'logbook/get_events', start_time: new Date(Date.now() - 864e5).toISOString(), entity_ids: ['input_text.niederschlag_kamera'] });
      const K = new Set(); (ev || []).forEach((e) => { if (!e.message) return; try { const j = JSON.parse(e.message); if (j && j.id) K.add(j.id); } catch (x) {} });
      AN.nwK = K; } catch (e) {} anMelden(); };
  const nachFenster = (h) => { spLaden(h, true); nwLaden(h, true); };
  // Zirkulation: vorheriger Lernplan aus dem Verlauf
  const lpLaden = async (h) => { const g = h.states['input_datetime.zirkulation_zuletzt_gelernt'], p = h.states['input_text.zirkulation_lernplan']; if (!g || !p) return;
    const k = g.state + '|' + p.state; if (k === AN.lpK) return; AN.lpK = k;
    let vor = null;
    try { const r = await h.callWS({ type: 'history/history_during_period', start_time: new Date(Date.now() - 10 * 864e5).toISOString(), entity_ids: ['input_text.zirkulation_lernplan'], minimal_response: true, no_attributes: true, significant_changes_only: false });
      const L = (r['input_text.zirkulation_lernplan'] || []).map((x) => x.s).filter((s) => s && s.length === 168);
      for (let i = L.length - 1; i >= 0; i--) if (L[i] !== p.state) { vor = L[i]; break; } } catch (e) {}
    AN.lp = { neu: p.state, vor, gelernt: g.state }; anMelden(); };
  const lpDiff = (vor, neu) => { const TG = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'], tage = new Set(); let an = 0, tz = 0, n = 0;
    for (let i = 0; i < 168; i++) { if (vor[i] === neu[i]) continue; n++; tage.add(Math.floor(i / 24)); an += (neu[i] === 'a') - (vor[i] === 'a'); tz += (neu[i] === 't') - (vor[i] === 't'); }
    if (n < 3) return null; // Kleinkram (1–2 Stunden) nicht melden
    const f = (x, w) => x ? (x > 0 ? '+' : '−') + Math.abs(x) + ' Std. ' + w : '';
    return [[...tage].sort().map((i) => TG[i]).join(', ') + ' geändert', f(an, 'an'), f(tz, 'ab und zu')].filter(Boolean).join(' · '); };
  // Lernplan-Karte (Zeile im Uebersicht-Dashboard) fuer das Fenster suchen
  const lpKarte = async (h) => { if (AN.lv) return AN.lv;
    try { const c = await h.callWS({ type: 'lovelace/config', url_path: null }); let fund = null;
      const such = (o) => { if (fund || !o || typeof o !== 'object') return; if (Array.isArray(o)) { o.forEach(such); return; }
        if (o.type === 'entities' && JSON.stringify(o.entities || []).includes('zirkulation_lernplan')) { fund = o; return; } Object.values(o).forEach(such); };
      such(c); AN.lv = fund; } catch (e) {} return AN.lv; };

  const NART = { Regen: ['mdi:weather-pouring', '#0a84ff'], Schnee: ['mdi:weather-snowy', '#bf5af2'], Schneeregen: ['mdi:weather-snowy-rainy', '#bf5af2'], Eisregen: ['mdi:weather-hail', '#ff453a'] };
  const nwLesen = (S) => { const p = String((S['input_text.niederschlag_kamera'] || {}).state || '').split('|'); return { t: Date.parse(p[0]) || 0, art: p[1] || '', conf: p[2] || '', decke: p[3] || 'keine', id: p[5] || '', txt: p[7] || '' }; };

  const anListe = (h) => {
    const S = h.states, u = AN.u || {}, sp = u.spaeter || {}, jetzt = Date.now(), L = [];
    // Durchsehen: Wetter-Kamera-Check (nur wenn er etwas aussagt: Niederschlag oder Schneedecke)
    const nw = nwLesen(S);
    { const istArt = !!NART[nw.art], decke = ['angezuckert', 'geschlossen'].includes(nw.decke), k = 'nw:' + nw.art + '|' + nw.decke;
      // v3.25: schon korrigiert (in der Wetter-Kamera-Karte oder hier) oder als 'Passt' markiert -> weg
      const korrigiert = /^von Martin korrigiert/.test(nw.txt) || AN.nwK.has(nw.id) || (nw.id && u.nwId === nw.id);
      if (nw.t && jetzt - nw.t < 6 * 3600e3 && (istArt || decke) && u.nw !== k && !korrigiert) {
        const [ic, c] = NART[nw.art] || ['mdi:snowflake', '#bf5af2'];
        L.push({ k, g: 'durch', ic, c, q: 'KI · Wetter-Kamera', qi: 'mdi:camera-iris', z: new Date(nw.t), go: 'nw',
          n: (istArt ? nw.art : 'kein Niederschlag') + (decke ? ' · Schneedecke ' + nw.decke : ''), s: nw.txt + (nw.conf ? ' · Sicherheit ' + nw.conf + ' %' : ''),
          b: [['Passt', 'gr', 'nw-ok'], ['Korrigieren', 'ed', 'nw-korr']], nk: k, nid: nw.id, bild: nw.id ? anBildUrl(h, 'sonnen_cam/' + nw.id + '_hof') : null }); } }
    // v3.26 Durchsehen: kleine Regenmesser-Kippung (<= 0,35 mm) – als Tau-/Schmelzwasser aussortiert oder als Regen gezaehlt
    { const fl = S['input_boolean.regen_tau_artefakt'], gr = String((S['input_text.regen_tau_artefakt_grund'] || {}).state || ''), rr = parseFloat((S['sensor.gw1100a_v2_2_5_daily_rain_rate'] || {}).state);
      const m = gr.match(/^(\d\d):(\d\d) · /), tau = !!fl && fl.state === 'on', gez = /Regen gezählt/.test(gr);
      if (fl && m && ((tau && !gez) || (!tau && gez && rr > 0 && rr <= 0.35))) {
        const k = 'rg:' + heuteStr() + '|' + m[0].slice(0, 5) + '|' + (tau ? 't' : 'r');
        if (u.rg !== k) { const z = new Date(); z.setHours(+m[1], +m[2], 0, 0);
          const mm = String((gr.match(/· (-?[0-9.]+) mm/) || [])[1] || '').replace('.', ','), schm = /Schnee schmilzt/.test(gr), reif = /Reif taut ab/.test(gr);
          const det = gr.split(' · ').filter((y) => /^(rF|Spreizung|Tmin|Wind) /.test(y)).join(' · ').replace(/(\d)\.(\d)/g, '$1,$2');
          L.push({ k, g: 'durch', ic: tau ? 'mdi:snowflake-melt' : 'mdi:weather-rainy', c: tau ? '#8e8e93' : '#0a84ff', q: 'Wetterstation · Regen je Stunde', qi: 'mdi:weather-rainy', z, go: 'rg',
            n: mm + ' mm als ' + (tau ? (schm ? 'Schmelzwasser' : 'Tauwasser') + ' gewertet' : 'Regen gezählt'),
            s: tau ? (schm ? 'Schnee schmilzt im Trichter' : reif ? 'Reif taut in der Sonne ab' : det) : 'einzelne Kippung · ' + det,
            b: [['Passt', 'gr', 'rg-ok'], [tau ? 'War Regen' : 'War Tauwasser', 'ed', tau ? 'rg-regen' : 'rg-tau']], rk: k }); } } }
    // v3.28: Standbild je Clip von script.kamera_ki_auswerten (/media/kamera_ki/bild_<hof|garten>_<Tag%2>_<HHMM>.jpg, seit 12.12.2026)
    const clipBild = (h, x) => { const d = new Date(x.ts * 1000), z = (n) => String(n).padStart(2, '0'); const cam = /garten/i.test(x.cam) ? 'garten' : 'hof';
      return x.ts ? anBildUrl(h, 'kamera_ki/bild_' + cam + '_' + (Math.floor(x.ts / 86400) % 2) + '_' + z(d.getHours()) + z(d.getMinutes())) : null; };
    // v3.30: KI-Clips einzeln untereinander mit Bild – nur wenn wirklich etwas zu tun ist (KI hat nichts erkannt / unklar / leer)
    { const it = (T['todo.kamera_ki'] && T['todo.kamera_ki'].items) || [], korr = (T[KORR] && T[KORR].items) || [], ok = new Set(u.clipsOk || []);
      const ab = jetzt / 1000 - 2 * 86400; // v3.31: alter Gesehen-Stempel (u.clips) gilt hier nicht mehr – nur 'Passt'/'Korrigieren' je Clip
      const unklar = (t) => { t = String(t || '').trim(); return !t || /nichts eindeutig|nichts (zu )?erkenn|nicht erkennbar|unklar|unbekannt|nicht beurteilbar|bild unbrauchbar|kein(e)? beschreibung/i.test(t); };
      it.map((i) => { const p = String(i.summary || '').split('|'); return { s: i.summary, cam: p[0], ts: +p[1] || 0, txt: String(i.description || '').trim() }; })
        .filter((x) => x.ts > ab && !/^✓/.test(x.txt) && unklar(x.txt) && !ok.has(x.s) && !korr.some((k) => String(k.description || '').indexOf('key=' + x.s) >= 0))
        .sort((a, b) => b.ts - a.ts).slice(0, 8)
        .forEach((x) => L.push({ k: 'clip:' + x.s, g: 'durch', ic: 'mdi:cctv', c: '#ffd60a', q: 'KI · Training · ' + x.cam, qi: 'mdi:cctv', z: new Date(x.ts * 1000), go: 'clips',
          n: x.txt ? 'KI hat nichts erkannt' : 'Clip ohne Beschreibung', s: x.txt ? '„' + x.txt + '“ – was ist zu sehen?' : '', b: [['Passt', 'gr', 'clip-ok'], ['Korrigieren', 'ed', 'clip-korr']], cs: x.s, ts: x.ts, bild: clipBild(h, x) })); }
    // Bestaetigen: Enyaq-Stellplatz (unbewertete Pruefung der letzten 24 h)
    // v3.28: nur noch, wenn die KI unter 90 % sicher war oder nachkontrolliert hat (sonst fast immer richtig); schon bewertete merkt sich AN.spBew
    { const SL = AN.sp || [], bew = AN.spBew || (AN.spBew = new Set()), offen = SL.filter((y) => !y.u && !bew.has(y.d) && y.r !== 'unsicher' && jetzt - y.t < 864e5 && ((+y.s || 0) < 90 || y.v > 1)), x = offen[0];
      if (x && !(sp['sp:' + x.d] > jetzt)) {
        L.push({ k: 'sp:' + x.d, g: 'best', ic: 'mdi:car-electric', c: 'rgb(64,200,224)', q: 'KI · Stellplatz', qi: 'mdi:car-search', z: x.t, go: 'sp',
          n: (x.r === 'da' ? 'Enyaq steht da' : 'Platz leer') + ' – stimmt das?',
          s: [[x.p, x.a === 'da' ? 'heim' : x.a === 'weg' ? 'weg' : ''].filter(Boolean).join(' '), x.v > 1 ? 'Nachkontrolle' : '', 'KI ' + x.s + ' %', offen.length > 1 ? (offen.length - 1) + ' weitere offen' : ''].filter(Boolean).join(' · '),
          b: [['Stimmt', 'ok', 'sp-ok'], ['Falsch', 'no', 'sp-falsch'], ['Später', 'sp', 'sp-spaeter']], x, bild: x.d ? anBildUrl(h, 'sonnen_cam/' + x.d) : null }); } }
    // Bestaetigen: neuer Zirkulations-Lernplan
    { const lp = AN.lp, m = S['input_boolean.zirkulation_lernmodus'];
      if (lp && lp.vor && m && m.state === 'on' && u.lp !== lp.neu) { const d = lpDiff(lp.vor, lp.neu);
        if (d) L.push({ k: 'lp:' + lp.gelernt, g: 'best', ic: 'mdi:water-sync', c: G, q: 'Zirkulation · Lernplan', qi: 'mdi:heating-coil', z: new Date(lp.gelernt.replace(' ', 'T')), go: 'lp',
          n: 'Neuer Lernplan', s: d + ' · Fixzeiten bleiben', b: [['Passt', 'ok', 'lp-ok']], lp: lp.neu }); } }
    // Schalten: Niederschlag-Meldung aktiv
    { const m = S['input_select.niederschlag_meldung'];
      if (m && NART[m.state]) { const zt = String((S['input_datetime.niederschlag_meldung_zeit'] || {}).state || ''), k = 'm:' + m.state + '|' + zt;
        const t = Date.parse(zt.replace(' ', 'T')), [ic, c] = NART[m.state];
        // v3.25: nur wenn die Kamera seit der Meldung etwas anderes sieht – sonst endet sie ohnehin von selbst
        const kam = nw.t > t && nw.art && nw.art !== m.state && !['nicht beurteilbar', 'Bild unbrauchbar'].includes(nw.art) ? ' · Kamera sieht jetzt ' + (nw.art === 'nichts zu sehen' ? 'nichts' : nw.art) : '';
        if (u.m !== k && kam) {
          L.push({ k, g: 'schalt', ic, c, q: 'Niederschlag · melden', qi: 'mdi:weather-snowy-rainy', z: new Date(t), go: 'm',
            n: `Meldung „${m.state}“ aktiv`, s: 'Radar, ELMO und Wettertext folgen ihr · endet von selbst' + kam, b: [['Meldung beenden', 'no', 'm-aus'], ['Stimmt noch', 'gr', 'm-ok']], mk: k }); } } }
    return L;
  };

  const ANGR = [['durch', 'Durchsehen', 'nur bei Fehlern korrigieren'], ['best', 'Bestätigen', 'KI lernt daraus'], ['schalt', 'Schalten', '']];
  const anHtml = (L, filt, erlAuf) => {
    const u = AN.u || {}, erl = (u.erl || []).filter((x) => new Date(x.t).toDateString() === heuteStr());
    const erlH = erl.length ? `<div class="aerl${erlAuf ? ' open' : ''}" data-erl="1"><ha-icon icon="mdi:check-circle" style="color:${G}"></ha-icon><span>Heute erledigt · ${erl.length}</span><ha-icon class="chev" icon="mdi:chevron-right"></ha-icon></div>`
      + `<div class="aerlL${erlAuf ? ' open' : ''}">${erl.map((x) => `<div><ha-icon icon="mdi:check"></ha-icon><span>${esc(x.n)} · ${hm2(new Date(x.t))}</span></div>`).join('')}</div>` : '';
    if (!L.length) return `<div class="stat anst ruhig${erlAuf ? ' open' : ''}"><div class="sh"${erl.length ? ' data-erl="1"' : ''}><span class="dot" style="background:rgba(48,209,88,.18);color:${G}"><ha-icon icon="mdi:clipboard-check-outline"></ha-icon></span><span class="t">Nichts offen<small>${erl.length ? 'Heute erledigt · ' + erl.length : 'Alles durchgesehen'}</small></span>${erl.length ? '<span class="chev"><ha-icon icon="mdi:chevron-right"></ha-icon></span>' : ''}</div>`
      + (erl.length ? `<div class="aerlL${erlAuf ? ' open' : ''}">${erl.map((x) => `<div><ha-icon icon="mdi:check"></ha-icon><span>${esc(x.n)} · ${hm2(new Date(x.t))}</span></div>`).join('')}</div>` : '') + '</div>';
    const n = (g) => L.filter((x) => x.g === g).length, gr = ANGR.filter(([g]) => n(g));
    if (filt !== 'alle' && !n(filt)) filt = 'alle';
    const seg = gr.length > 1 ? `<div class="aseg">${[['alle', 'Alle', L.length]].concat(gr.map(([g, t]) => [g, t, n(g)])).map(([g, t, z]) => `<button class="${g === filt ? 'on' : ''}" data-f="${g}">${t}<b>${z}</b></button>`).join('')}</div>` : '';
    const zeile = (x) => `<div class="ai${AN.weg.has(x.k) ? ' weg' : ''}${x.bild !== undefined && x.bild !== null ? ' mitb' : ''}" data-k="${esc(x.k)}"><span class="aic" style="color:${x.c}"><ha-icon icon="${x.ic}"></ha-icon></span><div class="am">`
      + `<div class="asrc" data-q="${esc(x.k)}"><ha-icon icon="${x.qi}"></ha-icon><span>${kiT(x.q)}</span><ha-icon class="ach" icon="mdi:chevron-right"></ha-icon><span class="aw">${zeitTxt(x.z)}</span></div>`
      + `<div class="an1">${esc(x.n)}</div>${x.s ? `<div class="au">${esc(x.s)}</div>` : ''}<div class="aak">${x.b.map(([t, c, a]) => `<button class="ap ${c}" data-a="${a}" data-ik="${esc(x.k)}">${t}</button>`).join('')}</div></div>`
      + (x.bild !== undefined && x.bild !== null ? `<span class="abild"${x.bild ? ` data-big="${esc(x.bild)}" style="background-image:url('${esc(x.bild)}')"` : ''}></span>` : '') + '</div>';
    const gruppen = gr.filter(([g]) => filt === 'alle' || filt === g).map(([g, t, hinweis]) => `<div class="agrp" data-k="g-${g}"><div class="agt"><span>${t}</span><span>${hinweis}</span></div><div class="aliste">${L.filter((x) => x.g === g).map(zeile).join('')}</div></div>`).join('');
    return `<div class="stat anst"><div class="sh akopf"><span class="dot" style="background:rgba(255,214,10,.18);color:#ffd60a"><ha-icon icon="mdi:clipboard-check-outline"></ha-icon></span>`
      + `<span class="t">${L.length === 1 ? '1 Ding wartet auf dich' : L.length + ' Dinge warten auf dich'}<small>${gr.map(([g, t]) => n(g) + ' ' + t.toLowerCase()).join(' · ')}</small></span></div>`
      + seg + `<div class="agrps">${gruppen}</div>` + erlH + '</div>';
  };
  const ANCSS = `
    .anst { margin-bottom:12px; }
    .anst .akopf { cursor:default; padding-bottom:8px; }
    .anst.ruhig .sh { cursor:default; } .anst.ruhig .sh[data-erl] { cursor:pointer; }
    .anst .sh small { white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    .aseg { display:flex; margin:0 12px 6px; background:rgba(118,118,128,.24); border-radius:9px; padding:2px; gap:2px; }
    .aseg button { all:unset; flex:1; text-align:center; font-size:12px; font-weight:500; padding:6px 2px; border-radius:7px; cursor:pointer; white-space:nowrap; -webkit-tap-highlight-color:transparent; }
    .aseg button.on { background:#636366; } .aseg b { font-weight:600; opacity:.6; margin-left:3px; }
    .agt { display:flex; justify-content:space-between; gap:8px; font-size:11px; letter-spacing:.08em; text-transform:uppercase; opacity:.55; margin:10px 16px 6px; }
    .aliste { display:flex; flex-direction:column; gap:6px; padding:0 10px; }
    .agrps { padding-bottom:10px; }
    .ai { display:grid; grid-template-columns:40px minmax(0,1fr); background:rgba(118,118,128,.12); border-radius:10px; padding:8px 10px 9px 0; max-height:260px; overflow:hidden; transition:opacity .3s, max-height .32s, padding .32s, margin .32s; }
    .ai.weg { opacity:0; max-height:0; padding-top:0; padding-bottom:0; margin-top:-6px; }
    .aic { display:flex; justify-content:center; padding-top:16px; } .aic ha-icon { --mdc-icon-size:20px; display:flex; }
    .am { min-width:0; }
    .ai.mitb { grid-template-columns:40px minmax(0,1fr) 76px; }
    .abild { width:76px; height:57px; margin:16px 0 0 8px; border-radius:8px; background:rgba(118,118,128,.24) center/cover no-repeat; cursor:zoom-in; -webkit-tap-highlight-color:transparent; }
    .abig { position:fixed; inset:0; z-index:20; background:rgba(0,0,0,.86); display:flex; align-items:center; justify-content:center; cursor:zoom-out; }
    .abig img { max-width:96vw; max-height:90vh; border-radius:12px; }
    .asrc { display:flex; align-items:center; gap:5px; font-size:11px; color:rgba(235,235,245,.55); cursor:pointer; -webkit-tap-highlight-color:transparent; }
    .asrc ha-icon { --mdc-icon-size:13px; display:flex; } .asrc .ach { --mdc-icon-size:14px; margin-right:auto; } .asrc .aw { font-size:11.5px; white-space:nowrap; }
    .asrc:active { opacity:.6; }
    .an1 { font-size:14px; font-weight:500; margin-top:2px; }
    .au { font-size:12px; color:rgba(235,235,245,.6); margin-top:2px; line-height:1.35; overflow-wrap:anywhere; }
    .aak { display:flex; flex-wrap:wrap; gap:6px; margin-top:8px; }
    .ap { all:unset; box-sizing:border-box; height:30px; border-radius:15px; padding:0 13px; font-size:13px; font-weight:500; display:inline-flex; align-items:center; cursor:pointer; -webkit-tap-highlight-color:transparent; }
    .ap.ok { background:#30d158; color:#000; font-weight:600; } .ap.ed { background:rgba(255,214,10,.2); color:#ffd60a; }
    .ap.no { background:rgba(255,69,58,.2); color:#ff453a; } .ap.gr { background:rgba(118,118,128,.3); color:#fff; }
    .ap.sp { color:rgba(235,235,245,.5); padding:0 6px; margin-left:auto; }
    .ap:active { opacity:.7; }
    .aerl { display:flex; align-items:center; gap:8px; padding:10px 16px; font-size:13px; border-top:.5px solid rgba(64,156,255,.22); cursor:pointer; opacity:.8; }
    .aerl ha-icon { --mdc-icon-size:18px; display:flex; } .aerl .chev { margin-left:auto; }
    .aerl.open .chev { transform:rotate(90deg); }
    .aerlL { display:none; padding:0 16px 10px; } .aerlL.open { display:block; }
    .aerlL div { display:flex; gap:8px; align-items:center; font-size:12.5px; opacity:.55; padding:3px 0; } .aerlL ha-icon { --mdc-icon-size:15px; color:#30d158; display:flex; }
    .anst.ruhig .aerlL { padding-top:0; }
  `;
  if (!customElements.get('admin-portal-card')) customElements.define('admin-portal-card', class extends HTMLElement {
    setConfig(c) { this._c = c || {}; this._sig = ''; }
    getCardSize() { return 8; }
    getGridOptions() { return { columns: 'full' }; }
    set hass(h) { this._h = h; hassSetzen(h);
      if (!this._anCb) { this._anCb = () => this._anR(); AN.hoerer.add(this._anCb); }
      const jetzt = Date.now(); if (this._t && jetzt - this._t < 4000) return; this._t = jetzt;
      // v3.24: Anstehend – Benutzerdaten (abonniert), Clips + Korrekturen (Todo-Abo), Stellplatz (Logbuch), Lernplan (Verlauf)
      anUser(h); laden(h, 'todo.kamera_ki', this._anCb); laden(h, KORR, this._anCb); spLaden(h); nwLaden(h); lpLaden(h);
      icsHolen(h).then(() => this._r()); anlHolen(h).then(() => this._r()); kiHolen(h).then(() => this._r()); this._r(); this._anR(); }
    disconnectedCallback() { if (this._anCb) { AN.hoerer.delete(this._anCb); Object.values(T).forEach((x) => x.hoerer.delete(this._anCb)); this._anCb = null; } }
    connectedCallback() { if (this._h && !this._anCb) { this._anCb = () => this._anR(); AN.hoerer.add(this._anCb); this._anR(); } }
    _anR() {
      if (!this._h || !this.shadowRoot || !AN.u) return; const box = this.shadowRoot.getElementById('an'); if (!box) return;
      const L = this._anL = anListe(this._h), html = anHtml(L, this._anF || 'alle', !!this._anE);
      if (html === this._anHtml) return; this._anHtml = html; morph(box, html); }
    _anAktion(a, k) {
      const h = this._h, x = (this._anL || []).find((y) => y.k === k); if (!x) return;
      AN.weg.add(k); this._anHtml = ''; this._anR();
      const fertig = (f) => setTimeout(() => { AN.weg.delete(k); if (f) f(); this._anHtml = ''; this._anR(); }, 330);
      if (a === 'nw-ok' || a === 'nw-korr') fertig(() => { anSetzen(h, (u) => { u.nw = x.nk; u.nwId = x.nid; erledigt(u, 'Wetter-Kamera ' + x.n + (a === 'nw-ok' ? ' · passt' : ' · korrigiert')); }); if (a === 'nw-korr') this._anGo('nw'); });
      else if (a === 'clip-ok' || a === 'clip-korr') fertig(() => { anSetzen(h, (u) => { u.clipsOk = [x.cs].concat(u.clipsOk || []).slice(0, 40); erledigt(u, 'Clip ' + (x.q.split(' · ')[2] || '') + ' ' + hm2(x.z) + (a === 'clip-ok' ? ' · passt' : ' · korrigiert')); }); if (a === 'clip-korr') this._anGo('clips'); });
      else if (a === 'sp-ok' || a === 'sp-falsch') fertig(() => { (AN.spBew || (AN.spBew = new Set())).add(x.x.d); if (window.kiStellplatz) window.kiStellplatz.bewerten(h, AN.sp || [], x.x, a === 'sp-ok' ? 'ok' : 'falsch');
        anSetzen(h, (u) => erledigt(u, 'Stellplatz ' + (x.x.r === 'da' ? 'Enyaq steht da' : 'Platz leer') + (a === 'sp-ok' ? ' · stimmt' : ' · falsch'))); setTimeout(() => spLaden(h, true), 2500); });
      else if (a === 'sp-spaeter') fertig(() => anSetzen(h, (u) => { u.spaeter = Object.assign({}, u.spaeter, { [k]: morgenFrueh() }); }));
      else if (a === 'rg-ok') fertig(() => anSetzen(h, (u) => { u.rg = x.rk; erledigt(u, 'Regenmesser ' + x.n + ' · passt'); }));
      else if (a === 'rg-regen' || a === 'rg-tau') fertig(() => { h.callService('script', 'turn_on', { entity_id: 'script.regen_tau_korrektur', variables: { art: a === 'rg-regen' ? 'regen' : 'tau' } });
        anSetzen(h, (u) => { u.rg = x.rk; erledigt(u, 'Regenmesser ' + x.n + (a === 'rg-regen' ? ' · war Regen' : ' · war Tauwasser')); }); });
      else if (a === 'lp-ok') fertig(() => anSetzen(h, (u) => { u.lp = x.lp; erledigt(u, 'Lernplan Zirkulation · passt'); }));
      else if (a === 'm-aus') fertig(() => { h.callService('input_select', 'select_option', { entity_id: 'input_select.niederschlag_meldung', option: 'keine' }); anSetzen(h, (u) => erledigt(u, x.n.replace(' aktiv', '') + ' beendet')); });
      else if (a === 'm-ok') fertig(() => anSetzen(h, (u) => { u.m = x.mk; erledigt(u, x.n.replace(' aktiv', '') + ' · stimmt noch'); }));
      else fertig();
    }
    // v3.25: KI-Training geoeffnet (Kachel oder Herkunftszeile) = neue Clips durchgesehen
    _clipsGesehen() { const c = (this._anL || []).filter((y) => /^clip:/.test(y.k)); if (c.length) anSetzen(this._h, (u) => { u.clipsOk = c.map((y) => y.cs).concat(u.clipsOk || []).slice(0, 40); erledigt(u, (c.length === 1 ? '1 Clip' : c.length + ' Clips') + ' · angesehen'); }); }
    async _anGo(art) { const h = this._h;
      if (art === 'nw') { const F = kartenFenster(h, 'KI · Wetter-Kamera', [{ name: 'Wetter-Kamera', karten: [{ type: 'custom:elmo-sonnen-cam-card' }] }], 0); if (F && F.beimZu) F.beimZu.push(() => nachFenster(h)); }
      else if (art === 'clips') { this._clipsGesehen(); kiFenster(h, { training: this._c.training, tab: this._c.training ? 'train' : 'hinw' }); }
      else if (art === 'sp') { const F = kartenFenster(h, 'KI · Stellplatz', [{ name: 'Stellplatz', karten: [{ type: 'custom:ki-stellplatz-card', tage: 2, offen: true }] }], 0); if (F && F.beimZu) F.beimZu.push(() => nachFenster(h)); }
      else if (art === 'rg') kartenFenster(h, 'Wetterstation', [{ name: 'Wetterstation', karten: [{ type: 'custom:wetterstation-liste-card', title: 'Wetterstation' }] }], 0);
      else if (art === 'lp') { const c = await lpKarte(h); kartenFenster(h, 'Zirkulation · Lernplan', [{ name: 'Lernplan', karten: c ? [c] : [] }], 0); }
      else if (art === 'm') kartenFenster(h, 'Niederschlag · melden und warum', [{ name: 'Warum', karten: [{ type: 'custom:niederschlag-warum-card' }] }], 0); }
    _probleme() {
      const h = this._h, S = h.states, P = [];
      const t = S['sensor.wetter_dashboard_text'];
      if (schlecht(t)) P.push(['mdi:text-box-remove-outline', 'Wettertext fehlt', R, '']);
      else { const m = (Date.now() - Date.parse(t.last_changed)) / 60000; if (m >= 30) P.push(['mdi:timer-sand', 'Wettertext nicht neu', Y, fmtMin(m)]); }
      let gw = Infinity; for (const k in S) if (k.startsWith('sensor.gw1100a') && !schlecht(S[k])) gw = Math.min(gw, alterMin(S[k]));
      const Q = [['Wetterstation', gw, 60], ['Nowcast', alterMin(S['sensor.dwd_nowcast_minuten_forecast']), 30], ['DWD', alterMin(S['weather.schluchtern_elm']), 720],
        ['Fusion-AI', alterMin(S['weather.weather_fusion_ai_elm']), 360], ['ELMO Radar', Math.max(alterMin(S['sensor.elmo_radar_bilder']) / 30, alterMin(S['sensor.elmo_radar_wetterdaten']) / 180) * 30, 30]];
      Q.forEach(([n, m, g]) => { if (m > g) P.push(['mdi:radar', n + ' veraltet', R, n === 'ELMO Radar' ? fmtMin(alterMin(S['sensor.elmo_radar_bilder'])) : fmtMin(m)]); });
      // v3.17: DWD-Warnungen und Open-Meteo-Hoehendaten ueberwachen (Eisregen-Lage, Ticker und Wettertext haengen daran)
      { const dw = S['sensor.stadt_schluchtern_aktuelle_warnstufe']; if (schlecht(dw) && alterMin(dw) > 15) P.push(['mdi:alert-octagon-outline', 'DWD-Warnungen fehlen', R, 'seit ' + fmtMin(alterMin(dw))]); }
      { const hw = S['sensor.hoehe_warmschicht'], hc = S['sensor.hoehe_wettercode'], a = Math.min(alterMin(hw), alterMin(hc));
        if (schlecht(hw) || schlecht(hc)) P.push(['mdi:thermometer-chevron-up', 'Höhendaten fehlen', R, 'seit ' + fmtMin(Math.max(alterMin(hw), alterMin(hc))), 'nw']);
        else if (a > 120) P.push(['mdi:thermometer-chevron-up', 'Höhendaten veraltet', Y, fmtMin(a), 'nw']); }
      if (KI && KI.letzte && Date.now() - KI.letzte > 48 * 3600e3) P.push(['mdi:cctv-off', 'Kamera-KI meldet nichts', R, fmtMin((Date.now() - KI.letzte) / 60000), 'ki']);
      if (ICSINFO && ICSINFO.bis && (tag0(ICSINFO.bis) - tag0(new Date())) / 864e5 < 45) P.push(['mdi:truck-cargo-container', 'Abfallkalender läuft aus', Y, dlang(ICSINFO.bis), 'abf']);
      { const ab = abruf(h); if (!ab || (Date.now() - ab) / 864e5 > 3) P.push(['mdi:truck-cargo-container', 'Abfall-Abruf hängt', Y, ab ? zeit(ab) : 'nie', 'abf']); }
      // v3.24: Zigbee-Watchdog hat in den letzten 12 h eingegriffen (kam aus 'Anstehend' hierher)
      { const wd = S['automation.zigbee_watchdog_slzb_06u_zigbee2mqtt'], lt = wd && Date.parse(wd.attributes.last_triggered); if (lt && Date.now() - lt < 12 * 3600e3) P.push(['mdi:zigbee', 'Zigbee-Watchdog ausgelöst', Y, 'vor ' + fmtMin((Date.now() - lt) / 60000)]); }
      return P;
    }
    _kachel(label, wert, c) { return `<span style="border:1px solid ${c}55"><span style="width:8px;height:8px;border-radius:50%;background:${c};box-shadow:0 0 6px ${c}"></span><span>${esc(label)}</span><span>${esc(wert)}</span></span>`; }
    _reihe(titel, kacheln) { return `<div class="ur"><div class="ut">${esc(titel)}</div><div class="chiprow"><div>${kacheln.join('')}</div></div></div>`; }
    _kiHtml() { const S = this._h.states, B = '#64a8ff', N = '#8e8e93';
      const alt = KI && KI.letzte ? (Date.now() - KI.letzte) / 60000 : Infinity, ac = !isFinite(alt) ? N : alt <= 720 ? G : alt <= 2880 ? Y : R;
      const sw = (id) => { const x = S[id]; return !x || schlecht(x) ? ['–', N] : x.state === 'on' ? ['an', G] : ['aus', Y]; };
      const hof = sw('switch.reolink_trackmix_poe_aufzeichnen'), gar = sw('switch.garten_aufzeichnen_2');
      return this._reihe('Erkennung', [this._kachel('Zuletzt', isFinite(alt) ? (alt < 1 ? 'jetzt' : 'vor ' + fmtMin(alt)) : '–', ac), this._kachel('Letzte 24 h', KI ? String(KI.tag) : '–', B)]) +
        this._reihe('Aufzeichnung', [this._kachel('Hof', hof[0], hof[1]), this._kachel('Garten', gar[0], gar[1])]) +
        this._reihe('Lernen', [this._kachel('Hinweise', String(+((S[HINW] || {}).state) || 0), B), this._kachel('Korrekturen', String(+((S[KORR] || {}).state) || 0), B)]); }
    _elmoHtml() { const st = anlStand(), B = '#64a8ff', N = '#8e8e93';
      const tage = (d) => { const n = Math.round((tag0(d) - tag0(new Date())) / 864e5); return n <= 0 ? 'heute' : n === 1 ? 'morgen' : `in ${n} Tagen`; };
      return this._reihe('Anlässe', [this._kachel('Jetzt', st && st.laeuft.length ? st.laeuft.join(', ') : 'nichts', st && st.laeuft.length ? G : N),
        this._kachel('Nächster', st && st.naechst ? `${st.naechst[1]} · ${tage(st.naechst[0])}` : '–', B),
        this._kachel('Eingeschaltet', ANL ? `${ANL.an} von ${ANL.n}` : '–', ANL && ANL.an < ANL.n ? Y : G)]); }
    _kacheln() {
      const S = this._h.states, P = this._P, w = (id) => P.some((p) => p[4] === id);
      const hw = +((S[HINW] || {}).state) || 0, kr = +((S[KORR] || {}).state) || 0, au = +((S['todo.sauna_aufgusse'] || {}).state) || 0;
      const sel = S['input_select.sauna_aufguss_hintergrund'], heute = sel && sel.state && !schlecht(sel) ? ' · heute ' + sel.state : '';
      const t = S['sensor.wetter_dashboard_text'], len = schlecht(t) ? 0 : String(t.state).length;
      // v3.29: Winter-Kacheln (Niederschlag, Hausbild, Radar) grau, solange weder Frost noch Schnee/Eisregen; 30 min Nachlauf
      const st = (e) => (S[e] || {}).state, ta = parseFloat(st('sensor.wohnen_wohnen_wohnen_aussen_temperature'));
      const jetztW = (isFinite(ta) && ta < 5) || ['Schnee', 'Schneeregen', 'Eisregen'].includes(st('sensor.niederschlagsart')) || st('binary_sensor.eisregen_lage') === 'on' || st('binary_sensor.niederschlagsart_schnee') === 'on'
        || ['angezuckert', 'geschlossen'].includes(st('sensor.schneedecke')) || st('input_boolean.schnee_hausbild') === 'on' || st('binary_sensor.schneefall_kamera') === 'on' || w('nw') || w('hb') || w('ra');
      if (jetztW) this._winterBis = Date.now() + 30 * 60000;
      const ruht = !(this._winterBis > Date.now());
      const kl = st('sensor.sonnenklassifikation_heute') || '–', we = st('sensor.sonnen_entscheidung') || '', kr0 = (we.match(/Runde (\d{1,2}:\d{2})/) || [])[1];
      const himmel = kl.split(' ')[0].split(',')[0] + (kr0 ? ' · Kamera ' + kr0 : we.startsWith('Deine') ? ' · deine Meldung' : we.startsWith('Station') ? ' · Station' : we.startsWith('Vorhersage') ? ' · Vorhersage' : '');
      return [
        // v3.19: nach Themen sortiert (Wetter, Kamera-KI, Haus), klarere Namen
        ['kal', 'Himmel & Sonne', 'mdi:weather-partly-cloudy', himmel],
        ['txt', 'Wettertext', 'mdi:text-box-outline', `Text ${len}/255`],
        ['nw', 'Niederschlag · melden', 'mdi:weather-snowy-rainy', nwText(S), w('nw'), ruht],
        ['hb', 'Schnee-Hausbild', 'mdi:home-variant', hbText(S), false, ruht],
        ['ra', 'Radar-Angleichung', 'mdi:radar', raText(this._h), false, ruht],
        ...(this._c.zustaende ? [['zu', 'KI · Wetter & Stellplatz', 'mdi:camera-iris', 'Wetter-Kamera · Stellplatz']] : []),
        ['ki', 'KI · Training', 'mdi:cctv', `${hw} Hinweise · ${kr} Korrekturen`, w('ki')],
        ['auf', 'Sauna-Aufgüsse', 'phu:sauna-bucket', `${au}${heute}`],
        ['elmo', 'ELMO-Studio', 'mdi:home-lightning-bolt', ANL ? `${ANL.an} von ${ANL.n} Anlässen aktiv` : 'Testen · Kalender · Positionen'],
        ['abf', 'Abfallkalender', 'mdi:truck-cargo-container', ICSINFO && ICSINFO.bis ? 'Termine bis ' + dlang(ICSINFO.bis) : 'Termine & Foto', w('abf')],
      ];
    }
    _r() {
      if (!this._h) return; const P = this._P = this._probleme(), K = this._kacheln(), D = this._c.nachschlagen || [];
      // v3.21: ohne Date.now() - bei offenem Status wird nur noch ausgetauscht, was sich wirklich geaendert hat (vorher alle 4 s kompletter Neuaufbau -> Springen)
      const sig = JSON.stringify([P, K, !!this._auf]); const neuSig = sig !== this._sig; if (!neuSig && !this._auf) return; this._sig = sig;
      if (!this.shadowRoot) { this.attachShadow({ mode: 'open' }).innerHTML = `<style>${PCSS}${ANCSS}</style><div class="card"><div id="an"></div><div id="st"></div><div class="lbl lw">Werkzeuge</div><div class="grid" id="gr"></div>${D.length ? '<div class="lbl ln">Nachschlagen</div><div class="docs" id="dc"></div>' : ''}</div>`;
        this.shadowRoot.addEventListener('click', (e) => this._klick(e));
        // Status-Chips flach darstellen: Vorlage der bisherigen Karte direkt ausfuehren (keine Karte in der Karte)
        if (this._c.status_karte) { const box = document.createElement('div'); box.className = 'chips'; box.lang = 'de'; this._chips = box;
          try { const cf = (this._c.status_karte.custom_fields || {}).st || ''; const body = String(cf).trim().replace(/^\[\[\[/, '').replace(/\]\]\]$/, '');
            this._stFn = new Function('states', 'hass', 'user', 'entity', 'variables', body); } catch (e) { this._stFn = null; } } }
      const R0 = this.shadowRoot, ok = !P.length;
      const stat = R0.getElementById('st');
      if (neuSig) morph(stat, `<div class="stat${this._auf ? ' open' : ''}"><div class="sh" data-auf="1"><span class="dot" style="background:${ok ? 'rgba(48,209,88,.18);color:' + G : 'rgba(255,159,10,.18);color:' + Y}"><ha-icon icon="${ok ? 'mdi:check' : 'mdi:alert'}"></ha-icon></span>
        <span class="t">${ok ? 'Alles OK' : P.length === 1 ? P[0][1] : P.length + ' Dinge brauchen dich'}<small>${ok ? 'Wettertext, Quellen und Listen im grünen Bereich' : P.length === 1 ? esc(P[0][3] ? 'Stand: ' + P[0][3] : '') : esc(P.map((p) => p[1]).join(' · '))}</small></span><span class="chev"><ha-icon icon="mdi:chevron-right"></ha-icon></span></div>
        <div class="sb">${(P.length > 1 ? P : []).map((p) => `<div class="it"${p[4] ? ` data-go="${p[4]}"` : ''}><ha-icon icon="${p[0]}" style="color:${p[2]}"></ha-icon><span>${esc(p[1])}</span><em>${esc(p[3])}</em></div>`).join('')}<div id="ch" data-fest></div></div></div>`);
      if (this._chips) { if (this._auf) { let wk = ''; if (this._stFn) { try { wk = this._stFn(this._h.states, this._h, this._h.user, this._h.states['sensor.wetter_dashboard_text'], {}); } catch (e) {} }
          const html = `<div class="grp"><div class="gt">Wetter-KI</div>${wk}</div><div class="grp"><div class="gt">Kamera-KI</div>${this._kiHtml()}</div><div class="grp"><div class="gt">ELMO</div>${this._elmoHtml()}</div>`;
          // v3.24: per morph – Chips/Icons bleiben stehen, nur geaenderte Texte werden getauscht (kein Springen)
          if (html !== this._chipsHtml) { morph(this._chips, html); this._chipsHtml = html; } }
        else this._chipsHtml = '';
        const ch = R0.getElementById('ch'); if (ch && this._chips.parentNode !== ch) ch.appendChild(this._chips); }
      if (!neuSig) return;
      const FARBE = { nw: '#0a84ff', hb: '#bf5af2', ra: '#f56300', elmo: '#3d8bff', ki: '#22d3ee', zu: '#30d158', auf: '#ff9a3c', abf: '#39e58c', kal: '#ffd60a', txt: '#a78bfa' };
      morph(R0.getElementById('gr'), K.map(([id, n, ic, s, w, ru]) => `<div class="tile${ru ? ' ruht' : ''}" style="--c:${FARBE[id]}" data-go="${id}" role="button" tabindex="0">${w ? '<span class="pt"></span>' : ''}${ru ? '<span class="sz">nur bei Frost</span>' : ''}<span class="ic"><ha-icon icon="${ic}"></ha-icon></span><div><div class="n">${kiT(n)}</div><div class="s${w ? ' w' : ''}">${esc(s)}</div></div></div>`).join(''));
      const dc = R0.getElementById('dc'); if (dc && !dc.childElementCount) dc.innerHTML = D.map((d, i) => `<div class="doc" data-doc="${i}" role="button" tabindex="0"><ha-icon icon="${esc(d.icon || 'mdi:book-open-variant')}"></ha-icon><span>${esc(d.name)}</span></div>`).join('');
    }
    _klick(e) {
      const h = this._h, t = e.target;
      // v3.24 Anstehend
      const bg = t.closest('[data-big]'); if (bg) { const o = document.createElement('div'); o.className = 'abig'; const im = document.createElement('img'); im.src = bg.dataset.big; o.appendChild(im); o.onclick = () => o.remove(); this.shadowRoot.appendChild(o); return; }
      const ab = t.closest('[data-a]'); if (ab) { this._anAktion(ab.dataset.a, ab.dataset.ik); return; }
      const aq = t.closest('[data-q]'); if (aq) { const x = (this._anL || []).find((y) => y.k === aq.dataset.q); if (x) this._anGo(x.go); return; }
      const af = t.closest('[data-f]'); if (af) { this._anF = af.dataset.f; this._anR(); return; }
      if (t.closest('[data-erl]')) { this._anE = !this._anE; this._anR(); return; }
      if (t.closest('[data-auf]')) { this._auf = !this._auf; this._sig = ''; this._r(); return; }
      const d = t.closest('[data-doc]'); if (d) { const D = this._c.nachschlagen || []; const x = D[+d.dataset.doc]; kartenFenster(h, x.titel || x.name, [{ name: x.name, karten: x.karten }], 0, '', true); return; }
      const g = t.closest('[data-go]'); if (!g) return; const id = g.dataset.go;
      if (id === 'elmo') { const u = navigator.userAgent || '', ip = /iPad/.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1);
        history.pushState(null, '', ip ? '/elmo-test-ipad/elmo-ipad' : '/elmo-test/elmo'); window.dispatchEvent(new CustomEvent('location-changed', { detail: { replace: false } })); }
      else if (id === 'ki') { this._clipsGesehen(); kiFenster(h, { training: this._c.training, tab: this._c.training ? 'train' : 'hinw' }); }
      else if (id === 'zu') { const F = kartenFenster(h, 'KI · Wetter & Stellplatz', [{ name: 'Wetter & Stellplatz', karten: this._c.zustaende || [] }], 0); if (F && F.beimZu) F.beimZu.push(() => nachFenster(h)); }
      else if (id === 'auf') { if (window.saunaAufguesse) window.saunaAufguesse.oeffnen(h, { bearbeiten: true, vollbild: true }); }
      else if (id === 'abf') abfallFenster(h, { bearbeiten: true });
      else if (id === 'nw') kartenFenster(h, 'Niederschlag · melden und warum', [{ name: 'Warum', karten: [{ type: 'custom:niederschlag-warum-card' }] }], 0);
      else if (id === 'hb') kartenFenster(h, 'Schnee-Hausbild · warum?', [{ name: 'Warum', karten: [{ type: 'custom:hausbild-warum-card' }] }], 0);
      else if (id === 'ra') kartenFenster(h, 'Radar · Angleichung an Elm', [{ name: 'Angleichung', karten: [{ type: 'custom:radar-angleich-card' }] }], 0);
      else if (id === 'kal') kartenFenster(h, 'Himmel & Sonne', [{ name: 'Himmel & Sonne', karten: this._c.kalibrierung || [] }], 0);
      else if (id === 'txt') { const x = String((h.states['sensor.wetter_dashboard_text'] || {}).state || '–');
        kartenFenster(h, 'Wettertext', [{ name: 'Wettertext', karten: [] }], 0,
          `<div style="background:rgba(118,118,128,.16);border-radius:14px;padding:14px 16px;margin-top:8px;line-height:1.45"><div style="display:flex;justify-content:space-between;gap:10px;margin-bottom:6px"><b>Aktueller Text</b><span data-wl="1" style="opacity:.65;font-size:13px">${x.length}/255</span></div><div data-wt="1">${esc(x)}</div></div><button class="gbtn" data-neu="1" style="margin-top:8px">Neuen Satz würfeln</button><button class="gbtn" data-sensor="1" style="margin-top:8px">Wettertext-Verlauf</button>`); }
    }
  });
})();
