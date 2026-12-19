/* "Given" strip under the mission: the numbers, constants and formulas needed for the current mission.
   givens-data.js calls GIVEN('xx', text) once per language (see the format note there).
   The strip sits outside the mission paragraph, so it stays visible when the mission text is shortened on small screens. */
(() => {
  const SEP = '¦', DATA = {};
  window.GIVEN = (lang, text) => { const D = DATA[lang] = DATA[lang] || { word:'', g:{} }; let cur = null;
    String(text || '').trim().split('\n').forEach(line => { line = line.trim(); if (!line) return;
      if (line[0] === '@') { cur = D.g[line.slice(1)] = D.g[line.slice(1)] || {}; return; }
      const i = line.indexOf(SEP); if (i < 1) return; const k = line.slice(0, i).trim(), t = line.slice(i + 1).trim(); if (!t) return;
      if (k === '=') { D.word = t; return; } if (!cur) return;
      k.split(',').forEach(n => { cur[n.trim()] = t; }); }); };
  const lang = () => { try { return LANG; } catch (e) { return 'en'; } };
  const pick = (L, id, r) => { const D = DATA[L], G = D && D.g[id]; return G ? (G[String(r + 1)] || G['*'] || '') : ''; };
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  let last = null;
  window.Givens = {
    text(id, r){ const L = lang(); return pick(L, id, r) || pick('en', id, r); },
    show(id, r){ const el = document.getElementById('gGiven'); if (!el) return; const t = id ? this.text(id, r || 0) : '';
      const L = lang(), word = (DATA[L] && pick(L, id, r || 0) && DATA[L].word) || (DATA.en && DATA.en.word) || 'Given';
      const html = t ? '<b>📌 ' + esc(word) + ':</b> ' + esc(t) : '';
      if (html === last) return; last = html; el.innerHTML = html;
      try { requestAnimationFrame(() => dispatchEvent(new Event('resize'))); } catch (e) {} },
    refresh(){ try { const st = window.PA_state && PA_state(); if (st && st.g) this.show(st.g.id, (st.s && st.s.data && st.s.data.r) || 0); else this.show(null); } catch (e) {} }
  };
  /* round-based and custom games set the mission text through CH.mission at the start of every round */
  if (window.CH && CH.mission) { const m0 = CH.mission; CH.mission = h => { m0(h); Givens.refresh(); }; }
})();
