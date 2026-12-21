// Projectile Motion — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='proj', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
TB.topic({
id:ID, subj:'phy', ord:2, short:"R = v² sin 2θ ÷ g",
hint:["speed","angle"],   // unit kinds in a prompt that point here (shared number parser: mass, force, speed, angle, volt, ohm, amp, pressure, volume, length)
formula:'R = v² sin 2θ ÷ g', fsubRaw:'H = v² sin²θ ÷ 2g;  T = 2v sinθ ÷ g',
params:{ v:{l:'p.v',u:'m/s',min:1,max:60,step:0.5,kind:'speed'}, th:{l:'p.th',u:'°',min:5,max:85,step:1,kind:'angle'}, g:{l:'p.g',u:'m/s²',min:1,max:25,step:0.01,kind:'g'} },
examples:[
  {id:'cricket',set:{v:30,th:35,g:9.8},ground:'#2f7d3c',obj:'cricket'},
  {id:'football',set:{v:25,th:30,g:9.8},ground:'#2f8a45',obj:'football'},
  {id:'fountain',set:{v:8,th:60,g:9.8},ground:'#5b7fa6',obj:'fountain'},
  {id:'jump',set:{v:9.5,th:22,g:9.8},ground:'#c9a66b',obj:'jump'}
],
calc(p){ const s=Math.sin(p.th*RAD), co=Math.cos(p.th*RAD); const T=2*p.v*s/p.g, H=p.v*p.v*s*s/(2*p.g), R=p.v*p.v*Math.sin(2*p.th*RAD)/p.g; return {vx:p.v*co,vy:p.v*s,T,H,R}; },
vals(p,r){ return [[tx('v.v'),fmt(p.v)+' m/s'],[tx('v.th'),fmt(p.th)+'°'],[tx('v.vx'),fmt(r.vx)+' m/s'],[tx('v.vy'),fmt(r.vy)+' m/s'],[tx('v.T'),fmt(r.T)+' s'],[tx('v.H'),fmt(r.H)+' m'],[tx('v.R'),fmt(r.R)+' m']]; },
simple(p,r,ex){ const v=fmt(p.v), th=fmt(p.th), g=fmt(p.g), vx=fmt(r.vx), vy=fmt(r.vy), T=fmt(r.T), pr=s=>+String(s).replace(/,/g,''), eq=(x,y)=>Math.abs(x-pr(y))<=Math.abs(pr(y))*1e-9+1e-9?'=':'≈', out=[];
  out.push({cricket:`A batter hits a cricket ball`,football:`A goalkeeper kicks the ball`,fountain:`A fountain shoots water`,jump:`A long jumper takes off`}[ex.id]+` at ${v} m/s (metres each second), ${th}° above the ground.`);
  out.push(`Split the speed into two parts: <b>across</b>, which stays the same, and <b>up</b>, which gravity slows by ${g} m/s every second. Together they make a curved path.`);
  out.push(`At ${th}°, the ${v} m/s splits into ${vx} m/s across and ${vy} m/s up (the board works this out from the angle).`);
  out.push(`Time in the air = 2 × ${vy} ÷ ${g} ${eq(2*pr(vy)/p.g,T)} <b>${T} s</b> (up, then down again). Distance = ${vx} × ${T} ${eq(pr(vx)*pr(T),fmt(r.R))} <b>${fmt(r.R)} m</b>. Highest point = ${vy} × ${vy} ÷ (2 × ${g}) ${eq(pr(vy)*pr(vy)/(2*p.g),fmt(r.H))} <b>${fmt(r.H)} m</b>.`);
  if(ex.id==='cricket') out.push(r.R>=70?`That clears the 70 m rope: a <b>six</b>! (Real balls go a little less because of air.)`:`That does not reach the 70 m rope: no six this time.`);
  if(Math.abs(p.g-9.8)>0.05) out.push(`Gravity here is ${g}, not Earth's 9.8: ${p.g<9.8?'weaker gravity (like on the Moon, 1.6) lets it fly much farther':'stronger gravity pulls it down sooner'}.`);
  out.push(`Try it: keep the speed and try different angles: 45° gives the longest distance when there is no air.`);
  return out; },
talk(p,r,ex){ return [tx('t1',{v:fmt(p.v),th:fmt(p.th),vx:fmt(r.vx)}),tx('t2',{v:fmt(p.v),th:fmt(p.th),vy:fmt(r.vy),g:fmt(p.g)}),tx('t3',{T:fmt(r.T),R:fmt(r.R),H:fmt(r.H)}),tx('t4.'+ex.id),tx('t5',{g:fmt(p.g),t:fmt(r.T/2),x:fmt(r.R/2),H:fmt(r.H),vx:fmt(r.vx)})]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H,ex.obj==='fountain'?'#1c3a63':null); const gy=H-90, x0=110;
  c.fillStyle=p.g<2?'#8d8d94':ex.ground; c.fillRect(0,gy,W,H-gy);
  const sx=Math.min((W-200)/Math.max(r.R,1),(gy-90)/Math.max(r.H,0.5)*1), sc=Math.max(0.5,sx);
  const X=x=>x0+x*sc, Y=y=>gy-y*sc;
  // scale ticks
  c.fillStyle=THEME.ink; c.font='700 13px '+CF; c.textAlign='center';
  const stepM=[0.5,1,2,5,10,20,50,100,200].find(s=>s*sc>=70)||200;
  for(let m=0;X(m)<W-36;m+=stepM){ c.fillRect(X(m),gy+4,2,10); c.fillText(fmt(m)+' m',X(m),gy+28); }
  // predicted path (faint)
  c.strokeStyle=THEME.path; c.setLineDash([8,8]); c.lineWidth=2.5; c.beginPath();
  for(let k=0;k<=60;k++){ const tk=r.T*k/60, x=r.vx*tk, y=r.vy*tk-0.5*p.g*tk*tk; k?c.lineTo(X(x),Y(y)):c.moveTo(X(x),Y(y)); } c.stroke(); c.setLineDash([]);
  // launcher
  if(ex.obj==='cricket'){ person(c,x0-14,gy,1.1,THEME.ink); c.strokeStyle='#e9d29a'; c.lineWidth=7; c.beginPath(); c.moveTo(x0-4,gy-60); c.lineTo(x0+22,gy-30); c.stroke(); c.fillStyle='#fff'; c.fillRect(X(70)-2,gy-16,4,16); label(c,tx('c.rope'),X(70),gy-30,THEME.ink,14); }
  else if(ex.obj==='football'){ person(c,x0-18,gy,1.1,THEME.ink); c.strokeStyle='#fff'; c.lineWidth=5; const gx=X(Math.max(r.R*0.95,20)); c.strokeRect(gx,gy-2.44*sc,7.32*sc*0.25+10,2.44*sc); }
  else if(ex.obj==='fountain'){ c.fillStyle='#8aa0b8'; c.fillRect(x0-30,gy-18,60,18); }
  else { c.fillStyle='#e7c88a'; c.fillRect(X(Math.max(r.R-3,0)),gy-6,7*sc,6); person(c,x0-10,gy,1.1,THEME.ink); }
  const tt=(t*0.9)%(r.T+1.2), tf=Math.min(tt,r.T);
  if(ex.obj==='fountain'){ // many droplets along the path
    c.fillStyle='#9fe3ff'; for(let k=0;k<26;k++){ const tk=((t*0.9+k*r.T/26)%r.T); c.beginPath(); c.arc(X(r.vx*tk),Y(r.vy*tk-0.5*p.g*tk*tk),4,0,7); c.fill(); }
  } else {
    c.fillStyle=THEME.vel; for(let k=0.15;k<tf;k+=0.15){ c.globalAlpha=0.3; c.beginPath(); c.arc(X(r.vx*k),Y(r.vy*k-0.5*p.g*k*k),4,0,7); c.fill(); } c.globalAlpha=1;
  }
  const bx=r.vx*tf, by=r.vy*tf-0.5*p.g*tf*tf, vy=r.vy-p.g*tf;
  if(ex.obj==='jump'){ person(c,X(bx),Y(by)+30,0.9,'#ffd166'); } else if(ex.obj!=='fountain'){ c.fillStyle=ex.obj==='cricket'?'#c0392b':'#fff'; c.beginPath(); c.arc(X(bx),Y(by),9,0,7); c.fill(); }
  const vs=3.2; arrow(c,X(bx),Y(by),X(bx)+r.vx*vs,Y(by),THEME.vel,null,4); arrow(c,X(bx),Y(by),X(bx),Y(by)-vy*vs,THEME.force,null,4);
  // apex + range
  label(c,'H = '+fmt(r.H)+' m',X(r.R/2),Y(r.H)-22,THEME.gold); label(c,'R = '+fmt(r.R)+' m',X(r.R),gy-24,THEME.good);
  readout(c,[`t = ${fmt(tf,2)} s`,tx('c.across',{v:fmt(r.vx)}),tx('c.up',{v:fmt(vy)}),tx('c.height',{h:fmt(Math.max(by,0))})],W-210,18);
  if(p.g<2) label(c,tx('c.moong'),20,40,THEME.gold,17,'left');
},
problems(p,r){
  const cur={from:true,q:tx('q1',{v:fmt(p.v),th:fmt(p.th),g:fmt(p.g)}),steps:[`R = v² sin 2θ ÷ g`,`sin 2θ = sin ${fmt(2*p.th)}° = ${fmt(Math.sin(2*p.th*RAD),3)}`,`R = ${fmt(p.v)}² × ${fmt(Math.sin(2*p.th*RAD),3)} ÷ ${fmt(p.g)}`],ans:`R = ${fmt(r.R)} m`};
  const v2=pick([10,15,20,25]), th2=pick([30,45,60]); const T2=2*v2*Math.sin(th2*RAD)/9.8;
  const q2={q:tx('q2',{v:v2,th:th2}),steps:[tx('s2a',{v:v2,th:th2,u:fmt(v2*Math.sin(th2*RAD))}),tx('s2b'),`T = 2 × ${fmt(v2*Math.sin(th2*RAD))} ÷ 9.8`],ans:`T = ${fmt(T2)} s`};
  const v3=pick([12,16,20]), H3=v3*v3/(2*9.8);
  const q3={q:tx('q3',{v:v3}),steps:[tx('s3a'),'H = v² ÷ 2g',`H = ${v3}² ÷ (2 × 9.8)`],ans:`H = ${fmt(H3)} m`};
  const v4=pick([20,25,30]);
  const q4={q:tx('q4',{v:v4}),steps:['sin 60° = sin 120° = 0.866',tx('s4b',{v:v4})],ans:tx('a4',{R:fmt(v4*v4*0.866/9.8)})};
  const vx5=pick([2,3,5]), vy5=pick([0,4,6]), ax5=pick([1,2,4]), ay5=pick([2,3,-2]), t5=pick([2,3,4]);
  const x5=vx5*t5+0.5*ax5*t5*t5, y5=vy5*t5+0.5*ay5*t5*t5;
  const q5={q:tx('q5',{vx:vx5,vy:vy5,ax:ax5,ay:ay5,t:t5}),steps:[`x = vₓt + ½aₓt² = ${vx5} × ${t5} + ½ × ${ax5} × ${t5}² = ${fmt(x5)} m`,`y = v_yt + ½a_yt² = ${vy5} × ${t5} + ½ × (${ay5}) × ${t5}² = ${fmt(y5)} m`,`v = v₀ + at = (${vx5} + ${ax5} × ${t5}, ${vy5} + (${ay5}) × ${t5})`],ans:`r = (${fmt(x5)}, ${fmt(y5)}) m · v = (${vx5+ax5*t5}, ${vy5+ay5*t5}) m/s`};
  return [cur,q2,q3,q4,q5];
},
parse(q,nums,setP,x){ const vs=x.byKind('speed'), as=x.byKind('angle'); if(vs[0]) setP('v',vs[0].v*vs[0].f); if(as[0]) setP('th',as[0].v); },
// prompts that must route here: [language, prompt, example id, expected slider values] (run in order by teachtopic.js)
tests:[
  ["en","cricket ball hit at 32 m/s at 40°","cricket",{"v":32,"th":40}],
  ["en","same kick on the Moon","football",{"g":1.62}],
  ["en","fountain jet at 8 m/s at 60°","fountain",{"v":8,"th":60}],
  ["en","long jump take-off at 9.5 m/s at 22°","jump",{"v":9.5,"th":22}],
  ["es","pelota de críquet golpeada a 32 m/s con 40°","cricket",{"v":32,"th":40}],
  ["es","la misma patada en la Luna","football",{"g":1.62}],
  ["hi","क्रिकेट गेंद 32 m/s पर 40° कोण से मारी गई","cricket",{"v":32,"th":40}],
  ["hi","वही किक चाँद पर","football",{"g":1.62}],
  ["te","క్రికెట్ బంతిని 32 m/s వేగంతో 40° కోణంలో కొట్టారు","cricket",{"v":32,"th":40}],
  ["te","అదే కిక్ చంద్రునిపై","football",{"g":1.62}],
  ["ta","கிரிக்கெட் பந்து 32 m/s வேகத்தில் 40° கோணத்தில் அடிக்கப்பட்டது","cricket",{"v":32,"th":40}],
  ["ta","அதே உதை நிலாவில்","football",{"g":1.62}],
  ["kn","ಕ್ರಿಕೆಟ್ ಚೆಂಡನ್ನು 32 m/s ವೇಗದಲ್ಲಿ 40° ಕೋನದಲ್ಲಿ ಹೊಡೆಯಲಾಯಿತು","cricket",{"v":32,"th":40}],
  ["kn","ಅದೇ ಒದೆತ ಚಂದ್ರನ ಮೇಲೆ","football",{"g":1.62}]
],
// every string, by language; keys are written without the "proj." prefix
i18n:{
 en:{
  "t5":"Any motion with constant acceleration in a plane obeys r = r₀ + v₀t + ½at² and v = v₀ + at, used for x and y separately. Here a = (0, −{g}) m/s², so at t = {t} s (the top) x = {x} m, y = {H} m and v = ({vx}, 0) m/s.",
  "q5":"A particle starts at the origin with velocity ({vx}, {vy}) m/s and constant acceleration ({ax}, {ay}) m/s². Find its position and velocity after {t} s.",
  "name":"Projectile Motion",
  "idea":"Split the launch speed into across (constant) and up (slowed by gravity). The path is a parabola.",
  "p.v":"launch speed","p.th":"angle θ",
  "ex.cricket":"🏏 Cricket six","ex.football":"⚽ Goal kick","ex.fountain":"⛲ Water fountain","ex.jump":"🏃 Long jump",
  "v.v":"launch speed v","v.th":"angle θ","v.vx":"across speed v cosθ","v.vy":"up speed v sinθ","v.T":"time of flight T","v.H":"highest point H","v.R":"range R",
  "t1":"Across: {v} × cos {th}° = {vx} m/s, the same all the way.",
  "t2":"Up: {v} × sin {th}° = {vy} m/s, which gravity takes away at {g} m/s every second.",
  "t3":"It is in the air for {T} s and lands {R} m away; top of the path {H} m.",
  "t4.cricket":"A boundary rope 65–75 m away: is this hit a six? (Real balls go a bit less because of air drag.)","t4.fountain":"Every droplet follows the same parabola: the jet shows the path itself.",
  "t4.jump":"Long jumpers take off at about 20°, not 45°: they cannot keep their speed at a steep angle.","t4.football":"Ask: which angle gives the longest kick if speed stays the same? (45° with no air.)",
  "c.rope":"rope 70 m","c.across":"across = {v} m/s","c.up":"up = {v} m/s","c.height":"height = {h} m",
  "q1":"On the board: launched at {v} m/s at {th}° (g = {g} m/s²). How far does it travel before landing?",
  "q2":"A ball is thrown at {v} m/s at {th}°. How long is it in the air? (g = 9.8 m/s²)",
  "s2a":"Up speed = {v} × sin {th}° = {u} m/s",
  "s2b":"T = 2 × up speed ÷ g",
  "q3":"A ball is kicked straight up at {v} m/s. How high does it go? (g = 9.8 m/s²)",
  "s3a":"At the top the up speed is 0",
  "q4":"At {v} m/s, compare launches at 30° and 60°. Which goes further?",
  "s4b":"R = {v}² × 0.866 ÷ 9.8 for both",
  "a4":"Both land {R} m away: angles that add to 90° give the same range"
 },
 es:{
  "t5":"Todo movimiento con aceleración constante en un plano cumple r = r₀ + v₀t + ½at² y v = v₀ + at, aplicadas a x e y por separado. Aquí a = (0, −{g}) m/s², así que en t = {t} s (la cima) x = {x} m, y = {H} m y v = ({vx}, 0) m/s.",
  "q5":"Una partícula parte del origen con velocidad ({vx}, {vy}) m/s y aceleración constante ({ax}, {ay}) m/s². Halla su posición y su velocidad tras {t} s.",
  "name":"Movimiento de proyectiles",
  "idea":"Divide la rapidez de lanzamiento en horizontal (constante) y vertical (frenada por la gravedad). La trayectoria es una parábola.",
  "p.v":"rapidez de lanzamiento","p.th":"ángulo θ",
  "ex.cricket":"🏏 Seis en críquet","ex.football":"⚽ Saque de meta","ex.fountain":"⛲ Fuente de agua","ex.jump":"🏃 Salto largo",
  "v.v":"rapidez de lanzamiento v","v.th":"ángulo θ","v.vx":"rapidez horizontal v cosθ","v.vy":"rapidez vertical v sinθ","v.T":"tiempo de vuelo T","v.H":"altura máxima H",
  "v.R":"alcance R",
  "t1":"Horizontal: {v} × cos {th}° = {vx} m/s, igual durante todo el vuelo.",
  "t2":"Vertical: {v} × sin {th}° = {vy} m/s, que la gravedad reduce en {g} m/s cada segundo.",
  "t3":"Está en el aire {T} s y cae a {R} m; el punto más alto de la trayectoria está a {H} m.",
  "t4.cricket":"La cuerda del límite está a 65–75 m: ¿este golpe es un seis? (Las pelotas reales llegan un poco menos por la resistencia del aire.)","t4.fountain":"Cada gota sigue la misma parábola: el chorro muestra la trayectoria.",
  "t4.jump":"Los saltadores de longitud despegan a unos 20°, no a 45°: no pueden mantener su rapidez con un ángulo tan inclinado.","t4.football":"Pregunta: ¿qué ángulo da la patada más larga si la rapidez no cambia? (45° sin aire.)",
  "c.rope":"cuerda 70 m","c.across":"horizontal = {v} m/s","c.up":"vertical = {v} m/s","c.height":"altura = {h} m",
  "q1":"En la pizarra: lanzado a {v} m/s con {th}° (g = {g} m/s²). ¿Qué distancia recorre antes de caer?",
  "q2":"Se lanza una pelota a {v} m/s con {th}°. ¿Cuánto tiempo está en el aire? (g = 9.8 m/s²)",
  "s2a":"Rapidez vertical = {v} × sin {th}° = {u} m/s",
  "s2b":"T = 2 × rapidez vertical ÷ g",
  "q3":"Se patea una pelota hacia arriba a {v} m/s. ¿Qué altura alcanza? (g = 9.8 m/s²)",
  "s3a":"En el punto más alto la rapidez vertical es 0",
  "q4":"A {v} m/s, compara lanzamientos a 30° y a 60°. ¿Cuál llega más lejos?",
  "s4b":"R = {v}² × 0.866 ÷ 9.8 para ambos",
  "a4":"Los dos caen a {R} m: ángulos que suman 90° dan el mismo alcance"
 },
 hi:{
  "t5":"समतल में नियत त्वरण वाली हर गति r = r₀ + v₀t + ½at² और v = v₀ + at का पालन करती है, x और y के लिए अलग-अलग। यहाँ a = (0, −{g}) m/s², इसलिए t = {t} s (शिखर) पर x = {x} m, y = {H} m और v = ({vx}, 0) m/s।",
  "q5":"एक कण मूल बिंदु से वेग ({vx}, {vy}) m/s और नियत त्वरण ({ax}, {ay}) m/s² के साथ चलता है। {t} s बाद उसकी स्थिति और वेग ज्ञात कीजिए।",
  "name":"प्रक्षेप्य गति",
  "idea":"प्रक्षेपण वेग को क्षैतिज (स्थिर) और ऊर्ध्वाधर (गुरुत्व से घटता) भागों में बाँटिए। पथ एक परवलय होता है।",
  "p.v":"प्रक्षेपण वेग","p.th":"कोण θ",
  "ex.cricket":"🏏 क्रिकेट का छक्का","ex.football":"⚽ गोल किक","ex.fountain":"⛲ पानी का फव्वारा","ex.jump":"🏃 लंबी कूद",
  "v.v":"प्रक्षेपण वेग v","v.th":"कोण θ","v.vx":"क्षैतिज वेग v cosθ","v.vy":"ऊर्ध्वाधर वेग v sinθ","v.T":"उड्डयन काल T","v.H":"अधिकतम ऊँचाई H","v.R":"परास R",
  "t1":"क्षैतिज: {v} × cos {th}° = {vx} m/s, पूरे रास्ते यही रहता है।",
  "t2":"ऊर्ध्वाधर: {v} × sin {th}° = {vy} m/s, जिसे गुरुत्व हर सेकंड {g} m/s घटाता है।",
  "t3":"यह {T} s तक हवा में रहती है और {R} m दूर गिरती है; पथ का सबसे ऊँचा बिंदु {H} m है।",
  "t4.cricket":"बाउंड्री रस्सी 65–75 m दूर है: क्या यह शॉट छक्का है? (वायु प्रतिरोध के कारण असली गेंद थोड़ी कम दूर जाती है।)","t4.fountain":"हर बूँद एक ही परवलय पर चलती है: पानी की धार स्वयं पथ दिखाती है।",
  "t4.jump":"लंबी कूद वाले लगभग 20° पर उछलते हैं, 45° पर नहीं: खड़े कोण पर वे अपनी चाल बनाए नहीं रख पाते।","t4.football":"पूछिए: वेग वही रहे तो कौन-सा कोण सबसे लंबी किक देगा? (हवा न हो तो 45°।)",
  "c.rope":"रस्सी 70 m","c.across":"क्षैतिज = {v} m/s","c.up":"ऊर्ध्वाधर = {v} m/s","c.height":"ऊँचाई = {h} m",
  "q1":"बोर्ड पर: {v} m/s के वेग से {th}° पर प्रक्षेपित (g = {g} m/s²)। गिरने से पहले यह कितनी दूर जाता है?",
  "q2":"एक गेंद {v} m/s के वेग से {th}° पर फेंकी जाती है। यह कितनी देर हवा में रहती है? (g = 9.8 m/s²)",
  "s2a":"ऊर्ध्वाधर वेग = {v} × sin {th}° = {u} m/s",
  "s2b":"T = 2 × ऊर्ध्वाधर वेग ÷ g",
  "q3":"एक गेंद को {v} m/s के वेग से सीधे ऊपर उछाला जाता है। यह कितनी ऊँचाई तक जाती है? (g = 9.8 m/s²)",
  "s3a":"सबसे ऊपर ऊर्ध्वाधर वेग 0 होता है",
  "q4":"{v} m/s पर 30° और 60° के प्रक्षेपणों की तुलना कीजिए। कौन अधिक दूर जाता है?",
  "s4b":"दोनों के लिए R = {v}² × 0.866 ÷ 9.8",
  "a4":"दोनों {R} m दूर गिरते हैं: जिन कोणों का योग 90° है उनका परास समान होता है"
 },
 te:{
  "t5":"తలంలో స్థిర త్వరణంతో జరిగే ప్రతి చలనం r = r₀ + v₀t + ½at², v = v₀ + at ను పాటిస్తుంది, x, y లకు విడివిడిగా. ఇక్కడ a = (0, −{g}) m/s², కాబట్టి t = {t} s (శిఖరం) వద్ద x = {x} m, y = {H} m, v = ({vx}, 0) m/s.",
  "q5":"ఒక కణం మూలబిందువు నుండి వేగం ({vx}, {vy}) m/s, స్థిర త్వరణం ({ax}, {ay}) m/s² తో బయలుదేరింది. {t} s తర్వాత దాని స్థానం, వేగం కనుగొనండి.",
  "name":"ప్రక్షేపక చలనం",
  "idea":"ప్రక్షేపణ వేగాన్ని క్షితిజ సమాంతర (స్థిరం), నిలువు (గురుత్వం వల్ల తగ్గే) భాగాలుగా విడదీయండి. మార్గం ఒక పరావలయం.",
  "p.v":"ప్రక్షేపణ వేగం","p.th":"కోణం θ",
  "ex.cricket":"🏏 క్రికెట్ సిక్సర్","ex.football":"⚽ గోల్ కిక్","ex.fountain":"⛲ నీటి ఫౌంటెన్","ex.jump":"🏃 లాంగ్ జంప్",
  "v.v":"ప్రక్షేపణ వేగం v","v.th":"కోణం θ","v.vx":"క్షితిజ వేగం v cosθ","v.vy":"నిలువు వేగం v sinθ","v.T":"పయన కాలం T","v.H":"గరిష్ఠ ఎత్తు H","v.R":"వ్యాప్తి R",
  "t1":"క్షితిజ సమాంతరంగా: {v} × cos {th}° = {vx} m/s, ప్రయాణమంతా ఇదే.",
  "t2":"నిలువుగా: {v} × sin {th}° = {vy} m/s, దీన్ని గురుత్వం ప్రతి సెకనుకు {g} m/s తగ్గిస్తుంది.",
  "t3":"ఇది {T} s గాలిలో ఉండి {R} m దూరంలో పడుతుంది; మార్గంలో గరిష్ఠ ఎత్తు {H} m.",
  "t4.cricket":"బౌండరీ తాడు 65–75 m దూరంలో ఉంది: ఈ షాట్ సిక్సరా? (గాలి నిరోధం వల్ల నిజమైన బంతి కొంచెం తక్కువ దూరం వెళ్తుంది.)","t4.fountain":"ప్రతి నీటి బిందువు ఒకే పరావలయంలో వెళ్తుంది: నీటి ధారే మార్గాన్ని చూపిస్తుంది.",
  "t4.jump":"లాంగ్ జంప్ చేసేవారు దాదాపు 20° వద్ద ఎగురుతారు, 45° వద్ద కాదు: ఏటవాలు కోణంలో వారు వేగాన్ని నిలుపుకోలేరు.","t4.football":"అడగండి: వేగం మారకపోతే ఏ కోణం అత్యధిక దూరం కిక్ ఇస్తుంది? (గాలి లేకపోతే 45°.)",
  "c.rope":"తాడు 70 m","c.across":"క్షితిజ = {v} m/s","c.up":"నిలువు = {v} m/s","c.height":"ఎత్తు = {h} m",
  "q1":"బోర్డుపై: {v} m/s వేగంతో {th}° కోణంలో ప్రక్షేపించారు (g = {g} m/s²). పడే ముందు అది ఎంత దూరం వెళ్తుంది?",
  "q2":"ఒక బంతిని {v} m/s వేగంతో {th}° కోణంలో విసిరారు. అది ఎంతసేపు గాలిలో ఉంటుంది? (g = 9.8 m/s²)",
  "s2a":"నిలువు వేగం = {v} × sin {th}° = {u} m/s",
  "s2b":"T = 2 × నిలువు వేగం ÷ g",
  "q3":"ఒక బంతిని {v} m/s వేగంతో నిట్టనిలువుగా పైకి తన్నారు. అది ఎంత ఎత్తుకు వెళ్తుంది? (g = 9.8 m/s²)",
  "s3a":"గరిష్ఠ ఎత్తు వద్ద నిలువు వేగం 0",
  "q4":"{v} m/s వేగంతో 30°, 60° ప్రక్షేపణలను పోల్చండి. ఏది ఎక్కువ దూరం వెళ్తుంది?",
  "s4b":"రెండింటికీ R = {v}² × 0.866 ÷ 9.8",
  "a4":"రెండూ {R} m దూరంలో పడతాయి: మొత్తం 90° అయ్యే కోణాలకు వ్యాప్తి సమానం"
 },
 ta:{
  "t5":"தளத்தில் மாறா முடுக்கத்துடன் நடக்கும் எந்த இயக்கமும் r = r₀ + v₀t + ½at², v = v₀ + at ஐப் பின்பற்றும், x, y-க்குத் தனித்தனியாக. இங்கு a = (0, −{g}) m/s², எனவே t = {t} s (உச்சி) இல் x = {x} m, y = {H} m, v = ({vx}, 0) m/s.",
  "q5":"ஒரு துகள் ஆதியிலிருந்து திசைவேகம் ({vx}, {vy}) m/s, மாறா முடுக்கம் ({ax}, {ay}) m/s² உடன் புறப்படுகிறது. {t} s பின் அதன் நிலையையும் திசைவேகத்தையும் காண்க.",
  "name":"எறிபொருள் இயக்கம்",
  "idea":"எறி வேகத்தைக் கிடைத்தளக் கூறு (மாறாதது), செங்குத்துக் கூறு (ஈர்ப்பால் குறைவது) எனப் பிரியுங்கள். பாதை ஒரு பரவளையம்.",
  "p.v":"எறி வேகம்","p.th":"கோணம் θ",
  "ex.cricket":"🏏 கிரிக்கெட் சிக்ஸர்","ex.football":"⚽ கோல் உதை","ex.fountain":"⛲ நீரூற்று","ex.jump":"🏃 நீளம் தாண்டுதல்",
  "v.v":"எறி வேகம் v","v.th":"கோணம் θ","v.vx":"கிடைத்தள வேகம் v cosθ","v.vy":"செங்குத்து வேகம் v sinθ","v.T":"பறக்கும் நேரம் T","v.H":"பெரும உயரம் H","v.R":"கிடைத்தள நெடுக்கம் R",
  "t1":"கிடைத்தளம்: {v} × cos {th}° = {vx} m/s, பயணம் முழுவதும் இதே.",
  "t2":"செங்குத்து: {v} × sin {th}° = {vy} m/s, இதை ஈர்ப்பு ஒவ்வொரு வினாடியும் {g} m/s குறைக்கிறது.",
  "t3":"அது {T} s காற்றில் இருந்து {R} m தொலைவில் விழுகிறது; பாதையின் உச்சி {H} m.",
  "t4.cricket":"எல்லைக் கயிறு 65–75 m தொலைவில் உள்ளது: இந்த அடி சிக்ஸரா? (காற்றுத் தடையால் உண்மையான பந்து சற்றுக் குறைவாகச் செல்லும்.)","t4.fountain":"ஒவ்வொரு நீர்த்துளியும் ஒரே பரவளையத்தில் செல்கிறது: நீர்த்தாரையே பாதையைக் காட்டுகிறது.",
  "t4.jump":"நீளம் தாண்டுபவர்கள் சுமார் 20° இல் எழும்புகிறார்கள், 45° இல் அல்ல: செங்குத்தான கோணத்தில் வேகத்தைத் தக்கவைக்க முடியாது.","t4.football":"கேளுங்கள்: வேகம் மாறாவிட்டால் எந்தக் கோணம் மிக நீண்ட உதையைத் தரும்? (காற்று இல்லையெனில் 45°.)",
  "c.rope":"கயிறு 70 m","c.across":"கிடைத்தளம் = {v} m/s","c.up":"செங்குத்து = {v} m/s","c.height":"உயரம் = {h} m",
  "q1":"பலகையில்: {v} m/s வேகத்தில் {th}° கோணத்தில் எறியப்பட்டது (g = {g} m/s²). விழும் முன் அது எவ்வளவு தொலைவு செல்லும்?",
  "q2":"ஒரு பந்து {v} m/s வேகத்தில் {th}° கோணத்தில் எறியப்படுகிறது. அது எவ்வளவு நேரம் காற்றில் இருக்கும்? (g = 9.8 m/s²)",
  "s2a":"செங்குத்து வேகம் = {v} × sin {th}° = {u} m/s",
  "s2b":"T = 2 × செங்குத்து வேகம் ÷ g",
  "q3":"ஒரு பந்து {v} m/s வேகத்தில் நேராக மேலே உதைக்கப்படுகிறது. அது எவ்வளவு உயரம் செல்லும்? (g = 9.8 m/s²)",
  "s3a":"உச்சியில் செங்குத்து வேகம் 0",
  "q4":"{v} m/s வேகத்தில் 30°, 60° எறிதல்களை ஒப்பிடுங்கள். எது அதிகத் தொலைவு செல்லும்?",
  "s4b":"இரண்டுக்கும் R = {v}² × 0.866 ÷ 9.8",
  "a4":"இரண்டும் {R} m தொலைவில் விழும்: கூட்டுத்தொகை 90° ஆகும் கோணங்கள் ஒரே நெடுக்கத்தைத் தரும்"
 },
 kn:{
  "t5":"ಸಮತಲದಲ್ಲಿ ಸ್ಥಿರ ವೇಗೋತ್ಕರ್ಷದ ಪ್ರತಿಯೊಂದು ಚಲನೆಯೂ r = r₀ + v₀t + ½at², v = v₀ + at ಅನ್ನು ಪಾಲಿಸುತ್ತದೆ, x ಮತ್ತು y ಗೆ ಪ್ರತ್ಯೇಕವಾಗಿ. ಇಲ್ಲಿ a = (0, −{g}) m/s², ಆದ್ದರಿಂದ t = {t} s (ಶಿಖರ) ನಲ್ಲಿ x = {x} m, y = {H} m, v = ({vx}, 0) m/s.",
  "q5":"ಒಂದು ಕಣ ಮೂಲಬಿಂದುವಿನಿಂದ ವೇಗ ({vx}, {vy}) m/s ಮತ್ತು ಸ್ಥಿರ ವೇಗೋತ್ಕರ್ಷ ({ax}, {ay}) m/s² ಯೊಂದಿಗೆ ಹೊರಡುತ್ತದೆ. {t} s ನಂತರ ಅದರ ಸ್ಥಾನ ಮತ್ತು ವೇಗ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "name":"ಉತ್ಕ್ಷೇಪಕ ಚಲನೆ",
  "idea":"ಉಡಾವಣಾ ವೇಗವನ್ನು ಸಮತಲ (ಸ್ಥಿರ) ಮತ್ತು ಲಂಬ (ಗುರುತ್ವದಿಂದ ಕಡಿಮೆಯಾಗುವ) ಘಟಕಗಳಾಗಿ ವಿಭಜಿಸಿ. ಪಥವು ಒಂದು ಪರವಲಯ.",
  "p.v":"ಉಡಾವಣಾ ವೇಗ","p.th":"ಕೋನ θ",
  "ex.cricket":"🏏 ಕ್ರಿಕೆಟ್ ಸಿಕ್ಸರ್","ex.football":"⚽ ಗೋಲ್ ಕಿಕ್","ex.fountain":"⛲ ನೀರಿನ ಕಾರಂಜಿ","ex.jump":"🏃 ಉದ್ದ ಜಿಗಿತ",
  "v.v":"ಉಡಾವಣಾ ವೇಗ v","v.th":"ಕೋನ θ","v.vx":"ಸಮತಲ ವೇಗ v cosθ","v.vy":"ಲಂಬ ವೇಗ v sinθ","v.T":"ಹಾರಾಟದ ಅವಧಿ T","v.H":"ಗರಿಷ್ಠ ಎತ್ತರ H","v.R":"ವ್ಯಾಪ್ತಿ R",
  "t1":"ಸಮತಲ: {v} × cos {th}° = {vx} m/s, ಪಯಣದುದ್ದಕ್ಕೂ ಇದೇ.",
  "t2":"ಲಂಬ: {v} × sin {th}° = {vy} m/s, ಇದನ್ನು ಗುರುತ್ವವು ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ {g} m/s ಕಡಿಮೆ ಮಾಡುತ್ತದೆ.",
  "t3":"ಅದು {T} s ಗಾಳಿಯಲ್ಲಿದ್ದು {R} m ದೂರದಲ್ಲಿ ಬೀಳುತ್ತದೆ; ಪಥದ ಗರಿಷ್ಠ ಎತ್ತರ {H} m.",
  "t4.cricket":"ಬೌಂಡರಿ ಹಗ್ಗ 65–75 m ದೂರದಲ್ಲಿದೆ: ಈ ಹೊಡೆತ ಸಿಕ್ಸರ್ ಆಗುತ್ತದೆಯೇ? (ಗಾಳಿಯ ರೋಧದಿಂದ ನಿಜವಾದ ಚೆಂಡು ಸ್ವಲ್ಪ ಕಡಿಮೆ ದೂರ ಹೋಗುತ್ತದೆ.)","t4.fountain":"ಪ್ರತಿ ನೀರಿನ ಹನಿಯೂ ಒಂದೇ ಪರವಲಯದಲ್ಲಿ ಸಾಗುತ್ತದೆ: ನೀರಿನ ಧಾರೆಯೇ ಪಥವನ್ನು ತೋರಿಸುತ್ತದೆ.",
  "t4.jump":"ಉದ್ದ ಜಿಗಿತಗಾರರು ಸುಮಾರು 20° ನಲ್ಲಿ ಜಿಗಿಯುತ್ತಾರೆ, 45° ನಲ್ಲಿ ಅಲ್ಲ: ಕಡಿದಾದ ಕೋನದಲ್ಲಿ ಅವರು ವೇಗವನ್ನು ಉಳಿಸಿಕೊಳ್ಳಲಾರರು.","t4.football":"ಕೇಳಿ: ವೇಗ ಬದಲಾಗದಿದ್ದರೆ ಯಾವ ಕೋನ ಅತಿ ಉದ್ದದ ಒದೆತ ನೀಡುತ್ತದೆ? (ಗಾಳಿ ಇಲ್ಲದಿದ್ದರೆ 45°.)",
  "c.rope":"ಹಗ್ಗ 70 m","c.across":"ಸಮತಲ = {v} m/s","c.up":"ಲಂಬ = {v} m/s","c.height":"ಎತ್ತರ = {h} m",
  "q1":"ಫಲಕದಲ್ಲಿ: {v} m/s ವೇಗದಲ್ಲಿ {th}° ಕೋನದಲ್ಲಿ ಉಡಾಯಿಸಲಾಗಿದೆ (g = {g} m/s²). ಬೀಳುವ ಮೊದಲು ಅದು ಎಷ್ಟು ದೂರ ಸಾಗುತ್ತದೆ?",
  "q2":"ಒಂದು ಚೆಂಡನ್ನು {v} m/s ವೇಗದಲ್ಲಿ {th}° ಕೋನದಲ್ಲಿ ಎಸೆಯಲಾಗಿದೆ. ಅದು ಎಷ್ಟು ಹೊತ್ತು ಗಾಳಿಯಲ್ಲಿರುತ್ತದೆ? (g = 9.8 m/s²)",
  "s2a":"ಲಂಬ ವೇಗ = {v} × sin {th}° = {u} m/s",
  "s2b":"T = 2 × ಲಂಬ ವೇಗ ÷ g",
  "q3":"ಒಂದು ಚೆಂಡನ್ನು {v} m/s ವೇಗದಲ್ಲಿ ನೇರವಾಗಿ ಮೇಲಕ್ಕೆ ಒದೆಯಲಾಗಿದೆ. ಅದು ಎಷ್ಟು ಎತ್ತರಕ್ಕೆ ಹೋಗುತ್ತದೆ? (g = 9.8 m/s²)",
  "s3a":"ಅತ್ಯುನ್ನತ ಬಿಂದುವಿನಲ್ಲಿ ಲಂಬ ವೇಗ 0",
  "q4":"{v} m/s ವೇಗದಲ್ಲಿ 30° ಮತ್ತು 60° ಉಡಾವಣೆಗಳನ್ನು ಹೋಲಿಸಿ. ಯಾವುದು ಹೆಚ್ಚು ದೂರ ಹೋಗುತ್ತದೆ?",
  "s4b":"ಎರಡಕ್ಕೂ R = {v}² × 0.866 ÷ 9.8",
  "a4":"ಎರಡೂ {R} m ದೂರದಲ್ಲಿ ಬೀಳುತ್ತವೆ: ಮೊತ್ತ 90° ಆಗುವ ಕೋನಗಳು ಒಂದೇ ವ್ಯಾಪ್ತಿ ನೀಡುತ್ತವೆ"
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example, param = "double the …" words, other groups are read by parse()
kw:{
  en:{law:["projectile","trajectory","throw","thrown","kick","kicked","launch","launched","hit","range","parabola","cannon","ball","angle","fired"],
    ex:{cricket:["cricket","six","bat","batter","batsman","boundary"],football:["football","soccer","kick","goal","keeper"],fountain:["fountain","water","jet","hose","sprinkler"],jump:["long jump","jump","jumper","athlete","sand"]},
    param:{v:["speed","velocity"],th:["angle"]}},
  es:{law:["proyectil","trayectoria","lanza","patea","patada","golpea","alcance","parábola","pelota","ángulo"],
    ex:{cricket:["críquet","cricket","bate","bateador"],football:["fútbol","patada","saque","portería","gol"],fountain:["fuente","chorro","manguera","aspersor"],jump:["salto largo","salto de longitud","saltador","salto","atleta","arena"]},
    param:{v:["velocidad","rapidez"],th:["ángulo"]}},
  hi:{law:["प्रक्षेप्य","प्रक्षेप","फेंक","किक","उछाल","परास","परवलय","गेंद","कोण","मारी","मारा"],
    ex:{cricket:["क्रिकेट","छक्का","बल्ला","बल्लेबाज"],football:["फुटबॉल","फ़ुटबॉल","किक"],fountain:["फव्वारा","फ़व्वारा","पानी की धार","पाइप"],jump:["लंबी कूद","कूद","रेत"]},
    param:{v:["वेग","चाल"],th:["कोण"]}},
  te:{law:["ప్రక్షేపక","ప్రక్షేప","విసిరి","విసిర","కిక్","తన్న","కొట్టా","వ్యాప్తి","పరావలయ","బంతి","కోణం"],
    ex:{cricket:["క్రికెట్","సిక్సర్","సిక్స్","బ్యాట్","బౌండరీ"],football:["ఫుట్‌బాల్","ఫుట్బాల్","కిక్","తన్న","గోల్"],fountain:["ఫౌంటెన్","ఫౌంటైన్","నీటి ధార","జలధార","పైపు"],jump:["లాంగ్ జంప్","దూకు","దుముకు","జంప్","ఇసుక"]},
    param:{v:["వేగం","వేగాన్ని"],th:["కోణం","కోణాన్ని"]}},
  ta:{law:["எறிபொருள்","எறி","வீசு","உதை","அடிக்கப்","நெடுக்க","பரவளைய","பந்து","கோண"],
    ex:{cricket:["கிரிக்கெட்","சிக்ஸர்","சிக்சர்","மட்டை","பவுண்டரி"],football:["கால்பந்து","உதை","கோல்"],fountain:["நீரூற்று","நீர்த்தாரை","குழாய்"],jump:["நீளம் தாண்டு","தாண்டு","குதி","மணல்"]},
    param:{v:["வேக"],th:["கோண"]}},
  kn:{law:["ಉತ್ಕ್ಷೇಪಕ","ಎಸೆ","ಒದೆ","ಹೊಡೆ","ವ್ಯಾಪ್ತಿ","ಪರವಲಯ","ಚೆಂಡು","ಚೆಂಡನ್ನು","ಕೋನ"],
    ex:{cricket:["ಕ್ರಿಕೆಟ್","ಸಿಕ್ಸರ್","ಬ್ಯಾಟ್","ಬೌಂಡರಿ"],football:["ಫುಟ್‌ಬಾಲ್","ಫುಟ್ಬಾಲ್","ಒದೆ","ಕಿಕ್","ಗೋಲ್"],fountain:["ಕಾರಂಜಿ","ನೀರಿನ ಧಾರೆ","ಪೈಪ್"],jump:["ಉದ್ದ ಜಿಗಿತ","ಜಿಗಿ","ಮರಳು"]},
    param:{v:["ವೇಗವ","ವೇಗ "],th:["ಕೋನ"]}}
}
});
})(window.TB);
