// The Water Cycle — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick}=TB;
const ID='watercycle', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
// Saturation vapour pressure (Magnus): eₛ = 0.611 × 10^(7.5T ÷ (237.3 + T)) kPa; vapour in the air e = RH × eₛ.
// Evaporation from open water, Dalton's law as a classroom estimate: E ≈ (1 + 0.5u) × (eₛ − e) mm per day (pressures in kPa).
// Dew point from the same formula backwards; cloud base ≈ 125 m for every °C between air temperature and dew point.
// Glacier: ice melts about 7 mm a day for each °C above 0 (degree-day estimate). Grass on a clear night is about 3 °C colder than the air.
const H=i=>{ const s=Math.sin(i*45.17+7.7)*43758.5453; return s-Math.floor(s); };
TB.topic({
id:ID, subj:'bio', tab:'earth', ord:34,
hint:[],
route:[{kw:'wc',s:10}],   // water cycle / dew / puddle / glacier words: beat transpiration's humidity boost and latent heat's evaporation
formula:'E ≈ (1 + 0.5u) × (e<sub>s</sub> − e)',
params:{ T:{l:'p.T',u:'°C',min:0,max:45,step:1}, RH:{l:'p.RH',u:'%',min:10,max:100,step:1}, w:{l:'p.w',u:'m/s',min:0,max:8,step:0.5,kind:'speed'} },
examples:[
  {id:'puddle',set:{T:32,RH:50,w:3},d:5},
  {id:'monsoon',set:{T:30,RH:90,w:6}},
  {id:'dew',set:{T:16,RH:92,w:0.5}},
  {id:'glacier',set:{T:6,RH:60,w:4}}
],
calc(p){ const es=0.611*Math.pow(10,7.5*p.T/(237.3+p.T)), e=es*p.RH/100, D=es-e, E=(1+0.5*p.w)*D, g=Math.log10(e/0.611), Td=237.3*g/(7.5-g), h=Math.max(0,125*(p.T-Td));
  return {es,e,D,E,Td,h,Tg:p.T-3,M:7*Math.max(0,p.T)}; },
vals(p,r,ex){ const v=[[tx('v.es'),fmt(r.es,2)+' kPa'],[tx('v.e'),fmt(r.e,2)+' kPa'],[tx('v.E'),fmt(r.E,1)+' '+tx('u.mmd')],[tx('v.Td'),fmt(r.Td,1)+' °C'],[tx('v.h'),fmt(Math.round(r.h),0)+' m']];
  if(ex.id==='puddle') v.push([tx('v.dry'),r.E>0.05?fmt(ex.d/r.E*24)+' h':'—']);
  if(ex.id==='dew') v.push([tx('v.grass'),fmt(r.Tg)+' °C'],[tx('v.dew'),tx(r.Tg<=r.Td?'yes':'no')]);
  if(ex.id==='glacier') v.push([tx('v.melt'),fmt(r.M)+' '+tx('u.mmd')]);
  if(ex.id==='monsoon') v.push([tx('v.rain'),tx(p.RH>=80?'yes':'no')]);
  return v; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const T=fmt(p.T), RH=fmt(p.RH), E=fmt(r.E,1), Td=fmt(r.Td,1), id=ex.id, out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  out.push(S('intro.'+id,{d:ex.d})+' '+S('air',{T,RH,w:fmt(p.w)}));
  out.push(S('cycle'));
  out.push(r.D<1e-6?S('full'):S('evap',{T,es:fmt(r.es,2),e:fmt(r.e,2),D:fmt(r.D,2),w:fmt(p.w),E}));
  if(id==='puddle') out.push(r.E>0.05?S('dry',{d:ex.d,E,h:fmt(ex.d/r.E*24)}):S('noDry'));
  else if(id==='monsoon') out.push(r.h<1?S('monLow',{Td})+' '+(p.RH>=80?S('rainLikely'):'')
    :S('monHigh',{Td,h:fmt(Math.round(r.h),0)})+' '+(p.RH>=80?S('humid'):S('notHumid')));
  else if(id==='dew') out.push(r.Tg<=r.Td?S(r.Tg<=0?'frost':'dewYes',{g:fmt(r.Tg),Td}):S('dewNo',{g:fmt(r.Tg),Td}));
  else out.push(p.T>0?S('melt',{T,M:fmt(r.M)}):S('noMelt'));
  out.push(S(id==='dew'?'tryDew':id==='glacier'?'tryGlacier':'tryEvap'));
  return out; },
talk(p,r,ex){ const id=ex.id; let t3;
  if(id==='puddle') t3=r.E>0.05?tx('t3.puddle',{d:ex.d,hr:fmt(ex.d/r.E*24)}):tx('t3.puddle0');
  else if(id==='dew') t3=tx(r.Tg<=r.Td?'t3.dewy':'t3.dewn',{Tg:fmt(r.Tg),Td:fmt(r.Td,1)});
  else if(id==='glacier') t3=tx('t3.glacier',{T:fmt(p.T),M:fmt(r.M)});
  else t3=tx('t3.monsoon',{Td:fmt(r.Td,1),T:fmt(p.T)});
  return [tx('t1',{T:fmt(p.T),es:fmt(r.es,2),RH:fmt(p.RH),e:fmt(r.e,2),D:fmt(r.D,2),w:fmt(p.w),E:fmt(r.E,1)}),tx('t2',{T:fmt(p.T),Td:fmt(r.Td,1),h:fmt(Math.round(r.h),0)}),t3,tx('t4.'+id)]; },
draw(c,W,H0,p,r,t,ex){
  const id=ex.id, fin=t>=999, tt=fin?0:t, ph=fin?1:clamp((t%8)/6,0,1);
  if(id==='dew') sky(c,W,H0,'#2c3e70','#f6c28b'); else if(id==='monsoon') sky(c,W,H0,'#546e7a','#90a4ae'); else sky(c,W,H0);
  // sun (low and orange at dawn for dew)
  c.fillStyle=id==='dew'?'#ff9800':'#ffd54f'; c.beginPath(); c.arc(90,id==='dew'?330:90,26+p.T*0.4,0,7); c.fill();
  // mountain with ice, land, sea
  c.fillStyle='#8d8d8d'; c.beginPath(); c.moveTo(560,440); c.lineTo(800,190); c.lineTo(960,320); c.lineTo(960,440); c.fill();
  const ice=id==='glacier'?1:0.45; c.fillStyle='#e3f2fd'; c.beginPath(); c.moveTo(800,190); c.lineTo(800-70*ice,190+75*ice); c.lineTo(800-20*ice,205+60*ice); c.lineTo(800+10,190+130*ice); c.lineTo(800+60*ice,190+50*ice); c.fill();
  c.fillStyle='#7cb342'; c.beginPath(); c.moveTo(380,440); c.quadraticCurveTo(600,420,960,436); c.lineTo(960,540); c.lineTo(380,540); c.fill();
  c.fillStyle='#1e88e5'; c.fillRect(0,440,430,100); c.strokeStyle='rgba(255,255,255,0.5)'; c.lineWidth=2;
  for(let i=0;i<6;i++){ const y=455+i*14, o=(tt*30+i*40)%80; c.beginPath(); for(let x=-80+o;x<430;x+=80){ c.moveTo(x,y); c.quadraticCurveTo(x+20,y-5,x+40,y); } c.stroke(); }
  // river from the ice back to the sea (collection), flowing dashes
  c.strokeStyle='#42a5f5'; c.lineWidth=id==='glacier'?12:8; c.beginPath(); c.moveTo(790,300); c.quadraticCurveTo(640,360,560,420); c.quadraticCurveTo(500,460,420,470); c.stroke();
  c.strokeStyle='rgba(255,255,255,0.8)'; c.lineWidth=2; c.setLineDash([8,14]); c.lineDashOffset=-tt*30; c.stroke(); c.setLineDash([]); c.lineDashOffset=0;
  if(id==='glacier'&&p.T>0){ c.fillStyle='#90caf9'; for(let i=0;i<5;i++){ const yy=300+((tt*60*Math.min(1,p.T/10)+i*25)%60); c.beginPath(); c.arc(790+i*4-8,yy,3,0,7); c.fill(); } }
  // evaporation: vapour rising from the sea, more and faster when E is bigger
  const nE=Math.round(clamp(r.E*2.5,1,40)), sp=10+r.E*4; c.fillStyle='rgba(255,255,255,0.75)';
  for(let i=0;i<nE;i++){ const life=((tt*sp/200)+H(i))%1, x=40+H(i+3)*360+Math.sin(tt*2+i)*6, y=435-life*220; c.globalAlpha=1-life; c.beginPath(); c.arc(x,y,3,0,7); c.fill(); }
  c.globalAlpha=1;
  // cloud at the cloud base (scaled), darker and bigger when the air is humid
  const cy=clamp(400-r.h*0.11,120,330), cx=330+40*Math.sin(tt*0.4), sz=0.6+0.6*p.RH/100, dk=clamp((p.RH-50)/50,0,1);
  const g=Math.round(250-140*dk); if(!(id==='dew'&&p.RH<95)){ c.fillStyle=`rgb(${g},${g},${Math.min(255,g+8)})`;
    for(const [dx,dy,rr0] of [[-60,0,34],[-25,-22,40],[20,-14,42],[58,2,32],[0,6,38]]){ c.beginPath(); c.arc(cx+dx*sz,cy+dy*sz,rr0*sz*(0.85+0.15*ph),0,7); c.fill(); } }
  const raining=p.RH>=80&&id!=='dew';
  if(raining){ c.strokeStyle='rgba(144,202,249,0.9)'; c.lineWidth=2; const n=Math.round((p.RH-75)*2);
    for(let i=0;i<n;i++){ const x=cx-70*sz+H(i)*140*sz, y0=cy+30*sz, L=436-y0, y=y0+((tt*260+H(i+5)*L)%L); c.beginPath(); c.moveTo(x,y); c.lineTo(x-3,y+12); c.stroke(); } }
  // dew on grass at dawn, or fog when the air is near saturation
  if(id==='dew'){ c.strokeStyle='#33691e'; c.lineWidth=3; for(let i=0;i<26;i++){ const x=450+i*17, hgt=26+H(i)*22; c.beginPath(); c.moveTo(x,536); c.quadraticCurveTo(x+6,536-hgt*0.6,x+3+Math.sin(tt+i)*2,536-hgt); c.stroke();
      if(r.Tg<=r.Td){ const a=ph; c.fillStyle='rgba(225,245,254,'+a+')'; c.beginPath(); c.arc(x+3,536-hgt+2,3+2*a,0,7); c.fill(); } }
    if(p.T-r.Td<1.5){ c.fillStyle='rgba(255,255,255,0.35)'; c.fillRect(380,480,580,60); } }
  // puddle drying on the land over half a day of sun
  if(id==='puddle'){ const rem=clamp(1-(r.E*12*ph/24)/ex.d,0,1); c.fillStyle='#64b5f6'; c.beginPath(); c.ellipse(650,492,10+70*rem,4+16*rem,0,0,7); c.fill(); c.strokeStyle='#5d4037'; c.lineWidth=2; c.beginPath(); c.ellipse(650,492,82,22,0,0,7); c.stroke();
    label(c,tx('c.puddle',{d:fmt(ex.d*rem,1)}),650,522,THEME.ink,13); }
  // stage labels
  label(c,'⬆ '+tx('c.evap'),220,cy+(436-cy)*0.55,THEME.ink,14);
  if(!(id==='dew'&&p.RH<95)) label(c,tx('c.cond'),cx,cy-58*sz,THEME.ink,14);
  if(raining) label(c,'⬇ '+tx('c.prec'),cx+150,cy+70,THEME.vel,14);
  label(c,tx('c.coll'),560,470,THEME.ink,13);
  if(id==='glacier') label(c,tx('c.melt',{M:fmt(r.M)}),790,262,THEME.vel,13);
  if(id==='dew') label(c,tx(r.Tg<=r.Td?'c.dew':'c.nodew',{Tg:fmt(r.Tg)}),700,470,THEME.ink,13);
  label(c,tx('c.ex.'+id),200,28,THEME.ink,15);
  readout(c,['eₛ = '+fmt(r.es,2)+' kPa · e = '+fmt(r.e,2)+' kPa',tx('c.E',{E:fmt(r.E,1)}),tx('c.Td',{Td:fmt(r.Td,1)}),tx('c.h',{h:fmt(Math.round(r.h),0)})],600,12);
},
problems(p,r,ex){
  const h=Math.round(r.h);
  const cur={from:true,q:tx('q1',{T:fmt(p.T),RH:fmt(p.RH),w:fmt(p.w)}),
    steps:[`eₛ = 0.611 × 10^(7.5 × ${fmt(p.T)} ÷ (237.3 + ${fmt(p.T)})) = ${fmt(r.es,2)} kPa`,`e = ${fmt(p.RH)} % × ${fmt(r.es,2)} = ${fmt(r.e,2)} kPa`,
      `E ≈ (1 + 0.5 × ${fmt(p.w)}) × (${fmt(r.es,2)} − ${fmt(r.e,2)}) = ${fmt(r.E,1)} ${tx('u.mmd')}`,tx('s1d',{Td:fmt(r.Td,1)}),`h ≈ 125 × (${fmt(p.T)} − ${fmt(r.Td,1)}) = ${fmt(h,0)} m`],
    ans:tx('a1',{E:fmt(r.E,1),Td:fmt(r.Td,1),h:fmt(h,0)})};
  const A2=pick([100,500,2000]), E2=pick([4,5,6,8]), n2=pick([7,10,30]), L1=A2*E2;
  const q2={q:tx('q2',{A:A2,E:E2,n:n2}),steps:[tx('s2a',{A:A2,E:E2,L:fmt(L1)}),`${fmt(L1)} × ${n2} = ${fmt(L1*n2)} L`],ans:tx('a2',{L:fmt(L1*n2)})};
  const T3=pick([28,30,32,35]), d3=pick([4,6,8,10]), Td3=T3-d3;
  const q3={q:tx('q3',{T:T3,Td:Td3}),steps:[`T − Td = ${T3} − ${Td3} = ${d3} °C`,`h ≈ 125 × ${d3} = ${125*d3} m`],ans:tx('a3',{h:fmt(125*d3)})};
  const A4=pick([50,80,120,200]), R4=pick([10,20,50]);
  const q4={q:tx('q4',{A:A4,R:R4}),steps:[tx('s4a'),`${A4} × ${R4} = ${fmt(A4*R4)} L`],ans:tx('a4',{L:fmt(A4*R4)})};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){
  const low=x.raw.toLowerCase(), K=x.KW, aft=n=>low.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim().slice(0,14), bef=n=>low.slice(Math.max(0,n.at-20),n.at), st=(a,l)=>(l||[]).some(w=>a.startsWith(w));
  nums.forEach(n=>{ const a=aft(n);
    if(n.kind==='speed'){ setP('w',n.v*n.f); n.kind='used'; return; }
    if(n.kind==='angle'||(!n.kind&&st(a,K.tempw))){ setP('T',n.v); n.kind='used'; return; }
    if(n.kind) return;
    if(a.startsWith('%')||st(a,K.pctw)){ setP('RH',n.v); n.kind='used'; return; }
    const b=bef(n).split(/[,;:]/).pop();
    if(x.has(b,K.windw)){ setP('w',n.v); n.kind='used'; return; }
    if(x.has(b,K.humw)){ setP('RH',n.v); n.kind='used'; } }); },
tests:[
  ["en","puddle drying in the sun after rain: 32 °C, 50 % humidity, wind 3 m/s","puddle",{"T":32,"RH":50,"w":3}],
  ["en","monsoon clouds over the sea in the water cycle: 30 °C, 90 % humidity, wind 6 m/s","monsoon",{"T":30,"RH":90,"w":6}],
  ["en","morning dew on the grass: air at 16 °C, humidity 92 %","dew",{"T":16,"RH":92}],
  ["en","glacier melt feeding a river: 6 °C and 60 % humidity","glacier",{"T":6,"RH":60}],
  ["en","water cycle: a puddle evaporating at 40 °C with 20 % humidity and a 5 m/s wind","puddle",{"T":40,"RH":20,"w":5}],
  ["es","un charco se seca al sol: 32 °C, 50 % de humedad, viento de 3 m/s","puddle",{"T":32,"RH":50,"w":3}],
  ["hi","घास पर सुबह की ओस: 16 डिग्री, 92 % आर्द्रता","dew",{"T":16,"RH":92}],
  ["te","హిమానీనదం కరగడం, జల చక్రం: 6 డిగ్రీలు, 60 % తేమ","glacier",{"T":6,"RH":60}],
  ["ta","பருவமழை மேகங்கள், நீர் சுழற்சி: 30 டிகிரி, 90 % ஈரப்பதம், காற்று 6 m/s","monsoon",{"T":30,"RH":90,"w":6}],
  ["kn","ಬಿಸಿಲಿನಲ್ಲಿ ಒಣಗುವ ನೀರಿನ ಗುಂಡಿ, ಜಲಚಕ್ರ: 32 ಡಿಗ್ರಿ, 50 % ಆರ್ದ್ರತೆ, ಗಾಳಿ 3 m/s","puddle",{"T":32,"RH":50,"w":3}]
],
i18n:{
 en:{
   "sw.intro.puddle":"After rain, a puddle {d} mm deep (mm: millimetres) lies in the sun.","sw.intro.monsoon":"Monsoon winds carry wet sea air over the land.","sw.intro.dew":"It is a clear, calm night; at dawn we check the grass for dew.","sw.intro.glacier":"A glacier (a river of ice) feeds a mountain river.","sw.air":"The air is {T} °C, {RH} % humid (how full of vapour it is), with a wind of {w} m/s.","sw.cycle":"In the <b>water cycle</b>, the Sun turns water into invisible vapour (<b>evaporation</b>). Cooler air turns vapour back into droplets (<b>condensation</b>): clouds, dew, fog. Then it falls as rain or snow.","sw.full":"The air is completely full of vapour (100 %), so water <b>cannot evaporate</b> at all now.","sw.evap":"Air at {T} °C can hold up to {es} kPa of vapour (kPa: a pressure unit); it holds {e}, so room is left: {D}. Adding the wind, evaporation ≈ (1 + 0.5 × {w}) × {D} ≈ <b>{E} mm a day</b>.","sw.dry":"So the {d} mm puddle dries in about {d} ÷ {E} × 24 ≈ <b>{h} hours</b>. Hot, dry, windy air dries it fastest.","sw.noDry":"So the puddle hardly dries at all, like clothes in the rainy season.","sw.monLow":"The <b>dew point</b> (where vapour turns to droplets) is {Td} °C, the same as the air, so cloud and fog sit right at the ground.","sw.rainLikely":"Rain is likely.","sw.monHigh":"The <b>dew point</b> (where vapour turns to droplets) is {Td} °C. Rising air cools to it about {h} m up, where clouds form.","sw.humid":"The air is very humid, so rain is likely.","sw.notHumid":"The air is not humid enough for much rain.","sw.dewYes":"At night the grass cools to {g} °C, at or below the <b>dew point</b> ({Td} °C, where vapour turns to droplets). So <b>dew</b> forms on it.","sw.frost":"At night the grass cools to {g} °C, at or below the <b>dew point</b> ({Td} °C, where vapour turns to droplets). So <b>frost (frozen dew)</b> forms on it.","sw.dewNo":"At night the grass cools to {g} °C, still above the <b>dew point</b> ({Td} °C, where vapour turns to droplets). So <b>no dew</b> forms.","sw.melt":"Ice melts about 7 mm a day for each °C above 0: 7 × {T} = <b>{M} mm a day</b>. That melt keeps the river flowing in dry months.","sw.noMelt":"At 0 °C the ice does <b>not melt</b>, so the glacier gives the river no extra water.","sw.tryDew":"Try it: lower the humidity slider and watch the dew label under the grass change.","sw.tryGlacier":"Try it: raise the temperature and watch the blue \"melt\" number grow.","sw.tryEvap":"Try it: move the humidity slider and watch the evaporation number change.",
  "name":"The Water Cycle","short":"evaporation → clouds → rain",
  "fsub":"E = evaporation (mm of water a day), u = wind speed (m/s), eₛ = the most water vapour the air can hold at this temperature, e = the vapour it holds (e = humidity × eₛ), both in kPa. Clouds form where rising air reaches the dew point: about 125 m up for each °C between air temperature and dew point.",
  "idea":"The Sun warms water in seas, lakes and puddles and it evaporates into invisible vapour. Rising air cools; at the dew point the vapour condenses into droplets that make clouds, dew and fog. Droplets join and fall as rain or snow (precipitation), then rivers and glaciers carry the water back to the sea – and it starts again.",
  "p.T":"air temperature","p.RH":"relative humidity","p.w":"wind speed",
  "ex.puddle":"☀️ Puddle drying in the sun","ex.monsoon":"🌧️ Monsoon clouds","ex.dew":"🌱 Morning dew on grass","ex.glacier":"🏔️ Glacier melt",
  "v.es":"vapour the air could hold eₛ","v.e":"vapour in the air e","v.E":"evaporation E","v.Td":"dew point","v.h":"cloud base",
  "v.dry":"time for the puddle to dry","v.grass":"grass at night","v.dew":"dew forms?","v.melt":"ice melt","v.rain":"rain likely?",
  "yes":"yes","no":"no","u.mmd":"mm/day",
  "c.ex.puddle":"puddle after rain","c.ex.monsoon":"monsoon sea air","c.ex.dew":"clear calm night, dawn","c.ex.glacier":"glacier feeding a river",
  "c.evap":"evaporation","c.cond":"condensation","c.prec":"precipitation","c.coll":"collection",
  "c.E":"evaporation ≈ {E} mm/day","c.Td":"dew point = {Td} °C","c.h":"cloud base ≈ {h} m",
  "c.puddle":"puddle: {d} mm left","c.melt":"melt: {M} mm/day","c.dew":"grass {Tg} °C: dew","c.nodew":"grass {Tg} °C: no dew",
  "t1":"At {T} °C air can hold vapour up to eₛ = {es} kPa; at {RH} % humidity it has e = {e} kPa. The gap ({D} kPa) and the wind ({w} m/s) make water evaporate: about {E} mm a day from open water.",
  "t2":"Rising air cools until it reaches its dew point ({Td} °C); then vapour condenses into droplets. With air at {T} °C, clouds form about {h} m up.",
  "t3.puddle":"At this rate a {d} mm deep puddle dries in about {hr} h of open air. Ask: why do clothes and puddles dry faster on a hot, windy day than on a humid one?",
  "t3.puddle0":"The air is full of vapour (100 % humidity), so the puddle hardly dries. Ask: why do clothes take so long to dry in the rainy season?",
  "t3.monsoon":"Monsoon winds bring very humid sea air: the dew point ({Td} °C) is close to the air temperature ({T} °C), so clouds form low and heavy rain is likely. Ask: why does more rain fall on the side of the hills facing the sea?",
  "t3.dewy":"On a clear, calm night the grass cools to about {Tg} °C, below the dew point ({Td} °C), so vapour condenses on it as dew. Ask: why is there more dew after clear nights than cloudy ones?",
  "t3.dewn":"On a clear night the grass cools to about {Tg} °C, still above the dew point ({Td} °C), so no dew forms. Ask: what change in the weather would make dew appear?",
  "t3.glacier":"At {T} °C the ice melts about {M} mm a day (about 7 mm for each °C above 0). Ask: why do rivers fed by glaciers, like the Ganga, keep flowing in the hot, dry months?",
  "t4.puddle":"Evaporation takes heat from the water: this is why sweat, a wet cloth or a clay pot cools. Water evaporating from seas, lakes and puddles is the start of the water cycle.",
  "t4.monsoon":"The monsoon brings most of India's yearly rain between June and September. Rooftop rainwater harvesting stores some of it for the dry months.",
  "t4.dew":"Dew forms on grass, car windows and spider webs. Fog is the same condensation happening in the air near the ground.",
  "t4.glacier":"About two-thirds of Earth's fresh water is frozen in ice. Glacier water flows to the sea in rivers and evaporates again: the cycle never stops.",
  "q1":"On the board: air at {T} °C, {RH} % humidity, wind {w} m/s. Find eₛ, e, the evaporation rate, the dew point and the height of the cloud base.",
  "s1d":"dew point (the same formula backwards for e) ≈ {Td} °C",
  "a1":"E ≈ {E} mm/day; dew point ≈ {Td} °C; cloud base ≈ {h} m",
  "q2":"A village pond of {A} m² loses {E} mm of water a day by evaporation. How many litres does it lose in {n} days? (1 mm of water on 1 m² = 1 L)",
  "s2a":"each day: {A} × {E} = {L} L",
  "a2":"about {L} L",
  "q3":"Air at the ground is {T} °C and its dew point is {Td} °C. About how high is the cloud base? (about 125 m for each °C of difference)",
  "a3":"about {h} m",
  "q4":"{R} mm of rain falls on a school roof of {A} m². How many litres can rooftop rainwater harvesting collect?",
  "s4a":"1 mm of rain on 1 m² = 1 L",
  "a4":"{L} L"
 },
 es:{
   "sw.intro.puddle":"Después de la lluvia, un charco de {d} mm de hondo (mm: milímetros) queda al sol.","sw.intro.monsoon":"Los vientos del monzón llevan aire húmedo del mar sobre la tierra.","sw.intro.dew":"Es una noche clara y tranquila; al amanecer miramos si hay rocío en el césped.","sw.intro.glacier":"Un glaciar (un río de hielo) alimenta un río de montaña.","sw.air":"El aire está a {T} °C, con {RH} % de humedad (cuán lleno de vapor está) y un viento de {w} m/s.","sw.cycle":"En el <b>ciclo del agua</b>, el Sol convierte el agua en vapor invisible (<b>evaporación</b>). El aire más frío vuelve a convertir el vapor en gotitas (<b>condensación</b>): nubes, rocío, niebla. Luego cae como lluvia o nieve.","sw.full":"El aire está totalmente lleno de vapor (100 %), así que ahora el agua <b>no puede evaporarse</b> en absoluto.","sw.evap":"El aire a {T} °C puede tener hasta {es} kPa de vapor (kPa: una unidad de presión); tiene {e}, así que queda sitio: {D}. Sumando el viento, la evaporación ≈ (1 + 0,5 × {w}) × {D} ≈ <b>{E} mm al día</b>.","sw.dry":"Así que el charco de {d} mm se seca en unas {d} ÷ {E} × 24 ≈ <b>{h} horas</b>. El aire caliente, seco y con viento lo seca más rápido.","sw.noDry":"Así que el charco casi no se seca, como la ropa en la temporada de lluvias.","sw.monLow":"El <b>punto de rocío</b> (donde el vapor se vuelve gotitas) es {Td} °C, igual que el aire, así que las nubes y la niebla están a ras del suelo.","sw.rainLikely":"Es probable que llueva.","sw.monHigh":"El <b>punto de rocío</b> (donde el vapor se vuelve gotitas) es {Td} °C. El aire que sube se enfría hasta ahí a unos {h} m de altura, donde se forman las nubes.","sw.humid":"El aire está muy húmedo, así que es probable que llueva.","sw.notHumid":"El aire no está lo bastante húmedo para mucha lluvia.","sw.dewYes":"De noche el césped se enfría a {g} °C, igual o por debajo del <b>punto de rocío</b> ({Td} °C, donde el vapor se vuelve gotitas). Así que se forma <b>rocío</b> en él.","sw.frost":"De noche el césped se enfría a {g} °C, igual o por debajo del <b>punto de rocío</b> ({Td} °C, donde el vapor se vuelve gotitas). Así que se forma <b>escarcha (rocío congelado)</b> en él.","sw.dewNo":"De noche el césped se enfría a {g} °C, todavía por encima del <b>punto de rocío</b> ({Td} °C, donde el vapor se vuelve gotitas). Así que <b>no se forma rocío</b>.","sw.melt":"El hielo se derrite unos 7 mm al día por cada °C sobre 0: 7 × {T} = <b>{M} mm al día</b>. Ese deshielo mantiene el río con agua en los meses secos.","sw.noMelt":"A 0 °C el hielo <b>no se derrite</b>, así que el glaciar no da agua extra al río.","sw.tryDew":"Pruébalo: baja el control de humedad y mira cómo cambia la etiqueta de rocío bajo el césped.","sw.tryGlacier":"Pruébalo: sube la temperatura y mira cómo crece el número azul de \"deshielo\".","sw.tryEvap":"Pruébalo: mueve el control de humedad y mira cómo cambia el número de evaporación.",
  "name":"El ciclo del agua","short":"evaporación → nubes → lluvia",
  "fsub":"E = evaporación (mm de agua al día), u = velocidad del viento (m/s), eₛ = el máximo de vapor que el aire puede tener a esa temperatura, e = el vapor que tiene (e = humedad × eₛ), ambos en kPa. Las nubes se forman donde el aire que sube llega al punto de rocío: unos 125 m más arriba por cada °C entre la temperatura y el punto de rocío.",
  "idea":"El Sol calienta el agua de mares, lagos y charcos, y se evapora en vapor invisible. El aire que sube se enfría; en el punto de rocío el vapor se condensa en gotitas que forman nubes, rocío y niebla. Las gotitas se unen y caen como lluvia o nieve (precipitación); después ríos y glaciares devuelven el agua al mar, y todo vuelve a empezar.",
  "p.T":"temperatura del aire","p.RH":"humedad relativa","p.w":"velocidad del viento",
  "ex.puddle":"☀️ Charco que se seca al sol","ex.monsoon":"🌧️ Nubes del monzón","ex.dew":"🌱 Rocío de la mañana en el césped","ex.glacier":"🏔️ Deshielo de un glaciar",
  "v.es":"vapor que el aire podría tener eₛ","v.e":"vapor en el aire e","v.E":"evaporación E","v.Td":"punto de rocío","v.h":"base de las nubes",
  "v.dry":"tiempo para que se seque el charco","v.grass":"césped de noche","v.dew":"¿se forma rocío?","v.melt":"deshielo","v.rain":"¿lluvia probable?",
  "yes":"sí","no":"no","u.mmd":"mm/día",
  "c.ex.puddle":"charco tras la lluvia","c.ex.monsoon":"aire marino del monzón","c.ex.dew":"noche clara y en calma, amanecer","c.ex.glacier":"glaciar que alimenta un río",
  "c.evap":"evaporación","c.cond":"condensación","c.prec":"precipitación","c.coll":"acumulación",
  "c.E":"evaporación ≈ {E} mm/día","c.Td":"punto de rocío = {Td} °C","c.h":"base de las nubes ≈ {h} m",
  "c.puddle":"charco: quedan {d} mm","c.melt":"deshielo: {M} mm/día","c.dew":"césped a {Tg} °C: rocío","c.nodew":"césped a {Tg} °C: sin rocío",
  "t1":"A {T} °C el aire puede tener vapor hasta eₛ = {es} kPa; con un {RH} % de humedad tiene e = {e} kPa. La diferencia ({D} kPa) y el viento ({w} m/s) hacen que el agua se evapore: unos {E} mm al día en agua al aire libre.",
  "t2":"El aire que sube se enfría hasta su punto de rocío ({Td} °C); entonces el vapor se condensa en gotitas. Con aire a {T} °C, las nubes se forman a unos {h} m de altura.",
  "t3.puddle":"A este ritmo, un charco de {d} mm de hondo se seca en unas {hr} h al aire libre. Pregunta: ¿por qué la ropa y los charcos se secan antes en un día caluroso y con viento que en uno húmedo?",
  "t3.puddle0":"El aire está lleno de vapor (100 % de humedad), así que el charco casi no se seca. Pregunta: ¿por qué la ropa tarda tanto en secarse en la época de lluvias?",
  "t3.monsoon":"Los vientos del monzón traen aire marino muy húmedo: el punto de rocío ({Td} °C) está cerca de la temperatura del aire ({T} °C), así que las nubes se forman bajas y es probable que llueva mucho. Pregunta: ¿por qué llueve más en la ladera de los montes que mira al mar?",
  "t3.dewy":"En una noche clara y en calma el césped se enfría hasta unos {Tg} °C, por debajo del punto de rocío ({Td} °C), y el vapor se condensa encima como rocío. Pregunta: ¿por qué hay más rocío tras noches despejadas que nubladas?",
  "t3.dewn":"En una noche clara el césped se enfría hasta unos {Tg} °C, aún por encima del punto de rocío ({Td} °C), así que no se forma rocío. Pregunta: ¿qué cambio del tiempo haría aparecer el rocío?",
  "t3.glacier":"A {T} °C el hielo se derrite unos {M} mm al día (unos 7 mm por cada °C sobre 0). Pregunta: ¿por qué los ríos alimentados por glaciares, como el Ganges, siguen llevando agua en los meses secos y calurosos?",
  "t4.puddle":"La evaporación quita calor al agua: por eso enfrían el sudor, un paño mojado o un botijo. El agua que se evapora de mares, lagos y charcos es el comienzo del ciclo del agua.",
  "t4.monsoon":"El monzón trae casi toda la lluvia anual de la India entre junio y septiembre. Recoger el agua de lluvia de los tejados guarda parte para los meses secos.",
  "t4.dew":"El rocío se forma en el césped, en los cristales de los coches y en las telarañas. La niebla es la misma condensación ocurriendo en el aire cerca del suelo.",
  "t4.glacier":"Unas dos terceras partes del agua dulce de la Tierra están congeladas en hielo. El agua de los glaciares llega al mar por los ríos y vuelve a evaporarse: el ciclo nunca se detiene.",
  "q1":"En la pizarra: aire a {T} °C, {RH} % de humedad, viento de {w} m/s. Halla eₛ, e, el ritmo de evaporación, el punto de rocío y la altura de la base de las nubes.",
  "s1d":"punto de rocío (la misma fórmula al revés para e) ≈ {Td} °C",
  "a1":"E ≈ {E} mm/día; punto de rocío ≈ {Td} °C; base de las nubes ≈ {h} m",
  "q2":"Un estanque de {A} m² pierde {E} mm de agua al día por evaporación. ¿Cuántos litros pierde en {n} días? (1 mm de agua sobre 1 m² = 1 L)",
  "s2a":"cada día: {A} × {E} = {L} L",
  "a2":"unos {L} L",
  "q3":"El aire junto al suelo está a {T} °C y su punto de rocío es {Td} °C. ¿A qué altura aproximada está la base de las nubes? (unos 125 m por cada °C de diferencia)",
  "a3":"unos {h} m",
  "q4":"Caen {R} mm de lluvia sobre el tejado de una escuela de {A} m². ¿Cuántos litros se pueden recoger?",
  "s4a":"1 mm de lluvia sobre 1 m² = 1 L",
  "a4":"{L} litros"
 },
 hi:{
   "sw.intro.puddle":"बारिश के बाद {d} mm गहरा (mm: मिलीमीटर) एक गड्ढे का पानी धूप में पड़ा है।","sw.intro.monsoon":"मानसून की हवाएँ समुद्र की नम हवा को ज़मीन पर ले आती हैं।","sw.intro.dew":"साफ़, शांत रात है; सुबह हम घास पर ओस देखते हैं।","sw.intro.glacier":"एक हिमनद (बर्फ़ की नदी) पहाड़ी नदी को पानी देता है।","sw.air":"हवा {T} °C पर है, {RH} % नम (उसमें कितनी जलवाष्प भरी है), और हवा की चाल {w} m/s है।","sw.cycle":"<b>जल चक्र</b> में सूर्य पानी को अदृश्य जलवाष्प में बदलता है (<b>वाष्पन</b>)। ठंडी हवा जलवाष्प को फिर बूँदों में बदलती है (<b>संघनन</b>): बादल, ओस, कोहरा। फिर यह वर्षा या हिम बनकर गिरता है।","sw.full":"हवा पूरी तरह जलवाष्प से भरी है (100 %), इसलिए अभी पानी बिल्कुल <b>वाष्पित नहीं हो सकता</b>।","sw.evap":"{T} °C की हवा अधिकतम {es} kPa जलवाष्प रख सकती है (kPa: दाब की एक इकाई); उसमें {e} है, इसलिए जगह बची है: {D}। हवा की चाल जोड़कर, वाष्पन ≈ (1 + 0.5 × {w}) × {D} ≈ <b>{E} mm प्रतिदिन</b>।","sw.dry":"इसलिए {d} mm वाला गड्ढे का पानी लगभग {d} ÷ {E} × 24 ≈ <b>{h} घंटे</b> में सूखता है। गर्म, सूखी, तेज़ हवा इसे सबसे जल्दी सुखाती है।","sw.noDry":"इसलिए गड्ढे का पानी मुश्किल से सूखता है, जैसे बरसात में कपड़े।","sw.monLow":"<b>ओसांक</b> (जहाँ जलवाष्प बूँदें बनती है) {Td} °C है, हवा जितना ही, इसलिए बादल और कोहरा ज़मीन से सटे हैं।","sw.rainLikely":"वर्षा की संभावना है।","sw.monHigh":"<b>ओसांक</b> (जहाँ जलवाष्प बूँदें बनती है) {Td} °C है। ऊपर उठती हवा लगभग {h} m ऊँचाई पर उतनी ठंडी होती है, जहाँ बादल बनते हैं।","sw.humid":"हवा बहुत नम है, इसलिए वर्षा की संभावना है।","sw.notHumid":"हवा ज़्यादा वर्षा के लिए पर्याप्त नम नहीं है।","sw.dewYes":"रात में घास {g} °C तक ठंडी होती है, जो <b>ओसांक</b> ({Td} °C, जहाँ जलवाष्प बूँदें बनती है) के बराबर या उससे नीचे है। इसलिए उस पर <b>ओस</b> बनती है।","sw.frost":"रात में घास {g} °C तक ठंडी होती है, जो <b>ओसांक</b> ({Td} °C, जहाँ जलवाष्प बूँदें बनती है) के बराबर या उससे नीचे है। इसलिए उस पर <b>पाला (जमी हुई ओस)</b> बनता है।","sw.dewNo":"रात में घास {g} °C तक ठंडी होती है, जो अब भी <b>ओसांक</b> ({Td} °C, जहाँ जलवाष्प बूँदें बनती है) से ऊपर है। इसलिए <b>ओस नहीं</b> बनती।","sw.melt":"0 से ऊपर हर °C पर बर्फ़ रोज़ लगभग 7 mm पिघलती है: 7 × {T} = <b>{M} mm प्रतिदिन</b>। यही पिघला पानी सूखे महीनों में नदी को बहता रखता है।","sw.noMelt":"0 °C पर बर्फ़ <b>नहीं पिघलती</b>, इसलिए हिमनद नदी को कोई अतिरिक्त पानी नहीं देता।","sw.tryDew":"करके देखिए: नमी वाला स्लाइडर घटाइए और घास के नीचे ओस का लेबल बदलते देखिए।","sw.tryGlacier":"करके देखिए: ताप बढ़ाइए और नीली \"पिघलना\" संख्या बढ़ते देखिए।","sw.tryEvap":"करके देखिए: नमी वाला स्लाइडर खिसकाइए और वाष्पन की संख्या बदलते देखिए।",
  "name":"जल चक्र","short":"वाष्पन → बादल → वर्षा",
  "fsub":"E = वाष्पन (प्रतिदिन मिमी पानी), u = हवा की चाल (m/s), eₛ = इस तापमान पर हवा जितनी अधिकतम जलवाष्प रख सकती है, e = उसमें मौजूद जलवाष्प (e = आर्द्रता × eₛ), दोनों kPa में। ऊपर उठती हवा जहाँ ओसांक तक पहुँचती है वहाँ बादल बनते हैं: तापमान और ओसांक के बीच हर °C के लिए लगभग 125 m ऊपर।",
  "idea":"सूर्य समुद्र, झीलों और गड्ढों के पानी को गरम करता है और वह अदृश्य जलवाष्प बनकर उड़ जाता है। ऊपर उठती हवा ठंडी होती है; ओसांक पर जलवाष्प संघनित होकर बूँदें बनाती है जिनसे बादल, ओस और कोहरा बनते हैं। बूँदें मिलकर वर्षा या हिम (वर्षण) के रूप में गिरती हैं, फिर नदियाँ और हिमनद पानी को वापस समुद्र तक ले जाते हैं – और चक्र फिर शुरू होता है।",
  "p.T":"हवा का तापमान","p.RH":"सापेक्ष आर्द्रता","p.w":"हवा की चाल",
  "ex.puddle":"☀️ धूप में सूखता गड्ढे का पानी","ex.monsoon":"🌧️ मानसून के बादल","ex.dew":"🌱 घास पर सुबह की ओस","ex.glacier":"🏔️ पिघलता हिमनद",
  "v.es":"हवा जितनी जलवाष्प रख सकती है eₛ","v.e":"हवा में जलवाष्प e","v.E":"वाष्पन E","v.Td":"ओसांक","v.h":"बादलों का आधार",
  "v.dry":"गड्ढे का पानी सूखने का समय","v.grass":"रात में घास","v.dew":"ओस बनेगी?","v.melt":"बर्फ़ का पिघलना","v.rain":"वर्षा संभव?",
  "yes":"हाँ","no":"नहीं","u.mmd":"मिमी/दिन",
  "c.ex.puddle":"वर्षा के बाद गड्ढे का पानी","c.ex.monsoon":"मानसून की समुद्री हवा","c.ex.dew":"साफ़ शांत रात, भोर","c.ex.glacier":"नदी को पानी देता हिमनद",
  "c.evap":"वाष्पन","c.cond":"संघनन","c.prec":"वर्षण","c.coll":"संग्रहण",
  "c.E":"वाष्पन ≈ {E} मिमी/दिन","c.Td":"ओसांक = {Td} °C","c.h":"बादलों का आधार ≈ {h} m",
  "c.puddle":"गड्ढा: {d} मिमी बचा","c.melt":"पिघलना: {M} मिमी/दिन","c.dew":"घास {Tg} °C: ओस","c.nodew":"घास {Tg} °C: ओस नहीं",
  "t1":"{T} °C पर हवा eₛ = {es} kPa तक जलवाष्प रख सकती है; {RH} % आर्द्रता पर उसमें e = {e} kPa है। यह अंतर ({D} kPa) और हवा ({w} m/s) पानी को वाष्पित करते हैं: खुले पानी से लगभग {E} मिमी प्रतिदिन।",
  "t2":"ऊपर उठती हवा अपने ओसांक ({Td} °C) तक ठंडी होती है; फिर जलवाष्प संघनित होकर बूँदें बनाती है। {T} °C की हवा में बादल लगभग {h} m ऊपर बनते हैं।",
  "t3.puddle":"इस दर से {d} मिमी गहरा गड्ढे का पानी खुली हवा में लगभग {hr} घंटे में सूखता है। पूछिए: गर्म, हवादार दिन में कपड़े और गड्ढे उमस भरे दिन से जल्दी क्यों सूखते हैं?",
  "t3.puddle0":"हवा जलवाष्प से भरी है (100 % आर्द्रता), इसलिए गड्ढे का पानी लगभग नहीं सूखता। पूछिए: बरसात में कपड़े सूखने में इतना समय क्यों लेते हैं?",
  "t3.monsoon":"मानसूनी हवाएँ बहुत नम समुद्री हवा लाती हैं: ओसांक ({Td} °C) हवा के तापमान ({T} °C) के पास है, इसलिए बादल नीचे बनते हैं और भारी वर्षा की संभावना है। पूछिए: समुद्र की ओर वाली पहाड़ियों की ढलान पर ज़्यादा वर्षा क्यों होती है?",
  "t3.dewy":"साफ़, शांत रात में घास लगभग {Tg} °C तक ठंडी हो जाती है, ओसांक ({Td} °C) से नीचे, इसलिए जलवाष्प उस पर ओस बनकर जम जाती है। पूछिए: बादल वाली रात से ज़्यादा ओस साफ़ रात के बाद क्यों होती है?",
  "t3.dewn":"साफ़ रात में घास लगभग {Tg} °C तक ठंडी होती है, जो अभी भी ओसांक ({Td} °C) से ऊपर है, इसलिए ओस नहीं बनती। पूछिए: मौसम में कौन-सा बदलाव ओस ला सकता है?",
  "t3.glacier":"{T} °C पर बर्फ़ लगभग {M} मिमी प्रतिदिन पिघलती है (0 से ऊपर हर °C के लिए लगभग 7 मिमी)। पूछिए: गंगा जैसी हिमनद से निकली नदियाँ गर्म, सूखे महीनों में भी क्यों बहती रहती हैं?",
  "t4.puddle":"वाष्पन पानी से ऊष्मा लेता है: इसीलिए पसीना, गीला कपड़ा या मिट्टी का मटका ठंडक देते हैं। समुद्र, झीलों और गड्ढों से वाष्पित होता पानी जल चक्र की शुरुआत है।",
  "t4.monsoon":"मानसून जून से सितंबर के बीच भारत की सालाना वर्षा का अधिकांश भाग लाता है। छत पर वर्षा जल संचयन उसका कुछ हिस्सा सूखे महीनों के लिए बचाता है।",
  "t4.dew":"ओस घास, कार के शीशों और मकड़ी के जालों पर बनती है। कोहरा भी वही संघनन है जो ज़मीन के पास हवा में होता है।",
  "t4.glacier":"पृथ्वी का लगभग दो-तिहाई मीठा पानी बर्फ़ में जमा है। हिमनद का पानी नदियों से समुद्र तक जाता है और फिर वाष्पित होता है: चक्र कभी नहीं रुकता।",
  "q1":"बोर्ड पर: हवा {T} °C, आर्द्रता {RH} %, हवा की चाल {w} m/s। eₛ, e, वाष्पन की दर, ओसांक और बादलों के आधार की ऊँचाई ज्ञात करो।",
  "s1d":"ओसांक (वही सूत्र e के लिए उल्टा) ≈ {Td} °C",
  "a1":"E ≈ {E} मिमी/दिन; ओसांक ≈ {Td} °C; बादलों का आधार ≈ {h} m",
  "q2":"गाँव का {A} m² का तालाब वाष्पन से प्रतिदिन {E} मिमी पानी खोता है। {n} दिनों में कितने लीटर खोएगा? (1 m² पर 1 मिमी पानी = 1 L)",
  "s2a":"प्रतिदिन: {A} × {E} = {L} L",
  "a2":"लगभग {L} L",
  "q3":"ज़मीन के पास हवा {T} °C है और उसका ओसांक {Td} °C है। बादलों का आधार लगभग कितनी ऊँचाई पर है? (हर °C अंतर के लिए लगभग 125 m)",
  "a3":"लगभग {h} m",
  "q4":"{A} m² की स्कूल की छत पर {R} मिमी वर्षा होती है। छत पर वर्षा जल संचयन से कितने लीटर पानी इकट्ठा हो सकता है?",
  "s4a":"1 m² पर 1 मिमी वर्षा = 1 L",
  "a4":"{L} लीटर"
 },
 te:{
   "sw.intro.puddle":"వర్షం తర్వాత {d} mm లోతైన (mm: మిల్లీమీటర్లు) ఒక నీటి గుంట ఎండలో ఉంది.","sw.intro.monsoon":"ఋతుపవన గాలులు సముద్రపు తేమ గాలిని నేల మీదికి తెస్తాయి.","sw.intro.dew":"ఆకాశం నిర్మలంగా, ప్రశాంతంగా ఉన్న రాత్రి; తెల్లవారుజామున గడ్డిపై మంచు బిందువులు ఉన్నాయేమో చూస్తాం.","sw.intro.glacier":"ఒక హిమానీనదం (మంచు నది) ఒక పర్వత నదికి నీరు ఇస్తుంది.","sw.air":"గాలి {T} °C వద్ద ఉంది, తేమ {RH} % (దానిలో ఆవిరి ఎంత నిండి ఉంది), గాలి వేగం {w} m/s.","sw.cycle":"<b>జల చక్రంలో</b> సూర్యుడు నీటిని కనిపించని ఆవిరిగా మారుస్తాడు (<b>బాష్పీభవనం</b>). చల్లని గాలి ఆవిరిని మళ్ళీ బిందువులుగా మారుస్తుంది (<b>సాంద్రీకరణ</b>): మేఘాలు, మంచు బిందువులు, పొగమంచు. తర్వాత అది వర్షం లేదా హిమంగా పడుతుంది.","sw.full":"గాలి పూర్తిగా ఆవిరితో నిండి ఉంది (100 %), కాబట్టి ఇప్పుడు నీరు అస్సలు <b>ఆవిరి కాదు</b>.","sw.evap":"{T} °C గాలి గరిష్ఠంగా {es} kPa ఆవిరిని పట్టగలదు (kPa: పీడన ప్రమాణం); దానిలో {e} ఉంది, కాబట్టి మిగిలిన చోటు: {D}. గాలి వేగాన్ని కలిపితే, బాష్పీభవనం ≈ (1 + 0.5 × {w}) × {D} ≈ <b>రోజుకు {E} mm</b>.","sw.dry":"కాబట్టి {d} mm గుంట సుమారు {d} ÷ {E} × 24 ≈ <b>{h} గంటల్లో</b> ఆరుతుంది. వేడి, పొడి, గాలి ఎక్కువ ఉన్నప్పుడు అది అత్యంత వేగంగా ఆరుతుంది.","sw.noDry":"కాబట్టి గుంట దాదాపు ఆరదు, వర్షాకాలంలో బట్టల్లాగా.","sw.monLow":"<b>తుషార బిందువు</b> (ఆవిరి బిందువులుగా మారే ఉష్ణోగ్రత) {Td} °C, గాలితో సమానం, కాబట్టి మేఘాలు, పొగమంచు నేలకే ఆనుకొని ఉంటాయి.","sw.rainLikely":"వర్షం పడే అవకాశం ఉంది.","sw.monHigh":"<b>తుషార బిందువు</b> (ఆవిరి బిందువులుగా మారే ఉష్ణోగ్రత) {Td} °C. పైకి లేచే గాలి సుమారు {h} m ఎత్తులో అంత చల్లబడుతుంది, అక్కడ మేఘాలు ఏర్పడతాయి.","sw.humid":"గాలిలో తేమ చాలా ఎక్కువ, కాబట్టి వర్షం పడే అవకాశం ఉంది.","sw.notHumid":"ఎక్కువ వర్షానికి సరిపడా తేమ గాలిలో లేదు.","sw.dewYes":"రాత్రి గడ్డి {g} °C కి చల్లబడుతుంది, అది <b>తుషార బిందువు</b> ({Td} °C, ఆవిరి బిందువులుగా మారే ఉష్ణోగ్రత) కి సమానం లేదా తక్కువ. కాబట్టి దానిపై <b>మంచు బిందువులు</b> ఏర్పడతాయి.","sw.frost":"రాత్రి గడ్డి {g} °C కి చల్లబడుతుంది, అది <b>తుషార బిందువు</b> ({Td} °C, ఆవిరి బిందువులుగా మారే ఉష్ణోగ్రత) కి సమానం లేదా తక్కువ. కాబట్టి దానిపై <b>మంచు గడ్డ (గడ్డకట్టిన మంచు బిందువులు)</b> ఏర్పడుతుంది.","sw.dewNo":"రాత్రి గడ్డి {g} °C కి చల్లబడుతుంది, అది ఇంకా <b>తుషార బిందువు</b> ({Td} °C, ఆవిరి బిందువులుగా మారే ఉష్ణోగ్రత) కంటే ఎక్కువ. కాబట్టి <b>మంచు బిందువులు ఏర్పడవు</b>.","sw.melt":"0 కంటే పైన ప్రతి °C కి మంచు రోజుకు సుమారు 7 mm కరుగుతుంది: 7 × {T} = <b>రోజుకు {M} mm</b>. ఆ కరిగిన నీరే ఎండాకాలంలో నదిని ప్రవహింపజేస్తుంది.","sw.noMelt":"0 °C వద్ద మంచు <b>కరగదు</b>, కాబట్టి హిమానీనదం నదికి అదనపు నీరు ఇవ్వదు.","sw.tryDew":"ప్రయత్నించండి: తేమ స్లైడర్‌ను తగ్గించి, గడ్డి కింద మంచు బిందువుల లేబుల్ మారడం చూడండి.","sw.tryGlacier":"ప్రయత్నించండి: ఉష్ణోగ్రత పెంచి, నీలి రంగు \"కరగడం\" సంఖ్య పెరగడం చూడండి.","sw.tryEvap":"ప్రయత్నించండి: తేమ స్లైడర్‌ను కదిలించి, బాష్పీభవనం సంఖ్య మారడం చూడండి.",
  "name":"జల చక్రం","short":"బాష్పీభవనం → మేఘాలు → వర్షం",
  "fsub":"E = బాష్పీభవనం (రోజుకు మి.మీ నీరు), u = గాలి వేగం (m/s), eₛ = ఈ ఉష్ణోగ్రత వద్ద గాలి పట్టగల గరిష్ఠ నీటి ఆవిరి, e = గాలిలో ఉన్న ఆవిరి (e = తేమ × eₛ), రెండూ kPa లో. పైకి లేచే గాలి తుషార బిందువును చేరిన చోట మేఘాలు ఏర్పడతాయి: ఉష్ణోగ్రతకు, తుషార బిందువుకు మధ్య ప్రతి °C కి సుమారు 125 m ఎత్తులో.",
  "idea":"సూర్యుడు సముద్రాలు, సరస్సులు, నీటి గుంటల్లోని నీటిని వేడిచేస్తాడు; అది కనిపించని ఆవిరిగా మారుతుంది. పైకి లేచే గాలి చల్లబడుతుంది; తుషార బిందువు వద్ద ఆవిరి సాంద్రీకరణ చెంది బిందువులుగా మారి మేఘాలు, మంచు బిందువులు, పొగమంచు ఏర్పడతాయి. బిందువులు కలిసి వర్షం లేదా హిమంగా (అవపాతం) పడతాయి; నదులు, హిమానీనదాలు నీటిని మళ్ళీ సముద్రానికి చేరుస్తాయి – చక్రం మళ్ళీ మొదలవుతుంది.",
  "p.T":"గాలి ఉష్ణోగ్రత","p.RH":"సాపేక్ష తేమ","p.w":"గాలి వేగం",
  "ex.puddle":"☀️ ఎండలో ఆరుతున్న నీటి గుంట","ex.monsoon":"🌧️ ఋతుపవన మేఘాలు","ex.dew":"🌱 గడ్డిపై ఉదయపు మంచు బిందువులు","ex.glacier":"🏔️ కరుగుతున్న హిమానీనదం",
  "v.es":"గాలి పట్టగల ఆవిరి eₛ","v.e":"గాలిలోని ఆవిరి e","v.E":"బాష్పీభవనం E","v.Td":"తుషార బిందువు","v.h":"మేఘాల అడుగు ఎత్తు",
  "v.dry":"గుంట ఆరే సమయం","v.grass":"రాత్రి గడ్డి","v.dew":"మంచు బిందువులు ఏర్పడతాయా?","v.melt":"మంచు కరగడం","v.rain":"వర్షం వచ్చే అవకాశం?",
  "yes":"అవును","no":"లేదు","u.mmd":"మి.మీ/రోజు",
  "c.ex.puddle":"వర్షం తర్వాత నీటి గుంట","c.ex.monsoon":"ఋతుపవన సముద్రపు గాలి","c.ex.dew":"నిర్మల ప్రశాంత రాత్రి, తెల్లవారుజాము","c.ex.glacier":"నదికి నీరిచ్చే హిమానీనదం",
  "c.evap":"బాష్పీభవనం","c.cond":"సాంద్రీకరణం","c.prec":"అవపాతం","c.coll":"సేకరణ",
  "c.E":"బాష్పీభవనం ≈ {E} మి.మీ/రోజు","c.Td":"తుషార బిందువు = {Td} °C","c.h":"మేఘాల అడుగు ≈ {h} m",
  "c.puddle":"గుంట: {d} మి.మీ మిగిలింది","c.melt":"కరుగుదల: {M} మి.మీ/రోజు","c.dew":"గడ్డి {Tg} °C: మంచు బిందువులు","c.nodew":"గడ్డి {Tg} °C: మంచు లేదు",
  "t1":"{T} °C వద్ద గాలి eₛ = {es} kPa వరకు ఆవిరిని పట్టగలదు; {RH} % తేమ వద్ద అందులో e = {e} kPa ఉంది. ఈ తేడా ({D} kPa), గాలి ({w} m/s) నీటిని ఆవిరి చేస్తాయి: తెరిచిన నీటి నుండి రోజుకు సుమారు {E} మి.మీ.",
  "t2":"పైకి లేచే గాలి తన తుషార బిందువు ({Td} °C) వరకు చల్లబడుతుంది; అప్పుడు ఆవిరి బిందువులుగా సాంద్రీకరణ చెందుతుంది. {T} °C గాలిలో మేఘాలు సుమారు {h} m ఎత్తులో ఏర్పడతాయి.",
  "t3.puddle":"ఈ రేటుతో {d} మి.మీ లోతైన నీటి గుంట బయటి గాలిలో సుమారు {hr} గంటల్లో ఆరిపోతుంది. అడగండి: తేమ రోజు కంటే వేడిగా, గాలిగా ఉన్న రోజున బట్టలు, గుంటలు త్వరగా ఎందుకు ఆరతాయి?",
  "t3.puddle0":"గాలి ఆవిరితో నిండి ఉంది (100 % తేమ), కాబట్టి గుంట దాదాపు ఆరదు. అడగండి: వర్షాకాలంలో బట్టలు ఆరడానికి ఎందుకు అంత సమయం పడుతుంది?",
  "t3.monsoon":"ఋతుపవనాలు చాలా తేమగల సముద్రపు గాలిని తెస్తాయి: తుషార బిందువు ({Td} °C) గాలి ఉష్ణోగ్రత ({T} °C) కి దగ్గరగా ఉంది, కాబట్టి మేఘాలు తక్కువ ఎత్తులో ఏర్పడి భారీ వర్షం వచ్చే అవకాశం ఉంది. అడగండి: సముద్రం వైపు ఉన్న కొండల వాలుపై ఎక్కువ వర్షం ఎందుకు పడుతుంది?",
  "t3.dewy":"నిర్మలమైన, ప్రశాంత రాత్రి గడ్డి సుమారు {Tg} °C కి చల్లబడుతుంది, తుషార బిందువు ({Td} °C) కంటే తక్కువ, కాబట్టి ఆవిరి దానిపై మంచు బిందువులుగా ఏర్పడుతుంది. అడగండి: మేఘావృత రాత్రుల కంటే నిర్మల రాత్రుల తర్వాత ఎక్కువ మంచు బిందువులు ఎందుకు?",
  "t3.dewn":"నిర్మల రాత్రి గడ్డి సుమారు {Tg} °C కి చల్లబడుతుంది, అది ఇంకా తుషార బిందువు ({Td} °C) కంటే ఎక్కువ, కాబట్టి మంచు బిందువులు ఏర్పడవు. అడగండి: వాతావరణంలో ఏ మార్పు మంచు బిందువులను తెస్తుంది?",
  "t3.glacier":"{T} °C వద్ద మంచు రోజుకు సుమారు {M} మి.మీ కరుగుతుంది (0 పైన ప్రతి °C కి సుమారు 7 మి.మీ). అడగండి: గంగ వంటి హిమానీనద నదులు వేడి, పొడి నెలల్లో కూడా ఎందుకు ప్రవహిస్తాయి?",
  "t4.puddle":"బాష్పీభవనం నీటి నుండి ఉష్ణాన్ని తీసుకుంటుంది: అందుకే చెమట, తడి గుడ్డ, మట్టి కుండ చల్లదనాన్ని ఇస్తాయి. సముద్రాలు, సరస్సులు, గుంటల నుండి ఆవిరయ్యే నీరే జల చక్రానికి మొదలు.",
  "t4.monsoon":"ఋతుపవనాలు జూన్ నుండి సెప్టెంబర్ మధ్య భారతదేశపు వార్షిక వర్షంలో ఎక్కువ భాగాన్ని తెస్తాయి. పైకప్పు వర్షపు నీటి సంరక్షణ కొంత నీటిని పొడి నెలల కోసం దాచుతుంది.",
  "t4.dew":"మంచు బిందువులు గడ్డిపై, కారు అద్దాలపై, సాలెగూళ్ళపై ఏర్పడతాయి. పొగమంచు కూడా నేల దగ్గరి గాలిలో జరిగే అదే సాంద్రీకరణం.",
  "t4.glacier":"భూమిపై మంచినీటిలో దాదాపు మూడింట రెండు వంతులు మంచులో గడ్డకట్టి ఉంది. హిమానీనదాల నీరు నదుల ద్వారా సముద్రాన్ని చేరి మళ్ళీ ఆవిరవుతుంది: చక్రం ఎప్పుడూ ఆగదు.",
  "q1":"బోర్డుపై: గాలి {T} °C, తేమ {RH} %, గాలి వేగం {w} m/s. eₛ, e, బాష్పీభవన రేటు, తుషార బిందువు, మేఘాల అడుగు ఎత్తు కనుగొనండి.",
  "s1d":"తుషార బిందువు (అదే సూత్రం e కోసం వెనక్కి) ≈ {Td} °C",
  "a1":"E ≈ {E} మి.మీ/రోజు; తుషార బిందువు ≈ {Td} °C; మేఘాల అడుగు ≈ {h} m",
  "q2":"{A} m² గ్రామ చెరువు బాష్పీభవనం వల్ల రోజుకు {E} మి.మీ నీటిని కోల్పోతుంది. {n} రోజుల్లో ఎన్ని లీటర్లు కోల్పోతుంది? (1 m² పై 1 మి.మీ నీరు = 1 L)",
  "s2a":"రోజుకు: {A} × {E} = {L} L",
  "a2":"సుమారు {L} L",
  "q3":"నేల దగ్గర గాలి {T} °C, దాని తుషార బిందువు {Td} °C. మేఘాల అడుగు సుమారు ఎంత ఎత్తులో ఉంటుంది? (ప్రతి °C తేడాకు సుమారు 125 m)",
  "a3":"సుమారు {h} m",
  "q4":"{A} m² పాఠశాల పైకప్పుపై {R} మి.మీ వర్షం పడింది. పైకప్పు వర్షపు నీటి సంరక్షణతో ఎన్ని లీటర్లు సేకరించవచ్చు?",
  "s4a":"1 m² పై 1 మి.మీ వర్షం = 1 L",
  "a4":"{L} లీటర్లు"
 },
 ta:{
   "sw.intro.puddle":"மழைக்குப் பிறகு {d} mm ஆழமுள்ள (mm: மில்லிமீட்டர்) ஒரு குட்டை வெயிலில் கிடக்கிறது.","sw.intro.monsoon":"பருவமழைக் காற்று கடலின் ஈரக் காற்றை நிலத்தின் மேல் கொண்டு வருகிறது.","sw.intro.dew":"தெளிவான, அமைதியான இரவு; விடியலில் புல்லில் பனித்துளி உள்ளதா என்று பார்க்கிறோம்.","sw.intro.glacier":"ஒரு பனியாறு (பனிக்கட்டியின் ஆறு) ஒரு மலை ஆற்றுக்கு நீர் தருகிறது.","sw.air":"காற்று {T} °C இல் உள்ளது, ஈரப்பதம் {RH} % (அதில் நீராவி எவ்வளவு நிறைந்துள்ளது), காற்றின் வேகம் {w} m/s.","sw.cycle":"<b>நீர் சுழற்சியில்</b> சூரியன் நீரைக் கண்ணுக்குத் தெரியாத நீராவியாக மாற்றுகிறது (<b>ஆவியாதல்</b>). குளிர்ந்த காற்று நீராவியை மீண்டும் துளிகளாக்குகிறது (<b>சுருங்குதல்</b>): மேகம், பனித்துளி, மூடுபனி. பிறகு அது மழையாகவோ பனியாகவோ விழுகிறது.","sw.full":"காற்று முழுவதும் நீராவியால் நிறைந்துள்ளது (100 %), எனவே இப்போது நீர் சிறிதும் <b>ஆவியாக முடியாது</b>.","sw.evap":"{T} °C காற்று அதிகபட்சம் {es} kPa நீராவியைத் தாங்கும் (kPa: அழுத்த அலகு); அதில் {e} உள்ளது, எனவே மீதமுள்ள இடம்: {D}. காற்றின் வேகத்தையும் சேர்த்தால், ஆவியாதல் ≈ (1 + 0.5 × {w}) × {D} ≈ <b>நாளுக்கு {E} mm</b>.","sw.dry":"எனவே {d} mm குட்டை சுமார் {d} ÷ {E} × 24 ≈ <b>{h} மணி நேரத்தில்</b> காய்கிறது. சூடான, உலர்ந்த, காற்றுள்ள காற்று அதை மிக வேகமாகக் காயவைக்கிறது.","sw.noDry":"எனவே குட்டை அரிதாகவே காய்கிறது, மழைக்காலத் துணிகள் போல.","sw.monLow":"<b>பனி நிலை</b> (நீராவி துளிகளாகும் வெப்பநிலை) {Td} °C, காற்றின் வெப்பநிலையே, எனவே மேகமும் மூடுபனியும் தரையிலேயே உள்ளன.","sw.rainLikely":"மழை பெய்ய வாய்ப்பு உள்ளது.","sw.monHigh":"<b>பனி நிலை</b> (நீராவி துளிகளாகும் வெப்பநிலை) {Td} °C. மேலெழும் காற்று சுமார் {h} m உயரத்தில் அந்த அளவு குளிர்கிறது, அங்கே மேகங்கள் உருவாகின்றன.","sw.humid":"காற்று மிக ஈரமாக உள்ளது, எனவே மழை பெய்ய வாய்ப்பு உள்ளது.","sw.notHumid":"அதிக மழைக்குத் தேவையான ஈரம் காற்றில் இல்லை.","sw.dewYes":"இரவில் புல் {g} °C க்குக் குளிர்கிறது, இது <b>பனி நிலைக்கு</b> ({Td} °C, நீராவி துளிகளாகும் வெப்பநிலை) சமம் அல்லது கீழே. எனவே அதன்மேல் <b>பனித்துளி</b> உருவாகிறது.","sw.frost":"இரவில் புல் {g} °C க்குக் குளிர்கிறது, இது <b>பனி நிலைக்கு</b> ({Td} °C, நீராவி துளிகளாகும் வெப்பநிலை) சமம் அல்லது கீழே. எனவே அதன்மேல் <b>உறைபனி (உறைந்த பனித்துளி)</b> உருவாகிறது.","sw.dewNo":"இரவில் புல் {g} °C க்குக் குளிர்கிறது, இது இன்னும் <b>பனி நிலைக்கு</b> ({Td} °C, நீராவி துளிகளாகும் வெப்பநிலை) மேலே. எனவே <b>பனித்துளி உருவாகாது</b>.","sw.melt":"0 க்கு மேல் ஒவ்வொரு °C க்கும் பனிக்கட்டி நாளுக்குச் சுமார் 7 mm உருகுகிறது: 7 × {T} = <b>நாளுக்கு {M} mm</b>. அந்த உருகிய நீர்தான் வறண்ட மாதங்களில் ஆற்றை ஓடவைக்கிறது.","sw.noMelt":"0 °C இல் பனிக்கட்டி <b>உருகாது</b>, எனவே பனியாறு ஆற்றுக்குக் கூடுதல் நீர் தருவதில்லை.","sw.tryDew":"முயன்று பாருங்கள்: ஈரப்பத நகர்த்தியைக் குறைத்து, புல்லுக்குக் கீழே உள்ள பனித்துளிக் குறிப்பு மாறுவதைப் பாருங்கள்.","sw.tryGlacier":"முயன்று பாருங்கள்: வெப்பநிலையை உயர்த்தி, நீல நிற \"உருகல்\" எண் வளர்வதைப் பாருங்கள்.","sw.tryEvap":"முயன்று பாருங்கள்: ஈரப்பத நகர்த்தியை நகர்த்தி, ஆவியாதல் எண் மாறுவதைப் பாருங்கள்.",
  "name":"நீர் சுழற்சி","short":"ஆவியாதல் → மேகம் → மழை",
  "fsub":"E = ஆவியாதல் (நாளுக்கு மி.மீ நீர்), u = காற்றின் வேகம் (m/s), eₛ = இந்த வெப்பநிலையில் காற்று தாங்கக்கூடிய அதிகபட்ச நீராவி, e = காற்றில் உள்ள நீராவி (e = ஈரப்பதம் × eₛ), இரண்டும் kPa இல். மேலெழும் காற்று பனி நிலையை அடையும் இடத்தில் மேகங்கள் உருவாகின்றன: வெப்பநிலைக்கும் பனி நிலைக்கும் இடையிலான ஒவ்வொரு °C க்கும் சுமார் 125 m உயரத்தில்.",
  "idea":"சூரியன் கடல், ஏரி, குட்டைகளில் உள்ள நீரைச் சூடாக்குகிறது; அது கண்ணுக்குத் தெரியாத நீராவியாகிறது. மேலெழும் காற்று குளிர்கிறது; பனி நிலையில் நீராவி சுருங்கி நீர்த்துளிகளாகி மேகம், பனித்துளி, மூடுபனி உருவாகின்றன. துளிகள் சேர்ந்து மழை அல்லது பனியாக (மழைப்பொழிவு) விழுகின்றன; ஆறுகளும் பனியாறுகளும் நீரை மீண்டும் கடலுக்குக் கொண்டு செல்கின்றன – சுழற்சி மீண்டும் தொடங்குகிறது.",
  "p.T":"காற்றின் வெப்பநிலை","p.RH":"ஒப்பு ஈரப்பதம்","p.w":"காற்றின் வேகம்",
  "ex.puddle":"☀️ வெயிலில் காயும் குட்டை","ex.monsoon":"🌧️ பருவமழை மேகங்கள்","ex.dew":"🌱 புல்லின் மேல் காலைப் பனித்துளி","ex.glacier":"🏔️ உருகும் பனியாறு",
  "v.es":"காற்று தாங்கக்கூடிய நீராவி eₛ","v.e":"காற்றில் உள்ள நீராவி e","v.E":"ஆவியாதல் E","v.Td":"பனி நிலை","v.h":"மேக அடித்தள உயரம்",
  "v.dry":"குட்டை காயும் நேரம்","v.grass":"இரவில் புல்","v.dew":"பனித்துளி உருவாகுமா?","v.melt":"பனி உருகுதல்","v.rain":"மழை வருமா?",
  "yes":"ஆம்","no":"இல்லை","u.mmd":"மி.மீ/நாள்",
  "c.ex.puddle":"மழைக்குப் பின் குட்டை","c.ex.monsoon":"பருவமழைக் கடல் காற்று","c.ex.dew":"தெளிவான அமைதியான இரவு, விடியல்","c.ex.glacier":"ஆற்றுக்கு நீர் தரும் பனியாறு",
  "c.evap":"ஆவியாதல்","c.cond":"சுருங்குதல்","c.prec":"மழைப்பொழிவு","c.coll":"சேகரிப்பு",
  "c.E":"ஆவியாதல் ≈ {E} மி.மீ/நாள்","c.Td":"பனி நிலை = {Td} °C","c.h":"மேக அடித்தளம் ≈ {h} m",
  "c.puddle":"குட்டை: {d} மி.மீ மீதம்","c.melt":"உருகுதல்: {M} மி.மீ/நாள்","c.dew":"புல் {Tg} °C: பனித்துளி","c.nodew":"புல் {Tg} °C: பனித்துளி இல்லை",
  "t1":"{T} °C இல் காற்று eₛ = {es} kPa வரை நீராவியைத் தாங்கும்; {RH} % ஈரப்பதத்தில் அதில் e = {e} kPa உள்ளது. இந்த இடைவெளி ({D} kPa) மற்றும் காற்று ({w} m/s) நீரை ஆவியாக்குகின்றன: திறந்த நீரிலிருந்து நாளுக்குச் சுமார் {E} மி.மீ.",
  "t2":"மேலெழும் காற்று தன் பனி நிலை ({Td} °C) வரை குளிர்கிறது; பிறகு நீராவி நீர்த்துளிகளாகச் சுருங்குகிறது. {T} °C காற்றில் மேகங்கள் சுமார் {h} m உயரத்தில் உருவாகின்றன.",
  "t3.puddle":"இந்த வீதத்தில் {d} மி.மீ ஆழமுள்ள குட்டை திறந்த காற்றில் சுமார் {hr} மணி நேரத்தில் காய்ந்துவிடும். கேளுங்கள்: ஈரப்பதமான நாளைவிட வெப்பமான, காற்றுள்ள நாளில் துணிகளும் குட்டைகளும் ஏன் விரைவாகக் காய்கின்றன?",
  "t3.puddle0":"காற்று நீராவியால் நிறைந்துள்ளது (100 % ஈரப்பதம்), எனவே குட்டை கிட்டத்தட்ட காய்வதில்லை. கேளுங்கள்: மழைக்காலத்தில் துணிகள் காய ஏன் இவ்வளவு நேரம் ஆகிறது?",
  "t3.monsoon":"பருவக்காற்றுகள் மிக ஈரமான கடல் காற்றைக் கொண்டு வருகின்றன: பனி நிலை ({Td} °C) காற்றின் வெப்பநிலைக்கு ({T} °C) அருகில் உள்ளது, எனவே மேகங்கள் தாழ்வாக உருவாகி கனமழை பெய்ய வாய்ப்புள்ளது. கேளுங்கள்: கடலை நோக்கிய மலைச்சரிவில் ஏன் அதிக மழை பெய்கிறது?",
  "t3.dewy":"தெளிவான, அமைதியான இரவில் புல் சுமார் {Tg} °C வரை குளிர்கிறது, பனி நிலைக்குக் ({Td} °C) கீழே, எனவே நீராவி அதன் மேல் பனித்துளியாகப் படிகிறது. கேளுங்கள்: மேகமூட்டமான இரவைவிட தெளிவான இரவுக்குப் பின் ஏன் அதிக பனித்துளி?",
  "t3.dewn":"தெளிவான இரவில் புல் சுமார் {Tg} °C வரை குளிர்கிறது, இன்னும் பனி நிலைக்கு ({Td} °C) மேலே, எனவே பனித்துளி உருவாகாது. கேளுங்கள்: வானிலையில் எந்த மாற்றம் பனித்துளியைக் கொண்டு வரும்?",
  "t3.glacier":"{T} °C இல் பனி நாளுக்குச் சுமார் {M} மி.மீ உருகுகிறது (0 க்கு மேல் ஒவ்வொரு °C க்கும் சுமார் 7 மி.மீ). கேளுங்கள்: கங்கை போன்ற பனியாற்று நதிகள் வெப்பமான, வறண்ட மாதங்களிலும் ஏன் ஓடுகின்றன?",
  "t4.puddle":"ஆவியாதல் நீரிலிருந்து வெப்பத்தை எடுக்கிறது: அதனால்தான் வியர்வை, ஈரத்துணி, மண்பானை குளிர்ச்சி தருகின்றன. கடல், ஏரி, குட்டைகளிலிருந்து ஆவியாகும் நீரே நீர் சுழற்சியின் தொடக்கம்.",
  "t4.monsoon":"ஜூன் முதல் செப்டம்பர் வரை பருவமழை இந்தியாவின் ஆண்டு மழையின் பெரும்பகுதியைக் கொண்டு வருகிறது. கூரை மழைநீர் சேகரிப்பு அதில் சிறிதை வறண்ட மாதங்களுக்குச் சேமிக்கிறது.",
  "t4.dew":"பனித்துளி புல், கார் கண்ணாடி, சிலந்தி வலைகளின் மேல் உருவாகிறது. மூடுபனியும் தரைக்கு அருகிலுள்ள காற்றில் நிகழும் அதே சுருங்குதல்தான்.",
  "t4.glacier":"பூமியின் நன்னீரில் சுமார் மூன்றில் இரண்டு பங்கு பனியாக உறைந்துள்ளது. பனியாற்று நீர் ஆறுகள் வழியாகக் கடலை அடைந்து மீண்டும் ஆவியாகிறது: சுழற்சி ஒருபோதும் நிற்பதில்லை.",
  "q1":"பலகையில்: காற்று {T} °C, ஈரப்பதம் {RH} %, காற்றின் வேகம் {w} m/s. eₛ, e, ஆவியாதல் வீதம், பனி நிலை, மேக அடித்தள உயரம் ஆகியவற்றைக் காண்க.",
  "s1d":"பனி நிலை (அதே சூத்திரம் e க்குத் திருப்பி) ≈ {Td} °C",
  "a1":"E ≈ {E} மி.மீ/நாள்; பனி நிலை ≈ {Td} °C; மேக அடித்தளம் ≈ {h} m",
  "q2":"{A} m² கிராமக் குளம் ஆவியாதலால் நாளுக்கு {E} மி.மீ நீரை இழக்கிறது. {n} நாட்களில் எத்தனை லிட்டர் இழக்கும்? (1 m² மேல் 1 மி.மீ நீர் = 1 L)",
  "s2a":"நாளுக்கு: {A} × {E} = {L} L",
  "a2":"சுமார் {L} L",
  "q3":"தரைக்கு அருகில் காற்று {T} °C, அதன் பனி நிலை {Td} °C. மேக அடித்தளம் சுமார் எவ்வளவு உயரத்தில் இருக்கும்? (ஒவ்வொரு °C வேறுபாட்டுக்கும் சுமார் 125 m)",
  "a3":"சுமார் {h} m",
  "q4":"{A} m² பள்ளிக் கூரையில் {R} மி.மீ மழை பெய்கிறது. கூரை மழைநீர் சேகரிப்பால் எத்தனை லிட்டர் சேகரிக்கலாம்?",
  "s4a":"1 m² மேல் 1 மி.மீ மழை = 1 L",
  "a4":"{L} லிட்டர்"
 },
 kn:{
   "sw.intro.puddle":"ಮಳೆಯ ನಂತರ {d} mm ಆಳದ (mm: ಮಿಲಿಮೀಟರ್) ಒಂದು ನೀರಿನ ಗುಂಡಿ ಬಿಸಿಲಿನಲ್ಲಿದೆ.","sw.intro.monsoon":"ಮುಂಗಾರು ಗಾಳಿಗಳು ಸಮುದ್ರದ ತೇವದ ಗಾಳಿಯನ್ನು ನೆಲದ ಮೇಲೆ ತರುತ್ತವೆ.","sw.intro.dew":"ಸ್ವಚ್ಛ, ಶಾಂತ ರಾತ್ರಿ; ಮುಂಜಾನೆ ಹುಲ್ಲಿನ ಮೇಲೆ ಇಬ್ಬನಿ ಇದೆಯೇ ಎಂದು ನೋಡುತ್ತೇವೆ.","sw.intro.glacier":"ಒಂದು ಹಿಮನದಿ (ಮಂಜುಗಡ್ಡೆಯ ನದಿ) ಒಂದು ಪರ್ವತ ನದಿಗೆ ನೀರು ಕೊಡುತ್ತದೆ.","sw.air":"ಗಾಳಿ {T} °C ನಲ್ಲಿದೆ, ತೇವಾಂಶ {RH} % (ಅದರಲ್ಲಿ ನೀರಾವಿ ಎಷ್ಟು ತುಂಬಿದೆ), ಗಾಳಿಯ ವೇಗ {w} m/s.","sw.cycle":"<b>ಜಲಚಕ್ರದಲ್ಲಿ</b> ಸೂರ್ಯ ನೀರನ್ನು ಕಾಣದ ನೀರಾವಿಯಾಗಿ ಬದಲಿಸುತ್ತಾನೆ (<b>ಆವೀಕರಣ</b>). ತಂಪಾದ ಗಾಳಿ ನೀರಾವಿಯನ್ನು ಮತ್ತೆ ಹನಿಗಳಾಗಿ ಮಾಡುತ್ತದೆ (<b>ಸಾಂದ್ರೀಕರಣ</b>): ಮೋಡ, ಇಬ್ಬನಿ, ಮಂಜು. ನಂತರ ಅದು ಮಳೆ ಅಥವಾ ಹಿಮವಾಗಿ ಬೀಳುತ್ತದೆ.","sw.full":"ಗಾಳಿ ಪೂರ್ತಿ ನೀರಾವಿಯಿಂದ ತುಂಬಿದೆ (100 %), ಆದ್ದರಿಂದ ಈಗ ನೀರು ಸ್ವಲ್ಪವೂ <b>ಆವಿಯಾಗಲಾರದು</b>.","sw.evap":"{T} °C ಗಾಳಿ ಗರಿಷ್ಠ {es} kPa ನೀರಾವಿ ಹಿಡಿಯಬಲ್ಲದು (kPa: ಒತ್ತಡದ ಏಕಮಾನ); ಅದರಲ್ಲಿ {e} ಇದೆ, ಆದ್ದರಿಂದ ಉಳಿದ ಜಾಗ: {D}. ಗಾಳಿಯ ವೇಗ ಸೇರಿಸಿದರೆ, ಆವೀಕರಣ ≈ (1 + 0.5 × {w}) × {D} ≈ <b>ದಿನಕ್ಕೆ {E} mm</b>.","sw.dry":"ಆದ್ದರಿಂದ {d} mm ಗುಂಡಿ ಸುಮಾರು {d} ÷ {E} × 24 ≈ <b>{h} ಗಂಟೆಗಳಲ್ಲಿ</b> ಒಣಗುತ್ತದೆ. ಬಿಸಿ, ಒಣ, ಗಾಳಿಯ ವಾತಾವರಣ ಅದನ್ನು ಅತಿ ವೇಗವಾಗಿ ಒಣಗಿಸುತ್ತದೆ.","sw.noDry":"ಆದ್ದರಿಂದ ಗುಂಡಿ ಅಷ್ಟೇನೂ ಒಣಗುವುದಿಲ್ಲ, ಮಳೆಗಾಲದ ಬಟ್ಟೆಗಳಂತೆ.","sw.monLow":"<b>ಇಬ್ಬನಿ ಬಿಂದು</b> (ನೀರಾವಿ ಹನಿಗಳಾಗುವ ತಾಪ) {Td} °C, ಗಾಳಿಯಷ್ಟೇ, ಆದ್ದರಿಂದ ಮೋಡ ಮತ್ತು ಮಂಜು ನೆಲಕ್ಕೇ ತಾಗಿವೆ.","sw.rainLikely":"ಮಳೆಯ ಸಾಧ್ಯತೆ ಇದೆ.","sw.monHigh":"<b>ಇಬ್ಬನಿ ಬಿಂದು</b> (ನೀರಾವಿ ಹನಿಗಳಾಗುವ ತಾಪ) {Td} °C. ಮೇಲೇರುವ ಗಾಳಿ ಸುಮಾರು {h} m ಎತ್ತರದಲ್ಲಿ ಅಷ್ಟು ತಣ್ಣಗಾಗುತ್ತದೆ, ಅಲ್ಲಿ ಮೋಡಗಳು ಉಂಟಾಗುತ್ತವೆ.","sw.humid":"ಗಾಳಿ ತುಂಬಾ ತೇವವಾಗಿದೆ, ಆದ್ದರಿಂದ ಮಳೆಯ ಸಾಧ್ಯತೆ ಇದೆ.","sw.notHumid":"ಹೆಚ್ಚು ಮಳೆಗೆ ಬೇಕಾದಷ್ಟು ತೇವ ಗಾಳಿಯಲ್ಲಿಲ್ಲ.","sw.dewYes":"ರಾತ್ರಿ ಹುಲ್ಲು {g} °C ಗೆ ತಣ್ಣಗಾಗುತ್ತದೆ, ಇದು <b>ಇಬ್ಬನಿ ಬಿಂದುವಿಗೆ</b> ({Td} °C, ನೀರಾವಿ ಹನಿಗಳಾಗುವ ತಾಪ) ಸಮ ಅಥವಾ ಕಡಿಮೆ. ಆದ್ದರಿಂದ ಅದರ ಮೇಲೆ <b>ಇಬ್ಬನಿ</b> ಉಂಟಾಗುತ್ತದೆ.","sw.frost":"ರಾತ್ರಿ ಹುಲ್ಲು {g} °C ಗೆ ತಣ್ಣಗಾಗುತ್ತದೆ, ಇದು <b>ಇಬ್ಬನಿ ಬಿಂದುವಿಗೆ</b> ({Td} °C, ನೀರಾವಿ ಹನಿಗಳಾಗುವ ತಾಪ) ಸಮ ಅಥವಾ ಕಡಿಮೆ. ಆದ್ದರಿಂದ ಅದರ ಮೇಲೆ <b>ಹಿಮಗಟ್ಟಿದ ಇಬ್ಬನಿ</b> ಉಂಟಾಗುತ್ತದೆ.","sw.dewNo":"ರಾತ್ರಿ ಹುಲ್ಲು {g} °C ಗೆ ತಣ್ಣಗಾಗುತ್ತದೆ, ಇದು ಇನ್ನೂ <b>ಇಬ್ಬನಿ ಬಿಂದುವಿಗಿಂತ</b> ({Td} °C, ನೀರಾವಿ ಹನಿಗಳಾಗುವ ತಾಪ) ಹೆಚ್ಚು. ಆದ್ದರಿಂದ <b>ಇಬ್ಬನಿ ಉಂಟಾಗುವುದಿಲ್ಲ</b>.","sw.melt":"0 ಕ್ಕಿಂತ ಮೇಲಿನ ಪ್ರತಿ °C ಗೆ ಮಂಜುಗಡ್ಡೆ ದಿನಕ್ಕೆ ಸುಮಾರು 7 mm ಕರಗುತ್ತದೆ: 7 × {T} = <b>ದಿನಕ್ಕೆ {M} mm</b>. ಆ ಕರಗಿದ ನೀರೇ ಒಣ ತಿಂಗಳುಗಳಲ್ಲಿ ನದಿಯನ್ನು ಹರಿಯುವಂತೆ ಮಾಡುತ್ತದೆ.","sw.noMelt":"0 °C ನಲ್ಲಿ ಮಂಜುಗಡ್ಡೆ <b>ಕರಗುವುದಿಲ್ಲ</b>, ಆದ್ದರಿಂದ ಹಿಮನದಿ ನದಿಗೆ ಹೆಚ್ಚುವರಿ ನೀರು ಕೊಡುವುದಿಲ್ಲ.","sw.tryDew":"ಪ್ರಯತ್ನಿಸಿ: ತೇವಾಂಶದ ಸ್ಲೈಡರ್ ಇಳಿಸಿ, ಹುಲ್ಲಿನ ಕೆಳಗಿನ ಇಬ್ಬನಿ ಲೇಬಲ್ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.","sw.tryGlacier":"ಪ್ರಯತ್ನಿಸಿ: ತಾಪ ಏರಿಸಿ, ನೀಲಿ \"ಕರಗುವಿಕೆ\" ಸಂಖ್ಯೆ ಬೆಳೆಯುವುದನ್ನು ನೋಡಿ.","sw.tryEvap":"ಪ್ರಯತ್ನಿಸಿ: ತೇವಾಂಶದ ಸ್ಲೈಡರ್ ಸರಿಸಿ, ಆವೀಕರಣದ ಸಂಖ್ಯೆ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.",
  "name":"ಜಲಚಕ್ರ","short":"ಆವೀಕರಣ → ಮೋಡ → ಮಳೆ",
  "fsub":"E = ಆವೀಕರಣ (ದಿನಕ್ಕೆ ಮಿ.ಮೀ ನೀರು), u = ಗಾಳಿಯ ವೇಗ (m/s), eₛ = ಈ ತಾಪಮಾನದಲ್ಲಿ ಗಾಳಿ ಹಿಡಿಯಬಲ್ಲ ಗರಿಷ್ಠ ನೀರಾವಿ, e = ಗಾಳಿಯಲ್ಲಿರುವ ನೀರಾವಿ (e = ಆರ್ದ್ರತೆ × eₛ), ಎರಡೂ kPa ನಲ್ಲಿ. ಮೇಲೇರುವ ಗಾಳಿ ಇಬ್ಬನಿ ಬಿಂದುವನ್ನು ತಲುಪಿದಲ್ಲಿ ಮೋಡಗಳು ಉಂಟಾಗುತ್ತವೆ: ತಾಪಮಾನ ಮತ್ತು ಇಬ್ಬನಿ ಬಿಂದುವಿನ ನಡುವಿನ ಪ್ರತಿ °C ಗೆ ಸುಮಾರು 125 m ಎತ್ತರದಲ್ಲಿ.",
  "idea":"ಸೂರ್ಯ ಸಮುದ್ರ, ಕೆರೆ, ನೀರಿನ ಗುಂಡಿಗಳ ನೀರನ್ನು ಬಿಸಿಮಾಡುತ್ತಾನೆ; ಅದು ಕಾಣದ ನೀರಾವಿಯಾಗುತ್ತದೆ. ಮೇಲೇರುವ ಗಾಳಿ ತಣ್ಣಗಾಗುತ್ತದೆ; ಇಬ್ಬನಿ ಬಿಂದುವಿನಲ್ಲಿ ನೀರಾವಿ ಸಾಂದ್ರೀಕರಿಸಿ ಹನಿಗಳಾಗಿ ಮೋಡ, ಇಬ್ಬನಿ, ಮಂಜು ಉಂಟಾಗುತ್ತವೆ. ಹನಿಗಳು ಸೇರಿ ಮಳೆ ಅಥವಾ ಹಿಮವಾಗಿ (ವರ್ಷಣ) ಬೀಳುತ್ತವೆ; ನದಿಗಳು ಮತ್ತು ಹಿಮನದಿಗಳು ನೀರನ್ನು ಮತ್ತೆ ಸಮುದ್ರಕ್ಕೆ ಒಯ್ಯುತ್ತವೆ – ಚಕ್ರ ಮತ್ತೆ ಆರಂಭವಾಗುತ್ತದೆ.",
  "p.T":"ಗಾಳಿಯ ತಾಪಮಾನ","p.RH":"ಸಾಪೇಕ್ಷ ಆರ್ದ್ರತೆ","p.w":"ಗಾಳಿಯ ವೇಗ",
  "ex.puddle":"☀️ ಬಿಸಿಲಿನಲ್ಲಿ ಒಣಗುವ ನೀರಿನ ಗುಂಡಿ","ex.monsoon":"🌧️ ಮುಂಗಾರು ಮೋಡಗಳು","ex.dew":"🌱 ಹುಲ್ಲಿನ ಮೇಲೆ ಬೆಳಗಿನ ಇಬ್ಬನಿ","ex.glacier":"🏔️ ಕರಗುವ ಹಿಮನದಿ",
  "v.es":"ಗಾಳಿ ಹಿಡಿಯಬಲ್ಲ ನೀರಾವಿ eₛ","v.e":"ಗಾಳಿಯಲ್ಲಿನ ನೀರಾವಿ e","v.E":"ಆವೀಕರಣ E","v.Td":"ಇಬ್ಬನಿ ಬಿಂದು","v.h":"ಮೋಡದ ತಳದ ಎತ್ತರ",
  "v.dry":"ಗುಂಡಿ ಒಣಗುವ ಸಮಯ","v.grass":"ರಾತ್ರಿ ಹುಲ್ಲು","v.dew":"ಇಬ್ಬನಿ ಬೀಳುತ್ತದೆಯೇ?","v.melt":"ಹಿಮ ಕರಗುವಿಕೆ","v.rain":"ಮಳೆ ಸಾಧ್ಯತೆ?",
  "yes":"ಹೌದು","no":"ಇಲ್ಲ","u.mmd":"ಮಿ.ಮೀ/ದಿನ",
  "c.ex.puddle":"ಮಳೆಯ ನಂತರ ನೀರಿನ ಗುಂಡಿ","c.ex.monsoon":"ಮುಂಗಾರಿನ ಸಮುದ್ರ ಗಾಳಿ","c.ex.dew":"ಸ್ವಚ್ಛ ಶಾಂತ ರಾತ್ರಿ, ಮುಂಜಾನೆ","c.ex.glacier":"ನದಿಗೆ ನೀರು ಕೊಡುವ ಹಿಮನದಿ",
  "c.evap":"ಆವೀಕರಣ","c.cond":"ಸಾಂದ್ರೀಕರಣ","c.prec":"ವರ್ಷಣ","c.coll":"ಸಂಗ್ರಹಣೆ",
  "c.E":"ಆವೀಕರಣ ≈ {E} ಮಿ.ಮೀ/ದಿನ","c.Td":"ಇಬ್ಬನಿ ಬಿಂದು = {Td} °C","c.h":"ಮೋಡದ ತಳ ≈ {h} m",
  "c.puddle":"ಗುಂಡಿ: {d} ಮಿ.ಮೀ ಉಳಿದಿದೆ","c.melt":"ಕರಗುವಿಕೆ: {M} ಮಿ.ಮೀ/ದಿನ","c.dew":"ಹುಲ್ಲು {Tg} °C: ಇಬ್ಬನಿ","c.nodew":"ಹುಲ್ಲು {Tg} °C: ಇಬ್ಬನಿ ಇಲ್ಲ",
  "t1":"{T} °C ನಲ್ಲಿ ಗಾಳಿ eₛ = {es} kPa ವರೆಗೆ ನೀರಾವಿ ಹಿಡಿಯಬಲ್ಲದು; {RH} % ಆರ್ದ್ರತೆಯಲ್ಲಿ ಅದರಲ್ಲಿ e = {e} kPa ಇದೆ. ಈ ಅಂತರ ({D} kPa) ಮತ್ತು ಗಾಳಿ ({w} m/s) ನೀರನ್ನು ಆವಿಯಾಗಿಸುತ್ತವೆ: ತೆರೆದ ನೀರಿನಿಂದ ದಿನಕ್ಕೆ ಸುಮಾರು {E} ಮಿ.ಮೀ.",
  "t2":"ಮೇಲೇರುವ ಗಾಳಿ ತನ್ನ ಇಬ್ಬನಿ ಬಿಂದು ({Td} °C) ವರೆಗೆ ತಣ್ಣಗಾಗುತ್ತದೆ; ಆಗ ನೀರಾವಿ ಹನಿಗಳಾಗಿ ಸಾಂದ್ರೀಕರಿಸುತ್ತದೆ. {T} °C ಗಾಳಿಯಲ್ಲಿ ಮೋಡಗಳು ಸುಮಾರು {h} m ಎತ್ತರದಲ್ಲಿ ಉಂಟಾಗುತ್ತವೆ.",
  "t3.puddle":"ಈ ದರದಲ್ಲಿ {d} ಮಿ.ಮೀ ಆಳದ ನೀರಿನ ಗುಂಡಿ ತೆರೆದ ಗಾಳಿಯಲ್ಲಿ ಸುಮಾರು {hr} ಗಂಟೆಯಲ್ಲಿ ಒಣಗುತ್ತದೆ. ಕೇಳಿ: ತೇವದ ದಿನಕ್ಕಿಂತ ಬಿಸಿ, ಗಾಳಿಯ ದಿನದಲ್ಲಿ ಬಟ್ಟೆಗಳು ಮತ್ತು ಗುಂಡಿಗಳು ಏಕೆ ಬೇಗ ಒಣಗುತ್ತವೆ?",
  "t3.puddle0":"ಗಾಳಿ ನೀರಾವಿಯಿಂದ ತುಂಬಿದೆ (100 % ಆರ್ದ್ರತೆ), ಆದ್ದರಿಂದ ಗುಂಡಿ ಬಹುತೇಕ ಒಣಗುವುದಿಲ್ಲ. ಕೇಳಿ: ಮಳೆಗಾಲದಲ್ಲಿ ಬಟ್ಟೆ ಒಣಗಲು ಏಕೆ ಅಷ್ಟು ಸಮಯ?",
  "t3.monsoon":"ಮುಂಗಾರು ಮಾರುತಗಳು ತುಂಬಾ ತೇವದ ಸಮುದ್ರ ಗಾಳಿಯನ್ನು ತರುತ್ತವೆ: ಇಬ್ಬನಿ ಬಿಂದು ({Td} °C) ಗಾಳಿಯ ತಾಪಮಾನಕ್ಕೆ ({T} °C) ಹತ್ತಿರವಿದೆ, ಆದ್ದರಿಂದ ಮೋಡಗಳು ತಗ್ಗಿನಲ್ಲಿ ಉಂಟಾಗಿ ಭಾರೀ ಮಳೆ ಸಾಧ್ಯ. ಕೇಳಿ: ಸಮುದ್ರದ ಕಡೆಗಿನ ಬೆಟ್ಟದ ಇಳಿಜಾರಿನಲ್ಲಿ ಏಕೆ ಹೆಚ್ಚು ಮಳೆ?",
  "t3.dewy":"ಸ್ವಚ್ಛ, ಶಾಂತ ರಾತ್ರಿ ಹುಲ್ಲು ಸುಮಾರು {Tg} °C ಗೆ ತಣ್ಣಗಾಗುತ್ತದೆ, ಇಬ್ಬನಿ ಬಿಂದುವಿಗಿಂತ ({Td} °C) ಕೆಳಗೆ, ಆದ್ದರಿಂದ ನೀರಾವಿ ಅದರ ಮೇಲೆ ಇಬ್ಬನಿಯಾಗಿ ಕೂರುತ್ತದೆ. ಕೇಳಿ: ಮೋಡದ ರಾತ್ರಿಗಿಂತ ಸ್ವಚ್ಛ ರಾತ್ರಿಯ ನಂತರ ಏಕೆ ಹೆಚ್ಚು ಇಬ್ಬನಿ?",
  "t3.dewn":"ಸ್ವಚ್ಛ ರಾತ್ರಿ ಹುಲ್ಲು ಸುಮಾರು {Tg} °C ಗೆ ತಣ್ಣಗಾಗುತ್ತದೆ, ಇನ್ನೂ ಇಬ್ಬನಿ ಬಿಂದುವಿಗಿಂತ ({Td} °C) ಮೇಲೆ, ಆದ್ದರಿಂದ ಇಬ್ಬನಿ ಬೀಳುವುದಿಲ್ಲ. ಕೇಳಿ: ಹವಾಮಾನದ ಯಾವ ಬದಲಾವಣೆ ಇಬ್ಬನಿ ತರುತ್ತದೆ?",
  "t3.glacier":"{T} °C ನಲ್ಲಿ ಹಿಮ ದಿನಕ್ಕೆ ಸುಮಾರು {M} ಮಿ.ಮೀ ಕರಗುತ್ತದೆ (0 ಮೇಲೆ ಪ್ರತಿ °C ಗೆ ಸುಮಾರು 7 ಮಿ.ಮೀ). ಕೇಳಿ: ಗಂಗೆಯಂತಹ ಹಿಮನದಿ ನದಿಗಳು ಬಿಸಿ, ಒಣ ತಿಂಗಳುಗಳಲ್ಲೂ ಏಕೆ ಹರಿಯುತ್ತವೆ?",
  "t4.puddle":"ಆವೀಕರಣ ನೀರಿನಿಂದ ಶಾಖ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ: ಅದಕ್ಕೇ ಬೆವರು, ಒದ್ದೆ ಬಟ್ಟೆ, ಮಣ್ಣಿನ ಮಡಕೆ ತಂಪು ನೀಡುತ್ತವೆ. ಸಮುದ್ರ, ಕೆರೆ, ಗುಂಡಿಗಳಿಂದ ಆವಿಯಾಗುವ ನೀರೇ ಜಲಚಕ್ರದ ಆರಂಭ.",
  "t4.monsoon":"ಮುಂಗಾರು ಜೂನ್‌ನಿಂದ ಸೆಪ್ಟೆಂಬರ್ ನಡುವೆ ಭಾರತದ ವಾರ್ಷಿಕ ಮಳೆಯ ಹೆಚ್ಚಿನ ಭಾಗ ತರುತ್ತದೆ. ಚಾವಣಿ ಮಳೆನೀರು ಕೊಯ್ಲು ಅದರ ಸ್ವಲ್ಪವನ್ನು ಒಣ ತಿಂಗಳುಗಳಿಗೆ ಉಳಿಸುತ್ತದೆ.",
  "t4.dew":"ಇಬ್ಬನಿ ಹುಲ್ಲು, ಕಾರಿನ ಗಾಜು, ಜೇಡರ ಬಲೆಗಳ ಮೇಲೆ ಬೀಳುತ್ತದೆ. ಮಂಜು ಕೂಡ ನೆಲದ ಹತ್ತಿರದ ಗಾಳಿಯಲ್ಲಿ ಆಗುವ ಅದೇ ಸಾಂದ್ರೀಕರಣ.",
  "t4.glacier":"ಭೂಮಿಯ ಸಿಹಿನೀರಿನ ಸುಮಾರು ಮೂರನೇ ಎರಡು ಭಾಗ ಹಿಮವಾಗಿ ಹೆಪ್ಪುಗಟ್ಟಿದೆ. ಹಿಮನದಿಯ ನೀರು ನದಿಗಳ ಮೂಲಕ ಸಮುದ್ರ ಸೇರಿ ಮತ್ತೆ ಆವಿಯಾಗುತ್ತದೆ: ಚಕ್ರ ಎಂದೂ ನಿಲ್ಲುವುದಿಲ್ಲ.",
  "q1":"ಫಲಕದಲ್ಲಿ: ಗಾಳಿ {T} °C, ಆರ್ದ್ರತೆ {RH} %, ಗಾಳಿಯ ವೇಗ {w} m/s. eₛ, e, ಆವೀಕರಣದ ದರ, ಇಬ್ಬನಿ ಬಿಂದು ಮತ್ತು ಮೋಡದ ತಳದ ಎತ್ತರ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s1d":"ಇಬ್ಬನಿ ಬಿಂದು (ಅದೇ ಸೂತ್ರ e ಗೆ ಹಿಮ್ಮುಖವಾಗಿ) ≈ {Td} °C",
  "a1":"E ≈ {E} ಮಿ.ಮೀ/ದಿನ; ಇಬ್ಬನಿ ಬಿಂದು ≈ {Td} °C; ಮೋಡದ ತಳ ≈ {h} m",
  "q2":"{A} m² ಹಳ್ಳಿಯ ಕೆರೆ ಆವೀಕರಣದಿಂದ ದಿನಕ್ಕೆ {E} ಮಿ.ಮೀ ನೀರು ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ. {n} ದಿನಗಳಲ್ಲಿ ಎಷ್ಟು ಲೀಟರ್ ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ? (1 m² ಮೇಲೆ 1 ಮಿ.ಮೀ ನೀರು = 1 L)",
  "s2a":"ದಿನಕ್ಕೆ: {A} × {E} = {L} L",
  "a2":"ಸುಮಾರು {L} L",
  "q3":"ನೆಲದ ಬಳಿ ಗಾಳಿ {T} °C ಮತ್ತು ಅದರ ಇಬ್ಬನಿ ಬಿಂದು {Td} °C. ಮೋಡದ ತಳ ಸುಮಾರು ಎಷ್ಟು ಎತ್ತರದಲ್ಲಿದೆ? (ಪ್ರತಿ °C ವ್ಯತ್ಯಾಸಕ್ಕೆ ಸುಮಾರು 125 m)",
  "a3":"ಸುಮಾರು {h} m",
  "q4":"{A} m² ಶಾಲೆಯ ಚಾವಣಿಯ ಮೇಲೆ {R} ಮಿ.ಮೀ ಮಳೆ ಬೀಳುತ್ತದೆ. ಚಾವಣಿ ಮಳೆನೀರು ಕೊಯ್ಲಿನಿಂದ ಎಷ್ಟು ಲೀಟರ್ ಸಂಗ್ರಹಿಸಬಹುದು?",
  "s4a":"1 m² ಮೇಲೆ 1 ಮಿ.ಮೀ ಮಳೆ = 1 L",
  "a4":"{L} ಲೀಟರ್"
 }
},
kw:{
  en:{law:["water cycle","hydrological","evaporation","condensation","precipitation","dew point","humidity"],
    ex:{puddle:["puddle","drying","dries","wet clothes"],monsoon:["monsoon cloud","rain cloud","heavy rain","monsoon wind"],dew:["dew","morning dew","dewdrop","fog"],glacier:["glacier","ice melt","snow melt","melting ice"]},
    param:{T:["temperature"],RH:["humidity"],w:["wind"]},
    wc:["water cycle","hydrological cycle","dew point","dew","puddle","glacier","cloud base","clouds form","precipitation","rainwater harvest"],
    tempw:["°","degree","deg","celsius"],pctw:["percent","per cent"],windw:["wind","breeze"],humw:["humidity","rh"]},
  es:{law:["ciclo del agua","ciclo hidrológico","evaporación","condensación","precipitación","punto de rocío","humedad"],
    ex:{puddle:["charco","secar","ropa mojada"],monsoon:["monzón","nubes de lluvia","lluvia intensa"],dew:["rocío","niebla"],glacier:["glaciar","deshielo","hielo se derrite"]},
    param:{T:["temperatura"],RH:["humedad"],w:["viento"]},
    wc:["ciclo del agua","ciclo hidrológico","punto de rocío","rocío","charco","glaciar","precipitación"],
    tempw:["°","grado"],pctw:["por ciento"],windw:["viento","brisa"],humw:["humedad"]},
  hi:{law:["जल चक्र","जलचक्र","वाष्पन","वाष्पीकरण","संघनन","वर्षण","ओसांक","आर्द्रता"],
    ex:{puddle:["गड्ढे","गड्ढा","डबरा","सूखता","गीले कपड़े"],monsoon:["मानसून","बादल","भारी वर्षा"],dew:["ओस","कोहरा"],glacier:["हिमनद","ग्लेशियर","बर्फ़ पिघल","बर्फ पिघल"]},
    param:{T:["तापमान"],RH:["आर्द्रता","नमी"],w:["हवा"]},
    wc:["जल चक्र","जलचक्र","ओसांक","ओस","हिमनद","ग्लेशियर","वर्षण","गड्ढे का पानी"],
    tempw:["डिग्री","सेल्सियस"],pctw:["प्रतिशत"],windw:["हवा"],humw:["आर्द्रता","नमी"]},
  te:{law:["జల చక్ర","జలచక్ర","బాష్పీభవన","సాంద్రీకరణ","అవపాత","తుషార బిందు","తేమ"],
    ex:{puddle:["నీటి గుంట","గుంట","ఆరుతున్న","తడి బట్ట"],monsoon:["ఋతుపవన","మేఘాల","భారీ వర్ష"],dew:["మంచు బిందు","పొగమంచు","తుషార"],glacier:["హిమానీనద","గ్లేషియర్","మంచు కరగ"]},
    param:{T:["ఉష్ణోగ్రత"],RH:["తేమ"],w:["గాలి"]},
    wc:["జల చక్ర","జలచక్ర","తుషార బిందు","మంచు బిందు","నీటి గుంట","హిమానీనద","గ్లేషియర్","అవపాత"],
    tempw:["డిగ్రీ"],pctw:["శాతం"],windw:["గాలి"],humw:["తేమ"]},
  ta:{law:["நீர் சுழற்சி","நீர்ச் சுழற்சி","ஆவியாதல்","சுருங்குதல்","மழைப்பொழிவு","பனி நிலை","ஈரப்பதம்"],
    ex:{puddle:["குட்டை","காயும்","ஈரத்துணி"],monsoon:["பருவமழை","மழை மேக","கனமழை"],dew:["பனித்துளி","மூடுபனி"],glacier:["பனியாறு","பனிப்பாறை","பனி உருக"]},
    param:{T:["வெப்பநிலை"],RH:["ஈரப்பதம்"],w:["காற்று"]},
    wc:["நீர் சுழற்சி","நீர்ச் சுழற்சி","பனி நிலை","பனித்துளி","குட்டை","பனியாறு","பனிப்பாறை","மழைப்பொழிவு"],
    tempw:["டிகிரி","பாகை"],pctw:["சதவீத"],windw:["காற்று"],humw:["ஈரப்பத"]},
  kn:{law:["ಜಲಚಕ್ರ","ಜಲ ಚಕ್ರ","ಆವೀಕರಣ","ಸಾಂದ್ರೀಕರಣ","ವರ್ಷಣ","ಇಬ್ಬನಿ ಬಿಂದು","ಆರ್ದ್ರತೆ"],
    ex:{puddle:["ನೀರಿನ ಗುಂಡಿ","ಗುಂಡಿ","ಒಣಗುವ","ಒದ್ದೆ ಬಟ್ಟೆ"],monsoon:["ಮುಂಗಾರು","ಮಳೆ ಮೋಡ","ಭಾರೀ ಮಳೆ"],dew:["ಇಬ್ಬನಿ","ಮಂಜು"],glacier:["ಹಿಮನದಿ","ಹಿಮ ಕರಗ","ಗ್ಲೇಸಿಯರ್"]},
    param:{T:["ತಾಪಮಾನ"],RH:["ಆರ್ದ್ರತೆ","ತೇವಾಂಶ"],w:["ಗಾಳಿ"]},
    wc:["ಜಲಚಕ್ರ","ಜಲ ಚಕ್ರ","ಇಬ್ಬನಿ","ನೀರಿನ ಗುಂಡಿ","ಹಿಮನದಿ","ವರ್ಷಣ","ಗ್ಲೇಸಿಯರ್"],
    tempw:["ಡಿಗ್ರಿ"],pctw:["ಶೇಕಡ"],windw:["ಗಾಳಿ"],humw:["ಆರ್ದ್ರತೆ","ತೇವಾಂಶ"]}
}
});
})(window.TB);
