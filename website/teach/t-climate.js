// Weather & Climate (climate zones, ocean currents and the Coriolis effect, altitude and coasts, weather vs climate, climate change) —
// STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and 6 languages. Run teach-manifest.js after edits.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,pick}=TB;
const ID='climate', tx=TB.tr(ID);
// A teaching model, not a forecast: yearly mean at sea level T ≈ 27 °C − 0.0071 × latitude²; −6.5 °C per km of height; the yearly swing between the
// warmest and coldest month grows with latitude and with distance from the sea. Warming record: global surface temperature above 1850–1900 (rounded, WMO/IPCC).
const TAU=Math.PI*2, REC=[[1880,0],[1900,-0.05],[1920,0.05],[1940,0.25],[1960,0.25],[1980,0.45],[2000,0.75],[2010,0.95],[2020,1.25],[2024,1.5]];
const zone=(lat,el)=>el>=2500?'high':lat<23.5?'trop':lat<35?'sub':lat<60?'temp':'polar';
const noise=i=>{ const x=Math.sin(i*12.9898)*43758.5453; return (x-Math.floor(x))*2-1; };
const MO=['J','F','M','A','M','J','J','A','S','O','N','D'];
TB.topic({
id:ID, subj:'bio', tab:'earth', ord:48.3, short:'T ≈ 27 − 0.0071 φ² − 6.5 h',
hint:['angle'],
route:[{kw:'cl',s:12}],
formula:'T ≈ 27 °C − 0.0071 × φ² − 6.5 °C/km × h',
params:{ lat:{l:'p.lat',u:'°',min:0,max:80,step:1}, el:{l:'p.el',u:'m',min:0,max:5000,step:50}, k:{l:'p.k',u:'km',min:0,max:1500,step:10} },
examples:[
  {id:'zones',set:{lat:23,el:0,k:300}},
  {id:'weather',set:{lat:28,el:200,k:1000}},
  {id:'ocean',set:{lat:40,el:0,k:0}},
  {id:'mountain',set:{lat:11,el:2200,k:350}},
  {id:'change',set:{lat:20,el:0,k:500}}
],
calc(p){ const lat=clamp(+p.lat||0,0,90), el=clamp(+p.el||0,0,9000), k=clamp(+p.k||0,0,5000);
  const T0=27-0.0071*lat*lat, T=T0-6.5*el/1000, rng=3+0.5*lat*(0.35+0.65*Math.min(1,k/1000));
  return {lat,el,k,T0,T,rng,hot:T+rng/2,cold:T-rng/2,z:zone(lat,el),sun:Math.cos(lat*RAD)*100}; },
vals(p,r,ex){ return [[tx('p.lat'),fmt(r.lat)+'°'],[tx('p.el'),fmt(r.el)+' m'],[tx('p.k'),fmt(r.k)+' km'],[tx('v.T'),fmt(r.T,1)+' °C'],[tx('v.hot'),fmt(r.hot,1)+' °C'],[tx('v.cold'),fmt(r.cold,1)+' °C'],[tx('v.z'),tx('z.'+r.z)],[tx('v.sun'),fmt(r.sun,0)+' %']]; },
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const S=(k,v)=>tx('sw.'+k,v), lat=fmt(r.lat), el=fmt(r.el), km=fmt(r.el/1000,2), k=fmt(r.k), T0=fmt(r.T0,1), T=fmt(r.T,1), z=tx('z.'+r.z), id=ex.id, out=[];
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and the board's zone name are filled in with {placeholders}.
  out.push(S('i_'+id,{lat,el,k}));
  out.push(S(id==='weather'?'wx':id==='change'?'cc':'why'));
  out.push(S('model',{lat,T0})+' '+(r.el>0?S('climb',{km,T0,d:fmt(6.5*r.el/1000,1),T}):S('avg')));
  out.push(S(r.k>=500?'hcFar':r.k<=50?'hcNear':'hc',{h:fmt(r.hot,1),c:fmt(r.cold,1),z}));
  out.push(S(id==='mountain'?'tryH':id==='ocean'||id==='weather'?'tryK':'tryLat'));
  return out; },
talk(p,r,ex){ return [tx('t1',{lat:fmt(r.lat),el:fmt(r.el),k:fmt(r.k),T:fmt(r.T,1),h:fmt(r.hot,1),c:fmt(r.cold,1),z:tx('z.'+r.z)}),tx('t2.'+ex.id),tx('t3.'+ex.id),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, fin=t>=999, T=fin?0:t, RO=[tx('v.T')+': '+fmt(r.T,1)+' °C',tx('v.z')+': '+tx('z.'+r.z)];
  const chart=(x0,y0,w,h)=>{ c.fillStyle=THEME.panel; rr(c,x0,y0,w,h,12); c.fill(); const mn=Math.min(-20,r.cold-5), mx=Math.max(40,r.hot+5), Y=v=>y0+h-30-(v-mn)/(mx-mn)*(h-60);
    c.strokeStyle=THEME.grid; c.lineWidth=1; [-20,0,20,40].forEach(v=>{ if(v<mn||v>mx) return; c.beginPath(); c.moveTo(x0+30,Y(v)); c.lineTo(x0+w-10,Y(v)); c.stroke(); c.fillStyle=THEME.muted; c.font='700 10px '+CF; c.textAlign='right'; c.fillText(v+'°',x0+28,Y(v)+3); });
    const n=fin?12:clamp(Math.floor((t%6)/0.35)+1,1,12), bw=(w-50)/12;
    for(let m=0;m<n;m++){ const v=r.T+r.rng/2*Math.cos(TAU*(m-6.5)/12), x=x0+34+m*bw; c.fillStyle=v>=r.T?THEME.force:THEME.vel; const y=Y(v), y0b=Y(Math.max(mn,0)); c.fillRect(x,Math.min(y,y0b),bw-4,Math.max(2,Math.abs(y0b-y)));
      c.fillStyle=THEME.muted; c.font='700 10px '+CF; c.textAlign='center'; c.fillText(MO[m],x+bw/2-2,y0+h-12); }
    c.fillStyle=THEME.ink; c.font='800 12px '+CF; c.textAlign='center'; c.fillText(tx('c.clim'),x0+w/2,y0+16,w-10); };
  if(id==='zones'){
    sky(c,W,H,'#03051a','#0b1238'); const cx=300,cy=280,R=210, Yl=d=>cy-R*Math.sin(d*RAD), half=d=>R*Math.cos(d*RAD);
    [[90,60,'#e3f2fd'],[60,35,'#81c784'],[35,23.5,'#fff176'],[23.5,-23.5,'#ff8a65'],[-23.5,-35,'#fff176'],[-35,-60,'#81c784'],[-60,-90,'#e3f2fd']].forEach(([a,b,col])=>{ c.save(); c.beginPath(); c.arc(cx,cy,R,0,TAU); c.clip(); c.fillStyle=col; c.fillRect(cx-R,Yl(a),2*R,Yl(b)-Yl(a)); c.restore(); });
    c.strokeStyle='rgba(0,0,0,0.25)'; c.beginPath(); c.arc(cx,cy,R,0,TAU); c.stroke();
    for(let i=0;i<7;i++){ const y=cy-180+i*60, f=fin?1:((T*0.4+i*0.13)%1); arrow(c,-10+f*30,y,Math.max(30,cx-Math.sqrt(Math.max(0,R*R-(y-cy)**2))-4),y,'#ffd54f',null,3); }
    const my=Yl(r.lat); c.strokeStyle='#d32f2f'; c.lineWidth=3; c.beginPath(); c.moveTo(cx-half(r.lat),my); c.lineTo(cx+half(r.lat),my); c.stroke(); c.fillStyle='#d32f2f'; c.beginPath(); c.arc(cx,my,7,0,TAU); c.fill();
    label(c,tx('z.trop'),cx,cy,'#bf360c',13); label(c,tx('z.temp'),cx,Yl(47),'#1b5e20',13); label(c,tx('z.polar'),cx,Yl(72),'#0d47a1',13); label(c,fmt(r.lat)+'° · '+tx('z.'+r.z),cx+120,my-18,THEME.gold,13);
    chart(636,150,316,370);
  } else if(id==='weather'){
    sky(c,W,H,'#e3f2fd','#ffffff'); c.fillStyle=THEME.panel; rr(c,20,60,600,440,12); c.fill();
    const mn=r.T-15, mx=r.T+15, X=d=>60+d*(540/30), Y=v=>460-(clamp(v,mn,mx)-mn)/(mx-mn)*360, n=fin?30:clamp(Math.floor((t%7)/0.2)+1,1,30);
    c.strokeStyle=THEME.grid; for(let v=Math.ceil(mn/5)*5;v<=mx;v+=5){ c.beginPath(); c.moveTo(60,Y(v)); c.lineTo(600,Y(v)); c.stroke(); c.fillStyle=THEME.muted; c.font='700 11px '+CF; c.textAlign='right'; c.fillText(v+'°',56,Y(v)+4); }
    c.strokeStyle=THEME.force; c.lineWidth=2.5; c.beginPath(); for(let d=0;d<n;d++){ const v=r.T+noise(d+1)*(3+r.rng*0.25); d?c.lineTo(X(d),Y(v)):c.moveTo(X(d),Y(v)); } c.stroke();
    for(let d=0;d<n;d++){ const v=r.T+noise(d+1)*(3+r.rng*0.25); c.fillStyle=THEME.force; c.beginPath(); c.arc(X(d),Y(v),3,0,TAU); c.fill(); }
    c.strokeStyle=THEME.vel; c.setLineDash([8,6]); c.lineWidth=3; c.beginPath(); c.moveTo(60,Y(r.T)); c.lineTo(600,Y(r.T)); c.stroke(); c.setLineDash([]);
    label(c,tx('c.wx'),180,90,THEME.force,13); label(c,tx('c.norm',{T:fmt(r.T,1)}),430,Y(r.T)-18,THEME.vel,13); c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='center'; c.fillText(tx('c.days'),330,488,500);
    chart(636,150,316,370);
  } else if(id==='ocean'){
    sky(c,W,H,'#0b3d66','#1565c0'); c.fillStyle='#4e7d3a'; c.fillRect(0,40,70,480); c.fillRect(560,40,70,480);
    const rot=fin?0:T*0.5; c.strokeStyle='rgba(255,255,255,0.25)'; c.lineWidth=2; c.beginPath(); c.ellipse(315,280,200,170,0,0,TAU); c.stroke();
    for(let i=0;i<10;i++){ const a=(i/10)*TAU+rot, x=315+200*Math.cos(a), y=280+170*Math.sin(a), warm=Math.cos(a)<0;
      arrow(c,x,y,x-26*Math.sin(a),y+26*Math.cos(a)*0.85,warm?'#ff7043':'#4fc3f7',null,4); }
    label(c,tx('c.warmc'),150,150,'#ff7043',13); label(c,tx('c.coldc'),480,420,'#4fc3f7',13); label(c,tx('c.gyre'),315,280,THEME.ink,13);
    const f=fin?1:clamp((T%4)/3,0,1); c.strokeStyle='#fff'; c.lineWidth=3; c.beginPath(); for(let k=0;k<=20;k++){ const s=k/20*f; c.lineTo(250+s*120+s*s*60,500-s*150+s*s*20); } c.stroke(); label(c,tx('c.cor'),330,505,THEME.gold,12);
    label(c,tx('c.coast',{k:fmt(r.k)}),315,60,THEME.ink,12);
    chart(636,150,316,370);
  } else if(id==='mountain'){
    sky(c,W,H,'#8fd0ff','#e3f4ff'); const base=470, top=base-clamp(r.el/5000*360,30,380);
    c.fillStyle='#1e88e5'; c.fillRect(0,base,140,70); c.fillStyle='#7cb342'; c.fillRect(140,base,500,70);
    c.fillStyle='#6d4c41'; c.beginPath(); c.moveTo(200,base); c.lineTo(380,top); c.lineTo(560,base); c.fill(); if(r.el>2500){ c.fillStyle='#fff'; c.beginPath(); c.moveTo(380-40*(r.el-2500)/2500-12,top+50); c.lineTo(380,top); c.lineTo(380+40*(r.el-2500)/2500+12,top+50); c.fill(); }
    for(let i=0;i<5;i++){ const f=fin?0.5:((T*0.3+i/5)%1), x=60+f*280, y=base-40-f*(base-top-20); c.fillStyle='rgba(255,255,255,0.9)'; c.beginPath(); c.arc(x,y,12,0,TAU); c.arc(x+14,y-4,14,0,TAU); c.fill(); }
    for(let i=0;i<8;i++){ const f=fin?0.4:((T*1.1+i/8)%1); c.strokeStyle='#1e88e5'; c.lineWidth=2; c.beginPath(); c.moveTo(250+i*12,top+40+f*120); c.lineTo(247+i*12,top+50+f*120); c.stroke(); }
    label(c,fmt(r.el)+' m · '+fmt(r.T,1)+' °C',380,top-22,THEME.gold,14); label(c,'0 m · '+fmt(r.T0,1)+' °C',120,base+30,THEME.ink,13);
    label(c,tx('c.wet'),250,base-120,THEME.vel,12); label(c,tx('c.dry'),520,base-60,'#8d6e63',12); label(c,tx('c.lapse'),380,40,THEME.ink,12);
    chart(636,150,316,370);
  } else { // change
    sky(c,W,H,'#fff8e1','#ffffff'); c.fillStyle=THEME.panel; rr(c,20,60,920,420,12); c.fill();
    const X=y=>80+(y-1880)/(2024-1880)*820, Y=v=>420-(v+0.2)/1.8*320, n=fin?REC.length:clamp(Math.floor((t%8)/0.6)+2,2,REC.length);
    c.strokeStyle=THEME.grid; [0,0.5,1,1.5].forEach(v=>{ c.beginPath(); c.moveTo(80,Y(v)); c.lineTo(900,Y(v)); c.stroke(); c.fillStyle=THEME.muted; c.font='700 11px '+CF; c.textAlign='right'; c.fillText('+'+v+' °C',76,Y(v)+4); });
    [1880,1920,1960,2000,2024].forEach(y=>{ c.fillStyle=THEME.muted; c.textAlign='center'; c.fillText(String(y),X(y),442); });
    for(let i=0;i<n;i++){ const [y,v]=REC[i]; c.fillStyle=v<0.3?'#64b5f6':v<0.8?'#ffb74d':'#e53935'; c.fillRect(X(y)-14,Math.min(Y(v),Y(0)),28,Math.max(2,Math.abs(Y(0)-Y(v)))); }
    c.fillStyle=THEME.ink; c.font='800 14px '+CF; c.textAlign='center'; c.fillText(tx('c.rec'),480,86,880); c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.fillText(tx('c.src'),480,468,880);
    label(c,tx('c.local',{T:fmt(r.T,1),T2:fmt(r.T+1.2,1)}),480,510,THEME.force,13);
    RO.length=0;
  }
  if(RO.length) readout(c,RO,640,12);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{lat:fmt(r.lat),el:fmt(r.el),k:fmt(r.k)}),steps:[`T₀ = 27 − 0.0071 × ${fmt(r.lat)}² = ${fmt(r.T0,1)} °C`,`T = ${fmt(r.T0,1)} − 6.5 × ${fmt(r.el/1000,2)} = ${fmt(r.T,1)} °C`,
    tx('s1c',{r:fmt(r.rng,1),h:fmt(r.hot,1),c:fmt(r.cold,1)})],ans:tx('a1',{T:fmt(r.T,1),h:fmt(r.hot,1),c:fmt(r.cold,1)})};
  const T2=pick([26,28,30]), h2=pick([1000,1500,2000,2200]);
  const q2={q:tx('q2',{T:T2,h:h2}),steps:[`6.5 × ${fmt(h2/1000,1)} = ${fmt(6.5*h2/1000,1)} °C`,`${T2} − ${fmt(6.5*h2/1000,1)} = ${fmt(T2-6.5*h2/1000,1)} °C`],ans:fmt(T2-6.5*h2/1000,1)+' °C'};
  const D=pick([[38,41,40,43,42],[30,33,31,35,36],[12,9,14,15,10],[25,27,24,28,26]]), m=D.reduce((a,b)=>a+b,0)/5;
  const q3={q:tx('q3',{d:D.join(', ')}),steps:[`(${D.join(' + ')}) ÷ 5 = ${fmt(m,1)} °C`,tx('s3b')],ans:tx('a3',{m:fmt(m,1)})};
  const a4=pick([24.6,25.1,26.2]), d4=pick([0.4,0.6,0.8]);
  const q4={q:tx('q4',{a:a4,b:fmt(a4+d4,1)}),steps:[`${fmt(a4+d4,1)} − ${a4} = ${fmt(d4,1)} °C`,tx('s4b',{d:fmt(d4,1),r:fmt(d4/2,1)})],ans:tx('a4',{r:fmt(d4/2,1)})};
  return [cur,q2,q3,q4];
},
// "40°" → latitude; "2200 m" → height above sea level; "300 km from the sea" → distance from the sea
parse(q,nums,setP,x){ const raw=(x.raw||'').toLowerCase();
  nums.forEach(n=>{ if(n.kind==='used') return; const m=raw.slice(n.at).match(/^-?\d+(?:\.\d+)?/), a=raw.slice(n.at+(m?m[0].length:0)).trim();
    if(n.kind==='angle'){ setP('lat',Math.abs(n.v)); n.kind='used'; return; }
    if(/^(km|किमी|కి\.మీ|கி\.மீ|ಕಿ\.ಮೀ)/.test(a)){ setP('k',n.v); n.kind='used'; return; }
    if(n.kind==='length'){ setP('el',n.v*n.f); n.kind='used'; } }); },
