// Force on a Current in a Magnetic Field — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='motorforce', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const ease=u=>u*u*(3-2*u);
const sig=x=>Math.abs(x)>=1||x===0?fmt(x):fmt(x,Math.min(8,2-Math.floor(Math.log10(Math.abs(x)))));   // small forces keep 2 significant digits
TB.topic({
id:ID, subj:'phy', ord:17.5, short:"F = B·I·L",
hint:["amp"],
route:[{re:'\\d\\s*(t|tesla)(?![a-z])|tesla|fleming|f\\s*=\\s*b\\s*·?\\s*i\\s*·?\\s*l|\\bbil\\b|टेस्ला|టెస్లా|டெஸ்லா|ಟೆಸ್ಲಾ', kw:'mb', s:8}],   // tesla / Fleming / motor-effect words beat Ohm's amps and the power topic's "ceiling fan"
formula:'F = B · I · L',
params:{ B:{l:'p.B',u:'T',min:0.01,max:2,step:0.01}, I:{l:'p.I',u:'A',min:0.1,max:500,step:0.1,kind:'amp'}, L:{l:'p.L',u:'m',min:0.01,max:20,step:0.01,kind:'length'} },
examples:[
  {id:'motor',set:{B:0.2,I:2,L:0.5}},
  {id:'speaker',set:{B:1,I:1,L:5}},
  {id:'ceiling',set:{B:0.8,I:0.4,L:10}},
  {id:'train',set:{B:1.2,I:400,L:1.5}}
],
calc(p){ const F=p.B*p.I*p.L; return {F,kg:F/9.8,F2:2*F}; },
vals(p,r,ex){ return [[tx('v.F'),sig(r.F)+' N'],[tx('v.kg'),sig(r.kg)+' kg'],[tx('v.dir'),tx('v.up')]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const B=fmt(p.B), I=fmt(p.I), L=fmt(p.L), F=sig(r.F), BI=p.B*p.I, out=[], pr=x=>+String(x).replace(/,/g,''), S=(k,v)=>tx('sw.'+k,v), id=['motor','speaker','ceiling','train'].includes(ex.id)?ex.id:'motor';
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages).
  out.push(S('in_'+id,{l:L,b:B})+' '+S('cur',{i:I}));
  out.push(S('idea'));
  out.push(S('calc',{b:B,i:I,bi:sig(BI),l:L,e:Math.abs(pr(sig(BI))*p.L-r.F)<1e-9*Math.max(1,r.F)?'=':'≈',f:F}));
  out.push(S(r.kg<1?'holdG':'holdKg',{w:r.kg<1?fmt(r.kg*1000):sig(r.kg)})+' '+S('hand'));
  if((ex.id==='motor'||ex.id==='speaker')&&p.I>20||ex.id==='ceiling'&&p.I>10) out.push(S('melt',{i:I}));
  if(ex.id==='ceiling') out.push(S('mains'));
  if(ex.id==='train') out.push(S('lines'));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const o={B:fmt(p.B),I:fmt(p.I),L:fmt(p.L),F:sig(r.F),I2:fmt(2*p.I),F2:sig(r.F2),kg:sig(r.kg)};
  return [tx('t1',o),tx('t2',o),tx('t3.'+ex.id),tx('t4.'+ex.id,o)]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, done=t>=999, e=done?1:ease(clamp((t%5)/3.5,0,1)), sp=clamp(0.6+Math.log10(1+r.F)*0.9,0.4,3.5);
  sky(c,W,H);
  // magnet, field lines N → S, a wire carrying current out of the page, pushed up
  c.fillStyle='#e53935'; rr(c,40,150,100,290,10); c.fill(); c.fillStyle='#1e88e5'; rr(c,440,150,100,290,10); c.fill();
  c.fillStyle='#fff'; c.font='900 44px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('N',90,295); c.fillText('S',490,295);
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.setLineDash([10,8]); c.lineDashOffset=done?0:-t*40;
  for(let y=176;y<=416;y+=48){ c.beginPath(); c.moveTo(146,y); c.lineTo(434,y); c.stroke(); } c.setLineDash([]); c.lineDashOffset=0;
  for(let y=176;y<=416;y+=48){ c.fillStyle=THEME.muted; c.beginPath(); c.moveTo(436,y); c.lineTo(424,y-6); c.lineTo(424,y+6); c.closePath(); c.fill(); }
  label(c,'B = '+fmt(p.B)+' T',290,462,THEME.vel,16);
  const wy=330-90*e, fl=clamp(40+34*Math.log10(1+r.F),40,140);
  arrow(c,290,wy-28,290,wy-28-fl,THEME.force,null,6); label(c,'F = '+sig(r.F)+' N',300,wy-40-fl/2,THEME.force,17,'left');
  c.fillStyle='#ffb300'; c.beginPath(); c.arc(290,wy,24,0,7); c.fill(); c.strokeStyle='#5d4037'; c.lineWidth=3; c.stroke();
  c.fillStyle='#3e2723'; c.beginPath(); c.arc(290,wy,6,0,7); c.fill();
  label(c,'I = '+fmt(p.I)+' A · '+tx('c.out'),290,wy+46,THEME.gold,15);
  // the example, driven by the same force
  const cx=760, cy=225, ang=done?0.6:t*sp*2;
  c.fillStyle=THEME.panel; rr(c,590,110,350,245,14); c.fill();
  if(id==='motor'){
    c.fillStyle='#e53935'; c.fillRect(640,160,40,130); c.fillStyle='#1e88e5'; c.fillRect(840,160,40,130);
    const w=80*Math.cos(ang); c.strokeStyle='#ff8f00'; c.lineWidth=6; c.strokeRect(cx-Math.abs(w),175,2*Math.abs(w)+1,100);
    c.fillStyle='#78909c'; c.fillRect(cx-4,275,8,40); c.fillStyle='#8d6e63'; c.fillRect(cx-24,312,48,14);
  } else if(id==='speaker'){
    const d=done?0:5*Math.sin(t*22)*clamp(r.F/5,0.3,1.6);
    c.fillStyle='#37474f'; rr(c,650,140,70,170,8); c.fill(); c.fillStyle='#90a4ae'; c.beginPath(); c.moveTo(720+d,190); c.lineTo(800+d,135); c.lineTo(800+d,315); c.lineTo(720+d,260); c.closePath(); c.fill();
    c.strokeStyle=THEME.vel; c.lineWidth=3; for(let k=0;k<3;k++){ const ph=((done?0.3:t*1.2)+k/3)%1; c.globalAlpha=1-ph; c.beginPath(); c.arc(800,225,30+90*ph,-0.6,0.6); c.stroke(); } c.globalAlpha=1;
  } else if(id==='ceiling'){
    c.fillStyle='#795548'; c.fillRect(cx-4,120,8,60); c.save(); c.translate(cx,225); c.rotate(ang); c.fillStyle='#bcaaa4';
    for(let k=0;k<3;k++){ c.rotate(2*Math.PI/3); c.beginPath(); c.ellipse(0,-62,16,58,0,0,7); c.fill(); } c.restore();
    c.fillStyle='#5d4037'; c.beginPath(); c.arc(cx,225,22,0,7); c.fill();
  } else {
    c.fillStyle='#616161'; c.fillRect(600,300,330,8); const off=done?0:(t*60*sp)%40; c.fillStyle='#795548'; for(let x=600-off;x<930;x+=40) c.fillRect(Math.max(600,x),308,14,8);
    c.strokeStyle='#424242'; c.lineWidth=2; c.beginPath(); c.moveTo(600,150); c.lineTo(930,150); c.stroke(); c.beginPath(); c.moveTo(760,150); c.lineTo(740,190); c.lineTo(780,190); c.stroke();
    c.fillStyle='#1565c0'; rr(c,640,190,250,95,14); c.fill(); c.fillStyle='#bbdefb'; for(let k=0;k<4;k++) rr(c,660+k*56,206,40,30,5), c.fill();
    c.fillStyle='#212121'; [680,740,800,860].forEach(x=>{ c.beginPath(); c.arc(x,292,12,0,7); c.fill(); c.strokeStyle='#9e9e9e'; c.lineWidth=2; c.beginPath(); c.moveTo(x,292); c.lineTo(x+10*Math.cos(ang*3),292+10*Math.sin(ang*3)); c.stroke(); });
  }
  label(c,exName(this,ex),cx,340,THEME.ink,14);
  // Fleming's left-hand rule
  const ox=885, oy=492;
  arrow(c,ox,oy,ox+62,oy,THEME.vel,null,5); arrow(c,ox,oy,ox,oy-58,THEME.force,null,5); arrow(c,ox,oy,ox-36,oy+30,THEME.gold,null,5);
  c.font='900 16px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillStyle=THEME.vel; c.fillText('B',ox+52,oy-14); c.fillStyle=THEME.force; c.fillText('F',ox-14,oy-50); c.fillStyle=THEME.gold; c.fillText('I',ox-44,oy+14);
  label(c,'✋ '+tx('c.rule'),600,384,THEME.ink,14,'left');
  label(c,'F · '+tx('c.F'),600,418,THEME.force,13,'left'); label(c,'B · '+tx('c.B'),600,450,THEME.vel,13,'left'); label(c,'I · '+tx('c.I'),600,482,THEME.gold,13,'left');
  readout(c,['F = B · I · L','= '+fmt(p.B)+' T × '+fmt(p.I)+' A × '+fmt(p.L)+' m','= '+sig(r.F)+' N'],14,12);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{B:fmt(p.B),I:fmt(p.I),L:fmt(p.L)}),steps:['F = B × I × L',`F = ${fmt(p.B)} × ${fmt(p.I)} × ${fmt(p.L)}`],ans:`F = ${sig(r.F)} N`};
  const B2=pick([0.1,0.2,0.5]), I2=pick([2,4,5]), L2=pick([0.1,0.2,0.5]);
  const q2={q:tx('q2',{B:B2,I:I2,L:L2}),steps:['F = B × I × L',`F = ${B2} × ${I2} × ${L2}`],ans:`F = ${fmt(B2*I2*L2)} N`};
  const B3=pick([0.2,0.5]), L3=pick([0.1,0.2]), I3=pick([2,5,10]), F3=B3*I3*L3;
  const q3={q:tx('q3',{F:fmt(F3),B:B3,L:L3}),steps:['I = F ÷ (B × L)',`I = ${fmt(F3)} ÷ (${B3} × ${L3})`],ans:`I = ${I3} A`};
  const I4=pick([3,4,5]), L4=pick([0.05,0.1,0.2]), B4=pick([0.1,0.4,0.5]), F4=B4*I4*L4;
  const q4={q:tx('q4',{F:fmt(F4),I:I4,L:L4}),steps:['B = F ÷ (I × L)',`B = ${fmt(F4)} ÷ (${I4} × ${L4})`],ans:`B = ${B4} T`};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){
  const mt=/(\d+(?:\.\d+)?)\s*(mt|millitesla)(?![a-z])/.exec(q), tt=/(\d+(?:\.\d+)?)\s*(t|tesla|टेस्ला|టెస్లా|டெஸ்லா|ಟೆಸ್ಲಾ)(?![a-z])/.exec(q);
  const b=mt?+mt[1]/1000:tt?+tt[1]:null; if(b!=null){ const v=+(mt||tt)[1]; nums.filter(n=>!n.kind&&n.v===v).forEach(n=>n.kind='used'); setP('B',b); }
  const as=x.byKind('amp'); if(as[0]) setP('I',as[0].v*as[0].f);
  const cm=/(\d+(?:\.\d+)?)\s*(cm|सेमी|సెం\.?మీ|செ\.?மீ|ಸೆಂ\.?ಮೀ|centímetro)/.exec(q);
  if(cm){ setP('L',+cm[1]/100); nums.filter(n=>!n.kind&&n.v===+cm[1]).forEach(n=>n.kind='used'); }
  else { const ls=x.byKind('length'); if(ls[0]) setP('L',ls[0].v*ls[0].f); }
},
tests:[
  ["en","force on a current-carrying wire: 5 A, 20 cm, 0.5 T","motor",{"B":0.5,"I":5,"L":0.2}],
  ["en","school lab DC motor: 2 A in a 0.2 T field, 0.5 m of wire in the field","motor",{"B":0.2,"I":2,"L":0.5}],
  ["en","loudspeaker: 1 A through 5 m of wire in a 1 T magnet","speaker",{"B":1,"I":1,"L":5}],
  ["en","ceiling fan motor: 0.4 A, 10 m of wire in a 0.8 tesla field","ceiling",{"B":0.8,"I":0.4,"L":10}],
  ["en","electric train traction motor: 400 A, 1.5 m conductor, 1.2 T","train",{"B":1.2,"I":400,"L":1.5}],
  ["es","motor del laboratorio escolar: 2 A en un campo de 0.2 T, 0.5 m de cable en el campo","motor",{"B":0.2,"I":2,"L":0.5}],
  ["es","altavoz: 1 A por 5 m de cable en un imán de 1 T","speaker",{"B":1,"I":1,"L":5}],
  ["hi","छत का पंखा: 0.4 A धारा, चुंबकीय क्षेत्र 0.8 टेस्ला, तार 10 मीटर","ceiling",{"B":0.8,"I":0.4,"L":10}],
  ["hi","इलेक्ट्रिक ट्रेन की मोटर 400 A, चालक 1.5 मीटर, 1.2 T","train",{"B":1.2,"I":400,"L":1.5}],
  ["te","లౌడ్‌స్పీకర్: 1 A, 1 టెస్లా అయస్కాంత క్షేత్రంలో 5 మీటర్ల తీగ","speaker",{"B":1,"I":1,"L":5}],
  ["te","పాఠశాల ప్రయోగశాల మోటార్ 2 A, 0.2 T క్షేత్రం, 0.5 మీటర్ తీగ","motor",{"B":0.2,"I":2,"L":0.5}],
  ["ta","மின்சார ரயில் மோட்டார் 400 A, 1.2 T காந்தப்புலம், கடத்தி 1.5 மீட்டர்","train",{"B":1.2,"I":400,"L":1.5}],
  ["ta","கூரை மின்விசிறி மோட்டார் 0.4 A, 0.8 T, கம்பி 10 மீட்டர்","ceiling",{"B":0.8,"I":0.4,"L":10}],
  ["kn","ಧ್ವನಿವರ್ಧಕ: 1 A, 1 T ಕಾಂತಕ್ಷೇತ್ರ, 5 ಮೀಟರ್ ತಂತಿ","speaker",{"B":1,"I":1,"L":5}],
  ["kn","ಸೀಲಿಂಗ್ ಫ್ಯಾನ್ ಮೋಟಾರ್ 0.4 A, 0.8 ಟೆಸ್ಲಾ, 10 ಮೀಟರ್ ತಂತಿ","ceiling",{"B":0.8,"I":0.4,"L":10}]
],
i18n:{
 en:{
   "sw.in_motor":"In the school lab, a small DC motor has {l} m of wire inside a magnet's field of {b} T (tesla: how strong the magnet is).","sw.in_speaker":"A loudspeaker's coil has {l} m of wire inside a magnet's field of {b} T (tesla: how strong the magnet is).","sw.in_ceiling":"A ceiling fan's motor has {l} m of wire inside a magnet's field of {b} T (tesla: how strong the magnet is).","sw.in_train":"An electric train's motor has {l} m of wire inside a magnet's field of {b} T (tesla: how strong the magnet is).","sw.cur":"The wire carries {i} A (amperes: how much electricity flows).","sw.idea":"A wire carrying current inside a magnet's field gets a sideways <b>push</b> (a force). More field, more current or more wire in the field means a bigger push. This push spins every electric motor.","sw.calc":"Field × current = {b} × {i} = {bi}. Times the length: {bi} × {l} {e} <b>{f} N</b> (newtons: how hard it pushes).","sw.holdG":"That is like holding up {w} g (grams).","sw.holdKg":"That is like holding up {w} kg.","sw.hand":"Which way? Use your <b>left hand</b>: first finger = field, second finger = current, thumb = push.","sw.melt":"{i} A would make this thin wire melt: just a what-if.","sw.mains":"A fan runs on mains electricity, which can kill: only a licensed electrician should open it.","sw.lines":"Train power lines carry thousands of volts: never climb near them.","sw.try":"Try it: double the current and watch the pink push arrow (F) grow twice as long.",
  "name":"Force on a Current in a Magnetic Field",
  "fsub":"F = force (N) · B = magnetic field strength (T) · I = current (A) · L = length of wire in the field (m), wire at right angles to the field",
  "idea":"A wire carrying a current in a magnetic field feels a force. It is biggest when the wire is at right angles to the field, and its direction is given by Fleming's left-hand rule. Electric motors, fans and loudspeakers all use this force.",
  "p.B":"magnetic field B","p.I":"current I","p.L":"length of wire in the field L",
  "ex.motor":"🔋 DC motor in the school lab","ex.speaker":"🔊 Loudspeaker","ex.ceiling":"🌀 Ceiling fan motor","ex.train":"🚆 Electric train motor",
  "v.F":"force F = B·I·L","v.kg":"same as the weight of","v.dir":"direction on the board","v.up":"up, at right angles to B and I",
  "t1":"F = B × I × L = {B} T × {I} A × {L} m = {F} N, about the weight of {kg} kg.",
  "t2":"Double the current to {I2} A and the force doubles to {F2} N. Reverse the current or the field and the force reverses.",
  "t3.motor":"Ask: in a motor, one side of the coil is pushed up and the other down. Why does that make it spin?",
  "t3.speaker":"Ask: the current in a speaker coil changes direction hundreds of times a second. What does the cone do?",
  "t3.ceiling":"Ask: what changes in the motor when you turn the fan regulator to a higher speed?",
  "t3.train":"Ask: why does an electric train motor need such a big current?",
  "t4.motor":"In a DC motor the commutator reverses the current every half turn, so the coil keeps turning the same way.",
  "t4.speaker":"The changing force of {F} N pushes the cone in and out, and the cone pushes the air: that is the sound you hear.",
  "t4.ceiling":"Fan motors use many turns of wire, so the small forces on each wire add up to turn the heavy blades.",
  "t4.train":"Each conductor in the traction motor feels {F} N; many conductors together turn the wheels. Keep away from overhead lines and the third rail.",
  "q1":"On the board: a wire carries {I} A, with {L} m of it in a magnetic field of {B} T, at right angles. What force acts on it?",
  "q2":"A wire carrying {I} A has {L} m in a {B} T field, at right angles to it. What is the force on the wire?",
  "q3":"A wire {L} m long in a {B} T field feels a force of {F} N. What current flows in it?",
  "q4":"A wire carrying {I} A, {L} m long, feels a force of {F} N in a magnetic field. How strong is the field?",
  "c.out":"out of the page","c.B":"field (first finger)","c.F":"motion (thumb)","c.I":"current (second finger)","c.rule":"Fleming's left-hand rule"
 },
 es:{
   "sw.in_motor":"En el laboratorio del colegio, un pequeño motor de corriente continua tiene {l} m de alambre dentro del campo de un imán de {b} T (tesla: lo fuerte que es el imán).","sw.in_speaker":"La bobina de un altavoz tiene {l} m de alambre dentro del campo de un imán de {b} T (tesla: lo fuerte que es el imán).","sw.in_ceiling":"El motor de un ventilador de techo tiene {l} m de alambre dentro del campo de un imán de {b} T (tesla: lo fuerte que es el imán).","sw.in_train":"El motor de un tren eléctrico tiene {l} m de alambre dentro del campo de un imán de {b} T (tesla: lo fuerte que es el imán).","sw.cur":"El alambre lleva {i} A (amperios: cuánta electricidad circula).","sw.idea":"Un alambre con corriente dentro del campo de un imán recibe un <b>empujón</b> lateral (una fuerza). Más campo, más corriente o más alambre en el campo dan un empujón mayor. Este empujón hace girar todos los motores eléctricos.","sw.calc":"Campo × corriente = {b} × {i} = {bi}. Por la longitud: {bi} × {l} {e} <b>{f} N</b> (newtons: lo fuerte que empuja).","sw.holdG":"Es como sostener {w} g (gramos).","sw.holdKg":"Es como sostener {w} kg.","sw.hand":"¿Hacia dónde? Usa la <b>mano izquierda</b>: dedo índice = campo, dedo corazón = corriente, pulgar = empujón.","sw.melt":"{i} A fundirían este alambre fino: es solo un supuesto.","sw.mains":"Un ventilador funciona con la electricidad de la red, que puede matar: solo un electricista autorizado debe abrirlo.","sw.lines":"Las líneas eléctricas del tren llevan miles de voltios: nunca trepes cerca de ellas.","sw.try":"Pruébalo: duplica la corriente y mira cómo la flecha rosa del empujón (F) se hace el doble de larga.",
  "name":"Fuerza sobre una corriente en un campo magnético",
  "fsub":"F = fuerza (N) · B = intensidad del campo magnético (T) · I = corriente (A) · L = longitud del cable dentro del campo (m), cable perpendicular al campo",
  "idea":"Un cable con corriente dentro de un campo magnético siente una fuerza. Es máxima cuando el cable es perpendicular al campo, y su sentido lo da la regla de la mano izquierda de Fleming. Los motores eléctricos, los ventiladores y los altavoces usan esta fuerza.",
  "p.B":"campo magnético B","p.I":"corriente I","p.L":"longitud del cable en el campo L",
  "ex.motor":"🔋 Motor de corriente continua del laboratorio","ex.speaker":"🔊 Altavoz","ex.ceiling":"🌀 Motor de ventilador de techo","ex.train":"🚆 Motor de tren eléctrico",
  "v.F":"fuerza F = B·I·L","v.kg":"igual al peso de","v.dir":"sentido en la pizarra","v.up":"hacia arriba, perpendicular a B y a I",
  "t1":"F = B × I × L = {B} T × {I} A × {L} m = {F} N, más o menos el peso de {kg} kg.",
  "t2":"Duplica la corriente a {I2} A y la fuerza se duplica a {F2} N. Invierte la corriente o el campo y la fuerza se invierte.",
  "t3.motor":"Pregunta: en un motor, un lado de la bobina es empujado hacia arriba y el otro hacia abajo. ¿Por qué eso la hace girar?",
  "t3.speaker":"Pregunta: la corriente en la bobina del altavoz cambia de sentido cientos de veces por segundo. ¿Qué hace el cono?",
  "t3.ceiling":"Pregunta: ¿qué cambia en el motor cuando subes la velocidad del ventilador con el regulador?",
  "t3.train":"Pregunta: ¿por qué el motor de un tren eléctrico necesita una corriente tan grande?",
  "t4.motor":"En un motor de corriente continua el conmutador invierte la corriente cada media vuelta, así la bobina sigue girando en el mismo sentido.",
  "t4.speaker":"La fuerza variable de {F} N empuja el cono hacia dentro y hacia fuera, y el cono empuja el aire: ese es el sonido que oyes.",
  "t4.ceiling":"Los motores de ventilador tienen muchas vueltas de cable, así que las pequeñas fuerzas sobre cada cable se suman para mover las aspas pesadas.",
  "t4.train":"Cada conductor del motor de tracción siente {F} N; muchos conductores juntos hacen girar las ruedas. Mantente lejos de la catenaria y del tercer riel.",
  "q1":"En la pizarra: un cable lleva {I} A y tiene {L} m dentro de un campo magnético de {B} T, perpendicular. ¿Qué fuerza actúa sobre él?",
  "q2":"Un cable que lleva {I} A tiene {L} m dentro de un campo de {B} T, perpendicular a él. ¿Cuál es la fuerza sobre el cable?",
  "q3":"Un cable de {L} m dentro de un campo de {B} T siente una fuerza de {F} N. ¿Qué corriente circula por él?",
  "q4":"Un cable que lleva {I} A y mide {L} m siente una fuerza de {F} N en un campo magnético. ¿Qué intensidad tiene el campo?",
  "c.out":"saliendo de la página","c.B":"campo (índice)","c.F":"movimiento (pulgar)","c.I":"corriente (dedo medio)","c.rule":"regla de la mano izquierda de Fleming"
 },
 hi:{
   "sw.in_motor":"स्कूल की प्रयोगशाला की एक छोटी डीसी मोटर में {b} T (टेस्ला: चुंबक कितना ताकतवर है) वाले चुंबक के क्षेत्र के अंदर {l} m तार है।","sw.in_speaker":"लाउडस्पीकर की कुंडली में {b} T (टेस्ला: चुंबक कितना ताकतवर है) वाले चुंबक के क्षेत्र के अंदर {l} m तार है।","sw.in_ceiling":"छत के पंखे की मोटर में {b} T (टेस्ला: चुंबक कितना ताकतवर है) वाले चुंबक के क्षेत्र के अंदर {l} m तार है।","sw.in_train":"बिजली से चलने वाली ट्रेन की मोटर में {b} T (टेस्ला: चुंबक कितना ताकतवर है) वाले चुंबक के क्षेत्र के अंदर {l} m तार है।","sw.cur":"तार में {i} A (ऐम्पियर: कितनी बिजली बहती है) धारा है।","sw.idea":"चुंबक के क्षेत्र में धारा वाले तार को बगल की ओर <b>धक्का</b> (बल) लगता है। ज़्यादा क्षेत्र, ज़्यादा धारा या क्षेत्र में ज़्यादा तार, यानी बड़ा धक्का। यही धक्का हर बिजली की मोटर को घुमाता है।","sw.calc":"क्षेत्र × धारा = {b} × {i} = {bi}। लंबाई से गुणा: {bi} × {l} {e} <b>{f} N</b> (न्यूटन: कितने ज़ोर से धकेलता है)।","sw.holdG":"यह {w} g (ग्राम) उठाए रखने जैसा है।","sw.holdKg":"यह {w} kg उठाए रखने जैसा है।","sw.hand":"किस दिशा में? अपना <b>बायाँ हाथ</b> इस्तेमाल करो: तर्जनी = क्षेत्र, बीच की उँगली = धारा, अँगूठा = धक्का।","sw.melt":"{i} A से यह पतला तार पिघल जाएगा: यह बस एक कल्पना है।","sw.mains":"पंखा घर की मुख्य बिजली से चलता है, जो जान ले सकती है: इसे सिर्फ़ लाइसेंस वाला बिजली मिस्त्री ही खोले।","sw.lines":"ट्रेन की बिजली लाइनों में हज़ारों वोल्ट होते हैं: उनके पास कभी मत चढ़ो।","sw.try":"करके देखो: धारा दोगुनी करो और गुलाबी धक्का तीर (F) को दोगुना लंबा होते देखो।",
  "name":"चुंबकीय क्षेत्र में धारा पर बल",
  "fsub":"F = बल (N) · B = चुंबकीय क्षेत्र की तीव्रता (T) · I = धारा (A) · L = क्षेत्र में तार की लंबाई (m), तार क्षेत्र के लंबवत",
  "idea":"चुंबकीय क्षेत्र में रखे धारावाही तार पर बल लगता है। तार के क्षेत्र के लंबवत होने पर यह सबसे अधिक होता है, और इसकी दिशा फ्लेमिंग के वामहस्त नियम से मिलती है। बिजली की मोटर, पंखे और लाउडस्पीकर इसी बल का उपयोग करते हैं।",
  "p.B":"चुंबकीय क्षेत्र B","p.I":"धारा I","p.L":"क्षेत्र में तार की लंबाई L",
  "ex.motor":"🔋 विद्यालय प्रयोगशाला की दिष्ट धारा मोटर","ex.speaker":"🔊 लाउडस्पीकर","ex.ceiling":"🌀 छत के पंखे की मोटर","ex.train":"🚆 बिजली की ट्रेन की मोटर",
  "v.F":"बल F = B·I·L","v.kg":"इतने भार के बराबर","v.dir":"बोर्ड पर दिशा","v.up":"ऊपर, B और I दोनों के लंबवत",
  "t1":"F = B × I × L = {B} T × {I} A × {L} m = {F} N, लगभग {kg} kg के भार जितना।",
  "t2":"धारा दोगुनी करके {I2} A करें तो बल भी दोगुना होकर {F2} N हो जाता है। धारा या क्षेत्र उलटें तो बल की दिशा उलट जाती है।",
  "t3.motor":"पूछिए: मोटर में कुंडली की एक भुजा ऊपर और दूसरी नीचे धकेली जाती है। इससे वह घूमती क्यों है?",
  "t3.speaker":"पूछिए: स्पीकर की कुंडली में धारा एक सेकंड में सैकड़ों बार दिशा बदलती है। शंकु क्या करता है?",
  "t3.ceiling":"पूछिए: पंखे का रेगुलेटर तेज़ करने पर मोटर में क्या बदलता है?",
  "t3.train":"पूछिए: बिजली की ट्रेन की मोटर को इतनी बड़ी धारा क्यों चाहिए?",
  "t4.motor":"दिष्ट धारा मोटर में दिक्परिवर्तक हर आधे चक्कर पर धारा उलट देता है, इसलिए कुंडली एक ही दिशा में घूमती रहती है।",
  "t4.speaker":"{F} N का बदलता बल शंकु को आगे-पीछे धकेलता है, और शंकु हवा को धकेलता है: यही वह ध्वनि है जो आप सुनते हैं।",
  "t4.ceiling":"पंखे की मोटर में तार के बहुत सारे फेरे होते हैं, इसलिए हर तार पर लगे छोटे बल जुड़कर भारी पंखुड़ियों को घुमाते हैं।",
  "t4.train":"ट्रेन की मोटर के हर चालक पर {F} N बल लगता है; बहुत सारे चालक मिलकर पहियों को घुमाते हैं। ऊपर के बिजली के तारों और तीसरी पटरी से दूर रहें।",
  "q1":"बोर्ड पर: एक तार में {I} A धारा है, और उसका {L} m भाग {B} T के चुंबकीय क्षेत्र में लंबवत है। उस पर कितना बल लगता है?",
  "q2":"{I} A धारा वाले तार का {L} m भाग {B} T के क्षेत्र में लंबवत है। तार पर बल कितना है?",
  "q3":"{B} T के क्षेत्र में {L} m लंबे तार पर {F} N बल लगता है। उसमें कितनी धारा बह रही है?",
  "q4":"{I} A धारा वाले {L} m लंबे तार पर चुंबकीय क्षेत्र में {F} N बल लगता है। क्षेत्र कितना प्रबल है?",
  "c.out":"पृष्ठ से बाहर","c.B":"क्षेत्र (तर्जनी)","c.F":"गति (अँगूठा)","c.I":"धारा (मध्यमा)","c.rule":"फ्लेमिंग का वामहस्त नियम"
 },
 te:{
   "sw.in_motor":"పాఠశాల ప్రయోగశాలలోని ఒక చిన్న డీసీ మోటార్ లో {b} T (టెస్లా: అయస్కాంతం ఎంత బలమైనదో) అయస్కాంత క్షేత్రం లోపల {l} m తీగ ఉంది.","sw.in_speaker":"లౌడ్‌స్పీకర్ తీగచుట్ట లో {b} T (టెస్లా: అయస్కాంతం ఎంత బలమైనదో) అయస్కాంత క్షేత్రం లోపల {l} m తీగ ఉంది.","sw.in_ceiling":"సీలింగ్ ఫ్యాన్ మోటార్ లో {b} T (టెస్లా: అయస్కాంతం ఎంత బలమైనదో) అయస్కాంత క్షేత్రం లోపల {l} m తీగ ఉంది.","sw.in_train":"విద్యుత్ రైలు మోటార్ లో {b} T (టెస్లా: అయస్కాంతం ఎంత బలమైనదో) అయస్కాంత క్షేత్రం లోపల {l} m తీగ ఉంది.","sw.cur":"తీగలో {i} A (ఆంపియర్లు: ఎంత విద్యుత్ ప్రవహిస్తుందో) ప్రవాహం ఉంది.","sw.idea":"అయస్కాంత క్షేత్రంలో ప్రవాహం ఉన్న తీగకు పక్కకు <b>తోపు</b> (బలం) వస్తుంది. ఎక్కువ క్షేత్రం, ఎక్కువ ప్రవాహం లేదా క్షేత్రంలో ఎక్కువ తీగ ఉంటే పెద్ద తోపు. ఈ తోపే ప్రతి విద్యుత్ మోటార్‌ను తిప్పుతుంది.","sw.calc":"క్షేత్రం × ప్రవాహం = {b} × {i} = {bi}. పొడవుతో గుణిస్తే: {bi} × {l} {e} <b>{f} N</b> (న్యూటన్‌లు: ఎంత బలంగా తోస్తుందో).","sw.holdG":"అది {w} g (గ్రాములు) పట్టుకున్నట్టు.","sw.holdKg":"అది {w} kg పట్టుకున్నట్టు.","sw.hand":"ఏ దిశలో? నీ <b>ఎడమ చేయి</b> వాడు: చూపుడు వేలు = క్షేత్రం, మధ్య వేలు = ప్రవాహం, బొటనవేలు = తోపు.","sw.melt":"{i} A తో ఈ సన్నని తీగ కరిగిపోతుంది: ఇది కేవలం ఊహ మాత్రమే.","sw.mains":"ఫ్యాన్ ఇంటి ప్రధాన విద్యుత్తుతో నడుస్తుంది, అది ప్రాణం తీయగలదు: లైసెన్స్ ఉన్న ఎలక్ట్రీషియన్ మాత్రమే దాన్ని తెరవాలి.","sw.lines":"రైలు విద్యుత్ తీగల్లో వేల వోల్ట్‌లు ఉంటాయి: వాటి దగ్గర ఎప్పుడూ ఎక్కకు.","sw.try":"ప్రయత్నించు: ప్రవాహాన్ని రెట్టింపు చేసి, గులాబీ తోపు బాణం (F) రెట్టింపు పొడవు అవ్వడం చూడు.",
  "name":"అయస్కాంత క్షేత్రంలో విద్యుత్ ప్రవాహంపై బలం",
  "fsub":"F = బలం (N) · B = అయస్కాంత క్షేత్ర తీవ్రత (T) · I = విద్యుత్ ప్రవాహం (A) · L = క్షేత్రంలోని తీగ పొడవు (m), తీగ క్షేత్రానికి లంబంగా",
  "idea":"అయస్కాంత క్షేత్రంలో విద్యుత్ ప్రవహిస్తున్న తీగపై బలం పనిచేస్తుంది. తీగ క్షేత్రానికి లంబంగా ఉన్నప్పుడు ఇది అత్యధికం, దీని దిశను ఫ్లెమింగ్ ఎడమచేతి నియమం చెబుతుంది. విద్యుత్ మోటార్లు, ఫ్యాన్లు, లౌడ్‌స్పీకర్లు ఈ బలాన్నే వాడతాయి.",
  "p.B":"అయస్కాంత క్షేత్రం B","p.I":"విద్యుత్ ప్రవాహం I","p.L":"క్షేత్రంలోని తీగ పొడవు L",
  "ex.motor":"🔋 పాఠశాల ప్రయోగశాల ఏకముఖ మోటార్","ex.speaker":"🔊 లౌడ్‌స్పీకర్","ex.ceiling":"🌀 సీలింగ్ ఫ్యాన్ మోటార్","ex.train":"🚆 విద్యుత్ రైలు మోటార్",
  "v.F":"బలం F = B·I·L","v.kg":"దీని బరువుకు సమానం","v.dir":"బోర్డుపై దిశ","v.up":"పైకి, B కి I కి లంబంగా",
  "t1":"F = B × I × L = {B} T × {I} A × {L} m = {F} N, సుమారు {kg} kg బరువంత.",
  "t2":"ప్రవాహాన్ని రెట్టింపు చేసి {I2} A చేస్తే బలం కూడా రెట్టింపై {F2} N అవుతుంది. ప్రవాహాన్ని లేదా క్షేత్రాన్ని తిప్పితే బలం దిశ తిరుగుతుంది.",
  "t3.motor":"అడగండి: మోటార్‌లో తీగచుట్ట ఒక వైపు పైకి, మరో వైపు కిందికి నెట్టబడుతుంది. దాని వల్ల అది ఎందుకు తిరుగుతుంది?",
  "t3.speaker":"అడగండి: స్పీకర్ తీగచుట్టలో ప్రవాహం సెకనుకు వందల సార్లు దిశ మారుస్తుంది. శంకువు ఏం చేస్తుంది?",
  "t3.ceiling":"అడగండి: ఫ్యాన్ రెగ్యులేటర్‌ను ఎక్కువ వేగానికి తిప్పితే మోటార్‌లో ఏం మారుతుంది?",
  "t3.train":"అడగండి: విద్యుత్ రైలు మోటార్‌కు ఇంత పెద్ద ప్రవాహం ఎందుకు కావాలి?",
  "t4.motor":"ఏకముఖ మోటార్‌లో కమ్యుటేటర్ ప్రతి అర చుట్టుకు ప్రవాహాన్ని తిప్పుతుంది, అందుకే తీగచుట్ట ఒకే దిశలో తిరుగుతూ ఉంటుంది.",
  "t4.speaker":"మారుతున్న {F} N బలం శంకువును ముందుకు వెనక్కు నెడుతుంది, శంకువు గాలిని నెడుతుంది: అదే మీరు వినే శబ్దం.",
  "t4.ceiling":"ఫ్యాన్ మోటార్లలో తీగ చాలా చుట్లు ఉంటుంది, కాబట్టి ప్రతి తీగపై ఉన్న చిన్న బలాలు కలిసి బరువైన రెక్కలను తిప్పుతాయి.",
  "t4.train":"రైలు మోటార్‌లోని ప్రతి వాహకంపై {F} N బలం ఉంటుంది; చాలా వాహకాలు కలిసి చక్రాలను తిప్పుతాయి. పైన ఉన్న విద్యుత్ తీగలకు, మూడో పట్టాకు దూరంగా ఉండండి.",
  "q1":"బోర్డుపై: ఒక తీగలో {I} A ప్రవాహం ఉంది, దానిలో {L} m భాగం {B} T అయస్కాంత క్షేత్రంలో లంబంగా ఉంది. దానిపై ఎంత బలం పనిచేస్తుంది?",
  "q2":"{I} A ప్రవాహం ఉన్న తీగలో {L} m భాగం {B} T క్షేత్రానికి లంబంగా ఉంది. తీగపై బలం ఎంత?",
  "q3":"{B} T క్షేత్రంలో {L} m పొడవైన తీగపై {F} N బలం పనిచేస్తుంది. దానిలో ఎంత ప్రవాహం ఉంది?",
  "q4":"{I} A ప్రవాహం ఉన్న {L} m తీగపై అయస్కాంత క్షేత్రంలో {F} N బలం పనిచేస్తుంది. క్షేత్రం ఎంత బలమైనది?",
  "c.out":"పేజీ నుండి బయటకు","c.B":"క్షేత్రం (చూపుడు వేలు)","c.F":"చలనం (బొటనవేలు)","c.I":"ప్రవాహం (మధ్య వేలు)","c.rule":"ఫ్లెమింగ్ ఎడమచేతి నియమం"
 },
 ta:{
   "sw.in_motor":"பள்ளி ஆய்வகத்தில் உள்ள ஒரு சிறிய நேர்மின் மோட்டார் {b} T (டெஸ்லா: காந்தம் எவ்வளவு வலிமையானது) காந்தப்புலத்துக்குள் {l} m கம்பியைக் கொண்டுள்ளது.","sw.in_speaker":"ஒலிபெருக்கியின் சுருள் {b} T (டெஸ்லா: காந்தம் எவ்வளவு வலிமையானது) காந்தப்புலத்துக்குள் {l} m கம்பியைக் கொண்டுள்ளது.","sw.in_ceiling":"மின்விசிறியின் மோட்டார் {b} T (டெஸ்லா: காந்தம் எவ்வளவு வலிமையானது) காந்தப்புலத்துக்குள் {l} m கம்பியைக் கொண்டுள்ளது.","sw.in_train":"மின்சாரத் தொடர்வண்டியின் மோட்டார் {b} T (டெஸ்லா: காந்தம் எவ்வளவு வலிமையானது) காந்தப்புலத்துக்குள் {l} m கம்பியைக் கொண்டுள்ளது.","sw.cur":"கம்பியில் {i} A (ஆம்பியர்: எவ்வளவு மின்சாரம் பாய்கிறது) பாய்கிறது.","sw.idea":"காந்தப்புலத்துக்குள் மின்னோட்டம் உள்ள கம்பி பக்கவாட்டில் ஒரு <b>தள்ளலைப்</b> (விசை) பெறுகிறது. அதிகப் புலம், அதிக மின்னோட்டம் அல்லது புலத்தில் அதிகக் கம்பி இருந்தால் பெரிய தள்ளல். இந்தத் தள்ளலே ஒவ்வொரு மின் மோட்டாரையும் சுழற்றுகிறது.","sw.calc":"புலம் × மின்னோட்டம் = {b} × {i} = {bi}. நீளத்தால் பெருக்கினால்: {bi} × {l} {e} <b>{f} N</b> (நியூட்டன்: எவ்வளவு வலுவாகத் தள்ளுகிறது).","sw.holdG":"அது {w} g (கிராம்) தூக்கிப் பிடிப்பது போல.","sw.holdKg":"அது {w} kg தூக்கிப் பிடிப்பது போல.","sw.hand":"எந்தத் திசையில்? உன் <b>இடது கையைப்</b> பயன்படுத்து: ஆள்காட்டி விரல் = புலம், நடு விரல் = மின்னோட்டம், கட்டைவிரல் = தள்ளல்.","sw.melt":"{i} A மின்னோட்டத்தில் இந்த மெல்லிய கம்பி உருகிவிடும்: இது வெறும் கற்பனை.","sw.mains":"மின்விசிறி வீட்டு மின்சாரத்தில் இயங்குகிறது, அது உயிரைப் பறிக்கும்: உரிமம் பெற்ற மின்பணியாளர் மட்டுமே அதைத் திறக்க வேண்டும்.","sw.lines":"தொடர்வண்டி மின்கம்பிகளில் ஆயிரக்கணக்கான வோல்ட் உள்ளது: அவற்றின் அருகே ஒருபோதும் ஏறாதே.","sw.try":"செய்து பார்: மின்னோட்டத்தை இரு மடங்காக்கி, இளஞ்சிவப்புத் தள்ளல் அம்பு (F) இரு மடங்கு நீளமாவதைப் பார்.",
  "name":"காந்தப்புலத்தில் மின்னோட்டத்தின் மீதான விசை",
  "fsub":"F = விசை (N) · B = காந்தப்புல வலிமை (T) · I = மின்னோட்டம் (A) · L = புலத்தில் உள்ள கம்பியின் நீளம் (m), கம்பி புலத்துக்குச் செங்குத்தாக",
  "idea":"காந்தப்புலத்தில் மின்னோட்டம் பாயும் கம்பியின் மீது விசை செயல்படுகிறது. கம்பி புலத்துக்குச் செங்குத்தாக இருக்கும்போது அது அதிகபட்சம்; அதன் திசையை பிளெமிங்கின் இடக்கை விதி தருகிறது. மின் மோட்டார்கள், மின்விசிறிகள், ஒலிபெருக்கிகள் இந்த விசையையே பயன்படுத்துகின்றன.",
  "p.B":"காந்தப்புலம் B","p.I":"மின்னோட்டம் I","p.L":"புலத்தில் கம்பியின் நீளம் L",
  "ex.motor":"🔋 பள்ளி ஆய்வக நேர்மின் மோட்டார்","ex.speaker":"🔊 ஒலிபெருக்கி","ex.ceiling":"🌀 கூரை மின்விசிறி மோட்டார்","ex.train":"🚆 மின்சார ரயில் மோட்டார்",
  "v.F":"விசை F = B·I·L","v.kg":"இதன் எடைக்குச் சமம்","v.dir":"பலகையில் திசை","v.up":"மேல்நோக்கி, B க்கும் I க்கும் செங்குத்தாக",
  "t1":"F = B × I × L = {B} T × {I} A × {L} m = {F} N, ஏறக்குறைய {kg} kg எடை அளவு.",
  "t2":"மின்னோட்டத்தை இரு மடங்காக்கி {I2} A ஆக்கினால் விசையும் இரு மடங்காகி {F2} N ஆகும். மின்னோட்டத்தையோ புலத்தையோ திருப்பினால் விசையின் திசை திரும்பும்.",
  "t3.motor":"கேளுங்கள்: மோட்டாரில் கம்பிச்சுருளின் ஒரு பக்கம் மேலே, மறு பக்கம் கீழே தள்ளப்படுகிறது. அதனால் அது ஏன் சுழல்கிறது?",
  "t3.speaker":"கேளுங்கள்: ஒலிபெருக்கிச் சுருளில் மின்னோட்டம் ஒரு வினாடியில் நூற்றுக்கணக்கான முறை திசை மாறுகிறது. கூம்பு என்ன செய்கிறது?",
  "t3.ceiling":"கேளுங்கள்: மின்விசிறி ரெகுலேட்டரை அதிக வேகத்துக்குத் திருப்பினால் மோட்டாரில் என்ன மாறுகிறது?",
  "t3.train":"கேளுங்கள்: மின்சார ரயில் மோட்டாருக்கு ஏன் இவ்வளவு பெரிய மின்னோட்டம் தேவை?",
  "t4.motor":"நேர்மின் மோட்டாரில் திசைமாற்றி ஒவ்வொரு அரைச் சுற்றிலும் மின்னோட்டத்தைத் திருப்புகிறது, அதனால் சுருள் ஒரே திசையில் சுழன்றுகொண்டே இருக்கிறது.",
  "t4.speaker":"மாறும் {F} N விசை கூம்பை முன்னும் பின்னும் தள்ளுகிறது, கூம்பு காற்றைத் தள்ளுகிறது: அதுவே நீங்கள் கேட்கும் ஒலி.",
  "t4.ceiling":"மின்விசிறி மோட்டார்களில் கம்பி பல சுற்றுகள் உள்ளன, அதனால் ஒவ்வொரு கம்பியின் மீதான சிறிய விசைகள் கூடி கனமான இறக்கைகளைச் சுழற்றுகின்றன.",
  "t4.train":"ரயில் மோட்டாரின் ஒவ்வொரு கடத்தியின் மீதும் {F} N விசை செயல்படுகிறது; பல கடத்திகள் சேர்ந்து சக்கரங்களைச் சுழற்றுகின்றன. மேல்நிலை மின்கம்பிகளிலிருந்தும் மூன்றாவது தண்டவாளத்திலிருந்தும் விலகி இருங்கள்.",
  "q1":"பலகையில்: ஒரு கம்பியில் {I} A மின்னோட்டம் பாய்கிறது, அதன் {L} m பகுதி {B} T காந்தப்புலத்தில் செங்குத்தாக உள்ளது. அதன் மீது எவ்வளவு விசை செயல்படுகிறது?",
  "q2":"{I} A மின்னோட்டம் பாயும் கம்பியின் {L} m பகுதி {B} T புலத்துக்குச் செங்குத்தாக உள்ளது. கம்பியின் மீதான விசை என்ன?",
  "q3":"{B} T புலத்தில் {L} m நீளக் கம்பியின் மீது {F} N விசை செயல்படுகிறது. அதில் எவ்வளவு மின்னோட்டம் பாய்கிறது?",
  "q4":"{I} A மின்னோட்டம் பாயும் {L} m நீளக் கம்பியின் மீது காந்தப்புலத்தில் {F} N விசை செயல்படுகிறது. புலம் எவ்வளவு வலிமையானது?",
  "c.out":"பக்கத்திலிருந்து வெளியே","c.B":"புலம் (ஆள்காட்டி விரல்)","c.F":"இயக்கம் (கட்டைவிரல்)","c.I":"மின்னோட்டம் (நடுவிரல்)","c.rule":"பிளெமிங்கின் இடக்கை விதி"
 },
 kn:{
   "sw.in_motor":"ಶಾಲೆಯ ಪ್ರಯೋಗಾಲಯದ ಒಂದು ಸಣ್ಣ ಡಿಸಿ ಮೋಟಾರ್ {b} T (ಟೆಸ್ಲಾ: ಕಾಂತ ಎಷ್ಟು ಪ್ರಬಲ) ಕಾಂತಕ್ಷೇತ್ರದೊಳಗೆ {l} m ತಂತಿ ಹೊಂದಿದೆ.","sw.in_speaker":"ಧ್ವನಿವರ್ಧಕದ ಸುರುಳಿ {b} T (ಟೆಸ್ಲಾ: ಕಾಂತ ಎಷ್ಟು ಪ್ರಬಲ) ಕಾಂತಕ್ಷೇತ್ರದೊಳಗೆ {l} m ತಂತಿ ಹೊಂದಿದೆ.","sw.in_ceiling":"ಸೀಲಿಂಗ್ ಫ್ಯಾನ್‌ನ ಮೋಟಾರ್ {b} T (ಟೆಸ್ಲಾ: ಕಾಂತ ಎಷ್ಟು ಪ್ರಬಲ) ಕಾಂತಕ್ಷೇತ್ರದೊಳಗೆ {l} m ತಂತಿ ಹೊಂದಿದೆ.","sw.in_train":"ವಿದ್ಯುತ್ ರೈಲಿನ ಮೋಟಾರ್ {b} T (ಟೆಸ್ಲಾ: ಕಾಂತ ಎಷ್ಟು ಪ್ರಬಲ) ಕಾಂತಕ್ಷೇತ್ರದೊಳಗೆ {l} m ತಂತಿ ಹೊಂದಿದೆ.","sw.cur":"ತಂತಿಯಲ್ಲಿ {i} A (ಆಂಪಿಯರ್: ಎಷ್ಟು ವಿದ್ಯುತ್ ಹರಿಯುತ್ತದೆ) ಹರಿಯುತ್ತದೆ.","sw.idea":"ಕಾಂತಕ್ಷೇತ್ರದೊಳಗೆ ಪ್ರವಾಹವಿರುವ ತಂತಿಗೆ ಪಕ್ಕಕ್ಕೆ ಒಂದು <b>ತಳ್ಳುವಿಕೆ</b> (ಬಲ) ಸಿಗುತ್ತದೆ. ಹೆಚ್ಚು ಕ್ಷೇತ್ರ, ಹೆಚ್ಚು ಪ್ರವಾಹ ಅಥವಾ ಕ್ಷೇತ್ರದಲ್ಲಿ ಹೆಚ್ಚು ತಂತಿ ಎಂದರೆ ದೊಡ್ಡ ತಳ್ಳುವಿಕೆ. ಈ ತಳ್ಳುವಿಕೆಯೇ ಪ್ರತಿ ವಿದ್ಯುತ್ ಮೋಟಾರ್ ಅನ್ನು ತಿರುಗಿಸುತ್ತದೆ.","sw.calc":"ಕ್ಷೇತ್ರ × ಪ್ರವಾಹ = {b} × {i} = {bi}. ಉದ್ದದಿಂದ ಗುಣಿಸಿದರೆ: {bi} × {l} {e} <b>{f} N</b> (ನ್ಯೂಟನ್: ಎಷ್ಟು ಬಲವಾಗಿ ತಳ್ಳುತ್ತದೆ).","sw.holdG":"ಅದು {w} g (ಗ್ರಾಂ) ಎತ್ತಿ ಹಿಡಿದಂತೆ.","sw.holdKg":"ಅದು {w} kg ಎತ್ತಿ ಹಿಡಿದಂತೆ.","sw.hand":"ಯಾವ ದಿಕ್ಕಿಗೆ? ನಿನ್ನ <b>ಎಡಗೈ</b> ಬಳಸು: ತೋರುಬೆರಳು = ಕ್ಷೇತ್ರ, ಮಧ್ಯದ ಬೆರಳು = ಪ್ರವಾಹ, ಹೆಬ್ಬೆರಳು = ತಳ್ಳುವಿಕೆ.","sw.melt":"{i} A ಪ್ರವಾಹದಲ್ಲಿ ಈ ತೆಳು ತಂತಿ ಕರಗುತ್ತದೆ: ಇದು ಕೇವಲ ಕಲ್ಪನೆ.","sw.mains":"ಫ್ಯಾನ್ ಮನೆಯ ಮುಖ್ಯ ವಿದ್ಯುತ್‌ನಲ್ಲಿ ನಡೆಯುತ್ತದೆ, ಅದು ಪ್ರಾಣ ತೆಗೆಯಬಲ್ಲದು: ಪರವಾನಗಿ ಇರುವ ಎಲೆಕ್ಟ್ರಿಷಿಯನ್ ಮಾತ್ರ ಅದನ್ನು ತೆರೆಯಬೇಕು.","sw.lines":"ರೈಲಿನ ವಿದ್ಯುತ್ ತಂತಿಗಳಲ್ಲಿ ಸಾವಿರಾರು ವೋಲ್ಟ್ ಇರುತ್ತದೆ: ಅವುಗಳ ಹತ್ತಿರ ಎಂದಿಗೂ ಹತ್ತಬೇಡ.","sw.try":"ಮಾಡಿ ನೋಡು: ಪ್ರವಾಹವನ್ನು ಎರಡರಷ್ಟು ಮಾಡಿ, ಗುಲಾಬಿ ತಳ್ಳುವಿಕೆ ಬಾಣ (F) ಎರಡರಷ್ಟು ಉದ್ದವಾಗುವುದನ್ನು ನೋಡು.",
  "name":"ಕಾಂತಕ್ಷೇತ್ರದಲ್ಲಿ ವಿದ್ಯುತ್ ಪ್ರವಾಹದ ಮೇಲಿನ ಬಲ",
  "fsub":"F = ಬಲ (N) · B = ಕಾಂತಕ್ಷೇತ್ರದ ತೀವ್ರತೆ (T) · I = ವಿದ್ಯುತ್ ಪ್ರವಾಹ (A) · L = ಕ್ಷೇತ್ರದಲ್ಲಿರುವ ತಂತಿಯ ಉದ್ದ (m), ತಂತಿ ಕ್ಷೇತ್ರಕ್ಕೆ ಲಂಬವಾಗಿ",
  "idea":"ಕಾಂತಕ್ಷೇತ್ರದಲ್ಲಿ ವಿದ್ಯುತ್ ಪ್ರವಹಿಸುವ ತಂತಿಯ ಮೇಲೆ ಬಲ ವರ್ತಿಸುತ್ತದೆ. ತಂತಿ ಕ್ಷೇತ್ರಕ್ಕೆ ಲಂಬವಾಗಿದ್ದಾಗ ಅದು ಗರಿಷ್ಠ; ಅದರ ದಿಕ್ಕನ್ನು ಫ್ಲೆಮಿಂಗ್‌ನ ಎಡಗೈ ನಿಯಮ ಹೇಳುತ್ತದೆ. ವಿದ್ಯುತ್ ಮೋಟಾರ್‌ಗಳು, ಫ್ಯಾನ್‌ಗಳು, ಧ್ವನಿವರ್ಧಕಗಳು ಈ ಬಲವನ್ನೇ ಬಳಸುತ್ತವೆ.",
  "p.B":"ಕಾಂತಕ್ಷೇತ್ರ B","p.I":"ವಿದ್ಯುತ್ ಪ್ರವಾಹ I","p.L":"ಕ್ಷೇತ್ರದಲ್ಲಿರುವ ತಂತಿಯ ಉದ್ದ L",
  "ex.motor":"🔋 ಶಾಲಾ ಪ್ರಯೋಗಾಲಯದ ನೇರ ವಿದ್ಯುತ್ ಮೋಟಾರ್","ex.speaker":"🔊 ಧ್ವನಿವರ್ಧಕ","ex.ceiling":"🌀 ಸೀಲಿಂಗ್ ಫ್ಯಾನ್ ಮೋಟಾರ್","ex.train":"🚆 ವಿದ್ಯುತ್ ರೈಲಿನ ಮೋಟಾರ್",
  "v.F":"ಬಲ F = B·I·L","v.kg":"ಇದರ ತೂಕಕ್ಕೆ ಸಮ","v.dir":"ಫಲಕದಲ್ಲಿ ದಿಕ್ಕು","v.up":"ಮೇಲಕ್ಕೆ, B ಮತ್ತು I ಎರಡಕ್ಕೂ ಲಂಬವಾಗಿ",
  "t1":"F = B × I × L = {B} T × {I} A × {L} m = {F} N, ಸುಮಾರು {kg} kg ತೂಕದಷ್ಟು.",
  "t2":"ಪ್ರವಾಹವನ್ನು ಎರಡರಷ್ಟು ಮಾಡಿ {I2} A ಮಾಡಿದರೆ ಬಲವೂ ಎರಡರಷ್ಟಾಗಿ {F2} N ಆಗುತ್ತದೆ. ಪ್ರವಾಹ ಅಥವಾ ಕ್ಷೇತ್ರವನ್ನು ತಿರುಗಿಸಿದರೆ ಬಲದ ದಿಕ್ಕು ತಿರುಗುತ್ತದೆ.",
  "t3.motor":"ಕೇಳಿ: ಮೋಟಾರ್‌ನಲ್ಲಿ ಸುರುಳಿಯ ಒಂದು ಬದಿ ಮೇಲಕ್ಕೆ, ಇನ್ನೊಂದು ಬದಿ ಕೆಳಕ್ಕೆ ತಳ್ಳಲ್ಪಡುತ್ತದೆ. ಅದರಿಂದ ಅದು ಏಕೆ ತಿರುಗುತ್ತದೆ?",
  "t3.speaker":"ಕೇಳಿ: ಧ್ವನಿವರ್ಧಕದ ಸುರುಳಿಯಲ್ಲಿ ಪ್ರವಾಹ ಸೆಕೆಂಡಿಗೆ ನೂರಾರು ಬಾರಿ ದಿಕ್ಕು ಬದಲಿಸುತ್ತದೆ. ಶಂಕು ಏನು ಮಾಡುತ್ತದೆ?",
  "t3.ceiling":"ಕೇಳಿ: ಫ್ಯಾನ್ ರೆಗ್ಯುಲೇಟರ್ ಅನ್ನು ಹೆಚ್ಚು ವೇಗಕ್ಕೆ ತಿರುಗಿಸಿದಾಗ ಮೋಟಾರ್‌ನಲ್ಲಿ ಏನು ಬದಲಾಗುತ್ತದೆ?",
  "t3.train":"ಕೇಳಿ: ವಿದ್ಯುತ್ ರೈಲಿನ ಮೋಟಾರ್‌ಗೆ ಇಷ್ಟು ದೊಡ್ಡ ಪ್ರವಾಹ ಏಕೆ ಬೇಕು?",
  "t4.motor":"ನೇರ ವಿದ್ಯುತ್ ಮೋಟಾರ್‌ನಲ್ಲಿ ದಿಕ್ಪರಿವರ್ತಕ ಪ್ರತಿ ಅರ್ಧ ಸುತ್ತಿಗೆ ಪ್ರವಾಹವನ್ನು ತಿರುಗಿಸುತ್ತದೆ, ಹಾಗಾಗಿ ಸುರುಳಿ ಒಂದೇ ದಿಕ್ಕಿನಲ್ಲಿ ತಿರುಗುತ್ತಲೇ ಇರುತ್ತದೆ.",
  "t4.speaker":"ಬದಲಾಗುವ {F} N ಬಲ ಶಂಕುವನ್ನು ಮುಂದೆ-ಹಿಂದೆ ತಳ್ಳುತ್ತದೆ, ಶಂಕು ಗಾಳಿಯನ್ನು ತಳ್ಳುತ್ತದೆ: ಅದೇ ನೀವು ಕೇಳುವ ಶಬ್ದ.",
  "t4.ceiling":"ಫ್ಯಾನ್ ಮೋಟಾರ್‌ಗಳಲ್ಲಿ ತಂತಿಯ ಅನೇಕ ಸುತ್ತುಗಳಿರುತ್ತವೆ, ಹಾಗಾಗಿ ಪ್ರತಿ ತಂತಿಯ ಮೇಲಿನ ಸಣ್ಣ ಬಲಗಳು ಸೇರಿ ಭಾರವಾದ ರೆಕ್ಕೆಗಳನ್ನು ತಿರುಗಿಸುತ್ತವೆ.",
  "t4.train":"ರೈಲಿನ ಮೋಟಾರ್‌ನ ಪ್ರತಿ ವಾಹಕದ ಮೇಲೆ {F} N ಬಲ ವರ್ತಿಸುತ್ತದೆ; ಅನೇಕ ವಾಹಕಗಳು ಸೇರಿ ಚಕ್ರಗಳನ್ನು ತಿರುಗಿಸುತ್ತವೆ. ಮೇಲಿನ ವಿದ್ಯುತ್ ತಂತಿಗಳಿಂದ ಮತ್ತು ಮೂರನೇ ಹಳಿಯಿಂದ ದೂರವಿರಿ.",
  "q1":"ಫಲಕದಲ್ಲಿ: ಒಂದು ತಂತಿಯಲ್ಲಿ {I} A ಪ್ರವಾಹವಿದೆ, ಅದರ {L} m ಭಾಗ {B} T ಕಾಂತಕ್ಷೇತ್ರದಲ್ಲಿ ಲಂಬವಾಗಿದೆ. ಅದರ ಮೇಲೆ ಎಷ್ಟು ಬಲ ವರ್ತಿಸುತ್ತದೆ?",
  "q2":"{I} A ಪ್ರವಾಹವಿರುವ ತಂತಿಯ {L} m ಭಾಗ {B} T ಕ್ಷೇತ್ರಕ್ಕೆ ಲಂಬವಾಗಿದೆ. ತಂತಿಯ ಮೇಲಿನ ಬಲ ಎಷ್ಟು?",
  "q3":"{B} T ಕ್ಷೇತ್ರದಲ್ಲಿ {L} m ಉದ್ದದ ತಂತಿಯ ಮೇಲೆ {F} N ಬಲ ವರ್ತಿಸುತ್ತದೆ. ಅದರಲ್ಲಿ ಎಷ್ಟು ಪ್ರವಾಹ ಹರಿಯುತ್ತಿದೆ?",
  "q4":"{I} A ಪ್ರವಾಹವಿರುವ {L} m ಉದ್ದದ ತಂತಿಯ ಮೇಲೆ ಕಾಂತಕ್ಷೇತ್ರದಲ್ಲಿ {F} N ಬಲ ವರ್ತಿಸುತ್ತದೆ. ಕ್ಷೇತ್ರ ಎಷ್ಟು ಪ್ರಬಲವಾಗಿದೆ?",
  "c.out":"ಪುಟದಿಂದ ಹೊರಕ್ಕೆ","c.B":"ಕ್ಷೇತ್ರ (ತೋರುಬೆರಳು)","c.F":"ಚಲನೆ (ಹೆಬ್ಬೆರಳು)","c.I":"ಪ್ರವಾಹ (ಮಧ್ಯದ ಬೆರಳು)","c.rule":"ಫ್ಲೆಮಿಂಗ್‌ನ ಎಡಗೈ ನಿಯಮ"
 }
},
kw:{
  en:{law:["force on a wire","force on a conductor","force on a current","current-carrying","motor effect","fleming","left-hand rule","left hand rule","in a magnetic field","tesla"],
    ex:{motor:["dc motor","electric motor","toy motor","lab motor"],speaker:["loudspeaker","speaker"],ceiling:["ceiling fan","fan motor","table fan"],train:["electric train","metro train","traction motor","locomotive"]},
    param:{B:["field"],I:["current"],L:["length"]},mb:["force on a wire","force on a conductor","current-carrying","motor effect","fleming","left-hand rule","left hand rule","loudspeaker","traction motor","dc motor"]},
  es:{law:["fuerza sobre un cable","fuerza sobre un conductor","conductor con corriente","efecto motor","regla de la mano izquierda","campo magnético"],
    ex:{motor:["motor de corriente continua","motor eléctrico","motor del laboratorio"],speaker:["altavoz","parlante","bocina"],ceiling:["ventilador de techo","ventilador"],train:["tren eléctrico","metro","motor de tracción","locomotora"]},
    param:{B:["campo"],I:["corriente"],L:["longitud"]},mb:["fuerza sobre un cable","conductor con corriente","efecto motor","mano izquierda","altavoz","motor de tracción"]},
  hi:{law:["धारावाही","चुंबकीय क्षेत्र में","वामहस्त नियम","फ्लेमिंग","मोटर प्रभाव","तार पर बल"],
    ex:{motor:["दिष्ट धारा मोटर","डीसी मोटर","खिलौना मोटर"],speaker:["लाउडस्पीकर","स्पीकर"],ceiling:["छत का पंखा","छत के पंखे","पंखे की मोटर"],train:["इलेक्ट्रिक ट्रेन","बिजली की ट्रेन","मेट्रो","रेल इंजन"]},
    param:{B:["चुंबकीय क्षेत्र"],I:["धारा"],L:["लंबाई"]},mb:["धारावाही","वामहस्त","फ्लेमिंग","चुंबकीय क्षेत्र","लाउडस्पीकर","टेस्ला"]},
  te:{law:["అయస్కాంత క్షేత్రంలో","ఎడమచేతి నియమ","ఫ్లెమింగ","తీగపై బలం","విద్యుత్ ప్రవహిస్తున్న"],
    ex:{motor:["ఏకముఖ మోటార","డీసీ మోటార","ప్రయోగశాల మోటార"],speaker:["లౌడ్‌స్పీకర","స్పీకర"],ceiling:["సీలింగ్ ఫ్యాన","ఫ్యాన్ మోటార"],train:["విద్యుత్ రైలు","ఎలక్ట్రిక్ రైలు","మెట్రో"]},
    param:{B:["అయస్కాంత క్షేత్రం"],I:["ప్రవాహం"],L:["పొడవు"]},mb:["అయస్కాంత క్షేత్ర","ఎడమచేతి","ఫ్లెమింగ","లౌడ్‌స్పీకర","టెస్లా"]},
  ta:{law:["காந்தப்புலத்தில்","இடக்கை விதி","பிளெமிங","கடத்தியின் மீது விசை","மின்னோட்டம் பாயும்"],
    ex:{motor:["நேர்மின் மோட்டார","ஆய்வக மோட்டார"],speaker:["ஒலிபெருக்கி","ஸ்பீக்கர"],ceiling:["கூரை மின்விசிறி","மின்விசிறி மோட்டார","சீலிங் ஃபேன"],train:["மின்சார ரயில","மெட்ரோ ரயில","ரயில் மோட்டார"]},
    param:{B:["காந்தப்புலம்"],I:["மின்னோட்டம்"],L:["நீளம்"]},mb:["காந்தப்புல","இடக்கை","பிளெமிங","ஒலிபெருக்கி","டெஸ்லா"]},
  kn:{law:["ಕಾಂತಕ್ಷೇತ್ರದಲ್ಲಿ","ಎಡಗೈ ನಿಯಮ","ಫ್ಲೆಮಿಂಗ","ತಂತಿಯ ಮೇಲಿನ ಬಲ","ವಿದ್ಯುತ್ ಪ್ರವಹಿಸುವ"],
    ex:{motor:["ನೇರ ವಿದ್ಯುತ್ ಮೋಟಾರ","ಪ್ರಯೋಗಾಲಯದ ಮೋಟಾರ"],speaker:["ಧ್ವನಿವರ್ಧಕ","ಲೌಡ್‌ಸ್ಪೀಕರ","ಸ್ಪೀಕರ"],ceiling:["ಸೀಲಿಂಗ್ ಫ್ಯಾನ","ಫ್ಯಾನ್ ಮೋಟಾರ"],train:["ವಿದ್ಯುತ್ ರೈಲ","ಎಲೆಕ್ಟ್ರಿಕ್ ರೈಲ","ಮೆಟ್ರೋ"]},
    param:{B:["ಕಾಂತಕ್ಷೇತ್ರ"],I:["ಪ್ರವಾಹ"],L:["ಉದ್ದ"]},mb:["ಕಾಂತಕ್ಷೇತ್ರ","ಎಡಗೈ","ಫ್ಲೆಮಿಂಗ","ಧ್ವನಿವರ್ಧಕ","ಟೆಸ್ಲಾ"]}
}
});
})(window.TB);
