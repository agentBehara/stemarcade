// Mole Concept & Molar Mass — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='mole', tx=TB.tr(ID);
const NA=6.022e23, WJ='⁠';   // WJ (invisible word joiner) keeps "NaCl" from reading as an English word in the language checks
const SUBS=['Na'+WJ+'Cl','H₂O','C₁₂H₂₂O₁₁','C','CO₂','Fe'];
const MM=[58.5,18,342,12,44,56], MC=['23 + 35.5','2 × 1 + 16','12 × 12 + 22 × 1 + 11 × 16','12','12 + 2 × 16','56'];
const SUP='⁰¹²³⁴⁵⁶⁷⁸⁹', sup=e=>String(e).replace('-','⁻').replace(/\d/g,d=>SUP[d]);
const sci=x=>{ if(!isFinite(x)||x<=0) return fmt(x); let e=Math.floor(Math.log10(x)), m=x/10**e; if(+m.toFixed(2)>=10){ m/=10; e++; } return fmt(m,2)+' × 10'+sup(e); };
const num=x=>x>=0.01&&x<1e6?fmt(x,x<1?3:undefined):sci(x);
const after=(x,n)=>x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
TB.topic({
id:ID, subj:'chem', ord:3, short:"n = m ÷ M",
hint:["mass"],
formula:'n = m ÷ M,  N = n × Nₐ',
params:{ sub:{l:'p.sub',choice:SUBS}, m:{l:'p.m',u:'g',min:0.1,max:1000,step:0.01,kind:'mass'} },
examples:[
  {id:'salt',set:{sub:SUBS[0],m:5.85},obj:'salt'},
  {id:'water',set:{sub:'H₂O',m:180},obj:'water'},
  {id:'tea',set:{sub:'C₁₂H₂₂O₁₁',m:3.42},obj:'tea'},
  {id:'ring',set:{sub:'C',m:0.2},obj:'ring'}
],
calc(p){ const i=Math.max(0,SUBS.indexOf(p.sub)), M=MM[i], n=p.m/M; return {i,M,n,N:n*NA,yrs:n*NA/3.156e7}; },
vals(p,r){ const mol=tx('u.mol'); return [[tx('v.sub'),tx('sb.'+r.i)+' ('+p.sub+')'],['m',fmt(p.m)+' g'],[tx('v.M'),fmt(r.M)+' g/'+mol],['n = m ÷ M',num(r.n)+' '+tx('u.n')],['N = n × Nₐ',sci(r.N)+' '+tx('pk.'+r.i)],['Nₐ','6.022 × 10²³']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const s=tx('sb.'+r.i), m=fmt(p.m), k=tx('pk.'+r.i), out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and substances are filled in with {placeholders}.
  out.push(S('ex_'+(['salt','water','tea','ring'].includes(ex.id)?ex.id:'salt'))+' '+S('board',{m,s}));
  out.push(S('idea'));
  out.push(S('mm',{s,M:fmt(r.M),mc:MC[r.i]}));
  out.push(S(r.n<0.01?'nSmall':'n',{m,M:fmt(r.M),n:num(r.n),p:+r.n.toPrecision(3)}));
  out.push(S('N',{n:num(r.n),N:sci(r.N),k,yrs:sci(r.yrs)}));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return [tx('t1',{m:fmt(p.m),M:fmt(r.M),n:num(r.n),s:tx('sb.'+r.i)}),tx('t2',{n:num(r.n),N:sci(r.N),k:tx('pk.'+r.i)}),tx('t3',{y:sci(r.yrs)}),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H);
  const ph=(t%6)/6, prog=clamp(ph/0.5,0,1), mol=tx('u.mol');
  // the everyday object
  const ox=120, oy=300, big=clamp(Math.cbrt(p.m/ex.set.m),0.5,1.6);
  if(ex.obj==='salt'){ c.strokeStyle='#b0bec5'; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(20,390); c.lineTo(ox,320); c.stroke();
    c.fillStyle='#b0bec5'; c.beginPath(); c.ellipse(ox+40,310,62,26,-0.3,0,7); c.fill(); c.fillStyle='#fff';
    for(let k=0;k<Math.round(14*big);k++){ const a=(k*0.618%1), b=(k*0.414%1); c.fillRect(ox+5+a*70,292-b*22*big+Math.sin(t*3+k)*0.8,6,6); } }
  else if(ex.obj==='water'){ const lv=clamp(p.m/250,0.08,1); c.fillStyle='rgba(57,160,255,0.55)'; c.beginPath(); c.moveTo(68+4*(1-lv),400-190*lv); c.lineTo(172-4*(1-lv),400-190*lv); c.lineTo(166,400); c.lineTo(74,400); c.fill();
    c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(62,200); c.lineTo(74,400); c.lineTo(166,400); c.lineTo(178,200); c.stroke();
    c.fillStyle='rgba(255,255,255,0.5)'; c.fillRect(80+((t*20)%60),400-190*lv+4,14,3); }
  else if(ex.obj==='tea'){ c.fillStyle='#f5f5f5'; c.beginPath(); c.moveTo(50,280); c.lineTo(190,280); c.lineTo(175,390); c.lineTo(65,390); c.fill(); c.strokeStyle='#f5f5f5'; c.lineWidth=9; c.beginPath(); c.arc(192,320,22,-1.2,1.2); c.stroke();
    c.fillStyle='#a0522d'; c.fillRect(56,288,128,14); const dy=((t*40)%90); c.fillStyle='#fff'; c.fillRect(110,200+dy,16*big,16*big);
    c.strokeStyle='rgba(200,200,200,0.6)'; c.lineWidth=3; for(let k=0;k<3;k++){ c.beginPath(); c.moveTo(80+k*35,270); c.quadraticCurveTo(70+k*35+10*Math.sin(t*2+k),240,85+k*35,215); c.stroke(); } }
  else { c.strokeStyle='#e6b422'; c.lineWidth=12; c.beginPath(); c.arc(ox,350,48,0,7); c.stroke(); const d=22*big, sp=0.5+0.5*Math.sin(t*4);
    c.fillStyle='#bfe9ff'; c.beginPath(); c.moveTo(ox-d,300-d*0.4); c.lineTo(ox+d,300-d*0.4); c.lineTo(ox+d*0.6,300-d*0.9); c.lineTo(ox-d*0.6,300-d*0.9); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(ox-d,300-d*0.4); c.lineTo(ox+d,300-d*0.4); c.lineTo(ox,300+d*0.7); c.closePath(); c.fill(); c.fillStyle=`rgba(255,255,255,${sp})`; c.beginPath(); c.arc(ox+d*0.4,300-d*0.6,4,0,7); c.fill(); }
  label(c,tx('sb.'+r.i)+' · '+fmt(p.m)+' g',ox+30,460,THEME.gold,17);
  // magnifier: the particles
  const mx=330, my=290, mr=115; c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(ox+70,300); c.lineTo(mx-mr,my); c.stroke();
  c.save(); c.beginPath(); c.arc(mx,my,mr,0,7); c.fillStyle=THEME.panel; c.fill(); c.clip();
  const ball=(x,y,rad,col)=>{ c.fillStyle=col; c.beginPath(); c.arc(x,y,rad,0,7); c.fill(); };
  if(r.i===0||r.i===3||r.i===5){ const g=r.i===3?30:28; for(let a=-5;a<=5;a++) for(let b=-5;b<=5;b++){ const x=mx+a*g+(r.i===3&&(b&1)?g/2:0)+Math.sin(t*9+a*3+b)*1.5, y=my+b*g+Math.cos(t*8+a+b*2)*1.5;
      if(r.i===0) ball(x,y,(a+b)&1?11:7,(a+b)&1?'#4caf50':'#9c6ade'); else if(r.i===3){ c.strokeStyle='#90a4ae'; c.lineWidth=2; c.beginPath(); c.moveTo(x,y); c.lineTo(x+g,y); c.lineTo(x+g/2,y+g); c.stroke(); ball(x,y,7,'#cfd8dc'); } else ball(x,y,11,'#b87333'); } }
  else if(r.i===1||r.i===4){ for(let k=0;k<12;k++){ const x=mx-mr+((k*0.618+t*0.05*(1+k%3))%1)*mr*2, y=my-mr+((k*0.414+t*0.04*(1+k%2))%1)*mr*2, a=t*(1+k%3)+k;
      if(r.i===1){ ball(x,y,9,'#e53935'); ball(x+Math.cos(a+0.9)*11,y+Math.sin(a+0.9)*11,5,'#fff'); ball(x+Math.cos(a-0.9)*11,y+Math.sin(a-0.9)*11,5,'#fff'); }
      else { ball(x,y,7,'#333'); ball(x+Math.cos(a)*14,y+Math.sin(a)*14,7,'#e53935'); ball(x-Math.cos(a)*14,y-Math.sin(a)*14,7,'#e53935'); } } }
  else { for(let k=0;k<5;k++){ const x=mx-60+((k*37)%120)+Math.sin(t+k)*8, y=my-60+((k*53)%120)+Math.cos(t*0.8+k)*8; c.strokeStyle='#cfd8dc'; c.lineWidth=2; c.beginPath();
      for(let j=0;j<=6;j++){ const a=j*Math.PI/3+t*0.3; c.lineTo(x+Math.cos(a)*16,y+Math.sin(a)*16); } c.stroke(); for(let j=0;j<6;j++){ const a=j*Math.PI/3+t*0.3; ball(x+Math.cos(a)*16,y+Math.sin(a)*16,4,j%3?'#455a64':'#e53935'); } } }
  c.restore(); c.strokeStyle=THEME.ink; c.lineWidth=6; c.beginPath(); c.arc(mx,my,mr,0,7); c.stroke();
  label(c,p.sub,mx,my+mr+22,THEME.ink,18);
  // the working
  readout(c,['M = '+MC[r.i]+' = '+fmt(r.M)+' g/'+mol,'n = m ÷ M = '+fmt(p.m)+' ÷ '+fmt(r.M)+' = '+num(r.n)+' '+tx('u.n'),'N = n × Nₐ = '+sci(r.N)],480,24);
  // bags: each bag is a power of ten of moles, so there are always 1–10 bags
  const u=10**Math.floor(Math.log10(r.n)), bags=r.n/u, bx=490, by=180;
  c.fillStyle=THEME.ink; c.font='800 15px '+CF; c.textAlign='left'; c.fillText(tx('c.bag',{u:num(u),N:sci(u*NA)}),bx,by-14,450);
  for(let k=0;k<Math.ceil(bags-1e-9);k++){ const x=bx+k*44, f=clamp(prog*bags-k,0,1)*clamp(bags-k,0,1);
    c.strokeStyle=THEME.vel; c.lineWidth=2; rr(c,x,by,36,70,7); c.stroke(); c.fillStyle=THEME.vel; c.globalAlpha=0.7; c.fillRect(x+3,by+67-64*f,30,64*f); c.globalAlpha=1; }
  // counting ruler (powers of ten)
  const lx0=510, lx1=930, L0=19.5, L1=26.5, X=v=>lx0+(lx1-lx0)*(v-L0)/(L1-L0), ry=400, lg=Math.log10(r.N);
  c.fillStyle=THEME.panel; rr(c,lx0-20,ry-90,lx1-lx0+40,170,12); c.fill();
  c.fillStyle=THEME.ink; c.font='800 14px '+CF; c.textAlign='center'; c.fillText(tx('c.ruler'),(lx0+lx1)/2,ry-66,lx1-lx0+20);
  c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(lx0,ry); c.lineTo(lx1,ry); c.stroke();
  c.font='700 13px '+CF; for(let e=20;e<=26;e++){ c.beginPath(); c.moveTo(X(e),ry-6); c.lineTo(X(e),ry+6); c.stroke(); c.fillStyle=THEME.muted; c.fillText('10'+sup(e),X(e),ry+24); }
  c.fillStyle=THEME.good; c.beginPath(); c.arc(X(Math.log10(NA)),ry,7,0,7); c.fill(); c.font='800 13px '+CF; c.fillText(tx('c.onemol'),X(Math.log10(NA)),ry+46,140);
  const cx=X(L0+(clamp(lg,L0,L1)-L0)*prog); arrow(c,cx,ry-44,cx,ry-6,THEME.force,null,4);
  label(c,'N = '+sci(r.N),X(clamp(lg,L0,L1)),ry-32,THEME.force,15);
},
problems(p,r){ const mol=tx('u.mol');
  const cur={from:true,q:tx('q1',{m:fmt(p.m),s:tx('sb.'+r.i),f:p.sub}),steps:[tx('s1a',{f:p.sub,c:MC[r.i],M:fmt(r.M)}),tx('s1b',{m:fmt(p.m),M:fmt(r.M),n:num(r.n)}),tx('s1c',{n:num(r.n),N:sci(r.N)})],ans:tx('a1',{n:num(r.n),N:sci(r.N)})};
  const mw=pick([9,36,54,90]), nw=mw/18;
  const q2={q:tx('q2',{m:mw}),steps:[tx('s1b',{m:mw,M:18,n:fmt(nw)}),tx('s1c',{n:fmt(nw),N:sci(nw*NA)})],ans:tx('a1',{n:fmt(nw),N:sci(nw*NA)})};
  const nc=pick([0.5,2,3,5]);
  const q3={q:tx('q3',{n:nc}),steps:[tx('s1a',{f:'CO₂',c:MC[4],M:44}),tx('s3b',{n:nc,M:44,m:fmt(nc*44)})],ans:`m = ${fmt(nc*44)} g`};
  const nf=pick([0.5,2,3]);
  const q4={q:tx('q4',{N:sci(nf*NA)}),steps:[tx('s4a',{N:sci(nf*NA),n:fmt(nf)}),tx('s3b',{n:fmt(nf),M:56,m:fmt(nf*56)})],ans:tx('a4',{n:fmt(nf),m:fmt(nf*56)})};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){ const KW=x.KW;
  const S=[['iron','Fe'],['co2','CO₂'],['sugar','C₁₂H₂₂O₁₁'],['salt',SUBS[0]],['carbon','C'],['water','H₂O']].find(([g])=>x.has(q,KW[g]));
  if(S) setP('sub',S[1],tx('v.sub')+': '+tx('sb.'+SUBS.indexOf(S[1]))+' ('+S[1]+')');
  const ms=x.byKind('mass'); if(ms[0]) setP('m',ms[0].v*ms[0].f*1000);
  else { const g=nums.find(n=>!n.kind&&(KW.gram||[]).some(w=>after(x,n).startsWith(w))); if(g){ setP('m',g.v); g.kind='used'; } } },
tests:[
  ["en","a teaspoon of salt, 5.85 g","salt",{"sub":"Na⁠Cl","m":5.85}],
  ["en","a glass of water, 180 g: how many molecules?","water",{"sub":"H₂O","m":180}],
  ["en","3.42 g of sugar in a cup of tea","tea",{"sub":"C₁₂H₂₂O₁₁","m":3.42}],
  ["en","diamond ring: 0.2 g of carbon, how many atoms","ring",{"sub":"C","m":0.2}],
  ["en","moles in 28 g of iron","ring",{"sub":"Fe","m":28}],
  ["es","una cucharadita de sal de 5.85 g","salt",{"sub":"Na⁠Cl","m":5.85}],
  ["hi","5.85 ग्राम नमक में कितने मोल हैं","salt",{"sub":"Na⁠Cl","m":5.85}],
  ["hi","हीरे की अंगूठी 0.2 g कार्बन, कितने परमाणु","ring",{"sub":"C","m":0.2}],
  ["te","గ్లాసు నీరు 180 గ్రాములు, ఎన్ని అణువులు","water",{"sub":"H₂O","m":180}],
  ["te","వజ్రపు ఉంగరం 0.2 g, ఎన్ని పరమాణువులు","ring",{"sub":"C","m":0.2}],
  ["ta","தேநீரில் 3.42 கிராம் சர்க்கரை","tea",{"sub":"C₁₂H₂₂O₁₁","m":3.42}],
  ["ta","ஒரு தேக்கரண்டி உப்பு 5.85 g","salt",{"sub":"Na⁠Cl","m":5.85}],
  ["kn","0.2 ಗ್ರಾಂ ವಜ್ರದ ಉಂಗುರ","ring",{"sub":"C","m":0.2}],
  ["kn","ಚಹಾದಲ್ಲಿ 3.42 g ಸಕ್ಕರೆ","tea",{"sub":"C₁₂H₂₂O₁₁","m":3.42}]
],
i18n:{
 en:{
   "sw.ex_salt":"You scoop a spoon of salt.","sw.ex_water":"You pour a glass of water.","sw.ex_tea":"You stir a spoon of sugar into tea.","sw.ex_ring":"A diamond ring is pure carbon.","sw.board":"On the board: {m} g (grams) of {s}.","sw.idea":"Particles are too small to count one by one, so chemists count them in packs called <b>moles</b>, like eggs in dozens. One mole is 6.022 × 10²³ particles (6022 followed by 20 zeros).","sw.mm":"One mole of {s} has a mass of {M} g (its <b>molar mass</b>, found by adding up its atoms: {mc}).","sw.n":"Number of moles = mass ÷ molar mass = {m} ÷ {M} = <b>{n} mol</b>.","sw.nSmall":"Number of moles = mass ÷ molar mass = {m} ÷ {M} = <b>{n} mol</b> (that is {p} mol).","sw.N":"Number of particles = {n} × 6.022 × 10²³ = <b>{N}</b> {k}. Counting one every second would take about {yrs} years!","sw.try":"Try it: pick another substance: heavier particles mean fewer moles in the same mass.",
  "name":"Mole Concept & Molar Mass",
  "fsub":"m = mass (g), M = molar mass (g/mol), Nₐ = 6.022 × 10²³ per mole",
  "idea":"A mole is a counting unit: 6.022 × 10²³ particles. Its mass in grams equals the formula mass, so dividing mass by molar mass counts particles.",
  "p.sub":"substance","p.m":"mass m",
  "ex.salt":"🧂 Spoon of salt","ex.water":"🥛 Glass of water","ex.tea":"🍵 Sugar in tea","ex.ring":"💍 Diamond ring",
  "u.mol":"mol","u.n":"mol","v.sub":"substance","v.M":"molar mass M",
  "sb.0":"table salt","sb.1":"water","sb.2":"sugar (sucrose)","sb.3":"carbon (diamond)","sb.4":"carbon dioxide","sb.5":"iron",
  "pk.0":"formula units","pk.1":"molecules","pk.2":"molecules","pk.3":"atoms","pk.4":"molecules","pk.5":"atoms",
  "t1":"{m} g ÷ {M} g/mol = {n} mol of {s}.",
  "t2":"One mole is 6.022 × 10²³ particles, so N = {n} × 6.022 × 10²³ = {N} {k}.",
  "t3":"Ask: counting one particle every second, how long would it take? About {y} years; the universe is only about 1.4 × 10¹⁰ years old.",
  "t4.salt":"A teaspoon holds about 6 g of salt, about 0.1 mol. Each unit is one Na⁺ ion and one Cl⁻ ion.",
  "t4.water":"18 g of water (18 mL) is one mole. A 180 mL glass holds 10 mol of water molecules.",
  "t4.tea":"A sugar molecule is heavy (342 g/mol), so a spoonful is only about 0.01 mol, yet still about 10²¹ molecules.",
  "t4.ring":"1 carat = 0.2 g. A diamond is pure carbon: every atom is bonded to four others.",
  "c.bag":"1 bag = {u} mol = {N} particles","c.ruler":"how many particles? (each step = × 10)","c.onemol":"1 mol",
  "q1":"On the board: {m} g of {s} ({f}). How many moles is that, and how many particles?",
  "s1a":"Molar mass of {f}: M = {c} = {M} g/mol",
  "s1b":"n = m ÷ M = {m} ÷ {M} = {n} mol",
  "s1c":"N = n × Nₐ = {n} × 6.022 × 10²³ = {N}",
  "a1":"n = {n} mol, N = {N} particles",
  "q2":"How many moles and how many molecules are in {m} g of water (H₂O, M = 18 g/mol)?",
  "q3":"What is the mass of {n} mol of carbon dioxide?",
  "s3b":"m = n × M = {n} × {M} = {m} g",
  "q4":"An iron nail contains {N} iron atoms. How many moles is that, and what is its mass (Fe, M = 56 g/mol)?",
  "s4a":"n = N ÷ Nₐ = {N} ÷ (6.022 × 10²³) = {n} mol",
  "a4":"n = {n} mol, m = {m} g"
 },
 es:{
   "sw.ex_salt":"Sacas una cucharada de sal.","sw.ex_water":"Sirves un vaso de agua.","sw.ex_tea":"Echas una cucharada de azúcar en el té.","sw.ex_ring":"Un anillo de diamante es carbono puro.","sw.board":"En la pizarra: {m} g (gramos) de {s}.","sw.idea":"Las partículas son demasiado pequeñas para contarlas una a una, así que los químicos las cuentan en paquetes llamados <b>moles</b>, como los huevos por docenas. Un mol son 6.022 × 10²³ partículas (6022 seguido de 20 ceros).","sw.mm":"Un mol de {s} tiene una masa de {M} g (su <b>masa molar</b>, que se halla sumando sus átomos: {mc}).","sw.n":"Número de moles = masa ÷ masa molar = {m} ÷ {M} = <b>{n} mol</b>.","sw.nSmall":"Número de moles = masa ÷ masa molar = {m} ÷ {M} = <b>{n} mol</b> (es decir, {p} mol).","sw.N":"Número de partículas = {n} × 6.022 × 10²³ = <b>{N}</b> {k}. ¡Contando una por segundo tardarías unos {yrs} años!","sw.try":"Pruébalo: elige otra sustancia: partículas más pesadas significan menos moles en la misma masa.",
  "name":"Concepto de mol y masa molar",
  "fsub":"m = masa (g), M = masa molar (g/mol), Nₐ = 6.022 × 10²³ por mol",
  "idea":"El mol es una unidad para contar: 6.022 × 10²³ partículas. Su masa en gramos es igual a la masa de la fórmula, así que masa ÷ masa molar cuenta partículas.",
  "p.sub":"sustancia","p.m":"masa m",
  "ex.salt":"🧂 Cucharada de sal","ex.water":"🥛 Vaso de agua","ex.tea":"🍵 Azúcar en el té","ex.ring":"💍 Anillo de diamante",
  "u.mol":"mol","u.n":"moles","v.sub":"sustancia","v.M":"masa molar M",
  "sb.0":"sal de mesa","sb.1":"agua","sb.2":"azúcar (sacarosa)","sb.3":"carbono (diamante)","sb.4":"dióxido de carbono","sb.5":"hierro",
  "pk.0":"unidades fórmula","pk.1":"moléculas","pk.2":"moléculas","pk.3":"átomos","pk.4":"moléculas","pk.5":"átomos",
  "t1":"{m} g ÷ {M} g/mol = {n} moles de {s}.",
  "t2":"Un mol son 6.022 × 10²³ partículas, así que N = {n} × 6.022 × 10²³ = {N} {k}.",
  "t3":"Pregunta: contando una partícula por segundo, ¿cuánto tardarías? Unos {y} años; el universo tiene solo unos 1.4 × 10¹⁰ años.",
  "t4.salt":"Una cucharadita lleva unos 6 g de sal, unos 0.1 mol. Cada unidad es un ion Na⁺ y un ion Cl⁻.",
  "t4.water":"18 g de agua (18 mL) son un mol. Un vaso de 180 mL tiene 10 mol de moléculas de agua.",
  "t4.tea":"La molécula de azúcar es pesada (342 g/mol), así que una cucharada es solo unos 0.01 mol, pero aun así unas 10²¹ moléculas.",
  "t4.ring":"1 quilate = 0.2 g. El diamante es carbono puro: cada átomo está unido a otros cuatro.",
  "c.bag":"1 bolsa = {u} moles = {N} partículas","c.ruler":"¿cuántas partículas? (cada paso = × 10)","c.onemol":"un mol",
  "q1":"En la pizarra: {m} g de {s} ({f}). ¿Cuántos moles son y cuántas partículas?",
  "s1a":"Masa molar de {f}: M = {c} = {M} g/mol",
  "s1b":"n = m ÷ M = {m} ÷ {M} = {n} moles",
  "s1c":"N = n × Nₐ = {n} × 6.022 × 10²³ = {N}",
  "a1":"n = {n} moles, N = {N} partículas",
  "q2":"¿Cuántos moles y cuántas moléculas hay en {m} g de agua (H₂O, M = 18 g/mol)?",
  "q3":"¿Cuál es la masa de {n} mol de dióxido de carbono?",
  "s3b":"m = n × M = {n} × {M} = {m} g",
  "q4":"Un clavo de hierro contiene {N} átomos de hierro. ¿Cuántos moles son y cuál es su masa (Fe, M = 56 g/mol)?",
  "s4a":"n = N ÷ Nₐ = {N} ÷ (6.022 × 10²³) = {n} moles",
  "a4":"n = {n} moles, m = {m} g"
 },
 hi:{
   "sw.ex_salt":"तुम एक चम्मच नमक लेते हो।","sw.ex_water":"तुम एक गिलास पानी डालते हो।","sw.ex_tea":"तुम चाय में एक चम्मच चीनी घोलते हो।","sw.ex_ring":"हीरे की अंगूठी शुद्ध कार्बन है।","sw.board":"बोर्ड पर: {m} g (ग्राम) {s}।","sw.idea":"कण इतने छोटे हैं कि एक-एक करके गिने नहीं जा सकते, इसलिए रसायनज्ञ उन्हें <b>मोल</b> नाम के पैकेटों में गिनते हैं, जैसे अंडे दर्जन में। एक मोल = 6.022 × 10²³ कण (6022 के बाद 20 शून्य)।","sw.mm":"{s} के एक मोल का द्रव्यमान {M} g है (इसका <b>मोलर द्रव्यमान</b>, जो इसके परमाणुओं को जोड़कर मिलता है: {mc})।","sw.n":"मोलों की संख्या = द्रव्यमान ÷ मोलर द्रव्यमान = {m} ÷ {M} = <b>{n} मोल</b>।","sw.nSmall":"मोलों की संख्या = द्रव्यमान ÷ मोलर द्रव्यमान = {m} ÷ {M} = <b>{n} मोल</b> (यानी {p} मोल)।","sw.N":"कणों की संख्या = {n} × 6.022 × 10²³ = <b>{N}</b> {k}। हर सेकंड एक गिनो तो लगभग {yrs} साल लगेंगे!","sw.try":"करके देखो: दूसरा पदार्थ चुनो: भारी कणों का अर्थ है उसी द्रव्यमान में कम मोल।",
  "name":"मोल संकल्पना और मोलर द्रव्यमान",
  "fsub":"m = द्रव्यमान (g), M = मोलर द्रव्यमान (g/मोल), Nₐ = 6.022 × 10²³ प्रति मोल",
  "idea":"मोल गिनने की इकाई है: 6.022 × 10²³ कण। ग्राम में इसका द्रव्यमान सूत्र द्रव्यमान के बराबर होता है, इसलिए द्रव्यमान ÷ मोलर द्रव्यमान से कण गिने जाते हैं।",
  "p.sub":"पदार्थ","p.m":"द्रव्यमान m",
  "ex.salt":"🧂 चम्मच भर नमक","ex.water":"🥛 गिलास भर पानी","ex.tea":"🍵 चाय में चीनी","ex.ring":"💍 हीरे की अंगूठी",
  "u.mol":"मोल","u.n":"मोल","v.sub":"पदार्थ","v.M":"मोलर द्रव्यमान M",
  "sb.0":"खाने का नमक","sb.1":"पानी","sb.2":"चीनी (सुक्रोज़)","sb.3":"कार्बन (हीरा)","sb.4":"कार्बन डाइऑक्साइड","sb.5":"लोहा",
  "pk.0":"सूत्र इकाइयाँ","pk.1":"अणु","pk.2":"अणु","pk.3":"परमाणु","pk.4":"अणु","pk.5":"परमाणु",
  "t1":"{m} g ÷ {M} g/मोल = {n} मोल {s}।",
  "t2":"एक मोल में 6.022 × 10²³ कण होते हैं, इसलिए N = {n} × 6.022 × 10²³ = {N} {k}।",
  "t3":"पूछिए: हर सेकंड एक कण गिनें, तो कितना समय लगेगा? लगभग {y} वर्ष; ब्रह्मांड की आयु केवल लगभग 1.4 × 10¹⁰ वर्ष है।",
  "t4.salt":"एक छोटे चम्मच में लगभग 6 g नमक, यानी लगभग 0.1 मोल आता है। हर इकाई में एक Na⁺ आयन और एक Cl⁻ आयन होता है।",
  "t4.water":"18 g पानी (18 mL) एक मोल है। 180 mL के गिलास में 10 मोल पानी के अणु होते हैं।",
  "t4.tea":"चीनी का अणु भारी है (342 g/मोल), इसलिए एक चम्मच केवल लगभग 0.01 मोल है, फिर भी लगभग 10²¹ अणु।",
  "t4.ring":"1 कैरेट = 0.2 g। हीरा शुद्ध कार्बन है: हर परमाणु चार अन्य परमाणुओं से जुड़ा है।",
  "c.bag":"1 थैला = {u} मोल = {N} कण","c.ruler":"कितने कण? (हर कदम = × 10)","c.onemol":"1 मोल",
  "q1":"बोर्ड पर: {m} g {s} ({f})। यह कितने मोल है, और कितने कण?",
  "s1a":"{f} का मोलर द्रव्यमान: M = {c} = {M} g/मोल",
  "s1b":"n = m ÷ M = {m} ÷ {M} = {n} मोल",
  "s1c":"N = n × Nₐ = {n} × 6.022 × 10²³ = {N}",
  "a1":"n = {n} मोल, N = {N} कण",
  "q2":"{m} g पानी (H₂O, M = 18 g/मोल) में कितने मोल और कितने अणु हैं?",
  "q3":"{n} मोल कार्बन डाइऑक्साइड का द्रव्यमान कितना है?",
  "s3b":"m = n × M = {n} × {M} = {m} g",
  "q4":"लोहे की एक कील में {N} लोहे के परमाणु हैं। यह कितने मोल है, और इसका द्रव्यमान कितना है (Fe, M = 56 g/मोल)?",
  "s4a":"n = N ÷ Nₐ = {N} ÷ (6.022 × 10²³) = {n} मोल",
  "a4":"n = {n} मोल, m = {m} g"
 },
 te:{
   "sw.ex_salt":"నువ్వు ఒక చెంచా ఉప్పు తీసుకుంటావు.","sw.ex_water":"నువ్వు ఒక గ్లాసు నీరు పోస్తావు.","sw.ex_tea":"నువ్వు టీలో ఒక చెంచా చక్కెర కలుపుతావు.","sw.ex_ring":"వజ్రపు ఉంగరం శుద్ధమైన కార్బన్.","sw.board":"బోర్డుపై: {m} g (గ్రాములు) {s}.","sw.idea":"కణాలు ఒక్కొక్కటిగా లెక్కించలేనంత చిన్నవి, కాబట్టి రసాయన శాస్త్రవేత్తలు వాటిని <b>మోల్‌లు</b> అనే పొట్లాలుగా లెక్కిస్తారు, గుడ్లను డజన్లలో లెక్కించినట్టు. ఒక మోల్ = 6.022 × 10²³ కణాలు (6022 తర్వాత 20 సున్నాలు).","sw.mm":"ఒక మోల్ {s} ద్రవ్యరాశి {M} g (దాని <b>మోలార్ ద్రవ్యరాశి</b>, దాని పరమాణువులను కూడితే వస్తుంది: {mc}).","sw.n":"మోల్‌ల సంఖ్య = ద్రవ్యరాశి ÷ మోలార్ ద్రవ్యరాశి = {m} ÷ {M} = <b>{n} మోల్</b>.","sw.nSmall":"మోల్‌ల సంఖ్య = ద్రవ్యరాశి ÷ మోలార్ ద్రవ్యరాశి = {m} ÷ {M} = <b>{n} మోల్</b> (అంటే {p} మోల్).","sw.N":"కణాల సంఖ్య = {n} × 6.022 × 10²³ = <b>{N}</b> {k}. సెకనుకు ఒకటి లెక్కిస్తే సుమారు {yrs} సంవత్సరాలు పడుతుంది!","sw.try":"ప్రయత్నించు: వేరే పదార్థాన్ని ఎంచుకో: బరువైన కణాలు అంటే అదే ద్రవ్యరాశిలో తక్కువ మోల్‌లు.",
  "name":"మోల్ భావన, మోలార్ ద్రవ్యరాశి",
  "fsub":"m = ద్రవ్యరాశి (g), M = మోలార్ ద్రవ్యరాశి (g/మోల్), Nₐ = ఒక మోల్‌కు 6.022 × 10²³",
  "idea":"మోల్ లెక్కించే ప్రమాణం: 6.022 × 10²³ కణాలు. గ్రాములలో దాని ద్రవ్యరాశి సూత్ర ద్రవ్యరాశికి సమానం, కాబట్టి ద్రవ్యరాశి ÷ మోలార్ ద్రవ్యరాశి కణాలను లెక్కిస్తుంది.",
  "p.sub":"పదార్థం","p.m":"ద్రవ్యరాశి m",
  "ex.salt":"🧂 చెంచా ఉప్పు","ex.water":"🥛 గ్లాసు నీరు","ex.tea":"🍵 టీలో చక్కెర","ex.ring":"💍 వజ్రపు ఉంగరం",
  "u.mol":"మోల్","u.n":"మోల్","v.sub":"పదార్థం","v.M":"మోలార్ ద్రవ్యరాశి M",
  "sb.0":"వంట ఉప్పు","sb.1":"నీరు","sb.2":"చక్కెర (సుక్రోజ్)","sb.3":"కార్బన్ (వజ్రం)","sb.4":"కార్బన్ డయాక్సైడ్","sb.5":"ఇనుము",
  "pk.0":"సూత్ర ప్రమాణాలు","pk.1":"అణువులు","pk.2":"అణువులు","pk.3":"పరమాణువులు","pk.4":"అణువులు","pk.5":"పరమాణువులు",
  "t1":"{m} g ÷ {M} g/మోల్ = {n} మోల్ {s}.",
  "t2":"ఒక మోల్‌లో 6.022 × 10²³ కణాలు ఉంటాయి, కాబట్టి N = {n} × 6.022 × 10²³ = {N} {k}.",
  "t3":"అడగండి: సెకనుకు ఒక కణం చొప్పున లెక్కిస్తే ఎంత కాలం పడుతుంది? సుమారు {y} సంవత్సరాలు; విశ్వం వయస్సు సుమారు 1.4 × 10¹⁰ సంవత్సరాలే.",
  "t4.salt":"ఒక చిన్న చెంచాలో సుమారు 6 g ఉప్పు, అంటే సుమారు 0.1 మోల్. ప్రతి ప్రమాణంలో ఒక Na⁺ అయాన్, ఒక Cl⁻ అయాన్ ఉంటాయి.",
  "t4.water":"18 g నీరు (18 mL) ఒక మోల్. 180 mL గ్లాసులో 10 మోల్ నీటి అణువులు ఉంటాయి.",
  "t4.tea":"చక్కెర అణువు బరువైనది (342 g/మోల్), కాబట్టి ఒక చెంచా సుమారు 0.01 మోల్ మాత్రమే, అయినా సుమారు 10²¹ అణువులు.",
  "t4.ring":"1 క్యారెట్ = 0.2 g. వజ్రం స్వచ్ఛమైన కార్బన్: ప్రతి పరమాణువు మరో నాలుగింటితో బంధించబడి ఉంటుంది.",
  "c.bag":"1 సంచి = {u} మోల్ = {N} కణాలు","c.ruler":"ఎన్ని కణాలు? (ప్రతి అడుగు = × 10)","c.onemol":"1 మోల్",
  "q1":"బోర్డుపై: {m} g {s} ({f}). ఇది ఎన్ని మోల్‌లు, ఎన్ని కణాలు?",
  "s1a":"{f} మోలార్ ద్రవ్యరాశి: M = {c} = {M} g/మోల్",
  "s1b":"n = m ÷ M = {m} ÷ {M} = {n} మోల్",
  "s1c":"N = n × Nₐ = {n} × 6.022 × 10²³ = {N}",
  "a1":"n = {n} మోల్, N = {N} కణాలు",
  "q2":"{m} g నీటిలో (H₂O, M = 18 g/మోల్) ఎన్ని మోల్‌లు, ఎన్ని అణువులు ఉన్నాయి?",
  "q3":"{n} మోల్ కార్బన్ డయాక్సైడ్ ద్రవ్యరాశి ఎంత?",
  "s3b":"m = n × M = {n} × {M} = {m} g",
  "q4":"ఒక ఇనుప మేకులో {N} ఇనుప పరమాణువులు ఉన్నాయి. ఇది ఎన్ని మోల్‌లు, దాని ద్రవ్యరాశి ఎంత (Fe, M = 56 g/మోల్)?",
  "s4a":"n = N ÷ Nₐ = {N} ÷ (6.022 × 10²³) = {n} మోల్",
  "a4":"n = {n} మోల్, m = {m} g"
 },
 ta:{
   "sw.ex_salt":"நீ ஒரு கரண்டி உப்பு எடுக்கிறாய்.","sw.ex_water":"நீ ஒரு குவளை நீர் ஊற்றுகிறாய்.","sw.ex_tea":"நீ தேநீரில் ஒரு கரண்டி சர்க்கரை கலக்கிறாய்.","sw.ex_ring":"வைர மோதிரம் தூய கார்பன்.","sw.board":"பலகையில்: {m} g (கிராம்) {s}.","sw.idea":"துகள்கள் ஒவ்வொன்றாக எண்ண முடியாத அளவு சிறியவை, எனவே வேதியியலாளர்கள் அவற்றை <b>மோல்கள்</b> எனப்படும் பொதிகளாக எண்ணுகிறார்கள், முட்டைகளை டஜன்களாக எண்ணுவது போல. ஒரு மோல் = 6.022 × 10²³ துகள்கள் (6022 க்குப் பின் 20 பூஜ்யங்கள்).","sw.mm":"ஒரு மோல் {s} இன் நிறை {M} g (அதன் <b>மோலார் நிறை</b>, அதன் அணுக்களைக் கூட்டினால் கிடைக்கும்: {mc}).","sw.n":"மோல்களின் எண்ணிக்கை = நிறை ÷ மோலார் நிறை = {m} ÷ {M} = <b>{n} மோல்</b>.","sw.nSmall":"மோல்களின் எண்ணிக்கை = நிறை ÷ மோலார் நிறை = {m} ÷ {M} = <b>{n} மோல்</b> (அதாவது {p} மோல்).","sw.N":"துகள்களின் எண்ணிக்கை = {n} × 6.022 × 10²³ = <b>{N}</b> {k}. வினாடிக்கு ஒன்று எண்ணினால் சுமார் {yrs} ஆண்டுகள் ஆகும்!","sw.try":"செய்து பார்: வேறு பொருளைத் தேர்ந்தெடு: கனமான துகள்கள் என்றால் அதே நிறையில் குறைவான மோல்கள்.",
  "name":"மோல் கருத்து மற்றும் மோலார் நிறை",
  "fsub":"m = நிறை (g), M = மோலார் நிறை (g/மோல்), Nₐ = ஒரு மோலுக்கு 6.022 × 10²³",
  "idea":"மோல் என்பது எண்ணும் அலகு: 6.022 × 10²³ துகள்கள். கிராமில் அதன் நிறை வாய்பாட்டு நிறைக்குச் சமம், எனவே நிறை ÷ மோலார் நிறை துகள்களை எண்ணுகிறது.",
  "p.sub":"பொருள்","p.m":"நிறை m",
  "ex.salt":"🧂 ஒரு கரண்டி உப்பு","ex.water":"🥛 ஒரு குவளை தண்ணீர்","ex.tea":"🍵 தேநீரில் சர்க்கரை","ex.ring":"💍 வைர மோதிரம்",
  "u.mol":"மோல்","u.n":"மோல்","v.sub":"பொருள்","v.M":"மோலார் நிறை M",
  "sb.0":"சமையல் உப்பு","sb.1":"நீர்","sb.2":"சர்க்கரை (சுக்ரோஸ்)","sb.3":"கார்பன் (வைரம்)","sb.4":"கார்பன் டை ஆக்சைடு","sb.5":"இரும்பு",
  "pk.0":"வாய்பாட்டு அலகுகள்","pk.1":"மூலக்கூறுகள்","pk.2":"மூலக்கூறுகள்","pk.3":"அணுக்கள்","pk.4":"மூலக்கூறுகள்","pk.5":"அணுக்கள்",
  "t1":"{m} g ÷ {M} g/மோல் = {n} மோல் {s}.",
  "t2":"ஒரு மோலில் 6.022 × 10²³ துகள்கள், எனவே N = {n} × 6.022 × 10²³ = {N} {k}.",
  "t3":"கேளுங்கள்: நொடிக்கு ஒரு துகள் என எண்ணினால் எவ்வளவு காலம் ஆகும்? சுமார் {y} ஆண்டுகள்; பிரபஞ்சத்தின் வயது சுமார் 1.4 × 10¹⁰ ஆண்டுகள் மட்டுமே.",
  "t4.salt":"ஒரு தேக்கரண்டியில் சுமார் 6 g உப்பு, அதாவது சுமார் 0.1 மோல். ஒவ்வொரு அலகிலும் ஒரு Na⁺ அயனி, ஒரு Cl⁻ அயனி.",
  "t4.water":"18 g நீர் (18 mL) ஒரு மோல். 180 mL குவளையில் 10 மோல் நீர் மூலக்கூறுகள் உள்ளன.",
  "t4.tea":"சர்க்கரை மூலக்கூறு கனமானது (342 g/மோல்), எனவே ஒரு கரண்டி சுமார் 0.01 மோல் மட்டுமே, இருந்தும் சுமார் 10²¹ மூலக்கூறுகள்.",
  "t4.ring":"1 காரட் = 0.2 g. வைரம் தூய கார்பன்: ஒவ்வொரு அணுவும் மற்ற நான்கு அணுக்களுடன் பிணைந்துள்ளது.",
  "c.bag":"1 பை = {u} மோல் = {N} துகள்கள்","c.ruler":"எத்தனை துகள்கள்? (ஒவ்வொரு படியும் = × 10)","c.onemol":"1 மோல்",
  "q1":"பலகையில்: {m} g {s} ({f}). இது எத்தனை மோல், எத்தனை துகள்கள்?",
  "s1a":"{f} இன் மோலார் நிறை: M = {c} = {M} g/மோல்",
  "s1b":"n = m ÷ M = {m} ÷ {M} = {n} மோல்",
  "s1c":"N = n × Nₐ = {n} × 6.022 × 10²³ = {N}",
  "a1":"n = {n} மோல், N = {N} துகள்கள்",
  "q2":"{m} g நீரில் (H₂O, M = 18 g/மோல்) எத்தனை மோல், எத்தனை மூலக்கூறுகள் உள்ளன?",
  "q3":"{n} மோல் கார்பன் டை ஆக்சைடின் நிறை என்ன?",
  "s3b":"m = n × M = {n} × {M} = {m} g",
  "q4":"ஓர் இரும்பு ஆணியில் {N} இரும்பு அணுக்கள் உள்ளன. இது எத்தனை மோல், அதன் நிறை என்ன (Fe, M = 56 g/மோல்)?",
  "s4a":"n = N ÷ Nₐ = {N} ÷ (6.022 × 10²³) = {n} மோல்",
  "a4":"n = {n} மோல், m = {m} g"
 },
 kn:{
   "sw.ex_salt":"ನೀನು ಒಂದು ಚಮಚ ಉಪ್ಪು ತೆಗೆದುಕೊಳ್ಳುತ್ತೀಯ.","sw.ex_water":"ನೀನು ಒಂದು ಲೋಟ ನೀರು ಸುರಿಯುತ್ತೀಯ.","sw.ex_tea":"ನೀನು ಚಹಾದಲ್ಲಿ ಒಂದು ಚಮಚ ಸಕ್ಕರೆ ಬೆರೆಸುತ್ತೀಯ.","sw.ex_ring":"ವಜ್ರದ ಉಂಗುರ ಶುದ್ಧ ಇಂಗಾಲ.","sw.board":"ಫಲಕದಲ್ಲಿ: {m} g (ಗ್ರಾಂ) {s}.","sw.idea":"ಕಣಗಳು ಒಂದೊಂದಾಗಿ ಎಣಿಸಲಾಗದಷ್ಟು ಚಿಕ್ಕವು, ಆದ್ದರಿಂದ ರಸಾಯನಶಾಸ್ತ್ರಜ್ಞರು ಅವನ್ನು <b>ಮೋಲ್‌ಗಳು</b> ಎಂಬ ಪೊಟ್ಟಣಗಳಲ್ಲಿ ಎಣಿಸುತ್ತಾರೆ, ಮೊಟ್ಟೆಗಳನ್ನು ಡಜನ್‌ಗಳಲ್ಲಿ ಎಣಿಸಿದಂತೆ. ಒಂದು ಮೋಲ್ = 6.022 × 10²³ ಕಣಗಳು (6022 ರ ನಂತರ 20 ಸೊನ್ನೆಗಳು).","sw.mm":"ಒಂದು ಮೋಲ್ {s} ನ ದ್ರವ್ಯರಾಶಿ {M} g (ಅದರ <b>ಮೋಲಾರ್ ದ್ರವ್ಯರಾಶಿ</b>, ಅದರ ಪರಮಾಣುಗಳನ್ನು ಕೂಡಿಸಿದರೆ ಸಿಗುತ್ತದೆ: {mc}).","sw.n":"ಮೋಲ್‌ಗಳ ಸಂಖ್ಯೆ = ದ್ರವ್ಯರಾಶಿ ÷ ಮೋಲಾರ್ ದ್ರವ್ಯರಾಶಿ = {m} ÷ {M} = <b>{n} ಮೋಲ್</b>.","sw.nSmall":"ಮೋಲ್‌ಗಳ ಸಂಖ್ಯೆ = ದ್ರವ್ಯರಾಶಿ ÷ ಮೋಲಾರ್ ದ್ರವ್ಯರಾಶಿ = {m} ÷ {M} = <b>{n} ಮೋಲ್</b> (ಅಂದರೆ {p} ಮೋಲ್).","sw.N":"ಕಣಗಳ ಸಂಖ್ಯೆ = {n} × 6.022 × 10²³ = <b>{N}</b> {k}. ಸೆಕೆಂಡಿಗೆ ಒಂದರಂತೆ ಎಣಿಸಿದರೆ ಸುಮಾರು {yrs} ವರ್ಷಗಳು ಬೇಕು!","sw.try":"ಮಾಡಿ ನೋಡು: ಬೇರೆ ವಸ್ತುವನ್ನು ಆರಿಸು: ಭಾರವಾದ ಕಣಗಳು ಎಂದರೆ ಅದೇ ದ್ರವ್ಯರಾಶಿಯಲ್ಲಿ ಕಡಿಮೆ ಮೋಲ್‌ಗಳು.",
  "name":"ಮೋಲ್ ಪರಿಕಲ್ಪನೆ ಮತ್ತು ಮೋಲಾರ್ ರಾಶಿ",
  "fsub":"m = ರಾಶಿ (g), M = ಮೋಲಾರ್ ರಾಶಿ (g/ಮೋಲ್), Nₐ = ಪ್ರತಿ ಮೋಲ್‌ಗೆ 6.022 × 10²³",
  "idea":"ಮೋಲ್ ಎಣಿಸುವ ಏಕಮಾನ: 6.022 × 10²³ ಕಣಗಳು. ಗ್ರಾಂನಲ್ಲಿ ಅದರ ರಾಶಿ ಸೂತ್ರ ರಾಶಿಗೆ ಸಮ, ಆದ್ದರಿಂದ ರಾಶಿ ÷ ಮೋಲಾರ್ ರಾಶಿ ಕಣಗಳನ್ನು ಎಣಿಸುತ್ತದೆ.",
  "p.sub":"ವಸ್ತು","p.m":"ರಾಶಿ m",
  "ex.salt":"🧂 ಒಂದು ಚಮಚ ಉಪ್ಪು","ex.water":"🥛 ಒಂದು ಲೋಟ ನೀರು","ex.tea":"🍵 ಚಹಾದಲ್ಲಿ ಸಕ್ಕರೆ","ex.ring":"💍 ವಜ್ರದ ಉಂಗುರ",
  "u.mol":"ಮೋಲ್","u.n":"ಮೋಲ್","v.sub":"ವಸ್ತು","v.M":"ಮೋಲಾರ್ ರಾಶಿ M",
  "sb.0":"ಅಡುಗೆ ಉಪ್ಪು","sb.1":"ನೀರು","sb.2":"ಸಕ್ಕರೆ (ಸುಕ್ರೋಸ್)","sb.3":"ಇಂಗಾಲ (ವಜ್ರ)","sb.4":"ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್","sb.5":"ಕಬ್ಬಿಣ",
  "pk.0":"ಸೂತ್ರ ಘಟಕಗಳು","pk.1":"ಅಣುಗಳು","pk.2":"ಅಣುಗಳು","pk.3":"ಪರಮಾಣುಗಳು","pk.4":"ಅಣುಗಳು","pk.5":"ಪರಮಾಣುಗಳು",
  "t1":"{m} g ÷ {M} g/ಮೋಲ್ = {n} ಮೋಲ್ {s}.",
  "t2":"ಒಂದು ಮೋಲ್‌ನಲ್ಲಿ 6.022 × 10²³ ಕಣಗಳು, ಆದ್ದರಿಂದ N = {n} × 6.022 × 10²³ = {N} {k}.",
  "t3":"ಕೇಳಿ: ಸೆಕೆಂಡಿಗೆ ಒಂದು ಕಣದಂತೆ ಎಣಿಸಿದರೆ ಎಷ್ಟು ಸಮಯ ಬೇಕು? ಸುಮಾರು {y} ವರ್ಷಗಳು; ವಿಶ್ವದ ವಯಸ್ಸು ಸುಮಾರು 1.4 × 10¹⁰ ವರ್ಷಗಳು ಮಾತ್ರ.",
  "t4.salt":"ಒಂದು ಚಿಕ್ಕ ಚಮಚದಲ್ಲಿ ಸುಮಾರು 6 g ಉಪ್ಪು, ಅಂದರೆ ಸುಮಾರು 0.1 ಮೋಲ್. ಪ್ರತಿ ಘಟಕದಲ್ಲಿ ಒಂದು Na⁺ ಅಯಾನು, ಒಂದು Cl⁻ ಅಯಾನು.",
  "t4.water":"18 g ನೀರು (18 mL) ಒಂದು ಮೋಲ್. 180 mL ಲೋಟದಲ್ಲಿ 10 ಮೋಲ್ ನೀರಿನ ಅಣುಗಳಿವೆ.",
  "t4.tea":"ಸಕ್ಕರೆಯ ಅಣು ಭಾರವಾದುದು (342 g/ಮೋಲ್), ಆದ್ದರಿಂದ ಒಂದು ಚಮಚ ಸುಮಾರು 0.01 ಮೋಲ್ ಮಾತ್ರ, ಆದರೂ ಸುಮಾರು 10²¹ ಅಣುಗಳು.",
  "t4.ring":"1 ಕ್ಯಾರೆಟ್ = 0.2 g. ವಜ್ರ ಶುದ್ಧ ಇಂಗಾಲ: ಪ್ರತಿ ಪರಮಾಣು ಇತರ ನಾಲ್ಕರೊಂದಿಗೆ ಬಂಧಿತವಾಗಿದೆ.",
  "c.bag":"1 ಚೀಲ = {u} ಮೋಲ್ = {N} ಕಣಗಳು","c.ruler":"ಎಷ್ಟು ಕಣಗಳು? (ಪ್ರತಿ ಹೆಜ್ಜೆ = × 10)","c.onemol":"1 ಮೋಲ್",
  "q1":"ಫಲಕದಲ್ಲಿ: {m} g {s} ({f}). ಇದು ಎಷ್ಟು ಮೋಲ್, ಎಷ್ಟು ಕಣಗಳು?",
  "s1a":"{f} ನ ಮೋಲಾರ್ ರಾಶಿ: M = {c} = {M} g/ಮೋಲ್",
  "s1b":"n = m ÷ M = {m} ÷ {M} = {n} ಮೋಲ್",
  "s1c":"N = n × Nₐ = {n} × 6.022 × 10²³ = {N}",
  "a1":"n = {n} ಮೋಲ್, N = {N} ಕಣಗಳು",
  "q2":"{m} g ನೀರಿನಲ್ಲಿ (H₂O, M = 18 g/ಮೋಲ್) ಎಷ್ಟು ಮೋಲ್ ಮತ್ತು ಎಷ್ಟು ಅಣುಗಳಿವೆ?",
  "q3":"{n} ಮೋಲ್ ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್‌ನ ರಾಶಿ ಎಷ್ಟು?",
  "s3b":"m = n × M = {n} × {M} = {m} g",
  "q4":"ಒಂದು ಕಬ್ಬಿಣದ ಮೊಳೆಯಲ್ಲಿ {N} ಕಬ್ಬಿಣದ ಪರಮಾಣುಗಳಿವೆ. ಇದು ಎಷ್ಟು ಮೋಲ್, ಅದರ ರಾಶಿ ಎಷ್ಟು (Fe, M = 56 g/ಮೋಲ್)?",
  "s4a":"n = N ÷ Nₐ = {N} ÷ (6.022 × 10²³) = {n} ಮೋಲ್",
  "a4":"n = {n} ಮೋಲ್, m = {m} g"
 }
},
kw:{
  en:{law:["mole","moles","molar mass","avogadro","molecules","how many atoms","how many particles","g/mol"],
    ex:{salt:["salt","teaspoon","spoon","nacl","sodium chloride"],water:["glass of water","water molecules","molecules of water","h2o"],tea:["sugar","tea","sucrose"," chai"],ring:["diamond","ring","carat"]},
    param:{m:["mass"]},
    iron:["iron","nail"],co2:["co2","co₂","carbon dioxide"],sugar:["sugar","sucrose"],salt:["salt","nacl","sodium chloride"],carbon:["diamond","carbon","graphite"],water:["water","h2o","h₂o"],gram:["gram"]},
  es:{law:["mol ","moles","masa molar","avogadro","moléculas","átomos","partículas"],
    ex:{salt:["de sal","cucharadita","cloruro de sodio"],water:["vaso de agua","moléculas de agua"],tea:["azúcar","taza de té","sacarosa"],ring:["diamante","anillo","quilate"]},
    param:{m:["masa"]},
    iron:["hierro","clavo"],co2:["dióxido de carbono"],sugar:["azúcar","sacarosa"],salt:["de sal","cloruro de sodio"],carbon:["diamante","carbono","grafito"],water:["agua"],gram:["gramo"]},
  hi:{law:["मोल","मोलर द्रव्यमान","आवोगाद्रो","अवोगाद्रो","अणु","परमाणु"],
    ex:{salt:["नमक","चम्मच"],water:["पानी का गिलास","गिलास पानी","गिलास भर पानी","पानी के अणु"],tea:["चाय","चीनी","शक्कर"],ring:["हीरा","हीरे","अंगूठी","कैरेट"]},
    param:{m:["द्रव्यमान"]},
    iron:["लोहा","लोहे","कील"],co2:["कार्बन डाइऑक्साइड"],sugar:["चीनी","शक्कर"],salt:["नमक"],carbon:["हीरा","हीरे","कार्बन","ग्रेफाइट"],water:["पानी","जल"],gram:["ग्राम"]},
  te:{law:["మోల్","మోలార్ ద్రవ్యరాశి","అవగాడ్రో","అణువు","పరమాణువు"],
    ex:{salt:["ఉప్పు","చెంచా"],water:["గ్లాసు నీ","నీటి అణువు","నీరు"],tea:["టీలో","టీ కప్పు","చాయ్","చక్కెర","పంచదార"],ring:["వజ్ర","ఉంగరం","క్యారెట్"]},
    param:{m:["ద్రవ్యరాశి"]},
    iron:["ఇనుము","ఇనుప","మేకు"],co2:["కార్బన్ డయాక్సైడ్"],sugar:["చక్కెర","పంచదార"],salt:["ఉప్పు"],carbon:["వజ్ర","కార్బన్","గ్రాఫైట్"],water:["నీరు","నీటి"],gram:["గ్రాము","గ్రాం"]},
  ta:{law:["மோல்","மோலார் நிறை","அவகாட்ரோ","மூலக்கூறு","அணுக்கள்","துகள்கள்"],
    ex:{salt:["உப்பு","தேக்கரண்டி"],water:["குவளை தண்ணீர்","குவளை நீர்","நீர் மூலக்கூறு"],tea:["தேநீர்","சர்க்கரை","சீனி"],ring:["வைர","மோதிர","காரட்"]},
    param:{m:["நிறை"]},
    iron:["இரும்பு","ஆணி"],co2:["கார்பன் டை ஆக்சைடு"],sugar:["சர்க்கரை","சீனி"],salt:["உப்பு"],carbon:["வைர","கார்பன்","கிராஃபைட்"],water:["தண்ணீர்","நீர்"],gram:["கிராம்"]},
  kn:{law:["ಮೋಲ್","ಮೋಲಾರ್ ರಾಶಿ","ಅವೊಗಾಡ್ರೊ","ಅಣು","ಪರಮಾಣು"],
    ex:{salt:["ಉಪ್ಪು","ಚಮಚ"],water:["ಲೋಟ ನೀರು","ನೀರಿನ ಲೋಟ","ನೀರಿನ ಅಣು"],tea:["ಚಹಾ","ಸಕ್ಕರೆ"],ring:["ವಜ್ರ","ಉಂಗುರ","ಕ್ಯಾರೆಟ್"]},
    param:{m:["ರಾಶಿ"]},
    iron:["ಕಬ್ಬಿಣ","ಮೊಳೆ"],co2:["ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್","ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್"],sugar:["ಸಕ್ಕರೆ"],salt:["ಉಪ್ಪು"],carbon:["ವಜ್ರ","ಇಂಗಾಲ","ಕಾರ್ಬನ್","ಗ್ರಾಫೈಟ್"],water:["ನೀರು","ನೀರಿನ"],gram:["ಗ್ರಾಂ","ಗ್ರಾಮ್"]}
}
});
})(window.TB);
