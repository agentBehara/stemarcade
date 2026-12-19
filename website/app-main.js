(() => {
  const $ = id => document.getElementById(id);
  const cv = $('cv'), ctx = cv.getContext('2d');
  let progress = {};
  try { progress = JSON.parse(localStorage.getItem('pa_progress')||'{}'); } catch(e){}
  const save = () => { try{ localStorage.setItem('pa_progress', JSON.stringify(progress)); }catch(e){} };

  function starStr(n){ return '★'.repeat(n)+'<span class="off">'+'★'.repeat(3-n)+'</span>'; }

  let SUBJ='phy'; try{ SUBJ=localStorage.getItem('pa_subject')||'phy'; }catch(e){}
  if(SUBJ!=='career'&&!SUBJECTS.some(x=>x.id===SUBJ&&!x.soon)) SUBJ='phy';
  const LU=k=>{ const U=window.LAWS_UI||{}; return (U[LANG]&&U[LANG][k])||(U.en&&U.en[k])||k; };
  const setSubj=id=>{ SUBJ=id; try{ localStorage.setItem('pa_subject',id); }catch(e){} applyStatic(); };
  const ART=window.ART||{}, esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  let crBack=false; const crRestore=()=>{ if(crBack&&!cur){ crBack=false; SUBJ='career'; try{ localStorage.setItem('pa_subject','career'); }catch(e){} applyStatic(); } };
  function renderHome(){
    crRestore();
    const box=$('cats'); box.innerHTML='';
    const tabs=document.createElement('div'); tabs.className='subj-tabs'; tabs.setAttribute('role','tablist');
    SUBJECTS.forEach(x=>{ const b=document.createElement('button'); b.className='subj-tab'+(x.id===SUBJ?' on':'')+(x.soon?' soon':''); b.setAttribute('role','tab'); b.setAttribute('aria-selected',x.id===SUBJ);
      b.innerHTML=x.icon+' '+subjName(x)+(x.soon?' <small>'+ui('soon')+'</small>':''); if(x.soon) b.disabled=true; else b.onclick=()=>{ setSubj(x.id); renderHome(); }; tabs.appendChild(b);
      if(x.id==='real'&&window.LAWS_UI){ const t=document.createElement('a'); t.className='subj-tab test-tab'; t.href='drill.html'; t.textContent='📝 '+LU('test'); tabs.appendChild(t); } });
    if(window.CAREER){ const b=document.createElement('button'); b.className='subj-tab cr-tab'+(SUBJ==='career'?' on':''); b.setAttribute('role','tab'); b.setAttribute('aria-selected',SUBJ==='career'); b.innerHTML='🚀 '+CAREER.u('tab'); b.onclick=()=>{ if(SUBJ==='career') CAREER.close(); setSubj('career'); renderHome(); }; tabs.appendChild(b); }
    { const LT={en:'Learn',es:'Aprende',hi:'सीखें',te:'నేర్చుకో',ta:'கற்றுக்கொள்',gu:'શીખો',kn:'ಕಲಿಯಿರಿ',ml:'പഠിക്കാം'}; const t=document.createElement('a'); t.className='subj-tab test-tab learn-tab'; t.href='teach.html'; t.title='Teacher Board'; t.textContent='📚 '+(LT[LANG]||LT.en); tabs.appendChild(t); }
    box.appendChild(tabs); { const on=tabs.querySelector('.subj-tab.on'); if(on&&tabs.scrollWidth>tabs.clientWidth) tabs.scrollLeft=on.offsetLeft-tabs.offsetLeft-16; }
    if(SUBJ==='career'&&window.CAREER){ box.classList.remove('folding','searching'); const LV0=window.LEVELS, done0=(Score.profile&&Score.profile.games)||{};
      CAREER.render(box,{done:done0,rerender:renderHome,card:g=>{ const b=document.createElement('button'); b.className='gcard'+(ART[g.id]?' has-art':'')+(done0[g.id]?' won':''); const T=gtr(g);
        b.innerHTML='<div class="art">'+(ART[g.id]?'<img loading="lazy" alt="" src="art/'+ART[g.id]+'">':'')+'<span class="ic">'+g.icon+'</span></div><div class="st">'+Score.cardBadge(g.id)+'</div>'+(LV0?LV0.tag(g):'')+'<div class="gbody"><div class="t">'+(T.t||g.title)+'</div><div class="l">'+(T.l||g.law)+'</div></div>';
        b.onclick=()=>{ crBack=true; openGame(g.id); }; return b; }});
      return; }
    const LV=window.LEVELS, vis=g=>!LV||LV.show(g); box._lv=null;
    const cats=CATS.filter(c=>c.sub===SUBJ&&GAMES.some(g=>g.cat===c.id&&vis(g))), nAll=GAMES.filter(g=>subjectOf(g)===SUBJ).length, done=(Score.profile&&Score.profile.games)||{};
    // search + continue
    const tools=document.createElement('div'); tools.className='home-tools';
    tools.innerHTML='<label class="hsearch"><span aria-hidden="true">🔎</span><input type="search" id="gSearch" autocomplete="off" placeholder="'+esc(ui('search').replace('{n}',nAll))+'" aria-label="'+esc(ui('search').replace('{n}',nAll))+'"></label>';
    let last=null; try{ last=GAMES.find(g=>g.id===localStorage.getItem('pa_last')); }catch(e){}
    if(last&&subjectOf(last)===SUBJ){ const c=document.createElement('button'); c.className='hcont'; c.innerHTML='▶ '+ui('cont')+' <b>'+last.icon+' '+esc(gtr(last).t||last.title)+'</b>'; c.onclick=()=>openGame(last.id); tools.appendChild(c); }
    box.appendChild(tools);
    const lawbox=document.createElement('div'); lawbox.className='lawbox'; lawbox.hidden=true; box.appendChild(lawbox);
    const subIcon=g=>((SUBJECTS.find(x=>x.id===subjectOf(g))||{}).icon||'');
    const lawRow=L=>{ const gs=L.g.map(id=>GAMES.find(x=>x.id===id)).filter(Boolean); if(!gs.length) return null;
      const row=document.createElement('div'); row.className='lawrow'; const h=document.createElement('div'); h.className='lawn'; h.textContent=L.n; row.appendChild(h);
      const list=document.createElement('div'); list.className='lawgs';
      gs.forEach(g=>{ const b=document.createElement('button'); b.className='lawg'+(done[g.id]?' won':''); b.textContent=subIcon(g)+' '+g.icon+' '+(gtr(g).t||g.title); b.title=gtr(g).l||g.law; b.onclick=()=>openGame(g.id); list.appendChild(b); });
      row.appendChild(list); return row; };
    const showLaws=(laws,title,az)=>{ lawbox.innerHTML=''; if(!laws.length){ lawbox.hidden=true; return; }
      const hd=document.createElement('div'); hd.className='lawhd'; hd.textContent='📜 '+title+' · '+laws.length; lawbox.appendChild(hd);
      if(az){ SUBJECTS.concat([{id:'bio',icon:'🧬',name:'Biology'}]).filter((x,i,a)=>a.findIndex(y=>y.id===x.id)===i).forEach(sj=>{ const ls=laws.filter(L=>L.s===sj.id); if(!ls.length) return;
          const sh=document.createElement('div'); sh.className='lawsub'; sh.textContent=sj.icon+' '+subjName(sj); lawbox.appendChild(sh); ls.forEach(L=>{ const r=lawRow(L); if(r) lawbox.appendChild(r); }); }); }
      else laws.slice(0,8).forEach(L=>{ const r=lawRow(L); if(r) lawbox.appendChild(r); });
      lawbox.hidden=false; };
    if(window.LAWS){ const az=document.createElement('button'); az.className='hall lawaz'; az.textContent=LU('az'); az.setAttribute('aria-expanded','false');
      az.onclick=()=>{ const open=az.getAttribute('aria-expanded')==='true'; if(open){ az.setAttribute('aria-expanded','false'); az.textContent=LU('az'); showLaws([],''); return; }
        tools.querySelector('input').value=''; tools.querySelector('input').dispatchEvent(new Event('input'));
        az.setAttribute('aria-expanded','true'); az.textContent='✕ '+LU('close'); showLaws(LAWS.slice().sort((a,b)=>a.n.localeCompare(b.n)),LU('laws'),true); lawbox.scrollIntoView({behavior:'smooth',block:'start'}); };
      tools.appendChild(az); box._az=az; }
    if(LV){ box.appendChild(LV.bar(()=>renderHome())); LV.sortCats(cats,c=>GAMES.filter(g=>g.cat===c.id&&vis(g))); }
    // jump bar
    const jump=document.createElement('nav'); jump.className='jump';   // kept off the page: sections now fold instead
    const fold=cats.length>3; let openSet=null; try{ openSet=JSON.parse(sessionStorage.getItem('pa_open_'+SUBJ)||'null'); }catch(e){}
    if(!Array.isArray(openSet)) openSet=[(last&&subjectOf(last)===SUBJ&&last.cat)||(cats[0]&&cats[0].id)];
    const saveOpen=()=>{ try{ sessionStorage.setItem('pa_open_'+SUBJ,JSON.stringify([...box.querySelectorAll('.catsec:not(.closed)')].map(x=>x.id.slice(4)))); }catch(e){} };
    box._lab=null; if(fold){ box.classList.add('folding'); const all=document.createElement('button'); all.className='hall'; const lab=()=>{ all.textContent=box.querySelector('.catsec.closed')?ui('showAll'):ui('hideAll'); }; all.onclick=()=>{ const open=!!box.querySelector('.catsec.closed'); box.querySelectorAll('.catsec').forEach(x=>x.classList.toggle('closed',!open)); lab(); saveOpen(); }; tools.appendChild(all); box._lab=lab; } else box.classList.remove('folding');
    const qOf=g=>{ const c=CATS.find(x=>x.id===g.cat)||{}; const cn=(ui('cats')||{})[g.cat]||[c.name||'']; const T=gtr(g);
      return ' '+(window.lawNorm?lawNorm:(x=>x.toLowerCase()))((T.t||g.title)+' '+(T.l||g.law)+' '+g.title+' '+g.law+' '+cn[0]+' '+(c.name||'')+(LV?' '+LV.q(g):'')); };
    const mkCard=(g,cn)=>{
        const b=document.createElement('button'); b.className='gcard'+(ART[g.id]?' has-art':'')+(done[g.id]?' won':'');
        const T=gtr(g), t=T.t||g.title, l=T.l||g.law; b._g=g;
        b.innerHTML='<div class="art">'+(ART[g.id]?'<img loading="lazy" alt="" src="art/'+ART[g.id]+'">':'')+'<span class="ic">'+g.icon+'</span></div><div class="st">'+Score.cardBadge(g.id)+'</div>'+(LV?LV.tag(g):'')+'<div class="gbody"><div class="t">'+t+'</div><div class="l">'+l+'</div></div>';
        b.onclick=()=>openGame(g.id); return b; };
    const none=document.createElement('div'); none.className='hnone'; none.textContent=ui('none'); none.hidden=true;
    cats.forEach((c,ci)=>{
      const games=GAMES.filter(g=>g.cat===c.id&&vis(g)); if(!games.length) return; const hue=(190+ci*47)%360;
      if(LV){ LV.sortGames(games); const lv=LV.levelOf(games[0]); if(lv!==box._lv){ box._lv=lv; box.appendChild(LV.head(lv,GAMES.filter(g=>subjectOf(g)===SUBJ&&vis(g)&&LV.levelOf(g)===lv).length,ui('gamesW'))); } }
      const cn=ui('cats')[c.id]||[c.name,c.note]; const nd=games.filter(g=>done[g.id]).length;
      const sec=document.createElement('section'); sec.className='catsec'; sec.id='cat-'+c.id; sec.style.setProperty('--h',hue);
      const h=document.createElement(fold?'button':'div'); h.className='cat'; if(fold){ h.classList.add('fold'); if(!openSet.includes(c.id)) sec.classList.add('closed'); h.setAttribute('aria-expanded',!sec.classList.contains('closed')); h.onclick=()=>{ sec.classList.toggle('closed'); h.setAttribute('aria-expanded',!sec.classList.contains('closed')); box._lab&&box._lab(); saveOpen(); }; } h.innerHTML='<span class="cat-ic">'+c.icon+'</span> '+cn[0]+' <small>'+cn[1]+'</small><span class="cat-n'+(nd===games.length?' all':'')+'">'+(nd?'✓ '+nd+' / ':'')+games.length+(nd?'':' '+ui('gamesW'))+'</span>'+(fold?'<span class="chev" aria-hidden="true">▾</span>':''); sec.appendChild(h);
      const j=document.createElement('button'); j.className='jchip'; j.style.setProperty('--h',hue); j.innerHTML=c.icon+' '+cn[0]; j.onclick=()=>sec.scrollIntoView({behavior:'smooth',block:'start'}); jump.appendChild(j);
      const grid=document.createElement('div'); grid.className='grid';
      games.forEach(g=>grid.appendChild(mkCard(g,cn)));
      sec.appendChild(grid); box.appendChild(sec);
    });
    const other=document.createElement('div'); other.className='hother'; other.hidden=true; box.appendChild(other);
    const otherG=GAMES.filter(g=>subjectOf(g)!==SUBJ&&vis(g)&&!(SUBJECTS.find(x=>x.id===subjectOf(g))||{}).soon);
    const showOther=(w,has)=>{ other.innerHTML=''; if(!w.length){ other.hidden=true; return 0; }
      const ws=(q,x)=>q.includes(' '+x)||(x.length>3&&x.endsWith('s')&&q.includes(' '+x.slice(0,-1)));
      const hit=otherG.map(g=>({g,q:qOf(g),cn:(ui('cats')||{})[g.cat]||[(CATS.find(x=>x.id===g.cat)||{}).name||'','']})).filter(o=>w.every(x=>has(o.q,x))).map(o=>[w.every(x=>ws(o.q,x))?0:1,o]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]); if(!hit.length){ other.hidden=true; return 0; }
      const hd=document.createElement('div'); hd.className='hother-hd'; hd.textContent='🔎 '+LU('other')+' · '+hit.length; other.appendChild(hd);
      SUBJECTS.forEach(sj=>{ const hs=hit.filter(o=>subjectOf(o.g)===sj.id); if(!hs.length) return;
        const sh=document.createElement('h3'); sh.className='hother-sub'; sh.textContent=sj.icon+' '+subjName(sj)+' · '+hs.length; other.appendChild(sh);
        const grid=document.createElement('div'); grid.className='grid'; hs.forEach(o=>grid.appendChild(mkCard(o.g,o.cn))); other.appendChild(grid); });
      other.hidden=false; return hit.length; };
    box.appendChild(none); if(!cats.length) none.hidden=false; if(box._lab) box._lab();
    const inp=tools.querySelector('input');
    inp.addEventListener('input',()=>{ const raw=inp.value.trim(); const w=(window.lawNorm?lawNorm(raw):raw.toLowerCase()).split(' ').filter(x=>x&&!(window.LAW_STOP&&LAW_STOP.has(x)&&raw.split(/\s+/).length>1)); let any=false;
      const has=(q,x)=>q.includes(x)||(x.length>3&&x.endsWith('s')&&q.includes(x.slice(0,-1)));
      box.querySelectorAll('.catsec').forEach(sec=>{ let n=0; sec.querySelectorAll('.gcard').forEach(b=>{ const q=qOf(b._g); const ok=w.every(x=>has(q,x)); b.hidden=!ok; if(ok) n++; }); sec.hidden=!n; if(n) any=true; });
      let laws=[]; if(raw&&window.findLaws){ laws=findLaws(raw); if(box._az){ box._az.setAttribute('aria-expanded','false'); box._az.textContent=LU('az'); } showLaws(laws,LU('laws'),false); } else if(!box._az||box._az.getAttribute('aria-expanded')!=='true') showLaws([],'');
      const nOther=showOther(w,has); none.hidden=any||laws.length>0||nOther>0; box.classList.toggle('searching',!!w.length); });
    let top=$('toTop'); if(!top){ top=document.createElement('button'); top.id='toTop'; top.textContent='↑'; top.setAttribute('aria-label','Back to top'); top.onclick=()=>window.scrollTo({top:0,behavior:'smooth'}); document.body.appendChild(top);
      window.addEventListener('scroll',()=>top.classList.toggle('show',window.scrollY>700&&$('home').style.display!=='none'),{passive:true}); }
  }

  let cur=null, s=null, toastT=null;
  window.PA_state=()=>({g:cur,s});

  function makeState(g){
    const st={ p:{}, held:{}, data:{}, attempts:0, done:false, t:0 };
    st.say = h => { const T=gtr(g); $('tip').innerHTML=(h===g.hint&&T.h)?T.h:(window.TL?TL(h):h); };
    st.readout = h => { if(st._ro!==h){ st._ro=h; $('readout').innerHTML=h; } };
    st.toast = (msg,good) => { const t=$('toast'); t.textContent=window.TL?TL(msg):msg; t.style.textShadow='0 3px 0 '+(good?'#2f8f6b':'#c0392b')+', 0 0 18px rgba(0,0,0,.45)'; t.classList.add('show'); Music.sfx(good?'good':good===null?'click':'fail'); if(good===false||good===undefined) Score.miss(g.id); Theme.onToast(good===undefined?false:good); try{ CRS.onToast(g,msg,good); }catch(e){} try{ Mastery.onToast(g,good); }catch(e){} clearTimeout(toastT); toastT=setTimeout(()=>t.classList.remove('show'),1500); };
    st.attempt = () => { st.attempts++; try{ CRS.onAttempt(g,st); }catch(e){} };
    st.miss = () => Score.miss(g.id);
    st.show = (id,vis) => { document.querySelectorAll('[data-id="'+id+'"]').forEach(el=>el.classList.toggle('hidden',!vis)); };
    st.setVal = (id,v) => { const el=$('ctl_'+id); if(el){ el.value=v; el.dispatchEvent(new Event('input')); } };
    st.win = (stars) => {
      if(st.done) return; st.done=true;
      const res=Score.win(g.id); setTimeout(()=>Music.sfx('win'),500); Theme.onWin(); try{ CRS.onWin(g,st); }catch(e){}
      setTimeout(()=>{ if(cur===g && s===st) showWin(g,res); },900);
    };
    return st;
  }

  function openGame(id, fromHash){
    const g=GAMES.find(x=>x.id===id); if(!g || Timer.isLocked()) return;
    if(!Timer.ready()){ Timer.requireSetup(id); return; }
    if(subjectOf(g)!==SUBJ){ SUBJ=subjectOf(g); try{ localStorage.setItem('pa_subject',SUBJ); }catch(e){} applyStatic(); }
    cur=g; try{ localStorage.setItem('pa_last',g.id); }catch(e){} s=makeState(g); clearTimeout(toastT); $('toast').classList.remove('show');
    $('home').style.display='none'; $('game').style.display='block'; $('assignView').style.display='none'; $('teacherView').style.display='none';
    const T=gtr(g); $('gTitle').textContent=g.icon+' '+(T.t||g.title); { let ch=g.chapter; try{ const cn=LANG!=='en'&&I18N[LANG].ui.cats&&I18N[LANG].ui.cats[g.cat]; if(cn&&cn[0]) ch=cn[0]; }catch(e){} $('gLaw').textContent=(T.l||g.law)+' · '+ch; }
    $('gMission').innerHTML=T.m||(window.TL?TL(g.mission):g.mission); $('tip').innerHTML=T.h||(window.TL?TL(g.hint):g.hint); $('modal').classList.remove('show'); $('readout').innerHTML='';
    $('gTut').innerHTML=Tutorials.html(g.id); $('gUses').innerHTML=(ART[g.id]?'<img class="uses-art" alt="" src="art/'+ART[g.id]+'">':'')+usesHTML(g); Study.open(g.id); try{ Practice.strip(g); }catch(e){}
    // controls
    const cbox=$('controls'); cbox.innerHTML='';
    (g.controls||[]).forEach(c=>{
      const d=document.createElement('div'); d.className='ctl'; d.dataset.id=c.id;
      const opts=(T.o&&T.o[c.id])||c.options, unit=(T.u&&T.u[c.id])||c.unit||''; const fmt = v => opts ? (window.TL?TL(opts[v]):opts[v]) : (U.f(v, c.dec!=null?c.dec:(String(c.step).split('.')[1]||'').length)+unit);
      d.innerHTML='<label><span>'+((T.c&&T.c[c.id])||(window.TL?TL(c.label):c.label))+'</span><span class="val" id="val_'+c.id+'"></span></label>'+(opts?'<div class="optrow" role="radiogroup"></div>':'')+'<div class="ctl-row"><input type="range" id="ctl_'+c.id+'" min="'+(c.options?0:c.min)+'" max="'+(c.options?c.options.length-1:c.max)+'" step="'+(c.options?1:c.step)+'" value="'+c.value+'">'+(opts?'':'<input type="number" class="num" id="num_'+c.id+'" inputmode="decimal" step="any" aria-label="'+esc((T.c&&T.c[c.id])||(window.TL?TL(c.label):c.label))+'">')+'</div>';
      if(opts) d.classList.add('has-opts');
      cbox.appendChild(d);
      const inp=d.querySelector('input[type=range]'), num=d.querySelector('.num'), row=d.querySelector('.optrow');
      if(row) opts.forEach((o,i)=>{ const ob=document.createElement('button'); ob.type='button'; ob.className='opt'; ob.setAttribute('role','radio'); ob.textContent=window.TL?TL(o):o; ob.onclick=()=>{ inp.value=i; inp.dispatchEvent(new Event('input')); }; row.appendChild(ob); });
      const upd=()=>{ s.p[c.id]=+inp.value; $('val_'+c.id).textContent=fmt(+inp.value); if(num&&document.activeElement!==num) num.value=inp.value;
        if(row) [...row.children].forEach((ob,i)=>{ ob.classList.toggle('on',i===+inp.value); ob.setAttribute('aria-checked',i===+inp.value); }); };
      if(num){ const push=()=>{ let v=parseFloat(num.value); if(isNaN(v)){ num.value=inp.value; return; } const mn=+inp.min, mx=+inp.max, st=+inp.step||1; v=Math.min(mx,Math.max(mn,v)); v=mn+Math.round((v-mn)/st)*st; inp.value=v; inp.dispatchEvent(new Event('input')); num.value=inp.value; };
        num.addEventListener('change',push); num.addEventListener('keydown',e=>{ e.stopPropagation(); if(e.key==='Enter'){ push(); num.blur(); } }); num.addEventListener('keyup',e=>e.stopPropagation()); }
      inp.addEventListener('input',()=>{ upd(); if(g.change) g.change(s,c.id); });
      upd();
    });
    // buttons
    const bbox=$('buttons'); bbox.innerHTML='';
    (g.buttons||[]).forEach(b=>{
      const el=document.createElement('button'); el.className='gbtn'+(b.hold?' hold':'')+(b.sec?' sec':''); el.textContent=(T.b&&T.b[b.id])||(b.id==='reset'&&LANG!=='en'?ui('reset'):(window.TL?TL(b.label):b.label)); el.dataset.id=b.id;
      if(b.hold){
        const on=e=>{ e.preventDefault(); s.held[b.id]=true; el.classList.add('down'); try{el.setPointerCapture(e.pointerId);}catch(_){} };
        const off=()=>{ s.held[b.id]=false; el.classList.remove('down'); };
        el.addEventListener('pointerdown',on); el.addEventListener('pointerup',off); el.addEventListener('pointercancel',off); el.addEventListener('lostpointercapture',off);
        el.addEventListener('contextmenu',e=>e.preventDefault());
      } else el.onclick=()=>{ Music.sfx('click'); if(g.action) g.action(s,b.id); };
      bbox.appendChild(el);
    });
    Score.enterGame(g);
    g.init(s); try{ Givens.refresh(); }catch(e){} try{ CRS.onOpen(g); }catch(e){}
    if(!fromHash){ try{ history.replaceState(null,'','#'+g.id); }catch(e){ location.hash=g.id; } }
    document.body.classList.add('playing'); $('gMission').parentNode.classList.remove('open');
    window.scrollTo({top:0}); fitPlay(); requestAnimationFrame(fitPlay);
  }

  function goHome(){
    document.body.classList.remove('playing','showtools');
    cur=null; s=null; $('game').style.display='none'; $('assignView').style.display='none'; $('teacherView').style.display='none'; $('home').style.display='block'; try{ CRS.banner(); }catch(e){}
    try{ history.replaceState(null,'',location.pathname+location.search); }catch(e){}
    renderHome();
  }

  /* ---------- fit the play area to the screen ---------- */
  const sideMQ=matchMedia('(orientation:landscape) and (min-width:700px)');
  function fitPlay(){
    const g=$('game'); if(!g || g.style.display==='none') return;
    const pm=$('pmain'), st=g.querySelector('.stage'), ps=$('pside'), box=g.querySelector('.pstage');
    const vh=window.innerHeight, pad=10, R=960/520;
    st.style.width=''; pm.style.height=''; ps.style.maxHeight='';
    const top=pm.getBoundingClientRect().top+window.scrollY;
    // the play area should start at the top of the screen: scroll the page so the top bar is visible
    if(sideMQ.matches){
      const availH=Math.max(220, vh-(top-window.scrollY)-pad);
      const bw=box.clientWidth, chrome=st.offsetWidth-st.clientWidth+6;
      const w=Math.min(bw, (availH-chrome)*R+chrome);
      st.style.width=Math.floor(w)+'px';
      ps.style.maxHeight=Math.max(200,availH)+'px';
    } else {
      // portrait: give the canvas whatever height is left after controls + buttons (the mission now sits above pmain)
      const pr=pm.getBoundingClientRect();
      const used=['#controls','#buttons'].reduce((a,q)=>{const e=g.querySelector(q); return a+(e&&e.offsetHeight?e.offsetHeight+10:0);},0);
      const availH=vh-(pr.top)-used-pad;
      const bw=box.clientWidth, chrome=st.offsetWidth-st.clientWidth+6;
      let w=Math.min(bw,(availH-chrome)*R+chrome);
      w=Math.max(w, Math.min(bw, 300));        // never shrink below a playable size
      st.style.width=Math.floor(w)+'px';
    }
  }
  let fitT; const fitSoon=()=>{ clearTimeout(fitT); fitT=setTimeout(fitPlay,60); };
  addEventListener('resize',fitSoon); addEventListener('orientationchange',()=>setTimeout(fitPlay,250));
  if(window.ResizeObserver){ new ResizeObserver(fitSoon).observe($('controls')); }
  window.fitPlay=fitPlay;
  $('gMission').onclick=()=>{ $('gMission').parentNode.classList.toggle('open'); fitSoon(); };
  $('plLearn').onclick=()=>{ const t=$('gTut'); if(t) t.scrollIntoView({behavior:'smooth',block:'start'}); };
  $('plGear').onclick=()=>{ document.body.classList.toggle('showtools'); fitSoon(); };
  const fsEl=document.documentElement;
  if(!(fsEl.requestFullscreen||fsEl.webkitRequestFullscreen)) $('plFull').style.display='none';
  $('plFull').onclick=()=>{ try{
      if(document.fullscreenElement||document.webkitFullscreenElement){ (document.exitFullscreen||document.webkitExitFullscreen).call(document); }
      else { const r=(fsEl.requestFullscreen||fsEl.webkitRequestFullscreen).call(fsEl); if(r&&r.then) r.then(()=>{ try{ screen.orientation.lock('landscape').catch(()=>{}); }catch(e){} }).catch(()=>{}); }
    }catch(e){} };
  document.addEventListener('fullscreenchange',()=>setTimeout(fitPlay,150));
  $('backBtn').onclick=()=>{ if(window.CRS && CRS.inGame()){ cur=null; s=null; CRS.back(); } else goHome(); };
  $('crHubBtn').onclick=()=>CRS.openHub();

  function showWin(g,res){
    const idx=GAMES.indexOf(g), next=GAMES.slice(idx+1).find(x=>subjectOf(x)===subjectOf(g));
    $('cardBody').innerHTML=
      Score.winBlock(res)+
      '<h2>'+ui('done')+'</h2>'+
      '<div class="learned"><div class="h">'+ui('disc')+' '+(gtr(g).l||g.law)+'</div>'+(gtr(g).d||g.learned)+
      '<div class="formula">'+g.formula+'</div><div class="chapter">📘 '+g.chapter+'</div>'+(usesHTML(g)?'<div class="uses">'+usesHTML(g)+'</div>':'')+Tutorials.html(g.id,true)+'</div>'+
      (window.Practice?'<div class="cbtns prc-wins">'+Practice.winHTML(g)+'</div>':'')+'<div class="cbtns"><button class="cbtn g" id="cAgain">'+ui('replay')+'</button><button class="cbtn g" id="cHome">'+ui('allg')+'</button>'+(next?'<button class="cbtn p" id="cNext">'+ui('next')+' '+next.icon+' '+(gtr(next).t||next.title)+' →</button>':'')+'</div>';
    $('modal').classList.add('show');
    $('cAgain').onclick=()=>openGame(g.id); $('cHome').onclick=goHome;
    if(next) $('cNext').onclick=()=>openGame(next.id); try{ Practice.wireWin(); }catch(e){}
  }

  // smoothed copy of the slider values for drawing. Pick-one controls and short whole-number sliders (counts, choices) do not glide,
  // and a new round (different slider range) starts exactly where it is.
  function glideP(s,dt){
    const g=s._glide||(s._glide={}), out=Object.assign({},s.p);
    for(const id in s.p){ const v=s.p[id], inp=document.getElementById('ctl_'+id); if(!inp||typeof v!=='number') continue;
      const box=inp.closest('.ctl'); if(box&&box.classList.contains('has-opts')){ delete g[id]; continue; }
      const mn=+inp.min, mx=+inp.max, st=+inp.step||1, key=mn+'|'+mx+'|'+st; let e=g[id];
      if(!e||e.key!==key||!isFinite(e.x)) e=g[id]={x:v,key};
      if(Number.isInteger(st)&&(mx-mn)/st<=12){ e.x=v; continue; }
      const d=v-e.x; e.x=Math.abs(d)<=st*0.02?v:e.x+d*Math.min(1,dt*11); out[id]=e.x; }
    return out;
  }
  let last=performance.now();
  function loop(now){
    const dt=Math.min(0.05,(now-last)/1000); last=now;
    if(cur && s && !Timer.isLocked()){
      s.t+=dt;
      try{ if(cur.update) cur.update(s,dt); }catch(e){ console.error(e); }
      // the picture glides to a new slider value instead of jumping (only the drawing sees the gliding value;
      // checking the answer and the readout always use the exact value). If a drawing cannot take an in-between value, draw it exactly.
      let drawn=false; const real=s.p;
      try{ s.p=glideP(s,dt); ctx.clearRect(0,0,W,H); cur.draw(ctx,s); drawn=true; }catch(e){} s.p=real;
      try{ if(!drawn){ ctx.clearRect(0,0,W,H); cur.draw(ctx,s); } Theme.post(ctx,dt); }
      catch(e){ console.error(e); }
    }
    requestAnimationFrame(loop);
  }

  function applyStatic(){
    document.documentElement.lang=LANG;
    applyRest();
    if(SUBJ==='career'&&window.CAREER){ $('hTitle').innerHTML='STEM <span>Arcade</span> <small class="room">🚀 '+CAREER.u('tab')+'</small>'; $('hSub').textContent=CAREER.u('intro'); }
  }
  function applyRest(){ const sj=SUBJECTS.find(x=>x.id===SUBJ)||SUBJECTS[0], nG=GAMES.filter(g=>subjectOf(g)===SUBJ).length;
    $('hTitle').innerHTML='STEM <span>Arcade</span> <small class="room">'+sj.icon+' '+(SUBJ==='phy'?ui('title1'):subjName(sj))+'</small>'; $('hSub').textContent=SUBJ==='phy'?ui('sub').replace(/21/g,nG):(SUBJ==='bio'&&window.SUB_BIO?(SUB_BIO[LANG]||SUB_BIO.en):ui(SUBJ==='math'?'subMath':SUBJ==='real'?'subReal':'subChem')).replace(/\{n\}/g,nG);
    $('backBtn').textContent=ui('back'); $('lMission').textContent=ui('mission'); $('lLive').textContent=SUBJ==='bio'&&window.LIVE_BIO?(LIVE_BIO[LANG]||LIVE_BIO.en):SUBJ==='chem'?ui('live2'):SUBJ==='math'?ui('live3'):SUBJ==='real'?ui('live4'):ui('live'); $('lOwl').textContent=ui('owl'); $('musicLbl').textContent=ui('music'); Theme.decorate(); const tb=$('themeBtn'); if(tb) Theme.apply();
  }
  const sel=$('langSel'); LANGS.filter(([c])=>c==='en'||I18N[c]).forEach(([c,n])=>{ const o=document.createElement('option'); o.value=c; o.textContent=n; sel.appendChild(o); });
  if(!I18N[LANG] && LANG!=='en') LANG='en'; sel.value=LANG;
  sel.onchange=()=>{ const l=sel.value; sel.disabled=true; (window.loadLang||((x,f)=>f()))(l,()=>{ sel.disabled=false; LANG=l; try{localStorage.setItem('pa_lang',LANG);}catch(e){} applyStatic(); try{ Givens.refresh(); }catch(e){} Score.render(); try{ CRS.banner(); }catch(e){} if(cur) openGame(cur.id,true); else renderHome(); }); };
  let musicOn=false; try{ musicOn=localStorage.getItem('pa_music')==='1'; }catch(e){}
  const mb=$('musicBtn');
  const setMusic=on=>{ musicOn=on; mb.classList.toggle('on',on); try{localStorage.setItem('pa_music',on?'1':'0');}catch(e){} if(on) Music.start(); else Music.stop(); };
  mb.onclick=()=>{ if(Timer.isLocked()) return; setMusic(!musicOn); };
  const ts=$('trackSel'); ts.value=Music.track; ts.onchange=()=>{ Music.unlock(); Music.setTrack(ts.value); if(!musicOn && !Timer.isLocked()) setMusic(true); };
  // browsers only allow sound after a tap: resume saved preference on first interaction
  const firstTap=()=>{ Music.unlock(); if(musicOn && !Music.playing && !Timer.isLocked()) setMusic(true); document.removeEventListener('pointerdown',firstTap,true); };
  document.addEventListener('pointerdown',firstTap,true);
  mb.classList.toggle('on',false);
  Theme.boot(); Study.init();
  applyStatic();
  Score.boot(()=>{ if(!cur) renderHome(); });
  Timer.boot();
  setTimeout(()=>{ try{ CRS.banner(); }catch(e){} },400);

  function route(){ const id=(location.hash||'').slice(1); if(id==='teacher'){ cur=null; s=null; CRS.show('teacherView'); Teacher.open(); return; } if(id && GAMES.some(g=>g.id===id)) openGame(id,true); else { if($('teacherView').style.display==='block'){ $('teacherView').style.display='none'; $('home').style.display='block'; } renderHome(); try{ CRS.banner(); }catch(e){} } }
  window.addEventListener('hashchange',route);
  window.__arcade={openGame,goHome,get s(){return s;},get cur(){return cur;}};
  route();
  requestAnimationFrame(loop);
})();
