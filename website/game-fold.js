/* Game page: fold / unfold the information panels (Live physics, Your Teacher says, Key idea, Real life, Teacher Board, Study corner).
   Every panel starts folded when a game opens; a panel the player opens stays open until another game is opened.
   The play controls (pick buttons, Check, sliders) never fold. Separate file so the built bundles stay unchanged. */
(function(){ 'use strict';
  const css=document.createElement('style');
  css.textContent='.gf>:first-child{cursor:pointer;user-select:none}'
   +'.gf>h3:first-child,.gf>.st-head h3{display:flex;align-items:center;gap:8px}'
   +'.gf>h3:first-child::after,.gf>.st-head h3::after{content:"▾";margin-left:auto;font-size:14px;opacity:.7;transition:transform .15s}'
   +'.gf.gf-shut>h3:first-child::after,.gf.gf-shut>.st-head h3::after{transform:rotate(-90deg)}'
   +'.gf.gf-shut>:not(:first-child){display:none!important}.gf.gf-shut>h3:first-child{margin-bottom:0}'
   +'.uses.shut>:not(h3){display:none!important}';
  document.head.appendChild(css);
  const key=()=>(location.hash||'')+'|'+(function(){ try{ return localStorage.getItem('pa_lang')||''; }catch(e){ return ''; } })();
  const done=new WeakMap();                         // element → game key it was last folded for
  function fold(el,native){ const k=key()+(native?'|'+el.innerHTML.slice(0,300):''); if(done.get(el)===k) return; done.set(el,k);
    if(native) el.classList.add('shut'); else el.classList.add('gf-shut'); }
  function hook(el){ if(el.__gf) return; el.__gf=1; el.classList.add('gf');
    el.addEventListener('click',e=>{ const head=el.firstElementChild; if(!head||!head.contains(e.target)) return;
      if(e.target.closest('button,a,input,select,label')){ el.classList.remove('gf-shut'); return; }   // a tab opens the panel
      el.classList.toggle('gf-shut'); }); }
  function scan(){
    document.querySelectorAll('#pside .row2>.panel, #gTeach, #study').forEach(el=>{ hook(el); fold(el,false); });
    ['gIdea','gUses'].forEach(id=>{ const el=document.getElementById(id); if(el&&el.innerHTML) fold(el,true); });
  }
  let t=0; const later=()=>{ if(t) return; t=setTimeout(()=>{ t=0; scan(); },60); };
  window.addEventListener('hashchange',later);
  const start=()=>{ const root=document.getElementById('game')||document.body;
    if(window.MutationObserver) new MutationObserver(later).observe(root,{childList:true,subtree:true}); scan(); };
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start); else start();
})();
