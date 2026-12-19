// STEM Arcade Exam Drill: question engine.
// A chapter is a list of templates. Each template makes a fresh problem from random numbers:
//   make(r) -> { v: {placeholders}, ans: value, wr: [[value, trapIndex], ...] }
// Text lives in T[lang] = { q, s, t: [trap0, trap1, trap2] } with {placeholders}.
// Everything a student does is stored only on this device (localStorage 'pa_drill').
(function () {
  const DR = window.DR = { ch: {}, order: [], L: {} };

  // ---------- random ----------
  DR.rng = function (seed) {
    let a = seed >>> 0;
    const f = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    f.int = (lo, hi) => lo + Math.floor(f() * (hi - lo + 1));
    f.pick = a => a[Math.floor(f() * a.length)];
    f.shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    return f;
  };

  // ---------- maths formatting ----------
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  DR.gcd = gcd;
  // exact fraction n/d as a value object {h: html, k: key, x: number}
  DR.fr = function (n, d, pre) {
    pre = pre || '';
    if (d < 0) { n = -n; d = -d; }
    const g = gcd(n, d); n /= g; d /= g;
    const s = n < 0 ? '−' : ''; const an = Math.abs(n);
    let h;
    if (d === 1) h = s + (pre && an === 1 ? '' : an) + pre;
    else h = s + '<span class="fr"><i>' + (pre && an === 1 ? '' : an) + pre + '</i><i>' + d + '</i></span>';
    return { h, k: 'f' + n + '/' + d + pre, x: n / d };
  };
  DR.n = x => { const v = Math.round(x * 100) / 100; return (v < 0 ? '−' : '') + String(Math.abs(v)); };
  // option value: a number, or an object {h, k, x}. Word answers can carry L: {en, te, ta, kn, ml} instead of h.
  DR.val = x => (x && typeof x === 'object') ? (x.h === undefined && x.L ? Object.assign({ h: x.L.en }, x) : x) : { h: DR.n(x), k: 'n' + Math.round(x * 1000), x };
  DR.oh = (v, lang) => (v && v.L) ? (v.L[lang] || v.L.en) : (v ? v.h : '');

  DR.add = function (id, meta, tpls) {
    DR.ch[id] = Object.assign({ id, tpls }, meta);
    DR.order.push(id);
    tpls.forEach(t => { t.ch = id; });
  };
  // translations for a chapter: DR.tr(lang, chapterId, {name, sub, tpl: {id: {q, s, t}}})
  DR.tr = function (lang, id, o) {
    const c = DR.ch[id]; if (!c) return;
    c.name = c.name || {}; c.sub = c.sub || {};
    if (o.name) c.name[lang] = o.name;
    if (o.sub) c.sub[lang] = o.sub;
    c.tpls.forEach(t => { if (o.tpl && o.tpl[t.id]) t.T[lang] = o.tpl[t.id]; });
  };

  // T.w = { key: [word0, word1] } lets a template pick a translated word: v[key + 'I'] is the index
  DR.words = (T, E, v) => { const w = (T && T.w) || E.w; if (!w) return v; const o = Object.assign({}, v); Object.keys(w).forEach(k => { o[k] = ((T && T.w) ? T.w : E.w)[k][v[k + 'I']]; }); return o; };
  const fill = (s, v) => String(s || '').replace(/\{(\w+)\}/g, (m, k) => (v[k] !== undefined ? (v[k] && v[k].h !== undefined ? v[k].h : v[k]) : m));
  DR.fill = fill;

  // Build one question. mode: 'eamcet' (all multiple choice) or 'jee' (numeric templates ask for a number)
  DR.make = function (tpl, r, mode, lang) {
    for (let tries = 0; tries < 40; tries++) {
      const m = tpl.make(r);
      const ans = DR.val(m.ans);
      const vk = x => 'x' + Math.round(x * 1e6);
      const seen = new Set([ans.k, vk(ans.x)]);
      const wrong = [];
      (m.wr || []).forEach(([v, t]) => { const w = DR.val(v); if (isFinite(w.x) && !seen.has(w.k) && !seen.has(vk(w.x))) { seen.add(w.k); seen.add(vk(w.x)); wrong.push({ v: w, t }); } });
      const asNum = tpl.type === 'num' && mode === 'jee';
      if (!asNum) {
        // fill up to 3 distractors with near values if the traps collided
        let k = 1;
        while (wrong.length < 3 && k < 30) {
          const x = ans.x + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * (Math.abs(ans.x) >= 10 ? Math.round(Math.abs(ans.x) / 10) : 1);
          const w = DR.val(x); if (!seen.has(w.k) && !seen.has(vk(x)) && (ans.x <= 0 || x > 0)) { seen.add(w.k); seen.add(vk(x)); wrong.push({ v: w, t: -1 }); }
          k++;
        }
        if (wrong.length < 3) continue;
      }
      const T = tpl.T[lang] || tpl.T.en, E = tpl.T.en;
      m.v = DR.words(T, E, m.v);
      const q = {
        tpl, id: tpl.id, ch: tpl.ch, kind: asNum ? 'num' : 'mcq', unit: tpl.unit || '',
        text: fill(T.q || E.q, m.v), sol: fill(T.s || E.s, Object.assign({ ans: DR.oh(ans, lang) }, m.v)),
        traps: (T.t || E.t || []).map(s => fill(s, m.v)), ans, wrong: wrong.slice(0, 3)
      };
      if (!asNum) {
        q.opts = r.shuffle([{ v: ans, t: null, ok: true }].concat(q.wrong.map(w => ({ v: w.v, t: w.t, ok: false }))));
        q.key = q.opts.findIndex(o => o.ok);
      }
      return q;
    }
    throw new Error('could not build ' + tpl.id);
  };

  // check a numeric answer; returns {ok, trap}
  DR.checkNum = function (q, s) {
    const x = parseFloat(String(s).replace(/[−–]/g, '-').replace(',', '.'));
    if (!isFinite(x)) return { ok: false, trap: -1, blank: true };
    const near = (a, b) => Math.abs(a - b) <= Math.max(0.011, Math.abs(b) * 0.005);
    if (near(x, q.ans.x)) return { ok: true };
    const w = q.wrong.find(w => w.t >= 0 && near(x, w.v.x));
    return { ok: false, trap: w ? w.t : -1 };
  };

  // marking schemes
  DR.SCHEMES = {
    eamcet: { right: 1, wrongMcq: 0, wrongNum: 0 },
    jee: { right: 4, wrongMcq: -1, wrongNum: -1 }
  };

  // ---------- local progress (this device only) ----------
  DR.load = () => { try { return JSON.parse(localStorage.getItem('pa_drill') || '{}'); } catch (e) { return {}; } };
  DR.save = s => { try { localStorage.setItem('pa_drill', JSON.stringify(s)); } catch (e) {} };
  DR.record = function (q, ok, secs) {
    const s = DR.load(); s.t = s.t || {};
    const r = s.t[q.id] || (s.t[q.id] = { n: 0, c: 0, sec: 0 });
    r.n++; if (ok) r.c++; r.sec += Math.min(600, Math.round(secs));
    DR.save(s);
  };
  DR.chStats = function (id) {
    const s = DR.load().t || {}; let n = 0, c = 0;
    (DR.ch[id] ? DR.ch[id].tpls : []).forEach(t => { const r = s[t.id]; if (r) { n += r.n; c += r.c; } });
    return { n, c };
  };
})();
