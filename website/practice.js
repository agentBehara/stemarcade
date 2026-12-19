/* Adaptive practice: short questions on one concept, chosen by the student's level and past mistakes.
   Question banks live in practice-<concept>.js and load only when a student opens practice.
   Each question is a template: numbers are drawn fresh every time and the answer is worked out in code. */
(() => {
  const $ = id => document.getElementById(id);
  const lang = () => { try { return LANG || 'en'; } catch (e) { return 'en'; } };
  const tx = o => o == null ? '' : typeof o === 'string' ? o : (o[lang()] || o.en || '');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));
  const UI = {
    en:{ practice:'Practice', next:'Next question', done:'Done', right:'Correct!', wrong:'Not quite', why:'Why', level:'Your level', lv:['Getting started', 'Building up', 'Strong', 'Mastered'], strip:'Concept', go:'🎯 Practice', win:'🎯 Practice this concept', loading:'Loading questions…', none:'Questions for this concept are coming soon.', score:'This session', all:'My concepts' },
    es:{ practice:'Práctica', next:'Siguiente pregunta', done:'Terminar', right:'¡Correcto!', wrong:'Casi', why:'Por qué', level:'Tu nivel', lv:['Empezando', 'Avanzando', 'Fuerte', 'Dominado'], strip:'Concepto', go:'🎯 Practicar', win:'🎯 Practicar este concepto', loading:'Cargando preguntas…', none:'Pronto habrá preguntas de este concepto.', score:'Esta sesión', all:'Mis conceptos' },
    hi:{ practice:'अभ्यास', next:'अगला प्रश्न', done:'समाप्त', right:'सही!', wrong:'लगभग', why:'क्यों', level:'आपका स्तर', lv:['शुरुआत', 'आगे बढ़ रहे हैं', 'मज़बूत', 'महारत'], strip:'अवधारणा', go:'🎯 अभ्यास', win:'🎯 इस अवधारणा का अभ्यास करें', loading:'प्रश्न लोड हो रहे हैं…', none:'इस अवधारणा के प्रश्न जल्द आएँगे।', score:'यह सत्र', all:'मेरी अवधारणाएँ' },
    te:{ practice:'సాధన', next:'తదుపరి ప్రశ్న', done:'ముగించు', right:'సరైనది!', wrong:'దాదాపు', why:'ఎందుకు', level:'మీ స్థాయి', lv:['ప్రారంభం', 'పెరుగుతోంది', 'బలంగా ఉంది', 'నైపుణ్యం'], strip:'భావన', go:'🎯 సాధన', win:'🎯 ఈ భావనను సాధన చేయండి', loading:'ప్రశ్నలు లోడ్ అవుతున్నాయి…', none:'ఈ భావనకు ప్రశ్నలు త్వరలో వస్తాయి.', score:'ఈ సెషన్', all:'నా భావనలు' },
    ta:{ practice:'பயிற்சி', next:'அடுத்த கேள்வி', done:'முடி', right:'சரி!', wrong:'கிட்டத்தட்ட', why:'ஏன்', level:'உங்கள் நிலை', lv:['தொடக்கம்', 'வளர்கிறது', 'வலுவானது', 'தேர்ச்சி'], strip:'கருத்து', go:'🎯 பயிற்சி', win:'🎯 இந்தக் கருத்தைப் பயிற்சி செய்யுங்கள்', loading:'கேள்விகள் ஏற்றப்படுகின்றன…', none:'இந்தக் கருத்துக்கான கேள்விகள் விரைவில் வரும்.', score:'இந்த அமர்வு', all:'என் கருத்துகள்' },
    kn:{ practice:'ಅಭ್ಯಾಸ', next:'ಮುಂದಿನ ಪ್ರಶ್ನೆ', done:'ಮುಗಿಸಿ', right:'ಸರಿ!', wrong:'ಸ್ವಲ್ಪದರಲ್ಲಿ ತಪ್ಪಿತು', why:'ಏಕೆ', level:'ನಿಮ್ಮ ಮಟ್ಟ', lv:['ಆರಂಭ', 'ಬೆಳೆಯುತ್ತಿದೆ', 'ಬಲವಾಗಿದೆ', 'ಪರಿಣತಿ'], strip:'ಪರಿಕಲ್ಪನೆ', go:'🎯 ಅಭ್ಯಾಸ', win:'🎯 ಈ ಪರಿಕಲ್ಪನೆಯನ್ನು ಅಭ್ಯಾಸ ಮಾಡಿ', loading:'ಪ್ರಶ್ನೆಗಳು ಲೋಡ್ ಆಗುತ್ತಿವೆ…', none:'ಈ ಪರಿಕಲ್ಪನೆಯ ಪ್ರಶ್ನೆಗಳು ಶೀಘ್ರದಲ್ಲೇ ಬರಲಿವೆ.', score:'ಈ ಅವಧಿ', all:'ನನ್ನ ಪರಿಕಲ್ಪನೆಗಳು' }
  };
  const ui = k => (UI[lang()] || UI.en)[k];
  const BANK = {}, MIS = {}, waiting = {};

  /* ---------- question banks ---------- */
  function add(concept, templates, mis) {
    BANK[concept] = templates; MIS[concept] = mis || {};
    (waiting[concept] || []).forEach(f => f()); delete waiting[concept];
  }
  function load(concept, done) {
    if (BANK[concept]) return done();
    (waiting[concept] = waiting[concept] || []).push(done);
    if (waiting[concept].length > 1) return;
    const s = document.createElement('script'); s.src = 'practice-' + concept + '.js';
    s.onerror = () => { BANK[concept] = []; (waiting[concept] || []).forEach(f => f()); delete waiting[concept]; };
    document.head.appendChild(s);
  }

  /* ---------- numbers ---------- */
  const R = { pick:a => a[Math.floor(Math.random() * a.length)], int:(a, b) => a + Math.floor(Math.random() * (b - a + 1)) };
  function fmt(x) {
    if (typeof x !== 'number') return String(x);
    if (!isFinite(x)) return '—';
    const a = Math.abs(x);
    let s = a !== 0 && (a >= 1e6 || a < 1e-3) ? x.toExponential(2).replace(/\.?0+e/, 'e').replace(/e\+?(-?)(\d+)/, (m, s1, d) => ' × 10' + (s1 ? '⁻' : '') + String(d).split('').map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join(''))
      : String(+x.toPrecision(3));
    return s.replace(/^-/, '−');
  }
  const fill = (s, p) => String(s).replace(/\{(\w+)\}/g, (m, k) => k in p ? fmt(p[k]) : m);

  /* build one question from a template: text, four options (one right), and the misconception behind each wrong one */
  function build(t) {
    for (let tries = 0; tries < 20; tries++) {
      const p = t.gen ? t.gen(R) : {};
      let opts;
      if (t.ans) {
        p.ans = t.ans(p);
        const unit = tx(t.unit) ? ' ' + tx(t.unit) : '';
        const seen = new Set([fmt(p.ans)]), list = [{ text:fmt(p.ans) + unit, ok:true }];
        for (const [v, mis] of t.wrong(p)) { const f = fmt(v); if (!seen.has(f) && isFinite(v)) { seen.add(f); list.push({ text:f + unit, mis }); } }
        for (const k of [2, 0.5, 10, 0.1, 3]) { if (list.length >= 4) break; const f = fmt(p.ans * k); if (!seen.has(f)) { seen.add(f); list.push({ text:f + unit, mis:null }); } }
        if (list.length < 4) continue;
        opts = list.slice(0, 4);
      } else {
        const o = t.opts[lang()] || t.opts.en;
        opts = o.map((text, i) => ({ text:fill(text, p), ok:i === 0, mis:i ? (t.mis || [])[i] : undefined }));
      }
      for (let i = opts.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [opts[i], opts[j]] = [opts[j], opts[i]]; }
      return { t, p, q:fill(tx(t.q), p), why:fill(tx(t.why), p), opts };
    }
    return null;
  }

  /* choose the next template: level near the student's, unseen first, and aimed at mistakes they keep making */
  function choose(concept, lastId) {
    const T = BANK[concept] || []; if (!T.length) return null;
    const s = Mastery.get(concept), want = s.ab < 45 ? 1 : s.ab < 70 ? 2 : 3;
    const roll = Math.random(), lvl = roll < 0.2 ? Math.max(1, want - 1) : roll > 0.9 ? Math.min(3, want + 1) : want;
    const top = Object.entries(s.mis).filter(([, n]) => n > 0).sort((a, b) => b[1] - a[1]).map(([k]) => k);
    const score = t => (t.lvl === lvl ? 0 : Math.abs(t.lvl - lvl) * 3) + (s.seen[t.id] || 0) * 2
      - ((t.tags || []).some(x => top.slice(0, 2).includes(x)) ? 2.5 : 0) + (t.id === lastId ? 50 : 0) + Math.random();
    return T.slice().sort((a, b) => score(a) - score(b))[0];
  }

  /* ---------- screen ---------- */
  let box = null, cur = null, concept = null, session = { n:0, ok:0 };
  function ensureBox() {
    if (box) return box;
    box = document.createElement('div'); box.id = 'practiceBox'; box.className = 'prc-wrap'; box.hidden = true;
    box.innerHTML = '<div class="prc-card" role="dialog" aria-modal="true" aria-labelledby="prcTitle"><div class="prc-head"><h3 id="prcTitle"></h3><button type="button" class="prc-x" id="prcClose" aria-label="Close">✕</button></div><div id="prcLevel" class="prc-level"></div><div id="prcBody"></div></div>';
    document.body.appendChild(box);
    box.addEventListener('click', e => { if (e.target === box) close(); });
    $('prcClose').onclick = close;
    document.addEventListener('keydown', e => { if (!box.hidden && e.key === 'Escape') close(); });
    return box;
  }
  function levelHTML(c) {
    const s = Mastery.get(c), b = Mastery.band(s.ab);
    return '<span class="prc-lvtxt">' + esc(ui('level')) + ': <b>' + esc(ui('lv')[b]) + '</b></span><span class="prc-bar"><i style="width:' + Math.round(s.ab) + '%"></i></span>';
  }
  function open(c) {
    concept = c; session = { n:0, ok:0 }; ensureBox(); box.hidden = false;
    $('prcTitle').textContent = '🎯 ' + ui('practice') + ': ' + tx(Mastery.CONCEPTS[c].name);
    $('prcLevel').innerHTML = levelHTML(c);
    $('prcBody').innerHTML = '<p class="prc-q">' + esc(ui('loading')) + '</p>';
    load(c, () => ask());
  }
  function close() { if (box) box.hidden = true; if (window.Voiceover) Voiceover.stop(); strip(); }
  function ask() {
    const t = choose(concept, cur && cur.t.id), q = t && build(t);
    if (!q) { $('prcBody').innerHTML = '<p class="prc-q">' + esc(ui('none')) + '</p>'; return; }
    cur = q;
    $('prcBody').innerHTML = '<p class="prc-q">' + q.q + '</p><div class="prc-opts">' +
      q.opts.map((o, i) => '<button type="button" class="prc-opt" data-i="' + i + '">' + esc(o.text) + '</button>').join('') + '</div><div id="prcFeedback" aria-live="polite"></div>';
    $('prcBody').querySelectorAll('.prc-opt').forEach(b => b.onclick = () => answer(+b.dataset.i));
    const f = $('prcBody').querySelector('.prc-opt'); if (f) f.focus();
  }
  function answer(i) {
    const q = cur, o = q.opts[i]; if (!q || q.answered) return; q.answered = true;
    $('prcBody').querySelectorAll('.prc-opt').forEach((b, j) => { b.disabled = true; if (q.opts[j].ok) b.classList.add('ok'); else if (j === i) b.classList.add('bad'); });
    Mastery.record(concept, !!o.ok, q.t.lvl, { mis:o.ok ? undefined : (o.mis || undefined), tags:q.t.tags, qid:q.t.id });
    session.n++; if (o.ok) session.ok++;
    const misText = !o.ok && o.mis && MIS[concept][o.mis] ? '<p class="prc-mis">💡 ' + tx(MIS[concept][o.mis]) + '</p>' : '';
    $('prcFeedback').innerHTML = '<p class="prc-res ' + (o.ok ? 'ok' : 'bad') + '">' + (o.ok ? '✅ ' + esc(ui('right')) : '❌ ' + esc(ui('wrong'))) + '</p>' + misText +
      '<p class="prc-why"><b>' + esc(ui('why')) + ':</b> ' + q.why + '</p>' +
      '<p class="prc-sess">' + esc(ui('score')) + ': ' + session.ok + ' / ' + session.n + '</p>' +
      '<div class="prc-btns"><button type="button" class="cbtn p" id="prcNext">' + esc(ui('next')) + ' →</button><button type="button" class="cbtn g" id="prcDone">' + esc(ui('done')) + '</button></div>';
    $('prcLevel').innerHTML = levelHTML(concept);
    $('prcNext').onclick = ask; $('prcDone').onclick = close; $('prcNext').focus();
  }

  /* concept strip under the mission: the concept, the student's level, and a practice button */
  function strip(g) {
    const st = window.PA_state && PA_state(); g = g || (st && st.g);
    let el = $('cStrip');
    const cs = g && Mastery.byGame[g.id];
    if (!cs) { if (el) el.hidden = true; return; }
    if (!el) { el = document.createElement('div'); el.id = 'cStrip'; el.className = 'cstrip'; const m = document.querySelector('#pside .mission'); if (!m) return; m.insertAdjacentElement('afterend', el); }
    el.hidden = false;
    el.innerHTML = cs.map(c => { const s = Mastery.get(c); return '<div class="cs-row"><span class="cs-name">🧠 ' + esc(tx(Mastery.CONCEPTS[c].name)) + '</span><span class="prc-bar" title="' + esc(ui('lv')[Mastery.band(s.ab)]) + '"><i style="width:' + Math.round(s.ab) + '%"></i></span><button type="button" class="cs-go" data-c="' + c + '">' + esc(ui('go')) + '</button></div>'; }).join('');
    el.querySelectorAll('.cs-go').forEach(b => b.onclick = () => open(b.dataset.c));
  }
  const winHTML = g => (Mastery.byGame[g.id] || []).map(c => '<button class="cbtn p prc-winbtn" data-c="' + c + '">' + esc(ui('win')) + ': ' + esc(tx(Mastery.CONCEPTS[c].name)) + '</button>').join('');
  function wireWin() { document.querySelectorAll('.prc-winbtn').forEach(b => b.onclick = () => { $('modal').classList.remove('show'); open(b.dataset.c); }); }
  window.addEventListener('mastery', () => { if (box && !box.hidden) return; strip(); });

  window.Practice = { add, open, close, strip, winHTML, wireWin, build, choose, BANK, MIS, fmt, R };
})();
