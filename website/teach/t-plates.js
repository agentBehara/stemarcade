// Plate Tectonics (Earth's layers and seismic waves, continental drift, seafloor spreading, plate boundaries, earthquakes and volcanoes,
// mantle convection) — STEM Arcade Teacher Board topic. One file = one topic, every string in 6 languages. Run teach-manifest.js after edits.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick}=TB;
const ID='plates', tx=TB.tr(ID);
// distance = speed × time: 1 cm a year for 1 million years = 10 km. Seismic waves in the crust: P ≈ 6 km/s, S ≈ 3.5 km/s, so the S−P delay ≈ 0.119 s per km
// (distance ≈ 8.4 km × delay). S-waves cannot pass through the liquid outer core.
const TAU=Math.PI*2, VP=6, VS=3.5;
function plateBlock(c,x,y,w,h,col){ c.fillStyle=col; c.fillRect(x,y,w,h); c.strokeStyle='rgba(0,0,0,0.25)'; c.strokeRect(x,y,w,h); }
TB.topic({
id:ID, subj:'bio', tab:'earth', ord:48.5, short:'d = v × t',
hint:[],
route:[{kw:'pt',s:12}],
formula:'d = v × t,   distance ≈ 8.4 km × (S − P delay)',
params:{ v:{l:'p.v',u:'cm',min:0.5,max:15,step:0.1}, My:{l:'p.My',u:'',min:0.1,max:300,step:0.1}, dist:{l:'p.dist',u:'km',min:10,max:2000,step:10} },
examples:[
  {id:'layers',set:{v:2.5,My:10,dist:600}},
  {id:'drift',set:{v:2.5,My:180,dist:500}},
  {id:'spreading',set:{v:3,My:20,dist:300}},
  {id:'boundaries',set:{v:5,My:50,dist:200}},
  {id:'quake',set:{v:5,My:1,dist:400}},
  {id:'convection',set:{v:4,My:100,dist:800}}
],
calc(p){ const v=clamp(+p.v||0,0,50), My=clamp(+p.My||0,0,5000), dist=clamp(+p.dist||0,0,20000);
  const D=v*My*10, tp=dist/VP, ts=dist/VS; return {v,My,dist,D,tp,ts,lag:ts-tp,age:v>0?dist/(v*10):0,hum:v*80}; },
vals(p,r,ex){ return [[tx('p.v'),fmt(r.v,1)+' cm'],[tx('p.My'),fmt(r.My,1)],[tx('v.D'),fmt(r.D,0)+' km'],[tx('v.hum'),fmt(r.hum,0)+' cm'],
  [tx('p.dist'),fmt(r.dist)+' km'],[tx('v.tp'),fmt(r.tp,1)+' s'],[tx('v.ts'),fmt(r.ts,1)+' s'],[tx('v.lag'),fmt(r.lag,1)+' s'],[tx('v.age'),fmt(r.age,1)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const S=(k,o)=>tx('sw.'+k,o), id=['layers','drift','spreading','boundaries','quake','convection'].includes(ex.id)?ex.id:'layers', out=[];
  const v={v:fmt(r.v,1),My:fmt(r.My,1),D:fmt(r.D,r.D<10?1:0),dist:fmt(r.dist),tp:fmt(r.tp,1),ts:fmt(r.ts,1),lag:fmt(r.lag,1),age:fmt(r.age,1),km:fmt(r.lag*8.4,0)};
  out.push(S('i'+id,v));
  out.push(S('d'+id));
  if(id==='quake'||id==='layers') out.push(S('waves',v));
  if(id==='spreading') out.push(r.v>0?S('age',v):S('noSpread'));
  if(id!=='quake') out.push(S(r.v<=5?'moveSlow':'moveFast',v));
  if(id==='quake') out.push(S('perSec',v));
  out.push(S(id==='quake'||id==='layers'?'tryDist':'trySpeed'));
  return out; },
talk(p,r,ex){ return [tx('t1',{v:fmt(r.v,1),My:fmt(r.My,1),D:fmt(r.D,0),dist:fmt(r.dist),tp:fmt(r.tp,1),ts:fmt(r.ts,1),lag:fmt(r.lag,1)}),tx('t2.'+ex.id),tx('t3.'+ex.id),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, fin=t>=999, T=fin?0:t, RO=[];
  if(id==='layers'){
    sky(c,W,H,'#03051a','#0b1238'); const cx=300,cy=280;
    [[230,'#8d6e63','c.crust'],[220,'#e57373','c.mantle'],[120,'#ffb74d','c.outer'],[55,'#fff176','c.inner']].forEach(([R,col])=>{ c.fillStyle=col; c.beginPath(); c.arc(cx,cy,R,0,TAU); c.fill(); });
    c.fillStyle='rgba(0,0,0,0.35)'; c.beginPath(); c.moveTo(cx,cy); c.arc(cx,cy,232,-0.35,0.35); c.closePath(); c.fill();
    label(c,tx('c.crust'),cx,cy-246,THEME.ink,12); label(c,tx('c.mantle'),cx-110,cy-120,THEME.ink,13); label(c,tx('c.outer'),cx-60,cy+80,THEME.ink,13); label(c,tx('c.inner'),cx,cy+20,THEME.ink,13);
    const qx=cx, qy=cy-230, f=fin?1:((T*0.35)%1.2); for(let k=0;k<9;k++){ const ang=Math.PI/2+(k-4)*0.32, s=k===4?1:Math.cos((k-4)*0.32); const ex2=cx+230*Math.cos(Math.PI/2+(k-4)*0.55*1.6), ey=cy+230*Math.sin(Math.PI/2+(k-4)*0.55*1.6);
      const L=clamp(f,0,1); c.strokeStyle=Math.abs(k-4)<=2?'rgba(57,208,255,0.5)':'rgba(255,95,168,0.6)'; c.lineWidth=2; c.beginPath(); c.moveTo(qx,qy); c.lineTo(qx+(ex2-qx)*L,qy+(ey-qy)*L); c.stroke(); }
    c.fillStyle='#ffeb3b'; c.beginPath(); c.arc(qx,qy,7,0,TAU); c.fill(); label(c,tx('c.quake'),qx+70,qy-12,THEME.gold,12);
    c.strokeStyle='rgba(255,255,255,0.5)'; c.setLineDash([4,5]); c.beginPath(); c.arc(cx,cy,236,Math.PI/2-0.75,Math.PI/2+0.75); c.stroke(); c.setLineDash([]); label(c,tx('c.shadow'),cx+190,cy+215,THEME.force,12);
    c.fillStyle=THEME.panel; rr(c,636,150,316,250,12); c.fill(); c.fillStyle=THEME.ink; c.font='800 13px '+CF; c.textAlign='center';
    [['c.l1'],['c.l2'],['c.l3'],['c.l4']].forEach(([k],i)=>c.fillText(tx(k),794,184+i*36,300)); c.fillStyle=THEME.vel; c.fillText(tx('c.pw'),794,340,300); c.fillStyle=THEME.force; c.fillText(tx('c.sw'),794,370,300);
    RO.push(tx('p.dist')+': '+fmt(r.dist)+' km',tx('v.lag')+': '+fmt(r.lag,1)+' s');
  } else if(id==='drift'){
    sky(c,W,H,'#1565c0','#1e88e5'); const sep=clamp(r.D/4500,0,1.6)*(fin?1:clamp((T%6)/4,0,1))*180;
    const SA=[[200,180],[250,170],[290,230],[260,330],[230,420],[200,360],[180,260]], AF=[[300,170],[380,160],[420,230],[400,320],[350,400],[320,330],[300,240]];
    const poly=(P,dx,col)=>{ c.fillStyle=col; c.beginPath(); P.forEach(([x,y],i)=>i?c.lineTo(x+dx,y):c.moveTo(x+dx,y)); c.closePath(); c.fill(); };
    poly(SA,-sep/2,'#7cb342'); poly(AF,sep/2,'#9ccc65');
    c.fillStyle='#ffeb3b'; [[270,250],[300,245]].forEach(([x,y],i)=>{ c.beginPath(); c.ellipse(x+(i?sep/2:-sep/2),y,10,5,0,0,TAU); c.fill(); }); label(c,tx('c.fossil'),285,130,THEME.gold,12);
    c.fillStyle='#8d6e63'; [[255,320],[315,318]].forEach(([x,y],i)=>{ c.fillRect(x+(i?sep/2:-sep/2)-8,y-5,16,10); }); label(c,tx('c.rocks'),285,455,THEME.ink,12);
    label(c,tx('c.sa'),180-sep/2,470,THEME.ink,12); label(c,tx('c.af'),420+sep/2,470,THEME.ink,12); arrow(c,250-sep/2,90,200-sep/2,90,THEME.force,null,4); arrow(c,330+sep/2,90,380+sep/2,90,THEME.force,null,4);
    RO.push(tx('v.D')+': '+fmt(r.D,0)+' km',tx('c.wegener'));
  } else if(id==='spreading'){
    sky(c,W,H,'#0d47a1','#1976d2'); const rx=320, sea=170, km=clamp(260/Math.max(r.dist,1),0.05,2);
    c.fillStyle='rgba(255,255,255,0.12)'; c.fillRect(0,0,640,sea);
    const band=Math.max(6,8*km*r.v*0.5*10); let n=0; for(let x=0;x<320;x+=band){ const col=n%2?'#e0e0e0':'#37474f'; c.fillStyle=col; c.fillRect(rx+x,sea,band,60); c.fillRect(rx-x-band,sea,band,60); n++; }
    c.fillStyle='#e64a19'; c.beginPath(); c.moveTo(rx-30,540); c.quadraticCurveTo(rx,320,rx,sea+60); c.quadraticCurveTo(rx,320,rx+30,540); c.fill();
    const f=fin?0.5:((T*0.3)%1); arrow(c,rx+40+f*60,sea+90,rx+120+f*60,sea+90,THEME.gold,null,4); arrow(c,rx-40-f*60,sea+90,rx-120-f*60,sea+90,THEME.gold,null,4);
    const dx=r.dist*km; c.strokeStyle='#fff'; c.lineWidth=2; c.beginPath(); c.moveTo(rx,sea-20); c.lineTo(rx+Math.min(dx,300),sea-20); c.stroke(); c.fillStyle='#ffeb3b'; c.beginPath(); c.arc(rx+Math.min(dx,300),sea+30,6,0,TAU); c.fill();
    label(c,tx('c.ridge'),rx,sea-50,THEME.ink,13); label(c,tx('c.agehere',{d:fmt(r.dist),a:fmt(r.age,1)}),clamp(rx+Math.min(dx,300),120,520),sea+110,THEME.gold,13); label(c,tx('c.stripes'),160,sea-20,THEME.ink,12);
    label(c,tx('c.young'),rx,sea+140,THEME.ink,12); label(c,tx('c.oldsea'),70,sea+140,THEME.ink,12);
    RO.push(tx('v.age')+': '+fmt(r.age,1),tx('p.v')+': '+fmt(r.v,1)+' cm');
  } else if(id==='boundaries'){
    sky(c,W,H,'#90caf9','#e3f2fd'); const f=fin?0.5:((T*0.4)%1);
    // divergent
    plateBlock(c,10,300,90,60,'#a1887f'); plateBlock(c,110,300,90,60,'#a1887f'); c.fillStyle='#e64a19'; c.fillRect(100,300,10,120); arrow(c,80,280,40,280,THEME.force,null,3); arrow(c,130,280,170,280,THEME.force,null,3); label(c,tx('c.div'),105,240,THEME.ink,12); label(c,tx('c.divx'),105,450,THEME.muted,11);
    // convergent
    c.fillStyle='#795548'; c.beginPath(); c.moveTo(220,300); c.lineTo(330,300); c.lineTo(345,200+(1-f)*30); c.lineTo(360,300); c.lineTo(420,300); c.lineTo(420,360); c.lineTo(220,360); c.fill();
    c.fillStyle='#5d4037'; c.beginPath(); c.moveTo(220,320); c.lineTo(330,320); c.lineTo(400,420); c.lineTo(380,430); c.lineTo(320,340); c.lineTo(220,340); c.fill(); arrow(c,240,285,300,285,THEME.force,null,3); arrow(c,410,285,370,285,THEME.force,null,3);
    label(c,tx('c.conv'),320,170,THEME.ink,12); label(c,tx('c.convx'),320,450,THEME.muted,11);
    // transform
    const off=(fin?20:f*40); plateBlock(c,450,300,80,60,'#a1887f'); plateBlock(c,540,300-off*0.5,80,60,'#8d6e63'); c.strokeStyle='#d32f2f'; c.lineWidth=3; c.beginPath(); c.moveTo(535,280); c.lineTo(535,380); c.stroke();
    arrow(c,490,390,490,420,THEME.force,null,3); arrow(c,580,420,580,390,THEME.force,null,3); label(c,tx('c.trans'),535,240,THEME.ink,12); label(c,tx('c.transx'),535,450,THEME.muted,11);
    RO.push(tx('v.D')+': '+fmt(r.D,0)+' km',tx('c.himal'));
  } else if(id==='quake'){
    sky(c,W,H,'#b3e5fc','#e1f5fe'); c.fillStyle='#8d6e63'; c.fillRect(0,300,W,240); c.fillStyle='#6d4c41'; c.fillRect(0,300,W,8);
    const ex0=120, ey=420, stn=clamp(120+r.dist*0.25,200,600); c.fillStyle='#ffeb3b'; c.beginPath(); c.arc(ex0,ey,8,0,TAU); c.fill(); label(c,tx('c.focus'),ex0,ey+26,THEME.ink,12); label(c,tx('c.epi'),ex0,280,THEME.ink,12);
    const f=fin?1:((T*0.3)%1.3); [[VP,THEME.vel],[VS,THEME.force]].forEach(([vv,col])=>{ const R=f*(stn-ex0)*vv/VP*1.2; if(R>2){ c.strokeStyle=col; c.lineWidth=2.5; c.beginPath(); c.arc(ex0,ey,R,Math.PI*1.1,Math.PI*1.95); c.stroke(); } });
    c.fillStyle='#455a64'; c.fillRect(stn-12,280,24,20); label(c,tx('c.station'),stn,262,THEME.ink,12);
    // seismogram
    c.fillStyle=THEME.panel; rr(c,636,150,316,200,12); c.fill(); const g0=660, gw=270, gy=260, Ts=r.ts*1.3, X=s=>g0+s/Ts*gw; c.strokeStyle=THEME.ink; c.lineWidth=1.5; c.beginPath();
    for(let s=0;s<=Ts;s+=Ts/240){ const a=s<r.tp?0:s<r.ts?10*Math.exp(-(s-r.tp)/(r.lag+1)*2):34*Math.exp(-(s-r.ts)/(Ts*0.15)); c.lineTo(X(s),gy+a*Math.sin(s*37/Ts*20)); } c.stroke();
    c.fillStyle=THEME.vel; c.fillRect(X(r.tp)-1,190,2,140); c.fillStyle=THEME.force; c.fillRect(X(r.ts)-1,190,2,140); label(c,'P',X(r.tp),180,THEME.vel,13); label(c,'S',X(r.ts),180,THEME.force,13);
    c.fillStyle=THEME.ink; c.font='800 13px '+CF; c.textAlign='center'; c.fillText(tx('c.lag',{l:fmt(r.lag,1)}),794,342,300);
    RO.push(tx('p.dist')+': '+fmt(r.dist)+' km');
  } else { // convection
    sky(c,W,H,'#3e2723','#bf360c'); c.fillStyle='#8d6e63'; c.fillRect(0,80,W,40); c.fillStyle='#ffb74d'; c.fillRect(0,470,W,70); label(c,tx('c.core2'),320,505,THEME.ink,13);
    for(let cell=0;cell<2;cell++){ const cx=170+cell*300, rot=(cell?-1:1)*(fin?0.6:T*0.5); for(let i=0;i<16;i++){ const a=rot+i*TAU/16; c.fillStyle='rgba(255,224,178,0.85)'; c.beginPath(); c.arc(cx+120*Math.cos(a),300+150*Math.sin(a),5,0,TAU); c.fill(); }
      c.strokeStyle='rgba(255,224,178,0.4)'; c.lineWidth=2; c.beginPath(); c.ellipse(cx,300,120,150,0,0,TAU); c.stroke(); }
    arrow(c,300,100,200,100,THEME.gold,null,4); arrow(c,340,100,440,100,THEME.gold,null,4); label(c,tx('c.ridge'),320,60,THEME.ink,12); label(c,tx('c.hot'),320,300,THEME.ink,12); label(c,tx('c.cool'),40,300,THEME.ink,12);
    RO.push(tx('p.v')+': '+fmt(r.v,1)+' cm',tx('v.D')+': '+fmt(r.D,0)+' km');
  }
  readout(c,RO.length?RO:[tx('v.D')+': '+fmt(r.D,0)+' km'],640,12);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{v:fmt(r.v,1),My:fmt(r.My,1),dist:fmt(r.dist)}),steps:[tx('s1a',{v:fmt(r.v,1),My:fmt(r.My,1),D:fmt(r.D,0)}),`t(P) = ${fmt(r.dist)} ÷ 6 = ${fmt(r.tp,1)} s;  t(S) = ${fmt(r.dist)} ÷ 3.5 = ${fmt(r.ts,1)} s`,
    `${fmt(r.ts,1)} − ${fmt(r.tp,1)} = ${fmt(r.lag,1)} s`],ans:tx('a1',{D:fmt(r.D,0),lag:fmt(r.lag,1)})};
  const n2=pick([1,10,80,1000]); const q2={q:tx('q2',{n:n2}),steps:[`2.5 cm × ${n2} = ${fmt(2.5*n2)} cm`,`${fmt(2.5*n2)} cm = ${fmt(0.025*n2,2)} m`],ans:fmt(0.025*n2,2)+' m'};
  const L=pick([10,30,60,100]); const q3={q:tx('q3',{L}),steps:[tx('s3a'),`d ≈ 8.4 × ${L} = ${fmt(8.4*L)} km`],ans:'≈ '+fmt(8.4*L)+' km'};
  const x4=pick([300,600,1200]), v4=pick([2,3,5]); const q4={q:tx('q4',{x:x4,v:v4}),steps:[tx('s4a',{v:v4,k:v4*10}),`${x4} ÷ ${v4*10} = ${fmt(x4/(v4*10),1)}`],ans:tx('a4',{a:fmt(x4/(v4*10),1)})};
  return [cur,q2,q3,q4];
},
// "2.5 cm a year" → speed; "180 million years" → time; "600 km" → distance to the earthquake (or from the ridge)
parse(q,nums,setP,x){ const raw=(x.raw||'').toLowerCase();
  nums.forEach(n=>{ if(n.kind==='used') return; const m=raw.slice(n.at).match(/^-?\d+(?:\.\d+)?/), a=raw.slice(n.at+(m?m[0].length:0)).trim();
    if(/^(cm|सेमी|సెం|செ\.மீ|செமீ|ಸೆಂ)/.test(a)){ setP('v',n.v); n.kind='used'; return; }
    if(/^(km|किमी|కి\.మీ|கி\.மீ|ಕಿ\.ಮೀ)/.test(a)){ setP('dist',n.v); n.kind='used'; return; }
    if(/^(million|millones|मिलियन|दस लाख|మిలియన్|மில்லியன்|ಮಿಲಿಯನ್)/.test(a)){ setP('My',n.v); n.kind='used'; } }); },
tests:[
  ["en","earth's layers and seismic waves: an earthquake 600 km away","layers",{"dist":600}],
  ["en","continental drift: pangaea split, plates move 2.5 cm a year for 180 million years","drift",{"v":2.5,"My":180}],
  ["en","seafloor spreading at a mid-ocean ridge, 3 cm a year, rock 300 km from the ridge","spreading",{"v":3,"dist":300}],
  ["en","plate boundaries: divergent, convergent and transform; himalaya","boundaries",{}],
  ["en","earthquake epicentre: seismograph 400 km from the quake","quake",{"dist":400}],
  ["en","mantle convection moves tectonic plates","convection",{}],
  ["es","deriva continental: Pangea, 2 cm al año durante 200 millones de años","drift",{"v":2,"My":200}],
  ["hi","भूकंप का अधिकेंद्र, भूकंपमापी 300 km दूर","quake",{"dist":300}],
  ["te","భూమి పొరలు: భూపటలం, ప్రావారం, కేంద్రకం, భూకంప తరంగాలు","layers",{}],
  ["ta","தட்டு எல்லைகள்: இமயமலை உருவாக்கம்","boundaries",{}],
  ["kn","ಸಮುದ್ರತಳ ಹರಡುವಿಕೆ: ವರ್ಷಕ್ಕೆ 4 cm","spreading",{"v":4}]
],
i18n:{
 en:{
  "sw.moveSlow":"Moving {v} cm a year (about as fast as fingernails grow) for {My} million years: {v} × {My} × 10 ≈ <b>{D} km</b> (1 cm a year for 1 million years makes 10 km).","sw.moveFast":"Moving {v} cm a year (faster than fingernails grow) for {My} million years: {v} × {My} × 10 ≈ <b>{D} km</b> (1 cm a year for 1 million years makes 10 km).","sw.waves":"P-waves go about 6 km/s: {dist} ÷ 6 ≈ {tp} s. S-waves go about 3.5 km/s: {dist} ÷ 3.5 ≈ {ts} s. The S-wave comes <b>{lag} s later</b>.","sw.ilayers":"An earthquake {dist} km away sends shaking waves through Earth. Scientists use them to see inside, like an X-ray.","sw.idrift":"South America and Africa fit together like puzzle pieces. Their plates move apart {v} cm a year (cm: centimetres).","sw.ispreading":"Under the ocean, a ridge (an underwater mountain chain) makes new sea floor. The plates spread {v} cm a year; we look {dist} km from the ridge.","sw.iboundaries":"Two plates push into each other at {v} cm a year, for {My} million years.","sw.iquake":"An earthquake strikes {dist} km from a recording station (a seismograph). Where was it?","sw.iconvection":"Deep inside Earth, hot rock rises very slowly and cooler rock sinks, carrying plates along at {v} cm a year.","sw.dlayers":"Earth has <b>layers</b>: a thin rocky crust, a hot mantle that flows very slowly, a liquid outer core and a solid inner core. S-waves cannot pass through liquid.","sw.ddrift":"Earth's outer shell is broken into <b>plates</b> that move. Long ago all continents were joined as one supercontinent, <b>Pangaea</b>; the same fossils on both sides show it.","sw.dspreading":"At the ridge, magma (melted rock) rises, cools into new crust and pushes the plates apart: <b>seafloor spreading</b>. Rock gets older the farther it is from the ridge.","sw.dboundaries":"Where plates meet they can pull apart, slide past, or <b>crash together</b>. A crash folds the rock up into mountains, like the Himalaya.","sw.dquake":"Rock snaps and sends two kinds of waves. Fast <b>P-waves</b> arrive first, slower <b>S-waves</b> later. The gap between them tells the distance.","sw.dconvection":"This slow stirring is <b>convection</b>, like soup heating in a pot: hot stuff rises, cool stuff sinks, in big loops.","sw.age":"Age of the floor here = {dist} km ÷ ({v} × 10 km per million years) ≈ <b>{age} million years</b>.","sw.noSpread":"With no spreading, no new floor is made.","sw.perSec":"So every second of delay means about 8.4 km of distance: {lag} × 8.4 ≈ {km} km. Three stations together find the exact spot.","sw.tryDist":"Try it: move the distance slider and watch the S − P delay grow.","sw.trySpeed":"Try it: move the speed or time slider and watch the distance moved change.",
  "name":"Plate Tectonics: Earth's Layers, Drifting Continents, Earthquakes & Volcanoes",
  "fsub":"d = distance a plate moves, v = speed (cm per year), t = time (1 cm a year for 1 million years = 10 km); P-waves ≈ 6 km/s and S-waves ≈ 3.5 km/s in the crust",
  "idea":"Earth has layers: a thin rocky crust, a hot solid mantle that flows very slowly, a liquid outer core and a solid inner core. The crust and top of the mantle are broken into plates that move a few centimetres a year, carried by slow convection in the mantle. Where plates meet, mountains rise, oceans open, and earthquakes and volcanoes happen.",
  "p.v":"plate speed per year","p.My":"time (millions of years)","p.dist":"distance (to quake or ridge)",
  "ex.layers":"🌍 Earth's layers & seismic waves","ex.drift":"🧩 Continental drift: the evidence","ex.spreading":"🌊 Seafloor spreading & rock ages","ex.boundaries":"⛰️ Plate boundaries & mountains","ex.quake":"🌐 Earthquakes: finding the epicentre","ex.convection":"🔥 Mantle convection moves plates",
  "v.D":"distance moved","v.hum":"moved in an 80-year life","v.tp":"P-wave arrives after","v.ts":"S-wave arrives after","v.lag":"S − P delay","v.age":"seafloor age there (million years)",
  "t1":"Moving {v} cm a year (about as fast as fingernails grow) for {My} million years carries a plate {D} km. An earthquake {dist} km away sends P-waves that arrive in {tp} s and S-waves in {ts} s, {lag} s later.",
  "t2.layers":"How we know the inside: seismic waves bend and change speed in different layers. S-waves cannot travel through liquid, so they vanish on the far side of Earth (the shadow zone): the outer core must be liquid.",
  "t3.layers":"Ask: if Earth were an apple, how thick would the crust be compared with the skin? (Even thinner: about 35 km out of 6371 km.)",
  "t4.layers":"Crust: 5–70 km; mantle: down to 2900 km; outer core (liquid iron and nickel): to 5150 km; inner core (solid): to 6371 km, about as hot as the Sun's surface.",
  "t2.drift":"Wegener's evidence (1912): coastlines of South America and Africa fit like puzzle pieces; the same fossils (Mesosaurus, Glossopteris) and the same rock layers appear on continents now separated by oceans; ancient glacier scratches are found in today's tropics, including India.",
  "t3.drift":"Ask: Glossopteris fossils are found in India, Africa, South America, Australia and Antarctica. Could its seeds have crossed thousands of km of ocean? What explains it better?",
  "t4.drift":"About 200 million years ago all continents formed one supercontinent, Pangaea. India broke away from Gondwana and moved north to collide with Asia about 50 million years ago.",
  "t2.spreading":"How the ocean floor grows: at mid-ocean ridges magma rises, cools into new crust and pushes the plates apart. As it cools, the rock records Earth's magnetic field, which flips now and then, leaving matching stripes on both sides of the ridge.",
  "t3.spreading":"Ask: why is the oldest ocean floor only about 180 million years old, when continents have rocks 4 billion years old? (Old ocean crust sinks back into the mantle at trenches.)",
  "t4.spreading":"Rock ages measured by drilling increase steadily away from the ridge, on both sides: strong evidence for plate tectonics. Iceland sits on the Mid-Atlantic Ridge.",
  "t2.boundaries":"Plates meet in three ways: pulling apart (divergent: rift valleys, ridges), pushing together (convergent: trenches, volcanoes, fold mountains such as the Himalaya) and sliding past (transform: the San Andreas Fault).",
  "t3.boundaries":"Ask: the Himalaya still rise by a few millimetres a year. Which two plates are colliding, and why are there fossils of sea creatures near the top of Everest?",
  "t4.boundaries":"The East African Rift is a continent splitting apart; the Mariana Trench (11 km deep) is where one plate dives under another.",
  "t2.quake":"Why earthquakes happen: stress builds up where plates lock together, then the rock suddenly slips. Waves spread from the focus; the point on the surface above it is the epicentre. P-waves arrive first, S-waves later; the delay tells the distance.",
  "t3.quake":"Ask: three stations each know their distance to a quake. How can you use circles on a map to find the epicentre? (Triangulation.)",
  "t4.quake":"Most earthquakes and volcanoes lie along plate edges, such as the Pacific Ring of Fire and the Himalayan belt. India's high-risk zones include the Himalaya and the northeast; in the USA, California and Alaska.",
  "t2.convection":"What moves the plates: heat from Earth's interior makes the hot mantle rock rise very slowly and cooler rock sink, like water in a heated pot, but over millions of years. Plates also pull themselves down at trenches.",
  "t3.convection":"Ask: the mantle is solid rock, yet it flows. Think of a glacier or of thick honey: how can something solid move over very long times?",
  "t4.convection":"The same inner heat powers volcanoes and hot springs and keeps the outer core liquid, which makes Earth's magnetic field.",
  "q1":"On the board: plates move {v} cm a year for {My} million years, and an earthquake happens {dist} km from a station. How far do the plates move, and how long after the P-wave does the S-wave arrive?",
  "s1a":"d = {v} cm × {My} million years = {D} km","a1":"{D} km; S − P delay = {lag} s",
  "q2":"The Atlantic Ocean widens about 2.5 cm a year. How much wider is it after {n} years?",
  "q3":"A seismograph shows that the S-wave arrived {L} s after the P-wave. About how far away was the earthquake?",
  "s3a":"distance ≈ 8.4 km × delay (P ≈ 6 km/s, S ≈ 3.5 km/s)",
  "q4":"A rock sample lies {x} km from a mid-ocean ridge where each plate moves away at {v} cm a year. How old is the rock?",
  "s4a":"{v} cm a year = {k} km per million years","a4":"about {a} million years",
  "c.crust":"crust","c.mantle":"mantle","c.outer":"outer core (liquid)","c.inner":"inner core (solid)","c.quake":"earthquake","c.shadow":"S-wave shadow zone",
  "c.l1":"crust 5–70 km","c.l2":"mantle to 2900 km","c.l3":"outer core to 5150 km","c.l4":"inner core to 6371 km","c.pw":"P-waves: through solid and liquid","c.sw":"S-waves: solid only",
  "c.fossil":"same fossils on both sides","c.rocks":"matching rock layers","c.sa":"South America","c.af":"Africa","c.wegener":"Pangaea → today",
  "c.ridge":"mid-ocean ridge","c.agehere":"{d} km: {a} million years old","c.stripes":"magnetic stripes","c.young":"youngest","c.oldsea":"older",
  "c.div":"divergent","c.divx":"rift, ridge","c.conv":"convergent","c.convx":"trench, mountains","c.trans":"transform","c.transx":"fault, quakes","c.himal":"Himalaya: India meets Asia",
  "c.focus":"focus","c.epi":"epicentre","c.station":"seismograph","c.lag":"S − P = {l} s","c.core2":"hot core","c.hot":"hot rock rises","c.cool":"cool rock sinks"
 },
 es:{
  "sw.moveSlow":"Moverse {v} cm al año (más o menos lo que crecen las uñas) durante {My} millones de años: {v} × {My} × 10 ≈ <b>{D} km</b> (1 cm al año durante 1 millón de años son 10 km).","sw.moveFast":"Moverse {v} cm al año (más rápido de lo que crecen las uñas) durante {My} millones de años: {v} × {My} × 10 ≈ <b>{D} km</b> (1 cm al año durante 1 millón de años son 10 km).","sw.waves":"Las ondas P van a unos 6 km/s: {dist} ÷ 6 ≈ {tp} s. Las ondas S van a unos 3.5 km/s: {dist} ÷ 3.5 ≈ {ts} s. La onda S llega <b>{lag} s más tarde</b>.","sw.ilayers":"Un terremoto a {dist} km envía ondas que sacuden la Tierra por dentro. Los científicos las usan para ver el interior, como una radiografía.","sw.idrift":"Sudamérica y África encajan como piezas de un rompecabezas. Sus placas se separan {v} cm al año (cm: centímetros).","sw.ispreading":"Bajo el océano, una dorsal (una cadena de montañas submarina) crea fondo marino nuevo. Las placas se separan {v} cm al año; miramos a {dist} km de la dorsal.","sw.iboundaries":"Dos placas empujan una contra otra a {v} cm al año, durante {My} millones de años.","sw.iquake":"Un terremoto ocurre a {dist} km de una estación que lo registra (un sismógrafo). ¿Dónde fue?","sw.iconvection":"En lo profundo de la Tierra, la roca caliente sube muy despacio y la más fría baja, y arrastra las placas a {v} cm al año.","sw.dlayers":"La Tierra tiene <b>capas</b>: una corteza rocosa delgada, un manto caliente que fluye muy despacio, un núcleo externo líquido y un núcleo interno sólido. Las ondas S no pueden atravesar líquidos.","sw.ddrift":"La capa exterior de la Tierra está rota en <b>placas</b> que se mueven. Hace mucho, todos los continentes estaban unidos en un supercontinente, <b>Pangea</b>; lo muestran los mismos fósiles a ambos lados.","sw.dspreading":"En la dorsal sube magma (roca fundida), se enfría como corteza nueva y separa las placas: la <b>expansión del fondo oceánico</b>. La roca es más vieja cuanto más lejos está de la dorsal.","sw.dboundaries":"Donde las placas se encuentran, pueden separarse, deslizarse una junto a otra o <b>chocar</b>. Un choque pliega la roca hacia arriba en montañas, como el Himalaya.","sw.dquake":"La roca se rompe de golpe y envía dos tipos de ondas. Las <b>ondas P</b>, rápidas, llegan primero; las <b>ondas S</b>, más lentas, después. La diferencia entre ellas indica la distancia.","sw.dconvection":"Este removido lento es la <b>convección</b>, como la sopa que se calienta en una olla: lo caliente sube, lo frío baja, en grandes vueltas.","sw.age":"Edad del fondo aquí = {dist} km ÷ ({v} × 10 km por millón de años) ≈ <b>{age} millones de años</b>.","sw.noSpread":"Sin expansión, no se crea fondo nuevo.","sw.perSec":"Así que cada segundo de retraso son unos 8.4 km de distancia: {lag} × 8.4 ≈ {km} km. Tres estaciones juntas encuentran el lugar exacto.","sw.tryDist":"Pruébalo: mueve el control de la distancia y mira cómo crece el retraso S − P.","sw.trySpeed":"Pruébalo: mueve el control de la velocidad o del tiempo y mira cómo cambia la distancia recorrida.",
  "name":"Tectónica de placas: capas de la Tierra, deriva continental, terremotos y volcanes",
  "fsub":"d = distancia que se mueve una placa, v = velocidad (cm por año), t = tiempo (1 cm al año durante 1 millón de años = 10 km); ondas P ≈ 6 km/s y ondas S ≈ 3,5 km/s en la corteza",
  "idea":"La Tierra tiene capas: una corteza rocosa delgada, un manto caliente y sólido que fluye muy despacio, un núcleo externo líquido y un núcleo interno sólido. La corteza y la parte alta del manto están rotas en placas que se mueven unos centímetros al año, llevadas por la lenta convección del manto. Donde se encuentran, se levantan montañas, se abren océanos y hay terremotos y volcanes.",
  "p.v":"velocidad de la placa por año","p.My":"tiempo (millones de años)","p.dist":"distancia (al sismo o a la dorsal)",
  "ex.layers":"🌍 Capas de la Tierra y ondas sísmicas","ex.drift":"🧩 Deriva continental: las pruebas","ex.spreading":"🌊 Expansión del fondo oceánico y edad de las rocas","ex.boundaries":"⛰️ Límites de placas y montañas","ex.quake":"🌐 Terremotos: hallar el epicentro","ex.convection":"🔥 La convección del manto mueve las placas",
  "v.D":"distancia recorrida","v.hum":"recorrido en una vida de 80 años","v.tp":"la onda P llega a los","v.ts":"la onda S llega a los","v.lag":"retraso S − P","v.age":"edad del fondo marino allí (millones de años)",
  "t1":"Moverse {v} cm al año (como crecen las uñas) durante {My} millones de años lleva una placa {D} km. Un terremoto a {dist} km envía ondas P que llegan en {tp} s y ondas S en {ts} s, {lag} s después.",
  "t2.layers":"Cómo conocemos el interior: las ondas sísmicas se desvían y cambian de velocidad en cada capa. Las ondas S no atraviesan líquidos, así que desaparecen al otro lado de la Tierra (zona de sombra): el núcleo externo debe ser líquido.",
  "t3.layers":"Pregunta: si la Tierra fuera una manzana, ¿qué grosor tendría la corteza comparada con la piel? (Aún más fina: unos 35 km de 6371 km.)",
  "t4.layers":"Corteza: 5–70 km; manto: hasta 2900 km; núcleo externo (hierro y níquel líquidos): hasta 5150 km; núcleo interno (sólido): hasta 6371 km, casi tan caliente como la superficie del Sol.",
  "t2.drift":"Las pruebas de Wegener (1912): las costas de Sudamérica y África encajan como un puzle; los mismos fósiles (Mesosaurus, Glossopteris) y las mismas capas de roca aparecen en continentes hoy separados por océanos; hay marcas de glaciares antiguos en los trópicos actuales, también en la India.",
  "t3.drift":"Pregunta: hay fósiles de Glossopteris en la India, África, Sudamérica, Australia y la Antártida. ¿Pudieron sus semillas cruzar miles de km de océano? ¿Qué lo explica mejor?",
  "t4.drift":"Hace unos 200 millones de años todos los continentes formaban un supercontinente, Pangea. La India se separó de Gondwana y avanzó hacia el norte hasta chocar con Asia hace unos 50 millones de años.",
  "t2.spreading":"Cómo crece el fondo oceánico: en las dorsales sube magma, se enfría como corteza nueva y separa las placas. Al enfriarse, la roca registra el campo magnético de la Tierra, que se invierte de vez en cuando, y deja bandas iguales a ambos lados de la dorsal.",
  "t3.spreading":"Pregunta: ¿por qué el fondo oceánico más antiguo tiene solo unos 180 millones de años, si los continentes tienen rocas de 4000 millones? (La corteza oceánica vieja se hunde en el manto en las fosas.)",
  "t4.spreading":"La edad de las rocas medida con perforaciones aumenta de forma regular al alejarse de la dorsal, a ambos lados: una prueba fuerte de la tectónica de placas. Islandia está sobre la dorsal mesoatlántica.",
  "t2.boundaries":"Las placas se encuentran de tres formas: separándose (divergente: valles de rift, dorsales), chocando (convergente: fosas, volcanes, cordilleras de plegamiento como el Himalaya) y deslizándose de lado (transformante: la falla de San Andrés).",
  "t3.boundaries":"Pregunta: el Himalaya aún sube unos milímetros al año. ¿Qué dos placas chocan y por qué hay fósiles marinos cerca de la cima del Everest?",
  "t4.boundaries":"El Rift de África Oriental es un continente que se parte; la fosa de las Marianas (11 km) es donde una placa se hunde bajo otra.",
  "t2.quake":"Por qué hay terremotos: la tensión se acumula donde las placas se traban y de pronto la roca se desliza. Las ondas salen del foco; el punto de la superficie encima es el epicentro. Las ondas P llegan primero y las S después; el retraso da la distancia.",
  "t3.quake":"Pregunta: tres estaciones conocen su distancia a un terremoto. ¿Cómo hallas el epicentro con círculos en un mapa? (Triangulación.)",
  "t4.quake":"Casi todos los terremotos y volcanes están en los bordes de placas, como el Cinturón de Fuego del Pacífico y la franja del Himalaya. En la India las zonas de mayor riesgo incluyen el Himalaya y el noreste; en EE. UU., California y Alaska.",
  "t2.convection":"Qué mueve las placas: el calor interno hace que la roca caliente del manto suba muy despacio y la más fría baje, como el agua en una olla al fuego, pero durante millones de años. Las placas también tiran de sí mismas al hundirse en las fosas.",
  "t3.convection":"Pregunta: el manto es roca sólida y aun así fluye. Piensa en un glaciar o en miel espesa: ¿cómo puede moverse algo sólido en tiempos muy largos?",
  "t4.convection":"El mismo calor interno alimenta volcanes y aguas termales y mantiene líquido el núcleo externo, que produce el campo magnético de la Tierra.",
  "q1":"En la pizarra: las placas se mueven {v} cm al año durante {My} millones de años y un terremoto ocurre a {dist} km de una estación. ¿Cuánto se mueven las placas y cuánto después de la onda P llega la S?",
  "s1a":"d = {v} cm × {My} millones de años = {D} km","a1":"{D} km; retraso S − P = {lag} s",
  "q2":"El océano Atlántico se ensancha unos 2,5 cm al año. ¿Cuánto más ancho es tras {n} años?",
  "q3":"Un sismógrafo muestra que la onda S llegó {L} s después de la P. ¿A qué distancia aproximada fue el terremoto?",
  "s3a":"distancia ≈ 8,4 km × retraso (P ≈ 6 km/s, S ≈ 3,5 km/s)",
  "q4":"Una muestra de roca está a {x} km de una dorsal donde cada placa se aleja {v} cm al año. ¿Qué edad tiene la roca?",
  "s4a":"{v} cm al año = {k} km por millón de años","a4":"unos {a} millones de años",
  "c.crust":"corteza","c.mantle":"manto","c.outer":"núcleo externo (líquido)","c.inner":"núcleo interno (sólido)","c.quake":"terremoto","c.shadow":"zona de sombra de las ondas S",
  "c.l1":"corteza 5–70 km","c.l2":"manto hasta 2900 km","c.l3":"núcleo externo hasta 5150 km","c.l4":"núcleo interno hasta 6371 km","c.pw":"ondas P: sólidos y líquidos","c.sw":"ondas S: solo sólidos",
  "c.fossil":"mismos fósiles a ambos lados","c.rocks":"capas de roca que coinciden","c.sa":"Sudamérica","c.af":"África","c.wegener":"Pangea → hoy",
  "c.ridge":"dorsal oceánica","c.agehere":"{d} km: {a} millones de años","c.stripes":"bandas magnéticas","c.young":"lo más joven","c.oldsea":"más antiguo",
  "c.div":"divergente","c.divx":"rift, dorsal","c.conv":"convergente","c.convx":"fosa, montañas","c.trans":"transformante","c.transx":"falla, sismos","c.himal":"Himalaya: la India choca con Asia",
  "c.focus":"foco","c.epi":"epicentro","c.station":"sismógrafo","c.lag":"S − P = {l} s","c.core2":"núcleo caliente","c.hot":"la roca caliente sube","c.cool":"la roca fría baja"
 },
 hi:{
  "sw.moveSlow":"{My} दस लाख वर्षों तक हर वर्ष {v} cm खिसकना (लगभग उतना तेज़ जितने नाखून बढ़ते हैं): {v} × {My} × 10 ≈ <b>{D} km</b> (हर वर्ष 1 cm, दस लाख वर्षों तक, यानी 10 km)।","sw.moveFast":"{My} दस लाख वर्षों तक हर वर्ष {v} cm खिसकना (नाखून बढ़ने से भी तेज़): {v} × {My} × 10 ≈ <b>{D} km</b> (हर वर्ष 1 cm, दस लाख वर्षों तक, यानी 10 km)।","sw.waves":"P-तरंगें लगभग 6 km/s से चलती हैं: {dist} ÷ 6 ≈ {tp} s। S-तरंगें लगभग 3.5 km/s से: {dist} ÷ 3.5 ≈ {ts} s। S-तरंग <b>{lag} s बाद</b> आती है।","sw.ilayers":"{dist} km दूर का एक भूकंप पृथ्वी के भीतर से हिलाने वाली तरंगें भेजता है। वैज्ञानिक इनसे भीतर देखते हैं, जैसे एक्स-रे से।","sw.idrift":"दक्षिण अमेरिका और अफ़्रीका पहेली के टुकड़ों की तरह आपस में बैठते हैं। उनकी प्लेटें हर वर्ष {v} cm दूर हटती हैं (cm: सेंटीमीटर)।","sw.ispreading":"समुद्र के नीचे एक कटक (पानी के नीचे की पर्वत-शृंखला) नया समुद्र तल बनाता है। प्लेटें हर वर्ष {v} cm फैलती हैं; हम कटक से {dist} km दूर देखते हैं।","sw.iboundaries":"दो प्लेटें {My} दस लाख वर्षों तक हर वर्ष {v} cm की दर से एक-दूसरे को धकेलती हैं।","sw.iquake":"एक भूकंप दर्ज करने वाले केंद्र (भूकंपलेखी) से {dist} km दूर आता है। वह कहाँ था?","sw.iconvection":"पृथ्वी के बहुत भीतर गर्म चट्टान बहुत धीरे ऊपर उठती है और ठंडी चट्टान नीचे जाती है, और प्लेटों को हर वर्ष {v} cm साथ ले जाती है।","sw.dlayers":"पृथ्वी की <b>परतें</b> हैं: पतली चट्टानी भूपर्पटी, गर्म प्रावार जो बहुत धीरे बहता है, द्रव बाह्य क्रोड और ठोस आंतरिक क्रोड। S-तरंगें द्रव से नहीं गुज़र सकतीं।","sw.ddrift":"पृथ्वी का बाहरी खोल <b>प्लेटों</b> में टूटा है जो खिसकती हैं। बहुत पहले सभी महाद्वीप एक महाद्वीप, <b>पैंजिया</b>, के रूप में जुड़े थे; दोनों ओर मिलने वाले एक जैसे जीवाश्म यह दिखाते हैं।","sw.dspreading":"कटक पर मैग्मा (पिघली चट्टान) ऊपर आता है, ठंडा होकर नई पर्पटी बनता है और प्लेटों को दूर धकेलता है: <b>समुद्र तल का प्रसार</b>। कटक से जितनी दूर, चट्टान उतनी पुरानी।","sw.dboundaries":"जहाँ प्लेटें मिलती हैं वहाँ वे दूर हट सकती हैं, एक-दूसरे के पास से खिसक सकती हैं, या <b>टकरा सकती हैं</b>। टक्कर चट्टान को मोड़कर पहाड़ बनाती है, जैसे हिमालय।","sw.dquake":"चट्टान अचानक टूटती है और दो तरह की तरंगें भेजती है। तेज़ <b>P-तरंगें</b> पहले पहुँचती हैं, धीमी <b>S-तरंगें</b> बाद में। उनके बीच का अंतर दूरी बताता है।","sw.dconvection":"यह धीमी हलचल <b>संवहन</b> है, जैसे बर्तन में गर्म होता सूप: गर्म चीज़ ऊपर उठती है, ठंडी नीचे जाती है, बड़े चक्करों में।","sw.age":"यहाँ समुद्र तल की आयु = {dist} km ÷ ({v} × 10 km प्रति दस लाख वर्ष) ≈ <b>{age} दस लाख वर्ष</b>।","sw.noSpread":"प्रसार न हो तो नया समुद्र तल नहीं बनता।","sw.perSec":"इसलिए देरी का हर सेकंड लगभग 8.4 km दूरी के बराबर है: {lag} × 8.4 ≈ {km} km। तीन केंद्र मिलकर ठीक जगह खोजते हैं।","sw.tryDist":"करके देखिए: दूरी का स्लाइडर खिसकाइए और S − P देरी को बढ़ते देखिए।","sw.trySpeed":"करके देखिए: चाल या समय का स्लाइडर खिसकाइए और तय की गई दूरी को बदलते देखिए।",
  "name":"प्लेट विवर्तनिकी: पृथ्वी की परतें, खिसकते महाद्वीप, भूकंप और ज्वालामुखी",
  "fsub":"d = प्लेट द्वारा तय दूरी, v = चाल (cm प्रति वर्ष), t = समय (1 cm प्रति वर्ष से 10 लाख वर्ष = 10 km); भूपर्पटी में P-तरंगें ≈ 6 km/s और S-तरंगें ≈ 3.5 km/s",
  "idea":"पृथ्वी की परतें हैं: पतली चट्टानी भूपर्पटी, गर्म ठोस प्रावार जो बहुत धीरे बहता है, द्रव बाह्य क्रोड और ठोस आंतरिक क्रोड। भूपर्पटी और प्रावार का ऊपरी भाग प्लेटों में टूटा है जो प्रावार की धीमी संवहन धाराओं से हर वर्ष कुछ सेंटीमीटर खिसकती हैं। जहाँ प्लेटें मिलती हैं, वहाँ पर्वत उठते हैं, महासागर खुलते हैं, और भूकंप व ज्वालामुखी होते हैं।",
  "p.v":"प्रति वर्ष प्लेट की चाल","p.My":"समय (दस लाख वर्ष)","p.dist":"दूरी (भूकंप या कटक तक)",
  "ex.layers":"🌍 पृथ्वी की परतें और भूकंपीय तरंगें","ex.drift":"🧩 महाद्वीपीय विस्थापन: प्रमाण","ex.spreading":"🌊 समुद्र-तल प्रसरण और चट्टानों की आयु","ex.boundaries":"⛰️ प्लेट सीमाएँ और पर्वत","ex.quake":"🌐 भूकंप: अधिकेंद्र खोजना","ex.convection":"🔥 प्रावार संवहन प्लेटें खिसकाता है",
  "v.D":"तय की गई दूरी","v.hum":"80 वर्ष के जीवन में खिसकाव","v.tp":"P-तरंग पहुँचती है","v.ts":"S-तरंग पहुँचती है","v.lag":"S − P देरी","v.age":"वहाँ समुद्र-तल की आयु (दस लाख वर्ष)",
  "t1":"{My} दस लाख वर्षों तक हर वर्ष {v} cm (लगभग नाखून बढ़ने जितना) खिसकने से प्लेट {D} km चली जाती है। {dist} km दूर का भूकंप P-तरंगें भेजता है जो {tp} s में पहुँचती हैं और S-तरंगें {ts} s में, {lag} s बाद।",
  "t2.layers":"भीतर का पता कैसे चलता है: भूकंपीय तरंगें अलग-अलग परतों में मुड़ती हैं और चाल बदलती हैं। S-तरंगें द्रव से नहीं गुज़रतीं, इसलिए पृथ्वी के दूसरी ओर गायब हो जाती हैं (छाया क्षेत्र): बाह्य क्रोड द्रव होना चाहिए।",
  "t3.layers":"पूछिए: अगर पृथ्वी एक सेब होती, तो भूपर्पटी छिलके की तुलना में कितनी मोटी होती? (और भी पतली: 6371 km में से लगभग 35 km।)",
  "t4.layers":"भूपर्पटी: 5–70 km; प्रावार: 2900 km तक; बाह्य क्रोड (द्रव लोहा और निकल): 5150 km तक; आंतरिक क्रोड (ठोस): 6371 km तक, लगभग सूर्य की सतह जितना गर्म।",
  "t2.drift":"वेगनर के प्रमाण (1912): दक्षिण अमेरिका और अफ़्रीका के तट पहेली के टुकड़ों की तरह मिलते हैं; महासागरों से अलग महाद्वीपों पर वही जीवाश्म (मेसोसॉरस, ग्लॉसोप्टेरिस) और वही चट्टानी परतें मिलती हैं; आज के उष्ण कटिबंध में, भारत में भी, प्राचीन हिमनदों के निशान मिलते हैं।",
  "t3.drift":"पूछिए: ग्लॉसोप्टेरिस के जीवाश्म भारत, अफ़्रीका, दक्षिण अमेरिका, ऑस्ट्रेलिया और अंटार्कटिका में मिलते हैं। क्या उसके बीज हज़ारों km महासागर पार कर सकते थे? बेहतर व्याख्या क्या है?",
  "t4.drift":"लगभग 20 करोड़ वर्ष पहले सारे महाद्वीप एक महामहाद्वीप, पैंजिया, थे। भारत गोंडवाना से टूटकर उत्तर की ओर बढ़ा और लगभग 5 करोड़ वर्ष पहले एशिया से टकराया।",
  "t2.spreading":"समुद्र तल कैसे बढ़ता है: मध्य-महासागरीय कटकों पर मैग्मा ऊपर आता है, ठंडा होकर नई पर्पटी बनता है और प्लेटों को दूर धकेलता है। ठंडी होती चट्टान पृथ्वी के चुंबकीय क्षेत्र को दर्ज करती है, जो कभी-कभी उलटता है, जिससे कटक के दोनों ओर मिलती-जुलती पट्टियाँ बनती हैं।",
  "t3.spreading":"पूछिए: सबसे पुराना समुद्र तल केवल लगभग 18 करोड़ वर्ष पुराना क्यों है, जबकि महाद्वीपों पर 4 अरब वर्ष पुरानी चट्टानें हैं? (पुरानी महासागरीय पर्पटी खाइयों में प्रावार में वापस धँस जाती है।)",
  "t4.spreading":"खुदाई से मापी गई चट्टानों की आयु कटक से दूर जाते हुए दोनों ओर नियमित रूप से बढ़ती है: प्लेट विवर्तनिकी का मज़बूत प्रमाण। आइसलैंड मध्य-अटलांटिक कटक पर स्थित है।",
  "t2.boundaries":"प्लेटें तीन तरह मिलती हैं: दूर हटती हुई (अपसारी: भ्रंश घाटियाँ, कटक), टकराती हुई (अभिसारी: खाइयाँ, ज्वालामुखी, हिमालय जैसे वलित पर्वत) और बगल से सरकती हुई (रूपांतर: सैन एंड्रियास भ्रंश)।",
  "t3.boundaries":"पूछिए: हिमालय अब भी हर वर्ष कुछ मिलीमीटर ऊँचा हो रहा है। कौन-सी दो प्लेटें टकरा रही हैं, और एवरेस्ट की चोटी के पास समुद्री जीवों के जीवाश्म क्यों मिलते हैं?",
  "t4.boundaries":"पूर्वी अफ़्रीकी भ्रंश घाटी एक महाद्वीप का टूटना है; मारियाना खाई (11 km गहरी) वह जगह है जहाँ एक प्लेट दूसरी के नीचे धँसती है।",
  "t2.quake":"भूकंप क्यों आते हैं: जहाँ प्लेटें अटकी रहती हैं वहाँ तनाव बढ़ता है, फिर चट्टान अचानक खिसकती है। तरंगें उद्गम केंद्र से फैलती हैं; उसके ठीक ऊपर सतह का बिंदु अधिकेंद्र है। P-तरंगें पहले, S-तरंगें बाद में आती हैं; देरी से दूरी पता चलती है।",
  "t3.quake":"पूछिए: तीन केंद्रों को भूकंप से अपनी दूरी पता है। मानचित्र पर वृत्तों से अधिकेंद्र कैसे खोजेंगे? (त्रिकोणन।)",
  "t4.quake":"अधिकतर भूकंप और ज्वालामुखी प्लेटों के किनारों पर हैं, जैसे प्रशांत अग्नि वलय और हिमालयी पट्टी। भारत के उच्च जोखिम क्षेत्रों में हिमालय और पूर्वोत्तर हैं; अमेरिका में कैलिफ़ोर्निया और अलास्का।",
  "t2.convection":"प्लेटें क्या खिसकाता है: पृथ्वी के भीतर की ऊष्मा से गर्म प्रावार चट्टान बहुत धीरे उठती है और ठंडी चट्टान नीचे जाती है, जैसे चूल्हे पर रखे बर्तन का पानी, पर करोड़ों वर्षों में। खाइयों में धँसती प्लेटें भी खुद को खींचती हैं।",
  "t3.convection":"पूछिए: प्रावार ठोस चट्टान है, फिर भी बहता है। हिमनद या गाढ़े शहद के बारे में सोचिए: कोई ठोस चीज़ बहुत लंबे समय में कैसे बह सकती है?",
  "t4.convection":"यही आंतरिक ऊष्मा ज्वालामुखियों और गर्म झरनों को चलाती है और बाह्य क्रोड को द्रव रखती है, जिससे पृथ्वी का चुंबकीय क्षेत्र बनता है।",
  "q1":"बोर्ड पर: प्लेटें {My} दस लाख वर्षों तक हर वर्ष {v} cm खिसकती हैं, और एक केंद्र से {dist} km दूर भूकंप आता है। प्लेटें कितनी दूर खिसकती हैं, और P-तरंग के कितनी देर बाद S-तरंग पहुँचती है?",
  "s1a":"d = {v} cm × {My} दस लाख वर्ष = {D} km","a1":"{D} km; S − P देरी = {lag} s",
  "q2":"अटलांटिक महासागर हर वर्ष लगभग 2.5 cm चौड़ा होता है। {n} वर्ष बाद वह कितना अधिक चौड़ा होगा?",
  "q3":"भूकंपमापी दिखाता है कि S-तरंग P-तरंग के {L} s बाद पहुँची। भूकंप लगभग कितनी दूर था?",
  "s3a":"दूरी ≈ 8.4 km × देरी (P ≈ 6 km/s, S ≈ 3.5 km/s)",
  "q4":"एक चट्टान का नमूना मध्य-महासागरीय कटक से {x} km दूर है, जहाँ हर प्लेट {v} cm प्रति वर्ष दूर जाती है। चट्टान कितनी पुरानी है?",
  "s4a":"{v} cm प्रति वर्ष = {k} km प्रति दस लाख वर्ष","a4":"लगभग {a} दस लाख वर्ष",
  "c.crust":"भूपर्पटी","c.mantle":"प्रावार","c.outer":"बाह्य क्रोड (द्रव)","c.inner":"आंतरिक क्रोड (ठोस)","c.quake":"भूकंप","c.shadow":"S-तरंग छाया क्षेत्र",
  "c.l1":"भूपर्पटी 5–70 km","c.l2":"प्रावार 2900 km तक","c.l3":"बाह्य क्रोड 5150 km तक","c.l4":"आंतरिक क्रोड 6371 km तक","c.pw":"P-तरंगें: ठोस और द्रव दोनों से","c.sw":"S-तरंगें: केवल ठोस से",
  "c.fossil":"दोनों ओर वही जीवाश्म","c.rocks":"मिलती चट्टानी परतें","c.sa":"दक्षिण अमेरिका","c.af":"अफ़्रीका","c.wegener":"पैंजिया → आज",
  "c.ridge":"मध्य-महासागरीय कटक","c.agehere":"{d} km: {a} दस लाख वर्ष पुरानी","c.stripes":"चुंबकीय पट्टियाँ","c.young":"सबसे नई","c.oldsea":"पुरानी",
  "c.div":"अपसारी","c.divx":"भ्रंश, कटक","c.conv":"अभिसारी","c.convx":"खाई, पर्वत","c.trans":"रूपांतर","c.transx":"भ्रंश, भूकंप","c.himal":"हिमालय: भारत एशिया से मिलता है",
  "c.focus":"उद्गम केंद्र","c.epi":"अधिकेंद्र","c.station":"भूकंपमापी","c.lag":"S − P = {l} s","c.core2":"गर्म क्रोड","c.hot":"गर्म चट्टान उठती है","c.cool":"ठंडी चट्टान धँसती है"
 },
 te:{
  "sw.moveSlow":"{My} మిలియన్ సంవత్సరాలు ఏటా {v} cm కదలడం (దాదాపు గోర్లు పెరిగేంత వేగం): {v} × {My} × 10 ≈ <b>{D} km</b> (ఏటా 1 cm, 1 మిలియన్ సంవత్సరాలు అంటే 10 km).","sw.moveFast":"{My} మిలియన్ సంవత్సరాలు ఏటా {v} cm కదలడం (గోర్లు పెరిగే దానికంటే వేగం): {v} × {My} × 10 ≈ <b>{D} km</b> (ఏటా 1 cm, 1 మిలియన్ సంవత్సరాలు అంటే 10 km).","sw.waves":"P-తరంగాల వేగం సుమారు 6 km/s: {dist} ÷ 6 ≈ {tp} s. S-తరంగాల వేగం సుమారు 3.5 km/s: {dist} ÷ 3.5 ≈ {ts} s. S-తరంగం <b>{lag} s ఆలస్యంగా</b> వస్తుంది.","sw.ilayers":"{dist} km దూరంలోని భూకంపం భూమి లోపలి నుంచి కంపన తరంగాలను పంపుతుంది. శాస్త్రవేత్తలు వాటితో లోపల చూస్తారు, ఎక్స్-రే లాగా.","sw.idrift":"దక్షిణ అమెరికా, ఆఫ్రికా బొమ్మ ముక్కల్లా సరిపోతాయి. వాటి ఫలకాలు ఏటా {v} cm దూరమవుతాయి (cm: సెంటీమీటర్లు).","sw.ispreading":"సముద్రం అడుగున ఒక శిఖరం (నీటి అడుగు పర్వత శ్రేణి) కొత్త సముద్రతలాన్ని తయారు చేస్తుంది. ఫలకాలు ఏటా {v} cm విస్తరిస్తాయి; మనం శిఖరం నుంచి {dist} km దూరంలో చూస్తున్నాం.","sw.iboundaries":"రెండు ఫలకాలు ఏటా {v} cm వేగంతో ఒకదాన్నొకటి నెడతాయి; కాలం {My} మిలియన్ సంవత్సరాలు.","sw.iquake":"నమోదు చేసే కేంద్రం (భూకంపలేఖిని) నుంచి {dist} km దూరంలో భూకంపం వస్తుంది. అది ఎక్కడ?","sw.iconvection":"భూమి లోతుల్లో వేడి శిల చాలా నెమ్మదిగా పైకి లేస్తుంది, చల్లని శిల కిందకు దిగుతుంది; ఇది ఫలకాలను ఏటా {v} cm మోసుకెళ్తుంది.","sw.dlayers":"భూమికి <b>పొరలు</b> ఉన్నాయి: పలుచని శిలా భూపటలం, చాలా నెమ్మదిగా ప్రవహించే వేడి ప్రావారం, ద్రవ బాహ్య కేంద్రకం, ఘన అంతర కేంద్రకం. S-తరంగాలు ద్రవం గుండా వెళ్లలేవు.","sw.ddrift":"భూమి బయటి పొర కదిలే <b>ఫలకాలుగా</b> విరిగి ఉంది. చాలా కాలం క్రితం ఖండాలన్నీ కలిసి ఒకే మహాఖండం <b>పాంజియా</b>గా ఉండేవి; రెండు వైపులా ఒకే శిలాజాలు దీన్ని చూపిస్తాయి.","sw.dspreading":"శిఖరం వద్ద శిలాద్రవం (కరిగిన శిల) పైకి వచ్చి, చల్లబడి కొత్త పటలం అవుతుంది, ఫలకాలను దూరంగా నెడుతుంది: <b>సముద్రతల విస్తరణ</b>. శిఖరం నుంచి ఎంత దూరమైతే శిల అంత పాతది.","sw.dboundaries":"ఫలకాలు కలిసే చోట అవి దూరం కావచ్చు, పక్కపక్కనే జారవచ్చు, లేదా <b>ఢీకొనవచ్చు</b>. ఢీకొనడం శిలను మడిచి పర్వతాలుగా లేపుతుంది, హిమాలయాల్లా.","sw.dquake":"శిల అకస్మాత్తుగా విరిగి రెండు రకాల తరంగాలను పంపుతుంది. వేగమైన <b>P-తరంగాలు</b> ముందు వస్తాయి, నెమ్మదైన <b>S-తరంగాలు</b> తర్వాత. వాటి మధ్య తేడా దూరాన్ని చెబుతుంది.","sw.dconvection":"ఈ నెమ్మది కలియతిరగడమే <b>సంవహనం</b>, గిన్నెలో వేడెక్కే చారులా: వేడిది పైకి, చల్లనిది కిందకు, పెద్ద వలయాలుగా.","sw.age":"ఇక్కడ సముద్రతలం వయసు = {dist} km ÷ ({v} × 10 km ప్రతి మిలియన్ సంవత్సరాలకు) ≈ <b>{age} మిలియన్ సంవత్సరాలు</b>.","sw.noSpread":"విస్తరణ లేకపోతే కొత్త తలం ఏర్పడదు.","sw.perSec":"కాబట్టి ఆలస్యమైన ప్రతి సెకను సుమారు 8.4 km దూరం: {lag} × 8.4 ≈ {km} km. మూడు కేంద్రాలు కలిసి సరైన చోటును కనుగొంటాయి.","sw.tryDist":"ప్రయత్నించండి: దూరం స్లైడర్‌ను జరిపి, S − P ఆలస్యం పెరగడం చూడండి.","sw.trySpeed":"ప్రయత్నించండి: వేగం లేదా కాలం స్లైడర్‌ను జరిపి, కదిలిన దూరం మారడం చూడండి.",
  "name":"ఫలక విరూపణ: భూమి పొరలు, కదిలే ఖండాలు, భూకంపాలు, అగ్నిపర్వతాలు",
  "fsub":"d = ఫలకం కదిలిన దూరం, v = వేగం (సంవత్సరానికి cm), t = కాలం (ఏటా 1 cm చొప్పున 10 లక్షల ఏళ్లు = 10 km); భూపటలంలో P-తరంగాలు ≈ 6 km/s, S-తరంగాలు ≈ 3.5 km/s",
  "idea":"భూమికి పొరలు ఉన్నాయి: పలుచని శిలా భూపటలం, చాలా నెమ్మదిగా ప్రవహించే వేడి ఘన ప్రావారం, ద్రవ బాహ్య కేంద్రకం, ఘన అంతర కేంద్రకం. భూపటలం, ప్రావారం పైభాగం ఫలకాలుగా విరిగి ఉన్నాయి; ప్రావారంలోని నెమ్మది సంవహనం వాటిని ఏటా కొన్ని సెంటీమీటర్లు కదిలిస్తుంది. ఫలకాలు కలిసే చోట పర్వతాలు లేస్తాయి, సముద్రాలు తెరుచుకుంటాయి, భూకంపాలు, అగ్నిపర్వతాలు వస్తాయి.",
  "p.v":"ఏటా ఫలకం వేగం","p.My":"కాలం (మిలియన్ సంవత్సరాలు)","p.dist":"దూరం (భూకంపం లేదా శిఖరం వరకు)",
  "ex.layers":"🌍 భూమి పొరలు, భూకంప తరంగాలు","ex.drift":"🧩 ఖండ చలనం: సాక్ష్యాలు","ex.spreading":"🌊 సముద్రతల విస్తరణ, శిలల వయసు","ex.boundaries":"⛰️ ఫలక సరిహద్దులు, పర్వతాలు","ex.quake":"🌐 భూకంపాలు: అధికేంద్రం కనుగొనడం","ex.convection":"🔥 ప్రావార సంవహనం ఫలకాలను కదిలిస్తుంది",
  "v.D":"కదిలిన దూరం","v.hum":"80 ఏళ్ల జీవితకాలంలో కదలిక","v.tp":"P-తరంగం చేరే సమయం","v.ts":"S-తరంగం చేరే సమయం","v.lag":"S − P ఆలస్యం","v.age":"అక్కడ సముద్రతలం వయసు (మిలియన్ సంవత్సరాలు)",
  "t1":"{My} మిలియన్ సంవత్సరాలు ఏటా {v} cm (దాదాపు గోర్లు పెరిగేంత) కదలడం ఫలకాన్ని {D} km తీసుకెళ్తుంది. {dist} km దూరంలోని భూకంపం పంపే P-తరంగాలు {tp} s లో, S-తరంగాలు {ts} s లో, {lag} s ఆలస్యంగా చేరతాయి.",
  "t2.layers":"లోపలి సంగతి ఎలా తెలుసు: భూకంప తరంగాలు వేర్వేరు పొరల్లో వంగి వేగం మార్చుకుంటాయి. S-తరంగాలు ద్రవంలో ప్రయాణించలేవు, కాబట్టి భూమి అవతలి వైపు అదృశ్యమవుతాయి (ఛాయా మండలం): బాహ్య కేంద్రకం ద్రవమై ఉండాలి.",
  "t3.layers":"అడగండి: భూమి ఒక ఆపిల్ అయితే, తొక్కతో పోలిస్తే భూపటలం ఎంత మందం? (ఇంకా పలుచన: 6371 km లో సుమారు 35 km.)",
  "t4.layers":"భూపటలం: 5–70 km; ప్రావారం: 2900 km వరకు; బాహ్య కేంద్రకం (ద్రవ ఇనుము, నికెల్): 5150 km వరకు; అంతర కేంద్రకం (ఘన): 6371 km వరకు, దాదాపు సూర్యుని ఉపరితలమంత వేడి.",
  "t2.drift":"వెజెనర్ సాక్ష్యాలు (1912): దక్షిణ అమెరికా, ఆఫ్రికా తీరాలు బొమ్మ ముక్కల్లా సరిపోతాయి; సముద్రాలతో వేరైన ఖండాలపై అవే శిలాజాలు (మీసోసారస్, గ్లాసోప్టెరిస్), అవే శిలా పొరలు కనిపిస్తాయి; నేటి ఉష్ణమండలాల్లో, భారత్‌లోనూ, ప్రాచీన హిమానీనద గీతలు ఉన్నాయి.",
  "t3.drift":"అడగండి: గ్లాసోప్టెరిస్ శిలాజాలు భారత్, ఆఫ్రికా, దక్షిణ అమెరికా, ఆస్ట్రేలియా, అంటార్కిటికాలో దొరుకుతాయి. దాని విత్తనాలు వేల km సముద్రం దాటగలవా? మెరుగైన వివరణ ఏది?",
  "t4.drift":"సుమారు 20 కోట్ల ఏళ్ల క్రితం ఖండాలన్నీ ఒకే మహాఖండం, పాంజియా. భారతదేశం గోండ్వానా నుండి విడిపోయి ఉత్తరానికి కదిలి సుమారు 5 కోట్ల ఏళ్ల క్రితం ఆసియాను ఢీకొంది.",
  "t2.spreading":"సముద్రతలం ఎలా పెరుగుతుంది: మధ్య-సముద్ర శిఖరాల వద్ద శిలాద్రవం పైకి వచ్చి చల్లబడి కొత్త పటలం అవుతుంది, ఫలకాలను దూరంగా నెడుతుంది. చల్లబడే శిల భూమి అయస్కాంత క్షేత్రాన్ని నమోదు చేస్తుంది; అది అప్పుడప్పుడు తిరగబడుతుంది, కాబట్టి శిఖరానికి ఇరువైపులా సరిపోలే పట్టీలు ఏర్పడతాయి.",
  "t3.spreading":"అడగండి: ఖండాలపై 400 కోట్ల ఏళ్ల శిలలు ఉండగా, అతి పాత సముద్రతలం సుమారు 18 కోట్ల ఏళ్లదే ఎందుకు? (పాత సముద్ర పటలం అగాధాల వద్ద ప్రావారంలోకి మునుగుతుంది.)",
  "t4.spreading":"తవ్వకాలతో కొలిచిన శిలల వయసు శిఖరం నుండి దూరమయ్యే కొద్దీ ఇరువైపులా క్రమంగా పెరుగుతుంది: ఫలక విరూపణకు బలమైన సాక్ష్యం. ఐస్‌లాండ్ మధ్య-అట్లాంటిక్ శిఖరంపై ఉంది.",
  "t2.boundaries":"ఫలకాలు మూడు విధాలుగా కలుస్తాయి: దూరమవుతూ (అపసారి: పగులు లోయలు, శిఖరాలు), ఢీకొంటూ (అభిసారి: అగాధాలు, అగ్నిపర్వతాలు, హిమాలయాల వంటి ముడుత పర్వతాలు), పక్కగా జారుతూ (రూపాంతర: శాన్ ఆండ్రియాస్ భ్రంశం).",
  "t3.boundaries":"అడగండి: హిమాలయాలు ఇప్పటికీ ఏటా కొన్ని మిల్లీమీటర్లు పెరుగుతున్నాయి. ఏ రెండు ఫలకాలు ఢీకొంటున్నాయి? ఎవరెస్ట్ శిఖరం దగ్గర సముద్ర జీవుల శిలాజాలు ఎందుకు ఉన్నాయి?",
  "t4.boundaries":"తూర్పు ఆఫ్రికా పగులు లోయ ఒక ఖండం విడిపోవడం; మరియానా అగాధం (11 km లోతు) ఒక ఫలకం మరొకదాని కిందకు దూరే చోటు.",
  "t2.quake":"భూకంపాలు ఎందుకు: ఫలకాలు చిక్కుకుపోయిన చోట ఒత్తిడి పెరిగి శిల అకస్మాత్తుగా జారుతుంది. తరంగాలు నాభి నుండి వ్యాపిస్తాయి; దానికి నేరుగా పైనున్న ఉపరితల బిందువు అధికేంద్రం. P-తరంగాలు ముందు, S-తరంగాలు తర్వాత వస్తాయి; ఆలస్యం దూరాన్ని చెబుతుంది.",
  "t3.quake":"అడగండి: మూడు కేంద్రాలకు భూకంపం నుండి తమ దూరం తెలుసు. పటంపై వృత్తాలతో అధికేంద్రాన్ని ఎలా కనుగొంటారు? (త్రిభుజీకరణ.)",
  "t4.quake":"చాలా భూకంపాలు, అగ్నిపర్వతాలు ఫలకాల అంచుల వెంట ఉంటాయి, పసిఫిక్ అగ్ని వలయం, హిమాలయ మేఖల వంటివి. భారత్‌లో అధిక ప్రమాద మండలాల్లో హిమాలయాలు, ఈశాన్యం; అమెరికాలో కాలిఫోర్నియా, అలాస్కా.",
  "t2.convection":"ఫలకాలను ఏది కదిలిస్తుంది: భూమి లోపలి వేడి వల్ల వేడి ప్రావార శిల చాలా నెమ్మదిగా పైకి, చల్లని శిల కిందకు వెళ్తాయి, పొయ్యిపై గిన్నెలో నీటిలాగే, కానీ కోట్ల ఏళ్లలో. అగాధాల వద్ద మునిగే ఫలకాలు తమను తాము లాగుకుంటాయి కూడా.",
  "t3.convection":"అడగండి: ప్రావారం ఘన శిల, అయినా ప్రవహిస్తుంది. హిమానీనదం లేదా చిక్కటి తేనె గురించి ఆలోచించండి: చాలా దీర్ఘకాలంలో ఘన పదార్థం ఎలా కదలగలదు?",
  "t4.convection":"అదే అంతర్గత వేడి అగ్నిపర్వతాలను, వేడినీటి బుగ్గలను నడుపుతుంది, బాహ్య కేంద్రకాన్ని ద్రవంగా ఉంచుతుంది; దాని వల్ల భూమి అయస్కాంత క్షేత్రం ఏర్పడుతుంది.",
  "q1":"బోర్డుపై: ఫలకాలు {My} మిలియన్ సంవత్సరాలు ఏటా {v} cm కదులుతాయి, ఒక కేంద్రం నుండి {dist} km దూరంలో భూకంపం వస్తుంది. ఫలకాలు ఎంత దూరం కదులుతాయి? P-తరంగం తర్వాత ఎంతసేపటికి S-తరంగం చేరుతుంది?",
  "s1a":"d = {v} cm × {My} మిలియన్ సంవత్సరాలు = {D} km","a1":"{D} km; S − P ఆలస్యం = {lag} s",
  "q2":"అట్లాంటిక్ మహాసముద్రం ఏటా సుమారు 2.5 cm వెడల్పవుతోంది. {n} సంవత్సరాల తర్వాత ఎంత ఎక్కువ వెడల్పు?",
  "q3":"భూకంపలేఖిని S-తరంగం P-తరంగం కంటే {L} s తర్వాత వచ్చిందని చూపింది. భూకంపం సుమారు ఎంత దూరంలో?",
  "s3a":"దూరం ≈ 8.4 km × ఆలస్యం (P ≈ 6 km/s, S ≈ 3.5 km/s)",
  "q4":"ఒక శిల నమూనా మధ్య-సముద్ర శిఖరం నుండి {x} km దూరంలో ఉంది; అక్కడ ప్రతి ఫలకం ఏటా {v} cm దూరమవుతుంది. శిల వయసు ఎంత?",
  "s4a":"ఏటా {v} cm = మిలియన్ సంవత్సరాలకు {k} km","a4":"సుమారు {a} మిలియన్ సంవత్సరాలు",
  "c.crust":"భూపటలం","c.mantle":"ప్రావారం","c.outer":"బాహ్య కేంద్రకం (ద్రవం)","c.inner":"అంతర కేంద్రకం (ఘనం)","c.quake":"భూకంపం","c.shadow":"S-తరంగ ఛాయా మండలం",
  "c.l1":"భూపటలం 5–70 km","c.l2":"ప్రావారం 2900 km వరకు","c.l3":"బాహ్య కేంద్రకం 5150 km వరకు","c.l4":"అంతర కేంద్రకం 6371 km వరకు","c.pw":"P-తరంగాలు: ఘనం, ద్రవం రెండిట్లో","c.sw":"S-తరంగాలు: ఘనంలో మాత్రమే",
  "c.fossil":"ఇరువైపులా అవే శిలాజాలు","c.rocks":"సరిపోలే శిలా పొరలు","c.sa":"దక్షిణ అమెరికా","c.af":"ఆఫ్రికా","c.wegener":"పాంజియా → నేడు",
  "c.ridge":"మధ్య-సముద్ర శిఖరం","c.agehere":"{d} km: {a} మిలియన్ సంవత్సరాలు","c.stripes":"అయస్కాంత పట్టీలు","c.young":"అతి కొత్తది","c.oldsea":"పాతది",
  "c.div":"అపసారి","c.divx":"పగులు, శిఖరం","c.conv":"అభిసారి","c.convx":"అగాధం, పర్వతాలు","c.trans":"రూపాంతర","c.transx":"భ్రంశం, భూకంపాలు","c.himal":"హిమాలయాలు: భారత్ ఆసియాను కలుస్తుంది",
  "c.focus":"నాభి","c.epi":"అధికేంద్రం","c.station":"భూకంపలేఖిని","c.lag":"S − P = {l} s","c.core2":"వేడి కేంద్రకం","c.hot":"వేడి శిల పైకి","c.cool":"చల్లని శిల కిందకు"
 },
 ta:{
  "sw.moveSlow":"{My} மில்லியன் ஆண்டுகள் ஆண்டுக்கு {v} cm நகர்வது (ஏறக்குறைய நகம் வளரும் வேகம்): {v} × {My} × 10 ≈ <b>{D} km</b> (ஆண்டுக்கு 1 cm, 1 மில்லியன் ஆண்டுகள் என்றால் 10 km).","sw.moveFast":"{My} மில்லியன் ஆண்டுகள் ஆண்டுக்கு {v} cm நகர்வது (நகம் வளர்வதை விட வேகம்): {v} × {My} × 10 ≈ <b>{D} km</b> (ஆண்டுக்கு 1 cm, 1 மில்லியன் ஆண்டுகள் என்றால் 10 km).","sw.waves":"P-அலைகளின் வேகம் சுமார் 6 km/s: {dist} ÷ 6 ≈ {tp} s. S-அலைகளின் வேகம் சுமார் 3.5 km/s: {dist} ÷ 3.5 ≈ {ts} s. S-அலை <b>{lag} s தாமதமாக</b> வருகிறது.","sw.ilayers":"{dist} km தொலைவில் உள்ள நிலநடுக்கம் பூமிக்குள் அதிர்வு அலைகளை அனுப்புகிறது. அறிவியலாளர்கள் அவற்றைக் கொண்டு உள்ளே பார்க்கிறார்கள், எக்ஸ்-கதிர் போல.","sw.idrift":"தென் அமெரிக்காவும் ஆப்பிரிக்காவும் புதிர்த் துண்டுகள் போலப் பொருந்துகின்றன. அவற்றின் தட்டுகள் ஆண்டுக்கு {v} cm விலகுகின்றன (cm: சென்டிமீட்டர்).","sw.ispreading":"கடலுக்கு அடியில் ஒரு முகடு (நீருக்கடியில் மலைத்தொடர்) புதிய கடல்தளத்தை உருவாக்குகிறது. தட்டுகள் ஆண்டுக்கு {v} cm விரிகின்றன; நாம் முகட்டிலிருந்து {dist} km தொலைவில் பார்க்கிறோம்.","sw.iboundaries":"இரண்டு தட்டுகள் ஆண்டுக்கு {v} cm வேகத்தில் ஒன்றையொன்று தள்ளுகின்றன; காலம் {My} மில்லியன் ஆண்டுகள்.","sw.iquake":"பதிவு செய்யும் நிலையத்திலிருந்து (நில அதிர்வு வரைவி) {dist} km தொலைவில் நிலநடுக்கம் ஏற்படுகிறது. அது எங்கே?","sw.iconvection":"பூமியின் ஆழத்தில் சூடான பாறை மிக மெதுவாக மேலெழுகிறது, குளிர்ந்த பாறை இறங்குகிறது; இது தட்டுகளை ஆண்டுக்கு {v} cm சுமந்து செல்கிறது.","sw.dlayers":"பூமிக்கு <b>அடுக்குகள்</b> உள்ளன: மெல்லிய பாறை மேலோடு, மிக மெதுவாகப் பாயும் சூடான கவசம், திரவ வெளி உட்கரு, திட உள் உட்கரு. S-அலைகள் திரவத்தின் வழியே செல்ல முடியாது.","sw.ddrift":"பூமியின் வெளிப்புற ஓடு நகரும் <b>தட்டுகளாக</b> உடைந்துள்ளது. நீண்ட காலத்துக்கு முன் எல்லாக் கண்டங்களும் ஒரே பெருங்கண்டமாக, <b>பாஞ்சியா</b>வாக, இணைந்திருந்தன; இரு பக்கங்களிலும் உள்ள அதே புதைபடிவங்கள் இதைக் காட்டுகின்றன.","sw.dspreading":"முகட்டில் பாறைக்குழம்பு (உருகிய பாறை) மேலெழுந்து, குளிர்ந்து புதிய மேலோடாகி, தட்டுகளை விலக்குகிறது: <b>கடல்தள விரிவு</b>. முகட்டிலிருந்து எவ்வளவு தொலைவோ, பாறை அவ்வளவு பழையது.","sw.dboundaries":"தட்டுகள் சந்திக்கும் இடத்தில் அவை விலகலாம், பக்கவாட்டில் நழுவலாம், அல்லது <b>மோதலாம்</b>. மோதல் பாறையை மடித்து மலைகளாக உயர்த்துகிறது, இமயமலை போல.","sw.dquake":"பாறை திடீரென உடைந்து இரண்டு வகை அலைகளை அனுப்புகிறது. வேகமான <b>P-அலைகள்</b> முதலில் வருகின்றன, மெதுவான <b>S-அலைகள்</b> பிறகு. அவற்றுக்கு இடையிலான இடைவெளி தொலைவைச் சொல்கிறது.","sw.dconvection":"இந்த மெதுவான கலக்கல்தான் <b>வெப்பச்சலனம்</b>, பாத்திரத்தில் சூடாகும் சூப் போல: சூடானது மேலே, குளிர்ந்தது கீழே, பெரிய சுழல்களாக.","sw.age":"இங்கே கடல்தளத்தின் வயது = {dist} km ÷ ({v} × 10 km ஒவ்வொரு மில்லியன் ஆண்டுக்கும்) ≈ <b>{age} மில்லியன் ஆண்டுகள்</b>.","sw.noSpread":"விரிவு இல்லையென்றால் புதிய தளம் உருவாகாது.","sw.perSec":"எனவே தாமதத்தின் ஒவ்வொரு விநாடியும் சுமார் 8.4 km தொலைவு: {lag} × 8.4 ≈ {km} km. மூன்று நிலையங்கள் சேர்ந்து சரியான இடத்தைக் கண்டுபிடிக்கின்றன.","sw.tryDist":"முயன்று பாருங்கள்: தொலைவு நகர்த்தியை நகர்த்தி, S − P தாமதம் வளர்வதைப் பாருங்கள்.","sw.trySpeed":"முயன்று பாருங்கள்: வேகம் அல்லது கால நகர்த்தியை நகர்த்தி, நகர்ந்த தொலைவு மாறுவதைப் பாருங்கள்.",
  "name":"தட்டுப் புவியமைப்பியல்: பூமியின் அடுக்குகள், நகரும் கண்டங்கள், நிலநடுக்கம், எரிமலை",
  "fsub":"d = தட்டு நகர்ந்த தொலைவு, v = வேகம் (ஆண்டுக்கு cm), t = காலம் (ஆண்டுக்கு 1 cm வீதம் 10 லட்சம் ஆண்டுகள் = 10 km); மேலோட்டில் P-அலைகள் ≈ 6 km/s, S-அலைகள் ≈ 3.5 km/s",
  "idea":"பூமிக்கு அடுக்குகள் உள்ளன: மெல்லிய பாறை மேலோடு, மிக மெதுவாகப் பாயும் சூடான திடக் கவசம், திரவ வெளி உட்கரு, திட உள் உட்கரு. மேலோடும் கவசத்தின் மேற்பகுதியும் தட்டுகளாக உடைந்துள்ளன; கவசத்தின் மெதுவான வெப்பச்சலனம் அவற்றை ஆண்டுக்குச் சில சென்டிமீட்டர் நகர்த்துகிறது. தட்டுகள் சந்திக்கும் இடங்களில் மலைகள் எழுகின்றன, கடல்கள் திறக்கின்றன, நிலநடுக்கமும் எரிமலையும் நிகழ்கின்றன.",
  "p.v":"ஆண்டுக்குத் தட்டின் வேகம்","p.My":"காலம் (மில்லியன் ஆண்டுகள்)","p.dist":"தொலைவு (நிலநடுக்கம் அல்லது முகடு வரை)",
  "ex.layers":"🌍 பூமியின் அடுக்குகளும் நில அதிர்வு அலைகளும்","ex.drift":"🧩 கண்ட நகர்வு: சான்றுகள்","ex.spreading":"🌊 கடல்தளப் பரவலும் பாறை வயதும்","ex.boundaries":"⛰️ தட்டு எல்லைகளும் மலைகளும்","ex.quake":"🌐 நிலநடுக்கம்: மேல்மையம் காணல்","ex.convection":"🔥 கவச வெப்பச்சலனம் தட்டுகளை நகர்த்துகிறது",
  "v.D":"நகர்ந்த தொலைவு","v.hum":"80 ஆண்டு வாழ்நாளில் நகர்வு","v.tp":"P-அலை வந்தடையும் நேரம்","v.ts":"S-அலை வந்தடையும் நேரம்","v.lag":"S − P தாமதம்","v.age":"அங்கே கடல்தள வயது (மில்லியன் ஆண்டுகள்)",
  "t1":"{My} மில்லியன் ஆண்டுகள் ஆண்டுக்கு {v} cm (நகம் வளரும் வேகம் அளவு) நகர்வது தட்டை {D} km கொண்டு செல்கிறது. {dist} km தொலைவிலுள்ள நிலநடுக்கம் அனுப்பும் P-அலைகள் {tp} s இலும் S-அலைகள் {ts} s இலும், {lag} s தாமதமாக வருகின்றன.",
  "t2.layers":"உள்ளே இருப்பது எப்படித் தெரியும்: நில அதிர்வு அலைகள் வெவ்வேறு அடுக்குகளில் வளைந்து வேகம் மாறுகின்றன. S-அலைகள் திரவத்தில் செல்ல முடியாது; எனவே பூமியின் மறுபக்கத்தில் மறைகின்றன (நிழல் மண்டலம்): வெளி உட்கரு திரவமாக இருக்க வேண்டும்.",
  "t3.layers":"கேளுங்கள்: பூமி ஓர் ஆப்பிள் என்றால், தோலுடன் ஒப்பிட மேலோடு எவ்வளவு தடிமன்? (இன்னும் மெல்லியது: 6371 km இல் சுமார் 35 km.)",
  "t4.layers":"மேலோடு: 5–70 km; கவசம்: 2900 km வரை; வெளி உட்கரு (திரவ இரும்பு, நிக்கல்): 5150 km வரை; உள் உட்கரு (திடம்): 6371 km வரை, ஏறக்குறைய சூரியனின் மேற்பரப்பு அளவு வெப்பம்.",
  "t2.drift":"வெஜனரின் சான்றுகள் (1912): தென் அமெரிக்கா, ஆப்பிரிக்காவின் கடற்கரைகள் புதிர்த் துண்டுகள் போலப் பொருந்துகின்றன; கடல்களால் பிரிந்த கண்டங்களில் அதே புதைபடிவங்கள் (மீசோசாரஸ், குளோசோப்டெரிஸ்), அதே பாறை அடுக்குகள் உள்ளன; இன்றைய வெப்பமண்டலங்களில், இந்தியாவிலும், பழைய பனியாற்றுக் கீறல்கள் உள்ளன.",
  "t3.drift":"கேளுங்கள்: குளோசோப்டெரிஸ் புதைபடிவங்கள் இந்தியா, ஆப்பிரிக்கா, தென் அமெரிக்கா, ஆஸ்திரேலியா, அண்டார்க்டிகாவில் கிடைக்கின்றன. அதன் விதைகள் ஆயிரக்கணக்கான km கடலைக் கடந்திருக்குமா? சிறந்த விளக்கம் எது?",
  "t4.drift":"சுமார் 20 கோடி ஆண்டுகளுக்கு முன் எல்லாக் கண்டங்களும் பாஞ்சியா என்ற ஒரே பெருங்கண்டம். இந்தியா கோண்ட்வானாவிலிருந்து பிரிந்து வடக்கே நகர்ந்து சுமார் 5 கோடி ஆண்டுகளுக்கு முன் ஆசியாவுடன் மோதியது.",
  "t2.spreading":"கடல்தளம் எப்படி வளர்கிறது: நடுக்கடல் முகடுகளில் பாறைக்குழம்பு மேலெழுந்து குளிர்ந்து புதிய மேலோடாகி, தட்டுகளை விலக்கித் தள்ளுகிறது. குளிரும் பாறை பூமியின் காந்தப்புலத்தைப் பதிவு செய்கிறது; அது அவ்வப்போது தலைகீழாகிறது; எனவே முகட்டின் இருபுறமும் பொருந்தும் பட்டைகள் உருவாகின்றன.",
  "t3.spreading":"கேளுங்கள்: கண்டங்களில் 400 கோடி ஆண்டுப் பாறைகள் இருக்க, மிகப் பழைய கடல்தளம் ஏன் சுமார் 18 கோடி ஆண்டுகள் மட்டுமே? (பழைய கடல் மேலோடு அகழிகளில் கவசத்துக்குள் மூழ்குகிறது.)",
  "t4.spreading":"துளையிட்டு அளந்த பாறை வயது முகட்டிலிருந்து விலக விலக இருபுறமும் சீராக அதிகரிக்கிறது: தட்டுப் புவியமைப்பியலுக்கு வலுவான சான்று. ஐஸ்லாந்து நடு-அட்லாண்டிக் முகட்டின் மேல் உள்ளது.",
  "t2.boundaries":"தட்டுகள் மூன்று வகையில் சந்திக்கின்றன: விலகுதல் (விரிவு எல்லை: பிளவுப் பள்ளத்தாக்கு, முகடு), மோதுதல் (குவிவு எல்லை: அகழி, எரிமலை, இமயமலை போன்ற மடிப்பு மலைகள்), பக்கவாட்டில் நழுவுதல் (பெயர்ச்சி எல்லை: சான் ஆண்ட்ரியாஸ் பிளவு).",
  "t3.boundaries":"கேளுங்கள்: இமயமலை இன்னும் ஆண்டுக்குச் சில மில்லிமீட்டர் உயர்கிறது. எந்த இரு தட்டுகள் மோதுகின்றன? எவரெஸ்ட் உச்சி அருகே கடல் உயிர்களின் புதைபடிவங்கள் ஏன் உள்ளன?",
  "t4.boundaries":"கிழக்கு ஆப்பிரிக்கப் பிளவுப் பள்ளத்தாக்கு ஒரு கண்டம் பிளவுபடுவது; மரியானா அகழி (11 km ஆழம்) ஒரு தட்டு மற்றொன்றின் கீழ் நுழையும் இடம்.",
  "t2.quake":"நிலநடுக்கம் ஏன்: தட்டுகள் சிக்கிக்கொண்ட இடத்தில் அழுத்தம் கூடி பாறை திடீரென நழுவுகிறது. அலைகள் குவியத்திலிருந்து பரவுகின்றன; அதற்கு நேர் மேலுள்ள மேற்பரப்புப் புள்ளி மேல்மையம். P-அலைகள் முதலில், S-அலைகள் பின்னர்; தாமதம் தொலைவைக் காட்டுகிறது.",
  "t3.quake":"கேளுங்கள்: மூன்று நிலையங்களுக்கு நிலநடுக்கத்திலிருந்து தங்கள் தொலைவு தெரியும். வரைபடத்தில் வட்டங்களைக் கொண்டு மேல்மையத்தை எப்படிக் காண்பீர்கள்? (முக்கோணமாக்கல்.)",
  "t4.quake":"பெரும்பாலான நிலநடுக்கங்களும் எரிமலைகளும் தட்டு விளிம்புகளில் உள்ளன, பசிபிக் நெருப்பு வளையம், இமயமலைப் பட்டை போல. இந்தியாவின் அதிக அபாய மண்டலங்களில் இமயமலையும் வடகிழக்கும்; அமெரிக்காவில் கலிபோர்னியா, அலாஸ்கா.",
  "t2.convection":"தட்டுகளை எது நகர்த்துகிறது: பூமியின் உள்வெப்பத்தால் சூடான கவசப் பாறை மிக மெதுவாக மேலெழுகிறது, குளிர்ந்தது இறங்குகிறது, அடுப்பிலுள்ள பாத்திரத்து நீர் போல, ஆனால் பல கோடி ஆண்டுகளில். அகழிகளில் மூழ்கும் தட்டுகள் தம்மைத் தாமே இழுக்கவும் செய்கின்றன.",
  "t3.convection":"கேளுங்கள்: கவசம் திடப் பாறை, இருந்தும் பாய்கிறது. பனியாறு அல்லது கெட்டியான தேனை நினையுங்கள்: திடப் பொருள் மிக நீண்ட காலத்தில் எப்படி நகர முடியும்?",
  "t4.convection":"அதே உள்வெப்பம் எரிமலைகளையும் வெந்நீர் ஊற்றுகளையும் இயக்கி, வெளி உட்கருவைத் திரவமாக வைக்கிறது; அதனால் பூமியின் காந்தப்புலம் உண்டாகிறது.",
  "q1":"பலகையில்: தட்டுகள் {My} மில்லியன் ஆண்டுகள் ஆண்டுக்கு {v} cm நகர்கின்றன; ஒரு நிலையத்திலிருந்து {dist} km தொலைவில் நிலநடுக்கம். தட்டுகள் எவ்வளவு நகர்கின்றன? P-அலைக்குப் பின் எவ்வளவு நேரத்தில் S-அலை வருகிறது?",
  "s1a":"d = {v} cm × {My} மில்லியன் ஆண்டுகள் = {D} km","a1":"{D} km; S − P தாமதம் = {lag} s",
  "q2":"அட்லாண்டிக் பெருங்கடல் ஆண்டுக்குச் சுமார் 2.5 cm அகலமாகிறது. {n} ஆண்டுகளுக்குப் பின் எவ்வளவு அதிக அகலம்?",
  "q3":"நில அதிர்வுமானி S-அலை P-அலைக்கு {L} s பின் வந்ததைக் காட்டுகிறது. நிலநடுக்கம் சுமார் எவ்வளவு தொலைவில்?",
  "s3a":"தொலைவு ≈ 8.4 km × தாமதம் (P ≈ 6 km/s, S ≈ 3.5 km/s)",
  "q4":"ஒரு பாறை மாதிரி நடுக்கடல் முகட்டிலிருந்து {x} km தொலைவில் உள்ளது; அங்கே ஒவ்வொரு தட்டும் ஆண்டுக்கு {v} cm விலகுகிறது. பாறையின் வயது என்ன?",
  "s4a":"ஆண்டுக்கு {v} cm = மில்லியன் ஆண்டுக்கு {k} km","a4":"சுமார் {a} மில்லியன் ஆண்டுகள்",
  "c.crust":"மேலோடு","c.mantle":"கவசம்","c.outer":"வெளி உட்கரு (திரவம்)","c.inner":"உள் உட்கரு (திடம்)","c.quake":"நிலநடுக்கம்","c.shadow":"S-அலை நிழல் மண்டலம்",
  "c.l1":"மேலோடு 5–70 km","c.l2":"கவசம் 2900 km வரை","c.l3":"வெளி உட்கரு 5150 km வரை","c.l4":"உள் உட்கரு 6371 km வரை","c.pw":"P-அலைகள்: திடம், திரவம் இரண்டிலும்","c.sw":"S-அலைகள்: திடத்தில் மட்டும்",
  "c.fossil":"இருபுறமும் அதே புதைபடிவம்","c.rocks":"பொருந்தும் பாறை அடுக்குகள்","c.sa":"தென் அமெரிக்கா","c.af":"ஆப்பிரிக்கா","c.wegener":"பாஞ்சியா → இன்று",
  "c.ridge":"நடுக்கடல் முகடு","c.agehere":"{d} km: {a} மில்லியன் ஆண்டுகள்","c.stripes":"காந்தப் பட்டைகள்","c.young":"மிகப் புதியது","c.oldsea":"பழையது",
  "c.div":"விரிவு எல்லை","c.divx":"பிளவு, முகடு","c.conv":"குவிவு எல்லை","c.convx":"அகழி, மலைகள்","c.trans":"பெயர்ச்சி எல்லை","c.transx":"பிளவு, நிலநடுக்கம்","c.himal":"இமயமலை: இந்தியா ஆசியாவைச் சந்திக்கிறது",
  "c.focus":"குவியம்","c.epi":"மேல்மையம்","c.station":"நில அதிர்வுமானி","c.lag":"S − P = {l} s","c.core2":"சூடான உட்கரு","c.hot":"சூடான பாறை மேலெழும்","c.cool":"குளிர்ந்த பாறை இறங்கும்"
 },
 kn:{
  "sw.moveSlow":"{My} ಮಿಲಿಯನ್ ವರ್ಷ ವರ್ಷಕ್ಕೆ {v} cm ಸರಿಯುವುದು (ಸುಮಾರು ಉಗುರು ಬೆಳೆಯುವಷ್ಟು ವೇಗ): {v} × {My} × 10 ≈ <b>{D} km</b> (ವರ್ಷಕ್ಕೆ 1 cm, 1 ಮಿಲಿಯನ್ ವರ್ಷ ಎಂದರೆ 10 km).","sw.moveFast":"{My} ಮಿಲಿಯನ್ ವರ್ಷ ವರ್ಷಕ್ಕೆ {v} cm ಸರಿಯುವುದು (ಉಗುರು ಬೆಳೆಯುವುದಕ್ಕಿಂತ ವೇಗ): {v} × {My} × 10 ≈ <b>{D} km</b> (ವರ್ಷಕ್ಕೆ 1 cm, 1 ಮಿಲಿಯನ್ ವರ್ಷ ಎಂದರೆ 10 km).","sw.waves":"P-ತರಂಗಗಳ ವೇಗ ಸುಮಾರು 6 km/s: {dist} ÷ 6 ≈ {tp} s. S-ತರಂಗಗಳ ವೇಗ ಸುಮಾರು 3.5 km/s: {dist} ÷ 3.5 ≈ {ts} s. S-ತರಂಗ <b>{lag} s ತಡವಾಗಿ</b> ಬರುತ್ತದೆ.","sw.ilayers":"{dist} km ದೂರದ ಭೂಕಂಪ ಭೂಮಿಯೊಳಗೆ ಕಂಪನ ತರಂಗಗಳನ್ನು ಕಳುಹಿಸುತ್ತದೆ. ವಿಜ್ಞಾನಿಗಳು ಅವುಗಳಿಂದ ಒಳಗೆ ನೋಡುತ್ತಾರೆ, ಎಕ್ಸ್-ರೇಯಂತೆ.","sw.idrift":"ದಕ್ಷಿಣ ಅಮೆರಿಕ ಮತ್ತು ಆಫ್ರಿಕಾ ಒಗಟಿನ ತುಂಡುಗಳಂತೆ ಹೊಂದುತ್ತವೆ. ಅವುಗಳ ಫಲಕಗಳು ವರ್ಷಕ್ಕೆ {v} cm ದೂರ ಸರಿಯುತ್ತವೆ (cm: ಸೆಂಟಿಮೀಟರ್).","sw.ispreading":"ಸಾಗರದ ಅಡಿಯಲ್ಲಿ ಒಂದು ಏಣು (ನೀರಿನಡಿಯ ಪರ್ವತ ಶ್ರೇಣಿ) ಹೊಸ ಸಮುದ್ರತಳವನ್ನು ಮಾಡುತ್ತದೆ. ಫಲಕಗಳು ವರ್ಷಕ್ಕೆ {v} cm ಹರಡುತ್ತವೆ; ನಾವು ಏಣಿನಿಂದ {dist} km ದೂರದಲ್ಲಿ ನೋಡುತ್ತಿದ್ದೇವೆ.","sw.iboundaries":"ಎರಡು ಫಲಕಗಳು ವರ್ಷಕ್ಕೆ {v} cm ವೇಗದಲ್ಲಿ ಒಂದನ್ನೊಂದು ತಳ್ಳುತ್ತವೆ; ಅವಧಿ {My} ಮಿಲಿಯನ್ ವರ್ಷ.","sw.iquake":"ದಾಖಲಿಸುವ ಕೇಂದ್ರದಿಂದ (ಭೂಕಂಪನಮಾಪಕ) {dist} km ದೂರದಲ್ಲಿ ಭೂಕಂಪ ಸಂಭವಿಸುತ್ತದೆ. ಅದು ಎಲ್ಲಿತ್ತು?","sw.iconvection":"ಭೂಮಿಯ ಆಳದಲ್ಲಿ ಬಿಸಿ ಶಿಲೆ ತುಂಬಾ ನಿಧಾನವಾಗಿ ಮೇಲೇರುತ್ತದೆ, ತಣ್ಣನೆಯ ಶಿಲೆ ಇಳಿಯುತ್ತದೆ; ಇದು ಫಲಕಗಳನ್ನು ವರ್ಷಕ್ಕೆ {v} cm ಹೊತ್ತೊಯ್ಯುತ್ತದೆ.","sw.dlayers":"ಭೂಮಿಗೆ <b>ಪದರಗಳಿವೆ</b>: ತೆಳು ಶಿಲಾ ಭೂಕವಚ, ತುಂಬಾ ನಿಧಾನವಾಗಿ ಹರಿಯುವ ಬಿಸಿ ಮ್ಯಾಂಟಲ್, ದ್ರವ ಹೊರ ಕೇಂದ್ರ, ಘನ ಒಳ ಕೇಂದ್ರ. S-ತರಂಗಗಳು ದ್ರವದ ಮೂಲಕ ಸಾಗಲಾರವು.","sw.ddrift":"ಭೂಮಿಯ ಹೊರ ಚಿಪ್ಪು ಸರಿಯುವ <b>ಫಲಕಗಳಾಗಿ</b> ಒಡೆದಿದೆ. ಬಹಳ ಹಿಂದೆ ಎಲ್ಲಾ ಖಂಡಗಳು ಒಂದೇ ಮಹಾಖಂಡ <b>ಪ್ಯಾಂಜಿಯಾ</b> ಆಗಿ ಸೇರಿದ್ದವು; ಎರಡೂ ಕಡೆಯ ಅದೇ ಪಳೆಯುಳಿಕೆಗಳು ಇದನ್ನು ತೋರಿಸುತ್ತವೆ.","sw.dspreading":"ಏಣಿನಲ್ಲಿ ಶಿಲಾಪಾಕ (ಕರಗಿದ ಶಿಲೆ) ಮೇಲೇರಿ, ತಣ್ಣಗಾಗಿ ಹೊಸ ಕವಚವಾಗಿ, ಫಲಕಗಳನ್ನು ದೂರ ತಳ್ಳುತ್ತದೆ: <b>ಸಮುದ್ರತಳ ಹರಡುವಿಕೆ</b>. ಏಣಿನಿಂದ ಎಷ್ಟು ದೂರವೋ ಶಿಲೆ ಅಷ್ಟು ಹಳೆಯದು.","sw.dboundaries":"ಫಲಕಗಳು ಸೇರುವಲ್ಲಿ ಅವು ದೂರ ಸರಿಯಬಹುದು, ಪಕ್ಕದಲ್ಲಿ ಜಾರಬಹುದು, ಅಥವಾ <b>ಡಿಕ್ಕಿ ಹೊಡೆಯಬಹುದು</b>. ಡಿಕ್ಕಿ ಶಿಲೆಯನ್ನು ಮಡಿಸಿ ಪರ್ವತಗಳಾಗಿ ಎತ್ತುತ್ತದೆ, ಹಿಮಾಲಯದಂತೆ.","sw.dquake":"ಶಿಲೆ ಥಟ್ಟನೆ ಮುರಿದು ಎರಡು ಬಗೆಯ ತರಂಗಗಳನ್ನು ಕಳುಹಿಸುತ್ತದೆ. ವೇಗದ <b>P-ತರಂಗಗಳು</b> ಮೊದಲು ಬರುತ್ತವೆ, ನಿಧಾನದ <b>S-ತರಂಗಗಳು</b> ನಂತರ. ಅವುಗಳ ನಡುವಿನ ಅಂತರ ದೂರವನ್ನು ಹೇಳುತ್ತದೆ.","sw.dconvection":"ಈ ನಿಧಾನ ಕಲಕುವಿಕೆಯೇ <b>ಸಂವಹನ</b>, ಪಾತ್ರೆಯಲ್ಲಿ ಬಿಸಿಯಾಗುವ ಸಾರಿನಂತೆ: ಬಿಸಿಯದು ಮೇಲೆ, ತಣ್ಣನೆಯದು ಕೆಳಗೆ, ದೊಡ್ಡ ಸುತ್ತುಗಳಲ್ಲಿ.","sw.age":"ಇಲ್ಲಿ ಸಮುದ್ರತಳದ ವಯಸ್ಸು = {dist} km ÷ ({v} × 10 km ಪ್ರತಿ ಮಿಲಿಯನ್ ವರ್ಷಕ್ಕೆ) ≈ <b>{age} ಮಿಲಿಯನ್ ವರ್ಷ</b>.","sw.noSpread":"ಹರಡುವಿಕೆ ಇಲ್ಲದಿದ್ದರೆ ಹೊಸ ತಳ ಉಂಟಾಗುವುದಿಲ್ಲ.","sw.perSec":"ಆದ್ದರಿಂದ ತಡದ ಪ್ರತಿ ಸೆಕೆಂಡು ಸುಮಾರು 8.4 km ದೂರ: {lag} × 8.4 ≈ {km} km. ಮೂರು ಕೇಂದ್ರಗಳು ಸೇರಿ ಸರಿಯಾದ ಜಾಗ ಕಂಡುಹಿಡಿಯುತ್ತವೆ.","sw.tryDist":"ಪ್ರಯತ್ನಿಸಿ: ದೂರದ ಸ್ಲೈಡರ್ ಸರಿಸಿ, S − P ತಡ ಹೆಚ್ಚುವುದನ್ನು ನೋಡಿ.","sw.trySpeed":"ಪ್ರಯತ್ನಿಸಿ: ವೇಗ ಅಥವಾ ಕಾಲದ ಸ್ಲೈಡರ್ ಸರಿಸಿ, ಸರಿದ ದೂರ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.",
  "name":"ಫಲಕ ಭೂ ಚಲನೆ: ಭೂಮಿಯ ಪದರಗಳು, ಸರಿಯುವ ಖಂಡಗಳು, ಭೂಕಂಪ, ಜ್ವಾಲಾಮುಖಿ",
  "fsub":"d = ಫಲಕ ಸರಿದ ದೂರ, v = ವೇಗ (ವರ್ಷಕ್ಕೆ cm), t = ಕಾಲ (ವರ್ಷಕ್ಕೆ 1 cm ದರದಲ್ಲಿ 10 ಲಕ್ಷ ವರ್ಷ = 10 km); ಭೂಕವಚದಲ್ಲಿ P-ತರಂಗ ≈ 6 km/s, S-ತರಂಗ ≈ 3.5 km/s",
  "idea":"ಭೂಮಿಗೆ ಪದರಗಳಿವೆ: ತೆಳು ಶಿಲಾ ಭೂಕವಚ, ತುಂಬಾ ನಿಧಾನವಾಗಿ ಹರಿಯುವ ಬಿಸಿ ಘನ ಕವಚ (ಮ್ಯಾಂಟಲ್), ದ್ರವ ಹೊರ ಕೇಂದ್ರ, ಘನ ಒಳ ಕೇಂದ್ರ. ಭೂಕವಚ ಮತ್ತು ಮ್ಯಾಂಟಲ್‌ನ ಮೇಲ್ಭಾಗ ಫಲಕಗಳಾಗಿ ಒಡೆದಿವೆ; ಮ್ಯಾಂಟಲ್‌ನ ನಿಧಾನ ಸಂವಹನ ಅವನ್ನು ವರ್ಷಕ್ಕೆ ಕೆಲವು ಸೆಂಟಿಮೀಟರ್ ಸರಿಸುತ್ತದೆ. ಫಲಕಗಳು ಸೇರುವಲ್ಲಿ ಪರ್ವತಗಳು ಏಳುತ್ತವೆ, ಸಾಗರಗಳು ತೆರೆಯುತ್ತವೆ, ಭೂಕಂಪ ಮತ್ತು ಜ್ವಾಲಾಮುಖಿಗಳು ಸಂಭವಿಸುತ್ತವೆ.",
  "p.v":"ವರ್ಷಕ್ಕೆ ಫಲಕದ ವೇಗ","p.My":"ಕಾಲ (ಮಿಲಿಯನ್ ವರ್ಷ)","p.dist":"ದೂರ (ಭೂಕಂಪ ಅಥವಾ ಏಣಿನವರೆಗೆ)",
  "ex.layers":"🌍 ಭೂಮಿಯ ಪದರಗಳು ಮತ್ತು ಭೂಕಂಪನ ತರಂಗಗಳು","ex.drift":"🧩 ಖಂಡಗಳ ಸರಿಯುವಿಕೆ: ಸಾಕ್ಷ್ಯಗಳು","ex.spreading":"🌊 ಸಮುದ್ರತಳ ಹರಡುವಿಕೆ ಮತ್ತು ಶಿಲೆಗಳ ವಯಸ್ಸು","ex.boundaries":"⛰️ ಫಲಕ ಗಡಿಗಳು ಮತ್ತು ಪರ್ವತಗಳು","ex.quake":"🌐 ಭೂಕಂಪ: ಅಧಿಕೇಂದ್ರ ಪತ್ತೆ","ex.convection":"🔥 ಮ್ಯಾಂಟಲ್ ಸಂವಹನ ಫಲಕಗಳನ್ನು ಸರಿಸುತ್ತದೆ",
  "v.D":"ಸರಿದ ದೂರ","v.hum":"80 ವರ್ಷದ ಜೀವಿತದಲ್ಲಿ ಸರಿತ","v.tp":"P-ತರಂಗ ತಲುಪುವ ಸಮಯ","v.ts":"S-ತರಂಗ ತಲುಪುವ ಸಮಯ","v.lag":"S − P ತಡ","v.age":"ಅಲ್ಲಿ ಸಮುದ್ರತಳದ ವಯಸ್ಸು (ಮಿಲಿಯನ್ ವರ್ಷ)",
  "t1":"{My} ಮಿಲಿಯನ್ ವರ್ಷ ವರ್ಷಕ್ಕೆ {v} cm (ಉಗುರು ಬೆಳೆಯುವಷ್ಟು) ಸರಿದರೆ ಫಲಕ {D} km ಸಾಗುತ್ತದೆ. {dist} km ದೂರದ ಭೂಕಂಪ ಕಳುಹಿಸುವ P-ತರಂಗಗಳು {tp} s ನಲ್ಲಿ, S-ತರಂಗಗಳು {ts} s ನಲ್ಲಿ, {lag} s ತಡವಾಗಿ ತಲುಪುತ್ತವೆ.",
  "t2.layers":"ಒಳಭಾಗ ಹೇಗೆ ತಿಳಿಯುತ್ತದೆ: ಭೂಕಂಪನ ತರಂಗಗಳು ಬೇರೆ ಬೇರೆ ಪದರಗಳಲ್ಲಿ ಬಾಗಿ ವೇಗ ಬದಲಿಸುತ್ತವೆ. S-ತರಂಗಗಳು ದ್ರವದಲ್ಲಿ ಸಾಗಲಾರವು, ಆದ್ದರಿಂದ ಭೂಮಿಯ ಆಚೆ ಕಡೆ ಮಾಯವಾಗುತ್ತವೆ (ನೆರಳು ವಲಯ): ಹೊರ ಕೇಂದ್ರ ದ್ರವವಾಗಿರಬೇಕು.",
  "t3.layers":"ಕೇಳಿ: ಭೂಮಿ ಒಂದು ಸೇಬು ಆಗಿದ್ದರೆ ಸಿಪ್ಪೆಗೆ ಹೋಲಿಸಿ ಭೂಕವಚ ಎಷ್ಟು ದಪ್ಪ? (ಇನ್ನೂ ತೆಳು: 6371 km ನಲ್ಲಿ ಸುಮಾರು 35 km.)",
  "t4.layers":"ಭೂಕವಚ: 5–70 km; ಮ್ಯಾಂಟಲ್: 2900 km ವರೆಗೆ; ಹೊರ ಕೇಂದ್ರ (ದ್ರವ ಕಬ್ಬಿಣ, ನಿಕಲ್): 5150 km ವರೆಗೆ; ಒಳ ಕೇಂದ್ರ (ಘನ): 6371 km ವರೆಗೆ, ಬಹುತೇಕ ಸೂರ್ಯನ ಮೇಲ್ಮೈಯಷ್ಟು ಬಿಸಿ.",
  "t2.drift":"ವೆಗ್ನರ್ ಸಾಕ್ಷ್ಯಗಳು (1912): ದಕ್ಷಿಣ ಅಮೆರಿಕ ಮತ್ತು ಆಫ್ರಿಕಾದ ತೀರಗಳು ಒಗಟಿನ ತುಂಡುಗಳಂತೆ ಹೊಂದುತ್ತವೆ; ಸಾಗರಗಳಿಂದ ಬೇರ್ಪಟ್ಟ ಖಂಡಗಳಲ್ಲಿ ಅದೇ ಪಳೆಯುಳಿಕೆಗಳು (ಮೀಸೊಸಾರಸ್, ಗ್ಲಾಸೊಪ್ಟೆರಿಸ್), ಅದೇ ಶಿಲಾ ಪದರಗಳಿವೆ; ಇಂದಿನ ಉಷ್ಣವಲಯಗಳಲ್ಲಿ, ಭಾರತದಲ್ಲೂ, ಪ್ರಾಚೀನ ಹಿಮನದಿಯ ಗೀರುಗಳಿವೆ.",
  "t3.drift":"ಕೇಳಿ: ಗ್ಲಾಸೊಪ್ಟೆರಿಸ್ ಪಳೆಯುಳಿಕೆಗಳು ಭಾರತ, ಆಫ್ರಿಕಾ, ದಕ್ಷಿಣ ಅಮೆರಿಕ, ಆಸ್ಟ್ರೇಲಿಯಾ, ಅಂಟಾರ್ಕ್ಟಿಕಾದಲ್ಲಿ ಸಿಗುತ್ತವೆ. ಅದರ ಬೀಜಗಳು ಸಾವಿರಾರು km ಸಾಗರ ದಾಟಿರಬಹುದೇ? ಉತ್ತಮ ವಿವರಣೆ ಯಾವುದು?",
  "t4.drift":"ಸುಮಾರು 20 ಕೋಟಿ ವರ್ಷಗಳ ಹಿಂದೆ ಎಲ್ಲ ಖಂಡಗಳು ಪ್ಯಾಂಜಿಯಾ ಎಂಬ ಒಂದೇ ಮಹಾಖಂಡವಾಗಿದ್ದವು. ಭಾರತ ಗೊಂಡ್ವಾನಾದಿಂದ ಬೇರ್ಪಟ್ಟು ಉತ್ತರಕ್ಕೆ ಸರಿದು ಸುಮಾರು 5 ಕೋಟಿ ವರ್ಷಗಳ ಹಿಂದೆ ಏಷ್ಯಾಕ್ಕೆ ಡಿಕ್ಕಿ ಹೊಡೆಯಿತು.",
  "t2.spreading":"ಸಮುದ್ರತಳ ಹೇಗೆ ಬೆಳೆಯುತ್ತದೆ: ಮಧ್ಯ-ಸಾಗರ ಏಣುಗಳಲ್ಲಿ ಶಿಲಾಪಾಕ ಮೇಲೇರಿ ತಣ್ಣಗಾಗಿ ಹೊಸ ಕವಚವಾಗಿ ಫಲಕಗಳನ್ನು ದೂರ ತಳ್ಳುತ್ತದೆ. ತಣ್ಣಗಾಗುವ ಶಿಲೆ ಭೂಮಿಯ ಕಾಂತಕ್ಷೇತ್ರವನ್ನು ದಾಖಲಿಸುತ್ತದೆ; ಅದು ಆಗಾಗ ತಿರುವು ಪಡೆಯುವುದರಿಂದ ಏಣಿನ ಎರಡೂ ಕಡೆ ಹೊಂದುವ ಪಟ್ಟಿಗಳಾಗುತ್ತವೆ.",
  "t3.spreading":"ಕೇಳಿ: ಖಂಡಗಳಲ್ಲಿ 400 ಕೋಟಿ ವರ್ಷದ ಶಿಲೆಗಳಿರುವಾಗ ಅತಿ ಹಳೆಯ ಸಮುದ್ರತಳ ಸುಮಾರು 18 ಕೋಟಿ ವರ್ಷದ್ದೇ ಏಕೆ? (ಹಳೆಯ ಸಾಗರ ಕವಚ ಕಂದಕಗಳಲ್ಲಿ ಮ್ಯಾಂಟಲ್‌ಗೆ ಮುಳುಗುತ್ತದೆ.)",
  "t4.spreading":"ಕೊರೆದು ಅಳೆದ ಶಿಲೆಗಳ ವಯಸ್ಸು ಏಣಿನಿಂದ ದೂರ ಹೋದಂತೆ ಎರಡೂ ಕಡೆ ಕ್ರಮವಾಗಿ ಹೆಚ್ಚುತ್ತದೆ: ಫಲಕ ಚಲನೆಗೆ ಬಲವಾದ ಸಾಕ್ಷ್ಯ. ಐಸ್‌ಲ್ಯಾಂಡ್ ಮಧ್ಯ-ಅಟ್ಲಾಂಟಿಕ್ ಏಣಿನ ಮೇಲಿದೆ.",
  "t2.boundaries":"ಫಲಕಗಳು ಮೂರು ರೀತಿ ಸೇರುತ್ತವೆ: ದೂರ ಸರಿಯುವುದು (ಅಪಸರಣ: ಬಿರುಕು ಕಣಿವೆ, ಏಣು), ಡಿಕ್ಕಿ (ಅಭಿಸರಣ: ಕಂದಕ, ಜ್ವಾಲಾಮುಖಿ, ಹಿಮಾಲಯದಂತಹ ಮಡಿಕೆ ಪರ್ವತ), ಪಕ್ಕದಲ್ಲಿ ಜಾರುವುದು (ರೂಪಾಂತರ: ಸ್ಯಾನ್ ಆಂಡ್ರಿಯಾಸ್ ಭ್ರಂಶ).",
  "t3.boundaries":"ಕೇಳಿ: ಹಿಮಾಲಯ ಈಗಲೂ ವರ್ಷಕ್ಕೆ ಕೆಲವು ಮಿಲಿಮೀಟರ್ ಏರುತ್ತಿದೆ. ಯಾವ ಎರಡು ಫಲಕಗಳು ಡಿಕ್ಕಿ ಹೊಡೆಯುತ್ತಿವೆ? ಎವರೆಸ್ಟ್ ಶಿಖರದ ಬಳಿ ಸಮುದ್ರ ಜೀವಿಗಳ ಪಳೆಯುಳಿಕೆಗಳು ಏಕೆ?",
  "t4.boundaries":"ಪೂರ್ವ ಆಫ್ರಿಕಾದ ಬಿರುಕು ಕಣಿವೆ ಒಂದು ಖಂಡ ಒಡೆಯುತ್ತಿರುವುದು; ಮರಿಯಾನಾ ಕಂದಕ (11 km ಆಳ) ಒಂದು ಫಲಕ ಇನ್ನೊಂದರ ಕೆಳಗೆ ನುಗ್ಗುವ ಸ್ಥಳ.",
  "t2.quake":"ಭೂಕಂಪ ಏಕೆ: ಫಲಕಗಳು ಸಿಕ್ಕಿಹಾಕಿಕೊಂಡಲ್ಲಿ ಒತ್ತಡ ಹೆಚ್ಚಿ ಶಿಲೆ ಥಟ್ಟನೆ ಜಾರುತ್ತದೆ. ತರಂಗಗಳು ನಾಭಿಯಿಂದ ಹರಡುತ್ತವೆ; ಅದರ ನೇರ ಮೇಲಿನ ಮೇಲ್ಮೈ ಬಿಂದು ಅಧಿಕೇಂದ್ರ. P-ತರಂಗ ಮೊದಲು, S-ತರಂಗ ನಂತರ; ತಡ ದೂರವನ್ನು ತಿಳಿಸುತ್ತದೆ.",
  "t3.quake":"ಕೇಳಿ: ಮೂರು ಕೇಂದ್ರಗಳಿಗೆ ಭೂಕಂಪದಿಂದ ತಮ್ಮ ದೂರ ಗೊತ್ತು. ನಕ್ಷೆಯ ಮೇಲೆ ವೃತ್ತಗಳಿಂದ ಅಧಿಕೇಂದ್ರ ಹೇಗೆ ಕಂಡುಹಿಡಿಯುತ್ತೀರಿ? (ತ್ರಿಕೋಣೀಕರಣ.)",
  "t4.quake":"ಹೆಚ್ಚಿನ ಭೂಕಂಪ ಮತ್ತು ಜ್ವಾಲಾಮುಖಿಗಳು ಫಲಕಗಳ ಅಂಚುಗಳಲ್ಲಿವೆ, ಪೆಸಿಫಿಕ್ ಅಗ್ನಿ ವಲಯ, ಹಿಮಾಲಯ ಪಟ್ಟಿಯಂತೆ. ಭಾರತದ ಹೆಚ್ಚಿನ ಅಪಾಯ ವಲಯಗಳಲ್ಲಿ ಹಿಮಾಲಯ ಮತ್ತು ಈಶಾನ್ಯ; ಅಮೆರಿಕದಲ್ಲಿ ಕ್ಯಾಲಿಫೋರ್ನಿಯಾ, ಅಲಾಸ್ಕಾ.",
  "t2.convection":"ಫಲಕಗಳನ್ನು ಏನು ಸರಿಸುತ್ತದೆ: ಭೂಮಿಯ ಒಳಶಾಖದಿಂದ ಬಿಸಿ ಮ್ಯಾಂಟಲ್ ಶಿಲೆ ತುಂಬಾ ನಿಧಾನವಾಗಿ ಮೇಲೇರುತ್ತದೆ, ತಣ್ಣನೆಯದು ಇಳಿಯುತ್ತದೆ, ಒಲೆಯ ಮೇಲಿನ ಪಾತ್ರೆಯ ನೀರಿನಂತೆ, ಆದರೆ ಕೋಟ್ಯಂತರ ವರ್ಷಗಳಲ್ಲಿ. ಕಂದಕಗಳಲ್ಲಿ ಮುಳುಗುವ ಫಲಕಗಳು ತಮ್ಮನ್ನು ತಾವೇ ಎಳೆಯುತ್ತವೆ ಕೂಡ.",
  "t3.convection":"ಕೇಳಿ: ಮ್ಯಾಂಟಲ್ ಘನ ಶಿಲೆ, ಆದರೂ ಹರಿಯುತ್ತದೆ. ಹಿಮನದಿ ಅಥವಾ ದಪ್ಪ ಜೇನಿನ ಬಗ್ಗೆ ಯೋಚಿಸಿ: ಘನ ವಸ್ತು ತುಂಬಾ ದೀರ್ಘ ಕಾಲದಲ್ಲಿ ಹೇಗೆ ಚಲಿಸಬಲ್ಲದು?",
  "t4.convection":"ಅದೇ ಒಳಶಾಖ ಜ್ವಾಲಾಮುಖಿ ಮತ್ತು ಬಿಸಿನೀರಿನ ಬುಗ್ಗೆಗಳನ್ನು ನಡೆಸುತ್ತದೆ, ಹೊರ ಕೇಂದ್ರವನ್ನು ದ್ರವವಾಗಿಡುತ್ತದೆ; ಅದರಿಂದ ಭೂಮಿಯ ಕಾಂತಕ್ಷೇತ್ರ ಉಂಟಾಗುತ್ತದೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: ಫಲಕಗಳು {My} ಮಿಲಿಯನ್ ವರ್ಷ ವರ್ಷಕ್ಕೆ {v} cm ಸರಿಯುತ್ತವೆ, ಒಂದು ಕೇಂದ್ರದಿಂದ {dist} km ದೂರದಲ್ಲಿ ಭೂಕಂಪ. ಫಲಕಗಳು ಎಷ್ಟು ಸರಿಯುತ್ತವೆ? P-ತರಂಗದ ಎಷ್ಟು ಸಮಯದ ನಂತರ S-ತರಂಗ ತಲುಪುತ್ತದೆ?",
  "s1a":"d = {v} cm × {My} ಮಿಲಿಯನ್ ವರ್ಷ = {D} km","a1":"{D} km; S − P ತಡ = {lag} s",
  "q2":"ಅಟ್ಲಾಂಟಿಕ್ ಸಾಗರ ವರ್ಷಕ್ಕೆ ಸುಮಾರು 2.5 cm ಅಗಲವಾಗುತ್ತದೆ. {n} ವರ್ಷಗಳ ನಂತರ ಎಷ್ಟು ಹೆಚ್ಚು ಅಗಲ?",
  "q3":"ಭೂಕಂಪಮಾಪಕ S-ತರಂಗ P-ತರಂಗಕ್ಕಿಂತ {L} s ನಂತರ ಬಂದದ್ದನ್ನು ತೋರಿಸುತ್ತದೆ. ಭೂಕಂಪ ಸುಮಾರು ಎಷ್ಟು ದೂರದಲ್ಲಿತ್ತು?",
  "s3a":"ದೂರ ≈ 8.4 km × ತಡ (P ≈ 6 km/s, S ≈ 3.5 km/s)",
  "q4":"ಒಂದು ಶಿಲಾ ಮಾದರಿ ಮಧ್ಯ-ಸಾಗರ ಏಣಿನಿಂದ {x} km ದೂರದಲ್ಲಿದೆ; ಅಲ್ಲಿ ಪ್ರತಿ ಫಲಕ ವರ್ಷಕ್ಕೆ {v} cm ದೂರ ಸರಿಯುತ್ತದೆ. ಶಿಲೆಯ ವಯಸ್ಸು ಎಷ್ಟು?",
  "s4a":"ವರ್ಷಕ್ಕೆ {v} cm = ಮಿಲಿಯನ್ ವರ್ಷಕ್ಕೆ {k} km","a4":"ಸುಮಾರು {a} ಮಿಲಿಯನ್ ವರ್ಷ",
  "c.crust":"ಭೂಕವಚ","c.mantle":"ಮ್ಯಾಂಟಲ್","c.outer":"ಹೊರ ಕೇಂದ್ರ (ದ್ರವ)","c.inner":"ಒಳ ಕೇಂದ್ರ (ಘನ)","c.quake":"ಭೂಕಂಪ","c.shadow":"S-ತರಂಗ ನೆರಳು ವಲಯ",
  "c.l1":"ಭೂಕವಚ 5–70 km","c.l2":"ಮ್ಯಾಂಟಲ್ 2900 km ವರೆಗೆ","c.l3":"ಹೊರ ಕೇಂದ್ರ 5150 km ವರೆಗೆ","c.l4":"ಒಳ ಕೇಂದ್ರ 6371 km ವರೆಗೆ","c.pw":"P-ತರಂಗ: ಘನ ಮತ್ತು ದ್ರವ ಎರಡರಲ್ಲೂ","c.sw":"S-ತರಂಗ: ಘನದಲ್ಲಿ ಮಾತ್ರ",
  "c.fossil":"ಎರಡೂ ಕಡೆ ಅದೇ ಪಳೆಯುಳಿಕೆ","c.rocks":"ಹೊಂದುವ ಶಿಲಾ ಪದರಗಳು","c.sa":"ದಕ್ಷಿಣ ಅಮೆರಿಕ","c.af":"ಆಫ್ರಿಕಾ","c.wegener":"ಪ್ಯಾಂಜಿಯಾ → ಇಂದು",
  "c.ridge":"ಮಧ್ಯ-ಸಾಗರ ಏಣು","c.agehere":"{d} km: {a} ಮಿಲಿಯನ್ ವರ್ಷ","c.stripes":"ಕಾಂತೀಯ ಪಟ್ಟಿಗಳು","c.young":"ಅತಿ ಹೊಸದು","c.oldsea":"ಹಳೆಯದು",
  "c.div":"ಅಪಸರಣ","c.divx":"ಬಿರುಕು, ಏಣು","c.conv":"ಅಭಿಸರಣ","c.convx":"ಕಂದಕ, ಪರ್ವತ","c.trans":"ರೂಪಾಂತರ","c.transx":"ಭ್ರಂಶ, ಭೂಕಂಪ","c.himal":"ಹಿಮಾಲಯ: ಭಾರತ ಏಷ್ಯಾವನ್ನು ಸಂಧಿಸುತ್ತದೆ",
  "c.focus":"ನಾಭಿ","c.epi":"ಅಧಿಕೇಂದ್ರ","c.station":"ಭೂಕಂಪಮಾಪಕ","c.lag":"S − P = {l} s","c.core2":"ಬಿಸಿ ಕೇಂದ್ರ","c.hot":"ಬಿಸಿ ಶಿಲೆ ಮೇಲೇರುತ್ತದೆ","c.cool":"ತಣ್ಣನೆಯ ಶಿಲೆ ಇಳಿಯುತ್ತದೆ"
 }
},
kw:{
  en:{law:["plate tectonics","tectonic plate","continental drift","pangaea","seafloor spreading","mid-ocean ridge","plate boundary","earth's layers","layers of the earth","mantle","seismic wave","seismograph","epicentre","epicenter","fault line","subduction"],
    ex:{layers:["earth's layers","layers of the earth","crust","mantle","outer core","inner core","seismic wave","shadow zone"],drift:["continental drift","pangaea","wegener","gondwana","fossil evidence"],spreading:["seafloor spreading","sea floor spreading","mid-ocean ridge","magnetic stripes","ocean floor age"],
      boundaries:["plate boundar","divergent","convergent","transform","himalaya","rift valley","trench","fold mountain"],quake:["epicentre","epicenter","seismograph","s-wave","p-wave","earthquake epicent"],convection:["mantle convection","convection","what moves the plates","moves tectonic plates","plates move"]},
    param:{v:["speed"]},pt:["plate tectonics","tectonic","continental drift","pangaea","seafloor spreading","sea floor spreading","mid-ocean ridge","plate boundar","epicentre","epicenter","seismograph","mantle convection","earth's layers","layers of the earth"]},
  es:{law:["tectónica de placas","placas tectónicas","deriva continental","pangea","expansión del fondo oceánico","dorsal","límite de placas","capas de la tierra","manto","ondas sísmicas","sismógrafo","epicentro"],
    ex:{layers:["capas de la tierra","corteza","manto","núcleo","ondas sísmicas"],drift:["deriva continental","pangea","wegener","gondwana"],spreading:["expansión del fondo","dorsal","bandas magnéticas"],boundaries:["límite de placas","divergente","convergente","transformante","himalaya","fosa"],quake:["epicentro","sismógrafo","onda s","onda p"],convection:["convección del manto","corrientes de convección"]},
    pt:["tectónica de placas","deriva continental","pangea","dorsal","epicentro","sismógrafo","capas de la tierra"]},
  hi:{law:["प्लेट विवर्तनिकी","विवर्तनिक प्लेट","महाद्वीपीय विस्थापन","पैंजिया","समुद्र-तल प्रसरण","समुद्र तल प्रसरण","मध्य-महासागरीय कटक","पृथ्वी की परत","भूपर्पटी","प्रावार","भूकंपीय तरंग","भूकंपमापी","अधिकेंद्र"],
    ex:{layers:["पृथ्वी की परत","भूपर्पटी","प्रावार","क्रोड","भूकंपीय तरंग"],drift:["महाद्वीपीय विस्थापन","पैंजिया","वेगनर","गोंडवाना"],spreading:["समुद्र-तल प्रसरण","समुद्र तल प्रसरण","कटक"],boundaries:["प्लेट सीमा","अपसारी","अभिसारी","रूपांतर","हिमालय"],quake:["अधिकेंद्र","भूकंपमापी","भूकंप का"],convection:["संवहन धारा","प्रावार संवहन"]},
    pt:["प्लेट विवर्तनिकी","महाद्वीपीय विस्थापन","पैंजिया","समुद्र-तल प्रसरण","अधिकेंद्र","भूकंपमापी","पृथ्वी की परत"]},
  te:{law:["ఫలక విరూపణ","భూ ఫలక","ఖండ చలన","పాంజియా","సముద్రతల విస్తరణ","మధ్య-సముద్ర శిఖర","భూమి పొరలు","భూపటల","ప్రావార","భూకంప తరంగ","భూకంపలేఖిని","అధికేంద్ర"],
    ex:{layers:["భూమి పొరలు","భూపటల","ప్రావార","కేంద్రక","భూకంప తరంగ"],drift:["ఖండ చలన","పాంజియా","వెజెనర్","గోండ్వానా"],spreading:["సముద్రతల విస్తరణ","శిఖర"],boundaries:["ఫలక సరిహద్దు","అపసారి","అభిసారి","హిమాలయ"],quake:["అధికేంద్ర","భూకంపలేఖిని"],convection:["సంవహన","ప్రావార సంవహన"]},
    pt:["ఫలక విరూపణ","ఖండ చలన","పాంజియా","సముద్రతల విస్తరణ","అధికేంద్ర","భూకంపలేఖిని","భూమి పొరలు"]},
  ta:{law:["தட்டுப் புவியமைப்பியல்","புவித்தட்டு","கண்ட நகர்வு","பாஞ்சியா","கடல்தளப் பரவல்","நடுக்கடல் முகடு","தட்டு எல்லை","பூமியின் அடுக்கு","மேலோடு","கவசம்","நில அதிர்வு அலை","நில அதிர்வுமானி","மேல்மைய"],
    ex:{layers:["பூமியின் அடுக்கு","மேலோடு","கவசம்","உட்கரு","நில அதிர்வு அலை"],drift:["கண்ட நகர்வு","பாஞ்சியா","வெஜனர்","கோண்ட்வானா"],spreading:["கடல்தளப் பரவல்","நடுக்கடல் முகடு","கடல் முகடு"],boundaries:["தட்டு எல்லை","விரிவு எல்லை","குவிவு எல்லை","இமயமலை"],quake:["மேல்மைய","நில அதிர்வுமானி"],convection:["வெப்பச்சலன","கவச வெப்பச்சலன"]},
    pt:["தட்டுப் புவியமைப்பியல்","கண்ட நகர்வு","பாஞ்சியா","கடல்தளப் பரவல்","தட்டு எல்லை","மேல்மைய","நில அதிர்வுமானி","பூமியின் அடுக்கு"]},
  kn:{law:["ಫಲಕ ಭೂ ಚಲನೆ","ಭೂಫಲಕ","ಖಂಡಗಳ ಸರಿಯುವಿಕೆ","ಪ್ಯಾಂಜಿಯಾ","ಸಮುದ್ರತಳ ಹರಡುವಿಕೆ","ಮಧ್ಯ-ಸಾಗರ ಏಣು","ಫಲಕ ಗಡಿ","ಭೂಮಿಯ ಪದರ","ಭೂಕವಚ","ಮ್ಯಾಂಟಲ್","ಭೂಕಂಪನ ತರಂಗ","ಭೂಕಂಪಮಾಪಕ","ಅಧಿಕೇಂದ್ರ"],
    ex:{layers:["ಭೂಮಿಯ ಪದರ","ಭೂಕವಚ","ಮ್ಯಾಂಟಲ್","ಕೇಂದ್ರ","ಭೂಕಂಪನ ತರಂಗ"],drift:["ಖಂಡಗಳ ಸರಿಯುವಿಕೆ","ಪ್ಯಾಂಜಿಯಾ","ವೆಗ್ನರ್","ಗೊಂಡ್ವಾನಾ"],spreading:["ಸಮುದ್ರತಳ ಹರಡುವಿಕೆ","ಏಣು"],boundaries:["ಫಲಕ ಗಡಿ","ಅಪಸರಣ","ಅಭಿಸರಣ","ಹಿಮಾಲಯ"],quake:["ಅಧಿಕೇಂದ್ರ","ಭೂಕಂಪಮಾಪಕ"],convection:["ಸಂವಹನ","ಮ್ಯಾಂಟಲ್ ಸಂವಹನ"]},
    pt:["ಫಲಕ ಭೂ ಚಲನೆ","ಖಂಡಗಳ ಸರಿಯುವಿಕೆ","ಪ್ಯಾಂಜಿಯಾ","ಸಮುದ್ರತಳ ಹರಡುವಿಕೆ","ಅಧಿಕೇಂದ್ರ","ಭೂಕಂಪಮಾಪಕ","ಭೂಮಿಯ ಪದರ"]}
}
});
})(window.TB);
