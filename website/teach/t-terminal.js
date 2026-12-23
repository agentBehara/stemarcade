// Air Resistance & Terminal Velocity — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='terminal', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const G=9.8, RHO=1.2;
const vterm=(m,Acm,Cd)=>Math.sqrt(m*G/(0.5*RHO*Cd*Acm/1e4));
const VS=vterm(0.05,8,0.5);
const nf=x=>Math.abs(x)<0.01&&x!==0?fmt(x,5):fmt(x);   // tiny forces (a raindrop) keep their digits   // a small stone, for the leaf example
const AREA_RE=/(\d+(?:\.\d+)?)\s*(cm²|cm2|cm\^2|sq\.? ?cm|m²|m2|m\^2|sq\.? ?m|square (?:cm|centimet|met)|cent[ií]metros cuadrados|metros cuadrados|वर्ग (?:सेमी|मीटर)|చదరపు (?:సెం|మీ)|சதுர (?:செ|மீ)|ಚದರ (?:ಸೆಂ|ಮೀ))/;
const CD_RE=/(?:\bc_?d\s*=\s*|coefficient\s*(?:of\s*)?|coeficiente(?: de arrastre)?\s*(?:de\s*)?|गुणांक\s*|గుణకం\s*|குணகம்\s*|ಗುಣಾಂಕ\s*)(\d+(?:\.\d+)?)|(\d+(?:\.\d+)?)\s*(?:drag coefficient|कर्षण गुणांक)/;
TB.topic({
id:ID, subj:'phy', ord:8.15, short:"mg = ½ρC·A·v²",
hint:["mass"],
route:[{kw:'tb', s:10}],   // terminal-velocity words (any language) beat Free Fall's "skydiver/parachute" and the Water Cycle's "rain"
formula:'v_t = √(2mg ÷ ρCA)',
params:{ m:{l:'p.m',u:'kg',min:0.0001,max:150,step:0.0001,kind:'mass'}, A:{l:'p.A',u:'cm²',min:0.1,max:400000,step:0.1}, Cd:{l:'p.Cd',u:'',min:0.1,max:2,step:0.05} },
examples:[
  {id:'skydiver',set:{m:80,A:7000,Cd:1}},
  {id:'raindrop',set:{m:0.0001,A:0.3,Cd:0.6}},
  {id:'leaf',set:{m:0.002,A:30,Cd:1.2}},
  {id:'shuttle',set:{m:0.005,A:28,Cd:0.6}}
],
calc(p){ const W=p.m*G, k=0.5*RHO*p.Cd*p.A/1e4, vt=Math.sqrt(W/k), t95=1.8318*vt/G; return {W,k,vt,t95,d95:vt*vt/G*1.1676,Am:p.A/1e4}; },
vals(p,r,ex){ return [[tx('v.W'),nf(r.W)+' N'],[tx('v.A'),fmt(r.Am,4)+' m²'],[tx('v.k'),fmt(r.k,4)+' kg/m'],[tx('v.vt'),fmt(r.vt)+' m/s ('+fmt(r.vt*3.6)+' km/h)'],[tx('v.t95'),fmt(r.t95)+' s'],[tx('v.d95'),fmt(r.d95)+' m']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const W=nf(r.W), vt=fmt(r.vt), mk=fmt(p.m,p.m<0.01?4:undefined), S=(k,v)=>tx('sw.'+k,v), ms=p.m<1?S('msG',{x:fmt(p.m*1000)}):S('msKg',{x:fmt(p.m)}), out=[];
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const id=['skydiver','raindrop','leaf','shuttle'].includes(ex.id)?ex.id:'skydiver';
  out.push(S('ex_'+id,{ms})+' '+S(p.Cd!==1?'areaCd':'area',{A:fmt(p.A),cd:fmt(p.Cd)}));
  out.push(S('idea'));
  out.push(S('weight',{mk,W}));
  out.push(S('vt',{vt,kmh:fmt(r.vt*3.6),t:fmt(r.t95)}));
  out.push(S('x_'+id)+(id==='skydiver'&&(p.m<30||p.m>150)?' '+S('whatIf',{ms}):''));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return [tx('t1',{W:nf(r.W),vt:fmt(r.vt),kmh:fmt(r.vt*3.6)}), tx('t2',{vt:fmt(r.vt),t:fmt(r.t95)}), tx('t3',{v4:fmt(r.vt/2)}),
  tx('t4.'+ex.id,{vp:fmt(vterm(p.m,300000,1.5)),vs:fmt(VS),vt:fmt(r.vt)})]; },
draw(c,W,H,p,r,t,ex){
  const done=t>=999, D=5, tt=done?D:Math.min(t%6,D), sc=3*r.vt/G/D, tr=tt*sc, v=r.vt*Math.tanh(G*tr/r.vt), f=v/r.vt;
  const fall=r.vt*r.vt/G*Math.log(Math.cosh(G*tr/r.vt)), off=220*fall/(r.vt*sc), ink=THEME.ink;
  if(ex.id==='raindrop') sky(c,W,H,'#78909c','#b0bec5'); else if(ex.id==='shuttle'){ c.fillStyle='#d7ccc8'; c.fillRect(0,0,W,H); } else if(ex.id==='leaf') sky(c,W,H,'#ffe0b2','#c5e1a5'); else sky(c,W,H);
  // scenery moving up past the falling object (the camera follows it)
  c.save(); c.beginPath(); c.rect(0,0,580,H); c.clip();
  for(let i=0;i<9;i++){ const y=((i*131-off)%640+640)%640-60, x=(i*197)%520+20;
    if(ex.id==='raindrop'){ c.strokeStyle='rgba(255,255,255,0.6)'; c.lineWidth=2; c.beginPath(); c.moveTo(x,y); c.lineTo(x,y+18+30*f); c.stroke(); }
    else if(ex.id==='shuttle'){ c.fillStyle='#a1887f'; c.fillRect(0,y,580,6); }
    else if(ex.id==='leaf'){ c.fillStyle='#8d6e63'; c.fillRect(x,y,10,50); c.fillStyle='#7cb342'; c.beginPath(); c.arc(x+5,y,18,0,7); c.fill(); }
    else { c.fillStyle='rgba(255,255,255,0.75)'; c.beginPath(); c.ellipse(x,y,46,14,0,0,7); c.fill(); } }
  c.restore();
  const cx=260, cy=250;
  if(ex.id==='skydiver'){ c.save(); c.translate(cx,cy); c.strokeStyle='#e53935'; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(-40,-14); c.lineTo(0,0); c.lineTo(40,-14); c.moveTo(-30,30); c.lineTo(0,10); c.lineTo(30,30); c.moveTo(0,-6); c.lineTo(0,14); c.stroke(); c.fillStyle='#ffcc80'; c.beginPath(); c.arc(0,-20,10,0,7); c.fill(); c.restore();
    if(p.A>=50000){ c.fillStyle='#ff7043'; c.beginPath(); c.arc(cx,cy-120,Math.min(110,40+Math.sqrt(p.A)/6),Math.PI,0); c.fill(); c.strokeStyle='#5d4037'; c.lineWidth=1.5; c.beginPath(); c.moveTo(cx-80,cy-120); c.lineTo(cx,cy-20); c.lineTo(cx+80,cy-120); c.stroke(); } }
  else if(ex.id==='raindrop'){ c.fillStyle='#4fc3f7'; c.beginPath(); c.ellipse(cx,cy,26,20,0,0,7); c.fill(); c.fillStyle='#e1f5fe'; c.beginPath(); c.arc(cx-8,cy-6,6,0,7); c.fill(); }
  else if(ex.id==='leaf'){ const a=done?0.3:Math.sin(t*3)*0.5, sx=cx+(done?0:Math.sin(t*1.5)*30); c.save(); c.translate(sx,cy); c.rotate(a); c.fillStyle='#ef6c00'; c.beginPath(); c.ellipse(0,0,36,16,0,0,7); c.fill(); c.strokeStyle='#bf360c'; c.lineWidth=2; c.beginPath(); c.moveTo(-36,0); c.lineTo(36,0); c.stroke(); c.restore();
    const sy=done?470:cy+((t*260)%300); c.fillStyle='#757575'; c.beginPath(); c.ellipse(110,sy,14,11,0,0,7); c.fill(); label(c,tx('c.stone',{v:fmt(VS)}),110,Math.min(sy+30,520),ink,13); }
  else { c.fillStyle='#fafafa'; c.beginPath(); c.moveTo(cx-34,cy-60); c.lineTo(cx+34,cy-60); c.lineTo(cx+12,cy); c.lineTo(cx-12,cy); c.closePath(); c.fill(); c.strokeStyle='#bdbdbd'; c.lineWidth=1.5; c.stroke();
    c.fillStyle='#ffecb3'; c.beginPath(); c.arc(cx,cy+8,14,0,Math.PI); c.fill(); c.fillRect(cx-14,cy-2,28,10); }
  // forces: weight stays, drag grows as v²
  arrow(c,cx+70,cy,cx+70,cy+100,THEME.force); label(c,'W = '+nf(r.W)+' N',cx+86,cy+80,THEME.force,14,'left');
  if(f>0.02) arrow(c,cx+70,cy,cx+70,cy-100*f*f,THEME.fric); label(c,tx('c.drag')+' = '+nf(r.W*f*f)+' N',cx+86,cy-80,THEME.fric,14,'left');
  label(c,'v = '+fmt(v)+' m/s',cx,480,THEME.vel,16);
  if(f>0.95) label(c,tx('c.bal'),cx,515,THEME.good,14);
  // speed–time graph levelling off at v_t; dashed: no air (v = gt)
  const gx=640, gw=280, gy=470, gh=230, Te=3*r.vt/G, X=s=>gx+gw*clamp(s/Te,0,1), V=u=>gy-gh*clamp(u/(r.vt*1.3),0,1);
  c.fillStyle=THEME.panel; rr(c,gx-40,gy-gh-60,gw+64,gh+104,12); c.fill();
  c.strokeStyle=ink; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gy-gh); c.lineTo(gx,gy); c.lineTo(gx+gw,gy); c.stroke();
  c.save(); c.setLineDash([5,5]); c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(X(0),V(0)); c.lineTo(X(r.vt*1.3/G),V(r.vt*1.3)); c.stroke();
  c.strokeStyle=THEME.good; c.beginPath(); c.moveTo(gx,V(r.vt)); c.lineTo(gx+gw,V(r.vt)); c.stroke(); c.restore();
  c.strokeStyle=THEME.vel; c.lineWidth=3.5; c.beginPath(); for(let i=0;i<=40;i++){ const s=tr*i/40; c.lineTo(X(s),V(r.vt*Math.tanh(G*s/r.vt))); } c.stroke();
  c.fillStyle=THEME.vel; c.beginPath(); c.arc(X(tr),V(v),6,0,7); c.fill();
  label(c,'v_t = '+fmt(r.vt)+' m/s',gx+gw,V(r.vt)-16,THEME.good,13,'right'); label(c,tx('c.noair'),X(r.vt*0.5/G)+8,V(r.vt*0.5)-18,THEME.muted,12,'right');
  c.save(); c.font='700 12px '+CF; c.fillStyle=THEME.muted; c.textAlign='left'; c.textBaseline='top'; c.fillText('0',gx-4,gy+6); c.textAlign='right'; c.fillText(fmt(Te)+' s',gx+gw,gy+6); c.textAlign='center'; c.fillText(tx('c.time'),gx+gw/2,gy+22,gw); c.restore();
  label(c,tx('c.speed'),gx-30,gy-gh-38,THEME.muted,12,'left');
  readout(c,['W = mg = '+nf(r.W)+' N',tx('c.drag')+' = ½ρC·A·v²','v_t = √(2mg ÷ ρCA) = '+fmt(r.vt)+' m/s'],W-340,12);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{m:fmt(p.m,4),A:fmt(r.Am,4),Cd:fmt(p.Cd)}),steps:[`k = ½ × 1.2 × ${fmt(p.Cd)} × ${fmt(r.Am,4)} = ${fmt(r.k,4)} kg/m`,`v_t = √(mg ÷ k) = √(${fmt(r.W,4)} ÷ ${fmt(r.k,4)})`],ans:`v_t = ${fmt(r.vt)} m/s`};
  const m2=pick([60,70,80,90]);
  const q2={q:tx('q2',{m:m2}),steps:[tx('s2'),`F = m × g = ${m2} × 9.8`],ans:`F = ${fmt(m2*G)} N`};
  const [k3,W3]=pick([[0.2,720],[0.5,800],[0.25,900],[0.4,1000]]);
  const q3={q:tx('q3',{k:k3,W:W3}),steps:['k·v² = W → v = √(W ÷ k)',`v = √(${W3} ÷ ${k3}) = √${fmt(W3/k3)}`],ans:`v_t = ${fmt(Math.sqrt(W3/k3))} m/s`};
  const v4=pick([40,50,60]), f4=pick([4,16,25,100]);
  const q4={q:tx('q4',{v:v4,f:f4}),steps:[tx('s4'),`v₂ = ${v4} ÷ √${f4} = ${v4} ÷ ${Math.sqrt(f4)}`],ans:`v₂ = ${fmt(v4/Math.sqrt(f4))} m/s`};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){
  const take=v=>{ nums.filter(n=>(!n.kind||n.kind==='length')&&n.v===v).forEach(n=>n.kind='used'); };
  const ms=x.byKind('mass'); if(ms[0]) setP('m',ms[0].v*ms[0].f);
  const am=AREA_RE.exec(q); if(am){ const v=+am[1]; take(v); setP('A',/cm|सेमी|సెం|செ|ಸೆಂ|cent/.test(am[2])?v:v*1e4,tx('und.A',{A:fmt(v)+(/cm|सेमी|సెం|செ|ಸೆಂ|cent/.test(am[2])?' cm²':' m²')})); }
  const cd=CD_RE.exec(q); if(cd){ const v=+(cd[1]||cd[2]); take(v); setP('Cd',v); }
  if(!am&&x.has(q,x.KW.chute||[])){ setP('A',300000,tx('und.chute')); setP('Cd',1.5); }
},
tests:[
  ["en","terminal velocity of an 80 kg skydiver, area 0.7 m², drag coefficient 1","skydiver",{"m":80,"A":7000,"Cd":1}],
  ["en","now the parachute opens","skydiver",{"m":80,"A":300000,"Cd":1.5}],
  ["en","a raindrop of 0.1 g with a 0.3 cm² cross-section: what is its terminal speed?","raindrop",{"m":0.0001,"A":0.3}],
  ["en","falling leaf 2 g, area 30 cm², drag coefficient 1.2","leaf",{"m":0.002,"A":30,"Cd":1.2}],
  ["en","shuttlecock of 5 g: terminal velocity","shuttle",{"m":0.005}],
  ["es","velocidad terminal de un paracaidista de 80 kg con un área de 0.7 m²","skydiver",{"m":80,"A":7000}],
  ["hi","बारिश की बूंद 0.1 g, सीमांत वेग कितना","raindrop",{"m":0.0001}],
  ["te","షటిల్‌కాక్ 5 g, గాలి నిరోధం వల్ల అంత్య వేగం","shuttle",{"m":0.005}],
  ["ta","விழும் இலை 2 g, காற்றுத் தடை, முற்று திசைவேகம்","leaf",{"m":0.002}],
  ["kn","80 kg ಸ್ಕೈಡೈವರ್‌ನ ಟರ್ಮಿನಲ್ ವೇಗ, ಗಾಳಿಯ ಪ್ರತಿರೋಧ","skydiver",{"m":80}]
],
i18n:{
 en:{
   "sw.msG":"{x} g (grams)","sw.msKg":"{x} kg (kilograms)","sw.ex_skydiver":"A skydiver of {ms} jumps from a plane.","sw.ex_raindrop":"A raindrop of {ms} falls from a cloud.","sw.ex_leaf":"A leaf of {ms} falls from a tree.","sw.ex_shuttle":"A shuttlecock of {ms} falls after a hit.","sw.area":"The area facing the air is {A} cm² (square centimetres).","sw.areaCd":"The area facing the air is {A} cm² (square centimetres), and its shape number is {cd} (bigger = catches more air).","sw.idea":"Gravity pulls it down (its <b>weight</b>); the air pushes back (<b>drag</b>), harder the faster it falls.","sw.weight":"Weight = mass in kg × 9.8 = {mk} × 9.8 = <b>{W} N</b> (newtons: the unit of force).","sw.vt":"It speeds up until the drag grows as big as the weight. Then the forces <b>balance</b> and the speed stops growing: the <b>terminal velocity</b>, here <b>{vt} m/s</b> ({kmh} km/h). It gets near that speed after about {t} s.","sw.x_skydiver":"Opening the parachute makes the area much bigger, so the balance comes at a safe, slow speed.","sw.x_raindrop":"That is why rain does not hit us at dangerous speeds.","sw.x_leaf":"A small stone has much less area for its weight, so it falls far faster than the leaf. With no air at all, both would fall together.","sw.x_shuttle":"Its feathers catch lots of air for its tiny weight, so even a fast smash slows down quickly.","sw.whatIf":"({ms} is not a real person's mass: just a what-if.)","sw.try":"Try it: make the area 4 times bigger and watch the terminal speed halve.",
  "name":"Air Resistance & Terminal Velocity",
  "fsub":"drag ½ρC·A·v² grows with speed until it equals the weight mg: then the speed stays at v_t",
  "idea":"Air pushes back harder the faster you fall. When the push of the air equals the weight, the forces balance and the speed stops growing: that is terminal velocity.",
  "p.m":"mass m","p.A":"area facing the air A","p.Cd":"drag coefficient C (shape)",
  "ex.skydiver":"🪂 Skydiver and parachute","ex.raindrop":"🌧️ Raindrop","ex.leaf":"🍂 Falling leaf vs stone","ex.shuttle":"🏸 Shuttlecock",
  "v.W":"weight W = mg","v.A":"area A","v.k":"drag constant k = ½ρCA","v.vt":"terminal velocity v_t","v.t95":"time to reach 95 % of v_t","v.d95":"distance fallen by then",
  "t1":"Weight = {W} N. Drag grows with speed until it equals the weight at v = {vt} m/s ({kmh} km/h): the terminal velocity.",
  "t2":"At {vt} m/s the forces balance, so the acceleration is zero and the speed stays the same. It gets to 95 % of that in about {t} s.",
  "t3":"Ask: why does a bigger area give a slower fall? (More air is pushed aside every second.) With four times the area, v_t halves to {v4} m/s.",
  "t4.skydiver":"With the parachute open (about 30 m², C = 1.5) the drag is much larger and v_t drops to about {vp} m/s, a safe landing speed.",
  "t4.raindrop":"Raindrops reach terminal velocity quickly: big drops fall at about 9 m/s, drizzle at 1–2 m/s. Without air they would hit the ground much faster.",
  "t4.leaf":"A small stone falls at up to about {vs} m/s, so it lands long before the leaf. In a vacuum tube the leaf and the stone fall together.",
  "t4.shuttle":"Feathers give the shuttlecock a lot of drag for its tiny mass: even after a fast smash it soon slows to about {vt} m/s.",
  "q1":"On the board: mass {m} kg, area {A} m², drag coefficient {Cd}, air density 1.2 kg/m³. Find the terminal velocity.",
  "q2":"A {m} kg skydiver falls at a steady terminal velocity. What is the drag force on the skydiver? (g = 9.8 m/s²)",
  "s2":"At terminal velocity drag = weight",
  "q3":"The drag on a falling object is F = k·v² with k = {k} kg/m. Its weight is {W} N. Find its terminal velocity.",
  "q4":"A skydiver's terminal velocity is {v} m/s. The parachute makes the drag area {f} times larger (same shape). Find the new terminal velocity.",
  "s4":"v_t ∝ 1 ÷ √A",
  "und.A":"area {A}","und.chute":"parachute open: A = 30 m², C = 1.5",
  "c.drag":"drag","c.bal":"forces balance: steady speed","c.noair":"no air: v = gt","c.time":"time","c.speed":"speed (m/s)","c.stone":"stone: up to {v} m/s"
 },
 es:{
   "sw.msG":"{x} g (gramos)","sw.msKg":"{x} kg (kilogramos)","sw.ex_skydiver":"Una paracaidista de {ms} salta de un avión.","sw.ex_raindrop":"Una gota de lluvia de {ms} cae de una nube.","sw.ex_leaf":"Una hoja de {ms} cae de un árbol.","sw.ex_shuttle":"Un volante de bádminton de {ms} cae después de un golpe.","sw.area":"El área que da al aire es de {A} cm² (centímetros cuadrados).","sw.areaCd":"El área que da al aire es de {A} cm² (centímetros cuadrados), y su número de forma es {cd} (mayor = atrapa más aire).","sw.idea":"La gravedad tira hacia abajo (su <b>peso</b>); el aire empuja en contra (el <b>arrastre</b>), más fuerte cuanto más rápido cae.","sw.weight":"Peso = masa en kg × 9.8 = {mk} × 9.8 = <b>{W} N</b> (newtons: la unidad de fuerza).","sw.vt":"Acelera hasta que el arrastre crece tanto como el peso. Entonces las fuerzas se <b>equilibran</b> y la velocidad deja de crecer: es la <b>velocidad terminal</b>, aquí <b>{vt} m/s</b> ({kmh} km/h). Se acerca a esa velocidad tras unos {t} s.","sw.x_skydiver":"Abrir el paracaídas hace el área mucho mayor, así que el equilibrio llega a una velocidad lenta y segura.","sw.x_raindrop":"Por eso la lluvia no nos golpea a velocidades peligrosas.","sw.x_leaf":"Una piedra pequeña tiene mucha menos área para su peso, así que cae mucho más rápido que la hoja. Sin nada de aire, las dos caerían juntas.","sw.x_shuttle":"Sus plumas atrapan mucho aire para su peso diminuto, así que incluso un remate rápido se frena enseguida.","sw.whatIf":"({ms} no es la masa de una persona real: solo es un \"¿y si…?\".)","sw.try":"Pruébalo: haz el área 4 veces mayor y mira cómo la velocidad terminal se reduce a la mitad.",
  "name":"Resistencia del aire y velocidad terminal",
  "fsub":"el arrastre ½ρC·A·v² crece con la rapidez hasta igualar el peso mg: entonces la rapidez se queda en v_t",
  "idea":"El aire empuja más fuerte cuanto más rápido caes. Cuando ese empuje iguala al peso, las fuerzas se equilibran y la rapidez deja de crecer: es la velocidad terminal.",
  "p.m":"masa m","p.A":"área frente al aire A","p.Cd":"coeficiente de arrastre C (forma)",
  "ex.skydiver":"🪂 Paracaidista y paracaídas","ex.raindrop":"🌧️ Gota de lluvia","ex.leaf":"🍂 Hoja que cae y piedra","ex.shuttle":"🏸 Volante de bádminton",
  "v.W":"peso W = mg","v.A":"área A","v.k":"constante de arrastre k = ½ρCA","v.vt":"velocidad terminal v_t","v.t95":"tiempo hasta el 95 % de v_t","v.d95":"distancia caída hasta entonces",
  "t1":"Peso = {W} N. El arrastre crece con la rapidez hasta igualar el peso a v = {vt} m/s ({kmh} km/h): la velocidad terminal.",
  "t2":"A {vt} m/s las fuerzas se equilibran: la aceleración es cero y la rapidez ya no cambia. Llega al 95 % de ese valor en unos {t} s.",
  "t3":"Pregunta: ¿por qué un área mayor hace la caída más lenta? (Se aparta más aire cada segundo.) Con cuatro veces el área, v_t baja a la mitad: {v4} m/s.",
  "t4.skydiver":"Con el paracaídas abierto (unos 30 m², C = 1,5) el arrastre es mucho mayor y v_t baja a unos {vp} m/s, una rapidez segura para aterrizar.",
  "t4.raindrop":"Las gotas de lluvia llegan pronto a su velocidad terminal: las gruesas caen a unos 9 m/s y la llovizna a 1–2 m/s. Sin aire llegarían al suelo mucho más rápido.",
  "t4.leaf":"Una piedra pequeña cae hasta a unos {vs} m/s, así que llega mucho antes que la hoja. En un tubo de vacío la hoja y la piedra caen juntas.",
  "t4.shuttle":"Las plumas dan al volante mucho arrastre para su poca masa: incluso tras un remate rápido baja pronto a unos {vt} m/s.",
  "q1":"En la pizarra: masa {m} kg, área {A} m², coeficiente de arrastre {Cd}, densidad del aire 1,2 kg/m³. Halla la velocidad terminal.",
  "q2":"Un paracaidista de {m} kg cae a velocidad terminal constante. ¿Qué fuerza de arrastre actúa sobre él? (g = 9,8 m/s²)",
  "s2":"A velocidad terminal, arrastre = peso",
  "q3":"El arrastre sobre un objeto que cae es F = k·v² con k = {k} kg/m. Su peso es {W} N. Halla su velocidad terminal.",
  "q4":"La velocidad terminal de un paracaidista es {v} m/s. El paracaídas hace el área {f} veces mayor (misma forma). Halla la nueva velocidad terminal.",
  "s4":"v_t ∝ 1 ÷ √A",
  "und.A":"área {A}","und.chute":"paracaídas abierto: A = 30 m², C = 1,5",
  "c.drag":"arrastre","c.bal":"fuerzas en equilibrio: rapidez constante","c.noair":"sin aire: v = gt","c.time":"tiempo","c.speed":"rapidez (m/s)","c.stone":"piedra: hasta {v} m/s"
 },
 hi:{
   "sw.msG":"{x} g (ग्राम)","sw.msKg":"{x} kg (किलोग्राम)","sw.ex_skydiver":"{ms} का एक स्काईडाइवर विमान से कूदता है।","sw.ex_raindrop":"{ms} की एक बारिश की बूँद बादल से गिरती है।","sw.ex_leaf":"{ms} की एक पत्ती पेड़ से गिरती है।","sw.ex_shuttle":"{ms} का एक शटलकॉक मारने के बाद गिरता है।","sw.area":"हवा की ओर का क्षेत्रफल {A} cm² (वर्ग सेंटीमीटर) है।","sw.areaCd":"हवा की ओर का क्षेत्रफल {A} cm² (वर्ग सेंटीमीटर) है, और उसकी आकार संख्या {cd} है (बड़ी = ज़्यादा हवा पकड़ती है)।","sw.idea":"गुरुत्व इसे नीचे खींचता है (इसका <b>भार</b>); हवा उलटा धकेलती है (<b>वायु प्रतिरोध</b>), जितना तेज़ गिरे उतना ज़्यादा।","sw.weight":"भार = kg में द्रव्यमान × 9.8 = {mk} × 9.8 = <b>{W} N</b> (न्यूटन: बल की इकाई)।","sw.vt":"यह तब तक तेज़ होता है जब तक वायु प्रतिरोध भार जितना न हो जाए। फिर बल <b>संतुलित</b> हो जाते हैं और चाल बढ़ना रुक जाती है: <b>सीमांत वेग</b>, यहाँ <b>{vt} m/s</b> ({kmh} km/h)। लगभग {t} s बाद यह उस चाल के पास पहुँचता है।","sw.x_skydiver":"पैराशूट खोलने से क्षेत्रफल बहुत बढ़ जाता है, इसलिए संतुलन एक सुरक्षित, धीमी चाल पर आता है।","sw.x_raindrop":"इसीलिए बारिश हम पर ख़तरनाक चाल से नहीं गिरती।","sw.x_leaf":"एक छोटे पत्थर का क्षेत्रफल उसके भार के हिसाब से बहुत कम है, इसलिए वह पत्ती से कहीं तेज़ गिरता है। बिल्कुल हवा न हो तो दोनों साथ गिरेंगे।","sw.x_shuttle":"इसके पंख इसके नन्हे भार के हिसाब से बहुत हवा पकड़ते हैं, इसलिए तेज़ स्मैश भी जल्दी धीमा हो जाता है।","sw.whatIf":"({ms} किसी असली व्यक्ति का द्रव्यमान नहीं है: बस एक कल्पना।)","sw.try":"करके देखो: क्षेत्रफल 4 गुना करो और सीमांत वेग को आधा होते देखो।",
  "name":"वायु प्रतिरोध और सीमांत वेग",
  "fsub":"वायु प्रतिरोध ½ρC·A·v² चाल के साथ बढ़ता है जब तक वह भार mg के बराबर न हो जाए: फिर चाल v_t पर स्थिर रहती है",
  "idea":"जितनी तेज़ गिरावट, हवा उतना ज़्यादा पीछे धकेलती है। जब हवा का धक्का भार के बराबर हो जाता है, बल संतुलित हो जाते हैं और चाल बढ़ना रुक जाती है: यही सीमांत वेग है।",
  "p.m":"द्रव्यमान m","p.A":"हवा के सामने क्षेत्रफल A","p.Cd":"कर्षण गुणांक C (आकार)",
  "ex.skydiver":"🪂 स्काइडाइवर और पैराशूट","ex.raindrop":"🌧️ बारिश की बूंद","ex.leaf":"🍂 गिरती पत्ती और पत्थर","ex.shuttle":"🏸 शटलकॉक",
  "v.W":"भार W = mg","v.A":"क्षेत्रफल A","v.k":"कर्षण स्थिरांक k = ½ρCA","v.vt":"सीमांत वेग v_t","v.t95":"v_t का 95 % पाने में समय","v.d95":"तब तक गिरी दूरी",
  "t1":"भार = {W} N. वायु प्रतिरोध चाल के साथ बढ़ता है और v = {vt} m/s ({kmh} km/h) पर भार के बराबर हो जाता है: यही सीमांत वेग है।",
  "t2":"{vt} m/s पर बल संतुलित हैं, इसलिए त्वरण शून्य है और चाल नहीं बदलती। इसके 95 % तक पहुँचने में लगभग {t} s लगते हैं।",
  "t3":"पूछिए: बड़ा क्षेत्रफल गिरना धीमा क्यों करता है? (हर सेकंड ज़्यादा हवा हटानी पड़ती है।) चार गुना क्षेत्रफल से v_t आधा होकर {v4} m/s।",
  "t4.skydiver":"पैराशूट खुलने पर (लगभग 30 m², C = 1.5) वायु प्रतिरोध बहुत बढ़ जाता है और v_t लगभग {vp} m/s रह जाता है, जो उतरने के लिए सुरक्षित है।",
  "t4.raindrop":"बारिश की बूंदें जल्दी सीमांत वेग पा लेती हैं: बड़ी बूंदें लगभग 9 m/s, फुहार 1–2 m/s से गिरती है। हवा न हो तो वे बहुत तेज़ ज़मीन से टकरातीं।",
  "t4.leaf":"छोटा पत्थर लगभग {vs} m/s तक की चाल से गिरता है, इसलिए पत्ती से बहुत पहले ज़मीन पर पहुँचता है। निर्वात नली में पत्ती और पत्थर साथ गिरते हैं।",
  "t4.shuttle":"पंखों के कारण हल्की शटलकॉक पर बहुत वायु प्रतिरोध लगता है: तेज़ स्मैश के बाद भी वह जल्दी लगभग {vt} m/s पर आ जाती है।",
  "q1":"बोर्ड पर: द्रव्यमान {m} kg, क्षेत्रफल {A} m², कर्षण गुणांक {Cd}, वायु घनत्व 1.2 kg/m³. सीमांत वेग ज्ञात करें।",
  "q2":"{m} kg का स्काइडाइवर स्थिर सीमांत वेग से गिर रहा है। उस पर वायु प्रतिरोध बल कितना है? (g = 9.8 m/s²)",
  "s2":"सीमांत वेग पर वायु प्रतिरोध = भार",
  "q3":"गिरती वस्तु पर वायु प्रतिरोध F = k·v² है, k = {k} kg/m. उसका भार {W} N है। सीमांत वेग ज्ञात करें।",
  "q4":"एक स्काइडाइवर का सीमांत वेग {v} m/s है। पैराशूट क्षेत्रफल को {f} गुना कर देता है (आकार वही)। नया सीमांत वेग ज्ञात करें।",
  "s4":"v_t ∝ 1 ÷ √A",
  "und.A":"क्षेत्रफल {A}","und.chute":"पैराशूट खुला: A = 30 m², C = 1.5",
  "c.drag":"वायु प्रतिरोध","c.bal":"बल संतुलित: स्थिर चाल","c.noair":"बिना हवा: v = gt","c.time":"समय","c.speed":"चाल (m/s)","c.stone":"पत्थर: {v} m/s तक"
 },
 te:{
   "sw.msG":"{x} g (గ్రాములు)","sw.msKg":"{x} kg (కిలోగ్రాములు)","sw.ex_skydiver":"{ms} బరువున్న స్కైడైవర్ విమానం నుంచి దూకుతాడు.","sw.ex_raindrop":"{ms} బరువున్న వాన చుక్క మేఘం నుంచి పడుతుంది.","sw.ex_leaf":"{ms} బరువున్న ఆకు చెట్టు నుంచి రాలుతుంది.","sw.ex_shuttle":"{ms} బరువున్న షటిల్‌కాక్ కొట్టిన తర్వాత పడుతుంది.","sw.area":"గాలికి ఎదురుగా ఉన్న వైశాల్యం {A} cm² (చదరపు సెంటీమీటర్లు).","sw.areaCd":"గాలికి ఎదురుగా ఉన్న వైశాల్యం {A} cm² (చదరపు సెంటీమీటర్లు), దాని ఆకార సంఖ్య {cd} (పెద్దది = ఎక్కువ గాలిని పట్టుకుంటుంది).","sw.idea":"గురుత్వం దాన్ని కిందికి లాగుతుంది (దాని <b>బరువు</b>); గాలి వెనక్కి నెడుతుంది (<b>గాలి నిరోధం</b>), అది ఎంత వేగంగా పడితే అంత గట్టిగా.","sw.weight":"బరువు = kg లో ద్రవ్యరాశి × 9.8 = {mk} × 9.8 = <b>{W} N</b> (న్యూటన్‌లు: బలానికి ప్రమాణం).","sw.vt":"గాలి నిరోధం బరువంత పెరిగే వరకు ఇది వేగం పుంజుకుంటుంది. అప్పుడు బలాలు <b>సమతుల్యమవుతాయి</b>, వేగం పెరగడం ఆగిపోతుంది: అదే <b>అంత్య వేగం</b>, ఇక్కడ <b>{vt} m/s</b> ({kmh} km/h). సుమారు {t} s తర్వాత అది ఆ వేగానికి దగ్గరవుతుంది.","sw.x_skydiver":"పారాచూట్ తెరిస్తే వైశాల్యం చాలా పెరుగుతుంది, కాబట్టి సమతుల్యత సురక్షితమైన, నెమ్మది వేగంలో వస్తుంది.","sw.x_raindrop":"అందుకే వర్షం మనల్ని ప్రమాదకర వేగంతో తాకదు.","sw.x_leaf":"చిన్న రాయికి దాని బరువుతో పోలిస్తే వైశాల్యం చాలా తక్కువ, కాబట్టి అది ఆకు కంటే చాలా వేగంగా పడుతుంది. గాలి అసలు లేకపోతే రెండూ కలిసి పడతాయి.","sw.x_shuttle":"దాని ఈకలు దాని చిన్న బరువుకు చాలా గాలిని పట్టుకుంటాయి, కాబట్టి వేగమైన స్మాష్ కూడా త్వరగా నెమ్మదిస్తుంది.","sw.whatIf":"({ms} నిజమైన మనిషి ద్రవ్యరాశి కాదు: కేవలం ఒక ఊహ.)","sw.try":"ప్రయత్నించు: వైశాల్యాన్ని 4 రెట్లు చేసి, అంత్య వేగం సగమవడం చూడు.",
  "name":"గాలి నిరోధం, అంత్య వేగం",
  "fsub":"గాలి నిరోధం ½ρC·A·v² వడితో పాటు పెరిగి బరువు mg కి సమానమవుతుంది: అప్పుడు వడి v_t వద్ద స్థిరంగా ఉంటుంది",
  "idea":"ఎంత వేగంగా పడితే గాలి అంత ఎక్కువగా వెనక్కి నెడుతుంది. గాలి నెట్టే బలం బరువుకు సమానమైనప్పుడు బలాలు సంతులనమై వడి పెరగడం ఆగుతుంది: అదే అంత్య వేగం.",
  "p.m":"ద్రవ్యరాశి m","p.A":"గాలికి ఎదురుగా వైశాల్యం A","p.Cd":"గాలి నిరోధ గుణకం C (ఆకారం)",
  "ex.skydiver":"🪂 స్కైడైవర్, పారాచూట్","ex.raindrop":"🌧️ వాన చినుకు","ex.leaf":"🍂 రాలే ఆకు, రాయి","ex.shuttle":"🏸 షటిల్‌కాక్",
  "v.W":"బరువు W = mg","v.A":"వైశాల్యం A","v.k":"నిరోధ స్థిరాంకం k = ½ρCA","v.vt":"అంత్య వేగం v_t","v.t95":"v_t లో 95 % చేరే సమయం","v.d95":"అప్పటికి పడిన దూరం",
  "t1":"బరువు = {W} N. గాలి నిరోధం వడితో పెరిగి v = {vt} m/s ({kmh} km/h) వద్ద బరువుకు సమానమవుతుంది: అదే అంత్య వేగం.",
  "t2":"{vt} m/s వద్ద బలాలు సంతులనం, కాబట్టి త్వరణం సున్నా, వడి మారదు. దానిలో 95 % కు చేరడానికి సుమారు {t} s పడుతుంది.",
  "t3":"అడగండి: పెద్ద వైశాల్యం పడటాన్ని ఎందుకు నెమ్మదిస్తుంది? (ప్రతి సెకనుకు ఎక్కువ గాలిని తోయాలి.) నాలుగు రెట్ల వైశాల్యంతో v_t సగమై {v4} m/s.",
  "t4.skydiver":"పారాచూట్ తెరిస్తే (సుమారు 30 m², C = 1.5) గాలి నిరోధం చాలా పెరిగి v_t సుమారు {vp} m/s కు తగ్గుతుంది, దిగడానికి సురక్షితం.",
  "t4.raindrop":"వాన చినుకులు త్వరగా అంత్య వేగం చేరతాయి: పెద్ద చినుకులు సుమారు 9 m/s, తుంపర 1–2 m/s తో పడుతుంది. గాలి లేకపోతే అవి చాలా వేగంగా నేలను తాకేవి.",
  "t4.leaf":"చిన్న రాయి సుమారు {vs} m/s వరకు వడితో పడుతుంది, కాబట్టి ఆకు కంటే చాలా ముందే నేలను చేరుతుంది. శూన్య నాళికలో ఆకు, రాయి కలిసి పడతాయి.",
  "t4.shuttle":"ఈకల వల్ల తేలికైన షటిల్‌కాక్‌పై గాలి నిరోధం ఎక్కువ: వేగవంతమైన స్మాష్ తర్వాత కూడా అది త్వరగా సుమారు {vt} m/s కు తగ్గుతుంది.",
  "q1":"బోర్డుపై: ద్రవ్యరాశి {m} kg, వైశాల్యం {A} m², నిరోధ గుణకం {Cd}, గాలి సాంద్రత 1.2 kg/m³. అంత్య వేగం కనుగొనండి.",
  "q2":"{m} kg స్కైడైవర్ స్థిర అంత్య వేగంతో పడుతున్నాడు. అతనిపై గాలి నిరోధ బలం ఎంత? (g = 9.8 m/s²)",
  "s2":"అంత్య వేగం వద్ద గాలి నిరోధం = బరువు",
  "q3":"పడే వస్తువుపై గాలి నిరోధం F = k·v², k = {k} kg/m. దాని బరువు {W} N. అంత్య వేగం కనుగొనండి.",
  "q4":"ఒక స్కైడైవర్ అంత్య వేగం {v} m/s. పారాచూట్ వైశాల్యాన్ని {f} రెట్లు చేస్తుంది (ఆకారం అదే). కొత్త అంత్య వేగం కనుగొనండి.",
  "s4":"v_t ∝ 1 ÷ √A",
  "und.A":"వైశాల్యం {A}","und.chute":"పారాచూట్ తెరుచుకుంది: A = 30 m², C = 1.5",
  "c.drag":"గాలి నిరోధం","c.bal":"బలాలు సంతులనం: స్థిర వడి","c.noair":"గాలి లేకుంటే: v = gt","c.time":"కాలం","c.speed":"వడి (m/s)","c.stone":"రాయి: {v} m/s వరకు"
 },
 ta:{
   "sw.msG":"{x} g (கிராம்)","sw.msKg":"{x} kg (கிலோகிராம்)","sw.ex_skydiver":"{ms} எடையுள்ள ஒரு வான்குதிப்பாளர் விமானத்திலிருந்து குதிக்கிறார்.","sw.ex_raindrop":"{ms} எடையுள்ள ஒரு மழைத்துளி மேகத்திலிருந்து விழுகிறது.","sw.ex_leaf":"{ms} எடையுள்ள ஓர் இலை மரத்திலிருந்து உதிர்கிறது.","sw.ex_shuttle":"{ms} எடையுள்ள இறகுப்பந்து அடித்த பின் விழுகிறது.","sw.area":"காற்றை எதிர்கொள்ளும் பரப்பு {A} cm² (சதுர சென்டிமீட்டர்).","sw.areaCd":"காற்றை எதிர்கொள்ளும் பரப்பு {A} cm² (சதுர சென்டிமீட்டர்), அதன் வடிவ எண் {cd} (பெரியது = அதிகக் காற்றைப் பிடிக்கும்).","sw.idea":"ஈர்ப்பு அதைக் கீழே இழுக்கிறது (அதன் <b>எடை</b>); காற்று எதிர்த்துத் தள்ளுகிறது (<b>காற்றுத் தடை</b>), வேகமாக விழ விழ அதிகமாக.","sw.weight":"எடை = kg இல் நிறை × 9.8 = {mk} × 9.8 = <b>{W} N</b> (நியூட்டன்: விசையின் அலகு).","sw.vt":"காற்றுத் தடை எடை அளவுக்கு வளரும் வரை இது வேகம் கூடுகிறது. பிறகு விசைகள் <b>சமநிலை</b> அடைகின்றன, வேகம் கூடுவது நிற்கிறது: அதுவே <b>முற்று திசைவேகம்</b>, இங்கே <b>{vt} m/s</b> ({kmh} km/h). சுமார் {t} s க்குப் பின் அது அந்த வேகத்தை நெருங்குகிறது.","sw.x_skydiver":"வான்குடையைத் திறந்தால் பரப்பு மிகவும் பெரிதாகிறது, எனவே சமநிலை பாதுகாப்பான, மெதுவான வேகத்தில் வருகிறது.","sw.x_raindrop":"அதனால்தான் மழை நம்மை ஆபத்தான வேகத்தில் தாக்குவதில்லை.","sw.x_leaf":"ஒரு சிறு கல்லுக்கு அதன் எடைக்கு ஏற்பப் பரப்பு மிகக் குறைவு, எனவே அது இலையை விட மிக வேகமாக விழுகிறது. காற்றே இல்லையெனில் இரண்டும் சேர்ந்து விழும்.","sw.x_shuttle":"அதன் இறகுகள் அதன் சிறு எடைக்கு நிறையக் காற்றைப் பிடிக்கின்றன, எனவே வேகமான அடியும் சீக்கிரம் மெதுவாகிறது.","sw.whatIf":"({ms} உண்மையான மனிதரின் நிறை அல்ல: வெறும் ஒரு கற்பனை.)","sw.try":"செய்து பார்: பரப்பை 4 மடங்காக்கி, முற்று திசைவேகம் பாதியாவதைப் பார்.",
  "name":"காற்றுத் தடையும் முற்று திசைவேகமும்",
  "fsub":"காற்றுத் தடை ½ρC·A·v² வேகத்துடன் கூடி எடை mg க்குச் சமமாகும்: பிறகு வேகம் v_t இல் நிலைக்கும்",
  "idea":"எவ்வளவு வேகமாக விழுகிறோமோ காற்று அவ்வளவு அதிகமாகப் பின்னுக்குத் தள்ளுகிறது. காற்றின் தள்ளல் எடைக்குச் சமமானதும் விசைகள் சமநிலையடைந்து வேகம் கூடுவது நிற்கிறது: அதுவே முற்று திசைவேகம்.",
  "p.m":"நிறை m","p.A":"காற்றை எதிர்கொள்ளும் பரப்பு A","p.Cd":"இழுவைக் குணகம் C (வடிவம்)",
  "ex.skydiver":"🪂 ஸ்கைடைவரும் வான்குடையும்","ex.raindrop":"🌧️ மழைத்துளி","ex.leaf":"🍂 விழும் இலையும் கல்லும்","ex.shuttle":"🏸 இறகுப்பந்து",
  "v.W":"எடை W = mg","v.A":"பரப்பு A","v.k":"இழுவை மாறிலி k = ½ρCA","v.vt":"முற்று திசைவேகம் v_t","v.t95":"v_t இன் 95 % அடையும் நேரம்","v.d95":"அதுவரை விழுந்த தொலைவு",
  "t1":"எடை = {W} N. காற்றுத் தடை வேகத்துடன் கூடி v = {vt} m/s ({kmh} km/h) இல் எடைக்குச் சமமாகிறது: அதுவே முற்று திசைவேகம்.",
  "t2":"{vt} m/s இல் விசைகள் சமநிலையில், எனவே முடுக்கம் சுழி, வேகம் மாறாது. அதன் 95 % ஐ அடைய சுமார் {t} s ஆகும்.",
  "t3":"கேளுங்கள்: பெரிய பரப்பு ஏன் விழுதலை மெதுவாக்குகிறது? (ஒவ்வொரு வினாடியும் அதிகக் காற்றைத் தள்ள வேண்டும்.) நான்கு மடங்கு பரப்பில் v_t பாதியாகி {v4} m/s.",
  "t4.skydiver":"வான்குடை திறந்தால் (சுமார் 30 m², C = 1.5) காற்றுத் தடை மிகவும் கூடி v_t சுமார் {vp} m/s ஆகக் குறைகிறது, தரையிறங்கப் பாதுகாப்பானது.",
  "t4.raindrop":"மழைத்துளிகள் விரைவில் முற்று திசைவேகத்தை அடைகின்றன: பெரிய துளிகள் சுமார் 9 m/s, தூறல் 1–2 m/s இல் விழுகின்றன. காற்று இல்லையெனில் அவை மிக வேகமாகத் தரையைத் தாக்கும்.",
  "t4.leaf":"சிறிய கல் சுமார் {vs} m/s வரை வேகத்தில் விழுவதால் இலைக்கு வெகு முன்பே தரையை அடைகிறது. வெற்றிடக் குழாயில் இலையும் கல்லும் ஒன்றாக விழும்.",
  "t4.shuttle":"இறகுகளால் இலேசான இறகுப்பந்தின் மீது காற்றுத் தடை அதிகம்: வேகமான அடிக்குப் பிறகும் அது விரைவில் சுமார் {vt} m/s ஆகக் குறைகிறது.",
  "q1":"பலகையில்: நிறை {m} kg, பரப்பு {A} m², இழுவைக் குணகம் {Cd}, காற்றின் அடர்த்தி 1.2 kg/m³. முற்று திசைவேகத்தைக் காண்க.",
  "q2":"{m} kg ஸ்கைடைவர் நிலையான முற்று திசைவேகத்தில் விழுகிறார். அவர் மீதுள்ள காற்றுத் தடை விசை என்ன? (g = 9.8 m/s²)",
  "s2":"முற்று திசைவேகத்தில் காற்றுத் தடை = எடை",
  "q3":"விழும் பொருளின் மீது காற்றுத் தடை F = k·v², k = {k} kg/m. அதன் எடை {W} N. முற்று திசைவேகத்தைக் காண்க.",
  "q4":"ஒரு ஸ்கைடைவரின் முற்று திசைவேகம் {v} m/s. வான்குடை பரப்பை {f} மடங்காக்குகிறது (அதே வடிவம்). புதிய முற்று திசைவேகத்தைக் காண்க.",
  "s4":"v_t ∝ 1 ÷ √A",
  "und.A":"பரப்பு {A}","und.chute":"வான்குடை திறந்தது: A = 30 m², C = 1.5",
  "c.drag":"காற்றுத் தடை","c.bal":"விசைகள் சமநிலை: நிலையான வேகம்","c.noair":"காற்று இல்லையெனில்: v = gt","c.time":"நேரம்","c.speed":"வேகம் (m/s)","c.stone":"கல்: {v} m/s வரை"
 },
 kn:{
   "sw.msG":"{x} g (ಗ್ರಾಂ)","sw.msKg":"{x} kg (ಕಿಲೋಗ್ರಾಂ)","sw.ex_skydiver":"{ms} ತೂಕದ ಸ್ಕೈಡೈವರ್ ವಿಮಾನದಿಂದ ಜಿಗಿಯುತ್ತಾನೆ.","sw.ex_raindrop":"{ms} ತೂಕದ ಮಳೆಹನಿ ಮೋಡದಿಂದ ಬೀಳುತ್ತದೆ.","sw.ex_leaf":"{ms} ತೂಕದ ಎಲೆ ಮರದಿಂದ ಉದುರುತ್ತದೆ.","sw.ex_shuttle":"{ms} ತೂಕದ ಶಟಲ್ ಕಾಕ್ ಹೊಡೆದ ನಂತರ ಬೀಳುತ್ತದೆ.","sw.area":"ಗಾಳಿಗೆ ಎದುರಾದ ವಿಸ್ತೀರ್ಣ {A} cm² (ಚದರ ಸೆಂಟಿಮೀಟರ್).","sw.areaCd":"ಗಾಳಿಗೆ ಎದುರಾದ ವಿಸ್ತೀರ್ಣ {A} cm² (ಚದರ ಸೆಂಟಿಮೀಟರ್), ಅದರ ಆಕಾರ ಸಂಖ್ಯೆ {cd} (ದೊಡ್ಡದು = ಹೆಚ್ಚು ಗಾಳಿ ಹಿಡಿಯುತ್ತದೆ).","sw.idea":"ಗುರುತ್ವ ಅದನ್ನು ಕೆಳಕ್ಕೆ ಎಳೆಯುತ್ತದೆ (ಅದರ <b>ತೂಕ</b>); ಗಾಳಿ ಹಿಂದಕ್ಕೆ ತಳ್ಳುತ್ತದೆ (<b>ಗಾಳಿಯ ಪ್ರತಿರೋಧ</b>), ವೇಗವಾಗಿ ಬಿದ್ದಷ್ಟೂ ಬಲವಾಗಿ.","sw.weight":"ತೂಕ = kg ಯಲ್ಲಿ ದ್ರವ್ಯರಾಶಿ × 9.8 = {mk} × 9.8 = <b>{W} N</b> (ನ್ಯೂಟನ್: ಬಲದ ಏಕಮಾನ).","sw.vt":"ಗಾಳಿಯ ಪ್ರತಿರೋಧ ತೂಕದಷ್ಟು ಬೆಳೆಯುವವರೆಗೆ ಇದು ವೇಗ ಹೆಚ್ಚಿಸಿಕೊಳ್ಳುತ್ತದೆ. ನಂತರ ಬಲಗಳು <b>ಸಮತೋಲನ</b>ಗೊಳ್ಳುತ್ತವೆ, ವೇಗ ಹೆಚ್ಚುವುದು ನಿಲ್ಲುತ್ತದೆ: ಅದೇ <b>ಟರ್ಮಿನಲ್ ವೇಗ</b>, ಇಲ್ಲಿ <b>{vt} m/s</b> ({kmh} km/h). ಸುಮಾರು {t} s ನಂತರ ಅದು ಆ ವೇಗದ ಹತ್ತಿರ ಬರುತ್ತದೆ.","sw.x_skydiver":"ಪ್ಯಾರಾಚೂಟ್ ತೆರೆದರೆ ವಿಸ್ತೀರ್ಣ ತುಂಬಾ ದೊಡ್ಡದಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಸಮತೋಲನ ಸುರಕ್ಷಿತ, ನಿಧಾನ ವೇಗದಲ್ಲಿ ಬರುತ್ತದೆ.","sw.x_raindrop":"ಅದಕ್ಕೇ ಮಳೆ ನಮಗೆ ಅಪಾಯಕಾರಿ ವೇಗದಲ್ಲಿ ಬಡಿಯುವುದಿಲ್ಲ.","sw.x_leaf":"ಸಣ್ಣ ಕಲ್ಲಿಗೆ ಅದರ ತೂಕಕ್ಕೆ ಹೋಲಿಸಿದರೆ ವಿಸ್ತೀರ್ಣ ತುಂಬಾ ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಅದು ಎಲೆಗಿಂತ ತುಂಬಾ ವೇಗವಾಗಿ ಬೀಳುತ್ತದೆ. ಗಾಳಿಯೇ ಇಲ್ಲದಿದ್ದರೆ ಎರಡೂ ಒಟ್ಟಿಗೆ ಬೀಳುತ್ತವೆ.","sw.x_shuttle":"ಅದರ ಗರಿಗಳು ಅದರ ಪುಟ್ಟ ತೂಕಕ್ಕೆ ತುಂಬಾ ಗಾಳಿ ಹಿಡಿಯುತ್ತವೆ, ಆದ್ದರಿಂದ ವೇಗದ ಸ್ಮ್ಯಾಶ್ ಕೂಡ ಬೇಗ ನಿಧಾನವಾಗುತ್ತದೆ.","sw.whatIf":"({ms} ನಿಜವಾದ ವ್ಯಕ್ತಿಯ ದ್ರವ್ಯರಾಶಿ ಅಲ್ಲ: ಕೇವಲ ಒಂದು ಕಲ್ಪನೆ.)","sw.try":"ಮಾಡಿ ನೋಡು: ವಿಸ್ತೀರ್ಣವನ್ನು 4 ಪಟ್ಟು ಮಾಡಿ, ಟರ್ಮಿನಲ್ ವೇಗ ಅರ್ಧವಾಗುವುದನ್ನು ನೋಡು.",
  "name":"ಗಾಳಿಯ ಪ್ರತಿರೋಧ ಮತ್ತು ಟರ್ಮಿನಲ್ ವೇಗ",
  "fsub":"ಗಾಳಿಯ ಪ್ರತಿರೋಧ ½ρC·A·v² ಜವದೊಂದಿಗೆ ಹೆಚ್ಚಿ ತೂಕ mg ಗೆ ಸಮವಾಗುತ್ತದೆ: ಆಗ ಜವ v_t ನಲ್ಲಿ ಸ್ಥಿರವಾಗುತ್ತದೆ",
  "idea":"ಎಷ್ಟು ವೇಗವಾಗಿ ಬೀಳುತ್ತೀರೋ ಗಾಳಿ ಅಷ್ಟು ಹೆಚ್ಚು ಹಿಂದಕ್ಕೆ ತಳ್ಳುತ್ತದೆ. ಗಾಳಿಯ ತಳ್ಳುವಿಕೆ ತೂಕಕ್ಕೆ ಸಮವಾದಾಗ ಬಲಗಳು ಸಮತೋಲನಗೊಂಡು ಜವ ಹೆಚ್ಚುವುದು ನಿಲ್ಲುತ್ತದೆ: ಅದೇ ಟರ್ಮಿನಲ್ ವೇಗ.",
  "p.m":"ದ್ರವ್ಯರಾಶಿ m","p.A":"ಗಾಳಿಗೆ ಎದುರಾದ ವಿಸ್ತೀರ್ಣ A","p.Cd":"ಪ್ರತಿರೋಧ ಗುಣಾಂಕ C (ಆಕಾರ)",
  "ex.skydiver":"🪂 ಸ್ಕೈಡೈವರ್ ಮತ್ತು ಪ್ಯಾರಾಚೂಟ್","ex.raindrop":"🌧️ ಮಳೆಹನಿ","ex.leaf":"🍂 ಬೀಳುವ ಎಲೆ ಮತ್ತು ಕಲ್ಲು","ex.shuttle":"🏸 ಶಟಲ್ ಕಾಕ್",
  "v.W":"ತೂಕ W = mg","v.A":"ವಿಸ್ತೀರ್ಣ A","v.k":"ಪ್ರತಿರೋಧ ಸ್ಥಿರಾಂಕ k = ½ρCA","v.vt":"ಟರ್ಮಿನಲ್ ವೇಗ v_t","v.t95":"v_t ಯ 95 % ತಲುಪುವ ಸಮಯ","v.d95":"ಅಷ್ಟರಲ್ಲಿ ಬಿದ್ದ ದೂರ",
  "t1":"ತೂಕ = {W} N. ಗಾಳಿಯ ಪ್ರತಿರೋಧ ಜವದೊಂದಿಗೆ ಹೆಚ್ಚಿ v = {vt} m/s ({kmh} km/h) ನಲ್ಲಿ ತೂಕಕ್ಕೆ ಸಮವಾಗುತ್ತದೆ: ಅದೇ ಟರ್ಮಿನಲ್ ವೇಗ.",
  "t2":"{vt} m/s ನಲ್ಲಿ ಬಲಗಳು ಸಮತೋಲನದಲ್ಲಿವೆ, ಆದ್ದರಿಂದ ವೇಗೋತ್ಕರ್ಷ ಸೊನ್ನೆ, ಜವ ಬದಲಾಗುವುದಿಲ್ಲ. ಅದರ 95 % ತಲುಪಲು ಸುಮಾರು {t} s ಬೇಕು.",
  "t3":"ಕೇಳಿ: ದೊಡ್ಡ ವಿಸ್ತೀರ್ಣ ಬೀಳುವುದನ್ನು ಏಕೆ ನಿಧಾನಗೊಳಿಸುತ್ತದೆ? (ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಹೆಚ್ಚು ಗಾಳಿಯನ್ನು ಸರಿಸಬೇಕು.) ನಾಲ್ಕು ಪಟ್ಟು ವಿಸ್ತೀರ್ಣದಲ್ಲಿ v_t ಅರ್ಧವಾಗಿ {v4} m/s.",
  "t4.skydiver":"ಪ್ಯಾರಾಚೂಟ್ ತೆರೆದರೆ (ಸುಮಾರು 30 m², C = 1.5) ಗಾಳಿಯ ಪ್ರತಿರೋಧ ತುಂಬಾ ಹೆಚ್ಚಿ v_t ಸುಮಾರು {vp} m/s ಗೆ ಇಳಿಯುತ್ತದೆ, ಇಳಿಯಲು ಸುರಕ್ಷಿತ.",
  "t4.raindrop":"ಮಳೆಹನಿಗಳು ಬೇಗನೆ ಟರ್ಮಿನಲ್ ವೇಗ ತಲುಪುತ್ತವೆ: ದೊಡ್ಡ ಹನಿಗಳು ಸುಮಾರು 9 m/s, ತುಂತುರು 1–2 m/s ನಲ್ಲಿ ಬೀಳುತ್ತದೆ. ಗಾಳಿ ಇಲ್ಲದಿದ್ದರೆ ಅವು ತುಂಬಾ ವೇಗವಾಗಿ ನೆಲಕ್ಕೆ ಬಡಿಯುತ್ತಿದ್ದವು.",
  "t4.leaf":"ಸಣ್ಣ ಕಲ್ಲು ಸುಮಾರು {vs} m/s ವರೆಗೆ ಜವದಲ್ಲಿ ಬೀಳುವುದರಿಂದ ಎಲೆಗಿಂತ ಬಹಳ ಮೊದಲೇ ನೆಲ ತಲುಪುತ್ತದೆ. ನಿರ್ವಾತ ನಳಿಕೆಯಲ್ಲಿ ಎಲೆ ಮತ್ತು ಕಲ್ಲು ಒಟ್ಟಿಗೆ ಬೀಳುತ್ತವೆ.",
  "t4.shuttle":"ಗರಿಗಳಿಂದಾಗಿ ಹಗುರ ಶಟಲ್ ಕಾಕ್ ಮೇಲೆ ಗಾಳಿಯ ಪ್ರತಿರೋಧ ಹೆಚ್ಚು: ವೇಗದ ಸ್ಮ್ಯಾಶ್ ನಂತರವೂ ಅದು ಬೇಗನೆ ಸುಮಾರು {vt} m/s ಗೆ ಇಳಿಯುತ್ತದೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: ದ್ರವ್ಯರಾಶಿ {m} kg, ವಿಸ್ತೀರ್ಣ {A} m², ಪ್ರತಿರೋಧ ಗುಣಾಂಕ {Cd}, ಗಾಳಿಯ ಸಾಂದ್ರತೆ 1.2 kg/m³. ಟರ್ಮಿನಲ್ ವೇಗ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"{m} kg ಸ್ಕೈಡೈವರ್ ಸ್ಥಿರ ಟರ್ಮಿನಲ್ ವೇಗದಲ್ಲಿ ಬೀಳುತ್ತಿದ್ದಾನೆ. ಅವನ ಮೇಲಿನ ಗಾಳಿಯ ಪ್ರತಿರೋಧ ಬಲ ಎಷ್ಟು? (g = 9.8 m/s²)",
  "s2":"ಟರ್ಮಿನಲ್ ವೇಗದಲ್ಲಿ ಗಾಳಿಯ ಪ್ರತಿರೋಧ = ತೂಕ",
  "q3":"ಬೀಳುವ ವಸ್ತುವಿನ ಮೇಲೆ ಗಾಳಿಯ ಪ್ರತಿರೋಧ F = k·v², k = {k} kg/m. ಅದರ ತೂಕ {W} N. ಟರ್ಮಿನಲ್ ವೇಗ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"ಒಬ್ಬ ಸ್ಕೈಡೈವರ್‌ನ ಟರ್ಮಿನಲ್ ವೇಗ {v} m/s. ಪ್ಯಾರಾಚೂಟ್ ವಿಸ್ತೀರ್ಣವನ್ನು {f} ಪಟ್ಟು ಮಾಡುತ್ತದೆ (ಆಕಾರ ಅದೇ). ಹೊಸ ಟರ್ಮಿನಲ್ ವೇಗ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s4":"v_t ∝ 1 ÷ √A",
  "und.A":"ವಿಸ್ತೀರ್ಣ {A}","und.chute":"ಪ್ಯಾರಾಚೂಟ್ ತೆರೆದಿದೆ: A = 30 m², C = 1.5",
  "c.drag":"ಗಾಳಿಯ ಪ್ರತಿರೋಧ","c.bal":"ಬಲಗಳು ಸಮತೋಲನ: ಸ್ಥಿರ ಜವ","c.noair":"ಗಾಳಿ ಇಲ್ಲದಿದ್ದರೆ: v = gt","c.time":"ಸಮಯ","c.speed":"ಜವ (m/s)","c.stone":"ಕಲ್ಲು: {v} m/s ವರೆಗೆ"
 }
},
kw:{
  en:{law:["terminal velocity","terminal speed","air resistance","drag force","air drag","drag coefficient"],
    ex:{skydiver:["skydiv","parachut"],raindrop:["raindrop","rain drop","drizzle"],leaf:["leaf","leaves"],shuttle:["shuttlecock","shuttle","badminton"]},
    param:{m:["mass"],A:["area"],Cd:["coefficient"]},tb:["terminal velocity","terminal speed","air resistance","drag force","air drag","drag coefficient","raindrop","shuttlecock","falling leaf","parachute opens","parachute open"],
    chute:["parachute opens","parachute open","opens the parachute","opens his parachute","opens her parachute","with a parachute","with the parachute"]},
  es:{law:["velocidad terminal","velocidad límite","resistencia del aire","fuerza de arrastre","coeficiente de arrastre"],
    ex:{skydiver:["paracaidista","paracaídas"],raindrop:["gota de lluvia","gotas de lluvia","llovizna"],leaf:["hoja"],shuttle:["volante de bádminton","bádminton"]},
    param:{m:["masa"],A:["área"],Cd:["coeficiente"]},tb:["velocidad terminal","velocidad límite","resistencia del aire","fuerza de arrastre","gota de lluvia","volante de bádminton","hoja que cae","se abre el paracaídas"],
    chute:["se abre el paracaídas","abre el paracaídas","paracaídas abierto","con paracaídas"]},
  hi:{law:["सीमांत वेग","टर्मिनल वेग","वायु प्रतिरोध","हवा का प्रतिरोध","कर्षण गुणांक"],
    ex:{skydiver:["स्काइडाइवर","पैराशूट"],raindrop:["बारिश की बूंद","बारिश की बूँद","वर्षा की बूंद"],leaf:["पत्ती","पत्ता"],shuttle:["शटलकॉक","शटल","बैडमिंटन"]},
    param:{m:["द्रव्यमान"],A:["क्षेत्रफल"],Cd:["गुणांक"]},tb:["सीमांत वेग","टर्मिनल वेग","वायु प्रतिरोध","हवा का प्रतिरोध","बारिश की बूंद","बारिश की बूँद","शटलकॉक","गिरती पत्ती","पैराशूट खुल"],
    chute:["पैराशूट खुल","पैराशूट के साथ"]},
  te:{law:["అంత్య వేగం","టెర్మినల్ వేగం","గాలి నిరోధం","గాలి నిరోధ"],
    ex:{skydiver:["స్కైడైవర్","పారాచూట్"],raindrop:["వాన చినుకు","వర్షపు చినుకు","చినుకు"],leaf:["ఆకు"],shuttle:["షటిల్‌కాక్","షటిల్ కాక్","షటిల్","బ్యాడ్మింటన్"]},
    param:{m:["ద్రవ్యరాశి"],A:["వైశాల్యం"],Cd:["గుణకం"]},tb:["అంత్య వేగం","టెర్మినల్ వేగం","గాలి నిరోధ","వాన చినుకు","వర్షపు చినుకు","షటిల్‌కాక్","రాలే ఆకు","పారాచూట్ తెరు"],
    chute:["పారాచూట్ తెరు","పారాచూట్‌తో"]},
  ta:{law:["முற்று திசைவேகம்","முடிவுத் திசைவேகம்","காற்றுத் தடை","காற்றின் தடை","இழுவைக் குணகம்"],
    ex:{skydiver:["ஸ்கைடைவர்","வான்குடை","பாராசூட்"],raindrop:["மழைத்துளி","மழைத் துளி"],leaf:["இலை"],shuttle:["இறகுப்பந்து","ஷட்டில்","பூப்பந்து"]},
    param:{m:["நிறை"],A:["பரப்பு"],Cd:["குணகம்"]},tb:["முற்று திசைவேகம்","முடிவுத் திசைவேகம்","காற்றுத் தடை","காற்றின் தடை","மழைத்துளி","இறகுப்பந்து","விழும் இலை","வான்குடை திற"],
    chute:["வான்குடை திற","பாராசூட் திற"]},
  kn:{law:["ಟರ್ಮಿನಲ್ ವೇಗ","ಅಂತ್ಯ ವೇಗ","ಗಾಳಿಯ ಪ್ರತಿರೋಧ","ಪ್ರತಿರೋಧ ಗುಣಾಂಕ"],
    ex:{skydiver:["ಸ್ಕೈಡೈವರ್","ಪ್ಯಾರಾಚೂಟ್"],raindrop:["ಮಳೆಹನಿ","ಮಳೆ ಹನಿ"],leaf:["ಎಲೆ"],shuttle:["ಶಟಲ್","ಬ್ಯಾಡ್ಮಿಂಟನ್"]},
    param:{m:["ದ್ರವ್ಯರಾಶಿ"],A:["ವಿಸ್ತೀರ್ಣ"],Cd:["ಗುಣಾಂಕ"]},tb:["ಟರ್ಮಿನಲ್ ವೇಗ","ಅಂತ್ಯ ವೇಗ","ಗಾಳಿಯ ಪ್ರತಿರೋಧ","ಮಳೆಹನಿ","ಶಟಲ್ ಕಾಕ್","ಬೀಳುವ ಎಲೆ","ಪ್ಯಾರಾಚೂಟ್ ತೆರೆ"],
    chute:["ಪ್ಯಾರಾಚೂಟ್ ತೆರೆ"]}
}
});
})(window.TB);
