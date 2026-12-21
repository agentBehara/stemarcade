// Analog and Digital Signals: Sampling, Noise and Clean Copies — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers,
// talk points, problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. Run teach-manifest.js after editing.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='signals', tx=TB.tr(ID);
// a fixed pseudo-random wiggle for noise (no Math.random): same picture every frame for the same settings
const nz=(k,s)=>{ const x=Math.sin(k*12.9898+s*78.233)*43758.5453; return (x-Math.floor(x))*2-1; };
// the source wave of each example (value −1…1 at phase u = 0…1)
const WAVE={music:u=>0.7*Math.sin(2*Math.PI*u)+0.25*Math.sin(6*Math.PI*u),call:u=>0.8*Math.sin(2*Math.PI*u)*Math.cos(Math.PI*u*0.5),
  ecg:u=>{ const x=u%1; return x>0.42&&x<0.48?(x<0.45?(x-0.42)*30:(0.48-x)*30)-0.15:x>0.6&&x<0.75?0.25*Math.sin((x-0.6)/0.15*Math.PI)-0.15:-0.15; },
  morse:u=>((Math.floor(u*8)%3)===2?-0.9:0.9),space:u=>0.6*Math.sin(2*Math.PI*u)+0.3*Math.sin(4*Math.PI*u+1)};
