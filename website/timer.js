/* STEM Arcade — optional daily play-time limit for this device (off until a parent turns it on).
   A parent picks 30/45/60/90/120 minutes or "No limit" and sets a 4-digit PIN.
   Time counts while the app is visible and the child is active (pauses after 2 min idle).
   When time is up the whole app locks until midnight; a parent can add 15 minutes with the PIN. */
window.Timer = (() => {
  const OPTIONS = [30,45,60,90,120];
  const KEY = 'pa_limit', IDLE_MS = 120000;
  const today = () => { const d=new Date(); return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate(); };
  const hash = s => { let h=5381; for(const c of String(s)+'|pa-salt') h=((h<<5)+h+c.charCodeAt(0))|0; return String(h>>>0); };
  let S = { mins:0, pin:null, day:today(), used:0, bonus:0, last:0 };
  const load = () => { try { S = { ...S, ...JSON.parse(localStorage.getItem(KEY)||'{}') }; } catch(e){} if(S.day!==today()){ S.day=today(); S.used=0; S.bonus=0; } };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch(e){} };
  load();

  let lastInput = Date.now(), warned5=false, warned1=false, locked=false;
  ['pointerdown','keydown','wheel','touchstart','input'].forEach(ev => addEventListener(ev, () => { lastInput = Date.now(); }, true));

  const limitSec = () => S.mins ? (S.mins + S.bonus) * 60 : Infinity;
  const left = () => Math.max(0, limitSec() - S.used);
  const mmss = s => { s=Math.ceil(s); const h=Math.floor(s/3600), m=Math.floor(s%3600/60), x=s%60; return (h? h+':'+String(m).padStart(2,'0') : m)+':'+String(x).padStart(2,'0'); };
  const $ = id => document.getElementById(id);

  function tick(){
    load();                                     // other tabs on this device share the same clock
    const now = Date.now(), active = document.visibilityState==='visible' && (now-lastInput) < IDLE_MS;
    if(S.mins && active && !locked && now - (S.last||0) >= 950){ S.used += 1; S.last = now; save(); }
    const l = left();
    if(S.mins && !locked){
      if(l<=300 && l>60 && !warned5){ warned5=true; note(ui('warn5')); }
      if(l<=60 && l>0 && !warned1){ warned1=true; note(ui('warn1')); }
      if(l<=0) lock();
    }
    if(locked && (S.day!==today() || left()>0)) unlock();
    chip(active);
    if(locked) $('tmLeft') && ($('tmLeft').textContent = mmss((new Date().setHours(24,0,0,0) - Date.now())/1000));
  }
  function note(msg){
    const t=$('toast'); if(t && document.getElementById('game').style.display==='block'){ t.textContent='⏰ '+msg; t.style.textShadow='0 3px 0 #e3772c, 0 0 18px rgba(0,0,0,.45)'; t.classList.add('show'); setTimeout(()=>t.classList.remove('show'),2500); }
    else alertBar(msg);
    try { Music.sfx('fail'); } catch(e){}
  }
  function alertBar(msg){ const c=$('timeBtn'); if(!c) return; c.classList.add('warn'); c.title=msg; }
  function chip(active){
    const c=$('timeBtn'); if(!c) return;
    document.body.classList.remove('needs-limit'); document.body.classList.toggle('has-limit',!!S.mins);
    if(!S.mins){ c.innerHTML='⏱ <b>'+(ui('noLimit')||'No time limit')+'</b>'; c.classList.remove('low','warn'); return; }
    const l=left();
    c.innerHTML='⏱ <b>'+mmss(l)+'</b> <span>'+ui('timeLeft')+'</span>'+(active?'':' <small>⏸</small>');
    c.classList.toggle('low', l<=300);
  }
  function lock(){
    if(locked) return; locked=true;
    try { Music.stop(); } catch(e){} try { VideoPlayer.close(); } catch(e){}
    try { window.__arcade && window.__arcade.goHome && window.__arcade.goHome(); } catch(e){}
    const o=$('tmLock'); o.classList.add('show'); renderLock();
  }
  function unlock(){ locked=false; warned5=false; warned1=false; $('tmLock').classList.remove('show'); }
  function renderLock(){
    $('tmLock').querySelector('.tm-card').innerHTML =
      '<div style="font-size:64px">🌙</div><h2>'+ui('lockTitle')+'</h2><p>'+ui('lockMsg')+'</p>'+
      '<div class="tm-cd">'+ui('lockBack')+' <b id="tmLeft"></b></div>'+
      '<details class="tm-parent"><summary>'+ui('parentAdd')+'</summary><input id="tmPin2" class="nick-in" inputmode="numeric" maxlength="4" placeholder="PIN"><div class="tm-err" id="tmErr2"></div><button class="cbtn p" id="tmAdd">'+ui('parentAdd')+'</button></details>';
    $('tmAdd').onclick = () => { if(hash($('tmPin2').value)===S.pin){ load(); S.bonus+=15; save(); unlock(); chip(true); } else $('tmErr2').textContent=ui('pinWrong'); };
  }
  let pending=null;
  const ready = () => true;   // the limit is optional: games open with or without it
  function requireSetup(gameId){ pending=gameId||null; openSettings(); }
  function openSettings(){
    const m=$('tmModal'), hasPin=!!S.pin;
    m.querySelector('.lb-card').innerHTML =
      '<h2>'+ui('limitTitle')+'</h2>'+
      '<label class="tm-lab">'+ui('limitPick')+'</label>'+
      '<select id="tmSel" class="nick-in"><option value="0"'+(S.mins?'':' selected')+'>'+(ui('noLimit')||'No time limit')+'</option>'+OPTIONS.map(o=>'<option value="'+o+'"'+(S.mins===o?' selected':'')+'>'+o+' min</option>').join('')+'</select>'+
      '<label class="tm-lab">'+(hasPin?ui('pinAsk'):ui('pinNew'))+'</label>'+
      '<input id="tmPin" class="nick-in" type="password" inputmode="numeric" maxlength="4" placeholder="• • • •">'+
      '<div class="tm-err" id="tmErr"></div>'+
      (S.mins ? '<div class="lb-note">'+mmss(left())+' '+ui('timeLeft')+'</div>' : '')+
      '<div class="cbtns"><button class="cbtn p" id="tmSave">'+ui('save')+'</button><button class="cbtn g" id="tmClose">'+ui('close')+'</button></div>';
    m.classList.add('show');
    $('tmClose').onclick = () => m.classList.remove('show');
    $('tmSave').onclick = () => {
      const pin=$('tmPin').value.trim(), want=+$('tmSel').value;
      if(!hasPin && !want){ m.classList.remove('show'); return; }          // staying off needs no PIN
      if(!/^\d{4}$/.test(pin)){ $('tmErr').textContent=ui('pinNew'); return; }
      if(hasPin && hash(pin)!==S.pin){ $('tmErr').textContent=ui('pinWrong'); return; }
      load(); if(!hasPin) S.pin=hash(pin); S.mins=want; if(!want){ S.used=0; S.bonus=0; } save();
      warned5=warned1=false; m.classList.remove('show'); tick();
      if(pending){ const id=pending; pending=null; try{ window.__arcade.openGame(id); }catch(e){} }
    };
  }
  function boot(){
    $('timeBtn').onclick = openSettings;
    addEventListener('storage', e => { if(e.key===KEY) tick(); });
    document.addEventListener('visibilitychange', () => { lastInput=Date.now(); tick(); });
    tick(); setInterval(tick, 1000);
  }
  const keepAlive = () => { lastInput = Date.now(); };
  const checkPin = pin => { load(); return !!S.pin && /^\d{4}$/.test(pin||'') && hash(pin)===S.pin; };
  return { checkPin, keepAlive, boot, isLocked: () => locked, ready, requireSetup, openSettings, get state(){ return { ...S, left:left() }; } };
})();
