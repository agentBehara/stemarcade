// Newton's Second Law — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='newton', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
// prompt numbers → sliders: masses, forces, a surface word sets μ (planets are handled by the shared code because g has kind 'g')
const SURF=[['ice',0.02],['carpet',0.4],['wood',0.3],['concrete',0.6],['road',0.02],['grass',0.35],['frictionless',0],['nofriction',0],['smooth',0.05]];
const SURF_EN={nofriction:'no friction'};
TB.topic({
id:ID, subj:'phy', ord:1, short:"F = ma",
hint:["force","mass"],   // unit kinds in a prompt that point here (shared number parser: mass, force, speed, angle, volt, ohm, amp, pressure, volume, length)
formula:'a = (F − μmg) ÷ m',
params:{ m:{l:'p.m',u:'kg',min:1,max:2000,step:1,kind:'mass'}, F:{l:'p.F',u:'N',min:0,max:8000,step:5,kind:'force'}, mu:{l:'p.mu',u:'',min:0,max:0.8,step:0.01}, g:{l:'p.g',u:'m/s²',min:1,max:25,step:0.01,kind:'g'} },
examples:[
  {id:'trolley',set:{m:30,F:60,mu:0.05,g:9.8},ground:'#5d6b7a',obj:'trolley'},
  {id:'skater',set:{m:60,F:120,mu:0.02,g:9.8},ground:'#bfe6f5',obj:'skater'},
  {id:'car',set:{m:1200,F:4200,mu:0.02,g:9.8},ground:'#3b3f48',obj:'car'},
  {id:'crate',set:{m:40,F:220,mu:0.4,g:9.8},ground:'#8a5a44',obj:'crate'}
],
calc(p){ const fr=p.mu*p.m*p.g, net=Math.max(0,p.F-fr), a=net/p.m; return {fr,net,a,v3:a*3,x3:0.5*a*9}; },
vals(p,r){ return [[tx('v.m'),fmt(p.m)+' kg'],[tx('v.F'),fmt(p.F)+' N'],[tx('v.fr'),fmt(r.fr)+' N'],[tx('v.net'),fmt(r.net)+' N'],[tx('v.a'),fmt(r.a)+' m/s²'],[tx('v.v3'),fmt(r.v3)+' m/s'],[tx('v.x3'),fmt(r.x3)+' m']]; },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const m=fmt(p.m), F=fmt(p.F), fr=fmt(r.fr), out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const v={m,F,fr,mu:fmt(p.mu),g:fmt(p.g),net:fmt(r.net),a:fmt(r.a),v3:fmt(r.v3),x3:fmt(r.x3)};
  if(['trolley','skater','car','crate'].includes(ex.id)) out.push(S(ex.id,v));
  out.push(S('idea'));
  out.push(S(p.mu===0?'fric0':'fric',v));
  if(r.net>0){ out.push(S('net',v)); out.push(S('after3',v)); }
  else out.push(S('still',v));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return [tx('t1',{mu:fmt(p.mu),m:fmt(p.m),g:fmt(p.g),fr:fmt(r.fr)}),
    r.net>0?tx('t2',{F:fmt(p.F),fr:fmt(r.fr),net:fmt(r.net),m:fmt(p.m),a:fmt(r.a)}):tx('t2b',{F:fmt(p.F),fr:fmt(r.fr)}),
    tx('t3'), tx('t4.'+ex.id), tx('t5',{net:fmt(r.net),w:tx(r.net>0?'w1':'w0')}), tx('t6',{F:fmt(p.F)})]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const gy=H-120;
  c.fillStyle=ex.ground; c.fillRect(0,gy,W,H-gy);
  c.fillStyle=THEME.grid; for(let i=0;i<W;i+=40){ c.fillRect(i,gy,2,H-gy); }
  const T4=4, tt=Math.min(t%(T4+1.5),T4), xmax=0.5*r.a*T4*T4, sc=xmax>0?Math.min(60,620/xmax):60, x0=140, x=x0+0.5*r.a*tt*tt*sc;
  // metre ticks
  c.fillStyle=THEME.ink; c.font='700 13px '+CF; c.textAlign='center';
  const stepM=[0.5,1,2,5,10,20,50,100].find(s=>s*sc>=70)||100;
  for(let m=0;x0+m*sc<W-36;m+=stepM){ c.fillRect(x0+m*sc,gy+4,2,10); c.fillText(fmt(m)+' m',x0+m*sc,gy+28); }
  // trail
  c.fillStyle=THEME.vel; for(let k=0.5;k<tt;k+=0.5){ c.globalAlpha=0.35; c.beginPath(); c.arc(x0+0.5*r.a*k*k*sc,gy-8,5,0,7); c.fill(); } c.globalAlpha=1;
  // object
  const o=ex.obj; c.save();
  if(o==='trolley'){ c.strokeStyle='#cfd6e6'; c.lineWidth=4; c.strokeRect(x-40,gy-70,80,45); for(let i=1;i<4;i++){ c.beginPath(); c.moveTo(x-40+i*20,gy-70); c.lineTo(x-40+i*20,gy-25); c.stroke(); } c.beginPath(); c.moveTo(x-40,gy-70); c.lineTo(x-58,gy-88); c.stroke(); c.fillStyle='#222'; c.beginPath(); c.arc(x-28,gy-8,8,0,7); c.arc(x+28,gy-8,8,0,7); c.fill(); person(c,x-75,gy,1,THEME.ink,'push'); }
  else if(o==='skater'){ person(c,x,gy-4,1.2,'#ff7ab8'); c.strokeStyle='#ddd'; c.lineWidth=3; c.beginPath(); c.moveTo(x-24,gy-2); c.lineTo(x+24,gy-2); c.stroke(); }
  else if(o==='car'){ c.fillStyle='#e8573f'; rr(c,x-70,gy-55,140,36,10); c.fill(); rr(c,x-40,gy-82,78,32,10); c.fill(); c.fillStyle='#9fd8ff'; rr(c,x-32,gy-76,30,22,5); c.fill(); rr(c,x+4,gy-76,28,22,5); c.fill(); c.fillStyle='#111'; c.beginPath(); c.arc(x-40,gy-16,15,0,7); c.arc(x+42,gy-16,15,0,7); c.fill(); }
  else { c.fillStyle='#c98b4a'; c.fillRect(x-38,gy-70,76,70); c.strokeStyle='#7b4f22'; c.lineWidth=4; c.strokeRect(x-38,gy-70,76,70); c.beginPath(); c.moveTo(x-38,gy-70); c.lineTo(x+38,gy); c.moveTo(x+38,gy-70); c.lineTo(x-38,gy); c.stroke(); person(c,x-72,gy,1,THEME.ink,'push'); }
  c.restore();
  const big=Math.max(p.F,r.fr,1), fl=v=>16+150*v/big, cy=gy-118;
  arrow(c,x+10,cy,x+10+fl(p.F),cy,THEME.force,tx('c.push',{F:fmt(p.F)}));
  if(r.fr>0){ const fy=gy-6, fx=x-(o==='car'?72:42); arrow(c,fx,fy,fx-fl(Math.min(r.fr,p.F||r.fr)),fy,THEME.fric,null,4); label(c,tx('c.fric',{f:fmt(Math.min(r.fr,Math.max(p.F,0)))}),fx-fl(Math.min(r.fr,p.F||r.fr))/2,gy+52,THEME.fric,15); }
  readout(c,[`t = ${fmt(tt,1)} s`,`v = ${fmt(r.a*tt)} m/s`,`x = ${fmt(0.5*r.a*tt*tt)} m`,`a = ${fmt(r.a)} m/s²`],W-215,18);
  if(r.net<=0) label(c,tx('c.still'),W/2,60,THEME.fric,20);
  if(p.g<9) label(c,p.g<2?tx('c.moon'):tx('c.lowg',{g:fmt(p.g)}),20,40,THEME.gold,17,'left');
},
problems(p,r){
  const cur={from:true,q:tx('q1',{m:fmt(p.m),F:fmt(p.F),mu:fmt(p.mu),g:fmt(p.g)}),
    steps:[tx('s.fric',{mu:fmt(p.mu),m:fmt(p.m),g:fmt(p.g),fr:fmt(r.fr)}),tx('s.net',{F:fmt(p.F),fr:fmt(r.fr),net:fmt(r.net)}),tx('s.a',{net:fmt(r.net),m:fmt(p.m)})],ans:`a = ${fmt(r.a)} m/s²`};
  const m2=rint(2,50), a2=rint(1,6); const q2={q:tx('q2',{m:m2,a:a2}),steps:['F = m × a',`F = ${m2} × ${a2}`],ans:`F = ${m2*a2} N`};
  const m3=pick([800,1000,1200,1500]), F3=pick([2400,3000,3600,4500]), t3=rint(4,10), a3=F3/m3;
  const q3={q:tx('q3',{m:m3,F:F3,t:t3}),steps:[`a = F ÷ m = ${F3} ÷ ${m3} = ${fmt(a3)} m/s²`,`v = u + at = 0 + ${fmt(a3)} × ${t3}`],ans:`v = ${fmt(a3*t3)} m/s (${fmt(a3*t3*3.6)} km/h)`};
  const m4=rint(20,60,5), mu4=pick([0.1,0.2,0.3]), F4=rint(150,300,10), fr4=mu4*m4*9.8;
  const q4={q:tx('q4',{m:m4,mu:mu4,F:F4}),steps:[tx('s4a',{mu:mu4,m:m4,fr:fmt(fr4)}),tx('s.net',{F:F4,fr:fmt(fr4),net:fmt(F4-fr4)}),`a = ${fmt(F4-fr4)} ÷ ${m4}`],ans:F4>fr4?`a = ${fmt((F4-fr4)/m4)} m/s²`:tx('nomove')};
  const mA=pick([40,50,60,80]), mB=pick([20,25,40,50]), F5=pick([40,100,200]);
  const q5={q:tx('q5',{m1:mA,m2:mB,F:F5}),steps:[tx('s5a',{F:F5}),`a_A = ${F5} ÷ ${mA} = ${fmt(F5/mA)} m/s² ;  a_B = ${F5} ÷ ${mB} = ${fmt(F5/mB)} m/s²`],ans:`a_A = ${fmt(F5/mA)} m/s² · a_B = ${fmt(F5/mB)} m/s²`};
  const m6=rint(10,50,5), v6=pick([0.5,1,2]), F6=rint(40,200,10);
  const q6={q:tx('q6',{m:m6,v:v6,F:F6}),steps:[tx('s6a'),`f = F = ${F6} N`],ans:`f = ${F6} N`};
  return [cur,q2,q3,q4,q5,q6];
},
parse(q,nums,setP,x){ const ms=x.byKind('mass'), fs=x.byKind('force'); if(ms[0]) setP('m',ms[0].v*ms[0].f); if(fs[0]) setP('F',fs[0].v*fs[0].f);
  const surf=SURF.find(([w])=>q.includes(SURF_EN[w]||w)||x.has(q,x.KW.surf[w]||[])); if(surf) setP('mu',surf[1],tx('und.surface',{s:tx('surf.'+surf[0]),mu:surf[1]})); },
// prompts that must route here: [language, prompt, example id, expected slider values] (run in order by teachtopic.js)
tests:[
  ["en","a 60 kg skater pushed with 120 N on ice","skater",{"m":60,"F":120,"mu":0.02}],
  ["en","now double the mass","skater",{"m":120}],
  ["en","a 30 kg shopping trolley pushed with 60 N","trolley",{"m":30,"F":60,"mu":0.05}],
  ["en","a 1200 kg car with 4200 N of engine force on the road","car",{"m":1200,"F":4200}],
  ["en","a 40 kg crate on carpet pushed with 220 N","crate",{"m":40,"F":220,"mu":0.4}],
  ["es","un patinador de 60 kg empujado con 120 N sobre hielo","skater",{"m":60,"F":120,"mu":0.02}],
  ["es","ahora duplica la masa","skater",{"m":120}],
  ["hi","बर्फ पर 60 kg के स्केटर को 120 N बल से धकेला गया","skater",{"m":60,"F":120,"mu":0.02}],
  ["hi","अब द्रव्यमान दोगुना करो","skater",{"m":120}],
  ["te","మంచు మీద 60 kg స్కేటర్‌ను 120 N బలంతో తోశారు","skater",{"m":60,"F":120,"mu":0.02}],
  ["te","ద్రవ్యరాశిని రెట్టింపు చేయండి","skater",{"m":120}],
  ["te","60 కిలోల పెట్టెను తివాచీపై 220 న్యూటన్ బలంతో తోశారు","crate",{"m":60,"F":220,"mu":0.4}],
  ["ta","பனிக்கட்டி மீது 60 kg ஸ்கேட்டரை 120 N விசையுடன் தள்ளினார்","skater",{"m":60,"F":120,"mu":0.02}],
  ["ta","இப்போது நிறையை இரு மடங்காக்கு","skater",{"m":120}],
  ["kn","ಮಂಜುಗಡ್ಡೆಯ ಮೇಲೆ 60 kg ಸ್ಕೇಟರ್‌ನನ್ನು 120 N ಬಲದಿಂದ ತಳ್ಳಲಾಯಿತು","skater",{"m":60,"F":120,"mu":0.02}],
  ["kn","ಈಗ ದ್ರವ್ಯರಾಶಿಯನ್ನು ಎರಡರಷ್ಟು ಮಾಡಿ","skater",{"m":120}]
],
// every string, by language; keys are written without the "newton." prefix
i18n:{
 en:{
  "sw.trolley":"You push a {m} kg shopping trolley with {F} N (newtons: how hard you push).","sw.skater":"A {m} kg ice skater is pushed with {F} N (newtons: how hard the push is).","sw.car":"A {m} kg car pulls away. Its wheels push it forward with {F} N (newtons: how hard the push is).","sw.crate":"You push a {m} kg crate across a carpet with {F} N (newtons: how hard you push).","sw.idea":"<b>Friction</b> pushes back. What is left over, the <b>net force</b>, speeds it up: speed-up = net force ÷ mass.","sw.fric":"Friction = grip number (how rough the surface is) × mass × gravity = {mu} × {m} × {g} = <b>{fr} N</b>.","sw.fric0":"Friction = grip number (how rough the surface is) × mass × gravity = {mu} × {m} × {g} = <b>{fr} N</b>. With a grip number of 0 there is no friction at all.","sw.net":"Net force: {F} − {fr} = {net} N. Speed-up: {net} ÷ {m} = <b>{a} m/s²</b>, so it gains {a} m/s (metres per second) every second.","sw.after3":"After 3 seconds it is going {v3} m/s and has moved {x3} m.","sw.still":"The push ({F} N) is not more than friction ({fr} N), so friction simply matches the push. There is no net force: it <b>stays still</b>.","sw.try":"Try it: raise the mass slider and watch the speed-up \"a =\" in the corner get smaller.",
  "t5":"First law (inertia): with zero net force a body stays at rest or keeps moving at constant velocity. Here the net force is {net} N, so the velocity {w}.",
  "w0":"does not change",
  "w1":"changes every second",
  "t6":"Third law: the {F} N push on the object comes with an equal and opposite {F} N push of the object on the pusher. The pair acts on two different bodies, so the forces never cancel each other.",
  "q5":"Two skaters stand on ice: A ({m1} kg) pushes B ({m2} kg) with {F} N. Find the acceleration of each.",
  "s5a":"Third law: B pushes A back with {F} N in the opposite direction",
  "q6":"A {m} kg box slides across the floor at a steady {v} m/s while it is pushed with {F} N. How big is the friction force?",
  "s6a":"Steady velocity → a = 0 → net force = 0 (first law)",
  "name":"Newton's Second Law",
  "fsub":"net force = push − friction;  F<sub>net</sub> = m·a",
  "idea":"The bigger the net force, the bigger the acceleration; the bigger the mass, the smaller it is.",
  "p.m":"mass","p.F":"push force","p.mu":"friction coefficient μ",
  "ex.trolley":"🛒 Shopping trolley","ex.skater":"⛸️ Ice skater","ex.car":"🚗 Car pulling away","ex.crate":"📦 Crate on carpet",
  "v.m":"mass m","v.F":"push F","v.fr":"friction μmg","v.net":"net force","v.a":"acceleration a","v.v3":"speed after 3 s","v.x3":"distance in 3 s",
  "t1":"Friction pushes back with μmg = {mu} × {m} × {g} = {fr} N.",
  "t2":"Net force = {F} − {fr} = {net} N, so a = {net} ÷ {m} = {a} m/s².",
  "t2b":"The push ({F} N) is not more than friction ({fr} N), so it does not start moving.",
  "t3":"Ask the class: what happens to a if we double the mass? (It halves, if the net force stays the same.)",
  "t4.skater":"Ice has very low friction, so almost all of the push goes into acceleration.","t4.crate":"Carpet has high friction: much of the push is used up just overcoming it.",
  "t4.car":"A car is heavy: it needs thousands of newtons for a modest acceleration.","t4.trolley":"A light trolley speeds up quickly even with a small push.",
  "c.push":"push {F} N","c.fric":"friction {f} N","c.still":"Push ≤ friction: it stays still",
  "q1":"On the board: a {m} kg object is pushed with {F} N, friction coefficient {mu}. Find its acceleration (g = {g} m/s²).",
  "s.a":"a = F<sub>net</sub> ÷ m = {net} ÷ {m}","s.fric":"Friction = μmg = {mu} × {m} × {g} = {fr} N","s.net":"Net force = {F} − {fr} = {net} N",
  "q2":"What net force gives a {m} kg bowling ball an acceleration of {a} m/s²?",
  "q3":"A {m} kg car has a net forward force of {F} N. Starting from rest, how fast is it going after {t} s?",
  "q4":"A {m} kg box on a floor with μ = {mu} is pushed with {F} N. What is its acceleration? (g = 9.8 m/s²)",
  "s4a":"Friction = {mu} × {m} × 9.8 = {fr} N",
  "nomove":"It does not move",
  "surf.ice":"ice","surf.carpet":"carpet","surf.wood":"wood","surf.concrete":"concrete","surf.road":"road","surf.grass":"grass","surf.frictionless":"frictionless",
  "surf.nofriction":"no friction","surf.smooth":"smooth",
  "und.surface":"surface: {s} (μ = {mu})"
 },
 es:{
  "sw.trolley":"Empujas un carrito de compras de {m} kg con {F} N (newtons: cuánta fuerza haces).","sw.skater":"Un patinador sobre hielo de {m} kg recibe un empujón de {F} N (newtons: cuánta fuerza tiene el empujón).","sw.car":"Un auto de {m} kg arranca. Sus ruedas lo empujan hacia delante con {F} N (newtons: cuánta fuerza tiene el empuje).","sw.crate":"Empujas una caja de {m} kg sobre una alfombra con {F} N (newtons: cuánta fuerza haces).","sw.idea":"La <b>fricción</b> empuja hacia atrás. Lo que sobra, la <b>fuerza neta</b>, lo acelera: aceleración = fuerza neta ÷ masa.","sw.fric":"Fricción = número de agarre (qué tan áspera es la superficie) × masa × gravedad = {mu} × {m} × {g} = <b>{fr} N</b>.","sw.fric0":"Fricción = número de agarre (qué tan áspera es la superficie) × masa × gravedad = {mu} × {m} × {g} = <b>{fr} N</b>. Con un número de agarre de 0 no hay nada de fricción.","sw.net":"Fuerza neta: {F} − {fr} = {net} N. Aceleración: {net} ÷ {m} = <b>{a} m/s²</b>, así que gana {a} m/s (metros por segundo) cada segundo.","sw.after3":"Después de 3 segundos va a {v3} m/s y ha avanzado {x3} m.","sw.still":"El empuje ({F} N) no es mayor que la fricción ({fr} N), así que la fricción simplemente iguala el empuje. No hay fuerza neta: <b>se queda quieto</b>.","sw.try":"Pruébalo: sube el control de la masa y mira cómo la aceleración \"a =\" de la esquina se hace más pequeña.",
  "t5":"Primera ley (inercia): con fuerza neta cero un cuerpo sigue en reposo o se mueve con velocidad constante. Aquí la fuerza neta es {net} N, así que la velocidad {w}.",
  "w0":"no cambia",
  "w1":"cambia cada segundo",
  "t6":"Tercera ley: el empuje de {F} N sobre el objeto va con un empuje igual y opuesto de {F} N del objeto sobre quien empuja. El par actúa sobre dos cuerpos distintos, así que nunca se anulan.",
  "q5":"Dos patinadores sobre hielo: A ({m1} kg) empuja a B ({m2} kg) con {F} N. Halla la aceleración de cada uno.",
  "s5a":"Tercera ley: B empuja a A con {F} N en sentido contrario",
  "q6":"Una caja de {m} kg se desliza por el piso a {v} m/s constantes mientras se empuja con {F} N. ¿Cuánto vale la fricción?",
  "s6a":"Velocidad constante → a = 0 → fuerza neta = 0 (primera ley)",
  "name":"Segunda ley de Newton",
  "fsub":"fuerza neta = empuje − fricción;  F<sub>neta</sub> = m·a",
  "idea":"Cuanto mayor es la fuerza neta, mayor es la aceleración; cuanto mayor es la masa, menor es.",
  "p.m":"masa","p.F":"fuerza de empuje","p.mu":"coeficiente de fricción μ",
  "ex.trolley":"🛒 Carrito de compras","ex.skater":"⛸️ Patinador sobre hielo","ex.car":"🚗 Auto arrancando","ex.crate":"📦 Caja sobre alfombra",
  "v.m":"masa m","v.F":"empuje F","v.fr":"fricción μmg","v.net":"fuerza neta","v.a":"aceleración a","v.v3":"rapidez a los 3 s","v.x3":"distancia en 3 s",
  "t1":"La fricción empuja hacia atrás con μmg = {mu} × {m} × {g} = {fr} N.",
  "t2":"Fuerza neta = {F} − {fr} = {net} N, así que a = {net} ÷ {m} = {a} m/s².",
  "t2b":"El empuje ({F} N) no supera a la fricción ({fr} N), así que no empieza a moverse.",
  "t3":"Pregunta a la clase: ¿qué le pasa a a si duplicamos la masa? (Se reduce a la mitad, si la fuerza neta no cambia.)",
  "t4.skater":"El hielo tiene muy poca fricción, así que casi todo el empuje se convierte en aceleración.","t4.crate":"La alfombra tiene mucha fricción: gran parte del empuje se gasta solo en vencerla.",
  "t4.car":"Un auto es pesado: necesita miles de newtons para una aceleración modesta.","t4.trolley":"Un carrito ligero acelera rápido incluso con un empuje pequeño.",
  "c.push":"empuje {F} N","c.fric":"fricción {f} N","c.still":"Empuje ≤ fricción: no se mueve",
  "q1":"En la pizarra: un objeto de {m} kg se empuja con {F} N, con coeficiente de fricción {mu}. Halla su aceleración (g = {g} m/s²).",
  "s.a":"a = F<sub>neta</sub> ÷ m = {net} ÷ {m}","s.fric":"Fricción = μmg = {mu} × {m} × {g} = {fr} N","s.net":"Fuerza neta = {F} − {fr} = {net} N",
  "q2":"¿Qué fuerza neta le da a una bola de boliche de {m} kg una aceleración de {a} m/s²?",
  "q3":"Un auto de {m} kg tiene una fuerza neta hacia adelante de {F} N. Si parte del reposo, ¿qué rapidez tiene después de {t} s?",
  "q4":"Una caja de {m} kg sobre un piso con μ = {mu} se empuja con {F} N. ¿Cuál es su aceleración? (g = 9.8 m/s²)",
  "s4a":"Fricción = {mu} × {m} × 9.8 = {fr} N",
  "nomove":"No se mueve",
  "surf.ice":"hielo","surf.carpet":"alfombra","surf.wood":"madera","surf.concrete":"concreto","surf.road":"carretera","surf.grass":"pasto","surf.frictionless":"sin fricción",
  "surf.nofriction":"sin fricción","surf.smooth":"superficie lisa",
  "und.surface":"superficie: {s} (μ = {mu})"
 },
 hi:{
  "sw.trolley":"आप {m} kg की शॉपिंग ट्रॉली को {F} N (न्यूटन: आप कितनी ज़ोर से धकेलते हैं) से धकेलते हैं।","sw.skater":"{m} kg के बर्फ पर स्केटर को {F} N (न्यूटन: धक्का कितना ज़ोरदार है) से धकेला जाता है।","sw.car":"{m} kg की कार चल पड़ती है। उसके पहिए उसे {F} N (न्यूटन: धक्का कितना ज़ोरदार है) से आगे धकेलते हैं।","sw.crate":"आप {m} kg के बक्से को कालीन पर {F} N (न्यूटन: आप कितनी ज़ोर से धकेलते हैं) से धकेलते हैं।","sw.idea":"<b>घर्षण</b> पीछे की ओर धकेलता है। जो बचता है, यानी <b>परिणामी बल</b>, वही उसे तेज़ करता है: त्वरण = परिणामी बल ÷ द्रव्यमान।","sw.fric":"घर्षण = पकड़ संख्या (सतह कितनी खुरदरी है) × द्रव्यमान × गुरुत्व = {mu} × {m} × {g} = <b>{fr} N</b>।","sw.fric0":"घर्षण = पकड़ संख्या (सतह कितनी खुरदरी है) × द्रव्यमान × गुरुत्व = {mu} × {m} × {g} = <b>{fr} N</b>। पकड़ संख्या 0 हो तो घर्षण बिल्कुल नहीं होता।","sw.net":"परिणामी बल: {F} − {fr} = {net} N। त्वरण: {net} ÷ {m} = <b>{a} m/s²</b>, यानी हर सेकंड इसकी चाल {a} m/s (मीटर प्रति सेकंड) बढ़ती है।","sw.after3":"3 सेकंड बाद इसकी चाल {v3} m/s है और यह {x3} m चल चुका है।","sw.still":"धक्का ({F} N) घर्षण ({fr} N) से ज़्यादा नहीं है, इसलिए घर्षण बस धक्के के बराबर हो जाता है। कोई परिणामी बल नहीं: यह <b>अपनी जगह रुका रहता है</b>।","sw.try":"करके देखिए: द्रव्यमान का स्लाइडर बढ़ाइए और कोने में त्वरण \"a =\" को छोटा होते देखिए।",
  "t5":"पहला नियम (जड़त्व): परिणामी बल शून्य हो तो वस्तु विराम में रहती है या नियत वेग से चलती रहती है। यहाँ परिणामी बल {net} N है, इसलिए वेग {w}।",
  "w0":"नहीं बदलता",
  "w1":"हर सेकंड बदलता है",
  "t6":"तीसरा नियम: वस्तु पर {F} N के धक्के के साथ वस्तु भी धकेलने वाले पर बराबर और विपरीत {F} N बल लगाती है। यह जोड़ा दो अलग वस्तुओं पर लगता है, इसलिए ये बल एक-दूसरे को कभी निरस्त नहीं करते।",
  "q5":"बर्फ पर दो स्केटर: A ({m1} kg) B ({m2} kg) को {F} N से धकेलता है। दोनों का त्वरण ज्ञात कीजिए।",
  "s5a":"तीसरा नियम: B, A को विपरीत दिशा में {F} N से धकेलता है",
  "q6":"{m} kg का बक्सा {F} N से धकेले जाने पर फ़र्श पर नियत {v} m/s से फिसलता है। घर्षण बल कितना है?",
  "s6a":"नियत वेग → a = 0 → परिणामी बल = 0 (पहला नियम)",
  "name":"न्यूटन का गति का दूसरा नियम",
  "fsub":"परिणामी बल = धक्का − घर्षण;  परिणामी बल = m·a",
  "idea":"परिणामी बल जितना बड़ा, त्वरण उतना अधिक; द्रव्यमान जितना बड़ा, त्वरण उतना कम।",
  "p.m":"द्रव्यमान","p.F":"धक्का बल","p.mu":"घर्षण गुणांक μ",
  "ex.trolley":"🛒 शॉपिंग ट्रॉली","ex.skater":"⛸️ बर्फ पर स्केटर","ex.car":"🚗 चल पड़ती कार","ex.crate":"📦 कालीन पर बक्सा",
  "v.m":"द्रव्यमान m","v.F":"धक्का F","v.fr":"घर्षण μmg","v.net":"परिणामी बल","v.a":"त्वरण a","v.v3":"3 s बाद चाल","v.x3":"3 s में दूरी",
  "t1":"घर्षण μmg = {mu} × {m} × {g} = {fr} N बल से पीछे की ओर धकेलता है।",
  "t2":"परिणामी बल = {F} − {fr} = {net} N, इसलिए a = {net} ÷ {m} = {a} m/s²।",
  "t2b":"धक्का ({F} N) घर्षण ({fr} N) से अधिक नहीं है, इसलिए वस्तु चलना शुरू नहीं करती।",
  "t3":"कक्षा से पूछिए: द्रव्यमान दोगुना करने पर a का क्या होगा? (यदि परिणामी बल वही रहे, तो यह आधा हो जाएगा।)",
  "t4.skater":"बर्फ पर घर्षण बहुत कम होता है, इसलिए लगभग पूरा धक्का त्वरण में बदल जाता है।","t4.crate":"कालीन पर घर्षण अधिक होता है: धक्के का बड़ा भाग केवल घर्षण को पार करने में लग जाता है।",
  "t4.car":"कार भारी होती है: थोड़े से त्वरण के लिए भी हज़ारों न्यूटन बल चाहिए।","t4.trolley":"हल्की ट्रॉली छोटे धक्के से भी जल्दी तेज़ हो जाती है।",
  "c.push":"धक्का {F} N","c.fric":"घर्षण {f} N","c.still":"धक्का ≤ घर्षण: वस्तु स्थिर रहती है",
  "q1":"बोर्ड पर: {m} kg की एक वस्तु को {F} N से धकेला जाता है, घर्षण गुणांक {mu} है। इसका त्वरण ज्ञात कीजिए (g = {g} m/s²)।",
  "s.a":"a = परिणामी बल ÷ m = {net} ÷ {m}","s.fric":"घर्षण = μmg = {mu} × {m} × {g} = {fr} N","s.net":"परिणामी बल = {F} − {fr} = {net} N",
  "q2":"{m} kg की बॉलिंग गेंद को {a} m/s² का त्वरण देने के लिए कितना परिणामी बल चाहिए?",
  "q3":"{m} kg की एक कार पर आगे की ओर {F} N का परिणामी बल लगता है। विराम से चलकर {t} s बाद उसकी चाल कितनी होगी?",
  "q4":"μ = {mu} वाले फ़र्श पर रखे {m} kg के बक्से को {F} N से धकेला जाता है। इसका त्वरण क्या है? (g = 9.8 m/s²)",
  "s4a":"घर्षण = {mu} × {m} × 9.8 = {fr} N",
  "nomove":"यह नहीं हिलता",
  "surf.ice":"बर्फ","surf.carpet":"कालीन","surf.wood":"लकड़ी","surf.concrete":"कंक्रीट","surf.road":"सड़क","surf.grass":"घास","surf.frictionless":"घर्षणरहित",
  "surf.nofriction":"बिना घर्षण","surf.smooth":"चिकनी सतह",
  "und.surface":"सतह: {s} (μ = {mu})"
 },
 te:{
  "sw.trolley":"మీరు {m} kg షాపింగ్ ట్రాలీని {F} N (న్యూటన్లు: మీరు ఎంత గట్టిగా నెడతారు) తో నెడతారు.","sw.skater":"{m} kg మంచుపై స్కేటర్‌ను {F} N (న్యూటన్లు: తోపుడు ఎంత గట్టిది) తో నెడతారు.","sw.car":"{m} kg కారు బయలుదేరుతుంది. దాని చక్రాలు దాన్ని {F} N (న్యూటన్లు: తోపుడు ఎంత గట్టిది) తో ముందుకు నెడతాయి.","sw.crate":"మీరు {m} kg పెట్టెను తివాచీపై {F} N (న్యూటన్లు: మీరు ఎంత గట్టిగా నెడతారు) తో నెడతారు.","sw.idea":"<b>ఘర్షణ</b> వెనక్కి నెడుతుంది. మిగిలినది, అంటే <b>నికర బలం</b>, దాన్ని వేగవంతం చేస్తుంది: త్వరణం = నికర బలం ÷ ద్రవ్యరాశి.","sw.fric":"ఘర్షణ = పట్టు సంఖ్య (ఉపరితలం ఎంత గరుకుగా ఉంది) × ద్రవ్యరాశి × గురుత్వం = {mu} × {m} × {g} = <b>{fr} N</b>.","sw.fric0":"ఘర్షణ = పట్టు సంఖ్య (ఉపరితలం ఎంత గరుకుగా ఉంది) × ద్రవ్యరాశి × గురుత్వం = {mu} × {m} × {g} = <b>{fr} N</b>. పట్టు సంఖ్య 0 అయితే ఘర్షణ అసలే ఉండదు.","sw.net":"నికర బలం: {F} − {fr} = {net} N. త్వరణం: {net} ÷ {m} = <b>{a} m/s²</b>, అంటే ప్రతి సెకనుకు దాని వేగం {a} m/s (సెకనుకు మీటర్లు) పెరుగుతుంది.","sw.after3":"3 సెకన్ల తర్వాత అది {v3} m/s వేగంతో వెళ్తుంది, {x3} m దూరం కదిలింది.","sw.still":"తోపుడు ({F} N) ఘర్షణ ({fr} N) కంటే ఎక్కువ కాదు, కాబట్టి ఘర్షణ తోపుడుకు సమానమవుతుంది. నికర బలం లేదు: అది <b>కదలకుండా ఉంటుంది</b>.","sw.try":"ప్రయత్నించండి: ద్రవ్యరాశి స్లైడర్‌ను పెంచి, మూలలో త్వరణం \"a =\" తగ్గడం చూడండి.",
  "t5":"మొదటి నియమం (జడత్వం): నికర బలం సున్నా అయితే వస్తువు నిశ్చలంగానే ఉంటుంది లేదా స్థిర వేగంతో కదులుతూనే ఉంటుంది. ఇక్కడ నికర బలం {net} N, కాబట్టి వేగం {w}.",
  "w0":"మారదు",
  "w1":"ప్రతి సెకనుకు మారుతుంది",
  "t6":"మూడవ నియమం: వస్తువుపై {F} N తోపుతో పాటు వస్తువు కూడా తోసేవారిపై సమానమైన, వ్యతిరేకమైన {F} N బలం కలిగిస్తుంది. ఈ జంట రెండు వేర్వేరు వస్తువులపై పనిచేస్తుంది, కాబట్టి అవి ఒకదాన్నొకటి రద్దు చేయవు.",
  "q5":"మంచుపై ఇద్దరు స్కేటర్లు: A ({m1} kg) B ({m2} kg) ని {F} N బలంతో తోశాడు. ఒక్కొక్కరి త్వరణం కనుగొనండి.",
  "s5a":"మూడవ నియమం: B కూడా A ని వ్యతిరేక దిశలో {F} N బలంతో తోస్తుంది",
  "q6":"{m} kg పెట్టెను {F} N బలంతో తోస్తే అది నేలపై స్థిరంగా {v} m/s వేగంతో జారుతోంది. ఘర్షణ బలం ఎంత?",
  "s6a":"స్థిర వేగం → a = 0 → నికర బలం = 0 (మొదటి నియమం)",
  "name":"న్యూటన్ రెండవ గమన నియమం",
  "fsub":"నికర బలం = తోపుడు బలం − ఘర్షణ;  నికర బలం = m·a",
  "idea":"నికర బలం ఎంత ఎక్కువైతే త్వరణం అంత ఎక్కువ; ద్రవ్యరాశి ఎంత ఎక్కువైతే త్వరణం అంత తక్కువ.",
  "p.m":"ద్రవ్యరాశి","p.F":"తోపుడు బలం","p.mu":"ఘర్షణ గుణకం μ",
  "ex.trolley":"🛒 షాపింగ్ ట్రాలీ","ex.skater":"⛸️ మంచుపై స్కేటర్","ex.car":"🚗 బయలుదేరే కారు","ex.crate":"📦 తివాచీపై పెట్టె",
  "v.m":"ద్రవ్యరాశి m","v.F":"తోపుడు బలం F","v.fr":"ఘర్షణ μmg","v.net":"నికర బలం","v.a":"త్వరణం a","v.v3":"3 s తర్వాత వేగం","v.x3":"3 s లో దూరం",
  "t1":"ఘర్షణ μmg = {mu} × {m} × {g} = {fr} N బలంతో వెనక్కి నెడుతుంది.",
  "t2":"నికర బలం = {F} − {fr} = {net} N, కాబట్టి a = {net} ÷ {m} = {a} m/s².",
  "t2b":"తోపుడు బలం ({F} N) ఘర్షణ ({fr} N) కంటే ఎక్కువ కాదు, కాబట్టి వస్తువు కదలడం మొదలుపెట్టదు.",
  "t3":"తరగతిని అడగండి: ద్రవ్యరాశిని రెట్టింపు చేస్తే a కి ఏమవుతుంది? (నికర బలం మారకపోతే అది సగం అవుతుంది.)",
  "t4.skater":"మంచుపై ఘర్షణ చాలా తక్కువ, కాబట్టి దాదాపు తోపుడు బలమంతా త్వరణంగా మారుతుంది.","t4.crate":"తివాచీపై ఘర్షణ ఎక్కువ: తోపుడు బలంలో చాలా భాగం ఘర్షణను అధిగమించడానికే సరిపోతుంది.",
  "t4.car":"కారు బరువైనది: కొంచెం త్వరణానికి కూడా వేల న్యూటన్ల బలం కావాలి.","t4.trolley":"తేలికైన ట్రాలీ చిన్న తోపుకే త్వరగా వేగం పుంజుకుంటుంది.",
  "c.push":"తోపుడు బలం {F} N","c.fric":"ఘర్షణ {f} N","c.still":"తోపుడు బలం ≤ ఘర్షణ: కదలదు",
  "q1":"బోర్డుపై: {m} kg వస్తువును {F} N బలంతో తోశారు, ఘర్షణ గుణకం {mu}. దాని త్వరణం కనుగొనండి (g = {g} m/s²).",
  "s.a":"a = నికర బలం ÷ m = {net} ÷ {m}","s.fric":"ఘర్షణ = μmg = {mu} × {m} × {g} = {fr} N","s.net":"నికర బలం = {F} − {fr} = {net} N",
  "q2":"{m} kg బౌలింగ్ బంతికి {a} m/s² త్వరణం ఇవ్వడానికి ఎంత నికర బలం కావాలి?",
  "q3":"{m} kg కారుపై ముందుకు {F} N నికర బలం పనిచేస్తోంది. నిశ్చల స్థితి నుండి మొదలై {t} s తర్వాత దాని వేగం ఎంత?",
  "q4":"μ = {mu} ఉన్న నేలపై {m} kg పెట్టెను {F} N బలంతో తోశారు. దాని త్వరణం ఎంత? (g = 9.8 m/s²)",
  "s4a":"ఘర్షణ = {mu} × {m} × 9.8 = {fr} N",
  "nomove":"అది కదలదు",
  "surf.ice":"మంచు","surf.carpet":"తివాచీ","surf.wood":"చెక్క","surf.concrete":"కాంక్రీటు","surf.road":"రోడ్డు","surf.grass":"గడ్డి","surf.frictionless":"ఘర్షణ లేని తలం",
  "surf.nofriction":"ఘర్షణ లేదు","surf.smooth":"నునుపైన తలం",
  "und.surface":"ఉపరితలం: {s} (μ = {mu})"
 },
 ta:{
  "sw.trolley":"நீங்கள் {m} kg கடைத் தள்ளுவண்டியை {F} N (நியூட்டன்: எவ்வளவு வலுவாகத் தள்ளுகிறீர்கள்) விசையுடன் தள்ளுகிறீர்கள்.","sw.skater":"{m} kg பனிச்சறுக்கு வீரர் {F} N (நியூட்டன்: தள்ளுதல் எவ்வளவு வலுவானது) விசையுடன் தள்ளப்படுகிறார்.","sw.car":"{m} kg கார் புறப்படுகிறது. அதன் சக்கரங்கள் அதை {F} N (நியூட்டன்: தள்ளுதல் எவ்வளவு வலுவானது) விசையுடன் முன்னே தள்ளுகின்றன.","sw.crate":"நீங்கள் {m} kg பெட்டியைக் கம்பளத்தின் மேல் {F} N (நியூட்டன்: எவ்வளவு வலுவாகத் தள்ளுகிறீர்கள்) விசையுடன் தள்ளுகிறீர்கள்.","sw.idea":"<b>உராய்வு</b> பின்னோக்கித் தள்ளுகிறது. மீதமிருப்பது, அதாவது <b>நிகர விசை</b>, அதை வேகப்படுத்துகிறது: முடுக்கம் = நிகர விசை ÷ நிறை.","sw.fric":"உராய்வு = பிடிப்பு எண் (பரப்பு எவ்வளவு சொரசொரப்பானது) × நிறை × ஈர்ப்பு = {mu} × {m} × {g} = <b>{fr} N</b>.","sw.fric0":"உராய்வு = பிடிப்பு எண் (பரப்பு எவ்வளவு சொரசொரப்பானது) × நிறை × ஈர்ப்பு = {mu} × {m} × {g} = <b>{fr} N</b>. பிடிப்பு எண் 0 என்றால் உராய்வே இல்லை.","sw.net":"நிகர விசை: {F} − {fr} = {net} N. முடுக்கம்: {net} ÷ {m} = <b>{a} m/s²</b>, அதாவது ஒவ்வொரு விநாடியும் அதன் வேகம் {a} m/s (விநாடிக்கு மீட்டர்) கூடுகிறது.","sw.after3":"3 விநாடிகளுக்குப் பிறகு அது {v3} m/s வேகத்தில் செல்கிறது, {x3} m நகர்ந்துள்ளது.","sw.still":"தள்ளுதல் ({F} N) உராய்வை ({fr} N) விட அதிகமில்லை, எனவே உராய்வு தள்ளுதலுக்குச் சமமாகிறது. நிகர விசை இல்லை: அது <b>அசையாமல் நிற்கிறது</b>.","sw.try":"முயன்று பாருங்கள்: நிறை நகர்த்தியை உயர்த்தி, மூலையில் உள்ள முடுக்கம் \"a =\" குறைவதைப் பாருங்கள்.",
  "t5":"முதல் விதி (நிலைமம்): நிகர விசை சுழி என்றால் பொருள் ஓய்வில் இருக்கும் அல்லது மாறா திசைவேகத்தில் இயங்கும். இங்கு நிகர விசை {net} N, எனவே திசைவேகம் {w}.",
  "w0":"மாறாது",
  "w1":"ஒவ்வொரு வினாடியும் மாறும்",
  "t6":"மூன்றாம் விதி: பொருளின் மீதான {F} N தள்ளலுடன், பொருளும் தள்ளுபவர் மீது சமமான எதிரான {F} N விசை செலுத்துகிறது. இந்த இணை இரு வெவ்வேறு பொருள்கள் மீது செயல்படுவதால் ஒன்றையொன்று நீக்காது.",
  "q5":"பனிக்கட்டியில் இரு ஸ்கேட்டர்கள்: A ({m1} kg) B-ஐ ({m2} kg) {F} N விசையுடன் தள்ளுகிறார். ஒவ்வொருவரின் முடுக்கத்தைக் காண்க.",
  "s5a":"மூன்றாம் விதி: B-யும் A-ஐ எதிர்த் திசையில் {F} N விசையுடன் தள்ளும்",
  "q6":"{m} kg பெட்டி {F} N விசையால் தள்ளப்படும்போது தரையில் மாறாத {v} m/s வேகத்தில் சறுக்குகிறது. உராய்வு விசை எவ்வளவு?",
  "s6a":"மாறா திசைவேகம் → a = 0 → நிகர விசை = 0 (முதல் விதி)",
  "name":"நியூட்டனின் இரண்டாம் இயக்க விதி",
  "fsub":"நிகர விசை = தள்ளும் விசை − உராய்வு;  நிகர விசை = m·a",
  "idea":"நிகர விசை அதிகமானால் முடுக்கம் அதிகம்; நிறை அதிகமானால் முடுக்கம் குறைவு.",
  "p.m":"நிறை","p.F":"தள்ளும் விசை","p.mu":"உராய்வுக் குணகம் μ",
  "ex.trolley":"🛒 கடைத் தள்ளுவண்டி","ex.skater":"⛸️ பனிச்சறுக்கு வீரர்","ex.car":"🚗 புறப்படும் கார்","ex.crate":"📦 கம்பளத்தில் பெட்டி",
  "v.m":"நிறை m","v.F":"தள்ளும் விசை F","v.fr":"உராய்வு μmg","v.net":"நிகர விசை","v.a":"முடுக்கம் a","v.v3":"3 s பின் வேகம்","v.x3":"3 s இல் தொலைவு",
  "t1":"உராய்வு μmg = {mu} × {m} × {g} = {fr} N அளவில் பின்னோக்கித் தள்ளுகிறது.",
  "t2":"நிகர விசை = {F} − {fr} = {net} N, எனவே a = {net} ÷ {m} = {a} m/s².",
  "t2b":"தள்ளும் விசை ({F} N) உராய்வை ({fr} N) விட அதிகமில்லை, எனவே பொருள் நகரத் தொடங்காது.",
  "t3":"வகுப்பிடம் கேளுங்கள்: நிறையை இரு மடங்காக்கினால் a என்ன ஆகும்? (நிகர விசை மாறாவிட்டால் அது பாதியாகும்.)",
  "t4.skater":"பனிக்கட்டியில் உராய்வு மிகக் குறைவு, எனவே ஏறக்குறைய முழுத் தள்ளும் விசையும் முடுக்கமாக மாறுகிறது.","t4.crate":"கம்பளத்தில் உராய்வு அதிகம்: தள்ளும் விசையின் பெரும்பகுதி உராய்வைக் கடக்கவே செலவாகிறது.",
  "t4.car":"கார் கனமானது: சிறிய முடுக்கத்துக்கும் ஆயிரக்கணக்கான நியூட்டன் விசை தேவை.","t4.trolley":"இலேசான தள்ளுவண்டி சிறிய தள்ளலிலேயே விரைவாக வேகமெடுக்கும்.",
  "c.push":"தள்ளல் {F} N","c.fric":"உராய்வு {f} N","c.still":"தள்ளல் ≤ உராய்வு: அசையாது",
  "q1":"பலகையில்: {m} kg பொருள் {F} N விசையால் தள்ளப்படுகிறது, உராய்வுக் குணகம் {mu}. அதன் முடுக்கத்தைக் காண்க (g = {g} m/s²).",
  "s.a":"a = நிகர விசை ÷ m = {net} ÷ {m}","s.fric":"உராய்வு = μmg = {mu} × {m} × {g} = {fr} N","s.net":"நிகர விசை = {F} − {fr} = {net} N",
  "q2":"{m} kg பௌலிங் பந்துக்கு {a} m/s² முடுக்கம் தர எவ்வளவு நிகர விசை தேவை?",
  "q3":"{m} kg காரின் மீது முன்னோக்கி {F} N நிகர விசை செயல்படுகிறது. ஓய்வு நிலையிலிருந்து தொடங்கி {t} s பிறகு அதன் வேகம் என்ன?",
  "q4":"μ = {mu} உள்ள தரையில் {m} kg பெட்டி {F} N விசையால் தள்ளப்படுகிறது. அதன் முடுக்கம் என்ன? (g = 9.8 m/s²)",
  "s4a":"உராய்வு = {mu} × {m} × 9.8 = {fr} N",
  "nomove":"அது நகராது",
  "surf.ice":"பனிக்கட்டி","surf.carpet":"கம்பளம்","surf.wood":"மரத்தரை","surf.concrete":"கான்கிரீட்","surf.road":"சாலை","surf.grass":"புல்தரை","surf.frictionless":"உராய்வற்ற பரப்பு",
  "surf.nofriction":"உராய்வு இல்லை","surf.smooth":"வழுவழுப்பான பரப்பு",
  "und.surface":"பரப்பு: {s} (μ = {mu})"
 },
 kn:{
  "sw.trolley":"ನೀವು {m} kg ಶಾಪಿಂಗ್ ಟ್ರಾಲಿಯನ್ನು {F} N (ನ್ಯೂಟನ್: ನೀವು ಎಷ್ಟು ಬಲವಾಗಿ ತಳ್ಳುತ್ತೀರಿ) ಬಲದಿಂದ ತಳ್ಳುತ್ತೀರಿ.","sw.skater":"{m} kg ಮಂಜುಗಡ್ಡೆಯ ಸ್ಕೇಟರ್‌ನನ್ನು {F} N (ನ್ಯೂಟನ್: ತಳ್ಳುವಿಕೆ ಎಷ್ಟು ಬಲವಾಗಿದೆ) ಬಲದಿಂದ ತಳ್ಳಲಾಗುತ್ತದೆ.","sw.car":"{m} kg ಕಾರು ಹೊರಡುತ್ತದೆ. ಅದರ ಚಕ್ರಗಳು ಅದನ್ನು {F} N (ನ್ಯೂಟನ್: ತಳ್ಳುವಿಕೆ ಎಷ್ಟು ಬಲವಾಗಿದೆ) ಬಲದಿಂದ ಮುಂದೆ ತಳ್ಳುತ್ತವೆ.","sw.crate":"ನೀವು {m} kg ಪೆಟ್ಟಿಗೆಯನ್ನು ಜಮಖಾನೆಯ ಮೇಲೆ {F} N (ನ್ಯೂಟನ್: ನೀವು ಎಷ್ಟು ಬಲವಾಗಿ ತಳ್ಳುತ್ತೀರಿ) ಬಲದಿಂದ ತಳ್ಳುತ್ತೀರಿ.","sw.idea":"<b>ಘರ್ಷಣೆ</b> ಹಿಂದಕ್ಕೆ ತಳ್ಳುತ್ತದೆ. ಉಳಿದದ್ದು, ಅಂದರೆ <b>ನಿವ್ವಳ ಬಲ</b>, ಅದನ್ನು ವೇಗಗೊಳಿಸುತ್ತದೆ: ವೇಗೋತ್ಕರ್ಷ = ನಿವ್ವಳ ಬಲ ÷ ದ್ರವ್ಯರಾಶಿ.","sw.fric":"ಘರ್ಷಣೆ = ಹಿಡಿತ ಸಂಖ್ಯೆ (ಮೇಲ್ಮೈ ಎಷ್ಟು ಒರಟಾಗಿದೆ) × ದ್ರವ್ಯರಾಶಿ × ಗುರುತ್ವ = {mu} × {m} × {g} = <b>{fr} N</b>.","sw.fric0":"ಘರ್ಷಣೆ = ಹಿಡಿತ ಸಂಖ್ಯೆ (ಮೇಲ್ಮೈ ಎಷ್ಟು ಒರಟಾಗಿದೆ) × ದ್ರವ್ಯರಾಶಿ × ಗುರುತ್ವ = {mu} × {m} × {g} = <b>{fr} N</b>. ಹಿಡಿತ ಸಂಖ್ಯೆ 0 ಆದರೆ ಘರ್ಷಣೆ ಇರುವುದೇ ಇಲ್ಲ.","sw.net":"ನಿವ್ವಳ ಬಲ: {F} − {fr} = {net} N. ವೇಗೋತ್ಕರ್ಷ: {net} ÷ {m} = <b>{a} m/s²</b>, ಅಂದರೆ ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಅದರ ವೇಗ {a} m/s (ಸೆಕೆಂಡಿಗೆ ಮೀಟರ್) ಹೆಚ್ಚುತ್ತದೆ.","sw.after3":"3 ಸೆಕೆಂಡುಗಳ ನಂತರ ಅದು {v3} m/s ವೇಗದಲ್ಲಿ ಹೋಗುತ್ತಿದೆ ಮತ್ತು {x3} m ಚಲಿಸಿದೆ.","sw.still":"ತಳ್ಳುವಿಕೆ ({F} N) ಘರ್ಷಣೆಗಿಂತ ({fr} N) ಹೆಚ್ಚಿಲ್ಲ, ಆದ್ದರಿಂದ ಘರ್ಷಣೆ ತಳ್ಳುವಿಕೆಗೆ ಸಮವಾಗುತ್ತದೆ. ನಿವ್ವಳ ಬಲ ಇಲ್ಲ: ಅದು <b>ನಿಂತಲ್ಲೇ ಇರುತ್ತದೆ</b>.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ದ್ರವ್ಯರಾಶಿ ಸ್ಲೈಡರ್ ಅನ್ನು ಹೆಚ್ಚಿಸಿ, ಮೂಲೆಯಲ್ಲಿರುವ ವೇಗೋತ್ಕರ್ಷ \"a =\" ಕಡಿಮೆಯಾಗುವುದನ್ನು ನೋಡಿ.",
  "t5":"ಮೊದಲ ನಿಯಮ (ಜಡತ್ವ): ನಿವ್ವಳ ಬಲ ಶೂನ್ಯವಾದರೆ ವಸ್ತು ವಿರಾಮದಲ್ಲೇ ಇರುತ್ತದೆ ಅಥವಾ ಸ್ಥಿರ ವೇಗದಲ್ಲಿ ಚಲಿಸುತ್ತಲೇ ಇರುತ್ತದೆ. ಇಲ್ಲಿ ನಿವ್ವಳ ಬಲ {net} N, ಆದ್ದರಿಂದ ವೇಗ {w}.",
  "w0":"ಬದಲಾಗುವುದಿಲ್ಲ",
  "w1":"ಪ್ರತಿ ಸೆಕೆಂಡ್ ಬದಲಾಗುತ್ತದೆ",
  "t6":"ಮೂರನೇ ನಿಯಮ: ವಸ್ತುವಿನ ಮೇಲಿನ {F} N ತಳ್ಳುವಿಕೆಯೊಂದಿಗೆ ವಸ್ತುವೂ ತಳ್ಳುವವರ ಮೇಲೆ ಸಮ ಮತ್ತು ವಿರುದ್ಧ {F} N ಬಲ ಹಾಕುತ್ತದೆ. ಈ ಜೋಡಿ ಎರಡು ಬೇರೆ ವಸ್ತುಗಳ ಮೇಲೆ ವರ್ತಿಸುವುದರಿಂದ ಅವು ಒಂದನ್ನೊಂದು ರದ್ದುಗೊಳಿಸುವುದಿಲ್ಲ.",
  "q5":"ಮಂಜುಗಡ್ಡೆಯ ಮೇಲೆ ಇಬ್ಬರು ಸ್ಕೇಟರ್‌ಗಳು: A ({m1} kg) B ಯನ್ನು ({m2} kg) {F} N ಬಲದಿಂದ ತಳ್ಳುತ್ತಾನೆ. ಪ್ರತಿಯೊಬ್ಬರ ವೇಗೋತ್ಕರ್ಷ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s5a":"ಮೂರನೇ ನಿಯಮ: B ಯೂ A ಯನ್ನು ವಿರುದ್ಧ ದಿಕ್ಕಿನಲ್ಲಿ {F} N ಬಲದಿಂದ ತಳ್ಳುತ್ತದೆ",
  "q6":"{m} kg ಪೆಟ್ಟಿಗೆಯನ್ನು {F} N ಬಲದಿಂದ ತಳ್ಳಿದಾಗ ಅದು ನೆಲದ ಮೇಲೆ ಸ್ಥಿರವಾದ {v} m/s ವೇಗದಲ್ಲಿ ಜಾರುತ್ತದೆ. ಘರ್ಷಣಾ ಬಲ ಎಷ್ಟು?",
  "s6a":"ಸ್ಥಿರ ವೇಗ → a = 0 → ನಿವ್ವಳ ಬಲ = 0 (ಮೊದಲ ನಿಯಮ)",
  "name":"ನ್ಯೂಟನ್‌ನ ಚಲನೆಯ ಎರಡನೇ ನಿಯಮ",
  "fsub":"ನಿವ್ವಳ ಬಲ = ತಳ್ಳುವ ಬಲ − ಘರ್ಷಣೆ;  ನಿವ್ವಳ ಬಲ = m·a",
  "idea":"ನಿವ್ವಳ ಬಲ ಹೆಚ್ಚಾದಷ್ಟೂ ವೇಗೋತ್ಕರ್ಷ ಹೆಚ್ಚು; ದ್ರವ್ಯರಾಶಿ ಹೆಚ್ಚಾದಷ್ಟೂ ವೇಗೋತ್ಕರ್ಷ ಕಡಿಮೆ.",
  "p.m":"ದ್ರವ್ಯರಾಶಿ","p.F":"ತಳ್ಳುವ ಬಲ","p.mu":"ಘರ್ಷಣಾ ಗುಣಾಂಕ μ",
  "ex.trolley":"🛒 ಶಾಪಿಂಗ್ ಟ್ರಾಲಿ","ex.skater":"⛸️ ಮಂಜುಗಡ್ಡೆಯ ಮೇಲೆ ಸ್ಕೇಟರ್","ex.car":"🚗 ಹೊರಡುತ್ತಿರುವ ಕಾರು","ex.crate":"📦 ಜಮಖಾನೆಯ ಮೇಲೆ ಪೆಟ್ಟಿಗೆ",
  "v.m":"ದ್ರವ್ಯರಾಶಿ m","v.F":"ತಳ್ಳುವ ಬಲ F","v.fr":"ಘರ್ಷಣೆ μmg","v.net":"ನಿವ್ವಳ ಬಲ","v.a":"ವೇಗೋತ್ಕರ್ಷ a","v.v3":"3 s ನಂತರ ವೇಗ","v.x3":"3 s ನಲ್ಲಿ ದೂರ",
  "t1":"ಘರ್ಷಣೆಯು μmg = {mu} × {m} × {g} = {fr} N ಬಲದಿಂದ ಹಿಂದಕ್ಕೆ ತಳ್ಳುತ್ತದೆ.",
  "t2":"ನಿವ್ವಳ ಬಲ = {F} − {fr} = {net} N, ಆದ್ದರಿಂದ a = {net} ÷ {m} = {a} m/s².",
  "t2b":"ತಳ್ಳುವ ಬಲ ({F} N) ಘರ್ಷಣೆಗಿಂತ ({fr} N) ಹೆಚ್ಚಿಲ್ಲ, ಆದ್ದರಿಂದ ವಸ್ತು ಚಲಿಸಲು ಪ್ರಾರಂಭಿಸುವುದಿಲ್ಲ.",
  "t3":"ತರಗತಿಯನ್ನು ಕೇಳಿ: ದ್ರವ್ಯರಾಶಿಯನ್ನು ಎರಡರಷ್ಟು ಮಾಡಿದರೆ a ಗೆ ಏನಾಗುತ್ತದೆ? (ನಿವ್ವಳ ಬಲ ಬದಲಾಗದಿದ್ದರೆ ಅದು ಅರ್ಧವಾಗುತ್ತದೆ.)",
  "t4.skater":"ಮಂಜುಗಡ್ಡೆಯ ಮೇಲೆ ಘರ್ಷಣೆ ತುಂಬಾ ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಬಹುತೇಕ ಎಲ್ಲಾ ತಳ್ಳುವ ಬಲವೂ ವೇಗೋತ್ಕರ್ಷವಾಗುತ್ತದೆ.","t4.crate":"ಜಮಖಾನೆಯ ಮೇಲೆ ಘರ್ಷಣೆ ಹೆಚ್ಚು: ತಳ್ಳುವ ಬಲದ ಬಹುಪಾಲು ಘರ್ಷಣೆಯನ್ನು ಮೀರಲೇ ಖರ್ಚಾಗುತ್ತದೆ.",
  "t4.car":"ಕಾರು ಭಾರವಾಗಿದೆ: ಸ್ವಲ್ಪ ವೇಗೋತ್ಕರ್ಷಕ್ಕೂ ಸಾವಿರಾರು ನ್ಯೂಟನ್ ಬಲ ಬೇಕು.","t4.trolley":"ಹಗುರವಾದ ಟ್ರಾಲಿ ಸಣ್ಣ ತಳ್ಳುವಿಕೆಗೂ ಬೇಗ ವೇಗ ಪಡೆಯುತ್ತದೆ.",
  "c.push":"ತಳ್ಳುವ ಬಲ {F} N","c.fric":"ಘರ್ಷಣೆ {f} N","c.still":"ತಳ್ಳುವ ಬಲ ≤ ಘರ್ಷಣೆ: ಚಲಿಸುವುದಿಲ್ಲ",
  "q1":"ಫಲಕದಲ್ಲಿ: {m} kg ವಸ್ತುವನ್ನು {F} N ಬಲದಿಂದ ತಳ್ಳಲಾಗಿದೆ, ಘರ್ಷಣಾ ಗುಣಾಂಕ {mu}. ಅದರ ವೇಗೋತ್ಕರ್ಷವನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ (g = {g} m/s²).",
  "s.a":"a = ನಿವ್ವಳ ಬಲ ÷ m = {net} ÷ {m}","s.fric":"ಘರ್ಷಣೆ = μmg = {mu} × {m} × {g} = {fr} N","s.net":"ನಿವ್ವಳ ಬಲ = {F} − {fr} = {net} N",
  "q2":"{m} kg ಬೌಲಿಂಗ್ ಚೆಂಡಿಗೆ {a} m/s² ವೇಗೋತ್ಕರ್ಷ ನೀಡಲು ಎಷ್ಟು ನಿವ್ವಳ ಬಲ ಬೇಕು?",
  "q3":"{m} kg ಕಾರಿನ ಮೇಲೆ ಮುಂದಕ್ಕೆ {F} N ನಿವ್ವಳ ಬಲ ವರ್ತಿಸುತ್ತದೆ. ವಿರಾಮ ಸ್ಥಿತಿಯಿಂದ ಹೊರಟು {t} s ನಂತರ ಅದರ ವೇಗ ಎಷ್ಟು?",
  "q4":"μ = {mu} ಇರುವ ನೆಲದ ಮೇಲೆ {m} kg ಪೆಟ್ಟಿಗೆಯನ್ನು {F} N ಬಲದಿಂದ ತಳ್ಳಲಾಗಿದೆ. ಅದರ ವೇಗೋತ್ಕರ್ಷ ಎಷ್ಟು? (g = 9.8 m/s²)",
  "s4a":"ಘರ್ಷಣೆ = {mu} × {m} × 9.8 = {fr} N",
  "nomove":"ಅದು ಚಲಿಸುವುದಿಲ್ಲ",
  "surf.ice":"ಮಂಜುಗಡ್ಡೆ","surf.carpet":"ಜಮಖಾನೆ","surf.wood":"ಮರದ ನೆಲ","surf.concrete":"ಕಾಂಕ್ರೀಟ್","surf.road":"ರಸ್ತೆ","surf.grass":"ಹುಲ್ಲು","surf.frictionless":"ಘರ್ಷಣೆರಹಿತ",
  "surf.nofriction":"ಘರ್ಷಣೆ ಇಲ್ಲ","surf.smooth":"ನಯವಾದ ಮೇಲ್ಮೈ",
  "und.surface":"ಮೇಲ್ಮೈ: {s} (μ = {mu})"
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example, param = "double the …" words, other groups are read by parse()
kw:{
  en:{law:["newton","second law","2nd law","f=ma","f = ma","force","accelerat","push","pushed","pull","mass","friction","net force"],
    ex:{trolley:["trolley","cart","shopping","supermarket"],skater:["skater","skating","ice","rink"],car:["car","vehicle","engine","road","traffic"],crate:["crate","box","carpet","parcel","furniture"]},
    param:{m:["mass","weight"],F:["force","push"]}},
  es:{law:["segunda ley","fuerza","aceleración","acelera","empuj","masa","fricción","rozamiento","fuerza neta"],
    ex:{trolley:["carrito","supermercado","compras"],skater:["patinador","patinadora","patina","hielo","pista"],car:["coche","carro","automóvil","vehículo","motor"],crate:["caja","alfombra","paquete","mueble"]},
    param:{m:["masa","peso"],F:["fuerza","empuje"]},
    surf:{ice:["hielo"],carpet:["alfombra"],wood:["madera"],concrete:["concreto","hormigón"],road:["carretera","asfalto"],grass:["pasto","césped","hierba"],frictionless:["sin fricción","sin rozamiento"],smooth:["liso","lisa"]}},
  hi:{law:["न्यूटन","दूसरा नियम","बल ","बल से","त्वरण","धक्का","धकेल","खींच","द्रव्यमान","घर्षण","परिणामी बल"],
    ex:{trolley:["ट्रॉली","शॉपिंग","सुपरमार्केट"],skater:["स्केटर","स्केटिंग","बर्फ"],car:["कार","गाड़ी","वाहन","इंजन"],crate:["बक्सा","बक्से","बॉक्स","कालीन","पार्सल"]},
    param:{m:["द्रव्यमान","भार"],F:["बल ","बल को","धक्का"]},
    surf:{ice:["बर्फ"],carpet:["कालीन"],wood:["लकड़ी"],concrete:["कंक्रीट"],road:["सड़क"],grass:["घास"],frictionless:["घर्षणरहित","घर्षण रहित"],nofriction:["बिना घर्षण"],smooth:["चिकन"]}},
  te:{law:["న్యూటన్","రెండవ నియమం","బలం","బలంతో","బలాన్ని","త్వరణం","తోసి","తోశా","తోశారు","తోపు","నెట్ట","లాగ","ద్రవ్యరాశి","ఘర్షణ","నికర బలం"],
    ex:{trolley:["ట్రాలీ","షాపింగ్","సూపర్ మార్కెట్"],skater:["స్కేటర్","స్కేటింగ్","మంచు"],car:["కారు","వాహనం","ఇంజిన్"],crate:["పెట్టె","తివాచీ","కార్పెట్","పార్సిల్"]},
    param:{m:["ద్రవ్యరాశి","బరువు"],F:["బలం","బలాన్ని","తోపుడు"]},
    surf:{ice:["మంచు"],carpet:["తివాచీ","కార్పెట్"],wood:["చెక్క"],concrete:["కాంక్రీటు","కాంక్రీట్"],road:["రోడ్డు","రహదారి"],grass:["గడ్డి"],frictionless:["ఘర్షణ లేని","ఘర్షణరహిత"],nofriction:["ఘర్షణ లేకుండా","ఘర్షణ లేదు"],smooth:["నునుపు","నున్నని"]}},
  ta:{law:["நியூட்டன்","இரண்டாம் விதி","விசை","முடுக்க","தள்ள","தள்ளி","இழு","நிறை","உராய்வு","நிகர விசை"],
    ex:{trolley:["தள்ளுவண்டி","சூப்பர் மார்க்கெட்"],skater:["ஸ்கேட்டர்","ஸ்கேட்டிங்","பனிச்சறுக்கு","பனிக்கட்டி"],car:["கார்","வாகன","இயந்திர"],crate:["பெட்டி","கம்பள","பார்சல்","மரச்சாமான்"]},
    param:{m:["நிறை"],F:["விசை","தள்ளல்"]},
    surf:{ice:["பனிக்கட்டி","பனி"],carpet:["கம்பள"],wood:["மரத்தரை","மரப்பலகை"],concrete:["கான்கிரீட்"],road:["சாலை"],grass:["புல்தரை","புல்வெளி"],frictionless:["உராய்வற்ற","உராய்வு இல்லாத"],nofriction:["உராய்வு இல்லை"],smooth:["வழுவழுப்பான"]}},
  kn:{law:["ನ್ಯೂಟನ್","ಎರಡನೇ ನಿಯಮ","ಬಲದ","ಬಲವ"," ಬಲ ","ವೇಗೋತ್ಕರ್ಷ","ತಳ್ಳ","ಎಳೆ","ದ್ರವ್ಯರಾಶಿ","ಘರ್ಷಣೆ","ನಿವ್ವಳ ಬಲ"],
    ex:{trolley:["ಟ್ರಾಲಿ","ಶಾಪಿಂಗ್","ಸೂಪರ್ ಮಾರ್ಕೆಟ್"],skater:["ಸ್ಕೇಟರ್","ಸ್ಕೇಟಿಂಗ್","ಮಂಜುಗಡ್ಡೆ","ಮಂಜು"],car:["ಕಾರು","ಕಾರಿನ","ವಾಹನ","ಎಂಜಿನ್"],crate:["ಪೆಟ್ಟಿಗೆ","ಜಮಖಾನ","ಕಾರ್ಪೆಟ್","ಪಾರ್ಸೆಲ್"]},
    param:{m:["ದ್ರವ್ಯರಾಶಿ","ತೂಕ"],F:["ಬಲ"]},
    surf:{ice:["ಮಂಜುಗಡ್ಡೆ","ಮಂಜು"],carpet:["ಜಮಖಾನ","ಕಾರ್ಪೆಟ್"],wood:["ಮರದ"],concrete:["ಕಾಂಕ್ರೀಟ್"],road:["ರಸ್ತೆ"],grass:["ಹುಲ್ಲು"],frictionless:["ಘರ್ಷಣೆರಹಿತ","ಘರ್ಷಣೆ ರಹಿತ"],nofriction:["ಘರ್ಷಣೆ ಇಲ್ಲ"],smooth:["ನಯವಾದ"]}}
}
});
})(window.TB);
