/* Play-screen text in the chosen language: missions, hints, answer explanations, control labels and buttons.
   play-xx.js files call:
     LABELS('xx', `English text¦Local text` lines)   exact phrases; {1} {2} … in both halves stand for a changing number or name
     PLAY('xx', `@gameid / h¦hint / 1¦round title¦mission¦why¦help` lines)   for the round-based games, by round number
   Anything without a translation stays in English. */
(() => {
  const SEP = '¦';
  window.LABELS = (lang, text) => { const L = window.I18N && I18N[lang]; if (!L) return; L.labels = L.labels || {}; L.patterns = L.patterns || [];
    String(text || '').trim().split('\n').forEach(line => { const i = line.indexOf(SEP); if (i < 1) return; const en = line.slice(0, i).trim(), tr = line.slice(i + 1).trim(); if (!tr) return;
      if (/\{\d\}/.test(en)) { const keys = []; const rx = '^' + en.replace(/[.*+?^$()|[\]\\]/g, '\\$&').replace(/\\?\{(\d)\\?\}/g, (_, n) => { keys.push(n); return '(.+?)'; }).replace(/\{(\d)\}/g, (_, n) => { keys.push(n); return '(.+?)'; }) + '$';
        try { L.patterns.push([new RegExp(rx), keys, tr]); } catch (e) {} }
      else L.labels[en] = tr; }); };
  window.PLAY = (lang, text) => { const L = window.I18N && I18N[lang]; if (!L) return; L.play = L.play || {}; let cur = null;
    String(text || '').trim().split('\n').forEach(line => { line = line.trim(); if (!line) return;
      if (line[0] === '@') { cur = L.play[line.slice(1)] = L.play[line.slice(1)] || { r:[] }; return; } if (!cur) return;
      const p = line.split(SEP); if (p[0] === 'h') cur.h = p[1]; else { const n = +p[0]; if (n > 0) cur.r[n - 1] = { t:p[1], m:p[2], why:p[3], help:p[4] }; } }); };
  /* HINTS('xx', `gameid¦hint`): the "teacher says" hint of games that are not round-based */
  window.HINTS = (lang, text) => { const L = window.I18N && I18N[lang]; if (!L) return; L.games = L.games || {};
    String(text || '').trim().split('\n').forEach(line => { const i = line.indexOf(SEP); if (i < 1) return; const id = line.slice(0, i).trim(), h = line.slice(i + 1).trim(); if (h) L.games[id] = Object.assign(L.games[id] || {}, { h }); }); };
  const pack = () => { try { return (LANG !== 'en' && I18N[LANG]) || null; } catch (e) { return null; } };
  /* TL: a phrase in the chosen language, or the English phrase unchanged */
  window.TL = s => { const L = pack(); if (!L || typeof s !== 'string' || !s) return s; const hit = L.labels && L.labels[s]; if (hit) return hit;
    for (const [rx, keys, tr] of (L.patterns || [])) { const m = rx.exec(s); if (m) { let out = tr; keys.forEach((k, i) => { out = out.split('{' + k + '}').join(TL(m[i + 1])); }); return out; } }
    const mm = /^<b>([^<]+):<\/b> ([\s\S]+)$/.exec(s); if (mm) { const a = TL(mm[1]), b = TL(mm[2]); if (a !== mm[1] || b !== mm[2]) return '<b>' + a + ':</b> ' + b; }
    return s; };
  /* round-based games: text for round i (0-based) of game id */
  window.playOf = (id, i) => { const L = pack(), P = L && L.play && L.play[id]; return { h: P && P.h, r: (P && P.r[i]) || {} }; };
  /* hook the places where games put text on screen */
  if (window.CH && CH.mission) { const m0 = CH.mission; CH.mission = h => m0(TL(h)); }
  if (window.MA && MA.cfg) { const c0 = MA.cfg; MA.cfg = (s, id, o) => c0(s, id, o && o.label != null ? Object.assign({}, o, { label: TL(o.label) }) : o); }
})();
