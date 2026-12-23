// Software Engineering (life cycle, version control, testing, APIs and libraries, code review and debugging) — STEM Arcade Teacher Board
// topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and every string in 6 languages. Brief: /home/claude/t/TEACH_TOPIC_BRIEF.md.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick,rint}=TB;
const ID='softeng', tx=TB.tr(ID);
const txt=(c,s,x,y,col,size,al,mw)=>{ c.fillStyle=col; c.font='800 '+size+'px '+CF; c.textAlign=al||'center'; c.textBaseline='middle'; c.fillText(s,x,y,mw); };
const COL=['#ff8a65','#4fc3f7','#aed581','#ffd54f','#ba68c8','#4db6ac','#f06292','#90a4ae'];
const fr=x=>x-Math.floor(x), hu=(i,k)=>fr(Math.sin(i*12.9898+k*78.233+0.5)*43758.5453);
TB.topic({
id:ID, subj:'math', ord:129, short:'📝 → 🧩 → ⌨️ → 🧪 → 🚀',
hint:[],
route:[{re:'software engineering|software (development )?life ?cycle|version control|\\bgit\\b|pull request|merge conflict|code review|test cases?|unit test|test suite|\\bapis?\\b|software librar|pair programming|debugging|syntax error|logic error|runtime error|ingenier[ií]a de software|control de versiones|revisi[oó]n de c[oó]digo|casos de prueba|सॉफ़्टवेयर इंजीनियरिंग|संस्करण नियंत्रण|कोड समीक्षा|సాఫ్ట్‌వేర్ ఇంజనీరింగ్|వెర్షన్ నియంత్రణ|కోడ్ సమీక్ష|மென்பொருள் பொறியியல்|பதிப்புக் கட்டுப்பாடு|நிரல் மீளாய்வு|ಸಾಫ್ಟ್‌ವೇರ್ ಎಂಜಿನಿಯರಿಂಗ್|ಆವೃತ್ತಿ ನಿಯಂತ್ರಣ|ಕೋಡ್ ವಿಮರ್ಶೆ',s:16}],
formula:'team paths = n(n − 1) ÷ 2 · pass rate = passed ÷ tests',
params:{ n:{l:'p.n',u:'',min:1,max:20,step:1}, k:{l:'p.k',u:'',min:1,max:50,step:1}, p:{l:'p.p',u:'%',min:0,max:100,step:1} },
examples:[
  {id:'cycle',set:{n:4,k:3,p:80}},
  {id:'git',set:{n:4,k:5,p:80}},
  {id:'tests',set:{n:2,k:10,p:80}},
  {id:'api',set:{n:3,k:4,p:80}},
  {id:'review',set:{n:3,k:10,p:60}}
],
calc(p){ const n=Math.round(clamp(+p.n||1,1,20)), k=Math.round(clamp(+p.k||1,1,50)), pc=Math.round(clamp(+p.p||0,0,100));
  const pass=Math.round(k*pc/100);
  return {n,k,pc,paths:n*(n-1)/2,commits:n*k,weeks:2*k,pass,fail:k-pass,own:k*500,lib:k*40,saved:k*460,caught:Math.round(k*pc/100),left:k-Math.round(k*pc/100)}; },
vals(p,r,ex){ const id=ex.id;
  if(id==='cycle') return [[tx('v.team'),fmt(r.n)],[tx('v.iter'),fmt(r.k)],[tx('v.weeks'),fmt(r.weeks)]];
  if(id==='git') return [[tx('v.team'),fmt(r.n)],[tx('v.paths'),fmt(r.paths)],[tx('v.commits'),fmt(r.commits)]];
  if(id==='tests') return [[tx('v.tests'),fmt(r.k)],[tx('v.pass'),fmt(r.pass)],[tx('v.fail'),fmt(r.fail)]];
  if(id==='api') return [[tx('v.feat'),fmt(r.k)],[tx('v.own'),fmt(r.own)],[tx('v.lib'),fmt(r.lib)]];
  return [[tx('v.bugs'),fmt(r.k)],[tx('v.revs'),fmt(r.n)],[tx('v.caught'),fmt(r.caught)],[tx('v.left'),fmt(r.left)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], id=ex.id, S=(k,v)=>tx('sw.'+k,v), o=n=>n===1?'1':'N';
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}; keys ending 1/N pick singular or plural.
  if(id==='cycle'){ out.push(S('cyc'+o(r.n)+o(r.k),{n:r.n,k:r.k}));
    out.push(S('cIdea'));
    out.push(S('cWeeks'+o(r.k),{k:r.k,w:r.weeks}));
    out.push(S('cSmall'));
    out.push(S('cTry')); return out; }
  if(id==='git'){ out.push(S('git'+o(r.n)+o(r.k),{n:r.n,k:r.k}));
    out.push(S('gIdea'));
    out.push(S('gCount',{n:r.n,k:r.k,c:r.commits,m:r.n-1,p:r.paths}));
    out.push(S(r.n<2?'gAlone':'gMany'));
    out.push(S('gTry')); return out; }
  if(id==='tests'){ out.push(S('tst'+o(r.k),{k:r.k}));
    out.push(S('tIdea'));
    out.push(S(Number.isInteger(r.k*r.pc/100)?'tPassI':'tPassA',{pc:r.pc,k:r.k,p:r.pass,f:r.fail}));
    out.push(S(r.fail?'tFail':'tAll'));
    out.push(S('tTry')); return out; }
  if(id==='api'){ out.push(S('api'+o(r.k),{k:r.k}));
    out.push(S('aIdea',{api:'API'}));
    out.push(S('aLines',{k:r.k,own:fmt(r.own),lib:fmt(r.lib),api:'API'}));
    out.push(S('aSave',{s:fmt(r.saved)}));
    out.push(S('aTry')); return out; }
  out.push(S('rev'+o(r.k)+o(r.n),{k:r.k,n:r.n}));
  out.push(S('rIdea'));
  out.push(S(Number.isInteger(r.k*r.pc/100)?'rCaughtI':'rCaughtA',{pc:r.pc,k:r.k,c:r.caught,l:r.left}));
  out.push(S('rKinds'));
  out.push(S('rTry')); return out; },
talk(p,r,ex){ const id=ex.id, v={n:fmt(r.n),k:fmt(r.k),w:fmt(r.weeks),pa:fmt(r.paths),c:fmt(r.commits),ps:fmt(r.pass),f:fmt(r.fail),o:fmt(r.own),l:fmt(r.lib),s:fmt(r.saved),ca:fmt(r.caught),le:fmt(r.left),p:fmt(r.pc)};
  return [tx('t1.'+id,v),tx('t2.'+id),tx('t3'),tx('t4'),tx('t5'),tx('t6')]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, done=t>=999, ink=THEME.ink;
  sky(c,W,H);
  label(c,tx('ex.'+id),300,26,THEME.gold,17);
  let line=1;
  if(id==='cycle'){
    const S=['c.req','c.design','c.code','c.test','c.release','c.maint'], cx=300, cy=280, R=170, at=done?5:Math.floor(t*1.2)%6;
    S.forEach((k,i)=>{ const a=-Math.PI/2+i*Math.PI/3, x=cx+R*Math.cos(a), y=cy+R*Math.sin(a), on=i===at;
      c.fillStyle=on?THEME.gold:THEME.panel; rr(c,x-72,y-26,144,52,12); c.fill(); c.strokeStyle=on?THEME.gold:THEME.muted; c.lineWidth=2; rr(c,x-72,y-26,144,52,12); c.stroke();
      txt(c,['📝','🧩','⌨️','🧪','🚀','🔧'][i]+' '+tx(k),x,y,on?'#1e2240':ink,14,'center',136);
      const a2=a+Math.PI/3, x2=cx+R*Math.cos(a2), y2=cy+R*Math.sin(a2); arrow(c,x+(x2-x)*0.35,y+(y2-y)*0.35,x+(x2-x)*0.62,y+(y2-y)*0.62,THEME.muted,'',3); });
    txt(c,tx('c.iter',{k:fmt(r.k)}),cx,cy,THEME.vel,16,'center',220);
    line=Math.min(4,Math.floor(at/1.5)+1);
  } else if(id==='git'){
    const m=Math.min(r.n,6), y0=110, gap=60, cm=Math.min(r.k,8), ph=done?cm:Math.floor(t*1.5)%(cm+3);
    c.strokeStyle=THEME.good; c.lineWidth=5; c.beginPath(); c.moveTo(40,y0); c.lineTo(560,y0); c.stroke(); txt(c,tx('c.main'),40,y0-20,THEME.good,13,'left');
    for(let b=0;b<m;b++){ const y=y0+(b+1)*gap, col=COL[b%8], x1=60+b*20, x2=520;
      c.strokeStyle=col; c.lineWidth=3; c.beginPath(); c.moveTo(x1,y0); c.lineTo(x1+20,y); c.lineTo(x2-20,y); c.lineTo(x2,y0); c.stroke();
      for(let j=0;j<Math.min(ph,cm);j++){ const x=x1+40+j*(x2-x1-80)/Math.max(1,cm); c.fillStyle=col; c.beginPath(); c.arc(x,y,7,0,7); c.fill(); }
      txt(c,'👤'+(b+1),20,y,ink,14,'left'); }
    if(r.n>=2&&ph>=cm){ label(c,tx('c.merge'),520,y0-26,THEME.gold,14); if(r.n>=4) label(c,'⚠ '+tx('c.conflict'),420,y0+(m+1)*gap-10,THEME.force,14); }
    line=ph<cm?2:4;
  } else if(id==='tests'){
    const m=Math.min(r.k,10), ph=done?m:Math.floor(t*2)%(m+3);
    const pass=i=>i<Math.round(m*r.pc/100);
    txt(c,tx('c.in'),90,80,THEME.muted,13); txt(c,tx('c.exp'),240,80,THEME.muted,13); txt(c,tx('c.got'),390,80,THEME.muted,13); txt(c,tx('c.kind'),510,80,THEME.muted,13);
    for(let i=0;i<m;i++){ const y=110+i*38, age=[5,12,0,65,-3,200,17,8,60,3][i], price=age<0||age>130?'⚠':age<5?'0':age<18?'50':age>=60?'50':'100', ok=pass(i), on=i<ph;
      c.fillStyle=on?(ok?'rgba(61,220,151,0.18)':'rgba(255,95,168,0.2)'):THEME.panel; rr(c,40,y-16,520,32,6); c.fill();
      txt(c,tx('c.age',{a:String(age)}),90,y,ink,13); txt(c,price,240,y,ink,13); if(on) txt(c,ok?price:'?',390,y,ok?THEME.good:THEME.force,13); if(on) txt(c,ok?'✔':'✗',330+120,y,ok?THEME.good:THEME.force,15);
      txt(c,tx(age<0||age>130?'c.invalid':[0,5,18,60].includes(age)||age===17?'c.edge':'c.normal'),510,y,THEME.muted,12,'center',100); }
    line=ph<m?2:3;
  } else if(id==='api'){
    const bw=110, base=460, hmax=330, own=Math.min(1,r.own/25000), lib=Math.min(1,r.lib/25000)+0.02;
    c.fillStyle=THEME.fric; c.fillRect(110,base-hmax*own,bw,hmax*own); txt(c,fmt(r.own),165,base-hmax*own-14,ink,14); txt(c,tx('c.scratch'),165,base+18,THEME.muted,12,'center',160);
    c.fillStyle=THEME.good; c.fillRect(330,base-hmax*lib,bw,hmax*lib); txt(c,fmt(r.lib),385,base-hmax*lib-14,ink,14); txt(c,tx('c.withlib'),385,base+18,THEME.muted,12,'center',170);
    const ph=done?1:fr(t*0.4); c.fillStyle=THEME.panel; rr(c,40,70,520,60,10); c.fill();
    txt(c,'📱 '+tx('c.app'),90,100,ink,14); txt(c,'☁️ '+tx('c.service'),480,100,ink,14,'center',140);
    const x=ph<0.5?150+ph*2*260:410-(ph-0.5)*2*260; txt(c,ph<0.5?tx('c.req2'):tx('c.resp'),x,100,THEME.gold,13,'center',160);
    line=ph<0.5?2:3;
  } else {
    const m=8, err=['','syn','','run','','log','',''], ph=done?99:Math.floor(t*1.5)%12;
    for(let i=0;i<m;i++){ const y=90+i*44, e=err[i], found=e&&ph>i&&hu(i,r.pc)<Math.max(0.15,r.pc/100+0.2);
      c.fillStyle=THEME.panel; rr(c,40,y,520,36,6); c.fill(); txt(c,String(i+1),60,y+18,THEME.muted,13); txt(c,tx('k.line'+(i+1)),82,y+18,ink,13,'left',360);
      if(e&&(found||done)) label(c,tx('c.'+e),520,y+18,e==='syn'?THEME.fric:e==='run'?THEME.force:THEME.vel,12); }
    for(let j=0;j<Math.min(r.n,6);j++) txt(c,'👀',60+j*34,470,ink,22);
    line=Math.min(4,1+Math.floor(ph/3));
  }
  c.fillStyle=THEME.panel; rr(c,612,70,334,250,12); c.fill();
  txt(c,tx('c.code'),626,88,THEME.muted,13,'left',300);
  for(let i=1;i<=4;i++){ const on=i===line; if(on){ c.fillStyle='rgba(255,201,77,0.25)'; c.fillRect(616,100+(i-1)*54,326,50); }
    txt(c,tx('k.'+id+i),630,125+(i-1)*54,on?THEME.gold:ink,14,'left',306); }
  const L=id==='cycle'?[tx('c.weeks',{w:fmt(r.weeks)})]:id==='git'?['n(n − 1) ÷ 2 = '+fmt(r.paths),tx('c.commits',{c:fmt(r.commits)})]:id==='tests'?[tx('c.passed',{a:fmt(r.pass),b:fmt(r.k)}),fmt(r.pc)+' %']
    :id==='api'?[tx('c.saved',{s:fmt(r.saved)})]:[tx('c.caught',{a:fmt(r.caught),b:fmt(r.k)})];
  readout(c,L,612,340);
  txt(c,tx('c.tip.'+id),779,470,THEME.good,14,'center',330);
},
problems(p,r,ex){
  const id=ex.id; let cur;
  if(id==='cycle') cur={from:true,q:tx('q1.cycle',{k:fmt(r.k)}),steps:[tx('s1c'),`${fmt(r.k)} × 2 = ${fmt(r.weeks)}`],ans:tx('a1c',{w:fmt(r.weeks)})};
  else if(id==='git') cur={from:true,q:tx('q1.git',{n:fmt(r.n)}),steps:['n(n − 1) ÷ 2',`${fmt(r.n)} × ${fmt(r.n-1)} ÷ 2 = ${fmt(r.paths)}`],ans:tx('a1g',{p:fmt(r.paths)})};
  else if(id==='tests') cur={from:true,q:tx('q1.tests',{k:fmt(r.k),p:fmt(r.pc)}),steps:[`${fmt(r.k)} × ${fmt(r.pc)} % = ${fmt(r.pass)}`,tx('s1t',{f:fmt(r.fail)})],ans:tx('a1t',{a:fmt(r.pass),f:fmt(r.fail)})};
  else if(id==='api') cur={from:true,q:tx('q1.api',{k:fmt(r.k)}),steps:[`${fmt(r.k)} × 500 = ${fmt(r.own)}`,`${fmt(r.k)} × 40 = ${fmt(r.lib)}`,`${fmt(r.own)} − ${fmt(r.lib)} = ${fmt(r.saved)}`],ans:tx('c.saved',{s:fmt(r.saved)})};
  else cur={from:true,q:tx('q1.review',{k:fmt(r.k),p:fmt(r.pc)}),steps:[`${fmt(r.k)} × ${fmt(r.pc)} % = ${fmt(r.caught)}`,`${fmt(r.k)} − ${fmt(r.caught)} = ${fmt(r.left)}`],ans:tx('a1r',{a:fmt(r.caught),b:fmt(r.left)})};
  const n2=pick([3,5,8,10]);
  const q2={q:tx('q1.git',{n:n2}),steps:[`${n2} × ${n2-1} ÷ 2 = ${n2*(n2-1)/2}`,tx('s2')],ans:tx('a1g',{p:n2*(n2-1)/2})};
  const w3=pick([0,1,2]);
  const q3={q:tx('q3.'+w3),steps:[tx('s3a'),tx('s3b')],ans:tx('a3.'+w3)};
  const w4=pick([0,1,2]);
  const q4={q:tx('q4.'+w4),steps:[tx('s4a'),tx('s4b')],ans:tx('a4.'+w4)};
  const w5=pick([0,1,2]);
  const q5={q:tx('q5.'+w5),steps:[tx('s5a'),tx('s5b')],ans:tx('a5.'+w5)};
  const w6=pick([0,1]);
  const q6={q:tx('q6.'+w6),steps:[tx('s6a'),tx('s6b')],ans:tx('a6.'+w6)};
  return [cur,q2,q3,q4,q5,q6];
},
parse(q,nums,setP,x){ const low=x.raw.toLowerCase(); let first=true;
  nums.filter(n=>!n.kind).forEach(n=>{ const aft=low.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').slice(0,3); n.kind='used';
    if(/^\s*%/.test(aft)) setP('p',n.v); else if(first&&(x.ex&&x.ex.id==='git'||x.ex&&x.ex.id==='cycle'&&false)) { setP('n',n.v); first=false; } else { setP('k',n.v); first=false; } }); },
tests:[
  ["en","software development life cycle for a school canteen app, 3 iterations","cycle",{"k":3}],
  ["en","version control with git: team of 4 programmers, branches and merge conflicts","git",{"n":4}],
  ["en","test cases for a ticket price function: 10 tests, 80% pass","tests",{"k":10,"p":80}],
  ["en","using a library and an API in a weather app: 4 features","api",{"k":4}],
  ["en","code review and debugging: syntax, runtime and logic errors, 10 bugs","review",{"k":10}],
  ["es","ingeniería de software: control de versiones, equipo de 5","git",{"n":5}],
  ["es","casos de prueba para la función del precio de entradas","tests",{}],
  ["hi","सॉफ़्टवेयर इंजीनियरिंग: कैंटीन ऐप का जीवन चक्र","cycle",{}],
  ["hi","कोड समीक्षा: वाक्य-रचना, रनटाइम और तर्क त्रुटियाँ","review",{}],
  ["te","సాఫ్ట్‌వేర్ ఇంజనీరింగ్: వాతావరణ యాప్‌లో లైబ్రరీ, ఏపీఐ","api",{}],
  ["te","వెర్షన్ నియంత్రణ: 4 మంది బృందం","git",{"n":4}],
  ["ta","மென்பொருள் பொறியியல்: சோதனை நிகழ்வுகள், 10 சோதனைகள்","tests",{"k":10}],
  ["ta","நிரல் மீளாய்வு: பிழைகளைக் கண்டறிதல்","review",{}],
  ["kn","ಸಾಫ್ಟ್‌ವೇರ್ ಎಂಜಿನಿಯರಿಂಗ್: ಕ್ಯಾಂಟೀನ್ ಆ್ಯಪ್ ಜೀವನಚಕ್ರ","cycle",{}],
  ["kn","ಸಾಫ್ಟ್‌ವೇರ್ ಎಂಜಿನಿಯರಿಂಗ್: ಹವಾಮಾನ ಆ್ಯಪ್‌ನಲ್ಲಿ ಲೈಬ್ರರಿ","api",{}]
],
i18n:{
 en:{
   "sw.cyc11":"A team of {n} person builds a school canteen app in {k} short round of 2 weeks each.","sw.cyc1N":"A team of {n} person builds a school canteen app in {k} short rounds of 2 weeks each.","sw.cycN1":"A team of {n} people builds a school canteen app in {k} short round of 2 weeks each.","sw.cycNN":"A team of {n} people builds a school canteen app in {k} short rounds of 2 weeks each.","sw.cIdea":"Software is built in a <b>cycle</b>: ask users what they need, plan, write the code, test it, release it, then listen and improve.","sw.cWeeks1":"{k} round × 2 weeks = <b>{w} weeks</b>. Each round ends with a working, tested app that users can try.","sw.cWeeksN":"{k} rounds × 2 weeks = <b>{w} weeks</b>. Each round ends with a working, tested app that users can try.","sw.cSmall":"Small rounds catch mistakes early: users say what is wrong before the team builds too much of the wrong thing.","sw.cTry":"Try it: add more rounds. The app gets better step by step, and the weeks add up.","sw.git11":"{n} programmer works on a game together. Each makes {k} saved change (commits) this sprint.","sw.git1N":"{n} programmer works on a game together. Each makes {k} saved changes (commits) this sprint.","sw.gitN1":"{n} programmers work on a game together. Each makes {k} saved change (commits) this sprint.","sw.gitNN":"{n} programmers work on a game together. Each makes {k} saved changes (commits) this sprint.","sw.gIdea":"<b>Version control</b> keeps every saved change, so the team can share work, see who changed what, and undo mistakes.","sw.gCount":"Changes: {n} × {k} = <b>{c} commits</b>. Pairs of people who may need to talk: {n} × {m} ÷ 2 = <b>{p}</b>.","sw.gAlone":"Working alone, there is nobody to clash with, but also nobody to check your work.","sw.gMany":"More people means many more pairs to keep in step, so clear messages and small changes matter.","sw.gTry":"Try it: double the team. The number of pairs grows much faster than the team.","sw.tst1":"A ticket price rule (price depends on age) is checked with {k} test. Each test gives an age and the price it should get.","sw.tstN":"A ticket price rule (price depends on age) is checked with {k} tests. Each test gives an age and the price it should get.","sw.tIdea":"A <b>test</b> runs the code with an input and compares the result with the expected answer. Good tests try normal ages, edge ages (like exactly 60) and wrong input (like −3).","sw.tPassI":"{pc}% of {k} pass: <b>{p} pass</b>, <b>{f} fail</b>.","sw.tPassA":"{pc}% of {k} is about {p}: <b>{p} pass</b>, <b>{f} fail</b>.","sw.tFail":"Each failing test points to a bug (a mistake in the code). Find it, fix it, then run all the tests again.","sw.tAll":"Every test passes. That is good, but only as good as the tests you wrote.","sw.tTry":"Try it: lower the pass rate. More tests turn red, each one a bug to fix.","sw.api1":"A weather app needs {k} feature, like maps and temperatures.","sw.apiN":"A weather app needs {k} features, like maps and temperatures.","sw.aIdea":"A <b>library</b> is tested code you can reuse. An <b>{api}</b> is a set of requests another program understands, like \"weather for this city?\".","sw.aLines":"From scratch: about {k} × 500 = {own} lines. With a library and an {api}: about {k} × 40 = {lib} lines.","sw.aSave":"That saves about <b>{s} lines</b>. Read the documentation, credit the source and check the licence.","sw.aTry":"Try it: add features. The lines saved grow with every feature.","sw.rev11":"A program has {k} bug (a mistake). {n} reviewer reads the code before it is released.","sw.rev1N":"A program has {k} bug (a mistake). {n} reviewers read the code before it is released.","sw.revN1":"A program has {k} bugs (mistakes). {n} reviewer reads the code before it is released.","sw.revNN":"A program has {k} bugs (mistakes). {n} reviewers read the code before it is released.","sw.rIdea":"In a <b>code review</b>, other programmers read the change line by line. A second pair of eyes catches mistakes the writer missed.","sw.rCaughtI":"They catch {pc}% of {k}: <b>{c} found</b> before release, <b>{l} left</b> for users to meet.","sw.rCaughtA":"They catch {pc}% of {k} (about {c}): <b>{c} found</b> before release, <b>{l} left</b> for users to meet.","sw.rKinds":"Some bugs stop the program running, some crash it, and some quietly give wrong answers. Tests and reviews find different kinds.","sw.rTry":"Try it: raise the share caught. Fewer bugs slip through to users.",
  "name":"Software Engineering: Building Programs in Teams",
  "fsub":"programs are built in cycles: requirements → design → code → test → release → maintain; teams share work with version control, reuse libraries and APIs, test against the specification and review each other's code",
  "idea":"Real programs are too big for one person in one go. Teams agree what the program must do (requirements), split it into modules, write and test small pieces, keep every change in version control, reuse tested libraries and APIs, and review each other's code. They release, listen to users and improve in short cycles.",
  "p.n":"team size / reviewers","p.k":"iterations / tests / features / bugs","p.p":"tests passing / bugs caught",
  "ex.cycle":"🔁 Life cycle: a school canteen app","ex.git":"🌿 Version control: a team game project","ex.tests":"🧪 Testing a ticket price function","ex.api":"🧰 Libraries and APIs: a weather app","ex.review":"👀 Code review and debugging",
  "v.team":"team members","v.iter":"iterations","v.weeks":"weeks","v.paths":"communication paths","v.commits":"commits","v.tests":"test cases","v.pass":"passing","v.fail":"failing","v.feat":"features","v.own":"lines written from scratch","v.lib":"lines using libraries","v.bugs":"bugs in the code","v.revs":"reviewers","v.caught":"bugs caught in review","v.left":"bugs left",
  "c.req":"requirements","c.design":"design","c.code":"code","c.test":"test","c.release":"release","c.maint":"maintain","c.iter":"iteration {k} of the cycle",
  "c.main":"main version","c.merge":"merge into main","c.conflict":"merge conflict: talk and fix",
  "c.in":"input","c.exp":"expected","c.got":"result","c.kind":"case type","c.age":"age {a}","c.normal":"normal","c.edge":"edge","c.invalid":"invalid",
  "c.scratch":"write it yourself","c.withlib":"use a library","c.app":"app","c.service":"weather service","c.req2":"request: city →","c.resp":"← response: 31 °C",
  "c.syn":"syntax error","c.run":"runtime error","c.log":"logic error",
  "c.code":"step-through pseudo-code","c.weeks":"{w} weeks of 2-week cycles","c.commits":"{c} commits this sprint","c.passed":"{a} of {b} tests pass","c.saved":"{s} lines saved","c.caught":"review caught {a} of {b} bugs",
  "c.tip.cycle":"short cycles, real users, small changes","c.tip.git":"commit often, small changes, clear messages","c.tip.tests":"test normal, edge and invalid cases","c.tip.api":"read the documentation first","c.tip.review":"a second pair of eyes finds more",
  "k.cycle1":"ask users: what must the app do?","k.cycle2":"split into modules: menu, order, payment","k.cycle3":"build, then test each module","k.cycle4":"release, collect feedback, repeat",
  "k.git1":"make a branch for your feature","k.git2":"commit small changes with a message","k.git3":"open a request to merge","k.git4":"review, fix conflicts, merge into main",
  "k.tests1":"price(age): rule from the specification","k.tests2":"check each test: result = expected?","k.tests3":"✗ → debug, fix, run all tests again","k.tests4":"add a test for every bug found",
  "k.api1":"import the map and weather library","k.api2":"send request: weather for a city","k.api3":"read the response: temperature","k.api4":"show it; handle no connection",
  "k.review1":"read the change line by line","k.review2":"check names, comments, tests","k.review3":"suggest fixes politely","k.review4":"approve when tests pass",
  "k.line1":"total ← 0","k.line2":"show \"Total: \" total   ← missing quote","k.line3":"for each item in cart","k.line4":"  average ← total ÷ count   (count = 0?)","k.line5":"  total ← total + price","k.line6":"  if age > 60: discount   (should be ≥ 60)","k.line7":"show total","k.line8":"end",
  "t1.cycle":"A team of {n} builds the canteen app in {k} short iterations (2 weeks each, {w} weeks). Each loop goes from what users need to a working, tested release.",
  "t1.git":"{n} programmers each work on a branch; that makes {pa} communication paths, and {c} commits this sprint. Version control keeps every change and lets the team undo mistakes.",
  "t1.tests":"{k} test cases check the price function against the specification: {ps} pass, {f} fail. Each failing test points to a bug to debug.",
  "t1.api":"Building {k} features from scratch would take about {o} lines; calling a tested library and a weather API takes about {l}: {s} lines saved.",
  "t1.review":"The code has {k} bugs. With {n} reviewers catching {p} %, {ca} are found before release and {le} slip through.",
  "t2.cycle":"Requirements first: a clear list of what the program must do prevents building the wrong thing. Documentation and comments explain the design to the next programmer.",
  "t2.git":"Pair programming and diverse teams catch more ideas and errors. Collaboration tools (shared repositories, issue lists, an editor or IDE) keep everyone in step.",
  "t2.tests":"Good test suites include normal cases, edge cases (exactly 5, 18, 60) and invalid input (−3, 200). Input validation is also a security defence.",
  "t2.api":"An API is a documented set of requests another program understands; a library is tested code you include. Read the documentation, credit the source and check the licence.",
  "t2.review":"Syntax errors stop the program from running; runtime errors crash it while running; logic errors give wrong answers silently. Tests and reviews find different kinds.",
  "t3":"Ask: you add a new feature (online payment). What else might break, who is affected, and which tests must you add?",
  "t4":"Platforms: the same app may run on phones, tablets and the web. Developers choose tools that run on many platforms or build separate versions.",
  "t5":"Choosing a language: Python is quick for data and teaching, JavaScript runs in every browser, C is fast for small devices. Each problem suits some languages better.",
  "t6":"Modules and objects: split a big program into parts with clear inputs and outputs, so each can be built, tested and reused alone.",
  "q1.cycle":"On the board: the team works in 2-week iterations and plans {k} iterations. How many weeks is that, and what happens in each one?","s1c":"each iteration: requirements → design → code → test → release","a1c":"{w} weeks",
  "q1.git":"How many communication paths are there in a team of {n} people?","a1g":"{p} paths","s2":"each pair of people is one path; bigger teams need more coordination",
  "q1.tests":"On the board: {k} test cases, {p} % pass. How many fail, and what do you do next?","s1t":"{f} failing tests → debug each, then rerun all tests","a1t":"{a} pass, {f} fail",
  "q1.api":"On the board: {k} features. Writing one from scratch takes about 500 lines; using a library takes about 40. How many lines are saved?",
  "q1.review":"On the board: {k} bugs; review catches {p} % of them. How many are caught and how many are left?","a1r":"{a} caught, {b} left",
  "q3.0":"print(\"Hello) will not run at all. Which kind of error?","q3.1":"A program divides by a count that can be 0 and crashes. Which kind of error?","q3.2":"An average is computed as total ÷ 2 for 3 marks. Which kind of error?",
  "s3a":"Syntax: breaks the language rules; the program does not start.","s3b":"Runtime: crashes while running. Logic: runs but gives wrong answers.",
  "a3.0":"syntax error","a3.1":"runtime error","a3.2":"logic error",
  "q4.0":"A ticket rule says children under 5 travel free. Name a normal, an edge and an invalid test.","q4.1":"Why commit small changes with clear messages?","q4.2":"Why read an API's documentation before using it?",
  "s4a":"Think about what can go wrong and who reads it later.","s4b":"Good habits save time for the whole team.",
  "a4.0":"age 10 (normal), age 5 (edge), age −2 (invalid)","a4.1":"easy to review, undo and understand","a4.2":"to send correct requests, handle errors and respect limits",
  "q5.0":"Which stage comes first in the software life cycle?","q5.1":"Users report a bug after release. Which stage is this?","q5.2":"Which stage checks the program against the specification?",
  "s5a":"requirements → design → code → test → release → maintain","s5b":"then the cycle repeats with feedback",
  "a5.0":"requirements","a5.1":"maintenance","a5.2":"testing",
  "q6.0":"A new feature lets students pay online. Name one implication to discuss.","q6.1":"Which language would you pick for a web page game, and why?",
  "s6a":"Think about users, privacy, security, cost and other platforms.","s6b":"Match the tool to the problem and the people.",
  "a6.0":"security and privacy of payment data (and students without cards)","a6.1":"JavaScript: it runs in every browser"
 },
 es:{
   "sw.cyc11":"Un equipo de {n} persona crea una app para la cantina escolar en {k} ronda corta de 2 semanas cada una.","sw.cyc1N":"Un equipo de {n} persona crea una app para la cantina escolar en {k} rondas cortas de 2 semanas cada una.","sw.cycN1":"Un equipo de {n} personas crea una app para la cantina escolar en {k} ronda corta de 2 semanas cada una.","sw.cycNN":"Un equipo de {n} personas crea una app para la cantina escolar en {k} rondas cortas de 2 semanas cada una.","sw.cIdea":"El software se construye en un <b>ciclo</b>: preguntar a los usuarios qué necesitan, planificar, escribir el código, probarlo, publicarlo, y luego escuchar y mejorar.","sw.cWeeks1":"{k} ronda × 2 semanas = <b>{w} semanas</b>. Cada ronda termina con una app que funciona, probada, que los usuarios pueden usar.","sw.cWeeksN":"{k} rondas × 2 semanas = <b>{w} semanas</b>. Cada ronda termina con una app que funciona, probada, que los usuarios pueden usar.","sw.cSmall":"Las rondas pequeñas detectan los errores pronto: los usuarios dicen qué está mal antes de que el equipo construya demasiado de lo que no es.","sw.cTry":"Pruébalo: añade más rondas. La app mejora paso a paso, y las semanas se van sumando.","sw.git11":"{n} programador trabaja juntos en un juego. Cada uno hace {k} cambio guardado (commits) en este sprint.","sw.git1N":"{n} programador trabaja juntos en un juego. Cada uno hace {k} cambios guardados (commits) en este sprint.","sw.gitN1":"{n} programadores trabajan juntos en un juego. Cada uno hace {k} cambio guardado (commits) en este sprint.","sw.gitNN":"{n} programadores trabajan juntos en un juego. Cada uno hace {k} cambios guardados (commits) en este sprint.","sw.gIdea":"El <b>control de versiones</b> guarda cada cambio, así que el equipo puede compartir trabajo, ver quién cambió qué y deshacer errores.","sw.gCount":"Cambios: {n} × {k} = <b>{c} commits</b>. Parejas de personas que quizá tengan que hablar: {n} × {m} ÷ 2 = <b>{p}</b>.","sw.gAlone":"Trabajando solo no hay nadie con quien chocar, pero tampoco nadie que revise tu trabajo.","sw.gMany":"Más personas significa muchas más parejas que coordinar, así que importan los mensajes claros y los cambios pequeños.","sw.gTry":"Pruébalo: duplica el equipo. El número de parejas crece mucho más rápido que el equipo.","sw.tst1":"Una regla de precio de entrada (el precio depende de la edad) se comprueba con {k} prueba. Cada prueba da una edad y el precio que le corresponde.","sw.tstN":"Una regla de precio de entrada (el precio depende de la edad) se comprueba con {k} pruebas. Cada prueba da una edad y el precio que le corresponde.","sw.tIdea":"Una <b>prueba</b> ejecuta el código con una entrada y compara el resultado con la respuesta esperada. Las buenas pruebas usan edades normales, edades límite (como 60 exactos) y entradas erróneas (como −3).","sw.tPassI":"El {pc}% de {k} pasan: <b>{p} pasan</b>, <b>{f} fallan</b>.","sw.tPassA":"El {pc}% de {k} son unas {p}: <b>{p} pasan</b>, <b>{f} fallan</b>.","sw.tFail":"Cada prueba fallida señala un fallo (un error en el código). Encuéntralo, arréglalo y vuelve a ejecutar todas las pruebas.","sw.tAll":"Todas las pruebas pasan. Eso es bueno, pero solo tan bueno como las pruebas que escribiste.","sw.tTry":"Pruébalo: baja el porcentaje de aprobados. Más pruebas se ponen en rojo, cada una un fallo que arreglar.","sw.api1":"Una app del tiempo necesita {k} función, como mapas y temperaturas.","sw.apiN":"Una app del tiempo necesita {k} funciones, como mapas y temperaturas.","sw.aIdea":"Una <b>biblioteca</b> es código probado que puedes reutilizar. Una <b>{api}</b> es un conjunto de peticiones que otro programa entiende, como \"¿el tiempo en esta ciudad?\".","sw.aLines":"Desde cero: unas {k} × 500 = {own} líneas. Con una biblioteca y una {api}: unas {k} × 40 = {lib} líneas.","sw.aSave":"Eso ahorra unas <b>{s} líneas</b>. Lee la documentación, cita la fuente y revisa la licencia.","sw.aTry":"Pruébalo: añade funciones. Las líneas ahorradas crecen con cada función.","sw.rev11":"Un programa tiene {k} fallo (un error). {n} revisor lee el código antes de publicarlo.","sw.rev1N":"Un programa tiene {k} fallo (un error). {n} revisores leen el código antes de publicarlo.","sw.revN1":"Un programa tiene {k} fallos (errores). {n} revisor lee el código antes de publicarlo.","sw.revNN":"Un programa tiene {k} fallos (errores). {n} revisores leen el código antes de publicarlo.","sw.rIdea":"En una <b>revisión de código</b>, otros programadores leen el cambio línea a línea. Otro par de ojos detecta errores que se le escaparon a quien lo escribió.","sw.rCaughtI":"Detectan el {pc}% de {k}: <b>{c} encontrados</b> antes de publicar, <b>{l} quedan</b> para que los encuentren los usuarios.","sw.rCaughtA":"Detectan el {pc}% de {k} (unos {c}): <b>{c} encontrados</b> antes de publicar, <b>{l} quedan</b> para que los encuentren los usuarios.","sw.rKinds":"Algunos fallos impiden que el programa arranque, otros lo cuelgan y otros dan respuestas erróneas sin avisar. Las pruebas y las revisiones encuentran tipos distintos.","sw.rTry":"Pruébalo: sube la parte detectada. Menos fallos llegan a los usuarios.",
  "name":"Ingeniería de software: crear programas en equipo",
  "fsub":"los programas se construyen en ciclos: requisitos → diseño → código → prueba → lanzamiento → mantenimiento; los equipos comparten trabajo con control de versiones, reutilizan bibliotecas y API, prueban contra la especificación y revisan el código de otros",
  "idea":"Los programas reales son demasiado grandes para una persona de una vez. Los equipos acuerdan qué debe hacer el programa (requisitos), lo dividen en módulos, escriben y prueban piezas pequeñas, guardan cada cambio en control de versiones, reutilizan bibliotecas y API probadas y revisan el código de los demás. Lanzan, escuchan a los usuarios y mejoran en ciclos cortos.",
  "p.n":"tamaño del equipo / revisores","p.k":"iteraciones / pruebas / funciones / errores","p.p":"pruebas que pasan / errores detectados",
  "ex.cycle":"🔁 Ciclo de vida: app del comedor escolar","ex.git":"🌿 Control de versiones: juego en equipo","ex.tests":"🧪 Probar la función del precio de entradas","ex.api":"🧰 Bibliotecas y API: app del tiempo","ex.review":"👀 Revisión de código y depuración",
  "v.team":"miembros del equipo","v.iter":"iteraciones","v.weeks":"semanas","v.paths":"canales de comunicación","v.commits":"confirmaciones","v.tests":"casos de prueba","v.pass":"pasan","v.fail":"fallan","v.feat":"funciones","v.own":"líneas escritas desde cero","v.lib":"líneas usando bibliotecas","v.bugs":"errores en el código","v.revs":"revisores","v.caught":"errores hallados en revisión","v.left":"errores que quedan",
  "c.req":"requisitos","c.design":"diseño","c.code":"código","c.test":"prueba","c.release":"lanzamiento","c.maint":"mantener","c.iter":"iteración {k} del ciclo",
  "c.main":"versión principal","c.merge":"fusionar en la principal","c.conflict":"conflicto de fusión: hablar y arreglar",
  "c.in":"entrada","c.exp":"esperado","c.got":"resultado","c.kind":"tipo de caso","c.age":"edad {a}","c.normal":"normal","c.edge":"límite","c.invalid":"no válido",
  "c.scratch":"escribirlo tú","c.withlib":"usar una biblioteca","c.app":"app","c.service":"servicio del tiempo","c.req2":"petición: ciudad →","c.resp":"← respuesta: 31 °C",
  "c.syn":"error de sintaxis","c.run":"error de ejecución","c.log":"error lógico",
  "c.code":"pseudocódigo paso a paso","c.weeks":"{w} semanas en ciclos de 2 semanas","c.commits":"{c} confirmaciones este sprint","c.passed":"pasan {a} de {b} pruebas","c.saved":"{s} líneas ahorradas","c.caught":"la revisión halló {a} de {b} errores",
  "c.tip.cycle":"ciclos cortos, usuarios reales, cambios pequeños","c.tip.git":"confirma a menudo, cambios pequeños, mensajes claros","c.tip.tests":"prueba casos normales, límite y no válidos","c.tip.api":"lee primero la documentación","c.tip.review":"otros ojos encuentran más",
  "k.cycle1":"preguntar: ¿qué debe hacer la app?","k.cycle2":"dividir en módulos: menú, pedido, pago","k.cycle3":"construir y probar cada módulo","k.cycle4":"lanzar, recoger opiniones, repetir",
  "k.git1":"crear una rama para tu función","k.git2":"confirmar cambios pequeños con mensaje","k.git3":"abrir una solicitud de fusión","k.git4":"revisar, resolver conflictos, fusionar",
  "k.tests1":"precio(edad): regla de la especificación","k.tests2":"cada prueba: ¿resultado = esperado?","k.tests3":"✗ → depurar, arreglar, repetir todo","k.tests4":"añadir una prueba por cada error",
  "k.api1":"importar la biblioteca de mapas y tiempo","k.api2":"enviar petición: tiempo de una ciudad","k.api3":"leer la respuesta: temperatura","k.api4":"mostrarla; manejar sin conexión",
  "k.review1":"leer el cambio línea a línea","k.review2":"revisar nombres, comentarios, pruebas","k.review3":"sugerir arreglos con respeto","k.review4":"aprobar cuando pasen las pruebas",
  "k.line1":"total ← 0","k.line2":"mostrar \"Total: \" total   ← falta comilla","k.line3":"para cada artículo del carrito","k.line4":"  media ← total ÷ cantidad   (¿cantidad = 0?)","k.line5":"  total ← total + precio","k.line6":"  si edad > 60: descuento   (debe ser ≥ 60)","k.line7":"mostrar total","k.line8":"fin",
  "t1.cycle":"Un equipo de {n} crea la app del comedor en {k} iteraciones cortas (2 semanas cada una, {w} semanas). Cada vuelta va de lo que necesitan los usuarios a una versión probada que funciona.",
  "t1.git":"{n} programadores trabajan cada uno en una rama; hay {pa} canales de comunicación y {c} confirmaciones este sprint. El control de versiones guarda cada cambio y permite deshacer errores.",
  "t1.tests":"{k} casos de prueba comprueban la función del precio con la especificación: pasan {ps}, fallan {f}. Cada fallo señala un error que depurar.",
  "t1.api":"Crear {k} funciones desde cero llevaría unas {o} líneas; llamar a una biblioteca probada y a una API del tiempo, unas {l}: {s} líneas ahorradas.",
  "t1.review":"El código tiene {k} errores. Con {n} revisores que detectan el {p} %, se hallan {ca} antes del lanzamiento y se escapan {le}.",
  "t2.cycle":"Primero los requisitos: una lista clara de lo que debe hacer el programa evita construir lo que no es. La documentación y los comentarios explican el diseño al siguiente programador.",
  "t2.git":"La programación en pareja y los equipos diversos aportan más ideas y detectan más errores. Las herramientas de colaboración (repositorios, listas de tareas, un editor o IDE) mantienen a todos coordinados.",
  "t2.tests":"Un buen conjunto de pruebas incluye casos normales, casos límite (justo 5, 18, 60) y entradas no válidas (−3, 200). Validar la entrada también protege la seguridad.",
  "t2.api":"Una API es un conjunto documentado de peticiones que otro programa entiende; una biblioteca es código probado que incluyes. Lee la documentación, cita la fuente y revisa la licencia.",
  "t2.review":"Los errores de sintaxis impiden ejecutar; los de ejecución lo bloquean al correr; los lógicos dan respuestas equivocadas en silencio. Pruebas y revisiones hallan tipos distintos.",
  "t3":"Pregunta: añades una función nueva (pago en línea). ¿Qué más podría romperse, a quién afecta y qué pruebas debes añadir?",
  "t4":"Plataformas: la misma app puede funcionar en teléfonos, tabletas y la web. Se eligen herramientas multiplataforma o se hacen versiones separadas.",
  "t5":"Elegir lenguaje: Python es rápido para datos y enseñanza, JavaScript funciona en todo navegador, C es veloz en dispositivos pequeños. Cada problema encaja mejor con ciertos lenguajes.",
  "t6":"Módulos y objetos: divide un programa grande en partes con entradas y salidas claras para construir, probar y reutilizar cada una por separado.",
  "q1.cycle":"En la pizarra: el equipo trabaja en iteraciones de 2 semanas y planea {k}. ¿Cuántas semanas son y qué pasa en cada una?","s1c":"cada iteración: requisitos → diseño → código → prueba → lanzamiento","a1c":"{w} semanas",
  "q1.git":"¿Cuántos canales de comunicación hay en un equipo de {n} personas?","a1g":"{p} canales","s2":"cada pareja de personas es un canal; los equipos grandes necesitan más coordinación",
  "q1.tests":"En la pizarra: {k} casos de prueba, pasa el {p} %. ¿Cuántos fallan y qué haces después?","s1t":"{f} pruebas fallan → depura cada una y repite todas","a1t":"pasan {a}, fallan {f}",
  "q1.api":"En la pizarra: {k} funciones. Escribir una desde cero lleva unas 500 líneas; con una biblioteca, unas 40. ¿Cuántas líneas se ahorran?",
  "q1.review":"En la pizarra: {k} errores; la revisión detecta el {p} %. ¿Cuántos se hallan y cuántos quedan?","a1r":"{a} hallados, {b} quedan",
  "q3.0":"print(\"Hola) no llega a ejecutarse. ¿Qué tipo de error es?","q3.1":"Un programa divide entre una cantidad que puede ser 0 y se bloquea. ¿Qué tipo de error?","q3.2":"Una media se calcula como total ÷ 2 para 3 notas. ¿Qué tipo de error?",
  "s3a":"Sintaxis: rompe las reglas del lenguaje; el programa no arranca.","s3b":"Ejecución: se bloquea al correr. Lógico: corre pero da respuestas erróneas.",
  "a3.0":"error de sintaxis","a3.1":"error de ejecución","a3.2":"error lógico",
  "q4.0":"Una regla dice que los menores de 5 viajan gratis. Da una prueba normal, una límite y una no válida.","q4.1":"¿Por qué confirmar cambios pequeños con mensajes claros?","q4.2":"¿Por qué leer la documentación de una API antes de usarla?",
  "s4a":"Piensa qué puede fallar y quién lo leerá después.","s4b":"Los buenos hábitos ahorran tiempo a todo el equipo.",
  "a4.0":"edad 10 (normal), edad 5 (límite), edad −2 (no válida)","a4.1":"fáciles de revisar, deshacer y entender","a4.2":"para enviar peticiones correctas, manejar errores y respetar límites",
  "q5.0":"¿Qué etapa va primero en el ciclo de vida del software?","q5.1":"Los usuarios informan de un error tras el lanzamiento. ¿Qué etapa es?","q5.2":"¿Qué etapa comprueba el programa contra la especificación?",
  "s5a":"requisitos → diseño → código → prueba → lanzamiento → mantenimiento","s5b":"luego el ciclo se repite con las opiniones",
  "a5.0":"requisitos","a5.1":"mantenimiento","a5.2":"pruebas",
  "q6.0":"Una función nueva permite pagar en línea. Nombra una consecuencia que debatir.","q6.1":"¿Qué lenguaje elegirías para un juego en una página web y por qué?",
  "s6a":"Piensa en usuarios, privacidad, seguridad, coste y otras plataformas.","s6b":"Ajusta la herramienta al problema y a las personas.",
  "a6.0":"seguridad y privacidad de los datos de pago (y alumnos sin tarjeta)","a6.1":"JavaScript: funciona en todos los navegadores"
 },
 hi:{
   "sw.cyc11":"{n} लोगों की एक टीम 2-2 हफ़्ते के {k} छोटे दौरों में स्कूल कैंटीन का ऐप बनाती है।","sw.cyc1N":"{n} लोगों की एक टीम 2-2 हफ़्ते के {k} छोटे दौरों में स्कूल कैंटीन का ऐप बनाती है।","sw.cycN1":"{n} लोगों की एक टीम 2-2 हफ़्ते के {k} छोटे दौरों में स्कूल कैंटीन का ऐप बनाती है।","sw.cycNN":"{n} लोगों की एक टीम 2-2 हफ़्ते के {k} छोटे दौरों में स्कूल कैंटीन का ऐप बनाती है।","sw.cIdea":"सॉफ़्टवेयर एक <b>चक्र</b> में बनता है: उपयोगकर्ताओं से पूछो कि उन्हें क्या चाहिए, योजना बनाओ, कोड लिखो, परखो, जारी करो, फिर सुनो और सुधारो।","sw.cWeeks1":"{k} दौर × 2 हफ़्ते = <b>{w} हफ़्ते</b>। हर दौर एक चलते, परखे हुए ऐप के साथ ख़त्म होता है जिसे उपयोगकर्ता आज़मा सकते हैं।","sw.cWeeksN":"{k} दौर × 2 हफ़्ते = <b>{w} हफ़्ते</b>। हर दौर एक चलते, परखे हुए ऐप के साथ ख़त्म होता है जिसे उपयोगकर्ता आज़मा सकते हैं।","sw.cSmall":"छोटे दौर ग़लतियाँ जल्दी पकड़ते हैं: टीम के ग़लत चीज़ ज़्यादा बनाने से पहले ही उपयोगकर्ता बता देते हैं कि क्या ग़लत है।","sw.cTry":"करके देखो: और दौर जोड़ो। ऐप कदम-दर-कदम बेहतर होता है, और हफ़्ते जुड़ते जाते हैं।","sw.git11":"{n} प्रोग्रामर मिलकर एक गेम पर काम करते हैं। इस स्प्रिंट में हर एक {k} सहेजे बदलाव (कमिट) करता है।","sw.git1N":"{n} प्रोग्रामर मिलकर एक गेम पर काम करते हैं। इस स्प्रिंट में हर एक {k} सहेजे बदलाव (कमिट) करता है।","sw.gitN1":"{n} प्रोग्रामर मिलकर एक गेम पर काम करते हैं। इस स्प्रिंट में हर एक {k} सहेजे बदलाव (कमिट) करता है।","sw.gitNN":"{n} प्रोग्रामर मिलकर एक गेम पर काम करते हैं। इस स्प्रिंट में हर एक {k} सहेजे बदलाव (कमिट) करता है।","sw.gIdea":"<b>संस्करण नियंत्रण</b> हर सहेजा बदलाव रखता है, ताकि टीम काम बाँट सके, देख सके किसने क्या बदला, और ग़लतियाँ पलट सके।","sw.gCount":"बदलाव: {n} × {k} = <b>{c} कमिट</b>। लोगों के जोड़े जिन्हें बात करनी पड़ सकती है: {n} × {m} ÷ 2 = <b>{p}</b>।","sw.gAlone":"अकेले काम करने पर किसी से टकराव नहीं, पर तुम्हारा काम जाँचने वाला भी कोई नहीं।","sw.gMany":"ज़्यादा लोग यानी तालमेल रखने के लिए बहुत ज़्यादा जोड़े, इसलिए साफ़ संदेश और छोटे बदलाव ज़रूरी हैं।","sw.gTry":"करके देखो: टीम दोगुनी करो। जोड़ों की संख्या टीम से कहीं ज़्यादा तेज़ी से बढ़ती है।","sw.tst1":"टिकट मूल्य का एक नियम (मूल्य उम्र पर निर्भर) {k} परीक्षणों से जाँचा जाता है। हर परीक्षण एक उम्र और उसका सही मूल्य देता है।","sw.tstN":"टिकट मूल्य का एक नियम (मूल्य उम्र पर निर्भर) {k} परीक्षणों से जाँचा जाता है। हर परीक्षण एक उम्र और उसका सही मूल्य देता है।","sw.tIdea":"<b>परीक्षण</b> कोड को एक इनपुट से चलाता है और परिणाम की तुलना अपेक्षित उत्तर से करता है। अच्छे परीक्षण सामान्य उम्र, सीमा वाली उम्र (जैसे ठीक 60) और ग़लत इनपुट (जैसे −3) आज़माते हैं।","sw.tPassI":"{k} का {pc}% पास होते हैं: <b>{p} पास</b>, <b>{f} फ़ेल</b>।","sw.tPassA":"{k} का {pc}% लगभग {p} है: <b>{p} पास</b>, <b>{f} फ़ेल</b>।","sw.tFail":"हर फ़ेल परीक्षण एक बग (कोड की ग़लती) की ओर इशारा करता है। उसे ढूँढो, ठीक करो, फिर सारे परीक्षण दोबारा चलाओ।","sw.tAll":"हर परीक्षण पास है। यह अच्छा है, पर उतना ही अच्छा जितने तुम्हारे लिखे परीक्षण।","sw.tTry":"करके देखो: पास दर घटाओ। ज़्यादा परीक्षण लाल होते हैं, हर एक ठीक करने लायक़ बग।","sw.api1":"एक मौसम ऐप को {k} सुविधाएँ चाहिए, जैसे नक्शे और तापमान।","sw.apiN":"एक मौसम ऐप को {k} सुविधाएँ चाहिए, जैसे नक्शे और तापमान।","sw.aIdea":"<b>लाइब्रेरी</b> परखा हुआ कोड है जिसे दोबारा उपयोग कर सकते हो। <b>{api}</b> अनुरोधों का ऐसा समूह है जिसे दूसरा प्रोग्राम समझता है, जैसे \"इस शहर का मौसम?\"।","sw.aLines":"शुरू से: लगभग {k} × 500 = {own} पंक्तियाँ। लाइब्रेरी और {api} के साथ: लगभग {k} × 40 = {lib} पंक्तियाँ।","sw.aSave":"इससे लगभग <b>{s} पंक्तियाँ</b> बचती हैं। दस्तावेज़ पढ़ो, स्रोत का श्रेय दो और लाइसेंस जाँचो।","sw.aTry":"करके देखो: सुविधाएँ जोड़ो। हर सुविधा के साथ बची पंक्तियाँ बढ़ती हैं।","sw.rev11":"एक प्रोग्राम में {k} बग (ग़लतियाँ) हैं। जारी होने से पहले {n} समीक्षक कोड पढ़ते हैं।","sw.rev1N":"एक प्रोग्राम में {k} बग (ग़लतियाँ) हैं। जारी होने से पहले {n} समीक्षक कोड पढ़ते हैं।","sw.revN1":"एक प्रोग्राम में {k} बग (ग़लतियाँ) हैं। जारी होने से पहले {n} समीक्षक कोड पढ़ते हैं।","sw.revNN":"एक प्रोग्राम में {k} बग (ग़लतियाँ) हैं। जारी होने से पहले {n} समीक्षक कोड पढ़ते हैं।","sw.rIdea":"<b>कोड समीक्षा</b> में दूसरे प्रोग्रामर बदलाव को पंक्ति-दर-पंक्ति पढ़ते हैं। आँखों की दूसरी जोड़ी वे ग़लतियाँ पकड़ती है जो लिखने वाले से छूट गईं।","sw.rCaughtI":"वे {k} का {pc}% पकड़ते हैं: जारी होने से पहले <b>{c} मिले</b>, उपयोगकर्ताओं के सामने आने को <b>{l} बचे</b>।","sw.rCaughtA":"वे {k} का {pc}% पकड़ते हैं (लगभग {c}): जारी होने से पहले <b>{c} मिले</b>, उपयोगकर्ताओं के सामने आने को <b>{l} बचे</b>।","sw.rKinds":"कुछ बग प्रोग्राम को चलने से रोकते हैं, कुछ उसे बंद कर देते हैं, और कुछ चुपचाप ग़लत उत्तर देते हैं। परीक्षण और समीक्षा अलग-अलग तरह के बग पकड़ते हैं।","sw.rTry":"करके देखो: पकड़े गए हिस्से को बढ़ाओ। कम बग उपयोगकर्ताओं तक पहुँचते हैं।",
  "name":"सॉफ़्टवेयर इंजीनियरिंग: टीम में प्रोग्राम बनाना",
  "fsub":"प्रोग्राम चक्रों में बनते हैं: आवश्यकताएँ → रूपरेखा → कोड → परीक्षण → जारी → रखरखाव; टीमें संस्करण नियंत्रण से काम बाँटती हैं, लाइब्रेरी और एपीआई दोबारा उपयोग करती हैं, विनिर्देश से परखती हैं और एक-दूसरे का कोड जाँचती हैं",
  "idea":"असली प्रोग्राम एक व्यक्ति के लिए एक बार में बहुत बड़े होते हैं। टीमें तय करती हैं कि प्रोग्राम क्या करे (आवश्यकताएँ), उसे मॉड्यूलों में बाँटती हैं, छोटे टुकड़े लिखकर परखती हैं, हर बदलाव संस्करण नियंत्रण में रखती हैं, परखी हुई लाइब्रेरी और एपीआई लेती हैं, और एक-दूसरे का कोड जाँचती हैं। वे जारी करती हैं, उपयोगकर्ताओं को सुनती हैं और छोटे चक्रों में सुधारती हैं।",
  "p.n":"टीम का आकार / समीक्षक","p.k":"चक्र / परीक्षण / सुविधाएँ / त्रुटियाँ","p.p":"सफल परीक्षण / पकड़ी त्रुटियाँ",
  "ex.cycle":"🔁 जीवन चक्र: स्कूल कैंटीन ऐप","ex.git":"🌿 संस्करण नियंत्रण: टीम का खेल प्रोजेक्ट","ex.tests":"🧪 टिकट मूल्य फलन का परीक्षण","ex.api":"🧰 लाइब्रेरी और एपीआई: मौसम ऐप","ex.review":"👀 कोड समीक्षा और त्रुटि सुधार",
  "v.team":"टीम सदस्य","v.iter":"चक्र","v.weeks":"सप्ताह","v.paths":"संवाद मार्ग","v.commits":"सहेजे बदलाव","v.tests":"परीक्षण स्थितियाँ","v.pass":"सफल","v.fail":"विफल","v.feat":"सुविधाएँ","v.own":"शून्य से लिखी पंक्तियाँ","v.lib":"लाइब्रेरी से पंक्तियाँ","v.bugs":"कोड में त्रुटियाँ","v.revs":"समीक्षक","v.caught":"समीक्षा में पकड़ी त्रुटियाँ","v.left":"बची त्रुटियाँ",
  "c.req":"आवश्यकताएँ","c.design":"रूपरेखा","c.code":"कोड","c.test":"परीक्षण","c.release":"जारी","c.maint":"रखरखाव","c.iter":"चक्र {k}",
  "c.main":"मुख्य संस्करण","c.merge":"मुख्य में मिलाओ","c.conflict":"मिलान टकराव: बात करो, सुधारो",
  "c.in":"इनपुट","c.exp":"अपेक्षित","c.got":"परिणाम","c.kind":"स्थिति प्रकार","c.age":"आयु {a}","c.normal":"सामान्य","c.edge":"सीमा","c.invalid":"अमान्य",
  "c.scratch":"ख़ुद लिखो","c.withlib":"लाइब्रेरी लो","c.app":"ऐप","c.service":"मौसम सेवा","c.req2":"अनुरोध: शहर →","c.resp":"← उत्तर: 31 °C",
  "c.syn":"वाक्य-रचना त्रुटि","c.run":"चलते समय त्रुटि","c.log":"तर्क त्रुटि",
  "c.code":"चरण-दर-चरण छद्म कोड","c.weeks":"2-सप्ताह चक्रों में {w} सप्ताह","c.commits":"इस दौर में {c} बदलाव","c.passed":"{b} में से {a} परीक्षण सफल","c.saved":"{s} पंक्तियाँ बचीं","c.caught":"समीक्षा ने {b} में से {a} त्रुटियाँ पकड़ीं",
  "c.tip.cycle":"छोटे चक्र, असली उपयोगकर्ता, छोटे बदलाव","c.tip.git":"बार-बार सहेजो, छोटे बदलाव, साफ़ संदेश","c.tip.tests":"सामान्य, सीमा और अमान्य स्थितियाँ परखो","c.tip.api":"पहले प्रलेखन पढ़ो","c.tip.review":"दूसरी आँखें अधिक पकड़ती हैं",
  "k.cycle1":"उपयोगकर्ताओं से पूछो: ऐप क्या करे?","k.cycle2":"मॉड्यूल बनाओ: मेनू, ऑर्डर, भुगतान","k.cycle3":"हर मॉड्यूल बनाओ, फिर परखो","k.cycle4":"जारी करो, राय लो, दोहराओ",
  "k.git1":"अपनी सुविधा के लिए शाखा बनाओ","k.git2":"संदेश के साथ छोटे बदलाव सहेजो","k.git3":"मिलाने का अनुरोध खोलो","k.git4":"समीक्षा, टकराव सुधार, मुख्य में मिलाओ",
  "k.tests1":"मूल्य(आयु): विनिर्देश का नियम","k.tests2":"हर परीक्षण: परिणाम = अपेक्षित?","k.tests3":"✗ → त्रुटि खोजो, सुधारो, सब फिर चलाओ","k.tests4":"हर मिली त्रुटि का परीक्षण जोड़ो",
  "k.api1":"नक़्शा और मौसम लाइब्रेरी जोड़ो","k.api2":"अनुरोध भेजो: शहर का मौसम","k.api3":"उत्तर पढ़ो: तापमान","k.api4":"दिखाओ; कनेक्शन न हो तो संभालो",
  "k.review1":"बदलाव पंक्ति-दर-पंक्ति पढ़ो","k.review2":"नाम, टिप्पणियाँ, परीक्षण जाँचो","k.review3":"विनम्रता से सुधार सुझाओ","k.review4":"परीक्षण सफल हों तो स्वीकृत करो",
  "k.line1":"कुल ← 0","k.line2":"दिखाओ \"कुल: \" कुल   ← उद्धरण चिह्न छूटा","k.line3":"टोकरी की हर वस्तु के लिए","k.line4":"  औसत ← कुल ÷ गिनती   (गिनती = 0?)","k.line5":"  कुल ← कुल + मूल्य","k.line6":"  यदि आयु > 60: छूट   (≥ 60 होना चाहिए)","k.line7":"कुल दिखाओ","k.line8":"अंत",
  "t1.cycle":"{n} की टीम कैंटीन ऐप {k} छोटे चक्रों में बनाती है (हर एक 2 सप्ताह, कुल {w} सप्ताह)। हर चक्र उपयोगकर्ताओं की ज़रूरत से चलकर परखे हुए, चलते संस्करण तक जाता है।",
  "t1.git":"{n} प्रोग्रामर अपनी-अपनी शाखा पर काम करते हैं; {pa} संवाद मार्ग बनते हैं और इस दौर में {c} बदलाव सहेजे गए। संस्करण नियंत्रण हर बदलाव रखता है और ग़लती पलटने देता है।",
  "t1.tests":"{k} परीक्षण स्थितियाँ मूल्य फलन को विनिर्देश से जाँचती हैं: {ps} सफल, {f} विफल। हर विफल परीक्षण एक त्रुटि की ओर इशारा करता है।",
  "t1.api":"{k} सुविधाएँ शून्य से बनाने में लगभग {o} पंक्तियाँ लगतीं; परखी लाइब्रेरी और मौसम एपीआई बुलाने में लगभग {l}: {s} पंक्तियाँ बचीं।",
  "t1.review":"कोड में {k} त्रुटियाँ हैं। {n} समीक्षक {p} % पकड़ते हैं, तो {ca} जारी होने से पहले मिलती हैं और {le} छूट जाती हैं।",
  "t2.cycle":"पहले आवश्यकताएँ: प्रोग्राम क्या करे इसकी साफ़ सूची ग़लत चीज़ बनाने से बचाती है। प्रलेखन और टिप्पणियाँ अगले प्रोग्रामर को रूपरेखा समझाती हैं।",
  "t2.git":"जोड़ी में प्रोग्रामिंग और विविध टीमें अधिक विचार और त्रुटियाँ पकड़ती हैं। सहयोग उपकरण (साझा भंडार, काम की सूचियाँ, संपादक) सबको साथ रखते हैं।",
  "t2.tests":"अच्छे परीक्षण समूह में सामान्य, सीमा (ठीक 5, 18, 60) और अमान्य इनपुट (−3, 200) होते हैं। इनपुट की जाँच सुरक्षा का बचाव भी है।",
  "t2.api":"एपीआई अनुरोधों का प्रलेखित समूह है जिसे दूसरा प्रोग्राम समझता है; लाइब्रेरी परखा हुआ कोड है जिसे तुम जोड़ते हो। प्रलेखन पढ़ो, स्रोत का श्रेय दो, अनुज्ञा जाँचो।",
  "t2.review":"वाक्य-रचना त्रुटि प्रोग्राम चलने नहीं देती; चलते समय त्रुटि उसे बीच में रोक देती है; तर्क त्रुटि चुपचाप ग़लत उत्तर देती है। परीक्षण और समीक्षा अलग-अलग प्रकार पकड़ते हैं।",
  "t3":"पूछो: तुम नई सुविधा (ऑनलाइन भुगतान) जोड़ते हो। और क्या टूट सकता है, किस पर असर होगा, कौन-से परीक्षण जोड़ने होंगे?",
  "t4":"मंच: एक ही ऐप फ़ोन, टैबलेट और वेब पर चल सकता है। डेवलपर कई मंचों पर चलने वाले उपकरण चुनते हैं या अलग संस्करण बनाते हैं।",
  "t5":"भाषा चुनना: पाइथन आँकड़ों और पढ़ाने के लिए तेज़ है, जावास्क्रिप्ट हर ब्राउज़र में चलती है, सी छोटे उपकरणों पर तेज़ है। हर समस्या के लिए कुछ भाषाएँ बेहतर हैं।",
  "t6":"मॉड्यूल और वस्तुएँ: बड़े प्रोग्राम को साफ़ इनपुट-आउटपुट वाले भागों में बाँटो, ताकि हर भाग अलग बने, परखा जाए और दोबारा काम आए।",
  "q1.cycle":"बोर्ड पर: टीम 2-सप्ताह के चक्रों में काम करती है और {k} चक्रों की योजना है। कितने सप्ताह हुए, और हर चक्र में क्या होता है?","s1c":"हर चक्र: आवश्यकताएँ → रूपरेखा → कोड → परीक्षण → जारी","a1c":"{w} सप्ताह",
  "q1.git":"{n} लोगों की टीम में कितने संवाद मार्ग हैं?","a1g":"{p} मार्ग","s2":"हर जोड़ी एक मार्ग; बड़ी टीमों को अधिक तालमेल चाहिए",
  "q1.tests":"बोर्ड पर: {k} परीक्षण स्थितियाँ, {p} % सफल। कितनी विफल, और आगे क्या करोगे?","s1t":"{f} विफल परीक्षण → हर एक की त्रुटि खोजो, फिर सब चलाओ","a1t":"{a} सफल, {f} विफल",
  "q1.api":"बोर्ड पर: {k} सुविधाएँ। एक को शून्य से लिखने में लगभग 500 पंक्तियाँ; लाइब्रेरी से लगभग 40। कितनी पंक्तियाँ बचीं?",
  "q1.review":"बोर्ड पर: {k} त्रुटियाँ; समीक्षा {p} % पकड़ती है। कितनी पकड़ी गईं और कितनी बचीं?","a1r":"{a} पकड़ी, {b} बचीं",
  "q3.0":"दिखाओ(\"नमस्ते) बिल्कुल नहीं चलता। कौन-सी त्रुटि है?","q3.1":"प्रोग्राम ऐसी गिनती से भाग देता है जो 0 हो सकती है और रुक जाता है। कौन-सी त्रुटि?","q3.2":"3 अंकों का औसत कुल ÷ 2 से निकाला गया। कौन-सी त्रुटि?",
  "s3a":"वाक्य-रचना: भाषा के नियम तोड़ती है; प्रोग्राम शुरू नहीं होता।","s3b":"चलते समय: चलते-चलते रुकता है। तर्क: चलता है पर ग़लत उत्तर देता है।",
  "a3.0":"वाक्य-रचना त्रुटि","a3.1":"चलते समय त्रुटि","a3.2":"तर्क त्रुटि",
  "q4.0":"नियम: 5 से कम आयु के बच्चे मुफ़्त। एक सामान्य, एक सीमा और एक अमान्य परीक्षण बताओ।","q4.1":"छोटे बदलाव साफ़ संदेश के साथ क्यों सहेजें?","q4.2":"किसी एपीआई का प्रलेखन उपयोग से पहले क्यों पढ़ें?",
  "s4a":"सोचो क्या ग़लत हो सकता है और बाद में कौन पढ़ेगा।","s4b":"अच्छी आदतें पूरी टीम का समय बचाती हैं।",
  "a4.0":"आयु 10 (सामान्य), आयु 5 (सीमा), आयु −2 (अमान्य)","a4.1":"समीक्षा, पलटना और समझना आसान","a4.2":"सही अनुरोध भेजने, त्रुटियाँ संभालने और सीमाएँ मानने के लिए",
  "q5.0":"सॉफ़्टवेयर जीवन चक्र में पहला चरण कौन-सा है?","q5.1":"जारी होने के बाद उपयोगकर्ता त्रुटि बताते हैं। यह कौन-सा चरण है?","q5.2":"कौन-सा चरण प्रोग्राम को विनिर्देश से जाँचता है?",
  "s5a":"आवश्यकताएँ → रूपरेखा → कोड → परीक्षण → जारी → रखरखाव","s5b":"फिर राय के साथ चक्र दोहराता है",
  "a5.0":"आवश्यकताएँ","a5.1":"रखरखाव","a5.2":"परीक्षण",
  "q6.0":"नई सुविधा से विद्यार्थी ऑनलाइन भुगतान कर सकते हैं। चर्चा के लिए एक प्रभाव बताओ।","q6.1":"वेब पेज के खेल के लिए कौन-सी भाषा चुनोगे, और क्यों?",
  "s6a":"उपयोगकर्ता, निजता, सुरक्षा, लागत और दूसरे मंचों के बारे में सोचो।","s6b":"उपकरण को समस्या और लोगों से मिलाओ।",
  "a6.0":"भुगतान आँकड़ों की सुरक्षा और निजता (और बिना कार्ड वाले विद्यार्थी)","a6.1":"जावास्क्रिप्ट: हर ब्राउज़र में चलती है"
 },
 te:{
   "sw.cyc11":"{n} మంది బృందం ఒక్కొక్కటి 2 వారాల {k} చిన్న విడతల్లో బడి క్యాంటీన్ యాప్‌ను తయారుచేస్తుంది.","sw.cyc1N":"{n} మంది బృందం ఒక్కొక్కటి 2 వారాల {k} చిన్న విడతల్లో బడి క్యాంటీన్ యాప్‌ను తయారుచేస్తుంది.","sw.cycN1":"{n} మంది బృందం ఒక్కొక్కటి 2 వారాల {k} చిన్న విడతల్లో బడి క్యాంటీన్ యాప్‌ను తయారుచేస్తుంది.","sw.cycNN":"{n} మంది బృందం ఒక్కొక్కటి 2 వారాల {k} చిన్న విడతల్లో బడి క్యాంటీన్ యాప్‌ను తయారుచేస్తుంది.","sw.cIdea":"సాఫ్ట్‌వేర్ ఒక <b>చక్రం</b>లో తయారవుతుంది: వాడుకరులకు ఏం కావాలో అడగడం, ప్రణాళిక, కోడ్ రాయడం, పరీక్షించడం, విడుదల చేయడం, తర్వాత విని మెరుగుపరచడం.","sw.cWeeks1":"{k} విడతలు × 2 వారాలు = <b>{w} వారాలు</b>. ప్రతి విడత వాడుకరులు ప్రయత్నించగల, పనిచేసే, పరీక్షించిన యాప్‌తో ముగుస్తుంది.","sw.cWeeksN":"{k} విడతలు × 2 వారాలు = <b>{w} వారాలు</b>. ప్రతి విడత వాడుకరులు ప్రయత్నించగల, పనిచేసే, పరీక్షించిన యాప్‌తో ముగుస్తుంది.","sw.cSmall":"చిన్న విడతలు తప్పులను త్వరగా పట్టుకుంటాయి: బృందం తప్పుడు దాన్ని ఎక్కువగా తయారుచేసే ముందే వాడుకరులు ఏది తప్పో చెబుతారు.","sw.cTry":"ప్రయత్నించు: మరిన్ని విడతలు జోడించు. యాప్ అడుగడుగునా మెరుగవుతుంది, వారాలు కలుస్తూ పోతాయి.","sw.git11":"{n} ప్రోగ్రామర్లు కలిసి ఒక ఆటపై పనిచేస్తారు. ఈ స్ప్రింట్‌లో ఒక్కొక్కరు {k} భద్రపరిచిన మార్పులు (కమిట్‌లు) చేస్తారు.","sw.git1N":"{n} ప్రోగ్రామర్లు కలిసి ఒక ఆటపై పనిచేస్తారు. ఈ స్ప్రింట్‌లో ఒక్కొక్కరు {k} భద్రపరిచిన మార్పులు (కమిట్‌లు) చేస్తారు.","sw.gitN1":"{n} ప్రోగ్రామర్లు కలిసి ఒక ఆటపై పనిచేస్తారు. ఈ స్ప్రింట్‌లో ఒక్కొక్కరు {k} భద్రపరిచిన మార్పులు (కమిట్‌లు) చేస్తారు.","sw.gitNN":"{n} ప్రోగ్రామర్లు కలిసి ఒక ఆటపై పనిచేస్తారు. ఈ స్ప్రింట్‌లో ఒక్కొక్కరు {k} భద్రపరిచిన మార్పులు (కమిట్‌లు) చేస్తారు.","sw.gIdea":"<b>వెర్షన్ నియంత్రణ</b> ప్రతి భద్రపరిచిన మార్పును ఉంచుతుంది, కాబట్టి బృందం పనిని పంచుకోగలదు, ఎవరు ఏం మార్చారో చూడగలదు, తప్పులను రద్దు చేయగలదు.","sw.gCount":"మార్పులు: {n} × {k} = <b>{c} కమిట్‌లు</b>. మాట్లాడుకోవాల్సి రావచ్చే వ్యక్తుల జతలు: {n} × {m} ÷ 2 = <b>{p}</b>.","sw.gAlone":"ఒంటరిగా పనిచేస్తే ఎవరితోనూ ఘర్షణ ఉండదు, కానీ నీ పనిని సరిచూసేవారూ ఉండరు.","sw.gMany":"ఎక్కువ మంది అంటే సమన్వయం చేయాల్సిన జతలు చాలా ఎక్కువ, కాబట్టి స్పష్టమైన సందేశాలు, చిన్న మార్పులు ముఖ్యం.","sw.gTry":"ప్రయత్నించు: బృందాన్ని రెట్టింపు చేయి. జతల సంఖ్య బృందం కంటే చాలా వేగంగా పెరుగుతుంది.","sw.tst1":"టికెట్ ధర నియమం (ధర వయసుపై ఆధారపడుతుంది) {k} పరీక్షలతో సరిచూడబడుతుంది. ప్రతి పరీక్ష ఒక వయసును, దానికి రావాల్సిన ధరను ఇస్తుంది.","sw.tstN":"టికెట్ ధర నియమం (ధర వయసుపై ఆధారపడుతుంది) {k} పరీక్షలతో సరిచూడబడుతుంది. ప్రతి పరీక్ష ఒక వయసును, దానికి రావాల్సిన ధరను ఇస్తుంది.","sw.tIdea":"<b>పరీక్ష</b> కోడ్‌ను ఒక ఇన్‌పుట్‌తో నడిపి, ఫలితాన్ని ఆశించిన జవాబుతో పోలుస్తుంది. మంచి పరీక్షలు సాధారణ వయసులు, అంచు వయసులు (సరిగ్గా 60 లాంటివి), తప్పుడు ఇన్‌పుట్ (−3 లాంటివి) ప్రయత్నిస్తాయి.","sw.tPassI":"{k} లో {pc}% నెగ్గుతాయి: <b>{p} నెగ్గాయి</b>, <b>{f} విఫలమయ్యాయి</b>.","sw.tPassA":"{k} లో {pc}% సుమారు {p}: <b>{p} నెగ్గాయి</b>, <b>{f} విఫలమయ్యాయి</b>.","sw.tFail":"విఫలమైన ప్రతి పరీక్ష ఒక బగ్ (కోడ్‌లో తప్పు) ను సూచిస్తుంది. దాన్ని కనుగొని, సరిచేసి, తర్వాత అన్ని పరీక్షలను మళ్లీ నడుపు.","sw.tAll":"ప్రతి పరీక్ష నెగ్గింది. అది మంచిదే, కానీ నువ్వు రాసిన పరీక్షలు ఎంత మంచివో అంతే.","sw.tTry":"ప్రయత్నించు: నెగ్గే రేటును తగ్గించు. ఎక్కువ పరీక్షలు ఎర్రగా మారతాయి, ఒక్కొక్కటి సరిచేయాల్సిన బగ్.","sw.api1":"ఒక వాతావరణ యాప్‌కు {k} సౌకర్యాలు కావాలి, పటాలు, ఉష్ణోగ్రతల లాంటివి.","sw.apiN":"ఒక వాతావరణ యాప్‌కు {k} సౌకర్యాలు కావాలి, పటాలు, ఉష్ణోగ్రతల లాంటివి.","sw.aIdea":"<b>లైబ్రరీ</b> అంటే మళ్లీ వాడుకోగల పరీక్షించిన కోడ్. <b>{api}</b> అంటే మరో ప్రోగ్రామ్ అర్థం చేసుకునే అభ్యర్థనల సమూహం, \"ఈ నగర వాతావరణం?\" లాంటిది.","sw.aLines":"మొదటి నుంచి: సుమారు {k} × 500 = {own} పంక్తులు. లైబ్రరీ, {api} తో: సుమారు {k} × 40 = {lib} పంక్తులు.","sw.aSave":"దీనివల్ల సుమారు <b>{s} పంక్తులు</b> ఆదా అవుతాయి. పత్రాలు చదువు, మూలానికి గుర్తింపు ఇవ్వు, లైసెన్స్ సరిచూడు.","sw.aTry":"ప్రయత్నించు: సౌకర్యాలు జోడించు. ప్రతి సౌకర్యంతో ఆదా అయిన పంక్తులు పెరుగుతాయి.","sw.rev11":"ఒక ప్రోగ్రామ్‌లో {k} బగ్‌లు (తప్పులు) ఉన్నాయి. విడుదలకు ముందు {n} సమీక్షకులు కోడ్ చదువుతారు.","sw.rev1N":"ఒక ప్రోగ్రామ్‌లో {k} బగ్‌లు (తప్పులు) ఉన్నాయి. విడుదలకు ముందు {n} సమీక్షకులు కోడ్ చదువుతారు.","sw.revN1":"ఒక ప్రోగ్రామ్‌లో {k} బగ్‌లు (తప్పులు) ఉన్నాయి. విడుదలకు ముందు {n} సమీక్షకులు కోడ్ చదువుతారు.","sw.revNN":"ఒక ప్రోగ్రామ్‌లో {k} బగ్‌లు (తప్పులు) ఉన్నాయి. విడుదలకు ముందు {n} సమీక్షకులు కోడ్ చదువుతారు.","sw.rIdea":"<b>కోడ్ సమీక్ష</b>లో ఇతర ప్రోగ్రామర్లు మార్పును పంక్తి పంక్తిగా చదువుతారు. రాసినవారు చూడని తప్పులను రెండో జత కళ్లు పట్టుకుంటాయి.","sw.rCaughtI":"వారు {k} లో {pc}% పట్టుకుంటారు: విడుదలకు ముందే <b>{c} దొరికాయి</b>, వాడుకరులకు ఎదురయ్యేందుకు <b>{l} మిగిలాయి</b>.","sw.rCaughtA":"వారు {k} లో {pc}% పట్టుకుంటారు (సుమారు {c}): విడుదలకు ముందే <b>{c} దొరికాయి</b>, వాడుకరులకు ఎదురయ్యేందుకు <b>{l} మిగిలాయి</b>.","sw.rKinds":"కొన్ని బగ్‌లు ప్రోగ్రామ్‌ను నడవనివ్వవు, కొన్ని దాన్ని కుప్పకూలుస్తాయి, కొన్ని నిశ్శబ్దంగా తప్పు జవాబులు ఇస్తాయి. పరీక్షలు, సమీక్షలు వేర్వేరు రకాలను కనుగొంటాయి.","sw.rTry":"ప్రయత్నించు: పట్టుకునే భాగాన్ని పెంచు. తక్కువ బగ్‌లు వాడుకరులకు చేరతాయి.",
  "name":"సాఫ్ట్‌వేర్ ఇంజనీరింగ్: బృందంగా ప్రోగ్రామ్‌లు నిర్మించడం",
  "fsub":"ప్రోగ్రామ్‌లు చక్రాల్లో నిర్మిస్తారు: అవసరాలు → రూపకల్పన → కోడ్ → పరీక్ష → విడుదల → నిర్వహణ; బృందాలు వెర్షన్ నియంత్రణతో పని పంచుకుంటాయి, లైబ్రరీలు, ఏపీఐలు మళ్లీ వాడతాయి, నిర్దేశంతో పరీక్షిస్తాయి, ఒకరి కోడ్ మరొకరు సమీక్షిస్తారు",
  "idea":"నిజ ప్రోగ్రామ్‌లు ఒక్కరికి ఒకేసారి చాలా పెద్దవి. బృందాలు ప్రోగ్రామ్ ఏం చేయాలో (అవసరాలు) ఒప్పుకుని, దాన్ని మాడ్యూళ్లుగా విభజించి, చిన్న భాగాలు రాసి పరీక్షించి, ప్రతి మార్పును వెర్షన్ నియంత్రణలో ఉంచి, పరీక్షించిన లైబ్రరీలు, ఏపీఐలు వాడి, ఒకరి కోడ్ మరొకరు సమీక్షిస్తారు. విడుదల చేసి, వినియోగదారుల మాట విని, చిన్న చక్రాల్లో మెరుగుపరుస్తారు.",
  "p.n":"బృంద పరిమాణం / సమీక్షకులు","p.k":"చక్రాలు / పరీక్షలు / సౌకర్యాలు / దోషాలు","p.p":"నెగ్గిన పరీక్షలు / పట్టిన దోషాలు",
  "ex.cycle":"🔁 జీవన చక్రం: పాఠశాల క్యాంటీన్ యాప్","ex.git":"🌿 వెర్షన్ నియంత్రణ: బృంద ఆట ప్రాజెక్ట్","ex.tests":"🧪 టికెట్ ధర ప్రమేయం పరీక్ష","ex.api":"🧰 లైబ్రరీలు, ఏపీఐలు: వాతావరణ యాప్","ex.review":"👀 కోడ్ సమీక్ష, దోష సవరణ",
  "v.team":"బృంద సభ్యులు","v.iter":"చక్రాలు","v.weeks":"వారాలు","v.paths":"సంభాషణ మార్గాలు","v.commits":"భద్రపరచిన మార్పులు","v.tests":"పరీక్ష సందర్భాలు","v.pass":"నెగ్గినవి","v.fail":"విఫలమైనవి","v.feat":"సౌకర్యాలు","v.own":"మొదటి నుంచి రాసిన వరుసలు","v.lib":"లైబ్రరీతో వరుసలు","v.bugs":"కోడ్‌లో దోషాలు","v.revs":"సమీక్షకులు","v.caught":"సమీక్షలో పట్టిన దోషాలు","v.left":"మిగిలిన దోషాలు",
  "c.req":"అవసరాలు","c.design":"రూపకల్పన","c.code":"కోడ్","c.test":"పరీక్ష","c.release":"విడుదల","c.maint":"నిర్వహణ","c.iter":"చక్రం {k}",
  "c.main":"ప్రధాన వెర్షన్","c.merge":"ప్రధానంలో కలుపు","c.conflict":"కలయిక ఘర్షణ: మాట్లాడి సరిచేయి",
  "c.in":"ఇన్‌పుట్","c.exp":"ఆశించినది","c.got":"ఫలితం","c.kind":"సందర్భ రకం","c.age":"వయసు {a}","c.normal":"సాధారణ","c.edge":"అంచు","c.invalid":"చెల్లని",
  "c.scratch":"నువ్వే రాయి","c.withlib":"లైబ్రరీ వాడు","c.app":"యాప్","c.service":"వాతావరణ సేవ","c.req2":"అభ్యర్థన: నగరం →","c.resp":"← జవాబు: 31 °C",
  "c.syn":"వాక్య నిర్మాణ దోషం","c.run":"నడిచేటప్పుడు దోషం","c.log":"తర్క దోషం",
  "c.code":"దశలవారీ నకిలీ కోడ్","c.weeks":"2-వారాల చక్రాల్లో {w} వారాలు","c.commits":"ఈ విడతలో {c} మార్పులు","c.passed":"{b} లో {a} పరీక్షలు నెగ్గాయి","c.saved":"{s} వరుసలు ఆదా","c.caught":"సమీక్ష {b} లో {a} దోషాలు పట్టింది",
  "c.tip.cycle":"చిన్న చక్రాలు, నిజ వినియోగదారులు, చిన్న మార్పులు","c.tip.git":"తరచుగా భద్రపరచు, చిన్న మార్పులు, స్పష్ట సందేశాలు","c.tip.tests":"సాధారణ, అంచు, చెల్లని సందర్భాలు పరీక్షించు","c.tip.api":"ముందు పత్రాలు చదువు","c.tip.review":"రెండో జత కళ్లు ఎక్కువ పడతాయి",
  "k.cycle1":"వినియోగదారులను అడుగు: యాప్ ఏం చేయాలి?","k.cycle2":"మాడ్యూళ్లుగా విభజించు: మెనూ, ఆర్డర్, చెల్లింపు","k.cycle3":"ప్రతి మాడ్యూల్ నిర్మించి పరీక్షించు","k.cycle4":"విడుదల, అభిప్రాయం సేకరణ, మళ్లీ",
  "k.git1":"నీ సౌకర్యం కోసం శాఖ చెయ్యి","k.git2":"సందేశంతో చిన్న మార్పులు భద్రపరచు","k.git3":"కలపమని అభ్యర్థన తెరువు","k.git4":"సమీక్ష, ఘర్షణ సవరణ, ప్రధానంలో కలుపు",
  "k.tests1":"ధర(వయసు): నిర్దేశంలోని నియమం","k.tests2":"ప్రతి పరీక్ష: ఫలితం = ఆశించినదా?","k.tests3":"✗ → దోషం వెతుకు, సరిచేయి, అన్నీ మళ్లీ","k.tests4":"దొరికిన ప్రతి దోషానికి పరీక్ష జోడించు",
  "k.api1":"పటం, వాతావరణ లైబ్రరీ జోడించు","k.api2":"అభ్యర్థన పంపు: నగర వాతావరణం","k.api3":"జవాబు చదువు: ఉష్ణోగ్రత","k.api4":"చూపు; కనెక్షన్ లేకపోతే చూసుకో",
  "k.review1":"మార్పును వరుసవారీగా చదువు","k.review2":"పేర్లు, వ్యాఖ్యలు, పరీక్షలు తనిఖీ","k.review3":"మర్యాదగా సవరణలు సూచించు","k.review4":"పరీక్షలు నెగ్గితే ఆమోదించు",
  "k.line1":"మొత్తం ← 0","k.line2":"చూపు \"మొత్తం: \" మొత్తం   ← కొటేషన్ తప్పింది","k.line3":"బుట్టలోని ప్రతి వస్తువుకు","k.line4":"  సగటు ← మొత్తం ÷ లెక్క   (లెక్క = 0?)","k.line5":"  మొత్తం ← మొత్తం + ధర","k.line6":"  వయసు > 60 అయితే: రాయితీ   (≥ 60 కావాలి)","k.line7":"మొత్తం చూపు","k.line8":"ముగింపు",
  "t1.cycle":"{n} మంది బృందం క్యాంటీన్ యాప్‌ను {k} చిన్న చక్రాల్లో నిర్మిస్తుంది (ఒక్కొక్కటి 2 వారాలు, మొత్తం {w} వారాలు). ప్రతి చక్రం వినియోగదారుల అవసరం నుంచి పరీక్షించిన, పనిచేసే విడుదల వరకు వెళ్తుంది.",
  "t1.git":"{n} ప్రోగ్రామర్లు తలా ఒక శాఖపై పనిచేస్తారు; {pa} సంభాషణ మార్గాలు, ఈ విడతలో {c} మార్పులు. వెర్షన్ నియంత్రణ ప్రతి మార్పునూ దాచి పొరపాట్లను వెనక్కి తిప్పనిస్తుంది.",
  "t1.tests":"{k} పరీక్ష సందర్భాలు ధర ప్రమేయాన్ని నిర్దేశంతో తనిఖీ చేస్తాయి: {ps} నెగ్గాయి, {f} విఫలం. ప్రతి విఫల పరీక్ష ఒక దోషాన్ని చూపుతుంది.",
  "t1.api":"{k} సౌకర్యాలను మొదటి నుంచి కడితే సుమారు {o} వరుసలు; పరీక్షించిన లైబ్రరీ, వాతావరణ ఏపీఐ పిలిస్తే సుమారు {l}: {s} వరుసలు ఆదా.",
  "t1.review":"కోడ్‌లో {k} దోషాలు. {n} సమీక్షకులు {p} % పడితే విడుదలకు ముందు {ca} దొరుకుతాయి, {le} జారిపోతాయి.",
  "t2.cycle":"ముందు అవసరాలు: ప్రోగ్రామ్ ఏం చేయాలో స్పష్ట జాబితా తప్పు వస్తువు కట్టకుండా ఆపుతుంది. పత్రాలు, వ్యాఖ్యలు తర్వాతి ప్రోగ్రామర్‌కు రూపకల్పనను వివరిస్తాయి.",
  "t2.git":"జంట ప్రోగ్రామింగ్, వైవిధ్య బృందాలు ఎక్కువ ఆలోచనలు, దోషాలు పడతాయి. సహకార సాధనాలు (పంచుకునే భాండాగారాలు, పని జాబితాలు, సంపాదకం) అందరినీ కలిపి ఉంచుతాయి.",
  "t2.tests":"మంచి పరీక్ష సమూహంలో సాధారణ, అంచు (సరిగ్గా 5, 18, 60), చెల్లని ఇన్‌పుట్ (−3, 200) ఉంటాయి. ఇన్‌పుట్ తనిఖీ భద్రతకూ రక్షణ.",
  "t2.api":"ఏపీఐ అంటే మరో ప్రోగ్రామ్ అర్థం చేసుకునే పత్రబద్ధ అభ్యర్థనల సమూహం; లైబ్రరీ అంటే నువ్వు జోడించే పరీక్షించిన కోడ్. పత్రాలు చదువు, మూలానికి గుర్తింపు ఇవ్వు, అనుమతి చూడు.",
  "t2.review":"వాక్య నిర్మాణ దోషం ప్రోగ్రామ్‌ను నడవనివ్వదు; నడిచేటప్పుడు దోషం మధ్యలో ఆపేస్తుంది; తర్క దోషం మౌనంగా తప్పు జవాబిస్తుంది. పరీక్షలు, సమీక్షలు వేర్వేరు రకాలను పడతాయి.",
  "t3":"అడుగు: కొత్త సౌకర్యం (ఆన్‌లైన్ చెల్లింపు) జోడిస్తే ఇంకేం విరగొచ్చు, ఎవరిపై ప్రభావం, ఏ పరీక్షలు జోడించాలి?",
  "t4":"వేదికలు: అదే యాప్ ఫోన్లు, టాబ్లెట్లు, వెబ్‌పై నడవొచ్చు. డెవలపర్లు చాలా వేదికలపై నడిచే సాధనాలు ఎంచుకుంటారు లేదా వేర్వేరు వెర్షన్లు కడతారు.",
  "t5":"భాష ఎంపిక: పైథాన్ దత్తాంశానికి, బోధనకు వేగం, జావాస్క్రిప్ట్ ప్రతి బ్రౌజర్‌లో నడుస్తుంది, సి చిన్న పరికరాల్లో వేగం. ప్రతి సమస్యకు కొన్ని భాషలు బాగా సరిపోతాయి.",
  "t6":"మాడ్యూళ్లు, వస్తువులు: పెద్ద ప్రోగ్రామ్‌ను స్పష్ట ఇన్‌పుట్, అవుట్‌పుట్ ఉన్న భాగాలుగా విభజించు; ప్రతిదాన్ని విడిగా కట్టి, పరీక్షించి, మళ్లీ వాడొచ్చు.",
  "q1.cycle":"బోర్డుపై: బృందం 2-వారాల చక్రాల్లో పనిచేస్తుంది, {k} చక్రాలు ప్రణాళిక. ఎన్ని వారాలు, ప్రతి చక్రంలో ఏం జరుగుతుంది?","s1c":"ప్రతి చక్రం: అవసరాలు → రూపకల్పన → కోడ్ → పరీక్ష → విడుదల","a1c":"{w} వారాలు",
  "q1.git":"{n} మంది బృందంలో ఎన్ని సంభాషణ మార్గాలు?","a1g":"{p} మార్గాలు","s2":"ప్రతి జత ఒక మార్గం; పెద్ద బృందాలకు ఎక్కువ సమన్వయం కావాలి",
  "q1.tests":"బోర్డుపై: {k} పరీక్ష సందర్భాలు, {p} % నెగ్గాయి. ఎన్ని విఫలం, తర్వాత ఏం చేస్తావు?","s1t":"{f} విఫల పరీక్షలు → ప్రతిదాని దోషం వెతికి అన్నీ మళ్లీ నడుపు","a1t":"{a} నెగ్గాయి, {f} విఫలం",
  "q1.api":"బోర్డుపై: {k} సౌకర్యాలు. ఒకదాన్ని మొదటి నుంచి రాస్తే సుమారు 500 వరుసలు; లైబ్రరీతో సుమారు 40. ఎన్ని వరుసలు ఆదా?",
  "q1.review":"బోర్డుపై: {k} దోషాలు; సమీక్ష {p} % పడుతుంది. ఎన్ని పట్టారు, ఎన్ని మిగిలాయి?","a1r":"{a} పట్టారు, {b} మిగిలాయి",
  "q3.0":"చూపు(\"నమస్తే) అసలు నడవదు. ఏ దోషం?","q3.1":"ప్రోగ్రామ్ 0 కాగల లెక్కతో భాగిస్తూ ఆగిపోతుంది. ఏ దోషం?","q3.2":"3 మార్కుల సగటును మొత్తం ÷ 2 గా లెక్కించారు. ఏ దోషం?",
  "s3a":"వాక్య నిర్మాణం: భాష నియమాలు తప్పుతుంది; ప్రోగ్రామ్ మొదలవదు.","s3b":"నడిచేటప్పుడు: మధ్యలో ఆగిపోతుంది. తర్కం: నడుస్తుంది కానీ తప్పు జవాబిస్తుంది.",
  "a3.0":"వాక్య నిర్మాణ దోషం","a3.1":"నడిచేటప్పుడు దోషం","a3.2":"తర్క దోషం",
  "q4.0":"నియమం: 5 ఏళ్ల లోపు పిల్లలకు ఉచితం. ఒక సాధారణ, ఒక అంచు, ఒక చెల్లని పరీక్ష చెప్పు.","q4.1":"చిన్న మార్పులను స్పష్ట సందేశాలతో ఎందుకు భద్రపరచాలి?","q4.2":"ఏపీఐ వాడే ముందు దాని పత్రాలు ఎందుకు చదవాలి?",
  "s4a":"ఏం తప్పు జరగొచ్చో, తర్వాత ఎవరు చదువుతారో ఆలోచించు.","s4b":"మంచి అలవాట్లు బృందమంతటి సమయం ఆదా చేస్తాయి.",
  "a4.0":"వయసు 10 (సాధారణ), వయసు 5 (అంచు), వయసు −2 (చెల్లని)","a4.1":"సమీక్షించడం, వెనక్కి తిప్పడం, అర్థం చేసుకోవడం సులభం","a4.2":"సరైన అభ్యర్థనలు పంపడానికి, దోషాలు చూసుకోవడానికి, పరిమితులు పాటించడానికి",
  "q5.0":"సాఫ్ట్‌వేర్ జీవన చక్రంలో మొదటి దశ ఏది?","q5.1":"విడుదల తర్వాత వినియోగదారులు దోషం తెలిపారు. ఇది ఏ దశ?","q5.2":"ప్రోగ్రామ్‌ను నిర్దేశంతో ఏ దశ తనిఖీ చేస్తుంది?",
  "s5a":"అవసరాలు → రూపకల్పన → కోడ్ → పరీక్ష → విడుదల → నిర్వహణ","s5b":"తర్వాత అభిప్రాయాలతో చక్రం మళ్లీ",
  "a5.0":"అవసరాలు","a5.1":"నిర్వహణ","a5.2":"పరీక్ష",
  "q6.0":"కొత్త సౌకర్యంతో విద్యార్థులు ఆన్‌లైన్‌లో చెల్లించవచ్చు. చర్చించాల్సిన ఒక ప్రభావం చెప్పు.","q6.1":"వెబ్ పేజీ ఆటకు ఏ భాష ఎంచుకుంటావు, ఎందుకు?",
  "s6a":"వినియోగదారులు, గోప్యత, భద్రత, ఖర్చు, ఇతర వేదికల గురించి ఆలోచించు.","s6b":"సాధనాన్ని సమస్యకు, మనుషులకు సరిపోల్చు.",
  "a6.0":"చెల్లింపు దత్తాంశ భద్రత, గోప్యత (కార్డు లేని విద్యార్థులు కూడా)","a6.1":"జావాస్క్రిప్ట్: ప్రతి బ్రౌజర్‌లో నడుస్తుంది"
 },
 ta:{
   "sw.cyc11":"{n} பேர் கொண்ட குழு தலா 2 வாரங்கள் கொண்ட {k} சிறு சுற்றுகளில் பள்ளி உணவக செயலியை உருவாக்குகிறது.","sw.cyc1N":"{n} பேர் கொண்ட குழு தலா 2 வாரங்கள் கொண்ட {k} சிறு சுற்றுகளில் பள்ளி உணவக செயலியை உருவாக்குகிறது.","sw.cycN1":"{n} பேர் கொண்ட குழு தலா 2 வாரங்கள் கொண்ட {k} சிறு சுற்றுகளில் பள்ளி உணவக செயலியை உருவாக்குகிறது.","sw.cycNN":"{n} பேர் கொண்ட குழு தலா 2 வாரங்கள் கொண்ட {k} சிறு சுற்றுகளில் பள்ளி உணவக செயலியை உருவாக்குகிறது.","sw.cIdea":"மென்பொருள் ஒரு <b>சுழற்சியில்</b> உருவாகிறது: பயனர்களுக்கு என்ன தேவை என்று கேள், திட்டமிடு, குறியீடு எழுது, சோதி, வெளியிடு, பிறகு கேட்டு மேம்படுத்து.","sw.cWeeks1":"{k} சுற்றுகள் × 2 வாரங்கள் = <b>{w} வாரங்கள்</b>. ஒவ்வொரு சுற்றும் பயனர்கள் முயலக்கூடிய, இயங்கும், சோதிக்கப்பட்ட செயலியுடன் முடிகிறது.","sw.cWeeksN":"{k} சுற்றுகள் × 2 வாரங்கள் = <b>{w} வாரங்கள்</b>. ஒவ்வொரு சுற்றும் பயனர்கள் முயலக்கூடிய, இயங்கும், சோதிக்கப்பட்ட செயலியுடன் முடிகிறது.","sw.cSmall":"சிறு சுற்றுகள் தவறுகளை முன்பே பிடிக்கின்றன: குழு தவறானதை அதிகம் உருவாக்கும் முன்பே பயனர்கள் எது தவறு என்று சொல்கின்றனர்.","sw.cTry":"செய்து பார்: மேலும் சுற்றுகளைச் சேர். செயலி படிப்படியாக மேம்படுகிறது, வாரங்கள் கூடுகின்றன.","sw.git11":"{n} நிரலாளர்கள் சேர்ந்து ஒரு விளையாட்டில் பணிபுரிகின்றனர். இந்த ஓட்டத்தில் ஒவ்வொருவரும் {k} சேமித்த மாற்றங்கள் (கமிட்கள்) செய்கின்றனர்.","sw.git1N":"{n} நிரலாளர்கள் சேர்ந்து ஒரு விளையாட்டில் பணிபுரிகின்றனர். இந்த ஓட்டத்தில் ஒவ்வொருவரும் {k} சேமித்த மாற்றங்கள் (கமிட்கள்) செய்கின்றனர்.","sw.gitN1":"{n} நிரலாளர்கள் சேர்ந்து ஒரு விளையாட்டில் பணிபுரிகின்றனர். இந்த ஓட்டத்தில் ஒவ்வொருவரும் {k} சேமித்த மாற்றங்கள் (கமிட்கள்) செய்கின்றனர்.","sw.gitNN":"{n} நிரலாளர்கள் சேர்ந்து ஒரு விளையாட்டில் பணிபுரிகின்றனர். இந்த ஓட்டத்தில் ஒவ்வொருவரும் {k} சேமித்த மாற்றங்கள் (கமிட்கள்) செய்கின்றனர்.","sw.gIdea":"<b>பதிப்புக் கட்டுப்பாடு</b> ஒவ்வொரு சேமித்த மாற்றத்தையும் வைத்திருக்கிறது, எனவே குழு வேலையைப் பகிரலாம், யார் எதை மாற்றினார் என்று பார்க்கலாம், தவறுகளைத் திரும்பப் பெறலாம்.","sw.gCount":"மாற்றங்கள்: {n} × {k} = <b>{c} கமிட்கள்</b>. பேச வேண்டியிருக்கும் நபர் இணைகள்: {n} × {m} ÷ 2 = <b>{p}</b>.","sw.gAlone":"தனியாக வேலை செய்தால் யாருடனும் மோதல் இல்லை, ஆனால் உன் வேலையைச் சரிபார்க்கவும் யாரும் இல்லை.","sw.gMany":"அதிக நபர்கள் என்றால் ஒத்திசைக்க வேண்டிய இணைகள் மிக அதிகம், எனவே தெளிவான செய்திகளும் சிறு மாற்றங்களும் முக்கியம்.","sw.gTry":"செய்து பார்: குழுவை இரு மடங்காக்கு. இணைகளின் எண்ணிக்கை குழுவை விட மிக வேகமாக வளர்கிறது.","sw.tst1":"ஒரு டிக்கெட் விலை விதி (விலை வயதைப் பொறுத்தது) {k} சோதனைகளால் சரிபார்க்கப்படுகிறது. ஒவ்வொரு சோதனையும் ஒரு வயதையும் அதற்குரிய விலையையும் தருகிறது.","sw.tstN":"ஒரு டிக்கெட் விலை விதி (விலை வயதைப் பொறுத்தது) {k} சோதனைகளால் சரிபார்க்கப்படுகிறது. ஒவ்வொரு சோதனையும் ஒரு வயதையும் அதற்குரிய விலையையும் தருகிறது.","sw.tIdea":"<b>சோதனை</b> குறியீட்டை ஓர் உள்ளீட்டுடன் இயக்கி, விளைவை எதிர்பார்த்த விடையுடன் ஒப்பிடுகிறது. நல்ல சோதனைகள் இயல்பான வயதுகள், எல்லை வயதுகள் (சரியாக 60 போல), தவறான உள்ளீடு (−3 போல) ஆகியவற்றை முயல்கின்றன.","sw.tPassI":"{k} இல் {pc}% வெற்றி பெறுகின்றன: <b>{p} வெற்றி</b>, <b>{f} தோல்வி</b>.","sw.tPassA":"{k} இல் {pc}% சுமார் {p}: <b>{p} வெற்றி</b>, <b>{f} தோல்வி</b>.","sw.tFail":"தோல்வியடையும் ஒவ்வொரு சோதனையும் ஒரு பிழையைக் (குறியீட்டில் தவறு) காட்டுகிறது. அதைக் கண்டுபிடி, சரிசெய், பிறகு எல்லாச் சோதனைகளையும் மீண்டும் இயக்கு.","sw.tAll":"ஒவ்வொரு சோதனையும் வெற்றி பெறுகிறது. அது நல்லது, ஆனால் நீ எழுதிய சோதனைகள் அளவுக்கு மட்டுமே நல்லது.","sw.tTry":"செய்து பார்: வெற்றி வீதத்தைக் குறை. அதிகச் சோதனைகள் சிவப்பாகின்றன, ஒவ்வொன்றும் சரிசெய்ய வேண்டிய பிழை.","sw.api1":"ஒரு வானிலைச் செயலிக்கு {k} வசதிகள் தேவை, வரைபடங்களும் வெப்பநிலைகளும் போல.","sw.apiN":"ஒரு வானிலைச் செயலிக்கு {k} வசதிகள் தேவை, வரைபடங்களும் வெப்பநிலைகளும் போல.","sw.aIdea":"<b>நூலகம்</b> என்பது மீண்டும் பயன்படுத்தக்கூடிய சோதிக்கப்பட்ட குறியீடு. <b>{api}</b> என்பது இன்னொரு நிரல் புரிந்துகொள்ளும் கோரிக்கைகளின் தொகுப்பு, \"இந்த நகரின் வானிலை?\" போல.","sw.aLines":"புதிதாக: சுமார் {k} × 500 = {own} வரிகள். நூலகமும் {api} உம் கொண்டு: சுமார் {k} × 40 = {lib} வரிகள்.","sw.aSave":"இது சுமார் <b>{s} வரிகளைச்</b> சேமிக்கிறது. ஆவணங்களைப் படி, மூலத்துக்கு நன்றி குறிப்பிடு, உரிமத்தைச் சரிபார்.","sw.aTry":"செய்து பார்: வசதிகளைச் சேர். ஒவ்வொரு வசதியுடனும் சேமித்த வரிகள் வளர்கின்றன.","sw.rev11":"ஒரு நிரலில் {k} பிழைகள் (தவறுகள்) உள்ளன. வெளியிடுவதற்கு முன் {n} மதிப்பாய்வாளர்கள் குறியீட்டைப் படிக்கின்றனர்.","sw.rev1N":"ஒரு நிரலில் {k} பிழைகள் (தவறுகள்) உள்ளன. வெளியிடுவதற்கு முன் {n} மதிப்பாய்வாளர்கள் குறியீட்டைப் படிக்கின்றனர்.","sw.revN1":"ஒரு நிரலில் {k} பிழைகள் (தவறுகள்) உள்ளன. வெளியிடுவதற்கு முன் {n} மதிப்பாய்வாளர்கள் குறியீட்டைப் படிக்கின்றனர்.","sw.revNN":"ஒரு நிரலில் {k} பிழைகள் (தவறுகள்) உள்ளன. வெளியிடுவதற்கு முன் {n} மதிப்பாய்வாளர்கள் குறியீட்டைப் படிக்கின்றனர்.","sw.rIdea":"<b>குறியீட்டு மதிப்பாய்வில்</b> மற்ற நிரலாளர்கள் மாற்றத்தை வரி வரியாகப் படிக்கின்றனர். எழுதியவர் தவறவிட்ட தவறுகளை இரண்டாவது ஜோடிக் கண்கள் பிடிக்கின்றன.","sw.rCaughtI":"அவர்கள் {k} இல் {pc}% ஐப் பிடிக்கின்றனர்: வெளியீட்டுக்கு முன் <b>{c} கண்டுபிடிக்கப்பட்டன</b>, பயனர்கள் சந்திக்க <b>{l} மிஞ்சின</b>.","sw.rCaughtA":"அவர்கள் {k} இல் {pc}% ஐப் பிடிக்கின்றனர் (சுமார் {c}): வெளியீட்டுக்கு முன் <b>{c} கண்டுபிடிக்கப்பட்டன</b>, பயனர்கள் சந்திக்க <b>{l} மிஞ்சின</b>.","sw.rKinds":"சில பிழைகள் நிரலை ஓடவிடாமல் தடுக்கின்றன, சில அதைச் செயலிழக்கச் செய்கின்றன, சில அமைதியாகத் தவறான விடைகளைத் தருகின்றன. சோதனைகளும் மதிப்பாய்வுகளும் வெவ்வேறு வகைகளைக் கண்டுபிடிக்கின்றன.","sw.rTry":"செய்து பார்: பிடிக்கப்படும் பங்கை உயர்த்து. குறைவான பிழைகள் பயனர்களிடம் நழுவுகின்றன.",
  "name":"மென்பொருள் பொறியியல்: குழுவாக நிரல்களை உருவாக்குதல்",
  "fsub":"நிரல்கள் சுற்றுகளில் உருவாகின்றன: தேவைகள் → வடிவமைப்பு → குறிமுறை → சோதனை → வெளியீடு → பராமரிப்பு; குழுக்கள் பதிப்புக் கட்டுப்பாட்டால் வேலையைப் பகிர்கின்றன, நூலகங்களையும் ஏபிஐகளையும் மீண்டும் பயன்படுத்துகின்றன, விவரக்குறிப்புடன் சோதிக்கின்றன, ஒருவர் குறிமுறையை மற்றவர் மீளாய்வு செய்கின்றனர்",
  "idea":"உண்மையான நிரல்கள் ஒருவருக்கு ஒரே முறையில் மிகப் பெரியவை. குழுக்கள் நிரல் என்ன செய்ய வேண்டும் (தேவைகள்) என ஒப்புக்கொண்டு, அதைக் கூறுகளாகப் பிரித்து, சிறு துண்டுகளை எழுதிச் சோதித்து, ஒவ்வொரு மாற்றத்தையும் பதிப்புக் கட்டுப்பாட்டில் வைத்து, சோதித்த நூலகங்களையும் ஏபிஐகளையும் பயன்படுத்தி, ஒருவர் குறிமுறையை மற்றவர் மீளாய்வு செய்கின்றனர். வெளியிட்டு, பயனர்களைக் கேட்டு, சிறு சுற்றுகளில் மேம்படுத்துகின்றனர்.",
  "p.n":"குழு அளவு / மீளாய்வாளர்கள்","p.k":"சுற்றுகள் / சோதனைகள் / வசதிகள் / பிழைகள்","p.p":"வென்ற சோதனைகள் / பிடித்த பிழைகள்",
  "ex.cycle":"🔁 வாழ்க்கைச் சுற்று: பள்ளிச் சிற்றுண்டிச் செயலி","ex.git":"🌿 பதிப்புக் கட்டுப்பாடு: குழு விளையாட்டுத் திட்டம்","ex.tests":"🧪 பயணச்சீட்டு விலைச் சார்பைச் சோதித்தல்","ex.api":"🧰 நூலகங்களும் ஏபிஐகளும்: வானிலைச் செயலி","ex.review":"👀 நிரல் மீளாய்வும் பிழைநீக்கமும்",
  "v.team":"குழு உறுப்பினர்கள்","v.iter":"சுற்றுகள்","v.weeks":"வாரங்கள்","v.paths":"தொடர்பு வழிகள்","v.commits":"சேமித்த மாற்றங்கள்","v.tests":"சோதனை நிகழ்வுகள்","v.pass":"வென்றவை","v.fail":"தோற்றவை","v.feat":"வசதிகள்","v.own":"புதிதாக எழுதிய வரிகள்","v.lib":"நூலகத்துடன் வரிகள்","v.bugs":"குறிமுறையில் பிழைகள்","v.revs":"மீளாய்வாளர்கள்","v.caught":"மீளாய்வில் பிடித்த பிழைகள்","v.left":"மீதமுள்ள பிழைகள்",
  "c.req":"தேவைகள்","c.design":"வடிவமைப்பு","c.code":"குறிமுறை","c.test":"சோதனை","c.release":"வெளியீடு","c.maint":"பராமரிப்பு","c.iter":"சுற்று {k}",
  "c.main":"முதன்மைப் பதிப்பு","c.merge":"முதன்மையில் இணை","c.conflict":"இணைப்பு முரண்: பேசிச் சரிசெய்","c.in":"உள்ளீடு","c.exp":"எதிர்பார்ப்பு","c.got":"விளைவு","c.kind":"நிகழ்வு வகை","c.age":"வயது {a}","c.normal":"இயல்பு","c.edge":"எல்லை","c.invalid":"செல்லாதது",
  "c.scratch":"நீயே எழுது","c.withlib":"நூலகம் பயன்படுத்து","c.app":"செயலி","c.service":"வானிலைச் சேவை","c.req2":"கோரிக்கை: நகரம் →","c.resp":"← பதில்: 31 °C",
  "c.syn":"தொடரியல் பிழை","c.run":"இயக்கநேரப் பிழை","c.log":"தர்க்கப் பிழை",
  "c.code":"படிப்படியான போலிக் குறிமுறை","c.weeks":"2-வாரச் சுற்றுகளில் {w} வாரங்கள்","c.commits":"இந்தச் சுற்றில் {c} மாற்றங்கள்","c.passed":"{b} இல் {a} சோதனைகள் வென்றன","c.saved":"{s} வரிகள் மிச்சம்","c.caught":"மீளாய்வு {b} இல் {a} பிழைகளைப் பிடித்தது",
  "c.tip.cycle":"சிறு சுற்றுகள், உண்மைப் பயனர்கள், சிறு மாற்றங்கள்","c.tip.git":"அடிக்கடி சேமி, சிறு மாற்றங்கள், தெளிவான செய்திகள்","c.tip.tests":"இயல்பு, எல்லை, செல்லாத நிகழ்வுகளைச் சோதி","c.tip.api":"முதலில் ஆவணங்களைப் படி","c.tip.review":"இன்னொரு கண் அதிகம் காணும்",
  "k.cycle1":"பயனர்களிடம் கேள்: செயலி என்ன செய்ய வேண்டும்?","k.cycle2":"கூறுகளாகப் பிரி: உணவுப்பட்டியல், ஆணை, கட்டணம்","k.cycle3":"ஒவ்வொரு கூறையும் உருவாக்கிச் சோதி","k.cycle4":"வெளியிடு, கருத்து சேகரி, மீண்டும்",
  "k.git1":"உன் வசதிக்குக் கிளை உருவாக்கு","k.git2":"செய்தியுடன் சிறு மாற்றங்களைச் சேமி","k.git3":"இணைக்கக் கோரிக்கை திற","k.git4":"மீளாய்வு, முரண் சரிசெய், முதன்மையில் இணை",
  "k.tests1":"விலை(வயது): விவரக்குறிப்பின் விதி","k.tests2":"ஒவ்வொரு சோதனையும்: விளைவு = எதிர்பார்ப்பு?","k.tests3":"✗ → பிழை தேடு, சரிசெய், எல்லாம் மீண்டும்","k.tests4":"கண்ட ஒவ்வொரு பிழைக்கும் சோதனை சேர்",
  "k.api1":"வரைபட, வானிலை நூலகத்தைச் சேர்","k.api2":"கோரிக்கை அனுப்பு: நகர வானிலை","k.api3":"பதிலைப் படி: வெப்பநிலை","k.api4":"காட்டு; இணைப்பு இல்லையேல் கையாள்",
  "k.review1":"மாற்றத்தை வரிவரியாகப் படி","k.review2":"பெயர்கள், குறிப்புரைகள், சோதனைகள் சோதி","k.review3":"பணிவாகத் திருத்தம் பரிந்துரை","k.review4":"சோதனைகள் வென்றால் ஒப்புதல்",
  "k.line1":"மொத்தம் ← 0","k.line2":"காட்டு \"மொத்தம்: \" மொத்தம்   ← மேற்கோள் விடுபட்டது","k.line3":"கூடையின் ஒவ்வொரு பொருளுக்கும்","k.line4":"  சராசரி ← மொத்தம் ÷ எண்ணிக்கை   (எண்ணிக்கை = 0?)","k.line5":"  மொத்தம் ← மொத்தம் + விலை","k.line6":"  வயது > 60 எனில்: தள்ளுபடி   (≥ 60 ஆக வேண்டும்)","k.line7":"மொத்தம் காட்டு","k.line8":"முடிவு",
  "t1.cycle":"{n} பேர் குழு சிற்றுண்டிச் செயலியை {k} சிறு சுற்றுகளில் உருவாக்குகிறது (ஒவ்வொன்றும் 2 வாரம், மொத்தம் {w} வாரம்). ஒவ்வொரு சுற்றும் பயனர் தேவையிலிருந்து சோதித்த, இயங்கும் வெளியீடு வரை செல்லும்.",
  "t1.git":"{n} நிரலாளர்கள் தனித்தனிக் கிளைகளில் வேலை செய்கின்றனர்; {pa} தொடர்பு வழிகள், இந்தச் சுற்றில் {c} மாற்றங்கள். பதிப்புக் கட்டுப்பாடு ஒவ்வொரு மாற்றத்தையும் காத்து, தவறுகளைத் திரும்பப்பெற உதவும்.",
  "t1.tests":"{k} சோதனை நிகழ்வுகள் விலைச் சார்பை விவரக்குறிப்புடன் சோதிக்கின்றன: {ps} வென்றன, {f} தோற்றன. தோற்ற ஒவ்வொரு சோதனையும் ஒரு பிழையைக் காட்டும்.",
  "t1.api":"{k} வசதிகளைப் புதிதாக உருவாக்கச் சுமார் {o} வரிகள்; சோதித்த நூலகத்தையும் வானிலை ஏபிஐயையும் அழைக்கச் சுமார் {l}: {s} வரிகள் மிச்சம்.",
  "t1.review":"குறிமுறையில் {k} பிழைகள். {n} மீளாய்வாளர்கள் {p} % பிடித்தால், வெளியீட்டுக்கு முன் {ca} கிடைக்கும், {le} தப்பும்.",
  "t2.cycle":"முதலில் தேவைகள்: நிரல் என்ன செய்ய வேண்டும் என்ற தெளிவான பட்டியல் தவறானதை உருவாக்காமல் தடுக்கும். ஆவணங்களும் குறிப்புரைகளும் அடுத்த நிரலாளருக்கு வடிவமைப்பை விளக்கும்.",
  "t2.git":"இணை நிரலாக்கமும் பல்வகைக் குழுக்களும் அதிக எண்ணங்களையும் பிழைகளையும் பிடிக்கும். கூட்டுழைப்புக் கருவிகள் (பகிர்ந்த களஞ்சியம், வேலைப் பட்டியல், தொகுப்பி) அனைவரையும் இணைத்து வைக்கும்.",
  "t2.tests":"நல்ல சோதனைத் தொகுப்பில் இயல்பு, எல்லை (சரியாக 5, 18, 60), செல்லாத உள்ளீடு (−3, 200) இருக்கும். உள்ளீட்டுச் சரிபார்ப்பு பாதுகாப்புக் காப்பும் கூட.",
  "t2.api":"ஏபிஐ என்பது இன்னொரு நிரல் புரிந்துகொள்ளும் ஆவணப்படுத்திய கோரிக்கைத் தொகுப்பு; நூலகம் நீ சேர்க்கும் சோதித்த குறிமுறை. ஆவணங்களைப் படி, மூலத்துக்கு நன்றி சொல், உரிமத்தைப் பார்.",
  "t2.review":"தொடரியல் பிழை நிரலை இயங்கவிடாது; இயக்கநேரப் பிழை இடையில் நிறுத்தும்; தர்க்கப் பிழை அமைதியாகத் தவறான விடை தரும். சோதனைகளும் மீளாய்வுகளும் வேறு வகைகளைப் பிடிக்கும்.",
  "t3":"கேள்: புதிய வசதி (இணையவழிக் கட்டணம்) சேர்த்தால் வேறு என்ன உடையலாம், யாருக்குப் பாதிப்பு, என்ன சோதனைகள் சேர்க்க வேண்டும்?",
  "t4":"தளங்கள்: அதே செயலி கைப்பேசி, கைக்கணினி, இணையத்தில் இயங்கலாம். உருவாக்குநர்கள் பல தளங்களில் இயங்கும் கருவிகளைத் தேர்வர் அல்லது தனிப் பதிப்புகளை உருவாக்குவர்.",
  "t5":"மொழித் தேர்வு: பைதான் தரவுக்கும் கற்பித்தலுக்கும் விரைவு, ஜாவாஸ்கிரிப்ட் ஒவ்வொரு உலாவியிலும் இயங்கும், சி சிறு கருவிகளில் வேகம். ஒவ்வொரு சிக்கலுக்கும் சில மொழிகள் பொருந்தும்.",
  "t6":"கூறுகளும் பொருள்களும்: பெரிய நிரலைத் தெளிவான உள்ளீடு, வெளியீடு கொண்ட பகுதிகளாகப் பிரி; ஒவ்வொன்றையும் தனியே உருவாக்கிச் சோதித்து மீண்டும் பயன்படுத்தலாம்.",
  "q1.cycle":"பலகையில்: குழு 2-வாரச் சுற்றுகளில் வேலை செய்கிறது, {k} சுற்றுகள் திட்டம். எத்தனை வாரங்கள், ஒவ்வொரு சுற்றிலும் என்ன நடக்கும்?","s1c":"ஒவ்வொரு சுற்றும்: தேவைகள் → வடிவமைப்பு → குறிமுறை → சோதனை → வெளியீடு","a1c":"{w} வாரங்கள்",
  "q1.git":"{n} பேர் குழுவில் எத்தனை தொடர்பு வழிகள்?","a1g":"{p} வழிகள்","s2":"ஒவ்வோர் இணையும் ஒரு வழி; பெரிய குழுக்களுக்கு அதிக ஒருங்கிணைப்பு தேவை",
  "q1.tests":"பலகையில்: {k} சோதனை நிகழ்வுகள், {p} % வென்றன. எத்தனை தோற்றன, அடுத்து என்ன செய்வாய்?","s1t":"{f} தோற்ற சோதனைகள் → ஒவ்வொன்றின் பிழை தேடி எல்லாம் மீண்டும் இயக்கு","a1t":"{a} வென்றன, {f} தோற்றன",
  "q1.api":"பலகையில்: {k} வசதிகள். ஒன்றைப் புதிதாக எழுதச் சுமார் 500 வரிகள்; நூலகத்துடன் சுமார் 40. எத்தனை வரிகள் மிச்சம்?",
  "q1.review":"பலகையில்: {k} பிழைகள்; மீளாய்வு {p} % பிடிக்கும். எத்தனை பிடிபட்டன, எத்தனை மீதம்?","a1r":"{a} பிடிபட்டன, {b} மீதம்",
  "q3.0":"காட்டு(\"வணக்கம்) இயங்கவே இல்லை. எந்தப் பிழை?","q3.1":"0 ஆகக்கூடிய எண்ணிக்கையால் வகுத்து நிரல் நின்றுவிடுகிறது. எந்தப் பிழை?","q3.2":"3 மதிப்பெண்களின் சராசரி மொத்தம் ÷ 2 எனக் கணக்கிடப்பட்டது. எந்தப் பிழை?",
  "s3a":"தொடரியல்: மொழி விதிகளை மீறும்; நிரல் தொடங்காது.","s3b":"இயக்கநேரம்: இயங்கும்போது நிற்கும். தர்க்கம்: இயங்கும், ஆனால் தவறான விடை.",
  "a3.0":"தொடரியல் பிழை","a3.1":"இயக்கநேரப் பிழை","a3.2":"தர்க்கப் பிழை",
  "q4.0":"விதி: 5 வயதுக்குக் கீழுள்ள குழந்தைகளுக்கு இலவசம். ஓர் இயல்பு, ஓர் எல்லை, ஒரு செல்லாத சோதனை சொல்.","q4.1":"சிறு மாற்றங்களைத் தெளிவான செய்திகளுடன் ஏன் சேமிக்க வேண்டும்?","q4.2":"ஏபிஐயைப் பயன்படுத்தும் முன் ஆவணங்களை ஏன் படிக்க வேண்டும்?",
  "s4a":"என்ன தவறலாம், பின்னர் யார் படிப்பார் என யோசி.","s4b":"நல்ல பழக்கங்கள் முழுக் குழுவின் நேரத்தையும் மிச்சப்படுத்தும்.",
  "a4.0":"வயது 10 (இயல்பு), வயது 5 (எல்லை), வயது −2 (செல்லாதது)","a4.1":"மீளாய்வு, திரும்பப்பெறல், புரிதல் எளிது","a4.2":"சரியான கோரிக்கைகள் அனுப்ப, பிழைகளைக் கையாள, வரம்புகளை மதிக்க",
  "q5.0":"மென்பொருள் வாழ்க்கைச் சுற்றில் முதல் நிலை எது?","q5.1":"வெளியீட்டுக்குப் பின் பயனர்கள் பிழை தெரிவிக்கின்றனர். இது எந்த நிலை?","q5.2":"எந்த நிலை நிரலை விவரக்குறிப்புடன் சோதிக்கிறது?",
  "s5a":"தேவைகள் → வடிவமைப்பு → குறிமுறை → சோதனை → வெளியீடு → பராமரிப்பு","s5b":"பின் கருத்துகளுடன் சுற்று மீண்டும்",
  "a5.0":"தேவைகள்","a5.1":"பராமரிப்பு","a5.2":"சோதனை",
  "q6.0":"புதிய வசதியால் மாணவர்கள் இணையவழியில் கட்டணம் செலுத்தலாம். விவாதிக்க ஒரு விளைவு சொல்.","q6.1":"இணையப் பக்க விளையாட்டுக்கு எந்த மொழியைத் தேர்வாய், ஏன்?",
  "s6a":"பயனர்கள், தனியுரிமை, பாதுகாப்பு, செலவு, பிற தளங்கள் பற்றி யோசி.","s6b":"கருவியைச் சிக்கலுக்கும் மனிதர்களுக்கும் பொருத்து.",
  "a6.0":"கட்டணத் தரவின் பாதுகாப்பும் தனியுரிமையும் (அட்டை இல்லாத மாணவர்களும்)","a6.1":"ஜாவாஸ்கிரிப்ட்: ஒவ்வொரு உலாவியிலும் இயங்கும்"
 },
 kn:{
   "sw.cyc11":"{n} ಜನರ ತಂಡ ತಲಾ 2 ವಾರಗಳ {k} ಸಣ್ಣ ಸುತ್ತುಗಳಲ್ಲಿ ಶಾಲಾ ಕ್ಯಾಂಟೀನ್ ಆ್ಯಪ್ ತಯಾರಿಸುತ್ತದೆ.","sw.cyc1N":"{n} ಜನರ ತಂಡ ತಲಾ 2 ವಾರಗಳ {k} ಸಣ್ಣ ಸುತ್ತುಗಳಲ್ಲಿ ಶಾಲಾ ಕ್ಯಾಂಟೀನ್ ಆ್ಯಪ್ ತಯಾರಿಸುತ್ತದೆ.","sw.cycN1":"{n} ಜನರ ತಂಡ ತಲಾ 2 ವಾರಗಳ {k} ಸಣ್ಣ ಸುತ್ತುಗಳಲ್ಲಿ ಶಾಲಾ ಕ್ಯಾಂಟೀನ್ ಆ್ಯಪ್ ತಯಾರಿಸುತ್ತದೆ.","sw.cycNN":"{n} ಜನರ ತಂಡ ತಲಾ 2 ವಾರಗಳ {k} ಸಣ್ಣ ಸುತ್ತುಗಳಲ್ಲಿ ಶಾಲಾ ಕ್ಯಾಂಟೀನ್ ಆ್ಯಪ್ ತಯಾರಿಸುತ್ತದೆ.","sw.cIdea":"ಸಾಫ್ಟ್‌ವೇರ್ ಒಂದು <b>ಚಕ್ರ</b>ದಲ್ಲಿ ತಯಾರಾಗುತ್ತದೆ: ಬಳಕೆದಾರರಿಗೆ ಏನು ಬೇಕು ಎಂದು ಕೇಳು, ಯೋಜಿಸು, ಕೋಡ್ ಬರೆ, ಪರೀಕ್ಷಿಸು, ಬಿಡುಗಡೆ ಮಾಡು, ನಂತರ ಕೇಳಿ ಸುಧಾರಿಸು.","sw.cWeeks1":"{k} ಸುತ್ತುಗಳು × 2 ವಾರಗಳು = <b>{w} ವಾರಗಳು</b>. ಪ್ರತಿ ಸುತ್ತು ಬಳಕೆದಾರರು ಪ್ರಯತ್ನಿಸಬಹುದಾದ, ಕೆಲಸ ಮಾಡುವ, ಪರೀಕ್ಷಿಸಿದ ಆ್ಯಪ್‌ನೊಂದಿಗೆ ಮುಗಿಯುತ್ತದೆ.","sw.cWeeksN":"{k} ಸುತ್ತುಗಳು × 2 ವಾರಗಳು = <b>{w} ವಾರಗಳು</b>. ಪ್ರತಿ ಸುತ್ತು ಬಳಕೆದಾರರು ಪ್ರಯತ್ನಿಸಬಹುದಾದ, ಕೆಲಸ ಮಾಡುವ, ಪರೀಕ್ಷಿಸಿದ ಆ್ಯಪ್‌ನೊಂದಿಗೆ ಮುಗಿಯುತ್ತದೆ.","sw.cSmall":"ಸಣ್ಣ ಸುತ್ತುಗಳು ತಪ್ಪುಗಳನ್ನು ಬೇಗ ಹಿಡಿಯುತ್ತವೆ: ತಂಡ ತಪ್ಪಾದುದನ್ನು ಹೆಚ್ಚು ಮಾಡುವ ಮೊದಲೇ ಬಳಕೆದಾರರು ಯಾವುದು ತಪ್ಪು ಎಂದು ಹೇಳುತ್ತಾರೆ.","sw.cTry":"ಮಾಡಿ ನೋಡು: ಇನ್ನಷ್ಟು ಸುತ್ತುಗಳನ್ನು ಸೇರಿಸು. ಆ್ಯಪ್ ಹಂತ ಹಂತವಾಗಿ ಉತ್ತಮವಾಗುತ್ತದೆ, ವಾರಗಳು ಕೂಡುತ್ತಾ ಹೋಗುತ್ತವೆ.","sw.git11":"{n} ಪ್ರೋಗ್ರಾಮರ್‌ಗಳು ಒಟ್ಟಿಗೆ ಒಂದು ಆಟದ ಮೇಲೆ ಕೆಲಸ ಮಾಡುತ್ತಾರೆ. ಈ ಸ್ಪ್ರಿಂಟ್‌ನಲ್ಲಿ ಪ್ರತಿಯೊಬ್ಬರೂ {k} ಉಳಿಸಿದ ಬದಲಾವಣೆಗಳನ್ನು (ಕಮಿಟ್‌ಗಳು) ಮಾಡುತ್ತಾರೆ.","sw.git1N":"{n} ಪ್ರೋಗ್ರಾಮರ್‌ಗಳು ಒಟ್ಟಿಗೆ ಒಂದು ಆಟದ ಮೇಲೆ ಕೆಲಸ ಮಾಡುತ್ತಾರೆ. ಈ ಸ್ಪ್ರಿಂಟ್‌ನಲ್ಲಿ ಪ್ರತಿಯೊಬ್ಬರೂ {k} ಉಳಿಸಿದ ಬದಲಾವಣೆಗಳನ್ನು (ಕಮಿಟ್‌ಗಳು) ಮಾಡುತ್ತಾರೆ.","sw.gitN1":"{n} ಪ್ರೋಗ್ರಾಮರ್‌ಗಳು ಒಟ್ಟಿಗೆ ಒಂದು ಆಟದ ಮೇಲೆ ಕೆಲಸ ಮಾಡುತ್ತಾರೆ. ಈ ಸ್ಪ್ರಿಂಟ್‌ನಲ್ಲಿ ಪ್ರತಿಯೊಬ್ಬರೂ {k} ಉಳಿಸಿದ ಬದಲಾವಣೆಗಳನ್ನು (ಕಮಿಟ್‌ಗಳು) ಮಾಡುತ್ತಾರೆ.","sw.gitNN":"{n} ಪ್ರೋಗ್ರಾಮರ್‌ಗಳು ಒಟ್ಟಿಗೆ ಒಂದು ಆಟದ ಮೇಲೆ ಕೆಲಸ ಮಾಡುತ್ತಾರೆ. ಈ ಸ್ಪ್ರಿಂಟ್‌ನಲ್ಲಿ ಪ್ರತಿಯೊಬ್ಬರೂ {k} ಉಳಿಸಿದ ಬದಲಾವಣೆಗಳನ್ನು (ಕಮಿಟ್‌ಗಳು) ಮಾಡುತ್ತಾರೆ.","sw.gIdea":"<b>ಆವೃತ್ತಿ ನಿಯಂತ್ರಣ</b> ಪ್ರತಿ ಉಳಿಸಿದ ಬದಲಾವಣೆಯನ್ನು ಇಟ್ಟುಕೊಳ್ಳುತ್ತದೆ, ಆದ್ದರಿಂದ ತಂಡ ಕೆಲಸ ಹಂಚಿಕೊಳ್ಳಬಹುದು, ಯಾರು ಏನು ಬದಲಿಸಿದರು ಎಂದು ನೋಡಬಹುದು, ತಪ್ಪುಗಳನ್ನು ರದ್ದುಮಾಡಬಹುದು.","sw.gCount":"ಬದಲಾವಣೆಗಳು: {n} × {k} = <b>{c} ಕಮಿಟ್‌ಗಳು</b>. ಮಾತನಾಡಬೇಕಾಗಬಹುದಾದ ಜನರ ಜೋಡಿಗಳು: {n} × {m} ÷ 2 = <b>{p}</b>.","sw.gAlone":"ಒಬ್ಬನೇ ಕೆಲಸ ಮಾಡಿದರೆ ಯಾರೊಂದಿಗೂ ಘರ್ಷಣೆ ಇಲ್ಲ, ಆದರೆ ನಿನ್ನ ಕೆಲಸ ಪರಿಶೀಲಿಸುವವರೂ ಇಲ್ಲ.","sw.gMany":"ಹೆಚ್ಚು ಜನರು ಎಂದರೆ ಹೊಂದಾಣಿಕೆ ಇಡಬೇಕಾದ ಜೋಡಿಗಳು ತುಂಬಾ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಸ್ಪಷ್ಟ ಸಂದೇಶಗಳು ಮತ್ತು ಸಣ್ಣ ಬದಲಾವಣೆಗಳು ಮುಖ್ಯ.","sw.gTry":"ಮಾಡಿ ನೋಡು: ತಂಡವನ್ನು ದುಪ್ಪಟ್ಟು ಮಾಡು. ಜೋಡಿಗಳ ಸಂಖ್ಯೆ ತಂಡಕ್ಕಿಂತ ತುಂಬಾ ವೇಗವಾಗಿ ಬೆಳೆಯುತ್ತದೆ.","sw.tst1":"ಟಿಕೆಟ್ ದರದ ನಿಯಮ (ದರ ವಯಸ್ಸನ್ನು ಅವಲಂಬಿಸಿದೆ) {k} ಪರೀಕ್ಷೆಗಳಿಂದ ಪರಿಶೀಲಿಸಲ್ಪಡುತ್ತದೆ. ಪ್ರತಿ ಪರೀಕ್ಷೆ ಒಂದು ವಯಸ್ಸು ಮತ್ತು ಅದಕ್ಕೆ ಬರಬೇಕಾದ ದರ ಕೊಡುತ್ತದೆ.","sw.tstN":"ಟಿಕೆಟ್ ದರದ ನಿಯಮ (ದರ ವಯಸ್ಸನ್ನು ಅವಲಂಬಿಸಿದೆ) {k} ಪರೀಕ್ಷೆಗಳಿಂದ ಪರಿಶೀಲಿಸಲ್ಪಡುತ್ತದೆ. ಪ್ರತಿ ಪರೀಕ್ಷೆ ಒಂದು ವಯಸ್ಸು ಮತ್ತು ಅದಕ್ಕೆ ಬರಬೇಕಾದ ದರ ಕೊಡುತ್ತದೆ.","sw.tIdea":"<b>ಪರೀಕ್ಷೆ</b> ಕೋಡ್ ಅನ್ನು ಒಂದು ಇನ್‌ಪುಟ್‌ನೊಂದಿಗೆ ಓಡಿಸಿ, ಫಲಿತಾಂಶವನ್ನು ನಿರೀಕ್ಷಿತ ಉತ್ತರದೊಂದಿಗೆ ಹೋಲಿಸುತ್ತದೆ. ಒಳ್ಳೆಯ ಪರೀಕ್ಷೆಗಳು ಸಾಮಾನ್ಯ ವಯಸ್ಸು, ಅಂಚಿನ ವಯಸ್ಸು (ಸರಿಯಾಗಿ 60 ರಂತೆ) ಮತ್ತು ತಪ್ಪು ಇನ್‌ಪುಟ್ (−3 ರಂತೆ) ಪ್ರಯತ್ನಿಸುತ್ತವೆ.","sw.tPassI":"{k} ರಲ್ಲಿ {pc}% ಉತ್ತೀರ್ಣವಾಗುತ್ತವೆ: <b>{p} ಉತ್ತೀರ್ಣ</b>, <b>{f} ಅನುತ್ತೀರ್ಣ</b>.","sw.tPassA":"{k} ರಲ್ಲಿ {pc}% ಸುಮಾರು {p}: <b>{p} ಉತ್ತೀರ್ಣ</b>, <b>{f} ಅನುತ್ತೀರ್ಣ</b>.","sw.tFail":"ಅನುತ್ತೀರ್ಣವಾದ ಪ್ರತಿ ಪರೀಕ್ಷೆ ಒಂದು ಬಗ್ (ಕೋಡ್‌ನ ತಪ್ಪು) ತೋರಿಸುತ್ತದೆ. ಅದನ್ನು ಹುಡುಕು, ಸರಿಪಡಿಸು, ನಂತರ ಎಲ್ಲ ಪರೀಕ್ಷೆಗಳನ್ನು ಮತ್ತೆ ಓಡಿಸು.","sw.tAll":"ಪ್ರತಿ ಪರೀಕ್ಷೆಯೂ ಉತ್ತೀರ್ಣ. ಅದು ಒಳ್ಳೆಯದು, ಆದರೆ ನೀನು ಬರೆದ ಪರೀಕ್ಷೆಗಳಷ್ಟೇ ಒಳ್ಳೆಯದು.","sw.tTry":"ಮಾಡಿ ನೋಡು: ಉತ್ತೀರ್ಣ ದರ ಇಳಿಸು. ಹೆಚ್ಚು ಪರೀಕ್ಷೆಗಳು ಕೆಂಪಾಗುತ್ತವೆ, ಪ್ರತಿಯೊಂದೂ ಸರಿಪಡಿಸಬೇಕಾದ ಬಗ್.","sw.api1":"ಒಂದು ಹವಾಮಾನ ಆ್ಯಪ್‌ಗೆ {k} ಸೌಲಭ್ಯಗಳು ಬೇಕು, ನಕ್ಷೆಗಳು ಮತ್ತು ತಾಪಮಾನಗಳಂತೆ.","sw.apiN":"ಒಂದು ಹವಾಮಾನ ಆ್ಯಪ್‌ಗೆ {k} ಸೌಲಭ್ಯಗಳು ಬೇಕು, ನಕ್ಷೆಗಳು ಮತ್ತು ತಾಪಮಾನಗಳಂತೆ.","sw.aIdea":"<b>ಲೈಬ್ರರಿ</b> ಎಂದರೆ ಮರುಬಳಸಬಹುದಾದ ಪರೀಕ್ಷಿತ ಕೋಡ್. <b>{api}</b> ಎಂದರೆ ಇನ್ನೊಂದು ಪ್ರೋಗ್ರಾಂ ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವ ವಿನಂತಿಗಳ ಗುಂಪು, \"ಈ ನಗರದ ಹವಾಮಾನ?\" ಎಂಬಂತೆ.","sw.aLines":"ಮೊದಲಿನಿಂದ: ಸುಮಾರು {k} × 500 = {own} ಸಾಲುಗಳು. ಲೈಬ್ರರಿ ಮತ್ತು {api} ಜೊತೆ: ಸುಮಾರು {k} × 40 = {lib} ಸಾಲುಗಳು.","sw.aSave":"ಇದರಿಂದ ಸುಮಾರು <b>{s} ಸಾಲುಗಳು</b> ಉಳಿಯುತ್ತವೆ. ದಾಖಲೆಗಳನ್ನು ಓದು, ಮೂಲಕ್ಕೆ ಶ್ರೇಯ ಕೊಡು, ಪರವಾನಗಿ ಪರಿಶೀಲಿಸು.","sw.aTry":"ಮಾಡಿ ನೋಡು: ಸೌಲಭ್ಯಗಳನ್ನು ಸೇರಿಸು. ಪ್ರತಿ ಸೌಲಭ್ಯದೊಂದಿಗೆ ಉಳಿದ ಸಾಲುಗಳು ಬೆಳೆಯುತ್ತವೆ.","sw.rev11":"ಒಂದು ಪ್ರೋಗ್ರಾಂನಲ್ಲಿ {k} ಬಗ್‌ಗಳು (ತಪ್ಪುಗಳು) ಇವೆ. ಬಿಡುಗಡೆಗೆ ಮೊದಲು {n} ಪರಿಶೀಲಕರು ಕೋಡ್ ಓದುತ್ತಾರೆ.","sw.rev1N":"ಒಂದು ಪ್ರೋಗ್ರಾಂನಲ್ಲಿ {k} ಬಗ್‌ಗಳು (ತಪ್ಪುಗಳು) ಇವೆ. ಬಿಡುಗಡೆಗೆ ಮೊದಲು {n} ಪರಿಶೀಲಕರು ಕೋಡ್ ಓದುತ್ತಾರೆ.","sw.revN1":"ಒಂದು ಪ್ರೋಗ್ರಾಂನಲ್ಲಿ {k} ಬಗ್‌ಗಳು (ತಪ್ಪುಗಳು) ಇವೆ. ಬಿಡುಗಡೆಗೆ ಮೊದಲು {n} ಪರಿಶೀಲಕರು ಕೋಡ್ ಓದುತ್ತಾರೆ.","sw.revNN":"ಒಂದು ಪ್ರೋಗ್ರಾಂನಲ್ಲಿ {k} ಬಗ್‌ಗಳು (ತಪ್ಪುಗಳು) ಇವೆ. ಬಿಡುಗಡೆಗೆ ಮೊದಲು {n} ಪರಿಶೀಲಕರು ಕೋಡ್ ಓದುತ್ತಾರೆ.","sw.rIdea":"<b>ಕೋಡ್ ಪರಿಶೀಲನೆ</b>ಯಲ್ಲಿ ಇತರ ಪ್ರೋಗ್ರಾಮರ್‌ಗಳು ಬದಲಾವಣೆಯನ್ನು ಸಾಲು ಸಾಲಾಗಿ ಓದುತ್ತಾರೆ. ಬರೆದವರು ತಪ್ಪಿಸಿಕೊಂಡ ತಪ್ಪುಗಳನ್ನು ಎರಡನೇ ಜೋಡಿ ಕಣ್ಣುಗಳು ಹಿಡಿಯುತ್ತವೆ.","sw.rCaughtI":"ಅವರು {k} ರಲ್ಲಿ {pc}% ಹಿಡಿಯುತ್ತಾರೆ: ಬಿಡುಗಡೆಗೆ ಮೊದಲೇ <b>{c} ಸಿಕ್ಕಿವೆ</b>, ಬಳಕೆದಾರರಿಗೆ ಎದುರಾಗಲು <b>{l} ಉಳಿದಿವೆ</b>.","sw.rCaughtA":"ಅವರು {k} ರಲ್ಲಿ {pc}% ಹಿಡಿಯುತ್ತಾರೆ (ಸುಮಾರು {c}): ಬಿಡುಗಡೆಗೆ ಮೊದಲೇ <b>{c} ಸಿಕ್ಕಿವೆ</b>, ಬಳಕೆದಾರರಿಗೆ ಎದುರಾಗಲು <b>{l} ಉಳಿದಿವೆ</b>.","sw.rKinds":"ಕೆಲವು ಬಗ್‌ಗಳು ಪ್ರೋಗ್ರಾಂ ಓಡದಂತೆ ತಡೆಯುತ್ತವೆ, ಕೆಲವು ಅದನ್ನು ಕುಸಿಯುವಂತೆ ಮಾಡುತ್ತವೆ, ಕೆಲವು ಸದ್ದಿಲ್ಲದೆ ತಪ್ಪು ಉತ್ತರ ಕೊಡುತ್ತವೆ. ಪರೀಕ್ಷೆಗಳು ಮತ್ತು ಪರಿಶೀಲನೆಗಳು ಬೇರೆ ಬೇರೆ ಬಗೆಯವನ್ನು ಹುಡುಕುತ್ತವೆ.","sw.rTry":"ಮಾಡಿ ನೋಡು: ಹಿಡಿಯುವ ಪಾಲನ್ನು ಏರಿಸು. ಕಡಿಮೆ ಬಗ್‌ಗಳು ಬಳಕೆದಾರರಿಗೆ ಜಾರುತ್ತವೆ.",
  "name":"ಸಾಫ್ಟ್‌ವೇರ್ ಎಂಜಿನಿಯರಿಂಗ್: ತಂಡವಾಗಿ ಪ್ರೋಗ್ರಾಂ ನಿರ್ಮಾಣ",
  "fsub":"ಪ್ರೋಗ್ರಾಂಗಳನ್ನು ಚಕ್ರಗಳಲ್ಲಿ ನಿರ್ಮಿಸುತ್ತಾರೆ: ಅಗತ್ಯಗಳು → ವಿನ್ಯಾಸ → ಕೋಡ್ → ಪರೀಕ್ಷೆ → ಬಿಡುಗಡೆ → ನಿರ್ವಹಣೆ; ತಂಡಗಳು ಆವೃತ್ತಿ ನಿಯಂತ್ರಣದಿಂದ ಕೆಲಸ ಹಂಚುತ್ತವೆ, ಗ್ರಂಥಾಲಯ ಮತ್ತು ಎಪಿಐ ಮರುಬಳಸುತ್ತವೆ, ನಿರ್ದಿಷ್ಟತೆಯೊಂದಿಗೆ ಪರೀಕ್ಷಿಸುತ್ತವೆ, ಒಬ್ಬರ ಕೋಡ್ ಇನ್ನೊಬ್ಬರು ವಿಮರ್ಶಿಸುತ್ತಾರೆ",
  "idea":"ನಿಜ ಪ್ರೋಗ್ರಾಂಗಳು ಒಬ್ಬರಿಗೆ ಒಮ್ಮೆಗೆ ತುಂಬಾ ದೊಡ್ಡವು. ತಂಡಗಳು ಪ್ರೋಗ್ರಾಂ ಏನು ಮಾಡಬೇಕು (ಅಗತ್ಯಗಳು) ಎಂದು ಒಪ್ಪಿ, ಅದನ್ನು ಘಟಕಗಳಾಗಿ ವಿಭಜಿಸಿ, ಚಿಕ್ಕ ತುಣುಕು ಬರೆದು ಪರೀಕ್ಷಿಸಿ, ಪ್ರತಿ ಬದಲಾವಣೆಯನ್ನು ಆವೃತ್ತಿ ನಿಯಂತ್ರಣದಲ್ಲಿಟ್ಟು, ಪರೀಕ್ಷಿಸಿದ ಗ್ರಂಥಾಲಯ, ಎಪಿಐ ಬಳಸಿ, ಒಬ್ಬರ ಕೋಡ್ ಇನ್ನೊಬ್ಬರು ವಿಮರ್ಶಿಸುತ್ತಾರೆ. ಬಿಡುಗಡೆ ಮಾಡಿ, ಬಳಕೆದಾರರ ಮಾತು ಕೇಳಿ, ಚಿಕ್ಕ ಚಕ್ರಗಳಲ್ಲಿ ಸುಧಾರಿಸುತ್ತಾರೆ.",
  "p.n":"ತಂಡದ ಗಾತ್ರ / ವಿಮರ್ಶಕರು","p.k":"ಚಕ್ರಗಳು / ಪರೀಕ್ಷೆಗಳು / ಸೌಲಭ್ಯಗಳು / ದೋಷಗಳು","p.p":"ಗೆದ್ದ ಪರೀಕ್ಷೆಗಳು / ಹಿಡಿದ ದೋಷಗಳು",
  "ex.cycle":"🔁 ಜೀವನಚಕ್ರ: ಶಾಲಾ ಕ್ಯಾಂಟೀನ್ ಆ್ಯಪ್","ex.git":"🌿 ಆವೃತ್ತಿ ನಿಯಂತ್ರಣ: ತಂಡದ ಆಟದ ಯೋಜನೆ","ex.tests":"🧪 ಟಿಕೆಟ್ ಬೆಲೆ ಫಲನದ ಪರೀಕ್ಷೆ","ex.api":"🧰 ಗ್ರಂಥಾಲಯ ಮತ್ತು ಎಪಿಐ: ಹವಾಮಾನ ಆ್ಯಪ್","ex.review":"👀 ಕೋಡ್ ವಿಮರ್ಶೆ ಮತ್ತು ದೋಷ ನಿವಾರಣೆ",
  "v.team":"ತಂಡದ ಸದಸ್ಯರು","v.iter":"ಚಕ್ರಗಳು","v.weeks":"ವಾರಗಳು","v.paths":"ಸಂವಹನ ದಾರಿಗಳು","v.commits":"ಉಳಿಸಿದ ಬದಲಾವಣೆಗಳು","v.tests":"ಪರೀಕ್ಷಾ ಸಂದರ್ಭಗಳು","v.pass":"ಗೆದ್ದವು","v.fail":"ಸೋತವು","v.feat":"ಸೌಲಭ್ಯಗಳು","v.own":"ಮೊದಲಿನಿಂದ ಬರೆದ ಸಾಲುಗಳು","v.lib":"ಗ್ರಂಥಾಲಯದೊಂದಿಗೆ ಸಾಲುಗಳು","v.bugs":"ಕೋಡ್‌ನಲ್ಲಿ ದೋಷಗಳು","v.revs":"ವಿಮರ್ಶಕರು","v.caught":"ವಿಮರ್ಶೆಯಲ್ಲಿ ಹಿಡಿದ ದೋಷ","v.left":"ಉಳಿದ ದೋಷಗಳು",
  "c.req":"ಅಗತ್ಯಗಳು","c.design":"ವಿನ್ಯಾಸ","c.code":"ಕೋಡ್","c.test":"ಪರೀಕ್ಷೆ","c.release":"ಬಿಡುಗಡೆ","c.maint":"ನಿರ್ವಹಣೆ","c.iter":"ಚಕ್ರ {k}",
  "c.main":"ಮುಖ್ಯ ಆವೃತ್ತಿ","c.merge":"ಮುಖ್ಯಕ್ಕೆ ವಿಲೀನ","c.conflict":"ವಿಲೀನ ಘರ್ಷಣೆ: ಮಾತಾಡಿ ಸರಿಪಡಿಸು","c.in":"ಒಳಹರಿವು","c.exp":"ನಿರೀಕ್ಷಿತ","c.got":"ಫಲಿತಾಂಶ","c.kind":"ಸಂದರ್ಭದ ಬಗೆ","c.age":"ವಯಸ್ಸು {a}","c.normal":"ಸಾಮಾನ್ಯ","c.edge":"ಅಂಚು","c.invalid":"ಅಮಾನ್ಯ",
  "c.scratch":"ನೀನೇ ಬರೆ","c.withlib":"ಗ್ರಂಥಾಲಯ ಬಳಸು","c.app":"ಆ್ಯಪ್","c.service":"ಹವಾಮಾನ ಸೇವೆ","c.req2":"ಕೋರಿಕೆ: ನಗರ →","c.resp":"← ಉತ್ತರ: 31 °C",
  "c.syn":"ವಾಕ್ಯರಚನೆ ದೋಷ","c.run":"ಚಾಲನೆ ವೇಳೆ ದೋಷ","c.log":"ತರ್ಕ ದೋಷ",
  "c.code":"ಹಂತ ಹಂತದ ಹುಸಿ ಕೋಡ್","c.weeks":"2-ವಾರದ ಚಕ್ರಗಳಲ್ಲಿ {w} ವಾರ","c.commits":"ಈ ಸುತ್ತಿನಲ್ಲಿ {c} ಬದಲಾವಣೆ","c.passed":"{b} ರಲ್ಲಿ {a} ಪರೀಕ್ಷೆ ಗೆದ್ದವು","c.saved":"{s} ಸಾಲು ಉಳಿತಾಯ","c.caught":"ವಿಮರ್ಶೆ {b} ರಲ್ಲಿ {a} ದೋಷ ಹಿಡಿಯಿತು",
  "c.tip.cycle":"ಚಿಕ್ಕ ಚಕ್ರ, ನಿಜ ಬಳಕೆದಾರ, ಚಿಕ್ಕ ಬದಲಾವಣೆ","c.tip.git":"ಆಗಾಗ ಉಳಿಸು, ಚಿಕ್ಕ ಬದಲಾವಣೆ, ಸ್ಪಷ್ಟ ಸಂದೇಶ","c.tip.tests":"ಸಾಮಾನ್ಯ, ಅಂಚು, ಅಮಾನ್ಯ ಸಂದರ್ಭ ಪರೀಕ್ಷಿಸು","c.tip.api":"ಮೊದಲು ದಾಖಲೆ ಓದು","c.tip.review":"ಇನ್ನೊಂದು ಜೋಡಿ ಕಣ್ಣು ಹೆಚ್ಚು ಕಾಣುತ್ತದೆ",
  "k.cycle1":"ಬಳಕೆದಾರರನ್ನು ಕೇಳು: ಆ್ಯಪ್ ಏನು ಮಾಡಬೇಕು?","k.cycle2":"ಘಟಕಗಳಾಗಿ ವಿಭಜಿಸು: ಮೆನು, ಆರ್ಡರ್, ಪಾವತಿ","k.cycle3":"ಪ್ರತಿ ಘಟಕ ನಿರ್ಮಿಸಿ ಪರೀಕ್ಷಿಸು","k.cycle4":"ಬಿಡುಗಡೆ, ಅಭಿಪ್ರಾಯ ಸಂಗ್ರಹ, ಮತ್ತೆ",
  "k.git1":"ನಿನ್ನ ಸೌಲಭ್ಯಕ್ಕೆ ಕವಲು ಮಾಡು","k.git2":"ಸಂದೇಶದೊಂದಿಗೆ ಚಿಕ್ಕ ಬದಲಾವಣೆ ಉಳಿಸು","k.git3":"ವಿಲೀನಕ್ಕೆ ಕೋರಿಕೆ ತೆರೆ","k.git4":"ವಿಮರ್ಶೆ, ಘರ್ಷಣೆ ಸರಿಪಡಿಸಿ, ಮುಖ್ಯಕ್ಕೆ ವಿಲೀನ",
  "k.tests1":"ಬೆಲೆ(ವಯಸ್ಸು): ನಿರ್ದಿಷ್ಟತೆಯ ನಿಯಮ","k.tests2":"ಪ್ರತಿ ಪರೀಕ್ಷೆ: ಫಲಿತಾಂಶ = ನಿರೀಕ್ಷಿತ?","k.tests3":"✗ → ದೋಷ ಹುಡುಕು, ಸರಿಪಡಿಸು, ಎಲ್ಲ ಮತ್ತೆ","k.tests4":"ಸಿಕ್ಕ ಪ್ರತಿ ದೋಷಕ್ಕೆ ಪರೀಕ್ಷೆ ಸೇರಿಸು",
  "k.api1":"ನಕ್ಷೆ, ಹವಾಮಾನ ಗ್ರಂಥಾಲಯ ಸೇರಿಸು","k.api2":"ಕೋರಿಕೆ ಕಳುಹಿಸು: ನಗರದ ಹವಾಮಾನ","k.api3":"ಉತ್ತರ ಓದು: ತಾಪಮಾನ","k.api4":"ತೋರಿಸು; ಸಂಪರ್ಕ ಇಲ್ಲದಿದ್ದರೆ ನಿಭಾಯಿಸು",
  "k.review1":"ಬದಲಾವಣೆಯನ್ನು ಸಾಲು ಸಾಲಾಗಿ ಓದು","k.review2":"ಹೆಸರು, ಟಿಪ್ಪಣಿ, ಪರೀಕ್ಷೆ ಪರಿಶೀಲಿಸು","k.review3":"ವಿನಯದಿಂದ ಸರಿಪಡಿಕೆ ಸೂಚಿಸು","k.review4":"ಪರೀಕ್ಷೆ ಗೆದ್ದರೆ ಒಪ್ಪಿಗೆ",
  "k.line1":"ಒಟ್ಟು ← 0","k.line2":"ತೋರಿಸು \"ಒಟ್ಟು: \" ಒಟ್ಟು   ← ಉದ್ಧರಣ ಚಿಹ್ನೆ ತಪ್ಪಿದೆ","k.line3":"ಬುಟ್ಟಿಯ ಪ್ರತಿ ವಸ್ತುವಿಗೆ","k.line4":"  ಸರಾಸರಿ ← ಒಟ್ಟು ÷ ಎಣಿಕೆ   (ಎಣಿಕೆ = 0?)","k.line5":"  ಒಟ್ಟು ← ಒಟ್ಟು + ಬೆಲೆ","k.line6":"  ವಯಸ್ಸು > 60 ಆದರೆ: ರಿಯಾಯಿತಿ   (≥ 60 ಆಗಬೇಕು)","k.line7":"ಒಟ್ಟು ತೋರಿಸು","k.line8":"ಅಂತ್ಯ",
  "t1.cycle":"{n} ಜನರ ತಂಡ ಕ್ಯಾಂಟೀನ್ ಆ್ಯಪ್ ಅನ್ನು {k} ಚಿಕ್ಕ ಚಕ್ರಗಳಲ್ಲಿ ನಿರ್ಮಿಸುತ್ತದೆ (ಪ್ರತಿಯೊಂದು 2 ವಾರ, ಒಟ್ಟು {w} ವಾರ). ಪ್ರತಿ ಚಕ್ರ ಬಳಕೆದಾರರ ಅಗತ್ಯದಿಂದ ಪರೀಕ್ಷಿಸಿದ, ಕೆಲಸ ಮಾಡುವ ಬಿಡುಗಡೆಯವರೆಗೆ ಹೋಗುತ್ತದೆ.",
  "t1.git":"{n} ಪ್ರೋಗ್ರಾಮರ್‌ಗಳು ತಲಾ ಒಂದು ಕವಲಿನಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತಾರೆ; {pa} ಸಂವಹನ ದಾರಿಗಳು, ಈ ಸುತ್ತಿನಲ್ಲಿ {c} ಬದಲಾವಣೆ. ಆವೃತ್ತಿ ನಿಯಂತ್ರಣ ಪ್ರತಿ ಬದಲಾವಣೆ ಉಳಿಸಿ ತಪ್ಪುಗಳನ್ನು ಹಿಂತೆಗೆಯಲು ಬಿಡುತ್ತದೆ.",
  "t1.tests":"{k} ಪರೀಕ್ಷಾ ಸಂದರ್ಭಗಳು ಬೆಲೆ ಫಲನವನ್ನು ನಿರ್ದಿಷ್ಟತೆಯೊಂದಿಗೆ ಪರಿಶೀಲಿಸುತ್ತವೆ: {ps} ಗೆದ್ದವು, {f} ಸೋತವು. ಸೋತ ಪ್ರತಿ ಪರೀಕ್ಷೆ ಒಂದು ದೋಷ ತೋರಿಸುತ್ತದೆ.",
  "t1.api":"{k} ಸೌಲಭ್ಯಗಳನ್ನು ಮೊದಲಿನಿಂದ ಕಟ್ಟಲು ಸುಮಾರು {o} ಸಾಲು; ಪರೀಕ್ಷಿಸಿದ ಗ್ರಂಥಾಲಯ ಮತ್ತು ಹವಾಮಾನ ಎಪಿಐ ಕರೆದರೆ ಸುಮಾರು {l}: {s} ಸಾಲು ಉಳಿತಾಯ.",
  "t1.review":"ಕೋಡ್‌ನಲ್ಲಿ {k} ದೋಷಗಳು. {n} ವಿಮರ್ಶಕರು {p} % ಹಿಡಿದರೆ, ಬಿಡುಗಡೆಗೆ ಮುನ್ನ {ca} ಸಿಗುತ್ತವೆ, {le} ತಪ್ಪಿಸಿಕೊಳ್ಳುತ್ತವೆ.",
  "t2.cycle":"ಮೊದಲು ಅಗತ್ಯಗಳು: ಪ್ರೋಗ್ರಾಂ ಏನು ಮಾಡಬೇಕು ಎಂಬ ಸ್ಪಷ್ಟ ಪಟ್ಟಿ ತಪ್ಪಾದುದನ್ನು ಕಟ್ಟುವುದನ್ನು ತಡೆಯುತ್ತದೆ. ದಾಖಲೆ, ಟಿಪ್ಪಣಿಗಳು ಮುಂದಿನ ಪ್ರೋಗ್ರಾಮರ್‌ಗೆ ವಿನ್ಯಾಸ ವಿವರಿಸುತ್ತವೆ.",
  "t2.git":"ಜೋಡಿ ಪ್ರೋಗ್ರಾಮಿಂಗ್, ವೈವಿಧ್ಯ ತಂಡಗಳು ಹೆಚ್ಚು ಆಲೋಚನೆ, ದೋಷ ಹಿಡಿಯುತ್ತವೆ. ಸಹಯೋಗ ಸಾಧನಗಳು (ಹಂಚಿದ ಭಂಡಾರ, ಕೆಲಸದ ಪಟ್ಟಿ, ಸಂಪಾದಕ) ಎಲ್ಲರನ್ನೂ ಜೊತೆಗಿಡುತ್ತವೆ.",
  "t2.tests":"ಒಳ್ಳೆಯ ಪರೀಕ್ಷಾ ಸಮೂಹದಲ್ಲಿ ಸಾಮಾನ್ಯ, ಅಂಚು (ನಿಖರವಾಗಿ 5, 18, 60), ಅಮಾನ್ಯ ಒಳಹರಿವು (−3, 200) ಇರುತ್ತವೆ. ಒಳಹರಿವಿನ ಪರಿಶೀಲನೆ ಭದ್ರತೆಯ ರಕ್ಷಣೆಯೂ ಹೌದು.",
  "t2.api":"ಎಪಿಐ ಎಂದರೆ ಇನ್ನೊಂದು ಪ್ರೋಗ್ರಾಂ ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವ ದಾಖಲಿತ ಕೋರಿಕೆಗಳ ಸಮೂಹ; ಗ್ರಂಥಾಲಯ ಎಂದರೆ ನೀನು ಸೇರಿಸುವ ಪರೀಕ್ಷಿಸಿದ ಕೋಡ್. ದಾಖಲೆ ಓದು, ಮೂಲಕ್ಕೆ ಶ್ರೇಯ ಕೊಡು, ಪರವಾನಗಿ ನೋಡು.",
  "t2.review":"ವಾಕ್ಯರಚನೆ ದೋಷ ಪ್ರೋಗ್ರಾಂ ನಡೆಯಲು ಬಿಡುವುದಿಲ್ಲ; ಚಾಲನೆ ವೇಳೆ ದೋಷ ನಡುವೆ ನಿಲ್ಲಿಸುತ್ತದೆ; ತರ್ಕ ದೋಷ ಮೌನವಾಗಿ ತಪ್ಪು ಉತ್ತರ ಕೊಡುತ್ತದೆ. ಪರೀಕ್ಷೆ, ವಿಮರ್ಶೆ ಬೇರೆ ಬಗೆಗಳನ್ನು ಹಿಡಿಯುತ್ತವೆ.",
  "t3":"ಕೇಳು: ಹೊಸ ಸೌಲಭ್ಯ (ಆನ್‌ಲೈನ್ ಪಾವತಿ) ಸೇರಿಸಿದರೆ ಇನ್ನೇನು ಮುರಿಯಬಹುದು, ಯಾರಿಗೆ ಪರಿಣಾಮ, ಯಾವ ಪರೀಕ್ಷೆ ಸೇರಿಸಬೇಕು?",
  "t4":"ವೇದಿಕೆಗಳು: ಅದೇ ಆ್ಯಪ್ ಫೋನ್, ಟ್ಯಾಬ್ಲೆಟ್, ವೆಬ್‌ನಲ್ಲಿ ನಡೆಯಬಹುದು. ಅಭಿವರ್ಧಕರು ಅನೇಕ ವೇದಿಕೆಗಳಲ್ಲಿ ನಡೆಯುವ ಸಾಧನ ಆರಿಸುತ್ತಾರೆ ಅಥವಾ ಬೇರೆ ಆವೃತ್ತಿ ಕಟ್ಟುತ್ತಾರೆ.",
  "t5":"ಭಾಷೆಯ ಆಯ್ಕೆ: ಪೈಥಾನ್ ದತ್ತಾಂಶ, ಬೋಧನೆಗೆ ವೇಗ, ಜಾವಾಸ್ಕ್ರಿಪ್ಟ್ ಪ್ರತಿ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ನಡೆಯುತ್ತದೆ, ಸಿ ಚಿಕ್ಕ ಸಾಧನಗಳಲ್ಲಿ ವೇಗ. ಪ್ರತಿ ಸಮಸ್ಯೆಗೆ ಕೆಲವು ಭಾಷೆಗಳು ಹೊಂದುತ್ತವೆ.",
  "t6":"ಘಟಕ ಮತ್ತು ವಸ್ತುಗಳು: ದೊಡ್ಡ ಪ್ರೋಗ್ರಾಂ ಅನ್ನು ಸ್ಪಷ್ಟ ಒಳಹರಿವು, ಹೊರಹರಿವು ಇರುವ ಭಾಗಗಳಾಗಿ ವಿಭಜಿಸು; ಪ್ರತಿಯೊಂದನ್ನೂ ಬೇರೆಯಾಗಿ ಕಟ್ಟಿ, ಪರೀಕ್ಷಿಸಿ, ಮರುಬಳಸಬಹುದು.",
  "q1.cycle":"ಫಲಕದಲ್ಲಿ: ತಂಡ 2-ವಾರದ ಚಕ್ರಗಳಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತದೆ, {k} ಚಕ್ರ ಯೋಜನೆ. ಎಷ್ಟು ವಾರ, ಪ್ರತಿ ಚಕ್ರದಲ್ಲಿ ಏನಾಗುತ್ತದೆ?","s1c":"ಪ್ರತಿ ಚಕ್ರ: ಅಗತ್ಯಗಳು → ವಿನ್ಯಾಸ → ಕೋಡ್ → ಪರೀಕ್ಷೆ → ಬಿಡುಗಡೆ","a1c":"{w} ವಾರ",
  "q1.git":"{n} ಜನರ ತಂಡದಲ್ಲಿ ಎಷ್ಟು ಸಂವಹನ ದಾರಿಗಳು?","a1g":"{p} ದಾರಿಗಳು","s2":"ಪ್ರತಿ ಜೋಡಿ ಒಂದು ದಾರಿ; ದೊಡ್ಡ ತಂಡಗಳಿಗೆ ಹೆಚ್ಚು ಸಮನ್ವಯ ಬೇಕು",
  "q1.tests":"ಫಲಕದಲ್ಲಿ: {k} ಪರೀಕ್ಷಾ ಸಂದರ್ಭ, {p} % ಗೆದ್ದವು. ಎಷ್ಟು ಸೋತವು, ಮುಂದೇನು?","s1t":"{f} ಸೋತ ಪರೀಕ್ಷೆ → ಪ್ರತಿಯೊಂದರ ದೋಷ ಹುಡುಕಿ ಎಲ್ಲ ಮತ್ತೆ ನಡೆಸು","a1t":"{a} ಗೆದ್ದವು, {f} ಸೋತವು",
  "q1.api":"ಫಲಕದಲ್ಲಿ: {k} ಸೌಲಭ್ಯಗಳು. ಒಂದನ್ನು ಮೊದಲಿನಿಂದ ಬರೆಯಲು ಸುಮಾರು 500 ಸಾಲು; ಗ್ರಂಥಾಲಯದಿಂದ ಸುಮಾರು 40. ಎಷ್ಟು ಸಾಲು ಉಳಿತಾಯ?",
  "q1.review":"ಫಲಕದಲ್ಲಿ: {k} ದೋಷಗಳು; ವಿಮರ್ಶೆ {p} % ಹಿಡಿಯುತ್ತದೆ. ಎಷ್ಟು ಸಿಕ್ಕವು, ಎಷ್ಟು ಉಳಿದವು?","a1r":"{a} ಸಿಕ್ಕವು, {b} ಉಳಿದವು",
  "q3.0":"ತೋರಿಸು(\"ನಮಸ್ಕಾರ) ನಡೆಯುವುದೇ ಇಲ್ಲ. ಯಾವ ದೋಷ?","q3.1":"0 ಆಗಬಹುದಾದ ಎಣಿಕೆಯಿಂದ ಭಾಗಿಸಿ ಪ್ರೋಗ್ರಾಂ ನಿಲ್ಲುತ್ತದೆ. ಯಾವ ದೋಷ?","q3.2":"3 ಅಂಕಗಳ ಸರಾಸರಿಯನ್ನು ಒಟ್ಟು ÷ 2 ಎಂದು ಲೆಕ್ಕಿಸಲಾಯಿತು. ಯಾವ ದೋಷ?",
  "s3a":"ವಾಕ್ಯರಚನೆ: ಭಾಷೆಯ ನಿಯಮ ಮುರಿಯುತ್ತದೆ; ಪ್ರೋಗ್ರಾಂ ಆರಂಭವಾಗದು.","s3b":"ಚಾಲನೆ ವೇಳೆ: ನಡೆಯುತ್ತಾ ನಿಲ್ಲುತ್ತದೆ. ತರ್ಕ: ನಡೆಯುತ್ತದೆ, ಆದರೆ ತಪ್ಪು ಉತ್ತರ.",
  "a3.0":"ವಾಕ್ಯರಚನೆ ದೋಷ","a3.1":"ಚಾಲನೆ ವೇಳೆ ದೋಷ","a3.2":"ತರ್ಕ ದೋಷ",
  "q4.0":"ನಿಯಮ: 5 ವರ್ಷದೊಳಗಿನ ಮಕ್ಕಳಿಗೆ ಉಚಿತ. ಒಂದು ಸಾಮಾನ್ಯ, ಒಂದು ಅಂಚು, ಒಂದು ಅಮಾನ್ಯ ಪರೀಕ್ಷೆ ಹೇಳು.","q4.1":"ಚಿಕ್ಕ ಬದಲಾವಣೆಗಳನ್ನು ಸ್ಪಷ್ಟ ಸಂದೇಶದೊಂದಿಗೆ ಏಕೆ ಉಳಿಸಬೇಕು?","q4.2":"ಎಪಿಐ ಬಳಸುವ ಮುನ್ನ ಅದರ ದಾಖಲೆ ಏಕೆ ಓದಬೇಕು?",
  "s4a":"ಏನು ತಪ್ಪಾಗಬಹುದು, ನಂತರ ಯಾರು ಓದುತ್ತಾರೆ ಎಂದು ಯೋಚಿಸು.","s4b":"ಒಳ್ಳೆಯ ಅಭ್ಯಾಸಗಳು ಇಡೀ ತಂಡದ ಸಮಯ ಉಳಿಸುತ್ತವೆ.",
  "a4.0":"ವಯಸ್ಸು 10 (ಸಾಮಾನ್ಯ), ವಯಸ್ಸು 5 (ಅಂಚು), ವಯಸ್ಸು −2 (ಅಮಾನ್ಯ)","a4.1":"ವಿಮರ್ಶೆ, ಹಿಂತೆಗೆತ, ಅರ್ಥ ಸುಲಭ","a4.2":"ಸರಿಯಾದ ಕೋರಿಕೆ ಕಳುಹಿಸಲು, ದೋಷ ನಿಭಾಯಿಸಲು, ಮಿತಿ ಗೌರವಿಸಲು",
  "q5.0":"ಸಾಫ್ಟ್‌ವೇರ್ ಜೀವನಚಕ್ರದ ಮೊದಲ ಹಂತ ಯಾವುದು?","q5.1":"ಬಿಡುಗಡೆಯ ನಂತರ ಬಳಕೆದಾರರು ದೋಷ ತಿಳಿಸುತ್ತಾರೆ. ಇದು ಯಾವ ಹಂತ?","q5.2":"ಯಾವ ಹಂತ ಪ್ರೋಗ್ರಾಂ ಅನ್ನು ನಿರ್ದಿಷ್ಟತೆಯೊಂದಿಗೆ ಪರಿಶೀಲಿಸುತ್ತದೆ?",
  "s5a":"ಅಗತ್ಯಗಳು → ವಿನ್ಯಾಸ → ಕೋಡ್ → ಪರೀಕ್ಷೆ → ಬಿಡುಗಡೆ → ನಿರ್ವಹಣೆ","s5b":"ನಂತರ ಅಭಿಪ್ರಾಯದೊಂದಿಗೆ ಚಕ್ರ ಮತ್ತೆ",
  "a5.0":"ಅಗತ್ಯಗಳು","a5.1":"ನಿರ್ವಹಣೆ","a5.2":"ಪರೀಕ್ಷೆ",
  "q6.0":"ಹೊಸ ಸೌಲಭ್ಯದಿಂದ ವಿದ್ಯಾರ್ಥಿಗಳು ಆನ್‌ಲೈನ್ ಪಾವತಿಸಬಹುದು. ಚರ್ಚಿಸಬೇಕಾದ ಒಂದು ಪರಿಣಾಮ ಹೇಳು.","q6.1":"ವೆಬ್ ಪುಟದ ಆಟಕ್ಕೆ ಯಾವ ಭಾಷೆ ಆರಿಸುವೆ, ಏಕೆ?",
  "s6a":"ಬಳಕೆದಾರರು, ಖಾಸಗಿತನ, ಭದ್ರತೆ, ವೆಚ್ಚ, ಇತರ ವೇದಿಕೆ ಬಗ್ಗೆ ಯೋಚಿಸು.","s6b":"ಸಾಧನವನ್ನು ಸಮಸ್ಯೆ ಮತ್ತು ಜನರಿಗೆ ಹೊಂದಿಸು.",
  "a6.0":"ಪಾವತಿ ದತ್ತಾಂಶದ ಭದ್ರತೆ, ಖಾಸಗಿತನ (ಕಾರ್ಡ್ ಇಲ್ಲದ ವಿದ್ಯಾರ್ಥಿಗಳೂ)","a6.1":"ಜಾವಾಸ್ಕ್ರಿಪ್ಟ್: ಪ್ರತಿ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ನಡೆಯುತ್ತದೆ"
 }
},
kw:{
  en:{law:["software engineering","software life cycle","version control","pull request","merge conflict","code review","test cases","test suite","unit test","debugging","pair programming"],
    ex:{cycle:["life cycle","lifecycle","canteen app","iterations"],git:["version control","with git","branches","merge conflict"],tests:["test cases","ticket price"],api:["using a library","an api","weather app"],review:["code review","debugging","logic error","syntax error"]},
    param:{n:["team"],k:["tests"]}},
  es:{law:["ingeniería de software","control de versiones","revisión de código","casos de prueba","biblioteca","depuración"],ex:{cycle:["ciclo de vida","app del comedor"],git:["control de versiones","equipo de"],tests:["casos de prueba","precio de entradas"],api:["biblioteca","app del tiempo"],review:["revisión de código","depuración"]},param:{n:["equipo"]}},
  hi:{law:["सॉफ़्टवेयर इंजीनियरिंग","संस्करण नियंत्रण","कोड समीक्षा","परीक्षण स्थिति","जीवन चक्र"],ex:{cycle:["जीवन चक्र","कैंटीन ऐप"],git:["संस्करण नियंत्रण","शाखा"],tests:["परीक्षण स्थिति","टिकट मूल्य"],api:["लाइब्रेरी","एपीआई","मौसम ऐप"],review:["कोड समीक्षा","तर्क त्रुटि","वाक्य-रचना"]},param:{n:["टीम"]}},
  te:{law:["సాఫ్ట్‌వేర్ ఇంజనీరింగ్","వెర్షన్ నియంత్రణ","కోడ్ సమీక్ష","పరీక్ష సందర్భ","జీవన చక్రం"],ex:{cycle:["జీవన చక్రం","క్యాంటీన్ యాప్"],git:["వెర్షన్ నియంత్రణ","బృందం"],tests:["పరీక్ష సందర్భ","టికెట్ ధర"],api:["లైబ్రరీ","ఏపీఐ","వాతావరణ యాప్"],review:["కోడ్ సమీక్ష","తర్క దోషం"]},param:{n:["బృందం"]}},
  ta:{law:["மென்பொருள் பொறியியல்","பதிப்புக் கட்டுப்பாடு","நிரல் மீளாய்வு","சோதனை நிகழ்வு","வாழ்க்கைச் சுற்று"],ex:{cycle:["வாழ்க்கைச் சுற்று","சிற்றுண்டிச் செயலி"],git:["பதிப்புக் கட்டுப்பாடு","கிளைகள்"],tests:["சோதனை நிகழ்வு","சோதனைகள்"],api:["நூலகம்","ஏபிஐ","வானிலைச் செயலி"],review:["நிரல் மீளாய்வு","பிழைகளைக் கண்டறி"]},param:{n:["குழு"]}},
  kn:{law:["ಸಾಫ್ಟ್‌ವೇರ್ ಎಂಜಿನಿಯರಿಂಗ್","ಆವೃತ್ತಿ ನಿಯಂತ್ರಣ","ಕೋಡ್ ವಿಮರ್ಶೆ","ಪರೀಕ್ಷಾ ಸಂದರ್ಭ","ಜೀವನಚಕ್ರ"],ex:{cycle:["ಜೀವನಚಕ್ರ","ಕ್ಯಾಂಟೀನ್ ಆ್ಯಪ್"],git:["ಆವೃತ್ತಿ ನಿಯಂತ್ರಣ","ಕವಲು"],tests:["ಪರೀಕ್ಷಾ ಸಂದರ್ಭ","ಟಿಕೆಟ್ ಬೆಲೆ"],api:["ಲೈಬ್ರರಿ","ಗ್ರಂಥಾಲಯ","ಹವಾಮಾನ ಆ್ಯಪ್"],review:["ಕೋಡ್ ವಿಮರ್ಶೆ","ತರ್ಕ ದೋಷ"]},param:{n:["ತಂಡ"]}}
}
});
})(window.TB);
