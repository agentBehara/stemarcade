// STEM Arcade Teacher Board: type a law or an example, get an animated scene, formula, talking points and practice problems
// with worked solutions. Everything runs in the browser.
// Files:  teach/t-<id>.js = one topic: params, examples, calc, vals, talk, draw, problems, parse + its strings in 6 languages.
//                           Loaded on first use (script tag, one cached promise per file), preloaded on hover/suggestion.
//         The manifest, generated from the topic files by /home/claude/t/teach-manifest.js (never edit by hand):
//           teach/index.js         with the page: id, subject, file, short formula, English name, unit hints, route boosts, example ids
//           teach/names-<lang>.js  with the page when the board is not in English: topic names in that language
//           teach/kw-<pool>.js     prompt words by script (latin, hi, te, ta, kn): fetched when the prompt box is used; a word in a script
//                                  can only match a prompt that contains that script, so latin + the prompt's scripts is always enough
//           teach/ex-<lang>.js     example names for the suggestion list: fetched when the prompt box is used
//         teach-i18n.js   = shared page strings and shared prompt words (planets, factors, units) for es, hi, te, ta, kn.
// Topic files use the helpers on window.TB (drawing, formatting, seeded random, translation).
(function(){
'use strict';
const $=id=>document.getElementById(id);
const fmt=(x,d)=>{ if(!isFinite(x)) return '—'; const a=Math.abs(x); if(d==null) d=a>=100?0:a>=10?1:a>=1?2:3; return (+x.toFixed(d)).toLocaleString('en-US',{maximumFractionDigits:d}); };
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const RAD=Math.PI/180;
let seed=1; const rnd=()=>{ seed=(seed*16807)%2147483647; return (seed-1)/2147483646; };
const pick=(a)=>a[Math.floor(rnd()*a.length)];
const rint=(a,b,s=1)=>a+s*Math.floor(rnd()*((b-a)/s+1));

// ---------- language ----------
// shared English strings; every topic's own strings come from its file (teach/t-<id>.js, i18n.en) under the key "<id>.<key>"
const EN={
'ui.docTitle':'STEM Arcade — Teacher Board','ui.h1':'Teacher Board','ui.lang':'Language',
'ui.light':'☀️ Light board','ui.dark':'🌙 Dark board','ui.themeTip':'Switch between a dark and a light board',
'ui.full':'⛶ Full screen','ui.fullTip':'Show the board full screen for a projector',
'ui.sub':'Type a law or a real-world example. The scene loads instantly with the formula, talking points and practice problems.',
'ui.askAria':'Describe a law or an example','ui.ph':'Try: a 60 kg skater pushed with 120 N on ice','ui.go':'Show it','ui.canvas':'Animated scene',
'ui.pause':'⏸ Pause','ui.play':'▶ Play','ui.slow':'🐢 Slow motion','ui.replay':'↺ Replay','ui.reset':'Reset numbers','ui.resetTip':"Back to this example's own numbers",
'ui.bank':"Practice bank",'ui.lv1':"Warm-up",'ui.lv2':"Standard",'ui.lv3':"Challenge",'ui.check':"Check",'ui.hint':"Hint",'ui.sol':"Solution",'ui.next':"Next question",'ui.ans':"Your answer",'ui.ws':"Make a printable worksheet",'ui.ansIs':"Answer: {v}",'ui.right2':"Correct!",'ui.again':"Not yet. Try again, or open a hint.",'ui.streak':"Streak: {n}",'ui.best':"best {n}",'ui.concepts':"Check your understanding",'ui.bankNote':"New numbers every time. Answers are checked in this browser; your streaks stay on this device only.",'ui.near':"Close. Check your rounding: give {d} significant figures.",'ui.free':"STEM Arcade is free. We never ask for payments, card or bank details, passwords or one-time codes.",'ui.safety':"Free app & scam safety",'ui.law':'Law','ui.now':'On the board now','ui.explain':'Explain it','cur.all':'All countries','cur.in':'India (NCERT)','cur.us':'United States','ui.vCourses':'Courses','ui.exam':'Exam-style practice','ui.examEn':'Exam questions are in English.','ui.examNote':'Original questions written in the style of each exam; not official papers.','ui.marks':'{n} marks','ui.showMs':'Show mark scheme','ui.hideMs':'Hide mark scheme','ui.right':'Correct.','ui.wrong':'Not quite.','ui.exIn':'India','ui.exUs':'US','ui.exUk':'UK','ui.exIb':'IB','ui.prev':'Previous','ui.next':'Next','ui.pathPos':'{i} of {n}','ui.games':'Play a game on this','ui.gamesTab':'Games','ui.pathEnd':'End of this subject','ui.unitCount':'{n} units','ui.cpEn':'Course details are in English.','cur.uk':'UK (KS3, GCSE, A-level, Scottish)','cur.ib':'IB (MYP and Diploma)','cur.ukS':'UK','cur.ibS':'IB','ui.grUk':'Year {a}–{b}','ui.grUk1':'Year {g}','ui.allGradesUk':'All years','ui.curAria':'Curriculum','ui.taught':'Taught in','cur.inS':'India','cur.usS':'US','ui.gradeIn':'Class {g}','ui.grIn':'Class {a}–{b}','ui.allGradesIn':'All classes','ui.grUs':'Grades {a}–{b}','ui.grUs1':'Grade {g}','ui.ind':'In industry & projects','ui.indUse':'Where it is used','ui.indProj':'Project ideas','ui.indBetter':'Make it better','ui.indRes':'Research today','ui.indBrain':'Brainstorm','ui.indChecked':'Checked {d}','ui.practice':'Practice problems','ui.newNums':'🎲 New numbers','ui.showAll':'Show all solutions',
'ui.showSol':'Show solution','ui.hideSol':'Hide solution','ui.from':'From the board','ui.examples':'Examples:','ui.talkOff':'Teacher\'s talk is playing — click to mute','ui.talkOn':'Teacher\'s talk is muted — click to play','ui.allGrades':'All grades','ui.grade':'Grade {g}','ui.gr':'Gr {a}–{b}','ui.noTopics':'No topics for this grade yet.','ui.otherTopics':'All other topics','ui.simple':'💡 In simple words','ui.fullExpl':'Full explanation (more detail for teachers and older students)','ui.recent':'Your searches:','ui.clear':'Clear','ui.close':'Close','ui.gradeAria':'Filter by grade',
'ui.vTopics':'Topics','ui.vChapters':'Chapters','ui.viewAria':'Show topics as a list or by NCERT chapter','ui.chCount':'{n} chapters',
'ui.chSoon':'Chapter view for this grade is coming soon. Use Topics for now.','ui.chLoading':'Loading chapters…',
'ui.chFail':'The chapters could not be loaded. Check the connection and try again.','ui.chClass':'Class {g} · NCERT',
'ui.chBot':'Botany','ui.chZoo':'Zoology','ui.chBadge':'{c} of {n} syllabus points covered','ui.chTopics':'Topics on the board',
'ui.chPoints':'Syllabus points','ui.chNone':'No board topic for this chapter yet.','ui.stC':'Covered','ui.stP':'Partial','ui.stM':'Not yet',
'ui.foot':'Teacher Board prototype · {n} topics · English. Everything runs in this browser: nothing you type is sent anywhere.',
'ui.und':'Understood:','ui.skipped':'(no unit, skipped: {list})',
'ui.nomatch':"I couldn't match that to a law on the board yet. Try one of the examples below, or name the law.",
'ui.notyet':'{name} is not on the Teacher Board yet. Students can play it now:','ui.openGame':'open the game',
'ui.loadfail':'This topic could not be loaded. Check the connection and try again.',
'subj.phy':'⚛️ Physics','subj.chem':'🧪 Chemistry','subj.bio':'🧬 Biology','subj.math':'📐 Maths','subj.earth':'🌍 Earth & Space',
'und.planet':'on {p} (g = {g} m/s²)','und.times':'{w} × {f} = {v}',
'planet.moon':'the Moon','planet.mars':'Mars','planet.jupiter':'Jupiter','planet.earth':'Earth',
'p.g':'gravity g','c.moon':'On the Moon','c.lowg':'Low gravity: g = {g} m/s²','c.moong':'On the Moon: g = 1.62 m/s²'
};
const LANGS=['en','es','hi','te','ta','kn'];
const LANG_NAMES={en:'English',es:'Español',hi:'हिन्दी',te:'తెలుగు',ta:'தமிழ்',kn:'ಕನ್ನಡ'};
const DICT=window.TEACH_I18N||{};
const STR={en:Object.assign({},EN)}; Object.keys(DICT).forEach(l=>{ STR[l]=Object.assign({},DICT[l].s||{}); });
const MISSING=new Set(); // keys asked for that exist nowhere (the topic tests read this)
let LANG='en';
try{ const u=new URLSearchParams(location.search).get('lang'); let l=LANGS.includes(u)?u:null; if(!l){ try{ l=localStorage.getItem('pa_lang'); }catch(e){} } LANG=LANGS.includes(l)?l:'en'; }catch(e){}
function T(k,v){ let s=LANG!=='en'&&STR[LANG]?STR[LANG][k]:null; if(s==null) s=STR.en[k]; if(s==null){ MISSING.add(k); s=''; }
  return v?s.replace(/\{(\w+)\}/g,(m,n)=>v[n]!=null?v[n]:m):s; }
// a topic key ("t1", "p.m") if the topic has it, else a shared key ("p.g", "c.moon")
const tkey=(id,k)=>STR.en[id+'.'+k]!=null?id+'.'+k:k;
const tr=id=>(k,v)=>T(tkey(id,k),v);

// ---------- drawing helpers (shared by every topic) ----------
const CF="Nunito,'Noto Sans','Noto Sans Devanagari','Noto Sans Telugu','Noto Sans Tamil','Noto Sans Kannada',sans-serif";
const THEME={}; // one object, refilled on theme change, so topic files can keep a reference
const themes={
  dark:{sky:'#0f1638',sky2:'#1a2560',ink:'#eef1ff',muted:'#9aa3d4',grid:'rgba(255,255,255,0.06)',force:'#ff5fa8',fric:'#ffb347',vel:'#39d0ff',good:'#3ddc97',gold:'#ffc94d',path:'rgba(57,208,255,0.55)',panel:'rgba(10,14,40,0.72)'},
  light:{sky:'#eaf3ff',sky2:'#cfe2ff',ink:'#1e2240',muted:'#5d6385',grid:'rgba(0,0,0,0.06)',force:'#d63a80',fric:'#d77a12',vel:'#1287b8',good:'#1f9e68',gold:'#b7860b',path:'rgba(18,135,184,0.6)',panel:'rgba(255,255,255,0.85)'}
};
function arrow(c,x1,y1,x2,y2,col,lab,w=5){
  const L=Math.hypot(x2-x1,y2-y1); if(L<2) return; const a=Math.atan2(y2-y1,x2-x1), h=Math.min(16,L*0.45);
  c.save(); c.strokeStyle=col; c.fillStyle=col; c.lineWidth=w; c.lineCap='round';
  c.beginPath(); c.moveTo(x1,y1); c.lineTo(x2-h*0.6*Math.cos(a),y2-h*0.6*Math.sin(a)); c.stroke();
  c.beginPath(); c.moveTo(x2,y2); c.lineTo(x2-h*Math.cos(a-0.45),y2-h*Math.sin(a-0.45)); c.lineTo(x2-h*Math.cos(a+0.45),y2-h*Math.sin(a+0.45)); c.closePath(); c.fill();
  if(lab){ c.font='800 17px '+CF; c.textAlign='center'; c.textBaseline='middle'; const nx=-Math.sin(a), ny=Math.cos(a);
    const lx=(x1+x2)/2+nx*(-18), ly=(y1+y2)/2+ny*(-18); label(c,lab,lx,ly,col); }
  c.restore();
}
// a text tag on a dark box; kept inside the 960-wide scene (long translations shift in instead of being cut off)
function label(c,t,x,y,col,size=17,align='center'){
  c.save(); c.font=`800 ${size}px ${CF}`; c.textAlign='left'; c.textBaseline='middle';
  const tw=c.measureText(t).width, w=tw+12; let x0=align==='center'?x-w/2:align==='left'?x-6:x-w+6;
  x0=Math.max(4,Math.min(x0,956-w));
  c.fillStyle=THEME.panel; rr(c,x0,y-size*0.75,w,size*1.5,7); c.fill();
  c.fillStyle=col||THEME.ink; c.fillText(t,x0+6,y); c.restore();
}
function rr(c,x,y,w,h,r){ c.beginPath(); c.moveTo(x+r,y); c.arcTo(x+w,y,x+w,y+h,r); c.arcTo(x+w,y+h,x,y+h,r); c.arcTo(x,y+h,x,y,r); c.arcTo(x,y,x+w,y,r); c.closePath(); }
function sky(c,W,H,top,bot){ const g=c.createLinearGradient(0,0,0,H); g.addColorStop(0,top||THEME.sky2); g.addColorStop(1,bot||THEME.sky); c.fillStyle=g; c.fillRect(0,0,W,H); }
function readout(c,lines,x=20,y=20){
  c.save(); c.font='800 16px '+CF; c.textAlign='left'; const w=Math.max(...lines.map(l=>c.measureText(l).width))+22;
  x=Math.max(4,Math.min(x,956-w));
  c.fillStyle=THEME.panel; rr(c,x,y,w,lines.length*24+12,10); c.fill(); c.fillStyle=THEME.ink; c.textBaseline='top';
  lines.forEach((l,i)=>c.fillText(l,x+11,y+8+i*24)); c.restore();
}
function person(c,x,y,s,col,pose){ // simple generic figure, feet at (x,y)
  c.save(); c.strokeStyle=col; c.fillStyle=col; c.lineWidth=5*s; c.lineCap='round';
  const hip=[x,y-40*s], neck=[x+(pose==='push'?10*s:0),y-78*s];
  c.beginPath(); c.arc(neck[0]+(pose==='push'?6*s:0),neck[1]-12*s,11*s,0,7); c.fill();
  c.beginPath(); c.moveTo(...hip); c.lineTo(...neck); c.stroke();
  c.beginPath(); c.moveTo(...hip); c.lineTo(x-12*s,y); c.moveTo(...hip); c.lineTo(x+14*s,y); c.stroke();
  c.beginPath(); c.moveTo(neck[0],neck[1]+6*s); c.lineTo(neck[0]+(pose==='push'?30*s:18*s),neck[1]+(pose==='push'?14*s:24*s)); c.moveTo(neck[0],neck[1]+6*s); c.lineTo(neck[0]+(pose==='push'?28*s:-16*s),neck[1]+(pose==='push'?22*s:26*s)); c.stroke();
  c.restore();
}
const exName=(L,ex)=>T(L.id+'.ex.'+ex.id);
const exT=(L,ex,k)=>T(L.id+'.'+ex.id+'.'+k);

// ---------- prompt words ----------
const ZW=/[‌‍]/g;
const normDigits=s=>s.replace(/[०-९]/g,d=>d.charCodeAt(0)-0x0966).replace(/[౦-౯]/g,d=>d.charCodeAt(0)-0x0C66).replace(/[௦-௯]/g,d=>d.charCodeAt(0)-0x0BE6).replace(/[೦-೯]/g,d=>d.charCodeAt(0)-0x0CE6);
const nk=s=>normDigits(String(s)).normalize('NFC').replace(ZW,'').toLowerCase();
const nkKey=s=>nk(s).replace(/[्்్್]$/,''); // a word stem also matches its inflected forms (ஸ்கேட்டர் → ஸ்கேட்டரை)
const addAll=(arr,list)=>{ (list||[]).forEach(w=>{ w=nkKey(w); if(w&&!arr.includes(w)) arr.push(w); }); };
const has=(q,list)=>(list||[]).some(w=>q.includes(w));
// shared prompt words from teach-i18n.js: planets, "double/half" factors, native unit words
const KW={planet:{},factor:{},units:{}};
Object.keys(DICT).forEach(lg=>{ const k=DICT[lg]&&DICT[lg].kw; if(!k) return;
  ['planet','factor','units'].forEach(g=>{ Object.entries(k[g]||{}).forEach(([n,list])=>{ KW[g][n]=KW[g][n]||[]; addAll(KW[g][n],list); }); }); });
const NATIVE_UNITS=[]; Object.entries(KW.units).forEach(([u,list])=>list.forEach(w=>NATIVE_UNITS.push([w,u]))); NATIVE_UNITS.sort((a,b)=>b[0].length-a[0].length);

// ---------- the manifest and lazy files ----------
const SUBJ=['phy','chem','bio','math','earth'].filter(k=>((window.TEACH_INDEX||{}).topics||[]).some(M=>(M.t||M.s)===k));
// t = the tab a topic is listed under (Earth & Space topics keep their data subject s for exam, industry and path files)
const IDX=((window.TEACH_INDEX||{}).topics||[]).map(M=>({i:M.i,s:M.s,t:M.t||M.s,f:M.f,sh:M.sh,n:M.n,u:M.u||[],k:[],
  b:(M.b||[]).map(b=>({s:b.s,geno:!!b.geno,re:b.re?new RegExp(b.re):null,hasW:!!b.w,w:[]})),x:M.x.map(i=>({i,k:[]}))}));
const BYID={}; IDX.forEach(M=>{ BYID[M.i]=M; });
const NAMES={}, EXN={}, POOL={}; // NAMES[lang][id]=[name,short]; EXN[lang][id]=[example names]; POOL[pool]=true once its words are merged
const mName=M=>(LANG!=='en'&&NAMES[LANG]&&NAMES[LANG][M.i]&&NAMES[LANG][M.i][0])||M.n;
const mShort=M=>(LANG!=='en'&&NAMES[LANG]&&NAMES[LANG][M.i]&&NAMES[LANG][M.i][1])||M.sh;
const mExName=(M,j)=>{ const a=EXN[LANG]||EXN.en; return (a&&a[M.i]&&a[M.i][j])||''; };
function addPool(pool,data){ // [law words, example 1..N words, route-boost words], '|'-separated
  Object.entries(data).forEach(([id,v])=>{ const M=BYID[id]; if(!M) return; const sp=x=>x?x.split('|'):[];
    M.k.push(...sp(v[0])); M.x.forEach((ex,j)=>ex.k.push(...sp(v[1+j]))); M.b.filter(b=>b.hasW).forEach((b,j)=>b.w.push(...sp(v[1+M.x.length+j]))); });
  POOL[pool]=true; }
const SCR={}; // one promise per file: a file is requested once; a failed one may be tried again
function loadScript(src,ok){
  if(SCR[src]) return SCR[src];
  const p=new Promise((res,rej)=>{ const s=document.createElement('script'); s.src=src; s.async=true;
    const fail=e=>{ delete SCR[src]; s.remove(); rej(e); };
    s.onload=()=>ok()?res():fail(new Error(src+' did not register')); s.onerror=()=>fail(new Error('could not load '+src)); document.head.appendChild(s); });
  return SCR[src]=p;
}
const TOPICS={};
function registerTopic(def){ // called by each topic file: TB.topic({...})
  const id=def.id;
  LANGS.forEach(l=>{ const s=def.i18n&&def.i18n[l]; if(!s) return; const tg=STR[l]||(STR[l]={}); Object.keys(s).forEach(k=>{ tg[id+'.'+k]=s[k]; }); });
  // the topic's own prompt-word groups (surfaces, depth words …), merged over all languages; English "double the …" words kept apart
  const KWt={}, relEN={};
  LANGS.forEach(l=>{ const k=def.kw&&def.kw[l]; if(!k) return;
    Object.entries(k).forEach(([g,v])=>{ if(g==='law'||g==='ex') return;
      if(g==='param'&&l==='en'){ Object.entries(v).forEach(([pk,list])=>{ relEN[pk]=(relEN[pk]||[]).concat(list); }); return; }
      if(Array.isArray(v)){ KWt[g]=KWt[g]||[]; addAll(KWt[g],v); }
      else { KWt[g]=KWt[g]||{}; Object.entries(v).forEach(([n,list])=>{ KWt[g][n]=KWt[g][n]||[]; addAll(KWt[g][n],list); }); } }); });
  def.KW=KWt; def.relEN=relEN; TOPICS[id]=def;
}
const loadTopic=id=>TOPICS[id]?Promise.resolve(TOPICS[id]):BYID[id]?loadScript('teach/'+BYID[id].f,()=>!!TOPICS[id]).then(()=>TOPICS[id]):Promise.reject(new Error('unknown topic '+id));
const preload=id=>{ if(id&&BYID[id]&&!TOPICS[id]) loadTopic(id).catch(()=>{}); };
const ensureNames=l=>l==='en'||NAMES[l]||!LANGS.includes(l)?Promise.resolve():loadScript('teach/names-'+l+'.js',()=>!!NAMES[l]);
const SCRIPTS=[['hi',/[\u0900-\u097F]/],['te',/[\u0C00-\u0C7F]/],['ta',/[\u0B80-\u0BFF]/],['kn',/[\u0C80-\u0CFF]/]];
const poolsFor=text=>['latin',...SCRIPTS.filter(([,re])=>re.test(text)).map(([p])=>p)];
const ensurePools=list=>Promise.all(list.filter(p=>!POOL[p]).map(p=>loadScript('teach/kw-'+p+'.js',()=>!!POOL[p])));
// everything the prompt box needs for this text: its scripts' words (+ the board language's), and example names for suggestions
const LANG_POOL={hi:'hi',te:'te',ta:'ta',kn:'kn'};
const ensureSearch=text=>Promise.all([ensurePools([...new Set([...poolsFor(text),LANG_POOL[LANG]||'latin'])]),EXN[LANG]?null:loadScript('teach/ex-'+LANG+'.js',()=>!!EXN[LANG])]);
const loadAll=()=>Promise.all([...IDX.map(M=>loadTopic(M.i)),ensurePools(['latin',...SCRIPTS.map(x=>x[0])]),...LANGS.map(ensureNames),...LANGS.map(l=>EXN[l]?null:loadScript('teach/ex-'+l+'.js',()=>!!EXN[l]))]).then(()=>LAWS());
const LAWS=()=>IDX.map(M=>TOPICS[M.i]).filter(Boolean);

// helpers topic files use
window.TB={T,tr,fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT,nk,has,topic:registerTopic,
  names:(l,d)=>{ NAMES[l]=d; },exNames:(l,d)=>{ EXN[l]=d; },kw:addPool};

// ---------- state ----------
const S={law:null,ex:null,p:{},playing:true,slow:false,t:0,last:0,probSeed:1};

// ---- Fold / unfold panels (data-fold="key"; data-fold-default="closed"; data-fold-mobile="closed") ----
// The first child element is the heading: clicking it (not its buttons/links) folds the rest. Remembered per panel.
const FOLD=(()=>{ let st={}; try{ localStorage.removeItem('tb_fold'); }catch(e){}   // every panel starts folded on each visit; opening one lasts until the page is left
  const save=()=>{};
  const small=()=>window.matchMedia&&matchMedia('(max-width: 700px)').matches;
  const isOpen=el=>{ const k=el.dataset.fold; return (k in st)?st[k]:false; };
  function deco(el){ const h=el.firstElementChild; if(!h) return; if(!h.classList.contains('fh')){ h.classList.add('fh'); h.setAttribute('role','button'); h.tabIndex=0;
      const go=e=>{ if(e.target.closest('button,a,select,input,label,summary')) return; st[el.dataset.fold]=el.classList.contains('folded'); save(); el.classList.toggle('folded'); h.setAttribute('aria-expanded',String(!el.classList.contains('folded'))); };
      h.addEventListener('click',go); h.addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); go(e); } }); }
    el.classList.toggle('folded',!isOpen(el)); h.setAttribute('aria-expanded',String(isOpen(el))); }
  function init(){ document.querySelectorAll('[data-fold]').forEach(el=>{ deco(el); if(!el._fo){ el._fo=new MutationObserver(()=>deco(el)); el._fo.observe(el,{childList:true}); } }); }
  function all(open){ document.querySelectorAll('[data-fold]').forEach(el=>{ st[el.dataset.fold]=open; }); save(); init(); }
  return {init,all};
})();
window.addEventListener('DOMContentLoaded',()=>FOLD.init()); setTimeout(()=>FOLD.init(),0);
// read-only test hook for tools/test-topic.js (state, prompt routing)
window.__tb={talk:()=>TALK.state(),state:()=>({id:S.law&&S.law.id,ex:S.ex&&S.ex.id,p:Object.assign({},S.p)}),ask:q=>ask(q)};
const cv=$('cv'), c=cv.getContext('2d');
const reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function setTheme(light){ document.body.classList.toggle('light',light); Object.assign(THEME,themes[light?'light':'dark']); $('themeBtn').textContent=T(light?'ui.dark':'ui.light'); try{localStorage.setItem('pa_teach_light',light?'1':'');}catch(e){} }
let navSeq=0; // the latest click or prompt wins if topic files arrive out of order
async function openTopic(id,exId){ const my=++navSeq; let L; try{ L=await loadTopic(id); }catch(e){ console.error(e); if(my===navSeq) $('und').innerHTML=`<span class="note">${T('ui.loadfail')}</span>`; return; }
  if(my!==navSeq) return; load(L,(exId&&L.examples.find(e=>e.id===exId))||L.examples[0]); }
