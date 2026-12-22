// Binomial Distribution (ⁿCᵣ pʳ qⁿ⁻ʳ) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt
// parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='binomdist', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const EVS=['P(X = r)','P(X ≥ r)','P(X ≤ r)'];
const evi=v=>Math.max(0,EVS.indexOf(v));   // any unknown choice → P(X = r)
const C=(n,k)=>{ if(k<0||k>n) return 0; let c=1; for(let i=1;i<=k;i++) c=c*(n-k+i)/i; return Math.round(c); };
const pmf=(n,p,k)=>C(n,k)*Math.pow(p,k)*Math.pow(1-p,n-k);
const hash=i=>{ const s=Math.sin(i*12.9898+78.233)*43758.5453; return s-Math.floor(s); };   // fixed "random" trials (no Math.random)
const LOOK={freethrow:{ic:'🏀',col:'#ff7043'},bulbs:{ic:'💡',col:'#ffca28'},seeds:{ic:'🌱',col:'#66bb6a'},mcq:{ic:'📝',col:'#42a5f5'}};
TB.topic({
id:ID, subj:'math', ord:95, short:"P(X = r) = ⁿCᵣ pʳ qⁿ⁻ʳ",
hint:[],
// binomial-distribution words (any language) beat the Binomial Theorem's "binomial" boost, Probability, Random Variables and Germination
route:[{re:'binomial (distribution|probability|random|trial|model)|distribución binomial|probabilidad binomial|\\bbernoulli trial|ⁿcᵣ\\s*p|\\bncr\\s*p',kw:'bdw',s:34}],
formula:'P(X = r) = ⁿCᵣ pʳ qⁿ⁻ʳ,  q = 1 − p',
params:{ n:{l:'p.n',u:'',min:1,max:20,step:1}, p:{l:'p.p',u:'',min:0,max:1,step:0.01}, r:{l:'p.r',u:'',min:0,max:20,step:1}, ev:{l:'p.ev',choice:EVS} },
examples:[
  {id:'freethrow',set:{n:10,p:0.7,r:7,ev:EVS[0]}},
  {id:'bulbs',set:{n:12,p:0.05,r:1,ev:EVS[2]}},
  {id:'seeds',set:{n:10,p:0.8,r:8,ev:EVS[1]}},
  {id:'mcq',set:{n:10,p:0.25,r:5,ev:EVS[1]}}
],
calc(p){ const n=Math.round(clamp(isFinite(+p.n)?+p.n:10,1,20)), pr=clamp(isFinite(+p.p)?+p.p:0.5,0,1), r=Math.round(clamp(isFinite(+p.r)?+p.r:0,0,n)), e=evi(p.ev);
  const P=[]; for(let k=0;k<=n;k++) P.push(pmf(n,pr,k));
  const inS=k=>e===0?k===r:e===1?k>=r:k<=r, S=P.reduce((s,v,k)=>s+(inS(k)?v:0),0);
  return {n,p:pr,q:1-pr,r,e,P,S:clamp(S,0,1),inS,mu:n*pr,sd:Math.sqrt(n*pr*(1-pr))}; },
vals(p,r,ex){ return [['n',fmt(r.n)],['p',fmt(r.p,2)],['q = 1 − p',fmt(r.q,2)],['r',fmt(r.r)],[tx('v.ev'),EVS[r.e].replace('r',r.r)],
  [tx('v.P'),fmt(r.S,4)+' ≈ '+fmt(100*r.S,1)+'%'],['np',fmt(r.mu,2)],['σ = √(n·p·q)',fmt(r.sd,3)]]; },
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const n=r.n, k=r.r, pc=fmt(r.p*100), out=[], S=(k,v)=>tx('sw.'+k,v), one=v=>v===1?'1':'N', P=v=>v<0.0001&&v>0?S('lt'):fmt(v,4);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const sp=s=>String(s).replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]), id=['freethrow','bulbs','seeds','mcq'].includes(ex.id)?ex.id:'freethrow';
  const v={n,k,pc,c:fmt(C(n,k)),p:fmt(r.p,2),q:fmt(r.q,2),pk:sp(k),qk:sp(n-k),P:P(r.P[k]),pct:fmt(100*r.P[k],1),S:P(r.S),spct:fmt(100*r.S,1),mu:fmt(r.mu,2)};
  out.push(S('i'+id+one(n),v)+' '+S('ask',{q:S('e'+r.e,{k,w:S('w'+id+one(k))})}));
  out.push(S('rep'+one(n),v));
  out.push(S('ex'+(r.e?'P':'B')+one(C(n,k)),v));
  if(r.e) out.push(S(r.e===1?'sumL':'sumM',v));
  out.push(S('mean',v));
  return out; },
talk(p,r,ex){ const o={n:fmt(r.n),p:fmt(r.p,2),q:fmt(r.q,2),r:fmt(r.r),P:fmt(r.S,4),pc:fmt(100*r.S,1),mu:fmt(r.mu,2),sd:fmt(r.sd,2),
    lo:fmt(Math.max(0,r.mu-r.sd),1),hi:fmt(Math.min(r.n,r.mu+r.sd),1),s:exT(this,ex,'s')};
  return [tx('t1.'+r.e,o),tx('t2',o),tx('t3.'+ex.id,o),tx('t4.'+ex.id,o)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H,THEME.sky,THEME.sky2); const L=LOOK[ex.id]||LOOK.freethrow, fin=t>=999, ph=fin?1:(t%8)/8, n=r.n;
  const PL=70, PR=600, PT=90, PB=440, bw=(PR-PL)/(n+1), pm=Math.max(...r.P,1e-9);
  c.save(); c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(PL,PB); c.lineTo(PR,PB); c.moveTo(PL,PB); c.lineTo(PL,PT-10); c.stroke();
  c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='right'; c.textBaseline='middle';
  [0.25,0.5,0.75,1].forEach(f=>{ const y=PB-(PB-PT)*f; c.fillText(fmt(pm*f,3),PL-6,y); c.strokeStyle=THEME.grid; c.lineWidth=1; c.beginPath(); c.moveTo(PL,y); c.lineTo(PR,y); c.stroke(); });
  // probability bars grow in one after another; the chosen event is coloured
  c.textAlign='center'; c.textBaseline='top';
  for(let k=0;k<=n;k++){ const g=fin?1:clamp(ph*6-k/(n+1)*2,0,1), h=(PB-PT)*r.P[k]/pm*g, x=PL+k*bw+bw*0.12, w=bw*0.76, sel=r.inS(k);
    c.fillStyle=sel?L.col:THEME.path; c.globalAlpha=sel?0.95:0.55; c.fillRect(x,PB-h,w,h); c.globalAlpha=1;
    c.fillStyle=sel?THEME.ink:THEME.muted; c.font=(sel?'800 ':'700 ')+(n>14?11:13)+'px '+CF; c.fillText(String(k),x+w/2,PB+6);
    if(g>=1&&(bw>=44||k===r.r)&&r.P[k]>0.0005){ c.font='700 11px '+CF; c.textBaseline='bottom'; c.fillStyle=THEME.ink; c.fillText(fmt(r.P[k],3),clamp(x+w/2,PL+18,PR-18),PB-h-3); c.textBaseline='top'; } }
  // mean np under the axis
  const mx=PL+(r.mu+0.5)*bw; c.fillStyle=THEME.gold; c.beginPath(); c.moveTo(mx,PB+26); c.lineTo(mx-10,PB+44); c.lineTo(mx+10,PB+44); c.closePath(); c.fill();
  c.restore();
  label(c,'np = '+fmt(r.mu,2)+'   σ = '+fmt(r.sd,2),clamp(mx,160,520),PB+64,THEME.gold,15);
  label(c,'P(X = k)',PL+40,PT-30,THEME.muted,14); label(c,tx('c.k'),PR-40,PB+64,THEME.muted,13);
  readout(c,[EVS[r.e].replace('r',r.r)+' = '+fmt(r.S,4),'n = '+n+',  p = '+fmt(r.p,2)+',  q = '+fmt(r.q,2),
    `C(${n}, ${r.r}) = ${C(n,r.r)}`],620,20);
  // one run of n trials (fixed pseudo-random draws), redrawn every 1.6 s: filled = success
  const run=fin?0:Math.floor(t/1.6), cols=5, x0=650, y0=190, sp=48; let succ=0;
  for(let i=0;i<n;i++){ const ok=hash(i*31+run*977+ex.id.length*7)<r.p, cx=x0+(i%cols)*sp, cy=y0+Math.floor(i/cols)*sp; if(ok) succ++;
    c.beginPath(); c.arc(cx,cy,16,0,7); if(ok){ c.fillStyle=L.col; c.fill(); } else { c.strokeStyle=THEME.muted; c.lineWidth=2.5; c.stroke(); }
    c.fillStyle=ok?'#1b1b1b':THEME.muted; c.font='800 15px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(ok?'✓':'✗',cx,cy+1); }
  label(c,tx('c.run')+': '+succ+' / '+n,760,y0+4*sp-6,THEME.ink,15);
  label(c,exT(this,ex,'s'),760,150,THEME.muted,14);
  c.save(); c.font='46px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(L.ic,900,190+(fin?0:5*Math.sin(t*2))); c.restore();
},
problems(p,r,ex){ const n=r.n, ks=[]; for(let k=0;k<=n;k++) if(r.inS(k)) ks.push(k);
  const term=k=>`C(${n}, ${k}) × ${fmt(r.p,2)}^${k} × ${fmt(r.q,2)}^${n-k}`;
  const shown=ks.length<=3?ks.map(term).join(' + '):term(ks[0])+' + … + '+term(ks[ks.length-1]);
  const cur={from:true,q:tx('q1',{n:n,p:fmt(r.p,2),e:EVS[r.e].replace('r',r.r),s:exT(this,ex,'s')}),
    steps:['P(X = k) = C(n, k) pᵏ qⁿ⁻ᵏ,  q = 1 − p = '+fmt(r.q,2),shown,`= ${ks.length>3?ks.map(k=>fmt(r.P[k],4)).slice(0,3).join(' + ')+' + … = ':''}${fmt(r.S,4)}`],ans:fmt(r.S,4)};
  // 2: exactly k
  const n2=pick([4,5,6]), p2=pick([0.5,0.2,0.4,0.1]), k2=rint(0,n2), v2=pmf(n2,p2,k2);
  const q2={q:tx('q2',{n:n2,p:p2,k:k2}),steps:[`P(X = ${k2}) = C(${n2}, ${k2}) × ${p2}^${k2} × ${fmt(1-p2,2)}^${n2-k2}`,`= ${C(n2,k2)} × ${fmt(Math.pow(p2,k2),5)} × ${fmt(Math.pow(1-p2,n2-k2),5)}`],ans:fmt(v2,4)};
  // 3: mean and standard deviation
  const n3=rint(10,50,10), p3=pick([0.2,0.25,0.4,0.5,0.6]);
  const q3={q:tx('q3',{n:n3,p:p3}),steps:[`np = ${n3} × ${p3} = ${fmt(n3*p3,2)}`,`n·p·q = ${fmt(n3*p3,2)} × ${fmt(1-p3,2)} = ${fmt(n3*p3*(1-p3),2)},  σ = √${fmt(n3*p3*(1-p3),2)}`],ans:`np = ${fmt(n3*p3,2)}, σ = ${fmt(Math.sqrt(n3*p3*(1-p3)),3)}`};
  // 4: at least one success
  const n4=rint(3,8), p4=pick([0.1,0.2,0.3,0.05]), v4=1-Math.pow(1-p4,n4);
  const q4={q:tx('q4',{n:n4,p:p4}),steps:['P(X ≥ 1) = 1 − P(X = 0) = 1 − qⁿ',`= 1 − ${fmt(1-p4,2)}^${n4} = 1 − ${fmt(Math.pow(1-p4,n4),4)}`],ans:fmt(v4,4)};
  return [cur,q2,q3,q4]; },
// "70%" / "probability 0.8" / "1/4" / "4 options" → p; "exactly 7", "at least 8", "at most 1" → r and the event; "10 shots", "out of 10", "n = 10" → n
parse(q,nums,setP,x){ const raw=x.raw.toLowerCase(), K=x.KW, after=n=>raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,''), before=n=>raw.slice(0,n.at), free=()=>nums.filter(n=>n.kind!=='used');
  const take=(n,k,v,t)=>{ setP(k,v,t); n.kind='used'; };
  const startsW=(s,list)=>(list||[]).some(w=>s.trimStart().startsWith(w));
  const pos=list=>{ let b=-1; (list||[]).forEach(w=>{ const i=raw.indexOf(w); if(i>=0&&(b<0||i<b)) b=i; }); return b; };
  // p
  const fr=raw.match(/(\d+)\s*\/\s*(\d+)/); let pdone=false;
  if(fr&&+fr[2]>0&&+fr[1]<=+fr[2]){ setP('p',+fr[1]/+fr[2],'p = '+fr[1]+'/'+fr[2]); pdone=true; nums.forEach(n=>{ if(n.at>=fr.index&&n.at<fr.index+fr[0].length) n.kind='used'; }); }
  if(!pdone){ const pc=free().find(n=>/^\s*%/.test(after(n))); if(pc){ take(pc,'p',pc.v/100,'p = '+fmt(pc.v)+'% = '+fmt(pc.v/100,2)); pdone=true; } }
  if(!pdone){ const pd=free().find(n=>n.v>0&&n.v<1); if(pd){ take(pd,'p',pd.v); pdone=true; } }
  if(!pdone){ const op=free().find(n=>n.v>=2&&startsW(after(n),K.ow)); if(op){ take(op,'p',1/op.v,'p = 1/'+fmt(op.v)); pdone=true; } }
  // r and the event
  const evs=[[K.ew,0],[K.gw,1],[K.lw,2]]; let rdone=false;
  for(const [list,e] of evs){ const at=pos(list); if(at<0||rdone) continue; const f=free(); let b=null; f.forEach(n=>{ if(!b||Math.abs(n.at-at)<Math.abs(b.at-at)) b=n; });
    if(b){ take(b,'r',b.v); setP('ev',EVS[e],EVS[e].replace('r',fmt(b.v))); rdone=true; } }
  // n
  const tn=free().find(n=>Number.isInteger(n.v)&&n.v>=1&&startsW(after(n),K.tw))||free().find(n=>Number.isInteger(n.v)&&(K.of||[]).some(w=>before(n).trimEnd().endsWith(w)));
  if(tn) take(tn,'n',tn.v);
  const rest=free().filter(n=>Number.isInteger(n.v)&&n.v>=1);
  if(!tn&&rest[0]) take(rest[0],'n',rest[0].v);
  if(!rdone){ const rr2=free().find(n=>Number.isInteger(n.v)); if(rr2) take(rr2,'r',rr2.v); } },