tests:[
  ["en","climate zones: why is it hot at the equator and cold at 70°?","zones",{"lat":70}],
  ["en","weather vs climate: a month of daily temperatures at 28°","weather",{"lat":28}],
  ["en","ocean currents and the coriolis effect: a city on the coast at 40°, 0 km from the sea","ocean",{"lat":40,"k":0}],
  ["en","mountain climate: a hill station at 2200 m, 11° north","mountain",{"el":2200,"lat":11}],
  ["en","climate change: global temperature record since 1880","change",{}],
  ["es","clima de montaña: una ciudad a 2600 m de altura","mountain",{"el":2600}],
  ["hi","मौसम और जलवायु में अंतर: अक्षांश 28°","weather",{"lat":28}],
  ["te","వాతావరణ మండలాలు: అక్షాంశం 17° వద్ద శీతోష్ణస్థితి","zones",{"lat":17}],
  ["ta","கடல் நீரோட்டங்கள், கோரியாலிஸ் விளைவு: கடலிலிருந்து 0 கி.மீ","ocean",{"k":0}],
  ["kn","ಹವಾಮಾನ ಬದಲಾವಣೆ: ಜಾಗತಿಕ ತಾಪಮಾನ ದಾಖಲೆ","change",{}]
],
i18n:{
 en:{
  "sw.i_zones":"Pick a place at latitude {lat}° (how far north or south of the equator it is), {el} m above the sea and {k} km from the coast.","sw.i_weather":"A town lies at latitude {lat}°, {el} m above the sea and {k} km inland. Today might be rainy or hot, but what is it usually like?","sw.i_ocean":"A city lies at latitude {lat}°, {k} km from the sea. The sea and its currents (rivers of moving sea water) shape its climate.","sw.i_mountain":"A hill town lies {el} m above the sea at latitude {lat}°, {k} km from the coast.","sw.i_change":"A place at latitude {lat}° has a usual climate. But the whole Earth is slowly warming.","sw.wx":"<b>Weather</b> is the air today; <b>climate</b> is the average weather over about 30 years. Climate depends mostly on latitude, height and the sea.","sw.cc":"<b>Climate change</b>: Earth's average has warmed about 1.2 °C since 1850–1900, mainly from carbon dioxide released by burning coal, oil and gas.","sw.why":"Near the equator the Sun shines more directly, so it is warmer. Air also cools about 6.5 °C for every 1000 m you climb, and the sea keeps coasts mild.","sw.model":"Our simple model: at sea level, 27 − 0.0071 × {lat} × {lat} ≈ {T0} °C.","sw.climb":"Climbing {km} km takes off 6.5 × {km}: {T0} − {d} ≈ <b>{T} °C</b> a year on average.","sw.avg":"That is the <b>yearly average</b>.","sw.hc":"The warmest month is about {h} °C and the coldest about {c} °C. This is a <b>{z}</b> climate.","sw.hcFar":"The warmest month is about {h} °C and the coldest about {c} °C: far from the sea, summers and winters are more extreme. This is a <b>{z}</b> climate.","sw.hcNear":"The warmest month is about {h} °C and the coldest about {c} °C: the nearby sea keeps them closer together. This is a <b>{z}</b> climate.","sw.tryH":"Try it: raise the height slider and watch the gold temperature label on the mountain drop.","sw.tryK":"Try it: move the distance from the sea slider and watch the warmest and coldest months spread apart.","sw.tryLat":"Try it: move the latitude slider and watch the climate zone change.",
  "name":"Weather & Climate: Zones, Ocean Currents & Climate Change",
  "fsub":"teaching model: T = yearly average temperature, φ = latitude, h = height above sea level in km; places far from the sea have hotter summers and colder winters",
  "idea":"Weather is the state of the air today; climate is the average weather of a place over about 30 years. Climate depends on latitude (how directly sunlight arrives), height, distance from the sea, winds and ocean currents. Earth's climate is now warming, mainly because of greenhouse gases released by human activities.",
  "p.lat":"latitude","p.el":"height above sea level","p.k":"distance from the sea",
  "ex.zones":"🌍 Climate zones by latitude","ex.weather":"🌦️ Weather vs climate","ex.ocean":"🌊 Ocean currents & the Coriolis effect","ex.mountain":"🏔️ Mountains, coasts & rain shadows","ex.change":"🌡️ Climate change: the warming record",
  "v.T":"yearly average (model)","v.hot":"warmest month","v.cold":"coldest month","v.z":"climate zone","v.sun":"noon sunlight vs the equator",
  "z.trop":"tropical","z.sub":"subtropical","z.temp":"temperate","z.polar":"polar","z.high":"highland (mountain)",
  "t1":"At latitude {lat}°, {el} m above the sea and {k} km from the coast, the model gives a yearly average of {T} °C, about {h} °C in the warmest month and {c} °C in the coldest: a {z} climate.",
  "t2.zones":"Why zones: near the equator the Sun is high all year, so each square metre gets strong sunlight. Toward the poles the same sunlight is spread over more ground and passes through more air, so it is colder and the seasons are stronger.",
  "t3.zones":"Ask: move the latitude from 0° to 80°. Where does the yearly swing between summer and winter grow the most, and why?",
  "t4.zones":"India stretches from tropical Kanyakumari to the cold Himalaya; the USA from tropical Hawaii and Florida to polar Alaska. Crops, houses and clothes follow the climate.",
  "t2.weather":"Weather changes from hour to hour and day to day (a hot week, a rainy day). Climate is the long-term pattern: the average and the usual range over about 30 years.",
  "t3.weather":"Ask: does one very cold week prove that the climate is cooling? What data would you need?",
  "t4.weather":"The water cycle links weather and climate: the Sun evaporates water, winds carry the vapour, and it falls as rain or snow. Monsoon rains are part of India's climate; a single storm is weather.",
  "t2.ocean":"Why currents: steady winds drag the sea surface, and Earth's rotation bends moving water and air (the Coriolis effect: to the right in the northern hemisphere, to the left in the southern), so ocean currents turn in giant loops called gyres.",
  "t3.ocean":"Ask: London and Calgary lie at about the same latitude. Why are London's winters much milder? (A warm current and winds from the sea.)",
  "t4.ocean":"The sea heats and cools slowly, so coastal cities (Mumbai, San Francisco) have mild climates; inland cities (Delhi, Chicago) have hotter summers and colder winters. Currents also carry heat from the tropics toward the poles.",
  "t2.mountain":"Why mountains are cooler: air cools about 6.5 °C for every 1000 m of height. Moist wind forced up a mountain cools, its vapour condenses and it rains on the windward side; the far side stays dry (rain shadow).",
  "t3.mountain":"Ask: the Western Ghats get heavy monsoon rain on the sea side. Why is the land just east of them much drier?",
  "t4.mountain":"Hill stations such as Shimla, Ooty and Darjeeling were built for cooler summers; in the USA, Denver is about 1600 m high. On high mountains plants change with height as they do with latitude.",
  "t2.change":"What scientists have measured: Earth's average surface temperature has risen by about 1.2 °C since 1850–1900, and the last ten years were the warmest on record. The main cause is the extra carbon dioxide and methane from burning coal, oil and gas and from clearing forests.",
  "t3.change":"Ask: why do scientists compare averages over many years instead of single hot days? What else is measured besides temperature? (Sea level, ice, ocean heat, rainfall.)",
  "t4.change":"Effects already seen: more intense heat waves and heavy rain, melting glaciers and sea ice, and rising seas. Responses include cleaner energy, efficiency, protecting forests and adapting cities and farms.",
  "q1":"On the board: latitude {lat}°, {el} m above sea level, {k} km from the sea. Use the model to estimate the yearly average, the warmest month and the coldest month.",
  "s1c":"Yearly swing ≈ {r} °C: warmest ≈ {h} °C, coldest ≈ {c} °C","a1":"about {T} °C on average; {h} °C warmest, {c} °C coldest",
  "q2":"A city by the sea has a yearly average of {T} °C. A hill station nearby is {h} m higher. Estimate its average temperature (air cools 6.5 °C per km).",
  "q3":"The daily high temperatures for one week were {d} °C. Find the average. Does this one week tell us about the climate?",
  "s3b":"Climate is the average over about 30 years; one week is weather","a3":"{m} °C; no, one week is weather, not climate",
  "q4":"A weather station's average temperature was {a} °C in the 1990s and {b} °C in the 2010s. By how much did it warm per decade?",
  "s4b":"Two decades apart: {d} ÷ 2 = {r} °C per decade","a4":"{r} °C per decade",
  "c.clim":"average month by month (model)","c.wx":"daily weather","c.norm":"climate average {T} °C","c.days":"30 days",
  "c.warmc":"warm current","c.coldc":"cold current","c.gyre":"ocean gyre","c.cor":"Coriolis: path bends right","c.coast":"{k} km from the sea",
  "c.wet":"windward: rain","c.dry":"rain shadow: dry","c.lapse":"−6.5 °C per 1000 m","c.rec":"global surface temperature above 1850–1900",
  "c.src":"rounded from global records (World Meteorological Organization, IPCC)","c.local":"your place: about {T} °C now, {T2} °C with 1.2 °C more warming"
 },
 es:{
  "sw.i_zones":"Elige un lugar a latitud {lat}° (cuánto está al norte o al sur del ecuador), a {el} m sobre el nivel del mar y a {k} km de la costa.","sw.i_weather":"Un pueblo está a latitud {lat}°, a {el} m sobre el nivel del mar y a {k} km tierra adentro. Hoy puede llover o hacer calor, pero ¿cómo es normalmente?","sw.i_ocean":"Una ciudad está a latitud {lat}°, a {k} km del mar. El mar y sus corrientes (ríos de agua de mar en movimiento) moldean su clima.","sw.i_mountain":"Un pueblo de montaña está a {el} m sobre el nivel del mar, a latitud {lat}° y a {k} km de la costa.","sw.i_change":"Un lugar a latitud {lat}° tiene un clima habitual. Pero toda la Tierra se está calentando poco a poco.","sw.wx":"El <b>tiempo</b> es cómo está el aire hoy; el <b>clima</b> es el tiempo promedio de unos 30 años. El clima depende sobre todo de la latitud, la altura y el mar.","sw.cc":"<b>Cambio climático</b>: el promedio de la Tierra se ha calentado unos 1.2 °C desde 1850–1900, sobre todo por el dióxido de carbono que sale al quemar carbón, petróleo y gas.","sw.why":"Cerca del ecuador el Sol da más de frente, así que hace más calor. El aire también se enfría unos 6.5 °C por cada 1000 m que subes, y el mar mantiene suaves las costas.","sw.model":"Nuestro modelo sencillo: al nivel del mar, 27 − 0.0071 × {lat} × {lat} ≈ {T0} °C.","sw.climb":"Subir {km} km resta 6.5 × {km}: {T0} − {d} ≈ <b>{T} °C</b> de promedio al año.","sw.avg":"Ese es el <b>promedio anual</b>.","sw.hc":"El mes más cálido ronda los {h} °C y el más frío los {c} °C. Corresponde a la zona climática <b>{z}</b>.","sw.hcFar":"El mes más cálido ronda los {h} °C y el más frío los {c} °C: lejos del mar, los veranos y los inviernos son más extremos. Corresponde a la zona climática <b>{z}</b>.","sw.hcNear":"El mes más cálido ronda los {h} °C y el más frío los {c} °C: el mar cercano los mantiene más parecidos. Corresponde a la zona climática <b>{z}</b>.","sw.tryH":"Pruébalo: sube el control de la altura y mira cómo baja la etiqueta dorada de temperatura en la montaña.","sw.tryK":"Pruébalo: mueve el control de la distancia al mar y mira cómo se separan el mes más cálido y el más frío.","sw.tryLat":"Pruébalo: mueve el control de la latitud y mira cómo cambia la zona climática.",
  "name":"Tiempo y clima: zonas, corrientes marinas y cambio climático",
  "fsub":"modelo de aula: T = temperatura media anual, φ = latitud, h = altura sobre el mar en km; los lugares lejos del mar tienen veranos más calurosos e inviernos más fríos",
  "idea":"El tiempo es el estado del aire hoy; el clima es el tiempo medio de un lugar durante unos 30 años. El clima depende de la latitud (lo directa que llega la luz), la altura, la distancia al mar, los vientos y las corrientes marinas. El clima de la Tierra se está calentando, sobre todo por los gases de efecto invernadero de las actividades humanas.",
  "p.lat":"latitud","p.el":"altura sobre el nivel del mar","p.k":"distancia al mar",
  "ex.zones":"🌍 Zonas climáticas por latitud","ex.weather":"🌦️ Tiempo frente a clima","ex.ocean":"🌊 Corrientes marinas y efecto Coriolis","ex.mountain":"🏔️ Montañas, costas y sombra de lluvia","ex.change":"🌡️ Cambio climático: el registro del calentamiento",
  "v.T":"media anual (modelo)","v.hot":"mes más cálido","v.cold":"mes más frío","v.z":"zona climática","v.sun":"luz de mediodía frente al ecuador",
  "z.trop":"tropical","z.sub":"subtropical","z.temp":"templada","z.polar":"polar","z.high":"de montaña",
  "t1":"En la latitud {lat}°, a {el} m sobre el mar y a {k} km de la costa, el modelo da una media anual de {T} °C, unos {h} °C en el mes más cálido y {c} °C en el más frío: clima {z}.",
  "t2.zones":"Por qué hay zonas: cerca del ecuador el Sol está alto todo el año y cada metro cuadrado recibe luz intensa. Hacia los polos la misma luz se reparte sobre más suelo y cruza más aire, así que hace más frío y las estaciones son más marcadas.",
  "t3.zones":"Pregunta: mueve la latitud de 0° a 80°. ¿Dónde crece más la diferencia entre verano e invierno y por qué?",
  "t4.zones":"La India va desde la tropical Kanyakumari hasta el frío Himalaya; EE. UU. desde la tropical Hawái y Florida hasta la polar Alaska. Cultivos, casas y ropa siguen al clima.",
  "t2.weather":"El tiempo cambia de hora en hora y de día en día (una semana calurosa, un día de lluvia). El clima es el patrón a largo plazo: la media y el rango habitual durante unos 30 años.",
  "t3.weather":"Pregunta: ¿una semana muy fría demuestra que el clima se enfría? ¿Qué datos necesitarías?",
  "t4.weather":"El ciclo del agua une tiempo y clima: el Sol evapora el agua, el viento lleva el vapor y cae como lluvia o nieve. Las lluvias del monzón son parte del clima de la India; una tormenta concreta es tiempo.",
  "t2.ocean":"Por qué hay corrientes: los vientos constantes arrastran la superficie del mar y la rotación de la Tierra desvía el agua y el aire en movimiento (efecto Coriolis: a la derecha en el hemisferio norte, a la izquierda en el sur), así que las corrientes giran en grandes remolinos llamados giros.",
  "t3.ocean":"Pregunta: Londres y Calgary están a una latitud parecida. ¿Por qué los inviernos de Londres son mucho más suaves? (Una corriente cálida y vientos del mar.)",
  "t4.ocean":"El mar se calienta y enfría despacio, por eso las ciudades costeras (Bombay, San Francisco) tienen climas suaves y las del interior (Delhi, Chicago) veranos más calurosos e inviernos más fríos. Las corrientes también llevan calor de los trópicos a los polos.",
  "t2.mountain":"Por qué hace más frío en la montaña: el aire se enfría unos 6,5 °C por cada 1000 m. El viento húmedo que sube por una montaña se enfría, su vapor se condensa y llueve en la ladera de barlovento; el otro lado queda seco (sombra de lluvia).",
  "t3.mountain":"Pregunta: los Ghats Occidentales reciben mucha lluvia del monzón por el lado del mar. ¿Por qué la tierra justo al este es mucho más seca?",
  "t4.mountain":"Lugares como Shimla, Ooty y Darjeeling se construyeron por sus veranos frescos; en EE. UU., Denver está a unos 1600 m. En montañas altas las plantas cambian con la altura como cambian con la latitud.",
  "t2.change":"Lo que han medido los científicos: la temperatura media de la superficie de la Tierra ha subido unos 1,2 °C desde 1850–1900, y los últimos diez años son los más cálidos registrados. La causa principal es el dióxido de carbono y el metano extra de quemar carbón, petróleo y gas y de talar bosques.",
  "t3.change":"Pregunta: ¿por qué los científicos comparan medias de muchos años en vez de días calurosos sueltos? ¿Qué más se mide además de la temperatura? (Nivel del mar, hielo, calor del océano, lluvia.)",
  "t4.change":"Efectos que ya se ven: olas de calor y lluvias intensas más fuertes, deshielo de glaciares y hielo marino, y subida del mar. Las respuestas incluyen energía más limpia, eficiencia, proteger bosques y adaptar ciudades y campos.",
  "q1":"En la pizarra: latitud {lat}°, {el} m sobre el mar, {k} km del mar. Usa el modelo para estimar la media anual, el mes más cálido y el más frío.",
  "s1c":"Diferencia anual ≈ {r} °C: más cálido ≈ {h} °C, más frío ≈ {c} °C","a1":"unos {T} °C de media; {h} °C el más cálido, {c} °C el más frío",
  "q2":"Una ciudad junto al mar tiene una media anual de {T} °C. Un pueblo de montaña cercano está {h} m más alto. Estima su temperatura media (el aire se enfría 6,5 °C por km).",
  "q3":"Las máximas diarias de una semana fueron {d} °C. Halla la media. ¿Esta semana nos dice algo del clima?",
  "s3b":"El clima es la media de unos 30 años; una semana es tiempo","a3":"{m} °C; no, una semana es tiempo, no clima",
  "q4":"La media de una estación meteorológica fue {a} °C en los años noventa y {b} °C en la década de 2010. ¿Cuánto se calentó por década?",
  "s4b":"Separadas dos décadas: {d} ÷ 2 = {r} °C por década","a4":"{r} °C por década",
  "c.clim":"media mes a mes (modelo)","c.wx":"tiempo diario","c.norm":"media climática {T} °C","c.days":"30 días",
  "c.warmc":"corriente cálida","c.coldc":"corriente fría","c.gyre":"giro oceánico","c.cor":"Coriolis: el camino gira a la derecha","c.coast":"a {k} km del mar",
  "c.wet":"barlovento: lluvia","c.dry":"sombra de lluvia: seco","c.lapse":"−6,5 °C cada 1000 m","c.rec":"temperatura de la superficie global sobre 1850–1900",
  "c.src":"redondeado de registros globales (Organización Meteorológica Mundial, IPCC)","c.local":"tu lugar: unos {T} °C ahora, {T2} °C con 1,2 °C más de calentamiento"
 },
 hi:{
  "sw.i_zones":"{lat}° अक्षांश (भूमध्य रेखा से कितना उत्तर या दक्षिण) पर, समुद्र तल से {el} m ऊपर और तट से {k} km दूर एक जगह चुनो।","sw.i_weather":"एक कस्बा {lat}° अक्षांश पर, समुद्र तल से {el} m ऊपर और तट से {k} km अंदर है। आज बारिश हो सकती है या गर्मी, पर आमतौर पर वहाँ कैसा रहता है?","sw.i_ocean":"एक शहर {lat}° अक्षांश पर, समुद्र से {k} km दूर है। समुद्र और उसकी धाराएँ (बहते समुद्री पानी की नदियाँ) उसकी जलवायु को आकार देती हैं।","sw.i_mountain":"एक पहाड़ी कस्बा समुद्र तल से {el} m ऊपर, {lat}° अक्षांश पर, तट से {k} km दूर है।","sw.i_change":"{lat}° अक्षांश पर एक जगह की एक सामान्य जलवायु है। पर पूरी पृथ्वी धीरे-धीरे गर्म हो रही है।","sw.wx":"<b>मौसम</b> आज की हवा का हाल है; <b>जलवायु</b> लगभग 30 साल का औसत मौसम है। जलवायु मुख्य रूप से अक्षांश, ऊँचाई और समुद्र पर निर्भर करती है।","sw.cc":"<b>जलवायु परिवर्तन</b>: 1850–1900 से अब तक पृथ्वी का औसत तापमान लगभग 1.2 °C बढ़ा है, मुख्य रूप से कोयला, तेल और गैस जलाने से निकली कार्बन डाइऑक्साइड (CO₂) के कारण।","sw.why":"भूमध्य रेखा के पास सूर्य ज़्यादा सीधा चमकता है, इसलिए वहाँ ज़्यादा गर्मी होती है। हर 1000 m ऊपर चढ़ने पर हवा लगभग 6.5 °C ठंडी होती है, और समुद्र तटों को सुहावना रखता है।","sw.model":"हमारा सरल मॉडल: समुद्र तल पर, 27 − 0.0071 × {lat} × {lat} ≈ {T0} °C।","sw.climb":"{km} km चढ़ने से 6.5 × {km} घटता है: {T0} − {d} ≈ <b>{T} °C</b> सालाना औसत।","sw.avg":"यही <b>सालाना औसत</b> है।","sw.hc":"सबसे गर्म महीना लगभग {h} °C और सबसे ठंडा लगभग {c} °C रहता है। यह <b>{z}</b> जलवायु है।","sw.hcFar":"सबसे गर्म महीना लगभग {h} °C और सबसे ठंडा लगभग {c} °C रहता है: समुद्र से दूर, गर्मियाँ और सर्दियाँ ज़्यादा कठोर होती हैं। यह <b>{z}</b> जलवायु है।","sw.hcNear":"सबसे गर्म महीना लगभग {h} °C और सबसे ठंडा लगभग {c} °C रहता है: पास का समुद्र इन्हें एक-दूसरे के करीब रखता है। यह <b>{z}</b> जलवायु है।","sw.tryH":"करके देखो: ऊँचाई वाला स्लाइडर बढ़ाओ और पहाड़ पर सुनहरे तापमान लेबल को गिरते देखो।","sw.tryK":"करके देखो: समुद्र से दूरी वाला स्लाइडर खिसकाओ और सबसे गर्म और सबसे ठंडे महीनों को दूर होते देखो।","sw.tryLat":"करके देखो: अक्षांश वाला स्लाइडर खिसकाओ और जलवायु कटिबंध को बदलते देखो।",
  "name":"मौसम और जलवायु: कटिबंध, महासागरीय धाराएँ और जलवायु परिवर्तन",
  "fsub":"कक्षा का मॉडल: T = वार्षिक औसत तापमान, φ = अक्षांश, h = समुद्र तल से ऊँचाई km में; समुद्र से दूर के स्थानों में गर्मियाँ अधिक गर्म और सर्दियाँ अधिक ठंडी होती हैं",
  "idea":"मौसम आज की हवा की दशा है; जलवायु किसी स्थान का लगभग 30 वर्षों का औसत मौसम है। जलवायु अक्षांश (धूप कितनी सीधी पड़ती है), ऊँचाई, समुद्र से दूरी, पवनों और महासागरीय धाराओं पर निर्भर करती है। पृथ्वी की जलवायु अब गर्म हो रही है, मुख्यतः मानव गतिविधियों से निकलने वाली हरितगृह गैसों के कारण।",
  "p.lat":"अक्षांश","p.el":"समुद्र तल से ऊँचाई","p.k":"समुद्र से दूरी",
  "ex.zones":"🌍 अक्षांश के अनुसार जलवायु कटिबंध","ex.weather":"🌦️ मौसम बनाम जलवायु","ex.ocean":"🌊 महासागरीय धाराएँ और कोरियॉलिस प्रभाव","ex.mountain":"🏔️ पर्वत, तट और वृष्टि छाया","ex.change":"🌡️ जलवायु परिवर्तन: तापन का रिकॉर्ड",
  "v.T":"वार्षिक औसत (मॉडल)","v.hot":"सबसे गर्म महीना","v.cold":"सबसे ठंडा महीना","v.z":"जलवायु कटिबंध","v.sun":"भूमध्य रेखा की तुलना में दोपहर की धूप",
  "z.trop":"उष्णकटिबंधीय","z.sub":"उपोष्ण","z.temp":"शीतोष्ण","z.polar":"ध्रुवीय","z.high":"पर्वतीय",
  "t1":"अक्षांश {lat}° पर, समुद्र से {el} m ऊपर और तट से {k} km दूर, मॉडल वार्षिक औसत {T} °C देता है, सबसे गर्म महीने में लगभग {h} °C और सबसे ठंडे में {c} °C: {z} जलवायु।",
  "t2.zones":"कटिबंध क्यों: भूमध्य रेखा के पास सूर्य पूरे साल ऊँचा रहता है, इसलिए हर वर्ग मीटर को तेज़ धूप मिलती है। ध्रुवों की ओर वही धूप अधिक ज़मीन पर फैलती है और अधिक हवा से गुज़रती है, इसलिए ठंड अधिक और ऋतुएँ अधिक तीव्र होती हैं।",
  "t3.zones":"पूछिए: अक्षांश 0° से 80° तक बढ़ाइए। गर्मी और सर्दी का अंतर कहाँ सबसे अधिक बढ़ता है, और क्यों?",
  "t4.zones":"भारत उष्णकटिबंधीय कन्याकुमारी से ठंडे हिमालय तक फैला है; अमेरिका उष्णकटिबंधीय हवाई और फ़्लोरिडा से ध्रुवीय अलास्का तक। फ़सलें, घर और कपड़े जलवायु के अनुसार होते हैं।",
  "t2.weather":"मौसम घंटे-घंटे और दिन-दिन बदलता है (एक गर्म सप्ताह, एक बरसाती दिन)। जलवायु लंबे समय का पैटर्न है: लगभग 30 वर्षों का औसत और सामान्य सीमा।",
  "t3.weather":"पूछिए: क्या एक बहुत ठंडा सप्ताह साबित करता है कि जलवायु ठंडी हो रही है? आपको कौन-से आँकड़े चाहिए?",
  "t4.weather":"जल चक्र मौसम और जलवायु को जोड़ता है: सूर्य पानी को वाष्पित करता है, पवनें वाष्प ले जाती हैं, और वह वर्षा या हिमपात बनकर गिरती है। मानसून की वर्षा भारत की जलवायु का भाग है; एक तूफ़ान मौसम है।",
  "t2.ocean":"धाराएँ क्यों: स्थिर पवनें समुद्र की सतह को खींचती हैं, और पृथ्वी का घूर्णन चलते पानी और हवा को मोड़ता है (कोरियॉलिस प्रभाव: उत्तरी गोलार्ध में दाईं ओर, दक्षिणी में बाईं ओर), इसलिए महासागरीय धाराएँ विशाल चक्रों (गायर) में घूमती हैं।",
  "t3.ocean":"पूछिए: लंदन और कैलगरी लगभग एक ही अक्षांश पर हैं। लंदन की सर्दियाँ बहुत हल्की क्यों हैं? (एक गर्म धारा और समुद्र की ओर से पवनें।)",
  "t4.ocean":"समुद्र धीरे गर्म और धीरे ठंडा होता है, इसलिए तटीय नगरों (मुंबई, सैन फ़्रांसिस्को) की जलवायु सम होती है; भीतरी नगरों (दिल्ली, शिकागो) में गर्मियाँ अधिक गर्म और सर्दियाँ अधिक ठंडी। धाराएँ उष्ण कटिबंध से ध्रुवों की ओर ऊष्मा भी ले जाती हैं।",
  "t2.mountain":"पहाड़ ठंडे क्यों: हर 1000 m ऊँचाई पर हवा लगभग 6.5 °C ठंडी होती है। पहाड़ पर ऊपर चढ़ती नम पवन ठंडी होती है, उसकी वाष्प संघनित होकर पवनाभिमुख ढाल पर बरसती है; दूसरी ओर सूखी रहती है (वृष्टि छाया)।",
  "t3.mountain":"पूछिए: पश्चिमी घाट के समुद्र वाले भाग में भारी मानसूनी वर्षा होती है। उनके ठीक पूर्व की भूमि बहुत सूखी क्यों है?",
  "t4.mountain":"शिमला, ऊटी और दार्जिलिंग जैसे पर्वतीय स्थल ठंडी गर्मियों के लिए बसाए गए; अमेरिका में डेनवर लगभग 1600 m ऊँचा है। ऊँचे पहाड़ों पर पौधे ऊँचाई के साथ वैसे ही बदलते हैं जैसे अक्षांश के साथ।",
  "t2.change":"वैज्ञानिकों ने क्या मापा है: पृथ्वी की सतह का औसत तापमान 1850–1900 की तुलना में लगभग 1.2 °C बढ़ चुका है, और पिछले दस वर्ष रिकॉर्ड में सबसे गर्म रहे। मुख्य कारण कोयला, तेल और गैस जलाने तथा वन काटने से बढ़ी कार्बन डाइऑक्साइड और मीथेन है।",
  "t3.change":"पूछिए: वैज्ञानिक इक्के-दुक्के गर्म दिनों के बजाय कई वर्षों के औसत की तुलना क्यों करते हैं? तापमान के अलावा और क्या मापा जाता है? (समुद्र तल, बर्फ़, महासागर की ऊष्मा, वर्षा।)",
  "t4.change":"अभी दिख रहे प्रभाव: अधिक तीव्र लू और भारी वर्षा, पिघलते हिमनद और समुद्री बर्फ़, और बढ़ता समुद्र तल। उपायों में स्वच्छ ऊर्जा, दक्षता, वनों की रक्षा तथा नगरों और खेती को अनुकूल बनाना शामिल हैं।",
  "q1":"बोर्ड पर: अक्षांश {lat}°, समुद्र तल से {el} m ऊपर, समुद्र से {k} km दूर। मॉडल से वार्षिक औसत, सबसे गर्म और सबसे ठंडे महीने का अनुमान लगाइए।",
  "s1c":"वार्षिक अंतर ≈ {r} °C: सबसे गर्म ≈ {h} °C, सबसे ठंडा ≈ {c} °C","a1":"औसत लगभग {T} °C; सबसे गर्म {h} °C, सबसे ठंडा {c} °C",
  "q2":"समुद्र किनारे के एक नगर का वार्षिक औसत {T} °C है। पास का एक पर्वतीय स्थल {h} m ऊँचा है। उसके औसत ताप का अनुमान लगाइए (हवा प्रति km 6.5 °C ठंडी होती है)।",
  "q3":"एक सप्ताह के दैनिक अधिकतम तापमान {d} °C थे। औसत ज्ञात कीजिए। क्या यह एक सप्ताह जलवायु के बारे में बताता है?",
  "s3b":"जलवायु लगभग 30 वर्षों का औसत है; एक सप्ताह मौसम है","a3":"{m} °C; नहीं, एक सप्ताह मौसम है, जलवायु नहीं",
  "q4":"एक मौसम केंद्र का औसत तापमान 1990 के दशक में {a} °C और 2010 के दशक में {b} °C था। प्रति दशक कितना तापन हुआ?",
  "s4b":"दो दशकों का अंतर: {d} ÷ 2 = {r} °C प्रति दशक","a4":"{r} °C प्रति दशक",
  "c.clim":"महीनेवार औसत (मॉडल)","c.wx":"दैनिक मौसम","c.norm":"जलवायु औसत {T} °C","c.days":"30 दिन",
  "c.warmc":"गर्म धारा","c.coldc":"ठंडी धारा","c.gyre":"महासागरीय चक्र","c.cor":"कोरियॉलिस: पथ दाईं ओर मुड़ता है","c.coast":"समुद्र से {k} km",
  "c.wet":"पवनाभिमुख: वर्षा","c.dry":"वृष्टि छाया: सूखा","c.lapse":"हर 1000 m पर −6.5 °C","c.rec":"1850–1900 से ऊपर विश्व की सतह का ताप",
  "c.src":"विश्व रिकॉर्ड से गोल किया गया (विश्व मौसम विज्ञान संगठन, आई.पी.सी.सी.)","c.local":"आपका स्थान: अभी लगभग {T} °C, 1.2 °C और तापन पर {T2} °C"
 },
 te:{
  "sw.i_zones":"అక్షాంశం {lat}° (భూమధ్యరేఖకు ఎంత ఉత్తరంగా లేదా దక్షిణంగా ఉందో), సముద్ర మట్టానికి {el} m ఎత్తులో, తీరం నుంచి {k} km దూరంలో ఉన్న ఒక చోటును ఎంచుకోండి.","sw.i_weather":"ఒక పట్టణం అక్షాంశం {lat}° వద్ద, సముద్ర మట్టానికి {el} m ఎత్తులో, తీరం నుంచి {k} km లోపల ఉంది. ఈరోజు వర్షం పడొచ్చు లేదా ఎండ కాయొచ్చు, కానీ సాధారణంగా అక్కడ ఎలా ఉంటుంది?","sw.i_ocean":"ఒక నగరం అక్షాంశం {lat}° వద్ద, సముద్రం నుంచి {k} km దూరంలో ఉంది. సముద్రం, దాని ప్రవాహాలు (కదిలే సముద్ర నీటి నదులు) దాని శీతోష్ణస్థితిని నిర్ణయిస్తాయి.","sw.i_mountain":"ఒక కొండ పట్టణం సముద్ర మట్టానికి {el} m ఎత్తులో, అక్షాంశం {lat}° వద్ద, తీరం నుంచి {k} km దూరంలో ఉంది.","sw.i_change":"అక్షాంశం {lat}° వద్ద ఉన్న ఒక చోటుకు ఒక మామూలు శీతోష్ణస్థితి ఉంది. కానీ భూమి మొత్తం నెమ్మదిగా వేడెక్కుతోంది.","sw.wx":"<b>వాతావరణం</b> అంటే ఈరోజు గాలి ఎలా ఉందో; <b>శీతోష్ణస్థితి</b> అంటే సుమారు 30 ఏళ్ల సగటు వాతావరణం. శీతోష్ణస్థితి ముఖ్యంగా అక్షాంశం, ఎత్తు, సముద్రంపై ఆధారపడుతుంది.","sw.cc":"<b>శీతోష్ణస్థితి మార్పు</b>: 1850–1900 నుంచి భూమి సగటు ఉష్ణోగ్రత సుమారు 1.2 °C పెరిగింది, ముఖ్యంగా బొగ్గు, చమురు, గ్యాస్ కాల్చడం వల్ల విడుదలయ్యే కార్బన్ డయాక్సైడ్ (CO₂) వల్ల.","sw.why":"భూమధ్యరేఖ దగ్గర సూర్యుడు నేరుగా ప్రకాశిస్తాడు, కాబట్టి వేడిగా ఉంటుంది. పైకి ఎక్కే ప్రతి 1000 m కి గాలి సుమారు 6.5 °C చల్లబడుతుంది, సముద్రం తీరాలను మితంగా ఉంచుతుంది.","sw.model":"మన సులభ నమూనా: సముద్ర మట్టం వద్ద, 27 − 0.0071 × {lat} × {lat} ≈ {T0} °C.","sw.climb":"{km} km ఎక్కితే 6.5 × {km} తగ్గుతుంది: {T0} − {d} ≈ <b>{T} °C</b> వార్షిక సగటు.","sw.avg":"అదే <b>వార్షిక సగటు</b>.","sw.hc":"అత్యంత వేడి నెల సుమారు {h} °C, అత్యంత చల్లని నెల సుమారు {c} °C. ఇది <b>{z}</b> శీతోష్ణస్థితి.","sw.hcFar":"అత్యంత వేడి నెల సుమారు {h} °C, అత్యంత చల్లని నెల సుమారు {c} °C: సముద్రానికి దూరంగా వేసవి, శీతాకాలం మరింత తీవ్రంగా ఉంటాయి. ఇది <b>{z}</b> శీతోష్ణస్థితి.","sw.hcNear":"అత్యంత వేడి నెల సుమారు {h} °C, అత్యంత చల్లని నెల సుమారు {c} °C: దగ్గరి సముద్రం వాటిని దగ్గరగా ఉంచుతుంది. ఇది <b>{z}</b> శీతోష్ణస్థితి.","sw.tryH":"ప్రయత్నించండి: ఎత్తు స్లైడర్‌ను పెంచి, పర్వతంపై బంగారు రంగు ఉష్ణోగ్రత గుర్తు తగ్గడం చూడండి.","sw.tryK":"ప్రయత్నించండి: సముద్రం నుంచి దూరం స్లైడర్‌ను కదిలించి, అత్యంత వేడి, చల్లని నెలలు దూరమవడం చూడండి.","sw.tryLat":"ప్రయత్నించండి: అక్షాంశం స్లైడర్‌ను కదిలించి, శీతోష్ణ మండలం మారడం చూడండి.",
  "name":"వాతావరణం, శీతోష్ణస్థితి: మండలాలు, సముద్ర ప్రవాహాలు, శీతోష్ణస్థితి మార్పు",
  "fsub":"తరగతి నమూనా: T = వార్షిక సగటు ఉష్ణోగ్రత, φ = అక్షాంశం, h = సముద్ర మట్టం నుండి ఎత్తు km లో; సముద్రానికి దూరంగా ఉన్న ప్రదేశాల్లో వేసవి ఎక్కువ వేడి, చలికాలం ఎక్కువ చలి",
  "idea":"వాతావరణం అంటే ఈ రోజు గాలి స్థితి; శీతోష్ణస్థితి అంటే ఒక ప్రదేశపు సుమారు 30 ఏళ్ల సగటు వాతావరణం. అది అక్షాంశం (ఎండ ఎంత నేరుగా పడుతుంది), ఎత్తు, సముద్రం నుండి దూరం, పవనాలు, సముద్ర ప్రవాహాలపై ఆధారపడుతుంది. మానవ కార్యకలాపాల నుండి విడుదలయ్యే హరితగృహ వాయువుల వల్ల ముఖ్యంగా భూమి శీతోష్ణస్థితి ఇప్పుడు వేడెక్కుతోంది.",
  "p.lat":"అక్షాంశం","p.el":"సముద్ర మట్టం నుండి ఎత్తు","p.k":"సముద్రం నుండి దూరం",
  "ex.zones":"🌍 అక్షాంశం ప్రకారం శీతోష్ణ మండలాలు","ex.weather":"🌦️ వాతావరణం vs శీతోష్ణస్థితి","ex.ocean":"🌊 సముద్ర ప్రవాహాలు, కొరియాలిస్ ప్రభావం","ex.mountain":"🏔️ పర్వతాలు, తీరాలు, వర్షచ్ఛాయ","ex.change":"🌡️ శీతోష్ణస్థితి మార్పు: వేడెక్కిన రికార్డు",
  "v.T":"వార్షిక సగటు (నమూనా)","v.hot":"అత్యంత వేడి నెల","v.cold":"అత్యంత చల్లని నెల","v.z":"శీతోష్ణ మండలం","v.sun":"భూమధ్య రేఖతో పోలిస్తే మధ్యాహ్న ఎండ",
  "z.trop":"ఉష్ణమండల","z.sub":"ఉపోష్ణమండల","z.temp":"సమశీతోష్ణ","z.polar":"ధ్రువ","z.high":"పర్వత",
  "t1":"అక్షాంశం {lat}° వద్ద, సముద్రం నుండి {el} m ఎత్తులో, తీరం నుండి {k} km దూరంలో, నమూనా ప్రకారం వార్షిక సగటు {T} °C, అత్యంత వేడి నెలలో సుమారు {h} °C, అత్యంత చల్లని నెలలో {c} °C: {z} శీతోష్ణస్థితి.",
  "t2.zones":"మండలాలు ఎందుకు: భూమధ్య రేఖ దగ్గర సంవత్సరమంతా సూర్యుడు ఎత్తుగా ఉంటాడు, ప్రతి చదరపు మీటరుకు బలమైన ఎండ. ధ్రువాల వైపు అదే ఎండ ఎక్కువ నేలపై విస్తరించి ఎక్కువ గాలి గుండా వెళ్తుంది, కాబట్టి చలి ఎక్కువ, ఋతువులు తీవ్రం.",
  "t3.zones":"అడగండి: అక్షాంశాన్ని 0° నుండి 80° కి కదపండి. వేసవి-చలికాలం తేడా ఎక్కడ ఎక్కువగా పెరుగుతుంది, ఎందుకు?",
  "t4.zones":"భారతదేశం ఉష్ణమండల కన్యాకుమారి నుండి చల్లని హిమాలయాల వరకు; అమెరికా ఉష్ణమండల హవాయి, ఫ్లోరిడా నుండి ధ్రువ అలాస్కా వరకు. పంటలు, ఇళ్లు, బట్టలు శీతోష్ణస్థితిని అనుసరిస్తాయి.",
  "t2.weather":"వాతావరణం గంట గంటకు, రోజు రోజుకు మారుతుంది (వేడి వారం, వానరోజు). శీతోష్ణస్థితి దీర్ఘకాల నమూనా: సుమారు 30 ఏళ్ల సగటు, సాధారణ పరిధి.",
  "t3.weather":"అడగండి: ఒక చాలా చల్లని వారం శీతోష్ణస్థితి చల్లబడుతోందని రుజువు చేస్తుందా? మీకు ఏ సమాచారం కావాలి?",
  "t4.weather":"జలచక్రం వాతావరణాన్ని, శీతోష్ణస్థితిని కలుపుతుంది: సూర్యుడు నీటిని ఆవిరి చేస్తాడు, పవనాలు ఆవిరిని మోసుకెళ్తాయి, అది వాన లేదా మంచుగా పడుతుంది. ఋతుపవన వర్షాలు భారత శీతోష్ణస్థితిలో భాగం; ఒక తుఫాను వాతావరణం.",
  "t2.ocean":"ప్రవాహాలు ఎందుకు: స్థిరమైన పవనాలు సముద్ర ఉపరితలాన్ని లాగుతాయి, భూభ్రమణం కదిలే నీటిని, గాలిని వంచుతుంది (కొరియాలిస్ ప్రభావం: ఉత్తరార్ధగోళంలో కుడికి, దక్షిణార్ధగోళంలో ఎడమకు), కాబట్టి సముద్ర ప్రవాహాలు భారీ వలయాలుగా (గైర్లు) తిరుగుతాయి.",
  "t3.ocean":"అడగండి: లండన్, కాల్గరీ దాదాపు ఒకే అక్షాంశంలో ఉన్నాయి. లండన్ చలికాలం ఎందుకు చాలా మెత్తగా ఉంటుంది? (వెచ్చని ప్రవాహం, సముద్రం నుండి వచ్చే గాలులు.)",
  "t4.ocean":"సముద్రం నెమ్మదిగా వేడెక్కి నెమ్మదిగా చల్లబడుతుంది, కాబట్టి తీర నగరాలకు (ముంబై, శాన్ ఫ్రాన్సిస్కో) సమమైన శీతోష్ణస్థితి; లోతట్టు నగరాల్లో (ఢిల్లీ, చికాగో) వేసవి ఎక్కువ వేడి, చలికాలం ఎక్కువ చలి. ప్రవాహాలు ఉష్ణమండలాల నుండి ధ్రువాల వైపు వేడిని కూడా తీసుకెళ్తాయి.",
  "t2.mountain":"పర్వతాలు ఎందుకు చల్లగా: ప్రతి 1000 m ఎత్తుకు గాలి సుమారు 6.5 °C చల్లబడుతుంది. పర్వతంపైకి ఎక్కే తేమ గాలి చల్లబడి ఆవిరి ద్రవీభవించి గాలి వీచే వైపు వాన కురుస్తుంది; అవతలి వైపు పొడిగా ఉంటుంది (వర్షచ్ఛాయ).",
  "t3.mountain":"అడగండి: పశ్చిమ కనుమల్లో సముద్రం వైపు భారీ ఋతుపవన వర్షం పడుతుంది. వాటికి వెంటనే తూర్పున ఉన్న భూమి ఎందుకు చాలా పొడిగా ఉంటుంది?",
  "t4.mountain":"సిమ్లా, ఊటీ, డార్జిలింగ్ వంటి హిల్ స్టేషన్లు చల్లని వేసవి కోసం నిర్మించారు; అమెరికాలో డెన్వర్ సుమారు 1600 m ఎత్తులో ఉంది. ఎత్తైన పర్వతాలపై మొక్కలు అక్షాంశంతో మారినట్లే ఎత్తుతో మారతాయి.",
  "t2.change":"శాస్త్రవేత్తలు కొలిచింది: భూమి ఉపరితల సగటు ఉష్ణోగ్రత 1850–1900 తో పోలిస్తే సుమారు 1.2 °C పెరిగింది, గత పదేళ్లు రికార్డులో అత్యంత వేడివి. ముఖ్య కారణం బొగ్గు, చమురు, వాయువు మండించడం, అడవుల నరికివేత వల్ల పెరిగిన కార్బన్ డయాక్సైడ్, మీథేన్.",
  "t3.change":"అడగండి: శాస్త్రవేత్తలు ఒక్కో వేడి రోజు బదులు అనేక సంవత్సరాల సగటులను ఎందుకు పోలుస్తారు? ఉష్ణోగ్రతతో పాటు ఇంకా ఏమి కొలుస్తారు? (సముద్ర మట్టం, మంచు, సముద్ర వేడి, వర్షపాతం.)",
  "t4.change":"ఇప్పటికే కనిపిస్తున్న ప్రభావాలు: తీవ్రమైన వడగాలులు, భారీ వర్షాలు, కరుగుతున్న హిమానీనదాలు, సముద్ర మంచు, పెరుగుతున్న సముద్ర మట్టం. ప్రతిస్పందనలు: శుభ్రమైన శక్తి, సామర్థ్యం, అడవుల రక్షణ, నగరాలు-వ్యవసాయాన్ని అనుకూలంగా మార్చడం.",
  "q1":"బోర్డుపై: అక్షాంశం {lat}°, సముద్ర మట్టం నుండి {el} m ఎత్తు, సముద్రం నుండి {k} km. నమూనాతో వార్షిక సగటు, అత్యంత వేడి, అత్యంత చల్లని నెలలను అంచనా వేయండి.",
  "s1c":"వార్షిక తేడా ≈ {r} °C: అత్యంత వేడి ≈ {h} °C, అత్యంత చల్లని ≈ {c} °C","a1":"సగటు సుమారు {T} °C; అత్యంత వేడి {h} °C, అత్యంత చల్లని {c} °C",
  "q2":"సముద్ర తీర నగరం వార్షిక సగటు {T} °C. దగ్గరి హిల్ స్టేషన్ {h} m ఎత్తులో ఉంది. దాని సగటు ఉష్ణోగ్రతను అంచనా వేయండి (గాలి ప్రతి km కు 6.5 °C చల్లబడుతుంది).",
  "q3":"ఒక వారం రోజువారీ గరిష్ఠ ఉష్ణోగ్రతలు {d} °C. సగటు కనుక్కోండి. ఈ ఒక్క వారం శీతోష్ణస్థితి గురించి చెబుతుందా?",
  "s3b":"శీతోష్ణస్థితి సుమారు 30 ఏళ్ల సగటు; ఒక వారం వాతావరణం","a3":"{m} °C; లేదు, ఒక వారం వాతావరణం, శీతోష్ణస్థితి కాదు",
  "q4":"ఒక వాతావరణ కేంద్రం సగటు ఉష్ణోగ్రత 1990 దశకంలో {a} °C, 2010 దశకంలో {b} °C. దశాబ్దానికి ఎంత వేడెక్కింది?",
  "s4b":"రెండు దశాబ్దాల తేడా: {d} ÷ 2 = {r} °C దశాబ్దానికి","a4":"దశాబ్దానికి {r} °C",
  "c.clim":"నెలవారీ సగటు (నమూనా)","c.wx":"రోజువారీ వాతావరణం","c.norm":"శీతోష్ణ సగటు {T} °C","c.days":"30 రోజులు",
  "c.warmc":"వెచ్చని ప్రవాహం","c.coldc":"చల్లని ప్రవాహం","c.gyre":"సముద్ర వలయం","c.cor":"కొరియాలిస్: దారి కుడికి వంగుతుంది","c.coast":"సముద్రం నుండి {k} km",
  "c.wet":"గాలి వైపు: వాన","c.dry":"వర్షచ్ఛాయ: పొడి","c.lapse":"ప్రతి 1000 m కు −6.5 °C","c.rec":"1850–1900 కంటే పైన ప్రపంచ ఉపరితల ఉష్ణోగ్రత",
  "c.src":"ప్రపంచ రికార్డుల నుండి సుమారు విలువలు (ప్రపంచ వాతావరణ సంస్థ, ఐపీసీసీ)","c.local":"మీ ప్రదేశం: ఇప్పుడు సుమారు {T} °C, మరో 1.2 °C వేడెక్కితే {T2} °C"
 },
 ta:{
  "sw.i_zones":"அட்சரேகை {lat}° (நிலநடுக்கோட்டுக்கு எவ்வளவு வடக்கே அல்லது தெற்கே), கடல் மட்டத்திலிருந்து {el} m உயரத்தில், கடற்கரையிலிருந்து {k} km தொலைவில் உள்ள ஓர் இடத்தைத் தேர்ந்தெடுங்கள்.","sw.i_weather":"ஒரு நகரம் அட்சரேகை {lat}° இல், கடல் மட்டத்திலிருந்து {el} m உயரத்தில், கடற்கரையிலிருந்து {k} km உள்ளே உள்ளது. இன்று மழை பெய்யலாம் அல்லது வெயில் அடிக்கலாம், ஆனால் வழக்கமாக அங்கே எப்படி இருக்கும்?","sw.i_ocean":"ஒரு மாநகரம் அட்சரேகை {lat}° இல், கடலிலிருந்து {k} km தொலைவில் உள்ளது. கடலும் அதன் நீரோட்டங்களும் (நகரும் கடல் நீரின் ஆறுகள்) அதன் காலநிலையை வடிவமைக்கின்றன.","sw.i_mountain":"ஒரு மலை நகரம் கடல் மட்டத்திலிருந்து {el} m உயரத்தில், அட்சரேகை {lat}° இல், கடற்கரையிலிருந்து {k} km தொலைவில் உள்ளது.","sw.i_change":"அட்சரேகை {lat}° இல் உள்ள ஓர் இடத்துக்கு ஒரு வழக்கமான காலநிலை உண்டு. ஆனால் பூமி முழுவதும் மெல்ல வெப்பமடைகிறது.","sw.wx":"<b>வானிலை</b> என்பது இன்றைய காற்றின் நிலை; <b>காலநிலை</b> என்பது சுமார் 30 ஆண்டுகளின் சராசரி வானிலை. காலநிலை முக்கியமாக அட்சரேகை, உயரம், கடல் ஆகியவற்றைப் பொறுத்தது.","sw.cc":"<b>காலநிலை மாற்றம்</b>: 1850–1900 முதல் பூமியின் சராசரி வெப்பநிலை சுமார் 1.2 °C உயர்ந்துள்ளது, முக்கியமாக நிலக்கரி, எண்ணெய், எரிவாயு எரிப்பதால் வெளியாகும் கார்பன் டைஆக்சைடால் (CO₂).","sw.why":"நிலநடுக்கோட்டுக்கு அருகில் சூரியன் நேராக ஒளிர்கிறது, எனவே வெப்பம் அதிகம். மேலே ஏறும் ஒவ்வொரு 1000 m க்கும் காற்று சுமார் 6.5 °C குளிர்கிறது, கடல் கடற்கரைகளை மிதமாக வைக்கிறது.","sw.model":"நம் எளிய மாதிரி: கடல் மட்டத்தில், 27 − 0.0071 × {lat} × {lat} ≈ {T0} °C.","sw.climb":"{km} km ஏறினால் 6.5 × {km} குறைகிறது: {T0} − {d} ≈ <b>{T} °C</b> ஆண்டுச் சராசரி.","sw.avg":"அதுவே <b>ஆண்டுச் சராசரி</b>.","sw.hc":"மிக வெப்பமான மாதம் சுமார் {h} °C, மிகக் குளிரான மாதம் சுமார் {c} °C. இது <b>{z}</b> காலநிலை.","sw.hcFar":"மிக வெப்பமான மாதம் சுமார் {h} °C, மிகக் குளிரான மாதம் சுமார் {c} °C: கடலிலிருந்து தொலைவில் கோடையும் குளிர்காலமும் கடுமையாக இருக்கும். இது <b>{z}</b> காலநிலை.","sw.hcNear":"மிக வெப்பமான மாதம் சுமார் {h} °C, மிகக் குளிரான மாதம் சுமார் {c} °C: அருகிலுள்ள கடல் அவற்றை நெருக்கமாக வைக்கிறது. இது <b>{z}</b> காலநிலை.","sw.tryH":"முயன்று பாருங்கள்: உயர நகர்த்தியை உயர்த்தி, மலையின் மேல் உள்ள பொன்னிற வெப்பநிலைக் குறி குறைவதைப் பாருங்கள்.","sw.tryK":"முயன்று பாருங்கள்: கடலிலிருந்து தொலைவு நகர்த்தியை நகர்த்தி, மிக வெப்பமான, மிகக் குளிரான மாதங்கள் விலகுவதைப் பாருங்கள்.","sw.tryLat":"முயன்று பாருங்கள்: அட்சரேகை நகர்த்தியை நகர்த்தி, காலநிலை மண்டலம் மாறுவதைப் பாருங்கள்.",
  "name":"வானிலையும் காலநிலையும்: மண்டலங்கள், கடல் நீரோட்டங்கள், காலநிலை மாற்றம்",
  "fsub":"வகுப்பறை மாதிரி: T = ஆண்டு சராசரி வெப்பநிலை, φ = அட்சரேகை, h = கடல் மட்டத்திலிருந்து உயரம் km இல்; கடலிலிருந்து தொலைவான இடங்களில் கோடை அதிகச் சூடு, குளிர்காலம் அதிகக் குளிர்",
  "idea":"வானிலை என்பது இன்றைய காற்றின் நிலை; காலநிலை என்பது ஓர் இடத்தின் சுமார் 30 ஆண்டு சராசரி வானிலை. காலநிலை அட்சரேகை (வெயில் எவ்வளவு நேராக விழுகிறது), உயரம், கடலிலிருந்து தொலைவு, காற்றுகள், கடல் நீரோட்டங்களைப் பொறுத்தது. மனிதச் செயல்பாடுகள் வெளியிடும் பசுமைக்குடில் வாயுக்களால் முக்கியமாகப் பூமியின் காலநிலை இப்போது வெப்பமடைகிறது.",
  "p.lat":"அட்சரேகை","p.el":"கடல் மட்டத்திலிருந்து உயரம்","p.k":"கடலிலிருந்து தொலைவு",
  "ex.zones":"🌍 அட்சரேகைப்படி காலநிலை மண்டலங்கள்","ex.weather":"🌦️ வானிலையும் காலநிலையும்","ex.ocean":"🌊 கடல் நீரோட்டங்களும் கோரியாலிஸ் விளைவும்","ex.mountain":"🏔️ மலைகள், கடற்கரைகள், மழை மறைவு","ex.change":"🌡️ காலநிலை மாற்றம்: வெப்பமயமாதல் பதிவு",
  "v.T":"ஆண்டு சராசரி (மாதிரி)","v.hot":"வெப்பமான மாதம்","v.cold":"குளிரான மாதம்","v.z":"காலநிலை மண்டலம்","v.sun":"நிலநடுக்கோட்டுடன் ஒப்பிட நண்பகல் வெயில்",
  "z.trop":"வெப்பமண்டல","z.sub":"துணை வெப்பமண்டல","z.temp":"மிதவெப்ப","z.polar":"துருவ","z.high":"மலைப்பகுதி",
  "t1":"அட்சரேகை {lat}° இல், கடல் மட்டத்திலிருந்து {el} m உயரத்தில், கடற்கரையிலிருந்து {k} km தொலைவில், மாதிரி தரும் ஆண்டு சராசரி {T} °C, வெப்பமான மாதத்தில் சுமார் {h} °C, குளிரான மாதத்தில் {c} °C: {z} காலநிலை.",
  "t2.zones":"மண்டலங்கள் ஏன்: நிலநடுக்கோட்டின் அருகே ஆண்டு முழுவதும் சூரியன் உயரத்தில் இருக்கிறது; ஒவ்வொரு சதுர மீட்டருக்கும் வலுவான வெயில். துருவங்களை நோக்கி அதே வெயில் அதிக நிலத்தில் பரவி அதிகக் காற்றின் வழியே செல்கிறது; எனவே குளிர் அதிகம், பருவங்கள் கடுமை.",
  "t3.zones":"கேளுங்கள்: அட்சரேகையை 0° இலிருந்து 80° க்கு நகர்த்துங்கள். கோடை-குளிர் வேறுபாடு எங்கே அதிகம் வளர்கிறது, ஏன்?",
  "t4.zones":"இந்தியா வெப்பமண்டலக் கன்னியாகுமரி முதல் குளிர்ந்த இமயமலை வரை; அமெரிக்கா வெப்பமண்டல ஹவாய், ஃபுளோரிடா முதல் துருவ அலாஸ்கா வரை. பயிர்கள், வீடுகள், உடைகள் காலநிலையைப் பின்பற்றுகின்றன.",
  "t2.weather":"வானிலை மணிக்கு மணி, நாளுக்கு நாள் மாறுகிறது (சூடான வாரம், மழை நாள்). காலநிலை நீண்டகால அமைப்பு: சுமார் 30 ஆண்டுகளின் சராசரியும் வழக்கமான வரம்பும்.",
  "t3.weather":"கேளுங்கள்: ஒரு மிகக் குளிரான வாரம் காலநிலை குளிர்கிறது என்பதை நிரூபிக்குமா? உங்களுக்கு என்ன தரவு வேண்டும்?",
  "t4.weather":"நீர்ச் சுழற்சி வானிலையையும் காலநிலையையும் இணைக்கிறது: சூரியன் நீரை ஆவியாக்குகிறது, காற்று ஆவியைக் கொண்டுசெல்கிறது, அது மழையாகவோ பனியாகவோ விழுகிறது. பருவமழை இந்தியக் காலநிலையின் பகுதி; ஒரு புயல் வானிலை.",
  "t2.ocean":"நீரோட்டங்கள் ஏன்: நிலையான காற்றுகள் கடல் மேற்பரப்பை இழுக்கின்றன; பூமியின் சுழற்சி நகரும் நீரையும் காற்றையும் வளைக்கிறது (கோரியாலிஸ் விளைவு: வட அரைக்கோளத்தில் வலப்புறம், தென் அரைக்கோளத்தில் இடப்புறம்); எனவே கடல் நீரோட்டங்கள் பெரும் சுழல்களாக (கைர்) சுற்றுகின்றன.",
  "t3.ocean":"கேளுங்கள்: லண்டனும் கால்கரியும் ஏறக்குறைய ஒரே அட்சரேகையில் உள்ளன. லண்டனின் குளிர்காலம் ஏன் மிகவும் மிதமானது? (ஒரு வெப்ப நீரோட்டமும் கடலிலிருந்து வரும் காற்றும்.)",
  "t4.ocean":"கடல் மெதுவாகச் சூடாகி மெதுவாகக் குளிர்கிறது; எனவே கடற்கரை நகரங்களுக்கு (மும்பை, சான் பிரான்சிஸ்கோ) மிதமான காலநிலை; உள்நாட்டு நகரங்களில் (டெல்லி, சிகாகோ) கோடை அதிகச் சூடு, குளிர்காலம் அதிகக் குளிர். நீரோட்டங்கள் வெப்பமண்டலத்திலிருந்து துருவங்களுக்கு வெப்பத்தையும் கொண்டு செல்கின்றன.",
  "t2.mountain":"மலைகள் ஏன் குளிர்: ஒவ்வொரு 1000 m உயரத்துக்கும் காற்று சுமார் 6.5 °C குளிர்கிறது. மலையில் ஏறும் ஈரக் காற்று குளிர்ந்து நீராவி சுருங்கிக் காற்று வீசும் பக்கம் மழை பெய்கிறது; மறுபக்கம் வறண்டிருக்கும் (மழை மறைவு).",
  "t3.mountain":"கேளுங்கள்: மேற்குத் தொடர்ச்சி மலையின் கடல் பக்கம் கனமழை பெய்கிறது. அதற்கு உடனே கிழக்கிலுள்ள நிலம் ஏன் மிக வறண்டது?",
  "t4.mountain":"சிம்லா, ஊட்டி, டார்ஜிலிங் போன்ற மலைவாசத் தலங்கள் குளிர்ந்த கோடைக்காக அமைக்கப்பட்டன; அமெரிக்காவில் டென்வர் சுமார் 1600 m உயரத்தில் உள்ளது. உயர் மலைகளில் தாவரங்கள் அட்சரேகையுடன் மாறுவது போலவே உயரத்துடனும் மாறுகின்றன.",
  "t2.change":"அறிவியலாளர்கள் அளந்தது: பூமியின் மேற்பரப்புச் சராசரி வெப்பநிலை 1850–1900 உடன் ஒப்பிடச் சுமார் 1.2 °C உயர்ந்துள்ளது; கடந்த பத்து ஆண்டுகள் பதிவில் மிக வெப்பமானவை. முக்கியக் காரணம் நிலக்கரி, எண்ணெய், எரிவாயு எரித்தலும் காடழிப்பும் சேர்த்த கூடுதல் கார்பன் டைஆக்சைடும் மீத்தேனும்.",
  "t3.change":"கேளுங்கள்: அறிவியலாளர்கள் தனித்த சூடான நாள்களுக்குப் பதிலாகப் பல ஆண்டுச் சராசரிகளை ஏன் ஒப்பிடுகின்றனர்? வெப்பநிலை தவிர வேறு என்ன அளக்கப்படுகிறது? (கடல் மட்டம், பனி, கடல் வெப்பம், மழையளவு.)",
  "t4.change":"ஏற்கனவே தெரியும் விளைவுகள்: கடுமையான வெப்ப அலைகளும் கனமழையும், உருகும் பனியாறுகளும் கடல் பனியும், உயரும் கடல் மட்டமும். தீர்வுகளில் தூய ஆற்றல், திறன், காடுகளைக் காத்தல், நகரங்களையும் விவசாயத்தையும் தகவமைத்தல் அடங்கும்.",
  "q1":"பலகையில்: அட்சரேகை {lat}°, கடல் மட்டத்திலிருந்து {el} m, கடலிலிருந்து {k} km. மாதிரியைக் கொண்டு ஆண்டு சராசரி, வெப்பமான மாதம், குளிரான மாதம் ஆகியவற்றை மதிப்பிடுக.",
  "s1c":"ஆண்டு வேறுபாடு ≈ {r} °C: வெப்பமானது ≈ {h} °C, குளிரானது ≈ {c} °C","a1":"சராசரி சுமார் {T} °C; வெப்பமானது {h} °C, குளிரானது {c} °C",
  "q2":"கடற்கரை நகரம் ஒன்றின் ஆண்டு சராசரி {T} °C. அருகிலுள்ள மலைவாசத் தலம் {h} m உயரத்தில் உள்ளது. அதன் சராசரி வெப்பநிலையை மதிப்பிடுக (காற்று km க்கு 6.5 °C குளிர்கிறது).",
  "q3":"ஒரு வாரத்தின் தினசரி அதிகபட்ச வெப்பநிலைகள் {d} °C. சராசரியைக் காண்க. இந்த ஒரு வாரம் காலநிலையைப் பற்றிச் சொல்லுமா?",
  "s3b":"காலநிலை சுமார் 30 ஆண்டுச் சராசரி; ஒரு வாரம் வானிலை","a3":"{m} °C; இல்லை, ஒரு வாரம் வானிலை, காலநிலை அல்ல",
  "q4":"ஒரு வானிலை நிலையத்தின் சராசரி வெப்பநிலை 1990 களில் {a} °C, 2010 களில் {b} °C. பத்தாண்டுக்கு எவ்வளவு வெப்பமடைந்தது?",
  "s4b":"இரண்டு பத்தாண்டு இடைவெளி: {d} ÷ 2 = {r} °C பத்தாண்டுக்கு","a4":"பத்தாண்டுக்கு {r} °C",
  "c.clim":"மாதவாரிச் சராசரி (மாதிரி)","c.wx":"தினசரி வானிலை","c.norm":"காலநிலைச் சராசரி {T} °C","c.days":"30 நாள்",
  "c.warmc":"வெப்ப நீரோட்டம்","c.coldc":"குளிர் நீரோட்டம்","c.gyre":"கடல் சுழல்","c.cor":"கோரியாலிஸ்: பாதை வலப்புறம் வளைகிறது","c.coast":"கடலிலிருந்து {k} km",
  "c.wet":"காற்று வீசும் பக்கம்: மழை","c.dry":"மழை மறைவு: வறட்சி","c.lapse":"1000 m க்கு −6.5 °C","c.rec":"1850–1900 ஐ விட உலக மேற்பரப்பு வெப்பநிலை",
  "c.src":"உலகப் பதிவுகளிலிருந்து தோராயமாக (உலக வானிலை அமைப்பு, ஐ.பி.சி.சி.)","c.local":"உங்கள் இடம்: இப்போது சுமார் {T} °C, இன்னும் 1.2 °C வெப்பமயமானால் {T2} °C"
 },
 kn:{
  "sw.i_zones":"ಅಕ್ಷಾಂಶ {lat}° (ಸಮಭಾಜಕ ವೃತ್ತದಿಂದ ಎಷ್ಟು ಉತ್ತರ ಅಥವಾ ದಕ್ಷಿಣ), ಸಮುದ್ರ ಮಟ್ಟದಿಂದ {el} m ಎತ್ತರದಲ್ಲಿ, ಕರಾವಳಿಯಿಂದ {k} km ದೂರದಲ್ಲಿರುವ ಒಂದು ಸ್ಥಳವನ್ನು ಆರಿಸಿ.","sw.i_weather":"ಒಂದು ಪಟ್ಟಣ ಅಕ್ಷಾಂಶ {lat}° ನಲ್ಲಿ, ಸಮುದ್ರ ಮಟ್ಟದಿಂದ {el} m ಎತ್ತರದಲ್ಲಿ, ಕರಾವಳಿಯಿಂದ {k} km ಒಳನಾಡಿನಲ್ಲಿದೆ. ಇಂದು ಮಳೆ ಬರಬಹುದು ಅಥವಾ ಬಿಸಿಲಿರಬಹುದು, ಆದರೆ ಸಾಮಾನ್ಯವಾಗಿ ಅಲ್ಲಿ ಹೇಗಿರುತ್ತದೆ?","sw.i_ocean":"ಒಂದು ನಗರ ಅಕ್ಷಾಂಶ {lat}° ನಲ್ಲಿ, ಸಮುದ್ರದಿಂದ {k} km ದೂರದಲ್ಲಿದೆ. ಸಮುದ್ರ ಮತ್ತು ಅದರ ಪ್ರವಾಹಗಳು (ಚಲಿಸುವ ಸಮುದ್ರ ನೀರಿನ ನದಿಗಳು) ಅದರ ವಾಯುಗುಣವನ್ನು ರೂಪಿಸುತ್ತವೆ.","sw.i_mountain":"ಒಂದು ಗುಡ್ಡಗಾಡು ಪಟ್ಟಣ ಸಮುದ್ರ ಮಟ್ಟದಿಂದ {el} m ಎತ್ತರದಲ್ಲಿ, ಅಕ್ಷಾಂಶ {lat}° ನಲ್ಲಿ, ಕರಾವಳಿಯಿಂದ {k} km ದೂರದಲ್ಲಿದೆ.","sw.i_change":"ಅಕ್ಷಾಂಶ {lat}° ನಲ್ಲಿರುವ ಒಂದು ಸ್ಥಳಕ್ಕೆ ಒಂದು ಸಾಮಾನ್ಯ ವಾಯುಗುಣವಿದೆ. ಆದರೆ ಇಡೀ ಭೂಮಿ ನಿಧಾನವಾಗಿ ಬಿಸಿಯಾಗುತ್ತಿದೆ.","sw.wx":"<b>ಹವಾಮಾನ</b> ಎಂದರೆ ಇಂದಿನ ಗಾಳಿಯ ಸ್ಥಿತಿ; <b>ವಾಯುಗುಣ</b> ಎಂದರೆ ಸುಮಾರು 30 ವರ್ಷಗಳ ಸರಾಸರಿ ಹವಾಮಾನ. ವಾಯುಗುಣ ಮುಖ್ಯವಾಗಿ ಅಕ್ಷಾಂಶ, ಎತ್ತರ ಮತ್ತು ಸಮುದ್ರವನ್ನು ಅವಲಂಬಿಸಿದೆ.","sw.cc":"<b>ಹವಾಮಾನ ಬದಲಾವಣೆ</b>: 1850–1900 ರಿಂದ ಭೂಮಿಯ ಸರಾಸರಿ ತಾಪಮಾನ ಸುಮಾರು 1.2 °C ಏರಿದೆ, ಮುಖ್ಯವಾಗಿ ಕಲ್ಲಿದ್ದಲು, ತೈಲ ಮತ್ತು ಅನಿಲ ಸುಡುವುದರಿಂದ ಬಿಡುಗಡೆಯಾಗುವ ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್ (CO₂) ನಿಂದ.","sw.why":"ಸಮಭಾಜಕ ವೃತ್ತದ ಹತ್ತಿರ ಸೂರ್ಯ ನೇರವಾಗಿ ಹೊಳೆಯುತ್ತಾನೆ, ಆದ್ದರಿಂದ ಹೆಚ್ಚು ಬಿಸಿ. ಮೇಲೆ ಏರುವ ಪ್ರತಿ 1000 m ಗೆ ಗಾಳಿ ಸುಮಾರು 6.5 °C ತಣ್ಣಗಾಗುತ್ತದೆ, ಸಮುದ್ರ ಕರಾವಳಿಗಳನ್ನು ಹಿತವಾಗಿಡುತ್ತದೆ.","sw.model":"ನಮ್ಮ ಸರಳ ಮಾದರಿ: ಸಮುದ್ರ ಮಟ್ಟದಲ್ಲಿ, 27 − 0.0071 × {lat} × {lat} ≈ {T0} °C.","sw.climb":"{km} km ಏರಿದರೆ 6.5 × {km} ಕಡಿಮೆಯಾಗುತ್ತದೆ: {T0} − {d} ≈ <b>{T} °C</b> ವಾರ್ಷಿಕ ಸರಾಸರಿ.","sw.avg":"ಅದೇ <b>ವಾರ್ಷಿಕ ಸರಾಸರಿ</b>.","sw.hc":"ಅತ್ಯಂತ ಬಿಸಿ ತಿಂಗಳು ಸುಮಾರು {h} °C, ಅತ್ಯಂತ ತಂಪು ತಿಂಗಳು ಸುಮಾರು {c} °C. ಇದು <b>{z}</b> ವಾಯುಗುಣ.","sw.hcFar":"ಅತ್ಯಂತ ಬಿಸಿ ತಿಂಗಳು ಸುಮಾರು {h} °C, ಅತ್ಯಂತ ತಂಪು ತಿಂಗಳು ಸುಮಾರು {c} °C: ಸಮುದ್ರದಿಂದ ದೂರದಲ್ಲಿ ಬೇಸಿಗೆ ಮತ್ತು ಚಳಿಗಾಲ ಹೆಚ್ಚು ತೀವ್ರ. ಇದು <b>{z}</b> ವಾಯುಗುಣ.","sw.hcNear":"ಅತ್ಯಂತ ಬಿಸಿ ತಿಂಗಳು ಸುಮಾರು {h} °C, ಅತ್ಯಂತ ತಂಪು ತಿಂಗಳು ಸುಮಾರು {c} °C: ಹತ್ತಿರದ ಸಮುದ್ರ ಅವುಗಳನ್ನು ಹತ್ತಿರವಾಗಿಡುತ್ತದೆ. ಇದು <b>{z}</b> ವಾಯುಗುಣ.","sw.tryH":"ಪ್ರಯತ್ನಿಸಿ: ಎತ್ತರದ ಸ್ಲೈಡರ್ ಏರಿಸಿ, ಪರ್ವತದ ಮೇಲಿನ ಚಿನ್ನದ ಬಣ್ಣದ ತಾಪಮಾನ ಗುರುತು ಇಳಿಯುವುದನ್ನು ನೋಡಿ.","sw.tryK":"ಪ್ರಯತ್ನಿಸಿ: ಸಮುದ್ರದಿಂದ ದೂರದ ಸ್ಲೈಡರ್ ಸರಿಸಿ, ಅತ್ಯಂತ ಬಿಸಿ ಮತ್ತು ತಂಪು ತಿಂಗಳುಗಳು ದೂರವಾಗುವುದನ್ನು ನೋಡಿ.","sw.tryLat":"ಪ್ರಯತ್ನಿಸಿ: ಅಕ್ಷಾಂಶದ ಸ್ಲೈಡರ್ ಸರಿಸಿ, ವಾಯುಗುಣ ವಲಯ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.",
  "name":"ಹವಾಮಾನ ಮತ್ತು ವಾಯುಗುಣ: ವಲಯಗಳು, ಸಾಗರ ಪ್ರವಾಹಗಳು, ಹವಾಮಾನ ಬದಲಾವಣೆ",
  "fsub":"ತರಗತಿ ಮಾದರಿ: T = ವಾರ್ಷಿಕ ಸರಾಸರಿ ತಾಪಮಾನ, φ = ಅಕ್ಷಾಂಶ, h = ಸಮುದ್ರ ಮಟ್ಟದಿಂದ ಎತ್ತರ km ನಲ್ಲಿ; ಸಮುದ್ರದಿಂದ ದೂರದ ಸ್ಥಳಗಳಲ್ಲಿ ಬೇಸಿಗೆ ಹೆಚ್ಚು ಬಿಸಿ, ಚಳಿಗಾಲ ಹೆಚ್ಚು ಚಳಿ",
  "idea":"ಹವಾಮಾನ ಎಂದರೆ ಇಂದಿನ ಗಾಳಿಯ ಸ್ಥಿತಿ; ವಾಯುಗುಣ ಎಂದರೆ ಒಂದು ಸ್ಥಳದ ಸುಮಾರು 30 ವರ್ಷಗಳ ಸರಾಸರಿ ಹವಾಮಾನ. ಅದು ಅಕ್ಷಾಂಶ (ಬಿಸಿಲು ಎಷ್ಟು ನೇರವಾಗಿ ಬೀಳುತ್ತದೆ), ಎತ್ತರ, ಸಮುದ್ರದಿಂದ ದೂರ, ಮಾರುತಗಳು ಮತ್ತು ಸಾಗರ ಪ್ರವಾಹಗಳನ್ನು ಅವಲಂಬಿಸಿದೆ. ಮಾನವ ಚಟುವಟಿಕೆಗಳಿಂದ ಬಿಡುಗಡೆಯಾಗುವ ಹಸಿರುಮನೆ ಅನಿಲಗಳಿಂದ ಮುಖ್ಯವಾಗಿ ಭೂಮಿಯ ವಾಯುಗುಣ ಈಗ ಬಿಸಿಯಾಗುತ್ತಿದೆ.",
  "p.lat":"ಅಕ್ಷಾಂಶ","p.el":"ಸಮುದ್ರ ಮಟ್ಟದಿಂದ ಎತ್ತರ","p.k":"ಸಮುದ್ರದಿಂದ ದೂರ",
  "ex.zones":"🌍 ಅಕ್ಷಾಂಶದ ಪ್ರಕಾರ ವಾಯುಗುಣ ವಲಯಗಳು","ex.weather":"🌦️ ಹವಾಮಾನ ಮತ್ತು ವಾಯುಗುಣ","ex.ocean":"🌊 ಸಾಗರ ಪ್ರವಾಹಗಳು, ಕೊರಿಯೊಲಿಸ್ ಪರಿಣಾಮ","ex.mountain":"🏔️ ಪರ್ವತಗಳು, ಕರಾವಳಿ, ಮಳೆ ನೆರಳು","ex.change":"🌡️ ಹವಾಮಾನ ಬದಲಾವಣೆ: ತಾಪದ ದಾಖಲೆ",
  "v.T":"ವಾರ್ಷಿಕ ಸರಾಸರಿ (ಮಾದರಿ)","v.hot":"ಅತಿ ಬಿಸಿ ತಿಂಗಳು","v.cold":"ಅತಿ ಚಳಿ ತಿಂಗಳು","v.z":"ವಾಯುಗುಣ ವಲಯ","v.sun":"ಸಮಭಾಜಕಕ್ಕೆ ಹೋಲಿಸಿ ಮಧ್ಯಾಹ್ನದ ಬಿಸಿಲು",
  "z.trop":"ಉಷ್ಣವಲಯ","z.sub":"ಉಪೋಷ್ಣವಲಯ","z.temp":"ಸಮಶೀತೋಷ್ಣ","z.polar":"ಧ್ರುವೀಯ","z.high":"ಪರ್ವತ ಪ್ರದೇಶ",
  "t1":"ಅಕ್ಷಾಂಶ {lat}° ನಲ್ಲಿ, ಸಮುದ್ರದಿಂದ {el} m ಎತ್ತರದಲ್ಲಿ, ಕರಾವಳಿಯಿಂದ {k} km ದೂರದಲ್ಲಿ, ಮಾದರಿ ವಾರ್ಷಿಕ ಸರಾಸರಿ {T} °C, ಅತಿ ಬಿಸಿ ತಿಂಗಳಲ್ಲಿ ಸುಮಾರು {h} °C, ಅತಿ ಚಳಿ ತಿಂಗಳಲ್ಲಿ {c} °C ಎನ್ನುತ್ತದೆ: {z} ವಾಯುಗುಣ.",
  "t2.zones":"ವಲಯಗಳು ಏಕೆ: ಸಮಭಾಜಕದ ಬಳಿ ವರ್ಷವಿಡೀ ಸೂರ್ಯ ಎತ್ತರದಲ್ಲಿರುತ್ತಾನೆ; ಪ್ರತಿ ಚದರ ಮೀಟರ್‌ಗೆ ಬಲವಾದ ಬಿಸಿಲು. ಧ್ರುವಗಳತ್ತ ಅದೇ ಬಿಸಿಲು ಹೆಚ್ಚು ನೆಲಕ್ಕೆ ಹರಡಿ ಹೆಚ್ಚು ಗಾಳಿಯ ಮೂಲಕ ಸಾಗುತ್ತದೆ; ಆದ್ದರಿಂದ ಚಳಿ ಹೆಚ್ಚು, ಋತುಗಳು ತೀವ್ರ.",
  "t3.zones":"ಕೇಳಿ: ಅಕ್ಷಾಂಶವನ್ನು 0° ರಿಂದ 80° ಕ್ಕೆ ಸರಿಸಿ. ಬೇಸಿಗೆ-ಚಳಿಗಾಲದ ವ್ಯತ್ಯಾಸ ಎಲ್ಲಿ ಹೆಚ್ಚು ಬೆಳೆಯುತ್ತದೆ, ಏಕೆ?",
  "t4.zones":"ಭಾರತ ಉಷ್ಣವಲಯದ ಕನ್ಯಾಕುಮಾರಿಯಿಂದ ತಣ್ಣನೆಯ ಹಿಮಾಲಯದವರೆಗೆ; ಅಮೆರಿಕ ಉಷ್ಣವಲಯದ ಹವಾಯಿ, ಫ್ಲೋರಿಡಾದಿಂದ ಧ್ರುವೀಯ ಅಲಾಸ್ಕಾದವರೆಗೆ. ಬೆಳೆಗಳು, ಮನೆಗಳು, ಉಡುಪು ವಾಯುಗುಣವನ್ನು ಅನುಸರಿಸುತ್ತವೆ.",
  "t2.weather":"ಹವಾಮಾನ ಗಂಟೆ ಗಂಟೆಗೆ, ದಿನ ದಿನಕ್ಕೆ ಬದಲಾಗುತ್ತದೆ (ಬಿಸಿ ವಾರ, ಮಳೆಯ ದಿನ). ವಾಯುಗುಣ ದೀರ್ಘಕಾಲದ ಮಾದರಿ: ಸುಮಾರು 30 ವರ್ಷಗಳ ಸರಾಸರಿ ಮತ್ತು ಸಾಮಾನ್ಯ ವ್ಯಾಪ್ತಿ.",
  "t3.weather":"ಕೇಳಿ: ಒಂದು ತುಂಬಾ ಚಳಿಯ ವಾರ ವಾಯುಗುಣ ತಣ್ಣಗಾಗುತ್ತಿದೆ ಎಂದು ಸಾಬೀತುಪಡಿಸುತ್ತದೆಯೇ? ನಿಮಗೆ ಯಾವ ದತ್ತಾಂಶ ಬೇಕು?",
  "t4.weather":"ಜಲಚಕ್ರ ಹವಾಮಾನ ಮತ್ತು ವಾಯುಗುಣವನ್ನು ಜೋಡಿಸುತ್ತದೆ: ಸೂರ್ಯ ನೀರನ್ನು ಆವಿಯಾಗಿಸುತ್ತಾನೆ, ಮಾರುತಗಳು ಆವಿಯನ್ನು ಒಯ್ಯುತ್ತವೆ, ಅದು ಮಳೆ ಅಥವಾ ಹಿಮವಾಗಿ ಬೀಳುತ್ತದೆ. ಮುಂಗಾರು ಮಳೆ ಭಾರತದ ವಾಯುಗುಣದ ಭಾಗ; ಒಂದು ಬಿರುಗಾಳಿ ಹವಾಮಾನ.",
  "t2.ocean":"ಪ್ರವಾಹಗಳು ಏಕೆ: ಸ್ಥಿರ ಮಾರುತಗಳು ಸಮುದ್ರದ ಮೇಲ್ಮೈಯನ್ನು ಎಳೆಯುತ್ತವೆ; ಭೂಮಿಯ ಭ್ರಮಣ ಚಲಿಸುವ ನೀರು ಮತ್ತು ಗಾಳಿಯನ್ನು ಬಾಗಿಸುತ್ತದೆ (ಕೊರಿಯೊಲಿಸ್ ಪರಿಣಾಮ: ಉತ್ತರ ಗೋಳಾರ್ಧದಲ್ಲಿ ಬಲಕ್ಕೆ, ದಕ್ಷಿಣದಲ್ಲಿ ಎಡಕ್ಕೆ); ಆದ್ದರಿಂದ ಸಾಗರ ಪ್ರವಾಹಗಳು ದೈತ್ಯ ಸುರುಳಿಗಳಲ್ಲಿ (ಗೈರ್) ತಿರುಗುತ್ತವೆ.",
  "t3.ocean":"ಕೇಳಿ: ಲಂಡನ್ ಮತ್ತು ಕ್ಯಾಲ್ಗರಿ ಬಹುತೇಕ ಒಂದೇ ಅಕ್ಷಾಂಶದಲ್ಲಿವೆ. ಲಂಡನ್‌ನ ಚಳಿಗಾಲ ಏಕೆ ತುಂಬಾ ಸೌಮ್ಯ? (ಒಂದು ಬೆಚ್ಚಗಿನ ಪ್ರವಾಹ ಮತ್ತು ಸಮುದ್ರದ ಕಡೆಯ ಗಾಳಿ.)",
  "t4.ocean":"ಸಮುದ್ರ ನಿಧಾನವಾಗಿ ಬಿಸಿಯಾಗಿ ನಿಧಾನವಾಗಿ ತಣ್ಣಗಾಗುತ್ತದೆ; ಆದ್ದರಿಂದ ಕರಾವಳಿ ನಗರಗಳಿಗೆ (ಮುಂಬೈ, ಸ್ಯಾನ್ ಫ್ರಾನ್ಸಿಸ್ಕೊ) ಸೌಮ್ಯ ವಾಯುಗುಣ; ಒಳನಾಡಿನ ನಗರಗಳಲ್ಲಿ (ದೆಹಲಿ, ಶಿಕಾಗೊ) ಬೇಸಿಗೆ ಹೆಚ್ಚು ಬಿಸಿ, ಚಳಿಗಾಲ ಹೆಚ್ಚು ಚಳಿ. ಪ್ರವಾಹಗಳು ಉಷ್ಣವಲಯದಿಂದ ಧ್ರುವಗಳತ್ತ ಶಾಖವನ್ನೂ ಒಯ್ಯುತ್ತವೆ.",
  "t2.mountain":"ಪರ್ವತಗಳು ಏಕೆ ತಂಪು: ಪ್ರತಿ 1000 m ಎತ್ತರಕ್ಕೆ ಗಾಳಿ ಸುಮಾರು 6.5 °C ತಣ್ಣಗಾಗುತ್ತದೆ. ಪರ್ವತ ಏರುವ ತೇವದ ಗಾಳಿ ತಣ್ಣಗಾಗಿ ಆವಿ ಸಾಂದ್ರೀಕರಿಸಿ ಗಾಳಿ ಬೀಸುವ ಕಡೆ ಮಳೆ ಸುರಿಯುತ್ತದೆ; ಆಚೆ ಕಡೆ ಒಣಗಿರುತ್ತದೆ (ಮಳೆ ನೆರಳು).",
  "t3.mountain":"ಕೇಳಿ: ಪಶ್ಚಿಮ ಘಟ್ಟಗಳ ಸಮುದ್ರದ ಕಡೆ ಭಾರಿ ಮುಂಗಾರು ಮಳೆ ಬೀಳುತ್ತದೆ. ಅವುಗಳ ತಕ್ಷಣ ಪೂರ್ವದ ನೆಲ ಏಕೆ ತುಂಬಾ ಒಣ?",
  "t4.mountain":"ಶಿಮ್ಲಾ, ಊಟಿ, ಡಾರ್ಜಿಲಿಂಗ್‌ನಂತಹ ಗಿರಿಧಾಮಗಳನ್ನು ತಂಪಾದ ಬೇಸಿಗೆಗಾಗಿ ಕಟ್ಟಲಾಯಿತು; ಅಮೆರಿಕದಲ್ಲಿ ಡೆನ್ವರ್ ಸುಮಾರು 1600 m ಎತ್ತರದಲ್ಲಿದೆ. ಎತ್ತರದ ಪರ್ವತಗಳಲ್ಲಿ ಸಸ್ಯಗಳು ಅಕ್ಷಾಂಶದೊಂದಿಗೆ ಬದಲಾದಂತೆಯೇ ಎತ್ತರದೊಂದಿಗೂ ಬದಲಾಗುತ್ತವೆ.",
  "t2.change":"ವಿಜ್ಞಾನಿಗಳು ಅಳೆದದ್ದು: ಭೂಮಿಯ ಮೇಲ್ಮೈ ಸರಾಸರಿ ತಾಪಮಾನ 1850–1900ಕ್ಕೆ ಹೋಲಿಸಿದರೆ ಸುಮಾರು 1.2 °C ಏರಿದೆ, ಕಳೆದ ಹತ್ತು ವರ್ಷಗಳು ದಾಖಲೆಯಲ್ಲೇ ಅತಿ ಬಿಸಿ. ಮುಖ್ಯ ಕಾರಣ ಕಲ್ಲಿದ್ದಲು, ತೈಲ, ಅನಿಲ ಸುಡುವುದು ಮತ್ತು ಕಾಡು ಕಡಿಯುವುದರಿಂದ ಹೆಚ್ಚಿದ ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್ ಮತ್ತು ಮೀಥೇನ್.",
  "t3.change":"ಕೇಳಿ: ವಿಜ್ಞಾನಿಗಳು ಒಂದೊಂದು ಬಿಸಿ ದಿನದ ಬದಲು ಹಲವು ವರ್ಷಗಳ ಸರಾಸರಿಗಳನ್ನು ಏಕೆ ಹೋಲಿಸುತ್ತಾರೆ? ತಾಪಮಾನವಲ್ಲದೆ ಇನ್ನೇನು ಅಳೆಯುತ್ತಾರೆ? (ಸಮುದ್ರ ಮಟ್ಟ, ಮಂಜುಗಡ್ಡೆ, ಸಾಗರದ ಶಾಖ, ಮಳೆ.)",
  "t4.change":"ಈಗಾಗಲೇ ಕಾಣುವ ಪರಿಣಾಮಗಳು: ತೀವ್ರ ಬಿಸಿಗಾಳಿ ಮತ್ತು ಭಾರಿ ಮಳೆ, ಕರಗುತ್ತಿರುವ ಹಿಮನದಿಗಳು ಮತ್ತು ಸಮುದ್ರ ಮಂಜುಗಡ್ಡೆ, ಏರುತ್ತಿರುವ ಸಮುದ್ರ ಮಟ್ಟ. ಪರಿಹಾರಗಳಲ್ಲಿ ಶುದ್ಧ ಶಕ್ತಿ, ದಕ್ಷತೆ, ಕಾಡುಗಳ ರಕ್ಷಣೆ ಮತ್ತು ನಗರ-ಕೃಷಿಯನ್ನು ಹೊಂದಿಸಿಕೊಳ್ಳುವುದು ಸೇರಿವೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: ಅಕ್ಷಾಂಶ {lat}°, ಸಮುದ್ರ ಮಟ್ಟದಿಂದ {el} m, ಸಮುದ್ರದಿಂದ {k} km. ಮಾದರಿಯಿಂದ ವಾರ್ಷಿಕ ಸರಾಸರಿ, ಅತಿ ಬಿಸಿ ಮತ್ತು ಅತಿ ಚಳಿ ತಿಂಗಳನ್ನು ಅಂದಾಜಿಸಿ.",
  "s1c":"ವಾರ್ಷಿಕ ವ್ಯತ್ಯಾಸ ≈ {r} °C: ಅತಿ ಬಿಸಿ ≈ {h} °C, ಅತಿ ಚಳಿ ≈ {c} °C","a1":"ಸರಾಸರಿ ಸುಮಾರು {T} °C; ಅತಿ ಬಿಸಿ {h} °C, ಅತಿ ಚಳಿ {c} °C",
  "q2":"ಕರಾವಳಿ ನಗರದ ವಾರ್ಷಿಕ ಸರಾಸರಿ {T} °C. ಹತ್ತಿರದ ಗಿರಿಧಾಮ {h} m ಎತ್ತರದಲ್ಲಿದೆ. ಅದರ ಸರಾಸರಿ ತಾಪಮಾನ ಅಂದಾಜಿಸಿ (ಗಾಳಿ ಪ್ರತಿ km ಗೆ 6.5 °C ತಣ್ಣಗಾಗುತ್ತದೆ).",
  "q3":"ಒಂದು ವಾರದ ದೈನಂದಿನ ಗರಿಷ್ಠ ತಾಪಮಾನಗಳು {d} °C. ಸರಾಸರಿ ಕಂಡುಹಿಡಿಯಿರಿ. ಈ ಒಂದು ವಾರ ವಾಯುಗುಣದ ಬಗ್ಗೆ ಹೇಳುತ್ತದೆಯೇ?",
  "s3b":"ವಾಯುಗುಣ ಸುಮಾರು 30 ವರ್ಷಗಳ ಸರಾಸರಿ; ಒಂದು ವಾರ ಹವಾಮಾನ","a3":"{m} °C; ಇಲ್ಲ, ಒಂದು ವಾರ ಹವಾಮಾನ, ವಾಯುಗುಣವಲ್ಲ",
  "q4":"ಒಂದು ಹವಾಮಾನ ಕೇಂದ್ರದ ಸರಾಸರಿ ತಾಪಮಾನ 1990ರ ದಶಕದಲ್ಲಿ {a} °C, 2010ರ ದಶಕದಲ್ಲಿ {b} °C. ಪ್ರತಿ ದಶಕಕ್ಕೆ ಎಷ್ಟು ಬಿಸಿಯಾಯಿತು?",
  "s4b":"ಎರಡು ದಶಕಗಳ ಅಂತರ: {d} ÷ 2 = ದಶಕಕ್ಕೆ {r} °C","a4":"ದಶಕಕ್ಕೆ {r} °C",
  "c.clim":"ತಿಂಗಳುವಾರು ಸರಾಸರಿ (ಮಾದರಿ)","c.wx":"ದೈನಂದಿನ ಹವಾಮಾನ","c.norm":"ವಾಯುಗುಣ ಸರಾಸರಿ {T} °C","c.days":"30 ದಿನ",
  "c.warmc":"ಬೆಚ್ಚಗಿನ ಪ್ರವಾಹ","c.coldc":"ತಣ್ಣನೆಯ ಪ್ರವಾಹ","c.gyre":"ಸಾಗರ ಸುರುಳಿ","c.cor":"ಕೊರಿಯೊಲಿಸ್: ಪಥ ಬಲಕ್ಕೆ ಬಾಗುತ್ತದೆ","c.coast":"ಸಮುದ್ರದಿಂದ {k} km",
  "c.wet":"ಗಾಳಿ ಬೀಸುವ ಕಡೆ: ಮಳೆ","c.dry":"ಮಳೆ ನೆರಳು: ಒಣ","c.lapse":"ಪ್ರತಿ 1000 m ಗೆ −6.5 °C","c.rec":"1850–1900ಕ್ಕಿಂತ ಮೇಲೆ ಜಾಗತಿಕ ಮೇಲ್ಮೈ ತಾಪ",
  "c.src":"ಜಾಗತಿಕ ದಾಖಲೆಗಳಿಂದ ಅಂದಾಜು (ವಿಶ್ವ ಹವಾಮಾನ ಸಂಸ್ಥೆ, ಐಪಿಸಿಸಿ)","c.local":"ನಿಮ್ಮ ಸ್ಥಳ: ಈಗ ಸುಮಾರು {T} °C, ಇನ್ನೂ 1.2 °C ಬಿಸಿಯಾದರೆ {T2} °C"
 }
},
kw:{
  en:{law:["climate","climate zone","weather and climate","weather vs climate","ocean current","coriolis","rain shadow","climate change","global warming","tropical climate","temperate"],
    ex:{zones:["climate zone","tropical","temperate","polar","latitude and climate"],weather:["weather vs climate","weather and climate","difference between weather and climate","daily temperature"],ocean:["ocean current","coriolis","gyre","coastal climate","gulf stream"],
      mountain:["mountain climate","hill station","altitude","rain shadow","windward"],change:["climate change","global warming","temperature record","warming trend"]},
    param:{lat:["latitude"]},cl:["climate","coriolis","rain shadow","ocean current","global warming"]},
  es:{law:["clima","zona climática","tiempo y clima","corriente marina","coriolis","sombra de lluvia","cambio climático","calentamiento global"],
    ex:{zones:["zona climática","tropical","templada","polar"],weather:["tiempo y clima","tiempo frente a clima","diferencia entre tiempo y clima"],ocean:["corriente marina","coriolis","giro oceánico","clima costero"],mountain:["clima de montaña","altitud","sombra de lluvia","barlovento"],change:["cambio climático","calentamiento global","registro de temperatura"]},
    cl:["clima","coriolis","sombra de lluvia","corriente marina","calentamiento global"]},
  hi:{law:["जलवायु","जलवायु कटिबंध","मौसम और जलवायु","महासागरीय धारा","कोरियॉलिस","वृष्टि छाया","जलवायु परिवर्तन","ग्लोबल वार्मिंग","वैश्विक तापन"],
    ex:{zones:["कटिबंध","उष्णकटिबंधीय","शीतोष्ण","ध्रुवीय"],weather:["मौसम और जलवायु","मौसम बनाम जलवायु","अंतर"],ocean:["महासागरीय धारा","कोरियॉलिस","तटीय"],mountain:["पर्वतीय जलवायु","पहाड़","ऊँचाई","वृष्टि छाया"],change:["जलवायु परिवर्तन","वैश्विक तापन","ग्लोबल वार्मिंग","तापमान रिकॉर्ड"]},
    cl:["जलवायु","कोरियॉलिस","वृष्टि छाया","महासागरीय धारा"]},
  te:{law:["శీతోష్ణస్థితి","శీతోష్ణ మండల","వాతావరణ మండల","వాతావరణం, శీతోష్ణ","సముద్ర ప్రవాహ","కొరియాలిస్","వర్షచ్ఛాయ","శీతోష్ణస్థితి మార్పు","భూతాపం"],
    ex:{zones:["మండలాలు","ఉష్ణమండల","సమశీతోష్ణ","ధ్రువ"],weather:["వాతావరణం vs","వాతావరణం, శీతోష్ణ","తేడా"],ocean:["సముద్ర ప్రవాహ","కొరియాలిస్","తీర"],mountain:["పర్వత","హిల్ స్టేషన్","ఎత్తు","వర్షచ్ఛాయ"],change:["శీతోష్ణస్థితి మార్పు","భూతాపం","ఉష్ణోగ్రత రికార్డు"]},
    cl:["శీతోష్ణస్థితి","కొరియాలిస్","వర్షచ్ఛాయ","సముద్ర ప్రవాహ","భూతాపం"]},
  ta:{law:["காலநிலை","காலநிலை மண்டல","வானிலையும் காலநிலையும்","கடல் நீரோட்ட","கோரியாலிஸ்","மழை மறைவு","காலநிலை மாற்ற","புவி வெப்பமயமாதல்"],
    ex:{zones:["மண்டலங்கள்","வெப்பமண்டல","மிதவெப்ப","துருவ"],weather:["வானிலையும் காலநிலையும்","வேறுபாடு"],ocean:["கடல் நீரோட்ட","கோரியாலிஸ்","கடற்கரை"],mountain:["மலைப்பகுதி","மலைவாசத்","உயரம்","மழை மறைவு"],change:["காலநிலை மாற்ற","புவி வெப்பமயமாதல்","வெப்பநிலைப் பதிவு"]},
    cl:["காலநிலை","கோரியாலிஸ்","மழை மறைவு","கடல் நீரோட்ட"]},
  kn:{law:["ವಾಯುಗುಣ","ವಾಯುಗುಣ ವಲಯ","ಹವಾಮಾನ ಮತ್ತು ವಾಯುಗುಣ","ಸಾಗರ ಪ್ರವಾಹ","ಕೊರಿಯೊಲಿಸ್","ಮಳೆ ನೆರಳು","ಹವಾಮಾನ ಬದಲಾವಣೆ","ಜಾಗತಿಕ ತಾಪಮಾನ"],
    ex:{zones:["ವಲಯಗಳು","ಉಷ್ಣವಲಯ","ಸಮಶೀತೋಷ್ಣ","ಧ್ರುವೀಯ"],weather:["ಹವಾಮಾನ ಮತ್ತು ವಾಯುಗುಣ","ವ್ಯತ್ಯಾಸ"],ocean:["ಸಾಗರ ಪ್ರವಾಹ","ಕೊರಿಯೊಲಿಸ್","ಕರಾವಳಿ"],mountain:["ಪರ್ವತ","ಗಿರಿಧಾಮ","ಎತ್ತರ","ಮಳೆ ನೆರಳು"],change:["ಹವಾಮಾನ ಬದಲಾವಣೆ","ಜಾಗತಿಕ ತಾಪಮಾನ","ತಾಪಮಾನ ದಾಖಲೆ"]},
    cl:["ವಾಯುಗುಣ","ಕೊರಿಯೊಲಿಸ್","ಮಳೆ ನೆರಳು","ಸಾಗರ ಪ್ರವಾಹ","ಹವಾಮಾನ ಬದಲಾವಣೆ"]}
}
});
})(window.TB);