const hover=(b,id)=>{ const f=()=>preload(id); b.addEventListener('mouseenter',f); b.addEventListener('focus',f); b.addEventListener('touchstart',f,{passive:true}); };

// subject tabs → the left panel lists that subject's topics (grade filter); the board itself shows only the tabs
const store={get:(k,d)=>{ try{ const v=localStorage.getItem(k); return v==null?d:v; }catch(e){ return d; } },set:(k,v)=>{ try{ localStorage.setItem(k,v); }catch(e){} }};
let SIDE=store.get('tb_side',''), GRADE=store.get('tb_grade','all'), VIEW=store.get('tb_view','topics')==='chapters'?'chapters':'topics';
// Curriculum filter: All countries (combined grades) · India (NCERT classes) · United States (NGSS, Common Core, CSTA, AP-aligned).
// TB_CUR comes from teach/curric.js, built from the syllabus coverage files. ?c=in|us|all in the address picks one.
const CURS=['all','in','us','uk','ib']; let CUR=(()=>{ const q=new URLSearchParams(location.search).get('c'); return CURS.includes(q)?q:(CURS.includes(store.get('tb_cur','all'))?store.get('tb_cur','all'):'all'); })();
const curMap=()=>CUR==='all'?null:((window.TB_CUR||{})[CUR]||{});
const inCur=id=>{ const m=curMap(); return !m||!!m[id]; };
const grOf=id=>{ const m=curMap(); return m?(m[id]&&m[id].g):(window.TB_GRADES||{})[id]; };
// grade words per country: India "Class 9", US and IB "Grade 9", UK "Year 10" (UK year = US grade + 1)
const grFor=(c,a,b)=>c==='in'?T('ui.grIn',{a,b}).replace(a+'–'+a,a):c==='uk'?(a===b?T('ui.grUk1',{g:a+1}):T('ui.grUk',{a:a+1,b:b+1})):(c==='us'||c==='ib')?(a===b?T('ui.grUs1',{g:a}):T('ui.grUs',{a,b})):T('ui.gr',{a,b}).replace(a+'–'+a,a);
const gLbl=g=>CUR==='in'?T('ui.gradeIn',{g}):CUR==='uk'?T('ui.grUk1',{g:g+1}):(CUR==='us'||CUR==='ib')?T('ui.grUs1',{g}):T('ui.grade',{g}), grLbl=(a,b)=>grFor(CUR,a,b);
function renderCurSel(){ const c=$('curSel'); if(!c) return; c.innerHTML=CURS.map(k=>`<option value="${k}">${T('cur.'+k)}</option>`).join(''); c.value=CUR; }
function setCur(k){ CUR=CURS.includes(k)?k:'all'; store.set('tb_cur',CUR); renderCurSel(); renderTabs(); if(S.law){ renderTaught(); PATHCTX.g=0; PATHCTX.ci=-1; renderPath(); EXC=null; renderExam(); } }
// "Taught in": where this topic sits in each country's syllabus (course names only where the language uses Latin letters)
function renderTaught(){ const el=$('taught'); if(!el||!S.law) return; const id=S.law.id, C=window.TB_CUR||{}, latin=LANG==='en'||LANG==='es', parts=[];
  ['in','us','uk','ib'].forEach(c=>{ const m=C[c]&&C[c][id]; if(!m) return; const [a,b]=m.g, u=m.u||[];
    parts.push(`<b>${T('cur.'+c+'S')}</b> ${grFor(c,a,b)}${latin&&u.length?' ('+u.slice(0,3).join(', ')+')':''}`); });
  el.innerHTML=parts.length?T('ui.taught')+': '+parts.join(' · '):''; }
