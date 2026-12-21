// Polar Curves & Polar Area — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing
// and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,pick}=TB;
const ID='polar', tx=TB.tr(ID);
const P=['r = a cos(kθ)','r = b + a cos θ','r = 2a cos θ','r = aθ'], cv=v=>Math.max(0,P.indexOf(v));
const simpson=(g,a,b,N=240)=>{ if(b<=a) return 0; const h=(b-a)/N; let s=g(a)+g(b); for(let i=1;i<N;i++) s+=g(a+i*h)*(i%2?4:2); return s*h/3; };
const RF=(k,p)=>k===0?[th=>p.a*Math.cos(p.k*th),th=>-p.a*p.k*Math.sin(p.k*th)]:k===1?[th=>p.b+p.a*Math.cos(th),th=>-p.a*Math.sin(th)]:k===2?[th=>2*p.a*Math.cos(th),th=>-2*p.a*Math.sin(th)]:[th=>p.a*th,th=>p.a];
TB.topic({
id:ID, subj:'math', ord:144, short:"x = r cos θ, y = r sin θ",
hint:["angle"],
route:[{re:'polar (coordinates?|curves?|graphs?|equations?|area|plot|grid)|rose curve|cardioid|lima[cç]on|archimedean spiral|r\\s*=\\s*\\d*\\.?\\d*\\s*(cos|sin)\\s*\\(?\\s*\\d*\\s*θ|coordenadas polares|curvas? polar(es)?|cardioide|rosa polar',kw:'plw',s:30}],
formula:'A = ½∫ r² dθ,  dy/dx = (r′ sin θ + r cos θ) ÷ (r′ cos θ − r sin θ)',
params:{ cv:{l:'p.cv',choice:P}, a:{l:'p.a',u:'',min:0.5,max:10,step:0.5}, b:{l:'p.b',u:'',min:0,max:10,step:0.5}, k:{l:'p.k',u:'',min:1,max:8,step:1}, th:{l:'p.th',u:'°',min:0,max:720,step:1,kind:'angle'} },
examples:[
  {id:'flower',set:{cv:P[0],a:4,b:0,k:3,th:60}},
  {id:'mic',set:{cv:P[1],a:3,b:3,k:1,th:90}},
  {id:'radar',set:{cv:P[2],a:3,b:0,k:1,th:30}},
  {id:'coil',set:{cv:P[3],a:0.5,b:0,k:1,th:540}}
],
calc(p){ const k=cv(p.cv), [f,fd]=RF(k,p), th=p.th*RAD, r=f(th), rd=fd(th), x=r*Math.cos(th), y=r*Math.sin(th);
  const num=rd*Math.sin(th)+r*Math.cos(th), den=rd*Math.cos(th)-r*Math.sin(th), vert=Math.abs(den)<1e-9, slope=vert?Infinity:num/den;
  const swept=0.5*simpson(t=>f(t)*f(t),0,th);
  const full=k===0?(p.k%2?Math.PI*p.a*p.a/4:Math.PI*p.a*p.a/2):k===1?Math.PI*(p.b*p.b+p.a*p.a/2):k===2?Math.PI*p.a*p.a:0.5*p.a*p.a*Math.pow(2*Math.PI,3)/3;
  return {k,f,r,rd,x,y,vert,slope,swept,full,th}; },
vals(p,r,ex){ return [['θ',fmt(p.th)+'°'],['r',fmt(r.r,4)],['(x, y)','('+fmt(r.x,3)+', '+fmt(r.y,3)+')'],['dr/dθ',fmt(r.rd,4)],['dy/dx',r.vert?'∞':fmt(r.slope,4)],[tx('v.sw'),fmt(r.swept,4)],[tx('v.full.'+r.k),fmt(r.full,4)]]; },
simple(p,r,ex){ const k=r.k, M=(v,d)=>fmt(v,d).replace(/^-/,'−'), th=fmt(p.th), a=fmt(p.a), out=[];
  out.push({flower:`A flower is drawn with a "rose" curve.`,mic:`A microphone hears some directions better than others; its pickup pattern is a curve.`,radar:`A radar screen shows where things are by distance and angle.`,coil:`A coiled garden hose lies in a spiral.`}[ex.id]
    +` The rule on the board is ${P[k]} with a = ${a}${k===0?`, k = ${p.k}`:k===1?`, b = ${fmt(p.b)}`:''}.`);
  out.push(`<b>Polar</b> coordinates describe a point by how far it is from the centre (r) and which way it points (the angle θ), like radar.`);
  out.push(`At θ = ${th}°: r = ${M(r.r,3)}. Across x = r × cos θ = ${M(r.x,2)}, up y = r × sin θ = ${M(r.y,2)}.${r.r<-1e-9?' (r is negative, so the point is drawn on the opposite side.)':''}`);
  out.push(k===0?`This rose has ${p.k%2?p.k:2*p.k} petals (k odd gives k petals, k even gives 2k). Shaded area so far: ${fmt(r.swept,2)}; all petals: <b>${fmt(r.full,2)}</b>.`
    :k===1?(Math.abs(p.b-p.a)<1e-9?`b = a makes a <b>heart shape</b> (cardioid): it hears nothing from straight behind.`:p.b<p.a?`b is less than a, so there is a small inner loop.`:`b is more than a, so the shape never reaches the centre.`)+` Shaded area so far: ${fmt(r.swept,2)}.`
    :k===2?`This is a circle through the centre, of diameter 2 × ${a}. Its area is π × ${a}² = <b>${fmt(r.full,2)}</b>.`
    :`r = a × θ: each full turn moves out by the same amount, so the coils are evenly spaced. Shaded area so far: ${fmt(r.swept,2)}.`);
  out.push(`Try it: move the angle θ and watch the gold point trace the curve and the yellow area grow.`);
  return out; },
talk(p,r,ex){ const o={th:fmt(p.th),r:fmt(r.r,4),x:fmt(r.x,3),y:fmt(r.y,3),s:r.vert?'∞':fmt(r.slope,4),A:fmt(r.swept,4),F:fmt(r.full,4),a:fmt(p.a),b:fmt(p.b),k:p.k,n:p.k%2?p.k:2*p.k,neg:r.r<0?tx('neg'):''};
  const t2=r.k===1?tx(p.b>p.a?'t2.1a':p.b===p.a?'t2.1b':'t2.1c',o):tx('t2.'+r.k,o);
  return [tx('t1',o),t2,tx('t3',o),tx('t4.'+ex.id),tx('t5')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); c.save(); const fin=t>=999, k=r.k, f=r.f, cx=300, cy=270, Tm=k===3?Math.max(r.th,2*Math.PI):2*Math.PI;
  let Rm=0.5; for(let i=0;i<=360;i++){ Rm=Math.max(Rm,Math.abs(f(Tm*i/360))); } const sc=220/Rm;
  // polar grid
  c.strokeStyle=THEME.grid.replace('0.06','0.22'); c.lineWidth=1; for(let i=1;i<=4;i++){ c.beginPath(); c.arc(cx,cy,55*i,0,7); c.stroke(); }
  for(let i=0;i<12;i++){ const a=i*Math.PI/6; c.beginPath(); c.moveTo(cx,cy); c.lineTo(cx+225*Math.cos(a),cy-225*Math.sin(a)); c.stroke(); }
  label(c,'0°',cx+238,cy,THEME.muted,12); label(c,'90°',cx,cy-238,THEME.muted,12); label(c,fmt(Rm*0.25,2),cx+55,cy+12,THEME.muted,11);
  // swept area up to the animated angle
  const ta=fin?r.th:r.th*clamp(((t%6)/6)*1.2,0,1);
  c.fillStyle='rgba(255,201,77,0.35)'; c.beginPath(); c.moveTo(cx,cy); const ns=Math.max(2,Math.ceil(ta/0.02)); for(let i=0;i<=ns;i++){ const a=ta*i/ns, rr_=f(a); c.lineTo(cx+rr_*sc*Math.cos(a),cy-rr_*sc*Math.sin(a)); } c.closePath(); c.fill();
  // curve
  c.strokeStyle=ex.id==='flower'?'#ec407a':THEME.vel; c.lineWidth=3; c.beginPath(); for(let i=0;i<=720;i++){ const a=Tm*i/720, rr_=f(a), X=cx+rr_*sc*Math.cos(a), Y=cy-rr_*sc*Math.sin(a); i?c.lineTo(X,Y):c.moveTo(X,Y); } c.stroke();
  if(ex.id==='mic'){ c.fillStyle='#78909c'; rr(c,cx-10,cy-30,20,46,8); c.fill(); }
  if(ex.id==='radar'){ const sw=fin?r.th:(t*1.2)%(2*Math.PI); c.strokeStyle='rgba(61,220,151,0.6)'; c.lineWidth=3; c.beginPath(); c.moveTo(cx,cy); c.lineTo(cx+225*Math.cos(sw),cy-225*Math.sin(sw)); c.stroke(); }
  // the point at θ, its ray, and the tangent
  const X=cx+r.x*sc, Y=cy-r.y*sc; c.strokeStyle=THEME.force; c.lineWidth=2.5; c.beginPath(); c.moveTo(cx,cy); c.lineTo(X,Y); c.stroke();
  if(!r.vert){ const L=70/Math.sqrt(1+r.slope*r.slope); c.strokeStyle=THEME.good; c.setLineDash([5,4]); c.beginPath(); c.moveTo(X-L,Y+L*r.slope); c.lineTo(X+L,Y-L*r.slope); c.stroke(); c.setLineDash([]); }
  c.fillStyle=THEME.gold; c.beginPath(); c.arc(X,Y,8,0,7); c.fill();
  label(c,'(r, θ) = ('+fmt(r.r,3)+', '+fmt(p.th)+'°)',clamp(X,90,520),clamp(Y-26,20,520),THEME.gold,14);
  readout(c,[P[k],'r = '+fmt(r.r,4),'x = r cos θ = '+fmt(r.x,3),'y = r sin θ = '+fmt(r.y,3),'dy/dx = '+(r.vert?'∞':fmt(r.slope,4)),'½∫ r² dθ (0 → θ) = '+fmt(r.swept,4)],W-380,30);
  c.restore(); },
problems(p,r,ex){ const th=fmt(p.th);
  const cur={from:true,q:tx('q1',{f:P[r.k],a:fmt(p.a),b:fmt(p.b),k:p.k,th}),steps:[`r = ${fmt(r.r,4)}`,`x = ${fmt(r.r,4)} cos ${th}° = ${fmt(r.x,3)},  y = ${fmt(r.r,4)} sin ${th}° = ${fmt(r.y,3)}`,`A = ½∫ r² dθ  (0 → ${th}°) = ${fmt(r.swept,4)}`],ans:`(${fmt(r.x,3)}, ${fmt(r.y,3)}); A = ${fmt(r.swept,4)}`};
  const r2=pick([2,4,6,8,10]), t2=pick([30,45,60,120,135,150]);
  const q2={q:tx('q2',{r:r2,t:t2}),steps:[`x = ${r2} cos ${t2}° = ${fmt(r2*Math.cos(t2*RAD),4)}`,`y = ${r2} sin ${t2}° = ${fmt(r2*Math.sin(t2*RAD),4)}`],ans:`(${fmt(r2*Math.cos(t2*RAD),4)}, ${fmt(r2*Math.sin(t2*RAD),4)})`};
  const [x3,y3]=pick([[3,4],[5,12],[-6,8],[8,-15],[-7,-24]]), r3=Math.hypot(x3,y3), a3=(Math.atan2(y3,x3)/RAD+360)%360;
  const q3={q:tx('q3',{x:x3,y:y3}),steps:[`r = √(${x3}² + ${y3}²) = ${r3}`,`tan θ = ${y3} ÷ ${x3}`,tx('s3c',{t:fmt(a3,2)})],ans:`(${r3}, ${fmt(a3,2)}°)`};
  const a4=pick([2,3,4,5,6]), k4=pick([2,3,4,5]);
  const q4={q:tx('q4',{a:a4,k:k4}),steps:[`θ: −π/${2*k4} → π/${2*k4}`,`A = ½∫ ${a4*a4} cos²(${k4}θ) dθ = π × ${a4*a4} ÷ ${4*k4}`],ans:`${fmt(Math.PI*a4*a4/(4*k4),4)}`};
  const a5=pick([1,2,3,4]);
  const q5={q:tx('q5',{a:a5}),steps:[`A = ½∫ ${a5*a5}(1 + cos θ)² dθ  (0 → 2π)`,`= ½ × ${a5*a5} × (2π + 0 + π) = 3π × ${a5*a5} ÷ 2`],ans:`${fmt(1.5*Math.PI*a5*a5,4)}`};
  return [cur,q2,q3,q4,q5]; },
parse(q,nums,setP,x){ const low=x.raw.toLowerCase().replace(/−/g,'-').replace(/theta/g,'θ');
  const used=v=>nums.forEach(n=>{ if(n.v===v) n.kind='used'; });
  let m=low.match(/r\s*=\s*(\d+(?:\.\d+)?)?\s*(?:cos|sin)\s*\(?\s*(\d+)?\s*θ/); if(m){ const a=m[1]?+m[1]:1, k=m[2]?+m[2]:1; setP('cv',P[0],'r = a cos(kθ)'); setP('a',a,'a = '+a); setP('k',k,'k = '+k); used(a); used(k); }
  m=low.match(/r\s*=\s*(\d+(?:\.\d+)?)\s*\+\s*(\d+(?:\.\d+)?)?\s*cos\s*θ/); if(m){ const b=+m[1], a=m[2]?+m[2]:1; setP('cv',P[1],'r = b + a cos θ'); setP('a',a,'a = '+a); setP('b',b,'b = '+b); used(a); used(b); }
  m=low.match(/r\s*=\s*(\d+(?:\.\d+)?)\s*θ/); if(m){ setP('cv',P[3],'r = aθ'); setP('a',+m[1],'a = '+m[1]); used(+m[1]); }
  const ang=x.byKind('angle').filter(n=>n.kind==='angle'); if(ang[0]){ setP('th',ang[0].v,'θ = '+fmt(ang[0].v)+'°'); ang[0].kind='used'; }
  const tm=low.match(/θ\s*=\s*(\d+(?:\.\d+)?)/); if(tm&&!ang[0]){ setP('th',+tm[1],'θ = '+tm[1]+'°'); used(+tm[1]); } },
tests:[
  ["en","polar curve: rose r = 4 cos 3θ, flower petals, point at θ = 60°","flower",{"cv":P[0],"a":4,"k":3,"th":60}],
  ["en","cardioid microphone pickup pattern r = 3 + 3 cos θ in polar coordinates, at 90°","mic",{"cv":P[1],"a":3,"b":3,"th":90}],
  ["en","radar screen: polar coordinates of a ship, polar graph r = 2a cos θ, θ = 30°","radar",{"cv":P[2],"th":30}],
  ["en","polar area swept by an archimedean spiral r = 0.5θ, a coiled garden hose","coil",{"cv":P[3],"a":0.5}],
  ["es","curva polar rosa r = 5 cos 2θ, pétalos de una flor","flower",{"a":5,"k":2}],
  ["es","coordenadas polares: micrófono cardioide r = 2 + 2 cos θ","mic",{"a":2,"b":2}],
  ["hi","ध्रुवीय निर्देशांक: गुलाब वक्र r = 3 cos 4θ, फूल","flower",{"a":3,"k":4}],
  ["hi","ध्रुवीय वक्र: रडार स्क्रीन, θ = 45°","radar",{"th":45}],
  ["te","ధ్రువ నిరూపకాలు: మైక్రోఫోన్ హృదయాభం r = 4 + 4 cos θ","mic",{"a":4,"b":4}],
  ["te","ధ్రువ వక్రం: చుట్టిన పైపు సర్పిలం r = 1θ","coil",{"cv":P[3],"a":1}],
  ["ta","துருவ ஆயத்தொலைவுகள்: ரோஜா வளைவரை r = 6 cos 5θ","flower",{"a":6,"k":5}],
  ["ta","துருவ வளைவரை: ரேடார் திரை, θ = 120°","radar",{"th":120}],
  ["kn","ಧ್ರುವ ನಿರ್ದೇಶಾಂಕಗಳು: ಮೈಕ್ರೊಫೋನ್ ಹೃದಯಾಕಾರ ವಕ್ರ, θ = 60°","mic",{"th":60}],
  ["kn","ಧ್ರುವ ವಕ್ರ: ಸುರುಳಿ ಪೈಪು r = 2θ","coil",{"cv":P[3],"a":2}]
],
i18n:{
 en:{
  "name":"Polar Curves & Polar Area",
  "fsub":"a point is (r, θ): distance and angle; x = r cos θ, y = r sin θ; area is ½∫ r² dθ because each thin slice is a sector",
  "idea":"Polar coordinates describe a point by how far it is from the origin (r) and its angle (θ). Equations like r = a cos(kθ) draw roses, cardioids and spirals that are hard to write as y = f(x). Area adds thin sectors ½r²·dθ, and the slope comes from x = r cos θ, y = r sin θ.",
  "p.cv":"curve","p.a":"a","p.b":"b (limaçon)","p.k":"k (petals)","p.th":"angle θ",
  "ex.flower":"🌸 Flower petals (rose curve)","ex.mic":"🎤 Microphone pickup pattern","ex.radar":"📡 Radar screen","ex.coil":"🌀 Coiled garden hose",
  "v.sw":"area swept 0 → θ","v.full.0":"area of all petals","v.full.1":"area over one turn","v.full.2":"area of the circle","v.full.3":"area of the first turn",
  "neg":" (r is negative, so the point is plotted on the opposite side)",
  "t1":"At θ = {th}° the curve has r = {r}, which is the point (x, y) = ({x}, {y}){neg}. The tangent there has slope dy/dx = {s}.",
  "t2.0":"r = {a} cos({k}θ) is a rose with {n} petals: k odd gives k petals, k even gives 2k. Each petal reaches out to r = {a}. All petals together enclose {F}.",
  "t2.1a":"b = {b} > a = {a}: a limaçon with a dimple or a smooth oval shape, never through the origin.",
  "t2.1b":"b = a = {a}: a cardioid (heart shape). It touches the origin at θ = 180°, where the microphone hears nothing from behind.",
  "t2.1c":"b = {b} < a = {a}: the limaçon has an inner loop, because r becomes negative for some angles.",
  "t2.2":"r = 2a cos θ is a circle of diameter 2a = {a} × 2 through the origin. It is traced once as θ goes from 0° to 180°, area πa² = {F}.",
  "t2.3":"r = aθ is an Archimedean spiral: each full turn moves out by 2πa, so the coils are evenly spaced.",
  "t3":"The yellow region is the area swept from θ = 0 to {th}°: A = ½∫ r² dθ = {A}. Ask: why ½r²dθ? (A thin slice is a sector of a circle of radius r.)",
  "t4.flower":"Many flowers and the blades of fans have rose-like symmetry; designers use r = a cos(kθ) to draw them.",
  "t4.mic":"Cardioid microphones pick up sound from the front and almost nothing from behind — used on stages and in classrooms.",
  "t4.radar":"Radar and sonar give positions as distance and bearing (r, θ); air traffic control converts them to x and y.",
  "t4.coil":"Rolled hoses, tape rolls and some galaxies follow spirals; the evenly spaced Archimedean spiral comes from r = aθ.",
  "t5":"Slope of a polar curve: dy/dx = (r′ sin θ + r cos θ) ÷ (r′ cos θ − r sin θ), from differentiating x = r cos θ and y = r sin θ with respect to θ.",
  "q1":"On the board: {f} with a = {a}, b = {b}, k = {k}. At θ = {th}°, find the point (x, y) and the area swept from θ = 0°.",
  "q2":"Convert the polar point (r, θ) = ({r}, {t}°) to (x, y).",
  "q3":"Convert the point (x, y) = ({x}, {y}) to polar form (r, θ) with 0° ≤ θ < 360°.",
  "s3c":"Choose the quadrant from the signs of x and y: θ = {t}°.",
  "q4":"Find the area of one petal of r = {a} cos({k}θ).",
  "q5":"Find the area inside the cardioid r = {a}(1 + cos θ)."
 },
 es:{
  "name":"Curvas polares y área polar",
  "fsub":"un punto es (r, θ): distancia y ángulo; x = r cos θ, y = r sin θ; el área es ½∫ r² dθ porque cada rebanada fina es un sector",
  "idea":"Las coordenadas polares describen un punto por su distancia al origen (r) y su ángulo (θ). Ecuaciones como r = a cos(kθ) dibujan rosas, cardioides y espirales difíciles de escribir como y = f(x). El área suma sectores finos ½r²·dθ y la pendiente sale de x = r cos θ, y = r sin θ.",
  "p.cv":"curva","p.a":"a","p.b":"b (caracol)","p.k":"k (pétalos)","p.th":"ángulo θ",
  "ex.flower":"🌸 Pétalos de flor (rosa polar)","ex.mic":"🎤 Patrón de un micrófono","ex.radar":"📡 Pantalla de radar","ex.coil":"🌀 Manguera enrollada",
  "v.sw":"área barrida 0 → θ","v.full.0":"área de todos los pétalos","v.full.1":"área en una vuelta","v.full.2":"área del círculo","v.full.3":"área de la primera vuelta",
  "neg":" (r es negativo, así que el punto se dibuja en el lado opuesto)",
  "t1":"En θ = {th}° la curva tiene r = {r}, que es el punto (x, y) = ({x}, {y}){neg}. La tangente ahí tiene pendiente dy/dx = {s}.",
  "t2.0":"r = {a} cos({k}θ) es una rosa de {n} pétalos: k impar da k pétalos, k par da 2k. Cada pétalo llega a r = {a}. Todos juntos encierran {F}.",
  "t2.1a":"b = {b} > a = {a}: un caracol con hoyuelo u ovalado, que nunca pasa por el origen.",
  "t2.1b":"b = a = {a}: una cardioide (forma de corazón). Toca el origen en θ = 180°, donde el micrófono no oye nada por detrás.",
  "t2.1c":"b = {b} < a = {a}: el caracol tiene un lazo interior, porque r se vuelve negativo en algunos ángulos.",
  "t2.2":"r = 2a cos θ es una circunferencia de diámetro 2a = {a} × 2 que pasa por el origen. Se recorre una vez con θ de 0° a 180°; área πa² = {F}.",
  "t2.3":"r = aθ es una espiral de Arquímedes: cada vuelta avanza 2πa hacia fuera, así que las vueltas quedan igual de separadas.",
  "t3":"La región amarilla es el área barrida de θ = 0 a {th}°: A = ½∫ r² dθ = {A}. Pregunta: ¿por qué ½r²dθ? (Una rebanada fina es un sector de círculo de radio r.)",
  "t4.flower":"Muchas flores y las aspas de ventiladores tienen simetría de rosa; los diseñadores usan r = a cos(kθ) para dibujarlas.",
  "t4.mic":"Los micrófonos cardioides captan el sonido de frente y casi nada por detrás: se usan en escenarios y aulas.",
  "t4.radar":"Radar y sonar dan posiciones como distancia y rumbo (r, θ); el control aéreo las convierte a x e y.",
  "t4.coil":"Mangueras enrolladas, rollos de cinta y algunas galaxias siguen espirales; la espiral de Arquímedes, con vueltas igual de separadas, viene de r = aθ.",
  "t5":"Pendiente de una curva polar: dy/dx = (r′ sin θ + r cos θ) ÷ (r′ cos θ − r sin θ), al derivar x = r cos θ e y = r sin θ respecto de θ.",
  "q1":"En la pizarra: {f} con a = {a}, b = {b}, k = {k}. En θ = {th}°, halla el punto (x, y) y el área barrida desde θ = 0°.",
  "q2":"Convierte el punto polar (r, θ) = ({r}, {t}°) a (x, y).",
  "q3":"Convierte el punto (x, y) = ({x}, {y}) a forma polar (r, θ) con 0° ≤ θ < 360°.",
  "s3c":"Elige el cuadrante por los signos de x e y: θ = {t}°.",
  "q4":"Halla el área de un pétalo de r = {a} cos({k}θ).",
  "q5":"Halla el área dentro de la cardioide r = {a}(1 + cos θ)."
 },
 hi:{
  "name":"ध्रुवीय वक्र और ध्रुवीय क्षेत्रफल",
  "fsub":"एक बिंदु (r, θ) है: दूरी और कोण; x = r cos θ, y = r sin θ; क्षेत्रफल ½∫ r² dθ है क्योंकि हर पतला टुकड़ा एक त्रिज्यखंड है",
  "idea":"ध्रुवीय निर्देशांक किसी बिंदु को मूलबिंदु से दूरी (r) और कोण (θ) से बताते हैं। r = a cos(kθ) जैसे समीकरण गुलाब, हृदयाभ और सर्पिल बनाते हैं जिन्हें y = f(x) के रूप में लिखना कठिन है। क्षेत्रफल पतले त्रिज्यखंड ½r²·dθ जोड़ता है, और प्रवणता x = r cos θ, y = r sin θ से मिलती है।",
  "p.cv":"वक्र","p.a":"a","p.b":"b (लिमासों)","p.k":"k (पंखुड़ियाँ)","p.th":"कोण θ",
  "ex.flower":"🌸 फूल की पंखुड़ियाँ (गुलाब वक्र)","ex.mic":"🎤 माइक्रोफ़ोन का पैटर्न","ex.radar":"📡 रडार स्क्रीन","ex.coil":"🌀 लिपटा बगीचे का पाइप",
  "v.sw":"0 → θ तक घिरा क्षेत्रफल","v.full.0":"सभी पंखुड़ियों का क्षेत्रफल","v.full.1":"एक चक्कर में क्षेत्रफल","v.full.2":"वृत्त का क्षेत्रफल","v.full.3":"पहले चक्कर का क्षेत्रफल",
  "neg":" (r ऋणात्मक है, इसलिए बिंदु उल्टी ओर अंकित होता है)",
  "t1":"θ = {th}° पर वक्र का r = {r} है, यानी बिंदु (x, y) = ({x}, {y}){neg}। वहाँ स्पर्शरेखा की प्रवणता dy/dx = {s} है।",
  "t2.0":"r = {a} cos({k}θ) एक गुलाब है जिसमें {n} पंखुड़ियाँ हैं: k विषम तो k पंखुड़ियाँ, k सम तो 2k। हर पंखुड़ी r = {a} तक पहुँचती है। सब मिलकर {F} घेरती हैं।",
  "t2.1a":"b = {b} > a = {a}: गड्ढे वाला या अंडाकार लिमासों, जो मूलबिंदु से कभी नहीं गुज़रता।",
  "t2.1b":"b = a = {a}: हृदयाभ (दिल का आकार)। यह θ = 180° पर मूलबिंदु को छूता है, जहाँ माइक्रोफ़ोन पीछे से कुछ नहीं सुनता।",
  "t2.1c":"b = {b} < a = {a}: लिमासों में भीतरी फंदा है, क्योंकि कुछ कोणों पर r ऋणात्मक हो जाता है।",
  "t2.2":"r = 2a cos θ मूलबिंदु से गुज़रता 2a = {a} × 2 व्यास का वृत्त है। θ के 0° से 180° जाने पर यह एक बार बनता है, क्षेत्रफल πa² = {F}।",
  "t2.3":"r = aθ आर्किमिडीज़ सर्पिल है: हर पूरा चक्कर 2πa बाहर जाता है, इसलिए फेरे बराबर दूरी पर होते हैं।",
  "t3":"पीला भाग θ = 0 से {th}° तक घिरा क्षेत्रफल है: A = ½∫ r² dθ = {A}। पूछें: ½r²dθ क्यों? (पतला टुकड़ा r त्रिज्या वाले वृत्त का त्रिज्यखंड है।)",
  "t4.flower":"कई फूलों और पंखे की पत्तियों में गुलाब जैसी सममिति होती है; डिज़ाइनर इन्हें r = a cos(kθ) से बनाते हैं।",
  "t4.mic":"हृदयाभ माइक्रोफ़ोन सामने की ध्वनि पकड़ते हैं और पीछे की लगभग नहीं — मंच और कक्षाओं में उपयोग होते हैं।",
  "t4.radar":"रडार और सोनार स्थिति को दूरी और दिशा (r, θ) में देते हैं; हवाई यातायात नियंत्रण इन्हें x और y में बदलता है।",
  "t4.coil":"लिपटे पाइप, टेप के रोल और कुछ आकाशगंगाएँ सर्पिल बनाते हैं; बराबर दूरी वाला आर्किमिडीज़ सर्पिल r = aθ से आता है।",
  "t5":"ध्रुवीय वक्र की प्रवणता: dy/dx = (r′ sin θ + r cos θ) ÷ (r′ cos θ − r sin θ), x = r cos θ और y = r sin θ का θ के सापेक्ष अवकलन करके।",
  "q1":"बोर्ड पर: {f}, a = {a}, b = {b}, k = {k}। θ = {th}° पर बिंदु (x, y) और θ = 0° से घिरा क्षेत्रफल ज्ञात करें।",
  "q2":"ध्रुवीय बिंदु (r, θ) = ({r}, {t}°) को (x, y) में बदलें।",
  "q3":"बिंदु (x, y) = ({x}, {y}) को ध्रुवीय रूप (r, θ) में बदलें, 0° ≤ θ < 360°।",
  "s3c":"x और y के चिह्नों से चतुर्थांश चुनें: θ = {t}°।",
  "q4":"r = {a} cos({k}θ) की एक पंखुड़ी का क्षेत्रफल ज्ञात करें।",
  "q5":"हृदयाभ r = {a}(1 + cos θ) के भीतर का क्षेत्रफल ज्ञात करें।"
 },
 te:{
  "name":"ధ్రువ వక్రాలు, ధ్రువ వైశాల్యం",
  "fsub":"బిందువు (r, θ): దూరం, కోణం; x = r cos θ, y = r sin θ; ప్రతి పలుచని ముక్క ఒక సెక్టారు కాబట్టి వైశాల్యం ½∫ r² dθ",
  "idea":"ధ్రువ నిరూపకాలు బిందువును మూలబిందువు నుంచి దూరం (r), కోణం (θ) తో చెబుతాయి. r = a cos(kθ) లాంటి సమీకరణాలు గులాబీలు, హృదయాభాలు, సర్పిలాలు గీస్తాయి, వాటిని y = f(x) గా రాయడం కష్టం. వైశాల్యం పలుచని సెక్టార్లు ½r²·dθ ని కలుపుతుంది, వాలు x = r cos θ, y = r sin θ నుంచి వస్తుంది.",
  "p.cv":"వక్రం","p.a":"a","p.b":"b (లిమాసాన్)","p.k":"k (రేకులు)","p.th":"కోణం θ",
  "ex.flower":"🌸 పువ్వు రేకులు (గులాబీ వక్రం)","ex.mic":"🎤 మైక్రోఫోన్ గ్రహణ నమూనా","ex.radar":"📡 రాడార్ తెర","ex.coil":"🌀 చుట్టిన తోట పైపు",
  "v.sw":"0 → θ వరకు చుట్టిన వైశాల్యం","v.full.0":"అన్ని రేకుల వైశాల్యం","v.full.1":"ఒక చుట్టు వైశాల్యం","v.full.2":"వృత్త వైశాల్యం","v.full.3":"మొదటి చుట్టు వైశాల్యం",
  "neg":" (r ఋణం, కాబట్టి బిందువు ఎదురు వైపు గీయబడుతుంది)",
  "t1":"θ = {th}° వద్ద వక్రానికి r = {r}, అంటే బిందువు (x, y) = ({x}, {y}){neg}. అక్కడ స్పర్శరేఖ వాలు dy/dx = {s}.",
  "t2.0":"r = {a} cos({k}θ) అనేది {n} రేకుల గులాబీ: k బేసి అయితే k రేకులు, k సరి అయితే 2k. ప్రతి రేకు r = {a} వరకు చేరుతుంది. అన్నీ కలిసి {F} ఆవరిస్తాయి.",
  "t2.1a":"b = {b} > a = {a}: గుంట ఉన్న లేదా అండాకార లిమాసాన్, మూలబిందువు గుండా ఎప్పుడూ వెళ్లదు.",
  "t2.1b":"b = a = {a}: హృదయాభం (గుండె ఆకారం). θ = 180° వద్ద మూలబిందువును తాకుతుంది, అక్కడ మైక్రోఫోన్ వెనుక నుంచి ఏమీ వినదు.",
  "t2.1c":"b = {b} < a = {a}: కొన్ని కోణాల్లో r ఋణం అవుతుంది కాబట్టి లిమాసాన్‌కు లోపలి ఉచ్చు ఉంటుంది.",
  "t2.2":"r = 2a cos θ మూలబిందువు గుండా వెళ్లే 2a = {a} × 2 వ్యాసం ఉన్న వృత్తం. θ 0° నుంచి 180° వరకు వెళ్తే ఒకసారి గీయబడుతుంది, వైశాల్యం πa² = {F}.",
  "t2.3":"r = aθ ఆర్కిమెడిస్ సర్పిలం: ప్రతి పూర్తి చుట్టు 2πa బయటికి జరుగుతుంది, కాబట్టి చుట్లు సమాన దూరంలో ఉంటాయి.",
  "t3":"పసుపు ప్రాంతం θ = 0 నుంచి {th}° వరకు చుట్టిన వైశాల్యం: A = ½∫ r² dθ = {A}. అడగండి: ½r²dθ ఎందుకు? (పలుచని ముక్క r వ్యాసార్ధ వృత్తంలో సెక్టారు.)",
  "t4.flower":"చాలా పువ్వులు, ఫ్యాన్ రెక్కలకు గులాబీ లాంటి సౌష్ఠవం ఉంటుంది; రూపకర్తలు వాటిని r = a cos(kθ) తో గీస్తారు.",
  "t4.mic":"హృదయాభ మైక్రోఫోన్లు ముందు శబ్దాన్ని గ్రహిస్తాయి, వెనుకది దాదాపు గ్రహించవు — వేదికలు, తరగతుల్లో వాడతారు.",
  "t4.radar":"రాడార్, సోనార్ స్థానాన్ని దూరం, దిశ (r, θ) గా ఇస్తాయి; విమాన రాకపోకల నియంత్రణ వాటిని x, y గా మారుస్తుంది.",
  "t4.coil":"చుట్టిన పైపులు, టేపు రోల్స్, కొన్ని గెలాక్సీలు సర్పిలాలను అనుసరిస్తాయి; సమాన దూర ఆర్కిమెడిస్ సర్పిలం r = aθ నుంచి వస్తుంది.",
  "t5":"ధ్రువ వక్రం వాలు: dy/dx = (r′ sin θ + r cos θ) ÷ (r′ cos θ − r sin θ), x = r cos θ, y = r sin θ లను θ దృష్ట్యా అవకలనం చేసి.",
  "q1":"బోర్డుపై: {f}, a = {a}, b = {b}, k = {k}. θ = {th}° వద్ద బిందువు (x, y), θ = 0° నుంచి చుట్టిన వైశాల్యం కనుగొనండి.",
  "q2":"ధ్రువ బిందువు (r, θ) = ({r}, {t}°) ని (x, y) గా మార్చండి.",
  "q3":"బిందువు (x, y) = ({x}, {y}) ని ధ్రువ రూపం (r, θ) గా మార్చండి, 0° ≤ θ < 360°.",
  "s3c":"x, y గుర్తుల నుంచి పాదం ఎంచుకోండి: θ = {t}°.",
  "q4":"r = {a} cos({k}θ) లో ఒక రేకు వైశాల్యం కనుగొనండి.",
  "q5":"హృదయాభం r = {a}(1 + cos θ) లోపలి వైశాల్యం కనుగొనండి."
 },
 ta:{
  "name":"துருவ வளைவரைகளும் துருவப் பரப்பும்",
  "fsub":"ஒரு புள்ளி (r, θ): தூரமும் கோணமும்; x = r cos θ, y = r sin θ; ஒவ்வொரு மெல்லிய துண்டும் வட்டக்கோணப்பகுதி என்பதால் பரப்பு ½∫ r² dθ",
  "idea":"துருவ ஆயத்தொலைவுகள் ஒரு புள்ளியை ஆதியிலிருந்து தூரம் (r), கோணம் (θ) மூலம் விவரிக்கின்றன. r = a cos(kθ) போன்ற சமன்பாடுகள் ரோஜாக்கள், இதயவளைவுகள், சுருள்களை வரைகின்றன; அவற்றை y = f(x) ஆக எழுதுவது கடினம். பரப்பு மெல்லிய வட்டக்கோணப்பகுதிகள் ½r²·dθ ஐக் கூட்டுகிறது, சாய்வு x = r cos θ, y = r sin θ இலிருந்து வருகிறது.",
  "p.cv":"வளைவரை","p.a":"a","p.b":"b (லிமாசான்)","p.k":"k (இதழ்கள்)","p.th":"கோணம் θ",
  "ex.flower":"🌸 பூவின் இதழ்கள் (ரோஜா வளைவரை)","ex.mic":"🎤 ஒலிவாங்கியின் கேட்கும் வடிவம்","ex.radar":"📡 ரேடார் திரை","ex.coil":"🌀 சுருட்டிய தோட்டக் குழாய்",
  "v.sw":"0 → θ வரை வருடிய பரப்பு","v.full.0":"எல்லா இதழ்களின் பரப்பு","v.full.1":"ஒரு சுற்றின் பரப்பு","v.full.2":"வட்டத்தின் பரப்பு","v.full.3":"முதல் சுற்றின் பரப்பு",
  "neg":" (r குறை, எனவே புள்ளி எதிர்ப் பக்கத்தில் குறிக்கப்படும்)",
  "t1":"θ = {th}° இல் வளைவரைக்கு r = {r}, அதாவது புள்ளி (x, y) = ({x}, {y}){neg}. அங்கு தொடுகோட்டின் சாய்வு dy/dx = {s}.",
  "t2.0":"r = {a} cos({k}θ) என்பது {n} இதழ்கள் கொண்ட ரோஜா: k ஒற்றை எனில் k இதழ்கள், k இரட்டை எனில் 2k. ஒவ்வொரு இதழும் r = {a} வரை நீள்கிறது. அனைத்தும் சேர்ந்து {F} அடைக்கின்றன.",
  "t2.1a":"b = {b} > a = {a}: குழி கொண்ட அல்லது நீள்வட்ட லிமாசான், ஆதி வழியே ஒருபோதும் செல்லாது.",
  "t2.1b":"b = a = {a}: இதயவளைவு (இதய வடிவம்). θ = 180° இல் ஆதியைத் தொடுகிறது; அங்கே ஒலிவாங்கி பின்னாலிருந்து எதையும் கேட்காது.",
  "t2.1c":"b = {b} < a = {a}: சில கோணங்களில் r குறையாவதால் லிமாசானுக்கு உள் சுழல் உண்டு.",
  "t2.2":"r = 2a cos θ என்பது ஆதி வழியே செல்லும் 2a = {a} × 2 விட்டமுள்ள வட்டம். θ 0° முதல் 180° வரை செல்லும்போது ஒருமுறை வரையப்படுகிறது, பரப்பு πa² = {F}.",
  "t2.3":"r = aθ என்பது ஆர்க்கிமிடீஸ் சுருள்: ஒவ்வொரு முழுச் சுற்றும் 2πa வெளியே நகர்கிறது, எனவே சுருள்கள் சம இடைவெளியில் உள்ளன.",
  "t3":"மஞ்சள் பகுதி θ = 0 முதல் {th}° வரை வருடிய பரப்பு: A = ½∫ r² dθ = {A}. கேளுங்கள்: ஏன் ½r²dθ? (மெல்லிய துண்டு r ஆர வட்டத்தின் வட்டக்கோணப்பகுதி.)",
  "t4.flower":"பல பூக்களுக்கும் மின்விசிறி இறக்கைகளுக்கும் ரோஜா போன்ற சமச்சீர் உண்டு; வடிவமைப்பாளர்கள் அவற்றை r = a cos(kθ) மூலம் வரைகின்றனர்.",
  "t4.mic":"இதயவளைவு ஒலிவாங்கிகள் முன்னால் உள்ள ஒலியைப் பிடிக்கின்றன, பின்னால் உள்ளதைக் கிட்டத்தட்ட இல்லை — மேடைகளிலும் வகுப்பறைகளிலும் பயன்படுகின்றன.",
  "t4.radar":"ரேடாரும் சோனாரும் நிலையைத் தூரம், திசை (r, θ) ஆகத் தருகின்றன; வான் போக்குவரத்துக் கட்டுப்பாடு அவற்றை x, y ஆக மாற்றுகிறது.",
  "t4.coil":"சுருட்டிய குழாய்கள், நாடாச் சுருள்கள், சில விண்மீன் திரள்கள் சுருள்களைப் பின்பற்றுகின்றன; சம இடைவெளி ஆர்க்கிமிடீஸ் சுருள் r = aθ இலிருந்து வருகிறது.",
  "t5":"துருவ வளைவரையின் சாய்வு: dy/dx = (r′ sin θ + r cos θ) ÷ (r′ cos θ − r sin θ), x = r cos θ, y = r sin θ ஐ θ ஐப் பொறுத்து வகையிட்டு.",
  "q1":"பலகையில்: {f}, a = {a}, b = {b}, k = {k}. θ = {th}° இல் புள்ளி (x, y) மற்றும் θ = 0° முதல் வருடிய பரப்பு காண்க.",
  "q2":"துருவப் புள்ளி (r, θ) = ({r}, {t}°) ஐ (x, y) ஆக மாற்றுக.",
  "q3":"புள்ளி (x, y) = ({x}, {y}) ஐத் துருவ வடிவம் (r, θ) ஆக மாற்றுக, 0° ≤ θ < 360°.",
  "s3c":"x, y குறிகளிலிருந்து கால்பகுதியைத் தேர்ந்தெடுக்கவும்: θ = {t}°.",
  "q4":"r = {a} cos({k}θ) இன் ஓர் இதழின் பரப்பு காண்க.",
  "q5":"இதயவளைவு r = {a}(1 + cos θ) க்குள் உள்ள பரப்பு காண்க."
 },
 kn:{
  "name":"ಧ್ರುವ ವಕ್ರಗಳು ಮತ್ತು ಧ್ರುವ ವಿಸ್ತೀರ್ಣ",
  "fsub":"ಬಿಂದು (r, θ): ದೂರ ಮತ್ತು ಕೋನ; x = r cos θ, y = r sin θ; ಪ್ರತಿ ತೆಳು ತುಂಡು ತ್ರಿಜ್ಯಾಂತರಖಂಡ ಆದ್ದರಿಂದ ವಿಸ್ತೀರ್ಣ ½∫ r² dθ",
  "idea":"ಧ್ರುವ ನಿರ್ದೇಶಾಂಕಗಳು ಬಿಂದುವನ್ನು ಮೂಲಬಿಂದುವಿನಿಂದ ದೂರ (r) ಮತ್ತು ಕೋನ (θ) ದಿಂದ ವಿವರಿಸುತ್ತವೆ. r = a cos(kθ) ನಂತಹ ಸಮೀಕರಣಗಳು ಗುಲಾಬಿ, ಹೃದಯಾಕಾರ ಮತ್ತು ಸುರುಳಿಗಳನ್ನು ಬಿಡಿಸುತ್ತವೆ; ಅವನ್ನು y = f(x) ಆಗಿ ಬರೆಯುವುದು ಕಷ್ಟ. ವಿಸ್ತೀರ್ಣ ತೆಳು ತ್ರಿಜ್ಯಾಂತರಖಂಡಗಳು ½r²·dθ ಕೂಡಿಸುತ್ತದೆ, ಇಳಿಜಾರು x = r cos θ, y = r sin θ ನಿಂದ ಬರುತ್ತದೆ.",
  "p.cv":"ವಕ್ರ","p.a":"a","p.b":"b (ಲಿಮಾಸನ್)","p.k":"k (ದಳಗಳು)","p.th":"ಕೋನ θ",
  "ex.flower":"🌸 ಹೂವಿನ ದಳಗಳು (ಗುಲಾಬಿ ವಕ್ರ)","ex.mic":"🎤 ಮೈಕ್ರೊಫೋನ್ ಗ್ರಹಣ ಮಾದರಿ","ex.radar":"📡 ರಾಡಾರ್ ಪರದೆ","ex.coil":"🌀 ಸುರುಳಿ ಸುತ್ತಿದ ತೋಟದ ಪೈಪು",
  "v.sw":"0 → θ ವರೆಗೆ ಆವರಿಸಿದ ವಿಸ್ತೀರ್ಣ","v.full.0":"ಎಲ್ಲಾ ದಳಗಳ ವಿಸ್ತೀರ್ಣ","v.full.1":"ಒಂದು ಸುತ್ತಿನ ವಿಸ್ತೀರ್ಣ","v.full.2":"ವೃತ್ತದ ವಿಸ್ತೀರ್ಣ","v.full.3":"ಮೊದಲ ಸುತ್ತಿನ ವಿಸ್ತೀರ್ಣ",
  "neg":" (r ಋಣ, ಆದ್ದರಿಂದ ಬಿಂದುವನ್ನು ಎದುರು ಬದಿಯಲ್ಲಿ ಗುರುತಿಸಲಾಗುತ್ತದೆ)",
  "t1":"θ = {th}° ನಲ್ಲಿ ವಕ್ರದ r = {r}, ಅಂದರೆ ಬಿಂದು (x, y) = ({x}, {y}){neg}. ಅಲ್ಲಿ ಸ್ಪರ್ಶಕದ ಇಳಿಜಾರು dy/dx = {s}.",
  "t2.0":"r = {a} cos({k}θ) ಎಂಬುದು {n} ದಳಗಳ ಗುಲಾಬಿ: k ಬೆಸವಾದರೆ k ದಳಗಳು, k ಸಮವಾದರೆ 2k. ಪ್ರತಿ ದಳ r = {a} ವರೆಗೆ ಚಾಚುತ್ತದೆ. ಎಲ್ಲವೂ ಸೇರಿ {F} ಆವರಿಸುತ್ತವೆ.",
  "t2.1a":"b = {b} > a = {a}: ಗುಳಿ ಇರುವ ಅಥವಾ ಅಂಡಾಕಾರದ ಲಿಮಾಸನ್, ಮೂಲಬಿಂದುವಿನ ಮೂಲಕ ಎಂದೂ ಹೋಗದು.",
  "t2.1b":"b = a = {a}: ಹೃದಯಾಕಾರ ವಕ್ರ. θ = 180° ನಲ್ಲಿ ಮೂಲಬಿಂದುವನ್ನು ಮುಟ್ಟುತ್ತದೆ; ಅಲ್ಲಿ ಮೈಕ್ರೊಫೋನ್ ಹಿಂದಿನಿಂದ ಏನೂ ಕೇಳದು.",
  "t2.1c":"b = {b} < a = {a}: ಕೆಲವು ಕೋನಗಳಲ್ಲಿ r ಋಣವಾಗುವುದರಿಂದ ಲಿಮಾಸನ್‌ಗೆ ಒಳ ಕುಣಿಕೆ ಇದೆ.",
  "t2.2":"r = 2a cos θ ಮೂಲಬಿಂದುವಿನ ಮೂಲಕ ಹೋಗುವ 2a = {a} × 2 ವ್ಯಾಸದ ವೃತ್ತ. θ 0° ಯಿಂದ 180° ವರೆಗೆ ಹೋದಾಗ ಒಮ್ಮೆ ರಚನೆಯಾಗುತ್ತದೆ, ವಿಸ್ತೀರ್ಣ πa² = {F}.",
  "t2.3":"r = aθ ಆರ್ಕಿಮಿಡೀಸ್ ಸುರುಳಿ: ಪ್ರತಿ ಪೂರ್ಣ ಸುತ್ತು 2πa ಹೊರಗೆ ಸರಿಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಸುತ್ತುಗಳು ಸಮ ಅಂತರದಲ್ಲಿವೆ.",
  "t3":"ಹಳದಿ ಭಾಗ θ = 0 ಯಿಂದ {th}° ವರೆಗೆ ಆವರಿಸಿದ ವಿಸ್ತೀರ್ಣ: A = ½∫ r² dθ = {A}. ಕೇಳಿ: ½r²dθ ಏಕೆ? (ತೆಳು ತುಂಡು r ತ್ರಿಜ್ಯದ ವೃತ್ತದ ತ್ರಿಜ್ಯಾಂತರಖಂಡ.)",
  "t4.flower":"ಅನೇಕ ಹೂವುಗಳು ಮತ್ತು ಫ್ಯಾನ್ ರೆಕ್ಕೆಗಳಿಗೆ ಗುಲಾಬಿಯಂತಹ ಸಮಮಿತಿ ಇದೆ; ವಿನ್ಯಾಸಕರು ಅವನ್ನು r = a cos(kθ) ನಿಂದ ಬಿಡಿಸುತ್ತಾರೆ.",
  "t4.mic":"ಹೃದಯಾಕಾರ ಮೈಕ್ರೊಫೋನ್‌ಗಳು ಮುಂದಿನ ಶಬ್ದ ಹಿಡಿಯುತ್ತವೆ, ಹಿಂದಿನದನ್ನು ಬಹುತೇಕ ಇಲ್ಲ — ವೇದಿಕೆ ಮತ್ತು ತರಗತಿಗಳಲ್ಲಿ ಬಳಕೆ.",
  "t4.radar":"ರಾಡಾರ್ ಮತ್ತು ಸೋನಾರ್ ಸ್ಥಾನವನ್ನು ದೂರ ಮತ್ತು ದಿಕ್ಕು (r, θ) ಆಗಿ ಕೊಡುತ್ತವೆ; ವಾಯು ಸಂಚಾರ ನಿಯಂತ್ರಣ ಅವನ್ನು x, y ಆಗಿ ಬದಲಿಸುತ್ತದೆ.",
  "t4.coil":"ಸುತ್ತಿದ ಪೈಪುಗಳು, ಟೇಪ್ ಸುರುಳಿಗಳು ಮತ್ತು ಕೆಲವು ಗ್ಯಾಲಕ್ಸಿಗಳು ಸುರುಳಿಗಳನ್ನು ಅನುಸರಿಸುತ್ತವೆ; ಸಮ ಅಂತರದ ಆರ್ಕಿಮಿಡೀಸ್ ಸುರುಳಿ r = aθ ನಿಂದ ಬರುತ್ತದೆ.",
  "t5":"ಧ್ರುವ ವಕ್ರದ ಇಳಿಜಾರು: dy/dx = (r′ sin θ + r cos θ) ÷ (r′ cos θ − r sin θ), x = r cos θ ಮತ್ತು y = r sin θ ಅನ್ನು θ ಗೆ ಸಂಬಂಧಿಸಿ ಅವಕಲಿಸಿ.",
  "q1":"ಫಲಕದಲ್ಲಿ: {f}, a = {a}, b = {b}, k = {k}. θ = {th}° ನಲ್ಲಿ ಬಿಂದು (x, y) ಮತ್ತು θ = 0° ಯಿಂದ ಆವರಿಸಿದ ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"ಧ್ರುವ ಬಿಂದು (r, θ) = ({r}, {t}°) ಅನ್ನು (x, y) ಆಗಿ ಬದಲಿಸಿ.",
  "q3":"ಬಿಂದು (x, y) = ({x}, {y}) ಅನ್ನು ಧ್ರುವ ರೂಪ (r, θ) ಆಗಿ ಬದಲಿಸಿ, 0° ≤ θ < 360°.",
  "s3c":"x ಮತ್ತು y ಚಿಹ್ನೆಗಳಿಂದ ಚತುರ್ಥಕ ಆರಿಸಿ: θ = {t}°.",
  "q4":"r = {a} cos({k}θ) ನ ಒಂದು ದಳದ ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q5":"ಹೃದಯಾಕಾರ ವಕ್ರ r = {a}(1 + cos θ) ಒಳಗಿನ ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯಿರಿ."
 }
},
kw:{
  en:{law:["polar coordinate","polar curve","polar graph","polar equation","polar area","rose curve","cardioid","limaçon","limacon","archimedean spiral"],
    ex:{flower:["flower","petal"],mic:["microphone","pickup pattern"],radar:["radar","sonar"],coil:["coiled","hose","spiral"]},
    plw:["polar coordinate","polar curve","polar graph","polar equation","polar area"],param:{a:["size"],k:["petals"],th:["angle"]}},
  es:{law:["coordenadas polares","curva polar","gráfica polar","área polar","rosa polar","cardioide","caracol de pascal","espiral de arquímedes"],
    ex:{flower:["flor","pétalo"],mic:["micrófono"],radar:["radar"],coil:["manguera","espiral"]},
    plw:["coordenadas polares","curva polar"],param:{k:["pétalos"],th:["ángulo"]}},
  hi:{law:["ध्रुवीय निर्देशांक","ध्रुवीय वक्र","ध्रुवीय समीकरण","गुलाब वक्र","हृदयाभ"],
    ex:{flower:["फूल","पंखुड़ी"],mic:["माइक्रोफ़ोन","माइक"],radar:["रडार"],coil:["लिपटा","सर्पिल"]},
    plw:["ध्रुवीय निर्देशांक","ध्रुवीय वक्र"],param:{k:["पंखुड़ियाँ"],th:["कोण"]}},
  te:{law:["ధ్రువ నిరూపకాలు","ధ్రువ వక్రం","ధ్రువ సమీకరణ","గులాబీ వక్రం","హృదయాభం"],
    ex:{flower:["పువ్వు","రేకు"],mic:["మైక్రోఫోన్"],radar:["రాడార్"],coil:["చుట్టిన పైపు","సర్పిలం"]},
    plw:["ధ్రువ నిరూపక","ధ్రువ వక్ర"],param:{k:["రేకులు"],th:["కోణం"]}},
  ta:{law:["துருவ ஆயத்தொலைவு","துருவ வளைவரை","துருவச் சமன்பாடு","ரோஜா வளைவரை","இதயவளைவு"],
    ex:{flower:["பூ","இதழ்"],mic:["ஒலிவாங்கி"],radar:["ரேடார்"],coil:["சுருட்டிய","சுருள்"]},
    plw:["துருவ ஆயத்தொலைவு","துருவ வளைவரை"],param:{k:["இதழ்கள்"],th:["கோணம்"]}},
  kn:{law:["ಧ್ರುವ ನಿರ್ದೇಶಾಂಕ","ಧ್ರುವ ವಕ್ರ","ಧ್ರುವ ಸಮೀಕರಣ","ಗುಲಾಬಿ ವಕ್ರ","ಹೃದಯಾಕಾರ ವಕ್ರ"],
    ex:{flower:["ಹೂವು","ದಳ"],mic:["ಮೈಕ್ರೊಫೋನ್"],radar:["ರಾಡಾರ್"],coil:["ಸುರುಳಿ ಪೈಪು","ಸುರುಳಿ"]},
    plw:["ಧ್ರುವ ನಿರ್ದೇಶಾಂಕ","ಧ್ರುವ ವಕ್ರ"],param:{k:["ದಳಗಳು"],th:["ಕೋನ"]}}
}
});
})(window.TB);
