// Transpiration in Plants — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick}=TB;
const ID='transpiration', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
// classroom model: E (g of water per m² of leaf per hour) = 60 × s × D × (1 + 0.3 v); D = drying power of the air (vapour pressure deficit, kPa)
const es=T=>0.611*Math.exp(17.27*T/(T+237.3));
TB.topic({
id:ID, subj:'bio', ord:17, short:'W = A × 60·s·D·(1 + 0.3v)',
hint:['speed'],
route:[{kw:'tb',s:5}],   // transpiration / stomata / xylem / humidity words
formula:'W = A × 60 × s × D × (1 + 0.3 v)',
params:{ T:{l:'p.T',u:'°C',min:5,max:45,step:1}, h:{l:'p.h',u:'%',min:5,max:100,step:1}, v:{l:'p.v',u:'m/s',min:0,max:12,step:0.5,kind:'speed'},
         s:{l:'p.s',u:'%',min:0,max:100,step:1}, A:{l:'p.A',u:'m²',min:0.01,max:50,step:0.01} },
examples:[
  {id:'pot',set:{T:28,h:50,v:5,s:80,A:0.3}},
  {id:'rice',set:{T:32,h:75,v:2,s:90,A:5}},
  {id:'cactus',set:{T:40,h:15,v:3,s:5,A:0.05}},
  {id:'noon',set:{T:38,h:30,v:1,s:100,A:2}}
],
calc(p){ const D=Math.round(es(p.T)*(1-p.h/100)*100)/100, E=60*(p.s/100)*D*(1+0.3*p.v), W=E*p.A; return {D,E,W,day:W*12/1000}; },
vals(p,r){ return [[tx('v.D'),fmt(r.D,2)+' kPa'],[tx('v.E'),fmt(r.E)+' g/m²·h'],[tx('v.W'),fmt(r.W)+' mL/h'],[tx('v.day'),fmt(r.day,2)+' L']]; },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const v={A:fmt(p.A),T:fmt(p.T),h:fmt(p.h),w:fmt(p.v),s:fmt(p.s),D:fmt(r.D,2),so:fmt(p.s/100,2),wb:fmt(1+0.3*p.v,2),E:fmt(r.E),W:fmt(r.W)};
  out.push(S(['pot','rice','cactus','noon'].includes(ex.id)?'i.'+ex.id:'i.any',v)+' '+S('air',v));
  out.push(S('idea'));
  out.push(S(r.D<=0?'full':'dry',v));
  out.push(S('loss',v));
  if(ex.id==='cactus') out.push(S('cactus'));
  out.push(S(r.D<=0||p.s===0?'tryOpen':'try'));
  return out; },
talk(p,r,ex){ return this._talkG1(p,r,ex).concat([tx('g1t1')]); },
_talkG1(p,r,ex){ return [tx('t1',{T:fmt(p.T),h:fmt(p.h),D:fmt(r.D,2)}),tx('t2',{s:fmt(p.s),v:fmt(p.v),E:fmt(r.E),W:fmt(r.W)}),tx('t3.'+ex.id),tx('t4')]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, gy=430, hot=id==='cactus'||id==='noon';
  sky(c,W,H,hot?'#f5b041':THEME.sky2,THEME.sky);
  // sun: bigger and brighter when warmer
  const sr=20+clamp((p.T-5)/40,0,1)*20; c.save(); c.translate(80,74); c.rotate(t*0.3); c.strokeStyle='#ffca28'; c.lineWidth=4;
  for(let i=0;i<8;i++){ c.rotate(Math.PI/4); c.beginPath(); c.moveTo(sr+6,0); c.lineTo(sr+18,0); c.stroke(); } c.restore();
  c.fillStyle='#ffca28'; c.beginPath(); c.arc(80,74,sr,0,7); c.fill();
  // ground
  c.fillStyle=id==='cactus'?'#d9b46c':id==='pot'?'#8e8e8e':'#6d4c41'; c.fillRect(0,gy,610,H-gy);
  if(id==='rice'){ c.fillStyle='rgba(66,165,245,0.55)'; c.fillRect(0,gy-12,610,14); }
  if(id==='pot'){ c.strokeStyle='#5d6375'; c.lineWidth=5; c.beginPath(); c.moveTo(0,300); c.lineTo(610,300); c.stroke(); c.lineWidth=3; for(let x=20;x<610;x+=45){ c.beginPath(); c.moveTo(x,300); c.lineTo(x,gy); c.stroke(); } }
  // wind lines
  const nw=Math.round(p.v);
  for(let i=0;i<nw;i++){ const y=120+(i*53)%260, x=((t*(60+30*p.v)+i*97)%700)-80; c.strokeStyle='rgba(255,255,255,0.7)'; c.lineWidth=3; c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+40,y-8,x+80,y); c.stroke(); }
  // roots
  const px=290, top=id==='cactus'?190:150, base=id==='pot'?gy-80:gy;
  c.strokeStyle='#a1887f'; c.lineWidth=3; for(let i=-3;i<=3;i++){ c.beginPath(); c.moveTo(px,gy+2); c.quadraticCurveTo(px+i*18,gy+40,px+i*34,gy+70+Math.abs(i)*4); c.stroke(); }
  if(id==='pot'){ c.fillStyle='#c0623b'; c.beginPath(); c.moveTo(px-60,base); c.lineTo(px+60,base); c.lineTo(px+45,gy); c.lineTo(px-45,gy); c.closePath(); c.fill(); }
  // the plant
  const leaves=[]; const droop=id==='noon'?clamp((r.E-150)/250,0,1):0;
  if(id==='cactus'){ c.fillStyle='#558b2f'; rr(c,px-32,top,64,gy-top,30); c.fill(); rr(c,px-92,top+90,30,90,15); c.fill(); rr(c,px-92,top+160,62,26,13); c.fill(); rr(c,px+62,top+60,30,80,15); c.fill(); rr(c,px+30,top+120,62,26,13); c.fill();
    c.strokeStyle='#f5f5dc'; c.lineWidth=2; for(let i=0;i<10;i++){ const y=top+20+i*22; c.beginPath(); c.moveTo(px-32,y); c.lineTo(px-42,y-4); c.moveTo(px+32,y); c.lineTo(px+42,y-4); c.stroke(); }
    leaves.push([px,top+10],[px-77,top+92],[px+77,top+62]); }
  else {
    if(id==='rice') for(let k=0;k<6;k++){ const x=40+k*100+(k>=3?60:0); if(Math.abs(x-px)<60) continue; c.strokeStyle='#7cb342'; c.lineWidth=3; for(let j=-2;j<=2;j++){ c.beginPath(); c.moveTo(x,gy-10); c.quadraticCurveTo(x+j*6,gy-90,x+j*22+Math.sin(t*2+k)*3*p.v/4,gy-150); c.stroke(); } }
    c.strokeStyle='#2e7d32'; c.lineWidth=14; c.beginPath(); c.moveTo(px,base); c.lineTo(px,top); c.stroke();
    const nL=id==='rice'?6:8;
    for(let i=0;i<nL;i++){ const y=top+20+i*(base-top-50)/nL, sd=i%2?1:-1, sway=Math.sin(t*2+i)*0.04*p.v;
      const ang=(id==='rice'?-1.1:-0.45)+droop*1.3+sway, L=id==='rice'?120:70;
      c.save(); c.translate(px+sd*6,y); c.scale(sd,1); c.rotate(ang); c.fillStyle=droop>0.5?'#9e9d24':'#43a047'; c.beginPath();
      if(id==='rice') c.ellipse(L/2,0,L/2,5,0,0,7); else c.ellipse(L/2,0,L/2,L/5,0,0,7); c.fill(); c.restore();
      leaves.push([px+sd*(6+Math.cos(ang)*L*0.9),y+Math.sin(ang)*L*0.9]); } }
  // xylem: water rising inside the stem, faster when more water is lost
  c.strokeStyle='rgba(129,212,250,0.9)'; c.lineWidth=5; c.beginPath(); const yb=id==='pot'?base+30:gy+30; c.moveTo(px,yb); c.lineTo(px,top+8); c.stroke();
  const sp=clamp(Math.log10(1+r.W)*40,4,160), len=yb-top-8;
  c.fillStyle='#0288d1'; for(let i=0;i<9;i++){ const y=yb-((t*sp+i*len/9)%len); c.beginPath(); c.arc(px,y,4.5,0,7); c.fill(); }
  // water vapour leaving the leaves, blown by the wind
  const nP=r.E<=0.05?0:clamp(Math.round(r.E/45)+1,1,7);
  leaves.forEach(([lx,ly],j)=>{ for(let i=0;i<nP;i++){ const f=(t*0.5+i/nP+j*0.13)%1, x=lx+f*(14+p.v*14), y=ly-f*40; c.fillStyle=`rgba(225,245,255,${(0.9*(1-f)).toFixed(2)})`; c.beginPath(); c.arc(x,y,4+f*5,0,7); c.fill(); } });
  label(c,tx('c.xylem'),px+70,top+(gy-top)*0.62,THEME.vel,15,'left');
  label(c,tx('c.roots'),px,gy+86,THEME.ink,14);
  if(nP) label(c,tx('c.vap'),clamp(leaves[0][0]+60,60,560),clamp(leaves[0][1]-50,40,400),THEME.ink,14);
  if(p.v>0) label(c,tx('c.wind')+' '+fmt(p.v)+' m/s',500,260,THEME.muted,14);
  // stoma close-up
  const bx=640, by=24, bw=300, bh=220, cx=bx+bw/2, cy=by+bh/2+10;
  c.fillStyle=THEME.panel; rr(c,bx,by,bw,bh,14); c.fill(); c.fillStyle='rgba(76,175,80,0.35)'; rr(c,bx+10,by+34,bw-20,bh-44,10); c.fill();
  const gap=3+p.s/100*24+Math.sin(t*1.5)*1.5*(p.s>0?1:0);
  c.fillStyle='#66bb6a'; c.strokeStyle='#1b5e20'; c.lineWidth=3;
  [-1,1].forEach(sd=>{ c.beginPath(); c.ellipse(cx+sd*(gap/2+20),cy,20,62,0,0,7); c.fill(); c.stroke(); c.fillStyle='#2e7d32'; for(let k=0;k<3;k++){ c.beginPath(); c.arc(cx+sd*(gap/2+20),cy-30+k*30,4,0,7); c.fill(); } c.fillStyle='#66bb6a'; });
  c.fillStyle='#1b2a1b'; c.beginPath(); c.ellipse(cx,cy,Math.max(1,gap/2),52,0,0,7); c.fill();
  const nV=Math.round(p.s/100*6); for(let i=0;i<nV;i++){ const f=(t*0.7+i/Math.max(1,nV))%1; c.fillStyle='#81d4fa'; c.beginPath(); c.arc(cx+Math.sin(i*2.1)*gap*0.3+f*p.v*4,cy+30-f*120,3.5,0,7); c.fill(); }
  label(c,tx('c.stoma'),cx,by+18,THEME.ink,15); label(c,tx('c.guard'),cx,by+bh-14,THEME.good,13);
  readout(c,[`D = ${fmt(r.D,2)} kPa`,`${fmt(r.E)} g/m²·h`,`${fmt(r.E)} × ${fmt(p.A)} = ${fmt(r.W)} mL/h`,`12 h → ${fmt(r.day,2)} L`],650,300);
},
problems(p,r,ex){ const {pick,rint,fmt}=TB; return this._probG1(p,r,ex).concat((()=>{ const K=pick(['w','s','m','p']); return [{q:tx('g1q',{x:tx('g1i.'+K)}),steps:[tx('g1s1'),tx('g1s2')],ans:tx('g1a.'+K)}]; })()); },
_probG1(p,r){
  const cur={from:true,q:tx('q1',{D:fmt(r.D,2),s:fmt(p.s),v:fmt(p.v),A:fmt(p.A)}),
    steps:[`E = 60 × ${fmt(p.s/100,2)} × ${fmt(r.D,2)} × (1 + 0.3 × ${fmt(p.v)}) = ${fmt(r.E)} g/m²·h`,`W = ${fmt(r.E)} × ${fmt(p.A)} = ${fmt(r.W)} g`],ans:tx('a1',{W:fmt(r.W)})};
  const d=pick([3,4,6,8,12]), k=pick([0.05,0.1]), t=pick([2,4]), V=+(d*k).toFixed(2);
  const q2={q:tx('q2',{d,t,k}),steps:[tx('s2a',{d,k,V}),`${V} ÷ ${t} = ${fmt(V/t,3)}`],ans:tx('a2',{r:fmt(V/t,3)})};
  const w0=pick([20,30,40,50]), v=pick([2,5,10]), f=+(1+0.3*v).toFixed(1);
  const q3={q:tx('q3',{w0,v}),steps:[`1 + 0.3 × ${v} = ${f}`,`${w0} × ${f} = ${fmt(w0*f)} mL/h`],ans:tx('a3',{w:fmt(w0*f)})};
  const A=pick([20,40,50,80]), E=pick([100,150,200]), h=pick([6,8,10]), g=A*E*h;
  const q4={q:tx('q4',{A,E,h}),steps:[`${A} × ${E} × ${h} = ${fmt(g)} g`,`${fmt(g)} g ÷ 1000 = ${fmt(g/1000)} L`],ans:tx('a4',{L:fmt(g/1000)})};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){
  const after=n=>x.raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').split(/[\d,;]/)[0].slice(0,22).toLowerCase();
  const before=n=>{ const b=x.raw.slice(Math.max(0,n.at-26),n.at).toLowerCase(); const m=b.split(/[\d,;]/); return m[m.length-1]; };
  nums.forEach((n,i)=>{ const a=after(n);
    if(n.kind==='speed'){ setP('v',n.v*n.f); n.kind='used'; return; }
    if(n.kind==='angle'){ setP('T',n.v); n.kind='used'; return; }
    if(n.kind==='length'&&/^\s*(m²|m2|m\^2|sq)/.test(x.raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,''))){ setP('A',n.v); n.kind='used'; const nx=nums[i+1]; if(nx&&nx.v===2&&nx.at-n.at<12) nx.kind='used'; return; }
    if(n.kind) return;
    if(/^\s*(°|º|℃|c\b|celsius|degree)/.test(a)){ setP('T',n.v); n.kind='used'; return; }
    if(/^\s*%/.test(a)){ const k=x.has(a,x.KW.sto)?'s':x.has(a,x.KW.hum)?'h':x.has(before(n),x.KW.sto)?'s':'h'; setP(k,n.v); n.kind='used'; } }); },
