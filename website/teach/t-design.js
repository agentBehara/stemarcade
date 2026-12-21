// Engineering Design Process: criteria, constraints, decision matrix, trade-offs — STEM Arcade Teacher Board topic. One file = one topic.
// How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick,rint}=TB;
const ID='design', tx=TB.tr(ID);
const W3=2; // weight of the third criterion (fixed)
// scores (1-5) of designs A, B, C on criteria 1, 2, 3
const SC={bridge:[[5,2,5],[3,5,3],[4,4,2]],water:[[4,3,5],[5,4,4],[2,5,1]],cooler:[[4,3,5],[5,3,1],[2,5,3]],can:[[2,5,4],[5,3,3],[1,2,2]],app:[[5,2,2],[2,5,3],[3,4,5]],warmer:[[4,1,5],[3,5,4],[5,1,2]],helmet:[[1,5,5],[5,3,3],[3,1,4]],solar:[[4,4,3],[2,5,5],[5,2,1]]};
const EM={water:['🏺','☀️','🔥'],cooler:['📦','🏺','🧊'],app:['📋','✨','🔊'],warmer:['🧤','♻️','🧪'],helmet:['🪖','⛑️','🧽'],solar:['📦','🪞','📡']};
const txt=(c,s,x,y,col,size,al,mw)=>{ c.fillStyle=col; c.font='800 '+size+'px '+CF; c.textAlign=al||'center'; c.textBaseline='middle'; c.fillText(s,x,y,mw); };
TB.topic({
id:ID, subj:'phy', ord:30.3, short:'S = Σ w × r',
hint:[],
route:[{kw:'dz',s:10}],
formula:'S = w₁·r₁ + w₂·r₂ + w₃·r₃',
params:{ w1:{l:'p.w1',u:'',min:0,max:5,step:1}, w2:{l:'p.w2',u:'',min:0,max:5,step:1} },
examples:[
  {id:'bridge',set:{w1:2,w2:3}},
  {id:'water',set:{w1:3,w2:5}},
  {id:'cooler',set:{w1:2,w2:4}},
  {id:'can',set:{w1:4,w2:2}},
  {id:'app',set:{w1:1,w2:4}},
  {id:'warmer',set:{w1:4,w2:1}},
  {id:'helmet',set:{w1:5,w2:2}},
  {id:'solar',set:{w1:4,w2:2}}
],
calc(p){ const w1=Math.round(clamp(+p.w1||0,0,5)), w2=Math.round(clamp(+p.w2||0,0,5)); const T={};
  Object.entries(SC).forEach(([k,m])=>{ T[k]=m.map(r=>w1*r[0]+w2*r[1]+W3*r[2]); }); return {w1,w2,T}; },
vals(p,r,ex){ const id=ex.id, t=r.T[id], b=t.indexOf(Math.max(...t));
  return [[tx(id+'.k1'),'w₁ = '+r.w1],[tx(id+'.k2'),'w₂ = '+r.w2],[tx(id+'.k3'),'w₃ = '+W3],[tx(id+'.d1'),fmt(t[0])],[tx(id+'.d2'),fmt(t[1])],[tx(id+'.d3'),fmt(t[2])],[tx('v.best'),tx(id+'.d'+(b+1))]]; },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const id=ex.id, t=r.T[id], b=t.indexOf(Math.max(...t)), tie=t.filter(x=>x===t[b]).length>1, s=SC[id][b], k=i=>tx(id+'.k'+i), S=(key,v)=>tx('sw.'+key,v), dn=i=>{ const q=tx(id+'.d'+i).split(': '); return q.length>1?S('dn',{x:q[0],d:q.slice(1).join(': ')}):q[0]; }, out=[];
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  out.push(S('task',{task:tx('ex.'+id).replace(/^\S+\s/,'').toLowerCase(),k1:k(1),k2:k(2),k3:k(3)}));
  out.push(S('weight',{k3:k(3)}));
  out.push(S('score',{dn:dn(b+1),w1:r.w1,w2:r.w2,s0:s[0],s1:s[1],s2:s[2],t:t[b]})+(r.w1===0||r.w2===0?' '+S('zero'):''));
  out.push(S('all',{a:t[0],b:t[1],c:t[2]})+' '+(tie?S('tie'):S('best',{dn:dn(b+1)})));
  out.push(S('try',{k1:k(1)}));
  return out; },
talk(p,r,ex){ const id=ex.id, t=r.T[id], b=t.indexOf(Math.max(...t)), tie=t.filter(x=>x===t[b]).length>1;
  const o={k1:tx(id+'.k1'),k2:tx(id+'.k2'),k3:tx(id+'.k3'),w1:r.w1,w2:r.w2,a:t[0],b:t[1],c:t[2],d:tx(id+'.d'+(b+1))};
  return [tx(tie?'t1tie':'t1',o),tx('t2.'+id),tx('t3.'+id),tx('t4'),tx('t5')]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, done=t>=999, ink=THEME.ink, T=done?0:t, sc=SC[id], tot=r.T[id], mx=Math.max(...tot), b=tot.indexOf(mx);
  sky(c,W,H);
  label(c,tx('ex.'+id),480,24,THEME.gold,17);
  // design process loop
  const steps=['c.s1','c.s2','c.s3','c.s4','c.s5'], cur=done?3:Math.floor(T*0.8)%5;
  steps.forEach((k,i)=>{ const x=100+i*190, on=i===cur; c.fillStyle=on?THEME.gold:THEME.panel; rr(c,x-82,52,164,34,17); c.fill(); txt(c,tx(k),x,69,on?'#1e2240':ink,13,'center',150); if(i<4) arrow(c,x+84,69,x+104,69,THEME.muted,'',3); });
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.setLineDash([6,6]); c.beginPath(); c.moveTo(860,88); c.quadraticCurveTo(480,118,100,88); c.stroke(); c.setLineDash([]); txt(c,tx('c.repeat'),480,108,THEME.muted,12,'center',300);
  // the three designs
  for(let i=0;i<3;i++){ const x=110+i*180, y=200, win=i===b;
    c.fillStyle=win?'rgba(61,220,151,0.18)':THEME.panel; rr(c,x-80,128,160,140,12); c.fill(); if(win){ c.strokeStyle=THEME.good; c.lineWidth=3; c.stroke(); }
    if(id==='bridge'){ c.strokeStyle=ink; c.lineWidth=4; c.beginPath(); c.moveTo(x-60,y+20); c.lineTo(x+60,y+20); c.stroke();
      if(i===1){ c.lineWidth=2; for(let k=0;k<4;k++){ c.beginPath(); c.moveTo(x-60+k*30,y+20); c.lineTo(x-45+k*30,y-10); c.lineTo(x-30+k*30,y+20); c.stroke(); } c.beginPath(); c.moveTo(x-45,y-10); c.lineTo(x+45,y-10); c.stroke(); }
      if(i===2){ c.lineWidth=3; c.beginPath(); c.arc(x,y+60,64,Math.PI*1.2,Math.PI*1.8); c.stroke(); }
      c.fillStyle=THEME.muted; c.fillRect(x-70,y+20,12,30); c.fillRect(x+58,y+20,12,30); }
    else if(id==='can'){ const R=[16,24,35][i], Hh=[95,48,25][i]*1.0; c.fillStyle='#b0bec5'; c.fillRect(x-R,y+40-Hh,2*R,Hh); c.fillStyle='#cfd8dc'; c.beginPath(); c.ellipse(x,y+40-Hh,R,R*0.3,0,0,7); c.fill(); txt(c,'r = '+[2.5,3.75,5.5][i]+' cm',x,y+58,ink,12); }
    else { c.font='54px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(EM[id][i],x,y-6+(win&&!done?Math.sin(T*3)*4:0)); }
    txt(c,tx(id+'.d'+(i+1)),x,252,win?THEME.good:ink,13,'center',150); if(win) txt(c,'🏆',x+66,140,ink,20); }
  // decision matrix
  const tx0=600, ty0=130, cw=[150,62,62,62];
  c.fillStyle=THEME.panel; rr(c,tx0-10,ty0-12,350,200,12); c.fill();
  txt(c,tx('c.crit'),tx0,ty0+6,THEME.muted,12,'left',140); txt(c,'w',tx0+150,ty0+6,THEME.gold,14,'left');
  ['A','B','C'].forEach((L,i)=>txt(c,L,tx0+212+i*44,ty0+6,THEME.vel,15));
  const ws=[r.w1,r.w2,W3]; for(let k=0;k<3;k++){ const y=ty0+40+k*34; txt(c,tx(id+'.k'+(k+1)),tx0,y,ink,13,'left',140); txt(c,String(ws[k]),tx0+155,y,THEME.gold,15); sc.forEach((s,i)=>txt(c,String(s[k]),tx0+212+i*44,y,ink,15)); }
  c.fillStyle=THEME.muted; c.fillRect(tx0,ty0+142,330,2);
  const g=done?1:clamp((T%6)/3,0,1);
  txt(c,'S',tx0,ty0+164,THEME.good,15,'left'); tot.forEach((v,i)=>txt(c,String(Math.round(v*g)),tx0+212+i*44,ty0+164,i===b?THEME.good:ink,16));
  // totals as bars
  const bmax=5*(5+5+W3);
  tot.forEach((v,i)=>{ const y=360+i*44, w=300*v/bmax*g; txt(c,tx(id+'.d'+(i+1)),40,y,ink,14,'left',200); c.fillStyle=i===b?THEME.good:THEME.vel; rr(c,250,y-12,Math.max(4,w),24,6); c.fill(); txt(c,String(Math.round(v*g)),260+Math.max(4,w),y,ink,14,'left'); });
  readout(c,['S = '+r.w1+'·r₁ + '+r.w2+'·r₂ + '+W3+'·r₃',tx('c.win')+': '+tx(id+'.d'+(b+1))+' ('+mx+')'],600,350);
},
problems(p,r,ex){
  const id=ex.id, t=r.T[id], b=t.indexOf(Math.max(...t)), s=SC[id][b];
  const cur={from:true,q:tx('q1',{w1:r.w1,w2:r.w2,k1:tx(id+'.k1'),k2:tx(id+'.k2'),k3:tx(id+'.k3')}),steps:SC[id].map((s,i)=>`${tx(id+'.d'+(i+1))}: ${r.w1}×${s[0]} + ${r.w2}×${s[1]} + ${W3}×${s[2]} = ${t[i]}`),ans:tx('a1',{d:tx(id+'.d'+(b+1)),s:t[b]})};
  const M=pick([[[3,5,2],[5,2,4],[4,4,3]],[[2,4,5],[4,3,3],[5,1,4]],[[5,3,1],[3,4,4],[2,5,3]]]), w=pick([[1,2,3],[3,1,2],[2,2,1]]), S=M.map(x=>x[0]*w[0]+x[1]*w[1]+x[2]*w[2]), bi=S.indexOf(Math.max(...S));
  const q2={q:tx('q2',{a:M[0].join(', '),b:M[1].join(', '),c:M[2].join(', '),w:w.join(', ')}),steps:S.map((v,i)=>'ABC'[i]+': '+M[i].map((x,k)=>x+'×'+w[k]).join(' + ')+' = '+v),ans:tx('a2',{d:'ABC'[bi],s:S[bi]})};
  const st=pick(['c1','c2','c3','k1','k2','k3']);
  const q3={q:tx('q3',{x:tx('st.'+st)}),steps:[tx('s3a'),tx('s3b')],ans:tx(st[0]==='c'?'a3c':'a3k')};
  const V=pick([250,330,500]), rr0=Math.cbrt(V/(2*Math.PI)), A=2*Math.PI*rr0*rr0+2*V/rr0;
  const q4={q:tx('q4',{V}),steps:[tx('s4a'),`r = ∛(${V} ÷ 2π) ≈ ${fmt(rr0,2)} cm, h = 2r ≈ ${fmt(2*rr0,2)} cm`,`A = 2πr² + 2V ÷ r ≈ ${fmt(A,0)} cm²`],ans:tx('a4',{r:fmt(rr0,2),h:fmt(2*rr0,2)})};
  const ch=pick(['water','energy','food']);
  const q5={q:tx('q5.'+ch),steps:[tx('s5'),tx('s5.'+ch)],ans:tx('a5')};
  const d6=pick([10,20,30]);
  const q6={q:tx('q6',{d:d6}),steps:['20 % + 40 % + 30 % + 10 % = 100 %',`${d6} × 0.2 = ${d6*0.2} ; ${d6} × 0.4 = ${d6*0.4} ; ${d6} × 0.3 = ${d6*0.3} ; ${d6} × 0.1 = ${d6*0.1}`],ans:tx('a6',{a:d6*0.2,b:d6*0.4,c:d6*0.3,e:d6*0.1})};
  return [cur,q2,q3,q4,q5,q6];
},
parse(q,nums,setP,x){ const bare=nums.filter(n=>!n.kind&&n.v>=0&&n.v<=5); if(!bare.length) return;
  setP('w1',bare[0].v,'w₁ = '+bare[0].v); if(bare[1]) setP('w2',bare[1].v,'w₂ = '+bare[1].v); bare.slice(0,2).forEach(n=>{ n.kind='used'; }); },
tests:[
  ["en","engineering design: decision matrix for a model bridge, weights 2 and 3","bridge",{"w1":2,"w2":3}],
  ["en","design challenge: clean drinking water for a village, weights 3 and 5","water",{"w1":3,"w2":5}],
  ["en","design a lunch box cooler with a decision matrix, weights 2 and 4","cooler",{"w1":2,"w2":4}],
  ["en","engineering design decision matrix: drink can design with the least metal, weights 4 and 2","can",{"w1":4,"w2":2}],
  ["en","design a homework app with user feedback, weights 1 and 4","app",{"w1":1,"w2":4}],
  ["es","diseño de ingeniería: matriz de decisión para un puente de palitos, pesos 2 y 3","bridge",{"w1":2,"w2":3}],
  ["es","reto de diseño: agua potable para un pueblo, pesos 3 y 5","water",{"w1":3,"w2":5}],
  ["hi","अभियांत्रिकी डिज़ाइन: पुल के लिए निर्णय तालिका, भार 2 और 3","bridge",{"w1":2,"w2":3}],
  ["hi","डिज़ाइन चुनौती: गाँव के लिए साफ़ पीने का पानी, भार 3 और 5","water",{"w1":3,"w2":5}],
  ["te","ఇంజనీరింగ్ డిజైన్: టిఫిన్ డబ్బా చల్లగా, నిర్ణయ పట్టిక, భారాలు 2, 4","cooler",{"w1":2,"w2":4}],
  ["te","డిజైన్: తక్కువ లోహంతో డబ్బా, భారాలు 4, 2","can",{"w1":4,"w2":2}],
  ["ta","பொறியியல் வடிவமைப்பு: வீட்டுப்பாடச் செயலி, பயனர் கருத்து, எடைகள் 1, 4","app",{"w1":1,"w2":4}],
  ["ta","பொறியியல் வடிவமைப்பு: குச்சிப் பாலம் முடிவு அட்டவணை, எடைகள் 2, 3","bridge",{"w1":2,"w2":3}],
  ["kn","ಎಂಜಿನಿಯರಿಂಗ್ ವಿನ್ಯಾಸ: ಹಳ್ಳಿಗೆ ಶುದ್ಧ ಕುಡಿಯುವ ನೀರು, ತೂಕ 3 ಮತ್ತು 5","water",{"w1":3,"w2":5}],
  ["kn","ಎಂಜಿನಿಯರಿಂಗ್ ವಿನ್ಯಾಸ: ಕಡಿಮೆ ಲೋಹದ ಡಬ್ಬ, ತೂಕ 4 ಮತ್ತು 2","can",{"w1":4,"w2":2}],
  ["en","engineering design: a hand warmer that releases heat by a chemical reaction, weights 4 and 1","warmer",{"w1":4,"w2":1}],
  ["en","engineering design: a bike helmet that reduces the collision force, weights 5 and 2","helmet",{"w1":5,"w2":2}],
  ["en","design a solar cooker that traps the most heat, weights 4 and 2","solar",{"w1":4,"w2":2}],
  ["es","diseño de ingeniería: un calentador de manos por reacción química, pesos 4 y 1","warmer",{"w1":4,"w2":1}],
  ["es","diseño de ingeniería: casco de bicicleta que reduce la fuerza del choque, pesos 5 y 2","helmet",{"w1":5,"w2":2}],
  ["es","reto de diseño: cocina solar que atrapa el calor, pesos 4 y 2","solar",{"w1":4,"w2":2}],
  ["hi","डिज़ाइन चुनौती: रासायनिक अभिक्रिया से गरम होने वाला हाथ गरम पैक, भार 4 और 1","warmer",{"w1":4,"w2":1}],
  ["hi","अभियांत्रिकी डिज़ाइन: टक्कर का बल घटाने वाला साइकिल हेलमेट, भार 5 और 2","helmet",{"w1":5,"w2":2}],
  ["hi","डिज़ाइन चुनौती: सौर कुकर जो सबसे अधिक ऊष्मा रोके, भार 4 और 2","solar",{"w1":4,"w2":2}],
  ["te","ఇంజనీరింగ్ డిజైన్: రసాయన చర్యతో వేడెక్కే చేతి వెచ్చని ప్యాక్, భారాలు 4, 1","warmer",{"w1":4,"w2":1}],
  ["te","ఇంజనీరింగ్ డిజైన్: ఢీ బలాన్ని తగ్గించే సైకిల్ హెల్మెట్, భారాలు 5, 2","helmet",{"w1":5,"w2":2}],
  ["te","ఇంజనీరింగ్ డిజైన్: ఎక్కువ వేడిని పట్టే సౌర కుక్కర్, భారాలు 4, 2","solar",{"w1":4,"w2":2}],
  ["ta","பொறியியல் வடிவமைப்பு: வேதிவினையால் சூடாகும் கை வெப்பப் பை, எடைகள் 4, 1","warmer",{"w1":4,"w2":1}],
  ["ta","பொறியியல் வடிவமைப்பு: மோதல் விசையைக் குறைக்கும் மிதிவண்டித் தலைக்கவசம், எடைகள் 5, 2","helmet",{"w1":5,"w2":2}],
  ["ta","பொறியியல் வடிவமைப்பு: அதிக வெப்பம் பிடிக்கும் சூரிய அடுப்பு, எடைகள் 4, 2","solar",{"w1":4,"w2":2}],
  ["kn","ಎಂಜಿನಿಯರಿಂಗ್ ವಿನ್ಯಾಸ: ರಾಸಾಯನಿಕ ಕ್ರಿಯೆಯಿಂದ ಬಿಸಿಯಾಗುವ ಕೈ ಬೆಚ್ಚಗಿನ ಚೀಲ, ತೂಕ 4 ಮತ್ತು 1","warmer",{"w1":4,"w2":1}],
  ["kn","ಎಂಜಿನಿಯರಿಂಗ್ ವಿನ್ಯಾಸ: ಡಿಕ್ಕಿ ಬಲ ತಗ್ಗಿಸುವ ಸೈಕಲ್ ಹೆಲ್ಮೆಟ್, ತೂಕ 5 ಮತ್ತು 2","helmet",{"w1":5,"w2":2}],
  ["kn","ಎಂಜಿನಿಯರಿಂಗ್ ವಿನ್ಯಾಸ: ಹೆಚ್ಚು ಶಾಖ ಹಿಡಿಯುವ ಸೌರ ಒಲೆ, ತೂಕ 4 ಮತ್ತು 2","solar",{"w1":4,"w2":2}]
],
i18n:{
 en:{
  "sw.dn":"design {x} ({d})","sw.task":"Task: {task}. Three designs are rated 1 to 5 on three goals: {k1}, {k2} and {k3}.","sw.weight":"A <b>weight</b> says how much a goal matters (0 to 5; \"{k3}\" is fixed at 2). Score = weight × rating for each goal, added up.","sw.score":"For {dn}: {w1} × {s0} + {w2} × {s1} + 2 × {s2} = <b>{t}</b>.","sw.zero":"A weight of 0 means that goal does not count at all.","sw.all":"All scores: A {a}, B {b}, C {c}.","sw.tie":"A <b>tie</b>: test more or add a goal to decide.","sw.best":"The highest is <b>{dn}</b>: the best balance for what we care about. It must still meet every limit (cost, size, time).","sw.try":"Try it: move the weight of \"{k1}\" and watch the \"best balance\" line change.",
  "name":"Engineering Design: Criteria, Constraints & Decision Matrix",
  "fsub":"S = score of a design, r = its rating (1–5) on each criterion, w = how much that criterion matters; the highest S balances the trade-offs best — if it also meets every constraint",
  "idea":"Engineers solve problems step by step: define the problem with criteria (what success looks like) and constraints (limits such as cost, size, time, safety), generate many ideas, build and test, compare the options fairly with a weighted decision matrix, then improve and test again. Changing the weights shows the trade-offs.",
  "p.w1":"weight of criterion 1","p.w2":"weight of criterion 2",
  "ex.bridge":"🌉 Model bridge from sticks","ex.water":"💧 Clean drinking water for a village","ex.cooler":"🧊 A lunch box that keeps food cool","ex.can":"🥫 A drink can that uses the least metal","ex.app":"📱 A homework app for everyone",
  "bridge.k1":"low cost","bridge.k2":"strength","bridge.k3":"easy to build","bridge.d1":"A: flat beam","bridge.d2":"B: truss","bridge.d3":"C: arch",
  "water.k1":"low cost","water.k2":"removes germs","water.k3":"kind to nature","water.d1":"A: sand filter","water.d2":"B: bottles in sunlight","water.d3":"C: boiling",
  "cooler.k1":"low cost","cooler.k2":"stays cool","cooler.k3":"light to carry","cooler.d1":"A: foam box","cooler.d2":"B: clay pot","cooler.d3":"C: bag with ice pack",
  "can.k1":"least metal","can.k2":"easy to hold","can.k3":"fits the fridge door","can.d1":"A: tall and thin","can.d2":"B: height = 2 × radius","can.d3":"C: short and wide",
  "app.k1":"many features","app.k2":"easy to use","app.k3":"accessible","app.d1":"A: many features","app.d2":"B: simple screens","app.d3":"C: voice and large text",
  "v.best":"highest score",
  "t1":"Weights: {k1} {w1}, {k2} {w2}, {k3} 2. Scores: A {a}, B {b}, C {c}. The best balance is {d}.",
  "t1tie":"Weights: {k1} {w1}, {k2} {w2}, {k3} 2. Scores: A {a}, B {b}, C {c}. There is a tie: test more, or add a criterion, to decide.",
  "t2.bridge":"Define it precisely: the bridge must span 30 cm (constraint), use at most 100 sticks (constraint) and hold as much load as possible (criterion).",
  "t2.water":"A global challenge: break it into smaller problems — find a source, remove dirt, kill germs, store safely, share fairly — and solve each part.",
  "t2.cooler":"Criteria come from users: parents want low cost, students want a light bag. Test each idea with a thermometer and record the data.",
  "t2.can":"For 330 mL, the metal is least when the height equals the diameter (h = 2r ≈ 7.5 cm). Real cans are taller because people also want them easy to hold — a trade-off.",
  "t2.app":"Ratings for 'easy to use' come from testing with real students. Ask users, watch them, then change the design: feedback guides each version.",
  "t3.bridge":"Ask: the truss is strong and the beam is easy. Can we combine the best features of both into a new design?",
  "t3.water":"Ask: which criterion matters most for a family with little money? For a crowded school? Does the winner change?",
  "t3.cooler":"Ask: how would you test 'stays cool' fairly? (Same food, same start temperature, same time, measure every 30 minutes.)",
  "t3.can":"Ask: if the most important thing is saving metal, which design wins? Move the sliders and see.",
  "t3.app":"Ask: who might be left out by design A? How does design C help students with low vision or reading difficulties?",
  "ex.warmer":"🧤 A hand warmer or cold pack (chemical)","ex.helmet":"🪖 A helmet that softens a crash","ex.solar":"☀️ A solar cooker that traps heat","warmer.k1":"big temperature change","warmer.k2":"reusable","warmer.k3":"safe to hold","warmer.d1":"A: iron-powder pack","warmer.d2":"B: reusable gel pack","warmer.d3":"C: salt-and-water pack","helmet.k1":"lowers impact force","helmet.k2":"light to wear","helmet.k3":"low cost","helmet.d1":"A: hard shell only","helmet.d2":"B: shell + foam liner","helmet.d3":"C: thick soft padding","solar.k1":"heats food fast","solar.k2":"low cost","solar.k3":"easy to carry","solar.d1":"A: box with glass lid","solar.d2":"B: foil panel cooker","solar.d3":"C: dish reflector","t2.warmer":"The chemistry: iron powder rusting slowly in air releases heat (exothermic); dissolving some salts in water releases heat, while dissolving ammonium nitrate absorbs heat (a cold pack, endothermic). Test each sealed pack the same way: same mass, same start temperature, record the temperature every minute.","t3.warmer":"Ask: how could you make a pack stay warm longer but never too hot? (Let less air in so the reaction runs slower, or add more insulation.) Packs are sealed; the teacher shows them, and no one opens or mixes chemicals at home.","t2.helmet":"The physics: F = m·Δv ÷ Δt. The foam crushes during the crash and makes the stopping time longer, so the force on the head is smaller. A hard shell alone stops the head too quickly. Test with an egg drop from the same height and improve the design.","t3.helmet":"Ask: why must a helmet be replaced after one hard crash? (Its foam is already crushed and cannot make the stop longer a second time.)","t2.solar":"To increase heat transfer into the food: a black pot absorbs sunlight, a glass lid traps warm air (less convection loss), shiny reflectors send in more sunlight, and insulation below stops conduction out.","t3.solar":"Ask: how would you test the three cookers fairly? (Same water, same sun, same time; record the temperature every 10 minutes and plot the data.)",
  "t4":"The design process: define criteria and constraints → generate ideas → build and test → evaluate with data → improve. Engineers go round this loop many times.",
  "t5":"Teams share the work: a leader, a builder, a tester and a recorder, with a timeline and check-in dates. Document decisions with sketches, tables and notes so others can follow.",
  "q1":"On the board: weights {k1} = {w1}, {k2} = {w2}, {k3} = 2. Use the decision matrix to find the best design.",
  "a1":"{d} with S = {s}",
  "q2":"Ratings (criteria 1, 2, 3): A = {a}; B = {b}; C = {c}. Weights = {w}. Which design scores highest?",
  "a2":"design {d}, S = {s}",
  "q3":"Is this a criterion or a constraint? '{x}'",
  "s3a":"criterion: a goal used to judge how good a design is (more is better)",
  "s3b":"constraint: a limit the design must stay within (pass or fail)",
  "a3c":"a constraint (a limit)","a3k":"a criterion (a goal)",
  "st.c1":"must cost less than ₹500 / $10","st.c2":"must fit inside a 30 cm box","st.c3":"must be finished in 2 weeks","st.k1":"the lighter the better","st.k2":"should look attractive","st.k3":"should hold as much weight as possible",
  "q4":"A can must hold {V} mL (= cm³). Which radius and height use the least metal?",
  "s4a":"metal area A = 2πr² + 2V ÷ r is least when h = 2r, that is r = ∛(V ÷ 2π)",
  "a4":"r ≈ {r} cm, h ≈ {h} cm",
  "q5.water":"Break the challenge 'safe drinking water for a village' into smaller problems.",
  "q5.energy":"Break the challenge 'electricity for a remote school' into smaller problems.",
  "q5.food":"Break the challenge 'keeping vegetables fresh at a market without a fridge' into smaller problems.",
  "s5":"ask: what must happen first, next and last? who uses it? what are the limits?",
  "s5.water":"source → remove dirt → kill germs → store safely → share fairly","s5.energy":"how much energy is needed → which source (sun, wind) → store it → wire it safely → maintain it","s5.food":"why food spoils → keep it cool (shade, evaporation) → keep air flowing → protect from pests → test how long it lasts",
  "a5":"a list of smaller problems, each simple enough to test and solve",
  "q6":"A team has {d} days for a project: plan 20 %, build 40 %, test and improve 30 %, present 10 %. How many days for each?",
  "a6":"plan {a}, build {b}, test {c}, present {e} days",
  "c.s1":"define","c.s2":"ideas","c.s3":"build, test","c.s4":"evaluate","c.s5":"improve","c.repeat":"repeat the loop","c.crit":"criterion","c.win":"best balance"
 },
 es:{
  "sw.dn":"el diseño {x} ({d})","sw.task":"Tarea: {task}. Se califican tres diseños del 1 al 5 en tres objetivos: {k1}, {k2} y {k3}.","sw.weight":"Un <b>peso</b> dice cuánto importa un objetivo (de 0 a 5; \"{k3}\" está fijo en 2). Puntuación = peso × calificación de cada objetivo, todo sumado.","sw.score":"Para {dn}: {w1} × {s0} + {w2} × {s1} + 2 × {s2} = <b>{t}</b>.","sw.zero":"Un peso de 0 significa que ese objetivo no cuenta para nada.","sw.all":"Todas las puntuaciones: A {a}, B {b}, C {c}.","sw.tie":"Un <b>empate</b>: prueba más o añade un objetivo para decidir.","sw.best":"La más alta es <b>{dn}</b>: el mejor equilibrio para lo que nos importa. Aun así debe cumplir todos los límites (costo, tamaño, tiempo).","sw.try":"Pruébalo: mueve el peso de \"{k1}\" y mira cómo cambia la línea del \"mejor equilibrio\".",
  "name":"Diseño de ingeniería: criterios, restricciones y matriz de decisión",
  "fsub":"S = puntuación de un diseño, r = su valoración (1–5) en cada criterio, w = cuánto importa ese criterio; la S más alta equilibra mejor las ventajas y desventajas, si además cumple todas las restricciones",
  "idea":"Los ingenieros resuelven problemas paso a paso: definen el problema con criterios (cómo se ve el éxito) y restricciones (límites de costo, tamaño, tiempo, seguridad), generan muchas ideas, construyen y prueban, comparan las opciones con una matriz de decisión ponderada y luego mejoran y vuelven a probar. Cambiar los pesos muestra los compromisos.",
  "p.w1":"peso del criterio 1","p.w2":"peso del criterio 2",
  "ex.bridge":"🌉 Puente de palitos","ex.water":"💧 Agua potable para un pueblo","ex.cooler":"🧊 Una lonchera que mantiene fría la comida","ex.can":"🥫 Una lata que usa el mínimo de metal","ex.app":"📱 Una app de tareas para todos",
  "bridge.k1":"bajo costo","bridge.k2":"resistencia","bridge.k3":"fácil de construir","bridge.d1":"A: viga plana","bridge.d2":"B: armadura","bridge.d3":"C: arco",
  "water.k1":"bajo costo","water.k2":"elimina gérmenes","water.k3":"cuida la naturaleza","water.d1":"A: filtro de arena","water.d2":"B: botellas al sol","water.d3":"C: hervir",
  "cooler.k1":"bajo costo","cooler.k2":"se mantiene fría","cooler.k3":"ligera","cooler.d1":"A: caja de espuma","cooler.d2":"B: olla de barro","cooler.d3":"C: bolsa con hielo",
  "can.k1":"menos metal","can.k2":"fácil de agarrar","can.k3":"cabe en la puerta del refri","can.d1":"A: alta y delgada","can.d2":"B: altura = 2 × radio","can.d3":"C: baja y ancha",
  "app.k1":"muchas funciones","app.k2":"fácil de usar","app.k3":"accesible","app.d1":"A: muchas funciones","app.d2":"B: pantallas simples","app.d3":"C: voz y letra grande",
  "v.best":"mayor puntuación",
  "t1":"Pesos: {k1} {w1}, {k2} {w2}, {k3} 2. Puntuaciones: A {a}, B {b}, C {c}. El mejor equilibrio es {d}.",
  "t1tie":"Pesos: {k1} {w1}, {k2} {w2}, {k3} 2. Puntuaciones: A {a}, B {b}, C {c}. Hay empate: prueba más o añade un criterio para decidir.",
  "t2.bridge":"Defínelo con precisión: el puente debe cubrir 30 cm (restricción), usar como máximo 100 palitos (restricción) y aguantar la mayor carga posible (criterio).",
  "t2.water":"Un reto global: divídelo en problemas más pequeños —encontrar la fuente, quitar la suciedad, eliminar gérmenes, guardar con seguridad, repartir con justicia— y resuelve cada parte.",
  "t2.cooler":"Los criterios vienen de los usuarios: los padres quieren bajo costo, los estudiantes una bolsa ligera. Prueba cada idea con un termómetro y anota los datos.",
  "t2.can":"Para 330 mL, el metal es mínimo cuando la altura es igual al diámetro (h = 2r ≈ 7,5 cm). Las latas reales son más altas porque también deben ser fáciles de agarrar: un compromiso.",
  "t2.app":"Las valoraciones de «fácil de usar» salen de pruebas con estudiantes reales. Pregunta a los usuarios, obsérvalos y cambia el diseño: la retroalimentación guía cada versión.",
  "t3.bridge":"Pregunta: la armadura es fuerte y la viga es fácil. ¿Podemos combinar lo mejor de ambas en un diseño nuevo?",
  "t3.water":"Pregunta: ¿qué criterio importa más a una familia con poco dinero? ¿Y a una escuela llena? ¿Cambia el ganador?",
  "t3.cooler":"Pregunta: ¿cómo probarías «se mantiene fría» de forma justa? (Misma comida, misma temperatura inicial, mismo tiempo, medir cada 30 minutos.)",
  "t3.can":"Pregunta: si lo más importante es ahorrar metal, ¿qué diseño gana? Mueve los deslizadores y observa.",
  "t3.app":"Pregunta: ¿a quién podría dejar fuera el diseño A? ¿Cómo ayuda el diseño C a estudiantes con baja visión o dificultades de lectura?",
  "ex.warmer":"🧤 Un calentador de manos o compresa fría (química)","ex.helmet":"🪖 Un casco que suaviza el choque","ex.solar":"☀️ Una cocina solar que atrapa el calor","warmer.k1":"gran cambio de temperatura","warmer.k2":"reutilizable","warmer.k3":"seguro en la mano","warmer.d1":"A: bolsa de polvo de hierro","warmer.d2":"B: bolsa de gel reutilizable","warmer.d3":"C: bolsa de sal y agua","helmet.k1":"reduce la fuerza del golpe","helmet.k2":"ligero","helmet.k3":"bajo costo","helmet.d1":"A: solo carcasa dura","helmet.d2":"B: carcasa + espuma","helmet.d3":"C: relleno grueso y blando","solar.k1":"calienta rápido","solar.k2":"bajo costo","solar.k3":"fácil de llevar","solar.d1":"A: caja con tapa de vidrio","solar.d2":"B: panel de aluminio","solar.d3":"C: reflector parabólico","t2.warmer":"La química: el polvo de hierro se oxida despacio en el aire y libera calor (exotérmica); al disolver algunas sales en agua se libera calor, y al disolver nitrato de amonio se absorbe calor (compresa fría, endotérmica). Prueba cada bolsa cerrada igual: misma masa, misma temperatura inicial, anota la temperatura cada minuto.","t3.warmer":"Pregunta: ¿cómo lograr que la bolsa dure caliente más tiempo sin quemar? (Dejar entrar menos aire para que la reacción vaya más lenta, o aislar más.) Las bolsas vienen cerradas; las muestra el docente y nadie abre ni mezcla químicos en casa.","t2.helmet":"La física: F = m·Δv ÷ Δt. La espuma se aplasta durante el choque y alarga el tiempo de frenado, así la fuerza sobre la cabeza es menor. Una carcasa dura sola frena la cabeza demasiado rápido. Prueba con un huevo que cae desde la misma altura y mejora el diseño.","t3.helmet":"Pregunta: ¿por qué hay que cambiar el casco después de un golpe fuerte? (La espuma ya está aplastada y no puede alargar el frenado otra vez.)","t2.solar":"Para aumentar el calor que llega a la comida: una olla negra absorbe la luz solar, una tapa de vidrio atrapa el aire caliente (menos pérdida por convección), los reflectores brillantes envían más luz y el aislante de abajo evita la conducción hacia fuera.","t3.solar":"Pregunta: ¿cómo probarías las tres cocinas de forma justa? (Misma agua, mismo sol, mismo tiempo; anota la temperatura cada 10 minutos y grafica los datos.)",
  "t4":"El proceso de diseño: definir criterios y restricciones → generar ideas → construir y probar → evaluar con datos → mejorar. Los ingenieros recorren este ciclo muchas veces.",
  "t5":"Los equipos reparten el trabajo: un líder, un constructor, un probador y un registrador, con un calendario y fechas de revisión. Documenta las decisiones con bocetos, tablas y notas para que otros puedan seguirlas.",
  "q1":"En la pizarra: pesos {k1} = {w1}, {k2} = {w2}, {k3} = 2. Usa la matriz de decisión para hallar el mejor diseño.",
  "a1":"{d} con S = {s}",
  "q2":"Valoraciones (criterios 1, 2, 3): A = {a}; B = {b}; C = {c}. Pesos = {w}. ¿Qué diseño obtiene la puntuación más alta?",
  "a2":"diseño {d}, S = {s}",
  "q3":"¿Es esto un criterio o una restricción? «{x}»",
  "s3a":"criterio: una meta para juzgar qué tan bueno es un diseño (más es mejor)",
  "s3b":"restricción: un límite que el diseño debe respetar (cumple o no cumple)",
  "a3c":"una restricción (un límite)","a3k":"un criterio (una meta)",
  "st.c1":"debe costar menos de 10 dólares / 500 rupias","st.c2":"debe caber en una caja de 30 cm","st.c3":"debe terminarse en 2 semanas","st.k1":"cuanto más ligero, mejor","st.k2":"debería verse atractivo","st.k3":"debería aguantar el mayor peso posible",
  "q4":"Una lata debe contener {V} mL (= cm³). ¿Qué radio y altura usan el mínimo de metal?",
  "s4a":"el área de metal A = 2πr² + 2V ÷ r es mínima cuando h = 2r, es decir r = ∛(V ÷ 2π)",
  "a4":"r ≈ {r} cm, h ≈ {h} cm",
  "q5.water":"Divide el reto «agua potable segura para un pueblo» en problemas más pequeños.",
  "q5.energy":"Divide el reto «electricidad para una escuela aislada» en problemas más pequeños.",
  "q5.food":"Divide el reto «mantener frescas las verduras en un mercado sin refrigerador» en problemas más pequeños.",
  "s5":"pregunta: ¿qué debe pasar primero, después y al final? ¿quién lo usa? ¿cuáles son los límites?",
  "s5.water":"fuente → quitar suciedad → eliminar gérmenes → guardar seguro → repartir con justicia","s5.energy":"cuánta energía se necesita → qué fuente (sol, viento) → almacenarla → cablear con seguridad → mantenerla","s5.food":"por qué se estropea → mantener fresco (sombra, evaporación) → que circule el aire → proteger de plagas → probar cuánto dura",
  "a5":"una lista de problemas más pequeños, cada uno fácil de probar y resolver",
  "q6":"Un equipo tiene {d} días para un proyecto: planear 20 %, construir 40 %, probar y mejorar 30 %, presentar 10 %. ¿Cuántos días para cada parte?",
  "a6":"planear {a}, construir {b}, probar {c}, presentar {e} días",
  "c.s1":"definir","c.s2":"ideas","c.s3":"construir, probar","c.s4":"evaluar","c.s5":"mejorar","c.repeat":"repetir el ciclo","c.crit":"criterio","c.win":"mejor equilibrio"
 },
 hi:{
  "sw.dn":"डिज़ाइन {x} ({d})","sw.task":"काम: {task}। तीन डिज़ाइनों को तीन लक्ष्यों पर 1 से 5 तक अंक दिए जाते हैं: {k1}, {k2} और {k3}।","sw.weight":"<b>भार</b> बताता है कि कोई लक्ष्य कितना मायने रखता है (0 से 5; \"{k3}\" 2 पर तय है)। अंक = हर लक्ष्य के लिए भार × रेटिंग, सब जोड़कर।","sw.score":"{dn} के लिए: {w1} × {s0} + {w2} × {s1} + 2 × {s2} = <b>{t}</b>।","sw.zero":"0 भार का मतलब है कि वह लक्ष्य बिल्कुल नहीं गिना जाता।","sw.all":"सभी अंक: क {a}, ख {b}, ग {c}।","sw.tie":"<b>बराबरी</b>: फ़ैसले के लिए और परखिए या एक लक्ष्य जोड़िए।","sw.best":"सबसे ज़्यादा <b>{dn}</b> के हैं: जिसकी हमें परवाह है उसके लिए सबसे अच्छा संतुलन। फिर भी उसे हर सीमा (लागत, आकार, समय) पूरी करनी होगी।","sw.try":"करके देखिए: \"{k1}\" का भार खिसकाइए और \"सबसे अच्छा संतुलन\" वाली पंक्ति बदलते देखिए।",
  "name":"अभियांत्रिकी डिज़ाइन: मानदंड, बाधाएँ और निर्णय तालिका",
  "fsub":"S = डिज़ाइन का अंक, r = हर मानदंड पर उसकी रेटिंग (1–5), w = वह मानदंड कितना महत्वपूर्ण है; सबसे बड़ा S लाभ-हानि का सबसे अच्छा संतुलन है — अगर वह हर बाधा भी पूरी करे",
  "idea":"अभियंता समस्याएँ चरण-दर-चरण हल करते हैं: मानदंड (सफलता कैसी दिखेगी) और बाधाओं (लागत, आकार, समय, सुरक्षा जैसी सीमाएँ) के साथ समस्या परिभाषित करते हैं, कई विचार सोचते हैं, बनाकर परखते हैं, भारित निर्णय तालिका से विकल्पों की निष्पक्ष तुलना करते हैं, फिर सुधारकर दोबारा परखते हैं। भार बदलने से लाभ-हानि का संतुलन दिखता है।",
  "p.w1":"मानदंड 1 का भार","p.w2":"मानदंड 2 का भार",
  "ex.bridge":"🌉 तीलियों का मॉडल पुल","ex.water":"💧 गाँव के लिए साफ़ पीने का पानी","ex.cooler":"🧊 खाना ठंडा रखने वाला टिफ़िन","ex.can":"🥫 सबसे कम धातु वाला पेय डिब्बा","ex.app":"📱 सबके लिए गृहकार्य ऐप",
  "bridge.k1":"कम लागत","bridge.k2":"मज़बूती","bridge.k3":"बनाने में आसान","bridge.d1":"क: सपाट धरन","bridge.d2":"ख: कैंची ढाँचा","bridge.d3":"ग: मेहराब",
  "water.k1":"कम लागत","water.k2":"कीटाणु हटाए","water.k3":"प्रकृति के अनुकूल","water.d1":"क: रेत छन्नी","water.d2":"ख: धूप में बोतलें","water.d3":"ग: उबालना",
  "cooler.k1":"कम लागत","cooler.k2":"ठंडा रहे","cooler.k3":"हल्का","cooler.d1":"क: फ़ोम का डिब्बा","cooler.d2":"ख: मिट्टी का घड़ा","cooler.d3":"ग: बर्फ़ के पैक वाला थैला",
  "can.k1":"सबसे कम धातु","can.k2":"पकड़ने में आसान","can.k3":"फ़्रिज के दरवाज़े में आए","can.d1":"क: लंबा और पतला","can.d2":"ख: ऊँचाई = 2 × त्रिज्या","can.d3":"ग: छोटा और चौड़ा",
  "app.k1":"कई सुविधाएँ","app.k2":"इस्तेमाल में आसान","app.k3":"सबके लिए सुगम","app.d1":"क: कई सुविधाएँ","app.d2":"ख: सरल स्क्रीन","app.d3":"ग: आवाज़ और बड़े अक्षर",
  "v.best":"सबसे अधिक अंक",
  "t1":"भार: {k1} {w1}, {k2} {w2}, {k3} 2। अंक: क {a}, ख {b}, ग {c}। सबसे अच्छा संतुलन {d} है।",
  "t1tie":"भार: {k1} {w1}, {k2} {w2}, {k3} 2। अंक: क {a}, ख {b}, ग {c}। बराबरी है: फ़ैसले के लिए और परखो या एक मानदंड जोड़ो।",
  "t2.bridge":"साफ़ परिभाषित करो: पुल को 30 cm पार करना है (बाधा), अधिकतम 100 तीलियाँ लगें (बाधा), और जितना हो सके उतना भार उठाए (मानदंड)।",
  "t2.water":"एक वैश्विक चुनौती: इसे छोटी समस्याओं में बाँटो — स्रोत ढूँढो, गंदगी हटाओ, कीटाणु मारो, सुरक्षित रखो, बराबर बाँटो — और हर भाग हल करो।",
  "t2.cooler":"मानदंड उपयोगकर्ताओं से आते हैं: माता-पिता कम लागत चाहते हैं, विद्यार्थी हल्का थैला। हर विचार को तापमापी से परखो और आँकड़े लिखो।",
  "t2.can":"330 mL के लिए धातु तब सबसे कम लगती है जब ऊँचाई व्यास के बराबर हो (h = 2r ≈ 7.5 cm)। असली डिब्बे लंबे होते हैं क्योंकि लोग पकड़ने में आसानी भी चाहते हैं — एक समझौता।",
  "t2.app":"'इस्तेमाल में आसान' के अंक असली विद्यार्थियों के साथ परखकर मिलते हैं। उपयोगकर्ताओं से पूछो, उन्हें देखो, फिर डिज़ाइन बदलो: प्रतिक्रिया हर संस्करण को दिशा देती है।",
  "t3.bridge":"पूछो: कैंची ढाँचा मज़बूत है और धरन आसान। क्या दोनों की अच्छी बातें मिलाकर नया डिज़ाइन बना सकते हैं?",
  "t3.water":"पूछो: कम पैसे वाले परिवार के लिए कौन-सा मानदंड सबसे ज़रूरी है? भीड़ वाले विद्यालय के लिए? क्या विजेता बदलता है?",
  "t3.cooler":"पूछो: 'ठंडा रहे' को निष्पक्ष कैसे परखोगे? (वही खाना, वही शुरुआती तापमान, वही समय, हर 30 मिनट पर नापो।)",
  "t3.can":"पूछो: अगर धातु बचाना सबसे ज़रूरी हो तो कौन-सा डिज़ाइन जीतता है? स्लाइडर खिसकाकर देखो।",
  "t3.app":"पूछो: डिज़ाइन क से कौन छूट सकता है? डिज़ाइन ग कम दृष्टि या पढ़ने में कठिनाई वाले विद्यार्थियों की कैसे मदद करता है?",
  "ex.warmer":"🧤 हाथ गरम करने वाला या ठंडा पैक (रासायनिक)","ex.helmet":"🪖 टक्कर को नरम करने वाला हेलमेट","ex.solar":"☀️ ऊष्मा रोकने वाला सौर कुकर","warmer.k1":"ताप में बड़ा बदलाव","warmer.k2":"दोबारा उपयोग","warmer.k3":"पकड़ने में सुरक्षित","warmer.d1":"क: लोहे के चूर्ण का पैक","warmer.d2":"ख: दोबारा चलने वाला जेल पैक","warmer.d3":"ग: लवण और पानी का पैक","helmet.k1":"टक्कर का बल घटाए","helmet.k2":"पहनने में हल्का","helmet.k3":"कम लागत","helmet.d1":"क: केवल कठोर खोल","helmet.d2":"ख: खोल + फ़ोम परत","helmet.d3":"ग: मोटी नरम गद्दी","solar.k1":"खाना जल्दी गरम","solar.k2":"कम लागत","solar.k3":"ले जाने में आसान","solar.d1":"क: काँच के ढक्कन वाला डिब्बा","solar.d2":"ख: पन्नी पैनल कुकर","solar.d3":"ग: अवतल परावर्तक","t2.warmer":"रसायन: लोहे का चूर्ण हवा में धीरे-धीरे जंग खाकर ऊष्मा देता है (ऊष्माक्षेपी); कुछ लवण पानी में घुलकर ऊष्मा देते हैं, जबकि अमोनियम नाइट्रेट घुलकर ऊष्मा लेता है (ठंडा पैक, ऊष्माशोषी)। हर बंद पैक को एक ही तरह परखो: वही द्रव्यमान, वही शुरुआती ताप, हर मिनट ताप लिखो।","t3.warmer":"पूछो: पैक देर तक गरम कैसे रहे पर कभी ज़्यादा गरम न हो? (कम हवा जाने दो ताकि अभिक्रिया धीमी हो, या ऊष्मारोधी परत बढ़ाओ।) पैक बंद रहते हैं; शिक्षक दिखाते हैं, घर पर कोई रसायन न खोले न मिलाए।","t2.helmet":"भौतिकी: F = m·Δv ÷ Δt। टक्कर में फ़ोम दबकर रुकने का समय बढ़ाता है, इसलिए सिर पर बल कम होता है। केवल कठोर खोल सिर को बहुत जल्दी रोक देता है। एक ही ऊँचाई से अंडा गिराकर परखो और डिज़ाइन सुधारो।","t3.helmet":"पूछो: एक ज़ोरदार टक्कर के बाद हेलमेट क्यों बदलना चाहिए? (उसका फ़ोम पहले ही दब चुका है और दोबारा रुकने का समय नहीं बढ़ा सकता।)","t2.solar":"खाने तक अधिक ऊष्मा पहुँचाने के लिए: काला बर्तन धूप सोखता है, काँच का ढक्कन गरम हवा रोकता है (संवहन से कम हानि), चमकीले परावर्तक अधिक धूप भेजते हैं और नीचे की ऊष्मारोधी परत चालन से हानि रोकती है।","t3.solar":"पूछो: तीनों कुकरों को निष्पक्ष कैसे परखोगे? (वही पानी, वही धूप, वही समय; हर 10 मिनट पर ताप लिखो और ग्राफ़ बनाओ।)",
  "t4":"डिज़ाइन प्रक्रिया: मानदंड और बाधाएँ तय करो → विचार सोचो → बनाओ और परखो → आँकड़ों से मूल्यांकन करो → सुधारो। अभियंता यह चक्र कई बार घूमते हैं।",
  "t5":"टीमें काम बाँटती हैं: एक नेता, एक निर्माता, एक परीक्षक और एक लेखक, समय-सारणी और जाँच की तिथियों के साथ। फ़ैसलों को रेखाचित्र, तालिका और टिप्पणियों से दर्ज करो ताकि दूसरे समझ सकें।",
  "q1":"बोर्ड पर: भार {k1} = {w1}, {k2} = {w2}, {k3} = 2। निर्णय तालिका से सबसे अच्छा डिज़ाइन ज्ञात करो।",
  "a1":"{d}, S = {s}",
  "q2":"रेटिंग (मानदंड 1, 2, 3): A = {a}; B = {b}; C = {c}। भार = {w}। किस डिज़ाइन के सबसे अधिक अंक हैं?",
  "a2":"डिज़ाइन {d}, S = {s}",
  "q3":"यह मानदंड है या बाधा? '{x}'",
  "s3a":"मानदंड: डिज़ाइन कितना अच्छा है, यह आँकने का लक्ष्य (जितना ज़्यादा उतना अच्छा)",
  "s3b":"बाधा: वह सीमा जिसके भीतर डिज़ाइन को रहना ही है (पास या फ़ेल)",
  "a3c":"बाधा (एक सीमा)","a3k":"मानदंड (एक लक्ष्य)",
  "st.c1":"लागत ₹500 से कम होनी चाहिए","st.c2":"30 cm के डिब्बे में समाना चाहिए","st.c3":"2 सप्ताह में पूरा होना चाहिए","st.k1":"जितना हल्का उतना अच्छा","st.k2":"सुंदर दिखना चाहिए","st.k3":"जितना हो सके ज़्यादा भार उठाए",
  "q4":"एक डिब्बे में {V} mL (= cm³) आना चाहिए। कौन-सी त्रिज्या और ऊँचाई सबसे कम धातु लेती है?",
  "s4a":"धातु का क्षेत्रफल A = 2πr² + 2V ÷ r तब सबसे कम है जब h = 2r, यानी r = ∛(V ÷ 2π)",
  "a4":"r ≈ {r} cm, h ≈ {h} cm",
  "q5.water":"'गाँव के लिए सुरक्षित पीने का पानी' चुनौती को छोटी समस्याओं में बाँटो।",
  "q5.energy":"'दूरदराज़ विद्यालय के लिए बिजली' चुनौती को छोटी समस्याओं में बाँटो।",
  "q5.food":"'बिना फ़्रिज के बाज़ार में सब्ज़ियाँ ताज़ा रखना' चुनौती को छोटी समस्याओं में बाँटो।",
  "s5":"पूछो: पहले, फिर और अंत में क्या होना चाहिए? कौन इस्तेमाल करेगा? सीमाएँ क्या हैं?",
  "s5.water":"स्रोत → गंदगी हटाओ → कीटाणु मारो → सुरक्षित रखो → बराबर बाँटो","s5.energy":"कितनी ऊर्जा चाहिए → कौन-सा स्रोत (सूर्य, पवन) → संग्रह करो → सुरक्षित तार लगाओ → रखरखाव","s5.food":"खाना क्यों खराब होता है → ठंडा रखो (छाया, वाष्पन) → हवा चलती रहे → कीटों से बचाओ → परखो कितने दिन चलता है",
  "a5":"छोटी समस्याओं की सूची, हर एक इतनी सरल कि परखी और हल की जा सके",
  "q6":"एक टीम के पास परियोजना के लिए {d} दिन हैं: योजना 20 %, निर्माण 40 %, परखना और सुधारना 30 %, प्रस्तुति 10 %। हर भाग के लिए कितने दिन?",
  "a6":"योजना {a}, निर्माण {b}, परख {c}, प्रस्तुति {e} दिन",
  "c.s1":"परिभाषित","c.s2":"विचार","c.s3":"बनाओ, परखो","c.s4":"मूल्यांकन","c.s5":"सुधारो","c.repeat":"चक्र दोहराओ","c.crit":"मानदंड","c.win":"सबसे अच्छा संतुलन"
 },
 te:{
  "sw.dn":"డిజైన్ {x} ({d})","sw.task":"పని: {task}. మూడు డిజైన్లకు మూడు లక్ష్యాలపై 1 నుంచి 5 వరకు రేటింగ్ ఇస్తారు: {k1}, {k2}, {k3}.","sw.weight":"<b>భారం</b> ఒక లక్ష్యం ఎంత ముఖ్యమో చెబుతుంది (0 నుంచి 5; \"{k3}\" 2 వద్ద స్థిరం). స్కోరు = ప్రతి లక్ష్యానికి భారం × రేటింగ్, అన్నీ కలిపి.","sw.score":"{dn} కోసం: {w1} × {s0} + {w2} × {s1} + 2 × {s2} = <b>{t}</b>.","sw.zero":"భారం 0 అంటే ఆ లక్ష్యం అస్సలు లెక్కలోకి రాదు.","sw.all":"అన్ని స్కోర్లు: అ {a}, ఆ {b}, ఇ {c}.","sw.tie":"<b>సమానం</b>: నిర్ణయించడానికి ఇంకా పరీక్షించండి లేదా ఒక లక్ష్యం చేర్చండి.","sw.best":"అత్యధికం <b>{dn}</b>: మనం పట్టించుకునే వాటికి ఉత్తమ సమతుల్యత. అయినా అది ప్రతి పరిమితిని (ఖర్చు, పరిమాణం, సమయం) తీర్చాలి.","sw.try":"ప్రయత్నించండి: \"{k1}\" భారాన్ని కదిలించి \"ఉత్తమ సమతుల్యత\" పంక్తి మారడం చూడండి.",
  "name":"ఇంజనీరింగ్ డిజైన్: ప్రమాణాలు, పరిమితులు, నిర్ణయ పట్టిక",
  "fsub":"S = డిజైన్ స్కోరు, r = ప్రతి ప్రమాణంపై దాని రేటింగ్ (1–5), w = ఆ ప్రమాణం ఎంత ముఖ్యం; అత్యధిక S లాభనష్టాల ఉత్తమ సమతుల్యత — అది ప్రతి పరిమితినీ నెరవేర్చితే",
  "idea":"ఇంజనీర్లు సమస్యలను దశలవారీగా పరిష్కరిస్తారు: ప్రమాణాలు (విజయం ఎలా ఉంటుంది), పరిమితులు (ఖర్చు, పరిమాణం, సమయం, భద్రత వంటి హద్దులు)తో సమస్యను నిర్వచిస్తారు, చాలా ఆలోచనలు సృష్టిస్తారు, నిర్మించి పరీక్షిస్తారు, భారిత నిర్ణయ పట్టికతో ఎంపికలను న్యాయంగా పోలుస్తారు, తర్వాత మెరుగుపరిచి మళ్ళీ పరీక్షిస్తారు. భారాలు మార్చితే లాభనష్టాల సమతుల్యత కనిపిస్తుంది.",
  "p.w1":"ప్రమాణం 1 భారం","p.w2":"ప్రమాణం 2 భారం",
  "ex.bridge":"🌉 పుల్లలతో నమూనా వంతెన","ex.water":"💧 గ్రామానికి శుద్ధమైన తాగునీరు","ex.cooler":"🧊 ఆహారాన్ని చల్లగా ఉంచే టిఫిన్ డబ్బా","ex.can":"🥫 తక్కువ లోహం వాడే పానీయ డబ్బా","ex.app":"📱 అందరికీ ఇంటిపని యాప్",
  "bridge.k1":"తక్కువ ఖర్చు","bridge.k2":"బలం","bridge.k3":"కట్టడం సులభం","bridge.d1":"అ: చదునైన దూలం","bridge.d2":"ఆ: త్రికోణ చట్రం","bridge.d3":"ఇ: వంపు",
  "water.k1":"తక్కువ ఖర్చు","water.k2":"క్రిములను తొలగిస్తుంది","water.k3":"ప్రకృతికి మేలు","water.d1":"అ: ఇసుక వడపోత","water.d2":"ఆ: ఎండలో సీసాలు","water.d3":"ఇ: మరిగించడం",
  "cooler.k1":"తక్కువ ఖర్చు","cooler.k2":"చల్లగా ఉంటుంది","cooler.k3":"తేలిక","cooler.d1":"అ: ఫోమ్ పెట్టె","cooler.d2":"ఆ: మట్టి కుండ","cooler.d3":"ఇ: మంచు ప్యాక్ సంచి",
  "can.k1":"తక్కువ లోహం","can.k2":"పట్టుకోవడం సులభం","can.k3":"ఫ్రిజ్ తలుపులో పడుతుంది","can.d1":"అ: పొడవు, సన్నం","can.d2":"ఆ: ఎత్తు = 2 × వ్యాసార్ధం","can.d3":"ఇ: పొట్టి, వెడల్పు",
  "app.k1":"చాలా సౌకర్యాలు","app.k2":"వాడటం సులభం","app.k3":"అందరికీ అందుబాటు","app.d1":"అ: చాలా సౌకర్యాలు","app.d2":"ఆ: సరళమైన తెరలు","app.d3":"ఇ: గొంతు, పెద్ద అక్షరాలు",
  "v.best":"అత్యధిక స్కోరు",
  "t1":"భారాలు: {k1} {w1}, {k2} {w2}, {k3} 2. స్కోర్లు: అ {a}, ఆ {b}, ఇ {c}. ఉత్తమ సమతుల్యత {d}.",
  "t1tie":"భారాలు: {k1} {w1}, {k2} {w2}, {k3} 2. స్కోర్లు: అ {a}, ఆ {b}, ఇ {c}. సమానంగా ఉన్నాయి: నిర్ణయానికి ఇంకా పరీక్షించండి లేదా ఒక ప్రమాణం చేర్చండి.",
  "t2.bridge":"ఖచ్చితంగా నిర్వచించండి: వంతెన 30 cm దాటాలి (పరిమితి), గరిష్ఠంగా 100 పుల్లలు వాడాలి (పరిమితి), వీలైనంత ఎక్కువ బరువు మోయాలి (ప్రమాణం).",
  "t2.water":"ఒక ప్రపంచ సవాలు: దాన్ని చిన్న సమస్యలుగా విడగొట్టండి — మూలం వెతకడం, మురికి తొలగించడం, క్రిములను చంపడం, సురక్షితంగా నిల్వ, న్యాయంగా పంపిణీ — ప్రతి భాగాన్ని పరిష్కరించండి.",
  "t2.cooler":"ప్రమాణాలు వాడుకదారుల నుంచి వస్తాయి: తల్లిదండ్రులు తక్కువ ఖర్చు, విద్యార్థులు తేలికైన సంచి కోరతారు. ప్రతి ఆలోచనను ఉష్ణమాపకంతో పరీక్షించి డేటా రాయండి.",
  "t2.can":"330 mL కి, ఎత్తు వ్యాసానికి సమానమైనప్పుడు లోహం తక్కువ (h = 2r ≈ 7.5 cm). నిజమైన డబ్బాలు పొడవుగా ఉంటాయి ఎందుకంటే పట్టుకోవడం సులభంగా ఉండాలని ప్రజలు కోరతారు — ఒక సర్దుబాటు.",
  "t2.app":"'వాడటం సులభం' రేటింగ్‌లు నిజమైన విద్యార్థులతో పరీక్షించి వస్తాయి. వాడుకదారులను అడగండి, గమనించండి, తర్వాత డిజైన్ మార్చండి: అభిప్రాయమే ప్రతి వెర్షన్‌కు దారి.",
  "t3.bridge":"అడగండి: త్రికోణ చట్రం బలంగా ఉంది, దూలం సులభం. రెండింటి మంచి లక్షణాలు కలిపి కొత్త డిజైన్ చేయగలమా?",
  "t3.water":"అడగండి: తక్కువ డబ్బు ఉన్న కుటుంబానికి ఏ ప్రమాణం ముఖ్యం? రద్దీ బడికి? విజేత మారుతుందా?",
  "t3.cooler":"అడగండి: 'చల్లగా ఉంటుంది' ని న్యాయంగా ఎలా పరీక్షిస్తారు? (అదే ఆహారం, అదే ప్రారంభ ఉష్ణోగ్రత, అదే సమయం, ప్రతి 30 నిమిషాలకు కొలత.)",
  "t3.can":"అడగండి: లోహం ఆదా అత్యంత ముఖ్యమైతే ఏ డిజైన్ గెలుస్తుంది? స్లైడర్‌లు జరిపి చూడండి.",
  "t3.app":"అడగండి: డిజైన్ అ వల్ల ఎవరు వెనుకబడవచ్చు? తక్కువ చూపు లేదా చదవడంలో ఇబ్బంది ఉన్న విద్యార్థులకు డిజైన్ ఇ ఎలా సహాయపడుతుంది?",
  "ex.warmer":"🧤 చేతి వెచ్చని ప్యాక్ లేదా చల్లని ప్యాక్ (రసాయన)","ex.helmet":"🪖 ఢీని మెత్తబరిచే హెల్మెట్","ex.solar":"☀️ వేడిని పట్టి ఉంచే సౌర కుక్కర్","warmer.k1":"ఉష్ణోగ్రతలో పెద్ద మార్పు","warmer.k2":"మళ్లీ వాడవచ్చు","warmer.k3":"పట్టుకోవడానికి సురక్షితం","warmer.d1":"అ: ఇనుప పొడి ప్యాక్","warmer.d2":"ఆ: మళ్లీ వాడే జెల్ ప్యాక్","warmer.d3":"ఇ: లవణం, నీటి ప్యాక్","helmet.k1":"ఢీ బలం తగ్గిస్తుంది","helmet.k2":"తేలిక","helmet.k3":"తక్కువ ఖర్చు","helmet.d1":"అ: గట్టి కవచం మాత్రమే","helmet.d2":"ఆ: కవచం + ఫోమ్ పొర","helmet.d3":"ఇ: మందమైన మెత్తని పరుపు","solar.k1":"ఆహారం త్వరగా వేడి","solar.k2":"తక్కువ ఖర్చు","solar.k3":"తీసుకెళ్లడం సులభం","solar.d1":"అ: గాజు మూత పెట్టె","solar.d2":"ఆ: రేకు పలక కుక్కర్","solar.d3":"ఇ: పుటాకార పరావర్తకం","t2.warmer":"రసాయనం: ఇనుప పొడి గాలిలో నెమ్మదిగా తుప్పు పట్టి వేడిని ఇస్తుంది (ఉష్ణమోచక); కొన్ని లవణాలు నీటిలో కరిగి వేడిని ఇస్తాయి, అమ్మోనియం నైట్రేట్ కరిగి వేడిని గ్రహిస్తుంది (చల్లని ప్యాక్, ఉష్ణగ్రాహక). ప్రతి మూసిన ప్యాక్‌ను ఒకేలా పరీక్షించండి: అదే ద్రవ్యరాశి, అదే ప్రారంభ ఉష్ణోగ్రత, ప్రతి నిమిషం ఉష్ణోగ్రత రాయండి.","t3.warmer":"అడగండి: ప్యాక్ ఎక్కువసేపు వెచ్చగా, కానీ ఎప్పుడూ మరీ వేడిగా కాకుండా ఎలా ఉంచాలి? (తక్కువ గాలి వెళ్లనిస్తే చర్య నెమ్మదిస్తుంది, లేదా ఉష్ణనిరోధక పొర పెంచండి.) ప్యాక్‌లు మూసి ఉంటాయి; ఉపాధ్యాయుడు చూపిస్తారు, ఇంట్లో ఎవరూ రసాయనాలు తెరవరు, కలపరు.","t2.helmet":"భౌతికశాస్త్రం: F = m·Δv ÷ Δt. ఢీ సమయంలో ఫోమ్ నలిగి ఆగే సమయాన్ని పెంచుతుంది, అందుకే తలపై బలం తగ్గుతుంది. గట్టి కవచం మాత్రమే అయితే తల చాలా త్వరగా ఆగుతుంది. ఒకే ఎత్తు నుండి గుడ్డు పడేసి పరీక్షించి డిజైన్ మెరుగుపరచండి.","t3.helmet":"అడగండి: ఒక బలమైన ఢీ తర్వాత హెల్మెట్‌ను ఎందుకు మార్చాలి? (దాని ఫోమ్ ఇప్పటికే నలిగిపోయింది, మళ్లీ ఆగే సమయాన్ని పెంచలేదు.)","t2.solar":"ఆహారానికి ఎక్కువ వేడి చేరాలంటే: నల్లని పాత్ర ఎండను గ్రహిస్తుంది, గాజు మూత వేడి గాలిని పట్టి ఉంచుతుంది (సంవహన నష్టం తక్కువ), మెరిసే పరావర్తకాలు ఎక్కువ ఎండను పంపుతాయి, కింది ఉష్ణనిరోధక పొర వహనం ద్వారా నష్టాన్ని ఆపుతుంది.","t3.solar":"అడగండి: మూడు కుక్కర్లను న్యాయంగా ఎలా పరీక్షిస్తారు? (అదే నీరు, అదే ఎండ, అదే సమయం; ప్రతి 10 నిమిషాలకు ఉష్ణోగ్రత రాసి గ్రాఫ్ గీయండి.)",
  "t4":"డిజైన్ ప్రక్రియ: ప్రమాణాలు, పరిమితులు నిర్వచించు → ఆలోచనలు → నిర్మించి పరీక్షించు → డేటాతో మూల్యాంకనం → మెరుగుపరచు. ఇంజనీర్లు ఈ చక్రాన్ని చాలాసార్లు తిరుగుతారు.",
  "t5":"జట్లు పని పంచుకుంటాయి: ఒక నాయకుడు, ఒక నిర్మాత, ఒక పరీక్షకుడు, ఒక లేఖకుడు, కాలపట్టిక, సమీక్ష తేదీలతో. ఇతరులు అనుసరించేలా నిర్ణయాలను చిత్రాలు, పట్టికలు, గమనికలతో నమోదు చేయండి.",
  "q1":"బోర్డుపై: భారాలు {k1} = {w1}, {k2} = {w2}, {k3} = 2. నిర్ణయ పట్టికతో ఉత్తమ డిజైన్ కనుగొనండి.",
  "a1":"{d}, S = {s}",
  "q2":"రేటింగ్‌లు (ప్రమాణాలు 1, 2, 3): A = {a}; B = {b}; C = {c}. భారాలు = {w}. ఏ డిజైన్‌కు అత్యధిక స్కోరు?",
  "a2":"డిజైన్ {d}, S = {s}",
  "q3":"ఇది ప్రమాణమా, పరిమితా? '{x}'",
  "s3a":"ప్రమాణం: డిజైన్ ఎంత మంచిదో అంచనా వేసే లక్ష్యం (ఎక్కువైతే మేలు)",
  "s3b":"పరిమితి: డిజైన్ తప్పక లోపల ఉండాల్సిన హద్దు (నెగ్గడం లేదా ఓడడం)",
  "a3c":"పరిమితి (ఒక హద్దు)","a3k":"ప్రమాణం (ఒక లక్ష్యం)",
  "st.c1":"ఖర్చు ₹500 లోపు ఉండాలి","st.c2":"30 cm పెట్టెలో పట్టాలి","st.c3":"2 వారాల్లో పూర్తవాలి","st.k1":"ఎంత తేలికైతే అంత మేలు","st.k2":"ఆకర్షణీయంగా కనిపించాలి","st.k3":"వీలైనంత ఎక్కువ బరువు మోయాలి",
  "q4":"ఒక డబ్బాలో {V} mL (= cm³) పట్టాలి. ఏ వ్యాసార్ధం, ఎత్తు తక్కువ లోహం వాడతాయి?",
  "s4a":"లోహ వైశాల్యం A = 2πr² + 2V ÷ r, h = 2r అయినప్పుడు కనిష్ఠం, అంటే r = ∛(V ÷ 2π)",
  "a4":"r ≈ {r} cm, h ≈ {h} cm",
  "q5.water":"'గ్రామానికి సురక్షిత తాగునీరు' సవాలును చిన్న సమస్యలుగా విడగొట్టండి.",
  "q5.energy":"'మారుమూల బడికి విద్యుత్' సవాలును చిన్న సమస్యలుగా విడగొట్టండి.",
  "q5.food":"'ఫ్రిజ్ లేకుండా మార్కెట్‌లో కూరగాయలు తాజాగా ఉంచడం' సవాలును చిన్న సమస్యలుగా విడగొట్టండి.",
  "s5":"అడగండి: ముందు, తర్వాత, చివర ఏం జరగాలి? ఎవరు వాడతారు? హద్దులేమిటి?",
  "s5.water":"మూలం → మురికి తొలగింపు → క్రిముల నాశనం → సురక్షిత నిల్వ → న్యాయమైన పంపిణీ","s5.energy":"ఎంత శక్తి కావాలి → ఏ మూలం (సూర్యుడు, గాలి) → నిల్వ → సురక్షితంగా తీగలు → నిర్వహణ","s5.food":"ఆహారం ఎందుకు పాడవుతుంది → చల్లగా ఉంచడం (నీడ, బాష్పీభవనం) → గాలి ఆడటం → పురుగుల నుంచి రక్షణ → ఎన్ని రోజులు ఉంటుందో పరీక్ష",
  "a5":"చిన్న సమస్యల జాబితా, ప్రతిదీ పరీక్షించి పరిష్కరించగలిగేంత సరళం",
  "q6":"ఒక జట్టుకు ప్రాజెక్టుకు {d} రోజులు: ప్రణాళిక 20 %, నిర్మాణం 40 %, పరీక్ష, మెరుగుదల 30 %, ప్రదర్శన 10 %. ఒక్కోదానికి ఎన్ని రోజులు?",
  "a6":"ప్రణాళిక {a}, నిర్మాణం {b}, పరీక్ష {c}, ప్రదర్శన {e} రోజులు",
  "c.s1":"నిర్వచించు","c.s2":"ఆలోచనలు","c.s3":"నిర్మించు, పరీక్షించు","c.s4":"మూల్యాంకనం","c.s5":"మెరుగుపరచు","c.repeat":"చక్రం మళ్ళీ","c.crit":"ప్రమాణం","c.win":"ఉత్తమ సమతుల్యత"
 },
 ta:{
  "sw.dn":"வடிவமைப்பு {x} ({d})","sw.task":"பணி: {task}. மூன்று வடிவமைப்புகளுக்கு மூன்று இலக்குகளில் 1 முதல் 5 வரை மதிப்பீடு தரப்படுகிறது: {k1}, {k2}, {k3}.","sw.weight":"<b>எடை</b> ஓர் இலக்கு எவ்வளவு முக்கியம் என்று சொல்கிறது (0 முதல் 5; \"{k3}\" 2 இல் நிலையானது). மதிப்பெண் = ஒவ்வோர் இலக்குக்கும் எடை × மதிப்பீடு, எல்லாம் கூட்டி.","sw.score":"{dn} எனில்: {w1} × {s0} + {w2} × {s1} + 2 × {s2} = <b>{t}</b>.","sw.zero":"எடை 0 என்றால் அந்த இலக்கு கணக்கிலேயே வராது.","sw.all":"எல்லா மதிப்பெண்களும்: அ {a}, ஆ {b}, இ {c}.","sw.tie":"<b>சமநிலை</b>: முடிவு செய்ய மேலும் சோதியுங்கள் அல்லது ஓர் இலக்கைச் சேருங்கள்.","sw.best":"மிக அதிகம் <b>{dn}</b>: நாம் அக்கறை கொள்வதற்குச் சிறந்த சமநிலை. இருந்தாலும் அது ஒவ்வொரு வரம்பையும் (செலவு, அளவு, நேரம்) நிறைவேற்ற வேண்டும்.","sw.try":"முயன்று பாருங்கள்: \"{k1}\" இன் எடையை நகர்த்தி, \"சிறந்த சமநிலை\" வரி மாறுவதைப் பாருங்கள்.",
  "name":"பொறியியல் வடிவமைப்பு: அளவுகோல்கள், கட்டுப்பாடுகள், முடிவு அட்டவணை",
  "fsub":"S = வடிவமைப்பின் மதிப்பெண், r = ஒவ்வொரு அளவுகோலிலும் அதன் தரம் (1–5), w = அந்த அளவுகோல் எவ்வளவு முக்கியம்; அதிகபட்ச S நன்மை தீமைகளின் சிறந்த சமநிலை — அது எல்லாக் கட்டுப்பாடுகளையும் நிறைவேற்றினால்",
  "idea":"பொறியாளர்கள் சிக்கல்களைப் படிப்படியாகத் தீர்க்கிறார்கள்: அளவுகோல்கள் (வெற்றி எப்படி இருக்கும்), கட்டுப்பாடுகள் (செலவு, அளவு, நேரம், பாதுகாப்பு போன்ற வரம்புகள்) கொண்டு சிக்கலை வரையறுக்கிறார்கள், பல யோசனைகளை உருவாக்குகிறார்கள், கட்டிச் சோதிக்கிறார்கள், எடையிட்ட முடிவு அட்டவணையால் தேர்வுகளை நியாயமாக ஒப்பிடுகிறார்கள், பிறகு மேம்படுத்தி மீண்டும் சோதிக்கிறார்கள். எடைகளை மாற்றினால் நன்மை தீமைச் சமநிலை தெரியும்.",
  "p.w1":"அளவுகோல் 1 இன் எடை","p.w2":"அளவுகோல் 2 இன் எடை",
  "ex.bridge":"🌉 குச்சிகளால் மாதிரிப் பாலம்","ex.water":"💧 கிராமத்துக்குத் தூய குடிநீர்","ex.cooler":"🧊 உணவைக் குளிர்ச்சியாக வைக்கும் உணவுப் பெட்டி","ex.can":"🥫 குறைந்த உலோகம் பயன்படுத்தும் பானக் குவளை","ex.app":"📱 எல்லோருக்குமான வீட்டுப்பாடச் செயலி",
  "bridge.k1":"குறைந்த செலவு","bridge.k2":"வலிமை","bridge.k3":"கட்ட எளிது","bridge.d1":"அ: தட்டையான உத்தரம்","bridge.d2":"ஆ: முக்கோணச் சட்டகம்","bridge.d3":"இ: வளைவு",
  "water.k1":"குறைந்த செலவு","water.k2":"கிருமிகளை நீக்கும்","water.k3":"இயற்கைக்கு நல்லது","water.d1":"அ: மணல் வடிகட்டி","water.d2":"ஆ: வெயிலில் புட்டிகள்","water.d3":"இ: கொதிக்க வைத்தல்",
  "cooler.k1":"குறைந்த செலவு","cooler.k2":"குளிர்ச்சியாக இருக்கும்","cooler.k3":"எடை குறைவு","cooler.d1":"அ: நுரைப் பெட்டி","cooler.d2":"ஆ: மண் பானை","cooler.d3":"இ: பனிக்கட்டிப் பை",
  "can.k1":"குறைந்த உலோகம்","can.k2":"பிடிக்க எளிது","can.k3":"குளிர்சாதனக் கதவில் அடங்கும்","can.d1":"அ: உயரமாக, மெலிதாக","can.d2":"ஆ: உயரம் = 2 × ஆரம்","can.d3":"இ: குட்டையாக, அகலமாக",
  "app.k1":"பல வசதிகள்","app.k2":"பயன்படுத்த எளிது","app.k3":"எல்லோரும் அணுகலாம்","app.d1":"அ: பல வசதிகள்","app.d2":"ஆ: எளிய திரைகள்","app.d3":"இ: குரல், பெரிய எழுத்து",
  "v.best":"அதிக மதிப்பெண்",
  "t1":"எடைகள்: {k1} {w1}, {k2} {w2}, {k3} 2. மதிப்பெண்கள்: அ {a}, ஆ {b}, இ {c}. சிறந்த சமநிலை {d}.",
  "t1tie":"எடைகள்: {k1} {w1}, {k2} {w2}, {k3} 2. மதிப்பெண்கள்: அ {a}, ஆ {b}, இ {c}. சமநிலை: முடிவுக்கு மேலும் சோதி அல்லது ஓர் அளவுகோல் சேர்.",
  "t2.bridge":"துல்லியமாக வரையறு: பாலம் 30 cm கடக்க வேண்டும் (கட்டுப்பாடு), அதிகபட்சம் 100 குச்சிகள் (கட்டுப்பாடு), முடிந்தவரை அதிகச் சுமை தாங்க வேண்டும் (அளவுகோல்).",
  "t2.water":"ஓர் உலகச் சவால்: இதைச் சிறு சிக்கல்களாகப் பிரி — மூலத்தைக் கண்டறி, அழுக்கை நீக்கு, கிருமிகளைக் கொல், பாதுகாப்பாகச் சேமி, நியாயமாகப் பகிர் — ஒவ்வொன்றையும் தீர்.",
  "t2.cooler":"அளவுகோல்கள் பயனர்களிடமிருந்து வருகின்றன: பெற்றோர் குறைந்த செலவு, மாணவர்கள் எடை குறைந்த பை விரும்புகிறார்கள். ஒவ்வொரு யோசனையையும் வெப்பமானியால் சோதித்துத் தரவைப் பதி.",
  "t2.can":"330 mL க்கு, உயரம் விட்டத்துக்குச் சமமாகும்போது உலோகம் குறைவு (h = 2r ≈ 7.5 cm). உண்மையான குவளைகள் உயரமானவை, ஏனெனில் பிடிக்க எளிதாக இருக்கவும் மக்கள் விரும்புகிறார்கள் — ஒரு சமரசம்.",
  "t2.app":"'பயன்படுத்த எளிது' தரங்கள் உண்மையான மாணவர்களுடன் சோதித்துக் கிடைக்கின்றன. பயனர்களைக் கேள், கவனி, பிறகு வடிவமைப்பை மாற்று: பின்னூட்டமே ஒவ்வொரு பதிப்புக்கும் வழிகாட்டி.",
  "t3.bridge":"கேளுங்கள்: முக்கோணச் சட்டகம் வலிமையானது, உத்தரம் எளிது. இரண்டின் சிறந்த அம்சங்களையும் சேர்த்துப் புதிய வடிவமைப்பு செய்யலாமா?",
  "t3.water":"கேளுங்கள்: குறைந்த பணமுள்ள குடும்பத்துக்கு எந்த அளவுகோல் முக்கியம்? நெரிசலான பள்ளிக்கு? வெற்றியாளர் மாறுகிறாரா?",
  "t3.cooler":"கேளுங்கள்: 'குளிர்ச்சியாக இருக்கும்' என்பதை நியாயமாக எப்படிச் சோதிப்பது? (அதே உணவு, அதே தொடக்க வெப்பநிலை, அதே நேரம், ஒவ்வொரு 30 நிமிடமும் அளவிடு.)",
  "t3.can":"கேளுங்கள்: உலோகத்தைச் சேமிப்பதே மிக முக்கியம் என்றால் எந்த வடிவமைப்பு வெல்லும்? நகர்த்திகளை நகர்த்திப் பாருங்கள்.",
  "t3.app":"கேளுங்கள்: வடிவமைப்பு அ யாரை விட்டுவிடலாம்? பார்வைக் குறைபாடு அல்லது படிப்பதில் சிரமம் உள்ள மாணவர்களுக்கு வடிவமைப்பு இ எப்படி உதவுகிறது?",
  "ex.warmer":"🧤 கை வெப்பப் பை அல்லது குளிர் பை (வேதியியல்)","ex.helmet":"🪖 மோதலை மென்மையாக்கும் தலைக்கவசம்","ex.solar":"☀️ வெப்பத்தைப் பிடிக்கும் சூரிய அடுப்பு","warmer.k1":"பெரிய வெப்பநிலை மாற்றம்","warmer.k2":"மீண்டும் பயன்படும்","warmer.k3":"பிடிக்கப் பாதுகாப்பு","warmer.d1":"அ: இரும்புத் தூள் பை","warmer.d2":"ஆ: மீண்டும் பயன்படும் ஜெல் பை","warmer.d3":"இ: உப்பு-நீர் பை","helmet.k1":"மோதல் விசையைக் குறைக்கும்","helmet.k2":"அணிய எடை குறைவு","helmet.k3":"குறைந்த செலவு","helmet.d1":"அ: கடின ஓடு மட்டும்","helmet.d2":"ஆ: ஓடு + நுரை அடுக்கு","helmet.d3":"இ: தடித்த மென் திண்டு","solar.k1":"உணவை விரைவாகச் சூடாக்கும்","solar.k2":"குறைந்த செலவு","solar.k3":"எடுத்துச் செல்ல எளிது","solar.d1":"அ: கண்ணாடி மூடிப் பெட்டி","solar.d2":"ஆ: படலப் பலகை அடுப்பு","solar.d3":"இ: குழி எதிரொளிப்பான்","t2.warmer":"வேதியியல்: இரும்புத் தூள் காற்றில் மெல்லத் துருப்பிடித்து வெப்பம் தருகிறது (வெப்ப உமிழ்); சில உப்புகள் நீரில் கரைந்து வெப்பம் தருகின்றன, அம்மோனியம் நைட்ரேட் கரைந்து வெப்பத்தை உறிஞ்சுகிறது (குளிர் பை, வெப்பம் கொள்). ஒவ்வொரு மூடிய பையையும் ஒரே முறையில் சோதி: அதே நிறை, அதே தொடக்க வெப்பநிலை, ஒவ்வொரு நிமிடமும் வெப்பநிலையைப் பதி.","t3.warmer":"கேளுங்கள்: பை நீண்ட நேரம் சூடாக, ஆனால் ஒருபோதும் அதிகச் சூடாகாமல் இருக்க என்ன செய்யலாம்? (குறைந்த காற்று உள்ளே சென்றால் வினை மெதுவாகும், அல்லது வெப்பக்காப்பைக் கூட்டலாம்.) பைகள் மூடியவை; ஆசிரியர் காட்டுவார், வீட்டில் யாரும் வேதிப்பொருள்களைத் திறக்கவோ கலக்கவோ கூடாது.","t2.helmet":"இயற்பியல்: F = m·Δv ÷ Δt. மோதலின்போது நுரை நசுங்கி நிற்கும் நேரத்தை நீட்டுகிறது, எனவே தலையின் மீது விசை குறைகிறது. கடின ஓடு மட்டும் தலையை மிக விரைவாக நிறுத்துகிறது. ஒரே உயரத்திலிருந்து முட்டையைப் போட்டுச் சோதித்து வடிவமைப்பை மேம்படுத்து.","t3.helmet":"கேளுங்கள்: ஒரு வலுவான மோதலுக்குப் பின் தலைக்கவசத்தை ஏன் மாற்ற வேண்டும்? (அதன் நுரை ஏற்கனவே நசுங்கிவிட்டது, மீண்டும் நிற்கும் நேரத்தை நீட்ட முடியாது.)","t2.solar":"உணவுக்கு அதிக வெப்பம் சேர: கருப்புப் பாத்திரம் சூரிய ஒளியை உறிஞ்சுகிறது, கண்ணாடி மூடி சூடான காற்றைப் பிடிக்கிறது (வெப்பச்சலன இழப்பு குறைவு), பளபளக்கும் எதிரொளிப்பான்கள் கூடுதல் ஒளியை அனுப்புகின்றன, கீழே உள்ள வெப்பக்காப்பு கடத்தல் இழப்பைத் தடுக்கிறது.","t3.solar":"கேளுங்கள்: மூன்று அடுப்புகளையும் நியாயமாக எப்படிச் சோதிப்பது? (அதே நீர், அதே வெயில், அதே நேரம்; ஒவ்வொரு 10 நிமிடமும் வெப்பநிலையைப் பதிந்து வரைபடம் வரை.)",
  "t4":"வடிவமைப்புச் செயல்முறை: அளவுகோல்கள், கட்டுப்பாடுகளை வரையறு → யோசனைகள் → கட்டிச் சோதி → தரவால் மதிப்பிடு → மேம்படுத்து. பொறியாளர்கள் இந்தச் சுழற்சியைப் பலமுறை சுற்றுகிறார்கள்.",
  "t5":"அணிகள் வேலையைப் பகிர்கின்றன: ஒரு தலைவர், ஒரு கட்டுநர், ஒரு சோதனையாளர், ஒரு பதிவாளர், கால அட்டவணை, மதிப்பாய்வு நாட்களுடன். பிறர் பின்பற்ற முடிவுகளை வரைபடங்கள், அட்டவணைகள், குறிப்புகளால் பதிவு செய்யுங்கள்.",
  "q1":"பலகையில்: எடைகள் {k1} = {w1}, {k2} = {w2}, {k3} = 2. முடிவு அட்டவணையால் சிறந்த வடிவமைப்பைக் காண்க.",
  "a1":"{d}, S = {s}",
  "q2":"தரங்கள் (அளவுகோல்கள் 1, 2, 3): A = {a}; B = {b}; C = {c}. எடைகள் = {w}. எந்த வடிவமைப்புக்கு அதிக மதிப்பெண்?",
  "a2":"வடிவமைப்பு {d}, S = {s}",
  "q3":"இது அளவுகோலா, கட்டுப்பாடா? '{x}'",
  "s3a":"அளவுகோல்: வடிவமைப்பு எவ்வளவு நல்லது என மதிப்பிடும் இலக்கு (அதிகம் என்றால் நல்லது)",
  "s3b":"கட்டுப்பாடு: வடிவமைப்பு கட்டாயம் உள்ளே இருக்க வேண்டிய வரம்பு (தேர்ச்சி அல்லது தோல்வி)",
  "a3c":"கட்டுப்பாடு (ஒரு வரம்பு)","a3k":"அளவுகோல் (ஓர் இலக்கு)",
  "st.c1":"செலவு ₹500 க்குக் குறைவாக இருக்க வேண்டும்","st.c2":"30 cm பெட்டிக்குள் அடங்க வேண்டும்","st.c3":"2 வாரங்களில் முடிய வேண்டும்","st.k1":"எவ்வளவு எடை குறைவோ அவ்வளவு நல்லது","st.k2":"கவர்ச்சியாகத் தெரிய வேண்டும்","st.k3":"முடிந்தவரை அதிக எடை தாங்க வேண்டும்",
  "q4":"ஒரு குவளையில் {V} mL (= cm³) அடங்க வேண்டும். எந்த ஆரமும் உயரமும் குறைந்த உலோகம் பயன்படுத்தும்?",
  "s4a":"உலோகப் பரப்பு A = 2πr² + 2V ÷ r, h = 2r ஆகும்போது மிகக் குறைவு, அதாவது r = ∛(V ÷ 2π)",
  "a4":"r ≈ {r} cm, h ≈ {h} cm",
  "q5.water":"'கிராமத்துக்குப் பாதுகாப்பான குடிநீர்' சவாலைச் சிறு சிக்கல்களாகப் பிரிக்கவும்.",
  "q5.energy":"'தொலைதூரப் பள்ளிக்கு மின்சாரம்' சவாலைச் சிறு சிக்கல்களாகப் பிரிக்கவும்.",
  "q5.food":"'குளிர்சாதனம் இல்லாமல் சந்தையில் காய்கறிகளைப் புதிதாக வைத்தல்' சவாலைச் சிறு சிக்கல்களாகப் பிரிக்கவும்.",
  "s5":"கேள்: முதலில், அடுத்து, இறுதியில் என்ன நடக்க வேண்டும்? யார் பயன்படுத்துவார்? வரம்புகள் என்ன?",
  "s5.water":"மூலம் → அழுக்கு நீக்கம் → கிருமி அழிப்பு → பாதுகாப்பான சேமிப்பு → நியாயமான பகிர்வு","s5.energy":"எவ்வளவு ஆற்றல் தேவை → எந்த மூலம் (சூரியன், காற்று) → சேமிப்பு → பாதுகாப்பான கம்பியிணைப்பு → பராமரிப்பு","s5.food":"உணவு ஏன் கெடுகிறது → குளிர்ச்சியாக வை (நிழல், ஆவியாதல்) → காற்றோட்டம் → பூச்சிகளிடமிருந்து காப்பு → எத்தனை நாள் நிற்கும் எனச் சோதி",
  "a5":"சிறு சிக்கல்களின் பட்டியல், ஒவ்வொன்றும் சோதித்துத் தீர்க்கும் அளவு எளிது",
  "q6":"ஓர் அணிக்குத் திட்டத்துக்கு {d} நாட்கள்: திட்டமிடல் 20 %, கட்டுதல் 40 %, சோதித்து மேம்படுத்தல் 30 %, வழங்கல் 10 %. ஒவ்வொன்றுக்கும் எத்தனை நாட்கள்?",
  "a6":"திட்டமிடல் {a}, கட்டுதல் {b}, சோதனை {c}, வழங்கல் {e} நாட்கள்",
  "c.s1":"வரையறு","c.s2":"யோசனைகள்","c.s3":"கட்டு, சோதி","c.s4":"மதிப்பிடு","c.s5":"மேம்படுத்து","c.repeat":"சுழற்சியை மீண்டும் செய்","c.crit":"அளவுகோல்","c.win":"சிறந்த சமநிலை"
 },
 kn:{
  "sw.dn":"ವಿನ್ಯಾಸ {x} ({d})","sw.task":"ಕೆಲಸ: {task}. ಮೂರು ವಿನ್ಯಾಸಗಳಿಗೆ ಮೂರು ಗುರಿಗಳ ಮೇಲೆ 1 ರಿಂದ 5 ರವರೆಗೆ ಅಂಕ ನೀಡಲಾಗುತ್ತದೆ: {k1}, {k2} ಮತ್ತು {k3}.","sw.weight":"<b>ತೂಕ</b> ಒಂದು ಗುರಿ ಎಷ್ಟು ಮುಖ್ಯ ಎಂದು ಹೇಳುತ್ತದೆ (0 ರಿಂದ 5; \"{k3}\" 2 ರಲ್ಲಿ ಸ್ಥಿರ). ಅಂಕ = ಪ್ರತಿ ಗುರಿಗೆ ತೂಕ × ರೇಟಿಂಗ್, ಎಲ್ಲವನ್ನೂ ಕೂಡಿಸಿ.","sw.score":"{dn} ಗೆ: {w1} × {s0} + {w2} × {s1} + 2 × {s2} = <b>{t}</b>.","sw.zero":"ತೂಕ 0 ಎಂದರೆ ಆ ಗುರಿ ಲೆಕ್ಕಕ್ಕೇ ಬರುವುದಿಲ್ಲ.","sw.all":"ಎಲ್ಲ ಅಂಕಗಳು: ಅ {a}, ಆ {b}, ಇ {c}.","sw.tie":"<b>ಸಮಬಲ</b>: ನಿರ್ಧರಿಸಲು ಇನ್ನಷ್ಟು ಪರೀಕ್ಷಿಸಿ ಅಥವಾ ಒಂದು ಗುರಿ ಸೇರಿಸಿ.","sw.best":"ಅತ್ಯಧಿಕ <b>{dn}</b>: ನಮಗೆ ಮುಖ್ಯವಾದುದಕ್ಕೆ ಉತ್ತಮ ಸಮತೋಲನ. ಆದರೂ ಅದು ಪ್ರತಿ ಮಿತಿಯನ್ನು (ವೆಚ್ಚ, ಗಾತ್ರ, ಸಮಯ) ಪೂರೈಸಬೇಕು.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: \"{k1}\" ನ ತೂಕ ಸರಿಸಿ \"ಉತ್ತಮ ಸಮತೋಲನ\" ಸಾಲು ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.",
  "name":"ಎಂಜಿನಿಯರಿಂಗ್ ವಿನ್ಯಾಸ: ಮಾನದಂಡ, ನಿರ್ಬಂಧ, ನಿರ್ಧಾರ ಕೋಷ್ಟಕ",
  "fsub":"S = ವಿನ್ಯಾಸದ ಅಂಕ, r = ಪ್ರತಿ ಮಾನದಂಡದಲ್ಲಿ ಅದರ ರೇಟಿಂಗ್ (1–5), w = ಆ ಮಾನದಂಡ ಎಷ್ಟು ಮುಖ್ಯ; ಅತಿಹೆಚ್ಚು S ಲಾಭನಷ್ಟಗಳ ಉತ್ತಮ ಸಮತೋಲನ — ಅದು ಎಲ್ಲ ನಿರ್ಬಂಧಗಳನ್ನೂ ಪೂರೈಸಿದರೆ",
  "idea":"ಎಂಜಿನಿಯರ್‌ಗಳು ಸಮಸ್ಯೆಗಳನ್ನು ಹಂತ ಹಂತವಾಗಿ ಬಗೆಹರಿಸುತ್ತಾರೆ: ಮಾನದಂಡ (ಯಶಸ್ಸು ಹೇಗಿರುತ್ತದೆ) ಮತ್ತು ನಿರ್ಬಂಧಗಳೊಂದಿಗೆ (ವೆಚ್ಚ, ಗಾತ್ರ, ಸಮಯ, ಸುರಕ್ಷತೆಯಂತಹ ಮಿತಿಗಳು) ಸಮಸ್ಯೆಯನ್ನು ವ್ಯಾಖ್ಯಾನಿಸುತ್ತಾರೆ, ಅನೇಕ ಆಲೋಚನೆಗಳನ್ನು ರೂಪಿಸುತ್ತಾರೆ, ನಿರ್ಮಿಸಿ ಪರೀಕ್ಷಿಸುತ್ತಾರೆ, ತೂಕದ ನಿರ್ಧಾರ ಕೋಷ್ಟಕದಿಂದ ಆಯ್ಕೆಗಳನ್ನು ನ್ಯಾಯವಾಗಿ ಹೋಲಿಸುತ್ತಾರೆ, ನಂತರ ಸುಧಾರಿಸಿ ಮತ್ತೆ ಪರೀಕ್ಷಿಸುತ್ತಾರೆ. ತೂಕ ಬದಲಿಸಿದರೆ ಲಾಭನಷ್ಟದ ಸಮತೋಲನ ಕಾಣುತ್ತದೆ.",
  "p.w1":"ಮಾನದಂಡ 1 ರ ತೂಕ","p.w2":"ಮಾನದಂಡ 2 ರ ತೂಕ",
  "ex.bridge":"🌉 ಕಡ್ಡಿಗಳ ಮಾದರಿ ಸೇತುವೆ","ex.water":"💧 ಹಳ್ಳಿಗೆ ಶುದ್ಧ ಕುಡಿಯುವ ನೀರು","ex.cooler":"🧊 ಆಹಾರ ತಂಪಾಗಿಡುವ ಊಟದ ಡಬ್ಬಿ","ex.can":"🥫 ಕಡಿಮೆ ಲೋಹದ ಪಾನೀಯ ಡಬ್ಬ","ex.app":"📱 ಎಲ್ಲರಿಗಾಗಿ ಮನೆಕೆಲಸದ ಆ್ಯಪ್",
  "bridge.k1":"ಕಡಿಮೆ ವೆಚ್ಚ","bridge.k2":"ಬಲ","bridge.k3":"ಕಟ್ಟಲು ಸುಲಭ","bridge.d1":"ಅ: ಚಪ್ಪಟೆ ತೊಲೆ","bridge.d2":"ಆ: ತ್ರಿಕೋನ ಚೌಕಟ್ಟು","bridge.d3":"ಇ: ಕಮಾನು",
  "water.k1":"ಕಡಿಮೆ ವೆಚ್ಚ","water.k2":"ರೋಗಾಣು ತೆಗೆಯುತ್ತದೆ","water.k3":"ಪ್ರಕೃತಿಗೆ ಹಿತ","water.d1":"ಅ: ಮರಳು ಸೋಸುಕ","water.d2":"ಆ: ಬಿಸಿಲಿನಲ್ಲಿ ಬಾಟಲಿ","water.d3":"ಇ: ಕುದಿಸುವುದು",
  "cooler.k1":"ಕಡಿಮೆ ವೆಚ್ಚ","cooler.k2":"ತಂಪಾಗಿರುತ್ತದೆ","cooler.k3":"ಹಗುರ","cooler.d1":"ಅ: ಫೋಮ್ ಪೆಟ್ಟಿಗೆ","cooler.d2":"ಆ: ಮಣ್ಣಿನ ಮಡಕೆ","cooler.d3":"ಇ: ಮಂಜುಗಡ್ಡೆ ಚೀಲ",
  "can.k1":"ಕಡಿಮೆ ಲೋಹ","can.k2":"ಹಿಡಿಯಲು ಸುಲಭ","can.k3":"ಫ್ರಿಜ್ ಬಾಗಿಲಲ್ಲಿ ಹಿಡಿಯುತ್ತದೆ","can.d1":"ಅ: ಎತ್ತರ, ತೆಳು","can.d2":"ಆ: ಎತ್ತರ = 2 × ತ್ರಿಜ್ಯ","can.d3":"ಇ: ಗಿಡ್ಡ, ಅಗಲ",
  "app.k1":"ಅನೇಕ ಸೌಲಭ್ಯ","app.k2":"ಬಳಸಲು ಸುಲಭ","app.k3":"ಎಲ್ಲರಿಗೂ ಪ್ರವೇಶ","app.d1":"ಅ: ಅನೇಕ ಸೌಲಭ್ಯ","app.d2":"ಆ: ಸರಳ ಪರದೆಗಳು","app.d3":"ಇ: ಧ್ವನಿ, ದೊಡ್ಡ ಅಕ್ಷರ",
  "v.best":"ಅತಿಹೆಚ್ಚು ಅಂಕ",
  "t1":"ತೂಕ: {k1} {w1}, {k2} {w2}, {k3} 2. ಅಂಕ: ಅ {a}, ಆ {b}, ಇ {c}. ಉತ್ತಮ ಸಮತೋಲನ {d}.",
  "t1tie":"ತೂಕ: {k1} {w1}, {k2} {w2}, {k3} 2. ಅಂಕ: ಅ {a}, ಆ {b}, ಇ {c}. ಸಮಬಲ: ನಿರ್ಧಾರಕ್ಕೆ ಇನ್ನಷ್ಟು ಪರೀಕ್ಷಿಸಿ ಅಥವಾ ಒಂದು ಮಾನದಂಡ ಸೇರಿಸಿ.",
  "t2.bridge":"ನಿಖರವಾಗಿ ವ್ಯಾಖ್ಯಾನಿಸಿ: ಸೇತುವೆ 30 cm ದಾಟಬೇಕು (ನಿರ್ಬಂಧ), ಗರಿಷ್ಠ 100 ಕಡ್ಡಿ (ನಿರ್ಬಂಧ), ಸಾಧ್ಯವಾದಷ್ಟು ಹೆಚ್ಚು ಭಾರ ಹೊರಬೇಕು (ಮಾನದಂಡ).",
  "t2.water":"ಒಂದು ಜಾಗತಿಕ ಸವಾಲು: ಅದನ್ನು ಸಣ್ಣ ಸಮಸ್ಯೆಗಳಾಗಿ ಒಡೆಯಿರಿ — ಮೂಲ ಹುಡುಕಿ, ಕೊಳೆ ತೆಗೆಯಿರಿ, ರೋಗಾಣು ಕೊಲ್ಲಿ, ಸುರಕ್ಷಿತವಾಗಿ ಸಂಗ್ರಹಿಸಿ, ನ್ಯಾಯವಾಗಿ ಹಂಚಿ — ಪ್ರತಿ ಭಾಗ ಬಗೆಹರಿಸಿ.",
  "t2.cooler":"ಮಾನದಂಡಗಳು ಬಳಕೆದಾರರಿಂದ ಬರುತ್ತವೆ: ಪೋಷಕರು ಕಡಿಮೆ ವೆಚ್ಚ, ವಿದ್ಯಾರ್ಥಿಗಳು ಹಗುರ ಚೀಲ ಬಯಸುತ್ತಾರೆ. ಪ್ರತಿ ಆಲೋಚನೆಯನ್ನು ಉಷ್ಣಮಾಪಕದಿಂದ ಪರೀಕ್ಷಿಸಿ ದತ್ತಾಂಶ ಬರೆಯಿರಿ.",
  "t2.can":"330 mL ಗೆ, ಎತ್ತರ ವ್ಯಾಸಕ್ಕೆ ಸಮವಾದಾಗ ಲೋಹ ಕಡಿಮೆ (h = 2r ≈ 7.5 cm). ನಿಜವಾದ ಡಬ್ಬಗಳು ಎತ್ತರ, ಏಕೆಂದರೆ ಜನರು ಹಿಡಿಯಲು ಸುಲಭವೂ ಬಯಸುತ್ತಾರೆ — ಒಂದು ಹೊಂದಾಣಿಕೆ.",
  "t2.app":"'ಬಳಸಲು ಸುಲಭ' ರೇಟಿಂಗ್ ನಿಜವಾದ ವಿದ್ಯಾರ್ಥಿಗಳೊಂದಿಗೆ ಪರೀಕ್ಷಿಸಿ ಬರುತ್ತದೆ. ಬಳಕೆದಾರರನ್ನು ಕೇಳಿ, ಗಮನಿಸಿ, ನಂತರ ವಿನ್ಯಾಸ ಬದಲಿಸಿ: ಪ್ರತಿಕ್ರಿಯೆಯೇ ಪ್ರತಿ ಆವೃತ್ತಿಗೆ ದಾರಿ.",
  "t3.bridge":"ಕೇಳಿ: ತ್ರಿಕೋನ ಚೌಕಟ್ಟು ಬಲವಾಗಿದೆ, ತೊಲೆ ಸುಲಭ. ಎರಡರ ಉತ್ತಮ ಅಂಶ ಸೇರಿಸಿ ಹೊಸ ವಿನ್ಯಾಸ ಮಾಡಬಹುದೇ?",
  "t3.water":"ಕೇಳಿ: ಕಡಿಮೆ ಹಣದ ಕುಟುಂಬಕ್ಕೆ ಯಾವ ಮಾನದಂಡ ಮುಖ್ಯ? ಜನಸಂದಣಿಯ ಶಾಲೆಗೆ? ವಿಜೇತ ಬದಲಾಗುತ್ತದೆಯೇ?",
  "t3.cooler":"ಕೇಳಿ: 'ತಂಪಾಗಿರುತ್ತದೆ' ಎಂಬುದನ್ನು ನ್ಯಾಯವಾಗಿ ಹೇಗೆ ಪರೀಕ್ಷಿಸುತ್ತೀರಿ? (ಅದೇ ಆಹಾರ, ಅದೇ ಆರಂಭ ತಾಪ, ಅದೇ ಸಮಯ, ಪ್ರತಿ 30 ನಿಮಿಷಕ್ಕೆ ಅಳತೆ.)",
  "t3.can":"ಕೇಳಿ: ಲೋಹ ಉಳಿಸುವುದೇ ಅತಿ ಮುಖ್ಯವಾದರೆ ಯಾವ ವಿನ್ಯಾಸ ಗೆಲ್ಲುತ್ತದೆ? ಸ್ಲೈಡರ್ ಸರಿಸಿ ನೋಡಿ.",
  "t3.app":"ಕೇಳಿ: ವಿನ್ಯಾಸ ಅ ಯಿಂದ ಯಾರು ಹೊರಗುಳಿಯಬಹುದು? ಕಡಿಮೆ ದೃಷ್ಟಿ ಅಥವಾ ಓದಲು ಕಷ್ಟವಿರುವ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ವಿನ್ಯಾಸ ಇ ಹೇಗೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ?",
  "ex.warmer":"🧤 ಕೈ ಬೆಚ್ಚಗಿನ ಚೀಲ ಅಥವಾ ತಂಪು ಚೀಲ (ರಾಸಾಯನಿಕ)","ex.helmet":"🪖 ಡಿಕ್ಕಿಯನ್ನು ಮೃದುಗೊಳಿಸುವ ಹೆಲ್ಮೆಟ್","ex.solar":"☀️ ಶಾಖ ಹಿಡಿಯುವ ಸೌರ ಒಲೆ","warmer.k1":"ತಾಪದಲ್ಲಿ ದೊಡ್ಡ ಬದಲಾವಣೆ","warmer.k2":"ಮತ್ತೆ ಬಳಸಬಹುದು","warmer.k3":"ಹಿಡಿಯಲು ಸುರಕ್ಷಿತ","warmer.d1":"ಅ: ಕಬ್ಬಿಣದ ಪುಡಿ ಚೀಲ","warmer.d2":"ಆ: ಮತ್ತೆ ಬಳಸುವ ಜೆಲ್ ಚೀಲ","warmer.d3":"ಇ: ಲವಣ-ನೀರಿನ ಚೀಲ","helmet.k1":"ಡಿಕ್ಕಿ ಬಲ ತಗ್ಗಿಸುತ್ತದೆ","helmet.k2":"ಧರಿಸಲು ಹಗುರ","helmet.k3":"ಕಡಿಮೆ ವೆಚ್ಚ","helmet.d1":"ಅ: ಗಟ್ಟಿ ಕವಚ ಮಾತ್ರ","helmet.d2":"ಆ: ಕವಚ + ಫೋಮ್ ಪದರ","helmet.d3":"ಇ: ದಪ್ಪ ಮೃದು ಮೆತ್ತೆ","solar.k1":"ಆಹಾರ ಬೇಗ ಬಿಸಿ","solar.k2":"ಕಡಿಮೆ ವೆಚ್ಚ","solar.k3":"ಸಾಗಿಸಲು ಸುಲಭ","solar.d1":"ಅ: ಗಾಜಿನ ಮುಚ್ಚಳದ ಪೆಟ್ಟಿಗೆ","solar.d2":"ಆ: ಹಾಳೆ ಫಲಕದ ಒಲೆ","solar.d3":"ಇ: ನಿಮ್ನ ಪ್ರತಿಫಲಕ","t2.warmer":"ರಸಾಯನ: ಕಬ್ಬಿಣದ ಪುಡಿ ಗಾಳಿಯಲ್ಲಿ ನಿಧಾನವಾಗಿ ತುಕ್ಕು ಹಿಡಿದು ಶಾಖ ನೀಡುತ್ತದೆ (ಬಹಿರುಷ್ಣಕ); ಕೆಲವು ಲವಣಗಳು ನೀರಿನಲ್ಲಿ ಕರಗಿ ಶಾಖ ನೀಡುತ್ತವೆ, ಅಮೋನಿಯಂ ನೈಟ್ರೇಟ್ ಕರಗಿ ಶಾಖ ಹೀರುತ್ತದೆ (ತಂಪು ಚೀಲ, ಅಂತರುಷ್ಣಕ). ಪ್ರತಿ ಮುಚ್ಚಿದ ಚೀಲವನ್ನು ಒಂದೇ ರೀತಿ ಪರೀಕ್ಷಿಸಿ: ಅದೇ ರಾಶಿ, ಅದೇ ಆರಂಭ ತಾಪ, ಪ್ರತಿ ನಿಮಿಷ ತಾಪ ಬರೆಯಿರಿ.","t3.warmer":"ಕೇಳಿ: ಚೀಲ ಹೆಚ್ಚು ಹೊತ್ತು ಬೆಚ್ಚಗಿದ್ದು, ಎಂದೂ ತುಂಬಾ ಬಿಸಿಯಾಗದಂತೆ ಹೇಗೆ ಮಾಡಬಹುದು? (ಕಡಿಮೆ ಗಾಳಿ ಒಳಗೆ ಹೋದರೆ ಕ್ರಿಯೆ ನಿಧಾನ, ಅಥವಾ ಉಷ್ಣನಿರೋಧಕ ಪದರ ಹೆಚ್ಚಿಸಿ.) ಚೀಲಗಳು ಮುಚ್ಚಿರುತ್ತವೆ; ಶಿಕ್ಷಕರು ತೋರಿಸುತ್ತಾರೆ, ಮನೆಯಲ್ಲಿ ಯಾರೂ ರಾಸಾಯನಿಕಗಳನ್ನು ತೆರೆಯಬಾರದು, ಬೆರೆಸಬಾರದು.","t2.helmet":"ಭೌತಶಾಸ್ತ್ರ: F = m·Δv ÷ Δt. ಡಿಕ್ಕಿಯಲ್ಲಿ ಫೋಮ್ ಜಜ್ಜಿ ನಿಲ್ಲುವ ಸಮಯವನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ತಲೆಯ ಮೇಲಿನ ಬಲ ಕಡಿಮೆ. ಗಟ್ಟಿ ಕವಚ ಮಾತ್ರವಾದರೆ ತಲೆ ತುಂಬಾ ಬೇಗ ನಿಲ್ಲುತ್ತದೆ. ಒಂದೇ ಎತ್ತರದಿಂದ ಮೊಟ್ಟೆ ಬೀಳಿಸಿ ಪರೀಕ್ಷಿಸಿ, ವಿನ್ಯಾಸ ಸುಧಾರಿಸಿ.","t3.helmet":"ಕೇಳಿ: ಒಂದು ಬಲವಾದ ಡಿಕ್ಕಿಯ ನಂತರ ಹೆಲ್ಮೆಟ್ ಏಕೆ ಬದಲಿಸಬೇಕು? (ಅದರ ಫೋಮ್ ಈಗಾಗಲೇ ಜಜ್ಜಿದೆ, ಮತ್ತೆ ನಿಲ್ಲುವ ಸಮಯವನ್ನು ಹೆಚ್ಚಿಸಲಾರದು.)","t2.solar":"ಆಹಾರಕ್ಕೆ ಹೆಚ್ಚು ಶಾಖ ತಲುಪಿಸಲು: ಕಪ್ಪು ಪಾತ್ರೆ ಬಿಸಿಲನ್ನು ಹೀರುತ್ತದೆ, ಗಾಜಿನ ಮುಚ್ಚಳ ಬಿಸಿ ಗಾಳಿಯನ್ನು ಹಿಡಿಯುತ್ತದೆ (ಸಂವಹನ ನಷ್ಟ ಕಡಿಮೆ), ಹೊಳೆಯುವ ಪ್ರತಿಫಲಕಗಳು ಹೆಚ್ಚು ಬೆಳಕು ಕಳುಹಿಸುತ್ತವೆ, ಕೆಳಗಿನ ಉಷ್ಣನಿರೋಧಕ ಪದರ ವಹನ ನಷ್ಟ ತಡೆಯುತ್ತದೆ.","t3.solar":"ಕೇಳಿ: ಮೂರು ಒಲೆಗಳನ್ನು ನ್ಯಾಯವಾಗಿ ಹೇಗೆ ಪರೀಕ್ಷಿಸುತ್ತೀರಿ? (ಅದೇ ನೀರು, ಅದೇ ಬಿಸಿಲು, ಅದೇ ಸಮಯ; ಪ್ರತಿ 10 ನಿಮಿಷಕ್ಕೆ ತಾಪ ಬರೆದು ನಕ್ಷೆ ಎಳೆಯಿರಿ.)",
  "t4":"ವಿನ್ಯಾಸ ಪ್ರಕ್ರಿಯೆ: ಮಾನದಂಡ, ನಿರ್ಬಂಧ ವ್ಯಾಖ್ಯಾನಿಸಿ → ಆಲೋಚನೆಗಳು → ನಿರ್ಮಿಸಿ ಪರೀಕ್ಷಿಸಿ → ದತ್ತಾಂಶದಿಂದ ಮೌಲ್ಯಮಾಪನ → ಸುಧಾರಿಸಿ. ಎಂಜಿನಿಯರ್‌ಗಳು ಈ ಚಕ್ರವನ್ನು ಹಲವು ಬಾರಿ ಸುತ್ತುತ್ತಾರೆ.",
  "t5":"ತಂಡಗಳು ಕೆಲಸ ಹಂಚಿಕೊಳ್ಳುತ್ತವೆ: ಒಬ್ಬ ನಾಯಕ, ಒಬ್ಬ ನಿರ್ಮಾಪಕ, ಒಬ್ಬ ಪರೀಕ್ಷಕ, ಒಬ್ಬ ದಾಖಲೆಗಾರ, ಸಮಯಪಟ್ಟಿ ಮತ್ತು ಪರಿಶೀಲನಾ ದಿನಾಂಕಗಳೊಂದಿಗೆ. ಇತರರು ಅನುಸರಿಸುವಂತೆ ನಿರ್ಧಾರಗಳನ್ನು ರೇಖಾಚಿತ್ರ, ಕೋಷ್ಟಕ, ಟಿಪ್ಪಣಿಗಳಿಂದ ದಾಖಲಿಸಿ.",
  "q1":"ಫಲಕದಲ್ಲಿ: ತೂಕ {k1} = {w1}, {k2} = {w2}, {k3} = 2. ನಿರ್ಧಾರ ಕೋಷ್ಟಕದಿಂದ ಉತ್ತಮ ವಿನ್ಯಾಸ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "a1":"{d}, S = {s}",
  "q2":"ರೇಟಿಂಗ್ (ಮಾನದಂಡ 1, 2, 3): A = {a}; B = {b}; C = {c}. ತೂಕ = {w}. ಯಾವ ವಿನ್ಯಾಸಕ್ಕೆ ಅತಿಹೆಚ್ಚು ಅಂಕ?",
  "a2":"ವಿನ್ಯಾಸ {d}, S = {s}",
  "q3":"ಇದು ಮಾನದಂಡವೇ, ನಿರ್ಬಂಧವೇ? '{x}'",
  "s3a":"ಮಾನದಂಡ: ವಿನ್ಯಾಸ ಎಷ್ಟು ಒಳ್ಳೆಯದು ಎಂದು ಅಳೆಯುವ ಗುರಿ (ಹೆಚ್ಚಾದಷ್ಟು ಒಳ್ಳೆಯದು)",
  "s3b":"ನಿರ್ಬಂಧ: ವಿನ್ಯಾಸ ಒಳಗಿರಲೇಬೇಕಾದ ಮಿತಿ (ಪಾಸ್ ಅಥವಾ ಫೇಲ್)",
  "a3c":"ನಿರ್ಬಂಧ (ಒಂದು ಮಿತಿ)","a3k":"ಮಾನದಂಡ (ಒಂದು ಗುರಿ)",
  "st.c1":"ವೆಚ್ಚ ₹500 ಕ್ಕಿಂತ ಕಡಿಮೆ ಇರಬೇಕು","st.c2":"30 cm ಪೆಟ್ಟಿಗೆಯಲ್ಲಿ ಹಿಡಿಯಬೇಕು","st.c3":"2 ವಾರದಲ್ಲಿ ಮುಗಿಯಬೇಕು","st.k1":"ಹಗುರವಾದಷ್ಟು ಒಳ್ಳೆಯದು","st.k2":"ಆಕರ್ಷಕವಾಗಿ ಕಾಣಬೇಕು","st.k3":"ಸಾಧ್ಯವಾದಷ್ಟು ಹೆಚ್ಚು ಭಾರ ಹೊರಬೇಕು",
  "q4":"ಒಂದು ಡಬ್ಬದಲ್ಲಿ {V} mL (= cm³) ಹಿಡಿಯಬೇಕು. ಯಾವ ತ್ರಿಜ್ಯ, ಎತ್ತರ ಕಡಿಮೆ ಲೋಹ ಬಳಸುತ್ತವೆ?",
  "s4a":"ಲೋಹದ ವಿಸ್ತೀರ್ಣ A = 2πr² + 2V ÷ r, h = 2r ಆದಾಗ ಕನಿಷ್ಠ, ಅಂದರೆ r = ∛(V ÷ 2π)",
  "a4":"r ≈ {r} cm, h ≈ {h} cm",
  "q5.water":"'ಹಳ್ಳಿಗೆ ಸುರಕ್ಷಿತ ಕುಡಿಯುವ ನೀರು' ಸವಾಲನ್ನು ಸಣ್ಣ ಸಮಸ್ಯೆಗಳಾಗಿ ಒಡೆಯಿರಿ.",
  "q5.energy":"'ದೂರದ ಶಾಲೆಗೆ ವಿದ್ಯುತ್' ಸವಾಲನ್ನು ಸಣ್ಣ ಸಮಸ್ಯೆಗಳಾಗಿ ಒಡೆಯಿರಿ.",
  "q5.food":"'ಫ್ರಿಜ್ ಇಲ್ಲದೆ ಮಾರುಕಟ್ಟೆಯಲ್ಲಿ ತರಕಾರಿ ತಾಜಾ ಇಡುವುದು' ಸವಾಲನ್ನು ಸಣ್ಣ ಸಮಸ್ಯೆಗಳಾಗಿ ಒಡೆಯಿರಿ.",
  "s5":"ಕೇಳಿ: ಮೊದಲು, ನಂತರ, ಕೊನೆಗೆ ಏನಾಗಬೇಕು? ಯಾರು ಬಳಸುತ್ತಾರೆ? ಮಿತಿಗಳೇನು?",
  "s5.water":"ಮೂಲ → ಕೊಳೆ ತೆಗೆಯುವಿಕೆ → ರೋಗಾಣು ನಾಶ → ಸುರಕ್ಷಿತ ಸಂಗ್ರಹ → ನ್ಯಾಯಯುತ ಹಂಚಿಕೆ","s5.energy":"ಎಷ್ಟು ಶಕ್ತಿ ಬೇಕು → ಯಾವ ಮೂಲ (ಸೂರ್ಯ, ಗಾಳಿ) → ಸಂಗ್ರಹ → ಸುರಕ್ಷಿತ ತಂತಿ ಜೋಡಣೆ → ನಿರ್ವಹಣೆ","s5.food":"ಆಹಾರ ಏಕೆ ಕೆಡುತ್ತದೆ → ತಂಪಾಗಿಡಿ (ನೆರಳು, ಆವಿಯಾಗುವಿಕೆ) → ಗಾಳಿ ಆಡಲಿ → ಕೀಟಗಳಿಂದ ರಕ್ಷಣೆ → ಎಷ್ಟು ದಿನ ಉಳಿಯುತ್ತದೆ ಎಂದು ಪರೀಕ್ಷಿಸಿ",
  "a5":"ಸಣ್ಣ ಸಮಸ್ಯೆಗಳ ಪಟ್ಟಿ, ಪ್ರತಿಯೊಂದೂ ಪರೀಕ್ಷಿಸಿ ಬಗೆಹರಿಸುವಷ್ಟು ಸರಳ",
  "q6":"ಒಂದು ತಂಡಕ್ಕೆ ಯೋಜನೆಗೆ {d} ದಿನ: ಯೋಜನೆ 20 %, ನಿರ್ಮಾಣ 40 %, ಪರೀಕ್ಷೆ-ಸುಧಾರಣೆ 30 %, ಪ್ರಸ್ತುತಿ 10 %. ಪ್ರತಿಯೊಂದಕ್ಕೆ ಎಷ್ಟು ದಿನ?",
  "a6":"ಯೋಜನೆ {a}, ನಿರ್ಮಾಣ {b}, ಪರೀಕ್ಷೆ {c}, ಪ್ರಸ್ತುತಿ {e} ದಿನ",
  "c.s1":"ವ್ಯಾಖ್ಯಾನ","c.s2":"ಆಲೋಚನೆ","c.s3":"ನಿರ್ಮಿಸಿ, ಪರೀಕ್ಷಿಸಿ","c.s4":"ಮೌಲ್ಯಮಾಪನ","c.s5":"ಸುಧಾರಿಸಿ","c.repeat":"ಚಕ್ರ ಮತ್ತೆ","c.crit":"ಮಾನದಂಡ","c.win":"ಉತ್ತಮ ಸಮತೋಲನ"
 }
},
kw:{
  en:{law:["engineering design","design process","decision matrix","criteria and constraints","design challenge","trade-off matrix","design a "],
    ex:{bridge:["model bridge","bridge from sticks","popsicle","truss"],water:["drinking water","clean water","water filter","village water"],cooler:["lunch box","cooler","keeps food cool"],can:["drink can design","can design","can with the least metal"],app:["homework app","user feedback","app for everyone"],warmer:["hand warmer","cold pack","heat pack","chemical heat"],helmet:["helmet","crash pad","collision force"],solar:["solar cooker","solar oven"]},
    dz:["engineering design","design process","decision matrix","design challenge","criteria and constraints"],
    param:{w1:["weight"],w2:["second weight"]}},
  es:{law:["diseño de ingeniería","proceso de diseño","matriz de decisión","criterios y restricciones","reto de diseño"],
    ex:{bridge:["puente de palitos","puente"],water:["agua potable","filtro de agua"],cooler:["lonchera","mantener fría"],can:["diseño de lata","lata con el mínimo de metal"],app:["app de tareas","opinión de usuarios"],warmer:["calentador de manos","compresa fría","bolsa de calor"],helmet:["casco","fuerza del choque"],solar:["cocina solar","horno solar"]},
    dz:["diseño de ingeniería","matriz de decisión","reto de diseño"],
    param:{w1:["peso"],w2:["segundo peso"]}},
  hi:{law:["अभियांत्रिकी डिज़ाइन","डिज़ाइन प्रक्रिया","निर्णय तालिका","मानदंड","बाधाएँ","डिज़ाइन चुनौती"],
    ex:{bridge:["पुल","तीलियों"],water:["पीने का पानी","साफ़ पानी"],cooler:["टिफ़िन","ठंडा रखने"],can:["कम धातु","डिब्बा"],app:["गृहकार्य ऐप","उपयोगकर्ता प्रतिक्रिया"],warmer:["हाथ गरम","गरम पैक","ठंडा पैक"],helmet:["हेलमेट","टक्कर का बल"],solar:["सौर कुकर","सोलर कुकर"]},
    dz:["अभियांत्रिकी डिज़ाइन","डिज़ाइन चुनौती","निर्णय तालिका"],
    param:{w1:["भार"],w2:["दूसरा भार"]}},
  te:{law:["ఇంజనీరింగ్ డిజైన్","డిజైన్ ప్రక్రియ","నిర్ణయ పట్టిక","ప్రమాణాలు, పరిమితులు","డిజైన్ సవాలు"],
    ex:{bridge:["వంతెన","పుల్లల"],water:["తాగునీరు","శుద్ధమైన నీరు"],cooler:["టిఫిన్ డబ్బా","చల్లగా"],can:["తక్కువ లోహం","డబ్బా"],app:["ఇంటిపని యాప్","వాడుకదారుల అభిప్రాయం"],warmer:["వెచ్చని ప్యాక్","చల్లని ప్యాక్","చేతి వెచ్చ"],helmet:["హెల్మెట్","ఢీ బల"],solar:["సౌర కుక్కర్","సోలార్ కుక్కర్"]},
    dz:["ఇంజనీరింగ్ డిజైన్","డిజైన్:","నిర్ణయ పట్టిక"],
    param:{w1:["భారం"],w2:["రెండో భారం"]}},
  ta:{law:["பொறியியல் வடிவமைப்பு","வடிவமைப்புச் செயல்முறை","முடிவு அட்டவணை","அளவுகோல்களும் கட்டுப்பாடுகளும்"],
    ex:{bridge:["பாலம்","குச்சி"],water:["குடிநீர்","தூய நீர்"],cooler:["உணவுப் பெட்டி","குளிர்ச்சியாக"],can:["குறைந்த உலோகம்","குவளை"],app:["வீட்டுப்பாடச் செயலி","பயனர் கருத்து"],warmer:["கை வெப்பப் பை","குளிர் பை","வெப்பப் பை"],helmet:["தலைக்கவச","மோதல் விசை"],solar:["சூரிய அடுப்பு","சூரிய சமையல்"]},
    dz:["பொறியியல் வடிவமைப்பு","முடிவு அட்டவணை"],
    param:{w1:["எடை"],w2:["இரண்டாம் எடை"]}},
  kn:{law:["ಎಂಜಿನಿಯರಿಂಗ್ ವಿನ್ಯಾಸ","ವಿನ್ಯಾಸ ಪ್ರಕ್ರಿಯೆ","ನಿರ್ಧಾರ ಕೋಷ್ಟಕ","ಮಾನದಂಡ","ನಿರ್ಬಂಧ"],
    ex:{bridge:["ಸೇತುವೆ","ಕಡ್ಡಿ"],water:["ಕುಡಿಯುವ ನೀರು","ಶುದ್ಧ ನೀರು"],cooler:["ಊಟದ ಡಬ್ಬಿ","ತಂಪಾಗಿ"],can:["ಕಡಿಮೆ ಲೋಹ","ಡಬ್ಬ"],app:["ಮನೆಕೆಲಸದ ಆ್ಯಪ್","ಬಳಕೆದಾರರ ಅಭಿಪ್ರಾಯ"],warmer:["ಬೆಚ್ಚಗಿನ ಚೀಲ","ತಂಪು ಚೀಲ","ಕೈ ಬೆಚ್ಚ"],helmet:["ಹೆಲ್ಮೆಟ್","ಡಿಕ್ಕಿ ಬಲ"],solar:["ಸೌರ ಒಲೆ","ಸೋಲಾರ್ ಕುಕ್ಕರ್"]},
    dz:["ಎಂಜಿನಿಯರಿಂಗ್ ವಿನ್ಯಾಸ","ನಿರ್ಧಾರ ಕೋಷ್ಟಕ"],
    param:{w1:["ತೂಕ"],w2:["ಎರಡನೇ ತೂಕ"]}}
}
});
})(window.TB);