TB.topic({
id:ID, subj:'phy', ord:11.9, short:"〜 → ▁▃▅▇",
hint:[],
route:[{kw:'sgb', s:12}],   // analog / digital signal words beat waves and the logic-gates topic
formula:'levels = 2ⁿ',
params:{ bits:{l:'p.bits',u:'',min:1,max:8,step:1}, sr:{l:'p.sr',u:'',min:2,max:32,step:1}, noise:{l:'p.noise',u:'%',min:0,max:80,step:1}, copies:{l:'p.copies',u:'',min:1,max:10,step:1} },
examples:[
  {id:'music',set:{bits:8,sr:16,noise:10,copies:3}},
  {id:'call',set:{bits:4,sr:8,noise:20,copies:2}},
  {id:'ecg',set:{bits:6,sr:24,noise:5,copies:1}},
  {id:'morse',set:{bits:1,sr:8,noise:30,copies:4}},
  {id:'space',set:{bits:8,sr:16,noise:45,copies:1}}
],
calc(p){ const n=clamp(Math.round(+p.bits||1),1,8), sr=clamp(Math.round(+p.sr||2),2,32), N=clamp(+p.noise||0,0,80), c=clamp(Math.round(+p.copies||1),1,10);
  const L=Math.pow(2,n), err=100/(2*(L>1?L-1:1)), an=N*Math.sqrt(c), ok=N<50, ber=ok?0:clamp((N-50)/60,0.02,0.5);
  return {n,sr,N,c,L,err,an,ok,ber,bpc:n*sr,bps:n*sr*1000}; },
vals(p,r,ex){ return [[tx('v.L'),'2^'+r.n+' = '+r.L],[tx('v.bpc'),r.n+' × '+r.sr+' = '+r.bpc],[tx('v.err'),'± '+fmt(r.err,2)+' %'],[tx('v.an'),fmt(Math.min(r.an,999))+' %'],[tx('v.dig'),r.ok?tx('w.perfect'):fmt(r.ber*100,1)+' % '+tx('w.errors')]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], two=Array(r.n).fill(2).join(' × '), S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const o={n:r.n,sr:r.sr,L:r.L,L1:r.L-1,err:fmt(r.err,2),bpc:r.bpc,N:fmt(r.N),c:r.c,an:fmt(r.an,0),ber:fmt(r.ber*100,1)};
  out.push(S('ex.'+ex.id)+' '+S(r.n>1?'meas':'meas1',o));
  out.push(S('analog'));
  out.push(S(r.n>1?'lev':'lev1',o));
  out.push(S('bits',o)+(r.sr<4?' '+S('few',o):''));
  out.push(r.ok?S(r.c>1?'ok':'ok1',o):S('bad',o));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const o={n:r.n,L:r.L,sr:r.sr,bpc:r.bpc,err:fmt(r.err,2),N:fmt(r.N),c:r.c,an:fmt(r.an,0)};
  return [tx('t1',o),tx('t2'),tx(r.ok?'t3ok':'t3bad',o),tx('t4.'+ex.id),tx('t5'),tx(r.sr<4?'t6low':'t6',o)]; },
draw(c,W,H,p,r,t,ex){
  const done=t>=999, f=WAVE[ex.id]||WAVE.music, X0=70, X1=900, ink=THEME.ink, sh=done?0:t*0.08, q=v=>{ if(r.L<2) return v; const s=2/(r.L-1); return clamp(Math.round((v+1)/s)*s-1,-1,1); };
  sky(c,W,H);
  const panel=(y,h,title,col)=>{ c.fillStyle=THEME.panel; rr(c,40,y,880,h,10); c.fill(); label(c,title,140,y+16,col||ink,13); };
  // 1. the analog original, the samples and the digital (rounded) version
  const y1=130, A=55; panel(60,140,tx('c.orig'),THEME.vel);
  c.strokeStyle=THEME.vel; c.lineWidth=3; c.beginPath(); for(let x=X0;x<=X1;x+=3){ const u=(x-X0)/(X1-X0)*2+sh, y=y1-A*f(u); x===X0?c.moveTo(x,y):c.lineTo(x,y); } c.stroke();
  const ns=r.sr*2, show=done?ns:Math.min(ns,Math.floor((t%6)/4*ns)+1);
  c.strokeStyle=THEME.gold; c.lineWidth=2.5; c.beginPath(); for(let k=0;k<show;k++){ const xa=X0+(X1-X0)*k/ns, xb=X0+(X1-X0)*(k+1)/ns, v=q(f(k/r.sr+sh)), y=y1-A*v; k?c.lineTo(xa,y):c.moveTo(xa,y); c.lineTo(xb,y); } c.stroke();
  c.fillStyle=THEME.gold; for(let k=0;k<show;k++){ c.beginPath(); c.arc(X0+(X1-X0)*k/ns,y1-A*f(k/r.sr+sh),3.5,0,7); c.fill(); }
  label(c,tx('c.samp',{n:r.n}),760,74,THEME.gold,12);
  // 2. the bits sent as pulses, with noise added on the way
  const y2=280, P=30; panel(215,120,tx('c.pulses'),ink);
  const nb=40; c.strokeStyle=THEME.good; c.lineWidth=2; c.beginPath();
  for(let k=0;k<nb;k++){ const bit=(Math.floor(Math.abs(f(k/nb*2+sh))*7+k*3))%2, xa=X0+(X1-X0)*k/nb, xb=xa+(X1-X0)/nb;
    for(let j=0;j<=4;j++){ const x=xa+(xb-xa)*j/4, y=y2+P/2-bit*P-P*r.N/100*nz(k*5+j,3+Math.floor(done?0:t*4)); (k||j)?c.lineTo(x,y):c.moveTo(x,y); } } c.stroke();
  c.strokeStyle=THEME.muted; c.setLineDash([4,5]); c.lineWidth=1; c.beginPath(); c.moveTo(X0,y2); c.lineTo(X1,y2); c.stroke(); c.setLineDash([]); label(c,tx('c.thr'),860,y2-14,THEME.muted,11);
  // 3. the copy after c copies: analog picks up noise each time, digital is read back exactly while noise < 50 %
  const y3=430; panel(350,165,tx('c.copy',{c:r.c}),ink);
  c.strokeStyle=THEME.fric; c.lineWidth=2; c.beginPath(); for(let x=X0;x<=470;x+=4){ const u=(x-X0)/(470-X0)*2+sh, y=y3-40*f(u)-40*clamp(r.an/100,0,1.5)*nz(x,7); x===X0?c.moveTo(x,y):c.lineTo(x,y); } c.stroke();
  c.strokeStyle=r.ok?THEME.good:THEME.force; c.lineWidth=2.5; c.beginPath(); const m=Math.round(ns/2); for(let k=0;k<m;k++){ const xa=500+400*k/m, xb=500+400*(k+1)/m; let v=q(f(k/r.sr+sh)); if(!r.ok&&nz(k,11)>1-2*r.ber) v=-v; const y=y3-40*v; k?c.lineTo(xa,y):c.moveTo(xa,y); c.lineTo(xb,y); } c.stroke();
  label(c,tx('c.analog'),270,502,THEME.fric,13); label(c,tx(r.ok?'c.digok':'c.digbad'),700,502,r.ok?THEME.good:THEME.force,13);
  readout(c,['2^'+r.n+' = '+r.L+' '+tx('c.lev'),r.n+' × '+r.sr+' = '+r.bpc+' '+tx('c.bitsw')],14,8);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{n:r.n,sr:r.sr}),steps:['2^'+r.n+' = '+r.L,`${r.n} × ${r.sr} = ${r.bpc}`,`${r.bpc} × 1000 = ${fmt(r.bps)}`],ans:tx('a1',{L:r.L,b:r.bpc,s:fmt(r.bps)})};
  const n2=pick([2,3,5,10]);
  const q2={q:tx('q2',{n:n2}),steps:[tx('c.lev')+' = 2ⁿ',`2^${n2} = ${Math.pow(2,n2)}`],ans:String(Math.pow(2,n2))};
  const t3=pick([60,120,180,240]), B3=44100*16*2*t3/8;
  const q3={q:tx('q3',{t:t3}),steps:[`44100 × 16 × 2 × ${t3} = ${fmt(B3*8)} `+tx('u.bits'),`÷ 8 = ${fmt(B3)} `+tx('u.bytes')],ans:'≈ '+fmt(B3/1e6,1)+' MB'};
  const n4=pick([0.5,1,2,3,4]), ok4=n4<2.5;
  const q4={q:tx('q4',{n:n4}),steps:[tx('s4a'),`${n4} V ${ok4?'<':'>'} 2.5 V`],ans:tx(ok4?'a4y':'a4n')};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){
  const m=q.match(/(\d+)\s*[- ]?(bits?|बिट|బిట్|பிட்|ಬಿಟ್)/); if(m){ setP('bits',+m[1]); nums.filter(n=>n.v===+m[1]).forEach(n=>n.kind='used'); }
  const s=q.match(/(\d+)\s*(samples?|muestras|नमूने|నమూనా|மாதிரி|ಮಾದರಿ)/); if(s){ setP('sr',+s[1]); nums.filter(n=>n.v===+s[1]).forEach(n=>n.kind='used'); }
  const nn=q.match(/(\d+)\s*%/); if(nn){ setP('noise',+nn[1]); nums.filter(n=>n.v===+nn[1]).forEach(n=>n.kind='used'); }
  const cp=q.match(/(\d+)\s*(copies|copias|प्रतियाँ|प्रति|నకళ్ళు|நகல்|ಪ್ರತಿ)/); if(cp){ setP('copies',+cp[1]); nums.filter(n=>n.v===+cp[1]).forEach(n=>n.kind='used'); }
},
tests:[
  ["en","analog vs digital signal: a music recording with 8 bits and 16 samples, 10 % noise","music",{"bits":8,"sr":16,"noise":10}],
  ["en","phone call as a digital signal, 4 bits, 8 samples per wave","call",{"bits":4,"sr":8}],
  ["en","hospital heart monitor ECG: analog signal sampled with 6 bits","ecg",{"bits":6}],
  ["en","morse code with a torch: 1 bit digital signal, 30 % noise","morse",{"bits":1,"noise":30}],
  ["en","space probe sends pictures as a digital signal through 45 % noise","space",{"noise":45}],
  ["es","señal analógica y digital: una grabación de música con 8 bits y 16 muestras","music",{"bits":8,"sr":16}],
  ["hi","एनालॉग और डिजिटल संकेत: 4 बिट में फ़ोन कॉल","call",{"bits":4}],
  ["te","అనలాగ్, డిజిటల్ సంకేతం: మోర్స్ కోడ్ టార్చితో, 1 బిట్","morse",{"bits":1}],
  ["ta","அனலாக், டிஜிட்டல் சமிக்ஞை: மருத்துவமனை இதயக் கண்காணிப்பு, 6 பிட்","ecg",{"bits":6}],
  ["kn","ಅನಲಾಗ್ ಮತ್ತು ಡಿಜಿಟಲ್ ಸಂಕೇತ: ಬಾಹ್ಯಾಕಾಶ ನೌಕೆ ಚಿತ್ರ ಕಳಿಸುತ್ತದೆ, 45 % ಶಬ್ದ ಗದ್ದಲ","space",{"noise":45}]
],
i18n:{
 en:{
  "sw.ex.music":"A song is being recorded and copied.","sw.ex.call":"Your voice travels in a phone call.","sw.ex.ecg":"A hospital monitor records the heartbeat signal.","sw.ex.morse":"A message is flashed with a torch in Morse code.","sw.ex.space":"A space probe sends a picture back to Earth.","sw.meas":"The smooth wave is measured {sr} times per wave (<b>samples</b>), and each sample is stored with {n} bits (a <b>bit</b> is one 0 or 1).","sw.meas1":"The smooth wave is measured {sr} times per wave (<b>samples</b>), and each sample is stored with {n} bit (a <b>bit</b> is one 0 or 1).","sw.analog":"An <b>analog</b> signal changes smoothly. A <b>digital</b> signal turns it into numbers sent as 0s and 1s, which can be read back exactly.","sw.lev":"{n} bits give 2 × 2 … ({n} times) = <b>{L} levels</b> (steps) to choose from. Each sample is rounded to the nearest step, so it can be off by up to 100 ÷ (2 × {L1}) = <b>{err} %</b> of the full height.","sw.lev1":"{n} bit gives <b>{L} levels</b> (steps) to choose from. Each sample is rounded to the nearest step, so it can be off by up to 100 ÷ (2 × {L1}) = <b>{err} %</b> of the full height. With only 2 levels it is just on/off, like Morse code.","sw.bits":"One wave needs {n} × {sr} = <b>{bpc} bits</b>. More bits and samples give a closer copy but need more space.","sw.few":"{sr} samples per wave is too few to follow the shape well.","sw.ok":"With {N} % noise (unwanted crackle) and {c} copies, the analog copy is about {an} % noisy, but the 0s and 1s stay clearly above or below the middle line: the digital copy is <b>perfect</b>.","sw.ok1":"With {N} % noise (unwanted crackle) and {c} copy, the analog copy is about {an} % noisy, but the 0s and 1s stay clearly above or below the middle line: the digital copy is <b>perfect</b>.","sw.bad":"With {N} % noise (unwanted crackle) some pulses cross the middle line, so about {ber} % of the bits are read wrong. Real systems add check bits to fix this.","sw.try":"Try it: raise the noise slider past 50 % and watch the digital copy start to show errors.",
  "name":"Analog and Digital Signals",
  "u.bits":"bits","u.bytes":"bytes",
  "fsub":"n = bits per sample · levels = 2ⁿ · more samples per wave and more bits give a closer copy of the original",
  "idea":"An analog signal changes smoothly, like a sound wave. A digital signal sends the same information as numbers in 0s and 1s: the wave is sampled many times and each sample is rounded to one of 2ⁿ levels. Pulses of 0 and 1 can be read back exactly even through noise, so digital copies stay clean.",
  "p.bits":"bits per sample n","p.sr":"samples per wave","p.noise":"noise picked up","p.copies":"number of copies",
  "ex.music":"🎵 Recording a song","ex.call":"📞 A phone call","ex.ecg":"🏥 Hospital heart monitor","ex.morse":"🔦 Morse code with a torch","ex.space":"🛰️ Pictures from a space probe",
  "v.L":"levels 2ⁿ","v.bpc":"bits for one wave","v.err":"largest rounding error","v.an":"noise in the analog copy","v.dig":"digital copy",
  "w.perfect":"perfect","w.errors":"bits wrong",
  "t1":"{n} bits per sample give {L} levels; {sr} samples per wave need {bpc} bits. Rounding to the nearest level makes an error of at most ± {err} % of the full height.",
  "t2":"Analog: the signal can take any value and changes smoothly (a needle on a record, a voltage that follows the voice). Digital: the signal is a list of numbers sent as 0s and 1s.",
  "t3ok":"With {N} % noise and {c} copies, the analog copy collects noise every time (about {an} % now). The digital pulses are still clearly above or below the middle line, so they are read back exactly: the copy is perfect.",
  "t3bad":"With {N} % noise the pulses sometimes cross the middle line, so some 0s and 1s are read wrong. Real systems add check bits to find and fix such errors, or send the data again.",
  "t4.music":"Music is stored as about 44 100 samples a second with 16 bits each, so a song file keeps its quality after any number of copies.",
  "t4.call":"A phone turns your voice into numbers, sends them as radio pulses and turns them back into sound at the other end.",
  "t4.ecg":"A heart monitor samples the heart's electrical signal; digital records can be stored, zoomed and sent to a doctor far away.",
  "t4.morse":"Morse code by torch or telegraph was an early digital signal: only two states, light on or off.",
  "t4.space":"Space probes send pictures across billions of kilometres as weak digital signals; error-correcting codes let scientists rebuild them exactly.",
  "t5":"Why digital wins: it can be stored, copied, compressed and checked for errors without losing quality. That is why phones, computers, USB drives, CDs and the internet are digital.",
  "t6":"Sampling must be fast enough: at least 2 samples per wave, and more for a faithful copy. Here {sr} samples per wave are taken.",
  "t6low":"Only {sr} samples per wave: too few to follow the shape. At least 2 are needed, and many more for a faithful copy.",
  "q1":"On the board: each sample has {n} bits and there are {sr} samples per wave. How many levels are possible? How many bits for one wave, and per second for 1000 waves a second?","a1":"{L} levels; {b} bits per wave; {s} bits per second",
  "q2":"How many different levels can a {n}-bit sample show?",
  "q3":"A song is recorded at 44 100 samples per second, 16 bits per sample, 2 channels (stereo), for {t} s. About how big is the file? (8 bits = 1 byte)",
  "q4":"A digital signal uses 0 V for 0 and 5 V for 1. On the way, noise changes it by up to {n} V. Can the receiver still tell every 0 from 1?","s4a":"The receiver uses the middle, 2.5 V: below = 0, above = 1","a4y":"Yes: the noise never crosses 2.5 V","a4n":"No: some bits can cross 2.5 V and be read wrong",
  "c.orig":"original (analog) and samples","c.samp":"{n}-bit samples","c.pulses":"sent as 0 / 1 pulses + noise","c.thr":"middle","c.copy":"after {c} copies","c.analog":"analog copy: noisy","c.digok":"digital copy: exact","c.digbad":"digital copy: some errors","c.lev":"levels","c.bitsw":"bits per wave"
 },
 es:{
  "sw.ex.music":"Se está grabando y copiando una canción.","sw.ex.call":"Tu voz viaja en una llamada telefónica.","sw.ex.ecg":"Un monitor del hospital registra la señal del latido del corazón.","sw.ex.morse":"Se envía un mensaje con destellos de linterna en código morse.","sw.ex.space":"Una sonda espacial envía una foto de vuelta a la Tierra.","sw.meas":"La onda suave se mide {sr} veces por onda (<b>muestras</b>), y cada muestra se guarda con {n} bits (un <b>bit</b> es un 0 o un 1).","sw.meas1":"La onda suave se mide {sr} veces por onda (<b>muestras</b>), y cada muestra se guarda con {n} bit (un <b>bit</b> es un 0 o un 1).","sw.analog":"Una señal <b>analógica</b> cambia de forma suave. Una señal <b>digital</b> la convierte en números enviados como 0 y 1, que se pueden leer otra vez exactamente.","sw.lev":"{n} bits dan 2 × 2 … ({n} veces) = <b>{L} niveles</b> (escalones) para elegir. Cada muestra se redondea al escalón más cercano, así que puede fallar hasta 100 ÷ (2 × {L1}) = <b>{err} %</b> de la altura total.","sw.lev1":"{n} bit da <b>{L} niveles</b> (escalones) para elegir. Cada muestra se redondea al escalón más cercano, así que puede fallar hasta 100 ÷ (2 × {L1}) = <b>{err} %</b> de la altura total. Con solo 2 niveles es solo encendido/apagado, como el código morse.","sw.bits":"Una onda necesita {n} × {sr} = <b>{bpc} bits</b>. Más bits y más muestras dan una copia más fiel, pero ocupan más espacio.","sw.few":"{sr} muestras por onda son muy pocas para seguir bien la forma.","sw.ok":"Con {N} % de ruido (chasquidos no deseados) y {c} copias, la copia analógica tiene un {an} % de ruido, pero los 0 y 1 quedan claramente por encima o por debajo de la línea del medio: la copia digital es <b>perfecta</b>.","sw.ok1":"Con {N} % de ruido (chasquidos no deseados) y {c} copia, la copia analógica tiene un {an} % de ruido, pero los 0 y 1 quedan claramente por encima o por debajo de la línea del medio: la copia digital es <b>perfecta</b>.","sw.bad":"Con {N} % de ruido (chasquidos no deseados) algunos pulsos cruzan la línea del medio, así que cerca del {ber} % de los bits se leen mal. Los sistemas reales añaden bits de control para corregirlo.","sw.try":"Pruébalo: sube el control de ruido por encima del 50 % y mira cómo la copia digital empieza a tener errores.",
  "name":"Señales analógicas y digitales",
  "u.bits":"bits en total","u.bytes":"bytes",
  "fsub":"n = bits por muestra · niveles = 2ⁿ · más muestras por onda y más bits dan una copia más fiel del original",
  "idea":"Una señal analógica cambia de forma continua, como una onda de sonido. Una señal digital envía la misma información como números en ceros y unos: la onda se muestrea muchas veces y cada muestra se redondea a uno de 2ⁿ niveles. Los pulsos de 0 y 1 se leen exactos aunque haya ruido, así que las copias digitales quedan limpias.",
  "p.bits":"bits por muestra n","p.sr":"muestras por onda","p.noise":"ruido recogido","p.copies":"número de copias",
  "ex.music":"🎵 Grabar una canción","ex.call":"📞 Una llamada telefónica","ex.ecg":"🏥 Monitor cardíaco del hospital","ex.morse":"🔦 Código morse con una linterna","ex.space":"🛰️ Fotos de una sonda espacial",
  "v.L":"niveles 2ⁿ","v.bpc":"bits para una onda","v.err":"mayor error de redondeo","v.an":"ruido en la copia analógica","v.dig":"copia digital",
  "w.perfect":"perfecta","w.errors":"bits erróneos",
  "t1":"{n} bits por muestra dan {L} niveles; {sr} muestras por onda necesitan {bpc} bits. Redondear al nivel más cercano da un error de como mucho ± {err} % de la altura total.",
  "t2":"Analógica: la señal puede tomar cualquier valor y cambia suavemente (la aguja en un disco, un voltaje que sigue la voz). Digital: la señal es una lista de números enviados como ceros y unos.",
  "t3ok":"Con {N} % de ruido y {c} copias, la copia analógica acumula ruido cada vez (ahora unos {an} %). Los pulsos digitales siguen claramente por encima o por debajo de la línea media, así que se leen exactos: la copia es perfecta.",
  "t3bad":"Con {N} % de ruido los pulsos a veces cruzan la línea media, así que algunos ceros y unos se leen mal. Los sistemas reales añaden bits de control para encontrar y corregir esos errores, o reenvían los datos.",
  "t4.music":"La música se guarda con unas 44 100 muestras por segundo de 16 bits cada una, así que un archivo conserva su calidad tras cualquier número de copias.",
  "t4.call":"Un teléfono convierte tu voz en números, los envía como pulsos de radio y los vuelve a convertir en sonido al otro lado.",
  "t4.ecg":"Un monitor cardíaco muestrea la señal eléctrica del corazón; los registros digitales se pueden guardar, ampliar y enviar a un médico lejano.",
  "t4.morse":"El código morse con linterna o telégrafo fue una de las primeras señales digitales: solo dos estados, luz encendida o apagada.",
  "t4.space":"Las sondas espaciales envían fotos a miles de millones de kilómetros como señales digitales débiles; los códigos correctores de errores permiten reconstruirlas exactas.",
  "t5":"Por qué gana lo digital: se puede guardar, copiar, comprimir y revisar en busca de errores sin perder calidad. Por eso los teléfonos, los ordenadores, las memorias USB, los CD e internet son digitales.",
  "t6":"El muestreo debe ser lo bastante rápido: al menos 2 muestras por onda, y más para una copia fiel. Aquí se toman {sr} muestras por onda.",
  "t6low":"Solo {sr} muestras por onda: muy pocas para seguir la forma. Hacen falta al menos 2, y muchas más para una copia fiel.",
  "q1":"En la pizarra: cada muestra tiene {n} bits y hay {sr} muestras por onda. ¿Cuántos niveles hay? ¿Cuántos bits por onda, y por segundo con 1000 ondas por segundo?","a1":"{L} niveles; {b} bits por onda; {s} bits por segundo",
  "q2":"¿Cuántos niveles distintos puede mostrar una muestra de {n} bits?",
  "q3":"Una canción se graba a 44 100 muestras por segundo, 16 bits por muestra, 2 canales (estéreo), durante {t} s. ¿Qué tamaño aproximado tiene el archivo? (8 bits = 1 byte)",
  "q4":"Una señal digital usa 0 V para el 0 y 5 V para el 1. En el camino, el ruido la cambia hasta {n} V. ¿Puede el receptor distinguir todos los ceros de los unos?","s4a":"El receptor usa la mitad, 2.5 V: por debajo = 0, por encima = 1","a4y":"Sí: el ruido nunca cruza 2.5 V","a4n":"No: algunos bits pueden cruzar 2.5 V y leerse mal",
  "c.orig":"original (analógica) y muestras","c.samp":"muestras de {n} bits","c.pulses":"enviada como pulsos 0 / 1 + ruido","c.thr":"mitad","c.copy":"tras {c} copias","c.analog":"copia analógica: con ruido","c.digok":"copia digital: exacta","c.digbad":"copia digital: con errores","c.lev":"niveles","c.bitsw":"bits por onda"
 },
 hi:{
  "sw.ex.music":"एक गाना रिकॉर्ड और कॉपी किया जा रहा है।","sw.ex.call":"फ़ोन कॉल में आपकी आवाज़ यात्रा करती है।","sw.ex.ecg":"अस्पताल का मॉनिटर दिल की धड़कन का संकेत दर्ज करता है।","sw.ex.morse":"टॉर्च की चमक से मोर्स कोड में एक संदेश भेजा जाता है।","sw.ex.space":"एक अंतरिक्ष यान पृथ्वी पर एक चित्र भेजता है।","sw.meas":"चिकनी तरंग को हर तरंग में {sr} बार मापा जाता है (<b>नमूने</b>), और हर नमूना {n} बिट में रखा जाता है (एक <b>बिट</b> मतलब एक 0 या 1)।","sw.meas1":"चिकनी तरंग को हर तरंग में {sr} बार मापा जाता है (<b>नमूने</b>), और हर नमूना {n} बिट में रखा जाता है (एक <b>बिट</b> मतलब एक 0 या 1)।","sw.analog":"<b>एनालॉग</b> संकेत धीरे-धीरे लगातार बदलता है। <b>डिजिटल</b> संकेत उसे 0 और 1 के रूप में भेजी गई संख्याओं में बदल देता है, जिन्हें ठीक-ठीक वापस पढ़ा जा सकता है।","sw.lev":"{n} बिट से 2 × 2 … ({n} बार) = <b>{L} स्तर</b> (सीढ़ियाँ) मिलते हैं। हर नमूना सबसे पास की सीढ़ी तक गोल किया जाता है, इसलिए वह पूरी ऊँचाई के 100 ÷ (2 × {L1}) = <b>{err} %</b> तक गलत हो सकता है।","sw.lev1":"{n} बिट से <b>{L} स्तर</b> (सीढ़ियाँ) मिलते हैं। हर नमूना सबसे पास की सीढ़ी तक गोल किया जाता है, इसलिए वह पूरी ऊँचाई के 100 ÷ (2 × {L1}) = <b>{err} %</b> तक गलत हो सकता है। सिर्फ़ 2 स्तरों में यह बस चालू/बंद है, मोर्स कोड जैसा।","sw.bits":"एक तरंग को {n} × {sr} = <b>{bpc} बिट</b> चाहिए। ज़्यादा बिट और नमूने ज़्यादा सही प्रति देते हैं पर ज़्यादा जगह लेते हैं।","sw.few":"हर तरंग में {sr} नमूने आकार को ठीक से पकड़ने के लिए बहुत कम हैं।","sw.ok":"{N} % शोर (अनचाही खरखराहट) और {c} प्रतियों के साथ एनालॉग प्रति में लगभग {an} % शोर है, पर 0 और 1 बीच की रेखा से साफ़ ऊपर या नीचे रहते हैं: डिजिटल प्रति <b>एकदम सही</b> है।","sw.ok1":"{N} % शोर (अनचाही खरखराहट) और {c} प्रति के साथ एनालॉग प्रति में लगभग {an} % शोर है, पर 0 और 1 बीच की रेखा से साफ़ ऊपर या नीचे रहते हैं: डिजिटल प्रति <b>एकदम सही</b> है।","sw.bad":"{N} % शोर (अनचाही खरखराहट) के साथ कुछ स्पंद बीच की रेखा पार कर जाते हैं, इसलिए लगभग {ber} % बिट गलत पढ़े जाते हैं। असली प्रणालियाँ इसे ठीक करने के लिए जाँच बिट जोड़ती हैं।","sw.try":"करके देखिए: शोर का स्लाइडर 50 % से ऊपर ले जाइए और डिजिटल प्रति में गलतियाँ आती देखिए।",
  "name":"एनालॉग और डिजिटल संकेत",
  "u.bits":"बिट","u.bytes":"बाइट",
  "fsub":"n = हर नमूने के बिट · स्तर = 2ⁿ · हर तरंग में अधिक नमूने और अधिक बिट से मूल की अधिक सही प्रति मिलती है",
  "idea":"एनालॉग संकेत ध्वनि तरंग की तरह लगातार बदलता है। डिजिटल संकेत वही जानकारी 0 और 1 की संख्याओं में भेजता है: तरंग के कई नमूने लिए जाते हैं और हर नमूने को 2ⁿ स्तरों में से निकटतम पर गोल किया जाता है। 0 और 1 के स्पंद शोर में भी ठीक पढ़े जाते हैं, इसलिए डिजिटल प्रतियाँ साफ़ रहती हैं।",
  "p.bits":"हर नमूने के बिट n","p.sr":"हर तरंग के नमूने","p.noise":"रास्ते का शोर","p.copies":"प्रतियों की संख्या",
  "ex.music":"🎵 गाना रिकॉर्ड करना","ex.call":"📞 फ़ोन कॉल","ex.ecg":"🏥 अस्पताल का हृदय मॉनिटर","ex.morse":"🔦 टॉर्च से मोर्स कोड","ex.space":"🛰️ अंतरिक्ष यान से चित्र",
  "v.L":"स्तर 2ⁿ","v.bpc":"एक तरंग के बिट","v.err":"सबसे बड़ी गोलाई त्रुटि","v.an":"एनालॉग प्रति में शोर","v.dig":"डिजिटल प्रति",
  "w.perfect":"बिल्कुल सही","w.errors":"बिट गलत",
  "t1":"हर नमूने में {n} बिट से {L} स्तर मिलते हैं; हर तरंग के {sr} नमूनों के लिए {bpc} बिट चाहिए। निकटतम स्तर पर गोल करने से पूरी ऊँचाई की अधिकतम ± {err} % त्रुटि होती है।",
  "t2":"एनालॉग: संकेत कोई भी मान ले सकता है और धीरे-धीरे बदलता है (रिकॉर्ड पर सुई, आवाज़ के साथ बदलती वोल्टता)। डिजिटल: संकेत संख्याओं की सूची है जो 0 और 1 में भेजी जाती है।",
  "t3ok":"{N} % शोर और {c} प्रतियों के साथ, एनालॉग प्रति हर बार शोर जमा करती है (अब लगभग {an} %)। डिजिटल स्पंद अब भी बीच की रेखा से साफ़ ऊपर या नीचे हैं, इसलिए ठीक पढ़े जाते हैं: प्रति बिल्कुल सही है।",
  "t3bad":"{N} % शोर में स्पंद कभी-कभी बीच की रेखा पार कर जाते हैं, इसलिए कुछ 0 और 1 गलत पढ़े जाते हैं। असली प्रणालियाँ ऐसी गलतियाँ पकड़ने और सुधारने के लिए जाँच-बिट जोड़ती हैं, या डेटा दोबारा भेजती हैं।",
  "t4.music":"संगीत हर सेकंड लगभग 44 100 नमूनों के रूप में, हर नमूना 16 बिट का, सहेजा जाता है, इसलिए गाने की फ़ाइल कितनी भी प्रतियों के बाद भी अपनी गुणवत्ता रखती है।",
  "t4.call":"फ़ोन आपकी आवाज़ को संख्याओं में बदलकर रेडियो स्पंदों के रूप में भेजता है और दूसरी ओर उन्हें फिर से ध्वनि में बदलता है।",
  "t4.ecg":"हृदय मॉनिटर दिल के विद्युत संकेत के नमूने लेता है; डिजिटल रिकॉर्ड सहेजे, बड़े किए और दूर बैठे डॉक्टर को भेजे जा सकते हैं।",
  "t4.morse":"टॉर्च या तार से मोर्स कोड शुरुआती डिजिटल संकेत था: केवल दो अवस्थाएँ, प्रकाश जला या बुझा।",
  "t4.space":"अंतरिक्ष यान अरबों किलोमीटर दूर से चित्रों को कमज़ोर डिजिटल संकेतों के रूप में भेजते हैं; त्रुटि-सुधार कोड से वैज्ञानिक उन्हें ठीक-ठीक फिर बना लेते हैं।",
  "t5":"डिजिटल क्यों बेहतर है: उसे गुणवत्ता खोए बिना सहेजा, प्रति बनाई, संपीडित और त्रुटियों के लिए जाँचा जा सकता है। इसीलिए फ़ोन, कंप्यूटर, यूएसबी ड्राइव, सीडी और इंटरनेट डिजिटल हैं।",
  "t6":"नमूने पर्याप्त तेज़ी से लेने चाहिए: हर तरंग के कम से कम 2 नमूने, और सही प्रति के लिए और अधिक। यहाँ हर तरंग के {sr} नमूने लिए गए हैं।",
  "t6low":"हर तरंग के केवल {sr} नमूने: आकार पकड़ने के लिए बहुत कम। कम से कम 2 चाहिए, और सही प्रति के लिए कहीं अधिक।",
  "q1":"बोर्ड पर: हर नमूने में {n} बिट हैं और हर तरंग के {sr} नमूने हैं। कितने स्तर संभव हैं? एक तरंग के लिए कितने बिट, और 1000 तरंग प्रति सेकंड पर हर सेकंड कितने बिट?","a1":"{L} स्तर; हर तरंग {b} बिट; हर सेकंड {s} बिट",
  "q2":"{n} बिट का नमूना कितने अलग-अलग स्तर दिखा सकता है?",
  "q3":"एक गाना 44 100 नमूने प्रति सेकंड, हर नमूना 16 बिट, 2 चैनल (स्टीरियो) में {t} s तक रिकॉर्ड किया गया। फ़ाइल लगभग कितनी बड़ी है? (8 बिट = 1 बाइट)",
  "q4":"एक डिजिटल संकेत 0 के लिए 0 V और 1 के लिए 5 V उपयोग करता है। रास्ते में शोर उसे {n} V तक बदल देता है। क्या ग्राही हर 0 और 1 को पहचान सकता है?","s4a":"ग्राही बीच का मान 2.5 V लेता है: नीचे = 0, ऊपर = 1","a4y":"हाँ: शोर कभी 2.5 V पार नहीं करता","a4n":"नहीं: कुछ बिट 2.5 V पार करके गलत पढ़े जा सकते हैं",
  "c.orig":"मूल (एनालॉग) और नमूने","c.samp":"{n} बिट के नमूने","c.pulses":"0 / 1 स्पंदों में भेजा + शोर","c.thr":"बीच","c.copy":"{c} प्रतियों के बाद","c.analog":"एनालॉग प्रति: शोर भरी","c.digok":"डिजिटल प्रति: एकदम सही","c.digbad":"डिजिटल प्रति: कुछ त्रुटियाँ","c.lev":"स्तर","c.bitsw":"बिट हर तरंग"
 },
 te:{
  "sw.ex.music":"ఒక పాటను రికార్డు చేసి నకలు చేస్తున్నారు.","sw.ex.call":"ఫోన్ కాల్‌లో మీ గొంతు ప్రయాణిస్తుంది.","sw.ex.ecg":"ఆసుపత్రి మానిటర్ గుండె చప్పుడు సంకేతాన్ని నమోదు చేస్తుంది.","sw.ex.morse":"టార్చి వెలుగులతో మోర్స్ కోడ్‌లో ఒక సందేశం పంపుతారు.","sw.ex.space":"ఒక అంతరిక్ష నౌక భూమికి ఒక చిత్రాన్ని పంపుతుంది.","sw.meas":"నునుపైన తరంగాన్ని ప్రతి తరంగానికి {sr} సార్లు కొలుస్తారు (<b>నమూనాలు</b>), ప్రతి నమూనాను {n} బిట్లతో దాచుతారు (ఒక <b>బిట్</b> అంటే ఒక 0 లేదా 1).","sw.meas1":"నునుపైన తరంగాన్ని ప్రతి తరంగానికి {sr} సార్లు కొలుస్తారు (<b>నమూనాలు</b>), ప్రతి నమూనాను {n} బిట్‌తో దాచుతారు (ఒక <b>బిట్</b> అంటే ఒక 0 లేదా 1).","sw.analog":"<b>అనలాగ్</b> సంకేతం నునుపుగా మారుతుంది. <b>డిజిటల్</b> సంకేతం దాన్ని 0, 1 లుగా పంపే సంఖ్యలుగా మారుస్తుంది, వాటిని తిరిగి సరిగ్గా చదవొచ్చు.","sw.lev":"{n} బిట్లు 2 × 2 … ({n} సార్లు) = <b>{L} స్థాయిలు</b> (మెట్లు) ఇస్తాయి. ప్రతి నమూనాను దగ్గరి మెట్టుకు సరిచేస్తారు, కాబట్టి అది పూర్తి ఎత్తులో 100 ÷ (2 × {L1}) = <b>{err} %</b> వరకు తప్పు కావచ్చు.","sw.lev1":"{n} బిట్ <b>{L} స్థాయిలు</b> (మెట్లు) ఇస్తుంది. ప్రతి నమూనాను దగ్గరి మెట్టుకు సరిచేస్తారు, కాబట్టి అది పూర్తి ఎత్తులో 100 ÷ (2 × {L1}) = <b>{err} %</b> వరకు తప్పు కావచ్చు. కేవలం 2 స్థాయిలతో ఇది ఆన్/ఆఫ్ మాత్రమే, మోర్స్ కోడ్ లాగా.","sw.bits":"ఒక తరంగానికి {n} × {sr} = <b>{bpc} బిట్లు</b> కావాలి. ఎక్కువ బిట్లు, నమూనాలు దగ్గరి నకలు ఇస్తాయి కానీ ఎక్కువ స్థలం కావాలి.","sw.few":"ప్రతి తరంగానికి {sr} నమూనాలు ఆకారాన్ని సరిగ్గా అనుసరించడానికి చాలా తక్కువ.","sw.ok":"{N} % గదరగోళం (వద్దనుకున్న చిటపటలు), {c} నకళ్ళతో అనలాగ్ నకలులో సుమారు {an} % గదరగోళం ఉంది, కానీ 0, 1 లు మధ్య గీతకు స్పష్టంగా పైన లేదా కింద ఉంటాయి: డిజిటల్ నకలు <b>సరిగ్గా</b> ఉంటుంది.","sw.ok1":"{N} % గదరగోళం (వద్దనుకున్న చిటపటలు), {c} నకలుతో అనలాగ్ నకలులో సుమారు {an} % గదరగోళం ఉంది, కానీ 0, 1 లు మధ్య గీతకు స్పష్టంగా పైన లేదా కింద ఉంటాయి: డిజిటల్ నకలు <b>సరిగ్గా</b> ఉంటుంది.","sw.bad":"{N} % గదరగోళం (వద్దనుకున్న చిటపటలు) వల్ల కొన్ని స్పందనలు మధ్య గీతను దాటుతాయి, కాబట్టి సుమారు {ber} % బిట్లు తప్పుగా చదవబడతాయి. నిజమైన వ్యవస్థలు దీన్ని సరిచేయడానికి తనిఖీ బిట్లను కలుపుతాయి.","sw.try":"ప్రయత్నించండి: గదరగోళం స్లైడర్‌ను 50 % దాటించి డిజిటల్ నకలులో తప్పులు రావడం చూడండి.",
  "name":"అనలాగ్, డిజిటల్ సంకేతాలు",
  "u.bits":"బిట్లు","u.bytes":"బైట్లు",
  "fsub":"n = ప్రతి నమూనాకు బిట్లు · స్థాయిలు = 2ⁿ · ప్రతి తరంగంలో ఎక్కువ నమూనాలు, ఎక్కువ బిట్లు అసలుకు దగ్గరి నకలు ఇస్తాయి",
  "idea":"అనలాగ్ సంకేతం ధ్వని తరంగంలా నిరంతరంగా మారుతుంది. డిజిటల్ సంకేతం అదే సమాచారాన్ని 0, 1 ల సంఖ్యలుగా పంపుతుంది: తరంగం నుండి చాలా నమూనాలు తీసి, ప్రతి నమూనాను 2ⁿ స్థాయిల్లో దగ్గరిదానికి సరిచేస్తారు. 0, 1 స్పందనలు శబ్ద గదరగోళంలోనూ సరిగ్గా చదవబడతాయి, కాబట్టి డిజిటల్ నకళ్ళు శుభ్రంగా ఉంటాయి.",
  "p.bits":"ప్రతి నమూనాకు బిట్లు n","p.sr":"ప్రతి తరంగానికి నమూనాలు","p.noise":"దారిలో గదరగోళం","p.copies":"నకళ్ళ సంఖ్య",
  "ex.music":"🎵 పాటను రికార్డు చేయడం","ex.call":"📞 ఫోన్ కాల్","ex.ecg":"🏥 ఆసుపత్రి గుండె మానిటర్","ex.morse":"🔦 టార్చితో మోర్స్ కోడ్","ex.space":"🛰️ అంతరిక్ష నౌక నుండి చిత్రాలు",
  "v.L":"స్థాయిలు 2ⁿ","v.bpc":"ఒక తరంగానికి బిట్లు","v.err":"అతి పెద్ద సరిచేత దోషం","v.an":"అనలాగ్ నకలులో గదరగోళం","v.dig":"డిజిటల్ నకలు",
  "w.perfect":"సంపూర్ణం","w.errors":"బిట్లు తప్పు",
  "t1":"ప్రతి నమూనాకు {n} బిట్లు {L} స్థాయిలు ఇస్తాయి; ప్రతి తరంగానికి {sr} నమూనాలకు {bpc} బిట్లు కావాలి. దగ్గరి స్థాయికి సరిచేస్తే పూర్తి ఎత్తులో గరిష్ఠంగా ± {err} % దోషం వస్తుంది.",
  "t2":"అనలాగ్: సంకేతం ఏ విలువైనా తీసుకుని నెమ్మదిగా మారుతుంది (రికార్డుపై సూది, గొంతుతో మారే వోల్టేజి). డిజిటల్: సంకేతం 0, 1 లుగా పంపే సంఖ్యల జాబితా.",
  "t3ok":"{N} % గదరగోళం, {c} నకళ్ళతో అనలాగ్ నకలు ప్రతిసారీ గదరగోళాన్ని పోగుచేసుకుంటుంది (ఇప్పుడు సుమారు {an} %). డిజిటల్ స్పందనలు ఇంకా మధ్య రేఖకు స్పష్టంగా పైన లేదా కింద ఉన్నాయి, కాబట్టి సరిగ్గా చదవబడతాయి: నకలు సంపూర్ణం.",
  "t3bad":"{N} % గదరగోళంలో స్పందనలు కొన్నిసార్లు మధ్య రేఖను దాటుతాయి, కాబట్టి కొన్ని 0, 1 లు తప్పుగా చదవబడతాయి. నిజమైన వ్యవస్థలు అలాంటి తప్పులను పట్టి సరిచేయడానికి తనిఖీ బిట్లు చేరుస్తాయి, లేదా డేటాను మళ్ళీ పంపుతాయి.",
  "t4.music":"సంగీతాన్ని సెకనుకు సుమారు 44 100 నమూనాలుగా, ఒక్కొక్కటి 16 బిట్లతో దాచుతారు, కాబట్టి పాట ఫైలు ఎన్ని నకళ్ళ తర్వాతైనా నాణ్యత కోల్పోదు.",
  "t4.call":"ఫోన్ మీ గొంతును సంఖ్యలుగా మార్చి రేడియో స్పందనలుగా పంపుతుంది, అవతలి వైపు మళ్ళీ ధ్వనిగా మారుస్తుంది.",
  "t4.ecg":"గుండె మానిటర్ గుండె విద్యుత్ సంకేతం నమూనాలు తీస్తుంది; డిజిటల్ రికార్డులను దాచవచ్చు, పెద్దగా చూడవచ్చు, దూరంలోని వైద్యుడికి పంపవచ్చు.",
  "t4.morse":"టార్చి లేదా టెలిగ్రాఫ్‌తో మోర్స్ కోడ్ తొలి డిజిటల్ సంకేతం: కేవలం రెండు స్థితులు, వెలుగు ఉంది లేదా లేదు.",
  "t4.space":"అంతరిక్ష నౌకలు వందల కోట్ల కిలోమీటర్ల దూరం నుండి చిత్రాలను బలహీన డిజిటల్ సంకేతాలుగా పంపుతాయి; దోష సవరణ కోడ్‌లతో శాస్త్రవేత్తలు వాటిని సరిగ్గా తిరిగి నిర్మిస్తారు.",
  "t5":"డిజిటల్ ఎందుకు మేలు: నాణ్యత కోల్పోకుండా దాన్ని దాచవచ్చు, నకలు తీయవచ్చు, కుదించవచ్చు, తప్పుల కోసం తనిఖీ చేయవచ్చు. అందుకే ఫోన్లు, కంప్యూటర్లు, యూఎస్‌బీ డ్రైవ్‌లు, సీడీలు, ఇంటర్నెట్ డిజిటల్.",
  "t6":"నమూనాలు తగినంత వేగంగా తీయాలి: ప్రతి తరంగానికి కనీసం 2, సరైన నకలుకు ఇంకా ఎక్కువ. ఇక్కడ ప్రతి తరంగానికి {sr} నమూనాలు తీశారు.",
  "t6low":"ప్రతి తరంగానికి కేవలం {sr} నమూనాలు: ఆకారాన్ని అనుసరించడానికి చాలా తక్కువ. కనీసం 2, సరైన నకలుకు ఇంకా చాలా కావాలి.",
  "q1":"బోర్డుపై: ప్రతి నమూనాకు {n} బిట్లు, ప్రతి తరంగానికి {sr} నమూనాలు. ఎన్ని స్థాయిలు సాధ్యం? ఒక తరంగానికి ఎన్ని బిట్లు, సెకనుకు 1000 తరంగాలకు ప్రతి సెకను ఎన్ని బిట్లు?","a1":"{L} స్థాయిలు; తరంగానికి {b} బిట్లు; సెకనుకు {s} బిట్లు",
  "q2":"{n} బిట్ల నమూనా ఎన్ని వేర్వేరు స్థాయిలు చూపగలదు?",
  "q3":"ఒక పాటను సెకనుకు 44 100 నమూనాలు, ప్రతి నమూనాకు 16 బిట్లు, 2 ఛానెళ్ళతో (స్టీరియో) {t} s రికార్డు చేశారు. ఫైలు సుమారు ఎంత పెద్దది? (8 బిట్లు = 1 బైటు)",
  "q4":"ఒక డిజిటల్ సంకేతం 0 కి 0 V, 1 కి 5 V వాడుతుంది. దారిలో గదరగోళం దాన్ని {n} V వరకు మారుస్తుంది. గ్రాహకం ప్రతి 0 ని, 1 ని గుర్తించగలదా?","s4a":"గ్రాహకం మధ్య విలువ 2.5 V వాడుతుంది: కింద = 0, పైన = 1","a4y":"అవును: గదరగోళం ఎప్పుడూ 2.5 V దాటదు","a4n":"లేదు: కొన్ని బిట్లు 2.5 V దాటి తప్పుగా చదవబడవచ్చు",
  "c.orig":"అసలు (అనలాగ్), నమూనాలు","c.samp":"{n} బిట్ల నమూనాలు","c.pulses":"0 / 1 స్పందనలుగా పంపింది + గదరగోళం","c.thr":"మధ్య","c.copy":"{c} నకళ్ళ తర్వాత","c.analog":"అనలాగ్ నకలు: గదరగోళం","c.digok":"డిజిటల్ నకలు: సరిగ్గా","c.digbad":"డిజిటల్ నకలు: కొన్ని తప్పులు","c.lev":"స్థాయిలు","c.bitsw":"బిట్లు తరంగానికి"
 },
 ta:{
  "sw.ex.music":"ஒரு பாடல் பதிவு செய்யப்பட்டு நகலெடுக்கப்படுகிறது.","sw.ex.call":"தொலைபேசி அழைப்பில் உங்கள் குரல் பயணிக்கிறது.","sw.ex.ecg":"மருத்துவமனைக் கண்காணிப்புக் கருவி இதயத் துடிப்புச் சமிக்ஞையைப் பதிவு செய்கிறது.","sw.ex.morse":"டார்ச் ஒளியால் மோர்ஸ் குறியீட்டில் ஒரு செய்தி அனுப்பப்படுகிறது.","sw.ex.space":"ஒரு விண்கலம் பூமிக்கு ஒரு படத்தை அனுப்புகிறது.","sw.meas":"மென்மையான அலை ஓர் அலைக்கு {sr} முறை அளக்கப்படுகிறது (<b>மாதிரிகள்</b>), ஒவ்வொரு மாதிரியும் {n} பிட்களில் சேமிக்கப்படுகிறது (ஒரு <b>பிட்</b> என்பது ஒரு 0 அல்லது 1).","sw.meas1":"மென்மையான அலை ஓர் அலைக்கு {sr} முறை அளக்கப்படுகிறது (<b>மாதிரிகள்</b>), ஒவ்வொரு மாதிரியும் {n} பிட்டில் சேமிக்கப்படுகிறது (ஒரு <b>பிட்</b> என்பது ஒரு 0 அல்லது 1).","sw.analog":"<b>அனலாக்</b> சமிக்ஞை மென்மையாக மாறுகிறது. <b>டிஜிட்டல்</b> சமிக்ஞை அதை 0, 1 களாக அனுப்பப்படும் எண்களாக மாற்றுகிறது; அவற்றைத் துல்லியமாகத் திரும்பப் படிக்கலாம்.","sw.lev":"{n} பிட்கள் 2 × 2 … ({n} முறை) = <b>{L} நிலைகள்</b> (படிகள்) தருகின்றன. ஒவ்வொரு மாதிரியும் அருகிலுள்ள படிக்கு முழுமையாக்கப்படுகிறது, எனவே அது முழு உயரத்தில் 100 ÷ (2 × {L1}) = <b>{err} %</b> வரை தவறாகலாம்.","sw.lev1":"{n} பிட் <b>{L} நிலைகள்</b> (படிகள்) தருகிறது. ஒவ்வொரு மாதிரியும் அருகிலுள்ள படிக்கு முழுமையாக்கப்படுகிறது, எனவே அது முழு உயரத்தில் 100 ÷ (2 × {L1}) = <b>{err} %</b> வரை தவறாகலாம். 2 நிலைகள் மட்டுமே என்றால் இது வெறும் இயக்கு/நிறுத்து, மோர்ஸ் குறியீடு போல.","sw.bits":"ஓர் அலைக்கு {n} × {sr} = <b>{bpc} பிட்கள்</b> தேவை. அதிக பிட்களும் மாதிரிகளும் நெருக்கமான நகலைத் தரும், ஆனால் அதிக இடம் தேவைப்படும்.","sw.few":"ஓர் அலைக்கு {sr} மாதிரிகள் வடிவத்தை நன்றாகப் பின்தொடர மிகக் குறைவு.","sw.ok":"{N} % இரைச்சலுடனும் (வேண்டாத கரகரப்பு) {c} நகல்களுடனும் அனலாக் நகலில் சுமார் {an} % இரைச்சல் உள்ளது, ஆனால் 0, 1 கள் நடுக்கோட்டுக்குத் தெளிவாக மேலோ கீழோ இருக்கின்றன: டிஜிட்டல் நகல் <b>மிகச் சரியானது</b>.","sw.ok1":"{N} % இரைச்சலுடனும் (வேண்டாத கரகரப்பு) {c} நகலுடனும் அனலாக் நகலில் சுமார் {an} % இரைச்சல் உள்ளது, ஆனால் 0, 1 கள் நடுக்கோட்டுக்குத் தெளிவாக மேலோ கீழோ இருக்கின்றன: டிஜிட்டல் நகல் <b>மிகச் சரியானது</b>.","sw.bad":"{N} % இரைச்சலால் (வேண்டாத கரகரப்பு) சில துடிப்புகள் நடுக்கோட்டைக் கடக்கின்றன, எனவே சுமார் {ber} % பிட்கள் தவறாகப் படிக்கப்படுகின்றன. உண்மையான அமைப்புகள் இதைச் சரிசெய்ய சரிபார்ப்பு பிட்களைச் சேர்க்கின்றன.","sw.try":"முயன்று பாருங்கள்: இரைச்சல் நகர்த்தியை 50 % க்கு மேல் உயர்த்தி, டிஜிட்டல் நகலில் பிழைகள் தோன்றுவதைப் பாருங்கள்.",
  "name":"அனலாக், டிஜிட்டல் சமிக்ஞைகள்",
  "u.bits":"பிட்கள்","u.bytes":"பைட்கள்",
  "fsub":"n = ஒவ்வொரு மாதிரிக்கும் பிட்கள் · நிலைகள் = 2ⁿ · ஓர் அலையில் அதிக மாதிரிகளும் அதிக பிட்களும் மூலத்திற்கு நெருக்கமான நகலைத் தரும்",
  "idea":"அனலாக் சமிக்ஞை ஒலி அலை போலத் தொடர்ச்சியாக மாறுகிறது. டிஜிட்டல் சமிக்ஞை அதே தகவலை 0, 1 எண்களாக அனுப்புகிறது: அலையிலிருந்து பல மாதிரிகள் எடுக்கப்பட்டு, ஒவ்வொன்றும் 2ⁿ நிலைகளில் அருகிலுள்ளதற்குச் சரிசெய்யப்படுகிறது. 0, 1 துடிப்புகள் இரைச்சலிலும் சரியாகப் படிக்கப்படுவதால் டிஜிட்டல் நகல்கள் தூய்மையாக இருக்கின்றன.",
  "p.bits":"ஒவ்வொரு மாதிரிக்கும் பிட்கள் n","p.sr":"ஓர் அலைக்கு மாதிரிகள்","p.noise":"வழியில் இரைச்சல்","p.copies":"நகல்களின் எண்ணிக்கை",
  "ex.music":"🎵 பாடலைப் பதிவு செய்தல்","ex.call":"📞 தொலைபேசி அழைப்பு","ex.ecg":"🏥 மருத்துவமனை இதயக் கண்காணிப்பு","ex.morse":"🔦 டார்ச்சுடன் மோர்ஸ் குறியீடு","ex.space":"🛰️ விண்கலத்திலிருந்து படங்கள்",
  "v.L":"நிலைகள் 2ⁿ","v.bpc":"ஓர் அலைக்கு பிட்கள்","v.err":"மிகப் பெரிய முழுமையாக்கல் பிழை","v.an":"அனலாக் நகலில் இரைச்சல்","v.dig":"டிஜிட்டல் நகல்",
  "w.perfect":"முழுச் சரி","w.errors":"பிட்கள் தவறு",
  "t1":"ஒவ்வொரு மாதிரிக்கும் {n} பிட்கள் {L} நிலைகளைத் தரும்; ஓர் அலைக்கு {sr} மாதிரிகளுக்கு {bpc} பிட்கள் தேவை. அருகிலுள்ள நிலைக்குச் சரிசெய்வதால் முழு உயரத்தில் அதிகபட்சம் ± {err} % பிழை வரும்.",
  "t2":"அனலாக்: சமிக்ஞை எந்த மதிப்பையும் பெற்று மெதுவாக மாறும் (இசைத்தட்டில் ஊசி, குரலைப் பின்தொடரும் மின்னழுத்தம்). டிஜிட்டல்: சமிக்ஞை 0, 1 ஆக அனுப்பப்படும் எண்களின் பட்டியல்.",
  "t3ok":"{N} % இரைச்சல், {c} நகல்களுடன் அனலாக் நகல் ஒவ்வொரு முறையும் இரைச்சலைச் சேர்த்துக்கொள்கிறது (இப்போது சுமார் {an} %). டிஜிட்டல் துடிப்புகள் இன்னும் நடுக்கோட்டுக்குத் தெளிவாக மேலோ கீழோ உள்ளன, எனவே சரியாகப் படிக்கப்படுகின்றன: நகல் முழுச் சரி.",
  "t3bad":"{N} % இரைச்சலில் துடிப்புகள் சில நேரம் நடுக்கோட்டைக் கடக்கின்றன, எனவே சில 0, 1 தவறாகப் படிக்கப்படுகின்றன. உண்மை அமைப்புகள் அத்தகைய பிழைகளைக் கண்டுபிடித்துத் திருத்தச் சரிபார்ப்பு பிட்களைச் சேர்க்கின்றன, அல்லது தரவை மீண்டும் அனுப்புகின்றன.",
  "t4.music":"இசை விநாடிக்குச் சுமார் 44 100 மாதிரிகளாக, ஒவ்வொன்றும் 16 பிட்களுடன் சேமிக்கப்படுகிறது, எனவே பாடல் கோப்பு எத்தனை நகல்களுக்குப் பிறகும் தரத்தை இழப்பதில்லை.",
  "t4.call":"தொலைபேசி உங்கள் குரலை எண்களாக மாற்றி வானொலித் துடிப்புகளாக அனுப்புகிறது, மறுபக்கத்தில் மீண்டும் ஒலியாக மாற்றுகிறது.",
  "t4.ecg":"இதயக் கண்காணிப்புக் கருவி இதயத்தின் மின் சமிக்ஞையின் மாதிரிகளை எடுக்கிறது; டிஜிட்டல் பதிவுகளைச் சேமிக்கலாம், பெரிதாக்கலாம், தொலைவில் உள்ள மருத்துவருக்கு அனுப்பலாம்.",
  "t4.morse":"டார்ச் அல்லது தந்தி மூலம் மோர்ஸ் குறியீடு ஒரு தொடக்கக் கால டிஜிட்டல் சமிக்ஞை: இரண்டே நிலைகள், ஒளி உண்டு அல்லது இல்லை.",
  "t4.space":"விண்கலங்கள் பல நூறு கோடி கிலோமீட்டர் தொலைவிலிருந்து படங்களை மெல்லிய டிஜிட்டல் சமிக்ஞைகளாக அனுப்புகின்றன; பிழை திருத்தும் குறியீடுகளால் அறிவியலாளர்கள் அவற்றைச் சரியாக மீண்டும் உருவாக்குகின்றனர்.",
  "t5":"டிஜிட்டல் ஏன் சிறந்தது: தரம் இழக்காமல் சேமிக்கலாம், நகலெடுக்கலாம், சுருக்கலாம், பிழைகளுக்குச் சரிபார்க்கலாம். அதனால்தான் தொலைபேசிகள், கணினிகள், யூஎஸ்பி இயக்கிகள், குறுவட்டுகள், இணையம் டிஜிட்டல்.",
  "t6":"மாதிரிகள் போதுமான வேகத்தில் எடுக்கப்பட வேண்டும்: ஓர் அலைக்குக் குறைந்தது 2, சரியான நகலுக்கு இன்னும் அதிகம். இங்கே ஓர் அலைக்கு {sr} மாதிரிகள் எடுக்கப்பட்டுள்ளன.",
  "t6low":"ஓர் அலைக்கு {sr} மாதிரிகள் மட்டும்: வடிவத்தைப் பின்தொடர மிகக் குறைவு. குறைந்தது 2, சரியான நகலுக்கு இன்னும் பல தேவை.",
  "q1":"பலகையில்: ஒவ்வொரு மாதிரியிலும் {n} பிட்கள், ஓர் அலைக்கு {sr} மாதிரிகள். எத்தனை நிலைகள் சாத்தியம்? ஓர் அலைக்கு எத்தனை பிட்கள், விநாடிக்கு 1000 அலைகளுக்கு ஒவ்வொரு விநாடியும் எத்தனை பிட்கள்?","a1":"{L} நிலைகள்; அலைக்கு {b} பிட்கள்; விநாடிக்கு {s} பிட்கள்",
  "q2":"{n} பிட் மாதிரி எத்தனை வெவ்வேறு நிலைகளைக் காட்டும்?",
  "q3":"ஒரு பாடல் விநாடிக்கு 44 100 மாதிரிகள், மாதிரிக்கு 16 பிட்கள், 2 அலைவரிசைகளில் (ஸ்டீரியோ) {t} s பதிவு செய்யப்படுகிறது. கோப்பு சுமார் எவ்வளவு பெரியது? (8 பிட்கள் = 1 பைட்)",
  "q4":"ஒரு டிஜிட்டல் சமிக்ஞை 0 க்கு 0 V, 1 க்கு 5 V பயன்படுத்துகிறது. வழியில் இரைச்சல் அதை {n} V வரை மாற்றுகிறது. பெறுநர் ஒவ்வொரு 0 ஐயும் 1 ஐயும் அடையாளம் காண முடியுமா?","s4a":"பெறுநர் நடு மதிப்பு 2.5 V ஐப் பயன்படுத்துகிறது: கீழே = 0, மேலே = 1","a4y":"ஆம்: இரைச்சல் ஒருபோதும் 2.5 V ஐக் கடக்காது","a4n":"இல்லை: சில பிட்கள் 2.5 V ஐக் கடந்து தவறாகப் படிக்கப்படலாம்",
  "c.orig":"மூலம் (அனலாக்), மாதிரிகள்","c.samp":"{n} பிட் மாதிரிகள்","c.pulses":"0 / 1 துடிப்புகளாக அனுப்பியது + இரைச்சல்","c.thr":"நடு","c.copy":"{c} நகல்களுக்குப் பின்","c.analog":"அனலாக் நகல்: இரைச்சல்","c.digok":"டிஜிட்டல் நகல்: சரியாக","c.digbad":"டிஜிட்டல் நகல்: சில பிழைகள்","c.lev":"நிலைகள்","c.bitsw":"பிட்கள் அலைக்கு"
 },
 kn:{
  "sw.ex.music":"ಒಂದು ಹಾಡನ್ನು ಧ್ವನಿಮುದ್ರಿಸಿ ಪ್ರತಿ ಮಾಡಲಾಗುತ್ತಿದೆ.","sw.ex.call":"ಫೋನ್ ಕರೆಯಲ್ಲಿ ನಿಮ್ಮ ಧ್ವನಿ ಪ್ರಯಾಣಿಸುತ್ತದೆ.","sw.ex.ecg":"ಆಸ್ಪತ್ರೆಯ ಮಾನಿಟರ್ ಹೃದಯ ಬಡಿತದ ಸಂಕೇತವನ್ನು ದಾಖಲಿಸುತ್ತದೆ.","sw.ex.morse":"ಟಾರ್ಚಿನ ಮಿನುಗುಗಳಿಂದ ಮೋರ್ಸ್ ಸಂಕೇತದಲ್ಲಿ ಒಂದು ಸಂದೇಶ ಕಳಿಸಲಾಗುತ್ತದೆ.","sw.ex.space":"ಒಂದು ಬಾಹ್ಯಾಕಾಶ ನೌಕೆ ಭೂಮಿಗೆ ಒಂದು ಚಿತ್ರವನ್ನು ಕಳಿಸುತ್ತದೆ.","sw.meas":"ನಯವಾದ ತರಂಗವನ್ನು ಪ್ರತಿ ತರಂಗಕ್ಕೆ {sr} ಬಾರಿ ಅಳೆಯಲಾಗುತ್ತದೆ (<b>ಮಾದರಿಗಳು</b>), ಪ್ರತಿ ಮಾದರಿಯನ್ನು {n} ಬಿಟ್‌ಗಳಲ್ಲಿ ಉಳಿಸಲಾಗುತ್ತದೆ (ಒಂದು <b>ಬಿಟ್</b> ಎಂದರೆ ಒಂದು 0 ಅಥವಾ 1).","sw.meas1":"ನಯವಾದ ತರಂಗವನ್ನು ಪ್ರತಿ ತರಂಗಕ್ಕೆ {sr} ಬಾರಿ ಅಳೆಯಲಾಗುತ್ತದೆ (<b>ಮಾದರಿಗಳು</b>), ಪ್ರತಿ ಮಾದರಿಯನ್ನು {n} ಬಿಟ್‌ನಲ್ಲಿ ಉಳಿಸಲಾಗುತ್ತದೆ (ಒಂದು <b>ಬಿಟ್</b> ಎಂದರೆ ಒಂದು 0 ಅಥವಾ 1).","sw.analog":"<b>ಅನಲಾಗ್</b> ಸಂಕೇತ ನಯವಾಗಿ ಬದಲಾಗುತ್ತದೆ. <b>ಡಿಜಿಟಲ್</b> ಸಂಕೇತ ಅದನ್ನು 0 ಮತ್ತು 1 ಗಳಾಗಿ ಕಳಿಸುವ ಸಂಖ್ಯೆಗಳನ್ನಾಗಿ ಬದಲಿಸುತ್ತದೆ; ಅವನ್ನು ನಿಖರವಾಗಿ ಮತ್ತೆ ಓದಬಹುದು.","sw.lev":"{n} ಬಿಟ್‌ಗಳು 2 × 2 … ({n} ಬಾರಿ) = <b>{L} ಮಟ್ಟಗಳನ್ನು</b> (ಮೆಟ್ಟಿಲುಗಳು) ನೀಡುತ್ತವೆ. ಪ್ರತಿ ಮಾದರಿಯನ್ನು ಹತ್ತಿರದ ಮೆಟ್ಟಿಲಿಗೆ ಪೂರ್ಣಾಂಕಗೊಳಿಸಲಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಅದು ಪೂರ್ಣ ಎತ್ತರದ 100 ÷ (2 × {L1}) = <b>{err} %</b> ವರೆಗೆ ತಪ್ಪಾಗಬಹುದು.","sw.lev1":"{n} ಬಿಟ್ <b>{L} ಮಟ್ಟಗಳನ್ನು</b> (ಮೆಟ್ಟಿಲುಗಳು) ನೀಡುತ್ತದೆ. ಪ್ರತಿ ಮಾದರಿಯನ್ನು ಹತ್ತಿರದ ಮೆಟ್ಟಿಲಿಗೆ ಪೂರ್ಣಾಂಕಗೊಳಿಸಲಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಅದು ಪೂರ್ಣ ಎತ್ತರದ 100 ÷ (2 × {L1}) = <b>{err} %</b> ವರೆಗೆ ತಪ್ಪಾಗಬಹುದು. ಕೇವಲ 2 ಮಟ್ಟಗಳಿದ್ದರೆ ಇದು ಆನ್/ಆಫ್ ಮಾತ್ರ, ಮೋರ್ಸ್ ಸಂಕೇತದಂತೆ.","sw.bits":"ಒಂದು ತರಂಗಕ್ಕೆ {n} × {sr} = <b>{bpc} ಬಿಟ್‌ಗಳು</b> ಬೇಕು. ಹೆಚ್ಚು ಬಿಟ್‌ಗಳು ಮತ್ತು ಮಾದರಿಗಳು ಹತ್ತಿರದ ಪ್ರತಿ ನೀಡುತ್ತವೆ, ಆದರೆ ಹೆಚ್ಚು ಜಾಗ ಬೇಕು.","sw.few":"ಪ್ರತಿ ತರಂಗಕ್ಕೆ {sr} ಮಾದರಿಗಳು ಆಕಾರವನ್ನು ಸರಿಯಾಗಿ ಅನುಸರಿಸಲು ತುಂಬಾ ಕಡಿಮೆ.","sw.ok":"{N} % ಗದ್ದಲ (ಬೇಡದ ಕರಕರ) ಮತ್ತು {c} ಪ್ರತಿಗಳೊಂದಿಗೆ ಅನಲಾಗ್ ಪ್ರತಿಯಲ್ಲಿ ಸುಮಾರು {an} % ಗದ್ದಲವಿದೆ, ಆದರೆ 0 ಮತ್ತು 1 ಗಳು ಮಧ್ಯದ ರೇಖೆಯ ಸ್ಪಷ್ಟವಾಗಿ ಮೇಲೆ ಅಥವಾ ಕೆಳಗೆ ಇರುತ್ತವೆ: ಡಿಜಿಟಲ್ ಪ್ರತಿ <b>ಸರಿಯಾಗಿ</b> ಇರುತ್ತದೆ.","sw.ok1":"{N} % ಗದ್ದಲ (ಬೇಡದ ಕರಕರ) ಮತ್ತು {c} ಪ್ರತಿಯೊಂದಿಗೆ ಅನಲಾಗ್ ಪ್ರತಿಯಲ್ಲಿ ಸುಮಾರು {an} % ಗದ್ದಲವಿದೆ, ಆದರೆ 0 ಮತ್ತು 1 ಗಳು ಮಧ್ಯದ ರೇಖೆಯ ಸ್ಪಷ್ಟವಾಗಿ ಮೇಲೆ ಅಥವಾ ಕೆಳಗೆ ಇರುತ್ತವೆ: ಡಿಜಿಟಲ್ ಪ್ರತಿ <b>ಸರಿಯಾಗಿ</b> ಇರುತ್ತದೆ.","sw.bad":"{N} % ಗದ್ದಲದಿಂದ (ಬೇಡದ ಕರಕರ) ಕೆಲವು ಸ್ಪಂದನಗಳು ಮಧ್ಯದ ರೇಖೆಯನ್ನು ದಾಟುತ್ತವೆ, ಆದ್ದರಿಂದ ಸುಮಾರು {ber} % ಬಿಟ್‌ಗಳು ತಪ್ಪಾಗಿ ಓದಲ್ಪಡುತ್ತವೆ. ನಿಜವಾದ ವ್ಯವಸ್ಥೆಗಳು ಇದನ್ನು ಸರಿಪಡಿಸಲು ಪರೀಕ್ಷಾ ಬಿಟ್‌ಗಳನ್ನು ಸೇರಿಸುತ್ತವೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಗದ್ದಲದ ಸ್ಲೈಡರ್ ಅನ್ನು 50 % ಮೀರಿ ಏರಿಸಿ ಡಿಜಿಟಲ್ ಪ್ರತಿಯಲ್ಲಿ ತಪ್ಪುಗಳು ಕಾಣಿಸುವುದನ್ನು ನೋಡಿ.",
  "name":"ಅನಲಾಗ್ ಮತ್ತು ಡಿಜಿಟಲ್ ಸಂಕೇತಗಳು",
  "u.bits":"ಬಿಟ್‌ಗಳು","u.bytes":"ಬೈಟ್‌ಗಳು",
  "fsub":"n = ಪ್ರತಿ ಮಾದರಿಗೆ ಬಿಟ್‌ಗಳು · ಮಟ್ಟಗಳು = 2ⁿ · ಪ್ರತಿ ತರಂಗದಲ್ಲಿ ಹೆಚ್ಚು ಮಾದರಿಗಳು ಮತ್ತು ಹೆಚ್ಚು ಬಿಟ್‌ಗಳು ಮೂಲಕ್ಕೆ ಹತ್ತಿರದ ಪ್ರತಿ ನೀಡುತ್ತವೆ",
  "idea":"ಅನಲಾಗ್ ಸಂಕೇತ ಶಬ್ದ ತರಂಗದಂತೆ ನಿರಂತರವಾಗಿ ಬದಲಾಗುತ್ತದೆ. ಡಿಜಿಟಲ್ ಸಂಕೇತ ಅದೇ ಮಾಹಿತಿಯನ್ನು 0, 1 ಸಂಖ್ಯೆಗಳಾಗಿ ಕಳಿಸುತ್ತದೆ: ತರಂಗದಿಂದ ಹಲವು ಮಾದರಿಗಳನ್ನು ತೆಗೆದು, ಪ್ರತಿಯೊಂದನ್ನು 2ⁿ ಮಟ್ಟಗಳಲ್ಲಿ ಹತ್ತಿರದ್ದಕ್ಕೆ ಸರಿಪಡಿಸಲಾಗುತ್ತದೆ. 0, 1 ಸ್ಪಂದನಗಳು ಗದ್ದಲದಲ್ಲೂ ಸರಿಯಾಗಿ ಓದಲ್ಪಡುತ್ತವೆ, ಆದ್ದರಿಂದ ಡಿಜಿಟಲ್ ಪ್ರತಿಗಳು ಶುದ್ಧವಾಗಿರುತ್ತವೆ.",
  "p.bits":"ಪ್ರತಿ ಮಾದರಿಗೆ ಬಿಟ್‌ಗಳು n","p.sr":"ಪ್ರತಿ ತರಂಗಕ್ಕೆ ಮಾದರಿಗಳು","p.noise":"ದಾರಿಯ ಗದ್ದಲ","p.copies":"ಪ್ರತಿಗಳ ಸಂಖ್ಯೆ",
  "ex.music":"🎵 ಹಾಡನ್ನು ಧ್ವನಿಮುದ್ರಿಸುವುದು","ex.call":"📞 ಫೋನ್ ಕರೆ","ex.ecg":"🏥 ಆಸ್ಪತ್ರೆಯ ಹೃದಯ ಮಾನಿಟರ್","ex.morse":"🔦 ಟಾರ್ಚಿನಿಂದ ಮೋರ್ಸ್ ಸಂಕೇತ","ex.space":"🛰️ ಬಾಹ್ಯಾಕಾಶ ನೌಕೆಯಿಂದ ಚಿತ್ರಗಳು",
  "v.L":"ಮಟ್ಟಗಳು 2ⁿ","v.bpc":"ಒಂದು ತರಂಗಕ್ಕೆ ಬಿಟ್‌ಗಳು","v.err":"ಅತಿ ದೊಡ್ಡ ಪೂರ್ಣಾಂಕ ದೋಷ","v.an":"ಅನಲಾಗ್ ಪ್ರತಿಯಲ್ಲಿ ಗದ್ದಲ","v.dig":"ಡಿಜಿಟಲ್ ಪ್ರತಿ",
  "w.perfect":"ಸಂಪೂರ್ಣ ಸರಿ","w.errors":"ಬಿಟ್‌ಗಳು ತಪ್ಪು",
  "t1":"ಪ್ರತಿ ಮಾದರಿಗೆ {n} ಬಿಟ್‌ಗಳು {L} ಮಟ್ಟಗಳನ್ನು ನೀಡುತ್ತವೆ; ಪ್ರತಿ ತರಂಗಕ್ಕೆ {sr} ಮಾದರಿಗಳಿಗೆ {bpc} ಬಿಟ್‌ಗಳು ಬೇಕು. ಹತ್ತಿರದ ಮಟ್ಟಕ್ಕೆ ಸರಿಪಡಿಸಿದರೆ ಪೂರ್ಣ ಎತ್ತರದ ಗರಿಷ್ಠ ± {err} % ದೋಷ ಬರುತ್ತದೆ.",
  "t2":"ಅನಲಾಗ್: ಸಂಕೇತ ಯಾವುದೇ ಮೌಲ್ಯ ಪಡೆದು ನಿಧಾನವಾಗಿ ಬದಲಾಗುತ್ತದೆ (ಧ್ವನಿಮುದ್ರಿಕೆಯ ಮೇಲೆ ಸೂಜಿ, ಧ್ವನಿಯನ್ನು ಅನುಸರಿಸುವ ವೋಲ್ಟೇಜ್). ಡಿಜಿಟಲ್: ಸಂಕೇತ 0, 1 ಆಗಿ ಕಳಿಸುವ ಸಂಖ್ಯೆಗಳ ಪಟ್ಟಿ.",
  "t3ok":"{N} % ಗದ್ದಲ ಮತ್ತು {c} ಪ್ರತಿಗಳೊಂದಿಗೆ ಅನಲಾಗ್ ಪ್ರತಿ ಪ್ರತಿ ಬಾರಿಯೂ ಗದ್ದಲ ಸೇರಿಸಿಕೊಳ್ಳುತ್ತದೆ (ಈಗ ಸುಮಾರು {an} %). ಡಿಜಿಟಲ್ ಸ್ಪಂದನಗಳು ಇನ್ನೂ ಮಧ್ಯರೇಖೆಗಿಂತ ಸ್ಪಷ್ಟವಾಗಿ ಮೇಲೆ ಅಥವಾ ಕೆಳಗೆ ಇವೆ, ಆದ್ದರಿಂದ ಸರಿಯಾಗಿ ಓದಲ್ಪಡುತ್ತವೆ: ಪ್ರತಿ ಸಂಪೂರ್ಣ ಸರಿ.",
  "t3bad":"{N} % ಗದ್ದಲದಲ್ಲಿ ಸ್ಪಂದನಗಳು ಕೆಲವೊಮ್ಮೆ ಮಧ್ಯರೇಖೆಯನ್ನು ದಾಟುತ್ತವೆ, ಆದ್ದರಿಂದ ಕೆಲವು 0, 1 ತಪ್ಪಾಗಿ ಓದಲ್ಪಡುತ್ತವೆ. ನಿಜವಾದ ವ್ಯವಸ್ಥೆಗಳು ಇಂತಹ ತಪ್ಪುಗಳನ್ನು ಹಿಡಿದು ಸರಿಪಡಿಸಲು ತಪಾಸಣಾ ಬಿಟ್‌ಗಳನ್ನು ಸೇರಿಸುತ್ತವೆ, ಅಥವಾ ದತ್ತಾಂಶವನ್ನು ಮತ್ತೆ ಕಳಿಸುತ್ತವೆ.",
  "t4.music":"ಸಂಗೀತವನ್ನು ಸೆಕೆಂಡಿಗೆ ಸುಮಾರು 44 100 ಮಾದರಿಗಳಾಗಿ, ಪ್ರತಿಯೊಂದೂ 16 ಬಿಟ್‌ಗಳಲ್ಲಿ ಉಳಿಸಲಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಹಾಡಿನ ಕಡತ ಎಷ್ಟು ಪ್ರತಿಗಳ ನಂತರವೂ ಗುಣಮಟ್ಟ ಕಳೆದುಕೊಳ್ಳುವುದಿಲ್ಲ.",
  "t4.call":"ಫೋನ್ ನಿಮ್ಮ ಧ್ವನಿಯನ್ನು ಸಂಖ್ಯೆಗಳಾಗಿ ಬದಲಿಸಿ ರೇಡಿಯೊ ಸ್ಪಂದನಗಳಾಗಿ ಕಳಿಸುತ್ತದೆ, ಆಚೆ ತುದಿಯಲ್ಲಿ ಮತ್ತೆ ಶಬ್ದವಾಗಿ ಬದಲಿಸುತ್ತದೆ.",
  "t4.ecg":"ಹೃದಯ ಮಾನಿಟರ್ ಹೃದಯದ ವಿದ್ಯುತ್ ಸಂಕೇತದ ಮಾದರಿಗಳನ್ನು ತೆಗೆಯುತ್ತದೆ; ಡಿಜಿಟಲ್ ದಾಖಲೆಗಳನ್ನು ಉಳಿಸಬಹುದು, ದೊಡ್ಡದಾಗಿಸಬಹುದು, ದೂರದ ವೈದ್ಯರಿಗೆ ಕಳಿಸಬಹುದು.",
  "t4.morse":"ಟಾರ್ಚ್ ಅಥವಾ ತಂತಿ ಸಂದೇಶದ ಮೋರ್ಸ್ ಸಂಕೇತ ಆರಂಭಿಕ ಡಿಜಿಟಲ್ ಸಂಕೇತ: ಕೇವಲ ಎರಡು ಸ್ಥಿತಿಗಳು, ಬೆಳಕು ಇದೆ ಅಥವಾ ಇಲ್ಲ.",
  "t4.space":"ಬಾಹ್ಯಾಕಾಶ ನೌಕೆಗಳು ನೂರಾರು ಕೋಟಿ ಕಿಲೋಮೀಟರ್ ದೂರದಿಂದ ಚಿತ್ರಗಳನ್ನು ದುರ್ಬಲ ಡಿಜಿಟಲ್ ಸಂಕೇತಗಳಾಗಿ ಕಳಿಸುತ್ತವೆ; ದೋಷ ತಿದ್ದುವ ಸಂಕೇತಗಳಿಂದ ವಿಜ್ಞಾನಿಗಳು ಅವುಗಳನ್ನು ಸರಿಯಾಗಿ ಮರುನಿರ್ಮಿಸುತ್ತಾರೆ.",
  "t5":"ಡಿಜಿಟಲ್ ಏಕೆ ಉತ್ತಮ: ಗುಣಮಟ್ಟ ಕಳೆದುಕೊಳ್ಳದೆ ಉಳಿಸಬಹುದು, ಪ್ರತಿ ಮಾಡಬಹುದು, ಸಂಕುಚಿಸಬಹುದು, ತಪ್ಪುಗಳಿಗಾಗಿ ಪರಿಶೀಲಿಸಬಹುದು. ಅದಕ್ಕೇ ಫೋನ್‌ಗಳು, ಗಣಕಯಂತ್ರಗಳು, ಯೂಎಸ್‌ಬಿ ಡ್ರೈವ್‌ಗಳು, ಸೀಡಿಗಳು ಮತ್ತು ಅಂತರ್ಜಾಲ ಡಿಜಿಟಲ್.",
  "t6":"ಮಾದರಿಗಳನ್ನು ಸಾಕಷ್ಟು ವೇಗವಾಗಿ ತೆಗೆಯಬೇಕು: ಪ್ರತಿ ತರಂಗಕ್ಕೆ ಕನಿಷ್ಠ 2, ಸರಿಯಾದ ಪ್ರತಿಗೆ ಇನ್ನೂ ಹೆಚ್ಚು. ಇಲ್ಲಿ ಪ್ರತಿ ತರಂಗಕ್ಕೆ {sr} ಮಾದರಿಗಳನ್ನು ತೆಗೆಯಲಾಗಿದೆ.",
  "t6low":"ಪ್ರತಿ ತರಂಗಕ್ಕೆ ಕೇವಲ {sr} ಮಾದರಿಗಳು: ಆಕಾರ ಅನುಸರಿಸಲು ತೀರಾ ಕಡಿಮೆ. ಕನಿಷ್ಠ 2, ಸರಿಯಾದ ಪ್ರತಿಗೆ ಇನ್ನೂ ಬಹಳ ಬೇಕು.",
  "q1":"ಫಲಕದಲ್ಲಿ: ಪ್ರತಿ ಮಾದರಿಗೆ {n} ಬಿಟ್‌ಗಳು, ಪ್ರತಿ ತರಂಗಕ್ಕೆ {sr} ಮಾದರಿಗಳು. ಎಷ್ಟು ಮಟ್ಟಗಳು ಸಾಧ್ಯ? ಒಂದು ತರಂಗಕ್ಕೆ ಎಷ್ಟು ಬಿಟ್‌ಗಳು, ಸೆಕೆಂಡಿಗೆ 1000 ತರಂಗಗಳಿಗೆ ಪ್ರತಿ ಸೆಕೆಂಡ್ ಎಷ್ಟು ಬಿಟ್‌ಗಳು?","a1":"{L} ಮಟ್ಟಗಳು; ತರಂಗಕ್ಕೆ {b} ಬಿಟ್‌ಗಳು; ಸೆಕೆಂಡಿಗೆ {s} ಬಿಟ್‌ಗಳು",
  "q2":"{n} ಬಿಟ್ ಮಾದರಿ ಎಷ್ಟು ಬೇರೆ ಬೇರೆ ಮಟ್ಟಗಳನ್ನು ತೋರಿಸಬಲ್ಲದು?",
  "q3":"ಒಂದು ಹಾಡನ್ನು ಸೆಕೆಂಡಿಗೆ 44 100 ಮಾದರಿಗಳು, ಮಾದರಿಗೆ 16 ಬಿಟ್‌ಗಳು, 2 ಚಾನಲ್‌ಗಳಲ್ಲಿ (ಸ್ಟೀರಿಯೊ) {t} s ಧ್ವನಿಮುದ್ರಿಸಲಾಗಿದೆ. ಕಡತ ಸುಮಾರು ಎಷ್ಟು ದೊಡ್ಡದು? (8 ಬಿಟ್‌ಗಳು = 1 ಬೈಟ್)",
  "q4":"ಒಂದು ಡಿಜಿಟಲ್ ಸಂಕೇತ 0 ಗೆ 0 V, 1 ಗೆ 5 V ಬಳಸುತ್ತದೆ. ದಾರಿಯಲ್ಲಿ ಗದ್ದಲ ಅದನ್ನು {n} V ವರೆಗೆ ಬದಲಿಸುತ್ತದೆ. ಗ್ರಾಹಕ ಪ್ರತಿ 0 ಮತ್ತು 1 ಅನ್ನು ಗುರುತಿಸಬಲ್ಲದೇ?","s4a":"ಗ್ರಾಹಕ ಮಧ್ಯದ 2.5 V ಬಳಸುತ್ತದೆ: ಕೆಳಗೆ = 0, ಮೇಲೆ = 1","a4y":"ಹೌದು: ಗದ್ದಲ ಎಂದಿಗೂ 2.5 V ದಾಟುವುದಿಲ್ಲ","a4n":"ಇಲ್ಲ: ಕೆಲವು ಬಿಟ್‌ಗಳು 2.5 V ದಾಟಿ ತಪ್ಪಾಗಿ ಓದಲ್ಪಡಬಹುದು",
  "c.orig":"ಮೂಲ (ಅನಲಾಗ್) ಮತ್ತು ಮಾದರಿಗಳು","c.samp":"{n} ಬಿಟ್ ಮಾದರಿಗಳು","c.pulses":"0 / 1 ಸ್ಪಂದನಗಳಾಗಿ ಕಳಿಸಿದ್ದು + ಗದ್ದಲ","c.thr":"ಮಧ್ಯ","c.copy":"{c} ಪ್ರತಿಗಳ ನಂತರ","c.analog":"ಅನಲಾಗ್ ಪ್ರತಿ: ಗದ್ದಲ","c.digok":"ಡಿಜಿಟಲ್ ಪ್ರತಿ: ಸರಿಯಾಗಿ","c.digbad":"ಡಿಜಿಟಲ್ ಪ್ರತಿ: ಕೆಲವು ತಪ್ಪುಗಳು","c.lev":"ಮಟ್ಟಗಳು","c.bitsw":"ಬಿಟ್‌ಗಳು ತರಂಗಕ್ಕೆ"
 }
},
kw:{
  en:{law:["analog","analogue","digital signal","analog signal","sample rate","digital transmission"],
    ex:{music:["music","song","recording"],call:["phone call","phone","voice"],ecg:["heart monitor","ecg","hospital"],morse:["morse","telegraph","torch"],space:["space probe","satellite","probe","pictures from space"]},
    param:{bits:["bits"],sr:["samples"],noise:["noise"],copies:["copies"]},
    sgb:["analog","analogue","digital signal","digital transmission","digital copy"]},
  es:{law:["analógica","analógico","señal digital","señal analógica","transmisión digital"],
    ex:{music:["música","canción","grabación"],call:["llamada","teléfono"],ecg:["monitor cardíaco","hospital"],morse:["morse","telégrafo","linterna"],space:["sonda espacial","satélite","sonda"]},
    param:{noise:["ruido"],copies:["copias"]},
    sgb:["analógica","analógico","señal digital","transmisión digital"]},
  hi:{law:["एनालॉग","डिजिटल संकेत","अनुरूप संकेत"],
    ex:{music:["गाना","संगीत","रिकॉर्ड"],call:["फ़ोन कॉल","फोन"],ecg:["हृदय मॉनिटर","अस्पताल"],morse:["मोर्स","टॉर्च"],space:["अंतरिक्ष यान","उपग्रह"]},
    param:{noise:["शोर"],copies:["प्रतियाँ"]},
    sgb:["एनालॉग","डिजिटल संकेत","अनुरूप संकेत"]},
  te:{law:["అనలాగ్","డిజిటల్ సంకేత"],
    ex:{music:["పాట","సంగీత"],call:["ఫోన్ కాల్","ఫోన్"],ecg:["గుండె మానిటర్","ఆసుపత్రి"],morse:["మోర్స్","టార్చి"],space:["అంతరిక్ష నౌక","ఉపగ్రహ"]},
    param:{noise:["గదరగోళం"],copies:["నకళ్ళు"]},
    sgb:["అనలాగ్","డిజిటల్ సంకేత"]},
  ta:{law:["அனலாக்","டிஜிட்டல் சமிக்ஞை"],
    ex:{music:["பாடல்","இசை"],call:["தொலைபேசி அழைப்பு","தொலைபேசி"],ecg:["இதயக் கண்காணிப்பு","மருத்துவமனை"],morse:["மோர்ஸ்","டார்ச்"],space:["விண்கல","செயற்கைக்கோள்"]},
    param:{noise:["இரைச்சல்"],copies:["நகல்"]},
    sgb:["அனலாக்","டிஜிட்டல் சமிக்ஞை"]},
  kn:{law:["ಅನಲಾಗ್","ಡಿಜಿಟಲ್ ಸಂಕೇತ"],
    ex:{music:["ಹಾಡು","ಸಂಗೀತ"],call:["ಫೋನ್ ಕರೆ","ಫೋನ್"],ecg:["ಹೃದಯ ಮಾನಿಟರ್","ಆಸ್ಪತ್ರೆ"],morse:["ಮೋರ್ಸ್","ಟಾರ್ಚ"],space:["ಬಾಹ್ಯಾಕಾಶ ನೌಕೆ","ಉಪಗ್ರಹ"]},
    param:{noise:["ಗದ್ದಲ"],copies:["ಪ್ರತಿ"]},
    sgb:["ಅನಲಾಗ್","ಡಿಜಿಟಲ್ ಸಂಕೇತ"]}
}
});
})(window.TB);
