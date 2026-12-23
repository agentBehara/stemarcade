// The Eye & Vision Defects (lens power) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick}=TB;
const ID='eye', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
// Power P = 1/f (f in metres, P in dioptres D). Myopia: far point F (m) → concave lens P = −1/F.
// Reading at 25 cm with near point N (cm): convex lens 1/f = 1/0.25 − 1/(N/100) → P = 4 − 100/N.
const sg=(x,d)=>(x<-1e-9?'−':x>1e-9?'+':'')+fmt(Math.abs(x),d);
const lensTxt=(P,need)=>need?sg(P,2)+' D ('+tx(P<0?'w.concave':'w.convex')+')':tx('w.none');
TB.topic({
id:ID, subj:'bio', ord:23, short:'P = 1/f',
hint:[],
route:[{kw:'vis',s:8}],   // myopia / near point / dioptre / spectacles words: the eye, not Lenses & Mirrors
formula:'P = 1 ÷ f',
params:{ F:{l:'p.F',u:'m',min:0.2,max:10,step:0.1}, N:{l:'p.N',u:'cm',min:10,max:300,step:1} },
examples:[   // mode: which defect the scene shows (far = distance vision, near = reading)
  {id:'reading',set:{F:10,N:100},mode:'near'},
  {id:'myopia',set:{F:0.5,N:15},mode:'far'},
  {id:'cataract',set:{F:10,N:67},mode:'near'},
  {id:'camera',set:{F:10,N:25},mode:'far'}
],
calc(p){ const Pd=-1/p.F, Pn=4-100/p.N;
  return {Pd,fd:-p.F*100,Pn,fn:Math.abs(Pn)>1e-9?100/Pn:Infinity,needD:Pd<-0.2,needN:Pn>0.2}; },
vals(p,r,ex){ return [[tx('v.F'),fmt(p.F)+' m'],[tx('v.N'),fmt(p.N)+' cm'],[tx('v.Pd'),lensTxt(r.Pd,r.needD)],[tx('v.fd'),r.needD?'f = '+sg(r.fd/100,2)+' m':'—'],
  [tx('v.Pn'),lensTxt(r.Pn,r.needN)],[tx('v.fn'),r.needN?'f = '+sg(r.fn/100,2)+' m':'—']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], S=(k,v)=>tx('sw.'+k,v), id=['reading','myopia','cataract','camera'].includes(ex.id)?ex.id:'reading';
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages).
  out.push(S('ex_'+id)+' '+S('board',{f:fmt(p.F),n:fmt(p.N)}));
  out.push(S('idea'));
  out.push(r.needD?S('far',{f:fmt(p.F),pd:sg(r.Pd,2)}):S('farOk',{f:fmt(p.F)}));
  out.push(r.needN?S('near',{nm:fmt(p.N/100,2),inv:fmt(100/p.N,2),pn:sg(r.Pn,2)}):S('nearOk',{n:fmt(p.N)}));
  out.push(S('end_'+id)+(id==='myopia'||id==='cataract'?'':' '+S('doc')));
  out.push(S(ex.mode==='near'?'tryN':'tryF'));
  return out; },
talk(p,r,ex){ return [r.needD?tx('t1',{F:fmt(p.F),P:sg(r.Pd,2)}):tx('t1ok',{F:fmt(p.F)}), r.needN?tx('t2',{N:fmt(p.N),n:fmt(p.N/100,2),P:sg(r.Pn,2)}):tx('t2ok',{N:fmt(p.N)}), tx('t3.'+ex.id), tx('t4'),tx('dt1')]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, near=ex.mode==='near', fin=t>=999, cyc=fin?7.9:(t%8), withG=cyc>=4, prog=fin?1:clamp((cyc%4)/1.6,0,1);
  const need=near?r.needN:r.needD, P=near?r.Pn:r.Pd, showG=withG&&need;
  // the room: home (reading), classroom (myopia), eye clinic (cataract), studio (camera)
  sky(c,W,H,{reading:'#f3e0c7',myopia:'#d9ead3',cataract:'#dff1fb',camera:'#e3e0f0'}[id],{reading:'#e8cfae',myopia:'#bcd8b7',cataract:'#c5e4f5',camera:'#cbc6e2'}[id]);
  c.fillStyle='rgba(0,0,0,0.08)'; c.fillRect(0,470,W,70);
  const Y=300, xL=540, xR=770, xS=430, xo=near?170:60;
  if(id==='myopia'){ c.fillStyle='#2e5d3a'; rr(c,20,215,70,95,6); c.fill(); c.strokeStyle='#8d6e63'; c.lineWidth=4; c.stroke(); c.fillStyle='#fff'; c.font='800 22px '+CF; c.textAlign='center'; c.fillText('E',55,250); c.font='800 13px '+CF; c.fillText('F P',55,272); c.fillText('T O Z',55,292); }
  else if(id==='camera'){ c.fillStyle='#2e7d32'; c.beginPath(); c.moveTo(25,330); c.lineTo(55,240); c.lineTo(85,330); c.fill(); c.fillStyle='#6d4c41'; c.fillRect(50,330,10,30); }
  else { c.fillStyle=id==='cataract'?'#1565c0':'#c62828'; rr(c,xo-26,Y-38,24,76,3); c.fill(); c.fillStyle='#fff'; rr(c,xo-6,Y-38,30,76,3); c.fill(); c.fillStyle='#555'; for(let i=0;i<6;i++) c.fillRect(xo-1,Y-28+i*11,20,3); }
  if(id==='cataract'){ c.fillStyle='#e53935'; c.fillRect(884,180,12,40); c.fillRect(870,194,40,12); }
  // the eye
  c.fillStyle='#fafafa'; c.strokeStyle='#90a4ae'; c.lineWidth=4; c.beginPath(); c.arc(655,Y,130,0,7); c.fill(); c.stroke();
  c.strokeStyle='#e57373'; c.lineWidth=7; c.beginPath(); c.arc(655,Y,124,-0.75,0.75); c.stroke();
  c.fillStyle='#5d4037'; c.fillRect(522,Y-62,10,40); c.fillRect(522,Y+22,10,40);
  const cloudy=id==='cataract'&&!withG;
  c.fillStyle=cloudy?'rgba(176,176,176,0.95)':'rgba(129,212,250,0.75)'; c.beginPath(); c.ellipse(xL,Y,14,34,0,0,7); c.fill(); c.strokeStyle='#0277bd'; c.lineWidth=2; c.stroke();
  if(cloudy){ c.fillStyle='rgba(255,255,255,0.8)'; for(let i=0;i<7;i++){ c.beginPath(); c.arc(xL-6+((i*7)%13),Y-24+i*8+Math.sin(t*2+i)*2,3,0,7); c.fill(); } }
  // spectacle lens
  if(showG){ c.fillStyle='rgba(144,202,249,0.55)'; c.strokeStyle='#1565c0'; c.lineWidth=3; c.beginPath();
    if(P<0){ c.moveTo(xS-14,Y-60); c.lineTo(xS+14,Y-60); c.quadraticCurveTo(xS+4,Y,xS+14,Y+60); c.lineTo(xS-14,Y+60); c.quadraticCurveTo(xS-4,Y,xS-14,Y-60); }
    else { c.moveTo(xS,Y-60); c.quadraticCurveTo(xS+22,Y,xS,Y+60); c.quadraticCurveTo(xS-22,Y,xS,Y-60); }
    c.closePath(); c.fill(); c.stroke(); }
  // rays: without glasses the image lands in front of (myopia) or behind (long sight) the retina; with the right lens it lands on it
  const off=clamp(30*Math.abs(P),0,150), xf=!need||showG?xR:near?xR+off:xR-off, hs=[-48,-22,22,48];
  c.save(); c.beginPath(); c.rect(0,0,xo+prog*(xR+40-xo),H); c.clip();
  c.strokeStyle=cloudy?'rgba(255,152,0,0.5)':THEME.fric; c.lineWidth=2.5;
  hs.forEach(h=>{ c.beginPath();
    if(near){ c.moveTo(xo+24,Y); if(showG){ c.lineTo(xS,Y+h*0.62); } c.lineTo(xL,Y+h); }
    else { c.moveTo(xo+40,Y+h); if(showG){ c.lineTo(xS,Y+h); c.lineTo(xL,Y+h*1.18); } else c.lineTo(xL,Y+h*(showG?1.18:1)); }
    const hh=showG&&!near?h*1.18:h, k=(xR-xL)/(xf-xL); c.lineTo(xR,Y+hh*(1-k)); c.stroke();
    if(xf>xR){ c.setLineDash([5,5]); c.beginPath(); c.moveTo(xR,Y+hh*(1-k)); c.lineTo(xf,Y); c.stroke(); c.setLineDash([]); } });
  c.restore();
  if(prog>=1){ c.fillStyle=THEME.gold; c.strokeStyle='#5d4037'; c.lineWidth=1.5; c.beginPath(); c.arc(xf,Y,7,0,7); c.fill(); c.stroke(); }
  label(c,tx('c.retina'),xR+30,Y-150,THEME.force,14);
  label(c,tx('c.ex.'+id),240,30,THEME.ink,17);
  const st=id==='cataract'?tx(withG?'c.after':'c.before'):tx(withG?'c.with':'c.without');
  label(c,st+' · '+tx(!need||showG?'c.sharp':'c.blur'),240,66,!need||showG?THEME.good:THEME.force,15);
  if(cloudy) label(c,tx('c.cloudy'),xL,Y+92,THEME.muted,13);
  if(id==='cataract') label(c,tx('c.doc'),240,102,THEME.vel,13);
  if(id==='camera'){ c.fillStyle='#37474f'; rr(c,60,400,190,80,10); c.fill(); c.fillStyle='#90caf9'; c.beginPath(); c.ellipse(110,440,9,28,0,0,7); c.fill(); c.fillStyle='#ef5350'; c.fillRect(226,412,6,56);
    c.strokeStyle='#ffcc80'; c.lineWidth=1.5; [-18,18].forEach(h=>{ c.beginPath(); c.moveTo(66,440+h); c.lineTo(110,440+h); c.lineTo(229,440); c.stroke(); }); label(c,tx('c.sensor'),155,382,THEME.ink,13); }
  readout(c,['P = 1 ÷ f',r.needD?tx('c.Pd',{P:sg(r.Pd,2)}):tx('c.Pd0'),r.needN?tx('c.Pn',{P:sg(r.Pn,2)}):tx('c.Pn0')],660,12);
  label(c,tx('c.F',{F:fmt(p.F)}),390,505,THEME.ink,14,'right'); label(c,tx('c.N',{N:fmt(p.N)}),410,505,THEME.ink,14,'left');
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{F:fmt(p.F),N:fmt(p.N)}),steps:[`P = −1 ÷ ${fmt(p.F)} = ${sg(r.Pd,2)} D`,`P = 1 ÷ 0.25 − 1 ÷ ${fmt(p.N/100,2)} = 4 − ${fmt(100/p.N,2)} = ${sg(r.Pn,2)} D`,tx('s1c')],
    ans:tx('a1',{d:lensTxt(r.Pd,r.needD),n:lensTxt(r.Pn,r.needN)})};
  const F2=pick([0.25,0.4,0.5,0.8,1,2]), P2=-1/F2;
  const q2={q:tx('q2',{F:fmt(F2)}),steps:[tx('s2a'),`P = −1 ÷ ${fmt(F2)} = ${sg(P2,2)} D`],ans:tx('a2',{P:sg(P2,2),f:fmt(F2*100)})};
  const N3=pick([40,50,100,200]), P3=4-100/N3;
  const q3={q:tx('q3',{N:N3}),steps:[tx('s3a'),`P = 1 ÷ 0.25 − 1 ÷ ${fmt(N3/100,2)} = 4 − ${fmt(100/N3,2)} = ${sg(P3,2)} D`],ans:tx('a3',{P:sg(P3,2)})};
  const P4=pick([2,2.5,4,1.25,-0.5,-2,-4]), f4=100/P4;
  const q4={q:tx('q4',{P:sg(P4,2)}),steps:['f = 1 ÷ P = 1 ÷ ('+sg(P4,2)+') = '+sg(f4/100,3)+' m',tx(P4<0?'s4n':'s4p')],ans:tx('a4',{f:sg(f4),k:tx(P4<0?'w.concave':'w.convex')})};
  const QZ=(n,c)=>{ const i=pick(Array.from({length:c},(_,j)=>j)); return {q:tx('qz'+n,{x:tx('qz'+n+'.k'+i)}),steps:[tx('sz'+n),tx('qz'+n+'.a'+i)],ans:tx('qz'+n+'.a'+i)}; };
  return [cur,q2,q3,q4,QZ(1,6)];
},
parse(q,nums,setP,x){
  const low=x.raw.toLowerCase(), K=x.KW, aft=n=>low.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim().slice(0,14), bef=n=>low.slice(Math.max(0,n.at-30),n.at);
  // dioptres: "-2 D", "+2.5 dioptres"
  const re=/([+\-−]?)\s?(\d+(?:\.\d+)?)\s*(d\b|dioptr|diopter|dioptría|डायोप्टर|డయాప్టర్|டையாப்டர்|ಡಯಾಪ್ಟರ್)/g; let m;
  while((m=re.exec(low))){ const v=(m[1]==='-'||m[1]==='−'?-1:1)*(+m[2]); const n=nums.find(n=>!n.kind&&Math.abs(n.v)===+m[2]); if(n) n.kind='used';
    if(v<0) setP('F',-1/v,tx('und.d',{P:sg(v,2),w:tx('p.F'),x:fmt(-1/v,2)+' m'})); else if(v<4) setP('N',100/(4-v),tx('und.d',{P:sg(v,2),w:tx('p.N'),x:fmt(100/(4-v),0)+' cm'})); }
  const isNear=n=>x.has(bef(n),K.nearw), isFar=n=>x.has(bef(n),K.farw);
  nums.forEach(n=>{ if(n.kind==='length'){ const v=n.v*n.f; if(isNear(n)) setP('N',v*100); else setP('F',v); n.kind='used'; } });
  nums.forEach(n=>{ if(n.kind) return; if((K.cmw||[]).some(w=>aft(n).startsWith(w))){ if(isFar(n)) setP('F',n.v/100); else setP('N',n.v); n.kind='used'; } });
},
tests:[
  ["en","a student with myopia sees clearly only up to 0.5 m: power of the spectacle lens","myopia",{"F":0.5}],
  ["en","grandmother's near point is 100 cm: power of her reading glasses in dioptres","reading",{"N":100}],
  ["en","cataract: cloudy eye lens; after surgery the near point is 67 cm, reading glasses","cataract",{"N":67}],
  ["en","how is the eye like a camera? retina and sensor, far point 10 m","camera",{"F":10}],
  ["en","short-sighted student needs a -2 D lens","myopia",{"F":0.5}],
  ["es","miopía: un alumno ve claro solo hasta 2 m, potencia de la lente en dioptrías","myopia",{"F":2}],
  ["es","gafas de lectura para la abuela: punto próximo 100 cm","reading",{"N":100}],
  ["hi","निकट दृष्टि दोष: छात्र 0.5 मीटर तक ही साफ़ देख पाता है, चश्मे की क्षमता","myopia",{"F":0.5}],
  ["hi","मोतियाबिंद: ऑपरेशन के बाद निकट बिंदु 67 सेमी, पढ़ने का चश्मा","cataract",{"N":67}],
  ["te","హ్రస్వ దృష్టి: విద్యార్థి 1 మీటర్ వరకే స్పష్టంగా చూడగలడు, కళ్ళద్దాల సామర్థ్యం","myopia",{"F":1}],
  ["ta","கிட்டப்பார்வை: மாணவர் 2 மீட்டர் வரை மட்டுமே தெளிவாகப் பார்க்கிறார், மூக்குக் கண்ணாடி திறன்","myopia",{"F":2}],
  ["ta","கண்ணும் கேமராவும்: விழித்திரை, சேய்மைப் புள்ளி 10 மீட்டர்","camera",{"F":10}],
  ["kn","ಓದುವ ಕನ್ನಡಕ: ಅಜ್ಜಿಯ ಸಮೀಪ ಬಿಂದು 100 ಸೆಂ.ಮೀ","reading",{"N":100}]
],
i18n:{
 en:{
   "sw.ex_reading":"A grandparent holds a book far away to read it.","sw.ex_myopia":"A student squints to read the board.","sw.ex_cataract":"At an eye clinic, a patient's eye lens has turned cloudy (a cataract).","sw.ex_camera":"We compare an eye with a camera.","sw.board":"This eye sees clearly no farther than {f} m (its far point) and no closer than {n} cm (its near point).","sw.idea":"The eye's lens bends light to make a sharp picture on the <b>retina</b>, the screen at the back. Glasses add a lens to fix the focus. Lens strength is in <b>dioptres</b> (D).","sw.far":"Far things look blurred (short sight). A <b>concave</b> lens (thinner in the middle) fixes it: −1 ÷ {f} = <b>{pd} D</b>.","sw.farOk":"Far point {f} m: far things are sharp, so no lens is needed for distance.","sw.near":"To read at 25 cm (0.25 m), a <b>convex</b> lens (thicker in the middle) is needed: 1 ÷ 0.25 − 1 ÷ {nm} = 4 − {inv} = <b>{pn} D</b>.","sw.nearOk":"Near point {n} cm: this eye can read at 25 cm, so no reading lens is needed.","sw.end_reading":"After about 40, the eye's lens gets stiffer, so many people need reading glasses.","sw.end_myopia":"Only an eye test can give the right power: a student who squints should see an eye doctor.","sw.end_cataract":"Glasses cannot clear a cloudy lens; an eye doctor treats it, often with a new clear lens.","sw.end_camera":"Both make an upside-down picture at the back. A camera moves its lens; the eye changes its lens shape.","sw.doc":"Any change in vision is a reason to see an eye doctor.","sw.tryN":"Try it: move the \"near point\" slider and watch the reading lens power and the blurred or sharp label change.","sw.tryF":"Try it: move the \"far point\" slider below 5 m and watch the picture go from sharp to blurred until glasses fix it.",
  "dt1":"Structure of the eye: three layers — sclera with the clear cornea in front; choroid with the iris (its pupil controls the light) and ciliary body that changes the lens; retina with rods (dim light) and cones (colour, bright light). The fovea gives the sharpest vision; the blind spot, where the optic nerve leaves, has no receptors. Light → retinal changes in rods and cones → nerve impulses → visual cortex of the brain.","qz1":"Which part of the eye {x}?","sz1":"Go from front to back: cornea → aqueous humour → pupil and iris → lens → vitreous humour → retina → optic nerve.","qz1.k0":"controls how much light enters","qz1.a0":"the iris, by changing the size of the pupil","qz1.k1":"sees colours in bright light","qz1.a1":"the cones of the retina","qz1.k2":"works in dim light","qz1.a2":"the rods of the retina","qz1.k3":"gives the sharpest vision","qz1.a3":"the fovea (yellow spot)","qz1.k4":"has no rods or cones","qz1.a4":"the blind spot, where the optic nerve leaves","qz1.k5":"is the clear front window that bends light most","qz1.a5":"the cornea",
  "name":"The Eye & Vision Defects",
  "fsub":"power in dioptres (D), f in metres · myopia: f = −far point · reading: 1/f = 1/0.25 − 1/near point",
  "idea":"The eye's lens focuses light on the retina. In myopia (short sight) far things focus in front of the retina; in long sight close things focus behind it. A lens of the right power P = 1/f moves the image back onto the retina.",
  "p.F":"far point F","p.N":"near point N",
  "ex.reading":"👓 Reading glasses for a grandparent","ex.myopia":"🏫 Myopia in a student","ex.cataract":"🏥 Cataract (see a doctor)","ex.camera":"📷 Eye vs camera",
  "v.F":"far point (farthest clear)","v.N":"near point (closest clear)","v.Pd":"lens for distance","v.fd":"its focal length","v.Pn":"lens for reading at 25 cm","v.fn":"its focal length",
  "w.none":"none needed","w.concave":"concave","w.convex":"convex",
  "c.ex.reading":"Reading a book","c.ex.myopia":"Reading the board","c.ex.cataract":"Eye clinic","c.ex.camera":"Eye and camera",
  "c.without":"without glasses","c.with":"with glasses","c.before":"cloudy lens","c.after":"clear lens + glasses","c.blur":"blurred","c.sharp":"sharp",
  "c.retina":"retina","c.cloudy":"cloudy lens","c.sensor":"sensor ≈ retina","c.doc":"see an eye doctor",
  "c.Pd":"distance lens: {P} D","c.Pd0":"distance: no lens","c.Pn":"reading lens: {P} D","c.Pn0":"reading: no lens",
  "c.F":"far point {F} m","c.N":"near point {N} cm",
  "t1":"Far point {F} m: far light focuses in front of the retina (myopia). A concave lens of P = −1 ÷ F = {P} D fixes it.",
  "t1ok":"Far point {F} m: distant things are sharp, so no lens is needed for distance.",
  "t2":"Near point {N} cm: close print focuses behind the retina. To read at 25 cm: P = 1 ÷ 0.25 − 1 ÷ {n} = {P} D, a convex lens.",
  "t2ok":"Near point {N} cm: this eye can read at 25 cm, so no reading lens is needed.",
  "t3.reading":"After about 40 the eye's lens gets stiffer and the near point moves away (presbyopia), so many people need reading glasses.",
  "t3.myopia":"Myopia often starts in the school years. Only an eye test by an eye doctor or optometrist can give the right power; a student who squints at the board should get one.",
  "t3.cataract":"A cataract makes the eye's own lens cloudy, and glasses cannot clear it. An eye doctor treats it, often by putting in a clear artificial lens; reading glasses may still be needed.",
  "t3.camera":"Both the eye and a camera make a real, upside-down image on the back. A camera moves its lens to focus; the eye changes the shape of its lens instead.",
  "t4":"Ask: why is the lens for myopia concave? It spreads the rays a little, so the eye brings them to the retina. Any change in vision is a reason to see an eye doctor.",
  "q1":"On the board: far point {F} m, near point {N} cm. What lens powers are needed for distance and for reading at 25 cm?",
  "s1c":"negative power = concave lens, positive power = convex lens",
  "a1":"distance: {d}; reading: {n}",
  "q2":"A student with myopia sees clearly only up to {F} m. What is the power of the lens needed?",
  "s2a":"concave lens with f = −far point, P = 1 ÷ f",
  "a2":"P = {P} D (concave, f = −{f} cm)",
  "q3":"A grandparent's near point is {N} cm. What lens power lets them read a book at 25 cm?",
  "s3a":"1/f = 1/0.25 − 1/near point (in metres)",
  "a3":"P = {P} D (convex)",
  "q4":"An eye prescription says {P} D. What is the focal length, and what kind of lens is it?",
  "s4n":"negative power: a concave (diverging) lens, for myopia",
  "s4p":"positive power: a convex (converging) lens, for long sight or reading",
  "a4":"f = {f} cm, {k} lens",
  "und.d":"{P} D → {w} = {x}"
 },
 es:{
   "sw.ex_reading":"La abuela aleja el libro para poder leerlo.","sw.ex_myopia":"Un estudiante entrecierra los ojos para leer la pizarra.","sw.ex_cataract":"En una clínica de ojos, el cristalino de un paciente se ha vuelto turbio (una catarata).","sw.ex_camera":"Comparamos un ojo con una cámara.","sw.board":"Este ojo ve con claridad hasta {f} m como máximo (su punto remoto) y desde {n} cm como mínimo (su punto próximo).","sw.idea":"El cristalino del ojo desvía la luz para formar una imagen nítida en la <b>retina</b>, la pantalla del fondo. Las gafas añaden una lente para corregir el enfoque. La potencia de una lente se mide en <b>dioptrías</b> (D).","sw.far":"Las cosas lejanas se ven borrosas (miopía). Una lente <b>cóncava</b> (más delgada en el centro) lo corrige: −1 ÷ {f} = <b>{pd} D</b>.","sw.farOk":"Punto remoto {f} m: las cosas lejanas se ven nítidas, así que no hace falta lente para lejos.","sw.near":"Para leer a 25 cm (0.25 m) hace falta una lente <b>convexa</b> (más gruesa en el centro): 1 ÷ 0.25 − 1 ÷ {nm} = 4 − {inv} = <b>{pn} D</b>.","sw.nearOk":"Punto próximo {n} cm: este ojo puede leer a 25 cm, así que no hace falta lente para leer.","sw.end_reading":"A partir de los 40 años más o menos, el cristalino se vuelve más rígido, así que mucha gente necesita gafas para leer.","sw.end_myopia":"Solo un examen de la vista puede dar la potencia correcta: un estudiante que entrecierra los ojos debe ir al oftalmólogo.","sw.end_cataract":"Las gafas no aclaran un cristalino turbio; lo trata un oftalmólogo, a menudo con un cristalino nuevo y transparente.","sw.end_camera":"Los dos forman una imagen invertida en el fondo. Una cámara mueve su lente; el ojo cambia la forma de su cristalino.","sw.doc":"Cualquier cambio en la vista es motivo para ir al oftalmólogo.","sw.tryN":"Pruébalo: mueve el control \"punto próximo\" y mira cómo cambian la potencia de la lente para leer y la etiqueta de borroso o nítido.","sw.tryF":"Pruébalo: baja el control \"punto remoto\" por debajo de 5 m y mira cómo la imagen pasa de nítida a borrosa hasta que las gafas la corrigen.",
  "dt1":"Estructura del ojo: tres capas — esclerótica con la córnea transparente delante; coroides con el iris (su pupila regula la luz) y el cuerpo ciliar que cambia el cristalino; retina con bastones (luz tenue) y conos (color, luz intensa). La fóvea da la visión más nítida; el punto ciego, por donde sale el nervio óptico, no tiene receptores. Luz → cambios en bastones y conos → impulsos nerviosos → corteza visual del cerebro.","qz1":"¿Qué parte del ojo {x}?","sz1":"Ve de delante hacia atrás: córnea → humor acuoso → pupila e iris → cristalino → humor vítreo → retina → nervio óptico.","qz1.k0":"controla cuánta luz entra","qz1.a0":"el iris, cambiando el tamaño de la pupila","qz1.k1":"ve los colores con luz intensa","qz1.a1":"los conos de la retina","qz1.k2":"funciona con luz tenue","qz1.a2":"los bastones de la retina","qz1.k3":"da la visión más nítida","qz1.a3":"la fóvea (mancha amarilla)","qz1.k4":"no tiene bastones ni conos","qz1.a4":"el punto ciego, donde sale el nervio óptico","qz1.k5":"es la ventana transparente delantera que más desvía la luz","qz1.a5":"la córnea",
  "name":"El ojo y los defectos de la visión",
  "fsub":"potencia en dioptrías (D), f en metros · miopía: f = −punto remoto · lectura: 1/f = 1/0,25 − 1/punto próximo",
  "idea":"El cristalino enfoca la luz en la retina. En la miopía los objetos lejanos se enfocan delante de la retina; en la hipermetropía los cercanos se enfocan detrás. Una lente de la potencia adecuada P = 1/f lleva la imagen de nuevo a la retina.",
  "p.F":"punto remoto F","p.N":"punto próximo N",
  "ex.reading":"👓 Gafas de lectura para la abuela","ex.myopia":"🏫 Miopía en un alumno","ex.cataract":"🏥 Catarata (ver al médico)","ex.camera":"📷 Ojo y cámara",
  "v.F":"punto remoto (lo más lejos nítido)","v.N":"punto próximo (lo más cerca nítido)","v.Pd":"lente para lejos","v.fd":"su distancia focal","v.Pn":"lente para leer a 25 cm","v.fn":"su distancia focal",
  "w.none":"no hace falta","w.concave":"cóncava","w.convex":"convexa",
  "c.ex.reading":"Leyendo un libro","c.ex.myopia":"Leyendo la pizarra","c.ex.cataract":"Clínica de ojos","c.ex.camera":"Ojo y cámara",
  "c.without":"sin gafas","c.with":"con gafas","c.before":"cristalino opaco","c.after":"lente clara + gafas","c.blur":"borroso","c.sharp":"nítido",
  "c.retina":"retina","c.cloudy":"cristalino opaco","c.sensor":"sensor ≈ retina","c.doc":"consulta al oftalmólogo",
  "c.Pd":"lente para lejos: {P} D","c.Pd0":"lejos: sin lente","c.Pn":"lente de lectura: {P} D","c.Pn0":"lectura: sin lente",
  "c.F":"punto remoto {F} m","c.N":"punto próximo {N} cm",
  "t1":"Punto remoto {F} m: la luz lejana se enfoca delante de la retina (miopía). Una lente cóncava de P = −1 ÷ F = {P} D lo corrige.",
  "t1ok":"Punto remoto {F} m: lo lejano se ve nítido, así que no hace falta lente para lejos.",
  "t2":"Punto próximo {N} cm: la letra cercana se enfoca detrás de la retina. Para leer a 25 cm: P = 1 ÷ 0,25 − 1 ÷ {n} = {P} D, una lente convexa.",
  "t2ok":"Punto próximo {N} cm: este ojo puede leer a 25 cm, así que no hace falta lente de lectura.",
  "t3.reading":"Hacia los 40 años el cristalino se vuelve más rígido y el punto próximo se aleja (presbicia), por eso muchas personas necesitan gafas de lectura.",
  "t3.myopia":"La miopía suele empezar en la edad escolar. Solo un examen de la vista con un oftalmólogo u optometrista da la potencia correcta; un alumno que entrecierra los ojos ante la pizarra debería hacerse uno.",
  "t3.cataract":"Una catarata vuelve opaco el cristalino y las gafas no lo aclaran. La trata un oftalmólogo, a menudo poniendo una lente artificial clara; después pueden hacer falta gafas de lectura.",
  "t3.camera":"El ojo y la cámara forman una imagen real e invertida al fondo. La cámara mueve la lente para enfocar; el ojo, en cambio, cambia la forma de su cristalino.",
  "t4":"Pregunta: ¿por qué la lente para la miopía es cóncava? Separa un poco los rayos, y así el ojo los lleva a la retina. Cualquier cambio en la vista es motivo para ir al oftalmólogo.",
  "q1":"En la pizarra: punto remoto {F} m, punto próximo {N} cm. ¿Qué potencias de lente hacen falta para ver de lejos y para leer a 25 cm?",
  "s1c":"potencia negativa = lente cóncava, potencia positiva = lente convexa",
  "a1":"lejos: {d}; lectura: {n}",
  "q2":"Un alumno con miopía ve claro solo hasta {F} m. ¿Qué potencia de lente necesita?",
  "s2a":"lente cóncava con f = −punto remoto, P = 1 ÷ f",
  "a2":"P = {P} D (cóncava, f = −{f} cm)",
  "q3":"El punto próximo de una abuela está a {N} cm. ¿Qué potencia de lente le permite leer un libro a 25 cm?",
  "s3a":"1/f = 1/0,25 − 1/punto próximo (en metros)",
  "a3":"P = {P} D (convexa)",
  "q4":"Una receta de gafas dice {P} D. ¿Cuál es la distancia focal y qué tipo de lente es?",
  "s4n":"potencia negativa: lente cóncava (divergente), para la miopía",
  "s4p":"potencia positiva: lente convexa (convergente), para la hipermetropía o la lectura",
  "a4":"f = {f} cm, lente {k}",
  "und.d":"{P} D → {w} = {x}"
 },
 hi:{
   "sw.ex_reading":"दादी किताब को दूर पकड़कर पढ़ती हैं।","sw.ex_myopia":"एक विद्यार्थी बोर्ड पढ़ने के लिए आँखें सिकोड़ता है।","sw.ex_cataract":"आँखों के क्लिनिक में एक मरीज़ का नेत्र लेंस धुँधला हो गया है (मोतियाबिंद)।","sw.ex_camera":"हम आँख की तुलना कैमरे से करते हैं।","sw.board":"यह आँख अधिकतम {f} m तक (इसका दूर बिंदु) और कम से कम {n} cm से (इसका निकट बिंदु) साफ़ देखती है।","sw.idea":"आँख का लेंस प्रकाश को मोड़कर पीछे के परदे, <b>दृष्टिपटल</b>, पर साफ़ चित्र बनाता है। चश्मा एक और लेंस जोड़कर फ़ोकस ठीक करता है। लेंस की क्षमता <b>डायोप्टर</b> (D) में मापी जाती है।","sw.far":"दूर की चीज़ें धुँधली दिखती हैं (निकट दृष्टि दोष)। <b>अवतल</b> लेंस (बीच में पतला) इसे ठीक करता है: −1 ÷ {f} = <b>{pd} D</b>।","sw.farOk":"दूर बिंदु {f} m: दूर की चीज़ें साफ़ दिखती हैं, इसलिए दूर के लिए लेंस की ज़रूरत नहीं।","sw.near":"25 cm (0.25 m) पर पढ़ने के लिए <b>उत्तल</b> लेंस (बीच में मोटा) चाहिए: 1 ÷ 0.25 − 1 ÷ {nm} = 4 − {inv} = <b>{pn} D</b>।","sw.nearOk":"निकट बिंदु {n} cm: यह आँख 25 cm पर पढ़ सकती है, इसलिए पढ़ने का लेंस नहीं चाहिए।","sw.end_reading":"लगभग 40 की उम्र के बाद आँख का लेंस कड़ा हो जाता है, इसलिए कई लोगों को पढ़ने का चश्मा चाहिए होता है।","sw.end_myopia":"सही क्षमता केवल आँखों की जाँच से पता चलती है: जो विद्यार्थी आँखें सिकोड़ता है उसे आँखों के डॉक्टर को दिखाना चाहिए।","sw.end_cataract":"चश्मा धुँधले लेंस को साफ़ नहीं कर सकता; आँखों का डॉक्टर इसका इलाज करता है, अक्सर नया साफ़ लेंस लगाकर।","sw.end_camera":"दोनों पीछे उल्टा चित्र बनाते हैं। कैमरा अपना लेंस आगे-पीछे करता है; आँख अपने लेंस का आकार बदलती है।","sw.doc":"नज़र में कोई भी बदलाव आँखों के डॉक्टर को दिखाने का कारण है।","sw.tryN":"करके देखो: \"निकट बिंदु\" स्लाइडर खिसकाओ और देखो कि पढ़ने के लेंस की क्षमता और धुँधला या साफ़ लेबल कैसे बदलते हैं।","sw.tryF":"करके देखो: \"दूर बिंदु\" स्लाइडर को 5 m से नीचे लाओ और देखो कि चित्र साफ़ से धुँधला होता है, जब तक चश्मा उसे ठीक न कर दे।",
  "dt1":"आँख की संरचना: तीन परतें — श्वेतपटल जिसके आगे पारदर्शी कॉर्निया है; रंजितपटल जिसमें परितारिका (उसकी पुतली प्रकाश नियंत्रित करती है) और पक्ष्माभ काय है जो लेंस बदलता है; दृष्टिपटल जिसमें शलाकाएँ (मंद प्रकाश) और शंकु (रंग, तेज़ प्रकाश) हैं। गर्त (फोविया) सबसे स्पष्ट दृष्टि देता है; अंध बिंदु पर, जहाँ दृक् तंत्रिका निकलती है, ग्राही नहीं होते। प्रकाश → शलाकाओं-शंकुओं में परिवर्तन → तंत्रिका आवेग → मस्तिष्क का दृष्टि केंद्र।","qz1":"आँख का कौन-सा भाग {x}?","sz1":"आगे से पीछे चलिए: कॉर्निया → जलीय द्रव → पुतली और परितारिका → लेंस → काचाभ द्रव → दृष्टिपटल → दृक् तंत्रिका।","qz1.k0":"भीतर आने वाले प्रकाश की मात्रा नियंत्रित करता है","qz1.a0":"परितारिका, पुतली का आकार बदलकर","qz1.k1":"तेज़ प्रकाश में रंग देखता है","qz1.a1":"दृष्टिपटल के शंकु","qz1.k2":"मंद प्रकाश में काम करता है","qz1.a2":"दृष्टिपटल की शलाकाएँ","qz1.k3":"सबसे स्पष्ट दृष्टि देता है","qz1.a3":"गर्त (पीत बिंदु)","qz1.k4":"जिसमें न शलाकाएँ हैं न शंकु","qz1.a4":"अंध बिंदु, जहाँ दृक् तंत्रिका निकलती है","qz1.k5":"सामने की पारदर्शी खिड़की जो प्रकाश को सबसे अधिक मोड़ती है","qz1.a5":"कॉर्निया",
  "name":"नेत्र और दृष्टि दोष",
  "fsub":"क्षमता डायोप्टर (D) में, f मीटर में · निकट दृष्टि दोष: f = −दूर बिंदु · पढ़ना: 1/f = 1/0.25 − 1/निकट बिंदु",
  "idea":"नेत्र लेंस प्रकाश को दृष्टिपटल (रेटिना) पर फोकस करता है। निकट दृष्टि दोष में दूर की वस्तुएँ दृष्टिपटल के आगे फोकस होती हैं; दीर्घ दृष्टि दोष में पास की वस्तुएँ उसके पीछे। सही क्षमता P = 1/f का लेंस प्रतिबिंब को फिर दृष्टिपटल पर ले आता है।",
  "p.F":"दूर बिंदु F","p.N":"निकट बिंदु N",
  "ex.reading":"👓 दादी के पढ़ने का चश्मा","ex.myopia":"🏫 छात्र में निकट दृष्टि दोष","ex.cataract":"🏥 मोतियाबिंद (डॉक्टर को दिखाएँ)","ex.camera":"📷 नेत्र और कैमरा",
  "v.F":"दूर बिंदु (सबसे दूर साफ़)","v.N":"निकट बिंदु (सबसे पास साफ़)","v.Pd":"दूर के लिए लेंस","v.fd":"उसकी फोकस दूरी","v.Pn":"25 cm पर पढ़ने का लेंस","v.fn":"उसकी फोकस दूरी",
  "w.none":"ज़रूरत नहीं","w.concave":"अवतल","w.convex":"उत्तल",
  "c.ex.reading":"किताब पढ़ना","c.ex.myopia":"बोर्ड पढ़ना","c.ex.cataract":"नेत्र क्लिनिक","c.ex.camera":"नेत्र और कैमरा",
  "c.without":"बिना चश्मे","c.with":"चश्मे के साथ","c.before":"धुंधला लेंस","c.after":"साफ़ लेंस + चश्मा","c.blur":"धुंधला","c.sharp":"साफ़",
  "c.retina":"दृष्टिपटल","c.cloudy":"धुंधला लेंस","c.sensor":"सेंसर ≈ दृष्टिपटल","c.doc":"नेत्र चिकित्सक को दिखाएँ",
  "c.Pd":"दूर का लेंस: {P} D","c.Pd0":"दूर: लेंस नहीं","c.Pn":"पढ़ने का लेंस: {P} D","c.Pn0":"पढ़ना: लेंस नहीं",
  "c.F":"दूर बिंदु {F} m","c.N":"निकट बिंदु {N} cm",
  "t1":"दूर बिंदु {F} m: दूर का प्रकाश दृष्टिपटल के आगे फोकस होता है (निकट दृष्टि दोष)। P = −1 ÷ F = {P} D का अवतल लेंस इसे ठीक करता है।",
  "t1ok":"दूर बिंदु {F} m: दूर की चीज़ें साफ़ दिखती हैं, इसलिए दूर के लिए लेंस नहीं चाहिए।",
  "t2":"निकट बिंदु {N} cm: पास के अक्षर दृष्टिपटल के पीछे फोकस होते हैं। 25 cm पर पढ़ने के लिए: P = 1 ÷ 0.25 − 1 ÷ {n} = {P} D, उत्तल लेंस।",
  "t2ok":"निकट बिंदु {N} cm: यह आँख 25 cm पर पढ़ सकती है, इसलिए पढ़ने का लेंस नहीं चाहिए।",
  "t3.reading":"लगभग 40 वर्ष के बाद नेत्र लेंस कड़ा हो जाता है और निकट बिंदु दूर खिसक जाता है (जरा-दूरदर्शिता), इसलिए कई लोगों को पढ़ने का चश्मा चाहिए।",
  "t3.myopia":"निकट दृष्टि दोष अक्सर स्कूल के वर्षों में शुरू होता है। सही क्षमता केवल नेत्र चिकित्सक या ऑप्टोमेट्रिस्ट की आँख जाँच से मिलती है; जो छात्र बोर्ड देखते समय आँखें सिकोड़ता है, उसे जाँच करानी चाहिए।",
  "t3.cataract":"मोतियाबिंद में आँख का अपना लेंस धुंधला हो जाता है, और चश्मा इसे साफ़ नहीं कर सकता। नेत्र चिकित्सक इसका इलाज करते हैं, अक्सर साफ़ कृत्रिम लेंस लगाकर; बाद में पढ़ने का चश्मा लग सकता है।",
  "t3.camera":"नेत्र और कैमरा दोनों पीछे वास्तविक, उल्टा प्रतिबिंब बनाते हैं। कैमरा फोकस के लिए लेंस आगे-पीछे करता है; नेत्र अपने लेंस का आकार बदलता है।",
  "t4":"पूछिए: निकट दृष्टि दोष का लेंस अवतल क्यों होता है? वह किरणों को थोड़ा फैलाता है, जिससे आँख उन्हें दृष्टिपटल पर लाती है। दृष्टि में कोई भी बदलाव हो तो नेत्र चिकित्सक को दिखाएँ।",
  "q1":"बोर्ड पर: दूर बिंदु {F} m, निकट बिंदु {N} cm। दूर देखने और 25 cm पर पढ़ने के लिए किन क्षमताओं के लेंस चाहिए?",
  "s1c":"ऋणात्मक क्षमता = अवतल लेंस, धनात्मक क्षमता = उत्तल लेंस",
  "a1":"दूर: {d}; पढ़ना: {n}",
  "q2":"निकट दृष्टि दोष वाला छात्र केवल {F} m तक साफ़ देख पाता है। किस क्षमता का लेंस चाहिए?",
  "s2a":"अवतल लेंस, f = −दूर बिंदु, P = 1 ÷ f",
  "a2":"P = {P} D (अवतल, f = −{f} cm)",
  "q3":"दादी का निकट बिंदु {N} cm है। 25 cm पर किताब पढ़ने के लिए किस क्षमता का लेंस चाहिए?",
  "s3a":"1/f = 1/0.25 − 1/निकट बिंदु (मीटर में)",
  "a3":"P = {P} D (उत्तल)",
  "q4":"चश्मे की पर्ची पर {P} D लिखा है। फोकस दूरी क्या है, और लेंस किस प्रकार का है?",
  "s4n":"ऋणात्मक क्षमता: अवतल (अपसारी) लेंस, निकट दृष्टि दोष के लिए",
  "s4p":"धनात्मक क्षमता: उत्तल (अभिसारी) लेंस, दीर्घ दृष्टि या पढ़ने के लिए",
  "a4":"f = {f} cm, {k} लेंस",
  "und.d":"{P} D → {w} = {x}"
 },
 te:{
   "sw.ex_reading":"నానమ్మ పుస్తకాన్ని దూరంగా పట్టుకుని చదువుతారు.","sw.ex_myopia":"ఒక విద్యార్థి బోర్డు చదవడానికి కళ్లు చిట్లిస్తాడు.","sw.ex_cataract":"కంటి ఆసుపత్రిలో ఒక రోగి కంటి కటకం మసకబారింది (కంటి శుక్లం).","sw.ex_camera":"మనం కంటిని కెమెరాతో పోలుస్తాం.","sw.board":"ఈ కన్ను గరిష్ఠంగా {f} m వరకు (దాని దూర బిందువు), కనీసం {n} cm దూరం నుంచి (దాని సమీప బిందువు) స్పష్టంగా చూస్తుంది.","sw.idea":"కంటి కటకం కాంతిని వంచి, వెనుక ఉండే తెర అయిన <b>నేత్రపటలం</b>పై స్పష్టమైన చిత్రం ఏర్పరుస్తుంది. కళ్లద్దాలు మరో కటకాన్ని జోడించి ఫోకస్ సరిచేస్తాయి. కటక సామర్థ్యాన్ని <b>డయాప్టర్లలో</b> (D) కొలుస్తారు.","sw.far":"దూరపు వస్తువులు మసకగా కనిపిస్తాయి (హ్రస్వ దృష్టి). <b>పుటాకార</b> కటకం (మధ్యలో పలుచగా ఉంటుంది) దీన్ని సరిచేస్తుంది: −1 ÷ {f} = <b>{pd} D</b>.","sw.farOk":"దూర బిందువు {f} m: దూరపు వస్తువులు స్పష్టంగా ఉన్నాయి, కాబట్టి దూరానికి కటకం అవసరం లేదు.","sw.near":"25 cm (0.25 m) దూరంలో చదవడానికి <b>కుంభాకార</b> కటకం (మధ్యలో మందంగా ఉంటుంది) కావాలి: 1 ÷ 0.25 − 1 ÷ {nm} = 4 − {inv} = <b>{pn} D</b>.","sw.nearOk":"సమీప బిందువు {n} cm: ఈ కన్ను 25 cm దూరంలో చదవగలదు, కాబట్టి చదువుకునే కటకం అవసరం లేదు.","sw.end_reading":"సుమారు 40 ఏళ్ల తర్వాత కంటి కటకం గట్టిపడుతుంది, అందుకే చాలా మందికి చదువుకునే కళ్లద్దాలు కావాలి.","sw.end_myopia":"సరైన సామర్థ్యాన్ని కంటి పరీక్ష మాత్రమే చెప్పగలదు: కళ్లు చిట్లించే విద్యార్థి కంటి వైద్యుడిని కలవాలి.","sw.end_cataract":"కళ్లద్దాలు మసకబారిన కటకాన్ని స్పష్టం చేయలేవు; కంటి వైద్యుడు దానికి చికిత్స చేస్తారు, తరచూ కొత్త స్పష్టమైన కటకం అమర్చి.","sw.end_camera":"రెండూ వెనుక తలకిందుల చిత్రాన్ని ఏర్పరుస్తాయి. కెమెరా తన కటకాన్ని కదిలిస్తుంది; కన్ను తన కటకం ఆకారాన్ని మారుస్తుంది.","sw.doc":"చూపులో ఏ మార్పు వచ్చినా కంటి వైద్యుడిని కలవాలి.","sw.tryN":"ప్రయత్నించు: \"సమీప బిందువు\" స్లైడర్‌ను కదిలించి, చదువుకునే కటకం సామర్థ్యం, మసక లేదా స్పష్టం అనే గుర్తు ఎలా మారుతాయో చూడు.","sw.tryF":"ప్రయత్నించు: \"దూర బిందువు\" స్లైడర్‌ను 5 m కంటే తగ్గించి, కళ్లద్దాలు సరిచేసే వరకు చిత్రం స్పష్టం నుంచి మసకగా మారడం చూడు.",
  "dt1":"కంటి నిర్మాణం: మూడు పొరలు — ముందు పారదర్శక శుక్లపటలం (కార్నియా) ఉన్న దృఢపటలం; కనుపాప (దాని తారక కాంతిని నియంత్రిస్తుంది), కటకాన్ని మార్చే సిలియరీ దేహం ఉన్న రక్తపటలం; దండాలు (మసక కాంతి), శంకువులు (రంగు, ప్రకాశవంతమైన కాంతి) ఉన్న నేత్రపటలం. ఫోవియా అత్యంత స్పష్టమైన దృష్టి ఇస్తుంది; దృక్ నాడి బయటికి వెళ్లే అంధ బిందువులో గ్రాహకాలు లేవు. కాంతి → దండాలు, శంకువుల్లో మార్పులు → నాడీ ప్రచోదనాలు → మెదడు దృష్టి కేంద్రం.","qz1":"కంటిలోని ఏ భాగం {x}?","sz1":"ముందు నుండి వెనక్కి: కార్నియా → నేత్రోదక ద్రవం → తారక, కనుపాప → కటకం → కాచాభ ద్రవం → నేత్రపటలం → దృక్ నాడి.","qz1.k0":"లోపలికి వచ్చే కాంతిని నియంత్రిస్తుంది","qz1.a0":"కనుపాప, తారక పరిమాణం మార్చి","qz1.k1":"ప్రకాశవంతమైన కాంతిలో రంగులు చూస్తుంది","qz1.a1":"నేత్రపటలంలోని శంకువులు","qz1.k2":"మసక కాంతిలో పనిచేస్తుంది","qz1.a2":"నేత్రపటలంలోని దండాలు","qz1.k3":"అత్యంత స్పష్టమైన దృష్టి ఇస్తుంది","qz1.a3":"ఫోవియా (పసుపు మచ్చ)","qz1.k4":"దండాలు, శంకువులు లేనిది","qz1.a4":"అంధ బిందువు, దృక్ నాడి బయటికి వెళ్లే చోటు","qz1.k5":"కాంతిని ఎక్కువగా వంచే ముందరి పారదర్శక కిటికీ","qz1.a5":"కార్నియా",
  "name":"కన్ను మరియు దృష్టి దోషాలు",
  "fsub":"సామర్థ్యం డయాప్టర్లలో (D), f మీటర్లలో · హ్రస్వ దృష్టి: f = −దూర బిందువు · చదవడం: 1/f = 1/0.25 − 1/సమీప బిందువు",
  "idea":"కంటి కటకం కాంతిని నేత్రపటలం (రెటీనా) పై కేంద్రీకరిస్తుంది. హ్రస్వ దృష్టిలో దూరపు వస్తువులు నేత్రపటలం ముందు కేంద్రీకృతమవుతాయి; దీర్ఘ దృష్టిలో దగ్గరి వస్తువులు దాని వెనుక. సరైన సామర్థ్యం P = 1/f గల కటకం ప్రతిబింబాన్ని మళ్ళీ నేత్రపటలంపైకి తెస్తుంది.",
  "p.F":"దూర బిందువు F","p.N":"సమీప బిందువు N",
  "ex.reading":"👓 నానమ్మకు చదివే కళ్ళద్దాలు","ex.myopia":"🏫 విద్యార్థిలో హ్రస్వ దృష్టి","ex.cataract":"🏥 కంటి శుక్లం (వైద్యుడిని కలవండి)","ex.camera":"📷 కన్ను, కెమెరా",
  "v.F":"దూర బిందువు (అత్యంత దూరం స్పష్టంగా)","v.N":"సమీప బిందువు (అత్యంత దగ్గర స్పష్టంగా)","v.Pd":"దూరానికి కటకం","v.fd":"దాని నాభ్యంతరం","v.Pn":"25 cm వద్ద చదవడానికి కటకం","v.fn":"దాని నాభ్యంతరం",
  "w.none":"అవసరం లేదు","w.concave":"పుటాకార","w.convex":"కుంభాకార",
  "c.ex.reading":"పుస్తకం చదవడం","c.ex.myopia":"బోర్డు చదవడం","c.ex.cataract":"కంటి ఆసుపత్రి","c.ex.camera":"కన్ను, కెమెరా",
  "c.without":"కళ్ళద్దాలు లేకుండా","c.with":"కళ్ళద్దాలతో","c.before":"మసక కటకం","c.after":"స్పష్ట కటకం + కళ్ళద్దాలు","c.blur":"మసకగా","c.sharp":"స్పష్టంగా",
  "c.retina":"నేత్రపటలం","c.cloudy":"మసక కటకం","c.sensor":"సెన్సర్ ≈ నేత్రపటలం","c.doc":"కంటి వైద్యుడిని కలవండి",
  "c.Pd":"దూర కటకం: {P} D","c.Pd0":"దూరం: కటకం వద్దు","c.Pn":"చదివే కటకం: {P} D","c.Pn0":"చదవడం: కటకం వద్దు",
  "c.F":"దూర బిందువు {F} m","c.N":"సమీప బిందువు {N} cm",
  "t1":"దూర బిందువు {F} m: దూరపు కాంతి నేత్రపటలం ముందు కేంద్రీకృతమవుతుంది (హ్రస్వ దృష్టి). P = −1 ÷ F = {P} D గల పుటాకార కటకం దీన్ని సరిచేస్తుంది.",
  "t1ok":"దూర బిందువు {F} m: దూరపు వస్తువులు స్పష్టంగా కనిపిస్తాయి, కాబట్టి దూరానికి కటకం అవసరం లేదు.",
  "t2":"సమీప బిందువు {N} cm: దగ్గరి అక్షరాలు నేత్రపటలం వెనుక కేంద్రీకృతమవుతాయి. 25 cm వద్ద చదవడానికి: P = 1 ÷ 0.25 − 1 ÷ {n} = {P} D, కుంభాకార కటకం.",
  "t2ok":"సమీప బిందువు {N} cm: ఈ కన్ను 25 cm వద్ద చదవగలదు, కాబట్టి చదివే కటకం అవసరం లేదు.",
  "t3.reading":"సుమారు 40 ఏళ్ళ తర్వాత కంటి కటకం గట్టిపడి సమీప బిందువు దూరమవుతుంది (చత్వారం), అందుకే చాలా మందికి చదివే కళ్ళద్దాలు కావాలి.",
  "t3.myopia":"హ్రస్వ దృష్టి తరచుగా బడి వయసులో మొదలవుతుంది. సరైన సామర్థ్యం కంటి వైద్యుడు లేదా ఆప్టోమెట్రిస్ట్ చేసే కంటి పరీక్షతోనే తెలుస్తుంది; బోర్డు చూస్తూ కళ్ళు చిట్లించే విద్యార్థి పరీక్ష చేయించుకోవాలి.",
  "t3.cataract":"కంటి శుక్లంలో కంటి సొంత కటకం మసకబారుతుంది, కళ్ళద్దాలు దాన్ని స్పష్టం చేయలేవు. కంటి వైద్యుడు చికిత్స చేస్తారు, తరచుగా స్పష్టమైన కృత్రిమ కటకాన్ని అమర్చి; తర్వాత చదివే కళ్ళద్దాలు అవసరం కావచ్చు.",
  "t3.camera":"కన్ను, కెమెరా రెండూ వెనుక నిజమైన, తలకిందుల ప్రతిబింబాన్ని ఏర్పరుస్తాయి. కెమెరా కటకాన్ని ముందుకు వెనక్కి కదుపుతుంది; కన్ను తన కటకం ఆకారాన్ని మారుస్తుంది.",
  "t4":"అడగండి: హ్రస్వ దృష్టికి పుటాకార కటకం ఎందుకు? అది కిరణాలను కొంచెం విస్తరింపజేస్తుంది, అప్పుడు కన్ను వాటిని నేత్రపటలంపైకి తెస్తుంది. చూపులో ఏ మార్పు వచ్చినా కంటి వైద్యుడిని కలవండి.",
  "q1":"బోర్డుపై: దూర బిందువు {F} m, సమీప బిందువు {N} cm. దూరం చూడటానికి, 25 cm వద్ద చదవడానికి ఏ సామర్థ్యాల కటకాలు కావాలి?",
  "s1c":"రుణ సామర్థ్యం = పుటాకార కటకం, ధన సామర్థ్యం = కుంభాకార కటకం",
  "a1":"దూరం: {d}; చదవడం: {n}",
  "q2":"హ్రస్వ దృష్టి గల విద్యార్థి {F} m వరకే స్పష్టంగా చూడగలడు. ఏ సామర్థ్యం గల కటకం కావాలి?",
  "s2a":"పుటాకార కటకం, f = −దూర బిందువు, P = 1 ÷ f",
  "a2":"P = {P} D (పుటాకార, f = −{f} cm)",
  "q3":"నానమ్మ సమీప బిందువు {N} cm. 25 cm వద్ద పుస్తకం చదవడానికి ఏ సామర్థ్యం గల కటకం కావాలి?",
  "s3a":"1/f = 1/0.25 − 1/సమీప బిందువు (మీటర్లలో)",
  "a3":"P = {P} D (కుంభాకార)",
  "q4":"కళ్ళద్దాల చీటీపై {P} D అని ఉంది. నాభ్యంతరం ఎంత, అది ఏ రకం కటకం?",
  "s4n":"రుణ సామర్థ్యం: పుటాకార (అపసారి) కటకం, హ్రస్వ దృష్టికి",
  "s4p":"ధన సామర్థ్యం: కుంభాకార (అభిసారి) కటకం, దీర్ఘ దృష్టికి లేదా చదవడానికి",
  "a4":"f = {f} cm, {k} కటకం",
  "und.d":"{P} D → {w} = {x}"
 },
 ta:{
   "sw.ex_reading":"பாட்டி புத்தகத்தைத் தூரத்தில் பிடித்துப் படிக்கிறார்.","sw.ex_myopia":"ஒரு மாணவர் பலகையைப் படிக்கக் கண்களைச் சுருக்குகிறார்.","sw.ex_cataract":"கண் மருத்துவமனையில் ஒரு நோயாளியின் கண் வில்லை மங்கலாகிவிட்டது (கண்புரை).","sw.ex_camera":"கண்ணைக் கேமராவுடன் ஒப்பிடுகிறோம்.","sw.board":"இந்தக் கண் அதிகபட்சம் {f} m தொலைவு வரை (அதன் சேய்மைப் புள்ளி), குறைந்தது {n} cm தொலைவிலிருந்து (அதன் அண்மைப் புள்ளி) தெளிவாகப் பார்க்கிறது.","sw.idea":"கண் வில்லை ஒளியை வளைத்து, பின்புறத் திரையான <b>விழித்திரை</b>யில் தெளிவான படத்தை உருவாக்குகிறது. கண்ணாடி இன்னொரு வில்லையைச் சேர்த்துக் குவியத்தைச் சரிசெய்கிறது. வில்லையின் திறன் <b>டையாப்டரில்</b> (D) அளக்கப்படுகிறது.","sw.far":"தொலைவில் உள்ளவை மங்கலாகத் தெரிகின்றன (கிட்டப்பார்வை). <b>குழி</b> வில்லை (நடுவில் மெல்லியது) இதைச் சரிசெய்கிறது: −1 ÷ {f} = <b>{pd} D</b>.","sw.farOk":"சேய்மைப் புள்ளி {f} m: தொலைவில் உள்ளவை தெளிவாகத் தெரிகின்றன, எனவே தொலைவுக்கு வில்லை தேவையில்லை.","sw.near":"25 cm (0.25 m) தொலைவில் படிக்க <b>குவி</b> வில்லை (நடுவில் தடிமனானது) தேவை: 1 ÷ 0.25 − 1 ÷ {nm} = 4 − {inv} = <b>{pn} D</b>.","sw.nearOk":"அண்மைப் புள்ளி {n} cm: இந்தக் கண் 25 cm தொலைவில் படிக்க முடியும், எனவே படிப்பு வில்லை தேவையில்லை.","sw.end_reading":"சுமார் 40 வயதுக்குப் பிறகு கண் வில்லை இறுகிவிடுகிறது, அதனால் பலருக்குப் படிப்புக் கண்ணாடி தேவைப்படுகிறது.","sw.end_myopia":"சரியான திறனைக் கண் பரிசோதனை மட்டுமே சொல்ல முடியும்: கண்களைச் சுருக்கும் மாணவர் கண் மருத்துவரைப் பார்க்க வேண்டும்.","sw.end_cataract":"கண்ணாடியால் மங்கிய வில்லையைத் தெளிவாக்க முடியாது; கண் மருத்துவர் சிகிச்சை அளிக்கிறார், பெரும்பாலும் புதிய தெளிவான வில்லையைப் பொருத்தி.","sw.end_camera":"இரண்டும் பின்புறத்தில் தலைகீழ்ப் படத்தை உருவாக்குகின்றன. கேமரா தன் வில்லையை நகர்த்துகிறது; கண் தன் வில்லையின் வடிவத்தை மாற்றுகிறது.","sw.doc":"பார்வையில் எந்த மாற்றம் வந்தாலும் கண் மருத்துவரைப் பார்க்க வேண்டும்.","sw.tryN":"செய்து பார்: \"அண்மைப் புள்ளி\" நழுவியை நகர்த்தி, படிப்பு வில்லையின் திறனும் மங்கல் அல்லது தெளிவு என்ற குறியும் எப்படி மாறுகின்றன என்று பார்.","sw.tryF":"செய்து பார்: \"சேய்மைப் புள்ளி\" நழுவியை 5 m அளவுக்குக் கீழே கொண்டுவந்து, கண்ணாடி சரிசெய்யும் வரை படம் தெளிவிலிருந்து மங்கலாக மாறுவதைப் பார்.",
  "dt1":"கண்ணின் அமைப்பு: மூன்று அடுக்குகள் — முன்னே ஒளிபுகும் கருவிழிப்படலம் (கார்னியா) கொண்ட விழி வெளிப்படலம்; ஐரிஸ் (அதன் பாப்பா ஒளியைக் கட்டுப்படுத்துகிறது), வில்லையை மாற்றும் சிலியரி உறுப்பு கொண்ட நடுப்படலம்; கோல் செல்கள் (மங்கிய ஒளி), கூம்பு செல்கள் (நிறம், பிரகாச ஒளி) கொண்ட விழித்திரை. ஃபோவியா மிகத் தெளிவான பார்வை தருகிறது; பார்வை நரம்பு வெளியேறும் குருட்டுப் புள்ளியில் உணர்விகள் இல்லை. ஒளி → கோல், கூம்பு செல்களில் மாற்றம் → நரம்புத் தூண்டல் → மூளையின் பார்வைப் பகுதி.","qz1":"கண்ணின் எந்தப் பகுதி {x}?","sz1":"முன்னிருந்து பின்னே: கார்னியா → நீர்மயவுடல் → பாப்பா, ஐரிஸ் → வில்லை → கண்ணாடியுடல் → விழித்திரை → பார்வை நரம்பு.","qz1.k0":"உள்ளே வரும் ஒளியின் அளவைக் கட்டுப்படுத்துகிறது","qz1.a0":"ஐரிஸ், பாப்பாவின் அளவை மாற்றி","qz1.k1":"பிரகாச ஒளியில் நிறங்களைக் காண்கிறது","qz1.a1":"விழித்திரையின் கூம்பு செல்கள்","qz1.k2":"மங்கிய ஒளியில் வேலை செய்கிறது","qz1.a2":"விழித்திரையின் கோல் செல்கள்","qz1.k3":"மிகத் தெளிவான பார்வை தருகிறது","qz1.a3":"ஃபோவியா (மஞ்சள் புள்ளி)","qz1.k4":"கோல், கூம்பு செல்கள் இல்லாதது","qz1.a4":"குருட்டுப் புள்ளி, பார்வை நரம்பு வெளியேறும் இடம்","qz1.k5":"ஒளியை அதிகம் வளைக்கும் முன்புற ஒளிபுகும் சாளரம்","qz1.a5":"கார்னியா",
  "name":"கண்ணும் பார்வைக் குறைபாடுகளும்",
  "fsub":"திறன் டையாப்டரில் (D), f மீட்டரில் · கிட்டப்பார்வை: f = −சேய்மைப் புள்ளி · படித்தல்: 1/f = 1/0.25 − 1/அண்மைப் புள்ளி",
  "idea":"கண் லென்ஸ் ஒளியை விழித்திரையில் குவிக்கிறது. கிட்டப்பார்வையில் தொலைவுப் பொருள்கள் விழித்திரைக்கு முன்னே குவிகின்றன; தூரப்பார்வையில் அருகிலுள்ளவை அதன் பின்னே. சரியான திறன் P = 1/f உள்ள லென்ஸ் பிம்பத்தை மீண்டும் விழித்திரையில் கொண்டுவருகிறது.",
  "p.F":"சேய்மைப் புள்ளி F","p.N":"அண்மைப் புள்ளி N",
  "ex.reading":"👓 பாட்டிக்குப் படிக்கும் கண்ணாடி","ex.myopia":"🏫 மாணவருக்குக் கிட்டப்பார்வை","ex.cataract":"🏥 கண்புரை (மருத்துவரைப் பாருங்கள்)","ex.camera":"📷 கண்ணும் கேமராவும்",
  "v.F":"சேய்மைப் புள்ளி (தொலைவில் தெளிவு)","v.N":"அண்மைப் புள்ளி (அருகில் தெளிவு)","v.Pd":"தொலைவுக்கான லென்ஸ்","v.fd":"அதன் குவியத் தொலைவு","v.Pn":"25 cm இல் படிக்கும் லென்ஸ்","v.fn":"அதன் குவியத் தொலைவு",
  "w.none":"தேவையில்லை","w.concave":"குழி","w.convex":"குவி",
  "c.ex.reading":"புத்தகம் படித்தல்","c.ex.myopia":"கரும்பலகை படித்தல்","c.ex.cataract":"கண் மருத்துவமனை","c.ex.camera":"கண்ணும் கேமராவும்",
  "c.without":"கண்ணாடி இல்லாமல்","c.with":"கண்ணாடியுடன்","c.before":"மங்கிய லென்ஸ்","c.after":"தெளிவான லென்ஸ் + கண்ணாடி","c.blur":"மங்கலாக","c.sharp":"தெளிவாக",
  "c.retina":"விழித்திரை","c.cloudy":"மங்கிய லென்ஸ்","c.sensor":"சென்சார் ≈ விழித்திரை","c.doc":"கண் மருத்துவரைப் பாருங்கள்",
  "c.Pd":"தொலைவு லென்ஸ்: {P} D","c.Pd0":"தொலைவு: லென்ஸ் வேண்டாம்","c.Pn":"படிக்கும் லென்ஸ்: {P} D","c.Pn0":"படித்தல்: லென்ஸ் வேண்டாம்",
  "c.F":"சேய்மைப் புள்ளி {F} m","c.N":"அண்மைப் புள்ளி {N} cm",
  "t1":"சேய்மைப் புள்ளி {F} m: தொலைவு ஒளி விழித்திரைக்கு முன்னே குவிகிறது (கிட்டப்பார்வை). P = −1 ÷ F = {P} D உள்ள குழி லென்ஸ் இதைச் சரிசெய்கிறது.",
  "t1ok":"சேய்மைப் புள்ளி {F} m: தொலைவுப் பொருள்கள் தெளிவாகத் தெரிகின்றன, எனவே தொலைவுக்கு லென்ஸ் தேவையில்லை.",
  "t2":"அண்மைப் புள்ளி {N} cm: அருகிலுள்ள எழுத்துகள் விழித்திரைக்குப் பின்னே குவிகின்றன. 25 cm இல் படிக்க: P = 1 ÷ 0.25 − 1 ÷ {n} = {P} D, குவி லென்ஸ்.",
  "t2ok":"அண்மைப் புள்ளி {N} cm: இந்தக் கண் 25 cm இல் படிக்க முடியும், எனவே படிக்கும் லென்ஸ் தேவையில்லை.",
  "t3.reading":"சுமார் 40 வயதுக்குப் பின் கண் லென்ஸ் கடினமாகி அண்மைப் புள்ளி விலகுகிறது (வெள்ளெழுத்து), அதனால் பலருக்குப் படிக்கும் கண்ணாடி தேவைப்படுகிறது.",
  "t3.myopia":"கிட்டப்பார்வை பெரும்பாலும் பள்ளிப் பருவத்தில் தொடங்குகிறது. சரியான திறனைக் கண் மருத்துவர் அல்லது கண் பரிசோதகர் செய்யும் கண் பரிசோதனை மட்டுமே தரும்; கரும்பலகையைப் பார்க்கக் கண்ணைச் சுருக்கும் மாணவர் பரிசோதித்துக்கொள்ள வேண்டும்.",
  "t3.cataract":"கண்புரையில் கண்ணின் சொந்த லென்ஸ் மங்குகிறது, கண்ணாடியால் அதைத் தெளிவாக்க முடியாது. கண் மருத்துவர் சிகிச்சை அளிக்கிறார், பெரும்பாலும் தெளிவான செயற்கை லென்ஸைப் பொருத்தி; பின்னரும் படிக்கும் கண்ணாடி தேவைப்படலாம்.",
  "t3.camera":"கண்ணும் கேமராவும் பின்புறத்தில் மெய்யான, தலைகீழ் பிம்பத்தை உருவாக்குகின்றன. கேமரா குவிக்க லென்ஸை நகர்த்துகிறது; கண் தன் லென்ஸின் வடிவத்தை மாற்றுகிறது.",
  "t4":"கேளுங்கள்: கிட்டப்பார்வைக்கு ஏன் குழி லென்ஸ்? அது கதிர்களைச் சற்று விரிக்கிறது, அதனால் கண் அவற்றை விழித்திரையில் சேர்க்கிறது. பார்வையில் எந்த மாற்றம் வந்தாலும் கண் மருத்துவரைப் பாருங்கள்.",
  "q1":"பலகையில்: சேய்மைப் புள்ளி {F} m, அண்மைப் புள்ளி {N} cm. தொலைவு பார்க்கவும் 25 cm இல் படிக்கவும் எந்தத் திறன் லென்ஸ்கள் தேவை?",
  "s1c":"எதிர்மத் திறன் = குழி லென்ஸ், நேர்மத் திறன் = குவி லென்ஸ்",
  "a1":"தொலைவு: {d}; படித்தல்: {n}",
  "q2":"கிட்டப்பார்வை உள்ள மாணவர் {F} m வரை மட்டுமே தெளிவாகப் பார்க்கிறார். எந்தத் திறன் லென்ஸ் தேவை?",
  "s2a":"குழி லென்ஸ், f = −சேய்மைப் புள்ளி, P = 1 ÷ f",
  "a2":"P = {P} D (குழி, f = −{f} cm)",
  "q3":"பாட்டியின் அண்மைப் புள்ளி {N} cm. 25 cm இல் புத்தகம் படிக்க எந்தத் திறன் லென்ஸ் தேவை?",
  "s3a":"1/f = 1/0.25 − 1/அண்மைப் புள்ளி (மீட்டரில்)",
  "a3":"P = {P} D (குவி)",
  "q4":"கண்ணாடிச் சீட்டில் {P} D என்று உள்ளது. குவியத் தொலைவு என்ன, அது எந்த வகை லென்ஸ்?",
  "s4n":"எதிர்மத் திறன்: குழி (விரிக்கும்) லென்ஸ், கிட்டப்பார்வைக்கு",
  "s4p":"நேர்மத் திறன்: குவி (குவிக்கும்) லென்ஸ், தூரப்பார்வை அல்லது படிப்பதற்கு",
  "a4":"f = {f} cm, {k} லென்ஸ்",
  "und.d":"{P} D → {w} = {x}"
 },
 kn:{
   "sw.ex_reading":"ಅಜ್ಜಿ ಪುಸ್ತಕವನ್ನು ದೂರ ಹಿಡಿದು ಓದುತ್ತಾರೆ.","sw.ex_myopia":"ಒಬ್ಬ ವಿದ್ಯಾರ್ಥಿ ಬೋರ್ಡ್ ಓದಲು ಕಣ್ಣು ಕಿರಿದು ಮಾಡುತ್ತಾನೆ.","sw.ex_cataract":"ಕಣ್ಣಿನ ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ಒಬ್ಬ ರೋಗಿಯ ಕಣ್ಣಿನ ಮಸೂರ ಮಸುಕಾಗಿದೆ (ಕಣ್ಣಿನ ಪೊರೆ).","sw.ex_camera":"ನಾವು ಕಣ್ಣನ್ನು ಕ್ಯಾಮೆರಾದೊಂದಿಗೆ ಹೋಲಿಸುತ್ತೇವೆ.","sw.board":"ಈ ಕಣ್ಣು ಗರಿಷ್ಠ {f} m ದೂರದವರೆಗೆ (ಅದರ ದೂರ ಬಿಂದು), ಕನಿಷ್ಠ {n} cm ದೂರದಿಂದ (ಅದರ ಸಮೀಪ ಬಿಂದು) ಸ್ಪಷ್ಟವಾಗಿ ನೋಡುತ್ತದೆ.","sw.idea":"ಕಣ್ಣಿನ ಮಸೂರ ಬೆಳಕನ್ನು ಬಾಗಿಸಿ, ಹಿಂದಿನ ಪರದೆಯಾದ <b>ಅಕ್ಷಿಪಟಲ</b>ದ ಮೇಲೆ ಸ್ಪಷ್ಟ ಚಿತ್ರ ಮೂಡಿಸುತ್ತದೆ. ಕನ್ನಡಕ ಇನ್ನೊಂದು ಮಸೂರವನ್ನು ಸೇರಿಸಿ ಫೋಕಸ್ ಸರಿಪಡಿಸುತ್ತದೆ. ಮಸೂರದ ಸಾಮರ್ಥ್ಯವನ್ನು <b>ಡಯಾಪ್ಟರ್‌ಗಳಲ್ಲಿ</b> (D) ಅಳೆಯುತ್ತಾರೆ.","sw.far":"ದೂರದ ವಸ್ತುಗಳು ಮಸುಕಾಗಿ ಕಾಣುತ್ತವೆ (ಸಮೀಪ ದೃಷ್ಟಿ ದೋಷ). <b>ನಿಮ್ನ</b> ಮಸೂರ (ಮಧ್ಯದಲ್ಲಿ ತೆಳು) ಇದನ್ನು ಸರಿಪಡಿಸುತ್ತದೆ: −1 ÷ {f} = <b>{pd} D</b>.","sw.farOk":"ದೂರ ಬಿಂದು {f} m: ದೂರದ ವಸ್ತುಗಳು ಸ್ಪಷ್ಟವಾಗಿವೆ, ಆದ್ದರಿಂದ ದೂರಕ್ಕೆ ಮಸೂರ ಬೇಕಿಲ್ಲ.","sw.near":"25 cm (0.25 m) ದೂರದಲ್ಲಿ ಓದಲು <b>ಪೀನ</b> ಮಸೂರ (ಮಧ್ಯದಲ್ಲಿ ದಪ್ಪ) ಬೇಕು: 1 ÷ 0.25 − 1 ÷ {nm} = 4 − {inv} = <b>{pn} D</b>.","sw.nearOk":"ಸಮೀಪ ಬಿಂದು {n} cm: ಈ ಕಣ್ಣು 25 cm ದೂರದಲ್ಲಿ ಓದಬಲ್ಲದು, ಆದ್ದರಿಂದ ಓದುವ ಮಸೂರ ಬೇಕಿಲ್ಲ.","sw.end_reading":"ಸುಮಾರು 40 ವರ್ಷದ ನಂತರ ಕಣ್ಣಿನ ಮಸೂರ ಗಟ್ಟಿಯಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಅನೇಕರಿಗೆ ಓದುವ ಕನ್ನಡಕ ಬೇಕಾಗುತ್ತದೆ.","sw.end_myopia":"ಸರಿಯಾದ ಸಾಮರ್ಥ್ಯವನ್ನು ಕಣ್ಣಿನ ಪರೀಕ್ಷೆ ಮಾತ್ರ ಹೇಳಬಲ್ಲದು: ಕಣ್ಣು ಕಿರಿದು ಮಾಡುವ ವಿದ್ಯಾರ್ಥಿ ಕಣ್ಣಿನ ವೈದ್ಯರನ್ನು ಕಾಣಬೇಕು.","sw.end_cataract":"ಕನ್ನಡಕ ಮಸುಕಾದ ಮಸೂರವನ್ನು ಸ್ಪಷ್ಟಗೊಳಿಸಲಾರದು; ಕಣ್ಣಿನ ವೈದ್ಯರು ಚಿಕಿತ್ಸೆ ನೀಡುತ್ತಾರೆ, ಹಲವು ಬಾರಿ ಹೊಸ ಸ್ಪಷ್ಟ ಮಸೂರ ಅಳವಡಿಸಿ.","sw.end_camera":"ಎರಡೂ ಹಿಂಭಾಗದಲ್ಲಿ ತಲೆಕೆಳಗಾದ ಚಿತ್ರ ಮೂಡಿಸುತ್ತವೆ. ಕ್ಯಾಮೆರಾ ತನ್ನ ಮಸೂರವನ್ನು ಸರಿಸುತ್ತದೆ; ಕಣ್ಣು ತನ್ನ ಮಸೂರದ ಆಕಾರ ಬದಲಿಸುತ್ತದೆ.","sw.doc":"ದೃಷ್ಟಿಯಲ್ಲಿ ಯಾವುದೇ ಬದಲಾವಣೆ ಕಂಡರೆ ಕಣ್ಣಿನ ವೈದ್ಯರನ್ನು ಕಾಣಬೇಕು.","sw.tryN":"ಮಾಡಿ ನೋಡು: \"ಸಮೀಪ ಬಿಂದು\" ಸ್ಲೈಡರ್ ಸರಿಸಿ, ಓದುವ ಮಸೂರದ ಸಾಮರ್ಥ್ಯ ಮತ್ತು ಮಸುಕು ಅಥವಾ ಸ್ಪಷ್ಟ ಎಂಬ ಗುರುತು ಹೇಗೆ ಬದಲಾಗುತ್ತವೆ ಎಂದು ನೋಡು.","sw.tryF":"ಮಾಡಿ ನೋಡು: \"ದೂರ ಬಿಂದು\" ಸ್ಲೈಡರ್ ಅನ್ನು 5 m ಅಳತೆಗಿಂತ ಕೆಳಗೆ ತಂದು, ಕನ್ನಡಕ ಸರಿಪಡಿಸುವವರೆಗೆ ಚಿತ್ರ ಸ್ಪಷ್ಟದಿಂದ ಮಸುಕಾಗುವುದನ್ನು ನೋಡು.",
  "dt1":"ಕಣ್ಣಿನ ರಚನೆ: ಮೂರು ಪದರಗಳು — ಮುಂದೆ ಪಾರದರ್ಶಕ ಕಾರ್ನಿಯಾ ಇರುವ ಸ್ಕ್ಲೀರಾ; ಐರಿಸ್ (ಅದರ ಪಾಪೆ ಬೆಳಕು ನಿಯಂತ್ರಿಸುತ್ತದೆ) ಮತ್ತು ಮಸೂರವನ್ನು ಬದಲಿಸುವ ಸಿಲಿಯರಿ ಕಾಯ ಇರುವ ಕೋರಾಯ್ಡ್; ಕಡ್ಡಿಗಳು (ಮಂದ ಬೆಳಕು) ಮತ್ತು ಶಂಕುಗಳು (ಬಣ್ಣ, ಪ್ರಕಾಶಮಾನ ಬೆಳಕು) ಇರುವ ಅಕ್ಷಿಪಟಲ. ಫೋವಿಯಾ ಅತ್ಯಂತ ಸ್ಪಷ್ಟ ದೃಷ್ಟಿ ಕೊಡುತ್ತದೆ; ದೃಷ್ಟಿನರ ಹೊರಹೋಗುವ ಅಂಧಬಿಂದುವಿನಲ್ಲಿ ಗ್ರಾಹಕಗಳಿಲ್ಲ. ಬೆಳಕು → ಕಡ್ಡಿ, ಶಂಕುಗಳಲ್ಲಿ ಬದಲಾವಣೆ → ನರ ಪ್ರಚೋದನೆ → ಮಿದುಳಿನ ದೃಷ್ಟಿ ಕೇಂದ್ರ.","qz1":"ಕಣ್ಣಿನ ಯಾವ ಭಾಗ {x}?","sz1":"ಮುಂದಿನಿಂದ ಹಿಂದಕ್ಕೆ: ಕಾರ್ನಿಯಾ → ಜಲರಸ → ಪಾಪೆ ಮತ್ತು ಐರಿಸ್ → ಮಸೂರ → ಕಾಚರಸ → ಅಕ್ಷಿಪಟಲ → ದೃಷ್ಟಿನರ.","qz1.k0":"ಒಳಬರುವ ಬೆಳಕಿನ ಪ್ರಮಾಣ ನಿಯಂತ್ರಿಸುತ್ತದೆ","qz1.a0":"ಐರಿಸ್, ಪಾಪೆಯ ಗಾತ್ರ ಬದಲಿಸಿ","qz1.k1":"ಪ್ರಕಾಶಮಾನ ಬೆಳಕಿನಲ್ಲಿ ಬಣ್ಣ ನೋಡುತ್ತದೆ","qz1.a1":"ಅಕ್ಷಿಪಟಲದ ಶಂಕುಗಳು","qz1.k2":"ಮಂದ ಬೆಳಕಿನಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತದೆ","qz1.a2":"ಅಕ್ಷಿಪಟಲದ ಕಡ್ಡಿಗಳು","qz1.k3":"ಅತ್ಯಂತ ಸ್ಪಷ್ಟ ದೃಷ್ಟಿ ಕೊಡುತ್ತದೆ","qz1.a3":"ಫೋವಿಯಾ (ಹಳದಿ ಚುಕ್ಕೆ)","qz1.k4":"ಕಡ್ಡಿ, ಶಂಕುಗಳಿಲ್ಲದ ಭಾಗ","qz1.a4":"ಅಂಧಬಿಂದು, ದೃಷ್ಟಿನರ ಹೊರಹೋಗುವ ಜಾಗ","qz1.k5":"ಬೆಳಕನ್ನು ಹೆಚ್ಚು ಬಾಗಿಸುವ ಮುಂದಿನ ಪಾರದರ್ಶಕ ಕಿಟಕಿ","qz1.a5":"ಕಾರ್ನಿಯಾ",
  "name":"ಕಣ್ಣು ಮತ್ತು ದೃಷ್ಟಿ ದೋಷಗಳು",
  "fsub":"ಸಾಮರ್ಥ್ಯ ಡಯಾಪ್ಟರ್‌ಗಳಲ್ಲಿ (D), f ಮೀಟರ್‌ಗಳಲ್ಲಿ · ಸಮೀಪ ದೃಷ್ಟಿ ದೋಷ: f = −ದೂರ ಬಿಂದು · ಓದುವುದು: 1/f = 1/0.25 − 1/ಸಮೀಪ ಬಿಂದು",
  "idea":"ಕಣ್ಣಿನ ಮಸೂರ ಬೆಳಕನ್ನು ಅಕ್ಷಿಪಟಲದ (ರೆಟಿನಾ) ಮೇಲೆ ಕೇಂದ್ರೀಕರಿಸುತ್ತದೆ. ಸಮೀಪ ದೃಷ್ಟಿ ದೋಷದಲ್ಲಿ ದೂರದ ವಸ್ತುಗಳು ಅಕ್ಷಿಪಟಲದ ಮುಂದೆ ಕೇಂದ್ರೀಕೃತವಾಗುತ್ತವೆ; ದೂರ ದೃಷ್ಟಿ ದೋಷದಲ್ಲಿ ಹತ್ತಿರದವು ಅದರ ಹಿಂದೆ. ಸರಿಯಾದ ಸಾಮರ್ಥ್ಯ P = 1/f ಇರುವ ಮಸೂರ ಪ್ರತಿಬಿಂಬವನ್ನು ಮತ್ತೆ ಅಕ್ಷಿಪಟಲಕ್ಕೆ ತರುತ್ತದೆ.",
  "p.F":"ದೂರ ಬಿಂದು F","p.N":"ಸಮೀಪ ಬಿಂದು N",
  "ex.reading":"👓 ಅಜ್ಜಿಗೆ ಓದುವ ಕನ್ನಡಕ","ex.myopia":"🏫 ವಿದ್ಯಾರ್ಥಿಗೆ ಸಮೀಪ ದೃಷ್ಟಿ ದೋಷ","ex.cataract":"🏥 ಕಣ್ಣಿನ ಪೊರೆ (ವೈದ್ಯರನ್ನು ಕಾಣಿ)","ex.camera":"📷 ಕಣ್ಣು ಮತ್ತು ಕ್ಯಾಮೆರಾ",
  "v.F":"ದೂರ ಬಿಂದು (ಅತಿ ದೂರ ಸ್ಪಷ್ಟ)","v.N":"ಸಮೀಪ ಬಿಂದು (ಅತಿ ಹತ್ತಿರ ಸ್ಪಷ್ಟ)","v.Pd":"ದೂರಕ್ಕೆ ಮಸೂರ","v.fd":"ಅದರ ಸಂಗಮ ದೂರ","v.Pn":"25 cm ನಲ್ಲಿ ಓದಲು ಮಸೂರ","v.fn":"ಅದರ ಸಂಗಮ ದೂರ",
  "w.none":"ಬೇಕಿಲ್ಲ","w.concave":"ನಿಮ್ನ","w.convex":"ಪೀನ",
  "c.ex.reading":"ಪುಸ್ತಕ ಓದುವುದು","c.ex.myopia":"ಕಪ್ಪುಹಲಗೆ ಓದುವುದು","c.ex.cataract":"ಕಣ್ಣಿನ ಚಿಕಿತ್ಸಾಲಯ","c.ex.camera":"ಕಣ್ಣು ಮತ್ತು ಕ್ಯಾಮೆರಾ",
  "c.without":"ಕನ್ನಡಕ ಇಲ್ಲದೆ","c.with":"ಕನ್ನಡಕದೊಂದಿಗೆ","c.before":"ಮಸುಕಾದ ಮಸೂರ","c.after":"ಸ್ಪಷ್ಟ ಮಸೂರ + ಕನ್ನಡಕ","c.blur":"ಮಸುಕು","c.sharp":"ಸ್ಪಷ್ಟ",
  "c.retina":"ಅಕ್ಷಿಪಟಲ","c.cloudy":"ಮಸುಕಾದ ಮಸೂರ","c.sensor":"ಸೆನ್ಸರ್ ≈ ಅಕ್ಷಿಪಟಲ","c.doc":"ಕಣ್ಣಿನ ವೈದ್ಯರನ್ನು ಕಾಣಿ",
  "c.Pd":"ದೂರದ ಮಸೂರ: {P} D","c.Pd0":"ದೂರ: ಮಸೂರ ಬೇಡ","c.Pn":"ಓದುವ ಮಸೂರ: {P} D","c.Pn0":"ಓದು: ಮಸೂರ ಬೇಡ",
  "c.F":"ದೂರ ಬಿಂದು {F} m","c.N":"ಸಮೀಪ ಬಿಂದು {N} cm",
  "t1":"ದೂರ ಬಿಂದು {F} m: ದೂರದ ಬೆಳಕು ಅಕ್ಷಿಪಟಲದ ಮುಂದೆ ಕೇಂದ್ರೀಕೃತವಾಗುತ್ತದೆ (ಸಮೀಪ ದೃಷ್ಟಿ ದೋಷ). P = −1 ÷ F = {P} D ಇರುವ ನಿಮ್ನ ಮಸೂರ ಇದನ್ನು ಸರಿಪಡಿಸುತ್ತದೆ.",
  "t1ok":"ದೂರ ಬಿಂದು {F} m: ದೂರದ ವಸ್ತುಗಳು ಸ್ಪಷ್ಟವಾಗಿ ಕಾಣುತ್ತವೆ, ಆದ್ದರಿಂದ ದೂರಕ್ಕೆ ಮಸೂರ ಬೇಕಿಲ್ಲ.",
  "t2":"ಸಮೀಪ ಬಿಂದು {N} cm: ಹತ್ತಿರದ ಅಕ್ಷರಗಳು ಅಕ್ಷಿಪಟಲದ ಹಿಂದೆ ಕೇಂದ್ರೀಕೃತವಾಗುತ್ತವೆ. 25 cm ನಲ್ಲಿ ಓದಲು: P = 1 ÷ 0.25 − 1 ÷ {n} = {P} D, ಪೀನ ಮಸೂರ.",
  "t2ok":"ಸಮೀಪ ಬಿಂದು {N} cm: ಈ ಕಣ್ಣು 25 cm ನಲ್ಲಿ ಓದಬಲ್ಲದು, ಆದ್ದರಿಂದ ಓದುವ ಮಸೂರ ಬೇಕಿಲ್ಲ.",
  "t3.reading":"ಸುಮಾರು 40 ವರ್ಷದ ನಂತರ ಕಣ್ಣಿನ ಮಸೂರ ಗಟ್ಟಿಯಾಗಿ ಸಮೀಪ ಬಿಂದು ದೂರ ಸರಿಯುತ್ತದೆ (ಚಾಳೀಸು), ಆದ್ದರಿಂದ ಅನೇಕರಿಗೆ ಓದುವ ಕನ್ನಡಕ ಬೇಕಾಗುತ್ತದೆ.",
  "t3.myopia":"ಸಮೀಪ ದೃಷ್ಟಿ ದೋಷ ಹೆಚ್ಚಾಗಿ ಶಾಲಾ ವಯಸ್ಸಿನಲ್ಲಿ ಆರಂಭವಾಗುತ್ತದೆ. ಸರಿಯಾದ ಸಾಮರ್ಥ್ಯವನ್ನು ಕಣ್ಣಿನ ವೈದ್ಯರು ಅಥವಾ ದೃಷ್ಟಿ ಪರೀಕ್ಷಕರ ಕಣ್ಣಿನ ಪರೀಕ್ಷೆ ಮಾತ್ರ ಹೇಳಬಲ್ಲದು; ಕಪ್ಪುಹಲಗೆ ನೋಡುವಾಗ ಕಣ್ಣು ಕಿರಿದಾಗಿಸುವ ವಿದ್ಯಾರ್ಥಿ ಪರೀಕ್ಷೆ ಮಾಡಿಸಿಕೊಳ್ಳಬೇಕು.",
  "t3.cataract":"ಕಣ್ಣಿನ ಪೊರೆಯಲ್ಲಿ ಕಣ್ಣಿನ ಸ್ವಂತ ಮಸೂರ ಮಸುಕಾಗುತ್ತದೆ, ಕನ್ನಡಕ ಅದನ್ನು ಸ್ಪಷ್ಟಗೊಳಿಸಲಾರದು. ಕಣ್ಣಿನ ವೈದ್ಯರು ಚಿಕಿತ್ಸೆ ನೀಡುತ್ತಾರೆ, ಹೆಚ್ಚಾಗಿ ಸ್ಪಷ್ಟವಾದ ಕೃತಕ ಮಸೂರ ಅಳವಡಿಸಿ; ನಂತರವೂ ಓದುವ ಕನ್ನಡಕ ಬೇಕಾಗಬಹುದು.",
  "t3.camera":"ಕಣ್ಣು ಮತ್ತು ಕ್ಯಾಮೆರಾ ಎರಡೂ ಹಿಂಭಾಗದಲ್ಲಿ ನೈಜ, ತಲೆಕೆಳಗಾದ ಪ್ರತಿಬಿಂಬ ಉಂಟುಮಾಡುತ್ತವೆ. ಕ್ಯಾಮೆರಾ ಕೇಂದ್ರೀಕರಿಸಲು ಮಸೂರವನ್ನು ಸರಿಸುತ್ತದೆ; ಕಣ್ಣು ತನ್ನ ಮಸೂರದ ಆಕಾರ ಬದಲಿಸುತ್ತದೆ.",
  "t4":"ಕೇಳಿ: ಸಮೀಪ ದೃಷ್ಟಿ ದೋಷಕ್ಕೆ ನಿಮ್ನ ಮಸೂರ ಏಕೆ? ಅದು ಕಿರಣಗಳನ್ನು ಸ್ವಲ್ಪ ಹರಡುತ್ತದೆ, ಆಗ ಕಣ್ಣು ಅವನ್ನು ಅಕ್ಷಿಪಟಲಕ್ಕೆ ತರುತ್ತದೆ. ದೃಷ್ಟಿಯಲ್ಲಿ ಯಾವುದೇ ಬದಲಾವಣೆ ಕಂಡರೆ ಕಣ್ಣಿನ ವೈದ್ಯರನ್ನು ಕಾಣಿ.",
  "q1":"ಫಲಕದ ಮೇಲೆ: ದೂರ ಬಿಂದು {F} m, ಸಮೀಪ ಬಿಂದು {N} cm. ದೂರ ನೋಡಲು ಮತ್ತು 25 cm ನಲ್ಲಿ ಓದಲು ಯಾವ ಸಾಮರ್ಥ್ಯದ ಮಸೂರಗಳು ಬೇಕು?",
  "s1c":"ಋಣ ಸಾಮರ್ಥ್ಯ = ನಿಮ್ನ ಮಸೂರ, ಧನ ಸಾಮರ್ಥ್ಯ = ಪೀನ ಮಸೂರ",
  "a1":"ದೂರ: {d}; ಓದು: {n}",
  "q2":"ಸಮೀಪ ದೃಷ್ಟಿ ದೋಷವಿರುವ ವಿದ್ಯಾರ್ಥಿ {F} m ವರೆಗೆ ಮಾತ್ರ ಸ್ಪಷ್ಟವಾಗಿ ನೋಡುತ್ತಾನೆ. ಯಾವ ಸಾಮರ್ಥ್ಯದ ಮಸೂರ ಬೇಕು?",
  "s2a":"ನಿಮ್ನ ಮಸೂರ, f = −ದೂರ ಬಿಂದು, P = 1 ÷ f",
  "a2":"P = {P} D (ನಿಮ್ನ, f = −{f} cm)",
  "q3":"ಅಜ್ಜಿಯ ಸಮೀಪ ಬಿಂದು {N} cm. 25 cm ನಲ್ಲಿ ಪುಸ್ತಕ ಓದಲು ಯಾವ ಸಾಮರ್ಥ್ಯದ ಮಸೂರ ಬೇಕು?",
  "s3a":"1/f = 1/0.25 − 1/ಸಮೀಪ ಬಿಂದು (ಮೀಟರ್‌ಗಳಲ್ಲಿ)",
  "a3":"P = {P} D (ಪೀನ)",
  "q4":"ಕನ್ನಡಕದ ಚೀಟಿಯಲ್ಲಿ {P} D ಎಂದಿದೆ. ಸಂಗಮ ದೂರ ಎಷ್ಟು, ಅದು ಯಾವ ರೀತಿಯ ಮಸೂರ?",
  "s4n":"ಋಣ ಸಾಮರ್ಥ್ಯ: ನಿಮ್ನ (ಅಪಸರಣ) ಮಸೂರ, ಸಮೀಪ ದೃಷ್ಟಿ ದೋಷಕ್ಕೆ",
  "s4p":"ಧನ ಸಾಮರ್ಥ್ಯ: ಪೀನ (ಅಭಿಸರಣ) ಮಸೂರ, ದೂರ ದೃಷ್ಟಿ ಅಥವಾ ಓದಲು",
  "a4":"f = {f} cm, {k} ಮಸೂರ",
  "und.d":"{P} D → {w} = {x}"
 }
},
// law = the topic, ex.<id> = each example, param = "double the …" words, vis = route-boost words (they keep eye prompts away from Lenses & Mirrors);
// nearw / farw = words before a number that say which point it is; cmw = "cm" words after a number
kw:{
  en:{law:["myopia","short-sighted","short sighted","near-sighted","nearsighted","long-sighted","long sighted","hypermetropia","hyperopia","presbyopia","far point","near point","dioptre","diopter","spectacles","eyesight","vision defect"],
    ex:{reading:["reading glasses","grandmother","grandfather","grandparent","presbyopia"],myopia:["myopia","blackboard","short-sighted","short sighted","see the board"],cataract:["cataract","cloudy lens","eye surgery","after surgery"],camera:["eye like a camera","eye vs camera","eye and camera","camera vs eye","retina"]},
    param:{F:["far"],N:["near"]},
    vis:["myopia","short-sighted","short sighted","near-sighted","nearsighted","long-sighted","long sighted","hypermetropia","hyperopia","presbyopia","far point","near point","dioptre","diopter","spectacles","reading glasses","eyeglasses","cataract","retina","eyesight"],
    nearw:["near point","closest","read"],farw:["far point","farthest","up to","only"],cmw:["cm","centimet"]},
  es:{law:["miopía","miope","hipermetropía","presbicia","punto remoto","punto próximo","dioptría","gafas","anteojos"],
    ex:{reading:["gafas de lectura","abuela","abuelo","presbicia"],myopia:["miopía","miope","pizarra"],cataract:["catarata","opaco"],camera:["ojo y cámara","ojo y la cámara","retina"]},
    param:{F:["punto remoto"],N:["punto próximo"]},
    vis:["miopía","miope","hipermetropía","presbicia","punto remoto","punto próximo","dioptría","gafas","anteojos","catarata","retina"],
    nearw:["punto próximo","leer"],farw:["punto remoto","hasta"],cmw:["centímetro"]},
  hi:{law:["निकट दृष्टि दोष","दीर्घ दृष्टि दोष","दूर बिंदु","निकट बिंदु","डायोप्टर","चश्म","दृष्टि दोष","जरा-दूरदर्शिता"],
    ex:{reading:["पढ़ने का चश्मा","दादी","दादा","नानी"],myopia:["निकट दृष्टि","ब्लैकबोर्ड","बोर्ड"],cataract:["मोतियाबिंद","ऑपरेशन"],camera:["कैमरा","दृष्टिपटल","रेटिना"]},
    param:{F:["दूर बिंदु"],N:["निकट बिंदु"]},
    vis:["निकट दृष्टि","दीर्घ दृष्टि","दूर बिंदु","निकट बिंदु","डायोप्टर","चश्म","मोतियाबिंद","दृष्टिपटल","रेटिना","दृष्टि दोष"],
    nearw:["निकट बिंदु","पढ़"],farw:["दूर बिंदु","तक"],cmw:["सेमी","सें.मी","सेंटीमीटर"]},
  te:{law:["హ్రస్వ దృష్టి","దీర్ఘ దృష్టి","దూర బిందువు","సమీప బిందువు","డయాప్టర్","కళ్ళద్దా","దృష్టి దోష","చత్వారం"],
    ex:{reading:["చదివే కళ్ళద్దా","నానమ్మ","అమ్మమ్మ","తాతయ్య"],myopia:["హ్రస్వ దృష్టి","బోర్డు"],cataract:["శుక్లం","శుక్లాలు"],camera:["కెమెరా","నేత్రపటల","రెటీనా"]},
    param:{F:["దూర బిందువు"],N:["సమీప బిందువు"]},
    vis:["హ్రస్వ దృష్టి","దీర్ఘ దృష్టి","దూర బిందువు","సమీప బిందువు","డయాప్టర్","కళ్ళద్దా","శుక్లం","నేత్రపటల","రెటీనా","దృష్టి దోష","చత్వారం"],
    nearw:["సమీప బిందువు","చదవ"],farw:["దూర బిందువు","వరకే","వరకు"],cmw:["సెం.మీ","సెంటీమీటర్"]},
  ta:{law:["கிட்டப்பார்வை","தூரப்பார்வை","சேய்மைப் புள்ளி","அண்மைப் புள்ளி","டையாப்டர்","மூக்குக் கண்ணாடி","பார்வைக் குறைபாடு","வெள்ளெழுத்து"],
    ex:{reading:["படிக்கும் கண்ணாடி","பாட்டி","தாத்தா","வெள்ளெழுத்து"],myopia:["கிட்டப்பார்வை","கரும்பலகை"],cataract:["கண்புரை"],camera:["கேமரா","விழித்திரை"]},
    param:{F:["சேய்மைப் புள்ளி"],N:["அண்மைப் புள்ளி"]},
    vis:["கிட்டப்பார்வை","தூரப்பார்வை","சேய்மைப் புள்ளி","அண்மைப் புள்ளி","டையாப்டர்","மூக்குக் கண்ணாடி","கண்புரை","விழித்திரை","பார்வைக் குறைபாடு","வெள்ளெழுத்து"],
    nearw:["அண்மைப் புள்ளி","படிக்க"],farw:["சேய்மைப் புள்ளி","வரை"],cmw:["செ.மீ","சென்டிமீட்டர்"]},
  kn:{law:["ಸಮೀಪ ದೃಷ್ಟಿ","ದೂರ ದೃಷ್ಟಿ","ದೂರ ಬಿಂದು","ಸಮೀಪ ಬಿಂದು","ಡಯಾಪ್ಟರ್","ಓದುವ ಕನ್ನಡಕ","ದೃಷ್ಟಿ ದೋಷ","ಚಾಳೀಸು"],
    ex:{reading:["ಓದುವ ಕನ್ನಡಕ","ಅಜ್ಜಿ","ಅಜ್ಜ","ಚಾಳೀಸು"],myopia:["ಸಮೀಪ ದೃಷ್ಟಿ","ಕಪ್ಪುಹಲಗೆ"],cataract:["ಕಣ್ಣಿನ ಪೊರೆ"],camera:["ಕ್ಯಾಮೆರಾ","ಅಕ್ಷಿಪಟಲ","ರೆಟಿನಾ"]},
    param:{F:["ದೂರ ಬಿಂದು"],N:["ಸಮೀಪ ಬಿಂದು"]},
    vis:["ಸಮೀಪ ದೃಷ್ಟಿ","ದೂರ ದೃಷ್ಟಿ","ದೂರ ಬಿಂದು","ಸಮೀಪ ಬಿಂದು","ಡಯಾಪ್ಟರ್","ಓದುವ ಕನ್ನಡಕ","ಕಣ್ಣಿನ ಪೊರೆ","ಅಕ್ಷಿಪಟಲ","ರೆಟಿನಾ","ದೃಷ್ಟಿ ದೋಷ","ಚಾಳೀಸು"],
    nearw:["ಸಮೀಪ ಬಿಂದು","ಓದ"],farw:["ದೂರ ಬಿಂದು","ವರೆಗೆ"],cmw:["ಸೆಂ.ಮೀ","ಸೆಂಟಿಮೀಟರ್"]}
}
});
})(window.TB);
