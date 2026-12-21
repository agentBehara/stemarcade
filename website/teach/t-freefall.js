// Free Fall & Acceleration due to g — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='freefall', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
// a fall time ("for 3 s") and an explicit g are read here: the shared parser has no time kind
const TIME_RE=/(\d+(?:\.\d+)?)\s*(s|sec|secs|seconds?|segundos?|सेकंड|सेकेंड|సెకన్ల|సెకను|సెకండ్ల|வினாடி|நொடி|ಸೆಕೆಂಡ್)(?![a-z])/;
const G_RE=/\bg\s*=\s*(\d+(?:\.\d+)?)/;
const STEPS=[0.1,0.2,0.5,1,2];
TB.topic({
id:ID, subj:'phy', ord:8.1, short:"h = ½gt² · v = gt",
hint:["length"],
route:[{re:'free\\s*-?\\s*fall|\\bg\\s*=\\s*9\\.8', kw:'ffb', s:8}],   // free-fall words (any language) beat the energy topic's "drops from" and gravity's "moon"
formula:'t = √(2h ÷ g) · v = g × t',
params:{ h:{l:'p.h',u:'m',min:0.2,max:200,step:0.1,kind:'length'}, g:{l:'p.g',u:'m/s²',min:1,max:25,step:0.01,kind:'g'} },
examples:[
  {id:'balcony',set:{h:10,g:9.8}},
  {id:'tube',set:{h:1.5,g:9.8}},
  {id:'skydiver',set:{h:45,g:9.8}},
  {id:'moon',set:{h:2,g:1.62}}
],
calc(p){ const T=Math.sqrt(2*p.h/p.g); return {T,v:p.g*T,dt:STEPS.find(s=>T/s<=30)||5}; },
vals(p,r,ex){ return [[tx('v.h'),fmt(p.h)+' m'],[tx('v.g'),fmt(p.g)+' m/s²'],[tx('v.T'),fmt(r.T)+' s'],[tx('v.v'),fmt(r.v)+' m/s'],[tx('v.kmh'),fmt(r.v*3.6)+' km/h'],[tx('v.avg'),fmt(r.v/2)+' m/s']]; },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simple(p,r,ex){ const h=fmt(p.h), g=fmt(p.g), out=[];
  out.push({balcony:`A ball is dropped from a balcony ${h} m (metres) above the ground.`,
    tube:`A coin and a feather are dropped ${h} m down a tube with all the air pumped out.`,
    skydiver:`A skydiver falls ${h} m before opening the parachute. (We pretend there is no air.)`,
    moon:`An astronaut drops a hammer from ${h} m on the Moon, where there is no air.`}[ex.id]);
  out.push(`<b>Gravity</b> pulls things down and makes them speed up. Here g = ${g} m/s²: the speed grows by ${g} m/s (metres every second) each second. Heavy and light things fall the same way when there is no air.`);
  out.push(`Time to land: 2 × ${h} ÷ ${g} = ${fmt(2*p.h/p.g)}, and its square root is <b>${fmt(r.T)} s</b> (seconds).`);
  out.push(`Landing speed: ${g} × ${fmt(r.T)} = <b>${fmt(r.v)} m/s</b>, which is ${fmt(r.v*3.6)} km/h.`);
  out.push({balcony:`That is why you must never drop anything from a balcony.`,tube:`With no air, the feather lands together with the coin.`,skydiver:`Real air slows the skydiver, so these numbers are right only for the first few seconds.`,moon:`Moon gravity is weak, about one sixth of Earth's, so the fall is slow and gentle.`}[ex.id]);
  out.push(`Try it: make the height bigger and watch the marks on the falling path spread further apart.`);
  return out; },
talk(p,r,ex){ return [tx('t1',{h:fmt(p.h),g:fmt(p.g),T:fmt(r.T),v:fmt(r.v)}), tx('t2',{g:fmt(p.g),d1:fmt(p.g/2),d2:fmt(p.g*2),d3:fmt(p.g*4.5)}), tx('t3'), tx('t4.'+ex.id,{v:fmt(r.v),h:fmt(p.h)})]; },
draw(c,W,H,p,r,t,ex){
  const dark=ex.id==='moon'; if(dark){ c.fillStyle='#05070f'; c.fillRect(0,0,W,H); c.fillStyle='#fff'; for(let i=0;i<40;i++) c.fillRect((i*7919)%600,(i*104729)%330,2,2); } else sky(c,W,H);
  const done=t>=999, ytop=90, yg=470, sc=(yg-ytop)/p.h, Ta=clamp(r.T,1.2,4), loop=Ta+1.5, s=done?1:clamp((t%loop)/Ta,0,1), tau=s*r.T, Y=tt=>ytop+0.5*p.g*tt*tt*sc, ink=dark?'#eef1ff':THEME.ink;
  // ground and setting
  c.fillStyle=dark?'#9e9e9e':ex.id==='skydiver'?'#66bb6a':ex.id==='tube'?'#795548':'#8bc34a'; c.fillRect(0,yg,600,H-yg);
  if(dark){ c.fillStyle='#757575'; [[90,500,30],[400,495,20],[520,510,14]].forEach(([x,y,R])=>{ c.beginPath(); c.ellipse(x,y,R,R*0.35,0,0,7); c.fill(); }); }
  let cx=300;
  if(ex.id==='balcony'){
    c.fillStyle='#b0bec5'; c.fillRect(60,ytop-30,170,yg-ytop+30); c.fillStyle='#78909c'; for(let y=ytop+20;y<yg-20;y+=56) for(let x=78;x<220;x+=50) c.fillRect(x,y,30,34);
    c.fillStyle='#546e7a'; c.fillRect(220,ytop+16,70,8); c.strokeStyle='#546e7a'; c.lineWidth=3; for(let x=224;x<290;x+=12){ c.beginPath(); c.moveTo(x,ytop+16); c.lineTo(x,ytop-14); c.stroke(); } c.beginPath(); c.moveTo(220,ytop-14); c.lineTo(290,ytop-14); c.stroke();
    person(c,245,ytop+16,0.9,'#ef6c00'); cx=320;
  } else if(ex.id==='tube'){
    c.fillStyle='rgba(178,235,242,0.25)'; rr(c,230,ytop-30,150,yg-ytop+30,20); c.fill(); c.strokeStyle='#4dd0e1'; c.lineWidth=3; rr(c,230,ytop-30,150,yg-ytop+30,20); c.stroke();
    c.fillStyle='#455a64'; c.fillRect(220,yg-6,170,12); c.fillRect(290,ytop-50,30,22); label(c,tx('c.vac'),305,ytop-64,THEME.vel,14); cx=270;
  } else if(ex.id==='skydiver'){
    const cl=done?0:(t*40)%540; c.fillStyle='rgba(255,255,255,0.8)'; [[90,120],[460,300],[150,420],[500,60]].forEach(([x,y])=>{ const yy=((y-cl)%540+540)%540; c.beginPath(); c.ellipse(x,yy,50,16,0,0,7); c.fill(); });
    c.fillStyle='#eceff1'; rr(c,170,ytop-46,160,26,12); c.fill(); c.fillRect(230,ytop-60,40,16);
  } else {
    person(c,200,yg,1.2,'#eceff1'); c.fillStyle='#eceff1'; c.beginPath(); c.arc(203,yg-96,13,0,7); c.fill(); c.fillStyle='#4fc3f7'; c.fillRect(197,yg-100,12,6); cx=290;
  }
  // height ruler
  const st=[0.5,1,2,5,10,20,50,100].find(v=>p.h/v<=8)||100;
  c.strokeStyle=dark?'#bdbdbd':THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(450,ytop); c.lineTo(450,yg); c.stroke();
  c.save(); c.font='700 12px '+CF; c.fillStyle=dark?'#e0e0e0':THEME.muted; c.textAlign='left'; c.textBaseline='middle';
  for(let v=0;v<=p.h+1e-9;v+=st){ const y=ytop+v*sc; c.beginPath(); c.moveTo(444,y); c.lineTo(456,y); c.stroke(); c.fillText(fmt(v)+' m',462,y); } c.restore();
  // strobe marks every dt seconds
  const n=Math.floor(tau/r.dt+1e-9);
  for(let k=0;k<=n;k++){ const y=Y(k*r.dt); c.globalAlpha=0.35; c.fillStyle=ink; c.beginPath(); c.arc(cx,y,8,0,7); c.fill(); c.globalAlpha=1; c.fillStyle=THEME.gold; c.fillRect(cx+16,y-1,22,2); }
  const oy=Math.min(Y(tau),yg-10);
  if(ex.id==='tube'){ c.fillStyle='#ffca28'; c.beginPath(); c.ellipse(cx,oy,12,5,0,0,7); c.fill(); c.strokeStyle='#ff8f00'; c.lineWidth=2; c.stroke();
    c.save(); c.translate(cx+70,oy); c.rotate(0.5); c.fillStyle='#fafafa'; c.beginPath(); c.ellipse(0,0,24,7,0,0,7); c.fill(); c.strokeStyle='#9e9e9e'; c.lineWidth=1.5; c.beginPath(); c.moveTo(-26,0); c.lineTo(24,0); c.stroke(); c.restore(); }
  else if(ex.id==='skydiver'){ c.save(); c.translate(cx,oy); c.strokeStyle='#e53935'; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(-18,-10); c.lineTo(0,0); c.lineTo(18,-10); c.moveTo(-14,14); c.lineTo(0,4); c.lineTo(14,14); c.moveTo(0,-4); c.lineTo(0,8); c.stroke(); c.fillStyle='#ffcc80'; c.beginPath(); c.arc(0,-12,7,0,7); c.fill(); c.restore(); }
  else if(ex.id==='moon'){ c.fillStyle='#bdbdbd'; c.fillRect(cx-4,oy-14,8,22); c.fillStyle='#616161'; c.fillRect(cx-12,oy-18,24,8);
    c.save(); c.translate(cx+60,oy); c.rotate(0.4); c.fillStyle='#fafafa'; c.beginPath(); c.ellipse(0,0,22,6,0,0,7); c.fill(); c.restore(); }
  else { c.fillStyle='#e53935'; c.beginPath(); c.arc(cx,oy,11,0,7); c.fill(); }
  if(s>0.02&&s<1) arrow(c,cx-40,oy-10,cx-40,oy-10+clamp(18+p.g*tau*1.2,18,90),THEME.vel,null,4);
  label(c,'t = '+fmt(tau,2)+' s · v = '+fmt(p.g*tau)+' m/s',clamp(cx+(ex.id==='tube'?110:90),160,560),clamp(oy,ytop,yg-20),THEME.vel,14,'left');
  label(c,'h = '+fmt(p.h)+' m',395,(ytop+yg)/2,ink,15);
  label(c,tx('c.marks',{dt:fmt(r.dt)}),300,yg+40,ink,14);
  // speed–time graph: a straight line, slope g
  const gx=650, gy2=470, gw=260, gh=200, X=v=>gx+gw*clamp(v/r.T,0,1), V=v=>gy2-gh*clamp(v/(r.v*1.1),0,1);
  c.fillStyle=THEME.panel; rr(c,gx-36,gy2-gh-50,gw+62,gh+92,12); c.fill();
  c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gy2-gh); c.lineTo(gx,gy2); c.lineTo(gx+gw,gy2); c.stroke();
  c.strokeStyle=THEME.path; c.setLineDash([4,4]); c.beginPath(); c.moveTo(X(0),V(0)); c.lineTo(X(r.T),V(r.v)); c.stroke(); c.setLineDash([]);
  c.strokeStyle=THEME.vel; c.lineWidth=4; c.beginPath(); c.moveTo(X(0),V(0)); c.lineTo(X(tau),V(p.g*tau)); c.stroke(); c.fillStyle=THEME.vel; c.beginPath(); c.arc(X(tau),V(p.g*tau),6,0,7); c.fill();
  label(c,tx('c.slope',{g:fmt(p.g)}),gx+gw/2,gy2-gh-26,THEME.gold,14);
  c.save(); c.font='700 12px '+CF; c.fillStyle=THEME.muted; c.textAlign='center'; c.textBaseline='top'; c.fillText(tx('c.time'),gx+gw/2,gy2+8,gw+40); c.textAlign='left'; c.fillText(tx('c.speed'),gx-28,gy2-gh-2,gw); c.restore();
  readout(c,['t = √(2h ÷ g) = '+fmt(r.T)+' s','v = g × t = '+fmt(r.v)+' m/s','g = '+fmt(p.g)+' m/s²'],W-310,12);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{h:fmt(p.h),g:fmt(p.g)}),steps:[`t = √(2h ÷ g) = √(2 × ${fmt(p.h)} ÷ ${fmt(p.g)}) = ${fmt(r.T)} s`,`v = g × t = ${fmt(p.g)} × ${fmt(r.T)} = ${fmt(r.v)} m/s`],ans:tx('a1',{T:fmt(r.T),v:fmt(r.v)})};
  const t2=pick([1,2,3,4]);
  const q2={q:tx('q2',{t:t2}),steps:['h = ½ × g × t²',`h = ½ × 9.8 × ${t2}² = 4.9 × ${t2*t2}`],ans:`h = ${fmt(4.9*t2*t2)} m`};
  const t3=pick([0.5,1.5,2,2.5,3]);
  const q3={q:tx('q3',{t:t3}),steps:['v = u + g × t, u = 0',`v = 9.8 × ${t3}`],ans:`v = ${fmt(9.8*t3)} m/s`};
  const h4=pick([0.81,3.24,7.29,12.96]);
  const q4={q:tx('q4',{h:h4}),steps:['t = √(2h ÷ g)',`t = √(2 × ${h4} ÷ 1.62) = √${fmt(2*h4/1.62)}`],ans:`t = ${fmt(Math.sqrt(2*h4/1.62))} s`};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){
  const take=v=>{ const n=nums.find(n=>!n.kind&&n.v===v); if(n) n.kind='used'; };
  const gm=G_RE.exec(q); let g=x.p.g; if(gm){ g=+gm[1]; setP('g',g); take(g); } else if(x.has(q,x.KW.onmoon||[])) g=1.62;
  const ls=x.byKind('length'); if(ls[0]) setP('h',ls[0].v*ls[0].f);
  const tm=TIME_RE.exec(q); if(tm){ const T=+tm[1]; take(T); if(!ls[0]){ const h=0.5*g*T*T; setP('h',h,tx('und.t',{t:fmt(T),h:fmt(h)})); } }
},
tests:[
  ["en","a ball dropped from a 10 m balcony: how long does it take to fall?","balcony",{"h":10,"g":9.8}],
  ["en","coin and feather dropped together in a 1.5 m vacuum tube","tube",{"h":1.5,"g":9.8}],
  ["en","skydiver in free fall for 3 s before the chute opens","skydiver",{"h":44.1,"g":9.8}],
  ["en","astronaut drops a hammer from 2 m on the Moon","moon",{"h":2,"g":1.62}],
  ["en","now double the height of the free fall","moon",{"h":4}],
  ["es","una pelota cae desde un balcón de 10 m: caída libre","balcony",{"h":10,"g":9.8}],
  ["es","paracaidista en caída libre durante 2 segundos","skydiver",{"h":19.6}],
  ["hi","बालकनी से 10 मीटर नीचे गेंद गिराई, मुक्त पतन में कितना समय","balcony",{"h":10}],
  ["te","స్కైడైవర్ 3 సెకన్ల పాటు స్వేచ్ఛా పతనం","skydiver",{"h":44.1}],
  ["ta","வெற்றிடக் குழாயில் நாணயமும் இறகும் 1.5 மீட்டர் கட்டற்ற வீழ்ச்சி","tube",{"h":1.5}],
  ["kn","ಚಂದ್ರನ ಮೇಲೆ ಗಗನಯಾತ್ರಿ 2 ಮೀಟರ್ ಎತ್ತರದಿಂದ ಸುತ್ತಿಗೆ ಬೀಳಿಸುತ್ತಾನೆ","moon",{"h":2,"g":1.62}]
],
i18n:{
 en:{
  "name":"Free Fall & Acceleration due to g",
  "fsub":"dropped from rest, no air resistance: h = ½ g t², v = g t (g = 9.8 m/s² on Earth)",
  "idea":"Without air resistance every object, heavy or light, speeds up at the same rate g. Its speed grows by g every second, so it covers more distance in each new second.",
  "p.h":"drop height h",
  "ex.balcony":"🏢 Ball dropped from a balcony","ex.tube":"🪶 Coin and feather in a vacuum tube","ex.skydiver":"🪂 Skydiver before the chute opens","ex.moon":"🌕 Dropping a hammer on the Moon",
  "v.h":"drop height h","v.g":"acceleration due to gravity g","v.T":"time to land t","v.v":"landing speed v","v.kmh":"landing speed in km/h","v.avg":"average speed",
  "t1":"From {h} m with g = {g} m/s²: t = √(2h ÷ g) = {T} s, and it lands at v = g t = {v} m/s.",
  "t2":"The speed grows by {g} m/s every second, so the gaps between the marks keep growing: {d1} m in the 1st second, {d2} m after 2 s, {d3} m after 3 s (distance ∝ t²).",
  "t3":"Ask: a heavy ball and a light ball are dropped together from the same height. Which lands first? (Without air both land together: g does not depend on mass.)",
  "t4.balcony":"Never drop anything from a balcony: from {h} m even a small object hits the ground at {v} m/s.",
  "t4.tube":"With the air pumped out of the tube, the feather falls with the coin. In air the feather drifts down slowly because air resistance is large compared with its tiny weight.",
  "t4.skydiver":"Air resistance grows with speed until it balances the weight at about 55 m/s (terminal speed). These no-air numbers ({v} m/s) are close only for the first few seconds.",
  "t4.moon":"On the Moon g is about 1/6 of Earth's and there is no air: a hammer and a feather dropped together land together. From {h} m they land at only {v} m/s.",
  "q1":"On the board: an object is dropped from {h} m where g = {g} m/s². How long does it take to land, and how fast is it going then?",
  "a1":"t = {T} s, v = {v} m/s",
  "q2":"A stone is dropped into a well and hits the water after {t} s. How far down is the water? (g = 9.8 m/s², ignore air)",
  "q3":"A ball is dropped from the top of a tall building. What is its speed after {t} s? (g = 9.8 m/s², ignore air)",
  "q4":"On the Moon (g = 1.62 m/s²) an astronaut drops a tool from {h} m. How long does it take to land?",
  "und.t":"falls for {t} s → h = ½ g t² = {h} m",
  "c.vac":"vacuum: no air","c.marks":"marks every {dt} s","c.slope":"speed rises {g} m/s each second","c.time":"time t (s)","c.speed":"speed v (m/s)"
 },
 es:{
  "name":"Caída libre y aceleración de la gravedad",
  "fsub":"soltado desde el reposo, sin resistencia del aire: h = ½ g t², v = g t (g = 9.8 m/s² en la Tierra)",
  "idea":"Sin resistencia del aire todo objeto, pesado o ligero, acelera al mismo ritmo g. Su rapidez crece g cada segundo, así que en cada nuevo segundo recorre más distancia.",
  "p.h":"altura de caída h",
  "ex.balcony":"🏢 Pelota que cae de un balcón","ex.tube":"🪶 Moneda y pluma en un tubo de vacío","ex.skydiver":"🪂 Paracaidista antes de abrir el paracaídas","ex.moon":"🌕 Soltar un martillo en la Luna",
  "v.h":"altura de caída h","v.g":"aceleración de la gravedad g","v.T":"tiempo de caída t","v.v":"rapidez al llegar v","v.kmh":"rapidez al llegar en km/h","v.avg":"rapidez media",
  "t1":"Desde {h} m con g = {g} m/s²: t = √(2h ÷ g) = {T} s, y llega a v = g t = {v} m/s.",
  "t2":"La rapidez crece {g} m/s cada segundo, así que las marcas se separan cada vez más: {d1} m en el 1.er segundo, {d2} m a los 2 s, {d3} m a los 3 s (distancia ∝ t²).",
  "t3":"Pregunta: se sueltan juntas una pelota pesada y una ligera desde la misma altura. ¿Cuál llega primero? (Sin aire llegan juntas: g no depende de la masa.)",
  "t4.balcony":"Nunca tires nada desde un balcón: desde {h} m hasta un objeto pequeño llega al suelo a {v} m/s.",
  "t4.tube":"Sin aire dentro del tubo, la pluma cae con la moneda. En el aire la pluma baja despacio porque la resistencia del aire es grande comparada con su pequeño peso.",
  "t4.skydiver":"La resistencia del aire crece con la rapidez hasta igualar el peso a unos 55 m/s (velocidad terminal). Estos números sin aire ({v} m/s) solo valen para los primeros segundos.",
  "t4.moon":"En la Luna g es cerca de 1/6 de la terrestre y no hay aire: un martillo y una pluma soltados juntos llegan juntos. Desde {h} m llegan a solo {v} m/s.",
  "q1":"En la pizarra: un objeto se suelta desde {h} m donde g = {g} m/s². ¿Cuánto tarda en llegar al suelo y con qué rapidez llega?",
  "a1":"t = {T} s, v = {v} m/s",
  "q2":"Se deja caer una piedra en un pozo y toca el agua a los {t} s. ¿A qué profundidad está el agua? (g = 9.8 m/s², sin aire)",
  "q3":"Se deja caer una pelota desde lo alto de un edificio. ¿Qué rapidez lleva a los {t} s? (g = 9.8 m/s², sin aire)",
  "q4":"En la Luna (g = 1.62 m/s²) una astronauta suelta una herramienta desde {h} m. ¿Cuánto tarda en llegar al suelo?",
  "und.t":"cae durante {t} s → h = ½ g t² = {h} m",
  "c.vac":"vacío: sin aire","c.marks":"marcas cada {dt} s","c.slope":"la rapidez sube {g} m/s cada segundo","c.time":"tiempo t (s)","c.speed":"rapidez v (m/s)"
 },
 hi:{
  "name":"मुक्त पतन और गुरुत्वीय त्वरण",
  "fsub":"विराम से गिराया गया, वायु प्रतिरोध नहीं: h = ½ g t², v = g t (पृथ्वी पर g = 9.8 m/s²)",
  "idea":"वायु प्रतिरोध न हो तो हर वस्तु, भारी हो या हल्की, एक ही दर g से तेज़ होती है। उसकी चाल हर सेकंड g बढ़ती है, इसलिए हर नए सेकंड में वह अधिक दूरी तय करती है।",
  "p.h":"गिरने की ऊँचाई h",
  "ex.balcony":"🏢 बालकनी से गिराई गेंद","ex.tube":"🪶 निर्वात नली में सिक्का और पंख","ex.skydiver":"🪂 पैराशूट खुलने से पहले स्काइडाइवर","ex.moon":"🌕 चंद्रमा पर हथौड़ा गिराना",
  "v.h":"गिरने की ऊँचाई h","v.g":"गुरुत्वीय त्वरण g","v.T":"ज़मीन तक समय t","v.v":"टकराने की चाल v","v.kmh":"टकराने की चाल km/h में","v.avg":"औसत चाल",
  "t1":"{h} m से, g = {g} m/s² पर: t = √(2h ÷ g) = {T} s, और टकराने की चाल v = g t = {v} m/s।",
  "t2":"चाल हर सेकंड {g} m/s बढ़ती है, इसलिए निशानों के बीच की दूरी बढ़ती जाती है: पहले सेकंड में {d1} m, 2 s में {d2} m, 3 s में {d3} m (दूरी ∝ t²)।",
  "t3":"पूछिए: एक भारी और एक हल्की गेंद एक ही ऊँचाई से साथ गिराई जाती हैं। पहले कौन पहुँचेगी? (वायु न हो तो दोनों साथ: g द्रव्यमान पर निर्भर नहीं करता।)",
  "t4.balcony":"बालकनी से कभी कुछ न गिराएँ: {h} m से छोटी वस्तु भी {v} m/s से ज़मीन पर टकराती है।",
  "t4.tube":"नली से हवा निकाल देने पर पंख सिक्के के साथ ही गिरता है। हवा में पंख धीरे-धीरे उतरता है, क्योंकि उसके बहुत छोटे भार की तुलना में वायु प्रतिरोध बड़ा है।",
  "t4.skydiver":"वायु प्रतिरोध चाल के साथ बढ़ता है और लगभग 55 m/s (सीमांत वेग) पर भार के बराबर हो जाता है। ये बिना-हवा वाले आँकड़े ({v} m/s) केवल पहले कुछ सेकंडों के लिए सही हैं।",
  "t4.moon":"चंद्रमा पर g पृथ्वी का लगभग 1/6 है और वहाँ हवा नहीं है: साथ गिराए गए हथौड़ा और पंख साथ पहुँचते हैं। {h} m से वे केवल {v} m/s से पहुँचते हैं।",
  "q1":"बोर्ड पर: एक वस्तु {h} m से गिराई जाती है जहाँ g = {g} m/s² है। ज़मीन तक पहुँचने में कितना समय लगेगा, और तब उसकी चाल कितनी होगी?",
  "a1":"t = {T} s, v = {v} m/s",
  "q2":"एक पत्थर कुएँ में गिराया जाता है और {t} s बाद पानी से टकराता है। पानी कितनी गहराई पर है? (g = 9.8 m/s², हवा नगण्य)",
  "q3":"एक ऊँची इमारत की छत से गेंद गिराई जाती है। {t} s बाद उसकी चाल कितनी है? (g = 9.8 m/s², हवा नगण्य)",
  "q4":"चंद्रमा पर (g = 1.62 m/s²) एक अंतरिक्ष यात्री {h} m से एक औज़ार गिराती है। ज़मीन तक पहुँचने में कितना समय लगेगा?",
  "und.t":"{t} s तक गिरती है → h = ½ g t² = {h} m",
  "c.vac":"निर्वात: हवा नहीं","c.marks":"हर {dt} s पर निशान","c.slope":"चाल हर सेकंड {g} m/s बढ़ती है","c.time":"समय t (s)","c.speed":"चाल v (m/s)"
 },
 te:{
  "name":"స్వేచ్ఛా పతనం, గురుత్వ త్వరణం",
  "fsub":"నిశ్చల స్థితి నుంచి వదిలినప్పుడు, గాలి నిరోధం లేకుండా: h = ½ g t², v = g t (భూమిపై g = 9.8 m/s²)",
  "idea":"గాలి నిరోధం లేకపోతే బరువైనదైనా తేలికైనదైనా ప్రతి వస్తువూ ఒకే రేటు g తో వేగం పుంజుకుంటుంది. దాని వేగం ప్రతి సెకనుకు g పెరుగుతుంది, కాబట్టి ప్రతి కొత్త సెకనులో ఎక్కువ దూరం పడుతుంది.",
  "p.h":"పడే ఎత్తు h",
  "ex.balcony":"🏢 బాల్కనీ నుంచి వదిలిన బంతి","ex.tube":"🪶 శూన్య నాళికలో నాణెం, ఈక","ex.skydiver":"🪂 పారాచూట్ తెరవక ముందు స్కైడైవర్","ex.moon":"🌕 చంద్రునిపై సుత్తిని వదలడం",
  "v.h":"పడే ఎత్తు h","v.g":"గురుత్వ త్వరణం g","v.T":"నేలను చేరే కాలం t","v.v":"నేలను తాకే వేగం v","v.kmh":"నేలను తాకే వేగం km/h లో","v.avg":"సగటు వేగం",
  "t1":"{h} m నుంచి, g = {g} m/s² వద్ద: t = √(2h ÷ g) = {T} s, నేలను తాకే వేగం v = g t = {v} m/s.",
  "t2":"వేగం ప్రతి సెకనుకు {g} m/s పెరుగుతుంది, కాబట్టి గుర్తుల మధ్య దూరం పెరుగుతూ పోతుంది: 1వ సెకనులో {d1} m, 2 s కు {d2} m, 3 s కు {d3} m (దూరం ∝ t²).",
  "t3":"అడగండి: ఒక బరువైన బంతి, ఒక తేలికైన బంతిని ఒకే ఎత్తు నుంచి కలిపి వదిలారు. ఏది ముందు చేరుతుంది? (గాలి లేకపోతే రెండూ కలిసి: g ద్రవ్యరాశిపై ఆధారపడదు.)",
  "t4.balcony":"బాల్కనీ నుంచి ఎప్పుడూ ఏదీ వదలకండి: {h} m నుంచి చిన్న వస్తువు కూడా {v} m/s వేగంతో నేలను తాకుతుంది.",
  "t4.tube":"నాళికలోంచి గాలి తీసేస్తే ఈక నాణెంతో పాటే పడుతుంది. గాలిలో ఈక నెమ్మదిగా దిగుతుంది, ఎందుకంటే దాని చిన్న భారంతో పోలిస్తే గాలి నిరోధం ఎక్కువ.",
  "t4.skydiver":"గాలి నిరోధం వేగంతో పాటు పెరిగి సుమారు 55 m/s (చరమ వేగం) వద్ద భారానికి సమానమవుతుంది. ఈ గాలి లేని లెక్కలు ({v} m/s) మొదటి కొన్ని సెకన్లకే దగ్గరగా ఉంటాయి.",
  "t4.moon":"చంద్రునిపై g భూమిది సుమారు 1/6, అక్కడ గాలి లేదు: కలిసి వదిలిన సుత్తి, ఈక కలిసే చేరతాయి. {h} m నుంచి అవి కేవలం {v} m/s తో చేరతాయి.",
  "q1":"బోర్డుపై: g = {g} m/s² ఉన్నచోట ఒక వస్తువును {h} m నుంచి వదిలారు. నేలను చేరడానికి ఎంత కాలం పడుతుంది, అప్పుడు వేగం ఎంత?",
  "a1":"t = {T} s, v = {v} m/s",
  "q2":"ఒక రాయిని బావిలో వదిలారు, అది {t} s తర్వాత నీటిని తాకింది. నీరు ఎంత లోతులో ఉంది? (g = 9.8 m/s², గాలిని విస్మరించండి)",
  "q3":"ఎత్తైన భవనం పైనుంచి ఒక బంతిని వదిలారు. {t} s తర్వాత దాని వేగం ఎంత? (g = 9.8 m/s², గాలిని విస్మరించండి)",
  "q4":"చంద్రునిపై (g = 1.62 m/s²) ఒక వ్యోమగామి {h} m నుంచి ఒక పనిముట్టును వదిలింది. అది నేలను చేరడానికి ఎంత కాలం పడుతుంది?",
  "und.t":"{t} s పాటు పడుతుంది → h = ½ g t² = {h} m",
  "c.vac":"శూన్యం: గాలి లేదు","c.marks":"ప్రతి {dt} s కు గుర్తు","c.slope":"వేగం ప్రతి సెకనుకు {g} m/s పెరుగుతుంది","c.time":"కాలం t (s)","c.speed":"వేగం v (m/s)"
 },
 ta:{
  "name":"கட்டற்ற வீழ்ச்சியும் ஈர்ப்பு முடுக்கமும்",
  "fsub":"ஓய்வு நிலையிலிருந்து விடப்பட்டு, காற்றுத் தடை இல்லாமல்: h = ½ g t², v = g t (பூமியில் g = 9.8 m/s²)",
  "idea":"காற்றுத் தடை இல்லையெனில் கனமானதோ இலேசானதோ ஒவ்வொரு பொருளும் ஒரே வீதம் g இல் வேகமெடுக்கிறது. அதன் வேகம் ஒவ்வொரு வினாடியும் g அளவு கூடுவதால், ஒவ்வொரு புதிய வினாடியிலும் அதிகத் தொலைவு விழுகிறது.",
  "p.h":"விழும் உயரம் h",
  "ex.balcony":"🏢 பால்கனியிலிருந்து விடப்பட்ட பந்து","ex.tube":"🪶 வெற்றிடக் குழாயில் நாணயமும் இறகும்","ex.skydiver":"🪂 வான்குடை திறக்கும் முன் ஸ்கைடைவர்","ex.moon":"🌕 நிலவில் சுத்தியை விடுதல்",
  "v.h":"விழும் உயரம் h","v.g":"ஈர்ப்பு முடுக்கம் g","v.T":"தரையை அடையும் நேரம் t","v.v":"தரையைத் தொடும் வேகம் v","v.kmh":"தரையைத் தொடும் வேகம் km/h இல்","v.avg":"சராசரி வேகம்",
  "t1":"{h} m இலிருந்து, g = {g} m/s² இல்: t = √(2h ÷ g) = {T} s, தரையைத் தொடும் வேகம் v = g t = {v} m/s.",
  "t2":"வேகம் ஒவ்வொரு வினாடியும் {g} m/s கூடுகிறது, எனவே குறிகளுக்கு இடையேயான இடைவெளி கூடிக்கொண்டே போகும்: 1ஆம் வினாடியில் {d1} m, 2 s இல் {d2} m, 3 s இல் {d3} m (தொலைவு ∝ t²).",
  "t3":"கேளுங்கள்: ஒரு கனமான பந்தும் ஓர் இலேசான பந்தும் ஒரே உயரத்திலிருந்து சேர்ந்து விடப்படுகின்றன. எது முதலில் தரையை அடையும்? (காற்று இல்லையெனில் இரண்டும் சேர்ந்தே: g நிறையைச் சார்ந்தது அல்ல.)",
  "t4.balcony":"பால்கனியிலிருந்து எதையும் ஒருபோதும் போடாதீர்கள்: {h} m இலிருந்து சிறிய பொருளும் {v} m/s வேகத்தில் தரையைத் தாக்கும்.",
  "t4.tube":"குழாயிலிருந்து காற்றை வெளியேற்றினால் இறகு நாணயத்துடன் சேர்ந்தே விழுகிறது. காற்றில் இறகு மெதுவாக இறங்குகிறது, ஏனெனில் அதன் மிகச் சிறிய எடையுடன் ஒப்பிடக் காற்றுத் தடை பெரியது.",
  "t4.skydiver":"காற்றுத் தடை வேகத்துடன் கூடி, சுமார் 55 m/s (முற்று வேகம்) இல் எடைக்குச் சமமாகிறது. இந்தக் காற்றில்லாக் கணக்குகள் ({v} m/s) முதல் சில வினாடிகளுக்கு மட்டுமே பொருந்தும்.",
  "t4.moon":"நிலவில் g பூமியினதில் சுமார் 1/6, அங்கே காற்று இல்லை: சேர்ந்து விடப்பட்ட சுத்தியும் இறகும் சேர்ந்தே தரையை அடைகின்றன. {h} m இலிருந்து அவை வெறும் {v} m/s வேகத்தில் அடைகின்றன.",
  "q1":"பலகையில்: g = {g} m/s² உள்ள இடத்தில் ஒரு பொருள் {h} m இலிருந்து விடப்படுகிறது. தரையை அடைய எவ்வளவு நேரம் ஆகும், அப்போது அதன் வேகம் என்ன?",
  "a1":"t = {T} s, v = {v} m/s",
  "q2":"ஒரு கல் கிணற்றில் போடப்படுகிறது, {t} s இல் நீரைத் தொடுகிறது. நீர் எவ்வளவு ஆழத்தில் உள்ளது? (g = 9.8 m/s², காற்றைப் புறக்கணிக்கவும்)",
  "q3":"உயரமான கட்டடத்தின் மேலிருந்து ஒரு பந்து விடப்படுகிறது. {t} s இல் அதன் வேகம் என்ன? (g = 9.8 m/s², காற்றைப் புறக்கணிக்கவும்)",
  "q4":"நிலவில் (g = 1.62 m/s²) ஒரு விண்வெளி வீராங்கனை {h} m இலிருந்து ஒரு கருவியை விடுகிறார். தரையை அடைய எவ்வளவு நேரம் ஆகும்?",
  "und.t":"{t} s விழுகிறது → h = ½ g t² = {h} m",
  "c.vac":"வெற்றிடம்: காற்று இல்லை","c.marks":"ஒவ்வொரு {dt} s க்கும் குறி","c.slope":"வேகம் வினாடிக்கு {g} m/s கூடுகிறது","c.time":"நேரம் t (s)","c.speed":"வேகம் v (m/s)"
 },
 kn:{
  "name":"ಮುಕ್ತ ಪತನ ಮತ್ತು ಗುರುತ್ವ ವೇಗೋತ್ಕರ್ಷ",
  "fsub":"ನಿಶ್ಚಲ ಸ್ಥಿತಿಯಿಂದ ಬಿಟ್ಟಾಗ, ಗಾಳಿಯ ರೋಧ ಇಲ್ಲದೆ: h = ½ g t², v = g t (ಭೂಮಿಯಲ್ಲಿ g = 9.8 m/s²)",
  "idea":"ಗಾಳಿಯ ರೋಧ ಇಲ್ಲದಿದ್ದರೆ ಭಾರವಾದದ್ದಾಗಲಿ ಹಗುರವಾದದ್ದಾಗಲಿ ಪ್ರತಿ ವಸ್ತುವೂ ಒಂದೇ ದರ g ಯಲ್ಲಿ ವೇಗ ಪಡೆಯುತ್ತದೆ. ಅದರ ವೇಗ ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ g ಹೆಚ್ಚುತ್ತದೆ, ಆದ್ದರಿಂದ ಪ್ರತಿ ಹೊಸ ಸೆಕೆಂಡಿನಲ್ಲಿ ಹೆಚ್ಚು ದೂರ ಬೀಳುತ್ತದೆ.",
  "p.h":"ಬೀಳುವ ಎತ್ತರ h",
  "ex.balcony":"🏢 ಬಾಲ್ಕನಿಯಿಂದ ಬಿಟ್ಟ ಚೆಂಡು","ex.tube":"🪶 ನಿರ್ವಾತ ನಳಿಕೆಯಲ್ಲಿ ನಾಣ್ಯ ಮತ್ತು ಪುಕ್ಕ","ex.skydiver":"🪂 ಪ್ಯಾರಾಚೂಟ್ ತೆರೆಯುವ ಮೊದಲು ಸ್ಕೈಡೈವರ್","ex.moon":"🌕 ಚಂದ್ರನ ಮೇಲೆ ಸುತ್ತಿಗೆ ಬಿಡುವುದು",
  "v.h":"ಬೀಳುವ ಎತ್ತರ h","v.g":"ಗುರುತ್ವ ವೇಗೋತ್ಕರ್ಷ g","v.T":"ನೆಲ ತಲುಪುವ ಸಮಯ t","v.v":"ನೆಲ ತಾಕುವ ವೇಗ v","v.kmh":"ನೆಲ ತಾಕುವ ವೇಗ km/h ನಲ್ಲಿ","v.avg":"ಸರಾಸರಿ ವೇಗ",
  "t1":"{h} m ನಿಂದ, g = {g} m/s² ನಲ್ಲಿ: t = √(2h ÷ g) = {T} s, ನೆಲ ತಾಕುವ ವೇಗ v = g t = {v} m/s.",
  "t2":"ವೇಗ ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ {g} m/s ಹೆಚ್ಚುತ್ತದೆ, ಆದ್ದರಿಂದ ಗುರುತುಗಳ ನಡುವಿನ ಅಂತರ ಹೆಚ್ಚುತ್ತಲೇ ಹೋಗುತ್ತದೆ: 1ನೇ ಸೆಕೆಂಡಿನಲ್ಲಿ {d1} m, 2 s ಗೆ {d2} m, 3 s ಗೆ {d3} m (ದೂರ ∝ t²).",
  "t3":"ಕೇಳಿ: ಒಂದು ಭಾರದ ಚೆಂಡು ಮತ್ತು ಒಂದು ಹಗುರ ಚೆಂಡನ್ನು ಒಂದೇ ಎತ್ತರದಿಂದ ಒಟ್ಟಿಗೆ ಬಿಡಲಾಗಿದೆ. ಯಾವುದು ಮೊದಲು ತಲುಪುತ್ತದೆ? (ಗಾಳಿ ಇಲ್ಲದಿದ್ದರೆ ಎರಡೂ ಒಟ್ಟಿಗೆ: g ದ್ರವ್ಯರಾಶಿಯನ್ನು ಅವಲಂಬಿಸುವುದಿಲ್ಲ.)",
  "t4.balcony":"ಬಾಲ್ಕನಿಯಿಂದ ಎಂದಿಗೂ ಏನನ್ನೂ ಬೀಳಿಸಬೇಡಿ: {h} m ನಿಂದ ಸಣ್ಣ ವಸ್ತುವೂ {v} m/s ವೇಗದಲ್ಲಿ ನೆಲಕ್ಕೆ ಅಪ್ಪಳಿಸುತ್ತದೆ.",
  "t4.tube":"ನಳಿಕೆಯಿಂದ ಗಾಳಿ ತೆಗೆದರೆ ಪುಕ್ಕ ನಾಣ್ಯದೊಂದಿಗೇ ಬೀಳುತ್ತದೆ. ಗಾಳಿಯಲ್ಲಿ ಪುಕ್ಕ ನಿಧಾನವಾಗಿ ಇಳಿಯುತ್ತದೆ, ಏಕೆಂದರೆ ಅದರ ಅತಿ ಸಣ್ಣ ತೂಕಕ್ಕೆ ಹೋಲಿಸಿದರೆ ಗಾಳಿಯ ರೋಧ ದೊಡ್ಡದು.",
  "t4.skydiver":"ಗಾಳಿಯ ರೋಧ ವೇಗದೊಂದಿಗೆ ಹೆಚ್ಚಿ ಸುಮಾರು 55 m/s (ಅಂತಿಮ ವೇಗ) ನಲ್ಲಿ ತೂಕಕ್ಕೆ ಸಮವಾಗುತ್ತದೆ. ಈ ಗಾಳಿ ಇಲ್ಲದ ಲೆಕ್ಕಗಳು ({v} m/s) ಮೊದಲ ಕೆಲವು ಸೆಕೆಂಡುಗಳಿಗೆ ಮಾತ್ರ ಹತ್ತಿರ.",
  "t4.moon":"ಚಂದ್ರನಲ್ಲಿ g ಭೂಮಿಯದರ ಸುಮಾರು 1/6, ಅಲ್ಲಿ ಗಾಳಿ ಇಲ್ಲ: ಒಟ್ಟಿಗೆ ಬಿಟ್ಟ ಸುತ್ತಿಗೆ ಮತ್ತು ಪುಕ್ಕ ಒಟ್ಟಿಗೇ ತಲುಪುತ್ತವೆ. {h} m ನಿಂದ ಅವು ಕೇವಲ {v} m/s ನಲ್ಲಿ ತಲುಪುತ್ತವೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: g = {g} m/s² ಇರುವಲ್ಲಿ ಒಂದು ವಸ್ತುವನ್ನು {h} m ನಿಂದ ಬಿಡಲಾಗಿದೆ. ನೆಲ ತಲುಪಲು ಎಷ್ಟು ಸಮಯ, ಆಗ ಅದರ ವೇಗ ಎಷ್ಟು?",
  "a1":"t = {T} s, v = {v} m/s",
  "q2":"ಒಂದು ಕಲ್ಲನ್ನು ಬಾವಿಗೆ ಬಿಟ್ಟಾಗ ಅದು {t} s ನಂತರ ನೀರನ್ನು ತಾಕುತ್ತದೆ. ನೀರು ಎಷ್ಟು ಆಳದಲ್ಲಿದೆ? (g = 9.8 m/s², ಗಾಳಿ ಕಡೆಗಣಿಸಿ)",
  "q3":"ಎತ್ತರದ ಕಟ್ಟಡದ ಮೇಲಿನಿಂದ ಒಂದು ಚೆಂಡನ್ನು ಬಿಡಲಾಗಿದೆ. {t} s ನಂತರ ಅದರ ವೇಗ ಎಷ್ಟು? (g = 9.8 m/s², ಗಾಳಿ ಕಡೆಗಣಿಸಿ)",
  "q4":"ಚಂದ್ರನ ಮೇಲೆ (g = 1.62 m/s²) ಒಬ್ಬ ಗಗನಯಾತ್ರಿ {h} m ನಿಂದ ಒಂದು ಉಪಕರಣ ಬಿಡುತ್ತಾರೆ. ನೆಲ ತಲುಪಲು ಎಷ್ಟು ಸಮಯ?",
  "und.t":"{t} s ಬೀಳುತ್ತದೆ → h = ½ g t² = {h} m",
  "c.vac":"ನಿರ್ವಾತ: ಗಾಳಿ ಇಲ್ಲ","c.marks":"ಪ್ರತಿ {dt} s ಗೆ ಗುರುತು","c.slope":"ವೇಗ ಸೆಕೆಂಡಿಗೆ {g} m/s ಏರುತ್ತದೆ","c.time":"ಸಮಯ t (s)","c.speed":"ವೇಗ v (m/s)"
 }
},
kw:{
  en:{law:["free fall","freefall","free-fall","falling freely","acceleration due to gravity","dropped","time to fall","takes to fall"],
    ex:{balcony:["balcony","terrace","rooftop"],tube:["vacuum","feather","coin and"],skydiver:["skydiv","parachut","chute"],moon:["astronaut","hammer","lunar surface"]},
    param:{h:["height"],g:["gravity"]},ffb:["free fall","freefall","dropped","vacuum tube","feather","skydiv","time to fall","takes to fall","how long does it take to fall","astronaut drops"],onmoon:["moon"]},
  es:{law:["caída libre","aceleración de la gravedad","se deja caer","dejar caer"],
    ex:{balcony:["balcón","terraza","azotea"],tube:["tubo de vacío","pluma"],skydiver:["paracaidista","paracaídas"],moon:["astronauta","martillo"]},
    param:{h:["altura"],g:["gravedad"]},ffb:["caída libre","se deja caer","dejar caer","tubo de vacío","paracaidista"],onmoon:["luna"]},
  hi:{law:["मुक्त पतन","गुरुत्वीय त्वरण","गुरुत्व के कारण त्वरण"],
    ex:{balcony:["बालकनी","छत से"],tube:["निर्वात"],skydiver:["स्काइडाइवर","पैराशूट"],moon:["अंतरिक्ष यात्री","हथौड़ा","हथौड़े"]},
    param:{h:["ऊँचाई","ऊंचाई"]},ffb:["मुक्त पतन","निर्वात नली","स्काइडाइवर","गिराई","गिराया"],onmoon:["चंद्र","चाँद","चांद"]},
  te:{law:["స్వేచ్ఛా పతనం","స్వేచ్ఛాపతనం","గురుత్వ త్వరణం"],
    ex:{balcony:["బాల్కనీ","డాబా"],tube:["శూన్య నాళిక","ఈక"],skydiver:["స్కైడైవర్","పారాచూట్"],moon:["వ్యోమగామి","సుత్తి"]},
    param:{h:["ఎత్తు"]},ffb:["స్వేచ్ఛా పతన","స్వేచ్ఛాపతన","శూన్య నాళిక","స్కైడైవర్"],onmoon:["చంద్ర"]},
  ta:{law:["கட்டற்ற வீழ்ச்சி","ஈர்ப்பு முடுக்கம்","புவியீர்ப்பு முடுக்கம்"],
    ex:{balcony:["பால்கனி","மொட்டை மாடி"],tube:["வெற்றிட","இறகு"],skydiver:["ஸ்கைடைவர்","வான்குடை","பாராசூட்"],moon:["விண்வெளி வீர","சுத்தி"]},
    param:{h:["உயரம்"]},ffb:["கட்டற்ற வீழ்ச்சி","வெற்றிடக் குழாய்","ஸ்கைடைவர்"],onmoon:["நிலா","நிலவ","சந்திர"]},
  kn:{law:["ಮುಕ್ತ ಪತನ","ಗುರುತ್ವ ವೇಗೋತ್ಕರ್ಷ"],
    ex:{balcony:["ಬಾಲ್ಕನಿ","ತಾರಸಿ"],tube:["ನಿರ್ವಾತ","ಪುಕ್ಕ"],skydiver:["ಸ್ಕೈಡೈವರ್","ಪ್ಯಾರಾಚೂಟ್"],moon:["ಗಗನಯಾತ್ರಿ","ಸುತ್ತಿಗೆ"]},
    param:{h:["ಎತ್ತರ"]},ffb:["ಮುಕ್ತ ಪತನ","ನಿರ್ವಾತ ನಳಿಕೆ","ಸ್ಕೈಡೈವರ್","ಗಗನಯಾತ್ರಿ"],onmoon:["ಚಂದ್ರ"]}
}
});
})(window.TB);
