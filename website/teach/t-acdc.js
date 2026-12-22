// AC vs DC & RMS Values — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='acdc', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const S2=Math.SQRT2, isAC=p=>p.mode!=='DC';
const HZ=/(\d+(?:\.\d+)?)\s*(hz|hertz|herzios?|हर्ट्ज़|हर्ट्ज|హెర్ట్జ్|ஹெர்ட்ஸ்|ಹರ್ಟ್ಜ್)/, WT=/(\d+(?:\.\d+)?)\s*(w(?![a-z])|watts?|vatios?|वाट|వాట్|வாட்|ವ್ಯಾಟ್)/;
TB.topic({
id:ID, subj:'phy', ord:13.4, short:"Vᵣₘₛ = V₀ ÷ √2",
hint:["volt"],
route:[{re:"alternating|direct current|\\brms\\b|root mean square|corriente (alterna|continua)|valor eficaz|\\bac\\b.{0,12}\\bdc\\b|\\bdc\\b.{0,12}\\bac\\b|\\b(ac|dc) (supply|voltage|current|mains)|peak voltage|voltaje pico|inverter|inversor|alternator|alternador", kw:'acb', s:12}],
formula:'Vᵣₘₛ = V₀ ÷ √2 · P = Vᵣₘₛ² ÷ R',
params:{ mode:{l:'p.mode',choice:['AC','DC']}, V:{l:'p.V',u:'V',min:1,max:400,step:0.1,kind:'volt'}, f:{l:'p.f',u:'Hz',min:1,max:500,step:1}, R:{l:'p.R',u:'Ω',min:1,max:2000,step:0.1,kind:'ohm'} },
examples:[
  {id:'mains',set:{mode:'AC',V:230,f:50,R:52.9}},
  {id:'phone',set:{mode:'DC',V:3.7,f:50,R:7.4}},
  {id:'inverter',set:{mode:'AC',V:230,f:50,R:529}},
  {id:'alt',set:{mode:'AC',V:14,f:300,R:2}}
],
calc(p){ const ac=isAC(p), V0=ac?p.V*S2:p.V, I=p.V/p.R, P=p.V*p.V/p.R; return {ac,V0,I,I0:ac?I*S2:I,P,T:1000/p.f,rev:2*p.f}; },
vals(p,r,ex){ return [[tx('v.mode'),tx(r.ac?'m.ac':'m.dc')],[tx(r.ac?'v.Vr':'v.Vd'),fmt(p.V)+' V'],[tx('v.V0'),fmt(r.V0)+' V'],[tx('v.f'),r.ac?fmt(p.f)+' Hz':tx('v.oneway')],[tx('v.I'),fmt(r.I)+' A'],[tx('v.P'),fmt(r.P)+' W']]; },
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const S=(k,v)=>tx('sw.'+k,v), v={V:fmt(p.V),R:fmt(p.R),I:fmt(r.I),P:fmt(r.P),V0:fmt(r.V0),f:fmt(p.f),rev:fmt(r.rev)}, out=[];
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  out.push(S(['mains','phone','inverter','alt'].includes(ex.id)?ex.id:'mains',v));
  if(r.ac){ out.push(S('ac1'),S('ac2',v),S('ac3',v)); }
  else { out.push(S('dc1'),S('dc2',v),S('dc3',v)); }
  if(p.V>50) out.push(S('safe'));
  out.push(S(r.ac?'tryAC':'tryDC'));
  return out; },
talk(p,r,ex){ return [r.ac?tx('t1.ac',{V:fmt(p.V),V0:fmt(r.V0),f:fmt(p.f),R:fmt(p.R),P:fmt(r.P)}):tx('t1.dc',{V:fmt(p.V),I:fmt(r.I),P:fmt(r.P)}),
  r.ac?tx('t2.ac',{rev:fmt(r.rev),T:fmt(r.T)}):tx('t2.dc'), tx('t3',{V:fmt(p.V),pk:fmt(p.V*S2)}), tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  const done=t>=999, T=done?0.6:t, ink=THEME.ink, id=ex.id;
  sky(c,W,H);
  // the example's own object (left)
  if(id==='mains'){ c.fillStyle='#d7ccc8'; c.fillRect(0,0,40,H); c.fillStyle='#fafafa'; rr(c,70,150,170,170,16); c.fill(); c.strokeStyle='#bdbdbd'; c.lineWidth=3; c.stroke();
    c.fillStyle='#424242'; [[120,215],[190,215],[155,265]].forEach(([x,y])=>{ c.beginPath(); c.arc(x,y,11,0,7); c.fill(); });
    label(c,'⚠ '+tx('c.elec'),155,120,THEME.fric,14); }
  else if(id==='phone'){ c.fillStyle='#263238'; rr(c,100,120,110,210,16); c.fill(); c.fillStyle='#4fc3f7'; rr(c,110,140,90,160,6); c.fill();
    c.fillStyle='#fff'; rr(c,135,190,40,62,5); c.fill(); c.fillStyle=THEME.good; rr(c,139,212,32,36,3); c.fill(); c.fillRect(148,184,14,7); }
  else if(id==='inverter'){ c.fillStyle='#455a64'; rr(c,60,140,190,110,10); c.fill(); c.fillStyle='#a5d6a7'; rr(c,80,160,80,30,4); c.fill(); c.fillStyle='#ffca28'; c.beginPath(); c.arc(210,175,9,0,7); c.fill();
    c.fillStyle='#37474f'; rr(c,80,265,150,60,8); c.fill(); c.fillStyle='#ef5350'; c.fillRect(100,256,16,10); c.fillStyle='#212121'; c.fillRect(194,256,16,10); label(c,'12 V',155,296,'#fff',14); }
  else { const a=done?0:T*8; c.fillStyle='#546e7a'; c.beginPath(); c.arc(155,225,78,0,7); c.fill(); c.save(); c.translate(155,225); c.rotate(a); c.strokeStyle='#cfd8dc'; c.lineWidth=6;
    for(let k=0;k<6;k++){ c.rotate(Math.PI/3); c.beginPath(); c.moveTo(18,0); c.lineTo(62,0); c.stroke(); } c.restore(); c.fillStyle='#263238'; c.beginPath(); c.arc(155,225,20,0,7); c.fill(); }
  // bulb: same brightness for AC and for DC of the same rms value
  const br=clamp((Math.log10(Math.max(r.P,0.01))+1)/4,0.1,1);
  c.fillStyle=`rgba(255,213,79,${0.15+0.6*br})`; c.beginPath(); c.arc(155,395,22+28*br,0,7); c.fill(); c.fillStyle='#ffe082'; c.beginPath(); c.arc(155,395,20,0,7); c.fill(); c.fillStyle='#9e9e9e'; c.fillRect(146,415,18,16);
  label(c,'P = '+fmt(r.P)+' W',155,450,THEME.gold,15);
  // a wire: charges drift one way (DC) or rock back and forth (AC)
  c.strokeStyle=THEME.muted; c.lineWidth=4; c.beginPath(); c.moveTo(40,500); c.lineTo(290,500); c.stroke();
  c.fillStyle=THEME.vel; for(let k=0;k<8;k++){ const x0=50+k*30, dx=r.ac?12*Math.sin(2*Math.PI*0.8*T):((T*40)%30); c.beginPath(); c.arc(x0+dx,500,5,0,7); c.fill(); }
  const dir=r.ac?(Math.sin(2*Math.PI*0.8*T)>=0?1:-1):1; arrow(c,165-dir*30,476,165+dir*30,476,THEME.vel,null,3);
  // graph: V against time; the sine of AC, the flat line of DC
  const gx=330, gw=600, y0=350, A=125, win=Math.max(0.04,2/p.f), V0=r.V0, sc=A/Math.max(V0,1e-9);
  c.fillStyle=THEME.panel; rr(c,gx-14,y0-A-45,gw+28,2*A+90,12); c.fill();
  c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(gx,y0-A-30); c.lineTo(gx,y0+A+20); c.moveTo(gx,y0); c.lineTo(gx+gw,y0); c.stroke();
  const ph=done?0:T*0.35;   // the wave slides slowly so it can be followed
  const yS=x=>y0-V0*sc*Math.sin(2*Math.PI*(x/gw+ph)*win*p.f);
  c.setLineDash(r.ac?[]:[6,6]); c.strokeStyle=r.ac?THEME.vel:THEME.grid.replace('0.06','0.35'); c.lineWidth=r.ac?3.5:2; c.beginPath();
  for(let i=0;i<=300;i++){ const x=i*gw/300; if(i) c.lineTo(gx+x,yS(x)); else c.moveTo(gx+x,yS(x)); } c.stroke(); c.setLineDash([]);
  const yR=y0-p.V*sc; c.strokeStyle=THEME.gold; c.lineWidth=r.ac?2.5:4; if(r.ac) c.setLineDash([10,6]); c.beginPath(); c.moveTo(gx,yR); c.lineTo(gx+gw,yR); c.stroke(); c.setLineDash([]);
  if(r.ac){ c.strokeStyle=THEME.force; c.lineWidth=1.5; c.setLineDash([4,6]); c.beginPath(); c.moveTo(gx,y0-A); c.lineTo(gx+gw,y0-A); c.moveTo(gx,y0+A); c.lineTo(gx+gw,y0+A); c.stroke(); c.setLineDash([]); }
  const dx=done?gw*0.25:((T*90)%gw), dy=r.ac?yS(dx):yR; c.fillStyle=r.ac?THEME.vel:THEME.gold; c.beginPath(); c.arc(gx+dx,dy,7,0,7); c.fill();
  label(c,'V₀ = '+fmt(V0)+' V',gx+8,y0-A-16,THEME.force,15,'left');
  label(c,(r.ac?'Vᵣₘₛ = ':'V = ')+fmt(p.V)+' V',gx+gw-8,yR+(r.ac?20:-18),THEME.gold,15,'right');
  if(r.ac) label(c,'−V₀',gx+8,y0+A+16,THEME.force,14,'left');
  label(c,'t →  '+fmt(win*1000)+' ms',gx+gw-8,y0+A+28,THEME.muted,13,'right');
  label(c,r.ac?tx('c.ac'):tx('c.dc'),gx+gw/2,y0-A-16,r.ac?THEME.vel:THEME.gold,15);
  readout(c,[(r.ac?'AC · ':'DC · ')+fmt(p.V)+' V'+(r.ac?' · '+fmt(p.f)+' Hz':''),'V₀ = '+(r.ac?'√2 × ':'')+fmt(p.V)+' = '+fmt(V0)+' V','I = V ÷ R = '+fmt(r.I)+' A','P = V² ÷ R = '+fmt(r.P)+' W'],W-330,12);
},
problems(p,r,ex){
  const cur=r.ac?{from:true,q:tx('q1a',{V:fmt(p.V),f:fmt(p.f),R:fmt(p.R)}),steps:[`V₀ = √2 × Vᵣₘₛ = 1.414 × ${fmt(p.V)} = ${fmt(r.V0)} V`,`Iᵣₘₛ = Vᵣₘₛ ÷ R = ${fmt(p.V)} ÷ ${fmt(p.R)} = ${fmt(r.I)} A`,`P = Vᵣₘₛ² ÷ R = ${fmt(p.V)}² ÷ ${fmt(p.R)} = ${fmt(r.P)} W`],ans:`V₀ = ${fmt(r.V0)} V, I = ${fmt(r.I)} A, P = ${fmt(r.P)} W`}
    :{from:true,q:tx('q1d',{V:fmt(p.V),R:fmt(p.R)}),steps:[`I = V ÷ R = ${fmt(p.V)} ÷ ${fmt(p.R)} = ${fmt(r.I)} A`,`P = V × I = ${fmt(p.V)} × ${fmt(r.I)} = ${fmt(r.P)} W`],ans:`I = ${fmt(r.I)} A, P = ${fmt(r.P)} W`};
  const V2=pick([230,120,220,110,240,12]);
  const q2={q:tx('q2',{V:V2}),steps:['V₀ = √2 × Vᵣₘₛ',`V₀ = 1.414 × ${V2}`],ans:`V₀ ≈ ${fmt(V2*S2)} V`};
  const a3=pick([[230,52.9,1000],[120,14.4,1000],[230,26.45,2000],[120,28.8,500],[230,105.8,500]]);
  const q3={q:tx('q3',{R:a3[1],V:a3[0]}),steps:['P = Vᵣₘₛ² ÷ R',`P = ${a3[0]}² ÷ ${a3[1]} = ${fmt(a3[0]*a3[0])} ÷ ${a3[1]}`,tx('s3')],ans:tx('a3',{P:a3[2]})};
  const f4=pick([50,60,100,400,25]);
  const q4={q:tx('q4',{f:f4}),steps:['T = 1 ÷ f',`T = 1 ÷ ${f4} = ${fmt(1000/f4)} ms`,tx('s4',{f:f4,n:2*f4})],ans:tx('a4',{T:fmt(1000/f4),n:2*f4})};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){
  const K=x.KW, take=v=>{ const n=nums.find(n=>n.kind!=='used'&&n.v===v); if(n) n.kind='used'; };
  if(x.has(q,K.acw)) setP('mode','AC',tx('und.ac')); else if(x.has(q,K.dcw)) setP('mode','DC',tx('und.dc'));
  let m; if((m=HZ.exec(q))){ setP('f',+m[1]); take(+m[1]); }
  const vs=x.byKind('volt'); let V=null;
  if(vs[0]){ V=vs[0].v*vs[0].f; if(x.has(q,K.peak)&&(x.p.mode!=='DC')){ V=V/S2; setP('V',V,tx('und.peak',{V0:fmt(vs[0].v*vs[0].f),V:fmt(V)})); } else setP('V',V); }
  const rs=x.byKind('ohm'); if(rs[0]) setP('R',rs[0].v*rs[0].f);
  else if((m=WT.exec(q))){ const P=+m[1], Vn=V!=null?V:x.p.V; if(P>0){ setP('R',Vn*Vn/P,tx('und.w',{P:fmt(P),R:fmt(Vn*Vn/P)})); take(P); } }
},
tests:[
  ["en","house mains 230 V rms at 50 Hz running a 1000 W heater","mains",{"mode":"AC","V":230,"f":50,"R":52.9}],
  ["en","US mains: 120 V rms at 60 Hz with a 1000 W heater","mains",{"mode":"AC","V":120,"f":60,"R":14.4}],
  ["en","direct current: a 3.7 V phone battery driving 7.4 ohms","phone",{"mode":"DC","V":3.7,"R":7.4}],
  ["en","home inverter giving 230 V AC at 50 Hz to a 100 W fan","inverter",{"mode":"AC","V":230,"f":50,"R":529}],
  ["en","car alternator: 14 V rms at 300 Hz into 2 ohms","alt",{"mode":"AC","V":14,"f":300,"R":2}],
  ["en","peak voltage 325 V AC at 50 Hz","alt",{"mode":"AC","V":229.8097,"f":50}],
  ["es","red de la casa: 230 V eficaces de corriente alterna a 50 Hz con un calentador de 1000 W","mains",{"mode":"AC","V":230,"f":50,"R":52.9}],
  ["es","corriente continua: batería del celular de 3.7 V con 7.4 ohmios","phone",{"mode":"DC","V":3.7,"R":7.4}],
  ["hi","घर की प्रत्यावर्ती धारा 230 V, 50 Hz, 1000 W हीटर","mains",{"mode":"AC","V":230,"f":50,"R":52.9}],
  ["hi","इन्वर्टर 230 वोल्ट 50 Hz पर 100 W पंखा चलाता है","inverter",{"mode":"AC","V":230,"f":50,"R":529}],
  ["te","ఏకముఖ ప్రవాహం: 3.7 V మొబైల్ బ్యాటరీ, 7.4 ఓమ్","phone",{"mode":"DC","V":3.7,"R":7.4}],
  ["te","కారు ఆల్టర్నేటర్ 14 V, 300 Hz, 2 ఓమ్","alt",{"mode":"AC","V":14,"f":300,"R":2}],
  ["ta","வீட்டு மாறுதிசை மின்னோட்டம் 230 V, 50 Hz, 1000 W ஹீட்டர்","mains",{"mode":"AC","V":230,"f":50,"R":52.9}],
  ["ta","இன்வெர்ட்டர் 230 வோல்ட், 50 Hz, 100 W மின்விசிறி","inverter",{"mode":"AC","V":230,"f":50,"R":529}],
  ["kn","ನೇರ ವಿದ್ಯುತ್ ಪ್ರವಾಹ: 3.7 V ಮೊಬೈಲ್ ಬ್ಯಾಟರಿ, 7.4 ಓಮ್","phone",{"mode":"DC","V":3.7,"R":7.4}],
  ["kn","ಕಾರಿನ ಆಲ್ಟರ್ನೇಟರ್ 14 V, 300 Hz, 2 ಓಮ್","alt",{"mode":"AC","V":14,"f":300,"R":2}]
],
i18n:{
 en:{
  "sw.mains":"A house socket gives {V} V (volts: the electric push) to a heater of {R} Ω (ohms: how much it holds the flow back).","sw.phone":"A phone battery gives {V} V (volts: the electric push) to a phone that acts like {R} Ω (ohms: how much it holds the flow back).","sw.inverter":"In a power cut, an inverter turns battery power into {V} V (volts) for a fan of {R} Ω (ohms: how much it holds the flow back).","sw.alt":"A car's alternator (a generator turned by the engine) makes {V} V (volts) for a load of {R} Ω (ohms: how much it holds the flow back).","sw.ac1":"This is <b>AC</b> (alternating current): the push keeps swapping direction, back and forth, like a saw. A battery gives <b>DC</b> (direct current): always one way.","sw.ac2":"The swing goes up to a <b>peak</b> of {V} × 1.414 = <b>{V0} V</b>, then down to −{V0} V, {f} times a second ({f} Hz). So the current changes direction {rev} times every second.","sw.ac3":"The {V} V is the \"same heating\" value: it warms the load just like {V} V of DC. Current = {V} ÷ {R} = {I} A; power = {V} × {V} ÷ {R} = <b>{P} W</b> (watts).","sw.dc1":"This is <b>DC</b> (direct current): the push is steady and always the same way, like a battery. The mains gives <b>AC</b>, which swaps direction many times a second.","sw.dc2":"Current = volts ÷ ohms = {V} ÷ {R} = <b>{I} A</b> (amperes: how much electricity flows), steady, one way.","sw.dc3":"Power = {V} × {V} ÷ {R} = <b>{P} W</b> (watts). With DC the peak and the steady value are the same: the graph is a flat line.","sw.safe":"Mains-size voltage can kill: never open sockets or touch wiring. Wiring work is only for a licensed electrician.","sw.tryAC":"Try it: switch the supply to DC and watch the wave become a flat line.","sw.tryDC":"Try it: switch the supply to AC and watch the flat line become a wave.",
  "name":"AC vs DC & RMS Values",
  "fsub":"AC swings back and forth; DC flows one way. An AC supply of Vᵣₘₛ heats a load like a DC supply of the same voltage; V₀ (peak) = √2 × Vᵣₘₛ",
  "idea":"Direct current (DC) flows one way at a steady voltage, like a battery. Alternating current (AC) reverses many times a second, like the mains. Its rms value is the steady DC voltage that would give the same heating.",
  "p.mode":"type of supply","p.V":"voltage (rms for AC)","p.f":"frequency f","p.R":"load resistance R",
  "ex.mains":"🔌 House mains (230 V / 120 V)","ex.phone":"📱 Phone battery (DC)","ex.inverter":"🔋 Inverter at home during a power cut","ex.alt":"🚗 Car alternator",
  "v.mode":"supply","m.ac":"alternating current (AC)","m.dc":"direct current (DC)","v.Vr":"rms voltage Vᵣₘₛ","v.Vd":"steady voltage V","v.V0":"peak voltage V₀","v.f":"frequency","v.oneway":"0 Hz (one way only)","v.I":"current I","v.P":"power P",
  "t1.ac":"The voltage swings between +{V0} V and −{V0} V, {f} times a second. Its rms value, {V} V, heats a {R} Ω load just like {V} V DC would: P = {P} W.",
  "t1.dc":"A DC supply of {V} V pushes current one way only, at a steady value: I = {I} A and P = {P} W.",
  "t2.ac":"Vᵣₘₛ = V₀ ÷ √2 ≈ 0.707 V₀. One cycle takes {T} ms, and the current changes direction {rev} times every second.",
  "t2.dc":"For DC the peak and the steady value are the same, so there is no √2. The graph is a flat line, not a wave.",
  "t3":"Ask: an AC supply of {V} V rms reaches what peak? ({pk} V. Heating depends on V², and over one cycle V² averages half of V₀².)",
  "t4.mains":"Homes in India get about 230 V at 50 Hz; homes in the US about 120 V at 60 Hz. Mains electricity can kill: never open sockets or touch wiring. Any wiring work is only for a licensed electrician.",
  "t4.phone":"A phone battery gives about 3.7 V DC. The charger turns the AC mains into low-voltage DC, because a battery can only be charged by current flowing one way.",
  "t4.inverter":"A home inverter stores energy in a 12 V battery (DC) and, in a power cut, turns it into 230 V AC for fans and lights. Fitting one is a job for a licensed electrician.",
  "t4.alt":"A car alternator spins with the engine and makes AC. Diodes inside turn it into about 14 V DC to charge the 12 V battery.",
  "q1a":"On the board: an AC supply of {V} V rms at {f} Hz drives a {R} Ω load. Find the peak voltage, the current and the power.",
  "q1d":"On the board: a {V} V DC supply drives a {R} Ω load. Find the current and the power.",
  "q2":"A supply is rated {V} V rms. What is its peak voltage?",
  "q3":"A heater of {R} Ω runs on {V} V rms. What power does it use? Would a DC supply of the same voltage give the same power?",
  "s3":"rms is defined so that AC and DC of the same value heat the same",
  "a3":"P = {P} W, and yes: the same on DC",
  "q4":"An AC supply has a frequency of {f} Hz. Find its period and how many times a second the current changes direction.",
  "s4":"two reversals in every cycle: 2 × {f} = {n}",
  "a4":"T = {T} ms; {n} times a second",
  "und.ac":"AC","und.dc":"DC","und.peak":"peak {V0} V → Vᵣₘₛ = {V} V","und.w":"{P} W → R = {R} Ω",
  "c.ac":"AC: changes direction","c.dc":"DC: one direction","c.elec":"licensed electrician only"
 },
 es:{
  "sw.mains":"Un enchufe de casa da {V} V (voltios: el empuje eléctrico) a un calentador de {R} Ω (ohmios: cuánto frena el paso de la corriente).","sw.phone":"La batería del celular da {V} V (voltios: el empuje eléctrico) a un teléfono que se comporta como {R} Ω (ohmios: cuánto frena el paso de la corriente).","sw.inverter":"En un apagón, un inversor convierte la energía de la batería en {V} V (voltios) para un ventilador de {R} Ω (ohmios: cuánto frena el paso de la corriente).","sw.alt":"El alternador del coche (un generador que mueve el motor) produce {V} V (voltios) para una carga de {R} Ω (ohmios: cuánto frena el paso de la corriente).","sw.ac1":"Esto es <b>corriente alterna (AC)</b>: el empuje cambia de sentido una y otra vez, adelante y atrás, como un serrucho. Una batería da <b>corriente continua (DC)</b>: siempre en un solo sentido.","sw.ac2":"La oscilación sube hasta un <b>pico</b> de {V} × 1.414 = <b>{V0} V</b> y baja hasta −{V0} V, {f} veces por segundo ({f} Hz). Así, la corriente cambia de sentido {rev} veces cada segundo.","sw.ac3":"Los {V} V son el valor de \"mismo calor\": calientan la carga igual que {V} V de continua. Corriente = {V} ÷ {R} = {I} A; potencia = {V} × {V} ÷ {R} = <b>{P} W</b> (vatios).","sw.dc1":"Esto es <b>corriente continua (DC)</b>: el empuje es constante y siempre en el mismo sentido, como el de una batería. La red de casa da <b>corriente alterna (AC)</b>, que cambia de sentido muchas veces por segundo.","sw.dc2":"Corriente = voltios ÷ ohmios = {V} ÷ {R} = <b>{I} A</b> (amperios: cuánta electricidad pasa), constante y en un solo sentido.","sw.dc3":"Potencia = {V} × {V} ÷ {R} = <b>{P} W</b> (vatios). En continua el pico y el valor constante son iguales: la gráfica es una línea plana.","sw.safe":"Un voltaje como el de la red puede matar: nunca abras enchufes ni toques cables. Los trabajos de instalación eléctrica son solo para un electricista autorizado.","sw.tryAC":"Pruébalo: cambia la fuente a continua (DC) y mira cómo la onda se vuelve una línea plana.","sw.tryDC":"Pruébalo: cambia la fuente a alterna (AC) y mira cómo la línea plana se vuelve una onda.",
  "name":"Corriente alterna y continua, valores eficaces",
  "fsub":"La alterna (AC) va y viene; la continua (DC) fluye en un solo sentido. Una AC de Vᵣₘₛ calienta igual que una DC del mismo voltaje; V₀ (pico) = √2 × Vᵣₘₛ",
  "idea":"La corriente continua (DC) fluye en un solo sentido con voltaje fijo, como una pila. La corriente alterna (AC) cambia de sentido muchas veces por segundo, como la red eléctrica. Su valor eficaz es el voltaje continuo que calentaría lo mismo.",
  "p.mode":"tipo de fuente","p.V":"voltaje (eficaz en AC)","p.f":"frecuencia f","p.R":"resistencia de carga R",
  "ex.mains":"🔌 Red eléctrica de casa (230 V / 120 V)","ex.phone":"📱 Batería del celular (DC)","ex.inverter":"🔋 Inversor en casa durante un apagón","ex.alt":"🚗 Alternador del coche",
  "v.mode":"fuente","m.ac":"corriente alterna (AC)","m.dc":"corriente continua (DC)","v.Vr":"voltaje eficaz Vᵣₘₛ","v.Vd":"voltaje fijo V","v.V0":"voltaje pico V₀","v.f":"frecuencia","v.oneway":"0 Hz (un solo sentido)","v.I":"corriente I","v.P":"potencia P",
  "t1.ac":"El voltaje oscila entre +{V0} V y −{V0} V, {f} veces por segundo. Su valor eficaz, {V} V, calienta una carga de {R} Ω igual que {V} V en continua: P = {P} W.",
  "t1.dc":"Una fuente continua de {V} V empuja la corriente en un solo sentido y con valor fijo: I = {I} A y P = {P} W.",
  "t2.ac":"Vᵣₘₛ = V₀ ÷ √2 ≈ 0,707 V₀. Un ciclo dura {T} ms y la corriente cambia de sentido {rev} veces por segundo.",
  "t2.dc":"En continua el pico y el valor fijo son iguales, así que no aparece √2. La gráfica es una línea plana, no una onda.",
  "t3":"Pregunta: una alterna de {V} V eficaces, ¿qué pico alcanza? ({pk} V. El calor depende de V², y en un ciclo V² vale de media la mitad de V₀².)",
  "t4.mains":"En India las casas reciben unos 230 V a 50 Hz; en EE. UU., unos 120 V a 60 Hz. La red eléctrica puede matar: nunca abras enchufes ni toques cables. Cualquier trabajo de cableado es solo para un electricista matriculado.",
  "t4.phone":"La batería de un celular da unos 3,7 V en continua. El cargador convierte la alterna de la red en continua de bajo voltaje, porque una batería solo se carga con corriente en un sentido.",
  "t4.inverter":"Un inversor doméstico guarda energía en una batería de 12 V (continua) y, en un apagón, la convierte en 230 V de alterna para ventiladores y luces. Su instalación es trabajo de un electricista matriculado.",
  "t4.alt":"El alternador del coche gira con el motor y produce alterna. Unos diodos internos la convierten en unos 14 V de continua para cargar la batería de 12 V.",
  "q1a":"En la pizarra: una fuente alterna de {V} V eficaces a {f} Hz alimenta una carga de {R} Ω. Halla el voltaje pico, la corriente y la potencia.",
  "q1d":"En la pizarra: una fuente continua de {V} V alimenta una carga de {R} Ω. Halla la corriente y la potencia.",
  "q2":"Una fuente es de {V} V eficaces. ¿Cuál es su voltaje pico?",
  "q3":"Un calentador de {R} Ω funciona con {V} V eficaces. ¿Qué potencia usa? ¿Daría la misma potencia una fuente continua del mismo voltaje?",
  "s3":"el valor eficaz se define para que alterna y continua del mismo valor calienten igual",
  "a3":"P = {P} W, y sí: lo mismo en continua",
  "q4":"Una fuente alterna tiene una frecuencia de {f} Hz. Halla su periodo y cuántas veces por segundo cambia de sentido la corriente.",
  "s4":"dos cambios de sentido en cada ciclo: 2 × {f} = {n}",
  "a4":"T = {T} ms; {n} veces por segundo",
  "und.ac":"alterna (AC)","und.dc":"continua (DC)","und.peak":"pico {V0} V → Vᵣₘₛ = {V} V","und.w":"{P} W → R = {R} Ω",
  "c.ac":"AC: cambia de sentido","c.dc":"DC: un solo sentido","c.elec":"solo electricista matriculado"
 },
 hi:{
  "sw.mains":"घर का सॉकेट {R} Ω (ओम: यह धारा को कितना रोकता है) वाले हीटर को {V} V (वोल्ट: बिजली का धक्का) देता है।","sw.phone":"फोन की बैटरी फोन को {V} V (वोल्ट: बिजली का धक्का) देती है, और फोन {R} Ω (ओम: यह धारा को कितना रोकता है) जैसा काम करता है।","sw.inverter":"बिजली कटने पर इन्वर्टर बैटरी की बिजली को {R} Ω (ओम: यह धारा को कितना रोकता है) वाले पंखे के लिए {V} V (वोल्ट) में बदलता है।","sw.alt":"कार का अल्टरनेटर (इंजन से घूमने वाला जनित्र) {R} Ω (ओम: यह धारा को कितना रोकता है) वाले लोड के लिए {V} V (वोल्ट) बनाता है।","sw.ac1":"यह <b>प्रत्यावर्ती धारा (AC)</b> है: धक्का बार-बार दिशा बदलता है, आगे-पीछे, आरी की तरह। बैटरी <b>दिष्ट धारा (DC)</b> देती है: हमेशा एक ही दिशा में।","sw.ac2":"यह झूला <b>शिखर</b> {V} × 1.414 = <b>{V0} V</b> तक ऊपर जाता है, फिर −{V0} V तक नीचे, एक सेकंड में {f} बार ({f} Hz)। इसलिए धारा हर सेकंड {rev} बार दिशा बदलती है।","sw.ac3":"{V} V \"उतनी ही गर्मी\" वाला मान है: यह लोड को उतना ही गर्म करता है जितना {V} V की DC। धारा = {V} ÷ {R} = {I} A; शक्ति = {V} × {V} ÷ {R} = <b>{P} W</b> (वाट)।","sw.dc1":"यह <b>दिष्ट धारा (DC)</b> है: धक्का स्थिर है और हमेशा एक ही दिशा में, बैटरी की तरह। घर की बिजली <b>प्रत्यावर्ती धारा (AC)</b> देती है, जो एक सेकंड में कई बार दिशा बदलती है।","sw.dc2":"धारा = वोल्ट ÷ ओम = {V} ÷ {R} = <b>{I} A</b> (एम्पियर: कितनी बिजली बहती है), स्थिर, एक ही दिशा में।","sw.dc3":"शक्ति = {V} × {V} ÷ {R} = <b>{P} W</b> (वाट)। DC में शिखर और स्थिर मान एक ही होते हैं: ग्राफ़ एक सीधी सपाट रेखा है।","sw.safe":"घर की बिजली जितनी वोल्टता जान ले सकती है: सॉकेट कभी न खोलें और तारों को न छुएँ। तारों का काम केवल लाइसेंस वाले बिजली मिस्त्री (इलेक्ट्रीशियन) का है।","sw.tryAC":"करके देखें: आपूर्ति को DC पर बदलें और देखें कि लहर कैसे सपाट रेखा बन जाती है।","sw.tryDC":"करके देखें: आपूर्ति को AC पर बदलें और देखें कि सपाट रेखा कैसे लहर बन जाती है।",
  "name":"प्रत्यावर्ती और दिष्ट धारा, वर्ग-माध्य-मूल मान",
  "fsub":"AC आगे-पीछे दोलन करती है; DC एक ही दिशा में बहती है। Vᵣₘₛ की AC उतनी ही ऊष्मा देती है जितनी उसी वोल्टता की DC; V₀ (शिखर) = √2 × Vᵣₘₛ",
  "idea":"दिष्ट धारा (DC) स्थिर वोल्टता पर एक ही दिशा में बहती है, जैसे बैटरी से। प्रत्यावर्ती धारा (AC) एक सेकंड में कई बार दिशा बदलती है, जैसे घर की बिजली। इसका वर्ग-माध्य-मूल मान वह स्थिर DC वोल्टता है जो उतनी ही ऊष्मा देती।",
  "p.mode":"आपूर्ति का प्रकार","p.V":"वोल्टता (AC में Vᵣₘₛ)","p.f":"आवृत्ति f","p.R":"लोड प्रतिरोध R",
  "ex.mains":"🔌 घर की बिजली आपूर्ति (230 V / 120 V)","ex.phone":"📱 फोन की बैटरी (DC)","ex.inverter":"🔋 बिजली कटने पर घर का इन्वर्टर","ex.alt":"🚗 कार का अल्टरनेटर",
  "v.mode":"आपूर्ति","m.ac":"प्रत्यावर्ती धारा (AC)","m.dc":"दिष्ट धारा (DC)","v.Vr":"वर्ग-माध्य-मूल वोल्टता Vᵣₘₛ","v.Vd":"स्थिर वोल्टता V","v.V0":"शिखर वोल्टता V₀","v.f":"आवृत्ति","v.oneway":"0 Hz (केवल एक दिशा)","v.I":"धारा I","v.P":"शक्ति P",
  "t1.ac":"वोल्टता एक सेकंड में {f} बार +{V0} V और −{V0} V के बीच दोलन करती है। इसका वर्ग-माध्य-मूल मान {V} V, {R} Ω लोड को उतना ही गर्म करता है जितना {V} V DC: P = {P} W.",
  "t1.dc":"{V} V की DC आपूर्ति धारा को केवल एक दिशा में, स्थिर मान से धकेलती है: I = {I} A और P = {P} W.",
  "t2.ac":"Vᵣₘₛ = V₀ ÷ √2 ≈ 0.707 V₀. एक चक्र {T} ms का होता है, और धारा हर सेकंड {rev} बार दिशा बदलती है।",
  "t2.dc":"DC में शिखर और स्थिर मान बराबर हैं, इसलिए √2 नहीं आता। ग्राफ़ तरंग नहीं, एक सीधी रेखा है।",
  "t3":"पूछिए: {V} V वर्ग-माध्य-मूल की AC का शिखर कितना होगा? ({pk} V. ऊष्मा V² पर निर्भर है, और एक चक्र में V² का औसत V₀² का आधा होता है।)",
  "t4.mains":"भारत में घरों को लगभग 230 V, 50 Hz और अमेरिका में लगभग 120 V, 60 Hz मिलता है। घर की बिजली जान ले सकती है: सॉकेट कभी न खोलें, तारों को न छुएँ। तारों का कोई भी काम केवल लाइसेंसधारी बिजली मिस्त्री करे।",
  "t4.phone":"फोन की बैटरी लगभग 3.7 V DC देती है। चार्जर घर की AC को कम वोल्टता की DC में बदलता है, क्योंकि बैटरी केवल एक दिशा में बहती धारा से चार्ज होती है।",
  "t4.inverter":"घर का इन्वर्टर 12 V बैटरी (DC) में ऊर्जा जमा रखता है और बिजली कटने पर उसे पंखों और बत्तियों के लिए 230 V AC में बदलता है। इसे लगाना लाइसेंसधारी बिजली मिस्त्री का काम है।",
  "t4.alt":"कार का अल्टरनेटर इंजन के साथ घूमकर AC बनाता है। अंदर के डायोड उसे लगभग 14 V DC में बदलते हैं, जिससे 12 V बैटरी चार्ज होती है।",
  "q1a":"बोर्ड पर: {V} V वर्ग-माध्य-मूल, {f} Hz की AC आपूर्ति {R} Ω लोड चलाती है। शिखर वोल्टता, धारा और शक्ति ज्ञात कीजिए।",
  "q1d":"बोर्ड पर: {V} V की DC आपूर्ति {R} Ω लोड चलाती है। धारा और शक्ति ज्ञात कीजिए।",
  "q2":"एक आपूर्ति {V} V वर्ग-माध्य-मूल की है। उसकी शिखर वोल्टता कितनी है?",
  "q3":"{R} Ω का हीटर {V} V वर्ग-माध्य-मूल पर चलता है। वह कितनी शक्ति लेता है? क्या उसी वोल्टता की DC आपूर्ति उतनी ही शक्ति देगी?",
  "s3":"वर्ग-माध्य-मूल मान इस तरह परिभाषित है कि समान मान की AC और DC बराबर ऊष्मा दें",
  "a3":"P = {P} W, और हाँ: DC पर भी उतनी ही",
  "q4":"एक AC आपूर्ति की आवृत्ति {f} Hz है। उसका आवर्तकाल और धारा एक सेकंड में कितनी बार दिशा बदलती है, ज्ञात कीजिए।",
  "s4":"हर चक्र में दो बार दिशा बदलती है: 2 × {f} = {n}",
  "a4":"T = {T} ms; एक सेकंड में {n} बार",
  "und.ac":"प्रत्यावर्ती (AC)","und.dc":"दिष्ट (DC)","und.peak":"शिखर {V0} V → Vᵣₘₛ = {V} V","und.w":"{P} W → R = {R} Ω",
  "c.ac":"AC: दिशा बदलती है","c.dc":"DC: एक ही दिशा","c.elec":"केवल लाइसेंसधारी बिजली मिस्त्री"
 },
 te:{
  "sw.mains":"ఇంటి సాకెట్ {R} Ω (ఓమ్‌లు: ఇది ప్రవాహాన్ని ఎంత అడ్డుకుంటుంది) ఉన్న హీటర్‌కు {V} V (వోల్ట్‌లు: విద్యుత్ తోపు) ఇస్తుంది.","sw.phone":"ఫోన్ బ్యాటరీ ఫోన్‌కు {V} V (వోల్ట్‌లు: విద్యుత్ తోపు) ఇస్తుంది. ఫోన్ {R} Ω (ఓమ్‌లు: ఇది ప్రవాహాన్ని ఎంత అడ్డుకుంటుంది) లాగా పనిచేస్తుంది.","sw.inverter":"కరెంటు పోయినప్పుడు, ఇన్వర్టర్ బ్యాటరీ శక్తిని {V} V (వోల్ట్‌లు) గా మార్చి ఫ్యాన్‌కు ఇస్తుంది. ఫ్యాన్ నిరోధం {R} Ω (ఓమ్‌లు: ఇది ప్రవాహాన్ని ఎంత అడ్డుకుంటుంది).","sw.alt":"కారు ఆల్టర్నేటర్ (ఇంజిన్ తిప్పే జనరేటర్) {V} V (వోల్ట్‌లు) తయారు చేస్తుంది. లోడ్ నిరోధం {R} Ω (ఓమ్‌లు: ఇది ప్రవాహాన్ని ఎంత అడ్డుకుంటుంది).","sw.ac1":"ఇది <b>ఏకాంతర ప్రవాహం (AC)</b>: తోపు రంపంలాగా ముందుకూ వెనక్కూ మళ్ళీ మళ్ళీ దిశ మారుస్తుంది. బ్యాటరీ <b>ఏకముఖ ప్రవాహం (DC)</b> ఇస్తుంది: ఎప్పుడూ ఒకే దిశలో.","sw.ac2":"ఈ ఊగడం <b>శిఖరం</b> {V} × 1.414 = <b>{V0} V</b> వరకు పైకి వెళ్తుంది, తర్వాత −{V0} V వరకు కిందికి, సెకనుకు {f} సార్లు ({f} Hz). కాబట్టి ప్రవాహం ప్రతి సెకనుకు {rev} సార్లు దిశ మారుస్తుంది.","sw.ac3":"{V} V అనేది \"అంతే వేడి\" విలువ: ఇది లోడ్‌ను {V} V DC లాగే వేడి చేస్తుంది. ప్రవాహం = {V} ÷ {R} = {I} A; సామర్థ్యం = {V} × {V} ÷ {R} = <b>{P} W</b> (వాట్‌లు).","sw.dc1":"ఇది <b>ఏకముఖ ప్రవాహం (DC)</b>: బ్యాటరీలాగా తోపు స్థిరంగా, ఎప్పుడూ ఒకే దిశలో ఉంటుంది. ఇంటి సరఫరా <b>ఏకాంతర ప్రవాహం (AC)</b> ఇస్తుంది, అది సెకనుకు చాలాసార్లు దిశ మారుస్తుంది.","sw.dc2":"ప్రవాహం = వోల్ట్‌లు ÷ ఓమ్‌లు = {V} ÷ {R} = <b>{I} A</b> (ఆంపియర్‌లు: ఎంత విద్యుత్ ప్రవహిస్తుంది), స్థిరంగా, ఒకే దిశలో.","sw.dc3":"సామర్థ్యం = {V} × {V} ÷ {R} = <b>{P} W</b> (వాట్‌లు). DC లో శిఖరం, స్థిర విలువ ఒకటే: గ్రాఫ్ ఒక చదునైన గీత.","sw.safe":"ఇంటి సరఫరా అంత వోల్టేజి ప్రాణం తీయగలదు: సాకెట్లను ఎప్పుడూ తెరవకండి, తీగలను తాకకండి. వైరింగ్ పని లైసెన్స్ ఉన్న ఎలక్ట్రీషియన్ మాత్రమే చేయాలి.","sw.tryAC":"ప్రయత్నించండి: సరఫరాను DC కి మార్చి, తరంగం చదునైన గీతగా మారడం చూడండి.","sw.tryDC":"ప్రయత్నించండి: సరఫరాను AC కి మార్చి, చదునైన గీత తరంగంగా మారడం చూడండి.",
  "name":"ఏకాంతర, ఏకముఖ ప్రవాహాలు, వర్గ మధ్యమ మూల విలువలు",
  "fsub":"AC ముందుకు వెనక్కు ఊగుతుంది; DC ఒకే దిశలో ప్రవహిస్తుంది. Vᵣₘₛ ఉన్న AC, అదే వోల్టేజి DC అంత వేడిని ఇస్తుంది; V₀ (శిఖర) = √2 × Vᵣₘₛ",
  "idea":"ఏకముఖ ప్రవాహం (DC) బ్యాటరీలా స్థిర వోల్టేజితో ఒకే దిశలో ప్రవహిస్తుంది. ఏకాంతర ప్రవాహం (AC) ఇంటి విద్యుత్‌లా సెకనుకు చాలాసార్లు దిశ మార్చుకుంటుంది. దాని వర్గ మధ్యమ మూల విలువ అంటే అంతే వేడిని ఇచ్చే స్థిర DC వోల్టేజి.",
  "p.mode":"సరఫరా రకం","p.V":"వోల్టేజి (AC లో Vᵣₘₛ)","p.f":"పౌనఃపున్యం f","p.R":"లోడ్ నిరోధం R",
  "ex.mains":"🔌 ఇంటి విద్యుత్ సరఫరా (230 V / 120 V)","ex.phone":"📱 ఫోన్ బ్యాటరీ (DC)","ex.inverter":"🔋 కరెంటు పోయినప్పుడు ఇంటి ఇన్వర్టర్","ex.alt":"🚗 కారు ఆల్టర్నేటర్",
  "v.mode":"సరఫరా","m.ac":"ఏకాంతర ప్రవాహం (AC)","m.dc":"ఏకముఖ ప్రవాహం (DC)","v.Vr":"వర్గ మధ్యమ మూల వోల్టేజి Vᵣₘₛ","v.Vd":"స్థిర వోల్టేజి V","v.V0":"శిఖర వోల్టేజి V₀","v.f":"పౌనఃపున్యం","v.oneway":"0 Hz (ఒకే దిశ)","v.I":"ప్రవాహం I","v.P":"సామర్థ్యం P",
  "t1.ac":"వోల్టేజి సెకనుకు {f} సార్లు +{V0} V, −{V0} V మధ్య ఊగుతుంది. దాని వర్గ మధ్యమ మూల విలువ {V} V, {R} Ω లోడ్‌ను {V} V DC లాగే వేడి చేస్తుంది: P = {P} W.",
  "t1.dc":"{V} V DC సరఫరా ప్రవాహాన్ని ఒకే దిశలో, స్థిర విలువతో నెడుతుంది: I = {I} A, P = {P} W.",
  "t2.ac":"Vᵣₘₛ = V₀ ÷ √2 ≈ 0.707 V₀. ఒక చక్రానికి {T} ms పడుతుంది, ప్రవాహం సెకనుకు {rev} సార్లు దిశ మారుస్తుంది.",
  "t2.dc":"DC లో శిఖర విలువ, స్థిర విలువ ఒకటే, కాబట్టి √2 ఉండదు. గ్రాఫ్ తరంగం కాదు, సమతల రేఖ.",
  "t3":"అడగండి: {V} V వర్గ మధ్యమ మూల AC శిఖరం ఎంత? ({pk} V. వేడి V² పై ఆధారపడుతుంది, ఒక చక్రంలో V² సగటు V₀² లో సగం.)",
  "t4.mains":"భారతదేశంలో ఇళ్లకు సుమారు 230 V, 50 Hz; అమెరికాలో సుమారు 120 V, 60 Hz వస్తుంది. ఇంటి విద్యుత్ ప్రాణాంతకం: సాకెట్లు ఎప్పుడూ తెరవకండి, తీగలను తాకకండి. తీగల పని అంతా లైసెన్స్ ఉన్న ఎలక్ట్రీషియన్ మాత్రమే చేయాలి.",
  "t4.phone":"ఫోన్ బ్యాటరీ సుమారు 3.7 V DC ఇస్తుంది. ఛార్జర్ ఇంటి AC ని తక్కువ వోల్టేజి DC గా మారుస్తుంది, ఎందుకంటే బ్యాటరీ ఒకే దిశలో ప్రవాహంతోనే ఛార్జ్ అవుతుంది.",
  "t4.inverter":"ఇంటి ఇన్వర్టర్ 12 V బ్యాటరీలో (DC) శక్తిని నిల్వ ఉంచి, కరెంటు పోయినప్పుడు ఫ్యాన్లు, లైట్ల కోసం 230 V AC గా మారుస్తుంది. దాన్ని అమర్చడం లైసెన్స్ ఉన్న ఎలక్ట్రీషియన్ పని.",
  "t4.alt":"కారు ఆల్టర్నేటర్ ఇంజిన్‌తో తిరుగుతూ AC తయారుచేస్తుంది. లోపలి డయోడ్‌లు దాన్ని సుమారు 14 V DC గా మార్చి 12 V బ్యాటరీని ఛార్జ్ చేస్తాయి.",
  "q1a":"బోర్డుపై: {V} V వర్గ మధ్యమ మూల, {f} Hz AC సరఫరా {R} Ω లోడ్‌ను నడుపుతోంది. శిఖర వోల్టేజి, ప్రవాహం, సామర్థ్యం కనుగొనండి.",
  "q1d":"బోర్డుపై: {V} V DC సరఫరా {R} Ω లోడ్‌ను నడుపుతోంది. ప్రవాహం, సామర్థ్యం కనుగొనండి.",
  "q2":"ఒక సరఫరా {V} V వర్గ మధ్యమ మూల విలువది. దాని శిఖర వోల్టేజి ఎంత?",
  "q3":"{R} Ω హీటర్ {V} V వర్గ మధ్యమ మూల సరఫరాపై నడుస్తుంది. అది ఎంత సామర్థ్యం వాడుతుంది? అదే వోల్టేజి DC అంతే సామర్థ్యం ఇస్తుందా?",
  "s3":"ఒకే విలువ గల AC, DC సమానంగా వేడి చేసేలా వర్గ మధ్యమ మూల విలువను నిర్వచించారు",
  "a3":"P = {P} W, అవును: DC లోనూ అంతే",
  "q4":"ఒక AC సరఫరా పౌనఃపున్యం {f} Hz. దాని ఆవర్తన కాలం, ప్రవాహం సెకనుకు ఎన్నిసార్లు దిశ మారుస్తుందో కనుగొనండి.",
  "s4":"ప్రతి చక్రంలో రెండుసార్లు దిశ మారుతుంది: 2 × {f} = {n}",
  "a4":"T = {T} ms; సెకనుకు {n} సార్లు",
  "und.ac":"ఏకాంతర (AC)","und.dc":"ఏకముఖ (DC)","und.peak":"శిఖరం {V0} V → Vᵣₘₛ = {V} V","und.w":"{P} W → R = {R} Ω",
  "c.ac":"AC: దిశ మారుతుంది","c.dc":"DC: ఒకే దిశ","c.elec":"లైసెన్స్ ఎలక్ట్రీషియన్ మాత్రమే"
 },
 ta:{
  "sw.mains":"வீட்டுச் சாக்கெட் {R} Ω (ஓம்: இது ஓட்டத்தை எவ்வளவு தடுக்கிறது) உள்ள ஹீட்டருக்கு {V} V (வோல்ட்: மின் தள்ளுவிசை) தருகிறது.","sw.phone":"கைப்பேசி மின்கலம் கைப்பேசிக்கு {V} V (வோல்ட்: மின் தள்ளுவிசை) தருகிறது. கைப்பேசி {R} Ω (ஓம்: இது ஓட்டத்தை எவ்வளவு தடுக்கிறது) போல் செயல்படுகிறது.","sw.inverter":"மின்வெட்டின்போது, இன்வெர்ட்டர் மின்கல ஆற்றலை {V} V (வோல்ட்) ஆக மாற்றி மின்விசிறிக்குத் தருகிறது. மின்விசிறியின் மின்தடை {R} Ω (ஓம்: இது ஓட்டத்தை எவ்வளவு தடுக்கிறது).","sw.alt":"கார் ஆல்டர்னேட்டர் (இயந்திரம் சுழற்றும் மின்னியற்றி) {V} V (வோல்ட்) உருவாக்குகிறது. சுமையின் மின்தடை {R} Ω (ஓம்: இது ஓட்டத்தை எவ்வளவு தடுக்கிறது).","sw.ac1":"இது <b>மாறுதிசை மின்னோட்டம் (AC)</b>: தள்ளுவிசை ரம்பம் போல முன்னும் பின்னும் திரும்பத் திரும்பத் திசை மாறுகிறது. மின்கலம் <b>நேர்திசை மின்னோட்டம் (DC)</b> தருகிறது: எப்போதும் ஒரே திசையில்.","sw.ac2":"இந்த ஊசலாட்டம் <b>உச்சம்</b> {V} × 1.414 = <b>{V0} V</b> வரை மேலே சென்று, பிறகு −{V0} V வரை கீழே வருகிறது, வினாடிக்கு {f} முறை ({f} Hz). எனவே மின்னோட்டம் ஒவ்வொரு வினாடியும் {rev} முறை திசை மாறுகிறது.","sw.ac3":"{V} V என்பது \"அதே வெப்பம்\" தரும் மதிப்பு: இது சுமையை {V} V DC போலவே சூடாக்கும். மின்னோட்டம் = {V} ÷ {R} = {I} A; திறன் = {V} × {V} ÷ {R} = <b>{P} W</b> (வாட்).","sw.dc1":"இது <b>நேர்திசை மின்னோட்டம் (DC)</b>: மின்கலம் போல தள்ளுவிசை நிலையானது, எப்போதும் ஒரே திசையில். வீட்டு மின் இணைப்பு <b>மாறுதிசை மின்னோட்டம் (AC)</b> தருகிறது, அது வினாடிக்குப் பலமுறை திசை மாறுகிறது.","sw.dc2":"மின்னோட்டம் = வோல்ட் ÷ ஓம் = {V} ÷ {R} = <b>{I} A</b> (ஆம்பியர்: எவ்வளவு மின்சாரம் பாய்கிறது), நிலையாக, ஒரே திசையில்.","sw.dc3":"திறன் = {V} × {V} ÷ {R} = <b>{P} W</b> (வாட்). DC இல் உச்சமும் நிலையான மதிப்பும் ஒன்றே: வரைபடம் ஒரு தட்டையான கோடு.","sw.safe":"வீட்டு மின் இணைப்பு அளவு மின்னழுத்தம் உயிரைப் பறிக்கும்: சாக்கெட்டுகளை ஒருபோதும் திறக்காதீர்கள், கம்பிகளைத் தொடாதீர்கள். மின் இணைப்பு வேலையை உரிமம் பெற்ற மின் பணியாளர் மட்டுமே செய்ய வேண்டும்.","sw.tryAC":"முயன்று பாருங்கள்: வழங்கலை DC க்கு மாற்றி, அலை தட்டையான கோடாக மாறுவதைப் பாருங்கள்.","sw.tryDC":"முயன்று பாருங்கள்: வழங்கலை AC க்கு மாற்றி, தட்டையான கோடு அலையாக மாறுவதைப் பாருங்கள்.",
  "name":"மாறுதிசை, நேர்திசை மின்னோட்டம், இருமடி சராசரி மூல மதிப்புகள்",
  "fsub":"AC முன்னும் பின்னும் மாறும்; DC ஒரே திசையில் பாயும். Vᵣₘₛ உள்ள AC, அதே மின்னழுத்த DC அளவு வெப்பம் தரும்; V₀ (உச்சம்) = √2 × Vᵣₘₛ",
  "idea":"நேர்திசை மின்னோட்டம் (DC) மின்கலம் போல நிலையான மின்னழுத்தத்தில் ஒரே திசையில் பாய்கிறது. மாறுதிசை மின்னோட்டம் (AC) வீட்டு மின்சாரம் போல வினாடிக்குப் பலமுறை திசை மாறுகிறது. அதன் இருமடி சராசரி மூல மதிப்பு என்பது அதே வெப்பம் தரும் நிலையான DC மின்னழுத்தம்.",
  "p.mode":"மின் வழங்கல் வகை","p.V":"மின்னழுத்தம் (AC இல் Vᵣₘₛ)","p.f":"அதிர்வெண் f","p.R":"சுமை மின்தடை R",
  "ex.mains":"🔌 வீட்டு மின் இணைப்பு (230 V / 120 V)","ex.phone":"📱 கைப்பேசி மின்கலம் (DC)","ex.inverter":"🔋 மின்வெட்டின்போது வீட்டு இன்வெர்ட்டர்","ex.alt":"🚗 கார் ஆல்டர்னேட்டர்",
  "v.mode":"வழங்கல்","m.ac":"மாறுதிசை மின்னோட்டம் (AC)","m.dc":"நேர்திசை மின்னோட்டம் (DC)","v.Vr":"இருமடி சராசரி மூல மின்னழுத்தம் Vᵣₘₛ","v.Vd":"நிலையான மின்னழுத்தம் V","v.V0":"உச்ச மின்னழுத்தம் V₀","v.f":"அதிர்வெண்","v.oneway":"0 Hz (ஒரே திசை)","v.I":"மின்னோட்டம் I","v.P":"திறன் P",
  "t1.ac":"மின்னழுத்தம் வினாடிக்கு {f} முறை +{V0} V க்கும் −{V0} V க்கும் இடையே மாறுகிறது. அதன் இருமடி சராசரி மூல மதிப்பு {V} V, {R} Ω சுமையை {V} V DC போலவே சூடாக்கும்: P = {P} W.",
  "t1.dc":"{V} V DC வழங்கல் மின்னோட்டத்தை ஒரே திசையில், நிலையான அளவில் தள்ளுகிறது: I = {I} A, P = {P} W.",
  "t2.ac":"Vᵣₘₛ = V₀ ÷ √2 ≈ 0.707 V₀. ஒரு சுழற்சிக்கு {T} ms ஆகிறது; மின்னோட்டம் வினாடிக்கு {rev} முறை திசை மாறுகிறது.",
  "t2.dc":"DC இல் உச்ச மதிப்பும் நிலையான மதிப்பும் ஒன்றே, எனவே √2 இல்லை. வரைபடம் அலை அல்ல, தட்டையான கோடு.",
  "t3":"கேளுங்கள்: {V} V இருமடி சராசரி மூல AC இன் உச்சம் என்ன? ({pk} V. வெப்பம் V² ஐச் சார்ந்தது; ஒரு சுழற்சியில் V² இன் சராசரி V₀² இல் பாதி.)",
  "t4.mains":"இந்தியாவில் வீடுகளுக்குச் சுமார் 230 V, 50 Hz; அமெரிக்காவில் சுமார் 120 V, 60 Hz கிடைக்கிறது. வீட்டு மின்சாரம் உயிரைப் பறிக்கும்: பிளக் துளைகளைத் திறக்கவோ கம்பிகளைத் தொடவோ கூடாது. கம்பி இணைப்பு வேலை அனைத்தும் உரிமம் பெற்ற மின் பணியாளர் மட்டுமே செய்ய வேண்டும்.",
  "t4.phone":"கைப்பேசி மின்கலம் சுமார் 3.7 V DC தருகிறது. சார்ஜர் வீட்டு AC ஐக் குறைந்த மின்னழுத்த DC ஆக மாற்றுகிறது; ஏனெனில் மின்கலம் ஒரே திசை மின்னோட்டத்தால் மட்டுமே மின்னேறும்.",
  "t4.inverter":"வீட்டு இன்வெர்ட்டர் 12 V மின்கலத்தில் (DC) ஆற்றலைச் சேமித்து, மின்வெட்டின்போது மின்விசிறி, விளக்குகளுக்காக 230 V AC ஆக மாற்றுகிறது. அதைப் பொருத்துவது உரிமம் பெற்ற மின் பணியாளரின் வேலை.",
  "t4.alt":"கார் ஆல்டர்னேட்டர் இயந்திரத்துடன் சுழன்று AC உருவாக்குகிறது. உள்ளே உள்ள டையோடுகள் அதைச் சுமார் 14 V DC ஆக மாற்றி 12 V மின்கலத்தை மின்னேற்றுகின்றன.",
  "q1a":"பலகையில்: {V} V இருமடி சராசரி மூல, {f} Hz AC வழங்கல் {R} Ω சுமையை இயக்குகிறது. உச்ச மின்னழுத்தம், மின்னோட்டம், திறன் காண்க.",
  "q1d":"பலகையில்: {V} V DC வழங்கல் {R} Ω சுமையை இயக்குகிறது. மின்னோட்டம், திறன் காண்க.",
  "q2":"ஒரு வழங்கல் {V} V இருமடி சராசரி மூல மதிப்புடையது. அதன் உச்ச மின்னழுத்தம் என்ன?",
  "q3":"{R} Ω ஹீட்டர் {V} V இருமடி சராசரி மூல வழங்கலில் இயங்குகிறது. அது எவ்வளவு திறன் எடுக்கிறது? அதே மின்னழுத்த DC அதே திறனைத் தருமா?",
  "s3":"ஒரே மதிப்புள்ள AC யும் DC யும் சமமாகச் சூடாக்கும்படி இருமடி சராசரி மூல மதிப்பு வரையறுக்கப்பட்டுள்ளது",
  "a3":"P = {P} W, ஆம்: DC இலும் அதே",
  "q4":"ஒரு AC வழங்கலின் அதிர்வெண் {f} Hz. அதன் அலைவுநேரத்தையும், மின்னோட்டம் வினாடிக்கு எத்தனை முறை திசை மாறுகிறது என்பதையும் காண்க.",
  "s4":"ஒவ்வொரு சுழற்சியிலும் இருமுறை திசை மாறும்: 2 × {f} = {n}",
  "a4":"T = {T} ms; வினாடிக்கு {n} முறை",
  "und.ac":"மாறுதிசை (AC)","und.dc":"நேர்திசை (DC)","und.peak":"உச்சம் {V0} V → Vᵣₘₛ = {V} V","und.w":"{P} W → R = {R} Ω",
  "c.ac":"AC: திசை மாறும்","c.dc":"DC: ஒரே திசை","c.elec":"உரிமம் பெற்ற மின் பணியாளர் மட்டும்"
 },
 kn:{
  "sw.mains":"ಮನೆಯ ಸಾಕೆಟ್ {R} Ω (ಓಮ್: ಇದು ಹರಿವನ್ನು ಎಷ್ಟು ತಡೆಯುತ್ತದೆ) ಇರುವ ಹೀಟರ್‌ಗೆ {V} V (ವೋಲ್ಟ್: ವಿದ್ಯುತ್ ತಳ್ಳುವಿಕೆ) ಕೊಡುತ್ತದೆ.","sw.phone":"ಫೋನ್ ಬ್ಯಾಟರಿ ಫೋನ್‌ಗೆ {V} V (ವೋಲ್ಟ್: ವಿದ್ಯುತ್ ತಳ್ಳುವಿಕೆ) ಕೊಡುತ್ತದೆ. ಫೋನ್ {R} Ω (ಓಮ್: ಇದು ಹರಿವನ್ನು ಎಷ್ಟು ತಡೆಯುತ್ತದೆ) ನಂತೆ ವರ್ತಿಸುತ್ತದೆ.","sw.inverter":"ವಿದ್ಯುತ್ ಕಡಿತದಲ್ಲಿ, ಇನ್ವರ್ಟರ್ ಬ್ಯಾಟರಿಯ ಶಕ್ತಿಯನ್ನು {V} V (ವೋಲ್ಟ್) ಆಗಿ ಬದಲಿಸಿ ಫ್ಯಾನ್‌ಗೆ ಕೊಡುತ್ತದೆ. ಫ್ಯಾನ್‌ನ ರೋಧ {R} Ω (ಓಮ್: ಇದು ಹರಿವನ್ನು ಎಷ್ಟು ತಡೆಯುತ್ತದೆ).","sw.alt":"ಕಾರಿನ ಆಲ್ಟರ್ನೇಟರ್ (ಎಂಜಿನ್ ತಿರುಗಿಸುವ ಜನರೇಟರ್) {V} V (ವೋಲ್ಟ್) ಉತ್ಪಾದಿಸುತ್ತದೆ. ಲೋಡ್‌ನ ರೋಧ {R} Ω (ಓಮ್: ಇದು ಹರಿವನ್ನು ಎಷ್ಟು ತಡೆಯುತ್ತದೆ).","sw.ac1":"ಇದು <b>ಪರ್ಯಾಯ ವಿದ್ಯುತ್ (AC)</b>: ತಳ್ಳುವಿಕೆ ಗರಗಸದಂತೆ ಮುಂದೆ ಹಿಂದೆ ಮತ್ತೆ ಮತ್ತೆ ದಿಕ್ಕು ಬದಲಿಸುತ್ತದೆ. ಬ್ಯಾಟರಿ <b>ನೇರ ವಿದ್ಯುತ್ (DC)</b> ಕೊಡುತ್ತದೆ: ಯಾವಾಗಲೂ ಒಂದೇ ದಿಕ್ಕಿನಲ್ಲಿ.","sw.ac2":"ಈ ಏರಿಳಿತ <b>ಗರಿಷ್ಠ</b> {V} × 1.414 = <b>{V0} V</b> ವರೆಗೆ ಮೇಲೆ ಹೋಗಿ, ನಂತರ −{V0} V ವರೆಗೆ ಕೆಳಗೆ ಬರುತ್ತದೆ, ಸೆಕೆಂಡಿಗೆ {f} ಬಾರಿ ({f} Hz). ಆದ್ದರಿಂದ ವಿದ್ಯುತ್ ಪ್ರವಾಹ ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ {rev} ಬಾರಿ ದಿಕ್ಕು ಬದಲಿಸುತ್ತದೆ.","sw.ac3":"{V} V ಎಂಬುದು \"ಅಷ್ಟೇ ಶಾಖ\" ಕೊಡುವ ಮೌಲ್ಯ: ಇದು ಲೋಡ್ ಅನ್ನು {V} V DC ಯಂತೆಯೇ ಬಿಸಿ ಮಾಡುತ್ತದೆ. ಪ್ರವಾಹ = {V} ÷ {R} = {I} A; ಸಾಮರ್ಥ್ಯ = {V} × {V} ÷ {R} = <b>{P} W</b> (ವ್ಯಾಟ್).","sw.dc1":"ಇದು <b>ನೇರ ವಿದ್ಯುತ್ (DC)</b>: ಬ್ಯಾಟರಿಯಂತೆ ತಳ್ಳುವಿಕೆ ಸ್ಥಿರವಾಗಿದ್ದು ಯಾವಾಗಲೂ ಒಂದೇ ದಿಕ್ಕಿನಲ್ಲಿರುತ್ತದೆ. ಮನೆಯ ಸರಬರಾಜು <b>ಪರ್ಯಾಯ ವಿದ್ಯುತ್ (AC)</b> ಕೊಡುತ್ತದೆ, ಅದು ಸೆಕೆಂಡಿಗೆ ಹಲವು ಬಾರಿ ದಿಕ್ಕು ಬದಲಿಸುತ್ತದೆ.","sw.dc2":"ಪ್ರವಾಹ = ವೋಲ್ಟ್ ÷ ಓಮ್ = {V} ÷ {R} = <b>{I} A</b> (ಆಂಪಿಯರ್: ಎಷ್ಟು ವಿದ್ಯುತ್ ಹರಿಯುತ್ತದೆ), ಸ್ಥಿರವಾಗಿ, ಒಂದೇ ದಿಕ್ಕಿನಲ್ಲಿ.","sw.dc3":"ಸಾಮರ್ಥ್ಯ = {V} × {V} ÷ {R} = <b>{P} W</b> (ವ್ಯಾಟ್). DC ಯಲ್ಲಿ ಗರಿಷ್ಠ ಮತ್ತು ಸ್ಥಿರ ಮೌಲ್ಯ ಒಂದೇ: ಗ್ರಾಫ್ ಒಂದು ಚಪ್ಪಟೆ ರೇಖೆ.","sw.safe":"ಮನೆಯ ಸರಬರಾಜಿನಷ್ಟು ವೋಲ್ಟೇಜ್ ಪ್ರಾಣ ತೆಗೆಯಬಹುದು: ಸಾಕೆಟ್‌ಗಳನ್ನು ಎಂದಿಗೂ ತೆರೆಯಬೇಡಿ, ತಂತಿಗಳನ್ನು ಮುಟ್ಟಬೇಡಿ. ವೈರಿಂಗ್ ಕೆಲಸವನ್ನು ಪರವಾನಗಿ ಇರುವ ಎಲೆಕ್ಟ್ರಿಷಿಯನ್ ಮಾತ್ರ ಮಾಡಬೇಕು.","sw.tryAC":"ಪ್ರಯತ್ನಿಸಿ: ಸರಬರಾಜನ್ನು DC ಗೆ ಬದಲಿಸಿ, ಅಲೆ ಚಪ್ಪಟೆ ರೇಖೆಯಾಗುವುದನ್ನು ನೋಡಿ.","sw.tryDC":"ಪ್ರಯತ್ನಿಸಿ: ಸರಬರಾಜನ್ನು AC ಗೆ ಬದಲಿಸಿ, ಚಪ್ಪಟೆ ರೇಖೆ ಅಲೆಯಾಗುವುದನ್ನು ನೋಡಿ.",
  "name":"ಪರ್ಯಾಯ ಮತ್ತು ನೇರ ವಿದ್ಯುತ್, ವರ್ಗ ಸರಾಸರಿ ಮೂಲ ಮೌಲ್ಯಗಳು",
  "fsub":"AC ಮುಂದೆ-ಹಿಂದೆ ಬದಲಾಗುತ್ತದೆ; DC ಒಂದೇ ದಿಕ್ಕಿನಲ್ಲಿ ಹರಿಯುತ್ತದೆ. Vᵣₘₛ ಇರುವ AC, ಅದೇ ವೋಲ್ಟೇಜ್‌ನ DC ಯಷ್ಟೇ ಶಾಖ ಕೊಡುತ್ತದೆ; V₀ (ಗರಿಷ್ಠ) = √2 × Vᵣₘₛ",
  "idea":"ನೇರ ವಿದ್ಯುತ್ ಪ್ರವಾಹ (DC) ಬ್ಯಾಟರಿಯಂತೆ ಸ್ಥಿರ ವೋಲ್ಟೇಜ್‌ನಲ್ಲಿ ಒಂದೇ ದಿಕ್ಕಿನಲ್ಲಿ ಹರಿಯುತ್ತದೆ. ಪರ್ಯಾಯ ವಿದ್ಯುತ್ ಪ್ರವಾಹ (AC) ಮನೆಯ ವಿದ್ಯುತ್ತಿನಂತೆ ಸೆಕೆಂಡಿಗೆ ಹಲವು ಬಾರಿ ದಿಕ್ಕು ಬದಲಿಸುತ್ತದೆ. ಅದರ ವರ್ಗ ಸರಾಸರಿ ಮೂಲ ಮೌಲ್ಯ ಎಂದರೆ ಅಷ್ಟೇ ಶಾಖ ಕೊಡುವ ಸ್ಥಿರ DC ವೋಲ್ಟೇಜ್.",
  "p.mode":"ಸರಬರಾಜಿನ ಬಗೆ","p.V":"ವೋಲ್ಟೇಜ್ (AC ಯಲ್ಲಿ Vᵣₘₛ)","p.f":"ಆವೃತ್ತಿ f","p.R":"ಲೋಡ್ ರೋಧ R",
  "ex.mains":"🔌 ಮನೆಯ ವಿದ್ಯುತ್ ಸರಬರಾಜು (230 V / 120 V)","ex.phone":"📱 ಫೋನ್ ಬ್ಯಾಟರಿ (DC)","ex.inverter":"🔋 ವಿದ್ಯುತ್ ಕಡಿತದಲ್ಲಿ ಮನೆಯ ಇನ್ವರ್ಟರ್","ex.alt":"🚗 ಕಾರಿನ ಆಲ್ಟರ್ನೇಟರ್",
  "v.mode":"ಸರಬರಾಜು","m.ac":"ಪರ್ಯಾಯ ವಿದ್ಯುತ್ (AC)","m.dc":"ನೇರ ವಿದ್ಯುತ್ (DC)","v.Vr":"ವರ್ಗ ಸರಾಸರಿ ಮೂಲ ವೋಲ್ಟೇಜ್ Vᵣₘₛ","v.Vd":"ಸ್ಥಿರ ವೋಲ್ಟೇಜ್ V","v.V0":"ಗರಿಷ್ಠ ವೋಲ್ಟೇಜ್ V₀","v.f":"ಆವೃತ್ತಿ","v.oneway":"0 Hz (ಒಂದೇ ದಿಕ್ಕು)","v.I":"ಪ್ರವಾಹ I","v.P":"ಸಾಮರ್ಥ್ಯ P",
  "t1.ac":"ವೋಲ್ಟೇಜ್ ಸೆಕೆಂಡಿಗೆ {f} ಬಾರಿ +{V0} V ಮತ್ತು −{V0} V ನಡುವೆ ಬದಲಾಗುತ್ತದೆ. ಅದರ ವರ್ಗ ಸರಾಸರಿ ಮೂಲ ಮೌಲ್ಯ {V} V, {R} Ω ಲೋಡ್ ಅನ್ನು {V} V DC ಯಂತೆಯೇ ಬಿಸಿ ಮಾಡುತ್ತದೆ: P = {P} W.",
  "t1.dc":"{V} V DC ಸರಬರಾಜು ಪ್ರವಾಹವನ್ನು ಒಂದೇ ದಿಕ್ಕಿನಲ್ಲಿ, ಸ್ಥಿರ ಮೌಲ್ಯದಲ್ಲಿ ತಳ್ಳುತ್ತದೆ: I = {I} A, P = {P} W.",
  "t2.ac":"Vᵣₘₛ = V₀ ÷ √2 ≈ 0.707 V₀. ಒಂದು ಚಕ್ರಕ್ಕೆ {T} ms ಬೇಕು; ಪ್ರವಾಹ ಸೆಕೆಂಡಿಗೆ {rev} ಬಾರಿ ದಿಕ್ಕು ಬದಲಿಸುತ್ತದೆ.",
  "t2.dc":"DC ಯಲ್ಲಿ ಗರಿಷ್ಠ ಮತ್ತು ಸ್ಥಿರ ಮೌಲ್ಯಗಳು ಒಂದೇ, ಆದ್ದರಿಂದ √2 ಇಲ್ಲ. ನಕ್ಷೆ ತರಂಗವಲ್ಲ, ಸಮತಟ್ಟಾದ ರೇಖೆ.",
  "t3":"ಕೇಳಿ: {V} V ವರ್ಗ ಸರಾಸರಿ ಮೂಲ AC ಯ ಗರಿಷ್ಠ ಎಷ್ಟು? ({pk} V. ಶಾಖ V² ಮೇಲೆ ಅವಲಂಬಿತ; ಒಂದು ಚಕ್ರದಲ್ಲಿ V² ನ ಸರಾಸರಿ V₀² ನ ಅರ್ಧ.)",
  "t4.mains":"ಭಾರತದಲ್ಲಿ ಮನೆಗಳಿಗೆ ಸುಮಾರು 230 V, 50 Hz; ಅಮೆರಿಕದಲ್ಲಿ ಸುಮಾರು 120 V, 60 Hz ಬರುತ್ತದೆ. ಮನೆಯ ವಿದ್ಯುತ್ ಪ್ರಾಣಾಪಾಯಕಾರಿ: ಸಾಕೆಟ್ ತೆರೆಯಬೇಡಿ, ತಂತಿಗಳನ್ನು ಮುಟ್ಟಬೇಡಿ. ತಂತಿ ಜೋಡಣೆಯ ಯಾವುದೇ ಕೆಲಸ ಪರವಾನಗಿ ಹೊಂದಿದ ಎಲೆಕ್ಟ್ರಿಷಿಯನ್ ಮಾತ್ರ ಮಾಡಬೇಕು.",
  "t4.phone":"ಫೋನ್ ಬ್ಯಾಟರಿ ಸುಮಾರು 3.7 V DC ಕೊಡುತ್ತದೆ. ಚಾರ್ಜರ್ ಮನೆಯ AC ಯನ್ನು ಕಡಿಮೆ ವೋಲ್ಟೇಜ್‌ನ DC ಗೆ ಬದಲಿಸುತ್ತದೆ, ಏಕೆಂದರೆ ಬ್ಯಾಟರಿ ಒಂದೇ ದಿಕ್ಕಿನ ಪ್ರವಾಹದಿಂದ ಮಾತ್ರ ಚಾರ್ಜ್ ಆಗುತ್ತದೆ.",
  "t4.inverter":"ಮನೆಯ ಇನ್ವರ್ಟರ್ 12 V ಬ್ಯಾಟರಿಯಲ್ಲಿ (DC) ಶಕ್ತಿ ಸಂಗ್ರಹಿಸಿ, ವಿದ್ಯುತ್ ಕಡಿತವಾದಾಗ ಫ್ಯಾನ್, ದೀಪಗಳಿಗಾಗಿ 230 V AC ಗೆ ಬದಲಿಸುತ್ತದೆ. ಅದನ್ನು ಅಳವಡಿಸುವುದು ಪರವಾನಗಿ ಹೊಂದಿದ ಎಲೆಕ್ಟ್ರಿಷಿಯನ್ ಕೆಲಸ.",
  "t4.alt":"ಕಾರಿನ ಆಲ್ಟರ್ನೇಟರ್ ಎಂಜಿನ್ ಜೊತೆ ತಿರುಗಿ AC ತಯಾರಿಸುತ್ತದೆ. ಒಳಗಿನ ಡಯೋಡ್‌ಗಳು ಅದನ್ನು ಸುಮಾರು 14 V DC ಗೆ ಬದಲಿಸಿ 12 V ಬ್ಯಾಟರಿಯನ್ನು ಚಾರ್ಜ್ ಮಾಡುತ್ತವೆ.",
  "q1a":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: {V} V ವರ್ಗ ಸರಾಸರಿ ಮೂಲ, {f} Hz AC ಸರಬರಾಜು {R} Ω ಲೋಡ್ ಅನ್ನು ನಡೆಸುತ್ತದೆ. ಗರಿಷ್ಠ ವೋಲ್ಟೇಜ್, ಪ್ರವಾಹ ಮತ್ತು ಸಾಮರ್ಥ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1d":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: {V} V DC ಸರಬರಾಜು {R} Ω ಲೋಡ್ ಅನ್ನು ನಡೆಸುತ್ತದೆ. ಪ್ರವಾಹ ಮತ್ತು ಸಾಮರ್ಥ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"ಒಂದು ಸರಬರಾಜು {V} V ವರ್ಗ ಸರಾಸರಿ ಮೂಲ ಮೌಲ್ಯದ್ದು. ಅದರ ಗರಿಷ್ಠ ವೋಲ್ಟೇಜ್ ಎಷ್ಟು?",
  "q3":"{R} Ω ಹೀಟರ್ {V} V ವರ್ಗ ಸರಾಸರಿ ಮೂಲ ಸರಬರಾಜಿನಲ್ಲಿ ನಡೆಯುತ್ತದೆ. ಅದು ಎಷ್ಟು ಸಾಮರ್ಥ್ಯ ಬಳಸುತ್ತದೆ? ಅದೇ ವೋಲ್ಟೇಜ್‌ನ DC ಅಷ್ಟೇ ಸಾಮರ್ಥ್ಯ ಕೊಡುತ್ತದೆಯೇ?",
  "s3":"ಒಂದೇ ಮೌಲ್ಯದ AC ಮತ್ತು DC ಸಮಾನವಾಗಿ ಬಿಸಿ ಮಾಡುವಂತೆ ವರ್ಗ ಸರಾಸರಿ ಮೂಲ ಮೌಲ್ಯವನ್ನು ವ್ಯಾಖ್ಯಾನಿಸಲಾಗಿದೆ",
  "a3":"P = {P} W, ಹೌದು: DC ಯಲ್ಲೂ ಅಷ್ಟೇ",
  "q4":"ಒಂದು AC ಸರಬರಾಜಿನ ಆವೃತ್ತಿ {f} Hz. ಅದರ ಆವರ್ತ ಕಾಲ ಮತ್ತು ಪ್ರವಾಹ ಸೆಕೆಂಡಿಗೆ ಎಷ್ಟು ಬಾರಿ ದಿಕ್ಕು ಬದಲಿಸುತ್ತದೆ ಎಂದು ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s4":"ಪ್ರತಿ ಚಕ್ರದಲ್ಲಿ ಎರಡು ಬಾರಿ ದಿಕ್ಕು ಬದಲಾಗುತ್ತದೆ: 2 × {f} = {n}",
  "a4":"T = {T} ms; ಸೆಕೆಂಡಿಗೆ {n} ಬಾರಿ",
  "und.ac":"ಪರ್ಯಾಯ (AC)","und.dc":"ನೇರ (DC)","und.peak":"ಗರಿಷ್ಠ {V0} V → Vᵣₘₛ = {V} V","und.w":"{P} W → R = {R} Ω",
  "c.ac":"AC: ದಿಕ್ಕು ಬದಲಾಗುತ್ತದೆ","c.dc":"DC: ಒಂದೇ ದಿಕ್ಕು","c.elec":"ಪರವಾನಗಿ ಎಲೆಕ್ಟ್ರಿಷಿಯನ್ ಮಾತ್ರ"
 }
},
kw:{
  en:{law:["alternating current","direct current","ac vs dc","ac or dc"," rms ","root mean square","peak voltage","mains frequency"],
    ex:{mains:["mains","house supply","home supply","wall socket","socket","heater"],phone:["phone battery","mobile battery","lithium","battery"],inverter:["inverter","power cut","power outage","backup"],alt:["alternator","car","engine"]},
    param:{V:["voltage"],f:["frequency"],R:["resistance"]},acb:["alternating current","direct current"," rms ","root mean square","ac vs dc"],acw:[" ac ","alternating"," a.c."],dcw:[" dc ","direct current"," d.c."],peak:["peak","amplitude"]},
  es:{law:["corriente alterna","corriente continua","valor eficaz","voltaje pico","frecuencia de la red"],
    ex:{mains:["red eléctrica","red de la casa","enchufe","calentador"],phone:["batería del celular","batería del móvil","batería","pila"],inverter:["inversor","apagón","corte de luz"],alt:["alternador","coche","carro","motor"]},
    param:{V:["voltaje","tensión"],f:["frecuencia"],R:["resistencia"]},acb:["corriente alterna","corriente continua","valor eficaz","eficaces"],acw:["alterna"],dcw:["continua"],peak:["pico","amplitud"]},
  hi:{law:["प्रत्यावर्ती","दिष्ट धारा","वर्ग-माध्य-मूल","वर्ग माध्य मूल","शिखर वोल्टता"],
    ex:{mains:["घर की बिजली","घरेलू बिजली","सॉकेट","मेन्स","घर की प्रत्यावर्ती","हीटर"],phone:["फोन की बैटरी","मोबाइल की बैटरी","बैटरी"],inverter:["इन्वर्टर","इनवर्टर","बिजली कट"],alt:["अल्टरनेटर","कार","इंजन"]},
    param:{V:["वोल्टता","वोल्टेज"],f:["आवृत्ति"],R:["प्रतिरोध"]},acb:["प्रत्यावर्ती","दिष्ट धारा","वर्ग-माध्य-मूल","वर्ग माध्य मूल","इन्वर्टर","इनवर्टर","अल्टरनेटर"],acw:["प्रत्यावर्ती"],dcw:["दिष्ट"],peak:["शिखर"]},
  te:{law:["ఏకాంతర","ఏకముఖ","వర్గ మధ్యమ మూల","శిఖర వోల్టేజి"],
    ex:{mains:["ఇంటి విద్యుత్","సాకెట్","మెయిన్స్","హీటర్"],phone:["ఫోన్ బ్యాటరీ","మొబైల్ బ్యాటరీ","బ్యాటరీ"],inverter:["ఇన్వర్టర్","కరెంటు పోయి"],alt:["ఆల్టర్నేటర్","కారు","ఇంజిన్"]},
    param:{V:["వోల్టేజి","వోల్టేజ్"],f:["పౌనఃపున్యం"],R:["నిరోధం"]},acb:["ఏకాంతర","ఏకముఖ","వర్గ మధ్యమ మూల","ఇన్వర్టర్","ఆల్టర్నేటర్"],acw:["ఏకాంతర"],dcw:["ఏకముఖ"],peak:["శిఖర"]},
  ta:{law:["மாறுதிசை","நேர்திசை","இருமடி சராசரி மூல","உச்ச மின்னழுத்த"],
    ex:{mains:["வீட்டு மின்","மின் இணைப்பு","பிளக்","ஹீட்டர்"],phone:["கைப்பேசி மின்கல","மொபைல் பேட்டரி","பேட்டரி","மின்கல"],inverter:["இன்வெர்ட்டர்","மின்வெட்டு"],alt:["ஆல்டர்னேட்டர்","கார்","இயந்திர"]},
    param:{V:["மின்னழுத்த"],f:["அதிர்வெண்"],R:["மின்தடை"]},acb:["மாறுதிசை","நேர்திசை","இருமடி சராசரி மூல","இன்வெர்ட்டர்","ஆல்டர்னேட்டர்"],acw:["மாறுதிசை"],dcw:["நேர்திசை"],peak:["உச்ச"]},
  kn:{law:["ಪರ್ಯಾಯ ವಿದ್ಯುತ್","ನೇರ ವಿದ್ಯುತ್","ವರ್ಗ ಸರಾಸರಿ ಮೂಲ","ಗರಿಷ್ಠ ವೋಲ್ಟೇಜ್"],
    ex:{mains:["ಮನೆಯ ವಿದ್ಯುತ್","ಸಾಕೆಟ್","ಮೇನ್ಸ್","ಹೀಟರ್"],phone:["ಫೋನ್ ಬ್ಯಾಟರಿ","ಮೊಬೈಲ್ ಬ್ಯಾಟರಿ","ಬ್ಯಾಟರಿ"],inverter:["ಇನ್ವರ್ಟರ್","ವಿದ್ಯುತ್ ಕಡಿತ"],alt:["ಆಲ್ಟರ್ನೇಟರ್","ಕಾರಿನ","ಎಂಜಿನ್"]},
    param:{V:["ವೋಲ್ಟೇಜ್"],f:["ಆವೃತ್ತಿ"],R:["ರೋಧ"]},acb:["ಪರ್ಯಾಯ ವಿದ್ಯುತ್","ನೇರ ವಿದ್ಯುತ್","ವರ್ಗ ಸರಾಸರಿ ಮೂಲ","ಇನ್ವರ್ಟರ್","ಆಲ್ಟರ್ನೇಟರ್"],acw:["ಪರ್ಯಾಯ"],dcw:["ನೇರ ವಿದ್ಯುತ್"],peak:["ಗರಿಷ್ಠ"]}
}
});
})(window.TB);
