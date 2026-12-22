// Arithmetic Progressions — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='ap', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const sub=n=>String(n).replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[d]);
const withU=(v,u)=>fmt(v)+(u?' '+u:'');
const fd=d=>d<0?'('+fmt(d)+')':fmt(d); // a negative d in brackets: 9 × (-1)
TB.topic({
id:ID, subj:'math', ord:5, short:"aₙ = a + (n − 1)d",
hint:[],
route:[{re:'\\d+\\s*(?:st|nd|rd|th)\\b|\\d+\\s*(?:वें|वाँ|वां|वीं)|\\d+వ |\\d+-?வது|\\d+ನೇ',kw:'apw',s:3}],
formula:'aₙ = a + (n − 1)d',
params:{ a:{l:'p.a',u:'',min:-100,max:2000,step:1}, d:{l:'p.d',u:'',min:-50,max:500,step:0.5}, n:{l:'p.n',u:'',min:1,max:60,step:1} },
examples:[
  {id:'seats',set:{a:20,d:2,n:15}},
  {id:'save',set:{a:50,d:10,n:12}},
  {id:'logs',set:{a:20,d:-1,n:10}},
  {id:'taxi',set:{a:50,d:12,n:10}}
],
calc(p){ const n=Math.max(1,Math.round(p.n)), an=p.a+(n-1)*p.d, S=n/2*(p.a+an);
  const terms=[]; for(let i=0;i<Math.min(n,5);i++) terms.push(fmt(p.a+i*p.d));
  return {n,an,S,mid:(p.a+an)/2,x25:p.a+24*p.d,list:terms.join(', ')+(n>5?', …':'')}; },
vals(p,r,ex){ const u=exT(this,ex,'u');
  const o=[[exT(this,ex,'la')+' a',withU(p.a,u)],[exT(this,ex,'ld')+' d',(p.d>0?'+':'')+fmt(p.d)],[exT(this,ex,'ln')+' n',fmt(r.n)],[tx('v.list'),r.list],[tx('v.an')+' = a + (n − 1)d',withU(r.an,u)]];
  if(ex.id!=='taxi') o.push([tx('v.S')+' = n/2 × (a + aₙ)',withU(r.S,u)]); return o; },
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const out=[], S=(k,v)=>tx('sw.'+k,v), f=v=>String(fmt(v)).replace(/-/g,'−'), N=v=>+String(fmt(v)).replace(/,/g,''), eq=(x,res)=>Math.abs(x-N(res))<1e-9*Math.max(1,Math.abs(x))?'=':'≈';
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const br=v=>v<0?'('+f(v)+')':f(v), a=f(p.a), d=f(p.d), n=r.n, dd=p.d<0?'('+d+')':d, an=f(r.an), lst=r.list.replace(/-/g,'−');
  out.push(S(ex.id+(n===1&&ex.id!=='taxi'?'1':''),{a,d,n}));
  out.push(S('ap',{lst})+(p.d===0?' '+S('ap0'):''));
  out.push(n===1?S('t1',{a}):S(n===2?'step1':'steps',{n,m:n-1,d,a,dd,eq:eq(N(p.a)+(n-1)*N(p.d),r.an),an}));
  if(ex.id==='taxi') out.push(S('taxiEnd',{an,n}));
  else if(n===1) out.push(S('tot1',{a}));
  else { const pl=f(p.a+r.an);
    out.push(S('tot_'+ex.id,{a,bl:br(r.an),pl,n,bs:br(p.a+r.an),eq:eq(n/2*N(p.a+r.an),r.S),S:f(r.S)})); }
  if(Math.min(p.a,r.an)<0&&ex.id!=='taxi') out.push(S(ex.id==='save'?'negSave':'negRow',{n}));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const a=fmt(p.a), an=fmt(r.an);
  const t3=tx('t3.'+ex.id,{n:r.n,a,an,S:fmt(r.S),p:fmt(p.a+r.an),m:fmt(r.mid)});
  const t4=tx('t4.'+ex.id,{x:fmt(r.x25),c:fmt(p.a-p.d)});
  const t5=tx('t5',{a,d:fd(p.d),c:fd(p.a-p.d),dd:fmt(p.d)});
  return [tx('t1',{list:r.list,d:fmt(p.d)}),tx('t2',{n:r.n,a,n1:r.n-1,d:fd(p.d),an}),t3,t4,t5,tx('t6')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H,THEME.sky,THEME.sky);
  const n=r.n, ph=t>=999?1:(t%9)/9, shown=clamp(Math.floor(ph/0.7*n)+1,1,n), T=i=>p.a+i*p.d, ti=exT(this,ex,'ti');
  const big=Math.max(Math.abs(p.a),Math.abs(r.an),1e-9);
  c.save();
  if(ex.id==='seats'||ex.id==='logs'){
    const base=478, cx=330, rh=Math.min(34,330/n), sc=500/big; let items=0; for(let i=0;i<shown;i++) items+=Math.abs(Math.round(T(i)));
    const each=items<=1500;
    c.fillStyle=ex.id==='seats'?'#5b6b7d':'#7a8f4e'; c.fillRect(60,base,540,8);
    for(let i=0;i<shown;i++){ const v=T(i), w=Math.abs(v)*sc, y=base-(i+1)*rh, cnt=Math.abs(Math.round(v)), neg=v<0;
      if(ex.id==='seats'){ c.fillStyle='rgba(120,130,150,0.35)'; c.fillRect(cx-w/2-4,y+rh*0.55,w+8,rh*0.45); }
      if(each&&cnt>0&&!neg){ const s=w/cnt;
        for(let j=0;j<cnt;j++){ const x=cx-w/2+(j+0.5)*s;
          if(ex.id==='seats'){ c.fillStyle=(i%2)?'#e53935':'#1e88e5'; c.fillRect(x-s*0.4,y+rh*0.15,s*0.8,rh*0.7); }
          else { const rad=Math.min(s,rh)*0.45; c.fillStyle='#b07a43'; c.beginPath(); c.arc(x,y+rh/2,rad,0,7); c.fill(); c.strokeStyle='#e7c38f'; c.lineWidth=Math.max(1,rad*0.25); c.beginPath(); c.arc(x,y+rh/2,rad*0.5,0,7); c.stroke(); } } }
      else { c.fillStyle=neg?THEME.force:(ex.id==='seats'?'#1e88e5':'#b07a43'); c.globalAlpha=neg?0.5:1; c.fillRect(cx-w/2,y+rh*0.12,w,rh*0.76); c.globalAlpha=1; } }
    const w0=Math.abs(p.a)*sc, k=shown-1, wk=Math.abs(T(k))*sc;
    label(c,`${ti} 1: ${fmt(p.a)}`,cx+w0/2+12,base-rh/2,THEME.vel,15,'left');
    if(k>0) label(c,`${ti} ${k+1}: ${fmt(T(k))}`,cx-wk/2-12,base-(k+0.5)*rh,THEME.gold,16,'right');
    if(k>0) label(c,(p.d>=0?'+':'')+fmt(p.d),cx+wk/2+12,base-(k+0.5)*rh,THEME.force,14,'left');
  } else {
    const gx=150, gw=450, top=165, bot=470, lo=Math.min(0,p.a,r.an), hi=Math.max(0,p.a,r.an), Y=v=>bot-(v-lo)/((hi-lo)||1)*(bot-top), cw=gw/n, bw=Math.max(2,cw*0.72);
    c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(gx-6,Y(0)); c.lineTo(gx+gw+6,Y(0)); c.stroke();
    for(let i=0;i<shown;i++){ const v=T(i), x=gx+i*cw+(cw-bw)/2, y0=Y(0), y1=Y(v);
      if(ex.id==='save'){ c.fillStyle=v<0?THEME.force:'#f2c14e'; c.fillRect(x,Math.min(y0,y1),bw,Math.abs(y1-y0)); c.strokeStyle='#b8860b'; c.lineWidth=1; for(let yy=Math.min(y0,y1)+6;yy<Math.max(y0,y1);yy+=7){ c.beginPath(); c.moveTo(x,yy); c.lineTo(x+bw,yy); c.stroke(); } }
      else { c.fillStyle=v<0?THEME.force:'#ffd23f'; c.fillRect(x,Math.min(y0,y1),bw,Math.abs(y1-y0)); c.fillStyle='#222'; c.fillRect(x,Math.min(y0,y1),bw,Math.min(6,Math.abs(y1-y0))); } }
    const k=shown-1, vk=T(k), xk=gx+k*cw+cw/2;
    if(ex.id==='taxi'){ const carX=gx+(k+0.5)*cw, cy=Math.min(Y(0)+24,505); c.fillStyle='#ffcc00'; rr(c,carX-22,cy-12,44,16,5); c.fill(); c.fillRect(carX-12,cy-20,24,9); c.fillStyle='#222'; c.beginPath(); c.arc(carX-12,cy+5,5,0,7); c.arc(carX+12,cy+5,5,0,7); c.fill(); }
    label(c,`${ti} 1: ${fmt(p.a)}`,gx-10,Y(p.a),THEME.vel,15,'right');
    if(k>0) label(c,`${ti} ${k+1}: ${fmt(vk)}`,xk,Math.max(Math.min(Y(vk),Y(0))-20,top-14),THEME.gold,16);
  }
  const L=[`a₁ = ${fmt(p.a)},  aₙ = aₙ₋₁ ${p.d<0?'−':'+'} ${fmt(Math.abs(p.d))}`,`aₙ = a + (n − 1)d`,`a${sub(n)} = ${fmt(p.a)} + ${n-1} × ${fd(p.d)} = ${fmt(r.an)}`];
  if(ex.id!=='taxi') L.push(`Sₙ = n/2 × (a + aₙ)`,`S${sub(n)} = ${n}/2 × (${fmt(p.a)} + ${fmt(r.an)}) = ${fmt(r.S)}`);
  readout(c,L,W-340,24);
  c.restore();
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{a:fmt(p.a),d:fmt(p.d),n:r.n}),steps:[`a${sub(r.n)} = a + (n − 1)d = ${fmt(p.a)} + ${r.n-1} × ${fd(p.d)} = ${fmt(r.an)}`,`S${sub(r.n)} = n/2 × (a + aₙ) = ${r.n}/2 × (${fmt(p.a)} + ${fmt(r.an)}) = ${fmt(r.S)}`],ans:`a${sub(r.n)} = ${fmt(r.an)}, S${sub(r.n)} = ${fmt(r.S)}`};
  const a2=pick([3,5,7]), d2=pick([3,4,6]), k2=pick([10,15,20,25]);
  const q2={q:tx('q2',{k:k2,t1:a2,t2:a2+d2,t3:a2+2*d2}),steps:[`d = ${a2+d2} − ${a2} = ${d2}`,`a${sub(k2)} = ${a2} + ${k2-1} × ${d2} = ${a2+(k2-1)*d2}`],ans:`a${sub(k2)} = ${a2+(k2-1)*d2}`};
  const r3=pick([10,20,25]), a3=pick([15,20,24]), d3=pick([1,2,3]), l3=a3+(r3-1)*d3;
  const q3={q:tx('q3',{r:r3,a:a3,d:d3}),steps:[tx('s3a',{a:a3,r1:r3-1,d:d3,l:l3}),`S = ${r3}/2 × (${a3} + ${l3}) = ${r3*(a3+l3)/2}`],ans:`${r3*(a3+l3)/2}`};
  const a4=pick([5,7,11]), d4=pick([4,6]), k4=pick([12,16,20]), v4=a4+(k4-1)*d4;
  const q4={q:tx('q4',{t1:a4,t2:a4+d4,t3:a4+2*d4,v:v4}),steps:[`${a4} + (n − 1) × ${d4} = ${v4}`,`(n − 1) × ${d4} = ${v4-a4}`,`n − 1 = ${k4-1} → n = ${k4}`],ans:tx('a4',{k:k4})};
  // recursive ↔ explicit rules (sequences as functions on the whole numbers)
  const a5=pick([4,7,12,15]), d5=pick([3,5,-2,6]), k5=pick([6,8,10]), c5=a5-d5;
  const q5={q:tx('q5',{a:a5,d:d5<0?'− '+Math.abs(d5):'+ '+d5,k:k5}),steps:[tx('s5a',{t:[0,1,2,3].map(i=>a5+i*d5).join(', ')}),`aₙ = ${a5} + (n − 1) × ${fd(d5)} = ${fmt(d5)}n ${c5<0?'−':'+'} ${Math.abs(c5)}`,`a${sub(k5)} = ${fmt(d5)} × ${k5} ${c5<0?'−':'+'} ${Math.abs(c5)} = ${a5+(k5-1)*d5}`],ans:`aₙ = ${fmt(d5)}n ${c5<0?'−':'+'} ${Math.abs(c5)};  a${sub(k5)} = ${a5+(k5-1)*d5}`};
  const m6=pick([2,3,4,5,7]), b6=pick([1,3,5,-1,-2]), f6=m6+b6;
  const q6={q:tx('q6',{e:`aₙ = ${m6}n ${b6<0?'−':'+'} ${Math.abs(b6)}`}),steps:[`a₁ = ${m6} × 1 ${b6<0?'−':'+'} ${Math.abs(b6)} = ${f6}`,tx('s6a',{d:m6})],ans:`a₁ = ${f6},  aₙ = aₙ₋₁ + ${m6}`};
  return [cur,q2,q3,q4,q5,q6]; },
