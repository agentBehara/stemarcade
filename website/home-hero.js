/* Home banner: show the whole arcade (all games, all subjects) instead of repeating the selected subject tab,
   with correct live counts. The subject tabs below already show which subject is chosen. */
(function(){ 'use strict';
  const T={en:'{g} games · {t} Teacher Board topics · physics, chemistry, maths, biology and real-world science',
    es:'{g} juegos · {t} temas en la Pizarra del Profesor · física, química, matemáticas, biología y ciencia del mundo real',
    hi:'{g} खेल · टीचर बोर्ड पर {t} विषय · भौतिकी, रसायन, गणित, जीवविज्ञान और रोज़मर्रा का विज्ञान',
    te:'{g} ఆటలు · టీచర్ బోర్డ్‌లో {t} అంశాలు · భౌతిక, రసాయన, గణిత, జీవ శాస్త్రాలు, నిజ జీవిత విజ్ఞానం',
    ta:'{g} விளையாட்டுகள் · ஆசிரியர் பலகையில் {t} தலைப்புகள் · இயற்பியல், வேதியியல், கணிதம், உயிரியல், அன்றாட அறிவியல்',
    kn:'{g} ಆಟಗಳು · ಟೀಚರ್ ಬೋರ್ಡ್‌ನಲ್ಲಿ {t} ವಿಷಯಗಳು · ಭೌತ, ರಸಾಯನ, ಗಣಿತ, ಜೀವ ವಿಜ್ಞಾನ ಮತ್ತು ನಿಜ ಜೀವನದ ವಿಜ್ಞಾನ'};
  let topics=454; const lang=()=>{ try{ return localStorage.getItem('pa_lang')||'en'; }catch(e){ return 'en'; } };
  function fix(){ const h=document.getElementById('hTitle'), s=document.getElementById('hSub'); if(!h||!s||!window.GAMES) return;
    const room=h.querySelector('small.room'); if(room) room.remove();
    const txt=(T[lang()]||T.en).replace('{g}',GAMES.length).replace('{t}',topics);
    if(s.textContent!==txt) s.textContent=txt; }
  const start=()=>{ const h=document.getElementById('hTitle'), s=document.getElementById('hSub'); if(!h) return;
    const mo=new MutationObserver(()=>{ mo.disconnect(); fix(); mo.observe(h,{childList:true,subtree:true}); s&&mo.observe(s,{childList:true,characterData:true,subtree:true}); });
    fix(); mo.observe(h,{childList:true,subtree:true}); s&&mo.observe(s,{childList:true,characterData:true,subtree:true});
    const sc=document.createElement('script'); sc.src='teach/index.js'; sc.onload=()=>{ const n=((window.TEACH_INDEX||{}).topics||[]).length; if(n){ topics=n; fix(); } }; document.head.appendChild(sc); };
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start); else start();
})();
