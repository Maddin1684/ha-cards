# Archiv: Texte der Admin-Seite „Wettertext & Sonne“ bis 27.12.2026

Entfernt beim Aufräumen, nur zum Nachschlagen. Teils veraltet.

## Alle Details als Text (Regeln, Tabellen, Grenzen)

~~~
{% set q_el = state_attr('sun.sun', 'elevation') | float(0) %}{% set q_gr = states('sensor.sonnen_schattengrenze') | float(8) %}{% set q_st = states('sensor.sonnenklassifikation_heute') %}{% set q_cam = states('input_text.sonnen_cam_letzte_runde').split('|') %}{% set q_cam_ok = q_cam | length >= 4 and q_cam[2] == 'einig' and (as_timestamp(now()) - as_timestamp(q_cam[0], 0)) <= 1800 %}{% set q_frei = is_state('binary_sensor.sonnen_cam_lernen_freigeschaltet', 'on') %}{% set q_h = states('sensor.gw1100a_v2_2_5_humidity') | float(0) %}{% set q_sp = ((states('sensor.gw1100a_v2_2_5_outdoor_temperature') | float(15)) - (states('sensor.gw1100a_v2_2_5_dewpoint') | float(12))) | round(1) %}{% set q_w = states('sensor.gw1100a_windgeschwindigkeit_10min') | float(0) %}{% set q_locker = q_h >= 95 and q_sp <= 1.0 and q_w < 8 %}{% set q_radar = states('sensor.sonnen_radar_sonnenanteil') %}{% set quelle = states('sensor.sonnen_entscheidung') %}
{% set aktuelle_stufe = states('sensor.sonnenklassifikation_heute') %}
**Wie ordne ich den Tag ein?** _(aktuelle Einstufung: <font color='#30d158'>**{{ aktuelle_stufe }}**</font>)_

| Wahrnehmung | Stufe |
|---|---|
| Keine direkte Sonne – grau, Hochnebel oder heller Schleier | {% if aktuelle_stufe == 'Bewölkt' %}<font color='#30d158'>❯ **Bewölkt**</font>{% else %}Bewölkt{% endif %} |
| Sonne scheint durch, aber Wolken sind zu sehen – oder sie kommt und geht | {% if aktuelle_stufe == 'Teilweise bewölkt, etwas Sonne' %}<font color='#30d158'>❯ **Teilweise bewölkt, etwas Sonne**</font>{% else %}Teilweise bewölkt, etwas Sonne{% endif %} |
| Sonne scheint durchgehend, kaum Wolken am Himmel | {% if aktuelle_stufe == 'Sonnig' %}<font color='#30d158'>❯ **Sonnig**</font>{% else %}Sonnig{% endif %} |

**Sonnenstand und Korrektur gerade jetzt:**

---

{% set elevation = state_attr('sun.sun','elevation')|float(0) %}
{% set morgen = state_attr('sun.sun','rising') == true %}
{% set kraw = states('input_text.sonnen_korrektur_morgen') if morgen else states('input_text.sonnen_korrektur_abend') %}
{% set kl = kraw.split(',') | map('float', 1.0) | list if kraw not in ['unknown','unavailable',''] else [] %}
{% if kl | length != 9 %}{% set kl = [1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0] %}{% endif %}
{% set pos = [[(elevation - 7.5) / 5, 0] | max, 8] | min %}
{% set i = [pos | int, 7] | min %}
{% set fr = pos - i %}
{% set k = kl[i] * (1 - fr) + kl[i + 1] * fr %}
{% set s = sin(([elevation, 0.5] | max) * pi / 180) %}
{% set h_clear = 1098 * s * e ** (-0.057 / s) %}
{% set erwartet = h_clear * k %}
{% set rad_now = states('sensor.gw1100a_solar_radiation_mittel_10min')|float(0) %}
{% set idx = (rad_now / erwartet) if (erwartet > 5 and elevation > 0) else 0 %}
{% set sg = states('sensor.sonnen_stufengrenzen').split('|') %}{% set t = [sg[0] | float(0.32), sg[1] | float(0.52), sg[2] | float(0.68), sg[3] | float(1.1)] if sg | length >= 6 else [0.32, 0.52, 0.68, 1.1] %}{% set sg_b = sg[4] | replace('b', '') if sg | length >= 6 else '?' %}{% set sg_n = sg[5] | replace('n', '') if sg | length >= 6 else '0' %}
{% set gr = states('sensor.sonnen_schattengrenze') | float(8) %}{% set aktiv = elevation >= gr %}
{% set namen_i = ['Bewölkt', 'Teilweise bewölkt, etwas Sonne', 'Sonnig'] %}{% set st_i = states('sensor.sonnenklassifikation_heute') %}{% set lvl_i = namen_i.index(st_i) if st_i in namen_i else -1 %}

