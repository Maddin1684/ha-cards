// bericht-card v0.3 (27.12.2026): Fun Facts zufällig aus großem Vorrat, window.bericht.oeffnen(hass, art)
// bericht-card v0.2 (27.12.2026): nur abgeschlossene Zeiträume, Abweichung je Balken mit echten Pfeilen, Sauna = Höchstwert, Banner mit Wetter-/Jahreszeit-Szenen und Silvester-Feuerwerk
// bericht-card v0.1 (27.12.2026): Wochen-, Monats- und Jahresbericht (Test) + bericht-banner-card
(() => {
  const V = '0.3';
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
    temp: ['sensor.wohnen_wohnen_wohnen_aussen_temperature'], sauna: ['sensor.saunatemp_sauna'], boe: ['sensor.gw1100a_v2_2_5_wind_gust'],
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
      const jetzt = new Date(), von = new Date(jetzt.getFullYear() - 3, 0, 1);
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
      return { D };
    })();
    window.__bericht = { zeit: Date.now(), p }; p.catch(() => { window.__bericht = null; });
    return p;
  }

  // ---------- Zeiträume (nur abgeschlossene: ab = -1 ist der letzte) ----------
  function zeitraum(art, ab) {
    const h = tag0(new Date());
    let a, b;
    if (art === 'woche') { a = plus(h, -((h.getDay() + 6) % 7) + ab * 7); b = plus(a, 6); }
    else if (art === 'monat') { a = new Date(h.getFullYear(), h.getMonth() + ab, 1); b = new Date(a.getFullYear(), a.getMonth() + 1, 0); }
    else { a = new Date(h.getFullYear() + ab, 0, 1); b = new Date(a.getFullYear(), 11, 31); }
    const tage = (x, y) => { const l = []; for (let d = x; d <= y; d = plus(d, 1)) l.push(key(d)); return l; };
    const Y = a.getFullYear(), M = a.getMonth();
    let vergleich, balken;
    if (art === 'woche') {
      vergleich = [['Vorwoche', tage(plus(a, -7), plus(b, -7))], ['Vorjahr', tage(plus(a, -364), plus(b, -364))]];
      balken = [0, 1, 2, 3, 4, 5, 6].map((i) => { const d = plus(a, i);
        return { x: WT[d.getDay()], name: `${WT[d.getDay()]} ${kurz(d)}`, tage: [key(d)], vgl: [[key(plus(d, -7))], [key(plus(d, -364))]] }; });
    } else if (art === 'monat') {
      const monat = (y, m) => tage(new Date(y, m, 1), new Date(y, m + 1, 0));
      vergleich = [['Vorjahr', monat(Y - 1, M)], ['Vormonat', monat(Y, M - 1)]];
      balken = [];   // je 7 Tage ein Balken
      for (let t = 1; t <= b.getDate(); t += 7) { const e = Math.min(t + 6, b.getDate());
        const teil = (liste) => liste.slice(t - 1, t + 6);
        balken.push({ x: `${t}.–${e}.`, name: `${t}.–${e}.${M + 1}.`, tage: tage(new Date(Y, M, t), new Date(Y, M, e)), vgl: vergleich.map((v) => teil(v[1])) }); }
    } else {
      const monat = (y, m) => tage(new Date(y, m, 1), new Date(y, m + 1, 0));
      vergleich = [[String(Y - 1), tage(new Date(Y - 1, 0, 1), new Date(Y - 1, 11, 31))]];
      balken = MON.map((n, m) => ({ x: n[0], name: n, tage: monat(Y, m), vgl: [monat(Y - 1, m)] }));
    }
    const titel = art === 'woche' ? `KW ${kw(a)} · ${kurz(a)}–${kurz(b)}` : art === 'monat' ? `${MON[M]} ${Y}` : String(Y);
    return { a, b, tage: tage(a, b), vgl: vergleich.map(([n, t]) => ({ n, tage: t })), balken, titel };
  }
  const werte = (o, tage, f = 'v') => tage.map((k) => o[k] && o[k][f]).filter((v) => v != null);
  const summe = (o, tage) => { const w = werte(o, tage); return w.length ? w.reduce((a, b) => a + b, 0) : null; };
  const maxi = (o, tage, f = 'max') => { const w = werte(o, tage, f); return w.length ? Math.max(...w) : null; };
  const mini = (o, tage, f = 'min') => { const w = werte(o, tage, f); return w.length ? Math.min(...w) : null; };
  const mittel = (o, tage) => { const w = werte(o, tage, 'mean'); return w.length ? w.reduce((a, b) => a + b, 0) / w.length : null; };
  const genug = (o, tage, f) => tage.length && werte(o, tage, f).length >= tage.length * 0.8;

  // ---------- Darstellung ----------
  // echter Pfeil (Schaft + Spitze): 1 hoch, -1 runter, 0 gleich
  const PFEIL = 'M5 0L10 5H6.6V11H3.4V5H0Z';
  const dreh = (r) => (r > 0 ? 0 : r < 0 ? 180 : 90);
  const pfeil = (r) => `<svg class="pf" viewBox="0 -.5 10 12"><path d="${PFEIL}" transform="rotate(${dreh(r)} 5 5.5)"/></svg>`;
  const TON = (p, gut) => (!gut || !p ? ['#c7c7cc', 'rgba(142,142,147,.28)'] : (p > 0) === (gut > 0) ? [C.green, 'rgba(48,209,88,.22)'] : [C.red, 'rgba(255,69,58,.22)']);
  // gut: 1 = mehr ist gut (grün), -1 = mehr ist schlecht (rot), 0 = neutral
  function chips(o, z, gut, agg = summe, f = 'v') {
    const jetzt = agg(o, z.tage);
    return z.vgl.map((v) => {
      const alt = genug(o, v.tage, f) ? agg(o, v.tage) : null;
      if (jetzt == null || alt == null || !alt) return `<span class="chip">${v.n}: –</span>`;
      const p = Math.round((jetzt - alt) / Math.abs(alt) * 100);
      const farbe = !gut || !p ? '' : (p > 0) === (gut > 0) ? ' g' : ' r';
      return `<span class="chip${farbe}">${pfeil(Math.sign(p))}${nf(Math.abs(p))} % ${v.n}</span>`;
    }).join('');
  }
  const W = 340, H_ = 108, KOPF = 18;
  const achse = (z) => { const s = W / z.balken.length; return z.balken.map((b, i) => `<text x="${(i + .5) * s}" y="${H_ + 13}">${b.x}</text>`).join(''); };
  // Etikett mit Pfeil über einem Balken
  function etikett(cx, y, r, text, [farbe, grund], eng) {
    const fs = eng ? 7.5 : 9.5, pw = eng ? 4.5 : 6, tw = text.length * fs * .56, w = pw + 1.5 + tw + (eng ? 1 : 8), x = cx - w / 2;
    const k = pw / 10;
    return `<rect x="${x.toFixed(1)}" y="${(y - 14).toFixed(1)}" width="${w.toFixed(1)}" height="12" rx="4" fill="${grund}"/>` +
      `<path d="${PFEIL}" fill="${farbe}" transform="translate(${(x + (eng ? .5 : 3.5)).toFixed(1)} ${(y - 8 - 5.5 * k).toFixed(1)}) scale(${k}) rotate(${dreh(r)} 5 5.5)"/>` +
      `<text class="et" x="${(x + (eng ? .5 : 3.5) + pw + 1.5).toFixed(1)}" y="${(y - 4.8).toFixed(1)}" style="font-size:${fs}px;fill:${farbe}">${text}</text>`;
  }
  const treffer = (i, s) => `<rect x="${i * s}" y="0" width="${s}" height="${H_}" fill="transparent"/>`;
  const gruppe = (i, s, text, inhalt) => `<g class="bar" tabindex="0" role="button" data-i="${esc(text)}" aria-label="${esc(text)}" style="animation-delay:${i * 45}ms">${treffer(i, s)}${inhalt}</g>`;
  const rund = (x, y, w, h, f) => h > 0 ? `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${Math.min(3, w / 2, h / 2)}" fill="${f}"/>` : '';
  const svg = (inhalt) => `<svg viewBox="0 0 ${W} ${H_ + 16}">${inhalt}</svg>`;
  function karte(titel, wert, chipHtml, grafik, legende) {
    return `<div class="box"><div class="bk"><span>${titel}</span><b>${wert}</b></div>${chipHtml ? `<div class="chips">${chipHtml}</div>` : ''}${grafik}<div class="inf">Balken antippen</div>${legende ? `<div class="leg">${legende}</div>` : ''}</div>`;
  }
  const leg = (f, t) => `<span><i style="background:${f}"></i>${t}</span>`;
  // Balken mit grauem Vergleich und Abweichung je Balken
  function balken(titel, o, z, { farbe, einheit, n = 0, gut = 0, agg = summe, f = 'v' }) {
    const ges = agg(o, z.tage);
    if (ges == null) return '';
    const vi = Math.max(0, z.vgl.findIndex((v) => genug(o, v.tage, f)));
    const cur = z.balken.map((b) => agg(o, b.tage)), alt = z.balken.map((b) => agg(o, b.vgl[vi]));
    const max = Math.max(1e-9, ...cur.map((v) => v || 0), ...alt.map((v) => v || 0));
    const s = W / z.balken.length, hatAlt = alt.some((v) => v != null);
    const g = z.balken.map((b, i) => {
      const hv = (cur[i] || 0) / max * (H_ - KOPF), ha = (alt[i] || 0) / max * (H_ - KOPF);
      const bw = Math.min(22, hatAlt ? s * .36 : s * .6), x = i * s + (s - (hatAlt ? bw * 2 + 1.5 : bw)) / 2;
      const text = `${b.name}: ${cur[i] == null ? 'keine Daten' : nf(cur[i], n) + ' ' + einheit}${alt[i] == null ? '' : ` · ${z.vgl[vi].n} ${nf(alt[i], n)} ${einheit}`}`;
      let tag = '';
      if (cur[i] != null && alt[i] && genug(o, b.vgl[vi], f) && genug(o, b.tage, f)) {
        // ungleich lange Abschnitte (Monatsende) je Tag vergleichen
        const je = agg === summe ? b.vgl[vi].length / b.tage.length : 1;
        const p = Math.round((cur[i] * je - alt[i]) / Math.abs(alt[i]) * 100);
        tag = etikett(i * s + s / 2, H_ - Math.max(hv, ha), Math.sign(p), Math.abs(p) > 999 ? '>999' : `${nf(Math.abs(p))}%`, TON(p, gut), s < 36);
      }
      return gruppe(i, s, text, (hatAlt ? rund(x, H_ - ha, bw, ha, 'rgba(142,142,147,.45)') : '') + rund(x + (hatAlt ? bw + 1.5 : 0), H_ - hv, bw, hv, typeof farbe === 'function' ? farbe(cur[i]) : farbe) + tag);
    }).join('');
    const haupt = typeof farbe === 'function' ? farbe(ges) : farbe;
    return karte(titel, `${nf(ges, n)} ${einheit}`, chips(o, z, gut, agg, f), svg(g + achse(z)), leg(haupt, 'Zeitraum') + (hatAlt ? leg('rgba(142,142,147,.7)', z.vgl[vi].n) : ''));
  }
  // Temperatur: schwebende Balken Tief–Hoch in den Temperaturfarben, Etikett = Unterschied im Mittel
  function temperatur(o, z) {
    const lo = mini(o, z.tage), hi = maxi(o, z.tage);
    if (lo == null || hi == null) return '';
    const vals = z.balken.map((b) => [mini(o, b.tage), maxi(o, b.tage)]);
    const u = Math.min(lo, 0) - 1, ob = Math.max(hi, 0) + 1, Y = (v) => KOPF + (ob - v) / (ob - u) * (H_ - KOPF - 4);
    const gid = 'bt' + Math.random().toString(36).slice(2, 8), stops = [];
    for (let k = 0; k <= 12; k++) stops.push(`<stop offset="${(k / 12).toFixed(3)}" stop-color="${tc(ob - (ob - u) * k / 12)}"/>`);
    const s = W / z.balken.length, vi = Math.max(0, z.vgl.findIndex((v) => genug(o, v.tage, 'mean')));
    const g = z.balken.map((b, i) => { const [a, c] = vals[i]; const bw = Math.min(14, s * .56);
      const text = a == null ? `${b.name}: keine Daten` : `${b.name}: ${nf(a, 1)}° bis ${nf(c, 1)}°`;
      let tag = '';
      if (a != null && genug(o, b.vgl[vi], 'mean')) { const x = mittel(o, b.tage) - mittel(o, b.vgl[vi]);
        tag = etikett(i * s + s / 2, Y(c), Math.abs(x) < .05 ? 0 : Math.sign(x), `${nf(Math.abs(x), 1)}°`, TON(0, 0), s < 36); }
      return gruppe(i, s, text, a == null ? '' : rund(i * s + (s - bw) / 2, Y(c), bw, Math.max(3, Y(a) - Y(c)), `url(#${gid})`) + tag); }).join('');
    const mt = mittel(o, z.tage);
    const d = z.vgl.map((v) => { const alt = genug(o, v.tage, 'mean') ? mittel(o, v.tage) : null; if (alt == null || mt == null) return `<span class="chip">${v.n}: –</span>`;
      const x = mt - alt; return `<span class="chip">${pfeil(Math.abs(x) < .05 ? 0 : Math.sign(x))}${nf(Math.abs(x), 1)}° ${v.n}</span>`; }).join('');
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
  // Fun Facts: großer Vorrat, je Öffnen zufällig 6 davon
  const zufall = (s) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return (h >>> 0) / 4294967296; };
  function funfacts(D, z, wurf) {
    const f = [], t = z.tage, n = t.length;
    const add = (id, icon, farbe, wert, text) => f.push([zufall(wurf + id), kachel(icon, farbe, wert, text)]);
    const tuer = summe(D.tuer, t);
    if (tuer) { add('tuer', 'door-open', C.green, `${nf(tuer)} ×`, `Haustür auf${seit(D.tuer, z)}`);
      add('tuertag', 'door-sliding', C.green, nf(tuer / werte(D.tuer, t).length, 1), 'mal am Tag ging die Haustür auf'); }
    const sol = summe(D.solar, t);
    if (sol) { add('solkm', 'car-arrow-right', C.yellow, `≈ ${nf(sol / .19)} km`, 'so weit reicht der Solarstrom im Enyaq');
      add('solkaffee', 'coffee', C.yellow, `≈ ${nf(sol * 40)}`, 'Tassen Kaffee aus eigenem Solarstrom');
      add('solwasch', 'washing-machine', C.yellow, `≈ ${nf(sol / .8)}`, 'Waschgänge aus Solarstrom möglich');
      add('soltv', 'television', C.yellow, `≈ ${nf(sol / .1)} h`, 'Fernsehen mit Sonnenstrom');
      add('soleur', 'piggy-bank-outline', C.green, `≈ ${nf(sol * .28)} €`, 'ist der Solarstrom wert'); }
    const km = summe(D.km, t);
    if (km) { add('bm', 'map-marker-distance', C.cyan, km >= 585 ? `${nf(km / 585, 1)} ×` : `${nf(km / 585 * 100)} %`, 'der Strecke Berlin–München gefahren');
      add('feld', 'soccer-field', C.cyan, `≈ ${nf(km * 1000 / 105)}`, 'Fußballfelder lang ist die gefahrene Strecke');
      add('kmtag', 'speedometer', C.cyan, `${nf(km / n)} km`, 'im Schnitt pro Tag gefahren');
      add('erde', 'earth', C.cyan, `${nf(km / 40075 * 100, km < 4000 ? 2 : 1)} %`, 'einer Erdumrundung im Enyaq'); }
    const wa = summe(D.wasser, t);
    if (wa) { add('wanne', 'bathtub-outline', C.blue, nf(wa * 1000 / 150), 'volle Badewannen Wasser');
      add('kisten', 'bottle-soda-outline', C.blue, `≈ ${nf(wa * 1000 / 8.4)}`, 'Kisten Sprudel entsprechen dem Wasser');
      add('watag', 'water-pump', C.blue, `${nf(wa * 1000 / werte(D.wasser, t).length)} l`, 'Wasser im Schnitt pro Tag'); }
    const re = summe(D.regen, t);
    if (re) { add('regen', 'water', C.blue, `${nf(re * 100)} l`, 'Regen auf 100 m² Fläche');
      add('eimer', 'pail-outline', C.blue, nf(re * 100 / 10), 'volle Eimer Regen von 100 m²'); }
    const tr = t.filter((k) => D.regen[k] && D.regen[k].v < .2).length; if (tr) add('trocken', 'umbrella-closed', C.yellow, `${tr} von ${n}`, 'Tage ohne Regen');
    const str = summe(D.strom, t);
    if (str) { add('eur', 'currency-eur', C.red, `≈ ${nf(str * .28)} €`, 'Netzstrom ohne Grundpreis');
      add('strtag', 'flash', C.red, `${nf(str / werte(D.strom, t).length, 1)} kWh`, 'Netzstrom im Schnitt pro Tag'); }
    const sa = summe(D.sauger, t);
    if (sa) { add('sauger', 'robot-vacuum', C.green, `${nf(sa)} m²`, 'vom Sauger geschafft');
      if (sa >= 261) add('tennis', 'tennis', C.green, nf(sa / 261, 1), 'Tennisplätze hat der Sauger gereinigt'); }
    const lo = mini(D.temp, t), hi = maxi(D.temp, t); if (lo != null && hi != null) add('spanne', 'swap-vertical', tc(hi), `${nf(hi - lo, 1)}°`, 'lagen zwischen kältestem und wärmstem Moment');
    const boe = maxi(D.boe, t); if (boe) add('boe', 'weather-windy-variant', C.orange, `${nf(boe / 3.6)} m/s`, 'so schnell war die stärkste Böe');
    const tier = (summe(D.hofT, t) || 0) + (summe(D.gartenT, t) || 0); if (tier) add('tier', 'paw', C.yellow, `${nf(tier)} ×`, 'Tierbesuch vor der Kamera');
    const wg = summe(D.wasch, t); if (wg) add('kg', 'tshirt-crew-outline', C.blue, `≈ ${nf(wg * 6)} kg`, 'Wäsche gewaschen (6 kg je Gang)');
    return f.sort((a, b) => a[0] - b[0]).slice(0, 6).map((x) => x[1]).join('');
  }
  function inhalt({ D }, z, art, wurf) {
    const sek = (titel, h) => (h ? `<div class="sek">${titel}</div>${h}` : '');
    const raster = (h) => (h ? `<div class="grid">${h}</div>` : '');
    const boeF = (v) => (v >= 140 ? C.purple : v >= 105 ? C.red : v >= 65 ? C.orange : '#e5e5ea');
    const wasch = summe(D.wasch, z.tage), trock = summe(D.trockner, z.tage);
    // Sauna: in der Woche nur der Höchstwert
    let sk = '';
    const heiss = extrem(D.sauna, z.tage, 'max');
    if (heiss && heiss[1] >= 50) {
      sk = kachel('thermometer-high', C.red, `${nf(heiss[1])} °C`, `Höchstwert · ${am(heiss[0])}`);
      if (art !== 'woche') sk += kachel('fire', C.orange, nf(z.tage.filter((k) => D.sauna[k] && D.sauna[k].max >= 60).length), `Saunatage${seit(D.sauna, z)}`);
    }
    return sek('Rekorde', raster(rekorde(D, z))) +
      sek('Wetter', temperatur(D.temp, z) + balken('Regen', D.regen, z, { farbe: C.blue, einheit: 'mm', n: 1 }) + balken('Stärkste Böen', D.boe, z, { farbe: boeF, einheit: 'km/h', agg: maxi, f: 'max' })) +
      sek('Energie &amp; Wasser', balken('Netzbezug', D.strom, z, { farbe: C.red, einheit: 'kWh', gut: -1 }) + balken('Solar', D.solar, z, { farbe: C.yellow, einheit: 'kWh', n: 1, gut: 1 }) + balken('Wasser', D.wasser, z, { farbe: C.blue, einheit: 'm³', n: 2, gut: -1 })) +
      sek('Enyaq', balken('Gefahren', D.km, z, { farbe: C.cyan, einheit: 'km' })) +
      sek('Kamera', kamera(`Hof${seit(D.hofP, z)}`, D.hofP, D.hofT, z) + kamera(`Garten${seit(D.gartenP, z)}`, D.gartenP, D.gartenT, z)) +
      sek('Wäsche', raster((wasch != null ? kachel('washing-machine', C.blue, nf(wasch), `Waschgänge${seit(D.wasch, z)}`) : '') + (trock != null ? kachel('tumble-dryer', C.blue, nf(trock), `Trockner-Ladungen${seit(D.trockner, z)}`) : ''))) +
      sek('Sauna', raster(sk)) + sek('Fun Facts', raster(funfacts(D, z, wurf + art + z.titel)));
  }

  const CSS = `
    :host { display:block; }
    ha-card { padding:0 12px 14px; overflow:hidden; }
    .hd { display:flex; align-items:center; gap:10px; font-size:var(--ha-card-header-font-size,24px); line-height:48px; padding:12px 4px 0; letter-spacing:-.012em; }
    .nav { display:flex; align-items:center; justify-content:space-between; margin:8px 0 2px; }
    .nav button { border:0; background:rgba(118,118,128,.24); color:inherit; width:30px; height:30px; border-radius:15px; cursor:pointer; font-size:18px; line-height:30px; padding:0; }
    .nav button[disabled] { opacity:.3; cursor:default; }
    .nav span { font-size:14px; font-weight:600; text-align:center; }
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
    svg.pf { display:inline-block; width:8px; height:10px; margin:0 3px 0 0; vertical-align:-1px; fill:currentColor; }
    svg text.et { text-anchor:start; font-weight:600; }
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
    setConfig(c) { this._c = c || {}; this._wurf = String(Math.random()); this._art = ARTEN[this._c.art] ? this._c.art : 'woche'; this._ab = -1; }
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
        if (b) { if (b.dataset.art) { this._art = b.dataset.art; this._ab = -1; } else this._ab = Math.min(-1, this._ab + +b.dataset.n); this._render(); return; }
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
    zeigeArt(art) { this._art = art; this._ab = -1; if (this.shadowRoot) this._render(); }
    async _lade() {
      this._zeit = Date.now();
      try { this._d = await laden(this._hass); this._render(true); }
      catch (e) { this.shadowRoot.getElementById('in').innerHTML = `<div class="lade">Daten konnten nicht geladen werden.</div>`; this._zeit = 0; }
    }
    _render(still) {
      const r = this.shadowRoot, z = zeitraum(this._art, this._ab);
      r.querySelectorAll('.seg button').forEach((b) => b.classList.toggle('on', b.dataset.art === this._art));
      r.getElementById('t').textContent = z.titel;
      r.querySelector('[data-n="1"]').disabled = this._ab >= -1;
      if (!this._d) return;
      const html = inhalt(this._d, z, this._art, this._wurf);
      const stand = this._art + this._ab + z.titel;
      if (still && this._stand === stand) return;   // beim Nachladen nichts neu aufbauen
      this._stand = stand;
      r.getElementById('in').innerHTML = html;
      this._io.disconnect(); r.querySelectorAll('.box').forEach((b) => this._io.observe(b));
    }
  }

  // ---------- Banner ----------
  const POOL = {
    woche: ['Sieben Tage in bunten Balken', 'Schau, was die Woche gebracht hat', 'Deine Woche auf einen Blick', 'Kurz zurückblicken, bevor es weitergeht', 'Was lief diese Woche rund ums Haus?',
      'Die Zahlen sind frisch gezählt', 'Sonne, Regen, Strom – alles beisammen', 'Neue Woche, erst ein Blick zurück', 'Wer hat gewonnen: Sonne oder Regen?', 'Einmal durchscrollen lohnt sich'],
    monat: ['Ein ganzer Monat, sauber sortiert', 'Wie hat sich der Monat geschlagen?', 'Rekorde, Vergleiche und Fun Facts', 'Der Monat macht Kassensturz', 'Was war diesmal anders als sonst?',
      'Deine Monatsbilanz ist fertig', 'Zurückblättern mit vielen bunten Balken', 'Höchstwerte, Tiefstwerte, alles dabei', 'Neues Kalenderblatt, alter Monat im Blick', 'Ein Blick zurück mit Vergleich'],
    jahr: ['Zwölf Monate auf einen Blick', 'Das war dein Jahr', 'Die großen Rekorde warten', 'Ein Jahr Wetter, Strom und Geschichten', 'Vorhang auf für den Jahresrückblick',
      'Was bleibt von diesem Jahr?', 'Angestoßen? Dann jetzt zurückschauen', 'Die Bestenliste steht fest', 'Ein Jahr in bunten Balken', 'Mit Vergleich zum Vorjahr'],
  };
  const FARBE = { woche: C.blue, monat: C.green, jahr: C.yellow };
  // besondere Sätze, wenn die Szene etwas erzählt
  const SZSATZ = {
    sturm: ['Es war stürmisch – schau rein', 'Die Woche hatte ordentlich Wind', 'Da hat es gut gepustet'],
    regen: ['Eine nasse Woche zum Nachlesen', 'Der Regenmesser hatte zu tun', 'Schirm zu, Rückblick auf'],
    schnee: ['Frostige Tage liegen hinter dir', 'Kalt war’s – hier die Bilanz', 'Es wurde richtig frisch'],
    sonne: ['Heiße Tage, klare Zahlen', 'Die Sonne hat geliefert', 'Sommerwoche im Rückblick'],
  };
  const JAHRESZEIT = ['schnee', 'schnee', 'fruehling', 'fruehling', 'fruehling', 'sonne', 'sonne', 'sonne', 'herbst', 'herbst', 'herbst', 'schnee'];
  const teil = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  // feste Streuung, damit nichts springt
  const x_ = (i, n) => (8 + ((i * 37) % n) * 84 / n).toFixed(1);
  function szeneHtml(sz, farbe) {
    if (sz === 'regen') return teil(16, (i) => `<i class="tr" style="left:${x_(i, 16)}%;animation-delay:-${(i * .17).toFixed(2)}s"></i>`);
    if (sz === 'schnee') return teil(14, (i) => `<i class="fl" style="left:${x_(i, 14)}%;width:${3 + i % 3}px;height:${3 + i % 3}px;animation-delay:-${(i * .53).toFixed(2)}s"></i>`);
    if (sz === 'sturm') return teil(7, (i) => `<i class="wi" style="top:${10 + (i * 23) % 76}%;width:${24 + (i % 3) * 16}px;animation-delay:-${(i * .41).toFixed(2)}s"></i>`);
    if (sz === 'fruehling' || sz === 'herbst') { const f = sz === 'herbst' ? [C.orange, '#ff9f0a', C.red] : ['#ff9ac1', '#ffd1e0', '#ff7fb0'];
      return teil(11, (i) => `<i class="bl" style="left:${x_(i, 11)}%;background:${f[i % 3]};animation-delay:-${(i * .61).toFixed(2)}s"></i>`); }
    if (sz === 'sonne') return `<span class="so"><span class="st">${teil(8, (i) => `<i style="transform:rotate(${i * 45}deg) translateY(-22px)"></i>`)}</span><em></em></span>`;
    if (sz === 'feuerwerk') { const R = [[48, 34, C.yellow, 0], [66, 62, '#ff453a', .7], [80, 30, '#30d158', 1.4], [90, 66, '#0a84ff', 2.1], [33, 68, '#bf5af2', 1.05]];
      return R.map(([x, y, c, d]) => `<span class="fw" style="left:${x}%;top:${y}%"><u style="background:${c};animation-delay:${d}s"></u>${teil(12, (i) => `<b style="transform:rotate(${i * 30}deg)"><i style="background:${c};animation-delay:${d}s"></i></b>`)}</span>`).join(''); }
    return `<span class="hg">${[18, 30, 22, 40, 26, 46, 34].map((h, i) => `<i style="height:${h}px;background:${farbe};animation-delay:${i * .25}s"></i>`).join('')}</span>`;
  }
  // Szene der Woche aus dem Wetter der letzten Woche
  function wochenSzene(D) {
    const t = zeitraum('woche', -1).tage;
    if (maxi(D.boe, t) >= 65) return 'sturm';
    if (mini(D.temp, t) != null && mini(D.temp, t) < 0) return 'schnee';
    if (maxi(D.temp, t) >= 27) return 'sonne';
    if (summe(D.regen, t) >= 15) return 'regen';
    return 'balken';
  }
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
    .sz { position:absolute; inset:0; overflow:hidden; pointer-events:none; }
    button.jahr { min-height:92px; }
    .tr, .fl, .wi, .bl { position:absolute; display:block; }
    .tr { top:0; width:1.5px; height:11px; border-radius:1px; background:#0a84ff; opacity:.55; animation:fall 1.1s linear infinite; }
    .fl { top:0; border-radius:50%; background:#fff; opacity:.6; animation:flocke 5s linear infinite; }
    .wi { left:0; height:2px; border-radius:1px; background:#f56300; opacity:0; animation:wind 2.6s ease-in infinite; }
    .bl { top:0; width:7px; height:5px; border-radius:7px 1px 7px 1px; opacity:.75; animation:blatt 6s linear infinite; }
    .so { position:absolute; right:52px; top:50%; width:0; height:0; } .so .st { position:absolute; animation:dreh 14s linear infinite; }
    .so i { position:absolute; left:-1.5px; top:-4px; width:3px; height:8px; border-radius:2px; background:#ffd60a; opacity:.7; }
    .so em { position:absolute; left:-12px; top:-12px; width:24px; height:24px; border-radius:50%; background:#ffd60a; opacity:.75; animation:puls 3s ease-in-out infinite; }
    .fw { position:absolute; width:0; height:0; } .fw b { position:absolute; left:0; top:0; }
    .fw i { position:absolute; left:0; top:-1px; width:6px; height:2.5px; border-radius:2px; opacity:0; animation:funken 2.8s ease-out infinite; }
    .fw u { position:absolute; left:-1px; top:0; width:2px; height:14px; border-radius:2px; opacity:0; animation:rakete 2.8s ease-out infinite; }
    @keyframes fall { from { transform:translateY(-14px) rotate(8deg); } to { transform:translateY(96px) rotate(8deg); } }
    @keyframes flocke { 0% { transform:translate(0,-8px); } 25% { transform:translate(6px,16px); } 50% { transform:translate(-3px,38px); } 75% { transform:translate(5px,60px); } 100% { transform:translate(0,82px); } }
    @keyframes wind { 0% { transform:translateX(0); opacity:0; } 40% { opacity:.6; } 100% { transform:translateX(460px); opacity:0; } }
    @keyframes blatt { 0% { transform:translate(0,-8px) rotate(0); } 50% { transform:translate(14px,36px) rotate(200deg); } 100% { transform:translate(-4px,82px) rotate(400deg); } }
    @keyframes dreh { to { transform:rotate(360deg); } } @keyframes puls { 50% { transform:scale(1.15); opacity:.55; } }
    @keyframes rakete { 0% { transform:translateY(34px); opacity:0; } 8% { opacity:.9; } 24% { transform:translateY(0); opacity:0; } 100% { opacity:0; } }
    @keyframes funken { 0%,22% { transform:translateX(2px) scaleX(.4); opacity:0; } 26% { opacity:1; } 60% { transform:translateX(22px) scaleX(1); opacity:.8; } 85%,100% { transform:translateX(28px) scaleX(.5); opacity:0; } }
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
  // fällig wird ein Bericht erst, wenn der Zeitraum abgelaufen ist: Montag, Monatserster, Neujahr
  function faellig(j = new Date()) {
    const l = [], vm = new Date(j.getFullYear(), j.getMonth() - 1, 1);
    if (j.getDate() === 1 && j.getMonth() === 0) l.push({ art: 'jahr', id: `j${j.getFullYear() - 1}` });
    if (j.getDate() === 1) l.push({ art: 'monat', id: `m${vm.getFullYear()}-${vm.getMonth() + 1}` });
    if (j.getDay() === 1) l.push({ art: 'woche', id: `w${key(plus(j, -7))}` });
    return l;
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

  window.bericht = { oeffnen };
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
      let f = null;
      if (this._c.immer) { const art = ARTEN[this._c.art] ? this._c.art : 'woche'; f = { art, id: `${art}-${this._c.szene || ''}-${key(new Date())}` }; }
      else { const l = faellig(); if (l.length) { const g = (await gesehen(this._hass)).split(','); f = l.find((x) => !g.includes(x.id)) || null; } }
      if (!f) { this._f = null; this._zeig(false); return; }
      if (this._f && this._f.id === f.id) return;
      this._f = f;
      if (!this.shadowRoot) this.attachShadow({ mode: 'open' }).addEventListener('click', () => this._tipp());
      const m = zeitraum('monat', -1).a.getMonth();
      this._male(f, this._c.szene || (f.art === 'jahr' ? 'feuerwerk' : f.art === 'monat' ? JAHRESZEIT[m] : 'balken'));
      this._zeig(true);
      if (f.art === 'woche' && !this._c.szene) laden(this._hass).then(({ D }) => { if (this._f === f) this._male(f, wochenSzene(D)); }).catch(() => {});
    }
    _male(f, sz) {
      const n = [...f.id].reduce((a, c) => a + c.charCodeAt(0), 0), farbe = FARBE[f.art];
      const titel = f.art === 'woche' ? 'Wie war deine Woche?' : f.art === 'monat' ? `Wie war der ${MON[zeitraum('monat', -1).a.getMonth()]}?` : 'Frohes neues Jahr!';
      const saetze = f.art === 'woche' && SZSATZ[sz] ? SZSATZ[sz] : POOL[f.art];
      this.shadowRoot.innerHTML = `<style>${BCSS}</style><ha-card><button class="${f.art}"><span class="sz">${szeneHtml(sz, farbe)}</span><span class="ic" style="color:${farbe}">${ICON[f.art]}</span><span class="tx">${titel}<small>${saetze[n % saetze.length]}</small></span><ha-icon icon="mdi:chevron-right"></ha-icon></button></ha-card>`;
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
