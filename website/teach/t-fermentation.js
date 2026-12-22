// Useful Microbes & Fermentation — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick}=TB;
const ID='fermentation', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
// Microbes use sugar at a rate k = k₀ × activity(T); after t hours the fraction used is f = 1 − e^(−k·t).
// activity: 0 at ≤ 5 °C (asleep), rises to 1 at 37 °C, falls to 0 at 50 °C (killed above that).
// products per 180 g of sugar (1 mole): lactic bacteria → 180 g lactic acid; yeast → 2 CO₂ = 48 L (room temperature, 24 L per mole);
// biogas microbes → 3 CH₄ + 3 CO₂ = 144 L of gas, half of it methane.
const act=T=>T<=5||T>=50?0:T<=37?(T-5)/32:(50-T)/13;
const EQ={acid:'C₆H₁₂O₆ → 2 C₃H₆O₃',co2:'C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂',bio:'C₆H₁₂O₆ → 3 CH₄ + 3 CO₂'};
const H=i=>{ const s=Math.sin(i*78.233+12.9898)*43758.5453; return s-Math.floor(s); };
TB.topic({
id:ID, subj:'bio', ord:32,
hint:[],
route:[{re:'^(?=[\\s\\S]*(ferment|idli|dosa|batter|biogas|biogás|curd|yog|dahi|yeast|levadura|microb|किण्वन|इडली|दही|खमीर|यीस्ट|बायोगैस|गोबर|కిణ్వ|ఇడ్లీ|పెరుగు|ఈస్ట్|బయోగ్యాస్|గోబర్|நொதித்த|இட்லி|தயிர்|ஈஸ்ட்|உயிர்வாயு|சாண|ಹುದುಗ|ಇಡ್ಲಿ|ಮೊಸರು|ಯೀಸ್ಟ್|ಜೈವಿಕ ಅನಿಲ|ಸಗಣಿ|ಬಯೋಗ್ಯಾಸ್))[\\s\\S]*\\d\\s*(°|degree|grado|डिग्री|డిగ్రీ|டிகிரி|பாகை|ಡಿಗ್ರಿ)',s:7},{kw:'fb',s:4},{re:'^(?![\\s\\S]*(aerob|oxygen|oxígeno|ऑक्सीजन|ఆక్సిజన్|ஆக்சிஜன்|ಆಕ್ಸಿಜನ್|वायवीय|వాయు|காற்ற|ವಾಯು|%))[\\s\\S]*(ferment|किण्वन|కిణ్వ|நொதித்த|ಹುದುಗ)',s:3}],   // fermentation without aerobic/oxygen/% words → here, not respiration
formula:'C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂',
params:{ s:{l:'p.s',u:'g',min:10,max:2000,step:10,kind:'mass'}, T:{l:'p.T',u:'°C',min:0,max:60,step:1}, t:{l:'p.t',u:'h',min:1,max:240,step:1} },
examples:[
  {id:'curd',set:{s:50,T:40,t:8},mode:'acid',k0:0.35},
  {id:'bread',set:{s:10,T:30,t:2},mode:'co2',k0:0.6},
  {id:'idli',set:{s:30,T:30,t:10},mode:'co2',k0:0.25},
  {id:'biogas',set:{s:2000,T:35,t:168},mode:'bio',k0:0.02}
],
calc(p){ const a=act(p.T); return {a}; },
vals(p,r,ex){ const m=ex.mode, k=ex.k0*r.a, f=1-Math.exp(-k*p.t), u=p.s*f, P=m==='acid'?u:m==='co2'?u/180*48:u/180*144;
  const rows=[[tx('p.s'),fmt(p.s)+' g'],[tx('p.T'),fmt(p.T)+' °C'],[tx('p.t'),fmt(p.t)+' h'],[tx('v.act'),fmt(r.a*100,0)+' %'],[tx('v.k'),fmt(k,3)+' /h'],[tx('v.used'),fmt(u)+' g ('+fmt(f*100,0)+' %)'],[tx('v.p.'+m),fmt(P)+(m==='acid'?' g':' L')]];
  if(m==='co2') rows.push([tx('v.alc'),fmt(u*92/180)+' g']); if(m==='bio') rows.push([tx('v.ch4'),fmt(P/2)+' L']); return rows; },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const m=ex.mode, k=ex.k0*r.a, f=1-Math.exp(-k*p.t), u=p.s*f, P=m==='acid'?u:m==='co2'?u/180*48:u/180*144, out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const v={T:fmt(p.T),hrs:S(p.t===1?'h1':'hN',{t:fmt(p.t)}),s:fmt(p.s),pc:fmt(r.a*100,0),u:fmt(u),fp:fmt(f*100,0),P:fmt(P),half:fmt(P/2)};
  out.push(['curd','bread','idli','biogas'].includes(ex.id)?S('i.'+ex.id,v):'');
  out.push(S('idea'));
  out.push(S(p.T>=50?'hot':p.T<=5?'cold':'work',v));
  if(u>0) out.push(S(m==='acid'?'acid':m==='co2'?'co2':'bio',v));
  out.push(S(p.T>=50||p.T<=5?'tryW':'tryH'));
  return out; },
talk(p,r,ex){ const m=ex.mode, k=ex.k0*r.a, f=1-Math.exp(-k*p.t), u=p.s*f, P=m==='acid'?u:m==='co2'?u/180*48:u/180*144;
  return [tx('t1',{T:fmt(p.T),a:fmt(r.a*100,0),t:fmt(p.t),u:fmt(u),s:fmt(p.s),f:fmt(f*100,0)}),tx('t2.'+m,{P:fmt(P),M:fmt(P/2)}),
    tx(p.T>=50?'t3.hot':p.T<=5?'t3.cold':'t3.'+ex.id),tx('t4.'+ex.id),tx('t5'),tx('t6')]; },
draw(c,W,H0,p,r,t,ex){
  const id=ex.id, m=ex.mode, fin=t>=999, ph=fin?1:clamp((t%8)/6,0,1), k=ex.k0*r.a, f=1-Math.exp(-k*p.t), fN=1-Math.exp(-k*p.t*ph), u=p.s*f, tt=fin?0:t;
  const P=m==='acid'?u:m==='co2'?u/180*48:u/180*144;
  sky(c,W,H0);
  c.fillStyle={curd:'#ffe0b2',bread:'#d7ccc8',idli:'#c8e6c9',biogas:'#dcedc8'}[id]; rr(c,10,60,460,470,14); c.fill();
  const bub=(x,y,R,n,top)=>{ c.strokeStyle='rgba(84,110,122,0.8)'; c.lineWidth=2; for(let i=0;i<n;i++){ const sp=0.4+H(i)*0.6, yy=y-((tt*40*sp+H(i+9)*200)%Math.max(20,y-top)); c.beginPath(); c.arc(x+(H(i+3)-0.5)*R*2,yy,3+H(i+5)*4,0,7); c.stroke(); } };
  const nb=Math.round(clamp(k*30,0,14));   // bubbles show how fast gas is made now
  if(id==='curd'){
    c.fillStyle='#a1887f'; c.fillRect(10,450,460,14);
    c.fillStyle='#8d4f2a'; c.beginPath(); c.moveTo(100,300); c.quadraticCurveTo(240,500,380,300); c.fill();
    const mix=(a,b)=>Math.round(a+(b-a)*fN); c.fillStyle=`rgb(${mix(253,240)},${mix(253,228)},${mix(246,196)})`; c.beginPath(); c.ellipse(240,300,140,28,0,0,7); c.fill();
    c.strokeStyle='rgba(140,110,60,'+(0.6*fN)+')'; c.lineWidth=2; for(let i=0;i<6;i++){ c.beginPath(); c.moveTo(150+i*32,292+H(i)*12); c.lineTo(168+i*32,300+H(i+2)*10); c.stroke(); }
  } else if(id==='bread'){
    c.fillStyle='#8d6e63'; c.fillRect(10,450,460,14);
    const hd=40+110*fN; c.fillStyle='#f1d8a8'; c.beginPath(); c.ellipse(240,400,125,hd,0,Math.PI,2*Math.PI); c.fill();
    c.fillStyle='rgba(160,120,60,0.45)'; for(let i=0;i<14;i++){ const a=Math.PI+H(i)*Math.PI, rr0=H(i+4)*0.85; c.beginPath(); c.arc(240+Math.cos(a)*115*rr0,400+Math.sin(a)*hd*rr0,2+5*fN*H(i+7),0,7); c.fill(); }
    c.fillStyle='#b0bec5'; c.beginPath(); c.moveTo(95,395); c.lineTo(385,395); c.lineTo(355,450); c.lineTo(125,450); c.fill();
    bub(240,400-hd,70,nb,150);
  } else if(id==='idli'){
    c.fillStyle='#795548'; c.fillRect(10,450,460,14);
    c.fillStyle='#b0bec5'; rr(c,130,210,220,240,16); c.fill(); c.fillStyle='#cfd8dc'; c.fillRect(124,204,232,12);
    const lv=440-(110+100*fN); c.fillStyle='#f5f0e1'; c.fillRect(138,lv,204,440-lv); c.fillStyle='rgba(120,100,60,0.35)';
    for(let i=0;i<16;i++){ c.beginPath(); c.arc(146+H(i)*188,lv+6+H(i+1)*(436-lv-6),1.5+3*fN,0,7); c.fill(); }
    bub(240,lv,80,nb,140);
    c.fillStyle='#eceff1'; for(let i=0;i<3;i++){ c.beginPath(); c.ellipse(395,240+i*70,38,14,0,0,7); c.fill(); }
  } else {
    c.fillStyle='#8d6e63'; c.fillRect(10,330,460,200);
    c.fillStyle='#5d4037'; rr(c,110,350,260,150,30); c.fill();
    const dr=50+45*fN; c.fillStyle='rgba(144,164,174,0.92)'; c.beginPath(); c.arc(240,352,dr,Math.PI,2*Math.PI); c.fill(); c.strokeStyle='#546e7a'; c.lineWidth=3; c.stroke();
    c.strokeStyle='#455a64'; c.lineWidth=6; c.beginPath(); c.moveTo(240,352-dr); c.lineTo(240,190); c.lineTo(400,190); c.lineTo(400,250); c.stroke();
    c.fillStyle='#37474f'; c.fillRect(372,250,56,14);
    const fl=k>0?8+24*clamp(k/0.02,0,1)*(0.85+0.15*Math.sin(tt*14)):0; if(fl){ c.fillStyle='#ff9800'; c.beginPath(); c.moveTo(384,250); c.quadraticCurveTo(400,250-fl*2,416,250); c.fill(); c.fillStyle='#29b6f6'; c.beginPath(); c.moveTo(392,250); c.quadraticCurveTo(400,250-fl,408,250); c.fill(); }
    c.strokeStyle='#4e342e'; c.lineWidth=10; c.beginPath(); c.moveTo(60,300); c.lineTo(115,420); c.stroke();
    bub(240,490,90,nb,370);
  }
  // zoom circle: the microbes multiply while they are active (grey and crossed out when killed by heat)
  const zx=80, zy=150, zr=48, n=r.a>0?Math.min(32,Math.floor(Math.pow(2,5*r.a*ph))):3;
  c.fillStyle='rgba(255,255,255,0.92)'; c.beginPath(); c.arc(zx,zy,zr,0,7); c.fill(); c.strokeStyle='#546e7a'; c.lineWidth=4; c.stroke();
  c.save(); c.beginPath(); c.arc(zx,zy,zr-3,0,7); c.clip();
  for(let i=0;i<n;i++){ const rad=Math.sqrt((i+0.5)/n)*(zr-10), a=i*2.39996+(r.a>0?tt*0.3:0), x=zx+Math.cos(a)*rad, y=zy+Math.sin(a)*rad;
    c.fillStyle=r.a>0?(m==='co2'&&id==='bread'?'#c28e3a':'#43a047'):'#9e9e9e';
    if(id==='bread'){ c.beginPath(); c.ellipse(x,y,5,4,0,0,7); c.fill(); } else { c.save(); c.translate(x,y); c.rotate(H(i)*3); c.fillRect(-6,-2,12,4); c.restore(); } }
  if(p.T>=50){ c.strokeStyle='#e53935'; c.lineWidth=4; c.beginPath(); c.moveTo(zx-30,zy-30); c.lineTo(zx+30,zy+30); c.moveTo(zx+30,zy-30); c.lineTo(zx-30,zy+30); c.stroke(); }
  c.restore();
  label(c,tx('c.ex.'+id),280,90,THEME.ink,15);
  label(c,tx('c.mic'),zx+10,zy+zr+16,THEME.ink,12);
  label(c,tx('c.p.'+m,{P:fmt(f>0?P*fN/f:0)}),240,515,THEME.ink,15);
  // right: readout, sugar-used curve, activity vs temperature
  readout(c,[EQ[m],tx('c.act',{a:fmt(r.a*100,0)}),tx('c.used',{u:fmt(u),f:fmt(f*100,0)})],490,12);
  const gx=540, gw=390, gt=150, gh=180, gb=gt+gh, X=v=>gx+gw*v/p.t, Y=v=>gb-gh*v;
  c.fillStyle=THEME.panel; rr(c,480,gt-22,470,gh+60,12); c.fill();
  c.strokeStyle=THEME.grid; c.lineWidth=1; for(const v of [0.5,1]){ c.beginPath(); c.moveTo(gx,Y(v)); c.lineTo(gx+gw,Y(v)); c.stroke(); }
  c.fillStyle=THEME.muted; c.font='700 11px '+CF; c.textAlign='right'; c.fillText('100 %',gx-6,Y(1)+4); c.fillText('50 %',gx-6,Y(0.5)+4); c.fillText('0',gx-6,gb+4);
  c.strokeStyle=THEME.good; c.lineWidth=3.5; c.beginPath(); const N=60; for(let i=0;i<=N;i++){ const tau=p.t*ph*i/N, x=X(tau), y=Y(1-Math.exp(-k*tau)); i?c.lineTo(x,y):c.moveTo(x,y); } c.stroke();
  c.fillStyle=THEME.gold; c.beginPath(); c.arc(X(p.t*ph),Y(fN),7,0,7); c.fill();
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gt-6); c.lineTo(gx,gb); c.lineTo(gx+gw,gb); c.stroke();
  c.fillStyle=THEME.muted; c.textAlign='center'; c.fillText('0',gx,gb+14); c.fillText(fmt(p.t)+' h',gx+gw-14,gb+14);
  c.fillStyle=THEME.ink; c.font='800 12px '+CF; c.fillText(tx('c.graph'),gx+gw/2,gb+30,gw);
  const tx0=520, tw=410, ty=480, th=50, XT=T=>tx0+tw*T/60;
  c.fillStyle=THEME.panel; rr(c,480,ty-th-14,470,th+60,12); c.fill();
  c.fillStyle='rgba(61,220,151,0.35)'; c.beginPath(); c.moveTo(XT(0),ty); for(let T=0;T<=60;T+=1) c.lineTo(XT(T),ty-th*act(T)); c.lineTo(XT(60),ty); c.fill();
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(XT(0),ty); c.lineTo(XT(60),ty); c.stroke();
  c.fillStyle=THEME.muted; c.font='700 11px '+CF; c.textAlign='center'; for(const T of [0,20,40,60]) c.fillText(T+' °C',XT(T),ty+14);
  c.strokeStyle=THEME.force; c.lineWidth=3; c.beginPath(); c.moveTo(XT(p.T),ty+2); c.lineTo(XT(p.T),ty-th-4); c.stroke();
  label(c,p.T>=50?tx('c.hot'):p.T<=5?tx('c.cold'):tx('c.T',{T:fmt(p.T)}),clamp(XT(p.T),560,900),ty-th-2,THEME.force,13);
},
problems(p,r,ex){
  const m=ex.mode, k=ex.k0*r.a, f=1-Math.exp(-k*p.t), u=p.s*f, P=m==='acid'?u:m==='co2'?u/180*48:u/180*144;
  const cur={from:true,q:tx('q1',{s:fmt(p.s),T:fmt(p.T),t:fmt(p.t),k0:fmt(ex.k0),pr:tx('pr.'+m)}),
    steps:[`k = ${fmt(ex.k0)} × ${fmt(r.a*100,0)} % = ${fmt(k,3)} /h`,`f = 1 − e^(−${fmt(k,3)} × ${fmt(p.t)}) = ${fmt(f*100,1)} %`,tx('s1u',{s:fmt(p.s),f:fmt(f,3),u:fmt(u)}),tx('s1.'+m,{u:fmt(u),P:fmt(P)})],
    ans:tx('a1.'+m,{u:fmt(u),P:fmt(P)})};
  const m2=pick([45,90,180,360,540]), n2=m2/180, V2=n2*48;
  const q2={q:tx('q2',{m:m2}),steps:[tx('s2a',{m:m2,n:fmt(n2)}),`CO₂ = 2 × ${fmt(n2)} × 24 = ${fmt(V2)} L`],ans:tx('aL',{V:fmt(V2)})};
  const N3=pick([100,500,1000]), h3=pick([2,3,4,5]), g3=2*h3, NN=N3*Math.pow(2,g3);
  const q3={q:tx('q3',{N:N3,h:h3}),steps:[tx('s3a',{h:h3,n:g3}),`N = ${N3} × 2^${g3} = ${N3} × ${fmt(Math.pow(2,g3))} = ${fmt(NN)}`],ans:tx('a3',{N:fmt(NN)})};
  const m4=pick([180,360,900,1800]), n4=m4/180, V4=n4*3*24;
  const q4={q:tx('q4',{m:m4}),steps:[tx('s2a',{m:m4,n:fmt(n4)}),`CH₄ = 3 × ${fmt(n4)} × 24 = ${fmt(V4)} L`],ans:tx('a4',{V:fmt(V4)})};
  const s5=pick([90,180,360,500,900,1000]);
  const q5={q:tx('q5',{s:s5}),steps:[tx('s5a'),`${s5} × 92 ÷ 180 = ${fmt(s5*92/180,1)} kg`],ans:tx('a5',{e:fmt(s5*92/180,1)})};
  return [cur,q2,q3,q4,q5];
},
parse(q,nums,setP,x){
  const low=x.raw.toLowerCase(), K=x.KW, aft=n=>low.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim().slice(0,14), st=(a,l)=>(l||[]).some(w=>a.startsWith(w));
  nums.forEach(n=>{ const a=aft(n);
    if(n.kind==='mass'){ setP('s',n.v*n.f*1000); n.kind='used'; return; }
    if(n.kind==='angle'||(!n.kind&&st(a,K.tempw))){ setP('T',n.v); n.kind='used'; return; }
    if(n.kind==='volume'&&x.ex&&x.ex.id==='curd'){ const s=n.v*n.f*0.048; setP('s',s,tx('und.milk',{L:fmt(n.v*n.f/1000),s:fmt(s)})); n.kind='used'; return; }
    if(n.kind) return;
    if(st(a,K.gramw)||/^g\b/.test(a)){ setP('s',n.v); n.kind='used'; return; }
    if(st(a,K.dayw)){ setP('t',n.v*24); n.kind='used'; return; }
    if(st(a,K.minw)){ setP('t',n.v/60); n.kind='used'; return; }
    if(st(a,K.hourw)||/^h\b/.test(a)){ setP('t',n.v); n.kind='used'; } }); },
