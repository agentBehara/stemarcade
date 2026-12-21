// pH Scale & Neutralisation — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='ph', tx=TB.tr(ID);
const J='⁠'; // invisible word joiner: keeps formulas like HCl from reading as English words in the language checks
const NAAC='CH₃C'+J+'OO'+J+'Na', ACOH='CH₃C'+J+'O'+J+'OH';
const HCL='H'+J+'Cl', NAOH='Na'+J+'OH', NACL='Na'+J+'Cl', MGCL='Mg'+J+'Cl₂';
// universal-indicator colours for pH 0 … 14
const IC=['#c62828','#e53935','#f4511e','#fb8c00','#ffb300','#fdd835','#c0ca33','#43a047','#00897b','#1e88e5','#3949ab','#5e35b1','#6a1b9a','#4a148c','#311b92'];
const hx=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));
const ind=pH=>{ const x=clamp(pH,0,14), i=Math.min(13,Math.floor(x)), f=x-i, a=hx(IC[i]), b=hx(IC[i+1]); return 'rgb('+a.map((v,k)=>Math.round(v+(b[k]-v)*f)).join(',')+')'; };
const SUP='⁰¹²³⁴⁵⁶⁷⁸⁹', sup=e=>String(e).replace('-','⁻').replace(/\d/g,d=>SUP[d]);
const sci=x=>{ if(!isFinite(x)||x<=0) return fmt(x); let e=Math.floor(Math.log10(x)+1e-9), m=x/10**e; if(+m.toFixed(2)>=10){ m/=10; e++; } return fmt(m,2)+' × 10'+sup(e); };
const F=s=>String(s).replace(/([A-Za-z])(?=[A-Z])/g,'$1'+J);
// natural indicators: litmus, turmeric, china rose (hibiscus)
const IND={lit:v=>v<6?['#e53935','red']:v>8?['#1e88e5','blue']:['#8e24aa','purple'],tur:v=>v>=8?['#a0522d','brown']:['#fdd835','yellow'],cr:v=>v<6.5?['#d81b60','magenta']:v>7.5?['#2e7d32','green']:['#f48fb1','pink']};
const SMP=[['lemon',2.2],['vinegar',3],['salt',7],['soda',8.5],['soap',10],['lime',12]];
const kind=pH=>pH<6.95?'k.acid':pH>7.05?'k.base':'k.neutral';
TB.topic({
id:ID, subj:'chem', ord:5, short:"pH = −log[H⁺]",
hint:[],
formula:'pH = −log[H⁺]',
params:{ pH1:{l:'p.pH1',u:'',min:0,max:14,step:0.1}, pH2:{l:'p.pH2',u:'',min:0,max:14,step:0.1} },
examples:[
  {id:'stomach',set:{pH1:1.5,pH2:4},obj:'stomach'},
  {id:'lemon',set:{pH1:2.2,pH2:10},obj:'lemon'},
  {id:'soil',set:{pH1:5,pH2:6.5},obj:'soil'},
  {id:'pool',set:{pH1:8,pH2:7.4},obj:'pool'},
  {id:'salt',set:{pH1:5.1,pH2:8.9},obj:'salt'},
  {id:'indicator',set:{pH1:3,pH2:10},obj:'indicator'},
  {id:'react',set:{pH1:1,pH2:3},obj:'react'}
],
calc(p){ const H1=10**-p.pH1, H2=10**-p.pH2, d=p.pH2-p.pH1; return {H1,H2,d,r:10**Math.abs(d)}; },
vals(p,r,ex){ const R=x=>x<1e5?fmt(x):sci(x); return [[exT(this,ex,'a')+': pH',fmt(p.pH1,1)+' · '+tx(kind(p.pH1))],['[H⁺]₁',sci(r.H1)+' M'],[exT(this,ex,'b')+': pH',fmt(p.pH2,1)+' · '+tx(kind(p.pH2))],['[H⁺]₂',sci(r.H2)+' M'],
  [tx('v.ratio'),'× '+R(r.r)],['[OH⁻]₁',sci(10**(p.pH1-14))+' M']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const a=fmt(p.pH1,1), b=fmt(p.pH2,1), k=v=>tx(kind(v)), R=x=>x<1e5?fmt(x):sci(x), out=[], S=(key,v)=>tx('sw.'+key,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  out.push(S('ex.'+ex.id,{a,b}));
  out.push(S('scale'));
  out.push(S('kinds',{a,b,ka:k(p.pH1),kb:k(p.pH2)}));
  const d=Math.abs(r.d);
  out.push(d<0.05?S('same'):S(r.d>0?'first':'second',{d:fmt(d,1),R:R(r.r)}));
  if(ex.id==='indicator') out.push(S('ind',{a,b,c1:tx('col.'+IND.lit(p.pH1)[1]),c2:tx('col.'+IND.lit(p.pH2)[1])}));
  else if(ex.id==='lemon') out.push(S('taste'));
  else if(ex.id==='salt') out.push(S('salt'));
  else if(d>=0.05){ const up=r.d>0;
    if(ex.id==='pool') out.push(S(up?'poolUp':'poolDown'));
    else if(ex.id==='react') out.push(S(up?'zincUp':'zincDown'));
    else out.push(up?S(ex.id==='soil'?'neutSoil':'neutAnt'):S('downBase')); }
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const R=x=>x<1e5?fmt(x):sci(x);
  return [tx('t1',{a:fmt(p.pH1,1),H:sci(r.H1),k:tx(kind(p.pH1))}),tx(Math.abs(r.d)<0.05?'t2n':r.d>0?'t2d':'t2u',{a:fmt(p.pH1,1),b:fmt(p.pH2,1),r:R(r.r)}),tx('t3'),
    tx('t4.'+ex.id,{hcl:HCL,mgcl:MGCL,a:fmt(p.pH1,1),b:fmt(p.pH2,1),k1:tx(kind(p.pH1)),k2:tx(kind(p.pH2))}),tx('t5',{ac:NAAC}),tx('t6',{a:fmt(p.pH1,1),l:tx('col.'+IND.lit(p.pH1)[1]),u:tx('col.'+IND.tur(p.pH1)[1]),c:tx('col.'+IND.cr(p.pH1)[1])}),tx('t7')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const ph=(t%6)/6, s=ph<0.15?0:ph<0.5?(ph-0.15)/0.35:ph<0.85?1:1-(ph-0.85)/0.15, e=s*s*(3-2*s), now=p.pH1+(p.pH2-p.pH1)*e;
  // the everyday setting
  if(ex.obj==='stomach'){ c.fillStyle='#f8bbd0'; c.beginPath(); c.moveTo(80,90); c.bezierCurveTo(40,180,90,330,200,320); c.bezierCurveTo(300,310,290,220,230,200); c.bezierCurveTo(170,190,150,140,150,90); c.closePath(); c.fill();
    c.save(); c.clip(); c.fillStyle=ind(now); c.globalAlpha=0.6; c.fillRect(0,230,320,120); c.restore(); c.globalAlpha=1;
    c.fillStyle='#fff'; for(let k=0;k<3;k++){ const y=((t*50+k*60)%180)+60; c.beginPath(); c.ellipse(120+k*30,y,12,6,0,0,7); c.fill(); } }
  else if(ex.obj==='lemon'){ c.fillStyle='#fff176'; c.beginPath(); c.ellipse(110,170,70,52,0,0,7); c.fill(); c.strokeStyle='#f9a825'; c.lineWidth=3; for(let k=0;k<6;k++){ const a=k*Math.PI/3; c.beginPath(); c.moveTo(110,170); c.lineTo(110+Math.cos(a)*52,170+Math.sin(a)*40); c.stroke(); }
    c.fillStyle='#b3e5fc'; rr(c,60,250,130,60,14); c.fill(); c.fillStyle='rgba(255,255,255,0.8)'; for(let k=0;k<6;k++){ const y=245-((t*30+k*17)%60); c.beginPath(); c.arc(80+k*20,y,5+(k%3)*2,0,7); c.fill(); } }
  else if(ex.obj==='soil'){ c.fillStyle='#6d4c41'; c.fillRect(20,240,300,90); const g=clamp(1-Math.abs(now-6.5)/3,0.15,1);
    for(let k=0;k<7;k++){ const x=45+k*40, h=20+60*g; c.strokeStyle='#43a047'; c.lineWidth=4; c.beginPath(); c.moveTo(x,240); c.lineTo(x,240-h); c.stroke(); c.fillStyle='#66bb6a'; c.beginPath(); c.ellipse(x-8,240-h*0.7,9,4,-0.5,0,7); c.ellipse(x+8,240-h*0.5,9,4,0.5,0,7); c.fill(); }
    c.fillStyle='#fff'; for(let k=0;k<14;k++){ const y=((t*60+k*23)%120)+100; c.fillRect(30+((k*53)%280),y,3,3); } }
  else if(ex.obj==='indicator'){ // natural indicators: strips dipped in solution 1 and solution 2
    const dip=t>=999?1:clamp((t%5)/2,0,1);
    c.fillStyle=THEME.ink; c.font='800 15px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('1',175,92); c.fillText('2',265,92);
    ['lit','tur','cr'].forEach((k,i)=>{ const y=110+i*76; c.fillStyle=THEME.ink; c.font='800 14px '+CF; c.textAlign='left'; c.fillText(tx('ind.'+k),28,y+28,110);
      [[175,p.pH1],[265,p.pH2]].forEach(([x,v])=>{ const base=k==='lit'?'#bcaaa4':k==='tur'?'#fdd835':'#f48fb1'; c.fillStyle=base; c.fillRect(x-14,y,28,58); c.fillStyle=IND[k](v)[0]; c.fillRect(x-14,y+58*(1-dip),28,58*dip); c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.strokeRect(x-14,y,28,58); }); });
    c.textAlign='center'; }
  else if(ex.obj==='react'){ // teacher demo: zinc + acid gives hydrogen (pop); marble chips + acid gives CO₂ (limewater turns milky)
    const tb=(x,col)=>{ c.fillStyle=col; c.beginPath(); c.moveTo(x-22,170); c.lineTo(x-22,280); c.arc(x,280,22,Math.PI,0,true); c.lineTo(x+22,170); c.fill(); c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(x-24,110); c.lineTo(x-24,280); c.arc(x,280,24,Math.PI,0,true); c.lineTo(x+24,110); c.stroke(); };
    tb(90,ind(clamp(now,0,14))); c.fillStyle='#9e9e9e'; for(let k=0;k<4;k++){ c.beginPath(); c.arc(80+(k%2)*16,288-Math.floor(k/2)*10,6,0,7); c.fill(); }
    for(let k=0;k<6;k++){ const u=(t*0.8+k/6)%1; c.fillStyle='rgba(255,255,255,0.8)'; c.beginPath(); c.arc(84+(k*5)%14,285-u*110,3,0,7); c.fill(); }
    const pop=(t%2)<0.3; c.fillStyle='#ffb300'; c.beginPath(); c.ellipse(90,92,6,12,0,0,7); c.fill(); if(pop||t>=999) label(c,tx('c.pop'),90,64,THEME.gold,14);
    tb(200,'rgba(225,245,254,0.5)'); c.fillStyle='#eceff1'; for(let k=0;k<4;k++){ c.fillRect(186+(k%2)*16,276-Math.floor(k/2)*12,12,10); }
    c.strokeStyle=THEME.muted; c.lineWidth=3; c.beginPath(); c.moveTo(200,110); c.lineTo(200,90); c.lineTo(290,90); c.lineTo(290,230); c.stroke();
    const milk=t>=999?1:clamp((t%6)/4,0,1); c.fillStyle='rgba(240,240,240,'+(0.25+0.65*milk)+')'; c.fillRect(268,200,44,100); c.strokeStyle=THEME.ink; c.lineWidth=2; c.strokeRect(268,170,44,130);
    label(c,tx('c.milky'),255,326,THEME.muted,12); label(c,F('H₂'),90,330,THEME.ink,13); }
  else if(ex.obj==='salt'){ // two reagent bottles of salt solutions; their ions react with water (hydrolysis)
    [[70,p.pH1,'NH₄Cl'],[210,p.pH2,NAAC]].forEach(([x,v,n],i)=>{ c.fillStyle=ind(v); c.globalAlpha=0.7; rr(c,x,130,90,150,14); c.fill(); c.globalAlpha=1; c.strokeStyle=THEME.ink; c.lineWidth=3; rr(c,x,130,90,150,14); c.stroke();
      c.fillStyle='#5d4037'; c.fillRect(x+28,104,34,28); c.fillStyle='#fafafa'; rr(c,x+8,180,74,40,6); c.fill(); c.fillStyle='#263238'; c.font='800 13px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(n,x+45,200,70);
      const u=(t*0.7+i*0.5)%1; c.fillStyle='rgba(255,255,255,0.7)'; c.beginPath(); c.arc(x+20+i*50,270-u*80,4,0,7); c.fill(); });
    c.fillStyle=THEME.ink; c.font='700 13px '+CF; c.textAlign='left'; c.fillText('NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺',24,312,300); c.fillText('CH₃C'+J+'OO⁻ + H₂O ⇌ '+ACOH+' + OH⁻',24,334,300); c.textAlign='center'; }
  else { c.fillStyle='#90a4ae'; c.fillRect(20,150,300,170); c.fillStyle='#4fc3f7'; c.fillRect(32,162,276,146); c.strokeStyle='rgba(255,255,255,0.6)'; c.lineWidth=2;
    for(let k=0;k<4;k++){ c.beginPath(); for(let x=40;x<300;x+=10) c.lineTo(x,190+k*30+4*Math.sin(x/20+t*2+k)); c.stroke(); } c.strokeStyle='#cfd8dc'; c.lineWidth=5; c.beginPath(); c.moveTo(290,110); c.lineTo(290,200); c.moveTo(270,110); c.lineTo(270,200); c.stroke(); }
  // two test tubes with universal indicator: 1 and 2
  const tube=(x,pH,show,lab,ly)=>{ c.fillStyle=ind(pH); c.beginPath(); c.moveTo(x-22,150); c.lineTo(x-22,300); c.arc(x,300,22,Math.PI,0,true); c.lineTo(x+22,150); c.fill();
    c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(x-24,90); c.lineTo(x-24,300); c.arc(x,300,24,Math.PI,0,true); c.lineTo(x+24,90); c.stroke();
    label(c,'pH '+fmt(show,1),x,70,THEME.ink,17); label(c,lab,x,ly,THEME.muted,14); };
  tube(390,p.pH1,p.pH1,'1 · '+exT(this,ex,'a'),344); tube(500,ex.obj==='lemon'||ex.obj==='salt'||ex.obj==='indicator'?p.pH2:now,p.pH2,'2 · '+exT(this,ex,'b'),372);
  if(ex.obj!=='lemon'&&ex.obj!=='salt'&&ex.obj!=='indicator'){ const k=(t*1.2)%1; c.fillStyle=ind(p.pH2); c.beginPath(); c.arc(500,70+40+k*40,5,0,7); c.fill(); }
  // ions: H⁺ (acid) and OH⁻ (base); water forms when they meet
  const px=580, py=30, pw=356, phh=350; c.fillStyle=THEME.panel; rr(c,px,py,pw,phh,14); c.fill();
  c.fillStyle=THEME.ink; c.font='800 15px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(tx('c.ions'),px+pw/2,py+20,pw-20);
  const nH=Math.round(clamp((7-now)*3,0,21)), nO=Math.round(clamp((now-7)*3,0,21)), nW=Math.round(clamp(Math.abs(now-p.pH1)*3,0,18));
  const spot=(k,sp)=>[px+20+((k*0.618+t*0.04*sp)%1)*(pw-40), py+50+((k*0.414+t*0.03*sp*(k%2?1:-1)%1+1)%1)*(phh-110)];
  c.font='800 13px '+CF;
  for(let k=0;k<nW;k++){ const [x,y]=spot(k+40,0.5); c.fillStyle='rgba(200,200,200,0.45)'; c.beginPath(); c.arc(x,y,7,0,7); c.arc(x+8,y-5,4,0,7); c.fill(); }
  for(let k=0;k<nH;k++){ const [x,y]=spot(k,1.3); c.fillStyle='#e53935'; c.beginPath(); c.arc(x,y,10,0,7); c.fill(); c.fillStyle='#fff'; c.fillText('+',x,y+1); }
  for(let k=0;k<nO;k++){ const [x,y]=spot(k+20,1.1); c.fillStyle='#1e88e5'; c.beginPath(); c.arc(x,y,10,0,7); c.fill(); c.fillStyle='#fff'; c.fillText('−',x,y); }
  c.fillStyle=THEME.ink; c.font='800 15px '+CF; c.fillText('pH '+fmt(now,1)+':  [H⁺] = '+sci(10**-now)+' M',px+pw/2,py+phh-38,pw-20);
  c.fillStyle=THEME.muted; c.font='700 13px '+CF; c.fillText(tx('c.key'),px+pw/2,py+phh-16,pw-20);
  // the pH scale in universal-indicator colours
  const x0=60, x1=900, by=452, X=v=>x0+(x1-x0)*v/14, gr=c.createLinearGradient(x0,0,x1,0); IC.forEach((col,i)=>gr.addColorStop(i/14,col));
  c.fillStyle=gr; rr(c,x0,by,x1-x0,30,8); c.fill();
  c.fillStyle=THEME.ink; c.font='700 13px '+CF; for(let v=0;v<=14;v++) c.fillText(String(v),X(v),by+44);
  c.fillStyle=THEME.muted; c.textAlign='left'; c.fillText(tx('c.acid'),x0,by+64,300); c.textAlign='right'; c.fillText(tx('c.base'),x1,by+64,300); c.textAlign='center'; c.fillText(tx('c.neutral'),X(7),by+64,200);
  c.strokeStyle='#fff'; c.lineWidth=4; c.beginPath(); c.moveTo(X(now),by-6); c.lineTo(X(now),by+36); c.stroke();
  const close=Math.abs(X(p.pH1)-X(p.pH2))<120;
  [[p.pH1,'1',by-24],[p.pH2,'2',close?by-50:by-24]].forEach(([v,n,y])=>{ c.fillStyle=THEME.ink; c.beginPath(); c.moveTo(X(v)-8,by-12); c.lineTo(X(v)+8,by-12); c.lineTo(X(v),by-2); c.fill(); label(c,n+': pH '+fmt(v,1),X(v),y,THEME.gold,15); });
},
problems(p,r,ex){ const R=x=>x<1e5?fmt(x):sci(x);
  const cur={from:true,q:tx('q1',{A:exT(this,ex,'a'),a:fmt(p.pH1,1),B:exT(this,ex,'b'),b:fmt(p.pH2,1)}),
    steps:['[H⁺] = 10^(−pH)',`[H⁺]₁ = 10^(−${fmt(p.pH1,1)}) = ${sci(r.H1)} M`,`[H⁺]₂ = 10^(−${fmt(p.pH2,1)}) = ${sci(r.H2)} M`,tx('s1d',{d:fmt(Math.abs(r.d),1),r:R(r.r)})],
    ans:tx(Math.abs(r.d)<0.05?'a1n':'a1',{r:R(r.r),w:r.d>0?'1':'2'})};
  const k=pick([2,3,4,9,11,12]), h=k<=4?String(10**-k).replace(/^0\./,'0.'):'10'+sup(-k);
  const q2={q:tx('q2',{h}),steps:['pH = −log[H⁺]',`pH = −log(${h}) = ${k}`],ans:tx('a2',{p:k,k:tx(kind(k))})};
  const cA=pick([0.1,0.2]), VA=pick([20,25,50]), cB=pick([0.1,0.2,0.5]), nA=cA*VA/1000, VB=cA*VA/cB;
  const q3={q:tx('q3',{VA,cA,cB}),steps:[`${HCL} + ${NAOH} → ${NACL} + H₂O  (1 : 1)`,tx('s3b',{cA,VA,n:fmt(nA,4)}),tx('s3c',{n:fmt(nA,4),cB,V:fmt(VB)})],ans:`V = ${fmt(VB)} mL`};
  const a=pick([1,2,3]), f=pick([10,100,1000]), lg=Math.round(Math.log10(f));
  const q4={q:tx('q4',{a,f}),steps:[tx('s4a',{f}),`pH = ${a} + log(${f}) = ${a} + ${lg}`],ans:`pH = ${a+lg}`};
  const [sl,ty,pk]=pick([[NAAC,'b',4.76],['NH₄Cl','a',4.75],['K'+J+'CN','b',9.2],['NH₄N'+J+'O₃','a',4.75]]), c5=pick([0.01,0.1,1]), h5=0.5*pk, l5=0.5*Math.log10(c5), ph5=ty==='b'?7+h5+l5:7-h5-l5;
  const q5={q:tx('q5',{s:sl,c:c5}),steps:[tx('s5'+ty),ty==='b'?'pH = 7 + ½pKₐ + ½log c':'pH = 7 − ½pK'+J+'b − ½log c',ty==='b'?`pH = 7 + ${fmt(h5,3)} + (${fmt(l5,1)}) = ${fmt(ph5,2)}`:`pH = 7 − ${fmt(h5,3)} − (${fmt(l5,1)}) = ${fmt(ph5,2)}`],ans:tx('a2',{p:fmt(ph5,2),k:tx(kind(ph5))})};
  const [sm,sp]=pick(SMP), ik=pick(['lit','tur','cr']);
  const q6={q:tx('q6',{x:tx('smp.'+sm),i:tx('ind.'+ik)}),steps:[tx('s6a',{x:tx('smp.'+sm),p:fmt(sp,1),k:tx(kind(sp))}),tx('s6b',{i:tx('ind.'+ik),k:tx(kind(sp)),c:tx('col.'+IND[ik](sp)[1])})],ans:tx('col.'+IND[ik](sp)[1])};
  const [sb,eq,gs]=pick([['zn','Zn + 2HCl → ZnCl₂ + H₂','h'],['mg','Mg + 2HCl → MgCl₂ + H₂','h'],['marble','CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂','c'],['soda','NaHCO₃ + HCl → NaCl + H₂O + CO₂','c']]);
  const q7={q:tx('q7',{x:tx('sub.'+sb)}),steps:[F(eq),tx('s7'+gs)],ans:tx('a7'+gs)};
  return [cur,q2,q3,q4,q5,q6,q7];
},
parse(q,nums,setP,x){ const v=nums.filter(n=>!n.kind&&n.v>=0&&n.v<=14);
  if(v[0]){ setP('pH1',v[0].v,exT(this,x.ex,'a')+': pH '+fmt(v[0].v,1)); v[0].kind='used'; }
  if(v[1]){ setP('pH2',v[1].v,exT(this,x.ex,'b')+': pH '+fmt(v[1].v,1)); v[1].kind='used'; } },
tests:[
  ["en","stomach acid pH 1.5, after an antacid pH 4","stomach",{"pH1":1.5,"pH2":4}],
  ["en","lemon juice pH 2.2 compared with soap pH 10","lemon",{"pH1":2.2,"pH2":10}],
  ["en","acidic soil at pH 5, the farmer adds lime to reach pH 6.5","soil",{"pH1":5,"pH2":6.5}],
  ["en","swimming pool at pH 8 should be 7.4","pool",{"pH1":8,"pH2":7.4}],
  ["es","jugo de limón pH 2.2 y jabón pH 10","lemon",{"pH1":2.2,"pH2":10}],
  ["es","piscina con pH 8, debe ser 7.4","pool",{"pH1":8,"pH2":7.4}],
  ["hi","पेट का अम्ल pH 1.5, एंटासिड के बाद pH 4","stomach",{"pH1":1.5,"pH2":4}],
  ["hi","स्विमिंग पूल pH 8, सही pH 7.4","pool",{"pH1":8,"pH2":7.4}],
  ["te","నిమ్మరసం pH 2.2, సబ్బు pH 10","lemon",{"pH1":2.2,"pH2":10}],
  ["te","ఆమ్ల నేల pH 5, సున్నం వేశాక pH 6.5","soil",{"pH1":5,"pH2":6.5}],
  ["ta","நீச்சல் குளம் pH 8, தேவை pH 7.4","pool",{"pH1":8,"pH2":7.4}],
  ["ta","வயிற்று அமிலம் pH 1.5, அமில நீக்கிக்குப் பின் pH 4","stomach",{"pH1":1.5,"pH2":4}],
  ["kn","ಮಣ್ಣು pH 5, ಸುಣ್ಣ ಹಾಕಿದ ನಂತರ pH 6.5","soil",{"pH1":5,"pH2":6.5}],
  ["kn","ನಿಂಬೆ ರಸ pH 2.2, ಸೋಪು pH 10","lemon",{"pH1":2.2,"pH2":10}],
  ["en","salt hydrolysis: ammonium chloride solution pH 5.1, sodium acetate solution pH 8.9","salt",{"pH1":5.1,"pH2":8.9}],
  ["es","hidrólisis de sales: cloruro de amonio pH 5.1 y acetato de sodio pH 8.9","salt",{"pH1":5.1,"pH2":8.9}],
  ["hi","लवण जल-अपघटन: अमोनियम क्लोराइड विलयन pH 5.1, सोडियम एसीटेट pH 8.9","salt",{"pH1":5.1,"pH2":8.9}],
  ["te","లవణ జలవిశ్లేషణ: అమ్మోనియం క్లోరైడ్ ద్రావణం pH 5.1, సోడియం ఎసిటేట్ pH 8.9","salt",{"pH1":5.1,"pH2":8.9}],
  ["ta","உப்பு நீராற்பகுப்பு: அம்மோனியம் குளோரைடு கரைசல் pH 5.1, சோடியம் அசிட்டேட் pH 8.9","salt",{"pH1":5.1,"pH2":8.9}],
  ["kn","ಲವಣ ಜಲವಿಭಜನೆ: ಅಮೋನಿಯಂ ಕ್ಲೋರೈಡ್ ದ್ರಾವಣ pH 5.1, ಸೋಡಿಯಂ ಅಸಿಟೇಟ್ pH 8.9","salt",{"pH1":5.1,"pH2":8.9}],
  ["en","natural indicators: litmus, turmeric and china rose in vinegar pH 3 and soap pH 10","indicator",{"pH1":3,"pH2":10}],
  ["es","indicadores naturales: tornasol, cúrcuma y jamaica en vinagre pH 3 y jabón pH 10","indicator",{"pH1":3,"pH2":10}],
  ["hi","प्राकृतिक सूचक: लिटमस, हल्दी, गुड़हल; सिरका pH 3, साबुन pH 10","indicator",{"pH1":3,"pH2":10}],
  ["te","సహజ సూచికలు: లిట్మస్, మందార; వెనిగర్ pH 3, సబ్బు pH 10","indicator",{"pH1":3,"pH2":10}],
  ["ta","இயற்கை நிறங்காட்டிகள்: லிட்மஸ், செம்பருத்தி; வினிகர் pH 3, சோப்பு pH 10","indicator",{"pH1":3,"pH2":10}],
  ["kn","ನೈಸರ್ಗಿಕ ಸೂಚಕಗಳು: ಲಿಟ್ಮಸ್, ಅರಿಶಿನ, ದಾಸವಾಳ; ವಿನೆಗರ್ pH 3, ಸೋಪು pH 10","indicator",{"pH1":3,"pH2":10}],
  ["en","acid with metal and carbonate: zinc granules and marble chips in acid at pH 1, afterwards pH 3","react",{"pH1":1,"pH2":3}],
  ["es","ácido con metal y carbonato: granallas de zinc y trozos de mármol en ácido de pH 1, después pH 3","react",{"pH1":1,"pH2":3}],
  ["hi","अम्ल और धातु: जस्ते के दाने और संगमरमर के टुकड़े, अम्ल pH 1, बाद में pH 3","react",{"pH1":1,"pH2":3}],
  ["te","ఆమ్లం, లోహం: జింక్ ముక్కలు, పాలరాయి ముక్కలు ఆమ్లం pH 1 లో, తర్వాత pH 3","react",{"pH1":1,"pH2":3}],
  ["ta","அமிலமும் உலோகமும்: துத்தநாகத் துகள்கள், சலவைக்கல் துண்டுகள் அமிலம் pH 1, பின்னர் pH 3","react",{"pH1":1,"pH2":3}],
  ["kn","ಆಮ್ಲ ಮತ್ತು ಲೋಹ: ಸತುವಿನ ಚೂರುಗಳು, ಅಮೃತಶಿಲೆ ಚೂರುಗಳು ಆಮ್ಲ pH 1 ನಲ್ಲಿ, ನಂತರ pH 3","react",{"pH1":1,"pH2":3}]
],
i18n:{
 en:{
  "sw.ex.stomach":"Your stomach acid is at pH {a}. An antacid (a tablet that calms acid) changes it to pH {b}. For real stomach pain, see a doctor.","sw.ex.lemon":"Lemon juice has pH {a}; soap has pH {b}.","sw.ex.soil":"A farmer's soil is at pH {a}. After spreading lime it should reach pH {b}.","sw.ex.pool":"A swimming pool is at pH {a}; the staff want pH {b}.","sw.ex.salt":"Two salts dissolved in water: ammonium chloride gives pH {a}, sodium acetate gives pH {b}.","sw.ex.indicator":"Vinegar has pH {a}; soap solution has pH {b}.","sw.ex.react":"A dilute acid starts at pH {a}. As zinc metal reacts with it (a teacher demo), it ends at pH {b}.","sw.scale":"<b>pH</b> (0 to 14) says how acidic a liquid is: below 7 <b>acidic</b> (like lemon), 7 neutral (pure water), above 7 basic (like soap).","sw.kinds":"So pH {a} is {ka}, and pH {b} is {kb}.","sw.same":"Both have the same pH, so they hold the same amount of acid.","sw.first":"Each step of 1 on the scale means <b>10 times</b> more or less acid. They are {d} steps apart, so the first one has <b>{R} times</b> as much acid as the second.","sw.second":"Each step of 1 on the scale means <b>10 times</b> more or less acid. They are {d} steps apart, so the second one has <b>{R} times</b> as much acid as the first.","sw.ind":"Indicator paper shows it: litmus turns {c1} at pH {a} and {c2} at pH {b}.","sw.taste":"Never taste to find out: use indicator paper, which changes colour.","sw.salt":"No acid or base was added: the salt itself makes the water a little acidic or basic.","sw.poolUp":"Staff add a base (soda ash), the opposite of an acid, so the pH goes up to the target.","sw.poolDown":"Staff add a little acid, so the pH goes down to the target.","sw.zincUp":"The zinc uses up acid, so the pH goes up.","sw.zincDown":"Here the pH went down, but using up acid can only make it go up: check the numbers.","sw.neutSoil":"Adding a <b>base</b> (the opposite of an acid, here lime) cancels some acid, making water and a salt, so the pH goes up. This is <b>neutralisation</b>.","sw.neutAnt":"Adding a <b>base</b> (the opposite of an acid, here the antacid) cancels some acid, making water and a salt, so the pH goes up. This is <b>neutralisation</b>.","sw.downBase":"Here the pH went down instead: that would need acid added, not a base.","sw.try":"Try it: drag a pH slider across 7: more red + means acid, more blue − means base.",
  "name":"pH Scale & Neutralisation",
  "fsub":"acid + base → salt + water;  pH 7 is neutral",
  "idea":"pH measures how much H⁺ a solution has. Each step of 1 on the scale is 10 times more or less H⁺: below 7 is acidic, 7 is neutral, above 7 is basic.",
  "p.pH1":"pH of solution 1","p.pH2":"pH of solution 2",
  "ex.stomach":"🫃 Stomach acid and an antacid","ex.lemon":"🍋 Lemon juice vs soap","ex.soil":"🌾 Liming acidic soil","ex.pool":"🏊 Swimming-pool pH",
  "stomach.a":"stomach acid","stomach.b":"after antacid","lemon.a":"lemon juice","lemon.b":"soap","soil.a":"soil now","soil.b":"after lime","pool.a":"pool now","pool.b":"target",
  "k.acid":"acidic","k.base":"basic","k.neutral":"neutral","v.ratio":"[H⁺] ratio",
  "t1":"pH {a} means [H⁺] = 10^(−{a}) = {H} M: the solution is {k}.",
  "t2d":"From pH {a} to pH {b} the [H⁺] falls to 1/{r}: each pH step is × 10.",
  "t2u":"From pH {a} to pH {b} the [H⁺] rises {r} times: each pH step is × 10.",
  "t2n":"Both are at pH {a}: the same [H⁺].",
  "t3":"Ask: why does adding a base raise the pH? (Its OH⁻ ions take away H⁺ ions: H⁺ + OH⁻ → H₂O.)",
  "t4.stomach":"Stomach acid ({hcl}, pH about 1.5–3.5) helps digest food. An antacid such as Mg(OH)₂ neutralises the extra: Mg(OH)₂ + 2{hcl} → {mgcl} + 2H₂O.",
  "t4.lemon":"Lemon juice (pH about 2) has about 10⁸ times more H⁺ than soap (pH about 10). In class, test pH with universal indicator paper, never by tasting.",
  "t4.soil":"Most crops grow best at pH 6 to 7.5. Farmers spread lime (calcium hydroxide or calcium carbonate) on acidic soil to raise the pH.",
  "t4.pool":"Pools are kept at pH 7.2 to 7.8: lower stings the eyes and eats pipes, higher makes chlorine work poorly. Trained staff add acid or soda ash to adjust it.",
  "c.ions":"ions in the solution","c.key":"red + = H⁺ (acid) · blue − = OH⁻ (base) · grey = H₂O","c.acid":"← acidic","c.base":"basic →","c.neutral":"neutral",
  "q1":"On the board: {A} has pH {a} and {B} has pH {b}. Find [H⁺] in each. How many times more H⁺ does the more acidic one have?",
  "s1d":"Ratio = 10^({d}) = {r}",
  "a1":"Solution {w} has {r} times more H⁺",
  "a1n":"Same pH: same [H⁺]",
  "q2":"A solution has [H⁺] = {h} M. What is its pH? Is it acidic or basic?",
  "a2":"pH = {p}: {k}",
  "q3":"{VA} mL of {cA} M hydrochloric acid is neutralised with {cB} M sodium hydroxide. How many mL of the base are needed?",
  "s3b":"Acid: n = {cA} × {VA} ÷ 1000 = {n} mol",
  "s3c":"Base needed: V = n ÷ c = {n} ÷ {cB} L = {V} mL",
  "q4":"An acid of pH {a} is diluted {f} times with water. What is the new pH?",
  "s4a":"[H⁺] becomes {f} times smaller",
  "ex.salt":"🧂 Salt solutions: hydrolysis",
  "salt.a":"NH₄Cl",
  "salt.b":"CH₃C⁠OO⁠Na",
  "t4.salt":"Salt hydrolysis: solution 1 is at pH {a} ({k1}) and solution 2 at pH {b} ({k2}). NH₄⁺ (from a weak base) gives H⁺ to water; CH₃COO⁻ (from a weak acid) takes H⁺ from water and leaves OH⁻.",
  "t5":"Which salts change the pH of water? Strong acid + strong base (NaCl): neutral, pH 7. Strong acid + weak base (NH₄Cl): acidic. Weak acid + strong base ({ac}): basic. Weak acid + weak base: depends on Ka and Kb.",
  "q5":"Find the pH of a {c} M solution of {s} at 25 °C (pKₐ or pKb of the weak partner given in the steps).",
  "s5b":"Salt of a weak acid and a strong base: the anion hydrolyses and makes OH⁻ (basic)",
  "s5a":"Salt of a strong acid and a weak base: the cation hydrolyses and makes H⁺ (acidic)",
  "ex.indicator":"🌺 Natural indicators: litmus, turmeric, china rose","ex.react":"🫧 Acids with metals and carbonates (teacher demo)",
  "indicator.a":"vinegar","indicator.b":"soap solution","react.a":"dilute acid","react.b":"after zinc reacts",
  "t4.indicator":"Solution 1 (pH {a}) is {k1}; solution 2 (pH {b}) is {k2}. Each indicator strip changes colour: compare litmus, turmeric and china rose side by side.",
  "t4.react":"Teacher demo: zinc granules in dilute {hcl} fizz and the pH rises from {a} towards {b} as acid is used up. Marble chips give CO₂, which turns limewater milky.",
  "t6":"Indicators change colour with pH. At pH {a}: litmus is {l}, turmeric is {u}, china rose is {c}. Litmus comes from lichens; a turmeric (curry) stain turns red-brown with soap; olfactory indicators such as onion and vanilla lose their smell in a base.",
  "t7":"Acids with metals give hydrogen: Zn + 2HCl → ZnCl₂ + H₂ (a burning splint goes out with a pop). Acids with carbonates and hydrogen carbonates give CO₂, which turns limewater milky. Some metals react with strong bases too: Zn + 2NaOH → Na₂ZnO₂ + H₂. These are teacher demos with goggles.",
  "ind.lit":"litmus","ind.tur":"turmeric","ind.cr":"china rose",
  "col.red":"red","col.blue":"blue","col.purple":"purple (no change)","col.yellow":"yellow","col.brown":"reddish brown","col.magenta":"dark pink (magenta)","col.green":"green","col.pink":"light pink",
  "c.pop":"pop!","c.milky":"limewater turns milky",
  "q6":"A drop of {x} is tested with {i}. What colour do you see?",
  "s6a":"{x} has a pH of about {p}: it is {k}.","s6b":"{i} in a {k} solution: {c}",
  "smp.lemon":"lemon juice","smp.vinegar":"vinegar","smp.salt":"salt water","smp.soda":"baking soda solution","smp.soap":"soap solution","smp.lime":"limewater",
  "q7":"In a teacher demo, dilute hydrochloric acid is added to {x}. Which gas forms, and how is it tested?",
  "sub.zn":"zinc granules","sub.mg":"magnesium ribbon","sub.marble":"marble chips","sub.soda":"baking soda",
  "s7h":"A metal and an acid give a salt and hydrogen gas.","s7c":"A carbonate and an acid give a salt, water and carbon dioxide.",
  "a7h":"Hydrogen: a burning splint goes out with a pop","a7c":"Carbon dioxide: it turns limewater milky"
 },
 es:{
  "sw.ex.stomach":"El ácido de tu estómago está a pH {a}. Un antiácido (una pastilla que calma el ácido) lo cambia a pH {b}. Si te duele de verdad el estómago, consulta a un médico.","sw.ex.lemon":"El jugo de limón tiene pH {a}; el jabón tiene pH {b}.","sw.ex.soil":"La tierra de un agricultor está a pH {a}. Después de echar cal debería llegar a pH {b}.","sw.ex.pool":"Una piscina está a pH {a}; el personal quiere pH {b}.","sw.ex.salt":"Dos sales disueltas en agua: el cloruro de amonio da pH {a} y el acetato de sodio da pH {b}.","sw.ex.indicator":"El vinagre tiene pH {a}; el agua jabonosa tiene pH {b}.","sw.ex.react":"Un ácido diluido empieza a pH {a}. Al reaccionar con zinc metálico (una demostración del profesor), termina a pH {b}.","sw.scale":"El <b>pH</b> (de 0 a 14) dice qué tan ácido es un líquido: por debajo de 7 es <b>ácido</b> (como el limón), 7 es neutro (agua pura) y por encima de 7 es básico (como el jabón).","sw.kinds":"Así que pH {a} es {ka}, y pH {b} es {kb}.","sw.same":"Los dos tienen el mismo pH, así que tienen la misma cantidad de ácido.","sw.first":"Cada paso de 1 en la escala significa <b>10 veces</b> más o menos ácido. Están a {d} pasos, así que el primero tiene <b>{R} veces</b> más ácido que el segundo.","sw.second":"Cada paso de 1 en la escala significa <b>10 veces</b> más o menos ácido. Están a {d} pasos, así que el segundo tiene <b>{R} veces</b> más ácido que el primero.","sw.ind":"El papel indicador lo muestra: el tornasol se vuelve {c1} a pH {a} y {c2} a pH {b}.","sw.taste":"Nunca lo pruebes para saberlo: usa papel indicador, que cambia de color.","sw.salt":"No se añadió ácido ni base: la propia sal hace el agua un poco ácida o básica.","sw.poolUp":"El personal añade una base (carbonato de sodio), lo contrario de un ácido, así que el pH sube hasta el objetivo.","sw.poolDown":"El personal añade un poco de ácido, así que el pH baja hasta el objetivo.","sw.zincUp":"El zinc gasta ácido, así que el pH sube.","sw.zincDown":"Aquí el pH bajó, pero gastar ácido solo puede hacerlo subir: revisa los números.","sw.neutSoil":"Añadir una <b>base</b> (lo contrario de un ácido, aquí la cal) anula parte del ácido y forma agua y una sal, así que el pH sube. Esto es la <b>neutralización</b>.","sw.neutAnt":"Añadir una <b>base</b> (lo contrario de un ácido, aquí el antiácido) anula parte del ácido y forma agua y una sal, así que el pH sube. Esto es la <b>neutralización</b>.","sw.downBase":"Aquí el pH bajó: para eso habría que añadir ácido, no una base.","sw.try":"Pruébalo: arrastra un control de pH más allá de 7: más rojo + significa ácido, más azul − significa base.",
  "name":"Escala de pH y neutralización",
  "fsub":"ácido + base → sal + agua;  pH 7 es neutro",
  "idea":"El pH mide cuánto H⁺ tiene una disolución. Cada paso de 1 en la escala es 10 veces más o menos H⁺: menos de 7 es ácido, 7 es neutro y más de 7 es básico.",
  "p.pH1":"pH de la disolución 1","p.pH2":"pH de la disolución 2",
  "ex.stomach":"🫃 Ácido del estómago y antiácido","ex.lemon":"🍋 Jugo de limón vs jabón","ex.soil":"🌾 Encalado de suelo ácido","ex.pool":"🏊 pH de la piscina",
  "stomach.a":"ácido del estómago","stomach.b":"tras el antiácido","lemon.a":"jugo de limón","lemon.b":"jabón","soil.a":"suelo ahora","soil.b":"tras la cal","pool.a":"piscina ahora","pool.b":"objetivo",
  "k.acid":"ácida","k.base":"básica","k.neutral":"neutra","v.ratio":"razón de [H⁺]",
  "t1":"pH {a} significa [H⁺] = 10^(−{a}) = {H} M: la disolución es {k}.",
  "t2d":"De pH {a} a pH {b} la [H⁺] baja a 1/{r}: cada paso de pH es × 10.",
  "t2u":"De pH {a} a pH {b} la [H⁺] sube {r} veces: cada paso de pH es × 10.",
  "t2n":"Las dos están a pH {a}: la misma [H⁺].",
  "t3":"Pregunta: ¿por qué añadir una base sube el pH? (Sus iones OH⁻ se llevan los iones H⁺: H⁺ + OH⁻ → H₂O.)",
  "t4.stomach":"El ácido del estómago ({hcl}, pH de 1.5 a 3.5) ayuda a digerir. Un antiácido como Mg(OH)₂ neutraliza el exceso: Mg(OH)₂ + 2{hcl} → {mgcl} + 2H₂O.",
  "t4.lemon":"El jugo de limón (pH cerca de 2) tiene unas 10⁸ veces más H⁺ que el jabón (pH cerca de 10). En clase se mide el pH con papel indicador universal, nunca probando.",
  "t4.soil":"Casi todos los cultivos crecen mejor a pH de 6 a 7.5. Los agricultores echan cal (hidróxido o carbonato de calcio) en el suelo ácido para subir el pH.",
  "t4.pool":"Las piscinas se mantienen a pH de 7.2 a 7.8: más bajo irrita los ojos y daña las tuberías, más alto hace que el cloro funcione mal. Personal capacitado añade ácido o carbonato de sodio.",
  "c.ions":"iones en la disolución","c.key":"rojo + = H⁺ (ácido) · azul − = OH⁻ (base) · gris = H₂O","c.acid":"← ácido","c.base":"básico →","c.neutral":"neutro",
  "q1":"En la pizarra: {A} tiene pH {a} y {B} tiene pH {b}. Halla [H⁺] en cada una. ¿Cuántas veces más H⁺ tiene la más ácida?",
  "s1d":"Razón = 10^({d}) = {r}",
  "a1":"La disolución {w} tiene {r} veces más H⁺",
  "a1n":"Mismo pH: misma [H⁺]",
  "q2":"Una disolución tiene [H⁺] = {h} M. ¿Cuál es su pH? ¿Es ácida o básica?",
  "a2":"pH = {p}: {k}",
  "q3":"{VA} mL de ácido clorhídrico {cA} M se neutralizan con hidróxido de sodio {cB} M. ¿Cuántos mL de base se necesitan?",
  "s3b":"Ácido: n = {cA} × {VA} ÷ 1000 = {n} moles",
  "s3c":"Base necesaria: V = n ÷ c = {n} ÷ {cB} L = {V} mL",
  "q4":"Un ácido de pH {a} se diluye {f} veces con agua. ¿Cuál es el nuevo pH?",
  "s4a":"La [H⁺] se hace {f} veces menor",
  "ex.salt":"🧂 Disoluciones de sales: hidrólisis",
  "salt.a":"NH₄Cl",
  "salt.b":"CH₃C⁠OO⁠Na",
  "t4.salt":"Hidrólisis de sales: la disolución 1 está a pH {a} ({k1}) y la 2 a pH {b} ({k2}). El NH₄⁺ (de una base débil) cede H⁺ al agua; el CH₃COO⁻ (de un ácido débil) toma H⁺ del agua y deja OH⁻.",
  "t5":"¿Qué sales cambian el pH del agua? Ácido fuerte + base fuerte (NaCl): neutra, pH 7. Ácido fuerte + base débil (NH₄Cl): ácida. Ácido débil + base fuerte ({ac}): básica. Ácido débil + base débil: depende de Ka y Kb.",
  "q5":"Halla el pH de una disolución {c} M de {s} a 25 °C (el pKₐ o pKb de la pareja débil va en los pasos).",
  "s5b":"Sal de ácido débil y base fuerte: el anión se hidroliza y forma OH⁻ (básica)",
  "s5a":"Sal de ácido fuerte y base débil: el catión se hidroliza y forma H⁺ (ácida)",
  "ex.indicator":"🌺 Indicadores naturales: tornasol, cúrcuma, jamaica","ex.react":"🫧 Ácidos con metales y carbonatos (demostración)",
  "indicator.a":"vinagre","indicator.b":"agua jabonosa","react.a":"ácido diluido","react.b":"tras reaccionar el zinc",
  "t4.indicator":"La disolución 1 (pH {a}) es {k1}; la disolución 2 (pH {b}) es {k2}. Cada tira cambia de color: compara tornasol, cúrcuma y jamaica lado a lado.",
  "t4.react":"Demostración del profesor: las granallas de zinc en {hcl} diluido burbujean y el pH sube de {a} hacia {b} al gastarse el ácido. Los trozos de mármol dan CO₂, que enturbia el agua de cal.",
  "t6":"Los indicadores cambian de color con el pH. A pH {a}: el tornasol está {l}, la cúrcuma {u} y la jamaica {c}. El tornasol viene de líquenes; una mancha de cúrcuma (curry) se vuelve rojiza con jabón; los indicadores olfativos como la cebolla y la vainilla pierden su olor en una base.",
  "t7":"Los ácidos con metales dan hidrógeno: Zn + 2HCl → ZnCl₂ + H₂ (una astilla encendida se apaga con un pop). Los ácidos con carbonatos e hidrogenocarbonatos dan CO₂, que enturbia el agua de cal. Algunos metales reaccionan también con bases fuertes: Zn + 2NaOH → Na₂ZnO₂ + H₂. Son demostraciones del profesor con gafas.",
  "ind.lit":"tornasol","ind.tur":"cúrcuma","ind.cr":"flor de jamaica",
  "col.red":"rojo","col.blue":"azul","col.purple":"morado (sin cambio)","col.yellow":"amarillo","col.brown":"marrón rojizo","col.magenta":"rosa oscuro (magenta)","col.green":"verde","col.pink":"rosa claro",
  "c.pop":"¡pop!","c.milky":"el agua de cal se enturbia",
  "q6":"Se prueba una gota de {x} con {i}. ¿Qué color ves?",
  "s6a":"{x} tiene pH cerca de {p}: es {k}.","s6b":"{i} en una disolución {k}: {c}",
  "smp.lemon":"jugo de limón","smp.vinegar":"vinagre","smp.salt":"agua con sal","smp.soda":"disolución de bicarbonato","smp.soap":"agua jabonosa","smp.lime":"agua de cal",
  "q7":"En una demostración, se añade ácido clorhídrico diluido a {x}. ¿Qué gas se forma y cómo se comprueba?",
  "sub.zn":"granallas de zinc","sub.mg":"cinta de magnesio","sub.marble":"trozos de mármol","sub.soda":"bicarbonato de sodio",
  "s7h":"Un metal y un ácido dan una sal e hidrógeno.","s7c":"Un carbonato y un ácido dan una sal, agua y dióxido de carbono.",
  "a7h":"Hidrógeno: una astilla encendida se apaga con un pop","a7c":"Dióxido de carbono: enturbia el agua de cal"
 },
 hi:{
  "sw.ex.stomach":"आपके पेट का अम्ल pH {a} पर है। एक प्रतिअम्ल (अम्ल को शांत करने वाली गोली) उसे pH {b} कर देता है। पेट में सच में दर्द हो तो डॉक्टर से मिलिए।","sw.ex.lemon":"नींबू के रस का pH {a} है; साबुन का pH {b} है।","sw.ex.soil":"एक किसान की मिट्टी का pH {a} है। चूना डालने के बाद उसे pH {b} तक पहुँचना चाहिए।","sw.ex.pool":"एक स्विमिंग पूल का pH {a} है; कर्मचारी pH {b} चाहते हैं।","sw.ex.salt":"पानी में घुले दो लवण: अमोनियम क्लोराइड pH {a} देता है, सोडियम एसीटेट pH {b} देता है।","sw.ex.indicator":"सिरके का pH {a} है; साबुन के घोल का pH {b} है।","sw.ex.react":"एक तनु अम्ल pH {a} से शुरू होता है। जस्ता धातु से क्रिया होने पर (शिक्षक का प्रदर्शन) वह pH {b} पर रुकता है।","sw.scale":"<b>pH</b> (0 से 14) बताता है कि कोई द्रव कितना अम्लीय है: 7 से नीचे <b>अम्लीय</b> (नींबू जैसा), 7 उदासीन (शुद्ध पानी), 7 से ऊपर क्षारीय (साबुन जैसा)।","sw.kinds":"इसलिए pH {a} {ka} है, और pH {b} {kb} है।","sw.same":"दोनों का pH बराबर है, इसलिए दोनों में अम्ल की मात्रा बराबर है।","sw.first":"पैमाने पर 1 का हर कदम मतलब <b>10 गुना</b> ज़्यादा या कम अम्ल। ये {d} कदम दूर हैं, इसलिए पहले में दूसरे से <b>{R} गुना</b> अम्ल है।","sw.second":"पैमाने पर 1 का हर कदम मतलब <b>10 गुना</b> ज़्यादा या कम अम्ल। ये {d} कदम दूर हैं, इसलिए दूसरे में पहले से <b>{R} गुना</b> अम्ल है।","sw.ind":"सूचक कागज़ यह दिखाता है: लिटमस pH {a} पर {c1} और pH {b} पर {c2} हो जाता है।","sw.taste":"जानने के लिए कभी चखिए मत: सूचक कागज़ इस्तेमाल कीजिए, जो रंग बदलता है।","sw.salt":"कोई अम्ल या क्षार नहीं मिलाया गया: लवण खुद पानी को थोड़ा अम्लीय या क्षारीय बना देता है।","sw.poolUp":"कर्मचारी एक क्षार (सोडा ऐश), यानी अम्ल का उल्टा, डालते हैं, इसलिए pH लक्ष्य तक बढ़ जाता है।","sw.poolDown":"कर्मचारी थोड़ा अम्ल डालते हैं, इसलिए pH लक्ष्य तक घट जाता है।","sw.zincUp":"जस्ता अम्ल को खर्च कर देता है, इसलिए pH बढ़ता है।","sw.zincDown":"यहाँ pH घटा, पर अम्ल खर्च होने से pH सिर्फ़ बढ़ सकता है: संख्याएँ जाँचिए।","sw.neutSoil":"<b>क्षार</b> (अम्ल का उल्टा, यहाँ चूना) डालने से कुछ अम्ल खत्म हो जाता है और पानी व एक लवण बनते हैं, इसलिए pH बढ़ता है। इसे <b>उदासीनीकरण</b> कहते हैं।","sw.neutAnt":"<b>क्षार</b> (अम्ल का उल्टा, यहाँ प्रतिअम्ल) डालने से कुछ अम्ल खत्म हो जाता है और पानी व एक लवण बनते हैं, इसलिए pH बढ़ता है। इसे <b>उदासीनीकरण</b> कहते हैं।","sw.downBase":"यहाँ pH उल्टा घट गया: इसके लिए अम्ल डालना पड़ता, क्षार नहीं।","sw.try":"करके देखिए: किसी pH स्लाइडर को 7 के पार खींचिए: ज़्यादा लाल + का मतलब अम्ल, ज़्यादा नीला − का मतलब क्षार।",
  "name":"pH स्केल और उदासीनीकरण",
  "fsub":"अम्ल + क्षारक → लवण + जल;  pH 7 उदासीन है",
  "idea":"pH बताता है कि विलयन में कितने H⁺ हैं। स्केल पर हर 1 का कदम 10 गुना अधिक या कम H⁺ है: 7 से कम अम्लीय, 7 उदासीन, 7 से अधिक क्षारीय।",
  "p.pH1":"विलयन 1 का pH","p.pH2":"विलयन 2 का pH",
  "ex.stomach":"🫃 पेट का अम्ल और प्रतिअम्ल","ex.lemon":"🍋 नींबू का रस और साबुन","ex.soil":"🌾 अम्लीय मिट्टी में चूना","ex.pool":"🏊 स्विमिंग पूल का pH",
  "stomach.a":"पेट का अम्ल","stomach.b":"प्रतिअम्ल के बाद","lemon.a":"नींबू का रस","lemon.b":"साबुन","soil.a":"अभी की मिट्टी","soil.b":"चूने के बाद","pool.a":"अभी का पूल","pool.b":"लक्ष्य",
  "k.acid":"अम्लीय","k.base":"क्षारीय","k.neutral":"उदासीन","v.ratio":"[H⁺] का अनुपात",
  "t1":"pH {a} का अर्थ है [H⁺] = 10^(−{a}) = {H} M: विलयन {k} है।",
  "t2d":"pH {a} से pH {b} तक [H⁺] घटकर 1/{r} रह जाता है: हर pH कदम × 10 है।",
  "t2u":"pH {a} से pH {b} तक [H⁺] {r} गुना बढ़ता है: हर pH कदम × 10 है।",
  "t2n":"दोनों का pH {a} है: [H⁺] बराबर है।",
  "t3":"पूछिए: क्षारक मिलाने से pH क्यों बढ़ता है? (उसके OH⁻ आयन H⁺ आयनों को हटा देते हैं: H⁺ + OH⁻ → H₂O।)",
  "t4.stomach":"पेट का अम्ल ({hcl}, pH लगभग 1.5–3.5) भोजन पचाने में मदद करता है। Mg(OH)₂ जैसा प्रतिअम्ल अतिरिक्त अम्ल को उदासीन करता है: Mg(OH)₂ + 2{hcl} → {mgcl} + 2H₂O।",
  "t4.lemon":"नींबू के रस (pH लगभग 2) में साबुन (pH लगभग 10) से लगभग 10⁸ गुना अधिक H⁺ है। कक्षा में pH सार्वत्रिक सूचक पत्र से जाँचिए, चखकर कभी नहीं।",
  "t4.soil":"अधिकतर फसलें pH 6 से 7.5 पर सबसे अच्छी उगती हैं। किसान अम्लीय मिट्टी का pH बढ़ाने के लिए चूना (कैल्शियम हाइड्रॉक्साइड या कैल्शियम कार्बोनेट) डालते हैं।",
  "t4.pool":"पूल का pH 7.2 से 7.8 रखा जाता है: कम होने पर आँखें जलती हैं और पाइप गलते हैं, अधिक होने पर क्लोरीन ठीक से काम नहीं करती। प्रशिक्षित कर्मचारी अम्ल या सोडा ऐश मिलाते हैं।",
  "c.ions":"विलयन में आयन","c.key":"लाल + = H⁺ (अम्ल) · नीला − = OH⁻ (क्षारक) · धूसर = H₂O","c.acid":"← अम्लीय","c.base":"क्षारीय →","c.neutral":"उदासीन",
  "q1":"बोर्ड पर: {A} का pH {a} और {B} का pH {b} है। दोनों में [H⁺] ज्ञात कीजिए। अधिक अम्लीय विलयन में कितने गुना अधिक H⁺ है?",
  "s1d":"अनुपात = 10^({d}) = {r}",
  "a1":"विलयन {w} में {r} गुना अधिक H⁺ है",
  "a1n":"pH बराबर: [H⁺] बराबर",
  "q2":"एक विलयन में [H⁺] = {h} M है। उसका pH क्या है? वह अम्लीय है या क्षारीय?",
  "a2":"pH = {p}: {k}",
  "q3":"{cA} M हाइड्रोक्लोरिक अम्ल के {VA} mL को {cB} M सोडियम हाइड्रॉक्साइड से उदासीन किया जाता है। कितने mL क्षारक चाहिए?",
  "s3b":"अम्ल: n = {cA} × {VA} ÷ 1000 = {n} मोल",
  "s3c":"आवश्यक क्षारक: V = n ÷ c = {n} ÷ {cB} L = {V} mL",
  "q4":"pH {a} वाले अम्ल को पानी से {f} गुना तनु किया जाता है। नया pH क्या है?",
  "s4a":"[H⁺] {f} गुना कम हो जाता है",
  "ex.salt":"🧂 लवण विलयन: जल-अपघटन",
  "salt.a":"NH₄Cl",
  "salt.b":"CH₃C⁠OO⁠Na",
  "t4.salt":"लवण जल-अपघटन: विलयन 1 का pH {a} ({k1}) और विलयन 2 का pH {b} ({k2}) है। NH₄⁺ (दुर्बल क्षार से) जल को H⁺ देता है; CH₃C⁠OO⁻ (दुर्बल अम्ल से) जल से H⁺ लेकर OH⁻ छोड़ता है।",
  "t5":"कौन से लवण जल का pH बदलते हैं? प्रबल अम्ल + प्रबल क्षार (Na⁠Cl): उदासीन, pH 7। प्रबल अम्ल + दुर्बल क्षार (NH₄Cl): अम्लीय। दुर्बल अम्ल + प्रबल क्षार ({ac}): क्षारीय। दुर्बल अम्ल + दुर्बल क्षार: Ka और Kb पर निर्भर।",
  "q5":"25 °C पर {s} के {c} M विलयन का pH ज्ञात कीजिए (दुर्बल साथी का pKₐ या pK⁠b चरणों में है)।",
  "s5b":"दुर्बल अम्ल और प्रबल क्षार का लवण: ऋणायन जल-अपघटित होकर OH⁻ बनाता है (क्षारीय)",
  "s5a":"प्रबल अम्ल और दुर्बल क्षार का लवण: धनायन जल-अपघटित होकर H⁺ बनाता है (अम्लीय)",
  "ex.indicator":"🌺 प्राकृतिक सूचक: लिटमस, हल्दी, गुड़हल","ex.react":"🫧 धातुओं और कार्बोनेटों से अम्ल (शिक्षक प्रदर्शन)",
  "indicator.a":"सिरका","indicator.b":"साबुन का घोल","react.a":"तनु अम्ल","react.b":"जस्ते की अभिक्रिया के बाद",
  "t4.indicator":"विलयन 1 (pH {a}) {k1} है; विलयन 2 (pH {b}) {k2} है। हर सूचक पट्टी का रंग बदलता है: लिटमस, हल्दी और गुड़हल को साथ-साथ तुलना कीजिए।",
  "t4.react":"शिक्षक प्रदर्शन: तनु {hcl} में जस्ते के दाने बुलबुले देते हैं और अम्ल खर्च होने पर pH {a} से {b} की ओर बढ़ता है। संगमरमर के टुकड़े CO₂ देते हैं, जो चूने के पानी को दूधिया करती है।",
  "t6":"सूचक pH के साथ रंग बदलते हैं। pH {a} पर: लिटमस {l}, हल्दी {u}, गुड़हल {c}। लिटमस लाइकेन से बनता है; हल्दी (करी) का दाग साबुन से लाल-भूरा हो जाता है; प्याज़ और वनीला जैसे गंधीय सूचक क्षारक में अपनी गंध खो देते हैं।",
  "t7":"धातुओं के साथ अम्ल हाइड्रोजन देते हैं: Zn + 2H⁠Cl → Zn⁠Cl₂ + H₂ (जलती तीली पॉप के साथ बुझती है)। कार्बोनेट और हाइड्रोजन कार्बोनेट के साथ अम्ल CO₂ देते हैं, जो चूने के पानी को दूधिया करती है। कुछ धातुएँ प्रबल क्षारकों से भी अभिक्रिया करती हैं: Zn + 2Na⁠OH → Na₂Zn⁠O₂ + H₂। ये चश्मे के साथ शिक्षक प्रदर्शन हैं।",
  "ind.lit":"लिटमस","ind.tur":"हल्दी","ind.cr":"गुड़हल",
  "col.red":"लाल","col.blue":"नीला","col.purple":"बैंगनी (कोई बदलाव नहीं)","col.yellow":"पीला","col.brown":"लाल-भूरा","col.magenta":"गहरा गुलाबी (मैजेंटा)","col.green":"हरा","col.pink":"हल्का गुलाबी",
  "c.pop":"पॉप!","c.milky":"चूने का पानी दूधिया",
  "q6":"{x} की एक बूँद को {i} से जाँचा गया। कौन सा रंग दिखेगा?",
  "s6a":"{x} का pH लगभग {p} है: यह {k} है।","s6b":"{k} विलयन में {i}: {c}",
  "smp.lemon":"नींबू का रस","smp.vinegar":"सिरका","smp.salt":"नमक का पानी","smp.soda":"खाने के सोडे का घोल","smp.soap":"साबुन का घोल","smp.lime":"चूने का पानी",
  "q7":"शिक्षक प्रदर्शन में {x} पर तनु हाइड्रोक्लोरिक अम्ल डाला जाता है। कौन सी गैस बनती है, और उसकी जाँच कैसे होती है?",
  "sub.zn":"जस्ते के दाने","sub.mg":"मैग्नीशियम का फीता","sub.marble":"संगमरमर के टुकड़े","sub.soda":"खाने का सोडा",
  "s7h":"धातु और अम्ल से लवण और हाइड्रोजन गैस बनती है।","s7c":"कार्बोनेट और अम्ल से लवण, पानी और कार्बन डाइऑक्साइड बनती है।",
  "a7h":"हाइड्रोजन: जलती तीली पॉप के साथ बुझती है","a7c":"कार्बन डाइऑक्साइड: चूने के पानी को दूधिया करती है"
 },
 te:{
  "sw.ex.stomach":"మీ జఠర ఆమ్లం pH {a} వద్ద ఉంది. ఒక యాంటాసిడ్ (ఆమ్లాన్ని తగ్గించే మాత్ర) దాన్ని pH {b} కి మారుస్తుంది. నిజంగా కడుపు నొప్పి ఉంటే డాక్టర్‌ను సంప్రదించండి.","sw.ex.lemon":"నిమ్మరసం pH {a}; సబ్బు pH {b}.","sw.ex.soil":"ఒక రైతు నేల pH {a} వద్ద ఉంది. సున్నం చల్లిన తర్వాత అది pH {b} కి చేరాలి.","sw.ex.pool":"ఒక ఈత కొలను pH {a} వద్ద ఉంది; సిబ్బందికి pH {b} కావాలి.","sw.ex.salt":"నీటిలో కరిగిన రెండు లవణాలు: అమ్మోనియం క్లోరైడ్ pH {a} ఇస్తుంది, సోడియం ఎసిటేట్ pH {b} ఇస్తుంది.","sw.ex.indicator":"వెనిగర్ pH {a}; సబ్బు ద్రావణం pH {b}.","sw.ex.react":"ఒక విలీన ఆమ్లం pH {a} వద్ద మొదలవుతుంది. జింక్ లోహంతో చర్య జరిపాక (ఉపాధ్యాయుడి ప్రదర్శన) అది pH {b} వద్ద ముగుస్తుంది.","sw.scale":"<b>pH</b> (0 నుంచి 14) ఒక ద్రవం ఎంత ఆమ్లంగా ఉందో చెబుతుంది: 7 కంటే తక్కువ <b>ఆమ్లం</b> (నిమ్మలా), 7 తటస్థం (స్వచ్ఛమైన నీరు), 7 కంటే ఎక్కువ క్షారం (సబ్బులా).","sw.kinds":"కాబట్టి pH {a} కి {ka} స్వభావం, pH {b} కి {kb} స్వభావం.","sw.same":"రెండింటి pH ఒకటే, కాబట్టి రెండింటిలో ఆమ్లం సమానంగా ఉంది.","sw.first":"స్కేలుపై 1 మెట్టు అంటే <b>10 రెట్లు</b> ఎక్కువ లేదా తక్కువ ఆమ్లం. అవి {d} మెట్ల దూరంలో ఉన్నాయి, కాబట్టి మొదటిదానిలో రెండోదాని కంటే <b>{R} రెట్లు</b> ఆమ్లం ఉంది.","sw.second":"స్కేలుపై 1 మెట్టు అంటే <b>10 రెట్లు</b> ఎక్కువ లేదా తక్కువ ఆమ్లం. అవి {d} మెట్ల దూరంలో ఉన్నాయి, కాబట్టి రెండోదానిలో మొదటిదాని కంటే <b>{R} రెట్లు</b> ఆమ్లం ఉంది.","sw.ind":"సూచిక కాగితం దీన్ని చూపిస్తుంది: లిట్మస్ pH {a} వద్ద {c1}, pH {b} వద్ద {c2} గా మారుతుంది.","sw.taste":"తెలుసుకోవడానికి ఎప్పుడూ రుచి చూడకండి: రంగు మార్చే సూచిక కాగితం వాడండి.","sw.salt":"ఆమ్లం గానీ క్షారం గానీ కలపలేదు: లవణమే నీటిని కొంచెం ఆమ్లంగా లేదా క్షారంగా చేస్తుంది.","sw.poolUp":"సిబ్బంది ఒక క్షారాన్ని (సోడా యాష్), అంటే ఆమ్లానికి వ్యతిరేకమైనదాన్ని, కలుపుతారు, కాబట్టి pH లక్ష్యానికి పెరుగుతుంది.","sw.poolDown":"సిబ్బంది కొంచెం ఆమ్లం కలుపుతారు, కాబట్టి pH లక్ష్యానికి తగ్గుతుంది.","sw.zincUp":"జింక్ ఆమ్లాన్ని వాడేస్తుంది, కాబట్టి pH పెరుగుతుంది.","sw.zincDown":"ఇక్కడ pH తగ్గింది, కానీ ఆమ్లం వాడితే అది పెరగాలి మాత్రమే: సంఖ్యలు తనిఖీ చేయండి.","sw.neutSoil":"<b>క్షారం</b> (ఆమ్లానికి వ్యతిరేకం, ఇక్కడ సున్నం) కలిపితే కొంత ఆమ్లం రద్దవుతుంది, నీరు, ఒక లవణం ఏర్పడతాయి, కాబట్టి pH పెరుగుతుంది. దీన్నే <b>తటస్థీకరణం</b> అంటారు.","sw.neutAnt":"<b>క్షారం</b> (ఆమ్లానికి వ్యతిరేకం, ఇక్కడ యాంటాసిడ్) కలిపితే కొంత ఆమ్లం రద్దవుతుంది, నీరు, ఒక లవణం ఏర్పడతాయి, కాబట్టి pH పెరుగుతుంది. దీన్నే <b>తటస్థీకరణం</b> అంటారు.","sw.downBase":"ఇక్కడ pH తగ్గింది: దానికి ఆమ్లం కలపాలి, క్షారం కాదు.","sw.try":"ప్రయత్నించండి: ఒక pH స్లైడర్‌ను 7 దాటించి లాగండి: ఎక్కువ ఎరుపు + అంటే ఆమ్లం, ఎక్కువ నీలం − అంటే క్షారం.",
  "name":"pH స్కేలు, తటస్థీకరణం",
  "fsub":"ఆమ్లం + క్షారం → లవణం + నీరు;  pH 7 తటస్థం",
  "idea":"ద్రావణంలో ఎంత H⁺ ఉందో pH చెబుతుంది. స్కేలుపై ప్రతి 1 అడుగు 10 రెట్లు ఎక్కువ లేదా తక్కువ H⁺: 7 కంటే తక్కువ ఆమ్లం, 7 తటస్థం, 7 కంటే ఎక్కువ క్షారం.",
  "p.pH1":"ద్రావణం 1 pH","p.pH2":"ద్రావణం 2 pH",
  "ex.stomach":"🫃 జఠర ఆమ్లం, యాంటాసిడ్","ex.lemon":"🍋 నిమ్మరసం, సబ్బు","ex.soil":"🌾 ఆమ్ల నేలకు సున్నం","ex.pool":"🏊 ఈత కొలను pH",
  "stomach.a":"జఠర ఆమ్లం","stomach.b":"యాంటాసిడ్ తర్వాత","lemon.a":"నిమ్మరసం","lemon.b":"సబ్బు","soil.a":"ఇప్పటి నేల","soil.b":"సున్నం తర్వాత","pool.a":"ఇప్పటి కొలను","pool.b":"లక్ష్యం",
  "k.acid":"ఆమ్ల","k.base":"క్షార","k.neutral":"తటస్థ","v.ratio":"[H⁺] నిష్పత్తి",
  "t1":"pH {a} అంటే [H⁺] = 10^(−{a}) = {H} M: ద్రావణం {k} స్వభావం కలది.",
  "t2d":"pH {a} నుండి pH {b} కి [H⁺] 1/{r} కి తగ్గుతుంది: ప్రతి pH అడుగు × 10.",
  "t2u":"pH {a} నుండి pH {b} కి [H⁺] {r} రెట్లు పెరుగుతుంది: ప్రతి pH అడుగు × 10.",
  "t2n":"రెండింటి pH {a}: [H⁺] సమానం.",
  "t3":"అడగండి: క్షారం కలిపితే pH ఎందుకు పెరుగుతుంది? (దాని OH⁻ అయాన్లు H⁺ అయాన్లను తొలగిస్తాయి: H⁺ + OH⁻ → H₂O.)",
  "t4.stomach":"జఠర ఆమ్లం ({hcl}, pH సుమారు 1.5–3.5) ఆహారం జీర్ణం కావడానికి సహాయపడుతుంది. Mg(OH)₂ వంటి యాంటాసిడ్ అదనపు ఆమ్లాన్ని తటస్థీకరిస్తుంది: Mg(OH)₂ + 2{hcl} → {mgcl} + 2H₂O.",
  "t4.lemon":"నిమ్మరసంలో (pH సుమారు 2) సబ్బు (pH సుమారు 10) కంటే సుమారు 10⁸ రెట్లు ఎక్కువ H⁺ ఉంటుంది. తరగతిలో pH ని సార్వత్రిక సూచిక కాగితంతో చూడండి, రుచి చూసి ఎప్పుడూ కాదు.",
  "t4.soil":"చాలా పంటలు pH 6 నుండి 7.5 వద్ద బాగా పెరుగుతాయి. రైతులు ఆమ్ల నేల pH పెంచడానికి సున్నం (కాల్షియం హైడ్రాక్సైడ్ లేదా కాల్షియం కార్బొనేట్) చల్లుతారు.",
  "t4.pool":"కొలనుల pH ని 7.2 నుండి 7.8 మధ్య ఉంచుతారు: తక్కువైతే కళ్లు మండుతాయి, పైపులు పాడవుతాయి; ఎక్కువైతే క్లోరిన్ సరిగా పనిచేయదు. శిక్షణ పొందిన సిబ్బంది ఆమ్లం లేదా సోడా యాష్ కలుపుతారు.",
  "c.ions":"ద్రావణంలో అయాన్లు","c.key":"ఎరుపు + = H⁺ (ఆమ్లం) · నీలం − = OH⁻ (క్షారం) · బూడిద = H₂O","c.acid":"← ఆమ్ల","c.base":"క్షార →","c.neutral":"తటస్థ",
  "q1":"బోర్డుపై: {A} pH {a}, {B} pH {b}. ప్రతి దానిలో [H⁺] కనుగొనండి. ఎక్కువ ఆమ్ల ద్రావణంలో ఎన్ని రెట్లు ఎక్కువ H⁺ ఉంది?",
  "s1d":"నిష్పత్తి = 10^({d}) = {r}",
  "a1":"ద్రావణం {w} లో {r} రెట్లు ఎక్కువ H⁺ ఉంది",
  "a1n":"pH సమానం: [H⁺] సమానం",
  "q2":"ఒక ద్రావణంలో [H⁺] = {h} M. దాని pH ఎంత? అది ఆమ్లమా, క్షారమా?",
  "a2":"pH = {p}: {k}",
  "q3":"{cA} M హైడ్రోక్లోరిక్ ఆమ్లం {VA} mL ను {cB} M సోడియం హైడ్రాక్సైడ్‌తో తటస్థీకరిస్తారు. ఎన్ని mL క్షారం కావాలి?",
  "s3b":"ఆమ్లం: n = {cA} × {VA} ÷ 1000 = {n} మోల్",
  "s3c":"కావలసిన క్షారం: V = n ÷ c = {n} ÷ {cB} L = {V} mL",
  "q4":"pH {a} ఉన్న ఆమ్లాన్ని నీటితో {f} రెట్లు విలీనం చేశారు. కొత్త pH ఎంత?",
  "s4a":"[H⁺] {f} రెట్లు తగ్గుతుంది",
  "ex.salt":"🧂 లవణ ద్రావణాలు: జలవిశ్లేషణ",
  "salt.a":"NH₄Cl",
  "salt.b":"CH₃C⁠OO⁠Na",
  "t4.salt":"లవణ జలవిశ్లేషణ: ద్రావణం 1 pH {a} ({k1}), ద్రావణం 2 pH {b} ({k2}). NH₄⁺ (బలహీన క్షారం నుండి) నీటికి H⁺ ఇస్తుంది; CH₃C⁠OO⁻ (బలహీన ఆమ్లం నుండి) నీటి నుండి H⁺ తీసుకుని OH⁻ ను వదులుతుంది.",
  "t5":"ఏ లవణాలు నీటి pH ను మారుస్తాయి? బలమైన ఆమ్లం + బలమైన క్షారం (Na⁠Cl): తటస్థం, pH 7. బలమైన ఆమ్లం + బలహీన క్షారం (NH₄Cl): ఆమ్ల. బలహీన ఆమ్లం + బలమైన క్షారం ({ac}): క్షార. బలహీన ఆమ్లం + బలహీన క్షారం: Ka, Kb పై ఆధారపడుతుంది.",
  "q5":"25 °C వద్ద {s} యొక్క {c} M ద్రావణం pH కనుగొనండి (బలహీన భాగస్వామి pKₐ లేదా pK⁠b సోపానాల్లో ఉంది).",
  "s5b":"బలహీన ఆమ్లం, బలమైన క్షారం లవణం: ఆనయాన్ జలవిశ్లేషణ చెంది OH⁻ ఇస్తుంది (క్షార)",
  "s5a":"బలమైన ఆమ్లం, బలహీన క్షారం లవణం: కాటయాన్ జలవిశ్లేషణ చెంది H⁺ ఇస్తుంది (ఆమ్ల)",
  "ex.indicator":"🌺 సహజ సూచికలు: లిట్మస్, పసుపు, మందార","ex.react":"🫧 లోహాలు, కార్బొనేట్లతో ఆమ్లాలు (ఉపాధ్యాయ ప్రదర్శన)",
  "indicator.a":"వెనిగర్","indicator.b":"సబ్బు నీరు","react.a":"విలీన ఆమ్లం","react.b":"జింక్ చర్య తర్వాత",
  "t4.indicator":"ద్రావణం 1 (pH {a}) {k1}; ద్రావణం 2 (pH {b}) {k2}. ప్రతి సూచిక పట్టీ రంగు మారుతుంది: లిట్మస్, పసుపు, మందారలను పక్కపక్కనే పోల్చండి.",
  "t4.react":"ఉపాధ్యాయ ప్రదర్శన: విలీన {hcl} లో జింక్ ముక్కలు బుడగలు ఇస్తాయి, ఆమ్లం ఖర్చయ్యే కొద్దీ pH {a} నుండి {b} వైపు పెరుగుతుంది. పాలరాయి ముక్కలు CO₂ ఇస్తాయి, అది సున్నపు నీటిని పాలవలె చేస్తుంది.",
  "t6":"సూచికలు pH తో రంగు మారుస్తాయి. pH {a} వద్ద: లిట్మస్ {l}, పసుపు {u}, మందార {c}. లిట్మస్ లైకెన్ల నుండి వస్తుంది; పసుపు (కూర) మరక సబ్బుతో ఎరుపు-గోధుమ రంగుకు మారుతుంది; ఉల్లి, వెనిలా వంటి ఘ్రాణ సూచికలు క్షారంలో వాసన కోల్పోతాయి.",
  "t7":"లోహాలతో ఆమ్లాలు హైడ్రోజన్ ఇస్తాయి: Zn + 2H⁠Cl → Zn⁠Cl₂ + H₂ (మండే పుల్ల టప్ మని ఆరిపోతుంది). కార్బొనేట్లు, హైడ్రోజన్ కార్బొనేట్లతో ఆమ్లాలు CO₂ ఇస్తాయి, అది సున్నపు నీటిని పాలవలె చేస్తుంది. కొన్ని లోహాలు బలమైన క్షారాలతోనూ చర్య జరుపుతాయి: Zn + 2Na⁠OH → Na₂Zn⁠O₂ + H₂. ఇవి కళ్లద్దాలతో ఉపాధ్యాయ ప్రదర్శనలు.",
  "ind.lit":"లిట్మస్","ind.tur":"పసుపు","ind.cr":"మందార",
  "col.red":"ఎరుపు","col.blue":"నీలం","col.purple":"ఊదా (మార్పు లేదు)","col.yellow":"పసుపు","col.brown":"ఎరుపు-గోధుమ","col.magenta":"ముదురు గులాబీ (మెజెంటా)","col.green":"ఆకుపచ్చ","col.pink":"లేత గులాబీ",
  "c.pop":"టప్!","c.milky":"సున్నపు నీరు పాలవలె",
  "q6":"{x} చుక్కను {i} తో పరీక్షించారు. ఏ రంగు కనిపిస్తుంది?",
  "s6a":"{x} pH సుమారు {p}: ఇది {k}.","s6b":"{k} ద్రావణంలో {i}: {c}",
  "smp.lemon":"నిమ్మరసం","smp.vinegar":"వెనిగర్","smp.salt":"ఉప్పు నీరు","smp.soda":"వంట సోడా ద్రావణం","smp.soap":"సబ్బు నీరు","smp.lime":"సున్నపు నీరు",
  "q7":"ఉపాధ్యాయ ప్రదర్శనలో {x} కు విలీన హైడ్రోక్లోరిక్ ఆమ్లం కలుపుతారు. ఏ వాయువు ఏర్పడుతుంది, దాన్ని ఎలా పరీక్షిస్తారు?",
  "sub.zn":"జింక్ ముక్కలు","sub.mg":"మెగ్నీషియం రిబ్బను","sub.marble":"పాలరాయి ముక్కలు","sub.soda":"వంట సోడా",
  "s7h":"లోహం, ఆమ్లం కలిసి లవణం, హైడ్రోజన్ వాయువు ఇస్తాయి.","s7c":"కార్బొనేట్, ఆమ్లం కలిసి లవణం, నీరు, కార్బన్ డయాక్సైడ్ ఇస్తాయి.",
  "a7h":"హైడ్రోజన్: మండే పుల్ల టప్ మని ఆరిపోతుంది","a7c":"కార్బన్ డయాక్సైడ్: సున్నపు నీటిని పాలవలె చేస్తుంది"
 },
 ta:{
  "sw.ex.stomach":"உங்கள் வயிற்று அமிலம் pH {a} இல் உள்ளது. ஓர் அமில நீக்கி (அமிலத்தைத் தணிக்கும் மாத்திரை) அதை pH {b} ஆக மாற்றுகிறது. உண்மையான வயிற்று வலிக்கு மருத்துவரைப் பாருங்கள்.","sw.ex.lemon":"எலுமிச்சைச் சாற்றின் pH {a}; சோப்பின் pH {b}.","sw.ex.soil":"ஒரு விவசாயியின் மண் pH {a} இல் உள்ளது. சுண்ணாம்பு தூவிய பின் அது pH {b} ஐ அடைய வேண்டும்.","sw.ex.pool":"ஒரு நீச்சல் குளம் pH {a} இல் உள்ளது; பணியாளர்களுக்கு pH {b} வேண்டும்.","sw.ex.salt":"நீரில் கரைந்த இரண்டு உப்புகள்: அம்மோனியம் குளோரைடு pH {a} தருகிறது, சோடியம் அசிட்டேட் pH {b} தருகிறது.","sw.ex.indicator":"வினிகரின் pH {a}; சோப்புக் கரைசலின் pH {b}.","sw.ex.react":"ஒரு நீர்த்த அமிலம் pH {a} இல் தொடங்குகிறது. துத்தநாக உலோகம் அதனுடன் வினைபுரிய (ஆசிரியர் செய்துகாட்டல்), அது pH {b} இல் முடிகிறது.","sw.scale":"<b>pH</b> (0 முதல் 14) ஒரு திரவம் எவ்வளவு அமிலத்தன்மை கொண்டது என்று சொல்கிறது: 7 க்குக் கீழே <b>அமிலம்</b> (எலுமிச்சை போல), 7 நடுநிலை (தூய நீர்), 7 க்கு மேல் காரம் (சோப்பு போல).","sw.kinds":"எனவே pH {a} என்பது {ka}, pH {b} என்பது {kb}.","sw.same":"இரண்டுக்கும் ஒரே pH, எனவே இரண்டிலும் ஒரே அளவு அமிலம் உள்ளது.","sw.first":"அளவுகோலில் 1 படி என்பது <b>10 மடங்கு</b> அதிக அல்லது குறைந்த அமிலம். அவை {d} படிகள் இடைவெளியில் உள்ளன, எனவே முதலாவதில் இரண்டாவதை விட <b>{R} மடங்கு</b> அமிலம் உள்ளது.","sw.second":"அளவுகோலில் 1 படி என்பது <b>10 மடங்கு</b> அதிக அல்லது குறைந்த அமிலம். அவை {d} படிகள் இடைவெளியில் உள்ளன, எனவே இரண்டாவதில் முதலாவதை விட <b>{R} மடங்கு</b> அமிலம் உள்ளது.","sw.ind":"நிறங்காட்டித் தாள் இதைக் காட்டுகிறது: லிட்மஸ் pH {a} இல் {c1} ஆகவும் pH {b} இல் {c2} ஆகவும் மாறுகிறது.","sw.taste":"அறிய ஒருபோதும் சுவைத்துப் பார்க்காதீர்கள்: நிறம் மாறும் நிறங்காட்டித் தாளைப் பயன்படுத்துங்கள்.","sw.salt":"அமிலமோ காரமோ சேர்க்கப்படவில்லை: உப்பே நீரைச் சற்று அமிலமாகவோ காரமாகவோ ஆக்குகிறது.","sw.poolUp":"பணியாளர்கள் ஒரு காரத்தை (சோடா சாம்பல்), அதாவது அமிலத்தின் எதிர்ப்பொருளைச் சேர்க்கின்றனர், எனவே pH இலக்கு வரை உயர்கிறது.","sw.poolDown":"பணியாளர்கள் சிறிது அமிலம் சேர்க்கின்றனர், எனவே pH இலக்கு வரை குறைகிறது.","sw.zincUp":"துத்தநாகம் அமிலத்தைச் செலவழிக்கிறது, எனவே pH உயர்கிறது.","sw.zincDown":"இங்கே pH குறைந்தது, ஆனால் அமிலம் செலவானால் அது உயர மட்டுமே முடியும்: எண்களைச் சரிபாருங்கள்.","sw.neutSoil":"<b>காரம்</b> (அமிலத்தின் எதிர்ப்பொருள், இங்கே சுண்ணாம்பு) சேர்ப்பது சிறிது அமிலத்தை நீக்கி நீரையும் ஓர் உப்பையும் உருவாக்குகிறது, எனவே pH உயர்கிறது. இதுவே <b>நடுநிலையாக்கல்</b>.","sw.neutAnt":"<b>காரம்</b> (அமிலத்தின் எதிர்ப்பொருள், இங்கே அமில நீக்கி) சேர்ப்பது சிறிது அமிலத்தை நீக்கி நீரையும் ஓர் உப்பையும் உருவாக்குகிறது, எனவே pH உயர்கிறது. இதுவே <b>நடுநிலையாக்கல்</b>.","sw.downBase":"இங்கே pH குறைந்தது: அதற்கு அமிலம் சேர்க்க வேண்டும், காரம் அல்ல.","sw.try":"முயன்று பாருங்கள்: ஒரு pH நகர்த்தியை 7 ஐத் தாண்டி இழுங்கள்: அதிகச் சிவப்பு + என்றால் அமிலம், அதிக நீலம் − என்றால் காரம்.",
  "name":"pH அளவுகோல், நடுநிலையாக்கல்",
  "fsub":"அமிலம் + காரம் → உப்பு + நீர்;  pH 7 நடுநிலை",
  "idea":"ஒரு கரைசலில் எவ்வளவு H⁺ உள்ளது என்பதை pH காட்டுகிறது. அளவுகோலில் ஒவ்வொரு 1 படியும் 10 மடங்கு அதிக அல்லது குறைந்த H⁺: 7 க்குக் கீழ் அமிலம், 7 நடுநிலை, 7 க்கு மேல் காரம்.",
  "p.pH1":"கரைசல் 1 இன் pH","p.pH2":"கரைசல் 2 இன் pH",
  "ex.stomach":"🫃 வயிற்று அமிலமும் அமில நீக்கியும்","ex.lemon":"🍋 எலுமிச்சைச் சாறும் சோப்பும்","ex.soil":"🌾 அமில மண்ணுக்குச் சுண்ணாம்பு","ex.pool":"🏊 நீச்சல் குளத்தின் pH",
  "stomach.a":"வயிற்று அமிலம்","stomach.b":"அமில நீக்கிக்குப் பின்","lemon.a":"எலுமிச்சைச் சாறு","lemon.b":"சோப்பு","soil.a":"இப்போதைய மண்","soil.b":"சுண்ணாம்புக்குப் பின்","pool.a":"இப்போதைய குளம்","pool.b":"இலக்கு",
  "k.acid":"அமிலத்தன்மை","k.base":"காரத்தன்மை","k.neutral":"நடுநிலை","v.ratio":"[H⁺] விகிதம்",
  "t1":"pH {a} என்றால் [H⁺] = 10^(−{a}) = {H} M: கரைசல் {k} கொண்டது.",
  "t2d":"pH {a} இலிருந்து pH {b} க்கு [H⁺] 1/{r} ஆகக் குறைகிறது: ஒவ்வொரு pH படியும் × 10.",
  "t2u":"pH {a} இலிருந்து pH {b} க்கு [H⁺] {r} மடங்கு உயர்கிறது: ஒவ்வொரு pH படியும் × 10.",
  "t2n":"இரண்டின் pH {a}: [H⁺] சமம்.",
  "t3":"கேளுங்கள்: காரம் சேர்த்தால் pH ஏன் உயர்கிறது? (அதன் OH⁻ அயனிகள் H⁺ அயனிகளை நீக்குகின்றன: H⁺ + OH⁻ → H₂O.)",
  "t4.stomach":"வயிற்று அமிலம் ({hcl}, pH சுமார் 1.5–3.5) உணவு செரிக்க உதவுகிறது. Mg(OH)₂ போன்ற அமில நீக்கி மிகுதியான அமிலத்தை நடுநிலையாக்குகிறது: Mg(OH)₂ + 2{hcl} → {mgcl} + 2H₂O.",
  "t4.lemon":"எலுமிச்சைச் சாற்றில் (pH சுமார் 2) சோப்பைவிட (pH சுமார் 10) சுமார் 10⁸ மடங்கு அதிக H⁺ உள்ளது. வகுப்பில் pH ஐப் பொது நிறங்காட்டித் தாளால் சோதியுங்கள், சுவைத்து ஒருபோதும் அல்ல.",
  "t4.soil":"பெரும்பாலான பயிர்கள் pH 6 முதல் 7.5 இல் நன்கு வளரும். அமில மண்ணின் pH ஐ உயர்த்த விவசாயிகள் சுண்ணாம்பு (கால்சியம் ஹைட்ராக்சைடு அல்லது கால்சியம் கார்பனேட்) இடுகிறார்கள்.",
  "t4.pool":"குளங்களின் pH 7.2 முதல் 7.8 வரை வைக்கப்படுகிறது: குறைந்தால் கண் எரியும், குழாய்கள் அரிக்கப்படும்; கூடினால் குளோரின் சரியாக வேலை செய்யாது. பயிற்சி பெற்ற பணியாளர்கள் அமிலம் அல்லது சோடா சாம்பல் சேர்க்கிறார்கள்.",
  "c.ions":"கரைசலில் அயனிகள்","c.key":"சிவப்பு + = H⁺ (அமிலம்) · நீலம் − = OH⁻ (காரம்) · சாம்பல் = H₂O","c.acid":"← அமிலம்","c.base":"காரம் →","c.neutral":"நடுநிலை",
  "q1":"பலகையில்: {A} இன் pH {a}, {B} இன் pH {b}. ஒவ்வொன்றிலும் [H⁺] காண்க. அதிக அமிலக் கரைசலில் எத்தனை மடங்கு அதிக H⁺ உள்ளது?",
  "s1d":"விகிதம் = 10^({d}) = {r}",
  "a1":"கரைசல் {w} இல் {r} மடங்கு அதிக H⁺ உள்ளது",
  "a1n":"pH சமம்: [H⁺] சமம்",
  "q2":"ஒரு கரைசலில் [H⁺] = {h} M. அதன் pH என்ன? அது அமிலமா, காரமா?",
  "a2":"pH = {p}: {k}",
  "q3":"{cA} M ஹைட்ரோகுளோரிக் அமிலம் {VA} mL ஐ {cB} M சோடியம் ஹைட்ராக்சைடால் நடுநிலையாக்க வேண்டும். எத்தனை mL காரம் தேவை?",
  "s3b":"அமிலம்: n = {cA} × {VA} ÷ 1000 = {n} மோல்",
  "s3c":"தேவையான காரம்: V = n ÷ c = {n} ÷ {cB} L = {V} mL",
  "q4":"pH {a} உள்ள அமிலம் நீரால் {f} மடங்கு நீர்க்கப்படுகிறது. புதிய pH என்ன?",
  "s4a":"[H⁺] {f} மடங்கு குறைகிறது",
  "ex.salt":"🧂 உப்புக் கரைசல்கள்: நீராற்பகுப்பு",
  "salt.a":"NH₄Cl",
  "salt.b":"CH₃C⁠OO⁠Na",
  "t4.salt":"உப்பு நீராற்பகுப்பு: கரைசல் 1 இன் pH {a} ({k1}), கரைசல் 2 இன் pH {b} ({k2}). NH₄⁺ (வலிமை குறைந்த காரத்திலிருந்து) நீருக்கு H⁺ தருகிறது; CH₃C⁠OO⁻ (வலிமை குறைந்த அமிலத்திலிருந்து) நீரிலிருந்து H⁺ எடுத்து OH⁻ ஐ விடுகிறது.",
  "t5":"எந்த உப்புகள் நீரின் pH ஐ மாற்றும்? வலிமையான அமிலம் + வலிமையான காரம் (Na⁠Cl): நடுநிலை, pH 7. வலிமையான அமிலம் + வலிமை குறைந்த காரம் (NH₄Cl): அமிலத்தன்மை. வலிமை குறைந்த அமிலம் + வலிமையான காரம் ({ac}): காரத்தன்மை. இரண்டும் வலிமை குறைந்தவை: Ka, Kb ஐப் பொறுத்தது.",
  "q5":"25 °C இல் {s} இன் {c} M கரைசலின் pH ஐக் காண்க (வலிமை குறைந்த பங்காளியின் pKₐ அல்லது pK⁠b படிகளில் உள்ளது).",
  "s5b":"வலிமை குறைந்த அமிலம், வலிமையான காரம் உப்பு: எதிரயனி நீராற்பகுப்படைந்து OH⁻ தருகிறது (காரம்)",
  "s5a":"வலிமையான அமிலம், வலிமை குறைந்த காரம் உப்பு: நேரயனி நீராற்பகுப்படைந்து H⁺ தருகிறது (அமிலம்)",
  "ex.indicator":"🌺 இயற்கை நிறங்காட்டிகள்: லிட்மஸ், மஞ்சள், செம்பருத்தி","ex.react":"🫧 உலோகங்கள், கார்பனேட்டுகளுடன் அமிலங்கள் (ஆசிரியர் செய்முறை)",
  "indicator.a":"வினிகர்","indicator.b":"சோப்புக் கரைசல்","react.a":"நீர்த்த அமிலம்","react.b":"துத்தநாக வினைக்குப் பின்",
  "t4.indicator":"கரைசல் 1 (pH {a}) {k1}; கரைசல் 2 (pH {b}) {k2}. ஒவ்வொரு நிறங்காட்டித் துண்டும் நிறம் மாறுகிறது: லிட்மஸ், மஞ்சள், செம்பருத்தியை அருகருகே ஒப்பிடுங்கள்.",
  "t4.react":"ஆசிரியர் செய்முறை: நீர்த்த {hcl} இல் துத்தநாகத் துகள்கள் குமிழ்கின்றன; அமிலம் செலவாகும்போது pH {a} இலிருந்து {b} நோக்கி உயர்கிறது. சலவைக்கல் துண்டுகள் CO₂ தருகின்றன; அது சுண்ணாம்பு நீரைப் பால் போலாக்குகிறது.",
  "t6":"நிறங்காட்டிகள் pH க்கு ஏற்ப நிறம் மாறுகின்றன. pH {a} இல்: லிட்மஸ் {l}, மஞ்சள் {u}, செம்பருத்தி {c}. லிட்மஸ் லைக்கன்களிலிருந்து கிடைக்கிறது; மஞ்சள் (குழம்பு) கறை சோப்புடன் சிவப்பு-பழுப்பாகிறது; வெங்காயம், வெனிலா போன்ற மண நிறங்காட்டிகள் காரத்தில் மணத்தை இழக்கின்றன.",
  "t7":"உலோகங்களுடன் அமிலங்கள் ஹைட்ரஜன் தருகின்றன: Zn + 2H⁠Cl → Zn⁠Cl₂ + H₂ (எரியும் குச்சி பாப் ஒலியுடன் அணைகிறது). கார்பனேட், ஹைட்ரஜன் கார்பனேட்டுகளுடன் அமிலங்கள் CO₂ தருகின்றன; அது சுண்ணாம்பு நீரைப் பால் போலாக்குகிறது. சில உலோகங்கள் வலிமையான காரங்களுடனும் வினைபுரிகின்றன: Zn + 2Na⁠OH → Na₂Zn⁠O₂ + H₂. இவை கண்ணாடி அணிந்த ஆசிரியர் செய்முறைகள்.",
  "ind.lit":"லிட்மஸ்","ind.tur":"மஞ்சள்","ind.cr":"செம்பருத்தி",
  "col.red":"சிவப்பு","col.blue":"நீலம்","col.purple":"ஊதா (மாற்றம் இல்லை)","col.yellow":"மஞ்சள்","col.brown":"சிவப்பு-பழுப்பு","col.magenta":"அடர் இளஞ்சிவப்பு (மெஜந்தா)","col.green":"பச்சை","col.pink":"வெளிர் இளஞ்சிவப்பு",
  "c.pop":"பாப்!","c.milky":"சுண்ணாம்பு நீர் பால் போல",
  "q6":"{x} இன் ஒரு துளி {i} ஆல் சோதிக்கப்படுகிறது. என்ன நிறம் தெரியும்?",
  "s6a":"{x} இன் pH சுமார் {p}: இது {k} கொண்டது.","s6b":"{k} கரைசலில் {i}: {c}",
  "smp.lemon":"எலுமிச்சைச் சாறு","smp.vinegar":"வினிகர்","smp.salt":"உப்பு நீர்","smp.soda":"சமையல் சோடா கரைசல்","smp.soap":"சோப்புக் கரைசல்","smp.lime":"சுண்ணாம்பு நீர்",
  "q7":"ஆசிரியர் செய்முறையில் {x} உடன் நீர்த்த ஹைட்ரோகுளோரிக் அமிலம் சேர்க்கப்படுகிறது. எந்த வாயு உருவாகிறது, அதை எப்படிச் சோதிப்பது?",
  "sub.zn":"துத்தநாகத் துகள்கள்","sub.mg":"மெக்னீசியம் நாடா","sub.marble":"சலவைக்கல் துண்டுகள்","sub.soda":"சமையல் சோடா",
  "s7h":"உலோகமும் அமிலமும் உப்பையும் ஹைட்ரஜன் வாயுவையும் தருகின்றன.","s7c":"கார்பனேட்டும் அமிலமும் உப்பு, நீர், கார்பன் டைஆக்சைடு தருகின்றன.",
  "a7h":"ஹைட்ரஜன்: எரியும் குச்சி பாப் ஒலியுடன் அணைகிறது","a7c":"கார்பன் டைஆக்சைடு: சுண்ணாம்பு நீரைப் பால் போலாக்குகிறது"
 },
 kn:{
  "sw.ex.stomach":"ನಿಮ್ಮ ಜಠರದ ಆಮ್ಲ pH {a} ನಲ್ಲಿದೆ. ಒಂದು ಆಂಟಾಸಿಡ್ (ಆಮ್ಲವನ್ನು ಶಮನಗೊಳಿಸುವ ಮಾತ್ರೆ) ಅದನ್ನು pH {b} ಗೆ ಬದಲಿಸುತ್ತದೆ. ನಿಜವಾದ ಹೊಟ್ಟೆನೋವಿಗೆ ವೈದ್ಯರನ್ನು ಕಾಣಿ.","sw.ex.lemon":"ನಿಂಬೆ ರಸದ pH {a}; ಸೋಪಿನ pH {b}.","sw.ex.soil":"ಒಬ್ಬ ರೈತನ ಮಣ್ಣು pH {a} ನಲ್ಲಿದೆ. ಸುಣ್ಣ ಹರಡಿದ ನಂತರ ಅದು pH {b} ತಲುಪಬೇಕು.","sw.ex.pool":"ಒಂದು ಈಜುಕೊಳ pH {a} ನಲ್ಲಿದೆ; ಸಿಬ್ಬಂದಿಗೆ pH {b} ಬೇಕು.","sw.ex.salt":"ನೀರಿನಲ್ಲಿ ಕರಗಿದ ಎರಡು ಲವಣಗಳು: ಅಮೋನಿಯಂ ಕ್ಲೋರೈಡ್ pH {a} ನೀಡುತ್ತದೆ, ಸೋಡಿಯಂ ಅಸಿಟೇಟ್ pH {b} ನೀಡುತ್ತದೆ.","sw.ex.indicator":"ವಿನೆಗರ್‌ನ pH {a}; ಸೋಪಿನ ದ್ರಾವಣದ pH {b}.","sw.ex.react":"ಒಂದು ದುರ್ಬಲ ಆಮ್ಲ pH {a} ನಲ್ಲಿ ಆರಂಭವಾಗುತ್ತದೆ. ಸತುವಿನ ಲೋಹ ಅದರೊಂದಿಗೆ ವರ್ತಿಸಿದಾಗ (ಶಿಕ್ಷಕರ ಪ್ರಾತ್ಯಕ್ಷಿಕೆ) ಅದು pH {b} ನಲ್ಲಿ ಮುಗಿಯುತ್ತದೆ.","sw.scale":"<b>pH</b> (0 ರಿಂದ 14) ಒಂದು ದ್ರವ ಎಷ್ಟು ಆಮ್ಲೀಯ ಎಂದು ಹೇಳುತ್ತದೆ: 7 ಕ್ಕಿಂತ ಕಡಿಮೆ <b>ಆಮ್ಲೀಯ</b> (ನಿಂಬೆಯಂತೆ), 7 ತಟಸ್ಥ (ಶುದ್ಧ ನೀರು), 7 ಕ್ಕಿಂತ ಹೆಚ್ಚು ಪ್ರತ್ಯಾಮ್ಲೀಯ (ಸೋಪಿನಂತೆ).","sw.kinds":"ಆದ್ದರಿಂದ pH {a} {ka}, ಮತ್ತು pH {b} {kb}.","sw.same":"ಎರಡರ pH ಒಂದೇ, ಆದ್ದರಿಂದ ಎರಡರಲ್ಲೂ ಅಷ್ಟೇ ಆಮ್ಲ ಇದೆ.","sw.first":"ಮಾಪಕದಲ್ಲಿ 1 ಹೆಜ್ಜೆ ಎಂದರೆ <b>10 ಪಟ್ಟು</b> ಹೆಚ್ಚು ಅಥವಾ ಕಡಿಮೆ ಆಮ್ಲ. ಅವು {d} ಹೆಜ್ಜೆ ದೂರದಲ್ಲಿವೆ, ಆದ್ದರಿಂದ ಮೊದಲನೆಯದರಲ್ಲಿ ಎರಡನೆಯದಕ್ಕಿಂತ <b>{R} ಪಟ್ಟು</b> ಆಮ್ಲ ಇದೆ.","sw.second":"ಮಾಪಕದಲ್ಲಿ 1 ಹೆಜ್ಜೆ ಎಂದರೆ <b>10 ಪಟ್ಟು</b> ಹೆಚ್ಚು ಅಥವಾ ಕಡಿಮೆ ಆಮ್ಲ. ಅವು {d} ಹೆಜ್ಜೆ ದೂರದಲ್ಲಿವೆ, ಆದ್ದರಿಂದ ಎರಡನೆಯದರಲ್ಲಿ ಮೊದಲನೆಯದಕ್ಕಿಂತ <b>{R} ಪಟ್ಟು</b> ಆಮ್ಲ ಇದೆ.","sw.ind":"ಸೂಚಕ ಕಾಗದ ಇದನ್ನು ತೋರಿಸುತ್ತದೆ: ಲಿಟ್ಮಸ್ pH {a} ನಲ್ಲಿ {c1} ಮತ್ತು pH {b} ನಲ್ಲಿ {c2} ಆಗುತ್ತದೆ.","sw.taste":"ತಿಳಿಯಲು ಎಂದೂ ರುಚಿ ನೋಡಬೇಡಿ: ಬಣ್ಣ ಬದಲಿಸುವ ಸೂಚಕ ಕಾಗದ ಬಳಸಿ.","sw.salt":"ಯಾವುದೇ ಆಮ್ಲ ಅಥವಾ ಪ್ರತ್ಯಾಮ್ಲ ಸೇರಿಸಿಲ್ಲ: ಲವಣವೇ ನೀರನ್ನು ಸ್ವಲ್ಪ ಆಮ್ಲೀಯ ಅಥವಾ ಪ್ರತ್ಯಾಮ್ಲೀಯವಾಗಿಸುತ್ತದೆ.","sw.poolUp":"ಸಿಬ್ಬಂದಿ ಒಂದು ಪ್ರತ್ಯಾಮ್ಲ (ಸೋಡಾ ಬೂದಿ), ಅಂದರೆ ಆಮ್ಲದ ವಿರುದ್ಧದ್ದನ್ನು, ಸೇರಿಸುತ್ತಾರೆ, ಆದ್ದರಿಂದ pH ಗುರಿಯವರೆಗೆ ಏರುತ್ತದೆ.","sw.poolDown":"ಸಿಬ್ಬಂದಿ ಸ್ವಲ್ಪ ಆಮ್ಲ ಸೇರಿಸುತ್ತಾರೆ, ಆದ್ದರಿಂದ pH ಗುರಿಯವರೆಗೆ ಇಳಿಯುತ್ತದೆ.","sw.zincUp":"ಸತು ಆಮ್ಲವನ್ನು ಬಳಸಿಕೊಳ್ಳುತ್ತದೆ, ಆದ್ದರಿಂದ pH ಏರುತ್ತದೆ.","sw.zincDown":"ಇಲ್ಲಿ pH ಇಳಿಯಿತು, ಆದರೆ ಆಮ್ಲ ಬಳಕೆಯಾದರೆ ಅದು ಏರಬೇಕಷ್ಟೇ: ಸಂಖ್ಯೆಗಳನ್ನು ಪರೀಕ್ಷಿಸಿ.","sw.neutSoil":"<b>ಪ್ರತ್ಯಾಮ್ಲ</b> (ಆಮ್ಲದ ವಿರುದ್ಧ, ಇಲ್ಲಿ ಸುಣ್ಣ) ಸೇರಿಸಿದರೆ ಸ್ವಲ್ಪ ಆಮ್ಲ ರದ್ದಾಗಿ ನೀರು ಮತ್ತು ಒಂದು ಲವಣ ಉಂಟಾಗುತ್ತವೆ, ಆದ್ದರಿಂದ pH ಏರುತ್ತದೆ. ಇದೇ <b>ತಟಸ್ಥೀಕರಣ</b>.","sw.neutAnt":"<b>ಪ್ರತ್ಯಾಮ್ಲ</b> (ಆಮ್ಲದ ವಿರುದ್ಧ, ಇಲ್ಲಿ ಆಂಟಾಸಿಡ್) ಸೇರಿಸಿದರೆ ಸ್ವಲ್ಪ ಆಮ್ಲ ರದ್ದಾಗಿ ನೀರು ಮತ್ತು ಒಂದು ಲವಣ ಉಂಟಾಗುತ್ತವೆ, ಆದ್ದರಿಂದ pH ಏರುತ್ತದೆ. ಇದೇ <b>ತಟಸ್ಥೀಕರಣ</b>.","sw.downBase":"ಇಲ್ಲಿ pH ಬದಲಿಗೆ ಇಳಿಯಿತು: ಅದಕ್ಕೆ ಆಮ್ಲ ಸೇರಿಸಬೇಕು, ಪ್ರತ್ಯಾಮ್ಲವಲ್ಲ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಒಂದು pH ಸ್ಲೈಡರ್ ಅನ್ನು 7 ದಾಟಿ ಎಳೆಯಿರಿ: ಹೆಚ್ಚು ಕೆಂಪು + ಎಂದರೆ ಆಮ್ಲ, ಹೆಚ್ಚು ನೀಲಿ − ಎಂದರೆ ಪ್ರತ್ಯಾಮ್ಲ.",
  "name":"pH ಮಾಪಕ ಮತ್ತು ತಟಸ್ಥೀಕರಣ",
  "fsub":"ಆಮ್ಲ + ಪ್ರತ್ಯಾಮ್ಲ → ಲವಣ + ನೀರು;  pH 7 ತಟಸ್ಥ",
  "idea":"ದ್ರಾವಣದಲ್ಲಿ ಎಷ್ಟು H⁺ ಇದೆ ಎಂದು pH ತಿಳಿಸುತ್ತದೆ. ಮಾಪಕದಲ್ಲಿ ಪ್ರತಿ 1 ಹೆಜ್ಜೆ 10 ಪಟ್ಟು ಹೆಚ್ಚು ಅಥವಾ ಕಡಿಮೆ H⁺: 7 ಕ್ಕಿಂತ ಕಡಿಮೆ ಆಮ್ಲೀಯ, 7 ತಟಸ್ಥ, 7 ಕ್ಕಿಂತ ಹೆಚ್ಚು ಪ್ರತ್ಯಾಮ್ಲೀಯ.",
  "p.pH1":"ದ್ರಾವಣ 1 ರ pH","p.pH2":"ದ್ರಾವಣ 2 ರ pH",
  "ex.stomach":"🫃 ಜಠರದ ಆಮ್ಲ ಮತ್ತು ಆಂಟಾಸಿಡ್","ex.lemon":"🍋 ನಿಂಬೆ ರಸ ಮತ್ತು ಸೋಪು","ex.soil":"🌾 ಆಮ್ಲೀಯ ಮಣ್ಣಿಗೆ ಸುಣ್ಣ","ex.pool":"🏊 ಈಜುಕೊಳದ pH",
  "stomach.a":"ಜಠರದ ಆಮ್ಲ","stomach.b":"ಆಂಟಾಸಿಡ್ ನಂತರ","lemon.a":"ನಿಂಬೆ ರಸ","lemon.b":"ಸೋಪು","soil.a":"ಈಗಿನ ಮಣ್ಣು","soil.b":"ಸುಣ್ಣದ ನಂತರ","pool.a":"ಈಗಿನ ಕೊಳ","pool.b":"ಗುರಿ",
  "k.acid":"ಆಮ್ಲೀಯ","k.base":"ಪ್ರತ್ಯಾಮ್ಲೀಯ","k.neutral":"ತಟಸ್ಥ","v.ratio":"[H⁺] ಅನುಪಾತ",
  "t1":"pH {a} ಎಂದರೆ [H⁺] = 10^(−{a}) = {H} M: ದ್ರಾವಣ {k}.",
  "t2d":"pH {a} ಇಂದ pH {b} ಗೆ [H⁺] 1/{r} ಕ್ಕೆ ಇಳಿಯುತ್ತದೆ: ಪ್ರತಿ pH ಹೆಜ್ಜೆ × 10.",
  "t2u":"pH {a} ಇಂದ pH {b} ಗೆ [H⁺] {r} ಪಟ್ಟು ಏರುತ್ತದೆ: ಪ್ರತಿ pH ಹೆಜ್ಜೆ × 10.",
  "t2n":"ಎರಡರ pH {a}: [H⁺] ಸಮ.",
  "t3":"ಕೇಳಿ: ಪ್ರತ್ಯಾಮ್ಲ ಸೇರಿಸಿದರೆ pH ಏಕೆ ಏರುತ್ತದೆ? (ಅದರ OH⁻ ಅಯಾನುಗಳು H⁺ ಅಯಾನುಗಳನ್ನು ತೆಗೆಯುತ್ತವೆ: H⁺ + OH⁻ → H₂O.)",
  "t4.stomach":"ಜಠರದ ಆಮ್ಲ ({hcl}, pH ಸುಮಾರು 1.5–3.5) ಆಹಾರ ಜೀರ್ಣಕ್ಕೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ. Mg(OH)₂ ನಂತಹ ಆಂಟಾಸಿಡ್ ಹೆಚ್ಚುವರಿ ಆಮ್ಲವನ್ನು ತಟಸ್ಥಗೊಳಿಸುತ್ತದೆ: Mg(OH)₂ + 2{hcl} → {mgcl} + 2H₂O.",
  "t4.lemon":"ನಿಂಬೆ ರಸದಲ್ಲಿ (pH ಸುಮಾರು 2) ಸೋಪಿಗಿಂತ (pH ಸುಮಾರು 10) ಸುಮಾರು 10⁸ ಪಟ್ಟು ಹೆಚ್ಚು H⁺ ಇದೆ. ತರಗತಿಯಲ್ಲಿ pH ಅನ್ನು ಸಾರ್ವತ್ರಿಕ ಸೂಚಕ ಕಾಗದದಿಂದ ಪರೀಕ್ಷಿಸಿ, ರುಚಿ ನೋಡಿ ಎಂದಿಗೂ ಅಲ್ಲ.",
  "t4.soil":"ಹೆಚ್ಚಿನ ಬೆಳೆಗಳು pH 6 ರಿಂದ 7.5 ರಲ್ಲಿ ಚೆನ್ನಾಗಿ ಬೆಳೆಯುತ್ತವೆ. ಆಮ್ಲೀಯ ಮಣ್ಣಿನ pH ಏರಿಸಲು ರೈತರು ಸುಣ್ಣ (ಕ್ಯಾಲ್ಸಿಯಂ ಹೈಡ್ರಾಕ್ಸೈಡ್ ಅಥವಾ ಕ್ಯಾಲ್ಸಿಯಂ ಕಾರ್ಬೋನೇಟ್) ಹಾಕುತ್ತಾರೆ.",
  "t4.pool":"ಈಜುಕೊಳಗಳ pH ಅನ್ನು 7.2 ರಿಂದ 7.8 ರಲ್ಲಿ ಇಡುತ್ತಾರೆ: ಕಡಿಮೆಯಾದರೆ ಕಣ್ಣು ಉರಿಯುತ್ತದೆ, ಕೊಳವೆಗಳು ಹಾಳಾಗುತ್ತವೆ; ಹೆಚ್ಚಾದರೆ ಕ್ಲೋರಿನ್ ಸರಿಯಾಗಿ ಕೆಲಸ ಮಾಡದು. ತರಬೇತಿ ಪಡೆದ ಸಿಬ್ಬಂದಿ ಆಮ್ಲ ಅಥವಾ ಸೋಡಾ ಬೂದಿ ಸೇರಿಸುತ್ತಾರೆ.",
  "c.ions":"ದ್ರಾವಣದಲ್ಲಿನ ಅಯಾನುಗಳು","c.key":"ಕೆಂಪು + = H⁺ (ಆಮ್ಲ) · ನೀಲಿ − = OH⁻ (ಪ್ರತ್ಯಾಮ್ಲ) · ಬೂದು = H₂O","c.acid":"← ಆಮ್ಲೀಯ","c.base":"ಪ್ರತ್ಯಾಮ್ಲೀಯ →","c.neutral":"ತಟಸ್ಥ",
  "q1":"ಫಲಕದಲ್ಲಿ: {A} ರ pH {a}, {B} ರ pH {b}. ಪ್ರತಿಯೊಂದರಲ್ಲಿ [H⁺] ಕಂಡುಹಿಡಿಯಿರಿ. ಹೆಚ್ಚು ಆಮ್ಲೀಯ ದ್ರಾವಣದಲ್ಲಿ ಎಷ್ಟು ಪಟ್ಟು ಹೆಚ್ಚು H⁺ ಇದೆ?",
  "s1d":"ಅನುಪಾತ = 10^({d}) = {r}",
  "a1":"ದ್ರಾವಣ {w} ರಲ್ಲಿ {r} ಪಟ್ಟು ಹೆಚ್ಚು H⁺ ಇದೆ",
  "a1n":"pH ಸಮ: [H⁺] ಸಮ",
  "q2":"ಒಂದು ದ್ರಾವಣದಲ್ಲಿ [H⁺] = {h} M. ಅದರ pH ಎಷ್ಟು? ಅದು ಆಮ್ಲೀಯವೇ, ಪ್ರತ್ಯಾಮ್ಲೀಯವೇ?",
  "a2":"pH = {p}: {k}",
  "q3":"{cA} M ಹೈಡ್ರೋಕ್ಲೋರಿಕ್ ಆಮ್ಲದ {VA} mL ಅನ್ನು {cB} M ಸೋಡಿಯಂ ಹೈಡ್ರಾಕ್ಸೈಡ್‌ನಿಂದ ತಟಸ್ಥಗೊಳಿಸಲಾಗುತ್ತದೆ. ಎಷ್ಟು mL ಪ್ರತ್ಯಾಮ್ಲ ಬೇಕು?",
  "s3b":"ಆಮ್ಲ: n = {cA} × {VA} ÷ 1000 = {n} ಮೋಲ್",
  "s3c":"ಬೇಕಾದ ಪ್ರತ್ಯಾಮ್ಲ: V = n ÷ c = {n} ÷ {cB} L = {V} mL",
  "q4":"pH {a} ಇರುವ ಆಮ್ಲವನ್ನು ನೀರಿನಿಂದ {f} ಪಟ್ಟು ದುರ್ಬಲಗೊಳಿಸಲಾಗಿದೆ. ಹೊಸ pH ಎಷ್ಟು?",
  "s4a":"[H⁺] {f} ಪಟ್ಟು ಕಡಿಮೆಯಾಗುತ್ತದೆ",
  "ex.salt":"🧂 ಲವಣ ದ್ರಾವಣಗಳು: ಜಲವಿಭಜನೆ",
  "salt.a":"NH₄Cl",
  "salt.b":"CH₃C⁠OO⁠Na",
  "t4.salt":"ಲವಣ ಜಲವಿಭಜನೆ: ದ್ರಾವಣ 1 ರ pH {a} ({k1}), ದ್ರಾವಣ 2 ರ pH {b} ({k2}). NH₄⁺ (ದುರ್ಬಲ ಪ್ರತ್ಯಾಮ್ಲದಿಂದ) ನೀರಿಗೆ H⁺ ಕೊಡುತ್ತದೆ; CH₃C⁠OO⁻ (ದುರ್ಬಲ ಆಮ್ಲದಿಂದ) ನೀರಿನಿಂದ H⁺ ತೆಗೆದುಕೊಂಡು OH⁻ ಬಿಡುತ್ತದೆ.",
  "t5":"ಯಾವ ಲವಣಗಳು ನೀರಿನ pH ಬದಲಿಸುತ್ತವೆ? ಪ್ರಬಲ ಆಮ್ಲ + ಪ್ರಬಲ ಪ್ರತ್ಯಾಮ್ಲ (Na⁠Cl): ತಟಸ್ಥ, pH 7. ಪ್ರಬಲ ಆಮ್ಲ + ದುರ್ಬಲ ಪ್ರತ್ಯಾಮ್ಲ (NH₄Cl): ಆಮ್ಲೀಯ. ದುರ್ಬಲ ಆಮ್ಲ + ಪ್ರಬಲ ಪ್ರತ್ಯಾಮ್ಲ ({ac}): ಪ್ರತ್ಯಾಮ್ಲೀಯ. ಎರಡೂ ದುರ್ಬಲ: Ka, Kb ಅವಲಂಬಿಸಿದೆ.",
  "q5":"25 °C ನಲ್ಲಿ {s} ನ {c} M ದ್ರಾವಣದ pH ಕಂಡುಹಿಡಿಯಿರಿ (ದುರ್ಬಲ ಜೊತೆಗಾರನ pKₐ ಅಥವಾ pK⁠b ಹಂತಗಳಲ್ಲಿದೆ).",
  "s5b":"ದುರ್ಬಲ ಆಮ್ಲ ಮತ್ತು ಪ್ರಬಲ ಪ್ರತ್ಯಾಮ್ಲದ ಲವಣ: ಋಣ ಅಯಾನು ಜಲವಿಭಜನೆಗೊಂಡು OH⁻ ಕೊಡುತ್ತದೆ (ಪ್ರತ್ಯಾಮ್ಲೀಯ)",
  "s5a":"ಪ್ರಬಲ ಆಮ್ಲ ಮತ್ತು ದುರ್ಬಲ ಪ್ರತ್ಯಾಮ್ಲದ ಲವಣ: ಧನ ಅಯಾನು ಜಲವಿಭಜನೆಗೊಂಡು H⁺ ಕೊಡುತ್ತದೆ (ಆಮ್ಲೀಯ)",
  "ex.indicator":"🌺 ನೈಸರ್ಗಿಕ ಸೂಚಕಗಳು: ಲಿಟ್ಮಸ್, ಅರಿಶಿನ, ದಾಸವಾಳ","ex.react":"🫧 ಲೋಹಗಳು, ಕಾರ್ಬೊನೇಟ್‌ಗಳೊಂದಿಗೆ ಆಮ್ಲಗಳು (ಶಿಕ್ಷಕರ ಪ್ರದರ್ಶನ)",
  "indicator.a":"ವಿನೆಗರ್","indicator.b":"ಸೋಪಿನ ನೀರು","react.a":"ಸಾರರಿಕ್ತ ಆಮ್ಲ","react.b":"ಸತುವಿನ ಕ್ರಿಯೆಯ ನಂತರ",
  "t4.indicator":"ದ್ರಾವಣ 1 (pH {a}) {k1}; ದ್ರಾವಣ 2 (pH {b}) {k2}. ಪ್ರತಿ ಸೂಚಕ ಪಟ್ಟಿಯ ಬಣ್ಣ ಬದಲಾಗುತ್ತದೆ: ಲಿಟ್ಮಸ್, ಅರಿಶಿನ, ದಾಸವಾಳವನ್ನು ಅಕ್ಕಪಕ್ಕ ಹೋಲಿಸಿ.",
  "t4.react":"ಶಿಕ್ಷಕರ ಪ್ರದರ್ಶನ: ಸಾರರಿಕ್ತ {hcl} ನಲ್ಲಿ ಸತುವಿನ ಚೂರುಗಳು ಗುಳ್ಳೆ ಬಿಡುತ್ತವೆ; ಆಮ್ಲ ಖರ್ಚಾದಂತೆ pH {a} ಯಿಂದ {b} ಕಡೆಗೆ ಏರುತ್ತದೆ. ಅಮೃತಶಿಲೆ ಚೂರುಗಳು CO₂ ಕೊಡುತ್ತವೆ; ಅದು ಸುಣ್ಣದ ನೀರನ್ನು ಹಾಲಿನಂತೆ ಮಾಡುತ್ತದೆ.",
  "t6":"ಸೂಚಕಗಳು pH ಗೆ ತಕ್ಕಂತೆ ಬಣ್ಣ ಬದಲಿಸುತ್ತವೆ. pH {a} ನಲ್ಲಿ: ಲಿಟ್ಮಸ್ {l}, ಅರಿಶಿನ {u}, ದಾಸವಾಳ {c}. ಲಿಟ್ಮಸ್ ಕಲ್ಲುಹೂವಿನಿಂದ ಬರುತ್ತದೆ; ಅರಿಶಿನದ (ಸಾರಿನ) ಕಲೆ ಸೋಪಿನಿಂದ ಕೆಂಪು-ಕಂದಾಗುತ್ತದೆ; ಈರುಳ್ಳಿ, ವೆನಿಲಾದಂತಹ ಘ್ರಾಣ ಸೂಚಕಗಳು ಪ್ರತ್ಯಾಮ್ಲದಲ್ಲಿ ವಾಸನೆ ಕಳೆದುಕೊಳ್ಳುತ್ತವೆ.",
  "t7":"ಲೋಹಗಳೊಂದಿಗೆ ಆಮ್ಲಗಳು ಜಲಜನಕ ಕೊಡುತ್ತವೆ: Zn + 2H⁠Cl → Zn⁠Cl₂ + H₂ (ಉರಿಯುವ ಕಡ್ಡಿ ಪಾಪ್ ಶಬ್ದದೊಂದಿಗೆ ಆರುತ್ತದೆ). ಕಾರ್ಬೊನೇಟ್, ಹೈಡ್ರೋಜನ್ ಕಾರ್ಬೊನೇಟ್‌ಗಳೊಂದಿಗೆ ಆಮ್ಲಗಳು CO₂ ಕೊಡುತ್ತವೆ; ಅದು ಸುಣ್ಣದ ನೀರನ್ನು ಹಾಲಿನಂತೆ ಮಾಡುತ್ತದೆ. ಕೆಲವು ಲೋಹಗಳು ಪ್ರಬಲ ಪ್ರತ್ಯಾಮ್ಲಗಳೊಂದಿಗೂ ಕ್ರಿಯೆ ನಡೆಸುತ್ತವೆ: Zn + 2Na⁠OH → Na₂Zn⁠O₂ + H₂. ಇವು ಕನ್ನಡಕ ಧರಿಸಿದ ಶಿಕ್ಷಕರ ಪ್ರದರ್ಶನಗಳು.",
  "ind.lit":"ಲಿಟ್ಮಸ್","ind.tur":"ಅರಿಶಿನ","ind.cr":"ದಾಸವಾಳ",
  "col.red":"ಕೆಂಪು","col.blue":"ನೀಲಿ","col.purple":"ನೇರಳೆ (ಬದಲಾವಣೆ ಇಲ್ಲ)","col.yellow":"ಹಳದಿ","col.brown":"ಕೆಂಪು-ಕಂದು","col.magenta":"ಗಾಢ ಗುಲಾಬಿ (ಮೆಜೆಂಟಾ)","col.green":"ಹಸಿರು","col.pink":"ತಿಳಿ ಗುಲಾಬಿ",
  "c.pop":"ಪಾಪ್!","c.milky":"ಸುಣ್ಣದ ನೀರು ಹಾಲಿನಂತೆ",
  "q6":"{x} ಯ ಒಂದು ಹನಿಯನ್ನು {i} ಯಿಂದ ಪರೀಕ್ಷಿಸಲಾಗಿದೆ. ಯಾವ ಬಣ್ಣ ಕಾಣುತ್ತದೆ?",
  "s6a":"{x} ಯ pH ಸುಮಾರು {p}: ಇದು {k}.","s6b":"{k} ದ್ರಾವಣದಲ್ಲಿ {i}: {c}",
  "smp.lemon":"ನಿಂಬೆ ರಸ","smp.vinegar":"ವಿನೆಗರ್","smp.salt":"ಉಪ್ಪು ನೀರು","smp.soda":"ಅಡುಗೆ ಸೋಡಾ ದ್ರಾವಣ","smp.soap":"ಸೋಪಿನ ನೀರು","smp.lime":"ಸುಣ್ಣದ ನೀರು",
  "q7":"ಶಿಕ್ಷಕರ ಪ್ರದರ್ಶನದಲ್ಲಿ {x} ಗೆ ಸಾರರಿಕ್ತ ಹೈಡ್ರೋಕ್ಲೋರಿಕ್ ಆಮ್ಲ ಸೇರಿಸುತ್ತಾರೆ. ಯಾವ ಅನಿಲ ಉಂಟಾಗುತ್ತದೆ, ಅದನ್ನು ಹೇಗೆ ಪರೀಕ್ಷಿಸುವುದು?",
  "sub.zn":"ಸತುವಿನ ಚೂರುಗಳು","sub.mg":"ಮೆಗ್ನೀಸಿಯಮ್ ಪಟ್ಟಿ","sub.marble":"ಅಮೃತಶಿಲೆ ಚೂರುಗಳು","sub.soda":"ಅಡುಗೆ ಸೋಡಾ",
  "s7h":"ಲೋಹ ಮತ್ತು ಆಮ್ಲ ಲವಣ ಹಾಗೂ ಜಲಜನಕ ಅನಿಲ ಕೊಡುತ್ತವೆ.","s7c":"ಕಾರ್ಬೊನೇಟ್ ಮತ್ತು ಆಮ್ಲ ಲವಣ, ನೀರು, ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್ ಕೊಡುತ್ತವೆ.",
  "a7h":"ಜಲಜನಕ: ಉರಿಯುವ ಕಡ್ಡಿ ಪಾಪ್ ಶಬ್ದದೊಂದಿಗೆ ಆರುತ್ತದೆ","a7c":"ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್: ಸುಣ್ಣದ ನೀರನ್ನು ಹಾಲಿನಂತೆ ಮಾಡುತ್ತದೆ"
 }
},
kw:{
  en:{law:[" ph ","ph=","ph:","acidic","acid","alkali","alkaline","neutralis","neutraliz","indicator","litmus","salt hydrolysis"],
    ex:{stomach:["stomach","antacid","acidity","heartburn","indigestion","gastric"],lemon:["lemon","soap","citrus"],soil:["soil","liming","lime","crop","farmer"],pool:["pool","swimming","chlorine"],salt:["salt hydrolysis","hydrolysis of salt","ammonium chloride","sodium acetate","sodium ethanoate"],indicator:["turmeric","china rose","hibiscus","natural indicator","olfactory indicator"],react:["zinc granules","marble chips","limewater","acid with metal","acid and metal","acid with carbonate","acid and carbonate"]},
    param:{}},
  es:{law:[" ph ","ácid","alcalin","básic","neutraliz","indicador","tornasol","hidrólisis de sales"],
    ex:{stomach:["estómago","antiácido","acidez","agruras","indigestión"],lemon:["limón","jabón","cítric"],soil:["suelo","cal ","encalado","cultivo","agricultor"],pool:["piscina","alberca","cloro"],salt:["hidrólisis","cloruro de amonio","acetato de sodio"],indicator:["cúrcuma","jamaica","indicadores naturales","indicador natural","indicador olfativo"],react:["granallas de zinc","trozos de mármol","agua de cal","ácido con metal","ácido y metal"]},
    param:{}},
  hi:{law:["अम्ल","क्षार","उदासीन","सूचक","लिटमस","लवण जल-अपघटन"],
    ex:{stomach:["पेट","एंटासिड","प्रतिअम्ल","एसिडिटी","अपच"],lemon:["नींबू","साबुन"],soil:["मिट्टी","मृदा","चूना","फसल","खेत"],pool:["स्विमिंग पूल","तरणताल","पूल","क्लोरीन"],salt:["जल-अपघटन","जल अपघटन","अमोनियम क्लोराइड","सोडियम एसीटेट"],indicator:["हल्दी","गुड़हल","प्राकृतिक सूचक","गंधीय सूचक"],react:["जस्ते के दाने","संगमरमर के टुकड़े","चूने का पानी","अम्ल और धातु"]},
    param:{}},
  te:{law:["ఆమ్ల","క్షార","తటస్థ","సూచిక","లిట్మస్","లవణ జలవిశ్లేషణ"],
    ex:{stomach:["కడుపు","జఠర","యాంటాసిడ్","అసిడిటీ","అజీర్ణ"],lemon:["నిమ్మ","సబ్బు"],soil:["నేల","మట్టి","సున్నం","పంట","పొలం"],pool:["ఈత కొలను","కొలను","స్విమ్మింగ్ పూల్","క్లోరిన్"],salt:["జలవిశ్లేషణ","అమ్మోనియం క్లోరైడ్","సోడియం ఎసిటేట్"],indicator:["మందార","సహజ సూచిక","ఘ్రాణ సూచిక"],react:["జింక్ ముక్కలు","పాలరాయి ముక్కలు","సున్నపు నీరు","ఆమ్లం, లోహం"]},
    param:{}},
  ta:{law:["அமில","காரத்தன்மை","காரக் கரைசல்","நடுநிலை","நிறங்காட்டி","லிட்மஸ்","உப்பு நீராற்பகுப்பு"],
    ex:{stomach:["வயிறு","வயிற்று","அமில நீக்கி","அசிடிட்டி","அஜீரண"],lemon:["எலுமிச்சை","சோப்பு"],soil:["மண்","சுண்ணாம்பு","பயிர்","வயல்"],pool:["நீச்சல் குளம்","நீச்சல்","குளோரின்"],salt:["நீராற்பகுப்பு","அம்மோனியம் குளோரைடு","சோடியம் அசிட்டேட்"],indicator:["செம்பருத்தி","இயற்கை நிறங்காட்டி","மண நிறங்காட்டி"],react:["துத்தநாகத் துகள்","சலவைக்கல் துண்டு","சுண்ணாம்பு நீர்","அமிலமும் உலோகமும்"]},
    param:{}},
  kn:{law:["ಆಮ್ಲ","ಪ್ರತ್ಯಾಮ್ಲ","ಕ್ಷಾರ","ತಟಸ್ಥ","ಸೂಚಕ","ಲಿಟ್ಮಸ್","ಲವಣ ಜಲವಿಭಜನೆ"],
    ex:{stomach:["ಹೊಟ್ಟೆ","ಜಠರ","ಆಂಟಾಸಿಡ್","ಆಮ್ಲೀಯತೆ","ಅಜೀರ್ಣ"],lemon:["ನಿಂಬೆ","ಸೋಪು","ಸಾಬೂನು"],soil:["ಮಣ್ಣು","ಸುಣ್ಣ","ಬೆಳೆ"],pool:["ಈಜುಕೊಳ","ಕ್ಲೋರಿನ್"],salt:["ಜಲವಿಭಜನೆ","ಅಮೋನಿಯಂ ಕ್ಲೋರೈಡ್","ಸೋಡಿಯಂ ಅಸಿಟೇಟ್"],indicator:["ಅರಿಶಿನ","ದಾಸವಾಳ","ನೈಸರ್ಗಿಕ ಸೂಚಕ","ಘ್ರಾಣ ಸೂಚಕ"],react:["ಸತುವಿನ ಚೂರು","ಅಮೃತಶಿಲೆ ಚೂರು","ಸುಣ್ಣದ ನೀರು","ಆಮ್ಲ ಮತ್ತು ಲೋಹ"]},
    param:{}}
}
});
})(window.TB);
