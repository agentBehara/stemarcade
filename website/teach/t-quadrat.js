// Sampling with Quadrats — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick}=TB;
const ID='quadrat', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
// Count the organisms in k quadrats of area a = q², take the mean n̄, then N ≈ (n̄ ÷ a) × A for the whole area A.
// The counts are fixed "random" draws around the true mean D·a (Z = fixed spread), so the estimate misses the true D·A by a little,
// and by less when more quadrats are used.
const Z=[0.3,-1.1,0.8,-0.2,1.5,-0.7,0.1,-1.4,0.6,0.9,-0.4,-0.9,1.2,0.2,-0.6,0.5,-1.3,0.7,-0.1,0];
const H=i=>{ const s=Math.sin(i*127.1+311.7)*43758.5453; return s-Math.floor(s); };
const CELL=[7,12,1,18,9,4,15,10,2,17,13,5,19,0,11,6,16,3,14,8];   // order the quadrats land in the 5 × 4 grid
TB.topic({
id:ID, subj:'bio', ord:26, short:'N ≈ (n̄ ÷ a) × A',
hint:[],
route:[{kw:'quad',s:8}],   // quadrat / sampling words: estimating a population, not area, statistics or population growth
formula:'N ≈ (n̄ ÷ a) × A',
params:{ A:{l:'p.A',u:'m²',min:50,max:20000,step:50}, q:{l:'p.q',u:'m',min:0.25,max:2,step:0.25}, k:{l:'p.k',u:'',min:1,max:20,step:1}, D:{l:'p.D',u:'',min:0.5,max:40,step:0.5} },
examples:[
  {id:'weeds',set:{A:2000,q:1,k:10,D:6}},
  {id:'daisies',set:{A:500,q:0.5,k:8,D:12}},
  {id:'shells',set:{A:1000,q:1,k:6,D:3}},
  {id:'pests',set:{A:5000,q:0.5,k:12,D:20}}
],
calc(p){ const a=p.q*p.q, m=p.D*a, k=Math.round(p.k), cs=[]; let S=0;
  for(let i=0;i<k;i++){ const c=Math.max(0,Math.round(m+Math.sqrt(m)*Z[i])); cs.push(c); S+=c; }
  const mean=S/k, d=mean/a, E=d*p.A, T=p.D*p.A; return {a,m,k,cs,S,mean,d,E,T,err:(E-T)/T*100}; },
vals(p,r,ex){ const u=tx('u.'+ex.id);
  return [[tx('p.A'),fmt(p.A)+' m²'],[tx('v.a'),fmt(p.q)+' m × '+fmt(p.q)+' m = '+fmt(r.a,4)+' m²'],[tx('p.k'),fmt(r.k)],[tx('v.cs'),r.cs.join(', ')],
    [tx('v.mean'),fmt(r.mean,2)+' '+u],[tx('v.d'),fmt(r.d,2)+' '+tx('u.pm2')],[tx('v.E'),fmt(r.E,0)+' '+u],[tx('v.T'),fmt(r.T,0)+' '+u],[tx('v.err'),(r.err>0?'+':r.err<0?'−':'')+fmt(Math.abs(r.err),1)+' %']]; },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const u=tx('u.'+ex.id), out=[], k=r.k, S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and the board's words are filled in with {placeholders}.
  const v={u,k,A:fmt(p.A),q:fmt(p.q),a:fmt(r.a,4),cs:r.cs.join(', '),S:fmt(r.S),mean:fmt(r.mean,2),d:fmt(r.d,2),E:fmt(r.E,0),T:fmt(r.T,0),e:fmt(Math.abs(r.err),1)};
  out.push(S('q.'+(['weeds','daisies','shells','pests'].includes(ex.id)?ex.id:'any'),v));
  out.push(S('idea'));
  out.push(S(k===1?'used1':'used',v));
  out.push(S(Math.abs(r.err)<0.05?'spot':r.err>0?'high':'low',v));
  out.push(S(k<20?'try':'try1'));
  return out; },
talk(p,r,ex){ const u=tx('u.'+ex.id);
  return [tx('t1',{k:fmt(r.k),q:fmt(p.q),a:fmt(r.a,4),m:fmt(r.mean,2),u}),tx('t2',{m:fmt(r.mean,2),a:fmt(r.a,4),d:fmt(r.d,2),A:fmt(p.A),E:fmt(r.E,0),T:fmt(r.T,0),e:fmt(Math.abs(r.err),1),u}),tx('t3.'+ex.id),tx('t4')]; },
draw(c,W,H0,p,r,t,ex){
  const id=ex.id, fin=t>=999, shown=fin?r.k:clamp(Math.floor((t%8)/6*r.k)+1,1,r.k);
  sky(c,W,H0);
  // the area being sampled: school field (weeds), park lawn (daisies), beach (shells), farm (crop pests)
  const fx=20, fy=60, fw=580, fh=460;
  c.save(); rr(c,fx,fy,fw,fh,14); c.clip();
  c.fillStyle={weeds:'#7cb342',daisies:'#9ccc65',shells:'#f0d9a0',pests:'#8d6e63'}[id]; c.fillRect(fx,fy,fw,fh);
  if(id==='shells'){ c.fillStyle='#4fc3f7'; c.beginPath(); c.moveTo(fx,fy); for(let x=0;x<=fw;x+=20) c.lineTo(fx+x,fy+40+Math.sin(x*0.05+t*1.5)*8); c.lineTo(fx+fw,fy); c.fill(); }
  else if(id==='pests'){ c.strokeStyle='#558b2f'; c.lineWidth=6; for(let y=fy+30;y<fy+fh;y+=46){ c.beginPath(); c.moveTo(fx,y); c.lineTo(fx+fw,y); c.stroke(); } }
  else if(id==='daisies'){ c.strokeStyle='#e0cda8'; c.lineWidth=26; c.beginPath(); c.moveTo(fx,fy+fh-60); c.quadraticCurveTo(fx+fw/2,fy+fh-200,fx+fw,fy+fh-90); c.stroke(); }
  else { c.strokeStyle='rgba(255,255,255,0.55)'; c.lineWidth=3; c.strokeRect(fx+60,fy+60,fw-120,fh-120); }
  const org=(x,y,s,i)=>{
    if(id==='weeds'){ c.strokeStyle='#33691e'; c.lineWidth=2; c.beginPath(); for(let j=-1;j<=1;j++){ c.moveTo(x,y); c.lineTo(x+j*4*s,y-8*s); } c.stroke(); }
    else if(id==='daisies'){ c.fillStyle='#fff'; for(let j=0;j<5;j++){ c.beginPath(); c.arc(x+Math.cos(j*1.26)*3.5*s,y+Math.sin(j*1.26)*3.5*s,2.6*s,0,7); c.fill(); } c.fillStyle='#fbc02d'; c.beginPath(); c.arc(x,y,2*s,0,7); c.fill(); }
    else if(id==='shells'){ c.fillStyle='#fff3e0'; c.strokeStyle='#a1887f'; c.lineWidth=1; c.beginPath(); c.arc(x,y,4.5*s,Math.PI,0); c.closePath(); c.fill(); c.stroke(); }
    else { const w=fin?0:Math.sin(t*3+i)*1.5; c.fillStyle='#d32f2f'; c.beginPath(); c.arc(x+w,y,3.5*s,0,7); c.fill(); c.fillStyle='#212121'; c.beginPath(); c.arc(x+w+2.5*s,y,1.6*s,0,7); c.fill(); } };
  const nb=clamp(Math.round(p.D*10),5,300); for(let i=0;i<nb;i++) org(fx+10+H(i)*(fw-20),fy+(id==='shells'?60:10)+H(i+700)*(fh-(id==='shells'?70:20)),1,i);
  c.restore();
  // the quadrats: square size follows q; each shows its own count (drawn inside, up to 25)
  const s=clamp(p.q*36,16,72);
  for(let j=0;j<shown;j++){ const cell=CELL[j], col=cell%5, row=Math.floor(cell/5), x=fx+18+col*112+H(j+40)*(100-s), y=Math.min(fy+fh-s-6,fy+(id==='shells'?80:30)+row*(id==='shells'?102:112)+H(j+90)*(70-s*0.6));
    const last=j===shown-1&&!fin, pul=last?0.5+0.5*Math.sin(t*6):0;
    c.fillStyle='rgba(255,255,255,'+(0.35+0.25*pul)+')'; c.fillRect(x,y,s,s); c.strokeStyle=last?THEME.gold:'#fff'; c.lineWidth=3; c.strokeRect(x,y,s,s);
    const cc=Math.min(r.cs[j],25); for(let i=0;i<cc;i++) org(x+4+H(j*31+i)*(s-8),y+6+H(j*57+i+3)*(s-10),0.8,i);
    label(c,String(r.cs[j]),x+s/2,Math.max(fy+12,y-12),THEME.ink,13); }
  label(c,tx('c.ex.'+id),fx+fw/2,32,THEME.ink,16);
  // right: readout, then estimate vs true number
  readout(c,['N ≈ (n̄ ÷ a) × A',tx('c.mean',{m:fmt(r.mean,2)}),tx('c.d',{d:fmt(r.d,2)})],620,12);
  const bx=615, by=150, bw=335, bh=380, base=by+bh-52, top=by+70, mx=Math.max(r.E,r.T,1);
  c.fillStyle=THEME.panel; rr(c,bx,by,bw,bh,12); c.fill();
  c.fillStyle=THEME.ink; c.font='800 14px '+CF; c.textAlign='center'; c.fillText(tx('c.title',{k:fmt(shown)}),bx+bw/2,by+24,bw-20);
  c.fillStyle=Math.abs(r.err)<=10?THEME.good:THEME.fric; c.fillText(tx('c.err',{e:fmt(Math.abs(r.err),1)}),bx+bw/2,by+46,bw-20);
  [[r.E,THEME.vel,'c.est',bx+45],[r.T,THEME.good,'c.true',bx+200]].forEach(([v,cl,k,xx])=>{ const h=Math.max(2,(base-top)*v/mx);
    c.fillStyle=cl; rr(c,xx,base-h,90,h,6); c.fill(); c.fillStyle=THEME.ink; c.font='800 15px '+CF; c.textAlign='center'; c.fillText(fmt(v,0),xx+45,base-h-10,140);
    c.fillStyle=THEME.muted; c.font='700 13px '+CF; c.fillText(tx(k),xx+45,base+22,150); });
},
problems(p,r,ex){
  const u=tx('u.'+ex.id), list=r.k<=10?r.cs.join(' + '):r.cs.slice(0,8).join(' + ')+' + …';
  const cur={from:true,q:tx('q1',{k:fmt(r.k),q:fmt(p.q),A:fmt(p.A),c:r.cs.join(', '),u}),
    steps:[`n̄ = (${list}) ÷ ${r.k} = ${r.S} ÷ ${r.k} = ${fmt(r.mean,2)}`,tx('s1b',{m:fmt(r.mean,2),a:fmt(r.a,4),d:fmt(r.d,2)}),`N ≈ ${fmt(r.d,2)} × ${fmt(p.A)} = ${fmt(r.E,0)}`],ans:tx('a1',{E:fmt(r.E,0),u})};
  const L2=pick([[3,5,2,4,6],[1,0,2,3,4],[7,5,6,4,8],[2,2,3,1,2]]), A2=pick([500,1000,2000]), S2=L2.reduce((a,b)=>a+b,0), m2=S2/5;
  const q2={q:tx('q2',{c:L2.join(', '),A:A2}),steps:[`n̄ = ${S2} ÷ 5 = ${fmt(m2,2)}`,tx('s1b',{m:fmt(m2,2),a:1,d:fmt(m2,2)}),`N ≈ ${fmt(m2,2)} × ${A2} = ${fmt(m2*A2,0)}`],ans:tx('a2',{E:fmt(m2*A2,0)})};
  const m3=pick([2,3,5]), A3=pick([200,400,800]), d3=m3/0.25;
  const q3={q:tx('q3',{m:m3,A:A3}),steps:['a = 0.5 × 0.5 = 0.25 m²',tx('s1b',{m:m3,a:0.25,d:fmt(d3)}),`N ≈ ${fmt(d3)} × ${A3} = ${fmt(d3*A3,0)}`],ans:tx('a3',{E:fmt(d3*A3,0)})};
  const T4=pick([400,500,800,1000]), f4=pick([-0.2,-0.1,0.05,0.1,0.25]), E4=Math.round(T4*(1+f4));
  const q4={q:tx('q4',{E:E4,T:T4}),steps:[`|${E4} − ${T4}| = ${Math.abs(E4-T4)}`,`${Math.abs(E4-T4)} ÷ ${T4} × 100 = ${fmt(Math.abs(f4)*100,1)} %`],ans:tx('a4',{e:fmt(Math.abs(f4)*100,1),w:tx(f4>0?'w.over':'w.under')})};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){
  const low=x.raw.toLowerCase(), K=x.KW, aft=n=>low.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim();
  const st=(a,l)=>(l||[]).find(w=>a.startsWith(w));
  nums.forEach(n=>{ const a=aft(n);
    if(st(a,K.perw)){ setP('D',n.v); n.kind='used'; return; }
    const ar=st(a,K.areaw); if(ar){ if(st(a.slice(ar.length).replace(/^[\s‌‍]*(మీటర్లు|మీటర్|మీటరు|मीटर|மீட்டர்|ಮೀಟರ್)?/,''),K.persuf)) setP('D',n.v); else setP('A',n.v); n.kind='used'; return; }
    if(st(a,K.hectw)){ setP('A',n.v*10000); n.kind='used'; return; }
    if(n.kind==='length'){ setP('q',n.v*n.f); n.kind='used'; return; }
    if(n.kind) return;
    if(st(a,K.cmw)){ setP('q',n.v/100); n.kind='used'; return; }
    if(st(a,K.quadw)){ setP('k',n.v); n.kind='used'; } }); },
tests:[
  ["en","quadrat sampling: weeds on a school field of 2000 m², 10 quadrats of 1 m","weeds",{"A":2000,"k":10,"q":1}],
  ["en","daisies in a park lawn of 500 m²: 8 quadrats, 50 cm quadrat, estimate the population","daisies",{"A":500,"k":8,"q":0.5}],
  ["en","seashells on a beach of 1000 m² sampled with 6 quadrats of 1 m, about 3 per m²","shells",{"A":1000,"k":6,"q":1,"D":3}],
  ["en","crop pests (aphids) on a farm of 5000 m²: 12 quadrats of 0.5 m","pests",{"A":5000,"k":12,"q":0.5}],
  ["es","muestreo con cuadrantes: conchas en una playa de 1000 m², 6 cuadrantes de 1 m","shells",{"A":1000,"k":6,"q":1}],
  ["hi","क्वाड्रेट विधि: स्कूल के मैदान में खरपतवार, 2000 वर्ग मीटर, 10 क्वाड्रेट, 1 मीटर","weeds",{"A":2000,"k":10,"q":1}],
  ["te","క్వాడ్రాట్ పద్ధతి: పొలంలో పంట పురుగులు, 5000 చదరపు మీటర్లు, 12 క్వాడ్రాట్లు, 0.5 మీటర్","pests",{"A":5000,"k":12,"q":0.5}],
  ["ta","குவாட்ரட் முறை: பூங்காவில் டெய்சி பூக்கள், 500 சதுர மீட்டர், 8 குவாட்ரட்கள்","daisies",{"A":500,"k":8}],
  ["kn","ಕ್ವಾಡ್ರಾಟ್ ವಿಧಾನ: ಕಡಲತೀರದಲ್ಲಿ ಚಿಪ್ಪುಗಳು, 1000 ಚದರ ಮೀಟರ್, 6 ಕ್ವಾಡ್ರಾಟ್","shells",{"A":1000,"k":6}]
],
i18n:{
 en:{
  "sw.q.weeds":"How many {u} are there on a school field? The whole area is {A} m² (square metres).","sw.q.daisies":"How many {u} are there in a park lawn? The whole area is {A} m² (square metres).","sw.q.shells":"How many {u} are there on a beach? The whole area is {A} m² (square metres).","sw.q.pests":"How many {u} are there on a farm field? The whole area is {A} m² (square metres).","sw.q.any":"How many {u} are there here? The whole area is {A} m² (square metres).","sw.idea":"Counting every one takes far too long. So we drop a few square frames called <b>quadrats</b> at random, count what is inside, and scale up. A small part that stands for the whole is a <b>sample</b>.","sw.used1":"We used one frame {q} m × {q} m = {a} m². Counts: {cs}. Mean (average) = <b>{mean}</b> per frame.","sw.used":"We used {k} frames, each {q} m × {q} m = {a} m². Counts: {cs}. Mean (average): {S} ÷ {k} = <b>{mean}</b> per frame.","sw.spot":"Per m²: {mean} ÷ {a} = {d}. Whole area: {d} × {A} ≈ <b>{E} {u}</b>. The true number is {T}, so our guess is spot on.","sw.high":"Per m²: {mean} ÷ {a} = {d}. Whole area: {d} × {A} ≈ <b>{E} {u}</b>. The true number is {T}, so our guess is {e} % too high.","sw.low":"Per m²: {mean} ÷ {a} = {d}. Whole area: {d} × {A} ≈ <b>{E} {u}</b>. The true number is {T}, so our guess is {e} % too low.","sw.try":"Try it: raise the number of quadrats and watch the error usually shrink: bigger samples give better guesses.","sw.try1":"Try it: drop to 1 quadrat and see how far off a tiny sample can be.",
  "name":"Sampling with Quadrats",
  "fsub":"n̄ = mean count per quadrat, a = area of one quadrat, A = whole area, N = estimated number",
  "idea":"We cannot count every plant or animal in a big area. Instead we count them inside a few square frames (quadrats) placed at random, find the mean per quadrat, and scale up to the whole area.",
  "p.A":"whole area A","p.q":"quadrat side q","p.k":"number of quadrats k","p.D":"true density (per m²)",
  "ex.weeds":"🌱 Weeds on a school field","ex.daisies":"🌼 Daisies in a park","ex.shells":"🐚 Shells on a beach","ex.pests":"🐞 Crop pests on a farm",
  "u.weeds":"weeds","u.daisies":"daisies","u.shells":"shells","u.pests":"pests","u.pm2":"per m²",
  "v.a":"area of one quadrat a","v.cs":"counts","v.mean":"mean per quadrat n̄","v.d":"estimated density","v.E":"estimated number N","v.T":"true number (hidden)","v.err":"error",
  "w.over":"too high","w.under":"too low",
  "c.ex.weeds":"school field","c.ex.daisies":"park lawn","c.ex.shells":"beach","c.ex.pests":"crop field",
  "c.mean":"n̄ = {m}","c.d":"density ≈ {d} per m²","c.title":"after {k} quadrats","c.err":"error {e} %","c.est":"estimate","c.true":"true number",
  "t1":"{k} quadrats of {q} m × {q} m (a = {a} m²) give a mean of {m} {u} per quadrat.",
  "t2":"Density ≈ {m} ÷ {a} = {d} per m², so N ≈ {d} × {A} = {E} {u}. The true number here is {T}, so the error is {e} %.",
  "t3.weeds":"Students drop quadrats at random on the school field and count the weeds inside. Count a plant only if more than half of it is inside the frame.",
  "t3.daisies":"Daisies grow in patches, so a few quadrats can land on a patch or miss it. Where plants are clumped, use more quadrats.",
  "t3.shells":"On a beach, quadrats placed along a line from the sea to the dunes (a transect) show how numbers change with distance from the water.",
  "t3.pests":"Farmers sample a few patches to estimate pest numbers before deciding whether to act, instead of counting the whole field.",
  "t4":"Ask: why must quadrats be placed at random, not where the plants look thickest? Try 1 quadrat and then 20: which estimate is closer?",
  "q1":"On the board: {k} quadrats of {q} m × {q} m on an area of {A} m². The counts were {c}. Estimate the number of {u}.",
  "s1b":"density = {m} ÷ {a} = {d} per m²",
  "a1":"about {E} {u}",
  "q2":"Five 1 m² quadrats on a school field of {A} m² held {c} weeds. Estimate the number of weeds on the field.",
  "a2":"about {E} weeds",
  "q3":"Quadrats 0.5 m × 0.5 m in a park lawn of {A} m² held a mean of {m} daisies each. Estimate the number of daisies.",
  "a3":"about {E} daisies",
  "q4":"A class estimated {E} snails in a garden; a careful full count found {T}. What is the percentage error?",
  "a4":"{e} % ({w})"
 },
 es:{
  "sw.q.weeds":"¿Cuántas {u} hay en el campo de la escuela? El área total es de {A} m² (metros cuadrados).","sw.q.daisies":"¿Cuántas {u} hay en el césped de un parque? El área total es de {A} m² (metros cuadrados).","sw.q.shells":"¿Cuántas {u} hay en una playa? El área total es de {A} m² (metros cuadrados).","sw.q.pests":"¿Cuántas {u} hay en un campo de cultivo? El área total es de {A} m² (metros cuadrados).","sw.q.any":"¿Cuántos {u} hay aquí? El área total es de {A} m² (metros cuadrados).","sw.idea":"Contarlos uno por uno lleva demasiado tiempo. Así que dejamos caer al azar unos marcos cuadrados llamados <b>cuadrantes</b>, contamos lo que hay dentro y lo ampliamos. Una parte pequeña que representa al todo es una <b>muestra</b>.","sw.used1":"Usamos un marco de {q} m × {q} m = {a} m². Conteos: {cs}. Media (promedio) = <b>{mean}</b> por marco.","sw.used":"Usamos {k} marcos, cada uno de {q} m × {q} m = {a} m². Conteos: {cs}. Media (promedio): {S} ÷ {k} = <b>{mean}</b> por marco.","sw.spot":"Por m²: {mean} ÷ {a} = {d}. Toda el área: {d} × {A} ≈ <b>{E} {u}</b>. El número real es {T}, así que nuestra estimación es exacta.","sw.high":"Por m²: {mean} ÷ {a} = {d}. Toda el área: {d} × {A} ≈ <b>{E} {u}</b>. El número real es {T}, así que nuestra estimación queda un {e} % por encima.","sw.low":"Por m²: {mean} ÷ {a} = {d}. Toda el área: {d} × {A} ≈ <b>{E} {u}</b>. El número real es {T}, así que nuestra estimación queda un {e} % por debajo.","sw.try":"Pruébalo: sube el número de cuadrantes y mira cómo el error suele bajar: las muestras más grandes dan mejores estimaciones.","sw.try1":"Pruébalo: baja a 1 cuadrante y mira cuánto puede fallar una muestra muy pequeña.",
  "name":"Muestreo con cuadrantes",
  "fsub":"n̄ = media por cuadrante, a = área de un cuadrante, A = área total, N = número estimado",
  "idea":"No podemos contar cada planta o animal de una zona grande. En su lugar los contamos dentro de unos marcos cuadrados (cuadrantes) puestos al azar, hallamos la media por cuadrante y la ampliamos a toda la zona.",
  "p.A":"área total A","p.q":"lado del cuadrante q","p.k":"número de cuadrantes k","p.D":"densidad real (por m²)",
  "ex.weeds":"🌱 Malas hierbas en el campo escolar","ex.daisies":"🌼 Margaritas en un parque","ex.shells":"🐚 Conchas en una playa","ex.pests":"🐞 Plagas en un cultivo",
  "u.weeds":"malas hierbas","u.daisies":"margaritas","u.shells":"conchas","u.pests":"plagas","u.pm2":"por m²",
  "v.a":"área de un cuadrante a","v.cs":"conteos","v.mean":"media por cuadrante n̄","v.d":"densidad estimada","v.E":"número estimado N","v.T":"número real (oculto)","v.err":"error",
  "w.over":"por encima","w.under":"por debajo",
  "c.ex.weeds":"campo escolar","c.ex.daisies":"césped del parque","c.ex.shells":"playa","c.ex.pests":"campo de cultivo",
  "c.mean":"n̄ = {m}","c.d":"densidad ≈ {d} por m²","c.title":"tras {k} cuadrantes","c.err":"error {e} %","c.est":"estimación","c.true":"número real",
  "t1":"{k} cuadrantes de {q} m × {q} m (a = {a} m²) dan una media de {m} {u} por cuadrante.",
  "t2":"Densidad ≈ {m} ÷ {a} = {d} por m², así que N ≈ {d} × {A} = {E} {u}. El número real aquí es {T}, así que el error es del {e} %.",
  "t3.weeds":"Los alumnos lanzan cuadrantes al azar en el campo escolar y cuentan las malas hierbas de dentro. Cuenta una planta solo si más de la mitad está dentro del marco.",
  "t3.daisies":"Las margaritas crecen en manchas, así que unos pocos cuadrantes pueden caer en una mancha o no tocarla. Donde las plantas se agrupan, usa más cuadrantes.",
  "t3.shells":"En una playa, los cuadrantes puestos en una línea desde el mar hasta las dunas (un transecto) muestran cómo cambia el número con la distancia al agua.",
  "t3.pests":"Los agricultores muestrean unas pocas zonas para estimar las plagas antes de decidir si actuar, en vez de contar todo el campo.",
  "t4":"Pregunta: ¿por qué hay que poner los cuadrantes al azar y no donde las plantas parecen más densas? Prueba 1 cuadrante y luego 20: ¿qué estimación se acerca más?",
  "q1":"En la pizarra: {k} cuadrantes de {q} m × {q} m en una zona de {A} m². Los conteos fueron {c}. Estima el número de {u}.",
  "s1b":"densidad = {m} ÷ {a} = {d} por m²",
  "a1":"unas {E} {u}",
  "q2":"Cinco cuadrantes de 1 m² en un campo escolar de {A} m² tenían {c} malas hierbas. Estima el número de malas hierbas del campo.",
  "a2":"unas {E} malas hierbas",
  "q3":"Cuadrantes de 0,5 m × 0,5 m en un césped de {A} m² tenían una media de {m} margaritas cada uno. Estima el número de margaritas.",
  "a3":"unas {E} margaritas",
  "q4":"Una clase estimó {E} caracoles en un jardín; un conteo completo halló {T}. ¿Cuál es el error porcentual?",
  "a4":"{e} % ({w})"
 },
 hi:{
  "sw.q.weeds":"स्कूल के मैदान में कितने {u} हैं? पूरा क्षेत्रफल {A} m² (वर्ग मीटर) है।","sw.q.daisies":"पार्क के लॉन में कितने {u} फूल हैं? पूरा क्षेत्रफल {A} m² (वर्ग मीटर) है।","sw.q.shells":"समुद्र तट पर कितनी {u} हैं? पूरा क्षेत्रफल {A} m² (वर्ग मीटर) है।","sw.q.pests":"खेत में कितने {u} हैं? पूरा क्षेत्रफल {A} m² (वर्ग मीटर) है।","sw.q.any":"यहाँ कितने {u} हैं? पूरा क्षेत्रफल {A} m² (वर्ग मीटर) है।","sw.idea":"हर एक को गिनने में बहुत ज़्यादा समय लगता है। इसलिए हम <b>क्वाड्रेट</b> नाम के कुछ वर्गाकार ढाँचे बेतरतीब ढंग से डालते हैं, उनके अंदर गिनते हैं, और फिर पूरे के लिए बढ़ाते हैं। पूरे का प्रतिनिधित्व करने वाला छोटा हिस्सा <b>प्रतिदर्श</b> (नमूना) कहलाता है।","sw.used1":"हमने एक ढाँचा लिया: {q} m × {q} m = {a} m²। गिनती: {cs}। माध्य (औसत) = प्रति ढाँचा <b>{mean}</b>।","sw.used":"हमने {k} ढाँचे लिए, हर एक {q} m × {q} m = {a} m²। गिनतियाँ: {cs}। माध्य (औसत): {S} ÷ {k} = प्रति ढाँचा <b>{mean}</b>।","sw.spot":"प्रति m²: {mean} ÷ {a} = {d}। पूरा क्षेत्र: {d} × {A} ≈ <b>{E} {u}</b>। असली संख्या {T} है, इसलिए हमारा अनुमान बिल्कुल सही है।","sw.high":"प्रति m²: {mean} ÷ {a} = {d}। पूरा क्षेत्र: {d} × {A} ≈ <b>{E} {u}</b>। असली संख्या {T} है, इसलिए हमारा अनुमान {e} % ज़्यादा है।","sw.low":"प्रति m²: {mean} ÷ {a} = {d}। पूरा क्षेत्र: {d} × {A} ≈ <b>{E} {u}</b>। असली संख्या {T} है, इसलिए हमारा अनुमान {e} % कम है।","sw.try":"करके देखिए: क्वाड्रेट की संख्या बढ़ाइए और देखिए कि त्रुटि आमतौर पर घटती है: बड़े प्रतिदर्श बेहतर अनुमान देते हैं।","sw.try1":"करके देखिए: 1 क्वाड्रेट पर आइए और देखिए कि एक नन्हा प्रतिदर्श कितना गलत हो सकता है।",
  "name":"क्वाड्रेट से प्रतिचयन",
  "fsub":"n̄ = प्रति क्वाड्रेट औसत गिनती, a = एक क्वाड्रेट का क्षेत्रफल, A = पूरा क्षेत्रफल, N = अनुमानित संख्या",
  "idea":"बड़े क्षेत्र में हर पौधा या जंतु गिनना संभव नहीं। इसलिए हम यादृच्छिक रूप से रखे कुछ वर्गाकार ढाँचों (क्वाड्रेट) के भीतर गिनते हैं, प्रति क्वाड्रेट औसत निकालते हैं, और पूरे क्षेत्र के लिए बढ़ाते हैं।",
  "p.A":"पूरा क्षेत्रफल A","p.q":"क्वाड्रेट की भुजा q","p.k":"क्वाड्रेट की संख्या k","p.D":"वास्तविक घनत्व (प्रति m²)",
  "ex.weeds":"🌱 स्कूल के मैदान में खरपतवार","ex.daisies":"🌼 पार्क में डेज़ी फूल","ex.shells":"🐚 समुद्र तट पर सीपियाँ","ex.pests":"🐞 खेत में फसल के कीड़े",
  "u.weeds":"खरपतवार","u.daisies":"डेज़ी","u.shells":"सीपियाँ","u.pests":"कीड़े","u.pm2":"प्रति m²",
  "v.a":"एक क्वाड्रेट का क्षेत्रफल a","v.cs":"गिनतियाँ","v.mean":"प्रति क्वाड्रेट औसत n̄","v.d":"अनुमानित घनत्व","v.E":"अनुमानित संख्या N","v.T":"वास्तविक संख्या (छिपी)","v.err":"त्रुटि",
  "w.over":"अधिक","w.under":"कम",
  "c.ex.weeds":"स्कूल का मैदान","c.ex.daisies":"पार्क का लॉन","c.ex.shells":"समुद्र तट","c.ex.pests":"फसल का खेत",
  "c.mean":"n̄ = {m}","c.d":"घनत्व ≈ {d} प्रति m²","c.title":"{k} क्वाड्रेट के बाद","c.err":"त्रुटि {e} %","c.est":"अनुमान","c.true":"वास्तविक संख्या",
  "t1":"{q} m × {q} m (a = {a} m²) के {k} क्वाड्रेट से प्रति क्वाड्रेट औसत {m} {u} मिलता है।",
  "t2":"घनत्व ≈ {m} ÷ {a} = {d} प्रति m², इसलिए N ≈ {d} × {A} = {E} {u}। यहाँ वास्तविक संख्या {T} है, इसलिए त्रुटि {e} % है।",
  "t3.weeds":"छात्र स्कूल के मैदान में यादृच्छिक रूप से क्वाड्रेट डालकर अंदर के खरपतवार गिनते हैं। पौधा तभी गिनें जब उसका आधे से अधिक भाग ढाँचे के अंदर हो।",
  "t3.daisies":"डेज़ी झुंडों में उगती हैं, इसलिए कुछ क्वाड्रेट किसी झुंड पर पड़ सकते हैं या उसे छोड़ सकते हैं। जहाँ पौधे झुंड में हों, वहाँ अधिक क्वाड्रेट लें।",
  "t3.shells":"समुद्र तट पर समुद्र से रेत के टीलों तक एक रेखा पर रखे क्वाड्रेट (ट्रांसेक्ट) दिखाते हैं कि पानी से दूरी के साथ संख्या कैसे बदलती है।",
  "t3.pests":"किसान पूरा खेत गिनने के बजाय कुछ हिस्सों का प्रतिचयन करके कीड़ों की संख्या का अनुमान लगाते हैं, फिर तय करते हैं कि कुछ करना है या नहीं।",
  "t4":"पूछिए: क्वाड्रेट यादृच्छिक रूप से क्यों रखें, न कि जहाँ पौधे घने दिखें? 1 क्वाड्रेट और फिर 20 लेकर देखें: कौन सा अनुमान अधिक सही है?",
  "q1":"बोर्ड पर: {A} m² क्षेत्र में {q} m × {q} m के {k} क्वाड्रेट। गिनतियाँ थीं {c}। {u} की संख्या का अनुमान लगाइए।",
  "s1b":"घनत्व = {m} ÷ {a} = {d} प्रति m²",
  "a1":"लगभग {E} {u}",
  "q2":"{A} m² के स्कूल मैदान में 1 m² के पाँच क्वाड्रेट में {c} खरपतवार मिले। मैदान में खरपतवार की संख्या का अनुमान लगाइए।",
  "a2":"लगभग {E} खरपतवार",
  "q3":"{A} m² के पार्क लॉन में 0.5 m × 0.5 m के क्वाड्रेट में औसतन {m} डेज़ी थीं। डेज़ी की संख्या का अनुमान लगाइए।",
  "a3":"लगभग {E} डेज़ी",
  "q4":"एक कक्षा ने बगीचे में {E} घोंघों का अनुमान लगाया; ध्यान से पूरी गिनती में {T} मिले। प्रतिशत त्रुटि क्या है?",
  "a4":"{e} % ({w})"
 },
 te:{
  "sw.q.weeds":"బడి మైదానంలో {u} ఎన్ని ఉన్నాయి? మొత్తం వైశాల్యం {A} m² (చదరపు మీటర్లు).","sw.q.daisies":"పార్కు పచ్చికలో {u} ఎన్ని ఉన్నాయి? మొత్తం వైశాల్యం {A} m² (చదరపు మీటర్లు).","sw.q.shells":"సముద్ర తీరంలో {u} ఎన్ని ఉన్నాయి? మొత్తం వైశాల్యం {A} m² (చదరపు మీటర్లు).","sw.q.pests":"పొలంలో {u} ఎన్ని ఉన్నాయి? మొత్తం వైశాల్యం {A} m² (చదరపు మీటర్లు).","sw.q.any":"ఇక్కడ {u} ఎన్ని ఉన్నాయి? మొత్తం వైశాల్యం {A} m² (చదరపు మీటర్లు).","sw.idea":"ప్రతి ఒక్కదాన్నీ లెక్కించడానికి చాలా సమయం పడుతుంది. కాబట్టి <b>క్వాడ్రాట్‌లు</b> అనే కొన్ని చతురస్ర చట్రాలను యాదృచ్ఛికంగా వేసి, లోపల ఉన్నవి లెక్కించి, మొత్తానికి పెంచుతాం. మొత్తానికి ప్రతినిధిగా ఉండే చిన్న భాగమే <b>నమూనా</b>.","sw.used1":"మనం ఒక చట్రం వాడాం: {q} m × {q} m = {a} m². లెక్క: {cs}. సగటు = ఒక్కో చట్రానికి <b>{mean}</b>.","sw.used":"మనం {k} చట్రాలు వాడాం, ఒక్కొక్కటి {q} m × {q} m = {a} m². లెక్కలు: {cs}. సగటు: {S} ÷ {k} = ఒక్కో చట్రానికి <b>{mean}</b>.","sw.spot":"ప్రతి m² కి: {mean} ÷ {a} = {d}. మొత్తం ప్రాంతం: {d} × {A} ≈ <b>{E} {u}</b>. నిజమైన సంఖ్య {T}, కాబట్టి మన అంచనా సరిగ్గా సరిపోయింది.","sw.high":"ప్రతి m² కి: {mean} ÷ {a} = {d}. మొత్తం ప్రాంతం: {d} × {A} ≈ <b>{E} {u}</b>. నిజమైన సంఖ్య {T}, కాబట్టి మన అంచనా {e} % ఎక్కువ.","sw.low":"ప్రతి m² కి: {mean} ÷ {a} = {d}. మొత్తం ప్రాంతం: {d} × {A} ≈ <b>{E} {u}</b>. నిజమైన సంఖ్య {T}, కాబట్టి మన అంచనా {e} % తక్కువ.","sw.try":"ప్రయత్నించండి: క్వాడ్రాట్‌ల సంఖ్యను పెంచి, దోషం సాధారణంగా తగ్గడం చూడండి: పెద్ద నమూనాలు మంచి అంచనాలు ఇస్తాయి.","sw.try1":"ప్రయత్నించండి: 1 క్వాడ్రాట్‌కు తగ్గించి, చిన్న నమూనా ఎంత తప్పు కావచ్చో చూడండి.",
  "name":"క్వాడ్రాట్‌లతో నమూనా సేకరణ",
  "fsub":"n̄ = ఒక్కో క్వాడ్రాట్‌లో సగటు లెక్క, a = ఒక క్వాడ్రాట్ వైశాల్యం, A = మొత్తం వైశాల్యం, N = అంచనా సంఖ్య",
  "idea":"పెద్ద ప్రాంతంలో ప్రతి మొక్కను లేదా జంతువును లెక్కించలేం. బదులుగా యాదృచ్ఛికంగా ఉంచిన కొన్ని చతురస్ర చట్రాల (క్వాడ్రాట్‌లు) లోపల లెక్కించి, ఒక్కో క్వాడ్రాట్ సగటు కనుగొని, మొత్తం ప్రాంతానికి పెంచుతాం.",
  "p.A":"మొత్తం వైశాల్యం A","p.q":"క్వాడ్రాట్ భుజం q","p.k":"క్వాడ్రాట్‌ల సంఖ్య k","p.D":"నిజమైన సాంద్రత (ప్రతి m²)",
  "ex.weeds":"🌱 బడి మైదానంలో కలుపు మొక్కలు","ex.daisies":"🌼 పార్కులో డైసీ పూలు","ex.shells":"🐚 సముద్ర తీరంలో గవ్వలు","ex.pests":"🐞 పొలంలో పంట పురుగులు",
  "u.weeds":"కలుపు మొక్కలు","u.daisies":"డైసీలు","u.shells":"గవ్వలు","u.pests":"పురుగులు","u.pm2":"ప్రతి m²",
  "v.a":"ఒక క్వాడ్రాట్ వైశాల్యం a","v.cs":"లెక్కలు","v.mean":"ఒక్కో క్వాడ్రాట్ సగటు n̄","v.d":"అంచనా సాంద్రత","v.E":"అంచనా సంఖ్య N","v.T":"నిజమైన సంఖ్య (దాగినది)","v.err":"దోషం",
  "w.over":"ఎక్కువ","w.under":"తక్కువ",
  "c.ex.weeds":"బడి మైదానం","c.ex.daisies":"పార్కు పచ్చిక","c.ex.shells":"సముద్ర తీరం","c.ex.pests":"పంట పొలం",
  "c.mean":"n̄ = {m}","c.d":"సాంద్రత ≈ ప్రతి m² కి {d}","c.title":"{k} క్వాడ్రాట్‌ల తర్వాత","c.err":"దోషం {e} %","c.est":"అంచనా","c.true":"నిజమైన సంఖ్య",
  "t1":"{q} m × {q} m (a = {a} m²) గల {k} క్వాడ్రాట్‌లు ఒక్కో క్వాడ్రాట్‌కు సగటున {m} {u} ఇస్తాయి.",
  "t2":"సాంద్రత ≈ {m} ÷ {a} = ప్రతి m² కి {d}, కాబట్టి N ≈ {d} × {A} = {E} {u}. ఇక్కడ నిజమైన సంఖ్య {T}, కాబట్టి దోషం {e} %.",
  "t3.weeds":"విద్యార్థులు బడి మైదానంలో యాదృచ్ఛికంగా క్వాడ్రాట్‌లు వేసి లోపలి కలుపు మొక్కలను లెక్కిస్తారు. మొక్కలో సగానికి పైగా చట్రం లోపల ఉంటేనే లెక్కించండి.",
  "t3.daisies":"డైసీలు గుంపులుగా పెరుగుతాయి, కాబట్టి కొన్ని క్వాడ్రాట్‌లు గుంపుపై పడవచ్చు లేదా తప్పిపోవచ్చు. మొక్కలు గుంపులుగా ఉన్నచోట ఎక్కువ క్వాడ్రాట్‌లు వాడండి.",
  "t3.shells":"సముద్ర తీరంలో సముద్రం నుండి ఇసుక దిబ్బల వరకు ఒక రేఖపై ఉంచిన క్వాడ్రాట్‌లు (ట్రాన్సెక్ట్) నీటి నుండి దూరంతో సంఖ్య ఎలా మారుతుందో చూపుతాయి.",
  "t3.pests":"రైతులు మొత్తం పొలాన్ని లెక్కించకుండా కొన్ని భాగాల నమూనా తీసి పురుగుల సంఖ్యను అంచనా వేసి, చర్య తీసుకోవాలో లేదో నిర్ణయిస్తారు.",
  "t4":"అడగండి: మొక్కలు దట్టంగా కనిపించే చోట కాకుండా క్వాడ్రాట్‌లను యాదృచ్ఛికంగా ఎందుకు ఉంచాలి? 1 క్వాడ్రాట్, తర్వాత 20 తో చూడండి: ఏ అంచనా దగ్గరగా ఉంది?",
  "q1":"బోర్డుపై: {A} m² ప్రాంతంలో {q} m × {q} m గల {k} క్వాడ్రాట్‌లు. లెక్కలు {c}. {u} సంఖ్యను అంచనా వేయండి.",
  "s1b":"సాంద్రత = {m} ÷ {a} = ప్రతి m² కి {d}",
  "a1":"సుమారు {E} {u}",
  "q2":"{A} m² బడి మైదానంలో 1 m² గల ఐదు క్వాడ్రాట్‌లలో {c} కలుపు మొక్కలు ఉన్నాయి. మైదానంలోని కలుపు మొక్కల సంఖ్యను అంచనా వేయండి.",
  "a2":"సుమారు {E} కలుపు మొక్కలు",
  "q3":"{A} m² పార్కు పచ్చికలో 0.5 m × 0.5 m క్వాడ్రాట్‌లలో ఒక్కోదానిలో సగటున {m} డైసీలు ఉన్నాయి. డైసీల సంఖ్యను అంచనా వేయండి.",
  "a3":"సుమారు {E} డైసీలు",
  "q4":"ఒక తరగతి తోటలో {E} నత్తలు ఉంటాయని అంచనా వేసింది; జాగ్రత్తగా పూర్తిగా లెక్కిస్తే {T} వచ్చాయి. శాతం దోషం ఎంత?",
  "a4":"{e} % ({w})"
 },
 ta:{
  "sw.q.weeds":"பள்ளி மைதானத்தில் எத்தனை {u} உள்ளன? மொத்தப் பரப்பு {A} m² (சதுர மீட்டர்).","sw.q.daisies":"பூங்காப் புல்வெளியில் எத்தனை {u} உள்ளன? மொத்தப் பரப்பு {A} m² (சதுர மீட்டர்).","sw.q.shells":"கடற்கரையில் எத்தனை {u} உள்ளன? மொத்தப் பரப்பு {A} m² (சதுர மீட்டர்).","sw.q.pests":"வயலில் எத்தனை {u} உள்ளன? மொத்தப் பரப்பு {A} m² (சதுர மீட்டர்).","sw.q.any":"இங்கே எத்தனை {u} உள்ளன? மொத்தப் பரப்பு {A} m² (சதுர மீட்டர்).","sw.idea":"ஒவ்வொன்றையும் எண்ண மிக அதிக நேரம் ஆகும். எனவே <b>குவாட்ரட்கள்</b> எனப்படும் சில சதுரச் சட்டங்களைத் தற்செயலாகப் போட்டு, உள்ளே இருப்பதை எண்ணி, முழுப் பரப்புக்குப் பெருக்குகிறோம். முழுமையைக் குறிக்கும் சிறு பகுதியே <b>மாதிரி</b>.","sw.used1":"நாம் ஒரு சட்டம் பயன்படுத்தினோம்: {q} m × {q} m = {a} m². எண்ணிக்கை: {cs}. சராசரி = ஒரு சட்டத்துக்கு <b>{mean}</b>.","sw.used":"நாம் {k} சட்டங்கள் பயன்படுத்தினோம், ஒவ்வொன்றும் {q} m × {q} m = {a} m². எண்ணிக்கைகள்: {cs}. சராசரி: {S} ÷ {k} = ஒரு சட்டத்துக்கு <b>{mean}</b>.","sw.spot":"ஒரு m² க்கு: {mean} ÷ {a} = {d}. முழுப் பரப்பு: {d} × {A} ≈ <b>{E} {u}</b>. உண்மை எண்ணிக்கை {T}, எனவே நம் மதிப்பீடு சரியாகப் பொருந்துகிறது.","sw.high":"ஒரு m² க்கு: {mean} ÷ {a} = {d}. முழுப் பரப்பு: {d} × {A} ≈ <b>{E} {u}</b>. உண்மை எண்ணிக்கை {T}, எனவே நம் மதிப்பீடு {e} % அதிகம்.","sw.low":"ஒரு m² க்கு: {mean} ÷ {a} = {d}. முழுப் பரப்பு: {d} × {A} ≈ <b>{E} {u}</b>. உண்மை எண்ணிக்கை {T}, எனவே நம் மதிப்பீடு {e} % குறைவு.","sw.try":"முயன்று பாருங்கள்: குவாட்ரட்களின் எண்ணிக்கையை உயர்த்தி, பிழை பொதுவாகக் குறைவதைப் பாருங்கள்: பெரிய மாதிரிகள் சிறந்த மதிப்பீடுகளைத் தருகின்றன.","sw.try1":"முயன்று பாருங்கள்: 1 குவாட்ரட்டுக்குக் குறைத்து, ஒரு சிறிய மாதிரி எவ்வளவு தவறாகலாம் என்று பாருங்கள்.",
  "name":"குவாட்ரட் மூலம் மாதிரி எடுத்தல்",
  "fsub":"n̄ = ஒரு குவாட்ரட்டின் சராசரி எண்ணிக்கை, a = ஒரு குவாட்ரட்டின் பரப்பு, A = மொத்தப் பரப்பு, N = மதிப்பிட்ட எண்ணிக்கை",
  "idea":"பெரிய பகுதியில் ஒவ்வொரு தாவரத்தையும் விலங்கையும் எண்ண முடியாது. எனவே தற்செயலாக வைத்த சில சதுரச் சட்டங்களுக்குள் (குவாட்ரட்) எண்ணி, ஒரு குவாட்ரட்டின் சராசரியைக் கண்டு, முழுப் பகுதிக்கும் பெருக்குகிறோம்.",
  "p.A":"மொத்தப் பரப்பு A","p.q":"குவாட்ரட் பக்கம் q","p.k":"குவாட்ரட்களின் எண்ணிக்கை k","p.D":"உண்மை அடர்த்தி (ஒரு m² க்கு)",
  "ex.weeds":"🌱 பள்ளி மைதானத்தில் களைகள்","ex.daisies":"🌼 பூங்காவில் டெய்சி பூக்கள்","ex.shells":"🐚 கடற்கரையில் சிப்பிகள்","ex.pests":"🐞 வயலில் பயிர்ப் பூச்சிகள்",
  "u.weeds":"களைகள்","u.daisies":"டெய்சிகள்","u.shells":"சிப்பிகள்","u.pests":"பூச்சிகள்","u.pm2":"ஒரு m² க்கு",
  "v.a":"ஒரு குவாட்ரட்டின் பரப்பு a","v.cs":"எண்ணிக்கைகள்","v.mean":"ஒரு குவாட்ரட்டின் சராசரி n̄","v.d":"மதிப்பிட்ட அடர்த்தி","v.E":"மதிப்பிட்ட எண்ணிக்கை N","v.T":"உண்மை எண்ணிக்கை (மறைவு)","v.err":"பிழை",
  "w.over":"அதிகம்","w.under":"குறைவு",
  "c.ex.weeds":"பள்ளி மைதானம்","c.ex.daisies":"பூங்காப் புல்வெளி","c.ex.shells":"கடற்கரை","c.ex.pests":"பயிர் வயல்",
  "c.mean":"n̄ = {m}","c.d":"அடர்த்தி ≈ ஒரு m² க்கு {d}","c.title":"{k} குவாட்ரட்களுக்குப் பின்","c.err":"பிழை {e} %","c.est":"மதிப்பீடு","c.true":"உண்மை எண்ணிக்கை",
  "t1":"{q} m × {q} m (a = {a} m²) அளவுள்ள {k} குவாட்ரட்கள் ஒரு குவாட்ரட்டுக்குச் சராசரியாக {m} {u} தருகின்றன.",
  "t2":"அடர்த்தி ≈ {m} ÷ {a} = ஒரு m² க்கு {d}, எனவே N ≈ {d} × {A} = {E} {u}. இங்கு உண்மை எண்ணிக்கை {T}, எனவே பிழை {e} %.",
  "t3.weeds":"மாணவர்கள் பள்ளி மைதானத்தில் தற்செயலாகக் குவாட்ரட்களை வைத்து உள்ளே உள்ள களைகளை எண்ணுகிறார்கள். செடியின் பாதிக்கு மேல் சட்டத்துக்குள் இருந்தால் மட்டும் எண்ணுங்கள்.",
  "t3.daisies":"டெய்சிகள் கொத்துக் கொத்தாக வளர்கின்றன, எனவே சில குவாட்ரட்கள் ஒரு கொத்தின் மேல் விழலாம் அல்லது தவறலாம். தாவரங்கள் கொத்தாக இருக்கும் இடத்தில் அதிகக் குவாட்ரட்கள் பயன்படுத்துங்கள்.",
  "t3.shells":"கடற்கரையில் கடலிலிருந்து மணல் மேடுகள் வரை ஒரு கோட்டில் வைத்த குவாட்ரட்கள் (டிரான்செக்ட்) நீரிலிருந்து தொலைவுடன் எண்ணிக்கை எப்படி மாறுகிறது என்று காட்டுகின்றன.",
  "t3.pests":"விவசாயிகள் முழு வயலையும் எண்ணாமல் சில பகுதிகளை மாதிரி எடுத்துப் பூச்சிகளின் எண்ணிக்கையை மதிப்பிட்டு, நடவடிக்கை தேவையா என்று முடிவு செய்கிறார்கள்.",
  "t4":"கேளுங்கள்: தாவரங்கள் அடர்த்தியாகத் தெரியும் இடத்தில் அல்லாமல் குவாட்ரட்களை ஏன் தற்செயலாக வைக்க வேண்டும்? 1 குவாட்ரட், பிறகு 20 வைத்துப் பாருங்கள்: எந்த மதிப்பீடு நெருக்கமானது?",
  "q1":"பலகையில்: {A} m² பகுதியில் {q} m × {q} m அளவுள்ள {k} குவாட்ரட்கள். எண்ணிக்கைகள் {c}. {u} எண்ணிக்கையை மதிப்பிடுக.",
  "s1b":"அடர்த்தி = {m} ÷ {a} = ஒரு m² க்கு {d}",
  "a1":"சுமார் {E} {u}",
  "q2":"{A} m² பள்ளி மைதானத்தில் 1 m² அளவுள்ள ஐந்து குவாட்ரட்களில் {c} களைகள் இருந்தன. மைதானத்தில் உள்ள களைகளின் எண்ணிக்கையை மதிப்பிடுக.",
  "a2":"சுமார் {E} களைகள்",
  "q3":"{A} m² பூங்காப் புல்வெளியில் 0.5 m × 0.5 m குவாட்ரட்களில் ஒவ்வொன்றிலும் சராசரியாக {m} டெய்சிகள் இருந்தன. டெய்சிகளின் எண்ணிக்கையை மதிப்பிடுக.",
  "a3":"சுமார் {E} டெய்சிகள்",
  "q4":"ஒரு வகுப்பு தோட்டத்தில் {E} நத்தைகள் இருப்பதாக மதிப்பிட்டது; கவனமாக முழுமையாக எண்ணியபோது {T} இருந்தன. சதவீதப் பிழை என்ன?",
  "a4":"{e} % ({w})"
 },
 kn:{
  "sw.q.weeds":"ಶಾಲಾ ಮೈದಾನದಲ್ಲಿ ಎಷ್ಟು {u} ಇವೆ? ಒಟ್ಟು ವಿಸ್ತೀರ್ಣ {A} m² (ಚದರ ಮೀಟರ್).","sw.q.daisies":"ಉದ್ಯಾನದ ಹುಲ್ಲುಹಾಸಿನಲ್ಲಿ ಎಷ್ಟು {u} ಇವೆ? ಒಟ್ಟು ವಿಸ್ತೀರ್ಣ {A} m² (ಚದರ ಮೀಟರ್).","sw.q.shells":"ಕಡಲತೀರದಲ್ಲಿ ಎಷ್ಟು {u} ಇವೆ? ಒಟ್ಟು ವಿಸ್ತೀರ್ಣ {A} m² (ಚದರ ಮೀಟರ್).","sw.q.pests":"ಹೊಲದಲ್ಲಿ ಎಷ್ಟು {u} ಇವೆ? ಒಟ್ಟು ವಿಸ್ತೀರ್ಣ {A} m² (ಚದರ ಮೀಟರ್).","sw.q.any":"ಇಲ್ಲಿ ಎಷ್ಟು {u} ಇವೆ? ಒಟ್ಟು ವಿಸ್ತೀರ್ಣ {A} m² (ಚದರ ಮೀಟರ್).","sw.idea":"ಪ್ರತಿಯೊಂದನ್ನೂ ಎಣಿಸಲು ತುಂಬಾ ಸಮಯ ಬೇಕು. ಆದ್ದರಿಂದ <b>ಕ್ವಾಡ್ರಾಟ್‌ಗಳು</b> ಎಂಬ ಕೆಲವು ಚೌಕ ಚೌಕಟ್ಟುಗಳನ್ನು ಯಾದೃಚ್ಛಿಕವಾಗಿ ಹಾಕಿ, ಒಳಗಿರುವುದನ್ನು ಎಣಿಸಿ, ಇಡೀ ಪ್ರದೇಶಕ್ಕೆ ಹೆಚ್ಚಿಸುತ್ತೇವೆ. ಇಡೀ ಪ್ರದೇಶವನ್ನು ಪ್ರತಿನಿಧಿಸುವ ಸಣ್ಣ ಭಾಗವೇ <b>ಮಾದರಿ</b>.","sw.used1":"ನಾವು ಒಂದು ಚೌಕಟ್ಟು ಬಳಸಿದೆವು: {q} m × {q} m = {a} m². ಎಣಿಕೆ: {cs}. ಸರಾಸರಿ = ಪ್ರತಿ ಚೌಕಟ್ಟಿಗೆ <b>{mean}</b>.","sw.used":"ನಾವು {k} ಚೌಕಟ್ಟುಗಳನ್ನು ಬಳಸಿದೆವು, ಪ್ರತಿಯೊಂದೂ {q} m × {q} m = {a} m². ಎಣಿಕೆಗಳು: {cs}. ಸರಾಸರಿ: {S} ÷ {k} = ಪ್ರತಿ ಚೌಕಟ್ಟಿಗೆ <b>{mean}</b>.","sw.spot":"ಪ್ರತಿ m² ಗೆ: {mean} ÷ {a} = {d}. ಇಡೀ ಪ್ರದೇಶ: {d} × {A} ≈ <b>{E} {u}</b>. ನಿಜವಾದ ಸಂಖ್ಯೆ {T}, ಆದ್ದರಿಂದ ನಮ್ಮ ಅಂದಾಜು ಸರಿಯಾಗಿ ಹೊಂದಿದೆ.","sw.high":"ಪ್ರತಿ m² ಗೆ: {mean} ÷ {a} = {d}. ಇಡೀ ಪ್ರದೇಶ: {d} × {A} ≈ <b>{E} {u}</b>. ನಿಜವಾದ ಸಂಖ್ಯೆ {T}, ಆದ್ದರಿಂದ ನಮ್ಮ ಅಂದಾಜು {e} % ಹೆಚ್ಚು.","sw.low":"ಪ್ರತಿ m² ಗೆ: {mean} ÷ {a} = {d}. ಇಡೀ ಪ್ರದೇಶ: {d} × {A} ≈ <b>{E} {u}</b>. ನಿಜವಾದ ಸಂಖ್ಯೆ {T}, ಆದ್ದರಿಂದ ನಮ್ಮ ಅಂದಾಜು {e} % ಕಡಿಮೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಕ್ವಾಡ್ರಾಟ್‌ಗಳ ಸಂಖ್ಯೆ ಹೆಚ್ಚಿಸಿ, ದೋಷ ಸಾಮಾನ್ಯವಾಗಿ ಕುಗ್ಗುವುದನ್ನು ನೋಡಿ: ದೊಡ್ಡ ಮಾದರಿಗಳು ಉತ್ತಮ ಅಂದಾಜು ಕೊಡುತ್ತವೆ.","sw.try1":"ಪ್ರಯತ್ನಿಸಿ: 1 ಕ್ವಾಡ್ರಾಟ್‌ಗೆ ಇಳಿಸಿ, ಪುಟ್ಟ ಮಾದರಿ ಎಷ್ಟು ತಪ್ಪಾಗಬಹುದು ಎಂದು ನೋಡಿ.",
  "name":"ಕ್ವಾಡ್ರಾಟ್‌ಗಳಿಂದ ಮಾದರಿ ಸಂಗ್ರಹ",
  "fsub":"n̄ = ಪ್ರತಿ ಕ್ವಾಡ್ರಾಟ್‌ನ ಸರಾಸರಿ ಎಣಿಕೆ, a = ಒಂದು ಕ್ವಾಡ್ರಾಟ್‌ನ ವಿಸ್ತೀರ್ಣ, A = ಒಟ್ಟು ವಿಸ್ತೀರ್ಣ, N = ಅಂದಾಜು ಸಂಖ್ಯೆ",
  "idea":"ದೊಡ್ಡ ಪ್ರದೇಶದಲ್ಲಿ ಪ್ರತಿ ಸಸ್ಯ ಅಥವಾ ಪ್ರಾಣಿಯನ್ನು ಎಣಿಸಲಾಗದು. ಆದ್ದರಿಂದ ಯಾದೃಚ್ಛಿಕವಾಗಿ ಇಟ್ಟ ಕೆಲವು ಚೌಕ ಚೌಕಟ್ಟುಗಳ (ಕ್ವಾಡ್ರಾಟ್) ಒಳಗೆ ಎಣಿಸಿ, ಪ್ರತಿ ಕ್ವಾಡ್ರಾಟ್‌ನ ಸರಾಸರಿ ಕಂಡುಹಿಡಿದು, ಇಡೀ ಪ್ರದೇಶಕ್ಕೆ ಹೆಚ್ಚಿಸುತ್ತೇವೆ.",
  "p.A":"ಒಟ್ಟು ವಿಸ್ತೀರ್ಣ A","p.q":"ಕ್ವಾಡ್ರಾಟ್ ಬಾಹು q","p.k":"ಕ್ವಾಡ್ರಾಟ್‌ಗಳ ಸಂಖ್ಯೆ k","p.D":"ನಿಜವಾದ ಸಾಂದ್ರತೆ (ಪ್ರತಿ m² ಗೆ)",
  "ex.weeds":"🌱 ಶಾಲಾ ಮೈದಾನದಲ್ಲಿ ಕಳೆಗಿಡಗಳು","ex.daisies":"🌼 ಉದ್ಯಾನದಲ್ಲಿ ಡೈಸಿ ಹೂವುಗಳು","ex.shells":"🐚 ಕಡಲತೀರದಲ್ಲಿ ಚಿಪ್ಪುಗಳು","ex.pests":"🐞 ಹೊಲದಲ್ಲಿ ಬೆಳೆ ಕೀಟಗಳು",
  "u.weeds":"ಕಳೆಗಿಡಗಳು","u.daisies":"ಡೈಸಿಗಳು","u.shells":"ಚಿಪ್ಪುಗಳು","u.pests":"ಕೀಟಗಳು","u.pm2":"ಪ್ರತಿ m² ಗೆ",
  "v.a":"ಒಂದು ಕ್ವಾಡ್ರಾಟ್‌ನ ವಿಸ್ತೀರ್ಣ a","v.cs":"ಎಣಿಕೆಗಳು","v.mean":"ಪ್ರತಿ ಕ್ವಾಡ್ರಾಟ್‌ನ ಸರಾಸರಿ n̄","v.d":"ಅಂದಾಜು ಸಾಂದ್ರತೆ","v.E":"ಅಂದಾಜು ಸಂಖ್ಯೆ N","v.T":"ನಿಜವಾದ ಸಂಖ್ಯೆ (ಮರೆಯಾಗಿದೆ)","v.err":"ದೋಷ",
  "w.over":"ಹೆಚ್ಚು","w.under":"ಕಡಿಮೆ",
  "c.ex.weeds":"ಶಾಲಾ ಮೈದಾನ","c.ex.daisies":"ಉದ್ಯಾನದ ಹುಲ್ಲುಹಾಸು","c.ex.shells":"ಕಡಲತೀರ","c.ex.pests":"ಬೆಳೆಯ ಹೊಲ",
  "c.mean":"n̄ = {m}","c.d":"ಸಾಂದ್ರತೆ ≈ ಪ್ರತಿ m² ಗೆ {d}","c.title":"{k} ಕ್ವಾಡ್ರಾಟ್‌ಗಳ ನಂತರ","c.err":"ದೋಷ {e} %","c.est":"ಅಂದಾಜು","c.true":"ನಿಜವಾದ ಸಂಖ್ಯೆ",
  "t1":"{q} m × {q} m (a = {a} m²) ಇರುವ {k} ಕ್ವಾಡ್ರಾಟ್‌ಗಳು ಪ್ರತಿ ಕ್ವಾಡ್ರಾಟ್‌ಗೆ ಸರಾಸರಿ {m} {u} ನೀಡುತ್ತವೆ.",
  "t2":"ಸಾಂದ್ರತೆ ≈ {m} ÷ {a} = ಪ್ರತಿ m² ಗೆ {d}, ಆದ್ದರಿಂದ N ≈ {d} × {A} = {E} {u}. ಇಲ್ಲಿ ನಿಜವಾದ ಸಂಖ್ಯೆ {T}, ಆದ್ದರಿಂದ ದೋಷ {e} %.",
  "t3.weeds":"ವಿದ್ಯಾರ್ಥಿಗಳು ಶಾಲಾ ಮೈದಾನದಲ್ಲಿ ಯಾದೃಚ್ಛಿಕವಾಗಿ ಕ್ವಾಡ್ರಾಟ್ ಹಾಕಿ ಒಳಗಿನ ಕಳೆಗಿಡಗಳನ್ನು ಎಣಿಸುತ್ತಾರೆ. ಸಸ್ಯದ ಅರ್ಧಕ್ಕಿಂತ ಹೆಚ್ಚು ಭಾಗ ಚೌಕಟ್ಟಿನೊಳಗಿದ್ದರೆ ಮಾತ್ರ ಎಣಿಸಿ.",
  "t3.daisies":"ಡೈಸಿಗಳು ಗುಂಪುಗುಂಪಾಗಿ ಬೆಳೆಯುತ್ತವೆ, ಆದ್ದರಿಂದ ಕೆಲವು ಕ್ವಾಡ್ರಾಟ್‌ಗಳು ಗುಂಪಿನ ಮೇಲೆ ಬೀಳಬಹುದು ಅಥವಾ ತಪ್ಪಬಹುದು. ಸಸ್ಯಗಳು ಗುಂಪಾಗಿರುವಲ್ಲಿ ಹೆಚ್ಚು ಕ್ವಾಡ್ರಾಟ್ ಬಳಸಿ.",
  "t3.shells":"ಕಡಲತೀರದಲ್ಲಿ ಸಮುದ್ರದಿಂದ ಮರಳು ದಿಬ್ಬಗಳವರೆಗೆ ಒಂದು ರೇಖೆಯ ಮೇಲೆ ಇಟ್ಟ ಕ್ವಾಡ್ರಾಟ್‌ಗಳು (ಟ್ರಾನ್ಸೆಕ್ಟ್) ನೀರಿನಿಂದ ದೂರದೊಂದಿಗೆ ಸಂಖ್ಯೆ ಹೇಗೆ ಬದಲಾಗುತ್ತದೆ ಎಂದು ತೋರಿಸುತ್ತವೆ.",
  "t3.pests":"ರೈತರು ಇಡೀ ಹೊಲವನ್ನು ಎಣಿಸದೆ ಕೆಲವು ಭಾಗಗಳ ಮಾದರಿ ತೆಗೆದು ಕೀಟಗಳ ಸಂಖ್ಯೆ ಅಂದಾಜಿಸಿ, ಕ್ರಮ ಬೇಕೇ ಎಂದು ನಿರ್ಧರಿಸುತ್ತಾರೆ.",
  "t4":"ಕೇಳಿ: ಸಸ್ಯಗಳು ದಟ್ಟವಾಗಿ ಕಾಣುವಲ್ಲಿ ಅಲ್ಲ, ಕ್ವಾಡ್ರಾಟ್‌ಗಳನ್ನು ಯಾದೃಚ್ಛಿಕವಾಗಿ ಏಕೆ ಇಡಬೇಕು? 1 ಕ್ವಾಡ್ರಾಟ್, ನಂತರ 20 ಇಟ್ಟು ನೋಡಿ: ಯಾವ ಅಂದಾಜು ಹತ್ತಿರ?",
  "q1":"ಫಲಕದ ಮೇಲೆ: {A} m² ಪ್ರದೇಶದಲ್ಲಿ {q} m × {q} m ಇರುವ {k} ಕ್ವಾಡ್ರಾಟ್‌ಗಳು. ಎಣಿಕೆಗಳು {c}. {u} ಸಂಖ್ಯೆಯನ್ನು ಅಂದಾಜಿಸಿ.",
  "s1b":"ಸಾಂದ್ರತೆ = {m} ÷ {a} = ಪ್ರತಿ m² ಗೆ {d}",
  "a1":"ಸುಮಾರು {E} {u}",
  "q2":"{A} m² ಶಾಲಾ ಮೈದಾನದಲ್ಲಿ 1 m² ಇರುವ ಐದು ಕ್ವಾಡ್ರಾಟ್‌ಗಳಲ್ಲಿ {c} ಕಳೆಗಿಡಗಳು ಇದ್ದವು. ಮೈದಾನದ ಕಳೆಗಿಡಗಳ ಸಂಖ್ಯೆಯನ್ನು ಅಂದಾಜಿಸಿ.",
  "a2":"ಸುಮಾರು {E} ಕಳೆಗಿಡಗಳು",
  "q3":"{A} m² ಉದ್ಯಾನದ ಹುಲ್ಲುಹಾಸಿನಲ್ಲಿ 0.5 m × 0.5 m ಕ್ವಾಡ್ರಾಟ್‌ಗಳ ಪ್ರತಿಯೊಂದರಲ್ಲೂ ಸರಾಸರಿ {m} ಡೈಸಿಗಳು ಇದ್ದವು. ಡೈಸಿಗಳ ಸಂಖ್ಯೆಯನ್ನು ಅಂದಾಜಿಸಿ.",
  "a3":"ಸುಮಾರು {E} ಡೈಸಿಗಳು",
  "q4":"ಒಂದು ತರಗತಿ ತೋಟದಲ್ಲಿ {E} ಬಸವನಹುಳುಗಳಿವೆ ಎಂದು ಅಂದಾಜಿಸಿತು; ಎಚ್ಚರಿಕೆಯಿಂದ ಪೂರ್ತಿ ಎಣಿಸಿದಾಗ {T} ಸಿಕ್ಕವು. ಶೇಕಡಾ ದೋಷ ಎಷ್ಟು?",
  "a4":"{e} % ({w})"
 }
},
// law = the topic, ex.<id> = each example, param = "double the …" words, quad = route-boost words ("quadrat " keeps "quadratic" out);
// areaw = area words after a number (2000 m²); persuf = what follows an area word for a density; perw = "per m²" after a number;
// hectw = hectares; cmw = cm after a number (quadrat side); quadw = quadrat words after a number (10 quadrats)
kw:{
  en:{law:["quadrat ","quadrats","quadrat,","quadrat:","quadrat.","sampling","estimate the population","population estimate"],
    ex:{weeds:["weeds","school field","playing field"],daisies:["daisy","daisies","dandelion","lawn"],shells:["seashell","sea shell","shells on","snail"],pests:["pest","aphid","insects on"]},
    param:{A:["area"],k:["quadrats"],q:["quadrat"]},
    quad:["quadrat ","quadrats","quadrat,","quadrat:","quadrat.","estimate the population","population estimate"],
    areaw:["m²","m2","m^2","sq m","sq. m","square met"],persuf:[],perw:["per m","/m","per sq","per square"],hectw:["hectare","ha "],cmw:["cm","centimet"],quadw:["quadrat"]},
  es:{law:["cuadrante","muestreo","estimar la población"],
    ex:{weeds:["mala hierba","malas hierbas","maleza","campo escolar"],daisies:["margarita","césped"],shells:["concha","caracola"],pests:["plaga","pulgón","pulgones"]},
    param:{A:["área"],k:["cuadrantes"]},
    quad:["cuadrante","estimar la población"],
    areaw:["metros cuadrados","metro cuadrado"],persuf:[],perw:["por metro cuadrado","por m"],hectw:["hectárea"],cmw:["centímetro"],quadw:["cuadrante"]},
  hi:{law:["क्वाड्रेट","प्रतिचयन"],
    ex:{weeds:["खरपतवार","मैदान"],daisies:["डेज़ी","लॉन"],shells:["सीपी","सीपियाँ","समुद्र तट"],pests:["कीड़े","फसल के कीट"]},
    param:{A:["क्षेत्रफल"],k:["क्वाड्रेट"]},
    quad:["क्वाड्रेट"],
    areaw:["वर्ग मीटर","वर्ग मी"],persuf:[],perw:["प्रति वर्ग"],hectw:["हेक्टेयर"],cmw:["सेमी","सेंटीमीटर"],quadw:["क्वाड्रेट"]},
  te:{law:["క్వాడ్రాట్","నమూనా సేకరణ"],
    ex:{weeds:["కలుపు","మైదానం"],daisies:["డైసీ","పార్కు"],shells:["గవ్వ","సముద్ర తీర"],pests:["పురుగు","పంట"]},
    param:{A:["వైశాల్యం"],k:["క్వాడ్రాట్"]},
    quad:["క్వాడ్రాట్"],
    areaw:["చదరపు మీటర్","చదరపు మీటరు","చ.మీ","వర్గ మీటర్"],persuf:["కు","కి"],perw:["ప్రతి చదరపు"],hectw:["హెక్టార్","హెక్టేర్"],cmw:["సెం.మీ","సెంటీమీటర్"],quadw:["క్వాడ్రాట్"]},
  ta:{law:["குவாட்ரட்","மாதிரி எடுத்தல்"],
    ex:{weeds:["களைகள்","களைச் செடி","மைதான"],daisies:["டெய்சி","பூங்கா"],shells:["சிப்பி","கடற்கரை"],pests:["பூச்சி","பயிர்"]},
    param:{A:["பரப்பு"],k:["குவாட்ரட்"]},
    quad:["குவாட்ரட்"],
    areaw:["சதுர மீட்டர்","சதுர மீ"],persuf:["க்கு","ுக்கு"],perw:["ஒரு சதுர"],hectw:["ஹெக்டேர்"],cmw:["செ.மீ","சென்டிமீட்டர்"],quadw:["குவாட்ரட்"]},
  kn:{law:["ಕ್ವಾಡ್ರಾಟ್","ಮಾದರಿ ಸಂಗ್ರಹ"],
    ex:{weeds:["ಕಳೆಗಿಡ","ಕಳೆ ಗಿಡ","ಮೈದಾನ"],daisies:["ಡೈಸಿ","ಉದ್ಯಾನ"],shells:["ಚಿಪ್ಪು","ಕಡಲತೀರ"],pests:["ಕೀಟಗಳು","ಬೆಳೆ ಕೀಟ"]},
    param:{A:["ವಿಸ್ತೀರ್ಣ"],k:["ಕ್ವಾಡ್ರಾಟ್"]},
    quad:["ಕ್ವಾಡ್ರಾಟ್"],
    areaw:["ಚದರ ಮೀಟರ್","ಚ.ಮೀ"],persuf:["ಗೆ","ಿಗೆ"],perw:["ಪ್ರತಿ ಚದರ"],hectw:["ಹೆಕ್ಟೇರ್"],cmw:["ಸೆಂ.ಮೀ","ಸೆಂಟಿಮೀಟರ್"],quadw:["ಕ್ವಾಡ್ರಾಟ್"]}
}
});
})(window.TB);
