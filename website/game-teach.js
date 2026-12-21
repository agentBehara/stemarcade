/* Game page → Teacher Board links: under each game, list the Teacher Board topics that teach the same idea
   (the reverse of the "Play a game on this" panel on the Teacher Board). Reads teach/games-map.js (topic → games)
   and teach/index.js (topic names), only when a game is opened. Separate file so the built bundles stay unchanged. */
(function(){ 'use strict';
  const L={en:'📘 Teach it on the Teacher Board',es:'📘 Enséñalo en la Pizarra del Profesor',hi:'📘 टीचर बोर्ड पर पढ़ाएँ',te:'📘 టీచర్ బోర్డ్‌లో బోధించండి',ta:'📘 ஆசிரியர் பலகையில் கற்பியுங்கள்',kn:'📘 ಟೀಚರ್ ಬೋರ್ಡ್‌ನಲ್ಲಿ ಕಲಿಸಿ',gu:'📘 ટીચર બોર્ડ પર શીખવો',ml:'📘 ടീച്ചർ ബോർഡിൽ പഠിപ്പിക്കുക'};
  const S={en:'Animated board with the formula, examples, simple steps and practice',es:'Pizarra animada con la fórmula, ejemplos, pasos sencillos y práctica',hi:'सूत्र, उदाहरण, आसान चरण और अभ्यास के साथ एनिमेटेड बोर्ड',te:'సూత్రం, ఉదాహరణలు, సులభమైన దశలు, అభ్యాసంతో యానిమేటెడ్ బోర్డ్',ta:'சூத்திரம், எடுத்துக்காட்டுகள், எளிய படிகள், பயிற்சியுடன் அசையும் பலகை',kn:'ಸೂತ್ರ, ಉದಾಹರಣೆಗಳು, ಸರಳ ಹಂತಗಳು ಮತ್ತು ಅಭ್ಯಾಸದೊಂದಿಗೆ ಚಲಿಸುವ ಬೋರ್ಡ್'};
  const lang=()=>{ try{ return localStorage.getItem('pa_lang')||'en'; }catch(e){ return 'en'; } };
  const load=src=>new Promise((ok,no)=>{ const s=document.createElement('script'); s.src=src; s.onload=ok; s.onerror=no; document.head.appendChild(s); });
  let REV=null, NAME={}, busy=null;
  function ready(){ if(REV) return Promise.resolve(); if(busy) return busy;
    busy=Promise.all([window.TB_GAMES?0:load('teach/games-map.js'), window.TEACH_INDEX?0:load('teach/index.js')]).then(()=>{
      REV={}; Object.entries(window.TB_GAMES||{}).forEach(([t,gs])=>gs.forEach(([g])=>{ (REV[g]=REV[g]||[]).includes(t)||REV[g].push(t); }));
      ((window.TEACH_INDEX||{}).topics||[]).forEach(t=>{ NAME[t.i]=t.n; }); });
    return busy; }
  function render(){ const id=(location.hash||'').slice(1), host=document.getElementById('pside'); if(!id||!host) return;
    ready().then(()=>{ let box=document.getElementById('gTeach'); const ts=(REV[id]||[]).slice(0,6);
      if(!ts.length){ if(box) box.hidden=true; return; }
      if(!box){ box=document.createElement('div'); box.id='gTeach'; box.className='panel gteach'; host.appendChild(box); }
      const l=lang(), esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
      box.hidden=false;
      box.innerHTML='<h3>'+(L[l]||L.en)+'</h3><p class="gt-sub">'+(S[l]||S.en)+'</p><ul>'+ts.map(t=>'<li><a href="teach.html?t='+encodeURIComponent(t)+'&lang='+encodeURIComponent(l)+'">'+esc(NAME[t]||t)+' →</a></li>').join('')+'</ul>';
    }).catch(()=>{}); }
  const css=document.createElement('style'); css.textContent='.gteach{order:99}.gteach h3{margin:0 0 2px}.gteach .gt-sub{margin:0 0 6px;font-size:12.5px;opacity:.75}.gteach ul{margin:0;padding-left:18px}.gteach li{margin:3px 0}.gteach a{font-weight:700;text-decoration:none;color:#38bdf8}body.light .gteach a{color:#0b63b6}.gteach a:hover{text-decoration:underline}';
  document.head.appendChild(css);
  window.addEventListener('hashchange',()=>setTimeout(render,60));
  const watch=()=>{ const u=document.getElementById('gUses'); if(u&&window.MutationObserver) new MutationObserver(()=>setTimeout(render,30)).observe(u,{childList:true}); render(); };
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',watch); else watch();
})();