Sonnenhöhe: {% if elevation < gr %}<font color='#ff453a'>**{{ elevation | round(1) }}°**</font>{% else %}**{{ elevation | round(1) }}°**{% endif %} {{ '(Nacht)' if elevation <= 0 else ('(Wettervorhersage, Sonne zu tief)' if elevation < gr else ('(Morgen-Kurve aktiv)' if morgen else '(Abend-Kurve aktiv)')) }} · Klarhimmel möglich: **{{ h_clear | round(0) }} W/m²**
Stationskorrektur K: **{{ k | round(3) }}** (zwischen {{ (7.5 + 5*i) }}° und {{ (12.5 + 5*i) }}° interpoliert) → bei klarem Himmel erwartet: **{{ erwartet | round(0) }} W/m²**
Gemessen **{{ rad_now | round(0) }} W/m²** → Klarhimmel-Index **{{ idx | round(2) }}**{{ (' (' ~ (idx / 0.8 * 100) | round(0) | int ~ ' % von blauem Himmel)') if aktiv else ' (nicht aktiv)' }}

Aktuell: <span style='border:1.5px solid rgba(0,0,0,0.45);background-color:rgba(0,0,0,0.18);border-radius:8px;padding:4px 10px;'>**{{ rad_now|round(0) }} W/m²** | **Index {{ idx|round(2) }}** <font color='#30d158' size='-2'>*LIVE*</font></span>

| Regel | Schwelle | Jetzt |
|---|---|---|
| **Sonnenmoment** – hellster Wert der letzten 20 Min; darunter **Bewölkt** | ab {{ t[2] }} <font size='-1'>({{ (t[2] / 0.8 * 100) | round(0) | int }} % von blauem Himmel)</font> | {{ states('sensor.sonnen_spitzenindex_20min') }} |
| **Sonnig** – 10-Min-Mittel bei ruhigem Licht (Spitze höchstens 20 % darüber); sonst **Teilweise** | ab {{ t[1] }} <font size='-1'>({{ (t[1] / 0.8 * 100) | round(0) | int }} % von blauem Himmel)</font> | {{ idx | round(2) }} |

**Sonnenqualität** <font size='-1'>(nur für den Wettertext, feste Regel, wird nicht gelernt)</font>: **{{ states('sensor.sonnen_qualitaet') }}** – klar ab 85 %, sehr klar ab 95 % von blauem Himmel (30-Min-Mittel, ruhiges Licht), diesig unter 70 % oder bei Feuchte ab 90 %.

*(Modell 3.0 seit 23.11.2026: gelernt wird nur noch die Sonnenmoment-Schwelle – aus Kamera-Runden und deinen Meldungen, deine zählen dreifach ({{ sg[5] | replace('n', '') if sg | length >= 6 else '0' }} Messpunkte, {{ sg[6] | replace('q', '') if sg | length >= 7 else '–' }} liegen richtig). Sonnig-Schwelle = 90 % davon. Stationskurve K fest seit 08.11.2026. Details: Kalibrierungs-Karte.)*

**Faustregel:** Keine direkte Sonne → "Bewölkt". Sonne scheint durch, aber Wolken sind zu sehen (oder sie kommt und geht) → "Teilweise bewölkt, etwas Sonne". Sonne durchgehend, kaum Wolken → "Sonnig".