tests:[
  ["en","binomial distribution: a player makes 70% of free throws, probability of exactly 7 out of 10 shots","freethrow",{"n":10,"p":0.7,"r":7,"ev":"P(X = r)"}],
  ["en","binomial distribution: 5% of bulbs are defective, a box of 12 bulbs, probability of at most 1 defective","bulbs",{"n":12,"p":0.05,"r":1,"ev":"P(X ≤ r)"}],
  ["en","binomial probability: from a seed packet each seed sprouts with probability 0.8, 10 seeds sown, at least 8 come up","seeds",{"n":10,"p":0.8,"r":8,"ev":"P(X ≥ r)"}],
  ["en","guessing on a multiple-choice test: 10 questions with 4 options each, binomial distribution, at least 5 correct","mcq",{"n":10,"p":0.25,"r":5,"ev":"P(X ≥ r)"}],
  ["es","distribución binomial: tiros libres con 60% de acierto, exactamente 6 de 10 tiros","freethrow",{"n":10,"p":0.6,"r":6,"ev":"P(X = r)"}],
  ["hi","द्विपद बंटन: बीज के उगने की प्रायिकता 0.9, 10 बीज बोए, कम से कम 9 उगें","seeds",{"n":10,"p":0.9,"r":9,"ev":"P(X ≥ r)"}],
  ["te","ద్విపద విభాజనం: 20 బల్బుల పెట్టెలో 10% లోపభూయిష్టం, అత్యధికంగా 2 లోపం","bulbs",{"n":20,"p":0.1,"r":2,"ev":"P(X ≤ r)"}],
  ["ta","ஈருறுப்புப் பரவல்: 10 வினாக்கள், ஒவ்வொன்றிலும் 4 தேர்வுகள், குறைந்தது 6 சரி","mcq",{"n":10,"p":0.25,"r":6,"ev":"P(X ≥ r)"}],
  ["kn","ದ್ವಿಪದ ವಿತರಣೆ: ಫ್ರೀ ಥ್ರೋ ಯಶಸ್ಸು 80%, 10 ಎಸೆತಗಳಲ್ಲಿ ನಿಖರವಾಗಿ 8","freethrow",{"n":10,"p":0.8,"r":8,"ev":"P(X = r)"}]
],
i18n:{
 en:{
  "sw.lt":"less than 0.0001","sw.ifreethrow1":"A player scores {pc} % of free throws and takes {n} shot.","sw.ifreethrowN":"A player scores {pc} % of free throws and takes {n} shots.","sw.ibulbs1":"The chance that a bulb is faulty is {pc} %. A box holds {n} bulb.","sw.ibulbsN":"The chance that a bulb is faulty is {pc} %. A box holds {n} bulbs.","sw.iseeds1":"The chance that a seed comes up is {pc} %. We plant {n} seed.","sw.iseedsN":"The chance that a seed comes up is {pc} %. We plant {n} seeds.","sw.imcq1":"A test has {n} question; a wild guess is right {pc} % of the time.","sw.imcqN":"A test has {n} questions; a wild guess is right {pc} % of the time.","sw.ask":"What is the chance of <b>{q}</b>?","sw.e0":"exactly {k} {w}","sw.e1":"at least {k} {w}","sw.e2":"at most {k} {w}","sw.wfreethrow1":"basket","sw.wfreethrowN":"baskets","sw.wbulbs1":"faulty bulb","sw.wbulbsN":"faulty bulbs","sw.wseeds1":"seed coming up","sw.wseedsN":"seeds coming up","sw.wmcq1":"right guess","sw.wmcqN":"right guesses","sw.rep1":"The same yes/no try, repeated {n} time with the same chance each time, is a <b>binomial</b> setup. Chance of exactly r yeses = (number of orders) × (chance of one order).","sw.repN":"The same yes/no try, repeated {n} times with the same chance each time, is a <b>binomial</b> setup. Chance of exactly r yeses = (number of orders) × (chance of one order).","sw.exB1":"Exactly {k}: C({n}, {k}) = {c} order, each with chance {p}{pk} × {q}{qk}. Together: <b>{P}</b> (about {pct} %).","sw.exBN":"Exactly {k}: C({n}, {k}) = {c} orders, each with chance {p}{pk} × {q}{qk}. Together: <b>{P}</b> (about {pct} %).","sw.exP1":"Exactly {k}: C({n}, {k}) = {c} order, each with chance {p}{pk} × {q}{qk}. Together: {P} (about {pct} %).","sw.exPN":"Exactly {k}: C({n}, {k}) = {c} orders, each with chance {p}{pk} × {q}{qk}. Together: {P} (about {pct} %).","sw.sumL":"\"At least {k}\" adds the bars from {k} up to {n}: <b>{S}</b> (about {spct} %).","sw.sumM":"\"At most {k}\" adds the bars from 0 up to {k}: <b>{S}</b> (about {spct} %).","sw.mean":"On average expect {n} × {p} = {mu}. Try it: move p and watch the tallest bar slide toward that number.",
  "name":"Binomial Distribution (ⁿCᵣ pʳ qⁿ⁻ʳ)","fsub":"n independent trials, each a success with the same probability p: X = the number of successes",
  "idea":"Repeat the same yes/no trial n times, independently, with success probability p each time. The chance of exactly r successes is C(n, r) pʳ qⁿ⁻ʳ: C(n, r) counts which trials succeed, pʳ qⁿ⁻ʳ is the chance of one such order. The bars peak near the mean np.",
  "p.n":"number of trials n","p.p":"success probability p","p.r":"successes r","p.ev":"event",
  "ex.freethrow":"🏀 Free-throw successes","ex.bulbs":"💡 Defective bulbs in a box","ex.seeds":"🌱 Seeds that come up","ex.mcq":"📝 Guessing a multiple-choice test",
  "freethrow.s":"success = basket","bulbs.s":"success = a defective bulb","seeds.s":"success = a seed comes up","mcq.s":"success = a right guess",
  "v.ev":"event","v.P":"probability",
  "t1.0":"P(X = {r}) = C({n}, {r}) × {p}^{r} × {q}^(n − r) = {P}, about {pc}%.",
  "t1.1":"P(X ≥ {r}) adds the bars from {r} up to {n}: {P}, about {pc}%.",
  "t1.2":"P(X ≤ {r}) adds the bars from 0 up to {r}: {P}, about {pc}%.",
  "t2":"Mean np = {mu} and σ = √(n·p·q) = {sd}: most runs of {n} trials give between {lo} and {hi} successes. Watch the run on the right change.",
  "t3.freethrow":"Ask: a {p} shooter takes {n} shots. Why is exactly {mu} baskets not certain, and not even very likely?",
  "t3.bulbs":"Ask: a factory promises at most {r} defective bulbs per box. With p = {p}, how often will a box break that promise?",
  "t3.seeds":"Ask: how many seeds should a farmer sow so that at least {r} come up with a high chance?",
  "t3.mcq":"Ask: with {n} questions and p = {p}, how likely is guessing {r} or more right? Is guessing a good plan?",
  "t4.freethrow":"Binomial needs: a fixed number of trials, two outcomes, the same p each time and independent trials. Is a shooter's p really the same on every shot?",
  "t4.bulbs":"Quality checks use this: if many more boxes than expected have defects, the machine's p has gone up.",
  "t4.seeds":"Seed packets print a germination rate p; the binomial model turns it into how many plants to expect from {n} seeds.",
  "t4.mcq":"Exam boards use this to see how far guessing alone can go: the mean is only np = {mu} marks.",
  "q1":"On the board: n = {n} trials, p = {p} ({s}). Find {e}.",
  "q2":"A fair-or-not trial has success probability {p}. In {n} independent trials, find the probability of exactly {k} successes.",
  "q3":"X is binomial with n = {n} and p = {p}. Find the mean and the standard deviation.",
  "q4":"Each of {n} independent trials succeeds with probability {p}. Find the probability of at least one success.",
  "c.k":"k successes","c.run":"one run"
 },
 es:{
  "sw.lt":"menos de 0.0001","sw.ifreethrow1":"Una jugadora encesta el {pc} % de los tiros libres y lanza {n} tiro.","sw.ifreethrowN":"Una jugadora encesta el {pc} % de los tiros libres y lanza {n} tiros.","sw.ibulbs1":"La probabilidad de que una bombilla salga defectuosa es {pc} %. Una caja trae {n} bombilla.","sw.ibulbsN":"La probabilidad de que una bombilla salga defectuosa es {pc} %. Una caja trae {n} bombillas.","sw.iseeds1":"La probabilidad de que una semilla germine es {pc} %. Plantamos {n} semilla.","sw.iseedsN":"La probabilidad de que una semilla germine es {pc} %. Plantamos {n} semillas.","sw.imcq1":"Un examen tiene {n} pregunta; al azar se acierta el {pc} % de las veces.","sw.imcqN":"Un examen tiene {n} preguntas; al azar se acierta el {pc} % de las veces.","sw.ask":"¿Cuál es la probabilidad de <b>{q}</b>?","sw.e0":"exactamente {k} {w}","sw.e1":"al menos {k} {w}","sw.e2":"como mucho {k} {w}","sw.wfreethrow1":"canasta","sw.wfreethrowN":"canastas","sw.wbulbs1":"bombilla defectuosa","sw.wbulbsN":"bombillas defectuosas","sw.wseeds1":"semilla que germine","sw.wseedsN":"semillas que germinen","sw.wmcq1":"acierto al azar","sw.wmcqN":"aciertos al azar","sw.rep1":"El mismo intento de sí/no, repetido {n} vez con la misma probabilidad cada vez, es un caso <b>binomial</b>. Probabilidad de exactamente r síes = (número de órdenes) × (probabilidad de un orden).","sw.repN":"El mismo intento de sí/no, repetido {n} veces con la misma probabilidad cada vez, es un caso <b>binomial</b>. Probabilidad de exactamente r síes = (número de órdenes) × (probabilidad de un orden).","sw.exB1":"Exactamente {k}: C({n}, {k}) = {c} orden, cada uno con probabilidad {p}{pk} × {q}{qk}. En total: <b>{P}</b> (cerca del {pct} %).","sw.exBN":"Exactamente {k}: C({n}, {k}) = {c} órdenes, cada uno con probabilidad {p}{pk} × {q}{qk}. En total: <b>{P}</b> (cerca del {pct} %).","sw.exP1":"Exactamente {k}: C({n}, {k}) = {c} orden, cada uno con probabilidad {p}{pk} × {q}{qk}. En total: {P} (cerca del {pct} %).","sw.exPN":"Exactamente {k}: C({n}, {k}) = {c} órdenes, cada uno con probabilidad {p}{pk} × {q}{qk}. En total: {P} (cerca del {pct} %).","sw.sumL":"\"Al menos {k}\" suma las barras desde {k} hasta {n}: <b>{S}</b> (cerca del {spct} %).","sw.sumM":"\"Como mucho {k}\" suma las barras desde 0 hasta {k}: <b>{S}</b> (cerca del {spct} %).","sw.mean":"De media espera {n} × {p} = {mu}. Pruébalo: mueve p y mira cómo la barra más alta se desliza hacia ese número.",
  "name":"Distribución binomial (ⁿCᵣ pʳ qⁿ⁻ʳ)","fsub":"n ensayos independientes, cada uno un éxito con la misma probabilidad p: X = número de éxitos",
  "idea":"Repite el mismo ensayo de sí/no n veces, de forma independiente, con probabilidad de éxito p. La probabilidad de exactamente r éxitos es C(n, r) pʳ qⁿ⁻ʳ: C(n, r) cuenta qué ensayos tienen éxito y pʳ qⁿ⁻ʳ es la probabilidad de un orden así. Las barras llegan al máximo cerca de la media np.",
  "p.n":"número de ensayos n","p.p":"probabilidad de éxito p","p.r":"éxitos r","p.ev":"suceso",
  "ex.freethrow":"🏀 Aciertos en tiros libres","ex.bulbs":"💡 Bombillas defectuosas en una caja","ex.seeds":"🌱 Semillas que brotan","ex.mcq":"📝 Adivinar un examen tipo test",
  "freethrow.s":"éxito = canasta","bulbs.s":"éxito = bombilla defectuosa","seeds.s":"éxito = la semilla brota","mcq.s":"éxito = acierto al azar",
  "v.ev":"suceso","v.P":"probabilidad",
  "t1.0":"P(X = {r}) = C({n}, {r}) × {p}^{r} × {q}^(n − r) = {P}, cerca del {pc}%.",
  "t1.1":"P(X ≥ {r}) suma las barras desde {r} hasta {n}: {P}, cerca del {pc}%.",
  "t1.2":"P(X ≤ {r}) suma las barras desde 0 hasta {r}: {P}, cerca del {pc}%.",
  "t2":"Media np = {mu} y σ = √(n·p·q) = {sd}: la mayoría de las series de {n} ensayos dan entre {lo} y {hi} éxitos. Mira cómo cambia la serie de la derecha.",
  "t3.freethrow":"Pregunta: un tirador con p = {p} lanza {n} tiros. ¿Por qué exactamente {mu} canastas no es seguro, ni siquiera muy probable?",
  "t3.bulbs":"Pregunta: una fábrica promete como mucho {r} bombillas defectuosas por caja. Con p = {p}, ¿cada cuánto se rompe la promesa?",
  "t3.seeds":"Pregunta: ¿cuántas semillas debe sembrar un agricultor para que broten al menos {r} con alta probabilidad?",
  "t3.mcq":"Pregunta: con {n} preguntas y p = {p}, ¿qué tan probable es acertar {r} o más al azar? ¿Es buena idea adivinar?",
  "t4.freethrow":"La binomial necesita: número fijo de ensayos, dos resultados, la misma p cada vez y ensayos independientes. ¿Es la p de un tirador igual en cada tiro?",
  "t4.bulbs":"El control de calidad lo usa: si muchas más cajas de lo esperado tienen defectos, la p de la máquina ha subido.",
  "t4.seeds":"Los sobres de semillas indican una tasa de germinación p; el modelo binomial dice cuántas plantas esperar de {n} semillas.",
  "t4.mcq":"Los tribunales de examen lo usan para ver hasta dónde llega solo adivinar: la media es apenas np = {mu} puntos.",
  "q1":"En la pizarra: n = {n} ensayos, p = {p} ({s}). Halla {e}.",
  "q2":"Un ensayo tiene probabilidad de éxito {p}. En {n} ensayos independientes, halla la probabilidad de exactamente {k} éxitos.",
  "q3":"X es binomial con n = {n} y p = {p}. Halla la media y la desviación típica.",
  "q4":"Cada uno de {n} ensayos independientes tiene éxito con probabilidad {p}. Halla la probabilidad de al menos un éxito.",
  "c.k":"k éxitos","c.run":"una serie"
 },
 hi:{
  "sw.lt":"0.0001 से कम","sw.ifreethrow1":"एक खिलाड़ी {pc} % फ़्री थ्रो में अंक लेती है और {n} थ्रो करती है।","sw.ifreethrowN":"एक खिलाड़ी {pc} % फ़्री थ्रो में अंक लेती है और {n} थ्रो करती है।","sw.ibulbs1":"किसी बल्ब के ख़राब होने की प्रायिकता {pc} % है। एक डिब्बे में {n} बल्ब है।","sw.ibulbsN":"किसी बल्ब के ख़राब होने की प्रायिकता {pc} % है। एक डिब्बे में {n} बल्ब हैं।","sw.iseeds1":"किसी बीज के उगने की प्रायिकता {pc} % है। हम {n} बीज बोते हैं।","sw.iseedsN":"किसी बीज के उगने की प्रायिकता {pc} % है। हम {n} बीज बोते हैं।","sw.imcq1":"एक परीक्षा में {n} प्रश्न है; अंदाज़े से उत्तर {pc} % बार सही होता है।","sw.imcqN":"एक परीक्षा में {n} प्रश्न हैं; अंदाज़े से उत्तर {pc} % बार सही होता है।","sw.ask":"<b>{q}</b> की प्रायिकता क्या है?","sw.e0":"ठीक {k} {w}","sw.e1":"कम से कम {k} {w}","sw.e2":"अधिक से अधिक {k} {w}","sw.wfreethrow1":"सफल थ्रो","sw.wfreethrowN":"सफल थ्रो","sw.wbulbs1":"ख़राब बल्ब","sw.wbulbsN":"ख़राब बल्ब","sw.wseeds1":"उगने वाला बीज","sw.wseedsN":"उगने वाले बीज","sw.wmcq1":"सही अंदाज़ा","sw.wmcqN":"सही अंदाज़े","sw.rep1":"एक ही हाँ/ना प्रयास, {n} बार दोहराया गया, हर बार उसी प्रायिकता के साथ: यह <b>द्विपद</b> स्थिति है। ठीक r 'हाँ' की प्रायिकता = (क्रमों की संख्या) × (एक क्रम की प्रायिकता)।","sw.repN":"एक ही हाँ/ना प्रयास, {n} बार दोहराया गया, हर बार उसी प्रायिकता के साथ: यह <b>द्विपद</b> स्थिति है। ठीक r 'हाँ' की प्रायिकता = (क्रमों की संख्या) × (एक क्रम की प्रायिकता)।","sw.exB1":"ठीक {k}: C({n}, {k}) = {c} क्रम, हर एक की प्रायिकता {p}{pk} × {q}{qk}। कुल मिलाकर: <b>{P}</b> (लगभग {pct} %)।","sw.exBN":"ठीक {k}: C({n}, {k}) = {c} क्रम, हर एक की प्रायिकता {p}{pk} × {q}{qk}। कुल मिलाकर: <b>{P}</b> (लगभग {pct} %)।","sw.exP1":"ठीक {k}: C({n}, {k}) = {c} क्रम, हर एक की प्रायिकता {p}{pk} × {q}{qk}। कुल मिलाकर: {P} (लगभग {pct} %)।","sw.exPN":"ठीक {k}: C({n}, {k}) = {c} क्रम, हर एक की प्रायिकता {p}{pk} × {q}{qk}। कुल मिलाकर: {P} (लगभग {pct} %)।","sw.sumL":"\"कम से कम {k}\" में {k} से {n} तक के स्तंभ जुड़ते हैं: <b>{S}</b> (लगभग {spct} %)।","sw.sumM":"\"अधिक से अधिक {k}\" में 0 से {k} तक के स्तंभ जुड़ते हैं: <b>{S}</b> (लगभग {spct} %)।","sw.mean":"औसतन {n} × {p} = {mu} की उम्मीद करें। करके देखें: p बदलें और सबसे ऊँचे स्तंभ को उस संख्या की ओर खिसकते देखें।",
  "name":"द्विपद बंटन (ⁿCᵣ pʳ qⁿ⁻ʳ)","fsub":"n स्वतंत्र परीक्षण, हर एक में सफलता की प्रायिकता p समान: X = सफलताओं की संख्या",
  "idea":"एक ही हाँ/ना परीक्षण n बार स्वतंत्र रूप से दोहराइए, हर बार सफलता की प्रायिकता p। ठीक r सफलताओं की प्रायिकता C(n, r) pʳ qⁿ⁻ʳ है: C(n, r) गिनता है कि कौन से परीक्षण सफल हों, और pʳ qⁿ⁻ʳ ऐसे एक क्रम की प्रायिकता है। स्तंभ माध्य np के पास सबसे ऊँचे होते हैं।",
  "p.n":"परीक्षणों की संख्या n","p.p":"सफलता की प्रायिकता p","p.r":"सफलताएँ r","p.ev":"घटना",
  "ex.freethrow":"🏀 फ्री थ्रो में सफलताएँ","ex.bulbs":"💡 डिब्बे में खराब बल्ब","ex.seeds":"🌱 उगने वाले बीज","ex.mcq":"📝 बहुविकल्पी परीक्षा में अनुमान",
  "freethrow.s":"सफलता = बास्केट","bulbs.s":"सफलता = खराब बल्ब","seeds.s":"सफलता = बीज उगा","mcq.s":"सफलता = सही अनुमान",
  "v.ev":"घटना","v.P":"प्रायिकता",
  "t1.0":"P(X = {r}) = C({n}, {r}) × {p}^{r} × {q}^(n − r) = {P}, लगभग {pc}%।",
  "t1.1":"P(X ≥ {r}) में {r} से {n} तक के स्तंभ जुड़ते हैं: {P}, लगभग {pc}%।",
  "t1.2":"P(X ≤ {r}) में 0 से {r} तक के स्तंभ जुड़ते हैं: {P}, लगभग {pc}%।",
  "t2":"माध्य np = {mu} और σ = √(n·p·q) = {sd}: {n} परीक्षणों के अधिकांश दौर {lo} से {hi} सफलताएँ देते हैं। दाईं ओर का दौर बदलते देखिए।",
  "t3.freethrow":"पूछिए: p = {p} वाला खिलाड़ी {n} थ्रो करता है। ठीक {mu} बास्केट निश्चित क्यों नहीं, और बहुत संभावित भी क्यों नहीं?",
  "t3.bulbs":"पूछिए: कारखाना हर डिब्बे में अधिक से अधिक {r} खराब बल्ब का वादा करता है। p = {p} पर यह वादा कितनी बार टूटेगा?",
  "t3.seeds":"पूछिए: किसान कितने बीज बोए ताकि ऊँची प्रायिकता से कम से कम {r} उगें?",
  "t3.mcq":"पूछिए: {n} प्रश्नों और p = {p} के साथ अनुमान से {r} या अधिक सही होने की प्रायिकता कितनी है? क्या अनुमान लगाना अच्छी योजना है?",
  "t4.freethrow":"द्विपद के लिए चाहिए: परीक्षणों की निश्चित संख्या, दो परिणाम, हर बार वही p और स्वतंत्र परीक्षण। क्या खिलाड़ी का p हर थ्रो पर सचमुच वही है?",
  "t4.bulbs":"गुणवत्ता जाँच में इसका उपयोग होता है: यदि अपेक्षा से बहुत अधिक डिब्बों में खराबी हो, तो मशीन का p बढ़ गया है।",
  "t4.seeds":"बीज के पैकेट पर अंकुरण दर p छपी होती है; द्विपद मॉडल बताता है कि {n} बीजों से कितने पौधों की अपेक्षा करें।",
  "t4.mcq":"परीक्षा बोर्ड इससे देखते हैं कि केवल अनुमान कहाँ तक ले जाता है: माध्य केवल np = {mu} अंक है।",
  "q1":"बोर्ड पर: n = {n} परीक्षण, p = {p} ({s})। {e} ज्ञात कीजिए।",
  "q2":"एक परीक्षण में सफलता की प्रायिकता {p} है। {n} स्वतंत्र परीक्षणों में ठीक {k} सफलताओं की प्रायिकता ज्ञात कीजिए।",
  "q3":"X द्विपद है, n = {n} और p = {p}। माध्य और मानक विचलन ज्ञात कीजिए।",
  "q4":"{n} स्वतंत्र परीक्षणों में से हर एक {p} प्रायिकता से सफल होता है। कम से कम एक सफलता की प्रायिकता ज्ञात कीजिए।",
  "c.k":"k सफलताएँ","c.run":"एक दौर"
 },
 te:{
  "sw.lt":"0.0001 కంటే తక్కువ","sw.ifreethrow1":"ఒక క్రీడాకారిణి {pc} % ఫ్రీ త్రోలలో బాస్కెట్ వేస్తుంది, ఆమె వేసే త్రోలు: {n}.","sw.ifreethrowN":"ఒక క్రీడాకారిణి {pc} % ఫ్రీ త్రోలలో బాస్కెట్ వేస్తుంది, ఆమె వేసే త్రోలు: {n}.","sw.ibulbs1":"ఒక బల్బు చెడిపోయి ఉండే సంభావ్యత {pc} %. ఒక పెట్టెలోని బల్బులు: {n}.","sw.ibulbsN":"ఒక బల్బు చెడిపోయి ఉండే సంభావ్యత {pc} %. ఒక పెట్టెలోని బల్బులు: {n}.","sw.iseeds1":"ఒక విత్తనం మొలకెత్తే సంభావ్యత {pc} %. మనం నాటే విత్తనాలు: {n}.","sw.iseedsN":"ఒక విత్తనం మొలకెత్తే సంభావ్యత {pc} %. మనం నాటే విత్తనాలు: {n}.","sw.imcq1":"ఒక పరీక్షలోని ప్రశ్నలు: {n}; ఊహించి చెప్పిన జవాబు {pc} % సార్లు సరైనది.","sw.imcqN":"ఒక పరీక్షలోని ప్రశ్నలు: {n}; ఊహించి చెప్పిన జవాబు {pc} % సార్లు సరైనది.","sw.ask":"<b>{q}</b>: దీని సంభావ్యత ఎంత?","sw.e0":"సరిగ్గా {k} {w}","sw.e1":"కనీసం {k} {w}","sw.e2":"గరిష్ఠంగా {k} {w}","sw.wfreethrow1":"బాస్కెట్","sw.wfreethrowN":"బాస్కెట్లు","sw.wbulbs1":"చెడిన బల్బు","sw.wbulbsN":"చెడిన బల్బులు","sw.wseeds1":"మొలకెత్తే విత్తనం","sw.wseedsN":"మొలకెత్తే విత్తనాలు","sw.wmcq1":"సరైన ఊహ","sw.wmcqN":"సరైన ఊహలు","sw.rep1":"అదే అవును/కాదు ప్రయత్నం, ప్రతిసారీ అదే సంభావ్యతతో, {n} సార్లు చేస్తే అది <b>ద్విపద</b> పరిస్థితి. సరిగ్గా r 'అవును'ల సంభావ్యత = (క్రమాల సంఖ్య) × (ఒక క్రమం సంభావ్యత).","sw.repN":"అదే అవును/కాదు ప్రయత్నం, ప్రతిసారీ అదే సంభావ్యతతో, {n} సార్లు చేస్తే అది <b>ద్విపద</b> పరిస్థితి. సరిగ్గా r 'అవును'ల సంభావ్యత = (క్రమాల సంఖ్య) × (ఒక క్రమం సంభావ్యత).","sw.exB1":"సరిగ్గా {k}: C({n}, {k}) = {c} క్రమం, ఒక్కోదాని సంభావ్యత {p}{pk} × {q}{qk}. మొత్తం: <b>{P}</b> (సుమారు {pct} %).","sw.exBN":"సరిగ్గా {k}: C({n}, {k}) = {c} క్రమాలు, ఒక్కోదాని సంభావ్యత {p}{pk} × {q}{qk}. మొత్తం: <b>{P}</b> (సుమారు {pct} %).","sw.exP1":"సరిగ్గా {k}: C({n}, {k}) = {c} క్రమం, ఒక్కోదాని సంభావ్యత {p}{pk} × {q}{qk}. మొత్తం: {P} (సుమారు {pct} %).","sw.exPN":"సరిగ్గా {k}: C({n}, {k}) = {c} క్రమాలు, ఒక్కోదాని సంభావ్యత {p}{pk} × {q}{qk}. మొత్తం: {P} (సుమారు {pct} %).","sw.sumL":"\"కనీసం {k}\" అంటే {k} నుంచి {n} వరకు స్తంభాల మొత్తం: <b>{S}</b> (సుమారు {spct} %).","sw.sumM":"\"గరిష్ఠంగా {k}\" అంటే 0 నుంచి {k} వరకు స్తంభాల మొత్తం: <b>{S}</b> (సుమారు {spct} %).","sw.mean":"సగటున {n} × {p} = {mu} ఆశించండి. ప్రయత్నించండి: p ని జరిపి, ఎత్తైన స్తంభం ఆ సంఖ్య వైపు జారడం చూడండి.",
  "name":"ద్విపద విభాజనం (ⁿCᵣ pʳ qⁿ⁻ʳ)","fsub":"n స్వతంత్ర ప్రయత్నాలు, ప్రతి దానిలో విజయ సంభావ్యత p ఒకటే: X = విజయాల సంఖ్య",
  "idea":"ఒకే అవును/కాదు ప్రయత్నాన్ని n సార్లు స్వతంత్రంగా చేయండి, ప్రతిసారీ విజయ సంభావ్యత p. సరిగ్గా r విజయాల సంభావ్యత C(n, r) pʳ qⁿ⁻ʳ: C(n, r) ఏ ప్రయత్నాలు గెలుస్తాయో లెక్కిస్తుంది, pʳ qⁿ⁻ʳ అలాంటి ఒక క్రమం సంభావ్యత. స్తంభాలు సగటు np దగ్గర ఎత్తుగా ఉంటాయి.",
  "p.n":"ప్రయత్నాల సంఖ్య n","p.p":"విజయ సంభావ్యత p","p.r":"విజయాలు r","p.ev":"ఘటన",
  "ex.freethrow":"🏀 ఫ్రీ త్రో విజయాలు","ex.bulbs":"💡 పెట్టెలో లోపభూయిష్ట బల్బులు","ex.seeds":"🌱 మొలకెత్తే విత్తనాలు","ex.mcq":"📝 బహుళైచ్ఛిక పరీక్షలో ఊహ",
  "freethrow.s":"విజయం = బాస్కెట్","bulbs.s":"విజయం = లోపభూయిష్ట బల్బు","seeds.s":"విజయం = విత్తనం మొలకెత్తింది","mcq.s":"విజయం = సరైన ఊహ",
  "v.ev":"ఘటన","v.P":"సంభావ్యత",
  "t1.0":"P(X = {r}) = C({n}, {r}) × {p}^{r} × {q}^(n − r) = {P}, సుమారు {pc}%.",
  "t1.1":"P(X ≥ {r}) లో {r} నుండి {n} వరకు స్తంభాలు కలుస్తాయి: {P}, సుమారు {pc}%.",
  "t1.2":"P(X ≤ {r}) లో 0 నుండి {r} వరకు స్తంభాలు కలుస్తాయి: {P}, సుమారు {pc}%.",
  "t2":"సగటు np = {mu}, σ = √(n·p·q) = {sd}: {n} ప్రయత్నాల చాలా వరుసలు {lo} నుండి {hi} విజయాలు ఇస్తాయి. కుడి వైపు వరుస మారడం చూడండి.",
  "t3.freethrow":"అడగండి: p = {p} ఆటగాడు {n} త్రోలు వేస్తాడు. సరిగ్గా {mu} బాస్కెట్లు ఖచ్చితం ఎందుకు కాదు, చాలా సంభావ్యం కూడా ఎందుకు కాదు?",
  "t3.bulbs":"అడగండి: కర్మాగారం ప్రతి పెట్టెలో అత్యధికంగా {r} లోపభూయిష్ట బల్బులు అని హామీ ఇస్తుంది. p = {p} తో ఆ హామీ ఎంత తరచుగా తప్పుతుంది?",
  "t3.seeds":"అడగండి: ఎక్కువ సంభావ్యతతో కనీసం {r} మొలకెత్తాలంటే రైతు ఎన్ని విత్తనాలు నాటాలి?",
  "t3.mcq":"అడగండి: {n} ప్రశ్నలు, p = {p} తో ఊహించి {r} లేదా ఎక్కువ సరిగా రావడం ఎంత సంభావ్యం? ఊహించడం మంచి ప్రణాళికా?",
  "t4.freethrow":"ద్విపదకు కావాలి: స్థిర ప్రయత్నాల సంఖ్య, రెండు ఫలితాలు, ప్రతిసారీ అదే p, స్వతంత్ర ప్రయత్నాలు. ఆటగాడి p ప్రతి త్రోకు నిజంగా ఒకటేనా?",
  "t4.bulbs":"నాణ్యత తనిఖీలో దీన్ని వాడతారు: అంచనా కంటే చాలా ఎక్కువ పెట్టెల్లో లోపాలు ఉంటే యంత్రం p పెరిగింది.",
  "t4.seeds":"విత్తన ప్యాకెట్లపై మొలకెత్తే రేటు p ముద్రిస్తారు; ద్విపద నమూనా {n} విత్తనాల నుండి ఎన్ని మొక్కలు ఆశించాలో చెబుతుంది.",
  "t4.mcq":"పరీక్షా బోర్డులు ఊహ మాత్రమే ఎంత దూరం తీసుకెళ్తుందో దీనితో చూస్తాయి: సగటు కేవలం np = {mu} మార్కులు.",
  "q1":"బోర్డుపై: n = {n} ప్రయత్నాలు, p = {p} ({s}). {e} కనుగొనండి.",
  "q2":"ఒక ప్రయత్నంలో విజయ సంభావ్యత {p}. {n} స్వతంత్ర ప్రయత్నాలలో సరిగ్గా {k} విజయాల సంభావ్యత కనుగొనండి.",
  "q3":"X ద్విపద, n = {n}, p = {p}. సగటు, ప్రామాణిక విచలనం కనుగొనండి.",
  "q4":"{n} స్వతంత్ర ప్రయత్నాలలో ప్రతి ఒక్కటీ {p} సంభావ్యతతో విజయవంతమవుతుంది. కనీసం ఒక విజయం సంభావ్యత కనుగొనండి.",
  "c.k":"k విజయాలు","c.run":"ఒక వరుస"
 },
 ta:{
  "sw.lt":"0.0001 ஐ விடக் குறைவு","sw.ifreethrow1":"ஒரு வீராங்கனை {pc} % தடையற்ற வீச்சுகளில் கூடை போடுகிறார்; அவர் வீசும் வீச்சுகள்: {n}.","sw.ifreethrowN":"ஒரு வீராங்கனை {pc} % தடையற்ற வீச்சுகளில் கூடை போடுகிறார்; அவர் வீசும் வீச்சுகள்: {n}.","sw.ibulbs1":"ஒரு விளக்கு பழுதாக இருக்கும் நிகழ்தகவு {pc} %. ஒரு பெட்டியிலுள்ள விளக்குகள்: {n}.","sw.ibulbsN":"ஒரு விளக்கு பழுதாக இருக்கும் நிகழ்தகவு {pc} %. ஒரு பெட்டியிலுள்ள விளக்குகள்: {n}.","sw.iseeds1":"ஒரு விதை முளைக்கும் நிகழ்தகவு {pc} %. நாம் விதைக்கும் விதைகள்: {n}.","sw.iseedsN":"ஒரு விதை முளைக்கும் நிகழ்தகவு {pc} %. நாம் விதைக்கும் விதைகள்: {n}.","sw.imcq1":"ஒரு தேர்வின் கேள்விகள்: {n}; ஊகித்த விடை {pc} % முறை சரியாகிறது.","sw.imcqN":"ஒரு தேர்வின் கேள்விகள்: {n}; ஊகித்த விடை {pc} % முறை சரியாகிறது.","sw.ask":"<b>{q}</b>: இதன் நிகழ்தகவு என்ன?","sw.e0":"சரியாக {k} {w}","sw.e1":"குறைந்தது {k} {w}","sw.e2":"அதிகபட்சம் {k} {w}","sw.wfreethrow1":"கூடை","sw.wfreethrowN":"கூடைகள்","sw.wbulbs1":"பழுதான விளக்கு","sw.wbulbsN":"பழுதான விளக்குகள்","sw.wseeds1":"முளைக்கும் விதை","sw.wseedsN":"முளைக்கும் விதைகள்","sw.wmcq1":"சரியான ஊகம்","sw.wmcqN":"சரியான ஊகங்கள்","sw.rep1":"அதே ஆம்/இல்லை முயற்சி, ஒவ்வொரு முறையும் அதே நிகழ்தகவுடன், {n} முறை செய்யப்பட்டால் அது <b>ஈருறுப்பு</b> அமைப்பு. சரியாக r 'ஆம்' களின் நிகழ்தகவு = (வரிசைகளின் எண்ணிக்கை) × (ஒரு வரிசையின் நிகழ்தகவு).","sw.repN":"அதே ஆம்/இல்லை முயற்சி, ஒவ்வொரு முறையும் அதே நிகழ்தகவுடன், {n} முறை செய்யப்பட்டால் அது <b>ஈருறுப்பு</b> அமைப்பு. சரியாக r 'ஆம்' களின் நிகழ்தகவு = (வரிசைகளின் எண்ணிக்கை) × (ஒரு வரிசையின் நிகழ்தகவு).","sw.exB1":"சரியாக {k}: C({n}, {k}) = {c} வரிசை, ஒவ்வொன்றின் நிகழ்தகவு {p}{pk} × {q}{qk}. மொத்தம்: <b>{P}</b> (ஏறக்குறைய {pct} %).","sw.exBN":"சரியாக {k}: C({n}, {k}) = {c} வரிசைகள், ஒவ்வொன்றின் நிகழ்தகவு {p}{pk} × {q}{qk}. மொத்தம்: <b>{P}</b> (ஏறக்குறைய {pct} %).","sw.exP1":"சரியாக {k}: C({n}, {k}) = {c} வரிசை, ஒவ்வொன்றின் நிகழ்தகவு {p}{pk} × {q}{qk}. மொத்தம்: {P} (ஏறக்குறைய {pct} %).","sw.exPN":"சரியாக {k}: C({n}, {k}) = {c} வரிசைகள், ஒவ்வொன்றின் நிகழ்தகவு {p}{pk} × {q}{qk}. மொத்தம்: {P} (ஏறக்குறைய {pct} %).","sw.sumL":"\"குறைந்தது {k}\" என்பது {k} முதல் {n} வரையிலான பட்டைகளின் கூடுதல்: <b>{S}</b> (ஏறக்குறைய {spct} %).","sw.sumM":"\"அதிகபட்சம் {k}\" என்பது 0 முதல் {k} வரையிலான பட்டைகளின் கூடுதல்: <b>{S}</b> (ஏறக்குறைய {spct} %).","sw.mean":"சராசரியாக {n} × {p} = {mu} எதிர்பாருங்கள். முயன்று பாருங்கள்: p ஐ நகர்த்தி, மிக உயரமான பட்டை அந்த எண்ணை நோக்கி நகர்வதைப் பாருங்கள்.",
  "name":"ஈருறுப்புப் பரவல் (ⁿCᵣ pʳ qⁿ⁻ʳ)","fsub":"n சார்பற்ற முயற்சிகள், ஒவ்வொன்றிலும் வெற்றி நிகழ்தகவு p ஒன்றே: X = வெற்றிகளின் எண்ணிக்கை",
  "idea":"ஒரே ஆம்/இல்லை முயற்சியை n முறை சார்பின்றிச் செய்யுங்கள், ஒவ்வொரு முறையும் வெற்றி நிகழ்தகவு p. சரியாக r வெற்றிகளின் நிகழ்தகவு C(n, r) pʳ qⁿ⁻ʳ: C(n, r) எந்த முயற்சிகள் வெல்கின்றன என எண்ணுகிறது, pʳ qⁿ⁻ʳ அத்தகைய ஒரு வரிசையின் நிகழ்தகவு. பட்டைகள் சராசரி np அருகே உயர்ந்திருக்கும்.",
  "p.n":"முயற்சிகளின் எண்ணிக்கை n","p.p":"வெற்றி நிகழ்தகவு p","p.r":"வெற்றிகள் r","p.ev":"நிகழ்ச்சி",
  "ex.freethrow":"🏀 தடையில்லா எறிதல் வெற்றிகள்","ex.bulbs":"💡 பெட்டியில் குறைபாடுள்ள விளக்குகள்","ex.seeds":"🌱 முளைக்கும் விதைகள்","ex.mcq":"📝 பலவுள் தேர்வில் ஊகித்தல்",
  "freethrow.s":"வெற்றி = கூடை","bulbs.s":"வெற்றி = குறைபாடுள்ள விளக்கு","seeds.s":"வெற்றி = விதை முளைத்தது","mcq.s":"வெற்றி = சரியான ஊகம்",
  "v.ev":"நிகழ்ச்சி","v.P":"நிகழ்தகவு",
  "t1.0":"P(X = {r}) = C({n}, {r}) × {p}^{r} × {q}^(n − r) = {P}, ஏறக்குறைய {pc}%.",
  "t1.1":"P(X ≥ {r}) இல் {r} முதல் {n} வரையிலான பட்டைகள் கூடுகின்றன: {P}, ஏறக்குறைய {pc}%.",
  "t1.2":"P(X ≤ {r}) இல் 0 முதல் {r} வரையிலான பட்டைகள் கூடுகின்றன: {P}, ஏறக்குறைய {pc}%.",
  "t2":"சராசரி np = {mu}, σ = √(n·p·q) = {sd}: {n} முயற்சிகளின் பெரும்பாலான சுற்றுகள் {lo} முதல் {hi} வெற்றிகள் தரும். வலப்புறச் சுற்று மாறுவதைப் பாருங்கள்.",
  "t3.freethrow":"கேளுங்கள்: p = {p} வீரர் {n} முறை எறிகிறார். சரியாக {mu} கூடைகள் ஏன் உறுதியில்லை, அதிக வாய்ப்பும் இல்லை?",
  "t3.bulbs":"கேளுங்கள்: தொழிற்சாலை ஒவ்வொரு பெட்டியிலும் அதிகபட்சம் {r} குறைபாடுள்ள விளக்குகள் என உறுதியளிக்கிறது. p = {p} எனில் அந்த உறுதி எவ்வளவு அடிக்கடி மீறப்படும்?",
  "t3.seeds":"கேளுங்கள்: அதிக நிகழ்தகவுடன் குறைந்தது {r} முளைக்க விவசாயி எத்தனை விதைகள் விதைக்க வேண்டும்?",
  "t3.mcq":"கேளுங்கள்: {n} வினாக்கள், p = {p} உடன் ஊகித்து {r} அல்லது அதற்கு மேல் சரியாகும் நிகழ்தகவு என்ன? ஊகிப்பது நல்ல திட்டமா?",
  "t4.freethrow":"ஈருறுப்புக்குத் தேவை: நிலையான முயற்சி எண்ணிக்கை, இரு விளைவுகள், ஒவ்வொரு முறையும் அதே p, சார்பற்ற முயற்சிகள். வீரரின் p ஒவ்வொரு எறிதலிலும் உண்மையில் ஒன்றா?",
  "t4.bulbs":"தரச் சோதனையில் இது பயன்படுகிறது: எதிர்பார்த்ததை விட மிக அதிகப் பெட்டிகளில் குறைபாடு இருந்தால் இயந்திரத்தின் p கூடியுள்ளது.",
  "t4.seeds":"விதைப் பொட்டலங்களில் முளைப்பு வீதம் p அச்சிடப்படுகிறது; ஈருறுப்பு மாதிரி {n} விதைகளிலிருந்து எத்தனை செடிகள் எதிர்பார்க்கலாம் எனச் சொல்கிறது.",
  "t4.mcq":"தேர்வு வாரியங்கள் ஊகம் மட்டும் எவ்வளவு தூரம் கொண்டுசெல்லும் எனப் பார்க்கின்றன: சராசரி வெறும் np = {mu} மதிப்பெண்கள்.",
  "q1":"பலகையில்: n = {n} முயற்சிகள், p = {p} ({s}). {e} காண்க.",
  "q2":"ஒரு முயற்சியில் வெற்றி நிகழ்தகவு {p}. {n} சார்பற்ற முயற்சிகளில் சரியாக {k} வெற்றிகளின் நிகழ்தகவு காண்க.",
  "q3":"X ஈருறுப்பு, n = {n}, p = {p}. சராசரியும் திட்ட விலக்கமும் காண்க.",
  "q4":"{n} சார்பற்ற முயற்சிகளில் ஒவ்வொன்றும் {p} நிகழ்தகவுடன் வெல்கிறது. குறைந்தது ஒரு வெற்றியின் நிகழ்தகவு காண்க.",
  "c.k":"k வெற்றிகள்","c.run":"ஒரு சுற்று"
 },
 kn:{
  "sw.lt":"0.0001 ಕ್ಕಿಂತ ಕಡಿಮೆ","sw.ifreethrow1":"ಒಬ್ಬ ಆಟಗಾರ್ತಿ {pc} % ಫ್ರೀ ಥ್ರೋಗಳಲ್ಲಿ ಬುಟ್ಟಿ ಹಾಕುತ್ತಾಳೆ; ಅವಳು ಎಸೆಯುವ ಥ್ರೋಗಳು: {n}.","sw.ifreethrowN":"ಒಬ್ಬ ಆಟಗಾರ್ತಿ {pc} % ಫ್ರೀ ಥ್ರೋಗಳಲ್ಲಿ ಬುಟ್ಟಿ ಹಾಕುತ್ತಾಳೆ; ಅವಳು ಎಸೆಯುವ ಥ್ರೋಗಳು: {n}.","sw.ibulbs1":"ಒಂದು ಬಲ್ಬ್ ದೋಷಪೂರಿತವಾಗಿರುವ ಸಂಭವನೀಯತೆ {pc} %. ಒಂದು ಪೆಟ್ಟಿಗೆಯಲ್ಲಿನ ಬಲ್ಬ್‌ಗಳು: {n}.","sw.ibulbsN":"ಒಂದು ಬಲ್ಬ್ ದೋಷಪೂರಿತವಾಗಿರುವ ಸಂಭವನೀಯತೆ {pc} %. ಒಂದು ಪೆಟ್ಟಿಗೆಯಲ್ಲಿನ ಬಲ್ಬ್‌ಗಳು: {n}.","sw.iseeds1":"ಒಂದು ಬೀಜ ಮೊಳಕೆಯೊಡೆಯುವ ಸಂಭವನೀಯತೆ {pc} %. ನಾವು ನೆಡುವ ಬೀಜಗಳು: {n}.","sw.iseedsN":"ಒಂದು ಬೀಜ ಮೊಳಕೆಯೊಡೆಯುವ ಸಂಭವನೀಯತೆ {pc} %. ನಾವು ನೆಡುವ ಬೀಜಗಳು: {n}.","sw.imcq1":"ಒಂದು ಪರೀಕ್ಷೆಯ ಪ್ರಶ್ನೆಗಳು: {n}; ಊಹಿಸಿದ ಉತ್ತರ {pc} % ಬಾರಿ ಸರಿ.","sw.imcqN":"ಒಂದು ಪರೀಕ್ಷೆಯ ಪ್ರಶ್ನೆಗಳು: {n}; ಊಹಿಸಿದ ಉತ್ತರ {pc} % ಬಾರಿ ಸರಿ.","sw.ask":"<b>{q}</b>: ಇದರ ಸಂಭವನೀಯತೆ ಎಷ್ಟು?","sw.e0":"ನಿಖರವಾಗಿ {k} {w}","sw.e1":"ಕನಿಷ್ಠ {k} {w}","sw.e2":"ಗರಿಷ್ಠ {k} {w}","sw.wfreethrow1":"ಬುಟ್ಟಿ","sw.wfreethrowN":"ಬುಟ್ಟಿಗಳು","sw.wbulbs1":"ದೋಷಪೂರಿತ ಬಲ್ಬ್","sw.wbulbsN":"ದೋಷಪೂರಿತ ಬಲ್ಬ್‌ಗಳು","sw.wseeds1":"ಮೊಳಕೆಯೊಡೆಯುವ ಬೀಜ","sw.wseedsN":"ಮೊಳಕೆಯೊಡೆಯುವ ಬೀಜಗಳು","sw.wmcq1":"ಸರಿಯಾದ ಊಹೆ","sw.wmcqN":"ಸರಿಯಾದ ಊಹೆಗಳು","sw.rep1":"ಅದೇ ಹೌದು/ಇಲ್ಲ ಪ್ರಯತ್ನ, ಪ್ರತಿ ಬಾರಿ ಅದೇ ಸಂಭವನೀಯತೆಯೊಂದಿಗೆ, {n} ಬಾರಿ ಮಾಡಿದರೆ ಅದು <b>ದ್ವಿಪದ</b> ಸನ್ನಿವೇಶ. ನಿಖರವಾಗಿ r 'ಹೌದು'ಗಳ ಸಂಭವನೀಯತೆ = (ಕ್ರಮಗಳ ಸಂಖ್ಯೆ) × (ಒಂದು ಕ್ರಮದ ಸಂಭವನೀಯತೆ).","sw.repN":"ಅದೇ ಹೌದು/ಇಲ್ಲ ಪ್ರಯತ್ನ, ಪ್ರತಿ ಬಾರಿ ಅದೇ ಸಂಭವನೀಯತೆಯೊಂದಿಗೆ, {n} ಬಾರಿ ಮಾಡಿದರೆ ಅದು <b>ದ್ವಿಪದ</b> ಸನ್ನಿವೇಶ. ನಿಖರವಾಗಿ r 'ಹೌದು'ಗಳ ಸಂಭವನೀಯತೆ = (ಕ್ರಮಗಳ ಸಂಖ್ಯೆ) × (ಒಂದು ಕ್ರಮದ ಸಂಭವನೀಯತೆ).","sw.exB1":"ನಿಖರವಾಗಿ {k}: C({n}, {k}) = {c} ಕ್ರಮ, ಪ್ರತಿಯೊಂದರ ಸಂಭವನೀಯತೆ {p}{pk} × {q}{qk}. ಒಟ್ಟು: <b>{P}</b> (ಸುಮಾರು {pct} %).","sw.exBN":"ನಿಖರವಾಗಿ {k}: C({n}, {k}) = {c} ಕ್ರಮಗಳು, ಪ್ರತಿಯೊಂದರ ಸಂಭವನೀಯತೆ {p}{pk} × {q}{qk}. ಒಟ್ಟು: <b>{P}</b> (ಸುಮಾರು {pct} %).","sw.exP1":"ನಿಖರವಾಗಿ {k}: C({n}, {k}) = {c} ಕ್ರಮ, ಪ್ರತಿಯೊಂದರ ಸಂಭವನೀಯತೆ {p}{pk} × {q}{qk}. ಒಟ್ಟು: {P} (ಸುಮಾರು {pct} %).","sw.exPN":"ನಿಖರವಾಗಿ {k}: C({n}, {k}) = {c} ಕ್ರಮಗಳು, ಪ್ರತಿಯೊಂದರ ಸಂಭವನೀಯತೆ {p}{pk} × {q}{qk}. ಒಟ್ಟು: {P} (ಸುಮಾರು {pct} %).","sw.sumL":"\"ಕನಿಷ್ಠ {k}\" ಎಂದರೆ {k}–{n} ವ್ಯಾಪ್ತಿಯ ಕಂಬಗಳ ಮೊತ್ತ: <b>{S}</b> (ಸುಮಾರು {spct} %).","sw.sumM":"\"ಗರಿಷ್ಠ {k}\" ಎಂದರೆ 0–{k} ವ್ಯಾಪ್ತಿಯ ಕಂಬಗಳ ಮೊತ್ತ: <b>{S}</b> (ಸುಮಾರು {spct} %).","sw.mean":"ಸರಾಸರಿಯಾಗಿ {n} × {p} = {mu} ನಿರೀಕ್ಷಿಸಿ. ಪ್ರಯತ್ನಿಸಿ: p ಸರಿಸಿ, ಅತಿ ಎತ್ತರದ ಕಂಬ ಆ ಸಂಖ್ಯೆಯ ಕಡೆ ಜಾರುವುದನ್ನು ನೋಡಿ.",
  "name":"ದ್ವಿಪದ ವಿತರಣೆ (ⁿCᵣ pʳ qⁿ⁻ʳ)","fsub":"n ಸ್ವತಂತ್ರ ಪ್ರಯೋಗಗಳು, ಪ್ರತಿಯೊಂದರಲ್ಲೂ ಯಶಸ್ಸಿನ ಸಂಭವನೀಯತೆ p ಒಂದೇ: X = ಯಶಸ್ಸುಗಳ ಸಂಖ್ಯೆ",
  "idea":"ಒಂದೇ ಹೌದು/ಇಲ್ಲ ಪ್ರಯೋಗವನ್ನು n ಬಾರಿ ಸ್ವತಂತ್ರವಾಗಿ ಮಾಡಿ, ಪ್ರತಿ ಬಾರಿ ಯಶಸ್ಸಿನ ಸಂಭವನೀಯತೆ p. ನಿಖರವಾಗಿ r ಯಶಸ್ಸುಗಳ ಸಂಭವನೀಯತೆ C(n, r) pʳ qⁿ⁻ʳ: C(n, r) ಯಾವ ಪ್ರಯೋಗಗಳು ಯಶಸ್ವಿ ಎಂದು ಎಣಿಸುತ್ತದೆ, pʳ qⁿ⁻ʳ ಅಂತಹ ಒಂದು ಕ್ರಮದ ಸಂಭವನೀಯತೆ. ಕಂಬಗಳು ಸರಾಸರಿ np ಬಳಿ ಎತ್ತರವಾಗಿರುತ್ತವೆ.",
  "p.n":"ಪ್ರಯೋಗಗಳ ಸಂಖ್ಯೆ n","p.p":"ಯಶಸ್ಸಿನ ಸಂಭವನೀಯತೆ p","p.r":"ಯಶಸ್ಸುಗಳು r","p.ev":"ಘಟನೆ",
  "ex.freethrow":"🏀 ಫ್ರೀ ಥ್ರೋ ಯಶಸ್ಸುಗಳು","ex.bulbs":"💡 ಪೆಟ್ಟಿಗೆಯಲ್ಲಿ ದೋಷಯುಕ್ತ ಬಲ್ಬ್‌ಗಳು","ex.seeds":"🌱 ಮೊಳಕೆಯೊಡೆಯುವ ಬೀಜಗಳು","ex.mcq":"📝 ಬಹು ಆಯ್ಕೆ ಪರೀಕ್ಷೆಯಲ್ಲಿ ಊಹೆ",
  "freethrow.s":"ಯಶಸ್ಸು = ಬುಟ್ಟಿ","bulbs.s":"ಯಶಸ್ಸು = ದೋಷಯುಕ್ತ ಬಲ್ಬ್","seeds.s":"ಯಶಸ್ಸು = ಬೀಜ ಮೊಳೆಯಿತು","mcq.s":"ಯಶಸ್ಸು = ಸರಿಯಾದ ಊಹೆ",
  "v.ev":"ಘಟನೆ","v.P":"ಸಂಭವನೀಯತೆ",
  "t1.0":"P(X = {r}) = C({n}, {r}) × {p}^{r} × {q}^(n − r) = {P}, ಸುಮಾರು {pc}%.",
  "t1.1":"P(X ≥ {r}) ನಲ್ಲಿ {r} ಇಂದ {n} ವರೆಗಿನ ಕಂಬಗಳು ಕೂಡುತ್ತವೆ: {P}, ಸುಮಾರು {pc}%.",
  "t1.2":"P(X ≤ {r}) ನಲ್ಲಿ 0 ಇಂದ {r} ವರೆಗಿನ ಕಂಬಗಳು ಕೂಡುತ್ತವೆ: {P}, ಸುಮಾರು {pc}%.",
  "t2":"ಸರಾಸರಿ np = {mu}, σ = √(n·p·q) = {sd}: {n} ಪ್ರಯೋಗಗಳ ಹೆಚ್ಚಿನ ಸುತ್ತುಗಳು {lo} ಇಂದ {hi} ಯಶಸ್ಸು ಕೊಡುತ್ತವೆ. ಬಲಭಾಗದ ಸುತ್ತು ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.",
  "t3.freethrow":"ಕೇಳಿ: p = {p} ಆಟಗಾರ {n} ಬಾರಿ ಎಸೆಯುತ್ತಾನೆ. ನಿಖರವಾಗಿ {mu} ಬುಟ್ಟಿಗಳು ಖಚಿತವಲ್ಲ, ಹೆಚ್ಚು ಸಂಭವನೀಯವೂ ಅಲ್ಲ ಏಕೆ?",
  "t3.bulbs":"ಕೇಳಿ: ಕಾರ್ಖಾನೆ ಪ್ರತಿ ಪೆಟ್ಟಿಗೆಯಲ್ಲಿ ಗರಿಷ್ಠ {r} ದೋಷಯುಕ್ತ ಬಲ್ಬ್ ಎಂದು ಭರವಸೆ ನೀಡುತ್ತದೆ. p = {p} ಆದರೆ ಆ ಭರವಸೆ ಎಷ್ಟು ಬಾರಿ ಮುರಿಯುತ್ತದೆ?",
  "t3.seeds":"ಕೇಳಿ: ಹೆಚ್ಚಿನ ಸಂಭವನೀಯತೆಯಿಂದ ಕನಿಷ್ಠ {r} ಮೊಳೆಯಲು ರೈತ ಎಷ್ಟು ಬೀಜ ಬಿತ್ತಬೇಕು?",
  "t3.mcq":"ಕೇಳಿ: {n} ಪ್ರಶ್ನೆಗಳು, p = {p} ಇದ್ದಾಗ ಊಹಿಸಿ {r} ಅಥವಾ ಹೆಚ್ಚು ಸರಿಯಾಗುವ ಸಂಭವನೀಯತೆ ಎಷ್ಟು? ಊಹಿಸುವುದು ಒಳ್ಳೆಯ ಯೋಜನೆಯೇ?",
  "t4.freethrow":"ದ್ವಿಪದಕ್ಕೆ ಬೇಕು: ನಿಗದಿತ ಪ್ರಯೋಗಗಳ ಸಂಖ್ಯೆ, ಎರಡು ಫಲಿತಾಂಶ, ಪ್ರತಿ ಬಾರಿ ಅದೇ p, ಸ್ವತಂತ್ರ ಪ್ರಯೋಗಗಳು. ಆಟಗಾರನ p ಪ್ರತಿ ಎಸೆತಕ್ಕೂ ನಿಜವಾಗಿ ಒಂದೇಯೇ?",
  "t4.bulbs":"ಗುಣಮಟ್ಟ ಪರಿಶೀಲನೆಯಲ್ಲಿ ಇದನ್ನು ಬಳಸುತ್ತಾರೆ: ನಿರೀಕ್ಷೆಗಿಂತ ಬಹಳ ಹೆಚ್ಚು ಪೆಟ್ಟಿಗೆಗಳಲ್ಲಿ ದೋಷವಿದ್ದರೆ ಯಂತ್ರದ p ಹೆಚ್ಚಾಗಿದೆ.",
  "t4.seeds":"ಬೀಜದ ಪೊಟ್ಟಣಗಳಲ್ಲಿ ಮೊಳಕೆ ದರ p ಮುದ್ರಿಸಿರುತ್ತಾರೆ; ದ್ವಿಪದ ಮಾದರಿ {n} ಬೀಜಗಳಿಂದ ಎಷ್ಟು ಸಸಿಗಳನ್ನು ನಿರೀಕ್ಷಿಸಬಹುದು ಎಂದು ಹೇಳುತ್ತದೆ.",
  "t4.mcq":"ಪರೀಕ್ಷಾ ಮಂಡಳಿಗಳು ಕೇವಲ ಊಹೆ ಎಷ್ಟು ದೂರ ಒಯ್ಯುತ್ತದೆ ಎಂದು ನೋಡುತ್ತವೆ: ಸರಾಸರಿ ಕೇವಲ np = {mu} ಅಂಕಗಳು.",
  "q1":"ಫಲಕದಲ್ಲಿ: n = {n} ಪ್ರಯೋಗಗಳು, p = {p} ({s}). {e} ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"ಒಂದು ಪ್ರಯೋಗದಲ್ಲಿ ಯಶಸ್ಸಿನ ಸಂಭವನೀಯತೆ {p}. {n} ಸ್ವತಂತ್ರ ಪ್ರಯೋಗಗಳಲ್ಲಿ ನಿಖರವಾಗಿ {k} ಯಶಸ್ಸುಗಳ ಸಂಭವನೀಯತೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"X ದ್ವಿಪದ, n = {n}, p = {p}. ಸರಾಸರಿ ಮತ್ತು ಪ್ರಮಾಣಿತ ವಿಚಲನೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"{n} ಸ್ವತಂತ್ರ ಪ್ರಯೋಗಗಳಲ್ಲಿ ಪ್ರತಿಯೊಂದೂ {p} ಸಂಭವನೀಯತೆಯಿಂದ ಯಶಸ್ವಿಯಾಗುತ್ತದೆ. ಕನಿಷ್ಠ ಒಂದು ಯಶಸ್ಸಿನ ಸಂಭವನೀಯತೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "c.k":"k ಯಶಸ್ಸುಗಳು","c.run":"ಒಂದು ಸುತ್ತು"
 }
},
// words a teacher may type: law = the topic, ex.<id> = each example; bdw = route boost; the other groups are read by parse()
// ew exactly · gw at least · lw at most · tw trial words after n · of "out of" words before n · ow "options" words after a number (p = 1/that)
kw:{
  en:{law:["binomial distribution","binomial probability","bernoulli trial","independent trials","probability of success"],
    ex:{freethrow:["free throw","free-throw","shooter","basket"],bulbs:["bulbs","defective bulb"],seeds:["seed packet","seeds sown","seeds come up"],mcq:["multiple-choice","multiple choice","guessing"]},
    param:{n:["trials"],p:["probability"]},
    bdw:["binomial distribution","binomial probability","bernoulli trial","independent trials"],
    ew:["exactly"],gw:["at least","or more"],lw:["at most","or fewer","no more than"],
    tw:["shots","throws","bulbs","seeds","questions","trials","times","attempts"],of:["out of","of"],ow:["options","choices"]},
  es:{law:["distribución binomial","probabilidad binomial","ensayos independientes","probabilidad de éxito"],
    ex:{freethrow:["tiros libres","tiro libre","canasta"],bulbs:["bombillas","bombilla defectuosa"],seeds:["semillas","sobre de semillas"],mcq:["tipo test","opción múltiple","adivinar"]},
    param:{n:["ensayos"],p:["probabilidad"]},
    bdw:["distribución binomial","probabilidad binomial","ensayos independientes"],
    ew:["exactamente"],gw:["al menos","o más"],lw:["a lo sumo","como mucho","o menos"],
    tw:["tiros","lanzamientos","bombillas","semillas","preguntas","ensayos","veces"],of:["de"],ow:["opciones"]},
  hi:{law:["द्विपद बंटन","द्विपद प्रायिकता","बर्नूली परीक्षण","स्वतंत्र परीक्षण","सफलता की प्रायिकता"],
    ex:{freethrow:["फ्री थ्रो","बास्केट"],bulbs:["बल्ब"],seeds:["बीज"],mcq:["बहुविकल्पी","अनुमान"]},
    param:{n:["परीक्षण"],p:["प्रायिकता"]},
    bdw:["द्विपद बंटन","द्विपद प्रायिकता","बर्नूली परीक्षण"],
    ew:["ठीक"],gw:["कम से कम"],lw:["अधिक से अधिक","अधिकतम"],
    tw:["थ्रो","बल्ब","बीज","प्रश्न","परीक्षण","बार"],of:["में से"],ow:["विकल्प"]},
  te:{law:["ద్విపద విభాజన","ద్విపద సంభావ్యత","బెర్నౌలీ ప్రయత్నా","స్వతంత్ర ప్రయత్నా","విజయ సంభావ్యత"],
    ex:{freethrow:["ఫ్రీ త్రో","బాస్కెట్"],bulbs:["బల్బు","లోపభూయిష్ట"],seeds:["విత్తన"],mcq:["బహుళైచ్ఛిక","ఊహ"]},
    param:{n:["ప్రయత్నాలు"],p:["సంభావ్యత"]},
    bdw:["ద్విపద విభాజన","ద్విపద సంభావ్యత","బెర్నౌలీ ప్రయత్నా"],
    ew:["సరిగ్గా"],gw:["కనీసం"],lw:["అత్యధికంగా","గరిష్ఠంగా"],
    tw:["త్రో","బల్బు","విత్తన","ప్రశ్న","ప్రయత్నా","సార్లు"],of:["లో"],ow:["ఐచ్ఛికా","ఎంపికలు"]},
  ta:{law:["ஈருறுப்புப் பரவல்","ஈருறுப்பு நிகழ்தகவு","பெர்னௌலி சோதனை","சார்பற்ற முயற்சி","வெற்றி நிகழ்தகவு"],
    ex:{freethrow:["தடையில்லா எறிதல்","கூடைப்பந்து"],bulbs:["விளக்குகள்","குறைபாடுள்ள"],seeds:["விதை"],mcq:["பலவுள் தேர்வு","வினாக்கள்","ஊகி"]},
    param:{n:["முயற்சிகள்"],p:["நிகழ்தகவு"]},
    bdw:["ஈருறுப்புப் பரவல்","ஈருறுப்பு நிகழ்தகவு","பெர்னௌலி சோதனை"],
    ew:["சரியாக"],gw:["குறைந்தது"],lw:["அதிகபட்சம்"],
    tw:["எறிதல்","விளக்கு","விதை","வினா","முயற்சி","முறை"],of:["இல்"],ow:["தேர்வுகள்","விருப்ப"]},
  kn:{law:["ದ್ವಿಪದ ವಿತರಣೆ","ದ್ವಿಪದ ಸಂಭವನೀಯತೆ","ಬರ್ನೌಲಿ ಪ್ರಯೋಗ","ಸ್ವತಂತ್ರ ಪ್ರಯೋಗ","ಯಶಸ್ಸಿನ ಸಂಭವನೀಯತೆ"],
    ex:{freethrow:["ಫ್ರೀ ಥ್ರೋ","ಬುಟ್ಟಿ"],bulbs:["ಬಲ್ಬ್","ದೋಷಯುಕ್ತ"],seeds:["ಬೀಜ"],mcq:["ಬಹು ಆಯ್ಕೆ","ಊಹೆ"]},
    param:{n:["ಪ್ರಯೋಗಗಳು"],p:["ಸಂಭವನೀಯತೆ"]},
    bdw:["ದ್ವಿಪದ ವಿತರಣೆ","ದ್ವಿಪದ ಸಂಭವನೀಯತೆ","ಬರ್ನೌಲಿ ಪ್ರಯೋಗ"],
    ew:["ನಿಖರವಾಗಿ"],gw:["ಕನಿಷ್ಠ"],lw:["ಗರಿಷ್ಠ"],
    tw:["ಎಸೆತ","ಬಲ್ಬ್","ಬೀಜ","ಪ್ರಶ್ನೆ","ಪ್ರಯೋಗ","ಬಾರಿ"],of:["ರಲ್ಲಿ"],ow:["ಆಯ್ಕೆಗಳು"]}
}
});
})(window.TB);
