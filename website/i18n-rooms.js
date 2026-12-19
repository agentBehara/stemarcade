/* Translations for the Chemistry, Maths and Real World rooms: interface text, room and section names, game titles and topics.
   Each rooms-xx.js file calls ROOMS('xx', {...}); this merges it into the language pack that lang-xx.js already loaded. */
window.ROOMS = (lang, P) => { const L = window.I18N && I18N[lang]; if (!L) return;
  L.ui = Object.assign(L.ui || {}, P.ui || {}); L.ui.cats = L.ui.cats || {}; L.games = L.games || {}; L.subj = P.subj || {};
  const lines = s => String(s || '').trim().split('\n').map(x => x.trim().split('|'));
  lines(P.cats).forEach(([id, name]) => { if (id && name) { const c = (window.CATS_EN || {})[id]; L.ui.cats[id] = [name, (L.ui.cats[id] || [])[1] || (c ? c.note : '')]; } });
  lines(P.games).forEach(([id, t, l]) => { if (id && t) L.games[id] = Object.assign({ t, l: l || '' }, L.games[id] || {}); }); };
/* Concept explanations ("what you learned") in each language: concepts-xx.js calls CONCEPTS('xx', `id|text` lines). */
window.CONCEPTS = (lang, text) => { const L = window.I18N && I18N[lang]; if (!L) return; L.games = L.games || {};
  String(text || '').trim().split('\n').forEach(line => { const i = line.indexOf('|'); if (i < 1) return; const id = line.slice(0, i).trim(), d = line.slice(i + 1).trim(); if (d) L.games[id] = Object.assign(L.games[id] || {}, { d }); }); };
/* "Think of it this way": one everyday picture per game. explain-xx.js calls PICTURE('xx', `id|text` lines); English lives in PICTURE_EN. */
window.PICTURE_EN = window.PICTURE_EN || {};
window.PICTURE = (lang, text) => { const L = lang === 'en' ? null : (window.I18N && I18N[lang]); if (lang !== 'en' && !L) return; if (L) L.games = L.games || {};
  String(text || '').trim().split('\n').forEach(line => { const i = line.indexOf('|'); if (i < 1) return; const id = line.slice(0, i).trim(), x = line.slice(i + 1).trim(); if (!x) return;
    if (L) L.games[id] = Object.assign(L.games[id] || {}, { x }); else PICTURE_EN[id] = x; }); };
/* The explanation of a game's law in the chosen language (falls back to English), with its everyday picture. */
window.explainOf = g => { const T = (window.I18N && I18N[LANG] && I18N[LANG].games && I18N[LANG].games[g.id]) || {};
  const W = { en:'Think of it this way', es:'Imagínalo así', hi:'इसे ऐसे समझें', te:'ఇలా ఊహించండి', ta:'இப்படி நினைத்துப் பாருங்கள்', kn:'ಹೀಗೆ ಯೋಚಿಸಿ', gu:'આ રીતે વિચારો', ml:'ഇങ്ങനെ ചിന്തിക്കൂ' };
  return { text: T.d || g.learned || '', pic: T.x || PICTURE_EN[g.id] || '', label: W[LANG] || W.en, local: !!(T.d || T.x) }; };
