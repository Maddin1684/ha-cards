// kopf-inhalte v1.0 (29.12.2026): was gerade laeuft, fuer die Kopf-Kapsel (kopf-leiste.js): Soundbar (nur die), Countdown der letzten 15 Minuten (Sauna, Waschmaschine, Trockner), jemand kommt nach Hause, Nacht-/Wochen-/Monats-/Jahresbericht statt Banner.
// Farben wie in den Karten: Musik lila (Bereich Unterhaltung), Sauna #f56300, Waesche blau, Nacht Mondfarbe, Berichte wie ihre Karte.
(() => {
  if (window.__kopfInhalte) return;
  const SB = 'media_player.lg_speaker_dsp11ra_3462', SENDER = 'input_text.multimedia_radiosender';
  const C = { musik: '#bf5af2', sauna: '#f56300', waesche: '#0a84ff', nacht: '#c9d2ff', da: '#30d158' }, AB = 15;
  const GER = [['sensor.waschmaschine', 'sensor.waschmaschine_verbleibende_zeit', 'Waschmaschine', 'mdi:washing-machine'], ['sensor.waschetrockner', 'sensor.waschetrockner_verbleibende_zeit', 'Trockner', 'mdi:tumble-dryer']];
  const SAUNA = ['binary_sensor.sauna_heizt', 'sensor.sauna_aufheizzeit'];
  const IDS = [SB, SENDER, ...SAUNA, ...GER.flatMap((g) => [g[0], g[1]])];
  const el = (t, k, x) => { const e = document.createElement(t); if (k) e.className = k; if (x != null) e.textContent = x; return e; };
  const ic = (i, c) => { const q = document.createElement('ha-icon'); q.icon = i; if (c) q.style.color = c; return q; };
  const knopf = (i, name, f) => { const b = el('button'); b.setAttribute('aria-label', name); b.append(ic(i)); b.addEventListener('click', f); return b; };
  const tick = () => dispatchEvent(new CustomEvent('haptic', { detail: 'light' }));
  let H = null, alt = {}, letzte = null, dev = null, devT = 0, nacht = null, bericht = null, pers = null;
  const st = (e) => (H.states[e] ? H.states[e].state : '');

  // ---- Soundbar ----
  // Sender (Name, Logo, Automation) stehen in der Multimedia-Karte; von dort lesen, damit es nur eine Liste gibt
  const holeSender = () => { if (dev || Date.now() - devT < 60e3) return; devT = Date.now(); H.callWS({ type: 'lovelace/config', url_path: null }).then((k) => {
    const such = (o) => { if (!o || typeof o !== 'object') return null; if (o.type === 'custom:multimedia-card') { const d = (o.devices || []).find((x) => x.entity === SB); if (d) return d; } for (const k of Object.keys(o)) { const r = such(o[k]); if (r) return r; } return null; };
    dev = such(k); letzte = null; neu(); }).catch(() => {}); };
  const ruf = (d, s, x) => H.callService(d, s, x);
  const musik = () => { const s = H.states[SB]; if (!s || !['playing', 'paused', 'buffering'].includes(s.state)) return null; holeSender();
    const a = s.attributes, name = st(SENDER), da = name && !['unknown', 'unavailable'].includes(name), R = (dev && dev.radio) || [], r = da ? R.find((x) => x.name === name) : null, max = (dev && dev.volume_max) || 40, pause = s.state === 'paused';
    const titel = (da && name) || a.media_title || a.app_name || 'Soundbar', logo = r && r.image, bild = () => { if (!logo) return ic('svg:soundbar'); const i = el('img'); i.alt = ''; i.src = logo; i.onerror = () => i.replaceWith(ic('svg:soundbar')); return i; }, laut = Math.round((a.volume_level || 0) * max);
    return { id: 'musik', c: C.musik, t: titel, s: pause ? 'Pause' : 'Soundbar Wohnen', bk: logo || 'x', kreis: !logo, bild, pk: [titel, logo, pause, laut, R.length].join('|'), panel: (P) => {
      if (R.length) { const sr = el('div', 'sr'); R.forEach((x) => { const b = el('button'), i = el('img'); i.alt = ''; i.src = x.image; const eq = el('span', 'eq' + (pause ? '' : ' an')); eq.append(el('i'), el('i'), el('i')); b.append(i, eq); b.setAttribute('aria-label', x.name); b.setAttribute('aria-pressed', String(x === r)); b.addEventListener('click', () => { tick(); sr.querySelectorAll('button').forEach((q) => q.setAttribute('aria-pressed', String(q === b))); if (x.automation) ruf('automation', 'trigger', { entity_id: x.automation }); ruf('input_text', 'set_value', { entity_id: SENDER, value: x.station === false ? '' : x.name }); }); sr.append(b); }); P.append(sr); }
      const vo = el('div', 'vo'), i = el('input'), z = el('span', '', String(laut)); Object.assign(i, { type: 'range', min: 0, max, step: 1, value: laut }); i.setAttribute('aria-label', 'Lautstärke'); const mal = () => { i.style.setProperty('--p', i.value / max * 100 + '%'); z.textContent = i.value; }; mal();
      i.addEventListener('pointerdown', () => { i.dataset.zieht = '1'; }); i.addEventListener('input', () => { i.dataset.zieht = '1'; mal(); }); i.addEventListener('change', () => { ruf('media_player', 'volume_set', { entity_id: SB, volume_level: i.value / max }); setTimeout(() => delete i.dataset.zieht, 1500); }); ['pointerup', 'pointercancel'].forEach((n) => i.addEventListener(n, () => setTimeout(() => delete i.dataset.zieht, 1500)));
      vo.append(knopf(pause ? 'mdi:play' : 'mdi:pause', pause ? 'Weiter' : 'Pause', () => { tick(); ruf('media_player', 'media_play_pause', { entity_id: SB }); }), i, z, knopf('mdi:power', 'Soundbar aus', () => { tick(); ruf('media_player', 'turn_off', { entity_id: SB }); ruf('input_text', 'set_value', { entity_id: SENDER, value: '' }); })); P.append(vo); } }; };

  // ---- Countdown: nur die letzten 15 Minuten, das Naechste zuerst ----
  const zeiten = () => { const L = [], m = /^(\d+)\s*Minuten?\s*\(/.exec(st(SAUNA[1])); if (m && st(SAUNA[0]) === 'on') L.push({ n: 'Sauna', i: 'phu:sauna-bucket', c: C.sauna, m: +m[1], w: 'heizt auf', b: 'Sauna' });
    GER.forEach(([z, r, n, i]) => { if (['in_use', 'rinse_hold'].includes(st(z))) L.push({ n, i, c: C.waesche, m: parseInt(st(r), 10) || 0, w: 'läuft', b: 'Wäsche' }); }); return L.filter((x) => x.m > 0 && x.m <= AB).sort((a, b) => a.m - b.m); };
  const ring = (x) => { const s = el('span', 'rg'), u = 2 * Math.PI * 16; s.style.setProperty('--f', x.c); s.innerHTML = `<svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="16"/><circle cx="18" cy="18" r="16" stroke-dasharray="${u.toFixed(1)}" stroke-dashoffset="${(u * (1 - x.m / AB)).toFixed(1)}"/></svg>`; s.append(ic(x.i)); return s; };
  const zeit = () => { const L = zeiten(); if (!L.length) return null; const x = L[0]; return { id: 'zeit', c: x.c, t: x.n, s: `noch ${x.m} Min.` + (L.length > 1 ? ` · +${L.length - 1}` : ''), bk: x.n + x.m, bild: () => ring(x), pk: L.map((y) => y.n + y.m).join(), panel: (P, zu) => { L.forEach((y) => { const r = el('div', 'ro'), t = el('span', 'w'); t.append(el('b', '', y.n), el('small', '', `${y.w} · noch ${y.m} Min.`)); r.append(ring(y), t); const K = window.__kopfLeiste; if (K.kannGeh && K.kannGeh()) { const b = el('button', '', 'Zur Karte'); b.addEventListener('click', () => { tick(); zu(); K.geh(y.b); }); r.append(b); } P.append(r); }); } }; };

  // ---- Jemand kommt nach Hause (nicht man selbst); nur live beobachtete Wechsel, nicht nach Neustart oder langem Schlaf der App ----
  const ankunft = () => { const neuP = {}, K = window.__kopfLeiste; for (const id in H.states) if (id.startsWith('person.')) neuP[id] = H.states[id]; const vor = pers; pers = neuP; if (!vor) return;
    for (const id in neuP) { const a = vor[id], b = neuP[id]; if (!a || a.state === b.state || b.state !== 'home' || ['unknown', 'unavailable', ''].includes(a.state)) continue; if (H.user && b.attributes.user_id === H.user.id) continue; const min = Math.floor((Date.now() - new Date(b.last_changed)) / 6e4); if (min > 10) continue;
      K.blitz({ id: 'da:' + id, person: id, c: C.da, t: `${(b.attributes.friendly_name || '').split(' ')[0]} ist da`, s: min < 2 ? 'gerade eben' : `vor ${min} Min.`, bk: id, kreis: true, bild: () => ic('mdi:home', C.da) }, 5000); break; } };

  // ---- Berichte (frueher Banner) ----
  const kw = (id) => { const m = /(\d{4})-?(\d{2})-?(\d{2})$/.exec(id); if (!m) return ''; const d = new Date(Date.UTC(+m[1], m[2] - 1, +m[3])); d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7)); return Math.ceil(((d - Date.UTC(d.getUTCFullYear(), 0, 1)) / 864e5 + 1) / 7); };
  const suche = async () => { if (!H || document.hidden) return; const h = H, st0 = new Date().getHours(), nb = window.nachtbericht, br = window.bericht; let n = null, b = null;
    try { if (nb && nb.gesehen && st0 >= 5 && st0 < 11) { const s = await nb.status(h); n = s && s.neu && window.__nbGesehen !== s.N ? s.N : null; } } catch (e) {}
    try { if (br && br.neu) b = await br.neu(h); } catch (e) {}
    if (n !== nacht || (b && b.id) !== (bericht && bericht.id)) { nacht = n; bericht = b; letzte = null; neu(); } };
  const nachts = () => (nacht ? { id: 'bericht:' + nacht, c: C.nacht, t: 'Nachtbericht', s: 'Wie war die Nacht?', bk: nacht, kreis: true, bild: window.nachtbericht.mond, szene: window.nachtbericht.himmel, tap: () => { const N = nacht; nacht = null; letzte = null; window.nachtbericht.gesehen(H, N); window.nachtbericht.oeffnen(H); neu(); } } : null);
  const rueck = () => { const f = bericht, B = window.bericht; if (!f) return null; const k = f.art === 'woche' ? kw(f.id) : '', jahr = (/\d{4}/.exec(f.id) || [''])[0];
    return { id: 'bericht:' + f.id, c: B.farbe(f.art), t: f.art === 'woche' ? 'Deine Woche' : f.art === 'monat' ? `Dein ${B.monat()}` : `Dein Jahr ${jahr}`, s: f.art === 'woche' ? `Wochenbericht${k ? ' KW ' + k : ''}` : f.art === 'monat' ? 'Monatsbericht' : 'Jahresrückblick', bk: f.id, kreis: true, bild: () => B.symbol(f.art), szene: () => B.szene(H, f), tap: () => { bericht = null; letzte = null; B.zeigen(H, f); neu(); } }; };

  const neu = () => { const K = window.__kopfLeiste; if (!H || !K || !K.laufend) return; if (!K.nimmt()) { neu.k = null; clearTimeout(neu.t); if (K.gilt()) neu.t = setTimeout(neu, 400); return; }
    const L = [zeit(), nachts(), rueck(), musik()].filter(Boolean), k = L.map((x) => [x.id, x.c, x.t, x.s, x.bk, x.pk].join('~')).join('§'); if (k === letzte && neu.k === K.wer()) return; letzte = k; neu.k = K.wer(); K.laufend(L); };
  const hass = (h) => { if (!h || !h.states || !window.__kopfLeiste || (h === H && neu.k === window.__kopfLeiste.wer())) return; const erst = !H; H = h; let a = erst || !neu.k || neu.k !== window.__kopfLeiste.wer(); for (const e of IDS) if (alt[e] !== h.states[e]) { alt[e] = h.states[e]; a = true; } ankunft(); if (a) neu(); if (erst) { suche(); [2500, 8000].forEach((t) => setTimeout(suche, t)); } };
  window.__kopfInhalte = { hass };
  setInterval(suche, 60e3); document.addEventListener('visibilitychange', () => { if (!document.hidden) suche(); }); addEventListener('nachtbericht-gesehen', () => { if (nacht) { nacht = null; letzte = null; neu(); } });
  const start = (n) => { const ha = document.querySelector('home-assistant'); if (ha && ha.hass && window.__kopfLeiste) hass(ha.hass); else if (n < 60) setTimeout(() => start(n + 1), 500); }; start(0);
})();
