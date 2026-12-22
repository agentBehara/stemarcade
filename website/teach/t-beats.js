// Beats & Superposition — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick}=TB;
const ID='beats', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const IDS=['guitar','forks','bells','engines'], idOf=ex=>IDS.includes(ex&&ex.id)?ex.id:'guitar';
const HZ=/(\d+(?:\.\d+)?)\s*(khz|hz|hertz|हर्ट्ज़|हर्ट्ज|హెర్ట్జ్|ஹெர்ட்ஸ்|ಹರ್ಟ್ಜ್)/g;
const BT=/(\d+(?:\.\d+)?)\s*(?:beats?|pulsaciones|batidos?|विस्पंद|విస్పంద|விம்மல்|ವಿಸ್ಪಂದ)/;
TB.topic({
id:ID, subj:'phy', ord:11.55, short:"Δf = |f₁ − f₂|",
hint:[],
route:[{re:'beat frequency|beats (per|a|each|every) second|beats? (are )?heard|\\d beats? (per|a|each) s|tuning forks?|superposition of (two )?(waves|sounds?)|make beats|beats? (between|from) two|out of tune|out of sync|wah[- ]?wah|beats when tuning|frecuencia de (las )?pulsaciones|pulsaciones (por segundo|al afinar|de dos)|diapas[oó]n(es)?|superposici[oó]n de (dos )?(ondas|sonidos)|desafinad', kw:'bb', s:24}],   // beat / tuning-fork words beat Waves & Resonance (guitar) and the heart topic (beats)
formula:'Δf = |f₁ − f₂| · T = 1 ÷ Δf',
params:{ f1:{l:'p.f1',u:'Hz',min:20,max:2000,step:0.1}, f2:{l:'p.f2',u:'Hz',min:20,max:2000,step:0.1} },
examples:[
  {id:'guitar',set:{f1:110,f2:112}},
  {id:'forks',set:{f1:256,f2:260}},
  {id:'bells',set:{f1:220,f2:223}},
  {id:'engines',set:{f1:100,f2:101.5}}
],
calc(p){ const f1=Math.max(+p.f1||20,1), f2=Math.max(+p.f2||20,1), fb=Math.abs(f1-f2);
  return {f1,f2,fb,Tb:fb>0?1/fb:Infinity,fav:(f1+f2)/2,n10:fb*10,kind:fb===0?'none':fb<=15?'count':fb<=40?'rough':'two'}; },
vals(p,r,ex){ return [[tx('v.f1'),fmt(r.f1,1)+' Hz'],[tx('v.f2'),fmt(r.f2,1)+' Hz'],[tx('v.fb'),fmt(r.fb,2)+' Hz'],[tx('v.Tb'),r.fb>0?fmt(r.Tb,3)+' s':'—'],
  [tx('v.fav'),fmt(r.fav,1)+' Hz'],[tx('v.n10'),fmt(r.n10)],[tx('v.hear'),tx('h.'+r.kind)]]; },
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const id=idOf(ex), out=[], S=(k,v)=>tx('sw.'+k,v), f1=fmt(r.f1,1), f2=fmt(r.f2,1), fb=fmt(r.fb,2);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const v={f1,f2,fb,hi:fmt(Math.max(r.f1,r.f2),1),lo:fmt(Math.min(r.f1,r.f2),1),T:fmt(r.Tb,3),n10:fmt(r.n10),fav:fmt(r.fav,1)};
  out.push(S(id==='guitar'?(r.fb<=15?'guitarS':'guitarT'):['forks','bells','engines'].includes(id)?id:'forks',v));
  out.push(S('add'));
  if(r.fb<1e-9){ out.push(S('none',v)); out.push(S('tryNone')); return out; }
  out.push(S('diff',v)+(r.kind==='two'?'':' '+S('every',v)));
  out.push(S(r.kind==='count'?'count':r.kind==='rough'?'rough':'two',v));
  out.push(S('end'+(['guitar','forks','bells','engines'].includes(id)?id:'forks')));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const id=idOf(ex), a={f1:fmt(r.f1,1),f2:fmt(r.f2,1),fb:fmt(r.fb,2),T:r.fb>0?fmt(r.Tb,3):'—',fav:fmt(r.fav,1),n:fmt(r.n10)};
  return [tx(r.fb===0?'t1z':'t1',a),tx('t2.'+r.kind,a),tx('t3'),tx('t4.'+id,a)]; },
draw(c,W,H,p,r,t,ex){
  const id=idOf(ex), done=t>=999, ink=THEME.ink, tt=done?0:t;
  const env=r.fb>0&&r.fb<=15?Math.abs(Math.cos(Math.PI*r.fb*tt)):1;   // loudness now (real beat rate when it can be followed)
  sky(c,W,H);
  // the sources (top left)
  if(id==='guitar'){ c.fillStyle='#8d6e63'; c.beginPath(); c.ellipse(140,170,90,62,0,0,7); c.fill(); c.fillStyle='#3e2723'; c.beginPath(); c.arc(150,170,22,0,7); c.fill(); c.fillStyle='#5d4037'; c.fillRect(210,158,230,24);
    for(let k=0;k<6;k++){ const y=160+k*4, hl=k===2||k===3, a=hl?3*env*Math.sin(tt*60+k):0; c.strokeStyle=hl?THEME.gold:'#e0e0e0'; c.lineWidth=hl?2:1; c.beginPath(); c.moveTo(90,y); c.quadraticCurveTo(270,y+a,440,y); c.stroke(); } }
  if(id==='forks'){ [[150,'#90a4ae'],[330,'#b0bec5']].forEach(([x,col],j)=>{ c.fillStyle='#a1887f'; c.fillRect(x-60,220,120,34); const w=(done?0:2*env*Math.sin(tt*50+j)); c.strokeStyle=col; c.lineWidth=7; c.beginPath(); c.moveTo(x,220); c.lineTo(x,190); c.moveTo(x-14-w,90); c.lineTo(x-14,180); c.quadraticCurveTo(x,198,x+14,180); c.lineTo(x+14+w,90); c.stroke(); }); }
  if(id==='bells'){ c.fillStyle='#6d4c41'; c.fillRect(70,70,380,14); [[160,0],[360,1]].forEach(([x,j])=>{ const sw=done?0:0.08*Math.sin(tt*2+j); c.save(); c.translate(x,84); c.rotate(sw); c.fillStyle='#c8a24a'; c.beginPath(); c.moveTo(-14,10); c.quadraticCurveTo(-20,60,-56,120); c.lineTo(56,120); c.quadraticCurveTo(20,60,14,10); c.closePath(); c.fill(); c.fillStyle='#8d6e63'; c.beginPath(); c.arc(0,126,9,0,7); c.fill(); c.restore(); }); }
  if(id==='engines'){ c.fillStyle='#cfd8dc'; rr(c,80,150,360,40,20); c.fill(); c.fillStyle='#b0bec5'; c.beginPath(); c.moveTo(220,150); c.lineTo(300,70); c.lineTo(330,70); c.lineTo(300,150); c.closePath(); c.fill(); c.beginPath(); c.moveTo(220,190); c.lineTo(300,260); c.lineTo(330,260); c.lineTo(300,190); c.closePath(); c.fill();
    [[285,98,r.f1],[285,232,r.f2]].forEach(([x,y,f])=>{ const a=tt*f*0.05; c.strokeStyle='#37474f'; c.lineWidth=5; c.beginPath(); c.moveTo(x-26*Math.cos(a),y-26*Math.sin(a)); c.lineTo(x+26*Math.cos(a),y+26*Math.sin(a)); c.stroke(); c.fillStyle='#455a64'; c.beginPath(); c.arc(x,y,6,0,7); c.fill(); }); }
  label(c,'f₁ = '+fmt(r.f1,1)+' Hz',130,id==='bells'?232:id==='engines'?60:272,THEME.vel,14);
  label(c,'f₂ = '+fmt(r.f2,1)+' Hz',370,id==='bells'?232:id==='engines'?60:272,THEME.fric,14);
  label(c,tx('c.ex.'+id),260,30,ink,15);
  // loudness now: rings that swell and fade at the beat rate
  const sx=540, sy=170; c.fillStyle=THEME.panel; c.beginPath(); c.arc(sx,sy,30,0,7); c.fill(); label(c,'🔊',sx,sy,ink,22);
  for(let k=1;k<=3;k++){ c.strokeStyle=THEME.gold; c.globalAlpha=clamp(env*(1.1-k*0.3),0,1); c.lineWidth=4; c.beginPath(); c.arc(sx,sy,30+k*16*(0.4+0.6*env),-0.8,0.8); c.stroke(); } c.globalAlpha=1;
  label(c,'Δf = '+fmt(r.fb,2)+' Hz',sx+40,sy+70,THEME.gold,15,'left');
  // waves: f₁, f₂ and their sum with its envelope, over a window of about three beats
  const gx=40, gw=880, rows=[[318,THEME.vel],[390,THEME.fric],[470,THEME.good]];
  c.fillStyle=THEME.panel; rr(c,gx-14,284,gw+28,240,12); c.fill();
  const Tw=r.fb>0?3/r.fb:2/r.fav, cyc=r.fav*Tw, exact=cyc<=40;
  const c1=exact?r.f1*Tw:(r.f1>=r.f2?40+1.5:40-1.5), c2=exact?r.f2*Tw:(r.f1>=r.f2?40-1.5:40+1.5), sh=done?0:tt*0.12, N=300;
  for(let j=0;j<3;j++){ const [y,col]=rows[j], A=j<2?20:16; c.strokeStyle=col; c.lineWidth=j<2?1.6:2.2; c.beginPath();
    for(let k=0;k<=N;k++){ const u=k/N+sh, w1=Math.sin(2*Math.PI*c1*u), w2=Math.sin(2*Math.PI*c2*u), v=j===0?w1:j===1?w2:(w1+w2)/2; const x=gx+gw*k/N, yy=y-A*2*(j<2?0.5:1)*v; k?c.lineTo(x,yy):c.moveTo(x,yy); } c.stroke(); }
  if(r.fb>0){ c.strokeStyle=THEME.gold; c.setLineDash([5,4]); c.lineWidth=1.5; [1,-1].forEach(s=>{ c.beginPath(); for(let k=0;k<=N;k++){ const u=k/N+sh, e=Math.abs(Math.cos(Math.PI*(c1-c2)*u)); const x=gx+gw*k/N, yy=470-s*32*e; k?c.lineTo(x,yy):c.moveTo(x,yy); } c.stroke(); }); c.setLineDash([]); }
  label(c,'f₁',gx+6,300,THEME.vel,12,'left'); label(c,'f₂',gx+6,372,THEME.fric,12,'left'); label(c,tx('c.sum'),gx+6,430,THEME.good,12,'left');
  label(c,tx('c.win')+' '+fmt(Tw,3)+' s'+(exact?'':' · '+tx('c.schem')),gx+gw,300,THEME.muted,12,'right');
  readout(c,['Δf = |'+fmt(r.f1,1)+' − '+fmt(r.f2,1)+'| = '+fmt(r.fb,2)+' Hz','T = 1 ÷ Δf = '+(r.fb>0?fmt(r.Tb,3)+' s':'—')],620,12);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{f1:fmt(r.f1,1),f2:fmt(r.f2,1)}),steps:['Δf = |f₁ − f₂|',`Δf = |${fmt(r.f1,1)} − ${fmt(r.f2,1)}| = ${fmt(r.fb,2)} Hz`,r.fb>0?`T = 1 ÷ ${fmt(r.fb,2)} = ${fmt(r.Tb,3)} s`:tx('s1z')],ans:'Δf = '+fmt(r.fb,2)+' Hz'+(r.fb>0?' · T = '+fmt(r.Tb,3)+' s':'')};
  const f2=pick([256,320,384,512]), b2=pick([2,3,4,5]);
  const q2={q:tx('q2',{f:f2,b:b2}),steps:['f = f₀ ± Δf',`f = ${f2} ± ${b2}`],ans:'f = '+(f2-b2)+' Hz '+tx('or')+' '+(f2+b2)+' Hz'};
  const b3=pick([3,4,6]), q3={q:tx('q3',{b:b3}),steps:[tx('s3a',{lo:256-b3,hi:256+b3}),tx('s3b')],ans:'f = '+(256-b3)+' Hz'};
  const f4=pick([436,437,443,445]), t4=pick([5,10]), q4={q:tx('q4',{f:f4,t:t4}),steps:['Δf = |440 − '+f4+'| = '+Math.abs(440-f4)+' Hz',`N = Δf × t = ${Math.abs(440-f4)} × ${t4}`],ans:'N = '+Math.abs(440-f4)*t4};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){
  const hz=[...q.matchAll(HZ)].map(m=>({v:+m[1]*(m[2]==='khz'?1000:1),raw:+m[1]}));
  hz.forEach(h=>nums.forEach(n=>{ if(n.v===h.raw) n.kind='used'; }));
  if(hz.length>=2){ setP('f1',hz[0].v); setP('f2',hz[1].v); }
  else if(hz.length===1){ setP('f1',hz[0].v); const b=q.match(BT); if(b){ const bv=+b[1]; nums.forEach(n=>{ if(n.v===bv) n.kind='used'; }); setP('f2',hz[0].v+bv,tx('p.f2')+' = '+fmt(hz[0].v)+' + '+fmt(bv)+' = '+fmt(hz[0].v+bv)+' Hz'); } }
},
tests:[
  ["en","beats when tuning a guitar: one string at 110 Hz, the other at 112 Hz","guitar",{"f1":110,"f2":112}],
  ["en","two tuning forks of 256 Hz and 260 Hz in the school lab: beat frequency","forks",{"f1":256,"f2":260}],
  ["en","two temple bells ringing at 220 Hz and 223 Hz make beats you can count","bells",{"f1":220,"f2":223}],
  ["en","aircraft propeller engines out of sync: 100 Hz and 101.5 Hz, wah-wah beats","engines",{"f1":100,"f2":101.5}],
  ["en","a tuning fork of 512 Hz sounded with another fork gives 6 beats per second","forks",{"f1":512,"f2":518}],
  ["es","pulsaciones al afinar una guitarra: cuerdas a 110 Hz y 112 Hz","guitar",{"f1":110,"f2":112}],
  ["es","dos diapasones de 256 Hz y 260 Hz: frecuencia de pulsaciones","forks",{"f1":256,"f2":260}],
  ["hi","दो स्वरित्र द्विभुज 256 Hz और 260 Hz, विस्पंद आवृत्ति","forks",{"f1":256,"f2":260}],
  ["te","ఆలయ గంటలు 220 Hz, 223 Hz విస్పందనాలు","bells",{"f1":220,"f2":223}],
  ["ta","விமான இயந்திரங்கள் 100 Hz, 101.5 Hz விம்மல்கள்","engines",{"f1":100,"f2":101.5}],
  ["kn","ಗಿಟಾರ್ ಶ್ರುತಿ ಮಾಡುವಾಗ ವಿಸ್ಪಂದ: 110 Hz ಮತ್ತು 112 Hz","guitar",{"f1":110,"f2":112}]
],
i18n:{
 en:{
  "sw.guitarS":"Two guitar strings play almost the same note: {f1} Hz and {f2} Hz (hertz: vibrations each second; more = higher note).","sw.guitarT":"Two guitar strings play two notes: {f1} Hz and {f2} Hz (hertz: vibrations each second; more = higher note).","sw.forks":"Two tuning forks in the school lab ring at {f1} Hz and {f2} Hz (hertz: vibrations each second; more = higher note).","sw.bells":"Two large temple bells hum at {f1} Hz and {f2} Hz (hertz: vibrations each second; more = higher note).","sw.engines":"The two propellers of a plane hum at {f1} Hz and {f2} Hz (hertz: vibrations each second; more = higher note).","sw.add":"When two sound waves meet they <b>add up</b>. In step, they make a loud sound; out of step, they cancel. Two slightly different notes keep slipping in and out of step, so the loudness swells and fades: <b>beats</b>.","sw.none":"Both are exactly {f1} Hz, so they stay in step: a steady sound with <b>no beats</b>. That silence of the beats is what musicians listen for when tuning.","sw.tryNone":"Try it: move one frequency slider by 2 Hz and watch the green \"sum\" wave start to swell and fade.","sw.diff":"Beats each second = the difference: {hi} − {lo} = <b>{fb}</b>.","sw.every":"So it gets loud every {T} s, about {n10} times in 10 seconds.","sw.count":"You hear one note of about {fav} Hz that swells and fades slowly enough to count.","sw.rough":"That is too fast to count: the ear hears a rough, buzzing note near {fav} Hz.","sw.two":"The notes are so far apart that the ear hears two separate notes instead of beats.","sw.endguitar":"To tune, turn the peg until the beats slow down and stop.","sw.endforks":"A fork of known frequency can find an unknown one this way.","sw.endbells":"That slow \"wah-wah\" hum lingers after the bell is struck.","sw.endengines":"Pilots adjust the engines until the throbbing stops.","sw.try":"Try it: bring the two frequency sliders closer together and watch the beats on the \"sum\" wave spread out.",
  "name":"Beats & Superposition",
  "fsub":"two sounds of nearly equal frequency f₁ and f₂ add up (superposition); the loudness rises and falls Δf = |f₁ − f₂| times a second, while the tone heard is about (f₁ + f₂)/2",
  "idea":"When two waves meet, their displacements add. If the two frequencies are close, the waves drift in and out of step: in step they add to a loud sound, out of step they cancel. This slow rise and fall of loudness is called beats. The beat frequency is simply the difference of the two frequencies.",
  "p.f1":"frequency of the first source f₁","p.f2":"frequency of the second source f₂",
  "ex.guitar":"🎸 Tuning a guitar","ex.forks":"🔔 Two tuning forks (school lab)","ex.bells":"🛕 Two large bells (temple)","ex.engines":"✈️ Aircraft engines out of step",
  "v.f1":"first frequency f₁","v.f2":"second frequency f₂","v.fb":"beat frequency Δf","v.Tb":"time from one loud sound to the next","v.fav":"tone heard (f₁ + f₂)/2","v.n10":"beats in 10 s","v.hear":"what you hear",
  "h.none":"one steady tone, no beats","h.count":"slow beats you can count","h.rough":"a fast, rough flutter","h.two":"two separate tones",
  "t1":"{f1} Hz and {f2} Hz differ by {fb} Hz, so the sound gets loud {fb} times a second: one beat every {T} s, about {n} beats in 10 s.",
  "t1z":"Both sources are at {f1} Hz: they stay in step, the loudness is steady and there are no beats.",
  "t2.none":"Equal frequencies: no beats. That silence of the beats is exactly what musicians listen for when tuning.",
  "t2.count":"The ear hears one tone of about {fav} Hz that swells and fades. Below about 15 Hz the beats can be counted.",
  "t2.rough":"At {fb} beats a second they are too fast to count: the ear hears a rough, buzzing tone near {fav} Hz.",
  "t2.two":"The frequencies are far apart ({fb} Hz), so the ear hears two separate notes instead of beats.",
  "t3":"Ask: a fork gives 4 beats a second with a string. If the string is tightened and the beats slow down, was the string higher or lower than the fork?",
  "t4.guitar":"To tune, play the same note on two strings and turn the peg until the beats slow down and stop: then f₁ = f₂.",
  "t4.forks":"In the lab a fork of known frequency finds an unknown one: beats give the difference, and loading one fork with a little wax (which lowers it) tells you which is higher.",
  "t4.bells":"Large bells are not perfectly round, so each gives two very close tones. Their beats make the slow 'wah-wah' hum that lingers after the strike.",
  "t4.engines":"On a twin-engine aircraft the propellers at {f1} Hz and {f2} Hz give a throbbing hum {fb} times a second. Pilots adjust the engines until the throb disappears.",
  "q1":"On the board: two sources sound together at {f1} Hz and {f2} Hz. Find the beat frequency and the time between loud sounds.",
  "q2":"A tuning fork of {f} Hz sounded with a string gives {b} beats per second. What can the frequency of the string be?",
  "q3":"Fork A (256 Hz) and fork B give {b} beats per second. When B is loaded with a little wax, the beats become faster. Find the frequency of B.",
  "q4":"A 440 Hz fork and a {f} Hz fork are sounded together for {t} s. How many beats are heard?",
  "s1z":"Δf = 0: no beats",
  "s3a":"B is {lo} Hz or {hi} Hz",
  "s3b":"wax lowers B; the beats increase, so B moves away from 256 Hz: B was below it",
  "or":"or",
  "c.sum":"sum","c.win":"time shown:","c.schem":"wave drawn slower",
  "c.ex.guitar":"tuning a guitar","c.ex.forks":"two tuning forks","c.ex.bells":"two bells","c.ex.engines":"twin engines"
 },
 es:{
  "sw.guitarS":"Dos cuerdas de guitarra tocan casi la misma nota: {f1} Hz y {f2} Hz (hercios: vibraciones por segundo; más = nota más aguda).","sw.guitarT":"Dos cuerdas de guitarra tocan dos notas: {f1} Hz y {f2} Hz (hercios: vibraciones por segundo; más = nota más aguda).","sw.forks":"Dos diapasones del laboratorio escolar suenan a {f1} Hz y {f2} Hz (hercios: vibraciones por segundo; más = nota más aguda).","sw.bells":"Dos grandes campanas de un templo zumban a {f1} Hz y {f2} Hz (hercios: vibraciones por segundo; más = nota más aguda).","sw.engines":"Las dos hélices de un avión zumban a {f1} Hz y {f2} Hz (hercios: vibraciones por segundo; más = nota más aguda).","sw.add":"Cuando dos ondas de sonido se encuentran, <b>se suman</b>. En fase dan un sonido fuerte; en contrafase se anulan. Dos notas un poco distintas entran y salen de fase sin parar, así que el volumen sube y baja: son las <b>pulsaciones</b>.","sw.none":"Las dos son exactamente {f1} Hz, así que siguen en fase: un sonido constante <b>sin pulsaciones</b>. Ese silencio de las pulsaciones es lo que buscan los músicos al afinar.","sw.tryNone":"Pruébalo: mueve un control de frecuencia 2 Hz y mira cómo la onda verde de la \"suma\" empieza a crecer y menguar.","sw.diff":"Pulsaciones por segundo = la diferencia: {hi} − {lo} = <b>{fb}</b>.","sw.every":"Así que suena fuerte cada {T} s, unas {n10} veces en 10 segundos.","sw.count":"Oyes una sola nota de unos {fav} Hz que crece y mengua tan despacio que se puede contar.","sw.rough":"Es demasiado rápido para contarlo: el oído oye una nota áspera, como un zumbido, cerca de {fav} Hz.","sw.two":"Las notas están tan separadas que el oído oye dos notas distintas en lugar de pulsaciones.","sw.endguitar":"Para afinar, gira la clavija hasta que las pulsaciones se frenen y paren.","sw.endforks":"Así, un diapasón de frecuencia conocida sirve para hallar una desconocida.","sw.endbells":"Ese zumbido lento \"wa-wa\" se queda sonando después del golpe a la campana.","sw.endengines":"Los pilotos ajustan los motores hasta que el latido desaparece.","sw.try":"Pruébalo: acerca los dos controles de frecuencia y mira cómo las pulsaciones de la onda \"suma\" se separan.",
  "name":"Pulsaciones y superposición",
  "fsub":"dos sonidos de frecuencias casi iguales f₁ y f₂ se suman (superposición); la intensidad sube y baja Δf = |f₁ − f₂| veces por segundo, y el tono que se oye es de unos (f₁ + f₂)/2",
  "idea":"Cuando dos ondas se encuentran, sus desplazamientos se suman. Si las frecuencias son parecidas, las ondas entran y salen de fase: en fase se suman en un sonido fuerte, en contrafase se anulan. Esa subida y bajada lenta de intensidad se llama pulsaciones. Su frecuencia es la diferencia de las dos frecuencias.",
  "p.f1":"frecuencia de la primera fuente f₁","p.f2":"frecuencia de la segunda fuente f₂",
  "ex.guitar":"🎸 Afinar una guitarra","ex.forks":"🔔 Dos diapasones (laboratorio escolar)","ex.bells":"🛕 Dos campanas grandes (templo)","ex.engines":"✈️ Motores de avión desacompasados",
  "v.f1":"primera frecuencia f₁","v.f2":"segunda frecuencia f₂","v.fb":"frecuencia de pulsación Δf","v.Tb":"tiempo entre dos sonidos fuertes","v.fav":"tono que se oye (f₁ + f₂)/2","v.n10":"pulsaciones en 10 s","v.hear":"lo que se oye",
  "h.none":"un tono estable, sin pulsaciones","h.count":"pulsaciones lentas que se pueden contar","h.rough":"un temblor rápido y áspero","h.two":"dos tonos separados",
  "t1":"{f1} Hz y {f2} Hz difieren en {fb} Hz, así que el sonido se hace fuerte {fb} veces por segundo: una pulsación cada {T} s, unas {n} en 10 s.",
  "t1z":"Las dos fuentes están a {f1} Hz: siguen en fase, la intensidad es estable y no hay pulsaciones.",
  "t2.none":"Frecuencias iguales: no hay pulsaciones. Ese silencio de las pulsaciones es justo lo que escuchan los músicos al afinar.",
  "t2.count":"El oído oye un tono de unos {fav} Hz que crece y se apaga. Por debajo de unos 15 Hz las pulsaciones se pueden contar.",
  "t2.rough":"Con {fb} pulsaciones por segundo son demasiado rápidas para contarlas: se oye un tono áspero y zumbante cerca de {fav} Hz.",
  "t2.two":"Las frecuencias están muy separadas ({fb} Hz), así que el oído oye dos notas distintas en vez de pulsaciones.",
  "t3":"Pregunta: un diapasón da 4 pulsaciones por segundo con una cuerda. Si se tensa la cuerda y las pulsaciones se hacen más lentas, ¿la cuerda estaba más aguda o más grave que el diapasón?",
  "t4.guitar":"Para afinar, toca la misma nota en dos cuerdas y gira la clavija hasta que las pulsaciones se hagan lentas y desaparezcan: entonces f₁ = f₂.",
  "t4.forks":"En el laboratorio un diapasón conocido sirve para hallar uno desconocido: las pulsaciones dan la diferencia, y poner un poco de cera en uno (que lo hace más grave) dice cuál es más agudo.",
  "t4.bells":"Las campanas grandes no son perfectamente redondas, así que cada una da dos tonos muy cercanos. Sus pulsaciones crean el lento zumbido «uaa-uaa» que queda tras el golpe.",
  "t4.engines":"En un avión bimotor las hélices a {f1} Hz y {f2} Hz dan un zumbido que late {fb} veces por segundo. Los pilotos ajustan los motores hasta que el latido desaparece.",
  "q1":"En la pizarra: dos fuentes suenan a la vez a {f1} Hz y {f2} Hz. Halla la frecuencia de pulsación y el tiempo entre sonidos fuertes.",
  "q2":"Un diapasón de {f} Hz suena con una cuerda y da {b} pulsaciones por segundo. ¿Qué frecuencia puede tener la cuerda?",
  "q3":"El diapasón A (256 Hz) y el B dan {b} pulsaciones por segundo. Al poner un poco de cera en B, las pulsaciones se hacen más rápidas. Halla la frecuencia de B.",
  "q4":"Un diapasón de 440 Hz y otro de {f} Hz suenan juntos durante {t} s. ¿Cuántas pulsaciones se oyen?",
  "s1z":"Δf = 0: no hay pulsaciones",
  "s3a":"B tiene {lo} Hz o {hi} Hz",
  "s3b":"la cera baja la frecuencia de B; las pulsaciones aumentan, así que B se aleja de 256 Hz: estaba por debajo",
  "or":"o",
  "c.sum":"suma","c.win":"tiempo mostrado:","c.schem":"onda dibujada más lenta",
  "c.ex.guitar":"afinar una guitarra","c.ex.forks":"dos diapasones","c.ex.bells":"dos campanas","c.ex.engines":"dos motores"
 },
 hi:{
  "sw.guitarS":"गिटार के दो तार लगभग एक ही सुर बजाते हैं: {f1} Hz और {f2} Hz (हर्ट्ज़: हर सेकंड के कंपन; ज़्यादा = ऊँचा सुर)।","sw.guitarT":"गिटार के दो तार दो सुर बजाते हैं: {f1} Hz और {f2} Hz (हर्ट्ज़: हर सेकंड के कंपन; ज़्यादा = ऊँचा सुर)।","sw.forks":"स्कूल की प्रयोगशाला के दो स्वरित्र इन आवृत्तियों पर बजते हैं: {f1} Hz और {f2} Hz (हर्ट्ज़: हर सेकंड के कंपन; ज़्यादा = ऊँचा सुर)।","sw.bells":"मंदिर की दो बड़ी घंटियाँ इन आवृत्तियों पर गूँजती हैं: {f1} Hz और {f2} Hz (हर्ट्ज़: हर सेकंड के कंपन; ज़्यादा = ऊँचा सुर)।","sw.engines":"हवाई जहाज़ के दो प्रोपेलर इन आवृत्तियों पर गूँजते हैं: {f1} Hz और {f2} Hz (हर्ट्ज़: हर सेकंड के कंपन; ज़्यादा = ऊँचा सुर)।","sw.add":"जब दो ध्वनि तरंगें मिलती हैं तो वे <b>जुड़ जाती हैं</b>। एक कला में हों तो तेज़ ध्वनि बनती है; विपरीत कला में हों तो वे एक-दूसरे को मिटा देती हैं। थोड़े अलग दो सुर बार-बार कला में आते-जाते रहते हैं, इसलिए प्रबलता बढ़ती-घटती है: इसे <b>विस्पंद</b> कहते हैं।","sw.none":"दोनों ठीक {f1} Hz हैं, इसलिए वे एक कला में रहते हैं: एक स्थिर ध्वनि, <b>कोई विस्पंद नहीं</b>। सुर मिलाते समय संगीतकार विस्पंदों की इसी चुप्पी को सुनते हैं।","sw.tryNone":"करके देखें: किसी एक आवृत्ति का स्लाइडर 2 Hz खिसकाएँ और हरी \"योग\" तरंग को बढ़ते-घटते देखें।","sw.diff":"हर सेकंड के विस्पंद = अंतर: {hi} − {lo} = <b>{fb}</b>।","sw.every":"इसलिए हर {T} s पर ध्वनि तेज़ होती है, 10 सेकंड में लगभग {n10} बार।","sw.count":"आपको लगभग {fav} Hz का एक सुर सुनाई देता है जो इतना धीरे बढ़ता-घटता है कि गिना जा सके।","sw.rough":"यह गिनने के लिए बहुत तेज़ है: कान को {fav} Hz के पास एक खुरदुरा, भिनभिनाता सुर सुनाई देता है।","sw.two":"सुर इतने दूर हैं कि कान विस्पंद की जगह दो अलग सुर सुनता है।","sw.endguitar":"सुर मिलाने के लिए खूँटी तब तक घुमाएँ जब तक विस्पंद धीमे होकर रुक न जाएँ।","sw.endforks":"इस तरह ज्ञात आवृत्ति वाले स्वरित्र से अज्ञात आवृत्ति पता की जा सकती है।","sw.endbells":"घंटी बजने के बाद वह धीमी \"वा-वा\" गूँज देर तक रहती है।","sw.endengines":"पायलट इंजन तब तक ठीक करते हैं जब तक धड़कन जैसी आवाज़ रुक न जाए।","sw.try":"करके देखें: दोनों आवृत्ति स्लाइडर पास-पास लाएँ और \"योग\" तरंग पर विस्पंदों को फैलते देखें।",
  "name":"विस्पंद और अध्यारोपण",
  "fsub":"लगभग समान आवृत्ति f₁ और f₂ की दो ध्वनियाँ जुड़ती हैं (अध्यारोपण); प्रबलता हर सेकंड Δf = |f₁ − f₂| बार बढ़ती-घटती है, जबकि सुनाई देने वाला स्वर लगभग (f₁ + f₂)/2 होता है",
  "idea":"जब दो तरंगें मिलती हैं, उनके विस्थापन जुड़ जाते हैं। यदि दोनों आवृत्तियाँ पास-पास हों, तो तरंगें कभी एक कला में आती हैं, कभी विपरीत कला में: एक कला में वे जुड़कर तेज़ ध्वनि देती हैं, विपरीत में एक-दूसरे को मिटा देती हैं। प्रबलता का यह धीमा उठना-गिरना विस्पंद कहलाता है। विस्पंद आवृत्ति दोनों आवृत्तियों का अंतर है।",
  "p.f1":"पहले स्रोत की आवृत्ति f₁","p.f2":"दूसरे स्रोत की आवृत्ति f₂",
  "ex.guitar":"🎸 गिटार मिलाना","ex.forks":"🔔 दो स्वरित्र द्विभुज (विद्यालय प्रयोगशाला)","ex.bells":"🛕 दो बड़े घंटे (मंदिर)","ex.engines":"✈️ असमान चलते विमान इंजन",
  "v.f1":"पहली आवृत्ति f₁","v.f2":"दूसरी आवृत्ति f₂","v.fb":"विस्पंद आवृत्ति Δf","v.Tb":"एक तेज़ ध्वनि से अगली तक का समय","v.fav":"सुनाई देने वाला स्वर (f₁ + f₂)/2","v.n10":"10 s में विस्पंद","v.hear":"क्या सुनाई देता है",
  "h.none":"एक स्थिर स्वर, कोई विस्पंद नहीं","h.count":"धीमे विस्पंद जिन्हें गिना जा सके","h.rough":"तेज़, खुरदुरी थरथराहट","h.two":"दो अलग-अलग स्वर",
  "t1":"{f1} Hz और {f2} Hz में {fb} Hz का अंतर है, इसलिए ध्वनि हर सेकंड {fb} बार तेज़ होती है: हर {T} s पर एक विस्पंद, 10 s में लगभग {n}।",
  "t1z":"दोनों स्रोत {f1} Hz पर हैं: वे एक कला में रहते हैं, प्रबलता स्थिर रहती है और कोई विस्पंद नहीं।",
  "t2.none":"समान आवृत्तियाँ: कोई विस्पंद नहीं। स्वर मिलाते समय संगीतकार विस्पंदों के इसी रुकने को सुनते हैं।",
  "t2.count":"कान लगभग {fav} Hz का एक स्वर सुनता है जो बढ़ता और घटता है। लगभग 15 Hz से कम विस्पंद गिने जा सकते हैं।",
  "t2.rough":"हर सेकंड {fb} विस्पंद गिनने के लिए बहुत तेज़ हैं: कान {fav} Hz के पास एक खुरदुरा, भिनभिनाता स्वर सुनता है।",
  "t2.two":"आवृत्तियाँ बहुत दूर हैं ({fb} Hz), इसलिए कान विस्पंद के बजाय दो अलग स्वर सुनता है।",
  "t3":"पूछिए: एक स्वरित्र द्विभुज किसी तार के साथ हर सेकंड 4 विस्पंद देता है। तार कसने पर विस्पंद धीमे हो जाएँ, तो तार द्विभुज से ऊँचा था या नीचा?",
  "t4.guitar":"स्वर मिलाने के लिए दो तारों पर एक ही स्वर बजाएँ और खूँटी घुमाएँ जब तक विस्पंद धीमे होकर रुक न जाएँ: तब f₁ = f₂।",
  "t4.forks":"प्रयोगशाला में ज्ञात आवृत्ति का द्विभुज अज्ञात आवृत्ति खोजता है: विस्पंद अंतर बताते हैं, और एक द्विभुज पर थोड़ा मोम लगाने से (जो उसकी आवृत्ति घटाता है) पता चलता है कि कौन ऊँचा है।",
  "t4.bells":"बड़े घंटे पूरी तरह गोल नहीं होते, इसलिए हर घंटा दो बहुत पास के स्वर देता है। उनके विस्पंद चोट के बाद देर तक रहने वाली धीमी 'वाह-वाह' गूँज बनाते हैं।",
  "t4.engines":"दो इंजन वाले विमान में {f1} Hz और {f2} Hz के प्रोपेलर हर सेकंड {fb} बार धड़कती गूँज देते हैं। पायलट इंजनों को तब तक मिलाते हैं जब तक धड़कन मिट न जाए।",
  "q1":"बोर्ड पर: दो स्रोत एक साथ {f1} Hz और {f2} Hz पर बजते हैं। विस्पंद आवृत्ति और दो तेज़ ध्वनियों के बीच का समय ज्ञात करें।",
  "q2":"{f} Hz का स्वरित्र द्विभुज एक तार के साथ हर सेकंड {b} विस्पंद देता है। तार की आवृत्ति क्या हो सकती है?",
  "q3":"द्विभुज A (256 Hz) और द्विभुज B हर सेकंड {b} विस्पंद देते हैं। B पर थोड़ा मोम लगाने पर विस्पंद तेज़ हो जाते हैं। B की आवृत्ति ज्ञात करें।",
  "q4":"440 Hz और {f} Hz के द्विभुज {t} s तक साथ बजाए जाते हैं। कितने विस्पंद सुनाई देंगे?",
  "s1z":"Δf = 0: कोई विस्पंद नहीं",
  "s3a":"B या तो {lo} Hz है या {hi} Hz",
  "s3b":"मोम B की आवृत्ति घटाता है; विस्पंद बढ़ते हैं, अर्थात B 256 Hz से दूर जाता है: B उससे कम था",
  "or":"या",
  "c.sum":"योग","c.win":"दिखाया समय:","c.schem":"तरंग धीमी बनाई गई",
  "c.ex.guitar":"गिटार मिलाना","c.ex.forks":"दो स्वरित्र द्विभुज","c.ex.bells":"दो घंटे","c.ex.engines":"दो इंजन"
 },
 te:{
  "sw.guitarS":"రెండు గిటార్ తీగలు దాదాపు ఒకే స్వరం పలుకుతాయి: {f1} Hz, {f2} Hz (హెర్ట్జ్: ప్రతి సెకనుకు కంపనాలు; ఎక్కువ = ఎత్తైన స్వరం).","sw.guitarT":"రెండు గిటార్ తీగలు రెండు స్వరాలు పలుకుతాయి: {f1} Hz, {f2} Hz (హెర్ట్జ్: ప్రతి సెకనుకు కంపనాలు; ఎక్కువ = ఎత్తైన స్వరం).","sw.forks":"బడి ప్రయోగశాలలోని రెండు శృతి దండాలు మోగే పౌనఃపున్యాలు: {f1} Hz, {f2} Hz (హెర్ట్జ్: ప్రతి సెకనుకు కంపనాలు; ఎక్కువ = ఎత్తైన స్వరం).","sw.bells":"గుడిలోని రెండు పెద్ద గంటలు ఝుమ్మనే పౌనఃపున్యాలు: {f1} Hz, {f2} Hz (హెర్ట్జ్: ప్రతి సెకనుకు కంపనాలు; ఎక్కువ = ఎత్తైన స్వరం).","sw.engines":"విమానం రెండు ప్రొపెల్లర్లు ఝుమ్మనే పౌనఃపున్యాలు: {f1} Hz, {f2} Hz (హెర్ట్జ్: ప్రతి సెకనుకు కంపనాలు; ఎక్కువ = ఎత్తైన స్వరం).","sw.add":"రెండు ధ్వని తరంగాలు కలిసినప్పుడు అవి <b>కూడతాయి</b>. ఒకే దశలో ఉంటే గట్టి ధ్వని; వ్యతిరేక దశలో ఉంటే రద్దవుతాయి. కొంచెం వేర్వేరు రెండు స్వరాలు మళ్ళీ మళ్ళీ దశలోకి వచ్చి పోతుంటాయి, కాబట్టి తీవ్రత పెరిగి తగ్గుతుంది: ఇవే <b>విస్పందనాలు</b>.","sw.none":"రెండూ సరిగ్గా {f1} Hz, కాబట్టి ఒకే దశలో ఉంటాయి: స్థిరమైన ధ్వని, <b>విస్పందనాలు లేవు</b>. శృతి చేసేటప్పుడు సంగీతకారులు వినేది విస్పందనాల ఈ నిశ్శబ్దాన్నే.","sw.tryNone":"ప్రయత్నించండి: ఒక పౌనఃపున్య స్లైడర్‌ను 2 Hz జరిపి, ఆకుపచ్చ \"మొత్తం\" తరంగం పెరిగి తగ్గడం మొదలవడం చూడండి.","sw.diff":"సెకనుకు విస్పందనాలు = భేదం: {hi} − {lo} = <b>{fb}</b>.","sw.every":"కాబట్టి ప్రతి {T} s కి ఒకసారి గట్టిగా వినిపిస్తుంది, 10 సెకన్లలో సుమారు {n10} సార్లు.","sw.count":"సుమారు {fav} Hz ఉన్న ఒకే స్వరం వినిపిస్తుంది, అది లెక్కపెట్టగలిగేంత నెమ్మదిగా పెరిగి తగ్గుతుంది.","sw.rough":"ఇది లెక్కపెట్టలేనంత వేగం: చెవికి {fav} Hz దగ్గర గరుకైన, ఝుమ్మనే స్వరం వినిపిస్తుంది.","sw.two":"స్వరాలు చాలా దూరంగా ఉన్నాయి, కాబట్టి చెవికి విస్పందనాలకు బదులు రెండు వేర్వేరు స్వరాలు వినిపిస్తాయి.","sw.endguitar":"శృతి చేయడానికి, విస్పందనాలు నెమ్మదించి ఆగేవరకు మేకును తిప్పండి.","sw.endforks":"ఇలా తెలిసిన పౌనఃపున్యం ఉన్న శృతి దండంతో తెలియని పౌనఃపున్యాన్ని కనుక్కోవచ్చు.","sw.endbells":"గంట కొట్టిన తర్వాత ఆ నెమ్మదైన \"వా-వా\" ఝుమ్మని చాలాసేపు ఉంటుంది.","sw.endengines":"ఆ దడదడ ఆగేవరకు పైలట్లు ఇంజిన్లను సరిచేస్తారు.","sw.try":"ప్రయత్నించండి: రెండు పౌనఃపున్య స్లైడర్లను దగ్గరికి తెచ్చి, \"మొత్తం\" తరంగంపై విస్పందనాలు విడిపోవడం చూడండి.",
  "name":"విస్పందనాలు, అధ్యారోపణం",
  "fsub":"దాదాపు సమాన పౌనఃపున్యాలు f₁, f₂ గల రెండు ధ్వనులు కలుస్తాయి (అధ్యారోపణం); తీవ్రత సెకనుకు Δf = |f₁ − f₂| సార్లు పెరిగి తగ్గుతుంది, వినిపించే స్వరం సుమారు (f₁ + f₂)/2",
  "idea":"రెండు తరంగాలు కలిసినప్పుడు వాటి స్థానభ్రంశాలు కూడతాయి. పౌనఃపున్యాలు దగ్గరగా ఉంటే తరంగాలు ఒకే దశలోకి, వ్యతిరేక దశలోకి మారుతుంటాయి: ఒకే దశలో కలిసి గట్టి ధ్వని, వ్యతిరేక దశలో రద్దవుతాయి. తీవ్రత ఇలా నెమ్మదిగా పెరిగి తగ్గడాన్ని విస్పందనాలు అంటారు. విస్పంద పౌనఃపున్యం రెండు పౌనఃపున్యాల భేదమే.",
  "p.f1":"మొదటి మూలం పౌనఃపున్యం f₁","p.f2":"రెండో మూలం పౌనఃపున్యం f₂",
  "ex.guitar":"🎸 గిటార్ శ్రుతి చేయడం","ex.forks":"🔔 రెండు శృతిదండాలు (పాఠశాల ప్రయోగశాల)","ex.bells":"🛕 రెండు పెద్ద గంటలు (ఆలయం)","ex.engines":"✈️ సమకాలంలో లేని విమాన ఇంజిన్లు",
  "v.f1":"మొదటి పౌనఃపున్యం f₁","v.f2":"రెండో పౌనఃపున్యం f₂","v.fb":"విస్పంద పౌనఃపున్యం Δf","v.Tb":"ఒక గట్టి ధ్వని నుండి తర్వాతి దాని వరకు కాలం","v.fav":"వినిపించే స్వరం (f₁ + f₂)/2","v.n10":"10 s లో విస్పందనాలు","v.hear":"ఏమి వినిపిస్తుంది",
  "h.none":"ఒకే స్థిర స్వరం, విస్పందనాలు లేవు","h.count":"లెక్కించగల నెమ్మది విస్పందనాలు","h.rough":"వేగవంతమైన, కరకు కంపనం","h.two":"రెండు వేర్వేరు స్వరాలు",
  "t1":"{f1} Hz, {f2} Hz మధ్య భేదం {fb} Hz, కాబట్టి ధ్వని సెకనుకు {fb} సార్లు గట్టిగా వినిపిస్తుంది: ప్రతి {T} s కి ఒక విస్పందనం, 10 s లో సుమారు {n}.",
  "t1z":"రెండు మూలాలూ {f1} Hz వద్ద ఉన్నాయి: అవి ఒకే దశలో ఉంటాయి, తీవ్రత స్థిరం, విస్పందనాలు లేవు.",
  "t2.none":"సమాన పౌనఃపున్యాలు: విస్పందనాలు లేవు. శ్రుతి చేసేటప్పుడు సంగీతకారులు వినేది విస్పందనాలు ఆగిపోవడాన్నే.",
  "t2.count":"చెవికి సుమారు {fav} Hz గల ఒకే స్వరం పెరుగుతూ తగ్గుతూ వినిపిస్తుంది. సుమారు 15 Hz కంటే తక్కువ విస్పందనాలను లెక్కించవచ్చు.",
  "t2.rough":"సెకనుకు {fb} విస్పందనాలు లెక్కించలేనంత వేగం: చెవికి {fav} Hz దగ్గర కరకుగా, గుయ్యిమనే స్వరం వినిపిస్తుంది.",
  "t2.two":"పౌనఃపున్యాలు చాలా దూరంగా ఉన్నాయి ({fb} Hz), కాబట్టి చెవికి విస్పందనాలకు బదులు రెండు వేర్వేరు స్వరాలు వినిపిస్తాయి.",
  "t3":"అడగండి: ఒక శృతిదండం ఒక తీగతో సెకనుకు 4 విస్పందనాలు ఇస్తుంది. తీగను బిగిస్తే విస్పందనాలు నెమ్మదిస్తే, తీగ శృతిదండం కంటే ఎక్కువా, తక్కువా?",
  "t4.guitar":"శ్రుతి చేయడానికి రెండు తీగలపై ఒకే స్వరం వాయించి, విస్పందనాలు నెమ్మదించి ఆగే వరకు బిరడాను తిప్పండి: అప్పుడు f₁ = f₂.",
  "t4.forks":"ప్రయోగశాలలో తెలిసిన పౌనఃపున్యం గల శృతిదండం తెలియనిదాన్ని కనుగొంటుంది: విస్పందనాలు భేదాన్ని ఇస్తాయి, ఒక దండానికి కొంచెం మైనం పూస్తే (దాని పౌనఃపున్యం తగ్గుతుంది) ఏది ఎక్కువో తెలుస్తుంది.",
  "t4.bells":"పెద్ద గంటలు పూర్తిగా గుండ్రంగా ఉండవు, కాబట్టి ప్రతి గంట చాలా దగ్గరి రెండు స్వరాలు ఇస్తుంది. వాటి విస్పందనాలే కొట్టిన తర్వాత చాలాసేపు నిలిచే నెమ్మది 'వా-వా' ఝంకారం.",
  "t4.engines":"రెండు ఇంజిన్ల విమానంలో {f1} Hz, {f2} Hz ప్రొపెల్లర్లు సెకనుకు {fb} సార్లు కొట్టుకునే గుయ్యిమనే ధ్వని ఇస్తాయి. ఆ కొట్టుకోవడం పోయే వరకు పైలట్లు ఇంజిన్లను సరిచేస్తారు.",
  "q1":"బోర్డుపై: రెండు మూలాలు ఒకేసారి {f1} Hz, {f2} Hz వద్ద మోగుతాయి. విస్పంద పౌనఃపున్యం, రెండు గట్టి ధ్వనుల మధ్య కాలం కనుగొనండి.",
  "q2":"{f} Hz శృతిదండం ఒక తీగతో సెకనుకు {b} విస్పందనాలు ఇస్తుంది. తీగ పౌనఃపున్యం ఎంత కావచ్చు?",
  "q3":"దండం A (256 Hz), దండం B సెకనుకు {b} విస్పందనాలు ఇస్తాయి. B కి కొంచెం మైనం పూస్తే విస్పందనాలు వేగమవుతాయి. B పౌనఃపున్యం కనుగొనండి.",
  "q4":"440 Hz, {f} Hz దండాలను {t} s పాటు కలిపి మోగిస్తారు. ఎన్ని విస్పందనాలు వినిపిస్తాయి?",
  "s1z":"Δf = 0: విస్పందనాలు లేవు",
  "s3a":"B పౌనఃపున్యం {lo} Hz లేదా {hi} Hz",
  "s3b":"మైనం B పౌనఃపున్యాన్ని తగ్గిస్తుంది; విస్పందనాలు పెరిగాయి, అంటే B 256 Hz నుండి దూరమైంది: B దానికంటే తక్కువ",
  "or":"లేదా",
  "c.sum":"మొత్తం","c.win":"చూపిన కాలం:","c.schem":"తరంగం నెమ్మదిగా గీశాం",
  "c.ex.guitar":"గిటార్ శ్రుతి","c.ex.forks":"రెండు శృతిదండాలు","c.ex.bells":"రెండు గంటలు","c.ex.engines":"రెండు ఇంజిన్లు"
 },
 ta:{
  "sw.guitarS":"இரண்டு கிட்டார் கம்பிகள் ஏறக்குறைய ஒரே சுரத்தை இசைக்கின்றன: {f1} Hz, {f2} Hz (ஹெர்ட்ஸ்: ஒவ்வொரு விநாடியும் அதிர்வுகள்; அதிகம் = உயர்ந்த சுரம்).","sw.guitarT":"இரண்டு கிட்டார் கம்பிகள் இரண்டு சுரங்களை இசைக்கின்றன: {f1} Hz, {f2} Hz (ஹெர்ட்ஸ்: ஒவ்வொரு விநாடியும் அதிர்வுகள்; அதிகம் = உயர்ந்த சுரம்).","sw.forks":"பள்ளி ஆய்வகத்தின் இரண்டு இசைக்கவைகள் ஒலிக்கும் அதிர்வெண்கள்: {f1} Hz, {f2} Hz (ஹெர்ட்ஸ்: ஒவ்வொரு விநாடியும் அதிர்வுகள்; அதிகம் = உயர்ந்த சுரம்).","sw.bells":"கோயிலின் இரண்டு பெரிய மணிகள் ரீங்கரிக்கும் அதிர்வெண்கள்: {f1} Hz, {f2} Hz (ஹெர்ட்ஸ்: ஒவ்வொரு விநாடியும் அதிர்வுகள்; அதிகம் = உயர்ந்த சுரம்).","sw.engines":"விமானத்தின் இரண்டு உந்திகள் ரீங்கரிக்கும் அதிர்வெண்கள்: {f1} Hz, {f2} Hz (ஹெர்ட்ஸ்: ஒவ்வொரு விநாடியும் அதிர்வுகள்; அதிகம் = உயர்ந்த சுரம்).","sw.add":"இரண்டு ஒலி அலைகள் சந்திக்கும்போது அவை <b>கூடுகின்றன</b>. ஒரே கட்டத்தில் இருந்தால் உரத்த ஒலி; எதிர்க் கட்டத்தில் இருந்தால் ஒன்றையொன்று அழிக்கின்றன. சற்று வேறுபட்ட இரண்டு சுரங்கள் மீண்டும் மீண்டும் கட்டத்துக்குள் வந்து போகின்றன, எனவே ஒலிச்செறிவு ஏறி இறங்குகிறது: இவையே <b>விம்மல்கள்</b>.","sw.none":"இரண்டும் சரியாக {f1} Hz, எனவே ஒரே கட்டத்தில் இருக்கின்றன: நிலையான ஒலி, <b>விம்மல்கள் இல்லை</b>. சுருதி சேர்க்கும்போது இசைக்கலைஞர்கள் கேட்பது விம்மல்களின் இந்த அமைதியைத்தான்.","sw.tryNone":"முயன்று பாருங்கள்: ஓர் அதிர்வெண் நகர்த்தியை 2 Hz நகர்த்தி, பச்சை \"கூட்டல்\" அலை ஏறி இறங்கத் தொடங்குவதைப் பாருங்கள்.","sw.diff":"விநாடிக்கு விம்மல்கள் = வேறுபாடு: {hi} − {lo} = <b>{fb}</b>.","sw.every":"எனவே ஒவ்வொரு {T} s க்கும் ஒருமுறை உரக்கக் கேட்கிறது, 10 விநாடிகளில் ஏறக்குறைய {n10} முறை.","sw.count":"ஏறக்குறைய {fav} Hz உள்ள ஒரே சுரம் கேட்கிறது; அது எண்ணக்கூடிய அளவு மெதுவாக ஏறி இறங்குகிறது.","sw.rough":"இது எண்ண முடியாத அளவு வேகம்: காதுக்கு {fav} Hz அருகே கரடுமுரடான, ரீங்கார ஒலி கேட்கிறது.","sw.two":"சுரங்கள் மிகத் தொலைவில் உள்ளன, எனவே காதுக்கு விம்மல்களுக்குப் பதில் இரண்டு தனிச் சுரங்கள் கேட்கின்றன.","sw.endguitar":"சுருதி சேர்க்க, விம்மல்கள் மெதுவாகி நிற்கும் வரை முறுக்காணியைத் திருப்புங்கள்.","sw.endforks":"இப்படித் தெரிந்த அதிர்வெண் கொண்ட இசைக்கவையால் தெரியாத அதிர்வெண்ணைக் கண்டறியலாம்.","sw.endbells":"மணி அடித்த பிறகு அந்த மெதுவான \"வா-வா\" ரீங்காரம் நீண்ட நேரம் நீடிக்கிறது.","sw.endengines":"அந்தத் துடிப்பு நிற்கும் வரை விமானிகள் இயந்திரங்களைச் சரிசெய்கிறார்கள்.","sw.try":"முயன்று பாருங்கள்: இரண்டு அதிர்வெண் நகர்த்திகளையும் அருகருகே கொண்டுவந்து, \"கூட்டல்\" அலையில் விம்மல்கள் விரிவதைப் பாருங்கள்.",
  "name":"விம்மல்களும் மேற்பொருந்துதலும்",
  "fsub":"ஏறக்குறைய சம அதிர்வெண் f₁, f₂ உள்ள இரு ஒலிகள் கூடுகின்றன (மேற்பொருந்துதல்); ஒலிச்செறிவு ஒரு வினாடிக்கு Δf = |f₁ − f₂| முறை ஏறி இறங்குகிறது, கேட்கும் சுரம் ஏறக்குறைய (f₁ + f₂)/2",
  "idea":"இரு அலைகள் சந்திக்கும்போது அவற்றின் இடப்பெயர்ச்சிகள் கூடுகின்றன. அதிர்வெண்கள் அருகருகே இருந்தால் அலைகள் ஒரே கட்டத்துக்கும் எதிர்க் கட்டத்துக்கும் மாறி மாறி வருகின்றன: ஒரே கட்டத்தில் கூடி உரத்த ஒலி, எதிர்க் கட்டத்தில் ஒன்றையொன்று அழிக்கின்றன. ஒலிச்செறிவின் இந்த மெதுவான ஏற்ற இறக்கமே விம்மல்கள். விம்மல் அதிர்வெண் இரு அதிர்வெண்களின் வேறுபாடே.",
  "p.f1":"முதல் மூலத்தின் அதிர்வெண் f₁","p.f2":"இரண்டாம் மூலத்தின் அதிர்வெண் f₂",
  "ex.guitar":"🎸 கிட்டாரைச் சுருதி சேர்த்தல்","ex.forks":"🔔 இரு இசைக்கவைகள் (பள்ளி ஆய்வகம்)","ex.bells":"🛕 இரு பெரிய மணிகள் (கோயில்)","ex.engines":"✈️ ஒத்திசைவில்லாத விமான இயந்திரங்கள்",
  "v.f1":"முதல் அதிர்வெண் f₁","v.f2":"இரண்டாம் அதிர்வெண் f₂","v.fb":"விம்மல் அதிர்வெண் Δf","v.Tb":"ஓர் உரத்த ஒலியிலிருந்து அடுத்தது வரை நேரம்","v.fav":"கேட்கும் சுரம் (f₁ + f₂)/2","v.n10":"10 s இல் விம்மல்கள்","v.hear":"என்ன கேட்கிறது",
  "h.none":"ஒரே நிலையான சுரம், விம்மல் இல்லை","h.count":"எண்ணக்கூடிய மெதுவான விம்மல்கள்","h.rough":"வேகமான, கரடுமுரடான நடுக்கம்","h.two":"இரு தனிச் சுரங்கள்",
  "t1":"{f1} Hz, {f2} Hz இடையே வேறுபாடு {fb} Hz, எனவே ஒலி வினாடிக்கு {fb} முறை உரக்கிறது: ஒவ்வொரு {T} s க்கும் ஒரு விம்மல், 10 s இல் சுமார் {n}.",
  "t1z":"இரு மூலங்களும் {f1} Hz இல் உள்ளன: ஒரே கட்டத்தில் இருக்கின்றன, ஒலிச்செறிவு நிலையானது, விம்மல்கள் இல்லை.",
  "t2.none":"சம அதிர்வெண்கள்: விம்மல் இல்லை. சுருதி சேர்க்கும்போது இசைக்கலைஞர்கள் கேட்பது விம்மல்கள் நிற்பதைத்தான்.",
  "t2.count":"காது சுமார் {fav} Hz உள்ள ஒரே சுரம் பெருகிக் குறைவதைக் கேட்கிறது. சுமார் 15 Hz க்குக் கீழே விம்மல்களை எண்ணலாம்.",
  "t2.rough":"வினாடிக்கு {fb} விம்மல்கள் எண்ண முடியாத வேகம்: காது {fav} Hz அருகே கரடுமுரடான ரீங்கார சுரத்தைக் கேட்கிறது.",
  "t2.two":"அதிர்வெண்கள் வெகு தொலைவில் ({fb} Hz), எனவே காது விம்மல்களுக்குப் பதில் இரு தனிச் சுரங்களைக் கேட்கிறது.",
  "t3":"கேளுங்கள்: ஓர் இசைக்கவை ஒரு கம்பியுடன் வினாடிக்கு 4 விம்மல்கள் தருகிறது. கம்பியை இறுக்கியதும் விம்மல்கள் மெதுவானால், கம்பி கவையை விட உயர்ந்ததா தாழ்ந்ததா?",
  "t4.guitar":"சுருதி சேர்க்க இரு கம்பிகளில் ஒரே சுரத்தை மீட்டி, விம்மல்கள் மெதுவாகி நிற்கும் வரை முறுக்காணியைத் திருப்புங்கள்: அப்போது f₁ = f₂.",
  "t4.forks":"ஆய்வகத்தில் தெரிந்த அதிர்வெண் கொண்ட கவை தெரியாததைக் கண்டறிகிறது: விம்மல்கள் வேறுபாட்டைத் தருகின்றன, ஒரு கவையில் சிறிது மெழுகு பூசினால் (அதன் அதிர்வெண் குறையும்) எது உயர்ந்தது என்று தெரியும்.",
  "t4.bells":"பெரிய மணிகள் முழுமையாக வட்டமாக இருப்பதில்லை, எனவே ஒவ்வொன்றும் மிக நெருங்கிய இரு சுரங்களைத் தருகிறது. அவற்றின் விம்மல்களே அடித்தபின் நீடிக்கும் மெதுவான 'வா-வா' ரீங்காரம்.",
  "t4.engines":"இரட்டை இயந்திர விமானத்தில் {f1} Hz, {f2} Hz சுழலிகள் வினாடிக்கு {fb} முறை துடிக்கும் ரீங்காரம் தருகின்றன. அந்தத் துடிப்பு மறையும் வரை விமானிகள் இயந்திரங்களைச் சரிசெய்கின்றனர்.",
  "q1":"பலகையில்: இரு மூலங்கள் ஒரே நேரத்தில் {f1} Hz, {f2} Hz இல் ஒலிக்கின்றன. விம்மல் அதிர்வெண்ணையும் இரு உரத்த ஒலிகளுக்கு இடையேயான நேரத்தையும் காண்க.",
  "q2":"{f} Hz இசைக்கவை ஒரு கம்பியுடன் வினாடிக்கு {b} விம்மல்கள் தருகிறது. கம்பியின் அதிர்வெண் என்னவாக இருக்கலாம்?",
  "q3":"கவை A (256 Hz), கவை B வினாடிக்கு {b} விம்மல்கள் தருகின்றன. B இல் சிறிது மெழுகு பூசியதும் விம்மல்கள் வேகமாகின்றன. B இன் அதிர்வெண்ணைக் காண்க.",
  "q4":"440 Hz, {f} Hz கவைகள் {t} s ஒன்றாக ஒலிக்கின்றன. எத்தனை விம்மல்கள் கேட்கும்?",
  "s1z":"Δf = 0: விம்மல் இல்லை",
  "s3a":"B இன் அதிர்வெண் {lo} Hz அல்லது {hi} Hz",
  "s3b":"மெழுகு B இன் அதிர்வெண்ணைக் குறைக்கிறது; விம்மல்கள் கூடின, எனவே B 256 Hz இலிருந்து விலகியது: B அதற்குக் கீழே இருந்தது",
  "or":"அல்லது",
  "c.sum":"கூட்டு","c.win":"காட்டப்படும் நேரம்:","c.schem":"அலை மெதுவாக வரையப்பட்டது",
  "c.ex.guitar":"கிட்டார் சுருதி","c.ex.forks":"இரு இசைக்கவைகள்","c.ex.bells":"இரு மணிகள்","c.ex.engines":"இரட்டை இயந்திரங்கள்"
 },
 kn:{
  "sw.guitarS":"ಎರಡು ಗಿಟಾರ್ ತಂತಿಗಳು ಬಹುತೇಕ ಒಂದೇ ಸ್ವರ ನುಡಿಸುತ್ತವೆ: {f1} Hz ಮತ್ತು {f2} Hz (ಹರ್ಟ್ಜ್: ಪ್ರತಿ ಸೆಕೆಂಡಿನ ಕಂಪನಗಳು; ಹೆಚ್ಚು = ಎತ್ತರದ ಸ್ವರ).","sw.guitarT":"ಎರಡು ಗಿಟಾರ್ ತಂತಿಗಳು ಎರಡು ಸ್ವರಗಳನ್ನು ನುಡಿಸುತ್ತವೆ: {f1} Hz ಮತ್ತು {f2} Hz (ಹರ್ಟ್ಜ್: ಪ್ರತಿ ಸೆಕೆಂಡಿನ ಕಂಪನಗಳು; ಹೆಚ್ಚು = ಎತ್ತರದ ಸ್ವರ).","sw.forks":"ಶಾಲಾ ಪ್ರಯೋಗಾಲಯದ ಎರಡು ಶ್ರುತಿಕವೆಗಳು ಮೊಳಗುವ ಆವೃತ್ತಿಗಳು: {f1} Hz ಮತ್ತು {f2} Hz (ಹರ್ಟ್ಜ್: ಪ್ರತಿ ಸೆಕೆಂಡಿನ ಕಂಪನಗಳು; ಹೆಚ್ಚು = ಎತ್ತರದ ಸ್ವರ).","sw.bells":"ದೇವಾಲಯದ ಎರಡು ದೊಡ್ಡ ಗಂಟೆಗಳು ಗುಂಯ್‌ಗುಡುವ ಆವೃತ್ತಿಗಳು: {f1} Hz ಮತ್ತು {f2} Hz (ಹರ್ಟ್ಜ್: ಪ್ರತಿ ಸೆಕೆಂಡಿನ ಕಂಪನಗಳು; ಹೆಚ್ಚು = ಎತ್ತರದ ಸ್ವರ).","sw.engines":"ವಿಮಾನದ ಎರಡು ಪ್ರೊಪೆಲ್ಲರ್‌ಗಳು ಗುಂಯ್‌ಗುಡುವ ಆವೃತ್ತಿಗಳು: {f1} Hz ಮತ್ತು {f2} Hz (ಹರ್ಟ್ಜ್: ಪ್ರತಿ ಸೆಕೆಂಡಿನ ಕಂಪನಗಳು; ಹೆಚ್ಚು = ಎತ್ತರದ ಸ್ವರ).","sw.add":"ಎರಡು ಧ್ವನಿ ತರಂಗಗಳು ಸೇರಿದಾಗ ಅವು <b>ಕೂಡುತ್ತವೆ</b>. ಒಂದೇ ಹಂತದಲ್ಲಿದ್ದರೆ ಜೋರಾದ ಧ್ವನಿ; ವಿರುದ್ಧ ಹಂತದಲ್ಲಿದ್ದರೆ ಪರಸ್ಪರ ರದ್ದಾಗುತ್ತವೆ. ಸ್ವಲ್ಪ ಬೇರೆಯಾದ ಎರಡು ಸ್ವರಗಳು ಮತ್ತೆ ಮತ್ತೆ ಹಂತದೊಳಗೆ ಬಂದು ಹೋಗುತ್ತವೆ, ಆದ್ದರಿಂದ ತೀವ್ರತೆ ಏರಿಳಿಯುತ್ತದೆ: ಇವೇ <b>ವಿಸ್ಪಂದಗಳು</b>.","sw.none":"ಎರಡೂ ನಿಖರವಾಗಿ {f1} Hz, ಆದ್ದರಿಂದ ಒಂದೇ ಹಂತದಲ್ಲಿರುತ್ತವೆ: ಸ್ಥಿರ ಧ್ವನಿ, <b>ವಿಸ್ಪಂದಗಳಿಲ್ಲ</b>. ಶ್ರುತಿ ಮಾಡುವಾಗ ಸಂಗೀತಗಾರರು ಕೇಳುವುದು ವಿಸ್ಪಂದಗಳ ಈ ಮೌನವನ್ನೇ.","sw.tryNone":"ಪ್ರಯತ್ನಿಸಿ: ಒಂದು ಆವೃತ್ತಿ ಸ್ಲೈಡರ್ ಅನ್ನು 2 Hz ಸರಿಸಿ, ಹಸಿರು \"ಮೊತ್ತ\" ತರಂಗ ಏರಿಳಿಯಲು ಆರಂಭಿಸುವುದನ್ನು ನೋಡಿ.","sw.diff":"ಸೆಕೆಂಡಿಗೆ ವಿಸ್ಪಂದಗಳು = ವ್ಯತ್ಯಾಸ: {hi} − {lo} = <b>{fb}</b>.","sw.every":"ಆದ್ದರಿಂದ ಪ್ರತಿ {T} s ಗೆ ಒಮ್ಮೆ ಜೋರಾಗಿ ಕೇಳುತ್ತದೆ, 10 ಸೆಕೆಂಡಿನಲ್ಲಿ ಸುಮಾರು {n10} ಬಾರಿ.","sw.count":"ಸುಮಾರು {fav} Hz ಇರುವ ಒಂದೇ ಸ್ವರ ಕೇಳುತ್ತದೆ; ಅದು ಎಣಿಸಬಹುದಾದಷ್ಟು ನಿಧಾನವಾಗಿ ಏರಿಳಿಯುತ್ತದೆ.","sw.rough":"ಇದು ಎಣಿಸಲಾಗದಷ್ಟು ವೇಗ: ಕಿವಿಗೆ {fav} Hz ಬಳಿ ಒರಟಾದ, ಗುಂಯ್‌ಗುಡುವ ಸ್ವರ ಕೇಳುತ್ತದೆ.","sw.two":"ಸ್ವರಗಳು ತುಂಬಾ ದೂರವಿವೆ, ಆದ್ದರಿಂದ ಕಿವಿಗೆ ವಿಸ್ಪಂದಗಳ ಬದಲು ಎರಡು ಬೇರೆ ಸ್ವರಗಳು ಕೇಳುತ್ತವೆ.","sw.endguitar":"ಶ್ರುತಿ ಮಾಡಲು, ವಿಸ್ಪಂದಗಳು ನಿಧಾನವಾಗಿ ನಿಲ್ಲುವವರೆಗೆ ಬಿರಡೆಯನ್ನು ತಿರುಗಿಸಿ.","sw.endforks":"ಹೀಗೆ ಗೊತ್ತಿರುವ ಆವೃತ್ತಿಯ ಶ್ರುತಿಕವೆಯಿಂದ ಗೊತ್ತಿಲ್ಲದ ಆವೃತ್ತಿಯನ್ನು ಕಂಡುಹಿಡಿಯಬಹುದು.","sw.endbells":"ಗಂಟೆ ಬಾರಿಸಿದ ನಂತರ ಆ ನಿಧಾನದ \"ವಾ-ವಾ\" ಗುಂಯ್‌ಗುಡುವಿಕೆ ತುಂಬಾ ಹೊತ್ತು ಉಳಿಯುತ್ತದೆ.","sw.endengines":"ಆ ಡಬಡಬ ನಿಲ್ಲುವವರೆಗೆ ಪೈಲಟ್‌ಗಳು ಎಂಜಿನ್‌ಗಳನ್ನು ಹೊಂದಿಸುತ್ತಾರೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಎರಡೂ ಆವೃತ್ತಿ ಸ್ಲೈಡರ್‌ಗಳನ್ನು ಹತ್ತಿರ ತಂದು, \"ಮೊತ್ತ\" ತರಂಗದ ಮೇಲೆ ವಿಸ್ಪಂದಗಳು ಹರಡುವುದನ್ನು ನೋಡಿ.",
  "name":"ವಿಸ್ಪಂದಗಳು ಮತ್ತು ಅಧ್ಯಾರೋಪಣ",
  "fsub":"ಸುಮಾರು ಸಮಾನ ಆವೃತ್ತಿ f₁, f₂ ಇರುವ ಎರಡು ಧ್ವನಿಗಳು ಕೂಡುತ್ತವೆ (ಅಧ್ಯಾರೋಪಣ); ತೀವ್ರತೆ ಸೆಕೆಂಡಿಗೆ Δf = |f₁ − f₂| ಬಾರಿ ಏರಿ ಇಳಿಯುತ್ತದೆ, ಕೇಳುವ ಸ್ವರ ಸುಮಾರು (f₁ + f₂)/2",
  "idea":"ಎರಡು ತರಂಗಗಳು ಸೇರಿದಾಗ ಅವುಗಳ ಸ್ಥಾನಪಲ್ಲಟಗಳು ಕೂಡುತ್ತವೆ. ಆವೃತ್ತಿಗಳು ಹತ್ತಿರವಿದ್ದರೆ ತರಂಗಗಳು ಒಂದೇ ಹಂತಕ್ಕೂ ವಿರುದ್ಧ ಹಂತಕ್ಕೂ ಬದಲಾಗುತ್ತಿರುತ್ತವೆ: ಒಂದೇ ಹಂತದಲ್ಲಿ ಕೂಡಿ ಜೋರಾದ ಧ್ವನಿ, ವಿರುದ್ಧ ಹಂತದಲ್ಲಿ ಪರಸ್ಪರ ರದ್ದು. ತೀವ್ರತೆಯ ಈ ನಿಧಾನ ಏರಿಳಿತವೇ ವಿಸ್ಪಂದ. ವಿಸ್ಪಂದ ಆವೃತ್ತಿ ಎರಡು ಆವೃತ್ತಿಗಳ ವ್ಯತ್ಯಾಸವೇ.",
  "p.f1":"ಮೊದಲ ಮೂಲದ ಆವೃತ್ತಿ f₁","p.f2":"ಎರಡನೇ ಮೂಲದ ಆವೃತ್ತಿ f₂",
  "ex.guitar":"🎸 ಗಿಟಾರ್ ಶ್ರುತಿ ಮಾಡುವುದು","ex.forks":"🔔 ಎರಡು ಶ್ರುತಿಕವೆಗಳು (ಶಾಲಾ ಪ್ರಯೋಗಾಲಯ)","ex.bells":"🛕 ಎರಡು ದೊಡ್ಡ ಗಂಟೆಗಳು (ದೇವಾಲಯ)","ex.engines":"✈️ ಹೊಂದಾಣಿಕೆಯಿಲ್ಲದ ವಿಮಾನ ಎಂಜಿನ್‌ಗಳು",
  "v.f1":"ಮೊದಲ ಆವೃತ್ತಿ f₁","v.f2":"ಎರಡನೇ ಆವೃತ್ತಿ f₂","v.fb":"ವಿಸ್ಪಂದ ಆವೃತ್ತಿ Δf","v.Tb":"ಒಂದು ಜೋರಾದ ಧ್ವನಿಯಿಂದ ಮುಂದಿನದಕ್ಕೆ ಸಮಯ","v.fav":"ಕೇಳುವ ಸ್ವರ (f₁ + f₂)/2","v.n10":"10 s ನಲ್ಲಿ ವಿಸ್ಪಂದಗಳು","v.hear":"ಏನು ಕೇಳುತ್ತದೆ",
  "h.none":"ಒಂದೇ ಸ್ಥಿರ ಸ್ವರ, ವಿಸ್ಪಂದವಿಲ್ಲ","h.count":"ಎಣಿಸಬಹುದಾದ ನಿಧಾನ ವಿಸ್ಪಂದಗಳು","h.rough":"ವೇಗದ, ಒರಟು ಕಂಪನ","h.two":"ಎರಡು ಬೇರೆ ಸ್ವರಗಳು",
  "t1":"{f1} Hz ಮತ್ತು {f2} Hz ನಡುವಿನ ವ್ಯತ್ಯಾಸ {fb} Hz, ಆದ್ದರಿಂದ ಧ್ವನಿ ಸೆಕೆಂಡಿಗೆ {fb} ಬಾರಿ ಜೋರಾಗುತ್ತದೆ: ಪ್ರತಿ {T} s ಗೆ ಒಂದು ವಿಸ್ಪಂದ, 10 s ನಲ್ಲಿ ಸುಮಾರು {n}.",
  "t1z":"ಎರಡೂ ಮೂಲಗಳು {f1} Hz ನಲ್ಲಿವೆ: ಒಂದೇ ಹಂತದಲ್ಲಿರುತ್ತವೆ, ತೀವ್ರತೆ ಸ್ಥಿರ, ವಿಸ್ಪಂದಗಳಿಲ್ಲ.",
  "t2.none":"ಸಮಾನ ಆವೃತ್ತಿಗಳು: ವಿಸ್ಪಂದವಿಲ್ಲ. ಶ್ರುತಿ ಮಾಡುವಾಗ ಸಂಗೀತಗಾರರು ಕೇಳುವುದು ವಿಸ್ಪಂದಗಳು ನಿಲ್ಲುವುದನ್ನೇ.",
  "t2.count":"ಕಿವಿಗೆ ಸುಮಾರು {fav} Hz ನ ಒಂದೇ ಸ್ವರ ಹೆಚ್ಚುತ್ತಾ ಕಡಿಮೆಯಾಗುತ್ತಾ ಕೇಳುತ್ತದೆ. ಸುಮಾರು 15 Hz ಗಿಂತ ಕಡಿಮೆ ವಿಸ್ಪಂದಗಳನ್ನು ಎಣಿಸಬಹುದು.",
  "t2.rough":"ಸೆಕೆಂಡಿಗೆ {fb} ವಿಸ್ಪಂದಗಳು ಎಣಿಸಲಾಗದಷ್ಟು ವೇಗ: ಕಿವಿಗೆ {fav} Hz ಬಳಿ ಒರಟಾದ ಗುಂಯ್‌ಗುಡುವ ಸ್ವರ ಕೇಳುತ್ತದೆ.",
  "t2.two":"ಆವೃತ್ತಿಗಳು ತುಂಬಾ ದೂರ ({fb} Hz), ಆದ್ದರಿಂದ ಕಿವಿಗೆ ವಿಸ್ಪಂದಗಳ ಬದಲು ಎರಡು ಬೇರೆ ಸ್ವರಗಳು ಕೇಳುತ್ತವೆ.",
  "t3":"ಕೇಳಿ: ಒಂದು ಶ್ರುತಿಕವೆ ಒಂದು ತಂತಿಯೊಂದಿಗೆ ಸೆಕೆಂಡಿಗೆ 4 ವಿಸ್ಪಂದ ನೀಡುತ್ತದೆ. ತಂತಿ ಬಿಗಿಗೊಳಿಸಿದಾಗ ವಿಸ್ಪಂದಗಳು ನಿಧಾನವಾದರೆ, ತಂತಿ ಕವೆಗಿಂತ ಎತ್ತರವೋ ತಗ್ಗೋ?",
  "t4.guitar":"ಶ್ರುತಿ ಮಾಡಲು ಎರಡು ತಂತಿಗಳಲ್ಲಿ ಒಂದೇ ಸ್ವರ ನುಡಿಸಿ, ವಿಸ್ಪಂದಗಳು ನಿಧಾನವಾಗಿ ನಿಲ್ಲುವವರೆಗೆ ಬಿರಡೆಯನ್ನು ತಿರುಗಿಸಿ: ಆಗ f₁ = f₂.",
  "t4.forks":"ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ತಿಳಿದ ಆವೃತ್ತಿಯ ಕವೆ ತಿಳಿಯದ್ದನ್ನು ಕಂಡುಹಿಡಿಯುತ್ತದೆ: ವಿಸ್ಪಂದಗಳು ವ್ಯತ್ಯಾಸ ನೀಡುತ್ತವೆ, ಒಂದು ಕವೆಗೆ ಸ್ವಲ್ಪ ಮೇಣ ಹಚ್ಚಿದರೆ (ಅದರ ಆವೃತ್ತಿ ಇಳಿಯುತ್ತದೆ) ಯಾವುದು ಎತ್ತರ ಎಂದು ತಿಳಿಯುತ್ತದೆ.",
  "t4.bells":"ದೊಡ್ಡ ಗಂಟೆಗಳು ಪೂರ್ಣ ದುಂಡಾಗಿರುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಪ್ರತಿಯೊಂದೂ ಅತಿ ಹತ್ತಿರದ ಎರಡು ಸ್ವರ ನೀಡುತ್ತದೆ. ಅವುಗಳ ವಿಸ್ಪಂದಗಳೇ ಹೊಡೆದ ನಂತರ ಉಳಿಯುವ ನಿಧಾನ 'ವಾ-ವಾ' ಝೇಂಕಾರ.",
  "t4.engines":"ಎರಡು ಎಂಜಿನ್ ವಿಮಾನದಲ್ಲಿ {f1} Hz ಮತ್ತು {f2} Hz ಪ್ರೊಪೆಲ್ಲರ್‌ಗಳು ಸೆಕೆಂಡಿಗೆ {fb} ಬಾರಿ ಮಿಡಿಯುವ ಗುಂಯ್ ಧ್ವನಿ ನೀಡುತ್ತವೆ. ಆ ಮಿಡಿತ ಮಾಯವಾಗುವವರೆಗೆ ಪೈಲಟ್‌ಗಳು ಎಂಜಿನ್‌ಗಳನ್ನು ಹೊಂದಿಸುತ್ತಾರೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: ಎರಡು ಮೂಲಗಳು ಒಟ್ಟಿಗೆ {f1} Hz ಮತ್ತು {f2} Hz ನಲ್ಲಿ ಮೊಳಗುತ್ತವೆ. ವಿಸ್ಪಂದ ಆವೃತ್ತಿ ಮತ್ತು ಎರಡು ಜೋರಾದ ಧ್ವನಿಗಳ ನಡುವಿನ ಸಮಯ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"{f} Hz ಶ್ರುತಿಕವೆ ಒಂದು ತಂತಿಯೊಂದಿಗೆ ಸೆಕೆಂಡಿಗೆ {b} ವಿಸ್ಪಂದ ನೀಡುತ್ತದೆ. ತಂತಿಯ ಆವೃತ್ತಿ ಎಷ್ಟಿರಬಹುದು?",
  "q3":"ಕವೆ A (256 Hz) ಮತ್ತು ಕವೆ B ಸೆಕೆಂಡಿಗೆ {b} ವಿಸ್ಪಂದ ನೀಡುತ್ತವೆ. B ಗೆ ಸ್ವಲ್ಪ ಮೇಣ ಹಚ್ಚಿದಾಗ ವಿಸ್ಪಂದಗಳು ವೇಗವಾಗುತ್ತವೆ. B ಯ ಆವೃತ್ತಿ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"440 Hz ಮತ್ತು {f} Hz ಕವೆಗಳನ್ನು {t} s ಒಟ್ಟಿಗೆ ಮೊಳಗಿಸಲಾಗುತ್ತದೆ. ಎಷ್ಟು ವಿಸ್ಪಂದಗಳು ಕೇಳುತ್ತವೆ?",
  "s1z":"Δf = 0: ವಿಸ್ಪಂದವಿಲ್ಲ",
  "s3a":"B ಯ ಆವೃತ್ತಿ {lo} Hz ಅಥವಾ {hi} Hz",
  "s3b":"ಮೇಣ B ಯ ಆವೃತ್ತಿಯನ್ನು ಇಳಿಸುತ್ತದೆ; ವಿಸ್ಪಂದಗಳು ಹೆಚ್ಚಿದವು, ಅಂದರೆ B 256 Hz ನಿಂದ ದೂರವಾಯಿತು: B ಅದಕ್ಕಿಂತ ಕಡಿಮೆ ಇತ್ತು",
  "or":"ಅಥವಾ",
  "c.sum":"ಮೊತ್ತ","c.win":"ತೋರಿಸಿದ ಸಮಯ:","c.schem":"ತರಂಗವನ್ನು ನಿಧಾನವಾಗಿ ಬರೆಯಲಾಗಿದೆ",
  "c.ex.guitar":"ಗಿಟಾರ್ ಶ್ರುತಿ","c.ex.forks":"ಎರಡು ಶ್ರುತಿಕವೆಗಳು","c.ex.bells":"ಎರಡು ಗಂಟೆಗಳು","c.ex.engines":"ಎರಡು ಎಂಜಿನ್‌ಗಳು"
 }
},
kw:{
  en:{law:["beat frequency","beats per second","superposition of waves","tuning fork","out of tune","wah-wah"],
    ex:{guitar:["tuning a guitar","guitar strings","guitar string","guitar"],forks:["tuning fork","two forks","another fork"],bells:["temple bell","two bells","church bell","bells ring"],engines:["propeller","twin engine","aircraft engine","airplane engine","plane engines"]},
    param:{f1:["frequency"]},
    bb:["beat frequency","superposition of waves","tuning fork","wah-wah","make beats"]},
  es:{law:["pulsaciones","frecuencia de pulsación","superposición de ondas","diapasón","desafinad"],
    ex:{guitar:["afinar una guitarra","guitarra"],forks:["diapasones","dos diapasones","cera"],bells:["campanas","campana del templo"],engines:["hélices","motores de avión","bimotor"]},
    param:{f1:["frecuencia"]},
    bb:["frecuencia de pulsación","pulsaciones al afinar","superposición de ondas","diapasón","diapasones"]},
  hi:{law:["विस्पंद","तरंगों का अध्यारोपण","स्वरित्र द्विभुज"],
    ex:{guitar:["गिटार"],forks:["स्वरित्र द्विभुज","दो द्विभुज","मोम"],bells:["मंदिर के घंटे","मंदिर की घंटी","घंटियाँ"],engines:["विमान इंजन","प्रोपेलर","विमान के इंजन"]},
    param:{f1:["आवृत्ति"]},
    bb:["विस्पंद","तरंगों का अध्यारोपण","स्वरित्र द्विभुज"]},
  te:{law:["విస్పంద","తరంగాల అధ్యారోపణ","శృతిదండ"],
    ex:{guitar:["గిటార్"],forks:["శృతిదండ","రెండు దండాలు","మైనం"],bells:["ఆలయ గంట","గుడి గంట"],engines:["విమాన ఇంజిన్","ప్రొపెల్లర్"]},
    param:{f1:["పౌనఃపున్యం"]},
    bb:["విస్పంద","తరంగాల అధ్యారోపణ","శృతిదండ"]},
  ta:{law:["விம்மல்","அலைகளின் மேற்பொருந்துதல்","இசைக்கவை"],
    ex:{guitar:["கிட்டார்"],forks:["இசைக்கவை","இரு கவைகள்","மெழுகு"],bells:["கோயில் மணி","இரு மணிகள்","மணிகள்"],engines:["விமான இயந்திர","சுழலி"]},
    param:{f1:["அதிர்வெண்"]},
    bb:["விம்மல்","அலைகளின் மேற்பொருந்துதல்","இசைக்கவை"]},
  kn:{law:["ವಿಸ್ಪಂದ","ತರಂಗಗಳ ಅಧ್ಯಾರೋಪಣ","ಶ್ರುತಿಕವೆ"],
    ex:{guitar:["ಗಿಟಾರ್"],forks:["ಶ್ರುತಿಕವೆ","ಎರಡು ಕವೆ","ಮೇಣ"],bells:["ದೇವಾಲಯದ ಗಂಟೆ","ಗುಡಿಯ ಗಂಟೆ","ಘಂಟೆ"],engines:["ವಿಮಾನ ಎಂಜಿನ್","ಪ್ರೊಪೆಲ್ಲರ್"]},
    param:{f1:["ಆವೃತ್ತಿ"]},
    bb:["ವಿಸ್ಪಂದ","ತರಂಗಗಳ ಅಧ್ಯಾರೋಪಣ","ಶ್ರುತಿಕವೆ"]}
}
});
})(window.TB);
