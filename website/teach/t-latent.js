// Latent Heat — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='latent', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const ease=u=>u*u*(3-2*u);
// heating curve of 1 kg of water from −20 °C to 120 °C: [heat (kJ), T start, T end, plateau]
const curve=(k,L)=>[[42,-20,0,''],[k==='melt'?L:334,0,0,'melt'],[420,0,100,''],[k==='melt'?2260:L,100,100,'boil'],[40,100,120,'']];
TB.topic({
id:ID, subj:'phy', ord:8.6, short:"Q = m·L",
hint:["mass"],
route:[{re:'latent|q\\s*=\\s*m\\s*·?\\s*l\\b|\\d\\s*k?j\\s*/\\s*k?g(?![a-z])[\\s\\S]*(melt|boil|steam|evapor|condens)', kw:'lb', s:9}],   // latent-heat words beat Specific Heat's "°C + water"
formula:'Q = m · L',
params:{ m:{l:'p.m',u:'kg',min:0.001,max:50,step:0.001,kind:'mass'}, L:{l:'p.L',u:'kJ/kg',min:100,max:2600,step:1} },
examples:[   // k = the change of state shown on the board
  {id:'drink',set:{m:0.05,L:334},k:'melt'},
  {id:'sweat',set:{m:0.5,L:2400},k:'evap'},
  {id:'cooker',set:{m:0.01,L:2260},k:'cond'},
  {id:'pot',set:{m:0.2,L:2400},k:'evap'}
],
calc(p){ const Q=p.m*p.L; return {Q,J:Q*1000,dTw:p.L/4.2,s:Q}; },
vals(p,r,ex){ return [[tx('v.Q'),fmt(r.Q)+' kJ'],[tx('v.J'),fmt(r.J)+' J'],[tx('v.w'),fmt(r.dTw)+' °C'],[tx('v.t'),fmt(r.s)+' s']]; },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const m=fmt(p.m), L=fmt(p.L), Q=fmt(r.Q), out=[], S=(k,v)=>tx('sw.'+k,v), v={m,L,Q,dTw:fmt(r.dTw)};
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const ok=['drink','sweat','cooker','pot'].includes(ex.id);
  if(ok) out.push(S(ex.id,v));
  out.push(S('idea'));
  out.push(S(ex.k==="cond"?'eachOut':'eachIn',v));
  if(ok) out.push(S(ex.id+'2',v));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const o={m:fmt(p.m),L:fmt(p.L),Q:fmt(r.Q),dT:fmt(r.dTw),s:fmt(r.s)};
  return [tx('t1',o),tx('t2',o),tx('t3.'+ex.id),tx('t4.'+ex.id,o)]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, done=t>=999, e=done?1:ease(clamp((t%7)/5,0,1));
  sky(c,W,H);
  if(id==='drink'){
    c.fillStyle='#8d6e63'; c.fillRect(0,470,470,70); c.fillStyle='#6d4c41'; c.fillRect(0,470,470,8);
    c.fillStyle='#ffd54f'; c.globalAlpha=0.85; c.beginPath(); c.moveTo(166,262); c.lineTo(304,262); c.lineTo(292,466); c.lineTo(178,466); c.closePath(); c.fill(); c.globalAlpha=1;
    const n=clamp(Math.round(p.m/0.01),1,6);
    for(let i=0;i<n;i++){ const s=36*(1-0.6*e)+6, x=196+(i%3)*44-s/2+18, y=268+Math.floor(i/3)*40+(done?0:3*Math.sin(t*2+i));
      c.fillStyle='rgba(230,247,255,0.92)'; rr(c,x,y,s,s,5); c.fill(); c.strokeStyle='#81d4fa'; c.lineWidth=2; c.stroke(); }
    c.strokeStyle='#b0bec5'; c.lineWidth=4; c.beginPath(); c.moveTo(158,226); c.lineTo(178,468); c.lineTo(292,468); c.lineTo(312,226); c.stroke();
    for(let k=0;k<4;k++){ const ph=((done?0.3:t*0.4)+k/4)%1; c.fillStyle='rgba(129,212,250,0.8)'; c.beginPath(); c.arc(314-4*ph,300+130*ph+k*8,4,0,7); c.fill(); }
    label(c,tx('c.ice')+' '+fmt(p.m)+' kg',235,196,THEME.ink,16); label(c,'0 °C',370,300,THEME.vel,16);
  } else if(id==='sweat'){
    c.fillStyle='#fdd835'; c.beginPath(); c.arc(70,160,34,0,7); c.fill();
    c.fillStyle='#c0583a'; c.fillRect(0,460,470,80); c.fillStyle='#fff'; c.fillRect(0,486,470,3); c.fillRect(0,516,470,3);
    const sh=done?0:t*90%60; c.strokeStyle='rgba(255,255,255,0.5)'; c.lineWidth=3; for(let k=0;k<5;k++){ c.beginPath(); c.moveTo(360+k*20-sh,240+k*40); c.lineTo(420+k*20-sh,240+k*40); c.stroke(); }
    person(c,230,460,2.3,'#1e88e5','push');
    for(let k=0;k<7;k++){ const ph=((done?0.5:t*0.5)+k/7)%1, x=205+(k%4)*22+10*Math.sin(ph*6+k), y=370-(k%3)*40-130*ph;
      c.strokeStyle=THEME.vel; c.globalAlpha=1-ph; c.lineWidth=3; c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+8,y-10,x,y-20); c.stroke(); c.globalAlpha=1; }
    label(c,tx('c.vap'),300,170,THEME.vel,16); label(c,tx('c.sweat')+' '+fmt(p.m)+' kg',235,500,THEME.ink,16);
  } else if(id==='cooker'){
    c.fillStyle='#795548'; c.fillRect(0,470,470,70);
    c.fillStyle='#37474f'; rr(c,70,440,330,30,6); c.fill();
    for(let k=0;k<6;k++){ const fl=done?1:0.7+0.3*Math.sin(t*14+k*1.9); c.fillStyle='#42a5f5'; c.beginPath(); c.moveTo(150+k*30,440); c.lineTo(160+k*30,440-18*fl); c.lineTo(170+k*30,440); c.fill(); }
    c.fillStyle='#b0bec5'; rr(c,120,318,220,118,18); c.fill(); c.fillStyle='#90a4ae'; c.fillRect(120,360,220,6);
    c.fillStyle='#78909c'; rr(c,108,298,244,26,10); c.fill(); c.fillStyle='#212121'; rr(c,340,302,120,16,6); c.fill();
    c.fillStyle='#455a64'; rr(c,222,266,18,34,4); c.fill();
    for(let k=0;k<7;k++){ const ph=((done?0.4:t*0.7)+k/7)%1; c.fillStyle='rgba(236,239,241,'+(0.85*(1-ph))+')'; c.beginPath(); c.arc(231+40*ph*Math.sin(k),258-150*ph,6+18*ph,0,7); c.fill(); }
    label(c,'⚠️ '+tx('c.burn'),340,200,THEME.fric,17); label(c,tx('c.steam')+' '+fmt(p.m)+' kg · 100 °C',236,500,THEME.ink,16);
  } else {
    c.fillStyle='#a1887f'; c.fillRect(0,470,470,70);
    c.strokeStyle='#5d4037'; c.lineWidth=6; c.beginPath(); c.moveTo(150,470); c.lineTo(180,420); c.moveTo(310,470); c.lineTo(280,420); c.moveTo(160,440); c.lineTo(300,440); c.stroke();
    const g=c.createRadialGradient(200,320,20,230,350,120); g.addColorStop(0,'#d7875a'); g.addColorStop(1,'#8d4a26'); c.fillStyle=g;
    c.beginPath(); c.ellipse(230,350,108,90,0,0,7); c.fill(); c.fillStyle='#8d4a26'; rr(c,190,236,80,36,8); c.fill(); c.fillStyle='#5d2f17'; c.beginPath(); c.ellipse(230,238,44,10,0,0,7); c.fill();
    for(let k=0;k<9;k++){ c.fillStyle='rgba(129,212,250,0.85)'; c.beginPath(); c.arc(150+(k*37)%160,290+(k*53)%110,4,0,7); c.fill(); }
    for(let k=0;k<6;k++){ const ph=((done?0.5:t*0.45)+k/6)%1, x=140+k*34, y=300-110*ph; c.strokeStyle=THEME.vel; c.globalAlpha=1-ph; c.lineWidth=3; c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+8,y-10,x,y-20); c.stroke(); c.globalAlpha=1; }
    const sh=done?0:(t*80)%80; c.strokeStyle='rgba(255,255,255,0.6)'; c.lineWidth=3; for(let k=0;k<3;k++){ c.beginPath(); c.moveTo(20+sh+k*20,200+k*30); c.lineTo(70+sh+k*20,200+k*30); c.stroke(); }
    label(c,tx('c.cool'),230,350,THEME.vel,16); label(c,tx('c.evap')+' '+fmt(p.m)+' kg',235,500,THEME.ink,16);
  }
  // temperature–time (heat added) graph of water, the board's change of state highlighted
  const k=ex.k==='melt'?'melt':'boil', seg=curve(ex.k,p.L), Et=seg.reduce((a,s)=>a+s[0],0);
  const gx=510, gy=430, gw=410, gh=290, X=E=>gx+gw*E/Et, Y=T=>gy-gh*(T+30)/160;
  c.fillStyle=THEME.panel; rr(c,gx-50,gy-gh-40,gw+70,gh+110,12); c.fill();
  c.strokeStyle=THEME.grid; c.lineWidth=1; [0,100].forEach(T=>{ c.beginPath(); c.moveTo(gx,Y(T)); c.lineTo(gx+gw,Y(T)); c.stroke(); });
  c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gy-gh); c.lineTo(gx,gy); c.lineTo(gx+gw,gy); c.stroke();
  c.fillStyle=THEME.muted; c.font='700 13px '+CF; c.textAlign='right'; c.textBaseline='middle'; [-20,0,100].forEach(T=>c.fillText(T+' °C',gx-6,Y(T)));
  let E0=0; const En=e*Et; let dot=null;
  seg.forEach(([dE,T0,T1,pl])=>{ const hi=pl===k; c.strokeStyle=hi?THEME.gold:THEME.vel; c.lineWidth=hi?7:4; c.beginPath(); c.moveTo(X(E0),Y(T0)); c.lineTo(X(E0+dE),Y(T1)); c.stroke();
    if(!dot&&En<=E0+dE){ const f=dE?clamp((En-E0)/dE,0,1):1; dot=[X(E0)+f*(X(E0+dE)-X(E0)),Y(T0+f*(T1-T0))]; }
    if(pl) label(c,tx(pl==='melt'?'c.melt':'c.boil'),Math.max(X(E0+dE/2),gx+44),Y(T0)+(pl==='melt'?22:-20),hi?THEME.gold:THEME.muted,13);
    if(hi){ const lx=pl==='melt'?gx+gw*0.7:X(E0+dE/2), ly=pl==='melt'?Y(45):Y(T0)-52;
      if(pl==='melt'){ c.strokeStyle=THEME.gold; c.lineWidth=1.5; c.setLineDash([4,4]); c.beginPath(); c.moveTo(lx-40,ly+12); c.lineTo(X(E0+dE/2),Y(T0)-6); c.stroke(); c.setLineDash([]); }
      label(c,'Q = m·L = '+fmt(r.Q)+' kJ',lx,ly,THEME.gold,16); }
    E0+=dE; });
  if(!dot) dot=[X(Et),Y(120)]; c.fillStyle=THEME.force; c.beginPath(); c.arc(dot[0],dot[1],8,0,7); c.fill();
  label(c,tx('c.T'),gx-40,gy-gh-20,THEME.ink,14,'left'); label(c,tx('c.E'),gx+gw/2,gy+30,THEME.ink,14);
  if(ex.k!=='melt') label(c,tx(ex.k==='cond'?'c.cond':'c.same'),gx+gw/2,gy+58,THEME.muted,13);
  readout(c,['Q = m × L','= '+fmt(p.m)+' kg × '+fmt(p.L)+' kJ/kg','= '+fmt(r.Q)+' kJ'],14,12);
},
problems(p,r,ex){
  const kq=ex.k==='melt'?'q1.melt':ex.k==='cond'?'q1.cond':'q1.evap';
  const cur={from:true,q:tx(kq,{m:fmt(p.m),L:fmt(p.L)}),steps:['Q = m × L',`Q = ${fmt(p.m)} × ${fmt(p.L)}`],ans:`Q = ${fmt(r.Q)} kJ (${fmt(r.J)} J)`};
  const m2=pick([0.2,0.5,1,2,5]);
  const q2={q:tx('q2',{m:m2}),steps:['Q = m × L',`Q = ${m2} × 334`],ans:`Q = ${fmt(m2*334)} kJ`};
  const m3=pick([0.5,2,4]), L3=pick([850,1380,2260]), Q3=m3*L3;
  const q3={q:tx('q3',{Q:fmt(Q3),m:m3}),steps:['L = Q ÷ m',`L = ${fmt(Q3)} ÷ ${m3}`],ans:`L = ${L3} kJ/kg`};
  const P4=pick([1,2]), t4=pick([226,452,1130]), Q4=P4*t4;
  const q4={q:tx('q4',{P:P4,t:t4}),steps:[tx('s4'),`Q = ${P4} × ${t4} = ${Q4} kJ`,`m = Q ÷ L = ${Q4} ÷ 2260`],ans:`m = ${fmt(Q4/2260)} kg`};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){
  const K=x.KW; let Lv=null;
  const lm=/(\d+(?:\.\d+)?)\s*(k?)j\s*\/\s*(k?)g(?![a-z])/.exec(q);
  if(lm){ Lv=+lm[1]*(lm[2]?1:0.001)*(lm[3]?1:1000); nums.filter(n=>n.v===+lm[1]&&!n.kind).forEach(n=>n.kind='used'); }
  else { const le=/(?:^|[^a-z])l\s*=\s*(\d+(?:\.\d+)?)/.exec(q); if(le){ Lv=+le[1]; nums.filter(n=>n.v===Lv&&!n.kind).forEach(n=>n.kind='used'); } }
  if(Lv!=null) setP('L',Lv);
  else if(x.has(q,K.fus||[])) setP('L',334,tx('und.fus'));
  else if(x.has(q,K.vap||[])) setP('L',2260,tx('und.vap'));
  const ms=x.byKind('mass'), vs=x.byKind('volume');
  if(ms[0]) setP('m',ms[0].v*ms[0].f);
  else if(vs[0]){ const kg=vs[0].v*vs[0].f/1000; setP('m',kg,tx('und.mL',{v:fmt(vs[0].v*vs[0].f),m:fmt(kg)})); }
},
tests:[
  ["en","a 50 g ice cube melting in a cold drink, latent heat 334 kJ/kg","drink",{"m":0.05,"L":334}],
  ["en","a runner loses 0.5 kg of sweat by evaporation, L = 2400 kJ/kg","sweat",{"m":0.5,"L":2400}],
  ["en","pressure cooker steam burn: 10 g of steam condenses on a hand","cooker",{"m":0.01,"L":2260}],
  ["en","a clay pot (matka) loses 200 mL of water by evaporation in a day","pot",{"m":0.2,"L":2400}],
  ["en","latent heat to melt 2 kg of ice at 0 °C","drink",{"m":2,"L":334}],
  ["es","un cubito de hielo de 50 g se derrite en una bebida fría, calor latente 334 kJ/kg","drink",{"m":0.05,"L":334}],
  ["es","olla a presión: 10 g de vapor se condensan en la mano","cooker",{"m":0.01,"L":2260}],
  ["hi","ठंडे पेय में 50 g का बर्फ का टुकड़ा पिघलता है, गुप्त ऊष्मा 334 kJ/kg","drink",{"m":0.05,"L":334}],
  ["hi","मिट्टी का मटका एक दिन में वाष्पन से 200 मिलीलीटर पानी खोता है","pot",{"m":0.2,"L":2400}],
  ["te","ప్రెషర్ కుక్కర్ ఆవిరి 10 g చేతిపై పడి నీరుగా మారుతుంది, గుప్తోష్ణం","cooker",{"m":0.01,"L":2260}],
  ["te","పరుగెత్తే వ్యక్తి చెమట 0.5 కిలోలు ఆవిరైపోతుంది","sweat",{"m":0.5,"L":2400}],
  ["ta","ஓட்டப்பந்தய வீரரின் 0.5 கிலோ வியர்வை ஆவியாகிறது, உள்ளுறை வெப்பம்","sweat",{"m":0.5,"L":2400}],
  ["ta","மண்பானை ஒரு நாளில் 200 மி.லி நீரை ஆவியாக்கி இழக்கிறது","pot",{"m":0.2,"L":2400}],
  ["kn","ತಂಪು ಪಾನೀಯದಲ್ಲಿ 50 g ಐಸ್ ತುಂಡು ಕರಗುತ್ತದೆ, ಗುಪ್ತೋಷ್ಣ 334 kJ/kg","drink",{"m":0.05,"L":334}],
  ["kn","ಪ್ರೆಶರ್ ಕುಕ್ಕರ್ ಹಬೆ 10 g ಕೈ ಮೇಲೆ ಬಿದ್ದು ನೀರಾಗುತ್ತದೆ","cooker",{"m":0.01,"L":2260}]
],
i18n:{
 en:{
  "sw.drink":"{m} kg (kilograms) of ice melts in a drink. It stays at 0 °C while it melts.","sw.sweat":"{m} kg (kilograms) of sweat dries off a runner's skin: it evaporates, turning into invisible water vapour.","sw.cooker":"{m} kg (kilograms) of steam at 100 °C from a pressure cooker turns back into water on someone's skin.","sw.pot":"{m} kg (kilograms) of water seeps through a clay pot and evaporates from the outside.","sw.idea":"To change state (solid → liquid → gas) a substance needs extra heat, called <b>latent heat</b>, even though its temperature does not change. Going back (gas → liquid) gives that heat out again.","sw.eachOut":"Each kg gives out {L} kJ (kilojoules, units of heat energy). Heat = mass × {L}: {m} × {L} = <b>{Q} kJ</b>.","sw.eachIn":"Each kg needs {L} kJ (kilojoules, units of heat energy). Heat = mass × {L}: {m} × {L} = <b>{Q} kJ</b>.","sw.drink2":"The ice takes that heat from the drink, so the drink gets cold. The same heat would warm that much ice-cold water by {dTw} °C.","sw.sweat2":"The sweat takes that heat from your body, which is how sweating cools you. Drink water to replace it.","sw.cooker2":"The steam gives all that heat to the skin, so steam burns worse than boiling water. Keep away from the whistle and let the cooker cool first.","sw.pot2":"That heat is taken from the water inside, so it stays cool with no electricity.","sw.try":"Try it: move the mass slider and watch \"Q = m·L\" on the flat part of the graph grow.",
  "name":"Latent Heat",
  "fsub":"Q = heat (kJ) · m = mass that changes state (kg) · L = specific latent heat (kJ/kg)",
  "idea":"When a substance melts, boils or evaporates, it takes in heat without getting hotter; when it freezes or condenses, it gives that heat back. The heat per kilogram is the specific latent heat L: 334 kJ/kg to melt ice, about 2260 kJ/kg to boil water.",
  "p.m":"mass m","p.L":"specific latent heat L",
  "ex.drink":"🧊 Ice melting in a drink","ex.sweat":"🏃 Sweat cooling a runner","ex.cooker":"♨️ Pressure cooker steam burn","ex.pot":"🏺 Clay pot cooling water",
  "v.Q":"heat Q = m·L","v.J":"heat in joules","v.w":"same heat into the same mass of liquid water: ΔT","v.t":"time with a 1 kW heater",
  "t1":"Q = m × L = {m} kg × {L} kJ/kg = {Q} kJ.",
  "t2":"While the state changes, the temperature stays flat on the graph: the {Q} kJ go into pulling particles apart (or come out as they join), not into making them faster.",
  "t3.drink":"Ask: why does one ice cube cool a drink much more than the same mass of ice-cold water?",
  "t3.sweat":"Ask: why do we feel colder in wet clothes in a breeze, even on a warm day?",
  "t3.cooker":"Ask: why does steam at 100 °C burn worse than boiling water at 100 °C?",
  "t3.pot":"Ask: why does a clay pot cool water better on a dry, windy day than on a humid one?",
  "t4.drink":"The same heat would warm that much liquid water by {dT} °C. That is why ice at 0 °C cools far better than water at 0 °C.",
  "t4.sweat":"Evaporating {m} kg of sweat takes {Q} kJ from the body. On hot days drink water often, because sweat must be replaced.",
  "t4.cooker":"When {m} kg of steam condenses on skin it gives out {Q} kJ before it even starts to cool. Keep hands and face away from the whistle, and let the cooker cool before opening it.",
  "t4.pot":"Water seeps through the clay and evaporates from the outside; the {Q} kJ it takes leave the water inside a few degrees cooler, with no electricity.",
  "q1.melt":"On the board: {m} kg of ice at 0 °C melts (L = {L} kJ/kg). How much heat does it take in?",
  "q1.evap":"On the board: {m} kg of water evaporates (L = {L} kJ/kg). How much heat does it carry away?",
  "q1.cond":"On the board: {m} kg of steam at 100 °C condenses on the skin (L = {L} kJ/kg). How much heat does it give out?",
  "q2":"How much heat is needed to melt {m} kg of ice at 0 °C? (L = 334 kJ/kg)",
  "q3":"It takes {Q} kJ to turn {m} kg of a liquid at its boiling point into vapour. What is its specific latent heat?",
  "q4":"A {P} kW kettle keeps water boiling for {t} s. How much water turns into steam? (L = 2260 kJ/kg)",
  "s4":"heat = power × time",
  "und.fus":"melting ice → L = 334 kJ/kg","und.vap":"boiling or steam → L = 2260 kJ/kg","und.mL":"{v} mL of water → m = {m} kg",
  "c.T":"temperature","c.E":"time (heat added) →","c.cond":"condensing gives the same heat out","c.melt":"melting","c.boil":"boiling","c.same":"evaporation also needs latent heat","c.ice":"ice","c.vap":"sweat → vapour","c.sweat":"sweat","c.burn":"steam burns!","c.steam":"steam","c.cool":"cool water","c.evap":"evaporates"
 },
 es:{
  "sw.drink":"{m} kg (kilogramos) de hielo se derriten en una bebida. Se quedan a 0 °C mientras se derriten.","sw.sweat":"{m} kg (kilogramos) de sudor se secan en la piel de un corredor: se evaporan y se convierten en vapor de agua invisible.","sw.cooker":"{m} kg (kilogramos) de vapor a 100 °C de una olla a presión vuelven a ser agua sobre la piel de alguien.","sw.pot":"{m} kg (kilogramos) de agua se filtran por una vasija de barro y se evaporan por fuera.","sw.idea":"Para cambiar de estado (sólido → líquido → gas) una sustancia necesita calor extra, llamado <b>calor latente</b>, aunque su temperatura no cambie. Al volver (gas → líquido) devuelve ese calor.","sw.eachOut":"Cada kg da {L} kJ (kilojulios, unidades de energía térmica). Calor = masa × {L}: {m} × {L} = <b>{Q} kJ</b>.","sw.eachIn":"Cada kg necesita {L} kJ (kilojulios, unidades de energía térmica). Calor = masa × {L}: {m} × {L} = <b>{Q} kJ</b>.","sw.drink2":"El hielo toma ese calor de la bebida, así que la bebida se enfría. El mismo calor calentaría esa cantidad de agua helada {dTw} °C.","sw.sweat2":"El sudor toma ese calor de tu cuerpo: así es como sudar te refresca. Bebe agua para reponerlo.","sw.cooker2":"El vapor da todo ese calor a la piel, por eso el vapor quema más que el agua hirviendo. Aléjate del silbato y deja que la olla se enfríe primero.","sw.pot2":"Ese calor se toma del agua de dentro, así que se mantiene fresca sin electricidad.","sw.try":"Pruébalo: mueve el control de la masa y mira cómo crece \"Q = m·L\" en la parte plana de la gráfica.",
  "name":"Calor latente",
  "fsub":"Q = calor (kJ) · m = masa que cambia de estado (kg) · L = calor latente específico (kJ/kg)",
  "idea":"Cuando una sustancia se funde, hierve o se evapora, absorbe calor sin calentarse; cuando se congela o se condensa, devuelve ese calor. El calor por kilogramo es el calor latente específico L: 334 kJ/kg para fundir hielo, unos 2260 kJ/kg para hervir agua.",
  "p.m":"masa m","p.L":"calor latente específico L",
  "ex.drink":"🧊 Hielo que se derrite en una bebida","ex.sweat":"🏃 El sudor enfría a un corredor","ex.cooker":"♨️ Quemadura con vapor de olla a presión","ex.pot":"🏺 Vasija de barro que enfría el agua",
  "v.Q":"calor Q = m·L","v.J":"calor en julios","v.w":"el mismo calor en la misma masa de agua líquida: ΔT","v.t":"tiempo con un calentador de 1 kW",
  "t1":"Q = m × L = {m} kg × {L} kJ/kg = {Q} kJ.",
  "t2":"Mientras cambia el estado, la temperatura queda plana en la gráfica: los {Q} kJ sirven para separar las partículas (o salen cuando se unen), no para hacerlas más rápidas.",
  "t3.drink":"Pregunta: ¿por qué un cubito de hielo enfría una bebida mucho más que la misma masa de agua helada?",
  "t3.sweat":"Pregunta: ¿por qué sentimos más frío con la ropa mojada y viento, aunque el día sea templado?",
  "t3.cooker":"Pregunta: ¿por qué el vapor a 100 °C quema más que el agua hirviendo a 100 °C?",
  "t3.pot":"Pregunta: ¿por qué una vasija de barro enfría mejor el agua en un día seco y con viento que en uno húmedo?",
  "t4.drink":"El mismo calor calentaría esa masa de agua líquida en {dT} °C. Por eso el hielo a 0 °C enfría mucho más que el agua a 0 °C.",
  "t4.sweat":"Evaporar {m} kg de sudor le quita {Q} kJ al cuerpo. En días de calor bebe agua a menudo, porque hay que reponer el sudor.",
  "t4.cooker":"Cuando {m} kg de vapor se condensan en la piel, ceden {Q} kJ antes de empezar a enfriarse. Aleja manos y cara de la válvula y deja enfriar la olla antes de abrirla.",
  "t4.pot":"El agua atraviesa el barro y se evapora por fuera; los {Q} kJ que se lleva dejan el agua de dentro unos grados más fría, sin electricidad.",
  "q1.melt":"En la pizarra: {m} kg de hielo a 0 °C se funden (L = {L} kJ/kg). ¿Cuánto calor absorben?",
  "q1.evap":"En la pizarra: {m} kg de agua se evaporan (L = {L} kJ/kg). ¿Cuánto calor se llevan?",
  "q1.cond":"En la pizarra: {m} kg de vapor a 100 °C se condensan en la piel (L = {L} kJ/kg). ¿Cuánto calor ceden?",
  "q2":"¿Cuánto calor hace falta para fundir {m} kg de hielo a 0 °C? (L = 334 kJ/kg)",
  "q3":"Se necesitan {Q} kJ para convertir en vapor {m} kg de un líquido en su punto de ebullición. ¿Cuál es su calor latente específico?",
  "q4":"Un hervidor de {P} kW mantiene el agua hirviendo durante {t} s. ¿Cuánta agua se convierte en vapor? (L = 2260 kJ/kg)",
  "s4":"calor = potencia × tiempo",
  "und.fus":"hielo que se funde → L = 334 kJ/kg","und.vap":"ebullición o vapor → L = 2260 kJ/kg","und.mL":"{v} mL de agua → m = {m} kg",
  "c.T":"temperatura","c.E":"tiempo (calor añadido) →","c.cond":"al condensarse cede el mismo calor","c.melt":"fusión","c.boil":"ebullición","c.same":"evaporar también necesita calor latente","c.ice":"hielo","c.vap":"sudor → vapor","c.sweat":"sudor","c.burn":"¡el vapor quema!","c.steam":"vapor","c.cool":"agua fresca","c.evap":"se evapora"
 },
 hi:{
  "sw.drink":"{m} kg (किलोग्राम) बर्फ़ एक पेय में पिघलती है। पिघलते समय वह 0 °C पर ही रहती है।","sw.sweat":"{m} kg (किलोग्राम) पसीना एक धावक की त्वचा से सूखता है: वह वाष्पित होकर अदृश्य जलवाष्प बन जाता है।","sw.cooker":"प्रेशर कुकर की 100 °C की {m} kg (किलोग्राम) भाप किसी की त्वचा पर वापस पानी बन जाती है।","sw.pot":"{m} kg (किलोग्राम) पानी मिट्टी के घड़े से रिसकर बाहर से वाष्पित होता है।","sw.idea":"अवस्था बदलने (ठोस → द्रव → गैस) के लिए पदार्थ को अतिरिक्त ऊष्मा चाहिए, जिसे <b>गुप्त ऊष्मा</b> कहते हैं, भले ही उसका ताप न बदले। वापस जाने (गैस → द्रव) पर वह ऊष्मा फिर बाहर आती है।","sw.eachOut":"हर kg {L} kJ (किलोजूल, ऊष्मा ऊर्जा की इकाई) देता है। ऊष्मा = द्रव्यमान × {L}: {m} × {L} = <b>{Q} kJ</b>।","sw.eachIn":"हर kg को {L} kJ (किलोजूल, ऊष्मा ऊर्जा की इकाई) चाहिए। ऊष्मा = द्रव्यमान × {L}: {m} × {L} = <b>{Q} kJ</b>।","sw.drink2":"बर्फ़ यह ऊष्मा पेय से लेती है, इसलिए पेय ठंडा हो जाता है। यही ऊष्मा उतने ही बर्फ़ीले पानी को {dTw} °C गरम कर देती।","sw.sweat2":"पसीना यह ऊष्मा आपके शरीर से लेता है, इसी तरह पसीना आपको ठंडा करता है। उसकी कमी पूरी करने के लिए पानी पीजिए।","sw.cooker2":"भाप यह सारी ऊष्मा त्वचा को देती है, इसलिए भाप उबलते पानी से ज़्यादा जलाती है। सीटी से दूर रहिए और पहले कुकर को ठंडा होने दीजिए।","sw.pot2":"यह ऊष्मा अंदर के पानी से ली जाती है, इसलिए वह बिना बिजली के ठंडा रहता है।","sw.try":"करके देखिए: द्रव्यमान का स्लाइडर खिसकाइए और ग्राफ़ के सपाट हिस्से पर \"Q = m·L\" को बढ़ते देखिए।",
  "name":"गुप्त ऊष्मा",
  "fsub":"Q = ऊष्मा (kJ) · m = अवस्था बदलने वाला द्रव्यमान (kg) · L = विशिष्ट गुप्त ऊष्मा (kJ/kg)",
  "idea":"जब कोई पदार्थ पिघलता, उबलता या वाष्पित होता है, तो वह गरम हुए बिना ऊष्मा लेता है; जमने या संघनित होने पर वही ऊष्मा लौटा देता है। प्रति किलोग्राम यह ऊष्मा विशिष्ट गुप्त ऊष्मा L है: बर्फ पिघलाने के लिए 334 kJ/kg, पानी उबालने के लिए लगभग 2260 kJ/kg।",
  "p.m":"द्रव्यमान m","p.L":"विशिष्ट गुप्त ऊष्मा L",
  "ex.drink":"🧊 पेय में पिघलती बर्फ","ex.sweat":"🏃 पसीने से धावक को ठंडक","ex.cooker":"♨️ प्रेशर कुकर की भाप से जलना","ex.pot":"🏺 मटके में ठंडा पानी",
  "v.Q":"ऊष्मा Q = m·L","v.J":"जूल में ऊष्मा","v.w":"उतने ही द्रव्यमान के द्रव पानी में वही ऊष्मा: ΔT","v.t":"1 kW हीटर से लगने वाला समय",
  "t1":"Q = m × L = {m} kg × {L} kJ/kg = {Q} kJ।",
  "t2":"अवस्था बदलते समय ग्राफ़ पर ताप सपाट रहता है: ये {Q} kJ कणों को अलग करने में लगते हैं (या जुड़ते समय बाहर आते हैं), उन्हें तेज़ करने में नहीं।",
  "t3.drink":"पूछिए: बर्फ का एक टुकड़ा उतने ही द्रव्यमान के बर्फ़ीले ठंडे पानी से पेय को कहीं ज़्यादा ठंडा क्यों करता है?",
  "t3.sweat":"पूछिए: गीले कपड़ों में हवा चलने पर गरम दिन में भी ठंड क्यों लगती है?",
  "t3.cooker":"पूछिए: 100 °C की भाप 100 °C के उबलते पानी से ज़्यादा क्यों जलाती है?",
  "t3.pot":"पूछिए: सूखे, हवादार दिन में मटका नमी वाले दिन से ज़्यादा ठंडा पानी क्यों देता है?",
  "t4.drink":"वही ऊष्मा उतने द्रव पानी को {dT} °C गरम कर देती। इसीलिए 0 °C की बर्फ 0 °C के पानी से कहीं बेहतर ठंडा करती है।",
  "t4.sweat":"{m} kg पसीने के वाष्पन में शरीर से {Q} kJ ऊष्मा निकलती है। गरम दिनों में बार-बार पानी पिएँ, क्योंकि पसीने की कमी पूरी करनी होती है।",
  "t4.cooker":"{m} kg भाप त्वचा पर संघनित होकर ठंडा होने से पहले ही {Q} kJ दे देती है। सीटी से हाथ और चेहरा दूर रखें, और कुकर ठंडा होने पर ही खोलें।",
  "t4.pot":"पानी मिट्टी से रिसकर बाहर वाष्पित होता है; वह जो {Q} kJ ले जाता है, उससे अंदर का पानी बिना बिजली के कुछ डिग्री ठंडा हो जाता है।",
  "q1.melt":"बोर्ड पर: 0 °C की {m} kg बर्फ पिघलती है (L = {L} kJ/kg)। वह कितनी ऊष्मा लेती है?",
  "q1.evap":"बोर्ड पर: {m} kg पानी वाष्पित होता है (L = {L} kJ/kg)। वह कितनी ऊष्मा ले जाता है?",
  "q1.cond":"बोर्ड पर: 100 °C की {m} kg भाप त्वचा पर संघनित होती है (L = {L} kJ/kg)। वह कितनी ऊष्मा देती है?",
  "q2":"0 °C की {m} kg बर्फ पिघलाने के लिए कितनी ऊष्मा चाहिए? (L = 334 kJ/kg)",
  "q3":"क्वथनांक पर {m} kg द्रव को वाष्प बनाने में {Q} kJ लगते हैं। उसकी विशिष्ट गुप्त ऊष्मा कितनी है?",
  "q4":"{P} kW की केतली पानी को {t} s तक उबालती रहती है। कितना पानी भाप बनता है? (L = 2260 kJ/kg)",
  "s4":"ऊष्मा = शक्ति × समय",
  "und.fus":"बर्फ का पिघलना → L = 334 kJ/kg","und.vap":"उबलना या भाप → L = 2260 kJ/kg","und.mL":"{v} mL पानी → m = {m} kg",
  "c.T":"ताप","c.E":"समय (दी गई ऊष्मा) →","c.cond":"संघनन में वही ऊष्मा बाहर आती है","c.melt":"पिघलना","c.boil":"उबलना","c.same":"वाष्पन में भी गुप्त ऊष्मा लगती है","c.ice":"बर्फ","c.vap":"पसीना → वाष्प","c.sweat":"पसीना","c.burn":"भाप जलाती है!","c.steam":"भाप","c.cool":"ठंडा पानी","c.evap":"वाष्पित"
 },
 te:{
  "sw.drink":"{m} kg (కిలోగ్రాములు) మంచు ఒక పానీయంలో కరుగుతుంది. కరుగుతున్నంత సేపు అది 0 °C వద్దే ఉంటుంది.","sw.sweat":"{m} kg (కిలోగ్రాములు) చెమట ఒక పరుగుపందెగాడి చర్మం నుంచి ఆరిపోతుంది: అది ఆవిరై కనిపించని నీటి ఆవిరిగా మారుతుంది.","sw.cooker":"ప్రెషర్ కుక్కర్ నుంచి 100 °C వద్ద వచ్చే {m} kg (కిలోగ్రాములు) ఆవిరి ఎవరి చర్మం మీదనో తిరిగి నీరుగా మారుతుంది.","sw.pot":"{m} kg (కిలోగ్రాములు) నీరు మట్టి కుండ ద్వారా కారి బయటి నుంచి ఆవిరవుతుంది.","sw.idea":"స్థితిని మార్చుకోవడానికి (ఘనం → ద్రవం → వాయువు) పదార్థానికి అదనపు ఉష్ణం కావాలి, దాన్ని <b>గుప్తోష్ణం</b> అంటారు, దాని ఉష్ణోగ్రత మారకపోయినా. తిరిగి వెళ్ళేటప్పుడు (వాయువు → ద్రవం) ఆ ఉష్ణం మళ్ళీ బయటికి వస్తుంది.","sw.eachOut":"ప్రతి kg {L} kJ (కిలోజౌల్‌లు, ఉష్ణ శక్తి ప్రమాణాలు) ఇస్తుంది. ఉష్ణం = ద్రవ్యరాశి × {L}: {m} × {L} = <b>{Q} kJ</b>.","sw.eachIn":"ప్రతి kg కి {L} kJ (కిలోజౌల్‌లు, ఉష్ణ శక్తి ప్రమాణాలు) కావాలి. ఉష్ణం = ద్రవ్యరాశి × {L}: {m} × {L} = <b>{Q} kJ</b>.","sw.drink2":"మంచు ఆ ఉష్ణాన్ని పానీయం నుంచి తీసుకుంటుంది, కాబట్టి పానీయం చల్లబడుతుంది. అదే ఉష్ణం అంతే మంచు-చల్లని నీటిని {dTw} °C వేడి చేస్తుంది.","sw.sweat2":"చెమట ఆ ఉష్ణాన్ని మీ శరీరం నుంచి తీసుకుంటుంది, చెమట మిమ్మల్ని చల్లబరిచేది ఇలాగే. దాన్ని భర్తీ చేయడానికి నీళ్ళు తాగండి.","sw.cooker2":"ఆవిరి ఆ ఉష్ణాన్నంతా చర్మానికి ఇస్తుంది, అందుకే మరిగే నీటి కంటే ఆవిరి ఎక్కువగా కాలుస్తుంది. విజిల్‌కు దూరంగా ఉండండి, ముందు కుక్కర్‌ను చల్లారనివ్వండి.","sw.pot2":"ఆ ఉష్ణం లోపలి నీటి నుంచి తీసుకోబడుతుంది, కాబట్టి అది విద్యుత్ లేకుండానే చల్లగా ఉంటుంది.","sw.try":"ప్రయత్నించండి: ద్రవ్యరాశి స్లైడర్‌ను కదిలించి గ్రాఫ్‌లోని చదునైన భాగంపై \"Q = m·L\" పెరగడం చూడండి.",
  "name":"గుప్తోష్ణం",
  "fsub":"Q = ఉష్ణం (kJ) · m = స్థితి మారే ద్రవ్యరాశి (kg) · L = విశిష్ట గుప్తోష్ణం (kJ/kg)",
  "idea":"ఒక పదార్థం కరిగేటప్పుడు, మరిగేటప్పుడు లేదా ఆవిరయ్యేటప్పుడు వేడెక్కకుండానే ఉష్ణాన్ని తీసుకుంటుంది; గడ్డకట్టేటప్పుడు లేదా ద్రవంగా మారేటప్పుడు ఆ ఉష్ణాన్ని తిరిగి ఇస్తుంది. కిలోగ్రాముకు ఈ ఉష్ణమే విశిష్ట గుప్తోష్ణం L: మంచు కరగడానికి 334 kJ/kg, నీరు మరగడానికి సుమారు 2260 kJ/kg.",
  "p.m":"ద్రవ్యరాశి m","p.L":"విశిష్ట గుప్తోష్ణం L",
  "ex.drink":"🧊 పానీయంలో కరిగే ఐస్","ex.sweat":"🏃 చెమటతో పరుగెత్తే వ్యక్తికి చల్లదనం","ex.cooker":"♨️ ప్రెషర్ కుక్కర్ ఆవిరి కాలిన గాయం","ex.pot":"🏺 మట్టి కుండలో చల్లని నీరు",
  "v.Q":"ఉష్ణం Q = m·L","v.J":"జౌల్స్‌లో ఉష్ణం","v.w":"అంతే ద్రవ్యరాశి నీటికి అదే ఉష్ణం: ΔT","v.t":"1 kW హీటర్‌తో పట్టే సమయం",
  "t1":"Q = m × L = {m} kg × {L} kJ/kg = {Q} kJ.",
  "t2":"స్థితి మారుతున్నంతసేపు గ్రాఫ్‌లో ఉష్ణోగ్రత సమతలంగా ఉంటుంది: ఈ {Q} kJ కణాలను విడదీయడానికి వెళ్తాయి (లేదా అవి కలిసేటప్పుడు బయటకు వస్తాయి), వాటిని వేగంగా కదిలించడానికి కాదు.",
  "t3.drink":"అడగండి: ఒక ఐస్ ముక్క అంతే ద్రవ్యరాశి గల చల్లని నీటి కంటే పానీయాన్ని ఎందుకు ఎక్కువ చల్లబరుస్తుంది?",
  "t3.sweat":"అడగండి: తడి బట్టలతో గాలిలో నిలబడితే వెచ్చని రోజు కూడా ఎందుకు చలిగా అనిపిస్తుంది?",
  "t3.cooker":"అడగండి: 100 °C ఆవిరి 100 °C మరిగే నీటి కంటే ఎక్కువగా ఎందుకు కాలుస్తుంది?",
  "t3.pot":"అడగండి: తేమ ఉన్న రోజు కంటే పొడి, గాలి వీచే రోజున మట్టి కుండ నీటిని ఎందుకు ఎక్కువ చల్లబరుస్తుంది?",
  "t4.drink":"అదే ఉష్ణం అంతే ద్రవ నీటిని {dT} °C వేడి చేస్తుంది. అందుకే 0 °C మంచు 0 °C నీటి కంటే చాలా బాగా చల్లబరుస్తుంది.",
  "t4.sweat":"{m} kg చెమట ఆవిరవడానికి శరీరం నుండి {Q} kJ ఉష్ణం పోతుంది. ఎండ రోజుల్లో తరచూ నీళ్ళు తాగండి, చెమటగా పోయిన నీటిని భర్తీ చేయాలి.",
  "t4.cooker":"{m} kg ఆవిరి చర్మంపై నీరుగా మారినప్పుడు చల్లబడటం మొదలవకముందే {Q} kJ ఇస్తుంది. విజిల్ దగ్గర చేతులు, ముఖం ఉంచకండి; కుక్కర్ చల్లారిన తర్వాతే తెరవండి.",
  "t4.pot":"నీరు మట్టి గుండా బయటకు ఊరి ఆవిరవుతుంది; అది తీసుకుపోయే {Q} kJ వల్ల లోపలి నీరు కరెంటు లేకుండానే కొన్ని డిగ్రీలు చల్లబడుతుంది.",
  "q1.melt":"బోర్డుపై: 0 °C వద్ద {m} kg మంచు కరుగుతుంది (L = {L} kJ/kg). అది ఎంత ఉష్ణం గ్రహిస్తుంది?",
  "q1.evap":"బోర్డుపై: {m} kg నీరు ఆవిరవుతుంది (L = {L} kJ/kg). అది ఎంత ఉష్ణం తీసుకుపోతుంది?",
  "q1.cond":"బోర్డుపై: 100 °C వద్ద {m} kg ఆవిరి చర్మంపై నీరుగా మారుతుంది (L = {L} kJ/kg). అది ఎంత ఉష్ణం ఇస్తుంది?",
  "q2":"0 °C వద్ద {m} kg మంచును కరిగించడానికి ఎంత ఉష్ణం కావాలి? (L = 334 kJ/kg)",
  "q3":"మరిగే స్థానం వద్ద {m} kg ద్రవాన్ని ఆవిరిగా మార్చడానికి {Q} kJ పట్టింది. దాని విశిష్ట గుప్తోష్ణం ఎంత?",
  "q4":"{P} kW కెటిల్ నీటిని {t} s పాటు మరిగిస్తూ ఉంటుంది. ఎంత నీరు ఆవిరిగా మారుతుంది? (L = 2260 kJ/kg)",
  "s4":"ఉష్ణం = సామర్థ్యం × సమయం",
  "und.fus":"మంచు కరగడం → L = 334 kJ/kg","und.vap":"మరగడం లేదా ఆవిరి → L = 2260 kJ/kg","und.mL":"{v} mL నీరు → m = {m} kg",
  "c.T":"ఉష్ణోగ్రత","c.E":"సమయం (ఇచ్చిన ఉష్ణం) →","c.cond":"నీరుగా మారేటప్పుడు అదే ఉష్ణం బయటకు వస్తుంది","c.melt":"ద్రవీభవనం","c.boil":"మరగడం","c.same":"ఆవిరవడానికి కూడా గుప్తోష్ణం కావాలి","c.ice":"మంచు","c.vap":"చెమట → ఆవిరి","c.sweat":"చెమట","c.burn":"ఆవిరి కాలుస్తుంది!","c.steam":"ఆవిరి","c.cool":"చల్లని నీరు","c.evap":"ఆవిరవుతుంది"
 },
 ta:{
  "sw.drink":"{m} kg (கிலோகிராம்) பனிக்கட்டி ஒரு பானத்தில் உருகுகிறது. உருகும்போது அது 0 °C இலேயே இருக்கிறது.","sw.sweat":"{m} kg (கிலோகிராம்) வியர்வை ஓட்டப்பந்தய வீரரின் தோலிலிருந்து உலர்கிறது: அது ஆவியாகிக் கண்ணுக்குத் தெரியாத நீராவியாகிறது.","sw.cooker":"அழுத்தச் சமையற்கலனிலிருந்து வரும் 100 °C உள்ள {m} kg (கிலோகிராம்) நீராவி ஒருவரின் தோலில் மீண்டும் நீராகிறது.","sw.pot":"{m} kg (கிலோகிராம்) நீர் மண்பானை வழியே கசிந்து வெளிப்புறத்திலிருந்து ஆவியாகிறது.","sw.idea":"நிலையை மாற்ற (திண்மம் → திரவம் → வாயு) ஒரு பொருளுக்குக் கூடுதல் வெப்பம் தேவை, அது <b>உள்ளுறை வெப்பம்</b> எனப்படும், அதன் வெப்பநிலை மாறாவிட்டாலும். திரும்பும்போது (வாயு → திரவம்) அந்த வெப்பம் மீண்டும் வெளிவருகிறது.","sw.eachOut":"ஒவ்வொரு kg உம் {L} kJ (கிலோஜூல், வெப்ப ஆற்றலின் அலகு) தருகிறது. வெப்பம் = நிறை × {L}: {m} × {L} = <b>{Q} kJ</b>.","sw.eachIn":"ஒவ்வொரு kg க்கும் {L} kJ (கிலோஜூல், வெப்ப ஆற்றலின் அலகு) தேவை. வெப்பம் = நிறை × {L}: {m} × {L} = <b>{Q} kJ</b>.","sw.drink2":"பனிக்கட்டி அந்த வெப்பத்தைப் பானத்திலிருந்து எடுக்கிறது, எனவே பானம் குளிர்கிறது. அதே வெப்பம் அதே அளவு பனிக்குளிர் நீரை {dTw} °C சூடாக்கும்.","sw.sweat2":"வியர்வை அந்த வெப்பத்தை உங்கள் உடலிலிருந்து எடுக்கிறது, வியர்வை உங்களைக் குளிர்விப்பது இப்படித்தான். அதை ஈடுசெய்ய நீர் அருந்துங்கள்.","sw.cooker2":"நீராவி அந்த முழு வெப்பத்தையும் தோலுக்குத் தருகிறது, எனவே கொதிநீரை விட நீராவி மோசமாகச் சுடும். விசிலிலிருந்து விலகி இருங்கள், முதலில் கலனைக் குளிர விடுங்கள்.","sw.pot2":"அந்த வெப்பம் உள்ளே உள்ள நீரிலிருந்து எடுக்கப்படுகிறது, எனவே அது மின்சாரம் இல்லாமலேயே குளிர்ச்சியாக இருக்கிறது.","sw.try":"முயன்று பாருங்கள்: நிறை நகர்த்தியை நகர்த்தி, வரைபடத்தின் தட்டையான பகுதியில் \"Q = m·L\" வளர்வதைப் பாருங்கள்.",
  "name":"உள்ளுறை வெப்பம்",
  "fsub":"Q = வெப்பம் (kJ) · m = நிலை மாறும் நிறை (kg) · L = தன் உள்ளுறை வெப்பம் (kJ/kg)",
  "idea":"ஒரு பொருள் உருகும்போது, கொதிக்கும்போது அல்லது ஆவியாகும்போது சூடாகாமலேயே வெப்பத்தை எடுத்துக்கொள்கிறது; உறையும்போது அல்லது குளிர்ந்து நீராகும்போது அந்த வெப்பத்தைத் திருப்பித் தருகிறது. ஒரு கிலோகிராமுக்கான இந்த வெப்பமே தன் உள்ளுறை வெப்பம் L: பனிக்கட்டி உருக 334 kJ/kg, நீர் கொதிக்க சுமார் 2260 kJ/kg.",
  "p.m":"நிறை m","p.L":"தன் உள்ளுறை வெப்பம் L",
  "ex.drink":"🧊 பானத்தில் உருகும் ஐஸ்","ex.sweat":"🏃 வியர்வையால் ஓட்டவீரருக்குக் குளிர்ச்சி","ex.cooker":"♨️ பிரஷர் குக்கர் நீராவிக் காயம்","ex.pot":"🏺 மண்பானையில் குளிர்ந்த நீர்",
  "v.Q":"வெப்பம் Q = m·L","v.J":"ஜூலில் வெப்பம்","v.w":"அதே நிறை நீருக்கு அதே வெப்பம்: ΔT","v.t":"1 kW சூடாக்கியால் ஆகும் நேரம்",
  "t1":"Q = m × L = {m} kg × {L} kJ/kg = {Q} kJ.",
  "t2":"நிலை மாறும்வரை வரைபடத்தில் வெப்பநிலை சமமாக இருக்கிறது: இந்த {Q} kJ துகள்களைப் பிரிக்கச் செல்கிறது (அல்லது அவை இணையும்போது வெளிவருகிறது), அவற்றை வேகப்படுத்த அல்ல.",
  "t3.drink":"கேளுங்கள்: ஒரு ஐஸ் துண்டு அதே நிறை குளிர்ந்த நீரைவிடப் பானத்தை ஏன் அதிகம் குளிர்விக்கிறது?",
  "t3.sweat":"கேளுங்கள்: ஈரமான உடையுடன் காற்றில் நின்றால் வெதுவெதுப்பான நாளிலும் ஏன் குளிர்கிறது?",
  "t3.cooker":"கேளுங்கள்: 100 °C நீராவி 100 °C கொதிநீரைவிட ஏன் அதிகம் சுடுகிறது?",
  "t3.pot":"கேளுங்கள்: ஈரப்பதமான நாளைவிட வறண்ட, காற்று வீசும் நாளில் மண்பானை நீரை ஏன் அதிகம் குளிர்விக்கிறது?",
  "t4.drink":"அதே வெப்பம் அவ்வளவு நீரை {dT} °C சூடாக்கும். அதனால்தான் 0 °C பனிக்கட்டி 0 °C நீரைவிட மிக நன்றாகக் குளிர்விக்கிறது.",
  "t4.sweat":"{m} kg வியர்வை ஆவியாக உடலிலிருந்து {Q} kJ வெப்பம் போகிறது. வெயில் நாட்களில் அடிக்கடி நீர் குடியுங்கள்; வியர்வையாகப் போன நீரை ஈடுசெய்ய வேண்டும்.",
  "t4.cooker":"{m} kg நீராவி தோலில் நீராக மாறும்போது குளிரத் தொடங்கும் முன்பே {Q} kJ தருகிறது. விசில் அருகே கையையும் முகத்தையும் வைக்காதீர்கள்; குக்கர் ஆறிய பிறகே திறங்கள்.",
  "t4.pot":"நீர் களிமண் வழியே கசிந்து வெளியே ஆவியாகிறது; அது எடுத்துச் செல்லும் {Q} kJ ஆல் உள்ளே உள்ள நீர் மின்சாரம் இல்லாமலேயே சில டிகிரி குளிர்கிறது.",
  "q1.melt":"பலகையில்: 0 °C இல் {m} kg பனிக்கட்டி உருகுகிறது (L = {L} kJ/kg). அது எவ்வளவு வெப்பத்தை உட்கொள்கிறது?",
  "q1.evap":"பலகையில்: {m} kg நீர் ஆவியாகிறது (L = {L} kJ/kg). அது எவ்வளவு வெப்பத்தை எடுத்துச் செல்கிறது?",
  "q1.cond":"பலகையில்: 100 °C இல் {m} kg நீராவி தோலில் நீராக மாறுகிறது (L = {L} kJ/kg). அது எவ்வளவு வெப்பத்தைத் தருகிறது?",
  "q2":"0 °C இல் {m} kg பனிக்கட்டியை உருக்க எவ்வளவு வெப்பம் தேவை? (L = 334 kJ/kg)",
  "q3":"கொதிநிலையில் {m} kg திரவத்தை ஆவியாக்க {Q} kJ ஆனது. அதன் தன் உள்ளுறை வெப்பம் என்ன?",
  "q4":"{P} kW கெட்டில் நீரை {t} s நேரம் கொதிக்க வைக்கிறது. எவ்வளவு நீர் நீராவியாகிறது? (L = 2260 kJ/kg)",
  "s4":"வெப்பம் = திறன் × நேரம்",
  "und.fus":"பனிக்கட்டி உருகுதல் → L = 334 kJ/kg","und.vap":"கொதித்தல் அல்லது நீராவி → L = 2260 kJ/kg","und.mL":"{v} mL நீர் → m = {m} kg",
  "c.T":"வெப்பநிலை","c.E":"நேரம் (கொடுத்த வெப்பம்) →","c.cond":"நீராகும்போது அதே வெப்பம் வெளிவரும்","c.melt":"உருகுதல்","c.boil":"கொதித்தல்","c.same":"ஆவியாதலுக்கும் உள்ளுறை வெப்பம் தேவை","c.ice":"பனிக்கட்டி","c.vap":"வியர்வை → ஆவி","c.sweat":"வியர்வை","c.burn":"நீராவி சுடும்!","c.steam":"நீராவி","c.cool":"குளிர்ந்த நீர்","c.evap":"ஆவியாகிறது"
 },
 kn:{
  "sw.drink":"{m} kg (ಕಿಲೋಗ್ರಾಂ) ಮಂಜುಗಡ್ಡೆ ಒಂದು ಪಾನೀಯದಲ್ಲಿ ಕರಗುತ್ತದೆ. ಕರಗುವಾಗ ಅದು 0 °C ನಲ್ಲೇ ಇರುತ್ತದೆ.","sw.sweat":"{m} kg (ಕಿಲೋಗ್ರಾಂ) ಬೆವರು ಓಟಗಾರನ ಚರ್ಮದಿಂದ ಒಣಗುತ್ತದೆ: ಅದು ಆವಿಯಾಗಿ ಕಾಣದ ನೀರಾವಿಯಾಗುತ್ತದೆ.","sw.cooker":"ಪ್ರೆಶರ್ ಕುಕ್ಕರ್‌ನಿಂದ ಬರುವ 100 °C ನ {m} kg (ಕಿಲೋಗ್ರಾಂ) ಹಬೆ ಯಾರದೋ ಚರ್ಮದ ಮೇಲೆ ಮತ್ತೆ ನೀರಾಗುತ್ತದೆ.","sw.pot":"{m} kg (ಕಿಲೋಗ್ರಾಂ) ನೀರು ಮಣ್ಣಿನ ಮಡಕೆಯ ಮೂಲಕ ಜಿನುಗಿ ಹೊರಗಿನಿಂದ ಆವಿಯಾಗುತ್ತದೆ.","sw.idea":"ಸ್ಥಿತಿ ಬದಲಿಸಲು (ಘನ → ದ್ರವ → ಅನಿಲ) ವಸ್ತುವಿಗೆ ಹೆಚ್ಚುವರಿ ಉಷ್ಣ ಬೇಕು, ಅದನ್ನು <b>ಗುಪ್ತೋಷ್ಣ</b> ಎನ್ನುತ್ತಾರೆ, ಅದರ ತಾಪ ಬದಲಾಗದಿದ್ದರೂ. ಹಿಂದಿರುಗುವಾಗ (ಅನಿಲ → ದ್ರವ) ಆ ಉಷ್ಣ ಮತ್ತೆ ಹೊರಬರುತ್ತದೆ.","sw.eachOut":"ಪ್ರತಿ kg {L} kJ (ಕಿಲೋಜೂಲ್, ಉಷ್ಣ ಶಕ್ತಿಯ ಏಕಮಾನ) ಕೊಡುತ್ತದೆ. ಉಷ್ಣ = ದ್ರವ್ಯರಾಶಿ × {L}: {m} × {L} = <b>{Q} kJ</b>.","sw.eachIn":"ಪ್ರತಿ kg ಗೆ {L} kJ (ಕಿಲೋಜೂಲ್, ಉಷ್ಣ ಶಕ್ತಿಯ ಏಕಮಾನ) ಬೇಕು. ಉಷ್ಣ = ದ್ರವ್ಯರಾಶಿ × {L}: {m} × {L} = <b>{Q} kJ</b>.","sw.drink2":"ಮಂಜುಗಡ್ಡೆ ಆ ಉಷ್ಣವನ್ನು ಪಾನೀಯದಿಂದ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ, ಆದ್ದರಿಂದ ಪಾನೀಯ ತಣ್ಣಗಾಗುತ್ತದೆ. ಅದೇ ಉಷ್ಣ ಅಷ್ಟೇ ಮಂಜು-ತಣ್ಣಗಿನ ನೀರನ್ನು {dTw} °C ಬಿಸಿ ಮಾಡುತ್ತಿತ್ತು.","sw.sweat2":"ಬೆವರು ಆ ಉಷ್ಣವನ್ನು ನಿಮ್ಮ ದೇಹದಿಂದ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ, ಬೆವರು ನಿಮ್ಮನ್ನು ತಂಪಾಗಿಸುವುದು ಹೀಗೆಯೇ. ಅದನ್ನು ತುಂಬಲು ನೀರು ಕುಡಿಯಿರಿ.","sw.cooker2":"ಹಬೆ ಆ ಎಲ್ಲ ಉಷ್ಣವನ್ನೂ ಚರ್ಮಕ್ಕೆ ಕೊಡುತ್ತದೆ, ಅದಕ್ಕೇ ಕುದಿಯುವ ನೀರಿಗಿಂತ ಹಬೆ ಹೆಚ್ಚು ಸುಡುತ್ತದೆ. ಸೀಟಿಯಿಂದ ದೂರವಿರಿ, ಮೊದಲು ಕುಕ್ಕರ್ ತಣ್ಣಗಾಗಲು ಬಿಡಿ.","sw.pot2":"ಆ ಉಷ್ಣವನ್ನು ಒಳಗಿನ ನೀರಿನಿಂದ ತೆಗೆದುಕೊಳ್ಳಲಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಅದು ವಿದ್ಯುತ್ ಇಲ್ಲದೆಯೇ ತಂಪಾಗಿರುತ್ತದೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ದ್ರವ್ಯರಾಶಿ ಸ್ಲೈಡರ್ ಅನ್ನು ಸರಿಸಿ ಗ್ರಾಫ್‌ನ ಸಮತಟ್ಟಾದ ಭಾಗದಲ್ಲಿ \"Q = m·L\" ಬೆಳೆಯುವುದನ್ನು ನೋಡಿ.",
  "name":"ಗುಪ್ತೋಷ್ಣ",
  "fsub":"Q = ಉಷ್ಣ (kJ) · m = ಸ್ಥಿತಿ ಬದಲಾಗುವ ರಾಶಿ (kg) · L = ವಿಶಿಷ್ಟ ಗುಪ್ತೋಷ್ಣ (kJ/kg)",
  "idea":"ಒಂದು ವಸ್ತು ಕರಗುವಾಗ, ಕುದಿಯುವಾಗ ಅಥವಾ ಆವಿಯಾಗುವಾಗ ಬಿಸಿಯಾಗದೆಯೇ ಉಷ್ಣವನ್ನು ಹೀರುತ್ತದೆ; ಘನೀಭವಿಸುವಾಗ ಅಥವಾ ಸಾಂದ್ರೀಕರಿಸುವಾಗ ಆ ಉಷ್ಣವನ್ನು ಮರಳಿ ಕೊಡುತ್ತದೆ. ಪ್ರತಿ ಕಿಲೋಗ್ರಾಂಗೆ ಈ ಉಷ್ಣವೇ ವಿಶಿಷ್ಟ ಗುಪ್ತೋಷ್ಣ L: ಮಂಜುಗಡ್ಡೆ ಕರಗಲು 334 kJ/kg, ನೀರು ಕುದಿಯಲು ಸುಮಾರು 2260 kJ/kg.",
  "p.m":"ರಾಶಿ m","p.L":"ವಿಶಿಷ್ಟ ಗುಪ್ತೋಷ್ಣ L",
  "ex.drink":"🧊 ಪಾನೀಯದಲ್ಲಿ ಕರಗುವ ಐಸ್","ex.sweat":"🏃 ಬೆವರಿನಿಂದ ಓಟಗಾರನಿಗೆ ತಂಪು","ex.cooker":"♨️ ಪ್ರೆಶರ್ ಕುಕ್ಕರ್ ಹಬೆಯ ಸುಟ್ಟಗಾಯ","ex.pot":"🏺 ಮಣ್ಣಿನ ಮಡಕೆಯಲ್ಲಿ ತಂಪು ನೀರು",
  "v.Q":"ಉಷ್ಣ Q = m·L","v.J":"ಜೂಲ್‌ಗಳಲ್ಲಿ ಉಷ್ಣ","v.w":"ಅಷ್ಟೇ ರಾಶಿಯ ನೀರಿಗೆ ಅದೇ ಉಷ್ಣ: ΔT","v.t":"1 kW ಹೀಟರ್‌ನಿಂದ ಬೇಕಾಗುವ ಸಮಯ",
  "t1":"Q = m × L = {m} kg × {L} kJ/kg = {Q} kJ.",
  "t2":"ಸ್ಥಿತಿ ಬದಲಾಗುತ್ತಿರುವಾಗ ನಕ್ಷೆಯಲ್ಲಿ ತಾಪ ಸಮತಟ್ಟಾಗಿರುತ್ತದೆ: ಈ {Q} kJ ಕಣಗಳನ್ನು ಬೇರ್ಪಡಿಸಲು ಹೋಗುತ್ತದೆ (ಅಥವಾ ಅವು ಸೇರುವಾಗ ಹೊರಬರುತ್ತದೆ), ಅವುಗಳನ್ನು ವೇಗಗೊಳಿಸಲು ಅಲ್ಲ.",
  "t3.drink":"ಕೇಳಿ: ಒಂದು ಐಸ್ ತುಂಡು ಅಷ್ಟೇ ರಾಶಿಯ ತಣ್ಣನೆಯ ನೀರಿಗಿಂತ ಪಾನೀಯವನ್ನು ಏಕೆ ಹೆಚ್ಚು ತಂಪಾಗಿಸುತ್ತದೆ?",
  "t3.sweat":"ಕೇಳಿ: ಒದ್ದೆ ಬಟ್ಟೆಯಲ್ಲಿ ಗಾಳಿಗೆ ನಿಂತರೆ ಬೆಚ್ಚಗಿನ ದಿನವೂ ಏಕೆ ಚಳಿಯಾಗುತ್ತದೆ?",
  "t3.cooker":"ಕೇಳಿ: 100 °C ಹಬೆ 100 °C ಕುದಿಯುವ ನೀರಿಗಿಂತ ಏಕೆ ಹೆಚ್ಚು ಸುಡುತ್ತದೆ?",
  "t3.pot":"ಕೇಳಿ: ತೇವವಿರುವ ದಿನಕ್ಕಿಂತ ಒಣ, ಗಾಳಿ ಬೀಸುವ ದಿನ ಮಣ್ಣಿನ ಮಡಕೆ ನೀರನ್ನು ಏಕೆ ಹೆಚ್ಚು ತಂಪಾಗಿಸುತ್ತದೆ?",
  "t4.drink":"ಅದೇ ಉಷ್ಣ ಅಷ್ಟು ನೀರನ್ನು {dT} °C ಬಿಸಿ ಮಾಡುತ್ತದೆ. ಆದ್ದರಿಂದ 0 °C ಮಂಜುಗಡ್ಡೆ 0 °C ನೀರಿಗಿಂತ ತುಂಬಾ ಚೆನ್ನಾಗಿ ತಂಪಾಗಿಸುತ್ತದೆ.",
  "t4.sweat":"{m} kg ಬೆವರು ಆವಿಯಾಗಲು ದೇಹದಿಂದ {Q} kJ ಉಷ್ಣ ಹೋಗುತ್ತದೆ. ಬಿಸಿಲಿನ ದಿನಗಳಲ್ಲಿ ಆಗಾಗ ನೀರು ಕುಡಿಯಿರಿ; ಬೆವರಾಗಿ ಹೋದ ನೀರನ್ನು ತುಂಬಬೇಕು.",
  "t4.cooker":"{m} kg ಹಬೆ ಚರ್ಮದ ಮೇಲೆ ನೀರಾಗುವಾಗ ತಣ್ಣಗಾಗಲು ಶುರುವಾಗುವ ಮೊದಲೇ {Q} kJ ಕೊಡುತ್ತದೆ. ಸೀಟಿಯ ಹತ್ತಿರ ಕೈ, ಮುಖ ಇಡಬೇಡಿ; ಕುಕ್ಕರ್ ತಣ್ಣಗಾದ ಮೇಲೆಯೇ ತೆರೆಯಿರಿ.",
  "t4.pot":"ನೀರು ಮಣ್ಣಿನ ಮೂಲಕ ಜಿನುಗಿ ಹೊರಗೆ ಆವಿಯಾಗುತ್ತದೆ; ಅದು ಒಯ್ಯುವ {Q} kJ ನಿಂದ ಒಳಗಿನ ನೀರು ವಿದ್ಯುತ್ ಇಲ್ಲದೆಯೇ ಕೆಲವು ಡಿಗ್ರಿ ತಂಪಾಗುತ್ತದೆ.",
  "q1.melt":"ಫಲಕದಲ್ಲಿ: 0 °C ನಲ್ಲಿ {m} kg ಮಂಜುಗಡ್ಡೆ ಕರಗುತ್ತದೆ (L = {L} kJ/kg). ಅದು ಎಷ್ಟು ಉಷ್ಣ ಹೀರುತ್ತದೆ?",
  "q1.evap":"ಫಲಕದಲ್ಲಿ: {m} kg ನೀರು ಆವಿಯಾಗುತ್ತದೆ (L = {L} kJ/kg). ಅದು ಎಷ್ಟು ಉಷ್ಣ ಒಯ್ಯುತ್ತದೆ?",
  "q1.cond":"ಫಲಕದಲ್ಲಿ: 100 °C ನಲ್ಲಿ {m} kg ಹಬೆ ಚರ್ಮದ ಮೇಲೆ ನೀರಾಗುತ್ತದೆ (L = {L} kJ/kg). ಅದು ಎಷ್ಟು ಉಷ್ಣ ಕೊಡುತ್ತದೆ?",
  "q2":"0 °C ನಲ್ಲಿ {m} kg ಮಂಜುಗಡ್ಡೆ ಕರಗಿಸಲು ಎಷ್ಟು ಉಷ್ಣ ಬೇಕು? (L = 334 kJ/kg)",
  "q3":"ಕುದಿಬಿಂದುವಿನಲ್ಲಿ {m} kg ದ್ರವವನ್ನು ಆವಿಯಾಗಿಸಲು {Q} kJ ಬೇಕಾಯಿತು. ಅದರ ವಿಶಿಷ್ಟ ಗುಪ್ತೋಷ್ಣ ಎಷ್ಟು?",
  "q4":"{P} kW ಕೆಟಲ್ ನೀರನ್ನು {t} s ಕುದಿಸುತ್ತಲೇ ಇರುತ್ತದೆ. ಎಷ್ಟು ನೀರು ಹಬೆಯಾಗುತ್ತದೆ? (L = 2260 kJ/kg)",
  "s4":"ಉಷ್ಣ = ಸಾಮರ್ಥ್ಯ × ಸಮಯ",
  "und.fus":"ಮಂಜುಗಡ್ಡೆ ಕರಗುವಿಕೆ → L = 334 kJ/kg","und.vap":"ಕುದಿಯುವಿಕೆ ಅಥವಾ ಹಬೆ → L = 2260 kJ/kg","und.mL":"{v} mL ನೀರು → m = {m} kg",
  "c.T":"ತಾಪ","c.E":"ಸಮಯ (ಕೊಟ್ಟ ಉಷ್ಣ) →","c.cond":"ನೀರಾಗುವಾಗ ಅದೇ ಉಷ್ಣ ಹೊರಬರುತ್ತದೆ","c.melt":"ಕರಗುವಿಕೆ","c.boil":"ಕುದಿಯುವಿಕೆ","c.same":"ಆವಿಯಾಗಲೂ ಗುಪ್ತೋಷ್ಣ ಬೇಕು","c.ice":"ಮಂಜುಗಡ್ಡೆ","c.vap":"ಬೆವರು → ಆವಿ","c.sweat":"ಬೆವರು","c.burn":"ಹಬೆ ಸುಡುತ್ತದೆ!","c.steam":"ಹಬೆ","c.cool":"ತಂಪು ನೀರು","c.evap":"ಆವಿಯಾಗುತ್ತದೆ"
 }
},
kw:{
  en:{law:["latent heat","latent","change of state","melting point","boiling point","q = ml","q=ml","heat of fusion","heat of vaporisation","heat of vaporization","condenses","condensation"],
    ex:{drink:["ice cube","cold drink","in a drink","lemonade","ice in","of ice"],sweat:["sweat evapor","sweat by evapor","of sweat","sweating runner","runner loses"],cooker:["pressure cooker","steam burn","cooker","whistle"],pot:["clay pot","matka","earthen pot","pot of water"]},
    param:{m:["mass"],L:["latent"]},lb:["latent","ice cube","steam burn","pressure cooker","clay pot","matka"," melt","condens","fusion","vaporis","vaporiz"],
    fus:[" melt","fusion","ice cube"],vap:["boil","steam","vaporis","vaporiz","condens"]},
  es:{law:["calor latente","cambio de estado","punto de fusión","punto de ebullición","se condensa","condensación"],
    ex:{drink:["cubito de hielo","bebida fría","en una bebida","limonada"],sweat:["sudor","corredor"],cooker:["olla a presión","quemadura con vapor","olla"],pot:["vasija de barro","botijo","cántaro"]},
    param:{m:["masa"],L:["latente"]},lb:["calor latente","cubito de hielo","olla a presión","vasija de barro","botijo","se derrite","derretir","fundir","condens","vaporiza"],
    fus:["derrit","fundir","se funde","cubito"],vap:["hierv","ebullición","condens"]},
  hi:{law:["गुप्त ऊष्मा","अवस्था परिवर्तन","गलनांक","क्वथनांक","संघनन","संघनित"],
    ex:{drink:["बर्फ का टुकड़ा","ठंडे पेय","पेय में","शरबत"],sweat:["पसीना","पसीने","धावक"],cooker:["प्रेशर कुकर","कुकर","भाप से जल"],pot:["मटका","मटके","मिट्टी का घड़ा","सुराही"]},
    param:{m:["द्रव्यमान"],L:["गुप्त ऊष्मा"]},lb:["गुप्त ऊष्मा","बर्फ का टुकड़ा","पिघल","प्रेशर कुकर","मटका","मटके","संघनित"],
    fus:["पिघल","गलन"],vap:["उबल","भाप","संघनित"]},
  te:{law:["గుప్తోష్ణ","స్థితి మార్పు","ద్రవీభవన స్థానం","మరిగే స్థానం","బాష్పీభవన"],
    ex:{drink:["ఐస్ ముక్క","మంచు ముక్క","పానీయం","పానీయంలో"],sweat:["చెమట","పరుగెత్త"],cooker:["ప్రెషర్ కుక్కర","కుక్కర","విజిల"],pot:["మట్టి కుండ","కుండలో","కూజా"]},
    param:{m:["ద్రవ్యరాశి"],L:["గుప్తోష్ణం"]},lb:["గుప్తోష్ణ","ఐస్ ముక్క","మంచు ముక్క","కరుగు","ప్రెషర్ కుక్కర","మట్టి కుండ","ఆవిరై","బాష్పీభవన"],
    fus:["కరుగు","కరిగ","ద్రవీభవన"],vap:["మరుగు","మరిగ","కుక్కర్ ఆవిరి","నీరుగా మారు"]},
  ta:{law:["உள்ளுறை வெப்ப","நிலை மாற்ற","உருகுநிலை","கொதிநிலை","ஆவியாதல்"],
    ex:{drink:["ஐஸ் துண்டு","பானத்தில்","குளிர்பான"],sweat:["வியர்வை","ஓட்டப்பந்தய","ஓட்டவீர"],cooker:["பிரஷர் குக்கர","குக்கர","நீராவிக் காய"],pot:["மண்பானை","மண் பானை","பானையில"]},
    param:{m:["நிறை"],L:["உள்ளுறை வெப்பம்"]},lb:["உள்ளுறை வெப்ப","ஐஸ் துண்டு","உருகு","பிரஷர் குக்கர","மண்பானை","ஆவியாக"],
    fus:["உருகு","உருக்க"],vap:["கொதி","நீராவி"]},
  kn:{law:["ಗುಪ್ತೋಷ್ಣ","ಸ್ಥಿತಿ ಬದಲಾವಣೆ","ದ್ರವನ ಬಿಂದು","ಕುದಿಬಿಂದು","ಆವಿಯಾಗುವಿಕೆ"],
    ex:{drink:["ಐಸ್ ತುಂಡು","ತಂಪು ಪಾನೀಯ","ಪಾನೀಯದಲ್ಲಿ"],sweat:["ಬೆವರು","ಬೆವರಿನ","ಓಟಗಾರ"],cooker:["ಪ್ರೆಶರ್ ಕುಕ್ಕರ","ಕುಕ್ಕರ","ಸೀಟಿ"],pot:["ಮಣ್ಣಿನ ಮಡಕೆ","ಮಡಕೆ","ಹೂಜಿ"]},
    param:{m:["ರಾಶಿ"],L:["ಗುಪ್ತೋಷ್ಣ"]},lb:["ಗುಪ್ತೋಷ್ಣ","ಐಸ್ ತುಂಡು","ಕರಗು","ಪ್ರೆಶರ್ ಕುಕ್ಕರ","ಮಣ್ಣಿನ ಮಡಕೆ","ಆವಿಯಾಗ"],
    fus:["ಕರಗು","ಕರಗಿಸ"],vap:["ಕುದಿ","ಹಬೆ"]}
}
});
})(window.TB);