tests:[
  ["en","transpiration from a potted plant on a windy balcony, wind 5 m/s, 28 °C, 50 % humidity","pot",{"T":28,"h":50,"v":5,"s":80,"A":0.3}],
  ["en","how much water does a plant lose? stomata 50 % open, humidity 40 %, wind 3 m/s, leaf area 0.5 m², 30 °C, transpiration","pot",{"T":30,"h":40,"v":3,"s":50,"A":0.5}],
  ["en","rice field transpiration at 32 °C and 75 % humidity","rice",{"T":32,"h":75,"v":2,"s":90,"A":5}],
  ["en","cactus in the desert at 40 °C, 15 % humidity: why so little transpiration?","cactus",{"T":40,"h":15,"v":3,"s":5,"A":0.05}],
  ["en","leaves wilting at noon, 38 °C, stomata 100 % open, transpiration","noon",{"T":38,"h":30,"v":1,"s":100,"A":2}],
  ["es","transpiración de una planta en maceta en un balcón con viento de 5 m/s","pot",{"T":28,"h":50,"v":5,"s":80,"A":0.3}],
  ["hi","धान के खेत में वाष्पोत्सर्जन, 32 डिग्री, 75 % आर्द्रता","rice",{"T":32,"h":75,"v":2,"s":90,"A":5}],
  ["te","ఎడారిలో బ్రహ్మజెముడు, 40 డిగ్రీలు, 15 % తేమ, బాష్పోత్సేకం","cactus",{"T":40,"h":15,"v":3,"s":5,"A":0.05}],
  ["ta","நண்பகலில் இலைகள் தொங்குகின்றன, 38 டிகிரி, நீராவிப்போக்கு","noon",{"T":38,"h":30,"v":1,"s":100,"A":2}],
  ["kn","ಗಾಳಿ ಬೀಸುವ ಬಾಲ್ಕನಿಯಲ್ಲಿ ಕುಂಡದ ಗಿಡ, ಬಾಷ್ಪವಿಸರ್ಜನೆ","pot",{"T":28,"h":50,"v":5,"s":80,"A":0.3}]
],
i18n:{
 en:{
  "sw.i.pot":"A potted plant on a windy balcony has {A} m² (square metres) of leaf.","sw.i.rice":"A patch of rice plants has {A} m² (square metres) of leaf.","sw.i.cactus":"A cactus in the desert has {A} m² (square metres) of leaf.","sw.i.noon":"A plant in the hot noon sun has {A} m² (square metres) of leaf.","sw.i.any":"A plant has {A} m² (square metres) of leaf.","sw.air":"Air: {T} °C, humidity {h} % (water already in the air), wind {w} m/s. {s} % of its leaf pores are open.","sw.idea":"<b>Transpiration</b>: water evaporates out of tiny leaf pores (<b>stomata</b>) and pulls more water up from the roots, like sucking on a straw.","sw.full":"The air is already full of water (100 % humidity), so its drying power is 0: no water can evaporate.","sw.dry":"Warm, dry air pulls harder: here its drying power is {D} (bigger = drier).","sw.loss":"Loss per m² each hour: 60 × {so} (pores open) × {D} × {wb} (wind boost) = {E} g. For {A} m²: {E} × {A} ≈ <b>{W} mL</b> an hour (1 g of water = 1 mL).","sw.cactus":"The cactus keeps almost all its pores shut and has no big leaves, so it saves water.","sw.tryOpen":"Try it: lower the humidity or open the pores and watch the water vapour start to rise.","sw.try":"Try it: raise the humidity slider to 100 % and watch the water loss drop to 0.",
  "g1t1":"Food moves too: sugar made in the leaves travels through phloem to roots, fruits and growing tips. This translocation can go up or down and uses energy; water and minerals go only up, in xylem.","g1q":"Xylem or phloem? {x}","g1i.w":"water rising from roots to leaves","g1i.s":"sugar going from a leaf to a ripening mango","g1i.m":"minerals taken up from the soil","g1i.p":"food stored in a growing potato","g1s1":"Xylem carries water and minerals upwards only","g1s2":"Phloem carries food (sugar) up or down to where it is needed","g1a.w":"xylem","g1a.s":"phloem","g1a.m":"xylem","g1a.p":"phloem",
  "name":"Transpiration in Plants",
  "fsub":"water lost per hour (mL) = leaf area × stomata open × drying power D of the air × wind factor",
  "idea":"Water evaporates from leaves through tiny pores (stomata); this pulls a column of water up the xylem from the roots. Hot, dry, windy air and open stomata make it faster.",
  "p.T":"air temperature","p.h":"humidity","p.v":"wind speed","p.s":"stomata open","p.A":"leaf area",
  "ex.pot":"🪴 Potted plant on a windy balcony","ex.rice":"🌾 Rice field","ex.cactus":"🌵 Cactus in the desert","ex.noon":"🥵 Leaves drooping at noon",
  "v.D":"drying power of the air (D)","v.E":"loss per m² of leaf","v.W":"water up the xylem","v.day":"in 12 hours of daylight",
  "t1":"At {T} °C and {h} % humidity the drying power of the air is D = {D} kPa: warmer, drier air pulls water out faster.",
  "t2":"With {s} % of stomata open and wind {v} m/s, each m² of leaf loses {E} g per hour, so {W} mL of water climbs the xylem every hour.",
  "t3.pot":"Ask: why does a potted plant on a windy balcony need water more often than the same plant indoors?",
  "t3.rice":"A rice field loses water from the leaves and from the standing water; farmers add both when they plan irrigation.",
  "t3.cactus":"A cactus has spines instead of leaves and a waxy skin, and opens its stomata mainly at night, so it loses very little water.",
  "t3.noon":"At noon water can leave faster than the roots take it in: cells lose pressure and leaves droop. Many plants partly close their stomata to save water.",
  "t4":"Each water molecule that evaporates pulls the next one up behind it (cohesion), so an unbroken column rises from root to leaf, carrying minerals and cooling the leaf.",
  "c.xylem":"xylem","c.stoma":"stoma (×400)","c.roots":"roots take in water","c.vap":"water vapour","c.wind":"wind","c.guard":"guard cells",
  "q1":"On the board: D = {D} kPa, {s} % of stomata open, wind {v} m/s, leaf area {A} m². How much water does the plant lose per hour?",
  "a1":"about {W} mL of water per hour (1 g of water = 1 mL)",
  "q2":"In a potometer the air bubble moves {d} cm in {t} minutes. Each cm of the tube holds {k} mL. What is the rate of water uptake?",
  "s2a":"Volume taken in = {d} × {k} = {V} mL",
  "a2":"{r} mL per minute",
  "q3":"A plant loses {w0} mL per hour in still air. About how much does it lose in a wind of {v} m/s? (Use × (1 + 0.3 v).)",
  "a3":"about {w} mL per hour",
  "q4":"A neem tree has {A} m² of leaves. Each m² loses {E} g of water per hour for {h} hours of sunlight. How many litres does it lose in a day?",
  "a4":"about {L} L of water in a day"
 },
 es:{
  "sw.i.pot":"Una planta en maceta en un balcón con viento tiene {A} m² (metros cuadrados) de hojas.","sw.i.rice":"Un trozo de arrozal tiene {A} m² (metros cuadrados) de hojas.","sw.i.cactus":"Un cactus en el desierto tiene {A} m² (metros cuadrados) de hojas.","sw.i.noon":"Una planta bajo el fuerte sol del mediodía tiene {A} m² (metros cuadrados) de hojas.","sw.i.any":"Una planta tiene {A} m² (metros cuadrados) de hojas.","sw.air":"Aire: {T} °C, humedad {h} % (agua que ya hay en el aire), viento {w} m/s. El {s} % de los poros de sus hojas están abiertos.","sw.idea":"<b>Transpiración</b>: el agua se evapora por diminutos poros de las hojas (<b>estomas</b>) y tira de más agua desde las raíces, como cuando sorbes con una pajita.","sw.full":"El aire ya está lleno de agua (100 % de humedad), así que su poder secante es 0: no se puede evaporar nada de agua.","sw.dry":"El aire cálido y seco tira con más fuerza: aquí su poder secante es {D} (más grande = más seco).","sw.loss":"Pérdida por m² cada hora: 60 × {so} (poros abiertos) × {D} × {wb} (empuje del viento) = {E} g. Para {A} m²: {E} × {A} ≈ <b>{W} mL</b> por hora (1 g de agua = 1 mL).","sw.cactus":"El cactus mantiene casi todos sus poros cerrados y no tiene hojas grandes, así que ahorra agua.","sw.tryOpen":"Pruébalo: baja la humedad o abre los poros y mira cómo empieza a subir el vapor de agua.","sw.try":"Pruébalo: sube el control de humedad hasta 100 % y mira cómo la pérdida de agua baja a 0.",
  "g1t1":"El alimento también se mueve: el azúcar fabricado en las hojas viaja por el floema a raíces, frutos y puntas en crecimiento. Esta translocación puede subir o bajar y usa energía; el agua y los minerales solo suben, por el xilema.","g1q":"¿Xilema o floema? {x}","g1i.w":"agua que sube de las raíces a las hojas","g1i.s":"azúcar que va de una hoja a un mango que madura","g1i.m":"minerales tomados del suelo","g1i.p":"alimento guardado en una papa que crece","g1s1":"El xilema lleva agua y minerales solo hacia arriba","g1s2":"El floema lleva alimento (azúcar) hacia arriba o abajo, adonde haga falta","g1a.w":"xilema","g1a.s":"floema","g1a.m":"xilema","g1a.p":"floema",
  "name":"Transpiración en las plantas",
  "fsub":"agua perdida por hora (mL) = área foliar × estomas abiertos × poder secante D del aire × factor del viento",
  "idea":"El agua se evapora de las hojas por poros diminutos (estomas); eso tira de una columna de agua por el xilema desde las raíces. El aire caliente, seco y con viento y los estomas abiertos la aceleran.",
  "p.T":"temperatura del aire","p.h":"humedad","p.v":"velocidad del viento","p.s":"estomas abiertos","p.A":"área foliar",
  "ex.pot":"🪴 Maceta en un balcón con viento","ex.rice":"🌾 Arrozal","ex.cactus":"🌵 Cactus en el desierto","ex.noon":"🥵 Hojas caídas al mediodía",
  "v.D":"poder secante del aire (D)","v.E":"pérdida por m² de hoja","v.W":"agua que sube por el xilema","v.day":"en 12 horas de luz",
  "t1":"A {T} °C y {h} % de humedad, el poder secante del aire es D = {D} kPa: el aire más caliente y seco saca el agua más rápido.",
  "t2":"Con {s} % de estomas abiertos y viento de {v} m/s, cada m² de hoja pierde {E} g por hora: {W} mL de agua suben por el xilema cada hora.",
  "t3.pot":"Pregunta: ¿por qué una maceta en un balcón con viento necesita riego más a menudo que la misma planta dentro de casa?",
  "t3.rice":"Un arrozal pierde agua por las hojas y por el agua encharcada; los agricultores suman ambas al planificar el riego.",
  "t3.cactus":"El cactus tiene espinas en vez de hojas y piel cerosa, y abre los estomas sobre todo de noche, así que pierde muy poca agua.",
  "t3.noon":"Al mediodía el agua puede salir más rápido de lo que entra por las raíces: las células pierden presión y las hojas se caen. Muchas plantas cierran en parte los estomas para ahorrar agua.",
  "t4":"Cada molécula de agua que se evapora tira de la siguiente (cohesión), así que una columna continua sube de la raíz a la hoja, lleva minerales y enfría la hoja.",
  "c.xylem":"xilema","c.stoma":"estoma (×400)","c.roots":"las raíces absorben agua","c.vap":"vapor de agua","c.wind":"viento","c.guard":"células oclusivas",
  "q1":"En la pizarra: D = {D} kPa, {s} % de estomas abiertos, viento de {v} m/s, área foliar {A} m². ¿Cuánta agua pierde la planta por hora?",
  "a1":"unos {W} mL de agua por hora (1 g de agua = 1 mL)",
  "q2":"En un potómetro la burbuja de aire avanza {d} cm en {t} minutos. Cada cm del tubo contiene {k} mL. ¿Cuál es la velocidad de absorción de agua?",
  "s2a":"Volumen absorbido = {d} × {k} = {V} mL",
  "a2":"{r} mL por minuto",
  "q3":"Una planta pierde {w0} mL por hora con el aire quieto. ¿Cuánto pierde, más o menos, con un viento de {v} m/s? (Usa × (1 + 0.3 v).)",
  "a3":"unos {w} mL por hora",
  "q4":"Un árbol de nim tiene {A} m² de hojas. Cada m² pierde {E} g de agua por hora durante {h} horas de sol. ¿Cuántos litros pierde en un día?",
  "a4":"unos {L} L de agua al día"
 },
 hi:{
  "sw.i.pot":"हवादार बालकनी में रखे गमले के पौधे की पत्तियों का क्षेत्रफल {A} m² (वर्ग मीटर) है।","sw.i.rice":"धान के पौधों के एक टुकड़े की पत्तियों का क्षेत्रफल {A} m² (वर्ग मीटर) है।","sw.i.cactus":"रेगिस्तान में नागफनी की पत्तियों का क्षेत्रफल {A} m² (वर्ग मीटर) है।","sw.i.noon":"दोपहर की तेज़ धूप में एक पौधे की पत्तियों का क्षेत्रफल {A} m² (वर्ग मीटर) है।","sw.i.any":"एक पौधे की पत्तियों का क्षेत्रफल {A} m² (वर्ग मीटर) है।","sw.air":"हवा: {T} °C, आर्द्रता {h} % (हवा में पहले से मौजूद पानी), पवन {w} m/s। पत्तियों के {s} % छिद्र खुले हैं।","sw.idea":"<b>वाष्पोत्सर्जन</b>: पत्तियों के नन्हे छिद्रों (<b>रंध्रों</b>) से पानी भाप बनकर निकलता है और जड़ों से और पानी ऊपर खींचता है, जैसे स्ट्रॉ से चूसना।","sw.full":"हवा पहले से पानी से भरी है (100 % आर्द्रता), इसलिए उसकी सुखाने की क्षमता 0 है: कोई पानी भाप नहीं बन सकता।","sw.dry":"गर्म, सूखी हवा ज़्यादा ज़ोर से खींचती है: यहाँ उसकी सुखाने की क्षमता {D} है (बड़ा = ज़्यादा सूखा)।","sw.loss":"हर घंटे प्रति m² हानि: 60 × {so} (खुले छिद्र) × {D} × {wb} (पवन का असर) = {E} g। {A} m² के लिए: {E} × {A} ≈ <b>{W} mL</b> प्रति घंटा (1 g पानी = 1 mL)।","sw.cactus":"नागफनी अपने लगभग सारे छिद्र बंद रखती है और उसकी बड़ी पत्तियाँ नहीं होतीं, इसलिए वह पानी बचाती है।","sw.tryOpen":"करके देखिए: आर्द्रता घटाइए या छिद्र खोलिए और जल वाष्प को ऊपर उठते देखिए।","sw.try":"करके देखिए: आर्द्रता का स्लाइडर 100 % तक बढ़ाइए और पानी की हानि को 0 होते देखिए।",
  "g1t1":"भोजन भी चलता है: पत्तियों में बनी शर्करा फ्लोएम से जड़ों, फलों और बढ़ते सिरों तक जाती है। यह स्थानांतरण ऊपर या नीचे हो सकता है और ऊर्जा लेता है; पानी और खनिज केवल ऊपर, ज़ाइलम में जाते हैं।","g1q":"ज़ाइलम या फ्लोएम? {x}","g1i.w":"जड़ों से पत्तियों तक चढ़ता पानी","g1i.s":"पत्ती से पकते आम तक जाती शर्करा","g1i.m":"मिट्टी से लिए गए खनिज","g1i.p":"बढ़ते आलू में जमा भोजन","g1s1":"ज़ाइलम पानी और खनिज केवल ऊपर ले जाता है","g1s2":"फ्लोएम भोजन (शर्करा) ज़रूरत की जगह ऊपर या नीचे ले जाता है","g1a.w":"ज़ाइलम","g1a.s":"फ्लोएम","g1a.m":"ज़ाइलम","g1a.p":"फ्लोएम",
  "name":"पौधों में वाष्पोत्सर्जन",
  "fsub":"प्रति घंटे जल हानि (mL) = पत्ती का क्षेत्रफल × खुले रंध्र × वायु की सुखाने की क्षमता D × पवन गुणक",
  "idea":"पत्तियों के छोटे छिद्रों (रंध्रों) से जल वाष्प बनकर उड़ता है; इससे जड़ों से जाइलम में जल का स्तंभ ऊपर खिंचता है। गर्म, शुष्क, तेज़ हवा वाला मौसम और खुले रंध्र इसे तेज़ करते हैं।",
  "p.T":"वायु का तापमान","p.h":"आर्द्रता","p.v":"पवन की चाल","p.s":"खुले रंध्र","p.A":"पत्ती का क्षेत्रफल",
  "ex.pot":"🪴 हवादार बालकनी में गमले का पौधा","ex.rice":"🌾 धान का खेत","ex.cactus":"🌵 रेगिस्तान में नागफनी","ex.noon":"🥵 दोपहर में झुकी पत्तियाँ",
  "v.D":"वायु की सुखाने की क्षमता (D)","v.E":"पत्ती के प्रति m² हानि","v.W":"जाइलम में ऊपर जाता जल","v.day":"दिन के 12 घंटों में",
  "t1":"{T} °C और {h} % आर्द्रता पर वायु की सुखाने की क्षमता D = {D} kPa है: गर्म और शुष्क वायु जल को तेज़ी से खींचती है।",
  "t2":"{s} % रंध्र खुले हैं और पवन {v} m/s है, तो पत्ती का हर m² प्रति घंटे {E} g जल खोता है: हर घंटे {W} mL जल जाइलम में ऊपर चढ़ता है।",
  "t3.pot":"पूछिए: हवादार बालकनी के गमले वाले पौधे को घर के अंदर रखे उसी पौधे से ज़्यादा बार पानी क्यों देना पड़ता है?",
  "t3.rice":"धान का खेत पत्तियों से और खेत में भरे पानी से भी जल खोता है; किसान सिंचाई की योजना में दोनों को जोड़ते हैं।",
  "t3.cactus":"नागफनी में पत्तियों की जगह काँटे और मोम जैसी परत होती है, और उसके रंध्र मुख्यतः रात में खुलते हैं, इसलिए वह बहुत कम जल खोती है।",
  "t3.noon":"दोपहर में जल जड़ों के सोखने से तेज़ी से निकल सकता है: कोशिकाओं का दाब घटता है और पत्तियाँ झुक जाती हैं। कई पौधे जल बचाने के लिए रंध्र कुछ बंद कर लेते हैं।",
  "t4":"वाष्प बनकर उड़ता हर जल अणु अपने पीछे वाले अणु को ऊपर खींचता है (संसंजन), इसलिए जड़ से पत्ती तक जल का अटूट स्तंभ चढ़ता है, जो खनिज भी ले जाता है और पत्ती को ठंडा रखता है।",
  "c.xylem":"जाइलम","c.stoma":"रंध्र (×400)","c.roots":"जड़ें जल सोखती हैं","c.vap":"जल वाष्प","c.wind":"पवन","c.guard":"द्वार कोशिकाएँ",
  "q1":"बोर्ड पर: D = {D} kPa, {s} % रंध्र खुले, पवन {v} m/s, पत्ती का क्षेत्रफल {A} m²। पौधा प्रति घंटे कितना जल खोता है?",
  "a1":"लगभग {W} mL जल प्रति घंटा (1 g जल = 1 mL)",
  "q2":"एक पोटोमीटर में हवा का बुलबुला {t} मिनट में {d} cm खिसकता है। नली का हर cm {k} mL जल रखता है। जल अवशोषण की दर क्या है?",
  "s2a":"सोखा गया आयतन = {d} × {k} = {V} mL",
  "a2":"{r} mL प्रति मिनट",
  "q3":"एक पौधा शांत वायु में प्रति घंटे {w0} mL जल खोता है। {v} m/s की पवन में वह लगभग कितना खोएगा? (× (1 + 0.3 v) लीजिए।)",
  "a3":"लगभग {w} mL प्रति घंटा",
  "q4":"एक नीम के पेड़ की पत्तियों का क्षेत्रफल {A} m² है। धूप के {h} घंटों तक हर m² प्रति घंटे {E} g जल खोता है। एक दिन में वह कितने लीटर जल खोता है?",
  "a4":"एक दिन में लगभग {L} L जल"
 },
 te:{
  "sw.i.pot":"గాలి వీచే బాల్కనీలోని కుండీ మొక్క ఆకుల వైశాల్యం {A} m² (చదరపు మీటర్లు).","sw.i.rice":"వరి మొక్కల ఒక మడి ఆకుల వైశాల్యం {A} m² (చదరపు మీటర్లు).","sw.i.cactus":"ఎడారిలోని బ్రహ్మజెముడు ఆకుల వైశాల్యం {A} m² (చదరపు మీటర్లు).","sw.i.noon":"మధ్యాహ్నపు ఎండలో ఉన్న ఒక మొక్క ఆకుల వైశాల్యం {A} m² (చదరపు మీటర్లు).","sw.i.any":"ఒక మొక్క ఆకుల వైశాల్యం {A} m² (చదరపు మీటర్లు).","sw.air":"గాలి: {T} °C, తేమ {h} % (గాలిలో ఇప్పటికే ఉన్న నీరు), గాలి వేగం {w} m/s. ఆకు రంధ్రాలలో {s} % తెరిచి ఉన్నాయి.","sw.idea":"<b>బాష్పోత్సేకం</b>: ఆకులలోని చిన్న రంధ్రాల (<b>పత్రరంధ్రాల</b>) ద్వారా నీరు ఆవిరై బయటకు పోతుంది, అది స్ట్రాతో పీల్చినట్టు వేర్ల నుంచి మరింత నీటిని పైకి లాగుతుంది.","sw.full":"గాలి ఇప్పటికే నీటితో నిండి ఉంది (100 % తేమ), కాబట్టి దాని ఆరబెట్టే శక్తి 0: నీరు ఏమాత్రం ఆవిరి కాదు.","sw.dry":"వెచ్చని, పొడి గాలి ఎక్కువగా లాగుతుంది: ఇక్కడ దాని ఆరబెట్టే శక్తి {D} (ఎక్కువ = మరింత పొడి).","sw.loss":"ప్రతి గంటకు ఒక్కో m² నష్టం: 60 × {so} (తెరిచిన రంధ్రాలు) × {D} × {wb} (గాలి ప్రభావం) = {E} g. {A} m² కి: {E} × {A} ≈ గంటకు <b>{W} mL</b> (1 g నీరు = 1 mL).","sw.cactus":"బ్రహ్మజెముడు దాదాపు అన్ని రంధ్రాలను మూసి ఉంచుతుంది, దానికి పెద్ద ఆకులు ఉండవు, కాబట్టి అది నీటిని పొదుపు చేస్తుంది.","sw.tryOpen":"ప్రయత్నించండి: తేమను తగ్గించండి లేదా రంధ్రాలను తెరవండి; నీటి ఆవిరి పైకి లేవడం చూడండి.","sw.try":"ప్రయత్నించండి: తేమ స్లైడర్‌ను 100 % వరకు పెంచి, నీటి నష్టం 0 కావడం చూడండి.",
  "g1t1":"ఆహారమూ కదులుతుంది: ఆకుల్లో తయారైన చక్కెర పోషకకణజాలం (ఫ్లోయెమ్) ద్వారా వేర్లు, పండ్లు, పెరిగే కొనలకు వెళుతుంది. ఈ స్థానాంతరణ పైకి లేదా కిందికి జరగవచ్చు, శక్తి వాడుతుంది; నీరు, ఖనిజాలు దారువు (జైలెమ్) ద్వారా పైకి మాత్రమే వెళతాయి.","g1q":"దారువా పోషకకణజాలమా? {x}","g1i.w":"వేర్ల నుంచి ఆకులకు ఎక్కే నీరు","g1i.s":"ఆకు నుంచి పండుతున్న మామిడికి వెళ్లే చక్కెర","g1i.m":"నేల నుంచి తీసుకున్న ఖనిజాలు","g1i.p":"పెరిగే బంగాళాదుంపలో నిల్వ అయ్యే ఆహారం","g1s1":"దారువు నీరు, ఖనిజాలను పైకి మాత్రమే తీసుకెళుతుంది","g1s2":"పోషకకణజాలం ఆహారాన్ని (చక్కెర) అవసరమైన చోటికి పైకి లేదా కిందికి తీసుకెళుతుంది","g1a.w":"దారువు","g1a.s":"పోషకకణజాలం","g1a.m":"దారువు","g1a.p":"పోషకకణజాలం",
  "name":"మొక్కలలో బాష్పోత్సేకం",
  "fsub":"గంటకు పోయే నీరు (mL) = ఆకు వైశాల్యం × తెరిచిన పత్రరంధ్రాలు × గాలి ఆరబెట్టే శక్తి D × గాలి వేగ గుణకం",
  "idea":"ఆకులలోని చిన్న రంధ్రాల (పత్రరంధ్రాల) ద్వారా నీరు ఆవిరై పోతుంది; ఇది వేర్ల నుండి దారువు ద్వారా నీటి స్తంభాన్ని పైకి లాగుతుంది. వేడి, పొడి, గాలి వీచే వాతావరణం, తెరిచిన పత్రరంధ్రాలు దీన్ని వేగవంతం చేస్తాయి.",
  "p.T":"గాలి ఉష్ణోగ్రత","p.h":"తేమ","p.v":"గాలి వేగం","p.s":"తెరిచిన పత్రరంధ్రాలు","p.A":"ఆకు వైశాల్యం",
  "ex.pot":"🪴 గాలి వీచే బాల్కనీలో కుండీ మొక్క","ex.rice":"🌾 వరి పొలం","ex.cactus":"🌵 ఎడారిలో బ్రహ్మజెముడు","ex.noon":"🥵 మధ్యాహ్నం వాలిన ఆకులు",
  "v.D":"గాలి ఆరబెట్టే శక్తి (D)","v.E":"ఆకు ప్రతి m² కి నష్టం","v.W":"దారువులో పైకి వెళ్ళే నీరు","v.day":"పగటి 12 గంటల్లో",
  "t1":"{T} °C, {h} % తేమ వద్ద గాలి ఆరబెట్టే శక్తి D = {D} kPa: వేడిగా, పొడిగా ఉన్న గాలి నీటిని వేగంగా లాగుతుంది.",
  "t2":"{s} % పత్రరంధ్రాలు తెరిచి, గాలి {v} m/s ఉంటే ప్రతి m² ఆకు గంటకు {E} g నీరు కోల్పోతుంది: ప్రతి గంటకు {W} mL నీరు దారువులో పైకి ఎక్కుతుంది.",
  "t3.pot":"అడగండి: గాలి వీచే బాల్కనీలోని కుండీ మొక్కకు, ఇంట్లోని అదే మొక్క కంటే తరచుగా నీరు ఎందుకు పోయాలి?",
  "t3.rice":"వరి పొలం ఆకుల ద్వారా, నిలిచిన నీటి ద్వారా కూడా నీరు కోల్పోతుంది; రైతులు నీటిపారుదల ప్రణాళికలో రెండింటినీ కలుపుతారు.",
  "t3.cactus":"బ్రహ్మజెముడుకు ఆకులకు బదులు ముళ్ళు, మైనపు పొర ఉంటాయి; దాని పత్రరంధ్రాలు ఎక్కువగా రాత్రే తెరుచుకుంటాయి, కాబట్టి అది చాలా తక్కువ నీరు కోల్పోతుంది.",
  "t3.noon":"మధ్యాహ్నం వేర్లు పీల్చే దానికంటే వేగంగా నీరు పోవచ్చు: కణాల ఒత్తిడి తగ్గి ఆకులు వాలిపోతాయి. చాలా మొక్కలు నీటిని దాచుకోవడానికి పత్రరంధ్రాలను కొంత మూసుకుంటాయి.",
  "t4":"ఆవిరయ్యే ప్రతి నీటి అణువు వెనుక ఉన్న అణువును పైకి లాగుతుంది (సంసంజనం), కాబట్టి వేరు నుండి ఆకు వరకు తెగని నీటి స్తంభం ఎక్కుతుంది; అది ఖనిజాలను మోసుకెళ్తుంది, ఆకును చల్లబరుస్తుంది.",
  "c.xylem":"దారువు","c.stoma":"పత్రరంధ్రం (×400)","c.roots":"వేర్లు నీరు పీల్చుకుంటాయి","c.vap":"నీటి ఆవిరి","c.wind":"గాలి","c.guard":"రక్షక కణాలు",
  "q1":"బోర్డుపై: D = {D} kPa, {s} % పత్రరంధ్రాలు తెరిచి ఉన్నాయి, గాలి {v} m/s, ఆకు వైశాల్యం {A} m². మొక్క గంటకు ఎంత నీరు కోల్పోతుంది?",
  "a1":"గంటకు సుమారు {W} mL నీరు (1 g నీరు = 1 mL)",
  "q2":"పొటోమీటర్‌లో గాలి బుడగ {t} నిమిషాల్లో {d} cm కదిలింది. గొట్టంలోని ప్రతి cm లో {k} mL పడుతుంది. నీటి శోషణ రేటు ఎంత?",
  "s2a":"పీల్చిన ఘనపరిమాణం = {d} × {k} = {V} mL",
  "a2":"నిమిషానికి {r} mL",
  "q3":"ఒక మొక్క నిశ్చల గాలిలో గంటకు {w0} mL నీరు కోల్పోతుంది. {v} m/s గాలిలో సుమారు ఎంత కోల్పోతుంది? (× (1 + 0.3 v) వాడండి.)",
  "a3":"గంటకు సుమారు {w} mL",
  "q4":"ఒక వేప చెట్టు ఆకుల వైశాల్యం {A} m². ఎండ ఉన్న {h} గంటలపాటు ప్రతి m² గంటకు {E} g నీరు కోల్పోతుంది. ఒక రోజులో అది ఎన్ని లీటర్లు కోల్పోతుంది?",
  "a4":"రోజుకు సుమారు {L} L నీరు"
 },
 ta:{
  "sw.i.pot":"காற்று வீசும் பால்கனியில் உள்ள தொட்டிச் செடியின் இலைப் பரப்பு {A} m² (சதுர மீட்டர்).","sw.i.rice":"நெல் பயிர்களின் ஒரு பாத்தியின் இலைப் பரப்பு {A} m² (சதுர மீட்டர்).","sw.i.cactus":"பாலைவனத்தில் உள்ள சப்பாத்திக்கள்ளியின் இலைப் பரப்பு {A} m² (சதுர மீட்டர்).","sw.i.noon":"நண்பகல் வெயிலில் உள்ள ஒரு செடியின் இலைப் பரப்பு {A} m² (சதுர மீட்டர்).","sw.i.any":"ஒரு செடியின் இலைப் பரப்பு {A} m² (சதுர மீட்டர்).","sw.air":"காற்று: {T} °C, ஈரப்பதம் {h} % (காற்றில் ஏற்கெனவே உள்ள நீர்), காற்றின் வேகம் {w} m/s. இலைத் துளைகளில் {s} % திறந்துள்ளன.","sw.idea":"<b>நீராவிப்போக்கு</b>: இலைகளின் சிறிய துளைகள் (<b>இலைத்துளைகள்</b>) வழியாக நீர் ஆவியாகி வெளியேறுகிறது; அது உறிஞ்சுகுழலால் உறிஞ்சுவது போல வேர்களிலிருந்து மேலும் நீரை மேலே இழுக்கிறது.","sw.full":"காற்று ஏற்கெனவே நீரால் நிறைந்துள்ளது (100 % ஈரப்பதம்), எனவே அதன் உலர்த்தும் திறன் 0: எந்த நீரும் ஆவியாகாது.","sw.dry":"வெப்பமான, உலர்ந்த காற்று அதிகமாக இழுக்கிறது: இங்கே அதன் உலர்த்தும் திறன் {D} (பெரியது = அதிக உலர்வு).","sw.loss":"ஒவ்வொரு மணி நேரமும் ஒரு m² க்கு இழப்பு: 60 × {so} (திறந்த துளைகள்) × {D} × {wb} (காற்றின் உந்துதல்) = {E} g. {A} m² பரப்புக்கு: {E} × {A} ≈ மணிக்கு <b>{W} mL</b> (1 g நீர் = 1 mL).","sw.cactus":"சப்பாத்திக்கள்ளி தன் துளைகளில் கிட்டத்தட்ட அனைத்தையும் மூடியே வைக்கிறது, அதற்குப் பெரிய இலைகள் இல்லை, எனவே அது நீரைச் சேமிக்கிறது.","sw.tryOpen":"முயன்று பாருங்கள்: ஈரப்பதத்தைக் குறையுங்கள் அல்லது துளைகளைத் திறங்கள்; நீராவி மேலே எழுவதைப் பாருங்கள்.","sw.try":"முயன்று பாருங்கள்: ஈரப்பத நகர்த்தியை 100 % வரை உயர்த்தி, நீர் இழப்பு 0 ஆவதைப் பாருங்கள்.",
  "g1t1":"உணவும் நகர்கிறது: இலைகளில் உருவான சர்க்கரை புளோயம் வழியாக வேர்கள், பழங்கள், வளரும் நுனிகளுக்குச் செல்கிறது. இந்த இடமாற்றம் மேலும் கீழும் நடக்கும், ஆற்றலைப் பயன்படுத்தும்; நீரும் தாதுக்களும் சைலம் வழியாக மேலே மட்டும் செல்கின்றன.","g1q":"சைலமா புளோயமா? {x}","g1i.w":"வேரிலிருந்து இலைக்கு ஏறும் நீர்","g1i.s":"இலையிலிருந்து பழுக்கும் மாம்பழத்துக்குச் செல்லும் சர்க்கரை","g1i.m":"மண்ணிலிருந்து எடுக்கும் தாதுக்கள்","g1i.p":"வளரும் உருளைக்கிழங்கில் சேமிக்கப்படும் உணவு","g1s1":"சைலம் நீரையும் தாதுக்களையும் மேலே மட்டும் கொண்டுசெல்கிறது","g1s2":"புளோயம் உணவை (சர்க்கரை) தேவையான இடத்துக்கு மேலோ கீழோ கொண்டுசெல்கிறது","g1a.w":"சைலம்","g1a.s":"புளோயம்","g1a.m":"சைலம்","g1a.p":"புளோயம்",
  "name":"தாவரங்களில் நீராவிப்போக்கு",
  "fsub":"மணிக்கு இழக்கும் நீர் (mL) = இலைப் பரப்பு × திறந்த இலைத்துளைகள் × காற்றின் உலர்த்தும் திறன் D × காற்றுக் காரணி",
  "idea":"இலைகளின் சிறு துளைகள் (இலைத்துளைகள்) வழியே நீர் ஆவியாகிறது; இது வேர்களிலிருந்து சைலம் வழியே நீர்த் தம்பத்தை மேலே இழுக்கிறது. வெப்பமான, உலர்ந்த, காற்று வீசும் சூழலும் திறந்த இலைத்துளைகளும் இதை விரைவாக்குகின்றன.",
  "p.T":"காற்றின் வெப்பநிலை","p.h":"ஈரப்பதம்","p.v":"காற்றின் வேகம்","p.s":"திறந்த இலைத்துளைகள்","p.A":"இலைப் பரப்பு",
  "ex.pot":"🪴 காற்று வீசும் பால்கனியில் தொட்டிச் செடி","ex.rice":"🌾 நெல் வயல்","ex.cactus":"🌵 பாலைவனத்தில் சப்பாத்திக்கள்ளி","ex.noon":"🥵 நண்பகலில் தொங்கும் இலைகள்",
  "v.D":"காற்றின் உலர்த்தும் திறன் (D)","v.E":"இலையின் ஒரு m² இழப்பு","v.W":"சைலத்தில் மேலேறும் நீர்","v.day":"பகலின் 12 மணி நேரத்தில்",
  "t1":"{T} °C, {h} % ஈரப்பதத்தில் காற்றின் உலர்த்தும் திறன் D = {D} kPa: வெப்பமான, உலர்ந்த காற்று நீரை விரைவாக இழுக்கிறது.",
  "t2":"{s} % இலைத்துளைகள் திறந்து, காற்று {v} m/s எனில் ஒவ்வொரு m² இலையும் மணிக்கு {E} g நீரை இழக்கிறது: ஒவ்வொரு மணி நேரமும் {W} mL நீர் சைலத்தில் மேலேறுகிறது.",
  "t3.pot":"கேளுங்கள்: காற்று வீசும் பால்கனியில் உள்ள தொட்டிச் செடிக்கு, வீட்டுக்குள் உள்ள அதே செடியைவிட அடிக்கடி ஏன் நீர் ஊற்ற வேண்டும்?",
  "t3.rice":"நெல் வயல் இலைகள் வழியாகவும் தேங்கிய நீர் வழியாகவும் நீரை இழக்கிறது; உழவர்கள் பாசனத் திட்டத்தில் இரண்டையும் சேர்க்கிறார்கள்.",
  "t3.cactus":"சப்பாத்திக்கள்ளிக்கு இலைகளுக்குப் பதில் முட்களும் மெழுகுப் படலமும் உள்ளன; அதன் இலைத்துளைகள் பெரும்பாலும் இரவில் திறக்கின்றன, எனவே அது மிகக் குறைந்த நீரையே இழக்கிறது.",
  "t3.noon":"நண்பகலில் வேர்கள் உறிஞ்சுவதைவிட வேகமாக நீர் வெளியேறலாம்: செல்களின் அழுத்தம் குறைந்து இலைகள் தொங்குகின்றன. பல தாவரங்கள் நீரைச் சேமிக்க இலைத்துளைகளைப் பகுதியாக மூடுகின்றன.",
  "t4":"ஆவியாகும் ஒவ்வொரு நீர் மூலக்கூறும் பின்னால் உள்ளதை மேலே இழுக்கிறது (ஒட்டுப்பண்பு), எனவே வேரிலிருந்து இலை வரை உடையாத நீர்த் தம்பம் ஏறுகிறது; அது கனிமங்களைக் கொண்டு செல்கிறது, இலையைக் குளிர்விக்கிறது.",
  "c.xylem":"சைலம்","c.stoma":"இலைத்துளை (×400)","c.roots":"வேர்கள் நீரை உறிஞ்சுகின்றன","c.vap":"நீராவி","c.wind":"காற்று","c.guard":"காப்புச் செல்கள்",
  "q1":"பலகையில்: D = {D} kPa, {s} % இலைத்துளைகள் திறந்துள்ளன, காற்று {v} m/s, இலைப் பரப்பு {A} m². செடி மணிக்கு எவ்வளவு நீரை இழக்கிறது?",
  "a1":"மணிக்குச் சுமார் {W} mL நீர் (1 g நீர் = 1 mL)",
  "q2":"ஒரு பொட்டோமீட்டரில் காற்றுக் குமிழ் {t} நிமிடத்தில் {d} cm நகர்கிறது. குழாயின் ஒவ்வொரு cm உம் {k} mL கொள்ளும். நீர் உறிஞ்சும் வீதம் என்ன?",
  "s2a":"உறிஞ்சிய கனஅளவு = {d} × {k} = {V} mL",
  "a2":"நிமிடத்துக்கு {r} mL",
  "q3":"ஒரு செடி அசையாத காற்றில் மணிக்கு {w0} mL நீரை இழக்கிறது. {v} m/s காற்றில் சுமார் எவ்வளவு இழக்கும்? (× (1 + 0.3 v) பயன்படுத்துக.)",
  "a3":"மணிக்குச் சுமார் {w} mL",
  "q4":"ஒரு வேப்ப மரத்தின் இலைப் பரப்பு {A} m². வெயில் உள்ள {h} மணி நேரம் ஒவ்வொரு m² உம் மணிக்கு {E} g நீரை இழக்கிறது. ஒரு நாளில் அது எத்தனை லிட்டர் இழக்கும்?",
  "a4":"ஒரு நாளில் சுமார் {L} L நீர்"
 },
 kn:{
  "sw.i.pot":"ಗಾಳಿ ಬೀಸುವ ಬಾಲ್ಕನಿಯಲ್ಲಿನ ಕುಂಡದ ಗಿಡದ ಎಲೆಗಳ ವಿಸ್ತೀರ್ಣ {A} m² (ಚದರ ಮೀಟರ್).","sw.i.rice":"ಭತ್ತದ ಗಿಡಗಳ ಒಂದು ಪಾತಿಯ ಎಲೆಗಳ ವಿಸ್ತೀರ್ಣ {A} m² (ಚದರ ಮೀಟರ್).","sw.i.cactus":"ಮರುಭೂಮಿಯಲ್ಲಿನ ಪಾಪಾಸುಕಳ್ಳಿಯ ಎಲೆಗಳ ವಿಸ್ತೀರ್ಣ {A} m² (ಚದರ ಮೀಟರ್).","sw.i.noon":"ಮಧ್ಯಾಹ್ನದ ಬಿಸಿಲಿನಲ್ಲಿರುವ ಒಂದು ಗಿಡದ ಎಲೆಗಳ ವಿಸ್ತೀರ್ಣ {A} m² (ಚದರ ಮೀಟರ್).","sw.i.any":"ಒಂದು ಗಿಡದ ಎಲೆಗಳ ವಿಸ್ತೀರ್ಣ {A} m² (ಚದರ ಮೀಟರ್).","sw.air":"ಗಾಳಿ: {T} °C, ಆರ್ದ್ರತೆ {h} % (ಗಾಳಿಯಲ್ಲಿ ಈಗಾಗಲೇ ಇರುವ ನೀರು), ಗಾಳಿಯ ವೇಗ {w} m/s. ಎಲೆಯ ರಂಧ್ರಗಳಲ್ಲಿ {s} % ತೆರೆದಿವೆ.","sw.idea":"<b>ಬಾಷ್ಪವಿಸರ್ಜನೆ</b>: ಎಲೆಗಳ ಪುಟ್ಟ ರಂಧ್ರಗಳ (<b>ಪತ್ರರಂಧ್ರಗಳ</b>) ಮೂಲಕ ನೀರು ಆವಿಯಾಗಿ ಹೊರಹೋಗುತ್ತದೆ; ಅದು ಸ್ಟ್ರಾದಿಂದ ಹೀರಿದಂತೆ ಬೇರುಗಳಿಂದ ಇನ್ನಷ್ಟು ನೀರನ್ನು ಮೇಲಕ್ಕೆ ಎಳೆಯುತ್ತದೆ.","sw.full":"ಗಾಳಿ ಈಗಾಗಲೇ ನೀರಿನಿಂದ ತುಂಬಿದೆ (100 % ಆರ್ದ್ರತೆ), ಆದ್ದರಿಂದ ಅದರ ಒಣಗಿಸುವ ಶಕ್ತಿ 0: ಯಾವ ನೀರೂ ಆವಿಯಾಗುವುದಿಲ್ಲ.","sw.dry":"ಬೆಚ್ಚಗಿನ, ಒಣ ಗಾಳಿ ಹೆಚ್ಚು ಬಲವಾಗಿ ಎಳೆಯುತ್ತದೆ: ಇಲ್ಲಿ ಅದರ ಒಣಗಿಸುವ ಶಕ್ತಿ {D} (ದೊಡ್ಡದು = ಹೆಚ್ಚು ಒಣ).","sw.loss":"ಪ್ರತಿ ಗಂಟೆಗೆ ಪ್ರತಿ m² ನಷ್ಟ: 60 × {so} (ತೆರೆದ ರಂಧ್ರಗಳು) × {D} × {wb} (ಗಾಳಿಯ ಪರಿಣಾಮ) = {E} g. {A} m² ವಿಸ್ತೀರ್ಣಕ್ಕೆ: {E} × {A} ≈ ಗಂಟೆಗೆ <b>{W} mL</b> (1 g ನೀರು = 1 mL).","sw.cactus":"ಪಾಪಾಸುಕಳ್ಳಿ ತನ್ನ ಬಹುತೇಕ ಎಲ್ಲ ರಂಧ್ರಗಳನ್ನು ಮುಚ್ಚಿಯೇ ಇಡುತ್ತದೆ, ಅದಕ್ಕೆ ದೊಡ್ಡ ಎಲೆಗಳಿಲ್ಲ, ಆದ್ದರಿಂದ ಅದು ನೀರನ್ನು ಉಳಿಸುತ್ತದೆ.","sw.tryOpen":"ಪ್ರಯತ್ನಿಸಿ: ಆರ್ದ್ರತೆ ಕಡಿಮೆ ಮಾಡಿ ಅಥವಾ ರಂಧ್ರಗಳನ್ನು ತೆರೆಯಿರಿ; ನೀರಿನ ಆವಿ ಮೇಲೇರುವುದನ್ನು ನೋಡಿ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಆರ್ದ್ರತೆಯ ಸ್ಲೈಡರ್ ಅನ್ನು 100 % ವರೆಗೆ ಹೆಚ್ಚಿಸಿ, ನೀರಿನ ನಷ್ಟ 0 ಆಗುವುದನ್ನು ನೋಡಿ.",
  "g1t1":"ಆಹಾರವೂ ಚಲಿಸುತ್ತದೆ: ಎಲೆಗಳಲ್ಲಿ ತಯಾರಾದ ಸಕ್ಕರೆ ಫ್ಲೋಯಮ್ ಮೂಲಕ ಬೇರು, ಹಣ್ಣು, ಬೆಳೆಯುವ ತುದಿಗಳಿಗೆ ಹೋಗುತ್ತದೆ. ಈ ಸ್ಥಾನಾಂತರ ಮೇಲೆ ಅಥವಾ ಕೆಳಗೆ ಆಗಬಹುದು, ಶಕ್ತಿ ಬಳಸುತ್ತದೆ; ನೀರು ಮತ್ತು ಖನಿಜಗಳು ಕ್ಸೈಲಮ್ ಮೂಲಕ ಮೇಲಕ್ಕೆ ಮಾತ್ರ ಹೋಗುತ್ತವೆ.","g1q":"ಕ್ಸೈಲಮ್ ಅಥವಾ ಫ್ಲೋಯಮ್? {x}","g1i.w":"ಬೇರಿನಿಂದ ಎಲೆಗೆ ಏರುವ ನೀರು","g1i.s":"ಎಲೆಯಿಂದ ಹಣ್ಣಾಗುತ್ತಿರುವ ಮಾವಿಗೆ ಹೋಗುವ ಸಕ್ಕರೆ","g1i.m":"ಮಣ್ಣಿನಿಂದ ಪಡೆದ ಖನಿಜಗಳು","g1i.p":"ಬೆಳೆಯುವ ಆಲೂಗಡ್ಡೆಯಲ್ಲಿ ಸಂಗ್ರಹವಾಗುವ ಆಹಾರ","g1s1":"ಕ್ಸೈಲಮ್ ನೀರು ಮತ್ತು ಖನಿಜಗಳನ್ನು ಮೇಲಕ್ಕೆ ಮಾತ್ರ ಒಯ್ಯುತ್ತದೆ","g1s2":"ಫ್ಲೋಯಮ್ ಆಹಾರವನ್ನು (ಸಕ್ಕರೆ) ಬೇಕಾದಲ್ಲಿಗೆ ಮೇಲೆ ಅಥವಾ ಕೆಳಗೆ ಒಯ್ಯುತ್ತದೆ","g1a.w":"ಕ್ಸೈಲಮ್","g1a.s":"ಫ್ಲೋಯಮ್","g1a.m":"ಕ್ಸೈಲಮ್","g1a.p":"ಫ್ಲೋಯಮ್",
  "name":"ಸಸ್ಯಗಳಲ್ಲಿ ಬಾಷ್ಪವಿಸರ್ಜನೆ",
  "fsub":"ಗಂಟೆಗೆ ಕಳೆದುಕೊಳ್ಳುವ ನೀರು (mL) = ಎಲೆಯ ವಿಸ್ತೀರ್ಣ × ತೆರೆದ ಪತ್ರರಂಧ್ರಗಳು × ಗಾಳಿಯ ಒಣಗಿಸುವ ಶಕ್ತಿ D × ಗಾಳಿಯ ಅಂಶ",
  "idea":"ಎಲೆಗಳ ಸಣ್ಣ ರಂಧ್ರಗಳ (ಪತ್ರರಂಧ್ರಗಳ) ಮೂಲಕ ನೀರು ಆವಿಯಾಗುತ್ತದೆ; ಇದು ಬೇರುಗಳಿಂದ ಕ್ಸೈಲಂ ಮೂಲಕ ನೀರಿನ ಕಂಬವನ್ನು ಮೇಲೆ ಎಳೆಯುತ್ತದೆ. ಬಿಸಿ, ಒಣ, ಗಾಳಿ ಬೀಸುವ ವಾತಾವರಣ ಮತ್ತು ತೆರೆದ ಪತ್ರರಂಧ್ರಗಳು ಇದನ್ನು ವೇಗಗೊಳಿಸುತ್ತವೆ.",
  "p.T":"ಗಾಳಿಯ ತಾಪಮಾನ","p.h":"ಆರ್ದ್ರತೆ","p.v":"ಗಾಳಿಯ ವೇಗ","p.s":"ತೆರೆದ ಪತ್ರರಂಧ್ರಗಳು","p.A":"ಎಲೆಯ ವಿಸ್ತೀರ್ಣ",
  "ex.pot":"🪴 ಗಾಳಿ ಬೀಸುವ ಬಾಲ್ಕನಿಯಲ್ಲಿ ಕುಂಡದ ಗಿಡ","ex.rice":"🌾 ಭತ್ತದ ಗದ್ದೆ","ex.cactus":"🌵 ಮರುಭೂಮಿಯಲ್ಲಿ ಪಾಪಾಸುಕಳ್ಳಿ","ex.noon":"🥵 ಮಧ್ಯಾಹ್ನ ಬಾಗಿದ ಎಲೆಗಳು",
  "v.D":"ಗಾಳಿಯ ಒಣಗಿಸುವ ಶಕ್ತಿ (D)","v.E":"ಎಲೆಯ ಪ್ರತಿ m² ನಷ್ಟ","v.W":"ಕ್ಸೈಲಂನಲ್ಲಿ ಮೇಲೇರುವ ನೀರು","v.day":"ಹಗಲಿನ 12 ಗಂಟೆಗಳಲ್ಲಿ",
  "t1":"{T} °C ಮತ್ತು {h} % ಆರ್ದ್ರತೆಯಲ್ಲಿ ಗಾಳಿಯ ಒಣಗಿಸುವ ಶಕ್ತಿ D = {D} kPa: ಬಿಸಿಯಾದ, ಒಣ ಗಾಳಿ ನೀರನ್ನು ವೇಗವಾಗಿ ಎಳೆಯುತ್ತದೆ.",
  "t2":"{s} % ಪತ್ರರಂಧ್ರಗಳು ತೆರೆದಿದ್ದು ಗಾಳಿ {v} m/s ಇದ್ದರೆ, ಎಲೆಯ ಪ್ರತಿ m² ಗಂಟೆಗೆ {E} g ನೀರು ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ: ಪ್ರತಿ ಗಂಟೆ {W} mL ನೀರು ಕ್ಸೈಲಂನಲ್ಲಿ ಮೇಲೇರುತ್ತದೆ.",
  "t3.pot":"ಕೇಳಿ: ಗಾಳಿ ಬೀಸುವ ಬಾಲ್ಕನಿಯ ಕುಂಡದ ಗಿಡಕ್ಕೆ ಮನೆಯೊಳಗಿನ ಅದೇ ಗಿಡಕ್ಕಿಂತ ಹೆಚ್ಚಾಗಿ ನೀರು ಏಕೆ ಬೇಕು?",
  "t3.rice":"ಭತ್ತದ ಗದ್ದೆ ಎಲೆಗಳಿಂದಲೂ ನಿಂತ ನೀರಿನಿಂದಲೂ ನೀರು ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ; ರೈತರು ನೀರಾವರಿ ಯೋಜನೆಯಲ್ಲಿ ಎರಡನ್ನೂ ಸೇರಿಸುತ್ತಾರೆ.",
  "t3.cactus":"ಪಾಪಾಸುಕಳ್ಳಿಗೆ ಎಲೆಗಳ ಬದಲು ಮುಳ್ಳುಗಳು ಮತ್ತು ಮೇಣದ ಪದರ ಇರುತ್ತವೆ; ಅದರ ಪತ್ರರಂಧ್ರಗಳು ಹೆಚ್ಚಾಗಿ ರಾತ್ರಿ ತೆರೆಯುತ್ತವೆ, ಆದ್ದರಿಂದ ಅದು ಬಹಳ ಕಡಿಮೆ ನೀರು ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ.",
  "t3.noon":"ಮಧ್ಯಾಹ್ನ ಬೇರುಗಳು ಹೀರುವುದಕ್ಕಿಂತ ವೇಗವಾಗಿ ನೀರು ಹೋಗಬಹುದು: ಕೋಶಗಳ ಒತ್ತಡ ಕಡಿಮೆಯಾಗಿ ಎಲೆಗಳು ಬಾಗುತ್ತವೆ. ಅನೇಕ ಸಸ್ಯಗಳು ನೀರು ಉಳಿಸಲು ಪತ್ರರಂಧ್ರಗಳನ್ನು ಭಾಗಶಃ ಮುಚ್ಚುತ್ತವೆ.",
  "t4":"ಆವಿಯಾಗುವ ಪ್ರತಿ ನೀರಿನ ಅಣು ತನ್ನ ಹಿಂದಿನ ಅಣುವನ್ನು ಮೇಲೆ ಎಳೆಯುತ್ತದೆ (ಸಂಸಕ್ತಿ), ಆದ್ದರಿಂದ ಬೇರಿನಿಂದ ಎಲೆಯವರೆಗೆ ಮುರಿಯದ ನೀರಿನ ಕಂಬ ಏರುತ್ತದೆ; ಅದು ಖನಿಜಗಳನ್ನು ಸಾಗಿಸುತ್ತದೆ ಮತ್ತು ಎಲೆಯನ್ನು ತಂಪಾಗಿಸುತ್ತದೆ.",
  "c.xylem":"ಕ್ಸೈಲಂ","c.stoma":"ಪತ್ರರಂಧ್ರ (×400)","c.roots":"ಬೇರುಗಳು ನೀರು ಹೀರುತ್ತವೆ","c.vap":"ನೀರಿನ ಆವಿ","c.wind":"ಗಾಳಿ","c.guard":"ಕಾವಲು ಕೋಶಗಳು",
  "q1":"ಫಲಕದಲ್ಲಿ: D = {D} kPa, {s} % ಪತ್ರರಂಧ್ರಗಳು ತೆರೆದಿವೆ, ಗಾಳಿ {v} m/s, ಎಲೆಯ ವಿಸ್ತೀರ್ಣ {A} m². ಗಿಡ ಗಂಟೆಗೆ ಎಷ್ಟು ನೀರು ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ?",
  "a1":"ಗಂಟೆಗೆ ಸುಮಾರು {W} mL ನೀರು (1 g ನೀರು = 1 mL)",
  "q2":"ಪೊಟೊಮೀಟರ್‌ನಲ್ಲಿ ಗಾಳಿಯ ಗುಳ್ಳೆ {t} ನಿಮಿಷಗಳಲ್ಲಿ {d} cm ಚಲಿಸುತ್ತದೆ. ಕೊಳವೆಯ ಪ್ರತಿ cm ನಲ್ಲಿ {k} mL ಹಿಡಿಯುತ್ತದೆ. ನೀರಿನ ಹೀರಿಕೆಯ ದರ ಎಷ್ಟು?",
  "s2a":"ಹೀರಿದ ಘನಫಲ = {d} × {k} = {V} mL",
  "a2":"ನಿಮಿಷಕ್ಕೆ {r} mL",
  "q3":"ಒಂದು ಗಿಡ ಸ್ಥಿರ ಗಾಳಿಯಲ್ಲಿ ಗಂಟೆಗೆ {w0} mL ನೀರು ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ. {v} m/s ಗಾಳಿಯಲ್ಲಿ ಸುಮಾರು ಎಷ್ಟು ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ? (× (1 + 0.3 v) ಬಳಸಿ.)",
  "a3":"ಗಂಟೆಗೆ ಸುಮಾರು {w} mL",
  "q4":"ಒಂದು ಬೇವಿನ ಮರದ ಎಲೆಗಳ ವಿಸ್ತೀರ್ಣ {A} m². ಬಿಸಿಲಿನ {h} ಗಂಟೆಗಳ ಕಾಲ ಪ್ರತಿ m² ಗಂಟೆಗೆ {E} g ನೀರು ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ. ಒಂದು ದಿನದಲ್ಲಿ ಅದು ಎಷ್ಟು ಲೀಟರ್ ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ?",
  "a4":"ದಿನಕ್ಕೆ ಸುಮಾರು {L} L ನೀರು"
 }
},
kw:{
  en:{law:["transpiration","transpire","stomata","xylem","potometer","evapotranspiration","guard cell"],
    ex:{pot:["balcony","windy","potted","flower pot"],rice:["rice field","paddy field","rice crop"],cactus:["cactus","desert","succulent"],noon:["noon","midday","afternoon sun"]},
    param:{T:["temperature"],h:["humidity"],v:["wind"],s:["stomata"],A:["area"]},
    tb:["transpir","stomata","stoma ","xylem","potometer","humidity","windy"],hum:["humid","rh "],sto:["stomata","stoma","open"]},
  es:{law:["transpiración","transpira","estoma","xilema","potómetro"],
    ex:{pot:["balcón","maceta"],rice:["arrozal","campo de arroz"],cactus:["cactus","desierto"],noon:["mediodía","hojas caídas"]},
    param:{T:["temperatura"],h:["humedad"],v:["viento"],s:["estomas"],A:["área"]},
    tb:["transpir","estoma","xilema","potómetro","humedad"],hum:["humedad"],sto:["estoma","abiert"]},
  hi:{law:["वाष्पोत्सर्जन","रंध्र","जाइलम","पोटोमीटर"],
    ex:{pot:["गमले","गमला","बालकनी"],rice:["धान"],cactus:["नागफनी","रेगिस्तान","कैक्टस"],noon:["दोपहर"]},
    param:{T:["तापमान"],h:["आर्द्रता","नमी"],v:["पवन"],s:["रंध्र"],A:["क्षेत्रफल"]},
    tb:["वाष्पोत्सर्जन","रंध्र","जाइलम","आर्द्रता"],hum:["आर्द्रता","नमी"],sto:["रंध्र","खुले"]},
  te:{law:["బాష్పోత్సేక","పత్రరంధ్ర","దారువు"],
    ex:{pot:["కుండీ","బాల్కనీ"],rice:["వరి"],cactus:["బ్రహ్మజెముడు","ఎడారి","కాక్టస్"],noon:["మధ్యాహ్నం"]},
    param:{T:["ఉష్ణోగ్రత"],h:["తేమ"],v:["గాలి"],s:["పత్రరంధ్ర"],A:["వైశాల్యం"]},
    tb:["బాష్పోత్సేక","పత్రరంధ్ర","దారువు","తేమ"],hum:["తేమ","ఆర్ద్రత"],sto:["పత్రరంధ్ర","తెరిచి"]},
  ta:{law:["நீராவிப்போக்கு","இலைத்துளை","சைலம்"],
    ex:{pot:["பால்கனி","தொட்டிச் செடி"],rice:["நெல்"],cactus:["சப்பாத்திக்கள்ளி","கள்ளி","பாலைவன"],noon:["நண்பகல்"]},
    param:{T:["வெப்பநிலை"],h:["ஈரப்பதம்"],v:["காற்று"],s:["இலைத்துளை"],A:["பரப்பு"]},
    tb:["நீராவிப்போக்கு","இலைத்துளை","சைலம்","ஈரப்பதம்"],hum:["ஈரப்பதம்"],sto:["இலைத்துளை","திறந்த"]},
  kn:{law:["ಬಾಷ್ಪವಿಸರ್ಜನೆ","ಪತ್ರರಂಧ್ರ","ಕ್ಸೈಲಂ"],
    ex:{pot:["ಕುಂಡ","ಬಾಲ್ಕನಿ"],rice:["ಭತ್ತ"],cactus:["ಪಾಪಾಸುಕಳ್ಳಿ","ಮರುಭೂಮಿ","ಕಳ್ಳಿ"],noon:["ಮಧ್ಯಾಹ್ನ"]},
    param:{T:["ತಾಪಮಾನ"],h:["ಆರ್ದ್ರತೆ","ತೇವಾಂಶ"],v:["ಗಾಳಿ"],s:["ಪತ್ರರಂಧ್ರ"],A:["ವಿಸ್ತೀರ್ಣ"]},
    tb:["ಬಾಷ್ಪವಿಸರ್ಜನೆ","ಪತ್ರರಂಧ್ರ","ಕ್ಸೈಲಂ","ಆರ್ದ್ರತೆ"],hum:["ಆರ್ದ್ರತೆ","ತೇವಾಂಶ"],sto:["ಪತ್ರರಂಧ್ರ","ತೆರೆದ"]}
}
});
})(window.TB);
