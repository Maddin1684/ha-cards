// szenen-pille v1.0 (28.12.2026): Szenen als Pillen im Kopf (statt HA-Badge). Tippen startet sofort, die Farbe laeuft 5 s durch die Pille und
// solange steht 'Rueckgaengig' darin; danach Haken, die laufende Szene bleibt getoent. Antippen der laufenden Szene schaltet nur ihren Schalter aus.
// Badge: type: custom:szenen-pille · entity: input_boolean.x · color: HA-Farbname oder CSS-Farbe · optional name, icon
//   start: script.x (Szene laeuft erst nach 5 s in HA an, Rueckgaengig stoppt das Skript – fuer 'Gute Nacht', weil Alarm und TV dranhaengen)
// Ohne start: script.szene_starten merkt sich die Lampen, script.szene_rueckgaengig stellt sie zurueck.
(() => {
  const TAG = 'szenen-pille'; if (customElements.get(TAG)) return;
  const DAUER = 5000, SCHUTZ = 450; // SCHUTZ: ein Doppeltipp soll nicht gleich wieder rueckgaengig machen
  const WEICH = 'cubic-bezier(.32,.72,0,1)', FEDER = 'cubic-bezier(.3,1.5,.5,1)';
  const ruhe = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  const farbe = (c) => (!c ? '#a9a9b2' : /^(#|rgb|hsl|var)/.test(c) ? c : c === 'accent' || c === 'primary' ? `var(--${c}-color)` : `var(--${c}-color, ${c.replace(/-/g, '')})`);
  const tick = (d) => dispatchEvent(new CustomEvent('haptic', { detail: d }));
  // Der laufende Start liegt ausserhalb der Pille: baut HA die Leiste neu auf, laeuft die Anzeige weiter
  let job = null; const alle = new Set(), melde = () => alle.forEach((p) => p._zeig());
  const ende = (j) => { if (job !== j) return; clearTimeout(j.t); job = null; melde(); };

  class SzenenPille extends HTMLElement {
    setConfig(c) { if (!c || !c.entity) throw new Error('entity fehlt'); this._c = c; if (this.shadowRoot) this._bau(); }
    connectedCallback() { alle.add(this); if (!this.shadowRoot) { this.attachShadow({ mode: 'open' }); this._bau(); } this._f = null; this._zeig(); }
    disconnectedCallback() { alle.delete(this); }
    set hass(h) { const n = h.states[this._c.entity]; this._h = h; if (n === this._s && this._da) return; this._s = n;
      if (job && job.e === this._c.entity && n && (n.state === 'on' || (job.start && n.last_changed !== job.lc))) job.an = true; this._zeig(); }
    _bau() {
      this.shadowRoot.innerHTML = `<style>
        :host { display:block; -webkit-tap-highlight-color:transparent; }
        button { --c:${farbe(this._c.color)}; --hell:color-mix(in srgb, var(--c) 50%, #fff); all:unset; position:relative; isolation:isolate; overflow:hidden; box-sizing:border-box; display:block; height:var(--ha-badge-size,36px); border-radius:var(--ha-badge-border-radius, calc(var(--ha-badge-size,36px) / 2)); cursor:pointer; touch-action:manipulation; -webkit-user-select:none; user-select:none; -webkit-touch-callout:none;
          background:var(--ha-card-background, var(--card-background-color)); -webkit-backdrop-filter:var(--ha-card-backdrop-filter, none); backdrop-filter:var(--ha-card-backdrop-filter, none); box-shadow:var(--ha-card-box-shadow, none); transition:background-color .45s; }
        button:focus-visible { outline:2px solid #fff; outline-offset:-2px; }
        button.an { background:color-mix(in srgb, var(--c) 24%, transparent); }
        .in { display:inline-flex; align-items:center; gap:8px; height:100%; padding:0 12px 0 8px; box-sizing:border-box; white-space:nowrap; font-family:var(--ha-font-family-body, inherit); font-size:var(--ha-badge-font-size, 12px); font-weight:500; letter-spacing:.1px; color:var(--primary-text-color); transition:color .45s; }
        ha-icon { --mdc-icon-size:18px; display:flex; width:18px; height:18px; color:var(--state-inactive-color, #9e9e9e); transition:color .45s; }
        .an .in, .an ha-icon { color:var(--hell); } .lauf .in, .lauf ha-icon { color:#fff; }
        .f { position:absolute; z-index:-1; inset:0; background:color-mix(in srgb, var(--c) 46%, transparent); transform:scaleX(0); transform-origin:left; }
      </style><button type="button"><span class="f"></span><span class="in"><ha-icon></ha-icon><span class="n"></span></span></button>`;
      const $ = (s) => this.shadowRoot.querySelector(s); this._b = $('button'); this._i = $('ha-icon'); this._n = $('.n'); this._fl = $('.f'); this._da = false; this._f = null;
      this._b.addEventListener('click', () => this._tipp());
    }
    _name() { return this._c.name || (this._s && this._s.attributes.friendly_name) || this._c.entity; }
    _icon() { return this._c.icon || (this._s && this._s.attributes.icon) || 'mdi:palette-outline'; }
    _text(t) {
      if (this._n.textContent === t) return; const b = this._b, a = b.offsetWidth, neu = !this._n.textContent; this._n.textContent = t; if (neu || !a || ruhe.matches || !b.animate) return;
      const z = b.offsetWidth; b.animate([{ width: a + 'px' }, { width: z + 'px' }], { duration: 480, easing: WEICH }); this._n.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300 });
    }
    _symbol(i) {
      if (this._i.getAttribute('icon') === i) return; const neu = !this._i.getAttribute('icon'); this._i.setAttribute('icon', i); this._i.icon = i;
      if (!neu && !ruhe.matches && this._i.animate) this._i.animate([{ transform: 'scale(.3)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { duration: 460, easing: FEDER });
    }
    _zeig() {
      if (!this._b || !this._h) return; this._da = true;
      const j = job && job.e === this._c.entity ? job : null, lauf = !!j && !j.fertig, an = !!this._s && this._s.state === 'on';
      this.style.opacity = this._s && this._s.state !== 'unavailable' ? '' : '.45';
      this._b.classList.toggle('lauf', lauf); this._b.classList.toggle('an', an || lauf); this._b.setAttribute('aria-pressed', an);
      this._text(lauf ? 'Rückgängig' : this._name()); this._symbol(j && j.fertig && j.an ? 'mdi:check' : this._icon());
      this._b.setAttribute('aria-label', lauf ? `${this._name()} rückgängig machen` : this._name());
      if (lauf && this._f !== j) { // Farbe laeuft durch die Pille (nach einem Neuaufbau an der richtigen Stelle weiter)
        this._f = j; if (this._fa) this._fa.cancel(); this._fa = this._fl.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: DAUER, easing: 'cubic-bezier(.3,.3,.4,1)', fill: 'forwards' }); this._fa.currentTime = Math.min(DAUER, Date.now() - j.z);
        requestAnimationFrame(() => { const r = this.getBoundingClientRect(); if (r.right > innerWidth - 8 || r.left < 8) this.scrollIntoView({ inline: 'center', block: 'nearest', behavior: ruhe.matches ? 'auto' : 'smooth' }); });
      } else if (!lauf && this._f) { const ok = this._f.fertig; this._f = null; const v = getComputedStyle(this._fl).transform; if (this._fa) this._fa.cancel(); this._fa = null;
        this._fl.animate(ok ? [{ transform: 'none', opacity: 1 }, { transform: 'none', opacity: 0 }] : [{ transform: v }, { transform: 'scaleX(0)' }], { duration: ok ? 700 : 280, easing: 'ease-out' }); }
    }
    _dienst(d, s, x) { return Promise.resolve(this._h.callService(d, s, x)); }
    _tipp() {
      const e = this._c.entity, h = this._h; if (!h || !this._s || this._s.state === 'unavailable') return;
      if (job && job.e === e && !job.fertig) { const j = job; if (Date.now() - j.z < SCHUTZ) return; ende(j); tick('medium');
        (j.start ? this._dienst('script', 'turn_off', { entity_id: j.start }) : this._dienst('script', 'turn_on', { entity_id: 'script.szene_rueckgaengig' })).catch(() => tick('failure')); return; }
      if (job && job.e === e) return;
      if (this._s.state === 'on' && !this._c.start) { tick('light'); this._dienst('input_boolean', 'turn_off', { entity_id: e }).catch(() => tick('failure')); return; }
      if (job) { if (job.start && !job.fertig) this._dienst('script', 'turn_off', { entity_id: job.start }).catch(() => {}); ende(job); } // eine wartende 'Gute Nacht' gilt nicht mehr
      const j = job = { e, z: Date.now(), start: this._c.start, lc: this._s.last_changed, an: false, fertig: false, t: 0 }; tick('light'); melde();
      (j.start ? this._dienst('script', 'turn_on', { entity_id: j.start }) : this._dienst('script', 'turn_on', { entity_id: 'script.szene_starten', variables: { szene: e } })).catch(() => { ende(j); tick('failure'); });
      j.t = setTimeout(() => { let n = 0; const fertig = () => { if (job !== j) return; if (!j.an && n++ < 10) { j.t = setTimeout(fertig, 200); return; } // Haken erst, wenn HA den Schalter wirklich gemeldet hat
        if (j.an) tick('success'); melde(); j.t = setTimeout(() => ende(j), 1300); }; j.fertig = true; fertig(); }, DAUER);
    }
  }
  customElements.define(TAG, SzenenPille);
  window.customBadges = window.customBadges || []; window.customBadges.push({ type: TAG, name: 'Szenen-Pille', description: 'Szene starten mit Rückgängig und Füllanimation' });
})();
