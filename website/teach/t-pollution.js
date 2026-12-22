// Air Pollution & Air Quality Index — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,person,pick}=TB;
const ID='pollution', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
// India's National AQI (CPCB) for PM2.5 (24-hour average, μg/m³): straight lines between breakpoints
// [C_lo, C_hi, I_lo, I_hi]; above 380 μg/m³ the index stays at 500. Dose inhaled = C × breathing rate × hours.
const BP=[[0,30,0,50],[30,60,50,100],[60,90,100,200],[90,120,200,300],[120,250,300,400],[250,380,400,500]];
const COL=['#2e9e4f','#9ccc3c','#f2c511','#f57c00','#e53935','#7b1f1f'];
const aqi=C=>{ if(C>=380) return 500; const b=BP.find(b=>C<=b[1])||BP[5]; return b[2]+(b[3]-b[2])*(C-b[0])/(b[1]-b[0]); };
const band=A=>A<=50?0:A<=100?1:A<=200?2:A<=300?3:A<=400?4:5;
const inv=A=>{ A=clamp(A,0,500); const b=BP.find(b=>A<=b[3])||BP[5]; return b[0]+(b[1]-b[0])*(A-b[2])/(b[3]-b[2]); };
const H=i=>{ const s=Math.sin(i*63.71+4.13)*43758.5453; return s-Math.floor(s); };
TB.topic({
id:ID, subj:'bio', tab:'earth', ord:33,
hint:[],
route:[{re:'pm\\s*2\\.?5|\\baqi\\b|air quality|air pollution|\\bsmog|calidad del aire|contaminación del aire|μg|µg|ug/m|microgram|एक्यूआई|वायु गुणवत्ता|वायु प्रदूषण|ఏక్యూఐ|గాలి నాణ్యత|వాయు నాణ్యత|వాయు కాలుష్య|ஏக்யூஐ|காற்றின் தரம்|காற்று தர|காற்று மாசு|ಎಕ್ಯೂಐ|ಗಾಳಿಯ ಗುಣಮಟ್ಟ|ವಾಯು ಗುಣಮಟ್ಟ|ವಾಯು ಮಾಲಿನ್ಯ',s:8}],
formula:'I = I<sub>lo</sub> + (I<sub>hi</sub> − I<sub>lo</sub>) × (C − C<sub>lo</sub>) ÷ (C<sub>hi</sub> − C<sub>lo</sub>)',
params:{ c:{l:'p.c',u:'μg/m³',min:5,max:500,step:5}, t:{l:'p.t',u:'h',min:0.5,max:12,step:0.5}, b:{l:'p.b',u:'m³/h',min:0.5,max:3,step:0.1} },
examples:[
  {id:'traffic',set:{c:150,t:2,b:0.8}},
  {id:'stubble',set:{c:350,t:4,b:0.5}},
  {id:'factory',set:{c:90,t:8,b:0.5}},
  {id:'stove',set:{c:450,t:3,b:0.6}}
],
calc(p){ const A=aqi(p.c), k=band(A), d=p.c*p.b*p.t; return {A,k,d}; },
vals(p,r,ex){ return [[tx('p.c'),'PM2.5 = '+fmt(p.c)+' μg/m³'],[tx('v.aqi'),fmt(Math.round(r.A),0)],[tx('v.cat'),tx('cat'+r.k)],[tx('p.t'),fmt(p.t)+' h'],[tx('p.b'),fmt(p.b)+' m³/h'],
  [tx('v.air'),fmt(p.b*p.t)+' m³'],[tx('v.dose'),fmt(r.d)+' μg']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const c=fmt(p.c), A=fmt(Math.round(r.A),0), cat=tx('cat'+r.k), V=fmt(p.b*p.t), out=[], S=(k,o)=>tx('sw.'+k,o);
  const b=p.c>=380?null:BP.find(b=>p.c<=b[1])||BP[5], id=['traffic','stubble','factory','stove'].includes(ex.id)?ex.id:'traffic';
  const v={c,A,cat,V,t:fmt(p.t),br:fmt(p.b),d:fmt(r.d)}; if(b) Object.assign(v,{c0:b[0],c1:b[1],a0:b[2],a1:b[3]});
  out.push(S(id,v));
  out.push(S('idea'));
  out.push(b?S('band',v):S('top',v));
  out.push(S('breathe',v));
  out.push(S('h'+r.k));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return [tx('t1',{c:fmt(p.c),A:fmt(Math.round(r.A),0),cat:tx('cat'+r.k)}),tx('t2',{b:fmt(p.b),t:fmt(p.t),V:fmt(p.b*p.t),d:fmt(r.d)}),tx('h'+r.k),tx('t4.'+ex.id)]; },
draw(c,W,H0,p,r,t,ex){
  const id=ex.id, fin=t>=999, tt=fin?0:t, ph=fin?1:clamp((t%8)/5,0,1), dens=clamp(p.c/500,0,1);
  sky(c,W,H0);
  c.save(); rr(c,10,60,460,470,14); c.clip();
  if(id==='stove'){ c.fillStyle='#d7ccc8'; c.fillRect(10,60,460,470); c.fillStyle='#8d6e63'; c.fillRect(10,440,460,90);
    c.fillStyle='#90caf9'; c.fillRect(340,140,90,70); c.strokeStyle='#6d4c41'; c.lineWidth=5; c.strokeRect(340,140,90,70);
    c.fillStyle='#a1887f'; rr(c,150,380,130,60,10); c.fill(); c.fillStyle='#3e2723'; c.fillRect(185,410,60,30);
    const fl=14+6*Math.sin(tt*9); c.fillStyle='#ff9800'; c.beginPath(); c.moveTo(195,412); c.quadraticCurveTo(215,412-fl*2,235,412); c.fill();
    c.fillStyle='#455a64'; rr(c,170,330,90,52,12); c.fill();
    person(c,330,440,1.1,'#5d4037');
  } else if(id==='stubble'){ c.fillStyle='#e8c872'; c.fillRect(10,300,460,230); c.strokeStyle='#b8913a'; c.lineWidth=2;
    for(let i=0;i<14;i++){ c.beginPath(); c.moveTo(10,320+i*15); c.lineTo(470,310+i*15); c.stroke(); }
    for(let i=0;i<6;i++){ const x=60+i*75, fl=18+8*Math.sin(tt*8+i); c.fillStyle='#ff6f00'; c.beginPath(); c.moveTo(x-16,380+i*8); c.quadraticCurveTo(x,380+i*8-fl*2.2,x+16,380+i*8); c.fill(); c.fillStyle='#ffca28'; c.beginPath(); c.moveTo(x-8,380+i*8); c.quadraticCurveTo(x,380+i*8-fl,x+8,380+i*8); c.fill(); }
  } else if(id==='factory'){ c.fillStyle='#a5d6a7'; c.fillRect(10,400,460,130);
    c.fillStyle='#78909c'; c.fillRect(60,300,180,110); c.fillStyle='#607d8b'; c.fillRect(200,170,36,140); c.fillStyle='#e53935'; c.fillRect(200,190,36,10); c.fillRect(200,220,36,10);
    for(let i=0;i<3;i++){ c.fillStyle='#ffcc80'; c.fillRect(300+i*55,360,44,46); c.fillStyle='#8d6e63'; c.beginPath(); c.moveTo(294+i*55,362); c.lineTo(322+i*55,334); c.lineTo(350+i*55,362); c.fill(); }
  } else { c.fillStyle='#9e9e9e'; c.fillRect(10,360,460,120); c.fillStyle='#fafafa'; for(let x=20;x<470;x+=60) c.fillRect(x,416,30,6);
    c.fillStyle='#546e7a'; c.fillRect(420,220,10,140); c.fillStyle='#263238'; rr(c,405,180,40,70,8); c.fill(); c.fillStyle=Math.floor(tt)%4<2?'#e53935':'#43a047'; c.beginPath(); c.arc(425,200,10,0,7); c.fill();
    const cars=[['#1e88e5',0,370],['#fdd835',0.35,395],['#e53935',0.7,370]]; cars.forEach(([col,o,y],i)=>{ const x=((tt*70+o*520)%560)-80; c.fillStyle=col; rr(c,x,y,i===1?110:70,30,7); c.fill(); c.fillStyle='#212121'; c.beginPath(); c.arc(x+15,y+30,8,0,7); c.arc(x+(i===1?92:55),y+30,8,0,7); c.fill(); });
    person(c,250,470,1.0,'#37474f');
  }
  // smoke / haze: more particles and a darker sky for a higher PM2.5
  c.fillStyle='rgba(110,110,110,'+(0.55*dens)+')'; c.fillRect(10,60,460,470);
  const n=Math.round(8+80*dens), sx={stove:215,stubble:240,factory:218,traffic:120}[id], sy={stove:330,stubble:380,factory:170,traffic:390}[id];
  for(let i=0;i<n;i++){ const life=(tt*0.25+H(i))%1, x=sx+(H(i+7)-0.5)*60+life*(id==='factory'?220:id==='stove'?40:(H(i+2)-0.5)*300), y=sy-life*(id==='stove'?250:260);
    c.fillStyle='rgba(70,70,70,'+(0.5*(1-life))+')'; c.beginPath(); c.arc(x,y,4+life*16,0,7); c.fill(); }
  c.restore();
  label(c,tx('c.ex.'+id),240,86,THEME.ink,15);
  // right: readout, AQI colour scale with marker, inhaled dose
  readout(c,['PM2.5 = '+fmt(p.c)+' μg/m³',tx('c.aqi',{A:fmt(Math.round(r.A),0)}),tx('c.cat',{cat:tx('cat'+r.k)})],490,12);
  const x0=500, w=440, y0=200, X=A=>x0+w*A/500, segs=[0,50,100,200,300,400,500];
  c.fillStyle=THEME.panel; rr(c,480,y0-50,470,110,12); c.fill();
  for(let i=0;i<6;i++){ c.fillStyle=COL[i]; c.fillRect(X(segs[i]),y0,X(segs[i+1])-X(segs[i]),30); }
  c.fillStyle=THEME.muted; c.font='700 11px '+CF; c.textAlign='center'; segs.forEach(s=>c.fillText(String(s),clamp(X(s),490,940),y0+46));
  const Am=r.A*ph; c.fillStyle=THEME.ink; c.beginPath(); c.moveTo(X(Am),y0-2); c.lineTo(X(Am)-9,y0-16); c.lineTo(X(Am)+9,y0-16); c.fill();
  label(c,tx('cat'+band(Am))+' · '+fmt(Math.round(Am),0),clamp(X(Am),560,880),y0-32,THEME.ink,13);
  // lungs fill with the dose (square-root scale so small doses still show)
  c.fillStyle=THEME.panel; rr(c,480,280,470,250,12); c.fill();
  const fr=clamp(Math.sqrt(r.d/18000),0,1)*ph, lx=600, ly=410;
  for(const s of [-1,1]){ c.fillStyle='#f8bbd0'; c.beginPath(); c.ellipse(lx+s*48,ly,40,80,s*0.12,0,7); c.fill();
    c.save(); c.beginPath(); c.ellipse(lx+s*48,ly,40,80,s*0.12,0,7); c.clip(); c.fillStyle='rgba(60,60,60,0.75)'; for(let i=0;i<Math.round(fr*40);i++){ c.beginPath(); c.arc(lx+s*48+(H(i+s*50)-0.5)*70,ly+(H(i+s*30+3)-0.5)*150,3+H(i)*3,0,7); c.fill(); } c.restore();
    c.strokeStyle='#ad1457'; c.lineWidth=3; c.beginPath(); c.ellipse(lx+s*48,ly,40,80,s*0.12,0,7); c.stroke(); }
  c.strokeStyle='#ad1457'; c.lineWidth=8; c.beginPath(); c.moveTo(lx,300); c.lineTo(lx,350); c.moveTo(lx,350); c.lineTo(lx-30,372); c.moveTo(lx,350); c.lineTo(lx+30,372); c.stroke();
  const br=0.5+0.5*Math.sin(tt*2*Math.PI*p.b/2); c.strokeStyle=THEME.vel; c.lineWidth=3; c.beginPath(); c.moveTo(lx,298); c.lineTo(lx,290-14*br); c.stroke();
  label(c,tx('c.breath',{b:fmt(p.b),t:fmt(p.t)}),800,330,THEME.vel,14);
  label(c,tx('c.dose',{d:fmt(r.d*ph)}),800,400,THEME.force,15);
  label(c,tx('c.lungs'),800,470,THEME.muted,12);
},
problems(p,r,ex){
  const B=BP.find(b=>Math.min(p.c,380)<=b[1])||BP[5], A=Math.round(r.A);
  const cur={from:true,q:tx('q1',{c:fmt(p.c),b:fmt(p.b),t:fmt(p.t)}),
    steps:[tx('s1a',{lo:B[0],hi:B[1],Ilo:B[2],Ihi:B[3]}),p.c>=380?'I = 500':`I = ${B[2]} + (${B[3]} − ${B[2]}) × (${fmt(p.c)} − ${B[0]}) ÷ (${B[1]} − ${B[0]}) = ${fmt(A,0)}`,tx('s1c',{c:fmt(p.c),b:fmt(p.b),t:fmt(p.t),d:fmt(r.d)})],
    ans:tx('a1',{A:fmt(A,0),cat:tx('cat'+r.k),d:fmt(r.d)})};
  const c2=pick([45,75,105,180,300]), B2=BP.find(b=>c2<=b[1]), A2=Math.round(aqi(c2));
  const q2={q:tx('q2',{c:c2}),steps:[tx('s1a',{lo:B2[0],hi:B2[1],Ilo:B2[2],Ihi:B2[3]}),`I = ${B2[2]} + (${B2[3]} − ${B2[2]}) × (${c2} − ${B2[0]}) ÷ (${B2[1]} − ${B2[0]}) = ${A2}`],ans:tx('a2',{A:A2,cat:tx('cat'+band(A2))})};
  const c3=pick([60,120,200,300]), h3=pick([1,2]), d1=c3*0.5*h3, d2=c3*2.5*h3;
  const q3={q:tx('q3',{c:c3,h:h3}),steps:[tx('s3a',{d:fmt(c3*0.5*h3),c:c3,h:h3}),tx('s3b',{d:fmt(d2),c:c3,h:h3})],ans:tx('a3',{d1:fmt(d1),d2:fmt(d2),k:fmt(d2/d1)})};
  const S4=pick([120,240,360]), w1=pick([1,2]), m4=pick([2,3,4]), w2=w1*m4, C4=S4*w1/w2;
  const q4={q:tx('q4',{S:S4,w1:w1,w2:w2}),steps:[tx('s4a'),`C = ${S4} × ${w1} ÷ ${w2} = ${fmt(C4)} μg/m³`],ans:tx('a4',{C:fmt(C4)})};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){
  const low=x.raw.toLowerCase(), K=x.KW, aft=n=>low.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim().slice(0,16), bef=n=>low.slice(Math.max(0,n.at-26),n.at), st=(a,l)=>(l||[]).some(w=>a.startsWith(w));
  nums.forEach(n=>{ const a=aft(n), b=bef(n);
    if(/pm\s*$/.test(b)){ n.kind='used'; return; }                     // the "2.5" in PM2.5
    if(/^(m³|m3|m\^3|cubic)/.test(a)){ setP('b',n.v); n.kind='used'; return; }
    if(/^(μg|µg|ug|microgram|mcg)/.test(a)){ setP('c',n.v); n.kind='used'; return; }
    if(st(a,K.hourw)||/^h\b/.test(a)){ setP('t',n.v); n.kind='used'; return; }
    if(st(a,K.minw)){ setP('t',n.v/60); n.kind='used'; return; }
    if(n.kind) return;
    const tail=b.split(/[,;:.]\s/).pop();
    if(x.has(tail,K.aqiw)){ const C=inv(n.v); setP('c',Math.round(C/5)*5,tx('und.aqi',{A:fmt(n.v,0),c:fmt(Math.round(C/5)*5)})); n.kind='used'; return; }
    if(/pm\s*2\.?5/.test(tail)||x.has(tail,K.pmw)){ setP('c',n.v); n.kind='used'; } });
  if(x.has(q,K.exer)) setP('b',2.5,tx('und.exer')); else if(x.has(q,K.rest)) setP('b',0.5,tx('und.rest')); },
tests:[
  ["en","traffic junction: PM2.5 is 150 μg/m³ and a traffic police officer stands there for 2 hours","traffic",{"c":150,"t":2,"b":0.8}],
  ["en","crop stubble burning season: PM2.5 350 μg/m³, outdoors for 4 hours","stubble",{"c":350,"t":4}],
  ["en","factory chimney smoke over a nearby town: AQI 200","factory",{"c":90}],
  ["en","indoor wood stove (chulha) smoke: PM2.5 450 μg/m³ while cooking for 3 hours","stove",{"c":450,"t":3}],
  ["en","air quality at the traffic junction: PM2.5 120 μg/m³, jogging for 1 hour","traffic",{"c":120,"t":1,"b":2.5}],
  ["es","humo de una estufa de leña en la cocina: PM2.5 de 450 μg/m³ durante 3 horas","stove",{"c":450,"t":3}],
  ["hi","पराली जलाने का मौसम, वायु प्रदूषण: PM2.5 350 μg/m³, बाहर 4 घंटे","stubble",{"c":350,"t":4}],
  ["te","ట్రాఫిక్ కూడలి వద్ద వాయు కాలుష్యం: PM2.5 150 μg/m³, 2 గంటలు","traffic",{"c":150,"t":2}],
  ["ta","தொழிற்சாலை புகைபோக்கி: காற்று தரக் குறியீடு 200","factory",{"c":90}],
  ["kn","ಕಟ್ಟಿಗೆ ಒಲೆಯ ಹೊಗೆ ಮನೆಯೊಳಗೆ, ವಾಯು ಮಾಲಿನ್ಯ: PM2.5 450 μg/m³, 3 ಗಂಟೆ","stove",{"c":450,"t":3}]
],
i18n:{
 en:{
  "sw.traffic":"At a busy traffic junction, the air holds {c} μg of PM2.5 in each m³ (μg: a millionth of a gram; m³: a box of air 1 m on each side). You stay {t} h.","sw.stubble":"During crop-stubble burning season, the air holds {c} μg of PM2.5 in each m³ (μg: a millionth of a gram; m³: a box of air 1 m on each side). You stay {t} h.","sw.factory":"Near a factory chimney, the air holds {c} μg of PM2.5 in each m³ (μg: a millionth of a gram; m³: a box of air 1 m on each side). You stay {t} h.","sw.stove":"In a kitchen with a wood stove, the air holds {c} μg of PM2.5 in each m³ (μg: a millionth of a gram; m³: a box of air 1 m on each side). You stay {t} h.","sw.idea":"<b>PM2.5</b> are smoke specks so tiny they reach deep into your lungs. The <b>Air Quality Index</b> (AQI) turns their level into one number from 0 to 500, with a colour: higher is worse.","sw.band":"{c} lies between {c0} and {c1} μg/m³, so the AQI lies between {a0} and {a1}: AQI = <b>{A}</b>, \"{cat}\".","sw.top":"{c} μg/m³ is above 380, the top of the scale, so the AQI is stuck at its maximum: <b>500</b>, \"{cat}\".","sw.breathe":"You breathe {br} m³ of air per hour × {t} h = {V} m³. PM2.5 breathed in = {c} × {V} = <b>{d} μg</b>.","sw.h0":"Air this clean is fine for everyone.","sw.h1":"Most people are fine; very sensitive lungs may feel it a little.","sw.h2":"People with asthma, small children and older adults should cut down long, hard exercise outdoors.","sw.h3":"Move sport indoors; people with asthma should follow their doctor's advice.","sw.h4":"Stay indoors as much as possible; a well-fitting N95 mask outdoors helps. See a doctor if breathing is hard.","sw.h5":"Stay indoors with windows shut; anyone with breathing trouble should see a doctor.","sw.try":"Try it: lower the PM2.5 slider and watch the AQI pointer move to a greener band.",
  "name":"Air Pollution & Air Quality Index","short":"AQI from PM2.5",
  "fsub":"I = AQI; C = PM2.5 (tiny particles, μg in each m³ of air); C_lo…C_hi and I_lo…I_hi are the edges of its band. India's AQI (CPCB) is shown; the US AQI uses different band edges. Dose inhaled = C × breathing rate × time.",
  "idea":"Smoke from vehicles, burning crop stubble, factories and wood stoves fills the air with PM2.5: particles so small (under 2.5 micrometres) that they reach deep into the lungs. The Air Quality Index turns the PM2.5 level into one number from 0 to 500 with a colour, so people know when to take care.",
  "p.c":"PM2.5 level","p.t":"time spent in this air","p.b":"breathing rate",
  "ex.traffic":"🚦 Busy traffic junction","ex.stubble":"🔥 Crop-stubble burning season","ex.factory":"🏭 Factory chimney","ex.stove":"🍲 Indoor wood stove",
  "v.aqi":"AQI","v.cat":"category","v.air":"air breathed","v.dose":"PM2.5 breathed in",
  "cat0":"Good","cat1":"Satisfactory","cat2":"Moderate","cat3":"Poor","cat4":"Very poor","cat5":"Severe",
  "c.ex.traffic":"traffic junction","c.ex.stubble":"fields burning stubble","c.ex.factory":"factory and houses","c.ex.stove":"smoky kitchen",
  "c.aqi":"AQI = {A}","c.cat":"category: {cat}","c.breath":"{b} m³/h for {t} h","c.dose":"breathed in: {d} μg","c.lungs":"lungs (general model)",
  "t1":"PM2.5 is {c} μg/m³, so the AQI is {A}: \"{cat}\".",
  "t2":"Breathing {b} m³ of air per hour for {t} h takes in {V} m³ of air, and with it about {d} μg of PM2.5.",
  "h0":"Good: air like this is fine for everyone, so outdoor play and sport are safe.",
  "h1":"Satisfactory: most people are fine; people with very sensitive lungs may feel a little discomfort.",
  "h2":"Moderate: people with asthma or heart or lung disease, small children and older adults may feel breathing discomfort; they can cut down long or hard exercise outdoors.",
  "h3":"Poor: most people may feel discomfort after long exposure. Move sport indoors, keep windows closed at busy times, and people with asthma should follow their doctor's advice.",
  "h4":"Very poor: long exposure can cause breathing illness. Stay indoors as much as possible; a well-fitting N95 mask outdoors helps reduce what is breathed in.",
  "h5":"Severe: even healthy people are affected. Avoid going out, use clean indoor air if possible, and anyone with breathing trouble or chest pain should see a doctor.",
  "t4.traffic":"Vehicle exhaust is worst at busy junctions. Walking or cycling on quieter streets, CNG and electric buses, and switching engines off at red lights all reduce it.",
  "t4.stubble":"After the rice harvest, burning leftover straw in fields sends huge smoke clouds over north India in October and November. Machines that mix straw into soil or turn it into fodder and fuel are cleaner choices.",
  "t4.factory":"Filters and scrubbers in chimneys catch particles before they leave. Wind spreads smoke out, so still, cold mornings are often the most polluted.",
  "t4.stove":"Cooking on wood or dung fires indoors can give some of the highest PM2.5 levels anywhere. Cleaner fuels such as LPG or electric cooking, and a chimney or open window, protect the family.",
  "q1":"On the board: PM2.5 = {c} μg/m³. Find the AQI and its category. A person breathing {b} m³ of air per hour stays {t} h: how much PM2.5 do they breathe in?",
  "s1a":"band: C from {lo} to {hi} μg/m³ ↔ AQI from {Ilo} to {Ihi}",
  "s1c":"dose = {c} × {b} × {t} = {d} μg",
  "a1":"AQI ≈ {A} ({cat}); about {d} μg of PM2.5 breathed in",
  "q2":"The PM2.5 level is {c} μg/m³. Use the bands of India's AQI to find the AQI and its category.",
  "a2":"AQI ≈ {A} ({cat})",
  "q3":"PM2.5 is {c} μg/m³. How much PM2.5 does a student breathe in during {h} h when resting (0.5 m³/h) and when running (2.5 m³/h)?",
  "s3a":"resting: {c} × 0.5 × {h} = {d} μg","s3b":"running: {c} × 2.5 × {h} = {d} μg",
  "a3":"resting {d1} μg, running {d2} μg: {k} times more",
  "q4":"A chimney adds {S} μg/m³ of PM2.5 to a street when the wind is {w1} m/s. The smoke is spread through more air when the wind is faster. What does it add when the wind is {w2} m/s?",
  "s4a":"faster wind spreads the same smoke through more air: C × wind stays the same",
  "a4":"about {C} μg/m³",
  "und.aqi":"AQI {A} → PM2.5 ≈ {c} μg/m³","und.exer":"exercising → breathing 2.5 m³/h","und.rest":"resting → breathing 0.5 m³/h"
 },
 es:{
  "sw.traffic":"En un cruce con mucho tráfico, el aire tiene {c} μg de PM2.5 en cada m³ (μg: una millonésima de gramo; m³: una caja de aire de 1 m de lado). Te quedas {t} h.","sw.stubble":"En la temporada de quema de rastrojos, el aire tiene {c} μg de PM2.5 en cada m³ (μg: una millonésima de gramo; m³: una caja de aire de 1 m de lado). Te quedas {t} h.","sw.factory":"Cerca de la chimenea de una fábrica, el aire tiene {c} μg de PM2.5 en cada m³ (μg: una millonésima de gramo; m³: una caja de aire de 1 m de lado). Te quedas {t} h.","sw.stove":"En una cocina con estufa de leña, el aire tiene {c} μg de PM2.5 en cada m³ (μg: una millonésima de gramo; m³: una caja de aire de 1 m de lado). Te quedas {t} h.","sw.idea":"Las <b>PM2.5</b> son partículas de humo tan diminutas que llegan al fondo de los pulmones. El <b>índice de calidad del aire</b> (AQI) convierte su nivel en un número de 0 a 500, con un color: cuanto más alto, peor.","sw.band":"{c} está entre {c0} y {c1} μg/m³, así que el AQI está entre {a0} y {a1}: AQI = <b>{A}</b>, \"{cat}\".","sw.top":"{c} μg/m³ está por encima de 380, el tope de la escala, así que el AQI se queda en su máximo: <b>500</b>, \"{cat}\".","sw.breathe":"Respiras {br} m³ de aire por hora × {t} h = {V} m³. PM2.5 respiradas = {c} × {V} = <b>{d} μg</b>.","sw.h0":"Un aire tan limpio está bien para todos.","sw.h1":"Casi todos están bien; los pulmones muy sensibles pueden notarlo un poco.","sw.h2":"Las personas con asma, los niños pequeños y los mayores deben reducir el ejercicio largo e intenso al aire libre.","sw.h3":"Haz el deporte bajo techo; las personas con asma deben seguir el consejo de su médico.","sw.h4":"Quédate bajo techo todo lo posible; fuera ayuda una mascarilla N95 bien ajustada. Ve al médico si cuesta respirar.","sw.h5":"Quédate dentro con las ventanas cerradas; quien tenga problemas para respirar debe ir al médico.","sw.try":"Pruébalo: baja el control de PM2.5 y mira cómo el indicador del AQI pasa a una franja más verde.",
  "name":"Contaminación del aire e índice de calidad del aire","short":"índice AQI a partir de PM2.5",
  "fsub":"I = índice AQI; C = PM2.5 (partículas diminutas, μg en cada m³ de aire); C_lo…C_hi e I_lo…I_hi son los límites de su franja. Se muestra el índice de la India (CPCB); el índice de EE. UU. usa otros límites. Dosis inhalada = C × ritmo de respiración × tiempo.",
  "idea":"El humo de vehículos, quemas de rastrojos, fábricas y estufas de leña llena el aire de PM2.5: partículas tan pequeñas (menos de 2,5 micrómetros) que llegan al fondo de los pulmones. El índice de calidad del aire convierte el nivel de PM2.5 en un número de 0 a 500 con un color, para saber cuándo hay que cuidarse.",
  "p.c":"nivel de PM2.5","p.t":"tiempo en este aire","p.b":"ritmo de respiración",
  "ex.traffic":"🚦 Cruce con mucho tráfico","ex.stubble":"🔥 Temporada de quema de rastrojos","ex.factory":"🏭 Chimenea de fábrica","ex.stove":"🍲 Estufa de leña en casa",
  "v.aqi":"índice AQI","v.cat":"categoría","v.air":"aire respirado","v.dose":"PM2.5 inhalado",
  "cat0":"Buena","cat1":"Satisfactoria","cat2":"Moderada","cat3":"Mala","cat4":"Muy mala","cat5":"Grave",
  "c.ex.traffic":"cruce con tráfico","c.ex.stubble":"campos quemando rastrojos","c.ex.factory":"fábrica y casas","c.ex.stove":"cocina con humo",
  "c.aqi":"índice AQI = {A}","c.cat":"categoría: {cat}","c.breath":"{b} m³/h durante {t} h","c.dose":"inhalado: {d} μg","c.lungs":"pulmones (modelo general)",
  "t1":"El PM2.5 es {c} μg/m³, así que el índice AQI es {A}: «{cat}».",
  "t2":"Respirar {b} m³ de aire por hora durante {t} h supone {V} m³ de aire y, con él, unos {d} μg de PM2.5.",
  "h0":"Buena: este aire está bien para todos; jugar y hacer deporte al aire libre es seguro.",
  "h1":"Satisfactoria: casi todos están bien; quienes tienen pulmones muy sensibles pueden notar una leve molestia.",
  "h2":"Moderada: personas con asma o enfermedades del corazón o del pulmón, niños pequeños y mayores pueden notar molestias al respirar; pueden reducir el ejercicio largo o intenso al aire libre.",
  "h3":"Mala: casi todos pueden notar molestias tras una exposición larga. Haz el deporte bajo techo, cierra las ventanas en las horas de más tráfico; quien tenga asma debe seguir los consejos de su médico.",
  "h4":"Muy mala: la exposición larga puede causar enfermedades respiratorias. Quédate dentro lo más posible; una mascarilla N95 bien ajustada ayuda a reducir lo que se inhala.",
  "h5":"Grave: afecta incluso a personas sanas. Evita salir, usa aire interior limpio si es posible, y quien tenga dificultad para respirar o dolor en el pecho debe ir al médico.",
  "t4.traffic":"El humo de los tubos de escape es peor en los cruces con mucho tráfico. Caminar o ir en bici por calles tranquilas, los autobuses eléctricos o de gas y apagar el motor en los semáforos lo reducen.",
  "t4.stubble":"Tras la cosecha de arroz, quemar la paja que queda en los campos lanza enormes nubes de humo sobre el norte de la India en octubre y noviembre. Las máquinas que mezclan la paja con la tierra o la convierten en forraje y combustible son opciones más limpias.",
  "t4.factory":"Los filtros y depuradores de las chimeneas atrapan partículas antes de que salgan. El viento dispersa el humo, por eso las mañanas frías y sin viento suelen ser las más contaminadas.",
  "t4.stove":"Cocinar con leña o estiércol dentro de casa puede dar algunos de los niveles de PM2.5 más altos que existen. Combustibles más limpios como el gas o la cocina eléctrica, y una chimenea o ventana abierta, protegen a la familia.",
  "q1":"En la pizarra: PM2.5 = {c} μg/m³. Halla el índice AQI y su categoría. Una persona que respira {b} m³ de aire por hora se queda {t} h: ¿cuánto PM2.5 inhala?",
  "s1a":"franja: C de {lo} a {hi} μg/m³ ↔ índice de {Ilo} a {Ihi}",
  "s1c":"dosis = {c} × {b} × {t} = {d} μg",
  "a1":"índice ≈ {A} ({cat}); se inhalan unos {d} μg de PM2.5",
  "q2":"El nivel de PM2.5 es {c} μg/m³. Usa las franjas del índice de la India para hallar el índice AQI y su categoría.",
  "a2":"índice ≈ {A} ({cat})",
  "q3":"El PM2.5 es {c} μg/m³. ¿Cuánto PM2.5 inhala un estudiante en {h} h en reposo (0,5 m³/h) y corriendo (2,5 m³/h)?",
  "s3a":"en reposo: {c} × 0.5 × {h} = {d} μg","s3b":"corriendo: {c} × 2.5 × {h} = {d} μg",
  "a3":"en reposo {d1} μg, corriendo {d2} μg: {k} veces más",
  "q4":"Una chimenea añade {S} μg/m³ de PM2.5 a una calle cuando el viento sopla a {w1} m/s. Con más viento el humo se reparte en más aire. ¿Cuánto añade con un viento de {w2} m/s?",
  "s4a":"más viento reparte el mismo humo en más aire: C × viento se mantiene",
  "a4":"unos {C} μg/m³",
  "und.aqi":"índice {A} → PM2.5 ≈ {c} μg/m³","und.exer":"haciendo ejercicio → respira 2,5 m³/h","und.rest":"en reposo → respira 0,5 m³/h"
 },
 hi:{
  "sw.traffic":"एक व्यस्त ट्रैफ़िक चौराहे पर हवा के हर m³ में {c} μg PM2.5 है (μg: एक ग्राम का दस लाखवाँ भाग; m³: हर ओर 1 m का हवा का डिब्बा)। आप वहाँ {t} h रहते हैं।","sw.stubble":"पराली जलाने के मौसम में हवा के हर m³ में {c} μg PM2.5 है (μg: एक ग्राम का दस लाखवाँ भाग; m³: हर ओर 1 m का हवा का डिब्बा)। आप वहाँ {t} h रहते हैं।","sw.factory":"कारखाने की चिमनी के पास हवा के हर m³ में {c} μg PM2.5 है (μg: एक ग्राम का दस लाखवाँ भाग; m³: हर ओर 1 m का हवा का डिब्बा)। आप वहाँ {t} h रहते हैं।","sw.stove":"लकड़ी के चूल्हे वाली रसोई में हवा के हर m³ में {c} μg PM2.5 है (μg: एक ग्राम का दस लाखवाँ भाग; m³: हर ओर 1 m का हवा का डिब्बा)। आप वहाँ {t} h रहते हैं।","sw.idea":"<b>PM2.5</b> धुएँ के इतने छोटे कण हैं कि फेफड़ों में गहरे तक पहुँच जाते हैं। <b>वायु गुणवत्ता सूचकांक</b> (AQI) इनके स्तर को 0 से 500 तक की एक संख्या और एक रंग में बदलता है: जितना ऊँचा, उतना बुरा।","sw.band":"{c}, {c0} और {c1} μg/m³ के बीच है, इसलिए AQI {a0} और {a1} के बीच है: AQI = <b>{A}</b>, \"{cat}\"।","sw.top":"{c} μg/m³ पैमाने के शीर्ष 380 से ऊपर है, इसलिए AQI अपने अधिकतम पर अटका है: <b>500</b>, \"{cat}\"।","sw.breathe":"आप हर घंटे {br} m³ हवा साँस में लेते हैं × {t} h = {V} m³। साँस में गया PM2.5 = {c} × {V} = <b>{d} μg</b>।","sw.h0":"इतनी साफ़ हवा सबके लिए ठीक है।","sw.h1":"ज़्यादातर लोग ठीक रहते हैं; बहुत संवेदनशील फेफड़ों को थोड़ा असर लग सकता है।","sw.h2":"दमा वाले लोग, छोटे बच्चे और बुज़ुर्ग बाहर लंबी, कड़ी कसरत कम करें।","sw.h3":"खेल घर के अंदर कीजिए; दमा वाले लोग अपने डॉक्टर की सलाह मानें।","sw.h4":"जितना हो सके घर के अंदर रहिए; बाहर ठीक से फ़िट N95 मास्क मदद करता है। साँस लेने में कठिनाई हो तो डॉक्टर को दिखाइए।","sw.h5":"खिड़कियाँ बंद करके घर के अंदर रहिए; साँस की तकलीफ़ वाले किसी भी व्यक्ति को डॉक्टर को दिखाना चाहिए।","sw.try":"करके देखिए: PM2.5 का स्लाइडर घटाइए और AQI सूचक को ज़्यादा हरी पट्टी की ओर जाते देखिए।",
  "name":"वायु प्रदूषण और वायु गुणवत्ता सूचकांक","short":"PM2.5 से एक्यूआई",
  "fsub":"I = एक्यूआई; C = PM2.5 (बहुत छोटे कण, हर m³ हवा में μg); C_lo…C_hi और I_lo…I_hi उसकी श्रेणी की सीमाएँ हैं। भारत का एक्यूआई (सीपीसीबी) दिखाया गया है; अमेरिका का सूचकांक अलग सीमाएँ लेता है। साँस में गई मात्रा = C × साँस की दर × समय।",
  "idea":"वाहनों, पराली जलाने, कारखानों और लकड़ी के चूल्हों का धुआँ हवा में PM2.5 भर देता है: इतने छोटे कण (2.5 माइक्रोमीटर से छोटे) कि फेफड़ों में गहरे तक पहुँचते हैं। वायु गुणवत्ता सूचकांक PM2.5 के स्तर को 0 से 500 तक की एक संख्या और रंग में बदलता है, ताकि लोग जानें कि कब सावधानी रखनी है।",
  "p.c":"PM2.5 का स्तर","p.t":"इस हवा में बिताया समय","p.b":"साँस की दर",
  "ex.traffic":"🚦 भीड़ वाला चौराहा","ex.stubble":"🔥 पराली जलाने का मौसम","ex.factory":"🏭 कारखाने की चिमनी","ex.stove":"🍲 घर के अंदर लकड़ी का चूल्हा",
  "v.aqi":"एक्यूआई","v.cat":"श्रेणी","v.air":"साँस में ली गई हवा","v.dose":"साँस में गया PM2.5",
  "cat0":"अच्छा","cat1":"संतोषजनक","cat2":"मध्यम","cat3":"ख़राब","cat4":"बहुत ख़राब","cat5":"गंभीर",
  "c.ex.traffic":"चौराहे पर यातायात","c.ex.stubble":"खेतों में जलती पराली","c.ex.factory":"कारखाना और घर","c.ex.stove":"धुएँ भरी रसोई",
  "c.aqi":"एक्यूआई = {A}","c.cat":"श्रेणी: {cat}","c.breath":"{b} m³/घंटा, {t} घंटे","c.dose":"साँस में: {d} μg","c.lungs":"फेफड़े (सामान्य मॉडल)",
  "t1":"PM2.5 {c} μg/m³ है, इसलिए एक्यूआई {A} है: \"{cat}\"।",
  "t2":"प्रति घंटे {b} m³ हवा से {t} घंटे साँस लेने पर {V} m³ हवा अंदर जाती है, और उसके साथ लगभग {d} μg PM2.5।",
  "h0":"अच्छा: ऐसी हवा सबके लिए ठीक है, बाहर खेलना और व्यायाम सुरक्षित है।",
  "h1":"संतोषजनक: ज़्यादातर लोग ठीक रहते हैं; बहुत संवेदनशील फेफड़ों वाले लोगों को थोड़ी असुविधा हो सकती है।",
  "h2":"मध्यम: दमा या हृदय या फेफड़ों के रोग वाले लोग, छोटे बच्चे और बुज़ुर्ग साँस में असुविधा महसूस कर सकते हैं; वे बाहर लंबा या भारी व्यायाम कम करें।",
  "h3":"ख़राब: लंबे समय तक रहने पर ज़्यादातर लोगों को असुविधा हो सकती है। खेल घर के अंदर करें, भीड़ के समय खिड़कियाँ बंद रखें, और दमा वाले लोग अपने डॉक्टर की सलाह मानें।",
  "h4":"बहुत ख़राब: लंबे समय तक रहने से साँस की बीमारी हो सकती है। जितना हो सके घर के अंदर रहें; बाहर अच्छी तरह फिट N95 मास्क साँस में जाने वाले कणों को कम करता है।",
  "h5":"गंभीर: स्वस्थ लोग भी प्रभावित होते हैं। बाहर जाने से बचें, हो सके तो घर में साफ़ हवा रखें, और साँस की तकलीफ़ या सीने में दर्द हो तो डॉक्टर को दिखाएँ।",
  "t4.traffic":"भीड़ वाले चौराहों पर वाहनों का धुआँ सबसे ज़्यादा होता है। शांत गलियों से पैदल या साइकिल से जाना, सीएनजी और बिजली की बसें, और लाल बत्ती पर इंजन बंद करना इसे घटाते हैं।",
  "t4.stubble":"धान की कटाई के बाद खेतों में बची पराली जलाने से अक्टूबर-नवंबर में उत्तर भारत पर धुएँ के बड़े बादल छा जाते हैं। पराली को मिट्टी में मिलाने या चारा और ईंधन बनाने वाली मशीनें साफ़ विकल्प हैं।",
  "t4.factory":"चिमनियों में लगे फ़िल्टर और स्क्रबर कणों को बाहर निकलने से पहले पकड़ लेते हैं। हवा धुएँ को फैला देती है, इसलिए शांत, ठंडी सुबहें अक्सर सबसे प्रदूषित होती हैं।",
  "t4.stove":"घर के अंदर लकड़ी या उपलों पर खाना पकाने से PM2.5 का स्तर बहुत ऊँचा हो सकता है। एलपीजी या बिजली जैसे साफ़ ईंधन, और चिमनी या खुली खिड़की परिवार की रक्षा करते हैं।",
  "q1":"बोर्ड पर: PM2.5 = {c} μg/m³। एक्यूआई और उसकी श्रेणी ज्ञात करो। प्रति घंटे {b} m³ हवा में साँस लेने वाला व्यक्ति {t} घंटे रहता है: वह कितना PM2.5 साँस में लेता है?",
  "s1a":"श्रेणी: C {lo} से {hi} μg/m³ ↔ एक्यूआई {Ilo} से {Ihi}",
  "s1c":"मात्रा = {c} × {b} × {t} = {d} μg",
  "a1":"एक्यूआई ≈ {A} ({cat}); लगभग {d} μg PM2.5 साँस में",
  "q2":"PM2.5 का स्तर {c} μg/m³ है। भारत के एक्यूआई की श्रेणियों से एक्यूआई और उसकी श्रेणी ज्ञात करो।",
  "a2":"एक्यूआई ≈ {A} ({cat})",
  "q3":"PM2.5 {c} μg/m³ है। {h} घंटे में एक विद्यार्थी आराम करते समय (0.5 m³/घंटा) और दौड़ते समय (2.5 m³/घंटा) कितना PM2.5 साँस में लेता है?",
  "s3a":"आराम में: {c} × 0.5 × {h} = {d} μg","s3b":"दौड़ते हुए: {c} × 2.5 × {h} = {d} μg",
  "a3":"आराम में {d1} μg, दौड़ते हुए {d2} μg: {k} गुना अधिक",
  "q4":"हवा {w1} m/s से चलने पर एक चिमनी सड़क पर {S} μg/m³ PM2.5 जोड़ती है। तेज़ हवा धुएँ को ज़्यादा हवा में फैला देती है। हवा {w2} m/s हो तो कितना जोड़ेगी?",
  "s4a":"तेज़ हवा उतने ही धुएँ को ज़्यादा हवा में फैलाती है: C × हवा की चाल वही रहती है",
  "a4":"लगभग {C} μg/m³",
  "und.aqi":"एक्यूआई {A} → PM2.5 ≈ {c} μg/m³","und.exer":"व्यायाम → साँस 2.5 m³/घंटा","und.rest":"आराम → साँस 0.5 m³/घंटा"
 },
 te:{
  "sw.traffic":"రద్దీగా ఉన్న ట్రాఫిక్ కూడలి వద్ద, గాలిలో ప్రతి m³ లో PM2.5 పరిమాణం {c} μg (μg: ఒక గ్రాములో పది లక్షల వంతు; m³: ప్రతి వైపు 1 m ఉన్న గాలి పెట్టె). మీరు అక్కడ ఉండే కాలం {t} h.","sw.stubble":"పంట వ్యర్థాలు కాల్చే కాలంలో, గాలిలో ప్రతి m³ లో PM2.5 పరిమాణం {c} μg (μg: ఒక గ్రాములో పది లక్షల వంతు; m³: ప్రతి వైపు 1 m ఉన్న గాలి పెట్టె). మీరు అక్కడ ఉండే కాలం {t} h.","sw.factory":"కర్మాగారపు పొగగొట్టం దగ్గర, గాలిలో ప్రతి m³ లో PM2.5 పరిమాణం {c} μg (μg: ఒక గ్రాములో పది లక్షల వంతు; m³: ప్రతి వైపు 1 m ఉన్న గాలి పెట్టె). మీరు అక్కడ ఉండే కాలం {t} h.","sw.stove":"కట్టెల పొయ్యి ఉన్న వంటగదిలో, గాలిలో ప్రతి m³ లో PM2.5 పరిమాణం {c} μg (μg: ఒక గ్రాములో పది లక్షల వంతు; m³: ప్రతి వైపు 1 m ఉన్న గాలి పెట్టె). మీరు అక్కడ ఉండే కాలం {t} h.","sw.idea":"<b>PM2.5</b> అంటే ఊపిరితిత్తుల లోతుల్లోకి చేరేంత చిన్న పొగ కణాలు. <b>గాలి నాణ్యత సూచిక</b> (AQI) వాటి స్థాయిని 0 నుంచి 500 వరకు ఒక సంఖ్యగా, ఒక రంగుతో మారుస్తుంది: ఎంత ఎక్కువైతే అంత చెడ్డది.","sw.band":"{c} విలువ {c0}, {c1} μg/m³ మధ్య ఉంది, కాబట్టి AQI కూడా {a0}, {a1} మధ్య ఉంటుంది: AQI = <b>{A}</b>, \"{cat}\".","sw.top":"{c} μg/m³ స్కేలు గరిష్ఠమైన 380 కంటే ఎక్కువ, కాబట్టి AQI తన గరిష్ఠం వద్దే ఆగిపోతుంది: <b>500</b>, \"{cat}\".","sw.breathe":"మీరు గంటకు పీల్చే గాలి {br} m³ × {t} h = {V} m³. పీల్చిన PM2.5 = {c} × {V} = <b>{d} μg</b>.","sw.h0":"ఇంత శుభ్రమైన గాలి అందరికీ మంచిదే.","sw.h1":"చాలా మందికి ఇబ్బంది ఉండదు; చాలా సున్నితమైన ఊపిరితిత్తులకు కొంచెం అనిపించవచ్చు.","sw.h2":"ఉబ్బసం ఉన్నవారు, చిన్న పిల్లలు, వృద్ధులు బయట ఎక్కువసేపు చేసే కఠిన వ్యాయామాన్ని తగ్గించాలి.","sw.h3":"ఆటలు లోపల ఆడండి; ఉబ్బసం ఉన్నవారు తమ డాక్టరు సలహా పాటించాలి.","sw.h4":"వీలైనంత వరకు లోపలే ఉండండి; బయట బాగా సరిపోయే N95 మాస్క్ సహాయపడుతుంది. శ్వాస కష్టంగా ఉంటే డాక్టరును కలవండి.","sw.h5":"కిటికీలు మూసి లోపలే ఉండండి; శ్వాస సమస్య ఉన్న ఎవరైనా డాక్టరును కలవాలి.","sw.try":"ప్రయత్నించండి: PM2.5 స్లైడర్‌ను తగ్గించి, AQI ముల్లు ఆకుపచ్చ పట్టీ వైపు కదలడం చూడండి.",
  "name":"వాయు కాలుష్యం, గాలి నాణ్యత సూచిక","short":"PM2.5 నుండి ఏక్యూఐ",
  "fsub":"I = ఏక్యూఐ; C = PM2.5 (అతి చిన్న కణాలు, ప్రతి m³ గాలిలో μg); C_lo…C_hi, I_lo…I_hi దాని శ్రేణి హద్దులు. భారత ఏక్యూఐ (సీపీసీబీ) చూపించాం; అమెరికా సూచిక వేరే హద్దులు వాడుతుంది. పీల్చిన మోతాదు = C × శ్వాస రేటు × కాలం.",
  "idea":"వాహనాలు, పంట వ్యర్థాల దహనం, కర్మాగారాలు, కట్టెల పొయ్యిల పొగ గాలిని PM2.5 తో నింపుతుంది: ఇవి ఎంత చిన్న కణాలంటే (2.5 మైక్రోమీటర్ల కంటే చిన్నవి) ఊపిరితిత్తుల లోతుల్లోకి చేరతాయి. గాలి నాణ్యత సూచిక PM2.5 స్థాయిని 0 నుండి 500 వరకు ఒక సంఖ్య, ఒక రంగుగా మారుస్తుంది, ఎప్పుడు జాగ్రత్త పడాలో తెలుస్తుంది.",
  "p.c":"PM2.5 స్థాయి","p.t":"ఈ గాలిలో గడిపిన కాలం","p.b":"శ్వాస రేటు",
  "ex.traffic":"🚦 రద్దీ ట్రాఫిక్ కూడలి","ex.stubble":"🔥 పంట వ్యర్థాల దహన కాలం","ex.factory":"🏭 కర్మాగార పొగగొట్టం","ex.stove":"🍲 ఇంటి లోపల కట్టెల పొయ్యి",
  "v.aqi":"ఏక్యూఐ","v.cat":"శ్రేణి","v.air":"పీల్చిన గాలి","v.dose":"పీల్చిన PM2.5",
  "cat0":"మంచిది","cat1":"సంతృప్తికరం","cat2":"మధ్యస్థం","cat3":"పేలవం","cat4":"చాలా పేలవం","cat5":"తీవ్రం",
  "c.ex.traffic":"కూడలిలో ట్రాఫిక్","c.ex.stubble":"పొలాల్లో వ్యర్థాల దహనం","c.ex.factory":"కర్మాగారం, ఇళ్ళు","c.ex.stove":"పొగ నిండిన వంటిల్లు",
  "c.aqi":"ఏక్యూఐ = {A}","c.cat":"శ్రేణి: {cat}","c.breath":"{b} m³/గంట, {t} గంటలు","c.dose":"పీల్చింది: {d} μg","c.lungs":"ఊపిరితిత్తులు (సాధారణ నమూనా)",
  "t1":"PM2.5 {c} μg/m³, కాబట్టి ఏక్యూఐ {A}: \"{cat}\".",
  "t2":"గంటకు {b} m³ గాలి చొప్పున {t} గంటలు శ్వాసిస్తే {V} m³ గాలి లోపలికి వెళ్తుంది, దానితో సుమారు {d} μg PM2.5.",
  "h0":"మంచిది: ఇలాంటి గాలి అందరికీ మంచిదే, బయట ఆడటం, వ్యాయామం సురక్షితం.",
  "h1":"సంతృప్తికరం: చాలామందికి ఇబ్బంది ఉండదు; చాలా సున్నితమైన ఊపిరితిత్తులు ఉన్నవారికి కొద్దిగా అసౌకర్యం ఉండవచ్చు.",
  "h2":"మధ్యస్థం: ఉబ్బసం, గుండె లేదా ఊపిరితిత్తుల వ్యాధులు ఉన్నవారు, చిన్నపిల్లలు, వృద్ధులకు శ్వాసలో అసౌకర్యం కలగవచ్చు; వారు బయట ఎక్కువసేపు లేదా కఠిన వ్యాయామం తగ్గించవచ్చు.",
  "h3":"పేలవం: ఎక్కువసేపు ఉంటే చాలామందికి అసౌకర్యం కలగవచ్చు. ఆటలను ఇంటి లోపలికి మార్చండి, రద్దీ వేళల్లో కిటికీలు మూసి ఉంచండి; ఉబ్బసం ఉన్నవారు వైద్యుడి సలహా పాటించాలి.",
  "h4":"చాలా పేలవం: ఎక్కువసేపు ఉంటే శ్వాస వ్యాధులు రావచ్చు. వీలైనంత వరకు ఇంట్లోనే ఉండండి; బయట సరిగ్గా అమరే N95 మాస్క్ పీల్చే కణాలను తగ్గిస్తుంది.",
  "h5":"తీవ్రం: ఆరోగ్యవంతులపైనా ప్రభావం ఉంటుంది. బయటికి వెళ్లకండి, వీలైతే ఇంట్లో శుభ్రమైన గాలి ఉంచండి; శ్వాస ఇబ్బంది లేదా ఛాతీ నొప్పి ఉంటే వైద్యుడిని కలవండి.",
  "t4.traffic":"రద్దీ కూడళ్ల వద్ద వాహనాల పొగ ఎక్కువ. ప్రశాంత వీధుల్లో నడవడం లేదా సైకిల్, సీఎన్‌జీ, విద్యుత్ బస్సులు, ఎర్ర లైటు వద్ద ఇంజిన్ ఆపడం దీన్ని తగ్గిస్తాయి.",
  "t4.stubble":"వరి కోత తర్వాత పొలాల్లో మిగిలిన గడ్డిని కాల్చడం వల్ల అక్టోబర్, నవంబర్‌లో ఉత్తర భారతంపై పెద్ద పొగ మేఘాలు కమ్ముకుంటాయి. గడ్డిని మట్టిలో కలిపే లేదా పశుగ్రాసం, ఇంధనంగా మార్చే యంత్రాలు శుభ్రమైన మార్గాలు.",
  "t4.factory":"పొగగొట్టాల్లోని ఫిల్టర్లు, స్క్రబ్బర్లు కణాలను బయటికి రాకముందే పట్టుకుంటాయి. గాలి పొగను చెదరగొడుతుంది, అందుకే గాలి లేని చల్లని ఉదయాలు తరచుగా ఎక్కువ కాలుష్యంగా ఉంటాయి.",
  "t4.stove":"ఇంటి లోపల కట్టెలు లేదా పిడకలతో వంట చేస్తే PM2.5 చాలా ఎక్కువగా ఉండవచ్చు. ఎల్పీజీ లేదా విద్యుత్ వంట వంటి శుభ్రమైన ఇంధనాలు, పొగగొట్టం లేదా తెరిచిన కిటికీ కుటుంబాన్ని కాపాడతాయి.",
  "q1":"బోర్డుపై: PM2.5 = {c} μg/m³. ఏక్యూఐ, దాని శ్రేణి కనుగొనండి. గంటకు {b} m³ గాలి పీల్చే వ్యక్తి {t} గంటలు ఉంటే ఎంత PM2.5 పీలుస్తారు?",
  "s1a":"శ్రేణి: C {lo} నుండి {hi} μg/m³ ↔ ఏక్యూఐ {Ilo} నుండి {Ihi}",
  "s1c":"మోతాదు = {c} × {b} × {t} = {d} μg",
  "a1":"ఏక్యూఐ ≈ {A} ({cat}); సుమారు {d} μg PM2.5 పీల్చారు",
  "q2":"PM2.5 స్థాయి {c} μg/m³. భారత ఏక్యూఐ శ్రేణులతో ఏక్యూఐ, దాని శ్రేణి కనుగొనండి.",
  "a2":"ఏక్యూఐ ≈ {A} ({cat})",
  "q3":"PM2.5 {c} μg/m³. {h} గంటల్లో ఒక విద్యార్థి విశ్రాంతిలో (0.5 m³/గంట), పరుగెత్తుతూ (2.5 m³/గంట) ఎంత PM2.5 పీలుస్తాడు?",
  "s3a":"విశ్రాంతిలో: {c} × 0.5 × {h} = {d} μg","s3b":"పరుగెత్తుతూ: {c} × 2.5 × {h} = {d} μg",
  "a3":"విశ్రాంతిలో {d1} μg, పరుగులో {d2} μg: {k} రెట్లు ఎక్కువ",
  "q4":"గాలి {w1} m/s వేగంతో వీస్తున్నప్పుడు ఒక పొగగొట్టం వీధికి {S} μg/m³ PM2.5 కలుపుతుంది. వేగమైన గాలి పొగను ఎక్కువ గాలిలో చెదరగొడుతుంది. గాలి {w2} m/s అయితే ఎంత కలుపుతుంది?",
  "s4a":"వేగమైన గాలి అదే పొగను ఎక్కువ గాలిలో పంచుతుంది: C × గాలి వేగం మారదు",
  "a4":"సుమారు {C} μg/m³",
  "und.aqi":"ఏక్యూఐ {A} → PM2.5 ≈ {c} μg/m³","und.exer":"వ్యాయామం → శ్వాస 2.5 m³/గంట","und.rest":"విశ్రాంతి → శ్వాస 0.5 m³/గంట"
 },
 ta:{
  "sw.traffic":"நெரிசலான போக்குவரத்துச் சந்திப்பில், காற்றின் ஒவ்வொரு m³ இலும் PM2.5 அளவு {c} μg (μg: ஒரு கிராமின் பத்து லட்சத்தில் ஒரு பங்கு; m³: ஒவ்வொரு பக்கமும் 1 m உள்ள காற்றுப் பெட்டி). நீங்கள் அங்கே இருக்கும் நேரம் {t} h.","sw.stubble":"பயிர்க் கழிவு எரிக்கும் பருவத்தில், காற்றின் ஒவ்வொரு m³ இலும் PM2.5 அளவு {c} μg (μg: ஒரு கிராமின் பத்து லட்சத்தில் ஒரு பங்கு; m³: ஒவ்வொரு பக்கமும் 1 m உள்ள காற்றுப் பெட்டி). நீங்கள் அங்கே இருக்கும் நேரம் {t} h.","sw.factory":"தொழிற்சாலைப் புகைபோக்கியின் அருகில், காற்றின் ஒவ்வொரு m³ இலும் PM2.5 அளவு {c} μg (μg: ஒரு கிராமின் பத்து லட்சத்தில் ஒரு பங்கு; m³: ஒவ்வொரு பக்கமும் 1 m உள்ள காற்றுப் பெட்டி). நீங்கள் அங்கே இருக்கும் நேரம் {t} h.","sw.stove":"விறகு அடுப்பு உள்ள சமையலறையில், காற்றின் ஒவ்வொரு m³ இலும் PM2.5 அளவு {c} μg (μg: ஒரு கிராமின் பத்து லட்சத்தில் ஒரு பங்கு; m³: ஒவ்வொரு பக்கமும் 1 m உள்ள காற்றுப் பெட்டி). நீங்கள் அங்கே இருக்கும் நேரம் {t} h.","sw.idea":"<b>PM2.5</b> என்பவை நுரையீரலின் ஆழம் வரை செல்லும் அளவுக்கு மிகச் சிறிய புகைத் துகள்கள். <b>காற்றுத் தரக் குறியீடு</b> (AQI) அவற்றின் அளவை 0 முதல் 500 வரை ஓர் எண்ணாக, ஒரு நிறத்துடன் மாற்றுகிறது: அதிகமானால் மோசம்.","sw.band":"{c} மதிப்பு {c0}, {c1} μg/m³ இடையே உள்ளது, எனவே AQI யும் {a0}, {a1} இடையே: AQI = <b>{A}</b>, \"{cat}\".","sw.top":"{c} μg/m³ அளவுகோலின் உச்சமான 380 ஐ விட அதிகம், எனவே AQI அதன் அதிகபட்சத்திலேயே நிற்கிறது: <b>500</b>, \"{cat}\".","sw.breathe":"நீங்கள் மணிக்குச் சுவாசிக்கும் காற்று {br} m³ × {t} h = {V} m³. உள்ளிழுத்த PM2.5 = {c} × {V} = <b>{d} μg</b>.","sw.h0":"இவ்வளவு சுத்தமான காற்று எல்லோருக்கும் நல்லது.","sw.h1":"பெரும்பாலானோருக்குப் பிரச்சினை இல்லை; மிக உணர்திறன் உள்ள நுரையீரலுக்குச் சற்று உணரலாம்.","sw.h2":"ஆஸ்துமா உள்ளவர்கள், சிறு குழந்தைகள், முதியவர்கள் வெளியே நீண்ட, கடின உடற்பயிற்சியைக் குறைக்க வேண்டும்.","sw.h3":"விளையாட்டை உள்ளே நடத்துங்கள்; ஆஸ்துமா உள்ளவர்கள் தங்கள் மருத்துவரின் அறிவுரையைப் பின்பற்ற வேண்டும்.","sw.h4":"முடிந்தவரை உள்ளேயே இருங்கள்; வெளியே நன்றாகப் பொருந்தும் N95 முகக்கவசம் உதவும். மூச்சு விடக் கடினமாக இருந்தால் மருத்துவரைப் பாருங்கள்.","sw.h5":"சன்னல்களை மூடி உள்ளேயே இருங்கள்; மூச்சுத் திணறல் உள்ள எவரும் மருத்துவரைப் பார்க்க வேண்டும்.","sw.try":"முயன்று பாருங்கள்: PM2.5 நகர்த்தியைக் குறைத்து, AQI முள் பசுமையான பட்டைக்கு நகர்வதைப் பாருங்கள்.",
  "name":"காற்று மாசு மற்றும் காற்றுத் தரக் குறியீடு","short":"PM2.5 இலிருந்து ஏக்யூஐ",
  "fsub":"I = ஏக்யூஐ; C = PM2.5 (மிகச் சிறிய துகள்கள், ஒவ்வொரு m³ காற்றிலும் μg); C_lo…C_hi, I_lo…I_hi அதன் பிரிவின் எல்லைகள். இந்தியாவின் ஏக்யூஐ (சிபிசிபி) காட்டப்பட்டுள்ளது; அமெரிக்கக் குறியீடு வேறு எல்லைகளைப் பயன்படுத்துகிறது. உள்ளிழுத்த அளவு = C × சுவாச வீதம் × நேரம்.",
  "idea":"வாகனங்கள், பயிர்க் கழிவு எரிப்பு, தொழிற்சாலைகள், விறகு அடுப்புகளின் புகை காற்றை PM2.5 ஆல் நிரப்புகிறது: இவை மிகச் சிறிய துகள்கள் (2.5 மைக்ரோமீட்டருக்குக் கீழ்), நுரையீரலின் ஆழம் வரை செல்கின்றன. காற்றுத் தரக் குறியீடு PM2.5 அளவை 0 முதல் 500 வரையிலான ஒரு எண்ணாகவும் நிறமாகவும் மாற்றுகிறது, எப்போது கவனமாக இருக்க வேண்டும் என்று தெரிகிறது.",
  "p.c":"PM2.5 அளவு","p.t":"இந்தக் காற்றில் இருந்த நேரம்","p.b":"சுவாச வீதம்",
  "ex.traffic":"🚦 நெரிசலான போக்குவரத்து சந்திப்பு","ex.stubble":"🔥 பயிர்க் கழிவு எரிப்புக் காலம்","ex.factory":"🏭 தொழிற்சாலை புகைபோக்கி","ex.stove":"🍲 வீட்டுக்குள் விறகு அடுப்பு",
  "v.aqi":"ஏக்யூஐ","v.cat":"வகை","v.air":"சுவாசித்த காற்று","v.dose":"உள்ளிழுத்த PM2.5",
  "cat0":"நல்லது","cat1":"திருப்திகரம்","cat2":"மிதமானது","cat3":"மோசம்","cat4":"மிக மோசம்","cat5":"கடுமையானது",
  "c.ex.traffic":"சந்திப்பில் போக்குவரத்து","c.ex.stubble":"வயலில் கழிவு எரிப்பு","c.ex.factory":"தொழிற்சாலையும் வீடுகளும்","c.ex.stove":"புகை நிறைந்த சமையலறை",
  "c.aqi":"ஏக்யூஐ = {A}","c.cat":"வகை: {cat}","c.breath":"{b} m³/மணி, {t} மணி","c.dose":"உள்ளிழுத்தது: {d} μg","c.lungs":"நுரையீரல் (பொது மாதிரி)",
  "t1":"PM2.5 {c} μg/m³, எனவே ஏக்யூஐ {A}: \"{cat}\".",
  "t2":"மணிக்கு {b} m³ காற்று வீதம் {t} மணி நேரம் சுவாசித்தால் {V} m³ காற்று உள்ளே செல்கிறது, அதனுடன் சுமார் {d} μg PM2.5.",
  "h0":"நல்லது: இந்தக் காற்று அனைவருக்கும் நல்லது; வெளியே விளையாடுவதும் உடற்பயிற்சியும் பாதுகாப்பானவை.",
  "h1":"திருப்திகரம்: பெரும்பாலோர் நலமாக இருப்பர்; மிக உணர்திறன் கொண்ட நுரையீரல் உள்ளவர்களுக்குச் சிறிது அசௌகரியம் இருக்கலாம்.",
  "h2":"மிதமானது: ஆஸ்துமா, இதய அல்லது நுரையீரல் நோய் உள்ளவர்கள், சிறு குழந்தைகள், முதியவர்கள் சுவாசத்தில் அசௌகரியம் உணரலாம்; அவர்கள் வெளியே நீண்ட அல்லது கடின உடற்பயிற்சியைக் குறைக்கலாம்.",
  "h3":"மோசம்: நீண்ட நேரம் இருந்தால் பெரும்பாலோருக்கு அசௌகரியம் ஏற்படலாம். விளையாட்டை உள்ளே நடத்துங்கள், நெரிசல் நேரங்களில் சன்னல்களை மூடுங்கள்; ஆஸ்துமா உள்ளவர்கள் மருத்துவரின் ஆலோசனையைப் பின்பற்ற வேண்டும்.",
  "h4":"மிக மோசம்: நீண்ட நேரம் இருந்தால் சுவாச நோய்கள் வரலாம். முடிந்தவரை வீட்டுக்குள் இருங்கள்; வெளியே சரியாகப் பொருந்தும் N95 முகக்கவசம் உள்ளிழுப்பதைக் குறைக்கிறது.",
  "h5":"கடுமையானது: ஆரோக்கியமானவர்களும் பாதிக்கப்படுவர். வெளியே செல்வதைத் தவிருங்கள், முடிந்தால் வீட்டில் சுத்தமான காற்றை வைத்திருங்கள்; மூச்சுத் திணறல் அல்லது நெஞ்சு வலி இருந்தால் மருத்துவரைப் பாருங்கள்.",
  "t4.traffic":"நெரிசலான சந்திப்புகளில் வாகனப் புகை அதிகம். அமைதியான தெருக்களில் நடப்பது அல்லது சைக்கிள், சிஎன்ஜி, மின்சாரப் பேருந்துகள், சிவப்பு விளக்கில் இயந்திரத்தை நிறுத்துவது இதைக் குறைக்கின்றன.",
  "t4.stubble":"நெல் அறுவடைக்குப் பின் வயலில் மீந்த வைக்கோலை எரிப்பதால் அக்டோபர், நவம்பரில் வட இந்தியாவின் மேல் பெரிய புகை மேகங்கள் சூழ்கின்றன. வைக்கோலை மண்ணில் கலக்கும் அல்லது தீவனம், எரிபொருளாக மாற்றும் இயந்திரங்கள் சுத்தமான வழிகள்.",
  "t4.factory":"புகைபோக்கிகளில் உள்ள வடிகட்டிகள், ஸ்க்ரப்பர்கள் துகள்களை வெளியேறும் முன் பிடிக்கின்றன. காற்று புகையைப் பரப்புகிறது, எனவே காற்றில்லாத குளிர்ந்த காலைகள் பெரும்பாலும் அதிக மாசுடன் இருக்கும்.",
  "t4.stove":"வீட்டுக்குள் விறகு அல்லது வறட்டியில் சமைத்தால் PM2.5 மிக அதிகமாக இருக்கலாம். எல்பிஜி அல்லது மின்சார சமையல் போன்ற சுத்தமான எரிபொருள்களும், புகைபோக்கி அல்லது திறந்த சன்னலும் குடும்பத்தைக் காக்கின்றன.",
  "q1":"பலகையில்: PM2.5 = {c} μg/m³. ஏக்யூஐ, அதன் வகையைக் காண்க. மணிக்கு {b} m³ காற்று சுவாசிக்கும் ஒருவர் {t} மணி நேரம் இருந்தால் எவ்வளவு PM2.5 உள்ளிழுப்பார்?",
  "s1a":"பிரிவு: C {lo} முதல் {hi} μg/m³ ↔ ஏக்யூஐ {Ilo} முதல் {Ihi}",
  "s1c":"அளவு = {c} × {b} × {t} = {d} μg",
  "a1":"ஏக்யூஐ ≈ {A} ({cat}); சுமார் {d} μg PM2.5 உள்ளிழுக்கப்பட்டது",
  "q2":"PM2.5 அளவு {c} μg/m³. இந்திய ஏக்யூஐ பிரிவுகளைக் கொண்டு ஏக்யூஐ, அதன் வகையைக் காண்க.",
  "a2":"ஏக்யூஐ ≈ {A} ({cat})",
  "q3":"PM2.5 {c} μg/m³. {h} மணி நேரத்தில் ஒரு மாணவர் ஓய்வில் (0.5 m³/மணி), ஓடும்போது (2.5 m³/மணி) எவ்வளவு PM2.5 உள்ளிழுக்கிறார்?",
  "s3a":"ஓய்வில்: {c} × 0.5 × {h} = {d} μg","s3b":"ஓடும்போது: {c} × 2.5 × {h} = {d} μg",
  "a3":"ஓய்வில் {d1} μg, ஓடும்போது {d2} μg: {k} மடங்கு அதிகம்",
  "q4":"காற்று {w1} m/s வேகத்தில் வீசும்போது ஒரு புகைபோக்கி தெருவுக்கு {S} μg/m³ PM2.5 சேர்க்கிறது. வேகமான காற்று புகையை அதிகக் காற்றில் பரப்புகிறது. காற்று {w2} m/s ஆனால் எவ்வளவு சேர்க்கும்?",
  "s4a":"வேகமான காற்று அதே புகையை அதிகக் காற்றில் பரப்புகிறது: C × காற்றின் வேகம் மாறாது",
  "a4":"சுமார் {C} μg/m³",
  "und.aqi":"ஏக்யூஐ {A} → PM2.5 ≈ {c} μg/m³","und.exer":"உடற்பயிற்சி → சுவாசம் 2.5 m³/மணி","und.rest":"ஓய்வு → சுவாசம் 0.5 m³/மணி"
 },
 kn:{
  "sw.traffic":"ದಟ್ಟಣೆಯ ಸಂಚಾರ ವೃತ್ತದಲ್ಲಿ, ಗಾಳಿಯ ಪ್ರತಿ m³ ನಲ್ಲಿ PM2.5 ಪ್ರಮಾಣ {c} μg (μg: ಒಂದು ಗ್ರಾಂನ ಹತ್ತು ಲಕ್ಷದ ಒಂದು ಭಾಗ; m³: ಪ್ರತಿ ಬದಿ 1 m ಇರುವ ಗಾಳಿಯ ಪೆಟ್ಟಿಗೆ). ನೀವು ಅಲ್ಲಿ ಇರುವ ಸಮಯ {t} h.","sw.stubble":"ಕೂಳೆ ಸುಡುವ ಕಾಲದಲ್ಲಿ, ಗಾಳಿಯ ಪ್ರತಿ m³ ನಲ್ಲಿ PM2.5 ಪ್ರಮಾಣ {c} μg (μg: ಒಂದು ಗ್ರಾಂನ ಹತ್ತು ಲಕ್ಷದ ಒಂದು ಭಾಗ; m³: ಪ್ರತಿ ಬದಿ 1 m ಇರುವ ಗಾಳಿಯ ಪೆಟ್ಟಿಗೆ). ನೀವು ಅಲ್ಲಿ ಇರುವ ಸಮಯ {t} h.","sw.factory":"ಕಾರ್ಖಾನೆಯ ಚಿಮಣಿಯ ಬಳಿ, ಗಾಳಿಯ ಪ್ರತಿ m³ ನಲ್ಲಿ PM2.5 ಪ್ರಮಾಣ {c} μg (μg: ಒಂದು ಗ್ರಾಂನ ಹತ್ತು ಲಕ್ಷದ ಒಂದು ಭಾಗ; m³: ಪ್ರತಿ ಬದಿ 1 m ಇರುವ ಗಾಳಿಯ ಪೆಟ್ಟಿಗೆ). ನೀವು ಅಲ್ಲಿ ಇರುವ ಸಮಯ {t} h.","sw.stove":"ಕಟ್ಟಿಗೆ ಒಲೆ ಇರುವ ಅಡುಗೆಮನೆಯಲ್ಲಿ, ಗಾಳಿಯ ಪ್ರತಿ m³ ನಲ್ಲಿ PM2.5 ಪ್ರಮಾಣ {c} μg (μg: ಒಂದು ಗ್ರಾಂನ ಹತ್ತು ಲಕ್ಷದ ಒಂದು ಭಾಗ; m³: ಪ್ರತಿ ಬದಿ 1 m ಇರುವ ಗಾಳಿಯ ಪೆಟ್ಟಿಗೆ). ನೀವು ಅಲ್ಲಿ ಇರುವ ಸಮಯ {t} h.","sw.idea":"<b>PM2.5</b> ಎಂದರೆ ಶ್ವಾಸಕೋಶದ ಆಳಕ್ಕೆ ತಲುಪುವಷ್ಟು ಸಣ್ಣ ಹೊಗೆ ಕಣಗಳು. <b>ವಾಯು ಗುಣಮಟ್ಟ ಸೂಚ್ಯಂಕ</b> (AQI) ಅವುಗಳ ಮಟ್ಟವನ್ನು 0 ಯಿಂದ 500 ರವರೆಗಿನ ಒಂದು ಸಂಖ್ಯೆಯಾಗಿ, ಒಂದು ಬಣ್ಣದೊಂದಿಗೆ ಬದಲಿಸುತ್ತದೆ: ಹೆಚ್ಚಾದಷ್ಟೂ ಕೆಟ್ಟದು.","sw.band":"{c} ಮೌಲ್ಯ {c0} ಮತ್ತು {c1} μg/m³ ನಡುವೆ ಇದೆ, ಆದ್ದರಿಂದ AQI ಕೂಡ {a0} ಮತ್ತು {a1} ನಡುವೆ: AQI = <b>{A}</b>, \"{cat}\".","sw.top":"{c} μg/m³ ಮಾಪಕದ ಗರಿಷ್ಠ 380 ಕ್ಕಿಂತ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ AQI ತನ್ನ ಗರಿಷ್ಠದಲ್ಲೇ ನಿಲ್ಲುತ್ತದೆ: <b>500</b>, \"{cat}\".","sw.breathe":"ನೀವು ಗಂಟೆಗೆ ಉಸಿರಾಡುವ ಗಾಳಿ {br} m³ × {t} h = {V} m³. ಉಸಿರಿನಲ್ಲಿ ಹೋದ PM2.5 = {c} × {V} = <b>{d} μg</b>.","sw.h0":"ಇಷ್ಟು ಶುದ್ಧ ಗಾಳಿ ಎಲ್ಲರಿಗೂ ಸರಿ.","sw.h1":"ಹೆಚ್ಚಿನವರಿಗೆ ತೊಂದರೆ ಇಲ್ಲ; ತುಂಬಾ ಸೂಕ್ಷ್ಮ ಶ್ವಾಸಕೋಶಗಳಿಗೆ ಸ್ವಲ್ಪ ಅನಿಸಬಹುದು.","sw.h2":"ಅಸ್ತಮಾ ಇರುವವರು, ಸಣ್ಣ ಮಕ್ಕಳು ಮತ್ತು ವೃದ್ಧರು ಹೊರಗೆ ದೀರ್ಘ, ಕಠಿಣ ವ್ಯಾಯಾಮ ಕಡಿಮೆ ಮಾಡಬೇಕು.","sw.h3":"ಆಟಗಳನ್ನು ಒಳಗೆ ಆಡಿ; ಅಸ್ತಮಾ ಇರುವವರು ತಮ್ಮ ವೈದ್ಯರ ಸಲಹೆ ಪಾಲಿಸಬೇಕು.","sw.h4":"ಸಾಧ್ಯವಾದಷ್ಟು ಒಳಗೇ ಇರಿ; ಹೊರಗೆ ಸರಿಯಾಗಿ ಹೊಂದುವ N95 ಮುಖಗವಸು ಸಹಾಯ ಮಾಡುತ್ತದೆ. ಉಸಿರಾಟ ಕಷ್ಟವಾದರೆ ವೈದ್ಯರನ್ನು ಕಾಣಿ.","sw.h5":"ಕಿಟಕಿಗಳನ್ನು ಮುಚ್ಚಿ ಒಳಗೇ ಇರಿ; ಉಸಿರಾಟದ ತೊಂದರೆ ಇರುವ ಯಾರಾದರೂ ವೈದ್ಯರನ್ನು ಕಾಣಬೇಕು.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: PM2.5 ಸ್ಲೈಡರ್ ಇಳಿಸಿ, AQI ಮುಳ್ಳು ಹೆಚ್ಚು ಹಸಿರು ಪಟ್ಟಿಗೆ ಸರಿಯುವುದನ್ನು ನೋಡಿ.",
  "name":"ವಾಯು ಮಾಲಿನ್ಯ ಮತ್ತು ವಾಯು ಗುಣಮಟ್ಟ ಸೂಚ್ಯಂಕ","short":"PM2.5 ನಿಂದ ಎಕ್ಯೂಐ",
  "fsub":"I = ಎಕ್ಯೂಐ; C = PM2.5 (ಅತಿ ಸಣ್ಣ ಕಣಗಳು, ಪ್ರತಿ m³ ಗಾಳಿಯಲ್ಲಿ μg); C_lo…C_hi ಮತ್ತು I_lo…I_hi ಅದರ ವರ್ಗದ ಮಿತಿಗಳು. ಭಾರತದ ಎಕ್ಯೂಐ (ಸಿಪಿಸಿಬಿ) ತೋರಿಸಲಾಗಿದೆ; ಅಮೆರಿಕದ ಸೂಚ್ಯಂಕ ಬೇರೆ ಮಿತಿಗಳನ್ನು ಬಳಸುತ್ತದೆ. ಉಸಿರಾಡಿದ ಪ್ರಮಾಣ = C × ಉಸಿರಾಟದ ದರ × ಸಮಯ.",
  "idea":"ವಾಹನಗಳು, ಕೂಳೆ ಸುಡುವುದು, ಕಾರ್ಖಾನೆಗಳು ಮತ್ತು ಕಟ್ಟಿಗೆ ಒಲೆಗಳ ಹೊಗೆ ಗಾಳಿಯನ್ನು PM2.5 ನಿಂದ ತುಂಬುತ್ತದೆ: ಇವು ಎಷ್ಟು ಸಣ್ಣ ಕಣಗಳೆಂದರೆ (2.5 ಮೈಕ್ರೋಮೀಟರ್‌ಗಿಂತ ಸಣ್ಣ) ಶ್ವಾಸಕೋಶದ ಆಳಕ್ಕೆ ತಲುಪುತ್ತವೆ. ವಾಯು ಗುಣಮಟ್ಟ ಸೂಚ್ಯಂಕ PM2.5 ಮಟ್ಟವನ್ನು 0 ಇಂದ 500 ರವರೆಗಿನ ಒಂದು ಸಂಖ್ಯೆ ಮತ್ತು ಬಣ್ಣವಾಗಿ ಬದಲಿಸುತ್ತದೆ, ಯಾವಾಗ ಜಾಗ್ರತೆ ವಹಿಸಬೇಕೆಂದು ತಿಳಿಯುತ್ತದೆ.",
  "p.c":"PM2.5 ಮಟ್ಟ","p.t":"ಈ ಗಾಳಿಯಲ್ಲಿ ಕಳೆದ ಸಮಯ","p.b":"ಉಸಿರಾಟದ ದರ",
  "ex.traffic":"🚦 ಜನನಿಬಿಡ ಸಂಚಾರ ವೃತ್ತ","ex.stubble":"🔥 ಕೂಳೆ ಸುಡುವ ಕಾಲ","ex.factory":"🏭 ಕಾರ್ಖಾನೆಯ ಚಿಮಣಿ","ex.stove":"🍲 ಮನೆಯೊಳಗಿನ ಕಟ್ಟಿಗೆ ಒಲೆ",
  "v.aqi":"ಎಕ್ಯೂಐ","v.cat":"ವರ್ಗ","v.air":"ಉಸಿರಾಡಿದ ಗಾಳಿ","v.dose":"ಉಸಿರಾಡಿದ PM2.5",
  "cat0":"ಉತ್ತಮ","cat1":"ತೃಪ್ತಿಕರ","cat2":"ಮಧ್ಯಮ","cat3":"ಕಳಪೆ","cat4":"ಅತಿ ಕಳಪೆ","cat5":"ತೀವ್ರ",
  "c.ex.traffic":"ವೃತ್ತದಲ್ಲಿ ಸಂಚಾರ","c.ex.stubble":"ಹೊಲದಲ್ಲಿ ಕೂಳೆ ಸುಡುವಿಕೆ","c.ex.factory":"ಕಾರ್ಖಾನೆ ಮತ್ತು ಮನೆಗಳು","c.ex.stove":"ಹೊಗೆ ತುಂಬಿದ ಅಡುಗೆಮನೆ",
  "c.aqi":"ಎಕ್ಯೂಐ = {A}","c.cat":"ವರ್ಗ: {cat}","c.breath":"{b} m³/ಗಂಟೆ, {t} ಗಂಟೆ","c.dose":"ಉಸಿರಾಡಿದ್ದು: {d} μg","c.lungs":"ಶ್ವಾಸಕೋಶ (ಸಾಮಾನ್ಯ ಮಾದರಿ)",
  "t1":"PM2.5 {c} μg/m³, ಆದ್ದರಿಂದ ಎಕ್ಯೂಐ {A}: \"{cat}\".",
  "t2":"ಗಂಟೆಗೆ {b} m³ ಗಾಳಿಯಂತೆ {t} ಗಂಟೆ ಉಸಿರಾಡಿದರೆ {V} m³ ಗಾಳಿ ಒಳಗೆ ಹೋಗುತ್ತದೆ, ಅದರೊಂದಿಗೆ ಸುಮಾರು {d} μg PM2.5.",
  "h0":"ಉತ್ತಮ: ಈ ಗಾಳಿ ಎಲ್ಲರಿಗೂ ಒಳ್ಳೆಯದು; ಹೊರಗೆ ಆಡುವುದು ಮತ್ತು ವ್ಯಾಯಾಮ ಸುರಕ್ಷಿತ.",
  "h1":"ತೃಪ್ತಿಕರ: ಹೆಚ್ಚಿನವರು ಚೆನ್ನಾಗಿರುತ್ತಾರೆ; ತುಂಬಾ ಸೂಕ್ಷ್ಮ ಶ್ವಾಸಕೋಶ ಇರುವವರಿಗೆ ಸ್ವಲ್ಪ ಅಸೌಕರ್ಯ ಆಗಬಹುದು.",
  "h2":"ಮಧ್ಯಮ: ಆಸ್ತಮಾ, ಹೃದಯ ಅಥವಾ ಶ್ವಾಸಕೋಶದ ಕಾಯಿಲೆ ಇರುವವರು, ಸಣ್ಣ ಮಕ್ಕಳು ಮತ್ತು ವೃದ್ಧರಿಗೆ ಉಸಿರಾಟದಲ್ಲಿ ಅಸೌಕರ್ಯ ಆಗಬಹುದು; ಅವರು ಹೊರಗೆ ದೀರ್ಘ ಅಥವಾ ಕಠಿಣ ವ್ಯಾಯಾಮ ಕಡಿಮೆ ಮಾಡಬಹುದು.",
  "h3":"ಕಳಪೆ: ದೀರ್ಘ ಕಾಲ ಇದ್ದರೆ ಹೆಚ್ಚಿನವರಿಗೆ ಅಸೌಕರ್ಯ ಆಗಬಹುದು. ಆಟವನ್ನು ಒಳಾಂಗಣಕ್ಕೆ ಬದಲಿಸಿ, ಜನದಟ್ಟಣೆಯ ಸಮಯದಲ್ಲಿ ಕಿಟಕಿ ಮುಚ್ಚಿ; ಆಸ್ತಮಾ ಇರುವವರು ವೈದ್ಯರ ಸಲಹೆ ಪಾಲಿಸಬೇಕು.",
  "h4":"ಅತಿ ಕಳಪೆ: ದೀರ್ಘ ಕಾಲ ಇದ್ದರೆ ಉಸಿರಾಟದ ಕಾಯಿಲೆ ಬರಬಹುದು. ಸಾಧ್ಯವಾದಷ್ಟು ಮನೆಯೊಳಗೆ ಇರಿ; ಹೊರಗೆ ಸರಿಯಾಗಿ ಹೊಂದುವ N95 ಮಾಸ್ಕ್ ಉಸಿರಾಡುವ ಕಣಗಳನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತದೆ.",
  "h5":"ತೀವ್ರ: ಆರೋಗ್ಯವಂತರ ಮೇಲೂ ಪರಿಣಾಮ. ಹೊರಗೆ ಹೋಗಬೇಡಿ, ಸಾಧ್ಯವಾದರೆ ಮನೆಯಲ್ಲಿ ಶುದ್ಧ ಗಾಳಿ ಇಡಿ; ಉಸಿರಾಟದ ತೊಂದರೆ ಅಥವಾ ಎದೆ ನೋವು ಇದ್ದರೆ ವೈದ್ಯರನ್ನು ಕಾಣಿ.",
  "t4.traffic":"ಜನನಿಬಿಡ ವೃತ್ತಗಳಲ್ಲಿ ವಾಹನದ ಹೊಗೆ ಅತಿ ಹೆಚ್ಚು. ಶಾಂತ ರಸ್ತೆಗಳಲ್ಲಿ ನಡೆಯುವುದು ಅಥವಾ ಸೈಕಲ್, ಸಿಎನ್‌ಜಿ ಮತ್ತು ವಿದ್ಯುತ್ ಬಸ್‌ಗಳು, ಕೆಂಪು ದೀಪದಲ್ಲಿ ಎಂಜಿನ್ ಆರಿಸುವುದು ಇದನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತವೆ.",
  "t4.stubble":"ಭತ್ತದ ಕೊಯ್ಲಿನ ನಂತರ ಹೊಲದಲ್ಲಿ ಉಳಿದ ಕೂಳೆಯನ್ನು ಸುಡುವುದರಿಂದ ಅಕ್ಟೋಬರ್, ನವೆಂಬರ್‌ನಲ್ಲಿ ಉತ್ತರ ಭಾರತದ ಮೇಲೆ ದೊಡ್ಡ ಹೊಗೆಯ ಮೋಡಗಳು ಕವಿಯುತ್ತವೆ. ಕೂಳೆಯನ್ನು ಮಣ್ಣಿಗೆ ಬೆರೆಸುವ ಅಥವಾ ಮೇವು, ಇಂಧನವಾಗಿ ಬದಲಿಸುವ ಯಂತ್ರಗಳು ಶುದ್ಧ ಆಯ್ಕೆಗಳು.",
  "t4.factory":"ಚಿಮಣಿಗಳ ಫಿಲ್ಟರ್ ಮತ್ತು ಸ್ಕ್ರಬ್ಬರ್‌ಗಳು ಕಣಗಳನ್ನು ಹೊರಹೋಗುವ ಮೊದಲೇ ಹಿಡಿಯುತ್ತವೆ. ಗಾಳಿ ಹೊಗೆಯನ್ನು ಹರಡುತ್ತದೆ, ಆದ್ದರಿಂದ ಗಾಳಿಯಿಲ್ಲದ ತಣ್ಣನೆಯ ಬೆಳಗುಗಳು ಹೆಚ್ಚಾಗಿ ಅತಿ ಮಲಿನವಾಗಿರುತ್ತವೆ.",
  "t4.stove":"ಮನೆಯೊಳಗೆ ಕಟ್ಟಿಗೆ ಅಥವಾ ಬೆರಣಿಯಲ್ಲಿ ಅಡುಗೆ ಮಾಡಿದರೆ PM2.5 ತುಂಬಾ ಹೆಚ್ಚಾಗಬಹುದು. ಎಲ್‌ಪಿಜಿ ಅಥವಾ ವಿದ್ಯುತ್ ಅಡುಗೆಯಂತಹ ಶುದ್ಧ ಇಂಧನಗಳು, ಚಿಮಣಿ ಅಥವಾ ತೆರೆದ ಕಿಟಕಿ ಕುಟುಂಬವನ್ನು ರಕ್ಷಿಸುತ್ತವೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: PM2.5 = {c} μg/m³. ಎಕ್ಯೂಐ ಮತ್ತು ಅದರ ವರ್ಗ ಕಂಡುಹಿಡಿಯಿರಿ. ಗಂಟೆಗೆ {b} m³ ಗಾಳಿ ಉಸಿರಾಡುವ ವ್ಯಕ್ತಿ {t} ಗಂಟೆ ಇದ್ದರೆ ಎಷ್ಟು PM2.5 ಉಸಿರಾಡುತ್ತಾರೆ?",
  "s1a":"ವರ್ಗ: C {lo} ಇಂದ {hi} μg/m³ ↔ ಎಕ್ಯೂಐ {Ilo} ಇಂದ {Ihi}",
  "s1c":"ಪ್ರಮಾಣ = {c} × {b} × {t} = {d} μg",
  "a1":"ಎಕ್ಯೂಐ ≈ {A} ({cat}); ಸುಮಾರು {d} μg PM2.5 ಉಸಿರಾಡಲಾಗಿದೆ",
  "q2":"PM2.5 ಮಟ್ಟ {c} μg/m³. ಭಾರತದ ಎಕ್ಯೂಐ ವರ್ಗಗಳಿಂದ ಎಕ್ಯೂಐ ಮತ್ತು ಅದರ ವರ್ಗ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "a2":"ಎಕ್ಯೂಐ ≈ {A} ({cat})",
  "q3":"PM2.5 {c} μg/m³. {h} ಗಂಟೆಯಲ್ಲಿ ಒಬ್ಬ ವಿದ್ಯಾರ್ಥಿ ವಿಶ್ರಾಂತಿಯಲ್ಲಿ (0.5 m³/ಗಂಟೆ) ಮತ್ತು ಓಡುವಾಗ (2.5 m³/ಗಂಟೆ) ಎಷ್ಟು PM2.5 ಉಸಿರಾಡುತ್ತಾನೆ?",
  "s3a":"ವಿಶ್ರಾಂತಿಯಲ್ಲಿ: {c} × 0.5 × {h} = {d} μg","s3b":"ಓಡುವಾಗ: {c} × 2.5 × {h} = {d} μg",
  "a3":"ವಿಶ್ರಾಂತಿಯಲ್ಲಿ {d1} μg, ಓಡುವಾಗ {d2} μg: {k} ಪಟ್ಟು ಹೆಚ್ಚು",
  "q4":"ಗಾಳಿ {w1} m/s ವೇಗದಲ್ಲಿ ಬೀಸುವಾಗ ಒಂದು ಚಿಮಣಿ ರಸ್ತೆಗೆ {S} μg/m³ PM2.5 ಸೇರಿಸುತ್ತದೆ. ವೇಗದ ಗಾಳಿ ಹೊಗೆಯನ್ನು ಹೆಚ್ಚು ಗಾಳಿಯಲ್ಲಿ ಹರಡುತ್ತದೆ. ಗಾಳಿ {w2} m/s ಆದರೆ ಎಷ್ಟು ಸೇರಿಸುತ್ತದೆ?",
  "s4a":"ವೇಗದ ಗಾಳಿ ಅದೇ ಹೊಗೆಯನ್ನು ಹೆಚ್ಚು ಗಾಳಿಯಲ್ಲಿ ಹರಡುತ್ತದೆ: C × ಗಾಳಿಯ ವೇಗ ಬದಲಾಗುವುದಿಲ್ಲ",
  "a4":"ಸುಮಾರು {C} μg/m³",
  "und.aqi":"ಎಕ್ಯೂಐ {A} → PM2.5 ≈ {c} μg/m³","und.exer":"ವ್ಯಾಯಾಮ → ಉಸಿರಾಟ 2.5 m³/ಗಂಟೆ","und.rest":"ವಿಶ್ರಾಂತಿ → ಉಸಿರಾಟ 0.5 m³/ಗಂಟೆ"
 }
},
kw:{
  en:{law:["air pollution","air quality","aqi","pm2.5","pm 2.5","particulate","smog","pollutant"],
    ex:{traffic:["traffic","junction","vehicle exhaust","signal"],stubble:["stubble","crop burning","crop residue","parali","burning fields","farm fires"],factory:["factory","chimney","industrial","smokestack"],stove:["wood stove","chulha","indoor","kitchen smoke","cooking smoke","smoky kitchen"]},
    param:{c:["concentration"],t:["time"],b:["breathing"]},
    aqiw:["aqi","air quality index","index"],pmw:["pm2.5","pm 2.5","particles"],hourw:["hour","hr"],minw:["min"],
    exer:["exercis","running","jogging","cycling","playing sport","football"],rest:["resting","sitting","sleeping"]},
  es:{law:["contaminación del aire","calidad del aire","índice de calidad","smog","esmog","contaminante"],
    ex:{traffic:["tráfico","cruce","semáforo","tubo de escape"],stubble:["quema de rastrojos","rastrojo","quema agrícola","quema de cultivos"],factory:["fábrica","chimenea","industrial"],stove:["estufa de leña","fogón","cocina de leña","humo en la cocina"]},
    param:{c:["concentración"],t:["tiempo"],b:["respiración"]},
    aqiw:["índice"],pmw:["partículas"],hourw:["hora"],minw:["minuto"],exer:["ejercicio","corriendo","correr","bicicleta","jugando"],rest:["reposo","sentad","durmiendo"]},
  hi:{law:["वायु प्रदूषण","प्रदूषण","वायु गुणवत्ता","एक्यूआई","स्मॉग","धुंध"],
    ex:{traffic:["यातायात","चौराहा","चौराहे","ट्रैफ़िक","ट्रैफिक"],stubble:["पराली","फसल अवशेष","खेतों में आग"],factory:["कारख़ाना","कारखाना","कारखाने","फ़ैक्टरी","फैक्ट्री"],stove:["चूल्हा","चूल्हे","रसोई का धुआँ","घर के अंदर"]},
    param:{c:["सांद्रता"],t:["समय"],b:["साँस"]},
    aqiw:["एक्यूआई","सूचकांक"],pmw:["कण"],hourw:["घंट"],minw:["मिनट"],exer:["व्यायाम","दौड़","खेलते"],rest:["आराम","बैठे","सोते"]},
  te:{law:["వాయు కాలుష్య","కాలుష్య","గాలి నాణ్యత","వాయు నాణ్యత","ఏక్యూఐ","పొగమంచు"],
    ex:{traffic:["ట్రాఫిక్","కూడలి","వాహనాల పొగ"],stubble:["పంట వ్యర్థాల","గడ్డి కాల్చ","పంట కాల్చ","పొలాల్లో మంట"],factory:["కర్మాగార","ఫ్యాక్టరీ","పొగగొట్టం","చిమ్నీ"],stove:["కట్టెల పొయ్యి","పొయ్యి","వంటింటి పొగ","ఇంటి లోపల"]},
    param:{c:["గాఢత"],t:["సమయం","కాలం"],b:["శ్వాస"]},
    aqiw:["ఏక్యూఐ","సూచిక"],pmw:["కణాల"],hourw:["గంట"],minw:["నిమిష"],exer:["వ్యాయామ","పరుగ","ఆడుతూ"],rest:["విశ్రాంతి","కూర్చ","నిద్ర"]},
  ta:{law:["காற்று மாசு","மாசுபாடு","காற்றின் தரம்","காற்று தர","ஏக்யூஐ","புகைமூட்டம்"],
    ex:{traffic:["போக்குவரத்து சந்திப்பு","சந்திப்பு","வாகனப் புகை","சிக்னல்"],stubble:["பயிர்க் கழிவு","வைக்கோல் எரிப்பு","பயிர் எரிப்பு","வயல் எரிப்பு"],factory:["தொழிற்சாலை","புகைபோக்கி"],stove:["விறகு அடுப்பு","அடுப்பு புகை","சமையலறைப் புகை","வீட்டுக்குள்"]},
    param:{c:["செறிவு"],t:["நேரம்"],b:["சுவாச"]},
    aqiw:["ஏக்யூஐ","குறியீடு"],pmw:["துகள்"],hourw:["மணி"],minw:["நிமிட"],exer:["உடற்பயிற்சி","ஓடு","விளையாடு"],rest:["ஓய்வு","உட்கார்","தூங்கு"]},
  kn:{law:["ವಾಯು ಮಾಲಿನ್ಯ","ಮಾಲಿನ್ಯ","ಗಾಳಿಯ ಗುಣಮಟ್ಟ","ವಾಯು ಗುಣಮಟ್ಟ","ಎಕ್ಯೂಐ","ಹೊಗೆಮಂಜು"],
    ex:{traffic:["ಸಂಚಾರ ವೃತ್ತ","ಟ್ರಾಫಿಕ್","ವಾಹನದ ಹೊಗೆ"],stubble:["ಕೂಳೆ ಸುಡು","ಬೆಳೆ ತ್ಯಾಜ್ಯ","ಹೊಲದಲ್ಲಿ ಬೆಂಕಿ","ಕೂಳೆ"],factory:["ಕಾರ್ಖಾನೆ","ಚಿಮಣಿ","ಹೊಗೆಕೊಳವೆ"],stove:["ಕಟ್ಟಿಗೆ ಒಲೆ","ಸೌದೆ ಒಲೆ","ಒಲೆಯ ಹೊಗೆ","ಮನೆಯೊಳಗೆ"]},
    param:{c:["ಸಾಂದ್ರತೆ"],t:["ಸಮಯ"],b:["ಉಸಿರಾಟ"]},
    aqiw:["ಎಕ್ಯೂಐ","ಸೂಚ್ಯಂಕ"],pmw:["ಕಣ"],hourw:["ಗಂಟೆ"],minw:["ನಿಮಿಷ"],exer:["ವ್ಯಾಯಾಮ","ಓಡು","ಆಡು"],rest:["ವಿಶ್ರಾಂತಿ","ಕುಳಿತ","ನಿದ್ರೆ"]}
}
});
})(window.TB);
