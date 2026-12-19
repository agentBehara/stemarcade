/* STEM Arcade — points, penalties, medals, percentile leaderboard.
   Every player starts with 1000 points. A wrong try costs points (more for harder games),
   a first win pays a reward sized by difficulty. Replays of a mastered game are practice (no points).
   Leaderboard: shared online when the page's database is available, otherwise players on this device. */
window.Score = (() => {
  const DIFF = { threshold:'M', packer:'M', crank:'M', datadesk:'M', markov:'H', diffeq:'H', isotope:'E', ionic:'E', rxntype:'E', dilution:'E', surveyor:'E', riskev:'M', curvematch:'M', aufbau:'M', trends:'M', lewis:'M', balance:'M', solubility:'M', phwar:'M', organic:'M', redox:'M', lechatelier:'M', phaselock:'M', raypath:'M', recursion:'M', matrix:'M', optimize:'H', ratecontrol:'H', vsepr:'H', limiting:'H', collision:'H', hess:'H', envelope:'H', vectornav:'H', anomaly:'H', fma:'E', gravity:'E', pascal:'E', charge:'E', ohm:'E',
    newton:'M', momentum:'M', hooke:'M', archimedes:'M', gaslaw:'M', thermo:'M', coulomb:'M', superposition:'M', decay:'M',
    bernoulli:'H', kirchhoff:'H', faraday:'H', lenz:'H', snell:'H',
    kepler:'X', reflection:'X',
    eqmotion:'E', zeroth:'E', echo:'E', joule:'E', biot:'E', stefan:'E',
    energy:'M', workenergy:'M', vectors:'M', flotation:'M', shm:'M', cooling:'M', interference:'M', gauss:'M', wheatstone:'M', ampere:'M', photoelectric:'M', debroglie:'M',
    projectile:'H', friction:'H', angmom:'H', stokes:'H', doppler:'H', tir:'H', diffraction:'H', brewster:'H', fleming:'H', potentiometer:'H', equipartition:'H', bohr:'H',
    prism:'X' };
  const TIER = { E:{reward:150,pen:25,key:'diff_easy',col:'#2f8f6b'}, M:{reward:250,pen:40,key:'diff_medium',col:'#3a6fd8'},
                 H:{reward:350,pen:60,key:'diff_hard',col:'#e3772c'}, X:{reward:500,pen:80,key:'diff_expert',col:'#c0392b'} };
  const FIRST_TRY_BONUS = 0.5;               // +50% reward for winning with zero misses
  const MEDAL = { platinum:{col:'#5fd4f0',glow:'#c9f5ff'}, gold:{col:'#f2b632',glow:'#ffe9a8'}, silver:{col:'#a9b4bf',glow:'#eef2f5'} };
  const RANKS = [ {min:7000,key:'platinum'}, {min:4500,key:'gold'}, {min:2500,key:'silver'}, {min:0,key:'starter'} ];
  const START = 1000;

  const tr = (k,vars) => { let s = ui(k); if(vars) for(const v in vars) s = s.split('{'+v+'}').join(vars[v]); return s; };
  const fmt = n => Math.round(n).toLocaleString('en-IN');
  const tierOf = id => TIER[DIFF[id]||(window.GAME_DIFF||{})[id]||'M'];
  const medalFor = misses => misses===0 ? 'platinum' : misses<=2 ? 'gold' : 'silver';
  const rankOf = pts => RANKS.find(r => pts >= r.min);
  const star = (m, size=18) => m==='starter' ? '<span style="font-size:'+size+'px">🔰</span>'
    : '<span class="mstar" style="font-size:'+size+'px;color:'+MEDAL[m].col+';text-shadow:0 0 6px '+MEDAL[m].glow+'">★</span>';

  /* ---------- profile storage ---------- */
  const blank = nick => ({ nick, points:START, wins:0, misses:0, earned:0, lost:0, games:{} });
  let store = { active:null, list:{} };
  try { store = JSON.parse(localStorage.getItem('pa_players')) || store; } catch(e){}
  const saveLocal = () => { try { localStorage.setItem('pa_players', JSON.stringify(store)); } catch(e){} };
  let mode = 'local', online = { db:null, id:null, ref:null }, board = [], P = store.active ? store.list[store.active] : null;
  const cur = { game:null, misses:0, lastMiss:0 };

  let saveT = null, saving = false, dirty = false;
  function persist(){
    if(mode==='local'){ if(store.active) store.list[store.active]=P; saveLocal(); refreshBoardLocal(); return; }
    dirty = true; clearTimeout(saveT); saveT = setTimeout(flush, 700);
  }
  async function flush(){
    if(saving || !dirty || !online.ref || !P) return; saving = true; dirty = false;
    try { await online.ref.set({ ...P, ts: Date.now() }); }
    catch(e){ if(e && e.code==='invalid_argument'){ goLocal(); } }
    saving = false; if(dirty) flush();
  }
  function goLocal(){ mode='local'; if(!store.active){ const id='p'+Date.now(); store.list[id]=P||blank('Player'); store.active=id; } P=store.list[store.active]; saveLocal(); refreshBoardLocal(); render(); }

  /* ---------- leaderboard maths ---------- */
  const better = (a,b) => (b.points-a.points) || (a.misses-b.misses) || (b.wins-a.wins);
  function standings(){
    const all = board.slice().sort(better);
    const meIdx = all.findIndex(x => x._me);
    const n = all.length, below = meIdx<0 ? 0 : all.filter(x => better(all[meIdx], x) < 0).length;
    const pct = n<=1 ? 100 : Math.round(100*below/(n-1));
    return { all, rank: meIdx+1, n, pct };
  }
  function refreshBoardLocal(){
    board = Object.entries(store.list).map(([id,p]) => ({ ...p, _me: id===store.active }));
    render();
  }

  /* ---------- online (shared database) ---------- */
  async function connect(){
    if(!window.claude || !claude.use) return;
    try {
      const [db,user] = await Promise.all([claude.use('db'), claude.use('user')]);
      if(!db || !user) return;
      const id = await user.id(); if(!id) return;
      online = { db, id, ref: db.doc('players/'+id) };
      const snap = await online.ref.get();
      if(snap.exists){ P = { ...blank('Player'), ...snap.data() }; if(document.getElementById('nickIn')) closeBoard(); }
      else { P = P ? { ...P } : null; }
      mode = 'online';
      if(P){ dirty = true; flush(); } else askName();
      db.collection('players').limit(1000).onSnapshot(qs => {
        board = qs.docs.map(d => ({ ...d.data(), _me: d.id===id }));
        if(P && !board.some(x=>x._me)) board.push({ ...P, _me:true });
        render();
      }, () => {});
      render();
    } catch(e){ /* stay local */ }
  }

  /* ---------- gameplay hooks ---------- */
  const practice = id => !!(P && P.games[id] && P.games[id].medal);
  function enterGame(g){ cur.game=g.id; cur.misses=0; cur.lastMiss=0; renderBar(); }
  function miss(id){
    if(!P || id!==cur.game) return; const now=Date.now(); if(now-cur.lastMiss<900) return; cur.lastMiss=now;
    cur.misses++;
    if(practice(id)) { floatTxt('±0','#6b6280'); renderBar(); return; }
    const pen = tierOf(id).pen, take = Math.min(pen, P.points);
    P.points -= take; P.lost += take; P.misses++;
    floatTxt('−'+pen,'#c0392b'); persist(); renderBar();
  }
  function win(id){
    if(!P) return null;
    const t = tierOf(id), medal = medalFor(cur.misses);
    if(practice(id)){ const order=['silver','gold','platinum']; if(order.indexOf(medal)>order.indexOf(P.games[id].medal)){ P.games[id].medal=medal; persist(); } return { practice:true, medal, misses:cur.misses, best:P.games[id].medal }; }
    const bonus = cur.misses===0 ? Math.round(t.reward*FIRST_TRY_BONUS) : 0, gain = t.reward + bonus;
    P.points += gain; P.earned += gain; P.wins++;
    P.games[id] = { medal, misses:cur.misses, earned:gain };
    floatTxt('+'+gain,'#2f8f6b'); persist(); renderBar();
    return { practice:false, medal, misses:cur.misses, gain, bonus, reward:t.reward, lostHere:cur.misses*t.pen };
  }

  /* ---------- practice questions (Study corner) ---------- */
  const QUIZ_REWARD = [20, 30, 50];          // easy → hard question
  const QUIZ_PEN = 10;                       // every wrong answer
  const qrec = (id,qi) => { P.quiz = P.quiz || {}; P.quiz[id] = P.quiz[id] || {}; return P.quiz[id][qi] = P.quiz[id][qi] || {}; };
  function quizState(id,qi){ if(!P||!P.quiz||!P.quiz[id]||!P.quiz[id][qi]) return {}; return P.quiz[id][qi]; }
  function quizPeek(id,qi){ if(!P) return; const r=qrec(id,qi); if(r.solved||r.peek) return; r.peek=1; persist(); }
  function quizAnswer(id,qi,correct,reward,pen){
    if(!P) return null; const r=qrec(id,qi); const PEN=pen!=null?pen:QUIZ_PEN;
    if(r.solved) return { locked:true };
    if(correct){ const gain = r.peek ? 0 : (reward!=null?reward:(QUIZ_REWARD[qi]||20)); r.solved=1; r.got=gain; P.points+=gain; P.earned+=gain; persist(); renderBar(); render(); return { ok:true, gain, peeked:!!r.peek }; }
    const take=Math.min(PEN,P.points); r.wrong=(r.wrong||0)+1; P.points-=take; P.lost+=take; persist(); renderBar(); render(); return { ok:false, loss:PEN };
  }

  /* ---------- classroom identity ---------- */
  function sid(){ if(!P) return null; if(!P.sid){ P.sid='s'+Date.now().toString(36)+Math.random().toString(36).slice(2,8); persist(); } return P.sid; }
  function myClasses(){ return (P&&P.classes)||[]; }
  function addClass(code){ if(!P) return; P.classes=P.classes||[]; if(!P.classes.includes(code)){ P.classes.push(code); persist(); } }
  function leaveClass(code){ if(!P||!P.classes) return; P.classes=P.classes.filter(c=>c!==code); persist(); }

  /* ---------- UI ---------- */
  function floatTxt(txt,col){
    const st=document.querySelector('.stage'); if(!st) return;
    const el=document.createElement('div'); el.className='floatpts'; el.textContent=txt; el.style.color=col;
    st.appendChild(el); setTimeout(()=>el.remove(),1600);
  }
  function renderBar(){
    const bar=document.getElementById('scoreBar'); if(!bar || !cur.game || !P) return;
    const t=tierOf(cur.game), pr=practice(cur.game);
    bar.innerHTML =
      '<span class="sb-pts">💰 <b>'+fmt(P.points)+'</b> '+ui('pts')+'</span>'+
      '<span class="sb-diff" style="background:'+t.col+'">'+ui(t.key)+'</span>'+
      (pr ? '<span class="sb-note">'+star(P.games[cur.game].medal,16)+' '+ui('practice')+'</span>'
          : '<span class="sb-note">⚠️ '+ui('thinkFirst')+' <b style="color:#c0392b">−'+t.pen+'</b> · 🏆 <b style="color:#2f8f6b">+'+t.reward+'</b> '+ui('winReward')+' (+50% '+ (ui('firstTry')) +')</span>')+
      (cur.misses ? '<span class="sb-miss">✗ '+cur.misses+'</span>' : '');
  }
  function playerCard(){
    const box=document.getElementById('total'); if(!box) return;
    if(!P){ box.innerHTML='<button class="pc-btn" data-sa="askName">'+ui('start')+'</button>'; return; }
    const r=rankOf(P.points), s=standings(), next=RANKS.slice().reverse().find(x=>x.min>P.points);
    box.innerHTML =
      '<div class="pc-top">'+star(r.key,26)+'<div><div class="pc-nick"></div><div class="pc-tier">'+ui(r.key==='starter'?'m_starter':'m_'+r.key)+'</div></div>'+
      '<div class="pc-pts">'+fmt(P.points)+'<small> '+ui('pts')+'</small></div></div>'+
      (next ? '<div class="xp"><i style="width:'+Math.max(3,Math.min(100,100*(P.points-r.min)/(next.min-r.min)))+'%"></i></div>' : '')+'<div class="pc-sub">'+(s.n>1 ? '📊 '+tr('percentile',{p:s.pct,n:s.n})+' · #'+s.rank : '')+
      (next ? '<br>⬆ '+tr('tierNext',{x:fmt(next.min-P.points),m:ui('m_'+next.key)}) : '')+'</div>'+
      '<div class="pc-btns"><button class="pc-btn" data-sa="showBoard">'+ui('leaderboard')+'</button>'+
      (mode==='local' ? '<button class="pc-btn sec" data-sa="switchPlayer">'+ui('switchP')+'</button>' : '')+'</div>';
    box.querySelector('.pc-nick').textContent = P.nick;
  }
  function cardBadge(id){
    const t=tierOf(id), g=P&&P.games[id];
    return '<span class="cb-diff" style="color:'+t.col+'">'+ui(t.key)+' · +'+t.reward+'</span>'+(g ? star(g.medal,22) : '');
  }
  function winBlock(res){
    if(!res) return '';
    if(res.practice) return '<div class="wb">'+star(res.medal,30)+'<div>'+ui('practice')+'</div></div>';
    const r=rankOf(P.points), s=standings();
    return '<div class="wb"><div class="wb-medal">'+star(res.medal,44)+'<div>'+ui('medalGame')+': <b>'+ui('m_'+res.medal)+'</b></div></div>'+
      '<table class="wb-t"><tr><td>🏆 '+ui('earned')+'</td><td style="color:#2f8f6b">+'+res.reward+(res.bonus?' <small>(+'+res.bonus+' '+ui('firstTry')+')</small>':'')+'</td></tr>'+
      '<tr><td>✗ '+ui('misses')+' ('+res.misses+')</td><td style="color:#c0392b">−'+res.lostHere+'</td></tr>'+
      '<tr><td><b>💰 '+ui('total')+'</b></td><td><b>'+fmt(P.points)+'</b> '+star(r.key,16)+'</td></tr></table>'+
      (s.n>1 ? '<div class="wb-pct">📊 '+tr('percentile',{p:s.pct,n:s.n})+'</div>' : '')+'</div>';
  }
  function showBoard(){
    const s=standings(), m=document.getElementById('lbModal');
    const rows=s.all.slice(0,50).map((p,i)=>{ const r=rankOf(p.points||0); return '<tr class="'+(p._me?'me':'')+'"><td>'+(i+1)+'</td><td class="nk"></td><td>'+star(r.key,16)+'</td><td><b>'+fmt(p.points||0)+'</b></td><td>'+(p.wins||0)+'</td><td>'+(p.misses||0)+'</td></tr>'; }).join('');
    m.querySelector('.lb-card').innerHTML='<h2>'+ui('leaderboard')+'</h2><div class="lb-note">'+(mode==='online'?ui('onlineNote'):ui('localNote'))+(s.n?' · '+s.n+' '+ui('player'):'')+'</div>'+
      '<div class="lb-legend">'+star('platinum',16)+' '+ui('m_platinum')+' 7,000+ &nbsp; '+star('gold',16)+' '+ui('m_gold')+' 4,500+ &nbsp; '+star('silver',16)+' '+ui('m_silver')+' 2,500+</div>'+
      '<table class="lb-t"><tr><th>'+ui('rank')+'</th><th>'+ui('player')+'</th><th></th><th>'+ui('points')+'</th><th>'+ui('wins')+'</th><th>'+ui('misses')+'</th></tr>'+rows+'</table>'+
      (s.n>1 && s.rank ? '<div class="wb-pct">📊 '+tr('percentile',{p:s.pct,n:s.n})+'</div>' : '')+
      '<div class="cbtns"><button class="cbtn g" data-sa="closeBoard">'+ui('close')+'</button></div>';
    const nks=m.querySelectorAll('.nk'); s.all.slice(0,50).forEach((p,i)=>{ nks[i].textContent=String(p.nick||'Player').slice(0,24); });
    m.classList.add('show');
  }
  const closeBoard = () => document.getElementById('lbModal').classList.remove('show');
  function askName(isNew){
    const m=document.getElementById('lbModal');
    m.querySelector('.lb-card').innerHTML='<h2>👋 '+ui('yourName')+'</h2><input id="nickIn" maxlength="24" placeholder="'+ui('namePh')+'" class="nick-in"><div class="lb-note">💰 1,000 '+ui('points')+'</div><div class="cbtns"><button class="cbtn p" id="nickGo">'+ui('start')+'</button></div>';
    m.classList.add('show'); const inp=m.querySelector('#nickIn'); setTimeout(()=>inp.focus(),50);
    const go=()=>{ const nick=(inp.value||'').trim().slice(0,24)||'Player';
      if(mode==='online'){ P = P && !isNew ? {...P,nick} : blank(nick); persist(); }
      else { const id='p'+Date.now(); store.list[id]=blank(nick); store.active=id; P=store.list[id]; saveLocal(); refreshBoardLocal(); }
      closeBoard(); render(); };
    m.querySelector('#nickGo').onclick=go; inp.onkeydown=e=>{ if(e.key==='Enter') go(); };
  }
  function switchPlayer(){
    const m=document.getElementById('lbModal'), ids=Object.keys(store.list);
    m.querySelector('.lb-card').innerHTML='<h2>'+ui('switchP')+'</h2><div class="pl-list"></div><div class="cbtns"><button class="cbtn p" id="plNew">'+ui('newPlayer')+'</button><button class="cbtn g" data-sa="closeBoard">'+ui('close')+'</button></div>';
    const list=m.querySelector('.pl-list');
    ids.forEach(id=>{ const p=store.list[id], b=document.createElement('button'); b.className='pl-item'+(id===store.active?' me':'');
      b.innerHTML=star(rankOf(p.points).key,18)+' <span></span> <b>'+fmt(p.points)+'</b>'; b.querySelector('span').textContent=p.nick;
      b.onclick=()=>{ store.active=id; P=store.list[id]; saveLocal(); refreshBoardLocal(); closeBoard(); render(); }; list.appendChild(b); });
    m.querySelector('#plNew').onclick=()=>askName(true);
    m.classList.add('show');
  }
  let renderHook=null;
  let studyP=null;
  function render(){ if(P!==studyP){ studyP=P; try{ if(window.Study) Study.refresh(); }catch(e){} } playerCard(); renderBar(); if(renderHook) renderHook(); }

  function boot(onRender){
    renderHook=onRender;
    if(store.active && store.list[store.active]) { P=store.list[store.active]; refreshBoardLocal(); }
    connect();
    setTimeout(()=>{ if(!P) askName(); }, mode==='online'?0:600);
    render();
  }
  return { boot, enterGame, miss, win, cardBadge, winBlock, showBoard, closeBoard, askName, switchPlayer, render, renderBar,
           get profile(){ return P; }, sid, myClasses, addClass, leaveClass, quizState, quizPeek, quizAnswer, QUIZ_REWARD, QUIZ_PEN, get mode(){ return mode; }, standings, TIER, DIFF };
})();
// buttons built as HTML use data-sa="method" (no inline onclick, so the page's security policy can block inline scripts)
document.addEventListener('click',e=>{ const b=e.target.closest&&e.target.closest('[data-sa]'); if(b&&window.Score&&typeof Score[b.dataset.sa]==='function') Score[b.dataset.sa](); });
