// Ecosystem Productivity & Energy Flow (GPP, NPP) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick}=TB;
const ID='productivity', tx=TB.tr(ID);
// Plants capture a share e of the sunlight S as gross primary productivity GPP = S × e. They burn a share r of it in their own respiration,
// leaving net primary productivity NPP = GPP × (1 − r): the new plant matter (about 18 kJ per gram of dry mass). Consumers take a share f of NPP.
const KJG=18, TYP=[['forest',2200],['crop',1500],['grass',600],['ocean',125],['desert',90]];
TB.topic({
id:ID, subj:'bio', ord:61, short:'NPP = GPP − R',
hint:[],
route:[{kw:'pp',s:14}],
formula:'NPP = GPP − R = S × e × (1 − r)',
params:{ S:{l:'p.S',u:'MJ/m²',min:1000,max:8000,step:100}, e:{l:'p.e',u:'%',min:0.05,max:3,step:0.05}, r:{l:'p.r',u:'%',min:10,max:90,step:1}, f:{l:'p.f',u:'%',min:1,max:60,step:1} },
examples:[
  {id:'forest',set:{S:5000,e:1.6,r:50,f:7}},
  {id:'crop',set:{S:4500,e:1.2,r:40,f:40}},
  {id:'ocean',set:{S:4000,e:0.12,r:50,f:40}},
  {id:'grass',set:{S:5000,e:0.4,r:45,f:30}}
],
calc(p){ const S=Math.max(0,isFinite(+p.S)?+p.S:5000), e=clamp(isFinite(+p.e)?+p.e:1,0,100), r=clamp(isFinite(+p.r)?+p.r:50,0,100), f=clamp(isFinite(+p.f)?+p.f:10,0,100);
  const G=S*e/100, N=G*(1-r/100), R=G-N, Hc=N*f/100;
  return {S,e,r,f,G,N,R,H:Hc,g:N*1000/KJG}; },
vals(p,r,ex){ const u=' '+tx('u.e');
  return [[tx('p.S'),fmt(r.S)+u],[tx('p.e'),fmt(r.e,2)+' %'],[tx('v.G'),fmt(r.G,1)+u],[tx('v.R'),fmt(r.R,1)+u],[tx('v.N'),fmt(r.N,1)+u],[tx('v.g'),fmt(r.g,0)+' g/m²'],[tx('v.H'),fmt(r.H,2)+u]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], Sv=fmt(r.S), G=fmt(r.G,1), N=fmt(r.N,1), Rr=fmt(r.R,1), S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  out.push(S({forest:'forest',crop:'crop',ocean:'ocean',grass:'grass'}[ex.id]||'here',{S:Sv}));
  out.push(S('idea'));
  out.push(S(r.e<5?'caughtTiny':'caught',{S:Sv,e:fmt(r.e,2),G}));
  out.push(S('burn',{r:fmt(r.r),R:Rr,G,eq:Math.abs((+r.G.toFixed(1))-(+r.R.toFixed(1))-(+r.N.toFixed(1)))<0.05?'=':'≈',N,g:fmt(r.g,0)}));
  out.push(S('eat',{f:fmt(r.f),N,H:fmt(r.H,2)}));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return [tx('t1',{S:fmt(r.S),e:fmt(r.e,2),G:fmt(r.G,1),r:fmt(r.r),N:fmt(r.N,1),g:fmt(r.g,0),f:fmt(r.f),H:fmt(r.H,2)}),tx('t2'),tx('t3.'+ex.id),tx('t4')]; },
draw(c,W,H,p,r,t,ex){
  const fin=t>=999, id=['forest','crop','ocean','grass'].includes(ex.id)?ex.id:'forest', k=fin?1:clamp((t%7)/4,0,1);
  const bg={forest:['#5c9ded','#1b5e20'],crop:['#8ec5ff','#c0a060'],ocean:['#7fc8ff','#0d47a1'],grass:['#9fd3ff','#7cb342']}[id];
  // --- scene ---
  c.save(); c.beginPath(); rr(c,12,12,556,290,14); c.clip(); sky(c,W,H,bg[0],bg[1]);
  const sx=70, sy=60; c.fillStyle='#ffd54f'; c.beginPath(); c.arc(sx,sy,30,0,7); c.fill();
  // sunlight rays: brightness grows with S
  const nr=Math.round(4+r.S/1000); c.strokeStyle='rgba(255,213,79,0.7)'; c.lineWidth=2;
  for(let i=0;i<nr;i++){ const a=0.2+i*1.1/nr, d=((t*60+i*37)%160); c.beginPath(); c.moveTo(sx+Math.cos(a)*(40+d),sy+Math.sin(a)*(40+d)); c.lineTo(sx+Math.cos(a)*(56+d),sy+Math.sin(a)*(56+d)); c.stroke(); }
  const gy=230;
  if(id==='ocean'){ c.fillStyle='#1565c0'; c.fillRect(0,150,580,160); for(let i=0;i<5;i++){ c.strokeStyle='rgba(255,255,255,0.3)'; c.beginPath(); for(let x=0;x<=580;x+=10){ const y=150+i*30+Math.sin(x*0.04+t*2+i)*3; x?c.lineTo(x,y):c.moveTo(x,y); } c.stroke(); }
    const np=Math.round(clamp(10+r.N*4,10,60)); for(let i=0;i<np;i++){ const x=(i*53+t*8)%560, y=160+(i*31)%120+Math.sin(t+i)*4; c.fillStyle='#a5d6a7'; c.beginPath(); c.arc(x,y,2.5,0,7); c.fill(); }
    c.font='24px '+CF; c.textAlign='center'; c.fillText('🐟',400+Math.sin(t)*30,250); c.fillText('🦐',250,210+Math.sin(t*1.5)*6); }
  else { c.fillStyle=id==='crop'?'#8d6e63':id==='grass'?'#689f38':'#2e7d32'; c.fillRect(0,gy,580,80);
    const sz=clamp(Math.sqrt(r.N)*8,8,70);
    if(id==='forest'){ for(let i=0;i<7;i++){ const x=150+i*62, h=sz*1.6+((i*17)%20); c.fillStyle='#4e342e'; c.fillRect(x-5,gy-h,10,h); c.fillStyle=i%2?'#1b5e20':'#2e7d32'; c.beginPath(); c.arc(x,gy-h,sz*0.6+12,0,7); c.fill(); } }
    else if(id==='crop'){ for(let row=0;row<4;row++) for(let i=0;i<14;i++){ const x=130+i*30+row*6, y=gy+8+row*16, h=sz*0.8+6; c.strokeStyle='#9ccc65'; c.lineWidth=2; c.beginPath(); c.moveTo(x,y); c.lineTo(x+Math.sin(t*2+i)*2,y-h); c.stroke(); c.fillStyle='#fdd835'; c.fillRect(x-2,y-h-6,4,8); } }
    else { for(let i=0;i<40;i++){ const x=110+i*11, h=6+sz*0.3+(i%3)*3; c.strokeStyle='#33691e'; c.lineWidth=2; c.beginPath(); c.moveTo(x,gy+4); c.lineTo(x+Math.sin(t+i)*2,gy+4-h); c.stroke(); }
      c.font='30px '+CF; c.textAlign='center'; c.fillText('🐄',300+Math.sin(t*0.5)*40,gy+10); c.fillText('🐐',450,gy+16); } }
  // heat lost in plant respiration: rising wavy lines, more when r is high
  const nh=Math.round(2+r.r/12); for(let i=0;i<nh;i++){ const x=170+i*40, y=gy-40-((t*30+i*23)%80); c.strokeStyle='rgba(255,112,67,0.75)'; c.lineWidth=2; c.beginPath(); for(let j=0;j<5;j++){ const yy=y-j*6; c.lineTo(x+Math.sin(j+t*4)*4,yy); } c.stroke(); }
  c.restore();
  label(c,tx('c.ex.'+id),300,26,THEME.ink,14); label(c,tx('c.sun',{S:fmt(r.S)}),150,110,'#ffb300',12); label(c,tx('c.heat'),420,110,'#ff7043',12);
  // --- energy bars: GPP → R (heat) + NPP → consumers ---
  c.fillStyle=THEME.panel; rr(c,12,312,556,216,14); c.fill();
  const bx=190, bw=360, sc=r.G>0?bw/r.G:0;
  const rows=[[tx('c.G'),r.G,'#66bb6a'],[tx('c.R'),r.R,'#ff7043'],[tx('c.N'),r.N,'#2e7d32'],[tx('c.H'),r.H,'#8d6e63']];
  rows.forEach(([l,v,col],i)=>{ const y=336+i*46, w=Math.max(3,v*sc*clamp(k*1.3-i*0.15,0.05,1)); c.fillStyle=THEME.ink; c.font='800 13px '+CF; c.textAlign='left'; c.fillText(l,24,y+12,160);
    c.fillStyle=col; rr(c,bx,y,Math.min(bw,w),24,Math.min(6,w/2)); c.fill(); c.fillStyle=THEME.ink; c.font='800 12px '+CF; c.textAlign=w>150?'right':'left'; c.fillText(fmt(v,v<10?2:1),w>150?bx+Math.min(bw,w)-6:bx+Math.min(bw,w)+6,y+16); });
  c.fillStyle=THEME.muted; c.font='700 11px '+CF; c.textAlign='left'; c.fillText(tx('c.unit'),24,522,520);
  // --- right: readout and typical ecosystems ---
  readout(c,[tx('c.G')+' = '+fmt(r.S)+' × '+fmt(r.e,2)+' % = '+fmt(r.G,1),tx('c.N')+' = '+fmt(r.G,1)+' × (1 − '+fmt(r.r/100,2)+') = '+fmt(r.N,1),'≈ '+fmt(r.g,0)+' g/m²'],586,14);
  c.fillStyle=THEME.panel; rr(c,586,124,364,404,12); c.fill();
  c.fillStyle=THEME.ink; c.font='800 13px '+CF; c.textAlign='left'; c.fillText(tx('c.typ'),600,148,330);
  const mx=2400; TYP.forEach(([e,v],i)=>{ const y=170+i*50; c.fillStyle=THEME.ink; c.font='700 12px '+CF; c.fillText(tx('c.t.'+e),600,y+10,330);
    c.fillStyle=e===id?THEME.gold:THEME.muted; rr(c,600,y+16,Math.max(4,300*v/mx),14,4); c.fill(); c.fillStyle=THEME.ink; c.font='700 11px '+CF; c.fillText(String(v),606+300*v/mx,y+28); });
  const now=clamp(r.g/mx,0,1.25)*300; c.strokeStyle=THEME.force; c.lineWidth=3; c.beginPath(); c.moveTo(600+Math.min(now,330),164); c.lineTo(600+Math.min(now,330),420); c.stroke();
  label(c,tx('c.now',{g:fmt(r.g,0)}),Math.min(600+now,900),438,THEME.force,12);
  c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='left'; c.fillText(tx('c.rule1'),600,474,336); c.fillText(tx('c.rule2'),600,498,336);
},
problems(p,r,ex){
  const u=' '+tx('u.e');
  const cur={from:true,q:tx('q1',{S:fmt(r.S),e:fmt(r.e,2),r:fmt(r.r),f:fmt(r.f)}),steps:[`${tx('c.G')} = ${fmt(r.S)} × ${fmt(r.e/100,4)} = ${fmt(r.G,2)}`,`${tx('c.N')} = ${fmt(r.G,2)} × (1 − ${fmt(r.r/100,2)}) = ${fmt(r.N,2)}`,`${fmt(r.N,2)} × ${fmt(r.f/100,2)} = ${fmt(r.H,2)}`],ans:tx('a1',{G:fmt(r.G,1),N:fmt(r.N,1),H:fmt(r.H,2)})};
  const G2=pick([20,40,60,80]), r2=pick([40,50,60,75]), N2=G2*(1-r2/100);
  const q2={q:tx('q2',{G:G2,r:r2}),steps:[`${tx('c.N')} = ${G2} × (1 − ${r2/100})`,`= ${fmt(N2,1)}`],ans:fmt(N2,1)+u};
  const S3=pick([4000,5000,6000]), G3=pick([20,30,60]), e3=100*G3/S3;
  const q3={q:tx('q3',{S:S3,G:G3}),steps:[`e = ${G3} ÷ ${S3}`,`= ${fmt(e3/100,4)} = ${fmt(e3,2)} %`],ans:fmt(e3,2)+' %'};
  const N4=pick([9,18,36]), f4=pick([10,20,25]), H4=N4*f4/100, g4=N4*1000/KJG;
  const q4={q:tx('q4',{N:N4,f:f4}),steps:[`${N4} × 1000 ÷ 18 = ${fmt(g4,0)} g/m²`,`${N4} × ${f4/100} = ${fmt(H4,2)}`],ans:tx('a4',{g:fmt(g4,0),H:fmt(H4,2)})};
  return [cur,q2,q3,q4];
},
// "5000 MJ" → S; "1.6 % ... captured" → e; "50 % ... respiration" → r; "7 % ... eaten" → f
parse(q,nums,setP,x){
  const raw=(x.raw||'').toLowerCase(), K=x.KW, aft=n=>raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim(),
    bef=n=>{ const prev=nums.filter(m=>m.at<n.at).pop(), st=prev?prev.at+String(prev.v).length:0; return raw.slice(Math.max(st,n.at-34),n.at); },
    G=[['e',K.effw],['r',K.resw],['f',K.eatw]], find=s=>{ const h=G.filter(([,l])=>x.has(s,l)); return h.length?h[0][0]:null; };
  nums.forEach(n=>{ if(n.kind) return; const a=aft(n);
    if(/^(mj|kj)/.test(a)){ setP('S',/^kj/.test(a)?n.v/1000:n.v); n.kind='used'; return; }
    if(a[0]!=='%') return; const seg=a.slice(1).split(/[,;.:]/)[0], cl=bef(n).split(/[,;:]/).pop(), k2=find(seg)||find(cl);
    if(k2){ setP(k2,n.v); n.kind='used'; } }); },
tests:[
  ["en","tropical rainforest productivity: sunlight 5000 MJ per m² a year, plants capture 1.6 % (GPP), 50 % lost in respiration, 7 % eaten by consumers","forest",{"S":5000,"e":1.6,"r":50,"f":7}],
  ["en","maize crop field net primary productivity: 4500 MJ of sunlight, 1.2 % captured, respiration 40 %, 40 % harvested","crop",{"S":4500,"e":1.2,"r":40,"f":40}],
  ["en","open ocean phytoplankton GPP and NPP: 4000 MJ sunlight, 0.12 % captured, 50 % respiration, zooplankton graze 40 %","ocean",{"S":4000,"e":0.12,"r":50,"f":40}],
  ["en","grassland grazing and primary productivity: 5000 MJ, efficiency 0.4 %, respiration 45 %, cattle graze 30 %","grass",{"S":5000,"e":0.4,"r":45,"f":30}],
  ["es","productividad primaria de la selva tropical: 5000 MJ de luz solar, 1.6 % captado, 50 % en respiración","forest",{"S":5000,"e":1.6,"r":50}],
  ["hi","फसल के खेत की प्राथमिक उत्पादकता: 4500 MJ धूप, 1.2 % ग्रहण, 40 % श्वसन","crop",{"S":4500,"e":1.2,"r":40}],
  ["te","సముద్ర ప్లవకాల ప్రాథమిక ఉత్పాదకత: 4000 MJ సూర్యకాంతి, 0.12 % గ్రహణ, 50 % శ్వాసక్రియ","ocean",{"S":4000,"e":0.12,"r":50}],
  ["ta","புல்வெளி மேய்ச்சல் முதன்மை உற்பத்தித்திறன்: 5000 MJ, 45 % சுவாசம், 30 % மேய்ச்சல்","grass",{"S":5000,"r":45,"f":30}],
  ["kn","ಮಳೆಕಾಡಿನ ಪ್ರಾಥಮಿಕ ಉತ್ಪಾದಕತೆ: 5000 MJ ಸೂರ್ಯನ ಬೆಳಕು, 1.6 % ಹಿಡಿತ, 50 % ಉಸಿರಾಟ","forest",{"S":5000,"e":1.6,"r":50}]
],
i18n:{
 en:{
   "sw.forest":"In a warm, wet tropical rainforest, each square metre gets {S} MJ of sunlight a year (MJ, megajoule: a million joules of energy).","sw.crop":"In a crop field, each square metre gets {S} MJ of sunlight a year (MJ, megajoule: a million joules of energy).","sw.ocean":"In the ocean, where tiny floating plants (plankton) live, each square metre gets {S} MJ of sunlight a year (MJ, megajoule: a million joules of energy).","sw.grass":"On a grassland where cattle graze, each square metre gets {S} MJ of sunlight a year (MJ, megajoule: a million joules of energy).","sw.here":"Here, each square metre gets {S} MJ of sunlight a year (MJ, megajoule: a million joules of energy).","sw.idea":"Plants catch a little sunlight and store it in sugar: <b>GPP</b> (all they catch). They burn some to stay alive (respiration). The rest becomes new plant matter: <b>NPP</b>.","sw.caught":"Caught: {S} × {e} % = <b>{G} MJ</b>.","sw.caughtTiny":"Caught: {S} × {e} % = <b>{G} MJ</b>. Only a tiny share of the sunlight!","sw.burn":"Burned in respiration: {r} % = {R} MJ. Left over: {G} − {R} {eq} <b>{N} MJ</b> of NPP, about {g} g of new plant matter per m².","sw.eat":"Animals eat {f} % of that: {N} × {f} % ≈ <b>{H} MJ</b> passes on to consumers.","sw.try":"Try it: drag the \"share captured by plants\" slider and watch the red \"now\" marker move along the desert-to-rainforest bars.",
  "short":"NPP = GPP − R",
  "name":"Ecosystem Productivity & Energy Flow (GPP, NPP)",
  "fsub":"GPP = gross primary productivity (energy plants capture), S = sunlight reaching the plants, e = share captured, R = energy plants use in respiration (share r), NPP = net primary productivity, left for growth and for consumers",
  "idea":"Producers turn sunlight into chemical energy: that is gross primary productivity (GPP). Plants burn part of it in their own respiration (R), and the rest, net primary productivity (NPP = GPP − R), becomes new plant matter. NPP is the food for every consumer and decomposer in the ecosystem, so it sets how much life the ecosystem can support.",
  "p.S":"sunlight per year S","p.e":"share captured by plants e","p.r":"share used in plant respiration r","p.f":"share of NPP eaten by consumers f",
  "ex.forest":"🌳 Tropical rainforest","ex.crop":"🌽 A crop field","ex.ocean":"🌊 Ocean plankton","ex.grass":"🐄 Grassland grazing",
  "u.e":"MJ/m² per year","v.G":"gross primary productivity GPP","v.R":"used in respiration R","v.N":"net primary productivity NPP","v.g":"new plant matter per year","v.H":"energy to consumers",
  "t1":"{S} MJ of sunlight falls on each m² in a year; plants capture {e} %, so GPP = {G}. They use {r} % in respiration, leaving NPP = {N} MJ (about {g} g of new plant matter per m²). Consumers take {f} % of it: {H} MJ.",
  "t2":"Why so little: most sunlight misses the leaves, is the wrong colour, or turns to heat; photosynthesis stores only about 1–2 % of it. Plants must also stay alive, so they respire part of what they make. Only NPP can pass on to animals.",
  "t3.forest":"Warm, wet and sunny all year, rainforests have the highest NPP on land (about 2200 g/m² a year). A desert gets more sunlight but has little water, so its NPP is only about 90 g/m²: water, not light, is the limit there.",
  "t3.crop":"Farmers raise NPP with water, fertiliser and good seeds, and harvest a large share of it as grain. Rice and maize fields can reach 1500 g/m² a year; much of the rest becomes straw, roots and food for soil life.",
  "t3.ocean":"In the open ocean, tiny floating algae (phytoplankton) are the producers. Each m² is poor (about 125 g a year) because nutrients are scarce, but the ocean is so large that it makes about half of the world's NPP. Grazers eat a large share quickly.",
  "t3.grass":"Grasslands make about 600 g/m² a year. Grazing animals eat part of the NPP, and well-managed grazing lets the grass regrow; too many animals strip the grass and the soil erodes.",
  "t4":"Ask: what happens to NPP if plants respire more on a hot night? Raise r and compare the bars. Then: why does a desert with more sunlight make less food than a rainforest?",
  "q1":"On the board: sunlight {S} MJ/m² per year, plants capture {e} %, use {r} % of GPP in respiration, and consumers eat {f} % of NPP. Find GPP, NPP and the energy reaching consumers.",
  "a1":"GPP = {G}; NPP = {N}; consumers {H} MJ/m² per year",
  "q2":"A field has GPP = {G} MJ/m² per year. The plants use {r} % of it in respiration. Find NPP.",
  "q3":"A meadow gets {S} MJ/m² of sunlight a year and its GPP is {G} MJ/m². What % of the sunlight do the plants capture?",
  "q4":"A grassland has NPP = {N} MJ/m² per year (dry plant matter stores about 18 kJ/g). How many grams of plant matter is that per m², and how much energy reaches grazers if they eat {f} %?",
  "a4":"≈ {g} g/m²; {H} MJ/m² per year",
  "c.ex.forest":"rainforest: warm, wet, sunny","c.ex.crop":"crop field","c.ex.ocean":"ocean: phytoplankton","c.ex.grass":"grassland with grazers",
  "c.sun":"sunlight {S} MJ/m²","c.heat":"heat from respiration","c.G":"GPP","c.R":"respiration (heat)","c.N":"NPP","c.H":"to consumers","c.unit":"energy in MJ per m² per year",
  "c.typ":"typical NPP (g per m² per year)","c.t.forest":"rainforest","c.t.crop":"crop field","c.t.grass":"grassland","c.t.ocean":"open ocean","c.t.desert":"desert","c.now":"now {g}",
  "c.rule1":"NPP = GPP − respiration","c.rule2":"only NPP can feed consumers"
 },
 es:{
   "sw.forest":"En una selva tropical cálida y húmeda, cada metro cuadrado recibe {S} MJ de luz solar al año (MJ, megajulio: un millón de julios de energía).","sw.crop":"En un campo de cultivo, cada metro cuadrado recibe {S} MJ de luz solar al año (MJ, megajulio: un millón de julios de energía).","sw.ocean":"En el océano, donde viven plantas diminutas que flotan (plancton), cada metro cuadrado recibe {S} MJ de luz solar al año (MJ, megajulio: un millón de julios de energía).","sw.grass":"En un pastizal donde pasta el ganado, cada metro cuadrado recibe {S} MJ de luz solar al año (MJ, megajulio: un millón de julios de energía).","sw.here":"Aquí, cada metro cuadrado recibe {S} MJ de luz solar al año (MJ, megajulio: un millón de julios de energía).","sw.idea":"Las plantas captan un poco de luz solar y la guardan en azúcar: <b>PPB</b> (todo lo que captan). Gastan una parte para seguir vivas (respiración). El resto se convierte en nueva materia vegetal: <b>PPN</b>.","sw.caught":"Captado: {S} × {e} % = <b>{G} MJ</b>.","sw.caughtTiny":"Captado: {S} × {e} % = <b>{G} MJ</b>. ¡Solo una parte diminuta de la luz solar!","sw.burn":"Gastado en la respiración: {r} % = {R} MJ. Sobra: {G} − {R} {eq} <b>{N} MJ</b> de PPN, unos {g} g de nueva materia vegetal por m².","sw.eat":"Los animales comen el {f} % de eso: {N} × {f} % ≈ <b>{H} MJ</b> pasan a los consumidores.","sw.try":"Pruébalo: arrastra el control \"parte captada por las plantas\" y mira cómo se mueve la marca roja a lo largo de las barras, del desierto a la selva.",
  "short":"PPN = PPB − R",
  "name":"Productividad de los ecosistemas y flujo de energía (PPB, PPN)",
  "fsub":"PPB = productividad primaria bruta (energía que captan las plantas), S = luz solar que llega a las plantas, e = parte captada, R = energía que las plantas usan al respirar (parte r), PPN = productividad primaria neta, la que queda para crecer y para los consumidores",
  "idea":"Los productores convierten la luz solar en energía química: es la productividad primaria bruta (PPB). Las plantas gastan una parte en su propia respiración (R), y el resto, la productividad primaria neta (PPN = PPB − R), se convierte en materia vegetal nueva. La PPN es el alimento de todos los consumidores y descomponedores, así que fija cuánta vida puede mantener el ecosistema.",
  "p.S":"luz solar al año S","p.e":"parte captada por las plantas e","p.r":"parte usada en la respiración r","p.f":"parte de la PPN comida por consumidores f",
  "ex.forest":"🌳 Selva tropical","ex.crop":"🌽 Un campo de cultivo","ex.ocean":"🌊 Plancton del océano","ex.grass":"🐄 Pastizal con ganado",
  "u.e":"MJ/m² al año","v.G":"productividad primaria bruta PPB","v.R":"usada en respiración R","v.N":"productividad primaria neta PPN","v.g":"materia vegetal nueva al año","v.H":"energía para los consumidores",
  "t1":"Cada m² recibe {S} MJ de luz solar al año; las plantas captan el {e} %, así que PPB = {G}. Usan el {r} % al respirar y queda PPN = {N} MJ (unos {g} g de materia vegetal nueva por m²). Los consumidores se llevan el {f} %: {H} MJ.",
  "t2":"Por qué tan poco: casi toda la luz no da en las hojas, es del color equivocado o se vuelve calor; la fotosíntesis guarda solo un 1–2 %. Las plantas también tienen que vivir, así que respiran parte de lo que fabrican. Solo la PPN puede pasar a los animales.",
  "t3.forest":"Cálidas, húmedas y soleadas todo el año, las selvas tienen la PPN más alta en tierra firme (unos 2200 g/m² al año). Un desierto recibe más luz pero tiene poca agua, y su PPN es de solo unos 90 g/m²: allí el límite es el agua, no la luz.",
  "t3.crop":"Los agricultores aumentan la PPN con riego, abono y buenas semillas, y cosechan gran parte como grano. Los campos de arroz y maíz llegan a 1500 g/m² al año; gran parte del resto se vuelve paja, raíces y alimento para la vida del suelo.",
  "t3.ocean":"En mar abierto, las diminutas algas flotantes (fitoplancton) son los productores. Cada m² es pobre (unos 125 g al año) porque faltan nutrientes, pero el océano es tan grande que produce cerca de la mitad de la PPN del planeta. Los herbívoros comen una gran parte enseguida.",
  "t3.grass":"Los pastizales producen unos 600 g/m² al año. El ganado come parte de la PPN, y un pastoreo bien llevado deja que la hierba vuelva a crecer; con demasiados animales la hierba desaparece y el suelo se erosiona.",
  "t4":"Pregunta: ¿qué le pasa a la PPN si las plantas respiran más en una noche calurosa? Sube r y compara las barras. Después: ¿por qué un desierto con más luz produce menos alimento que una selva?",
  "q1":"En la pizarra: luz solar {S} MJ/m² al año, las plantas captan el {e} %, usan el {r} % de la PPB al respirar y los consumidores comen el {f} % de la PPN. Halla PPB, PPN y la energía que llega a los consumidores.",
  "a1":"PPB = {G}; PPN = {N}; consumidores {H} MJ/m² al año",
  "q2":"Un campo tiene PPB = {G} MJ/m² al año. Las plantas usan el {r} % al respirar. Halla la PPN.",
  "q3":"Un prado recibe {S} MJ/m² de luz al año y su PPB es {G} MJ/m². ¿Qué % de la luz captan las plantas?",
  "q4":"Un pastizal tiene PPN = {N} MJ/m² al año (la materia vegetal seca guarda unos 18 kJ/g). ¿Cuántos gramos de materia vegetal son por m² y cuánta energía llega al ganado si come el {f} %?",
  "a4":"≈ {g} g/m²; {H} MJ/m² al año",
  "c.ex.forest":"selva: cálida, húmeda, soleada","c.ex.crop":"campo de cultivo","c.ex.ocean":"océano: fitoplancton","c.ex.grass":"pastizal con ganado",
  "c.sun":"luz solar {S} MJ/m²","c.heat":"calor de la respiración","c.G":"PPB","c.R":"respiración (calor)","c.N":"PPN","c.H":"a consumidores","c.unit":"energía en MJ por m² al año",
  "c.typ":"PPN típica (g por m² al año)","c.t.forest":"selva tropical","c.t.crop":"campo de cultivo","c.t.grass":"pastizal","c.t.ocean":"mar abierto","c.t.desert":"desierto","c.now":"ahora {g}",
  "c.rule1":"PPN = PPB − respiración","c.rule2":"solo la PPN alimenta a los consumidores"
 },
 hi:{
   "sw.forest":"गरम, नम उष्णकटिबंधीय वर्षावन में हर वर्ग मीटर को साल में {S} MJ धूप मिलती है (MJ, मेगाजूल: दस लाख जूल ऊर्जा)।","sw.crop":"फ़सल के खेत में हर वर्ग मीटर को साल में {S} MJ धूप मिलती है (MJ, मेगाजूल: दस लाख जूल ऊर्जा)।","sw.ocean":"समुद्र में, जहाँ नन्हे तैरते पौधे (प्लवक) रहते हैं, हर वर्ग मीटर को साल में {S} MJ धूप मिलती है (MJ, मेगाजूल: दस लाख जूल ऊर्जा)।","sw.grass":"घास के मैदान में, जहाँ मवेशी चरते हैं, हर वर्ग मीटर को साल में {S} MJ धूप मिलती है (MJ, मेगाजूल: दस लाख जूल ऊर्जा)।","sw.here":"यहाँ हर वर्ग मीटर को साल में {S} MJ धूप मिलती है (MJ, मेगाजूल: दस लाख जूल ऊर्जा)।","sw.idea":"पौधे थोड़ी धूप पकड़कर उसे शर्करा में जमा करते हैं: <b>सकल उत्पादकता</b> (जितना पकड़ते हैं)। ज़िंदा रहने के लिए कुछ खर्च करते हैं (श्वसन)। बाकी नया पादप पदार्थ बनता है: <b>शुद्ध उत्पादकता</b>।","sw.caught":"पकड़ा गया: {S} × {e} % = <b>{G} MJ</b>।","sw.caughtTiny":"पकड़ा गया: {S} × {e} % = <b>{G} MJ</b>। धूप का बस एक नन्हा हिस्सा!","sw.burn":"श्वसन में खर्च: {r} % = {R} MJ। बचा: {G} − {R} {eq} <b>{N} MJ</b> शुद्ध उत्पादकता, प्रति m² लगभग {g} g नया पादप पदार्थ।","sw.eat":"जानवर उसका {f} % खाते हैं: {N} × {f} % ≈ <b>{H} MJ</b> उपभोक्ताओं तक जाता है।","sw.try":"करके देखो: \"पौधों द्वारा पकड़ा भाग\" स्लाइडर खींचो और लाल निशान को रेगिस्तान से वर्षावन तक की पट्टियों पर चलता देखो।",
  "short":"शुद्ध = सकल − R",
  "name":"पारितंत्र उत्पादकता और ऊर्जा प्रवाह (सकल और शुद्ध)",
  "fsub":"सकल = सकल प्राथमिक उत्पादकता (पौधों द्वारा पकड़ी ऊर्जा), S = पौधों तक पहुँची धूप, e = पकड़ा गया भाग, R = पौधों के श्वसन में लगी ऊर्जा (भाग r), शुद्ध = शुद्ध प्राथमिक उत्पादकता, वृद्धि और उपभोक्ताओं के लिए बची",
  "idea":"उत्पादक धूप को रासायनिक ऊर्जा में बदलते हैं: यह सकल प्राथमिक उत्पादकता है। पौधे इसका एक भाग अपने श्वसन (R) में खर्च करते हैं, और बाकी, शुद्ध प्राथमिक उत्पादकता (शुद्ध = सकल − R), नया पादप पदार्थ बनती है। यही हर उपभोक्ता और अपघटक का भोजन है, इसलिए यह तय करती है कि पारितंत्र कितना जीवन सँभाल सकता है।",
  "p.S":"प्रति वर्ष धूप S","p.e":"पौधों द्वारा पकड़ा भाग e","p.r":"श्वसन में लगा भाग r","p.f":"उपभोक्ताओं द्वारा खाया भाग f",
  "ex.forest":"🌳 उष्णकटिबंधीय वर्षावन","ex.crop":"🌽 फसल का खेत","ex.ocean":"🌊 समुद्री प्लवक","ex.grass":"🐄 घास के मैदान में चराई",
  "u.e":"MJ/m² प्रति वर्ष","v.G":"सकल प्राथमिक उत्पादकता","v.R":"श्वसन में लगी R","v.N":"शुद्ध प्राथमिक उत्पादकता","v.g":"प्रति वर्ष नया पादप पदार्थ","v.H":"उपभोक्ताओं तक ऊर्जा",
  "t1":"हर m² पर वर्ष में {S} MJ धूप पड़ती है; पौधे {e} % पकड़ते हैं, इसलिए सकल = {G}। वे {r} % श्वसन में लगाते हैं, बचता है शुद्ध = {N} MJ (प्रति m² लगभग {g} g नया पादप पदार्थ)। उपभोक्ता इसका {f} % लेते हैं: {H} MJ।",
  "t2":"इतना कम क्यों: अधिकतर धूप पत्तियों पर नहीं पड़ती, गलत रंग की होती है या ऊष्मा बन जाती है; प्रकाश संश्लेषण केवल लगभग 1–2 % जमा करता है। पौधों को जीवित भी रहना है, इसलिए वे बनाए भोजन का कुछ भाग श्वसन में खर्च करते हैं। केवल शुद्ध उत्पादकता ही जंतुओं तक जा सकती है।",
  "t3.forest":"साल भर गर्म, नम और धूप वाले वर्षावनों की शुद्ध उत्पादकता ज़मीन पर सबसे अधिक है (प्रति वर्ष लगभग 2200 g/m²)। मरुस्थल को अधिक धूप मिलती है पर पानी कम है, इसलिए वहाँ केवल लगभग 90 g/m²: वहाँ सीमा पानी है, प्रकाश नहीं।",
  "t3.crop":"किसान सिंचाई, उर्वरक और अच्छे बीजों से शुद्ध उत्पादकता बढ़ाते हैं और उसका बड़ा भाग अनाज के रूप में काटते हैं। धान और मक्का के खेत प्रति वर्ष 1500 g/m² तक पहुँचते हैं; बाकी भूसा, जड़ें और मिट्टी के जीवों का भोजन बनता है।",
  "t3.ocean":"खुले समुद्र में तैरते सूक्ष्म शैवाल (पादप प्लवक) उत्पादक हैं। हर m² पर उत्पादकता कम है (प्रति वर्ष लगभग 125 g) क्योंकि पोषक कम हैं, पर समुद्र इतना विशाल है कि वह विश्व की लगभग आधी शुद्ध उत्पादकता बनाता है। चरने वाले जीव बड़ा भाग जल्दी खा लेते हैं।",
  "t3.grass":"घास के मैदान प्रति वर्ष लगभग 600 g/m² बनाते हैं। चरने वाले जंतु शुद्ध उत्पादकता का कुछ भाग खाते हैं; सही चराई से घास फिर उग आती है, पर बहुत अधिक पशु घास उखाड़ देते हैं और मिट्टी का अपरदन होता है।",
  "t4":"पूछिए: गर्म रात में पौधे अधिक श्वसन करें तो शुद्ध उत्पादकता का क्या होगा? r बढ़ाकर स्तंभों की तुलना कीजिए। फिर: अधिक धूप वाला मरुस्थल वर्षावन से कम भोजन क्यों बनाता है?",
  "q1":"बोर्ड पर: धूप {S} MJ/m² प्रति वर्ष, पौधे {e} % पकड़ते हैं, सकल का {r} % श्वसन में लगता है, और उपभोक्ता शुद्ध का {f} % खाते हैं। सकल, शुद्ध और उपभोक्ताओं तक पहुँची ऊर्जा ज्ञात कीजिए।",
  "a1":"सकल = {G}; शुद्ध = {N}; उपभोक्ता {H} MJ/m² प्रति वर्ष",
  "q2":"एक खेत की सकल प्राथमिक उत्पादकता {G} MJ/m² प्रति वर्ष है। पौधे इसका {r} % श्वसन में लगाते हैं। शुद्ध उत्पादकता ज्ञात कीजिए।",
  "q3":"एक घास के मैदान को प्रति वर्ष {S} MJ/m² धूप मिलती है और उसकी सकल उत्पादकता {G} MJ/m² है। पौधे धूप का कितना % पकड़ते हैं?",
  "q4":"एक घास के मैदान की शुद्ध उत्पादकता {N} MJ/m² प्रति वर्ष है (सूखा पादप पदार्थ लगभग 18 kJ/g ऊर्जा रखता है)। यह प्रति m² कितने ग्राम पादप पदार्थ है, और यदि चरने वाले {f} % खाएँ तो उन तक कितनी ऊर्जा पहुँचती है?",
  "a4":"≈ {g} g/m²; {H} MJ/m² प्रति वर्ष",
  "c.ex.forest":"वर्षावन: गर्म, नम, धूप","c.ex.crop":"फसल का खेत","c.ex.ocean":"समुद्र: पादप प्लवक","c.ex.grass":"चराई वाला घास का मैदान",
  "c.sun":"धूप {S} MJ/m²","c.heat":"श्वसन की ऊष्मा","c.G":"सकल","c.R":"श्वसन (ऊष्मा)","c.N":"शुद्ध","c.H":"उपभोक्ताओं को","c.unit":"ऊर्जा: MJ प्रति m² प्रति वर्ष",
  "c.typ":"सामान्य शुद्ध उत्पादकता (g प्रति m² प्रति वर्ष)","c.t.forest":"वर्षावन","c.t.crop":"फसल का खेत","c.t.grass":"घास का मैदान","c.t.ocean":"खुला समुद्र","c.t.desert":"मरुस्थल","c.now":"अभी {g}",
  "c.rule1":"शुद्ध = सकल − श्वसन","c.rule2":"केवल शुद्ध ही उपभोक्ताओं का भोजन"
 },
 te:{
   "sw.forest":"వెచ్చని, తేమ ఉన్న ఉష్ణమండల వర్షారణ్యంలో ప్రతి చదరపు మీటరుకు ఏడాదికి {S} MJ సూర్యకాంతి అందుతుంది (MJ, మెగాజౌల్: పది లక్షల జౌల్స్ శక్తి).","sw.crop":"పంట పొలంలో ప్రతి చదరపు మీటరుకు ఏడాదికి {S} MJ సూర్యకాంతి అందుతుంది (MJ, మెగాజౌల్: పది లక్షల జౌల్స్ శక్తి).","sw.ocean":"సముద్రంలో, చిన్న తేలే మొక్కలు (ప్లవకాలు) ఉండే చోట, ప్రతి చదరపు మీటరుకు ఏడాదికి {S} MJ సూర్యకాంతి అందుతుంది (MJ, మెగాజౌల్: పది లక్షల జౌల్స్ శక్తి).","sw.grass":"పశువులు మేసే గడ్డి మైదానంలో ప్రతి చదరపు మీటరుకు ఏడాదికి {S} MJ సూర్యకాంతి అందుతుంది (MJ, మెగాజౌల్: పది లక్షల జౌల్స్ శక్తి).","sw.here":"ఇక్కడ ప్రతి చదరపు మీటరుకు ఏడాదికి {S} MJ సూర్యకాంతి అందుతుంది (MJ, మెగాజౌల్: పది లక్షల జౌల్స్ శక్తి).","sw.idea":"మొక్కలు కొంచెం సూర్యకాంతిని పట్టుకుని చక్కెరలో దాచుకుంటాయి: <b>స్థూల ఉత్పాదకత</b> (పట్టుకున్నదంతా). బతకడానికి కొంత ఖర్చు చేస్తాయి (శ్వాసక్రియ). మిగిలినది కొత్త మొక్క పదార్థం అవుతుంది: <b>నికర ఉత్పాదకత</b>.","sw.caught":"పట్టుకున్నది: {S} × {e} % = <b>{G} MJ</b>.","sw.caughtTiny":"పట్టుకున్నది: {S} × {e} % = <b>{G} MJ</b>. సూర్యకాంతిలో చాలా చిన్న భాగం మాత్రమే!","sw.burn":"శ్వాసక్రియలో ఖర్చు: {r} % = {R} MJ. మిగిలింది: {G} − {R} {eq} <b>{N} MJ</b> నికర ఉత్పాదకత, m² కి సుమారు {g} g కొత్త మొక్క పదార్థం.","sw.eat":"జంతువులు అందులో {f} % తింటాయి: {N} × {f} % ≈ <b>{H} MJ</b> వినియోగదారులకు చేరుతుంది.","sw.try":"ప్రయత్నించు: \"మొక్కలు పట్టుకున్న భాగం\" స్లైడర్‌ను లాగు, ఎడారి నుంచి వర్షారణ్యం వరకు ఉన్న పట్టీలపై ఎర్ర గుర్తు కదలడం చూడు.",
  "short":"నికర = స్థూల − R",
  "name":"ఆవరణ వ్యవస్థ ఉత్పాదకత, శక్తి ప్రవాహం (స్థూల, నికర)",
  "fsub":"స్థూల = స్థూల ప్రాథమిక ఉత్పాదకత (మొక్కలు పట్టుకున్న శక్తి), S = మొక్కలకు చేరిన సూర్యకాంతి, e = పట్టుకున్న భాగం, R = మొక్కల శ్వాసక్రియకు వాడిన శక్తి (భాగం r), నికర = నికర ప్రాథమిక ఉత్పాదకత, పెరుగుదలకు, వినియోగదారులకు మిగిలినది",
  "idea":"ఉత్పత్తిదారులు సూర్యకాంతిని రసాయన శక్తిగా మారుస్తాయి: ఇదే స్థూల ప్రాథమిక ఉత్పాదకత. మొక్కలు అందులో కొంత తమ శ్వాసక్రియకు (R) వాడతాయి, మిగిలినది, నికర ప్రాథమిక ఉత్పాదకత (నికర = స్థూల − R), కొత్త మొక్క పదార్థం అవుతుంది. ఇదే ప్రతి వినియోగదారుకు, విచ్ఛిన్నకారికి ఆహారం, కాబట్టి ఆవరణ వ్యవస్థ ఎంత జీవాన్ని పోషించగలదో ఇది నిర్ణయిస్తుంది.",
  "p.S":"ఏడాదికి సూర్యకాంతి S","p.e":"మొక్కలు పట్టుకున్న భాగం e","p.r":"శ్వాసక్రియకు వాడిన భాగం r","p.f":"వినియోగదారులు తిన్న భాగం f",
  "ex.forest":"🌳 ఉష్ణమండల వర్షారణ్యం","ex.crop":"🌽 పంట పొలం","ex.ocean":"🌊 సముద్ర ప్లవకాలు","ex.grass":"🐄 గడ్డి మైదానంలో మేత",
  "u.e":"MJ/m² ఏడాదికి","v.G":"స్థూల ప్రాథమిక ఉత్పాదకత","v.R":"శ్వాసక్రియకు వాడినది R","v.N":"నికర ప్రాథమిక ఉత్పాదకత","v.g":"ఏడాదికి కొత్త మొక్క పదార్థం","v.H":"వినియోగదారులకు శక్తి",
  "t1":"ప్రతి m² పై ఏడాదిలో {S} MJ సూర్యకాంతి పడుతుంది; మొక్కలు {e} % పట్టుకుంటాయి, కాబట్టి స్థూల = {G}. అవి {r} % శ్వాసక్రియకు వాడతాయి, నికర = {N} MJ మిగులుతుంది (ప్రతి m² కి దాదాపు {g} g కొత్త మొక్క పదార్థం). వినియోగదారులు అందులో {f} % తీసుకుంటాయి: {H} MJ.",
  "t2":"ఇంత తక్కువ ఎందుకు: చాలా కాంతి ఆకులపై పడదు, సరైన రంగులో ఉండదు, లేదా ఉష్ణంగా మారుతుంది; కిరణజన్య సంయోగక్రియ దాదాపు 1–2 % మాత్రమే నిల్వ చేస్తుంది. మొక్కలు బతకాలి కూడా, కాబట్టి తయారు చేసినదానిలో కొంత శ్వాసక్రియకు వాడతాయి. నికర ఉత్పాదకత మాత్రమే జంతువులకు చేరుతుంది.",
  "t3.forest":"ఏడాది పొడవునా వెచ్చగా, తేమగా, ఎండగా ఉండే వర్షారణ్యాలకు నేలపై అత్యధిక నికర ఉత్పాదకత ఉంది (ఏడాదికి దాదాపు 2200 g/m²). ఎడారికి ఎక్కువ ఎండ వచ్చినా నీరు తక్కువ, కాబట్టి దాదాపు 90 g/m² మాత్రమే: అక్కడ పరిమితి నీరు, కాంతి కాదు.",
  "t3.crop":"రైతులు నీటిపారుదల, ఎరువులు, మంచి విత్తనాలతో నికర ఉత్పాదకతను పెంచి, అందులో పెద్ద భాగాన్ని ధాన్యంగా కోస్తారు. వరి, మొక్కజొన్న పొలాలు ఏడాదికి 1500 g/m² వరకు చేరతాయి; మిగిలినది గడ్డి, వేర్లు, నేల జీవులకు ఆహారం అవుతుంది.",
  "t3.ocean":"బహిరంగ సముద్రంలో తేలే సూక్ష్మ శైవలాలు (వృక్ష ప్లవకాలు) ఉత్పత్తిదారులు. పోషకాలు తక్కువ కాబట్టి ప్రతి m² పై తక్కువ (ఏడాదికి దాదాపు 125 g), కానీ సముద్రం చాలా పెద్దది కాబట్టి ప్రపంచ నికర ఉత్పాదకతలో దాదాపు సగం ఇస్తుంది. మేసే జీవులు పెద్ద భాగాన్ని త్వరగా తింటాయి.",
  "t3.grass":"గడ్డి మైదానాలు ఏడాదికి దాదాపు 600 g/m² ఉత్పత్తి చేస్తాయి. మేసే జంతువులు నికర ఉత్పాదకతలో కొంత తింటాయి; సరైన మేత గడ్డి మళ్ళీ పెరగనిస్తుంది, మరీ ఎక్కువ జంతువులు గడ్డిని తుడిచిపెట్టి నేల కోతకు గురవుతుంది.",
  "t4":"అడగండి: వేడి రాత్రి మొక్కలు ఎక్కువ శ్వాసక్రియ చేస్తే నికర ఉత్పాదకత ఏమవుతుంది? r పెంచి స్తంభాలను పోల్చండి. తర్వాత: ఎక్కువ ఎండ ఉన్న ఎడారి వర్షారణ్యం కంటే తక్కువ ఆహారం ఎందుకు ఇస్తుంది?",
  "q1":"బోర్డుపై: సూర్యకాంతి {S} MJ/m² ఏడాదికి, మొక్కలు {e} % పట్టుకుంటాయి, స్థూలలో {r} % శ్వాసక్రియకు, వినియోగదారులు నికరలో {f} % తింటాయి. స్థూల, నికర, వినియోగదారులకు చేరే శక్తి కనుగొనండి.",
  "a1":"స్థూల = {G}; నికర = {N}; వినియోగదారులు {H} MJ/m² ఏడాదికి",
  "q2":"ఒక పొలం స్థూల ప్రాథమిక ఉత్పాదకత {G} MJ/m² ఏడాదికి. మొక్కలు అందులో {r} % శ్వాసక్రియకు వాడతాయి. నికర ఉత్పాదకత కనుగొనండి.",
  "q3":"ఒక పచ్చిక బయలుకు ఏడాదికి {S} MJ/m² సూర్యకాంతి వస్తుంది, దాని స్థూల ఉత్పాదకత {G} MJ/m². మొక్కలు కాంతిలో ఎంత % పట్టుకుంటాయి?",
  "q4":"ఒక గడ్డి మైదానం నికర ఉత్పాదకత {N} MJ/m² ఏడాదికి (ఎండిన మొక్క పదార్థంలో దాదాపు 18 kJ/g). అది ప్రతి m² కి ఎన్ని గ్రాముల మొక్క పదార్థం, మేసే జంతువులు {f} % తింటే వాటికి ఎంత శక్తి చేరుతుంది?",
  "a4":"≈ {g} g/m²; {H} MJ/m² ఏడాదికి",
  "c.ex.forest":"వర్షారణ్యం: వెచ్చగా, తేమగా, ఎండగా","c.ex.crop":"పంట పొలం","c.ex.ocean":"సముద్రం: వృక్ష ప్లవకాలు","c.ex.grass":"మేసే జంతువులతో గడ్డి మైదానం",
  "c.sun":"సూర్యకాంతి {S} MJ/m²","c.heat":"శ్వాసక్రియ ఉష్ణం","c.G":"స్థూల","c.R":"శ్వాసక్రియ (ఉష్ణం)","c.N":"నికర","c.H":"వినియోగదారులకు","c.unit":"శక్తి: MJ ప్రతి m² ఏడాదికి",
  "c.typ":"సాధారణ నికర ఉత్పాదకత (g ప్రతి m² ఏడాదికి)","c.t.forest":"వర్షారణ్యం","c.t.crop":"పంట పొలం","c.t.grass":"గడ్డి మైదానం","c.t.ocean":"బహిరంగ సముద్రం","c.t.desert":"ఎడారి","c.now":"ఇప్పుడు {g}",
  "c.rule1":"నికర = స్థూల − శ్వాసక్రియ","c.rule2":"నికర మాత్రమే వినియోగదారులకు ఆహారం"
 },
 ta:{
   "sw.forest":"வெப்பமான, ஈரமான வெப்பமண்டல மழைக்காட்டில் ஒவ்வொரு சதுர மீட்டருக்கும் ஆண்டுக்கு {S} MJ சூரிய ஒளி கிடைக்கிறது (MJ, மெகாஜூல்: பத்து லட்சம் ஜூல் ஆற்றல்).","sw.crop":"பயிர் வயலில் ஒவ்வொரு சதுர மீட்டருக்கும் ஆண்டுக்கு {S} MJ சூரிய ஒளி கிடைக்கிறது (MJ, மெகாஜூல்: பத்து லட்சம் ஜூல் ஆற்றல்).","sw.ocean":"கடலில், சிறு மிதக்கும் தாவரங்கள் (மிதவை உயிரிகள்) வாழும் இடத்தில், ஒவ்வொரு சதுர மீட்டருக்கும் ஆண்டுக்கு {S} MJ சூரிய ஒளி கிடைக்கிறது (MJ, மெகாஜூல்: பத்து லட்சம் ஜூல் ஆற்றல்).","sw.grass":"கால்நடைகள் மேயும் புல்வெளியில் ஒவ்வொரு சதுர மீட்டருக்கும் ஆண்டுக்கு {S} MJ சூரிய ஒளி கிடைக்கிறது (MJ, மெகாஜூல்: பத்து லட்சம் ஜூல் ஆற்றல்).","sw.here":"இங்கே ஒவ்வொரு சதுர மீட்டருக்கும் ஆண்டுக்கு {S} MJ சூரிய ஒளி கிடைக்கிறது (MJ, மெகாஜூல்: பத்து லட்சம் ஜூல் ஆற்றல்).","sw.idea":"தாவரங்கள் சிறிது சூரிய ஒளியைப் பிடித்துச் சர்க்கரையில் சேமிக்கின்றன: <b>மொத்த உற்பத்தித்திறன்</b> (பிடிப்பது முழுவதும்). உயிர் வாழச் சிறிது செலவழிக்கின்றன (சுவாசம்). மீதி புதிய தாவரப் பொருளாகிறது: <b>நிகர உற்பத்தித்திறன்</b>.","sw.caught":"பிடித்தது: {S} × {e} % = <b>{G} MJ</b>.","sw.caughtTiny":"பிடித்தது: {S} × {e} % = <b>{G} MJ</b>. சூரிய ஒளியில் மிகச் சிறு பங்கு மட்டுமே!","sw.burn":"சுவாசத்தில் செலவு: {r} % = {R} MJ. மீதி: {G} − {R} {eq} <b>{N} MJ</b> நிகர உற்பத்தித்திறன், m² க்குச் சுமார் {g} g புதிய தாவரப் பொருள்.","sw.eat":"விலங்குகள் அதில் {f} % உண்கின்றன: {N} × {f} % ≈ <b>{H} MJ</b> நுகர்வோருக்குச் செல்கிறது.","sw.try":"செய்து பார்: \"தாவரங்கள் பிடிக்கும் பங்கு\" நகர்த்தியை இழுத்து, பாலைவனம் முதல் மழைக்காடு வரையிலான பட்டைகளில் சிவப்புக் குறி நகர்வதைப் பார்.",
  "short":"நிகர = மொத்த − R",
  "name":"சூழல் மண்டல உற்பத்தித்திறன், ஆற்றல் ஓட்டம் (மொத்த, நிகர)",
  "fsub":"மொத்த = மொத்த முதன்மை உற்பத்தித்திறன் (தாவரங்கள் பிடிக்கும் ஆற்றல்), S = தாவரங்களை அடையும் சூரிய ஒளி, e = பிடிக்கப்படும் பங்கு, R = தாவரச் சுவாசத்துக்குச் செலவாகும் ஆற்றல் (பங்கு r), நிகர = நிகர முதன்மை உற்பத்தித்திறன், வளர்ச்சிக்கும் நுகர்வோருக்கும் மீதம்",
  "idea":"உற்பத்தியாளர்கள் சூரிய ஒளியை வேதி ஆற்றலாக மாற்றுகின்றன: இதுவே மொத்த முதன்மை உற்பத்தித்திறன். தாவரங்கள் அதில் ஒரு பகுதியைத் தம் சுவாசத்துக்கு (R) செலவழிக்கின்றன; மீதி, நிகர முதன்மை உற்பத்தித்திறன் (நிகர = மொத்த − R), புதிய தாவரப் பொருளாகிறது. இதுவே ஒவ்வொரு நுகர்வோருக்கும் சிதைப்பவைக்கும் உணவு; எனவே சூழல் மண்டலம் எவ்வளவு உயிர்களைத் தாங்கும் என்பதை இது தீர்மானிக்கிறது.",
  "p.S":"ஆண்டுக்குச் சூரிய ஒளி S","p.e":"தாவரங்கள் பிடிக்கும் பங்கு e","p.r":"சுவாசத்துக்குச் செலவாகும் பங்கு r","p.f":"நுகர்வோர் உண்ணும் பங்கு f",
  "ex.forest":"🌳 வெப்பமண்டல மழைக்காடு","ex.crop":"🌽 பயிர் வயல்","ex.ocean":"🌊 கடல் மிதவை உயிரிகள்","ex.grass":"🐄 புல்வெளியில் மேய்ச்சல்",
  "u.e":"MJ/m² ஆண்டுக்கு","v.G":"மொத்த முதன்மை உற்பத்தித்திறன்","v.R":"சுவாசத்துக்குச் செலவு R","v.N":"நிகர முதன்மை உற்பத்தித்திறன்","v.g":"ஆண்டுக்குப் புதிய தாவரப் பொருள்","v.H":"நுகர்வோருக்கு ஆற்றல்",
  "t1":"ஒவ்வொரு m² இலும் ஆண்டுக்கு {S} MJ சூரிய ஒளி விழுகிறது; தாவரங்கள் {e} % பிடிக்கின்றன, எனவே மொத்த = {G}. அவை {r} % ஐச் சுவாசத்துக்குச் செலவழிக்கின்றன, நிகர = {N} MJ மீதமாகிறது (ஒரு m² க்கு சுமார் {g} g புதிய தாவரப் பொருள்). நுகர்வோர் அதில் {f} % எடுக்கின்றன: {H} MJ.",
  "t2":"ஏன் இவ்வளவு குறைவு: பெரும்பாலான ஒளி இலைகளில் விழுவதில்லை, தவறான நிறத்தில் உள்ளது, அல்லது வெப்பமாகிறது; ஒளிச்சேர்க்கை சுமார் 1–2 % மட்டுமே சேமிக்கிறது. தாவரங்களும் உயிர் வாழ வேண்டும், எனவே தாம் தயாரித்ததில் ஒரு பகுதியைச் சுவாசத்துக்குச் செலவழிக்கின்றன. நிகர உற்பத்தித்திறன் மட்டுமே விலங்குகளை அடையும்.",
  "t3.forest":"ஆண்டு முழுவதும் வெப்பமும் ஈரமும் வெயிலும் உள்ள மழைக்காடுகளுக்கு நிலத்தில் அதிக நிகர உற்பத்தித்திறன் (ஆண்டுக்குச் சுமார் 2200 g/m²). பாலைவனத்துக்கு அதிக வெயில் கிடைத்தாலும் நீர் குறைவு, எனவே சுமார் 90 g/m² மட்டுமே: அங்கு வரம்பு நீர், ஒளி அல்ல.",
  "t3.crop":"உழவர்கள் பாசனம், உரம், நல்ல விதைகள் மூலம் நிகர உற்பத்தித்திறனை உயர்த்தி, அதில் பெரும் பகுதியைத் தானியமாக அறுவடை செய்கின்றனர். நெல், மக்காச்சோள வயல்கள் ஆண்டுக்கு 1500 g/m² வரை அடையும்; மீதி வைக்கோல், வேர்கள், மண் உயிரிகளுக்கு உணவாகிறது.",
  "t3.ocean":"திறந்த கடலில் மிதக்கும் நுண்ணிய பாசிகள் (தாவர மிதவை உயிரிகள்) உற்பத்தியாளர்கள். ஊட்டச்சத்து குறைவால் ஒவ்வொரு m² உம் வறியது (ஆண்டுக்குச் சுமார் 125 g), ஆனால் கடல் மிகப் பெரியதால் உலக நிகர உற்பத்தித்திறனில் ஏறக்குறைய பாதியைத் தருகிறது. மேயும் உயிரிகள் பெரும் பகுதியை விரைவில் உண்கின்றன.",
  "t3.grass":"புல்வெளிகள் ஆண்டுக்குச் சுமார் 600 g/m² உருவாக்குகின்றன. மேயும் விலங்குகள் நிகர உற்பத்தியில் ஒரு பகுதியை உண்கின்றன; சரியான மேய்ச்சல் புல்லை மீண்டும் வளர விடும், மிக அதிக விலங்குகள் புல்லை அழித்து மண் அரிப்பை உண்டாக்கும்.",
  "t4":"கேளுங்கள்: வெப்பமான இரவில் தாவரங்கள் அதிகம் சுவாசித்தால் நிகர உற்பத்தித்திறன் என்னவாகும்? r ஐ உயர்த்திப் பட்டைகளை ஒப்பிடுங்கள். பிறகு: அதிக வெயில் உள்ள பாலைவனம் மழைக்காட்டைவிடக் குறைவான உணவை ஏன் தருகிறது?",
  "q1":"பலகையில்: சூரிய ஒளி {S} MJ/m² ஆண்டுக்கு, தாவரங்கள் {e} % பிடிக்கின்றன, மொத்தத்தில் {r} % சுவாசத்துக்கு, நுகர்வோர் நிகரத்தில் {f} % உண்கின்றன. மொத்த, நிகர, நுகர்வோரை அடையும் ஆற்றலைக் காண்க.",
  "a1":"மொத்த = {G}; நிகர = {N}; நுகர்வோர் {H} MJ/m² ஆண்டுக்கு",
  "q2":"ஒரு வயலின் மொத்த முதன்மை உற்பத்தித்திறன் {G} MJ/m² ஆண்டுக்கு. தாவரங்கள் அதில் {r} % ஐச் சுவாசத்துக்குச் செலவழிக்கின்றன. நிகர உற்பத்தித்திறனைக் காண்க.",
  "q3":"ஒரு புல்வெளிக்கு ஆண்டுக்கு {S} MJ/m² சூரிய ஒளி கிடைக்கிறது, அதன் மொத்த உற்பத்தித்திறன் {G} MJ/m². தாவரங்கள் ஒளியில் எத்தனை % பிடிக்கின்றன?",
  "q4":"ஒரு புல்வெளியின் நிகர உற்பத்தித்திறன் {N} MJ/m² ஆண்டுக்கு (உலர்ந்த தாவரப் பொருளில் சுமார் 18 kJ/g). அது ஒரு m² க்கு எத்தனை கிராம் தாவரப் பொருள், மேயும் விலங்குகள் {f} % உண்டால் அவற்றுக்கு எவ்வளவு ஆற்றல்?",
  "a4":"≈ {g} g/m²; {H} MJ/m² ஆண்டுக்கு",
  "c.ex.forest":"மழைக்காடு: வெப்பம், ஈரம், வெயில்","c.ex.crop":"பயிர் வயல்","c.ex.ocean":"கடல்: தாவர மிதவை உயிரிகள்","c.ex.grass":"மேயும் விலங்குகளுடன் புல்வெளி",
  "c.sun":"சூரிய ஒளி {S} MJ/m²","c.heat":"சுவாச வெப்பம்","c.G":"மொத்த","c.R":"சுவாசம் (வெப்பம்)","c.N":"நிகர","c.H":"நுகர்வோருக்கு","c.unit":"ஆற்றல்: MJ ஒரு m² க்கு ஆண்டுக்கு",
  "c.typ":"வழக்கமான நிகர உற்பத்தி (g ஒரு m² க்கு ஆண்டுக்கு)","c.t.forest":"மழைக்காடு","c.t.crop":"பயிர் வயல்","c.t.grass":"புல்வெளி","c.t.ocean":"திறந்த கடல்","c.t.desert":"பாலைவனம்","c.now":"இப்போது {g}",
  "c.rule1":"நிகர = மொத்த − சுவாசம்","c.rule2":"நிகர மட்டுமே நுகர்வோருக்கு உணவு"
 },
 kn:{
   "sw.forest":"ಬೆಚ್ಚಗಿನ, ತೇವದ ಉಷ್ಣವಲಯದ ಮಳೆಕಾಡಿನಲ್ಲಿ ಪ್ರತಿ ಚದರ ಮೀಟರ್‌ಗೆ ವರ್ಷಕ್ಕೆ {S} MJ ಸೂರ್ಯನ ಬೆಳಕು ಸಿಗುತ್ತದೆ (MJ, ಮೆಗಾಜೂಲ್: ಹತ್ತು ಲಕ್ಷ ಜೂಲ್ ಶಕ್ತಿ).","sw.crop":"ಬೆಳೆಯ ಹೊಲದಲ್ಲಿ ಪ್ರತಿ ಚದರ ಮೀಟರ್‌ಗೆ ವರ್ಷಕ್ಕೆ {S} MJ ಸೂರ್ಯನ ಬೆಳಕು ಸಿಗುತ್ತದೆ (MJ, ಮೆಗಾಜೂಲ್: ಹತ್ತು ಲಕ್ಷ ಜೂಲ್ ಶಕ್ತಿ).","sw.ocean":"ಸಮುದ್ರದಲ್ಲಿ, ಚಿಕ್ಕ ತೇಲುವ ಸಸ್ಯಗಳು (ಪ್ಲವಕಗಳು) ವಾಸಿಸುವಲ್ಲಿ, ಪ್ರತಿ ಚದರ ಮೀಟರ್‌ಗೆ ವರ್ಷಕ್ಕೆ {S} MJ ಸೂರ್ಯನ ಬೆಳಕು ಸಿಗುತ್ತದೆ (MJ, ಮೆಗಾಜೂಲ್: ಹತ್ತು ಲಕ್ಷ ಜೂಲ್ ಶಕ್ತಿ).","sw.grass":"ದನಗಳು ಮೇಯುವ ಹುಲ್ಲುಗಾವಲಿನಲ್ಲಿ ಪ್ರತಿ ಚದರ ಮೀಟರ್‌ಗೆ ವರ್ಷಕ್ಕೆ {S} MJ ಸೂರ್ಯನ ಬೆಳಕು ಸಿಗುತ್ತದೆ (MJ, ಮೆಗಾಜೂಲ್: ಹತ್ತು ಲಕ್ಷ ಜೂಲ್ ಶಕ್ತಿ).","sw.here":"ಇಲ್ಲಿ ಪ್ರತಿ ಚದರ ಮೀಟರ್‌ಗೆ ವರ್ಷಕ್ಕೆ {S} MJ ಸೂರ್ಯನ ಬೆಳಕು ಸಿಗುತ್ತದೆ (MJ, ಮೆಗಾಜೂಲ್: ಹತ್ತು ಲಕ್ಷ ಜೂಲ್ ಶಕ್ತಿ).","sw.idea":"ಸಸ್ಯಗಳು ಸ್ವಲ್ಪ ಸೂರ್ಯನ ಬೆಳಕನ್ನು ಹಿಡಿದು ಸಕ್ಕರೆಯಲ್ಲಿ ಸಂಗ್ರಹಿಸುತ್ತವೆ: <b>ಒಟ್ಟು ಉತ್ಪಾದಕತೆ</b> (ಹಿಡಿದದ್ದೆಲ್ಲ). ಬದುಕಲು ಸ್ವಲ್ಪ ಖರ್ಚು ಮಾಡುತ್ತವೆ (ಉಸಿರಾಟ). ಉಳಿದದ್ದು ಹೊಸ ಸಸ್ಯ ದ್ರವ್ಯವಾಗುತ್ತದೆ: <b>ನಿವ್ವಳ ಉತ್ಪಾದಕತೆ</b>.","sw.caught":"ಹಿಡಿದದ್ದು: {S} × {e} % = <b>{G} MJ</b>.","sw.caughtTiny":"ಹಿಡಿದದ್ದು: {S} × {e} % = <b>{G} MJ</b>. ಸೂರ್ಯನ ಬೆಳಕಿನ ತುಂಬಾ ಚಿಕ್ಕ ಪಾಲು ಮಾತ್ರ!","sw.burn":"ಉಸಿರಾಟದಲ್ಲಿ ಖರ್ಚು: {r} % = {R} MJ. ಉಳಿದದ್ದು: {G} − {R} {eq} <b>{N} MJ</b> ನಿವ್ವಳ ಉತ್ಪಾದಕತೆ, ಪ್ರತಿ m² ಗೆ ಸುಮಾರು {g} g ಹೊಸ ಸಸ್ಯ ದ್ರವ್ಯ.","sw.eat":"ಪ್ರಾಣಿಗಳು ಅದರ {f} % ತಿನ್ನುತ್ತವೆ: {N} × {f} % ≈ <b>{H} MJ</b> ಗ್ರಾಹಕಗಳಿಗೆ ಹೋಗುತ್ತದೆ.","sw.try":"ಮಾಡಿ ನೋಡು: \"ಸಸ್ಯಗಳು ಹಿಡಿದ ಪಾಲು\" ಸ್ಲೈಡರ್ ಎಳೆ, ಮರುಭೂಮಿಯಿಂದ ಮಳೆಕಾಡಿನವರೆಗಿನ ಪಟ್ಟಿಗಳ ಮೇಲೆ ಕೆಂಪು ಗುರುತು ಚಲಿಸುವುದನ್ನು ನೋಡು.",
  "short":"ನಿವ್ವಳ = ಒಟ್ಟು − R",
  "name":"ಪರಿಸರ ವ್ಯವಸ್ಥೆಯ ಉತ್ಪಾದಕತೆ ಮತ್ತು ಶಕ್ತಿ ಹರಿವು (ಒಟ್ಟು, ನಿವ್ವಳ)",
  "fsub":"ಒಟ್ಟು = ಒಟ್ಟು ಪ್ರಾಥಮಿಕ ಉತ್ಪಾದಕತೆ (ಸಸ್ಯಗಳು ಹಿಡಿಯುವ ಶಕ್ತಿ), S = ಸಸ್ಯಗಳನ್ನು ತಲುಪುವ ಸೂರ್ಯನ ಬೆಳಕು, e = ಹಿಡಿದ ಪಾಲು, R = ಸಸ್ಯಗಳ ಉಸಿರಾಟಕ್ಕೆ ಬಳಸಿದ ಶಕ್ತಿ (ಪಾಲು r), ನಿವ್ವಳ = ನಿವ್ವಳ ಪ್ರಾಥಮಿಕ ಉತ್ಪಾದಕತೆ, ಬೆಳವಣಿಗೆ ಮತ್ತು ಭಕ್ಷಕಗಳಿಗೆ ಉಳಿದದ್ದು",
  "idea":"ಉತ್ಪಾದಕಗಳು ಸೂರ್ಯನ ಬೆಳಕನ್ನು ರಾಸಾಯನಿಕ ಶಕ್ತಿಯಾಗಿ ಬದಲಿಸುತ್ತವೆ: ಇದೇ ಒಟ್ಟು ಪ್ರಾಥಮಿಕ ಉತ್ಪಾದಕತೆ. ಸಸ್ಯಗಳು ಅದರ ಒಂದು ಭಾಗವನ್ನು ತಮ್ಮ ಉಸಿರಾಟಕ್ಕೆ (R) ಖರ್ಚು ಮಾಡುತ್ತವೆ; ಉಳಿದದ್ದು, ನಿವ್ವಳ ಪ್ರಾಥಮಿಕ ಉತ್ಪಾದಕತೆ (ನಿವ್ವಳ = ಒಟ್ಟು − R), ಹೊಸ ಸಸ್ಯ ದ್ರವ್ಯವಾಗುತ್ತದೆ. ಇದೇ ಪ್ರತಿ ಭಕ್ಷಕ ಮತ್ತು ವಿಘಟಕದ ಆಹಾರ; ಆದ್ದರಿಂದ ಪರಿಸರ ವ್ಯವಸ್ಥೆ ಎಷ್ಟು ಜೀವವನ್ನು ಪೋಷಿಸಬಲ್ಲದು ಎಂಬುದನ್ನು ಇದು ನಿರ್ಧರಿಸುತ್ತದೆ.",
  "p.S":"ವರ್ಷಕ್ಕೆ ಸೂರ್ಯನ ಬೆಳಕು S","p.e":"ಸಸ್ಯಗಳು ಹಿಡಿದ ಪಾಲು e","p.r":"ಉಸಿರಾಟಕ್ಕೆ ಬಳಸಿದ ಪಾಲು r","p.f":"ಭಕ್ಷಕಗಳು ತಿಂದ ಪಾಲು f",
  "ex.forest":"🌳 ಉಷ್ಣವಲಯದ ಮಳೆಕಾಡು","ex.crop":"🌽 ಬೆಳೆಯ ಹೊಲ","ex.ocean":"🌊 ಸಮುದ್ರದ ಪ್ಲವಕಗಳು","ex.grass":"🐄 ಹುಲ್ಲುಗಾವಲಿನಲ್ಲಿ ಮೇಯುವಿಕೆ",
  "u.e":"MJ/m² ವರ್ಷಕ್ಕೆ","v.G":"ಒಟ್ಟು ಪ್ರಾಥಮಿಕ ಉತ್ಪಾದಕತೆ","v.R":"ಉಸಿರಾಟಕ್ಕೆ ಬಳಕೆ R","v.N":"ನಿವ್ವಳ ಪ್ರಾಥಮಿಕ ಉತ್ಪಾದಕತೆ","v.g":"ವರ್ಷಕ್ಕೆ ಹೊಸ ಸಸ್ಯ ದ್ರವ್ಯ","v.H":"ಭಕ್ಷಕಗಳಿಗೆ ಶಕ್ತಿ",
  "t1":"ಪ್ರತಿ m² ಮೇಲೆ ವರ್ಷದಲ್ಲಿ {S} MJ ಸೂರ್ಯನ ಬೆಳಕು ಬೀಳುತ್ತದೆ; ಸಸ್ಯಗಳು {e} % ಹಿಡಿಯುತ್ತವೆ, ಆದ್ದರಿಂದ ಒಟ್ಟು = {G}. ಅವು {r} % ಉಸಿರಾಟಕ್ಕೆ ಬಳಸುತ್ತವೆ, ನಿವ್ವಳ = {N} MJ ಉಳಿಯುತ್ತದೆ (ಪ್ರತಿ m² ಗೆ ಸುಮಾರು {g} g ಹೊಸ ಸಸ್ಯ ದ್ರವ್ಯ). ಭಕ್ಷಕಗಳು ಅದರ {f} % ತೆಗೆದುಕೊಳ್ಳುತ್ತವೆ: {H} MJ.",
  "t2":"ಇಷ್ಟು ಕಡಿಮೆ ಏಕೆ: ಹೆಚ್ಚಿನ ಬೆಳಕು ಎಲೆಗಳ ಮೇಲೆ ಬೀಳುವುದಿಲ್ಲ, ತಪ್ಪು ಬಣ್ಣದ್ದಾಗಿರುತ್ತದೆ, ಅಥವಾ ಶಾಖವಾಗುತ್ತದೆ; ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆ ಸುಮಾರು 1–2 % ಮಾತ್ರ ಸಂಗ್ರಹಿಸುತ್ತದೆ. ಸಸ್ಯಗಳು ಬದುಕಬೇಕು ಕೂಡ, ಆದ್ದರಿಂದ ತಾವು ಮಾಡಿದ್ದರಲ್ಲಿ ಒಂದು ಭಾಗವನ್ನು ಉಸಿರಾಟಕ್ಕೆ ಬಳಸುತ್ತವೆ. ನಿವ್ವಳ ಉತ್ಪಾದಕತೆ ಮಾತ್ರ ಪ್ರಾಣಿಗಳನ್ನು ತಲುಪುತ್ತದೆ.",
  "t3.forest":"ವರ್ಷಪೂರ್ತಿ ಬೆಚ್ಚಗೆ, ತೇವವಾಗಿ, ಬಿಸಿಲಿರುವ ಮಳೆಕಾಡುಗಳಿಗೆ ನೆಲದ ಮೇಲೆ ಅತಿ ಹೆಚ್ಚು ನಿವ್ವಳ ಉತ್ಪಾದಕತೆ (ವರ್ಷಕ್ಕೆ ಸುಮಾರು 2200 g/m²). ಮರುಭೂಮಿಗೆ ಹೆಚ್ಚು ಬಿಸಿಲು ಸಿಕ್ಕರೂ ನೀರು ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಸುಮಾರು 90 g/m² ಮಾತ್ರ: ಅಲ್ಲಿ ಮಿತಿ ನೀರು, ಬೆಳಕಲ್ಲ.",
  "t3.crop":"ರೈತರು ನೀರಾವರಿ, ಗೊಬ್ಬರ, ಉತ್ತಮ ಬೀಜಗಳಿಂದ ನಿವ್ವಳ ಉತ್ಪಾದಕತೆಯನ್ನು ಹೆಚ್ಚಿಸಿ, ಅದರ ದೊಡ್ಡ ಭಾಗವನ್ನು ಧಾನ್ಯವಾಗಿ ಕೊಯ್ಯುತ್ತಾರೆ. ಭತ್ತ, ಮೆಕ್ಕೆಜೋಳದ ಹೊಲಗಳು ವರ್ಷಕ್ಕೆ 1500 g/m² ವರೆಗೆ ತಲುಪುತ್ತವೆ; ಉಳಿದದ್ದು ಹುಲ್ಲು, ಬೇರುಗಳು, ಮಣ್ಣಿನ ಜೀವಿಗಳ ಆಹಾರವಾಗುತ್ತದೆ.",
  "t3.ocean":"ತೆರೆದ ಸಮುದ್ರದಲ್ಲಿ ತೇಲುವ ಸೂಕ್ಷ್ಮ ಪಾಚಿಗಳು (ಸಸ್ಯ ಪ್ಲವಕಗಳು) ಉತ್ಪಾದಕಗಳು. ಪೋಷಕಾಂಶ ಕಡಿಮೆ ಇರುವುದರಿಂದ ಪ್ರತಿ m² ಬಡವಾಗಿದೆ (ವರ್ಷಕ್ಕೆ ಸುಮಾರು 125 g), ಆದರೆ ಸಮುದ್ರ ಅಷ್ಟು ವಿಶಾಲವಾಗಿರುವುದರಿಂದ ಜಗತ್ತಿನ ನಿವ್ವಳ ಉತ್ಪಾದಕತೆಯ ಸುಮಾರು ಅರ್ಧ ನೀಡುತ್ತದೆ. ಮೇಯುವ ಜೀವಿಗಳು ದೊಡ್ಡ ಭಾಗವನ್ನು ಬೇಗ ತಿನ್ನುತ್ತವೆ.",
  "t3.grass":"ಹುಲ್ಲುಗಾವಲುಗಳು ವರ್ಷಕ್ಕೆ ಸುಮಾರು 600 g/m² ಉತ್ಪಾದಿಸುತ್ತವೆ. ಮೇಯುವ ಪ್ರಾಣಿಗಳು ನಿವ್ವಳ ಉತ್ಪಾದನೆಯ ಒಂದು ಭಾಗ ತಿನ್ನುತ್ತವೆ; ಸರಿಯಾದ ಮೇಯುವಿಕೆ ಹುಲ್ಲು ಮತ್ತೆ ಬೆಳೆಯಲು ಬಿಡುತ್ತದೆ, ಅತಿ ಹೆಚ್ಚು ಪ್ರಾಣಿಗಳು ಹುಲ್ಲನ್ನು ನಾಶಮಾಡಿ ಮಣ್ಣಿನ ಸವೆತ ಉಂಟುಮಾಡುತ್ತವೆ.",
  "t4":"ಕೇಳಿ: ಬಿಸಿ ರಾತ್ರಿಯಲ್ಲಿ ಸಸ್ಯಗಳು ಹೆಚ್ಚು ಉಸಿರಾಡಿದರೆ ನಿವ್ವಳ ಉತ್ಪಾದಕತೆ ಏನಾಗುತ್ತದೆ? r ಹೆಚ್ಚಿಸಿ ಕಂಬಗಳನ್ನು ಹೋಲಿಸಿ. ನಂತರ: ಹೆಚ್ಚು ಬಿಸಿಲಿನ ಮರುಭೂಮಿ ಮಳೆಕಾಡಿಗಿಂತ ಕಡಿಮೆ ಆಹಾರ ಏಕೆ ನೀಡುತ್ತದೆ?",
  "q1":"ಫಲಕದಲ್ಲಿ: ಸೂರ್ಯನ ಬೆಳಕು {S} MJ/m² ವರ್ಷಕ್ಕೆ, ಸಸ್ಯಗಳು {e} % ಹಿಡಿಯುತ್ತವೆ, ಒಟ್ಟಿನ {r} % ಉಸಿರಾಟಕ್ಕೆ, ಭಕ್ಷಕಗಳು ನಿವ್ವಳದ {f} % ತಿನ್ನುತ್ತವೆ. ಒಟ್ಟು, ನಿವ್ವಳ, ಭಕ್ಷಕಗಳನ್ನು ತಲುಪುವ ಶಕ್ತಿ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "a1":"ಒಟ್ಟು = {G}; ನಿವ್ವಳ = {N}; ಭಕ್ಷಕಗಳು {H} MJ/m² ವರ್ಷಕ್ಕೆ",
  "q2":"ಒಂದು ಹೊಲದ ಒಟ್ಟು ಪ್ರಾಥಮಿಕ ಉತ್ಪಾದಕತೆ {G} MJ/m² ವರ್ಷಕ್ಕೆ. ಸಸ್ಯಗಳು ಅದರ {r} % ಉಸಿರಾಟಕ್ಕೆ ಬಳಸುತ್ತವೆ. ನಿವ್ವಳ ಉತ್ಪಾದಕತೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"ಒಂದು ಹುಲ್ಲುಗಾವಲಿಗೆ ವರ್ಷಕ್ಕೆ {S} MJ/m² ಸೂರ್ಯನ ಬೆಳಕು ಸಿಗುತ್ತದೆ, ಅದರ ಒಟ್ಟು ಉತ್ಪಾದಕತೆ {G} MJ/m². ಸಸ್ಯಗಳು ಬೆಳಕಿನ ಎಷ್ಟು % ಹಿಡಿಯುತ್ತವೆ?",
  "q4":"ಒಂದು ಹುಲ್ಲುಗಾವಲಿನ ನಿವ್ವಳ ಉತ್ಪಾದಕತೆ {N} MJ/m² ವರ್ಷಕ್ಕೆ (ಒಣ ಸಸ್ಯ ದ್ರವ್ಯದಲ್ಲಿ ಸುಮಾರು 18 kJ/g). ಅದು ಪ್ರತಿ m² ಗೆ ಎಷ್ಟು ಗ್ರಾಂ ಸಸ್ಯ ದ್ರವ್ಯ, ಮೇಯುವ ಪ್ರಾಣಿಗಳು {f} % ತಿಂದರೆ ಅವಕ್ಕೆ ಎಷ್ಟು ಶಕ್ತಿ?",
  "a4":"≈ {g} g/m²; {H} MJ/m² ವರ್ಷಕ್ಕೆ",
  "c.ex.forest":"ಮಳೆಕಾಡು: ಬೆಚ್ಚಗೆ, ತೇವ, ಬಿಸಿಲು","c.ex.crop":"ಬೆಳೆಯ ಹೊಲ","c.ex.ocean":"ಸಮುದ್ರ: ಸಸ್ಯ ಪ್ಲವಕಗಳು","c.ex.grass":"ಮೇಯುವ ಪ್ರಾಣಿಗಳೊಂದಿಗೆ ಹುಲ್ಲುಗಾವಲು",
  "c.sun":"ಸೂರ್ಯನ ಬೆಳಕು {S} MJ/m²","c.heat":"ಉಸಿರಾಟದ ಶಾಖ","c.G":"ಒಟ್ಟು","c.R":"ಉಸಿರಾಟ (ಶಾಖ)","c.N":"ನಿವ್ವಳ","c.H":"ಭಕ್ಷಕಗಳಿಗೆ","c.unit":"ಶಕ್ತಿ: MJ ಪ್ರತಿ m² ವರ್ಷಕ್ಕೆ",
  "c.typ":"ಸಾಮಾನ್ಯ ನಿವ್ವಳ ಉತ್ಪಾದಕತೆ (g ಪ್ರತಿ m² ವರ್ಷಕ್ಕೆ)","c.t.forest":"ಮಳೆಕಾಡು","c.t.crop":"ಬೆಳೆಯ ಹೊಲ","c.t.grass":"ಹುಲ್ಲುಗಾವಲು","c.t.ocean":"ತೆರೆದ ಸಮುದ್ರ","c.t.desert":"ಮರುಭೂಮಿ","c.now":"ಈಗ {g}",
  "c.rule1":"ನಿವ್ವಳ = ಒಟ್ಟು − ಉಸಿರಾಟ","c.rule2":"ನಿವ್ವಳ ಮಾತ್ರ ಭಕ್ಷಕಗಳ ಆಹಾರ"
 }
},
kw:{
  en:{law:["primary productivity","productivity","gpp","npp","gross primary","net primary","energy flow","primary production"],
    ex:{forest:["rainforest","rain forest","tropical forest","desert"],crop:["crop field","maize field","rice field","wheat field","harvested"],ocean:["phytoplankton","open ocean","ocean plankton","zooplankton"],grass:["grazing","graze","pasture","grassland grazing"]},
    param:{S:["sunlight"],e:["efficiency"],r:["respiration"]},
    pp:["primary productivity","productivity","gpp","npp","gross primary","net primary","primary production","productividad","ppb","ppn","उत्पादकता","ఉత్పాదకత","உற்பத்தித்திறன","ಉತ್ಪಾದಕತೆ"],
    effw:["captur","efficien","absorb","photosynth","captad","eficiencia","ग्रहण","पकड़","గ్రహణ","పట్టు","பிடி","ಹಿಡಿತ","ಹಿಡಿ"],
    resw:["respir","respiración","श्वसन","శ్వాసక్రియ","சுவாச","ಉಸಿರಾಟ"],
    eatw:["eaten","eat by","graze","grazing","harvest","consumer","comen","comido","cosech","consumidor","खाया","उपभोक्ता","తిన","மேய்ச்சல","நுகர்வோர","உண்","ಮೇಯು","ತಿನ್ನ","ಭಕ್ಷಕ"]},
  es:{law:["productividad primaria","productividad","ppb","ppn","flujo de energía"],
    ex:{forest:["selva","bosque tropical","desierto"],crop:["campo de cultivo","maizal","arrozal","cosecha"],ocean:["fitoplancton","mar abierto","plancton del océano"],grass:["pastoreo","pastizal","ganado pasta"]},
    param:{S:["luz solar"],e:["eficiencia"],r:["respiración"]}},
  hi:{law:["प्राथमिक उत्पादकता","उत्पादकता","सकल प्राथमिक","शुद्ध प्राथमिक","ऊर्जा प्रवाह"],
    ex:{forest:["वर्षावन","मरुस्थल"],crop:["फसल का खेत","फसल के खेत","धान का खेत","धान के खेत","मक्का"],ocean:["प्लवक","समुद्र"],grass:["चराई","चरागाह"]},
    param:{S:["धूप"],r:["श्वसन"]}},
  te:{law:["ప్రాథమిక ఉత్పాదకత","ఉత్పాదకత","స్థూల ప్రాథమిక","నికర ప్రాథమిక","శక్తి ప్రవాహం"],
    ex:{forest:["వర్షారణ్య","ఎడారి"],crop:["పంట పొలం","వరి పొలం","మొక్కజొన్న పొలం"],ocean:["ప్లవక","సముద్ర"],grass:["మేత","పచ్చిక","గడ్డి మైదానం"]},
    param:{S:["సూర్యకాంతి"],r:["శ్వాసక్రియ"]}},
  ta:{law:["முதன்மை உற்பத்தித்திறன்","உற்பத்தித்திறன்","மொத்த முதன்மை","நிகர முதன்மை","ஆற்றல் ஓட்டம்"],
    ex:{forest:["மழைக்காடு","பாலைவனம்"],crop:["பயிர் வயல்","நெல் வயல்"],ocean:["மிதவை உயிரி","கடல்"],grass:["மேய்ச்சல்","புல்வெளி"]},
    param:{S:["சூரிய ஒளி"],r:["சுவாசம்"]}},
  kn:{law:["ಪ್ರಾಥಮಿಕ ಉತ್ಪಾದಕತೆ","ಉತ್ಪಾದಕತೆ","ಒಟ್ಟು ಪ್ರಾಥಮಿಕ","ನಿವ್ವಳ ಪ್ರಾಥಮಿಕ","ಶಕ್ತಿ ಹರಿವು"],
    ex:{forest:["ಮಳೆಕಾಡು","ಮರುಭೂಮಿ"],crop:["ಬೆಳೆಯ ಹೊಲ","ಭತ್ತದ ಗದ್ದೆ"],ocean:["ಪ್ಲವಕ","ಸಮುದ್ರ"],grass:["ಮೇಯುವಿಕೆ","ಹುಲ್ಲುಗಾವಲು"]},
    param:{S:["ಸೂರ್ಯನ ಬೆಳಕು"],r:["ಉಸಿರಾಟ"]}}
}
});
})(window.TB);
