// Natural Resources (renewable vs non-renewable, fossil fuels, air, water, soil, forests and sustainable harvest, comparing energy sources) —
// STEM Arcade Teacher Board topic. One file = one topic, every string in 6 languages. Run teach-manifest.js after edits.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick}=TB;
const ID='resources', tx=TB.tr(ID);
// Non-renewable: years left = reserve ÷ yearly use. Renewable stock (forest, fish) regrowing at g % a year toward its full size K (logistic model):
// the largest harvest it can give for ever is about g × K ÷ 4; taking more uses the stock up. Life-cycle CO₂ per kWh: IPCC medians (rounded).
const TAU=Math.PI*2, CO2=[['coal',820],['gas',490],['hydro',24],['solar',45],['wind',11],['nuclear',12]];
function sim(R,U,g){ let S=R; const pts=[S]; let dead=0; for(let y=1;y<=100;y++){ S=S+g/100*S*(1-S/R)-U; if(S<=R*0.01){ S=0; if(!dead) dead=y; } pts.push(S); } return {pts,dead}; }
TB.topic({
id:ID, subj:'bio', tab:'earth', ord:48.7, short:'T = R ÷ U',
hint:[],
route:[{kw:'rs',s:12}],
formula:'T = R ÷ U,   H ≤ g × R ÷ 4',
params:{ R:{l:'p.R',u:'',min:10,max:5000,step:10}, U:{l:'p.U',u:'',min:1,max:200,step:1}, g:{l:'p.g',u:'%',min:0,max:30,step:1} },
examples:[
  {id:'sort',set:{R:1000,U:20,g:10}},
  {id:'fossil',set:{R:3000,U:25,g:0}},
  {id:'air',set:{R:1000,U:10,g:5}},
  {id:'water',set:{R:1000,U:40,g:8}},
  {id:'soil',set:{R:200,U:2,g:1}},
  {id:'forest',set:{R:1000,U:20,g:10}},
  {id:'energy',set:{R:2000,U:50,g:5}}
],
calc(p){ const R=clamp(+p.R||1,1,1e6), U=clamp(+p.U||0,0,1e6), g=clamp(+p.g||0,0,100);
  const yrs=U>0?R/U:Infinity, msy=g/100*R/4, s=sim(R,U,g); return {R,U,g,yrs,msy,ok:U<=msy,pts:s.pts,dead:s.dead,end:s.pts[100]}; },
vals(p,r,ex){ return [[tx('p.R'),fmt(r.R)],[tx('p.U'),fmt(r.U)],[tx('v.yrs'),fmt(r.yrs,0)],[tx('p.g'),fmt(r.g)+' %'],[tx('v.msy'),fmt(r.msy,1)],[tx('v.fate'),r.ok?tx('c.ok'):tx('c.gone',{n:fmt(r.dead||100)})],[tx('v.end'),fmt(r.end,0)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const S=(k,o)=>tx('sw.'+k,o), R=fmt(r.R), U=fmt(r.U), g=fmt(r.g), y=r.yrs<1?S('lt1'):S(Math.round(r.yrs)===1?'yr1':'yrN',{n:fmt(r.yrs,0)}), eq=Number.isInteger(r.yrs)?'=':'≈', m=fmt(r.msy,1), out=[];
  const id=['sort','fossil','air','water','soil','forest','energy'].includes(ex.id)?ex.id:'sort', v={R,U,g,y,m,e:r.yrs<1?'=':eq,n:fmt(r.dead||100)};
  out.push(S('i'+id,v));
  out.push(S(id==='fossil'?'dFossil':id==='energy'?'dEnergy':id==='air'?'dAir':'dGen'));
  out.push(r.U<=0?S('noUse'):S('left',v));
  out.push(r.g<=0?S(r.U>0?'g0run':'g0stay'):S('msy',v)+' '+(r.ok?S('ok',v):S('gone',v)));
  out.push(r.g<=0?S('tryG'):S('tryU',v));
  return out; },
talk(p,r,ex){ return [tx('t1',{R:fmt(r.R),U:fmt(r.U),y:fmt(r.yrs,0),g:fmt(r.g),m:fmt(r.msy,1),f:r.ok?tx('c.ok'):tx('c.gone',{n:fmt(r.dead||100)})}),tx('t2.'+ex.id),tx('t3.'+ex.id),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, fin=t>=999, T=fin?0:t, RO=[tx('v.yrs')+': '+fmt(r.yrs,0),tx('v.msy')+': '+fmt(r.msy,1)];
  const graph=(x0,y0,w,h)=>{ c.fillStyle=THEME.panel; rr(c,x0,y0,w,h,12); c.fill(); const X=i=>x0+30+i/100*(w-45), Y=v=>y0+h-26-v/r.R*(h-60), n=fin?101:clamp(Math.floor((t%8)/6*101),2,101);
    c.strokeStyle=THEME.grid; c.lineWidth=1; c.beginPath(); c.moveTo(X(0),Y(0)); c.lineTo(X(100),Y(0)); c.moveTo(X(0),Y(0)); c.lineTo(X(0),Y(r.R)); c.stroke();
    c.strokeStyle=r.ok?THEME.good:THEME.force; c.lineWidth=3; c.beginPath(); for(let i=0;i<n;i++) i?c.lineTo(X(i),Y(r.pts[i])):c.moveTo(X(i),Y(r.pts[i])); c.stroke();
    c.fillStyle=THEME.ink; c.font='800 12px '+CF; c.textAlign='center'; c.fillText(tx('c.stock'),x0+w/2,y0+16,w-10); c.fillStyle=THEME.muted; c.font='700 11px '+CF; c.fillText(tx('c.years100'),x0+w/2,y0+h-8,w-10); };
  if(id==='sort'){
    sky(c,W,H,'#e8f5e9','#ffffff'); const L=[['☀️','c.sun'],['💨','c.wind'],['💧','c.water'],['🌳','c.forest']], N=[['⛏️','c.coal'],['🛢️','c.oil'],['🔥','c.gas'],['🪨','c.ore']];
    c.fillStyle='rgba(61,220,151,0.25)'; rr(c,30,260,280,250,16); c.fill(); c.fillStyle='rgba(255,95,168,0.2)'; rr(c,330,260,280,250,16); c.fill();
    label(c,tx('c.ren'),170,240,THEME.good,15); label(c,tx('c.non'),470,240,THEME.force,15);
    const k=fin?1:clamp((T%6)/4,0,1); c.font='34px '+CF; c.textAlign='center';
    L.concat(N).forEach(([e,key],i)=>{ const ren=i<4, j=i%4, tx0=(ren?60:360)+j*64+20, ty0=330+(j%2)*90, sx=80+i*62, sy=90, x=sx+(tx0-sx)*k, y=sy+(ty0-sy)*k;
      c.fillStyle=THEME.ink; c.fillText(e,x,y); c.font='700 11px '+CF; c.fillText(tx(key),x,y+26,64); c.font='34px '+CF; });
    label(c,tx('c.left',{y:fmt(r.yrs,0)}),470,525,THEME.force,13);
  } else if(id==='fossil'){
    sky(c,W,H,'#d7ccc8','#efebe9'); [[60,'#8d6e63'],[150,'#795548'],[250,'#5d4037'],[350,'#4e342e']].forEach(([y,col])=>{ c.fillStyle=col; c.fillRect(0,y+120,640,100); });
    const f=fin?1:((T*0.2)%1); for(let i=0;i<6;i++){ c.fillStyle='#2e7d32'; c.fillRect(40+i*90,140-30,6,30); c.beginPath(); c.arc(43+i*90,105,16,0,TAU); c.fill(); }
    c.fillStyle='#212121'; c.fillRect(60,380+f*20,200,26); label(c,tx('c.coalseam'),160,370,THEME.ink,12); c.fillStyle='#3e2723'; c.beginPath(); c.ellipse(450,420,110,30,0,0,TAU); c.fill(); label(c,tx('c.oilpool'),450,380,THEME.ink,12);
    c.strokeStyle='#607d8b'; c.lineWidth=5; c.beginPath(); c.moveTo(450,120); c.lineTo(450,400); c.stroke(); c.fillStyle='#607d8b'; c.fillRect(420,80,60,40);
    label(c,tx('c.mya'),320,240,THEME.ink,13);
    const frac=clamp(1-(fin?0:(T%8)/8)*Math.min(1,100/Math.max(r.yrs,1)),0,1); c.fillStyle=THEME.panel; rr(c,636,150,316,160,12); c.fill(); c.fillStyle='#455a64'; c.fillRect(660,200,260,30); c.fillStyle=THEME.force; c.fillRect(660,200,260*frac,30);
    c.fillStyle=THEME.ink; c.font='800 13px '+CF; c.textAlign='center'; c.fillText(tx('c.left',{y:fmt(r.yrs,0)}),794,180,300); c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.fillText(tx('c.save'),794,262,300); c.fillText(tx('c.uneven'),794,288,300);
  } else if(id==='air'){
    sky(c,W,H,'#bbdefb','#e3f2fd'); const P=[[78,'#64b5f6','c.n2'],[21,'#81c784','c.o2'],[0.93,'#ffb74d','c.ar'],[0.04,'#e57373','c.co2']], cx=230, cy=290, R=170, k=fin?1:clamp((T%6)/4,0.05,1);
    let a=-Math.PI/2; P.forEach(([v,col,key],i)=>{ const da=TAU*v/100*k; c.fillStyle=col; c.beginPath(); c.moveTo(cx,cy); c.arc(cx,cy,R,a,a+Math.max(da,0.01)); c.closePath(); c.fill(); a+=da; });
    P.forEach(([v,col,key],i)=>{ c.fillStyle=col; c.fillRect(440,190+i*50,24,24); c.fillStyle=THEME.ink; c.font='800 14px '+CF; c.textAlign='left'; c.fillText(tx(key)+' '+fmt(v,2)+' %',472,207+i*50,160); });
    for(let i=0;i<3;i++){ const ang=(fin?0:T*2)+i*TAU/3; c.strokeStyle='#eceff1'; c.lineWidth=8; c.beginPath(); c.moveTo(560,110); c.lineTo(560+40*Math.cos(ang),110+40*Math.sin(ang)); c.stroke(); } c.fillStyle='#eceff1'; c.fillRect(556,110,8,110);
    label(c,tx('c.uses'),300,40,THEME.ink,13);
  } else if(id==='water'){
    sky(c,W,H,'#e1f5fe','#ffffff'); const B=[[97.5,'#1565c0','c.salt'],[1.7,'#e3f2fd','c.ice'],[0.76,'#4fc3f7','c.ground'],[0.04,'#00e5ff','c.surf']], k=fin?1:clamp((T%6)/4,0.1,1);
    c.strokeStyle=THEME.ink; c.lineWidth=3; c.strokeRect(80,60,180,440); let y=500; B.forEach(([v,col,key],i)=>{ const h=Math.max(i?6:0,440*v/100*k); c.fillStyle=col; c.fillRect(82,y-h,176,h); y-=h; });
    B.forEach(([v,col,key],i)=>{ c.fillStyle=col; c.fillRect(300,200+i*50,24,24); c.strokeStyle=THEME.muted; c.strokeRect(300,200+i*50,24,24); c.fillStyle=THEME.ink; c.font='800 14px '+CF; c.textAlign='left'; c.fillText(tx(key)+' '+fmt(v,2)+' %',332,217+i*50,300); });
    label(c,tx('c.usable'),450,420,THEME.force,13); label(c,tx('c.harvest'),450,460,THEME.vel,12);
  } else if(id==='soil'){
    sky(c,W,H,'#c5e1a5','#f1f8e9'); const Lr=[['c.h0','#3e2723',40],['c.h1','#5d4037',90],['c.h2','#8d6e63',100],['c.h3','#a1887f',100],['c.h4','#757575',110]]; let y=100;
    Lr.forEach(([key,col,h],i)=>{ c.fillStyle=col; c.fillRect(60,y,380,h); if(i===3) for(let j=0;j<14;j++){ c.fillStyle='#bdbdbd'; c.beginPath(); c.arc(80+(j*67)%340,y+20+(j*29)%60,8+(j%3)*3,0,TAU); c.fill(); } if(i===4){ c.strokeStyle='#424242'; c.lineWidth=2; for(let j=0;j<5;j++){ c.beginPath(); c.moveTo(60+j*80,y); c.lineTo(100+j*80,y+h); c.stroke(); } }
      label(c,tx(key),540,y+h/2,THEME.ink,13); y+=h; });
    c.fillStyle='#2e7d32'; for(let i=0;i<6;i++){ c.fillRect(80+i*60,72,4,28); c.beginPath(); c.arc(82+i*60,68,10,0,TAU); c.fill(); }
    const wy=fin?0:((T*20)%60); c.strokeStyle='#ef9a9a'; c.lineWidth=5; c.beginPath(); c.moveTo(200,160+wy); c.quadraticCurveTo(220,175+wy,240,160+wy); c.stroke(); label(c,tx('c.slow'),250,520,THEME.ink,12);
  } else if(id==='forest'){
    sky(c,W,H,'#a5d6a7','#e8f5e9'); const S=r.pts[fin?100:clamp(Math.floor((t%8)/6*100),0,100)]/r.R, n=Math.round(S*24);
    for(let i=0;i<24;i++){ const x=40+(i%8)*72, y=170+Math.floor(i/8)*110; if(i<n){ c.fillStyle='#5d4037'; c.fillRect(x-4,y,8,40); c.fillStyle='#2e7d32'; c.beginPath(); c.arc(x,y-8,24,0,TAU); c.fill(); } else { c.fillStyle='#8d6e63'; c.fillRect(x-8,y+30,16,10); } }
    label(c,tx(r.ok?'c.ok':'c.gone',{n:fmt(r.dead||100)}),300,120,r.ok?THEME.good:THEME.force,14);
    graph(636,150,316,370);
  } else { // energy
    sky(c,W,H,'#fffde7','#ffffff'); c.fillStyle=THEME.panel; rr(c,20,60,600,440,12); c.fill(); const k=fin?1:clamp((T%6)/4,0.05,1), X=v=>200+v/820*380;
    CO2.forEach(([key,v],i)=>{ const y=100+i*62; c.fillStyle=THEME.ink; c.font='800 14px '+CF; c.textAlign='right'; c.fillText(tx('e.'+key),190,y+18,170); c.fillStyle=v>300?THEME.force:THEME.good; c.fillRect(200,y,Math.max(3,(X(v)-200)*k),26);
      c.fillStyle=THEME.ink; c.textAlign='left'; c.font='700 12px '+CF; c.fillText(fmt(v)+' g',X(v)*k+200*(1-k)+6,y+18,90); });
    c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='center'; c.fillText(tx('c.co2kwh'),320,480,580);
    c.fillStyle=THEME.panel; rr(c,636,150,316,240,12); c.fill(); c.fillStyle=THEME.ink; c.font='800 13px '+CF; ['c.f1','c.f2','c.f3','c.f4'].forEach((kk,i)=>c.fillText(tx(kk),794,186+i*44,300));
  }
  if(id!=='sort') readout(c,RO,640,12);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{R:fmt(r.R),U:fmt(r.U),g:fmt(r.g)}),steps:[`${fmt(r.R)} ÷ ${fmt(r.U)} = ${fmt(r.yrs,1)}`,`${fmt(r.g)} % × ${fmt(r.R)} ÷ 4 = ${fmt(r.msy,1)}`,tx(r.ok?'s1ok':'s1no',{U:fmt(r.U),m:fmt(r.msy,1)})],ans:tx('a1',{y:fmt(r.yrs,0),m:fmt(r.msy,1)})};
  const R2=pick([[1000,25],[1200,40],[900,30],[2000,50]]); const q2={q:tx('q2',{R:R2[0],U:R2[1]}),steps:[tx('s2a'),`${R2[0]} ÷ ${R2[1]} = ${fmt(R2[0]/R2[1],0)}`],ans:tx('a2',{y:fmt(R2[0]/R2[1],0)})};
  const L=pick([[4,135],[5,150],[3,90]]), lpd=L[1], yr=lpd*365*L[0]; const q3={q:tx('q3',{n:L[0],l:lpd}),steps:[`${L[0]} × ${lpd} = ${L[0]*lpd} L`,`${L[0]*lpd} × 365 = ${fmt(yr)} L`],ans:fmt(yr/1000,1)+' m³'};
  const kWh=pick([100,200,300]); const q4={q:tx('q4',{k:kWh}),steps:[`${tx('e.coal')}: ${kWh} × 820 g = ${fmt(kWh*0.82,0)} kg`,`${tx('e.solar')}: ${kWh} × 45 g = ${fmt(kWh*0.045,1)} kg`],ans:tx('a4',{d:fmt(kWh*0.775,0)})};
  return [cur,q2,q3,q4];
},
// "reserve 3000" / "3000 tonnes" → R; "use 25 a year" → U; "grows 10 %" → g
parse(q,nums,setP,x){ const raw=(x.raw||'').toLowerCase();
  nums.forEach(n=>{ if(n.kind==='used') return; const m=raw.slice(n.at).match(/^-?\d+(?:\.\d+)?/), a=raw.slice(n.at+(m?m[0].length:0)).trim(), b=raw.slice(Math.max(0,n.at-24),n.at);
    if(a[0]==='%'){ setP('g',n.v); n.kind='used'; return; }
    if(n.kind==='amp'&&/^a\s+year/.test(a)) n.kind=null;
    if(n.kind) return;
    if(/(reserve|stock|reserva|भंडार|నిల్వ|இருப்பு|ಸಂಗ್ರಹ)\S*\s*(of\s*|de\s*)?$/.test(b)){ setP('R',n.v); n.kind='used'; return; }
    if(/(use|uses|using|usa|consum\S*|उपयोग|खपत|వినియోగ|వాడ|பயன்பாடு|ಬಳಕೆ)\S*\s*$/.test(b)||/^(a year|per year|al año|प्रति वर्ष|हर साल|ఏటా|ஆண்டுக்கு|ವರ್ಷಕ್ಕೆ)/.test(a)){ setP('U',n.v); n.kind='used'; } }); },
tests:[
  ["en","renewable and non-renewable resources: reserve 1000, use 20 a year","sort",{"R":1000,"U":20}],
  ["en","fossil fuels: coal reserve 3000, use 25 a year, how many years left?","fossil",{"R":3000,"U":25}],
  ["en","composition of air: nitrogen, oxygen, carbon dioxide","air",{}],
  ["en","water as a resource: how much fresh water is there? water conservation","water",{}],
  ["en","soil profile: layers of soil and how soil forms","soil",{}],
  ["en","sustainable harvest of a forest: stock 1000 grows 10 %, cut 30 a year","forest",{"R":1000,"g":10,"U":30}],
  ["en","compare energy sources: coal, solar and wind cost and emissions","energy",{}],
  ["es","combustibles fósiles: reserva de 2000, consumo 40 al año","fossil",{"R":2000,"U":40}],
  ["hi","प्राकृतिक संसाधन: नवीकरणीय और अनवीकरणीय संसाधन","sort",{}],
  ["te","మృత్తిక పొరలు: నేల ఎలా ఏర్పడుతుంది","soil",{}],
  ["ta","காடுகள்: நிலைத்த அறுவடை, ஆண்டுக்கு 10 % வளர்ச்சி","forest",{"g":10}],
  ["kn","ಶಕ್ತಿ ಮೂಲಗಳ ಹೋಲಿಕೆ: ಕಲ್ಲಿದ್ದಲು, ಸೌರ, ಪವನ","energy",{}]
],
i18n:{
 en:{
  "sw.lt1":"less than 1 year","sw.yr1":"{n} year","sw.yrN":"{n} years","sw.isort":"A resource (something from nature we use) has {R} units, and we use {U} units a year.","sw.ifossil":"A country has {R} units of coal or oil left and burns {U} units a year.","sw.iair":"Think of clean air in a city as {R} units; pollution uses up {U} units a year, and nature cleans {g} % a year.","sw.iwater":"A town's lake and wells hold {R} units of fresh water; people use {U} units a year, and rain refills {g} % a year.","sw.isoil":"A field has {R} units of topsoil (the rich top layer); erosion takes {U} units a year, and it rebuilds only {g} % a year.","sw.iforest":"A forest has {R} units of trees; {U} units are cut each year, and it regrows {g} % a year.","sw.ienergy":"A region has {R} units of an energy source and uses {U} units a year.","sw.dFossil":"Coal, oil and gas took millions of years to form from buried plants and sea life: they are <b>non-renewable</b>. Once used, they are gone.","sw.dEnergy":"Coal and gas run out and release much carbon dioxide; sun and wind are <b>renewable</b> and release very little, but depend on the weather.","sw.dAir":"Air is a mix: about 78 % nitrogen, 21 % oxygen, 1 % argon and 0.04 % carbon dioxide. Nature cleans air, but only so fast: it is <b>renewable</b> only if we do not foul it faster.","sw.dGen":"<b>Renewable</b> resources regrow (forests, fish, water); <b>non-renewable</b> ones do not (coal, oil, metal ores). Even renewables run out if we take more than they regrow.","sw.noUse":"With no use at all, it never runs out.","sw.left":"If nothing regrows: years left = {R} ÷ {U} {e} <b>{y}</b>.","sw.g0run":"It does not regrow at all (0 % a year), so it will run out.","sw.g0stay":"It does not regrow at all (0 % a year), so it just stays as it is.","sw.msy":"It regrows {g} % a year, so the safe amount to take is about {g} % × {R} ÷ 4 ≈ <b>{m} a year</b>.","sw.ok":"Taking {U} is within that: it <b>stays healthy</b> for ever.","sw.gone":"Taking {U} is more than that: it is <b>used up</b> in about {n} years.","sw.tryG":"Try it: raise the regrowth slider above 0 and watch the stock line start to recover.","sw.tryU":"Try it: move the \"used per year\" slider below {m} and watch the stock line stop falling.",
  "name":"Natural Resources: Renewable & Non-renewable, Air, Water, Soil, Forests",
  "fsub":"R = amount of a resource, U = amount used each year, g = how fast a living resource regrows (% a year); a renewable stock can give about g × R ÷ 4 a year for ever",
  "idea":"Natural resources are things from nature we use: air, water, soil, sunlight, forests, minerals and fuels. Renewable resources are replaced by nature within a human lifetime (sunlight, wind, water, forests if we do not over-cut them). Non-renewable ones such as coal, oil, gas and metal ores took millions of years to form and run out. Geology spreads minerals and fuels unevenly, so some regions have far more than others.",
  "p.R":"amount available R","p.U":"used per year U","p.g":"regrowth per year g",
  "ex.sort":"♻️ Renewable or non-renewable?","ex.fossil":"⛽ Fossil fuels: formation & years left","ex.air":"🌬️ Air: what it is made of","ex.water":"💧 Water: a precious budget","ex.soil":"🌱 Soil: layers & formation","ex.forest":"🌳 Forests & sustainable harvest","ex.energy":"⚡ Comparing energy sources",
  "v.yrs":"years left if nothing regrows","v.msy":"largest safe yearly harvest","v.fate":"after 100 years","v.end":"stock left after 100 years",
  "t1":"{R} units used at {U} a year last about {y} years if nothing replaces them. If the resource regrows {g} % a year, it can safely give about {m} a year; taking {U} a year: {f}.",
  "t2.sort":"Why sort them: renewable resources are replaced quickly by natural cycles powered by the Sun; non-renewable ones form far too slowly to replace. Even renewables can run short if we use them faster than they recover (groundwater, forests, fish).",
  "t3.sort":"Ask: is groundwater renewable? Is soil? (Both recover, but so slowly that over-use makes them behave like non-renewables.)",
  "t4.sort":"The Sun is Earth's main energy source: it drives wind, rain and plant growth, and even fossil fuels store ancient sunlight captured by plants.",
  "t2.fossil":"How fossil fuels formed: coal from forests buried in swamps about 300 million years ago; oil and natural gas from tiny sea plants and animals buried in sea-floor mud. Heat and pressure over millions of years changed them.",
  "t3.fossil":"Ask: at today's use, how many years would our reserve last? What happens to the answer if use grows every year?",
  "t4.fossil":"Saving fuel: switch off engines at red lights, keep tyre pressure right, use public transport, and use efficient stoves (PCRA tips in India). Coal lies mainly in Jharkhand, Odisha and Chhattisgarh; oil in Assam, Gujarat and offshore Mumbai High; in the USA, coal in Appalachia and Wyoming and oil in Texas.",
  "t2.air":"Air is a mixture: about 78 % nitrogen, 21 % oxygen, nearly 1 % argon and only about 0.04 % carbon dioxide, plus water vapour. We breathe its oxygen, plants use its carbon dioxide, and moving air turns windmills.",
  "t3.air":"Ask: why can a small change in the 0.04 % of carbon dioxide matter so much for the climate?",
  "t4.air":"Clean air is a resource too: smoke from vehicles, factories and burning crop waste makes it harmful. Wind energy is renewable; India and the USA are among the largest wind-power producers.",
  "t2.water":"Water budget: about 97.5 % of Earth's water is salty sea water; of the 2.5 % that is fresh, most is frozen in ice caps and glaciers or deep underground. Less than 1 % of all water is easy for us to use.",
  "t3.water":"Ask: how much water does your family use in a day? Where could you save some? (Leaking taps, bucket instead of shower, reusing water for plants.)",
  "t4.water":"Rainwater harvesting, drip irrigation and protecting lakes and wells keep water available. Groundwater refills slowly, so pumping more than the rain puts back lowers the water table.",
  "t2.soil":"Soil profile: a dark humus-rich topsoil where roots and living things are, a subsoil with fewer nutrients, weathered rock pieces below, and solid bedrock at the bottom. Soil forms as rock weathers and dead plants and animals decay.",
  "t3.soil":"Ask: it can take hundreds of years to make 1 cm of topsoil. What protects it from being washed or blown away? (Plant cover, terraces, contour ploughing, windbreaks.)",
  "t4.soil":"Soils differ: sandy, clayey and loamy; alluvial soils of the Ganga plain and the black cotton soil of the Deccan are very fertile. Soil feeds almost all our food.",
  "t2.forest":"Sustainable harvest: a forest or fish stock regrows fastest at about half its full size. Taking no more than it regrows each year keeps it for ever; taking more shrinks it faster and faster until it collapses.",
  "t3.forest":"Ask: move the yearly cut above the safe harvest. In how many years does the forest disappear? What rules could a village or a country set?",
  "t4.forest":"Forests give timber, fuel wood, fruit, medicines, clean air and water, and homes for wildlife. Community forest protection (such as Joint Forest Management in India) and replanting help keep them.",
  "t2.energy":"Comparing sources: coal and gas give electricity at any hour but release much carbon dioxide; solar and wind release very little over their lifetime but depend on weather and need storage; hydro and nuclear are low-carbon but have their own costs and risks.",
  "t3.energy":"Ask: list three things that matter when a town chooses a power plant (cost, emissions, land, water use, reliability, safety, jobs). Which would you weigh most, and why?",
  "t4.energy":"Engineers compare sources with numbers: cost per kWh, grams of CO₂ per kWh, land needed and hours available. Most power systems mix several sources.",
  "q1":"On the board: a resource of {R} units is used at {U} a year. How long would it last if nothing replaced it? If it regrows {g} % a year, what is the largest safe yearly harvest?",
  "s1ok":"{U} ≤ {m}: the stock can recover","s1no":"{U} > {m}: the stock shrinks and runs out","a1":"about {y} years; safe harvest ≈ {m} a year",
  "q2":"A country has a coal reserve of {R} million tonnes and uses {U} million tonnes a year. How many years will it last at this rate?",
  "s2a":"Years left = reserve ÷ yearly use","a2":"about {y} years",
  "q3":"A family of {n} uses {l} L of water per person per day. How much water is that in a year?",
  "q4":"How much CO₂ is saved by making {k} kWh of electricity with solar panels instead of a coal plant? (Coal ≈ 820 g, solar ≈ 45 g per kWh.)",
  "a4":"about {d} kg of CO₂ saved",
  "c.ren":"renewable","c.non":"non-renewable","c.sun":"sunlight","c.wind":"wind","c.water":"water","c.forest":"forest","c.coal":"coal","c.oil":"oil","c.gas":"gas","c.ore":"metal ore","c.left":"lasts ≈ {y} years",
  "c.coalseam":"coal seam: old forests","c.oilpool":"oil and gas: old sea life","c.mya":"millions of years of burial","c.save":"saving fuel stretches it","c.uneven":"found only in some regions",
  "c.n2":"nitrogen","c.o2":"oxygen","c.ar":"argon","c.co2":"carbon dioxide","c.uses":"breathing · burning · wind energy",
  "c.salt":"sea water","c.ice":"ice and glaciers","c.ground":"groundwater","c.surf":"lakes and rivers","c.usable":"easy to use: under 1 %","c.harvest":"save · reuse · harvest rain",
  "c.h0":"humus","c.h1":"topsoil","c.h2":"subsoil","c.h3":"weathered rock","c.h4":"bedrock","c.slow":"1 cm takes hundreds of years",
  "c.ok":"stays healthy","c.gone":"used up in about {n} years","c.stock":"stock over 100 years","c.years100":"0 → 100 years",
  "e.coal":"coal","e.gas":"natural gas","e.hydro":"hydro","e.solar":"solar","e.wind":"wind","e.nuclear":"nuclear","c.co2kwh":"life-cycle CO₂ per kWh (IPCC, rounded)",
  "c.f1":"cost per kWh","c.f2":"CO₂ and air pollution","c.f3":"land and water needed","c.f4":"available day and night?"
 },
 es:{
  "sw.lt1":"menos de 1 año","sw.yr1":"{n} año","sw.yrN":"{n} años","sw.isort":"Un recurso (algo de la naturaleza que usamos) tiene {R} unidades, y usamos {U} unidades al año.","sw.ifossil":"A un país le quedan {R} unidades de carbón o petróleo y quema {U} unidades al año.","sw.iair":"Imagina el aire limpio de una ciudad como {R} unidades; la contaminación gasta {U} unidades al año y la naturaleza limpia un {g} % al año.","sw.iwater":"El lago y los pozos de un pueblo guardan {R} unidades de agua dulce; la gente usa {U} unidades al año y la lluvia repone un {g} % al año.","sw.isoil":"Un campo tiene {R} unidades de suelo fértil (la capa rica de arriba); la erosión se lleva {U} unidades al año y solo se rehace un {g} % al año.","sw.iforest":"Un bosque tiene {R} unidades de árboles; se talan {U} unidades cada año y vuelve a crecer un {g} % al año.","sw.ienergy":"Una región tiene {R} unidades de una fuente de energía y usa {U} unidades al año.","sw.dFossil":"El carbón, el petróleo y el gas tardaron millones de años en formarse a partir de plantas y seres marinos enterrados: son <b>no renovables</b>. Una vez usados, se acaban.","sw.dEnergy":"El carbón y el gas se agotan y sueltan mucho dióxido de carbono; el sol y el viento son <b>renovables</b> y sueltan muy poco, pero dependen del tiempo.","sw.dAir":"El aire es una mezcla: cerca de 78 % nitrógeno, 21 % oxígeno, 1 % argón y 0.04 % dióxido de carbono. La naturaleza limpia el aire, pero solo a cierto ritmo: es <b>renovable</b> solo si no lo ensuciamos más rápido.","sw.dGen":"Los recursos <b>renovables</b> se regeneran (bosques, peces, agua); los <b>no renovables</b>, no (carbón, petróleo, menas metálicas). Hasta los renovables se acaban si tomamos más de lo que se regenera.","sw.noUse":"Si no se usa nada, nunca se acaba.","sw.left":"Si nada se regenera: años que quedan = {R} ÷ {U} {e} <b>{y}</b>.","sw.g0run":"No se regenera nada (0 % al año), así que se acabará.","sw.g0stay":"No se regenera nada (0 % al año), así que se queda igual.","sw.msy":"Se regenera un {g} % al año, así que la cantidad segura que se puede tomar es de unos {g} % × {R} ÷ 4 ≈ <b>{m} al año</b>.","sw.ok":"Tomar {U} está dentro de eso: <b>se mantiene sano</b> para siempre.","sw.gone":"Tomar {U} es más que eso: se <b>agota</b> en unos {n} años.","sw.tryG":"Pruébalo: sube el control de regeneración por encima de 0 y mira cómo la línea de la reserva empieza a recuperarse.","sw.tryU":"Pruébalo: baja el control \"uso por año\" por debajo de {m} y mira cómo la línea de la reserva deja de bajar.",
  "name":"Recursos naturales: renovables y no renovables, aire, agua, suelo, bosques",
  "fsub":"R = cantidad de un recurso, U = cantidad usada cada año, g = rapidez con que se regenera un recurso vivo (% al año); un recurso renovable puede dar unos g × R ÷ 4 al año para siempre",
  "idea":"Los recursos naturales son lo que tomamos de la naturaleza: aire, agua, suelo, luz solar, bosques, minerales y combustibles. Los renovables se reponen en una vida humana (sol, viento, agua, bosques si no se talan de más). Los no renovables, como carbón, petróleo, gas y menas metálicas, tardaron millones de años en formarse y se agotan. La geología los reparte de forma desigual, así que unas regiones tienen mucho más que otras.",
  "p.R":"cantidad disponible R","p.U":"uso por año U","p.g":"regeneración por año g",
  "ex.sort":"♻️ ¿Renovable o no renovable?","ex.fossil":"⛽ Combustibles fósiles: origen y años restantes","ex.air":"🌬️ El aire: de qué está hecho","ex.water":"💧 El agua: un presupuesto valioso","ex.soil":"🌱 El suelo: capas y formación","ex.forest":"🌳 Bosques y cosecha sostenible","ex.energy":"⚡ Comparar fuentes de energía",
  "v.yrs":"años restantes si nada se repone","v.msy":"mayor cosecha anual segura","v.fate":"tras 100 años","v.end":"reserva tras 100 años",
  "t1":"{R} unidades usadas a {U} por año duran unos {y} años si nada las repone. Si el recurso se regenera un {g} % al año, puede dar con seguridad unos {m} al año; tomando {U} al año: {f}.",
  "t2.sort":"Por qué clasificarlos: los renovables se reponen pronto gracias a ciclos naturales movidos por el Sol; los no renovables se forman demasiado despacio. Incluso los renovables escasean si se usan más rápido de lo que se recuperan (agua subterránea, bosques, peces).",
  "t3.sort":"Pregunta: ¿el agua subterránea es renovable? ¿Y el suelo? (Ambos se recuperan, pero tan despacio que el abuso los vuelve casi no renovables.)",
  "t4.sort":"El Sol es la principal fuente de energía de la Tierra: mueve el viento, la lluvia y el crecimiento de las plantas, y hasta los combustibles fósiles guardan luz solar antigua captada por plantas.",
  "t2.fossil":"Cómo se formaron: el carbón, de bosques enterrados en pantanos hace unos 300 millones de años; el petróleo y el gas, de diminutas plantas y animales marinos enterrados en el lodo del fondo. El calor y la presión durante millones de años los transformaron.",
  "t3.fossil":"Pregunta: al ritmo actual, ¿cuántos años duraría la reserva? ¿Qué pasa con la respuesta si el consumo crece cada año?",
  "t4.fossil":"Ahorrar combustible: apagar el motor en los semáforos, llevar bien inflados los neumáticos, usar transporte público y cocinas eficientes. En la India el carbón está sobre todo en Jharkhand, Odisha y Chhattisgarh; el petróleo en Assam, Guyarat y Mumbai High; en EE. UU., el carbón en los Apalaches y Wyoming y el petróleo en Texas.",
  "t2.air":"El aire es una mezcla: cerca del 78 % de nitrógeno, 21 % de oxígeno, casi 1 % de argón y solo un 0,04 % de dióxido de carbono, más vapor de agua. Respiramos su oxígeno, las plantas usan su CO₂ y el aire en movimiento mueve molinos.",
  "t3.air":"Pregunta: ¿por qué un pequeño cambio en ese 0,04 % de dióxido de carbono importa tanto para el clima?",
  "t4.air":"El aire limpio también es un recurso: el humo de vehículos, fábricas y quema de rastrojos lo vuelve dañino. La energía eólica es renovable; la India y EE. UU. están entre los mayores productores.",
  "t2.water":"Presupuesto del agua: cerca del 97,5 % del agua de la Tierra es salada; del 2,5 % dulce, casi toda está helada en casquetes y glaciares o muy bajo tierra. Menos del 1 % de toda el agua es fácil de usar.",
  "t3.water":"Pregunta: ¿cuánta agua usa tu familia en un día? ¿Dónde podrías ahorrar? (Grifos que gotean, cubo en vez de ducha, reutilizar agua para las plantas.)",
  "t4.water":"La recogida de lluvia, el riego por goteo y proteger lagos y pozos mantienen el agua disponible. El agua subterránea se recarga despacio: bombear más de lo que repone la lluvia baja el nivel freático.",
  "t2.soil":"Perfil del suelo: una capa superior oscura rica en humus, con raíces y seres vivos; un subsuelo con menos nutrientes; trozos de roca meteorizada debajo; y la roca madre al fondo. El suelo se forma al meteorizarse la roca y descomponerse plantas y animales.",
  "t3.soil":"Pregunta: formar 1 cm de suelo fértil puede tardar cientos de años. ¿Qué lo protege de la lluvia y el viento? (Cubierta vegetal, terrazas, arado en curvas de nivel, barreras de árboles.)",
  "t4.soil":"Hay suelos arenosos, arcillosos y francos; los aluviales de la llanura del Ganges y el suelo negro del Decán son muy fértiles. El suelo produce casi toda nuestra comida.",
  "t2.forest":"Cosecha sostenible: un bosque o un banco de peces crece más rápido a la mitad de su tamaño máximo. Tomar cada año no más de lo que crece lo conserva para siempre; tomar más lo reduce cada vez más rápido hasta que colapsa.",
  "t3.forest":"Pregunta: sube la tala anual por encima de la cosecha segura. ¿En cuántos años desaparece el bosque? ¿Qué reglas podría poner un pueblo o un país?",
  "t4.forest":"Los bosques dan madera, leña, frutos, medicinas, aire y agua limpios y hogar a la fauna. La protección comunitaria (como la Gestión Forestal Conjunta en la India) y la reforestación ayudan a conservarlos.",
  "t2.energy":"Comparar fuentes: el carbón y el gas dan electricidad a cualquier hora pero emiten mucho CO₂; la solar y la eólica emiten muy poco en su vida útil pero dependen del tiempo y necesitan almacenamiento; la hidráulica y la nuclear son bajas en carbono pero tienen sus propios costes y riesgos.",
  "t3.energy":"Pregunta: escribe tres cosas que importan cuando un pueblo elige una central (coste, emisiones, terreno, agua, fiabilidad, seguridad, empleo). ¿Cuál pesarías más y por qué?",
  "t4.energy":"Los ingenieros comparan con números: coste por kWh, gramos de CO₂ por kWh, terreno y horas disponibles. Casi todos los sistemas eléctricos mezclan varias fuentes.",
  "q1":"En la pizarra: un recurso de {R} unidades se usa a {U} por año. ¿Cuánto duraría si nada lo repusiera? Si se regenera un {g} % al año, ¿cuál es la mayor cosecha anual segura?",
  "s1ok":"{U} ≤ {m}: la reserva puede recuperarse","s1no":"{U} > {m}: la reserva se reduce y se agota","a1":"unos {y} años; cosecha segura ≈ {m} al año",
  "q2":"Un país tiene una reserva de carbón de {R} millones de toneladas y usa {U} millones al año. ¿Cuántos años durará a este ritmo?",
  "s2a":"Años restantes = reserva ÷ uso anual","a2":"unos {y} años",
  "q3":"Una familia de {n} personas usa {l} L de agua por persona al día. ¿Cuánta agua es en un año?",
  "q4":"¿Cuánto CO₂ se ahorra al producir {k} kWh con paneles solares en vez de una central de carbón? (Carbón ≈ 820 g, solar ≈ 45 g por kWh.)",
  "a4":"unos {d} kg de CO₂ ahorrados",
  "c.ren":"renovable","c.non":"no renovable","c.sun":"luz solar","c.wind":"viento","c.water":"agua","c.forest":"bosque","c.coal":"carbón","c.oil":"petróleo","c.gas":"gas","c.ore":"mena metálica","c.left":"dura ≈ {y} años",
  "c.coalseam":"veta de carbón: bosques antiguos","c.oilpool":"petróleo y gas: vida marina antigua","c.mya":"millones de años enterrados","c.save":"ahorrar lo hace durar más","c.uneven":"solo hay en algunas regiones",
  "c.n2":"nitrógeno","c.o2":"oxígeno","c.ar":"argón","c.co2":"dióxido de carbono","c.uses":"respirar · quemar · energía eólica",
  "c.salt":"agua de mar","c.ice":"hielo y glaciares","c.ground":"agua subterránea","c.surf":"lagos y ríos","c.usable":"fácil de usar: menos del 1 %","c.harvest":"ahorrar · reutilizar · recoger lluvia",
  "c.h0":"humus","c.h1":"capa superior","c.h2":"subsuelo","c.h3":"roca meteorizada","c.h4":"roca madre","c.slow":"1 cm tarda cientos de años",
  "c.ok":"se mantiene sano","c.gone":"se agota en unos {n} años","c.stock":"reserva en 100 años","c.years100":"0 → 100 años",
  "e.coal":"carbón","e.gas":"gas natural","e.hydro":"hidráulica","e.solar":"energía solar","e.wind":"eólica","e.nuclear":"nuclear","c.co2kwh":"CO₂ en todo el ciclo de vida por kWh (IPCC, redondeado)",
  "c.f1":"coste por kWh","c.f2":"CO₂ y contaminación","c.f3":"terreno y agua","c.f4":"¿disponible día y noche?"
 },
 hi:{
  "sw.lt1":"1 वर्ष से कम","sw.yr1":"{n} वर्ष","sw.yrN":"{n} वर्ष","sw.isort":"एक संसाधन (प्रकृति की कोई चीज़ जिसे हम उपयोग करते हैं) की {R} इकाइयाँ हैं, और हम हर वर्ष {U} इकाइयाँ उपयोग करते हैं।","sw.ifossil":"एक देश के पास कोयले या तेल की {R} इकाइयाँ बची हैं और वह हर वर्ष {U} इकाइयाँ जलाता है।","sw.iair":"किसी शहर की साफ़ हवा को {R} इकाइयाँ मानिए; प्रदूषण हर वर्ष {U} इकाइयाँ खर्च करता है, और प्रकृति हर वर्ष {g} % साफ़ करती है।","sw.iwater":"एक कस्बे की झील और कुओं में {R} इकाई मीठा पानी है; लोग हर वर्ष {U} इकाइयाँ उपयोग करते हैं, और बारिश हर वर्ष {g} % फिर भरती है।","sw.isoil":"एक खेत में {R} इकाई ऊपरी मिट्टी (उपजाऊ ऊपरी परत) है; अपरदन हर वर्ष {U} इकाइयाँ ले जाता है, और यह हर वर्ष केवल {g} % फिर बनती है।","sw.iforest":"एक वन में पेड़ों की {R} इकाइयाँ हैं; हर वर्ष {U} इकाइयाँ काटी जाती हैं, और यह हर वर्ष {g} % फिर उगता है।","sw.ienergy":"एक क्षेत्र के पास एक ऊर्जा स्रोत की {R} इकाइयाँ हैं और वह हर वर्ष {U} इकाइयाँ उपयोग करता है।","sw.dFossil":"कोयला, तेल और गैस दबे हुए पौधों और समुद्री जीवों से करोड़ों वर्षों में बने: ये <b>अनवीकरणीय</b> हैं। एक बार उपयोग हुए तो खत्म।","sw.dEnergy":"कोयला और गैस खत्म हो जाते हैं और बहुत कार्बन डाइऑक्साइड छोड़ते हैं; धूप और हवा <b>नवीकरणीय</b> हैं और बहुत कम छोड़ते हैं, पर मौसम पर निर्भर करते हैं।","sw.dAir":"हवा एक मिश्रण है: लगभग 78 % नाइट्रोजन, 21 % ऑक्सीजन, 1 % आर्गन और 0.04 % कार्बन डाइऑक्साइड। प्रकृति हवा साफ़ करती है, पर एक सीमित रफ़्तार से: यह तभी <b>नवीकरणीय</b> है जब हम इसे उससे तेज़ गंदा न करें।","sw.dGen":"<b>नवीकरणीय</b> संसाधन फिर उग आते हैं (वन, मछलियाँ, पानी); <b>अनवीकरणीय</b> नहीं (कोयला, तेल, धातु अयस्क)। नवीकरणीय भी खत्म हो जाते हैं अगर हम उनके फिर उगने से ज़्यादा लें।","sw.noUse":"बिल्कुल उपयोग न हो तो यह कभी खत्म नहीं होता।","sw.left":"अगर कुछ भी फिर न उगे: बचे वर्ष = {R} ÷ {U} {e} <b>{y}</b>।","sw.g0run":"यह बिल्कुल फिर नहीं उगता (हर वर्ष 0 %), इसलिए यह खत्म हो जाएगा।","sw.g0stay":"यह बिल्कुल फिर नहीं उगता (हर वर्ष 0 %), इसलिए यह जैसा है वैसा ही रहता है।","sw.msy":"यह हर वर्ष {g} % फिर उगता है, इसलिए सुरक्षित रूप से लेने लायक मात्रा लगभग {g} % × {R} ÷ 4 ≈ <b>हर वर्ष {m}</b> है।","sw.ok":"{U} लेना इसके भीतर है: यह हमेशा <b>स्वस्थ रहता है</b>।","sw.gone":"{U} लेना इससे ज़्यादा है: यह लगभग {n} वर्षों में <b>खत्म हो जाता है</b>।","sw.tryG":"करके देखिए: पुनर्वृद्धि का स्लाइडर 0 से ऊपर कीजिए और भंडार की रेखा को सँभलते देखिए।","sw.tryU":"करके देखिए: \"हर वर्ष उपयोग\" स्लाइडर को {m} से नीचे लाइए और भंडार की रेखा को गिरना बंद करते देखिए।",
  "name":"प्राकृतिक संसाधन: नवीकरणीय और अनवीकरणीय, वायु, जल, मिट्टी, वन",
  "fsub":"R = संसाधन की मात्रा, U = हर वर्ष उपयोग, g = जीवित संसाधन की पुनर्वृद्धि (% प्रति वर्ष); नवीकरणीय भंडार हर वर्ष लगभग g × R ÷ 4 सदा दे सकता है",
  "idea":"प्राकृतिक संसाधन प्रकृति से मिलने वाली चीज़ें हैं: वायु, जल, मिट्टी, धूप, वन, खनिज और ईंधन। नवीकरणीय संसाधन मनुष्य के जीवनकाल में प्रकृति द्वारा फिर से भर जाते हैं (धूप, पवन, जल, वन यदि अधिक न काटें)। कोयला, पेट्रोलियम, गैस और धातु अयस्क जैसे अनवीकरणीय संसाधन करोड़ों वर्षों में बने और समाप्त हो जाते हैं। भूविज्ञान खनिजों और ईंधनों को असमान रूप से फैलाता है, इसलिए कुछ क्षेत्रों में बहुत अधिक हैं।",
  "p.R":"उपलब्ध मात्रा R","p.U":"हर वर्ष उपयोग U","p.g":"हर वर्ष पुनर्वृद्धि g",
  "ex.sort":"♻️ नवीकरणीय या अनवीकरणीय?","ex.fossil":"⛽ जीवाश्म ईंधन: बनना और बचे वर्ष","ex.air":"🌬️ वायु: किससे बनी है","ex.water":"💧 जल: एक कीमती बजट","ex.soil":"🌱 मिट्टी: परतें और निर्माण","ex.forest":"🌳 वन और संपोषित कटाई","ex.energy":"⚡ ऊर्जा स्रोतों की तुलना",
  "v.yrs":"कुछ न बढ़े तो बचे वर्ष","v.msy":"सबसे बड़ी सुरक्षित वार्षिक कटाई","v.fate":"100 वर्ष बाद","v.end":"100 वर्ष बाद बचा भंडार",
  "t1":"{R} इकाइयाँ, {U} प्रति वर्ष उपयोग से, लगभग {y} वर्ष चलेंगी अगर कुछ न भरे। अगर संसाधन हर वर्ष {g} % बढ़ता है, तो वह सुरक्षित रूप से लगभग {m} प्रति वर्ष दे सकता है; {U} प्रति वर्ष लेने पर: {f}।",
  "t2.sort":"छाँटना क्यों: सूर्य से चलने वाले प्राकृतिक चक्र नवीकरणीय संसाधनों को जल्दी भर देते हैं; अनवीकरणीय बहुत धीरे बनते हैं। नवीकरणीय भी कम पड़ सकते हैं अगर हम उन्हें भरने से तेज़ खर्च करें (भूजल, वन, मछलियाँ)।",
  "t3.sort":"पूछिए: क्या भूजल नवीकरणीय है? और मिट्टी? (दोनों भरते हैं, पर इतने धीरे कि अति-उपयोग उन्हें अनवीकरणीय जैसा बना देता है।)",
  "t4.sort":"सूर्य पृथ्वी का मुख्य ऊर्जा स्रोत है: वह पवन, वर्षा और पौधों की वृद्धि चलाता है, और जीवाश्म ईंधन भी पौधों द्वारा पकड़ी गई प्राचीन धूप सँजोए हैं।",
  "t2.fossil":"जीवाश्म ईंधन कैसे बने: कोयला लगभग 30 करोड़ वर्ष पहले दलदलों में दबे वनों से; पेट्रोलियम और प्राकृतिक गैस समुद्र तल की कीचड़ में दबे सूक्ष्म समुद्री पौधों और जीवों से। करोड़ों वर्षों की ऊष्मा और दाब ने उन्हें बदल दिया।",
  "t3.fossil":"पूछिए: आज की खपत पर हमारा भंडार कितने वर्ष चलेगा? अगर खपत हर वर्ष बढ़े तो उत्तर का क्या होगा?",
  "t4.fossil":"ईंधन बचाएँ: लाल बत्ती पर इंजन बंद करें, टायरों में सही हवा रखें, सार्वजनिक परिवहन और दक्ष चूल्हे अपनाएँ (पी.सी.आर.ए. के सुझाव)। भारत में कोयला मुख्यतः झारखंड, ओडिशा और छत्तीसगढ़ में है; पेट्रोलियम असम, गुजरात और समुद्र में मुंबई हाई में; अमेरिका में कोयला ऐपलाचिया और वायोमिंग में, पेट्रोलियम टेक्सास में।",
  "t2.air":"वायु एक मिश्रण है: लगभग 78 % नाइट्रोजन, 21 % ऑक्सीजन, लगभग 1 % आर्गन और केवल लगभग 0.04 % कार्बन डाइऑक्साइड, साथ में जलवाष्प। हम उसकी ऑक्सीजन साँस में लेते हैं, पौधे उसकी कार्बन डाइऑक्साइड लेते हैं, और चलती हवा पवनचक्कियाँ घुमाती है।",
  "t3.air":"पूछिए: 0.04 % कार्बन डाइऑक्साइड में छोटा-सा बदलाव जलवायु के लिए इतना महत्वपूर्ण क्यों है?",
  "t4.air":"स्वच्छ वायु भी संसाधन है: वाहनों, कारख़ानों और पराली जलाने का धुआँ उसे हानिकारक बनाता है। पवन ऊर्जा नवीकरणीय है; भारत और अमेरिका सबसे बड़े पवन ऊर्जा उत्पादकों में हैं।",
  "t2.water":"जल का बजट: पृथ्वी का लगभग 97.5 % पानी खारा समुद्री जल है; 2.5 % मीठे पानी में से अधिकतर हिमटोपियों और हिमनदों में जमा है या गहरे भूमिगत है। कुल पानी का 1 % से भी कम हमारे लिए आसानी से उपयोग योग्य है।",
  "t3.water":"पूछिए: आपका परिवार एक दिन में कितना पानी उपयोग करता है? कहाँ बचत हो सकती है? (टपकते नल, शावर की जगह बाल्टी, पौधों के लिए पानी का पुनः उपयोग।)",
  "t4.water":"वर्षा जल संचयन, टपक सिंचाई और झीलों व कुओं की रक्षा पानी उपलब्ध रखती है। भूजल धीरे भरता है, इसलिए वर्षा से भरने से अधिक पंप करने पर जलस्तर गिरता है।",
  "t2.soil":"मृदा परिच्छेदिका: ऊपर ह्यूमस से भरपूर गहरी ऊपरी मिट्टी जहाँ जड़ें और जीव हैं, उसके नीचे कम पोषक उपमृदा, फिर अपक्षयित चट्टान के टुकड़े, और सबसे नीचे ठोस आधार चट्टान। मिट्टी चट्टानों के अपक्षय और मृत पौधों-जीवों के सड़ने से बनती है।",
  "t3.soil":"पूछिए: 1 cm ऊपरी मिट्टी बनने में सैकड़ों वर्ष लग सकते हैं। उसे बहने या उड़ने से क्या बचाता है? (पौधों का आवरण, सीढ़ीदार खेत, समोच्च जुताई, वायु-अवरोधक पेड़।)",
  "t4.soil":"मिट्टियाँ अलग होती हैं: बलुई, चिकनी और दोमट; गंगा मैदान की जलोढ़ मिट्टी और दक्कन की काली मिट्टी बहुत उपजाऊ हैं। हमारा लगभग सारा भोजन मिट्टी से आता है।",
  "t2.forest":"संपोषित कटाई: वन या मछली भंडार अपने पूरे आकार के लगभग आधे पर सबसे तेज़ बढ़ता है। हर वर्ष जितना बढ़े उससे अधिक न लेने पर वह सदा रहता है; अधिक लेने पर वह तेज़ी से घटता है और ढह जाता है।",
  "t3.forest":"पूछिए: वार्षिक कटाई सुरक्षित सीमा से ऊपर ले जाइए। कितने वर्षों में वन ख़त्म होता है? एक गाँव या देश क्या नियम बना सकता है?",
  "t4.forest":"वन लकड़ी, ईंधन, फल, दवाइयाँ, स्वच्छ हवा और पानी तथा वन्यजीवों को घर देते हैं। सामुदायिक वन संरक्षण (जैसे भारत में संयुक्त वन प्रबंधन) और वृक्षारोपण उन्हें बचाने में मदद करते हैं।",
  "t2.energy":"स्रोतों की तुलना: कोयला और गैस किसी भी समय बिजली देते हैं पर बहुत कार्बन डाइऑक्साइड छोड़ते हैं; सौर और पवन अपने जीवनकाल में बहुत कम छोड़ते हैं पर मौसम पर निर्भर हैं और भंडारण चाहिए; जल विद्युत और परमाणु कम कार्बन वाले हैं पर उनकी अपनी लागत और जोखिम हैं।",
  "t3.energy":"पूछिए: जब कोई नगर बिजलीघर चुनता है तो तीन मायने रखने वाली बातें लिखिए (लागत, उत्सर्जन, भूमि, पानी, विश्वसनीयता, सुरक्षा, रोज़गार)। आप किसे सबसे अधिक महत्व देंगे, और क्यों?",
  "t4.energy":"इंजीनियर संख्याओं से तुलना करते हैं: प्रति k⁠Wh लागत, प्रति k⁠Wh ग्राम कार्बन डाइऑक्साइड, ज़रूरी भूमि और उपलब्ध घंटे। अधिकतर बिजली तंत्र कई स्रोत मिलाकर चलते हैं।",
  "q1":"बोर्ड पर: {R} इकाइयों का संसाधन {U} प्रति वर्ष उपयोग होता है। कुछ न भरे तो कितने वर्ष चलेगा? अगर वह हर वर्ष {g} % बढ़ता है, तो सबसे बड़ी सुरक्षित वार्षिक कटाई क्या है?",
  "s1ok":"{U} ≤ {m}: भंडार फिर बढ़ सकता है","s1no":"{U} > {m}: भंडार घटकर ख़त्म होता है","a1":"लगभग {y} वर्ष; सुरक्षित कटाई ≈ {m} प्रति वर्ष",
  "q2":"एक देश के पास {R} करोड़ टन कोयले का भंडार है और वह हर वर्ष {U} करोड़ टन उपयोग करता है। इस दर से कितने वर्ष चलेगा?",
  "s2a":"बचे वर्ष = भंडार ÷ वार्षिक उपयोग","a2":"लगभग {y} वर्ष",
  "q3":"{n} लोगों का परिवार प्रति व्यक्ति प्रतिदिन {l} L पानी उपयोग करता है। एक वर्ष में कितना पानी हुआ?",
  "q4":"कोयला बिजलीघर के बजाय सौर पैनलों से {k} k⁠Wh बिजली बनाने पर कितनी कार्बन डाइऑक्साइड बचती है? (कोयला ≈ 820 g, सौर ≈ 45 g प्रति k⁠Wh।)",
  "a4":"लगभग {d} kg कार्बन डाइऑक्साइड की बचत",
  "c.ren":"नवीकरणीय","c.non":"अनवीकरणीय","c.sun":"धूप","c.wind":"पवन","c.water":"जल","c.forest":"वन","c.coal":"कोयला","c.oil":"पेट्रोलियम","c.gas":"गैस","c.ore":"धातु अयस्क","c.left":"≈ {y} वर्ष चलेगा",
  "c.coalseam":"कोयले की परत: प्राचीन वन","c.oilpool":"तेल और गैस: प्राचीन समुद्री जीव","c.mya":"करोड़ों वर्ष दबे रहे","c.save":"बचत से अधिक चलेगा","c.uneven":"केवल कुछ क्षेत्रों में मिलता है",
  "c.n2":"नाइट्रोजन","c.o2":"ऑक्सीजन","c.ar":"आर्गन","c.co2":"कार्बन डाइऑक्साइड","c.uses":"साँस · जलना · पवन ऊर्जा",
  "c.salt":"समुद्री जल","c.ice":"बर्फ़ और हिमनद","c.ground":"भूजल","c.surf":"झीलें और नदियाँ","c.usable":"आसानी से उपयोग योग्य: 1 % से कम","c.harvest":"बचाएँ · फिर उपयोग · वर्षा जल संचयन",
  "c.h0":"ह्यूमस","c.h1":"ऊपरी मिट्टी","c.h2":"उपमृदा","c.h3":"अपक्षयित चट्टान","c.h4":"आधार चट्टान","c.slow":"1 cm में सैकड़ों वर्ष",
  "c.ok":"स्वस्थ बना रहता है","c.gone":"लगभग {n} वर्ष में ख़त्म","c.stock":"100 वर्षों में भंडार","c.years100":"0 → 100 वर्ष",
  "e.coal":"कोयला","e.gas":"प्राकृतिक गैस","e.hydro":"जल विद्युत","e.solar":"सौर","e.wind":"पवन","e.nuclear":"परमाणु","c.co2kwh":"पूरे जीवनचक्र में प्रति k⁠Wh कार्बन डाइऑक्साइड (आई.पी.सी.सी., गोल किया)",
  "c.f1":"प्रति k⁠Wh लागत","c.f2":"कार्बन डाइऑक्साइड और वायु प्रदूषण","c.f3":"ज़रूरी भूमि और पानी","c.f4":"दिन-रात उपलब्ध?"
 },
 te:{
  "sw.lt1":"1 సంవత్సరం కంటే తక్కువ","sw.yr1":"{n} సంవత్సరం","sw.yrN":"{n} సంవత్సరాలు","sw.isort":"ఒక వనరు (మనం వాడే ప్రకృతి వస్తువు) నిల్వ {R} యూనిట్లు; మనం ఏటా వాడేది {U} యూనిట్లు.","sw.ifossil":"ఒక దేశంలో మిగిలిన బొగ్గు లేదా చమురు {R} యూనిట్లు; ఏటా కాల్చేది {U} యూనిట్లు.","sw.iair":"ఒక నగరంలో శుభ్రమైన గాలిని {R} యూనిట్లుగా ఊహించండి; కాలుష్యం ఏటా ఖర్చు చేసేది {U} యూనిట్లు, ప్రకృతి ఏటా శుభ్రం చేసేది {g} %.","sw.iwater":"ఒక పట్టణపు చెరువు, బావుల్లో మంచినీరు {R} యూనిట్లు; ప్రజలు ఏటా వాడేది {U} యూనిట్లు, వర్షం ఏటా తిరిగి నింపేది {g} %.","sw.isoil":"ఒక పొలంలో పైమట్టి (సారవంతమైన పై పొర) {R} యూనిట్లు; కోత ఏటా తీసుకెళ్లేది {U} యూనిట్లు, ఏటా తిరిగి ఏర్పడేది కేవలం {g} %.","sw.iforest":"ఒక అడవిలో చెట్లు {R} యూనిట్లు; ఏటా నరికేవి {U} యూనిట్లు, ఏటా తిరిగి పెరిగేది {g} %.","sw.ienergy":"ఒక ప్రాంతంలో ఒక శక్తి వనరు {R} యూనిట్లు; ఏటా వాడేది {U} యూనిట్లు.","sw.dFossil":"బొగ్గు, చమురు, వాయువు భూమిలో కూరుకుపోయిన మొక్కలు, సముద్ర జీవుల నుంచి లక్షలాది సంవత్సరాల్లో ఏర్పడ్డాయి: అవి <b>పునరుత్పాదకం కానివి</b>. ఒకసారి వాడితే అయిపోతాయి.","sw.dEnergy":"బొగ్గు, వాయువు అయిపోతాయి, చాలా కార్బన్ డయాక్సైడ్ విడుదల చేస్తాయి; సూర్యరశ్మి, గాలి <b>పునరుత్పాదకం</b>, చాలా తక్కువ విడుదల చేస్తాయి, కానీ వాతావరణంపై ఆధారపడతాయి.","sw.dAir":"గాలి ఒక మిశ్రమం: సుమారు 78 % నైట్రోజన్, 21 % ఆక్సిజన్, 1 % ఆర్గాన్, 0.04 % కార్బన్ డయాక్సైడ్. ప్రకృతి గాలిని శుభ్రం చేస్తుంది, కానీ ఒక పరిమిత వేగంతోనే: దానికంటే వేగంగా మనం మలినం చేయకపోతేనే అది <b>పునరుత్పాదకం</b>.","sw.dGen":"<b>పునరుత్పాదక</b> వనరులు తిరిగి పెరుగుతాయి (అడవులు, చేపలు, నీరు); <b>పునరుత్పాదకం కానివి</b> పెరగవు (బొగ్గు, చమురు, లోహ ఖనిజాలు). తిరిగి పెరిగే దానికంటే ఎక్కువ తీసుకుంటే పునరుత్పాదక వనరులు కూడా అయిపోతాయి.","sw.noUse":"అసలు వాడకపోతే అది ఎప్పటికీ అయిపోదు.","sw.left":"ఏదీ తిరిగి పెరగకపోతే: మిగిలిన సంవత్సరాలు = {R} ÷ {U} {e} <b>{y}</b>.","sw.g0run":"ఇది అసలు తిరిగి పెరగదు (ఏటా 0 %), కాబట్టి అయిపోతుంది.","sw.g0stay":"ఇది అసలు తిరిగి పెరగదు (ఏటా 0 %), కాబట్టి ఉన్నది ఉన్నట్టే ఉంటుంది.","sw.msy":"ఇది ఏటా {g} % తిరిగి పెరుగుతుంది, కాబట్టి సురక్షితంగా తీసుకోగలిగేది సుమారు {g} % × {R} ÷ 4 ≈ <b>ఏటా {m}</b>.","sw.ok":"తీసుకునేది {U}; ఇది ఆ పరిమితిలోనే ఉంది: వనరు ఎప్పటికీ <b>ఆరోగ్యంగా ఉంటుంది</b>.","sw.gone":"తీసుకునేది {U}; ఇది ఆ పరిమితి కంటే ఎక్కువ: సుమారు {n} సంవత్సరాల్లో వనరు <b>అయిపోతుంది</b>.","sw.tryG":"ప్రయత్నించండి: తిరిగి పెరిగే స్లైడర్‌ను 0 కంటే పైకి జరిపి, నిల్వ రేఖ కోలుకోవడం మొదలవడం చూడండి.","sw.tryU":"ప్రయత్నించండి: \"ఏటా వాడకం\" స్లైడర్‌ను {m} కంటే కిందికి జరిపి, నిల్వ రేఖ పడిపోవడం ఆగడం చూడండి.",
  "name":"సహజ వనరులు: పునరుత్పాదక, పునరుత్పాదకం కాని, గాలి, నీరు, మట్టి, అడవులు",
  "fsub":"R = వనరు పరిమాణం, U = ఏటా వాడకం, g = జీవ వనరు తిరిగి పెరిగే వేగం (ఏటా %); పునరుత్పాదక నిల్వ ఏటా సుమారు g × R ÷ 4 శాశ్వతంగా ఇవ్వగలదు",
  "idea":"సహజ వనరులు ప్రకృతి నుండి మనం వాడేవి: గాలి, నీరు, మట్టి, ఎండ, అడవులు, ఖనిజాలు, ఇంధనాలు. పునరుత్పాదక వనరులు మనిషి జీవితకాలంలోనే ప్రకృతి తిరిగి నింపుతుంది (ఎండ, గాలి, నీరు, అతిగా నరకని అడవులు). బొగ్గు, పెట్రోలియం, వాయువు, లోహ ఖనిజాల వంటి పునరుత్పాదకం కాని వనరులు కోట్ల సంవత్సరాల్లో ఏర్పడి ఖర్చయిపోతాయి. భూగర్భశాస్త్రం ఖనిజాలు, ఇంధనాలను అసమానంగా పంచుతుంది, కాబట్టి కొన్ని ప్రాంతాల్లో ఎక్కువగా ఉంటాయి.",
  "p.R":"అందుబాటులో పరిమాణం R","p.U":"ఏటా వాడకం U","p.g":"ఏటా తిరిగి పెరుగుదల g",
  "ex.sort":"♻️ పునరుత్పాదకమా, కాదా?","ex.fossil":"⛽ శిలాజ ఇంధనాలు: ఏర్పడటం, మిగిలిన సంవత్సరాలు","ex.air":"🌬️ గాలి: దేనితో తయారైంది","ex.water":"💧 నీరు: విలువైన బడ్జెట్","ex.soil":"🌱 మట్టి: పొరలు, ఏర్పడటం","ex.forest":"🌳 అడవులు, సుస్థిర సేకరణ","ex.energy":"⚡ శక్తి వనరుల పోలిక",
  "v.yrs":"ఏదీ పెరగకపోతే మిగిలిన సంవత్సరాలు","v.msy":"అతిపెద్ద సురక్షిత వార్షిక సేకరణ","v.fate":"100 ఏళ్ల తర్వాత","v.end":"100 ఏళ్ల తర్వాత మిగిలిన నిల్వ",
  "t1":"{R} యూనిట్లను ఏటా {U} చొప్పున వాడితే, ఏదీ తిరిగి నింపకపోతే సుమారు {y} సంవత్సరాలు వస్తాయి. వనరు ఏటా {g} % తిరిగి పెరిగితే, అది సురక్షితంగా ఏటా సుమారు {m} ఇవ్వగలదు; ఏటా {U} తీసుకుంటే: {f}.",
  "t2.sort":"ఎందుకు వర్గీకరించాలి: సూర్యుడు నడిపే సహజ చక్రాలు పునరుత్పాదక వనరులను త్వరగా నింపుతాయి; పునరుత్పాదకం కానివి చాలా నెమ్మదిగా ఏర్పడతాయి. పునరుత్పాదకాలు కూడా, కోలుకునే దానికంటే వేగంగా వాడితే తగ్గిపోతాయి (భూగర్భ జలం, అడవులు, చేపలు).",
  "t3.sort":"అడగండి: భూగర్భ జలం పునరుత్పాదకమా? మట్టి? (రెండూ కోలుకుంటాయి, కానీ అంత నెమ్మదిగా కాబట్టి అతి వాడకం వాటిని పునరుత్పాదకం కానివిలా చేస్తుంది.)",
  "t4.sort":"సూర్యుడు భూమి ప్రధాన శక్తి వనరు: గాలి, వాన, మొక్కల పెరుగుదలను నడుపుతాడు; శిలాజ ఇంధనాలు కూడా మొక్కలు పట్టుకున్న ప్రాచీన సూర్యకాంతిని దాచుకున్నాయి.",
  "t2.fossil":"శిలాజ ఇంధనాలు ఎలా ఏర్పడ్డాయి: బొగ్గు సుమారు 30 కోట్ల ఏళ్ల క్రితం చిత్తడుల్లో పూడుకున్న అడవుల నుండి; పెట్రోలియం, సహజ వాయువు సముద్ర అడుగు బురదలో పూడుకున్న సూక్ష్మ సముద్ర మొక్కలు, జీవుల నుండి. కోట్ల ఏళ్ల వేడి, పీడనం వాటిని మార్చాయి.",
  "t3.fossil":"అడగండి: నేటి వాడకంలో మన నిల్వ ఎన్ని సంవత్సరాలు వస్తుంది? వాడకం ఏటా పెరిగితే సమాధానం ఏమవుతుంది?",
  "t4.fossil":"ఇంధనం ఆదా: ఎర్ర లైటు వద్ద ఇంజను ఆపండి, టైర్లలో సరైన గాలి ఉంచండి, ప్రజా రవాణా, సమర్థ పొయ్యిలు వాడండి (పీసీఆర్‌ఏ సూచనలు). భారత్‌లో బొగ్గు ముఖ్యంగా ఝార్ఖండ్, ఒడిశా, ఛత్తీస్‌గఢ్‌లో; పెట్రోలియం అస్సాం, గుజరాత్, సముద్రంలోని ముంబై హైలో; అమెరికాలో బొగ్గు అప్పలాచియా, వ్యోమింగ్‌లో, పెట్రోలియం టెక్సాస్‌లో.",
  "t2.air":"గాలి ఒక మిశ్రమం: సుమారు 78 % నైట్రోజన్, 21 % ఆక్సిజన్, దాదాపు 1 % ఆర్గాన్, కేవలం సుమారు 0.04 % కార్బన్ డయాక్సైడ్, దానితో పాటు నీటి ఆవిరి. మనం దాని ఆక్సిజన్ పీలుస్తాం, మొక్కలు దాని కార్బన్ డయాక్సైడ్ వాడతాయి, కదిలే గాలి గాలిమరలను తిప్పుతుంది.",
  "t3.air":"అడగండి: 0.04 % కార్బన్ డయాక్సైడ్‌లో చిన్న మార్పు శీతోష్ణస్థితికి ఎందుకు అంత ముఖ్యం?",
  "t4.air":"శుభ్రమైన గాలి కూడా వనరే: వాహనాలు, కర్మాగారాలు, పంట వ్యర్థాల దహనం పొగ దాన్ని హానికరం చేస్తుంది. పవన శక్తి పునరుత్పాదకం; భారత్, అమెరికా అతిపెద్ద పవన విద్యుత్ ఉత్పత్తిదారుల్లో ఉన్నాయి.",
  "t2.water":"నీటి బడ్జెట్: భూమిపై నీటిలో సుమారు 97.5 % ఉప్పు సముద్ర నీరు; 2.5 % మంచి నీటిలో ఎక్కువ భాగం ధ్రువ మంచు, హిమానీనదాల్లో గడ్డకట్టి లేదా లోతుగా భూగర్భంలో ఉంది. మొత్తం నీటిలో 1 % కంటే తక్కువే మనం సులభంగా వాడగలం.",
  "t3.water":"అడగండి: మీ కుటుంబం రోజుకు ఎంత నీరు వాడుతుంది? ఎక్కడ ఆదా చేయవచ్చు? (కారే కుళాయిలు, షవర్ బదులు బకెట్, మొక్కలకు నీటిని మళ్లీ వాడటం.)",
  "t4.water":"వర్షపు నీటి సేకరణ, బిందు సేద్యం, చెరువులు-బావుల రక్షణ నీటిని అందుబాటులో ఉంచుతాయి. భూగర్భ జలం నెమ్మదిగా నిండుతుంది, వర్షం నింపే దానికంటే ఎక్కువ తోడితే నీటిమట్టం పడిపోతుంది.",
  "t2.soil":"మృత్తిక పొరలు: పైన వేర్లు, జీవులు ఉండే హ్యూమస్ నిండిన నల్లని పైమట్టి, కింద తక్కువ పోషకాల అడుగుమట్టి, దాని కింద శైథిల్య శిలా ముక్కలు, అట్టడుగున గట్టి పునాది శిల. శిలలు శిథిలమై, చనిపోయిన మొక్కలు-జంతువులు కుళ్లి మట్టి ఏర్పడుతుంది.",
  "t3.soil":"అడగండి: 1 cm పైమట్టి ఏర్పడటానికి వందల ఏళ్లు పట్టవచ్చు. అది కొట్టుకుపోకుండా, ఎగిరిపోకుండా ఏది కాపాడుతుంది? (మొక్కల కప్పు, మెట్ల పొలాలు, వాలుకు అడ్డంగా దున్నడం, గాలి అడ్డు చెట్లు.)",
  "t4.soil":"మట్టి రకాలు: ఇసుక, బంకమట్టి, గరప; గంగా మైదానపు ఒండ్రుమట్టి, దక్కన్ నల్లరేగడి చాలా సారవంతమైనవి. మన ఆహారమంతా దాదాపు మట్టి నుండే.",
  "t2.forest":"సుస్థిర సేకరణ: అడవి లేదా చేపల నిల్వ తన పూర్తి పరిమాణంలో సుమారు సగం ఉన్నప్పుడు వేగంగా పెరుగుతుంది. ఏటా పెరిగినంత మాత్రమే తీసుకుంటే శాశ్వతంగా ఉంటుంది; ఎక్కువ తీసుకుంటే వేగంగా తగ్గి కూలిపోతుంది.",
  "t3.forest":"అడగండి: వార్షిక నరికివేతను సురక్షిత సేకరణకు మించి పెంచండి. ఎన్ని సంవత్సరాల్లో అడవి అదృశ్యమవుతుంది? ఒక గ్రామం లేదా దేశం ఏ నియమాలు పెట్టవచ్చు?",
  "t4.forest":"అడవులు కలప, వంటచెరకు, పండ్లు, మందులు, శుభ్రమైన గాలి-నీరు, వన్యప్రాణులకు ఆవాసం ఇస్తాయి. సామూహిక అటవీ రక్షణ (భారత్‌లో ఉమ్మడి అటవీ నిర్వహణ వంటిది), తిరిగి నాటడం వాటిని కాపాడతాయి.",
  "t2.energy":"వనరుల పోలిక: బొగ్గు, వాయువు ఏ సమయంలోనైనా విద్యుత్ ఇస్తాయి కానీ ఎక్కువ కార్బన్ డయాక్సైడ్ విడుదల చేస్తాయి; సౌర, పవన తమ జీవితకాలంలో చాలా తక్కువ విడుదల చేస్తాయి కానీ వాతావరణంపై ఆధారపడతాయి, నిల్వ అవసరం; జల, అణు విద్యుత్ తక్కువ కార్బన్ కానీ వాటి సొంత ఖర్చులు, ప్రమాదాలు ఉన్నాయి.",
  "t3.energy":"అడగండి: ఒక పట్టణం విద్యుత్ కేంద్రాన్ని ఎంచుకునేటప్పుడు ముఖ్యమైన మూడు విషయాలు రాయండి (ఖర్చు, ఉద్గారాలు, భూమి, నీరు, నమ్మకం, భద్రత, ఉద్యోగాలు). దేనికి ఎక్కువ ప్రాధాన్యం ఇస్తారు, ఎందుకు?",
  "t4.energy":"ఇంజినీర్లు సంఖ్యలతో పోలుస్తారు: k⁠Wh కి ఖర్చు, k⁠Wh కి గ్రాముల కార్బన్ డయాక్సైడ్, అవసరమైన భూమి, అందుబాటు గంటలు. చాలా విద్యుత్ వ్యవస్థలు అనేక వనరులను కలుపుతాయి.",
  "q1":"బోర్డుపై: {R} యూనిట్ల వనరును ఏటా {U} చొప్పున వాడతారు. ఏదీ నింపకపోతే ఎన్ని సంవత్సరాలు వస్తుంది? ఏటా {g} % తిరిగి పెరిగితే అతిపెద్ద సురక్షిత వార్షిక సేకరణ ఎంత?",
  "s1ok":"{U} ≤ {m}: నిల్వ కోలుకోగలదు","s1no":"{U} > {m}: నిల్వ తగ్గి ఖర్చయిపోతుంది","a1":"సుమారు {y} సంవత్సరాలు; సురక్షిత సేకరణ ≈ ఏటా {m}",
  "q2":"ఒక దేశం వద్ద {R} కోట్ల టన్నుల బొగ్గు నిల్వ ఉంది, ఏటా {U} కోట్ల టన్నులు వాడుతుంది. ఈ రేటుతో ఎన్ని సంవత్సరాలు వస్తుంది?",
  "s2a":"మిగిలిన సంవత్సరాలు = నిల్వ ÷ వార్షిక వాడకం","a2":"సుమారు {y} సంవత్సరాలు",
  "q3":"{n} మంది కుటుంబం ఒక్కొక్కరు రోజుకు {l} L నీరు వాడతారు. సంవత్సరంలో ఎంత నీరు?",
  "q4":"బొగ్గు కేంద్రం బదులు సౌర ఫలకాలతో {k} k⁠Wh విద్యుత్ తయారు చేస్తే ఎంత కార్బన్ డయాక్సైడ్ ఆదా? (బొగ్గు ≈ 820 g, సౌర ≈ 45 g ప్రతి k⁠Wh.)",
  "a4":"సుమారు {d} kg కార్బన్ డయాక్సైడ్ ఆదా",
  "c.ren":"పునరుత్పాదక","c.non":"పునరుత్పాదకం కాని","c.sun":"ఎండ","c.wind":"గాలి","c.water":"నీరు","c.forest":"అడవి","c.coal":"బొగ్గు","c.oil":"పెట్రోలియం","c.gas":"వాయువు","c.ore":"లోహ ఖనిజం","c.left":"≈ {y} సంవత్సరాలు వస్తుంది",
  "c.coalseam":"బొగ్గు పొర: ప్రాచీన అడవులు","c.oilpool":"చమురు, వాయువు: ప్రాచీన సముద్ర జీవులు","c.mya":"కోట్ల ఏళ్లు పూడుకుపోయి","c.save":"ఆదాతో ఎక్కువ కాలం","c.uneven":"కొన్ని ప్రాంతాల్లోనే దొరుకుతుంది",
  "c.n2":"నైట్రోజన్","c.o2":"ఆక్సిజన్","c.ar":"ఆర్గాన్","c.co2":"కార్బన్ డయాక్సైడ్","c.uses":"శ్వాస · దహనం · పవన శక్తి",
  "c.salt":"సముద్ర నీరు","c.ice":"మంచు, హిమానీనదాలు","c.ground":"భూగర్భ జలం","c.surf":"చెరువులు, నదులు","c.usable":"సులభంగా వాడగలిగేది: 1 % కంటే తక్కువ","c.harvest":"ఆదా · మళ్లీ వాడకం · వర్షపు నీటి సేకరణ",
  "c.h0":"హ్యూమస్","c.h1":"పైమట్టి","c.h2":"అడుగుమట్టి","c.h3":"శైథిల్య శిల","c.h4":"పునాది శిల","c.slow":"1 cm కు వందల ఏళ్లు",
  "c.ok":"ఆరోగ్యంగా ఉంటుంది","c.gone":"సుమారు {n} ఏళ్లలో ఖర్చు","c.stock":"100 ఏళ్లలో నిల్వ","c.years100":"0 → 100 సంవత్సరాలు",
  "e.coal":"బొగ్గు","e.gas":"సహజ వాయువు","e.hydro":"జల విద్యుత్","e.solar":"సౌర","e.wind":"పవన","e.nuclear":"అణు","c.co2kwh":"జీవితచక్రంలో k⁠Wh కి కార్బన్ డయాక్సైడ్ (ఐపీసీసీ, సుమారు)",
  "c.f1":"k⁠Wh కి ఖర్చు","c.f2":"కార్బన్ డయాక్సైడ్, వాయు కాలుష్యం","c.f3":"అవసరమైన భూమి, నీరు","c.f4":"రాత్రింబవళ్లు అందుబాటు?"
 },
 ta:{
  "sw.lt1":"1 ஆண்டுக்கும் குறைவு","sw.yr1":"{n} ஆண்டு","sw.yrN":"{n} ஆண்டுகள்","sw.isort":"ஒரு வளத்தின் (நாம் பயன்படுத்தும் இயற்கைப் பொருள்) இருப்பு {R} அலகுகள்; ஆண்டுக்கு நாம் பயன்படுத்துவது {U} அலகுகள்.","sw.ifossil":"ஒரு நாட்டில் மீதமுள்ள நிலக்கரி அல்லது எண்ணெய் {R} அலகுகள்; ஆண்டுக்கு எரிப்பது {U} அலகுகள்.","sw.iair":"ஒரு நகரின் தூய காற்றை {R} அலகுகளாக நினையுங்கள்; மாசு ஆண்டுக்குச் செலவழிப்பது {U} அலகுகள், இயற்கை ஆண்டுக்குச் சுத்தம் செய்வது {g} %.","sw.iwater":"ஒரு ஊரின் ஏரியிலும் கிணறுகளிலும் உள்ள நன்னீர் {R} அலகுகள்; மக்கள் ஆண்டுக்குப் பயன்படுத்துவது {U} அலகுகள், மழை ஆண்டுக்கு மீண்டும் நிரப்புவது {g} %.","sw.isoil":"ஒரு வயலில் மேல்மண் (வளமான மேல் அடுக்கு) {R} அலகுகள்; அரிப்பு ஆண்டுக்கு எடுத்துச் செல்வது {U} அலகுகள், ஆண்டுக்கு மீண்டும் உருவாவது {g} % மட்டுமே.","sw.iforest":"ஒரு காட்டில் மரங்கள் {R} அலகுகள்; ஆண்டுக்கு வெட்டப்படுவது {U} அலகுகள், ஆண்டுக்கு மீண்டும் வளர்வது {g} %.","sw.ienergy":"ஒரு பகுதியில் ஓர் ஆற்றல் மூலம் {R} அலகுகள்; ஆண்டுக்குப் பயன்படுத்துவது {U} அலகுகள்.","sw.dFossil":"நிலக்கரி, எண்ணெய், வாயு ஆகியவை புதைந்த தாவரங்கள், கடல் உயிரினங்களிலிருந்து பல மில்லியன் ஆண்டுகளில் உருவானவை: இவை <b>புதுப்பிக்க இயலாதவை</b>. ஒருமுறை பயன்படுத்தினால் தீர்ந்துவிடும்.","sw.dEnergy":"நிலக்கரியும் வாயுவும் தீர்ந்துவிடும், நிறைய கார்பன் டைஆக்சைடை வெளியிடும்; சூரியனும் காற்றும் <b>புதுப்பிக்கத்தக்கவை</b>, மிகக் குறைவாக வெளியிடும், ஆனால் வானிலையைச் சார்ந்தவை.","sw.dAir":"காற்று ஒரு கலவை: சுமார் 78 % நைட்ரஜன், 21 % ஆக்சிஜன், 1 % ஆர்கான், 0.04 % கார்பன் டைஆக்சைடு. இயற்கை காற்றைச் சுத்தம் செய்கிறது, ஆனால் ஒரு வரம்பான வேகத்தில்தான்: அதை விட வேகமாக நாம் மாசுபடுத்தாவிட்டால் மட்டுமே அது <b>புதுப்பிக்கத்தக்கது</b>.","sw.dGen":"<b>புதுப்பிக்கத்தக்க</b> வளங்கள் மீண்டும் வளரும் (காடுகள், மீன்கள், நீர்); <b>புதுப்பிக்க இயலாதவை</b> வளராது (நிலக்கரி, எண்ணெய், உலோகத் தாதுக்கள்). மீண்டும் வளர்வதை விட அதிகம் எடுத்தால் புதுப்பிக்கத்தக்கவையும் தீர்ந்துவிடும்.","sw.noUse":"பயன்பாடே இல்லாவிட்டால் அது ஒருபோதும் தீராது.","sw.left":"எதுவும் மீண்டும் வளராவிட்டால்: மீதமுள்ள ஆண்டுகள் = {R} ÷ {U} {e} <b>{y}</b>.","sw.g0run":"இது மீண்டும் வளர்வதே இல்லை (ஆண்டுக்கு 0 %), எனவே தீர்ந்துவிடும்.","sw.g0stay":"இது மீண்டும் வளர்வதே இல்லை (ஆண்டுக்கு 0 %), எனவே உள்ளபடியே இருக்கும்.","sw.msy":"இது ஆண்டுக்கு {g} % மீண்டும் வளர்கிறது, எனவே பாதுகாப்பாக எடுக்கக்கூடியது சுமார் {g} % × {R} ÷ 4 ≈ <b>ஆண்டுக்கு {m}</b>.","sw.ok":"எடுப்பது {U}; இது அந்த வரம்புக்குள் உள்ளது: வளம் என்றென்றும் <b>நலமாக இருக்கும்</b>.","sw.gone":"எடுப்பது {U}; இது அந்த வரம்பை விட அதிகம்: சுமார் {n} ஆண்டுகளில் வளம் <b>தீர்ந்துவிடும்</b>.","sw.tryG":"முயன்று பாருங்கள்: மீள்வளர்ச்சி நகர்த்தியை 0 க்கு மேல் கூட்டி, இருப்புக் கோடு மீளத் தொடங்குவதைப் பாருங்கள்.","sw.tryU":"முயன்று பாருங்கள்: \"ஆண்டுப் பயன்பாடு\" நகர்த்தியை {m} அளவை விடக் குறைவாக நகர்த்தி, இருப்புக் கோடு இறங்குவது நிற்பதைப் பாருங்கள்.",
  "name":"இயற்கை வளங்கள்: புதுப்பிக்கத்தக்கவை, புதுப்பிக்க இயலாதவை, காற்று, நீர், மண், காடுகள்",
  "fsub":"R = வளத்தின் அளவு, U = ஆண்டுதோறும் பயன்பாடு, g = உயிர் வளம் மீண்டும் வளரும் வீதம் (ஆண்டுக்கு %); புதுப்பிக்கத்தக்க இருப்பு ஆண்டுக்குச் சுமார் g × R ÷ 4 என்றென்றும் தர முடியும்",
  "idea":"இயற்கை வளங்கள் நாம் இயற்கையிலிருந்து பெறுபவை: காற்று, நீர், மண், சூரிய ஒளி, காடுகள், கனிமங்கள், எரிபொருள்கள். புதுப்பிக்கத்தக்க வளங்களை இயற்கை ஒரு மனித வாழ்நாளுக்குள் மீண்டும் நிரப்புகிறது (சூரிய ஒளி, காற்று, நீர், அளவுக்கு மீறி வெட்டாத காடுகள்). நிலக்கரி, பெட்ரோலியம், எரிவாயு, உலோகத் தாதுக்கள் போன்ற புதுப்பிக்க இயலாதவை பல கோடி ஆண்டுகளில் உருவானவை, தீர்ந்துவிடும். புவியியல் கனிமங்களையும் எரிபொருள்களையும் சமமின்றிப் பரப்புகிறது; சில பகுதிகளில் மிக அதிகம்.",
  "p.R":"கிடைக்கும் அளவு R","p.U":"ஆண்டுப் பயன்பாடு U","p.g":"ஆண்டு மீள்வளர்ச்சி g",
  "ex.sort":"♻️ புதுப்பிக்கத்தக்கதா, இல்லையா?","ex.fossil":"⛽ புதைபடிவ எரிபொருள்கள்: உருவாதல், மீதி ஆண்டுகள்","ex.air":"🌬️ காற்று: எதனால் ஆனது","ex.water":"💧 நீர்: விலைமதிப்பற்ற வரவுசெலவு","ex.soil":"🌱 மண்: அடுக்குகள், உருவாதல்","ex.forest":"🌳 காடுகளும் நிலைத்த அறுவடையும்","ex.energy":"⚡ ஆற்றல் மூலங்களின் ஒப்பீடு",
  "v.yrs":"எதுவும் வளராவிட்டால் மீதி ஆண்டுகள்","v.msy":"மிகப் பெரிய பாதுகாப்பான ஆண்டு அறுவடை","v.fate":"100 ஆண்டுகளுக்குப் பின்","v.end":"100 ஆண்டுகளுக்குப் பின் மீதி இருப்பு",
  "t1":"{R} அலகுகளை ஆண்டுக்கு {U} வீதம் பயன்படுத்தினால், எதுவும் நிரப்பாவிட்டால் சுமார் {y} ஆண்டுகள் வரும். வளம் ஆண்டுக்கு {g} % மீண்டும் வளர்ந்தால் ஆண்டுக்குச் சுமார் {m} பாதுகாப்பாகத் தர முடியும்; ஆண்டுக்கு {U} எடுத்தால்: {f}.",
  "t2.sort":"ஏன் வகைப்படுத்த வேண்டும்: சூரியன் இயக்கும் இயற்கைச் சுழற்சிகள் புதுப்பிக்கத்தக்க வளங்களை விரைவில் நிரப்புகின்றன; புதுப்பிக்க இயலாதவை மிக மெதுவாக உருவாகின்றன. மீள்வதைவிட வேகமாகப் பயன்படுத்தினால் புதுப்பிக்கத்தக்கவையும் குறையும் (நிலத்தடி நீர், காடுகள், மீன்கள்).",
  "t3.sort":"கேளுங்கள்: நிலத்தடி நீர் புதுப்பிக்கத்தக்கதா? மண்? (இரண்டும் மீள்கின்றன, ஆனால் மிக மெதுவாக; அதிகப் பயன்பாடு அவற்றைப் புதுப்பிக்க இயலாதவை போல ஆக்குகிறது.)",
  "t4.sort":"சூரியனே பூமியின் முதன்மை ஆற்றல் மூலம்: காற்று, மழை, தாவர வளர்ச்சியை இயக்குகிறது; புதைபடிவ எரிபொருள்களும் தாவரங்கள் பிடித்த பழங்கால சூரிய ஒளியைச் சேமித்துள்ளன.",
  "t2.fossil":"புதைபடிவ எரிபொருள்கள் எப்படி உருவாயின: நிலக்கரி சுமார் 30 கோடி ஆண்டுகளுக்கு முன் சதுப்புகளில் புதைந்த காடுகளிலிருந்து; பெட்ரோலியமும் இயற்கை எரிவாயுவும் கடலடிச் சேற்றில் புதைந்த நுண்ணிய கடல் தாவரங்கள், உயிர்களிலிருந்து. பல கோடி ஆண்டுகளின் வெப்பமும் அழுத்தமும் அவற்றை மாற்றின.",
  "t3.fossil":"கேளுங்கள்: இன்றைய பயன்பாட்டில் நம் இருப்பு எத்தனை ஆண்டுகள் வரும்? பயன்பாடு ஆண்டுதோறும் கூடினால் விடை என்ன ஆகும்?",
  "t4.fossil":"எரிபொருள் சேமிப்பு: சிவப்பு விளக்கில் இயந்திரத்தை அணையுங்கள், டயரில் சரியான காற்று, பொதுப் போக்குவரத்து, திறன்மிகு அடுப்புகள் (பி.சி.ஆர்.ஏ. குறிப்புகள்). இந்தியாவில் நிலக்கரி முக்கியமாக ஜார்க்கண்ட், ஒடிசா, சத்தீஸ்கரில்; பெட்ரோலியம் அசாம், குஜராத், கடலில் மும்பை ஹையில்; அமெரிக்காவில் நிலக்கரி அப்பலாச்சியா, வயோமிங்கில், பெட்ரோலியம் டெக்சாஸில்.",
  "t2.air":"காற்று ஒரு கலவை: சுமார் 78 % நைட்ரஜன், 21 % ஆக்சிஜன், ஏறக்குறைய 1 % ஆர்கான், சுமார் 0.04 % மட்டுமே கார்பன் டைஆக்சைடு, கூடவே நீராவி. நாம் அதன் ஆக்சிஜனைச் சுவாசிக்கிறோம், தாவரங்கள் அதன் கார்பன் டைஆக்சைடைப் பயன்படுத்துகின்றன, நகரும் காற்று காற்றாலைகளைச் சுழற்றுகிறது.",
  "t3.air":"கேளுங்கள்: 0.04 % கார்பன் டைஆக்சைடில் சிறு மாற்றம் காலநிலைக்கு ஏன் இவ்வளவு முக்கியம்?",
  "t4.air":"தூய காற்றும் ஒரு வளம்: வாகனங்கள், தொழிற்சாலைகள், பயிர்க்கழிவு எரிப்பு புகை அதைத் தீங்காக்குகிறது. காற்றாற்றல் புதுப்பிக்கத்தக்கது; இந்தியாவும் அமெரிக்காவும் பெரிய காற்றாற்றல் உற்பத்தியாளர்களில் உள்ளன.",
  "t2.water":"நீர் வரவுசெலவு: பூமியின் நீரில் சுமார் 97.5 % உப்புக் கடல்நீர்; 2.5 % நன்னீரில் பெரும்பகுதி பனிமுடிகளிலும் பனியாறுகளிலும் உறைந்தோ ஆழ் நிலத்தடியிலோ உள்ளது. மொத்த நீரில் 1 % க்கும் குறைவே நாம் எளிதில் பயன்படுத்தலாம்.",
  "t3.water":"கேளுங்கள்: உங்கள் குடும்பம் ஒரு நாளில் எவ்வளவு நீர் பயன்படுத்துகிறது? எங்கே சேமிக்கலாம்? (சொட்டும் குழாய்கள், குளிக்கக் குழாய்க்குப் பதில் வாளி, தாவரங்களுக்கு நீரை மறுபயன்பாடு.)",
  "t4.water":"மழைநீர் சேகரிப்பு, சொட்டு நீர்ப் பாசனம், ஏரிகள், கிணறுகளைக் காத்தல் நீரைக் கிடைக்கச் செய்கின்றன. நிலத்தடி நீர் மெதுவாக நிரம்புகிறது; மழை நிரப்புவதைவிட அதிகம் இறைத்தால் நீர்மட்டம் இறங்குகிறது.",
  "t2.soil":"மண் அடுக்குகள்: மேலே வேர்களும் உயிர்களும் உள்ள மட்கு நிறைந்த கருமையான மேல்மண், கீழே குறைந்த சத்துள்ள அடிமண், அதன் கீழ் சிதைந்த பாறைத் துண்டுகள், அடியில் திடமான அடிப்பாறை. பாறைகள் சிதைந்து, இறந்த தாவரங்கள், விலங்குகள் மட்கி மண் உருவாகிறது.",
  "t3.soil":"கேளுங்கள்: 1 cm மேல்மண் உருவாகப் பல நூறு ஆண்டுகள் ஆகலாம். அது அடித்துச் செல்லப்படாமல், பறக்காமல் எது காக்கிறது? (தாவரப் போர்வை, படிக்கட்டு வயல், சரிவுக்குக் குறுக்கே உழவு, காற்றுத் தடுப்பு மரங்கள்.)",
  "t4.soil":"மண் வகைகள்: மணல், களிமண், வண்டல் கலந்த மண்; கங்கைச் சமவெளியின் வண்டல் மண்ணும் தக்காணத்தின் கரிசல் மண்ணும் மிக வளமானவை. நம் உணவு அனைத்தும் கிட்டத்தட்ட மண்ணிலிருந்தே.",
  "t2.forest":"நிலைத்த அறுவடை: காடு அல்லது மீன் இருப்பு தன் முழு அளவின் பாதியளவில் வேகமாக வளர்கிறது. ஆண்டுதோறும் வளர்வதைவிட அதிகம் எடுக்காவிட்டால் என்றும் நிலைக்கும்; அதிகம் எடுத்தால் வேகமாகக் குறைந்து சரிகிறது.",
  "t3.forest":"கேளுங்கள்: ஆண்டு வெட்டுதலைப் பாதுகாப்பான அறுவடைக்கு மேல் உயர்த்துங்கள். எத்தனை ஆண்டுகளில் காடு மறைகிறது? ஒரு கிராமம் அல்லது நாடு என்ன விதிகள் இடலாம்?",
  "t4.forest":"காடுகள் மரம், விறகு, பழம், மருந்து, தூய காற்று, நீர், வனவிலங்குகளுக்கு இருப்பிடம் தருகின்றன. சமூகக் காடு பாதுகாப்பு (இந்தியாவின் கூட்டு வன மேலாண்மை போல) மற்றும் மீண்டும் நடுதல் அவற்றைக் காக்க உதவுகின்றன.",
  "t2.energy":"மூலங்களின் ஒப்பீடு: நிலக்கரியும் எரிவாயுவும் எந்நேரமும் மின்சாரம் தரும், ஆனால் அதிகக் கார்பன் டைஆக்சைடு வெளியிடும்; சூரிய, காற்றாற்றல் தம் வாழ்நாளில் மிகக் குறைவே வெளியிடும், ஆனால் வானிலையைச் சார்ந்தவை, சேமிப்பு தேவை; நீர்மின், அணுமின் குறைந்த கார்பன் கொண்டவை, ஆனால் அவற்றுக்கே உரிய செலவும் அபாயமும் உண்டு.",
  "t3.energy":"கேளுங்கள்: ஒரு நகரம் மின் நிலையத்தைத் தேர்ந்தெடுக்கும்போது முக்கியமான மூன்றை எழுதுங்கள் (செலவு, உமிழ்வு, நிலம், நீர், நம்பகத்தன்மை, பாதுகாப்பு, வேலைவாய்ப்பு). எதற்கு அதிக முக்கியத்துவம் தருவீர்கள், ஏன்?",
  "t4.energy":"பொறியாளர்கள் எண்களால் ஒப்பிடுகின்றனர்: k⁠Wh க்குச் செலவு, k⁠Wh க்கு கிராம் கார்பன் டைஆக்சைடு, தேவையான நிலம், கிடைக்கும் மணிநேரம். பெரும்பாலான மின் அமைப்புகள் பல மூலங்களைக் கலக்கின்றன.",
  "q1":"பலகையில்: {R} அலகு வளம் ஆண்டுக்கு {U} வீதம் பயன்படுகிறது. எதுவும் நிரப்பாவிட்டால் எத்தனை ஆண்டுகள் வரும்? ஆண்டுக்கு {g} % மீண்டும் வளர்ந்தால் மிகப் பெரிய பாதுகாப்பான ஆண்டு அறுவடை என்ன?",
  "s1ok":"{U} ≤ {m}: இருப்பு மீள முடியும்","s1no":"{U} > {m}: இருப்பு குறைந்து தீரும்","a1":"சுமார் {y} ஆண்டுகள்; பாதுகாப்பான அறுவடை ≈ ஆண்டுக்கு {m}",
  "q2":"ஒரு நாட்டிடம் {R} கோடி டன் நிலக்கரி இருப்பு உள்ளது, ஆண்டுக்கு {U} கோடி டன் பயன்படுத்துகிறது. இந்த வீதத்தில் எத்தனை ஆண்டுகள் வரும்?",
  "s2a":"மீதி ஆண்டுகள் = இருப்பு ÷ ஆண்டுப் பயன்பாடு","a2":"சுமார் {y} ஆண்டுகள்",
  "q3":"{n} பேர் கொண்ட குடும்பத்தில் ஒவ்வொருவரும் நாளொன்றுக்கு {l} L நீர் பயன்படுத்துகின்றனர். ஓர் ஆண்டில் எவ்வளவு நீர்?",
  "q4":"நிலக்கரி நிலையத்துக்குப் பதில் சூரியத் தகடுகளால் {k} k⁠Wh மின்சாரம் தயாரித்தால் எவ்வளவு கார்பன் டைஆக்சைடு சேமிக்கப்படும்? (நிலக்கரி ≈ 820 g, சூரிய ≈ 45 g ஒவ்வொரு k⁠Wh க்கும்.)",
  "a4":"சுமார் {d} kg கார்பன் டைஆக்சைடு சேமிப்பு",
  "c.ren":"புதுப்பிக்கத்தக்கவை","c.non":"புதுப்பிக்க இயலாதவை","c.sun":"சூரிய ஒளி","c.wind":"காற்று","c.water":"நீர்","c.forest":"காடு","c.coal":"நிலக்கரி","c.oil":"பெட்ரோலியம்","c.gas":"எரிவாயு","c.ore":"உலோகத் தாது","c.left":"≈ {y} ஆண்டுகள் வரும்",
  "c.coalseam":"நிலக்கரிப் படுகை: பழங்காடுகள்","c.oilpool":"எண்ணெய், எரிவாயு: பழங்கடல் உயிர்கள்","c.mya":"பல கோடி ஆண்டுப் புதைவு","c.save":"சேமிப்பால் நீடிக்கும்","c.uneven":"சில பகுதிகளில் மட்டுமே",
  "c.n2":"நைட்ரஜன்","c.o2":"ஆக்சிஜன்","c.ar":"ஆர்கான்","c.co2":"கார்பன் டைஆக்சைடு","c.uses":"சுவாசம் · எரிதல் · காற்றாற்றல்",
  "c.salt":"கடல்நீர்","c.ice":"பனியும் பனியாறும்","c.ground":"நிலத்தடி நீர்","c.surf":"ஏரிகள், ஆறுகள்","c.usable":"எளிதில் பயன்படுவது: 1 % க்குக் கீழ்","c.harvest":"சேமி · மறுபயன் · மழைநீர் சேகரி",
  "c.h0":"மட்கு","c.h1":"மேல்மண்","c.h2":"அடிமண்","c.h3":"சிதைந்த பாறை","c.h4":"அடிப்பாறை","c.slow":"1 cm க்குப் பல நூறு ஆண்டுகள்",
  "c.ok":"நலமாக நிலைக்கும்","c.gone":"சுமார் {n} ஆண்டுகளில் தீரும்","c.stock":"100 ஆண்டுகளில் இருப்பு","c.years100":"0 → 100 ஆண்டுகள்",
  "e.coal":"நிலக்கரி","e.gas":"இயற்கை எரிவாயு","e.hydro":"நீர்மின்","e.solar":"சூரிய","e.wind":"காற்று","e.nuclear":"அணு","c.co2kwh":"முழு வாழ்சுழற்சியில் k⁠Wh க்குக் கார்பன் டைஆக்சைடு (ஐ.பி.சி.சி., தோராயம்)",
  "c.f1":"k⁠Wh க்குச் செலவு","c.f2":"கார்பன் டைஆக்சைடு, காற்று மாசு","c.f3":"தேவையான நிலம், நீர்","c.f4":"இரவும் பகலும் கிடைக்குமா?"
 },
 kn:{
  "sw.lt1":"1 ವರ್ಷಕ್ಕಿಂತ ಕಡಿಮೆ","sw.yr1":"{n} ವರ್ಷ","sw.yrN":"{n} ವರ್ಷಗಳು","sw.isort":"ಒಂದು ಸಂಪನ್ಮೂಲದ (ನಾವು ಬಳಸುವ ಪ್ರಕೃತಿಯ ವಸ್ತು) ಸಂಗ್ರಹ {R} ಘಟಕಗಳು; ವರ್ಷಕ್ಕೆ ನಾವು ಬಳಸುವುದು {U} ಘಟಕಗಳು.","sw.ifossil":"ಒಂದು ದೇಶದಲ್ಲಿ ಉಳಿದಿರುವ ಕಲ್ಲಿದ್ದಲು ಅಥವಾ ತೈಲ {R} ಘಟಕಗಳು; ವರ್ಷಕ್ಕೆ ಸುಡುವುದು {U} ಘಟಕಗಳು.","sw.iair":"ಒಂದು ನಗರದ ಶುದ್ಧ ಗಾಳಿಯನ್ನು {R} ಘಟಕಗಳೆಂದು ಕಲ್ಪಿಸಿ; ಮಾಲಿನ್ಯ ವರ್ಷಕ್ಕೆ ಬಳಸುವುದು {U} ಘಟಕಗಳು, ಪ್ರಕೃತಿ ವರ್ಷಕ್ಕೆ ಶುದ್ಧಗೊಳಿಸುವುದು {g} %.","sw.iwater":"ಒಂದು ಊರಿನ ಕೆರೆ ಮತ್ತು ಬಾವಿಗಳಲ್ಲಿರುವ ಸಿಹಿನೀರು {R} ಘಟಕಗಳು; ಜನರು ವರ್ಷಕ್ಕೆ ಬಳಸುವುದು {U} ಘಟಕಗಳು, ಮಳೆ ವರ್ಷಕ್ಕೆ ಮತ್ತೆ ತುಂಬಿಸುವುದು {g} %.","sw.isoil":"ಒಂದು ಹೊಲದಲ್ಲಿ ಮೇಲ್ಮಣ್ಣು (ಫಲವತ್ತಾದ ಮೇಲಿನ ಪದರ) {R} ಘಟಕಗಳು; ಸವೆತ ವರ್ಷಕ್ಕೆ ಒಯ್ಯುವುದು {U} ಘಟಕಗಳು, ವರ್ಷಕ್ಕೆ ಮತ್ತೆ ರೂಪುಗೊಳ್ಳುವುದು ಕೇವಲ {g} %.","sw.iforest":"ಒಂದು ಕಾಡಿನಲ್ಲಿ ಮರಗಳು {R} ಘಟಕಗಳು; ವರ್ಷಕ್ಕೆ ಕಡಿಯುವುದು {U} ಘಟಕಗಳು, ವರ್ಷಕ್ಕೆ ಮತ್ತೆ ಬೆಳೆಯುವುದು {g} %.","sw.ienergy":"ಒಂದು ಪ್ರದೇಶದಲ್ಲಿ ಒಂದು ಶಕ್ತಿ ಮೂಲ {R} ಘಟಕಗಳು; ವರ್ಷಕ್ಕೆ ಬಳಸುವುದು {U} ಘಟಕಗಳು.","sw.dFossil":"ಕಲ್ಲಿದ್ದಲು, ತೈಲ ಮತ್ತು ಅನಿಲ ಹೂತುಹೋದ ಸಸ್ಯಗಳು ಮತ್ತು ಸಮುದ್ರ ಜೀವಿಗಳಿಂದ ಲಕ್ಷಾಂತರ ವರ್ಷಗಳಲ್ಲಿ ರೂಪುಗೊಂಡವು: ಅವು <b>ನವೀಕರಿಸಲಾಗದವು</b>. ಒಮ್ಮೆ ಬಳಸಿದರೆ ಮುಗಿಯುತ್ತವೆ.","sw.dEnergy":"ಕಲ್ಲಿದ್ದಲು ಮತ್ತು ಅನಿಲ ಖಾಲಿಯಾಗುತ್ತವೆ ಮತ್ತು ಬಹಳ ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್ ಬಿಡುತ್ತವೆ; ಸೂರ್ಯ ಮತ್ತು ಗಾಳಿ <b>ನವೀಕರಿಸಬಹುದಾದವು</b>, ತುಂಬಾ ಕಡಿಮೆ ಬಿಡುತ್ತವೆ, ಆದರೆ ಹವಾಮಾನವನ್ನು ಅವಲಂಬಿಸಿವೆ.","sw.dAir":"ಗಾಳಿ ಒಂದು ಮಿಶ್ರಣ: ಸುಮಾರು 78 % ಸಾರಜನಕ, 21 % ಆಮ್ಲಜನಕ, 1 % ಆರ್ಗಾನ್ ಮತ್ತು 0.04 % ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್. ಪ್ರಕೃತಿ ಗಾಳಿಯನ್ನು ಶುದ್ಧಗೊಳಿಸುತ್ತದೆ, ಆದರೆ ಒಂದು ಮಿತಿಯ ವೇಗದಲ್ಲಿ ಮಾತ್ರ: ಅದಕ್ಕಿಂತ ವೇಗವಾಗಿ ನಾವು ಕೊಳಕು ಮಾಡದಿದ್ದರೆ ಮಾತ್ರ ಅದು <b>ನವೀಕರಿಸಬಹುದಾದದ್ದು</b>.","sw.dGen":"<b>ನವೀಕರಿಸಬಹುದಾದ</b> ಸಂಪನ್ಮೂಲಗಳು ಮತ್ತೆ ಬೆಳೆಯುತ್ತವೆ (ಕಾಡು, ಮೀನು, ನೀರು); <b>ನವೀಕರಿಸಲಾಗದವು</b> ಬೆಳೆಯುವುದಿಲ್ಲ (ಕಲ್ಲಿದ್ದಲು, ತೈಲ, ಲೋಹದ ಅದಿರುಗಳು). ಮತ್ತೆ ಬೆಳೆಯುವುದಕ್ಕಿಂತ ಹೆಚ್ಚು ತೆಗೆದರೆ ನವೀಕರಿಸಬಹುದಾದವೂ ಖಾಲಿಯಾಗುತ್ತವೆ.","sw.noUse":"ಬಳಕೆಯೇ ಇಲ್ಲದಿದ್ದರೆ ಅದು ಎಂದಿಗೂ ಖಾಲಿಯಾಗುವುದಿಲ್ಲ.","sw.left":"ಏನೂ ಮತ್ತೆ ಬೆಳೆಯದಿದ್ದರೆ: ಉಳಿದ ವರ್ಷಗಳು = {R} ÷ {U} {e} <b>{y}</b>.","sw.g0run":"ಇದು ಮತ್ತೆ ಬೆಳೆಯುವುದೇ ಇಲ್ಲ (ವರ್ಷಕ್ಕೆ 0 %), ಆದ್ದರಿಂದ ಖಾಲಿಯಾಗುತ್ತದೆ.","sw.g0stay":"ಇದು ಮತ್ತೆ ಬೆಳೆಯುವುದೇ ಇಲ್ಲ (ವರ್ಷಕ್ಕೆ 0 %), ಆದ್ದರಿಂದ ಇದ್ದಂತೆಯೇ ಇರುತ್ತದೆ.","sw.msy":"ಇದು ವರ್ಷಕ್ಕೆ {g} % ಮತ್ತೆ ಬೆಳೆಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಸುರಕ್ಷಿತವಾಗಿ ತೆಗೆಯಬಹುದಾದದ್ದು ಸುಮಾರು {g} % × {R} ÷ 4 ≈ <b>ವರ್ಷಕ್ಕೆ {m}</b>.","sw.ok":"ತೆಗೆಯುವುದು {U}; ಇದು ಆ ಮಿತಿಯೊಳಗಿದೆ: ಸಂಪನ್ಮೂಲ ಎಂದೆಂದಿಗೂ <b>ಆರೋಗ್ಯಕರವಾಗಿರುತ್ತದೆ</b>.","sw.gone":"ತೆಗೆಯುವುದು {U}; ಇದು ಆ ಮಿತಿಗಿಂತ ಹೆಚ್ಚು: ಸುಮಾರು {n} ವರ್ಷಗಳಲ್ಲಿ ಸಂಪನ್ಮೂಲ <b>ಖಾಲಿಯಾಗುತ್ತದೆ</b>.","sw.tryG":"ಪ್ರಯತ್ನಿಸಿ: ಮರುಬೆಳವಣಿಗೆಯ ಸ್ಲೈಡರ್ ಅನ್ನು 0 ಗಿಂತ ಮೇಲೆ ಏರಿಸಿ, ಸಂಗ್ರಹದ ರೇಖೆ ಚೇತರಿಸಿಕೊಳ್ಳಲು ಆರಂಭಿಸುವುದನ್ನು ನೋಡಿ.","sw.tryU":"ಪ್ರಯತ್ನಿಸಿ: \"ವರ್ಷದ ಬಳಕೆ\" ಸ್ಲೈಡರ್ ಅನ್ನು {m} ಗಿಂತ ಕೆಳಗೆ ಸರಿಸಿ, ಸಂಗ್ರಹದ ರೇಖೆ ಇಳಿಯುವುದು ನಿಲ್ಲುವುದನ್ನು ನೋಡಿ.",
  "name":"ನೈಸರ್ಗಿಕ ಸಂಪನ್ಮೂಲಗಳು: ನವೀಕರಿಸಬಹುದಾದ, ನವೀಕರಿಸಲಾಗದ, ಗಾಳಿ, ನೀರು, ಮಣ್ಣು, ಕಾಡು",
  "fsub":"R = ಸಂಪನ್ಮೂಲದ ಪ್ರಮಾಣ, U = ಪ್ರತಿ ವರ್ಷದ ಬಳಕೆ, g = ಜೀವ ಸಂಪನ್ಮೂಲ ಮತ್ತೆ ಬೆಳೆಯುವ ವೇಗ (ವರ್ಷಕ್ಕೆ %); ನವೀಕರಿಸಬಹುದಾದ ಸಂಗ್ರಹ ವರ್ಷಕ್ಕೆ ಸುಮಾರು g × R ÷ 4 ಶಾಶ್ವತವಾಗಿ ನೀಡಬಲ್ಲದು",
  "idea":"ನೈಸರ್ಗಿಕ ಸಂಪನ್ಮೂಲಗಳು ನಾವು ಪ್ರಕೃತಿಯಿಂದ ಬಳಸುವವು: ಗಾಳಿ, ನೀರು, ಮಣ್ಣು, ಬಿಸಿಲು, ಕಾಡು, ಖನಿಜ, ಇಂಧನ. ನವೀಕರಿಸಬಹುದಾದವನ್ನು ಪ್ರಕೃತಿ ಮಾನವ ಜೀವಿತಾವಧಿಯಲ್ಲೇ ಮತ್ತೆ ತುಂಬುತ್ತದೆ (ಬಿಸಿಲು, ಗಾಳಿ, ನೀರು, ಅತಿಯಾಗಿ ಕಡಿಯದ ಕಾಡು). ಕಲ್ಲಿದ್ದಲು, ಪೆಟ್ರೋಲಿಯಂ, ಅನಿಲ, ಲೋಹದ ಅದಿರುಗಳಂತಹ ನವೀಕರಿಸಲಾಗದವು ಕೋಟ್ಯಂತರ ವರ್ಷಗಳಲ್ಲಿ ಆದವು, ಮುಗಿದುಹೋಗುತ್ತವೆ. ಭೂವಿಜ್ಞಾನ ಖನಿಜ ಮತ್ತು ಇಂಧನಗಳನ್ನು ಅಸಮವಾಗಿ ಹಂಚುತ್ತದೆ; ಕೆಲವು ಪ್ರದೇಶಗಳಲ್ಲಿ ಹೆಚ್ಚು.",
  "p.R":"ಲಭ್ಯ ಪ್ರಮಾಣ R","p.U":"ವರ್ಷದ ಬಳಕೆ U","p.g":"ವರ್ಷದ ಮರುಬೆಳವಣಿಗೆ g",
  "ex.sort":"♻️ ನವೀಕರಿಸಬಹುದೇ, ಇಲ್ಲವೇ?","ex.fossil":"⛽ ಪಳೆಯುಳಿಕೆ ಇಂಧನಗಳು: ಉಂಟಾಗುವಿಕೆ, ಉಳಿದ ವರ್ಷಗಳು","ex.air":"🌬️ ಗಾಳಿ: ಯಾವುದರಿಂದ ಆಗಿದೆ","ex.water":"💧 ನೀರು: ಅಮೂಲ್ಯ ಬಜೆಟ್","ex.soil":"🌱 ಮಣ್ಣು: ಪದರಗಳು, ಉಂಟಾಗುವಿಕೆ","ex.forest":"🌳 ಕಾಡು ಮತ್ತು ಸುಸ್ಥಿರ ಕೊಯ್ಲು","ex.energy":"⚡ ಶಕ್ತಿ ಮೂಲಗಳ ಹೋಲಿಕೆ",
  "v.yrs":"ಏನೂ ಬೆಳೆಯದಿದ್ದರೆ ಉಳಿದ ವರ್ಷಗಳು","v.msy":"ಅತಿ ದೊಡ್ಡ ಸುರಕ್ಷಿತ ವಾರ್ಷಿಕ ಕೊಯ್ಲು","v.fate":"100 ವರ್ಷಗಳ ನಂತರ","v.end":"100 ವರ್ಷಗಳ ನಂತರ ಉಳಿದ ಸಂಗ್ರಹ",
  "t1":"{R} ಘಟಕಗಳನ್ನು ವರ್ಷಕ್ಕೆ {U} ರಂತೆ ಬಳಸಿದರೆ, ಏನೂ ತುಂಬದಿದ್ದರೆ ಸುಮಾರು {y} ವರ್ಷ ಬರುತ್ತದೆ. ಸಂಪನ್ಮೂಲ ವರ್ಷಕ್ಕೆ {g} % ಮತ್ತೆ ಬೆಳೆದರೆ ಸುರಕ್ಷಿತವಾಗಿ ವರ್ಷಕ್ಕೆ ಸುಮಾರು {m} ನೀಡಬಲ್ಲದು; ವರ್ಷಕ್ಕೆ {U} ತೆಗೆದರೆ: {f}.",
  "t2.sort":"ಏಕೆ ವಿಂಗಡಿಸಬೇಕು: ಸೂರ್ಯ ನಡೆಸುವ ನೈಸರ್ಗಿಕ ಚಕ್ರಗಳು ನವೀಕರಿಸಬಹುದಾದವನ್ನು ಬೇಗ ತುಂಬುತ್ತವೆ; ನವೀಕರಿಸಲಾಗದವು ತುಂಬಾ ನಿಧಾನವಾಗಿ ಆಗುತ್ತವೆ. ಚೇತರಿಕೆಗಿಂತ ವೇಗವಾಗಿ ಬಳಸಿದರೆ ನವೀಕರಿಸಬಹುದಾದವೂ ಕೊರತೆಯಾಗುತ್ತವೆ (ಅಂತರ್ಜಲ, ಕಾಡು, ಮೀನು).",
  "t3.sort":"ಕೇಳಿ: ಅಂತರ್ಜಲ ನವೀಕರಿಸಬಹುದೇ? ಮಣ್ಣು? (ಎರಡೂ ಚೇತರಿಸುತ್ತವೆ, ಆದರೆ ಎಷ್ಟು ನಿಧಾನವೆಂದರೆ ಅತಿಬಳಕೆ ಅವನ್ನು ನವೀಕರಿಸಲಾಗದವಂತೆ ಮಾಡುತ್ತದೆ.)",
  "t4.sort":"ಸೂರ್ಯ ಭೂಮಿಯ ಮುಖ್ಯ ಶಕ್ತಿ ಮೂಲ: ಗಾಳಿ, ಮಳೆ, ಸಸ್ಯ ಬೆಳವಣಿಗೆ ನಡೆಸುತ್ತಾನೆ; ಪಳೆಯುಳಿಕೆ ಇಂಧನಗಳೂ ಸಸ್ಯಗಳು ಹಿಡಿದ ಪ್ರಾಚೀನ ಬಿಸಿಲನ್ನು ಸಂಗ್ರಹಿಸಿವೆ.",
  "t2.fossil":"ಪಳೆಯುಳಿಕೆ ಇಂಧನಗಳು ಹೇಗೆ ಆದವು: ಕಲ್ಲಿದ್ದಲು ಸುಮಾರು 30 ಕೋಟಿ ವರ್ಷಗಳ ಹಿಂದೆ ಜೌಗುಗಳಲ್ಲಿ ಹೂತ ಕಾಡುಗಳಿಂದ; ಪೆಟ್ರೋಲಿಯಂ ಮತ್ತು ನೈಸರ್ಗಿಕ ಅನಿಲ ಸಮುದ್ರತಳದ ಕೆಸರಿನಲ್ಲಿ ಹೂತ ಸೂಕ್ಷ್ಮ ಸಮುದ್ರ ಸಸ್ಯ-ಜೀವಿಗಳಿಂದ. ಕೋಟ್ಯಂತರ ವರ್ಷಗಳ ಶಾಖ ಮತ್ತು ಒತ್ತಡ ಅವನ್ನು ಬದಲಿಸಿದವು.",
  "t3.fossil":"ಕೇಳಿ: ಇಂದಿನ ಬಳಕೆಯಲ್ಲಿ ನಮ್ಮ ಸಂಗ್ರಹ ಎಷ್ಟು ವರ್ಷ ಬರುತ್ತದೆ? ಬಳಕೆ ಪ್ರತಿ ವರ್ಷ ಹೆಚ್ಚಿದರೆ ಉತ್ತರ ಏನಾಗುತ್ತದೆ?",
  "t4.fossil":"ಇಂಧನ ಉಳಿತಾಯ: ಕೆಂಪು ದೀಪದಲ್ಲಿ ಎಂಜಿನ್ ನಿಲ್ಲಿಸಿ, ಟೈರ್‌ಗಳಲ್ಲಿ ಸರಿಯಾದ ಗಾಳಿ, ಸಾರ್ವಜನಿಕ ಸಾರಿಗೆ, ದಕ್ಷ ಒಲೆಗಳು (ಪಿಸಿಆರ್‌ಎ ಸಲಹೆಗಳು). ಭಾರತದಲ್ಲಿ ಕಲ್ಲಿದ್ದಲು ಮುಖ್ಯವಾಗಿ ಜಾರ್ಖಂಡ್, ಒಡಿಶಾ, ಛತ್ತೀಸ್‌ಗಢದಲ್ಲಿ; ಪೆಟ್ರೋಲಿಯಂ ಅಸ್ಸಾಂ, ಗುಜರಾತ್, ಸಮುದ್ರದಲ್ಲಿ ಮುಂಬೈ ಹೈನಲ್ಲಿ; ಅಮೆರಿಕದಲ್ಲಿ ಕಲ್ಲಿದ್ದಲು ಅಪಲಾಚಿಯಾ, ವ್ಯೋಮಿಂಗ್‌ನಲ್ಲಿ, ಪೆಟ್ರೋಲಿಯಂ ಟೆಕ್ಸಾಸ್‌ನಲ್ಲಿ.",
  "t2.air":"ಗಾಳಿ ಒಂದು ಮಿಶ್ರಣ: ಸುಮಾರು 78 % ಸಾರಜನಕ, 21 % ಆಮ್ಲಜನಕ, ಸುಮಾರು 1 % ಆರ್ಗಾನ್, ಕೇವಲ ಸುಮಾರು 0.04 % ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್, ಜೊತೆಗೆ ನೀರಾವಿ. ನಾವು ಅದರ ಆಮ್ಲಜನಕ ಉಸಿರಾಡುತ್ತೇವೆ, ಸಸ್ಯಗಳು ಅದರ ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್ ಬಳಸುತ್ತವೆ, ಚಲಿಸುವ ಗಾಳಿ ಗಾಳಿಯಂತ್ರಗಳನ್ನು ತಿರುಗಿಸುತ್ತದೆ.",
  "t3.air":"ಕೇಳಿ: 0.04 % ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್‌ನಲ್ಲಿ ಸಣ್ಣ ಬದಲಾವಣೆ ಹವಾಮಾನಕ್ಕೆ ಏಕೆ ಇಷ್ಟು ಮುಖ್ಯ?",
  "t4.air":"ಶುದ್ಧ ಗಾಳಿಯೂ ಸಂಪನ್ಮೂಲ: ವಾಹನ, ಕಾರ್ಖಾನೆ, ಬೆಳೆ ತ್ಯಾಜ್ಯ ಸುಡುವ ಹೊಗೆ ಅದನ್ನು ಹಾನಿಕಾರಕವಾಗಿಸುತ್ತದೆ. ಪವನ ಶಕ್ತಿ ನವೀಕರಿಸಬಹುದಾದದ್ದು; ಭಾರತ ಮತ್ತು ಅಮೆರಿಕ ದೊಡ್ಡ ಪವನ ವಿದ್ಯುತ್ ಉತ್ಪಾದಕರಲ್ಲಿ ಸೇರಿವೆ.",
  "t2.water":"ನೀರಿನ ಬಜೆಟ್: ಭೂಮಿಯ ನೀರಿನ ಸುಮಾರು 97.5 % ಉಪ್ಪು ಸಮುದ್ರ ನೀರು; 2.5 % ಸಿಹಿನೀರಿನಲ್ಲಿ ಹೆಚ್ಚಿನದು ಧ್ರುವ ಹಿಮ, ಹಿಮನದಿಗಳಲ್ಲಿ ಹೆಪ್ಪುಗಟ್ಟಿದೆ ಅಥವಾ ಆಳ ಅಂತರ್ಜಲದಲ್ಲಿದೆ. ಒಟ್ಟು ನೀರಿನ 1 % ಗಿಂತ ಕಡಿಮೆ ಮಾತ್ರ ನಾವು ಸುಲಭವಾಗಿ ಬಳಸಬಹುದು.",
  "t3.water":"ಕೇಳಿ: ನಿಮ್ಮ ಕುಟುಂಬ ದಿನಕ್ಕೆ ಎಷ್ಟು ನೀರು ಬಳಸುತ್ತದೆ? ಎಲ್ಲಿ ಉಳಿಸಬಹುದು? (ಸೋರುವ ನಲ್ಲಿ, ಶವರ್ ಬದಲು ಬಕೆಟ್, ಗಿಡಗಳಿಗೆ ನೀರಿನ ಮರುಬಳಕೆ.)",
  "t4.water":"ಮಳೆನೀರು ಸಂಗ್ರಹ, ಹನಿ ನೀರಾವರಿ, ಕೆರೆ-ಬಾವಿಗಳ ರಕ್ಷಣೆ ನೀರನ್ನು ಲಭ್ಯವಾಗಿಡುತ್ತವೆ. ಅಂತರ್ಜಲ ನಿಧಾನವಾಗಿ ತುಂಬುತ್ತದೆ; ಮಳೆ ತುಂಬುವುದಕ್ಕಿಂತ ಹೆಚ್ಚು ಎತ್ತಿದರೆ ಜಲಮಟ್ಟ ಇಳಿಯುತ್ತದೆ.",
  "t2.soil":"ಮಣ್ಣಿನ ಪದರಗಳು: ಮೇಲೆ ಬೇರು, ಜೀವಿಗಳಿರುವ ಹ್ಯೂಮಸ್ ತುಂಬಿದ ಕಪ್ಪು ಮೇಲ್ಮಣ್ಣು, ಕೆಳಗೆ ಕಡಿಮೆ ಪೋಷಕಾಂಶದ ಉಪಮಣ್ಣು, ಅದರ ಕೆಳಗೆ ಶಿಥಿಲ ಶಿಲಾ ತುಂಡುಗಳು, ತಳದಲ್ಲಿ ಗಟ್ಟಿ ತಳಶಿಲೆ. ಶಿಲೆ ಶಿಥಿಲವಾಗಿ, ಸತ್ತ ಸಸ್ಯ-ಪ್ರಾಣಿಗಳು ಕೊಳೆತು ಮಣ್ಣು ಆಗುತ್ತದೆ.",
  "t3.soil":"ಕೇಳಿ: 1 cm ಮೇಲ್ಮಣ್ಣು ಆಗಲು ನೂರಾರು ವರ್ಷ ಬೇಕಾಗಬಹುದು. ಅದು ಕೊಚ್ಚಿ ಹೋಗದಂತೆ, ಹಾರಿ ಹೋಗದಂತೆ ಏನು ಕಾಪಾಡುತ್ತದೆ? (ಸಸ್ಯ ಹೊದಿಕೆ, ಮೆಟ್ಟಿಲು ಹೊಲ, ಇಳಿಜಾರಿಗೆ ಅಡ್ಡ ಉಳುಮೆ, ಗಾಳಿತಡೆ ಮರಗಳು.)",
  "t4.soil":"ಮಣ್ಣುಗಳು ಬೇರೆ ಬೇರೆ: ಮರಳು, ಜೇಡಿ, ಗೋಡು ಮಣ್ಣು; ಗಂಗಾ ಬಯಲಿನ ಮೆಕ್ಕಲು ಮಣ್ಣು ಮತ್ತು ದಖ್ಖನ್‌ನ ಕಪ್ಪು ಮಣ್ಣು ತುಂಬಾ ಫಲವತ್ತು. ನಮ್ಮ ಆಹಾರವೆಲ್ಲ ಬಹುತೇಕ ಮಣ್ಣಿನಿಂದಲೇ.",
  "t2.forest":"ಸುಸ್ಥಿರ ಕೊಯ್ಲು: ಕಾಡು ಅಥವಾ ಮೀನಿನ ಸಂಗ್ರಹ ತನ್ನ ಪೂರ್ಣ ಗಾತ್ರದ ಸುಮಾರು ಅರ್ಧದಲ್ಲಿದ್ದಾಗ ವೇಗವಾಗಿ ಬೆಳೆಯುತ್ತದೆ. ಪ್ರತಿ ವರ್ಷ ಬೆಳೆದಷ್ಟಕ್ಕಿಂತ ಹೆಚ್ಚು ತೆಗೆಯದಿದ್ದರೆ ಶಾಶ್ವತವಾಗಿ ಉಳಿಯುತ್ತದೆ; ಹೆಚ್ಚು ತೆಗೆದರೆ ವೇಗವಾಗಿ ಕುಗ್ಗಿ ಕುಸಿಯುತ್ತದೆ.",
  "t3.forest":"ಕೇಳಿ: ವಾರ್ಷಿಕ ಕಡಿತವನ್ನು ಸುರಕ್ಷಿತ ಕೊಯ್ಲಿಗಿಂತ ಹೆಚ್ಚಿಸಿ. ಎಷ್ಟು ವರ್ಷಗಳಲ್ಲಿ ಕಾಡು ಮಾಯವಾಗುತ್ತದೆ? ಒಂದು ಹಳ್ಳಿ ಅಥವಾ ದೇಶ ಯಾವ ನಿಯಮ ಮಾಡಬಹುದು?",
  "t4.forest":"ಕಾಡುಗಳು ಮರ, ಉರುವಲು, ಹಣ್ಣು, ಔಷಧ, ಶುದ್ಧ ಗಾಳಿ-ನೀರು ಮತ್ತು ವನ್ಯಜೀವಿಗಳಿಗೆ ಮನೆ ನೀಡುತ್ತವೆ. ಸಮುದಾಯ ಅರಣ್ಯ ರಕ್ಷಣೆ (ಭಾರತದ ಜಂಟಿ ಅರಣ್ಯ ನಿರ್ವಹಣೆಯಂತೆ) ಮತ್ತು ಮರು ನೆಡುವಿಕೆ ಅವನ್ನು ಉಳಿಸಲು ನೆರವಾಗುತ್ತವೆ.",
  "t2.energy":"ಮೂಲಗಳ ಹೋಲಿಕೆ: ಕಲ್ಲಿದ್ದಲು ಮತ್ತು ಅನಿಲ ಯಾವ ಸಮಯದಲ್ಲೂ ವಿದ್ಯುತ್ ನೀಡುತ್ತವೆ ಆದರೆ ಹೆಚ್ಚು ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್ ಬಿಡುತ್ತವೆ; ಸೌರ ಮತ್ತು ಪವನ ತಮ್ಮ ಜೀವಿತದಲ್ಲಿ ತುಂಬಾ ಕಡಿಮೆ ಬಿಡುತ್ತವೆ ಆದರೆ ಹವಾಮಾನ ಅವಲಂಬಿತ, ಸಂಗ್ರಹ ಬೇಕು; ಜಲ ಮತ್ತು ಪರಮಾಣು ಕಡಿಮೆ ಇಂಗಾಲದವು ಆದರೆ ಅವಕ್ಕೆ ತಮ್ಮದೇ ವೆಚ್ಚ ಮತ್ತು ಅಪಾಯಗಳಿವೆ.",
  "t3.energy":"ಕೇಳಿ: ಒಂದು ಪಟ್ಟಣ ವಿದ್ಯುತ್ ಸ್ಥಾವರ ಆರಿಸುವಾಗ ಮುಖ್ಯವಾದ ಮೂರು ಸಂಗತಿಗಳನ್ನು ಬರೆಯಿರಿ (ವೆಚ್ಚ, ಹೊರಸೂಸುವಿಕೆ, ಭೂಮಿ, ನೀರು, ವಿಶ್ವಾಸಾರ್ಹತೆ, ಸುರಕ್ಷತೆ, ಉದ್ಯೋಗ). ಯಾವುದಕ್ಕೆ ಹೆಚ್ಚು ಮಹತ್ವ ಕೊಡುತ್ತೀರಿ, ಏಕೆ?",
  "t4.energy":"ಎಂಜಿನಿಯರ್‌ಗಳು ಸಂಖ್ಯೆಗಳಿಂದ ಹೋಲಿಸುತ್ತಾರೆ: k⁠Wh ಗೆ ವೆಚ್ಚ, k⁠Wh ಗೆ ಗ್ರಾಂ ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್, ಬೇಕಾದ ಭೂಮಿ, ಲಭ್ಯ ಗಂಟೆಗಳು. ಹೆಚ್ಚಿನ ವಿದ್ಯುತ್ ವ್ಯವಸ್ಥೆಗಳು ಹಲವು ಮೂಲಗಳನ್ನು ಬೆರೆಸುತ್ತವೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: {R} ಘಟಕ ಸಂಪನ್ಮೂಲವನ್ನು ವರ್ಷಕ್ಕೆ {U} ರಂತೆ ಬಳಸಲಾಗುತ್ತದೆ. ಏನೂ ತುಂಬದಿದ್ದರೆ ಎಷ್ಟು ವರ್ಷ ಬರುತ್ತದೆ? ವರ್ಷಕ್ಕೆ {g} % ಮತ್ತೆ ಬೆಳೆದರೆ ಅತಿ ದೊಡ್ಡ ಸುರಕ್ಷಿತ ವಾರ್ಷಿಕ ಕೊಯ್ಲು ಎಷ್ಟು?",
  "s1ok":"{U} ≤ {m}: ಸಂಗ್ರಹ ಚೇತರಿಸಬಲ್ಲದು","s1no":"{U} > {m}: ಸಂಗ್ರಹ ಕುಗ್ಗಿ ಮುಗಿಯುತ್ತದೆ","a1":"ಸುಮಾರು {y} ವರ್ಷ; ಸುರಕ್ಷಿತ ಕೊಯ್ಲು ≈ ವರ್ಷಕ್ಕೆ {m}",
  "q2":"ಒಂದು ದೇಶದ ಬಳಿ {R} ಕೋಟಿ ಟನ್ ಕಲ್ಲಿದ್ದಲು ಸಂಗ್ರಹವಿದೆ, ವರ್ಷಕ್ಕೆ {U} ಕೋಟಿ ಟನ್ ಬಳಸುತ್ತದೆ. ಈ ದರದಲ್ಲಿ ಎಷ್ಟು ವರ್ಷ ಬರುತ್ತದೆ?",
  "s2a":"ಉಳಿದ ವರ್ಷಗಳು = ಸಂಗ್ರಹ ÷ ವಾರ್ಷಿಕ ಬಳಕೆ","a2":"ಸುಮಾರು {y} ವರ್ಷ",
  "q3":"{n} ಜನರ ಕುಟುಂಬದಲ್ಲಿ ಪ್ರತಿಯೊಬ್ಬರೂ ದಿನಕ್ಕೆ {l} L ನೀರು ಬಳಸುತ್ತಾರೆ. ಒಂದು ವರ್ಷದಲ್ಲಿ ಎಷ್ಟು ನೀರು?",
  "q4":"ಕಲ್ಲಿದ್ದಲು ಸ್ಥಾವರದ ಬದಲು ಸೌರ ಫಲಕಗಳಿಂದ {k} k⁠Wh ವಿದ್ಯುತ್ ತಯಾರಿಸಿದರೆ ಎಷ್ಟು ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್ ಉಳಿತಾಯ? (ಕಲ್ಲಿದ್ದಲು ≈ 820 g, ಸೌರ ≈ 45 g ಪ್ರತಿ k⁠Wh.)",
  "a4":"ಸುಮಾರು {d} kg ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್ ಉಳಿತಾಯ",
  "c.ren":"ನವೀಕರಿಸಬಹುದಾದ","c.non":"ನವೀಕರಿಸಲಾಗದ","c.sun":"ಬಿಸಿಲು","c.wind":"ಗಾಳಿ","c.water":"ನೀರು","c.forest":"ಕಾಡು","c.coal":"ಕಲ್ಲಿದ್ದಲು","c.oil":"ಪೆಟ್ರೋಲಿಯಂ","c.gas":"ಅನಿಲ","c.ore":"ಲೋಹದ ಅದಿರು","c.left":"≈ {y} ವರ್ಷ ಬರುತ್ತದೆ",
  "c.coalseam":"ಕಲ್ಲಿದ್ದಲು ಪದರ: ಪ್ರಾಚೀನ ಕಾಡು","c.oilpool":"ತೈಲ ಮತ್ತು ಅನಿಲ: ಪ್ರಾಚೀನ ಸಮುದ್ರ ಜೀವಿ","c.mya":"ಕೋಟ್ಯಂತರ ವರ್ಷ ಹೂತು","c.save":"ಉಳಿತಾಯದಿಂದ ಹೆಚ್ಚು ಕಾಲ","c.uneven":"ಕೆಲವು ಪ್ರದೇಶಗಳಲ್ಲಿ ಮಾತ್ರ",
  "c.n2":"ಸಾರಜನಕ","c.o2":"ಆಮ್ಲಜನಕ","c.ar":"ಆರ್ಗಾನ್","c.co2":"ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್","c.uses":"ಉಸಿರು · ದಹನ · ಪವನ ಶಕ್ತಿ",
  "c.salt":"ಸಮುದ್ರ ನೀರು","c.ice":"ಹಿಮ ಮತ್ತು ಹಿಮನದಿ","c.ground":"ಅಂತರ್ಜಲ","c.surf":"ಕೆರೆ, ನದಿಗಳು","c.usable":"ಸುಲಭವಾಗಿ ಬಳಸಬಹುದಾದ್ದು: 1 % ಗಿಂತ ಕಡಿಮೆ","c.harvest":"ಉಳಿಸಿ · ಮರುಬಳಸಿ · ಮಳೆನೀರು ಸಂಗ್ರಹಿಸಿ",
  "c.h0":"ಹ್ಯೂಮಸ್","c.h1":"ಮೇಲ್ಮಣ್ಣು","c.h2":"ಉಪಮಣ್ಣು","c.h3":"ಶಿಥಿಲ ಶಿಲೆ","c.h4":"ತಳಶಿಲೆ","c.slow":"1 cm ಗೆ ನೂರಾರು ವರ್ಷ",
  "c.ok":"ಆರೋಗ್ಯವಾಗಿ ಉಳಿಯುತ್ತದೆ","c.gone":"ಸುಮಾರು {n} ವರ್ಷದಲ್ಲಿ ಮುಗಿಯುತ್ತದೆ","c.stock":"100 ವರ್ಷಗಳಲ್ಲಿ ಸಂಗ್ರಹ","c.years100":"0 → 100 ವರ್ಷ",
  "e.coal":"ಕಲ್ಲಿದ್ದಲು","e.gas":"ನೈಸರ್ಗಿಕ ಅನಿಲ","e.hydro":"ಜಲ ವಿದ್ಯುತ್","e.solar":"ಸೌರ","e.wind":"ಪವನ","e.nuclear":"ಪರಮಾಣು","c.co2kwh":"ಪೂರ್ಣ ಜೀವನಚಕ್ರದಲ್ಲಿ k⁠Wh ಗೆ ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್ (ಐಪಿಸಿಸಿ, ಅಂದಾಜು)",
  "c.f1":"k⁠Wh ಗೆ ವೆಚ್ಚ","c.f2":"ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್, ವಾಯು ಮಾಲಿನ್ಯ","c.f3":"ಬೇಕಾದ ಭೂಮಿ, ನೀರು","c.f4":"ಹಗಲು-ರಾತ್ರಿ ಲಭ್ಯವೇ?"
 }
},
kw:{
  en:{law:["natural resource","renewable","non-renewable","nonrenewable","fossil fuel","coal reserve","composition of air","soil profile","layers of soil","sustainable harvest","water conservation","fresh water","energy sources"],
    ex:{sort:["renewable and non-renewable","renewable or non-renewable","types of resources","natural resources"],fossil:["fossil fuel","coal","petroleum","years left","reserve"],air:["composition of air","nitrogen","oxygen","air as a resource"],
      water:["water as a resource","fresh water","water conservation","water budget"],soil:["soil profile","layers of soil","soil forms","topsoil","humus"],forest:["forest","sustainable harvest","overfishing","deforestation"],energy:["compare energy","energy sources","cost and emissions","power plant choice"]},
    param:{U:["use"],R:["reserve"]},rs:["natural resource","renewable","non-renewable","fossil fuel","soil profile","composition of air","sustainable harvest","water conservation","energy sources"]},
  es:{law:["recursos naturales","renovable","no renovable","combustibles fósiles","composición del aire","perfil del suelo","cosecha sostenible","agua dulce","fuentes de energía"],
    ex:{sort:["renovables y no renovables","tipos de recursos"],fossil:["combustibles fósiles","carbón","petróleo","reserva"],air:["composición del aire","nitrógeno","oxígeno"],water:["agua dulce","ahorro de agua","el agua como recurso"],soil:["perfil del suelo","capas del suelo","humus"],forest:["bosque","cosecha sostenible","deforestación"],energy:["comparar fuentes","fuentes de energía","emisiones"]},
    rs:["recursos naturales","renovable","combustibles fósiles","perfil del suelo","composición del aire","cosecha sostenible","fuentes de energía"]},
  hi:{law:["प्राकृतिक संसाधन","नवीकरणीय","अनवीकरणीय","जीवाश्म ईंधन","वायु का संघटन","मृदा परिच्छेदिका","मिट्टी की परतें","जल संरक्षण","ऊर्जा स्रोत","संपोषित"],
    ex:{sort:["नवीकरणीय और अनवीकरणीय","संसाधनों के प्रकार","प्राकृतिक संसाधन"],fossil:["जीवाश्म ईंधन","कोयला","पेट्रोलियम","भंडार"],air:["वायु का संघटन","नाइट्रोजन","ऑक्सीजन"],water:["जल संरक्षण","मीठा पानी","जल संसाधन"],soil:["मृदा परिच्छेदिका","मिट्टी की परतें","ह्यूमस"],forest:["वन","संपोषित कटाई","वनोन्मूलन"],energy:["ऊर्जा स्रोतों की तुलना","ऊर्जा स्रोत"]},
    rs:["प्राकृतिक संसाधन","नवीकरणीय","जीवाश्म ईंधन","मृदा परिच्छेदिका","वायु का संघटन","जल संरक्षण","ऊर्जा स्रोत"]},
  te:{law:["సహజ వనరు","పునరుత్పాదక","శిలాజ ఇంధన","గాలి సంఘటన","మృత్తిక పొరలు","నేల పొరలు","జల సంరక్షణ","శక్తి వనరు","సుస్థిర"],
    ex:{sort:["పునరుత్పాదక","వనరుల రకాలు","సహజ వనరు"],fossil:["శిలాజ ఇంధన","బొగ్గు","పెట్రోలియం","నిల్వ"],air:["గాలి సంఘటన","నైట్రోజన్","ఆక్సిజన్"],water:["జల సంరక్షణ","మంచి నీరు","జల వనరు"],soil:["మృత్తిక పొరలు","నేల పొరలు","నేల ఎలా","హ్యూమస్"],forest:["అడవి","సుస్థిర సేకరణ","అడవుల నరికివేత"],energy:["శక్తి వనరుల పోలిక","శక్తి వనరు"]},
    rs:["సహజ వనరు","పునరుత్పాదక","శిలాజ ఇంధన","మృత్తిక పొరలు","గాలి సంఘటన","జల సంరక్షణ","శక్తి వనరు"]},
  ta:{law:["இயற்கை வள","புதுப்பிக்கத்தக்க","புதுப்பிக்க இயலாத","புதைபடிவ எரிபொருள்","காற்றின் கலவை","மண் அடுக்கு","நீர் சேமிப்பு","ஆற்றல் மூல","நிலைத்த அறுவடை"],
    ex:{sort:["புதுப்பிக்கத்தக்க","வள வகைகள்","இயற்கை வள"],fossil:["புதைபடிவ எரிபொருள்","நிலக்கரி","பெட்ரோலிய","இருப்பு"],air:["காற்றின் கலவை","நைட்ரஜன்","ஆக்சிஜன்"],water:["நீர் சேமிப்பு","நன்னீர்","நீர் வள"],soil:["மண் அடுக்கு","மட்கு","மேல்மண்"],forest:["காடுகள்","நிலைத்த அறுவடை","காடழிப்பு"],energy:["ஆற்றல் மூலங்களின் ஒப்பீடு","ஆற்றல் மூல"]},
    rs:["இயற்கை வள","புதுப்பிக்கத்தக்க","புதைபடிவ எரிபொருள்","மண் அடுக்கு","காற்றின் கலவை","நீர் சேமிப்பு","ஆற்றல் மூல","நிலைத்த அறுவடை"]},
  kn:{law:["ನೈಸರ್ಗಿಕ ಸಂಪನ್ಮೂಲ","ನವೀಕರಿಸಬಹುದಾದ","ನವೀಕರಿಸಲಾಗದ","ಪಳೆಯುಳಿಕೆ ಇಂಧನ","ಗಾಳಿಯ ಸಂಯೋಜನೆ","ಮಣ್ಣಿನ ಪದರ","ಜಲ ಸಂರಕ್ಷಣೆ","ಶಕ್ತಿ ಮೂಲ","ಸುಸ್ಥಿರ ಕೊಯ್ಲು"],
    ex:{sort:["ನವೀಕರಿಸಬಹುದಾದ","ಸಂಪನ್ಮೂಲಗಳ ವಿಧ","ನೈಸರ್ಗಿಕ ಸಂಪನ್ಮೂಲ"],fossil:["ಪಳೆಯುಳಿಕೆ ಇಂಧನ","ಕಲ್ಲಿದ್ದಲು","ಪೆಟ್ರೋಲಿಯಂ","ಸಂಗ್ರಹ"],air:["ಗಾಳಿಯ ಸಂಯೋಜನೆ","ಸಾರಜನಕ","ಆಮ್ಲಜನಕ"],water:["ಜಲ ಸಂರಕ್ಷಣೆ","ಸಿಹಿನೀರು"],soil:["ಮಣ್ಣಿನ ಪದರ","ಹ್ಯೂಮಸ್","ಮೇಲ್ಮಣ್ಣು"],forest:["ಕಾಡು","ಸುಸ್ಥಿರ ಕೊಯ್ಲು","ಅರಣ್ಯನಾಶ"],energy:["ಶಕ್ತಿ ಮೂಲಗಳ ಹೋಲಿಕೆ","ಶಕ್ತಿ ಮೂಲ"]},
    rs:["ನೈಸರ್ಗಿಕ ಸಂಪನ್ಮೂಲ","ನವೀಕರಿಸಬಹುದಾದ","ಪಳೆಯುಳಿಕೆ ಇಂಧನ","ಮಣ್ಣಿನ ಪದರ","ಗಾಳಿಯ ಸಂಯೋಜನೆ","ಜಲ ಸಂರಕ್ಷಣೆ","ಶಕ್ತಿ ಮೂಲ"]}
}
});
})(window.TB);
