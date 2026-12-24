// Transformers — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='transformer', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
// turn counts are read here (the shared parser has no "turns" kind): the first is the primary, the second the secondary
const TURNS_RE=/(\d+(?:\.\d+)?)\s*(turns?|vueltas|espiras|फेरे|फेरों|చుట్ల|చుట్టు|சுற்று|ಸುತ್ತು)/g;
TB.topic({
id:ID, subj:'phy', ord:13.2, short:"Vs ÷ Vp = Ns ÷ Np",
hint:["volt","amp"],
route:[{re:'transformer|transformador|step[- ]?(up|down)|ट्रांसफ़?ार्मर|परिणामित्र|ట్రాన్స్‌?ఫార్మర్|மின்மாற்றி|ಟ್ರಾನ್ಸ್‌?ಫಾರ್ಮರ್|ಪರಿವರ್ತಕ', kw:'tb', s:12}],   // beats induction's "turns/coil" boost and Ohm's "charger"
formula:'V<sub>s</sub> ÷ V<sub>p</sub> = N<sub>s</sub> ÷ N<sub>p</sub>',
params:{ Vp:{l:'p.Vp',u:'V',min:1,max:25000,step:1,kind:'volt'}, Np:{l:'p.Np',u:'',min:10,max:5000,step:10}, Ns:{l:'p.Ns',u:'',min:1,max:20000,step:1}, Ip:{l:'p.Ip',u:'A',min:0.01,max:100,step:0.01,kind:'amp'} },
examples:[
  {id:'charger',set:{Vp:230,Np:2300,Ns:50,Ip:0.05}},
  {id:'station',set:{Vp:25000,Np:1000,Ns:16000,Ip:100}},
  {id:'doorbell',set:{Vp:230,Np:1150,Ns:60,Ip:0.05}},
  {id:'welder',set:{Vp:230,Np:230,Ns:40,Ip:20}}
],
calc(p){ const k=p.Ns/p.Np, Vs=p.Vp*k, Is=p.Ip/k; return {k,Vs,Is,P:p.Vp*p.Ip,type:Math.abs(k-1)<1e-9?'same':k>1?'up':'down'}; },
vals(p,r,ex){ return [[tx('v.Vs'),fmt(r.Vs)+' V'],[tx('v.k'),'× '+fmt(r.k,3)],[tx('v.type'),tx('ty.'+r.type)],[tx('v.Is'),fmt(r.Is)+' A'],[tx('v.P'),fmt(r.P)+' W']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const Vp=fmt(p.Vp), Np=fmt(p.Np), Ns=fmt(p.Ns), Vs=fmt(r.Vs), Ip=fmt(p.Ip), Is=fmt(r.Is), P=fmt(r.P), pr=s=>+String(s).replace(/,/g,''), out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const id=['charger','station','doorbell','welder'].includes(ex.id)?ex.id:'charger';
  out.push(S('ex_'+id,{Vp})+' '+S('coils',{Np,Ns}));
  out.push(S('idea',{ac:'AC'}));
  out.push(S('out_'+r.type,{Vp,Ns,Np,Vs}));
  out.push(r.type==='same'?S('same'):S(r.type==='up'?'pwUp':'pwDown',{Vp,Ip,P,Vs,eq:Math.abs(pr(P)/pr(Vs)-pr(Is))<=pr(Is)*1e-9+1e-9?'=':'≈',Is}));
  out.push(id==='charger'?S(r.Vs<=12?'chOk':'chHi',{Vs})+' '+S('chMains'):id==='doorbell'?S(r.Vs<=50?'doorOk':'doorHi',{Vs})+' '+S('doorMains'):S('x_'+id));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const v={Vp:fmt(p.Vp),Np:fmt(p.Np),Ns:fmt(p.Ns),Vs:fmt(r.Vs),k:fmt(r.k,3),kk:fmt(1/r.k,3),Ip:fmt(p.Ip),Is:fmt(r.Is),P:fmt(r.P)};
  return [tx('t1',v), tx('t2'+r.type,v), tx('t3'), tx('t4.'+ex.id,v)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const done=t>=999, tt=done?0:t, ink=THEME.ink;
  // iron core
  const L=330, R=630, T=170, B=400, w=50;
  c.fillStyle='#78909c'; c.fillRect(L,T,R-L,w); c.fillRect(L,B-w,R-L,w); c.fillRect(L,T,w,B-T); c.fillRect(R-w,T,w,B-T);
  c.strokeStyle='rgba(0,0,0,0.25)'; c.lineWidth=1; for(let i=1;i<6;i++){ c.strokeRect(L+i*4,T+i*4,R-L-i*8,B-T-i*8); }
  // changing magnetic flux in the core (alternates direction)
  const ph=Math.sin(tt*3), off=done?0:-tt*60; c.save(); c.setLineDash([14,12]); c.lineDashOffset=off*Math.sign(ph||1); c.strokeStyle=THEME.gold; c.globalAlpha=0.35+0.6*Math.abs(ph); c.lineWidth=4;
  c.strokeRect(L+w/2,T+w/2,R-L-w,B-T-w); c.restore();
  label(c,tx('c.flux'),(L+R)/2,T+w/2+34,THEME.gold,13);
  // coils: loops drawn ∝ log(turns)
  const coil=(x,N,col)=>{ const n=clamp(Math.round(2+Math.log10(N)*3),2,14), top=T+w+12, h=B-w-12-top, gap=h/n;
    c.strokeStyle=col; c.lineWidth=5; for(let i=0;i<n;i++){ c.beginPath(); c.ellipse(x,top+i*gap+gap/2,w/2+14,7,0,0,Math.PI); c.stroke(); }
    c.lineWidth=3; c.globalAlpha=0.5; for(let i=0;i<n;i++){ c.beginPath(); c.ellipse(x,top+i*gap+gap/2,w/2+14,7,0,Math.PI,2*Math.PI); c.stroke(); } c.globalAlpha=1; };
  coil(L+w/2,p.Np,'#e65100'); coil(R-w/2,p.Ns,'#1e88e5');
  label(c,'Np = '+fmt(p.Np),L+w/2,B+26,'#ff8a50',15); label(c,'Ns = '+fmt(p.Ns),R-w/2,B+26,'#64b5f6',15);
  // wires to the meters
  c.strokeStyle=THEME.muted; c.lineWidth=3; c.beginPath(); c.moveTo(L+w/2-30,T+w+16); c.lineTo(210,T+w+16); c.moveTo(L+w/2-30,B-w-16); c.lineTo(210,B-w-16); c.moveTo(R-w/2+30,T+w+16); c.lineTo(750,T+w+16); c.moveTo(R-w/2+30,B-w-16); c.lineTo(750,B-w-16); c.stroke();
  // voltmeters (log scale needle, gentle AC wobble)
  const meter=(x,y,V,col,lab)=>{ c.fillStyle=THEME.panel; c.beginPath(); c.arc(x,y,62,0,7); c.fill(); c.strokeStyle=col; c.lineWidth=3; c.beginPath(); c.arc(x,y,62,0,7); c.stroke();
    c.strokeStyle=THEME.muted; c.lineWidth=2; for(let i=0;i<=6;i++){ const a=Math.PI*(1.15+0.7*i/6); c.beginPath(); c.moveTo(x+Math.cos(a)*48,y+Math.sin(a)*48); c.lineTo(x+Math.cos(a)*56,y+Math.sin(a)*56); c.stroke(); }
    const f=clamp(Math.log10(Math.max(V,1))/Math.log10(500000),0,1), a=Math.PI*(1.15+0.7*f)+(done?0:Math.sin(tt*12)*0.015);
    c.strokeStyle=THEME.force; c.lineWidth=4; c.beginPath(); c.moveTo(x,y+10); c.lineTo(x+Math.cos(a)*50,y+Math.sin(a)*50); c.stroke(); c.fillStyle=ink; c.beginPath(); c.arc(x,y+10,5,0,7); c.fill();
    label(c,lab+' = '+fmt(V)+' V',x,y+34,col,15); };
  meter(150,T+130,p.Vp,'#ff8a50','Vp'); meter(810,T+130,r.Vs,'#64b5f6','Vs');
  // AC waves: amplitude ∝ log of the voltage
  const wave=(x0,V,col)=>{ const A=clamp(6+Math.log10(Math.max(V,1))*5,6,34); c.strokeStyle=col; c.lineWidth=3; c.beginPath(); for(let i=0;i<=110;i+=2){ const y=T-40+A*Math.sin(i*0.12-tt*6); i?c.lineTo(x0+i,y):c.moveTo(x0+i,y); } c.stroke(); };
  wave(95,p.Vp,'#ff8a50'); wave(755,r.Vs,'#64b5f6');
  label(c,'Ip = '+fmt(p.Ip)+' A',150,T+220,'#ff8a50',14); label(c,'Is = '+fmt(r.Is)+' A',810,T+220,'#64b5f6',14);
  label(c,tx('ty.'+r.type)+(r.type==='same'?'':' × '+fmt(r.type==='up'?r.k:1/r.k,3)),(L+R)/2,T-28,r.type==='up'?THEME.force:r.type==='down'?THEME.good:ink,17);
  // what is plugged in, per example
  const by=470; c.save();
  if(ex.id==='station'){ c.fillStyle='#8d6e63'; c.fillRect(20,by-30,110,50); c.fillRect(28,by-70,18,40); c.fillStyle='rgba(200,200,200,0.6)'; for(let i=0;i<3;i++){ const yy=by-78-((tt*20+i*12)%36); c.beginPath(); c.arc(37+i*4,yy,7+i*2,0,7); c.fill(); }
    c.strokeStyle=ink; c.lineWidth=2; [790,880].forEach(x=>{ c.beginPath(); c.moveTo(x-22,by+20); c.lineTo(x,by-60); c.lineTo(x+22,by+20); c.moveTo(x-16,by-30); c.lineTo(x+16,by-30); c.moveTo(x-12,by-46); c.lineTo(x+12,by-46); c.stroke(); }); c.beginPath(); c.moveTo(700,by-46); c.quadraticCurveTo(835,by-30,950,by-46); c.stroke(); }
  else { c.fillStyle='#eceff1'; rr(c,110,by-34,80,60,8); c.fill(); c.fillStyle='#455a64'; c.fillRect(135,by-16,6,16); c.fillRect(158,by-16,6,16); c.beginPath(); c.arc(150,by+10,4,0,7); c.fill();
    if(ex.id==='charger'){ c.fillStyle='#263238'; rr(c,790,by-60,44,84,8); c.fill(); c.fillStyle=p.Vp*r.k<=24?'#4fc3f7':'#ef5350'; rr(c,795,by-52,34,64,4); c.fill(); c.fillStyle='#69f0ae'; c.fillRect(800,by-10,24*(done?1:((tt*0.3)%1)),6); }
    else if(ex.id==='doorbell'){ c.fillStyle='#ffca28'; c.beginPath(); c.arc(810,by-10,34,Math.PI,0); c.lineTo(850,by+8); c.lineTo(770,by+8); c.closePath(); c.fill(); c.fillStyle='#6d4c41'; c.beginPath(); c.arc(810+(done?0:Math.sin(tt*20)*8),by+14,7,0,7); c.fill(); }
    else { c.fillStyle='#546e7a'; c.fillRect(760,by+10,140,12); c.save(); c.translate(820,by-20); c.rotate(0.6); c.fillStyle='#37474f'; c.fillRect(-8,-50,16,56); c.restore(); c.fillStyle='#ffeb3b'; for(let i=0;i<8;i++){ const a=i*0.8+tt*7, d=8+((tt*90+i*13)%30); c.fillRect(838+Math.cos(a)*d,by+6-Math.abs(Math.sin(a))*d,3,3); } } }
  c.restore();
  readout(c,['Vs = Vp × Ns ÷ Np','= '+fmt(p.Vp)+' × '+fmt(p.Ns)+' ÷ '+fmt(p.Np),'= '+fmt(r.Vs)+' V'],340,8);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{Np:fmt(p.Np),Ns:fmt(p.Ns),Vp:fmt(p.Vp)}),steps:['Vs = Vp × Ns ÷ Np',`Vs = ${fmt(p.Vp)} × ${fmt(p.Ns)} ÷ ${fmt(p.Np)} = ${fmt(r.Vs)} V`,tx('s1'+r.type)],ans:`Vs = ${fmt(r.Vs)} V (${tx('ty.'+r.type)})`};
  const Vs2=pick([6,12,23,46]), Np2=pick([1150,2300]), Ns2=Np2*Vs2/230;
  const q2={q:tx('q2',{Vs:Vs2,Np:Np2}),steps:['Ns = Np × Vs ÷ Vp',`Ns = ${Np2} × ${Vs2} ÷ 230`],ans:`Ns = ${fmt(Ns2)}`};
  const Np3=pick([100,200,500]), k3=pick([10,20,50]), V3=pick([11,22,33]);
  const q3={q:tx('q3',{Np:Np3,Ns:Np3*k3,Vp:V3}),steps:['Vs = Vp × Ns ÷ Np',`Vs = ${V3} kV × ${Np3*k3} ÷ ${Np3} = ${V3} kV × ${k3}`],ans:`Vs = ${fmt(V3*k3)} kV`};
  const I4=pick([0.5,1,2]), V4=pick([23,46,115]);
  const q4={q:tx('q4',{Ip:I4,Vs:V4}),steps:['Vp × Ip = Vs × Is',`Is = 230 × ${I4} ÷ ${V4}`],ans:`Is = ${fmt(230*I4/V4)} A`};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){
  const vs=x.byKind('volt'), is=x.byKind('amp'), tn=[]; let m; TURNS_RE.lastIndex=0;
  while((m=TURNS_RE.exec(q))){ const v=+m[1]; tn.push(v); const n=nums.find(n=>!n.kind&&n.v===v); if(n) n.kind='used'; }
  let Vp=x.p.Vp, Np=x.p.Np;
  if(vs[0]){ Vp=vs[0].v*vs[0].f; setP('Vp',Vp); }
  if(is[0]) setP('Ip',is[0].v*is[0].f);
  if(tn[0]){ Np=tn[0]; setP('Np',Np); } if(tn[1]) setP('Ns',tn[1]);
  if(vs[1]&&!tn[1]){ const Vs=vs[1].v*vs[1].f; const Ns=Math.max(1,Math.round(Np*Vs/Vp)); setP('Ns',Ns,tx('und.Ns',{Vs:fmt(Vs),Ns:fmt(Ns)})); }
},
tests:[
  ["en","phone charger transformer: 230 V mains to 5 V, primary 2300 turns","charger",{"Vp":230,"Np":2300,"Ns":50}],
  ["en","power station step-up transformer: 25 kV in, 1000 turns and 16000 turns, 100 A","station",{"Vp":25000,"Np":1000,"Ns":16000,"Ip":100}],
  ["en","doorbell transformer 230 V to 12 V with 1150 turns on the primary","doorbell",{"Vp":230,"Np":1150,"Ns":60}],
  ["en","welding transformer: 230 turns primary, 40 turns secondary, 20 A from 230 V","welder",{"Vp":230,"Np":230,"Ns":40,"Ip":20}],
  ["es","transformador del cargador del celular: 230 V a 5 V, primario de 2300 vueltas","charger",{"Vp":230,"Np":2300,"Ns":50}],
  ["hi","दरवाज़े की घंटी का ट्रांसफार्मर 230 वोल्ट से 12 वोल्ट, प्राथमिक में 1150 फेरे","doorbell",{"Vp":230,"Np":1150,"Ns":60}],
  ["te","విద్యుత్ కేంద్రంలో స్టెప్-అప్ ట్రాన్స్‌ఫార్మర్: 25 kV, 1000 చుట్లు, 16000 చుట్లు","station",{"Vp":25000,"Np":1000,"Ns":16000}],
  ["ta","வெல்டிங் மின்மாற்றி: 230 வோல்ட், முதன்மையில் 230 சுற்றுகள், துணையில் 40 சுற்றுகள்","welder",{"Vp":230,"Np":230,"Ns":40}],
  ["kn","ಮೊಬೈಲ್ ಚಾರ್ಜರ್ ಟ್ರಾನ್ಸ್‌ಫಾರ್ಮರ್ 230 ವೋಲ್ಟ್ ನಿಂದ 5 ವೋಲ್ಟ್, 2300 ಸುತ್ತುಗಳು","charger",{"Vp":230,"Np":2300,"Ns":50}]
],
i18n:{
 en:{
   "sw.ex_charger":"A phone charger takes {Vp} V from the mains (volts: the electric push) and must give the phone a small voltage.","sw.ex_station":"A power station makes {Vp} V and must send it far along power lines.","sw.ex_doorbell":"A doorbell runs from {Vp} V mains, but the bell button should be safe to touch.","sw.ex_welder":"A welder takes {Vp} V from the mains and needs a huge current to melt metal.","sw.coils":"Its transformer has {Np} turns of wire in the first (primary) coil and {Ns} turns in the second (secondary) coil.","sw.idea":"{ac} in the first coil makes a <b>changing</b> magnetic field in the iron core, and that makes a voltage in the second coil. The voltage changes in the <b>same ratio as the turns</b>. It only works with {ac}, not a battery.","sw.out_up":"Output voltage = {Vp} × {Ns} ÷ {Np} = <b>{Vs} V</b>: a <b>step-up</b> transformer.","sw.out_down":"Output voltage = {Vp} × {Ns} ÷ {Np} = <b>{Vs} V</b>: a <b>step-down</b> transformer.","sw.out_same":"Output voltage = {Vp} × {Ns} ÷ {Np} = <b>{Vs} V</b>: a <b>same-voltage</b> transformer.","sw.pwUp":"Power in = power out (in a perfect transformer): {Vp} × {Ip} = {P} W. So the output current = {P} ÷ {Vs} {eq} <b>{Is} A</b>: higher voltage, <b>smaller</b> current.","sw.pwDown":"Power in = power out (in a perfect transformer): {Vp} × {Ip} = {P} W. So the output current = {P} ÷ {Vs} {eq} <b>{Is} A</b>: lower voltage, <b>bigger</b> current.","sw.same":"Equal turns give the same voltage and current; such transformers only keep a device safely apart from the mains.","sw.chOk":"A few volts is right for the phone.","sw.chHi":"{Vs} V would be far too much for a phone!","sw.chMains":"The mains side can kill: never open a charger.","sw.x_station":"A small current means far less heat wasted in long wires. High-voltage lines can kill: stay well away.","sw.doorOk":"The low voltage makes the bell wires safe;","sw.doorHi":"{Vs} V is no longer a safe low voltage;","sw.doorMains":"the mains side is fitted only by a licensed electrician.","sw.x_welder":"That big current melts metal at the tip. Welding is done only by trained people with eye protection.","sw.try":"Try it: raise the secondary turns slider and watch the output voltage rise and the current fall.",
  "name":"Transformers",
  "fsub":"the voltage changes in the same ratio as the turns; ideal transformer: Vp × Ip = Vs × Is (works only with AC)",
  "idea":"An alternating current in the primary coil makes a changing magnetic field in the iron core. That changing field induces a voltage in the secondary coil. More turns on the secondary means a higher voltage (step-up), fewer turns a lower one (step-down).",
  "p.Vp":"primary voltage Vp","p.Np":"primary turns Np","p.Ns":"secondary turns Ns","p.Ip":"primary current Ip",
  "ex.charger":"🔌 Phone charger adapter","ex.station":"🏭 Power-station step-up","ex.doorbell":"🔔 Doorbell transformer","ex.welder":"⚡ Welding transformer",
  "v.Vs":"secondary voltage Vs","v.k":"turns ratio Ns ÷ Np","v.type":"type","v.Is":"secondary current Is (ideal)","v.P":"power in = power out",
  "ty.up":"step-up","ty.down":"step-down","ty.same":"1 : 1 (isolation)",
  "t1":"Vs = Vp × Ns ÷ Np = {Vp} × {Ns} ÷ {Np} = {Vs} V.",
  "t2up":"The secondary has {k} times as many turns, so the voltage rises {k} times and the current falls: {Ip} A in, {Is} A out. The power stays {P} W (ideal).",
  "t2down":"The secondary has fewer turns, so the voltage falls to {Vs} V ({kk} times less) and the current rises: {Ip} A in, {Is} A out. The power stays {P} W (ideal).",
  "t2same":"Equal turns give the same voltage ({Vs} V). Such 1 : 1 transformers are used only to keep a device safely separated from the mains.",
  "t3":"Ask: why does a transformer not work with a battery? (It needs a changing magnetic field, and only alternating current makes one.)",
  "t4.charger":"Mains is 230 V in India (120 V in the US); a phone needs about 5 V. A charger steps it down to {Vs} V; modern ones use a small high-frequency transformer.",
  "t4.station":"Power lines carry {Vs} V so the current is only {Is} A. Less current means far less heat lost in the long wires (heat loss ∝ I²).",
  "t4.doorbell":"A doorbell transformer gives a low voltage ({Vs} V), so the thin bell wires and the button are safe to touch.",
  "t4.welder":"A welding transformer steps down to {Vs} V but gives a huge current ({Is} A), enough to melt metal at the arc.",
  "q1":"On the board: a transformer has {Np} turns on the primary and {Ns} turns on the secondary. The primary is connected to {Vp} V AC. What is the secondary voltage? Is it step-up or step-down?",
  "s1up":"Ns > Np: step-up","s1down":"Ns < Np: step-down","s1same":"Ns = Np: same voltage",
  "q2":"A doorbell transformer changes 230 V to {Vs} V. The primary coil has {Np} turns. How many turns does the secondary coil need?",
  "q3":"A power-station transformer has {Np} primary turns and {Ns} secondary turns. The generator gives {Vp} kV. What is the output voltage?",
  "q4":"An ideal transformer takes {Ip} A from the 230 V mains and gives {Vs} V. What current does the secondary give?",
  "und.Ns":"output {Vs} V → Ns = {Ns}",
  "c.flux":"changing magnetic field"
 },
 es:{
   "sw.ex_charger":"Un cargador de móvil toma {Vp} V de la red (voltios: el empuje eléctrico) y debe dar al móvil un voltaje pequeño.","sw.ex_station":"Una central eléctrica produce {Vp} V y debe enviarlos lejos por las líneas eléctricas.","sw.ex_doorbell":"Un timbre funciona con la red de {Vp} V, pero el botón debe ser seguro al tocarlo.","sw.ex_welder":"Una soldadora toma {Vp} V de la red y necesita una corriente enorme para fundir metal.","sw.coils":"Su transformador tiene {Np} vueltas de cable en la primera bobina (primario) y {Ns} vueltas en la segunda (secundario).","sw.idea":"La corriente alterna ({ac}) en la primera bobina crea un campo magnético <b>variable</b> en el núcleo de hierro, y eso crea un voltaje en la segunda bobina. El voltaje cambia en la <b>misma proporción que las vueltas</b>. Solo funciona con corriente alterna ({ac}), no con una pila.","sw.out_up":"Voltaje de salida = {Vp} × {Ns} ÷ {Np} = <b>{Vs} V</b>: un transformador <b>elevador</b>.","sw.out_down":"Voltaje de salida = {Vp} × {Ns} ÷ {Np} = <b>{Vs} V</b>: un transformador <b>reductor</b>.","sw.out_same":"Voltaje de salida = {Vp} × {Ns} ÷ {Np} = <b>{Vs} V</b>: un transformador <b>de igual voltaje</b>.","sw.pwUp":"Potencia de entrada = potencia de salida (en un transformador perfecto): {Vp} × {Ip} = {P} W. Así que la corriente de salida = {P} ÷ {Vs} {eq} <b>{Is} A</b>: más voltaje, corriente <b>menor</b>.","sw.pwDown":"Potencia de entrada = potencia de salida (en un transformador perfecto): {Vp} × {Ip} = {P} W. Así que la corriente de salida = {P} ÷ {Vs} {eq} <b>{Is} A</b>: menos voltaje, corriente <b>mayor</b>.","sw.same":"Igual número de vueltas da el mismo voltaje y corriente; estos transformadores solo mantienen un aparato separado de la red de forma segura.","sw.chOk":"Unos pocos voltios son lo adecuado para el móvil.","sw.chHi":"¡{Vs} V sería muchísimo para un móvil!","sw.chMains":"El lado de la red puede matar: nunca abras un cargador.","sw.x_station":"Una corriente pequeña significa mucho menos calor desperdiciado en los cables largos. Las líneas de alta tensión pueden matar: mantente bien lejos.","sw.doorOk":"El voltaje bajo hace seguros los cables del timbre;","sw.doorHi":"{Vs} V ya no es un voltaje bajo seguro;","sw.doorMains":"el lado de la red solo lo instala un electricista autorizado.","sw.x_welder":"Esa gran corriente funde el metal en la punta. Solo sueldan personas entrenadas y con protección para los ojos.","sw.try":"Pruébalo: sube el control de vueltas del secundario y mira cómo sube el voltaje de salida y baja la corriente.",
  "name":"Transformadores",
  "fsub":"el voltaje cambia en la misma razón que las vueltas; transformador ideal: Vp × Ip = Vs × Is (solo funciona con corriente alterna)",
  "idea":"Una corriente alterna en la bobina primaria crea un campo magnético variable en el núcleo de hierro. Ese campo variable induce un voltaje en la bobina secundaria. Más vueltas en la secundaria dan más voltaje (elevador); menos vueltas, menos voltaje (reductor).",
  "p.Vp":"voltaje primario Vp","p.Np":"vueltas del primario Np","p.Ns":"vueltas del secundario Ns","p.Ip":"corriente primaria Ip",
  "ex.charger":"🔌 Cargador del celular","ex.station":"🏭 Transformador elevador de la central","ex.doorbell":"🔔 Transformador del timbre","ex.welder":"⚡ Transformador de soldadura",
  "v.Vs":"voltaje secundario Vs","v.k":"razón de vueltas Ns ÷ Np","v.type":"tipo","v.Is":"corriente secundaria Is (ideal)","v.P":"potencia de entrada = de salida",
  "ty.up":"elevador","ty.down":"reductor","ty.same":"1 : 1 (aislamiento)",
  "t1":"Vs = Vp × Ns ÷ Np = {Vp} × {Ns} ÷ {Np} = {Vs} V.",
  "t2up":"La secundaria tiene {k} veces más vueltas: el voltaje sube {k} veces y la corriente baja: entran {Ip} A, salen {Is} A. La potencia sigue siendo {P} W (ideal).",
  "t2down":"La secundaria tiene menos vueltas: el voltaje baja a {Vs} V ({kk} veces menos) y la corriente sube: entran {Ip} A, salen {Is} A. La potencia sigue siendo {P} W (ideal).",
  "t2same":"Igual número de vueltas da el mismo voltaje ({Vs} V). Estos transformadores 1 : 1 solo se usan para separar un aparato de la red por seguridad.",
  "t3":"Pregunta: ¿por qué un transformador no funciona con una pila? (Necesita un campo magnético variable, y solo la corriente alterna lo produce.)",
  "t4.charger":"La red es de 230 V en India (120 V en EE. UU.); un celular necesita unos 5 V. El cargador lo baja a {Vs} V; los modernos usan un pequeño transformador de alta frecuencia.",
  "t4.station":"Las líneas llevan {Vs} V para que la corriente sea solo {Is} A. Menos corriente significa mucho menos calor perdido en los cables largos (pérdida ∝ I²).",
  "t4.doorbell":"El transformador del timbre da un voltaje bajo ({Vs} V), así que los cables finos y el botón se pueden tocar sin peligro.",
  "t4.welder":"Un transformador de soldadura baja a {Vs} V pero da una corriente enorme ({Is} A), suficiente para fundir metal en el arco.",
  "q1":"En la pizarra: un transformador tiene {Np} vueltas en el primario y {Ns} en el secundario. El primario se conecta a {Vp} V de corriente alterna. ¿Cuál es el voltaje secundario? ¿Es elevador o reductor?",
  "s1up":"Ns > Np: elevador","s1down":"Ns < Np: reductor","s1same":"Ns = Np: mismo voltaje",
  "q2":"El transformador de un timbre cambia 230 V a {Vs} V. La bobina primaria tiene {Np} vueltas. ¿Cuántas vueltas necesita la secundaria?",
  "q3":"Un transformador de una central tiene {Np} vueltas en el primario y {Ns} en el secundario. El generador da {Vp} kV. ¿Cuál es el voltaje de salida?",
  "q4":"Un transformador ideal toma {Ip} A de la red de 230 V y da {Vs} V. ¿Qué corriente da el secundario?",
  "und.Ns":"salida {Vs} V → Ns = {Ns}",
  "c.flux":"campo magnético variable"
 },
 hi:{
   "sw.ex_charger":"फ़ोन चार्जर मुख्य बिजली से {Vp} V (वोल्ट: बिजली का धक्का) लेता है और फ़ोन को छोटी वोल्टता देनी होती है।","sw.ex_station":"एक बिजलीघर {Vp} V बनाता है और उसे बिजली लाइनों से दूर भेजना होता है।","sw.ex_doorbell":"दरवाज़े की घंटी {Vp} V मुख्य बिजली से चलती है, पर उसका बटन छूने में सुरक्षित होना चाहिए।","sw.ex_welder":"वेल्डर मुख्य बिजली से {Vp} V लेता है और धातु पिघलाने के लिए उसे बहुत बड़ी धारा चाहिए।","sw.coils":"इसके ट्रांसफ़ॉर्मर की पहली (प्राथमिक) कुंडली में तार के {Np} फेरे और दूसरी (द्वितीयक) कुंडली में {Ns} फेरे हैं।","sw.idea":"पहली कुंडली में प्रत्यावर्ती धारा ({ac}) लोहे के क्रोड में <b>बदलता</b> चुंबकीय क्षेत्र बनाती है, और वह दूसरी कुंडली में वोल्टता बनाता है। वोल्टता <b>फेरों के ही अनुपात</b> में बदलती है। यह केवल प्रत्यावर्ती धारा ({ac}) से चलता है, बैटरी से नहीं।","sw.out_up":"निर्गत वोल्टता = {Vp} × {Ns} ÷ {Np} = <b>{Vs} V</b>: एक <b>उच्चायी</b> ट्रांसफ़ॉर्मर।","sw.out_down":"निर्गत वोल्टता = {Vp} × {Ns} ÷ {Np} = <b>{Vs} V</b>: एक <b>अपचायी</b> ट्रांसफ़ॉर्मर।","sw.out_same":"निर्गत वोल्टता = {Vp} × {Ns} ÷ {Np} = <b>{Vs} V</b>: एक <b>समान वोल्टता वाला</b> ट्रांसफ़ॉर्मर।","sw.pwUp":"अंदर की शक्ति = बाहर की शक्ति (आदर्श ट्रांसफ़ॉर्मर में): {Vp} × {Ip} = {P} W। तो निर्गत धारा = {P} ÷ {Vs} {eq} <b>{Is} A</b>: ज़्यादा वोल्टता, <b>कम</b> धारा।","sw.pwDown":"अंदर की शक्ति = बाहर की शक्ति (आदर्श ट्रांसफ़ॉर्मर में): {Vp} × {Ip} = {P} W। तो निर्गत धारा = {P} ÷ {Vs} {eq} <b>{Is} A</b>: कम वोल्टता, <b>ज़्यादा</b> धारा।","sw.same":"बराबर फेरे वही वोल्टता और धारा देते हैं; ऐसे ट्रांसफ़ॉर्मर बस किसी उपकरण को मुख्य बिजली से सुरक्षित अलग रखते हैं।","sw.chOk":"फ़ोन के लिए कुछ वोल्ट ही ठीक हैं।","sw.chHi":"{Vs} V फ़ोन के लिए बहुत ही ज़्यादा होगा!","sw.chMains":"मुख्य बिजली वाला भाग जान ले सकता है: चार्जर कभी मत खोलो।","sw.x_station":"छोटी धारा मतलब लंबे तारों में बहुत कम गर्मी बर्बाद। ऊँची वोल्टता की लाइनें जान ले सकती हैं: उनसे दूर रहो।","sw.doorOk":"कम वोल्टता घंटी के तारों को सुरक्षित बनाती है;","sw.doorHi":"{Vs} V अब सुरक्षित कम वोल्टता नहीं है;","sw.doorMains":"मुख्य बिजली वाला भाग केवल लाइसेंसधारी बिजली मिस्त्री ही लगाए।","sw.x_welder":"वह बड़ी धारा सिरे पर धातु पिघलाती है। वेल्डिंग केवल प्रशिक्षित लोग आँखों की सुरक्षा के साथ करते हैं।","sw.try":"करके देखो: द्वितीयक फेरों का स्लाइडर बढ़ाओ और निर्गत वोल्टता को बढ़ते और धारा को घटते देखो।",
  "name":"ट्रांसफार्मर",
  "fsub":"वोल्टता फेरों के अनुपात में ही बदलती है; आदर्श ट्रांसफार्मर: Vp × Ip = Vs × Is (केवल प्रत्यावर्ती धारा पर काम करता है)",
  "idea":"प्राथमिक कुंडली में प्रत्यावर्ती धारा लोहे के क्रोड में बदलता चुंबकीय क्षेत्र बनाती है। यह बदलता क्षेत्र द्वितीयक कुंडली में वोल्टता प्रेरित करता है। द्वितीयक में अधिक फेरे हों तो वोल्टता बढ़ती है (उच्चायी), कम फेरे हों तो घटती है (अपचायी)।",
  "p.Vp":"प्राथमिक वोल्टता Vp","p.Np":"प्राथमिक फेरे Np","p.Ns":"द्वितीयक फेरे Ns","p.Ip":"प्राथमिक धारा Ip",
  "ex.charger":"🔌 फ़ोन चार्जर अडैप्टर","ex.station":"🏭 बिजलीघर का उच्चायी ट्रांसफार्मर","ex.doorbell":"🔔 दरवाज़े की घंटी का ट्रांसफार्मर","ex.welder":"⚡ वेल्डिंग ट्रांसफार्मर",
  "v.Vs":"द्वितीयक वोल्टता Vs","v.k":"फेरों का अनुपात Ns ÷ Np","v.type":"प्रकार","v.Is":"द्वितीयक धारा Is (आदर्श)","v.P":"निवेश शक्ति = निर्गत शक्ति",
  "ty.up":"उच्चायी","ty.down":"अपचायी","ty.same":"1 : 1 (पृथक्करण)",
  "t1":"Vs = Vp × Ns ÷ Np = {Vp} × {Ns} ÷ {Np} = {Vs} V।",
  "t2up":"द्वितीयक में {k} गुना फेरे हैं, इसलिए वोल्टता {k} गुना बढ़ती है और धारा घटती है: {Ip} A अंदर, {Is} A बाहर। शक्ति {P} W ही रहती है (आदर्श)।",
  "t2down":"द्वितीयक में कम फेरे हैं, इसलिए वोल्टता घटकर {Vs} V ({kk} गुना कम) होती है और धारा बढ़ती है: {Ip} A अंदर, {Is} A बाहर। शक्ति {P} W ही रहती है (आदर्श)।",
  "t2same":"बराबर फेरे होने पर वोल्टता वही ({Vs} V) रहती है। ऐसे 1 : 1 ट्रांसफार्मर केवल उपकरण को मेन लाइन से सुरक्षित अलग रखने के लिए लगते हैं।",
  "t3":"पूछिए: ट्रांसफार्मर बैटरी पर काम क्यों नहीं करता? (उसे बदलता चुंबकीय क्षेत्र चाहिए, जो केवल प्रत्यावर्ती धारा से बनता है।)",
  "t4.charger":"भारत में मेन लाइन 230 V है (अमेरिका में 120 V); फ़ोन को लगभग 5 V चाहिए। चार्जर इसे घटाकर {Vs} V करता है; नए चार्जरों में छोटा उच्च-आवृत्ति ट्रांसफार्मर होता है।",
  "t4.station":"बिजली की लाइनें {Vs} V पर चलती हैं ताकि धारा केवल {Is} A रहे। कम धारा से लंबे तारों में ऊष्मा-हानि बहुत कम होती है (हानि ∝ I²)।",
  "t4.doorbell":"घंटी का ट्रांसफार्मर कम वोल्टता ({Vs} V) देता है, इसलिए घंटी के पतले तार और बटन छूने में सुरक्षित रहते हैं।",
  "t4.welder":"वेल्डिंग ट्रांसफार्मर वोल्टता घटाकर {Vs} V करता है पर बहुत बड़ी धारा ({Is} A) देता है, जो चाप पर धातु पिघला देती है।",
  "q1":"बोर्ड पर: एक ट्रांसफार्मर की प्राथमिक कुंडली में {Np} फेरे और द्वितीयक में {Ns} फेरे हैं। प्राथमिक को {Vp} V प्रत्यावर्ती धारा से जोड़ा गया है। द्वितीयक वोल्टता कितनी है? यह उच्चायी है या अपचायी?",
  "s1up":"Ns > Np: उच्चायी","s1down":"Ns < Np: अपचायी","s1same":"Ns = Np: वोल्टता वही",
  "q2":"घंटी का ट्रांसफार्मर 230 V को {Vs} V में बदलता है। प्राथमिक कुंडली में {Np} फेरे हैं। द्वितीयक कुंडली में कितने फेरे चाहिए?",
  "q3":"बिजलीघर के एक ट्रांसफार्मर में प्राथमिक में {Np} और द्वितीयक में {Ns} फेरे हैं। जनित्र {Vp} kV देता है। निर्गत वोल्टता कितनी है?",
  "q4":"एक आदर्श ट्रांसफार्मर 230 V मेन लाइन से {Ip} A लेता है और {Vs} V देता है। द्वितीयक कितनी धारा देता है?",
  "und.Ns":"निर्गत {Vs} V → Ns = {Ns}",
  "c.flux":"बदलता चुंबकीय क्षेत्र"
 },
 te:{
   "sw.ex_charger":"ఫోన్ ఛార్జర్ మెయిన్స్ నుంచి {Vp} V (వోల్టులు: విద్యుత్ తోపు) తీసుకుని ఫోన్‌కు చిన్న వోల్టేజి ఇవ్వాలి.","sw.ex_station":"ఒక విద్యుత్ కేంద్రం {Vp} V ఉత్పత్తి చేసి దాన్ని విద్యుత్ లైన్ల ద్వారా దూరం పంపాలి.","sw.ex_doorbell":"తలుపు గంట {Vp} V మెయిన్స్‌తో నడుస్తుంది, కానీ గంట బటన్ తాకడానికి సురక్షితంగా ఉండాలి.","sw.ex_welder":"వెల్డర్ మెయిన్స్ నుంచి {Vp} V తీసుకుంటుంది, లోహాన్ని కరిగించడానికి దానికి చాలా పెద్ద విద్యుత్ ప్రవాహం కావాలి.","sw.coils":"దాని ట్రాన్స్‌ఫార్మర్ మొదటి (ప్రాథమిక) తీగచుట్టలో {Np} చుట్లు, రెండో (ద్వితీయ) తీగచుట్టలో {Ns} చుట్లు ఉన్నాయి.","sw.idea":"మొదటి తీగచుట్టలోని ఏకాంతర విద్యుత్ ({ac}) ఇనుప కోర్‌లో <b>మారే</b> అయస్కాంత క్షేత్రాన్ని సృష్టిస్తుంది, అది రెండో తీగచుట్టలో వోల్టేజిని పుట్టిస్తుంది. వోల్టేజి <b>చుట్ల నిష్పత్తిలోనే</b> మారుతుంది. ఇది ఏకాంతర విద్యుత్ ({ac}) తో మాత్రమే పనిచేస్తుంది, బ్యాటరీతో కాదు.","sw.out_up":"అవుట్‌పుట్ వోల్టేజి = {Vp} × {Ns} ÷ {Np} = <b>{Vs} V</b>: ఇది <b>స్టెప్-అప్</b> ట్రాన్స్‌ఫార్మర్.","sw.out_down":"అవుట్‌పుట్ వోల్టేజి = {Vp} × {Ns} ÷ {Np} = <b>{Vs} V</b>: ఇది <b>స్టెప్-డౌన్</b> ట్రాన్స్‌ఫార్మర్.","sw.out_same":"అవుట్‌పుట్ వోల్టేజి = {Vp} × {Ns} ÷ {Np} = <b>{Vs} V</b>: ఇది <b>సమాన వోల్టేజి</b> ట్రాన్స్‌ఫార్మర్.","sw.pwUp":"లోపలి శక్తి = బయటి శక్తి (పరిపూర్ణ ట్రాన్స్‌ఫార్మర్‌లో): {Vp} × {Ip} = {P} W. కాబట్టి అవుట్‌పుట్ ప్రవాహం = {P} ÷ {Vs} {eq} <b>{Is} A</b>: ఎక్కువ వోల్టేజి, <b>తక్కువ</b> ప్రవాహం.","sw.pwDown":"లోపలి శక్తి = బయటి శక్తి (పరిపూర్ణ ట్రాన్స్‌ఫార్మర్‌లో): {Vp} × {Ip} = {P} W. కాబట్టి అవుట్‌పుట్ ప్రవాహం = {P} ÷ {Vs} {eq} <b>{Is} A</b>: తక్కువ వోల్టేజి, <b>ఎక్కువ</b> ప్రవాహం.","sw.same":"సమాన చుట్లు అదే వోల్టేజి, ప్రవాహం ఇస్తాయి; అలాంటి ట్రాన్స్‌ఫార్మర్లు ఒక పరికరాన్ని మెయిన్స్ నుంచి సురక్షితంగా వేరుగా ఉంచుతాయి, అంతే.","sw.chOk":"ఫోన్‌కు కొన్ని వోల్టులే సరైనవి.","sw.chHi":"{Vs} V ఫోన్‌కు చాలా చాలా ఎక్కువ!","sw.chMains":"మెయిన్స్ వైపు ప్రాణం తీయగలదు: ఛార్జర్‌ను ఎప్పుడూ తెరవకు.","sw.x_station":"చిన్న ప్రవాహం అంటే పొడవైన తీగల్లో చాలా తక్కువ వేడి వృథా. అధిక వోల్టేజి లైన్లు ప్రాణం తీయగలవు: వాటికి చాలా దూరంగా ఉండు.","sw.doorOk":"తక్కువ వోల్టేజి గంట తీగలను సురక్షితం చేస్తుంది;","sw.doorHi":"{Vs} V ఇక సురక్షితమైన తక్కువ వోల్టేజి కాదు;","sw.doorMains":"మెయిన్స్ వైపు భాగాన్ని లైసెన్స్ ఉన్న ఎలక్ట్రీషియన్ మాత్రమే అమర్చాలి.","sw.x_welder":"ఆ పెద్ద ప్రవాహం కొన వద్ద లోహాన్ని కరిగిస్తుంది. వెల్డింగ్‌ను శిక్షణ పొందినవారు మాత్రమే కంటి రక్షణతో చేస్తారు.","sw.try":"ప్రయత్నించు: ద్వితీయ చుట్ల స్లైడర్‌ను పెంచి, అవుట్‌పుట్ వోల్టేజి పెరగడం, ప్రవాహం తగ్గడం చూడు.",
  "name":"ట్రాన్స్‌ఫార్మర్లు",
  "fsub":"చుట్ల నిష్పత్తిలోనే వోల్టేజి మారుతుంది; ఆదర్శ ట్రాన్స్‌ఫార్మర్: Vp × Ip = Vs × Is (ఏకాంతర విద్యుత్‌తో మాత్రమే పనిచేస్తుంది)",
  "idea":"ప్రాథమిక తీగచుట్టలోని ఏకాంతర విద్యుత్ ఇనుప కోర్‌లో మారే అయస్కాంత క్షేత్రాన్ని సృష్టిస్తుంది. ఆ మారే క్షేత్రం ద్వితీయ తీగచుట్టలో వోల్టేజిని ప్రేరేపిస్తుంది. ద్వితీయంలో ఎక్కువ చుట్లు ఉంటే వోల్టేజి పెరుగుతుంది (స్టెప్-అప్), తక్కువ చుట్లు ఉంటే తగ్గుతుంది (స్టెప్-డౌన్).",
  "p.Vp":"ప్రాథమిక వోల్టేజి Vp","p.Np":"ప్రాథమిక చుట్లు Np","p.Ns":"ద్వితీయ చుట్లు Ns","p.Ip":"ప్రాథమిక విద్యుత్ ప్రవాహం Ip",
  "ex.charger":"🔌 ఫోన్ చార్జర్ అడాప్టర్","ex.station":"🏭 విద్యుత్ కేంద్రంలో స్టెప్-అప్","ex.doorbell":"🔔 కాలింగ్ బెల్ ట్రాన్స్‌ఫార్మర్","ex.welder":"⚡ వెల్డింగ్ ట్రాన్స్‌ఫార్మర్",
  "v.Vs":"ద్వితీయ వోల్టేజి Vs","v.k":"చుట్ల నిష్పత్తి Ns ÷ Np","v.type":"రకం","v.Is":"ద్వితీయ విద్యుత్ ప్రవాహం Is (ఆదర్శ)","v.P":"ఇచ్చిన సామర్థ్యం = వచ్చే సామర్థ్యం",
  "ty.up":"స్టెప్-అప్","ty.down":"స్టెప్-డౌన్","ty.same":"1 : 1 (వేరుచేసేది)",
  "t1":"Vs = Vp × Ns ÷ Np = {Vp} × {Ns} ÷ {Np} = {Vs} V.",
  "t2up":"ద్వితీయంలో {k} రెట్లు చుట్లు ఉన్నాయి, కాబట్టి వోల్టేజి {k} రెట్లు పెరుగుతుంది, విద్యుత్ ప్రవాహం తగ్గుతుంది: లోపలికి {Ip} A, బయటకు {Is} A. సామర్థ్యం {P} W గానే ఉంటుంది (ఆదర్శ).",
  "t2down":"ద్వితీయంలో చుట్లు తక్కువ, కాబట్టి వోల్టేజి {Vs} V కి ({kk} రెట్లు తక్కువ) తగ్గుతుంది, విద్యుత్ ప్రవాహం పెరుగుతుంది: లోపలికి {Ip} A, బయటకు {Is} A. సామర్థ్యం {P} W గానే ఉంటుంది (ఆదర్శ).",
  "t2same":"సమాన చుట్లు ఉంటే వోల్టేజి అదే ({Vs} V). ఇలాంటి 1 : 1 ట్రాన్స్‌ఫార్మర్లు పరికరాన్ని మెయిన్స్ నుంచి సురక్షితంగా వేరుచేయడానికే వాడతారు.",
  "t3":"అడగండి: ట్రాన్స్‌ఫార్మర్ బ్యాటరీతో ఎందుకు పనిచేయదు? (దానికి మారే అయస్కాంత క్షేత్రం కావాలి, అది ఏకాంతర విద్యుత్ మాత్రమే ఇస్తుంది.)",
  "t4.charger":"భారతదేశంలో మెయిన్స్ 230 V (అమెరికాలో 120 V); ఫోన్‌కు సుమారు 5 V చాలు. చార్జర్ దాన్ని {Vs} V కి తగ్గిస్తుంది; కొత్త చార్జర్లలో చిన్న అధిక పౌనఃపున్య ట్రాన్స్‌ఫార్మర్ ఉంటుంది.",
  "t4.station":"విద్యుత్ తీగలు {Vs} V మోస్తాయి, అందువల్ల విద్యుత్ ప్రవాహం కేవలం {Is} A. తక్కువ ప్రవాహం అంటే పొడవైన తీగల్లో చాలా తక్కువ ఉష్ణ నష్టం (నష్టం ∝ I²).",
  "t4.doorbell":"బెల్ ట్రాన్స్‌ఫార్మర్ తక్కువ వోల్టేజి ({Vs} V) ఇస్తుంది, కాబట్టి సన్నని బెల్ తీగలు, బటన్ తాకినా సురక్షితం.",
  "t4.welder":"వెల్డింగ్ ట్రాన్స్‌ఫార్మర్ వోల్టేజిని {Vs} V కి తగ్గిస్తుంది కానీ చాలా పెద్ద ప్రవాహం ({Is} A) ఇస్తుంది, అది ఆర్క్ వద్ద లోహాన్ని కరిగిస్తుంది.",
  "q1":"బోర్డుపై: ఒక ట్రాన్స్‌ఫార్మర్ ప్రాథమికంలో {Np} చుట్లు, ద్వితీయంలో {Ns} చుట్లు ఉన్నాయి. ప్రాథమికాన్ని {Vp} V ఏకాంతర విద్యుత్‌కు కలిపారు. ద్వితీయ వోల్టేజి ఎంత? ఇది స్టెప్-అప్ లేదా స్టెప్-డౌన్?",
  "s1up":"Ns > Np: స్టెప్-అప్","s1down":"Ns < Np: స్టెప్-డౌన్","s1same":"Ns = Np: అదే వోల్టేజి",
  "q2":"కాలింగ్ బెల్ ట్రాన్స్‌ఫార్మర్ 230 V ని {Vs} V గా మారుస్తుంది. ప్రాథమిక తీగచుట్టలో {Np} చుట్లు ఉన్నాయి. ద్వితీయంలో ఎన్ని చుట్లు కావాలి?",
  "q3":"విద్యుత్ కేంద్రంలోని ఒక ట్రాన్స్‌ఫార్మర్‌లో ప్రాథమికంలో {Np}, ద్వితీయంలో {Ns} చుట్లు ఉన్నాయి. జనరేటర్ {Vp} kV ఇస్తుంది. బయటకు వచ్చే వోల్టేజి ఎంత?",
  "q4":"ఒక ఆదర్శ ట్రాన్స్‌ఫార్మర్ 230 V మెయిన్స్ నుంచి {Ip} A తీసుకుని {Vs} V ఇస్తుంది. ద్వితీయం ఎంత విద్యుత్ ప్రవాహం ఇస్తుంది?",
  "und.Ns":"బయటకు {Vs} V → Ns = {Ns}",
  "c.flux":"మారే అయస్కాంత క్షేత్రం"
 },
 ta:{
   "sw.ex_charger":"கைபேசி மின்னூட்டி மின் இணைப்பிலிருந்து {Vp} V (வோல்ட்: மின் தள்ளுவிசை) எடுத்துக் கைபேசிக்குச் சிறிய மின்னழுத்தம் தர வேண்டும்.","sw.ex_station":"ஒரு மின் நிலையம் {Vp} V உருவாக்கி அதை மின் பாதைகள் வழியே தொலைவுக்கு அனுப்ப வேண்டும்.","sw.ex_doorbell":"கதவு மணி {Vp} V மின் இணைப்பில் இயங்குகிறது, ஆனால் மணிப் பொத்தான் தொடப் பாதுகாப்பாக இருக்க வேண்டும்.","sw.ex_welder":"பற்றவைப்பு இயந்திரம் மின் இணைப்பிலிருந்து {Vp} V எடுக்கிறது, உலோகத்தை உருக்க அதற்கு மிகப் பெரிய மின்னோட்டம் தேவை.","sw.coils":"அதன் மின்மாற்றியின் முதல் (முதன்மைச்) சுருளில் கம்பியின் {Np} சுற்றுகளும் இரண்டாவது (துணைச்) சுருளில் {Ns} சுற்றுகளும் உள்ளன.","sw.idea":"முதல் சுருளில் உள்ள மாறுதிசை மின்னோட்டம் ({ac}) இரும்பு உள்ளகத்தில் <b>மாறும்</b> காந்தப்புலத்தை உருவாக்குகிறது, அது இரண்டாவது சுருளில் மின்னழுத்தத்தை உருவாக்குகிறது. மின்னழுத்தம் <b>சுற்றுகளின் அதே விகிதத்தில்</b> மாறுகிறது. இது மாறுதிசை மின்னோட்டத்தில் ({ac}) மட்டுமே இயங்கும், மின்கலத்தில் அல்ல.","sw.out_up":"வெளியீட்டு மின்னழுத்தம் = {Vp} × {Ns} ÷ {Np} = <b>{Vs} V</b>: இது ஒரு <b>ஏற்று மின்மாற்றி</b>.","sw.out_down":"வெளியீட்டு மின்னழுத்தம் = {Vp} × {Ns} ÷ {Np} = <b>{Vs} V</b>: இது ஒரு <b>இறக்கு மின்மாற்றி</b>.","sw.out_same":"வெளியீட்டு மின்னழுத்தம் = {Vp} × {Ns} ÷ {Np} = <b>{Vs} V</b>: இது ஒரு <b>சம மின்னழுத்த மின்மாற்றி</b>.","sw.pwUp":"உள்ளீட்டுத் திறன் = வெளியீட்டுத் திறன் (முழுமையான மின்மாற்றியில்): {Vp} × {Ip} = {P} W. எனவே வெளியீட்டு மின்னோட்டம் = {P} ÷ {Vs} {eq} <b>{Is} A</b>: அதிக மின்னழுத்தம், <b>குறைந்த</b> மின்னோட்டம்.","sw.pwDown":"உள்ளீட்டுத் திறன் = வெளியீட்டுத் திறன் (முழுமையான மின்மாற்றியில்): {Vp} × {Ip} = {P} W. எனவே வெளியீட்டு மின்னோட்டம் = {P} ÷ {Vs} {eq} <b>{Is} A</b>: குறைந்த மின்னழுத்தம், <b>அதிக</b> மின்னோட்டம்.","sw.same":"சம சுற்றுகள் அதே மின்னழுத்தமும் மின்னோட்டமும் தருகின்றன; இத்தகைய மின்மாற்றிகள் ஒரு கருவியை மின் இணைப்பிலிருந்து பாதுகாப்பாகப் பிரித்து வைக்க மட்டுமே.","sw.chOk":"கைபேசிக்குச் சில வோல்ட்டுகளே சரியானவை.","sw.chHi":"{Vs} V ஒரு கைபேசிக்கு மிக மிக அதிகம்!","sw.chMains":"மின் இணைப்புப் பக்கம் உயிரைப் பறிக்கும்: மின்னூட்டியை ஒருபோதும் திறக்காதே.","sw.x_station":"சிறிய மின்னோட்டம் என்றால் நீண்ட கம்பிகளில் மிகக் குறைந்த வெப்ப வீணாக்கம். உயர் மின்னழுத்தப் பாதைகள் உயிரைப் பறிக்கும்: அவற்றிலிருந்து விலகியே இரு.","sw.doorOk":"குறைந்த மின்னழுத்தம் மணிக் கம்பிகளைப் பாதுகாப்பாக்குகிறது;","sw.doorHi":"{Vs} V இனி பாதுகாப்பான குறைந்த மின்னழுத்தம் அல்ல;","sw.doorMains":"மின் இணைப்புப் பக்கத்தை உரிமம் பெற்ற மின்பணியாளர் மட்டுமே பொருத்த வேண்டும்.","sw.x_welder":"அந்தப் பெரிய மின்னோட்டம் முனையில் உலோகத்தை உருக்குகிறது. பற்றவைப்பைப் பயிற்சி பெற்றவர்கள் மட்டுமே கண் பாதுகாப்புடன் செய்கின்றனர்.","sw.try":"செய்து பார்: துணைச் சுற்றுகள் நகர்த்தியை உயர்த்தி, வெளியீட்டு மின்னழுத்தம் ஏறுவதையும் மின்னோட்டம் இறங்குவதையும் பார்.",
  "name":"மின்மாற்றிகள்",
  "fsub":"சுற்றுகளின் விகிதத்திலேயே மின்னழுத்தம் மாறுகிறது; இலட்சிய மின்மாற்றி: Vp × Ip = Vs × Is (மாறுதிசை மின்னோட்டத்தில் மட்டுமே இயங்கும்)",
  "idea":"முதன்மைச் சுருளில் உள்ள மாறுதிசை மின்னோட்டம் இரும்பு உள்ளகத்தில் மாறும் காந்தப்புலத்தை உருவாக்குகிறது. அந்த மாறும் புலம் துணைச் சுருளில் மின்னழுத்தத்தைத் தூண்டுகிறது. துணைச் சுருளில் அதிகச் சுற்றுகள் இருந்தால் மின்னழுத்தம் உயரும் (ஏற்று), குறைவாக இருந்தால் தாழும் (இறக்கு).",
  "p.Vp":"முதன்மை மின்னழுத்தம் Vp","p.Np":"முதன்மைச் சுற்றுகள் Np","p.Ns":"துணைச் சுற்றுகள் Ns","p.Ip":"முதன்மை மின்னோட்டம் Ip",
  "ex.charger":"🔌 கைபேசி மின்னேற்றி","ex.station":"🏭 மின்நிலைய ஏற்று மின்மாற்றி","ex.doorbell":"🔔 அழைப்பு மணி மின்மாற்றி","ex.welder":"⚡ வெல்டிங் மின்மாற்றி",
  "v.Vs":"துணை மின்னழுத்தம் Vs","v.k":"சுற்று விகிதம் Ns ÷ Np","v.type":"வகை","v.Is":"துணை மின்னோட்டம் Is (இலட்சிய)","v.P":"உள்ளீட்டுத் திறன் = வெளியீட்டுத் திறன்",
  "ty.up":"ஏற்று மின்மாற்றி","ty.down":"இறக்கு மின்மாற்றி","ty.same":"1 : 1 (தனிமைப்படுத்தல்)",
  "t1":"Vs = Vp × Ns ÷ Np = {Vp} × {Ns} ÷ {Np} = {Vs} V.",
  "t2up":"துணைச் சுருளில் {k} மடங்கு சுற்றுகள், எனவே மின்னழுத்தம் {k} மடங்கு உயர்கிறது, மின்னோட்டம் குறைகிறது: உள்ளே {Ip} A, வெளியே {Is} A. திறன் {P} W ஆகவே இருக்கும் (இலட்சிய).",
  "t2down":"துணைச் சுருளில் சுற்றுகள் குறைவு, எனவே மின்னழுத்தம் {Vs} V ஆக ({kk} மடங்கு குறைவு) தாழ்கிறது, மின்னோட்டம் கூடுகிறது: உள்ளே {Ip} A, வெளியே {Is} A. திறன் {P} W ஆகவே இருக்கும் (இலட்சிய).",
  "t2same":"சம சுற்றுகள் என்றால் அதே மின்னழுத்தம் ({Vs} V). இத்தகைய 1 : 1 மின்மாற்றிகள் கருவியை மின்வழங்கலிலிருந்து பாதுகாப்பாகப் பிரிக்க மட்டுமே பயன்படும்.",
  "t3":"கேளுங்கள்: மின்மாற்றி ஏன் மின்கலத்துடன் இயங்காது? (அதற்கு மாறும் காந்தப்புலம் தேவை, அதை மாறுதிசை மின்னோட்டம் மட்டுமே தரும்.)",
  "t4.charger":"இந்தியாவில் மின்வழங்கல் 230 V (அமெரிக்காவில் 120 V); கைபேசிக்குச் சுமார் 5 V போதும். மின்னேற்றி அதை {Vs} V ஆகக் குறைக்கிறது; புதியவற்றில் சிறிய உயர் அதிர்வெண் மின்மாற்றி இருக்கும்.",
  "t4.station":"மின்கம்பிகள் {Vs} V ஐக் கடத்துகின்றன, அதனால் மின்னோட்டம் வெறும் {Is} A. குறைந்த மின்னோட்டம் என்றால் நீண்ட கம்பிகளில் மிகக் குறைந்த வெப்ப இழப்பு (இழப்பு ∝ I²).",
  "t4.doorbell":"மணியின் மின்மாற்றி குறைந்த மின்னழுத்தம் ({Vs} V) தருவதால், மெல்லிய மணிக் கம்பிகளையும் பொத்தானையும் தொடுவது பாதுகாப்பானது.",
  "t4.welder":"வெல்டிங் மின்மாற்றி மின்னழுத்தத்தை {Vs} V ஆகக் குறைத்தாலும் மிகப் பெரிய மின்னோட்டம் ({Is} A) தருகிறது; அது வில்லில் உலோகத்தை உருக்கும்.",
  "q1":"பலகையில்: ஒரு மின்மாற்றியின் முதன்மைச் சுருளில் {Np} சுற்றுகளும் துணைச் சுருளில் {Ns} சுற்றுகளும் உள்ளன. முதன்மை {Vp} V மாறுதிசை மின்னோட்டத்துடன் இணைக்கப்பட்டுள்ளது. துணை மின்னழுத்தம் என்ன? இது ஏற்றா இறக்கா?",
  "s1up":"Ns > Np: ஏற்று","s1down":"Ns < Np: இறக்கு","s1same":"Ns = Np: அதே மின்னழுத்தம்",
  "q2":"அழைப்பு மணி மின்மாற்றி 230 V ஐ {Vs} V ஆக மாற்றுகிறது. முதன்மைச் சுருளில் {Np} சுற்றுகள். துணைச் சுருளுக்கு எத்தனை சுற்றுகள் தேவை?",
  "q3":"மின்நிலைய மின்மாற்றி ஒன்றில் முதன்மையில் {Np}, துணையில் {Ns} சுற்றுகள் உள்ளன. மின்னியற்றி {Vp} kV தருகிறது. வெளியீட்டு மின்னழுத்தம் என்ன?",
  "q4":"ஓர் இலட்சிய மின்மாற்றி 230 V மின்வழங்கலிலிருந்து {Ip} A பெற்று {Vs} V தருகிறது. துணைச் சுருள் எவ்வளவு மின்னோட்டம் தரும்?",
  "und.Ns":"வெளியீடு {Vs} V → Ns = {Ns}",
  "c.flux":"மாறும் காந்தப்புலம்"
 },
 kn:{
   "sw.ex_charger":"ಫೋನ್ ಚಾರ್ಜರ್ ಮುಖ್ಯ ವಿದ್ಯುತ್‌ನಿಂದ {Vp} V (ವೋಲ್ಟ್: ವಿದ್ಯುತ್ ತಳ್ಳುವಿಕೆ) ತೆಗೆದುಕೊಂಡು ಫೋನ್‌ಗೆ ಸಣ್ಣ ವೋಲ್ಟೇಜ್ ಕೊಡಬೇಕು.","sw.ex_station":"ಒಂದು ವಿದ್ಯುತ್ ಕೇಂದ್ರ {Vp} V ಉತ್ಪಾದಿಸಿ ಅದನ್ನು ವಿದ್ಯುತ್ ಮಾರ್ಗಗಳ ಮೂಲಕ ದೂರಕ್ಕೆ ಕಳುಹಿಸಬೇಕು.","sw.ex_doorbell":"ಬಾಗಿಲ ಗಂಟೆ {Vp} V ಮುಖ್ಯ ವಿದ್ಯುತ್‌ನಿಂದ ನಡೆಯುತ್ತದೆ, ಆದರೆ ಗಂಟೆಯ ಗುಂಡಿ ಮುಟ್ಟಲು ಸುರಕ್ಷಿತವಾಗಿರಬೇಕು.","sw.ex_welder":"ವೆಲ್ಡರ್ ಮುಖ್ಯ ವಿದ್ಯುತ್‌ನಿಂದ {Vp} V ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ, ಲೋಹ ಕರಗಿಸಲು ಅದಕ್ಕೆ ಭಾರೀ ವಿದ್ಯುತ್ ಪ್ರವಾಹ ಬೇಕು.","sw.coils":"ಅದರ ಪರಿವರ್ತಕದ ಮೊದಲ (ಪ್ರಾಥಮಿಕ) ಸುರುಳಿಯಲ್ಲಿ ತಂತಿಯ {Np} ಸುತ್ತುಗಳು, ಎರಡನೇ (ದ್ವಿತೀಯಕ) ಸುರುಳಿಯಲ್ಲಿ {Ns} ಸುತ್ತುಗಳು ಇವೆ.","sw.idea":"ಮೊದಲ ಸುರುಳಿಯಲ್ಲಿನ ಪರ್ಯಾಯ ವಿದ್ಯುತ್ ({ac}) ಕಬ್ಬಿಣದ ತಿರುಳಿನಲ್ಲಿ <b>ಬದಲಾಗುವ</b> ಕಾಂತಕ್ಷೇತ್ರ ಉಂಟುಮಾಡುತ್ತದೆ, ಅದು ಎರಡನೇ ಸುರುಳಿಯಲ್ಲಿ ವೋಲ್ಟೇಜ್ ಉಂಟುಮಾಡುತ್ತದೆ. ವೋಲ್ಟೇಜ್ <b>ಸುತ್ತುಗಳ ಅದೇ ಅನುಪಾತದಲ್ಲಿ</b> ಬದಲಾಗುತ್ತದೆ. ಇದು ಪರ್ಯಾಯ ವಿದ್ಯುತ್ ({ac}) ನಿಂದ ಮಾತ್ರ ಕೆಲಸ ಮಾಡುತ್ತದೆ, ಬ್ಯಾಟರಿಯಿಂದ ಅಲ್ಲ.","sw.out_up":"ಹೊರಗಿನ ವೋಲ್ಟೇಜ್ = {Vp} × {Ns} ÷ {Np} = <b>{Vs} V</b>: ಇದು <b>ಏರಿಕೆ ಪರಿವರ್ತಕ</b>.","sw.out_down":"ಹೊರಗಿನ ವೋಲ್ಟೇಜ್ = {Vp} × {Ns} ÷ {Np} = <b>{Vs} V</b>: ಇದು <b>ಇಳಿಕೆ ಪರಿವರ್ತಕ</b>.","sw.out_same":"ಹೊರಗಿನ ವೋಲ್ಟೇಜ್ = {Vp} × {Ns} ÷ {Np} = <b>{Vs} V</b>: ಇದು <b>ಸಮ ವೋಲ್ಟೇಜ್ ಪರಿವರ್ತಕ</b>.","sw.pwUp":"ಒಳಗಿನ ಶಕ್ತಿ = ಹೊರಗಿನ ಶಕ್ತಿ (ಪರಿಪೂರ್ಣ ಪರಿವರ್ತಕದಲ್ಲಿ): {Vp} × {Ip} = {P} W. ಆದ್ದರಿಂದ ಹೊರಗಿನ ವಿದ್ಯುತ್ ಪ್ರವಾಹ = {P} ÷ {Vs} {eq} <b>{Is} A</b>: ಹೆಚ್ಚು ವೋಲ್ಟೇಜ್, <b>ಕಡಿಮೆ</b> ಪ್ರವಾಹ.","sw.pwDown":"ಒಳಗಿನ ಶಕ್ತಿ = ಹೊರಗಿನ ಶಕ್ತಿ (ಪರಿಪೂರ್ಣ ಪರಿವರ್ತಕದಲ್ಲಿ): {Vp} × {Ip} = {P} W. ಆದ್ದರಿಂದ ಹೊರಗಿನ ವಿದ್ಯುತ್ ಪ್ರವಾಹ = {P} ÷ {Vs} {eq} <b>{Is} A</b>: ಕಡಿಮೆ ವೋಲ್ಟೇಜ್, <b>ಹೆಚ್ಚು</b> ಪ್ರವಾಹ.","sw.same":"ಸಮ ಸುತ್ತುಗಳು ಅದೇ ವೋಲ್ಟೇಜ್ ಮತ್ತು ಪ್ರವಾಹ ಕೊಡುತ್ತವೆ; ಅಂತಹ ಪರಿವರ್ತಕಗಳು ಒಂದು ಸಾಧನವನ್ನು ಮುಖ್ಯ ವಿದ್ಯುತ್‌ನಿಂದ ಸುರಕ್ಷಿತವಾಗಿ ಬೇರೆಯಾಗಿಡಲು ಮಾತ್ರ.","sw.chOk":"ಫೋನ್‌ಗೆ ಕೆಲವೇ ವೋಲ್ಟ್‌ಗಳು ಸರಿ.","sw.chHi":"{Vs} V ಫೋನ್‌ಗೆ ತುಂಬಾ ತುಂಬಾ ಹೆಚ್ಚು!","sw.chMains":"ಮುಖ್ಯ ವಿದ್ಯುತ್ ಭಾಗ ಪ್ರಾಣ ತೆಗೆಯಬಹುದು: ಚಾರ್ಜರ್ ಅನ್ನು ಎಂದಿಗೂ ತೆರೆಯಬೇಡ.","sw.x_station":"ಸಣ್ಣ ಪ್ರವಾಹ ಎಂದರೆ ಉದ್ದದ ತಂತಿಗಳಲ್ಲಿ ತುಂಬಾ ಕಡಿಮೆ ಶಾಖ ವ್ಯರ್ಥ. ಅಧಿಕ ವೋಲ್ಟೇಜ್ ಮಾರ್ಗಗಳು ಪ್ರಾಣ ತೆಗೆಯಬಹುದು: ಅವುಗಳಿಂದ ದೂರವೇ ಇರು.","sw.doorOk":"ಕಡಿಮೆ ವೋಲ್ಟೇಜ್ ಗಂಟೆಯ ತಂತಿಗಳನ್ನು ಸುರಕ್ಷಿತವಾಗಿಸುತ್ತದೆ;","sw.doorHi":"{Vs} V ಇನ್ನು ಸುರಕ್ಷಿತ ಕಡಿಮೆ ವೋಲ್ಟೇಜ್ ಅಲ್ಲ;","sw.doorMains":"ಮುಖ್ಯ ವಿದ್ಯುತ್ ಭಾಗವನ್ನು ಪರವಾನಗಿ ಇರುವ ಎಲೆಕ್ಟ್ರಿಷಿಯನ್ ಮಾತ್ರ ಅಳವಡಿಸಬೇಕು.","sw.x_welder":"ಆ ದೊಡ್ಡ ಪ್ರವಾಹ ತುದಿಯಲ್ಲಿ ಲೋಹ ಕರಗಿಸುತ್ತದೆ. ವೆಲ್ಡಿಂಗ್ ಅನ್ನು ತರಬೇತಿ ಪಡೆದವರು ಮಾತ್ರ ಕಣ್ಣಿನ ರಕ್ಷಣೆಯೊಂದಿಗೆ ಮಾಡುತ್ತಾರೆ.","sw.try":"ಮಾಡಿ ನೋಡು: ದ್ವಿತೀಯಕ ಸುತ್ತುಗಳ ಸ್ಲೈಡರ್ ಏರಿಸಿ, ಹೊರಗಿನ ವೋಲ್ಟೇಜ್ ಏರುವುದನ್ನು ಮತ್ತು ಪ್ರವಾಹ ಇಳಿಯುವುದನ್ನು ನೋಡು.",
  "name":"ಪರಿವರ್ತಕಗಳು (ಟ್ರಾನ್ಸ್‌ಫಾರ್ಮರ್)",
  "fsub":"ಸುತ್ತುಗಳ ಅನುಪಾತದಲ್ಲೇ ವೋಲ್ಟೇಜ್ ಬದಲಾಗುತ್ತದೆ; ಆದರ್ಶ ಪರಿವರ್ತಕ: Vp × Ip = Vs × Is (ಪರ್ಯಾಯ ವಿದ್ಯುತ್‌ನಲ್ಲಿ ಮಾತ್ರ ಕೆಲಸ ಮಾಡುತ್ತದೆ)",
  "idea":"ಪ್ರಾಥಮಿಕ ಸುರುಳಿಯಲ್ಲಿನ ಪರ್ಯಾಯ ವಿದ್ಯುತ್ ಕಬ್ಬಿಣದ ತಿರುಳಿನಲ್ಲಿ ಬದಲಾಗುವ ಕಾಂತಕ್ಷೇತ್ರ ಉಂಟುಮಾಡುತ್ತದೆ. ಆ ಬದಲಾಗುವ ಕ್ಷೇತ್ರ ದ್ವಿತೀಯಕ ಸುರುಳಿಯಲ್ಲಿ ವೋಲ್ಟೇಜ್ ಪ್ರೇರಿಸುತ್ತದೆ. ದ್ವಿತೀಯಕದಲ್ಲಿ ಹೆಚ್ಚು ಸುತ್ತುಗಳಿದ್ದರೆ ವೋಲ್ಟೇಜ್ ಏರುತ್ತದೆ (ಏರಿಕೆ), ಕಡಿಮೆ ಇದ್ದರೆ ಇಳಿಯುತ್ತದೆ (ಇಳಿಕೆ).",
  "p.Vp":"ಪ್ರಾಥಮಿಕ ವೋಲ್ಟೇಜ್ Vp","p.Np":"ಪ್ರಾಥಮಿಕ ಸುತ್ತುಗಳು Np","p.Ns":"ದ್ವಿತೀಯಕ ಸುತ್ತುಗಳು Ns","p.Ip":"ಪ್ರಾಥಮಿಕ ವಿದ್ಯುತ್ ಪ್ರವಾಹ Ip",
  "ex.charger":"🔌 ಮೊಬೈಲ್ ಚಾರ್ಜರ್ ಅಡಾಪ್ಟರ್","ex.station":"🏭 ವಿದ್ಯುತ್ ಸ್ಥಾವರದ ಏರಿಕೆ ಪರಿವರ್ತಕ","ex.doorbell":"🔔 ಕರೆಗಂಟೆಯ ಪರಿವರ್ತಕ","ex.welder":"⚡ ವೆಲ್ಡಿಂಗ್ ಪರಿವರ್ತಕ",
  "v.Vs":"ದ್ವಿತೀಯಕ ವೋಲ್ಟೇಜ್ Vs","v.k":"ಸುತ್ತುಗಳ ಅನುಪಾತ Ns ÷ Np","v.type":"ಬಗೆ","v.Is":"ದ್ವಿತೀಯಕ ವಿದ್ಯುತ್ ಪ್ರವಾಹ Is (ಆದರ್ಶ)","v.P":"ಒಳಬರುವ ಸಾಮರ್ಥ್ಯ = ಹೊರಹೋಗುವ ಸಾಮರ್ಥ್ಯ",
  "ty.up":"ಏರಿಕೆ ಪರಿವರ್ತಕ","ty.down":"ಇಳಿಕೆ ಪರಿವರ್ತಕ","ty.same":"1 : 1 (ಪ್ರತ್ಯೇಕಿಸುವ)",
  "t1":"Vs = Vp × Ns ÷ Np = {Vp} × {Ns} ÷ {Np} = {Vs} V.",
  "t2up":"ದ್ವಿತೀಯಕದಲ್ಲಿ {k} ಪಟ್ಟು ಸುತ್ತುಗಳಿವೆ, ಆದ್ದರಿಂದ ವೋಲ್ಟೇಜ್ {k} ಪಟ್ಟು ಏರುತ್ತದೆ, ಪ್ರವಾಹ ಇಳಿಯುತ್ತದೆ: ಒಳಗೆ {Ip} A, ಹೊರಗೆ {Is} A. ಸಾಮರ್ಥ್ಯ {P} W ಆಗಿಯೇ ಇರುತ್ತದೆ (ಆದರ್ಶ).",
  "t2down":"ದ್ವಿತೀಯಕದಲ್ಲಿ ಸುತ್ತುಗಳು ಕಡಿಮೆ, ಆದ್ದರಿಂದ ವೋಲ್ಟೇಜ್ {Vs} V ಗೆ ({kk} ಪಟ್ಟು ಕಡಿಮೆ) ಇಳಿಯುತ್ತದೆ, ಪ್ರವಾಹ ಏರುತ್ತದೆ: ಒಳಗೆ {Ip} A, ಹೊರಗೆ {Is} A. ಸಾಮರ್ಥ್ಯ {P} W ಆಗಿಯೇ ಇರುತ್ತದೆ (ಆದರ್ಶ).",
  "t2same":"ಸಮ ಸುತ್ತುಗಳಾದರೆ ವೋಲ್ಟೇಜ್ ಅದೇ ({Vs} V). ಇಂತಹ 1 : 1 ಪರಿವರ್ತಕಗಳನ್ನು ಉಪಕರಣವನ್ನು ಮುಖ್ಯ ಸರಬರಾಜಿನಿಂದ ಸುರಕ್ಷಿತವಾಗಿ ಬೇರ್ಪಡಿಸಲು ಮಾತ್ರ ಬಳಸುತ್ತಾರೆ.",
  "t3":"ಕೇಳಿ: ಪರಿವರ್ತಕ ಬ್ಯಾಟರಿಯೊಂದಿಗೆ ಏಕೆ ಕೆಲಸ ಮಾಡುವುದಿಲ್ಲ? (ಅದಕ್ಕೆ ಬದಲಾಗುವ ಕಾಂತಕ್ಷೇತ್ರ ಬೇಕು, ಅದನ್ನು ಪರ್ಯಾಯ ವಿದ್ಯುತ್ ಮಾತ್ರ ಕೊಡುತ್ತದೆ.)",
  "t4.charger":"ಭಾರತದಲ್ಲಿ ಮುಖ್ಯ ಸರಬರಾಜು 230 V (ಅಮೆರಿಕದಲ್ಲಿ 120 V); ಮೊಬೈಲ್‌ಗೆ ಸುಮಾರು 5 V ಸಾಕು. ಚಾರ್ಜರ್ ಅದನ್ನು {Vs} V ಗೆ ಇಳಿಸುತ್ತದೆ; ಹೊಸವುಗಳಲ್ಲಿ ಸಣ್ಣ ಅಧಿಕ ಆವರ್ತನದ ಪರಿವರ್ತಕ ಇರುತ್ತದೆ.",
  "t4.station":"ವಿದ್ಯುತ್ ತಂತಿಗಳು {Vs} V ಸಾಗಿಸುತ್ತವೆ, ಹಾಗಾಗಿ ಪ್ರವಾಹ ಕೇವಲ {Is} A. ಕಡಿಮೆ ಪ್ರವಾಹ ಎಂದರೆ ಉದ್ದದ ತಂತಿಗಳಲ್ಲಿ ಬಹಳ ಕಡಿಮೆ ಉಷ್ಣ ನಷ್ಟ (ನಷ್ಟ ∝ I²).",
  "t4.doorbell":"ಕರೆಗಂಟೆಯ ಪರಿವರ್ತಕ ಕಡಿಮೆ ವೋಲ್ಟೇಜ್ ({Vs} V) ಕೊಡುತ್ತದೆ, ಆದ್ದರಿಂದ ತೆಳು ಗಂಟೆ ತಂತಿಗಳು ಮತ್ತು ಗುಂಡಿ ಮುಟ್ಟಲು ಸುರಕ್ಷಿತ.",
  "t4.welder":"ವೆಲ್ಡಿಂಗ್ ಪರಿವರ್ತಕ ವೋಲ್ಟೇಜನ್ನು {Vs} V ಗೆ ಇಳಿಸಿದರೂ ಬಹಳ ದೊಡ್ಡ ಪ್ರವಾಹ ({Is} A) ಕೊಡುತ್ತದೆ; ಅದು ಕಮಾನಿನಲ್ಲಿ ಲೋಹವನ್ನು ಕರಗಿಸುತ್ತದೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: ಒಂದು ಪರಿವರ್ತಕದ ಪ್ರಾಥಮಿಕದಲ್ಲಿ {Np} ಸುತ್ತುಗಳು, ದ್ವಿತೀಯಕದಲ್ಲಿ {Ns} ಸುತ್ತುಗಳಿವೆ. ಪ್ರಾಥಮಿಕವನ್ನು {Vp} V ಪರ್ಯಾಯ ವಿದ್ಯುತ್‌ಗೆ ಜೋಡಿಸಲಾಗಿದೆ. ದ್ವಿತೀಯಕ ವೋಲ್ಟೇಜ್ ಎಷ್ಟು? ಇದು ಏರಿಕೆಯೋ ಇಳಿಕೆಯೋ?",
  "s1up":"Ns > Np: ಏರಿಕೆ","s1down":"Ns < Np: ಇಳಿಕೆ","s1same":"Ns = Np: ಅದೇ ವೋಲ್ಟೇಜ್",
  "q2":"ಕರೆಗಂಟೆಯ ಪರಿವರ್ತಕ 230 V ಅನ್ನು {Vs} V ಗೆ ಬದಲಿಸುತ್ತದೆ. ಪ್ರಾಥಮಿಕ ಸುರುಳಿಯಲ್ಲಿ {Np} ಸುತ್ತುಗಳಿವೆ. ದ್ವಿತೀಯಕಕ್ಕೆ ಎಷ್ಟು ಸುತ್ತುಗಳು ಬೇಕು?",
  "q3":"ವಿದ್ಯುತ್ ಸ್ಥಾವರದ ಒಂದು ಪರಿವರ್ತಕದ ಪ್ರಾಥಮಿಕದಲ್ಲಿ {Np}, ದ್ವಿತೀಯಕದಲ್ಲಿ {Ns} ಸುತ್ತುಗಳಿವೆ. ಜನಕ {Vp} kV ಕೊಡುತ್ತದೆ. ಹೊರಬರುವ ವೋಲ್ಟೇಜ್ ಎಷ್ಟು?",
  "q4":"ಒಂದು ಆದರ್ಶ ಪರಿವರ್ತಕ 230 V ಮುಖ್ಯ ಸರಬರಾಜಿನಿಂದ {Ip} A ಪಡೆದು {Vs} V ಕೊಡುತ್ತದೆ. ದ್ವಿತೀಯಕ ಎಷ್ಟು ಪ್ರವಾಹ ಕೊಡುತ್ತದೆ?",
  "und.Ns":"ಹೊರಗೆ {Vs} V → Ns = {Ns}",
  "c.flux":"ಬದಲಾಗುವ ಕಾಂತಕ್ಷೇತ್ರ"
 }
},
kw:{
  en:{law:["transformer","step-up","step up","step-down","step down","primary coil","secondary coil","turns ratio"],
    ex:{charger:["charger","adapter","adaptor","phone"],station:["power station","power plant","transmission","grid","pylon"],doorbell:["doorbell","door bell","bell"],welder:["welding","welder"]},
    param:{Vp:["voltage"],Np:["primary"],Ns:["secondary"],Ip:["current"]},tb:["transformer","step-up","step-down","primary coil","secondary coil","turns ratio"]},
  es:{law:["transformador","elevador","reductor","bobina primaria","bobina secundaria"],
    ex:{charger:["cargador","adaptador","celular"],station:["central eléctrica","central","red eléctrica","torre"],doorbell:["timbre"],welder:["soldadura","soldador"]},
    param:{Vp:["voltaje"],Np:["primario"],Ns:["secundario"],Ip:["corriente"]},tb:["transformador","bobina primaria","bobina secundaria"]},
  hi:{law:["ट्रांसफार्मर","ट्रांसफ़ार्मर","परिणामित्र","उच्चायी","अपचायी","प्राथमिक कुंडली","द्वितीयक कुंडली"],
    ex:{charger:["चार्जर","अडैप्टर"],station:["बिजलीघर","विद्युत संयंत्र","ग्रिड"],doorbell:["घंटी"],welder:["वेल्डिंग"]},
    param:{Vp:["वोल्टता"],Np:["प्राथमिक"],Ns:["द्वितीयक"],Ip:["धारा"]},tb:["ट्रांसफार्मर","ट्रांसफ़ार्मर","परिणामित्र","उच्चायी","अपचायी","प्राथमिक कुंडली","द्वितीयक कुंडली"]},
  te:{law:["ట్రాన్స్‌ఫార్మర్","ట్రాన్స్ఫార్మర్","స్టెప్-అప్","స్టెప్-డౌన్","ప్రాథమిక తీగచుట్ట","ద్వితీయ తీగచుట్ట"],
    ex:{charger:["చార్జర్","ఛార్జర్","అడాప్టర్"],station:["విద్యుత్ కేంద్రం","విద్యుత్ కేంద్రంలో"],doorbell:["కాలింగ్ బెల్","బెల్"],welder:["వెల్డింగ్"]},
    param:{Vp:["వోల్టేజి"],Np:["ప్రాథమిక"],Ns:["ద్వితీయ"],Ip:["విద్యుత్ ప్రవాహం"]},tb:["ట్రాన్స్‌ఫార్మర్","ట్రాన్స్ఫార్మర్","స్టెప్-అప్","స్టెప్-డౌన్"]},
  ta:{law:["மின்மாற்றி","ஏற்று மின்மாற்றி","இறக்கு மின்மாற்றி","முதன்மைச் சுருள்","துணைச் சுருள்"],
    ex:{charger:["மின்னேற்றி","சார்ஜர்"],station:["மின்நிலைய","மின் நிலைய"],doorbell:["அழைப்பு மணி"],welder:["வெல்டிங்","பற்றவை"]},
    param:{Vp:["மின்னழுத்தம்"],Np:["முதன்மை"],Ns:["துணை"],Ip:["மின்னோட்டம்"]},tb:["மின்மாற்றி","முதன்மைச் சுருள்","துணைச் சுருள்"]},
  kn:{law:["ಪರಿವರ್ತಕ","ಟ್ರಾನ್ಸ್‌ಫಾರ್ಮರ್","ಟ್ರಾನ್ಸ್ಫಾರ್ಮರ್","ಏರಿಕೆ ಪರಿವರ್ತಕ","ಇಳಿಕೆ ಪರಿವರ್ತಕ","ಪ್ರಾಥಮಿಕ ಸುರುಳಿ","ದ್ವಿತೀಯಕ ಸುರುಳಿ"],
    ex:{charger:["ಚಾರ್ಜರ್","ಅಡಾಪ್ಟರ್"],station:["ವಿದ್ಯುತ್ ಸ್ಥಾವರ"],doorbell:["ಕರೆಗಂಟೆ"],welder:["ವೆಲ್ಡಿಂಗ್"]},
    param:{Vp:["ವೋಲ್ಟೇಜ್"],Np:["ಪ್ರಾಥಮಿಕ"],Ns:["ದ್ವಿತೀಯಕ"],Ip:["ಪ್ರವಾಹ"]},tb:["ಪರಿವರ್ತಕ","ಟ್ರಾನ್ಸ್‌ಫಾರ್ಮರ್","ಟ್ರಾನ್ಸ್ಫಾರ್ಮರ್"]}
}
});
})(window.TB);
