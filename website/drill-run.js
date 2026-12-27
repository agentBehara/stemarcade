// Exam Drill: screens (home, practice, timed test, results).
(function () {
  const $ = s => document.querySelector(s), app = $('#app');
  const LANGS = ['en', 'te', 'ta', 'kn', 'ml'];
  const SUBJ = ['maths', 'physics', 'chemistry', '*'];
  let lang = 'en', scheme = 'eamcet', subj = 'maths';
  try { const u = new URLSearchParams(location.search).get('lang'); const l = LANGS.includes(u) ? u : localStorage.getItem('pa_lang'); if (LANGS.includes(l)) lang = l; if (u === l) localStorage.setItem('pa_lang', l); const s = localStorage.getItem('pa_drill_scheme'); if (s === 'jee' || s === 'eamcet') scheme = s; const j = localStorage.getItem('pa_drill_subj'); if (SUBJ.includes(j)) subj = j; } catch (e) {}
  const t = (k, v) => DR.fill((DR.L[lang] && DR.L[lang][k]) || DR.L.en[k] || k, v || {});
  const nm = (o) => (o && (o[lang] || o.en)) || '';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const seed = (() => { const m = /[?&]seed=(\d+)/.exec(location.search); return m ? +m[1] : (Date.now() ^ (Math.random() * 1e9)) >>> 0; })();
  const r = DR.rng(seed);
  const SEC = { eamcet: 68, jee: 144 }; // exam pace: 160 Q in 180 min, 75 Q in 180 min
  const LET = ['A', 'B', 'C', 'D'];
  let run = null, tick = null;

  const sel = $('#lang'); sel.value = lang;
  sel.onchange = () => { lang = sel.value; try { localStorage.setItem('pa_lang', lang); } catch (e) {} if (run) { run.qs.forEach(rebuildText); show(); } else home(); };
  function chrome() { document.documentElement.lang = lang; document.title = t('title') + ' — STEM Arcade'; $('#back').textContent = '← STEM Arcade'; $('#foot').textContent = t('private'); }

  // keep the same numbers, swap the words when the language changes mid-run
  function rebuildText(q) {
    const T = q.tpl.T[lang] || q.tpl.T.en, E = q.tpl.T.en;
    q.v = DR.words(T, E, q.v);
    q.text = DR.fill(T.q || E.q, q.v); q.sol = DR.fill(T.s || E.s, Object.assign({ ans: DR.oh(q.ans, lang) }, q.v));
    q.traps = (T.t || E.t || []).map(s => DR.fill(s, q.v));
  }
  function build(tpl) {
    // capture the numbers so text can be rebuilt in another language
    const make = tpl.make; let v;
    const tp = Object.assign({}, tpl, { make: rr => { const m = make.call(tpl, rr); v = m.v; return m; } });
    const q = DR.make(tp, r, scheme, lang); q.v = v; q.tpl = tpl; return q;
  }

  // ---------- home ----------
  function home() {
    stop(); run = null; chrome();
    const chs = DR.order.map(id => DR.ch[id]);
    const card = c => { const st = DR.chStats(c.id); return `<div class="ch">
        <h3>${esc(nm(c.name))}</h3><div class="sub">${esc(nm(c.sub))}</div>
        <div class="acc">${st.n ? t('acc', { p: Math.round(100 * st.c / st.n), n: st.n }) : t('none')}</div>
        <div class="row"><button class="btn alt" data-p="${c.id}">${t('practice')}</button><button class="btn" data-t="${c.id}">${t('test')}</button></div></div>`; };
    app.innerHTML = `<h1>${t('title')}</h1><p class="lead">${t('lead')}</p>
      <div class="card"><b>${t('pattern')}</b><div class="seg" style="margin-top:8px">
        <button data-s="eamcet" class="${scheme === 'eamcet' ? 'on' : ''}">${t('eamcet')}</button>
        <button data-s="jee" class="${scheme === 'jee' ? 'on' : ''}">${t('jee')}</button></div>
        <div class="note">${t(scheme === 'jee' ? 'jeeNote' : 'eamNote')}</div></div>
      <div class="stabs" role="tablist">${SUBJ.filter(sj => sj === '*' || chs.some(c => c.subj === sj)).map(sj => `<button role="tab" data-j="${sj}" aria-selected="${sj === subj}" class="${sj === subj ? 'on' : ''}">${sj === '*' ? t('allSubj') : t(sj)} <small>${sj === '*' ? chs.length : chs.filter(c => c.subj === sj).length}</small></button>`).join('')}</div>
      <label class="csrch"><span aria-hidden="true">🔎</span><input type="search" id="chq" autocomplete="off" placeholder="${esc(t('srch'))}" aria-label="${esc(t('srch'))}"></label>
      <div id="chlist"></div>`;
    const mixCard = sj => `<div class="ch mix"><div class="sub">${sj === '*' ? t('allSubj') : t(sj)}</div><h3>${t('mixed')}</h3><div class="sub">${t(sj === '*' ? 'mixedAll' : 'mixedSub')}</div>
        <div class="acc">&nbsp;</div><div class="row"><button class="btn" data-t="*${sj === '*' ? '' : sj}">${t('test')}</button></div></div>`;
    const norm = x => String(x || '').toLowerCase().replace(/['’`]/g, '').replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ').trim();
    const hay = c => ' ' + norm([c.name && c.name.en, c.sub && c.sub.en, nm(c.name), nm(c.sub), t(c.subj), DR.L.en[c.subj]].join(' '));
    const list = () => {
      const box = $('#chlist'), q = norm($('#chq').value), w = q.split(' ').filter(Boolean);
      const wire = () => { box.querySelectorAll('[data-p]').forEach(b => b.onclick = () => start('practice', b.dataset.p)); box.querySelectorAll('[data-t]').forEach(b => b.onclick = () => start('test', b.dataset.t)); };
      if (w.length) {   // search looks across every subject, whichever tab is open
        const hit = chs.filter(c => { const h = hay(c); return w.every(x => h.includes(' ' + x) || h.includes(x)); });
        box.innerHTML = hit.length ? `<p class="note">${t('found', { n: hit.length })}</p>` + SUBJ.filter(sj => sj !== '*' && hit.some(c => c.subj === sj)).map(sj => `<h2 class="sj">${t(sj)}</h2><div class="chs">${hit.filter(c => c.subj === sj).map(card).join('')}</div>`).join('')
          : `<p class="note">${t('noMatch')}</p>`;
        return wire();
      }
      const subs = subj === '*' ? SUBJ.filter(sj => sj !== '*' && chs.some(c => c.subj === sj)) : [subj];
      box.innerHTML = subs.map(sj => `<h2 class="sj">${t(sj)} <span class="note">${t('nCh', { n: chs.filter(c => c.subj === sj).length })}</span></h2>
        <div class="chs">${chs.filter(c => c.subj === sj).map(card).join('')}${subj === '*' ? '' : mixCard(sj)}</div>`).join('')
        + (subj === '*' ? `<h2 class="sj">${t('allSubj')}</h2><div class="chs">${mixCard('*')}</div>` : '');
      wire();
    };
    $('#chq').addEventListener('input', list);
    app.querySelectorAll('[data-j]').forEach(b => b.onclick = () => { subj = b.dataset.j; try { localStorage.setItem('pa_drill_subj', subj); } catch (e) {}
      app.querySelectorAll('[data-j]').forEach(x => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-selected', on); });
      $('#chq').value = ''; list(); });
    list();
    app.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { scheme = b.dataset.s; try { localStorage.setItem('pa_drill_scheme', scheme); } catch (e) {} home(); });
  }

  function pool(id) { if (id[0] === '*') return DR.order.filter(c => id === '*' || DR.ch[c].subj === id.slice(1)).flatMap(c => DR.ch[c].tpls); return DR.ch[id].tpls; }
  function start(mode, id) {
    try { if (!history.state || !history.state.drill) history.pushState({ drill: 1 }, ''); } catch (e) {}
    const p = pool(id); let qs = [];
    if (mode === 'test') { let bag = []; while (qs.length < 10) { if (!bag.length) bag = r.shuffle(p); qs.push(build(bag.pop())); } }
    else qs = [build(r.pick(p))];
    run = { mode, id, qs, i: 0, scheme, left: SEC[scheme] * qs.length, t0: Date.now(), done: false };
    qs.forEach(q => { q.pick = null; q.secs = 0; q.checked = false; });
    if (mode === 'test') { tick = setInterval(() => { run.left--; const c = $('.clock'); if (c) { c.textContent = clock(run.left); c.classList.toggle('low', run.left < 60); } if (run.left <= 0) submit(); }, 1000); }
    show();
  }
  function stop() { if (tick) clearInterval(tick); tick = null; }
  const clock = s => { s = Math.max(0, s); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  function lap() { const q = run.qs[run.i], now = Date.now(); q.secs += (now - run.t0) / 1000; run.t0 = now; }

  // ---------- one question ----------
  function show() {
    chrome(); const q = run.qs[run.i], test = run.mode === 'test';
    const c = DR.ch[q.ch];
    const head = test ? t('qOf', { i: run.i + 1, n: run.qs.length }) : esc(nm(c.name));
    const unit = q.unit ? ' <span class="tag">' + t('unitIn', { u: q.unit }) + '</span>' : '';
    let body;
    if (q.kind === 'mcq') body = `<div class="opts">${q.opts.map((o, k) => `<button class="opt${optCls(q, k)}" data-k="${k}"><b>${LET[k]}</b><span>${DR.oh(o.v, lang)}${q.unit && !/[a-zπ√]/.test(DR.oh(o.v, lang).replace(/<[^>]+>/g, '')) ? ' ' + q.unit : ''}</span></button>`).join('')}</div>`;
    else body = `<div class="num"><input id="num" inputmode="decimal" autocomplete="off" placeholder="${t('typeNum')}" value="${q.pick !== null ? esc(q.pick) : ''}" ${q.checked ? 'disabled' : ''}>${q.unit ? '<b>' + q.unit + '</b>' : ''}${!test && !q.checked ? `<button class="btn" id="chk">${t('check')}</button>` : ''}</div>`;
    const nav = test
      ? `<div class="row" style="margin-top:14px"><button class="btn ghost" id="prev" ${run.i ? '' : 'disabled'}>${t('prev')}</button><button class="btn ghost" id="nx">${t(run.i < run.qs.length - 1 ? 'next' : 'review')}</button><span style="flex:1"></span><button class="btn" id="sub">${t('submit')}</button></div>
         <div class="row" style="margin-top:10px">${run.qs.map((x, k) => `<button class="btn ghost" data-go="${k}" style="padding:4px 10px;${k === run.i ? 'border-color:#2b2340;' : ''}${x.pick !== null && x.pick !== '' ? 'background:#2b2340;color:#fff' : ''}">${k + 1}</button>`).join('')}</div>`
      : `<div class="row" style="margin-top:14px">${q.checked ? `<button class="btn alt" id="more">${t('next')}</button>` : ''}<span style="flex:1"></span><button class="btn ghost" id="end">${t('end')}</button></div>`;
    app.innerHTML = `<button class="btn ghost backbtn" id="toCh">← ${t('home')}</button><div class="card"><div class="qh"><span>${head}<span class="tag">${q.kind === 'num' ? t('numTag') : t('mcqTag')}</span></span>${test ? `<span class="clock${run.left < 60 ? ' low' : ''}">${clock(run.left)}</span>` : `<span>${t('done', { n: run.qs.filter(x => x.checked).length })}</span>`}</div>
      <div class="q">${q.text}${unit}</div>${body}${!test && q.checked ? feedback(q) : ''}${nav}</div>`;
    app.querySelectorAll('.opt').forEach(b => b.onclick = () => choose(+b.dataset.k));
    const inp = $('#num'); if (inp) { inp.oninput = () => { q.pick = inp.value; }; inp.onkeydown = e => { if (e.key === 'Enter') { if (test) go(run.i + 1); else check(); } }; if (!q.checked) inp.focus(); }
    const on = (id, f) => { const b = $('#' + id); if (b) b.onclick = f; };
    on('toCh', home);
    on('chk', check); on('more', more); on('end', endPractice);
    on('prev', () => go(run.i - 1)); on('nx', () => go(run.i + 1)); on('sub', submit);
    app.querySelectorAll('[data-go]').forEach(b => b.onclick = () => go(+b.dataset.go));
  }
  function optCls(q, k) {
    if (run.mode === 'test' || !q.checked) return q.pick === k ? ' sel' : '';
    if (k === q.key) return ' ok';
    return q.pick === k ? ' no' : '';
  }
  function choose(k) {
    const q = run.qs[run.i]; if (q.checked) return;
    q.pick = k; if (run.mode === 'practice') check(); else show();
  }
  function grade(q) {
    if (q.kind === 'mcq') { if (q.pick === null) return { blank: true }; const o = q.opts[q.pick]; return { ok: o.ok, trap: o.t }; }
    if (q.pick === null || String(q.pick).trim() === '') return { blank: true };
    return DR.checkNum(q, q.pick);
  }
  function feedback(q) {
    const g = q.g; const trap = !g.ok && g.trap >= 0 && q.traps[g.trap] ? `<div class="trap"><b>${t('trap')}:</b> ${q.traps[g.trap]}</div>` : '';
    return `<div class="fb ${g.ok ? 'good' : 'bad'}"><h3>${g.ok ? t('right') : t('wrongH')}</h3>${g.ok ? '' : `<div>${t('answer')}: <b>${DR.oh(q.ans, lang)}${q.unit ? ' ' + q.unit : ''}</b></div>`}${trap}<div class="sol"><b>${t('sol')}:</b> ${q.sol}</div></div>`;
  }
  function check() {
    const q = run.qs[run.i]; const g = grade(q); if (g.blank) return;
    lap(); q.g = g; q.checked = true; DR.record(q, g.ok, q.secs); show();
  }
  function more() { const tp = r.pick(pool(run.id)); const q = build(tp); q.pick = null; q.secs = 0; q.checked = false; run.qs.push(q); run.i = run.qs.length - 1; run.t0 = Date.now(); show(); }
  function go(k) { if (k < 0) return; lap(); if (k >= run.qs.length) k = run.qs.length - 1; run.i = k; show(); }
  function endPractice() { const done = run.qs.filter(q => q.checked); if (!done.length) return home(); results(done); }

  function submit() {
    if (run.done) return; run.done = true; stop(); lap();
    run.qs.forEach(q => { q.g = grade(q); if (!q.g.blank) DR.record(q, q.g.ok, q.secs); });
    results(run.qs);
  }
  function results(qs) {
    stop(); chrome();
    const S = DR.SCHEMES[run.scheme], test = run.mode === 'test';
    let score = 0, max = 0, c = 0, w = 0, b = 0;
    qs.forEach(q => { max += S.right; if (q.g.blank) b++; else if (q.g.ok) { c++; score += S.right; } else { w++; score += q.kind === 'num' ? S.wrongNum : S.wrongMcq; } });
    const secs = Math.round(qs.reduce((a, q) => a + q.secs, 0));
    const mine = q => q.g.blank ? '—' : (q.kind === 'mcq' ? LET[q.pick] + ') ' + DR.oh(q.opts[q.pick].v, lang) : esc(q.pick)) + (q.unit && (q.kind === 'num' || !/[a-zπ√]/.test(DR.oh(q.opts[q.pick].v, lang).replace(/<[^>]+>/g, ''))) ? ' ' + q.unit : '');
    app.innerHTML = `<div class="card"><h2 style="margin:0">${t(test ? 'resT' : 'resP')}</h2>
      <div class="row" style="gap:26px;margin:10px 0">
        ${test ? `<div><div class="big">${score} / ${max}</div><div class="note">${t('score')} · ${t(run.scheme)}</div></div>` : ''}
        <div><div class="big">${c} / ${qs.length}</div><div class="note">${t('correct')}</div></div>
        <div><div class="big">${clock(secs)}</div><div class="note">${t('time')} (${t('perQ', { s: Math.round(secs / Math.max(1, qs.length)) })})</div></div></div>
      <div class="note">${t('summary', { c, w, b })}${test && run.scheme === 'jee' ? ' · ' + t('jeeNote') : ''}</div>
      <table style="margin-top:12px"><tr><th>#</th><th></th><th>${t('yours')}</th><th>${t('answer')}</th><th>${t('time')}</th></tr>
      ${qs.map((q, k) => `<tr><td>${k + 1}</td><td><span class="pill ${q.g.blank ? 's' : q.g.ok ? 'g' : 'r'}">${q.g.blank ? t('skipped') : q.g.ok ? '✓' : '✗'}</span></td><td>${mine(q)}</td><td>${DR.oh(q.ans, lang)}${q.unit ? ' ' + q.unit : ''}</td><td>${Math.round(q.secs)} s</td></tr>
        <tr><td></td><td colspan="4"><details><summary>${q.text}</summary>${!q.g.ok && !q.g.blank && q.g.trap >= 0 && q.traps[q.g.trap] ? `<div class="trap"><b>${t('trap')}:</b> ${q.traps[q.g.trap]}</div>` : ''}<div class="sol"><b>${t('sol')}:</b> ${q.sol}</div></details></td></tr>`).join('')}</table>
      <div class="row" style="margin-top:14px"><button class="btn" id="again">${t('again')}</button><button class="btn ghost" id="home">${t('home')}</button></div></div>`;
    const m = run.mode, id = run.id;
    $('#again').onclick = () => start(m, id); $('#home').onclick = home;
  }

  window.addEventListener('popstate', () => { if (run) home(); });
  home();
  window.DRUN = { state: () => run, start, home, setScheme: s => { scheme = s; } };
  // a new version of the site went live: reload now on the home screen, or once the student is back on the home screen (never during a test or its results)
  try { const sw = navigator.serviceWorker; let ctl = sw && sw.controller;
    if (sw) sw.addEventListener('controllerchange', () => { if (!ctl) { ctl = sw.controller; return; }
      const go = () => location.reload(); if (!run) go(); else { const iv = setInterval(() => { if (!run) { clearInterval(iv); go(); } }, 2000); } });
  } catch (e) {}
})();
