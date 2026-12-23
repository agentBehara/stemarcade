// Haber Process & Fertilisers (equilibrium yield) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points,
// problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,person,pick}=TB;
const ID='haber', tx=TB.tr(ID);
// equilibrium % of ammonia in a 1 : 3 N₂/H₂ mixture (classic Haber data); log-interpolated in T, ln P-interpolated in P
const TT=[300,400,500,600], PP=[10,50,100,300,600], Y=[[14.7,39.4,52.0,71.0,84.2],[3.9,15.3,25.1,47.0,65.2],[1.2,5.6,10.6,26.4,42.2],[0.5,2.3,4.5,13.8,23.1]];
function yld(T,P){ T=clamp(T,300,600); P=clamp(P,10,600); const i=Math.min(2,Math.floor((T-300)/100)), u=(T-TT[i])/100; let j=0; while(j<3&&P>PP[j+1]) j++;
  const v=Math.log(P/PP[j])/Math.log(PP[j+1]/PP[j]), row=k=>Y[k][j]+(Y[k][j+1]-Y[k][j])*v; return Math.exp(Math.log(row(i))+(Math.log(row(i+1))-Math.log(row(i)))*u); }
const rate=T=>Math.exp(-9622*(1/(T+273)-1/723));   // speed compared with 450 °C (Ea ≈ 80 kJ/mol, iron catalyst)
const after=(x,n)=>x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
const starts=(a,list)=>(list||[]).some(w=>a.startsWith(w));
TB.topic({
id:ID, subj:'chem', ord:34,
hint:["pressure"],
route:[{re:'\\byield|rendimiento de(l proceso| amon)|pressure vs\\.? cost|cost of (high )?pressure|trade-?off', kw:'rb', s:8}],
formula:'N₂ + 3H₂ ⇌ 2NH₃ · ΔH = −92 kJ',
params:{ T:{l:'p.T',u:'°C',min:300,max:600,step:10}, P:{l:'p.P',u:'',min:50,max:400,step:10} },
examples:[
  {id:'factory',set:{T:450,P:200}},
  {id:'urea',set:{T:400,P:250}},
  {id:'temp',set:{T:350,P:200}},
  {id:'cost',set:{T:450,P:350}}
],
calc(p){ const y=yld(p.T,p.P); return {y,r:rate(p.T),c:p.P/200,made:y/100*50}; },
vals(p,r){ return [[tx('p.T'),fmt(p.T)+' °C'],[tx('p.P'),fmt(p.P)+' '+tx('u.atm')],[tx('v.y'),fmt(r.y,1)+' %'],[tx('v.r'),fmt(r.r,2)+'×'],[tx('v.c'),fmt(r.c,2)+'×'],[tx('v.made'),fmt(r.made,1)+' t']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const T=fmt(p.T), P=fmt(p.P), out=[], S=(k,v)=>tx('sw.'+k,v), id=['factory','urea','temp','cost'].includes(ex.id)?ex.id:'factory';
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); the verdict pieces are keys too.
  out.push(S('ex_'+id)+' '+S('board',{t:T,p:P}));
  out.push(S('idea'));
  out.push(S('yield',{y:fmt(r.y,1),m:fmt(r.made,1)}));
  const v=[]; if(p.T<400) v.push(S('vTlo')); else if(p.T>500) v.push(S('vThi'));
  if(p.P>300) v.push(S('vPhi')); else if(p.P<120) v.push(S('vPlo'));
  out.push(S(Math.abs(r.r-1)<0.005?'spSame':'sp',{r:fmt(r.r,2)})+' '+S(Math.abs(r.c-1)<0.005?'coSame':'co',{c:fmt(r.c,2)})+' '
    +(v.length?v.join(S('sep')).replace(/^./,x=>x.toUpperCase())+S('dot'):Math.abs(p.T-450)<=30&&Math.abs(p.P-200)<=50?S('real'):S('mid')));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return [tx('t1',{T:fmt(p.T),P:fmt(p.P),y:fmt(r.y,1)}),tx('t2',{T:fmt(p.T),r:fmt(r.r,2)}),tx('t3',{P:fmt(p.P),c:fmt(r.c,2)}),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H);
  label(c,'N₂ + 3H₂ ⇌ 2NH₃ · ΔH = −92 kJ',270,28,THEME.gold,18);
  // yield chart: % ammonia against temperature, one curve per pressure
  const gx=74, gy=74, gw=420, gh=360, X=T=>gx+(T-300)/300*gw, Yp=v=>gy+gh-v/90*gh, rv=t>=999?1:clamp((t%9)/3,0.05,1);
  c.fillStyle=THEME.panel; rr(c,20,52,500,450,14); c.fill();
  c.strokeStyle=THEME.grid; c.lineWidth=1; for(let v=0;v<=90;v+=15){ c.beginPath(); c.moveTo(gx,Yp(v)); c.lineTo(gx+gw,Yp(v)); c.stroke(); }
  c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gy); c.lineTo(gx,gy+gh); c.lineTo(gx+gw,gy+gh); c.stroke();
  c.fillStyle=THEME.ink; c.font='700 13px '+CF; c.textAlign='right'; c.textBaseline='middle'; for(let v=0;v<=90;v+=30) c.fillText(v+'',gx-6,Yp(v));
  c.textAlign='center'; c.textBaseline='top'; for(let T=300;T<=600;T+=100) c.fillText(T+'',X(T),gy+gh+6);
  c.fillText(tx('c.xT'),gx+gw/2,gy+gh+24,gw); c.save(); c.translate(36,gy+gh/2); c.rotate(-Math.PI/2); c.fillText(tx('c.yY'),0,-8,gh); c.restore();
  [100,200,300,400,p.P].forEach((P,k)=>{ const cur=k===4; c.strokeStyle=cur?THEME.gold:THEME.muted; c.lineWidth=cur?4:1.5; c.setLineDash(cur?[]:[5,4]); c.beginPath();
    for(let T=300;T<=300+300*rv+0.1;T+=5){ const x=X(T), y=Yp(yld(T,P)); T===300?c.moveTo(x,y):c.lineTo(x,y); } c.stroke(); c.setLineDash([]);
    if(!cur&&Math.abs(P-p.P)>=30){ c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='left'; c.textBaseline='middle'; c.fillText(P+'',X(530)+2,Yp(yld(530,P))-8); } });
  const px=X(p.T), py=Yp(r.y), pul=7+3*Math.sin(t*4);
  c.strokeStyle=THEME.gold; c.lineWidth=1.5; c.setLineDash([4,4]); c.beginPath(); c.moveTo(px,gy+gh); c.lineTo(px,py); c.lineTo(gx,py); c.stroke(); c.setLineDash([]);
  c.fillStyle=THEME.force; c.beginPath(); c.arc(px,py,pul,0,7); c.fill();
  label(c,fmt(r.y,1)+' % · '+fmt(p.P)+' '+tx('u.atm'),clamp(px+10,150,420),Math.max(gy+14,py-26),THEME.force,15);
  // the example scene (right)
  const sx=540, sy=52, sw=400, sh=300; c.fillStyle=THEME.panel; rr(c,sx,sy,sw,sh,14); c.fill();
  if(ex.id==='factory'){ c.fillStyle='#78909c'; c.fillRect(sx+30,sy+150,140,120); c.fillRect(sx+190,sy+110,60,160); c.fillStyle='#b0bec5'; rr(c,sx+270,sy+80,50,190,20); c.fill();
    c.fillStyle='#546e7a'; c.fillRect(sx+60,sy+90,22,60); for(let i=0;i<4;i++){ const u=(t*0.35+i/4)%1; c.fillStyle='rgba(236,239,241,'+(0.7-0.6*u)+')'; c.beginPath(); c.arc(sx+71+18*u,sy+80-u*60,9+12*u,0,7); c.fill(); }
    for(let i=0;i<4;i++){ const u=((t*0.25+i/4)%1); c.fillStyle='#fff8e1'; rr(c,sx+20+u*360,sy+272,32,20,4); c.fill(); }
    c.fillStyle='#455a64'; c.fillRect(sx+10,sy+290,380,4); label(c,tx('c.plant',{T:fmt(p.T),P:fmt(p.P)}),sx+200,sy+28,THEME.ink,14); }
  else if(ex.id==='urea'){ c.fillStyle='#8d6e63'; c.fillRect(sx+10,sy+200,sw-20,90); const gr=clamp(r.y/40,0.3,1.4);
    for(let i=0;i<9;i++){ const x=sx+40+i*40, h=(30+20*Math.sin(i))*gr*(t>=999?1:clamp((t%9)/5,0.4,1)); c.strokeStyle='#43a047'; c.lineWidth=4; c.beginPath(); c.moveTo(x,sy+200); c.lineTo(x,sy+200-h); c.stroke();
      c.fillStyle='#66bb6a'; c.beginPath(); c.ellipse(x-7,sy+200-h*0.6,8,4,-0.6,0,7); c.ellipse(x+7,sy+200-h*0.8,8,4,0.6,0,7); c.fill(); }
    const fx=sx+60+((t*20)%260); person(c,fx,sy+196,0.9,THEME.ink); c.fillStyle='#eeeeee'; rr(c,fx+10,sy+120,26,30,5); c.fill();
    for(let i=0;i<8;i++){ const u=((t*1.3+i/8)%1); c.fillStyle='#fafafa'; c.beginPath(); c.arc(fx+30+u*40,sy+140+u*58,2.5,0,7); c.fill(); }
    label(c,tx('c.urea'),sx+200,sy+28,THEME.ink,14); }
  else if(ex.id==='temp'){ const f=(p.T-300)/300; c.fillStyle='#eceff1'; rr(c,sx+40,sy+50,30,200,15); c.fill(); c.fillStyle='#e53935'; c.beginPath(); c.arc(sx+55,sy+255,22,0,7); c.fill();
    c.fillRect(sx+47,sy+250-190*f,16,190*f+5); label(c,fmt(p.T)+' °C',sx+110,sy+250-190*f,'#e53935',14);
    const gxx=sx+280, gyy=sy+190, a=Math.PI*(1-clamp(Math.log10(r.r)/2+0.5,0,1)); c.strokeStyle=THEME.muted; c.lineWidth=10; c.beginPath(); c.arc(gxx,gyy,80,Math.PI,2*Math.PI); c.stroke();
    c.strokeStyle=THEME.force; c.lineWidth=5; const wob=0.03*Math.sin(t*6); c.beginPath(); c.moveTo(gxx,gyy); c.lineTo(gxx+70*Math.cos(a+wob),gyy-70*Math.sin(a+wob)); c.stroke();
    label(c,tx('c.speed',{r:fmt(r.r,2)}),gxx,gyy+30,THEME.force,14); label(c,tx('c.trade'),sx+200,sy+28,THEME.ink,14); }
  else { const f=(p.P-50)/350, gxx=sx+110, gyy=sy+160; c.fillStyle='#607d8b'; rr(c,sx+40,sy+190,140,80,10); c.fill(); c.fillStyle='#eceff1'; c.beginPath(); c.arc(gxx,gyy,52,0,7); c.fill();
    c.strokeStyle='#263238'; c.lineWidth=4; const a=Math.PI*1.25-f*Math.PI*1.5+0.04*Math.sin(t*8); c.beginPath(); c.moveTo(gxx,gyy); c.lineTo(gxx+42*Math.cos(a),gyy-42*Math.sin(a)); c.stroke();
    const n=Math.round(2+10*r.c/2); for(let i=0;i<n;i++){ const bob=i===n-1?3*Math.sin(t*3):0; c.fillStyle='#ffca28'; c.beginPath(); c.ellipse(sx+300,sy+262-i*14+bob,40,9,0,0,7); c.fill(); c.strokeStyle='#f57f17'; c.lineWidth=2; c.stroke(); }
    label(c,tx('c.costx',{c:fmt(r.c,2)}),sx+300,Math.max(sy+60,sy+240-n*14),THEME.gold,14); label(c,fmt(p.P)+' '+tx('u.atm'),gxx,gyy+68,THEME.ink,14); }
  readout(c,[tx('c.y',{y:fmt(r.y,1)}),tx('c.r',{r:fmt(r.r,2)}),tx('c.c',{c:fmt(r.c,2)}),tx('c.made',{m:fmt(r.made,1)})],sx,368);
},
problems(p,r){
  const cur={from:true,q:tx('q1',{T:fmt(p.T),P:fmt(p.P),y:fmt(r.y,1)}),steps:[tx('s1a',{y:fmt(r.y,1)}),`${fmt(r.y,1)} ÷ 100 × 50 = ${fmt(r.made,1)}`],ans:fmt(r.made,1)+' t'};
  const a=pick([14,28,56,70]);
  const q2={q:tx('q2',{a}),steps:[tx('s2a'),`${a} × 34 ÷ 28 = ${fmt(a*34/28)}`],ans:fmt(a*34/28)+' t'};
  const b=pick([45,50,100,250]);
  const q3={q:tx('q3',{b}),steps:[tx('s3a'),`${b} × 46 ÷ 100 = ${fmt(b*0.46,1)}`],ans:fmt(b*0.46,1)+' kg'};
  const pp=pick([15,20,25]), left=100-pp, q=pp*left/100;
  const q4={q:tx('q4',{p:pp}),steps:[tx('s4a',{p:pp}),tx('s4b',{p:pp,l:left,q:fmt(q,2)}),`${pp} + ${fmt(q,2)} = ${fmt(pp+q,2)}`],ans:fmt(pp+q,2)+' %'};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){ const KW=x.KW;
  nums.forEach(n=>{ const a=after(x,n);
    if(n.kind==='angle'||/^(°\s*c|℃|celsius)/.test(a)||starts(a,KW.temp)){ setP('T',n.v); n.kind=n.kind||'used'; }
    else if(n.kind==='pressure') setP('P',n.v*n.f/101.325);
    else if(!n.kind&&(n.u==='atm'||starts(a,KW.atm))){ setP('P',n.v); n.kind='used'; } }); },
tests:[
  ["en","Haber process yield at 450 °C and 200 atm in a fertiliser factory","factory",{"T":450,"P":200}],
  ["en","farmer spreading urea on a rice field; the ammonia was made at 400 °C and 250 atm","urea",{"T":400,"P":250}],
  ["en","temperature vs yield trade-off for ammonia at 350 °C","temp",{"T":350}],
  ["en","pressure vs cost: should the ammonia plant run at 350 atm?","cost",{"P":350}],
  ["es","rendimiento del proceso Haber a 450 °C y 200 atm en una fábrica de fertilizantes","factory",{"T":450,"P":200}],
  ["hi","किसान खेत में यूरिया डाल रहा है, अमोनिया 400 °C पर बना","urea",{"T":400}],
  ["te","ఎరువుల కర్మాగారంలో అమ్మోనియా దిగుబడి 450 డిగ్రీలు, 200 వాతావరణ పీడనం","factory",{"T":450,"P":200}],
  ["ta","வெப்பநிலை மற்றும் விளைச்சல் சமரசம்: அம்மோனியா 350 டிகிரி","temp",{"T":350}],
  ["kn","ಹೆಚ್ಚು ಒತ್ತಡದ ವೆಚ್ಚ: ಅಮೋನಿಯಾ ಘಟಕ 350 ವಾತಾವರಣ ಒತ್ತಡ","cost",{"P":350}]
],
i18n:{
 en:{
   "sw.ex_factory":"A fertiliser factory makes ammonia from nitrogen (from the air) and hydrogen.","sw.ex_urea":"Farmers spread urea, a fertiliser made from ammonia.","sw.ex_temp":"Should the ammonia factory run cooler or hotter?","sw.ex_cost":"Should the ammonia factory squeeze the gas harder?","sw.board":"On the board: {t} °C and {p} atm (atmospheres: {p} times normal air pressure).","sw.idea":"Nitrogen + hydrogen ⇌ ammonia runs <b>both ways</b> at once. Making ammonia gives out heat and turns 4 gas molecules into 2, so <b>cooler</b> and <b>higher pressure</b> both give more ammonia. But cooler is slower, and high pressure is costly.","sw.yield":"Here the gas ends up about <b>{y}% ammonia</b>: from 50 tonnes of gas, about {m} tonnes of ammonia in one pass. The rest goes round again.","sw.vTlo":"lots of ammonia, but far too slow: the iron catalyst (the helper that speeds it up) barely works","sw.vThi":"fast, but little ammonia forms","sw.vPhi":"the thick steel and big pumps cost much more and are riskier","sw.vPlo":"cheap to run, but less ammonia","sw.sep":"; ","sw.dot":".","sw.spSame":"Speed: the same as at 450 °C.","sw.sp":"Speed: <b>{r} ×</b> as fast as at 450 °C.","sw.coSame":"Cost of pressure: the same as at 200 atm.","sw.co":"Cost of pressure: <b>{c} ×</b> as much as at 200 atm.","sw.real":"This is close to the real compromise: about 450 °C and 200 atm.","sw.mid":"A middle choice: not too slow, not too costly.","sw.try":"Try it: drag the temperature down and watch the yield climb on the curve while the speed drops.",
  "name":"Haber Process & Fertilisers (equilibrium yield)","short":"N₂ + 3H₂ ⇌ 2NH₃",
  "fsub":"the forward reaction gives out heat and turns 4 gas molecules into 2, so a lower temperature and a higher pressure give more ammonia at equilibrium",
  "idea":"Nitrogen from the air and hydrogen react on an iron catalyst to make ammonia, the starting point of most fertilisers. Le Chatelier says cool and squeeze for a high yield, but cool means slow and squeeze means expensive, so factories choose a compromise near 450 °C and 200 atm.",
  "p.T":"temperature","p.P":"pressure (atm)",
  "ex.factory":"🏭 Fertiliser factory","ex.urea":"🌾 Farmer spreading urea","ex.temp":"🌡️ Temperature vs yield trade-off","ex.cost":"💰 Pressure vs cost",
  "u.atm":"atm",
  "v.y":"ammonia at equilibrium","v.r":"reaction speed vs 450 °C","v.c":"pressure cost vs 200 atm","v.made":"ammonia from gas for 50 t",
  "t1":"At {T} °C and {P} atm the equilibrium mixture is about {y} % ammonia.",
  "t2":"The forward reaction gives out heat (ΔH = −92 kJ), so cooler means more ammonia; but at {T} °C the reaction is about {r}× as fast as at 450 °C.",
  "t3":"4 gas molecules become 2, so higher pressure gives more ammonia; but {P} atm costs about {c}× as much as 200 atm in compressors and thick steel.",
  "t4.factory":"Real plants use about 450 °C, 200 atm and an iron catalyst: a compromise. Only about 15 % reacts in one pass, so the ammonia is cooled to a liquid and the rest of the gas is recycled.",
  "t4.urea":"Ammonia + carbon dioxide → urea, CO(NH₂)₂, which is 46 % nitrogen. A 45 kg bag gives the crop about 21 kg of nitrogen; too much washes into rivers and harms them.",
  "t4.temp":"Ask: why not run at 300 °C for the best yield? (Too slow: the iron catalyst barely works, so the plant would make less ammonia per hour.)",
  "t4.cost":"Ask: why not 1000 atm? (The yield rises, but compressors, energy and thick-walled vessels cost far more and are a bigger safety risk.)",
  "q1":"On the board: at {T} °C and {P} atm the equilibrium yield is {y} %. The gas could make at most 50 tonnes of ammonia. How much is made?",
  "s1a":"ammonia = {y} % of 50 t",
  "q2":"N₂ + 3H₂ → 2NH₃. How many tonnes of ammonia can {a} t of nitrogen make if it all reacts?",
  "s2a":"28 t of N₂ → 2 × 17 = 34 t of NH₃",
  "q3":"A farmer spreads {b} kg of urea, which is 46 % nitrogen. How much nitrogen does the field get?",
  "s3a":"nitrogen = 46 % of the urea",
  "q4":"Only {p} % of the gas turns into ammonia in each pass; the rest is recycled. What total % has reacted after 2 passes?",
  "s4a":"1st pass: {p} %",
  "s4b":"2nd pass: {p} % of the {l} % left = {q} %",
  "c.xT":"temperature (°C)","c.yY":"ammonia at equilibrium (%)","c.plant":"plant: {T} °C, {P} atm","c.urea":"urea → nitrogen for crops","c.speed":"speed {r}× of 450 °C","c.trade":"cooler: more, but slower",
  "c.costx":"cost {c}× of 200 atm","c.y":"yield: {y} %","c.r":"speed: {r}× of 450 °C","c.c":"pressure cost: {c}×","c.made":"from 50 t of gas: {m} t"
 },
 es:{
   "sw.ex_factory":"Una fábrica de fertilizantes produce amoníaco a partir de nitrógeno (del aire) e hidrógeno.","sw.ex_urea":"Los agricultores echan urea, un fertilizante hecho con amoníaco.","sw.ex_temp":"¿La fábrica de amoníaco debería funcionar más fría o más caliente?","sw.ex_cost":"¿La fábrica de amoníaco debería comprimir más el gas?","sw.board":"En la pizarra: {t} °C y {p} atm (atmósferas: {p} veces la presión normal del aire).","sw.idea":"Nitrógeno + hidrógeno ⇌ amoníaco va <b>en los dos sentidos</b> a la vez. Formar amoníaco desprende calor y convierte 4 moléculas de gas en 2, así que <b>más frío</b> y <b>más presión</b> dan más amoníaco. Pero en frío es más lento, y la presión alta es cara.","sw.yield":"Aquí el gas acaba siendo un <b>{y}% de amoníaco</b>: de 50 toneladas de gas salen unas {m} toneladas de amoníaco en una pasada. El resto vuelve a circular.","sw.vTlo":"mucho amoníaco, pero demasiado lento: el catalizador de hierro (el ayudante que lo acelera) apenas funciona","sw.vThi":"rápido, pero se forma poco amoníaco","sw.vPhi":"el acero grueso y las bombas grandes cuestan mucho más y son más arriesgados","sw.vPlo":"barato de mantener, pero menos amoníaco","sw.sep":"; ","sw.dot":".","sw.spSame":"Rapidez: la misma que a 450 °C.","sw.sp":"Rapidez: <b>{r} ×</b> la de 450 °C.","sw.coSame":"Costo de la presión: el mismo que a 200 atm.","sw.co":"Costo de la presión: <b>{c} ×</b> el de 200 atm.","sw.real":"Esto se acerca al punto medio real: unos 450 °C y 200 atm.","sw.mid":"Una opción intermedia: ni muy lenta ni muy cara.","sw.try":"Pruébalo: baja la temperatura y mira cómo sube el rendimiento en la curva mientras baja la rapidez.",
  "name":"Proceso Haber y fertilizantes (rendimiento de equilibrio)","short":"N₂ + 3H₂ ⇌ 2NH₃",
  "fsub":"la reacción directa desprende calor y convierte 4 moléculas de gas en 2, así que a menor temperatura y mayor presión hay más amoníaco en el equilibrio",
  "idea":"El nitrógeno del aire y el hidrógeno reaccionan sobre un catalizador de hierro y forman amoníaco, base de casi todos los fertilizantes. Le Chatelier dice: enfría y comprime para más rendimiento; pero frío es lento y presión es caro, así que las fábricas eligen un término medio cerca de 450 °C y 200 atm.",
  "p.T":"temperatura","p.P":"presión (atm)",
  "ex.factory":"🏭 Fábrica de fertilizantes","ex.urea":"🌾 Agricultor esparciendo urea","ex.temp":"🌡️ Temperatura contra rendimiento","ex.cost":"💰 Presión contra costo",
  "u.atm":"atm",
  "v.y":"amoníaco en el equilibrio","v.r":"rapidez frente a 450 °C","v.c":"costo de la presión frente a 200 atm","v.made":"amoníaco con gas para 50 t",
  "t1":"A {T} °C y {P} atm la mezcla en equilibrio tiene cerca de {y} % de amoníaco.",
  "t2":"La reacción directa desprende calor (ΔH = −92 kJ): más frío da más amoníaco, pero a {T} °C la reacción va unas {r} veces tan rápido como a 450 °C.",
  "t3":"4 moléculas de gas pasan a 2: más presión da más amoníaco, pero {P} atm cuesta unas {c} veces lo de 200 atm en compresores y acero grueso.",
  "t4.factory":"Las plantas reales usan unos 450 °C, 200 atm y catalizador de hierro: un término medio. Solo reacciona cerca del 15 % en cada paso; el amoníaco se enfría hasta líquido y el resto del gas se recicla.",
  "t4.urea":"Amoníaco + dióxido de carbono → urea, CO(NH₂)₂, con 46 % de nitrógeno. Un saco de 45 kg aporta unos 21 kg de nitrógeno; el exceso llega a los ríos y los daña.",
  "t4.temp":"Pregunta: ¿por qué no trabajar a 300 °C para el mejor rendimiento? (Demasiado lento: el catalizador casi no actúa y la planta haría menos amoníaco por hora.)",
  "t4.cost":"Pregunta: ¿por qué no 1000 atm? (Sube el rendimiento, pero compresores, energía y recipientes gruesos cuestan mucho más y son más peligrosos.)",
  "q1":"En la pizarra: a {T} °C y {P} atm el rendimiento de equilibrio es {y} %. El gas podría dar como máximo 50 toneladas de amoníaco. ¿Cuánto se obtiene?",
  "s1a":"amoníaco = {y} % de 50 t",
  "q2":"N₂ + 3H₂ → 2NH₃. ¿Cuántas toneladas de amoníaco se obtienen con {a} t de nitrógeno si reacciona todo?",
  "s2a":"28 t de N₂ → 2 × 17 = 34 t de NH₃",
  "q3":"Un agricultor esparce {b} kg de urea, que tiene 46 % de nitrógeno. ¿Cuánto nitrógeno recibe el campo?",
  "s3a":"nitrógeno = 46 % de la urea",
  "q4":"Solo el {p} % del gas se convierte en amoníaco en cada paso; el resto se recicla. ¿Qué % total ha reaccionado tras 2 pasos?",
  "s4a":"1.er paso: {p} %",
  "s4b":"2.º paso: {p} % del {l} % restante = {q} %",
  "c.xT":"temperatura (°C)","c.yY":"amoníaco en equilibrio (%)","c.plant":"planta: {T} °C, {P} atm","c.urea":"urea → nitrógeno para cultivos","c.speed":"rapidez {r}× de 450 °C","c.trade":"más frío: más, pero lento",
  "c.costx":"costo {c}× de 200 atm","c.y":"rendimiento: {y} %","c.r":"rapidez: {r}× de 450 °C","c.c":"costo de presión: {c}×","c.made":"con 50 t de gas: {m} t"
 },
 hi:{
   "sw.ex_factory":"एक उर्वरक कारख़ाना नाइट्रोजन (हवा से) और हाइड्रोजन से अमोनिया बनाता है।","sw.ex_urea":"किसान यूरिया डालते हैं, जो अमोनिया से बना उर्वरक है।","sw.ex_temp":"क्या अमोनिया कारख़ाने को कम ताप पर चलाना चाहिए या ज़्यादा पर?","sw.ex_cost":"क्या अमोनिया कारख़ाने को गैस और ज़्यादा दबानी चाहिए?","sw.board":"बोर्ड पर: {t} °C और {p} वायुमंडल (सामान्य वायु दाब का {p} गुना)।","sw.idea":"नाइट्रोजन + हाइड्रोजन ⇌ अमोनिया एक साथ <b>दोनों दिशाओं</b> में चलता है। अमोनिया बनने में ऊष्मा निकलती है और गैस के 4 अणु 2 बन जाते हैं, इसलिए <b>कम ताप</b> और <b>ज़्यादा दाब</b> दोनों से ज़्यादा अमोनिया मिलता है। पर कम ताप पर यह धीमा है, और ऊँचा दाब महँगा है।","sw.yield":"यहाँ गैस में आख़िर में लगभग <b>{y}% अमोनिया</b> होता है: 50 टन गैस से एक बार में लगभग {m} टन अमोनिया। बाकी गैस फिर से घुमाई जाती है।","sw.vTlo":"बहुत अमोनिया, पर बहुत ही धीमा: लोहे का उत्प्रेरक (गति बढ़ाने वाला सहायक) मुश्किल से काम करता है","sw.vThi":"तेज़, पर कम अमोनिया बनता है","sw.vPhi":"मोटा इस्पात और बड़े पंप बहुत महँगे और ज़्यादा जोखिम भरे हैं","sw.vPlo":"चलाना सस्ता, पर कम अमोनिया","sw.sep":"; ","sw.dot":"।","sw.spSame":"गति: 450 °C जितनी ही।","sw.sp":"गति: 450 °C की तुलना में <b>{r} ×</b>।","sw.coSame":"दाब की लागत: 200 वायुमंडल जितनी ही।","sw.co":"दाब की लागत: 200 वायुमंडल की तुलना में <b>{c} ×</b>।","sw.real":"यह असली समझौते के क़रीब है: लगभग 450 °C और 200 वायुमंडल।","sw.mid":"बीच का चुनाव: न बहुत धीमा, न बहुत महँगा।","sw.try":"करके देखो: ताप घटाओ और देखो कि वक्र पर उपज बढ़ती है जबकि गति घटती है।",
  "name":"हेबर प्रक्रम और उर्वरक (साम्य उपज)","short":"N₂ + 3H₂ ⇌ 2NH₃",
  "fsub":"अग्र अभिक्रिया ऊष्मा छोड़ती है और गैस के 4 अणुओं को 2 में बदलती है, इसलिए कम ताप और अधिक दाब पर साम्य में अमोनिया अधिक बनती है",
  "idea":"हवा की नाइट्रोजन और हाइड्रोजन लोहे के उत्प्रेरक पर अभिक्रिया करके अमोनिया बनाती हैं, जिससे अधिकतर उर्वरक बनते हैं। ला-शातेलिए के अनुसार अधिक उपज के लिए ठंडा करो और दबाओ; पर ठंडा मतलब धीमा और अधिक दाब मतलब महँगा, इसलिए कारखाने लगभग 450 °C और 200 वायुमंडल का समझौता चुनते हैं।",
  "p.T":"ताप","p.P":"दाब (वायुमंडल)",
  "ex.factory":"🏭 उर्वरक कारखाना","ex.urea":"🌾 खेत में यूरिया डालता किसान","ex.temp":"🌡️ ताप और उपज का समझौता","ex.cost":"💰 दाब और लागत",
  "u.atm":"वायुमंडल",
  "v.y":"साम्य पर अमोनिया","v.r":"450 °C की तुलना में गति","v.c":"200 वायुमंडल की तुलना में दाब की लागत","v.made":"50 टन वाली गैस से अमोनिया",
  "t1":"{T} °C और {P} वायुमंडल पर साम्य मिश्रण में लगभग {y} % अमोनिया है।",
  "t2":"अग्र अभिक्रिया ऊष्मा छोड़ती है (ΔH = −92 kJ), इसलिए ठंडे में अमोनिया अधिक; पर {T} °C पर अभिक्रिया 450 °C की तुलना में लगभग {r} गुना तेज़ है।",
  "t3":"गैस के 4 अणु 2 बनते हैं, इसलिए अधिक दाब पर अमोनिया अधिक; पर {P} वायुमंडल पर कंप्रेसर और मोटे इस्पात का खर्च 200 वायुमंडल से लगभग {c} गुना है।",
  "t4.factory":"असली कारखाने लगभग 450 °C, 200 वायुमंडल और लोहे का उत्प्रेरक लेते हैं: एक समझौता। एक बार में केवल लगभग 15 % अभिक्रिया करती है, इसलिए अमोनिया को ठंडा करके द्रव बनाते हैं और बची गैस दोबारा भेजते हैं।",
  "t4.urea":"अमोनिया + कार्बन डाइऑक्साइड → यूरिया, CO(NH₂)₂, जिसमें 46 % नाइट्रोजन है। 45 किलो की बोरी फ़सल को लगभग 21 किलो नाइट्रोजन देती है; अधिक डालने पर वह बहकर नदियों को नुकसान पहुँचाती है।",
  "t4.temp":"पूछें: सबसे अच्छी उपज के लिए 300 °C पर क्यों नहीं चलाते? (बहुत धीमा: लोहे का उत्प्रेरक मुश्किल से काम करता है, इसलिए प्रति घंटा कम अमोनिया बनेगी।)",
  "t4.cost":"पूछें: 1000 वायुमंडल क्यों नहीं? (उपज बढ़ेगी, पर कंप्रेसर, ऊर्जा और मोटी दीवार वाले पात्र बहुत महँगे और अधिक खतरनाक हैं।)",
  "q1":"बोर्ड पर: {T} °C और {P} वायुमंडल पर साम्य उपज {y} % है। गैस से अधिक से अधिक 50 टन अमोनिया बन सकती है। कितनी बनती है?",
  "s1a":"अमोनिया = 50 t का {y} %",
  "q2":"N₂ + 3H₂ → 2NH₃। यदि {a} t नाइट्रोजन पूरी अभिक्रिया करे तो कितने टन अमोनिया बनेगी?",
  "s2a":"28 t N₂ → 2 × 17 = 34 t NH₃",
  "q3":"एक किसान {b} kg यूरिया डालता है, जिसमें 46 % नाइट्रोजन है। खेत को कितनी नाइट्रोजन मिलती है?",
  "s3a":"नाइट्रोजन = यूरिया का 46 %",
  "q4":"हर बार गैस का केवल {p} % अमोनिया बनता है; बाकी दोबारा भेजी जाती है। 2 बार के बाद कुल कितने % ने अभिक्रिया की?",
  "s4a":"पहली बार: {p} %",
  "s4b":"दूसरी बार: बचे {l} % का {p} % = {q} %",
  "c.xT":"ताप (°C)","c.yY":"साम्य पर अमोनिया (%)","c.plant":"संयंत्र: {T} °C, {P} वायुमंडल","c.urea":"यूरिया → फ़सल के लिए नाइट्रोजन","c.speed":"गति: 450 °C का {r} गुना","c.trade":"ठंडा: अधिक, पर धीमा",
  "c.costx":"लागत: 200 वायुमंडल का {c} गुना","c.y":"उपज: {y} %","c.r":"गति: 450 °C का {r} गुना","c.c":"दाब की लागत: {c} गुना","c.made":"50 t गैस से: {m} t"
 },
 te:{
   "sw.ex_factory":"ఒక ఎరువుల కర్మాగారం నైట్రోజన్ (గాలి నుంచి), హైడ్రోజన్‌ల నుంచి అమ్మోనియా తయారుచేస్తుంది.","sw.ex_urea":"రైతులు యూరియా చల్లుతారు, అది అమ్మోనియాతో చేసిన ఎరువు.","sw.ex_temp":"అమ్మోనియా కర్మాగారం తక్కువ ఉష్ణోగ్రతలో నడవాలా, ఎక్కువలోనా?","sw.ex_cost":"అమ్మోనియా కర్మాగారం వాయువును ఇంకా గట్టిగా నొక్కాలా?","sw.board":"బోర్డుపై: {t} °C, {p} వాతావరణాలు (సాధారణ గాలి పీడనానికి {p} రెట్లు).","sw.idea":"నైట్రోజన్ + హైడ్రోజన్ ⇌ అమ్మోనియా ఒకేసారి <b>రెండు దిశల్లో</b> జరుగుతుంది. అమ్మోనియా ఏర్పడినప్పుడు ఉష్ణం విడుదలవుతుంది, 4 వాయు అణువులు 2 అవుతాయి, కాబట్టి <b>తక్కువ ఉష్ణోగ్రత</b>, <b>ఎక్కువ పీడనం</b> రెండూ ఎక్కువ అమ్మోనియా ఇస్తాయి. కానీ తక్కువ ఉష్ణోగ్రతలో నెమ్మది, ఎక్కువ పీడనం ఖరీదు.","sw.yield":"ఇక్కడ వాయువు చివరికి సుమారు <b>{y}% అమ్మోనియా</b> అవుతుంది: 50 టన్నుల వాయువు నుంచి ఒక విడతలో సుమారు {m} టన్నుల అమ్మోనియా. మిగతాది మళ్లీ తిరిగి వెళ్తుంది.","sw.vTlo":"చాలా అమ్మోనియా, కానీ మరీ నెమ్మది: ఇనుప ఉత్ప్రేరకం (వేగం పెంచే సహాయకం) దాదాపు పనిచేయదు","sw.vThi":"వేగంగా, కానీ తక్కువ అమ్మోనియా ఏర్పడుతుంది","sw.vPhi":"మందపాటి ఉక్కు, పెద్ద పంపులు చాలా ఖరీదు, ఎక్కువ ప్రమాదకరం","sw.vPlo":"నడపడం చౌక, కానీ తక్కువ అమ్మోనియా","sw.sep":"; ","sw.dot":".","sw.spSame":"వేగం: 450 °C వద్ద ఉన్నంతే.","sw.sp":"వేగం: 450 °C ఉష్ణోగ్రతతో పోలిస్తే <b>{r} ×</b>.","sw.coSame":"పీడన ఖర్చు: 200 వాతావరణాల వద్ద ఉన్నంతే.","sw.co":"పీడన ఖర్చు: 200 వాతావరణాలతో పోలిస్తే <b>{c} ×</b>.","sw.real":"ఇది నిజమైన రాజీకి దగ్గరగా ఉంది: సుమారు 450 °C, 200 వాతావరణాలు.","sw.mid":"మధ్యస్థ ఎంపిక: మరీ నెమ్మదీ కాదు, మరీ ఖరీదూ కాదు.","sw.try":"ప్రయత్నించు: ఉష్ణోగ్రతను తగ్గించి, వేగం తగ్గుతుండగా వక్రంపై దిగుబడి పెరగడం చూడు.",
  "name":"హేబర్ పద్ధతి, ఎరువులు (సమతాస్థితి దిగుబడి)","short":"N₂ + 3H₂ ⇌ 2NH₃",
  "fsub":"ముందుకు చర్య ఉష్ణాన్ని విడుదల చేస్తుంది, 4 వాయు అణువులను 2 గా మారుస్తుంది; కాబట్టి తక్కువ ఉష్ణోగ్రత, ఎక్కువ పీడనం వద్ద సమతాస్థితిలో అమ్మోనియా ఎక్కువ",
  "idea":"గాలిలోని నైట్రోజన్, హైడ్రోజన్ ఇనుప ఉత్ప్రేరకంపై చర్య జరిపి అమ్మోనియా ఏర్పరుస్తాయి; చాలా ఎరువులకు అదే మొదలు. లీ-షాట్లియర్ ప్రకారం ఎక్కువ దిగుబడికి చల్లబరచి నొక్కాలి; కానీ చల్లదనం అంటే నెమ్మది, ఎక్కువ పీడనం అంటే ఖర్చు, కాబట్టి కర్మాగారాలు సుమారు 450 °C, 200 వాతావరణ పీడనం అనే రాజీని ఎంచుకుంటాయి.",
  "p.T":"ఉష్ణోగ్రత","p.P":"పీడనం (వాతావరణాలు)",
  "ex.factory":"🏭 ఎరువుల కర్మాగారం","ex.urea":"🌾 పొలంలో యూరియా చల్లుతున్న రైతు","ex.temp":"🌡️ ఉష్ణోగ్రత, దిగుబడి రాజీ","ex.cost":"💰 పీడనం, ఖర్చు",
  "u.atm":"వాతావరణాలు",
  "v.y":"సమతాస్థితిలో అమ్మోనియా","v.r":"450 °C తో పోలిస్తే వేగం","v.c":"200 వాతావరణాలతో పోలిస్తే పీడన ఖర్చు","v.made":"50 టన్నుల వాయువు నుంచి అమ్మోనియా",
  "t1":"{T} °C, {P} వాతావరణాల వద్ద సమతాస్థితి మిశ్రమంలో సుమారు {y} % అమ్మోనియా ఉంటుంది.",
  "t2":"ముందుకు చర్య ఉష్ణం విడుదల చేస్తుంది (ΔH = −92 kJ): చల్లగా ఉంటే అమ్మోనియా ఎక్కువ; కానీ {T} °C వద్ద చర్య 450 °C కంటే సుమారు {r} రెట్లు వేగం.",
  "t3":"4 వాయు అణువులు 2 అవుతాయి, కాబట్టి ఎక్కువ పీడనంలో అమ్మోనియా ఎక్కువ; కానీ {P} వాతావరణాలకు కంప్రెసర్లు, మందపాటి ఉక్కు ఖర్చు 200 కంటే సుమారు {c} రెట్లు.",
  "t4.factory":"నిజమైన కర్మాగారాలు సుమారు 450 °C, 200 వాతావరణాలు, ఇనుప ఉత్ప్రేరకం వాడతాయి: ఇది రాజీ. ఒకసారికి సుమారు 15 % మాత్రమే చర్య జరుపుతుంది; అమ్మోనియాను చల్లబరచి ద్రవంగా తీసి, మిగతా వాయువును మళ్లీ పంపుతారు.",
  "t4.urea":"అమ్మోనియా + కార్బన్ డయాక్సైడ్ → యూరియా, CO(NH₂)₂, అందులో 46 % నైట్రోజన్. 45 కిలోల బస్తా పంటకు సుమారు 21 కిలోల నైట్రోజన్ ఇస్తుంది; ఎక్కువైతే నదుల్లోకి కొట్టుకుపోయి హాని చేస్తుంది.",
  "t4.temp":"అడగండి: ఉత్తమ దిగుబడికి 300 °C వద్ద ఎందుకు నడపరు? (చాలా నెమ్మది: ఇనుప ఉత్ప్రేరకం సరిగా పనిచేయదు, గంటకు తక్కువ అమ్మోనియా వస్తుంది.)",
  "t4.cost":"అడగండి: 1000 వాతావరణాలు ఎందుకు కాదు? (దిగుబడి పెరుగుతుంది, కానీ కంప్రెసర్లు, శక్తి, మందపాటి గోడల పాత్రలు చాలా ఖరీదు, ప్రమాదం కూడా ఎక్కువ.)",
  "q1":"బోర్డుపై: {T} °C, {P} వాతావరణాల వద్ద సమతాస్థితి దిగుబడి {y} %. వాయువు నుంచి గరిష్ఠంగా 50 టన్నుల అమ్మోనియా రావచ్చు. ఎంత వస్తుంది?",
  "s1a":"అమ్మోనియా = 50 t లో {y} %",
  "q2":"N₂ + 3H₂ → 2NH₃. {a} t నైట్రోజన్ మొత్తం చర్య జరిపితే ఎన్ని టన్నుల అమ్మోనియా వస్తుంది?",
  "s2a":"28 t N₂ → 2 × 17 = 34 t NH₃",
  "q3":"ఒక రైతు {b} kg యూరియా చల్లుతాడు; అందులో 46 % నైట్రోజన్. పొలానికి ఎంత నైట్రోజన్ అందుతుంది?",
  "s3a":"నైట్రోజన్ = యూరియాలో 46 %",
  "q4":"ప్రతిసారి వాయువులో {p} % మాత్రమే అమ్మోనియా అవుతుంది; మిగతాది మళ్లీ పంపుతారు. 2 సార్ల తర్వాత మొత్తం ఎంత % చర్య జరిపింది?",
  "s4a":"1వ సారి: {p} %",
  "s4b":"2వ సారి: మిగిలిన {l} % లో {p} % = {q} %",
  "c.xT":"ఉష్ణోగ్రత (°C)","c.yY":"సమతాస్థితిలో అమ్మోనియా (%)","c.plant":"కర్మాగారం: {T} °C, {P} వాతావరణాలు","c.urea":"యూరియా → పంటకు నైట్రోజన్","c.speed":"వేగం: 450 °C కి {r} రెట్లు","c.trade":"చల్లగా: ఎక్కువ, కానీ నెమ్మది",
  "c.costx":"ఖర్చు: 200 కి {c} రెట్లు","c.y":"దిగుబడి: {y} %","c.r":"వేగం: 450 °C కి {r} రెట్లు","c.c":"పీడన ఖర్చు: {c} రెట్లు","c.made":"50 t వాయువు నుంచి: {m} t"
 },
 ta:{
   "sw.ex_factory":"ஒரு உரத் தொழிற்சாலை நைட்ரஜனிலிருந்தும் (காற்றிலிருந்து) ஹைட்ரஜனிலிருந்தும் அம்மோனியா தயாரிக்கிறது.","sw.ex_urea":"விவசாயிகள் யூரியாவைத் தூவுகிறார்கள், அது அம்மோனியாவிலிருந்து செய்த உரம்.","sw.ex_temp":"அம்மோனியா தொழிற்சாலை குளிர்ச்சியாக இயங்க வேண்டுமா, சூடாகவா?","sw.ex_cost":"அம்மோனியா தொழிற்சாலை வாயுவை இன்னும் அதிகமாக அழுத்த வேண்டுமா?","sw.board":"பலகையில்: {t} °C, {p} வளிமண்டலம் (சாதாரணக் காற்று அழுத்தத்தின் {p} மடங்கு).","sw.idea":"நைட்ரஜன் + ஹைட்ரஜன் ⇌ அம்மோனியா ஒரே நேரத்தில் <b>இரு திசைகளிலும்</b> நடக்கிறது. அம்மோனியா உருவாகும்போது வெப்பம் வெளியாகிறது, 4 வாயு மூலக்கூறுகள் 2 ஆகின்றன, எனவே <b>குறைந்த வெப்பநிலையும்</b> <b>அதிக அழுத்தமும்</b> அதிக அம்மோனியா தருகின்றன. ஆனால் குளிர்ச்சியில் வினை மெதுவானது, அதிக அழுத்தம் செலவானது.","sw.yield":"இங்கே வாயு இறுதியில் சுமார் <b>{y}% அம்மோனியா</b> ஆகிறது: 50 டன் வாயுவிலிருந்து ஒரு சுற்றில் சுமார் {m} டன் அம்மோனியா. மீதி மீண்டும் சுற்றி வருகிறது.","sw.vTlo":"நிறைய அம்மோனியா, ஆனால் மிக மிக மெதுவு: இரும்பு வினையூக்கி (வேகப்படுத்தும் உதவியாளர்) அரிதாகவே வேலை செய்கிறது","sw.vThi":"வேகம், ஆனால் குறைவான அம்மோனியா உருவாகிறது","sw.vPhi":"தடித்த எஃகும் பெரிய பம்புகளும் அதிகச் செலவானவை, அதிக அபாயமானவை","sw.vPlo":"இயக்கச் செலவு குறைவு, ஆனால் குறைவான அம்மோனியா","sw.sep":"; ","sw.dot":".","sw.spSame":"வேகம்: 450 °C வெப்பநிலையில் உள்ள அளவே.","sw.sp":"வேகம்: 450 °C வெப்பநிலையுடன் ஒப்பிட <b>{r} ×</b>.","sw.coSame":"அழுத்தச் செலவு: 200 வளிமண்டலத்தில் உள்ள அளவே.","sw.co":"அழுத்தச் செலவு: 200 வளிமண்டலத்துடன் ஒப்பிட <b>{c} ×</b>.","sw.real":"இது உண்மையான சமரசத்துக்கு அருகில் உள்ளது: சுமார் 450 °C, 200 வளிமண்டலம்.","sw.mid":"நடுத்தரத் தேர்வு: அதிக மெதுவுமில்லை, அதிகச் செலவுமில்லை.","sw.try":"செய்து பார்: வெப்பநிலையைக் குறைத்து, வேகம் குறையும்போது வளைவில் விளைச்சல் ஏறுவதைப் பார்.",
  "name":"ஹேபர் முறையும் உரங்களும் (சமநிலை விளைச்சல்)","short":"N₂ + 3H₂ ⇌ 2NH₃",
  "fsub":"முன்னோக்கு வினை வெப்பத்தை வெளியிடுகிறது, 4 வாயு மூலக்கூறுகளை 2 ஆக்குகிறது; எனவே குறைந்த வெப்பநிலையிலும் அதிக அழுத்தத்திலும் சமநிலையில் அம்மோனியா அதிகம்",
  "idea":"காற்றிலுள்ள நைட்ரஜனும் ஹைட்ரஜனும் இரும்பு வினையூக்கியின் மேல் வினைபுரிந்து அம்மோனியா தருகின்றன; பெரும்பாலான உரங்களுக்கு இதுவே தொடக்கம். லே சாட்லியர் கொள்கைப்படி அதிக விளைச்சலுக்குக் குளிர்வித்து அழுத்த வேண்டும்; ஆனால் குளிர் என்றால் மெதுவு, அதிக அழுத்தம் என்றால் செலவு; எனவே தொழிற்சாலைகள் சுமார் 450 °C, 200 வளிமண்டலம் என்ற சமரசத்தைத் தேர்வு செய்கின்றன.",
  "p.T":"வெப்பநிலை","p.P":"அழுத்தம் (வளிமண்டலம்)",
  "ex.factory":"🏭 உரத் தொழிற்சாலை","ex.urea":"🌾 வயலில் யூரியா தூவும் விவசாயி","ex.temp":"🌡️ வெப்பநிலை, விளைச்சல் சமரசம்","ex.cost":"💰 அழுத்தமும் செலவும்",
  "u.atm":"வளிமண்டலம்",
  "v.y":"சமநிலையில் அம்மோனியா","v.r":"450 °C உடன் ஒப்பிட வேகம்","v.c":"200 வளிமண்டலத்துடன் ஒப்பிட அழுத்தச் செலவு","v.made":"50 டன் வாயுவிலிருந்து அம்மோனியா",
  "t1":"{T} °C, {P} வளிமண்டலத்தில் சமநிலைக் கலவையில் சுமார் {y} % அம்மோனியா உள்ளது.",
  "t2":"முன்னோக்கு வினை வெப்பம் வெளியிடுகிறது (ΔH = −92 kJ): குளிர்ந்தால் அம்மோனியா அதிகம்; ஆனால் {T} °C இல் வினை 450 °C ஐவிடச் சுமார் {r} மடங்கு வேகம்.",
  "t3":"4 வாயு மூலக்கூறுகள் 2 ஆகின்றன; எனவே அதிக அழுத்தத்தில் அம்மோனியா அதிகம்; ஆனால் {P} வளிமண்டலத்துக்கு அமுக்கிகள், தடித்த எஃகு செலவு 200 ஐவிடச் சுமார் {c} மடங்கு.",
  "t4.factory":"உண்மையான ஆலைகள் சுமார் 450 °C, 200 வளிமண்டலம், இரும்பு வினையூக்கி பயன்படுத்துகின்றன: இது சமரசம். ஒரு சுற்றில் சுமார் 15 % மட்டுமே வினைபுரிகிறது; அம்மோனியாவைக் குளிர்வித்துத் திரவமாக்கி, மீதி வாயுவை மீண்டும் அனுப்புகிறார்கள்.",
  "t4.urea":"அம்மோனியா + கார்பன் டைஆக்சைடு → யூரியா, CO(NH₂)₂; அதில் 46 % நைட்ரஜன். 45 கிலோ மூட்டை பயிருக்குச் சுமார் 21 கிலோ நைட்ரஜன் தருகிறது; அதிகமானால் ஆறுகளில் கலந்து தீங்கு செய்கிறது.",
  "t4.temp":"கேளுங்கள்: சிறந்த விளைச்சலுக்கு 300 °C இல் ஏன் இயக்குவதில்லை? (மிக மெதுவு: இரும்பு வினையூக்கி சரியாக வேலை செய்யாது; மணிக்குக் குறைந்த அம்மோனியாவே கிடைக்கும்.)",
  "t4.cost":"கேளுங்கள்: 1000 வளிமண்டலம் ஏன் இல்லை? (விளைச்சல் கூடும்; ஆனால் அமுக்கிகள், ஆற்றல், தடித்த சுவர் கலன்கள் மிகச் செலவானவை, ஆபத்தும் அதிகம்.)",
  "q1":"பலகையில்: {T} °C, {P} வளிமண்டலத்தில் சமநிலை விளைச்சல் {y} %. வாயுவிலிருந்து அதிகபட்சம் 50 டன் அம்மோனியா கிடைக்கலாம். எவ்வளவு கிடைக்கும்?",
  "s1a":"அம்மோனியா = 50 t இல் {y} %",
  "q2":"N₂ + 3H₂ → 2NH₃. {a} t நைட்ரஜன் முழுவதும் வினைபுரிந்தால் எத்தனை டன் அம்மோனியா கிடைக்கும்?",
  "s2a":"28 t N₂ → 2 × 17 = 34 t NH₃",
  "q3":"ஒரு விவசாயி {b} kg யூரியா தூவுகிறார்; அதில் 46 % நைட்ரஜன். வயலுக்கு எவ்வளவு நைட்ரஜன் கிடைக்கும்?",
  "s3a":"நைட்ரஜன் = யூரியாவில் 46 %",
  "q4":"ஒவ்வொரு சுற்றிலும் வாயுவில் {p} % மட்டுமே அம்மோனியா ஆகிறது; மீதி மீண்டும் அனுப்பப்படுகிறது. 2 சுற்றுகளுக்குப் பின் மொத்தம் எத்தனை % வினைபுரிந்தது?",
  "s4a":"1வது சுற்று: {p} %",
  "s4b":"2வது சுற்று: மீதி {l} % இல் {p} % = {q} %",
  "c.xT":"வெப்பநிலை (°C)","c.yY":"சமநிலையில் அம்மோனியா (%)","c.plant":"ஆலை: {T} °C, {P} வளிமண்டலம்","c.urea":"யூரியா → பயிருக்கு நைட்ரஜன்","c.speed":"வேகம்: 450 °C இன் {r} மடங்கு","c.trade":"குளிர்: அதிகம், ஆனால் மெதுவு",
  "c.costx":"செலவு: 200 இன் {c} மடங்கு","c.y":"விளைச்சல்: {y} %","c.r":"வேகம்: 450 °C இன் {r} மடங்கு","c.c":"அழுத்தச் செலவு: {c} மடங்கு","c.made":"50 t வாயுவிலிருந்து: {m} t"
 },
 kn:{
   "sw.ex_factory":"ಒಂದು ರಸಗೊಬ್ಬರ ಕಾರ್ಖಾನೆ ನೈಟ್ರೋಜನ್ (ಗಾಳಿಯಿಂದ) ಮತ್ತು ಹೈಡ್ರೋಜನ್‌ನಿಂದ ಅಮೋನಿಯಾ ತಯಾರಿಸುತ್ತದೆ.","sw.ex_urea":"ರೈತರು ಯೂರಿಯಾ ಹರಡುತ್ತಾರೆ, ಅದು ಅಮೋನಿಯಾದಿಂದ ಮಾಡಿದ ರಸಗೊಬ್ಬರ.","sw.ex_temp":"ಅಮೋನಿಯಾ ಕಾರ್ಖಾನೆ ತಂಪಾಗಿ ನಡೆಯಬೇಕೇ, ಬಿಸಿಯಾಗಿಯೇ?","sw.ex_cost":"ಅಮೋನಿಯಾ ಕಾರ್ಖಾನೆ ಅನಿಲವನ್ನು ಇನ್ನಷ್ಟು ಒತ್ತಬೇಕೇ?","sw.board":"ಫಲಕದಲ್ಲಿ: {t} °C ಮತ್ತು {p} ವಾತಾವರಣ (ಸಾಮಾನ್ಯ ಗಾಳಿಯ ಒತ್ತಡದ {p} ಪಟ್ಟು).","sw.idea":"ನೈಟ್ರೋಜನ್ + ಹೈಡ್ರೋಜನ್ ⇌ ಅಮೋನಿಯಾ ಏಕಕಾಲದಲ್ಲಿ <b>ಎರಡೂ ದಿಕ್ಕುಗಳಲ್ಲಿ</b> ನಡೆಯುತ್ತದೆ. ಅಮೋನಿಯಾ ಉಂಟಾಗುವಾಗ ಶಾಖ ಹೊರಬರುತ್ತದೆ, 4 ಅನಿಲ ಅಣುಗಳು 2 ಆಗುತ್ತವೆ, ಆದ್ದರಿಂದ <b>ಕಡಿಮೆ ತಾಪ</b> ಮತ್ತು <b>ಹೆಚ್ಚು ಒತ್ತಡ</b> ಎರಡೂ ಹೆಚ್ಚು ಅಮೋನಿಯಾ ಕೊಡುತ್ತವೆ. ಆದರೆ ತಂಪಿನಲ್ಲಿ ನಿಧಾನ, ಹೆಚ್ಚು ಒತ್ತಡ ದುಬಾರಿ.","sw.yield":"ಇಲ್ಲಿ ಅನಿಲ ಕೊನೆಗೆ ಸುಮಾರು <b>{y}% ಅಮೋನಿಯಾ</b> ಆಗುತ್ತದೆ: 50 ಟನ್ ಅನಿಲದಿಂದ ಒಂದು ಸುತ್ತಿನಲ್ಲಿ ಸುಮಾರು {m} ಟನ್ ಅಮೋನಿಯಾ. ಉಳಿದದ್ದು ಮತ್ತೆ ಸುತ್ತಿ ಬರುತ್ತದೆ.","sw.vTlo":"ತುಂಬಾ ಅಮೋನಿಯಾ, ಆದರೆ ಅತಿ ನಿಧಾನ: ಕಬ್ಬಿಣದ ವೇಗವರ್ಧಕ (ವೇಗ ಹೆಚ್ಚಿಸುವ ಸಹಾಯಕ) ಅಷ್ಟೇನೂ ಕೆಲಸ ಮಾಡುವುದಿಲ್ಲ","sw.vThi":"ವೇಗ, ಆದರೆ ಕಡಿಮೆ ಅಮೋನಿಯಾ ಉಂಟಾಗುತ್ತದೆ","sw.vPhi":"ದಪ್ಪ ಉಕ್ಕು ಮತ್ತು ದೊಡ್ಡ ಪಂಪುಗಳು ತುಂಬಾ ದುಬಾರಿ, ಹೆಚ್ಚು ಅಪಾಯಕಾರಿ","sw.vPlo":"ನಡೆಸಲು ಅಗ್ಗ, ಆದರೆ ಕಡಿಮೆ ಅಮೋನಿಯಾ","sw.sep":"; ","sw.dot":".","sw.spSame":"ವೇಗ: 450 °C ತಾಪದಲ್ಲಿರುವಷ್ಟೇ.","sw.sp":"ವೇಗ: 450 °C ತಾಪಕ್ಕೆ ಹೋಲಿಸಿದರೆ <b>{r} ×</b>.","sw.coSame":"ಒತ್ತಡದ ವೆಚ್ಚ: 200 ವಾತಾವರಣದಲ್ಲಿರುವಷ್ಟೇ.","sw.co":"ಒತ್ತಡದ ವೆಚ್ಚ: 200 ವಾತಾವರಣಕ್ಕೆ ಹೋಲಿಸಿದರೆ <b>{c} ×</b>.","sw.real":"ಇದು ನಿಜವಾದ ರಾಜಿಗೆ ಹತ್ತಿರವಿದೆ: ಸುಮಾರು 450 °C ಮತ್ತು 200 ವಾತಾವರಣ.","sw.mid":"ಮಧ್ಯಮ ಆಯ್ಕೆ: ತುಂಬಾ ನಿಧಾನವೂ ಅಲ್ಲ, ತುಂಬಾ ದುಬಾರಿಯೂ ಅಲ್ಲ.","sw.try":"ಮಾಡಿ ನೋಡು: ತಾಪವನ್ನು ಇಳಿಸಿ, ವೇಗ ಕುಗ್ಗುವಾಗ ವಕ್ರದ ಮೇಲೆ ಇಳುವರಿ ಏರುವುದನ್ನು ನೋಡು.",
  "name":"ಹೇಬರ್ ವಿಧಾನ ಮತ್ತು ರಸಗೊಬ್ಬರಗಳು (ಸಮತೋಲನ ಇಳುವರಿ)","short":"N₂ + 3H₂ ⇌ 2NH₃",
  "fsub":"ಮುಂದಿನ ಕ್ರಿಯೆ ಶಾಖ ಬಿಡುತ್ತದೆ ಮತ್ತು 4 ಅನಿಲ ಅಣುಗಳನ್ನು 2 ಮಾಡುತ್ತದೆ; ಆದ್ದರಿಂದ ಕಡಿಮೆ ತಾಪ ಮತ್ತು ಹೆಚ್ಚು ಒತ್ತಡದಲ್ಲಿ ಸಮತೋಲನದಲ್ಲಿ ಅಮೋನಿಯಾ ಹೆಚ್ಚು",
  "idea":"ಗಾಳಿಯ ನೈಟ್ರೋಜನ್ ಮತ್ತು ಹೈಡ್ರೋಜನ್ ಕಬ್ಬಿಣದ ವೇಗವರ್ಧಕದ ಮೇಲೆ ಕ್ರಿಯೆ ನಡೆಸಿ ಅಮೋನಿಯಾ ಆಗುತ್ತವೆ; ಹೆಚ್ಚಿನ ರಸಗೊಬ್ಬರಗಳಿಗೆ ಇದೇ ಆರಂಭ. ಲಿ ಷಾಟ್ಲಿಯರ್ ಪ್ರಕಾರ ಹೆಚ್ಚು ಇಳುವರಿಗೆ ತಣಿಸಿ ಒತ್ತಬೇಕು; ಆದರೆ ತಣ್ಣಗೆ ಎಂದರೆ ನಿಧಾನ, ಹೆಚ್ಚು ಒತ್ತಡ ಎಂದರೆ ದುಬಾರಿ; ಆದ್ದರಿಂದ ಕಾರ್ಖಾನೆಗಳು ಸುಮಾರು 450 °C ಮತ್ತು 200 ವಾತಾವರಣ ಒತ್ತಡದ ರಾಜಿ ಆರಿಸುತ್ತವೆ.",
  "p.T":"ತಾಪ","p.P":"ಒತ್ತಡ (ವಾತಾವರಣ)",
  "ex.factory":"🏭 ರಸಗೊಬ್ಬರ ಕಾರ್ಖಾನೆ","ex.urea":"🌾 ಹೊಲದಲ್ಲಿ ಯೂರಿಯಾ ಹಾಕುವ ರೈತ","ex.temp":"🌡️ ತಾಪ ಮತ್ತು ಇಳುವರಿ ರಾಜಿ","ex.cost":"💰 ಒತ್ತಡ ಮತ್ತು ವೆಚ್ಚ",
  "u.atm":"ವಾತಾವರಣ",
  "v.y":"ಸಮತೋಲನದಲ್ಲಿ ಅಮೋನಿಯಾ","v.r":"450 °C ಗೆ ಹೋಲಿಸಿದರೆ ವೇಗ","v.c":"200 ವಾತಾವರಣಕ್ಕೆ ಹೋಲಿಸಿದರೆ ಒತ್ತಡದ ವೆಚ್ಚ","v.made":"50 ಟನ್ ಅನಿಲದಿಂದ ಅಮೋನಿಯಾ",
  "t1":"{T} °C ಮತ್ತು {P} ವಾತಾವರಣದಲ್ಲಿ ಸಮತೋಲನ ಮಿಶ್ರಣದಲ್ಲಿ ಸುಮಾರು {y} % ಅಮೋನಿಯಾ ಇರುತ್ತದೆ.",
  "t2":"ಮುಂದಿನ ಕ್ರಿಯೆ ಶಾಖ ಬಿಡುತ್ತದೆ (ΔH = −92 kJ): ತಣ್ಣಗಿದ್ದರೆ ಅಮೋನಿಯಾ ಹೆಚ್ಚು; ಆದರೆ {T} °C ನಲ್ಲಿ ಕ್ರಿಯೆ 450 °C ಗಿಂತ ಸುಮಾರು {r} ಪಟ್ಟು ವೇಗ.",
  "t3":"4 ಅನಿಲ ಅಣುಗಳು 2 ಆಗುತ್ತವೆ; ಆದ್ದರಿಂದ ಹೆಚ್ಚು ಒತ್ತಡದಲ್ಲಿ ಅಮೋನಿಯಾ ಹೆಚ್ಚು; ಆದರೆ {P} ವಾತಾವರಣಕ್ಕೆ ಸಂಪೀಡಕಗಳು, ದಪ್ಪ ಉಕ್ಕಿನ ವೆಚ್ಚ 200 ಕ್ಕಿಂತ ಸುಮಾರು {c} ಪಟ್ಟು.",
  "t4.factory":"ನಿಜವಾದ ಕಾರ್ಖಾನೆಗಳು ಸುಮಾರು 450 °C, 200 ವಾತಾವರಣ ಮತ್ತು ಕಬ್ಬಿಣದ ವೇಗವರ್ಧಕ ಬಳಸುತ್ತವೆ: ಇದು ರಾಜಿ. ಒಮ್ಮೆಗೆ ಸುಮಾರು 15 % ಮಾತ್ರ ಕ್ರಿಯೆ ನಡೆಸುತ್ತದೆ; ಅಮೋನಿಯಾವನ್ನು ತಣಿಸಿ ದ್ರವ ಮಾಡಿ, ಉಳಿದ ಅನಿಲವನ್ನು ಮತ್ತೆ ಕಳುಹಿಸುತ್ತಾರೆ.",
  "t4.urea":"ಅಮೋನಿಯಾ + ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್ → ಯೂರಿಯಾ, CO(NH₂)₂; ಅದರಲ್ಲಿ 46 % ನೈಟ್ರೋಜನ್. 45 ಕಿಲೋ ಚೀಲ ಬೆಳೆಗೆ ಸುಮಾರು 21 ಕಿಲೋ ನೈಟ್ರೋಜನ್ ಕೊಡುತ್ತದೆ; ಹೆಚ್ಚಾದರೆ ನದಿಗಳಿಗೆ ಹರಿದು ಹಾನಿ ಮಾಡುತ್ತದೆ.",
  "t4.temp":"ಕೇಳಿ: ಉತ್ತಮ ಇಳುವರಿಗೆ 300 °C ನಲ್ಲಿ ಏಕೆ ನಡೆಸುವುದಿಲ್ಲ? (ತುಂಬಾ ನಿಧಾನ: ಕಬ್ಬಿಣದ ವೇಗವರ್ಧಕ ಸರಿಯಾಗಿ ಕೆಲಸ ಮಾಡುವುದಿಲ್ಲ; ಗಂಟೆಗೆ ಕಡಿಮೆ ಅಮೋನಿಯಾ ಬರುತ್ತದೆ.)",
  "t4.cost":"ಕೇಳಿ: 1000 ವಾತಾವರಣ ಏಕೆ ಬೇಡ? (ಇಳುವರಿ ಏರುತ್ತದೆ; ಆದರೆ ಸಂಪೀಡಕಗಳು, ಶಕ್ತಿ, ದಪ್ಪ ಗೋಡೆಯ ಪಾತ್ರೆಗಳು ತುಂಬಾ ದುಬಾರಿ, ಅಪಾಯವೂ ಹೆಚ್ಚು.)",
  "q1":"ಫಲಕದಲ್ಲಿ: {T} °C ಮತ್ತು {P} ವಾತಾವರಣದಲ್ಲಿ ಸಮತೋಲನ ಇಳುವರಿ {y} %. ಅನಿಲದಿಂದ ಗರಿಷ್ಠ 50 ಟನ್ ಅಮೋನಿಯಾ ಬರಬಹುದು. ಎಷ್ಟು ಬರುತ್ತದೆ?",
  "s1a":"ಅಮೋನಿಯಾ = 50 t ನ {y} %",
  "q2":"N₂ + 3H₂ → 2NH₃. {a} t ನೈಟ್ರೋಜನ್ ಪೂರ್ತಿ ಕ್ರಿಯೆ ನಡೆಸಿದರೆ ಎಷ್ಟು ಟನ್ ಅಮೋನಿಯಾ ಬರುತ್ತದೆ?",
  "s2a":"28 t N₂ → 2 × 17 = 34 t NH₃",
  "q3":"ಒಬ್ಬ ರೈತ {b} kg ಯೂರಿಯಾ ಹಾಕುತ್ತಾನೆ; ಅದರಲ್ಲಿ 46 % ನೈಟ್ರೋಜನ್. ಹೊಲಕ್ಕೆ ಎಷ್ಟು ನೈಟ್ರೋಜನ್ ಸಿಗುತ್ತದೆ?",
  "s3a":"ನೈಟ್ರೋಜನ್ = ಯೂರಿಯಾದ 46 %",
  "q4":"ಪ್ರತಿ ಸುತ್ತಿನಲ್ಲಿ ಅನಿಲದ {p} % ಮಾತ್ರ ಅಮೋನಿಯಾ ಆಗುತ್ತದೆ; ಉಳಿದದ್ದನ್ನು ಮತ್ತೆ ಕಳುಹಿಸುತ್ತಾರೆ. 2 ಸುತ್ತುಗಳ ನಂತರ ಒಟ್ಟು ಎಷ್ಟು % ಕ್ರಿಯೆ ನಡೆಸಿದೆ?",
  "s4a":"1ನೇ ಸುತ್ತು: {p} %",
  "s4b":"2ನೇ ಸುತ್ತು: ಉಳಿದ {l} % ನ {p} % = {q} %",
  "c.xT":"ತಾಪ (°C)","c.yY":"ಸಮತೋಲನದಲ್ಲಿ ಅಮೋನಿಯಾ (%)","c.plant":"ಕಾರ್ಖಾನೆ: {T} °C, {P} ವಾತಾವರಣ","c.urea":"ಯೂರಿಯಾ → ಬೆಳೆಗೆ ನೈಟ್ರೋಜನ್","c.speed":"ವೇಗ: 450 °C ನ {r} ಪಟ್ಟು","c.trade":"ತಣ್ಣಗೆ: ಹೆಚ್ಚು, ಆದರೆ ನಿಧಾನ",
  "c.costx":"ವೆಚ್ಚ: 200 ರ {c} ಪಟ್ಟು","c.y":"ಇಳುವರಿ: {y} %","c.r":"ವೇಗ: 450 °C ನ {r} ಪಟ್ಟು","c.c":"ಒತ್ತಡದ ವೆಚ್ಚ: {c} ಪಟ್ಟು","c.made":"50 t ಅನಿಲದಿಂದ: {m} t"
 }
},
kw:{
  en:{law:["haber process","haber-bosch","ammonia","fertiliser","fertilizer","ammonia yield","yield of ammonia","nitrogen fertiliser"],
    ex:{factory:["fertiliser factory","fertilizer factory","factory"],urea:["urea","farmer","spreading","crop"],temp:["trade-off","tradeoff","temperature vs yield","lower temperature","compromise"],cost:["pressure vs cost","cost of pressure","compressor","worth it","expensive"]},
    param:{T:["temperature"],P:["pressure"]},
    temp:["celsius","degrees"],atm:["atm","atmosphere"],rb:[]},
  es:{law:["proceso haber","amoníaco","amoniaco","fertilizante","rendimiento de amoníaco"],
    ex:{factory:["fábrica de fertilizantes","fábrica"],urea:["urea","agricultor","campesino","cultivo"],temp:["temperatura contra rendimiento","término medio","más frío"],cost:["presión contra costo","costo de la presión","compresor","caro"]},
    param:{T:["temperatura"],P:["presión"]},
    temp:["grados"],atm:["atmósfera"],rb:[]},
  hi:{law:["हेबर प्रक्रम","अमोनिया","उर्वरक","उपज"],
    ex:{factory:["उर्वरक कारखाना","उर्वरक कारखाने","कारखान"],urea:["यूरिया","किसान","फ़सल","फसल"],temp:["ताप और उपज","समझौता","कम ताप"],cost:["दाब की लागत","लागत","कंप्रेसर","महँगा"]},
    param:{T:["ताप"],P:["दाब"]},
    temp:["डिग्री","सेल्सियस"],atm:["वायुमंडल"],rb:["उपज","दाब की लागत"]},
  te:{law:["హేబర్ పద్ధతి","అమ్మోనియా","ఎరువు","దిగుబడి"],
    ex:{factory:["ఎరువుల కర్మాగారం","కర్మాగారం","కర్మాగారంలో"],urea:["యూరియా","రైతు","పంట"],temp:["ఉష్ణోగ్రత, దిగుబడి","రాజీ","తక్కువ ఉష్ణోగ్రత"],cost:["పీడన ఖర్చు","ఖర్చు","కంప్రెసర్"]},
    param:{T:["ఉష్ణోగ్రత"],P:["పీడన"]},
    temp:["డిగ్రీ","సెల్సియస్"],atm:["వాతావరణ"],rb:["దిగుబడి","పీడన ఖర్చు"]},
  ta:{law:["ஹேபர் முறை","அம்மோனியா","உரம்","விளைச்சல்"],
    ex:{factory:["உரத் தொழிற்சாலை","தொழிற்சாலை","ஆலை"],urea:["யூரியா","விவசாயி","பயிர்"],temp:["வெப்பநிலை, விளைச்சல்","சமரசம்","குறைந்த வெப்பநிலை"],cost:["அழுத்தச் செலவு","செலவு","அமுக்கி"]},
    param:{T:["வெப்பநிலை"],P:["அழுத்த"]},
    temp:["டிகிரி","செல்சியஸ்"],atm:["வளிமண்டல"],rb:["விளைச்சல்","அழுத்தச் செலவு"]},
  kn:{law:["ಹೇಬರ್ ವಿಧಾನ","ಅಮೋನಿಯಾ","ರಸಗೊಬ್ಬರ","ಇಳುವರಿ"],
    ex:{factory:["ರಸಗೊಬ್ಬರ ಕಾರ್ಖಾನೆ","ಕಾರ್ಖಾನೆ"],urea:["ಯೂರಿಯಾ","ರೈತ","ಬೆಳೆ"],temp:["ತಾಪ ಮತ್ತು ಇಳುವರಿ","ರಾಜಿ","ಕಡಿಮೆ ತಾಪ"],cost:["ಒತ್ತಡದ ವೆಚ್ಚ","ವೆಚ್ಚ","ಸಂಪೀಡಕ"]},
    param:{T:["ತಾಪ"],P:["ಒತ್ತಡ"]},
    temp:["ಡಿಗ್ರಿ","ಸೆಲ್ಸಿಯಸ್"],atm:["ವಾತಾವರಣ"],rb:["ಇಳುವರಿ","ಒತ್ತಡದ ವೆಚ್ಚ"]}
}
});
})(window.TB);