tests:[
  ["en","fermentation: setting curd with 50 g of milk sugar at 40 °C for 8 hours","curd",{"s":50,"T":40,"t":8}],
  ["en","yeast makes bread dough rise: 10 g of sugar at 30 °C for 2 hours","bread",{"s":10,"T":30,"t":2}],
  ["en","idli batter fermenting overnight: 30 g sugar at 30 °C for 10 hours","idli",{"s":30,"T":30,"t":10}],
  ["en","biogas plant: 2 kg of kitchen waste digested by microbes at 35 °C for 7 days","biogas",{"s":2000,"T":35,"t":168}],
  ["en","curd fermentation at 55 °C: 50 g milk sugar for 8 hours","curd",{"s":50,"T":55,"t":8}],
  ["es","yogur casero por fermentación: 50 g de azúcar de la leche a 40 °C durante 8 horas","curd",{"s":50,"T":40,"t":8}],
  ["hi","इडली का घोल किण्वन: 30 ग्राम शर्करा, 30 डिग्री, 10 घंटे","idli",{"s":30,"T":30,"t":10}],
  ["te","పెరుగు తోడు కిణ్వ ప్రక్రియ: 50 గ్రాముల చక్కెర, 40 డిగ్రీలు, 8 గంటలు","curd",{"s":50,"T":40,"t":8}],
  ["ta","ஈஸ்ட் ரொட்டி மாவு நொதித்தல்: 10 கிராம் சர்க்கரை, 30 டிகிரி, 2 மணி நேரம்","bread",{"s":10,"T":30,"t":2}],
  ["kn","ಜೈವಿಕ ಅನಿಲ ಘಟಕ: 2 ಕಿಲೋ ತ್ಯಾಜ್ಯ, 35 ಡಿಗ್ರಿ, 7 ದಿನ","biogas",{"s":2000,"T":35,"t":168}]
],
i18n:{
 en:{
  "sw.h1":"{t} hour","sw.hN":"{t} hours","sw.i.curd":"Milk with a spoon of old curd stands at {T} °C for {hrs}. Its microbes have {s} g of milk sugar to eat.","sw.i.bread":"Bread dough with yeast sits at {T} °C for {hrs}, with {s} g of sugar.","sw.i.idli":"Idli batter sits at {T} °C for {hrs}, with {s} g of sugar.","sw.i.biogas":"A farm biogas tank of cow-dung slurry sits at {T} °C for {hrs}, with {s} g of sugar-like food.","sw.idea":"<b>Fermentation</b>: tiny living things (<b>microbes</b> such as yeast and bacteria) eat sugar without needing air and turn it into useful things. They work fastest near 37 °C, sleep when cold and die above about 50 °C.","sw.hot":"At {T} °C it is too hot: the microbes are <b>killed</b>, so no sugar is used at all.","sw.cold":"At {T} °C it is too cold: the microbes are <b>asleep</b>, so no sugar is used. That is why a fridge keeps curd and batter fresh.","sw.work":"At {T} °C they work at {pc} % of their best speed. In {hrs} they eat <b>{u} g</b> of the {s} g of sugar ({fp} %).","sw.acid":"Each gram of sugar becomes a gram of <b>lactic acid</b>: {P} g. The acid thickens the milk into curd and makes it sour.","sw.co2":"Every 180 g of sugar gives 48 L of carbon dioxide gas: {u} ÷ 180 × 48 ≈ <b>{P} L</b>. The gas bubbles get trapped and make it rise and turn soft.","sw.bio":"Every 180 g of food gives 144 L of biogas: {u} ÷ 180 × 144 ≈ <b>{P} L</b>. About half ({half} L) is methane, a gas that burns for cooking.","sw.tryW":"Try it: set the temperature slider near 37 °C and watch the microbes wake up and the sugar-used line climb.","sw.tryH":"Try it: drag the temperature slider above 50 °C and watch everything stop: \"too hot: killed\".",
  "t5":"Industry scales this up in large fermenters: brewer's yeast (Saccharomyces cerevisiae) makes ethanol for beer, wine and fuel; Aspergillus niger makes citric acid, Acetobacter aceti acetic acid, Clostridium butylicum butyric acid and Lactobacillus lactic acid; microbes also give enzymes such as lipases for detergents, pectinases to clear fruit juice and streptokinase, a clot buster.",
  "t6":"Cheese ripens with microbes too: Propionibacterium sharmanii makes the big holes in Swiss cheese and moulds flavour Roquefort. Antibiotics came from the same idea — in 1928 Alexander Fleming saw that the mould Penicillium notatum stopped Staphylococcus growing; Chain and Florey turned penicillin into a medicine in the Second World War.",
  "q5":"A distillery ferments {s} kg of glucose with yeast: C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂. How much ethanol can it make at most?",
  "s5a":"180 g glucose → 2 × 46 = 92 g ethanol, so ethanol = 92/180 ≈ 0.51 of the sugar's mass",
  "a5":"about {e} kg of ethanol",
  "name":"Useful Microbes & Fermentation","short":"sugar → acid / CO₂",
  "fsub":"yeast: sugar → alcohol + carbon dioxide; lactic bacteria: sugar → lactic acid; biogas microbes: → CH₄ + CO₂ · 180 g of sugar = 1 mole; 1 mole of gas ≈ 24 L",
  "idea":"Tiny living things – yeast and bacteria – feed on sugar without needing air and turn it into useful products: acid that sets curd, gas that makes dough and batter rise, and biogas for cooking. They work fastest when warm (about 37 °C), slowly when cold, and heat above about 50 °C kills them.",
  "p.s":"sugar (food for microbes)","p.T":"temperature","p.t":"time",
  "ex.curd":"🥣 Setting curd (yogurt)","ex.bread":"🍞 Bread dough rising","ex.idli":"🍚 Idli batter fermenting","ex.biogas":"🔥 Biogas plant",
  "v.act":"microbe speed (vs best)","v.k":"rate k","v.used":"sugar used","v.p.acid":"lactic acid made","v.p.co2":"CO₂ gas made","v.p.bio":"biogas made","v.alc":"alcohol made","v.ch4":"of which methane",
  "c.ex.curd":"curd setting in a bowl","c.ex.bread":"dough with yeast","c.ex.idli":"idli batter overnight","c.ex.biogas":"biogas plant on a farm",
  "c.mic":"microbes","c.p.acid":"lactic acid: {P} g","c.p.co2":"CO₂ gas: {P} L","c.p.bio":"biogas: {P} L",
  "c.act":"microbes at {a} % of best speed","c.used":"sugar used: {u} g ({f} %)","c.graph":"sugar used (%) over time","c.T":"{T} °C","c.hot":"too hot: killed","c.cold":"too cold: asleep",
  "t1":"At {T} °C the microbes work at {a} % of their best speed. In {t} h they use {u} g of the {s} g of sugar ({f} %).",
  "t2.acid":"Lactic acid bacteria turn milk sugar into about {P} g of lactic acid. The acid makes the milk proteins thicken into curd and gives the sour taste.",
  "t2.co2":"Yeast and bacteria turn sugar into alcohol and carbon dioxide: about {P} L of gas. Bubbles trapped in the dough or batter make it rise and become soft.",
  "t2.bio":"Without air, microbes in the slurry turn waste into about {P} L of biogas; about {M} L of it is methane (CH₄), which burns as a cooking fuel.",
  "t3.curd":"Ask: why do we add a spoon of old curd to warm milk, and why does set curd go into the fridge? (Starter microbes; cold slows them down.)",
  "t3.bread":"Ask: why does dough rise faster on a warm day? Why does it stop rising in the hot oven? (Warmth speeds yeast up; oven heat kills it.)",
  "t3.idli":"Ask: why does idli batter rise more in a warm Chennai kitchen than in a cold winter room? (Microbes are faster when warm.)",
  "t3.biogas":"Ask: why do biogas plants make less gas in winter? (The microbes slow down when the slurry is cold.)",
  "t3.hot":"Above about 50 °C the microbes are killed, so nothing more happens: this is why we boil milk and why baking stops the yeast.",
  "t3.cold":"At 5 °C or below the microbes are almost asleep and fermentation nearly stops: this is why a fridge keeps curd and batter from turning too sour.",
  "t4.curd":"Curd, yogurt and buttermilk are made by helpful lactic acid bacteria. The acid also stops many harmful germs from growing.",
  "t4.bread":"Bakers use yeast; the little alcohol it makes evaporates in the oven. The holes in a slice of bread are where the CO₂ bubbles were.",
  "t4.idli":"Idli and dosa batter is fermented by bacteria and wild yeasts that were already on the rice and urad dal. Fermenting also makes food easier to digest.",
  "t4.biogas":"A biogas plant turns cow dung and kitchen waste into cooking gas, and the leftover slurry is a good manure for fields.",
  "q1":"On the board: {s} g of sugar at {T} °C for {t} h. At their best, these microbes use sugar at k₀ = {k0} per hour. How much sugar is used, and how much {pr} is made?",
  "pr.acid":"lactic acid","pr.co2":"carbon dioxide","pr.bio":"biogas",
  "s1u":"sugar used = {s} × {f} = {u} g",
  "s1.acid":"lactic acid ≈ same mass as the sugar used = {P} g","s1.co2":"CO₂ = {u} ÷ 180 × 2 × 24 = {P} L","s1.bio":"biogas = {u} ÷ 180 × 6 × 24 = {P} L",
  "a1.acid":"{u} g of sugar used, about {P} g of lactic acid","a1.co2":"{u} g of sugar used, about {P} L of CO₂","a1.bio":"{u} g of sugar used, about {P} L of biogas",
  "q2":"Yeast ferments {m} g of glucose completely: C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂. How many litres of CO₂ are made at room temperature? (glucose: 180 g per mole; 1 mole of gas ≈ 24 L)",
  "s2a":"moles of sugar = {m} ÷ 180 = {n}",
  "aL":"about {V} L of carbon dioxide",
  "q3":"A spoon of old curd adds {N} lactic acid bacteria to warm milk. They double every 30 minutes. How many are there after {h} hours?",
  "s3a":"{h} hours = {n} doublings",
  "a3":"about {N} bacteria",
  "q4":"A biogas plant digests the equivalent of {m} g of sugar: C₆H₁₂O₆ → 3CH₄ + 3CO₂. How many litres of methane are made? (1 mole of gas ≈ 24 L)",
  "a4":"about {V} L of methane",
  "und.milk":"{L} L of milk → about {s} g of milk sugar"
 },
 es:{
  "sw.h1":"{t} hora","sw.hN":"{t} horas","sw.i.curd":"Leche con una cucharada de yogur viejo reposa a {T} °C durante {hrs}. Sus microbios tienen {s} g de azúcar de la leche para comer.","sw.i.bread":"Masa de pan con levadura reposa a {T} °C durante {hrs}, con {s} g de azúcar.","sw.i.idli":"Masa de idli reposa a {T} °C durante {hrs}, con {s} g de azúcar.","sw.i.biogas":"Un tanque de biogás de una granja, con estiércol de vaca y agua, reposa a {T} °C durante {hrs}, con {s} g de alimento parecido al azúcar.","sw.idea":"<b>Fermentación</b>: seres vivos diminutos (<b>microbios</b> como levaduras y bacterias) comen azúcar sin necesitar aire y lo convierten en cosas útiles. Trabajan más rápido cerca de 37 °C, se duermen con el frío y mueren por encima de unos 50 °C.","sw.hot":"A {T} °C hace demasiado calor: los microbios <b>mueren</b>, así que no se usa nada de azúcar.","sw.cold":"A {T} °C hace demasiado frío: los microbios están <b>dormidos</b>, así que no se usa azúcar. Por eso el refrigerador mantiene frescos el yogur y la masa.","sw.work":"A {T} °C trabajan al {pc} % de su mejor velocidad. En {hrs} se comen <b>{u} g</b> de los {s} g de azúcar ({fp} %).","sw.acid":"Cada gramo de azúcar se convierte en un gramo de <b>ácido láctico</b>: {P} g. El ácido espesa la leche hasta hacerla yogur y la vuelve agria.","sw.co2":"Cada 180 g de azúcar dan 48 L de dióxido de carbono: {u} ÷ 180 × 48 ≈ <b>{P} L</b>. Las burbujas de gas quedan atrapadas y hacen que suba y se vuelva esponjosa.","sw.bio":"Cada 180 g de alimento dan 144 L de biogás: {u} ÷ 180 × 144 ≈ <b>{P} L</b>. Cerca de la mitad ({half} L) es metano, un gas que arde para cocinar.","sw.tryW":"Pruébalo: pon el control de temperatura cerca de 37 °C y mira cómo despiertan los microbios y sube la línea de azúcar usada.","sw.tryH":"Pruébalo: lleva el control de temperatura por encima de 50 °C y mira cómo se detiene todo: \"demasiado calor: mueren\".",
  "t5":"La industria lo hace a gran escala en fermentadores: la levadura de cerveza (Saccharomyces cerevisiae) produce etanol para cerveza, vino y combustible; Aspergillus niger produce ácido cítrico, Acetobacter aceti ácido acético, Clostridium butylicum ácido butírico y Lactobacillus ácido láctico; los microbios también dan enzimas como lipasas para detergentes, pectinasas para aclarar zumos y estreptoquinasa, que disuelve coágulos.",
  "t6":"El queso también madura con microbios: Propionibacterium sharmanii hace los agujeros grandes del queso suizo y ciertos mohos dan sabor al Roquefort. Los antibióticos nacieron de la misma idea: en 1928 Alexander Fleming vio que el moho Penicillium notatum frenaba a Staphylococcus; Chain y Florey convirtieron la penicilina en medicamento durante la Segunda Guerra Mundial.",
  "q5":"Una destilería fermenta {s} kg de glucosa con levadura: C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂. ¿Cuánto etanol puede obtener como máximo?",
  "s5a":"180 g de glucosa → 2 × 46 = 92 g de etanol, así que etanol = 92/180 ≈ 0,51 de la masa del azúcar",
  "a5":"unos {e} kg de etanol",
  "name":"Microbios útiles y fermentación","short":"azúcar → ácido / CO₂",
  "fsub":"levadura: azúcar → alcohol + dióxido de carbono; bacterias lácticas: azúcar → ácido láctico; microbios del biogás: → CH₄ + CO₂ · 180 g de azúcar = 1 mol; 1 mol de gas ≈ 24 L",
  "idea":"Seres vivos diminutos – levaduras y bacterias – se alimentan de azúcar sin necesitar aire y la convierten en productos útiles: ácido que cuaja el yogur, gas que hace subir la masa y biogás para cocinar. Trabajan más rápido con calor (unos 37 °C), despacio con frío, y por encima de unos 50 °C mueren.",
  "p.s":"azúcar (alimento de los microbios)","p.T":"temperatura","p.t":"tiempo",
  "ex.curd":"🥣 Hacer yogur","ex.bread":"🍞 Masa de pan que sube","ex.idli":"🍚 Masa de idli fermentando","ex.biogas":"🔥 Planta de biogás",
  "v.act":"velocidad de los microbios (frente a la mejor)","v.k":"ritmo k","v.used":"azúcar usada","v.p.acid":"ácido láctico producido","v.p.co2":"gas CO₂ producido","v.p.bio":"biogás producido","v.alc":"alcohol producido","v.ch4":"de ello, metano",
  "c.ex.curd":"yogur cuajando en un cuenco","c.ex.bread":"masa con levadura","c.ex.idli":"masa de idli de noche","c.ex.biogas":"planta de biogás en una granja",
  "c.mic":"microbios","c.p.acid":"ácido láctico: {P} g","c.p.co2":"gas CO₂: {P} L","c.p.bio":"biogás: {P} L",
  "c.act":"microbios al {a} % de su mejor ritmo","c.used":"azúcar usada: {u} g ({f} %)","c.graph":"azúcar usada (%) con el tiempo","c.T":"{T} °C","c.hot":"demasiado calor: mueren","c.cold":"demasiado frío: dormidos",
  "t1":"A {T} °C los microbios trabajan al {a} % de su mejor ritmo. En {t} h usan {u} g de los {s} g de azúcar ({f} %).",
  "t2.acid":"Las bacterias lácticas convierten el azúcar de la leche en unos {P} g de ácido láctico. El ácido espesa las proteínas de la leche y da el sabor agrio.",
  "t2.co2":"Levaduras y bacterias convierten el azúcar en alcohol y dióxido de carbono: unos {P} L de gas. Las burbujas atrapadas hacen que la masa suba y quede esponjosa.",
  "t2.bio":"Sin aire, los microbios de la mezcla convierten los residuos en unos {P} L de biogás; unos {M} L son metano (CH₄), que arde como combustible para cocinar.",
  "t3.curd":"Pregunta: ¿por qué se añade una cucharada de yogur viejo a la leche tibia, y por qué el yogur hecho va a la nevera? (Microbios iniciadores; el frío los frena.)",
  "t3.bread":"Pregunta: ¿por qué la masa sube más rápido en un día cálido? ¿Por qué deja de subir en el horno? (El calor acelera la levadura; el horno la mata.)",
  "t3.idli":"Pregunta: ¿por qué la masa de idli sube más en una cocina cálida que en una habitación fría de invierno? (Los microbios van más rápido con calor.)",
  "t3.biogas":"Pregunta: ¿por qué las plantas de biogás producen menos gas en invierno? (Los microbios se frenan cuando la mezcla está fría.)",
  "t3.hot":"Por encima de unos 50 °C los microbios mueren y ya no pasa nada más: por eso hervimos la leche y por eso el horno detiene la levadura.",
  "t3.cold":"A 5 °C o menos los microbios casi duermen y la fermentación casi se detiene: por eso la nevera evita que el yogur y la masa se agrien demasiado.",
  "t4.curd":"El yogur, la cuajada y el suero de mantequilla se hacen con bacterias lácticas útiles. El ácido también impide que crezcan muchos gérmenes dañinos.",
  "t4.bread":"Los panaderos usan levadura; el poco alcohol que produce se evapora en el horno. Los agujeros de una rebanada de pan son donde estaban las burbujas de CO₂.",
  "t4.idli":"La masa de idli y dosa la fermentan bacterias y levaduras silvestres que ya estaban en el arroz y las lentejas. Fermentar también hace la comida más fácil de digerir.",
  "t4.biogas":"Una planta de biogás convierte estiércol y restos de cocina en gas para cocinar, y la mezcla que sobra es un buen abono para los campos.",
  "q1":"En la pizarra: {s} g de azúcar a {T} °C durante {t} h. En su mejor momento, estos microbios usan azúcar a k₀ = {k0} por hora. ¿Cuánta azúcar se usa y cuánto {pr} se produce?",
  "pr.acid":"ácido láctico","pr.co2":"dióxido de carbono","pr.bio":"biogás",
  "s1u":"azúcar usada = {s} × {f} = {u} g",
  "s1.acid":"ácido láctico ≈ la misma masa que el azúcar usada = {P} g","s1.co2":"CO₂ = {u} ÷ 180 × 2 × 24 = {P} L","s1.bio":"biogás = {u} ÷ 180 × 6 × 24 = {P} L",
  "a1.acid":"se usan {u} g de azúcar, unos {P} g de ácido láctico","a1.co2":"se usan {u} g de azúcar, unos {P} L de CO₂","a1.bio":"se usan {u} g de azúcar, unos {P} L de biogás",
  "q2":"Una levadura fermenta por completo {m} g de glucosa: C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂. ¿Cuántos litros de CO₂ se producen a temperatura ambiente? (glucosa: 180 g por mol; 1 mol de gas ≈ 24 L)",
  "s2a":"moles de azúcar = {m} ÷ 180 = {n}",
  "aL":"unos {V} L de dióxido de carbono",
  "q3":"Una cucharada de yogur viejo añade {N} bacterias lácticas a la leche tibia. Se duplican cada 30 minutos. ¿Cuántas hay después de {h} horas?",
  "s3a":"{h} horas = {n} duplicaciones",
  "a3":"unas {N} bacterias",
  "q4":"Una planta de biogás digiere el equivalente a {m} g de azúcar: C₆H₁₂O₆ → 3CH₄ + 3CO₂. ¿Cuántos litros de metano se producen? (1 mol de gas ≈ 24 L)",
  "a4":"unos {V} L de metano",
  "und.milk":"{L} L de leche → unos {s} g de azúcar de la leche"
 },
 hi:{
  "sw.h1":"{t} घंटे","sw.hN":"{t} घंटे","sw.i.curd":"पुराने दही के एक चम्मच वाला दूध {T} °C पर {hrs} तक रखा है। इसके सूक्ष्मजीवों के पास खाने के लिए {s} g दूध की शर्करा है।","sw.i.bread":"यीस्ट वाला ब्रेड का आटा {T} °C पर {hrs} तक रखा है, जिसमें {s} g शर्करा है।","sw.i.idli":"इडली का घोल {T} °C पर {hrs} तक रखा है, जिसमें {s} g शर्करा है।","sw.i.biogas":"खेत के बायोगैस टैंक में गोबर का घोल {T} °C पर {hrs} तक रखा है, जिसमें {s} g शर्करा जैसा भोजन है।","sw.idea":"<b>किण्वन</b>: नन्हे जीव (यीस्ट और जीवाणु जैसे <b>सूक्ष्मजीव</b>) बिना हवा के शर्करा खाते हैं और उसे उपयोगी चीज़ों में बदल देते हैं। वे 37 °C के पास सबसे तेज़ काम करते हैं, ठंड में सो जाते हैं और लगभग 50 °C से ऊपर मर जाते हैं।","sw.hot":"{T} °C पर बहुत गर्मी है: सूक्ष्मजीव <b>मर जाते हैं</b>, इसलिए ज़रा भी शर्करा उपयोग नहीं होती।","sw.cold":"{T} °C पर बहुत ठंड है: सूक्ष्मजीव <b>सोए हुए</b> हैं, इसलिए शर्करा उपयोग नहीं होती। इसीलिए फ्रिज दही और घोल को ताज़ा रखता है।","sw.work":"{T} °C पर वे अपनी सबसे अच्छी गति के {pc} % पर काम करते हैं। {hrs} में वे {s} g शर्करा में से <b>{u} g</b> खा लेते हैं ({fp} %)।","sw.acid":"हर ग्राम शर्करा एक ग्राम <b>लैक्टिक अम्ल</b> बन जाती है: {P} g। यह अम्ल दूध को गाढ़ा करके दही बनाता है और उसे खट्टा करता है।","sw.co2":"हर 180 g शर्करा से 48 L कार्बन डाइऑक्साइड गैस बनती है: {u} ÷ 180 × 48 ≈ <b>{P} L</b>। गैस के बुलबुले अंदर फँस जाते हैं और उसे फुलाकर नरम बनाते हैं।","sw.bio":"हर 180 g भोजन से 144 L बायोगैस बनती है: {u} ÷ 180 × 144 ≈ <b>{P} L</b>। लगभग आधी ({half} L) मीथेन है, एक गैस जो खाना पकाने के लिए जलती है।","sw.tryW":"करके देखिए: तापमान का स्लाइडर 37 °C के पास लाइए और सूक्ष्मजीवों को जागते और उपयोग हुई शर्करा की रेखा को ऊपर चढ़ते देखिए।","sw.tryH":"करके देखिए: तापमान का स्लाइडर 50 °C से ऊपर ले जाइए और सब कुछ रुकते देखिए: \"बहुत गर्म: मर गए\"।",
  "t5":"उद्योग इसे बड़े किण्वकों में करता है: शराब का खमीर (सैकेरोमाइसीज़ सेरेविसी) बीयर, वाइन और ईंधन के लिए एथेनॉल बनाता है; ऐस्परजिलस नाइगर सिट्रिक अम्ल, ऐसीटोबैक्टर ऐसिटी ऐसीटिक अम्ल, क्लॉस्ट्रिडियम ब्यूटायलिकम ब्यूटिरिक अम्ल और लैक्टोबैसिलस लैक्टिक अम्ल बनाते हैं; सूक्ष्मजीव एंज़ाइम भी देते हैं, जैसे अपमार्जकों के लिए लाइपेज़, फलों का रस साफ़ करने के लिए पेक्टिनेज़ और थक्का घोलने वाला स्ट्रेप्टोकाइनेज़।",
  "t6":"पनीर (चीज़) भी सूक्ष्मजीवों से पकता है: प्रोपियोनीबैक्टीरियम शारमैनी स्विस चीज़ के बड़े छेद बनाता है और कवक रॉकफ़ोर्ट को स्वाद देते हैं। प्रतिजैविक भी इसी विचार से आए — 1928 में अलेक्ज़ेंडर फ़्लेमिंग ने देखा कि कवक पेनिसिलियम नोटेटम स्टैफ़िलोकोकस की वृद्धि रोकता है; चेन और फ़्लोरे ने द्वितीय विश्वयुद्ध में पेनिसिलिन को दवा बनाया।",
  "q5":"एक आसवनी {s} kg ग्लूकोज़ का खमीर से किण्वन करती है: C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂। अधिकतम कितना एथेनॉल बन सकता है?",
  "s5a":"180 g ग्लूकोज़ → 2 × 46 = 92 g एथेनॉल, अतः एथेनॉल = शर्करा के द्रव्यमान का 92/180 ≈ 0.51",
  "a5":"लगभग {e} kg एथेनॉल",
  "name":"उपयोगी सूक्ष्मजीव और किण्वन","short":"शर्करा → अम्ल / CO₂",
  "fsub":"यीस्ट: शर्करा → ऐल्कोहॉल + कार्बन डाइऑक्साइड; लैक्टिक जीवाणु: शर्करा → लैक्टिक अम्ल; बायोगैस सूक्ष्मजीव: → CH₄ + CO₂ · 180 ग्राम शर्करा = 1 मोल; 1 मोल गैस ≈ 24 L",
  "idea":"छोटे-छोटे जीव – यीस्ट और जीवाणु – बिना हवा के शर्करा खाकर उसे उपयोगी चीज़ों में बदलते हैं: दही जमाने वाला अम्ल, आटे और घोल को फुलाने वाली गैस, और खाना पकाने के लिए बायोगैस। ये गर्मी में (लगभग 37 °C) सबसे तेज़, ठंड में धीमे काम करते हैं, और लगभग 50 °C से ऊपर मर जाते हैं।",
  "p.s":"शर्करा (सूक्ष्मजीवों का भोजन)","p.T":"तापमान","p.t":"समय",
  "ex.curd":"🥣 दही जमाना","ex.bread":"🍞 ब्रेड का आटा फूलना","ex.idli":"🍚 इडली का घोल खमीर उठना","ex.biogas":"🔥 बायोगैस संयंत्र",
  "v.act":"सूक्ष्मजीवों की गति (सर्वोत्तम की तुलना में)","v.k":"दर k","v.used":"उपयोग हुई शर्करा","v.p.acid":"बना लैक्टिक अम्ल","v.p.co2":"बनी CO₂ गैस","v.p.bio":"बनी बायोगैस","v.alc":"बना ऐल्कोहॉल","v.ch4":"इसमें मीथेन",
  "c.ex.curd":"कटोरी में जमता दही","c.ex.bread":"यीस्ट वाला आटा","c.ex.idli":"रात भर इडली का घोल","c.ex.biogas":"खेत पर बायोगैस संयंत्र",
  "c.mic":"सूक्ष्मजीव","c.p.acid":"लैक्टिक अम्ल: {P} g","c.p.co2":"CO₂ गैस: {P} L","c.p.bio":"बायोगैस: {P} L",
  "c.act":"सूक्ष्मजीव {a} % गति पर","c.used":"उपयोग हुई शर्करा: {u} g ({f} %)","c.graph":"समय के साथ उपयोग हुई शर्करा (%)","c.T":"{T} °C","c.hot":"बहुत गर्म: मर गए","c.cold":"बहुत ठंडा: सुस्त",
  "t1":"{T} °C पर सूक्ष्मजीव अपनी सर्वोत्तम गति के {a} % पर काम करते हैं। {t} घंटे में वे {s} g शर्करा में से {u} g ({f} %) उपयोग करते हैं।",
  "t2.acid":"लैक्टिक अम्ल जीवाणु दूध की शर्करा को लगभग {P} g लैक्टिक अम्ल में बदलते हैं। अम्ल से दूध के प्रोटीन गाढ़े होकर दही बनते हैं और स्वाद खट्टा होता है।",
  "t2.co2":"यीस्ट और जीवाणु शर्करा को ऐल्कोहॉल और कार्बन डाइऑक्साइड में बदलते हैं: लगभग {P} L गैस। आटे या घोल में फँसे बुलबुले उसे फुलाकर नरम बनाते हैं।",
  "t2.bio":"हवा के बिना घोल के सूक्ष्मजीव कचरे को लगभग {P} L बायोगैस में बदलते हैं; इसमें लगभग {M} L मीथेन (CH₄) है, जो खाना पकाने के ईंधन की तरह जलती है।",
  "t3.curd":"पूछिए: गुनगुने दूध में एक चम्मच पुराना दही क्यों डालते हैं, और जमा दही फ्रिज में क्यों रखते हैं? (जामन के सूक्ष्मजीव; ठंड उन्हें धीमा करती है।)",
  "t3.bread":"पूछिए: गर्म दिन में आटा जल्दी क्यों फूलता है? ओवन की गर्मी में फूलना क्यों रुक जाता है? (गर्मी यीस्ट को तेज़ करती है; ओवन उसे मार देता है।)",
  "t3.idli":"पूछिए: इडली का घोल गर्म रसोई में सर्दी के ठंडे कमरे से ज़्यादा क्यों फूलता है? (गर्मी में सूक्ष्मजीव तेज़ होते हैं।)",
  "t3.biogas":"पूछिए: सर्दियों में बायोगैस संयंत्र कम गैस क्यों बनाते हैं? (घोल ठंडा होने पर सूक्ष्मजीव धीमे हो जाते हैं।)",
  "t3.hot":"लगभग 50 °C से ऊपर सूक्ष्मजीव मर जाते हैं, इसलिए आगे कुछ नहीं होता: इसीलिए हम दूध उबालते हैं और ओवन यीस्ट को रोक देता है।",
  "t3.cold":"5 °C या उससे कम पर सूक्ष्मजीव लगभग सो जाते हैं और किण्वन लगभग रुक जाता है: इसीलिए फ्रिज में दही और घोल ज़्यादा खट्टे नहीं होते।",
  "t4.curd":"दही और छाछ उपयोगी लैक्टिक अम्ल जीवाणुओं से बनते हैं। अम्ल कई हानिकारक कीटाणुओं को बढ़ने से भी रोकता है।",
  "t4.bread":"बेकरी में यीस्ट डाला जाता है; उससे बना थोड़ा ऐल्कोहॉल ओवन में उड़ जाता है। ब्रेड के टुकड़े के छेद वहीं हैं जहाँ CO₂ के बुलबुले थे।",
  "t4.idli":"इडली और डोसे का घोल उन जीवाणुओं और जंगली यीस्ट से खमीर उठाता है जो चावल और उड़द दाल पर पहले से होते हैं। किण्वन से भोजन पचाना भी आसान होता है।",
  "t4.biogas":"बायोगैस संयंत्र गोबर और रसोई के कचरे को खाना पकाने की गैस में बदलता है, और बचा घोल खेतों के लिए अच्छी खाद है।",
  "q1":"बोर्ड पर: {s} g शर्करा, {T} °C, {t} घंटे। सबसे अच्छी स्थिति में ये सूक्ष्मजीव k₀ = {k0} प्रति घंटे की दर से शर्करा उपयोग करते हैं। कितनी शर्करा उपयोग होगी और कितना {pr} बनेगा?",
  "pr.acid":"लैक्टिक अम्ल","pr.co2":"कार्बन डाइऑक्साइड","pr.bio":"बायोगैस",
  "s1u":"उपयोग हुई शर्करा = {s} × {f} = {u} g",
  "s1.acid":"लैक्टिक अम्ल ≈ उपयोग हुई शर्करा जितना द्रव्यमान = {P} g","s1.co2":"CO₂ = {u} ÷ 180 × 2 × 24 = {P} L","s1.bio":"बायोगैस = {u} ÷ 180 × 6 × 24 = {P} L",
  "a1.acid":"{u} g शर्करा उपयोग, लगभग {P} g लैक्टिक अम्ल","a1.co2":"{u} g शर्करा उपयोग, लगभग {P} L CO₂","a1.bio":"{u} g शर्करा उपयोग, लगभग {P} L बायोगैस",
  "q2":"यीस्ट {m} g ग्लूकोज़ का पूरा किण्वन करता है: C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂। कमरे के तापमान पर कितने लीटर CO₂ बनेगी? (ग्लूकोज़: 180 g प्रति मोल; 1 मोल गैस ≈ 24 L)",
  "s2a":"शर्करा के मोल = {m} ÷ 180 = {n}",
  "aL":"लगभग {V} L कार्बन डाइऑक्साइड",
  "q3":"एक चम्मच पुराना दही गुनगुने दूध में {N} लैक्टिक अम्ल जीवाणु डालता है। वे हर 30 मिनट में दोगुने होते हैं। {h} घंटे बाद कितने होंगे?",
  "s3a":"{h} घंटे = {n} बार दोगुना",
  "a3":"लगभग {N} जीवाणु",
  "q4":"एक बायोगैस संयंत्र {m} g शर्करा के बराबर कचरा पचाता है: C₆H₁₂O₆ → 3CH₄ + 3CO₂। कितने लीटर मीथेन बनेगी? (1 मोल गैस ≈ 24 L)",
  "a4":"लगभग {V} L मीथेन",
  "und.milk":"{L} L दूध → लगभग {s} g दूध की शर्करा"
 },
 te:{
  "sw.h1":"{t} గంట","sw.hN":"{t} గంటలు","sw.i.curd":"ఒక చెంచా పాత పెరుగు కలిపిన పాలు {T} °C వద్ద {hrs} పాటు ఉన్నాయి. దాని సూక్ష్మజీవులకు తినడానికి {s} g పాల చక్కెర ఉంది.","sw.i.bread":"ఈస్ట్ కలిపిన బ్రెడ్ పిండి {T} °C వద్ద {hrs} పాటు ఉంది, అందులో {s} g చక్కెర ఉంది.","sw.i.idli":"ఇడ్లీ పిండి {T} °C వద్ద {hrs} పాటు ఉంది, అందులో {s} g చక్కెర ఉంది.","sw.i.biogas":"పొలంలోని బయోగ్యాస్ ట్యాంకులో పేడ నీళ్లు {T} °C వద్ద {hrs} పాటు ఉన్నాయి, అందులో {s} g చక్కెర లాంటి ఆహారం ఉంది.","sw.idea":"<b>కిణ్వ ప్రక్రియ</b>: చిన్న జీవులు (ఈస్ట్, బ్యాక్టీరియా వంటి <b>సూక్ష్మజీవులు</b>) గాలి అవసరం లేకుండా చక్కెరను తిని దాన్ని ఉపయోగకరమైన వాటిగా మారుస్తాయి. అవి 37 °C దగ్గర అత్యంత వేగంగా పని చేస్తాయి, చలిలో నిద్రపోతాయి, దాదాపు 50 °C పైన చనిపోతాయి.","sw.hot":"{T} °C వద్ద చాలా వేడిగా ఉంది: సూక్ష్మజీవులు <b>చనిపోతాయి</b>, కాబట్టి చక్కెర కొంచెం కూడా వాడబడదు.","sw.cold":"{T} °C వద్ద చాలా చల్లగా ఉంది: సూక్ష్మజీవులు <b>నిద్రపోతున్నాయి</b>, కాబట్టి చక్కెర వాడబడదు. అందుకే ఫ్రిజ్ పెరుగును, పిండిని తాజాగా ఉంచుతుంది.","sw.work":"{T} °C వద్ద అవి తమ ఉత్తమ వేగంలో {pc} % తో పని చేస్తాయి. ఈ సమయంలో ({hrs}) అవి {s} g చక్కెరలో <b>{u} g</b> తింటాయి ({fp} %).","sw.acid":"ప్రతి గ్రాము చక్కెర ఒక గ్రాము <b>లాక్టిక్ ఆమ్లం</b>గా మారుతుంది: {P} g. ఆ ఆమ్లం పాలను చిక్కగా పెరుగుగా మార్చి పుల్లగా చేస్తుంది.","sw.co2":"ప్రతి 180 g చక్కెర 48 L కార్బన్ డై ఆక్సైడ్ వాయువును ఇస్తుంది: {u} ÷ 180 × 48 ≈ <b>{P} L</b>. వాయువు బుడగలు లోపల చిక్కుకుని దాన్ని పొంగించి మెత్తగా చేస్తాయి.","sw.bio":"ప్రతి 180 g ఆహారం 144 L బయోగ్యాస్ ఇస్తుంది: {u} ÷ 180 × 144 ≈ <b>{P} L</b>. దాదాపు సగం ({half} L) మీథేన్; అది వంటకు మండే వాయువు.","sw.tryW":"ప్రయత్నించండి: ఉష్ణోగ్రత స్లైడర్‌ను 37 °C దగ్గర పెట్టి, సూక్ష్మజీవులు మేల్కోవడం, వాడిన చక్కెర గీత పైకి ఎక్కడం చూడండి.","sw.tryH":"ప్రయత్నించండి: ఉష్ణోగ్రత స్లైడర్‌ను 50 °C పైకి లాగి, అన్నీ ఆగిపోవడం చూడండి: \"చాలా వేడి: చనిపోయాయి\".",
  "t5":"పరిశ్రమ దీనిని పెద్ద కిణ్వన పాత్రల్లో చేస్తుంది: బ్రూవర్స్ ఈస్ట్ (శాకరోమైసిస్ సెరివిసియే) బీర్, వైన్, ఇంధనానికి ఇథనాల్ తయారుచేస్తుంది; ఆస్పర్జిల్లస్ నైగర్ సిట్రిక్ ఆమ్లం, అసిటోబాక్టర్ అసిటై అసిటిక్ ఆమ్లం, క్లాస్ట్రిడియం బ్యుటిలికం బ్యుటిరిక్ ఆమ్లం, లాక్టోబాసిల్లస్ లాక్టిక్ ఆమ్లం ఇస్తాయి; సూక్ష్మజీవులు ఎంజైములూ ఇస్తాయి — డిటర్జెంట్లకు లైపేజ్‌లు, పండ్ల రసం తేటపరచడానికి పెక్టినేజ్‌లు, రక్తపు గడ్డలు కరిగించే స్ట్రెప్టోకైనేజ్.",
  "t6":"జున్ను కూడా సూక్ష్మజీవులతో పక్వమవుతుంది: ప్రొపియోనిబాక్టీరియం షర్మానీ స్విస్ జున్నులో పెద్ద రంధ్రాలు చేస్తుంది, శిలీంధ్రాలు రోక్‌ఫోర్ట్‌కు రుచి ఇస్తాయి. యాంటీబయాటిక్‌లు ఇదే ఆలోచనతో వచ్చాయి — 1928లో అలెగ్జాండర్ ఫ్లెమింగ్ పెన్సిలియం నొటేటం శిలీంధ్రం స్టెఫైలోకోకస్ పెరుగుదలను ఆపడం చూశాడు; చెయిన్, ఫ్లోరీ రెండో ప్రపంచ యుద్ధంలో పెన్సిలిన్‌ను మందుగా మార్చారు.",
  "q5":"ఒక డిస్టిలరీ {s} kg గ్లూకోజ్‌ను ఈస్ట్‌తో కిణ్వనం చేస్తుంది: C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂. గరిష్ఠంగా ఎంత ఇథనాల్ వస్తుంది?",
  "s5a":"180 g గ్లూకోజ్ → 2 × 46 = 92 g ఇథనాల్, కాబట్టి ఇథనాల్ = చక్కెర ద్రవ్యరాశిలో 92/180 ≈ 0.51",
  "a5":"సుమారు {e} kg ఇథనాల్",
  "name":"ఉపయోగకర సూక్ష్మజీవులు, కిణ్వ ప్రక్రియ","short":"చక్కెర → ఆమ్లం / CO₂",
  "fsub":"ఈస్ట్: చక్కెర → ఆల్కహాల్ + కార్బన్ డయాక్సైడ్; లాక్టిక్ బ్యాక్టీరియా: చక్కెర → లాక్టిక్ ఆమ్లం; బయోగ్యాస్ సూక్ష్మజీవులు: → CH₄ + CO₂ · 180 గ్రా చక్కెర = 1 మోల్; 1 మోల్ వాయువు ≈ 24 L",
  "idea":"చిన్న జీవులు – ఈస్ట్, బ్యాక్టీరియా – గాలి అవసరం లేకుండా చక్కెరను తిని ఉపయోగకర పదార్థాలుగా మారుస్తాయి: పెరుగును తోడుకునేలా చేసే ఆమ్లం, పిండిని పొంగించే వాయువు, వంటకు బయోగ్యాస్. ఇవి వెచ్చగా (సుమారు 37 °C) ఉన్నప్పుడు వేగంగా, చలిలో నెమ్మదిగా పనిచేస్తాయి; సుమారు 50 °C పైన చనిపోతాయి.",
  "p.s":"చక్కెర (సూక్ష్మజీవుల ఆహారం)","p.T":"ఉష్ణోగ్రత","p.t":"కాలం",
  "ex.curd":"🥣 పెరుగు తోడు పెట్టడం","ex.bread":"🍞 బ్రెడ్ పిండి పొంగడం","ex.idli":"🍚 ఇడ్లీ పిండి పులియడం","ex.biogas":"🔥 బయోగ్యాస్ ప్లాంటు",
  "v.act":"సూక్ష్మజీవుల వేగం (ఉత్తమంతో పోలిస్తే)","v.k":"రేటు k","v.used":"వాడిన చక్కెర","v.p.acid":"ఏర్పడిన లాక్టిక్ ఆమ్లం","v.p.co2":"ఏర్పడిన CO₂ వాయువు","v.p.bio":"ఏర్పడిన బయోగ్యాస్","v.alc":"ఏర్పడిన ఆల్కహాల్","v.ch4":"అందులో మీథేన్",
  "c.ex.curd":"గిన్నెలో తోడుకుంటున్న పెరుగు","c.ex.bread":"ఈస్ట్ కలిపిన పిండి","c.ex.idli":"రాత్రంతా ఇడ్లీ పిండి","c.ex.biogas":"పొలంలో బయోగ్యాస్ ప్లాంటు",
  "c.mic":"సూక్ష్మజీవులు","c.p.acid":"లాక్టిక్ ఆమ్లం: {P} g","c.p.co2":"CO₂ వాయువు: {P} L","c.p.bio":"బయోగ్యాస్: {P} L",
  "c.act":"సూక్ష్మజీవులు {a} % వేగంతో","c.used":"వాడిన చక్కెర: {u} g ({f} %)","c.graph":"కాలంతో వాడిన చక్కెర (%)","c.T":"{T} °C","c.hot":"చాలా వేడి: చనిపోయాయి","c.cold":"చాలా చలి: నిద్రాణం",
  "t1":"{T} °C వద్ద సూక్ష్మజీవులు తమ ఉత్తమ వేగంలో {a} % తో పనిచేస్తాయి. {t} గంటల్లో {s} g చక్కెరలో {u} g ({f} %) వాడతాయి.",
  "t2.acid":"లాక్టిక్ ఆమ్ల బ్యాక్టీరియా పాలలోని చక్కెరను సుమారు {P} g లాక్టిక్ ఆమ్లంగా మారుస్తాయి. ఆమ్లం వల్ల పాల ప్రోటీన్లు చిక్కబడి పెరుగు అవుతుంది, పుల్లని రుచి వస్తుంది.",
  "t2.co2":"ఈస్ట్, బ్యాక్టీరియా చక్కెరను ఆల్కహాల్, కార్బన్ డయాక్సైడ్‌గా మారుస్తాయి: సుమారు {P} L వాయువు. పిండిలో చిక్కుకున్న బుడగలు దాన్ని పొంగించి మెత్తగా చేస్తాయి.",
  "t2.bio":"గాలి లేకుండా, ముద్దలోని సూక్ష్మజీవులు వ్యర్థాలను సుమారు {P} L బయోగ్యాస్‌గా మారుస్తాయి; అందులో సుమారు {M} L మీథేన్ (CH₄), ఇది వంట ఇంధనంగా మండుతుంది.",
  "t3.curd":"అడగండి: గోరువెచ్చని పాలలో ఒక చెంచా పాత పెరుగు ఎందుకు వేస్తాం? తోడుకున్న పెరుగును ఫ్రిజ్‌లో ఎందుకు పెడతాం? (తోడు సూక్ష్మజీవులు; చలి వాటిని నెమ్మదిస్తుంది.)",
  "t3.bread":"అడగండి: వెచ్చని రోజున పిండి త్వరగా ఎందుకు పొంగుతుంది? వేడి ఓవెన్‌లో పొంగడం ఎందుకు ఆగుతుంది? (వెచ్చదనం ఈస్ట్‌ను వేగం చేస్తుంది; ఓవెన్ వేడి దాన్ని చంపుతుంది.)",
  "t3.idli":"అడగండి: ఇడ్లీ పిండి చలికాలపు గదిలో కంటే వెచ్చని వంటింట్లో ఎక్కువ ఎందుకు పొంగుతుంది? (వెచ్చదనంలో సూక్ష్మజీవులు వేగంగా ఉంటాయి.)",
  "t3.biogas":"అడగండి: చలికాలంలో బయోగ్యాస్ ప్లాంట్లు తక్కువ వాయువు ఎందుకు ఇస్తాయి? (ముద్ద చల్లగా ఉంటే సూక్ష్మజీవులు నెమ్మదిస్తాయి.)",
  "t3.hot":"సుమారు 50 °C పైన సూక్ష్మజీవులు చనిపోతాయి, ఇక ఏమీ జరగదు: అందుకే పాలను కాస్తాం, ఓవెన్ ఈస్ట్‌ను ఆపుతుంది.",
  "t3.cold":"5 °C లేదా అంతకంటే తక్కువలో సూక్ష్మజీవులు దాదాపు నిద్రపోతాయి, కిణ్వ ప్రక్రియ దాదాపు ఆగుతుంది: అందుకే ఫ్రిజ్‌లో పెరుగు, పిండి ఎక్కువ పులవవు.",
  "t4.curd":"పెరుగు, మజ్జిగ ఉపయోగకర లాక్టిక్ ఆమ్ల బ్యాక్టీరియాతో తయారవుతాయి. ఆమ్లం చాలా హానికర క్రిములు పెరగకుండా కూడా ఆపుతుంది.",
  "t4.bread":"బేకరీలో ఈస్ట్ వాడతారు; అది చేసే కొద్ది ఆల్కహాల్ ఓవెన్‌లో ఆవిరైపోతుంది. బ్రెడ్ ముక్కలోని రంధ్రాలు CO₂ బుడగలు ఉన్న చోట్లే.",
  "t4.idli":"ఇడ్లీ, దోసె పిండిని బియ్యం, మినప్పప్పుపై ముందే ఉన్న బ్యాక్టీరియా, అడవి ఈస్ట్‌లు పులియబెడతాయి. కిణ్వ ప్రక్రియ ఆహారాన్ని సులభంగా జీర్ణమయ్యేలా కూడా చేస్తుంది.",
  "t4.biogas":"బయోగ్యాస్ ప్లాంటు పేడ, వంటింటి వ్యర్థాలను వంట వాయువుగా మారుస్తుంది; మిగిలిన ముద్ద పొలాలకు మంచి ఎరువు.",
  "q1":"బోర్డుపై: {s} g చక్కెర, {T} °C, {t} గంటలు. ఉత్తమ స్థితిలో ఈ సూక్ష్మజీవులు గంటకు k₀ = {k0} రేటుతో చక్కెర వాడతాయి. ఎంత చక్కెర వాడతాయి, ఎంత {pr} ఏర్పడుతుంది?",
  "pr.acid":"లాక్టిక్ ఆమ్లం","pr.co2":"కార్బన్ డయాక్సైడ్","pr.bio":"బయోగ్యాస్",
  "s1u":"వాడిన చక్కెర = {s} × {f} = {u} g",
  "s1.acid":"లాక్టిక్ ఆమ్లం ≈ వాడిన చక్కెర అంత ద్రవ్యరాశి = {P} g","s1.co2":"CO₂ = {u} ÷ 180 × 2 × 24 = {P} L","s1.bio":"బయోగ్యాస్ = {u} ÷ 180 × 6 × 24 = {P} L",
  "a1.acid":"{u} g చక్కెర వాడకం, సుమారు {P} g లాక్టిక్ ఆమ్లం","a1.co2":"{u} g చక్కెర వాడకం, సుమారు {P} L CO₂","a1.bio":"{u} g చక్కెర వాడకం, సుమారు {P} L బయోగ్యాస్",
  "q2":"ఈస్ట్ {m} g గ్లూకోజ్‌ను పూర్తిగా పులియబెడుతుంది: C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂. గది ఉష్ణోగ్రతలో ఎన్ని లీటర్ల CO₂ ఏర్పడుతుంది? (గ్లూకోజ్: మోల్‌కు 180 g; 1 మోల్ వాయువు ≈ 24 L)",
  "s2a":"చక్కెర మోల్‌లు = {m} ÷ 180 = {n}",
  "aL":"సుమారు {V} L కార్బన్ డయాక్సైడ్",
  "q3":"ఒక చెంచా పాత పెరుగు గోరువెచ్చని పాలలో {N} లాక్టిక్ ఆమ్ల బ్యాక్టీరియాను చేరుస్తుంది. అవి ప్రతి 30 నిమిషాలకు రెట్టింపవుతాయి. {h} గంటల తర్వాత ఎన్ని ఉంటాయి?",
  "s3a":"{h} గంటలు = {n} సార్లు రెట్టింపు",
  "a3":"సుమారు {N} బ్యాక్టీరియా",
  "q4":"ఒక బయోగ్యాస్ ప్లాంటు {m} g చక్కెరకు సమానమైన వ్యర్థాన్ని జీర్ణం చేస్తుంది: C₆H₁₂O₆ → 3CH₄ + 3CO₂. ఎన్ని లీటర్ల మీథేన్ ఏర్పడుతుంది? (1 మోల్ వాయువు ≈ 24 L)",
  "a4":"సుమారు {V} L మీథేన్",
  "und.milk":"{L} L పాలు → సుమారు {s} g పాల చక్కెర"
 },
 ta:{
  "sw.h1":"{t} மணி நேரம்","sw.hN":"{t} மணி நேரம்","sw.i.curd":"ஒரு கரண்டி பழைய தயிர் சேர்த்த பால் {T} °C வெப்பநிலையில் {hrs} வைக்கப்படுகிறது. அதன் நுண்ணுயிரிகள் உண்ண {s} g பால் சர்க்கரை உள்ளது.","sw.i.bread":"ஈஸ்ட் சேர்த்த ரொட்டி மாவு {T} °C வெப்பநிலையில் {hrs} வைக்கப்படுகிறது; அதில் {s} g சர்க்கரை உள்ளது.","sw.i.idli":"இட்லி மாவு {T} °C வெப்பநிலையில் {hrs} வைக்கப்படுகிறது; அதில் {s} g சர்க்கரை உள்ளது.","sw.i.biogas":"பண்ணையின் உயிர்வாயுத் தொட்டியில் சாணக் கரைசல் {T} °C வெப்பநிலையில் {hrs} வைக்கப்படுகிறது; அதில் {s} g சர்க்கரை போன்ற உணவு உள்ளது.","sw.idea":"<b>நொதித்தல்</b>: சிறிய உயிரினங்கள் (ஈஸ்ட், பாக்டீரியா போன்ற <b>நுண்ணுயிரிகள்</b>) காற்று இல்லாமலேயே சர்க்கரையை உண்டு, அதைப் பயனுள்ள பொருள்களாக மாற்றுகின்றன. அவை 37 °C அருகில் மிக வேகமாக வேலை செய்கின்றன, குளிரில் உறங்குகின்றன, சுமார் 50 °C க்கு மேல் இறக்கின்றன.","sw.hot":"வெப்பநிலை {T} °C என்பது மிகச் சூடு: நுண்ணுயிரிகள் <b>இறந்துவிடுகின்றன</b>, எனவே சர்க்கரை சிறிதும் பயன்படுவதில்லை.","sw.cold":"வெப்பநிலை {T} °C என்பது மிகக் குளிர்: நுண்ணுயிரிகள் <b>உறங்குகின்றன</b>, எனவே சர்க்கரை பயன்படுவதில்லை. அதனால்தான் குளிர்சாதனப் பெட்டி தயிரையும் மாவையும் புதிதாக வைக்கிறது.","sw.work":"வெப்பநிலை {T} °C இல் அவை தங்கள் சிறந்த வேகத்தில் {pc} % வேலை செய்கின்றன. இந்த நேரத்தில் ({hrs}) அவை {s} g சர்க்கரையில் <b>{u} g</b> உண்கின்றன ({fp} %).","sw.acid":"ஒவ்வொரு கிராம் சர்க்கரையும் ஒரு கிராம் <b>லாக்டிக் அமிலமாக</b> மாறுகிறது: {P} g. அந்த அமிலம் பாலைக் கெட்டியாக்கித் தயிராக மாற்றி, புளிப்பாக்குகிறது.","sw.co2":"ஒவ்வொரு 180 g சர்க்கரையும் 48 L கார்பன் டைஆக்சைடு வாயுவைத் தருகிறது: {u} ÷ 180 × 48 ≈ <b>{P} L</b>. வாயுக் குமிழ்கள் உள்ளே சிக்கி, அதைப் பொங்கச் செய்து மென்மையாக்குகின்றன.","sw.bio":"ஒவ்வொரு 180 g உணவும் 144 L உயிர்வாயுவைத் தருகிறது: {u} ÷ 180 × 144 ≈ <b>{P} L</b>. சுமார் பாதி ({half} L) மீத்தேன்; அது சமையலுக்கு எரியும் வாயு.","sw.tryW":"முயன்று பாருங்கள்: வெப்பநிலை நகர்த்தியை 37 °C அருகில் வைத்து, நுண்ணுயிரிகள் விழிப்பதையும் பயன்பட்ட சர்க்கரைக் கோடு ஏறுவதையும் பாருங்கள்.","sw.tryH":"முயன்று பாருங்கள்: வெப்பநிலை நகர்த்தியை 50 °C க்கு மேல் இழுத்து, எல்லாம் நின்றுவிடுவதைப் பாருங்கள்: \"அதிக வெப்பம்: இறந்தன\".",
  "t5":"தொழிற்சாலைகள் இதைப் பெரிய நொதிப்புக் கலன்களில் செய்கின்றன: மதுபான ஈஸ்ட் (சக்காரோமைசஸ் செரிவிசியே) பீர், ஒயின், எரிபொருளுக்கு எத்தனால் உருவாக்குகிறது; ஆஸ்பர்ஜில்லஸ் நைகர் சிட்ரிக் அமிலம், அசிட்டோபாக்டர் அசிட்டை அசிட்டிக் அமிலம், கிளாஸ்ட்ரிடியம் பியூட்டிலிகம் பியூட்டிரிக் அமிலம், லாக்டோபாசில்லஸ் லாக்டிக் அமிலம் தருகின்றன; நுண்ணுயிரிகள் நொதிகளையும் தருகின்றன — சலவைத்தூளுக்கு லைப்பேஸ்கள், பழச்சாற்றைத் தெளிவாக்க பெக்டினேஸ்கள், இரத்த உறைவைக் கரைக்கும் ஸ்ட்ரெப்டோகைனேஸ்.",
  "t6":"பாலாடைக்கட்டியும் நுண்ணுயிரிகளால் பழுக்கிறது: புரோப்பியோனிபாக்டீரியம் ஷர்மானி சுவிஸ் பாலாடைக்கட்டியில் பெரிய துளைகளை உருவாக்குகிறது, பூஞ்சைகள் ரோக்ஃபோர்ட்டுக்குச் சுவை தருகின்றன. நுண்ணுயிர் எதிர்ப்பிகளும் இதே எண்ணத்தில் வந்தன — 1928இல் அலெக்சாண்டர் ஃபிளெமிங் பெனிசிலியம் நொட்டேட்டம் பூஞ்சை ஸ்டஃபைலோகாக்கஸ் வளர்ச்சியைத் தடுப்பதைக் கண்டார்; செயின், ஃபுளோரி இரண்டாம் உலகப் போரில் பெனிசிலினை மருந்தாக்கினர்.",
  "q5":"ஒரு வடிப்பாலை {s} kg குளுக்கோஸை ஈஸ்ட்டால் நொதிக்கிறது: C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂. அதிகபட்சம் எவ்வளவு எத்தனால் கிடைக்கும்?",
  "s5a":"180 g குளுக்கோஸ் → 2 × 46 = 92 g எத்தனால், எனவே எத்தனால் = சர்க்கரை நிறையில் 92/180 ≈ 0.51",
  "a5":"சுமார் {e} kg எத்தனால்",
  "name":"பயனுள்ள நுண்ணுயிரிகள் மற்றும் நொதித்தல்","short":"சர்க்கரை → அமிலம் / CO₂",
  "fsub":"ஈஸ்ட்: சர்க்கரை → ஆல்கஹால் + கார்பன் டைஆக்சைடு; லாக்டிக் பாக்டீரியா: சர்க்கரை → லாக்டிக் அமிலம்; உயிர்வாயு நுண்ணுயிரிகள்: → CH₄ + CO₂ · 180 கி சர்க்கரை = 1 மோல்; 1 மோல் வாயு ≈ 24 L",
  "idea":"சிறிய உயிரினங்கள் – ஈஸ்ட், பாக்டீரியா – காற்று தேவையில்லாமல் சர்க்கரையை உண்டு பயனுள்ள பொருட்களாக மாற்றுகின்றன: தயிரை உறைய வைக்கும் அமிலம், மாவைப் பொங்க வைக்கும் வாயு, சமையலுக்கு உயிர்வாயு. இவை சூடாக (சுமார் 37 °C) இருக்கும்போது வேகமாகவும், குளிரில் மெதுவாகவும் செயல்படுகின்றன; சுமார் 50 °C க்கு மேல் இறந்துவிடுகின்றன.",
  "p.s":"சர்க்கரை (நுண்ணுயிரிகளின் உணவு)","p.T":"வெப்பநிலை","p.t":"நேரம்",
  "ex.curd":"🥣 தயிர் உறைய வைத்தல்","ex.bread":"🍞 ரொட்டி மாவு பொங்குதல்","ex.idli":"🍚 இட்லி மாவு புளித்தல்","ex.biogas":"🔥 உயிர்வாயு நிலையம்",
  "v.act":"நுண்ணுயிரி வேகம் (சிறந்ததுடன் ஒப்பிட)","v.k":"வீதம் k","v.used":"பயன்பட்ட சர்க்கரை","v.p.acid":"உருவான லாக்டிக் அமிலம்","v.p.co2":"உருவான CO₂ வாயு","v.p.bio":"உருவான உயிர்வாயு","v.alc":"உருவான ஆல்கஹால்","v.ch4":"அதில் மீத்தேன்",
  "c.ex.curd":"கிண்ணத்தில் உறையும் தயிர்","c.ex.bread":"ஈஸ்ட் சேர்த்த மாவு","c.ex.idli":"இரவு முழுவதும் இட்லி மாவு","c.ex.biogas":"பண்ணையில் உயிர்வாயு நிலையம்",
  "c.mic":"நுண்ணுயிரிகள்","c.p.acid":"லாக்டிக் அமிலம்: {P} g","c.p.co2":"CO₂ வாயு: {P} L","c.p.bio":"உயிர்வாயு: {P} L",
  "c.act":"நுண்ணுயிரிகள் {a} % வேகத்தில்","c.used":"பயன்பட்ட சர்க்கரை: {u} g ({f} %)","c.graph":"நேரத்துடன் பயன்பட்ட சர்க்கரை (%)","c.T":"{T} °C","c.hot":"அதிக வெப்பம்: இறந்தன","c.cold":"அதிக குளிர்: உறக்கம்",
  "t1":"{T} °C இல் நுண்ணுயிரிகள் தங்கள் சிறந்த வேகத்தின் {a} % இல் செயல்படுகின்றன. {t} மணி நேரத்தில் {s} g சர்க்கரையில் {u} g ({f} %) பயன்படுத்துகின்றன.",
  "t2.acid":"லாக்டிக் அமில பாக்டீரியா பாலின் சர்க்கரையை சுமார் {P} g லாக்டிக் அமிலமாக மாற்றுகின்றன. அமிலம் பால் புரதங்களைக் கெட்டியாக்கித் தயிராக்குகிறது, புளிப்புச் சுவை தருகிறது.",
  "t2.co2":"ஈஸ்டும் பாக்டீரியாவும் சர்க்கரையை ஆல்கஹால், கார்பன் டைஆக்சைடாக மாற்றுகின்றன: சுமார் {P} L வாயு. மாவில் சிக்கிய குமிழ்கள் அதைப் பொங்கச் செய்து மென்மையாக்குகின்றன.",
  "t2.bio":"காற்றின்றி, கலவையில் உள்ள நுண்ணுயிரிகள் கழிவை சுமார் {P} L உயிர்வாயுவாக மாற்றுகின்றன; அதில் சுமார் {M} L மீத்தேன் (CH₄), இது சமையல் எரிபொருளாக எரிகிறது.",
  "t3.curd":"கேளுங்கள்: வெதுவெதுப்பான பாலில் ஏன் ஒரு கரண்டி பழைய தயிர் சேர்க்கிறோம்? உறைந்த தயிரை ஏன் குளிர்சாதனப் பெட்டியில் வைக்கிறோம்? (உறை நுண்ணுயிரிகள்; குளிர் அவற்றை மெதுவாக்குகிறது.)",
  "t3.bread":"கேளுங்கள்: சூடான நாளில் மாவு ஏன் விரைவாகப் பொங்குகிறது? சூடான அடுப்பில் ஏன் பொங்குவது நிற்கிறது? (வெப்பம் ஈஸ்டை வேகப்படுத்துகிறது; அடுப்பு அதைக் கொல்கிறது.)",
  "t3.idli":"கேளுங்கள்: குளிர்கால அறையைவிட சூடான சமையலறையில் இட்லி மாவு ஏன் அதிகம் பொங்குகிறது? (சூட்டில் நுண்ணுயிரிகள் வேகமாக இருக்கின்றன.)",
  "t3.biogas":"கேளுங்கள்: குளிர்காலத்தில் உயிர்வாயு நிலையங்கள் ஏன் குறைவான வாயு தருகின்றன? (கலவை குளிராக இருந்தால் நுண்ணுயிரிகள் மெதுவாகின்றன.)",
  "t3.hot":"சுமார் 50 °C க்கு மேல் நுண்ணுயிரிகள் இறக்கின்றன, இனி எதுவும் நடக்காது: அதனால்தான் பாலைக் காய்ச்சுகிறோம், அடுப்பு ஈஸ்டை நிறுத்துகிறது.",
  "t3.cold":"5 °C அல்லது அதற்குக் கீழ் நுண்ணுயிரிகள் கிட்டத்தட்ட உறங்குகின்றன, நொதித்தல் கிட்டத்தட்ட நிற்கிறது: அதனால்தான் குளிர்சாதனப் பெட்டியில் தயிரும் மாவும் அதிகம் புளிப்பதில்லை.",
  "t4.curd":"தயிர், மோர் பயனுள்ள லாக்டிக் அமில பாக்டீரியாவால் உருவாகின்றன. அமிலம் பல தீங்கான கிருமிகள் வளராமலும் தடுக்கிறது.",
  "t4.bread":"அடுமனையில் ஈஸ்ட் பயன்படுகிறது; அது உருவாக்கும் சிறிது ஆல்கஹால் அடுப்பில் ஆவியாகிறது. ரொட்டித் துண்டின் துளைகள் CO₂ குமிழ்கள் இருந்த இடங்களே.",
  "t4.idli":"இட்லி, தோசை மாவை அரிசி, உளுந்தின் மேல் ஏற்கனவே இருந்த பாக்டீரியாவும் காட்டு ஈஸ்ட்டும் புளிக்க வைக்கின்றன. நொதித்தல் உணவை எளிதில் செரிக்கவும் உதவுகிறது.",
  "t4.biogas":"உயிர்வாயு நிலையம் சாணத்தையும் சமையலறைக் கழிவையும் சமையல் வாயுவாக மாற்றுகிறது; மீதமுள்ள கலவை வயலுக்கு நல்ல உரம்.",
  "q1":"பலகையில்: {s} g சர்க்கரை, {T} °C, {t} மணி நேரம். சிறந்த நிலையில் இந்த நுண்ணுயிரிகள் மணிக்கு k₀ = {k0} வீதத்தில் சர்க்கரையைப் பயன்படுத்துகின்றன. எவ்வளவு சர்க்கரை பயன்படும், எவ்வளவு {pr} உருவாகும்?",
  "pr.acid":"லாக்டிக் அமிலம்","pr.co2":"கார்பன் டைஆக்சைடு","pr.bio":"உயிர்வாயு",
  "s1u":"பயன்பட்ட சர்க்கரை = {s} × {f} = {u} g",
  "s1.acid":"லாக்டிக் அமிலம் ≈ பயன்பட்ட சர்க்கரை அளவு நிறை = {P} g","s1.co2":"CO₂ = {u} ÷ 180 × 2 × 24 = {P} L","s1.bio":"உயிர்வாயு = {u} ÷ 180 × 6 × 24 = {P} L",
  "a1.acid":"{u} g சர்க்கரை பயன்பாடு, சுமார் {P} g லாக்டிக் அமிலம்","a1.co2":"{u} g சர்க்கரை பயன்பாடு, சுமார் {P} L CO₂","a1.bio":"{u} g சர்க்கரை பயன்பாடு, சுமார் {P} L உயிர்வாயு",
  "q2":"ஈஸ்ட் {m} g குளுக்கோஸை முழுமையாக நொதிக்கச் செய்கிறது: C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂. அறை வெப்பநிலையில் எத்தனை லிட்டர் CO₂ உருவாகும்? (குளுக்கோஸ்: மோலுக்கு 180 g; 1 மோல் வாயு ≈ 24 L)",
  "s2a":"சர்க்கரை மோல்கள் = {m} ÷ 180 = {n}",
  "aL":"சுமார் {V} L கார்பன் டைஆக்சைடு",
  "q3":"ஒரு கரண்டி பழைய தயிர் வெதுவெதுப்பான பாலில் {N} லாக்டிக் அமில பாக்டீரியாவைச் சேர்க்கிறது. அவை ஒவ்வொரு 30 நிமிடமும் இரட்டிப்பாகின்றன. {h} மணி நேரத்திற்குப் பிறகு எத்தனை?",
  "s3a":"{h} மணி = {n} முறை இரட்டிப்பு",
  "a3":"சுமார் {N} பாக்டீரியா",
  "q4":"ஒரு உயிர்வாயு நிலையம் {m} g சர்க்கரைக்குச் சமமான கழிவைச் செரிக்கிறது: C₆H₁₂O₆ → 3CH₄ + 3CO₂. எத்தனை லிட்டர் மீத்தேன் உருவாகும்? (1 மோல் வாயு ≈ 24 L)",
  "a4":"சுமார் {V} L மீத்தேன்",
  "und.milk":"{L} L பால் → சுமார் {s} g பால் சர்க்கரை"
 },
 kn:{
  "sw.h1":"{t} ಗಂಟೆ","sw.hN":"{t} ಗಂಟೆಗಳು","sw.i.curd":"ಒಂದು ಚಮಚ ಹಳೆಯ ಮೊಸರು ಸೇರಿಸಿದ ಹಾಲನ್ನು {T} °C ನಲ್ಲಿ {hrs} ಕಾಲ ಇಡಲಾಗಿದೆ. ಅದರ ಸೂಕ್ಷ್ಮಜೀವಿಗಳಿಗೆ ತಿನ್ನಲು {s} g ಹಾಲಿನ ಸಕ್ಕರೆ ಇದೆ.","sw.i.bread":"ಯೀಸ್ಟ್ ಸೇರಿಸಿದ ಬ್ರೆಡ್ ಹಿಟ್ಟನ್ನು {T} °C ನಲ್ಲಿ {hrs} ಕಾಲ ಇಡಲಾಗಿದೆ; ಅದರಲ್ಲಿ {s} g ಸಕ್ಕರೆ ಇದೆ.","sw.i.idli":"ಇಡ್ಲಿ ಹಿಟ್ಟನ್ನು {T} °C ನಲ್ಲಿ {hrs} ಕಾಲ ಇಡಲಾಗಿದೆ; ಅದರಲ್ಲಿ {s} g ಸಕ್ಕರೆ ಇದೆ.","sw.i.biogas":"ಹೊಲದ ಜೈವಿಕ ಅನಿಲ ತೊಟ್ಟಿಯಲ್ಲಿ ಸಗಣಿ ರಾಡಿಯನ್ನು {T} °C ನಲ್ಲಿ {hrs} ಕಾಲ ಇಡಲಾಗಿದೆ; ಅದರಲ್ಲಿ {s} g ಸಕ್ಕರೆಯಂತಹ ಆಹಾರ ಇದೆ.","sw.idea":"<b>ಹುದುಗುವಿಕೆ</b>: ಪುಟ್ಟ ಜೀವಿಗಳು (ಯೀಸ್ಟ್ ಮತ್ತು ಬ್ಯಾಕ್ಟೀರಿಯಾದಂತಹ <b>ಸೂಕ್ಷ್ಮಜೀವಿಗಳು</b>) ಗಾಳಿಯ ಅಗತ್ಯವಿಲ್ಲದೆ ಸಕ್ಕರೆ ತಿಂದು ಅದನ್ನು ಉಪಯುಕ್ತ ವಸ್ತುಗಳಾಗಿ ಬದಲಿಸುತ್ತವೆ. ಅವು 37 °C ಹತ್ತಿರ ಅತಿ ವೇಗವಾಗಿ ಕೆಲಸ ಮಾಡುತ್ತವೆ, ಚಳಿಯಲ್ಲಿ ನಿದ್ರಿಸುತ್ತವೆ, ಸುಮಾರು 50 °C ಮೇಲೆ ಸಾಯುತ್ತವೆ.","sw.hot":"{T} °C ನಲ್ಲಿ ತುಂಬಾ ಬಿಸಿ: ಸೂಕ್ಷ್ಮಜೀವಿಗಳು <b>ಸಾಯುತ್ತವೆ</b>, ಆದ್ದರಿಂದ ಸ್ವಲ್ಪವೂ ಸಕ್ಕರೆ ಬಳಕೆಯಾಗುವುದಿಲ್ಲ.","sw.cold":"{T} °C ನಲ್ಲಿ ತುಂಬಾ ಚಳಿ: ಸೂಕ್ಷ್ಮಜೀವಿಗಳು <b>ನಿದ್ರಿಸುತ್ತಿವೆ</b>, ಆದ್ದರಿಂದ ಸಕ್ಕರೆ ಬಳಕೆಯಾಗುವುದಿಲ್ಲ. ಅದಕ್ಕೇ ಫ್ರಿಜ್ ಮೊಸರು ಮತ್ತು ಹಿಟ್ಟನ್ನು ತಾಜಾ ಇಡುತ್ತದೆ.","sw.work":"{T} °C ನಲ್ಲಿ ಅವು ತಮ್ಮ ಅತ್ಯುತ್ತಮ ವೇಗದ {pc} % ದಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತವೆ. ಈ ಅವಧಿಯಲ್ಲಿ ({hrs}) ಅವು {s} g ಸಕ್ಕರೆಯಲ್ಲಿ <b>{u} g</b> ತಿನ್ನುತ್ತವೆ ({fp} %).","sw.acid":"ಪ್ರತಿ ಗ್ರಾಂ ಸಕ್ಕರೆ ಒಂದು ಗ್ರಾಂ <b>ಲ್ಯಾಕ್ಟಿಕ್ ಆಮ್ಲ</b>ವಾಗುತ್ತದೆ: {P} g. ಆ ಆಮ್ಲ ಹಾಲನ್ನು ಗಟ್ಟಿಯಾಗಿಸಿ ಮೊಸರು ಮಾಡುತ್ತದೆ ಮತ್ತು ಹುಳಿಯಾಗಿಸುತ್ತದೆ.","sw.co2":"ಪ್ರತಿ 180 g ಸಕ್ಕರೆ 48 L ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್ ಅನಿಲ ಕೊಡುತ್ತದೆ: {u} ÷ 180 × 48 ≈ <b>{P} L</b>. ಅನಿಲದ ಗುಳ್ಳೆಗಳು ಒಳಗೆ ಸಿಕ್ಕಿಕೊಂಡು ಅದನ್ನು ಉಬ್ಬಿಸಿ ಮೃದುವಾಗಿಸುತ್ತವೆ.","sw.bio":"ಪ್ರತಿ 180 g ಆಹಾರ 144 L ಜೈವಿಕ ಅನಿಲ ಕೊಡುತ್ತದೆ: {u} ÷ 180 × 144 ≈ <b>{P} L</b>. ಸುಮಾರು ಅರ್ಧ ({half} L) ಮೀಥೇನ್; ಅದು ಅಡುಗೆಗೆ ಉರಿಯುವ ಅನಿಲ.","sw.tryW":"ಪ್ರಯತ್ನಿಸಿ: ತಾಪಮಾನದ ಸ್ಲೈಡರ್ ಅನ್ನು 37 °C ಹತ್ತಿರ ಇಡಿ, ಸೂಕ್ಷ್ಮಜೀವಿಗಳು ಎಚ್ಚರಗೊಳ್ಳುವುದನ್ನು ಮತ್ತು ಬಳಸಿದ ಸಕ್ಕರೆಯ ರೇಖೆ ಏರುವುದನ್ನು ನೋಡಿ.","sw.tryH":"ಪ್ರಯತ್ನಿಸಿ: ತಾಪಮಾನದ ಸ್ಲೈಡರ್ ಅನ್ನು 50 °C ಮೇಲೆ ಎಳೆದು, ಎಲ್ಲವೂ ನಿಲ್ಲುವುದನ್ನು ನೋಡಿ: \"ಅತಿ ಬಿಸಿ: ಸತ್ತಿವೆ\".",
  "t5":"ಉದ್ಯಮ ಇದನ್ನು ದೊಡ್ಡ ಹುದುಗುಪಾತ್ರೆಗಳಲ್ಲಿ ಮಾಡುತ್ತದೆ: ಬ್ರೂವರ್ಸ್ ಯೀಸ್ಟ್ (ಸ್ಯಾಕರೋಮೈಸಿಸ್ ಸೆರೆವಿಸಿಯೇ) ಬಿಯರ್, ವೈನ್, ಇಂಧನಕ್ಕಾಗಿ ಎಥೆನಾಲ್ ತಯಾರಿಸುತ್ತದೆ; ಆಸ್ಪರ್ಜಿಲಸ್ ನೈಗರ್ ಸಿಟ್ರಿಕ್ ಆಮ್ಲ, ಅಸಿಟೋಬ್ಯಾಕ್ಟರ್ ಅಸಿಟೈ ಅಸಿಟಿಕ್ ಆಮ್ಲ, ಕ್ಲಾಸ್ಟ್ರಿಡಿಯಂ ಬ್ಯುಟಿಲಿಕಮ್ ಬ್ಯುಟಿರಿಕ್ ಆಮ್ಲ, ಲ್ಯಾಕ್ಟೋಬ್ಯಾಸಿಲಸ್ ಲ್ಯಾಕ್ಟಿಕ್ ಆಮ್ಲ ಕೊಡುತ್ತವೆ; ಸೂಕ್ಷ್ಮಜೀವಿಗಳು ಕಿಣ್ವಗಳನ್ನೂ ಕೊಡುತ್ತವೆ — ಮಾರ್ಜಕಗಳಿಗೆ ಲೈಪೇಸ್, ಹಣ್ಣಿನ ರಸ ತಿಳಿಗೊಳಿಸಲು ಪೆಕ್ಟಿನೇಸ್, ರಕ್ತ ಹೆಪ್ಪು ಕರಗಿಸುವ ಸ್ಟ್ರೆಪ್ಟೋಕೈನೇಸ್.",
  "t6":"ಗಿಣ್ಣು (ಚೀಸ್) ಕೂಡ ಸೂಕ್ಷ್ಮಜೀವಿಗಳಿಂದ ಹದವಾಗುತ್ತದೆ: ಪ್ರೊಪಿಯೋನಿಬ್ಯಾಕ್ಟೀರಿಯಂ ಶರ್ಮಾನಿ ಸ್ವಿಸ್ ಚೀಸ್‌ನ ದೊಡ್ಡ ರಂಧ್ರಗಳನ್ನು ಮಾಡುತ್ತದೆ, ಶಿಲೀಂಧ್ರಗಳು ರೋಕ್‌ಫೋರ್ಟ್‌ಗೆ ರುಚಿ ಕೊಡುತ್ತವೆ. ಪ್ರತಿಜೀವಕಗಳೂ ಇದೇ ಆಲೋಚನೆಯಿಂದ ಬಂದವು — 1928ರಲ್ಲಿ ಅಲೆಕ್ಸಾಂಡರ್ ಫ್ಲೆಮಿಂಗ್ ಪೆನಿಸಿಲಿಯಂ ನೊಟೇಟಮ್ ಶಿಲೀಂಧ್ರ ಸ್ಟ್ಯಾಫಿಲೋಕಾಕಸ್ ಬೆಳವಣಿಗೆಯನ್ನು ತಡೆಯುವುದನ್ನು ಕಂಡ; ಚೈನ್ ಮತ್ತು ಫ್ಲೋರಿ ಎರಡನೇ ಮಹಾಯುದ್ಧದಲ್ಲಿ ಪೆನಿಸಿಲಿನ್ ಅನ್ನು ಔಷಧವಾಗಿಸಿದರು.",
  "q5":"ಒಂದು ಬಟ್ಟಿಸಾಲೆ {s} kg ಗ್ಲೂಕೋಸನ್ನು ಯೀಸ್ಟ್‌ನಿಂದ ಹುದುಗಿಸುತ್ತದೆ: C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂. ಗರಿಷ್ಠ ಎಷ್ಟು ಎಥೆನಾಲ್ ಸಿಗಬಹುದು?",
  "s5a":"180 g ಗ್ಲೂಕೋಸ್ → 2 × 46 = 92 g ಎಥೆನಾಲ್, ಆದ್ದರಿಂದ ಎಥೆನಾಲ್ = ಸಕ್ಕರೆಯ ದ್ರವ್ಯರಾಶಿಯ 92/180 ≈ 0.51",
  "a5":"ಸುಮಾರು {e} kg ಎಥೆನಾಲ್",
  "name":"ಉಪಯುಕ್ತ ಸೂಕ್ಷ್ಮಜೀವಿಗಳು ಮತ್ತು ಹುದುಗುವಿಕೆ","short":"ಸಕ್ಕರೆ → ಆಮ್ಲ / CO₂",
  "fsub":"ಯೀಸ್ಟ್: ಸಕ್ಕರೆ → ಆಲ್ಕೋಹಾಲ್ + ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್; ಲ್ಯಾಕ್ಟಿಕ್ ಬ್ಯಾಕ್ಟೀರಿಯಾ: ಸಕ್ಕರೆ → ಲ್ಯಾಕ್ಟಿಕ್ ಆಮ್ಲ; ಜೈವಿಕ ಅನಿಲ ಸೂಕ್ಷ್ಮಜೀವಿಗಳು: → CH₄ + CO₂ · 180 ಗ್ರಾಂ ಸಕ್ಕರೆ = 1 ಮೋಲ್; 1 ಮೋಲ್ ಅನಿಲ ≈ 24 L",
  "idea":"ಸಣ್ಣ ಜೀವಿಗಳು – ಯೀಸ್ಟ್ ಮತ್ತು ಬ್ಯಾಕ್ಟೀರಿಯಾ – ಗಾಳಿಯ ಅಗತ್ಯವಿಲ್ಲದೆ ಸಕ್ಕರೆಯನ್ನು ತಿಂದು ಉಪಯುಕ್ತ ವಸ್ತುಗಳಾಗಿ ಬದಲಿಸುತ್ತವೆ: ಮೊಸರು ಹೆಪ್ಪುಗಟ್ಟಿಸುವ ಆಮ್ಲ, ಹಿಟ್ಟನ್ನು ಉಬ್ಬಿಸುವ ಅನಿಲ, ಅಡುಗೆಗೆ ಜೈವಿಕ ಅನಿಲ. ಇವು ಬೆಚ್ಚಗೆ (ಸುಮಾರು 37 °C) ವೇಗವಾಗಿ, ಚಳಿಯಲ್ಲಿ ನಿಧಾನವಾಗಿ ಕೆಲಸ ಮಾಡುತ್ತವೆ; ಸುಮಾರು 50 °C ಮೇಲೆ ಸಾಯುತ್ತವೆ.",
  "p.s":"ಸಕ್ಕರೆ (ಸೂಕ್ಷ್ಮಜೀವಿಗಳ ಆಹಾರ)","p.T":"ತಾಪಮಾನ","p.t":"ಸಮಯ",
  "ex.curd":"🥣 ಮೊಸರು ಹೆಪ್ಪು ಹಾಕುವುದು","ex.bread":"🍞 ಬ್ರೆಡ್ ಹಿಟ್ಟು ಉಬ್ಬುವುದು","ex.idli":"🍚 ಇಡ್ಲಿ ಹಿಟ್ಟು ಹುದುಗುವುದು","ex.biogas":"🔥 ಜೈವಿಕ ಅನಿಲ ಘಟಕ",
  "v.act":"ಸೂಕ್ಷ್ಮಜೀವಿಗಳ ವೇಗ (ಅತ್ಯುತ್ತಮಕ್ಕೆ ಹೋಲಿಸಿ)","v.k":"ದರ k","v.used":"ಬಳಸಿದ ಸಕ್ಕರೆ","v.p.acid":"ಉಂಟಾದ ಲ್ಯಾಕ್ಟಿಕ್ ಆಮ್ಲ","v.p.co2":"ಉಂಟಾದ CO₂ ಅನಿಲ","v.p.bio":"ಉಂಟಾದ ಜೈವಿಕ ಅನಿಲ","v.alc":"ಉಂಟಾದ ಆಲ್ಕೋಹಾಲ್","v.ch4":"ಅದರಲ್ಲಿ ಮೀಥೇನ್",
  "c.ex.curd":"ಬಟ್ಟಲಲ್ಲಿ ಹೆಪ್ಪಾಗುವ ಮೊಸರು","c.ex.bread":"ಯೀಸ್ಟ್ ಬೆರೆಸಿದ ಹಿಟ್ಟು","c.ex.idli":"ರಾತ್ರಿಯಿಡೀ ಇಡ್ಲಿ ಹಿಟ್ಟು","c.ex.biogas":"ಹೊಲದಲ್ಲಿ ಜೈವಿಕ ಅನಿಲ ಘಟಕ",
  "c.mic":"ಸೂಕ್ಷ್ಮಜೀವಿಗಳು","c.p.acid":"ಲ್ಯಾಕ್ಟಿಕ್ ಆಮ್ಲ: {P} g","c.p.co2":"CO₂ ಅನಿಲ: {P} L","c.p.bio":"ಜೈವಿಕ ಅನಿಲ: {P} L",
  "c.act":"ಸೂಕ್ಷ್ಮಜೀವಿಗಳು {a} % ವೇಗದಲ್ಲಿ","c.used":"ಬಳಸಿದ ಸಕ್ಕರೆ: {u} g ({f} %)","c.graph":"ಸಮಯದೊಂದಿಗೆ ಬಳಸಿದ ಸಕ್ಕರೆ (%)","c.T":"{T} °C","c.hot":"ಅತಿ ಬಿಸಿ: ಸತ್ತಿವೆ","c.cold":"ಅತಿ ಚಳಿ: ನಿದ್ರೆ",
  "t1":"{T} °C ನಲ್ಲಿ ಸೂಕ್ಷ್ಮಜೀವಿಗಳು ತಮ್ಮ ಅತ್ಯುತ್ತಮ ವೇಗದ {a} % ನಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತವೆ. {t} ಗಂಟೆಯಲ್ಲಿ {s} g ಸಕ್ಕರೆಯಲ್ಲಿ {u} g ({f} %) ಬಳಸುತ್ತವೆ.",
  "t2.acid":"ಲ್ಯಾಕ್ಟಿಕ್ ಆಮ್ಲ ಬ್ಯಾಕ್ಟೀರಿಯಾ ಹಾಲಿನ ಸಕ್ಕರೆಯನ್ನು ಸುಮಾರು {P} g ಲ್ಯಾಕ್ಟಿಕ್ ಆಮ್ಲವಾಗಿ ಬದಲಿಸುತ್ತವೆ. ಆಮ್ಲದಿಂದ ಹಾಲಿನ ಪ್ರೋಟೀನ್ ಗಟ್ಟಿಯಾಗಿ ಮೊಸರಾಗುತ್ತದೆ, ಹುಳಿ ರುಚಿ ಬರುತ್ತದೆ.",
  "t2.co2":"ಯೀಸ್ಟ್ ಮತ್ತು ಬ್ಯಾಕ್ಟೀರಿಯಾ ಸಕ್ಕರೆಯನ್ನು ಆಲ್ಕೋಹಾಲ್ ಮತ್ತು ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್ ಆಗಿ ಬದಲಿಸುತ್ತವೆ: ಸುಮಾರು {P} L ಅನಿಲ. ಹಿಟ್ಟಿನಲ್ಲಿ ಸಿಲುಕಿದ ಗುಳ್ಳೆಗಳು ಅದನ್ನು ಉಬ್ಬಿಸಿ ಮೃದುವಾಗಿಸುತ್ತವೆ.",
  "t2.bio":"ಗಾಳಿಯಿಲ್ಲದೆ, ರಾಡಿಯಲ್ಲಿನ ಸೂಕ್ಷ್ಮಜೀವಿಗಳು ತ್ಯಾಜ್ಯವನ್ನು ಸುಮಾರು {P} L ಜೈವಿಕ ಅನಿಲವಾಗಿ ಬದಲಿಸುತ್ತವೆ; ಅದರಲ್ಲಿ ಸುಮಾರು {M} L ಮೀಥೇನ್ (CH₄), ಇದು ಅಡುಗೆ ಇಂಧನವಾಗಿ ಉರಿಯುತ್ತದೆ.",
  "t3.curd":"ಕೇಳಿ: ಉಗುರುಬೆಚ್ಚಗಿನ ಹಾಲಿಗೆ ಒಂದು ಚಮಚ ಹಳೆಯ ಮೊಸರು ಏಕೆ ಹಾಕುತ್ತೇವೆ? ಹೆಪ್ಪಾದ ಮೊಸರನ್ನು ಫ್ರಿಜ್‌ನಲ್ಲಿ ಏಕೆ ಇಡುತ್ತೇವೆ? (ಹೆಪ್ಪಿನ ಸೂಕ್ಷ್ಮಜೀವಿಗಳು; ಚಳಿ ಅವುಗಳನ್ನು ನಿಧಾನಿಸುತ್ತದೆ.)",
  "t3.bread":"ಕೇಳಿ: ಬೆಚ್ಚಗಿನ ದಿನ ಹಿಟ್ಟು ಬೇಗ ಏಕೆ ಉಬ್ಬುತ್ತದೆ? ಬಿಸಿ ಓವನ್‌ನಲ್ಲಿ ಉಬ್ಬುವುದು ಏಕೆ ನಿಲ್ಲುತ್ತದೆ? (ಬಿಸಿ ಯೀಸ್ಟ್ ಅನ್ನು ವೇಗಗೊಳಿಸುತ್ತದೆ; ಓವನ್ ಅದನ್ನು ಕೊಲ್ಲುತ್ತದೆ.)",
  "t3.idli":"ಕೇಳಿ: ಚಳಿಗಾಲದ ಕೋಣೆಗಿಂತ ಬೆಚ್ಚಗಿನ ಅಡುಗೆಮನೆಯಲ್ಲಿ ಇಡ್ಲಿ ಹಿಟ್ಟು ಹೆಚ್ಚು ಏಕೆ ಉಬ್ಬುತ್ತದೆ? (ಬೆಚ್ಚಗೆ ಸೂಕ್ಷ್ಮಜೀವಿಗಳು ವೇಗವಾಗಿರುತ್ತವೆ.)",
  "t3.biogas":"ಕೇಳಿ: ಚಳಿಗಾಲದಲ್ಲಿ ಜೈವಿಕ ಅನಿಲ ಘಟಕಗಳು ಕಡಿಮೆ ಅನಿಲ ಏಕೆ ಕೊಡುತ್ತವೆ? (ರಾಡಿ ತಣ್ಣಗಿದ್ದರೆ ಸೂಕ್ಷ್ಮಜೀವಿಗಳು ನಿಧಾನವಾಗುತ್ತವೆ.)",
  "t3.hot":"ಸುಮಾರು 50 °C ಮೇಲೆ ಸೂಕ್ಷ್ಮಜೀವಿಗಳು ಸಾಯುತ್ತವೆ, ಮುಂದೆ ಏನೂ ಆಗುವುದಿಲ್ಲ: ಅದಕ್ಕೇ ಹಾಲು ಕಾಯಿಸುತ್ತೇವೆ, ಓವನ್ ಯೀಸ್ಟ್ ಅನ್ನು ನಿಲ್ಲಿಸುತ್ತದೆ.",
  "t3.cold":"5 °C ಅಥವಾ ಕಡಿಮೆಯಲ್ಲಿ ಸೂಕ್ಷ್ಮಜೀವಿಗಳು ಬಹುತೇಕ ನಿದ್ರಿಸುತ್ತವೆ, ಹುದುಗುವಿಕೆ ಬಹುತೇಕ ನಿಲ್ಲುತ್ತದೆ: ಅದಕ್ಕೇ ಫ್ರಿಜ್‌ನಲ್ಲಿ ಮೊಸರು, ಹಿಟ್ಟು ಹೆಚ್ಚು ಹುಳಿಯಾಗುವುದಿಲ್ಲ.",
  "t4.curd":"ಮೊಸರು, ಮಜ್ಜಿಗೆ ಉಪಯುಕ್ತ ಲ್ಯಾಕ್ಟಿಕ್ ಆಮ್ಲ ಬ್ಯಾಕ್ಟೀರಿಯಾದಿಂದ ತಯಾರಾಗುತ್ತವೆ. ಆಮ್ಲ ಅನೇಕ ಹಾನಿಕಾರಕ ರೋಗಾಣುಗಳು ಬೆಳೆಯದಂತೆಯೂ ತಡೆಯುತ್ತದೆ.",
  "t4.bread":"ಬೇಕರಿಯಲ್ಲಿ ಯೀಸ್ಟ್ ಬಳಸುತ್ತಾರೆ; ಅದು ಮಾಡುವ ಸ್ವಲ್ಪ ಆಲ್ಕೋಹಾಲ್ ಓವನ್‌ನಲ್ಲಿ ಆವಿಯಾಗುತ್ತದೆ. ಬ್ರೆಡ್ ತುಂಡಿನ ರಂಧ್ರಗಳು CO₂ ಗುಳ್ಳೆಗಳಿದ್ದ ಜಾಗಗಳೇ.",
  "t4.idli":"ಇಡ್ಲಿ, ದೋಸೆ ಹಿಟ್ಟನ್ನು ಅಕ್ಕಿ ಮತ್ತು ಉದ್ದಿನ ಬೇಳೆಯ ಮೇಲೆ ಮೊದಲೇ ಇದ್ದ ಬ್ಯಾಕ್ಟೀರಿಯಾ ಮತ್ತು ಕಾಡು ಯೀಸ್ಟ್ ಹುದುಗಿಸುತ್ತವೆ. ಹುದುಗುವಿಕೆ ಆಹಾರವನ್ನು ಸುಲಭವಾಗಿ ಜೀರ್ಣವಾಗುವಂತೆಯೂ ಮಾಡುತ್ತದೆ.",
  "t4.biogas":"ಜೈವಿಕ ಅನಿಲ ಘಟಕ ಸಗಣಿ ಮತ್ತು ಅಡುಗೆಮನೆ ತ್ಯಾಜ್ಯವನ್ನು ಅಡುಗೆ ಅನಿಲವಾಗಿ ಬದಲಿಸುತ್ತದೆ; ಉಳಿದ ರಾಡಿ ಹೊಲಗಳಿಗೆ ಒಳ್ಳೆಯ ಗೊಬ್ಬರ.",
  "q1":"ಫಲಕದಲ್ಲಿ: {s} g ಸಕ್ಕರೆ, {T} °C, {t} ಗಂಟೆ. ಅತ್ಯುತ್ತಮ ಸ್ಥಿತಿಯಲ್ಲಿ ಈ ಸೂಕ್ಷ್ಮಜೀವಿಗಳು ಗಂಟೆಗೆ k₀ = {k0} ದರದಲ್ಲಿ ಸಕ್ಕರೆ ಬಳಸುತ್ತವೆ. ಎಷ್ಟು ಸಕ್ಕರೆ ಬಳಕೆಯಾಗುತ್ತದೆ, ಎಷ್ಟು {pr} ಉಂಟಾಗುತ್ತದೆ?",
  "pr.acid":"ಲ್ಯಾಕ್ಟಿಕ್ ಆಮ್ಲ","pr.co2":"ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್","pr.bio":"ಜೈವಿಕ ಅನಿಲ",
  "s1u":"ಬಳಸಿದ ಸಕ್ಕರೆ = {s} × {f} = {u} g",
  "s1.acid":"ಲ್ಯಾಕ್ಟಿಕ್ ಆಮ್ಲ ≈ ಬಳಸಿದ ಸಕ್ಕರೆಯಷ್ಟೇ ದ್ರವ್ಯರಾಶಿ = {P} g","s1.co2":"CO₂ = {u} ÷ 180 × 2 × 24 = {P} L","s1.bio":"ಜೈವಿಕ ಅನಿಲ = {u} ÷ 180 × 6 × 24 = {P} L",
  "a1.acid":"{u} g ಸಕ್ಕರೆ ಬಳಕೆ, ಸುಮಾರು {P} g ಲ್ಯಾಕ್ಟಿಕ್ ಆಮ್ಲ","a1.co2":"{u} g ಸಕ್ಕರೆ ಬಳಕೆ, ಸುಮಾರು {P} L CO₂","a1.bio":"{u} g ಸಕ್ಕರೆ ಬಳಕೆ, ಸುಮಾರು {P} L ಜೈವಿಕ ಅನಿಲ",
  "q2":"ಯೀಸ್ಟ್ {m} g ಗ್ಲೂಕೋಸ್ ಅನ್ನು ಪೂರ್ಣವಾಗಿ ಹುದುಗಿಸುತ್ತದೆ: C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂. ಕೋಣೆಯ ತಾಪಮಾನದಲ್ಲಿ ಎಷ್ಟು ಲೀಟರ್ CO₂ ಉಂಟಾಗುತ್ತದೆ? (ಗ್ಲೂಕೋಸ್: ಮೋಲ್‌ಗೆ 180 g; 1 ಮೋಲ್ ಅನಿಲ ≈ 24 L)",
  "s2a":"ಸಕ್ಕರೆಯ ಮೋಲ್‌ಗಳು = {m} ÷ 180 = {n}",
  "aL":"ಸುಮಾರು {V} L ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್",
  "q3":"ಒಂದು ಚಮಚ ಹಳೆಯ ಮೊಸರು ಉಗುರುಬೆಚ್ಚಗಿನ ಹಾಲಿಗೆ {N} ಲ್ಯಾಕ್ಟಿಕ್ ಆಮ್ಲ ಬ್ಯಾಕ್ಟೀರಿಯಾ ಸೇರಿಸುತ್ತದೆ. ಅವು ಪ್ರತಿ 30 ನಿಮಿಷಕ್ಕೆ ದ್ವಿಗುಣಗೊಳ್ಳುತ್ತವೆ. {h} ಗಂಟೆಯ ನಂತರ ಎಷ್ಟು?",
  "s3a":"{h} ಗಂಟೆ = {n} ಬಾರಿ ದ್ವಿಗುಣ",
  "a3":"ಸುಮಾರು {N} ಬ್ಯಾಕ್ಟೀರಿಯಾ",
  "q4":"ಒಂದು ಜೈವಿಕ ಅನಿಲ ಘಟಕ {m} g ಸಕ್ಕರೆಗೆ ಸಮನಾದ ತ್ಯಾಜ್ಯವನ್ನು ಜೀರ್ಣಿಸುತ್ತದೆ: C₆H₁₂O₆ → 3CH₄ + 3CO₂. ಎಷ್ಟು ಲೀಟರ್ ಮೀಥೇನ್ ಉಂಟಾಗುತ್ತದೆ? (1 ಮೋಲ್ ಅನಿಲ ≈ 24 L)",
  "a4":"ಸುಮಾರು {V} L ಮೀಥೇನ್",
  "und.milk":"{L} L ಹಾಲು → ಸುಮಾರು {s} g ಹಾಲಿನ ಸಕ್ಕರೆ"
 }
},
kw:{
  en:{law:["fermentation","ferment","useful microbe","microorganism","microbes"],
    ex:{curd:["curd","yogurt","yoghurt","dahi"],bread:["bread","dough","yeast"],idli:["idli","dosa","batter"],biogas:["biogas","gobar","kitchen waste","cow dung","digester"]},
    param:{s:["sugar"],T:["temperature"],t:["time"]},
    fb:["useful microbe","microbes","microorganism","idli","dosa","batter","digester","kitchen waste"],
    tempw:["°","degree","deg","celsius"],gramw:["gram"],hourw:["hour","hr"],dayw:["day"],minw:["min"]},
  es:{law:["fermentación","fermentar","microbios útiles","microorganismo","microbios"],
    ex:{curd:["yogur","cuajada"],bread:[" pan ","masa de pan","levadura"],idli:["idli","dosa","masa fermentada"],biogas:["biogás","biodigestor","estiércol","residuos de cocina"]},
    param:{s:["azúcar"],T:["temperatura"],t:["tiempo"]},
    fb:["microbios útiles","microorganismo","idli","dosa","biodigestor"],
    tempw:["°","grado"],gramw:["gramo"],hourw:["hora"],dayw:["día","dia"],minw:["minuto"]},
  hi:{law:["किण्वन","उपयोगी सूक्ष्मजीव","सूक्ष्मजीव"],
    ex:{curd:["दही","जामन"],bread:["ब्रेड","खमीर","यीस्ट","डबलरोटी"],idli:["इडली","डोसा","घोल"],biogas:["बायोगैस","गोबर गैस","गोबर"]},
    param:{s:["शर्करा","चीनी"],T:["तापमान"],t:["समय"]},
    fb:["सूक्ष्मजीव","इडली","डोसा"],
    tempw:["डिग्री","सेल्सियस"],gramw:["ग्राम"],hourw:["घंट"],dayw:["दिन"],minw:["मिनट"]},
  te:{law:["కిణ్వ","సూక్ష్మజీవు","ఉపయోగకర సూక్ష్మజీవ"],
    ex:{curd:["పెరుగు","తోడు"],bread:["బ్రెడ్","ఈస్ట్"],idli:["ఇడ్లీ","దోసె","పిండి పులి"],biogas:["బయోగ్యాస్","గోబర్ గ్యాస్","పేడ","జీవ వాయు"]},
    param:{s:["చక్కెర"],T:["ఉష్ణోగ్రత"],t:["సమయం","కాలం"]},
    fb:["సూక్ష్మజీవు","ఇడ్లీ","దోసె"],
    tempw:["డిగ్రీ"],gramw:["గ్రాము","గ్రాం"],hourw:["గంట"],dayw:["రోజు","రోజుల"],minw:["నిమిష"]},
  ta:{law:["நொதித்தல்","நுண்ணுயிரி","பயனுள்ள நுண்ணுயிர்"],
    ex:{curd:["தயிர்","உறை ஊற்ற"],bread:["ரொட்டி","ஈஸ்ட்","பிரெட்"],idli:["இட்லி","தோசை","மாவு புளி"],biogas:["உயிர்வாயு","சாண எரிவாயு","கோபர் வாயு","சாணம்"]},
    param:{s:["சர்க்கரை"],T:["வெப்பநிலை"],t:["நேரம்"]},
    fb:["நுண்ணுயிரி","இட்லி","தோசை"],
    tempw:["டிகிரி","பாகை"],gramw:["கிராம்"],hourw:["மணி"],dayw:["நாள்","நாட்"],minw:["நிமிட"]},
  kn:{law:["ಹುದುಗುವಿಕೆ","ಸೂಕ್ಷ್ಮಜೀವಿ","ಉಪಯುಕ್ತ ಸೂಕ್ಷ್ಮಜೀವಿ"],
    ex:{curd:["ಮೊಸರು","ಹೆಪ್ಪು"],bread:["ಬ್ರೆಡ್","ಯೀಸ್ಟ್"],idli:["ಇಡ್ಲಿ","ದೋಸೆ","ಹಿಟ್ಟು ಹುದುಗ"],biogas:["ಜೈವಿಕ ಅನಿಲ","ಗೋಬರ್ ಗ್ಯಾಸ್","ಸಗಣಿ","ಬಯೋಗ್ಯಾಸ್"]},
    param:{s:["ಸಕ್ಕರೆ"],T:["ತಾಪಮಾನ"],t:["ಸಮಯ"]},
    fb:["ಸೂಕ್ಷ್ಮಜೀವಿ","ಇಡ್ಲಿ","ದೋಸೆ"],
    tempw:["ಡಿಗ್ರಿ"],gramw:["ಗ್ರಾಂ"],hourw:["ಗಂಟೆ"],dayw:["ದಿನ"],minw:["ನಿಮಿಷ"]}
}
});
})(window.TB);
