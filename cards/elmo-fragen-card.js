// elmo-fragen-card v1.2 (17.12.2026): 'Lücke merken' unter jeder Antwort – schreibt Frage + Antwort in todo.elmo_lucken (Doku gezielt ergänzen); bei 'nicht sicher' hervorgehoben.
// elmo-fragen-card v1.1 (17.12.2026): ELMO bekommt zusaetzlich den Aenderungsverlauf (Kopfkommentare) von ELMO-Karte und Wetter-Kamera aus dem Repo – dort stehen Regeln, die nicht in der Doku sind (z. B. Frost-Hausbild); Doku hat Vorrang, im Verlauf gilt der neueste Eintrag.
// elmo-fragen-card v1.0 (17.12.2026): Fragen an ELMO im Admin-Portal – Gemini (ai_task) bekommt die Wetter-Regeln aus docs/wetter-projekt.md und die Live-Werte der dort genannten Entitäten; Antwort mit Quellen-Chips, erscheint Wort für Wort aus Unschärfe.
// Konfiguration: entity (ai_task, Standard ai_task.google_ai_task), doku (URL der Regeln), vorschlaege: [Fragen], extra_entities: [zusätzliche Entitäten für den Kontext].
(() => {
  const TAG = 'elmo-fragen-card';
  if (customElements.get(TAG)) return;

  const RAW = 'https://raw.githubusercontent.com/Maddin1684/ha-cards/main/';
  const DOKU = RAW + 'docs/wetter-projekt.md';
  const VERLAUF = [['ELMO-Karte', RAW + 'cards/elmo-wetter-card.js'], ['Wetter-Kamera', RAW + 'cards/elmo-sonnen-cam-card.js']];
  const VORSCHLAEGE = ['Warum zeigt ELMO gerade dieses Hausbild?', 'Ab wann ist es „Teilweise“?', 'Wann kommt der Sauna-Satz?', 'Warum Schneeregen statt Schnee?'];
  const IMMER = ['sensor.wetter_dashboard_text', 'sensor.niederschlagsart', 'sensor.sonnenklassifikation_heute', 'sensor.elmo_bewoelkungsgrad', 'weather.weather_fusion_ai_elm',
    'sun.sun', 'sensor.wohnen_wohnen_wohnen_aussen_temperature', 'sensor.schneedecke', 'input_boolean.schnee_hausbild', 'binary_sensor.kamera_nacht', 'input_text.sonnen_cam_letzte_runde',
    'input_text.niederschlag_kamera', 'input_select.niederschlag_meldung', 'sensor.mondphase_elm'];
  const ATTR_WEG = new Set(['friendly_name', 'icon', 'entity_picture', 'supported_features', 'attribution', 'device_class', 'state_class', 'unit_of_measurement', 'forecast', 'entity_id']);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const CSS = `
    :host { display:block; }
    ha-card { padding:14px 16px 16px; }
    .hd { display:flex; align-items:center; gap:8px; font-size:14px; font-weight:600; margin-bottom:10px; color:var(--primary-text-color); }
    .hd ha-icon { --mdc-icon-size:18px; color:var(--secondary-text-color); display:flex; }
    .elmo { font-weight:600; background:linear-gradient(90deg,#2196f3 0%,#2f7dff 30%,#30d158 62%,#00e5ff 100%); -webkit-background-clip:text; background-clip:text; color:transparent; }
    .hd small { margin-left:auto; font-size:11px; font-weight:400; color:var(--secondary-text-color); }
    .ask { display:flex; align-items:center; gap:8px; height:44px; border-radius:10px; background:rgba(118,118,128,.12); padding:0 6px 0 12px; }
    .ask input { flex:1; min-width:0; border:0; outline:none; background:none; color:var(--primary-text-color); font:14px -apple-system,BlinkMacSystemFont,system-ui,sans-serif; }
    .ask input::placeholder { color:var(--secondary-text-color); }
    .go { flex:0 0 auto; width:32px; height:32px; border:0; border-radius:16px; background:rgba(118,118,128,.3); color:var(--primary-text-color); display:grid; place-items:center; cursor:pointer; padding:0; }
    .go ha-icon { --mdc-icon-size:18px; display:flex; }
    .go[disabled] { opacity:.4; cursor:default; }
    .chips { display:flex; gap:6px; overflow-x:auto; scrollbar-width:none; margin-top:8px; padding-bottom:1px; }
    .chips::-webkit-scrollbar { display:none; }
    .chip { flex:0 0 auto; font-size:12px; line-height:1; padding:8px 10px; border-radius:15px; background:rgba(118,118,128,.24); color:var(--primary-text-color); cursor:pointer; white-space:nowrap; }
    .verlauf { display:flex; flex-direction:column; gap:8px; margin-top:12px; }
    .verlauf:empty { display:none; }
    .q { align-self:flex-end; max-width:85%; font-size:14px; line-height:1.4; padding:8px 12px; border-radius:16px 16px 4px 16px; background:rgba(118,118,128,.3); color:var(--primary-text-color); }
    .a { align-self:flex-start; max-width:100%; font-size:14px; line-height:1.5; padding:10px 12px; border-radius:16px 16px 16px 4px; background:rgba(118,118,128,.12); color:var(--primary-text-color); }
    .a.fehl { color:var(--secondary-text-color); font-size:12px; }
    .w { display:inline; opacity:0; filter:blur(.12em); animation:wein .55s ease forwards; }
    @keyframes wein { from { opacity:0; filter:blur(.12em); } to { opacity:1; filter:blur(0); } }
    .src { display:flex; flex-wrap:wrap; gap:4px; margin-top:8px; }
    .src span { font-size:11px; line-height:1; padding:5px 7px; border-radius:8px; background:rgba(118,118,128,.24); color:var(--secondary-text-color); }
    .dots { align-self:flex-start; display:flex; gap:4px; padding:12px 14px; border-radius:16px 16px 16px 4px; background:rgba(118,118,128,.12); }
    .dots i { width:6px; height:6px; border-radius:3px; background:var(--secondary-text-color); animation:pkt 1s infinite; }
    .dots i:nth-child(2) { animation-delay:.15s; } .dots i:nth-child(3) { animation-delay:.3s; }
    @keyframes pkt { 0%,100% { opacity:.25; } 50% { opacity:1; } }
    .lk { display:flex; justify-content:flex-end; margin-top:6px; }
    .lk span { font-size:11px; line-height:1; padding:6px 9px; border-radius:15px; background:rgba(118,118,128,.24); color:var(--secondary-text-color); cursor:pointer; }
    .lk span.hv { background:rgba(255,214,10,.2); color:#ffd60a; }
    .lk span.ok { background:rgba(48,209,88,.18); color:#30d158; cursor:default; }
    .neu { font-size:11px; color:var(--secondary-text-color); text-align:right; cursor:pointer; margin-top:6px; }
  `;

  class ElmoFragenCard extends HTMLElement {
    setConfig(c) { this._c = Object.assign({ entity: 'ai_task.google_ai_task', doku: DOKU, verlauf: VERLAUF, luecken: 'todo.elmo_lucken', vorschlaege: VORSCHLAEGE, extra_entities: [] }, c || {}); this._log = this._log || []; }
    set hass(h) {
      this._h = h;
      if (!this._root) this._build();
      const admin = !!(h.user && h.user.is_admin); if (this._admin !== admin) { this._admin = admin; this.style.display = admin ? '' : 'none'; }
    }
    getCardSize() { return 3; }

    _build() {
      const r = this.attachShadow({ mode: 'open' }); this._root = r;
      r.innerHTML = `<style>${CSS}</style><ha-card>
        <div class="hd"><ha-icon icon="mdi:chat-question-outline"></ha-icon><span><span class="elmo">ELMO</span> fragen</span><small>kennt Regeln & Live-Werte</small></div>
        <div class="ask"><input id="in" type="text" enterkeyhint="send" placeholder="Frag ELMO zu Wettertext, Hausbild, Radar …" autocomplete="off"><button class="go" id="go" aria-label="Fragen"><ha-icon icon="mdi:arrow-up"></ha-icon></button></div>
        <div class="chips" id="ch">${this._c.vorschlaege.map((v) => `<span class="chip" data-v="${esc(v)}">${esc(v)}</span>`).join('')}</div>
        <div class="verlauf" id="vl"></div>
      </ha-card>`;
      const inp = r.getElementById('in');
      r.getElementById('go').addEventListener('click', () => this._frag(inp.value));
      inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); this._frag(inp.value); } });
      r.addEventListener('click', (e) => {
        const c = e.target.closest('[data-v]'); if (c) { inp.value = c.dataset.v; this._frag(c.dataset.v); return; }
        const lk = e.target.closest('[data-lk]'); if (lk && !lk.classList.contains('ok')) { this._merken(+lk.dataset.lk, lk); return; }
        if (e.target.closest('[data-neu]')) { this._log = []; r.getElementById('vl').innerHTML = ''; inp.focus(); }
      });
    }

    async _doku() {
      if (this._dokuText && Date.now() - this._dokuZeit < 30 * 60000) return this._dokuText;
      try { const res = await fetch(this._c.doku + '?t=' + Math.floor(Date.now() / 300000), { cache: 'no-store' }); if (res.ok) { this._dokuText = await res.text(); this._dokuZeit = Date.now(); } } catch (e) {}
      return this._dokuText || '';
    }

    async _verlauf() {
      if (this._vlText && Date.now() - this._vlZeit < 30 * 60000) return this._vlText;
      const t = Math.floor(Date.now() / 300000), teile = await Promise.all((this._c.verlauf || []).map(async ([name, url]) => {
        try { const res = await fetch(url + '?t=' + t, { cache: 'no-store' }); if (!res.ok) return '';
          const z = []; for (const l of (await res.text()).split('\n')) { if (!l.startsWith('//')) break; if (/elmo-wetter-ipad/.test(l)) continue; z.push(l.replace(/^\/\/\s*/, '')); }
          return z.length ? `### ${name} (neueste oben)\n${z.join('\n')}` : ''; } catch (e) { return ''; } }));
      const txt = teile.filter(Boolean).join('\n\n'); if (txt) { this._vlText = txt; this._vlZeit = Date.now(); }
      return this._vlText || '';
    }

    _werte(doku) {
      const S = this._h.states, ids = new Set([...IMMER, ...(this._c.extra_entities || [])]);
      (doku.match(/\b(?:sensor|binary_sensor|input_[a-z]+|weather|sun|counter|switch)\.[a-z0-9_]+/g) || []).forEach((x) => ids.add(x));
      const zeilen = [];
      ids.forEach((id) => {
        const s = S[id]; if (!s) return;
        const a = {}; Object.keys(s.attributes || {}).forEach((k) => { if (!ATTR_WEG.has(k)) a[k] = s.attributes[k]; });
        let at = Object.keys(a).length ? JSON.stringify(a) : ''; if (at.length > 400) at = at.slice(0, 400) + '…';
        zeilen.push(`${id} = ${String(s.state).slice(0, 300)}${at ? ' | ' + at : ''} | seit ${new Date(s.last_changed).toLocaleString('de-DE', { dateStyle: 'short', timeStyle: 'short' })}`);
      });
      return zeilen.join('\n');
    }

    _prompt(frage, doku, werte, verlauf) {
      const jetzt = new Date().toLocaleString('de-DE', { weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
      const vorher = this._log.slice(-3).map((x) => `Frage: ${x.q}\nAntwort: ${x.a}`).join('\n\n');
      return `Du bist ELMO, die Wetter-KI von Martins Home Assistant in Elm. Martin fragt dich zu den Regeln seines Wetter-Projekts (Wettertext, ELMO-Karte, Hausbild, Radar, Kamera-Checks, Kalibrierung).

REGELN FÜR DEINE ANTWORT:
- Antworte auf Deutsch, per du, kurz und direkt: höchstens 4 Sätze, keine Aufzählungen, kein Markdown.
- Stütze dich NUR auf die Doku, den Änderungsverlauf und die Live-Werte unten. Die Doku hat Vorrang; im Änderungsverlauf gilt bei Widersprüchen der neueste Eintrag (oben), ältere sind überholt. Erfinde nichts. Wenn es sich daraus nicht sicher ableiten lässt, sag ehrlich: „Das kann ich aus meinen Regeln nicht sicher sagen.“ und nenne, was fehlt.
- Bei Fragen zum aktuellen Zustand („warum gerade …“): nenne die Regel und die konkreten Werte, die gerade greifen (mit Zahl und Einheit).
- Nenne keine Entitäts-IDs im Fließtext, sondern sprechende Namen (z. B. „die Wetter-Kamera“, „die Außentemperatur“).
- Schreibe als allerletzte Zeile genau: QUELLEN: <2–4 kurze Stichworte, mit ; getrennt> (z. B. Regel Schnee-Hausbild; Wetter-Kamera 13:10; Außentemperatur).

JETZT: ${jetzt}

DOKU (Regeln):
${doku || '(Doku gerade nicht ladbar)'}

ÄNDERUNGSVERLAUF DER KARTEN (Versionsnotizen mit Regeln):
${verlauf || '(nicht ladbar)'}

LIVE-WERTE (Entität = Zustand | Attribute | seit):
${werte}
${vorher ? `\nBISHERIGES GESPRÄCH:\n${vorher}\n` : ''}
FRAGE: ${frage}`;
    }

    async _frag(text) {
      const frage = String(text || '').trim(); if (!frage || this._busy || !this._h) return;
      this._busy = true; const r = this._root, vl = r.getElementById('vl'), inp = r.getElementById('in'), go = r.getElementById('go');
      inp.value = ''; go.disabled = true;
      if (this._log.length === 0) vl.innerHTML = '';
      vl.insertAdjacentHTML('beforeend', `<div class="q">${esc(frage)}</div><div class="dots" id="dt"><i></i><i></i><i></i></div>`);
      let antwort = '', quellen = [], fehler = '';
      try {
        const [doku, verlauf] = await Promise.all([this._doku(), this._verlauf()]);
        const res = await this._h.callWS({ type: 'call_service', domain: 'ai_task', service: 'generate_data', return_response: true,
          service_data: { task_name: 'ELMO fragen', entity_id: this._c.entity, instructions: this._prompt(frage, doku, this._werte(doku + '\n' + verlauf), verlauf) } });
        const d = res && res.response && res.response.data; antwort = String(typeof d === 'string' ? d : JSON.stringify(d || '')).trim();
        const m = antwort.match(/\n?\s*QUELLEN:\s*(.+)\s*$/i);
        if (m) { quellen = m[1].split(';').map((x) => x.trim()).filter(Boolean).slice(0, 4); antwort = antwort.slice(0, m.index).trim(); }
        antwort = antwort.replace(/\*\*/g, '').replace(/^#+\s*/gm, '');
        if (!antwort) fehler = 'ELMO hat nichts geantwortet. Versuch es gleich noch einmal.';
      } catch (e) {
        const msg = String((e && (e.message || e.code)) || e || '');
        fehler = /quota|429|rate|resource/i.test(msg) ? 'Gemini-Limit erreicht – in einer Minute noch einmal versuchen.' : 'ELMO ist gerade nicht erreichbar' + (msg ? ' (' + msg.slice(0, 80) + ')' : '') + '.';
      }
      const dt = r.getElementById('dt'); if (dt) dt.remove();
      if (fehler) vl.insertAdjacentHTML('beforeend', `<div class="a fehl">${esc(fehler)}</div>`);
      else {
        this._log.push({ q: frage, a: antwort, quellen }); if (this._log.length > 6) this._log.shift();
        this._alle = this._alle || []; this._alle.push({ q: frage, a: antwort, quellen }); const nr = this._alle.length - 1;
        const unsicher = /nicht sicher sagen|nicht ableiten|keine (genauen|konkreten)|fehl(t|en)/i.test(antwort);
        let i = 0; const woerter = antwort.split(/(\s+)/).map((w) => /^\s+$/.test(w) ? w : `<span class="w" style="animation-delay:${(i++ * 0.035).toFixed(3)}s">${esc(w)}</span>`).join('');
        vl.insertAdjacentHTML('beforeend', `<div class="a">${woerter}${quellen.length ? `<div class="src">${quellen.map((q) => `<span>${esc(q)}</span>`).join('')}</div>` : ''}${this._c.luecken ? `<div class="lk"><span data-lk="${nr}" class="${unsicher ? 'hv' : ''}">Lücke merken</span></div>` : ''}</div>`);
        if (!r.querySelector('[data-neu]')) r.querySelector('ha-card').insertAdjacentHTML('beforeend', '<div class="neu" data-neu="1">Neues Gespräch</div>');
      }
      this._busy = false; go.disabled = false;
    }
  }

  ElmoFragenCard.prototype._merken = async function (nr, el) {
    const x = (this._alle || [])[nr]; if (!x || !this._h) return;
    el.textContent = '…';
    try {
      await this._h.callService('todo', 'add_item', { item: x.q.slice(0, 250), description: `${new Date().toLocaleString('de-DE', { dateStyle: 'short', timeStyle: 'short' })} · Antwort: ${x.a}${x.quellen && x.quellen.length ? ' · Quellen: ' + x.quellen.join('; ') : ''}` }, { entity_id: this._c.luecken });
      el.textContent = '✓ gemerkt'; el.className = 'ok';
    } catch (e) { el.textContent = 'Merken ging nicht'; }
  };

  customElements.define(TAG, ElmoFragenCard);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: TAG, name: 'ELMO fragen', description: 'Fragen zu den ELMO-/Wetter-Regeln an Gemini (ai_task)' });
})();