**Live-Status:** {% if elevation <= 0 %}Nacht – keine Einstufung über Messwerte{% elif elevation < gr %}<font color='#ff453a'>**Sonne zu tief – entschieden von {{ quelle }}**</font>{% else %}<font color='#30d158'>**Klarhimmel-Index aktiv**</font> ({{ 'Morgen' if morgen else 'Abend' }}-Kurve, Stützstellen {{ 7.5 + 5*i }}°/{{ 12.5 + 5*i }}°){% endif %}

**Entschieden von:** {{ states('sensor.sonnen_entscheidung') }} <font size='-1'>(Kamera und deine Meldungen sind Realität – die Station überbrückt nur die Zeit zwischen den Kamera-Runden)</font>

---

**Was gerade passiert**

{% set wx = is_state('binary_sensor.sonnenstrahlung_wechselhaft', 'on') %}{% set ts = is_state('binary_sensor.sonnen_tiefsonne_vorhersage', 'on') %}{% set tg = states('input_number.sonnen_tiefsonne_grenze') | float(18) | round(0) | int %}{% set fus = states('weather.weather_fusion_ai_elm') %}{% set fus_de = {'sunny': 'Sonnig', 'clear-night': 'Klar', 'partlycloudy': 'Teilweise bewölkt', 'cloudy': 'Bewölkt', 'fog': 'Nebel', 'rainy': 'Regen', 'pouring': 'Starkregen', 'snowy': 'Schnee', 'snowy-rainy': 'Schneeregen', 'lightning': 'Gewitter', 'lightning-rainy': 'Gewitter mit Regen', 'hail': 'Hagel', 'windy': 'Windig', 'windy-variant': 'Windig und bewölkt'}.get(fus, fus) %}{% set sys_st = states('sensor.sonnenklassifikation_heute') %}{% set rn = sys_st == 'Sonnig' and (states('sensor.gw1100a_v2_2_5_humidity') | float(0)) >= 97 and ((states('sensor.gw1100a_v2_2_5_outdoor_temperature') | float(15)) - (states('sensor.gw1100a_v2_2_5_dewpoint') | float(12))) <= 0.4 and (states('sensor.gw1100a_windgeschwindigkeit_10min') | float(0)) < 5 %}{% set kurz_n = ['Bewölkt', 'Teilweise bewölkt', 'Sonnig'] %}{% set seit = as_timestamp(now()) - as_timestamp(states('input_datetime.sonnen_schwellen_letzte_anderung'), 0) %}{% set un = states('sensor.gw1100a_solarstrahlung_unruhe_20min') | float(0) %}{% set un_roh = (un / ([rad_now, 80] | max) * 100) if elevation > 3 else 0 %}{% set spx = states('sensor.sonnen_spitzenindex_20min') | float(0) %}{% set mx20 = states('sensor.gw1100a_solarstrahlung_spitze_20min') | float(0) %}{% set mn20 = states('sensor.gw1100a_solarstrahlung_dunkelphase_20min') | float(-1) %}{% set tiefe = (mn20 / mx20) if (mx20 > 0 and mn20 >= 0) else 1 %}{% set smn = states('input_number.sonnen_wechsel_sonne_min') | float(0.70) %}{% set schm = states('input_number.sonnen_wechsel_schatten_max') | float(0.60) %}{% set un_pct = un_roh if (wx or (tiefe <= schm and spx >= smn)) else [un_roh, 2.4] | min %}{% set ws_on = is_state('binary_sensor.sonnenstrahlung_wolkenschatten', 'on') %}{% set ws_rest = ([20 - ((as_timestamp(now()) - as_timestamp(states.binary_sensor.sonnenstrahlung_wolkenschatten.last_changed, 0)) / 60), 0] | max) | round(0, 'ceil') | int %}{% set wgr = states('input_number.sonnen_wechsel_sonnig_grenze') | float(0.671) %}{% set sd30 = states('sensor.sonnen_index_streuung_30min') | float(0) %}{% set mw30 = states('sensor.sonnen_index_mittel_30min') | float(0) %}{% set cv30 = (sd30 / mw30) if mw30 > 0.05 else 0 %}{% if elevation <= 0 %}{% set p1 = '🌙 Nacht' %}{% set satz = 'Die Sonne ist untergegangen – keine Einstufung über die Messung.' %}{% elif sys_st == 'Nebel' %}{% set p1 = '🌫️ Nebel' %}{% set satz = 'Bei Nebel sagt die Helligkeit nichts über Wolken aus.' %}{% elif elevation < gr %}{% set p1 = '⛰️ Sonne zu tief' %}{% set satz = 'Sonne unter ' ~ (gr | round(0) | int) ~ '° – die Messung ist hier nicht aussagekräftig. Es entscheidet: ' ~ quelle ~ '.' %}{% elif quelle.startswith('Kamera') %}{% set p1 = '📷 Kamera entscheidet' %}{% set satz = 'Die letzte ' ~ quelle ~ ' gilt – Kamerabild ist Realität. Ändert sich das Licht um mehr als 35 %, holt die Station eine Extra-Runde.' %}{% elif quelle.startswith('Deine Meldung') %}{% set p1 = '🙋 Deine Meldung gilt' %}{% set satz = quelle ~ ' – deine Meldung ist Realität.' %}{% elif ts %}{% set p1 = '🌅 Tiefe Sonne – Vorhersage entscheidet' %}{% set satz = 'Sonne unter ' ~ tg ~ '° und Licht ruhig – Sonne und Wolken sind hier nicht unterscheidbar. Vorhersage: ' ~ fus_de ~ '.' %}{% elif rn %}{% set p1 = '🌫️ Restnebel, Sonne kommt durch' %}{% set satz = 'Nur noch Dunst oder Nebelreste – höchstens „Sonnig“, weil Dunst die Messung überhöht.' %}{% elif wx %}{% set p1 = '〰️ Wechsel-Modus' %}{% set satz = 'Wolken ziehen vor der Sonne durch – nur „Teilweise bewölkt“ oder „Sonnig“.' %}{% elif sys_st == 'Bewölkt' and spx < t[2] %}{% set p1 = '☁️ Kein Sonnenmoment' %}{% set satz = 'In 20 Min war kein Moment so hell wie Sonne (Spitze ' ~ ((spx / 0.8 * 100) | round(0) | int) ~ ' %, nötig ' ~ ((t[2] / 0.8 * 100) | round(0) | int) ~ ' %) – „Bewölkt“, egal wie hell es ist.' %}{% else %}{% set p1 = '✅ Messung aktiv' %}{% set satz = 'Ruhiges Licht – die Stufe kommt direkt aus der Messung.' %}{% endif %}
`{{ p1 }}`{% if wx %} `{{ '⏱ Wolke vor der Sonne' if ws_on else '⏱ endet in ' ~ ws_rest ~ ' min' }}`{% endif %}{% if elevation > 0 %} `{{ 'Morgen' if morgen else 'Abend' }} · {{ elevation | round(1) }}°`{% endif %}{% if gr != 8 %} `Grenze {{ gr | round(0) | int }}°`{% endif %}

