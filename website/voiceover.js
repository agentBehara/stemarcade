/* Recorded voice-over for missions and answer explanations.
   Clips live in audio/<game>/<lang>/m<round>.mp3 (mission) and w<round>.mp3 (explanation).
   audio/index.json lists which clips exist, so a 🔊 button shows only where a recording is there.
   Clips download only when a student presses 🔊; they are never added to the offline cache. */
(() => {
  let index = null, loading = null;
  const player = new Audio(); player.preload = 'none';
  const $ = id => document.getElementById(id);
  const strip = h => String(h || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  const lang = () => { try { return LANG || 'en'; } catch (e) { return 'en'; } };
  const LABEL = { en:['Listen to the mission', 'Listen to the explanation', 'Stop'], es:['Escuchar la misión', 'Escuchar la explicación', 'Parar'],
    hi:['मिशन सुनें', 'व्याख्या सुनें', 'रोकें'], te:['మిషన్ వినండి', 'వివరణ వినండి', 'ఆపు'], ta:['பணியைக் கேளுங்கள்', 'விளக்கத்தைக் கேளுங்கள்', 'நிறுத்து'], kn:['ಮಿಷನ್ ಕೇಳಿ', 'ವಿವರಣೆ ಕೇಳಿ', 'ನಿಲ್ಲಿಸಿ'] };
  const lab = i => (LABEL[lang()] || LABEL.en)[i];

  function loadIndex() {
    if (index || loading) return loading;
    loading = fetch('audio/index.json', { cache:'no-cache' }).then(r => r.ok ? r.json() : {}).catch(() => ({})).then(j => { index = j || {}; refresh(); });
    return loading;
  }
  const has = (id, key) => !!(index && index[id] && index[id][lang()] && index[id][lang()].includes(key));
  const state = () => { try { return window.PA_state ? PA_state() : null; } catch (e) { return null; } };
  const def = id => (window.MA && MA._defs || []).find(d => d.meta.id === id);

  /* which clip matches the text on screen: compare with each round's mission or explanation, as shown in this language */
  function clipFor(kind, shown) {
    const st = state(); if (!st || !st.g) return null;
    const id = st.g.id, text = strip(shown); if (!text) return null;
    const d = def(id);
    if (!d) return kind === 'm' && has(id, 'm1') ? [id, 'm1'] : null;
    for (let i = 0; i < d.rounds.length; i++) {
      const R = d.rounds[i], P = (window.playOf && playOf(id, i).r) || {};
      const want = kind === 'm' ? strip(P.m || (window.TL ? TL(R.m) : R.m)) : strip(P.why || (window.TL ? TL(R.why) : R.why));
      if (want && text.includes(want.slice(0, 40)) && has(id, kind + (i + 1))) return [id, kind + (i + 1)];
    }
    return null;
  }

  function button(id, title) {
    let b = $(id);
    if (!b) { b = document.createElement('button'); b.id = id; b.type = 'button'; b.className = 'vo-btn'; b.hidden = true; b.textContent = '🔊';
      b.addEventListener('click', e => { e.stopPropagation(); e.preventDefault(); toggle(b); }); }
    b.title = title; b.setAttribute('aria-label', title); return b;
  }
  function toggle(b) {
    if (!b.dataset.src) return;
    if (!player.paused && player.dataset.src === b.dataset.src) { stop(); return; }
    stop(); player.src = b.dataset.src; player.dataset.src = b.dataset.src;
    b.classList.add('on'); b.textContent = '⏹'; b.title = lab(2);
    const p = player.play(); if (p && p.catch) p.catch(() => stop());
  }
  function stop() {
    player.pause();
    document.querySelectorAll('.vo-btn.on').forEach(b => { b.classList.remove('on'); b.textContent = '🔊'; });
  }
  player.addEventListener('ended', stop); player.addEventListener('error', stop);

  function place(kind) {
    const host = kind === 'm' ? $('gMission') : $('tip'); if (!host) return;
    const b = button(kind === 'm' ? 'voMission' : 'voWhy', lab(kind === 'm' ? 0 : 1));
    const where = kind === 'm' ? host.parentNode.querySelector('.badge') : host.parentNode.querySelector('h3');
    if (where && b.parentNode !== where.parentNode) where.insertAdjacentElement('afterend', b);
    const c = index ? clipFor(kind, host.innerHTML) : null;
    const src = c ? 'audio/' + c[0] + '/' + lang() + '/' + c[1] + '.mp3' : '';
    if (b.dataset.src !== src) { if (player.dataset.src === b.dataset.src) stop(); b.dataset.src = src; }
    b.hidden = !src;
  }
  function refresh() { place('m'); place('w'); }

  function watch() {
    const m = $('gMission'), t = $('tip'); if (!m || !t) return;
    const ob = new MutationObserver(() => { if (!index) loadIndex(); else refresh(); });
    ob.observe(m, { childList:true, characterData:true, subtree:true });
    ob.observe(t, { childList:true, characterData:true, subtree:true });
    const g = $('game'); if (g) new MutationObserver(() => { if (g.style.display === 'none') stop(); }).observe(g, { attributes:true, attributeFilter:['style'] });
    document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watch); else watch();
  window.Voiceover = { refresh, stop };
})();
