// Ecological Succession & Ecological Pyramids — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages (NCERT class 12). How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick,rint}=TB;
const ID='succession', tx=TB.tr(ID);
// stage k = 0..4 from the share of the way to climax (Y ÷ T); the community of each stage on a 100 m² plot (illustrative numbers):
// producers, herbivores, carnivores (counts) and producer energy (kJ/m² per year); herbivores get ≈ 10 %, carnivores ≈ 1 %
const NP=[8000,5000,3000,1600,6], NH=[300,500,800,1200,2400], NC=[15,25,40,60,90], EP=[150,350,600,900,1200];
const SERE={rock:'r',pond:'p',field:'f',tree:'f'}, TY={r:0,p:1,f:2};
const N=(v,d,a,b)=>{ v=+v; return isFinite(v)?clamp(v,a,b):d; };
const exId=ex=>SERE[ex&&ex.id]?ex.id:'field';
TB.topic({
id:ID, subj:'bio', ord:72, short:'pioneer → climax',
hint:[],
// succession / pyramid-of-numbers words beat the food chain and productivity topics
route:[{kw:'sc',s:16}],
formula:'stage = Y ÷ T;  E₂ ≈ 10 % E₁',
params:{ Y:{l:'p.Y',u:'y',min:0,max:1000,step:5}, T:{l:'p.T',u:'y',min:20,max:1000,step:10} },
examples:[
  {id:'rock',set:{Y:300,T:1000}},
  {id:'pond',set:{Y:150,T:500}},
  {id:'field',set:{Y:40,T:150}},
  {id:'tree',set:{Y:150,T:150}}
],
calc(p){ const Y=N(p.Y,40,0,1e5), T=N(p.T,150,1,1e5), f=clamp(Y/T,0,1), k=Y>=T?4:Math.min(4,Math.floor(5*f));
  const P=NP[k], Hh=NH[k], C=NC[k], E=EP[k]; return {Y,T,f,k,P,H:Hh,C,E,EH:E*0.1,EC:E*0.01,inv:P<Hh}; },
vals(p,r,ex){ const s=SERE[exId(ex)];
  return [[tx('v.ty'),tx('ty.'+TY[s])],[tx('v.st'),(r.k+1)+' / 5 · '+tx('sg.'+s+r.k)],[tx('v.f'),fmt(r.f*100,0)+' %'],
    [tx('c.num'),fmt(r.P)+' → '+fmt(r.H)+' → '+fmt(r.C)+' ('+tx(r.inv?'c.inv':'c.up')+')'],[tx('c.en'),fmt(r.E)+' → '+fmt(r.EH)+' → '+fmt(r.EC,1)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], id=exId(ex), s=SERE[id], st=tx('sg.'+s+r.k), S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  out.push(S('set_'+id)+' '+S('years',{Y:fmt(r.Y),T:fmt(r.T)}));
  out.push(S('what'));
  out.push(r.Y===0?S('zero',{st}):S(r.f>=1?'full':'part',{Y:fmt(r.Y),T:fmt(r.T),pc:fmt(r.f*100,0),n:r.k+1,st}));
  out.push(S('plot',{P:fmt(r.P),H:fmt(r.H),C:fmt(r.C)})+' '+S(r.inv?'inv':'up'));
  out.push(S('energy',{E:fmt(r.E),EH:fmt(r.EH),EC:fmt(r.EC,1)}));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const id=exId(ex), s=SERE[id];
  return [tx('t1',{y:fmt(r.Y),pc:fmt(r.f*100,0),T:fmt(r.T),n:r.k+1,st:tx('sg.'+s+r.k)}),tx('t2.'+s),tx('t3.'+id),tx('t4',{sh:tx(r.inv?'c.inv':'c.up')})]; },
draw(c,W,H,p,r,t,ex){
  const fin=t>=999, id=exId(ex), s=SERE[id], k=r.k, sw=fin?0:Math.sin(t*2);
  sky(c,W,H,'#bbdefb','#e3f2fd');
  label(c,tx('c.set.'+id),290,26,'#1e2240',15);
  // ---- left: the place, changing stage by stage
  c.save(); rr(c,12,48,556,330,14); c.clip();
  const g=c.createLinearGradient(0,48,0,378); g.addColorStop(0,'#90caf9'); g.addColorStop(1,'#e1f5fe'); c.fillStyle=g; c.fillRect(12,48,556,330);
  c.fillStyle='#fff59d'; c.beginPath(); c.arc(510,90,24,0,7); c.fill();
  const gy=300;
  if(s==='r'){ c.fillStyle='#9e9e9e'; c.beginPath(); c.moveTo(12,378); c.lineTo(12,gy-10); c.quadraticCurveTo(200,gy-60,568,gy); c.lineTo(568,378); c.fill();
    c.fillStyle='#8d6e63'; c.globalAlpha=clamp(r.f*1.2,0,1); c.fillRect(12,gy,556,78); c.globalAlpha=1; }
  else if(s==='p'){ c.fillStyle='#8d6e63'; c.fillRect(12,gy,556,78); const ww=Math.max(0,420*(1-r.f)); c.fillStyle='#4fc3f7'; c.beginPath(); c.ellipse(290,gy+22,ww/2+1,30*(1-r.f)+2,0,0,7); c.fill();
    c.strokeStyle='rgba(255,255,255,0.7)'; c.lineWidth=2; for(let i=0;i<3&&ww>40;i++){ const R=((fin?20:t*20)+i*25)%Math.max(20,ww/2); c.beginPath(); c.ellipse(290,gy+22,R,R*0.2,0,0,7); c.stroke(); } }
  else { c.fillStyle='#a1887f'; c.fillRect(12,gy,556,78); c.strokeStyle='#8d6e63'; c.lineWidth=2; for(let i=0;i<8;i++){ c.beginPath(); c.moveTo(12,gy+8+i*9); c.lineTo(568,gy+8+i*9); c.stroke(); } }
  // plants of every stage reached so far
  const xs=i=>30+((i*97)%520), wet=x=>s==='p'&&Math.abs(x-290)<210*(1-r.f);
  if(k>=0){ for(let i=0;i<30;i++){ const x=xs(i), y=gy-2+(i%3)*4;
      if(s==='r'){ c.fillStyle=i%2?'#cddc39':'#ffb74d'; c.beginPath(); c.arc(x,y-((x-12)/556)*30+8,4+i%3,0,7); c.fill(); }
      else if(s==='p'){ if(wet(x)){ c.fillStyle='#2e7d32'; c.beginPath(); c.arc(x,gy+18+(i%4)*5+Math.sin(t+i)*2,2.5,0,7); c.fill(); } }
      else { c.strokeStyle='#7cb342'; c.lineWidth=2; c.beginPath(); c.moveTo(x,gy); c.lineTo(x+3*sw,gy-10); c.stroke(); } } }
  if(k>=1){ for(let i=0;i<20;i++){ const x=xs(i+40); if(s==='p'){ if(wet(x)){ c.strokeStyle='#388e3c'; c.lineWidth=2; c.beginPath(); c.moveTo(x,gy+40); c.quadraticCurveTo(x+6*sw,gy+28,x,gy+14); c.stroke(); } }
      else { c.fillStyle=s==='r'?'#558b2f':'#9ccc65'; c.beginPath(); c.ellipse(x,gy-4,12,6,0,0,7); c.fill(); } } }
  if(k>=2){ for(let i=0;i<26;i++){ const x=xs(i+70); if(s==='p'&&wet(x)){ c.fillStyle='#66bb6a'; c.beginPath(); c.ellipse(x,gy+16,9,4,0,0,7); c.fill(); continue; }
      c.strokeStyle='#689f38'; c.lineWidth=2; for(let j=-1;j<=1;j++){ c.beginPath(); c.moveTo(x+j*3,gy); c.lineTo(x+j*6+4*sw,gy-24); c.stroke(); } } }
  if(k>=3){ for(let i=0;i<9;i++){ const x=xs(i+110); if(wet(x)) continue; c.fillStyle=s==='p'?'#8bc34a':'#33691e'; c.beginPath(); c.arc(x,gy-16,18,0,7); c.arc(x+14,gy-10,14,0,7); c.fill(); } }
  if(k>=4){ for(let i=0;i<6;i++){ const x=50+i*92, hh=110+(i%3)*22; if(wet(x)) continue; c.fillStyle='#5d4037'; c.fillRect(x-6,gy-hh,12,hh);
      c.fillStyle=i%2?'#1b5e20':'#2e7d32'; c.beginPath(); c.arc(x+2*sw,gy-hh,40,0,7); c.fill(); }
    if(id==='tree'){ c.fillStyle='#4e342e'; for(let i=0;i<16;i++){ const a=i*0.9+(fin?0:t*0.6), x=142+Math.cos(a)*30, y=gy-110+Math.sin(a*1.3)*24; c.beginPath(); c.arc(x,y,2.5,0,7); c.fill(); }
      c.font='22px '+CF; c.textAlign='center'; c.fillText('🐦',150+(fin?0:Math.sin(t)*40),gy-170); } }
  c.restore();
  // timeline of the five stages
  c.fillStyle=THEME.panel; rr(c,12,388,556,144,14); c.fill();
  label(c,tx('ty.'+TY[s]),290,408,THEME.gold,13);
  for(let i=0;i<5;i++){ const x=26+i*106; c.fillStyle=i===k?THEME.gold:i<k?THEME.good:'rgba(128,128,128,0.35)'; rr(c,x,428,100,18,6); c.fill();
    c.fillStyle=THEME.ink; c.font=(i===k?'800':'600')+' 11px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(tx('sg.'+s+i),x+50,462,102); }
  const mx=26+530*r.f, pul=fin?0:(t*0.8)%1; c.fillStyle=THEME.force; c.beginPath(); c.moveTo(mx,424); c.lineTo(mx-7,414); c.lineTo(mx+7,414); c.fill();
  c.strokeStyle=THEME.force; c.lineWidth=2; c.globalAlpha=1-pul; c.beginPath(); c.arc(mx,437,6+14*pul,0,7); c.stroke(); c.globalAlpha=1;
  c.fillStyle=THEME.ink; c.font='800 13px '+CF; c.textAlign='left'; c.fillText(tx('c.yr',{y:fmt(r.Y)})+' · '+tx('c.stage',{n:k+1}),26,494,320);
  c.textAlign='right'; c.fillText(tx('c.clim',{T:fmt(r.T)}),554,494,220);
  c.fillStyle=THEME.muted; c.font='700 11px '+CF; c.textAlign='left'; c.fillText(tx('c.illus'),26,518,520);
  // ---- right: pyramid of numbers and pyramid of energy for this stage
  c.fillStyle=THEME.panel; rr(c,580,48,368,484,14); c.fill();
  const pyr=(y0,ttl,vals,dig,shape)=>{ label(c,ttl,764,y0,THEME.ink,13); const mxv=Math.max(...vals), cols=['#66bb6a','#ffb74d','#ef5350'], keys=['c.P','c.H','c.C'];
    const grow=fin?1:clamp(((t%7)-0.3)/1.5,0.15,1);
    vals.forEach((v,i)=>{ const w=Math.max(8,250*Math.sqrt(v/mxv))*grow, y=y0+164-i*52; c.fillStyle=cols[i]; rr(c,764-w/2,y-20,w,40,6); c.fill();
      c.fillStyle=THEME.ink; c.font='700 11px '+CF; c.textAlign='left'; c.textBaseline='middle'; c.fillText(tx(keys[i]),592,y-28,110);
      c.font='800 13px '+CF; c.textAlign='right'; c.fillText(fmt(v,dig),936,y-28,100); });
    label(c,shape,764,y0+204,THEME.gold,12); };
  pyr(70,tx('c.num'),[r.P,r.H,r.C],0,tx(r.inv?'c.inv':'c.up'));
  pyr(306,tx('c.en'),[r.E,r.EH,r.EC],1,tx('c.up'));
},
problems(p,r,ex){ const id=exId(ex), s=SERE[id];
  const cur={from:true,q:tx('q1',{y:fmt(r.Y),T:fmt(r.T),ty:tx('ty.'+TY[s]),E:fmt(r.E)}),steps:[tx('s1a',{y:fmt(r.Y),T:fmt(r.T),pc:fmt(r.f*100,0),n:r.k+1,st:tx('sg.'+s+r.k)}),
    fmt(r.E)+' × 0.1 × 0.1 = '+fmt(r.EC,1)+' kJ/m²'],ans:tx('a1',{n:r.k+1,st:tx('sg.'+s+r.k),e:fmt(r.EC,1)})};
  const a=rint(200,2000,100), b=rint(10,60,5);
  const q2={q:tx('q2',{a,b}),steps:[tx('s2a',{a}),tx('s2b',{a,b})],ans:tx('a2')};
  const ph=pick([4,5,6]), zo=pick([18,21,24]);
  const q3={q:tx('q3',{a:ph,b:zo}),steps:[zo+' ÷ '+ph+' = '+fmt(zo/ph,1),tx('s3b')],ans:tx('a3',{x:fmt(zo/ph,1)})};
  const E4=pick([1000,2000,5000,10000]);
  const q4={q:tx('q4',{E:fmt(E4)}),steps:[fmt(E4)+' × 0.1 = '+fmt(E4*0.1),fmt(E4*0.1)+' × 0.1 = '+fmt(E4*0.01)],ans:tx('a4',{h:fmt(E4*0.1),c:fmt(E4*0.01)})};
  return [cur,q2,q3,q4];
},
// "after 300 years ... climax in 1000 years": a number of years near a climax word → T, otherwise → Y
parse(q,nums,setP,x){ const raw=(x.raw||'').toLowerCase(), K=x.KW||{};
  nums.forEach(n=>{ if(n.kind) return; const a=raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim();
    if(!x.has(' '+a.slice(0,14),K.yrs||[])) return; const prev=nums.filter(m=>m.at<n.at).pop(), st=prev?prev.at+String(prev.v).length:0;
    const before=raw.slice(Math.max(st,n.at-34),n.at), after=a.split(/[,;.]|\d/)[0].slice(0,30);
    if(x.has(before,K.clim||[])||x.has(after,K.clim||[])){ setP('T',n.v,tx('p.T')+' = '+fmt(n.v)); } else setP('Y',n.v,tx('p.Y')+' = '+fmt(n.v)); n.kind='used'; }); },
tests:[
  ["en","primary succession on bare rock: lichens and mosses after 300 years, climax forest in 1000 years","rock",{"Y":300,"T":1000}],
  ["en","hydrarch succession: a village pond filling up with plants after 150 years, climax in 500 years","pond",{"Y":150,"T":500}],
  ["en","secondary succession on an abandoned farm field after 40 years; climax in 150 years","field",{"Y":40,"T":150}],
  ["en","inverted pyramid of numbers in a tree: one tree, many insects, few birds","tree",{}],
  ["es","sucesión ecológica en una roca desnuda: líquenes después de 300 años, clímax en 1000 años","rock",{"Y":300,"T":1000}],
  ["es","pirámide de números invertida en un árbol con muchos insectos","tree",{}],
  ["hi","पारिस्थितिक अनुक्रमण: तालाब 150 वर्ष बाद, चरम समुदाय 500 वर्ष में","pond",{"Y":150,"T":500}],
  ["te","ద్వితీయ అనుక్రమం: వదిలేసిన పొలం 40 సంవత్సరాల తర్వాత, శిఖర సమాజం 150 సంవత్సరాలలో","field",{"Y":40,"T":150}],
  ["ta","வெற்றுப் பாறையில் சூழல் வழிமுறை மாற்றம்: 300 ஆண்டுகள், உச்சநிலைச் சமுதாயம் 1000 ஆண்டுகளில்","rock",{"Y":300,"T":1000}],
  ["kn","ಮರದ ಸಂಖ್ಯೆಯ ಪಿರಮಿಡ್ ತಲೆಕೆಳಗು: ಒಂದು ಮರ, ಅನೇಕ ಕೀಟಗಳು","tree",{}]
],
i18n:{
 en:{
   "sw.set_rock":"After a landslide, bare rock is left on a mountain.","sw.set_pond":"An old village pond is slowly filling up.","sw.set_field":"A farm field has been left alone.","sw.set_tree":"In a forest, one big tree is home to many insects and birds.","sw.years":"{Y} years have passed; reaching the stable final community (<b>climax</b>) takes about {T} years.","sw.what":"<b>Succession</b> is the slow, step-by-step change of the living things in one place: first settlers (pioneers) prepare it for the next, until the climax forms.","sw.zero":"0 years: nothing has changed yet. Stage 1 of 5: <b>{st}</b>.","sw.full":"{Y} ÷ {T} is the whole way (100 %): stage {n} of 5, <b>{st}</b>.","sw.part":"{Y} ÷ {T} ≈ {pc} % of the way: stage {n} of 5, <b>{st}</b>.","sw.plot":"On a 100 m² plot: {P} producers (plants) → {H} plant-eaters → {C} meat-eaters.","sw.inv":"Fewer plants than plant-eaters (one big tree feeds many), so the pyramid of numbers is <b>upside down</b>.","sw.up":"Each level has fewer living things, so the pyramid of numbers is <b>upright</b>.","sw.energy":"Energy shrinks about 10 times at every step: {E} → {EH} → {EC} kJ per m² a year. So the energy pyramid is <b>never</b> upside down.","sw.try":"Try it: drag the years slider and watch the stages and the pyramids change.",
  "short":"pioneer → climax",
  "name":"Ecological Succession & Ecological Pyramids",
  "fsub":"Y = years since succession began, T = years to reach the climax; each community prepares the place for the next. Energy passed up: about 10 % per level",
  "idea":"Ecological succession is the gradual, predictable change in the species of an area: pioneer species (lichens on rock, phytoplankton in water) change the place, so new communities replace them, until a stable climax community forms. Ecological pyramids show the producers and consumers of a community: the pyramid of numbers or biomass can be inverted, but the pyramid of energy is always upright.",
  "p.Y":"years since the start Y","p.T":"years to reach climax T",
  "ex.rock":"🪨 Bare rock to forest","ex.pond":"🦆 A pond filling up to land","ex.field":"🌾 An abandoned farm field","ex.tree":"🌳 Inverted pyramid of a tree",
  "ty.0":"primary succession on bare rock (xerarch)","ty.1":"primary succession in water (hydrarch)","ty.2":"secondary succession",
  "sg.r0":"lichens","sg.r1":"mosses","sg.r2":"grasses and herbs","sg.r3":"shrubs","sg.r4":"forest (climax)",
  "sg.p0":"phytoplankton","sg.p1":"submerged plants","sg.p2":"floating plants","sg.p3":"reed swamp and marsh","sg.p4":"forest (climax)",
  "sg.f0":"annual weeds","sg.f1":"grasses","sg.f2":"shrubs","sg.f3":"young trees","sg.f4":"forest (climax)",
  "v.ty":"kind of succession","v.st":"stage","v.f":"share of the way to climax",
  "t1":"{y} years after the start ({pc} % of the way to a climax that takes about {T} years): stage {n} of 5, {st}.",
  "t2.r":"On bare rock, lichens come first: their acids weather the rock into a thin soil. Mosses, then grasses, shrubs and finally trees follow; each community changes the place so that the next can live there (from dry to moderate, mesic, conditions).",
  "t2.p":"In a pond, phytoplankton come first, then rooted submerged plants, floating plants, a reed swamp and a marsh meadow. Silt and dead plants fill the pond until it becomes land and, finally, forest (from wet to mesic conditions).",
  "t2.f":"An abandoned field still has soil and seeds, so secondary succession is much faster than primary succession on rock: weeds, grasses, shrubs and young trees lead to forest in about a century or two.",
  "t3.rock":"Bare rock after a lava flow or a landslide shows primary succession: it can take centuries or longer, because soil must be made first.",
  "t3.pond":"Many village ponds slowly fill with silt and plants; old ponds turn into marshes and then land unless they are cleaned.",
  "t3.field":"Secondary succession also follows forest fires, floods and cleared land: the soil is still there, so the community recovers much faster.",
  "t3.tree":"In a forest, one large tree feeds hundreds of insects, which feed a few birds: the pyramid of numbers is inverted (spindle-shaped). The pyramid of energy is always upright, because about 90 % of the energy is lost at each level.",
  "t4":"Ask: the pyramid of numbers here is {sh}. Why can a pyramid of numbers or biomass be inverted, but a pyramid of energy never? Move Y and watch both pyramids.",
  "c.set.rock":"Mountain: bare rock after a landslide","c.set.pond":"Village: an old pond","c.set.field":"Farm: a field left alone","c.set.tree":"Forest: one big tree",
  "c.num":"pyramid of numbers (100 m² plot)","c.en":"pyramid of energy (kJ/m² per year)","c.P":"producers","c.H":"herbivores","c.C":"carnivores",
  "c.up":"upright","c.inv":"inverted (spindle)","c.stage":"stage {n} of 5","c.yr":"{y} years","c.clim":"climax ≈ {T} years","c.illus":"community numbers are illustrative; real ones vary from place to place",
  "q1":"On the board: {ty}, {y} years after it began; the climax takes about {T} years. Which stage has been reached? The producers store {E} kJ/m² a year: about how much reaches the carnivores?",
  "s1a":"{y} ÷ {T} = {pc} % of the way → stage {n} of 5: {st}","a1":"stage {n} ({st}); carnivores ≈ {e} kJ/m² a year",
  "q2":"One mango tree supports {a} caterpillars, which are eaten by {b} birds. Draw the pyramid of numbers. Is it upright or inverted?",
  "s2a":"Producers: 1 tree; herbivores: {a} caterpillars","s2b":"1 < {a} > {b}: the middle level is the widest","a2":"inverted (spindle-shaped)",
  "q3":"In the sea, phytoplankton have a standing biomass of {a} g/m² and zooplankton {b} g/m². How many times larger is the zooplankton biomass, and what shape is the pyramid of biomass?",
  "s3b":"Consumers outweigh producers, because phytoplankton reproduce fast and are eaten quickly","a3":"{x} times; inverted",
  "q4":"Producers in a grassland store {E} kJ/m² a year. Using the 10 % rule, how much energy reaches the herbivores and the carnivores?",
  "a4":"herbivores {h} kJ/m², carnivores {c} kJ/m²; the energy pyramid is upright"
 },
 es:{
   "sw.set_rock":"Tras un deslizamiento, queda roca desnuda en una montaña.","sw.set_pond":"Un viejo estanque del pueblo se va llenando poco a poco.","sw.set_field":"Un campo de cultivo se ha dejado sin trabajar.","sw.set_tree":"En un bosque, un árbol grande es el hogar de muchos insectos y aves.","sw.years":"Han pasado {Y} años; llegar a la comunidad final estable (<b>clímax</b>) lleva unos {T} años.","sw.what":"La <b>sucesión</b> es el cambio lento, paso a paso, de los seres vivos de un lugar: los primeros colonizadores (pioneros) lo preparan para los siguientes, hasta que se forma el clímax.","sw.zero":"0 años: todavía no ha cambiado nada. Etapa 1 de 5: <b>{st}</b>.","sw.full":"{Y} ÷ {T} es todo el camino (100 %): etapa {n} de 5, <b>{st}</b>.","sw.part":"{Y} ÷ {T} ≈ {pc} % del camino: etapa {n} de 5, <b>{st}</b>.","sw.plot":"En una parcela de 100 m²: {P} productores (plantas) → {H} herbívoros → {C} carnívoros.","sw.inv":"Hay menos plantas que herbívoros (un árbol grande alimenta a muchos), así que la pirámide de números está <b>invertida</b>.","sw.up":"Cada nivel tiene menos seres vivos, así que la pirámide de números está <b>derecha</b>.","sw.energy":"La energía se reduce unas 10 veces en cada paso: {E} → {EH} → {EC} kJ por m² al año. Por eso la pirámide de energía <b>nunca</b> está invertida.","sw.try":"Pruébalo: mueve el control de los años y mira cómo cambian las etapas y las pirámides.",
  "short":"pionera → clímax",
  "name":"Sucesión ecológica y pirámides ecológicas",
  "fsub":"Y = años desde que empezó la sucesión, T = años hasta el clímax; cada comunidad prepara el lugar para la siguiente. Energía que sube: cerca del 10 % por nivel",
  "idea":"La sucesión ecológica es el cambio gradual y predecible de las especies de un lugar: las especies pioneras (líquenes en la roca, fitoplancton en el agua) cambian el lugar, nuevas comunidades las reemplazan y al final se forma una comunidad clímax estable. Las pirámides ecológicas muestran productores y consumidores: la pirámide de números o de biomasa puede estar invertida, pero la de energía siempre está derecha.",
  "p.Y":"años desde el inicio Y","p.T":"años hasta el clímax T",
  "ex.rock":"🪨 De roca desnuda a bosque","ex.pond":"🦆 Un estanque que se vuelve tierra","ex.field":"🌾 Un campo de cultivo abandonado","ex.tree":"🌳 Pirámide invertida de un árbol",
  "ty.0":"sucesión primaria en roca desnuda (xerosere)","ty.1":"sucesión primaria en el agua (hidrosere)","ty.2":"sucesión secundaria",
  "sg.r0":"líquenes","sg.r1":"musgos","sg.r2":"pastos y hierbas","sg.r3":"arbustos","sg.r4":"bosque (clímax)",
  "sg.p0":"fitoplancton","sg.p1":"plantas sumergidas","sg.p2":"plantas flotantes","sg.p3":"juncal y pantano","sg.p4":"bosque (clímax)",
  "sg.f0":"malezas anuales","sg.f1":"pastos","sg.f2":"arbustos","sg.f3":"árboles jóvenes","sg.f4":"bosque (clímax)",
  "v.ty":"tipo de sucesión","v.st":"etapa","v.f":"parte del camino al clímax",
  "t1":"{y} años después del inicio ({pc} % del camino hacia un clímax que tarda unos {T} años): etapa {n} de 5, {st}.",
  "t2.r":"En la roca desnuda llegan primero los líquenes: sus ácidos desgastan la roca y forman un suelo delgado. Siguen los musgos, luego pastos, arbustos y al final árboles; cada comunidad cambia el lugar para que pueda vivir la siguiente (de condiciones secas a moderadas, mésicas).",
  "t2.p":"En un estanque llegan primero el fitoplancton, después plantas sumergidas con raíces, plantas flotantes, un juncal y un prado pantanoso. El limo y las plantas muertas rellenan el estanque hasta que se vuelve tierra y, al final, bosque (de condiciones húmedas a mésicas).",
  "t2.f":"Un campo abandonado aún tiene suelo y semillas, así que la sucesión secundaria es mucho más rápida que la primaria sobre roca: malezas, pastos, arbustos y árboles jóvenes llevan al bosque en uno o dos siglos.",
  "t3.rock":"La roca desnuda tras una colada de lava o un deslizamiento muestra la sucesión primaria: puede tardar siglos o más, porque primero hay que formar el suelo.",
  "t3.pond":"Muchos estanques de pueblo se llenan poco a poco de limo y plantas; los estanques viejos se vuelven pantanos y luego tierra si no se limpian.",
  "t3.field":"La sucesión secundaria también ocurre tras incendios forestales, inundaciones y terrenos despejados: el suelo sigue allí, así que la comunidad se recupera mucho más rápido.",
  "t3.tree":"En un bosque, un árbol grande alimenta a cientos de insectos, que alimentan a unas pocas aves: la pirámide de números está invertida (forma de huso). La pirámide de energía siempre está derecha, porque en cada nivel se pierde cerca del 90 % de la energía.",
  "t4":"Pregunta: aquí la pirámide de números está {sh}. ¿Por qué una pirámide de números o de biomasa puede invertirse, pero la de energía nunca? Mueve Y y observa ambas pirámides.",
  "c.set.rock":"Montaña: roca desnuda tras un deslizamiento","c.set.pond":"Pueblo: un estanque viejo","c.set.field":"Granja: un campo sin cultivar","c.set.tree":"Bosque: un árbol grande",
  "c.num":"pirámide de números (parcela de 100 m²)","c.en":"pirámide de energía (kJ/m² al año)","c.P":"productores","c.H":"herbívoros","c.C":"carnívoros",
  "c.up":"derecha","c.inv":"invertida (en huso)","c.stage":"etapa {n} de 5","c.yr":"{y} años","c.clim":"clímax ≈ {T} años","c.illus":"los números de la comunidad son ilustrativos; los reales cambian de un lugar a otro",
  "q1":"En la pizarra: {ty}, {y} años después de empezar; el clímax tarda unos {T} años. ¿Qué etapa se ha alcanzado? Los productores guardan {E} kJ/m² al año: ¿cuánto llega más o menos a los carnívoros?",
  "s1a":"{y} ÷ {T} = {pc} % del camino → etapa {n} de 5: {st}","a1":"etapa {n} ({st}); carnívoros ≈ {e} kJ/m² al año",
  "q2":"Un mango alimenta a {a} orugas, que son comidas por {b} aves. Dibuja la pirámide de números. ¿Está derecha o invertida?",
  "s2a":"Productores: 1 árbol; herbívoros: {a} orugas","s2b":"1 < {a} > {b}: el nivel del medio es el más ancho","a2":"invertida (en forma de huso)",
  "q3":"En el mar, el fitoplancton tiene una biomasa de {a} g/m² y el zooplancton de {b} g/m². ¿Cuántas veces mayor es la biomasa del zooplancton y qué forma tiene la pirámide de biomasa?",
  "s3b":"Los consumidores pesan más que los productores, porque el fitoplancton se reproduce rápido y se come enseguida","a3":"{x} veces; invertida",
  "q4":"Los productores de un pastizal guardan {E} kJ/m² al año. Con la regla del 10 %, ¿cuánta energía llega a los herbívoros y a los carnívoros?",
  "a4":"herbívoros {h} kJ/m², carnívoros {c} kJ/m²; la pirámide de energía está derecha"
 },
 hi:{
   "sw.set_rock":"भूस्खलन के बाद पहाड़ पर नंगी चट्टान बची है।","sw.set_pond":"गाँव का एक पुराना तालाब धीरे-धीरे भर रहा है।","sw.set_field":"एक खेत को खाली छोड़ दिया गया है।","sw.set_tree":"एक वन में एक बड़ा पेड़ बहुत-से कीड़ों और पक्षियों का घर है।","sw.years":"{Y} वर्ष बीत चुके हैं; स्थिर अंतिम समुदाय (<b>चरम</b>) तक पहुँचने में लगभग {T} वर्ष लगते हैं।","sw.what":"<b>अनुक्रमण</b> एक जगह के जीवों का धीमा, कदम-दर-कदम बदलाव है: पहले बसने वाले (अग्रणी जीव) जगह को अगले जीवों के लिए तैयार करते हैं, जब तक चरम समुदाय न बन जाए।","sw.zero":"0 वर्ष: अभी कुछ नहीं बदला। 5 में से अवस्था 1: <b>{st}</b>।","sw.full":"{Y} ÷ {T} पूरा रास्ता है (100 %): 5 में से अवस्था {n}, <b>{st}</b>।","sw.part":"{Y} ÷ {T} ≈ रास्ते का {pc} %: 5 में से अवस्था {n}, <b>{st}</b>।","sw.plot":"100 m² के भूखंड पर: {P} उत्पादक (पौधे) → {H} शाकाहारी → {C} मांसाहारी।","sw.inv":"पौधे शाकाहारियों से कम हैं (एक बड़ा पेड़ बहुतों को खिलाता है), इसलिए संख्या का पिरामिड <b>उल्टा</b> है।","sw.up":"हर स्तर पर जीव कम होते जाते हैं, इसलिए संख्या का पिरामिड <b>सीधा</b> है।","sw.energy":"हर कदम पर ऊर्जा लगभग 10 गुना घटती है: {E} → {EH} → {EC} kJ प्रति m² प्रति वर्ष। इसलिए ऊर्जा का पिरामिड <b>कभी</b> उल्टा नहीं होता।","sw.try":"करके देखो: वर्षों का स्लाइडर खिसकाओ और अवस्थाओं और पिरामिडों को बदलते देखो।",
  "short":"अग्रणी → चरम",
  "name":"पारिस्थितिक अनुक्रमण और पारिस्थितिक पिरामिड",
  "fsub":"Y = अनुक्रमण शुरू होने के बाद के वर्ष, T = चरम समुदाय तक पहुँचने के वर्ष; हर समुदाय अगले के लिए स्थान तैयार करता है। ऊपर जाने वाली ऊर्जा: हर स्तर पर लगभग 10 %",
  "idea":"पारिस्थितिक अनुक्रमण किसी क्षेत्र की जातियों में क्रमिक और पूर्वानुमेय परिवर्तन है: अग्रणी जातियाँ (चट्टान पर लाइकेन, जल में पादपप्लवक) स्थान को बदलती हैं, नए समुदाय उनकी जगह लेते हैं, और अंत में स्थिर चरम समुदाय बनता है। पारिस्थितिक पिरामिड उत्पादक और उपभोक्ता दिखाते हैं: संख्या या जैवभार का पिरामिड उल्टा हो सकता है, पर ऊर्जा का पिरामिड सदा सीधा रहता है।",
  "p.Y":"शुरुआत से वर्ष Y","p.T":"चरम तक पहुँचने के वर्ष T",
  "ex.rock":"🪨 नंगी चट्टान से वन तक","ex.pond":"🦆 भरता हुआ तालाब","ex.field":"🌾 छोड़ा हुआ खेत","ex.tree":"🌳 एक पेड़ का उल्टा पिरामिड",
  "ty.0":"नंगी चट्टान पर प्राथमिक अनुक्रमण (शुष्कतारंभी)","ty.1":"जल में प्राथमिक अनुक्रमण (जलारंभी)","ty.2":"द्वितीयक अनुक्रमण",
  "sg.r0":"लाइकेन","sg.r1":"मॉस","sg.r2":"घास और शाक","sg.r3":"झाड़ियाँ","sg.r4":"वन (चरम)",
  "sg.p0":"पादपप्लवक","sg.p1":"जलमग्न पौधे","sg.p2":"तैरते पौधे","sg.p3":"नरकुल दलदल","sg.p4":"वन (चरम)",
  "sg.f0":"एकवर्षी खरपतवार","sg.f1":"घासें","sg.f2":"झाड़ियाँ","sg.f3":"नए पेड़","sg.f4":"वन (चरम)",
  "v.ty":"अनुक्रमण का प्रकार","v.st":"अवस्था","v.f":"चरम तक का भाग",
  "t1":"शुरुआत के {y} वर्ष बाद (लगभग {T} वर्ष में बनने वाले चरम समुदाय तक के मार्ग का {pc} %): 5 में से अवस्था {n}, {st}।",
  "t2.r":"नंगी चट्टान पर पहले लाइकेन आते हैं: उनके अम्ल चट्टान का अपक्षय कर पतली मिट्टी बनाते हैं। फिर मॉस, घास, झाड़ियाँ और अंत में पेड़ आते हैं; हर समुदाय स्थान को बदलता है ताकि अगला वहाँ रह सके (शुष्क से मध्यम परिस्थितियाँ)।",
  "t2.p":"तालाब में पहले पादपप्लवक आते हैं, फिर जड़ वाले जलमग्न पौधे, तैरते पौधे, नरकुल दलदल और दलदली घास का मैदान। गाद और मृत पौधे तालाब को भर देते हैं, वह भूमि बनता है और अंत में वन (गीली से मध्यम परिस्थितियाँ)।",
  "t2.f":"छोड़े हुए खेत में मिट्टी और बीज पहले से होते हैं, इसलिए द्वितीयक अनुक्रमण चट्टान पर प्राथमिक अनुक्रमण से बहुत तेज़ होता है: खरपतवार, घास, झाड़ियाँ और नए पेड़ लगभग एक-दो सदी में वन बना देते हैं।",
  "t3.rock":"लावा बहने या भूस्खलन के बाद की नंगी चट्टान प्राथमिक अनुक्रमण दिखाती है: इसमें सदियाँ या अधिक लग सकती हैं, क्योंकि पहले मिट्टी बननी होती है।",
  "t3.pond":"कई गाँव के तालाब धीरे-धीरे गाद और पौधों से भर जाते हैं; पुराने तालाब साफ़ न किए जाएँ तो दलदल और फिर भूमि बन जाते हैं।",
  "t3.field":"वन की आग, बाढ़ और साफ़ की गई भूमि के बाद भी द्वितीयक अनुक्रमण होता है: मिट्टी बची रहती है, इसलिए समुदाय बहुत जल्दी लौट आता है।",
  "t3.tree":"वन में एक बड़ा पेड़ सैकड़ों कीटों को भोजन देता है, जिन्हें कुछ पक्षी खाते हैं: संख्या का पिरामिड उल्टा (तर्कुरूप) होता है। ऊर्जा का पिरामिड सदा सीधा रहता है, क्योंकि हर स्तर पर लगभग 90 % ऊर्जा नष्ट होती है।",
  "t4":"पूछिए: यहाँ संख्या का पिरामिड {sh} है। संख्या या जैवभार का पिरामिड उल्टा क्यों हो सकता है, पर ऊर्जा का कभी नहीं? Y बदलकर दोनों पिरामिड देखिए।",
  "c.set.rock":"पहाड़: भूस्खलन के बाद नंगी चट्टान","c.set.pond":"गाँव: एक पुराना तालाब","c.set.field":"खेत: छोड़ा हुआ खेत","c.set.tree":"वन: एक बड़ा पेड़",
  "c.num":"संख्या का पिरामिड (100 m² भूखंड)","c.en":"ऊर्जा का पिरामिड (kJ/m² प्रति वर्ष)","c.P":"उत्पादक","c.H":"शाकाहारी","c.C":"मांसाहारी",
  "c.up":"सीधा","c.inv":"उल्टा (तर्कुरूप)","c.stage":"5 में से अवस्था {n}","c.yr":"{y} वर्ष","c.clim":"चरम ≈ {T} वर्ष","c.illus":"समुदाय की संख्याएँ उदाहरण के लिए हैं; वास्तविक संख्याएँ स्थान के अनुसार बदलती हैं",
  "q1":"बोर्ड पर: {ty}, शुरू होने के {y} वर्ष बाद; चरम समुदाय में लगभग {T} वर्ष लगते हैं। कौन-सी अवस्था आ गई है? उत्पादक प्रति वर्ष {E} kJ/m² संचित करते हैं: मांसाहारियों तक लगभग कितनी ऊर्जा पहुँचेगी?",
  "s1a":"{y} ÷ {T} = मार्ग का {pc} % → 5 में से अवस्था {n}: {st}","a1":"अवस्था {n} ({st}); मांसाहारी ≈ {e} kJ/m² प्रति वर्ष",
  "q2":"एक आम का पेड़ {a} इल्लियों को भोजन देता है, जिन्हें {b} पक्षी खाते हैं। संख्या का पिरामिड बनाइए। वह सीधा है या उल्टा?",
  "s2a":"उत्पादक: 1 पेड़; शाकाहारी: {a} इल्लियाँ","s2b":"1 < {a} > {b}: बीच का स्तर सबसे चौड़ा है","a2":"उल्टा (तर्कुरूप)",
  "q3":"समुद्र में पादपप्लवक का खड़ा जैवभार {a} g/m² और प्राणिप्लवक का {b} g/m² है। प्राणिप्लवक का जैवभार कितने गुना है, और जैवभार का पिरामिड किस आकार का है?",
  "s3b":"उपभोक्ताओं का भार उत्पादकों से अधिक है, क्योंकि पादपप्लवक तेज़ी से बढ़ते हैं और जल्दी खा लिए जाते हैं","a3":"{x} गुना; उल्टा",
  "q4":"एक घास के मैदान के उत्पादक प्रति वर्ष {E} kJ/m² संचित करते हैं। 10 % नियम से शाकाहारियों और मांसाहारियों तक कितनी ऊर्जा पहुँचेगी?",
  "a4":"शाकाहारी {h} kJ/m², मांसाहारी {c} kJ/m²; ऊर्जा का पिरामिड सीधा है"
 },
 te:{
   "sw.set_rock":"కొండచరియలు విరిగిపడిన తర్వాత, కొండపై బోడి రాయి మిగిలింది.","sw.set_pond":"ఒక పాత గ్రామ చెరువు నెమ్మదిగా నిండిపోతోంది.","sw.set_field":"ఒక పొలాన్ని సాగు చేయకుండా వదిలేశారు.","sw.set_tree":"ఒక అడవిలో, ఒక పెద్ద చెట్టు ఎన్నో కీటకాలకు, పక్షులకు నివాసం.","sw.years":"{Y} సంవత్సరాలు గడిచాయి; స్థిరమైన చివరి సమాజాన్ని (<b>శిఖర సమాజం</b>) చేరడానికి సుమారు {T} సంవత్సరాలు పడుతుంది.","sw.what":"<b>అనుక్రమం</b> అంటే ఒక ప్రదేశంలోని జీవుల్లో నెమ్మదిగా, దశలవారీగా వచ్చే మార్పు: మొదట వచ్చి స్థిరపడే జీవులు (మార్గదర్శక జీవులు) తర్వాతి వాటికి ఆ స్థలాన్ని సిద్ధం చేస్తాయి, శిఖర సమాజం ఏర్పడే వరకు.","sw.zero":"0 సంవత్సరాలు: ఇంకా ఏమీ మారలేదు. 5 లో దశ 1: <b>{st}</b>.","sw.full":"{Y} ÷ {T} అంటే పూర్తి దారి (100 %): 5 లో దశ {n}, <b>{st}</b>.","sw.part":"{Y} ÷ {T} ≈ దారిలో {pc} %: 5 లో దశ {n}, <b>{st}</b>.","sw.plot":"100 m² స్థలంలో: {P} ఉత్పత్తిదారులు (మొక్కలు) → {H} శాకాహారులు → {C} మాంసాహారులు.","sw.inv":"శాకాహారుల కంటే మొక్కలు తక్కువ (ఒక పెద్ద చెట్టు ఎన్నింటికో ఆహారం), కాబట్టి సంఖ్యా పిరమిడ్ <b>తలకిందులుగా</b> ఉంటుంది.","sw.up":"ప్రతి స్థాయిలో జీవులు తగ్గుతాయి, కాబట్టి సంఖ్యా పిరమిడ్ <b>నిటారుగా</b> ఉంటుంది.","sw.energy":"ప్రతి మెట్టులో శక్తి సుమారు 10 రెట్లు తగ్గుతుంది: {E} → {EH} → {EC} kJ ప్రతి m² కి సంవత్సరానికి. అందుకే శక్తి పిరమిడ్ <b>ఎప్పుడూ</b> తలకిందులు కాదు.","sw.try":"ప్రయత్నించండి: సంవత్సరాల స్లైడర్‌ను జరిపి, దశలు, పిరమిడ్‌లు మారడం చూడండి.",
  "short":"మార్గదర్శక → శిఖరం",
  "name":"ఆవరణ అనుక్రమం, ఆవరణ పిరమిడ్‌లు",
  "fsub":"Y = అనుక్రమం మొదలైనప్పటి నుండి సంవత్సరాలు, T = శిఖర సమాజం చేరడానికి పట్టే సంవత్సరాలు; ప్రతి సమాజం తర్వాతి దానికి స్థలాన్ని సిద్ధం చేస్తుంది. పైకి వెళ్ళే శక్తి: ప్రతి స్థాయికి సుమారు 10 %",
  "idea":"ఒక ప్రాంతంలోని జాతుల్లో క్రమంగా, ముందుగా ఊహించగలిగే మార్పే ఆవరణ అనుక్రమం: మార్గదర్శక జాతులు (రాతిపై లైకెన్లు, నీటిలో వృక్షప్లవకాలు) స్థలాన్ని మారుస్తాయి, కొత్త సమాజాలు వాటి స్థానంలో వస్తాయి, చివరకు స్థిరమైన శిఖర సమాజం ఏర్పడుతుంది. ఆవరణ పిరమిడ్‌లు ఉత్పత్తిదారులు, వినియోగదారులను చూపుతాయి: సంఖ్యా లేదా జీవద్రవ్యరాశి పిరమిడ్ తలకిందులుగా ఉండవచ్చు, కానీ శక్తి పిరమిడ్ ఎప్పుడూ నిటారుగానే ఉంటుంది.",
  "p.Y":"మొదలైనప్పటి నుండి సంవత్సరాలు Y","p.T":"శిఖర సమాజానికి సంవత్సరాలు T",
  "ex.rock":"🪨 బోడి రాయి నుండి అడవి వరకు","ex.pond":"🦆 నిండిపోతున్న చెరువు","ex.field":"🌾 వదిలేసిన పొలం","ex.tree":"🌳 చెట్టు తలకిందుల పిరమిడ్",
  "ty.0":"బోడి రాతిపై ప్రాథమిక అనుక్రమం (శుష్కక్రమం)","ty.1":"నీటిలో ప్రాథమిక అనుక్రమం (జలక్రమం)","ty.2":"ద్వితీయ అనుక్రమం",
  "sg.r0":"లైకెన్లు","sg.r1":"మాస్‌లు","sg.r2":"గడ్డి, మూలికలు","sg.r3":"పొదలు","sg.r4":"అడవి (శిఖరం)",
  "sg.p0":"వృక్షప్లవకాలు","sg.p1":"నీట మునిగిన మొక్కలు","sg.p2":"తేలే మొక్కలు","sg.p3":"రెల్లు చిత్తడి","sg.p4":"అడవి (శిఖరం)",
  "sg.f0":"ఏకవార్షిక కలుపు","sg.f1":"గడ్డి","sg.f2":"పొదలు","sg.f3":"చిన్న చెట్లు","sg.f4":"అడవి (శిఖరం)",
  "v.ty":"అనుక్రమ రకం","v.st":"దశ","v.f":"శిఖరం వరకు దారిలో భాగం",
  "t1":"మొదలైన {y} సంవత్సరాల తర్వాత (సుమారు {T} సంవత్సరాల్లో ఏర్పడే శిఖర సమాజం దారిలో {pc} %): 5 లో దశ {n}, {st}.",
  "t2.r":"బోడి రాతిపై మొదట లైకెన్లు వస్తాయి: వాటి ఆమ్లాలు రాతిని శిథిలం చేసి పలుచని మట్టిని ఏర్పరుస్తాయి. తర్వాత మాస్‌లు, గడ్డి, పొదలు, చివరకు చెట్లు వస్తాయి; ప్రతి సమాజం స్థలాన్ని మార్చి తర్వాతి దానికి అనుకూలంగా చేస్తుంది (పొడి నుండి మధ్యస్థ పరిస్థితులు).",
  "t2.p":"చెరువులో మొదట వృక్షప్లవకాలు, తర్వాత వేర్లున్న నీట మునిగిన మొక్కలు, తేలే మొక్కలు, రెల్లు చిత్తడి, చిత్తడి గడ్డి మైదానం వస్తాయి. ఒండ్రు, చనిపోయిన మొక్కలు చెరువును నింపుతాయి; అది నేలగా, చివరకు అడవిగా మారుతుంది (తడి నుండి మధ్యస్థ పరిస్థితులు).",
  "t2.f":"వదిలేసిన పొలంలో మట్టి, విత్తనాలు ఇప్పటికే ఉంటాయి, కాబట్టి ద్వితీయ అనుక్రమం రాతిపై ప్రాథమిక అనుక్రమం కంటే చాలా వేగంగా జరుగుతుంది: కలుపు, గడ్డి, పొదలు, చిన్న చెట్లు ఒకటి రెండు శతాబ్దాల్లో అడవిగా మారుతాయి.",
  "t3.rock":"లావా ప్రవాహం లేదా కొండచరియలు విరిగిన తర్వాత బోడి రాయి ప్రాథమిక అనుక్రమాన్ని చూపుతుంది: ముందుగా మట్టి ఏర్పడాలి కాబట్టి శతాబ్దాలు లేదా అంతకంటే ఎక్కువ పట్టవచ్చు.",
  "t3.pond":"చాలా గ్రామ చెరువులు నెమ్మదిగా ఒండ్రు, మొక్కలతో నిండిపోతాయి; శుభ్రం చేయకపోతే పాత చెరువులు చిత్తడిగా, తర్వాత నేలగా మారుతాయి.",
  "t3.field":"అడవి మంటలు, వరదలు, చదును చేసిన నేల తర్వాత కూడా ద్వితీయ అనుక్రమం జరుగుతుంది: మట్టి మిగిలే ఉంటుంది కాబట్టి సమాజం చాలా త్వరగా కోలుకుంటుంది.",
  "t3.tree":"అడవిలో ఒక పెద్ద చెట్టు వందల కీటకాలకు ఆహారం ఇస్తుంది, వాటిని కొన్ని పక్షులు తింటాయి: సంఖ్యా పిరమిడ్ తలకిందులుగా (కదురు ఆకారంలో) ఉంటుంది. ప్రతి స్థాయిలో సుమారు 90 % శక్తి నష్టమవుతుంది కాబట్టి శక్తి పిరమిడ్ ఎప్పుడూ నిటారుగా ఉంటుంది.",
  "t4":"అడగండి: ఇక్కడ సంఖ్యా పిరమిడ్ {sh}గా ఉంది. సంఖ్యా లేదా జీవద్రవ్యరాశి పిరమిడ్ తలకిందులు కావచ్చు, శక్తి పిరమిడ్ ఎందుకు కాదు? Y మార్చి రెండు పిరమిడ్‌లు చూడండి.",
  "c.set.rock":"కొండ: కొండచరియల తర్వాత బోడి రాయి","c.set.pond":"గ్రామం: పాత చెరువు","c.set.field":"పొలం: వదిలేసిన పొలం","c.set.tree":"అడవి: ఒక పెద్ద చెట్టు",
  "c.num":"సంఖ్యా పిరమిడ్ (100 m² స్థలం)","c.en":"శక్తి పిరమిడ్ (kJ/m² సంవత్సరానికి)","c.P":"ఉత్పత్తిదారులు","c.H":"శాకాహారులు","c.C":"మాంసాహారులు",
  "c.up":"నిటారు","c.inv":"తలకిందులు (కదురు)","c.stage":"5 లో దశ {n}","c.yr":"{y} సంవత్సరాలు","c.clim":"శిఖరం ≈ {T} సంవత్సరాలు","c.illus":"సమాజ సంఖ్యలు ఉదాహరణకు మాత్రమే; నిజమైనవి ప్రదేశాన్ని బట్టి మారుతాయి",
  "q1":"బోర్డుపై: {ty}, మొదలైన {y} సంవత్సరాల తర్వాత; శిఖర సమాజానికి సుమారు {T} సంవత్సరాలు పడుతుంది. ఏ దశ వచ్చింది? ఉత్పత్తిదారులు సంవత్సరానికి {E} kJ/m² నిల్వ చేస్తాయి: మాంసాహారులకు సుమారు ఎంత చేరుతుంది?",
  "s1a":"{y} ÷ {T} = దారిలో {pc} % → 5 లో దశ {n}: {st}","a1":"దశ {n} ({st}); మాంసాహారులు ≈ {e} kJ/m² సంవత్సరానికి",
  "q2":"ఒక మామిడి చెట్టు {a} గొంగళి పురుగులకు ఆహారం ఇస్తుంది, వాటిని {b} పక్షులు తింటాయి. సంఖ్యా పిరమిడ్ గీయండి. అది నిటారుగా ఉందా, తలకిందులుగా ఉందా?",
  "s2a":"ఉత్పత్తిదారులు: 1 చెట్టు; శాకాహారులు: {a} గొంగళి పురుగులు","s2b":"1 < {a} > {b}: మధ్య స్థాయి అన్నిటికంటే వెడల్పు","a2":"తలకిందులు (కదురు ఆకారం)",
  "q3":"సముద్రంలో వృక్షప్లవకాల నిలకడ జీవద్రవ్యరాశి {a} g/m², జంతుప్లవకాలది {b} g/m². జంతుప్లవకాల జీవద్రవ్యరాశి ఎన్ని రెట్లు, జీవద్రవ్యరాశి పిరమిడ్ ఆకారం ఏమిటి?",
  "s3b":"వినియోగదారుల బరువు ఉత్పత్తిదారుల కంటే ఎక్కువ, ఎందుకంటే వృక్షప్లవకాలు వేగంగా పెరిగి త్వరగా తినబడతాయి","a3":"{x} రెట్లు; తలకిందులు",
  "q4":"ఒక గడ్డి మైదానంలో ఉత్పత్తిదారులు సంవత్సరానికి {E} kJ/m² నిల్వ చేస్తాయి. 10 % నియమంతో శాకాహారులకు, మాంసాహారులకు ఎంత శక్తి చేరుతుంది?",
  "a4":"శాకాహారులు {h} kJ/m², మాంసాహారులు {c} kJ/m²; శక్తి పిరమిడ్ నిటారు"
 },
 ta:{
   "sw.set_rock":"நிலச்சரிவுக்குப் பிறகு, மலையில் வெற்றுப் பாறை மட்டும் உள்ளது.","sw.set_pond":"ஒரு பழைய கிராமக் குளம் மெதுவாக நிரம்பி வருகிறது.","sw.set_field":"ஒரு வயல் பயிரிடப்படாமல் கைவிடப்பட்டுள்ளது.","sw.set_tree":"ஒரு காட்டில், ஒரு பெரிய மரம் பல பூச்சிகளுக்கும் பறவைகளுக்கும் வீடு.","sw.years":"{Y} ஆண்டுகள் கடந்துவிட்டன; நிலையான இறுதிச் சமுதாயத்தை (<b>உச்சநிலை</b>) அடைய சுமார் {T} ஆண்டுகள் ஆகும்.","sw.what":"<b>வழிமுறை மாற்றம்</b> என்பது ஓர் இடத்தில் உள்ள உயிரினங்களின் மெதுவான, படிப்படியான மாற்றம்: முதலில் குடியேறுபவை (முன்னோடி உயிரிகள்) அடுத்தவற்றுக்காக இடத்தைத் தயார் செய்கின்றன, உச்சநிலை உருவாகும் வரை.","sw.zero":"0 ஆண்டுகள்: இன்னும் எதுவும் மாறவில்லை. 5-இல் நிலை 1: <b>{st}</b>.","sw.full":"{Y} ÷ {T} என்பது முழு வழி (100 %): 5-இல் நிலை {n}, <b>{st}</b>.","sw.part":"{Y} ÷ {T} ≈ வழியில் {pc} %: 5-இல் நிலை {n}, <b>{st}</b>.","sw.plot":"100 m² நிலத்தில்: {P} உற்பத்தியாளர்கள் (தாவரங்கள்) → {H} தாவர உண்ணிகள் → {C} ஊன் உண்ணிகள்.","sw.inv":"தாவர உண்ணிகளைவிடத் தாவரங்கள் குறைவு (ஒரு பெரிய மரம் பலருக்கு உணவளிக்கிறது), எனவே எண்ணிக்கைப் பிரமிடு <b>தலைகீழாக</b> உள்ளது.","sw.up":"ஒவ்வொரு நிலையிலும் உயிரினங்கள் குறைகின்றன, எனவே எண்ணிக்கைப் பிரமிடு <b>நேராக</b> உள்ளது.","sw.energy":"ஒவ்வொரு படியிலும் ஆற்றல் சுமார் 10 மடங்கு குறைகிறது: {E} → {EH} → {EC} kJ ஒரு m² க்கு ஆண்டுக்கு. எனவே ஆற்றல் பிரமிடு <b>ஒருபோதும்</b> தலைகீழாக இருக்காது.","sw.try":"முயன்று பாருங்கள்: ஆண்டுகள் நகர்த்தியை இழுத்து, நிலைகளும் பிரமிடுகளும் மாறுவதைப் பாருங்கள்.",
  "short":"முன்னோடி → உச்சநிலை",
  "name":"சூழல் வழிமுறை மாற்றம் மற்றும் சூழியல் பிரமிடுகள்",
  "fsub":"Y = வழிமுறை மாற்றம் தொடங்கியதிலிருந்து ஆண்டுகள், T = உச்சநிலைச் சமுதாயத்தை அடைய ஆண்டுகள்; ஒவ்வொரு சமுதாயமும் அடுத்ததற்கு இடத்தைத் தயார் செய்கிறது. மேலே செல்லும் ஆற்றல்: ஒவ்வொரு நிலைக்கும் சுமார் 10 %",
  "idea":"ஒரு பகுதியின் இனங்களில் படிப்படியாக, முன்கணிக்கக்கூடிய மாற்றமே சூழல் வழிமுறை மாற்றம்: முன்னோடி இனங்கள் (பாறையில் லைக்கென்கள், நீரில் தாவர மிதவை உயிரிகள்) இடத்தை மாற்றுகின்றன, புதிய சமுதாயங்கள் அவற்றின் இடத்தைப் பிடிக்கின்றன, இறுதியில் நிலையான உச்சநிலைச் சமுதாயம் உருவாகிறது. சூழியல் பிரமிடுகள் உற்பத்தியாளர்களையும் நுகர்வோரையும் காட்டுகின்றன: எண்ணிக்கை அல்லது உயிரித்திரள் பிரமிடு தலைகீழாக இருக்கலாம், ஆனால் ஆற்றல் பிரமிடு எப்போதும் நேராகவே இருக்கும்.",
  "p.Y":"தொடக்கத்திலிருந்து ஆண்டுகள் Y","p.T":"உச்சநிலையை அடைய ஆண்டுகள் T",
  "ex.rock":"🪨 வெற்றுப் பாறையிலிருந்து காடு வரை","ex.pond":"🦆 நிரம்பி நிலமாகும் குளம்","ex.field":"🌾 கைவிடப்பட்ட வயல்","ex.tree":"🌳 ஒரு மரத்தின் தலைகீழ் பிரமிடு",
  "ty.0":"வெற்றுப் பாறையில் முதல்நிலை வழிமுறை மாற்றம் (வறள்நிலை)","ty.1":"நீரில் முதல்நிலை வழிமுறை மாற்றம் (நீர்நிலை)","ty.2":"இரண்டாம்நிலை வழிமுறை மாற்றம்",
  "sg.r0":"லைக்கென்கள்","sg.r1":"மாஸ்கள்","sg.r2":"புற்கள், செடிகள்","sg.r3":"புதர்கள்","sg.r4":"காடு (உச்சநிலை)",
  "sg.p0":"தாவர மிதவை உயிரிகள்","sg.p1":"நீரில் மூழ்கிய தாவரங்கள்","sg.p2":"மிதக்கும் தாவரங்கள்","sg.p3":"நாணல் சதுப்பு","sg.p4":"காடு (உச்சநிலை)",
  "sg.f0":"ஓராண்டுக் களைகள்","sg.f1":"புற்கள்","sg.f2":"புதர்கள்","sg.f3":"இளம் மரங்கள்","sg.f4":"காடு (உச்சநிலை)",
  "v.ty":"வழிமுறை மாற்ற வகை","v.st":"நிலை","v.f":"உச்சநிலை வரையிலான பங்கு",
  "t1":"தொடங்கி {y} ஆண்டுகளுக்குப் பின் (சுமார் {T} ஆண்டுகளில் அமையும் உச்சநிலைக்கான பாதையில் {pc} %): 5-இல் நிலை {n}, {st}.",
  "t2.r":"வெற்றுப் பாறையில் முதலில் லைக்கென்கள் வருகின்றன: அவற்றின் அமிலங்கள் பாறையை அரித்து மெல்லிய மண்ணாக்குகின்றன. பின் மாஸ்கள், புற்கள், புதர்கள், இறுதியில் மரங்கள்; ஒவ்வொரு சமுதாயமும் அடுத்தது வாழும்படி இடத்தை மாற்றுகிறது (வறட்சியிலிருந்து மிதமான நிலைக்கு).",
  "t2.p":"குளத்தில் முதலில் தாவர மிதவை உயிரிகள், பின் வேரூன்றிய நீரில் மூழ்கிய தாவரங்கள், மிதக்கும் தாவரங்கள், நாணல் சதுப்பு, சதுப்புப் புல்வெளி வருகின்றன. வண்டலும் இறந்த தாவரங்களும் குளத்தை நிரப்பி நிலமாக்கி, இறுதியில் காடாக்குகின்றன (ஈரத்திலிருந்து மிதமான நிலைக்கு).",
  "t2.f":"கைவிடப்பட்ட வயலில் மண்ணும் விதைகளும் ஏற்கெனவே உள்ளன, எனவே இரண்டாம்நிலை மாற்றம் பாறையின் முதல்நிலை மாற்றத்தை விட மிக வேகமானது: களைகள், புற்கள், புதர்கள், இளம் மரங்கள் ஒன்றிரண்டு நூற்றாண்டுகளில் காடாகின்றன.",
  "t3.rock":"எரிமலைக் குழம்பு அல்லது நிலச்சரிவுக்குப் பின் உள்ள வெற்றுப் பாறை முதல்நிலை மாற்றத்தைக் காட்டுகிறது: முதலில் மண் உருவாக வேண்டும் என்பதால் நூற்றாண்டுகள் அல்லது அதற்கு மேல் ஆகலாம்.",
  "t3.pond":"பல கிராமக் குளங்கள் மெதுவாக வண்டலாலும் தாவரங்களாலும் நிரம்புகின்றன; சுத்தம் செய்யாவிட்டால் பழைய குளங்கள் சதுப்பாகி, பின் நிலமாகின்றன.",
  "t3.field":"காட்டுத் தீ, வெள்ளம், சுத்தம் செய்யப்பட்ட நிலம் ஆகியவற்றுக்குப் பின்னும் இரண்டாம்நிலை மாற்றம் நிகழ்கிறது: மண் இருப்பதால் சமுதாயம் மிக விரைவாக மீள்கிறது.",
  "t3.tree":"காட்டில் ஒரு பெரிய மரம் நூற்றுக்கணக்கான பூச்சிகளுக்கு உணவளிக்கிறது, அவற்றைச் சில பறவைகள் உண்கின்றன: எண்ணிக்கைப் பிரமிடு தலைகீழாக (கதிர் வடிவில்) உள்ளது. ஒவ்வொரு நிலையிலும் சுமார் 90 % ஆற்றல் இழக்கப்படுவதால் ஆற்றல் பிரமிடு எப்போதும் நேராக இருக்கும்.",
  "t4":"கேளுங்கள்: இங்கே எண்ணிக்கைப் பிரமிடு {sh}. எண்ணிக்கை அல்லது உயிரித்திரள் பிரமிடு தலைகீழாகலாம், ஆனால் ஆற்றல் பிரமிடு ஏன் ஒருபோதும் ஆகாது? Y-ஐ மாற்றி இரண்டு பிரமிடுகளையும் பாருங்கள்.",
  "c.set.rock":"மலை: நிலச்சரிவுக்குப் பின் வெற்றுப் பாறை","c.set.pond":"கிராமம்: ஒரு பழைய குளம்","c.set.field":"பண்ணை: கைவிடப்பட்ட வயல்","c.set.tree":"காடு: ஒரு பெரிய மரம்",
  "c.num":"எண்ணிக்கைப் பிரமிடு (100 m² நிலம்)","c.en":"ஆற்றல் பிரமிடு (kJ/m² ஆண்டுக்கு)","c.P":"உற்பத்தியாளர்கள்","c.H":"தாவர உண்ணிகள்","c.C":"ஊன் உண்ணிகள்",
  "c.up":"நேரானது","c.inv":"தலைகீழானது (கதிர்)","c.stage":"5-இல் நிலை {n}","c.yr":"{y} ஆண்டுகள்","c.clim":"உச்சநிலை ≈ {T} ஆண்டுகள்","c.illus":"சமுதாய எண்ணிக்கைகள் எடுத்துக்காட்டுக்கு மட்டும்; உண்மையானவை இடத்துக்கு இடம் மாறும்",
  "q1":"பலகையில்: {ty}, தொடங்கி {y} ஆண்டுகள்; உச்சநிலைக்கு சுமார் {T} ஆண்டுகள் ஆகும். எந்த நிலை அடையப்பட்டுள்ளது? உற்பத்தியாளர்கள் ஆண்டுக்கு {E} kJ/m² சேமிக்கின்றனர்: ஊன் உண்ணிகளுக்கு சுமார் எவ்வளவு சேரும்?",
  "s1a":"{y} ÷ {T} = பாதையில் {pc} % → 5-இல் நிலை {n}: {st}","a1":"நிலை {n} ({st}); ஊன் உண்ணிகள் ≈ {e} kJ/m² ஆண்டுக்கு",
  "q2":"ஒரு மாமரம் {a} கம்பளிப்புழுக்களுக்கு உணவளிக்கிறது, அவற்றை {b} பறவைகள் உண்கின்றன. எண்ணிக்கைப் பிரமிடு வரைக. அது நேரானதா, தலைகீழானதா?",
  "s2a":"உற்பத்தியாளர்: 1 மரம்; தாவர உண்ணிகள்: {a} கம்பளிப்புழுக்கள்","s2b":"1 < {a} > {b}: நடு நிலையே அகலமானது","a2":"தலைகீழானது (கதிர் வடிவம்)",
  "q3":"கடலில் தாவர மிதவை உயிரிகளின் நிலை உயிரித்திரள் {a} g/m², விலங்கு மிதவை உயிரிகளுடையது {b} g/m². விலங்கு மிதவை உயிரித்திரள் எத்தனை மடங்கு, உயிரித்திரள் பிரமிடின் வடிவம் என்ன?",
  "s3b":"தாவர மிதவை உயிரிகள் வேகமாகப் பெருகி உடனே உண்ணப்படுவதால் நுகர்வோரின் எடை உற்பத்தியாளர்களை விட அதிகம்","a3":"{x} மடங்கு; தலைகீழானது",
  "q4":"ஒரு புல்வெளியின் உற்பத்தியாளர்கள் ஆண்டுக்கு {E} kJ/m² சேமிக்கின்றனர். 10 % விதிப்படி தாவர உண்ணிகளுக்கும் ஊன் உண்ணிகளுக்கும் எவ்வளவு ஆற்றல் சேரும்?",
  "a4":"தாவர உண்ணிகள் {h} kJ/m², ஊன் உண்ணிகள் {c} kJ/m²; ஆற்றல் பிரமிடு நேரானது"
 },
 kn:{
   "sw.set_rock":"ಭೂಕುಸಿತದ ನಂತರ, ಬೆಟ್ಟದ ಮೇಲೆ ಬರಿ ಬಂಡೆ ಉಳಿದಿದೆ.","sw.set_pond":"ಒಂದು ಹಳೆಯ ಹಳ್ಳಿಯ ಕೊಳ ನಿಧಾನವಾಗಿ ತುಂಬುತ್ತಿದೆ.","sw.set_field":"ಒಂದು ಹೊಲವನ್ನು ಉಳುಮೆ ಮಾಡದೆ ಬಿಟ್ಟುಬಿಡಲಾಗಿದೆ.","sw.set_tree":"ಒಂದು ಕಾಡಿನಲ್ಲಿ, ಒಂದು ದೊಡ್ಡ ಮರ ಅನೇಕ ಕೀಟಗಳಿಗೆ ಮತ್ತು ಪಕ್ಷಿಗಳಿಗೆ ಮನೆ.","sw.years":"{Y} ವರ್ಷಗಳು ಕಳೆದಿವೆ; ಸ್ಥಿರವಾದ ಅಂತಿಮ ಸಮುದಾಯವನ್ನು (<b>ಪರಾಕಾಷ್ಠೆ</b>) ತಲುಪಲು ಸುಮಾರು {T} ವರ್ಷಗಳು ಬೇಕು.","sw.what":"<b>ಅನುಕ್ರಮ</b> ಎಂದರೆ ಒಂದು ಸ್ಥಳದ ಜೀವಿಗಳಲ್ಲಿ ನಿಧಾನವಾದ, ಹಂತ ಹಂತದ ಬದಲಾವಣೆ: ಮೊದಲು ನೆಲೆಸುವ ಜೀವಿಗಳು (ಪ್ರವರ್ತಕ ಜೀವಿಗಳು) ಮುಂದಿನವುಗಳಿಗಾಗಿ ಸ್ಥಳವನ್ನು ಸಿದ್ಧಪಡಿಸುತ್ತವೆ, ಪರಾಕಾಷ್ಠೆ ರೂಪುಗೊಳ್ಳುವವರೆಗೆ.","sw.zero":"0 ವರ್ಷಗಳು: ಇನ್ನೂ ಏನೂ ಬದಲಾಗಿಲ್ಲ. 5 ರಲ್ಲಿ ಹಂತ 1: <b>{st}</b>.","sw.full":"{Y} ÷ {T} ಎಂದರೆ ಪೂರ್ತಿ ದಾರಿ (100 %): 5 ರಲ್ಲಿ ಹಂತ {n}, <b>{st}</b>.","sw.part":"{Y} ÷ {T} ≈ ದಾರಿಯ {pc} %: 5 ರಲ್ಲಿ ಹಂತ {n}, <b>{st}</b>.","sw.plot":"100 m² ನೆಲದಲ್ಲಿ: {P} ಉತ್ಪಾದಕರು (ಸಸ್ಯಗಳು) → {H} ಸಸ್ಯಾಹಾರಿಗಳು → {C} ಮಾಂಸಾಹಾರಿಗಳು.","sw.inv":"ಸಸ್ಯಾಹಾರಿಗಳಿಗಿಂತ ಸಸ್ಯಗಳು ಕಡಿಮೆ (ಒಂದು ದೊಡ್ಡ ಮರ ಅನೇಕರಿಗೆ ಆಹಾರ ನೀಡುತ್ತದೆ), ಆದ್ದರಿಂದ ಸಂಖ್ಯೆಯ ಪಿರಮಿಡ್ <b>ತಲೆಕೆಳಗಾಗಿದೆ</b>.","sw.up":"ಪ್ರತಿ ಮಟ್ಟದಲ್ಲೂ ಜೀವಿಗಳು ಕಡಿಮೆಯಾಗುತ್ತವೆ, ಆದ್ದರಿಂದ ಸಂಖ್ಯೆಯ ಪಿರಮಿಡ್ <b>ನೇರವಾಗಿದೆ</b>.","sw.energy":"ಪ್ರತಿ ಹಂತದಲ್ಲೂ ಶಕ್ತಿ ಸುಮಾರು 10 ಪಟ್ಟು ಕುಗ್ಗುತ್ತದೆ: {E} → {EH} → {EC} kJ ಪ್ರತಿ m² ಗೆ ವರ್ಷಕ್ಕೆ. ಆದ್ದರಿಂದ ಶಕ್ತಿಯ ಪಿರಮಿಡ್ <b>ಎಂದಿಗೂ</b> ತಲೆಕೆಳಗಾಗುವುದಿಲ್ಲ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ವರ್ಷಗಳ ಸ್ಲೈಡರ್ ಎಳೆದು, ಹಂತಗಳು ಮತ್ತು ಪಿರಮಿಡ್‌ಗಳು ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.",
  "short":"ಪ್ರವರ್ತಕ → ಪರಾಕಾಷ್ಠೆ",
  "name":"ಪರಿಸರ ಅನುಕ್ರಮ ಮತ್ತು ಪರಿಸರ ಪಿರಮಿಡ್‌ಗಳು",
  "fsub":"Y = ಅನುಕ್ರಮ ಆರಂಭವಾದಾಗಿನಿಂದ ವರ್ಷಗಳು, T = ಪರಾಕಾಷ್ಠ ಸಮುದಾಯ ತಲುಪಲು ವರ್ಷಗಳು; ಪ್ರತಿ ಸಮುದಾಯ ಮುಂದಿನದಕ್ಕೆ ಸ್ಥಳ ಸಿದ್ಧಪಡಿಸುತ್ತದೆ. ಮೇಲಕ್ಕೆ ಸಾಗುವ ಶಕ್ತಿ: ಪ್ರತಿ ಹಂತಕ್ಕೆ ಸುಮಾರು 10 %",
  "idea":"ಒಂದು ಪ್ರದೇಶದ ಪ್ರಭೇದಗಳಲ್ಲಿ ಕ್ರಮೇಣವಾದ, ಊಹಿಸಬಹುದಾದ ಬದಲಾವಣೆಯೇ ಪರಿಸರ ಅನುಕ್ರಮ: ಪ್ರವರ್ತಕ ಪ್ರಭೇದಗಳು (ಬಂಡೆಯ ಮೇಲೆ ಕಲ್ಲುಹೂವು, ನೀರಿನಲ್ಲಿ ಸಸ್ಯಪ್ಲವಕಗಳು) ಸ್ಥಳವನ್ನು ಬದಲಿಸುತ್ತವೆ, ಹೊಸ ಸಮುದಾಯಗಳು ಅವುಗಳ ಸ್ಥಾನ ಪಡೆಯುತ್ತವೆ, ಕೊನೆಗೆ ಸ್ಥಿರ ಪರಾಕಾಷ್ಠ ಸಮುದಾಯ ರೂಪುಗೊಳ್ಳುತ್ತದೆ. ಪರಿಸರ ಪಿರಮಿಡ್‌ಗಳು ಉತ್ಪಾದಕರು ಮತ್ತು ಭಕ್ಷಕರನ್ನು ತೋರಿಸುತ್ತವೆ: ಸಂಖ್ಯೆ ಅಥವಾ ಜೀವರಾಶಿಯ ಪಿರಮಿಡ್ ತಲೆಕೆಳಗಾಗಿರಬಹುದು, ಆದರೆ ಶಕ್ತಿಯ ಪಿರಮಿಡ್ ಯಾವಾಗಲೂ ನೇರವಾಗಿರುತ್ತದೆ.",
  "p.Y":"ಆರಂಭದಿಂದ ವರ್ಷಗಳು Y","p.T":"ಪರಾಕಾಷ್ಠೆ ತಲುಪಲು ವರ್ಷಗಳು T",
  "ex.rock":"🪨 ಬರಿ ಬಂಡೆಯಿಂದ ಕಾಡಿನವರೆಗೆ","ex.pond":"🦆 ತುಂಬುತ್ತಿರುವ ಕೊಳ","ex.field":"🌾 ಬಿಟ್ಟುಬಿಟ್ಟ ಹೊಲ","ex.tree":"🌳 ಮರದ ತಲೆಕೆಳಗಾದ ಪಿರಮಿಡ್",
  "ty.0":"ಬರಿ ಬಂಡೆಯ ಮೇಲೆ ಪ್ರಾಥಮಿಕ ಅನುಕ್ರಮ (ಶುಷ್ಕ ಅನುಕ್ರಮ)","ty.1":"ನೀರಿನಲ್ಲಿ ಪ್ರಾಥಮಿಕ ಅನುಕ್ರಮ (ಜಲ ಅನುಕ್ರಮ)","ty.2":"ದ್ವಿತೀಯ ಅನುಕ್ರಮ",
  "sg.r0":"ಕಲ್ಲುಹೂವು","sg.r1":"ಪಾಚಿಗಿಡಗಳು","sg.r2":"ಹುಲ್ಲು ಮತ್ತು ಮೂಲಿಕೆಗಳು","sg.r3":"ಪೊದೆಗಳು","sg.r4":"ಕಾಡು (ಪರಾಕಾಷ್ಠೆ)",
  "sg.p0":"ಸಸ್ಯಪ್ಲವಕಗಳು","sg.p1":"ಮುಳುಗಿದ ಸಸ್ಯಗಳು","sg.p2":"ತೇಲುವ ಸಸ್ಯಗಳು","sg.p3":"ಜೊಂಡು ಜೌಗು","sg.p4":"ಕಾಡು (ಪರಾಕಾಷ್ಠೆ)",
  "sg.f0":"ಏಕವಾರ್ಷಿಕ ಕಳೆ","sg.f1":"ಹುಲ್ಲುಗಳು","sg.f2":"ಪೊದೆಗಳು","sg.f3":"ಎಳೆಯ ಮರಗಳು","sg.f4":"ಕಾಡು (ಪರಾಕಾಷ್ಠೆ)",
  "v.ty":"ಅನುಕ್ರಮದ ವಿಧ","v.st":"ಹಂತ","v.f":"ಪರಾಕಾಷ್ಠೆಯವರೆಗಿನ ಪಾಲು",
  "t1":"ಆರಂಭವಾಗಿ {y} ವರ್ಷಗಳ ನಂತರ (ಸುಮಾರು {T} ವರ್ಷಗಳಲ್ಲಿ ಬರುವ ಪರಾಕಾಷ್ಠೆಯ ದಾರಿಯ {pc} %): 5 ರಲ್ಲಿ ಹಂತ {n}, {st}.",
  "t2.r":"ಬರಿ ಬಂಡೆಯ ಮೇಲೆ ಮೊದಲು ಕಲ್ಲುಹೂವು ಬರುತ್ತದೆ: ಅವುಗಳ ಆಮ್ಲಗಳು ಬಂಡೆಯನ್ನು ಶಿಥಿಲಗೊಳಿಸಿ ತೆಳು ಮಣ್ಣು ಮಾಡುತ್ತವೆ. ನಂತರ ಪಾಚಿಗಿಡಗಳು, ಹುಲ್ಲು, ಪೊದೆಗಳು, ಕೊನೆಗೆ ಮರಗಳು ಬರುತ್ತವೆ; ಪ್ರತಿ ಸಮುದಾಯ ಮುಂದಿನದು ಬದುಕುವಂತೆ ಸ್ಥಳವನ್ನು ಬದಲಿಸುತ್ತದೆ (ಒಣ ಸ್ಥಿತಿಯಿಂದ ಮಧ್ಯಮ ಸ್ಥಿತಿಗೆ).",
  "t2.p":"ಕೊಳದಲ್ಲಿ ಮೊದಲು ಸಸ್ಯಪ್ಲವಕಗಳು, ನಂತರ ಬೇರುಳ್ಳ ಮುಳುಗಿದ ಸಸ್ಯಗಳು, ತೇಲುವ ಸಸ್ಯಗಳು, ಜೊಂಡು ಜೌಗು ಮತ್ತು ಜೌಗು ಹುಲ್ಲುಗಾವಲು ಬರುತ್ತವೆ. ಹೂಳು ಮತ್ತು ಸತ್ತ ಸಸ್ಯಗಳು ಕೊಳವನ್ನು ತುಂಬಿ ಅದು ನೆಲವಾಗಿ, ಕೊನೆಗೆ ಕಾಡಾಗುತ್ತದೆ (ತೇವ ಸ್ಥಿತಿಯಿಂದ ಮಧ್ಯಮ ಸ್ಥಿತಿಗೆ).",
  "t2.f":"ಬಿಟ್ಟುಬಿಟ್ಟ ಹೊಲದಲ್ಲಿ ಮಣ್ಣು ಮತ್ತು ಬೀಜಗಳು ಈಗಾಗಲೇ ಇರುತ್ತವೆ, ಹಾಗಾಗಿ ದ್ವಿತೀಯ ಅನುಕ್ರಮ ಬಂಡೆಯ ಪ್ರಾಥಮಿಕ ಅನುಕ್ರಮಕ್ಕಿಂತ ಬಹಳ ವೇಗ: ಕಳೆ, ಹುಲ್ಲು, ಪೊದೆಗಳು, ಎಳೆಯ ಮರಗಳು ಒಂದೆರಡು ಶತಮಾನಗಳಲ್ಲಿ ಕಾಡಾಗುತ್ತವೆ.",
  "t3.rock":"ಲಾವಾ ಹರಿವು ಅಥವಾ ಭೂಕುಸಿತದ ನಂತರದ ಬರಿ ಬಂಡೆ ಪ್ರಾಥಮಿಕ ಅನುಕ್ರಮವನ್ನು ತೋರಿಸುತ್ತದೆ: ಮೊದಲು ಮಣ್ಣು ಆಗಬೇಕಾದ್ದರಿಂದ ಶತಮಾನಗಳು ಅಥವಾ ಹೆಚ್ಚು ಬೇಕಾಗಬಹುದು.",
  "t3.pond":"ಅನೇಕ ಹಳ್ಳಿಯ ಕೊಳಗಳು ನಿಧಾನವಾಗಿ ಹೂಳು ಮತ್ತು ಸಸ್ಯಗಳಿಂದ ತುಂಬುತ್ತವೆ; ಸ್ವಚ್ಛಗೊಳಿಸದಿದ್ದರೆ ಹಳೆಯ ಕೊಳಗಳು ಜೌಗಾಗಿ, ನಂತರ ನೆಲವಾಗುತ್ತವೆ.",
  "t3.field":"ಕಾಡ್ಗಿಚ್ಚು, ಪ್ರವಾಹ ಮತ್ತು ತೆರವುಗೊಳಿಸಿದ ನೆಲದ ನಂತರವೂ ದ್ವಿತೀಯ ಅನುಕ್ರಮ ನಡೆಯುತ್ತದೆ: ಮಣ್ಣು ಉಳಿದಿರುವುದರಿಂದ ಸಮುದಾಯ ಬೇಗ ಚೇತರಿಸಿಕೊಳ್ಳುತ್ತದೆ.",
  "t3.tree":"ಕಾಡಿನಲ್ಲಿ ಒಂದು ದೊಡ್ಡ ಮರ ನೂರಾರು ಕೀಟಗಳಿಗೆ ಆಹಾರ ನೀಡುತ್ತದೆ, ಅವನ್ನು ಕೆಲವು ಹಕ್ಕಿಗಳು ತಿನ್ನುತ್ತವೆ: ಸಂಖ್ಯೆಯ ಪಿರಮಿಡ್ ತಲೆಕೆಳಗಾಗಿದೆ (ತಕಲಿ ಆಕಾರ). ಪ್ರತಿ ಹಂತದಲ್ಲಿ ಸುಮಾರು 90 % ಶಕ್ತಿ ನಷ್ಟವಾಗುವುದರಿಂದ ಶಕ್ತಿಯ ಪಿರಮಿಡ್ ಯಾವಾಗಲೂ ನೇರ.",
  "t4":"ಕೇಳಿ: ಇಲ್ಲಿ ಸಂಖ್ಯೆಯ ಪಿರಮಿಡ್ {sh}. ಸಂಖ್ಯೆ ಅಥವಾ ಜೀವರಾಶಿಯ ಪಿರಮಿಡ್ ತಲೆಕೆಳಗಾಗಬಹುದು, ಶಕ್ತಿಯದು ಏಕೆ ಎಂದಿಗೂ ಆಗದು? Y ಬದಲಿಸಿ ಎರಡೂ ಪಿರಮಿಡ್ ನೋಡಿ.",
  "c.set.rock":"ಬೆಟ್ಟ: ಭೂಕುಸಿತದ ನಂತರ ಬರಿ ಬಂಡೆ","c.set.pond":"ಹಳ್ಳಿ: ಒಂದು ಹಳೆಯ ಕೊಳ","c.set.field":"ಹೊಲ: ಬಿಟ್ಟುಬಿಟ್ಟ ಹೊಲ","c.set.tree":"ಕಾಡು: ಒಂದು ದೊಡ್ಡ ಮರ",
  "c.num":"ಸಂಖ್ಯೆಯ ಪಿರಮಿಡ್ (100 m² ನೆಲ)","c.en":"ಶಕ್ತಿಯ ಪಿರಮಿಡ್ (kJ/m² ವರ್ಷಕ್ಕೆ)","c.P":"ಉತ್ಪಾದಕರು","c.H":"ಸಸ್ಯಾಹಾರಿಗಳು","c.C":"ಮಾಂಸಾಹಾರಿಗಳು",
  "c.up":"ನೇರ","c.inv":"ತಲೆಕೆಳಗು (ತಕಲಿ)","c.stage":"5 ರಲ್ಲಿ ಹಂತ {n}","c.yr":"{y} ವರ್ಷಗಳು","c.clim":"ಪರಾಕಾಷ್ಠೆ ≈ {T} ವರ್ಷಗಳು","c.illus":"ಸಮುದಾಯದ ಸಂಖ್ಯೆಗಳು ಉದಾಹರಣೆಗೆ ಮಾತ್ರ; ನಿಜವಾದವು ಸ್ಥಳದಿಂದ ಸ್ಥಳಕ್ಕೆ ಬದಲಾಗುತ್ತವೆ",
  "q1":"ಫಲಕದಲ್ಲಿ: {ty}, ಆರಂಭವಾಗಿ {y} ವರ್ಷಗಳು; ಪರಾಕಾಷ್ಠೆಗೆ ಸುಮಾರು {T} ವರ್ಷ ಬೇಕು. ಯಾವ ಹಂತ ತಲುಪಿದೆ? ಉತ್ಪಾದಕರು ವರ್ಷಕ್ಕೆ {E} kJ/m² ಸಂಗ್ರಹಿಸುತ್ತಾರೆ: ಮಾಂಸಾಹಾರಿಗಳಿಗೆ ಸುಮಾರು ಎಷ್ಟು ತಲುಪುತ್ತದೆ?",
  "s1a":"{y} ÷ {T} = ದಾರಿಯ {pc} % → 5 ರಲ್ಲಿ ಹಂತ {n}: {st}","a1":"ಹಂತ {n} ({st}); ಮಾಂಸಾಹಾರಿಗಳು ≈ {e} kJ/m² ವರ್ಷಕ್ಕೆ",
  "q2":"ಒಂದು ಮಾವಿನ ಮರ {a} ಕಂಬಳಿಹುಳುಗಳಿಗೆ ಆಹಾರ ನೀಡುತ್ತದೆ, ಅವನ್ನು {b} ಹಕ್ಕಿಗಳು ತಿನ್ನುತ್ತವೆ. ಸಂಖ್ಯೆಯ ಪಿರಮಿಡ್ ಬರೆಯಿರಿ. ಅದು ನೇರವೇ, ತಲೆಕೆಳಗೇ?",
  "s2a":"ಉತ್ಪಾದಕ: 1 ಮರ; ಸಸ್ಯಾಹಾರಿಗಳು: {a} ಕಂಬಳಿಹುಳುಗಳು","s2b":"1 < {a} > {b}: ಮಧ್ಯದ ಹಂತವೇ ಅತಿ ಅಗಲ","a2":"ತಲೆಕೆಳಗು (ತಕಲಿ ಆಕಾರ)",
  "q3":"ಸಮುದ್ರದಲ್ಲಿ ಸಸ್ಯಪ್ಲವಕಗಳ ನಿಂತ ಜೀವರಾಶಿ {a} g/m², ಪ್ರಾಣಿಪ್ಲವಕಗಳದ್ದು {b} g/m². ಪ್ರಾಣಿಪ್ಲವಕಗಳ ಜೀವರಾಶಿ ಎಷ್ಟು ಪಟ್ಟು, ಜೀವರಾಶಿಯ ಪಿರಮಿಡ್‌ನ ಆಕಾರ ಯಾವುದು?",
  "s3b":"ಸಸ್ಯಪ್ಲವಕಗಳು ವೇಗವಾಗಿ ಹೆಚ್ಚಿ ಬೇಗ ತಿನ್ನಲ್ಪಡುವುದರಿಂದ ಭಕ್ಷಕರ ತೂಕ ಉತ್ಪಾದಕರಿಗಿಂತ ಹೆಚ್ಚು","a3":"{x} ಪಟ್ಟು; ತಲೆಕೆಳಗು",
  "q4":"ಒಂದು ಹುಲ್ಲುಗಾವಲಿನ ಉತ್ಪಾದಕರು ವರ್ಷಕ್ಕೆ {E} kJ/m² ಸಂಗ್ರಹಿಸುತ್ತಾರೆ. 10 % ನಿಯಮದಂತೆ ಸಸ್ಯಾಹಾರಿಗಳು ಮತ್ತು ಮಾಂಸಾಹಾರಿಗಳಿಗೆ ಎಷ್ಟು ಶಕ್ತಿ ತಲುಪುತ್ತದೆ?",
  "a4":"ಸಸ್ಯಾಹಾರಿಗಳು {h} kJ/m², ಮಾಂಸಾಹಾರಿಗಳು {c} kJ/m²; ಶಕ್ತಿಯ ಪಿರಮಿಡ್ ನೇರ"
 }
},
kw:{
  en:{law:["succession","climax community","pioneer species","sere","seral","ecological pyramid","pyramid of numbers","pyramid of biomass","inverted pyramid"],
    ex:{rock:["bare rock","lichen","xerarch","landslide","lava"],pond:["pond","hydrarch","filling up","marsh"],field:["abandoned","farm field","secondary succession","old field"],tree:["inverted pyramid","one tree","single tree","pyramid of numbers"]},
    param:{Y:["years"]},
    sc:["succession","climax community","pioneer species","seral stage","xerarch","hydrarch","ecological pyramid","pyramid of numbers","pyramid of biomass","inverted pyramid"],
    yrs:["year","yr"],clim:["climax","to reach","takes"]},
  es:{law:["sucesión ecológica","sucesión","comunidad clímax","especies pioneras","pirámide ecológica","pirámide de números","pirámide de biomasa","pirámide invertida"],
    ex:{rock:["roca desnuda","líquen","deslizamiento","lava"],pond:["estanque","charca","pantano"],field:["abandonado","campo de cultivo","sucesión secundaria"],tree:["pirámide invertida","un árbol","pirámide de números"]},
    param:{Y:["años"]},
    sc:["sucesión ecológica","sucesión primaria","sucesión secundaria","comunidad clímax","especies pioneras","pirámide ecológica","pirámide de números","pirámide de biomasa","pirámide invertida"],
    yrs:["año"],clim:["clímax","climax","tarda","alcanzar"]},
  hi:{law:["अनुक्रमण","चरम समुदाय","अग्रणी जाति","पारिस्थितिक पिरामिड","संख्या का पिरामिड","जैवभार का पिरामिड","उल्टा पिरामिड"],
    ex:{rock:["नंगी चट्टान","लाइकेन","भूस्खलन"],pond:["तालाब","दलदल"],field:["छोड़ा हुआ खेत","द्वितीयक अनुक्रमण"],tree:["उल्टा पिरामिड","एक पेड़","संख्या का पिरामिड"]},
    param:{Y:["वर्ष"]},
    sc:["अनुक्रमण","चरम समुदाय","अग्रणी जाति","पारिस्थितिक पिरामिड","संख्या का पिरामिड","जैवभार का पिरामिड","उल्टा पिरामिड"],
    yrs:["वर्ष","साल"],clim:["चरम"]},
  te:{law:["అనుక్రమం","శిఖర సమాజం","మార్గదర్శక జాతులు","ఆవరణ పిరమిడ్","సంఖ్యా పిరమిడ్","జీవద్రవ్యరాశి పిరమిడ్","తలకిందుల పిరమిడ్"],
    ex:{rock:["బోడి రాయి","బోడి రాతి","లైకెన్"],pond:["చెరువు","చిత్తడి"],field:["వదిలేసిన పొలం","ద్వితీయ అనుక్రమం"],tree:["తలకిందుల పిరమిడ్","ఒక చెట్టు","సంఖ్యా పిరమిడ్"]},
    param:{Y:["సంవత్సరాలు"]},
    sc:["అనుక్రమం","అనుక్రమ","శిఖర సమాజం","మార్గదర్శక జాతులు","ఆవరణ పిరమిడ్","సంఖ్యా పిరమిడ్","జీవద్రవ్యరాశి పిరమిడ్","తలకిందుల పిరమిడ్"],
    yrs:["సంవత్సర","ఏళ్ళ"],clim:["శిఖర"]},
  ta:{law:["வழிமுறை மாற்றம்","உச்சநிலைச் சமுதாயம்","முன்னோடி இனங்கள்","சூழியல் பிரமிடு","எண்ணிக்கைப் பிரமிடு","உயிரித்திரள் பிரமிடு","தலைகீழ் பிரமிடு"],
    ex:{rock:["வெற்றுப் பாறை","லைக்கென்","நிலச்சரிவு"],pond:["குளம்","சதுப்பு"],field:["கைவிடப்பட்ட வயல்","இரண்டாம்நிலை"],tree:["தலைகீழ் பிரமிடு","ஒரு மரம்","எண்ணிக்கைப் பிரமிடு"]},
    param:{Y:["ஆண்டுகள்"]},
    sc:["வழிமுறை மாற்றம்","உச்சநிலைச் சமுதாயம்","முன்னோடி இனங்கள்","சூழியல் பிரமிடு","எண்ணிக்கைப் பிரமிடு","உயிரித்திரள் பிரமிடு","தலைகீழ் பிரமிடு"],
    yrs:["ஆண்டு"],clim:["உச்சநிலை"]},
  kn:{law:["ಅನುಕ್ರಮ","ಪರಾಕಾಷ್ಠ ಸಮುದಾಯ","ಪ್ರವರ್ತಕ ಪ್ರಭೇದ","ಪರಿಸರ ಪಿರಮಿಡ್","ಸಂಖ್ಯೆಯ ಪಿರಮಿಡ್","ಜೀವರಾಶಿಯ ಪಿರಮಿಡ್","ತಲೆಕೆಳಗಾದ ಪಿರಮಿಡ್"],
    ex:{rock:["ಬರಿ ಬಂಡೆ","ಕಲ್ಲುಹೂವು","ಭೂಕುಸಿತ"],pond:["ಕೊಳ","ಜೌಗು"],field:["ಬಿಟ್ಟುಬಿಟ್ಟ ಹೊಲ","ದ್ವಿತೀಯ ಅನುಕ್ರಮ"],tree:["ತಲೆಕೆಳಗು","ಒಂದು ಮರ","ಸಂಖ್ಯೆಯ ಪಿರಮಿಡ್"]},
    param:{Y:["ವರ್ಷ"]},
    sc:["ಅನುಕ್ರಮ","ಪರಾಕಾಷ್ಠ ಸಮುದಾಯ","ಪ್ರವರ್ತಕ ಪ್ರಭೇದ","ಪರಿಸರ ಪಿರಮಿಡ್","ಸಂಖ್ಯೆಯ ಪಿರಮಿಡ್","ಜೀವರಾಶಿಯ ಪಿರಮಿಡ್","ತಲೆಕೆಳಗಾದ ಪಿರಮಿಡ್","ತಲೆಕೆಳಗು"],
    yrs:["ವರ್ಷ"],clim:["ಪರಾಕಾಷ್ಠ"]}
}
});
})(window.TB);