// "By chapter" view: NCERT chapters of classes 6–12 with their syllabus points and the board topics that teach them.
// teach/chapters-<band>.js (+ teach/chapters-<band>-<lang>.js) are generated by /home/claude/t/build-chapters.js, one pair per class band
// (same band list there), and fetched the first time the view opens, only for the band(s) of the chosen grade.
const CHI=()=>window.TB_CHAPTERS_I18N||{}, CHB=[['6-10',6,10],['11-12',11,12]], chLoaded=k=>!!(window.TB_CH_LOADED||{})[k];
const chBands=g=>CHB.filter(b=>!g||(b[1]<=g&&g<=b[2])).map(b=>b[0]);
const chReady=(l,g)=>chBands(g).every(b=>chLoaded(b)&&(l==='en'||!LANGS.includes(l)||chLoaded(b+'|'+l)));
const ensureChapters=(l,g=(GRADE==='all'?0:+GRADE))=>Promise.all(chBands(g).flatMap(b=>[loadScript('teach/chapters-'+b+'.js',()=>chLoaded(b)),
  l==='en'||!LANGS.includes(l)?null:loadScript('teach/chapters-'+b+'-'+l+'.js',()=>chLoaded(b+'|'+l))]));
const chT=k=>(LANG!=='en'&&CHI()[LANG]&&CHI()[LANG][k])||window.TB_CHAPTERS.en[k]||'';
const OPENCH=new Set(); // chapters the teacher has opened (kept while the panel re-renders)
function setView(v){ VIEW=v==='chapters'?'chapters':'topics'; store.set('tb_view',VIEW); renderTabs(); }
function lawBtn(M){ // a topic button, the same in the flat list and inside a chapter
  const b=document.createElement('button'); b.className='law'+(S.law&&M.i===S.law.id?' on':''); b.dataset.fk='t:'+M.i; b.textContent=mName(M);
  const sm=document.createElement('small'); const r=grOf(M.i); sm.textContent=' '+mShort(M)+(r?' · '+grLbl(r[0],r[1]):''); b.appendChild(sm);
  b.onclick=()=>openFromSide(M.i); hover(b,M.i); return b; }
