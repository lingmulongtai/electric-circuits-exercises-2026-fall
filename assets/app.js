/* ==========================================================
   ECE In-Class Test Notebook — app logic
   Beginner lessons (Step 0–6) / tiered 60-Q quiz / flashcards /
   hand-drawn sketches / tiered calc drill / full list
   ========================================================== */
(() => {
  'use strict';

  const QUESTIONS = Array.isArray(window.QUESTIONS) ? window.QUESTIONS : [];
  const LESSONS = Array.isArray(window.LESSONS) ? window.LESSONS : [];
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ---------- storage (safe in file:// and private mode) ---------- */
  const store = {
    get(key, fallback) {
      try {
        const v = localStorage.getItem(key);
        return v === null ? fallback : JSON.parse(v);
      } catch (e) { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* ignore */ }
    }
  };

  const LANGS = ['en', 'bi', 'ja'];
  const MODES = ['circuit', 'lab', 'learn', 'quiz', 'flash', 'sketch', 'drill', 'list'];
  const urlLang = new URLSearchParams(location.search).get('lang');
  const savedLang = LANGS.includes(urlLang) ? urlLang : store.get('ece_nb_lang', 'bi');

  const state = {
    mode: 'circuit',
    lang: LANGS.includes(savedLang) ? savedLang : 'bi',
    deck: QUESTIONS.slice(),
    idx: 0,
    right: 0,
    total: 0,
    order: [],
    answered: false,
    flagged: new Set(store.get('ece_nb_flagged', store.get('ece_quiz_flagged', []))),
    doneLessons: new Set(store.get('ece_nb_done_lessons', [])),
    returnTo: null, // { mode, idx, label }
    lessonsBuilt: false,
    sketchesBuilt: false,
    practice: false
  };

  const TOPICS = {
    'Basics': { label: '🔰 Basics', ja: '🔰 基礎', color: 'green' },
    'Intro': { label: 'Intro · Op-amp & filters', ja: 'Intro · オペアンプとフィルタ', color: 'blue' },
    'Session 1': { label: 'Session 1 · Speaker & caps', ja: 'Session 1 · スピーカーとコンデンサ', color: 'green' },
    'Session 2 AC': { label: 'Session 2 · AC analysis', ja: 'Session 2 · 交流解析', color: 'purple' },
    'Session 2-3': { label: 'Session 2–3 · Transient & lab', ja: 'Session 2–3 · 過渡応答と実験', color: 'orange' },
    'Session 4': { label: 'Session 4 · MATLAB, Vs & BW', ja: 'Session 4 · MATLAB・Vs・帯域幅', color: 'red' },
    'Official Ex 1-8': { label: '★ Official Ex 1–8', ja: '★ 公式演習 Ex 1–8', color: 'yellow' }
  };
  const LEVELS = {
    1: { label: '★ Basics', ja: '★ やさしい基礎', cls: 'lv-1' },
    2: { label: '★★ Standard', ja: '★★ 標準', cls: 'lv-2' },
    3: { label: '★★★ Exam', ja: '★★★ 本番レベル', cls: 'lv-3' }
  };
  const tr = (en, ja, sep = ' · ') => state.lang === 'en' ? en : (state.lang === 'ja' ? ja : `${en}${sep}${ja}`);
  const bi = (enHtml, jaHtml, sep = ' · ') =>
    `<span class="l-en">${enHtml}</span><span class="l-sep">${sep}</span><span class="l-ja jp">${jaHtml}</span>`;
  const biT = (en, ja, sep = ' · ') => bi(esc(en), esc(ja), sep);
  const biF = (en, ja, sep = ' · ') => bi(fmt(en), fmt(ja), sep);
  const topicOf = q => {
    const t = TOPICS[q.topic] || { label: q.topic, ja: q.topic, color: 'blue' };
    return { label: tr(t.label, t.ja), color: t.color };
  };
  const levelOf = q => {
    const l = LEVELS[q.level || 2] || LEVELS[2];
    return { label: tr(l.label, l.ja), cls: l.cls };
  };
  const lessonOf = id => LESSONS.find(l => l.id === id) || LESSONS[0];

  /* ---------- text helpers ---------- */
  const esc = s => String(s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  function fmt(s) {
    let h = esc(s);
    h = h.replace(/10\^\(([^)]+)\)/g, '10<sup>$1</sup>');
    h = h.replace(/\bR(\d)C(\d)\b/g, 'R<sub>$1</sub>C<sub>$2</sub>');
    h = h.replace(/\b([RC])(\d{1,2}|L)\b/g, '$1<sub>$2</sub>');
    h = h.replace(/\bR(out|eff)\b/g, 'R<sub>$1</sub>');
    h = h.replace(/\b([RL])e\b(?!-)/g, '$1<sub>e</sub>');
    h = h.replace(/\bV_([A-Za-z0-9]+)/g, 'V<sub>$1</sub>');
    h = h.replace(/\bV(in|out|pp|peak|rms|drop|p|s|S)\b/g, (m, sub) => `V<sub>${sub === 's' ? 'S' : sub}</sub>`);
    h = h.replace(/\bP_([A-Za-z]+)/g, 'P<sub>$1</sub>');
    h = h.replace(/\bf_?(c|H|L|z|1|2|p)\b/g, 'f<sub>$1</sub>');
    h = h.replace(/\bX[cC]\b/g, 'X<sub>C</sub>');
    h = h.replace(/\bV\+/g, 'V<sub>+</sub>');
    h = h.replace(/\bV-(?=[\s).,;）、。]|$)/g, 'V<sub>−</sub>');
    return h;
  }

  function tex(src, display = true) {
    const el = document.createElement(display ? 'div' : 'span');
    if (window.katex) {
      try {
        window.katex.render(src, el, { displayMode: display, throwOnError: false, strict: 'ignore' });
        return el;
      } catch (e) { /* fall through */ }
    }
    el.className = 'tex-fallback';
    el.textContent = src;
    return el;
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  /* ==========================================================
     Hand-drawn SVG primitives (shared by lessons & sketches)
     ========================================================== */
  const C = {
    ink: '#2e3a55', soft: '#7a8299', faint: '#c3ccda', blue: '#3d6fb4', red: '#d2554d',
    green: '#3f8f5f', orange: '#e3963e', purple: '#8565b8', pink: '#ffd9d5', gray: '#eef1f5'
  };
  const n1 = v => String(Math.round(v * 10) / 10);
  let seed = 20261214;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const line = (x1, y1, x2, y2, color = C.ink, w = 2, dash = '', extra = '') => {
    const len = Math.hypot(x2 - x1, y2 - y1) || 1;
    const nx = -(y2 - y1) / len, ny = (x2 - x1) / len;
    const off = (rnd() - 0.5) * Math.min(3.5, len * 0.014);
    const t = 0.35 + rnd() * 0.3;
    const mx = x1 + (x2 - x1) * t + nx * off, my = y1 + (y2 - y1) * t + ny * off;
    return `<path d="M${n1(x1)} ${n1(y1)} Q${n1(mx)} ${n1(my)} ${n1(x2)} ${n1(y2)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''} ${extra}/>`;
  };
  const path = (d, color, w = 2.8, dash = '', extra = '') =>
    `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''} ${extra}/>`;
  const SUB = s => `<tspan baseline-shift="sub" font-size="72%">${s}</tspan>`;
  function svgFmt(s) {
    let h = esc(s);
    h = h.replace(/\b([RC])(\d|L)\b/g, (m, a, b) => a + SUB(b));
    h = h.replace(/\bV(s|S|p)\b/g, (m, a) => 'V' + SUB(a === 's' ? 'S' : a));
    h = h.replace(/\bf(c|1|2)\b/g, (m, a) => 'f' + SUB(a));
    return h;
  }
  const txt = (x, y, s, color = C.ink, size = 20, anchor = 'start', weight = 600) =>
    `<text x="${n1(x)}" y="${n1(y)}" fill="${color}" font-size="${size}" text-anchor="${anchor}" font-weight="${weight}" class="sk-t">${svgFmt(s)}</text>`;
  const jtxt = (x, y, s, color = C.ink, size = 15, anchor = 'start', weight = 600) =>
    `<text x="${n1(x)}" y="${n1(y)}" fill="${color}" font-size="${size}" text-anchor="${anchor}" font-weight="${weight}" class="sk-jp">${esc(s)}</text>`;
  const dot = (x, y, color, r = 5.5) =>
    `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${color}" stroke="${C.ink}" stroke-width="1.4"/>`;
  const svgBox = (w, h, inner, label) =>
    `<svg viewBox="0 0 ${w} ${h}" class="sk-svg" role="img" aria-label="${esc(label)}"><rect x="1.5" y="1.5" width="${w - 3}" height="${h - 3}" rx="14" fill="url(#grid)" stroke="${C.faint}" stroke-width="1.5"/>${inner}</svg>`;

  function sinePts(x0, yc, w, amp, cycles, yMin = -Infinity, yMax = Infinity, n = 260) {
    let d = '';
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      let y = yc - amp * Math.sin(2 * Math.PI * cycles * t);
      y = Math.min(Math.max(y, yMin), yMax);
      d += (i ? 'L' : 'M') + n1(x0 + w * t) + ' ' + n1(y);
    }
    return d;
  }

  /* ---------- Beginner lesson mini-diagrams ---------- */
  function drawLessonDiagram(kind) {
    const W = 700, H = 220;
    if (kind === 'dc_ac') {
      let s = '';
      // Left: DC vs AC waves
      s += line(45, 165, 315, 165, C.ink, 1.8) + line(45, 40, 45, 175, C.ink, 1.8);
      s += line(52, 72, 305, 72, C.red, 3);
      s += path(sinePts(52, 128, 250, 26, 2.5), C.blue, 3);
      s += txt(58, 60, 'DC = steady (e.g. +15 V)', C.red, 19, 'start', 700);
      s += txt(58, 102, 'AC = music wave', C.blue, 19, 'start', 700);
      s += txt(36, 168, '0V', C.soft, 17, 'end');
      // Right: Voltage divider R1 = R2
      s += line(420, 42, 420, 70, C.ink, 2.2);
      s += `<rect x="405" y="70" width="30" height="36" rx="4" fill="#fff0a0" stroke="${C.ink}" stroke-width="2"/>`;
      s += line(420, 106, 420, 134, C.ink, 2.2);
      s += `<rect x="405" y="134" width="30" height="36" rx="4" fill="#fff0a0" stroke="${C.ink}" stroke-width="2"/>`;
      s += line(420, 170, 420, 192, C.ink, 2.2) + line(404, 192, 436, 192, C.ink, 2.5);
      s += line(420, 120, 500, 120, C.green, 2.4, '', 'marker-end="url(#arrowGreen)"');
      s += dot(420, 120, C.green, 5);
      s += txt(420, 34, '+Vs (15 V)', C.red, 19, 'middle', 700);
      s += txt(444, 94, 'R1 = 22k', C.ink, 18);
      s += txt(444, 158, 'R2 = 22k', C.ink, 18);
      s += txt(510, 118, 'Vs/2 = 7.5 V', C.green, 21, 'start', 700);
      s += jtxt(510, 140, '同じ抵抗ならちょうど半分！', C.green, 13, 'start', 600);
      s += txt(420, 210, 'GND (0 V)', C.soft, 16, 'middle');
      return svgBox(W, H, s, 'DC vs AC and voltage divider');
    }
    if (kind === 'cap_rule') {
      let s = '';
      // Left: DC blocked
      s += `<rect x="26" y="28" width="305" height="164" rx="12" fill="#fff4f2" stroke="${C.red}" stroke-width="1.6" stroke-dasharray="6 5"/>`;
      s += txt(178, 56, 'DC (0 Hz) → BLOCKED!', C.red, 22, 'middle', 700);
      s += line(55, 116, 156, 116, C.red, 3);
      s += line(162, 86, 162, 146, C.ink, 3.5) + line(182, 86, 182, 146, C.ink, 3.5);
      s += line(186, 116, 295, 116, C.faint, 2.2, '6 6');
      s += txt(125, 108, '×', C.red, 28, 'middle', 700);
      s += jtxt(178, 174, '直流は壁でストップ（開放と同じ）', C.red, 14, 'middle', 600);
      // Right: AC passes
      s += `<rect x="366" y="28" width="308" height="164" rx="12" fill="#f1fbf4" stroke="${C.green}" stroke-width="1.6" stroke-dasharray="6 5"/>`;
      s += txt(520, 56, 'AC (music) → PASSES!', C.green, 22, 'middle', 700);
      s += path(sinePts(392, 116, 100, 18, 2), C.blue, 2.8);
      s += line(506, 86, 506, 146, C.ink, 3.5) + line(526, 86, 526, 146, C.ink, 3.5);
      s += path(sinePts(540, 116, 110, 18, 2), C.green, 2.8);
      s += jtxt(520, 174, '交流（音楽の波）はスイスイ通過！', C.green, 14, 'middle', 600);
      return svgBox(W, H, s, 'Capacitor blocks DC and passes AC');
    }
    if (kind === 'hpf_lpf') {
      let s = '';
      // Left HPF
      s += txt(175, 36, 'HPF (High-Pass)', C.blue, 22, 'middle', 700);
      s += line(45, 168, 315, 168, C.ink, 1.8) + line(45, 55, 45, 176, C.ink, 1.8);
      s += path('M58 158 C120 112, 150 82, 178 78 C210 72, 240 72, 305 72', C.blue, 3.2);
      s += dot(178, 82, C.orange, 5);
      s += txt(178, 190, 'fc (-3 dB)', C.orange, 17, 'middle', 700);
      s += jtxt(245, 115, '高い音を通す', C.blue, 14, 'middle', 600);
      s += jtxt(105, 152, '低音カット', C.soft, 13, 'middle', 600);
      // Right LPF
      s += txt(525, 36, 'LPF (Low-Pass)', C.purple, 22, 'middle', 700);
      s += line(385, 168, 655, 168, C.ink, 1.8) + line(385, 55, 385, 176, C.ink, 1.8);
      s += path('M395 72 C465 72, 492 72, 522 78 C550 82, 580 112, 645 158', C.purple, 3.2);
      s += dot(522, 82, C.orange, 5);
      s += txt(522, 190, 'fc (-3 dB)', C.orange, 17, 'middle', 700);
      s += jtxt(455, 115, '低い成分・DCを通す', C.purple, 13, 'middle', 600);
      s += jtxt(605, 152, '高周波カット', C.soft, 13, 'middle', 600);
      return svgBox(W, H, s, 'High-pass vs Low-pass filter shapes');
    }
    if (kind === 'opamp_basic') {
      let s = '';
      // Op-amp triangle
      s += path('M220 44 L220 164 L340 104 Z', C.ink, 2.6);
      s += txt(232, 86, '+', C.red, 26, 'start', 700);
      s += txt(232, 140, '−', C.blue, 26, 'start', 700);
      s += line(120, 78, 220, 78, C.red, 2.4) + txt(62, 84, 'Vin (+)', C.red, 20, 'start', 700);
      s += line(340, 104, 460, 104, C.green, 2.6) + txt(470, 110, 'Vout = G × Vin', C.green, 21, 'start', 700);
      // Feedback loop R5 & R4
      s += line(185, 132, 220, 132, C.blue, 2.2) + line(185, 132, 185, 186, C.blue, 2.2);
      s += `<rect x="245" y="174" width="66" height="24" rx="4" fill="#d9e9fb" stroke="${C.ink}" stroke-width="1.8"/>`;
      s += line(185, 186, 245, 186, C.blue, 2.2) + line(311, 186, 395, 186, C.blue, 2.2) + line(395, 186, 395, 104, C.blue, 2.2);
      s += dot(395, 104, C.green, 4.5);
      s += txt(278, 192, 'R5', C.ink, 17, 'middle', 700);
      s += line(185, 186, 130, 186, C.ink, 2) + `<rect x="92" y="174" width="38" height="24" rx="4" fill="#fff0a0" stroke="${C.ink}" stroke-width="1.8"/>`;
      s += txt(111, 192, 'R4', C.ink, 17, 'middle', 700);
      s += line(92, 186, 65, 186, C.ink, 2) + line(65, 186, 65, 204, C.ink, 2) + line(53, 204, 77, 204, C.ink, 2.2);
      s += jtxt(468, 144, '仮想短絡：V+ ≈ V−', C.purple, 15, 'start', 600);
      s += jtxt(468, 168, 'だから G = 1 + R5/R4 ≈ 33.3倍！', C.ink, 15, 'start', 600);
      return svgBox(W, H, s, 'Non-inverting op-amp diagram');
    }
    if (kind === 'signal_chain') {
      let s = '';
      const boxes = [
        { x: 20,  w: 142, bg: '#d9e9fb', col: C.blue,   t: '1. C1, R3',   jp: '変なDCを消す',  sub: 'HPF 3.3 Hz' },
        { x: 190, w: 144, bg: '#d3efcd', col: C.green,  t: '2. R1, R2, C2', jp: 'Vs/2へ持ち上げ', sub: 'LPF 0.14 Hz' },
        { x: 362, w: 146, bg: '#fff0a0', col: C.orange, t: '3. TDA2050',  jp: 'ACだけ×33倍',  sub: 'C4でDCは×1' },
        { x: 536, w: 144, bg: '#ffd9d5', col: C.red,    t: '4. C7 → Spk', jp: 'Vs/2を消す',   sub: '0V中心へ！' }
      ];
      boxes.forEach((b, i) => {
        s += `<rect x="${b.x}" y="42" width="${b.w}" height="128" rx="12" fill="${b.bg}" stroke="${C.ink}" stroke-width="2"/>`;
        s += txt(b.x + b.w / 2, 74, b.t, b.col, 20, 'middle', 700);
        s += jtxt(b.x + b.w / 2, 108, b.jp, C.ink, 14, 'middle', 600);
        s += txt(b.x + b.w / 2, 144, b.sub, C.soft, 16, 'middle', 600);
        if (i < 3) s += line(b.x + b.w + 4, 106, boxes[i + 1].x - 6, 106, C.ink, 2.4, '', 'marker-end="url(#arrowBlue)"');
      });
      s += jtxt(350, 198, '音楽の波：  (入力)  →  Vs/2 中心  →  Vs/2 ± 大波  →  0 V ± 大波 (スピーカー)', C.ink, 14, 'middle', 600);
      return svgBox(W, H, s, 'TDA2050 4-step signal chain');
    }
    if (kind === 'clip_power') {
      let s = '';
      // Clean vs clipped wave
      s += line(50, 44, 330, 44, C.red, 2, '6 5') + line(50, 110, 330, 110, C.soft, 1.3, '4 5') + line(50, 176, 330, 176, C.red, 2, '6 5');
      s += path(sinePts(55, 110, 265, 92, 1.5, 44, 176), C.orange, 3.2);
      s += txt(42, 49, '+Vs', C.red, 17, 'end', 700) + txt(42, 115, 'Vs/2', C.soft, 16, 'end') + txt(42, 181, '0V', C.red, 17, 'end', 700);
      s += jtxt(190, 28, '天井と床にぶつかって平らに＝クリッピング', C.red, 14, 'middle', 600);
      // Right: Power flow
      s += `<rect x="372" y="54" width="112" height="58" rx="10" fill="#fff0a0" stroke="${C.ink}" stroke-width="2"/>`;
      s += txt(428, 82, '+Vs 電源', C.ink, 17, 'middle', 700) + jtxt(428, 102, '電力の供給元', C.soft, 12, 'middle');
      s += line(486, 83, 534, 83, C.red, 2.4, '', 'marker-end="url(#arrowRed)"');
      s += `<rect x="542" y="34" width="136" height="44" rx="10" fill="#d3efcd" stroke="${C.ink}" stroke-width="1.8"/>`;
      s += jtxt(610, 61, 'スピーカー(音/熱)', C.green, 13, 'middle', 600);
      s += `<rect x="542" y="92" width="136" height="44" rx="10" fill="#ffd9d5" stroke="${C.ink}" stroke-width="1.8"/>`;
      s += jtxt(610, 119, 'ICの発熱 → 放熱器', C.red, 13, 'middle', 600);
      s += jtxt(525, 178, 'Vs を 10V→15V にすると最大電力は約3倍！', C.blue, 14, 'middle', 600);
      return svgBox(W, H, s, 'Clipping and power dissipation');
    }
    // c4_recipe
    let s = '';
    s += line(70, 172, 640, 172, C.ink, 2) + line(70, 32, 70, 178, C.ink, 2);
    s += path('M82 152 L220 152 L440 58 L625 58', C.green, 3.2);
    s += dot(220, 152, C.purple, 5.5) + dot(440, 58, C.orange, 5.5);
    s += txt(58, 157, '0 dB', C.purple, 17, 'end', 700) + txt(58, 63, '30.5 dB', C.green, 17, 'end', 700);
    s += txt(220, 196, 'f1 ≈ 0.32 Hz', C.purple, 18, 'middle', 700);
    s += txt(440, 196, 'f2 ≈ 10.6 Hz', C.orange, 18, 'middle', 700);
    s += jtxt(150, 138, 'DCは1倍(平ら)', C.purple, 13, 'middle', 600);
    s += jtxt(340, 120, '坂道 +20 dB/dec', C.green, 14, 'middle', 600);
    s += jtxt(540, 48, '音楽は33倍(平ら)', C.green, 14, 'middle', 600);
    return svgBox(W, H, s, 'C4 two corner frequencies intuition');
  }

  /* ---------- Render Step 0–6 Lessons ---------- */
  function updateLearnProgress() {
    const el = $('#learnProgress');
    if (el) el.textContent = tr(`Mastered ${state.doneLessons.size} / ${LESSONS.length}`, `習得 ${state.doneLessons.size} / ${LESSONS.length}`);
    $$('#stepPills .step-pill').forEach(p => {
      p.classList.toggle('done', state.doneLessons.has(Number(p.dataset.step)));
    });
  }

  function renderLessons() {
    if (state.lessonsBuilt) { updateLearnProgress(); return; }
    const pills = $('#stepPills');
    const box = $('#lessonBox');
    LESSONS.forEach(ls => {
      const qCount = QUESTIONS.filter(q => q.lesson === ls.id).length;

      // Shortcut pill
      const pill = document.createElement('button');
      pill.type = 'button';
      pill.className = 'step-pill';
      pill.dataset.step = ls.id;
      pill.textContent = `Step ${ls.id}`;
      pill.addEventListener('click', () => jumpToLesson(ls.id, false));
      pills.appendChild(pill);

      // Lesson card
      const card = document.createElement('article');
      card.id = `lesson-${ls.id}`;
      card.className = `card lesson-card ${ls.tape}`.trim();
      const done = state.doneLessons.has(ls.id);
      const secEn = (ls.sectionsEn || []).map(sec =>
        `<h3 class="lesson-sub l-en">${esc(sec.heading)}</h3>` +
        `<ul class="lesson-list l-en">${sec.points.map(pt => `<li>${pt}</li>`).join('')}</ul>`
      ).join('');
      const secJa = (ls.sections || []).map(sec =>
        `<h3 class="lesson-sub jp l-ja">${esc(sec.heading)}</h3>` +
        `<ul class="lesson-list jp l-ja">${sec.points.map(pt => `<li>${pt}</li>`).join('')}</ul>`
      ).join('');
      const doneLabel = on => on ? bi('✓ Got it!', '✓ 理解した！') : bi('○ Not yet', '○ まだ');
      card.innerHTML =
        `<div class="lesson-head">` +
          `<span class="topic topic-${ls.color}">${biT(ls.tagEn || ls.tag, ls.tag)}</span>` +
          `<button type="button" class="done-btn${done ? ' on' : ''}" data-step="${ls.id}">${doneLabel(done)}</button>` +
        `</div>` +
        `<h2 class="lesson-title">${biF(ls.enTitle, ls.title, '<br>')}</h2>` +
        `<div class="tldr"><strong>💡 ${bi('In one sentence:', 'ひとことで言うと：', ' / ')}</strong> ${biF(ls.tldrEn || ls.tldr, ls.tldr, '<br>')}</div>` +
        `<figure class="lesson-fig">${drawLessonDiagram(ls.diagram)}</figure>` +
        secEn + secJa +
        `<div class="formula"></div>` +
        `<div class="vocab-title">🔤 ${bi('Key Exam Vocabulary', 'テストに出る英単語')}</div>` +
        `<div class="vocab-grid">${ls.vocab.map(([en, ja, enDesc]) =>
          `<div class="vocab-item"><b>${esc(en)}</b><span>${biT(enDesc || en, ja)}</span></div>`
        ).join('')}</div>` +
        `<div class="lesson-foot">` +
          `<button type="button" class="btn btn-primary" data-practice-step="${ls.id}">✎ ${bi(`Practice Step ${ls.id} (${qCount} Qs) →`, `Step ${ls.id} の問題を解く（${qCount}問） →`)}</button>` +
        `</div>`;

      const fbox = $('.formula', card);
      if (ls.formulas && ls.formulas.length) ls.formulas.forEach(src => fbox.appendChild(tex(src, true)));
      else fbox.remove();

      $('.done-btn', card).addEventListener('click', e => {
        const b = e.currentTarget;
        if (state.doneLessons.has(ls.id)) state.doneLessons.delete(ls.id);
        else state.doneLessons.add(ls.id);
        store.set('ece_nb_done_lessons', Array.from(state.doneLessons));
        const isOn = state.doneLessons.has(ls.id);
        b.classList.toggle('on', isOn);
        b.innerHTML = doneLabel(isOn);
        updateLearnProgress();
      });

      $('[data-practice-step]', card).addEventListener('click', () => {
        state.returnTo = null;
        updateReturnFab();
        $('#filterSel').value = `step:${ls.id}`;
        applyFilter();
        setMode('quiz');
        location.hash = 'quiz';
      });

      box.appendChild(card);
    });
    state.lessonsBuilt = true;
    updateLearnProgress();
  }

  function jumpToLesson(stepId, fromQuestion = true) {
    if (fromQuestion) {
      if (state.mode === 'quiz' || state.mode === 'flash') {
        const q = state.deck[state.idx];
        const code = q ? q.code : 'Q';
        state.returnTo = { mode: state.mode, idx: state.idx, en: `Back to ${code}`, ja: `さっきの問題（${code}）に戻る` };
      } else if (state.mode === 'drill') {
        state.returnTo = { mode: 'drill', idx: 0, en: 'Back to calc drill', ja: 'さっきの計算ドリルに戻る' };
      } else if (state.mode === 'circuit') {
        state.returnTo = { mode: 'circuit', idx: 0, en: 'Back to schematic', ja: '回路図に戻る' };
      }
    }
    setMode('learn');
    updateReturnFab();
    const target = $(`#lesson-${stepId}`);
    if (target) {
      $$('.lesson-card.focus-flash').forEach(el => el.classList.remove('focus-flash'));
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      void target.offsetWidth;
      target.classList.add('focus-flash');
    }
  }

  function updateReturnFab() {
    const fab = $('#returnFab');
    if ((state.mode === 'learn' || state.mode === 'circuit') && state.returnTo && state.returnTo.mode !== state.mode) {
      const lbl = state.returnTo.en ? tr(state.returnTo.en, state.returnTo.ja) : state.returnTo.label;
      fab.textContent = `↩ ${lbl}`;
      fab.hidden = false;
    } else {
      fab.hidden = true;
    }
  }

  /* ---------- formula sheet ---------- */
  const SHEET = [
    ['RC cutoff', '遮断周波数', String.raw`f_c = \frac{1}{2\pi R C}`],
    ['Reactance', 'リアクタンス', String.raw`X_C = \frac{1}{2\pi f C}`],
    ['Non-inverting gain', '非反転利得', String.raw`G = 1 + \frac{R_5}{R_4}`],
    ['Decibels', 'デシベル', String.raw`G_{\text{dB}} = 20\log_{10} G \;\Leftrightarrow\; G = 10^{G_{\text{dB}}/20}`],
    ['Speaker power', '平均電力', String.raw`P = \frac{V_{\text{peak}}^2}{2R_L} = \frac{V_{\text{rms}}^2}{R_L}`],
    ['Bias point', '動作点', String.raw`V_{\text{BIAS}} = V_S\,\frac{R_2}{R_1 + R_2}`],
    ['Headroom', '最大振幅', String.raw`V_{\text{out,max}} \approx \frac{V_S}{2} - V_{\text{drop}}`],
    ['C4 two corners', 'C4 の2つの折れ点', String.raw`f_1 = \frac{1}{2\pi (R_4 + R_5) C_4},\quad f_2 = \frac{1}{2\pi R_4 C_4}`]
  ];
  const VALUES = ['R1 = R2 = R3 = R5 = 22 kΩ', 'R4 = 680 Ω', 'R6 = 2.2 Ω', 'RL = 8 Ω', 'C1 = 2.2 µF', 'C2 = 100 µF',
    'C3 = 1000 µF', 'C4 = 22 µF', 'C5 = 100 nF', 'C6 = 0.47 µF', 'C7 = 1000 µF'];
  const KEYNUMS = [['G', '33.35 (30.5 dB)'], ['C1–R3', '3.3 Hz'], ['C4–R4', '10.6 Hz'], ['C7–RL', '19.9 Hz (8 Ω)'],
    ['(R1∥R2)–C2', '0.14 Hz'], ['R6–C6', '154 kHz'], ['C4 zero f1', '0.32 Hz']];

  function renderSheet() {
    const grid = $('#sheetGrid');
    SHEET.forEach(([en, ja, src]) => {
      const item = document.createElement('div');
      item.className = 'sheet-item';
      item.innerHTML = `<div class="sheet-label">${biT(en, ja)}</div>`;
      item.appendChild(tex(src, true));
      grid.appendChild(item);
    });
    $('#sheetValues').innerHTML = VALUES.map(v => `<span class="chip">${fmt(v)}</span>`).join('');
    $('#sheetNums').innerHTML = KEYNUMS.map(([k, v]) => `<span class="chip">${fmt(k)}: <b>${esc(v)}</b></span>`).join('');
  }

  /* ---------- global language & quiz / flashcards ---------- */
  function updateFilterOptions() {
    const sel = $('#filterSel');
    if (!sel) return;
    const ogMap = {
      diff: ['By Difficulty', '難易度でえらぶ'],
      step: ['By Lesson', 'ステップ別に解く'],
      topic: ['By Topic', '出題範囲でえらぶ']
    };
    $$('optgroup', sel).forEach(og => {
      const pair = ogMap[og.dataset.og];
      if (pair) og.label = tr(pair[0], pair[1]);
    });
    const optMap = {
      'all': ['All 60 (Basics → Exam)', '全60問（★基礎 → ★★★本番）'],
      'lv:1': ['★ Lv.1 Easy Basics (21)', '★ Lv.1 やさしい基礎 (21)'],
      'lv:2': ['★★ Lv.2 Standard (23)', '★★ Lv.2 標準・回路の仕組み (23)'],
      'lv:3': ['★★★ Lv.3 Exam Level (16)', '★★★ Lv.3 本番レベル・応用 (16)'],
      'step:0': ['Step 0 · DC/AC & Divider', 'Step 0 · DC/AC・分圧'],
      'step:1': ['Step 1 · Capacitors', 'Step 1 · コンデンサ'],
      'step:2': ['Step 2 · Filters & dB', 'Step 2 · フィルタと dB'],
      'step:3': ['Step 3 · Op-Amp Basics', 'Step 3 · オペアンプの基本'],
      'step:4': ['Step 4 · TDA2050 Signal Chain', 'Step 4 · TDA2050 全体マップ'],
      'step:5': ['Step 5 · Clipping, Power & Heat', 'Step 5 · クリッピング・電力・放熱'],
      'step:6': ['Step 6 · Redesign, C4, µA741 & BW', 'Step 6 · 逆算・C4・µA741・帯域幅'],
      'Official Ex 1-8': ['★ Official Ex 1–8 (15)', '★ 公式演習 Ex 1–8 (15)'],
      'Basics': ['🔰 Basics Drill Only (20)', '🔰 基礎ドリルだけ (20)'],
      'flagged': ['★ Marked for review', '★ あとで復習マーク']
    };
    $$('option', sel).forEach(opt => {
      const pair = optMap[opt.value];
      if (pair) opt.textContent = tr(pair[0], pair[1]);
    });
  }

  function setLang(lang) {
    if (!LANGS.includes(lang)) return;
    state.lang = lang;
    store.set('ece_nb_lang', lang);
    document.documentElement.dataset.lang = lang;
    document.documentElement.lang = lang === 'en' ? 'en' : 'ja';
    updateLangButtons();
    updateFilterOptions();
    updateLearnProgress();
    updateLabProgress();
    updateReturnFab();
    updateFlag();
    updatePracticeBtn();
    if (drill.current) updateDrillLabels();
    if (state.mode === 'quiz' || state.mode === 'flash') renderQuiz();
    else if (state.mode === 'list') renderList();
  }

  function updateLangButtons() {
    $$('#globalLang button').forEach(b => b.classList.toggle('on', b.dataset.lang === state.lang));
  }

  function textsFor(q) {
    if (state.lang === 'en') return { main: q.en, sub: '' };
    if (state.lang === 'ja') return { main: q.ja, sub: '' };
    return { main: q.en, sub: q.ja };
  }

  function renderQuiz() {
    const q = state.deck[state.idx];
    if (!q) return;
    state.answered = false;
    const topic = topicOf(q);
    const lv = levelOf(q);
    const ls = lessonOf(q.lesson);

    const lvEl = $('#qLevel');
    lvEl.className = `level-badge ${lv.cls}`;
    lvEl.textContent = lv.label;
    const topicEl = $('#qTopic');
    topicEl.className = `topic topic-${topic.color}`;
    topicEl.textContent = topic.label;
    $('#qNum').textContent = q.code || `Q${q.id}`;

    const { main, sub } = textsFor(q);
    const mainEl = $('#qMain');
    mainEl.innerHTML = fmt(main);
    mainEl.classList.toggle('jp', state.lang === 'ja');
    const subEl = $('#qSub');
    subEl.innerHTML = fmt(sub);
    subEl.hidden = !sub;
    subEl.classList.toggle('jp', state.lang === 'bi');

    // Hint & Study-back link
    const hintBox = $('#hintBox');
    hintBox.hidden = true;
    hintBox.innerHTML = `💡 ${biF(ls.tldrEn || ls.enTitle, q.hint || ls.tldr, '<br>')}`;
    $('#btnHint').textContent = `💡 ${tr('Show hint', 'やさしいヒントを見る')}`;
    $('#btnStudyLink').textContent = `📖 ${tr(`Review Step ${ls.id}`, `わからない！Step ${ls.id} で復習`)}`;
    $('#btnAnsStudy').textContent = `📖 ${tr(`Review Step ${ls.id} (${ls.enTitle})`, `Step ${ls.id}（${ls.title}）で前提を復習する`)}`;

    // Answer sticky note
    const ans = $('#answer');
    ans.classList.remove('show');
    $('#verdict').textContent = '';
    $('#verdict').className = 'verdict';
    const fbox = $('#ansFormula');
    fbox.innerHTML = '';
    (q.f || []).forEach(src => fbox.appendChild(tex(src, true)));
    fbox.hidden = !(q.f && q.f.length);
    $('#ansEn').innerHTML = fmt(q.ans);
    $('#ansEn').hidden = state.lang === 'ja';
    $('#ansJa').innerHTML = fmt(q.ansJa);
    $('#ansJaWrap').hidden = state.lang === 'en';
    $('#ansKw').innerHTML = (q.kw || []).map(k => `<span>${fmt(k)}</span>`).join('');

    const isQuiz = state.mode === 'quiz';
    const list = $('#choices');
    list.hidden = !isQuiz;
    $('#flashArea').hidden = isQuiz;
    list.innerHTML = '';
    if (isQuiz) {
      state.order = shuffle(q.choices.map((en, i) => ({ en, ja: q.choicesJa[i], ok: i === q.correct })));
      state.order.forEach((c, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'choice';
        let body;
        if (state.lang === 'en') body = `<span class="c-main">${fmt(c.en)}</span>`;
        else if (state.lang === 'ja') body = `<span class="c-main jp">${fmt(c.ja)}</span>`;
        else body = `<span class="c-main">${fmt(c.en)}</span><span class="c-sub jp">${fmt(c.ja)}</span>`;
        b.innerHTML = `<span class="letter">${'ABCD'[i]}</span><span class="c-text">${body}</span><span class="mark" aria-hidden="true"></span>`;
        b.addEventListener('click', () => choose(i));
        list.appendChild(b);
      });
    } else {
      $('#userAns').value = '';
    }
    updateStats();
    updateFlag();
  }

  function choose(i) {
    if (state.mode !== 'quiz' || state.answered || !state.order[i]) return;
    state.answered = true;
    state.total++;
    const pick = state.order[i];
    if (pick.ok) state.right++;
    const btns = $$('#choices .choice');
    btns.forEach((b, k) => {
      b.disabled = true;
      if (state.order[k].ok) {
        b.classList.add('correct');
        b.querySelector('.mark').textContent = '✓';
      } else if (k !== i) {
        b.classList.add('dim');
      }
    });
    if (!pick.ok) {
      btns[i].classList.add('wrong');
      btns[i].querySelector('.mark').textContent = '✗';
    }
    const v = $('#verdict');
    v.textContent = pick.ok ? tr('Correct! ✿', '正解 ✿', ' ') : tr('Not quite…', '惜しい！', ' ');
    v.className = 'verdict ' + (pick.ok ? 'ok' : 'bad');
    reveal();
    updateStats();
  }

  function reveal() {
    const a = $('#answer');
    a.classList.remove('show');
    void a.offsetWidth;
    a.classList.add('show');
  }

  function updateStats() {
    const n = state.deck.length || 1;
    $('#statPos').textContent = `Q ${state.idx + 1} / ${state.deck.length}`;
    $('#statScore').textContent = `Score ${state.right} / ${state.total}`;
    $('#statFlag').textContent = `★ ${state.flagged.size}`;
    $('#progressFill').style.width = `${((state.idx + 1) / n) * 100}%`;
  }

  function updateFlag() {
    const q = state.deck[state.idx];
    const on = q && state.flagged.has(q.id);
    const btn = $('#btnFlag');
    if (!btn) return;
    btn.classList.toggle('on', !!on);
    btn.textContent = on ? tr('★ Marked', '★ 復習マーク済') : tr('☆ Review later', '☆ あとで復習');
    $('#statFlag').textContent = `★ ${state.flagged.size}`;
  }

  function toggleFlag() {
    const q = state.deck[state.idx];
    if (!q) return;
    if (state.flagged.has(q.id)) state.flagged.delete(q.id);
    else state.flagged.add(q.id);
    store.set('ece_nb_flagged', Array.from(state.flagged));
    updateFlag();
  }

  function applyFilter() {
    const val = $('#filterSel').value;
    let deck;
    if (val === 'all') deck = QUESTIONS.slice();
    else if (val === 'flagged') deck = QUESTIONS.filter(q => state.flagged.has(q.id));
    else if (val.startsWith('lv:')) {
      const lv = Number(val.slice(3));
      deck = QUESTIONS.filter(q => q.level === lv);
    } else if (val.startsWith('step:')) {
      const st = Number(val.slice(5));
      deck = QUESTIONS.filter(q => q.lesson === st);
    } else {
      deck = QUESTIONS.filter(q => q.topic === val);
    }
    if (!deck.length) {
      window.alert(tr('No matching questions yet — showing all 60.', '該当する問題がないため全60問を表示します。', '\n'));
      $('#filterSel').value = 'all';
      deck = QUESTIONS.slice();
    }
    state.deck = deck;
    state.idx = 0;
    rerender();
  }

  function shuffleDeck() {
    state.deck = shuffle(state.deck);
    state.idx = 0;
    rerender();
  }

  function rerender() {
    if (state.mode === 'list') renderList();
    else if (state.mode === 'quiz' || state.mode === 'flash') renderQuiz();
  }

  function next() { state.idx = (state.idx + 1) % state.deck.length; renderQuiz(); scrollToCard(); }
  function prev() { state.idx = (state.idx - 1 + state.deck.length) % state.deck.length; renderQuiz(); scrollToCard(); }
  function scrollToCard() {
    const card = $('#qCard');
    if (card && card.getBoundingClientRect().top < 0) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ---------- list ---------- */
  function renderList() {
    const box = $('#listBox');
    box.innerHTML = '';
    state.deck.forEach(q => {
      const lv = levelOf(q);
      const ls = lessonOf(q.lesson);
      const { main, sub } = textsFor(q);
      const d = document.createElement('details');
      d.className = 'entry';
      d.innerHTML =
        `<summary><span class="num">${esc(q.code || q.id)}</span>` +
        `<span class="entry-q${state.lang === 'ja' ? ' jp' : ''}">${fmt(main)}</span>` +
        `<span class="level-badge mini ${lv.cls}">${esc(lv.label)}</span></summary>` +
        `<div class="entry-body">` +
        (sub ? `<p class="q-sub${state.lang === 'bi' ? ' jp' : ''}">${fmt(sub)}</p>` : '') +
        `<div class="formula"></div>` +
        (state.lang === 'ja' ? '' : `<p class="ans-en"><b>Model answer:</b> ${fmt(q.ans)}</p>`) +
        (state.lang === 'en' ? '' : `<div class="ans-ja-wrap"><p class="ans-ja jp">${fmt(q.ansJa)}</p></div>`) +
        `<div class="kw">${(q.kw || []).map(k => `<span>${fmt(k)}</span>`).join('')}</div>` +
        `<div class="ans-back"><button type="button" class="help-chip help-study" data-go-step="${ls.id}">📖 ${tr(`Review Step ${ls.id}`, `Step ${ls.id} で復習`)}</button></div>` +
        `</div>`;
      const f = $('.formula', d);
      if (q.f && q.f.length) q.f.forEach(src => f.appendChild(tex(src, true)));
      else f.remove();
      $('[data-go-step]', d).addEventListener('click', () => jumpToLesson(ls.id, false));
      box.appendChild(d);
    });
  }

  /* ==========================================================
     Hand-drawn sketches (SVG generated from real formulas)
     ========================================================== */
  const logScale = (fmin, fmax, x0, x1) => f =>
    x0 + (x1 - x0) * (Math.log10(f) - Math.log10(fmin)) / (Math.log10(fmax) - Math.log10(fmin));
  const dB = v => 20 * Math.log10(v);
  function logCurve(fn, fmin, fmax, X, Y, n = 240) {
    let d = '';
    const a = Math.log10(fmin), b = Math.log10(fmax);
    for (let i = 0; i <= n; i++) {
      const f = Math.pow(10, a + (b - a) * i / n);
      d += (i ? 'L' : 'M') + n1(X(f)) + ' ' + n1(Y(fn(f)));
    }
    return d;
  }
  function bodeAxes(X, Y, xTicks, yTicks, x0, x1, yTop, yBot) {
    let s = '';
    xTicks.forEach(([f, label]) => {
      const x = X(f);
      s += line(x, yTop, x, yBot, C.faint, 1.1, '3 6');
      s += txt(x, yBot + 24, label, C.soft, 18, 'middle', 600);
    });
    yTicks.forEach(([v, label]) => {
      const y = Y(v);
      s += line(x0, y, x1, y, C.faint, 1.1, '3 6');
      s += txt(x0 - 10, y + 6, label, C.soft, 18, 'end', 600);
    });
    s += line(x0, yBot, x1 + 14, yBot, C.ink, 2.2) + line(x0, yBot, x0, yTop - 12, C.ink, 2.2);
    s += txt(x1 + 18, yBot + 7, 'f', C.ink, 22, 'start', 700);
    s += txt(x0 + 8, yTop - 14, 'gain [dB]', C.ink, 19, 'start', 700);
    return s;
  }

  function skEx23() {
    const W = 700, H = 340, x0 = 160, x1 = 590, w = x1 - x0;
    const V = v => 285 - v * (220 / 15);
    let s = '';
    s += line(x0, V(15), x1, V(15), C.red, 2.2);
    s += line(x0, V(13.5), x1, V(13.5), C.red, 1.3, '6 6');
    s += line(x0, V(7.5), x1, V(7.5), C.green, 1.6, '7 6');
    s += line(x0, V(6), x1, V(6), C.soft, 1.4, '5 5');
    s += line(x0, V(1.5), x1, V(1.5), C.red, 1.3, '6 6');
    s += line(x0, V(0), x1, V(0), C.ink, 2.2);
    const amp = 6.6 * (220 / 15);
    s += path(sinePts(x0, V(6), w, amp, 2), C.faint, 2, '7 6');
    s += path(sinePts(x0, V(6), w, amp, 2, -Infinity, V(1.5)), C.orange, 3.3);
    s += txt(x0 - 12, V(15) + 6, '15 V = +Vs', C.red, 18, 'end');
    s += txt(x0 - 12, V(7.5) + 2, '7.5 V (should be)', C.green, 18, 'end');
    s += txt(x0 - 12, V(6) + 14, '6.0 V (R1 = 33k!)', C.ink, 18, 'end', 700);
    s += txt(x0 - 12, V(0) + 6, '0 V', C.ink, 18, 'end');
    s += txt(x0 + w * 0.375, V(0) + 30, '▲ bottom clips first!', C.red, 21, 'middle', 700);
    s += line(618, V(6), 618, V(0) - 4, C.red, 2, '', 'marker-end="url(#arrowRed)"');
    s += line(650, V(6), 650, V(15) + 4, C.green, 2, '', 'marker-end="url(#arrowGreen)"');
    s += txt(604, V(3) + 6, '6 V', C.red, 19, 'end', 700);
    s += txt(658, V(10.5) + 6, '9 V', C.green, 19, 'start', 700);
    return svgBox(W, H, s, 'Ex 2.3 asymmetric clipping');
  }

  function skEx3() {
    const W = 700, H = 560, x0 = 120, x1 = 590, w = x1 - x0;
    const tracks = [
      { y: 82, amp: 9, col: C.blue, title: 'IN (before C1)', dc: '3.3 V', hi: '3.5 V', lo: '3.1 V' },
      { y: 194, amp: 9, col: C.purple, title: 'Pin 1 (after C1)', dc: '10.0 V', hi: '10.2 V', lo: '9.8 V' },
      { y: 324, amp: 40, col: C.orange, title: 'Pin 4 (output)', dc: '10.0 V', hi: '16.67 V', lo: '3.33 V' },
      { y: 472, amp: 40, col: C.green, title: 'Speaker (after C7)', dc: '0 V', hi: '+6.67 V', lo: '−6.67 V', zero: true }
    ];
    let s = '';
    ['0', '1 ms', '2 ms'].forEach((label, i) => {
      const x = x0 + w * i / 2;
      s += line(x, 40, x, 522, C.faint, 1.2, '4 7');
      s += txt(x, 546, label, C.soft, 19, 'middle', 600);
    });
    tracks.forEach(tr => {
      s += txt(x0, tr.y - tr.amp - 14, tr.title, tr.col, 22, 'start', 700);
      s += line(x0, tr.y, x1, tr.y, tr.zero ? C.ink : C.soft, tr.zero ? 1.8 : 1.3, tr.zero ? '' : '5 5');
      s += txt(x0 - 12, tr.y + 6, tr.dc, tr.col, 20, 'end', 700);
      s += path(sinePts(x0, tr.y, w, tr.amp, 2), tr.col, 3);
      s += txt(x1 + 12, tr.y - tr.amp + 6, tr.hi, tr.col, 19, 'start', 600);
      s += txt(x1 + 12, tr.y + tr.amp + 6, tr.lo, tr.col, 19, 'start', 600);
    });
    s += txt(355, 133, 'C1 blocks the 3.3 V · R1/R2/R3 lift it to Vs/2 = 10 V', C.red, 19, 'middle', 600);
    s += txt(355, 243, '× G = 33.35  →  0.2 Vp × 33.35 = 6.67 Vp', C.red, 19, 'middle', 600);
    s += txt(355, 392, 'C7 blocks the 10 V DC → centred on 0 V again', C.red, 19, 'middle', 600);
    return svgBox(W, H, s, 'Ex 3 node waveforms');
  }

  function skEx43() {
    const W = 700, H = 310, x0 = 150, x1 = 600, w = x1 - x0;
    const V = v => 255 - v * (200 / 12);
    const ampIdeal = 16.7 * (200 / 12);
    let s = '';
    s += line(x0, V(12), x1, V(12), C.red, 2.2);
    s += line(x0, V(10.5), x1, V(10.5), C.red, 1.3, '6 6');
    s += line(x0, V(6), x1, V(6), C.soft, 1.4, '5 5');
    s += line(x0, V(1.5), x1, V(1.5), C.red, 1.3, '6 6');
    s += line(x0, V(0), x1, V(0), C.ink, 2.2);
    s += path(sinePts(x0, V(6), w, ampIdeal, 1), C.faint, 2, '7 6');
    s += path(sinePts(x0, V(6), w, ampIdeal, 1, V(10.5), V(1.5)), C.orange, 3.4);
    s += txt(x0 - 12, V(12) + 6, '12 V = +Vs', C.red, 18, 'end');
    s += txt(x0 - 12, V(10.5) + 8, '≈ 10.5 V (real)', C.red, 17, 'end', 500);
    s += txt(x0 - 12, V(6) + 6, '6 V = Vs/2', C.ink, 18, 'end', 700);
    s += txt(x0 - 12, V(1.5) + 2, '≈ 1.5 V (real)', C.red, 17, 'end', 500);
    s += txt(x0 - 12, V(0) + 8, '0 V', C.ink, 18, 'end');
    s += txt(x0 + w * 0.25, V(10.5) - 5, 'flat top → clipped!', C.orange, 20, 'middle', 700);
    s += txt(x0 + w * 0.75, V(1.5) + 20, 'flat bottom → clipped!', C.orange, 20, 'middle', 700);
    s += txt(x0 + w * 0.74, V(10.5) - 5, '- - ideal ±16.7 V cannot fit', C.soft, 17, 'middle', 500);
    ['0', 'T/2', 'T = 1 ms'].forEach((label, i) => { s += txt(x0 + w * i / 2, H - 14, label, C.soft, 18, 'middle'); });
    return svgBox(W, H, s, 'Ex 4.3 clipping at pin 4');
  }

  function skEx62() {
    const W = 700, H = 320, x0 = 100, x1 = 640, yTop = 52, yBot = 270;
    const X = logScale(0.1, 1e5, x0, x1);
    const Y = v => 70 - v * 5;
    const fc = 3.29;
    const Hf = f => dB((f / fc) / Math.sqrt(1 + (f / fc) ** 2));
    let s = bodeAxes(X, Y, [[0.1, '0.1'], [1, '1'], [10, '10'], [100, '100'], [1e3, '1k'], [1e4, '10k'], [1e5, '100k Hz']],
      [[0, '0 dB'], [-20, '−20'], [-40, '−40 dB']], x0, x1, yTop, yBot);
    s += path(`M${n1(X(0.1))} ${n1(Y(dB(0.1 / fc)))} L${n1(X(fc))} ${n1(Y(0))} L${n1(X(1e5))} ${n1(Y(0))}`, C.soft, 1.6, '7 6');
    s += path(logCurve(Hf, 0.1, 1e5, X, Y), C.blue, 3.3);
    const yA = Y(dB(0.1 / fc)), yB = Y(dB(1 / fc));
    s += line(X(0.1), yA, X(1), yA, C.red, 1.6) + line(X(1), yA, X(1), yB, C.red, 1.6);
    s += txt((X(0.1) + X(1)) / 2, yA + 20, '×10 in f', C.red, 17, 'middle');
    s += txt(X(1) + 8, (yA + yB) / 2 + 6, '+20 dB', C.red, 18, 'start', 700);
    s += line(X(fc), Y(-3), X(fc), yBot, C.orange, 1.5, '4 5');
    s += dot(X(fc), Y(-3), C.orange);
    s += txt(X(fc) + 12, Y(-3) + 28, 'fc ≈ 3.3 Hz (−3 dB)', C.orange, 20, 'start', 700);
    s += txt(X(1e3), Y(0) - 10, 'passband ≈ 0 dB', C.blue, 19, 'middle', 700);
    s += txt(360, 170, 'below fc: +20 dB per decade', C.blue, 20, 'start', 700);
    s += txt(360, 200, '0.33 Hz → −20 dB · 0.1 Hz → −30 dB', C.soft, 18, 'start', 500);
    return svgBox(W, H, s, 'Ex 6.2 input high-pass Bode plot');
  }

  function skEx72() {
    const W = 700, H = 320, x0 = 100, x1 = 640, yTop = 52, yBot = 250;
    const X = logScale(1, 2e4, x0, x1);
    const Y = v => 70 - v * 6;
    const f8 = 19.9, f4 = 39.8;
    const hp = fc => f => dB((f / fc) / Math.sqrt(1 + (f / fc) ** 2));
    let s = `<rect x="${n1(X(f8))}" y="${yTop}" width="${n1(X(f4) - X(f8))}" height="${yBot - yTop}" fill="${C.pink}" opacity=".6"/>`;
    s += bodeAxes(X, Y, [[1, '1'], [10, '10'], [100, '100'], [1e3, '1k'], [2e4, '20k Hz']],
      [[0, '0 dB'], [-10, '−10'], [-20, '−20'], [-30, '−30 dB']], x0, x1, yTop, yBot);
    s += path(logCurve(hp(f8), 1, 2e4, X, Y), C.blue, 3.3);
    s += path(logCurve(hp(f4), 1, 2e4, X, Y), C.red, 3.3, '9 6');
    s += dot(X(f8), Y(-3), C.blue) + dot(X(f4), Y(-3), C.red);
    s += txt(X(f8), yBot + 46, '20', C.blue, 18, 'middle', 700) + txt(X(f4), yBot + 46, '40', C.red, 18, 'middle', 700);
    s += txt(380, 150, '— 8 Ω speaker: fc ≈ 20 Hz', C.blue, 20, 'start', 700);
    s += txt(380, 180, '- - 4 Ω speaker: fc ≈ 40 Hz', C.red, 20, 'start', 700);
    s += txt(380, 222, '4 Ω loses more bass!', C.red, 23, 'start', 700);
    return svgBox(W, H, s, 'Ex 7.2 output capacitor 8 vs 4 Ohm');
  }

  function skEx82() {
    const W = 700, H = 350, x0 = 100, x1 = 640, yTop = 52, yBot = 280;
    const X = logScale(0.01, 1000, x0, x1);
    const Y = v => 262 - v * 5.8;
    const f1 = 1 / (2 * Math.PI * 22680 * 22e-6), f2 = 1 / (2 * Math.PI * 680 * 22e-6);
    const G = f => dB(Math.hypot(1, f / f1) / Math.hypot(1, f / f2));
    const gHi = dB(1 + 22000 / 680);
    let s = `<rect x="${x0}" y="${yTop}" width="${n1(X(0.1) - x0)}" height="${yBot - yTop}" fill="${C.gray}" opacity=".85"/>`;
    s += bodeAxes(X, Y, [[0.01, '0.01'], [0.1, '0.1'], [1, '1'], [10, '10'], [100, '100'], [1000, '1k Hz']],
      [[0, '0 dB'], [10, '10'], [20, '20'], [gHi, '30.5 dB']], x0, x1, yTop, yBot);
    s += path(`M${n1(X(0.01))} ${n1(Y(0))} L${n1(X(f1))} ${n1(Y(0))} L${n1(X(f2))} ${n1(Y(gHi))} L${n1(X(1000))} ${n1(Y(gHi))}`, C.soft, 1.6, '7 6');
    s += path(logCurve(G, 0.01, 1000, X, Y), C.green, 3.3);
    s += line(X(f1), Y(G(f1)), X(f1), yBot, C.purple, 1.5, '4 5') + line(X(f2), Y(G(f2)), X(f2), yBot, C.orange, 1.5, '4 5');
    s += dot(X(f1), Y(G(f1)), C.purple) + dot(X(f2), Y(G(f2)), C.orange);
    s += txt(X(f1), yBot + 48, 'f1 ≈ 0.32 Hz', C.purple, 19, 'middle', 700);
    s += txt(X(f2), yBot + 48, 'f2 ≈ 10.6 Hz', C.orange, 19, 'middle', 700);
    s += txt(x0 + 8, Y(0) - 10, '×1 = 0 dB (DC)', C.purple, 19, 'start', 700);
    s += txt(X(100), Y(gHi) - 10, '×33.35 = 30.5 dB', C.green, 19, 'middle', 700);
    s += txt(112, 118, 'f1 = 1/(2π(R4+R5)C4)', C.purple, 19, 'start', 700);
    s += txt(112, 142, 'zero → gain starts rising', C.soft, 17, 'start', 500);
    s += txt(455, 170, 'f2 = 1/(2π R4 C4)', C.orange, 19, 'start', 700);
    s += txt(455, 194, 'pole → gain flattens', C.soft, 17, 'start', 500);
    s += txt(320, 240, '+20 dB/dec in between', C.green, 19, 'start', 700);
    s += txt(x0 + 6, yTop + 18, 'outside 0.1 Hz', C.soft, 15, 'start', 500);
    return svgBox(W, H, s, 'Ex 8.2 feedback network Bode plot');
  }

  function skEx83() {
    const W = 700, H = 280, x0 = 130, x1 = 600, w = x1 - x0;
    let s = '';
    s += line(x0, 60, x1, 60, C.red, 1.6, '6 6');
    s += line(x0, 145, x1, 145, C.soft, 1.4, '5 5');
    s += line(x0, 230, x1, 230, C.ink, 2.2);
    s += path(sinePts(x0, 145, w, 30, 2), C.faint, 2, '6 6');
    s += line(x0, 74, x1, 74, C.red, 5);
    s += txt(x0 - 12, 66, '+Vs', C.red, 19, 'end', 700);
    s += txt(x0 - 12, 151, 'Vs/2', C.ink, 19, 'end', 700);
    s += txt(x0 - 12, 236, '0 V', C.ink, 19, 'end', 700);
    s += txt(x0 + w / 2, 106, 'pin 4 stuck ≈ Vs − 1.5 V → no music!', C.red, 22, 'middle', 700);
    s += txt(x0 + w / 2, 200, '(faint: what you would see if C4 were OK)', C.soft, 17, 'middle', 500);
    s += txt(x0 + w / 2, 262, 'DC gain = 33.35 → wants 33.35 × Vs/2 ≫ Vs', C.ink, 19, 'middle', 600);
    return svgBox(W, H, s, 'Ex 8.3 C4 shorted, output saturated');
  }

  const SKETCHES = [
    {
      ex: 'Ex 2.3', lesson: 5, tape: 'tape-pink', title: 'Wrong divider → asymmetric clipping',
      ja: 'R1 = 33 kΩ・R2 = 22 kΩ の誤実装（Vs = 15 V）：中心が 6.0 V に下がり、下半分が先にクリップ',
      draw: skEx23,
      tex: [String.raw`V_{\text{pin4}} = V_S\,\frac{R_2}{R_1 + R_2} = 15 \times \frac{22}{33 + 22} = 6.0\ \text{V}`],
      must: [['New DC level 6.0 V (not 7.5 V)', '中心は 6.0 V（7.5 V ではない）'], ['Bottom half clips first', '下半分が先にクリップ'],
        ['Headroom: 6 V down < 9 V up', '余裕：下 6 V ＜ 上 9 V']]
    },
    {
      ex: 'Ex 3.1–3.3', lesson: 4, tape: '', title: 'Signals in time at each node',
      ja: '各ノードの時間波形（Vs = 20 V、入力 0.2 Vp・1 kHz ＋ 3.3 V DC、2 周期）',
      draw: skEx3,
      tex: [String.raw`V_{\text{pin4,peak}} = G\,V_{\text{in,peak}} = 33.35 \times 0.2 = 6.67\ \text{V}`,
        String.raw`v_{\text{pin4}}:\ 10 \pm 6.67\ \text{V} \;\Rightarrow\; 3.33 \ldots 16.67\ \text{V}`],
      must: [['Time axis: 2 periods = 2 ms', '時間軸：2 周期 = 2 ms'], ['Pin 1: same 0.2 Vp, DC moved 3.3 V → 10 V', 'Pin 1：振幅そのまま、DC だけ 3.3 → 10 V'],
        ['Pin 4: DC 10 V, max 16.67 V, min 3.33 V', 'Pin 4：中心 10 V・最大 16.67 V・最小 3.33 V'], ['Speaker: centred on 0 V, ±6.67 V', 'スピーカー：0 V 中心・±6.67 V']]
    },
    {
      ex: 'Ex 4.3', lesson: 5, tape: 'tape-blue', title: 'Clipping at pin 4',
      ja: 'Vs = 12 V で入力 0.5 Vp：理想 ±16.7 V は入りきらず、上下が平らにクリップ',
      draw: skEx43,
      tex: [String.raw`33.35 \times 0.5\ \text{V} = 16.7\ \text{V}\ \gg\ 6\ \text{V headroom} \;\Rightarrow\; \text{clipping}`],
      must: [['Centre = Vs/2 = 6 V', '中心 = Vs/2 = 6 V'], ['Rails 12 V and 0 V (real IC ≈ 10.5 V / 1.5 V)', '電源レール 12 V と 0 V（実 IC は約 10.5 V / 1.5 V）'],
        ['Flat tops and bottoms = clipping', '平らな山と谷 = クリッピング']]
    },
    {
      ex: 'Ex 6.2', lesson: 2, tape: 'tape-green', title: 'Input filter C1–R3 (Bode plot)',
      ja: '入力 HPF の利得-周波数特性（0.1 Hz〜100 kHz、対数軸）',
      draw: skEx62,
      tex: [String.raw`f_c = \frac{1}{2\pi R_3 C_1} = \frac{1}{2\pi\,(22\,\text{k}\Omega)(2.2\,\mu\text{F})} \approx 3.3\ \text{Hz}`],
      must: [['Passband 0 dB', '通過帯域 0 dB'], ['fc ≈ 3.3 Hz at −3 dB', 'fc ≈ 3.3 Hz で −3 dB'],
        ['Slope below fc: +20 dB/decade', 'fc より下は +20 dB/decade'], ['Log frequency axis', '周波数軸は対数']]
    },
    {
      ex: 'Ex 7.2', lesson: 6, tape: 'tape-pink', title: 'Output capacitor C7: 8 Ω vs 4 Ω',
      ja: 'C7 = 1000 µF の出力 HPF：4 Ω だと fc が 2 倍の 40 Hz になり低音が減る',
      draw: skEx72,
      tex: [String.raw`f_c = \frac{1}{2\pi R_L C_7}:\quad 8\,\Omega \to 19.9\ \text{Hz},\qquad 4\,\Omega \to 39.8\ \text{Hz}`],
      must: [['8 Ω: fc ≈ 20 Hz', '8 Ω：fc ≈ 20 Hz'], ['4 Ω: fc ≈ 40 Hz', '4 Ω：fc ≈ 40 Hz'],
        ['Both +20 dB/decade below fc', 'どちらも fc 以下で +20 dB/decade'], ['4 Ω loses more bass', '4 Ω の方が低音を失う']]
    },
    {
      ex: 'Ex 8.2', lesson: 6, tape: '', title: 'What C4 does: two corner frequencies',
      ja: 'C4 による帰還回路の特性：0 dB から上がり始める f1 と、30.5 dB で平らになる f2',
      draw: skEx82,
      tex: [String.raw`G(f) = \frac{1 + j f/f_1}{1 + j f/f_2}`,
        String.raw`f_1 = \frac{1}{2\pi (R_4 + R_5) C_4} \approx 0.32\ \text{Hz},\qquad f_2 = \frac{1}{2\pi R_4 C_4} \approx 10.6\ \text{Hz}`],
      must: [['DC gain ×1 = 0 dB', 'DC 利得 ×1 = 0 dB'], ['f1 ≈ 0.32 Hz and f2 ≈ 10.6 Hz', 'f1 ≈ 0.32 Hz と f2 ≈ 10.6 Hz'],
        ['+20 dB/decade between them', '間は +20 dB/decade'], ['Passband ×33.35 = 30.5 dB', '通過帯域 ×33.35 = 30.5 dB']]
    },
    {
      ex: 'Ex 8.3', lesson: 4, tape: 'tape-blue', title: 'Fault: C4 shorted by a wire',
      ja: 'C4 を導線で短絡：DC 利得も 33.35 倍になり Pin 4 は + 側に張り付く',
      draw: skEx83,
      tex: [String.raw`G_{\text{DC}} = 1 + \frac{R_5}{R_4} = 33.35 \;\Rightarrow\; 33.35 \times \frac{V_S}{2} \gg V_S \;\Rightarrow\; \text{saturation at } +V_S`],
      must: [['Flat line at the + rail', '+ 側レールに張り付いた水平線'], ['No sine wave visible', '正弦波は見えない'],
        ['Reason: DC gain becomes 33.35', '理由：DC 利得が 33.35 倍になる']]
    }
  ];

  function renderSketches() {
    if (state.sketchesBuilt) return;
    const box = $('#sketchBox');
    SKETCHES.forEach(sk => {
      const card = document.createElement('article');
      card.className = `card sk-card ${sk.tape}`.trim();
      card.innerHTML =
        `<div class="q-head"><span class="topic topic-yellow">${esc(sk.ex)}</span>` +
        `<button type="button" class="help-chip help-study" data-sk-step="${sk.lesson}">📖 ${bi(`Review Step ${sk.lesson}`, `Step ${sk.lesson} で復習`)}</button></div>` +
        `<h3 class="l-en">${fmt(sk.title)}</h3>` +
        `<p class="sk-ja jp l-ja">${fmt(sk.ja)}</p>` +
        `<figure class="sk-figure">${sk.draw()}<div class="sk-cover">🙈 <span class="l-en">Draw it on paper first — tap to reveal</span><span class="l-ja jp">まず紙に描いてからタップして確認</span></div></figure>` +
        `<div class="formula"></div>` +
        `<div class="must-title">✓ ${bi('Must label', '必ず書くラベル')}</div>` +
        `<ul class="must">${sk.must.map(([en, ja]) => `<li>${biF(en, ja)}</li>`).join('')}</ul>`;
      const f = $('.formula', card);
      sk.tex.forEach(src => f.appendChild(tex(src, true)));
      $('[data-sk-step]', card).addEventListener('click', () => jumpToLesson(sk.lesson, false));
      $('.sk-figure', card).addEventListener('click', e => {
        if (state.practice) e.currentTarget.classList.toggle('revealed');
      });
      $$('.must li', card).forEach(li => li.addEventListener('click', () => li.classList.toggle('done')));
      box.appendChild(card);
    });
    state.sketchesBuilt = true;
  }

  function updatePracticeBtn() {
    const btn = $('#btnPractice');
    if (!btn) return;
    btn.classList.toggle('on', state.practice);
    btn.innerHTML = state.practice
      ? `👀 ${bi('Show all sketches', 'すべての図を表示')}`
      : `🙈 ${bi('Practice mode: hide sketches', '練習モード：図を隠す')}`;
  }

  function togglePractice() {
    state.practice = !state.practice;
    $('#sketchBox').classList.toggle('practice', state.practice);
    $$('#sketchBox .sk-figure').forEach(f => f.classList.remove('revealed'));
    updatePracticeBtn();
  }

  /* ==========================================================
     Tiered random calculation drill (Easy basics + Exam level)
     ========================================================== */
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const fx = (v, d = 2) => Number(v).toFixed(d);
  const drill = { level: 'easy', current: null, lastIdx: -1, no: 0, right: 0, total: 0, checked: false };

  const EASY_DRILLS = [
    () => {
      const Vs = pick([10, 12, 15, 18, 20, 24]);
      const ans = Vs / 2;
      return {
        tag: '★ 基本 · 中点バイアス Vs/2', lesson: 0, unit: 'V', ans, dp: 1,
        en: `Vs = ${Vs} V with R1 = R2 = 22 kΩ. What is V_BIAS (Pin 1 & Pin 4 DC voltage)?`,
        ja: `Vs = ${Vs} V、R1 = R2 = 22 kΩ（同じ抵抗2本）のとき、V_BIAS（Pin 1・Pin 4 の DC 電圧）は何 V？`,
        tex: String.raw`V_{\text{BIAS}} = \frac{V_S}{2} = \frac{${Vs}}{2} = ${fx(ans, 1)}\ \text{V}`
      };
    },
    () => {
      const R4 = pick([1, 2, 5]);
      const mult = pick([4, 9, 10, 19, 20]);
      const R5 = R4 * mult;
      const ans = 1 + mult;
      return {
        tag: '★ 基本 · 利得 G = 1 + R5/R4', lesson: 3, unit: '倍', ans, dp: 0,
        en: `Non-inverting amplifier with R5 = ${R5} kΩ and R4 = ${R4} kΩ. What is the voltage gain G?`,
        ja: `非反転増幅で R5 = ${R5} kΩ、R4 = ${R4} kΩ のとき、電圧利得 G = 1 + R5/R4 は何倍？`,
        tex: String.raw`G = 1 + \frac{R_5}{R_4} = 1 + \frac{${R5}}{${R4}} = ${ans}`
      };
    },
    () => {
      const Vin = pick([0.05, 0.1, 0.2]);
      const G = pick([10, 20, 30, 33.35]);
      const ans = Vin * G;
      return {
        tag: '★ 基本 · 出力電圧 = G × 入力', lesson: 3, unit: 'V', ans, dp: 2,
        en: `Gain G = ${G} and input peak voltage Vin = ${Vin} V. What is the output peak voltage?`,
        ja: `利得 G = ${G} 倍で入力のピーク電圧が ${Vin} V のとき、出力のピーク電圧は何 V？`,
        tex: String.raw`V_{\text{out,peak}} = G \times V_{\text{in,peak}} = ${G} \times ${Vin} = ${fx(ans)}\ \text{V}`
      };
    },
    () => {
      const Vp = pick([2, 4, 6, 8]);
      const RL = pick([4, 8]);
      const ans = (Vp * Vp) / (2 * RL);
      return {
        tag: '★ 基本 · スピーカー平均電力', lesson: 5, unit: 'W', ans, dp: 2,
        en: `Peak voltage across an RL = ${RL} Ω speaker is Vpeak = ${Vp} V. Calculate average power P = Vpeak²/(2·RL).`,
        ja: `RL = ${RL} Ω スピーカーのピーク電圧が ${Vp} V のとき、平均電力 P = Vpeak²/(2·RL) は何 W？`,
        tex: String.raw`P = \frac{V_{\text{peak}}^2}{2R_L} = \frac{${Vp}^2}{2 \times ${RL}} = ${fx(ans)}\ \text{W}`
      };
    },
    () => {
      const G = pick([2, 5, 10, 20, 33.35, 100]);
      const ans = dB(G);
      return {
        tag: '★ 基本 · 倍率 → dB 変換', lesson: 2, unit: 'dB', ans, dp: 1,
        en: `Convert voltage gain G = ${G} into decibels using G(dB) = 20·log10(G).`,
        ja: `電圧利得 G = ${G} 倍をデシベル（20·log10(G)）に直すと何 dB？`,
        tex: String.raw`G_{\text{dB}} = 20\log_{10}(${G}) = ${fx(ans, 1)}\ \text{dB}`
      };
    }
  ];

  const EXAM_DRILLS = [
    () => {
      const Vs = pick([12, 15, 18, 20, 24]), R1 = pick([10, 22, 33, 47]), R2 = pick([10, 22, 33]);
      const ans = Vs * R2 / (R1 + R2);
      const note = R1 > R2 ? ['Bias below Vs/2 → bottom half clips first', '中心が Vs/2 より下 → 下半分が先にクリップ']
        : R1 < R2 ? ['Bias above Vs/2 → top half clips first', '中心が Vs/2 より上 → 上半分が先にクリップ']
          : ['Exactly Vs/2 → symmetric clipping', 'ちょうど Vs/2 → 上下対称にクリップ'];
      return {
        tag: '★★ Ex 2 · 不均等な分圧（DC bias）', lesson: 5, unit: 'V', ans, dp: 2, note,
        en: `Vs = ${Vs} V, R1 = ${R1} kΩ, R2 = ${R2} kΩ. What is the DC voltage at pin 4?`,
        ja: `Vs = ${Vs} V、R1 = ${R1} kΩ、R2 = ${R2} kΩ のとき、Pin 4 の DC 電圧は？`,
        tex: String.raw`V_{\text{pin4}} = V_S\,\frac{R_2}{R_1 + R_2} = ${Vs} \times \frac{${R2}}{${R1} + ${R2}} = ${fx(ans)}\ \text{V}`
      };
    },
    () => {
      const db = pick([24, 25, 26, 28, 30, 32]), R4 = pick([470, 680, 1000]);
      const G = Math.pow(10, db / 20), ans = (G - 1) * R4 / 1000;
      return {
        tag: '★★ Ex 5.1 · 目標 dB から R5 を逆算', lesson: 6, unit: 'kΩ', ans, dp: 2,
        en: `Target gain ${db} dB with R4 = ${R4} Ω. What R5 do you need (in kΩ)?`,
        ja: `R4 = ${R4} Ω のまま利得を ${db} dB にしたい。必要な R5 [kΩ] は？`,
        tex: String.raw`G = 10^{${db}/20} = ${fx(G)},\qquad R_5 = (G - 1)\,R_4 = ${fx(G - 1)} \times ${R4}\,\Omega = ${fx(ans)}\ \text{k}\Omega`
      };
    },
    () => {
      const db = pick([24, 25, 26, 28]);
      const G = Math.pow(10, db / 20), R4 = 22000 / (G - 1), ans = R4 / 1000;
      const f = 1 / (2 * Math.PI * R4 * 22e-6);
      return {
        tag: '★★ Ex 5.2 · 目標 dB から R4 を逆算', lesson: 6, unit: 'kΩ', ans, dp: 2,
        note: [`C4–R4 corner moves to ≈ ${fx(f, 1)} Hz`, `C4–R4 の折れ点は約 ${fx(f, 1)} Hz に移動`],
        en: `Keep R5 = 22 kΩ. What R4 gives a gain of ${db} dB (in kΩ)?`,
        ja: `R5 = 22 kΩ のまま利得 ${db} dB にする R4 [kΩ] は？`,
        tex: String.raw`G = 10^{${db}/20} = ${fx(G)},\qquad R_4 = \frac{R_5}{G - 1} = \frac{22\,\text{k}\Omega}{${fx(G - 1)}} = ${fx(ans)}\ \text{k}\Omega`
      };
    },
    () => {
      const RL = pick([4, 6.8, 8, 16]), C7 = pick([470, 1000, 2200]);
      const ans = 1 / (2 * Math.PI * RL * C7 * 1e-6);
      return {
        tag: '★★ Ex 7.1 · 出力 HPF の遮断周波数', lesson: 2, unit: 'Hz', ans, dp: 1,
        en: `C7 = ${C7} µF with an RL = ${RL} Ω speaker. What is the cutoff frequency fc (in Hz)?`,
        ja: `C7 = ${C7} µF、スピーカー RL = ${RL} Ω のとき、遮断周波数 fc [Hz] は？`,
        tex: String.raw`f_c = \frac{1}{2\pi R_L C_7} = \frac{1}{2\pi\,(${RL}\,\Omega)(${C7}\,\mu\text{F})} = ${fx(ans, 1)}\ \text{Hz}`
      };
    },
    () => {
      const RL = pick([4, 6, 8]), fc = pick([15, 20, 25, 30]);
      const ans = 1e6 / (2 * Math.PI * RL * fc);
      return {
        tag: '★★ Ex 7.3 · 目標 fc から C7 を逆算', lesson: 6, unit: 'µF', ans, dp: 0,
        en: `RL = ${RL} Ω speaker. What is the minimum C7 (in µF) for fc ≤ ${fc} Hz?`,
        ja: `RL = ${RL} Ω のスピーカーで fc ≤ ${fc} Hz にするための最小 C7 [µF] は？`,
        tex: String.raw`C_7 \ge \frac{1}{2\pi R_L f_c} = \frac{1}{2\pi\,(${RL}\,\Omega)(${fc}\ \text{Hz})} = ${fx(ans, 0)}\ \mu\text{F}`
      };
    },
    () => {
      const Vin = pick([0.05, 0.08, 0.1, 0.12, 0.15]), RL = pick([4, 6.8, 8]);
      const Vp = Vin * 33.353, ans = Vp * Vp / (2 * RL);
      return {
        tag: '★★ Ex 4.2 · 入力からスピーカー電力', lesson: 5, unit: 'W', ans, dp: 2,
        en: `Standard gain G = 33.35, input ${Vin} V peak, RL = ${RL} Ω (no clipping). What is the speaker power P (in W)?`,
        ja: `標準利得 G = 33.35、入力 ${Vin} Vp、RL = ${RL} Ω（クリップなし）のスピーカー電力 P [W] は？`,
        tex: String.raw`V_{\text{peak}} = 33.35 \times ${Vin} = ${fx(Vp)}\ \text{V},\qquad P = \frac{V_{\text{peak}}^2}{2R_L} = \frac{${fx(Vp)}^2}{2 \times ${RL}} = ${fx(ans)}\ \text{W}`
      };
    },
    () => {
      const fc = pick([1, 2, 3, 5]), R3 = pick([10, 22, 33, 47]);
      const ans = 1e6 / (2 * Math.PI * R3 * 1e3 * fc);
      return {
        tag: '★★ Ex 6.3 · 目標 fc から C1 を逆算', lesson: 6, unit: 'µF', ans, dp: 2,
        en: `R3 = ${R3} kΩ. What is the minimum C1 (in µF) for an input cutoff fc ≤ ${fc} Hz?`,
        ja: `R3 = ${R3} kΩ で入力遮断周波数 fc ≤ ${fc} Hz にするための最小 C1 [µF] は？`,
        tex: String.raw`C_1 \ge \frac{1}{2\pi R_3 f_c} = \frac{1}{2\pi\,(${R3}\,\text{k}\Omega)(${fc}\ \text{Hz})} = ${fx(ans)}\ \mu\text{F}`
      };
    },
    () => {
      const R4 = pick([470, 680, 1000, 1500]), C4 = pick([10, 22, 47]);
      const ans = 1 / (2 * Math.PI * R4 * C4 * 1e-6);
      return {
        tag: '★★ Ex 8 · C4–R4 折れ点 f2', lesson: 6, unit: 'Hz', ans, dp: 2,
        en: `R4 = ${R4} Ω, C4 = ${C4} µF. What is the corner frequency f2 = 1/(2πR4C4) (in Hz)?`,
        ja: `R4 = ${R4} Ω、C4 = ${C4} µF のとき、折れ点 f2 = 1/(2πR4C4) [Hz] は？`,
        tex: String.raw`f_2 = \frac{1}{2\pi R_4 C_4} = \frac{1}{2\pi\,(${R4}\,\Omega)(${C4}\,\mu\text{F})} = ${fx(ans)}\ \text{Hz}`
      };
    }
  ];

  function drillPool() {
    if (drill.level === 'easy') return EASY_DRILLS;
    if (drill.level === 'exam') return EXAM_DRILLS;
    return [...EASY_DRILLS, ...EXAM_DRILLS];
  }

  function updateDrillLabels() {
    const d = drill.current;
    if (!d) return;
    const unitEn = d.unit === '倍' ? '×' : d.unit;
    $('#drillTag').textContent = state.lang === 'en' ? `Step ${d.lesson} · Calc drill` : d.tag;
    $('#drillUnit').textContent = tr(unitEn, d.unit, ' / ');
    $('#btnDrillStudy').textContent = `📖 ${tr(`Review Step ${d.lesson} method`, `解き方を Step ${d.lesson} で復習`)}`;
  }

  function newDrill() {
    const pool = drillPool();
    let t;
    do { t = Math.floor(Math.random() * pool.length); } while (t === drill.lastIdx && pool.length > 1);
    drill.lastIdx = t;
    drill.current = pool[t]();
    drill.no++;
    drill.checked = false;
    const d = drill.current;
    $('#drillNo').textContent = `Problem #${drill.no}`;
    $('#drillEn').innerHTML = fmt(d.en);
    $('#drillJa').innerHTML = fmt(d.ja);
    updateDrillLabels();
    $('#drillInput').value = '';
    $('#drillResult').hidden = true;
    $('#drillResult').innerHTML = '';
  }

  function checkDrill() {
    const d = drill.current;
    if (!d) return;
    const res = $('#drillResult');
    const val = parseFloat($('#drillInput').value.trim().replace(',', '.'));
    res.hidden = false;
    if (Number.isNaN(val)) {
      res.className = 'result bad';
      res.innerHTML = `<p class="verdict-line">${bi('Enter a number first', '数値を入れてね')}</p>`;
      return;
    }
    const ok = Math.abs(val - d.ans) / Math.max(Math.abs(d.ans), 1e-9) <= 0.03;
    if (!drill.checked) {
      drill.total++;
      if (ok) drill.right++;
      drill.checked = true;
    }
    const unitShow = d.unit === '倍' ? bi('×', '倍', '') : esc(d.unit);
    res.className = 'result ' + (ok ? 'ok' : 'bad');
    res.innerHTML =
      `<p class="verdict-line">${ok ? bi('✓ Correct!', '✓ 正解！') : bi('✗ Not quite', '✗ 惜しい')} — ${bi('answer', '答え')} ≈ ${fx(d.ans, d.dp)} ${unitShow}</p>` +
      `<div class="formula"></div>` +
      (d.note ? `<p class="drill-note">${biF(d.note[0], d.note[1])}</p>` : '');
    $('.formula', res).appendChild(tex(d.tex, true));
    $('#drillScore').textContent = `Score ${drill.right} / ${drill.total}`;
  }

  /* ==========================================================
     Interactive Fig. 3 schematic (data: assets/circuit.js)
     ========================================================== */
  const CIRC = window.CIRCUIT || null;
  const circ = { built: false, mode: 'explore', tour: 0, point: null, revealed: false, lastPoint: '' };

  // Component glyphs: every part is one tappable <g> carrying its block colour.
  function cpGroup(id, inner, hit, label) {
    const p = CIRC.parts[id], b = CIRC.blocks[p.block];
    const [hx, hy, hw, hh] = hit;
    return `<g class="cp" data-part="${id}" style="--bc:${b.color};--bf:${b.fill}" tabindex="0" role="button" aria-label="${esc(id + ' ' + p.value + ' · ' + p.en)}">` +
      `<rect class="hit" x="${hx}" y="${hy}" width="${hw}" height="${hh}" rx="10"/>${inner}${label}</g>`;
  }
  const cLbl = (x, y, a, b, anchor = 'start') =>
    `<g class="lbl">${txt(x, y, a, C.ink, 21, anchor, 700)}${b ? txt(x, y + 19, b, C.soft, 17, anchor, 600) : ''}</g>` +
    `<text class="qmark" x="${x}" y="${y + 8}" text-anchor="${anchor}">?</text>`;
  const resV = (x, y1, y2) => `<rect class="ink" x="${x - 11}" y="${y1}" width="22" height="${y2 - y1}" rx="3" fill="#fffdf7"/>`;
  const resH = (x1, x2, y) => `<rect class="ink" x="${x1}" y="${y - 11}" width="${x2 - x1}" height="22" rx="3" fill="#fffdf7"/>`;
  // Capacitor across a vertical wire (plates horizontal). pol: curved lower plate + '+' on top.
  const capV = (x, y, pol) =>
    `<path class="ink" d="M${x - 18} ${y - 5} H${x + 18}"/>` +
    (pol ? `<path class="ink" d="M${x - 18} ${y + 9} Q${x} ${y + 2} ${x + 18} ${y + 9}"/><text class="pol" x="${x - 26}" y="${y - 8}">+</text>`
      : `<path class="ink" d="M${x - 18} ${y + 5} H${x + 18}"/>`);
  // Capacitor across a horizontal wire (plates vertical). pol: '+' on the left plate.
  const capH = (x, y, pol) =>
    `<path class="ink" d="M${x - 5} ${y - 18} V${y + 18}"/><path class="ink" d="M${x + 5} ${y - 18} V${y + 18}"/>` +
    (pol ? `<text class="pol" x="${x - 20}" y="${y + 34}">+</text>` : '');
  const gnd = (x, y) => `<path class="wire" d="M${x - 14} ${y} H${x + 14} M${x - 9} ${y + 6} H${x + 9} M${x - 4} ${y + 12} H${x + 4}"/>`;
  const wire = d => `<path class="wire" d="${d}"/>`;
  const jn = (x, y) => `<circle cx="${x}" cy="${y}" r="4.5" fill="${C.ink}"/>`;

  // Where tour tags sit: [box x, box y, node x, node y]
  const NODE = {
    vs: [818, 84, 860, 60], in: [24, 112, 62, 180], bias: [40, 520, 200, 360], pin1: [300, 106, 320, 180],
    pin2: [236, 322, 400, 262], pin4: [586, 166, 640, 220], spk: [800, 318, 877, 240]
  };

  function drawSchematic() {
    const B = CIRC.blocks;
    const blk = (id, d) => `<path class="blk" data-block="${id}" d="${d}" fill="${B[id].fill}" stroke="${B[id].color}"/>`;
    let s = '';
    // colour blocks (as in the official summary)
    s += blk('power', 'M585 28 H950 V150 H585 Z');
    s += blk('bias', 'M38 212 H275 V505 H38 Z');
    s += blk('input', 'M40 148 H352 V312 H292 V202 H40 Z');
    s += blk('amp', 'M405 112 H582 V302 H405 Z');
    s += blk('feedback', 'M368 340 H668 V548 H368 Z');
    s += blk('hf', 'M680 240 H798 V392 H680 Z');
    s += blk('output', 'M805 172 H965 V300 H805 Z');

    // wires
    s += `<circle cx="60" cy="180" r="6" fill="#fffdf7" stroke="${C.ink}" stroke-width="2.4"/>` + txt(44, 165, 'IN', C.blue, 20, 'start', 700);
    s += wire('M66 180 H145 M155 180 H430') + jn(320, 180);
    s += wire('M320 180 V232 M320 292 V360 H110 V390 M110 404 V470') + jn(200, 360) + gnd(110, 470);
    s += wire('M200 228 V252 M200 312 V382 M200 442 V470') + gnd(200, 470);
    s += wire('M188 228 H212') + txt(200, 220, '+Vs', C.purple, 16, 'middle', 700);
    s += wire('M430 260 H400 V410 M400 424 V444 M400 504 V525') + jn(400, 380) + gnd(400, 525);
    s += wire('M400 380 H488 M578 380 H640 V220') + jn(640, 220);
    s += wire('M570 220 H825 M835 220 H868') + jn(710, 220);
    s += wire('M710 220 V250 M710 306 V330 M710 344 V368') + gnd(710, 368);
    s += wire('M500 175 V60 H840 M610 60 V95 M610 109 V126 M740 60 V95 M740 105 V126') + jn(610, 60) + jn(740, 60) + gnd(610, 126) + gnd(740, 126);
    s += txt(846, 66, '+Vs', C.red, 20, 'start', 700);
    s += wire('M500 265 V288') + gnd(500, 288);
    s += wire('M876 240 V272') + gnd(876, 272);

    // parts
    s += cpGroup('C1', capH(150, 180, true), [124, 154, 52, 54], cLbl(150, 140, 'C1', '', 'middle') + txt(176, 140, '2.2µF', C.soft, 15, 'start', 600));
    s += cpGroup('R3', resV(320, 232, 292), [298, 226, 46, 74], cLbl(336, 258, 'R3', '22kΩ'));
    s += cpGroup('R1', resV(200, 252, 312), [178, 246, 46, 74], cLbl(218, 278, 'R1', '22kΩ'));
    s += cpGroup('R2', resV(200, 382, 442), [178, 376, 46, 74], cLbl(218, 408, 'R2', '22kΩ'));
    s += cpGroup('C2', capV(110, 397, true), [84, 372, 52, 50], cLbl(98, 440, 'C2', '100µF', 'end'));
    s += cpGroup('U1',
      `<path class="ink" d="M430 130 L430 310 L570 220 Z" fill="#fffdf7"/>` +
      txt(442, 187, '+', C.ink, 22, 'start', 700) + txt(443, 267, '−', C.ink, 22, 'start', 700) +
      txt(418, 172, '1', C.soft, 19, 'end', 700) + txt(418, 252, '2', C.soft, 19, 'end', 700) +
      txt(510, 122, '5', C.soft, 19, 'start', 700) + txt(510, 286, '3', C.soft, 19, 'start', 700) + txt(580, 210, '4', C.soft, 19, 'start', 700),
      [420, 122, 160, 196], cLbl(492, 228, 'TDA2050', '', 'middle'));
    s += cpGroup('R5', resH(488, 578, 380), [482, 356, 102, 48], cLbl(533, 364, 'R5 22kΩ', '', 'middle'));
    s += cpGroup('C4', capV(400, 415, true), [374, 392, 52, 44], cLbl(426, 414, 'C4', '22µF'));
    s += cpGroup('R4', resV(400, 444, 504), [378, 438, 46, 74], cLbl(418, 472, 'R4', '680Ω'));
    s += cpGroup('C3', capV(610, 100, true), [584, 78, 52, 44], cLbl(634, 98, 'C3', '1000µF'));
    s += cpGroup('C5', capV(740, 100, false), [714, 78, 52, 44], cLbl(764, 98, 'C5', '100nF'));
    s += cpGroup('R6', resV(710, 250, 306), [688, 244, 46, 68], cLbl(728, 272, 'R6', '2.2Ω'));
    s += cpGroup('C6', capV(710, 337, false), [684, 314, 52, 44], cLbl(736, 336, 'C6', '0.47µF'));
    s += cpGroup('C7', capH(830, 220, true), [806, 194, 50, 54], cLbl(830, 186, 'C7 1000µF', '', 'middle'));
    s += cpGroup('RL',
      `<rect class="ink" x="868" y="202" width="16" height="38" rx="2" fill="#fffdf7"/><path class="ink" d="M884 206 L912 182 V260 L884 236 Z" fill="#fffdf7"/>`,
      [862, 176, 58, 90], cLbl(920, 212, 'RL', '8Ω'));

    s += `<g id="circTags"></g>`;
    return `<svg viewBox="0 0 975 560" class="circ-svg" id="circSvgEl" role="group" aria-label="TDA2050 single-supply amplifier, Fig. 3">${s}</svg>`;
  }

  function circHighlight(parts = [], blocks = []) {
    const svg = $('#circSvgEl');
    const ps = new Set(parts);
    blocks.forEach(b => CIRC.blocks[b].parts.forEach(p => ps.add(p)));
    svg.classList.toggle('has-sel', ps.size > 0 || blocks.length > 0);
    $$('.cp', svg).forEach(g => g.classList.toggle('on', ps.has(g.dataset.part)));
    $$('.blk', svg).forEach(r => r.classList.toggle('on', blocks.includes(r.dataset.block)));
    $$('#circLegend .chip').forEach(c => c.classList.toggle('on', blocks.includes(c.dataset.block)));
  }

  function circTags(tags = []) {
    $('#circTags').innerHTML = tags.map(([node, label]) => {
      const [x, y, px, py] = NODE[node];
      const w = label.length * 8.6 + 22;
      return line(px, py, x + w / 2, y + 15, C.red, 1.6, '4 4') + `<circle cx="${px}" cy="${py}" r="6" fill="${C.red}"/>` +
        `<rect x="${x}" y="${y}" width="${n1(w)}" height="30" rx="6" fill="#fff5b8" stroke="${C.red}" stroke-width="1.6"/>` +
        txt(x + 11, y + 21, label, C.red, 16, 'start', 700);
    }).join('');
  }

  const blockChip = id => {
    const b = CIRC.blocks[id];
    return `<button type="button" class="chip circ-chip" data-block="${id}" style="--bc:${b.color};--bf:${b.fill}">● ${biT(b.en, b.ja)}</button>`;
  };
  const partChip = id => {
    const b = CIRC.blocks[CIRC.parts[id].block];
    return `<button type="button" class="chip circ-chip" data-part="${id}" style="--bc:${b.color};--bf:${b.fill}">${fmt(id)} <small>${esc(CIRC.parts[id].value)}</small></button>`;
  };
  const studyBtn = step => `<button type="button" class="help-chip help-study" data-study="${step}">📖 ${bi(`Review Step ${step}`, `わからない！Step ${step} で復習`)}</button>`;
  const enAns = s => `<p class="circ-en l-en"><span class="circ-en-tag">✍ Model answer (EN)</span>${fmt(s)}</p>`;

  function panelFill(html, texSrc) {
    const panel = $('#circPanel');
    panel.innerHTML = html;
    if (texSrc) panel.querySelector('.circ-tex').appendChild(tex(texSrc));
    panel.style.setProperty('--bc', panel.dataset.bc || C.ink);
  }

  function showPart(id) {
    const p = CIRC.parts[id], b = CIRC.blocks[p.block];
    circHighlight([id], []);
    circTags([]);
    $('#circPanel').dataset.bc = b.color;
    panelFill(
      `<div class="circ-top"><span class="circ-badge" style="--bc:${b.color};--bf:${b.fill}">${fmt(id)} · ${esc(p.value)}</span>` +
      `<button type="button" class="chip circ-chip" data-block="${p.block}" style="--bc:${b.color};--bf:${b.fill}">● ${bi(`See ${esc(b.en)}`, `${esc(b.ja)} を見る`)}</button></div>` +
      `<h3 class="circ-title">${bi(fmt(p.en), esc(p.ja), '<br>')}</h3>` +
      `<p class="circ-sub"><small>${biT(p.kindEn || p.kind, p.kind)}</small></p>` +
      `<p class="circ-role jp l-ja">${p.role}</p>` + enAns(p.answer) +
      (p.tex ? `<div class="formula circ-tex"></div>` : '') +
      (p.whatif && p.whatif.length ? `<div class="circ-whatif"><b>🤔 ${bi('What-if fault questions (Exam style)', 'もし〜なら？（テストで聞かれる形）')}</b>` +
        p.whatif.map(([qJa, aJa, qEn, aEn]) =>
          `<details><summary>${biF(qEn || qJa, qJa)}</summary><p class="l-en">${fmt(aEn || aJa)}</p><p class="jp l-ja">${aJa}</p></details>`
        ).join('') + `</div>` : '') +
      `<div class="help-bar">${studyBtn(b.lesson)}</div>`, p.tex);
  }

  function showBlock(id) {
    const b = CIRC.blocks[id];
    circHighlight([], [id]);
    circTags([]);
    $('#circPanel').dataset.bc = b.color;
    panelFill(
      `<div class="circ-top"><span class="circ-badge" style="--bc:${b.color};--bf:${b.fill}">● ${biT(b.en, b.ja)}</span></div>` +
      `<h3 class="circ-title">${biT(b.en, b.ja, '<br>')}</h3>` +
      `<div class="chips">${b.parts.map(partChip).join('')}</div>` +
      `<p class="circ-role jp l-ja">${b.what}</p>` + enAns(b.answer) +
      (b.tex ? `<div class="formula circ-tex"></div>` : '') +
      `<div class="help-bar">${studyBtn(b.lesson)}</div>`, b.tex);
  }

  function showTour(i) {
    const T = CIRC.tour;
    circ.tour = (i + T.length) % T.length;
    const t = T[circ.tour];
    circHighlight([], t.blocks);
    circTags(t.tags);
    $('#circPanel').dataset.bc = CIRC.blocks[t.blocks[0]].color;
    panelFill(
      `<div class="circ-top"><span class="circ-badge">${bi(`Signal tour ${circ.tour + 1} / ${T.length}`, `信号の旅 ${circ.tour + 1} / ${T.length}`)} · Vs = 20 V, IN = 3.3 V + 0.2 sin(2π·1000t)</span></div>` +
      `<h3 class="circ-title">${biT(t.enTitle || t.title, t.title, '<br>')}</h3>` +
      `<p class="circ-role jp l-ja">${esc(t.ja)}</p>` + enAns(t.en) +
      `<div class="chips">${t.blocks.map(blockChip).join('')}</div>` +
      `<div class="nav"><button type="button" class="btn" data-tour="-1">← ${bi('Prev', '前へ')}</button><button type="button" class="btn btn-primary" data-tour="1">${bi('Next', '次へ')} →</button></div>`);
  }

  function showPoint(reveal) {
    const ids = Object.keys(CIRC.parts);
    if (!reveal) {
      let id;
      do { id = ids[Math.floor(Math.random() * ids.length)]; } while (id === circ.lastPoint && ids.length > 1);
      circ.point = circ.lastPoint = id;
    }
    circ.revealed = reveal;
    const svg = $('#circSvgEl');
    svg.classList.toggle('quiz', !reveal);
    if (reveal) { showPart(circ.point); }
    else {
      circHighlight([circ.point], []);
      circTags([]);
      $('#circPanel').dataset.bc = C.red;
      panelFill(`<div class="circ-top"><span class="circ-badge">🎯 ${bi('Point quiz', '指さしクイズ')}</span></div>` +
        `<h3 class="circ-title">${bi('What is the highlighted part, and what does it do?', '赤く光っている「?」の部品は何？ どんな役割？', '<br>')}</h3>` +
        `<p class="circ-role">${bi('Name the component, its block, and its role in 1–2 sentences before revealing.', '名前・どのブロックか・役割を、紙か声で 1〜2 文で言ってから答えを見よう。', '<br>')}</p>`);
    }
    $('#circPanel').insertAdjacentHTML('beforeend',
      `<div class="nav">${reveal ? '' : `<button type="button" class="btn btn-primary" data-point="reveal">${bi('Reveal answer', '答えを見る')}</button>`}` +
      `<button type="button" class="btn" data-point="next">${bi('Next part', '次の部品')} →</button></div>`);
  }

  function setCircMode(m) {
    circ.mode = m;
    $$('#circSeg button').forEach(b => b.classList.toggle('on', b.dataset.cmode === m));
    $('#circSvgEl').classList.remove('quiz');
    if (m === 'tour') showTour(circ.tour);
    else if (m === 'point') showPoint(false);
    else {
      circHighlight([], []);
      circTags([]);
      $('#circPanel').dataset.bc = C.ink;
      panelFill(`<h3 class="circ-title">👆 ${bi('Tap any part or colored block on the schematic', '回路図の部品か、色のついたブロックをタップ', '<br>')}</h3>` +
        `<p class="circ-role">${bi('Tap a part for its name, role, exam answer, and fault questions. Tap a colored block for the block summary, or try “🎵 Signal tour”.', '部品をタップ → 名前・役割・模範解答・「もし壊れたら？」。色の付いた背景（または丸ボタン）をタップ → ブロック全体の説明。迷ったら「🎵 信号の旅」へ。', '<br>')}</p>`);
    }
  }

  function renderCircuit() {
    if (!CIRC) return;
    if (circ.built) return;
    circ.built = true;
    $('#circLegend').innerHTML = Object.keys(CIRC.blocks).map(blockChip).join('');
    $('#circSvg').innerHTML = drawSchematic();
    $('#circQA').innerHTML = CIRC.qa.map((q, i) =>
      `<details class="entry circ-qa" data-qa="${i}"><summary><span class="num">${esc(q.ex)}</span>` +
      `<span class="entry-q">${bi(fmt(q.q), esc(q.ja), '<br>')}</span></summary>` +
      `<div class="entry-body"><div class="chips">${q.parts.map(partChip).join('')}</div>` + enAns(q.answer) +
      (q.note ? `<p class="circ-role jp l-ja">💡 ${q.note}</p>` : '') +
      `<div class="help-bar"><button type="button" class="help-chip" data-qa-show="${i}">📍 ${bi('Highlight on schematic', '回路図で場所を光らせる')}</button>${studyBtn(q.lesson)}</div></div></details>`).join('');

    const view = $('#view-circuit');
    const pick = el => {
      if (circ.mode === 'point' && !el.closest('#circPanel, #circQA')) return; // quiz: no peeking via taps
      const qa = el.closest('[data-qa-show]');
      if (qa) {
        const q = CIRC.qa[qa.dataset.qaShow];
        if (circ.mode !== 'explore') setCircMode('explore');
        circHighlight(q.parts, []);
        circTags([]);
        $('#circPanel').dataset.bc = C.red;
        panelFill(`<div class="circ-top"><span class="circ-badge">✍ ${esc(q.ex)}</span></div>` +
          `<h3 class="circ-title">${bi(fmt(q.q), esc(q.ja), '<br>')}</h3>` +
          `<div class="chips">${q.parts.map(partChip).join('')}</div>` + enAns(q.answer) +
          (q.note ? `<p class="circ-role jp l-ja">💡 ${q.note}</p>` : '') + `<div class="help-bar">${studyBtn(q.lesson)}</div>`);
        $('#circSvg').scrollIntoView({ behavior: 'smooth', block: 'center' });
        return true;
      }
      const part = el.closest('[data-part]'), blk = el.closest('[data-block]');
      if (part) { if (circ.mode !== 'explore') setCircMode('explore'); showPart(part.dataset.part); return true; }
      if (blk) { if (circ.mode !== 'explore') setCircMode('explore'); showBlock(blk.dataset.block); return true; }
      return false;
    };
    view.addEventListener('click', e => {
      const t = e.target;
      const study = t.closest('[data-study]');
      if (study) { jumpToLesson(Number(study.dataset.study), true); return; }
      const tour = t.closest('[data-tour]');
      if (tour) { showTour(circ.tour + Number(tour.dataset.tour)); return; }
      const pt = t.closest('[data-point]');
      if (pt) { showPoint(pt.dataset.point === 'reveal'); return; }
      const seg = t.closest('[data-cmode]');
      if (seg) { setCircMode(seg.dataset.cmode); return; }
      if (t.closest('summary')) return;
      // phones: the panel sits below the schematic, so bring it into view after a tap
      if (pick(t) && !t.closest('#circPanel, #circQA') && innerWidth < 900) $('#circPanel').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
    view.addEventListener('keydown', e => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.cp')) { e.preventDefault(); e.target.dispatchEvent(new MouseEvent('click', { bubbles: true })); }
    });
    setCircMode('explore');
  }

  /* ==========================================================
     Kit Assembly, Final Report Roadmap & Lab Measurement Log
     ========================================================== */
  const LAB = window.LAB_GUIDE;
  const lab = {
    built: false,
    sub: store.get('ece_nb_lab_sub', 'build'),
    bbStep: 'all',
    bbSel: null,
    checks: new Set(store.get('ece_nb_lab_checks', [])),
    log: store.get('ece_nb_lab_log', {})
  };
  if (!['build', 'report', 'log'].includes(lab.sub)) lab.sub = 'build';

  function drawBreadboardSvg() {
    const W = 980, H = 515;
    const cols = 29;
    const x0 = 96, dx = 29;
    const cx = c => x0 + (c - 1) * dx;

    // Y positions for rows
    const Y = {
      tp: 56,  // Top +Vs (Red)
      tg: 80,  // Top GND (Blue)
      a: 124, b: 148, c: 172, d: 196, e: 220,
      f: 276, g: 300, h: 324, i: 348, j: 372,
      bg: 416, // Bottom GND (Blue)
      br: 440  // Bottom Red (Unused)
    };

    let s = '';
    // Outer breadboard body
    s += `<rect x="14" y="14" width="${W - 28}" height="${H - 28}" rx="14" fill="#fbf9f3" stroke="${C.ink}" stroke-width="2.2"/>`;
    // Top power rail box
    s += `<rect x="74" y="40" width="${cols * dx + 14}" height="56" rx="8" fill="#ffffff" stroke="#d5dce6" stroke-width="1.3"/>`;
    s += `<line x1="82" y1="${Y.tp - 11}" x2="${cx(cols) + 12}" y2="${Y.tp - 11}" stroke="#e2554d" stroke-width="2.6" stroke-linecap="round"/>`;
    s += `<line x1="82" y1="${Y.tg + 11}" x2="${cx(cols) + 12}" y2="${Y.tg + 11}" stroke="#3d7fc4" stroke-width="2.6" stroke-linecap="round"/>`;
    // Bottom power rail box
    s += `<rect x="74" y="400" width="${cols * dx + 14}" height="56" rx="8" fill="#ffffff" stroke="#d5dce6" stroke-width="1.3"/>`;
    s += `<line x1="82" y1="${Y.bg - 11}" x2="${cx(cols) + 12}" y2="${Y.bg - 11}" stroke="#3d7fc4" stroke-width="2.6" stroke-linecap="round"/>`;
    s += `<line x1="82" y1="${Y.br + 11}" x2="${cx(cols) + 12}" y2="${Y.br + 11}" stroke="#d8dde6" stroke-width="2" stroke-dasharray="6 6"/>`;
    // Center trench (gutter)
    s += `<rect x="74" y="236" width="${cols * dx + 14}" height="24" rx="4" fill="#ebe5d8" stroke="#d5cec0" stroke-width="1.2"/>`;
    s += jtxt(x0 + 13.5 * dx, 252, '◀ 中央の溝（a–e と f–j は絶縁） ▶', '#8a8275', 11, 'middle', 600);

    // Row labels on the left
    s += txt(66, Y.tp + 5, '+Vs', '#d2554d', 15, 'end', 700);
    s += txt(66, Y.tg + 5, 'GND', '#3d6fb4', 14, 'end', 700);
    ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j'].forEach(r => {
      s += txt(66, Y[r] + 5, r, C.soft, 14, 'end', 700);
    });
    s += txt(66, Y.bg + 5, 'GND', '#3d6fb4', 14, 'end', 700);
    s += jtxt(66, Y.br + 4, '未使用', '#9aa3b2', 10, 'end', 600);

    // Highlight active vertical 5-hole strips so internal connections are unmistakable
    const strips = [
      { col: 7,  half: 'top', color: '#7b5fc4', tag: 'VBIAS' },
      { col: 10, half: 'top', color: '#3d7fc4', tag: 'IN' },
      { col: 13, half: 'top', color: '#3d7fc4', tag: 'Pin1' },
      { col: 15, half: 'top', color: '#6b7488', tag: 'Pin3' },
      { col: 17, half: 'top', color: '#e07a3f', tag: 'Pin5' },
      { col: 11, half: 'bot', color: '#3f8f5f', tag: 'C4-R4' },
      { col: 14, half: 'bot', color: '#3f8f5f', tag: 'Pin2' },
      { col: 16, half: 'bot', color: '#d2554d', tag: 'Pin4' },
      { col: 20, half: 'bot', color: '#2f8f9d', tag: 'R6-C6' },
      { col: 22, half: 'bot', color: '#e3963e', tag: 'OUT' },
      { col: 25, half: 'bot', color: '#d2554d', tag: 'VOUT' }
    ];
    strips.forEach(st => {
      const x = cx(st.col) - 10;
      const y = st.half === 'top' ? Y.a - 10 : Y.f - 10;
      s += `<rect x="${x}" y="${y}" width="20" height="116" rx="8" fill="${st.color}" opacity="0.14"/>`;
      s += txt(cx(st.col), st.half === 'top' ? Y.a - 14 : Y.j + 21, st.tag, st.color, 11, 'middle', 700);
    });

    // Column numbers & breadboard holes
    for (let c = 1; c <= cols; c++) {
      const x = cx(c);
      const major = c === 1 || c % 5 === 0;
      s += txt(x, 34, String(c), major ? C.ink : '#9ba4b4', major ? 13 : 11, 'middle', major ? 700 : 500);
      s += txt(x, 474, String(c), major ? C.ink : '#9ba4b4', major ? 13 : 11, 'middle', major ? 700 : 500);
      // Power holes (grouped in 5s visually, all usable on 1..29)
      ['tp', 'tg', 'bg', 'br'].forEach(r => {
        s += `<circle cx="${x}" cy="${Y[r]}" r="3.4" fill="#d9dfe8" stroke="#9aa4b4" stroke-width="0.9"/>`;
      });
      ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j'].forEach(r => {
        s += `<rect x="${x - 3.4}" y="${Y[r] - 3.4}" width="6.8" height="6.8" rx="1.6" fill="#d9dfe8" stroke="#9aa4b4" stroke-width="0.9"/>`;
      });
    }

    // External connection tags (always visible)
    // DC Power in (left)
    s += `<rect x="18" y="${Y.tp - 11}" width="50" height="20" rx="5" fill="#ffd9d5" stroke="#d2554d" stroke-width="1.4"/>`;
    s += txt(43, Y.tp + 4, '+15V', '#a33a33', 13, 'middle', 700);
    s += `<rect x="18" y="${Y.tg - 10}" width="50" height="20" rx="5" fill="#d9e9fb" stroke="#3d6fb4" stroke-width="1.4"/>`;
    s += txt(43, Y.tg + 4, '0V', '#265187', 13, 'middle', 700);
    // Input signal & CH1 probe tag at 10a
    s += `<line x1="${cx(10)}" y1="${Y.a}" x2="${cx(10)}" y2="${Y.a - 24}" stroke="#3d7fc4" stroke-width="2.2" stroke-dasharray="3 2"/>`;
    s += `<circle cx="${cx(10)}" cy="${Y.a}" r="4.8" fill="#3d7fc4" stroke="#fff" stroke-width="1.3"/>`;
    s += `<rect x="${cx(10) - 34}" y="${Y.a - 46}" width="68" height="20" rx="6" fill="#dceafa" stroke="#3d7fc4" stroke-width="1.5"/>`;
    s += txt(cx(10), Y.a - 32, 'IN / CH1', '#265187', 12, 'middle', 700);
    // Output CH2 probe tag at 25f
    s += `<circle cx="${cx(25)}" cy="${Y.f}" r="4.8" fill="#d2554d" stroke="#fff" stroke-width="1.3"/>`;
    s += `<line x1="${cx(25)}" y1="${Y.f}" x2="${cx(26) + 12}" y2="${Y.f - 16}" stroke="#d2554d" stroke-width="1.8" stroke-dasharray="3 2"/>`;
    s += `<rect x="${cx(26) - 10}" y="${Y.f - 34}" width="72" height="20" rx="6" fill="#fadcd9" stroke="#d2554d" stroke-width="1.5"/>`;
    s += txt(cx(26) + 26, Y.f - 20, 'CH2 (負荷)', '#a33a33', 11, 'middle', 700);
    // DMM test point 7e
    s += `<circle cx="${cx(7)}" cy="${Y.e}" r="5" fill="#fff0a0" stroke="#7b5fc4" stroke-width="1.8"/>`;
    s += txt(cx(7) - 34, Y.e + 4, '7.5V?', '#7b5fc4', 12, 'middle', 700);

    // Helper: wrap an interactive component group
    const itemWrap = (id, step, inner) =>
      `<g class="bb-item" data-bb-id="${id}" data-bb-step="${step}" tabindex="0" role="button" aria-label="${id}">${inner}</g>`;
    const pinDot = (x, y, fill = '#2e3a55') =>
      `<circle cx="${n1(x)}" cy="${n1(y)}" r="4.5" fill="${fill}" stroke="#fff" stroke-width="1.2"/>`;
    const pill = (x, y, text, bg = '#fffdf7', fg = C.ink, bd = C.ink) => {
      const w = Math.max(28, text.length * 7.8 + 10);
      return `<rect x="${n1(x - w / 2)}" y="${n1(y - 9)}" width="${n1(w)}" height="18" rx="5" fill="${bg}" stroke="${bd}" stroke-width="1.2"/>` +
             `<text x="${n1(x)}" y="${n1(y + 4)}" fill="${fg}" font-size="11.5" text-anchor="middle" font-weight="700" class="bb-lbl">${esc(text)}</text>`;
    };

    // Draw resistor between two holes (x1,y1) -> (x2,y2)
    const drawRes = (id, step, x1, y1, x2, y2, label, val, bands, lblOffX = 0, lblOffY = 0) => {
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
      const ang = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
      const bw = 28, bh = 11;
      let g = `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#7a8299" stroke-width="2.6" stroke-linecap="round"/>`;
      g += pinDot(x1, y1, '#5a6378') + pinDot(x2, y2, '#5a6378');
      g += `<g transform="translate(${n1(mx)},${n1(my)}) rotate(${n1(ang)})">`;
      g += `<rect x="${-bw / 2}" y="${-bh / 2}" width="${bw}" height="${bh}" rx="4" fill="#f3dcb2" stroke="${C.ink}" stroke-width="1.5"/>`;
      bands.forEach((bc, bi) => {
        const bx = -9 + bi * 6;
        g += `<rect x="${bx}" y="${-bh / 2 + 1}" width="3" height="${bh - 2}" fill="${bc}"/>`;
      });
      g += `</g>`;
      g += pill(mx + lblOffX, my + lblOffY, `${label} ${val}`, '#fffdf7', C.ink, '#9d7c49');
      return itemWrap(id, step, g);
    };

    // Draw electrolytic capacitor (polarised: + pin at (xp,yp), - pin at (xm,ym))
    const drawElCap = (id, step, xp, yp, xm, ym, label, val, bodyCol = '#3b6ea5', r = 13, lblOffX = 0, lblOffY = 0) => {
      const mx = (xp + xm) / 2, my = (yp + ym) / 2;
      const ang = Math.atan2(ym - yp, xm - xp) * 180 / Math.PI;
      let g = `<line x1="${xp}" y1="${yp}" x2="${xm}" y2="${ym}" stroke="#7a8299" stroke-width="2.5"/>`;
      g += pinDot(xp, yp, '#d2554d') + pinDot(xm, ym, '#3d6fb4');
      g += `<g transform="translate(${n1(mx)},${n1(my)}) rotate(${n1(ang)})">`;
      g += `<circle cx="0" cy="0" r="${r}" fill="${bodyCol}" stroke="${C.ink}" stroke-width="1.6"/>`;
      // White minus stripe on the +x side (towards xm, ym)
      g += `<path d="M${n1(r * 0.35)} ${n1(-r * 0.92)} A${r} ${r} 0 0 1 ${n1(r * 0.35)} ${n1(r * 0.92)} Z" fill="#eef2f7"/>`;
      g += `<text x="${n1(-r * 0.38)}" y="4" fill="#fff0a0" font-size="13" text-anchor="middle" font-weight="700">+</text>`;
      g += `<text x="${n1(r * 0.56)}" y="4" fill="${C.ink}" font-size="13" text-anchor="middle" font-weight="700">−</text>`;
      g += `</g>`;
      g += pill(mx + lblOffX, my + lblOffY, `${label} ${val}`, '#fffdf7', bodyCol, bodyCol);
      return itemWrap(id, step, g);
    };

    // Draw non-polarised cap
    const drawNpCap = (id, step, x1, y1, x2, y2, label, val, fillCol, lblOffX = 0, lblOffY = 0) => {
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
      let g = `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#7a8299" stroke-width="2.5"/>`;
      g += pinDot(x1, y1, '#5a6378') + pinDot(x2, y2, '#5a6378');
      g += `<rect x="${n1(mx - 10)}" y="${n1(my - 8)}" width="20" height="16" rx="5" fill="${fillCol}" stroke="${C.ink}" stroke-width="1.5"/>`;
      g += pill(mx + lblOffX, my + lblOffY, `${label} ${val}`, '#fffdf7', C.ink, C.ink);
      return itemWrap(id, step, g);
    };

    // Draw curved jumper wire
    const drawWire = (id, step, d, x1, y1, x2, y2, col, label, lx, ly) => {
      let g = `<path d="${d}" fill="none" stroke="${col}" stroke-width="4.2" stroke-linecap="round"/>`;
      g += `<path d="${d}" fill="none" stroke="#ffffff" stroke-width="1" stroke-opacity="0.35" stroke-linecap="round"/>`;
      g += pinDot(x1, y1, col) + pinDot(x2, y2, col);
      if (label) g += pill(lx, ly, label, '#fffdf7', col, col);
      return itemWrap(id, step, g);
    };

    // === STEP 1: Power & TDA2050 ===
    // J_GND1: top blue col 2 <-> bottom blue col 2
    s += drawWire('J_GND1', 's1',
      `M${cx(2)} ${Y.tg} C${cx(2) - 22} 180, ${cx(2) - 22} 320, ${cx(2)} ${Y.bg}`,
      cx(2), Y.tg, cx(2), Y.bg, '#2e3a55', 'GND連結', cx(2) + 28, 250);

    // J_P3: 15a -> top blue col 15
    s += drawWire('J_P3', 's1',
      `M${cx(15)} ${Y.a} L${cx(15)} ${Y.tg}`,
      cx(15), Y.a, cx(15), Y.tg, '#2e3a55', 'Pin3→GND', cx(15) - 34, 102);

    // J_P5: 17a -> top red col 17
    s += drawWire('J_P5', 's1',
      `M${cx(17)} ${Y.a} C${cx(17) - 8} 92, ${cx(17) - 8} 72, ${cx(17)} ${Y.tp}`,
      cx(17), Y.a, cx(17), Y.tp, '#d2554d', 'Pin5→+Vs', cx(17) + 40, 100);

    // C5 (100 nF ceramic): 17b <-> top blue col 18
    s += drawNpCap('C5', 's1', cx(17), Y.b, cx(18), Y.tg, 'C5', '100nF', '#f7c95c', 48, 22);

    // C3 (1000 uF electrolytic): + top red col 20 <-> - top blue col 20
    s += drawElCap('C3', 's1', cx(20), Y.tp, cx(20), Y.tg, 'C3', '1000µF', '#d97236', 14, 54, 0);

    // U1: TDA2050 Pentawatt straddling trench (1:13e, 2:14f, 3:15e, 4:16f, 5:17e)
    {
      const icL = cx(13) - 10, icW = (cx(17) - cx(13)) + 20;
      const icMid = cx(15);
      let g = '';
      // 5 pins entering holes
      const icPins = [
        { p: 1, x: cx(13), y: Y.e, col: '#3d7fc4' },
        { p: 2, x: cx(14), y: Y.f, col: '#3f8f5f' },
        { p: 3, x: cx(15), y: Y.e, col: '#2e3a55' },
        { p: 4, x: cx(16), y: Y.f, col: '#d2554d' },
        { p: 5, x: cx(17), y: Y.e, col: '#e07a3f' }
      ];
      icPins.forEach(pt => {
        g += `<line x1="${pt.x}" y1="246" x2="${pt.x}" y2="${pt.y}" stroke="${pt.col}" stroke-width="4.5" stroke-linecap="round"/>`;
        g += pinDot(pt.x, pt.y, pt.col);
      });
      // Metal tab (top edge of IC)
      g += `<rect x="${icL + 10}" y="226" width="${icW - 20}" height="12" rx="2" fill="#cfd6e0" stroke="${C.ink}" stroke-width="1.5"/>`;
      // Black package body across center trench
      g += `<rect x="${icL}" y="236" width="${icW}" height="28" rx="4" fill="#3a4357" stroke="${C.ink}" stroke-width="1.8"/>`;
      g += `<text x="${icMid}" y="254" fill="#fffdf7" font-size="13.5" text-anchor="middle" font-weight="700">TDA2050 (1–5)</text>`;
      // Tiny pin numbers
      icPins.forEach(pt => {
        const ny = pt.p % 2 === 1 ? pt.y - 10 : pt.y + 13;
        g += `<text x="${pt.x}" y="${ny}" fill="${pt.col}" font-size="11.5" text-anchor="middle" font-weight="700">${pt.p}</text>`;
      });
      s += itemWrap('U1', 's1', g);
    }

    // === STEP 2: Bias network (col 7 = VBIAS) ===
    // R1 (22k): top red col 7 <-> 7a
    s += drawRes('R1', 's2', cx(7), Y.tp, cx(7), Y.a, 'R1', '22k', ['#d2554d', '#d2554d', '#e3963e'], -42, -10);
    // R2 (22k): 7b <-> top blue col 8
    s += drawRes('R2', 's2', cx(7), Y.b, cx(8), Y.tg, 'R2', '22k', ['#d2554d', '#d2554d', '#e3963e'], 38, 12);
    // C2 (100uF): + 7c <-> - top blue col 6
    s += drawElCap('C2', 's2', cx(7), Y.c, cx(6), Y.tg, 'C2', '100µF', '#7b5fc4', 12, -50, 18);

    // === STEP 3: Input & Feedback ===
    // C1 (2.2uF): - 10c <-> + 13c
    s += drawElCap('C1', 's3', cx(13), Y.c, cx(10), Y.c, 'C1', '2.2µF', '#3d7fc4', 11, 0, -21);
    // R3 (22k): 7d <-> 13d
    s += drawRes('R3', 's3', cx(7), Y.d, cx(13), Y.d, 'R3', '22k', ['#d2554d', '#d2554d', '#e3963e'], 0, 17);
    // R5 (22k): 14g <-> 16g
    s += drawRes('R5', 's3', cx(14), Y.g, cx(16), Y.g, 'R5', '22k', ['#d2554d', '#d2554d', '#e3963e'], 0, 18);
    // C4 (22uF): + 14i <-> - 11i
    s += drawElCap('C4', 's3', cx(14), Y.i, cx(11), Y.i, 'C4', '22µF', '#3f8f5f', 12, 0, -22);
    // R4 (680 Ohm): 11j <-> bottom blue col 11
    s += drawRes('R4', 's3', cx(11), Y.j, cx(11), Y.bg, 'R4', '680Ω', ['#3d6fb4', '#7a8299', '#8b5a2b'], -44, 0);

    // === STEP 4: Output, Zobel & Load ===
    // R6 (2.2 Ohm): 16i <-> 20i
    s += drawRes('R6', 's4', cx(16), Y.i, cx(20), Y.i, 'R6', '2.2Ω', ['#d2554d', '#d2554d', '#d4a017'], 0, 18);
    // C6 (0.47 uF film): 20j <-> bottom blue col 20
    s += drawNpCap('C6', 's4', cx(20), Y.j, cx(20), Y.bg, 'C6', '0.47µF', '#e07a5f', 44, 0);
    // J_OUT: 16h -> 22h
    s += drawWire('J_OUT', 's4',
      `M${cx(16)} ${Y.h} Q${cx(19)} ${Y.h - 24} ${cx(22)} ${Y.h}`,
      cx(16), Y.h, cx(22), Y.h, '#e3963e', 'Pin4→C7', cx(19), Y.h - 24);
    // C7 (1000 uF electrolytic): + 22g <-> - 25g
    s += drawElCap('C7', 's4', cx(22), Y.g, cx(25), Y.g, 'C7', '1000µF', '#c84b44', 15, 0, -24);
    // RL (6.8 Ohm power resistor): 25i <-> bottom blue col 27
    {
      const x1 = cx(25), y1 = Y.i, x2 = cx(27), y2 = Y.bg;
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
      let g = `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#7a8299" stroke-width="3"/>`;
      g += pinDot(x1, y1, '#d2554d') + pinDot(x2, y2, '#3d6fb4');
      g += `<rect x="${n1(mx - 22)}" y="${n1(my - 13)}" width="44" height="26" rx="4" fill="#ffffff" stroke="#2e3a55" stroke-width="2"/>`;
      g += `<text x="${n1(mx)}" y="${n1(my + 4)}" fill="#d2554d" font-size="12" text-anchor="middle" font-weight="700">RL 6.8Ω</text>`;
      g += pill(mx + 22, my - 30, '負荷(浮かせて挿す)', '#fff0ee', '#a33a33', '#d2554d');
      s += itemWrap('RL', 's4', g);
    }

    return `<svg id="bbSvgEl" viewBox="0 0 ${W} ${H}" class="bb-svg" role="img" aria-label="TDA2050 Breadboard Layout">${s}</svg>`;
  }

  function updateBreadboardView() {
    if (!LAB || !LAB.breadboard) return;
    const stepId = lab.bbStep;
    $$('[data-bbstep]').forEach(b => b.classList.toggle('on', b.dataset.bbstep === stepId));
    const svg = $('#bbSvgEl');
    if (svg) {
      svg.classList.toggle('bb-filtered', stepId !== 'all');
      $$('.bb-item', svg).forEach(el => {
        const match = stepId === 'all' || el.dataset.bbStep === stepId;
        el.classList.toggle('bb-on', match);
        el.classList.toggle('bb-sel', el.dataset.bbId === lab.bbSel);
      });
    }
    const stepObj = LAB.breadboard.steps.find(x => x.id === stepId) || LAB.breadboard.steps[0];
    const items = stepId === 'all' ? LAB.breadboard.items : LAB.breadboard.items.filter(it => it.step === stepId);
    const selItem = LAB.breadboard.items.find(it => it.id === lab.bbSel);
    const panel = $('#bbPanel');
    if (!panel) return;

    const selHtml = selItem
      ? `<div class="bb-detail">
          <div class="circ-top">
            <span class="circ-badge" style="--bc:${selItem.color};--bf:#fffdf7">${biT(selItem.labelEn || selItem.label, selItem.label)} · ${biT(selItem.valEn || selItem.val, selItem.val)}</span>
            <span class="chip">${bi('Holes', '穴')}: <b>${biT(selItem.fromEn || selItem.from, selItem.from)}</b> ↔ <b>${biT(selItem.toEn || selItem.to, selItem.to)}</b></span>
            ${CIRC && CIRC.parts[selItem.id] ? `<button type="button" class="lab-mini-btn" data-jump-part="${esc(selItem.id)}">🔌 ${bi('See role on schematic', '回路図で役割を見る')}</button>` : ''}
          </div>
          <p class="bb-tip">${biF(selItem.tipEn || selItem.tip, selItem.tip, '<br>')}</p>
        </div>`
      : '';

    const listHtml = items.map(it => `
      <button type="button" class="bb-chip${it.id === lab.bbSel ? ' on' : ''}" data-bb-pick="${esc(it.id)}" style="--bc:${it.color}">
        <b>${biT(it.labelEn || it.label, it.label)}</b> <small>(${biT(it.valEn || it.val, it.val)})</small>: ${biT(it.fromEn || it.from, it.from)} ↔ ${biT(it.toEn || it.to, it.to)}
      </button>`).join('');

    panel.innerHTML = `
      <p class="bb-sum"><b>${biT(stepObj.labelEn || stepObj.label, stepObj.label)}</b>: ${biF(stepObj.summaryEn || stepObj.summary, stepObj.summary, '<br>')}</p>
      ${selHtml}
      <div class="bb-chips">${listHtml}</div>`;
  }

  function drawPinoutSvg() {
    const W = 700, H = 265;
    let s = '';
    // Left side: front view of Pentawatt-5 (tab up, print facing user)
    s += jtxt(185, 28, 'TDA2050 正面図（印字面をこちらに向ける）', C.ink, 15, 'middle', 700);
    // Metal heatsink tab (top)
    s += `<rect x="115" y="42" width="140" height="44" rx="4" fill="#dde3ec" stroke="${C.ink}" stroke-width="2.2"/>`;
    s += `<circle cx="185" cy="64" r="13" fill="#fffdf7" stroke="${C.ink}" stroke-width="2"/>`;
    s += jtxt(185, 42 - 2 + 12, '', C.ink, 11, 'middle', 600);
    // Black resin package body
    s += `<rect x="115" y="86" width="140" height="58" rx="4" fill="#3a4357" stroke="${C.ink}" stroke-width="2.2"/>`;
    s += txt(185, 114, 'TDA2050', '#fffdf7', 21, 'middle', 700);
    s += jtxt(185, 134, '印字面（正面）', '#d9e9fb', 12, 'middle', 600);

    // 5 leads (staggered: 1,3,5 back / 2,4 front)
    const pinXs = [121, 153, 185, 217, 249];
    const pinCols = ['#3d7fc4', '#3f8f5f', '#2e3a55', '#d2554d', '#e07a3f'];
    const pinTags = ['+IN', '−IN', 'GND', 'OUT', '+Vs'];
    pinXs.forEach((x, idx) => {
      const p = idx + 1;
      const isEven = p % 2 === 0;
      const yEnd = isEven ? 202 : 186;
      s += `<line x1="${x}" y1="144" x2="${x}" y2="${yEnd}" stroke="${pinCols[idx]}" stroke-width="${isEven ? 4.8 : 3.8}" stroke-linecap="round"/>`;
      s += `<circle cx="${x}" cy="${yEnd + 14}" r="11" fill="${pinCols[idx]}" stroke="${C.ink}" stroke-width="1.5"/>`;
      s += txt(x, yEnd + 19, String(p), '#fffdf7', 15, 'middle', 700);
      s += txt(x, isEven ? 248 : 234, pinTags[idx], pinCols[idx], 13, 'middle', 700);
    });

    // Tab -> Pin 3 GND warning arrow
    s += `<path d="M256 64 C282 64, 286 155, 198 168" fill="none" stroke="${C.red}" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#arrowRed)"/>`;
    s += `<rect x="284" y="42" width="142" height="52" rx="8" fill="#fff0ee" stroke="${C.red}" stroke-width="1.6"/>`;
    s += jtxt(355, 63, '★金属タブ＝Pin 3', C.red, 13, 'middle', 700);
    s += jtxt(355, 83, '（GND と内部直結！）', C.red, 12, 'middle', 600);

    // Right side: staggered breadboard tip
    s += `<rect x="444" y="42" width="234" height="196" rx="12" fill="#fffdf7" stroke="${C.ink}" stroke-width="1.8" stroke-dasharray="6 4"/>`;
    s += jtxt(561, 68, '⚠ 足は 2 列の千鳥配列！', C.orange, 15, 'middle', 700);
    // Mini top-view of 2-row leads
    const bx = [485, 523, 561, 599, 637];
    s += jtxt(462, 102, '奥', C.soft, 12, 'middle', 600);
    s += jtxt(462, 134, '前', C.soft, 12, 'middle', 600);
    bx.forEach((x, idx) => {
      const p = idx + 1;
      const y = p % 2 === 1 ? 98 : 130;
      s += `<circle cx="${x}" cy="${y}" r="11" fill="${pinCols[idx]}" stroke="${C.ink}" stroke-width="1.5"/>`;
      s += txt(x, y + 6, String(p), '#fffdf7', 16, 'middle', 700);
    });
    s += jtxt(561, 166, '奇数 (1,3,5) が奥列', C.ink, 13, 'middle', 600);
    s += jtxt(561, 186, '偶数 (2,4) が前列', C.ink, 13, 'middle', 600);
    s += jtxt(561, 212, '同じ列に 2 本挿さないよう', C.red, 12, 'middle', 700);
    s += jtxt(561, 228, 'ブレッドボードの穴を確認！', C.red, 12, 'middle', 700);
    return svgBox(W, H, s, 'TDA2050 Pentawatt 5-pin front view and staggered pinout');
  }

  function jumpToCircuitPart(partId) {
    state.returnTo = { mode: 'lab', en: 'Back to Build & Report', ja: '組立＆レポートに戻る' };
    setMode('circuit');
    location.hash = 'circuit';
    if (CIRC && CIRC.parts[partId]) {
      setCircMode('explore');
      showPart(partId);
      $('#circSvg').scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  function labAllCheckIds() {
    if (!LAB) return [];
    const ids = [];
    LAB.bom.forEach(b => ids.push('bom_' + b.id));
    LAB.prePowerChecks.forEach(c => ids.push(c.id));
    LAB.roadmap.forEach(s => s.tasks.forEach(t => ids.push(t.id)));
    return ids;
  }

  function updateLabProgress() {
    const ids = labAllCheckIds();
    const done = ids.filter(id => lab.checks.has(id)).length;
    const el = $('#labProgress');
    if (el) el.textContent = tr(`Checked ${done} / ${ids.length}`, `全体チェック ${done} / ${ids.length}`);
    if (!LAB) return;
    LAB.roadmap.forEach(step => {
      const badge = $(`[data-step-prog="${step.id}"]`);
      if (!badge) return;
      const d = step.tasks.filter(t => lab.checks.has(t.id)).length;
      badge.textContent = `${d} / ${step.tasks.length}`;
      badge.classList.toggle('all-done', d === step.tasks.length);
    });
  }

  function setLabSub(sub) {
    lab.sub = sub;
    store.set('ece_nb_lab_sub', sub);
    $$('#labSeg button').forEach(b => b.classList.toggle('on', b.dataset.lmode === sub));
    $('#labBuild').hidden = sub !== 'build';
    $('#labReport').hidden = sub !== 'report';
    $('#labLog').hidden = sub !== 'log';
  }

  function labNum(key) {
    const v = parseFloat(lab.log[key]);
    return Number.isFinite(v) ? v : null;
  }

  function updateLabCalc() {
    const vs = labNum('vs') ?? 15;
    const rl = labNum('rl') ?? 6.8;
    const half = (vs / 2).toFixed(2);
    $$('[data-exp-half]').forEach(el => { el.textContent = `${half} V`; });

    ['bb', 'pcb'].forEach(kind => {
      const vin = labNum(`${kind}_vin`);
      const vout = labNum(`${kind}_vout`);
      const gEl = $(`#calc_${kind}_gain`);
      const pEl = $(`#calc_${kind}_pwr`);
      if (vin && vout && vin > 0) {
        const g = vout / vin;
        const gdb = 20 * Math.log10(g);
        if (gEl) gEl.textContent = `${g.toFixed(2)} 倍 (${gdb.toFixed(2)} dB)`;
      } else if (gEl) {
        gEl.textContent = '—';
      }
      if (vout && vout > 0 && rl > 0) {
        const vrms = vout / (2 * Math.SQRT2);
        const pavg = (vrms * vrms) / rl;
        if (pEl) pEl.textContent = `${pavg.toFixed(2)} W (${vrms.toFixed(2)} Vrms)`;
      } else if (pEl) {
        pEl.textContent = '—';
      }
    });
  }

  function buildLabMarkdown() {
    const g = k => (lab.log[k] && String(lab.log[k]).trim()) || '[TODO]';
    const vs = labNum('vs') ?? 15;
    const rl = labNum('rl');
    const calcRow = kind => {
      const vin = labNum(`${kind}_vin`), vout = labNum(`${kind}_vout`);
      const gain = (vin && vout && vin > 0) ? `${(vout / vin).toFixed(2)} V/V (${(20 * Math.log10(vout / vin)).toFixed(2)} dB)` : '[TODO]';
      const pwr = (vout && vout > 0 && rl && rl > 0) ? `${((vout / (2 * Math.SQRT2)) ** 2 / rl).toFixed(2)} W` : '[TODO]';
      return { gain, pwr };
    };
    const bb = calcRow('bb'), pcb = calcRow('pcb');
    return [
      `## Experimental Log (Exported from Study Notebook)`,
      `- **Conditions**: Vs = ${g('vs')} V, Current limit = ${g('ilim')} A, Measured RL = ${g('rl')} Ω`,
      ``,
      `### Section 4.2 — DC Bias & 1 kHz Verification`,
      `| Test Point / Metric | Expected (Vs = ${vs} V) | Measured (Breadboard) | Measured (PCB) |`,
      `| :--- | :---: | :---: | :---: |`,
      `| V_BIAS (no signal) | ${(vs / 2).toFixed(2)} V | ${g('bb_vbias')} V | ${g('pcb_vbias')} V |`,
      `| Pin 1 (+IN) | ${(vs / 2).toFixed(2)} V | ${g('bb_p1')} V | ${g('pcb_p1')} V |`,
      `| Pin 2 (-IN) | ${(vs / 2).toFixed(2)} V | ${g('bb_p2')} V | ${g('pcb_p2')} V |`,
      `| Pin 4 (OUT, before C7) | ${(vs / 2).toFixed(2)} V | ${g('bb_p4')} V | ${g('pcb_p4')} V |`,
      `| Load DC (after C7) | 0.00 V | ${g('bb_load')} V | ${g('pcb_load')} V |`,
      `| 1 kHz Input / Output (Vpp) | 0.20 / 6.65 Vpp | ${g('bb_vin')} / ${g('bb_vout')} Vpp | ${g('pcb_vin')} / ${g('pcb_vout')} Vpp |`,
      `| 1 kHz Voltage Gain | 33.2 V/V (30.4 dB) | ${bb.gain} | ${pcb.gain} |`,
      `| Load Average Power P_avg | 0.69 W (8 Ω) / 0.82 W (6.8 Ω) | ${bb.pwr} | ${pcb.pwr} |`,
      ``,
      `### Section 4.3 — Supply Sweep, Bandwidth & Notes`,
      `- **Clipping onset (15 V)**: Vin = ${g('clip_vin')} Vpp → Vout = ${g('clip_vout')} Vpp`,
      `- **Supply sweep max unclipped Vout**: 10 V → ${g('vs10_vout')} Vpp / 12 V → ${g('vs12_vout')} Vpp / 15 V → ${g('vs15_vout')} Vpp`,
      `- **Measured -3 dB bandwidth**: f_L = ${g('fl_hz')} Hz (sim: 24.7–27.8 Hz), f_H = ${g('fh_khz')} kHz (sim: ~79 kHz)`,
      `- **Thermal / Speaker / Files notes**: ${g('notes')}`
    ].join('\n');
  }

  function renderLab() {
    if (!LAB || lab.built) return;
    lab.built = true;

    const chk = (id, textJa, textEn) => {
      const on = lab.checks.has(id);
      return `<label class="lab-chk${on ? ' done' : ''}"><input type="checkbox" data-lchk="${esc(id)}"${on ? ' checked' : ''}><span>${biF(textEn || textJa, textJa, '<br>')}</span></label>`;
    };

    // 1. Build Guide (🛠 何を見て組む？)
    const refsHtml = LAB.refs.map(r => `
      <div class="lab-ref" style="--bc:${r.color};--bf:${r.fill}">
        <div class="lab-ref-head"><span class="circ-badge" style="--bc:${r.color};--bf:${r.fill}">#${r.num} ${biT(r.badgeEn || r.badge, r.badge)}</span></div>
        <h3 class="lab-ref-title">${biT(r.titleEn || r.title, r.title, '<br>')}</h3>
        <div class="lab-file-links">${r.files.map(f =>
          f.action === 'circuit'
            ? `<button type="button" class="help-chip help-study" data-go-circuit="1">${biT(f.labelEn || f.label, f.label)}</button>`
            : `<a class="help-chip lab-file-chip" href="${encodeURI(f.path)}" target="_blank" rel="noopener">📄 ${esc(f.label)} ↗</a>`
        ).join('')}</div>
        <p class="lab-ref-note">${biF(r.noteEn || r.note, r.note, '<br>')}</p>
      </div>`).join('');

    const pinsHtml = LAB.pins.map(p => `
      <div class="lab-pin-row">
        <span class="lab-pin-num" style="background:${p.color}">Pin ${p.pin}</span>
        <div><b>${esc(p.name)}</b> <small>(${biT(p.rowEn || p.row, p.row)})</small><div class="lab-pin-conn">${biF(p.connEn || p.conn, p.conn, '<br>')}</div></div>
      </div>`).join('');

    const bomRows = LAB.bom.map(b => {
      const id = 'bom_' + b.id;
      const on = lab.checks.has(id);
      const hasPol = b.pol !== '無極性';
      return `<tr class="${on ? 'done' : ''}">
        <td><input type="checkbox" data-lchk="${id}"${on ? ' checked' : ''} aria-label="${esc(b.part)} check"></td>
        <td><b>${fmt(b.part)}</b><br><button type="button" class="lab-mini-btn" data-jump-part="${esc(b.id)}">🔌 ${bi('Schematic', '図で見る')}</button></td>
        <td><b>${esc(b.val)}</b><br><small>${biT(b.kindEn || b.kind, b.kind)}</small></td>
        <td>${biF(b.markEn || b.mark, b.mark, '<br>')}</td>
        <td class="${hasPol ? 'lab-pol-warn' : ''}">${biF(b.polEn || b.pol, b.pol, '<br>')}</td>
        <td>${biF(b.connEn || b.conn, b.conn, '<br>')}</td>
      </tr>`;
    }).join('');

    $('#labBuild').innerHTML = `
      <p class="intro-note">${bi(
        'Start with the <b>3 references below</b> once you have the kit. Be especially careful not to mix up Fig. 1 (split supply) and Fig. 3 (single supply) in <code>tda2050.pdf</code>!',
        'キットを受け取ったら、まず<b>下の 3 つの資料</b>を開いて作業します。特に <code>tda2050.pdf</code> は<b>両電源（Fig. 1）と単電源（Fig. 3）を間違えやすい</b>ので要注意！', '<br>')}</p>
      <div class="lab-warn">
        <strong>⚠ ${bi('2 Critical Traps to Avoid Before Wiring!', '組み立て前の 2 大トラップ（これだけ絶対回避！）')}</strong>
        <ul>
          <li>${bi('<b>Use p.6 Fig. 3 (Single Supply M98TDA2050-04)!</b> Fig. 1 on p.1/p.4 is split supply with completely different part numbers.', '<b>見る回路図は p.6 の Fig. 3（単電源 M98TDA2050-04）！</b> p.1 / p.4 の Fig. 1（両電源）は部品番号も定数も別物です。', '<br>')}</li>
          <li>${bi('<b>R4 &amp; R5 are swapped by a typo in the p.7 table!</b> Always follow p.6 Fig. 3: <b>R4 = 680 Ω</b> (series with C4 to GND) and <b>R5 = 22 kΩ</b> (Pin 4 → Pin 2 feedback).', '<b>p.7 表の R4 と R5 はデータシート誤植で逆！</b> 正しくは p.6 Fig. 3 の通り <b>R4 = 680 Ω（C4 と直列で GND へ）</b>、<b>R5 = 22 kΩ（Pin 4 → Pin 2 の帰還）</b>。', '<br>')}</li>
        </ul>
      </div>
      <div class="lab-refs">${refsHtml}</div>

      <article class="card tape-green lab-card">
        <div class="circ-top"><span class="circ-badge" style="--bc:#3f8f5f;--bf:#d3efcd">${bi('STEP A · Breadboard Wiring Map (Hole-by-Hole)', 'STEP A · ブレッドボード実体配線図（穴番号そのまま挿すだけ！）')}</span></div>
        <h2 class="lab-h">${bi('Breadboard Layout (Fits in Columns 1–29)', 'ブレッドボード配線マップ（列 1〜29 で完結）', '<br>')}</h2>
        <p class="intro-note">${biF(LAB.breadboard.noteEn, LAB.breadboard.note, '<br>')}</p>
        <div class="toolbar">
          <div class="seg" id="bbSeg" role="group" aria-label="Breadboard build steps">
            ${LAB.breadboard.steps.map(st => `<button type="button" data-bbstep="${st.id}"${st.id === 'all' ? ' class="on"' : ''}>${biT(st.labelEn || st.label, st.label)}</button>`).join('')}
          </div>
        </div>
        <div class="circ-wrap bb-wrap">${drawBreadboardSvg()}<p class="circ-credit">${bi('Tap any part for hole coordinates & polarity · Scroll horizontally', '部品をタップすると穴番号と極性の注意が出ます · 横スクロール対応')}</p></div>
        <div class="bb-panel" id="bbPanel" aria-live="polite"></div>
      </article>

      <article class="card lab-card">
        <div class="circ-top"><span class="circ-badge" style="--bc:#3f8f5f;--bf:#d3efcd">${bi('STEP A-2 · IC Orientation & Pinout', 'STEP A-2 · IC の向きとピン番号')}</span></div>
        <h2 class="lab-h">${bi('TDA2050 Pinout (Front View, Left → Right: 1–2–3–4–5)', 'TDA2050 ピン配置（正面から左→右で 1・2・3・4・5）', '<br>')}</h2>
        <div class="lab-svg-wrap">${drawPinoutSvg()}</div>
        <div class="lab-pins">${pinsHtml}</div>
      </article>

      <article class="card lab-card">
        <div class="circ-top"><span class="circ-badge" style="--bc:#3d6fb4;--bf:#d9e9fb">${bi('STEP B · All 15 Parts, Polarity & Connections', 'STEP B · 全 15 部品チェック ＆ 極性・接続先')}</span></div>
        <h2 class="lab-h">${bi('Parts Checklist (Tick as You Place Each Component)', '部品一覧（チェックしながら挿すとミスしない）', '<br>')}</h2>
        <p class="intro-note">${bi('Tap “🔌 Schematic” on any row to highlight it on the interactive circuit diagram.', '「🔌 図で見る」を押すと回路図タブでその部品が光ります（右下のボタンですぐ戻れます）。', '<br>')}</p>
        <div class="lab-table-wrap">
          <table class="lab-table">
            <thead><tr>
              <th>${bi('Done', '済')}</th>
              <th>${bi('Part', '部品')}</th>
              <th>${bi('Value / Type', '値・種類')}</th>
              <th>${bi('Markings / Color Bands', '見分け方・色帯')}</th>
              <th>${bi('Polarity / Orientation', '極性・向き')}</th>
              <th>${bi('Connection (From ↔ To)', '接続先（どこ ↔ どこ）')}</th>
            </tr></thead>
            <tbody>${bomRows}</tbody>
          </table>
        </div>
      </article>

      <article class="card tape-pink lab-card">
        <div class="circ-top"><span class="circ-badge" style="--bc:#d2554d;--bf:#ffd9d5">${bi('STEP C · Pre-Power Safety Checks', 'STEP C · 電源 ON 前の安全チェック')}</span></div>
        <h2 class="lab-h">${bi('Verify All 6 Items Before Turning Power ON!', '通電前に 6 項目ぜんぶ確認！', '<br>')}</h2>
        <div class="lab-checks">${LAB.prePowerChecks.map(c => chk(c.id, c.text, c.textEn)).join('')}</div>
      </article>
    `;

    // 2. Final Report Roadmap (📋 レポート手順)
    const gradeHtml = LAB.grading.map(g =>
      `<div class="lab-grade-chip" style="--bc:${g.color}"><b>${esc(g.pct)}</b><span>${esc(g.label)}</span><small>${biT(g.noteEn || g.note, g.note)}</small></div>`
    ).join('');

    const doneHtml = LAB.doneSections.map(d =>
      `<li><b>${esc(d.sec)}</b> — ${biT(d.descEn || d.desc, d.desc)}</li>`
    ).join('');

    const stepsHtml = LAB.roadmap.map(step => `
      <article class="card lab-step" style="--bc:${step.color}">
        <div class="lab-step-head">
          <div class="circ-top">
            <span class="circ-badge" style="--bc:${step.color};--bf:${step.fill}">${biT(step.tagEn || step.tag, step.tag)}</span>
            <span class="chip">${esc(step.reportSec)}</span>
          </div>
          <span class="lab-step-prog" data-step-prog="${step.id}">0 / ${step.tasks.length}</span>
        </div>
        <h3 class="lab-h">${biT(step.titleEn || step.title, step.title, '<br>')}</h3>
        <div class="lab-checks">${step.tasks.map(t => chk(t.id, t.text, t.textEn)).join('')}</div>
        <div class="lab-takehome"><b>📦 ${bi('Bring back for the report:', 'レポート用に必ず持ち帰るもの：')}</b> ${biF(step.takeHomeEn || step.takeHome, step.takeHome)}</div>
        ${step.tip ? `<div class="hint-note">💡 ${biF(step.tipEn || step.tip, step.tip, '<br>')}</div>` : ''}
      </article>`).join('');

    $('#labReport').innerHTML = `
      <p class="intro-note">${bi(
        '<b>Sections 1–3 are already drafted</b> in <code>Final_Report/ECE_2026_Final_Report_Draft.md</code> (and <code>.docx</code>). Follow the steps below to fill the remaining hardware &amp; LM317 power supply measurements.',
        '最終レポートはすでに <code>Final_Report/ECE_2026_Final_Report_Draft.md</code>（Word 版 <code>.docx</code> あり）に<b>第 1〜3 章まで執筆済み</b>です。残りは下の順番で実測データ・写真・LM317 電源を埋めるだけ！', '<br>')}</p>
      <div class="lab-grades">${gradeHtml}</div>
      <div class="lab-done-box">
        <strong>✅ ${bi('Already Written (No Need to Rewrite)', 'すでに書けている章（ゼロから書き直さなくてOK）')}</strong>
        <ul>${doneHtml}</ul>
      </div>
      ${stepsHtml}
    `;

    // 3. Measurement Log (📝 実測メモ)
    const inp = (k, ph = '') =>
      `<input class="lab-in" type="text" inputmode="decimal" data-lval="${k}" value="${esc(lab.log[k] || '')}" placeholder="${esc(ph)}" />`;

    $('#labLog').innerHTML = `
      <p class="intro-note">${bi(
        'Enter lab readings here: values <b>auto-save locally</b> and auto-calculate voltage gain, dB, and average load power P<sub>avg</sub>. Click “📋 Copy Markdown” to paste straight into Report <code>§4.2 / §4.3</code>.',
        '実験室で測った値をここに入れると<b>ブラウザに自動保存</b>され、利得・dB・負荷平均電力 P<sub>avg</sub> を自動計算します。最後に「📋 Markdown をコピー」を押せば、そのままレポート <code>§4.2 / §4.3</code> に貼れます。', '<br>')}</p>
      <article class="card lab-card">
        <div class="circ-top"><span class="circ-badge" style="--bc:#3d6fb4;--bf:#d9e9fb">${bi('Test Conditions', '基本条件')}</span></div>
        <div class="lab-cond-grid">
          <label><span>${bi('Supply V<sub>S</sub> [V]', '電源電圧 V<sub>S</sub> [V]')}</span> ${inp('vs', '15.0')}</label>
          <label><span>${bi('Current limit [A]', '電流制限 [A]')}</span> ${inp('ilim', '1.0')}</label>
          <label><span>${bi('Measured R<sub>L</sub> [Ω]', '負荷抵抗 R<sub>L</sub> 実測 [Ω]')}</span> ${inp('rl', '6.8')}</label>
        </div>
      </article>

      <article class="card tape-green lab-card">
        <div class="circ-top"><span class="circ-badge" style="--bc:#3f8f5f;--bf:#d3efcd">Session 3 · Report §4.2</span></div>
        <h2 class="lab-h">${bi('No-Signal DC Bias &amp; 1 kHz Check', '無信号 DC 電圧 ＆ 1 kHz 動作確認', '<br>')}</h2>
        <div class="lab-table-wrap">
          <table class="lab-table lab-log-table">
            <thead><tr>
              <th>${bi('Test Point', '測定項目')}</th>
              <th>${bi('Expected', '理論目安')}</th>
              <th>${bi('Breadboard', 'ブレッドボード実測')}</th>
              <th>${bi('PCB', 'PCB 実測')}</th>
            </tr></thead>
            <tbody>
              <tr><td>${bi('V<sub>BIAS</sub> (no signal)', 'V<sub>BIAS</sub>（無信号）')}</td><td data-exp-half>7.50 V</td><td>${inp('bb_vbias', '7.5')}</td><td>${inp('pcb_vbias', '7.5')}</td></tr>
              <tr><td>Pin 1 (+IN)</td><td data-exp-half>7.50 V</td><td>${inp('bb_p1', '7.5')}</td><td>${inp('pcb_p1', '7.5')}</td></tr>
              <tr><td>Pin 2 (−IN)</td><td data-exp-half>7.50 V</td><td>${inp('bb_p2', '7.5')}</td><td>${inp('pcb_p2', '7.5')}</td></tr>
              <tr><td>${bi('Pin 4 (OUT / before C7)', 'Pin 4 (OUT / C7 前)')}</td><td data-exp-half>7.50 V</td><td>${inp('bb_p4', '7.5')}</td><td>${inp('pcb_p4', '7.5')}</td></tr>
              <tr><td>${bi('Load DC (after C7)', '負荷両端 DC (C7 後)')}</td><td>0.00 V</td><td>${inp('bb_load', '0.00')}</td><td>${inp('pcb_load', '0.00')}</td></tr>
              <tr><td>${bi('1 kHz Input V<sub>in</sub> [Vpp]', '1 kHz 入力 V<sub>in</sub> [Vpp]')}</td><td>0.20 Vpp</td><td>${inp('bb_vin', '0.20')}</td><td>${inp('pcb_vin', '0.20')}</td></tr>
              <tr><td>${bi('1 kHz Output V<sub>out</sub> [Vpp]', '1 kHz 出力 V<sub>out</sub> [Vpp]')}</td><td>≈ 6.65 Vpp</td><td>${inp('bb_vout', '6.6')}</td><td>${inp('pcb_vout', '6.6')}</td></tr>
              <tr class="lab-calc-row"><td>${bi('Auto: Voltage Gain', '自動計算：電圧利得')}</td><td>33.2× (30.4 dB)</td><td id="calc_bb_gain">—</td><td id="calc_pcb_gain">—</td></tr>
              <tr class="lab-calc-row"><td>${bi('Auto: Load Power P<sub>avg</sub>', '自動計算：負荷平均電力')}</td><td>0.69–0.82 W</td><td id="calc_bb_pwr">—</td><td id="calc_pcb_pwr">—</td></tr>
            </tbody>
          </table>
        </div>
      </article>

      <article class="card lab-card">
        <div class="circ-top"><span class="circ-badge" style="--bc:#e3963e;--bf:#ffe4c6">Session 4–5 · Report §4.3</span></div>
        <h2 class="lab-h">${bi('Clipping, Supply Sweep &amp; −3 dB Bandwidth', 'クリッピング・電源電圧変化・−3 dB 帯域幅', '<br>')}</h2>
        <div class="lab-cond-grid">
          <label><span>${bi('Clip onset V<sub>in</sub> [Vpp]', 'クリップ開始 V<sub>in</sub> [Vpp]')}</span> ${inp('clip_vin', '0.35')}</label>
          <label><span>${bi('Clip onset V<sub>out</sub> [Vpp]', 'クリップ開始 V<sub>out</sub> [Vpp]')}</span> ${inp('clip_vout', '11.5')}</label>
          <label><span>${bi('V<sub>S</sub>=10 V max V<sub>out</sub> [Vpp]', 'V<sub>S</sub>=10 V 最大 V<sub>out</sub> [Vpp]')}</span> ${inp('vs10_vout', '6.9')}</label>
          <label><span>${bi('V<sub>S</sub>=12 V max V<sub>out</sub> [Vpp]', 'V<sub>S</sub>=12 V 最大 V<sub>out</sub> [Vpp]')}</span> ${inp('vs12_vout', '8.9')}</label>
          <label><span>${bi('V<sub>S</sub>=15 V max V<sub>out</sub> [Vpp]', 'V<sub>S</sub>=15 V 最大 V<sub>out</sub> [Vpp]')}</span> ${inp('vs15_vout', '11.9')}</label>
          <label><span>${bi('Measured f<sub>L</sub> [Hz]', '実測下限 f<sub>L</sub> [Hz]')}</span> ${inp('fl_hz', '27.8')}</label>
          <label><span>${bi('Measured f<sub>H</sub> [kHz]', '実測上限 f<sub>H</sub> [kHz]')}</span> ${inp('fh_khz', '79.0')}</label>
        </div>
        <label class="lab-notes-lbl">${bi('Thermal, speaker listening &amp; exported Excel file notes', '発熱・スピーカー試聴・保存した Excel ファイル名メモ')}
          <textarea class="lined lab-notes" data-lval="notes" rows="3" placeholder="e.g. RL = 6.82 Ω, IC warm without heatsink, session3_1khz.csv ...">${esc(lab.log.notes || '')}</textarea>
        </label>
        <div class="lab-log-actions">
          <button type="button" class="btn btn-primary" id="btnCopyLabMd">📋 ${bi('Copy Report Markdown', 'レポート用 Markdown をコピー')}</button>
          <button type="button" class="btn" id="btnClearLabLog">🗑 ${bi('Reset log', 'メモをリセット')}</button>
          <span class="lab-copy-msg" id="labCopyMsg" aria-live="polite"></span>
        </div>
      </article>
    `;

    // Wire interactions inside #view-lab
    const view = $('#view-lab');
    view.addEventListener('click', e => {
      const seg = e.target.closest('[data-lmode]');
      if (seg) { setLabSub(seg.dataset.lmode); return; }
      const bbs = e.target.closest('[data-bbstep]');
      if (bbs) { lab.bbStep = bbs.dataset.bbstep; lab.bbSel = null; updateBreadboardView(); return; }
      const bbItem = e.target.closest('[data-bb-id], [data-bb-pick]');
      if (bbItem) {
        lab.bbSel = bbItem.dataset.bbId || bbItem.dataset.bbPick;
        updateBreadboardView();
        return;
      }
      const goCirc = e.target.closest('[data-go-circuit]');
      if (goCirc) {
        state.returnTo = { mode: 'lab', en: 'Back to Build & Report', ja: '組立＆レポートに戻る' };
        setMode('circuit');
        location.hash = 'circuit';
        return;
      }
      const jp = e.target.closest('[data-jump-part]');
      if (jp) { jumpToCircuitPart(jp.dataset.jumpPart); return; }
      const copyBtn = e.target.closest('#btnCopyLabMd');
      if (copyBtn) {
        const md = buildLabMarkdown();
        const msg = $('#labCopyMsg');
        const done = ok => {
          if (msg) msg.textContent = ok
            ? tr('✓ Copied! Ready to paste into your report.', '✓ コピーしました！そのままレポートに貼れます')
            : tr('Could not copy (check browser permissions).', 'コピーできませんでした（ブラウザ権限を確認）');
        };
        const fallback = () => {
          const ta = document.createElement('textarea');
          ta.value = md;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          let ok = false;
          try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
          ta.remove();
          done(ok);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(md).then(() => done(true), fallback);
        } else {
          fallback();
        }
        return;
      }
      if (e.target.closest('#btnClearLabLog')) {
        if (!confirm(tr('Clear all saved lab log entries?', '入力した実測メモをすべて消去しますか？'))) return;
        lab.log = {};
        store.set('ece_nb_lab_log', lab.log);
        $$('[data-lval]', view).forEach(el => { el.value = ''; });
        updateLabCalc();
      }
    });

    view.addEventListener('change', e => {
      const cb = e.target.closest('[data-lchk]');
      if (!cb) return;
      const id = cb.dataset.lchk;
      if (cb.checked) lab.checks.add(id); else lab.checks.delete(id);
      store.set('ece_nb_lab_checks', [...lab.checks]);
      const row = cb.closest('tr, .lab-chk');
      if (row) row.classList.toggle('done', cb.checked);
      updateLabProgress();
    });

    view.addEventListener('input', e => {
      const field = e.target.closest('[data-lval]');
      if (!field) return;
      lab.log[field.dataset.lval] = field.value;
      store.set('ece_nb_lab_log', lab.log);
      updateLabCalc();
    });

    setLabSub(lab.sub);
    updateBreadboardView();
    updateLabProgress();
    updateLabCalc();
  }

  /* ---------- mode switching ---------- */
  function setMode(mode) {
    let labSub = null;
    if (typeof mode === 'string' && mode.startsWith('lab-')) {
      const s = mode.slice(4);
      if (['build', 'report', 'log'].includes(s)) labSub = s;
      mode = 'lab';
    }
    if (!MODES.includes(mode)) mode = 'circuit';
    state.mode = mode;
    $$('.tab').forEach(t => {
      const on = t.dataset.mode === mode;
      t.classList.toggle('active', on);
      if (on) t.setAttribute('aria-current', 'page'); else t.removeAttribute('aria-current');
    });
    const quizLike = mode === 'quiz' || mode === 'flash';
    $('#toolbar').hidden = !(quizLike || mode === 'list');
    $('#view-circuit').hidden = mode !== 'circuit';
    $('#view-lab').hidden = mode !== 'lab';
    $('#view-learn').hidden = mode !== 'learn';
    $('#view-quiz').hidden = !quizLike;
    $('#view-sketch').hidden = mode !== 'sketch';
    $('#view-drill').hidden = mode !== 'drill';
    $('#view-list').hidden = mode !== 'list';

    if (mode === 'circuit') renderCircuit();
    else if (mode === 'lab') { renderLab(); if (labSub) setLabSub(labSub); }
    else if (mode === 'learn') renderLessons();
    else if (quizLike) renderQuiz();
    else if (mode === 'list') renderList();
    else if (mode === 'sketch') renderSketches();
    else if (mode === 'drill' && !drill.current) newDrill();
    updateReturnFab();
  }

  function onKey(e) {
    if (e.target.closest('input, textarea, select') || e.metaKey || e.ctrlKey || e.altKey) return;
    if (state.mode !== 'quiz' && state.mode !== 'flash') return;
    if (e.key === 'ArrowRight') { next(); return; }
    if (e.key === 'ArrowLeft') { prev(); return; }
    if (state.mode === 'quiz') {
      if (/^[1-4]$/.test(e.key)) choose(Number(e.key) - 1);
      else if (/^[a-d]$/i.test(e.key)) choose('abcd'.indexOf(e.key.toLowerCase()));
    } else if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      reveal();
    }
  }

  function init() {
    if (!QUESTIONS.length) {
      $('#qMain').textContent = 'Question bank failed to load (assets/questions.js).';
      return;
    }
    renderSheet();
    $$('#globalLang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
    $('#filterSel').addEventListener('change', applyFilter);
    $('#btnShuffle').addEventListener('click', shuffleDeck);
    $('#btnFlag').addEventListener('click', toggleFlag);
    $('#btnPrev').addEventListener('click', prev);
    $('#btnNext').addEventListener('click', next);
    $('#btnReveal').addEventListener('click', reveal);

    // Hint & Study-back links
    $('#btnHint').addEventListener('click', () => {
      const box = $('#hintBox');
      box.hidden = !box.hidden;
      $('#btnHint').textContent = box.hidden ? `💡 ${tr('Show hint', 'やさしいヒントを見る')}` : `💡 ${tr('Hide hint', 'ヒントを隠す')}`;
    });
    const goCurrentQuestionLesson = () => {
      const q = state.deck[state.idx];
      jumpToLesson(q ? q.lesson : 0, true);
    };
    $('#btnStudyLink').addEventListener('click', goCurrentQuestionLesson);
    $('#btnAnsStudy').addEventListener('click', goCurrentQuestionLesson);
    $('#btnDrillStudy').addEventListener('click', () => {
      jumpToLesson(drill.current ? drill.current.lesson : 0, true);
    });
    $('#returnFab').addEventListener('click', () => {
      if (!state.returnTo) return;
      const target = state.returnTo;
      state.returnTo = null;
      if (target.mode === 'quiz' || target.mode === 'flash') state.idx = target.idx;
      setMode(target.mode);
      scrollToCard();
    });
    $('#btnStartEasyQuiz').addEventListener('click', () => {
      $('#filterSel').value = 'lv:1';
      applyFilter();
      setMode('quiz');
      location.hash = 'quiz';
    });

    // Drill controls
    $$('#drillSeg button').forEach(b => b.addEventListener('click', () => {
      drill.level = b.dataset.dlevel;
      drill.lastIdx = -1;
      $$('#drillSeg button').forEach(x => x.classList.toggle('on', x === b));
      newDrill();
    }));
    $('#btnDrillCheck').addEventListener('click', checkDrill);
    $('#btnDrillNext').addEventListener('click', newDrill);
    $('#drillInput').addEventListener('keydown', e => { if (e.key === 'Enter') checkDrill(); });

    $('#btnOpenAll').addEventListener('click', () => $$('#listBox details').forEach(d => { d.open = true; }));
    $('#btnCloseAll').addEventListener('click', () => $$('#listBox details').forEach(d => { d.open = false; }));
    $('#btnPractice').addEventListener('click', togglePractice);

    document.addEventListener('keydown', onKey);
    window.addEventListener('hashchange', () => setMode(location.hash.slice(1) || 'circuit'));
    setLang(state.lang);
    setMode(location.hash.slice(1) || 'circuit');
  }

  window.eceNotebook = { state, choose, reveal, setMode, setLang, jumpToLesson };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
