// bericht-card v0.1 (27.12.2026): Wochen-, Monats- und Jahresbericht (Test) + bericht-banner-card
(() => {
  const V = '0.1';
  const C = { green: '#30d158', yellow: '#ffd60a', orange: '#f56300', red: '#ff453a', purple: '#bf5af2', blue: '#0a84ff', cyan: 'rgb(64,200,224)', gray: '#8e8e93' };
  // Skala der Außentemperatur wie wetter-karte-card
  const TH = [[-5, [140, 52, 253]], [-2, [94, 92, 230]], [1, [10, 132, 255]], [6, [100, 210, 255]], [14, [48, 209, 88]], [19, [255, 214, 10]], [25, [255, 159, 10]], [30, [245, 99, 0]], [35, [255, 69, 58]]];
  const tc = (v) => {
    if (v <= TH[0][0]) return `rgb(${TH[0][1]})`;
    for (let i = 1; i < TH.length; i++) if (v <= TH[i][0]) { const a = TH[i - 1], b = TH[i], f = (v - a[0]) / (b[0] - a[0]); return `rgb(${a[1].map((x, k) => Math.round(x + (b[1][k] - x) * f))})`; }
    return `rgb(${TH[TH.length - 1][1]})`;
  };
  const S = {
    strom: ['sensor.bezug_stromnetz'], solar: ['sensor.system_alt_ertrag_gesamt', 'sensor.smart_plug_2212096903668551080548e1e9b26bfc_energy'],
    wasser: ['sensor.watermeter_value'], regen: ['sensor.gw1100a_v2_2_5_total_rain'], km: ['sensor.enyaq_kilometerstand'], sauger: ['sensor.p70_pro_ultra_total_cleaned_area'],
    temp: ['sensor.wohnen_wohnen_wohnen_aussen_temperature'], boe: ['sensor.gw1100a_v2_2_5_wind_gust'],
    tuer: ['sensor.bericht_haustur'], wasch: ['sensor.bericht_waschgange'], trockner: ['sensor.bericht_trockner'],
    hofP: ['sensor.bericht_hof_person'], hofT: ['sensor.bericht_hof_tier'], gartenP: ['sensor.bericht_garten_person'], gartenT: ['sensor.bericht_garten_tier'],
  };
  // solange die Zähler noch jung sind: die letzten Tage zusätzlich aus dem Verlauf zählen
  const AN = { von: ['off'], zu: 'on' }, LAUF = { von: ['off', 'on', 'programmed', 'waiting_to_start', 'program_ended'], zu: 'in_use' };
  const HIST = { tuer: ['binary_sensor.haustur', AN], wasch: ['sensor.waschmaschine', LAUF], trockner: ['sensor.waschetrockner', LAUF],
    hofP: ['binary_sensor.reolink_trackmix_poe_person', AN], hofT: ['binary_sensor.reolink_trackmix_poe_haustier', AN], gartenP: ['binary_sensor.garten_person_2', AN], gartenT: ['binary_sensor.garten_tier_2', AN] };
  const ARTEN = { woche: ['Woche', 'Wochenbericht'], monat: ['Monat', 'Monatsbericht'], jahr: ['Jahr', 'Jahresbericht'] };
  const MON = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
  const WT = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
  const tag0 = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const plus = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const key = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const kurz = (d) => `${d.getDate()}.${d.getMonth() + 1}.`;
  const kw = (d) => { const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())); t.setUTCDate(t.getUTCDate() + 4 - (t.getUTCDay() || 7)); return Math.ceil(((t - Date.UTC(t.getUTCFullYear(), 0, 1)) / 864e5 + 1) / 7); };
  const nf = (v, n = 0) => v == null || !isFinite(v) ? '–' : v.toLocaleString('de-DE', { minimumFractionDigits: n, maximumFractionDigits: n }).replace('-', '−');
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // ---------- Daten ----------
  async function laden(H) {
    const c = window.__bericht;
    if (c && Date.now() - c.zeit < 10 * 60e3) return c.p;
    const p = (async () => {
      const jetzt = new Date(), von = new Date(jetzt.getFullYear() - 2, 11, 1);
      const ids = [].concat(...Object.values(S));
      const roh = await H.callWS({ type: 'recorder/statistics_during_period', start_time: von.toISOString(), statistic_ids: ids, period: 'day', types: ['change', 'min', 'max', 'mean'], units: { energy: 'kWh', volume: 'm³', temperature: '°C' } });
      const D = {};   // D[name][tag] = { v, min, max, mean }
      for (const [n, liste] of Object.entries(S)) {
        const o = (D[n] = {});
        for (const id of liste) for (const r of roh[id] || []) {
          const k = key(new Date(r.start)), e = o[k] || (o[k] = {});
          if (r.change != null) e.v = (e.v || 0) + Math.max(0, r.change);
          if (r.min != null) e.min = r.min; if (r.max != null) e.max = r.max; if (r.mean != null) e.mean = r.mean;
        }
      }
      try {
        const start = plus(tag0(jetzt), -6);
        const h = await H.callWS({ type: 'history/history_during_period', start_time: start.toISOString(), entity_ids: Object.values(HIST).map((x) => x[0]), minimal_response: true, no_attributes: true, significant_changes_only: false });
        for (const [n, [id, regel]] of Object.entries(HIST)) {
          const z = {}; let alt = null;
          for (const s of h[id] || []) {
            const k = key(new Date((s.lc || s.lu) * 1000));
            if (alt === null) { alt = s.s; z[k] = z[k] || 0; continue; }
            z[k] = z[k] || 0; if (s.s === regel.zu && regel.von.includes(alt)) z[k]++; alt = s.s;
          }
          const erste = Object.keys(z).sort()[0], heute = key(jetzt);
          if (erste) for (let d = new Date(erste + 'T12:00'); key(d) <= heute; d = plus(d, 1)) {
            const k = key(d), v = z[k] || 0; if (!D[n][k] || v > (D[n][k].v || 0)) D[n][k] = { v };
          }
        }
      } catch (e) {}
      let sauna = null;
      try { const r = await H.callWS({ type: 'todo/item/list', entity_id: 'todo.sauna_tagebuch' });
        const it = (r.items || []).filter((i) => /^\d{4}-\d\d-\d\d$/.test(i.summary)).sort((a, b) => a.summary.localeCompare(b.summary)).pop();
        if (it) { const j = JSON.parse(it.description); sauna = { tag: it.summary, au: j.au, z: j.z, max: j.k && j.k.v ? Math.max(...j.k.v) : null }; } } catch (e) {}
      return { D, sauna };
    })();
    window.__bericht = { zeit: Date.now(), p }; p.catch(() => { window.__bericht = null; });
    return p;
  }

  // ---------- Zeiträume ----------
  function zeitraum(art, ab) {
    const h = tag0(new Date());
    let a, b;
    if (art === 'woche') { a = plus(h, -((h.getDay() + 6) % 7) + ab * 7); b = plus(a, 6); }
    else if (art === 'monat') { a = new Date(h.getFullYear(), h.getMonth() + ab, 1); b = new Date(a.getFullYear(), a.getMonth() + 1, 0); }
    else { a = new Date(h.getFullYear() + ab, 0, 1); b = new Date(a.getFullYear(), 11, 31); }
    const ende = b > h ? h : b, laeuft = b >= h;
    const tage = (x, y) => { const l = []; for (let d = x; d <= y; d = plus(d, 1)) l.push(key(d)); return l; };
    // gleicher Ausschnitt früher
    const vj = (d) => new Date(d.getFullYear() - 1, d.getMonth(), Math.min(d.getDate(), new Date(d.getFullYear() - 1, d.getMonth() + 1, 0).getDate()));
    const vm = (d) => new Date(d.getFullYear(), d.getMonth() - 1, Math.min(d.getDate(), new Date(d.getFullYear(), d.getMonth(), 0).getDate()));
    let vergleich;
    if (art === 'woche') vergleich = [['Vorwoche', (d) => plus(d, -7)], ['Vorjahr', (d) => plus(d, -364)]];
    else if (art === 'monat') vergleich = [['Vorjahr', vj], ['Vormonat', vm]];
    else vergleich = [[String(a.getFullYear() - 1), vj]];
    const voll = !laeuft;
    const teil = (f) => tage(f(a), voll && art === 'monat' ? (f === vm ? new Date(a.getFullYear(), a.getMonth(), 0) : f(ende)) : f(ende));
    // Balken: je Tag (Woche, Monat) bzw. je Monat (Jahr)
    let b_ = [];
    if (art === 'jahr') for (let m = 0; m < 12; m++) { const x = new Date(a.getFullYear(), m, 1), y = new Date(a.getFullYear(), m + 1, 0);
      b_.push({ x: MON[m][0], name: MON[m], tage: x > ende ? [] : tage(x, y > ende ? ende : y), vgl: vergleich.map(() => tage(new Date(x.getFullYear() - 1, m, 1), x > ende || y <= ende ? new Date(x.getFullYear() - 1, m + 1, 0) : vj(ende))) }); }
    else { const n = art === 'woche' ? 7 : b.getDate();
      for (let i = 0; i < n; i++) { const d = plus(a, i); b_.push({ x: art === 'woche' ? WT[d.getDay()] : (i === 0 || (i + 1) % 5 === 0 ? String(i + 1) : ''), name: `${WT[d.getDay()]} ${kurz(d)}`, tage: d > ende ? [] : [key(d)],
        vgl: vergleich.map(([, f]) => (art === 'monat' && f === vm && i >= new Date(a.getFullYear(), a.getMonth(), 0).getDate() ? [] : [key(f(d))])) }); } }
    const titel = art === 'woche' ? `KW ${kw(a)} · ${kurz(a)}–${kurz(b)}` : art === 'monat' ? `${MON[a.getMonth()]} ${a.getFullYear()}` : String(a.getFullYear());
    return { a, b, ende, laeuft, tage: tage(a, ende), vgl: vergleich.map(([n, f]) => ({ n, tage: teil(f) })), balken: b_, titel };
  }
  const werte = (o, tage, f = 'v') => tage.map((k) => o[k] && o[k][f]).filter((v) => v != null);
  const summe = (o, tage) => { const w = werte(o, tage); return w.length ? w.reduce((a, b) => a + b, 0) : null; };
  const maxi = (o, tage, f = 'max') => { const w = werte(o, tage, f); return w.length ? Math.max(...w) : null; };
  const mini = (o, tage, f = 'min') => { const w = werte(o, tage, f); return w.length ? Math.min(...w) : null; };
  const mittel = (o, tage) => { const w = werte(o, tage, 'mean'); return w.length ? w.reduce((a, b) => a + b, 0) / w.length : null; };
  const genug = (o, tage, f) => tage.length && werte(o, tage, f).length >= tage.length * 0.8;

  // ---------- Darstellung ----------
  // gut: 1 = mehr ist gut (grün), -1 = mehr ist schlecht (rot), 0 = neutral
  function chips(o, z, gut, agg = summe, f = 'v') {
    const jetzt = agg(o, z.tage);
    return z.vgl.map((v) => {
      const alt = genug(o, v.tage, f) ? agg(o, v.tage) : null;
      if (jetzt == null || alt == null || !alt) return `<span class="chip">${v.n}: –</span>`;
      const p = Math.round((jetzt - alt) / Math.abs(alt) * 100);
      const farbe = !gut || !p ? '' : (p > 0) === (gut > 0) ? ' g' : ' r';
      return `<span class="chip${farbe}">${p > 0 ? '▲' : p < 0 ? '▼' : '='} ${nf(Math.abs(p))} % ${v.n}</span>`;
    }).join('');
  }
  const W = 340, H_ = 96;
  const achse = (z) => { const n = z.balken.length, s = W / n; return z.balken.map((b, i) => b.x ? `<text x="${(i + .5) * s}" y="${H_ + 13}">${b.x}</text>` : '').join(''); };
  const treffer = (i, s) => `<rect x="${i * s}" y="0" width="${s}" height="${H_}" fill="transparent"/>`;
  const gruppe = (i, s, text, inhalt) => `<g class="bar" tabindex="0" role="button" data-i="${esc(text)}" aria-label="${esc(text)}" style="animation-delay:${(i * Math.min(60, 600 / 31)).toFixed(0)}ms">${treffer(i, s)}${inhalt}</g>`;
  const rund = (x, y, w, h, f) => h > 0 ? `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${Math.min(3, w / 2, h / 2)}" fill="${f}"/>` : '';
  const svg = (inhalt) => `<svg viewBox="0 0 ${W} ${H_ + 16}">${inhalt}</svg>`;
  function karte(titel, wert, chipHtml, grafik, legende) {
    return `<div class="box"><div class="bk"><span>${titel}</span><b>${wert}</b></div>${chipHtml ? `<div class="chips">${chipHtml}</div>` : ''}${grafik}<div class="inf">Balken antippen</div>${legende ? `<div class="leg">${legende}</div>` : ''}</div>`;
  }
  const leg = (f, t) => `<span><i style="background:${f}"></i>${t}</span>`;
  // einfache Balken mit grauem Vergleich
  function balken(titel, o, z, { farbe, einheit, n = 0, gut = 0, agg = summe, f = 'v', wertVon }) {
    const vi = Math.max(0, z.vgl.findIndex((v) => genug(o, v.tage, f)));
    const cur = z.balken.map((b) => agg(o, b.tage)), alt = z.balken.map((b) => agg(o, b.vgl[vi]));
    const ges = agg(o, z.tage);
    if (ges == null) return '';
    const max = Math.max(1e-9, ...cur.map((v) => v || 0), ...alt.map((v) => v || 0));
    const s = W / z.balken.length, hatAlt = alt.some((v) => v != null);
    const g = z.balken.map((b, i) => {
      const hv = (cur[i] || 0) / max * (H_ - 4), ha = (alt[i] || 0) / max * (H_ - 4);
      const bw = hatAlt ? s * .36 : s * .6, x = i * s + (hatAlt ? s * .12 : s * .2);
      const text = `${b.name}: ${cur[i] == null ? 'keine Daten' : nf(cur[i], n) + ' ' + einheit}${alt[i] == null ? '' : ` · ${z.vgl[vi].n} ${nf(alt[i], n)} ${einheit}`}`;
      return gruppe(i, s, text, (hatAlt ? rund(x, H_ - ha, bw, ha, 'rgba(142,142,147,.45)') : '') + rund(x + (hatAlt ? bw + s * .04 : 0), H_ - hv, bw, hv, typeof farbe === 'function' ? farbe(cur[i]) : farbe));
    }).join('');
    const haupt = typeof farbe === 'function' ? farbe(ges) : farbe;
    return karte(titel, `${nf(ges, n)} ${einheit}`, chips(o, z, gut, agg, f), svg(g + achse(z)), leg(haupt, wertVon || (z.laeuft ? 'Aktuell' : 'Zeitraum')) + (hatAlt ? leg('rgba(142,142,147,.7)', z.vgl[vi].n) : ''));
  }
  // Temperatur: schwebende Balken Tief–Hoch in den Temperaturfarben
  function temperatur(o, z) {
    const lo = mini(o, z.tage), hi = maxi(o, z.tage);
    if (lo == null || hi == null) return '';
    const vals = z.balken.map((b) => [mini(o, b.tage), maxi(o, b.tage)]);
    const u = Math.min(lo, 0) - 1, ob = Math.max(hi, 0) + 1, Y = (v) => 4 + (ob - v) / (ob - u) * (H_ - 8);
    const gid = 'bt' + Math.random().toString(36).slice(2, 8), stops = [];
    for (let k = 0; k <= 12; k++) stops.push(`<stop offset="${(k / 12).toFixed(3)}" stop-color="${tc(ob - (ob - u) * k / 12)}"/>`);
    const s = W / z.balken.length;
    const g = z.balken.map((b, i) => { const [a, c] = vals[i]; const bw = Math.min(14, s * .56);
      const text = a == null ? `${b.name}: keine Daten` : `${b.name}: ${nf(a, 1)}° bis ${nf(c, 1)}°`;
      return gruppe(i, s, text, a == null ? '' : rund(i * s + (s - bw) / 2, Y(c), bw, Math.max(3, Y(a) - Y(c)), `url(#${gid})`)); }).join('');
    const mt = mittel(o, z.tage);
    const d = z.vgl.map((v) => { const alt = genug(o, v.tage, 'mean') ? mittel(o, v.tage) : null; if (alt == null || mt == null) return `<span class="chip">${v.n}: –</span>`;
      const x = mt - alt; return `<span class="chip">${x > 0.05 ? '▲ ' : x < -0.05 ? '▼ ' : '= '}${nf(Math.abs(x), 1)}° ${v.n}</span>`; }).join('');
    return karte('Temperatur min / max', `<span style="color:${tc(lo)}">${nf(lo, 1)}°</span> <small>bis</small> <span style="color:${tc(hi)}">${nf(hi, 1)}°</span>`,
      `<span class="chip">Ø <b style="color:${tc(mt)}">${nf(mt, 1)}°</b></span>${d}`,
      svg(`<defs><linearGradient id="${gid}" x1="0" y1="${Y(ob)}" x2="0" y2="${Y(u)}" gradientUnits="userSpaceOnUse">${stops.join('')}</linearGradient></defs><line x1="0" x2="${W}" y1="${Y(0)}" y2="${Y(0)}" stroke="${C.blue}" stroke-opacity=".6" stroke-dasharray="3 3"/>${g}${achse(z)}`), '');
  }
  function kamera(titel, P, T, z) {
    const p = summe(P, z.tage), t = summe(T, z.tage);
    if (p == null && t == null) return '';
    const vp = z.balken.map((b) => summe(P, b.tage)), vt = z.balken.map((b) => summe(T, b.tage));
    const max = Math.max(1, ...vp.map((v) => v || 0), ...vt.map((v) => v || 0)), s = W / z.balken.length;
    const g = z.balken.map((b, i) => { const hp = (vp[i] || 0) / max * (H_ - 4), ht = (vt[i] || 0) / max * (H_ - 4);
      return gruppe(i, s, vp[i] == null && vt[i] == null ? `${b.name}: keine Daten` : `${b.name}: ${nf(vp[i] || 0)} × Person · ${nf(vt[i] || 0)} × Tier`, rund(i * s + s * .14, H_ - hp, s * .34, hp, C.red) + rund(i * s + s * .52, H_ - ht, s * .34, ht, C.yellow)); }).join('');
    return karte(titel, `<span style="color:${C.red}">${nf(p || 0)}</span> <small>Person</small> · <span style="color:${C.yellow}">${nf(t || 0)}</span> <small>Tier</small>`, '', svg(g + achse(z)), leg(C.red, 'Person') + leg(C.yellow, 'Tier'));
  }
  const kachel = (icon, farbe, wert, text) => `<div class="tile"><ha-icon icon="mdi:${icon}" style="color:${farbe}"></ha-icon><b>${wert}</b><span>${text}</span></div>`;
  function extrem(o, tage, f, wie) { let best = null; for (const k of tage) { const v = o[k] && o[k][f]; if (v != null && (!best || (wie === 'min' ? v < best[1] : v > best[1]))) best = [k, v]; } return best; }
  const am = (k) => { const d = new Date(k + 'T12:00'); return `${WT[d.getDay()]} ${kurz(d)}`; };
  function rekorde(D, z) {
    const t = z.tage, o = [];
    const r = (e, icon, farbe, wert, label) => { if (e) o.push(kachel(icon, farbe(e[1]), wert(e[1]), `${label} · ${am(e[0])}`)); };
    const fest = (f) => () => f;
    r(extrem(D.temp, t, 'max'), 'thermometer-high', tc, (v) => `${nf(v, 1)}°`, 'Wärmster Tag');
    r(extrem(D.temp, t, 'min', 'min'), 'thermometer-low', tc, (v) => `${nf(v, 1)}°`, 'Kältester Tag');
    const nass = extrem(D.regen, t, 'v'); if (nass && nass[1] >= .1) r(nass, 'weather-pouring', fest(C.blue), (v) => `${nf(v, 1)} mm`, 'Nassester Tag');
    r(extrem(D.boe, t, 'max'), 'weather-windy', (v) => (v >= 140 ? C.purple : v >= 105 ? C.red : v >= 65 ? C.orange : '#e5e5ea'), (v) => `${nf(v)} km/h`, 'Stärkste Böe');
    r(extrem(D.strom, t, 'v'), 'transmission-tower', fest(C.red), (v) => `${nf(v, 1)} kWh`, 'Meister Netzbezug');
    r(extrem(D.solar, t, 'v'), 'solar-power', fest(C.yellow), (v) => `${nf(v, 1)} kWh`, 'Bester Solartag');
    const km = extrem(D.km, t, 'v'); if (km && km[1] > 0) r(km, 'car-electric', fest(C.cyan), (v) => `${nf(v)} km`, 'Weiteste Fahrt');
    let lang = 0, lauf = 0; for (const k of t) { const v = D.regen[k] && D.regen[k].v; lauf = v != null && v < .2 ? lauf + 1 : 0; lang = Math.max(lang, lauf); }
    if (lang > 1) o.push(kachel('water-off', C.yellow, `${lang} Tage`, 'Längste Trockenphase'));
    const zahl = (bed) => t.filter((k) => D.temp[k] && bed(D.temp[k])).length;
    const heiss = zahl((e) => e.max >= 30), frost = zahl((e) => e.min < 0);
    if (heiss) o.push(kachel('sun-thermometer', C.red, String(heiss), 'Tage ab 30°'));
    if (frost) o.push(kachel('snowflake', C.blue, String(frost), frost === 1 ? 'Frosttag' : 'Frosttage'));
    return o.join('');
  }
  const seit = (o, z) => { const e = Object.keys(o).filter((k) => z.tage.includes(k)).sort()[0]; return e && e > z.tage[0] ? ` · seit ${kurz(new Date(e + 'T12:00'))}` : ''; };
  function funfacts(D, z) {
    const f = [], t = z.tage;
    const tuer = summe(D.tuer, t); if (tuer != null) f.push(kachel('door-open', C.green, `${nf(tuer)} ×`, `Haustür auf${seit(D.tuer, z)}`));
    const sol = summe(D.solar, t); if (sol) f.push(kachel('car-arrow-right', C.yellow, `≈ ${nf(sol / .19)} km`, 'so weit reicht der Solarstrom im Enyaq'));
    const km = summe(D.km, t); if (km) f.push(kachel('map-marker-distance', C.cyan, km >= 585 ? `${nf(km / 585, 1)} ×` : `${nf(km / 585 * 100)} %`, 'der Strecke Berlin–München gefahren'));
    const wa = summe(D.wasser, t); if (wa) f.push(kachel('bathtub-outline', C.blue, nf(wa * 1000 / 150), 'volle Badewannen Wasser'));
    const re = summe(D.regen, t); if (re) f.push(kachel('water', C.blue, `${nf(re * 100)} l`, 'Regen auf 100 m² Fläche'));
    const str = summe(D.strom, t); if (str) f.push(kachel('currency-eur', C.red, `≈ ${nf(str * .28)} €`, 'Netzstrom ohne Grundpreis'));
    const sa = summe(D.sauger, t); if (sa) f.push(kachel('robot-vacuum', C.green, `${nf(sa)} m²`, sa >= 261 ? `gesaugt – ${nf(sa / 261, 1)} Tennisplätze` : 'gesaugt'));
    const tr = t.filter((k) => D.regen[k] && D.regen[k].v < .2).length; if (tr) f.push(kachel('umbrella-closed', C.yellow, `${tr} von ${t.length}`, 'Tage ohne Regen'));
    return f.join('');
  }
  function inhalt({ D, sauna }, z, art, hass) {
    const sek = (titel, h) => (h ? `<div class="sek">${titel}</div>${h}` : '');
    const raster = (h) => (h ? `<div class="grid">${h}</div>` : '');
    const boeF = (v) => (v >= 140 ? C.purple : v >= 105 ? C.red : v >= 65 ? C.orange : '#e5e5ea');
    const wasch = summe(D.wasch, z.tage), trock = summe(D.trockner, z.tage);
    let sk = '';
    if (z.laeuft && sauna) { const n = Math.round((tag0(new Date()) - new Date(sauna.tag + 'T00:00')) / 864e5);
      sk += kachel('calendar-clock', C.orange, n === 0 ? 'heute' : n === 1 ? 'gestern' : `vor ${n} Tagen`, 'letzte Sauna');
      if (sauna.au) sk += kachel('water-thermometer', C.orange, esc(sauna.au), 'letzter Aufguss');
      if (sauna.z) sk += kachel('timer-outline', C.orange, esc(String(sauna.z).replace(/ Stunden?,?/, ' h').replace(/ Minuten?/, ' min')), 'Dauer');
      if (sauna.max) sk += kachel('thermometer-high', C.red, `${nf(sauna.max)} °C`, 'Höchstwert'); }
    const st = hass.states['counter.uber20'];
    if (art === 'jahr' && z.laeuft && st) sk += kachel('fire', C.orange, esc(st.state), 'Saunatage in diesem Jahr');
    return sek('Rekorde', raster(rekorde(D, z))) +
      sek('Wetter', temperatur(D.temp, z) + balken('Regen', D.regen, z, { farbe: C.blue, einheit: 'mm', n: 1 }) + balken('Stärkste Böen', D.boe, z, { farbe: boeF, einheit: 'km/h', agg: maxi, f: 'max' })) +
      sek('Energie &amp; Wasser', balken('Netzbezug', D.strom, z, { farbe: C.red, einheit: 'kWh', gut: -1 }) + balken('Solar', D.solar, z, { farbe: C.yellow, einheit: 'kWh', n: 1, gut: 1 }) + balken('Wasser', D.wasser, z, { farbe: C.blue, einheit: 'm³', n: 2, gut: -1 })) +
      sek('Enyaq', balken('Gefahren', D.km, z, { farbe: C.cyan, einheit: 'km' })) +
      sek('Kamera', kamera(`Hof${seit(D.hofP, z)}`, D.hofP, D.hofT, z) + kamera(`Garten${seit(D.gartenP, z)}`, D.gartenP, D.gartenT, z)) +
      sek('Wäsche', raster((wasch != null ? kachel('washing-machine', C.blue, nf(wasch), `Waschgänge${seit(D.wasch, z)}`) : '') + (trock != null ? kachel('tumble-dryer', C.blue, nf(trock), `Trockner-Ladungen${seit(D.trockner, z)}`) : ''))) +
      sek('Sauna', raster(sk)) + sek('Fun Facts', raster(funfacts(D, z)));
  }

  const CSS = `
    :host { display:block; }
    ha-card { padding:0 12px 14px; overflow:hidden; }
    .hd { display:flex; align-items:center; gap:10px; font-size:var(--ha-card-header-font-size,24px); line-height:48px; padding:12px 4px 0; letter-spacing:-.012em; }
    .nav { display:flex; align-items:center; justify-content:space-between; margin:8px 0 2px; }
    .nav button { border:0; background:rgba(118,118,128,.24); color:inherit; width:30px; height:30px; border-radius:15px; cursor:pointer; font-size:18px; line-height:30px; padding:0; }
    .nav button[disabled] { opacity:.3; cursor:default; }
    .nav span { font-size:14px; font-weight:600; text-align:center; }
    .nav small { display:block; font-size:11px; font-weight:400; color:var(--secondary-text-color); }
    .seg { display:flex; background:rgba(118,118,128,.24); border-radius:9px; padding:2px; margin-top:4px; }
    .seg button { flex:1; border:0; background:none; color:inherit; font:inherit; font-size:13px; padding:6px 0; border-radius:7px; cursor:pointer; }
    .seg button.on { background:#636366; color:#fff; font-weight:600; }
    .sek { font-size:15px; font-weight:600; margin:18px 4px 6px; }
    .grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(130px,1fr)); gap:6px; }
    .tile, .box { background:rgba(118,118,128,.12); border-radius:10px; }
    .tile { padding:10px; display:flex; flex-direction:column; gap:2px; min-width:0; }
    .tile ha-icon { --mdc-icon-size:20px; } .tile b { font-size:17px; overflow-wrap:anywhere; } .tile span { font-size:11px; color:var(--secondary-text-color); line-height:14px; }
    .box { padding:10px 10px 8px; margin-bottom:6px; }
    .bk { display:flex; justify-content:space-between; gap:8px; align-items:baseline; font-size:14px; } .bk b { font-size:15px; text-align:right; } .bk small { font-weight:400; font-size:11px; color:var(--secondary-text-color); }
    .chips { display:flex; flex-wrap:wrap; gap:4px; margin-top:6px; }
    .chip { font-size:11px; padding:2px 8px; border-radius:9px; background:rgba(118,118,128,.22); color:var(--secondary-text-color); }
    .chip.g { background:rgba(48,209,88,.22); color:${C.green}; } .chip.r { background:rgba(255,69,58,.22); color:${C.red}; }
    svg { display:block; width:100%; height:auto; margin-top:8px; overflow:visible; }
    svg text { font-size:10px; fill:var(--secondary-text-color); text-anchor:middle; font-family:inherit; }
    .bar { cursor:pointer; transform-box:fill-box; transform-origin:bottom; transform:scaleY(0); outline:none; }
    .box.go .bar { animation:up .6s cubic-bezier(.2,.8,.3,1) both; }
    .bar.sel { filter:brightness(1.45); }
    @keyframes up { from { transform:scaleY(0); } to { transform:scaleY(1); } }
    .inf { font-size:11px; color:var(--secondary-text-color); min-height:15px; margin-top:2px; text-align:center; }
    .inf.on { color:var(--primary-text-color); }
    .leg { display:flex; gap:12px; justify-content:center; font-size:10px; color:var(--secondary-text-color); margin-top:4px; }
    .leg i { display:inline-block; width:8px; height:8px; border-radius:2px; margin-right:4px; }
    .lade { padding:24px; text-align:center; color:var(--secondary-text-color); font-size:13px; }
    @media (prefers-reduced-motion:reduce) { .bar { transform:none; } .box.go .bar { animation:none; } }
  `;

  class BerichtCard extends HTMLElement {
    setConfig(c) { this._c = c || {}; this._art = ARTEN[this._c.art] ? this._c.art : 'woche'; this._ab = 0; }
    getCardSize() { return 12; }
    getGridOptions() { return { columns: 'full', rows: 'auto' }; }
    set hass(h) {
      this._hass = h;
      if (!this.shadowRoot) { this._build(); this._lade(); }
      else if (Date.now() - this._zeit > 10 * 60e3) this._lade();
    }
    _build() {
      const r = this.attachShadow({ mode: 'open' });
      r.innerHTML = `<style>${CSS}</style><ha-card><div class="hd">Bericht</div>
        <div class="seg">${Object.entries(ARTEN).map(([k, v]) => `<button data-art="${k}">${v[0]}</button>`).join('')}</div>
        <div class="nav"><button data-n="-1" aria-label="zurück">‹</button><span id="t"></span><button data-n="1" aria-label="weiter">›</button></div>
        <div id="in"><div class="lade">Lade Daten …</div></div></ha-card>`;
      r.addEventListener('click', (e) => {
        const p = e.composedPath();
        const b = p.find((x) => x.dataset && (x.dataset.art || x.dataset.n));
        if (b) { if (b.dataset.art) { this._art = b.dataset.art; this._ab = 0; } else this._ab = Math.min(0, this._ab + +b.dataset.n); this._render(); return; }
        this._zeige(p.find((x) => x.classList && x.classList.contains('bar')));
      });
      r.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { const g = e.composedPath()[0]; if (g.classList && g.classList.contains('bar')) { e.preventDefault(); this._zeige(g); } } });
      // Balken bauen sich erst auf, wenn die Grafik im Bild ist
      this._io = new IntersectionObserver((l) => l.forEach((x) => { if (x.isIntersecting) { x.target.classList.add('go'); this._io.unobserve(x.target); } }), { threshold: .2 });
    }
    _zeige(g) {
      if (!g) return;
      const box = g.closest('.box'), inf = box.querySelector('.inf');
      box.querySelectorAll('.bar.sel').forEach((x) => x.classList.remove('sel'));
      g.classList.add('sel'); inf.textContent = g.dataset.i; inf.classList.add('on');
    }
    zeigeArt(art) { this._art = art; this._ab = 0; if (this.shadowRoot) this._render(); }
    async _lade() {
      this._zeit = Date.now();
      try { this._d = await laden(this._hass); this._render(true); }
      catch (e) { this.shadowRoot.getElementById('in').innerHTML = `<div class="lade">Daten konnten nicht geladen werden.</div>`; this._zeit = 0; }
    }
    _render(still) {
      const r = this.shadowRoot, z = zeitraum(this._art, this._ab);
      r.querySelectorAll('.seg button').forEach((b) => b.classList.toggle('on', b.dataset.art === this._art));
      r.getElementById('t').innerHTML = `${z.titel}<small>${z.laeuft ? 'läuft noch · Vergleich bis zum gleichen Tag' : 'abgeschlossen'}</small>`;
      r.querySelector('[data-n="1"]').disabled = this._ab >= 0;
      if (!this._d) return;
      const html = inhalt(this._d, z, this._art, this._hass);
      const stand = this._art + this._ab + JSON.stringify([this._d.sauna, z.tage.length]);
      if (still && this._stand === stand) return;   // beim Nachladen nichts neu aufbauen
      this._stand = stand;
      r.getElementById('in').innerHTML = html;
      this._io.disconnect(); r.querySelectorAll('.box').forEach((b) => this._io.observe(b));
    }
  }

  // ---------- Banner ----------
  const POOL = {
    woche: ['Sieben Tage in bunten Balken', 'Schau, was die Woche gebracht hat', 'Deine Woche auf einen Blick', 'Kurz zurückblicken, bevor es weitergeht', 'Was lief diese Woche rund ums Haus?',
      'Die Zahlen sind frisch gezählt', 'Sonne, Regen, Strom – alles beisammen', 'Zeit für den Sonntagsrückblick', 'Wer hat diese Woche gewonnen: Sonne oder Regen?', 'Einmal durchscrollen lohnt sich'],
    monat: ['Ein ganzer Monat, sauber sortiert', 'Wie hat sich der Monat geschlagen?', 'Rekorde, Vergleiche und Fun Facts', 'Der Monat macht Kassensturz', 'Was war diesmal anders als sonst?',
      'Deine Monatsbilanz ist fertig', 'Zurückblättern mit vielen bunten Balken', 'Höchstwerte, Tiefstwerte, alles dabei', 'Bevor das Kalenderblatt fällt', 'Ein Blick zurück mit Vergleich'],
    jahr: ['Zwölf Monate auf einen Blick', 'Das war dein Jahr', 'Die großen Rekorde warten', 'Ein Jahr Wetter, Strom und Geschichten', 'Vorhang auf für den Jahresrückblick',
      'Was bleibt von diesem Jahr?', 'Erst zurückschauen, dann anstoßen', 'Die Bestenliste steht fest', 'Ein Jahr in bunten Balken', 'Mit Vergleich zum Vorjahr'],
  };
  const FARBE = { woche: C.blue, monat: C.green, jahr: C.yellow };
  const ICON = {
    woche: `<svg viewBox="0 0 24 24"><g fill="currentColor"><rect class="b b1" x="2" y="11" width="4" height="11" rx="1.5"/><rect class="b b2" x="7.3" y="6" width="4" height="16" rx="1.5"/><rect class="b b3" x="12.6" y="13" width="4" height="9" rx="1.5"/><rect class="b b4" x="18" y="3" width="4" height="19" rx="1.5"/></g></svg>`,
    monat: `<svg viewBox="0 0 24 24"><rect x="2.5" y="4" width="19" height="17.5" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M2.5 9h19M7.5 2v4M16.5 2v4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><g fill="currentColor">${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<rect class="f" style="animation-delay:${i * .25}s" x="${5 + (i % 4) * 3.8}" y="${11.3 + Math.floor(i / 4) * 4}" width="2.6" height="2.6" rx=".7"/>`).join('')}</g></svg>`,
    jahr: `<svg viewBox="0 0 24 24"><g class="pk"><path d="M7 3h10v6a5 5 0 0 1-10 0z" fill="currentColor"/><path d="M7 5H3.5v1.5A4 4 0 0 0 7.5 10.5M17 5h3.5v1.5a4 4 0 0 1-4 4" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 14v4M8 21h8M9.5 18.5h5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></g><circle class="fu u1" cx="4" cy="16" r="1.2" fill="#fff"/><circle class="fu u2" cx="20" cy="15" r="1" fill="#fff"/><circle class="fu u3" cx="20.5" cy="2" r="1.3" fill="#fff"/></svg>`,
  };
  const BCSS = `
    :host { display:block; } :host([hidden]) { display:none; }
    ha-card { overflow:hidden; }
    button { display:flex; align-items:center; gap:10px; width:100%; border:0; background:none; color:var(--primary-text-color); font:inherit; text-align:left; cursor:pointer; min-height:64px; padding:10px 12px 10px 10px; position:relative; }
    .ic { flex:none; width:40px; display:grid; place-items:center; position:relative; z-index:2; } .ic svg { width:28px; height:28px; overflow:visible; }
    .tx { flex:1; min-width:0; font-size:15px; line-height:20px; position:relative; z-index:2; } .tx small { display:block; font-size:13px; line-height:17px; color:var(--secondary-text-color); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    ha-icon { flex:none; color:var(--secondary-text-color); --mdc-icon-size:20px; position:relative; z-index:2; }
    .hg { position:absolute; right:34px; bottom:0; display:flex; align-items:flex-end; gap:5px; height:100%; pointer-events:none; }
    .hg i { width:5px; border-radius:3px 3px 0 0; transform-origin:bottom; opacity:.16; animation:welle 3.6s ease-in-out infinite; }
    .b { transform-box:fill-box; transform-origin:bottom; animation:wachs 3.6s ease-in-out infinite; } .b2 { animation-delay:.2s; } .b3 { animation-delay:.4s; } .b4 { animation-delay:.6s; }
    .f { animation:fuell 3.6s ease-in-out infinite; }
    .pk { transform-box:fill-box; transform-origin:bottom; animation:wink 3.2s ease-in-out infinite; }
    .fu { transform-box:fill-box; transform-origin:center; animation:funk 2.6s ease-in-out infinite; } .u2 { animation-delay:.9s; } .u3 { animation-delay:1.7s; }
    @keyframes welle { 0%,100% { transform:scaleY(.45); } 50% { transform:scaleY(1); } }
    @keyframes wachs { 0% { transform:scaleY(.25); } 30%,80% { transform:scaleY(1); } 100% { transform:scaleY(.25); } }
    @keyframes fuell { 0%,100% { opacity:.2; } 35%,75% { opacity:1; } }
    @keyframes wink { 0%,70%,100% { transform:rotate(0); } 76% { transform:rotate(-9deg); } 84% { transform:rotate(8deg); } 90% { transform:rotate(-4deg); } }
    @keyframes funk { 0%,100% { opacity:0; transform:scale(.4); } 50% { opacity:1; transform:scale(1.1); } }
    :host([data-ruhe]) * { animation-play-state:paused !important; }
    @media (prefers-reduced-motion:reduce) { * { animation:none !important; } }
  `;
  // wann ein Banner fällig ist: Woche sonntags, Monat am Monatsletzten, Jahr an Silvester – jeweils ab 18 Uhr
  function faellig(j = new Date()) {
    if (j.getHours() < 18) return null;
    const letzter = plus(j, 1).getDate() === 1;
    if (letzter && j.getMonth() === 11) return { art: 'jahr', id: `j${j.getFullYear()}` };
    if (letzter) return { art: 'monat', id: `m${j.getFullYear()}-${j.getMonth() + 1}` };
    if (j.getDay() === 0) return { art: 'woche', id: `w${key(j)}` };
    return null;
  }
  const gesehen = async (H) => { try { const r = await H.connection.sendMessagePromise({ type: 'frontend/get_user_data', key: 'bericht_gesehen' }); return (r && r.value) || ''; } catch (e) { return ''; } };
  function oeffnen(H, art) {
    const d = document.createElement('dialog');
    d.style.cssText = 'border:0;padding:0;background:transparent;width:min(520px,100vw);max-height:92vh;color:var(--primary-text-color)';
    const x = document.createElement('button'); x.textContent = 'Schließen';
    x.style.cssText = 'display:block;margin:0 auto 8px;border:0;border-radius:15px;height:30px;padding:0 18px;background:rgba(255,69,58,.85);color:#fff;font:inherit;cursor:pointer';
    const k = document.createElement('bericht-card'); k.setConfig({ art }); k.hass = H;
    k.style.cssText = '--ha-card-background:var(--card-background-color,#1c1c1e)';
    d.append(x, k); (document.querySelector('home-assistant').shadowRoot).append(d);
    const zu = () => { d.close(); d.remove(); };
    x.addEventListener('click', zu); d.addEventListener('click', (e) => { if (e.target === d) zu(); }); d.addEventListener('close', () => d.remove());
    d.showModal();
  }

  class BerichtBanner extends HTMLElement {
    setConfig(c) { this._c = c || {}; }
    getCardSize() { return 1; }
    getGridOptions() { return { columns: 'full', rows: 'auto' }; }
    connectedCallback() {
      this._iv = setInterval(() => this._pruefen(), 60e3);
      this._io = this._io || new IntersectionObserver((l) => this.toggleAttribute('data-ruhe', !l[l.length - 1].isIntersecting));
      this._io.observe(this);
    }
    disconnectedCallback() { clearInterval(this._iv); if (this._io) this._io.disconnect(); }
    set hass(h) { const erst = !this._hass; this._hass = h; if (erst) this._pruefen(); }
    _zeig(an) { if (this.hidden === !an && this._gemeldet) return; this._gemeldet = true; this.hidden = !an; this.dispatchEvent(new Event('card-visibility-changed', { bubbles: true, composed: true })); }
    async _pruefen() {
      if (!this._hass) return;
      let f = faellig();
      if (this._c.immer) { const art = ARTEN[this._c.art] ? this._c.art : 'woche'; f = { art, id: f && f.art === art ? f.id : `${art}-${key(new Date())}` }; }
      else if (f && (await gesehen(this._hass)).split(',').includes(f.id)) f = null;
      if (!f) { this._f = null; this._zeig(false); return; }
      if (this._f && this._f.id === f.id) return;
      this._f = f;
      if (!this.shadowRoot) this.attachShadow({ mode: 'open' }).addEventListener('click', () => this._tipp());
      const n = [...f.id].reduce((a, c) => a + c.charCodeAt(0), 0), farbe = FARBE[f.art];
      const titel = { woche: 'Wie war deine Woche?', monat: 'Wie war der Monat?', jahr: 'Wie war dein Jahr?' }[f.art];
      this.shadowRoot.innerHTML = `<style>${BCSS}</style><ha-card><button><span class="hg">${[18, 30, 22, 40, 26, 46, 34].map((h, i) => `<i style="height:${h}px;background:${farbe};animation-delay:${i * .25}s"></i>`).join('')}</span><span class="ic" style="color:${farbe}">${ICON[f.art]}</span><span class="tx">${titel}<small>${POOL[f.art][n % POOL[f.art].length]}</small></span><ha-icon icon="mdi:chevron-right"></ha-icon></button></ha-card>`;
      this._zeig(true);
    }
    async _tipp() {
      const f = this._f; if (!f) return;
      oeffnen(this._hass, f.art);
      if (this._c.immer) return;
      const alt = (await gesehen(this._hass)).split(',').filter(Boolean).slice(-6);
      try { await this._hass.connection.sendMessagePromise({ type: 'frontend/set_user_data', key: 'bericht_gesehen', value: [...alt, f.id].join(',') }); } catch (e) {}
      this._f = null; this._zeig(false);
    }
  }
  if (!customElements.get('bericht-card')) {
    customElements.define('bericht-card', BerichtCard);
    customElements.define('bericht-banner-card', BerichtBanner);
    window.customCards = window.customCards || [];
    window.customCards.push({ type: 'bericht-card', name: 'Bericht', description: 'Wochen-, Monats- und Jahresbericht' }, { type: 'bericht-banner-card', name: 'Bericht-Banner', description: 'Hinweis auf den neuen Bericht' });
    console.info(`bericht-card v${V}`);
  }
})();