function openFromSide(id){ openTopic(id); if(innerWidth<=900) window.scrollTo({top:$('board').offsetTop,behavior:'smooth'}); }
const el=(tag,cls,text)=>{ const e=document.createElement(tag); if(cls) e.className=cls; if(text!=null) e.textContent=text; return e; };
const ST={c:['✓','ui.stC'],p:['◐','ui.stP'],m:['○','ui.stM']};
function renderChapters(k){
  const box=$('chaps'), D=window.TB_CHAPTERS, focusKey=document.activeElement&&box.contains(document.activeElement)?document.activeElement.dataset.fk:null;
  box.innerHTML=''; const g=GRADE==='all'?0:+GRADE;
  if(g&&!chBands(g).length){ box.appendChild(el('div','none',T('ui.chSoon'))); return 0; } // no NCERT data for this grade
  if(!D||!chReady(LANG,g)){ if(!SIDE) return 0; // fetched only when the teacher opens the panel in this view
    box.appendChild(el('div','none',T('ui.chLoading'))); const want=LANG;
    ensureChapters(LANG).then(()=>{ if(VIEW==='chapters'&&LANG===want) renderTabs(); },e=>{ console.error(e); box.innerHTML=''; box.appendChild(el('div','none',T('ui.chFail'))); }); return 0; }
  const by=D.subj[k]||{}; let count=0;
  (g?[g]:CHB.flatMap(b=>Array.from({length:b[2]-b[1]+1},(_,i)=>b[1]+i))).forEach(cls=>{ const list=by[cls]; if(!list||!list.length) return;
    box.appendChild(el('h4','chcls',T('ui.chClass',{g:cls}))); let grp=null;
    list.forEach(ch=>{ count++;
      if(ch.g&&ch.g!==grp){ grp=ch.g; box.appendChild(el('div','chgrp',T(grp==='zoo'?'ui.chZoo':'ui.chBot'))); }
      const id=[k,cls,ch.g||'',ch.n].join('-'), open=OPENCH.has(id), n=ch.concepts.length, c=ch.concepts.filter(x=>x.s==='c').length;
      const wrap=el('div','chap'+(open?' open':'')), h=el('button','chh'); h.dataset.fk='c:'+id; h.setAttribute('aria-expanded',open?'true':'false'); h.setAttribute('aria-controls','chb-'+id);
      h.appendChild(el('span','chn',ch.n+'.')); h.appendChild(el('span','cht',chT(ch.key)));
      const bd=el('span','badge '+(c===n?'full':c*2>=n?'half':'low'),c+'/'+n+(c===n?' ✓':'')); const lab=T('ui.chBadge',{c,n}); bd.title=lab;
      bd.setAttribute('aria-hidden','true'); h.appendChild(bd); h.appendChild(el('span','sr',' ('+lab+')'));
      h.onclick=()=>{ const o=!wrap.classList.contains('open'); wrap.classList.toggle('open',o); h.setAttribute('aria-expanded',o?'true':'false'); body.hidden=!o; if(o) OPENCH.add(id); else OPENCH.delete(id); };
      const body=el('div','chb'); body.id='chb-'+id; body.hidden=!open;
      const ids=[]; ch.concepts.forEach(x=>x.t.forEach(t=>{ if(BYID[t]&&!ids.includes(t)) ids.push(t); })); ids.sort((a,b)=>(BYID[a].s!==k)-(BYID[b].s!==k)); // this tab's topics first (a Science chapter shows under each of its subjects)
      body.appendChild(el('div','chlbl',T('ui.chTopics')));
      if(ids.length){ const ls=el('div','laws'); ids.forEach(t=>{ const b=lawBtn(BYID[t]); b.dataset.fk='t:'+id+':'+t; ls.appendChild(b); }); body.appendChild(ls); }
      else body.appendChild(el('div','none',T('ui.chNone')));
      body.appendChild(el('div','chlbl',T('ui.chPoints'))); const ul=el('ul','cps');
      ch.concepts.forEach((x,j)=>{ const li=el('li','s-'+x.s), st=ST[x.s]; li.appendChild(el('span','st',st[0]+' '+T(st[1]))); li.appendChild(el('span','ctx',chT(x.key)));
        const ts=x.t.filter(t=>BYID[t]); if(ts.length){ const tl=el('span','tl'); tl.appendChild(el('span','','→'));
          ts.forEach(t=>{ const a=el('button','tlink',mName(BYID[t])); a.dataset.fk='l:'+id+':'+j+':'+t; a.onclick=()=>openFromSide(t); hover(a,t); tl.appendChild(a); }); li.appendChild(tl); }
        ul.appendChild(li); });
      body.appendChild(ul); wrap.appendChild(h); wrap.appendChild(body); box.appendChild(wrap); }); });
  if(!count) box.appendChild(el('div','none',T('ui.noTopics')));
  if(focusKey){ const f=[...box.querySelectorAll('[data-fk]')].find(e=>e.dataset.fk===focusKey); if(f) f.focus({preventScroll:true}); }
  return count;
}
// "Courses" view for the US, UK and IB: each course, its units and syllabus points (✓ ◐ ○) with the board topics that teach them.
// teach/courses-<country>.js is generated by /home/claude/t/build-courses.js and fetched the first time the view opens. English text only for now.
function renderCourses(k){
  const box=$('chaps'), C=(window.TB_COURSES||{})[CUR]; box.innerHTML='';
  if(!C){ if(!SIDE) return 0; box.appendChild(el('div','none',T('ui.chLoading'))); const want=CUR;
    loadScript('teach/courses-'+CUR+'.js',()=>!!(window.TB_COURSES||{})[want]).then(()=>{ if(VIEW==='chapters'&&CUR===want) renderTabs(); },e=>{ console.error(e); box.innerHTML=''; box.appendChild(el('div','none',T('ui.chFail'))); }); return 0; }
  const g=GRADE==='all'?0:+GRADE, apRank=c=>{ const r=(window.TB_AP&&TB_AP[k]||[]).findIndex(x=>x[0]===c.c); return r<0?(/^AP /.test(c.c)?50:100):r; };
  const list=(C.subj[k]||[]).filter(c=>!g||(c.g[0]<=g&&g<=c.g[1])).map((c,i)=>[c,i]).sort((a,b)=>CUR==='us'?(apRank(a[0])-apRank(b[0])||a[1]-b[1]):a[1]-b[1]).map(x=>x[0]); let count=0;
  if(LANG!=='en'&&list.length) box.appendChild(el('div','chgrp',T('ui.cpEn')));
  list.forEach(c=>{ box.appendChild(el('h4','chcls',c.c+(/Grade \d/.test(c.c)?'':' · '+grFor(CUR,c.g[0],c.g[1]))));
    c.u.forEach((u,ui)=>{ count++;
      const id=[CUR,k,c.c,ui].join('-'), open=OPENCH.has(id), n=u.p.length, cv=u.p.filter(x=>x.s==='c').length;
      const wrap=el('div','chap'+(open?' open':'')), h=el('button','chh'); h.dataset.fk='c:'+id; h.setAttribute('aria-expanded',open?'true':'false');
      h.appendChild(el('span','cht',u.n)); const lab=T('ui.chBadge',{c:cv,n}); const bd=el('span','badge '+(cv===n?'full':cv*2>=n?'half':'low'),cv+'/'+n+(cv===n?' ✓':'')); bd.title=lab; bd.setAttribute('aria-hidden','true'); h.appendChild(bd); h.appendChild(el('span','sr',' ('+lab+')'));
      const body=el('div','chb'); body.hidden=!open;
      h.onclick=()=>{ const o=!wrap.classList.contains('open'); wrap.classList.toggle('open',o); h.setAttribute('aria-expanded',o?'true':'false'); body.hidden=!o; if(o) OPENCH.add(id); else OPENCH.delete(id); };
      const ids=[]; u.p.forEach(x=>x.t.forEach(t=>{ if(BYID[t]&&!ids.includes(t)) ids.push(t); }));
      body.appendChild(el('div','chlbl',T('ui.chTopics')));
      if(ids.length){ const ls=el('div','laws'); ids.forEach(t=>{ const b=lawBtn(BYID[t]); b.dataset.fk='t:'+id+':'+t; ls.appendChild(b); }); body.appendChild(ls); } else body.appendChild(el('div','none',T('ui.chNone')));
      body.appendChild(el('div','chlbl',T('ui.chPoints'))); const ul=el('ul','cps');
      u.p.forEach((x,j)=>{ const li=el('li','s-'+x.s), st=ST[x.s]; li.appendChild(el('span','st',st[0]+' '+T(st[1]))); li.appendChild(el('span','ctx',x.x));
        const ts=x.t.filter(t=>BYID[t]); if(ts.length){ const tl=el('span','tl'); tl.appendChild(el('span','','→')); ts.forEach(t=>{ const a=el('button','tlink',mName(BYID[t])); a.dataset.fk='l:'+id+':'+j+':'+t; a.onclick=()=>openFromSide(t); hover(a,t); tl.appendChild(a); }); li.appendChild(tl); }
        ul.appendChild(li); });
      body.appendChild(ul); wrap.appendChild(h); wrap.appendChild(body); box.appendChild(wrap); }); });
  if(!count) box.appendChild(el('div','none',T('ui.noTopics')));
  return count;
}
function openSide(k){ SIDE=k||''; store.set('tb_side',SIDE); $('shell').classList.toggle('open',!!SIDE); renderTabs(); }
function renderTabs(){
  const cur=SIDE||(S.law?((BYID[S.law.id]||{}).t||S.law.subj):'');
  $('tabs').innerHTML=''; SUBJ.forEach(k=>{ const b=document.createElement('button'); b.className='tab'+(cur===k?' on':''); b.setAttribute('role','tab'); b.setAttribute('aria-selected',cur===k?'true':'false'); const list=IDX.filter(M=>M.t===k&&inCur(M.i)); b.textContent=T('subj.'+k)+' '; const sm=document.createElement('small'); sm.textContent=list.length; b.appendChild(sm);
    b.onclick=()=>openSide(SIDE===k?'':k); $('tabs').appendChild(b); });
  $('shell').classList.toggle('open',!!SIDE);
  const gs=$('gradeSel'); gs.innerHTML=''; [['all',T(CUR==='in'?'ui.allGradesIn':CUR==='uk'?'ui.allGradesUk':'ui.allGrades')],...[6,7,8,9,10,11,12].map(g=>[String(g),gLbl(g)])].forEach(([v,t])=>{ const o=document.createElement('option'); o.value=v; o.textContent=t; gs.appendChild(o); }); gs.value=GRADE;
  const k=SIDE||cur||SUBJ[0], all=IDX.filter(M=>M.t===k&&inCur(M.i)), g=GRADE==='all'?0:+GRADE, ch=VIEW==='chapters'&&k!=='earth'; // Earth & Space has no chapter index yet: topics view
  $('vChaps').textContent=T(CUR==='all'||CUR==='in'?'ui.vChapters':'ui.vCourses'); // India: NCERT chapters; US, UK, IB: courses // the chapter view follows NCERT; US course view comes later
  [['vTopics',!ch],['vChaps',ch]].forEach(([id,on])=>{ const b=$(id); b.classList.toggle('on',on); b.setAttribute('aria-pressed',on?'true':'false'); });
  $('laws').hidden=ch; $('chaps').hidden=!ch;
  let n;
  if(ch){ $('laws').innerHTML=''; n=(CUR==='all'||CUR==='in')?renderChapters(k):renderCourses(k); }
  else { $('chaps').innerHTML='';
    const list=all.filter(M=>{ const r=grOf(M.i); return !g||!r||(r[0]<=g&&g<=r[1]); }).sort((a,b)=>((grOf(a.i)||[0])[0]-(grOf(b.i)||[0])[0]));
    $('laws').innerHTML='';
    // US and All views: AP courses first (in AP unit order), then every other topic by grade. teach/ap-order.js is built by tools/ap-order.js.
    const AP=(CUR==='us'||CUR==='all')&&window.TB_AP&&TB_AP[k]&&TB_AP[k].length?TB_AP[k]:null;
    if(AP){ const inL=new Set(list.map(M=>M.i)), done=new Set();
      AP.forEach(([name,ids])=>{ const ms=ids.filter(i=>inL.has(i)&&!done.has(i)&&BYID[i]); if(!ms.length) return;
        $('laws').appendChild(el('div','lgrp',name)); ms.forEach(i=>{ done.add(i); $('laws').appendChild(lawBtn(BYID[i])); }); });
      const rest=list.filter(M=>!done.has(M.i)); if(rest.length&&done.size) $('laws').appendChild(el('div','lgrp',T('ui.otherTopics')));
      rest.forEach(M=>$('laws').appendChild(lawBtn(M))); }
    else list.forEach(M=>$('laws').appendChild(lawBtn(M)));
    if(!list.length){ const d=document.createElement('div'); d.className='none'; d.textContent=T('ui.noTopics'); $('laws').appendChild(d); }
    n=list.length+(g?' / '+all.length:''); }
  $('sideTitle').textContent=T('subj.'+k)+' '; const c=document.createElement('small'); c.textContent=ch?(n?T(CUR==='all'||CUR==='in'?'ui.chCount':'ui.unitCount',{n}):''):n; $('sideTitle').appendChild(c);
}
function renderExamples(){
  $('exs').innerHTML=''; const lb=document.createElement('span'); lb.className='lbl'; lb.textContent=T('ui.examples'); $('exs').appendChild(lb);
  $('exs').appendChild(TALK.btn); TALK.sync();
  S.law.examples.forEach(ex=>{ const b=document.createElement('button'); b.className='ex'+(ex===S.ex?' on':''); b.textContent=exName(S.law,ex); b.onclick=()=>load(S.law,ex); $('exs').appendChild(b); });
}
function renderParams(){
  const box=$('params'); box.innerHTML='';
  Object.entries(S.law.params).forEach(([k,d])=>{
    const w=document.createElement('div'); w.className='param'; const lab=T(tkey(S.law.id,d.l));
    if(d.choice){ const L=S.ex.L||'A'; w.innerHTML=`<label>${lab}</label>`; const s=document.createElement('select'); s.setAttribute('aria-label',lab); d.choice.forEach(o=>{ const op=document.createElement('option'); op.value=o; op.textContent=o.replace(/A/g,L).replace(/a/g,L.toLowerCase()); if(o===S.p[k]) op.selected=true; s.appendChild(op); }); s.onchange=()=>{ S.p[k]=s.value; update(); }; w.appendChild(s); }
    else { w.innerHTML=`<label>${lab} <b>${fmt(S.p[k])}${d.u?' '+d.u:''}</b></label>`; const r=document.createElement('input'); r.type='range'; r.min=d.min; r.max=d.max; r.step=d.step; r.value=S.p[k]; r.setAttribute('aria-label',lab);
      r.oninput=()=>{ S.p[k]=+r.value; w.querySelector('b').textContent=fmt(S.p[k])+(d.u?' '+d.u:''); update(true); }; r.onchange=()=>update(); w.appendChild(r); }
    box.appendChild(w); });
}
function renderSide(){
  const L=S.law, r=L.calc(S.p);
  $('lawName').textContent=T(L.id+'.name'); $('formula').innerHTML=L.formula+'<small>'+(L.fsubRaw||T(L.id+'.fsub'))+'</small>'; $('formula').style.fontSize=L.formula.length>18?'21px':''; $('idea').textContent=T(L.id+'.idea'); renderTaught(); renderPath(); renderGames(); renderBank(); renderExam();
  $('vals').innerHTML=L.vals(S.p,r,S.ex).map(([a,b])=>`<span>${a}</span><span>${b}</span>`).join('');
  $('talk').innerHTML=L.talk(S.p,r,S.ex).map(x=>`<li>${x}</li>`).join('');
  // "In simple words": a short student version (English for now). When a topic has one, the full explanation folds under it.
  { const sw=(typeof L.simple==='function'&&(LANG==='en'||(L.simpleL||[]).includes(LANG)))?L.simple(S.p,r,S.ex):null, box=$('simple'), det=$('talkMore');
    if(box&&det){ box.hidden=!sw; if(sw) box.querySelector('ol').innerHTML=sw.map(x=>`<li>${x}</li>`).join('');
      det.classList.toggle('fold',!!sw); if(!sw) det.open=true; else if(!det.dataset.touched){ det.open=false; det.ontoggle=()=>{ det.dataset.touched=1; }; } } }
}
function renderProblems(){
  seed=S.probSeed*7919+13; const L=S.law, ps=L.problems(S.p,L.calc(S.p),S.ex);
  $('plist').innerHTML=''; ps.forEach((pr,i)=>{ const d=document.createElement('div'); d.className='prob';
    d.innerHTML=(pr.from?`<div class="from">${T('ui.from')}</div>`:'')+`<div class="q">${i+1}. ${pr.q}</div><button class="btn" style="margin-top:8px">${T('ui.showSol')}</button><div class="sol"><ol>${pr.steps.map(s=>'<li>'+s+'</li>').join('')}</ol><div class="ans">✔ ${pr.ans}</div></div>`;
    const b=d.querySelector('button'); b.onclick=()=>{ d.classList.toggle('open'); b.textContent=T(d.classList.contains('open')?'ui.hideSol':'ui.showSol'); }; $('plist').appendChild(d); });
}
// "In industry & projects" card: text from teach/industry-<lang>-<subject>.js (one file per language and subject, loaded on first use).
// Hidden in a language until that topic's translation exists.
let INDOPEN='use'; // which industry box is open; kept when the topic changes
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'], INDF={};
function renderInd(){ const box=$('ind'); if(!box) return; const id=S.law&&S.law.id, lg=LANG, key=id+'|'+lg;
  if(id&&box.dataset.k===key&&!box.hidden) return; box.dataset.k=''; box.hidden=true; box.innerHTML=''; mtabsDraw(); if(!id) return;
  const f='teach/industry-'+lg+'-'+S.law.subj+'.js'; if(INDF[f]===false) return;
  loadScript(f,()=>!!window.TB_IND).then(()=>{ INDF[f]=true; if(!S.law||S.law.id!==id||LANG!==lg) return; const I=window.TB_IND, d=I[lg]&&I[lg][id], L=I.L[lg]; if(!d||!L) return;
    const esc=x=>String(x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
    const k=d.p.lastIndexOf(L.proj), body=k<0?d.p:d.p.slice(0,k), proj=k<0?'':d.p.slice(k+L.proj.length);
    const items=proj.split(';').map(x=>x.trim().replace(/[.।]$/,'')).filter(Boolean);
    const lab=(t,...l)=>l.reduce((h,x)=>h.replace(esc(x),'<b>'+esc(x)+'</b>'),esc(t));
    const ck=(d.ck||'').split('-'); const when=ck.length!==2?'':lg==='en'?MON[+ck[1]-1]+' '+ck[0]:(+ck[1])+'/'+ck[0];
    const parts=[['use','#39d0ff',`<p>${esc(body.trim())}</p>`],['proj','#ffc94d',`<ul>${items.map(x=>'<li>'+esc(x)+'</li>').join('')}</ul>`],
      ['better','#ff5fa8',`<p>${lab(d.im,L.ideas,L.ask)}</p>`],['res','#6f8cff',`<p>${lab(d.re,L.look)}</p>${when?`<p class="chk">${esc(T('ui.indChecked',{d:when}))}</p>`:''}`],
      ['brain','#3ddc97',`<p>${esc(d.bs.slice(d.bs.startsWith(L.brain)?L.brain.length:0).trim())}</p>`]];
    const TT={use:'ui.indUse',proj:'ui.indProj',better:'ui.indBetter',res:'ui.indRes',brain:'ui.indBrain'};
    box.innerHTML=`<h2>${esc(T('ui.ind'))}</h2>`+parts.map(([k,c,h])=>`<details name="ind" data-k="${k}"${k===INDOPEN?' open':''}><summary><span class="dot" style="background:${c}"></span>${esc(T(TT[k]))}</summary><div>${h}</div></details>`).join('');
    box.querySelectorAll('details').forEach(el=>el.addEventListener('toggle',()=>{ if(el.open){ INDOPEN=el.dataset.k; box.querySelectorAll('details').forEach(o=>{ if(o!==el) o.open=false; }); } }));
    box.dataset.k=key; box.hidden=false; mtabsDraw(); },()=>{ INDF[f]=false; });
}
// Small screens: Explain it, On the board now, In industry and Practice become tabs under the formula, one shown at a time,
// so the scene and the chosen panel fit without long scrolling. Wide screens: Explain it sits under the scene, the industry card in the right column.
const MQ=matchMedia('(max-width:899px)'); let MTAB='explain';
function mtabsDraw(){ const bar=$('mtabs'); if(!bar) return; const ind=$('ind');
  const gc=$('gamesCard'); const tabs=[['explain','ui.explain'],['vals','ui.now'],['ind','ui.ind'],['games','ui.gamesTab'],['probs','ui.practice']].filter(([k])=>(k!=='ind'||(ind&&!ind.hidden))&&(k!=='games'||(gc&&!gc.hidden)));
  if(!tabs.some(([k])=>k===MTAB)) MTAB='explain';
  bar.innerHTML=tabs.map(([k,t])=>`<button role="tab" data-k="${k}" aria-selected="${k===MTAB}">${T(t).replace(/^[^\p{L}]+/u,'')}</button>`).join('');
  document.querySelectorAll('[data-pane]').forEach(p=>p.classList.toggle('on',p.dataset.pane===MTAB)); }
function placePanels(){ const side=$('sideCol'), ex=$('explainPane'), pr=$('probsPane'); if(!side||!ex||!pr) return;
  if(MQ.matches){ if(ex.parentNode!==side) side.appendChild(ex); if(pr.parentNode!==side) side.appendChild(pr); }
  else { const st=document.querySelector('.stagecard'); if(ex.parentNode!==st) st.appendChild(ex); const bd=$('board'); if(pr.previousElementSibling!==bd) bd.after(pr); }
  mtabsDraw(); }
// Learning path: Previous / Next topic in the chosen country's syllabus order (country → grade → subject → chapter or course unit → topics).
// teach/paths.js (built by /home/claude/t/build-paths.js) is fetched once. Context comes from ?c=&g=&ch= (the home page Topics tab sets them),
// else the country menu and grade filter; a topic in several chapters follows the chapter it was reached from.
const PATHCTX=(()=>{ const q=new URLSearchParams(location.search); return {g:+q.get('g')||0,ci:q.has('ch')?+q.get('ch'):-1}; })();
function pathCtx(id,s){ const P=window.TB_PATHS; if(!P) return null; const c=CUR!=='all'&&P[CUR]?CUR:'in', C=P[c]||{};
  const has=g=>(((C[g]||{})[s])||[]).some(ch=>ch.t.includes(id)); let g=0;
  if(PATHCTX.g&&has(PATHCTX.g)) g=PATHCTX.g; else if(GRADE!=='all'&&has(+GRADE)) g=+GRADE; else { const gs=Object.keys(C).map(Number).filter(has).sort((a,b)=>a-b); g=gs[0]||0; }
  if(!g) return null; const chs=C[g][s]; let ci=PATHCTX.ci; if(!(chs[ci]&&chs[ci].t.includes(id))) ci=chs.findIndex(ch=>ch.t.includes(id));
  const seq=[]; chs.forEach((ch,k)=>ch.t.forEach(t=>seq.push([k,t]))); const pos=seq.findIndex(([k,t])=>k===ci&&t===id);
  return {c,g,s,ci,chs,seq,pos}; }
function chName(c,ch){ const L=(window.TB_PATHS_L||{})[LANG]||{}; return c==='in'?(L[ch.c]||ch.c):ch.c; }
function renderPath(){ const nav=$('pathNav'); if(!nav||!S.law) return; const id=S.law.id, s=S.law.subj;
  if(!window.TB_PATHS){ nav.hidden=true; loadScript('teach/paths.js',()=>!!window.TB_PATHS).then(()=>{ if(S.law&&S.law.id===id) renderPath(); },()=>{}); return; }
  const x=pathCtx(id,s); if(!x||x.pos<0){ nav.hidden=true; return; }
  const ch=x.chs[x.ci], inCh=ch.t.indexOf(id)+1, nm=t=>BYID[t]?mName(BYID[t]):t;
  const btn=(cls,lbl,step)=>{ const tgt=x.seq[x.pos+step]; if(!tgt) return `<button class="${cls}" disabled>${lbl}<small>${T('ui.pathEnd')}</small></button>`;
    const sub=tgt[0]!==x.ci?chName(x.c,x.chs[tgt[0]]):''; return `<button class="${cls}" data-tid="${tgt[1]}" data-ci="${tgt[0]}">${lbl}: ${nm(tgt[1])}${sub?`<small>${sub}</small>`:''}</button>`; };
  nav.innerHTML=btn('pv','◀ '+T('ui.prev'),-1)+`<div class="where"><b>${grFor(x.c,x.g,x.g)} · ${T('subj.'+s)}</b><br>${ch.n?ch.n+'. ':''}${chName(x.c,ch)} · ${T('ui.pathPos',{i:inCh,n:ch.t.length})}</div>`+btn('nx',T('ui.next')+' ▶',1);
  nav.hidden=false;
  nav.querySelectorAll("button[data-tid]").forEach(b=>b.onclick=()=>{ PATHCTX.g=x.g; PATHCTX.ci=+b.dataset.ci; openTopic(b.dataset.tid); window.scrollTo({top:Math.max(0,nav.offsetTop-8),behavior:'smooth'}); }); }
// Related arcade games (teach/games-map.js, built by /home/claude/t/build-gamesmap.js): open in the arcade on the home page.
function renderGames(){ const box=$('gamesCard'); if(!box||!S.law) return; const id=S.law.id;
  if(!window.TB_GAMES){ box.hidden=true; loadScript('teach/games-map.js',()=>!!window.TB_GAMES).then(()=>{ if(S.law&&S.law.id===id) renderGames(); },()=>{}); return; }
  const g=window.TB_GAMES[id]||[]; box.hidden=!g.length;
  box.innerHTML=g.length?`<h3>🎮 ${T('ui.games')}</h3><ul>${g.map(([gid,t,ic])=>`<li><a href="index.html#${gid}"><span class="gi">${ic}</span><span>${t.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]))}</span></a></li>`).join('')}</ul>`:'';
  mtabsDraw(); }
