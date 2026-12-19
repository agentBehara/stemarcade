// Exam-style worksheet maker. Reads the same question files as the Teacher Board (teach/exam-<country>-<subject>.js),
// builds a printable sheet with an answer key. Everything happens in the browser; settings live only in the URL.
(function(){
'use strict';
const $=id=>document.getElementById(id);
const SUBJ=[['phy','Physics'],['chem','Chemistry'],['bio','Biology'],['math','Maths']];
const NAME={}, SUBOF={}; (window.TEACH_INDEX?TEACH_INDEX.topics:[]).forEach(t=>{ NAME[t.i]=t.n; SUBOF[t.i]=t.s; });
const ORDER={}; (window.TEACH_INDEX?TEACH_INDEX.topics:[]).forEach((t,i)=>ORDER[t.i]=i);
const esc=x=>String(x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const LOADED={};
function load(c){ // all four subject files for a country
  return Promise.all(SUBJ.map(([s])=>{ const f='/teach/exam-'+c+'-'+s+'.js'; if(LOADED[f]) return LOADED[f];
    return LOADED[f]=new Promise(res=>{ const el=document.createElement('script'); el.src=f; el.onload=res; el.onerror=res; document.head.appendChild(el); }); }));
}
const course=tag=>tag.replace(/\s+style$/,'').replace(/\s*·.*$/,'').trim();
// seeded shuffle so a shared link gives the same sheet
function rng(seed){ let x=(seed>>>0)||1; return ()=>{ x^=x<<13; x>>>=0; x^=x>>>17; x^=x<<5; x>>>=0; return x/4294967296; }; }
function shuffle(a,r){ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(r()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }

const P=new URLSearchParams(location.search);
const st={ c:P.get('c')||'uk', crs:P.get('course')||'', t:new Set((P.get('t')||'').split(',').filter(Boolean)), n:+P.get('n')||10,
  mcq:P.get('mcq')!=='0', sa:P.get('sa')!=='0', key:P.get('key')!=='0', keyonly:P.get('ko')==='1', seed:+P.get('seed')||Math.floor(Math.random()*1e6), ttl:P.get('title')||'' };
if(!['uk','ib','us','in'].includes(st.c)) st.c='uk';

function pool(){ const E=(window.TB_EXAM||{})[st.c]||{}, by={}; // course -> {topic -> [questions]}
  for(const id in E) for(const q of E[id]){ const k=course(q.tag); ((by[k]=by[k]||{})[id]=by[k][id]||[]).push(q); }
  return by; }

function drawCourses(){ const by=pool(), names=Object.keys(by).sort((a,b)=>count(by[b])-count(by[a]));
  function count(o){ return Object.values(o).reduce((s,a)=>s+a.length,0); }
  if(!names.includes(st.crs)) st.crs=names[0]||'';
  $('crs').innerHTML=names.map(n=>`<option value="${esc(n)}"${n===st.crs?' selected':''}>${esc(n)} (${count(by[n])})</option>`).join('');
  drawTopics(); }

function drawTopics(){ const T=pool()[st.crs]||{}, ids=Object.keys(T).sort((a,b)=>(ORDER[a]??1e9)-(ORDER[b]??1e9));
  for(const id of [...st.t]) if(!T[id]) st.t.delete(id);
  let h=''; for(const [s,sn] of SUBJ){ const g=ids.filter(i=>SUBOF[i]===s); if(!g.length) continue;
    h+=`<div class="grp">${sn}</div>`+g.map(i=>`<label><input type="checkbox" value="${i}"${st.t.has(i)?' checked':''}><span>${esc(NAME[i]||i)} <small>(${T[i].length})</small></span></label>`).join(''); }
  $('tps').innerHTML=h||'<div class="note">No questions for this course yet.</div>';
  $('tps').querySelectorAll('input').forEach(b=>b.onchange=()=>{ b.checked?st.t.add(b.value):st.t.delete(b.value); render(); });
  render(); }

function parts(q){ // "(a) ... [2] (b) ..." -> separate lines
  return String(q).split(/\s(?=\([a-h]\)\s)/).map(x=>x.trim()).filter(Boolean); }

function pick(){ const T=pool()[st.crs]||{}, r=rng(st.seed);
  // round-robin across chosen topics so a sheet covers them evenly
  const lists=shuffle([...st.t].filter(i=>T[i]),r).map(i=>shuffle(T[i].filter(q=>q.k==='mcq'?st.mcq:st.sa).map(q=>Object.assign({id:i},q)),r));
  const out=[]; let more=true; while(out.length<st.n&&more){ more=false; for(const l of lists){ if(l.length&&out.length<st.n){ out.push(l.shift()); more=true; } } }
  return out.sort((a,b)=>(a.k===b.k?0:a.k==='mcq'?-1:1)); } // multiple choice first, then structured

function render(){ syncUrl();
  const sh=$('sheet'), qs=(st.t.size&&(st.mcq||st.sa))?pick():[];
  if(!qs.length){ sh.className='sheet'; sh.innerHTML='<div class="empty">Choose a course and at least one topic.</div>'; $('prt').disabled=true; return; }
  $('prt').disabled=false;
  const marks=qs.reduce((s,q)=>s+(q.k==='mcq'?1:(+q.t||0)),0);
  const topics=[...new Set(qs.map(q=>NAME[q.id]||q.id))];
  const head=`<h2>${esc(st.ttl||st.crs+' style practice')}</h2>
    <p class="sub">${esc(topics.length>4?topics.slice(0,4).join(', ')+' and '+(topics.length-4)+' more':topics.join(', '))} · ${qs.length} questions · ${marks} marks</p>`;
  let body='';
  if(!st.keyonly){
    body+=`<div class="fields"><div>Name<span></span></div><div>Class<span></span></div><div>Date<span></span></div></div>
      <div class="instr">Answer all questions. For multiple choice, circle one letter (1 mark each). Marks for structured questions are shown in [brackets]. Show your working.</div><ol class="qs">`;
    qs.forEach((q,i)=>{ body+=`<li><div class="qh"><span class="qn">${i+1}.</span><div>`;
      if(q.k==='mcq') body+=`${esc(q.q)}</div><span class="tag">[1]</span></div><div class="opts">${q.o.map((o,k)=>`<div>${'ABCD'[k]}. ${esc(o)}</div>`).join('')}</div>`;
      else { const p=parts(q.q); body+=`${esc(p[0])}</div><span class="tag">[${+q.t||''}]</span></div>`+p.slice(1).map(x=>`<div class="part">${esc(x)}</div>`).join('')+
        `<div class="lines">${'<i></i>'.repeat(Math.min(14,Math.max(3,Math.round((+q.t||2)*1.6))))}</div>`; }
      body+='</li>'; });
    body+=`</ol><p class="tot">Total: ____ / ${marks}</p>`; }
  if(st.key||st.keyonly){
    body+=`<div class="key"><h2>Answer key</h2><p class="sub">${esc(st.ttl||st.crs+' style practice')} · for the teacher</p><ol class="qs">`;
    qs.forEach((q,i)=>{ body+=`<li><div class="qh"><span class="qn">${i+1}.</span><div>`+(q.k==='mcq'
      ?`<b>${'ABCD'[q.a]}</b> — ${esc(q.o[q.a])}${q.e?'<br><small>'+esc(q.e)+'</small>':''}`
      :esc(q.m||''))+`</div><span class="tag">${esc(NAME[q.id]||q.id)}</span></div></li>`; });
    body+='</ol></div>'; }
  body+=`<p class="foot">STEM Arcade · stemarcade.org/worksheet · Original questions in the style of ${esc(st.crs)}; not official exam papers. Free to copy for classroom use.</p>`;
  sh.className='sheet'+(st.keyonly?' keyonly':''); sh.innerHTML=head+body; }

function syncUrl(){ const p=new URLSearchParams({c:st.c,course:st.crs}); if(st.t.size) p.set('t',[...st.t].join(','));
  p.set('n',st.n); p.set('seed',st.seed); if(!st.mcq) p.set('mcq','0'); if(!st.sa) p.set('sa','0'); if(!st.key) p.set('key','0'); if(st.keyonly) p.set('ko','1'); if(st.ttl) p.set('title',st.ttl);
  history.replaceState(null,'','?'+p.toString()); }

function start(){ $('cty').value=st.c; $('num').value=st.n; $('mcq').checked=st.mcq; $('sa').checked=st.sa; $('key').checked=st.key; $('keyonly').checked=st.keyonly; $('ttl').value=st.ttl;
  $('tps').innerHTML='<div class="note">Loading questions…</div>';
  load(st.c).then(drawCourses); }
$('cty').onchange=()=>{ st.c=$('cty').value; st.crs=''; st.t.clear(); start(); };
$('crs').onchange=()=>{ st.crs=$('crs').value; st.t.clear(); drawTopics(); };
$('all').onclick=()=>{ Object.keys(pool()[st.crs]||{}).forEach(i=>st.t.add(i)); drawTopics(); };
$('none').onclick=()=>{ st.t.clear(); drawTopics(); };
$('num').onchange=()=>{ st.n=Math.max(1,Math.min(40,Math.round(+$('num').value)||10)); $('num').value=st.n; render(); };
['mcq','sa','key','keyonly'].forEach(k=>$(k).onchange=()=>{ st[k]=$(k).checked; render(); });
$('ttl').oninput=()=>{ st.ttl=$('ttl').value.slice(0,80); render(); };
$('shuf').onclick=()=>{ st.seed=Math.floor(Math.random()*1e6); render(); };
$('prt').onclick=()=>window.print();
$('lnk').onclick=()=>{ const u=location.href; (navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(()=>{ $('lnkmsg').textContent='Copied.'; },()=>{ $('lnkmsg').textContent=u; }); setTimeout(()=>$('lnkmsg').textContent='',4000); };
start();
})();
