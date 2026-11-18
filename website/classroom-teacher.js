/* Classroom — teacher dashboard: classes & roster, question bank with templates, assignment builder,
   and a monitoring view that shows how each student thinks: attempts, working, hints, time and speed. */
window.Teacher = (() => {
  const $=id=>document.getElementById(id);
  const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const gname=id=>{ const g=GAMES.find(x=>x.id===id); return g?g.icon+' '+g.title:id; };
  const pct=x=>x==null?'—':Math.round(x*100)+'%';
  let tab='monitor', CLS=null, classes=[], AS=[], AID=null, bankCache=[];
  const V=()=>$('teacherView');

  async function open(){ const me=ClassDB.teacher(); if(!me) return signInView(); if(!ClassDB.school()) return schoolGate(); classes=await ClassDB.myClasses();
    if(!CLS||!classes.some(c=>c.code===CLS)) CLS=classes[0]?classes[0].code:null; render(); }
  function signInView(){ const live=ClassDB.mode==='firebase';
    V().innerHTML='<div class="td-sign panel"><h2>🧑‍🏫 Teacher dashboard</h2><p class="td-mode">'+modeBadge()+'</p>'+
      (live?'<p>Sign in with your school Google account to create classes and see your students\' work.</p><button class="gbtn" id="tdGoogle">Sign in with Google</button>'
           :'<p>'+(ClassDB.hasPin()?'Enter your teacher PIN.':'Choose a 4-digit teacher PIN. It keeps students out of this dashboard on a shared device.')+'</p><input id="tdPin" type="password" inputmode="numeric" maxlength="4" placeholder="PIN"> <button class="gbtn" id="tdPinGo">'+(ClassDB.hasPin()?'Open dashboard':'Set PIN & open')+'</button>')+
      '<p class="td-err" id="tdErr"></p><p><a href="#" id="tdBack">← Back to the arcade</a></p></div>';
    $('tdBack').onclick=e=>{ e.preventDefault(); location.hash=''; };
    if(live) $('tdGoogle').onclick=async()=>{ try{ await ClassDB.teacherSignIn(); open(); }catch(e){ $('tdErr').textContent=e.message; } };
    else { const go=async()=>{ try{ await ClassDB.teacherSignIn($('tdPin').value); open(); }catch(e){ $('tdErr').textContent=e.message; } }; $('tdPinGo').onclick=go; $('tdPin').onkeydown=e=>{ if(e.key==='Enter') go(); }; } }
  const modeBadge=()=>ClassDB.mode==='firebase'?'<span class="td-badge live">● Live mode — synced across devices</span>':'<span class="td-badge demo">● Demo mode — data stays on this device (see CLASSROOM-SETUP.md to go live)</span>';

  async function render(){ AS=CLS?await ClassDB.assignments(CLS):[]; if(!AS.some(a=>a.id===AID)) AID=AS[0]?AS[0].id:null;
    const tabs=[['school','🏫 School'],['monitor','📊 Monitor'],['assign','📝 Assignments'],['bank','🧩 Question bank'],['class','👥 Class & students']];
    const sc=ClassDB.school(), schools=ClassDB.mySchools();
    V().innerHTML='<div class="td-top"><div><h1>🧑‍🏫 Teacher dashboard</h1><div class="td-school">🏫 <b>'+esc(sc.name)+'</b> <span class="td-role">'+(sc.role==='admin'?'School admin':'Teacher')+'</span> <span class="td-lock" title="Names, answers, questions and grades are encrypted with your school\'s own key before they are stored">🔐 End-to-end encrypted</span>'+
      (schools.length>1?' <select id="tdSchool">'+schools.map(x=>'<option value="'+x.id+'"'+(x.id===sc.id?' selected':'')+'>'+esc(x.name)+'</option>').join('')+'<option value="+">+ Another school…</option></select>':' <a href="#" id="tdAnother" class="td-small">+ another school</a>')+'</div>'+modeBadge()+'</div><div class="td-actions">'+
      (classes.length?'<select id="tdClass">'+classes.map(c=>'<option value="'+c.code+'"'+(c.code===CLS?' selected':'')+'>'+esc(c.name)+' · '+c.code+'</option>').join('')+'</select>':'')+
      '<button class="pc-btn" id="tdNew">+ New class</button><button class="pc-btn" id="tdLockDev" title="Remove this school\'s key from this device">🔒 Lock</button>'+
      '<button class="pc-btn" id="tdOut">Sign out</button><button class="pc-btn" id="tdArc">← Arcade</button></div></div>'+
      '<div class="td-tabs">'+tabs.map(([k,l])=>'<button class="st-tab'+(k===tab?' on':'')+'" data-tab="'+k+'">'+l+'</button>').join('')+'</div><div id="tdBody" class="td-body"></div><div id="tdDrawer" class="td-drawer"></div>';
    $('tdArc').onclick=()=>{ location.hash=''; };
    $('tdOut').onclick=async()=>{ await ClassDB.teacherSignOut(); signInView(); };
    $('tdNew').onclick=async()=>{ const n=prompt('Class name (e.g. "Class 9B Physics")'); if(!n) return; const c=await ClassDB.createClass(n.trim()); CLS=c.code; tab='class'; open(); };
    if($('tdSchool')) $('tdSchool').onchange=e=>{ if(e.target.value==='+'){ schoolGate(); return; } ClassDB.setSchool(e.target.value); CLS=null; AID=null; open(); };
    if($('tdAnother')) $('tdAnother').onclick=e=>{ e.preventDefault(); schoolGate(); };
    $('tdLockDev').onclick=()=>{ if(!confirm('Remove this school\'s key from this device? You can unlock it again with your passphrase.')) return; ClassDB.lockSchool(); CLS=null; open(); };
    if($('tdClass')) $('tdClass').onchange=e=>{ CLS=e.target.value; AID=null; render(); };
    V().querySelectorAll('.td-tabs [data-tab]').forEach(b=>b.onclick=()=>{ tab=b.dataset.tab; render(); });
    if(!CLS && tab!=='bank' && tab!=='school'){ $('tdBody').innerHTML='<div class="panel td-empty"><h2>Welcome!</h2><p>Create your first class with <b>+ New class</b> to get a join code for your students.</p></div>'; return; }
    ({school:SchoolTab,monitor:Monitor,assign:Assign,bank:Bank,class:ClassTab})[tab](); }

  /* ================= SCHOOL: set up, join, unlock, recover ================= */
  const SAMPLES=[['questionnaire-template.csv','blank template'],['sample-forces-motion.csv','Forces & motion'],['sample-electricity.csv','Electricity'],['sample-light-waves.csv','Light & waves'],['sample-heat-thermo.csv','Heat & thermodynamics']];
  async function schoolGate(){ let mem=[]; try{ mem=(await ClassDB.memberships()).filter(m=>!m.unlocked); }catch(e){}
    V().innerHTML='<div class="td-gate"><h1>🏫 Your school</h1>'+modeBadge()+
      '<p class="td-lead">🔐 Everything your school keeps here — student nicknames, answers, thinking, grades, classes and questions — is <b>encrypted on your own devices with your school\'s key</b> before it is saved. The server only ever stores scrambled data, so not even the app owner can read it.</p>'+
      '<div class="td-gates">'+
      '<div class="panel td-g1"><h3>✨ Explore the demo school</h3><p>A realistic school — 3 teachers, 4 classes, 108 students, 8 assignments and a school question bank — to see every screen before you set up yours.</p><button class="gbtn" id="tdDemo">Open the demo school</button></div>'+
      '<div class="panel"><h3>🏫 Set up my school</h3><p class="td-small">For the school admin (principal, head of science or IT lead). You will get a recovery key and an invite code for your teachers.</p><div class="td-form"><label class="wide">School name<input id="gsName" placeholder="e.g. Greenfield High School"></label><label class="wide">Your name<input id="gsMe" placeholder="e.g. Mrs. Rao"></label><label>Passphrase (10+ characters)<input id="gsPass" type="password" autocomplete="new-password"></label><label>Repeat passphrase<input id="gsPass2" type="password" autocomplete="new-password"></label></div><button class="gbtn" id="gsGo">Create my school</button></div>'+
      '<div class="panel"><h3>🔑 Join my school as a teacher</h3><p class="td-small">Paste the teacher invite code your school admin sent you.</p><div class="td-form"><label class="wide">Invite code<textarea id="gjCode" rows="3" placeholder="T-S…"></textarea></label><label class="wide">Your name<input id="gjMe"></label><label class="wide">Choose your passphrase (10+ characters)<input id="gjPass" type="password" autocomplete="new-password"></label></div><button class="gbtn" id="gjGo">Join school</button></div>'+
      (mem.length?'<div class="panel"><h3>🔓 Unlock my school on this device</h3><div class="td-form"><label class="wide">School<select id="guId">'+mem.map(m=>'<option value="'+m.id+'">'+m.id+' ('+(m.role==='admin'?'admin':'teacher')+')</option>').join('')+'</select></label><label class="wide">Your passphrase<input id="guPass" type="password"></label></div><button class="gbtn" id="guGo">Unlock</button></div>':'')+
      '<details class="panel"><summary><b>🆘 Lost your passphrase? Use the school recovery key</b></summary><div class="td-form"><label>School ID<input id="grId" placeholder="S…"></label><label class="wide">Recovery key<textarea id="grKey" rows="2"></textarea></label><label class="wide">New passphrase (10+ characters)<input id="grPass" type="password"></label></div><button class="gbtn sec" id="grGo">Recover</button></details>'+
      '</div><p class="td-err" id="gErr"></p><p><a href="#" id="gOut">Sign out</a> · <a href="#" id="gBack">← Back to the arcade</a></p></div>';
    const err=e=>{ $('gErr').textContent=e.message||e; };
    $('gBack').onclick=e=>{ e.preventDefault(); location.hash=''; };
    $('gOut').onclick=async e=>{ e.preventDefault(); await ClassDB.teacherSignOut(); signInView(); };
    $('tdDemo').onclick=async()=>{ $('tdDemo').disabled=true; $('tdDemo').textContent='Building the demo school…'; try{ await Demo.school(); tab='school'; CLS=null; open(); }catch(e){ err(e); } };
    $('gsGo').onclick=async()=>{ try{ if($('gsPass').value!==$('gsPass2').value) throw new Error('The two passphrases do not match'); $('gsGo').disabled=true;
      const r=await ClassDB.createSchool({name:$('gsName').value.trim(),adminName:$('gsMe').value.trim(),pass:$('gsPass').value}); keysView(r); }catch(e){ $('gsGo').disabled=false; err(e); } };
    $('gjGo').onclick=async()=>{ try{ $('gjGo').disabled=true; await ClassDB.joinSchool($('gjCode').value,{name:$('gjMe').value.trim(),pass:$('gjPass').value}); tab='school'; open(); }catch(e){ $('gjGo').disabled=false; err(e); } };
    if($('guGo')) $('guGo').onclick=async()=>{ try{ await ClassDB.unlockSchool($('guId').value,$('guPass').value); open(); }catch(e){ err(e); } };
    $('grGo').onclick=async()=>{ try{ await ClassDB.recoverSchool($('grId').value.trim().toUpperCase(),$('grKey').value,$('grPass').value); open(); }catch(e){ err(e); } }; }
  // shown once, right after a school is created
  function keysView(r){ V().innerHTML='<div class="td-gate"><h1>✅ '+esc(r.name)+' is ready</h1><div class="panel td-keys"><h3>Save these now — they are shown only once</h3>'+
      '<p><b>School ID</b><br><code>'+r.id+'</code></p><p><b>🆘 Recovery key</b> — print it and keep it in the school office. It is the ONLY way back in if every passphrase is forgotten; we cannot reset it for you.<br><code class="td-big">'+r.recovery+'</code></p>'+
      '<p><b>🔑 Teacher invite code</b> — send it to your science teachers so they can join (you can see it again later in the 🏫 School tab).<br><code class="td-wrap">'+r.invite+'</code></p>'+
      '<p><button class="pc-btn" id="kCopy">📋 Copy all</button> <button class="pc-btn" id="kPrint">🖨 Print</button></p><button class="gbtn" id="kGo">I saved them — open my dashboard</button></div></div>';
    $('kCopy').onclick=()=>{ try{ navigator.clipboard.writeText('School: '+r.name+'\nSchool ID: '+r.id+'\nRecovery key: '+r.recovery+'\nTeacher invite code: '+r.invite); $('kCopy').textContent='✔ Copied'; }catch(e){} };
    $('kPrint').onclick=()=>window.print(); $('kGo').onclick=()=>{ tab='school'; open(); }; }

  /* ================= SCHOOL OVERVIEW ================= */
  async function SchoolTab(){ const sc=ClassDB.school(); $('tdBody').innerHTML='<div class="panel">Loading your school…</div>';
    const cls=await ClassDB.myClasses(true), tch=await ClassDB.teachers(), bankN=(await ClassDB.bank()).length, week=Date.now()-7*864e5;
    const lawName=id=>{ const g=GAMES.find(x=>x.id===id); return g?g.law:id; }, gameOf=(it,w,i)=>it.kind==='game'||it.kind==='pool'?it.gid:(it.q&&it.q.game)||null;
    const rows=[], laws={}; let students=0, active=0, accAll=[], finished=0, opened=0;
    for(const c of cls){ const mem=await ClassDB.members(c.code), as=await ClassDB.assignments(c.code), works=await ClassDB.allWork(c.code); students+=mem.length;
      const sums=works.map(w=>{ const a=as.find(x=>x.id===w.aid); return a?{w,a,s:CR.workSummary(w,a)}:null; }).filter(Boolean);
      const act=new Set(works.filter(w=>(w.updated||w.started||0)>week).map(w=>w.sid)); active+=act.size;
      const acc=CR.mean(sums.map(x=>x.s.accuracy)), done=sums.filter(x=>x.s.done>=x.s.total).length, med=CR.median(sums.map(x=>x.s.timeMs));
      finished+=done; opened+=mem.length*as.length; accAll=accAll.concat(sums.map(x=>x.s.accuracy));
      const help=new Set(); const byS={}; sums.forEach(x=>{ (byS[x.w.sid]=byS[x.w.sid]||[]).push(x.s); });
      Object.entries(byS).forEach(([sid,ss])=>{ const tag=CR.learnerTag({done:ss.reduce((a,b)=>a+b.done,0),accuracy:CR.mean(ss.map(z=>z.accuracy)),firstRate:CR.mean(ss.map(z=>z.firstRate)),guessy:CR.mean(ss.map(z=>z.guessy)),hints:ss.reduce((a,b)=>a+b.hints,0),timeMs:ss.reduce((a,b)=>a+b.timeMs,0)},null); if(tag.k==='help'||tag.k==='guess') help.add(sid); });
      // topic (law) mastery for this class
      sums.forEach(({w,a})=>a.items.forEach((it,i)=>{ const g=gameOf(it,w,i); if(!g) return; const st=CR.itemStatus((w.items||{})[i],it); if(st==='none'||st==='trying'||st==='review') return;
        const L=laws[g]=laws[g]||{}; const cell=L[c.code]=L[c.code]||{ok:0,n:0}; cell.n++; if(st==='first'||st==='late') cell.ok++; }));
      rows.push({c,mem:mem.length,as:as.length,comp:mem.length&&as.length?done/(mem.length*as.length):null,acc,med,help:help.size,act:act.size}); }
    const tile=(n,l,c)=>'<div class="td-tile"><b style="color:'+(c||'inherit')+'">'+n+'</b><span>'+l+'</span></div>';
    const lawIds=Object.keys(laws).sort((x,y)=>lawName(x).localeCompare(lawName(y)));
    const shade=v=>v==null?'var(--line)':v>=0.75?'#2f8f6b':v>=0.55?'#d99a1e':'#c0392b';
    const alerts=[]; lawIds.forEach(g=>cls.forEach(c=>{ const x=laws[g][c.code]; if(x&&x.n>=8&&x.ok/x.n<0.55) alerts.push('<b>'+esc(c.name)+'</b> — '+esc(lawName(g))+': only '+pct(x.ok/x.n)+' solved → worth re-teaching'); }));
    let h='<div class="td-tiles">'+tile(cls.length,'classes')+tile(students,'students')+tile(tch.length,'teachers')+tile(active,'active in the last 7 days')+tile(pct(CR.mean(accAll)),'average accuracy')+tile(bankN,'questions in school bank')+'</div>';
    h+='<div class="panel"><h3>📚 Classes</h3><table class="td-table"><tr><th>Class</th><th>Teacher</th><th>Students</th><th>Assignments</th><th>Completed</th><th>Accuracy</th><th>Median time</th><th>Need attention</th></tr>'+
      rows.map(r=>'<tr><td><a href="#" data-cls="'+r.c.code+'"><b>'+esc(r.c.name)+'</b></a></td><td>'+esc(r.c.teacher||'—')+'</td><td>'+r.mem+' <span class="td-small">('+r.act+' active)</span></td><td>'+r.as+'</td><td><div class="cr-prog"><i style="width:'+Math.round(100*(r.comp||0))+'%"></i></div>'+pct(r.comp)+'</td><td>'+pct(r.acc)+'</td><td>'+CR.msFmt(r.med)+'</td><td>'+(r.help?'<span style="color:#c0392b;font-weight:800">'+r.help+'</span>':'0')+'</td></tr>').join('')+'</table></div>';
    if(lawIds.length) h+='<div class="panel"><h3>🧭 Topic mastery across the school <small>— % of answered items solved, per class</small></h3><div class="td-scroll"><table class="td-mastery"><tr><th>Law</th>'+cls.map(c=>'<th>'+esc(c.name)+'</th>').join('')+'</tr>'+
      lawIds.map(g=>'<tr><td>'+esc(lawName(g))+'</td>'+cls.map(c=>{ const x=laws[g][c.code], v=x?x.ok/x.n:null; return '<td>'+(v==null?'<span class="td-na">·</span>':'<span class="td-mc" style="background:'+shade(v)+'">'+Math.round(v*100)+'%</span><small>'+x.n+'</small>')+'</td>'; }).join('')+'</tr>').join('')+'</table></div>'+
      '<div class="td-legend"><span><i style="background:#2f8f6b"></i>75%+ solved</span><span><i style="background:#d99a1e"></i>55–74%</span><span><i style="background:#c0392b"></i>under 55%</span><span class="td-small">small number = answers counted</span></div>'+(alerts.length?'<div class="td-alerts">'+alerts.map(a=>'<p>⚠ '+a+'</p>').join('')+'</div>':'')+'</div>';
    h+='<div class="td-grid2"><div class="panel"><h3>👩‍🏫 Teachers ('+tch.length+')</h3><table class="td-table">'+tch.map(t=>'<tr><td><b>'+esc(t.name)+'</b></td><td>'+(t.role==='admin'?'School admin':'Teacher')+'</td><td class="td-small">joined '+new Date(t.joined).toLocaleDateString()+'</td></tr>').join('')+'</table>'+
      (sc.role==='admin'?'<h4>Invite a teacher</h4><p class="td-small">Send this code privately. It contains your school key, so anyone with it can join as a teacher.</p><code class="td-wrap" id="tdInv">…</code><p><button class="pc-btn" id="tdInvCopy">📋 Copy</button> <button class="pc-btn" id="tdInvNew">↻ New code (old one stops working)</button></p>':'')+'</div>'+
      '<div class="panel td-priv"><h3>🔐 Privacy</h3><ul><li>Nicknames, answers, written thinking, grades, class names and your question bank are <b>encrypted on this device</b> with your school\'s key before they are saved.</li><li>The server stores only scrambled data plus random IDs and dates. <b>The app owner cannot read it.</b></li><li>Students join with a nickname — no email, phone or real name is needed.</li><li>School ID: <code>'+sc.id+'</code></li></ul><button class="pc-btn" id="tdRaw">👀 See exactly what the server stores</button> <button class="pc-btn" id="tdProbe">🧪 Can this school read other schools?</button><pre id="tdRawOut" class="td-raw" hidden></pre><div id="tdProbeOut"></div></div></div>';
    $('tdBody').innerHTML=h;
    V().querySelectorAll('[data-cls]').forEach(a=>a.onclick=e=>{ e.preventDefault(); CLS=a.dataset.cls; AID=null; tab='monitor'; render(); });
    if(sc.role==='admin'){ ClassDB.invite().then(v=>{ if($('tdInv')) $('tdInv').textContent=v||'—'; }); $('tdInvCopy').onclick=()=>{ try{ navigator.clipboard.writeText($('tdInv').textContent); $('tdInvCopy').textContent='✔ Copied'; }catch(e){} };
      $('tdInvNew').onclick=async()=>{ if(!confirm('Make a new invite code? The old code will stop working for new teachers.')) return; $('tdInv').textContent=await ClassDB.newInvite(); }; }
    $('tdProbe').onclick=async()=>{ const out=$('tdProbeOut'); if(ClassDB.mode!=='local'){ out.innerHTML='<p class="td-small">In live mode the database itself refuses: the security rules only let a school\'s own teachers list or read its records, and those records are encrypted as well.</p>'; return; }
      $('tdProbe').disabled=true; out.innerHTML='<p class="td-small">Trying every encrypted record on this server with <b>'+esc(sc.name)+'</b>\'s keys…</p>'; const res=await ClassDB.privacyProbe(); $('tdProbe').disabled=false;
      const others=res.filter(r=>!r.own), leaked=others.reduce((a,r)=>a+r.readable,0);
      out.innerHTML='<table class="td-table td-probe"><tr><th>School on this server</th><th>Encrypted records</th><th>Readable with '+esc(sc.name)+'\'s keys</th></tr>'+res.map(r=>'<tr><td>'+(r.own?'<b>'+esc(sc.name)+'</b> (your school)':'School '+r.school+'<div class="td-small">its name is encrypted — this school cannot even see it</div>')+'</td><td>'+r.total+'</td><td><b style="color:'+(r.own?'#2f8f6b':r.readable?'#c0392b':'#2f8f6b')+'">'+r.readable+' of '+r.total+'</b>'+(!r.own&&r.sample?'<div class="td-small">what it sees: <code>'+esc(r.sample)+'</code></div>':'')+'</td></tr>').join('')+'</table>'+
        '<p class="td-verdict">'+(others.length?(leaked?'⚠ '+leaked+' record(s) of other schools were readable — please report this.':'✔ <b>'+esc(sc.name)+'</b> could not read a single record of the other '+others.length+' school'+(others.length>1?'s':'')+' — only scrambled data.'):'Only one school is on this server. Add another (+ another school) to run the test.')+'</p>'; };
    $('tdRaw').onclick=async()=>{ const out=$('tdRawOut'); if(!out.hidden){ out.hidden=true; return; } const c=cls[0]; if(!c){ out.textContent='No classes yet.'; out.hidden=false; return; }
      const st=ClassDB._store, mem=(await st.list('classes/'+c.code+'/members'))[0], w=(await st.list('classes/'+c.code+'/work'))[0], cd=await st.get('classes/'+c.code);
      const cut=o=>JSON.stringify(o,(k,v)=>typeof v==='string'&&v.length>48?v.slice(0,48)+'…':v,2);
      out.textContent='// what the server holds for class '+c.code+'\n'+cut({code:cd.code,school:cd.school,nameBox:cd.nameBox})+'\n\n// one student\n'+cut(mem)+'\n\n// that student\'s work\n'+cut(w); out.hidden=false; }; }

  /* ================= UPLOAD A QUESTIONNAIRE (CSV) ================= */
  function uploadPreview(name,text){ const d=$('tdDrawer'); d.classList.add('open'); const {questions,errors}=CR.csvToQuestions(text);
    const typeName={param:'🎲 Random numbers',num:'🔢 Number',mc:'☑️ Choice',text:'✍️ Written'};
    d.innerHTML='<div class="td-dh"><h3>⬆ '+esc(name)+'</h3><button class="pc-btn" id="uX">✕</button></div><p><b>'+questions.length+'</b> question'+(questions.length===1?'':'s')+' ready'+(errors.length?' · <span style="color:#c0392b">'+errors.length+' row(s) need fixing</span>':'')+'. They will be visible only to teachers at <b>'+esc(ClassDB.school().name)+'</b>.</p>'+
      (errors.length?'<div class="td-mis">'+errors.map(e=>'<div>⚠ '+esc(e)+'</div>').join('')+'</div>':'')+
      '<ol class="td-uplist">'+questions.map(q=>{ const inst=CR.instance(q,'preview'); return '<li><span class="td-ty">'+typeName[q.type]+'</span> <b>'+esc(q.topic)+'</b><div>'+esc(inst.text)+'</div><div class="td-small">'+(q.type==='mc'?'Answer: '+esc(q.choices[q.correct]):q.type==='text'?'Teacher grades it':'Answer: '+CR.fmt(inst.answer)+' '+esc(q.unit||'')+(q.type==='param'?' (each student gets their own numbers)':''))+'</div></li>'; }).join('')+'</ol>'+
      (questions.length?'<button class="gbtn" id="uGo">Add '+questions.length+' to the school bank</button>':'');
    $('uX').onclick=()=>d.classList.remove('open');
    if($('uGo')) $('uGo').onclick=async()=>{ $('uGo').disabled=true; for(const q of questions) await ClassDB.saveBank(q); d.classList.remove('open'); tab='bank'; render(); }; }

  /* ================= CLASS & STUDENTS ================= */
  async function ClassTab(){ const info=classes.find(c=>c.code===CLS), mem=await ClassDB.members(CLS), work=await ClassDB.allWork(CLS);
    const rows=mem.sort((a,b)=>a.nick.localeCompare(b.nick)).map(m=>{ const ws=work.filter(w=>w.sid===m.sid); let done=0,tot=0,cor=0,time=0;
      ws.forEach(w=>{ const a=AS.find(x=>x.id===w.aid); if(!a) return; const su=CR.workSummary(w,a); done+=su.done; tot+=su.total; cor+=su.correct; time+=su.timeMs; });
      return '<tr><td><b>'+esc(m.nick)+'</b></td><td>'+new Date(m.joined).toLocaleDateString()+'</td><td>'+ws.length+'</td><td>'+done+'</td><td>'+(done?pct(cor/done):'—')+'</td><td>'+CR.msFmt(time)+'</td></tr>'; }).join('');
    $('tdBody').innerHTML='<div class="td-grid2"><div class="panel td-code"><div>Join code</div><b class="td-join">'+esc(info.joinCode||CLS)+'</b><p>Students tap <b>🏫 My class</b> on the arcade home page and type this <b>whole</b> code. It also unlocks the class\'s encrypted data, so share it only with your students.</p><p class="td-small">'+esc(info.name)+(info.teacher?' · '+esc(info.teacher):'')+' · created '+new Date(info.created).toLocaleDateString()+'</p><button class="pc-btn" id="tdDel">Delete class</button></div>'+
      '<div class="panel"><h3>👥 Students ('+mem.length+')</h3>'+(mem.length?'<table class="td-table"><tr><th>Student</th><th>Joined</th><th>Assignments opened</th><th>Items done</th><th>Accuracy</th><th>Time</th></tr>'+rows+'</table>':'<p>No students yet — share the class code.</p>')+'</div></div>';
    $('tdDel').onclick=async()=>{ if(!confirm('Delete this class and all its data?')) return; await ClassDB.deleteClass(CLS); CLS=null; open(); }; }

  /* ================= QUESTION BANK ================= */
  async function Bank(){ bankCache=await ClassDB.bank(); const topics={}; CR.TEMPLATES.forEach(q=>(topics[q.topic]=topics[q.topic]||[]).push(q));
    const typeName={param:'🎲 Random numbers',num:'🔢 Number answer',mc:'☑️ Multiple choice',text:'✍️ Written answer'};
    $('tdBody').innerHTML='<div class="td-grid2"><div class="panel"><h3>✨ Start from a template</h3><p class="td-small">Random-number templates give every student their own numbers, so answers can\'t be copied.</p>'+
      '<div class="td-new"><button class="pc-btn" data-blank="param">+ Random numbers</button><button class="pc-btn" data-blank="num">+ Number answer</button><button class="pc-btn" data-blank="mc">+ Multiple choice</button><button class="pc-btn" data-blank="text">+ Written answer</button></div>'+
      '<div class="td-import"><select id="tdImp"><option value="">Import a game\'s practice questions…</option>'+GAMES.map(g=>'<option value="'+g.id+'">'+g.icon+' '+esc(g.title)+' — '+esc(g.law)+'</option>').join('')+'</select></div>'+
      '<div class="td-tpls">'+CR.TEMPLATES.map(q=>'<div class="td-tpl"><div class="td-tt">'+esc(q.topic)+' <span>'+typeName[q.type]+'</span></div><div class="td-tq">'+esc(q.text)+'</div><button class="pc-btn" data-use="'+q.id+'">Use & edit</button></div>').join('')+'</div></div>'+
      '<div class="panel"><h3>🏫 School question bank ('+bankCache.length+')</h3><p class="td-small">🔐 Only teachers at <b>'+esc(ClassDB.school().name)+'</b> can see these. They are encrypted with your school\'s key.</p>'+
        '<div class="td-up"><label class="gbtn td-upbtn">⬆ Upload questionnaire (CSV)<input type="file" id="tdUp" accept=".csv,text/csv" hidden></label><span class="td-small">Samples: '+SAMPLES.map(([f,l])=>'<a href="samples/'+f+'" download>'+l+'</a>').join(' · ')+'</span></div>'+(bankCache.length?bankCache.map(q=>'<div class="td-bq"><div><span class="td-ty">'+typeName[q.type]+'</span> <b>'+esc(q.topic||'')+'</b><div class="td-tq">'+esc(q.text)+'</div></div><div><button class="pc-btn" data-edit="'+q.id+'">Edit</button><button class="pc-btn" data-delq="'+q.id+'">✕</button></div></div>').join(''):'<p>Nothing yet — pick a template or create a blank question. Saved questions can be added to any assignment.</p>')+'</div></div>'+
      (window.QBANK?'<div class="panel td-gbank"><h3>🎯 Game question banks <small>— 100 questions for each of the 52 laws</small></h3><p class="td-small">Add "questions from a game\'s bank" to an assignment and every student gets a <b>different</b> set. Students can also practise all 100 in the game\'s Study corner, 5 at a time.</p>'+
        '<select id="tdGb"><option value="">Choose a law to see its 100 questions…</option>'+GAMES.filter(g=>QBANK.has(g.id)).map(g=>'<option value="'+g.id+'"'+(g.id===Bank.gb?' selected':'')+'>'+g.icon+' '+esc(g.law)+'</option>').join('')+'</select><div id="tdGbList"></div></div>':'');
    const gbShow=gid=>{ Bank.gb=gid; const L=$('tdGbList'); if(!L) return; if(!gid){ L.innerHTML=''; return; } const qs=QBANK.get(gid);
      L.innerHTML='<ol class="td-gbl">'+qs.map(q=>'<li><span>'+esc(q.text)+'</span><b>'+CR.fmt(q.answer)+' '+esc(q.unit||'')+'</b></li>').join('')+'</ol>'; };
    if($('tdGb')){ $('tdGb').onchange=e=>gbShow(e.target.value); if(Bank.gb) gbShow(Bank.gb); }
    if($('tdUp')) $('tdUp').onchange=e=>{ const f=e.target.files[0]; if(!f) return; const r=new FileReader(); r.onload=()=>uploadPreview(f.name,String(r.result)); r.readAsText(f); e.target.value=''; };
    V().querySelectorAll('[data-use]').forEach(b=>b.onclick=()=>Editor(JSON.parse(JSON.stringify(CR.TEMPLATES.find(q=>q.id===b.dataset.use)))));
    V().querySelectorAll('[data-blank]').forEach(b=>b.onclick=()=>Editor(blank(b.dataset.blank)));
    V().querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>Editor(JSON.parse(JSON.stringify(bankCache.find(q=>q.id===b.dataset.edit)))));
    V().querySelectorAll('[data-delq]').forEach(b=>b.onclick=async()=>{ if(confirm('Delete this question?')){ await ClassDB.deleteBank(b.dataset.delq); Bank(); } });
    $('tdImp').onchange=async e=>{ const gid=e.target.value; if(!gid||!STUDY[gid]) return; const g=GAMES.find(x=>x.id===gid);
      for(const [qt,a,u,sol,tol] of STUDY[gid].q) await ClassDB.saveBank({type:'num',topic:g.law,game:gid,text:qt.replace(/<[^>]+>/g,''),answer:a,unit:u,tol:tol!=null&&a?Math.abs(tol/a*100):2,hints:STUDY[gid].c.map(x=>x.replace(/<[^>]+>/g,'')).slice(0,2),solution:sol.replace(/<[^>]+>/g,''),working:true,points:10});
      Bank(); }; }
  const blank=type=>({type,topic:'',game:'',text:'',vars:type==='param'?[{n:'x',min:1,max:10,step:1}]:[],formula:type==='param'?'x':'',answer:'',unit:'',tol:2,choices:type==='mc'?['','','','']:[],correct:0,hints:[],solution:'',working:type!=='text',points:10});
  function Editor(q){ const d=$('tdDrawer'); d.classList.add('open');
    const varRows=()=>(q.vars||[]).map((v,i)=>'<tr><td><input data-v="n" data-i="'+i+'" value="'+esc(v.n)+'" size="4"></td><td><input data-v="min" data-i="'+i+'" value="'+v.min+'" size="5"></td><td><input data-v="max" data-i="'+i+'" value="'+v.max+'" size="5"></td><td><input data-v="step" data-i="'+i+'" value="'+v.step+'" size="4"></td><td><button class="pc-btn" data-delv="'+i+'">✕</button></td></tr>').join('');
    d.innerHTML='<div class="td-dh"><h3>'+(q.id&&!q.id.startsWith('t-')?'Edit question':'New question')+'</h3><button class="pc-btn" id="edX">✕</button></div><div class="td-form">'+
      '<label>Type<select id="edType">'+[['param','🎲 Random numbers (each student different)'],['num','🔢 Number answer'],['mc','☑️ Multiple choice'],['text','✍️ Written answer (you grade it)']].map(([k,l])=>'<option value="'+k+'"'+(q.type===k?' selected':'')+'>'+l+'</option>').join('')+'</select></label>'+
      '<label>Topic<input id="edTopic" value="'+esc(q.topic)+'"></label><label>Linked game (optional)<select id="edGame"><option value="">—</option>'+GAMES.map(g=>'<option value="'+g.id+'"'+(q.game===g.id?' selected':'')+'>'+g.icon+' '+esc(g.title)+'</option>').join('')+'</select></label>'+
      '<label class="wide">Question'+(q.type==='param'?' <small>— use {name} where a random value goes, e.g. {m}</small>':'')+'<textarea id="edText" rows="3">'+esc(q.text)+'</textarea></label>'+
      (q.type==='param'?'<div class="wide"><b>Random values</b><table class="td-vars"><tr><th>name</th><th>min</th><th>max</th><th>step</th><th></th></tr>'+varRows()+'</table><button class="pc-btn" id="edAddV">+ value</button></div>'+
        '<label class="wide">Answer formula <small>— + − * / ^ ( ), sqrt, sin/cos/tan (degrees), asin, ln, log, pi</small><input id="edF" value="'+esc(q.formula)+'"></label>':'')+
      (q.type==='num'?'<label>Correct answer<input id="edAns" value="'+esc(q.answer)+'"></label>':'')+
      (q.type==='param'||q.type==='num'?'<label>Unit<input id="edUnit" value="'+esc(q.unit)+'"></label><label>Accept within ±%<input id="edTol" value="'+(q.tol??2)+'"></label>':'')+
      (q.type==='mc'?'<div class="wide"><b>Choices</b> (tick the correct one)'+(q.choices||[]).map((c,i)=>'<div class="td-ch"><input type="radio" name="edC" value="'+i+'"'+(+q.correct===i?' checked':'')+'><input data-ch="'+i+'" value="'+esc(c)+'"></div>').join('')+'</div>':'')+
      '<label class="wide">Hints <small>— one per line, revealed one at a time (students\' hint use is tracked)</small><textarea id="edHints" rows="3">'+esc((q.hints||[]).join('\n'))+'</textarea></label>'+
      '<label class="wide">Solution / model answer'+(q.type==='param'?' <small>— can use {name} and {ans}</small>':'')+'<textarea id="edSol" rows="2">'+esc(q.solution)+'</textarea></label>'+
      '<label>Points<input id="edPts" value="'+(q.points||10)+'" size="4"></label>'+(q.type!=='text'?'<label class="td-cb"><input type="checkbox" id="edWork"'+(q.working!==false?' checked':'')+'> Ask students to show their thinking</label>':'')+
      '</div><div class="td-prev" id="edPrev"></div><div class="td-dh"><span class="td-err" id="edErr"></span><button class="gbtn" id="edSave">Save to my questions</button></div>';
    const read=()=>{ q.type=$('edType').value; q.topic=$('edTopic').value.trim(); q.game=$('edGame').value; q.text=$('edText').value.trim(); q.hints=$('edHints').value.split('\n').map(x=>x.trim()).filter(Boolean); q.solution=$('edSol').value.trim(); q.points=+$('edPts').value||10;
      if($('edWork')) q.working=$('edWork').checked; if($('edF')) q.formula=$('edF').value.trim(); if($('edAns')) q.answer=$('edAns').value.trim(); if($('edUnit')) q.unit=$('edUnit').value.trim(); if($('edTol')) q.tol=+$('edTol').value||0;
      d.querySelectorAll('[data-v]').forEach(i=>{ const v=q.vars[+i.dataset.i]; v[i.dataset.v]=i.dataset.v==='n'?i.value.trim():+i.value; });
      d.querySelectorAll('[data-ch]').forEach(i=>q.choices[+i.dataset.ch]=i.value); const r=d.querySelector('input[name=edC]:checked'); if(r) q.correct=+r.value; };
    const preview=()=>{ read(); const box=$('edPrev'); let err='';
      try{ if(!q.text) throw new Error('Write the question.'); if(q.type==='param'){ if(!q.vars.length) throw new Error('Add at least one random value.'); q.vars.forEach(v=>{ if(!/^[A-Za-z_]\w*$/.test(v.n)) throw new Error('Value names must be letters, e.g. m or F1.'); if(!(v.max>=v.min)||!(v.step>0)) throw new Error('Check min/max/step for '+v.n+'.'); }); }
        if(q.type==='num'&&!isFinite(parseFloat(q.answer))) throw new Error('Enter the correct answer as a number.');
        if(q.type==='mc'&&q.choices.filter(Boolean).length<2) throw new Error('Give at least two choices.');
        const rows=['Student A','Student B','Student C'].map(s=>{ const i=CR.instance(q,'preview'+s+Math.random()); if(i.err) throw new Error('Formula: '+i.err); return '<div class="td-pv"><b>'+s+':</b> '+esc(i.text)+(q.type==='param'||q.type==='num'?' → <b>'+CR.fmt(i.answer)+' '+esc(q.unit)+'</b>':'')+'</div>'; });
        box.innerHTML='<b>Preview</b>'+rows.join(''); }catch(e){ err=e.message; box.innerHTML=''; }
      $('edErr').textContent=err; return !err; };
    d.oninput=()=>preview(); preview();
    $('edType').onchange=()=>{ read(); const nq=blank($('edType').value); Object.assign(nq,{topic:q.topic,game:q.game,text:q.text,hints:q.hints,solution:q.solution,points:q.points,id:q.id}); Editor(nq); };
    if($('edAddV')) $('edAddV').onclick=()=>{ read(); q.vars.push({n:'y',min:1,max:10,step:1}); Editor(q); };
    d.querySelectorAll('[data-delv]').forEach(b=>b.onclick=()=>{ read(); q.vars.splice(+b.dataset.delv,1); Editor(q); });
    $('edX').onclick=()=>d.classList.remove('open');
    $('edSave').onclick=async()=>{ if(!preview()) return; await ClassDB.saveBank(q); d.classList.remove('open'); tab='bank'; render(); }; }

  /* ================= ASSIGNMENTS ================= */
  async function Assign(){ const work=await ClassDB.allWork(CLS), mem=await ClassDB.members(CLS);
    $('tdBody').innerHTML='<div class="panel"><div class="td-dh"><h3>📝 Assignments</h3><button class="gbtn" id="asNew">+ New assignment</button></div>'+
      (AS.length?AS.map(a=>{ const ws=work.filter(w=>w.aid===a.id), comp=ws.filter(w=>{ const s=CR.workSummary(w,a); return s.done>=s.total; }).length;
        return '<div class="td-as"><div><b>'+esc(a.title)+'</b> <span class="td-small">'+a.items.length+' items'+(a.due?' · due '+esc(a.due):'')+'</span><div class="cr-prog"><i style="width:'+Math.round(100*comp/Math.max(1,mem.length))+'%"></i></div><span class="td-small">'+comp+' of '+mem.length+' students finished · '+ws.length+' started</span></div><div><button class="pc-btn" data-mon="'+a.id+'">📊 Monitor</button><button class="pc-btn" data-ed="'+a.id+'">Edit</button><button class="pc-btn" data-del="'+a.id+'">✕</button></div></div>'; }).join(''):'<p>No assignments yet.</p>')+'</div>';
    $('asNew').onclick=()=>Builder({title:'',notes:'',due:'',maxTries:3,requireWorking:false,items:[],created:Date.now()});
    V().querySelectorAll('[data-ed]').forEach(b=>b.onclick=()=>Builder(JSON.parse(JSON.stringify(AS.find(a=>a.id===b.dataset.ed)))));
    V().querySelectorAll('[data-mon]').forEach(b=>b.onclick=()=>{ AID=b.dataset.mon; tab='monitor'; render(); });
    V().querySelectorAll('[data-del]').forEach(b=>b.onclick=async()=>{ if(confirm('Delete this assignment? Student work for it stays in the records.')){ await ClassDB.deleteAssignment(CLS,b.dataset.del); render(); } }); }
  async function Builder(a){ const d=$('tdDrawer'); d.classList.add('open'); const bank=await ClassDB.bank(); const pool=[...bank,...CR.TEMPLATES];
    const itemLabel=it=>it.kind==='pool'?'🎯 '+esc(gname(it.gid))+' — bank question '+(it.slot+1)+' of '+it.n+' <span class="td-small">(different for every student)</span>':it.kind==='game'?'🎮 '+gname(it.gid):(it.q.type==='param'?'🎲 ':it.q.type==='mc'?'☑️ ':it.q.type==='text'?'✍️ ':'🔢 ')+esc((it.q.topic?it.q.topic+': ':'')+it.q.text).slice(0,110);
    const draw=()=>{ d.innerHTML='<div class="td-dh"><h3>'+(a.id?'Edit assignment':'New assignment')+'</h3><button class="pc-btn" id="bX">✕</button></div><div class="td-form">'+
      '<label class="wide">Title<input id="bT" value="'+esc(a.title)+'" placeholder="e.g. Week 3 — Electricity"></label><label class="wide">Instructions for students<input id="bN" value="'+esc(a.notes)+'"></label>'+
      '<label>Due date<input id="bD" type="date" value="'+esc(a.due)+'"></label><label>Tries per question<select id="bM">'+[1,2,3,4,5].map(n=>'<option'+(+a.maxTries===n?' selected':'')+'>'+n+'</option>').join('')+'</select></label>'+
      '<label class="td-cb"><input type="checkbox" id="bW"'+(a.requireWorking?' checked':'')+'> Students must write their thinking before submitting</label></div>'+
      '<h4>Items ('+a.items.length+')</h4><ol class="td-items">'+a.items.map((it,i)=>'<li>'+itemLabel(it)+' <span><button class="pc-btn" data-up="'+i+'">↑</button><button class="pc-btn" data-rm="'+i+'">✕</button></span></li>').join('')+'</ol>'+
      '<div class="td-add"><select id="bG"><option value="">+ Add a game…</option>'+GAMES.map(g=>'<option value="'+g.id+'">'+g.icon+' '+esc(g.title)+' — '+esc(g.law)+'</option>').join('')+'</select>'+
      '<span class="td-bank"><select id="bB"><option value="">🎯 + Questions from a game\'s 100-question bank…</option>'+GAMES.filter(g=>window.QBANK&&QBANK.has(g.id)).map(g=>'<option value="'+g.id+'">'+g.icon+' '+esc(g.law)+'</option>').join('')+'</select><select id="bBn" title="Questions per student">'+[1,2,3,4,5,6,8,10].map(n=>'<option'+(n===5?' selected':'')+' value="'+n+'">'+n+' per student</option>').join('')+'</select></span>'+
      '<select id="bQ"><option value="">+ Add a question…</option>'+(bank.length?'<optgroup label="My questions">'+bank.map(q=>'<option value="'+q.id+'">'+esc((q.topic?q.topic+': ':'')+q.text).slice(0,90)+'</option>').join('')+'</optgroup>':'')+'<optgroup label="Templates">'+CR.TEMPLATES.map(q=>'<option value="'+q.id+'">'+esc(q.topic+': '+q.text).slice(0,90)+'</option>').join('')+'</optgroup></select></div>'+
      '<div class="td-dh"><span class="td-err" id="bErr"></span><button class="gbtn" id="bSave">Publish to class</button></div>';
      const keep=()=>{ a.title=$('bT').value.trim(); a.notes=$('bN').value.trim(); a.due=$('bD').value; a.maxTries=+$('bM').value; a.requireWorking=$('bW').checked; };
      $('bX').onclick=()=>d.classList.remove('open');
      $('bG').onchange=e=>{ keep(); if(e.target.value){ a.items.push({kind:'game',gid:e.target.value}); draw(); } };
      $('bB').onchange=e=>{ keep(); const gid=e.target.value; if(!gid) return; const n=+$('bBn').value, g=GAMES.find(x=>x.id===gid); a.items=a.items.filter(it=>!(it.kind==='pool'&&it.gid===gid)); for(let j=0;j<n;j++) a.items.push(CR.poolItem(gid,n,j,g?g.law:gid)); draw(); };
      $('bQ').onchange=e=>{ keep(); const q=pool.find(x=>x.id===e.target.value); if(q){ a.items.push({kind:'q',q:JSON.parse(JSON.stringify(q))}); draw(); } };
      d.querySelectorAll('[data-rm]').forEach(b=>b.onclick=()=>{ keep(); a.items.splice(+b.dataset.rm,1); draw(); });
      d.querySelectorAll('[data-up]').forEach(b=>b.onclick=()=>{ keep(); const i=+b.dataset.up; if(i>0){ [a.items[i-1],a.items[i]]=[a.items[i],a.items[i-1]]; draw(); } });
      $('bSave').onclick=async()=>{ keep(); if(!a.title){ $('bErr').textContent='Give it a title.'; return; } if(!a.items.length){ $('bErr').textContent='Add at least one game or question.'; return; }
        if(CR.hasPool(a)) await allocate(a,false); const saved=await ClassDB.saveAssignment(CLS,a); AID=saved.id; d.classList.remove('open'); tab='assign'; render(); }; };
    draw(); }


  /* give every class member their own question-set number (k) so no two students get the same set */
  async function allocate(a,save){ const mem=await ClassDB.members(CLS), works=a.id?await ClassDB.allWork(CLS,a.id):[]; a.alloc=a.alloc||{}; let changed=false;
    works.forEach(w=>{ if(w.k!=null&&a.alloc[w.sid]==null){ a.alloc[w.sid]=w.k; changed=true; } });           // keep what students already saw
    const used=new Set(Object.values(a.alloc)), cap=CR.poolCapacity(a); let k=0;
    mem.slice().sort((x,y)=>(x.joined||0)-(y.joined||0)||String(x.sid).localeCompare(y.sid)).forEach(m=>{ if(a.alloc[m.sid]!=null) return; while(used.has(k)&&k<cap) k++; a.alloc[m.sid]=k%cap; used.add(k); changed=true; });
    if(save&&changed) await ClassDB.saveAssignment(CLS,a); return changed; }

  /* ================= MONITOR ================= */
  const STC={first:['✔','#2f8f6b','Correct first try'],late:['✔','#d99a1e','Correct after retries'],wrong:['✘','#c0392b','Not solved'],trying:['…','#3a6fd8','In progress'],review:['✍','#8e44ad','Needs your grading'],none:['','#e4e1da','Not started']};
  async function Monitor(){ if(!AS.length){ $('tdBody').innerHTML='<div class="panel td-empty"><p>No assignments yet. Create one in the <b>📝 Assignments</b> tab.</p></div>'; return; }
    const a=AS.find(x=>x.id===AID)||AS[0]; AID=a.id; if(CR.hasPool(a)) await allocate(a,true); const mem=await ClassDB.members(CLS); const works=await ClassDB.allWork(CLS,a.id); const grades=await ClassDB.allGrades(CLS);
    works.forEach(w=>{ const g=grades[w.aid+'_'+w.sid]; if(g) Object.entries(g.items||{}).forEach(([i,gr])=>{ w.items=w.items||{}; w.items[i]=w.items[i]||{}; w.items[i].grade=gr.ok?'right':'wrong'; w.items[i].comment=gr.comment; }); });
    const byS={}; works.forEach(w=>byS[w.sid]=w); const sums=mem.map(m=>({m,w:byS[m.sid],s:byS[m.sid]?CR.workSummary(byS[m.sid],a):null}));
    const started=sums.filter(x=>x.s&&(x.s.done||x.s.timeMs)), finished=sums.filter(x=>x.s&&x.s.done>=x.s.total);
    const medT=CR.median(started.map(x=>x.s.timeMs)), acc=CR.mean(started.map(x=>x.s.accuracy)), hints=CR.mean(started.map(x=>x.s.hints));
    sums.forEach(x=>x.tag=x.s?CR.learnerTag(x.s,medT):CR.learnerTag({done:0},medT));
    const order={help:0,guess:1,hints:2,mid:3,careful:4,star:5,notyet:6}; sums.sort((x,y)=>(order[x.tag.k]-order[y.tag.k])||x.m.nick.localeCompare(y.m.nick));
    const tile=(n,l,c)=>'<div class="td-tile"><b style="color:'+(c||'inherit')+'">'+n+'</b><span>'+l+'</span></div>';
    const help=sums.filter(x=>x.tag.k==='help'||x.tag.k==='guess').length;
    let h='<div class="td-mtop"><select id="mA">'+AS.map(x=>'<option value="'+x.id+'"'+(x.id===a.id?' selected':'')+'>'+esc(x.title)+'</option>').join('')+'</select><button class="pc-btn" id="mCsv">⬇ Export CSV</button><button class="pc-btn" id="mRef">↻ Refresh</button></div>'+
      '<div class="td-tiles">'+tile(started.length+' / '+mem.length,'students started')+tile(finished.length,'finished')+tile(pct(acc),'average accuracy')+tile(CR.msFmt(medT),'median time per student')+tile(hints==null?'—':hints.toFixed(1),'hints used per student')+tile(help,'need attention',help?'#c0392b':'')+'</div>';
    if(CR.hasPool(a)){ const sig=works.filter(w=>w.qs).map(w=>Object.keys(w.qs).sort().map(i=>w.qs[i]).sort().join('|')); const uniq=new Set(sig).size, dup=sig.length-uniq, cap=CR.poolCapacity(a);
      h+='<div class="panel td-uniq">🎯 <b>Question-bank sets:</b> '+(sig.length?(dup?'<span style="color:#c0392b">⚠ '+dup+' student(s) share a set — press ↻ Refresh after everyone joins</span>':'✔ all <b>'+sig.length+'</b> students who opened it have <b>different</b> question sets'):'students will each get a different set when they open it')+' · room for '+(cap>=1e6?'over a million':cap.toLocaleString())+' different sets</div>'; }
    // heatmap
    h+='<div class="panel td-heat"><h3>Who solved what <small>— click any cell to see that student\'s thinking step by step</small></h3><div class="td-legend">'+Object.values(STC).map(([i,c,l])=>'<span><i style="background:'+c+'"></i>'+l+'</span>').join('')+'</div><div class="td-scroll"><table class="td-hm"><tr><th>Student</th>'+a.items.map((it,i)=>'<th title="'+esc(it.kind==='game'?gname(it.gid):it.q.text)+'">'+(it.kind==='game'?'🎮':'Q'+(i+1))+'</th>').join('')+'<th>Score</th><th>Time</th><th>Learning pattern</th></tr>'+
      sums.map(({m,w,s,tag})=>'<tr><td><a href="#" data-stu="'+m.sid+'">'+esc(m.nick)+'</a></td>'+a.items.map((it,i)=>{ const x=w&&(w.items||{})[i], st=CR.itemStatus(x,it), [ic,c]=STC[st];
          const tries=x?(it.kind==='game'?((x.game&&x.game.attempts)||[]).length:(x.tries||[]).length):0;
          return '<td><button class="td-cell" style="background:'+c+'" data-cell="'+m.sid+'|'+i+'"'+(st==='none'?' disabled':'')+'>'+ic+(tries>1?'<sup>'+tries+'</sup>':'')+'<small>'+(x&&x.timeMs?CR.msFmt(x.timeMs):'')+'</small></button></td>'; }).join('')+
        '<td>'+(s?s.points+'/'+s.maxPts:'—')+'</td><td>'+(s?CR.msFmt(s.timeMs):'—')+'</td><td><span class="td-tag" style="background:'+tag.c+'">'+tag.t+'</span></td></tr>').join('')+'</table></div></div>';
    // per-question analysis
    h+='<div class="td-qs">'+a.items.map((it,i)=>{ const q=CR.questionStats(works,a,i);
      return '<div class="panel td-qc"><div class="td-qh"><b>'+(it.kind==='game'?'🎮 '+esc(gname(it.gid)):'Q'+(i+1)+' · '+esc(it.q.topic||''))+'</b></div><div class="td-qt">'+esc(it.kind==='game'?'':it.q.text).slice(0,140)+'</div>'+
        '<div class="td-qm"><span><b>'+pct(q.correctPct)+'</b> solved</span><span><b>'+pct(q.firstPct)+'</b> first try</span><span><b>'+CR.msFmt(q.medianMs)+'</b> median time</span><span><b>'+(q.avgTries==null?'—':q.avgTries.toFixed(1))+'</b> '+(it.kind==='game'?'attempts':'tries')+' avg</span><span><b>'+q.hints+'</b> hints</span></div>'+
        (q.review?'<div class="td-alert" style="color:#8e44ad">✍ '+q.review+' written answer(s) waiting for your grading — click the purple cells.</div>':'')+(q.wrong.length?'<div class="td-mis"><b>'+(it.kind!=='game'&&it.q.type==='param'?'Types of mistakes (each student had different numbers)':'Most common wrong answers')+'</b>'+q.wrong.map(([v,n])=>'<div>'+esc(v)+' <span>× '+n+'</span></div>').join('')+'</div>':'')+
        (q.correctPct!=null&&q.correctPct<0.5&&q.tried>=2?'<div class="td-alert">⚠ Most of the class struggled — worth re-teaching.</div>':'')+'</div>'; }).join('')+'</div>';
    $('tdBody').innerHTML=h;
    $('mA').onchange=e=>{ AID=e.target.value; Monitor(); }; $('mRef').onclick=()=>Monitor();
    $('mCsv').onclick=()=>csv(a,sums);
    V().querySelectorAll('[data-cell]').forEach(b=>b.onclick=()=>{ const [sid,i]=b.dataset.cell.split('|'); Detail(a,sums.find(x=>x.m.sid===sid),+i); });
    V().querySelectorAll('[data-stu]').forEach(b=>b.onclick=e=>{ e.preventDefault(); Student(a,sums.find(x=>x.m.sid===b.dataset.stu),medT); }); }

  function Detail(a,row,i){ const d=$('tdDrawer'); d.classList.add('open'); const it=a.items[i], x=(row.w.items||{})[i]||{}, st=CR.itemStatus(x,it);
    let h='<div class="td-dh"><h3>'+esc(row.m.nick)+' · '+(it.kind==='game'?'🎮 '+esc(gname(it.gid)):'Q'+(i+1))+'</h3><button class="pc-btn" id="dX">✕</button></div><p><span class="td-tag" style="background:'+STC[st][1]+'">'+STC[st][2]+'</span> · time on task <b>'+CR.msFmt(x.timeMs)+'</b>'+(x.hints?' · hints used <b>'+x.hints+'</b>':'')+'</p>';
    const ev=[];
    if(it.kind==='game'){ (x.game&&x.game.attempts||[]).forEach((g,k)=>ev.push({t:g.t,h:'<b>Attempt '+(k+1)+'</b> — '+Object.entries(g.p||{}).map(([kk,v])=>esc(kk)+' = <b>'+esc(v)+'</b>').join(', ')+(g.msg?' → '+(g.ok?'✔ ':g.ok===null?'':'✘ ')+esc(g.msg==='win'?'won':g.msg):'')}));
      h+='<p class="td-small">Each attempt shows the settings the student chose before pressing go — you can see whether they reasoned toward the answer or changed things at random.</p>'; }
    else { const q=CR.poolQ(it,row.w,i)||it.q, inst=CR.instance(q,row.w.sid+'|'+a.id+'|'+i);
      h+='<div class="td-qbox"><b>Their version:</b> '+esc(inst.text)+(inst.answer!=null?'<br><b>Correct answer:</b> '+CR.fmt(inst.answer)+' '+esc(q.unit||''):'')+(q.type==='mc'?'<br><b>Correct:</b> '+esc(q.choices[q.correct]):'')+'</div>';
      (x.hintAt||[]).forEach((t,k)=>ev.push({t,h:'💡 Opened hint '+(k+1)+': <i>'+esc((inst.hints||[])[k]||'')+'</i>'}));
      (x.tries||[]).forEach((tr,k)=>ev.push({t:tr.t,h:(q.type==='text'?'✍️ <b>Submitted</b>':(tr.ok?'✔':'✘')+' <b>Answered '+esc(q.type==='mc'?q.choices[tr.v]:CR.fmt(+tr.v))+'</b>')+(tr.w?'<div class="td-work">Thinking at that moment: “'+esc(tr.w)+'”</div>':'')}));
      if(x.working) h+='<div class="td-work"><b>Final written thinking:</b> “'+esc(x.working)+'”</div>';
      if(q.type==='text') h+='<div class="td-work"><b>Answer:</b> “'+esc(x.answer||'')+'”</div><div class="td-model"><b>Model answer:</b> '+esc(q.solution||'')+'</div><div class="td-grade"><input id="gC" placeholder="Comment for the student" value="'+esc(x.comment||'')+'"><button class="gbtn" data-g="1">✔ Correct</button><button class="gbtn sec" data-g="0">✘ Needs work</button></div>'; }
    ev.sort((p,q)=>p.t-q.t); h+='<ol class="td-tl">'+ev.map(e=>'<li><span>'+CR.msFmt(e.t)+'</span>'+e.h+'</li>').join('')+'</ol>'+(ev.length?'':'<p>No activity yet.</p>');
    d.innerHTML=h; $('dX').onclick=()=>d.classList.remove('open');
    d.querySelectorAll('[data-g]').forEach(b=>b.onclick=async()=>{ await ClassDB.saveGrade(CLS,a.id+'_'+row.w.sid,i,{ok:b.dataset.g==='1',comment:$('gC').value.trim(),ts:Date.now()}); d.classList.remove('open'); Monitor(); }); }

  function Student(a,row,medT){ const d=$('tdDrawer'); d.classList.add('open'); const s=row.s;
    if(!s){ d.innerHTML='<div class="td-dh"><h3>'+esc(row.m.nick)+'</h3><button class="pc-btn" id="dX">✕</button></div><p>Hasn\'t opened this assignment yet.</p>'; $('dX').onclick=()=>d.classList.remove('open'); return; }
    const ins=[], items=a.items, w=row.w;
    if(medT&&s.timeMs) ins.push(s.timeMs<medT?'Works <b>'+Math.round((1-s.timeMs/medT)*100)+'% faster</b> than the class median.':'Takes <b>'+Math.round((s.timeMs/medT-1)*100)+'% longer</b> than the class median.');
    const qIdx=items.map((it,i)=>i).filter(i=>items[i].kind!=='game');
    const hintQ=qIdx.filter(i=>((w.items||{})[i]||{}).hints>0).length; if(hintQ) ins.push('Used hints on <b>'+hintQ+' of '+qIdx.length+'</b> questions.');
    const guessQ=qIdx.filter(i=>{ const tr=((w.items||{})[i]||{}).tries||[]; return tr.some((t,k)=>k&&!tr[k-1].ok&&t.t-tr[k-1].t<8000); }); if(guessQ.length) ins.push('Re-answered within seconds after a wrong answer on '+guessQ.map(i=>'Q'+(i+1)).join(', ')+' — possible guessing.');
    const noWork=qIdx.filter(i=>items[i].q.type!=='text'&&((w.items||{})[i]||{}).tries&&((w.items||{})[i]).tries.length&&!((w.items||{})[i]).working).length; if(noWork) ins.push('Didn\'t write their thinking on <b>'+noWork+'</b> answered question(s).');
    const gm=items.map((it,i)=>i).filter(i=>items[i].kind==='game'); gm.forEach(i=>{ const g=((w.items||{})[i]||{}).game; if(g&&g.attempts.length) ins.push(gname(items[i].gid)+': '+(g.won?'won after <b>'+g.attempts.length+'</b> attempt(s)':'<b>'+g.attempts.length+'</b> attempts, not won yet')+'.'); });
    d.innerHTML='<div class="td-dh"><h3>'+esc(row.m.nick)+'</h3><button class="pc-btn" id="dX">✕</button></div><p><span class="td-tag" style="background:'+row.tag.c+'">'+row.tag.t+'</span></p>'+
      '<div class="td-tiles">'+[['Score',s.points+'/'+s.maxPts],['Solved',pct(s.accuracy)],['First try',pct(s.firstRate)],['Time',CR.msFmt(s.timeMs)],['Tries',s.attempts],['Hints',s.hints]].map(([l,v])=>'<div class="td-tile"><b>'+v+'</b><span>'+l+'</span></div>').join('')+'</div>'+
      '<h4>What the data says</h4><ul class="td-ins">'+ins.map(x=>'<li>'+x+'</li>').join('')+'</ul><p class="td-small">Click a cell in the grid to see this student\'s step-by-step timeline for that item.</p>';
    $('dX').onclick=()=>d.classList.remove('open'); }

  function csv(a,sums){ const cols=['Student','Score','Max','Accuracy','Time (s)','Tries','Hints','Pattern',...a.items.map((it,i)=>it.kind==='game'?'Game '+(i+1)+' '+it.gid:'Q'+(i+1)),...a.items.map((it,i)=>'Time '+(i+1)+' (s)')];
    const rows=sums.map(({m,w,s,tag})=>[m.nick,s?s.points:'',s?s.maxPts:'',s&&s.accuracy!=null?Math.round(s.accuracy*100)+'%':'',s?Math.round(s.timeMs/1000):'',s?s.attempts:'',s?s.hints:'',tag.t,...a.items.map((it,i)=>STC[CR.itemStatus(w&&(w.items||{})[i],it)][2]),...a.items.map((it,i)=>{ const x=w&&(w.items||{})[i]; return x&&x.timeMs?Math.round(x.timeMs/1000):''; })]);
    const text=[cols,...rows].map(r=>r.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(',')).join('\n');
    const el=document.createElement('a'); el.href=URL.createObjectURL(new Blob(['﻿'+text],{type:'text/csv'})); el.download=(a.title||'assignment').replace(/[^\w-]+/g,'_')+'.csv'; document.body.appendChild(el); el.click(); el.remove(); }

  /* ================= DEMO SCHOOL (realistic sample data, encrypted like real data) ================= */
  const Demo={ async school(){
      const pass='demo-'+Vault.code(16), st=ClassDB._store, now=Date.now(), D=864e5;
      const r=await ClassDB.createSchool({name:'Riverside Public School (demo)',adminName:'Mrs. Anitha Rao',pass});
      const K=Vault.ring.school(r.id).key; Vault.ring.putSchool(r.id,{demo:1}); if(st.hold) st.hold(true);
      try{
      for(const [uid,name,days] of [['demo-t-clark','Mr. David Clark',41],['demo-t-menon','Ms. Priya Menon',38]]) await st.set('schools/'+r.id+'/teachers/'+uid,{uid,role:'teacher',joined:now-days*D,token:'demo',nameBox:await Vault.enc(K,name)});
      const adminT=await st.get('schools/'+r.id+'/teachers/'+ClassDB.uid()); if(adminT){ adminT.joined=now-45*D; await st.set('schools/'+r.id+'/teachers/'+ClassDB.uid(),adminT); }
      // school question bank: the sample questionnaires (as if a teacher uploaded them) + a few templates
      for(const q of DEMO_BANK()) await ClassDB.saveBank(q);
      const T=id=>JSON.parse(JSON.stringify(CR.TEMPLATES.find(q=>q.id===id))), G=gid=>({kind:'game',gid}), Q=id=>({kind:'q',q:T(id)}), law=id=>(GAMES.find(g=>g.id===id)||{}).law||id;
      const P=(gid,n)=>Array.from({length:n},(_,j)=>CR.poolItem(gid,n,j,law(gid)));
      const forces={title:'Forces & motion — week 2',notes:'Show your working for every question.',items:[Q('t-newton'),Q('t-eqm'),G('fma'),...P('newton',3)]};
      const energy={title:'Energy check-in',notes:'Quick check before the unit test.',items:[Q('t-energy'),Q('t-work'),...P('energy',3)]};
      const CL=[
        {name:'Grade 8A — Physics',teacher:'Mrs. Anitha Rao',uid:ClassDB.uid(),n:28,skill:0.66,weak:{},as:[forces,energy]},
        {name:'Grade 8B — Physics',teacher:'Mr. David Clark',uid:'demo-t-clark',n:26,skill:0.56,weak:{energy:-0.3,workenergy:-0.18},as:[forces,energy]},
        {name:'Grade 9A — Physics',teacher:'Ms. Priya Menon',uid:'demo-t-menon',n:30,skill:0.7,weak:{kirchhoff:-0.3},as:[
          {title:'Electricity unit test',notes:'Calculators allowed.',items:[Q('t-ohm'),Q('t-parallel'),...P('kirchhoff',3),G('ohm')]},
          {title:'Light & optics practice',notes:'',items:[Q('t-mc-prism'),...P('snell',3),G('reflection')]}]},
        {name:'Grade 10 — Science',teacher:'Mrs. Anitha Rao',uid:ClassDB.uid(),n:24,skill:0.62,weak:{faraday:-0.26},as:[
          {title:'Gas laws & heat',notes:'',items:[Q('t-gas'),...P('gaslaw',3),...P('cooling',2)]},
          {title:'Magnetism quiz',notes:'Explain your thinking in the last question.',items:[...P('faraday',3),...P('fleming',2),Q('t-text-float')]}]}];
      const R=CR.rng('riverside-demo'), pick=a=>a[Math.floor(R()*a.length)], names=DEMO_NAMES.slice().sort(()=>R()-0.5); let ni=0, first=null;
      for(const [ci,C] of CL.entries()){
        const cls=await ClassDB.createClass(C.name,{teacherUid:C.uid,teacherName:C.teacher,created:now-(30-ci)*D}); if(!first) first=cls.code; CLS=cls.code;
        const studs=[]; for(let k=0;k<C.n;k++){ const nick=names[ni++%names.length]; const sid='demo-'+cls.code.toLowerCase()+'-'+k; studs.push({sid,nick,a:Math.max(0.1,Math.min(0.99,C.skill+(R()+R()+R()-1.5)*0.5)),guess:R()<0.08,hintsy:R()<0.1}); await ClassDB.addMember(cls.code,{sid,nick,uid:sid,joined:now-(28-ci-R()*3)*D}); }
        for(const [ai,spec] of C.as.entries()){
          const a=await ClassDB.saveAssignment(cls.code,{...JSON.parse(JSON.stringify(spec)),due:new Date(now+(ai?4:-5)*D).toISOString().slice(0,10),maxTries:3,requireWorking:false,created:now-(ai?5:13)*D});
          if(CR.hasPool(a)){ await allocate(a,false); await ClassDB.saveAssignment(cls.code,a); }
          for(const S of studs){ if(R()<(ai?0.12:0.05)) continue;                                  // a few have not started
            const pa=CR.personal(a,S.sid,a.alloc?a.alloc[S.sid]:0), partial=ai&&R()<0.15;
            const t0=a.created+R()*(ai?3:6)*D; let clock=0;
            const w={aid:a.id,sid:S.sid,nick:S.nick,code:cls.code,started:t0,items:{}}; if(CR.hasPool(a)){ w.k=a.alloc[S.sid]; w.qs={}; }
            for(const [i,it] of pa.items.entries()){ if(partial&&i>=Math.ceil(pa.items.length/2)) break;
              const gid=it.kind==='game'||it.pool?it.gid:(it.q&&it.q.game), eff=S.a+(C.weak[gid]||0)+(R()-0.5)*0.22, base=(35+R()*55)*1000*(2.0-1.5*S.a);
              if(it.pool) w.qs[i]=it.q.id;
              if(it.kind==='game'){ const g=GAMES.find(x=>x.id===it.gid)||{}, n=eff>0.8?1+Math.floor(R()*2):eff>0.6?2+Math.floor(R()*3):4+Math.floor(R()*5), won=eff>0.3||R()<0.4, att=[];
                for(let k=0;k<n;k++){ const p={}; (g.controls||[]).forEach(c=>{ const v=c.options?pick(c.options):+(c.min+Math.floor(R()*((c.max-c.min)/c.step+1))*c.step).toFixed(2); p[c.label]=c.options?v:v+(c.unit||''); }); const last=k===n-1&&won;
                  att.push({p,t:Math.round(base*1.4*(k+1)/n),ts:t0,msg:last?'win':pick(['Not quite','Too far','Too little','Missed!']),ok:last?true:false}); }
                w.items[i]={timeMs:Math.round(base*1.4),game:{attempts:att,won,misses:won?n-1:n,winT:won?Math.round(base*1.4):null}}; clock+=base*1.4; continue; }
              const q=it.q, inst=CR.instance(q,S.sid+'|'+a.id+'|'+i), x={timeMs:Math.round(base),hints:0,tries:[],hintAt:[],vals:inst.vals};
              if(q.type==='text'){ const good=eff>0.55; x.answer=good?pick(DEMO_TEXT.good):pick(DEMO_TEXT.weak); x.submitted=t0+clock+base; x.tries=[{v:x.answer,ok:null,t:x.timeMs}]; w.items[i]=x; clock+=base;
                if(R()<0.7) await ClassDB.saveGrade(cls.code,a.id+'_'+S.sid,i,{ok:good,comment:good?pick(['Clear explanation — well done!','Good, you linked it to displaced water.']):pick(['Think about how much water the ship pushes aside.','Look again at the idea of displacement.'])});
                continue; }
              const right=q.type==='mc'?String(q.correct):inst.answer, wrongs=q.type==='mc'?[0,1,2,3].filter(k=>k!==q.correct).map(String):[+(right*10).toPrecision(3),+(right/2).toPrecision(3),+(right*1.6).toPrecision(3),+(right+ (Math.abs(right)>2?3:0.4)).toPrecision(3)];
              let plan=eff>0.72?(R()<0.9?['ok']:['bad','ok']):eff>0.58?(R()<0.6?['ok']:['bad','ok']):eff>0.45?(R()<0.45?['h','bad','ok']:R()<0.6?['bad','bad','ok']:['bad','bad','bad']):(R()<0.4?['h','bad','bad','ok']:['h','bad','bad','bad']);
              if(S.guess) plan=eff>0.6?['bad','bad','ok']:['bad','bad','bad']; if(S.hintsy&&plan[0]!=='h') plan=['h',...plan];
              let t=0, wi=0; plan.forEach(step=>{ t+=base/plan.length; if(step==='h'){ x.hints++; x.hintAt.push(Math.round(t)); return; }
                const ok=step==='ok', v=ok?right:wrongs[(wi++)%wrongs.length];
                x.tries.push({v,ok,t:Math.round(S.guess?base*0.25+x.tries.length*4000:t),ts:t0+clock+t,w:S.guess?'':ok?pick(DEMO_WORK.good):pick(DEMO_WORK.weak)}); });
              if(plan.filter(z=>z!=='h').length>=3&&plan.at(-1)!=='ok') x.closed=true; x.working=(x.tries.slice(-1)[0]||{}).w||''; w.items[i]=x; clock+=base; }
            w.updated=t0+clock; await ClassDB.saveWork(cls.code,w); } } }
      CLS=first;
      // a second, separate school on the same server — to show that schools cannot see each other
      const l=await ClassDB.createSchool({name:'Lakeview Academy (demo)',adminName:'Mr. Omar Siddiqui',pass:'demo-'+Vault.code(16)}); Vault.ring.putSchool(l.id,{demo:1});
      const lq=CR.csvToQuestions(['type,topic,game,question,answer,unit,tolerance,choices,correct,variables,formula,hint,solution,points',
        'number,Lakeview — Pressure,pascal,LAKEVIEW ONLY: A 600 N force acts on 0.2 m². What is the pressure?,3000,Pa,2,,,,,P = F ÷ A,P = 600 ÷ 0.2 = 3000 Pa,10',
        'choice,Lakeview — Sound,echo,LAKEVIEW ONLY: Sound travels fastest in…,,,,Air|Water|Steel|A vacuum,C,,,Particles closer together,Steel — its particles are tightly packed.,10',
        'written,Lakeview — Project,stefan,LAKEVIEW ONLY: Describe our school solar-cooker project results.,,,,,,,,,Teacher grades it,10'].join('\n')).questions;
      for(const q of lq) await ClassDB.saveBank(q);
      const lc=await ClassDB.createClass('Lakeview Grade 9 — Physics',{teacherName:'Mr. Omar Siddiqui'});
      for(let k=0;k<12;k++) await ClassDB.addMember(lc.code,{sid:'demo-lake-'+k,nick:names[(ni+k)%names.length],uid:'demo-lake-'+k});
      ClassDB.setSchool(r.id);
      } finally { if(st.hold) st.hold(false); }
      return r.id; } };
  const DEMO_NAMES=['Aarav S','Aditi R','Advik M','Aisha K','Ananya P','Arjun N','Avni T','Bella C','Caleb W','Chloe B','Daniel O','Dev J','Diya G','Emma L','Ethan H','Farhan Q','Gauri V','Grace F','Harini S','Harper D','Isaac P','Ishaan R','Jaya L','Jayden M','Kabir A','Kavya N','Krishna T','Laila Z','Leo G','Liam B','Lucas F','Maya R','Meera K','Mia J','Mohammed I','Naina P','Neel C','Nikhil V','Noah S','Olivia T','Pranav D','Priya M','Rahul K','Ravi S','Reyansh B','Riya C','Rohan P','Saanvi G','Sahil A','Samuel O','Sara H','Shreya N','Siddharth R','Sofia L','Sneha V','Tanvi J','Tara W','Uday K','Vihaan M','Vikram T','Yash P','Zara F','Zoya Q','Aaliyah B','Abhinav C','Akash D','Amelia E','Anika F','Aryan G','Ava H','Bhavya I','Carter J','Charlotte K','Darsh L','Eesha M','Elijah N','Esha O','Gabriel P','Hannah Q','Ira R','Ishita S','Jack T','Janvi U','Kiara V','Lakshmi W','Lily X','Madhav Y','Manav Z','Navya A','Nora B','Om C','Pari D','Parth E','Rhea F','Ruhi G','Ryan H','Sai I','Samaira J','Shaurya K','Siya L','Sophia M','Swara N','Tejas O','Trisha P','Varun Q','Vedant R','Zain S','Zoe T'];
  const DEMO_WORK={good:['Wrote the formula first, then put in my numbers','Used the formula from the Study corner, units checked','Rearranged the formula for the unknown, then substituted','Converted cm to m first, then used the formula'],weak:['not sure','I multiplied them','tried the formula','guessed','used the numbers given']};
  const DEMO_TEXT={good:['The ship is hollow, so it pushes aside a lot of water. That water weighs as much as the ship, so it floats. The nail is small and pushes aside very little water.','A ship displaces water equal to its own weight before it sinks very far, because of its shape. A nail is solid and dense, so it sinks.'],weak:['because it is big','the ship has a motor','steel floats if it is flat']};
  // a ready-made school bank so the demo shows how uploaded questionnaires look
  function DEMO_BANK(){ const csv=['type,topic,game,question,answer,unit,tolerance,choices,correct,variables,formula,hint,solution,points',
      'number,Acceleration,fma,A car speeds up from rest to 20 m/s in 8 s. What is its acceleration?,2.5,m/s²,2,,,,,a = (v − u) ÷ t,a = 20 ÷ 8 = 2.5 m/s²,10',
      'choice,Inertia,newton,Which object has the most inertia?,,,,A 2 kg football|A 7 kg bowling ball|A feather|They are all equal,B,,,Inertia depends on mass,The bowling ball has the most mass.,10',
      'random,Momentum,momentum,"A {m} kg ball moves at {v} m/s. What is its momentum?",,kg·m/s,2,,,m = 0.2..2 step 0.1; v = 2..20 step 1,m*v,p = m × v,p = {m} × {v} = {ans} kg·m/s,10',
      'number,Resistors in parallel,kirchhoff,What is the total resistance of 3 Ω and 6 Ω in parallel?,2,Ω,2,,,,,Product over sum,R = 18 ÷ 9 = 2 Ω,10',
      'random,Electric power,joule,"A {R} Ω heater runs on {V} V. What is its power?",,W,2,,,V = 6..240 step 6; R = 10..200 step 10,V^2/R,P = V² ÷ R,P = {V}² ÷ {R} = {ans} W,10',
      'written,Household circuits,kirchhoff,Why are household appliances connected in parallel rather than in series?,,,,,,,,What happens to the others if one is switched off?,"Each appliance gets the full mains voltage and can be switched on or off on its own.",10',
      'number,Total internal reflection,tir,What is the critical angle for light going from glass (n = 1.5) into air?,41.81,°,2,,,,,sin c = 1 ÷ n,c = sin⁻¹(1 ÷ 1.5) = 41.81°,10',
      'number,Specific heat,thermo,How much heat raises 2 kg of water from 20 °C to 70 °C? (c = 4200 J/kg·°C),420000,J,2,,,,,Q = m × c × ΔT,Q = 2 × 4200 × 50 = 420 000 J,10'].join('\n');
    return CR.csvToQuestions(csv).questions.map((q,i)=>({...q,updated:Date.now()-i*36e5})); }

  return { open, Demo };
})();
