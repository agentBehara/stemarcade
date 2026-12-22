// Air Pressure, Winds, Storms & Cyclones — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing
// and every string in 6 languages. Brief: /home/claude/t/TEACH_TOPIC_BRIEF.md. Run teach-manifest.js after edits.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,person,pick}=TB;
const ID='winds', tx=TB.tr(ID);
// Air presses on every surface: F = p × A. Wind blows from high to low pressure. Wind pushes on a wall with q = ½ ρ v² (ρ = 1.2 kg/m³).
// Cyclone classes by sustained wind (India Meteorological Department); the US Saffir–Simpson hurricane scale is shown as a side note.
const TAU=Math.PI*2, RHO=1.2, IMD=[31,50,62,89,118,167,222];
const imd=v=>{ let k=0; while(k<IMD.length&&v>=IMD[k]) k++; return k; }; // 0 = no storm … 7 = super cyclone
const us=v=>v<63?tx('us.no'):v<119?tx('us.ts'):tx('us.h',{n:v<154?1:v<178?2:v<209?3:v<252?4:5});
function cloud(c,x,y,s,col){ c.fillStyle=col||'rgba(255,255,255,0.92)'; c.beginPath(); c.arc(x,y,16*s,0,TAU); c.arc(x+18*s,y-8*s,20*s,0,TAU); c.arc(x+38*s,y,15*s,0,TAU); c.fill(); }
TB.topic({
id:ID, subj:'bio', tab:'earth', ord:48.2, short:'p = F ÷ A · q = ½ρv²',
hint:['pressure','speed'],
route:[{kw:'wd',s:12}],
formula:'p = F ÷ A,  q = ½ ρ v²',
params:{ p:{l:'p.p',u:'kPa',min:85,max:105,step:0.1}, dp:{l:'p.dp',u:'kPa',min:0.1,max:6,step:0.1}, v:{l:'p.v',u:'km/h',min:0,max:250,step:1} },
examples:[
  {id:'pressure',set:{p:101.3,dp:0.5,v:10}},
  {id:'breeze',set:{p:101.3,dp:0.2,v:15}},
  {id:'fronts',set:{p:100.5,dp:1,v:30}},
  {id:'cyclone',set:{p:96,dp:5,v:140}},
  {id:'global',set:{p:101.3,dp:2,v:25}}
],
calc(p){ const P=clamp(+p.p||101.3,50,110), dp=clamp(+p.dp||0,0,20), v=clamp(+p.v||0,0,400), ms=v/3.6, q=0.5*RHO*ms*ms;
  return {P,dp,v,ms,q,F1:P,palm:P*10,kg:P*10/9.8,col:P*1000/9800,hg:P/101.325*760,door:q*2,cat:imd(v)}; },
vals(p,r,ex){ return [[tx('p.p'),fmt(r.P,1)+' kPa'],[tx('v.F1'),fmt(r.F1,1)+' kN'],[tx('v.palm'),fmt(r.palm,0)+' N (≈ '+fmt(r.kg,0)+' kg)'],[tx('v.hg'),fmt(r.hg,0)+' mm'],
  [tx('p.dp'),fmt(r.dp,1)+' kPa'],[tx('p.v'),fmt(r.v)+' km/h = '+fmt(r.ms,1)+' m/s'],[tx('v.q'),fmt(r.q,0)+' Pa'],[tx('v.cat'),tx('cat.'+r.cat)+' · '+us(r.v)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const P=fmt(r.P,1), dp=fmt(r.dp,1), v=fmt(r.v), ms=fmt(r.ms,1), q=fmt(r.q,0), c=tx('cat.'+r.cat), id=ex.id, out=[], S=(k,x)=>tx('sw.'+k,x);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  out.push(S('intro.'+id,{P,dp,v}));
  out.push(S(id==='pressure'?'prIdea':'windIdea'));
  out.push(id==='pressure'?S('prPush',{P,N:fmt(r.P*1000,0),kN:fmt(r.P,1),palm:fmt(r.palm,0),kg:fmt(r.kg,0)})
    :r.v<0.5?S('calm'):S('wpush',{v,ms,q}));
  if(id==='cyclone'||r.cat>=1) out.push(r.cat===0?S('noStorm',{v}):S('storm',{v,c})+(r.cat>=3?' '+S('safety'):''));
  else if(id==='breeze') out.push(S('breeze'));
  else if(id==='fronts') out.push(S('fronts'));
  else if(id==='global') out.push(S('global'));
  else out.push(S('baro',{hg:fmt(r.hg,0)}));
  out.push(S(id==='pressure'?'tryP':'tryW'));
  return out; },
talk(p,r,ex){ return [tx('t1',{p:fmt(r.P,1),F:fmt(r.F1,1),kg:fmt(r.kg,0),dp:fmt(r.dp,1),v:fmt(r.v),q:fmt(r.q,0),c:tx('cat.'+r.cat)}),tx('t2.'+ex.id),tx('t3.'+ex.id),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, fin=t>=999, T=fin?0:t, RO=[];
  const aw=clamp(2+r.dp*1.4,2,10), sp=0.3+r.v/120;
  if(id==='pressure'){
    sky(c,W,H,'#5aa9e6','#cfe8fb'); c.fillStyle='#6d8b3c'; c.fillRect(0,470,W,70);
    c.fillStyle='rgba(255,255,255,0.18)'; c.fillRect(120,20,120,450); c.strokeStyle=THEME.ink; c.lineWidth=2; c.strokeRect(120,20,120,450); c.fillStyle='#8d6e63'; c.fillRect(110,462,140,10);
    for(let i=0;i<40;i++){ const ph=fin?0:T*(1.5+(i%5)*0.3); const x=126+((i*53)%108)+Math.sin(ph+i)*4, y=30+((i*97)%430)+Math.cos(ph*1.3+i)*6; c.fillStyle=i%5?'#90caf9':'#ef9a9a'; c.beginPath(); c.arc(x,y,3,0,TAU); c.fill(); }
    label(c,tx('c.col'),180,40,THEME.ink,13); label(c,'1 m²',180,490,THEME.ink,14); label(c,fmt(r.F1,1)+' kN',180,440,THEME.force,15);
    // barometer
    const bx=380, top=60, mm=r.hg, hpx=mm*0.4; c.fillStyle='#b0bec5'; c.fillRect(bx-40,430,80,40); c.fillStyle='#90a4ae'; c.fillRect(bx-40,410,80,30);
    c.strokeStyle=THEME.ink; c.lineWidth=2; c.strokeRect(bx-8,top,16,400); const fillH=fin?hpx:hpx*clamp((T%5)/3,0.3,1); c.fillStyle='#9e9e9e'; c.fillRect(bx-6,430-fillH,12,fillH);
    label(c,fmt(r.hg,0)+' mm',bx+60,430-hpx,THEME.gold,14); label(c,tx('c.baro'),bx,top-18,THEME.ink,13);
    arrow(c,bx-70,400,bx-44,420,THEME.force,null,3); arrow(c,bx+70,400,bx+44,420,THEME.force,null,3);
    // palm / suction hook
    person(c,540,470,1.1,'#455a64'); c.fillStyle='rgba(255,95,168,0.25)'; c.fillRect(560,330,44,30); label(c,fmt(r.palm,0)+' N',580,310,THEME.force,14); label(c,tx('c.palm'),580,385,THEME.ink,12);
  } else if(id==='breeze'){
    sky(c,W,H,'#ffd180','#fff3e0'); c.fillStyle='#ffca28'; c.beginPath(); c.arc(560,60,30,0,TAU); c.fill();
    c.fillStyle='#1e88e5'; c.fillRect(0,400,320,140); c.fillStyle='#c8a165'; c.fillRect(320,400,W-320,140); c.fillStyle='#a1887f'; c.fillRect(320,400,W-320,14);
    label(c,'H',150,360,THEME.vel,24); label(c,'L',480,360,THEME.force,24); label(c,tx('c.cool'),150,470,'#ffffff',13); label(c,tx('c.hot'),480,470,THEME.ink,13);
    // circulation loop
    const k=fin?0.5:(T*sp*0.5)%1; c.strokeStyle='rgba(255,255,255,0.6)'; c.lineWidth=aw; c.beginPath(); c.moveTo(120,380); c.lineTo(500,380); c.lineTo(500,140); c.lineTo(120,140); c.closePath(); c.stroke();
    arrow(c,200,380,420,380,THEME.vel,null,aw+2); arrow(c,500,330,500,180,THEME.force,null,4); arrow(c,420,140,200,140,'#90a4ae',null,4); arrow(c,120,190,120,340,'#90a4ae',null,4);
    for(let i=0;i<6;i++){ const f=(k+i/6)%1, x=120+f*380; c.fillStyle='#e3f2fd'; c.beginPath(); c.arc(x,380,4,0,TAU); c.fill(); }
    cloud(c,470,110,0.9); label(c,tx('c.sea'),300,380+30,THEME.vel,14); label(c,tx('c.rise'),560,250,THEME.force,12); label(c,tx('c.sink'),70,260,THEME.muted,12);
    RO.push(tx('p.dp')+': '+fmt(r.dp,1)+' kPa',tx('p.v')+': '+fmt(r.v)+' km/h');
  } else if(id==='fronts'){
    sky(c,W,H,'#78909c','#cfd8dc'); c.fillStyle='#689f38'; c.fillRect(0,460,W,80);
    const fx=fin?320:280+((T*sp*30)%80); c.fillStyle='rgba(100,181,246,0.55)'; c.beginPath(); c.moveTo(0,460); c.lineTo(0,200); c.quadraticCurveTo(fx-60,240,fx,460); c.closePath(); c.fill();
    c.fillStyle='rgba(255,138,101,0.35)'; c.beginPath(); c.moveTo(fx,460); c.quadraticCurveTo(fx-40,260,0,150); c.lineTo(0,60); c.lineTo(W,60); c.lineTo(W,460); c.closePath(); c.fill();
    label(c,tx('c.coldm'),110,380,THEME.vel,14); label(c,tx('c.warmm'),480,380,THEME.force,14);
    arrow(c,fx+40,420,fx-20,260,THEME.force,null,4); arrow(c,60,430,fx-40,440,THEME.vel,null,aw+1);
    cloud(c,fx-90,140,1.4,'rgba(236,239,241,0.95)'); cloud(c,fx-10,110,1.1,'rgba(236,239,241,0.95)');
    for(let i=0;i<10;i++){ const f=fin?0.5:((T*1.2+i/10)%1); c.strokeStyle='#1e88e5'; c.lineWidth=2; c.beginPath(); const x=fx-90+i*12, y=170+f*280; c.moveTo(x,y); c.lineTo(x-3,y+10); c.stroke(); }
    c.strokeStyle='#1565c0'; c.lineWidth=3; c.beginPath(); c.moveTo(fx,470); c.lineTo(fx,530); c.stroke(); for(let i=0;i<3;i++){ c.fillStyle='#1565c0'; c.beginPath(); c.moveTo(fx,478+i*18); c.lineTo(fx+12,484+i*18); c.lineTo(fx,490+i*18); c.fill(); }
    label(c,tx('c.front'),fx+80,500,THEME.ink,13); label(c,tx('c.rain'),fx-40,300,THEME.ink,12);
    RO.push(tx('p.p')+': '+fmt(r.P,1)+' kPa',tx('p.v')+': '+fmt(r.v)+' km/h');
  } else if(id==='cyclone'){
    sky(c,W,H,'#0d2a4a','#1d4e7a'); const cx=300,cy=280, rot=fin?0:-T*sp*0.6;
    c.fillStyle='#2e7d32'; c.beginPath(); c.moveTo(480,540); c.lineTo(520,330); c.lineTo(640,300); c.lineTo(640,540); c.fill(); label(c,tx('c.coast'),580,500,THEME.ink,12);
    for(let k=1;k<=5;k++){ c.strokeStyle='rgba(255,255,255,0.15)'; c.lineWidth=1; c.beginPath(); c.arc(cx,cy,k*45,0,TAU); c.stroke(); }
    for(let arm=0;arm<4;arm++){ c.strokeStyle='rgba(236,239,241,0.8)'; c.lineWidth=14; c.lineCap='round'; c.beginPath(); for(let i=0;i<=40;i++){ const f=i/40, a=arm*Math.PI/2+rot+f*4, R=30+f*200; c.lineTo(cx+R*Math.cos(a),cy+R*Math.sin(a)); } c.stroke(); }
    c.lineCap='butt'; c.fillStyle='#0d2a4a'; c.beginPath(); c.arc(cx,cy,22,0,TAU); c.fill(); label(c,tx('c.eye'),cx,cy,THEME.gold,12);
    for(let i=0;i<8;i++){ const a=i*TAU/8+rot*0.5, R=150; arrow(c,cx+R*Math.cos(a),cy+R*Math.sin(a),cx+R*Math.cos(a)+40*Math.cos(a-1.9),cy+R*Math.sin(a)+40*Math.sin(a-1.9),THEME.vel,null,3); }
    label(c,'L '+fmt(r.P,1)+' kPa',cx,cy-40,THEME.force,14);
    c.fillStyle=THEME.panel; rr(c,636,150,316,230,12); c.fill(); c.textAlign='center'; c.fillStyle=THEME.force; c.font='800 16px '+CF; c.fillText(tx('cat.'+r.cat),794,190,300);
    c.fillStyle=THEME.ink; c.font='700 13px '+CF; c.fillText(us(r.v),794,220,300); c.fillText(tx('c.q',{q:fmt(r.q,0)}),794,250,300);
    for(let i=0;i<7;i++){ c.fillStyle=i<r.cat?['#fff176','#ffd54f','#ffb74d','#ff8a65','#e57373','#d32f2f','#880e4f'][i]:'rgba(128,128,128,0.25)'; rr(c,660+i*40,280,34,20,5); c.fill(); }
    c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.fillText(tx('c.warn'),794,330,300);
    RO.push(tx('p.v')+': '+fmt(r.v)+' km/h',tx('p.p')+': '+fmt(r.P,1)+' kPa');
  } else { // global wind belts and ocean currents
    sky(c,W,H,'#03051a','#0b1238'); const cx=300,cy=280,R=200;
    c.fillStyle='#1565c0'; c.beginPath(); c.arc(cx,cy,R,0,TAU); c.fill();
    c.fillStyle='#4e8a3c'; c.beginPath(); c.ellipse(cx-80,cy-60,40,70,0.3,0,TAU); c.ellipse(cx+90,cy-30,50,60,-0.2,0,TAU); c.ellipse(cx+20,cy+110,30,50,0.2,0,TAU); c.fill();
    const lat=d=>cy-R*Math.sin(d*Math.PI/180), half=d=>R*Math.cos(d*Math.PI/180);
    [30,60,-30,-60].forEach(d=>{ c.strokeStyle='rgba(255,255,255,0.3)'; c.setLineDash([4,5]); c.beginPath(); c.moveTo(cx-half(d),lat(d)); c.lineTo(cx+half(d),lat(d)); c.stroke(); c.setLineDash([]); });
    const sh=fin?0:((T*sp*20)%30)-15;
    [[15,-1,'c.trade'],[-15,-1,'c.trade'],[45,1,'c.west'],[-45,1,'c.west'],[72,-1,'c.polar']].forEach(([d,dir,k],i)=>{ const y=lat(d), w=half(d)*0.6; arrow(c,cx-dir*w/2+sh*dir*0.3,y,cx+dir*w/2+sh*dir*0.3,y,THEME.gold,null,aw*0.6+2); if(i!==1&&i!==3) label(c,tx(k),cx,y-16,THEME.gold,12); });
    c.strokeStyle='#ff7043'; c.lineWidth=3; c.beginPath(); c.ellipse(cx-110,cy-70,30,40,0,0,TAU); c.stroke(); c.strokeStyle='#4fc3f7'; c.beginPath(); c.ellipse(cx+120,cy+70,30,40,0,0,TAU); c.stroke();
    label(c,tx('c.warmc'),cx-110,cy-130,'#ff7043',12); label(c,tx('c.coldc'),cx+120,cy+130,'#4fc3f7',12); label(c,tx('c.eq'),cx-150,cy,THEME.ink,12);
    RO.push(tx('c.belts'));
  }
  readout(c,RO.length?RO:[tx('p.p')+': '+fmt(r.P,1)+' kPa',tx('v.palm')+': '+fmt(r.palm,0)+' N'],640,12);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{p:fmt(r.P,1),v:fmt(r.v)}),steps:[`F = p × A = ${fmt(r.P,1)} kPa × 1 m² = ${fmt(r.F1,1)} kN`,`F = ${fmt(r.P*1000,0)} Pa × 0.01 m² = ${fmt(r.palm,0)} N`,
    `v = ${fmt(r.v)} ÷ 3.6 = ${fmt(r.ms,1)} m/s; q = ½ × 1.2 × ${fmt(r.ms,1)}² = ${fmt(r.q,0)} Pa`],ans:`${fmt(r.F1,1)} kN · ${fmt(r.palm,0)} N · q = ${fmt(r.q,0)} Pa`};
  const Wd=pick([[1,1],[1.5,1],[2,1.2],[1.2,0.8]]), A=Wd[0]*Wd[1];
  const q2={q:tx('q2',{a:Wd[0],b:Wd[1]}),steps:[`A = ${Wd[0]} × ${Wd[1]} = ${fmt(A,2)} m²`,`F = 101 000 Pa × ${fmt(A,2)} m² = ${fmt(101*A,1)} kN`,tx('s2c')],ans:tx('a2',{F:fmt(101*A,1)})};
  const v1=pick([36,54,72,90]), q1=0.5*RHO*(v1/3.6)**2;
  const q3={q:tx('q3',{v:v1,q:fmt(q1,0),v2:2*v1}),steps:['q = ½ ρ v² ∝ v²',`2² = 4: ${fmt(q1,0)} × 4 = ${fmt(4*q1,0)} Pa`],ans:fmt(4*q1,0)+' Pa'};
  const v4=pick([45,55,75,100,140,190,230]), k4=imd(v4);
  const q4={q:tx('q4',{v:v4}),steps:[tx('s4a'),tx('s4b',{v:v4})],ans:tx('cat.'+k4)};
  return [cur,q2,q3,q4];
},
// "96 kPa" → pressure (a small one, ≤ 10 kPa, is the difference); "140 km/h" (or m/s, mph) → wind speed
parse(q,nums,setP,x){
  nums.forEach(n=>{ if(n.kind==='pressure'){ const v=n.v*n.f; if(v<=10) setP('dp',v); else setP('p',v); n.kind='used'; }
    else if(n.kind==='speed'){ setP('v',n.v*n.f*3.6); n.kind='used'; } }); },
tests:[
  ["en","air pressure all around us: 101.3 kPa on every square metre","pressure",{"p":101.3}],
  ["en","sea breeze on a hot day: 0.3 kPa difference between land and sea","breeze",{"dp":0.3}],
  ["en","cold front and warm front: air masses meet, 100 kPa","fronts",{"p":100}],
  ["en","cyclone with 140 km/h winds, 96 kPa in the eye","cyclone",{"v":140,"p":96}],
  ["en","global wind belts: trade winds, westerlies and ocean currents","global",{}],
  ["es","ciclón con vientos de 180 km/h y 95 kPa en el ojo","cyclone",{"v":180,"p":95}],
  ["hi","समुद्री समीर: स्थल और समुद्र के बीच 0.4 kPa का अंतर","breeze",{"dp":0.4}],
  ["te","వాయు పీడనం: ప్రతి చదరపు మీటరుపై 101 kPa","pressure",{"p":101}],
  ["ta","சூறாவளி: மணிக்கு 120 km/h காற்று","cyclone",{"v":120}],
  ["kn","ವಾಯುರಾಶಿ ಮತ್ತು ಶೀತ ಮುಂಚೂಣಿ, 100 kPa","fronts",{"p":100}]
],
i18n:{
 en:{
   "sw.intro.pressure":"Air has weight, so it presses on you all the time. Here the air pressure is {P} kPa (kilopascals; 101.3 kPa is normal at sea level).","sw.intro.breeze":"At the beach, the land and the sea warm up differently. The pressure gap between them is {dp} kPa, and the breeze blows at {v} km/h.","sw.intro.fronts":"A cold air mass meets a warm one (air mass: a huge body of air with the same temperature and wetness). The pressure gap is {dp} kPa; wind {v} km/h.","sw.intro.cyclone":"A storm spins over a warm sea. In its centre the pressure has dropped to {P} kPa, {dp} kPa below the air around it. Winds reach {v} km/h.","sw.intro.global":"The equator gets the most heat from the Sun. The pressure gap between hot and cool belts is {dp} kPa, giving steady winds of {v} km/h.","sw.prIdea":"<b>Pressure</b> = push ÷ area. We are not crushed because air presses equally from all sides and our body pushes back.","sw.windIdea":"Warm air rises and leaves <b>low pressure</b>; cool air from <b>high pressure</b> rushes in. That moving air is <b>wind</b>. A bigger pressure gap makes a stronger wind.","sw.prPush":"On each square metre the air pushes {P} × 1000 = {N} N (newtons), about {kN} kN. On your palm (0.01 m²) that is {palm} N, like {kg} kg resting on it!","sw.calm":"With no wind, the air is calm and pushes nothing extra on walls.","sw.wpush":"{v} km/h = {v} ÷ 3.6 ≈ {ms} m/s. The wind's push on a wall = 0.6 (half the mass of 1 m³ of air) × {ms} × {ms} ≈ <b>{q} Pa</b> (pascals: newtons on each square metre).","sw.noStorm":"At {v} km/h this is below storm strength: <b>no storm</b> yet.","sw.storm":"At {v} km/h, India's weather office calls it a <b>{c}</b>.","sw.safety":"Safety: follow official warnings, move away from the coast when told, and stay indoors away from windows.","sw.breeze":"By day the land heats faster, so the breeze blows from sea to land; at night it turns round. The monsoon is the same idea, giant-sized.","sw.fronts":"At the front, the lighter warm air is pushed up, cools, and its water vapour turns into clouds and rain.","sw.global":"Earth's spin bends moving air, making the trade winds and westerlies. These winds also push ocean currents along.","sw.baro":"A barometer (pressure meter) would read {hg} mm of mercury. Falling pressure often means rain or a storm is coming.","sw.tryP":"Try it: move the air pressure slider and watch the push on 1 m² change.","sw.tryW":"Try it: raise the wind speed slider and watch the storm class in the right panel change.",
  "name":"Air Pressure, Winds, Storms & Cyclones",
  "fsub":"p = air pressure (101.3 kPa at sea level), F = push on an area A; wind blows from high to low pressure; q = push of the wind on each square metre, ρ = 1.2 kg/m³ (air), v in m/s",
  "idea":"Air has weight, so it presses on everything around us. When one place heats up, its air expands and rises, leaving lower pressure; cooler air from a high-pressure area rushes in: that is wind. A bigger pressure difference gives a stronger wind, and over warm seas this can grow into a cyclone.",
  "p.p":"air pressure","p.dp":"pressure difference (high − low)","p.v":"wind speed",
  "ex.pressure":"🥤 Air pressure all around us","ex.breeze":"🏖️ Sea breeze & land breeze","ex.fronts":"🌦️ Air masses & fronts","ex.cyclone":"🌀 Cyclones & storm warnings","ex.global":"🌐 Global winds & ocean currents",
  "v.F1":"push on 1 m²","v.palm":"push on a palm (0.01 m²)","v.hg":"mercury barometer reading","v.q":"wind push on a wall q","v.cat":"storm class (India · USA)",
  "cat.0":"no storm","cat.1":"depression","cat.2":"deep depression","cat.3":"cyclonic storm","cat.4":"severe cyclonic storm","cat.5":"very severe cyclonic storm","cat.6":"extremely severe cyclonic storm","cat.7":"super cyclonic storm",
  "us.no":"below storm strength","us.ts":"tropical storm","us.h":"hurricane category {n}",
  "t1":"The air presses with {p} kPa: {F} kN on every square metre, as much as about {kg} kg resting on your palm. A {dp} kPa difference drives air from high to low pressure; a {v} km/h wind pushes {q} Pa on a wall ({c}).",
  "t2.pressure":"Why we are not crushed: air presses equally from all sides, and the fluids in our body push back. Remove the air from one side (a sucked straw, a suction hook, a cooled can) and the outside air pushes hard.",
  "t3.pressure":"Ask: why does a sealed bag of chips puff up on a mountain road or in a plane?",
  "t4.pressure":"A barometer measures air pressure: about 760 mm of mercury at sea level. Falling pressure usually means clouds, rain or a storm is coming.",
  "t2.breeze":"Why: by day the land heats faster than the sea. Air over the land warms, expands and rises, leaving low pressure; cooler, high-pressure air from the sea flows in (sea breeze). At night the land cools faster and the breeze reverses (land breeze).",
  "t3.breeze":"Ask: fishermen in coastal Kerala and Tamil Nadu go out at dawn and return in the afternoon. How do the land and sea breezes help them?",
  "t4.breeze":"The monsoon is a sea breeze on a giant scale: in summer the hot land of South Asia pulls in moist air from the Indian Ocean, bringing about 75 % of India's yearly rain.",
  "t2.fronts":"Why: an air mass is a huge body of air with nearly the same temperature and humidity. Where a cold mass meets a warm one (a front), the lighter warm air is pushed up, cools, and its water vapour condenses into clouds and rain.",
  "t3.fronts":"Ask: humidity is the amount of water vapour in the air. Why does a humid day feel sticky, and why does rain form when humid air rises?",
  "t4.fronts":"Weather maps show high (H) and low (L) pressure, isobars and fronts. Forecasters use them with satellite pictures to predict rain and storms a few days ahead.",
  "t2.cyclone":"How a cyclone forms: over warm sea water (about 27 °C or more) moist air rises, condenses and releases heat, so pressure falls further and more air spirals in. Earth's spin turns it anticlockwise in the northern hemisphere. The calm eye is surrounded by the strongest winds.",
  "t3.cyclone":"Ask: why do cyclones weaken quickly after crossing the coast? (They lose the warm, moist sea air that feeds them.)",
  "t4.cyclone":"Safety: follow official warnings (IMD in India, the National Hurricane Center in the USA), move away from the coast when told, store water, food, medicines and a torch, and stay indoors away from windows until the all-clear. Storm surge flooding is often the biggest danger.",
  "t2.global":"Why there are wind belts: the equator gets the most heat, so air rises there and flows toward the poles high up, sinking near 30°. Earth's rotation bends moving air, giving the trade winds, the westerlies and the polar easterlies.",
  "t3.global":"Ask: sailing ships once used the trade winds to cross oceans. In which direction do they blow near India and near Florida?",
  "t4.global":"Winds drive ocean currents: warm currents such as the Gulf Stream carry heat toward the poles, cold ones flow back toward the equator. Together they spread the Sun's heat around the planet.",
  "q1":"On the board: air pressure is {p} kPa and the wind blows at {v} km/h. Find the push of the air on 1 m² and on a 0.01 m² palm, and the push of the wind on a wall (q = ½ρv², ρ = 1.2 kg/m³).",
  "q2":"A window is {a} m × {b} m and the air outside presses with 101 kPa. What force acts on it? Why does it not break?",
  "s2c":"The air inside pushes back with the same pressure, so the forces balance","a2":"{F} kN on each side, balanced",
  "q3":"A {v} km/h wind pushes {q} Pa on a wall. What happens when the wind speed doubles to {v2} km/h?",
  "q4":"A storm has sustained winds of {v} km/h. Which class does the India Meteorological Department give it?",
  "s4a":"IMD classes: 31–49 depression, 50–61 deep depression, 62–88 cyclonic storm, 89–117 severe, 118–166 very severe, 167–221 extremely severe, 222+ super cyclonic storm (km/h)",
  "s4b":"{v} km/h falls in this band",
  "c.col":"column of air","c.baro":"barometer","c.palm":"your palm","c.cool":"cool sea","c.hot":"hot land","c.sea":"sea breeze","c.rise":"warm air rises","c.sink":"cool air sinks",
  "c.coldm":"cold air mass","c.warmm":"warm air mass","c.front":"cold front","c.rain":"warm air lifted: rain","c.coast":"coast","c.eye":"eye","c.q":"wind push q = {q} Pa",
  "c.warn":"stronger class = higher warning","c.trade":"trade winds","c.west":"westerlies","c.polar":"polar easterlies","c.warmc":"warm current","c.coldc":"cold current","c.eq":"equator",
  "c.belts":"winds spread heat from the equator"
 },
 es:{
   "sw.intro.pressure":"El aire pesa, así que te aprieta todo el tiempo. Aquí la presión del aire es {P} kPa (kilopascales; 101,3 kPa es lo normal al nivel del mar).","sw.intro.breeze":"En la playa, la tierra y el mar se calientan de forma distinta. La diferencia de presión entre ellos es {dp} kPa y la brisa sopla a {v} km/h.","sw.intro.fronts":"Una masa de aire frío se encuentra con una cálida (masa de aire: un enorme volumen de aire con la misma temperatura y humedad). La diferencia de presión es {dp} kPa; viento de {v} km/h.","sw.intro.cyclone":"Una tormenta gira sobre un mar cálido. En su centro la presión ha bajado a {P} kPa, {dp} kPa menos que el aire de alrededor. Los vientos llegan a {v} km/h.","sw.intro.global":"El ecuador recibe el mayor calor del Sol. La diferencia de presión entre las franjas cálidas y frescas es {dp} kPa, lo que da vientos constantes de {v} km/h.","sw.prIdea":"<b>Presión</b> = empuje ÷ área. No nos aplasta porque el aire empuja igual por todos lados y nuestro cuerpo empuja hacia fuera.","sw.windIdea":"El aire caliente sube y deja <b>baja presión</b>; el aire fresco de la <b>alta presión</b> entra corriendo. Ese aire en movimiento es el <b>viento</b>. Una diferencia de presión mayor da un viento más fuerte.","sw.prPush":"Sobre cada metro cuadrado el aire empuja {P} × 1000 = {N} N (newtons), unos {kN} kN. Sobre tu palma (0,01 m²) son {palm} N, ¡como si tuvieras {kg} kg encima!","sw.calm":"Sin viento, el aire está en calma y no empuja nada de más sobre las paredes.","sw.wpush":"{v} km/h = {v} ÷ 3,6 ≈ {ms} m/s. El empuje del viento sobre una pared = 0,6 (la mitad de la masa de 1 m³ de aire) × {ms} × {ms} ≈ <b>{q} Pa</b> (pascales: newtons sobre cada metro cuadrado).","sw.noStorm":"A {v} km/h no llega a la fuerza de una tormenta: todavía <b>sin tormenta</b>.","sw.storm":"A {v} km/h, la oficina meteorológica de la India la llama <b>{c}</b>.","sw.safety":"Seguridad: sigue los avisos oficiales, aléjate de la costa cuando te lo digan y quédate dentro, lejos de las ventanas.","sw.breeze":"De día la tierra se calienta más rápido, así que la brisa sopla del mar a la tierra; de noche cambia de sentido. El monzón es la misma idea, en tamaño gigante.","sw.fronts":"En el frente, el aire cálido, más ligero, es empujado hacia arriba, se enfría y su vapor de agua forma nubes y lluvia.","sw.global":"El giro de la Tierra desvía el aire en movimiento y forma los alisios y los vientos del oeste. Estos vientos también empujan las corrientes marinas.","sw.baro":"Un barómetro (medidor de presión) marcaría {hg} mm de mercurio. Si la presión baja, a menudo viene lluvia o una tormenta.","sw.tryP":"Pruébalo: mueve el control de la presión del aire y mira cómo cambia el empuje sobre 1 m².","sw.tryW":"Pruébalo: sube el control de la velocidad del viento y mira cómo cambia la clase de tormenta en el panel de la derecha.",
  "name":"Presión del aire, vientos, tormentas y ciclones",
  "fsub":"p = presión del aire (101,3 kPa al nivel del mar), F = empuje sobre un área A; el viento va de alta a baja presión; q = empuje del viento en cada metro cuadrado, ρ = 1,2 kg/m³ (aire), v en m/s",
  "idea":"El aire tiene peso, así que presiona todo lo que nos rodea. Cuando un lugar se calienta, su aire se expande y sube, y deja menos presión; el aire más fresco de una zona de alta presión entra con fuerza: eso es el viento. A mayor diferencia de presión, más viento, y sobre mares cálidos puede crecer hasta formar un ciclón.",
  "p.p":"presión del aire","p.dp":"diferencia de presión (alta − baja)","p.v":"velocidad del viento",
  "ex.pressure":"🥤 La presión del aire a nuestro alrededor","ex.breeze":"🏖️ Brisa marina y brisa terrestre","ex.fronts":"🌦️ Masas de aire y frentes","ex.cyclone":"🌀 Ciclones y avisos de tormenta","ex.global":"🌐 Vientos globales y corrientes marinas",
  "v.F1":"empuje sobre 1 m²","v.palm":"empuje sobre una palma (0,01 m²)","v.hg":"lectura del barómetro de mercurio","v.q":"empuje del viento en una pared q","v.cat":"clase de tormenta (India · EE. UU.)",
  "cat.0":"sin tormenta","cat.1":"depresión","cat.2":"depresión profunda","cat.3":"tormenta ciclónica","cat.4":"tormenta ciclónica severa","cat.5":"tormenta ciclónica muy severa","cat.6":"tormenta ciclónica extremadamente severa","cat.7":"supertormenta ciclónica",
  "us.no":"por debajo de tormenta","us.ts":"tormenta tropical","us.h":"huracán de categoría {n}",
  "t1":"El aire presiona con {p} kPa: {F} kN en cada metro cuadrado, como unos {kg} kg sobre tu palma. Una diferencia de {dp} kPa empuja el aire de alta a baja presión; un viento de {v} km/h empuja {q} Pa sobre una pared ({c}).",
  "t2.pressure":"Por qué no nos aplasta: el aire presiona igual por todos lados y los líquidos del cuerpo empujan hacia fuera. Si quitas el aire de un lado (una pajita al sorber, una ventosa, una lata que se enfría), el aire de fuera empuja con fuerza.",
  "t3.pressure":"Pregunta: ¿por qué una bolsa cerrada de patatas fritas se infla en una carretera de montaña o en un avión?",
  "t4.pressure":"Un barómetro mide la presión del aire: unos 760 mm de mercurio al nivel del mar. Si la presión baja, suelen venir nubes, lluvia o tormenta.",
  "t2.breeze":"Por qué: de día la tierra se calienta más rápido que el mar. El aire sobre la tierra se calienta, se expande y sube, y deja baja presión; el aire fresco de alta presión del mar entra (brisa marina). De noche la tierra se enfría antes y la brisa se invierte (brisa terrestre).",
  "t3.breeze":"Pregunta: los pescadores de la costa de Kerala y Tamil Nadu salen al amanecer y vuelven por la tarde. ¿Cómo les ayudan las brisas?",
  "t4.breeze":"El monzón es una brisa marina gigante: en verano la tierra caliente del sur de Asia atrae aire húmedo del océano Índico y trae cerca del 75 % de la lluvia anual de la India.",
  "t2.fronts":"Por qué: una masa de aire es un enorme volumen de aire con casi la misma temperatura y humedad. Donde una masa fría se encuentra con una cálida (un frente), el aire cálido, más ligero, sube, se enfría y su vapor se condensa en nubes y lluvia.",
  "t3.fronts":"Pregunta: la humedad es la cantidad de vapor de agua del aire. ¿Por qué un día húmedo se siente pegajoso y por qué llueve cuando sube aire húmedo?",
  "t4.fronts":"Los mapas del tiempo muestran altas (H) y bajas (L) presiones, isobaras y frentes. Con imágenes de satélite, los meteorólogos predicen lluvia y tormentas con unos días de antelación.",
  "t2.cyclone":"Cómo se forma un ciclón: sobre agua de mar cálida (unos 27 °C o más) el aire húmedo sube, se condensa y libera calor, así la presión baja más y entra más aire en espiral. El giro de la Tierra lo hace girar en sentido antihorario en el hemisferio norte. El ojo tranquilo está rodeado por los vientos más fuertes.",
  "t3.cyclone":"Pregunta: ¿por qué los ciclones se debilitan rápido al pasar la costa? (Pierden el aire cálido y húmedo del mar que los alimenta.)",
  "t4.cyclone":"Seguridad: sigue los avisos oficiales (el IMD en la India, el Centro Nacional de Huracanes en EE. UU.), aléjate de la costa cuando lo indiquen, guarda agua, comida, medicinas y una linterna, y quédate dentro lejos de las ventanas hasta que pase. La marejada ciclónica suele ser el mayor peligro.",
  "t2.global":"Por qué hay cinturones de viento: el ecuador recibe más calor, así que el aire sube allí, va hacia los polos por arriba y baja cerca de los 30°. La rotación de la Tierra desvía el aire en movimiento: alisios, vientos del oeste y vientos polares del este.",
  "t3.global":"Pregunta: los barcos de vela usaban los alisios para cruzar océanos. ¿Hacia dónde soplan cerca de la India y cerca de Florida?",
  "t4.global":"Los vientos mueven las corrientes marinas: las cálidas, como la del Golfo, llevan calor hacia los polos, y las frías vuelven hacia el ecuador. Juntas reparten el calor del Sol por el planeta.",
  "q1":"En la pizarra: la presión del aire es {p} kPa y el viento sopla a {v} km/h. Halla el empuje del aire sobre 1 m² y sobre una palma de 0,01 m², y el empuje del viento en una pared (q = ½ρv², ρ = 1,2 kg/m³).",
  "q2":"Una ventana mide {a} m × {b} m y el aire de fuera presiona con 101 kPa. ¿Qué fuerza actúa sobre ella? ¿Por qué no se rompe?",
  "s2c":"El aire de dentro empuja con la misma presión, así que las fuerzas se equilibran","a2":"{F} kN por cada lado, equilibradas",
  "q3":"Un viento de {v} km/h empuja {q} Pa sobre una pared. ¿Qué pasa si la velocidad se duplica a {v2} km/h?",
  "q4":"Una tormenta tiene vientos sostenidos de {v} km/h. ¿Qué clase le da el Departamento Meteorológico de la India?",
  "s4a":"Clases del IMD: 31–49 depresión, 50–61 depresión profunda, 62–88 tormenta ciclónica, 89–117 severa, 118–166 muy severa, 167–221 extremadamente severa, 222+ supertormenta ciclónica (km/h)",
  "s4b":"{v} km/h cae en esta franja",
  "c.col":"columna de aire","c.baro":"barómetro","c.palm":"tu palma","c.cool":"mar fresco","c.hot":"tierra caliente","c.sea":"brisa marina","c.rise":"el aire cálido sube","c.sink":"el aire fresco baja",
  "c.coldm":"masa de aire frío","c.warmm":"masa de aire cálido","c.front":"frente frío","c.rain":"aire cálido elevado: lluvia","c.coast":"costa","c.eye":"ojo","c.q":"empuje del viento q = {q} Pa",
  "c.warn":"clase mayor = aviso mayor","c.trade":"alisios","c.west":"vientos del oeste","c.polar":"vientos polares del este","c.warmc":"corriente cálida","c.coldc":"corriente fría","c.eq":"ecuador",
  "c.belts":"los vientos reparten el calor del ecuador"
 },
 hi:{
   "sw.intro.pressure":"हवा का भार होता है, इसलिए वह आप पर हर समय दबाव डालती है। यहाँ वायुदाब {P} kPa है (किलोपास्कल; समुद्र तल पर 101.3 kPa सामान्य है)।","sw.intro.breeze":"समुद्र तट पर ज़मीन और समुद्र अलग-अलग गर्म होते हैं। उनके बीच दाब का अंतर {dp} kPa है, और समीर {v} km/h से बहती है।","sw.intro.fronts":"एक ठंडी वायुराशि एक गर्म वायुराशि से मिलती है (वायुराशि: एक जैसे ताप और नमी वाली हवा का विशाल भाग)। दाब का अंतर {dp} kPa है; पवन {v} km/h।","sw.intro.cyclone":"गर्म समुद्र के ऊपर एक तूफ़ान घूमता है। उसके केंद्र में दाब घटकर {P} kPa हो गया है, आसपास की हवा से {dp} kPa कम। पवनें {v} km/h तक पहुँचती हैं।","sw.intro.global":"भूमध्य रेखा को सूर्य से सबसे ज़्यादा गर्मी मिलती है। गर्म और ठंडी पट्टियों के बीच दाब का अंतर {dp} kPa है, जिससे {v} km/h की स्थिर पवनें चलती हैं।","sw.prIdea":"<b>दाब</b> = धक्का ÷ क्षेत्रफल। हम कुचले नहीं जाते क्योंकि हवा हर ओर से बराबर दबाती है और हमारा शरीर भी वापस धकेलता है।","sw.windIdea":"गर्म हवा ऊपर उठती है और <b>निम्न दाब</b> छोड़ जाती है; <b>उच्च दाब</b> से ठंडी हवा दौड़कर आती है। यही चलती हवा <b>पवन</b> है। दाब का बड़ा अंतर तेज़ पवन बनाता है।","sw.prPush":"हर वर्ग मीटर पर हवा {P} × 1000 = {N} N (न्यूटन) धकेलती है, लगभग {kN} kN। आपकी हथेली (0.01 m²) पर यह {palm} N है, जैसे उस पर {kg} kg रखा हो!","sw.calm":"पवन न हो तो हवा शांत रहती है और दीवारों पर कोई अतिरिक्त धक्का नहीं देती।","sw.wpush":"{v} km/h = {v} ÷ 3.6 ≈ {ms} m/s। दीवार पर पवन का धक्का = 0.6 (1 m³ हवा के द्रव्यमान का आधा) × {ms} × {ms} ≈ <b>{q} Pa</b> (पास्कल: हर वर्ग मीटर पर न्यूटन)।","sw.noStorm":"{v} km/h पर यह तूफ़ान की ताकत से कम है: अभी <b>तूफ़ान नहीं</b>।","sw.storm":"{v} km/h पर भारत का मौसम विभाग इसे <b>{c}</b> कहता है।","sw.safety":"सावधानी: सरकारी चेतावनियाँ मानिए, कहे जाने पर तट से दूर जाइए, और घर के अंदर खिड़कियों से दूर रहिए।","sw.breeze":"दिन में ज़मीन जल्दी गर्म होती है, इसलिए समीर समुद्र से ज़मीन की ओर बहती है; रात में यह उलट जाती है। मानसून भी यही विचार है, विशाल रूप में।","sw.fronts":"वाताग्र पर हल्की गर्म हवा ऊपर धकेली जाती है, ठंडी होती है, और उसकी जलवाष्प बादल और वर्षा बनती है।","sw.global":"पृथ्वी का घूमना चलती हवा को मोड़ देता है, जिससे व्यापारिक पवनें और पछुआ पवनें बनती हैं। ये पवनें महासागरीय धाराओं को भी आगे धकेलती हैं।","sw.baro":"एक दाबमापी (दाब नापने का यंत्र) {hg} mm पारा दिखाएगा। गिरता दाब अक्सर बताता है कि वर्षा या तूफ़ान आने वाला है।","sw.tryP":"करके देखिए: वायुदाब वाला स्लाइडर खिसकाइए और 1 m² पर धक्के को बदलते देखिए।","sw.tryW":"करके देखिए: पवन की चाल वाला स्लाइडर बढ़ाइए और दाईं ओर के पैनल में तूफ़ान की श्रेणी बदलते देखिए।",
  "name":"वायुदाब, पवन, तूफ़ान और चक्रवात",
  "fsub":"p = वायुदाब (समुद्र तल पर 101.3 kPa), F = क्षेत्रफल A पर धक्का; पवन उच्च दाब से निम्न दाब की ओर बहती है; q = पवन का हर वर्ग मीटर पर धक्का, ρ = 1.2 kg/m³ (वायु), v m/s में",
  "idea":"वायु का भार होता है, इसलिए वह हमारे आसपास हर चीज़ पर दाब डालती है। जब कोई जगह गर्म होती है, तो उसकी हवा फैलकर ऊपर उठती है और वहाँ दाब कम हो जाता है; उच्च दाब वाले क्षेत्र की ठंडी हवा तेज़ी से वहाँ आती है: यही पवन है। दाब का अंतर जितना अधिक, पवन उतनी तेज़, और गर्म समुद्रों पर यह चक्रवात बन सकती है।",
  "p.p":"वायुदाब","p.dp":"दाब का अंतर (उच्च − निम्न)","p.v":"पवन की चाल",
  "ex.pressure":"🥤 हमारे चारों ओर वायुदाब","ex.breeze":"🏖️ समुद्री समीर और स्थलीय समीर","ex.fronts":"🌦️ वायुराशियाँ और वाताग्र","ex.cyclone":"🌀 चक्रवात और तूफ़ान की चेतावनी","ex.global":"🌐 विश्व की पवनें और महासागरीय धाराएँ",
  "v.F1":"1 m² पर धक्का","v.palm":"हथेली (0.01 m²) पर धक्का","v.hg":"पारा दाबमापी का पाठ्यांक","v.q":"दीवार पर पवन का धक्का q","v.cat":"तूफ़ान की श्रेणी (भारत · अमेरिका)",
  "cat.0":"तूफ़ान नहीं","cat.1":"अवदाब","cat.2":"गहरा अवदाब","cat.3":"चक्रवाती तूफ़ान","cat.4":"गंभीर चक्रवाती तूफ़ान","cat.5":"बहुत गंभीर चक्रवाती तूफ़ान","cat.6":"अत्यंत गंभीर चक्रवाती तूफ़ान","cat.7":"महाचक्रवाती तूफ़ान",
  "us.no":"तूफ़ान से कम","us.ts":"उष्णकटिबंधीय तूफ़ान","us.h":"हरिकेन श्रेणी {n}",
  "t1":"वायु {p} kPa से दबाती है: हर वर्ग मीटर पर {F} kN, यानी आपकी हथेली पर लगभग {kg} kg रखे होने जितना। {dp} kPa का अंतर हवा को उच्च से निम्न दाब की ओर धकेलता है; {v} km/h की पवन दीवार पर {q} Pa धक्का देती है ({c})।",
  "t2.pressure":"हम पिचकते क्यों नहीं: वायु सभी ओर से बराबर दबाती है, और शरीर के द्रव भीतर से बाहर धक्का देते हैं। किसी एक ओर की हवा हटा दें (स्ट्रॉ से चूसना, चूषक हुक, ठंडा होता डिब्बा) तो बाहर की हवा ज़ोर से धकेलती है।",
  "t3.pressure":"पूछिए: पहाड़ी सड़क पर या हवाई जहाज़ में चिप्स का बंद पैकेट क्यों फूल जाता है?",
  "t4.pressure":"दाबमापी (बैरोमीटर) वायुदाब मापता है: समुद्र तल पर लगभग 760 mm पारा। दाब गिरने का अर्थ प्रायः बादल, वर्षा या तूफ़ान आना है।",
  "t2.breeze":"क्यों: दिन में स्थल समुद्र से जल्दी गर्म होता है। स्थल के ऊपर की हवा गर्म होकर फैलती और उठती है, निम्न दाब बनता है; समुद्र की ठंडी, उच्च दाब वाली हवा अंदर आती है (समुद्री समीर)। रात में स्थल जल्दी ठंडा होता है और समीर उलट जाती है (स्थलीय समीर)।",
  "t3.breeze":"पूछिए: केरल और तमिलनाडु के तटीय मछुआरे भोर में निकलते हैं और दोपहर बाद लौटते हैं। स्थलीय और समुद्री समीर उनकी कैसे मदद करती हैं?",
  "t4.breeze":"मानसून एक विशाल समुद्री समीर है: गर्मियों में दक्षिण एशिया का गर्म स्थल हिंद महासागर से नम हवा खींचता है, जिससे भारत की सालाना वर्षा का लगभग 75 % आता है।",
  "t2.fronts":"क्यों: वायुराशि लगभग समान ताप और आर्द्रता वाली हवा का विशाल भाग है। जहाँ ठंडी राशि गर्म राशि से मिलती है (वाताग्र), वहाँ हल्की गर्म हवा ऊपर धकेली जाती है, ठंडी होती है और उसकी जलवाष्प बादल और वर्षा बनाती है।",
  "t3.fronts":"पूछिए: आर्द्रता हवा में जलवाष्प की मात्रा है। नम दिन चिपचिपा क्यों लगता है, और नम हवा के उठने पर वर्षा क्यों होती है?",
  "t4.fronts":"मौसम मानचित्र उच्च (H) और निम्न (L) दाब, समदाब रेखाएँ और वाताग्र दिखाते हैं। उपग्रह चित्रों के साथ इनसे मौसम विज्ञानी कुछ दिन पहले वर्षा और तूफ़ान का पूर्वानुमान लगाते हैं।",
  "t2.cyclone":"चक्रवात कैसे बनता है: गर्म समुद्री जल (लगभग 27 °C या अधिक) के ऊपर नम हवा उठती है, संघनित होकर ऊष्मा छोड़ती है, जिससे दाब और गिरता है और अधिक हवा घूमती हुई अंदर आती है। पृथ्वी का घूर्णन इसे उत्तरी गोलार्ध में वामावर्त घुमाता है। शांत आँख के चारों ओर सबसे तेज़ पवनें होती हैं।",
  "t3.cyclone":"पूछिए: तट पार करने के बाद चक्रवात जल्दी कमज़ोर क्यों हो जाते हैं? (उन्हें ऊर्जा देने वाली गर्म, नम समुद्री हवा नहीं मिलती।)",
  "t4.cyclone":"सुरक्षा: आधिकारिक चेतावनियों का पालन करें (भारत में भारत मौसम विज्ञान विभाग, अमेरिका में राष्ट्रीय हरिकेन केंद्र), कहे जाने पर तट से दूर जाएँ, पानी, भोजन, दवाइयाँ और टॉर्च रखें, और ख़तरा टलने तक खिड़कियों से दूर घर के भीतर रहें। तूफ़ानी लहरों की बाढ़ प्रायः सबसे बड़ा ख़तरा होती है।",
  "t2.global":"पवन पेटियाँ क्यों: भूमध्य रेखा को सबसे अधिक ऊष्मा मिलती है, इसलिए वहाँ हवा उठकर ऊपर-ऊपर ध्रुवों की ओर जाती है और 30° के पास नीचे उतरती है। पृथ्वी का घूर्णन चलती हवा को मोड़ता है: व्यापारिक पवनें, पछुआ पवनें और ध्रुवीय पूर्वी पवनें बनती हैं।",
  "t3.global":"पूछिए: पाल वाले जहाज़ कभी व्यापारिक पवनों से महासागर पार करते थे। भारत और फ़्लोरिडा के पास ये किस दिशा में बहती हैं?",
  "t4.global":"पवनें महासागरीय धाराएँ चलाती हैं: गल्फ़ स्ट्रीम जैसी गर्म धाराएँ ऊष्मा को ध्रुवों की ओर ले जाती हैं, ठंडी धाराएँ भूमध्य रेखा की ओर लौटती हैं। मिलकर वे सूर्य की ऊष्मा पूरी पृथ्वी पर फैलाती हैं।",
  "q1":"बोर्ड पर: वायुदाब {p} kPa है और पवन {v} km/h से बह रही है। 1 m² और 0.01 m² की हथेली पर वायु का धक्का, तथा दीवार पर पवन का धक्का (q = ½ρv², ρ = 1.2 kg/m³) ज्ञात कीजिए।",
  "q2":"एक खिड़की {a} m × {b} m की है और बाहर की हवा 101 kPa से दबाती है। उस पर कितना बल लगता है? वह टूटती क्यों नहीं?",
  "s2c":"भीतर की हवा भी उतने ही दाब से धकेलती है, इसलिए बल संतुलित हैं","a2":"हर ओर {F} kN, संतुलित",
  "q3":"{v} km/h की पवन दीवार पर {q} Pa धक्का देती है। पवन की चाल दोगुनी होकर {v2} km/h हो जाए तो क्या होगा?",
  "q4":"एक तूफ़ान में {v} km/h की लगातार पवनें हैं। भारत मौसम विज्ञान विभाग उसे किस श्रेणी में रखेगा?",
  "s4a":"श्रेणियाँ: 31–49 अवदाब, 50–61 गहरा अवदाब, 62–88 चक्रवाती तूफ़ान, 89–117 गंभीर, 118–166 बहुत गंभीर, 167–221 अत्यंत गंभीर, 222+ महाचक्रवाती तूफ़ान (km/h)",
  "s4b":"{v} km/h इस पट्टी में आता है",
  "c.col":"हवा का स्तंभ","c.baro":"दाबमापी","c.palm":"आपकी हथेली","c.cool":"ठंडा समुद्र","c.hot":"गर्म स्थल","c.sea":"समुद्री समीर","c.rise":"गर्म हवा उठती है","c.sink":"ठंडी हवा उतरती है",
  "c.coldm":"ठंडी वायुराशि","c.warmm":"गर्म वायुराशि","c.front":"शीत वाताग्र","c.rain":"गर्म हवा उठी: वर्षा","c.coast":"तट","c.eye":"आँख","c.q":"पवन का धक्का q = {q} Pa",
  "c.warn":"ऊँची श्रेणी = बड़ी चेतावनी","c.trade":"व्यापारिक पवनें","c.west":"पछुआ पवनें","c.polar":"ध्रुवीय पूर्वी पवनें","c.warmc":"गर्म धारा","c.coldc":"ठंडी धारा","c.eq":"भूमध्य रेखा",
  "c.belts":"पवनें भूमध्य रेखा की ऊष्मा फैलाती हैं"
 },
 te:{
   "sw.intro.pressure":"గాలికి బరువు ఉంది, కాబట్టి అది ఎప్పుడూ మీపై ఒత్తిడి చేస్తుంది. ఇక్కడ వాయు పీడనం {P} kPa (కిలోపాస్కల్‌లు; సముద్ర మట్టం వద్ద 101.3 kPa సాధారణం).","sw.intro.breeze":"సముద్ర తీరంలో నేల, సముద్రం వేర్వేరుగా వేడెక్కుతాయి. వాటి మధ్య పీడన తేడా {dp} kPa, పవనం {v} km/h వేగంతో వీస్తుంది.","sw.intro.fronts":"ఒక చల్లని వాయురాశి వెచ్చని వాయురాశిని కలుస్తుంది (వాయురాశి: ఒకే ఉష్ణోగ్రత, తేమ ఉన్న భారీ గాలి సమూహం). పీడన తేడా {dp} kPa; గాలి {v} km/h.","sw.intro.cyclone":"వెచ్చని సముద్రంపై ఒక తుఫాను తిరుగుతోంది. దాని కేంద్రంలో పీడనం {P} kPa కి పడిపోయింది, చుట్టూ ఉన్న గాలి కంటే {dp} kPa తక్కువ. గాలులు {v} km/h కి చేరతాయి.","sw.intro.global":"భూమధ్యరేఖకు సూర్యుని నుంచి అత్యధిక వేడి వస్తుంది. వేడి, చల్లని మండలాల మధ్య పీడన తేడా {dp} kPa, దాంతో {v} km/h స్థిరమైన పవనాలు వీస్తాయి.","sw.prIdea":"<b>పీడనం</b> = తోపు ÷ వైశాల్యం. గాలి అన్ని వైపుల నుంచీ సమానంగా నొక్కుతుంది, మన శరీరం కూడా తిరిగి నెడుతుంది, కాబట్టి మనం నలిగిపోము.","sw.windIdea":"వెచ్చని గాలి పైకి లేచి <b>అల్ప పీడనం</b> వదులుతుంది; <b>అధిక పీడనం</b> నుంచి చల్లని గాలి దూసుకొస్తుంది. ఆ కదిలే గాలే <b>పవనం</b>. పీడన తేడా ఎక్కువైతే గాలి బలంగా ఉంటుంది.","sw.prPush":"ప్రతి చదరపు మీటరుపై గాలి {P} × 1000 = {N} N (న్యూటన్‌లు) నెడుతుంది, సుమారు {kN} kN. మీ అరచేతిపై (0.01 m²) అది {palm} N, దానిపై {kg} kg పెట్టినట్టు!","sw.calm":"గాలి లేనప్పుడు వాతావరణం ప్రశాంతంగా ఉంటుంది, గోడలపై అదనపు తోపు ఉండదు.","sw.wpush":"{v} km/h = {v} ÷ 3.6 ≈ {ms} m/s. గోడపై గాలి తోపు = 0.6 (1 m³ గాలి ద్రవ్యరాశిలో సగం) × {ms} × {ms} ≈ <b>{q} Pa</b> (పాస్కల్‌లు: ప్రతి చదరపు మీటరుపై న్యూటన్‌లు).","sw.noStorm":"{v} km/h వద్ద ఇది తుఫాను బలం కంటే తక్కువ: ఇంకా <b>తుఫాను లేదు</b>.","sw.storm":"{v} km/h వద్ద భారత వాతావరణ శాఖ దీన్ని <b>{c}</b> అంటుంది.","sw.safety":"జాగ్రత్త: అధికారిక హెచ్చరికలను పాటించండి, చెప్పినప్పుడు తీరం నుంచి దూరంగా వెళ్ళండి, ఇంట్లోనే కిటికీలకు దూరంగా ఉండండి.","sw.breeze":"పగలు నేల త్వరగా వేడెక్కుతుంది, కాబట్టి పవనం సముద్రం నుంచి నేల వైపు వీస్తుంది; రాత్రి దిశ మారుతుంది. ఋతుపవనం కూడా ఇదే ఆలోచన, భారీ స్థాయిలో.","sw.fronts":"వాతాగ్రం వద్ద తేలికైన వెచ్చని గాలి పైకి నెట్టబడి, చల్లబడి, దానిలోని నీటి ఆవిరి మేఘాలు, వర్షంగా మారుతుంది.","sw.global":"భూమి భ్రమణం కదిలే గాలిని వంచుతుంది, దాంతో వ్యాపార పవనాలు, పశ్చిమ పవనాలు ఏర్పడతాయి. ఈ పవనాలు సముద్ర ప్రవాహాలను కూడా ముందుకు నెడతాయి.","sw.baro":"భారమితి (పీడనం కొలిచే సాధనం) {hg} mm పాదరసం చూపుతుంది. పీడనం పడిపోతుంటే తరచుగా వర్షం లేదా తుఫాను రాబోతోందని అర్థం.","sw.tryP":"ప్రయత్నించండి: వాయు పీడనం స్లైడర్‌ను కదిలించి, 1 m² పై తోపు మారడం చూడండి.","sw.tryW":"ప్రయత్నించండి: గాలి వేగం స్లైడర్‌ను పెంచి, కుడి వైపు ప్యానెల్‌లో తుఫాను తరగతి మారడం చూడండి.",
  "name":"వాయు పీడనం, పవనాలు, తుఫానులు, చక్రవాతాలు",
  "fsub":"p = వాయు పీడనం (సముద్ర మట్టం వద్ద 101.3 kPa), F = వైశాల్యం A పై తోపు; గాలి అధిక పీడనం నుండి అల్ప పీడనం వైపు వీస్తుంది; q = ప్రతి చదరపు మీటరుపై గాలి తోపు, ρ = 1.2 kg/m³ (గాలి), v m/s లో",
  "idea":"గాలికి బరువు ఉంది, కాబట్టి మన చుట్టూ ఉన్న ప్రతిదానిపై అది పీడనం కలిగిస్తుంది. ఒక ప్రదేశం వేడెక్కితే అక్కడి గాలి వ్యాకోచించి పైకి లేస్తుంది, అల్ప పీడనం ఏర్పడుతుంది; అధిక పీడన ప్రాంతం నుండి చల్లని గాలి వేగంగా వస్తుంది: అదే పవనం. పీడన తేడా ఎక్కువైతే గాలి బలంగా వీస్తుంది; వెచ్చని సముద్రాలపై అది చక్రవాతంగా మారవచ్చు.",
  "p.p":"వాయు పీడనం","p.dp":"పీడన తేడా (అధిక − అల్ప)","p.v":"గాలి వేగం",
  "ex.pressure":"🥤 మన చుట్టూ వాయు పీడనం","ex.breeze":"🏖️ సముద్ర పవనం, భూ పవనం","ex.fronts":"🌦️ వాయురాశులు, వాతాగ్రాలు","ex.cyclone":"🌀 చక్రవాతాలు, తుఫాను హెచ్చరికలు","ex.global":"🌐 ప్రపంచ పవనాలు, సముద్ర ప్రవాహాలు",
  "v.F1":"1 m² పై తోపు","v.palm":"అరచేతి (0.01 m²) పై తోపు","v.hg":"పాదరస భారమితి రీడింగ్","v.q":"గోడపై గాలి తోపు q","v.cat":"తుఫాను తరగతి (భారత్ · అమెరికా)",
  "cat.0":"తుఫాను లేదు","cat.1":"వాయుగుండం","cat.2":"తీవ్ర వాయుగుండం","cat.3":"తుఫాను","cat.4":"తీవ్ర తుఫాను","cat.5":"అతి తీవ్ర తుఫాను","cat.6":"అత్యంత తీవ్ర తుఫాను","cat.7":"సూపర్ తుఫాను",
  "us.no":"తుఫాను స్థాయి కంటే తక్కువ","us.ts":"ఉష్ణమండల తుఫాను","us.h":"హరికేన్ వర్గం {n}",
  "t1":"గాలి {p} kPa తో నొక్కుతుంది: ప్రతి చదరపు మీటరుపై {F} kN, అంటే మీ అరచేతిపై సుమారు {kg} kg పెట్టినంత. {dp} kPa తేడా గాలిని అధిక నుండి అల్ప పీడనం వైపు నెడుతుంది; {v} km/h గాలి గోడపై {q} Pa తోపు ఇస్తుంది ({c}).",
  "t2.pressure":"మనం ఎందుకు నలిగిపోము: గాలి అన్ని వైపుల నుండి సమానంగా నొక్కుతుంది, శరీరంలోని ద్రవాలు లోపలి నుండి బయటకు నెడతాయి. ఒక వైపు గాలిని తీసేస్తే (స్ట్రాతో పీల్చడం, చూషణ హుక్కు, చల్లబడే డబ్బా) బయటి గాలి బలంగా నెడుతుంది.",
  "t3.pressure":"అడగండి: ఘాట్ రోడ్డుపై లేదా విమానంలో మూసిన చిప్స్ ప్యాకెట్ ఎందుకు ఉబ్బుతుంది?",
  "t4.pressure":"భారమితి వాయు పీడనాన్ని కొలుస్తుంది: సముద్ర మట్టం వద్ద సుమారు 760 mm పాదరసం. పీడనం తగ్గుతుంటే సాధారణంగా మేఘాలు, వాన లేదా తుఫాను వస్తుందని అర్థం.",
  "t2.breeze":"ఎందుకు: పగలు నేల సముద్రం కంటే వేగంగా వేడెక్కుతుంది. నేలపై గాలి వేడెక్కి వ్యాకోచించి పైకి లేస్తుంది, అల్ప పీడనం ఏర్పడుతుంది; సముద్రం నుండి చల్లని అధిక పీడన గాలి లోపలికి వస్తుంది (సముద్ర పవనం). రాత్రి నేల త్వరగా చల్లబడి పవనం తిరగబడుతుంది (భూ పవనం).",
  "t3.breeze":"అడగండి: కేరళ, తమిళనాడు తీర జాలర్లు తెల్లవారుజామున వెళ్లి మధ్యాహ్నం తర్వాత తిరిగి వస్తారు. భూ, సముద్ర పవనాలు వారికి ఎలా సహాయపడతాయి?",
  "t4.breeze":"ఋతుపవనం పెద్ద స్థాయి సముద్ర పవనం: వేసవిలో దక్షిణాసియా వేడి నేల హిందూ మహాసముద్రం నుండి తేమ గాలిని లాగి భారతదేశ వార్షిక వర్షంలో సుమారు 75 % తెస్తుంది.",
  "t2.fronts":"ఎందుకు: వాయురాశి అంటే దాదాపు ఒకే ఉష్ణోగ్రత, తేమ ఉన్న భారీ గాలి సముదాయం. చల్లని రాశి వెచ్చని రాశిని కలిసే చోట (వాతాగ్రం) తేలికైన వెచ్చని గాలి పైకి నెట్టబడి చల్లబడుతుంది, దాని నీటి ఆవిరి మేఘాలు, వానగా మారుతుంది.",
  "t3.fronts":"అడగండి: తేమ అంటే గాలిలోని నీటి ఆవిరి పరిమాణం. తేమ రోజు ఎందుకు జిగటగా అనిపిస్తుంది, తేమ గాలి పైకి లేస్తే వాన ఎందుకు పడుతుంది?",
  "t4.fronts":"వాతావరణ పటాలు అధిక (H), అల్ప (L) పీడనాలు, సమభార రేఖలు, వాతాగ్రాలను చూపిస్తాయి. ఉపగ్రహ చిత్రాలతో కలిపి వాతావరణ శాస్త్రవేత్తలు కొన్ని రోజుల ముందే వాన, తుఫానులను అంచనా వేస్తారు.",
  "t2.cyclone":"చక్రవాతం ఎలా ఏర్పడుతుంది: వెచ్చని సముద్ర నీటిపై (సుమారు 27 °C లేదా ఎక్కువ) తేమ గాలి పైకి లేచి ద్రవీభవించి వేడిని విడుదల చేస్తుంది, పీడనం ఇంకా తగ్గి మరింత గాలి సుడిగా లోపలికి వస్తుంది. భూభ్రమణం దాన్ని ఉత్తరార్ధగోళంలో అపసవ్య దిశలో తిప్పుతుంది. ప్రశాంతమైన కన్ను చుట్టూ అతి బలమైన గాలులు ఉంటాయి.",
  "t3.cyclone":"అడగండి: తీరం దాటిన తర్వాత చక్రవాతాలు త్వరగా ఎందుకు బలహీనపడతాయి? (వాటికి ఆహారమైన వెచ్చని, తేమ సముద్ర గాలి అందదు.)",
  "t4.cyclone":"భద్రత: అధికారిక హెచ్చరికలు పాటించండి (భారత్‌లో భారత వాతావరణ శాఖ, అమెరికాలో జాతీయ హరికేన్ కేంద్రం), చెప్పినప్పుడు తీరం నుండి దూరం వెళ్లండి, నీరు, ఆహారం, మందులు, టార్చ్ దగ్గర ఉంచుకోండి, ప్రమాదం తొలగే వరకు కిటికీలకు దూరంగా ఇంట్లోనే ఉండండి. తుఫాను ఉప్పెన వరదే తరచూ అతిపెద్ద ప్రమాదం.",
  "t2.global":"పవన మేఖలలు ఎందుకు: భూమధ్య రేఖకు అత్యధిక వేడి అందుతుంది, కాబట్టి అక్కడ గాలి పైకి లేచి పైభాగాన ధ్రువాల వైపు వెళ్లి 30° దగ్గర కిందికి దిగుతుంది. భూభ్రమణం కదిలే గాలిని వంచుతుంది: వ్యాపార పవనాలు, పశ్చిమ పవనాలు, ధ్రువ తూర్పు పవనాలు ఏర్పడతాయి.",
  "t3.global":"అడగండి: తెరచాప ఓడలు ఒకప్పుడు వ్యాపార పవనాలతో సముద్రాలు దాటేవి. భారత్, ఫ్లోరిడా దగ్గర అవి ఏ దిశలో వీస్తాయి?",
  "t4.global":"పవనాలు సముద్ర ప్రవాహాలను నడుపుతాయి: గల్ఫ్ స్ట్రీమ్ వంటి వెచ్చని ప్రవాహాలు వేడిని ధ్రువాల వైపు తీసుకెళ్తాయి, చల్లని ప్రవాహాలు భూమధ్య రేఖ వైపు తిరిగి వస్తాయి. కలిసి అవి సూర్యుని వేడిని భూమి అంతటా పంచుతాయి.",
  "q1":"బోర్డుపై: వాయు పీడనం {p} kPa, గాలి {v} km/h వేగంతో వీస్తోంది. 1 m² పై, 0.01 m² అరచేతిపై గాలి తోపు, గోడపై గాలి తోపు (q = ½ρv², ρ = 1.2 kg/m³) కనుక్కోండి.",
  "q2":"ఒక కిటికీ {a} m × {b} m, బయటి గాలి 101 kPa తో నొక్కుతోంది. దానిపై ఎంత బలం పనిచేస్తుంది? అది ఎందుకు పగలదు?",
  "s2c":"లోపలి గాలి కూడా అదే పీడనంతో నెడుతుంది, కాబట్టి బలాలు సంతులనం","a2":"ప్రతి వైపు {F} kN, సంతులనం",
  "q3":"{v} km/h గాలి గోడపై {q} Pa తోపు ఇస్తుంది. గాలి వేగం రెట్టింపై {v2} km/h అయితే ఏమవుతుంది?",
  "q4":"ఒక తుఫానులో నిరంతర గాలి వేగం {v} km/h. భారత వాతావరణ శాఖ దాన్ని ఏ తరగతిలో ఉంచుతుంది?",
  "s4a":"తరగతులు: 31–49 వాయుగుండం, 50–61 తీవ్ర వాయుగుండం, 62–88 తుఫాను, 89–117 తీవ్ర, 118–166 అతి తీవ్ర, 167–221 అత్యంత తీవ్ర, 222+ సూపర్ తుఫాను (km/h)",
  "s4b":"{v} km/h ఈ పట్టీలోకి వస్తుంది",
  "c.col":"గాలి స్తంభం","c.baro":"భారమితి","c.palm":"మీ అరచేయి","c.cool":"చల్లని సముద్రం","c.hot":"వేడి నేల","c.sea":"సముద్ర పవనం","c.rise":"వెచ్చని గాలి లేస్తుంది","c.sink":"చల్లని గాలి దిగుతుంది",
  "c.coldm":"చల్లని వాయురాశి","c.warmm":"వెచ్చని వాయురాశి","c.front":"శీత వాతాగ్రం","c.rain":"వెచ్చని గాలి లేచింది: వాన","c.coast":"తీరం","c.eye":"కన్ను","c.q":"గాలి తోపు q = {q} Pa",
  "c.warn":"పెద్ద తరగతి = పెద్ద హెచ్చరిక","c.trade":"వ్యాపార పవనాలు","c.west":"పశ్చిమ పవనాలు","c.polar":"ధ్రువ తూర్పు పవనాలు","c.warmc":"వెచ్చని ప్రవాహం","c.coldc":"చల్లని ప్రవాహం","c.eq":"భూమధ్య రేఖ",
  "c.belts":"పవనాలు భూమధ్య రేఖ వేడిని పంచుతాయి"
 },
 ta:{
   "sw.intro.pressure":"காற்றுக்கு எடை உண்டு, எனவே அது உங்கள்மீது எப்போதும் அழுத்துகிறது. இங்கே காற்றழுத்தம் {P} kPa (கிலோபாஸ்கல்; கடல் மட்டத்தில் 101.3 kPa இயல்பானது).","sw.intro.breeze":"கடற்கரையில் நிலமும் கடலும் வெவ்வேறாகச் சூடாகின்றன. அவற்றுக்கு இடையிலான அழுத்த வேறுபாடு {dp} kPa, காற்று {v} km/h வேகத்தில் வீசுகிறது.","sw.intro.fronts":"ஒரு குளிர்ந்த காற்றுத் திரள் ஒரு வெப்பமான காற்றுத் திரளைச் சந்திக்கிறது (காற்றுத் திரள்: ஒரே வெப்பநிலையும் ஈரப்பதமும் உள்ள பெரும் காற்றுப் பகுதி). அழுத்த வேறுபாடு {dp} kPa; காற்று {v} km/h.","sw.intro.cyclone":"வெப்பமான கடலின் மேல் ஒரு புயல் சுழல்கிறது. அதன் மையத்தில் அழுத்தம் {P} kPa ஆகக் குறைந்துள்ளது, சுற்றியுள்ள காற்றை விட {dp} kPa குறைவு. காற்று {v} km/h வரை வீசுகிறது.","sw.intro.global":"நிலநடுக்கோடு சூரியனிடமிருந்து அதிக வெப்பம் பெறுகிறது. வெப்ப, குளிர் மண்டலங்களுக்கு இடையிலான அழுத்த வேறுபாடு {dp} kPa, அதனால் {v} km/h நிலையான காற்றுகள் வீசுகின்றன.","sw.prIdea":"<b>அழுத்தம்</b> = தள்ளுவிசை ÷ பரப்பு. காற்று எல்லாப் பக்கங்களிலிருந்தும் சமமாக அழுத்துகிறது, நம் உடலும் திருப்பித் தள்ளுகிறது, அதனால் நாம் நசுங்குவதில்லை.","sw.windIdea":"வெப்பக் காற்று மேலெழுந்து <b>குறைந்த அழுத்தத்தை</b> விட்டுச் செல்கிறது; <b>உயர் அழுத்தத்திலிருந்து</b> குளிர்ந்த காற்று விரைந்து வருகிறது. அந்த நகரும் காற்றே <b>காற்று</b> (வீச்சு). அழுத்த வேறுபாடு பெரிதானால் காற்று வலுவாக வீசும்.","sw.prPush":"ஒவ்வொரு சதுர மீட்டர் மீதும் காற்று {P} × 1000 = {N} N (நியூட்டன்) தள்ளுகிறது, சுமார் {kN} kN. உங்கள் உள்ளங்கை (0.01 m²) மீது அது {palm} N, அதன்மேல் {kg} kg வைத்தது போல!","sw.calm":"காற்று இல்லாதபோது வானிலை அமைதியாக இருக்கும், சுவர்கள்மீது கூடுதல் தள்ளுவிசை இருக்காது.","sw.wpush":"{v} km/h = {v} ÷ 3.6 ≈ {ms} m/s. சுவர் மீது காற்றின் தள்ளுவிசை = 0.6 (1 m³ காற்றின் நிறையில் பாதி) × {ms} × {ms} ≈ <b>{q} Pa</b> (பாஸ்கல்: ஒவ்வொரு சதுர மீட்டர் மீதும் நியூட்டன்).","sw.noStorm":"{v} km/h இல் இது புயல் வலிமையை விடக் குறைவு: இன்னும் <b>புயல் இல்லை</b>.","sw.storm":"{v} km/h இல் இந்திய வானிலை ஆய்வு மையம் இதை <b>{c}</b> என்கிறது.","sw.safety":"பாதுகாப்பு: அதிகாரப்பூர்வ எச்சரிக்கைகளைப் பின்பற்றுங்கள், சொல்லும்போது கடற்கரையிலிருந்து விலகிச் செல்லுங்கள், வீட்டுக்குள் சன்னல்களிலிருந்து தள்ளி இருங்கள்.","sw.breeze":"பகலில் நிலம் வேகமாகச் சூடாகிறது, எனவே காற்று கடலிலிருந்து நிலத்துக்கு வீசுகிறது; இரவில் திசை மாறுகிறது. பருவமழையும் இதே கருத்துதான், மிகப் பெரிய அளவில்.","sw.fronts":"முனையில் இலேசான வெப்பக் காற்று மேலே தள்ளப்பட்டு, குளிர்ந்து, அதன் நீராவி மேகமாகவும் மழையாகவும் மாறுகிறது.","sw.global":"பூமியின் சுழற்சி நகரும் காற்றை வளைக்கிறது, அதனால் வணிகக் காற்றுகளும் மேலைக் காற்றுகளும் உருவாகின்றன. இந்தக் காற்றுகள் கடல் நீரோட்டங்களையும் தள்ளிச் செல்கின்றன.","sw.baro":"ஓர் அழுத்தமானி (அழுத்தம் அளக்கும் கருவி) {hg} mm பாதரசம் காட்டும். அழுத்தம் குறைந்தால் பெரும்பாலும் மழை அல்லது புயல் வரப்போகிறது என்று பொருள்.","sw.tryP":"முயன்று பாருங்கள்: காற்றழுத்த நகர்த்தியை நகர்த்தி, 1 m² மீதான தள்ளுவிசை மாறுவதைப் பாருங்கள்.","sw.tryW":"முயன்று பாருங்கள்: காற்றின் வேக நகர்த்தியை உயர்த்தி, வலப்பக்கப் பலகத்தில் புயல் வகை மாறுவதைப் பாருங்கள்.",
  "name":"காற்றழுத்தம், காற்றுகள், புயல்கள், சூறாவளிகள்",
  "fsub":"p = காற்றழுத்தம் (கடல் மட்டத்தில் 101.3 kPa), F = பரப்பு A மீது தள்ளுவிசை; காற்று உயர் அழுத்தத்திலிருந்து தாழ் அழுத்தம் நோக்கி வீசுகிறது; q = ஒவ்வொரு சதுர மீட்டரிலும் காற்றின் தள்ளுவிசை, ρ = 1.2 kg/m³ (காற்று), v m/s இல்",
  "idea":"காற்றுக்கு எடை உண்டு, எனவே நம்மைச் சுற்றியுள்ள எல்லாவற்றின் மீதும் அழுத்தம் தருகிறது. ஓர் இடம் சூடானால் அங்குள்ள காற்று விரிந்து மேலெழுகிறது, தாழ் அழுத்தம் உண்டாகிறது; உயர் அழுத்தப் பகுதியின் குளிர்ந்த காற்று வேகமாக உள்ளே வருகிறது: அதுவே காற்று. அழுத்த வேறுபாடு பெரிதானால் காற்று வலுவாகும்; வெதுவெதுப்பான கடல்களில் அது சூறாவளியாக வளரலாம்.",
  "p.p":"காற்றழுத்தம்","p.dp":"அழுத்த வேறுபாடு (உயர் − தாழ்)","p.v":"காற்றின் வேகம்",
  "ex.pressure":"🥤 நம்மைச் சுற்றிக் காற்றழுத்தம்","ex.breeze":"🏖️ கடல் காற்றும் நிலக் காற்றும்","ex.fronts":"🌦️ காற்றுத் திரள்களும் முனைகளும்","ex.cyclone":"🌀 சூறாவளிகளும் புயல் எச்சரிக்கைகளும்","ex.global":"🌐 உலகக் காற்றுகளும் கடல் நீரோட்டங்களும்",
  "v.F1":"1 m² மீது தள்ளுவிசை","v.palm":"உள்ளங்கை (0.01 m²) மீது தள்ளுவிசை","v.hg":"பாதரச அழுத்தமானி அளவீடு","v.q":"சுவர் மீது காற்றின் தள்ளுவிசை q","v.cat":"புயல் வகை (இந்தியா · அமெரிக்கா)",
  "cat.0":"புயல் இல்லை","cat.1":"காற்றழுத்தத் தாழ்வு மண்டலம்","cat.2":"ஆழ்ந்த காற்றழுத்தத் தாழ்வு மண்டலம்","cat.3":"புயல்","cat.4":"தீவிரப் புயல்","cat.5":"மிகத் தீவிரப் புயல்","cat.6":"அதி தீவிரப் புயல்","cat.7":"சூப்பர் புயல்",
  "us.no":"புயல் வலிமைக்குக் கீழ்","us.ts":"வெப்பமண்டலப் புயல்","us.h":"ஹரிகேன் வகை {n}",
  "t1":"காற்று {p} kPa அழுத்துகிறது: ஒவ்வொரு சதுர மீட்டரிலும் {F} kN, உள்ளங்கையில் சுமார் {kg} kg வைத்தது போல. {dp} kPa வேறுபாடு காற்றை உயர் அழுத்தத்திலிருந்து தாழ் அழுத்தம் நோக்கித் தள்ளுகிறது; {v} km/h காற்று சுவரில் {q} Pa தள்ளுகிறது ({c}).",
  "t2.pressure":"நாம் ஏன் நசுங்குவதில்லை: காற்று எல்லாப் பக்கங்களிலிருந்தும் சமமாக அழுத்துகிறது, உடலின் திரவங்கள் உள்ளிருந்து வெளியே தள்ளுகின்றன. ஒரு பக்கக் காற்றை நீக்கினால் (உறிஞ்சுகுழல், உறிஞ்சு கொக்கி, குளிரும் டப்பா) வெளிக் காற்று வலுவாகத் தள்ளுகிறது.",
  "t3.pressure":"கேளுங்கள்: மலைச் சாலையில் அல்லது விமானத்தில் மூடிய சிப்ஸ் பாக்கெட் ஏன் உப்புகிறது?",
  "t4.pressure":"அழுத்தமானி (பாரமானி) காற்றழுத்தத்தை அளக்கிறது: கடல் மட்டத்தில் சுமார் 760 mm பாதரசம். அழுத்தம் குறைந்தால் பொதுவாக மேகம், மழை அல்லது புயல் வருகிறது.",
  "t2.breeze":"ஏன்: பகலில் நிலம் கடலைவிட வேகமாகச் சூடாகிறது. நிலத்தின் மேலுள்ள காற்று சூடாகி விரிந்து மேலெழுகிறது, தாழ் அழுத்தம் உண்டாகிறது; கடலின் குளிர்ந்த உயர் அழுத்தக் காற்று உள்ளே வருகிறது (கடல் காற்று). இரவில் நிலம் வேகமாகக் குளிர்ந்து காற்று திசை மாறுகிறது (நிலக் காற்று).",
  "t3.breeze":"கேளுங்கள்: கேரளா, தமிழ்நாடு கடலோர மீனவர்கள் விடியலில் கடலுக்குச் சென்று பிற்பகலில் திரும்புகின்றனர். நில, கடல் காற்றுகள் அவர்களுக்கு எப்படி உதவுகின்றன?",
  "t4.breeze":"பருவக்காற்று ஒரு பிரம்மாண்டக் கடல் காற்று: கோடையில் தெற்காசியாவின் சூடான நிலம் இந்தியப் பெருங்கடலிலிருந்து ஈரக் காற்றை இழுத்து, இந்தியாவின் ஆண்டு மழையில் சுமார் 75 % ஐக் கொண்டுவருகிறது.",
  "t2.fronts":"ஏன்: காற்றுத் திரள் என்பது ஏறக்குறைய ஒரே வெப்பநிலையும் ஈரப்பதமும் கொண்ட மிகப் பெரிய காற்றுப் பகுதி. குளிர்த் திரள் சூடான திரளைச் சந்திக்கும் இடத்தில் (முனை) இலேசான சூடான காற்று மேலே தள்ளப்பட்டுக் குளிர்ந்து, அதன் நீராவி மேகமும் மழையுமாகிறது.",
  "t3.fronts":"கேளுங்கள்: ஈரப்பதம் என்பது காற்றிலுள்ள நீராவியின் அளவு. ஈரமான நாள் ஏன் பிசுபிசுப்பாக இருக்கிறது, ஈரக் காற்று மேலெழும்போது ஏன் மழை பெய்கிறது?",
  "t4.fronts":"வானிலை வரைபடங்கள் உயர் (H), தாழ் (L) அழுத்தங்கள், சம அழுத்தக் கோடுகள், முனைகளைக் காட்டுகின்றன. செயற்கைக்கோள் படங்களுடன் இவற்றைக் கொண்டு வானிலையாளர்கள் சில நாள் முன்பே மழை, புயலைக் கணிக்கின்றனர்.",
  "t2.cyclone":"சூறாவளி எப்படி உருவாகிறது: வெதுவெதுப்பான கடல் நீரின் மேல் (சுமார் 27 °C அல்லது அதிகம்) ஈரக் காற்று மேலெழுந்து சுருங்கி வெப்பத்தை வெளியிடுகிறது; அழுத்தம் மேலும் குறைந்து இன்னும் அதிகக் காற்று சுழன்று உள்ளே வருகிறது. பூமியின் சுழற்சி அதை வட அரைக்கோளத்தில் இடஞ்சுழியாகச் சுழற்றுகிறது. அமைதியான கண்ணைச் சுற்றி மிக வலுவான காற்றுகள் இருக்கும்.",
  "t3.cyclone":"கேளுங்கள்: கரையைக் கடந்தபின் சூறாவளிகள் ஏன் விரைவில் வலுவிழக்கின்றன? (அவற்றுக்கு உணவான சூடான, ஈரக் கடல் காற்று கிடைப்பதில்லை.)",
  "t4.cyclone":"பாதுகாப்பு: அதிகாரப்பூர்வ எச்சரிக்கைகளைப் பின்பற்றுங்கள் (இந்தியாவில் இந்திய வானிலை ஆய்வு மையம், அமெரிக்காவில் தேசிய ஹரிகேன் மையம்), சொல்லும்போது கடற்கரையிலிருந்து விலகுங்கள், நீர், உணவு, மருந்து, கைவிளக்கு வைத்திருங்கள், ஆபத்து நீங்கும் வரை சன்னல்களிலிருந்து விலகி வீட்டுக்குள் இருங்கள். புயல் அலை வெள்ளமே பெரும்பாலும் மிகப் பெரிய ஆபத்து.",
  "t2.global":"காற்று வளையங்கள் ஏன்: நிலநடுக்கோட்டுக்கு மிக அதிக வெப்பம் கிடைக்கிறது; அங்கே காற்று மேலெழுந்து மேலே துருவங்களை நோக்கிச் சென்று 30° அருகே கீழிறங்குகிறது. பூமியின் சுழற்சி நகரும் காற்றை வளைக்கிறது: வணிகக் காற்றுகள், மேலைக் காற்றுகள், துருவக் கீழைக் காற்றுகள் உண்டாகின்றன.",
  "t3.global":"கேளுங்கள்: பாய்மரக் கப்பல்கள் ஒருகாலத்தில் வணிகக் காற்றுகளைக் கொண்டு கடல்களைக் கடந்தன. இந்தியா, ஃபுளோரிடா அருகே அவை எந்தத் திசையில் வீசுகின்றன?",
  "t4.global":"காற்றுகள் கடல் நீரோட்டங்களை இயக்குகின்றன: வளைகுடா நீரோட்டம் போன்ற வெப்ப நீரோட்டங்கள் வெப்பத்தைத் துருவங்களுக்குக் கொண்டு செல்கின்றன, குளிர் நீரோட்டங்கள் நிலநடுக்கோட்டுக்குத் திரும்புகின்றன. சேர்ந்து அவை சூரிய வெப்பத்தைப் பூமி முழுதும் பரப்புகின்றன.",
  "q1":"பலகையில்: காற்றழுத்தம் {p} kPa, காற்று {v} km/h வேகத்தில் வீசுகிறது. 1 m² மீதும் 0.01 m² உள்ளங்கை மீதும் காற்றின் தள்ளுவிசை, சுவர் மீது காற்றின் தள்ளுவிசை (q = ½ρv², ρ = 1.2 kg/m³) ஆகியவற்றைக் காண்க.",
  "q2":"ஒரு சன்னல் {a} m × {b} m, வெளிக் காற்று 101 kPa அழுத்துகிறது. அதன் மீது எவ்வளவு விசை செயல்படுகிறது? அது ஏன் உடைவதில்லை?",
  "s2c":"உள்ளே உள்ள காற்றும் அதே அழுத்தத்துடன் தள்ளுகிறது, எனவே விசைகள் சமநிலையில்","a2":"ஒவ்வொரு பக்கமும் {F} kN, சமநிலை",
  "q3":"{v} km/h காற்று சுவரில் {q} Pa தள்ளுகிறது. காற்றின் வேகம் இருமடங்காகி {v2} km/h ஆனால் என்ன ஆகும்?",
  "q4":"ஒரு புயலில் தொடர்ச்சியான காற்று வேகம் {v} km/h. இந்திய வானிலை ஆய்வு மையம் அதை எந்த வகையில் வைக்கும்?",
  "s4a":"வகைகள்: 31–49 தாழ்வு மண்டலம், 50–61 ஆழ்ந்த தாழ்வு மண்டலம், 62–88 புயல், 89–117 தீவிர, 118–166 மிகத் தீவிர, 167–221 அதி தீவிர, 222+ சூப்பர் புயல் (km/h)",
  "s4b":"{v} km/h இந்தப் பட்டையில் வருகிறது",
  "c.col":"காற்றுத் தூண்","c.baro":"அழுத்தமானி","c.palm":"உங்கள் உள்ளங்கை","c.cool":"குளிர்ந்த கடல்","c.hot":"சூடான நிலம்","c.sea":"கடல் காற்று","c.rise":"சூடான காற்று மேலெழும்","c.sink":"குளிர்ந்த காற்று இறங்கும்",
  "c.coldm":"குளிர்க் காற்றுத் திரள்","c.warmm":"சூடான காற்றுத் திரள்","c.front":"குளிர் முனை","c.rain":"சூடான காற்று உயர்ந்தது: மழை","c.coast":"கடற்கரை","c.eye":"கண்","c.q":"காற்றின் தள்ளுவிசை q = {q} Pa",
  "c.warn":"உயர் வகை = பெரிய எச்சரிக்கை","c.trade":"வணிகக் காற்றுகள்","c.west":"மேலைக் காற்றுகள்","c.polar":"துருவக் கீழைக் காற்றுகள்","c.warmc":"வெப்ப நீரோட்டம்","c.coldc":"குளிர் நீரோட்டம்","c.eq":"நிலநடுக்கோடு",
  "c.belts":"காற்றுகள் நிலநடுக்கோட்டு வெப்பத்தைப் பரப்புகின்றன"
 },
 kn:{
   "sw.intro.pressure":"ಗಾಳಿಗೆ ತೂಕವಿದೆ, ಆದ್ದರಿಂದ ಅದು ನಿಮ್ಮ ಮೇಲೆ ಸದಾ ಒತ್ತುತ್ತದೆ. ಇಲ್ಲಿ ವಾಯುಭಾರ {P} kPa (ಕಿಲೋಪ್ಯಾಸ್ಕಲ್; ಸಮುದ್ರ ಮಟ್ಟದಲ್ಲಿ 101.3 kPa ಸಾಮಾನ್ಯ).","sw.intro.breeze":"ಕಡಲತೀರದಲ್ಲಿ ನೆಲ ಮತ್ತು ಸಮುದ್ರ ಬೇರೆ ಬೇರೆಯಾಗಿ ಬಿಸಿಯಾಗುತ್ತವೆ. ಅವುಗಳ ನಡುವಿನ ಒತ್ತಡದ ವ್ಯತ್ಯಾಸ {dp} kPa, ಗಾಳಿ {v} km/h ವೇಗದಲ್ಲಿ ಬೀಸುತ್ತದೆ.","sw.intro.fronts":"ಒಂದು ತಣ್ಣನೆಯ ವಾಯುರಾಶಿ ಬೆಚ್ಚನೆಯ ವಾಯುರಾಶಿಯನ್ನು ಸಂಧಿಸುತ್ತದೆ (ವಾಯುರಾಶಿ: ಒಂದೇ ತಾಪ ಮತ್ತು ತೇವ ಇರುವ ಭಾರೀ ಗಾಳಿಯ ಭಾಗ). ಒತ್ತಡದ ವ್ಯತ್ಯಾಸ {dp} kPa; ಗಾಳಿ {v} km/h.","sw.intro.cyclone":"ಬೆಚ್ಚನೆಯ ಸಮುದ್ರದ ಮೇಲೆ ಒಂದು ಬಿರುಗಾಳಿ ಸುತ್ತುತ್ತಿದೆ. ಅದರ ಕೇಂದ್ರದಲ್ಲಿ ಒತ್ತಡ {P} kPa ಗೆ ಇಳಿದಿದೆ, ಸುತ್ತಲಿನ ಗಾಳಿಗಿಂತ {dp} kPa ಕಡಿಮೆ. ಗಾಳಿಗಳು {v} km/h ತಲುಪುತ್ತವೆ.","sw.intro.global":"ಸಮಭಾಜಕ ವೃತ್ತಕ್ಕೆ ಸೂರ್ಯನಿಂದ ಅತಿ ಹೆಚ್ಚು ಶಾಖ ಸಿಗುತ್ತದೆ. ಬಿಸಿ ಮತ್ತು ತಂಪಾದ ವಲಯಗಳ ನಡುವಿನ ಒತ್ತಡದ ವ್ಯತ್ಯಾಸ {dp} kPa, ಇದರಿಂದ {v} km/h ಸ್ಥಿರ ಮಾರುತಗಳು ಬೀಸುತ್ತವೆ.","sw.prIdea":"<b>ಒತ್ತಡ</b> = ತಳ್ಳುಬಲ ÷ ವಿಸ್ತೀರ್ಣ. ಗಾಳಿ ಎಲ್ಲ ಕಡೆಯಿಂದಲೂ ಸಮವಾಗಿ ಒತ್ತುತ್ತದೆ, ನಮ್ಮ ದೇಹವೂ ಹಿಂದಕ್ಕೆ ತಳ್ಳುತ್ತದೆ, ಆದ್ದರಿಂದ ನಾವು ಜಜ್ಜಿಹೋಗುವುದಿಲ್ಲ.","sw.windIdea":"ಬೆಚ್ಚನೆಯ ಗಾಳಿ ಮೇಲೇರಿ <b>ಕಡಿಮೆ ಒತ್ತಡ</b> ಬಿಡುತ್ತದೆ; <b>ಹೆಚ್ಚು ಒತ್ತಡದಿಂದ</b> ತಂಪಾದ ಗಾಳಿ ನುಗ್ಗಿ ಬರುತ್ತದೆ. ಆ ಚಲಿಸುವ ಗಾಳಿಯೇ <b>ಮಾರುತ</b>. ಒತ್ತಡದ ವ್ಯತ್ಯಾಸ ದೊಡ್ಡದಾದರೆ ಗಾಳಿ ಬಲವಾಗಿರುತ್ತದೆ.","sw.prPush":"ಪ್ರತಿ ಚದರ ಮೀಟರ್ ಮೇಲೆ ಗಾಳಿ {P} × 1000 = {N} N (ನ್ಯೂಟನ್) ತಳ್ಳುತ್ತದೆ, ಸುಮಾರು {kN} kN. ನಿಮ್ಮ ಅಂಗೈ (0.01 m²) ಮೇಲೆ ಅದು {palm} N, ಅದರ ಮೇಲೆ {kg} kg ಇಟ್ಟಂತೆ!","sw.calm":"ಗಾಳಿ ಇಲ್ಲದಾಗ ವಾತಾವರಣ ಶಾಂತ, ಗೋಡೆಗಳ ಮೇಲೆ ಹೆಚ್ಚುವರಿ ತಳ್ಳುಬಲ ಇಲ್ಲ.","sw.wpush":"{v} km/h = {v} ÷ 3.6 ≈ {ms} m/s. ಗೋಡೆಯ ಮೇಲೆ ಗಾಳಿಯ ತಳ್ಳುಬಲ = 0.6 (1 m³ ಗಾಳಿಯ ದ್ರವ್ಯರಾಶಿಯ ಅರ್ಧ) × {ms} × {ms} ≈ <b>{q} Pa</b> (ಪ್ಯಾಸ್ಕಲ್: ಪ್ರತಿ ಚದರ ಮೀಟರ್ ಮೇಲೆ ನ್ಯೂಟನ್).","sw.noStorm":"{v} km/h ನಲ್ಲಿ ಇದು ಬಿರುಗಾಳಿಯ ಬಲಕ್ಕಿಂತ ಕಡಿಮೆ: ಇನ್ನೂ <b>ಬಿರುಗಾಳಿ ಇಲ್ಲ</b>.","sw.storm":"{v} km/h ನಲ್ಲಿ ಭಾರತದ ಹವಾಮಾನ ಇಲಾಖೆ ಇದನ್ನು <b>{c}</b> ಎನ್ನುತ್ತದೆ.","sw.safety":"ಸುರಕ್ಷತೆ: ಅಧಿಕೃತ ಎಚ್ಚರಿಕೆಗಳನ್ನು ಪಾಲಿಸಿ, ಹೇಳಿದಾಗ ಕರಾವಳಿಯಿಂದ ದೂರ ಹೋಗಿ, ಮನೆಯೊಳಗೆ ಕಿಟಕಿಗಳಿಂದ ದೂರ ಇರಿ.","sw.breeze":"ಹಗಲು ನೆಲ ಬೇಗ ಬಿಸಿಯಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಗಾಳಿ ಸಮುದ್ರದಿಂದ ನೆಲದ ಕಡೆಗೆ ಬೀಸುತ್ತದೆ; ರಾತ್ರಿ ದಿಕ್ಕು ಬದಲಾಗುತ್ತದೆ. ಮುಂಗಾರು ಕೂಡ ಇದೇ ಕಲ್ಪನೆ, ಭಾರೀ ಗಾತ್ರದಲ್ಲಿ.","sw.fronts":"ಮುಂಚೂಣಿಯಲ್ಲಿ ಹಗುರವಾದ ಬೆಚ್ಚನೆಯ ಗಾಳಿ ಮೇಲಕ್ಕೆ ತಳ್ಳಲ್ಪಟ್ಟು, ತಣ್ಣಗಾಗಿ, ಅದರ ನೀರಾವಿ ಮೋಡ ಮತ್ತು ಮಳೆಯಾಗುತ್ತದೆ.","sw.global":"ಭೂಮಿಯ ತಿರುಗುವಿಕೆ ಚಲಿಸುವ ಗಾಳಿಯನ್ನು ಬಾಗಿಸುತ್ತದೆ, ಇದರಿಂದ ವಾಣಿಜ್ಯ ಮಾರುತಗಳು ಮತ್ತು ಪಶ್ಚಿಮ ಮಾರುತಗಳು ಉಂಟಾಗುತ್ತವೆ. ಈ ಮಾರುತಗಳು ಸಾಗರ ಪ್ರವಾಹಗಳನ್ನೂ ಮುಂದೆ ತಳ್ಳುತ್ತವೆ.","sw.baro":"ವಾಯುಭಾರಮಾಪಕ (ಒತ್ತಡ ಅಳೆಯುವ ಸಾಧನ) {hg} mm ಪಾದರಸ ತೋರಿಸುತ್ತದೆ. ಒತ್ತಡ ಇಳಿಯುತ್ತಿದ್ದರೆ ಹೆಚ್ಚಾಗಿ ಮಳೆ ಅಥವಾ ಬಿರುಗಾಳಿ ಬರಲಿದೆ ಎಂದರ್ಥ.","sw.tryP":"ಪ್ರಯತ್ನಿಸಿ: ವಾಯುಭಾರದ ಸ್ಲೈಡರ್ ಸರಿಸಿ, 1 m² ಮೇಲಿನ ತಳ್ಳುಬಲ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.","sw.tryW":"ಪ್ರಯತ್ನಿಸಿ: ಗಾಳಿಯ ವೇಗದ ಸ್ಲೈಡರ್ ಏರಿಸಿ, ಬಲಭಾಗದ ಫಲಕದಲ್ಲಿ ಬಿರುಗಾಳಿ ವರ್ಗ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.",
  "name":"ವಾಯುಭಾರ, ಮಾರುತಗಳು, ಬಿರುಗಾಳಿಗಳು, ಚಂಡಮಾರುತಗಳು",
  "fsub":"p = ವಾಯುಭಾರ (ಸಮುದ್ರ ಮಟ್ಟದಲ್ಲಿ 101.3 kPa), F = ವಿಸ್ತೀರ್ಣ A ಮೇಲಿನ ತಳ್ಳುಬಲ; ಗಾಳಿ ಅಧಿಕ ಒತ್ತಡದಿಂದ ಕಡಿಮೆ ಒತ್ತಡದ ಕಡೆಗೆ ಬೀಸುತ್ತದೆ; q = ಪ್ರತಿ ಚದರ ಮೀಟರ್ ಮೇಲೆ ಗಾಳಿಯ ತಳ್ಳುಬಲ, ρ = 1.2 kg/m³ (ಗಾಳಿ), v m/s ನಲ್ಲಿ",
  "idea":"ಗಾಳಿಗೆ ತೂಕವಿದೆ, ಆದ್ದರಿಂದ ನಮ್ಮ ಸುತ್ತಲಿನ ಎಲ್ಲದರ ಮೇಲೆ ಒತ್ತಡ ಹಾಕುತ್ತದೆ. ಒಂದು ಸ್ಥಳ ಬಿಸಿಯಾದಾಗ ಅಲ್ಲಿನ ಗಾಳಿ ಹಿಗ್ಗಿ ಮೇಲೇರುತ್ತದೆ, ಕಡಿಮೆ ಒತ್ತಡ ಉಂಟಾಗುತ್ತದೆ; ಅಧಿಕ ಒತ್ತಡದ ಪ್ರದೇಶದ ತಂಪಾದ ಗಾಳಿ ರಭಸದಿಂದ ಒಳಬರುತ್ತದೆ: ಅದೇ ಮಾರುತ. ಒತ್ತಡದ ವ್ಯತ್ಯಾಸ ದೊಡ್ಡದಾದಷ್ಟು ಗಾಳಿ ಬಲವಾಗುತ್ತದೆ; ಬೆಚ್ಚಗಿನ ಸಮುದ್ರಗಳ ಮೇಲೆ ಅದು ಚಂಡಮಾರುತವಾಗಿ ಬೆಳೆಯಬಹುದು.",
  "p.p":"ವಾಯುಭಾರ","p.dp":"ಒತ್ತಡ ವ್ಯತ್ಯಾಸ (ಅಧಿಕ − ಕಡಿಮೆ)","p.v":"ಗಾಳಿಯ ವೇಗ",
  "ex.pressure":"🥤 ನಮ್ಮ ಸುತ್ತಲಿನ ವಾಯುಭಾರ","ex.breeze":"🏖️ ಕಡಲ ಗಾಳಿ ಮತ್ತು ನೆಲದ ಗಾಳಿ","ex.fronts":"🌦️ ವಾಯುರಾಶಿಗಳು ಮತ್ತು ಮುಂಚೂಣಿಗಳು","ex.cyclone":"🌀 ಚಂಡಮಾರುತಗಳು ಮತ್ತು ಎಚ್ಚರಿಕೆಗಳು","ex.global":"🌐 ಜಾಗತಿಕ ಮಾರುತಗಳು ಮತ್ತು ಸಾಗರ ಪ್ರವಾಹಗಳು",
  "v.F1":"1 m² ಮೇಲೆ ತಳ್ಳುಬಲ","v.palm":"ಅಂಗೈ (0.01 m²) ಮೇಲೆ ತಳ್ಳುಬಲ","v.hg":"ಪಾದರಸ ವಾಯುಭಾರಮಾಪಕದ ಓದು","v.q":"ಗೋಡೆಯ ಮೇಲೆ ಗಾಳಿಯ ತಳ್ಳುಬಲ q","v.cat":"ಬಿರುಗಾಳಿ ವರ್ಗ (ಭಾರತ · ಅಮೆರಿಕ)",
  "cat.0":"ಬಿರುಗಾಳಿ ಇಲ್ಲ","cat.1":"ವಾಯುಭಾರ ಕುಸಿತ","cat.2":"ತೀವ್ರ ವಾಯುಭಾರ ಕುಸಿತ","cat.3":"ಚಂಡಮಾರುತ","cat.4":"ತೀವ್ರ ಚಂಡಮಾರುತ","cat.5":"ಅತಿ ತೀವ್ರ ಚಂಡಮಾರುತ","cat.6":"ಅತ್ಯಂತ ತೀವ್ರ ಚಂಡಮಾರುತ","cat.7":"ಮಹಾ ಚಂಡಮಾರುತ",
  "us.no":"ಬಿರುಗಾಳಿ ಮಟ್ಟಕ್ಕಿಂತ ಕಡಿಮೆ","us.ts":"ಉಷ್ಣವಲಯದ ಬಿರುಗಾಳಿ","us.h":"ಹರಿಕೇನ್ ವರ್ಗ {n}",
  "t1":"ಗಾಳಿ {p} kPa ಒತ್ತುತ್ತದೆ: ಪ್ರತಿ ಚದರ ಮೀಟರ್‌ಗೆ {F} kN, ಅಂಗೈ ಮೇಲೆ ಸುಮಾರು {kg} kg ಇಟ್ಟಷ್ಟು. {dp} kPa ವ್ಯತ್ಯಾಸ ಗಾಳಿಯನ್ನು ಅಧಿಕದಿಂದ ಕಡಿಮೆ ಒತ್ತಡದತ್ತ ತಳ್ಳುತ್ತದೆ; {v} km/h ಗಾಳಿ ಗೋಡೆಯ ಮೇಲೆ {q} Pa ತಳ್ಳುತ್ತದೆ ({c}).",
  "t2.pressure":"ನಾವು ಏಕೆ ಅಪ್ಪಚ್ಚಿಯಾಗುವುದಿಲ್ಲ: ಗಾಳಿ ಎಲ್ಲ ಕಡೆಯಿಂದ ಸಮನಾಗಿ ಒತ್ತುತ್ತದೆ, ದೇಹದ ದ್ರವಗಳು ಒಳಗಿನಿಂದ ಹೊರಕ್ಕೆ ತಳ್ಳುತ್ತವೆ. ಒಂದು ಕಡೆಯ ಗಾಳಿ ತೆಗೆದರೆ (ಸ್ಟ್ರಾ ಹೀರುವುದು, ಹೀರುಕೊಕ್ಕೆ, ತಣ್ಣಗಾಗುವ ಡಬ್ಬಿ) ಹೊರಗಿನ ಗಾಳಿ ಬಲವಾಗಿ ತಳ್ಳುತ್ತದೆ.",
  "t3.pressure":"ಕೇಳಿ: ಘಾಟಿ ರಸ್ತೆಯಲ್ಲಿ ಅಥವಾ ವಿಮಾನದಲ್ಲಿ ಮುಚ್ಚಿದ ಚಿಪ್ಸ್ ಪೊಟ್ಟಣ ಏಕೆ ಉಬ್ಬುತ್ತದೆ?",
  "t4.pressure":"ವಾಯುಭಾರಮಾಪಕ ವಾಯುಭಾರವನ್ನು ಅಳೆಯುತ್ತದೆ: ಸಮುದ್ರ ಮಟ್ಟದಲ್ಲಿ ಸುಮಾರು 760 mm ಪಾದರಸ. ಒತ್ತಡ ಇಳಿದರೆ ಸಾಮಾನ್ಯವಾಗಿ ಮೋಡ, ಮಳೆ ಅಥವಾ ಬಿರುಗಾಳಿ ಬರುತ್ತದೆ.",
  "t2.breeze":"ಏಕೆ: ಹಗಲಿನಲ್ಲಿ ನೆಲ ಸಮುದ್ರಕ್ಕಿಂತ ಬೇಗ ಬಿಸಿಯಾಗುತ್ತದೆ. ನೆಲದ ಮೇಲಿನ ಗಾಳಿ ಬಿಸಿಯಾಗಿ ಹಿಗ್ಗಿ ಮೇಲೇರುತ್ತದೆ, ಕಡಿಮೆ ಒತ್ತಡ ಉಂಟಾಗುತ್ತದೆ; ಸಮುದ್ರದ ತಂಪಾದ ಅಧಿಕ ಒತ್ತಡದ ಗಾಳಿ ಒಳಬರುತ್ತದೆ (ಕಡಲ ಗಾಳಿ). ರಾತ್ರಿ ನೆಲ ಬೇಗ ತಣ್ಣಗಾಗಿ ಗಾಳಿ ದಿಕ್ಕು ಬದಲಿಸುತ್ತದೆ (ನೆಲದ ಗಾಳಿ).",
  "t3.breeze":"ಕೇಳಿ: ಕೇರಳ, ತಮಿಳುನಾಡಿನ ಕರಾವಳಿ ಮೀನುಗಾರರು ಬೆಳಗಿನ ಜಾವ ಹೊರಟು ಮಧ್ಯಾಹ್ನದ ನಂತರ ಮರಳುತ್ತಾರೆ. ನೆಲ, ಕಡಲ ಗಾಳಿಗಳು ಅವರಿಗೆ ಹೇಗೆ ನೆರವಾಗುತ್ತವೆ?",
  "t4.breeze":"ಮುಂಗಾರು ಒಂದು ದೈತ್ಯ ಕಡಲ ಗಾಳಿ: ಬೇಸಿಗೆಯಲ್ಲಿ ದಕ್ಷಿಣ ಏಷ್ಯಾದ ಬಿಸಿ ನೆಲ ಹಿಂದೂ ಮಹಾಸಾಗರದಿಂದ ತೇವದ ಗಾಳಿಯನ್ನು ಎಳೆದು ಭಾರತದ ವಾರ್ಷಿಕ ಮಳೆಯ ಸುಮಾರು 75 % ತರುತ್ತದೆ.",
  "t2.fronts":"ಏಕೆ: ವಾಯುರಾಶಿ ಎಂದರೆ ಬಹುತೇಕ ಒಂದೇ ತಾಪ ಮತ್ತು ಆರ್ದ್ರತೆಯ ಭಾರಿ ಗಾಳಿ ಭಾಗ. ತಣ್ಣನೆಯ ರಾಶಿ ಬೆಚ್ಚಗಿನ ರಾಶಿಯನ್ನು ಸಂಧಿಸುವಲ್ಲಿ (ಮುಂಚೂಣಿ) ಹಗುರವಾದ ಬೆಚ್ಚಗಿನ ಗಾಳಿ ಮೇಲೆ ತಳ್ಳಲ್ಪಟ್ಟು ತಣ್ಣಗಾಗುತ್ತದೆ, ಅದರ ನೀರಾವಿ ಮೋಡ ಮತ್ತು ಮಳೆಯಾಗುತ್ತದೆ.",
  "t3.fronts":"ಕೇಳಿ: ಆರ್ದ್ರತೆ ಎಂದರೆ ಗಾಳಿಯಲ್ಲಿನ ನೀರಾವಿಯ ಪ್ರಮಾಣ. ತೇವದ ದಿನ ಏಕೆ ಅಂಟಂಟಾಗಿ ಅನಿಸುತ್ತದೆ, ತೇವದ ಗಾಳಿ ಮೇಲೇರಿದಾಗ ಏಕೆ ಮಳೆ ಬರುತ್ತದೆ?",
  "t4.fronts":"ಹವಾಮಾನ ನಕ್ಷೆಗಳು ಅಧಿಕ (H), ಕಡಿಮೆ (L) ಒತ್ತಡ, ಸಮಭಾರ ರೇಖೆಗಳು ಮತ್ತು ಮುಂಚೂಣಿಗಳನ್ನು ತೋರಿಸುತ್ತವೆ. ಉಪಗ್ರಹ ಚಿತ್ರಗಳೊಂದಿಗೆ ಇವನ್ನು ಬಳಸಿ ಹವಾಮಾನ ತಜ್ಞರು ಕೆಲವು ದಿನ ಮುಂಚೆಯೇ ಮಳೆ, ಬಿರುಗಾಳಿ ಮುನ್ಸೂಚಿಸುತ್ತಾರೆ.",
  "t2.cyclone":"ಚಂಡಮಾರುತ ಹೇಗೆ ಉಂಟಾಗುತ್ತದೆ: ಬೆಚ್ಚಗಿನ ಸಮುದ್ರದ ನೀರಿನ ಮೇಲೆ (ಸುಮಾರು 27 °C ಅಥವಾ ಹೆಚ್ಚು) ತೇವದ ಗಾಳಿ ಮೇಲೇರಿ ಸಾಂದ್ರೀಕರಿಸಿ ಶಾಖ ಬಿಡುಗಡೆ ಮಾಡುತ್ತದೆ; ಒತ್ತಡ ಇನ್ನಷ್ಟು ಇಳಿದು ಹೆಚ್ಚು ಗಾಳಿ ಸುರುಳಿಯಾಗಿ ಒಳಬರುತ್ತದೆ. ಭೂಮಿಯ ಭ್ರಮಣ ಅದನ್ನು ಉತ್ತರ ಗೋಳಾರ್ಧದಲ್ಲಿ ಅಪ್ರದಕ್ಷಿಣವಾಗಿ ತಿರುಗಿಸುತ್ತದೆ. ಶಾಂತವಾದ ಕಣ್ಣಿನ ಸುತ್ತ ಅತಿ ಬಲವಾದ ಗಾಳಿಗಳಿರುತ್ತವೆ.",
  "t3.cyclone":"ಕೇಳಿ: ಕರಾವಳಿ ದಾಟಿದ ನಂತರ ಚಂಡಮಾರುತಗಳು ಬೇಗ ಏಕೆ ದುರ್ಬಲವಾಗುತ್ತವೆ? (ಅವುಗಳಿಗೆ ಆಹಾರವಾದ ಬೆಚ್ಚಗಿನ, ತೇವದ ಸಮುದ್ರ ಗಾಳಿ ಸಿಗುವುದಿಲ್ಲ.)",
  "t4.cyclone":"ಸುರಕ್ಷತೆ: ಅಧಿಕೃತ ಎಚ್ಚರಿಕೆಗಳನ್ನು ಪಾಲಿಸಿ (ಭಾರತದಲ್ಲಿ ಭಾರತೀಯ ಹವಾಮಾನ ಇಲಾಖೆ, ಅಮೆರಿಕದಲ್ಲಿ ರಾಷ್ಟ್ರೀಯ ಹರಿಕೇನ್ ಕೇಂದ್ರ), ಹೇಳಿದಾಗ ಕರಾವಳಿಯಿಂದ ದೂರ ಹೋಗಿ, ನೀರು, ಆಹಾರ, ಔಷಧ, ಟಾರ್ಚ್ ಇಟ್ಟುಕೊಳ್ಳಿ, ಅಪಾಯ ತಪ್ಪುವವರೆಗೆ ಕಿಟಕಿಗಳಿಂದ ದೂರ ಮನೆಯೊಳಗೇ ಇರಿ. ಬಿರುಗಾಳಿ ಅಲೆಯ ಪ್ರವಾಹವೇ ಹೆಚ್ಚಾಗಿ ಅತಿ ದೊಡ್ಡ ಅಪಾಯ.",
  "t2.global":"ಮಾರುತ ವಲಯಗಳು ಏಕೆ: ಸಮಭಾಜಕಕ್ಕೆ ಅತಿ ಹೆಚ್ಚು ಶಾಖ ಸಿಗುತ್ತದೆ; ಅಲ್ಲಿ ಗಾಳಿ ಮೇಲೇರಿ ಮೇಲ್ಭಾಗದಲ್ಲಿ ಧ್ರುವಗಳತ್ತ ಸಾಗಿ 30° ಬಳಿ ಕೆಳಗಿಳಿಯುತ್ತದೆ. ಭೂಮಿಯ ಭ್ರಮಣ ಚಲಿಸುವ ಗಾಳಿಯನ್ನು ಬಾಗಿಸುತ್ತದೆ: ವಾಣಿಜ್ಯ ಮಾರುತಗಳು, ಪಶ್ಚಿಮ ಮಾರುತಗಳು, ಧ್ರುವ ಪೂರ್ವ ಮಾರುತಗಳು ಉಂಟಾಗುತ್ತವೆ.",
  "t3.global":"ಕೇಳಿ: ಹಾಯಿ ಹಡಗುಗಳು ಒಮ್ಮೆ ವಾಣಿಜ್ಯ ಮಾರುತಗಳ ನೆರವಿನಿಂದ ಸಾಗರ ದಾಟುತ್ತಿದ್ದವು. ಭಾರತ ಮತ್ತು ಫ್ಲೋರಿಡಾ ಬಳಿ ಅವು ಯಾವ ದಿಕ್ಕಿನಲ್ಲಿ ಬೀಸುತ್ತವೆ?",
  "t4.global":"ಮಾರುತಗಳು ಸಾಗರ ಪ್ರವಾಹಗಳನ್ನು ನಡೆಸುತ್ತವೆ: ಗಲ್ಫ್ ಸ್ಟ್ರೀಮ್‌ನಂತಹ ಬೆಚ್ಚಗಿನ ಪ್ರವಾಹಗಳು ಶಾಖವನ್ನು ಧ್ರುವಗಳತ್ತ ಒಯ್ಯುತ್ತವೆ, ತಣ್ಣನೆಯವು ಸಮಭಾಜಕದತ್ತ ಮರಳುತ್ತವೆ. ಒಟ್ಟಾಗಿ ಅವು ಸೂರ್ಯನ ಶಾಖವನ್ನು ಭೂಮಿಯಾದ್ಯಂತ ಹಂಚುತ್ತವೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: ವಾಯುಭಾರ {p} kPa, ಗಾಳಿ {v} km/h ವೇಗದಲ್ಲಿ ಬೀಸುತ್ತಿದೆ. 1 m² ಮತ್ತು 0.01 m² ಅಂಗೈ ಮೇಲೆ ಗಾಳಿಯ ತಳ್ಳುಬಲ, ಗೋಡೆಯ ಮೇಲೆ ಗಾಳಿಯ ತಳ್ಳುಬಲ (q = ½ρv², ρ = 1.2 kg/m³) ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"ಒಂದು ಕಿಟಕಿ {a} m × {b} m, ಹೊರಗಿನ ಗಾಳಿ 101 kPa ಒತ್ತುತ್ತದೆ. ಅದರ ಮೇಲೆ ಎಷ್ಟು ಬಲ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ? ಅದು ಏಕೆ ಒಡೆಯುವುದಿಲ್ಲ?",
  "s2c":"ಒಳಗಿನ ಗಾಳಿಯೂ ಅದೇ ಒತ್ತಡದಿಂದ ತಳ್ಳುತ್ತದೆ, ಆದ್ದರಿಂದ ಬಲಗಳು ಸಮತೋಲನದಲ್ಲಿವೆ","a2":"ಪ್ರತಿ ಕಡೆ {F} kN, ಸಮತೋಲನ",
  "q3":"{v} km/h ಗಾಳಿ ಗೋಡೆಯ ಮೇಲೆ {q} Pa ತಳ್ಳುತ್ತದೆ. ಗಾಳಿಯ ವೇಗ ಎರಡರಷ್ಟಾಗಿ {v2} km/h ಆದರೆ ಏನಾಗುತ್ತದೆ?",
  "q4":"ಒಂದು ಬಿರುಗಾಳಿಯಲ್ಲಿ ನಿರಂತರ ಗಾಳಿಯ ವೇಗ {v} km/h. ಭಾರತೀಯ ಹವಾಮಾನ ಇಲಾಖೆ ಅದನ್ನು ಯಾವ ವರ್ಗದಲ್ಲಿ ಇಡುತ್ತದೆ?",
  "s4a":"ವರ್ಗಗಳು: 31–49 ವಾಯುಭಾರ ಕುಸಿತ, 50–61 ತೀವ್ರ ಕುಸಿತ, 62–88 ಚಂಡಮಾರುತ, 89–117 ತೀವ್ರ, 118–166 ಅತಿ ತೀವ್ರ, 167–221 ಅತ್ಯಂತ ತೀವ್ರ, 222+ ಮಹಾ ಚಂಡಮಾರುತ (km/h)",
  "s4b":"{v} km/h ಈ ಪಟ್ಟಿಯಲ್ಲಿ ಬರುತ್ತದೆ",
  "c.col":"ಗಾಳಿಯ ಸ್ತಂಭ","c.baro":"ವಾಯುಭಾರಮಾಪಕ","c.palm":"ನಿಮ್ಮ ಅಂಗೈ","c.cool":"ತಂಪಾದ ಸಮುದ್ರ","c.hot":"ಬಿಸಿ ನೆಲ","c.sea":"ಕಡಲ ಗಾಳಿ","c.rise":"ಬೆಚ್ಚಗಿನ ಗಾಳಿ ಮೇಲೇರುತ್ತದೆ","c.sink":"ತಂಪು ಗಾಳಿ ಇಳಿಯುತ್ತದೆ",
  "c.coldm":"ತಣ್ಣನೆಯ ವಾಯುರಾಶಿ","c.warmm":"ಬೆಚ್ಚಗಿನ ವಾಯುರಾಶಿ","c.front":"ಶೀತ ಮುಂಚೂಣಿ","c.rain":"ಬೆಚ್ಚಗಿನ ಗಾಳಿ ಏರಿತು: ಮಳೆ","c.coast":"ಕರಾವಳಿ","c.eye":"ಕಣ್ಣು","c.q":"ಗಾಳಿಯ ತಳ್ಳುಬಲ q = {q} Pa",
  "c.warn":"ಮೇಲಿನ ವರ್ಗ = ದೊಡ್ಡ ಎಚ್ಚರಿಕೆ","c.trade":"ವಾಣಿಜ್ಯ ಮಾರುತಗಳು","c.west":"ಪಶ್ಚಿಮ ಮಾರುತಗಳು","c.polar":"ಧ್ರುವ ಪೂರ್ವ ಮಾರುತಗಳು","c.warmc":"ಬೆಚ್ಚಗಿನ ಪ್ರವಾಹ","c.coldc":"ತಣ್ಣನೆಯ ಪ್ರವಾಹ","c.eq":"ಸಮಭಾಜಕ",
  "c.belts":"ಮಾರುತಗಳು ಸಮಭಾಜಕದ ಶಾಖ ಹಂಚುತ್ತವೆ"
 }
},
kw:{
  en:{law:["air pressure", "atmospheric pressure", "barometer", "winds", "wind speed", "sea breeze", "land breeze", "cyclone", "hurricane", "typhoon", "storm warning", "air mass", "cold front", "warm front", "humidity", "trade winds", "westerlies", "monsoon wind"],
    ex:{pressure:["air pressure", "atmospheric pressure", "barometer", "suction", "crushed can", "straw"],breeze:["sea breeze", "land breeze", "breeze", "coast"],fronts:["air mass", "front", "humidity", "weather map"],
      cyclone:["cyclone", "hurricane", "typhoon", "storm warning", "eye of the storm", "storm surge"],global:["global wind", "wind belt", "trade wind", "westerlies", "ocean current", "gulf stream"]},
    param:{v:["wind"],p:["pressure"]},wd:["air pressure", "atmospheric pressure", "barometer", "cyclone", "hurricane", "typhoon", "air mass", "cold front", "warm front", "trade wind", "westerlies", "wind belt"]},
  es:{law:["presión atmosférica", "presión del aire", "barómetro", "viento", "brisa marina", "brisa terrestre", "ciclón", "huracán", "tifón", "masa de aire", "frente frío", "frente cálido", "humedad", "alisios"],
    ex:{pressure:["presión del aire", "presión atmosférica", "barómetro", "ventosa", "pajita"],breeze:["brisa marina", "brisa terrestre", "brisa"],fronts:["masa de aire", "frente", "humedad", "mapa del tiempo"],cyclone:["ciclón", "huracán", "tifón", "aviso de tormenta", "ojo del ciclón", "ojo del huracán"],global:["vientos globales", "alisios", "corriente marina", "corriente del golfo"]},
    wd:["presión atmosférica", "presión del aire", "barómetro", "ciclón", "huracán", "masa de aire", "frente frío", "alisios"]},
  hi:{law:["वायुदाब", "वायु दाब", "दाबमापी", "पवन पट्टी", "व्यापारिक पवन", "पवनें", "समुद्री समीर", "स्थलीय समीर", "चक्रवात", "तूफ़ान", "तूफ़ानी हवा", "समुद्री तूफान", "वायुराशि", "वाताग्र", "आर्द्रता"],
    ex:{pressure:["वायुदाब", "वायु दाब", "दाबमापी", "चूषक"],breeze:["समुद्री समीर", "स्थलीय समीर", "स्थल समीर"],fronts:["वायुराशि", "वाताग्र", "आर्द्रता"],cyclone:["चक्रवात", "तूफ़ान", "तूफ़ानी हवा", "समुद्री तूफान", "चेतावनी"],global:["व्यापारिक पवन", "पछुआ", "महासागरीय धारा"]},
    wd:["वायुदाब", "वायु दाब", "दाबमापी", "समुद्री समीर", "स्थल समीर", "चक्रवात", "वायुराशि", "वाताग्र", "व्यापारिक पवन"]},
  te:{law:["వాయు పీడన", "వాయుపీడన", "భారమితి", "పవనాలు", "సముద్ర పవన", "భూ పవన", "చక్రవాత", "తుఫాను", "వాయురాశి", "వాతాగ్ర", "గాలిలో తేమ", "సాపేక్ష తేమ", "వ్యాపార పవన"],
    ex:{pressure:["వాయు పీడన", "వాయుపీడన", "భారమితి", "చూషణ"],breeze:["సముద్ర పవన", "భూ పవన"],fronts:["వాయురాశి", "వాతాగ్ర", "గాలిలో తేమ", "సాపేక్ష తేమ"],cyclone:["చక్రవాత", "తుఫాను", "హెచ్చరిక"],global:["వ్యాపార పవన", "పశ్చిమ పవన", "సముద్ర ప్రవాహ"]},
    wd:["వాయు పీడన", "వాయుపీడన", "భారమితి", "సముద్ర పవన", "చక్రవాత", "తుఫాను", "వాయురాశి", "వాతాగ్ర"]},
  ta:{law:["காற்றழுத்த", "வளிமண்டல அழுத்த", "அழுத்தமானி", "கடல் காற்று", "நிலக் காற்று", "சூறாவளி", "புயல் காற்று", "புயலின் கண்", "புயல் உருவா", "காற்றுத் திரள்", "குளிர் முனை", "ஈரப்பத", "வணிகக் காற்று"],
    ex:{pressure:["காற்றழுத்த", "அழுத்தமானி", "உறிஞ்சு"],breeze:["கடல் காற்று", "நிலக் காற்று"],fronts:["காற்றுத் திரள்", "முனை", "ஈரப்பத"],cyclone:["சூறாவளி", "புயல் காற்று", "புயலின் கண்", "புயல் உருவா", "எச்சரிக்கை"],global:["வணிகக் காற்று", "மேலைக் காற்று", "கடல் நீரோட்ட"]},
    wd:["காற்றழுத்த", "அழுத்தமானி", "கடல் காற்று", "சூறாவளி", "புயல் காற்று", "புயலின் கண்", "புயல் உருவா", "காற்றுத் திரள்", "வணிகக் காற்று"]},
  kn:{law:["ವಾಯುಭಾರ", "ವಾಯುಭಾರಮಾಪಕ", "ವಾಣಿಜ್ಯ ಮಾರುತ", "ಮಾರುತಗಳು", "ಕಡಲ ಗಾಳಿ", "ನೆಲದ ಗಾಳಿ", "ಚಂಡಮಾರುತ", "ಬಿರುಗಾಳಿ", "ವಾಯುರಾಶಿ", "ಮುಂಚೂಣಿ", "ಆರ್ದ್ರತೆ"],
    ex:{pressure:["ವಾಯುಭಾರ", "ವಾಯುಭಾರಮಾಪಕ", "ಹೀರು"],breeze:["ಕಡಲ ಗಾಳಿ", "ನೆಲದ ಗಾಳಿ"],fronts:["ವಾಯುರಾಶಿ", "ಮುಂಚೂಣಿ", "ಆರ್ದ್ರತೆ"],cyclone:["ಚಂಡಮಾರುತ", "ಬಿರುಗಾಳಿ", "ಎಚ್ಚರಿಕೆ"],global:["ವಾಣಿಜ್ಯ ಮಾರುತ", "ಪಶ್ಚಿಮ ಮಾರುತ", "ಸಾಗರ ಪ್ರವಾಹ"]},
    wd:["ವಾಯುಭಾರ", "ವಾಯುಭಾರಮಾಪಕ", "ಕಡಲ ಗಾಳಿ", "ಚಂಡಮಾರುತ", "ವಾಯುರಾಶಿ", "ಮುಂಚೂಣಿ", "ವಾಣಿಜ್ಯ ಮಾರುತ"]}
}
});
})(window.TB);
