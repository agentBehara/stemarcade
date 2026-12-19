/* Calmer screens: settings fold behind one ⚙ button, and the "real life" panel in a game opens on tap. */
(function(){ const $=id=>document.getElementById(id);
  const mb=$('moreBtn'), bar=mb&&mb.parentNode;
  if(mb){ mb.onclick=e=>{ e.stopPropagation(); const o=bar.classList.toggle('open'); mb.setAttribute('aria-expanded',o); };
    document.addEventListener('click',e=>{ if(bar.classList.contains('open')&&!bar.contains(e.target)){ bar.classList.remove('open'); mb.setAttribute('aria-expanded','false'); } }); }
  const u=$('gUses'); if(u){ u.classList.add('shut'); u.addEventListener('click',e=>{ if(e.target.closest('h3')) u.classList.toggle('shut'); }); }
})();
/* Key idea: the game's concept in the chosen language, shown beside the game (open in other languages, folded in English). */
(function(){ const u = document.getElementById('gUses'); if (!u || !window.MutationObserver) return;
  const W = { en:'Key idea', es:'Idea clave', hi:'मुख्य विचार', te:'ముఖ్య భావన', ta:'முக்கியக் கருத்து', kn:'ಮುಖ್ಯ ವಿಚಾರ', gu:'મુખ્ય વિચાર', ml:'പ്രധാന ആശയം' };
  const box = document.createElement('div'); box.id = 'gIdea'; box.className = 'uses idea'; u.parentNode.insertBefore(box, u);
  box.addEventListener('click', e => { if (e.target.closest('h3')) box.classList.toggle('shut'); });
  let lastKey = '';
  const draw = () => { let id = ''; try { id = localStorage.getItem('pa_last') || ''; } catch (e) {} const g = GAMES.find(x => x.id === id); if (!g) { box.style.display = 'none'; return; }
    const E = explainOf(g), txt = E.text; if (!txt && !E.pic) { box.style.display = 'none'; return; } box.style.display = '';
    const key = id + '|' + LANG; if (key !== lastKey) { lastKey = key; box.classList.remove('shut'); }
    box.innerHTML = '<h3>💡 ' + (W[LANG] || W.en) + '</h3><ul><li style="list-style:none;margin-left:-18px">' + txt + (E.pic ? '<div class="idea-pic"><b>🧠 ' + E.label + ':</b> ' + E.pic + '</div>' : '') + '</li></ul>'; };
  new MutationObserver(draw).observe(u, { childList:true }); draw();
})();
