// Offline/installable app when hosted on your own domain (skipped inside sandboxed previews)
try{ if(window.APP&&APP.native){ const l=document.getElementById('crTLink'); if(l){ l.removeAttribute('href'); l.textContent='🧑‍🏫 Teachers: open the dashboard on '+(APP.website?APP.website.replace(/^https?:\/\//,''):'our website')+' on a computer'; l.style.cursor='default'; } } }catch(e){}
/* Offline/installable app + automatic updates when hosted on our own domain (skipped inside sandboxed previews).
   A new version reloads the page by itself, so nobody needs a hard refresh. It does not interrupt a game in progress (it waits until
   the student goes home or switches away), and never reloads the teacher dashboard or while someone is typing: a button offers the update. */
try{ if(!(window.APP&&APP.native) && 'serviceWorker' in navigator && /^https?:$/.test(location.protocol) && !/claude|anthropic|claudeusercontent/.test(location.hostname)) addEventListener('load',()=>{
  const sw=navigator.serviceWorker, t0=Date.now(); let ctl=sw.controller, reloading=false, waiting=false;
  const reload=()=>{ if(reloading) return; reloading=true; location.reload(); };
  const busy=()=>{ const a=document.activeElement; return location.hash.length>1 || !!(a&&/^(INPUT|TEXTAREA)$/.test(a.tagName)&&a.value); }; // in a game/dashboard, or something typed in a box
  const T={en:['✨ A new version of STEM Arcade is ready.','Update now'],es:['✨ Hay una nueva versión de STEM Arcade.','Actualizar'],hi:['✨ STEM Arcade का नया संस्करण तैयार है।','अभी अपडेट करें'],te:['✨ STEM Arcade కొత్త వెర్షన్ సిద్ధంగా ఉంది.','ఇప్పుడే అప్‌డేట్ చేయండి'],ta:['✨ STEM Arcade புதிய பதிப்பு தயார்.','இப்போது புதுப்பி'],gu:['✨ STEM Arcade નું નવું સંસ્કરણ તૈયાર છે.','હમણાં અપડેટ કરો'],kn:['✨ STEM Arcade ಹೊಸ ಆವೃತ್ತಿ ಸಿದ್ಧವಾಗಿದೆ.','ಈಗ ಅಪ್‌ಡೇಟ್ ಮಾಡಿ'],ml:['✨ STEM Arcade-ന്റെ പുതിയ പതിപ്പ് തയ്യാറാണ്.','ഇപ്പോൾ അപ്ഡേറ്റ് ചെയ്യുക']};
  const banner=()=>{ if(document.getElementById('swUpd')) return; const t=T[(typeof LANG==='string'&&LANG)]||T.en, d=document.createElement('div'); d.id='swUpd'; d.setAttribute('role','status');
    d.style.cssText='position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:9999;background:#1e293b;color:#fff;padding:10px 14px;border-radius:12px;box-shadow:0 6px 24px rgba(0,0,0,.3);font:600 14px/1.3 Nunito,system-ui,sans-serif;display:flex;gap:12px;align-items:center;max-width:92vw';
    const s=document.createElement('span'); s.textContent=t[0]; const b=document.createElement('button'); b.textContent=t[1]; b.style.cssText='background:#22c55e;color:#06260f;border:0;border-radius:8px;padding:6px 12px;font:800 14px Nunito,system-ui,sans-serif;cursor:pointer'; b.onclick=reload;
    d.append(s,b); document.body.appendChild(d); };
  const inGame=()=>location.hash.length>1&&location.hash!=='#teacher'; // a game can restart safely; the teacher dashboard may hold unsaved typing
  const apply=()=>{ if(reloading) return; if(!busy() || (inGame()&&(document.visibilityState==='hidden'||Date.now()-t0<15000))) reload(); else { waiting=true; banner(); } };
  addEventListener('hashchange',()=>{ if(waiting&&!busy()) reload(); });
  document.addEventListener('visibilitychange',()=>{ if(waiting&&document.visibilityState==='hidden'&&inGame()) reload(); });
  sw.addEventListener('controllerchange',()=>{ if(!ctl){ ctl=sw.controller; return; } ctl=sw.controller; apply(); }); // first install: this page is already the newest
  sw.register('sw.js',{updateViaCache:'none'}).then(reg=>{ const check=()=>reg.update().catch(()=>{});
    document.addEventListener('visibilitychange',()=>{ if(document.visibilityState==='visible') check(); }); setInterval(check,30*60*1000); }).catch(()=>{});
}); }catch(e){}