// Exam-style practice: two original questions per topic for each country, in that country's exam style (JEE/NEET and CBSE, AP and
// state tests, A-level and Scottish Higher, IB papers). teach/exam-<country>-<subject>.js is built by /home/claude/t/build-exam.js.
let EXC=null; const EXF={};

// ---- Practice bank: per-topic question generators (teach/bank/b-<id>.js) + a few checked concept questions.
// Generators run here in the browser with fresh numbers each time; answers are computed by code, so they are always right.
// Streaks are kept in localStorage on this device only (key tb_bank); nothing is sent anywhere.
window.TB_BANK=window.TB_BANK||{}; const BANK={lv:1,cur:null,shown:{},ci:{}}; const BNF={}; window.__bankCur=()=>BANK.cur; // test hook (the solution shows the answer anyway)
const bankRng=seed=>{ let x=seed>>>0||1; const r=()=>{ x^=x<<13; x>>>=0; x^=x>>>17; x^=x<<5; x>>>=0; return x/4294967296; };
  return { r, int:(a,b)=>a+Math.floor(r()*(b-a+1)), pick:a=>a[Math.floor(r()*a.length)], dec:(a,b,d)=>+(a+r()*(b-a)).toFixed(d), shuffle:a=>{ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(r()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; } }; };
// bank numbers: exact up to 6 decimals (no hidden rounding of givens), true minus sign; _d[name] still fixes the decimals.
const bankNum=(x,d)=>{ if(!isFinite(x)) return '—'; const t=d!=null?(+x.toFixed(d)).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d}):(+x.toFixed(6)).toLocaleString('en-US',{maximumFractionDigits:6}); return t.replace(/^-/,'−'); };
// a placeholder value may be a number, a plain string, or ['key'] / ['key',{vars}] to drop in another translated bank string
const bankStr=(B,k,v)=>{ let s=(B.s[LANG]&&B.s[LANG][k])||(B.s.en&&B.s.en[k]); if(s==null){ MISSING.add('bank.'+k); s=''; }
  return v?s.replace(/\{(\w+)\}/g,(m,n)=>{ const x=v[n]; return x==null?m:typeof x==='number'?bankNum(x,v._d&&v._d[n]):Array.isArray(x)?bankStr(B,x[0],x[1]):x; }):s; };