{{ satz }}

{% if elevation > 0 %}{% set i10 = states('sensor.sonnen_index_10min') | float(0) %}{% set roh_i = t[:2] | select('le', i10) | list | length %}{% set roh_n = ['Bewölkt', 'Teilweise bewölkt, etwas Sonne', 'Sonnig'][roh_i] %}{% if elevation < gr %}{% set regel = 'Sonne unter ' ~ (gr | round(0) | int) ~ '° – die Messung zählt nicht, es entscheidet ' ~ quelle %}{% elif sys_st == 'Nebel' %}{% set regel = 'Nebel-Regel (Feuchte und Taupunkt) gilt vor der Messung' %}{% elif wx %}{% set regel = 'Wechsel-Modus: nur „Teilweise“ oder „Sonnig“, „Sonnig“ erst ab ' ~ (((states('input_number.sonnen_wechsel_sonnig_grenze') | float(0.8)) * 1.08 / 0.8 * 100) | round(0) | int) ~ ' %' %}{% elif (quelle | string).startswith('Kamera') %}{% set regel = 'die ' ~ quelle ~ ' gilt – Kamerabild ist Realität' %}{% elif (quelle | string).startswith('Deine Meldung') %}{% set regel = 'deine Meldung gilt' %}{% elif sys_st == 'Bewölkt' and spx < t[2] and roh_n != 'Bewölkt' %}{% set regel = 'Regel „kein Sonnenmoment“: in 20 Min kein Moment so hell wie Sonne (Spitze ' ~ ((spx / 0.8 * 100) | round(0) | int) ~ ' %, nötig ' ~ ((t[2] / 0.8 * 100) | round(0) | int) ~ ' %)' %}{% elif sys_st != roh_n %}{% set regel = 'Hysterese: die Stufe wechselt erst 8 % hinter der Grenze, damit sie nicht flackert' %}{% else %}{% set regel = '' %}{% endif %}**So entsteht „{{ sys_st }}“:** Messung im 10-Min-Mittel {{ ((i10 / 0.8 * 100) | round(0) | int) }} % von blauem Himmel → ergäbe „{{ roh_n }}“ → {{ regel if regel else 'keine Sonderregel' }} → **{{ sys_st }}**

