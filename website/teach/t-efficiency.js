// Machines & Efficiency — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='efficiency', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
// energies (J, kJ, or W = J each second) and percentages are read from the prompt here: the shared parser has no energy or % kind
const EN_RE=/(\d+(?:\.\d+)?)\s*(kj|kilojoules?|joules?|julios?|j|kw|w|watts?|vatios?|किलोजूल|जूल|वाट|కిలోజౌల్|జౌల్|వాట్|கிலோஜூல்|ஜூல்|வாட்|ಕಿಲೋಜೌಲ್|ಜೌಲ್|ವ್ಯಾಟ್)(?![a-z])/g;
const PC_RE=/(\d+(?:\.\d+)?)\s*(%|percent|per cent|por ciento|प्रतिशत|శాతం|சதவீத|ಶೇಕಡ)/;
TB.topic({
id:ID, subj:'phy', ord:7.9,
hint:[],
route:[{kw:'effb', s:9}],   // efficiency words (any language) beat the power topic's "led bulb" and Ohm's "bulb"
formula:'η = E<sub>u</sub> ÷ E<sub>i</sub> × 100 %',
params:{ Ein:{l:'p.Ein',u:'J',min:1,max:20000,step:1}, eta:{l:'p.eta',u:'%',min:1,max:100,step:1} },
examples:[
  {id:'well',set:{Ein:500,eta:80}},
  {id:'ramp',set:{Ein:2500,eta:72}},
  {id:'bulb',set:{Ein:60,eta:5}},
  {id:'gears',set:{Ein:1000,eta:95}}
],
calc(p){ const Eu=p.Ein*p.eta/100; return {Eu,Ew:p.Ein-Eu}; },
// mechanical advantage MA = load ÷ effort = η × ideal MA (fixed pulley: ideal 1; the ramp drawn: 3.5 m long, 1 m high → ideal 3.5)
ma(p,ex){ const I=ex.id==='ramp'?3.5:1, M=I*p.eta/100; return ex.id==='ramp'?{I,M,load:p.Ein*p.eta/100,eff:p.Ein/3.5}:{I,M}; },
vals(p,r,ex){ const v=[[tx('v.in'),fmt(p.Ein)+' J'],[tx('v.out'),fmt(r.Eu)+' J'],[tx('v.waste'),fmt(r.Ew)+' J'],[tx('v.eta'),fmt(p.eta)+' %'],[tx('v.check'),fmt(r.Eu)+' + '+fmt(r.Ew)+' = '+fmt(p.Ein)+' J']];
  if(ex.id==='well'||ex.id==='ramp'){ const m=this.ma(p,ex); v.push([tx('v.MA'),fmt(m.I)+' × '+fmt(p.eta)+' % = '+fmt(m.M,2)]); } return v; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const I=fmt(p.Ein), U=fmt(r.Eu), Wd=fmt(r.Ew), e=fmt(p.eta), out=[], S=(k,v)=>tx('sw.'+k,v), v={I,U,Wd,e};
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const ok=['well','ramp','bulb','gears'].includes(ex.id);
  if(ok) out.push(S(ex.id,v));
  out.push(S('idea'));
  out.push(S('useful',v)+(ok?' '+S(ex.id+'2'):''));
  out.push(p.eta>=100?S('waste100',v):S('waste',v)+(ex.id==='bulb'?' '+S('bulbHot'):''));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return [tx('t1',{Eu:fmt(r.Eu),Ein:fmt(p.Ein),eta:fmt(p.eta)}),
  p.eta>=100?tx('t2i'):tx('t2',{Ew:fmt(r.Ew),Ein:fmt(p.Ein),Eu:fmt(r.Eu)}),
  tx('t3'), tx('t4.'+ex.id,{Ein:fmt(p.Ein),Eu:fmt(r.Eu),eta:fmt(p.eta)})].concat(ex.id==='well'||ex.id==='ramp'?(m=>[tx('ma.'+ex.id,{eta:fmt(p.eta),M:fmt(m.M,2),load:fmt(m.load||0),eff:fmt(m.eff||0)})])(this.ma(p,ex)):[]); },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const done=t>=999, tt=done?3:t%6, u=done?1:clamp(tt/4,0,1), ink=THEME.ink, f=p.eta/100, gy=460;
  // ---- the machine (left half)
  if(ex.id!=='bulb'){ c.fillStyle=ex.id==='gears'?'#607d8b':'#7cb342'; c.fillRect(0,gy,450,H-gy); }
  if(ex.id==='well'){
    c.fillStyle='#8d6e63'; rr(c,90,gy-90,200,90,8); c.fill(); c.strokeStyle='#5d4037'; c.lineWidth=2; for(let y=gy-90;y<gy;y+=22){ c.beginPath(); c.moveTo(90,y); c.lineTo(290,y); c.stroke(); }
    c.fillStyle='#1a237e'; c.fillRect(110,gy-6,160,6);
    c.fillStyle='#6d4c41'; c.fillRect(100,gy-300,12,210); c.fillRect(268,gy-300,12,210); c.fillRect(100,gy-306,180,12);
    const wa=done?0:t*3; c.strokeStyle='#4e342e'; c.lineWidth=6; c.beginPath(); c.arc(190,gy-270,26,0,7); c.stroke();
    c.lineWidth=3; for(let k=0;k<4;k++){ const a=wa+k*Math.PI/2; c.beginPath(); c.moveTo(190,gy-270); c.lineTo(190+26*Math.cos(a),gy-270+26*Math.sin(a)); c.stroke(); }
    const by=gy-40-u*170; c.strokeStyle='#bcaaa4'; c.lineWidth=3; c.beginPath(); c.moveTo(164,gy-270); c.lineTo(164,by); c.moveTo(216,gy-270); c.lineTo(330,gy-150); c.stroke();
    c.fillStyle='#546e7a'; c.beginPath(); c.moveTo(146,by); c.lineTo(182,by); c.lineTo(178,by+38); c.lineTo(150,by+38); c.closePath(); c.fill(); c.fillStyle='#4fc3f7'; c.fillRect(150,by+4,28,8);
    person(c,350,gy,1.5,'#f4511e','push');
  } else if(ex.id==='ramp'){
    c.fillStyle='#1565c0'; rr(c,300,gy-170,150,110,8); c.fill(); c.fillStyle='#0d47a1'; rr(c,250,gy-60,200,20,4); c.fill(); c.fillStyle='#212121'; [290,410].forEach(x=>{ c.beginPath(); c.arc(x,gy-20,22,0,7); c.fill(); });
    c.fillStyle='#a1887f'; c.beginPath(); c.moveTo(40,gy); c.lineTo(250,gy-60); c.lineTo(250,gy-50); c.lineTo(60,gy); c.closePath(); c.fill();
    const s=u*0.92, cx=50+s*200, cy=gy-s*57; c.save(); c.translate(cx,cy); c.rotate(-Math.atan2(60,210)); c.fillStyle='#ffb300'; c.fillRect(-20,-40,40,40); c.strokeStyle='#e65100'; c.lineWidth=2; c.strokeRect(-20,-40,40,40); c.restore();
    person(c,cx-34,cy+10,1.3,'#43a047','push');
  } else if(ex.id==='bulb'){
    const led=p.eta>=20, glow=0.25+0.75*f, fl=done?1:0.85+0.15*Math.sin(t*9);
    c.strokeStyle=THEME.muted; c.lineWidth=3; c.beginPath(); c.moveTo(220,0); c.lineTo(220,110); c.stroke();
    c.fillStyle='#9e9e9e'; rr(c,200,110,40,40,6); c.fill();
    const gr=c.createRadialGradient(220,200,10,220,200,150*glow*fl+30); gr.addColorStop(0,led?'rgba(255,255,255,0.9)':'rgba(255,183,77,0.9)'); gr.addColorStop(1,'rgba(255,235,59,0)'); c.fillStyle=gr; c.beginPath(); c.arc(220,200,190,0,7); c.fill();
    c.fillStyle=led?'#f5f5f5':'rgba(255,224,130,0.85)'; c.beginPath(); c.arc(220,200,55,0,7); c.fill();
    if(led){ c.fillStyle='#ffeb3b'; for(let k=0;k<3;k++) rr(c,196+k*18,190,12,12,3), c.fill(); }
    else { c.strokeStyle='#ff6f00'; c.lineWidth=3; c.beginPath(); for(let k=0;k<=8;k++){ const x=196+k*6, y=200+(k%2?-8:8); k?c.lineTo(x,y):c.moveTo(x,y); } c.stroke(); }
    const nL=Math.round(2+10*f), nH=Math.round(2+10*(1-f));
    c.strokeStyle='#ffd54f'; c.lineWidth=3; for(let k=0;k<nL;k++){ const a=Math.PI*(0.6+1.8*k/Math.max(1,nL)), d0=70+((done?0:t*60)+k*13)%60; c.beginPath(); c.moveTo(220+Math.cos(a)*d0,200+Math.sin(a)*d0); c.lineTo(220+Math.cos(a)*(d0+22),200+Math.sin(a)*(d0+22)); c.stroke(); }
    c.strokeStyle='#ef5350'; c.lineWidth=2.5; for(let k=0;k<nH;k++){ const x=120+k*200/Math.max(1,nH-1), y0=120-((done?0:t*40)+k*17)%60; c.beginPath(); for(let j=0;j<5;j++){ const y=y0+j*8; c.lineTo(x+Math.sin(y*0.3)*5,y); } c.stroke(); }
    label(c,led?tx('c.led'):tx('c.fil'),220,330,THEME.gold,16);
  } else {
    const a=done?0:t*2.5; c.strokeStyle='#37474f'; c.lineWidth=6; [[120,380],[330,380]].forEach(([x,y])=>{ c.beginPath(); c.arc(x,y,62,0,7); c.stroke(); for(let k=0;k<6;k++){ const b=a+k*Math.PI/3; c.lineWidth=2; c.beginPath(); c.moveTo(x,y); c.lineTo(x+62*Math.cos(b),y+62*Math.sin(b)); c.stroke(); } c.lineWidth=6; });
    c.strokeStyle='#d32f2f'; c.lineWidth=6; c.beginPath(); c.moveTo(120,380); c.lineTo(220,300); c.lineTo(330,380); c.moveTo(220,300); c.lineTo(200,270); c.moveTo(220,300); c.lineTo(310,290); c.stroke();
    c.strokeStyle='#212121'; c.lineWidth=3; c.beginPath(); c.arc(220,380,26,0,7); c.stroke(); c.beginPath(); c.arc(330,380,12,0,7); c.stroke();
    c.beginPath(); c.moveTo(220,354); c.lineTo(330,368); c.moveTo(220,406); c.lineTo(330,392); c.stroke();
    c.fillStyle='#ffca28'; for(let k=0;k<6;k++){ const s=((done?0:t*0.6)+k/6)%1; c.beginPath(); c.arc(220+110*s,354+14*s,3.5,0,7); c.fill(); }
    c.save(); c.translate(220,380); c.rotate(a*0.9); c.strokeStyle='#757575'; c.lineWidth=5; c.beginPath(); c.moveTo(-34,0); c.lineTo(34,0); c.stroke(); c.restore();
    person(c,236,300,1.3,'#5e35b1');
  }
  // ---- energy flow (Sankey): input splits into useful and wasted
  const x0=480, x1=640, x2=920, top=190, Hb=150, hu=Math.max(2,Hb*f), hw=Hb-hu, yb=top+Hb;
  c.fillStyle=THEME.panel; rr(c,x0-20,top-50,x2-x0+36,H-top+40,14); c.fill();
  c.fillStyle='rgba(120,144,156,0.75)'; c.fillRect(x0,top,x1-x0,Hb);
  c.fillStyle='rgba(61,220,151,0.85)'; c.fillRect(x1,top,x2-x1,hu);
  const wc=x1+90; if(hw>0.5){ const cy=top+hu+hw/2; c.save(); c.strokeStyle='rgba(255,112,67,0.8)'; c.lineWidth=hw; c.lineCap='butt'; c.beginPath(); c.moveTo(x1,cy); c.quadraticCurveTo(wc,cy,wc,Math.min(cy+90,H-60)); c.lineTo(wc,H-50); c.stroke(); c.restore(); }
  c.fillStyle='#fff'; const tf=done?0:t;
  for(let k=0;k<8;k++){ const s=(tf*0.35+k/8)%1; c.beginPath(); c.arc(x0+s*(x1-x0),top+Hb*((k*37)%100)/100,3,0,7); c.fill(); }
  for(let k=0;k<6;k++){ const s=(tf*0.35+k/6)%1; c.beginPath(); c.arc(x1+s*(x2-x1-10),top+hu/2,3,0,7); c.fill(); }
  label(c,tx('c.in')+' '+fmt(p.Ein)+' J',(x0+x1)/2,top-22,ink,15);
  label(c,tx('c.useful')+' '+fmt(r.Eu)+' J ('+fmt(p.eta)+' %)',x2-6,top-22,THEME.good,15,'right');
  label(c,tx('c.waste')+' '+fmt(r.Ew)+' J',wc,H-28,THEME.fric,15);
  // efficiency meter
  const mx=x1+180, my=top+Hb+60, mw=x2-mx-5; if(mw>60){ c.fillStyle=THEME.grid; rr(c,mx,my,mw,18,9); c.fill(); c.fillStyle=THEME.good; rr(c,mx,my,Math.max(6,mw*f*u),18,9); c.fill();
    label(c,'η = '+fmt(p.eta)+' %',mx+mw/2,my+42,THEME.good,16); }
  readout(c,['η = '+tx('c.useful')+' ÷ '+tx('c.in')+' × 100 %','= '+fmt(r.Eu)+' ÷ '+fmt(p.Ein)+' × 100 %','= '+fmt(p.eta)+' %'],W-430,12);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{Ein:fmt(p.Ein),Eu:fmt(r.Eu)}),steps:[tx('s1'),`η = ${fmt(r.Eu)} ÷ ${fmt(p.Ein)} × 100 % = ${fmt(p.eta)} %`,tx('s1w',{Ein:fmt(p.Ein),Eu:fmt(r.Eu),Ew:fmt(r.Ew)})],ans:tx('a1',{eta:fmt(p.eta),Ew:fmt(r.Ew)})};
  const E2=pick([200,400,500,800,1000]), e2=pick([25,40,50,60,75,80]), U2=E2*e2/100;
  const q2={q:tx('q2',{Ein:E2,Eu:fmt(U2)}),steps:[tx('s1'),`η = ${fmt(U2)} ÷ ${E2} × 100 %`],ans:`η = ${e2} %`};
  const P3=pick([10,20,40,60,100]), e3=pick([5,10,20,40]), L3=P3*e3/100;
  const q3={q:tx('q3',{P:P3,eta:e3}),steps:[tx('s3a',{P:P3,eta:e3,L:fmt(L3)}),tx('s3b',{P:P3,L:fmt(L3),H:fmt(P3-L3)})],ans:tx('a3',{L:fmt(L3),H:fmt(P3-L3)})};
  const U4=pick([300,600,900,1200]), e4=pick([60,75]), I4=U4*100/e4;
  const q4={q:tx('q4',{Eu:U4,eta:e4}),steps:[tx('s4'),`${tx('c.in')} = ${U4} × 100 ÷ ${e4}`],ans:`${tx('c.in')} = ${fmt(I4)} J`};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){
  const es=[]; let m; EN_RE.lastIndex=0;
  while((m=EN_RE.exec(q))){ const k=/^k/.test(m[2])||/किलो|కిలో|கிலோ|ಕಿಲೋ/.test(m[2])?1000:1; es.push(+m[1]*k); }
  const pm=PC_RE.exec(q); nums.forEach(n=>{ if(!n.kind&&(es.includes(n.v)||es.includes(n.v*1000)||(pm&&n.v===+pm[1]))) n.kind='used'; });
  if(es.length>=2){ const a=Math.max(es[0],es[1]), b=Math.min(es[0],es[1]); setP('Ein',a,tx('und.in',{v:fmt(a)})); if(!pm&&a>0) setP('eta',b/a*100,tx('und.eta',{u:fmt(b),i:fmt(a),e:fmt(b/a*100)})); }
  else if(es.length===1) setP('Ein',es[0],tx('und.in',{v:fmt(es[0])}));
  if(pm) setP('eta',+pm[1]);
},
tests:[
  ["en","pulley at a well: 500 J of effort lifts the bucket, 400 J useful. efficiency?","well",{"Ein":500,"eta":80}],
  ["en","loading a truck with a ramp: 2500 J in, efficiency 72%","ramp",{"Ein":2500,"eta":72}],
  ["en","filament bulb uses 60 J each second and gives 3 J of light: efficiency","bulb",{"Ein":60,"eta":5}],
  ["en","LED bulb efficiency 40 %","bulb",{"Ein":60,"eta":40}],
  ["en","bicycle gears and chain: 1000 J in, 950 J reaches the wheel, efficiency","gears",{"Ein":1000,"eta":95}],
  ["es","eficiencia de una polea en un pozo: 600 J de entrada, 450 J útiles","well",{"Ein":600,"eta":75}],
  ["hi","कुएँ की घिरनी: 500 जूल ऊर्जा देकर 400 जूल उपयोगी ऊर्जा, दक्षता","well",{"Ein":500,"eta":80}],
  ["te","ఫిలమెంట్ బల్బు 60 జౌల్ తీసుకుని 3 జౌల్ కాంతి ఇస్తుంది, దక్షత","bulb",{"Ein":60,"eta":5}],
  ["ta","சைக்கிள் கியர்: 1000 ஜூல் உள்ளீடு, பயனுறு திறன் 95 சதவீதம்","gears",{"Ein":1000,"eta":95}],
  ["kn","ಲಾರಿಗೆ ಇಳಿಜಾರು ಹಲಗೆಯಿಂದ ಹೇರುವುದು: 2500 ಜೌಲ್, ದಕ್ಷತೆ 72%","ramp",{"Ein":2500,"eta":72}]
],
i18n:{
 en:{
  "sw.well":"A pulley at a well lifts a bucket of water. We put in {I} J (joules: the unit of energy) of effort.","sw.ramp":"Workers push a box up a ramp into a truck. They put in {I} J (joules: the unit of energy) of work.","sw.bulb":"A bulb takes in {I} J (joules: the unit of energy) of electricity every second. We want light from it.","sw.gears":"A rider pushes the pedals with {I} J (joules: the unit of energy). The chain and gears carry it to the back wheel.","sw.idea":"No machine is perfect. Part of the energy does the job (<b>useful</b>), the rest is lost as heat and sound (<b>wasted</b>). <b>Efficiency</b> is the percent that is useful.","sw.useful":"Useful energy = {I} × {e} ÷ 100 = <b>{U} J</b>.","sw.well2":"That is the energy that really lifts the bucket.","sw.ramp2":"That is the energy that really raises the box.","sw.bulb2":"That is the energy that comes out as light each second.","sw.gears2":"That is the energy that really turns the back wheel.","sw.waste100":"Wasted energy = {I} − {U} = 0 J. A real machine can <b>never</b> reach 100 %: there is always some friction (rubbing), so this is only a dream machine.","sw.waste":"Wasted energy = {I} − {U} = <b>{Wd} J</b>. Nothing is destroyed: useful + wasted is still {I} J.","sw.bulbHot":"The wasted part comes out as heat, so a bulb with low efficiency gets hot.","sw.try":"Try it: move the efficiency slider and watch the green \"useful\" band grow and the orange \"wasted\" band shrink.",
  "name":"Machines & Efficiency",
  "v.MA":"mechanical advantage (ideal × η)","ma.well":"Mechanical advantage MA = load ÷ effort. A single fixed pulley has ideal MA = 1: it only changes the direction of the pull. With friction the real MA is {M}, so the pull must be a little more than the bucket's weight. A movable pulley gives MA = 2, a block and tackle even more.","ma.ramp":"Mechanical advantage MA = load ÷ effort. This ramp is 3.5 m long and 1 m high, so its ideal MA = length ÷ height = 3.5; with η = {eta} % the real MA is {M}. Here a push of {eff} N along the ramp raises a {load} N box.",
  "short":"η = out ÷ in × 100 %",
  "fsub":"efficiency η = useful energy out (E<sub>u</sub>) ÷ energy in (E<sub>i</sub>) × 100 %",
  "idea":"No machine gives out more energy than it takes in. Some always leaves as heat (friction) or sound, so the useful part is less than 100 %. Energy in = useful + wasted.",
  "p.Ein":"energy in","p.eta":"efficiency η",
  "ex.well":"🪣 Pulley at a well","ex.ramp":"🚚 Ramp loading a truck","ex.bulb":"💡 LED vs filament bulb","ex.gears":"🚲 Bicycle gears and chain",
  "v.in":"energy in","v.out":"useful energy out","v.waste":"wasted energy (mostly heat)","v.eta":"efficiency η","v.check":"useful + wasted = in",
  "t1":"Efficiency = useful ÷ in × 100 % = {Eu} ÷ {Ein} × 100 % = {eta} %.",
  "t2":"The other {Ew} J is wasted, mostly as heat from friction (and some sound). It is not destroyed: {Eu} J + {Ew} J = {Ein} J.",
  "t2i":"100 % is an ideal machine with no friction. Real machines never reach it: some energy always escapes as heat and sound.",
  "t3":"Ask: can a machine be more than 100 % efficient? (No: it would have to make energy from nothing.)",
  "t4.well":"Oiling the pulley's axle cuts friction, so more of the {Ein} J lifts the bucket. A pulley makes the lift easier by changing the direction of the pull, not by saving energy.",
  "t4.ramp":"A ramp lets a smaller force raise the load, but the push is longer and the box rubs on the ramp: only {eta} % of the work becomes the box's height energy.",
  "t4.bulb":"A filament bulb turns only about 5 % of its energy into light; an LED about 40 %. Here {Eu} J of every {Ein} J becomes light, the rest heat. That is why LEDs stay cool.",
  "t4.gears":"A clean, oiled chain and gears pass on about 95 % of the rider's energy. A dry, rusty chain wastes much more as heat and noise.",
  "q1":"On the board: a machine takes in {Ein} J and gives {Eu} J of useful energy. What is its efficiency, and how much energy is wasted?",
  "s1":"η = useful ÷ in × 100 %","s1w":"wasted = {Ein} − {Eu} = {Ew} J","a1":"η = {eta} %, wasted {Ew} J",
  "q2":"An electric motor takes in {Ein} J and lifts a load, giving it {Eu} J of potential energy. What is the motor's efficiency?",
  "q3":"A bulb takes in {P} J of electrical energy each second and is {eta} % efficient. How much light and how much heat does it give each second?",
  "s3a":"light = {P} × {eta} ÷ 100 = {L} J","s3b":"heat = {P} − {L} = {H} J","a3":"light {L} J, heat {H} J each second",
  "q4":"A water pump must give {Eu} J of useful energy. It is {eta} % efficient. How much energy must go in?",
  "s4":"in = useful × 100 ÷ η",
  "und.in":"energy in = {v} J","und.eta":"η = {u} ÷ {i} × 100 % = {e} %",
  "c.in":"in","c.useful":"useful","c.waste":"wasted","c.led":"LED: cool, bright","c.fil":"Filament: hot"
 },
 es:{
  "sw.well":"Una polea en un pozo sube un cubo de agua. Ponemos {I} J (julios: la unidad de energía) de esfuerzo.","sw.ramp":"Unos trabajadores empujan una caja por una rampa hasta un camión. Ponen {I} J (julios: la unidad de energía) de trabajo.","sw.bulb":"Una bombilla recibe {I} J (julios: la unidad de energía) de electricidad cada segundo. Queremos que dé luz.","sw.gears":"Un ciclista empuja los pedales con {I} J (julios: la unidad de energía). La cadena y los engranajes la llevan a la rueda de atrás.","sw.idea":"Ninguna máquina es perfecta. Una parte de la energía hace el trabajo (<b>útil</b>), el resto se pierde como calor y sonido (<b>desperdicio</b>). La <b>eficiencia</b> es el porcentaje que es útil.","sw.useful":"Energía útil = {I} × {e} ÷ 100 = <b>{U} J</b>.","sw.well2":"Es la energía que de verdad sube el cubo.","sw.ramp2":"Es la energía que de verdad sube la caja.","sw.bulb2":"Es la energía que sale como luz cada segundo.","sw.gears2":"Es la energía que de verdad hace girar la rueda de atrás.","sw.waste100":"Energía desperdiciada = {I} − {U} = 0 J. Una máquina real <b>nunca</b> llega al 100 %: siempre hay algo de fricción (roce), así que esta es solo una máquina de ensueño.","sw.waste":"Energía desperdiciada = {I} − {U} = <b>{Wd} J</b>. Nada se destruye: útil + desperdicio sigue siendo {I} J.","sw.bulbHot":"La parte desperdiciada sale como calor, por eso una bombilla de baja eficiencia se calienta.","sw.try":"Pruébalo: mueve el control de la eficiencia y mira cómo crece la franja verde \"útil\" y se encoge la naranja \"desperdicio\".",
  "name":"Máquinas y eficiencia",
  "v.MA":"ventaja mecánica (ideal × η)","ma.well":"Ventaja mecánica VM = carga ÷ esfuerzo. Una polea fija simple tiene VM ideal = 1: solo cambia la dirección del tirón. Con rozamiento la VM real es {M}, así que hay que tirar un poco más que el peso del cubo. Una polea móvil da VM = 2, y un polipasto aún más.","ma.ramp":"Ventaja mecánica VM = carga ÷ esfuerzo. Esta rampa mide 3.5 m de largo y 1 m de alto, así que su VM ideal = largo ÷ alto = 3.5; con η = {eta} % la VM real es {M}. Aquí un empuje de {eff} N a lo largo de la rampa sube una caja de {load} N.",
  "short":"η = útil ÷ entrada × 100 %",
  "fsub":"eficiencia η = energía útil que sale (E<sub>u</sub>) ÷ energía que entra (E<sub>i</sub>) × 100 %",
  "idea":"Ninguna máquina da más energía de la que recibe. Siempre se escapa algo como calor (fricción) o sonido, así que la parte útil es menor que el 100 %. Energía de entrada = útil + desperdiciada.",
  "p.Ein":"energía de entrada","p.eta":"eficiencia η",
  "ex.well":"🪣 Polea en un pozo","ex.ramp":"🚚 Rampa para cargar un camión","ex.bulb":"💡 Foco LED frente a foco de filamento","ex.gears":"🚲 Engranajes y cadena de bicicleta",
  "v.in":"energía de entrada","v.out":"energía útil","v.waste":"energía desperdiciada (sobre todo calor)","v.eta":"eficiencia η","v.check":"útil + desperdiciada = entrada",
  "t1":"Eficiencia = útil ÷ entrada × 100 % = {Eu} ÷ {Ein} × 100 % = {eta} %.",
  "t2":"Los otros {Ew} J se desperdician, sobre todo como calor por fricción (y algo de sonido). No se destruyen: {Eu} J + {Ew} J = {Ein} J.",
  "t2i":"El 100 % es una máquina ideal sin fricción. Las máquinas reales nunca lo alcanzan: siempre se escapa algo de energía como calor y sonido.",
  "t3":"Pregunta: ¿puede una máquina tener más del 100 % de eficiencia? (No: tendría que crear energía de la nada.)",
  "t4.well":"Aceitar el eje de la polea reduce la fricción, así que más de los {Ein} J suben el balde. La polea facilita el trabajo cambiando la dirección del tirón, no ahorrando energía.",
  "t4.ramp":"La rampa permite subir la carga con menos fuerza, pero el empuje es más largo y la caja roza la rampa: solo el {eta} % del trabajo se convierte en energía de altura de la caja.",
  "t4.bulb":"Un foco de filamento convierte solo un 5 % de su energía en luz; un LED, un 40 %. Aquí {Eu} J de cada {Ein} J se vuelven luz y el resto calor. Por eso los LED no se calientan tanto.",
  "t4.gears":"Una cadena limpia y aceitada transmite cerca del 95 % de la energía del ciclista. Una cadena seca y oxidada desperdicia mucho más en calor y ruido.",
  "q1":"En la pizarra: una máquina recibe {Ein} J y da {Eu} J de energía útil. ¿Cuál es su eficiencia y cuánta energía se desperdicia?",
  "s1":"η = útil ÷ entrada × 100 %","s1w":"desperdiciada = {Ein} − {Eu} = {Ew} J","a1":"η = {eta} %, desperdiciada {Ew} J",
  "q2":"Un motor eléctrico recibe {Ein} J y sube una carga, dándole {Eu} J de energía potencial. ¿Cuál es la eficiencia del motor?",
  "q3":"Un foco recibe {P} J de energía eléctrica cada segundo y tiene una eficiencia del {eta} %. ¿Cuánta luz y cuánto calor da cada segundo?",
  "s3a":"luz = {P} × {eta} ÷ 100 = {L} J","s3b":"calor = {P} − {L} = {H} J","a3":"luz {L} J, calor {H} J cada segundo",
  "q4":"Una bomba de agua debe dar {Eu} J de energía útil. Su eficiencia es del {eta} %. ¿Cuánta energía debe recibir?",
  "s4":"entrada = útil × 100 ÷ η",
  "und.in":"energía de entrada = {v} J","und.eta":"η = {u} ÷ {i} × 100 % = {e} %",
  "c.in":"entrada","c.useful":"útil","c.waste":"desperdicio","c.led":"LED: fresco, brillante","c.fil":"Filamento: caliente"
 },
 hi:{
  "sw.well":"कुएँ पर लगी घिरनी पानी की बाल्टी उठाती है। हम {I} J (जूल: ऊर्जा की इकाई) का प्रयास लगाते हैं।","sw.ramp":"मज़दूर एक बक्से को ढलान पर धकेलकर ट्रक में चढ़ाते हैं। वे {I} J (जूल: ऊर्जा की इकाई) का कार्य लगाते हैं।","sw.bulb":"एक बल्ब हर सेकंड {I} J (जूल: ऊर्जा की इकाई) बिजली लेता है। हमें उससे प्रकाश चाहिए।","sw.gears":"एक साइकिल सवार पैडल को {I} J (जूल: ऊर्जा की इकाई) से धकेलता है। चेन और गियर इसे पिछले पहिए तक ले जाते हैं।","sw.idea":"कोई भी मशीन पूरी तरह सही नहीं होती। ऊर्जा का एक भाग काम करता है (<b>उपयोगी</b>), बाकी ऊष्मा और ध्वनि के रूप में खो जाता है (<b>व्यर्थ</b>)। <b>दक्षता</b> वह प्रतिशत है जो उपयोगी है।","sw.useful":"उपयोगी ऊर्जा = {I} × {e} ÷ 100 = <b>{U} J</b>।","sw.well2":"यही वह ऊर्जा है जो सच में बाल्टी उठाती है।","sw.ramp2":"यही वह ऊर्जा है जो सच में बक्से को ऊपर उठाती है।","sw.bulb2":"यही वह ऊर्जा है जो हर सेकंड प्रकाश बनकर निकलती है।","sw.gears2":"यही वह ऊर्जा है जो सच में पिछला पहिया घुमाती है।","sw.waste100":"व्यर्थ ऊर्जा = {I} − {U} = 0 J। असली मशीन <b>कभी</b> 100 % तक नहीं पहुँचती: कुछ घर्षण (रगड़) हमेशा होता है, इसलिए यह केवल सपनों की मशीन है।","sw.waste":"व्यर्थ ऊर्जा = {I} − {U} = <b>{Wd} J</b>। कुछ भी नष्ट नहीं होता: उपयोगी + व्यर्थ अब भी {I} J है।","sw.bulbHot":"व्यर्थ भाग ऊष्मा बनकर निकलता है, इसलिए कम दक्षता वाला बल्ब गरम हो जाता है।","sw.try":"करके देखिए: दक्षता का स्लाइडर खिसकाइए और हरी \"उपयोगी\" पट्टी को बढ़ते और नारंगी \"व्यर्थ\" पट्टी को घटते देखिए।",
  "name":"मशीनें और दक्षता",
  "v.MA":"यांत्रिक लाभ (आदर्श × η)","ma.well":"यांत्रिक लाभ MA = भार ÷ प्रयास। एक स्थिर घिरनी का आदर्श MA = 1 है: वह केवल खींचने की दिशा बदलती है। घर्षण के साथ वास्तविक MA {M} है, इसलिए बाल्टी के भार से थोड़ा अधिक खींचना पड़ता है। चल घिरनी से MA = 2 मिलता है, घिरनी-समूह से और अधिक।","ma.ramp":"यांत्रिक लाभ MA = भार ÷ प्रयास। यह ढलान 3.5 m लंबा और 1 m ऊँचा है, इसलिए आदर्श MA = लंबाई ÷ ऊँचाई = 3.5; η = {eta} % होने पर वास्तविक MA {M} है। यहाँ ढलान के साथ {eff} N का धक्का {load} N के बक्से को ऊपर उठाता है।",
  "short":"η = उपयोगी ÷ निवेश × 100 %",
  "fsub":"दक्षता η = उपयोगी निर्गत ऊर्जा (E<sub>u</sub>) ÷ निवेश ऊर्जा (E<sub>i</sub>) × 100 %",
  "idea":"कोई मशीन जितनी ऊर्जा लेती है उससे अधिक नहीं देती। कुछ ऊर्जा हमेशा ऊष्मा (घर्षण) या ध्वनि बनकर निकल जाती है, इसलिए उपयोगी भाग 100 % से कम रहता है। निवेश ऊर्जा = उपयोगी + व्यर्थ।",
  "p.Ein":"निवेश ऊर्जा","p.eta":"दक्षता η",
  "ex.well":"🪣 कुएँ पर घिरनी","ex.ramp":"🚚 ढलान से ट्रक में सामान चढ़ाना","ex.bulb":"💡 LED बनाम तंतु बल्ब","ex.gears":"🚲 साइकिल के गियर और चेन",
  "v.in":"निवेश ऊर्जा","v.out":"उपयोगी निर्गत ऊर्जा","v.waste":"व्यर्थ ऊर्जा (अधिकतर ऊष्मा)","v.eta":"दक्षता η","v.check":"उपयोगी + व्यर्थ = निवेश",
  "t1":"दक्षता = उपयोगी ÷ निवेश × 100 % = {Eu} ÷ {Ein} × 100 % = {eta} %।",
  "t2":"बाकी {Ew} J व्यर्थ जाती है, अधिकतर घर्षण की ऊष्मा (और कुछ ध्वनि) बनकर। वह नष्ट नहीं होती: {Eu} J + {Ew} J = {Ein} J।",
  "t2i":"100 % एक आदर्श, घर्षण-रहित मशीन है। वास्तविक मशीनें इस तक कभी नहीं पहुँचतीं: कुछ ऊर्जा सदा ऊष्मा और ध्वनि बनकर निकलती है।",
  "t3":"पूछिए: क्या किसी मशीन की दक्षता 100 % से अधिक हो सकती है? (नहीं: तब उसे शून्य से ऊर्जा बनानी पड़ेगी।)",
  "t4.well":"घिरनी की धुरी में तेल डालने से घर्षण घटता है, इसलिए {Ein} J का अधिक भाग बाल्टी उठाता है। घिरनी खिंचाव की दिशा बदलकर काम आसान करती है, ऊर्जा बचाकर नहीं।",
  "t4.ramp":"ढलान से कम बल में भार ऊपर चढ़ता है, पर धक्का लंबी दूरी तक लगता है और डिब्बा ढलान पर रगड़ता है: कार्य का केवल {eta} % डिब्बे की ऊँचाई की ऊर्जा बनता है।",
  "t4.bulb":"तंतु बल्ब अपनी ऊर्जा का लगभग 5 % ही प्रकाश में बदलता है; LED लगभग 40 %। यहाँ हर {Ein} J में से {Eu} J प्रकाश बनता है, बाकी ऊष्मा। इसीलिए LED ठंडा रहता है।",
  "t4.gears":"साफ़, तेल लगी चेन और गियर सवार की लगभग 95 % ऊर्जा पहिये तक पहुँचाते हैं। सूखी, जंग लगी चेन कहीं अधिक ऊर्जा ऊष्मा और शोर में गँवाती है।",
  "q1":"बोर्ड पर: एक मशीन {Ein} J लेती है और {Eu} J उपयोगी ऊर्जा देती है। उसकी दक्षता कितनी है, और कितनी ऊर्जा व्यर्थ जाती है?",
  "s1":"η = उपयोगी ÷ निवेश × 100 %","s1w":"व्यर्थ = {Ein} − {Eu} = {Ew} J","a1":"η = {eta} %, व्यर्थ {Ew} J",
  "q2":"एक विद्युत मोटर {Ein} J लेकर एक भार उठाती है और उसे {Eu} J स्थितिज ऊर्जा देती है। मोटर की दक्षता कितनी है?",
  "q3":"एक बल्ब हर सेकंड {P} J विद्युत ऊर्जा लेता है और उसकी दक्षता {eta} % है। वह हर सेकंड कितना प्रकाश और कितनी ऊष्मा देता है?",
  "s3a":"प्रकाश = {P} × {eta} ÷ 100 = {L} J","s3b":"ऊष्मा = {P} − {L} = {H} J","a3":"हर सेकंड प्रकाश {L} J, ऊष्मा {H} J",
  "q4":"एक पानी के पंप को {Eu} J उपयोगी ऊर्जा देनी है। उसकी दक्षता {eta} % है। उसे कितनी ऊर्जा देनी होगी?",
  "s4":"निवेश = उपयोगी × 100 ÷ η",
  "und.in":"निवेश ऊर्जा = {v} J","und.eta":"η = {u} ÷ {i} × 100 % = {e} %",
  "c.in":"निवेश","c.useful":"उपयोगी","c.waste":"व्यर्थ","c.led":"LED: ठंडा, उजला","c.fil":"तंतु: गरम"
 },
 te:{
  "sw.well":"బావి వద్ద కప్పీ నీటి బకెట్‌ను ఎత్తుతుంది. మనం {I} J (జౌల్‌లు: శక్తి ప్రమాణం) శ్రమను ఇస్తాం.","sw.ramp":"కార్మికులు ఒక పెట్టెను వాలు మీదుగా లారీలోకి నెడతారు. వారు {I} J (జౌల్‌లు: శక్తి ప్రమాణం) పని ఇస్తారు.","sw.bulb":"ఒక బల్బు ప్రతి సెకనుకు {I} J (జౌల్‌లు: శక్తి ప్రమాణం) విద్యుత్తును తీసుకుంటుంది. మనకు దాని నుంచి కాంతి కావాలి.","sw.gears":"ఒక సైకిలిస్టు పెడల్స్‌ను {I} J (జౌల్‌లు: శక్తి ప్రమాణం) తో నెడతాడు. గొలుసు, గేర్లు దాన్ని వెనుక చక్రానికి చేరుస్తాయి.","sw.idea":"ఏ యంత్రమూ పరిపూర్ణం కాదు. శక్తిలో కొంత భాగం పని చేస్తుంది (<b>ఉపయుక్తం</b>), మిగతాది ఉష్ణం, శబ్దంగా పోతుంది (<b>వృథా</b>). <b>దక్షత</b> అంటే ఉపయుక్తమైన శాతం.","sw.useful":"ఉపయుక్త శక్తి = {I} × {e} ÷ 100 = <b>{U} J</b>.","sw.well2":"నిజంగా బకెట్‌ను ఎత్తే శక్తి ఇదే.","sw.ramp2":"నిజంగా పెట్టెను పైకి లేపే శక్తి ఇదే.","sw.bulb2":"ప్రతి సెకనుకు కాంతిగా బయటికి వచ్చే శక్తి ఇదే.","sw.gears2":"నిజంగా వెనుక చక్రాన్ని తిప్పే శక్తి ఇదే.","sw.waste100":"వృథా శక్తి = {I} − {U} = 0 J. నిజమైన యంత్రం <b>ఎప్పుడూ</b> 100 % చేరలేదు: కొంత ఘర్షణ (రాపిడి) ఎప్పుడూ ఉంటుంది, కాబట్టి ఇది కలల యంత్రం మాత్రమే.","sw.waste":"వృథా శక్తి = {I} − {U} = <b>{Wd} J</b>. ఏదీ నాశనం కాదు: ఉపయుక్తం + వృథా ఇంకా {I} J.","sw.bulbHot":"వృథా భాగం ఉష్ణంగా బయటికి వస్తుంది, అందుకే తక్కువ దక్షత ఉన్న బల్బు వేడెక్కుతుంది.","sw.try":"ప్రయత్నించండి: దక్షత స్లైడర్‌ను కదిలించి ఆకుపచ్చ \"ఉపయుక్తం\" పట్టీ పెరగడం, నారింజ \"వృథా\" పట్టీ తగ్గడం చూడండి.",
  "name":"యంత్రాలు, దక్షత",
  "v.MA":"యాంత్రిక లాభం (ఆదర్శ × η)","ma.well":"యాంత్రిక లాభం MA = భారం ÷ యత్నం. ఒక స్థిర కప్పీకి ఆదర్శ MA = 1: అది లాగే దిశను మాత్రమే మారుస్తుంది. ఘర్షణ వల్ల నిజమైన MA {M}, కాబట్టి బకెట్ బరువు కంటే కొంచెం ఎక్కువగా లాగాలి. చర కప్పీ MA = 2 ఇస్తుంది, కప్పీల వ్యవస్థ ఇంకా ఎక్కువ.","ma.ramp":"యాంత్రిక లాభం MA = భారం ÷ యత్నం. ఈ వాలు తలం 3.5 m పొడవు, 1 m ఎత్తు, కాబట్టి ఆదర్శ MA = పొడవు ÷ ఎత్తు = 3.5; η = {eta} % తో నిజమైన MA {M}. ఇక్కడ వాలు వెంట {eff} N తోపు {load} N పెట్టెను పైకి లేపుతుంది.",
  "short":"η = ఉపయుక్తం ÷ ఇచ్చినది × 100 %",
  "fsub":"దక్షత η = బయటకు వచ్చే ఉపయుక్త శక్తి (E<sub>u</sub>) ÷ ఇచ్చిన శక్తి (E<sub>i</sub>) × 100 %",
  "idea":"ఏ యంత్రమూ తీసుకున్న శక్తి కంటే ఎక్కువ ఇవ్వదు. కొంత శక్తి ఎప్పుడూ ఉష్ణం (ఘర్షణ) లేదా ధ్వనిగా పోతుంది, కాబట్టి ఉపయుక్త భాగం 100 % కంటే తక్కువ. ఇచ్చిన శక్తి = ఉపయుక్తం + వృథా.",
  "p.Ein":"ఇచ్చిన శక్తి","p.eta":"దక్షత η",
  "ex.well":"🪣 బావి దగ్గర కప్పీ","ex.ramp":"🚚 వాలు బల్లతో లారీలోకి ఎక్కించడం","ex.bulb":"💡 LED, ఫిలమెంట్ బల్బుల పోలిక","ex.gears":"🚲 సైకిల్ గేర్లు, చైను",
  "v.in":"ఇచ్చిన శక్తి","v.out":"ఉపయుక్త శక్తి","v.waste":"వృథా శక్తి (ఎక్కువగా ఉష్ణం)","v.eta":"దక్షత η","v.check":"ఉపయుక్తం + వృథా = ఇచ్చినది",
  "t1":"దక్షత = ఉపయుక్తం ÷ ఇచ్చినది × 100 % = {Eu} ÷ {Ein} × 100 % = {eta} %.",
  "t2":"మిగిలిన {Ew} J వృథా అవుతుంది, ఎక్కువగా ఘర్షణ ఉష్ణంగా (కొంత ధ్వనిగా). అది నశించదు: {Eu} J + {Ew} J = {Ein} J.",
  "t2i":"100 % అంటే ఘర్షణ లేని ఆదర్శ యంత్రం. నిజమైన యంత్రాలు దాన్ని ఎప్పుడూ చేరవు: కొంత శక్తి ఎప్పుడూ ఉష్ణం, ధ్వనిగా పోతుంది.",
  "t3":"అడగండి: ఏదైనా యంత్రం దక్షత 100 % కంటే ఎక్కువ ఉండగలదా? (లేదు: అప్పుడు అది శూన్యం నుంచి శక్తిని సృష్టించాలి.)",
  "t4.well":"కప్పీ ఇరుసుకు నూనె వేస్తే ఘర్షణ తగ్గుతుంది, కాబట్టి {Ein} J లో ఎక్కువ భాగం బకెట్‌ను పైకి లేపుతుంది. కప్పీ లాగే దిశను మార్చి పనిని సులభం చేస్తుంది, శక్తిని ఆదా చేసి కాదు.",
  "t4.ramp":"వాలు బల్ల తక్కువ బలంతో బరువును పైకి చేరుస్తుంది, కానీ తోపు దూరం ఎక్కువ, పెట్టె బల్లపై రాసుకుంటుంది: పనిలో {eta} % మాత్రమే పెట్టె ఎత్తు శక్తిగా మారుతుంది.",
  "t4.bulb":"ఫిలమెంట్ బల్బు తన శక్తిలో సుమారు 5 % మాత్రమే కాంతిగా మారుస్తుంది; LED సుమారు 40 %. ఇక్కడ ప్రతి {Ein} J లో {Eu} J కాంతి, మిగతాది ఉష్ణం. అందుకే LED చల్లగా ఉంటుంది.",
  "t4.gears":"శుభ్రమైన, నూనె వేసిన చైను, గేర్లు సైక్లిస్టు శక్తిలో సుమారు 95 % చక్రానికి చేరుస్తాయి. ఎండిన, తుప్పు పట్టిన చైను చాలా ఎక్కువ శక్తిని ఉష్ణం, శబ్దంగా వృథా చేస్తుంది.",
  "q1":"బోర్డుపై: ఒక యంత్రం {Ein} J తీసుకుని {Eu} J ఉపయుక్త శక్తిని ఇస్తుంది. దాని దక్షత ఎంత, ఎంత శక్తి వృథా అవుతుంది?",
  "s1":"η = ఉపయుక్తం ÷ ఇచ్చినది × 100 %","s1w":"వృథా = {Ein} − {Eu} = {Ew} J","a1":"η = {eta} %, వృథా {Ew} J",
  "q2":"ఒక విద్యుత్ మోటారు {Ein} J తీసుకుని ఒక బరువును ఎత్తి దానికి {Eu} J స్థితిజ శక్తిని ఇస్తుంది. మోటారు దక్షత ఎంత?",
  "q3":"ఒక బల్బు ప్రతి సెకనుకు {P} J విద్యుత్ శక్తి తీసుకుంటుంది, దాని దక్షత {eta} %. అది ప్రతి సెకనుకు ఎంత కాంతి, ఎంత ఉష్ణం ఇస్తుంది?",
  "s3a":"కాంతి = {P} × {eta} ÷ 100 = {L} J","s3b":"ఉష్ణం = {P} − {L} = {H} J","a3":"ప్రతి సెకనుకు కాంతి {L} J, ఉష్ణం {H} J",
  "q4":"ఒక నీటి పంపు {Eu} J ఉపయుక్త శక్తిని ఇవ్వాలి. దాని దక్షత {eta} %. దానికి ఎంత శక్తి ఇవ్వాలి?",
  "s4":"ఇచ్చినది = ఉపయుక్తం × 100 ÷ η",
  "und.in":"ఇచ్చిన శక్తి = {v} J","und.eta":"η = {u} ÷ {i} × 100 % = {e} %",
  "c.in":"ఇచ్చినది","c.useful":"ఉపయుక్తం","c.waste":"వృథా","c.led":"LED: చల్లగా, ప్రకాశంగా","c.fil":"ఫిలమెంట్: వేడి"
 },
 ta:{
  "sw.well":"கிணற்றில் உள்ள கப்பி ஒரு வாளி நீரைத் தூக்குகிறது. நாம் {I} J (ஜூல்: ஆற்றலின் அலகு) முயற்சியைச் செலுத்துகிறோம்.","sw.ramp":"தொழிலாளர்கள் ஒரு பெட்டியைச் சரிவுப் பாதையில் தள்ளி லாரிக்குள் ஏற்றுகிறார்கள். அவர்கள் {I} J (ஜூல்: ஆற்றலின் அலகு) வேலையைச் செலுத்துகிறார்கள்.","sw.bulb":"ஒரு விளக்கு ஒவ்வொரு விநாடியும் {I} J (ஜூல்: ஆற்றலின் அலகு) மின்சாரத்தை எடுக்கிறது. நமக்கு அதிலிருந்து ஒளி வேண்டும்.","sw.gears":"ஒரு மிதிவண்டி ஓட்டுநர் பெடல்களை {I} J (ஜூல்: ஆற்றலின் அலகு) உடன் அழுத்துகிறார். சங்கிலியும் பற்சக்கரங்களும் அதைப் பின் சக்கரத்துக்குக் கொண்டு செல்கின்றன.","sw.idea":"எந்த இயந்திரமும் முழுமையானது அல்ல. ஆற்றலின் ஒரு பகுதி வேலையைச் செய்கிறது (<b>பயனுள்ளது</b>), மீதி வெப்பமாகவும் ஒலியாகவும் இழக்கப்படுகிறது (<b>வீணானது</b>). <b>பயனுறு திறன்</b> என்பது பயனுள்ள சதவீதம்.","sw.useful":"பயனுள்ள ஆற்றல் = {I} × {e} ÷ 100 = <b>{U} J</b>.","sw.well2":"உண்மையில் வாளியைத் தூக்கும் ஆற்றல் இதுவே.","sw.ramp2":"உண்மையில் பெட்டியை உயர்த்தும் ஆற்றல் இதுவே.","sw.bulb2":"ஒவ்வொரு விநாடியும் ஒளியாக வெளிவரும் ஆற்றல் இதுவே.","sw.gears2":"உண்மையில் பின் சக்கரத்தைச் சுழற்றும் ஆற்றல் இதுவே.","sw.waste100":"வீணான ஆற்றல் = {I} − {U} = 0 J. உண்மையான இயந்திரம் <b>ஒருபோதும்</b> 100 % ஐ எட்டாது: சிறிது உராய்வு (தேய்வு) எப்போதும் இருக்கும், எனவே இது கனவு இயந்திரம் மட்டுமே.","sw.waste":"வீணான ஆற்றல் = {I} − {U} = <b>{Wd} J</b>. எதுவும் அழிவதில்லை: பயனுள்ளது + வீணானது இன்னும் {I} J.","sw.bulbHot":"வீணான பகுதி வெப்பமாக வெளிவருகிறது, எனவே குறைந்த பயனுறு திறன் உள்ள விளக்கு சூடாகிறது.","sw.try":"முயன்று பாருங்கள்: பயனுறு திறன் நகர்த்தியை நகர்த்தி, பச்சை \"பயனுள்ளது\" பட்டை வளர்வதையும் ஆரஞ்சு \"வீணானது\" பட்டை சுருங்குவதையும் பாருங்கள்.",
  "name":"இயந்திரங்களும் பயனுறு திறனும்",
  "v.MA":"எந்திர இலாபம் (இலட்சிய × η)","ma.well":"எந்திர இலாபம் MA = பளு ÷ திறன். ஒரு நிலையான கப்பிக்கு இலட்சிய MA = 1: அது இழுக்கும் திசையை மட்டும் மாற்றுகிறது. உராய்வால் உண்மையான MA {M}, எனவே வாளியின் எடையை விடச் சற்று அதிகமாக இழுக்க வேண்டும். இயங்கும் கப்பி MA = 2 தரும், கப்பித் தொகுதி இன்னும் அதிகம்.","ma.ramp":"எந்திர இலாபம் MA = பளு ÷ திறன். இந்தச் சாய்தளம் 3.5 m நீளம், 1 m உயரம், எனவே இலட்சிய MA = நீளம் ÷ உயரம் = 3.5; η = {eta} % உடன் உண்மையான MA {M}. இங்கே சாய்தளத்தின் வழியே {eff} N தள்ளுதல் {load} N பெட்டியை உயர்த்துகிறது.",
  "short":"η = பயனுள்ளது ÷ உள்ளீடு × 100 %",
  "fsub":"பயனுறு திறன் η = வெளிவரும் பயனுள்ள ஆற்றல் (E<sub>u</sub>) ÷ உள்ளீட்டு ஆற்றல் (E<sub>i</sub>) × 100 %",
  "idea":"எந்த இயந்திரமும் பெறும் ஆற்றலைவிட அதிகம் தருவதில்லை. ஒரு பகுதி எப்போதும் வெப்பமாக (உராய்வு) அல்லது ஒலியாக வெளியேறும், எனவே பயனுள்ள பகுதி 100 % ஐவிடக் குறைவு. உள்ளீடு = பயனுள்ளது + வீணானது.",
  "p.Ein":"உள்ளீட்டு ஆற்றல்","p.eta":"பயனுறு திறன் η",
  "ex.well":"🪣 கிணற்றில் கப்பி","ex.ramp":"🚚 சாய்தளம் வழியே லாரியில் ஏற்றுதல்","ex.bulb":"💡 LED மற்றும் இழை விளக்கு","ex.gears":"🚲 மிதிவண்டிப் பற்சக்கரங்களும் சங்கிலியும்",
  "v.in":"உள்ளீட்டு ஆற்றல்","v.out":"பயனுள்ள ஆற்றல்","v.waste":"வீணான ஆற்றல் (பெரும்பாலும் வெப்பம்)","v.eta":"பயனுறு திறன் η","v.check":"பயனுள்ளது + வீணானது = உள்ளீடு",
  "t1":"பயனுறு திறன் = பயனுள்ளது ÷ உள்ளீடு × 100 % = {Eu} ÷ {Ein} × 100 % = {eta} %.",
  "t2":"மீதி {Ew} J வீணாகிறது, பெரும்பாலும் உராய்வு வெப்பமாக (சிறிது ஒலியாக). அது அழிவதில்லை: {Eu} J + {Ew} J = {Ein} J.",
  "t2i":"100 % என்பது உராய்வில்லாத இலட்சிய இயந்திரம். உண்மையான இயந்திரங்கள் அதை எட்டுவதில்லை: சிறிது ஆற்றல் எப்போதும் வெப்பமாகவும் ஒலியாகவும் வெளியேறும்.",
  "t3":"கேளுங்கள்: ஓர் இயந்திரத்தின் பயனுறு திறன் 100 % ஐவிட அதிகமாக இருக்க முடியுமா? (இல்லை: அப்படியெனில் அது ஒன்றுமில்லாததிலிருந்து ஆற்றலை உருவாக்க வேண்டும்.)",
  "t4.well":"கப்பியின் அச்சுக்கு எண்ணெய் இட்டால் உராய்வு குறையும், எனவே {Ein} J இல் அதிகப் பகுதி வாளியைத் தூக்கும். கப்பி இழுக்கும் திசையை மாற்றி வேலையை எளிதாக்குகிறது, ஆற்றலைச் சேமித்து அல்ல.",
  "t4.ramp":"சாய்தளம் குறைந்த விசையில் சுமையை உயர்த்த உதவுகிறது, ஆனால் தள்ளும் தொலைவு நீளம், பெட்டி தளத்தில் உரசுகிறது: வேலையில் {eta} % மட்டுமே பெட்டியின் உயர ஆற்றலாகிறது.",
  "t4.bulb":"இழை விளக்கு தன் ஆற்றலில் சுமார் 5 % மட்டுமே ஒளியாக்குகிறது; LED சுமார் 40 %. இங்கே ஒவ்வொரு {Ein} J இலும் {Eu} J ஒளி, மீதி வெப்பம். அதனால்தான் LED குளிர்ச்சியாக இருக்கிறது.",
  "t4.gears":"சுத்தமான, எண்ணெய் இட்ட சங்கிலியும் பற்சக்கரங்களும் ஓட்டுநரின் ஆற்றலில் சுமார் 95 % ஐச் சக்கரத்துக்குக் கடத்துகின்றன. உலர்ந்த, துருப்பிடித்த சங்கிலி மிக அதிகமாக வெப்பமாகவும் சத்தமாகவும் வீணாக்கும்.",
  "q1":"பலகையில்: ஓர் இயந்திரம் {Ein} J பெற்று {Eu} J பயனுள்ள ஆற்றலைத் தருகிறது. அதன் பயனுறு திறன் என்ன, எவ்வளவு ஆற்றல் வீணாகிறது?",
  "s1":"η = பயனுள்ளது ÷ உள்ளீடு × 100 %","s1w":"வீணானது = {Ein} − {Eu} = {Ew} J","a1":"η = {eta} %, வீணானது {Ew} J",
  "q2":"ஒரு மின் மோட்டார் {Ein} J பெற்று ஒரு சுமையைத் தூக்கி அதற்கு {Eu} J நிலை ஆற்றலைத் தருகிறது. மோட்டாரின் பயனுறு திறன் என்ன?",
  "q3":"ஒரு விளக்கு ஒவ்வொரு வினாடியும் {P} J மின் ஆற்றலைப் பெறுகிறது, அதன் பயனுறு திறன் {eta} %. ஒவ்வொரு வினாடியும் அது எவ்வளவு ஒளியும் எவ்வளவு வெப்பமும் தருகிறது?",
  "s3a":"ஒளி = {P} × {eta} ÷ 100 = {L} J","s3b":"வெப்பம் = {P} − {L} = {H} J","a3":"ஒவ்வொரு வினாடியும் ஒளி {L} J, வெப்பம் {H} J",
  "q4":"ஒரு நீர் இறைப்பான் {Eu} J பயனுள்ள ஆற்றலைத் தர வேண்டும். அதன் பயனுறு திறன் {eta} %. அதற்கு எவ்வளவு ஆற்றல் தர வேண்டும்?",
  "s4":"உள்ளீடு = பயனுள்ளது × 100 ÷ η",
  "und.in":"உள்ளீட்டு ஆற்றல் = {v} J","und.eta":"η = {u} ÷ {i} × 100 % = {e} %",
  "c.in":"உள்ளீடு","c.useful":"பயனுள்ளது","c.waste":"வீணானது","c.led":"LED: குளிர்ச்சி, பிரகாசம்","c.fil":"இழை: சூடு"
 },
 kn:{
  "sw.well":"ಬಾವಿಯ ರಾಟೆ ಒಂದು ಬಕೆಟ್ ನೀರನ್ನು ಎತ್ತುತ್ತದೆ. ನಾವು {I} J (ಜೂಲ್: ಶಕ್ತಿಯ ಏಕಮಾನ) ಶ್ರಮ ನೀಡುತ್ತೇವೆ.","sw.ramp":"ಕೆಲಸಗಾರರು ಒಂದು ಪೆಟ್ಟಿಗೆಯನ್ನು ಇಳಿಜಾರಿನ ಮೇಲೆ ತಳ್ಳಿ ಲಾರಿಗೆ ಏರಿಸುತ್ತಾರೆ. ಅವರು {I} J (ಜೂಲ್: ಶಕ್ತಿಯ ಏಕಮಾನ) ಕೆಲಸ ನೀಡುತ್ತಾರೆ.","sw.bulb":"ಒಂದು ಬಲ್ಬು ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ {I} J (ಜೂಲ್: ಶಕ್ತಿಯ ಏಕಮಾನ) ವಿದ್ಯುತ್ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ. ನಮಗೆ ಅದರಿಂದ ಬೆಳಕು ಬೇಕು.","sw.gears":"ಒಬ್ಬ ಸೈಕಲ್ ಸವಾರ ಪೆಡಲ್‌ಗಳನ್ನು {I} J (ಜೂಲ್: ಶಕ್ತಿಯ ಏಕಮಾನ) ಶಕ್ತಿಯಿಂದ ತುಳಿಯುತ್ತಾನೆ. ಸರಪಳಿ ಮತ್ತು ಗೇರುಗಳು ಅದನ್ನು ಹಿಂದಿನ ಚಕ್ರಕ್ಕೆ ಒಯ್ಯುತ್ತವೆ.","sw.idea":"ಯಾವ ಯಂತ್ರವೂ ಪರಿಪೂರ್ಣವಲ್ಲ. ಶಕ್ತಿಯ ಒಂದು ಭಾಗ ಕೆಲಸ ಮಾಡುತ್ತದೆ (<b>ಉಪಯುಕ್ತ</b>), ಉಳಿದದ್ದು ಶಾಖ ಮತ್ತು ಶಬ್ದವಾಗಿ ಕಳೆದುಹೋಗುತ್ತದೆ (<b>ವ್ಯರ್ಥ</b>). <b>ದಕ್ಷತೆ</b> ಎಂದರೆ ಉಪಯುಕ್ತವಾದ ಶೇಕಡಾ.","sw.useful":"ಉಪಯುಕ್ತ ಶಕ್ತಿ = {I} × {e} ÷ 100 = <b>{U} J</b>.","sw.well2":"ನಿಜವಾಗಿ ಬಕೆಟ್ ಎತ್ತುವ ಶಕ್ತಿ ಇದೇ.","sw.ramp2":"ನಿಜವಾಗಿ ಪೆಟ್ಟಿಗೆಯನ್ನು ಮೇಲೇರಿಸುವ ಶಕ್ತಿ ಇದೇ.","sw.bulb2":"ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಬೆಳಕಾಗಿ ಹೊರಬರುವ ಶಕ್ತಿ ಇದೇ.","sw.gears2":"ನಿಜವಾಗಿ ಹಿಂದಿನ ಚಕ್ರ ತಿರುಗಿಸುವ ಶಕ್ತಿ ಇದೇ.","sw.waste100":"ವ್ಯರ್ಥ ಶಕ್ತಿ = {I} − {U} = 0 J. ನಿಜವಾದ ಯಂತ್ರ <b>ಎಂದಿಗೂ</b> 100 % ತಲುಪಲಾರದು: ಸ್ವಲ್ಪ ಘರ್ಷಣೆ (ಉಜ್ಜುವಿಕೆ) ಯಾವಾಗಲೂ ಇರುತ್ತದೆ, ಆದ್ದರಿಂದ ಇದು ಕನಸಿನ ಯಂತ್ರ ಮಾತ್ರ.","sw.waste":"ವ್ಯರ್ಥ ಶಕ್ತಿ = {I} − {U} = <b>{Wd} J</b>. ಏನೂ ನಾಶವಾಗುವುದಿಲ್ಲ: ಉಪಯುಕ್ತ + ವ್ಯರ್ಥ ಈಗಲೂ {I} J.","sw.bulbHot":"ವ್ಯರ್ಥ ಭಾಗ ಶಾಖವಾಗಿ ಹೊರಬರುತ್ತದೆ, ಅದಕ್ಕೇ ಕಡಿಮೆ ದಕ್ಷತೆಯ ಬಲ್ಬು ಬಿಸಿಯಾಗುತ್ತದೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ದಕ್ಷತೆ ಸ್ಲೈಡರ್ ಅನ್ನು ಸರಿಸಿ ಹಸಿರು \"ಉಪಯುಕ್ತ\" ಪಟ್ಟಿ ಬೆಳೆಯುವುದನ್ನು ಮತ್ತು ಕಿತ್ತಳೆ \"ವ್ಯರ್ಥ\" ಪಟ್ಟಿ ಕುಗ್ಗುವುದನ್ನು ನೋಡಿ.",
  "name":"ಯಂತ್ರಗಳು ಮತ್ತು ದಕ್ಷತೆ",
  "v.MA":"ಯಾಂತ್ರಿಕ ಲಾಭ (ಆದರ್ಶ × η)","ma.well":"ಯಾಂತ್ರಿಕ ಲಾಭ MA = ಭಾರ ÷ ಯತ್ನ. ಒಂದು ಸ್ಥಿರ ರಾಟೆಗೆ ಆದರ್ಶ MA = 1: ಅದು ಎಳೆಯುವ ದಿಕ್ಕನ್ನು ಮಾತ್ರ ಬದಲಿಸುತ್ತದೆ. ಘರ್ಷಣೆಯಿಂದ ನಿಜವಾದ MA {M}, ಆದ್ದರಿಂದ ಬಕೆಟ್ ತೂಕಕ್ಕಿಂತ ಸ್ವಲ್ಪ ಹೆಚ್ಚು ಎಳೆಯಬೇಕು. ಚಲಿಸುವ ರಾಟೆ MA = 2 ನೀಡುತ್ತದೆ, ರಾಟೆಗಳ ಗುಂಪು ಇನ್ನೂ ಹೆಚ್ಚು.","ma.ramp":"ಯಾಂತ್ರಿಕ ಲಾಭ MA = ಭಾರ ÷ ಯತ್ನ. ಈ ಇಳಿಜಾರು 3.5 m ಉದ್ದ, 1 m ಎತ್ತರ, ಆದ್ದರಿಂದ ಆದರ್ಶ MA = ಉದ್ದ ÷ ಎತ್ತರ = 3.5; η = {eta} % ಇದ್ದಾಗ ನಿಜವಾದ MA {M}. ಇಲ್ಲಿ ಇಳಿಜಾರಿನ ಉದ್ದಕ್ಕೂ {eff} N ತಳ್ಳುವಿಕೆ {load} N ಪೆಟ್ಟಿಗೆಯನ್ನು ಮೇಲೆತ್ತುತ್ತದೆ.",
  "short":"η = ಉಪಯುಕ್ತ ÷ ಕೊಟ್ಟದ್ದು × 100 %",
  "fsub":"ದಕ್ಷತೆ η = ಹೊರಬರುವ ಉಪಯುಕ್ತ ಶಕ್ತಿ (E<sub>u</sub>) ÷ ಕೊಟ್ಟ ಶಕ್ತಿ (E<sub>i</sub>) × 100 %",
  "idea":"ಯಾವ ಯಂತ್ರವೂ ಪಡೆದ ಶಕ್ತಿಗಿಂತ ಹೆಚ್ಚು ಕೊಡುವುದಿಲ್ಲ. ಸ್ವಲ್ಪ ಶಕ್ತಿ ಯಾವಾಗಲೂ ಉಷ್ಣ (ಘರ್ಷಣೆ) ಅಥವಾ ಶಬ್ದವಾಗಿ ಹೋಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಉಪಯುಕ್ತ ಭಾಗ 100 % ಗಿಂತ ಕಡಿಮೆ. ಕೊಟ್ಟ ಶಕ್ತಿ = ಉಪಯುಕ್ತ + ವ್ಯರ್ಥ.",
  "p.Ein":"ಕೊಟ್ಟ ಶಕ್ತಿ","p.eta":"ದಕ್ಷತೆ η",
  "ex.well":"🪣 ಬಾವಿಯ ರಾಟೆ","ex.ramp":"🚚 ಇಳಿಜಾರು ಹಲಗೆಯಿಂದ ಲಾರಿಗೆ ಹೇರುವುದು","ex.bulb":"💡 LED ಮತ್ತು ತಂತು ಬಲ್ಬ್","ex.gears":"🚲 ಸೈಕಲ್ ಗೇರ್ ಮತ್ತು ಸರಪಳಿ",
  "v.in":"ಕೊಟ್ಟ ಶಕ್ತಿ","v.out":"ಉಪಯುಕ್ತ ಶಕ್ತಿ","v.waste":"ವ್ಯರ್ಥ ಶಕ್ತಿ (ಹೆಚ್ಚಾಗಿ ಉಷ್ಣ)","v.eta":"ದಕ್ಷತೆ η","v.check":"ಉಪಯುಕ್ತ + ವ್ಯರ್ಥ = ಕೊಟ್ಟದ್ದು",
  "t1":"ದಕ್ಷತೆ = ಉಪಯುಕ್ತ ÷ ಕೊಟ್ಟದ್ದು × 100 % = {Eu} ÷ {Ein} × 100 % = {eta} %.",
  "t2":"ಉಳಿದ {Ew} J ವ್ಯರ್ಥವಾಗುತ್ತದೆ, ಹೆಚ್ಚಾಗಿ ಘರ್ಷಣೆಯ ಉಷ್ಣವಾಗಿ (ಸ್ವಲ್ಪ ಶಬ್ದವಾಗಿ). ಅದು ನಾಶವಾಗುವುದಿಲ್ಲ: {Eu} J + {Ew} J = {Ein} J.",
  "t2i":"100 % ಎಂದರೆ ಘರ್ಷಣೆ ಇಲ್ಲದ ಆದರ್ಶ ಯಂತ್ರ. ನಿಜವಾದ ಯಂತ್ರಗಳು ಅದನ್ನು ಎಂದೂ ತಲುಪುವುದಿಲ್ಲ: ಸ್ವಲ್ಪ ಶಕ್ತಿ ಯಾವಾಗಲೂ ಉಷ್ಣ ಮತ್ತು ಶಬ್ದವಾಗಿ ಹೋಗುತ್ತದೆ.",
  "t3":"ಕೇಳಿ: ಯಾವುದೇ ಯಂತ್ರದ ದಕ್ಷತೆ 100 % ಗಿಂತ ಹೆಚ್ಚಿರಬಹುದೇ? (ಇಲ್ಲ: ಆಗ ಅದು ಶೂನ್ಯದಿಂದ ಶಕ್ತಿ ಸೃಷ್ಟಿಸಬೇಕಾಗುತ್ತದೆ.)",
  "t4.well":"ರಾಟೆಯ ಅಚ್ಚಿಗೆ ಎಣ್ಣೆ ಹಾಕಿದರೆ ಘರ್ಷಣೆ ಕಡಿಮೆಯಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ {Ein} J ನ ಹೆಚ್ಚು ಭಾಗ ಬಕೆಟ್ ಎತ್ತುತ್ತದೆ. ರಾಟೆ ಎಳೆಯುವ ದಿಕ್ಕನ್ನು ಬದಲಿಸಿ ಕೆಲಸ ಸುಲಭ ಮಾಡುತ್ತದೆ, ಶಕ್ತಿ ಉಳಿಸಿ ಅಲ್ಲ.",
  "t4.ramp":"ಇಳಿಜಾರು ಹಲಗೆ ಕಡಿಮೆ ಬಲದಲ್ಲಿ ಭಾರ ಮೇಲೇರಿಸುತ್ತದೆ, ಆದರೆ ತಳ್ಳುವ ದೂರ ಹೆಚ್ಚು, ಪೆಟ್ಟಿಗೆ ಹಲಗೆಗೆ ಉಜ್ಜುತ್ತದೆ: ಕೆಲಸದ {eta} % ಮಾತ್ರ ಪೆಟ್ಟಿಗೆಯ ಎತ್ತರದ ಶಕ್ತಿಯಾಗುತ್ತದೆ.",
  "t4.bulb":"ತಂತು ಬಲ್ಬ್ ತನ್ನ ಶಕ್ತಿಯ ಸುಮಾರು 5 % ಮಾತ್ರ ಬೆಳಕಾಗಿ ಬದಲಿಸುತ್ತದೆ; LED ಸುಮಾರು 40 %. ಇಲ್ಲಿ ಪ್ರತಿ {Ein} J ನಲ್ಲಿ {Eu} J ಬೆಳಕು, ಉಳಿದದ್ದು ಉಷ್ಣ. ಅದಕ್ಕೇ LED ತಂಪಾಗಿರುತ್ತದೆ.",
  "t4.gears":"ಸ್ವಚ್ಛ, ಎಣ್ಣೆ ಹಾಕಿದ ಸರಪಳಿ ಮತ್ತು ಗೇರ್‌ಗಳು ಸವಾರನ ಶಕ್ತಿಯ ಸುಮಾರು 95 % ಚಕ್ರಕ್ಕೆ ತಲುಪಿಸುತ್ತವೆ. ಒಣಗಿದ, ತುಕ್ಕು ಹಿಡಿದ ಸರಪಳಿ ಇನ್ನೂ ಹೆಚ್ಚು ಶಕ್ತಿಯನ್ನು ಉಷ್ಣ ಮತ್ತು ಶಬ್ದವಾಗಿ ವ್ಯರ್ಥ ಮಾಡುತ್ತದೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: ಒಂದು ಯಂತ್ರ {Ein} J ಪಡೆದು {Eu} J ಉಪಯುಕ್ತ ಶಕ್ತಿ ಕೊಡುತ್ತದೆ. ಅದರ ದಕ್ಷತೆ ಎಷ್ಟು, ಎಷ್ಟು ಶಕ್ತಿ ವ್ಯರ್ಥವಾಗುತ್ತದೆ?",
  "s1":"η = ಉಪಯುಕ್ತ ÷ ಕೊಟ್ಟದ್ದು × 100 %","s1w":"ವ್ಯರ್ಥ = {Ein} − {Eu} = {Ew} J","a1":"η = {eta} %, ವ್ಯರ್ಥ {Ew} J",
  "q2":"ಒಂದು ವಿದ್ಯುತ್ ಮೋಟಾರ್ {Ein} J ಪಡೆದು ಒಂದು ಭಾರವನ್ನು ಎತ್ತಿ ಅದಕ್ಕೆ {Eu} J ಸ್ಥಿತಿ ಶಕ್ತಿ ಕೊಡುತ್ತದೆ. ಮೋಟಾರಿನ ದಕ್ಷತೆ ಎಷ್ಟು?",
  "q3":"ಒಂದು ಬಲ್ಬ್ ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ {P} J ವಿದ್ಯುತ್ ಶಕ್ತಿ ಪಡೆಯುತ್ತದೆ, ಅದರ ದಕ್ಷತೆ {eta} %. ಅದು ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಎಷ್ಟು ಬೆಳಕು ಮತ್ತು ಎಷ್ಟು ಉಷ್ಣ ಕೊಡುತ್ತದೆ?",
  "s3a":"ಬೆಳಕು = {P} × {eta} ÷ 100 = {L} J","s3b":"ಉಷ್ಣ = {P} − {L} = {H} J","a3":"ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಬೆಳಕು {L} J, ಉಷ್ಣ {H} J",
  "q4":"ಒಂದು ನೀರಿನ ಪಂಪ್ {Eu} J ಉಪಯುಕ್ತ ಶಕ್ತಿ ಕೊಡಬೇಕು. ಅದರ ದಕ್ಷತೆ {eta} %. ಅದಕ್ಕೆ ಎಷ್ಟು ಶಕ್ತಿ ಕೊಡಬೇಕು?",
  "s4":"ಕೊಟ್ಟದ್ದು = ಉಪಯುಕ್ತ × 100 ÷ η",
  "und.in":"ಕೊಟ್ಟ ಶಕ್ತಿ = {v} J","und.eta":"η = {u} ÷ {i} × 100 % = {e} %",
  "c.in":"ಕೊಟ್ಟದ್ದು","c.useful":"ಉಪಯುಕ್ತ","c.waste":"ವ್ಯರ್ಥ","c.led":"LED: ತಂಪು, ಪ್ರಕಾಶ","c.fil":"ತಂತು: ಬಿಸಿ"
 }
},
kw:{
  en:{law:["efficiency","efficient","useful energy","wasted energy","energy wasted","useful output","energy in","sankey"],
    ex:{well:["pulley","a well","the well","bucket"],ramp:["ramp","truck","lorry","loading"],bulb:["filament","incandescent","led bulb","bulb"],gears:["bicycle","bike","gears","chain"]},
    param:{Ein:["input","energy"],eta:["efficiency"]},effb:["efficien","useful energy","wasted energy","energy wasted","sankey"]},
  es:{law:["eficiencia","rendimiento","energía útil","energía desperdiciada","eficiente"],
    ex:{well:["polea","pozo","balde","cubeta"],ramp:["rampa","camión","cargar"],bulb:["filamento","foco","bombilla","incandescente"],gears:["bicicleta","engranaje","cadena"]},
    param:{Ein:["entrada","energía"],eta:["eficiencia"]},effb:["eficiencia","rendimiento","energía útil","desperdici","eficiente"]},
  hi:{law:["दक्षता","उपयोगी ऊर्जा","व्यर्थ ऊर्जा","निवेश ऊर्जा"],
    ex:{well:["घिरनी","कुआँ","कुएँ","बाल्टी"],ramp:["ढलान","ट्रक"],bulb:["तंतु","फिलामेंट","बल्ब"],gears:["साइकिल","गियर","चेन"]},
    param:{Ein:["निवेश"],eta:["दक्षता"]},effb:["दक्षता","उपयोगी ऊर्जा","व्यर्थ"]},
  te:{law:["దక్షత","ఉపయుక్త శక్తి","వృథా శక్తి"],
    ex:{well:["కప్పీ","బావి","బకెట్"],ramp:["వాలు బల్ల","లారీ"],bulb:["ఫిలమెంట్","బల్బు","బల్బ్"],gears:["సైకిల్","గేర్","చైను"]},
    param:{Ein:["ఇచ్చిన శక్తి"],eta:["దక్షత"]},effb:["దక్షత","ఉపయుక్త శక్తి","వృథా"]},
  ta:{law:["பயனுறு திறன்","பயனுள்ள ஆற்றல்","வீணான ஆற்றல்"],
    ex:{well:["கப்பி","கிணறு","கிணற்","வாளி"],ramp:["சாய்தள","லாரி"],bulb:["இழை விளக்கு","பல்பு"],gears:["மிதிவண்டி","சைக்கிள்","பற்சக்கர","கியர்","சங்கிலி"]},
    param:{Ein:["உள்ளீடு"],eta:["பயனுறு திறன்"]},effb:["பயனுறு திறன்","பயனுள்ள ஆற்றல்","வீணான"]},
  kn:{law:["ದಕ್ಷತೆ","ಉಪಯುಕ್ತ ಶಕ್ತಿ","ವ್ಯರ್ಥ ಶಕ್ತಿ"],
    ex:{well:["ರಾಟೆ","ಬಾವಿ","ಬಕೆಟ್"],ramp:["ಇಳಿಜಾರು","ಲಾರಿ"],bulb:["ತಂತು","ಬಲ್ಬ್"],gears:["ಸೈಕಲ್","ಗೇರ್","ಸರಪಳಿ"]},
    param:{Ein:["ಕೊಟ್ಟ ಶಕ್ತಿ"],eta:["ದಕ್ಷತೆ"]},effb:["ದಕ್ಷತೆ","ಉಪಯುಕ್ತ ಶಕ್ತಿ","ವ್ಯರ್ಥ"]}
}
});
})(window.TB);