const bankLine=(B,x)=>Array.isArray(x)?bankStr(B,x[0],x[1]):bankStr(B,x);
// one compact key-value entry for all topics: "id=streak.best" pairs joined by "|", numbers in base 36 (about 10 bytes a topic)
const bankStreak={ all:()=>{ const o={}; String(store.get('tb_bank','')).split('|').forEach(p=>{ const m=/^([a-z0-9]+)=([0-9a-z]+)\.([0-9a-z]+)$/.exec(p); if(m) o[m[1]]={n:parseInt(m[2],36),b:parseInt(m[3],36)}; }); return o; },
  get(id){ return this.all()[id]||{n:0,b:0}; }, set(id,v){ const a=this.all(); a[id]=v; store.set('tb_bank',Object.entries(a).map(([k,x])=>k+'='+x.n.toString(36)+'.'+x.b.toString(36)).join('|')); } };
function bankNew(B){ const gs=B.g.filter(g=>g.lv===BANK.lv); if(!gs.length) return null; const seed=(Date.now()^Math.floor(Math.random()*1e9))>>>0, R=bankRng(seed);
  const g=gs[Math.floor(R.r()*gs.length)]; const q=g.f(R); q.lv=g.lv; return q; }
// bitset lookup: bit i of TB_BANKBITS.b (base64) says whether topic i (order of teach/index.js) has a bank file
let BANKBITS=null; function bankHas(id){ const X=window.TB_BANKBITS, L=(window.TEACH_INDEX||{}).topics||[]; if(!X||X.n!==L.length) return false;
  if(!BANKBITS){ const s=atob(X.b); BANKBITS=new Uint8Array(s.length); for(let i=0;i<s.length;i++) BANKBITS[i]=s.charCodeAt(i); }
  const i=L.findIndex(t=>t.i===id); return i>=0&&!!(BANKBITS[i>>3]&(1<<(i&7))); }