{% endif %}{% if elevation > 3 %}{% set wm_st = states.binary_sensor.sonnenstrahlung_wechselhaft %}{% set wm_min = ((states('sensor.sonnen_wechselmodus_heute') | float(0)) * 60) | round(0) | int %}{% set wm_seit = (as_timestamp(wm_st.last_changed) | timestamp_custom('%H:%M')) if wm_st else '–' %}**〰️ Wechsel-Modus:** {% if wx %}<font color='#30d158'>**● aktiv**</font> seit {{ wm_seit }}{% else %}○ aus seit {{ wm_seit }}{% endif %} · heute {% if wm_min == 0 %}noch nicht aktiv{% elif wm_min >= 60 %}{{ wm_min // 60 }} h {{ wm_min % 60 }} min aktiv{% else %}{{ wm_min }} min aktiv{% endif %}

<font size='-1'>Er {{ 'bleibt aktiv, solange' if wx else 'startet, sobald' }} alle drei Kacheln ✅ sind:</font>

{% set f_g = 2.5 if wx else 3.5 %}{% set s_g = (smn - 0.06) if wx else smn %}{% set h_g = (schm + 0.10) if wx else schm %}**`{{ '✅' if un_roh >= f_g else '⬜' }} Flackern {{ (un_roh | round(1) | string) | replace('.', ',') }} % · {{ 'bleibt ab' if wx else 'ab' }} {{ (f_g | string) | replace('.', ',') }}`** **`{{ '✅' if spx >= s_g else '⬜' }} Sonne {{ (spx / 0.8 * 100) | round(0) | int }} % · {{ 'bleibt ab' if wx else 'ab' }} {{ (s_g / 0.8 * 100) | round(0) | int }}`** **`{{ '✅' if tiefe <= h_g else '⬜' }} Schatten {{ (tiefe * 100) | round(0) | int }} % · {{ 'bleibt bis' if wx else 'bis' }} {{ (h_g * 100) | round(0) | int }}`**

{% if wx %}Sonnenanteil (10 min): **{{ ((states('sensor.sonnen_index_10min') | float(0)) / 0.8 * 100) | round(0) | int }} %** · „Sonnig“ ab {{ (wgr * 1.08 / 0.8 * 100) | round(0) | int }} % · „Teilweise“ unter {{ (wgr * 0.92 / 0.8 * 100) | round(0) | int }} %<br>{% set nach = 'Bewölkt' if spx < t[2] else kurz_n[t[:2] | select('le', idx) | list | length] %}**Ende:** sobald eine Kachel ⬜ wird oder 20 min keine Wolke mehr vor der Sonne war. Danach zeigt die Messung gerade: **{{ nach }}**.

{% endif %}

{% endif %}**Wenn du jetzt meldest**

{% set bst = states('input_text.sonnen_bestaetigt').split('|') %}{% set bst_ok = bst | length >= 4 and as_timestamp(bst[1], 0) > as_timestamp(now()) %}{% if bst_ok %}`✋ {{ 'Deine Meldung' if bst[3] == 'Du' else 'Kamera' }} gilt bis {{ as_timestamp(bst[1]) | timestamp_custom('%H:%M') }}: {{ bst[0] }}`

{% endif %}{% if elevation <= 0 %}Nacht – Meldungen werden nicht ausgewertet.
{% elif lvl_i < 0 and sys_st != 'Nebel' %}Gerade keine Einstufung verfügbar.
{% else %}Deine Meldung gilt **sofort** für 30 Minuten (endet früher, wenn sich das Licht stark ändert) – und wird als Messpunkt fürs Lernen gemerkt.

| Du meldest | Wirkung |
|---|---|
{% for u in range(3) %}{% if u == lvl_i %}| <font color='#30d158'>❯ **{{ kurz_n[u] }}**</font> | <font color='#30d158'>passt · Messpunkt</font> |
{% elif sys_st == 'Nebel' or elevation < gr %}| {{ kurz_n[u] }} | gilt sofort · kein Messpunkt ({{ 'Nebel' if sys_st == 'Nebel' else 'Station im Schatten' }}) |
{% elif rn or ts %}| {{ kurz_n[u] }} | gilt sofort · nur notiert |
{% elif wx and quelle.startswith('Kamera') %}| {{ kurz_n[u] }} | gilt sofort · überstimmt die Kamera |
{% elif wx and u in [1, 2] %}| {{ kurz_n[u] }} | gilt sofort · Wechsel-Grenze {{ '↑' if u < lvl_i else '↓' }} |
{% elif wx %}| {{ kurz_n[u] }} | Wechsel-Modus aus (30 Min) · Sonnenblitz muss heller sein |
{% elif quelle.startswith('Kamera') %}| {{ kurz_n[u] }} | gilt sofort · überstimmt die Kamera · Messpunkt (Band {{ sg_b }}) |
{% elif u == 2 and idx < 0.40 and spx < 0.50 %}| {{ kurz_n[u] }} | gilt sofort · Schattenfenster wird eingetragen |
{% else %}| {{ kurz_n[u] }} | gilt sofort · Messpunkt (Band {{ sg_b }}) |
{% endif %}{% endfor %}
{% endif %}
**Gelernte Stufengrenzen** (Band {{ sg_b }}, {{ sg_n }} Messpunkte): Teilweise ab {{ (t[0] / 0.8 * 100) | round(0) | int }} % · Sonnig ab {{ (t[1] / 0.8 * 100) | round(0) | int }} % · Sehr sonnig ab {{ (t[2] / 0.8 * 100) | round(0) | int }} % von blauem Himmel
~~~

## Was lernt die Kalibrierung? (Modell 3.0)

~~~
Seit **23.11.2026** lernt die Station nur noch **eine Zahl**: die **Sonnenmoment-Schwelle**.

**Warum?** Die Station misst nur Helligkeit. Heller Hochnebel und Sonne zwischen Wolken liefern dieselbe Helligkeit – die bis 22.11. gelernten Grenzen „Bewölkt|Teilweise“ und „Teilweise|Sonnig“ je Sonnenhöhe überlappten deshalb, egal wie lange gelernt wurde (18.–23.11.: Station allein 23 von 40 Kamera-Runden richtig). Was die Station sicher erkennt: ob die Sonne **direkt** scheint – dann springt der hellste Wert über die Klarhimmel-Linie (Nachrechnung mit dem neuen Modell: 31 von 40).

**Wie wird gelernt?** Jede Kamera-Runde über der Schattengrenze und jede deiner Meldungen legt einen **Messpunkt** ab: hellster Wert der letzten 20 Min + ob Sonne da war (J = Teilweise/Sonnig, N = Bewölkt). Die Schwelle ist der Wert zwischen 0,70 und 0,95, mit der besten Trefferquote – **Sonne-Punkte und trübe Punkte zählen dabei gleich viel** (seit 22.12.2026, damit viele trübe Tage sie nicht hochschieben); **deine Meldungen zählen dreifach**, bei Gleichstand gewinnt der Wert am nächsten an 0,80 (= blauer Himmel). Es zählen die letzten 42 Punkte (`input_text.sonnenmoment_proben_a/_b`), die ältesten Kamera-Punkte fallen zuerst heraus. Unter 12 Punkten oder unter 4 je Gruppe gilt fest 0,80.

**Fest (nicht gelernt):** Sonnig-Schwelle = 90 % der Sonnenmoment-Schwelle, „ruhiges Licht“ = Spitze höchstens 20 % über dem 10-Min-Mittel, Stationskurve K, Schattenkarte (eigene Erkennung, siehe unten).

**Archiv:** Die alten Messpunkte je Sonnenhöhen-Band (`input_text.sonnen_proben_b1–b5`) bleiben stehen, steuern aber nichts mehr. Abgeschaltet: „neueste Meldung gewinnt“, Schleier-Code X, Kamera-Drossel, Wechsel-Modus-Grenzen, Helle-Wolken-Grenze.
~~~

## Wie entsteht die Einstufung?

~~~
Die Anzeige (`sensor.sonnenklassifikation_heute`) prüft der Reihe nach – wer gerade entscheidet, steht oben unter „Jetzt“ (`sensor.sonnen_entscheidung`):

1. **Nacht** – Sonne unter dem Horizont.
2. **Deine Meldung** gilt sofort 30 Min (endet früher, wenn sich das Licht um mehr als 35 % ändert). **Kamera-Widerspruch** gilt 25 Min.
3. **Kamera-Runde** (Kamera = Realität, schlägt bis 30 Min auch den Stations-Nebel): unter der Schattengrenze bis 30 Min, **darüber bis 60 Min, solange das Licht gleich bleibt** (±35 % zum Foto). Ändert sich das Licht stark, rechnet sofort wieder die Station und die Kamera macht eine Extra-Runde.
4. **Regenpause** – bei Regen-Nowcast fahren die Kameras nicht, Meldungen pausieren. Die letzte Runde gilt bis 90 Min weiter, auch bis zur ersten Runde nach dem Regen; die startet, sobald es 5 Min trocken ist und laut Nowcast weitere 20 Min trocken bleibt.
5. **Unter der Schattengrenze** ohne Kamera: Nebel-Messwerte, sonst Radar-Sonnenanteil bzw. Fusion/DWD.
6. **Nebel** aus Feuchte, Taupunkt und Wind.
7. **Station** (Modell 3.0, deine Definition: *Sonne scheint durch und Wolken sind zu sehen = Teilweise*):
   - **Bewölkt** – kein Sonnenmoment in 20 Min (hellster Wert unter der Schwelle), egal wie hell.
   - **Teilweise** – Sonne war da, aber nicht durchgehend oder mit Wolkenrändern (Sonne kommt und geht).
   - **Sonnig** – 10-Min-Mittel ab 90 % der Schwelle **und** ruhiges Licht (Spitze höchstens 20 % über dem Mittel).

Der **Index** = gemessene Strahlung ÷ (Klarhimmel nach Haurwitz × Stationskurve K); 0,80 = blauer Himmel am Klartag 05.11. Der frühere Wechsel-Modus entscheidet nicht mehr – „Sonne kommt und geht“ ist immer Teilweise.
~~~

## Licht der letzten 20 Minuten

~~~
Die Station meldet **alle ~16 Sekunden** einen Helligkeitswert. Die Kalibrierungs-Karte zeigt die letzten 20 Minuten als Kurve, umgerechnet in den Index, mit der **Sonnenmoment-Linie** (blau gestrichelt).

- **Gelb** = Zeit über der Linie, also direkte Sonne.
- Darunter steht, wie viel Prozent der Zeit Sonne war und **wie oft es zwischen Sonne und Wolke gewechselt** hat.
- **Durchgehend unter der Linie** → kein Sonnenmoment → **Bewölkt** (auch heller Hochnebel bleibt unter der Linie).
- **Wechselt zwischen über und unter** → die Sonne kommt und geht → **Teilweise**.
- **Fast durchgehend darüber, ohne Zacken** → **Sonnig**.

Zacken **über** die Linie hinaus (z. B. 110–120 %) sind typisch für Sonne zwischen Quellwolken: helle Wolkenränder spiegeln zusätzlich Licht auf die Station. Genau daran erkennt die Station „Wolken sind zu sehen“ – deshalb gilt Sonnig nur bei ruhigem Licht.
~~~

## Was bewirkt meine Meldung?

~~~
1. **Sofort:** Deine Stufe gilt 30 Min (früher vorbei, wenn sich das Licht stark ändert). Bei Regen-Nowcast und nachts sind Meldungen gesperrt.
2. **Lernen:** Über der Schattengrenze wird deine Meldung ein **Messpunkt** für die Sonnenmoment-Schwelle – Teilweise oder Sonnig = „Sonne war da“, Bewölkt = „keine Sonne“, zusammen mit dem hellsten Wert der letzten 20 Min. Deine Punkte zählen dreifach. Auch eine Meldung, die zur Anzeige passt, wird Messpunkt.
3. **Kein Messpunkt** bei Nacht, Regen, Sonne unter der Schattengrenze, Nebel-Einstufung und Restnebel.
4. **Schatten:** Meldest du Sonne, die Station misst aber nur Streulicht (Spitze unter halber Schwelle, Index unter 0,40), steht sie im Schatten eines Hindernisses – dann wird ein Schattenfenster eingetragen statt eines Messpunkts.
5. Das Ergebnis steht unter „Was die KI zuletzt gelernt hat“ und im Logbuch (`sensor.sonnen_stufengrenzen`).

Die Kamera macht dasselbe automatisch bei jeder Runde über der Schattengrenze (Quelle Kamera, zählt einfach).
~~~

## Schattenerkennung

~~~
Steht ein Hindernis zwischen Sonne und Station (Berg, Baum, Haus), wird es **plötzlich** viel dunkler, obwohl der Himmel klar ist. Das System erkennt das an klaren Tagen selbst: Bricht die Helligkeit innerhalb von 5 Minuten stark ein (abends) oder springt sie stark hoch (morgens, Sonne kommt hervor) und bleibt danach 15 Minuten ruhig auf dem neuen Niveau, merkt es sich Himmelsrichtung und Sonnenhöhe. Steht die Sonne später wieder dort, kommt die Einstufung aus der Wettervorhersage.

**Nicht** als Hindernis zählt das allmähliche Dunklerwerden bei tiefer Sonne – das gleicht die Korrekturkurve aus. Solange nichts erkannt ist, gilt überall 8°.
~~~

## Wer nutzt die Einstufung?

~~~
| Verbraucher | Wie |
|---|---|
| Aktuelle Einstufung | Kamera, sonst Sonnenmoment-Regel der Station (Modell 3.0) |
| Wer entscheidet | `sensor.sonnen_entscheidung` – Kette Nacht → Meldung → Kamera → Regen → Schatten → Nebel → Station |
| Sonnenqualität (Wettertext) | Grenzen als Anteil der gelernten Schwelle: diesig unter 70 %, klar ab 85 %, sehr klar ab 95 % (`sensor.sonnen_qualitaet`) |
| Abend-Rückblick | Zeitanteile der Einstufung seit 00:00: (Sonnig + 0,4 × Teilweise) ÷ Tageslicht; „Außergewöhnlich“ nur, wenn mind. die Hälfte der Sonnig-Zeit klar war; Regen-Override |
| Sonnenstunden | Sonnig zählt voll, Teilweise halb (`sensor.sonne_aktiv_wert` → `sensor.sonnenstunden_heute`) |
| Wettertext und ELMO-Karte | lesen die aktuelle Einstufung |
| Schatten automatisch aufheben | volle Sonne im Schattenfenster = Spitze ab Schwelle und Mittel ab 90 % davon |
~~~