parse(q,nums,setP,x){ const K=x.KW, low=x.raw.toLowerCase(), got={};
  let s=low.replace(/[,;:]/g,'|'); (K.split||[]).forEach(w=>{ s=s.split(' '+w+' ').join(' '+'|'.repeat(w.length)+' '); });
  const clause=at=>{ const a=s.lastIndexOf('|',at)+1, e=s.indexOf('|',at); return low.slice(a,e<0?low.length:e); };
  const pre=at=>low.slice(s.lastIndexOf('|',at)+1,at);
  const set=(n,k,v,txt)=>{ n.kind='used'; if(got[k]) return; setP(k,v,txt); got[k]=1; };
  // a count read as a unit ("4 más" looks like "4 m") is still just a number here
  // English ordinals ("the 10th km"): the shared number reader sees only "1" in "10th", so they are read here
  for(const m of low.matchAll(/(\d+)\s*(?:st|nd|rd|th)\b/g)){ const own=nums.filter(n=>n.at>=m.index&&n.at<m.index+m[0].length); own.forEach(n=>n.kind='used'); if(+m[1]>1&&!got.n){ setP('n',+m[1]); got.n=1; } }
  nums.forEach(n=>{ if(n.kind==='used') return; const cl=clause(n.at), aft=low.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,''), p0=pre(n.at).trim();
    if(n.v>1&&(K.ord||[]).some(w=>aft.startsWith(w))){ set(n,'n',n.v); return; }      // 10वें, 10వ, 10-வது, 10ನೇ
    if(n.v===1&&(K.idx||[]).some(w=>p0.endsWith(w))){ n.kind='used'; return; }       // "week 1", "row 1": which term, not a value
    if(x.has(cl,K.dw)){ set(n,'d',x.has(cl,K.neg)?-Math.abs(n.v):n.v); return; }
    if(x.has(cl,K.first)){ set(n,'a',n.v); return; }
    if(x.has(cl,K.nw)){ set(n,'n',n.v); return; }
  }); },
