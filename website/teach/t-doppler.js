// Doppler Effect — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='doppler', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const V=340;   // speed of sound in air (m/s)
const fm=x=>{ const a=Math.abs(x); return a>0&&a<0.01?fmt(x,Math.min(8,2-Math.floor(Math.log10(a)))):fmt(x); };
const N='(\\d+(?:\\.\\d+)?)';
const KHZ=new RegExp(N+'\\s*(khz|kilohertz|kilohercios?|किलोहर्ट्ज|కిలోహెర్ట్జ్|கிலோஹெர்ட்ஸ்|ಕಿಲೋಹರ್ಟ್ಜ್)');
const HZ=new RegExp(N+'\\s*(hz|hertz|hercios?|हर्ट्ज|హెర్ట్జ్|ஹெர்ட்ஸ்|ಹರ್ಟ್ಜ್)');
// circular wavefronts sent every Te seconds by a source that moves right at sPx px/s; waves spread at cPx px/s
function fronts(c,x0,sy,sPx,cPx,tau,Te,col){ c.save(); c.strokeStyle=col; c.lineWidth=2.5; const n=Math.floor(tau/Te);
  for(let k=Math.max(0,n-11);k<=n;k++){ const te=k*Te, R=cPx*(tau-te); if(R<3) continue; c.globalAlpha=clamp(1-R/820,0.12,1); c.beginPath(); c.arc(x0+sPx*te,sy,R,0,Math.PI*2); c.stroke(); }
  c.restore(); }
function ambulance(c,x,y,t){ c.fillStyle='#fafafa'; rr(c,x-70,y-40,140,62,10); c.fill(); c.fillStyle='#ff7043'; c.fillRect(x-70,y-4,140,10);
  c.fillStyle='#90caf9'; rr(c,x+30,y-32,32,22,4); c.fill(); const on=Math.floor(t*5)%2; c.fillStyle=on?'#e53935':'#1e88e5'; rr(c,x-24,y-52,22,12,3); c.fill(); c.fillStyle=on?'#1e88e5':'#e53935'; rr(c,x+2,y-52,22,12,3); c.fill();
  c.fillStyle='#263238'; [x-42,x+42].forEach(w=>{ c.beginPath(); c.arc(w,y+24,13,0,7); c.fill(); }); }
function engine(c,x,y){ c.fillStyle='#b71c1c'; rr(c,x-95,y-48,190,70,8); c.fill(); c.fillStyle='#fdd835'; c.fillRect(x-95,y-2,190,8); c.fillStyle='#bbdefb'; rr(c,x+50,y-38,34,24,4); c.fill(); rr(c,x-80,y-38,30,20,4); c.fill();
  c.fillStyle='#212121'; [x-70,x-30,x+30,x+70].forEach(w=>{ c.beginPath(); c.arc(w,y+26,12,0,7); c.fill(); }); }
function racecar(c,x,y){ c.fillStyle='#d32f2f'; c.beginPath(); c.moveTo(x-75,y+10); c.lineTo(x-70,y-12); c.lineTo(x+10,y-16); c.lineTo(x+80,y+2); c.lineTo(x+80,y+12); c.closePath(); c.fill();
  c.fillStyle='#212121'; c.fillRect(x-82,y-26,14,24); c.beginPath(); c.arc(x-4,y-18,10,Math.PI,0); c.fill(); [x-48,x+50].forEach(w=>{ c.beginPath(); c.arc(w,y+14,14,0,7); c.fill(); }); }
function batShape(c,x,y,s,flap){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#455a64'; c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(-20,-18-10*flap,-46,-6); c.quadraticCurveTo(-34,0,-30,10); c.quadraticCurveTo(-16,4,0,12);
  c.quadraticCurveTo(16,4,30,10); c.quadraticCurveTo(34,0,46,-6); c.quadraticCurveTo(20,-18-10*flap,0,0); c.fill(); c.beginPath(); c.arc(0,2,8,0,7); c.fill(); c.restore(); }