function renderBank(){ const box=$('bank'); if(!box||!S.law) return; const id=S.law.id, B=window.TB_BANK[id];
  if(!B&&!window.TB_BANKBITS){ if(!BNF.idx){ BNF.idx=1; loadScript('teach/bank/index.js',()=>!!window.TB_BANKBITS).then(()=>{ if(S.law&&S.law.id===id) renderBank(); },()=>{}); } box.hidden=true; return; }
  if(!B){ const f='teach/bank/b-'+id+'.js'; if(BNF[f]===undefined&&bankHas(id)){ BNF[f]=1; box.hidden=true; loadScript(f,()=>!!window.TB_BANK[id]).then(()=>{ if(S.law&&S.law.id===id) renderBank(); },()=>{ BNF[f]=0; }); } else box.hidden=true; return; }
  if(BANK.cur&&BANK.cur.id!==id){ BANK.cur=null; BANK.shown={}; }
  const lvs=[1,2,3].filter(l=>B.g.some(g=>g.lv===l)); if(!lvs.includes(BANK.lv)) BANK.lv=lvs[0];
  if(!BANK.cur) { BANK.cur=bankNew(B); if(BANK.cur) BANK.cur.id=id; BANK.shown={}; }
  const q=BANK.cur, st=bankStreak.get(id), esc=x=>String(x).replace(/[&<>"]/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));
  let h=`<div class="bh"><h3>🧮 ${T('ui.bank')}</h3>${lvs.map(l=>`<button data-lv="${l}" aria-pressed="${l===BANK.lv}">${T('ui.lv'+l)}</button>`).join('')}<span class="st">${T('ui.streak',{n:st.n})} · ${T('ui.best',{n:st.b})}</span></div>`;
  if(q){ h+=`<p class="bq">${esc(bankLine(B,q.q))}</p>`;
    if(q.o){ h+=`<div class="opts">${q.o.map((o,k)=>`<button data-bo="${k}">${'ABCDEFGH'[k]}. ${esc(Array.isArray(o)||typeof o==='string'&&B.s.en[o]!=null?bankLine(B,o):o)}</button>`).join('')}</div>`; }
    else h+=`<div class="row"><input id="bankIn" inputmode="decimal" autocomplete="off" aria-label="${T('ui.ans')}" placeholder="${T('ui.ans')}">${q.u?`<span class="u">${esc(q.u)}</span>`:''}<button class="btn" id="bankChk">${T('ui.check')}</button></div>`;
    h+=`<div class="fb" id="bankFb" hidden></div><div class="row"><button class="btn" id="bankHint">💡 ${T('ui.hint')}</button><button class="btn" id="bankSol">📘 ${T('ui.sol')}</button><button class="btn" id="bankNext">➡️ ${T('ui.next')}</button></div>`;
    if(BANK.shown.h) h+=`<div class="hint">${esc((q.h||[]).map(x=>bankLine(B,x)).join('\n'))}</div>`;
    if(BANK.shown.s){ const av=q.o?('ABCDEFGH'[q.a]+'. '+(Array.isArray(q.o[q.a])||typeof q.o[q.a]==='string'&&B.s.en[q.o[q.a]]!=null?bankLine(B,q.o[q.a]):q.o[q.a])):(bankNum(Number.isInteger(q.a)?q.a:+(+q.a).toPrecision(q.sf||4))+(q.u?' '+q.u:'')); h+=`<div class="sol">${esc((q.st||[]).map(x=>bankLine(B,x)).concat(['✅ '+T('ui.ansIs',{v:av})]).join('\n'))}</div>`; } }
  if(B.c&&B.c.length){ h+=`<h4>${T('ui.concepts')}</h4>`+B.c.map((c,j)=>`<div class="q" data-cq="${j}"><p>${esc(bankStr(B,c.q))}</p><div class="opts">${c.o.map((o,k)=>`<button data-c="${j}" data-k="${k}">${'ABCDEFGH'[k]}. ${esc(bankStr(B,o))}</button>`).join('')}</div><div class="fb" hidden></div></div>`).join(''); }
  h+=`<p class="note">${T('ui.bankNote')}</p>`; box.innerHTML=h; box.hidden=false;
  box.querySelectorAll('.bh button').forEach(b=>b.onclick=()=>{ BANK.lv=+b.dataset.lv; BANK.cur=null; renderBank(); });
  if(q&&q.fb&&$('bankFb')){ const f=$('bankFb'); f.hidden=false; f.className='fb '+(q.fb[0]?'ok':'no'); f.textContent=q.fb[1]; }
  const done=ok=>{ const s=bankStreak.get(id); if(ok){ s.n++; s.b=Math.max(s.b,s.n); } else s.n=0; bankStreak.set(id,s); };
  const fb=$('bankFb'), say=(ok,msg)=>{ if(q) q.fb=[ok,msg]; fb.hidden=false; fb.className='fb '+(ok?'ok':'no'); fb.textContent=msg; box.querySelector('.st').textContent=T('ui.streak',{n:bankStreak.get(id).n})+' · '+T('ui.best',{n:bankStreak.get(id).b}); };
  if(q&&!q.o){ const inp=$('bankIn'), chk=()=>{ const v=parseFloat(String(inp.value).replace(/,/g,'').replace('−','-')); if(!isFinite(v)) return;
      const t=q.tol!=null?q.tol:0.01, ok=Math.abs(v-q.a)<=Math.max(Math.abs(q.a)*t,q.atol!=null?q.atol:1e-9), near=!ok&&Math.abs(v-q.a)<=Math.abs(q.a)*0.06;
      if(!q.tried){ q.tried=1; done(ok); } else if(ok&&!q.solved) {} q.solved=q.solved||ok;
      say(ok, ok?T('ui.right2'):near?T('ui.near',{d:q.sf||3}):T('ui.again')); };
    $('bankChk').onclick=chk; inp.onkeydown=e=>{ if(e.key==='Enter') chk(); }; }
  if(q&&q.o) box.querySelectorAll('button[data-bo]').forEach(b=>b.onclick=()=>{ const k=+b.dataset.bo, ok=k===q.a; if(!q.tried){ q.tried=1; done(ok); }
    box.querySelectorAll('button[data-bo]').forEach((x,i)=>{ x.classList.toggle('ok',ok&&i===q.a); x.classList.toggle('no',i===k&&!ok); }); say(ok,ok?T('ui.right2'):T('ui.again')); });
  if(q){ $('bankHint').onclick=()=>{ BANK.shown.h=1; renderBank(); }; $('bankSol').onclick=()=>{ if(!q.tried){ q.tried=1; done(false); } BANK.shown.s=1; renderBank(); }; $('bankNext').onclick=()=>{ BANK.cur=null; renderBank(); }; }
  box.querySelectorAll('button[data-c]').forEach(b=>b.onclick=()=>{ const c=B.c[+b.dataset.c], k=+b.dataset.k, wrap=b.closest('.q'), f=wrap.querySelector('.fb');
    wrap.querySelectorAll('button[data-c]').forEach((x,i)=>{ x.classList.toggle('ok',i===c.a); x.classList.toggle('no',i===k&&k!==c.a); }); f.hidden=false; f.innerHTML=`<b>${k===c.a?T('ui.right'):T('ui.wrong')}</b> ${esc(bankStr(B,c.e))}`; }); }
function renderExam(){ const box=$('exam'); if(!box||!S.law) return; const id=S.law.id, s=S.law.subj, E=window.TB_EXAM||{};
  const have=['in','us','uk','ib'].filter(c=>((window.TB_CUR||{})[c]||{})[id]);
  if(!have.length){ box.hidden=true; return; }
  const order=EXC&&have.includes(EXC)?[EXC]:[...(have.includes(CUR)?[CUR]:[]),...have.filter(x=>x!==CUR)]; let c=null;
  for(const k of order){ if(E[k]&&E[k][id]){ c=k; break; } const f='teach/exam-'+k+'-'+s+'.js';
    if(!EXF[f]){ EXF[f]=1; box.hidden=true; const done=()=>{ if(S.law&&S.law.id===id) renderExam(); }; loadScript(f,()=>!!window.TB_EXAM).then(done,done); return; } }
  if(!c){ if(EXC){ EXC=null; renderExam(); return; } box.hidden=true; return; } // no exam questions for this topic yet
  const qs=E[c][id], esc=x=>String(x).replace(/[&<>"]/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));
  // other countries' questions load in the background; a country's tab appears once it has questions for this topic
  have.forEach(k=>{ const f='teach/exam-'+k+'-'+s+'.js'; if(!EXF[f]){ EXF[f]=1; const done=()=>{ if(S.law&&S.law.id===id&&window.TB_EXAM&&TB_EXAM[k]&&TB_EXAM[k][id]) renderExam(); }; loadScript(f,()=>!!window.TB_EXAM).then(done,()=>{}); } });
  const tabs=have.filter(k=>E[k]&&E[k][id]).map(k=>`<button data-c="${k}" aria-pressed="${k===c}">${T('ui.ex'+k[0].toUpperCase()+k[1])}</button>`).join('');
  box.innerHTML=`<div class="eh"><h3>📝 ${T('ui.exam')}</h3>${tabs}</div><div class="eq">`+qs.map((q,j)=>q.k==='mcq'
    ?`<div class="q"><span class="tag">${esc(q.tag)}</span><p>${esc(q.q)}</p><div class="opts">${q.o.map((o,k)=>`<button data-q="${j}" data-o="${k}">${'ABCDEFGH'[k]}. ${esc(o)}</button>`).join('')}</div><div class="fb" hidden></div></div>`
    :`<div class="q"><span class="tag">${esc(q.tag)} · ${T('ui.marks',{n:q.t})}</span><p>${esc(q.q)}</p><button class="btn" data-ms="${j}">${T('ui.showMs')}</button><div class="ms" hidden>${esc(q.m)}</div></div>`).join('')+
    `</div><p class="note"><a class="wsl" href="/worksheet?c=${c}&course=${encodeURIComponent(qs[0].tag.replace(/\s+style$/,'').trim())}&t=${id}" target="_blank" rel="noopener">🖨 ${T('ui.ws')}</a> · ${T('ui.examNote')}${LANG!=='en'?' '+T('ui.examEn'):''}</p>`;
  box.hidden=false;
  box.querySelectorAll('.eh button').forEach(b=>b.onclick=()=>{ EXC=b.dataset.c; renderExam(); });
  box.querySelectorAll('.opts button').forEach(b=>b.onclick=()=>{ const q=qs[+b.dataset.q], k=+b.dataset.o, wrap=b.closest('.q'), fb=wrap.querySelector('.fb');
    wrap.querySelectorAll('.opts button').forEach((x,i)=>{ x.classList.toggle('ok',i===q.a); x.classList.toggle('no',i===k&&k!==q.a); });
    fb.hidden=false; fb.innerHTML=`<b>${k===q.a?T('ui.right'):T('ui.wrong')}</b> ${esc(q.e)}`; });
  box.querySelectorAll('button[data-ms]').forEach(b=>b.onclick=()=>{ const ms=b.nextElementSibling; ms.hidden=!ms.hidden; b.textContent=T(ms.hidden?'ui.showMs':'ui.hideMs'); }); }
function update(light){ renderSide(); if(!light) renderProblems(); if(!S.playing||reduce) draw(); }
function load(law,ex,preset){ // law = a loaded topic object
  navSeq++; S.law=law; S.ex=ex; S.p=Object.assign({},ex.set,preset||{}); S.t=0;
  renderTabs(); renderExamples(); renderParams(); renderSide(); renderProblems(); draw(); renderInd();
}
// ---------- Teacher's talk audio: audio-talk/<topic>-<lang>.mp3 (English if the language has none) ----------
// Plays automatically when a topic opens (after the first tap/key if the browser blocks autoplay); 🔊/🔇 button next to "Examples" mutes and unmutes. Mute is remembered.
const TALK=(()=>{ const a=new Audio(); a.preload='auto'; let key='', muted=false, pending=false; const known={};
  try{ muted=localStorage.getItem('tb_talk_mute')==='1'; }catch(e){}
  const btn=document.createElement('button'); btn.className='talkbtn'; btn.id='talkBtn'; btn.type='button'; btn.hidden=true;
  const paint=()=>{ btn.textContent=muted?'🔇':'🔊'; btn.classList.toggle('muted',muted); const t=T(muted?'ui.talkOn':'ui.talkOff'); btn.title=t; btn.setAttribute('aria-label',t); btn.setAttribute('aria-pressed',muted?'true':'false'); };
  const exists=url=>known[url]!==undefined?Promise.resolve(known[url]):fetch(url,{method:'HEAD',cache:'no-cache'}).then(r=>known[url]=r.ok,()=>known[url]=false);
  const go=()=>{ if(muted||!a.src) return; const p=a.play(); if(p&&p.catch) p.catch(()=>{ pending=true; }); };
  const kick=()=>{ if(pending){ pending=false; go(); } };
  ['pointerdown','keydown'].forEach(ev=>document.addEventListener(ev,e=>{ if(e.target!==btn) kick(); },true));
  btn.onclick=()=>{ muted=!muted; try{ localStorage.setItem('tb_talk_mute',muted?'1':'0'); }catch(e){} paint(); if(muted){ a.pause(); pending=false; } else { if(a.ended) a.currentTime=0; go(); } };
  function sync(){ paint(); if(!S.law) return; const id=S.law.id, k=id+'|'+LANG; if(k===key) return; key=k; a.pause(); pending=false; btn.hidden=true;
    const own='audio-talk/'+id+'-'+LANG+'.mp3', en='audio-talk/'+id+'-en.mp3';
    exists(own).then(ok=>ok?own:(LANG!=='en'?exists(en).then(o=>o?en:''):'')).then(url=>{ if(k!==key) return; if(!url){ a.removeAttribute('src'); return; }
      btn.hidden=false; a.src=url; a.currentTime=0; go(); }); }
  return {btn,sync,stop:()=>a.pause(),state:()=>({src:a.src.split('/').pop(),paused:a.paused,t:a.currentTime})};
})();
// ---------- canvas (960×540 logical) ----------
function fit(){ const dpr=Math.min(window.devicePixelRatio||1,2), w=cv.clientWidth||960, h=w*9/16; cv.width=Math.round(w*dpr); cv.height=Math.round(h*dpr); c.setTransform(cv.width/960,0,0,cv.height/540,0,0); draw(); }
function draw(){ if(!S.law) return; c.save(); c.clearRect(0,0,960,540); const L=S.law; try{ L.draw(c,960,540,S.p,L.calc(S.p),reduce?999:S.t,S.ex); }catch(e){ console.error(e); } c.restore(); }
function tick(ts){ const dt=S.last?Math.min(0.05,(ts-S.last)/1000):0; S.last=ts; if(S.playing&&!reduce){ S.t+=dt*(S.slow?0.3:1); draw(); } requestAnimationFrame(tick); }

// ---------- prompt understanding ----------
// shared: numbers + units, genotypes, routing by the manifest, planets, "double/half the …". Each topic's parse() reads the rest.
const NUM=/(-?\d+(?:\.\d+)?)\s*(km\/h|kmph|kph|m\/s|mps|mph|kΩ|kω|kohms?|ohms?|Ω|ω|kpa|atm|bar|pa|ml|cm3|cc|litres?|liters?|l|kn|newtons?|n|kgs?|kilograms?|grams?|g|tonnes?|°|degrees?|deg|kv|volts?|v|ma|amps?|a|metres?|meters?|m)?(?![a-zα-ω])/gi;
const UNIT={ 'km/h':['speed',1/3.6],kmph:['speed',1/3.6],kph:['speed',1/3.6],'m/s':['speed',1],mps:['speed',1],mph:['speed',0.44704],
  'kω':['ohm',1000],kohm:['ohm',1000],kohms:['ohm',1000],ohm:['ohm',1],ohms:['ohm',1],'ω':['ohm',1],
  kpa:['pressure',1],atm:['pressure',101.325],bar:['pressure',100],pa:['pressure',0.001],ml:['volume',1],cm3:['volume',1],cc:['volume',1],l:['volume',1000],litre:['volume',1000],litres:['volume',1000],liter:['volume',1000],liters:['volume',1000],
  kn:['force',1000],n:['force',1],newton:['force',1],newtons:['force',1],kg:['mass',1],kgs:['mass',1],kilogram:['mass',1],kilograms:['mass',1],g:['mass',0.001],gram:['mass',0.001],grams:['mass',0.001],tonne:['mass',1000],tonnes:['mass',1000],
  '°':['angle',1],degree:['angle',1],degrees:['angle',1],deg:['angle',1],kv:['volt',1000],v:['volt',1],volt:['volt',1],volts:['volt',1],ma:['amp',0.001],a:['amp',1],amp:['amp',1],amps:['amp',1],m:['length',1],metre:['length',1],metres:['length',1],meter:['length',1],meters:['length',1]};
const G_PLANETS={earth:9.8,moon:1.62,mars:3.71,jupiter:24.8};
const FACTORS=[[2,'2'],[0.5,'0.5'],[3,'3'],[4,'4']];
const REL={double:2,twice:2,halve:0.5,half:0.5,triple:3,quadruple:4};
function prep(raw0){
  const raw=normDigits(raw0).normalize('NFC').replace(ZW,'');
  const q=' '+raw.toLowerCase().replace(/[“”"]/g,' ').replace(/×/g,' x ')+' ';
  const nums=[]; let m; NUM.lastIndex=0;
  while((m=NUM.exec(raw))){ let u=(m[2]||'').toLowerCase(); let k=UNIT[u]||UNIT[u.replace(/s$/,'')];
    if(!u){ const rest=raw.slice(m.index+m[0].length).replace(/^\s+/,'').toLowerCase(); const nu=NATIVE_UNITS.find(([w])=>rest.startsWith(w)); if(nu){ u=nu[1]; k=UNIT[u]||null; } }
    nums.push({v:+m[1],kind:k?k[0]:null,f:k?k[1]:1,u,at:m.index}); }
  const geno=(raw.match(/\b([A-Z])\1\b|\b([A-Z])([a-z])\b|\b([a-z])\4\b/g)||[]).filter(g=>g[0].toLowerCase()===g[1].toLowerCase()&&g.length===2);
  return {raw,q,nums,geno};
}
// a Latin-script prompt word must start at a word boundary (Spanish "reparto" is not "parto"); other scripts match anywhere
const LATW=/[a-z0-9\u00c0-\u024f]/;
const kwIn=(q,k)=>{ if(!LATW.test(k[0]||'')) return q.includes(k); let i=q.indexOf(k); while(i>=0){ if(i===0||!LATW.test(q[i-1])) return true; i=q.indexOf(k,i+1); } return false; };
// score every topic in the manifest (no topic file needed): law words 2 each, best example 3 per word, unit hints 2, route boosts
function route(q,nums,geno){
  let best=null,bestS=0,bestEx=null;
  for(const M of IDX){ let s=0, exHit=null, exS=0;
    for(const k of M.k) if(kwIn(q,k)) s+=2;
    for(const ex of M.x){ let e=0; for(const k of ex.k) if(kwIn(q,k)) e+=3; if(e>exS){exS=e;exHit=ex.i;} }
    s+=exS; for(const n of nums) if(n.kind&&M.u.includes(n.kind)) s+=2;
    for(const b of M.b) if(b.geno?geno.length:((b.re&&b.re.test(q))||has(q,b.w))) s+=b.s;
    if(s>bestS){bestS=s;best=M;bestEx=exHit;} }
  return {best,exId:bestEx,score:bestS};
}
async function understand(raw0){
  const {raw,q,nums,geno}=prep(raw0);
  await ensurePools(poolsFor(q));
  const r=route(q,nums,geno);
  const law=r.best?await loadTopic(r.best.i):(S.law||await loadTopic(IDX[0].i));
  let ex=r.exId?law.examples.find(e=>e.id===r.exId)||null:null;
  if(r.best&&law.pickEx){ const e=law.pickEx({q,raw,nums,geno}); if(e) ex=e; }
  const same=law===S.law;
  const bestEx=ex; ex=bestEx||(same?S.ex:law.examples[0]);
  const p=Object.assign({},(same&&!bestEx)?S.p:ex.set); const said=[]; const ignored=[];
  const setP=(k,v,txt)=>{ const d=law.params[k]; if(!d) return false; if(!d.choice) v=clamp(+v.toFixed(4),d.min,d.max); p[k]=v; said.push(txt||(T(tkey(law.id,d.l))+' = '+(d.choice?v:fmt(v))+(d.u?' '+d.u:''))); return true; };
  const byKind=k=>nums.filter(n=>n.kind===k);
  if(law.parse) law.parse(q,nums,setP,{raw,q,nums,geno,p,ex,law,KW:law.KW,has,byKind});
  // planets: any topic with a gravity slider (params.g with kind 'g')
  if(law.params.g&&law.params.g.kind==='g'){ for(const [w,g] of Object.entries(G_PLANETS)){ const en=(q.includes(' '+w)||q.includes(w+' '))&&(w!=='earth'||q.includes('on earth')); if(en||has(q,KW.planet[w]||[])){ setP('g',g,T('und.planet',{p:T('planet.'+w),g})); break; } } }
  // relative changes: double/halve/triple the X (English word order, then any language: a factor word + one of the topic's param words)
  const rel=q.match(/\b(double|twice|halve|half|triple|quadruple)\b(?:\s+the)?\s+(\w+)/);
  let fk=null,f=0;
  if(rel){ f=REL[rel[1]]; fk=Object.keys(law.relEN||{}).find(k=>law.relEN[k].includes(rel[2]))||null; }
  if(!fk){ const fac=FACTORS.find(([,n])=>has(q,KW.factor[n]||[])); if(fac){ const pw=(law.KW&&law.KW.param)||{}; const pk=Object.keys(pw).find(k=>law.params[k]&&has(q,pw[k])); if(pk){ f=fac[0]; fk=pk; } } }
  if(fk&&law.params[fk]&&typeof p[fk]==='number'){ const d=law.params[fk]; setP(fk,p[fk]*f,T('und.times',{w:T(tkey(law.id,d.l)),f,v:fmt(clamp(p[fk]*f,d.min,d.max))+(d.u?' '+d.u:'')})); }
  nums.forEach(n=>{ if(!n.kind) ignored.push(String(n.v)); });
  return {law,ex,p,said,ignored,matched:r.score>0||said.length>0};
}
function notYet(raw){ // a law STEM Arcade teaches in games but not yet on the board
  if(typeof window.findLaws!=='function') return null; const hits=window.findLaws(raw); return hits&&hits.length?hits[0]:null;
}
const esc=s=>String(s).replace(/[&<>"]/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));
let askSeq=0;
async function ask(raw){
  raw=(raw||'').trim(); if(!raw) return; const t0=performance.now(), my=++askSeq;
  let u; try{ u=await understand(raw); }catch(e){ console.error(e); if(my===askSeq) $('und').innerHTML=`<span class="note">${T('ui.loadfail')}</span>`; return; }
  if(my!==askSeq) return; // a newer prompt was typed while this topic file was loading
  if(!u.matched){ const L=notYet(raw); $('und').innerHTML=L?`<div class="notyet">📜 ${T('ui.notyet',{name:'<b>'+esc(L.n)+'</b>'})} <a href="./#${L.g[0]}">${T('ui.openGame')}</a>.</div>`:`<span class="note">${T('ui.nomatch')}</span>`; return; }
  load(u.law,u.ex,u.p); if(!window.TEACH_NO_RECENT) remember(raw);
  const ms=performance.now()-t0;
  $('und').innerHTML=`${T('ui.und')} <span class="tag">${T(u.law.id+'.name')}</span><span class="tag">${exName(u.law,u.ex)}</span>`+u.said.map(s=>`<span class="tag">${esc(s)}</span>`).join('')+(u.ignored.length?` <span class="note">${T('ui.skipped',{list:u.ignored.join(', ')})}</span>`:'')+`<span class="ms">⚡ ${ms<1?'<1':Math.round(ms)} ms</span>`;
}
// suggestions while typing (from the manifest); the top one is preloaded so choosing it is instant
function suggest(raw){
  const box=$('sugg'), v=nk(raw.trim()); if(v.length<2){ box.classList.remove('show'); return; }
  if(poolsFor(v).some(p=>!POOL[p])||!EXN[LANG]) ensureSearch(v).then(()=>{ if($('q').value===raw) suggest(raw); }).catch(()=>{}); // words still on their way: show what we have, then again
  const out=[]; for(const M of IDX){ if(out.length>=7) break; if(nk(mName(M)).includes(v)||M.k.some(k=>k.startsWith(v)||v.includes(k))) out.push({t:mName(M),s:mShort(M),id:M.i});
    M.x.forEach((ex,j)=>{ const n=mExName(M,j); if(n&&(nk(n).includes(v)||ex.k.some(k=>k.startsWith(v)))) out.push({t:n,s:mName(M),id:M.i,ex:ex.i}); }); }
  box.innerHTML=''; out.slice(0,7).forEach(o=>{ const b=document.createElement('button'); b.textContent=o.t; const sm=document.createElement('small'); sm.textContent=o.s; b.appendChild(sm); b.onmouseenter=()=>preload(o.id); b.onmousedown=e=>{ e.preventDefault(); openTopic(o.id,o.ex); box.classList.remove('show'); $('und').innerHTML=''; }; box.appendChild(b); });
  box.classList.toggle('show',out.length>0); if(out[0]) preload(out[0].id);
}
function recent(){ try{ const a=JSON.parse(store.get('tb_recent','[]')); return Array.isArray(a)?a.filter(x=>typeof x==='string').slice(0,10):[]; }catch(e){ return []; } }
function remember(t){ const a=recent().filter(x=>x.toLowerCase()!==t.toLowerCase()); a.unshift(t); store.set('tb_recent',JSON.stringify(a.slice(0,10))); renderChips(); }
function renderChips(){ // only the teacher's own searches (newest first); nothing until they search
  const list=recent(); $('chips').innerHTML=''; if(!list.length) return;
  const lb=document.createElement('span'); lb.className='lbl'; lb.textContent=T('ui.recent'); $('chips').appendChild(lb);
  list.forEach(t=>{ const b=document.createElement('button'); b.className='chip'; b.textContent=t; b.onclick=()=>{ $('q').value=t; return ask(t); }; b.onmouseenter=()=>{ ensureSearch(t).then(()=>{ const x=prep(t), r=route(x.q,x.nums,x.geno); if(r.best) preload(r.best.i); }).catch(()=>{}); }; $('chips').appendChild(b); });
  const c=document.createElement('button'); c.className='clr'; c.textContent=T('ui.clear'); c.onclick=()=>{ store.set('tb_recent','[]'); renderChips(); }; $('chips').appendChild(c);
}
// page text that is not drawn by the topics
function applyStatic(){
  document.documentElement.lang=LANG; document.title=T('ui.docTitle');
  document.querySelectorAll('[data-t]').forEach(e=>{ e.textContent=T(e.getAttribute('data-t'),{n:IDX.length}); });
  document.querySelectorAll('[data-t-title]').forEach(e=>{ e.title=T(e.getAttribute('data-t-title')); });
  document.querySelectorAll('[data-t-aria]').forEach(e=>{ e.setAttribute('aria-label',T(e.getAttribute('data-t-aria'))); });
  $('q').placeholder=T('ui.ph');
  $('playBtn').textContent=T(S.playing?'ui.pause':'ui.play');
  $('themeBtn').textContent=T(document.body.classList.contains('light')?'ui.dark':'ui.light');
  const sel=$('langSel'); if(sel) sel.value=LANG;
}
function setLang(l,save){
  LANG=LANGS.includes(l)?l:'en'; if(save){ try{ localStorage.setItem('pa_lang',LANG); }catch(e){} }
  applyStatic(); renderChips(); $('und').innerHTML='';
  renderCurSel(); renderTabs(); mtabsDraw(); if(S.law){ renderExamples(); renderParams(); renderSide(); renderProblems(); draw(); renderInd(); }
  const want=LANG; return ensureNames(LANG).then(()=>{ if(LANG===want) renderTabs(); },()=>{}); // topic names in this language
}

// ---------- wiring ----------
(function(){ const sel=$('langSel'); if(!sel) return; LANGS.forEach(l=>{ const o=document.createElement('option'); o.value=l; o.textContent=LANG_NAMES[l]; sel.appendChild(o); }); sel.value=LANG; sel.onchange=()=>setLang(sel.value,true); })();
setTheme((()=>{try{return localStorage.getItem('pa_teach_light')==='1';}catch(e){return false;}})());
$('goBtn').onclick=()=>{ ask($('q').value); $('sugg').classList.remove('show'); };
$('q').addEventListener('keydown',e=>{ if(e.key==='Enter'){ ask($('q').value); $('sugg').classList.remove('show'); } if(e.key==='Escape') $('sugg').classList.remove('show'); });
$('q').addEventListener('input',e=>suggest(e.target.value));
$('q').addEventListener('focus',()=>{ ensureSearch('').catch(()=>{}); }); // fetch the prompt words while the teacher types
$('q').addEventListener('blur',()=>setTimeout(()=>$('sugg').classList.remove('show'),150));
document.addEventListener('keydown',e=>{ if(e.key==='/'&&document.activeElement!==$('q')&&!(e.target&&e.target.tagName==='SELECT')){ e.preventDefault(); $('q').focus(); } });
$('playBtn').onclick=()=>{ S.playing=!S.playing; $('playBtn').textContent=T(S.playing?'ui.pause':'ui.play'); };
$('slowBtn').onclick=()=>{ S.slow=!S.slow; $('slowBtn').classList.toggle('on',S.slow); };
$('replayBtn').onclick=()=>{ S.t=0; draw(); };
$('resetBtn').onclick=()=>{ if(S.law) load(S.law,S.ex); };
$('newProbs').onclick=()=>{ if(!S.law) return; S.probSeed++; renderProblems(); };
$('showAll').onclick=()=>{ const all=[...document.querySelectorAll('.prob')]; const open=!all.every(d=>d.classList.contains('open')); all.forEach(d=>{ d.classList.toggle('open',open); d.querySelector('button').textContent=T(open?'ui.hideSol':'ui.showSol'); }); };
$('themeBtn').onclick=()=>{ setTheme(!document.body.classList.contains('light')); draw(); };
$('sideClose').onclick=()=>openSide(''); $('vTopics').onclick=()=>setView('topics'); $('vChaps').onclick=()=>setView('chapters'); $('gradeSel').onchange=e=>{ GRADE=e.target.value; store.set('tb_grade',GRADE); renderTabs(); ; if(S.law){ PATHCTX.g=0; PATHCTX.ci=-1; renderPath(); } };
$('curSel').onchange=e=>setCur(e.target.value); renderCurSel();
$('mtabs').addEventListener('click',e=>{ const b=e.target.closest('button[data-k]'); if(!b) return; MTAB=b.dataset.k; mtabsDraw(); });
MQ.addEventListener('change',placePanels); placePanels();
$('fullBtn').onclick=()=>{ const el=document.documentElement; if(document.fullscreenElement) document.exitFullscreen(); else if(el.requestFullscreen) el.requestFullscreen(); };
window.addEventListener('resize',fit);
window.TEACH={get LAWS(){ return LAWS(); },setView,ensureChapters,get view(){ return VIEW; },INDEX:IDX,understand,route:(t)=>{ const x=prep(t); return route(x.q,x.nums,x.geno); },ask,load,open:openTopic,loadTopic,loadAll,preload,ensureSearch,ensureNames,poolsFor,S,setLang,T,EN,STR,TOPICS,MISSING,get lang(){ return LANG; }};
// open straight to a prompt: /teach?q=...  (and /teach?lang=te); otherwise the first topic
const qs=new URLSearchParams(location.search).get('q'); const qt=new URLSearchParams(location.search).get('t'); // /teach?t=<topic id> opens that topic
applyStatic(); renderChips(); fit(); requestAnimationFrame(tick);
(async()=>{ const nm=ensureNames(LANG).catch(()=>{}); if(LANG==='en') renderTabs();
  if(qt&&!qs&&IDX.some(x=>x.i===qt)){ preload(qt); await nm; await openTopic(qt); }
  if(qs){ $('q').value=qs; await nm; await ask(qs); }
  if(!S.law&&IDX[0]){ preload(IDX[0].i); await nm; await openTopic(IDX[0].i); } else renderTabs(); })();
})();