// prompts that must route here: [language, prompt, example id, expected slider values] (run in order by teachtopic.js)
tests:[
  ["en","stadium: 20 seats in the first row, 2 more in each row, 15 rows","seats",{"a":20,"d":2,"n":15}],
  ["en","save 50 in week 1, 10 more each week, total after 12 weeks","save",{"a":50,"d":10,"n":12}],
  ["en","pile of logs: 20 in the bottom row, 1 less in each row above, 10 rows","logs",{"a":20,"d":-1,"n":10}],
  ["en","taxi meter: 50 for the first km, 12 for each additional km, fare for the 10th km","taxi",{"a":50,"d":12,"n":10}],
  ["es","estadio: 30 asientos en la primera fila, 4 más en cada fila, 20 filas","seats",{"a":30,"d":4,"n":20}],
  ["es","pila de troncos: 15 en la fila de abajo, 1 menos en cada fila, 8 filas","logs",{"a":15,"d":-1,"n":8}],
  ["hi","स्टेडियम: पहली पंक्ति में 20 सीटें, हर पंक्ति में 2 अधिक, 15 पंक्तियाँ","seats",{"a":20,"d":2,"n":15}],
  ["hi","टैक्सी: पहले किमी के 50, हर अतिरिक्त किमी के 12, 10वें किमी का किराया","taxi",{"a":50,"d":12,"n":10}],
  ["te","పొదుపు: మొదటి వారం 50, ప్రతి వారం 10 ఎక్కువ, 12 వారాలు","save",{"a":50,"d":10,"n":12}],
  ["te","స్టేడియం: మొదటి వరుసలో 24 సీట్లు, ప్రతి వరుసకు 3 ఎక్కువ, 10 వరుసలు","seats",{"a":24,"d":3,"n":10}],
  ["ta","மரக்கட்டை அடுக்கு: அடி வரிசையில் 20, ஒவ்வொரு வரிசைக்கும் 1 குறைவு, 10 வரிசைகள்","logs",{"a":20,"d":-1,"n":10}],
  ["ta","சேமிப்பு: முதல் வாரம் 40, ஒவ்வொரு வாரமும் 5 கூடுதலாக, 10 வாரங்கள்","save",{"a":40,"d":5,"n":10}],
  ["kn","ಟ್ಯಾಕ್ಸಿ: ಮೊದಲ ಕಿ.ಮೀ.ಗೆ 50, ಪ್ರತಿ ಹೆಚ್ಚುವರಿ ಕಿ.ಮೀ.ಗೆ 12, 10ನೇ ಕಿ.ಮೀ","taxi",{"a":50,"d":12,"n":10}],
  ["kn","ಕ್ರೀಡಾಂಗಣ: ಮೊದಲ ಸಾಲಿನಲ್ಲಿ 25 ಆಸನಗಳು, ಪ್ರತಿ ಸಾಲಿಗೆ 3 ಹೆಚ್ಚು, 12 ಸಾಲುಗಳು","seats",{"a":25,"d":3,"n":12}]
],
// every string, by language; keys are written without the "ap." prefix
i18n:{
 en:{
  "sw.seats":"Row 1 of a stadium has {a} seats, and each row behind has {d} more. There are {n} rows.","sw.seats1":"Row 1 of a stadium has {a} seats, and each row behind has {d} more. There is 1 row.","sw.save":"You save {a} in week 1, then {d} more each week than the week before, for {n} weeks.","sw.save1":"You save {a} in week 1, then {d} more each week than the week before, for 1 week.","sw.logs":"A pile of logs has {a} in the bottom row, and each row up changes by {d} (minus means fewer). There are {n} rows.","sw.logs1":"A pile of logs has {a} in the bottom row, and each row up changes by {d} (minus means fewer). There is 1 row.","sw.taxi":"A taxi meter shows {a} for the first km and adds {d} for each extra km. The trip is {n} km.","sw.ap":"Adding the <b>same number</b> each step makes an <b>arithmetic progression</b> (a number pattern with equal steps): {lst}.","sw.ap0":"Here the step is 0, so every term is the same.","sw.t1":"Term 1 is just the start: <b>{a}</b>.","sw.steps":"To reach term {n} you take {m} steps of {d}: {a} + {m} × {dd} {eq} <b>{an}</b>.","sw.step1":"To reach term {n} you take {m} step of {d}: {a} + {m} × {dd} {eq} <b>{an}</b>.","sw.taxiEnd":"So the meter shows <b>{an}</b> after {n} km. Here we need one reading, not a total: adding all the readings would mean nothing.","sw.tot1":"With only 1 term, the total is just <b>{a}</b>.","sw.tot_seats":"Total: pair the first with the last ({a} + {bl} = {pl}). {n} terms make {n} ÷ 2 pairs, so {n} ÷ 2 × {bs} {eq} <b>{S}</b> seats.","sw.tot_save":"Total: pair the first with the last ({a} + {bl} = {pl}). {n} terms make {n} ÷ 2 pairs, so {n} ÷ 2 × {bs} {eq} <b>{S}</b> saved.","sw.tot_logs":"Total: pair the first with the last ({a} + {bl} = {pl}). {n} terms make {n} ÷ 2 pairs, so {n} ÷ 2 × {bs} {eq} <b>{S}</b> logs.","sw.negRow":"A negative row is impossible, so the real pattern cannot have {n} rows like this.","sw.negSave":"A negative saving is impossible, so the real plan cannot have {n} weeks like this.","sw.try":"Try it: change the difference d and watch the bars grow by the same step each time (a minus d makes them shrink).",
  "t5":"Two ways to write the rule. Recursive: a₁ = {a}, aₙ = aₙ₋₁ + {d} (each term from the one before). Explicit: aₙ = {a} + (n − 1) × {d} = {dd}n + {c} (any term straight away).",
  "t6":"A sequence is a function whose inputs are the term numbers 1, 2, 3, …: plot the points (n, aₙ) and an A.P. lies on a straight line with slope d. The recursive rule works step by step; the explicit rule jumps straight to term 100.",
  "q5":"A sequence is defined recursively: a₁ = {a}, aₙ = aₙ₋₁ {d}. Write its explicit rule and find term number {k}.",
  "s5a":"First terms: {t}, … The difference is the same each time, so it is an A.P.",
  "q6":"Write a recursive rule for the sequence {e} (n = 1, 2, 3, …).",
  "s6a":"Each term is {d} more than the one before, so the common difference is {d}.",
  "name":"Arithmetic Progressions",
  "fsub":"Sₙ = n/2 × (2a + (n − 1)d) = n/2 × (first + last term);  d = common difference",
  "idea":"In an A.P. each term is the one before plus the same fixed number d.",
  "p.a":"a: first term","p.d":"d: common difference","p.n":"n: number of terms",
  "ex.seats":"🏟️ Stadium seat rows","ex.save":"🐷 Saving more each week","ex.logs":"🪵 Stack of logs","ex.taxi":"🚕 Taxi meter",
  "seats.la":"seats in row 1","seats.ld":"extra seats each row","seats.ln":"rows","seats.u":"seats","seats.ti":"row",
  "save.la":"saved in week 1","save.ld":"extra each week","save.ln":"weeks","save.u":"","save.ti":"week",
  "logs.la":"logs in the bottom row","logs.ld":"change each row up","logs.ln":"rows","logs.u":"logs","logs.ti":"row",
  "taxi.la":"fare for km 1","taxi.ld":"added for each extra km","taxi.ln":"km travelled","taxi.u":"","taxi.ti":"km",
  "v.an":"term number n","v.S":"sum of n terms","v.list":"the terms",
  "t1":"The terms go {list}: each is the one before plus d = {d}.",
  "t2":"Term number {n}: a + (n − 1)d = {a} + {n1} × {d} = {an}.",
  "t3.seats":"All seats: Sₙ = n/2 × (first + last) = {n}/2 × ({a} + {an}) = {S}. Pair the first row with the last: every pair holds {p}.",
  "t3.save":"Saved in all: Sₙ = {n}/2 × ({a} + {an}) = {S}. Ask: saving the average, {m}, every week gives the same total. Why?",
  "t3.logs":"Logs in the pile: Sₙ = {n}/2 × ({a} + {an}) = {S}. A falling pattern simply has a negative d.",
  "t3.taxi":"Here we need one term, not a sum: the meter shows {an} at km {n}. Adding all the readings would mean nothing.",
  "t4.seats":"Ask: how many seats would row 25 have if the pattern went on? (a + 24d = {x})",
  "t4.save":"Real life: a fixed step every month is how many savings plans and pay rises grow.",
  "t4.logs":"Ask: how many logs would row 25 have? (a + 24d = {x}; a negative answer means the pile ends sooner.)",
  "t4.taxi":"Ask: compare it with y = mx + c: d is the slope, and a − d = {c} is the fixed part.",
  "q1":"On the board: first term a = {a}, common difference d = {d}. Find term number {n} and the sum of the first {n} terms.",
  "q2":"Find term number {k} of the A.P. {t1}, {t2}, {t3}, …",
  "q3":"A theatre has {r} rows: {a} seats in the first row and {d} more in each row after that. How many seats are there in all?",
  "s3a":"Last row: {a} + {r1} × {d} = {l}",
  "q4":"Which term of the A.P. {t1}, {t2}, {t3}, … is {v}?",
  "a4":"term number {k}"
 },
 es:{
  "sw.seats":"La fila 1 de un estadio tiene {a} asientos, y cada fila de atrás tiene {d} más. Hay {n} filas.","sw.seats1":"La fila 1 de un estadio tiene {a} asientos, y cada fila de atrás tiene {d} más. Hay 1 fila.","sw.save":"Ahorras {a} en la semana 1 y luego, cada semana, {d} más que la semana anterior, durante {n} semanas.","sw.save1":"Ahorras {a} en la semana 1 y luego, cada semana, {d} más que la semana anterior, durante 1 semana.","sw.logs":"Una pila de troncos tiene {a} en la fila de abajo, y cada fila hacia arriba cambia en {d} (el signo menos significa menos troncos). Hay {n} filas.","sw.logs1":"Una pila de troncos tiene {a} en la fila de abajo, y cada fila hacia arriba cambia en {d} (el signo menos significa menos troncos). Hay 1 fila.","sw.taxi":"Un taxímetro marca {a} por el primer km y suma {d} por cada km extra. El viaje es de {n} km.","sw.ap":"Sumar el <b>mismo número</b> en cada paso forma una <b>progresión aritmética</b> (un patrón de números con pasos iguales): {lst}.","sw.ap0":"Aquí el paso es 0, así que todos los términos son iguales.","sw.t1":"El término 1 es solo el comienzo: <b>{a}</b>.","sw.steps":"Para llegar al término {n} das {m} pasos de {d}: {a} + {m} × {dd} {eq} <b>{an}</b>.","sw.step1":"Para llegar al término {n} das {m} paso de {d}: {a} + {m} × {dd} {eq} <b>{an}</b>.","sw.taxiEnd":"Así que el taxímetro marca <b>{an}</b> después de {n} km. Aquí necesitamos una sola lectura, no un total: sumar todas las lecturas no tendría sentido.","sw.tot1":"Con un solo término, el total es simplemente <b>{a}</b>.","sw.tot_seats":"Total: empareja el primero con el último ({a} + {bl} = {pl}). {n} términos forman {n} ÷ 2 parejas, así que {n} ÷ 2 × {bs} {eq} <b>{S}</b> asientos.","sw.tot_save":"Total: empareja el primero con el último ({a} + {bl} = {pl}). {n} términos forman {n} ÷ 2 parejas, así que {n} ÷ 2 × {bs} {eq} <b>{S}</b> ahorrados.","sw.tot_logs":"Total: empareja el primero con el último ({a} + {bl} = {pl}). {n} términos forman {n} ÷ 2 parejas, así que {n} ÷ 2 × {bs} {eq} <b>{S}</b> troncos.","sw.negRow":"Una fila negativa es imposible, así que el patrón real no puede tener {n} filas así.","sw.negSave":"Un ahorro negativo es imposible, así que el plan real no puede durar {n} semanas así.","sw.try":"Pruébalo: cambia la diferencia d y mira cómo las barras crecen con el mismo paso cada vez (una d negativa las hace encoger).",
  "t5":"Dos maneras de escribir la regla. Recursiva: a₁ = {a}, aₙ = aₙ₋₁ + {d} (cada término a partir del anterior). Explícita: aₙ = {a} + (n − 1) × {d} = {dd}n + {c} (cualquier término directamente).",
  "t6":"Una sucesión es una función cuyas entradas son los números de término 1, 2, 3, …: al dibujar los puntos (n, aₙ), una progresión aritmética queda sobre una recta de pendiente d. La regla recursiva va paso a paso; la explícita salta directamente al término 100.",
  "q5":"Una sucesión se define de forma recursiva: a₁ = {a}, aₙ = aₙ₋₁ {d}. Escribe su regla explícita y halla el término número {k}.",
  "s5a":"Primeros términos: {t}, … La diferencia es siempre la misma: es una progresión aritmética.",
  "q6":"Escribe una regla recursiva para la sucesión {e} (n = 1, 2, 3, …).",
  "s6a":"Cada término es {d} más que el anterior, así que la diferencia común es {d}.",
  "name":"Progresiones aritméticas",
  "fsub":"Sₙ = n/2 × (2a + (n − 1)d) = n/2 × (primer + último término);  d = diferencia común",
  "idea":"En una progresión aritmética cada término es el anterior más el mismo número fijo d.",
  "p.a":"a: primer término","p.d":"d: diferencia común","p.n":"n: número de términos",
  "ex.seats":"🏟️ Filas de asientos de un estadio","ex.save":"🐷 Ahorrar un poco más cada semana","ex.logs":"🪵 Pila de troncos","ex.taxi":"🚕 Taxímetro",
  "seats.la":"asientos en la fila 1","seats.ld":"asientos extra por fila","seats.ln":"filas","seats.u":"asientos","seats.ti":"fila",
  "save.la":"ahorro de la semana 1","save.ld":"extra cada semana","save.ln":"semanas","save.u":"","save.ti":"semana",
  "logs.la":"troncos en la fila de abajo","logs.ld":"cambio por fila hacia arriba","logs.ln":"filas","logs.u":"troncos","logs.ti":"fila",
  "taxi.la":"tarifa del km 1","taxi.ld":"por cada km adicional","taxi.ln":"km recorridos","taxi.u":"","taxi.ti":"km",
  "v.an":"término número n","v.S":"suma de n términos","v.list":"los términos",
  "t1":"Los términos van {list}: cada uno es el anterior más d = {d}.",
  "t2":"Término número {n}: a + (n − 1)d = {a} + {n1} × {d} = {an}.",
  "t3.seats":"Todos los asientos: Sₙ = n/2 × (primero + último) = {n}/2 × ({a} + {an}) = {S}. Empareja la primera fila con la última: cada pareja suma {p}.",
  "t3.save":"Ahorro total: Sₙ = {n}/2 × ({a} + {an}) = {S}. Pregunta: ahorrar el promedio, {m}, cada semana da el mismo total. ¿Por qué?",
  "t3.logs":"Troncos en la pila: Sₙ = {n}/2 × ({a} + {an}) = {S}. Un patrón que baja simplemente tiene d negativa.",
  "t3.taxi":"Aquí buscamos un término, no una suma: el taxímetro marca {an} en el km {n}. Sumar todas las lecturas no tendría sentido.",
  "t4.seats":"Pregunta: ¿cuántos asientos tendría la fila 25 si el patrón siguiera? (a + 24d = {x})",
  "t4.save":"En la vida real: un aumento fijo cada mes es como crecen muchos planes de ahorro y aumentos de sueldo.",
  "t4.logs":"Pregunta: ¿cuántos troncos tendría la fila 25? (a + 24d = {x}; un resultado negativo significa que la pila termina antes.)",
  "t4.taxi":"Pregunta: compáralo con y = mx + c: d es la pendiente y a − d = {c} es la parte fija.",
  "q1":"En la pizarra: primer término a = {a}, diferencia común d = {d}. Halla el término número {n} y la suma de los primeros {n} términos.",
  "q2":"Halla el término número {k} de la progresión {t1}, {t2}, {t3}, …",
  "q3":"Un teatro tiene {r} filas: {a} asientos en la primera fila y {d} más en cada fila siguiente. ¿Cuántos asientos hay en total?",
  "s3a":"Última fila: {a} + {r1} × {d} = {l}",
  "q4":"¿Qué término de la progresión {t1}, {t2}, {t3}, … es {v}?",
  "a4":"el término número {k}"
 },
 hi:{
  "sw.seats":"एक स्टेडियम की पंक्ति 1 में {a} सीटें हैं, और पीछे की हर पंक्ति में {d} अधिक। कुल {n} पंक्तियाँ हैं।","sw.seats1":"एक स्टेडियम की पंक्ति 1 में {a} सीटें हैं, और पीछे की हर पंक्ति में {d} अधिक। कुल 1 पंक्ति है।","sw.save":"आप सप्ताह 1 में {a} बचाते हैं, फिर हर सप्ताह पिछले सप्ताह से {d} अधिक, कुल {n} सप्ताह तक।","sw.save1":"आप सप्ताह 1 में {a} बचाते हैं, फिर हर सप्ताह पिछले सप्ताह से {d} अधिक, कुल 1 सप्ताह तक।","sw.logs":"लट्ठों के एक ढेर की सबसे निचली पंक्ति में {a} लट्ठे हैं, और ऊपर की हर पंक्ति में {d} का बदलाव होता है (ऋण चिह्न का अर्थ है कम)। कुल {n} पंक्तियाँ हैं।","sw.logs1":"लट्ठों के एक ढेर की सबसे निचली पंक्ति में {a} लट्ठे हैं, और ऊपर की हर पंक्ति में {d} का बदलाव होता है (ऋण चिह्न का अर्थ है कम)। कुल 1 पंक्ति है।","sw.taxi":"टैक्सी का मीटर पहले km के लिए {a} दिखाता है और हर अतिरिक्त km के लिए {d} जोड़ता है। यात्रा {n} km की है।","sw.ap":"हर कदम पर <b>एक ही संख्या</b> जोड़ने से <b>समांतर श्रेढ़ी</b> (बराबर कदमों वाला संख्या पैटर्न) बनती है: {lst}।","sw.ap0":"यहाँ कदम 0 है, इसलिए हर पद एक जैसा है।","sw.t1":"पद 1 बस शुरुआत है: <b>{a}</b>।","sw.steps":"पद {n} तक पहुँचने के लिए {d} के {m} कदम लेने होते हैं: {a} + {m} × {dd} {eq} <b>{an}</b>।","sw.step1":"पद {n} तक पहुँचने के लिए {d} का {m} कदम लेना होता है: {a} + {m} × {dd} {eq} <b>{an}</b>।","sw.taxiEnd":"इसलिए {n} km के बाद मीटर <b>{an}</b> दिखाता है। यहाँ हमें एक ही रीडिंग चाहिए, योग नहीं: सारी रीडिंग जोड़ने का कोई अर्थ नहीं होगा।","sw.tot1":"सिर्फ़ 1 पद हो तो योग बस <b>{a}</b> है।","sw.tot_seats":"योग: पहले को आखिरी के साथ जोड़ी बनाओ ({a} + {bl} = {pl})। {n} पदों से {n} ÷ 2 जोड़ियाँ बनती हैं, इसलिए {n} ÷ 2 × {bs} {eq} <b>{S}</b> सीटें।","sw.tot_save":"योग: पहले को आखिरी के साथ जोड़ी बनाओ ({a} + {bl} = {pl})। {n} पदों से {n} ÷ 2 जोड़ियाँ बनती हैं, इसलिए {n} ÷ 2 × {bs} {eq} <b>{S}</b> की बचत।","sw.tot_logs":"योग: पहले को आखिरी के साथ जोड़ी बनाओ ({a} + {bl} = {pl})। {n} पदों से {n} ÷ 2 जोड़ियाँ बनती हैं, इसलिए {n} ÷ 2 × {bs} {eq} <b>{S}</b> लट्ठे।","sw.negRow":"ऋणात्मक पंक्ति असंभव है, इसलिए असली पैटर्न में इस तरह {n} पंक्तियाँ नहीं हो सकतीं।","sw.negSave":"ऋणात्मक बचत असंभव है, इसलिए असली योजना इस तरह {n} सप्ताह नहीं चल सकती।","sw.try":"करके देखो: अंतर d बदलो और देखो कि दंड हर बार एक ही कदम से बढ़ते हैं (ऋणात्मक d से वे छोटे होते हैं)।",
  "t5":"नियम लिखने के दो तरीके। पुनरावर्ती: a₁ = {a}, aₙ = aₙ₋₁ + {d} (हर पद पिछले पद से)। स्पष्ट: aₙ = {a} + (n − 1) × {d} = {dd}n + {c} (कोई भी पद सीधे)।",
  "t6":"अनुक्रम एक फलन है जिसके निवेश पद संख्याएँ 1, 2, 3, … हैं: बिंदु (n, aₙ) आलेखित करें तो समांतर श्रेढ़ी ढाल d वाली सीधी रेखा पर आती है। पुनरावर्ती नियम एक-एक कदम चलता है; स्पष्ट नियम सीधे 100वें पद पर पहुँचता है।",
  "q5":"एक अनुक्रम पुनरावर्ती रूप में दिया है: a₁ = {a}, aₙ = aₙ₋₁ {d}। इसका स्पष्ट नियम लिखिए और पद संख्या {k} ज्ञात कीजिए।",
  "s5a":"पहले पद: {t}, … अंतर हर बार समान है, इसलिए यह समांतर श्रेढ़ी है।",
  "q6":"अनुक्रम {e} (n = 1, 2, 3, …) के लिए पुनरावर्ती नियम लिखिए।",
  "s6a":"हर पद पिछले से {d} अधिक है, इसलिए सार्व अंतर {d} है।",
  "name":"समांतर श्रेढ़ी",
  "fsub":"Sₙ = n/2 × (2a + (n − 1)d) = n/2 × (प्रथम पद + अंतिम पद);  d = सार्व अंतर",
  "idea":"समांतर श्रेढ़ी में हर पद पिछले पद में एक ही निश्चित संख्या d जोड़ने से बनता है।",
  "p.a":"a: प्रथम पद","p.d":"d: सार्व अंतर","p.n":"n: पदों की संख्या",
  "ex.seats":"🏟️ स्टेडियम में सीटों की पंक्तियाँ","ex.save":"🐷 हर सप्ताह थोड़ी अधिक बचत","ex.logs":"🪵 लट्ठों का ढेर","ex.taxi":"🚕 टैक्सी का किराया मीटर",
  "seats.la":"पहली पंक्ति में सीटें","seats.ld":"हर पंक्ति में अतिरिक्त सीटें","seats.ln":"पंक्तियाँ","seats.u":"सीटें","seats.ti":"पंक्ति",
  "save.la":"पहले सप्ताह की बचत","save.ld":"हर सप्ताह अतिरिक्त","save.ln":"सप्ताह","save.u":"","save.ti":"सप्ताह",
  "logs.la":"सबसे नीचे की पंक्ति में लट्ठे","logs.ld":"ऊपर की हर पंक्ति में बदलाव","logs.ln":"पंक्तियाँ","logs.u":"लट्ठे","logs.ti":"पंक्ति",
  "taxi.la":"पहले किमी का किराया","taxi.ld":"हर अतिरिक्त किमी पर","taxi.ln":"तय किए किमी","taxi.u":"","taxi.ti":"किमी",
  "v.an":"पद संख्या n","v.S":"n पदों का योग","v.list":"पद",
  "t1":"पद इस प्रकार हैं: {list}। हर पद = पिछला पद + d = {d}।",
  "t2":"पद संख्या {n}: a + (n − 1)d = {a} + {n1} × {d} = {an}।",
  "t3.seats":"कुल सीटें: Sₙ = n/2 × (प्रथम + अंतिम) = {n}/2 × ({a} + {an}) = {S}। पहली और आख़िरी पंक्ति का जोड़ा बनाइए: हर जोड़े में {p} सीटें।",
  "t3.save":"कुल बचत: Sₙ = {n}/2 × ({a} + {an}) = {S}। पूछिए: हर सप्ताह औसत {m} बचाने पर भी यही कुल क्यों आता है?",
  "t3.logs":"ढेर में लट्ठे: Sₙ = {n}/2 × ({a} + {an}) = {S}। घटते क्रम में d बस ऋणात्मक होता है।",
  "t3.taxi":"यहाँ योग नहीं, एक पद चाहिए: {n} किमी पर मीटर {an} दिखाता है। सारी रीडिंग जोड़ने का कोई अर्थ नहीं।",
  "t4.seats":"पूछिए: यही क्रम चलता रहे तो 25वीं पंक्ति में कितनी सीटें होंगी? (a + 24d = {x})",
  "t4.save":"वास्तविक जीवन: हर महीने एक निश्चित बढ़त — कई बचत योजनाएँ और वेतन वृद्धि ऐसे ही बढ़ती हैं।",
  "t4.logs":"पूछिए: 25वीं पंक्ति में कितने लट्ठे होंगे? (a + 24d = {x}; ऋणात्मक उत्तर का अर्थ है कि ढेर पहले ही ख़त्म हो जाता है।)",
  "t4.taxi":"पूछिए: इसकी तुलना y = mx + c से कीजिए: d ढाल है और a − d = {c} स्थिर भाग है।",
  "q1":"बोर्ड पर: प्रथम पद a = {a}, सार्व अंतर d = {d}। पद संख्या {n} और पहले {n} पदों का योग ज्ञात कीजिए।",
  "q2":"समांतर श्रेढ़ी {t1}, {t2}, {t3}, … का पद संख्या {k} ज्ञात कीजिए।",
  "q3":"एक थिएटर में {r} पंक्तियाँ हैं: पहली पंक्ति में {a} सीटें और उसके बाद हर पंक्ति में {d} अधिक। कुल कितनी सीटें हैं?",
  "s3a":"अंतिम पंक्ति: {a} + {r1} × {d} = {l}",
  "q4":"समांतर श्रेढ़ी {t1}, {t2}, {t3}, … का कौन-सा पद {v} है?",
  "a4":"पद संख्या {k}"
 },
 te:{
  "sw.seats":"ఒక స్టేడియంలో వరుస 1 లో సీట్లు {a}, వెనక ఉన్న ప్రతి వరుసలో {d} ఎక్కువ. మొత్తం వరుసలు {n}.","sw.seats1":"ఒక స్టేడియంలో వరుస 1 లో సీట్లు {a}, వెనక ఉన్న ప్రతి వరుసలో {d} ఎక్కువ. మొత్తం వరుస 1.","sw.save":"మీరు వారం 1 లో {a} పొదుపు చేస్తారు, తర్వాత ప్రతి వారం ముందు వారం కంటే {d} ఎక్కువ. మొత్తం వారాలు {n}.","sw.save1":"మీరు వారం 1 లో {a} పొదుపు చేస్తారు, తర్వాత ప్రతి వారం ముందు వారం కంటే {d} ఎక్కువ. మొత్తం వారం 1.","sw.logs":"దుంగల దొంతరలో అడుగు వరుసలో దుంగలు {a}, పైకి వెళ్ళే ప్రతి వరుసలో మార్పు {d} (మైనస్ అంటే తక్కువ). మొత్తం వరుసలు {n}.","sw.logs1":"దుంగల దొంతరలో అడుగు వరుసలో దుంగలు {a}, పైకి వెళ్ళే ప్రతి వరుసలో మార్పు {d} (మైనస్ అంటే తక్కువ). మొత్తం వరుస 1.","sw.taxi":"టాక్సీ మీటరు మొదటి km కి {a} చూపిస్తుంది, ప్రతి అదనపు km కి {d} కలుపుతుంది. ప్రయాణం దూరం: {n} km.","sw.ap":"ప్రతి దశలో <b>ఒకే సంఖ్య</b> కలిపితే <b>అంకశ్రేఢి</b> (సమాన దశలున్న సంఖ్యల క్రమం) వస్తుంది: {lst}.","sw.ap0":"ఇక్కడ దశ 0, కాబట్టి ప్రతి పదం ఒకటే.","sw.t1":"పదం 1 అంటే మొదలు మాత్రమే: <b>{a}</b>.","sw.steps":"పదం {n} చేరడానికి వేయాల్సిన దశలు {m}, ప్రతి దశ {d}: {a} + {m} × {dd} {eq} <b>{an}</b>.","sw.step1":"పదం {n} చేరడానికి వేయాల్సిన దశ {m}, ఆ దశ {d}: {a} + {m} × {dd} {eq} <b>{an}</b>.","sw.taxiEnd":"కాబట్టి {n} km తర్వాత మీటరు చూపేది <b>{an}</b>. ఇక్కడ మనకు ఒక్క రీడింగ్ చాలు, మొత్తం కాదు: అన్ని రీడింగ్‌లు కలపడానికి అర్థం లేదు.","sw.tot1":"ఒక్క పదమే ఉంటే మొత్తం అంటే <b>{a}</b> మాత్రమే.","sw.tot_seats":"మొత్తం: మొదటిదాన్ని చివరిదానితో జత చేయండి ({a} + {bl} = {pl}). పదాలు {n} కాబట్టి జతలు {n} ÷ 2, అంటే {n} ÷ 2 × {bs} {eq} <b>{S}</b> సీట్లు.","sw.tot_save":"మొత్తం: మొదటిదాన్ని చివరిదానితో జత చేయండి ({a} + {bl} = {pl}). పదాలు {n} కాబట్టి జతలు {n} ÷ 2, అంటే {n} ÷ 2 × {bs} {eq} <b>{S}</b> పొదుపు.","sw.tot_logs":"మొత్తం: మొదటిదాన్ని చివరిదానితో జత చేయండి ({a} + {bl} = {pl}). పదాలు {n} కాబట్టి జతలు {n} ÷ 2, అంటే {n} ÷ 2 × {bs} {eq} <b>{S}</b> దుంగలు.","sw.negRow":"రుణ వరుస అసాధ్యం, కాబట్టి నిజమైన క్రమంలో ఇలా {n} వరుసలు ఉండలేవు.","sw.negSave":"రుణ పొదుపు అసాధ్యం, కాబట్టి నిజమైన ప్రణాళిక ఇలా {n} వారాలు సాగదు.","sw.try":"ప్రయత్నించండి: భేదం d ని మార్చి, కమ్మీలు ప్రతిసారీ ఒకే దశతో పెరగడం చూడండి (మైనస్ d వల్ల అవి తగ్గుతాయి).",
  "t5":"నియమం రాసే రెండు విధాలు. పునరావృత: a₁ = {a}, aₙ = aₙ₋₁ + {d} (ప్రతి పదం ముందు పదం నుండి). స్పష్ట: aₙ = {a} + (n − 1) × {d} = {dd}n + {c} (ఏ పదమైనా నేరుగా).",
  "t6":"శ్రేణి ఒక ప్రమేయం, దాని ప్రవేశాలు పద సంఖ్యలు 1, 2, 3, …: బిందువులు (n, aₙ) గీస్తే అంకశ్రేఢి వాలు d ఉన్న సరళరేఖపై ఉంటుంది. పునరావృత నియమం అడుగు అడుగుగా వెళ్తుంది; స్పష్ట నియమం నేరుగా 100వ పదానికి చేరుతుంది.",
  "q5":"ఒక శ్రేణి పునరావృతంగా ఇవ్వబడింది: a₁ = {a}, aₙ = aₙ₋₁ {d}. దాని స్పష్ట నియమం రాసి పదం సంఖ్య {k} కనుగొనండి.",
  "s5a":"మొదటి పదాలు: {t}, … భేదం ప్రతిసారీ ఒకటే, కాబట్టి ఇది అంకశ్రేఢి.",
  "q6":"శ్రేణి {e} (n = 1, 2, 3, …) కు పునరావృత నియమం రాయండి.",
  "s6a":"ప్రతి పదం ముందు దానికంటే {d} ఎక్కువ, కాబట్టి సామాన్య భేదం {d}.",
  "name":"అంకశ్రేఢి",
  "fsub":"Sₙ = n/2 × (2a + (n − 1)d) = n/2 × (మొదటి పదం + చివరి పదం);  d = సామాన్య భేదం",
  "idea":"అంకశ్రేఢిలో ప్రతి పదం ముందటి పదానికి ఒకే స్థిర సంఖ్య d కలిపితే వస్తుంది.",
  "p.a":"a: మొదటి పదం","p.d":"d: సామాన్య భేదం","p.n":"n: పదాల సంఖ్య",
  "ex.seats":"🏟️ స్టేడియంలో సీట్ల వరుసలు","ex.save":"🐷 ప్రతి వారం కొంచెం ఎక్కువ పొదుపు","ex.logs":"🪵 దుంగల దొంతర","ex.taxi":"🚕 టాక్సీ ఛార్జీ మీటరు",
  "seats.la":"1వ వరుసలో సీట్లు","seats.ld":"ప్రతి వరుసకు అదనపు సీట్లు","seats.ln":"వరుసలు","seats.u":"సీట్లు","seats.ti":"వరుస",
  "save.la":"1వ వారం పొదుపు","save.ld":"ప్రతి వారం అదనం","save.ln":"వారాలు","save.u":"","save.ti":"వారం",
  "logs.la":"అడుగు వరుసలో దుంగలు","logs.ld":"పై వరుసకు మార్పు","logs.ln":"వరుసలు","logs.u":"దుంగలు","logs.ti":"వరుస",
  "taxi.la":"1వ కి.మీ ఛార్జీ","taxi.ld":"ప్రతి అదనపు కి.మీకి","taxi.ln":"ప్రయాణించిన కి.మీ","taxi.u":"","taxi.ti":"కి.మీ",
  "v.an":"పదం సంఖ్య n","v.S":"n పదాల మొత్తం","v.list":"పదాలు",
  "t1":"పదాలు ఇలా సాగుతాయి: {list}. ప్రతి పదం = ముందటి పదం + d = {d}.",
  "t2":"పదం సంఖ్య {n}: a + (n − 1)d = {a} + {n1} × {d} = {an}.",
  "t3.seats":"మొత్తం సీట్లు: Sₙ = n/2 × (మొదటి + చివరి) = {n}/2 × ({a} + {an}) = {S}. మొదటి, చివరి వరుసలను జతచేయండి: ప్రతి జతలో {p}.",
  "t3.save":"మొత్తం పొదుపు: Sₙ = {n}/2 × ({a} + {an}) = {S}. అడగండి: ప్రతి వారం సగటు {m} పొదుపు చేసినా ఇదే మొత్తం ఎందుకు వస్తుంది?",
  "t3.logs":"దొంతరలో దుంగలు: Sₙ = {n}/2 × ({a} + {an}) = {S}. తగ్గే క్రమంలో d రుణాత్మకం అవుతుంది, అంతే.",
  "t3.taxi":"ఇక్కడ మొత్తం కాదు, ఒక పదం కావాలి: {n} కి.మీ వద్ద మీటరు {an} చూపిస్తుంది. అన్ని రీడింగులు కలపడంలో అర్థం లేదు.",
  "t4.seats":"అడగండి: ఇదే క్రమం కొనసాగితే 25వ వరుసలో ఎన్ని సీట్లు? (a + 24d = {x})",
  "t4.save":"నిజ జీవితంలో: ప్రతి నెలా స్థిరమైన పెంపు — చాలా పొదుపు పథకాలు, జీతాల పెంపులు ఇలాగే పెరుగుతాయి.",
  "t4.logs":"అడగండి: 25వ వరుసలో ఎన్ని దుంగలు? (a + 24d = {x}; రుణాత్మక సమాధానం అంటే దొంతర ముందే ముగుస్తుంది.)",
  "t4.taxi":"అడగండి: దీన్ని y = mx + c తో పోల్చండి: d వాలు, a − d = {c} స్థిర భాగం.",
  "q1":"బోర్డుపై: మొదటి పదం a = {a}, సామాన్య భేదం d = {d}. పదం సంఖ్య {n}ను, మొదటి {n} పదాల మొత్తాన్ని కనుగొనండి.",
  "q2":"అంకశ్రేఢి {t1}, {t2}, {t3}, … లో పదం సంఖ్య {k} కనుగొనండి.",
  "q3":"ఒక థియేటర్‌లో {r} వరుసలు ఉన్నాయి: మొదటి వరుసలో {a} సీట్లు, తర్వాత ప్రతి వరుసలో {d} ఎక్కువ. మొత్తం ఎన్ని సీట్లు?",
  "s3a":"చివరి వరుస: {a} + {r1} × {d} = {l}",
  "q4":"అంకశ్రేఢి {t1}, {t2}, {t3}, … లో {v} ఎన్నో పదం?",
  "a4":"పదం సంఖ్య {k}"
 },
 ta:{
  "sw.seats":"ஓர் அரங்கின் வரிசை 1 இல் இருக்கைகள் {a}, பின்னால் உள்ள ஒவ்வொரு வரிசையிலும் {d} அதிகம். மொத்த வரிசைகள் {n}.","sw.seats1":"ஓர் அரங்கின் வரிசை 1 இல் இருக்கைகள் {a}, பின்னால் உள்ள ஒவ்வொரு வரிசையிலும் {d} அதிகம். மொத்த வரிசை 1.","sw.save":"நீங்கள் வாரம் 1 இல் {a} சேமிக்கிறீர்கள், பிறகு ஒவ்வொரு வாரமும் முந்தைய வாரத்தை விட {d} அதிகம். மொத்த வாரங்கள் {n}.","sw.save1":"நீங்கள் வாரம் 1 இல் {a} சேமிக்கிறீர்கள், பிறகு ஒவ்வொரு வாரமும் முந்தைய வாரத்தை விட {d} அதிகம். மொத்த வாரம் 1.","sw.logs":"ஒரு மரக்கட்டை அடுக்கின் அடி வரிசையில் கட்டைகள் {a}, மேலே செல்லும் ஒவ்வொரு வரிசையிலும் மாற்றம் {d} (கழித்தல் குறி என்றால் குறைவு). மொத்த வரிசைகள் {n}.","sw.logs1":"ஒரு மரக்கட்டை அடுக்கின் அடி வரிசையில் கட்டைகள் {a}, மேலே செல்லும் ஒவ்வொரு வரிசையிலும் மாற்றம் {d} (கழித்தல் குறி என்றால் குறைவு). மொத்த வரிசை 1.","sw.taxi":"டாக்ஸி மீட்டர் முதல் km க்கு {a} காட்டுகிறது, ஒவ்வொரு கூடுதல் km க்கும் {d} கூட்டுகிறது. பயணத் தொலைவு: {n} km.","sw.ap":"ஒவ்வொரு படியிலும் <b>அதே எண்ணைக்</b> கூட்டினால் <b>கூட்டுத் தொடர்வரிசை</b> (சம படிகள் உள்ள எண் அமைப்பு) கிடைக்கிறது: {lst}.","sw.ap0":"இங்கே படி 0, எனவே எல்லா உறுப்புகளும் ஒன்றே.","sw.t1":"உறுப்பு 1 என்பது தொடக்கம் மட்டுமே: <b>{a}</b>.","sw.steps":"உறுப்பு {n} ஐ அடைய எடுக்க வேண்டிய படிகள் {m}, ஒவ்வொரு படியும் {d}: {a} + {m} × {dd} {eq} <b>{an}</b>.","sw.step1":"உறுப்பு {n} ஐ அடைய எடுக்க வேண்டிய படி {m}, அந்தப் படி {d}: {a} + {m} × {dd} {eq} <b>{an}</b>.","sw.taxiEnd":"எனவே {n} km க்குப் பிறகு மீட்டர் காட்டுவது <b>{an}</b>. இங்கே நமக்கு ஒரே ஓர் அளவீடு போதும், கூடுதல் அல்ல: எல்லா அளவீடுகளையும் கூட்டுவதில் பொருள் இல்லை.","sw.tot1":"ஒரே ஓர் உறுப்பு என்றால் கூடுதல் <b>{a}</b> மட்டுமே.","sw.tot_seats":"கூடுதல்: முதலாவதை கடைசியுடன் இணையாக்குங்கள் ({a} + {bl} = {pl}). உறுப்புகள் {n}, எனவே இணைகள் {n} ÷ 2, ஆகவே {n} ÷ 2 × {bs} {eq} <b>{S}</b> இருக்கைகள்.","sw.tot_save":"கூடுதல்: முதலாவதை கடைசியுடன் இணையாக்குங்கள் ({a} + {bl} = {pl}). உறுப்புகள் {n}, எனவே இணைகள் {n} ÷ 2, ஆகவே {n} ÷ 2 × {bs} {eq} <b>{S}</b> சேமிப்பு.","sw.tot_logs":"கூடுதல்: முதலாவதை கடைசியுடன் இணையாக்குங்கள் ({a} + {bl} = {pl}). உறுப்புகள் {n}, எனவே இணைகள் {n} ÷ 2, ஆகவே {n} ÷ 2 × {bs} {eq} <b>{S}</b> கட்டைகள்.","sw.negRow":"எதிர்ம வரிசை சாத்தியமில்லை, எனவே உண்மையான அமைப்பில் இப்படி {n} வரிசைகள் இருக்க முடியாது.","sw.negSave":"எதிர்ம சேமிப்பு சாத்தியமில்லை, எனவே உண்மையான திட்டம் இப்படி {n} வாரங்கள் நீடிக்க முடியாது.","sw.try":"முயன்று பாருங்கள்: வித்தியாசம் d ஐ மாற்றி, பட்டைகள் ஒவ்வொரு முறையும் அதே படியால் வளர்வதைப் பாருங்கள் (கழித்தல் d அவற்றைச் சுருக்கும்).",
  "t5":"விதியை எழுத இரண்டு வழிகள். மறுநிகழ்வு: a₁ = {a}, aₙ = aₙ₋₁ + {d} (ஒவ்வொரு உறுப்பும் முந்தையதிலிருந்து). வெளிப்படை: aₙ = {a} + (n − 1) × {d} = {dd}n + {c} (எந்த உறுப்பையும் நேரடியாக).",
  "t6":"தொடர்வரிசை ஒரு சார்பு; அதன் உள்ளீடுகள் உறுப்பு எண்கள் 1, 2, 3, …: புள்ளிகள் (n, aₙ) வரைந்தால் கூட்டுத் தொடர்வரிசை சாய்வு d உள்ள நேர்கோட்டில் அமையும். மறுநிகழ்வு விதி படிப்படியாகச் செல்லும்; வெளிப்படை விதி நேரடியாக 100 ஆவது உறுப்புக்குச் செல்லும்.",
  "q5":"ஒரு தொடர்வரிசை மறுநிகழ்வாகத் தரப்பட்டுள்ளது: a₁ = {a}, aₙ = aₙ₋₁ {d}. அதன் வெளிப்படை விதியை எழுதி உறுப்பு எண் {k} ஐக் காண்க.",
  "s5a":"முதல் உறுப்புகள்: {t}, … வேறுபாடு ஒவ்வொரு முறையும் ஒன்றே, எனவே இது கூட்டுத் தொடர்வரிசை.",
  "q6":"தொடர்வரிசை {e} (n = 1, 2, 3, …) க்கு மறுநிகழ்வு விதியை எழுதுக.",
  "s6a":"ஒவ்வொரு உறுப்பும் முந்தையதை விட {d} அதிகம், எனவே பொது வேறுபாடு {d}.",
  "name":"கூட்டுத் தொடர்வரிசை",
  "fsub":"Sₙ = n/2 × (2a + (n − 1)d) = n/2 × (முதல் உறுப்பு + கடைசி உறுப்பு);  d = பொது வித்தியாசம்",
  "idea":"கூட்டுத் தொடர்வரிசையில் ஒவ்வொரு உறுப்பும் முந்தைய உறுப்புடன் அதே நிலையான எண் d-ஐக் கூட்டினால் கிடைக்கும்.",
  "p.a":"a: முதல் உறுப்பு","p.d":"d: பொது வித்தியாசம்","p.n":"n: உறுப்புகளின் எண்ணிக்கை",
  "ex.seats":"🏟️ அரங்கின் இருக்கை வரிசைகள்","ex.save":"🐷 ஒவ்வொரு வாரமும் சற்று அதிகச் சேமிப்பு","ex.logs":"🪵 மரக்கட்டை அடுக்கு","ex.taxi":"🚕 டாக்ஸி கட்டண மீட்டர்",
  "seats.la":"1-ஆம் வரிசையில் இருக்கைகள்","seats.ld":"ஒவ்வொரு வரிசைக்கும் கூடுதல்","seats.ln":"வரிசைகள்","seats.u":"இருக்கைகள்","seats.ti":"வரிசை",
  "save.la":"1-ஆம் வாரச் சேமிப்பு","save.ld":"ஒவ்வொரு வாரமும் கூடுதல்","save.ln":"வாரங்கள்","save.u":"","save.ti":"வாரம்",
  "logs.la":"அடி வரிசையில் கட்டைகள்","logs.ld":"மேல் வரிசைக்கு மாற்றம்","logs.ln":"வரிசைகள்","logs.u":"கட்டைகள்","logs.ti":"வரிசை",
  "taxi.la":"1-ஆம் கி.மீ கட்டணம்","taxi.ld":"ஒவ்வொரு கூடுதல் கி.மீ-க்கும்","taxi.ln":"பயணித்த கி.மீ","taxi.u":"","taxi.ti":"கி.மீ",
  "v.an":"உறுப்பு எண் n","v.S":"n உறுப்புகளின் கூடுதல்","v.list":"உறுப்புகள்",
  "t1":"உறுப்புகள்: {list}. ஒவ்வொன்றும் முந்தையது + d = {d}.",
  "t2":"உறுப்பு எண் {n}: a + (n − 1)d = {a} + {n1} × {d} = {an}.",
  "t3.seats":"மொத்த இருக்கைகள்: Sₙ = n/2 × (முதல் + கடைசி) = {n}/2 × ({a} + {an}) = {S}. முதல் வரிசையைக் கடைசி வரிசையுடன் இணையுங்கள்: ஒவ்வொரு இணையிலும் {p}.",
  "t3.save":"மொத்தச் சேமிப்பு: Sₙ = {n}/2 × ({a} + {an}) = {S}. கேளுங்கள்: ஒவ்வொரு வாரமும் சராசரி {m} சேமித்தாலும் இதே மொத்தம் ஏன் வருகிறது?",
  "t3.logs":"அடுக்கில் கட்டைகள்: Sₙ = {n}/2 × ({a} + {an}) = {S}. குறையும் வரிசையில் d குறை எண்ணாக இருக்கும், அவ்வளவுதான்.",
  "t3.taxi":"இங்கே கூடுதல் அல்ல, ஒரு உறுப்பு தேவை: {n} கி.மீ-இல் மீட்டர் {an} காட்டும். எல்லா அளவீடுகளையும் கூட்டுவதில் பொருள் இல்லை.",
  "t4.seats":"கேளுங்கள்: இதே முறை தொடர்ந்தால் 25-ஆம் வரிசையில் எத்தனை இருக்கைகள்? (a + 24d = {x})",
  "t4.save":"நிஜ வாழ்வில்: ஒவ்வொரு மாதமும் நிலையான உயர்வு — பல சேமிப்புத் திட்டங்களும் ஊதிய உயர்வுகளும் இப்படித்தான் வளர்கின்றன.",
  "t4.logs":"கேளுங்கள்: 25-ஆம் வரிசையில் எத்தனை கட்டைகள்? (a + 24d = {x}; குறை எண் விடை என்றால் அடுக்கு முன்பே முடிந்துவிடும்.)",
  "t4.taxi":"கேளுங்கள்: இதை y = mx + c உடன் ஒப்பிடுங்கள்: d சாய்வு, a − d = {c} நிலையான பகுதி.",
  "q1":"பலகையில்: முதல் உறுப்பு a = {a}, பொது வித்தியாசம் d = {d}. உறுப்பு எண் {n}-ஐயும் முதல் {n} உறுப்புகளின் கூடுதலையும் காண்க.",
  "q2":"கூட்டுத் தொடர்வரிசை {t1}, {t2}, {t3}, … இன் உறுப்பு எண் {k}-ஐக் காண்க.",
  "q3":"ஒரு திரையரங்கில் {r} வரிசைகள் உள்ளன: முதல் வரிசையில் {a} இருக்கைகள், அதன் பின் ஒவ்வொரு வரிசையிலும் {d} அதிகம். மொத்தம் எத்தனை இருக்கைகள்?",
  "s3a":"கடைசி வரிசை: {a} + {r1} × {d} = {l}",
  "q4":"கூட்டுத் தொடர்வரிசை {t1}, {t2}, {t3}, … இல் {v} எத்தனையாவது உறுப்பு?",
  "a4":"உறுப்பு எண் {k}"
 },
 kn:{
  "sw.seats":"ಒಂದು ಕ್ರೀಡಾಂಗಣದ ಸಾಲು 1 ರಲ್ಲಿ ಆಸನಗಳು {a}, ಹಿಂದಿನ ಪ್ರತಿ ಸಾಲಿನಲ್ಲಿ {d} ಹೆಚ್ಚು. ಒಟ್ಟು ಸಾಲುಗಳು {n}.","sw.seats1":"ಒಂದು ಕ್ರೀಡಾಂಗಣದ ಸಾಲು 1 ರಲ್ಲಿ ಆಸನಗಳು {a}, ಹಿಂದಿನ ಪ್ರತಿ ಸಾಲಿನಲ್ಲಿ {d} ಹೆಚ್ಚು. ಒಟ್ಟು ಸಾಲು 1.","sw.save":"ನೀವು ವಾರ 1 ರಲ್ಲಿ {a} ಉಳಿಸುತ್ತೀರಿ, ನಂತರ ಪ್ರತಿ ವಾರ ಹಿಂದಿನ ವಾರಕ್ಕಿಂತ {d} ಹೆಚ್ಚು. ಒಟ್ಟು ವಾರಗಳು {n}.","sw.save1":"ನೀವು ವಾರ 1 ರಲ್ಲಿ {a} ಉಳಿಸುತ್ತೀರಿ, ನಂತರ ಪ್ರತಿ ವಾರ ಹಿಂದಿನ ವಾರಕ್ಕಿಂತ {d} ಹೆಚ್ಚು. ಒಟ್ಟು ವಾರ 1.","sw.logs":"ದಿಮ್ಮಿಗಳ ರಾಶಿಯ ಕೆಳಗಿನ ಸಾಲಿನಲ್ಲಿ ದಿಮ್ಮಿಗಳು {a}, ಮೇಲಿನ ಪ್ರತಿ ಸಾಲಿನಲ್ಲಿ ಬದಲಾವಣೆ {d} (ಋಣ ಚಿಹ್ನೆ ಎಂದರೆ ಕಡಿಮೆ). ಒಟ್ಟು ಸಾಲುಗಳು {n}.","sw.logs1":"ದಿಮ್ಮಿಗಳ ರಾಶಿಯ ಕೆಳಗಿನ ಸಾಲಿನಲ್ಲಿ ದಿಮ್ಮಿಗಳು {a}, ಮೇಲಿನ ಪ್ರತಿ ಸಾಲಿನಲ್ಲಿ ಬದಲಾವಣೆ {d} (ಋಣ ಚಿಹ್ನೆ ಎಂದರೆ ಕಡಿಮೆ). ಒಟ್ಟು ಸಾಲು 1.","sw.taxi":"ಟ್ಯಾಕ್ಸಿ ಮೀಟರ್ ಮೊದಲ km ಗೆ {a} ತೋರಿಸುತ್ತದೆ, ಪ್ರತಿ ಹೆಚ್ಚುವರಿ km ಗೆ {d} ಸೇರಿಸುತ್ತದೆ. ಪ್ರಯಾಣದ ದೂರ: {n} km.","sw.ap":"ಪ್ರತಿ ಹಂತದಲ್ಲಿ <b>ಅದೇ ಸಂಖ್ಯೆ</b> ಸೇರಿಸಿದರೆ <b>ಸಮಾಂತರ ಶ್ರೇಢಿ</b> (ಸಮ ಹಂತಗಳಿರುವ ಸಂಖ್ಯಾ ಮಾದರಿ) ಸಿಗುತ್ತದೆ: {lst}.","sw.ap0":"ಇಲ್ಲಿ ಹಂತ 0, ಆದ್ದರಿಂದ ಪ್ರತಿ ಪದವೂ ಒಂದೇ.","sw.t1":"ಪದ 1 ಎಂದರೆ ಆರಂಭ ಮಾತ್ರ: <b>{a}</b>.","sw.steps":"ಪದ {n} ತಲುಪಲು ಇಡಬೇಕಾದ ಹಂತಗಳು {m}, ಪ್ರತಿ ಹಂತ {d}: {a} + {m} × {dd} {eq} <b>{an}</b>.","sw.step1":"ಪದ {n} ತಲುಪಲು ಇಡಬೇಕಾದ ಹಂತ {m}, ಆ ಹಂತ {d}: {a} + {m} × {dd} {eq} <b>{an}</b>.","sw.taxiEnd":"ಆದ್ದರಿಂದ {n} km ನಂತರ ಮೀಟರ್ ತೋರಿಸುವುದು <b>{an}</b>. ಇಲ್ಲಿ ನಮಗೆ ಒಂದೇ ಓದುವಿಕೆ ಸಾಕು, ಮೊತ್ತವಲ್ಲ: ಎಲ್ಲ ಓದುವಿಕೆಗಳನ್ನು ಕೂಡಿಸುವುದಕ್ಕೆ ಅರ್ಥವಿಲ್ಲ.","sw.tot1":"ಒಂದೇ ಪದ ಇದ್ದರೆ ಮೊತ್ತ ಕೇವಲ <b>{a}</b>.","sw.tot_seats":"ಮೊತ್ತ: ಮೊದಲನೆಯದನ್ನು ಕೊನೆಯದರೊಂದಿಗೆ ಜೋಡಿಸಿ ({a} + {bl} = {pl}). ಪದಗಳು {n}, ಆದ್ದರಿಂದ ಜೋಡಿಗಳು {n} ÷ 2, ಅಂದರೆ {n} ÷ 2 × {bs} {eq} <b>{S}</b> ಆಸನಗಳು.","sw.tot_save":"ಮೊತ್ತ: ಮೊದಲನೆಯದನ್ನು ಕೊನೆಯದರೊಂದಿಗೆ ಜೋಡಿಸಿ ({a} + {bl} = {pl}). ಪದಗಳು {n}, ಆದ್ದರಿಂದ ಜೋಡಿಗಳು {n} ÷ 2, ಅಂದರೆ {n} ÷ 2 × {bs} {eq} <b>{S}</b> ಉಳಿತಾಯ.","sw.tot_logs":"ಮೊತ್ತ: ಮೊದಲನೆಯದನ್ನು ಕೊನೆಯದರೊಂದಿಗೆ ಜೋಡಿಸಿ ({a} + {bl} = {pl}). ಪದಗಳು {n}, ಆದ್ದರಿಂದ ಜೋಡಿಗಳು {n} ÷ 2, ಅಂದರೆ {n} ÷ 2 × {bs} {eq} <b>{S}</b> ದಿಮ್ಮಿಗಳು.","sw.negRow":"ಋಣ ಸಾಲು ಅಸಾಧ್ಯ, ಆದ್ದರಿಂದ ನಿಜವಾದ ಮಾದರಿಯಲ್ಲಿ ಹೀಗೆ {n} ಸಾಲುಗಳು ಇರಲು ಸಾಧ್ಯವಿಲ್ಲ.","sw.negSave":"ಋಣ ಉಳಿತಾಯ ಅಸಾಧ್ಯ, ಆದ್ದರಿಂದ ನಿಜವಾದ ಯೋಜನೆ ಹೀಗೆ {n} ವಾರ ನಡೆಯಲು ಸಾಧ್ಯವಿಲ್ಲ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ವ್ಯತ್ಯಾಸ d ಬದಲಿಸಿ, ಪಟ್ಟಿಗಳು ಪ್ರತಿ ಬಾರಿ ಅದೇ ಹಂತದಿಂದ ಬೆಳೆಯುವುದನ್ನು ನೋಡಿ (ಋಣ d ಅವುಗಳನ್ನು ಕುಗ್ಗಿಸುತ್ತದೆ).",
  "t5":"ನಿಯಮ ಬರೆಯುವ ಎರಡು ರೀತಿಗಳು. ಪುನರಾವರ್ತಿತ: a₁ = {a}, aₙ = aₙ₋₁ + {d} (ಪ್ರತಿ ಪದ ಹಿಂದಿನ ಪದದಿಂದ). ಸ್ಪಷ್ಟ: aₙ = {a} + (n − 1) × {d} = {dd}n + {c} (ಯಾವುದೇ ಪದ ನೇರವಾಗಿ).",
  "t6":"ಅನುಕ್ರಮವು ಒಂದು ಫಲನ; ಅದರ ಒಳಹರಿವುಗಳು ಪದ ಸಂಖ್ಯೆಗಳು 1, 2, 3, …: ಬಿಂದುಗಳು (n, aₙ) ಎಳೆದರೆ ಸಮಾಂತರ ಶ್ರೇಢಿ ಇಳಿಜಾರು d ಇರುವ ಸರಳರೇಖೆಯ ಮೇಲೆ ಬರುತ್ತದೆ. ಪುನರಾವರ್ತಿತ ನಿಯಮ ಹೆಜ್ಜೆ ಹೆಜ್ಜೆಯಾಗಿ ಹೋಗುತ್ತದೆ; ಸ್ಪಷ್ಟ ನಿಯಮ ನೇರವಾಗಿ 100 ನೇ ಪದಕ್ಕೆ ಹೋಗುತ್ತದೆ.",
  "q5":"ಒಂದು ಅನುಕ್ರಮವನ್ನು ಪುನರಾವರ್ತಿತವಾಗಿ ಕೊಡಲಾಗಿದೆ: a₁ = {a}, aₙ = aₙ₋₁ {d}. ಅದರ ಸ್ಪಷ್ಟ ನಿಯಮ ಬರೆದು ಪದ ಸಂಖ್ಯೆ {k} ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s5a":"ಮೊದಲ ಪದಗಳು: {t}, … ವ್ಯತ್ಯಾಸ ಪ್ರತಿ ಬಾರಿಯೂ ಒಂದೇ, ಆದ್ದರಿಂದ ಇದು ಸಮಾಂತರ ಶ್ರೇಢಿ.",
  "q6":"ಅನುಕ್ರಮ {e} (n = 1, 2, 3, …) ಗೆ ಪುನರಾವರ್ತಿತ ನಿಯಮ ಬರೆಯಿರಿ.",
  "s6a":"ಪ್ರತಿ ಪದ ಹಿಂದಿನದಕ್ಕಿಂತ {d} ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಸಾಮಾನ್ಯ ವ್ಯತ್ಯಾಸ {d}.",
  "name":"ಸಮಾಂತರ ಶ್ರೇಢಿ",
  "fsub":"Sₙ = n/2 × (2a + (n − 1)d) = n/2 × (ಮೊದಲ ಪದ + ಕೊನೆಯ ಪದ);  d = ಸಾಮಾನ್ಯ ವ್ಯತ್ಯಾಸ",
  "idea":"ಸಮಾಂತರ ಶ್ರೇಢಿಯಲ್ಲಿ ಪ್ರತಿ ಪದವು ಹಿಂದಿನ ಪದಕ್ಕೆ ಅದೇ ಸ್ಥಿರ ಸಂಖ್ಯೆ d ಕೂಡಿಸಿದಾಗ ಸಿಗುತ್ತದೆ.",
  "p.a":"a: ಮೊದಲ ಪದ","p.d":"d: ಸಾಮಾನ್ಯ ವ್ಯತ್ಯಾಸ","p.n":"n: ಪದಗಳ ಸಂಖ್ಯೆ",
  "ex.seats":"🏟️ ಕ್ರೀಡಾಂಗಣದ ಆಸನ ಸಾಲುಗಳು","ex.save":"🐷 ಪ್ರತಿ ವಾರ ಸ್ವಲ್ಪ ಹೆಚ್ಚು ಉಳಿತಾಯ","ex.logs":"🪵 ಮರದ ದಿಮ್ಮಿಗಳ ರಾಶಿ","ex.taxi":"🚕 ಟ್ಯಾಕ್ಸಿ ಶುಲ್ಕದ ಮೀಟರ್",
  "seats.la":"1ನೇ ಸಾಲಿನ ಆಸನಗಳು","seats.ld":"ಪ್ರತಿ ಸಾಲಿಗೆ ಹೆಚ್ಚುವರಿ","seats.ln":"ಸಾಲುಗಳು","seats.u":"ಆಸನಗಳು","seats.ti":"ಸಾಲು",
  "save.la":"1ನೇ ವಾರದ ಉಳಿತಾಯ","save.ld":"ಪ್ರತಿ ವಾರ ಹೆಚ್ಚುವರಿ","save.ln":"ವಾರಗಳು","save.u":"","save.ti":"ವಾರ",
  "logs.la":"ತಳದ ಸಾಲಿನ ದಿಮ್ಮಿಗಳು","logs.ld":"ಮೇಲಿನ ಸಾಲಿಗೆ ಬದಲಾವಣೆ","logs.ln":"ಸಾಲುಗಳು","logs.u":"ದಿಮ್ಮಿಗಳು","logs.ti":"ಸಾಲು",
  "taxi.la":"1ನೇ ಕಿ.ಮೀ ಶುಲ್ಕ","taxi.ld":"ಪ್ರತಿ ಹೆಚ್ಚುವರಿ ಕಿ.ಮೀ ಗೆ","taxi.ln":"ಪ್ರಯಾಣಿಸಿದ ಕಿ.ಮೀ","taxi.u":"","taxi.ti":"ಕಿ.ಮೀ",
  "v.an":"ಪದ ಸಂಖ್ಯೆ n","v.S":"n ಪದಗಳ ಮೊತ್ತ","v.list":"ಪದಗಳು",
  "t1":"ಪದಗಳು: {list}. ಪ್ರತಿಯೊಂದೂ ಹಿಂದಿನದು + d = {d}.",
  "t2":"ಪದ ಸಂಖ್ಯೆ {n}: a + (n − 1)d = {a} + {n1} × {d} = {an}.",
  "t3.seats":"ಒಟ್ಟು ಆಸನಗಳು: Sₙ = n/2 × (ಮೊದಲ + ಕೊನೆಯ) = {n}/2 × ({a} + {an}) = {S}. ಮೊದಲ ಸಾಲನ್ನು ಕೊನೆಯ ಸಾಲಿನೊಂದಿಗೆ ಜೋಡಿಸಿ: ಪ್ರತಿ ಜೋಡಿಯಲ್ಲಿ {p}.",
  "t3.save":"ಒಟ್ಟು ಉಳಿತಾಯ: Sₙ = {n}/2 × ({a} + {an}) = {S}. ಕೇಳಿ: ಪ್ರತಿ ವಾರ ಸರಾಸರಿ {m} ಉಳಿಸಿದರೂ ಇದೇ ಮೊತ್ತ ಏಕೆ ಬರುತ್ತದೆ?",
  "t3.logs":"ರಾಶಿಯಲ್ಲಿನ ದಿಮ್ಮಿಗಳು: Sₙ = {n}/2 × ({a} + {an}) = {S}. ಇಳಿಯುವ ಕ್ರಮದಲ್ಲಿ d ಋಣಾತ್ಮಕ, ಅಷ್ಟೇ.",
  "t3.taxi":"ಇಲ್ಲಿ ಮೊತ್ತವಲ್ಲ, ಒಂದು ಪದ ಬೇಕು: {n} ಕಿ.ಮೀ ನಲ್ಲಿ ಮೀಟರ್ {an} ತೋರಿಸುತ್ತದೆ. ಎಲ್ಲ ಓದುವಿಕೆಗಳನ್ನು ಕೂಡಿಸುವುದರಲ್ಲಿ ಅರ್ಥವಿಲ್ಲ.",
  "t4.seats":"ಕೇಳಿ: ಇದೇ ಕ್ರಮ ಮುಂದುವರಿದರೆ 25ನೇ ಸಾಲಿನಲ್ಲಿ ಎಷ್ಟು ಆಸನಗಳು? (a + 24d = {x})",
  "t4.save":"ನಿಜ ಜೀವನದಲ್ಲಿ: ಪ್ರತಿ ತಿಂಗಳು ಸ್ಥಿರ ಏರಿಕೆ — ಅನೇಕ ಉಳಿತಾಯ ಯೋಜನೆಗಳು ಮತ್ತು ವೇತನ ಏರಿಕೆಗಳು ಹೀಗೆಯೇ ಬೆಳೆಯುತ್ತವೆ.",
  "t4.logs":"ಕೇಳಿ: 25ನೇ ಸಾಲಿನಲ್ಲಿ ಎಷ್ಟು ದಿಮ್ಮಿಗಳು? (a + 24d = {x}; ಋಣಾತ್ಮಕ ಉತ್ತರ ಎಂದರೆ ರಾಶಿ ಮೊದಲೇ ಮುಗಿಯುತ್ತದೆ.)",
  "t4.taxi":"ಕೇಳಿ: ಇದನ್ನು y = mx + c ಯೊಂದಿಗೆ ಹೋಲಿಸಿ: d ಇಳಿಜಾರು, a − d = {c} ಸ್ಥಿರ ಭಾಗ.",
  "q1":"ಫಲಕದಲ್ಲಿ: ಮೊದಲ ಪದ a = {a}, ಸಾಮಾನ್ಯ ವ್ಯತ್ಯಾಸ d = {d}. ಪದ ಸಂಖ್ಯೆ {n} ಮತ್ತು ಮೊದಲ {n} ಪದಗಳ ಮೊತ್ತ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"ಸಮಾಂತರ ಶ್ರೇಢಿ {t1}, {t2}, {t3}, … ಯ ಪದ ಸಂಖ್ಯೆ {k} ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"ಒಂದು ರಂಗಮಂದಿರದಲ್ಲಿ {r} ಸಾಲುಗಳಿವೆ: ಮೊದಲ ಸಾಲಿನಲ್ಲಿ {a} ಆಸನಗಳು, ನಂತರ ಪ್ರತಿ ಸಾಲಿನಲ್ಲಿ {d} ಹೆಚ್ಚು. ಒಟ್ಟು ಎಷ್ಟು ಆಸನಗಳು?",
  "s3a":"ಕೊನೆಯ ಸಾಲು: {a} + {r1} × {d} = {l}",
  "q4":"ಸಮಾಂತರ ಶ್ರೇಢಿ {t1}, {t2}, {t3}, … ಯಲ್ಲಿ {v} ಎಷ್ಟನೇ ಪದ?",
  "a4":"ಪದ ಸಂಖ್ಯೆ {k}"
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example, param = "double the …" words, other groups are read by parse()
kw:{
  en:{law:["arithmetic progression","progression","a.p.","nth term","common difference","sequence","each row","more each","more in each","fewer","additional","next row","terms"],
    ex:{seats:["stadium","seat","theatre","theater","auditorium"],save:["save ","saving","each week","weekly","piggy"],logs:["logs","pile of","stack","cans","tins"],taxi:["taxi","cab","additional km","extra km","first km"]},
    param:{d:["difference","step"],n:["terms"]},
    apw:["more each","more in each","more every","extra each","less in each","fewer each","less each"],
    first:["first","1st","start","bottom","begin"],dw:["more","less","fewer","each","every","additional","extra","increase","goes up","added"],neg:["less","fewer","decrease","drop","down by","minus"],
    nw:["rows","weeks","months","terms","days","km","kilomet","years"],ord:[],idx:["week","row","km","day","month","term"],split:["and"]},
  es:{law:["progresión aritmética","progresión","diferencia común","término","sucesión","cada fila","adicional"],
    ex:{seats:["estadio","asientos","teatro"],save:["ahorrar","ahorro semanal","cada semana"],logs:["troncos","pila de","latas"],taxi:["taxímetro","taxi","km adicional"]},
    param:{d:["diferencia"]},
    apw:["más cada","más en cada","menos en cada"],
    first:["primer","primera","inicio","de abajo"],dw:["más","menos","cada","adicional","extra"],neg:["menos"],
    nw:["filas","semanas","meses","términos","días","km"],ord:["º","ª"],idx:["semana","fila"],split:["y"]},
  hi:{law:["समांतर श्रेढ़ी","समान्तर श्रेढ़ी","समांतर श्रेढी","श्रेढ़ी","सार्व अंतर","वाँ पद","वां पद","अतिरिक्त"],
    ex:{seats:["स्टेडियम","सीटें","सीट","पंक्ति"],save:["बचत","हर सप्ताह","हर हफ़्ते"],logs:["लट्ठे","लकड़ी","ढेर","डिब्बे"],taxi:["टैक्सी","ऑटो","अतिरिक्त किमी"]},
    param:{d:["सार्व अंतर"]},
    apw:["अधिक","ज़्यादा","ज्यादा"],
    first:["पहली","पहले","प्रथम","शुरू","सबसे नीचे"],dw:["हर ","प्रत्येक","अधिक","ज़्यादा","ज्यादा","कम","अतिरिक्त"],neg:["कम"],
    nw:["पंक्तियाँ","पंक्तियां","पंक्ति","सप्ताह","हफ़्ते","हफ्ते","महीने","पद","किमी","कि.मी"],ord:["वें","वाँ","वां","वीं"],idx:[],split:["और"]},
  te:{law:["అంకశ్రేఢి","అంకశ్రేణి","శ్రేఢి","సామాన్య భేదం","వ పదం","అదనపు"],
    ex:{seats:["స్టేడియం","సీట్లు","కుర్చీలు","వరుస"],save:["పొదుపు","ప్రతి వారం","హుండీ"],logs:["దుంగలు","కట్టెలు","దొంతర","డబ్బాలు"],taxi:["టాక్సీ","ఆటో","అదనపు కి.మీ"]},
    param:{d:["సామాన్య భేదం"]},
    apw:["ఎక్కువ","తక్కువ"],
    first:["మొదటి","ప్రారంభ","అడుగు వరుస","కింది వరుస"],dw:["ప్రతి","ఎక్కువ","తక్కువ","అదనపు"],neg:["తక్కువ","తగ్గ"],
    nw:["వరుసలు","వారాలు","నెలలు","పదాలు","కి.మీ"],ord:["వ ","వది"],idx:[],split:["మరియు"]},
  ta:{law:["கூட்டுத் தொடர்வரிசை","கூட்டுத் தொடர்","தொடர்வரிசை","பொது வித்தியாசம்","வது உறுப்பு"],
    ex:{seats:["அரங்க","இருக்கை","வரிசை"],save:["சேமிப்பு","ஒவ்வொரு வாரமும்","உண்டியல்"],logs:["மரக்கட்டை","கட்டைகள்","அடுக்கு","டப்பா"],taxi:["டாக்ஸி","ஆட்டோ","கூடுதல் கி.மீ"]},
    param:{d:["பொது வித்தியாசம்"]},
    apw:["கூடுதலாக","குறைவாக","குறைவு"],
    first:["முதல்","தொடக்க","அடி வரிசை","கீழ் வரிசை"],dw:["ஒவ்வொரு","கூடுதல்","அதிகம்","குறைவு","குறைவாக"],neg:["குறைவு","குறைவாக","குறைந்"],
    nw:["வரிசைகள்","வாரங்கள்","மாதங்கள்","உறுப்புகள்","கி.மீ"],ord:["-வது","வது","ஆவது"],idx:[],split:["மற்றும்"]},
  kn:{law:["ಸಮಾಂತರ ಶ್ರೇಢಿ","ಶ್ರೇಢಿ","ಸಾಮಾನ್ಯ ವ್ಯತ್ಯಾಸ","ನೇ ಪದ","ಹೆಚ್ಚುವರಿ"],
    ex:{seats:["ಕ್ರೀಡಾಂಗಣ","ಆಸನ","ಸೀಟು"],save:["ಉಳಿತಾಯ","ಪ್ರತಿ ವಾರ","ಹುಂಡಿ"],logs:["ದಿಮ್ಮಿ","ದಿಮ್ಮಿಗಳ ರಾಶಿ","ಡಬ್ಬ"],taxi:["ಟ್ಯಾಕ್ಸಿ","ಆಟೋ","ಹೆಚ್ಚುವರಿ ಕಿ.ಮೀ"]},
    param:{d:["ಸಾಮಾನ್ಯ ವ್ಯತ್ಯಾಸ"]},
    apw:["ಹೆಚ್ಚು","ಕಡಿಮೆ"],
    first:["ಮೊದಲ","ಆರಂಭ","ಕೆಳಗಿನ ಸಾಲು","ತಳದ"],dw:["ಪ್ರತಿ","ಹೆಚ್ಚು","ಕಡಿಮೆ","ಹೆಚ್ಚುವರಿ"],neg:["ಕಡಿಮೆ"],
    nw:["ಸಾಲುಗಳು","ವಾರಗಳು","ತಿಂಗಳು","ಪದಗಳು","ಕಿ.ಮೀ"],ord:["ನೇ"],idx:[],split:["ಮತ್ತು"]}
}
});
})(window.TB);