TB.topic({
id:ID, subj:'phy', ord:12.6, short:"f′ = f·v ÷ (v ∓ vₛ)",
hint:["speed"],
route:[{re:'doppler|\\bsiren|sirena|\\bpitch\\b|apparent frequency|frecuencia aparente', kw:'db', s:12}],
formula:'f′ = f × v ÷ (v ∓ v<sub>s</sub>)',
params:{ f:{l:'p.f',u:'Hz',min:100,max:60000,step:10}, vs:{l:'p.vs',u:'m/s',min:0,max:120,step:0.5,kind:'speed'} },
examples:[
  {id:'ambulance',set:{f:700,vs:25}},
  {id:'train',set:{f:400,vs:30}},
  {id:'bat',set:{f:40000,vs:8}},
  {id:'race',set:{f:300,vs:80}}
],
calc(p){ const fa=p.f*V/(V-p.vs), fb=p.f*V/(V+p.vs); return {fa,fb,df:fa-fb,la:(V-p.vs)/p.f,lb:(V+p.vs)/p.f,l0:V/p.f}; },
vals(p,r,ex){ return [[tx('v.f'),fmt(p.f)+' Hz'],[tx('v.vs'),fmt(p.vs)+' m/s ('+fmt(p.vs*3.6)+' km/h)'],[tx('v.fa'),fmt(r.fa,1)+' Hz'],[tx('v.fb'),fmt(r.fb,1)+' Hz'],[tx('v.la'),fm(r.la)+' m'],[tx('v.lb'),fm(r.lb)+' m']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const f=fmt(p.f), vs=fmt(p.vs), out=[], S=(k,v)=>tx('sw.'+k,v), id=['ambulance','train','bat','race'].includes(ex.id)?ex.id:'ambulance';
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  out.push(S('ex_'+id,{f})+'  '+(p.f>20000?S('high')+' ':'')+S('moves',{vs,kmh:fmt(p.vs*3.6)}));
  out.push(S('idea',{V:fmt(V)}));
  if(p.vs<=0){ out.push(S('still',{f})); }
  else {
    out.push(S('front',{f,V:fmt(V),vs,fa:fmt(r.fa,1)}));
    out.push(S('behind',{f,V:fmt(V),vs,fb:fmt(r.fb,1),df:fmt(r.df,1)}));
  }
  out.push(S('x_'+id));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return [tx('t1',{f:fmt(p.f),vs:fmt(p.vs),fa:fmt(r.fa,1),fb:fmt(r.fb,1)}), tx('t2',{la:fm(r.la),l0:fm(r.l0)}), tx('t3'),
  tx('t4.'+ex.id,{fa:fmt(r.fa,1),fb:fmt(r.fb,1),df:fmt(r.df,1),kmh:fmt(p.vs*3.6)})]; },
draw(c,W,H,p,r,t,ex){
  const done=t>=999, P=8, tau=done?P:t%P, bat=ex.id==='bat', ink=THEME.ink;
  const gy=bat?470:430, sy=bat?250:(ex.id==='race'?gy-22:gy-50), cPx=110, sPx=cPx*p.vs/V, x0=290, sx=x0+sPx*tau;
  if(bat){ sky(c,W,H,'#0b1026','#1c2a4a'); c.fillStyle='#e8eaf6'; c.beginPath(); c.arc(120,90,28,0,7); c.fill(); c.fillStyle='#1b2a1b'; c.fillRect(0,gy,W,H-gy);
    c.fillStyle='#243b24'; [60,200,760,900].forEach((x,i)=>{ c.beginPath(); c.arc(x,gy-20,46+i*4,0,7); c.fill(); }); }
  else { sky(c,W,H); c.fillStyle=ex.id==='race'?'#546e7a':'#607d8b'; c.fillRect(0,gy,W,H-gy); c.fillStyle='#8bc34a'; c.fillRect(0,gy+70,W,H-gy-70);
    if(ex.id==='ambulance'){ c.fillStyle='#fff'; for(let i=0;i<W;i+=80) c.fillRect(i+20,gy+32,44,6); }
    if(ex.id==='train'){ c.fillStyle='#795548'; for(let i=0;i<W;i+=26) c.fillRect(i,gy+8,12,22); c.fillStyle='#9e9e9e'; c.fillRect(0,gy+4,W,5); c.fillRect(0,gy+26,W,5); }
    if(ex.id==='race'){ c.fillStyle='#90a4ae'; c.fillRect(0,gy-120,W,60); const cols=['#ef5350','#ffca28','#42a5f5','#66bb6a','#ab47bc'];
      for(let i=0;i<48;i++){ c.fillStyle=cols[i%5]; c.beginPath(); c.arc(12+i*20,gy-100+(i%2)*18,6,0,7); c.fill(); } c.fillStyle='#fff'; for(let i=0;i<W;i+=40) c.fillRect(i,gy+60,20,6); } }
  c.save(); c.beginPath(); c.rect(0,0,W,gy); c.clip(); fronts(c,x0,sy,sPx,cPx,tau,0.45,bat?'#80deea':THEME.vel); c.restore();
  if(ex.id==='ambulance') ambulance(c,sx,sy,t); else if(ex.id==='train') engine(c,sx,sy); else if(ex.id==='race') racecar(c,sx,sy); else batShape(c,sx,sy,1.3,done?0:Math.sin(t*12));
  if(p.vs>0) arrow(c,sx+(bat?40:90),sy-(bat?40:70),sx+(bat?40:90)+20+p.vs*0.8,sy-(bat?40:70),THEME.force);
  if(bat){ const wob=done?0:6*Math.sin(t*3); c.fillStyle='#ffe082'; c.beginPath(); c.ellipse(880,sy+wob,10,6,0,0,7); c.fill(); label(c,tx('c.moth'),880,sy+40,'#ffe082',15); }
  else { person(c,885,gy,1.1,'#ffb74d'); person(c,70,gy,1.1,'#90caf9'); }
  const ly=bat?380:gy-150, fc=bat?'#ffe082':THEME.gold, bc=bat?'#b3e5fc':THEME.vel;
  label(c,'👂 '+tx('c.front')+': '+fmt(r.fa,1)+' Hz',W-20,ly,fc,17,'right'); label(c,'λ = '+fm(r.la)+' m',W-20,ly+32,fc,15,'right');
  label(c,'👂 '+tx('c.behind')+': '+fmt(r.fb,1)+' Hz',20,ly,bc,17,'left'); label(c,'λ = '+fm(r.lb)+' m',20,ly+32,bc,15,'left');
  readout(c,['f = '+fmt(p.f)+' Hz','vₛ = '+fmt(p.vs)+' m/s','f·v ÷ (v − vₛ) = '+fmt(r.fa,1)+' Hz','f·v ÷ (v + vₛ) = '+fmt(r.fb,1)+' Hz'],W-330,12);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{f:fmt(p.f),vs:fmt(p.vs)}),steps:['f′ = f × v ÷ (v − vₛ)',`f′ = ${fmt(p.f)} × 340 ÷ (340 − ${fmt(p.vs)})`],ans:`f′ = ${fmt(r.fa,1)} Hz`};
  const f2=pick([360,450,540,720,900]), v2=pick([20,30,40,60]);
  const q2={q:tx('q2',{f:f2,vs:v2}),steps:['f′ = f × v ÷ (v + vₛ)',`f′ = ${f2} × 340 ÷ (340 + ${v2}) = ${f2*340} ÷ ${340+v2}`],ans:`f′ = ${fmt(f2*340/(340+v2),1)} Hz`};
  const Q3=pick([[600,680,40],[500,680,90],[750,850,40],[300,340,40],[450,510,40],[810,1020,70]]);
  const q3={q:tx('q3',{f:Q3[0],f2:Q3[1]}),steps:[tx('s3a'),`v − vₛ = ${Q3[0]} × 340 ÷ ${Q3[1]} = ${340-Q3[2]} m/s`,`vₛ = 340 − ${340-Q3[2]}`],ans:`vₛ = ${Q3[2]} m/s`};
  const f4=pick([500,700,1000,1200]), v4=pick([10,20,25,30]), a=f4*340/(340-v4), b=f4*340/(340+v4);
  const q4={q:tx('q4',{f:f4,vs:v4}),steps:[`f₁ = ${f4} × 340 ÷ (340 − ${v4}) = ${fmt(a,1)} Hz`,`f₂ = ${f4} × 340 ÷ (340 + ${v4}) = ${fmt(b,1)} Hz`,`Δf = f₁ − f₂`],ans:`Δf = ${fmt(a-b,1)} Hz`};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){
  const take=v=>{ const n=nums.find(n=>n.kind!=='used'&&n.v===v); if(n) n.kind='used'; };
  let m; if((m=KHZ.exec(q))){ setP('f',+m[1]*1000); take(+m[1]); } else if((m=HZ.exec(q))){ setP('f',+m[1]); take(+m[1]); }
  const vs=x.byKind('speed'); if(vs[0]) setP('vs',vs[0].v*vs[0].f);
},
tests:[
  ["en","doppler: ambulance siren of 700 Hz coming towards me at 25 m/s","ambulance",{"f":700,"vs":25}],
  ["en","train horn 400 Hz, the train passes the crossing at 108 km/h; how does the pitch change?","train",{"f":400,"vs":30}],
  ["en","a bat sends 40 kHz calls while flying at 8 m/s towards a moth, doppler shift","bat",{"f":40000,"vs":8}],
  ["en","race car engine note 300 Hz passing the grandstand at 80 m/s, doppler","race",{"f":300,"vs":80}],
  ["es","efecto doppler: sirena de ambulancia de 700 Hz que se acerca a 25 m/s","ambulance",{"f":700,"vs":25}],
  ["es","efecto doppler de un coche de carreras de 300 Hz a 80 m/s","race",{"f":300,"vs":80}],
  ["hi","डॉप्लर प्रभाव: 400 Hz का हॉर्न बजाती रेलगाड़ी 30 m/s से","train",{"f":400,"vs":30}],
  ["hi","डॉप्लर: 700 Hz का एम्बुलेंस सायरन 25 m/s से पास आ रहा है","ambulance",{"f":700,"vs":25}],
  ["te","డాప్లర్ ప్రభావం: 700 Hz అంబులెన్స్ సైరన్ 25 m/s వేగంతో","ambulance",{"f":700,"vs":25}],
  ["te","డాప్లర్: 400 Hz హారన్‌తో రైలు 30 m/s వేగంతో","train",{"f":400,"vs":30}],
  ["ta","டாப்ளர் விளைவு: வௌவால் 40 kHz ஒலி, 8 m/s வேகத்தில் அந்துப்பூச்சியை நோக்கி","bat",{"f":40000,"vs":8}],
  ["ta","டாப்ளர்: 300 Hz பந்தய கார் 80 m/s வேகத்தில்","race",{"f":300,"vs":80}],
  ["kn","ಡಾಪ್ಲರ್ ಪರಿಣಾಮ: ರೇಸ್ ಕಾರಿನ ಎಂಜಿನ್ 300 Hz, 80 m/s ವೇಗ","race",{"f":300,"vs":80}],
  ["kn","ಡಾಪ್ಲರ್: ಬಾವಲಿ 40 kHz ಕೂಗು, 8 m/s ವೇಗದಲ್ಲಿ ಪತಂಗದತ್ತ","bat",{"f":40000,"vs":8}]
],
i18n:{
 en:{
   "sw.ex_ambulance":"An ambulance siren sends out sound at {f} Hz (hertz: sound waves each second; more waves per second = a higher note).","sw.ex_train":"A train horn sends out sound at {f} Hz (hertz: sound waves each second; more waves per second = a higher note).","sw.ex_bat":"A flying bat sends out a call at {f} Hz (hertz: sound waves each second; more waves per second = a higher note).","sw.ex_race":"A race car's engine makes a sound at {f} Hz (hertz: sound waves each second; more waves per second = a higher note).","sw.high":"That is too high for people to hear.","sw.moves":"It moves at {vs} m/s ({kmh} km/h).","sw.idea":"Sound moves at about {V} m/s. A moving source <b>catches up</b> with its own waves in front, squeezing them, and leaves them stretched out behind. Squeezed waves sound <b>higher</b>.","sw.still":"It is standing still, so the waves are not squeezed: everyone hears the same {f} Hz.","sw.front":"In front: {f} × {V} ÷ ({V} − {vs}) = <b>{fa} Hz</b>, a higher note.","sw.behind":"Behind: {f} × {V} ÷ ({V} + {vs}) = <b>{fb} Hz</b>, a lower note. So as it passes, the note <b>drops</b> by {df} Hz: \"neee-ooow\".","sw.x_ambulance":"The driver hears no change, because the siren moves with the driver.","sw.x_train":"Stand well back from a level crossing when a train passes.","sw.x_bat":"The echo from a moth comes back shifted too, telling the bat if the moth is coming closer or flying away.","sw.x_race":"Police radar and speed guns use the same idea with radio waves to measure speed.","sw.try":"Try it: raise the speed slider and watch the waves bunch up in front (marked \"ahead\").",
  "name":"Doppler Effect",
  "fsub":"source coming towards you: f′ = f·v ÷ (v − vₛ); going away: f′ = f·v ÷ (v + vₛ); v = 340 m/s in air",
  "idea":"When a sound source moves, its waves bunch up in front and spread out behind. So the pitch is higher as it comes towards you and lower as it goes away.",
  "p.f":"source frequency f","p.vs":"source speed vₛ",
  "ex.ambulance":"🚑 Ambulance siren passing","ex.train":"🚆 Train horn at a crossing","ex.bat":"🦇 Bat calling to a moth","ex.race":"🏎️ Race car past the stands",
  "v.f":"frequency sent","v.vs":"source speed","v.fa":"heard in front","v.fb":"heard behind","v.la":"wavelength in front","v.lb":"wavelength behind",
  "t1":"The source sends {f} Hz while moving at {vs} m/s. Ahead of it you hear {fa} Hz; behind it you hear {fb} Hz.",
  "t2":"Each new crest starts a little further forward, so the crests ahead are squeezed (λ = {la} m instead of {l0} m) and more of them reach your ear each second.",
  "t3":"Ask: does the driver hear the pitch change? (No: the driver moves with the source, so for the driver the waves are not squeezed.)",
  "t4.ambulance":"The familiar 'neee-ooow': the siren is higher as the ambulance comes and drops suddenly as it passes, here from {fa} Hz to {fb} Hz.",
  "t4.train":"Stand well back from a level crossing: the horn's pitch falls by {df} Hz as the train passes you at {kmh} km/h.",
  "t4.bat":"Bats use this shift: the echo from a moth comes back at a slightly different pitch, which tells the bat whether the moth is coming closer or moving away.",
  "t4.race":"Speed guns at cricket grounds and police radar use the same idea with radio waves: the size of the shift gives the speed.",
  "q1":"On the board: a source of {f} Hz moves towards you at {vs} m/s. Sound travels at 340 m/s. What frequency do you hear?",
  "q2":"A train sounding a {f} Hz horn moves away from you at {vs} m/s. Taking v = 340 m/s, what frequency do you hear?",
  "q3":"A siren sends {f} Hz. As the vehicle comes towards you, you hear {f2} Hz. Taking v = 340 m/s, how fast is it moving?",
  "q4":"A {f} Hz siren passes you at {vs} m/s. By how much does the frequency you hear drop as it goes by? (v = 340 m/s)",
  "s3a":"Rearrange: v − vₛ = f × v ÷ f′",
  "c.front":"ahead","c.behind":"behind","c.moth":"moth"
 },
 es:{
   "sw.ex_ambulance":"La sirena de una ambulancia emite sonido a {f} Hz (hercios: ondas de sonido cada segundo; más ondas por segundo = una nota más aguda).","sw.ex_train":"La bocina de un tren emite sonido a {f} Hz (hercios: ondas de sonido cada segundo; más ondas por segundo = una nota más aguda).","sw.ex_bat":"Un murciélago en vuelo emite un chillido a {f} Hz (hercios: ondas de sonido cada segundo; más ondas por segundo = una nota más aguda).","sw.ex_race":"El motor de un coche de carreras hace un sonido a {f} Hz (hercios: ondas de sonido cada segundo; más ondas por segundo = una nota más aguda).","sw.high":"Es demasiado agudo para que lo oigan las personas.","sw.moves":"Se mueve a {vs} m/s ({kmh} km/h).","sw.idea":"El sonido viaja a unos {V} m/s. Una fuente que se mueve <b>alcanza</b> a sus propias ondas por delante, las aprieta, y deja las de atrás estiradas. Las ondas apretadas suenan más <b>agudas</b>.","sw.still":"Está quieta, así que las ondas no se aprietan: todos oyen los mismos {f} Hz.","sw.front":"Delante: {f} × {V} ÷ ({V} − {vs}) = <b>{fa} Hz</b>, una nota más aguda.","sw.behind":"Detrás: {f} × {V} ÷ ({V} + {vs}) = <b>{fb} Hz</b>, una nota más grave. Así que al pasar, la nota <b>baja</b> {df} Hz: \"niii-uuum\".","sw.x_ambulance":"El conductor no oye ningún cambio, porque la sirena se mueve con él.","sw.x_train":"Quédate bien lejos de un paso a nivel cuando pasa un tren.","sw.x_bat":"El eco de una polilla también vuelve desplazado, y le dice al murciélago si la polilla se acerca o se aleja.","sw.x_race":"El radar de la policía y las pistolas de velocidad usan la misma idea con ondas de radio para medir la velocidad.","sw.try":"Pruébalo: sube el control de velocidad y mira cómo las ondas se amontonan delante (marcado \"delante\").",
  "name":"Efecto Doppler",
  "fsub":"fuente que se acerca: f′ = f·v ÷ (v − vₛ); que se aleja: f′ = f·v ÷ (v + vₛ); v = 340 m/s en el aire",
  "idea":"Cuando una fuente de sonido se mueve, sus ondas se amontonan delante y se separan detrás. Por eso el tono es más agudo cuando se acerca y más grave cuando se aleja.",
  "p.f":"frecuencia de la fuente f","p.vs":"velocidad de la fuente vₛ",
  "ex.ambulance":"🚑 Sirena de ambulancia que pasa","ex.train":"🚆 Bocina del tren en un paso a nivel","ex.bat":"🦇 Murciélago llamando a una polilla","ex.race":"🏎️ Coche de carreras ante la grada",
  "v.f":"frecuencia emitida","v.vs":"velocidad de la fuente","v.fa":"se oye delante","v.fb":"se oye detrás","v.la":"longitud de onda delante","v.lb":"longitud de onda detrás",
  "t1":"La fuente emite {f} Hz mientras se mueve a {vs} m/s. Delante se oyen {fa} Hz; detrás se oyen {fb} Hz.",
  "t2":"Cada nueva cresta sale un poco más adelante, así que las crestas de delante se juntan (λ = {la} m en lugar de {l0} m) y llegan más al oído cada segundo.",
  "t3":"Pregunta: ¿el conductor oye el cambio de tono? (No: se mueve con la fuente, así que para él las ondas no se comprimen.)",
  "t4.ambulance":"El conocido «niii-uuu»: la sirena suena más aguda al acercarse y baja de golpe al pasar, aquí de {fa} Hz a {fb} Hz.",
  "t4.train":"Quédate lejos del paso a nivel: el tono de la bocina baja {df} Hz cuando el tren pasa a {kmh} km/h.",
  "t4.bat":"Los murciélagos usan este cambio: el eco de una polilla vuelve con un tono algo distinto, y así saben si se acerca o se aleja.",
  "t4.race":"Las pistolas de velocidad del críquet y el radar de la policía usan la misma idea con ondas de radio: el tamaño del cambio da la velocidad.",
  "q1":"En la pizarra: una fuente de {f} Hz se acerca a ti a {vs} m/s. El sonido viaja a 340 m/s. ¿Qué frecuencia oyes?",
  "q2":"Un tren con una bocina de {f} Hz se aleja de ti a {vs} m/s. Con v = 340 m/s, ¿qué frecuencia oyes?",
  "q3":"Una sirena emite {f} Hz. Cuando el vehículo se acerca, oyes {f2} Hz. Con v = 340 m/s, ¿a qué velocidad va?",
  "q4":"Una sirena de {f} Hz pasa junto a ti a {vs} m/s. ¿Cuánto baja la frecuencia que oyes al pasar? (v = 340 m/s)",
  "s3a":"Despeja: v − vₛ = f × v ÷ f′",
  "c.front":"delante","c.behind":"detrás","c.moth":"polilla"
 },
 hi:{
   "sw.ex_ambulance":"एम्बुलेंस का सायरन {f} Hz की ध्वनि भेजता है (हर्ट्ज़: हर सेकंड में ध्वनि तरंगें; हर सेकंड ज़्यादा तरंगें = ऊँचा सुर)।","sw.ex_train":"ट्रेन का हॉर्न {f} Hz की ध्वनि भेजता है (हर्ट्ज़: हर सेकंड में ध्वनि तरंगें; हर सेकंड ज़्यादा तरंगें = ऊँचा सुर)।","sw.ex_bat":"उड़ता चमगादड़ {f} Hz की पुकार भेजता है (हर्ट्ज़: हर सेकंड में ध्वनि तरंगें; हर सेकंड ज़्यादा तरंगें = ऊँचा सुर)।","sw.ex_race":"रेसिंग कार का इंजन {f} Hz की ध्वनि करता है (हर्ट्ज़: हर सेकंड में ध्वनि तरंगें; हर सेकंड ज़्यादा तरंगें = ऊँचा सुर)।","sw.high":"यह लोगों के सुनने के लिए बहुत ऊँचा है।","sw.moves":"यह {vs} m/s ({kmh} km/h) से चलता है।","sw.idea":"ध्वनि लगभग {V} m/s से चलती है। चलता हुआ स्रोत आगे अपनी ही तरंगों को <b>पकड़ लेता</b> है, उन्हें दबा देता है, और पीछे उन्हें खींचकर छोड़ता है। दबी हुई तरंगें <b>ऊँची</b> सुनाई देती हैं।","sw.still":"यह स्थिर खड़ा है, इसलिए तरंगें दबती नहीं: सबको वही {f} Hz सुनाई देता है।","sw.front":"आगे: {f} × {V} ÷ ({V} − {vs}) = <b>{fa} Hz</b>, ऊँचा सुर।","sw.behind":"पीछे: {f} × {V} ÷ ({V} + {vs}) = <b>{fb} Hz</b>, नीचा सुर। इसलिए पास से गुज़रते समय सुर {df} Hz <b>गिर</b> जाता है: \"नीईई-ऊँऊँ\"।","sw.x_ambulance":"चालक को कोई बदलाव सुनाई नहीं देता, क्योंकि सायरन चालक के साथ चलता है।","sw.x_train":"ट्रेन गुज़रते समय रेलवे फाटक से काफ़ी पीछे खड़े रहो।","sw.x_bat":"पतंगे से लौटी गूँज भी बदली हुई आती है, जिससे चमगादड़ को पता चलता है कि पतंगा पास आ रहा है या दूर उड़ रहा है।","sw.x_race":"पुलिस के रडार और स्पीड गन इसी विचार को रेडियो तरंगों के साथ गति मापने में इस्तेमाल करते हैं।","sw.try":"करके देखो: चाल का स्लाइडर बढ़ाओ और तरंगों को आगे (\"आगे\" लिखा) सिमटते देखो।",
  "name":"डॉप्लर प्रभाव",
  "fsub":"स्रोत पास आ रहा हो: f′ = f·v ÷ (v − vₛ); दूर जा रहा हो: f′ = f·v ÷ (v + vₛ); हवा में v = 340 m/s",
  "idea":"जब ध्वनि का स्रोत चलता है, तो उसकी तरंगें आगे सिकुड़ जाती हैं और पीछे फैल जाती हैं। इसलिए पास आते समय तारत्व ऊँचा और दूर जाते समय नीचा सुनाई देता है।",
  "p.f":"स्रोत की आवृत्ति f","p.vs":"स्रोत की चाल vₛ",
  "ex.ambulance":"🚑 गुज़रती एम्बुलेंस का सायरन","ex.train":"🚆 फाटक पर रेलगाड़ी का हॉर्न","ex.bat":"🦇 पतंगे को पुकारता चमगादड़","ex.race":"🏎️ दर्शकों के सामने से रेस कार",
  "v.f":"भेजी गई आवृत्ति","v.vs":"स्रोत की चाल","v.fa":"आगे सुनाई दे","v.fb":"पीछे सुनाई दे","v.la":"आगे तरंगदैर्ध्य","v.lb":"पीछे तरंगदैर्ध्य",
  "t1":"स्रोत {vs} m/s से चलते हुए {f} Hz भेजता है। उसके आगे {fa} Hz और पीछे {fb} Hz सुनाई देता है।",
  "t2":"हर नया शृंग थोड़ा आगे से शुरू होता है, इसलिए आगे के शृंग पास-पास आ जाते हैं (λ = {la} m, न कि {l0} m) और हर सेकंड ज़्यादा शृंग कान तक पहुँचते हैं।",
  "t3":"पूछिए: क्या चालक को तारत्व बदलता सुनाई देता है? (नहीं: चालक स्रोत के साथ चलता है, इसलिए उसके लिए तरंगें नहीं सिकुड़तीं।)",
  "t4.ambulance":"जानी-पहचानी 'नीईई-औंऊ': एम्बुलेंस पास आते समय सायरन ऊँचा होता है और गुज़रते ही अचानक नीचा हो जाता है, यहाँ {fa} Hz से {fb} Hz।",
  "t4.train":"रेलवे फाटक से दूर खड़े रहें: रेलगाड़ी {kmh} km/h से गुज़रते समय हॉर्न की आवृत्ति {df} Hz गिर जाती है।",
  "t4.bat":"चमगादड़ इसी बदलाव का उपयोग करते हैं: पतंगे से लौटी प्रतिध्वनि का तारत्व थोड़ा बदला होता है, जिससे पता चलता है कि पतंगा पास आ रहा है या दूर जा रहा है।",
  "t4.race":"क्रिकेट मैदान की स्पीड गन और पुलिस रडार यही विचार रेडियो तरंगों के साथ अपनाते हैं: बदलाव कितना है, उससे चाल पता चलती है।",
  "q1":"बोर्ड पर: {f} Hz का स्रोत {vs} m/s से आपकी ओर आ रहा है। ध्वनि की चाल 340 m/s है। आपको कितनी आवृत्ति सुनाई देगी?",
  "q2":"{f} Hz का हॉर्न बजाती रेलगाड़ी {vs} m/s से आपसे दूर जा रही है। v = 340 m/s लेकर बताइए, आपको कितनी आवृत्ति सुनाई देगी?",
  "q3":"एक सायरन {f} Hz भेजता है। वाहन पास आते समय आपको {f2} Hz सुनाई देता है। v = 340 m/s लेकर बताइए, वाहन की चाल कितनी है?",
  "q4":"{f} Hz का सायरन {vs} m/s से आपके पास से गुज़रता है। गुज़रते समय सुनाई देने वाली आवृत्ति कितनी गिरती है? (v = 340 m/s)",
  "s3a":"सूत्र बदलें: v − vₛ = f × v ÷ f′",
  "c.front":"आगे","c.behind":"पीछे","c.moth":"पतंगा"
 },
 te:{
   "sw.ex_ambulance":"అంబులెన్స్ సైరన్ {f} Hz ధ్వనిని పంపుతుంది (హెర్ట్జ్: ప్రతి సెకనుకు ధ్వని తరంగాలు; సెకనుకు ఎక్కువ తరంగాలు = ఎక్కువ స్వరం).","sw.ex_train":"రైలు హారన్ {f} Hz ధ్వనిని పంపుతుంది (హెర్ట్జ్: ప్రతి సెకనుకు ధ్వని తరంగాలు; సెకనుకు ఎక్కువ తరంగాలు = ఎక్కువ స్వరం).","sw.ex_bat":"ఎగిరే గబ్బిలం {f} Hz పిలుపును పంపుతుంది (హెర్ట్జ్: ప్రతి సెకనుకు ధ్వని తరంగాలు; సెకనుకు ఎక్కువ తరంగాలు = ఎక్కువ స్వరం).","sw.ex_race":"రేసింగ్ కారు ఇంజిన్ {f} Hz ధ్వని చేస్తుంది (హెర్ట్జ్: ప్రతి సెకనుకు ధ్వని తరంగాలు; సెకనుకు ఎక్కువ తరంగాలు = ఎక్కువ స్వరం).","sw.high":"ఇది మనుషులు వినలేనంత ఎక్కువ స్వరం.","sw.moves":"ఇది {vs} m/s ({kmh} km/h) వేగంతో కదులుతుంది.","sw.idea":"ధ్వని సుమారు {V} m/s వేగంతో ప్రయాణిస్తుంది. కదిలే జనకం ముందు తన సొంత తరంగాలను <b>అందుకుంటుంది</b>, వాటిని నొక్కుతుంది, వెనుక వాటిని సాగదీసి వదులుతుంది. నొక్కిన తరంగాలు <b>ఎక్కువ స్వరంతో</b> వినిపిస్తాయి.","sw.still":"ఇది కదలకుండా ఉంది, కాబట్టి తరంగాలు నొక్కబడవు: అందరికీ అదే {f} Hz వినిపిస్తుంది.","sw.front":"ముందు: {f} × {V} ÷ ({V} − {vs}) = <b>{fa} Hz</b>, ఎక్కువ స్వరం.","sw.behind":"వెనుక: {f} × {V} ÷ ({V} + {vs}) = <b>{fb} Hz</b>, తక్కువ స్వరం. కాబట్టి అది దాటి వెళ్తున్నప్పుడు స్వరం {df} Hz <b>పడిపోతుంది</b>: \"నీఈఈ-ఊఊం\".","sw.x_ambulance":"డ్రైవర్‌కు ఏ మార్పూ వినిపించదు, ఎందుకంటే సైరన్ డ్రైవర్‌తో పాటే కదులుతుంది.","sw.x_train":"రైలు వెళ్తున్నప్పుడు లెవెల్ క్రాసింగ్ నుంచి బాగా వెనక్కి నిలబడు.","sw.x_bat":"చిమ్మట నుంచి తిరిగి వచ్చే ప్రతిధ్వని కూడా మారి వస్తుంది, చిమ్మట దగ్గరికి వస్తోందో దూరంగా ఎగురుతోందో గబ్బిలానికి చెబుతుంది.","sw.x_race":"పోలీసు రాడార్, స్పీడ్ గన్‌లు వేగాన్ని కొలవడానికి రేడియో తరంగాలతో ఇదే ఆలోచనను వాడతాయి.","sw.try":"ప్రయత్నించు: వేగం స్లైడర్‌ను పెంచి, తరంగాలు ముందు (\"ముందు\" అని గుర్తు) గుమిగూడటం చూడు.",
  "name":"డాప్లర్ ప్రభావం",
  "fsub":"జనకం దగ్గరకు వస్తుంటే: f′ = f·v ÷ (v − vₛ); దూరంగా వెళ్తుంటే: f′ = f·v ÷ (v + vₛ); గాలిలో v = 340 m/s",
  "idea":"ధ్వని జనకం కదిలినప్పుడు దాని తరంగాలు ముందు దగ్గరగా కూడి, వెనుక విస్తరిస్తాయి. అందుకే దగ్గరకు వస్తున్నప్పుడు కీచుదనం ఎక్కువగా, దూరమవుతున్నప్పుడు తక్కువగా వినిపిస్తుంది.",
  "p.f":"జనకం పౌనఃపున్యం f","p.vs":"జనకం వేగం vₛ",
  "ex.ambulance":"🚑 దాటిపోతున్న అంబులెన్స్ సైరన్","ex.train":"🚆 లెవెల్ క్రాసింగ్ వద్ద రైలు హారన్","ex.bat":"🦇 చిమ్మటను పిలిచే గబ్బిలం","ex.race":"🏎️ ప్రేక్షకుల ముందు రేస్ కారు",
  "v.f":"పంపిన పౌనఃపున్యం","v.vs":"జనకం వేగం","v.fa":"ముందు వినిపించేది","v.fb":"వెనుక వినిపించేది","v.la":"ముందు తరంగదైర్ఘ్యం","v.lb":"వెనుక తరంగదైర్ఘ్యం",
  "t1":"జనకం {vs} m/s వేగంతో కదులుతూ {f} Hz పంపుతుంది. దాని ముందు {fa} Hz, వెనుక {fb} Hz వినిపిస్తుంది.",
  "t2":"ప్రతి కొత్త శృంగం కొంచెం ముందు నుంచి మొదలవుతుంది, కాబట్టి ముందున్న శృంగాలు దగ్గరవుతాయి (λ = {la} m, {l0} m కాదు); సెకనుకు ఎక్కువ శృంగాలు చెవిని చేరతాయి.",
  "t3":"అడగండి: డ్రైవర్‌కు కీచుదనం మారినట్లు వినిపిస్తుందా? (లేదు: డ్రైవర్ జనకంతో పాటే కదులుతాడు, కాబట్టి అతనికి తరంగాలు కుదించబడవు.)",
  "t4.ambulance":"అందరికీ తెలిసిన 'నీఈఈ-యౌఊ': అంబులెన్స్ దగ్గరకు వస్తున్నప్పుడు సైరన్ కీచుగా ఉండి, దాటగానే హఠాత్తుగా తగ్గుతుంది; ఇక్కడ {fa} Hz నుంచి {fb} Hz కు.",
  "t4.train":"లెవెల్ క్రాసింగ్‌కు దూరంగా నిలబడండి: రైలు {kmh} km/h వేగంతో దాటినప్పుడు హారన్ పౌనఃపున్యం {df} Hz తగ్గుతుంది.",
  "t4.bat":"గబ్బిలాలు ఈ మార్పును వాడుకుంటాయి: చిమ్మట నుంచి వచ్చే ప్రతిధ్వని కీచుదనం కొద్దిగా మారుతుంది; దాంతో చిమ్మట దగ్గరవుతోందా, దూరమవుతోందా అని తెలుసుకుంటాయి.",
  "t4.race":"క్రికెట్ మైదానంలోని స్పీడ్ గన్, పోలీసు రాడార్ ఇదే ఆలోచనను రేడియో తరంగాలతో వాడతాయి: మార్పు ఎంత అనే దాని నుంచి వేగం తెలుస్తుంది.",
  "q1":"బోర్డుపై: {f} Hz జనకం {vs} m/s వేగంతో మీ వైపు వస్తోంది. ధ్వని వేగం 340 m/s. మీకు ఎంత పౌనఃపున్యం వినిపిస్తుంది?",
  "q2":"{f} Hz హారన్ మోగిస్తున్న రైలు {vs} m/s వేగంతో మీ నుంచి దూరంగా వెళ్తోంది. v = 340 m/s తీసుకుంటే మీకు ఎంత పౌనఃపున్యం వినిపిస్తుంది?",
  "q3":"ఒక సైరన్ {f} Hz పంపుతుంది. వాహనం మీ వైపు వస్తున్నప్పుడు మీకు {f2} Hz వినిపిస్తుంది. v = 340 m/s తీసుకుంటే వాహనం వేగం ఎంత?",
  "q4":"{f} Hz సైరన్ {vs} m/s వేగంతో మిమ్మల్ని దాటిపోతుంది. దాటేటప్పుడు వినిపించే పౌనఃపున్యం ఎంత తగ్గుతుంది? (v = 340 m/s)",
  "s3a":"సూత్రాన్ని మార్చండి: v − vₛ = f × v ÷ f′",
  "c.front":"ముందు","c.behind":"వెనుక","c.moth":"చిమ్మట"
 },
 ta:{
   "sw.ex_ambulance":"ஆம்புலன்ஸ் சைரன் {f} Hz ஒலியை அனுப்புகிறது (ஹெர்ட்ஸ்: ஒவ்வொரு வினாடியும் ஒலி அலைகள்; வினாடிக்கு அதிக அலைகள் = உயர்ந்த சுரம்).","sw.ex_train":"ரயிலின் ஒலிப்பான் {f} Hz ஒலியை அனுப்புகிறது (ஹெர்ட்ஸ்: ஒவ்வொரு வினாடியும் ஒலி அலைகள்; வினாடிக்கு அதிக அலைகள் = உயர்ந்த சுரம்).","sw.ex_bat":"பறக்கும் வௌவால் {f} Hz அழைப்பை அனுப்புகிறது (ஹெர்ட்ஸ்: ஒவ்வொரு வினாடியும் ஒலி அலைகள்; வினாடிக்கு அதிக அலைகள் = உயர்ந்த சுரம்).","sw.ex_race":"பந்தயக் காரின் இயந்திரம் {f} Hz ஒலி எழுப்புகிறது (ஹெர்ட்ஸ்: ஒவ்வொரு வினாடியும் ஒலி அலைகள்; வினாடிக்கு அதிக அலைகள் = உயர்ந்த சுரம்).","sw.high":"இது மனிதர்கள் கேட்க முடியாத அளவு உயர்ந்தது.","sw.moves":"இது {vs} m/s ({kmh} km/h) வேகத்தில் நகர்கிறது.","sw.idea":"ஒலி சுமார் {V} m/s வேகத்தில் செல்கிறது. நகரும் மூலம் முன்னால் தன் சொந்த அலைகளைப் <b>பிடித்து</b> நெருக்குகிறது, பின்னால் அவற்றை நீட்டி விடுகிறது. நெருக்கப்பட்ட அலைகள் <b>உயர்ந்த</b> சுரமாகக் கேட்கின்றன.","sw.still":"இது அசையாமல் நிற்கிறது, எனவே அலைகள் நெருக்கப்படுவதில்லை: எல்லோருக்கும் அதே {f} Hz கேட்கிறது.","sw.front":"முன்னால்: {f} × {V} ÷ ({V} − {vs}) = <b>{fa} Hz</b>, உயர்ந்த சுரம்.","sw.behind":"பின்னால்: {f} × {V} ÷ ({V} + {vs}) = <b>{fb} Hz</b>, தாழ்ந்த சுரம். எனவே அது கடக்கும்போது சுரம் {df} Hz <b>இறங்குகிறது</b>: \"நீஈஈ-ஊஊம்\".","sw.x_ambulance":"ஓட்டுநருக்கு எந்த மாற்றமும் கேட்காது, ஏனெனில் சைரன் ஓட்டுநருடனே நகர்கிறது.","sw.x_train":"ரயில் கடக்கும்போது இருப்புப்பாதைக் கடவிலிருந்து நன்றாகத் தள்ளி நில்.","sw.x_bat":"அந்துப்பூச்சியிலிருந்து திரும்பும் எதிரொலியும் மாறி வருகிறது, அந்துப்பூச்சி நெருங்குகிறதா விலகிப் பறக்கிறதா என்று வௌவாலுக்குச் சொல்கிறது.","sw.x_race":"காவல்துறை ரேடாரும் வேகத் துப்பாக்கிகளும் வேகத்தை அளக்க வானொலி அலைகளுடன் இதே எண்ணத்தைப் பயன்படுத்துகின்றன.","sw.try":"செய்து பார்: வேக நகர்த்தியை உயர்த்தி, அலைகள் முன்னால் (\"முன்னால்\" எனக் குறித்தது) நெருங்குவதைப் பார்.",
  "name":"டாப்ளர் விளைவு",
  "fsub":"மூலம் அருகில் வரும்போது: f′ = f·v ÷ (v − vₛ); விலகும்போது: f′ = f·v ÷ (v + vₛ); காற்றில் v = 340 m/s",
  "idea":"ஒலி மூலம் நகரும்போது அதன் அலைகள் முன்னால் நெருக்கமாகவும் பின்னால் விரிந்தும் அமைகின்றன. எனவே அருகில் வரும்போது சுருதி உயர்ந்தும், விலகும்போது தாழ்ந்தும் கேட்கிறது.",
  "p.f":"மூலத்தின் அதிர்வெண் f","p.vs":"மூலத்தின் வேகம் vₛ",
  "ex.ambulance":"🚑 கடந்து செல்லும் ஆம்புலன்ஸ் சைரன்","ex.train":"🚆 ரயில்வே கேட்டில் ரயில் ஒலிப்பான்","ex.bat":"🦇 அந்துப்பூச்சியை நோக்கி ஒலிக்கும் வௌவால்","ex.race":"🏎️ பார்வையாளர் முன் பந்தய கார்",
  "v.f":"அனுப்பிய அதிர்வெண்","v.vs":"மூலத்தின் வேகம்","v.fa":"முன்னால் கேட்பது","v.fb":"பின்னால் கேட்பது","v.la":"முன்னால் அலைநீளம்","v.lb":"பின்னால் அலைநீளம்",
  "t1":"மூலம் {vs} m/s வேகத்தில் நகர்ந்தபடி {f} Hz அனுப்புகிறது. அதன் முன்னால் {fa} Hz, பின்னால் {fb} Hz கேட்கிறது.",
  "t2":"ஒவ்வொரு புதிய முகடும் சற்று முன்னே இருந்து தொடங்குவதால் முன்னால் உள்ள முகடுகள் நெருங்குகின்றன (λ = {la} m, {l0} m அல்ல); ஒவ்வொரு வினாடியும் அதிக முகடுகள் காதை அடைகின்றன.",
  "t3":"கேளுங்கள்: ஓட்டுநருக்குச் சுருதி மாறுவது கேட்குமா? (இல்லை: அவர் மூலத்துடன் சேர்ந்து நகர்கிறார், எனவே அவருக்கு அலைகள் நெருங்குவதில்லை.)",
  "t4.ambulance":"எல்லோருக்கும் தெரிந்த 'நீஈஈ-யௌவ்': ஆம்புலன்ஸ் அருகில் வரும்போது சைரன் உயர்ந்தும், கடந்தவுடன் திடீரென்று தாழ்ந்தும் ஒலிக்கிறது; இங்கே {fa} Hz இலிருந்து {fb} Hz.",
  "t4.train":"ரயில்வே கேட்டிலிருந்து தள்ளி நில்லுங்கள்: ரயில் {kmh} km/h வேகத்தில் கடக்கும்போது ஒலிப்பானின் அதிர்வெண் {df} Hz குறைகிறது.",
  "t4.bat":"வௌவால்கள் இந்த மாற்றத்தைப் பயன்படுத்துகின்றன: அந்துப்பூச்சியிலிருந்து வரும் எதிரொலியின் சுருதி சற்று மாறுகிறது; அதனால் பூச்சி நெருங்குகிறதா விலகுகிறதா என்று அறிகின்றன.",
  "t4.race":"கிரிக்கெட் மைதானத்தின் வேகத் துப்பாக்கியும் காவல்துறை ரேடாரும் இதே கருத்தை வானொலி அலைகளுடன் பயன்படுத்துகின்றன: மாற்றத்தின் அளவிலிருந்து வேகம் தெரிகிறது.",
  "q1":"பலகையில்: {f} Hz மூலம் {vs} m/s வேகத்தில் உங்களை நோக்கி வருகிறது. ஒலியின் வேகம் 340 m/s. உங்களுக்கு எந்த அதிர்வெண் கேட்கும்?",
  "q2":"{f} Hz ஒலிப்பானை ஒலிக்கும் ரயில் {vs} m/s வேகத்தில் உங்களிடமிருந்து விலகுகிறது. v = 340 m/s எனில் உங்களுக்கு எந்த அதிர்வெண் கேட்கும்?",
  "q3":"ஒரு சைரன் {f} Hz அனுப்புகிறது. வாகனம் உங்களை நோக்கி வரும்போது {f2} Hz கேட்கிறது. v = 340 m/s எனில் வாகனத்தின் வேகம் என்ன?",
  "q4":"{f} Hz சைரன் {vs} m/s வேகத்தில் உங்களைக் கடக்கிறது. கடக்கும்போது கேட்கும் அதிர்வெண் எவ்வளவு குறைகிறது? (v = 340 m/s)",
  "s3a":"சூத்திரத்தை மாற்றுக: v − vₛ = f × v ÷ f′",
  "c.front":"முன்னால்","c.behind":"பின்னால்","c.moth":"அந்துப்பூச்சி"
 },
 kn:{
   "sw.ex_ambulance":"ಆಂಬ್ಯುಲೆನ್ಸ್ ಸೈರನ್ {f} Hz ಧ್ವನಿ ಕಳುಹಿಸುತ್ತದೆ (ಹರ್ಟ್ಜ್: ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಧ್ವನಿ ಅಲೆಗಳು; ಸೆಕೆಂಡಿಗೆ ಹೆಚ್ಚು ಅಲೆಗಳು = ಎತ್ತರದ ಸ್ವರ).","sw.ex_train":"ರೈಲಿನ ಹಾರ್ನ್ {f} Hz ಧ್ವನಿ ಕಳುಹಿಸುತ್ತದೆ (ಹರ್ಟ್ಜ್: ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಧ್ವನಿ ಅಲೆಗಳು; ಸೆಕೆಂಡಿಗೆ ಹೆಚ್ಚು ಅಲೆಗಳು = ಎತ್ತರದ ಸ್ವರ).","sw.ex_bat":"ಹಾರುವ ಬಾವಲಿ {f} Hz ಕರೆಯನ್ನು ಕಳುಹಿಸುತ್ತದೆ (ಹರ್ಟ್ಜ್: ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಧ್ವನಿ ಅಲೆಗಳು; ಸೆಕೆಂಡಿಗೆ ಹೆಚ್ಚು ಅಲೆಗಳು = ಎತ್ತರದ ಸ್ವರ).","sw.ex_race":"ರೇಸಿಂಗ್ ಕಾರಿನ ಎಂಜಿನ್ {f} Hz ಧ್ವನಿ ಮಾಡುತ್ತದೆ (ಹರ್ಟ್ಜ್: ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಧ್ವನಿ ಅಲೆಗಳು; ಸೆಕೆಂಡಿಗೆ ಹೆಚ್ಚು ಅಲೆಗಳು = ಎತ್ತರದ ಸ್ವರ).","sw.high":"ಇದು ಜನರು ಕೇಳಲಾಗದಷ್ಟು ಎತ್ತರದ ಸ್ವರ.","sw.moves":"ಇದು {vs} m/s ({kmh} km/h) ವೇಗದಲ್ಲಿ ಚಲಿಸುತ್ತದೆ.","sw.idea":"ಧ್ವನಿ ಸುಮಾರು {V} m/s ವೇಗದಲ್ಲಿ ಚಲಿಸುತ್ತದೆ. ಚಲಿಸುವ ಆಕರ ಮುಂದೆ ತನ್ನದೇ ಅಲೆಗಳನ್ನು <b>ಹಿಡಿಯುತ್ತದೆ</b>, ಅವನ್ನು ಒತ್ತುತ್ತದೆ, ಹಿಂದೆ ಅವನ್ನು ಹಿಗ್ಗಿಸಿ ಬಿಡುತ್ತದೆ. ಒತ್ತಿದ ಅಲೆಗಳು <b>ಎತ್ತರದ</b> ಸ್ವರವಾಗಿ ಕೇಳಿಸುತ್ತವೆ.","sw.still":"ಇದು ಅಲುಗಾಡದೆ ನಿಂತಿದೆ, ಆದ್ದರಿಂದ ಅಲೆಗಳು ಒತ್ತಲ್ಪಡುವುದಿಲ್ಲ: ಎಲ್ಲರಿಗೂ ಅದೇ {f} Hz ಕೇಳಿಸುತ್ತದೆ.","sw.front":"ಮುಂದೆ: {f} × {V} ÷ ({V} − {vs}) = <b>{fa} Hz</b>, ಎತ್ತರದ ಸ್ವರ.","sw.behind":"ಹಿಂದೆ: {f} × {V} ÷ ({V} + {vs}) = <b>{fb} Hz</b>, ಕಡಿಮೆ ಸ್ವರ. ಆದ್ದರಿಂದ ಅದು ದಾಟುವಾಗ ಸ್ವರ {df} Hz <b>ಇಳಿಯುತ್ತದೆ</b>: \"ನೀಈಈ-ಊಊಂ\".","sw.x_ambulance":"ಚಾಲಕನಿಗೆ ಯಾವ ಬದಲಾವಣೆಯೂ ಕೇಳಿಸುವುದಿಲ್ಲ, ಏಕೆಂದರೆ ಸೈರನ್ ಚಾಲಕನೊಂದಿಗೇ ಚಲಿಸುತ್ತದೆ.","sw.x_train":"ರೈಲು ದಾಟುವಾಗ ರೈಲ್ವೆ ಗೇಟ್‌ನಿಂದ ಚೆನ್ನಾಗಿ ಹಿಂದೆ ನಿಲ್ಲು.","sw.x_bat":"ಪತಂಗದಿಂದ ಹಿಂತಿರುಗುವ ಪ್ರತಿಧ್ವನಿಯೂ ಬದಲಾಗಿ ಬರುತ್ತದೆ, ಪತಂಗ ಹತ್ತಿರ ಬರುತ್ತಿದೆಯೇ ದೂರ ಹಾರುತ್ತಿದೆಯೇ ಎಂದು ಬಾವಲಿಗೆ ತಿಳಿಸುತ್ತದೆ.","sw.x_race":"ಪೊಲೀಸ್ ರಾಡಾರ್ ಮತ್ತು ವೇಗ ಮಾಪಕಗಳು ವೇಗ ಅಳೆಯಲು ರೇಡಿಯೋ ಅಲೆಗಳೊಂದಿಗೆ ಇದೇ ಕಲ್ಪನೆಯನ್ನು ಬಳಸುತ್ತವೆ.","sw.try":"ಮಾಡಿ ನೋಡು: ವೇಗದ ಸ್ಲೈಡರ್ ಅನ್ನು ಏರಿಸಿ, ಅಲೆಗಳು ಮುಂದೆ (\"ಮುಂದೆ\" ಎಂದು ಗುರುತಿಸಿದ) ಒತ್ತೊತ್ತಾಗುವುದನ್ನು ನೋಡು.",
  "name":"ಡಾಪ್ಲರ್ ಪರಿಣಾಮ",
  "fsub":"ಆಕರ ಹತ್ತಿರ ಬರುತ್ತಿದ್ದರೆ: f′ = f·v ÷ (v − vₛ); ದೂರ ಹೋಗುತ್ತಿದ್ದರೆ: f′ = f·v ÷ (v + vₛ); ಗಾಳಿಯಲ್ಲಿ v = 340 m/s",
  "idea":"ಧ್ವನಿಯ ಆಕರ ಚಲಿಸಿದಾಗ ಅದರ ತರಂಗಗಳು ಮುಂದೆ ಒತ್ತಾಗಿ, ಹಿಂದೆ ಹರಡಿ ಇರುತ್ತವೆ. ಆದ್ದರಿಂದ ಹತ್ತಿರ ಬರುವಾಗ ತಾರತ್ವ ಹೆಚ್ಚು, ದೂರ ಹೋಗುವಾಗ ಕಡಿಮೆ ಕೇಳಿಸುತ್ತದೆ.",
  "p.f":"ಆಕರದ ಆವೃತ್ತಿ f","p.vs":"ಆಕರದ ವೇಗ vₛ",
  "ex.ambulance":"🚑 ಹಾದುಹೋಗುವ ಆಂಬ್ಯುಲೆನ್ಸ್ ಸೈರನ್","ex.train":"🚆 ರೈಲ್ವೆ ಗೇಟ್ ಬಳಿ ರೈಲಿನ ಹಾರ್ನ್","ex.bat":"🦇 ಪತಂಗವನ್ನು ಕರೆಯುವ ಬಾವಲಿ","ex.race":"🏎️ ಪ್ರೇಕ್ಷಕರ ಮುಂದೆ ರೇಸ್ ಕಾರು",
  "v.f":"ಕಳುಹಿಸಿದ ಆವೃತ್ತಿ","v.vs":"ಆಕರದ ವೇಗ","v.fa":"ಮುಂದೆ ಕೇಳುವುದು","v.fb":"ಹಿಂದೆ ಕೇಳುವುದು","v.la":"ಮುಂದಿನ ತರಂಗದೂರ","v.lb":"ಹಿಂದಿನ ತರಂಗದೂರ",
  "t1":"ಆಕರ {vs} m/s ವೇಗದಲ್ಲಿ ಚಲಿಸುತ್ತಾ {f} Hz ಕಳುಹಿಸುತ್ತದೆ. ಅದರ ಮುಂದೆ {fa} Hz, ಹಿಂದೆ {fb} Hz ಕೇಳಿಸುತ್ತದೆ.",
  "t2":"ಪ್ರತಿ ಹೊಸ ಶೃಂಗವು ಸ್ವಲ್ಪ ಮುಂದಿನಿಂದ ಆರಂಭವಾಗುವುದರಿಂದ ಮುಂದಿನ ಶೃಂಗಗಳು ಹತ್ತಿರವಾಗುತ್ತವೆ (λ = {la} m, {l0} m ಅಲ್ಲ); ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಹೆಚ್ಚು ಶೃಂಗಗಳು ಕಿವಿಯನ್ನು ತಲುಪುತ್ತವೆ.",
  "t3":"ಕೇಳಿ: ಚಾಲಕನಿಗೆ ತಾರತ್ವ ಬದಲಾಗುವುದು ಕೇಳಿಸುತ್ತದೆಯೇ? (ಇಲ್ಲ: ಚಾಲಕ ಆಕರದೊಂದಿಗೇ ಚಲಿಸುತ್ತಾನೆ, ಆದ್ದರಿಂದ ಅವನಿಗೆ ತರಂಗಗಳು ಒತ್ತಾಗುವುದಿಲ್ಲ.)",
  "t4.ambulance":"ಎಲ್ಲರಿಗೂ ಗೊತ್ತಿರುವ 'ನೀಈಈ-ಯೌವ್': ಆಂಬ್ಯುಲೆನ್ಸ್ ಹತ್ತಿರ ಬರುವಾಗ ಸೈರನ್ ಎತ್ತರವಾಗಿದ್ದು, ದಾಟಿದ ತಕ್ಷಣ ಇಳಿಯುತ್ತದೆ; ಇಲ್ಲಿ {fa} Hz ನಿಂದ {fb} Hz ಗೆ.",
  "t4.train":"ರೈಲ್ವೆ ಗೇಟ್‌ನಿಂದ ದೂರ ನಿಲ್ಲಿ: ರೈಲು {kmh} km/h ವೇಗದಲ್ಲಿ ದಾಟುವಾಗ ಹಾರ್ನ್‌ನ ಆವೃತ್ತಿ {df} Hz ಇಳಿಯುತ್ತದೆ.",
  "t4.bat":"ಬಾವಲಿಗಳು ಈ ಬದಲಾವಣೆಯನ್ನು ಬಳಸುತ್ತವೆ: ಪತಂಗದಿಂದ ಬರುವ ಪ್ರತಿಧ್ವನಿಯ ತಾರತ್ವ ಸ್ವಲ್ಪ ಬದಲಾಗಿರುತ್ತದೆ; ಅದರಿಂದ ಪತಂಗ ಹತ್ತಿರ ಬರುತ್ತಿದೆಯೇ ದೂರ ಹೋಗುತ್ತಿದೆಯೇ ಎಂದು ತಿಳಿಯುತ್ತವೆ.",
  "t4.race":"ಕ್ರಿಕೆಟ್ ಮೈದಾನದ ಸ್ಪೀಡ್ ಗನ್ ಮತ್ತು ಪೊಲೀಸ್ ರೇಡಾರ್ ಇದೇ ಉಪಾಯವನ್ನು ರೇಡಿಯೋ ತರಂಗಗಳೊಂದಿಗೆ ಬಳಸುತ್ತವೆ: ಬದಲಾವಣೆಯ ಗಾತ್ರದಿಂದ ವೇಗ ತಿಳಿಯುತ್ತದೆ.",
  "q1":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: {f} Hz ಆಕರ {vs} m/s ವೇಗದಲ್ಲಿ ನಿಮ್ಮತ್ತ ಬರುತ್ತಿದೆ. ಧ್ವನಿಯ ವೇಗ 340 m/s. ನಿಮಗೆ ಎಷ್ಟು ಆವೃತ್ತಿ ಕೇಳಿಸುತ್ತದೆ?",
  "q2":"{f} Hz ಹಾರ್ನ್ ಮಾಡುತ್ತಿರುವ ರೈಲು {vs} m/s ವೇಗದಲ್ಲಿ ನಿಮ್ಮಿಂದ ದೂರ ಹೋಗುತ್ತಿದೆ. v = 340 m/s ಎಂದು ತೆಗೆದುಕೊಂಡರೆ ನಿಮಗೆ ಎಷ್ಟು ಆವೃತ್ತಿ ಕೇಳಿಸುತ್ತದೆ?",
  "q3":"ಒಂದು ಸೈರನ್ {f} Hz ಕಳುಹಿಸುತ್ತದೆ. ವಾಹನ ನಿಮ್ಮತ್ತ ಬರುವಾಗ {f2} Hz ಕೇಳಿಸುತ್ತದೆ. v = 340 m/s ಆದರೆ ವಾಹನದ ವೇಗ ಎಷ್ಟು?",
  "q4":"{f} Hz ಸೈರನ್ {vs} m/s ವೇಗದಲ್ಲಿ ನಿಮ್ಮನ್ನು ದಾಟುತ್ತದೆ. ದಾಟುವಾಗ ಕೇಳಿಸುವ ಆವೃತ್ತಿ ಎಷ್ಟು ಇಳಿಯುತ್ತದೆ? (v = 340 m/s)",
  "s3a":"ಸೂತ್ರವನ್ನು ಬದಲಿಸಿ: v − vₛ = f × v ÷ f′",
  "c.front":"ಮುಂದೆ","c.behind":"ಹಿಂದೆ","c.moth":"ಪತಂಗ"
 }
},
kw:{
  en:{law:["doppler","siren","apparent frequency","change in pitch","pitch drops","pitch rises","moving source"],
    ex:{ambulance:["ambulance","siren","police car","fire engine"],train:["train","horn","level crossing","railway crossing","locomotive"],bat:[" bat "," bats "," bat,","moth","echolocat"],race:["race car","racing car","formula","grandstand","racetrack","race track","motorbike race"]},
    param:{f:["frequency"],vs:["speed"]},db:["doppler","siren","apparent frequency"]},
  es:{law:["efecto doppler","doppler","sirena","frecuencia aparente","cambio de tono"],
    ex:{ambulance:["ambulancia","sirena","patrulla","bomberos"],train:["tren","bocina","paso a nivel","locomotora"],bat:["murciélago","polilla"],race:["coche de carreras","auto de carreras","carro de carreras","grada","circuito"]},
    param:{f:["frecuencia"],vs:["velocidad"]},db:["doppler","sirena","frecuencia aparente","cambio de tono"]},
  hi:{law:["डॉप्लर","डॉपलर","डाप्लर","आभासी आवृत्ति","तारत्व","सायरन"],
    ex:{ambulance:["एम्बुलेंस","एंबुलेंस","सायरन"],train:["रेलगाड़ी","ट्रेन","हॉर्न","फाटक"],bat:["चमगादड़","पतंगा","पतंगे"],race:["रेस कार","रेसिंग","रेस ट्रैक"]},
    param:{f:["आवृत्ति"],vs:["चाल","वेग"]},db:["डॉप्लर","डॉपलर","डाप्लर","आभासी आवृत्ति","सायरन"]},
  te:{law:["డాప్లర్","దృశ్య పౌనఃపున్య","కీచుదనం","సైరన్"],
    ex:{ambulance:["అంబులెన్స్","సైరన్"],train:["రైలు","హారన్","లెవెల్ క్రాసింగ్","కూత"],bat:["గబ్బిల","చిమ్మట"],race:["రేస్ కార","రేసింగ్","రేస్ ట్రాక్"]},
    param:{f:["పౌనఃపున్య"],vs:["వేగం"]},db:["డాప్లర్","దృశ్య పౌనఃపున్య","సైరన్"]},
  ta:{law:["டாப்ளர்","தோற்ற அதிர்வெண்","சுருதி","சைரன்"],
    ex:{ambulance:["ஆம்புலன்ஸ்","சைரன்"],train:["ரயில்","தொடர்வண்டி","ஒலிப்பான்","ரயில்வே கேட்"],bat:["வௌவால்","அந்துப்பூச்சி"],race:["பந்தய கார்","ரேஸ் கார்","பந்தயப் பாதை"]},
    param:{f:["அதிர்வெண்"],vs:["வேகம்"]},db:["டாப்ளர்","தோற்ற அதிர்வெண்","சைரன்"]},
  kn:{law:["ಡಾಪ್ಲರ್","ತೋರಿಕೆಯ ಆವೃತ್ತಿ","ತಾರತ್ವ","ಸೈರನ್"],
    ex:{ambulance:["ಆಂಬ್ಯುಲೆನ್ಸ್","ಸೈರನ್"],train:["ರೈಲು","ರೈಲಿನ","ಹಾರ್ನ್","ರೈಲ್ವೆ ಗೇಟ್"],bat:["ಬಾವಲಿ","ಪತಂಗ"],race:["ರೇಸ್ ಕಾರ","ರೇಸಿಂಗ್","ರೇಸ್ ಟ್ರ್ಯಾಕ್"]},
    param:{f:["ಆವೃತ್ತಿ"],vs:["ವೇಗ"]},db:["ಡಾಪ್ಲರ್","ತೋರಿಕೆಯ ಆವೃತ್ತಿ","ಸೈರನ್"]}
}
});
})(window.TB);
