// Photoelectric Effect — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='photoelectric', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const N='(\\d+(?:\\.\\d+)?)';
const NM=new RegExp(N+'\\s*(nm|nanomet\\w*|nanómetros?|नैनोमीटर|నానోమీటర\\S*|நானோமீட்டர்|ನ್ಯಾನೋಮೀಟರ್)');
const EV=new RegExp(N+'\\s*(ev|इलेक्ट्रॉन वोल्ट|ఎలక్ట్రాన్ వోల్ట\\S*|எலக்ட்ரான் வோல்ட்|ಎಲೆಕ್ಟ್ರಾನ್ ವೋಲ್ಟ್)(?![a-z])');
const PCT=new RegExp(N+'\\s*(%|percent|per cent|por ciento|प्रतिशत|శాతం|சதவீத|ಶೇಕಡ)');
const COL=[['ir',900],['uv',250],['violet',410],['blue',460],['green',530],['yellow',580],['red',680]];
const METAL=[['mcs',2.1],['mna',2.3],['mk',2.3],['msi',1.1],['mzn',4.3],['mcu',4.7]];
// colour of light of wavelength l (nm); outside 380–750 nm a pale violet (UV) or dark red (IR) stands in for the invisible light
function wlCol(l){ return l<380?'#ce93d8':l<440?'#7c4dff':l<490?'#2979ff':l<510?'#00bfa5':l<565?'#64dd17':l<590?'#ffd600':l<625?'#ff9100':l<750?'#ff1744':'#b71c1c'; }
function wiggle(c,x,y,a,col){ c.save(); c.translate(x,y); c.rotate(a); c.strokeStyle=col; c.lineWidth=3; c.beginPath(); for(let i=0;i<=30;i++){ const X=-30+i, Y=6*Math.sin(i*0.75); if(i) c.lineTo(X,Y); else c.moveTo(X,Y); } c.stroke();
  c.fillStyle=col; c.beginPath(); c.moveTo(6,0); c.lineTo(-2,-6); c.lineTo(-2,6); c.closePath(); c.fill(); c.restore(); }
TB.topic({
id:ID, subj:'phy', ord:17.6, short:"KE = hf − φ",
hint:[],
route:[{re:'photo-?electric|work function|threshold (frequency|wavelength)|\\bphotons?\\b|photocell|stopping (potential|voltage)|fotoel[eé]ctric|funci[oó]n (de )?trabajo|frecuencia umbral|fot[oó]n', kw:'pb', s:12}],
formula:'KE = hf − φ',
params:{ lam:{l:'p.lam',u:'nm',min:100,max:1000,step:1}, phi:{l:'p.phi',u:'eV',min:1,max:6,step:0.05}, I:{l:'p.I',u:'%',min:5,max:100,step:5} },
examples:[
  {id:'calc',set:{lam:550,phi:1.1,I:60}},
  {id:'door',set:{lam:880,phi:1.3,I:40}},
  {id:'meter',set:{lam:450,phi:2.1,I:80}},
  {id:'night',set:{lam:800,phi:1.4,I:10}}
],
calc(p){ const E=1240/p.lam, ke=E-p.phi, emit=ke>0; return {E,EJ:E*1.602,f14:3000/p.lam,ke,emit,l0:1240/p.phi,spd:emit?593*Math.sqrt(ke):0}; },
vals(p,r,ex){ return [[tx('v.E'),fmt(r.E,2)+' eV ('+fmt(r.EJ,2)+' × 10⁻¹⁹ J)'],[tx('v.f'),fmt(r.f14,2)+' × 10¹⁴ Hz'],[tx('v.phi'),fmt(p.phi,2)+' eV'],[tx('v.l0'),fmt(r.l0)+' nm'],
  [tx('v.ke'),r.emit?fmt(r.ke,2)+' eV':tx('v.none')],[tx('v.v0'),r.emit?fmt(r.ke,2)+' V':'—'],[tx('v.spd'),r.emit?fmt(r.spd)+' km/s':'—']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], pr=x=>+String(x).replace(/,/g,''), eq=(x,v)=>Math.abs(x-pr(v))<=1e-9*Math.max(1,Math.abs(x))?'=':'≈', S=(k,v)=>tx('sw.'+k,v);
  const lam=fmt(p.lam), E=fmt(r.E,2), phi=fmt(p.phi,2), ke=fmt(r.ke,2), l0=fmt(r.l0), kind=S(p.lam<380?'k.uv':p.lam>750?'k.ir':'k.vis');
  out.push(S('q.'+ex.id,{k:kind,lam,I:fmt(p.I)}));
  out.push(S('idea',{phi}));
  out.push(S('E',{lam,e:eq(1240/p.lam,E),E}));
  if(r.emit) out.push(S('emit',{E,phi,e:eq(pr(E)-pr(phi),ke),ke,v:fmt(r.spd)}));
  else out.push(S('none',{E,phi,e:eq(1240/p.phi,l0),l0}));
  if(p.lam<380) out.push(S('uv'));
  out.push(S(r.emit?'try1':'try2',{l0}));
  return out; },
talk(p,r,ex){ const a={lam:fmt(p.lam),E:fmt(r.E,2),phi:fmt(p.phi,2),ke:fmt(r.ke,2),I:fmt(p.I),l0:fmt(r.l0)};
  return [tx(r.emit?'t1':'t1n',a), tx(r.emit?'t2':'t2n',a), tx('t3',a), tx('t4.'+ex.id), tx('t5'), tx(r.emit?'t6':'t6n',{I:fmt(p.I),v:fmt(r.ke,2),f0:fmt(r.l0>0?3000/r.l0:0,2)})]; },
draw(c,W,H,p,r,t,ex){
  const done=t>=999, ink=THEME.ink, col=wlCol(p.lam), dark=ex.id==='night';
  if(dark){ sky(c,W,H,'#050a1c','#101a36'); c.fillStyle='#fff'; for(let i=0;i<40;i++){ c.globalAlpha=0.4+0.5*((i*37)%10)/10; c.fillRect((i*97)%W,(i*53)%330,2,2); } c.globalAlpha=1;
    c.fillStyle='#0e2a14'; c.beginPath(); c.moveTo(0,440); for(let x=0;x<=W;x+=60) c.lineTo(x,420-((x*7)%50)); c.lineTo(W,H); c.lineTo(0,H); c.closePath(); c.fill(); }
  else if(ex.id==='meter'){ sky(c,W,H); c.fillStyle='#43a047'; c.fillRect(0,440,W,100); c.fillStyle='#fff'; c.fillRect(0,470,W,3); }
  else if(ex.id==='door'){ sky(c,W,H); c.fillStyle='#8d6e63'; c.fillRect(0,440,W,100); c.fillStyle='rgba(144,202,249,0.35)'; c.fillRect(590,180,110,260); c.strokeStyle='#78909c'; c.lineWidth=5; c.strokeRect(590,180,110,260); }
  else { sky(c,W,H); c.fillStyle='#a1887f'; c.fillRect(0,440,W,100); }
  // light source
  const sx=110, sy=100;
  if(ex.id==='calc'){ c.fillStyle='#ffd54f'; c.beginPath(); c.arc(sx,sy,34,0,7); c.fill(); }
  else if(ex.id==='door'){ c.fillStyle='#37474f'; rr(c,sx-30,sy-22,60,44,8); c.fill(); c.fillStyle='#b71c1c'; c.beginPath(); c.arc(sx+18,sy,9,0,7); c.fill(); }
  else if(ex.id==='meter'){ c.fillStyle='#78909c'; c.fillRect(sx-4,sy+20,8,320); c.fillStyle='#eceff1'; rr(c,sx-40,sy-26,80,46,6); c.fill(); c.fillStyle='#fffde7'; for(let i=0;i<3;i++) for(let j=0;j<2;j++){ c.beginPath(); c.arc(sx-24+i*24,sy-12+j*20,7,0,7); c.fill(); } }
  else { c.fillStyle='#e8eaf6'; c.beginPath(); c.arc(sx,sy,26,0,7); c.fill(); c.fillStyle='#050a1c'; c.beginPath(); c.arc(sx+12,sy-6,22,0,7); c.fill(); }
  if(p.lam<380) label(c,tx('c.uv'),sx+60,sy-56,THEME.ink,15,'left'); else if(p.lam>750) label(c,tx('c.ir'),sx+60,sy-56,THEME.fric,15,'left');
  // the example's object
  if(ex.id==='calc'){ c.fillStyle='#6d4c41'; c.fillRect(30,470,230,14); c.fillStyle='#37474f'; rr(c,80,400,110,70,8); c.fill(); c.fillStyle='#4e342e'; c.fillRect(92,408,86,14); c.fillStyle='#c5e1a5'; c.fillRect(92,428,86,16); c.fillStyle='#90a4ae'; for(let i=0;i<4;i++) c.fillRect(94+i*22,450,16,10); }
  else if(ex.id==='door'){ person(c,640,440,1,'#ffcc80'); c.fillStyle='#37474f'; c.fillRect(575,300,12,18); c.fillRect(703,300,12,18); if(Math.floor((done?0:t)*2)%2===0){ c.strokeStyle='rgba(183,28,28,0.6)'; c.setLineDash([5,5]); c.lineWidth=2; c.beginPath(); c.moveTo(587,309); c.lineTo(703,309); c.stroke(); c.setLineDash([]); } }
  else if(ex.id==='meter'){ c.strokeStyle='#455a64'; c.lineWidth=4; c.beginPath(); c.moveTo(150,520); c.lineTo(170,450); c.lineTo(190,520); c.stroke(); c.fillStyle='#263238'; rr(c,130,410,80,46,6); c.fill(); c.fillStyle='#90caf9'; c.beginPath(); c.arc(170,433,15,0,7); c.fill(); }
  else { c.fillStyle='#263238'; rr(c,90,470,150,40,14); c.fill(); c.fillStyle='#76ff03'; c.globalAlpha=0.7+0.3*Math.sin(done?0:t*3); c.beginPath(); c.arc(130,490,13,0,7); c.arc(200,490,13,0,7); c.fill(); c.globalAlpha=1; }
  // metal plate
  const px0=260, px1=580, py=392;
  c.fillStyle=dark?'#90a4ae':'#b0bec5'; rr(c,px0,py,px1-px0,26,6); c.fill(); c.fillStyle='#78909c'; c.fillRect(px0,py+20,px1-px0,6);
  label(c,tx('c.metal')+': φ = '+fmt(p.phi,2)+' eV',(px0+px1)/2,py+48,ink,16);
  // photons and electrons
  const n=Math.round(2+p.I/100*10), L=clamp(40+220*Math.sqrt(Math.max(r.ke,0)/5),40,260);
  for(let k=0;k<n;k++){ const u=done?((k+0.5)/n*0.9)%1:(t*0.45+k/n)%1, hx=px0+20+((k*97)%(px1-px0-40)), x1=sx+20, y1=sy+20, a=Math.atan2(py-y1,hx-x1);
    if(u<0.55){ const f=u/0.55; wiggle(c,x1+(hx-x1)*f,y1+(py-y1)*f,a,col); }
    else if(r.emit){ const f=(u-0.55)/0.45, ex2=hx+L*f*0.55, ey=py-6-L*f; c.fillStyle='#29b6f6'; c.beginPath(); c.arc(ex2,ey,6,0,7); c.fill(); c.strokeStyle='#e1f5fe'; c.lineWidth=2; c.beginPath(); c.moveTo(ex2-3,ey); c.lineTo(ex2+3,ey); c.stroke(); }
    else { const f=(u-0.55)/0.45; c.globalAlpha=1-f; c.fillStyle=col; c.beginPath(); c.arc(hx,py-4,8+14*f,0,7); c.fill(); c.globalAlpha=1; } }
  if(r.emit) label(c,'e⁻ → '+tx('c.e'),px1-40,py-L-30,'#29b6f6',15); else label(c,'✖ '+tx('c.none'),(px0+px1)/2,py-70,THEME.force,18);
  // energy bars: photon E beside φ + KE
  const bx=720, base=470, sc=clamp(250/Math.max(r.E,p.phi),20,90), hE=Math.max(r.E*sc,6), hP=p.phi*sc;
  c.fillStyle=col; rr(c,bx,base-hE,60,hE,6); c.fill();
  c.fillStyle='#78909c'; rr(c,bx+100,base-hP,60,hP,6); c.fill();
  if(r.emit){ c.fillStyle=THEME.good; rr(c,bx+100,base-hE,60,hE-hP,6); c.fill(); }
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(bx-10,base); c.lineTo(bx+170,base); c.stroke();
  label(c,'E = '+fmt(r.E,2)+' eV',bx+30,base-Math.max(hE,r.emit?0:hP)-18,ink,15); label(c,'φ',bx+130,base-hP/2,ink,15);
  if(r.emit) label(c,'KE = '+fmt(r.ke,2)+' eV',bx+130,base-hE-44,THEME.good,15);
  label(c,tx('c.photon'),bx+30,base+20,ink,14);
  readout(c,['λ = '+fmt(p.lam)+' nm','E = 1240 ÷ λ = '+fmt(r.E,2)+' eV','φ = '+fmt(p.phi,2)+' eV','KE = E − φ = '+(r.emit?fmt(r.ke,2)+' eV':'✖')],W-300,12);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{lam:fmt(p.lam),phi:fmt(p.phi,2)}),steps:['E = 1240 ÷ λ',`E = 1240 ÷ ${fmt(p.lam)} = ${fmt(r.E,2)} eV`,`KE = E − φ = ${fmt(r.E,2)} − ${fmt(p.phi,2)}`],ans:r.emit?`KE = ${fmt(r.ke,2)} eV`:tx('a1n')};
  const phi2=pick([1.24,2,2.48,3.1,4.96]);
  const q2={q:tx('q2',{phi:phi2}),steps:['λ₀ = 1240 ÷ φ',`λ₀ = 1240 ÷ ${phi2}`],ans:`λ₀ = ${fmt(1240/phi2)} nm`};
  const f3=pick([7,8,10,12]), E3=0.414*f3;
  const q3={q:tx('q3',{f:f3}),steps:['E = h × f',`E = 4.14 × 10⁻¹⁵ × ${f3} × 10¹⁴ = ${fmt(E3,2)} eV`,`KE = ${fmt(E3,2)} − 2.3`],ans:`KE = ${fmt(E3-2.3,2)} eV`};
  const v4=pick([0.5,1,1.5,2,2.5,3]);
  const q4={q:tx('q4',{v:v4}),steps:['KE = e × V₀',`KE = ${v4} eV = ${v4} × 1.6 × 10⁻¹⁹ J`],ans:`KE = ${fmt(1.6*v4,2)} × 10⁻¹⁹ J`};
  const k5=pick([2,3,4]), [l5,ph5]=pick([[310,2.0],[248,3.0],[400,2.1],[207,4.0]]), V5=1240/l5-ph5;
  const q5={q:tx('q5',{lam:l5,phi:ph5,k:k5}),steps:[`V₀ = (1240 ÷ ${l5} − ${ph5}) V = ${fmt(V5,2)} V`,tx('s5',{k:k5})],ans:tx('a5',{v:fmt(V5,2),k:k5})};
  const ph6=pick([2.07,2.28,3.1,4.14,4.97]), f6=ph6/4.14;
  const q6={q:tx('q6',{phi:ph6}),steps:['ν₀ = φ ÷ h',`ν₀ = ${ph6} eV ÷ (4.14 × 10⁻¹⁵ eV s)`],ans:`ν₀ = ${fmt(f6*10,2)} × 10¹⁴ Hz`};
  return [cur,q2,q3,q4,q5,q6];
},
parse(q,nums,setP,x){
  const take=v=>{ const n=nums.find(n=>n.kind!=='used'&&n.v===v); if(n) n.kind='used'; };
  let m; const K=x.KW;
  if((m=NM.exec(q))){ setP('lam',+m[1]); take(+m[1]); }
  else { const c=COL.find(([g])=>K[g]&&x.has(q,K[g])); if(c) setP('lam',c[1]); }
  if((m=EV.exec(q))){ setP('phi',+m[1]); take(+m[1]); }
  else { const mt=METAL.find(([g])=>K[g]&&x.has(q,K[g])); if(mt) setP('phi',mt[1]); }
  if((m=PCT.exec(q))){ setP('I',+m[1]); take(+m[1]); }
},
tests:[
  ["en","photoelectric effect: 550 nm light on a solar calculator cell, work function 1.1 eV","calc",{"lam":550,"phi":1.1}],
  ["en","automatic door sensor: 880 nm infrared on a photocell with work function 1.3 eV","door",{"lam":880,"phi":1.3}],
  ["en","light meter photocell with caesium, blue light, 80% brightness, photoelectric","meter",{"lam":460,"phi":2.1,"I":80}],
  ["en","night vision tube: 800 nm photons, work function 1.4 eV, 10% brightness","night",{"lam":800,"phi":1.4,"I":10}],
  ["es","efecto fotoeléctrico: luz de 550 nm en la calculadora solar, función de trabajo 1.1 eV","calc",{"lam":550,"phi":1.1}],
  ["es","sensor de puerta automática con infrarrojo de 880 nm, efecto fotoeléctrico, función de trabajo 1.3 eV","door",{"lam":880,"phi":1.3}],
  ["hi","प्रकाश-विद्युत प्रभाव: सौर कैलकुलेटर पर 550 nm प्रकाश, कार्य फलन 1.1 eV","calc",{"lam":550,"phi":1.1}],
  ["hi","नाइट विज़न ट्यूब: 800 nm फोटॉन, कार्य फलन 1.4 eV","night",{"lam":800,"phi":1.4}],
  ["te","కాంతి విద్యుత్ ఫలితం: లైట్ మీటర్‌పై 450 nm కాంతి, పని ప్రమేయం 2.1 eV","meter",{"lam":450,"phi":2.1}],
  ["te","స్వయంచాలక తలుపు సెన్సార్: 880 nm పరారుణ కాంతి, పని ప్రమేయం 1.3 eV","door",{"lam":880,"phi":1.3}],
  ["ta","ஒளிமின் விளைவு: சூரிய கணிப்பான் மீது 550 nm ஒளி, வெளியேற்று ஆற்றல் 1.1 eV","calc",{"lam":550,"phi":1.1}],
  ["ta","இரவுப் பார்வைக் குழாய்: 800 nm ஃபோட்டான், வெளியேற்று ஆற்றல் 1.4 eV","night",{"lam":800,"phi":1.4}],
  ["kn","ದ್ಯುತಿವಿದ್ಯುತ್ ಪರಿಣಾಮ: ಲೈಟ್ ಮೀಟರ್ ಮೇಲೆ 450 nm ಬೆಳಕು, ಕಾರ್ಯ ಫಲನ 2.1 eV","meter",{"lam":450,"phi":2.1}],
  ["kn","ಸ್ವಯಂಚಾಲಿತ ಬಾಗಿಲು ಸೆನ್ಸರ್: 880 nm ಅವಗೆಂಪು, ಕಾರ್ಯ ಫಲನ 1.3 eV","door",{"lam":880,"phi":1.3}]
],
i18n:{
 en:{
   "sw.k.uv":"ultraviolet (too violet to see)","sw.k.ir":"infrared (too red to see)","sw.k.vis":"visible","sw.q.calc":"A solar calculator's cell gets {k} light of {lam} nm (nm, nanometres: billionths of a metre; the wavelength sets the colour) at {I}% brightness.","sw.q.door":"A shop door sensor gets an {k} beam of {lam} nm (nm, nanometres: billionths of a metre; the wavelength sets the colour) at {I}% brightness.","sw.q.meter":"A stadium light meter gets {k} light of {lam} nm (nm, nanometres: billionths of a metre; the wavelength sets the colour) at {I}% brightness.","sw.q.night":"A night-vision tube gets faint {k} light of {lam} nm (nm, nanometres: billionths of a metre; the wavelength sets the colour) at {I}% brightness.","sw.idea":"Light comes in tiny packets, <b>photons</b>. One photon gives all its energy to one electron, but freeing the electron costs an \"exit fee\", the work function: {phi} eV (electron-volts: tiny energy units).","sw.E":"Photon energy = 1,240 ÷ {lam} {e} <b>{E} eV</b>. Shorter wavelength, bigger packet.","sw.emit":"{E} − {phi} {e} <b>{ke} eV</b> is left over, so electrons fly out with up to {ke} eV, about {v} km/s. Brighter light frees <b>more</b> electrons, not faster ones.","sw.none":"{E} eV is <b>less</b> than the {phi} eV fee, so <b>no electrons</b> come out, however bright the light. Only light shorter than 1,240 ÷ {phi} {e} {l0} nm works.","sw.uv":"Ultraviolet light harms eyes and skin: never look at a UV lamp.","sw.try1":"Try it: make the wavelength longer than {l0} nm and watch \"no electrons!\" appear.","sw.try2":"Try it: make the wavelength shorter than {l0} nm and watch electrons fly from the metal.",
  "name":"Photoelectric Effect",
  "fsub":"photon energy E = hf = hc ÷ λ (E in eV = 1240 ÷ λ in nm); electrons come out only if E > φ",
  "idea":"Light arrives in packets called photons. One photon gives all its energy to one electron. If that energy is more than the work function φ, the electron escapes and the leftover becomes its kinetic energy.",
  "p.lam":"wavelength λ","p.phi":"work function φ","p.I":"brightness",
  "ex.calc":"🧮 Solar calculator in class","ex.door":"🚪 Automatic shop door sensor","ex.meter":"📷 Light meter at the stadium","ex.night":"🌙 Night-vision tube in the forest",
  "v.E":"photon energy","v.f":"frequency","v.phi":"work function","v.l0":"threshold wavelength λ₀","v.ke":"maximum kinetic energy","v.v0":"stopping voltage","v.spd":"fastest electron speed","v.none":"none: E < φ",
  "t1":"Each photon of {lam} nm light carries E = 1240 ÷ λ = {E} eV. Freeing an electron costs φ = {phi} eV, so it leaves with up to {ke} eV of kinetic energy.",
  "t1n":"Each photon of {lam} nm light carries only {E} eV, less than the {phi} eV needed. No electrons come out, however bright the light is.",
  "t2":"Brighter light sends more photons each second, not stronger ones. At {I}% brightness the number of electrons changes, but their top energy does not.",
  "t2n":"Making it brighter only adds more photons of {E} eV, so still no electrons come out. Only a shorter wavelength (below {l0} nm) will work.",
  "t3":"Ask: why can dim violet light free electrons when very bright red light cannot? (One photon gives its energy to one electron: all or nothing.) Here the threshold is λ₀ = {l0} nm.",
  "t4.calc":"A solar calculator uses the inner photoelectric effect: light frees electrons inside silicon (about 1.1 eV is needed) and they flow as a current. Ordinary room light is enough.",
  "t4.door":"Automatic doors and lift doors shine an invisible infrared beam (about 880 nm) on a photocell. When you block the beam, the current stops and the door stays open.",
  "t4.meter":"A light meter measures the photocurrent: more light means more electrons each second and a bigger current, so the camera can set the exposure.",
  "t4.night":"A night-vision tube turns the few photons of starlight into electrons, multiplies them thousands of times and fires them at a glowing screen.",
  "q1":"On the board: light of wavelength {lam} nm falls on a surface with work function {phi} eV. Find the photon energy and the maximum kinetic energy of the electrons. (E in eV = 1240 ÷ λ in nm)",
  "a1n":"E < φ: no electrons are emitted",
  "q2":"A metal has a work function of {phi} eV. What is the longest wavelength of light that can free electrons from it?",
  "q3":"Light of frequency {f} × 10¹⁴ Hz falls on sodium (φ = 2.3 eV). Taking h = 4.14 × 10⁻¹⁵ eV·s, find the maximum kinetic energy of the electrons.",
  "q4":"Electrons from a photocell are just stopped by a reverse voltage of {v} V. What is their maximum kinetic energy in joules? (1 eV = 1.6 × 10⁻¹⁹ J)",
  "c.metal":"metal","c.photon":"photon","c.none":"no electrons!","c.uv":"ultraviolet","c.ir":"infrared","c.e":"electrons",
  "t5":"History: in 1887 Hertz saw that ultraviolet light on his spark gap made sparks jump more easily. Hallwachs and Lenard then showed that UV light knocks negative charges (electrons) out of a zinc plate or a metal plate in a vacuum tube.",
  "t6":"Lenard's observations: the current starts at once, with no delay; the photocurrent grows with brightness (here {I}%); but the stopping potential, here V₀ = {v} V, does not depend on brightness, only on frequency. Below the threshold frequency ν₀ = {f0} × 10¹⁴ Hz there is no current at all. Waves could not explain this; photons can.",
  "t6n":"Lenard's observations: below the threshold frequency ν₀ = {f0} × 10¹⁴ Hz no electrons come out however bright the light ({I}% now), and V₀ = {v} V has no meaning here. Above it, the current starts at once and grows with brightness, but the stopping potential depends only on frequency.",
  "q5":"Light of {lam} nm falls on a metal with φ = {phi} eV. Find the stopping potential. The intensity is then made {k} times bigger: what happens to the stopping potential and to the photocurrent?",
  "s5":"brighter light means more photons of the same energy: more electrons ({k} ×), but each with the same maximum KE",
  "a5":"V₀ = {v} V (unchanged); photocurrent × {k}",
  "q6":"A metal has a work function of {phi} eV. Find its threshold frequency."
 },
 es:{
   "sw.k.uv":"ultravioleta (demasiado violeta para verla)","sw.k.ir":"infrarroja (demasiado roja para verla)","sw.k.vis":"visible","sw.q.calc":"La celda de una calculadora solar recibe luz {k} de {lam} nm (nm, nanómetros: milmillonésimas de metro; la longitud de onda fija el color) al {I}% de brillo.","sw.q.door":"El sensor de la puerta de una tienda recibe un haz {k} de {lam} nm (nm, nanómetros: milmillonésimas de metro; la longitud de onda fija el color) al {I}% de brillo.","sw.q.meter":"Un fotómetro de estadio recibe luz {k} de {lam} nm (nm, nanómetros: milmillonésimas de metro; la longitud de onda fija el color) al {I}% de brillo.","sw.q.night":"Un tubo de visión nocturna recibe una débil luz {k} de {lam} nm (nm, nanómetros: milmillonésimas de metro; la longitud de onda fija el color) al {I}% de brillo.","sw.idea":"La luz llega en paquetitos, los <b>fotones</b>. Un fotón da toda su energía a un electrón, pero liberar el electrón cuesta una \"tarifa de salida\", la función de trabajo: {phi} eV (electronvoltios: unidades de energía diminutas).","sw.E":"Energía del fotón = 1,240 ÷ {lam} {e} <b>{E} eV</b>. Menor longitud de onda, paquete más grande.","sw.emit":"Sobran {E} − {phi} {e} <b>{ke} eV</b>, así que los electrones salen con hasta {ke} eV, unos {v} km/s. Una luz más brillante libera <b>más</b> electrones, no más rápidos.","sw.none":"{E} eV es <b>menos</b> que la tarifa de {phi} eV, así que <b>no sale ningún electrón</b>, por brillante que sea la luz. Solo sirve la luz más corta que 1,240 ÷ {phi} {e} {l0} nm.","sw.uv":"La luz ultravioleta daña los ojos y la piel: nunca mires una lámpara UV.","sw.try1":"Pruébalo: haz la longitud de onda mayor que {l0} nm y mira cómo aparece \"¡sin electrones!\".","sw.try2":"Pruébalo: haz la longitud de onda menor que {l0} nm y mira cómo salen electrones del metal.",
  "name":"Efecto fotoeléctrico",
  "fsub":"energía del fotón E = hf = hc ÷ λ (E en eV = 1240 ÷ λ en nm); solo salen electrones si E > φ",
  "idea":"La luz llega en paquetes llamados fotones. Un fotón da toda su energía a un solo electrón. Si esa energía supera la función de trabajo φ, el electrón escapa y lo que sobra es su energía cinética.",
  "p.lam":"longitud de onda λ","p.phi":"función de trabajo φ","p.I":"brillo",
  "ex.calc":"🧮 Calculadora solar en clase","ex.door":"🚪 Sensor de la puerta automática de una tienda","ex.meter":"📷 Fotómetro en el estadio","ex.night":"🌙 Tubo de visión nocturna en el bosque",
  "v.E":"energía del fotón","v.f":"frecuencia","v.phi":"función de trabajo","v.l0":"longitud de onda umbral λ₀","v.ke":"energía cinética máxima","v.v0":"potencial de frenado","v.spd":"velocidad del electrón más rápido","v.none":"ninguno: E < φ",
  "t1":"Cada fotón de luz de {lam} nm lleva E = 1240 ÷ λ = {E} eV. Liberar un electrón cuesta φ = {phi} eV, así que sale con hasta {ke} eV de energía cinética.",
  "t1n":"Cada fotón de luz de {lam} nm lleva solo {E} eV, menos que los {phi} eV necesarios. No sale ningún electrón, por muy brillante que sea la luz.",
  "t2":"Una luz más brillante envía más fotones por segundo, no fotones más fuertes. Con un brillo del {I}% cambia el número de electrones, pero no su energía máxima.",
  "t2n":"Subir el brillo solo añade más fotones de {E} eV, así que siguen sin salir electrones. Solo sirve una longitud de onda más corta (menos de {l0} nm).",
  "t3":"Pregunta: ¿por qué una luz violeta tenue libera electrones y una luz roja muy brillante no? (Un fotón da su energía a un electrón: todo o nada.) Aquí el umbral es λ₀ = {l0} nm.",
  "t4.calc":"Una calculadora solar usa el efecto fotoeléctrico interno: la luz libera electrones dentro del silicio (hace falta 1.1 eV) y estos circulan como corriente. Basta la luz de la sala.",
  "t4.door":"Las puertas automáticas y las de ascensor lanzan un haz infrarrojo invisible (unos 880 nm) hacia una fotocélula. Si cortas el haz, la corriente se detiene y la puerta sigue abierta.",
  "t4.meter":"Un fotómetro mide la fotocorriente: más luz significa más electrones por segundo y más corriente, y así la cámara ajusta la exposición.",
  "t4.night":"Un tubo de visión nocturna convierte los pocos fotones de la luz de las estrellas en electrones, los multiplica miles de veces y los lanza contra una pantalla que brilla.",
  "q1":"En la pizarra: luz de {lam} nm de longitud de onda incide sobre una superficie con función de trabajo {phi} eV. Halla la energía del fotón y la energía cinética máxima de los electrones. (E en eV = 1240 ÷ λ en nm)",
  "a1n":"E < φ: no se emiten electrones",
  "q2":"Un metal tiene una función de trabajo de {phi} eV. ¿Cuál es la mayor longitud de onda de luz que puede liberar electrones de él?",
  "q3":"Luz de frecuencia {f} × 10¹⁴ Hz incide sobre sodio (φ = 2.3 eV). Con h = 4.14 × 10⁻¹⁵ eV·s, halla la energía cinética máxima de los electrones.",
  "q4":"Los electrones de una fotocélula se detienen justo con un voltaje inverso de {v} V. ¿Cuál es su energía cinética máxima en julios? (1 eV = 1.6 × 10⁻¹⁹ J)",
  "c.metal":"placa","c.photon":"fotón","c.none":"¡sin electrones!","c.uv":"ultravioleta","c.ir":"infrarrojo","c.e":"electrones",
  "t5":"Historia: en 1887 Hertz vio que la luz ultravioleta sobre su descargador hacía saltar las chispas con más facilidad. Luego Hallwachs y Lenard mostraron que la luz UV arranca cargas negativas (electrones) de una placa de zinc o de una placa metálica dentro de un tubo de vacío.",
  "t6":"Observaciones de Lenard: la corriente empieza al instante, sin retraso; la fotocorriente crece con el brillo (aquí {I}%); pero el potencial de frenado, aquí V₀ = {v} V, no depende del brillo, solo de la frecuencia. Por debajo de la frecuencia umbral ν₀ = {f0} × 10¹⁴ Hz no hay corriente. Las ondas no lo explicaban; los fotones sí.",
  "t6n":"Observaciones de Lenard: por debajo de la frecuencia umbral ν₀ = {f0} × 10¹⁴ Hz no sale ningún electrón por brillante que sea la luz (ahora {I}%), y V₀ = {v} V no tiene sentido aquí. Por encima, la corriente empieza al instante y crece con el brillo, pero el potencial de frenado depende solo de la frecuencia.",
  "q5":"Luz de {lam} nm incide sobre un metal con φ = {phi} eV. Halla el potencial de frenado. Luego la intensidad se hace {k} veces mayor: ¿qué pasa con el potencial de frenado y con la fotocorriente?",
  "s5":"luz más brillante son más fotones de la misma energía: más electrones ({k} ×), pero cada uno con la misma energía cinética máxima",
  "a5":"V₀ = {v} V (no cambia); fotocorriente × {k}",
  "q6":"Un metal tiene una función de trabajo de {phi} eV. Halla su frecuencia umbral."
 },
 hi:{
   "sw.k.uv":"पराबैंगनी (देखने के लिए बहुत बैंगनी)","sw.k.ir":"अवरक्त (देखने के लिए बहुत लाल)","sw.k.vis":"दृश्य","sw.q.calc":"एक सौर कैलकुलेटर के सेल पर {I}% चमक पर {lam} nm (nm, नैनोमीटर: मीटर का अरबवाँ भाग; तरंगदैर्ध्य रंग तय करती है) का {k} प्रकाश पड़ता है।","sw.q.door":"दुकान के दरवाज़े के संवेदक पर {I}% चमक पर {lam} nm (nm, नैनोमीटर: मीटर का अरबवाँ भाग; तरंगदैर्ध्य रंग तय करती है) की {k} किरण पड़ती है।","sw.q.meter":"स्टेडियम के प्रकाश मीटर पर {I}% चमक पर {lam} nm (nm, नैनोमीटर: मीटर का अरबवाँ भाग; तरंगदैर्ध्य रंग तय करती है) का {k} प्रकाश पड़ता है।","sw.q.night":"रात्रि-दृष्टि नली पर {I}% चमक पर {lam} nm (nm, नैनोमीटर: मीटर का अरबवाँ भाग; तरंगदैर्ध्य रंग तय करती है) का धुँधला {k} प्रकाश पड़ता है।","sw.idea":"प्रकाश नन्हे पैकेटों, <b>फोटॉनों</b>, में आता है। एक फोटॉन अपनी सारी ऊर्जा एक इलेक्ट्रॉन को देता है, पर इलेक्ट्रॉन को छुड़ाने के लिए \"निकास शुल्क\" लगता है, कार्य फलन: {phi} eV (इलेक्ट्रॉन-वोल्ट: ऊर्जा की नन्ही इकाइयाँ)।","sw.E":"फोटॉन ऊर्जा = 1,240 ÷ {lam} {e} <b>{E} eV</b>। छोटी तरंगदैर्ध्य, बड़ा पैकेट।","sw.emit":"{E} − {phi} {e} <b>{ke} eV</b> बचता है, इसलिए इलेक्ट्रॉन अधिकतम {ke} eV के साथ, लगभग {v} km/s से निकलते हैं। तेज़ प्रकाश <b>अधिक</b> इलेक्ट्रॉन छुड़ाता है, तेज़ नहीं।","sw.none":"{E} eV, {phi} eV के शुल्क से <b>कम</b> है, इसलिए प्रकाश कितना भी तेज़ हो, <b>कोई इलेक्ट्रॉन नहीं</b> निकलता। केवल 1,240 ÷ {phi} {e} {l0} nm से छोटा प्रकाश काम करता है।","sw.uv":"पराबैंगनी प्रकाश आँखों और त्वचा को नुकसान पहुँचाता है: पराबैंगनी लैंप की ओर कभी मत देखिए।","sw.try1":"करके देखिए: तरंगदैर्ध्य को {l0} nm से लंबा कीजिए और \"कोई इलेक्ट्रॉन नहीं!\" आते देखिए।","sw.try2":"करके देखिए: तरंगदैर्ध्य को {l0} nm से छोटा कीजिए और धातु से इलेक्ट्रॉन उड़ते देखिए।",
  "name":"प्रकाश-विद्युत प्रभाव",
  "fsub":"फोटॉन की ऊर्जा E = hf = hc ÷ λ (eV में E = 1240 ÷ nm में λ); इलेक्ट्रॉन तभी निकलते हैं जब E > φ",
  "idea":"प्रकाश छोटे-छोटे पैकेटों में आता है जिन्हें फोटॉन कहते हैं। एक फोटॉन अपनी पूरी ऊर्जा एक ही इलेक्ट्रॉन को देता है। यदि यह ऊर्जा कार्य फलन φ से अधिक हो, तो इलेक्ट्रॉन बाहर निकल आता है और बची ऊर्जा उसकी गतिज ऊर्जा बनती है।",
  "p.lam":"तरंगदैर्ध्य λ","p.phi":"कार्य फलन φ","p.I":"चमक",
  "ex.calc":"🧮 कक्षा में सौर कैलकुलेटर","ex.door":"🚪 दुकान के स्वचालित दरवाज़े का सेंसर","ex.meter":"📷 स्टेडियम में प्रकाशमापी","ex.night":"🌙 जंगल में रात्रि-दृष्टि ट्यूब",
  "v.E":"फोटॉन की ऊर्जा","v.f":"आवृत्ति","v.phi":"कार्य फलन","v.l0":"देहली तरंगदैर्ध्य λ₀","v.ke":"अधिकतम गतिज ऊर्जा","v.v0":"निरोधी विभव","v.spd":"सबसे तेज़ इलेक्ट्रॉन की चाल","v.none":"कोई नहीं: E < φ",
  "t1":"{lam} nm प्रकाश का हर फोटॉन E = 1240 ÷ λ = {E} eV ऊर्जा लाता है। इलेक्ट्रॉन को मुक्त करने में φ = {phi} eV लगते हैं, इसलिए वह अधिकतम {ke} eV गतिज ऊर्जा के साथ निकलता है।",
  "t1n":"{lam} nm प्रकाश का हर फोटॉन केवल {E} eV लाता है, जो ज़रूरी {phi} eV से कम है। प्रकाश कितना भी तेज़ हो, कोई इलेक्ट्रॉन नहीं निकलता।",
  "t2":"तेज़ प्रकाश हर सेकंड ज़्यादा फोटॉन भेजता है, ज़्यादा ताकतवर फोटॉन नहीं। {I}% चमक पर इलेक्ट्रॉनों की संख्या बदलती है, उनकी अधिकतम ऊर्जा नहीं।",
  "t2n":"चमक बढ़ाने से बस {E} eV वाले और फोटॉन जुड़ते हैं, इसलिए अब भी कोई इलेक्ट्रॉन नहीं निकलता। केवल छोटी तरंगदैर्ध्य ({l0} nm से कम) काम करेगी।",
  "t3":"पूछिए: धीमा बैंगनी प्रकाश इलेक्ट्रॉन क्यों निकाल देता है, जबकि बहुत तेज़ लाल प्रकाश नहीं? (एक फोटॉन अपनी ऊर्जा एक इलेक्ट्रॉन को देता है: सब या कुछ नहीं।) यहाँ देहली λ₀ = {l0} nm है।",
  "t4.calc":"सौर कैलकुलेटर आंतरिक प्रकाश-विद्युत प्रभाव से चलता है: प्रकाश सिलिकॉन के भीतर इलेक्ट्रॉन मुक्त करता है (लगभग 1.1 eV चाहिए) और वे धारा बनकर बहते हैं। कमरे का साधारण प्रकाश भी काफ़ी है।",
  "t4.door":"स्वचालित दरवाज़े और लिफ्ट के दरवाज़े एक अदृश्य अवरक्त किरण (लगभग 880 nm) फोटो सेल पर डालते हैं। किरण रोकते ही धारा रुक जाती है और दरवाज़ा खुला रहता है।",
  "t4.meter":"प्रकाशमापी प्रकाश-विद्युत धारा मापता है: ज़्यादा प्रकाश यानी हर सेकंड ज़्यादा इलेक्ट्रॉन और बड़ी धारा; इससे कैमरा सही एक्सपोज़र तय करता है।",
  "t4.night":"रात्रि-दृष्टि ट्यूब तारों के प्रकाश के थोड़े-से फोटॉनों को इलेक्ट्रॉनों में बदलती है, उन्हें हज़ारों गुना बढ़ाती है और एक चमकने वाले पर्दे पर डालती है।",
  "q1":"बोर्ड पर: {lam} nm तरंगदैर्ध्य का प्रकाश {phi} eV कार्य फलन वाली सतह पर पड़ता है। फोटॉन की ऊर्जा और इलेक्ट्रॉनों की अधिकतम गतिज ऊर्जा ज्ञात कीजिए। (eV में E = 1240 ÷ nm में λ)",
  "a1n":"E < φ: कोई इलेक्ट्रॉन उत्सर्जित नहीं होता",
  "q2":"एक धातु का कार्य फलन {phi} eV है। उससे इलेक्ट्रॉन निकाल सकने वाले प्रकाश की अधिकतम तरंगदैर्ध्य कितनी है?",
  "q3":"{f} × 10¹⁴ Hz आवृत्ति का प्रकाश सोडियम (φ = 2.3 eV) पर पड़ता है। h = 4.14 × 10⁻¹⁵ eV·s लेकर इलेक्ट्रॉनों की अधिकतम गतिज ऊर्जा ज्ञात कीजिए।",
  "q4":"एक फोटो सेल के इलेक्ट्रॉन {v} V के उल्टे विभव से ठीक रुक जाते हैं। जूल में उनकी अधिकतम गतिज ऊर्जा कितनी है? (1 eV = 1.6 × 10⁻¹⁹ J)",
  "c.metal":"धातु","c.photon":"फोटॉन","c.none":"कोई इलेक्ट्रॉन नहीं!","c.uv":"पराबैंगनी","c.ir":"अवरक्त","c.e":"इलेक्ट्रॉन",
  "t5":"इतिहास: 1887 में हर्ट्ज़ ने देखा कि उनके स्फुलिंग अंतराल पर पराबैंगनी प्रकाश पड़ने से चिंगारियाँ आसानी से उछलती हैं। फिर हालवाक्स और लेनार्ड ने दिखाया कि पराबैंगनी प्रकाश जस्ते की प्लेट से या निर्वात नली में धातु की प्लेट से ऋण आवेश (इलेक्ट्रॉन) बाहर निकालता है।",
  "t6":"लेनार्ड के प्रेक्षण: धारा तुरंत शुरू होती है, कोई देरी नहीं; प्रकाश-विद्युत धारा चमक के साथ बढ़ती है (यहाँ {I}%); पर निरोधी विभव, यहाँ V₀ = {v} V, चमक पर नहीं, केवल आवृत्ति पर निर्भर है। देहली आवृत्ति ν₀ = {f0} × 10¹⁴ Hz से नीचे कोई धारा नहीं। तरंगें इसे नहीं समझा सकीं; फोटॉन समझाते हैं।",
  "t6n":"लेनार्ड के प्रेक्षण: देहली आवृत्ति ν₀ = {f0} × 10¹⁴ Hz से नीचे प्रकाश कितना भी तेज़ हो (अभी {I}%), कोई इलेक्ट्रॉन नहीं निकलता, और यहाँ V₀ = {v} V का कोई अर्थ नहीं। उसके ऊपर धारा तुरंत शुरू होती है और चमक के साथ बढ़ती है, पर निरोधी विभव केवल आवृत्ति पर निर्भर है।",
  "q5":"{lam} nm का प्रकाश φ = {phi} eV वाली धातु पर पड़ता है। निरोधी विभव ज्ञात कीजिए। फिर तीव्रता {k} गुना कर दी जाती है: निरोधी विभव और प्रकाश-विद्युत धारा का क्या होगा?",
  "s5":"तेज़ प्रकाश यानी उसी ऊर्जा के अधिक फोटॉन: अधिक इलेक्ट्रॉन ({k} ×), पर हर एक की अधिकतम गतिज ऊर्जा वही",
  "a5":"V₀ = {v} V (अपरिवर्तित); धारा × {k}",
  "q6":"एक धातु का कार्य फलन {phi} eV है। उसकी देहली आवृत्ति ज्ञात कीजिए।"
 },
 te:{
   "sw.k.uv":"అతినీలలోహిత (చూడలేనంత ఊదా)","sw.k.ir":"పరారుణ (చూడలేనంత ఎరుపు)","sw.k.vis":"కనిపించే","sw.q.calc":"ఒక సౌర కాలిక్యులేటర్ ఘటంపై {I}% ప్రకాశంతో {lam} nm (nm, నానోమీటర్లు: మీటరులో వంద కోట్లవ వంతు; తరంగదైర్ఘ్యం రంగును నిర్ణయిస్తుంది) {k} కాంతి పడుతుంది.","sw.q.door":"దుకాణం తలుపు సెన్సార్‌పై {I}% ప్రకాశంతో {lam} nm (nm, నానోమీటర్లు: మీటరులో వంద కోట్లవ వంతు; తరంగదైర్ఘ్యం రంగును నిర్ణయిస్తుంది) {k} కిరణం పడుతుంది.","sw.q.meter":"స్టేడియం కాంతి మీటర్‌పై {I}% ప్రకాశంతో {lam} nm (nm, నానోమీటర్లు: మీటరులో వంద కోట్లవ వంతు; తరంగదైర్ఘ్యం రంగును నిర్ణయిస్తుంది) {k} కాంతి పడుతుంది.","sw.q.night":"రాత్రి దృష్టి గొట్టంపై {I}% ప్రకాశంతో {lam} nm (nm, నానోమీటర్లు: మీటరులో వంద కోట్లవ వంతు; తరంగదైర్ఘ్యం రంగును నిర్ణయిస్తుంది) మసక {k} కాంతి పడుతుంది.","sw.idea":"కాంతి చిన్న పొట్లాలుగా, <b>ఫోటాన్‌లు</b>గా వస్తుంది. ఒక ఫోటాన్ తన శక్తి మొత్తం ఒక ఎలక్ట్రాన్‌కు ఇస్తుంది, కానీ ఎలక్ట్రాన్‌ను విడిపించడానికి \"నిష్క్రమణ రుసుము\" అయిన పని ప్రమేయం కావాలి: {phi} eV (ఎలక్ట్రాన్ వోల్టులు: చిన్న శక్తి ప్రమాణాలు).","sw.E":"ఫోటాన్ శక్తి = 1,240 ÷ {lam} {e} <b>{E} eV</b>. తరంగదైర్ఘ్యం తక్కువైతే పొట్లం పెద్దది.","sw.emit":"{E} − {phi} {e} <b>{ke} eV</b> మిగులుతుంది, కాబట్టి ఎలక్ట్రాన్‌లు గరిష్ఠంగా {ke} eV తో, సుమారు {v} km/s వేగంతో బయటకు ఎగురుతాయి. ప్రకాశవంతమైన కాంతి <b>ఎక్కువ</b> ఎలక్ట్రాన్‌లను విడిపిస్తుంది, వేగమైనవి కాదు.","sw.none":"{E} eV, {phi} eV రుసుము కన్నా <b>తక్కువ</b>, కాబట్టి కాంతి ఎంత ప్రకాశవంతమైనా <b>ఎలక్ట్రాన్‌లు రావు</b>. 1,240 ÷ {phi} {e} {l0} nm కన్నా తక్కువ తరంగదైర్ఘ్యం గల కాంతి మాత్రమే పనిచేస్తుంది.","sw.uv":"అతినీలలోహిత కాంతి కళ్ళకు, చర్మానికి హాని చేస్తుంది: అతినీలలోహిత దీపం వైపు ఎప్పుడూ చూడకండి.","sw.try1":"ప్రయత్నించండి: తరంగదైర్ఘ్యాన్ని {l0} nm కన్నా పెంచి, \"ఎలక్ట్రాన్లు రావు!\" కనిపించడం చూడండి.","sw.try2":"ప్రయత్నించండి: తరంగదైర్ఘ్యాన్ని {l0} nm కన్నా తగ్గించి, లోహం నుండి ఎలక్ట్రాన్‌లు ఎగరడం చూడండి.",
  "name":"కాంతి విద్యుత్ ఫలితం",
  "fsub":"ఫోటాన్ శక్తి E = hf = hc ÷ λ (eV లో E = 1240 ÷ nm లో λ); E > φ అయితేనే ఎలక్ట్రాన్లు బయటకు వస్తాయి",
  "idea":"కాంతి ఫోటాన్లు అనే చిన్న ప్యాకెట్లుగా వస్తుంది. ఒక ఫోటాన్ తన పూర్తి శక్తిని ఒకే ఎలక్ట్రాన్‌కు ఇస్తుంది. ఆ శక్తి పని ప్రమేయం φ కంటే ఎక్కువైతే ఎలక్ట్రాన్ బయటపడుతుంది; మిగిలిన శక్తి దాని గతిజ శక్తి అవుతుంది.",
  "p.lam":"తరంగదైర్ఘ్యం λ","p.phi":"పని ప్రమేయం φ","p.I":"ప్రకాశం",
  "ex.calc":"🧮 తరగతిలో సౌర కాలిక్యులేటర్","ex.door":"🚪 దుకాణం స్వయంచాలక తలుపు సెన్సార్","ex.meter":"📷 స్టేడియంలో కాంతి మాపకం","ex.night":"🌙 అడవిలో రాత్రి దృష్టి గొట్టం",
  "v.E":"ఫోటాన్ శక్తి","v.f":"పౌనఃపున్యం","v.phi":"పని ప్రమేయం","v.l0":"ఆరంభ తరంగదైర్ఘ్యం λ₀","v.ke":"గరిష్ఠ గతిజ శక్తి","v.v0":"నిరోధక పొటెన్షియల్","v.spd":"అత్యంత వేగమైన ఎలక్ట్రాన్ వేగం","v.none":"ఏమీ లేదు: E < φ",
  "t1":"{lam} nm కాంతిలోని ప్రతి ఫోటాన్ E = 1240 ÷ λ = {E} eV శక్తిని తెస్తుంది. ఎలక్ట్రాన్‌ను విడిపించడానికి φ = {phi} eV ఖర్చవుతుంది, కాబట్టి అది గరిష్ఠంగా {ke} eV గతిజ శక్తితో బయటకు వస్తుంది.",
  "t1n":"{lam} nm కాంతిలోని ప్రతి ఫోటాన్ {E} eV మాత్రమే తెస్తుంది, కావలసిన {phi} eV కంటే తక్కువ. కాంతి ఎంత ప్రకాశవంతంగా ఉన్నా ఒక్క ఎలక్ట్రాన్ కూడా రాదు.",
  "t2":"ప్రకాశవంతమైన కాంతి సెకనుకు ఎక్కువ ఫోటాన్లను పంపుతుంది, బలమైన ఫోటాన్లను కాదు. {I}% ప్రకాశం వద్ద ఎలక్ట్రాన్ల సంఖ్య మారుతుంది, వాటి గరిష్ఠ శక్తి మారదు.",
  "t2n":"ప్రకాశం పెంచితే {E} eV ఫోటాన్లే ఎక్కువవుతాయి, కాబట్టి ఇప్పటికీ ఎలక్ట్రాన్లు రావు. తక్కువ తరంగదైర్ఘ్యం ({l0} nm కంటే తక్కువ) మాత్రమే పని చేస్తుంది.",
  "t3":"అడగండి: మసక ఊదా కాంతి ఎలక్ట్రాన్లను విడిపిస్తుంది, కానీ చాలా ప్రకాశవంతమైన ఎరుపు కాంతి ఎందుకు విడిపించలేదు? (ఒక ఫోటాన్ తన శక్తిని ఒక ఎలక్ట్రాన్‌కే ఇస్తుంది: అంతా లేదా ఏమీ లేదు.) ఇక్కడ ఆరంభ విలువ λ₀ = {l0} nm.",
  "t4.calc":"సౌర కాలిక్యులేటర్ అంతర్గత కాంతి విద్యుత్ ఫలితంతో పని చేస్తుంది: కాంతి సిలికాన్ లోపల ఎలక్ట్రాన్లను విడిపిస్తుంది (సుమారు 1.1 eV కావాలి), అవి విద్యుత్ ప్రవాహంగా కదులుతాయి. గదిలోని మామూలు కాంతి చాలు.",
  "t4.door":"స్వయంచాలక తలుపులు, లిఫ్ట్ తలుపులు కనిపించని పరారుణ కిరణాన్ని (సుమారు 880 nm) ఫోటో సెల్‌పై వేస్తాయి. మీరు కిరణాన్ని అడ్డుకుంటే ప్రవాహం ఆగి తలుపు తెరిచే ఉంటుంది.",
  "t4.meter":"కాంతి మాపకం ఫోటో విద్యుత్ ప్రవాహాన్ని కొలుస్తుంది: ఎక్కువ కాంతి అంటే సెకనుకు ఎక్కువ ఎలక్ట్రాన్లు, పెద్ద ప్రవాహం; దాంతో కెమెరా సరైన ఎక్స్‌పోజర్ నిర్ణయిస్తుంది.",
  "t4.night":"రాత్రి దృష్టి గొట్టం నక్షత్రాల కాంతిలోని కొద్ది ఫోటాన్లను ఎలక్ట్రాన్లుగా మార్చి, వేల రెట్లు పెంచి, మెరిసే తెరపై పడేలా చేస్తుంది.",
  "q1":"బోర్డుపై: {lam} nm తరంగదైర్ఘ్యం గల కాంతి {phi} eV పని ప్రమేయం గల తలంపై పడుతుంది. ఫోటాన్ శక్తిని, ఎలక్ట్రాన్ల గరిష్ఠ గతిజ శక్తిని కనుగొనండి. (eV లో E = 1240 ÷ nm లో λ)",
  "a1n":"E < φ: ఎలక్ట్రాన్లు ఉద్గారం కావు",
  "q2":"ఒక లోహం పని ప్రమేయం {phi} eV. దాని నుంచి ఎలక్ట్రాన్లను విడిపించగల కాంతి గరిష్ఠ తరంగదైర్ఘ్యం ఎంత?",
  "q3":"{f} × 10¹⁴ Hz పౌనఃపున్యం గల కాంతి సోడియం (φ = 2.3 eV) పై పడుతుంది. h = 4.14 × 10⁻¹⁵ eV·s తీసుకుని ఎలక్ట్రాన్ల గరిష్ఠ గతిజ శక్తి కనుగొనండి.",
  "q4":"ఒక ఫోటో సెల్ ఎలక్ట్రాన్లు {v} V వ్యతిరేక వోల్టేజితో సరిగ్గా ఆగిపోతాయి. జౌల్‌లలో వాటి గరిష్ఠ గతిజ శక్తి ఎంత? (1 eV = 1.6 × 10⁻¹⁹ J)",
  "c.metal":"లోహం","c.photon":"ఫోటాన్","c.none":"ఎలక్ట్రాన్లు రావు!","c.uv":"అతినీలలోహిత","c.ir":"పరారుణ","c.e":"ఎలక్ట్రాన్లు",
  "t5":"చరిత్ర: 1887లో హెర్ట్జ్ తన స్పార్క్ అంతరంపై అతినీలలోహిత కాంతి పడితే నిప్పురవ్వలు సులువుగా దూకుతాయని గమనించాడు. తర్వాత హాల్‌వాక్స్, లెనార్డ్ అతినీలలోహిత కాంతి జింక్ పలక నుంచి లేదా శూన్య నాళంలోని లోహపు పలక నుంచి రుణ ఆవేశాలను (ఎలక్ట్రాన్లను) బయటకు నెడుతుందని చూపారు.",
  "t6":"లెనార్డ్ పరిశీలనలు: విద్యుత్ ప్రవాహం వెంటనే మొదలవుతుంది, ఆలస్యం లేదు; కాంతి విద్యుత్ ప్రవాహం ప్రకాశంతో పెరుగుతుంది (ఇక్కడ {I}%); కానీ నిరోధక పొటెన్షియల్, ఇక్కడ V₀ = {v} V, ప్రకాశంపై కాదు, పౌనఃపున్యంపై మాత్రమే ఆధారపడుతుంది. ఆరంభ పౌనఃపున్యం ν₀ = {f0} × 10¹⁴ Hz కన్నా తక్కువైతే ప్రవాహమే ఉండదు. తరంగాలు దీన్ని వివరించలేకపోయాయి; ఫోటాన్లు వివరిస్తాయి.",
  "t6n":"లెనార్డ్ పరిశీలనలు: ఆరంభ పౌనఃపున్యం ν₀ = {f0} × 10¹⁴ Hz కన్నా తక్కువైతే కాంతి ఎంత ప్రకాశంగా ఉన్నా (ఇప్పుడు {I}%) ఎలక్ట్రాన్లు రావు, ఇక్కడ V₀ = {v} V కు అర్థం లేదు. దానికన్నా ఎక్కువైతే ప్రవాహం వెంటనే మొదలై ప్రకాశంతో పెరుగుతుంది, కానీ నిరోధక పొటెన్షియల్ పౌనఃపున్యంపై మాత్రమే ఆధారపడుతుంది.",
  "q5":"{lam} nm కాంతి φ = {phi} eV గల లోహంపై పడుతుంది. నిరోధక పొటెన్షియల్ కనుక్కోండి. తర్వాత తీవ్రతను {k} రెట్లు పెంచారు: నిరోధక పొటెన్షియల్‌కు, కాంతి విద్యుత్ ప్రవాహానికి ఏమవుతుంది?",
  "s5":"ఎక్కువ ప్రకాశం అంటే అదే శక్తి గల ఎక్కువ ఫోటాన్లు: ఎక్కువ ఎలక్ట్రాన్లు ({k} ×), కానీ ప్రతి దానికీ అదే గరిష్ఠ గతిజ శక్తి",
  "a5":"V₀ = {v} V (మారదు); ప్రవాహం × {k}",
  "q6":"ఒక లోహపు పని ప్రమేయం {phi} eV. దాని ఆరంభ పౌనఃపున్యం కనుక్కోండి."
 },
 ta:{
   "sw.k.uv":"புற ஊதா (பார்க்க முடியாத அளவு ஊதா)","sw.k.ir":"அகச்சிவப்பு (பார்க்க முடியாத அளவு சிவப்பு)","sw.k.vis":"கண்ணுக்குத் தெரியும்","sw.q.calc":"ஒரு சூரியக் கணிப்பானின் கலத்தின் மீது {I}% பிரகாசத்தில் {lam} nm (nm, நானோமீட்டர்: மீட்டரின் நூறு கோடியில் ஒரு பங்கு; அலைநீளம் நிறத்தைத் தீர்மானிக்கிறது) {k} ஒளி விழுகிறது.","sw.q.door":"கடைக் கதவு உணரியின் மீது {I}% பிரகாசத்தில் {lam} nm (nm, நானோமீட்டர்: மீட்டரின் நூறு கோடியில் ஒரு பங்கு; அலைநீளம் நிறத்தைத் தீர்மானிக்கிறது) {k} கதிர் விழுகிறது.","sw.q.meter":"அரங்க ஒளி மானியின் மீது {I}% பிரகாசத்தில் {lam} nm (nm, நானோமீட்டர்: மீட்டரின் நூறு கோடியில் ஒரு பங்கு; அலைநீளம் நிறத்தைத் தீர்மானிக்கிறது) {k} ஒளி விழுகிறது.","sw.q.night":"இரவுப் பார்வைக் குழாயின் மீது {I}% பிரகாசத்தில் {lam} nm (nm, நானோமீட்டர்: மீட்டரின் நூறு கோடியில் ஒரு பங்கு; அலைநீளம் நிறத்தைத் தீர்மானிக்கிறது) மங்கலான {k} ஒளி விழுகிறது.","sw.idea":"ஒளி சிறு பொட்டலங்களாக, <b>ஃபோட்டான்களாக</b> வருகிறது. ஒரு ஃபோட்டான் தன் முழு ஆற்றலையும் ஒரு எலக்ட்ரானுக்குத் தருகிறது, ஆனால் எலக்ட்ரானை விடுவிக்க \"வெளியேறும் கட்டணம்\" ஆன வெளியேற்று ஆற்றல் தேவை: {phi} eV (எலக்ட்ரான் வோல்ட்: சிறு ஆற்றல் அலகுகள்).","sw.E":"ஃபோட்டான் ஆற்றல் = 1,240 ÷ {lam} {e} <b>{E} eV</b>. குறைந்த அலைநீளம், பெரிய பொட்டலம்.","sw.emit":"{E} − {phi} {e} <b>{ke} eV</b> மீதமாகிறது, எனவே எலக்ட்ரான்கள் அதிகபட்சம் {ke} eV உடன், சுமார் {v} km/s வேகத்தில் வெளியே பறக்கின்றன. பிரகாசமான ஒளி <b>அதிக</b> எலக்ட்ரான்களை விடுவிக்கிறது, வேகமானவற்றை அல்ல.","sw.none":"{E} eV என்பது {phi} eV கட்டணத்தைவிடக் <b>குறைவு</b>, எனவே ஒளி எவ்வளவு பிரகாசமாக இருந்தாலும் <b>எலக்ட்ரான் எதுவும்</b> வெளிவராது. 1,240 ÷ {phi} {e} {l0} nm என்பதைவிடக் குறைந்த அலைநீள ஒளி மட்டுமே வேலை செய்யும்.","sw.uv":"புற ஊதா ஒளி கண்களையும் தோலையும் பாதிக்கும்: புற ஊதா விளக்கை ஒருபோதும் நேராகப் பார்க்காதீர்கள்.","sw.try1":"செய்து பாருங்கள்: அலைநீளத்தை {l0} nm என்பதைவிட நீளமாக்கி, \"எலக்ட்ரான் இல்லை!\" தோன்றுவதைப் பாருங்கள்.","sw.try2":"செய்து பாருங்கள்: அலைநீளத்தை {l0} nm என்பதைவிடக் குறைத்து, உலோகத்திலிருந்து எலக்ட்ரான்கள் பறப்பதைப் பாருங்கள்.",
  "name":"ஒளிமின் விளைவு",
  "fsub":"ஃபோட்டான் ஆற்றல் E = hf = hc ÷ λ (eV இல் E = 1240 ÷ nm இல் λ); E > φ ஆனால் மட்டுமே எலக்ட்ரான்கள் வெளிவரும்",
  "idea":"ஒளி ஃபோட்டான்கள் எனும் சிறு பொதிகளாக வருகிறது. ஒரு ஃபோட்டான் தன் முழு ஆற்றலையும் ஒரே ஒரு எலக்ட்ரானுக்குத் தருகிறது. அந்த ஆற்றல் வெளியேற்று ஆற்றல் φ ஐ விட அதிகமானால் எலக்ட்ரான் வெளியேறும்; மீதி அதன் இயக்க ஆற்றல் ஆகிறது.",
  "p.lam":"அலைநீளம் λ","p.phi":"வெளியேற்று ஆற்றல் φ","p.I":"ஒளிர்வு",
  "ex.calc":"🧮 வகுப்பறையில் சூரிய கணிப்பான்","ex.door":"🚪 கடையின் தானியங்கி கதவு உணரி","ex.meter":"📷 விளையாட்டரங்கில் ஒளிமானி","ex.night":"🌙 காட்டில் இரவுப் பார்வைக் குழாய்",
  "v.E":"ஃபோட்டான் ஆற்றல்","v.f":"அதிர்வெண்","v.phi":"வெளியேற்று ஆற்றல்","v.l0":"பயன் தொடக்க அலைநீளம் λ₀","v.ke":"பெரும இயக்க ஆற்றல்","v.v0":"நிறுத்து மின்னழுத்தம்","v.spd":"வேகமான எலக்ட்ரானின் வேகம்","v.none":"இல்லை: E < φ",
  "t1":"{lam} nm ஒளியின் ஒவ்வொரு ஃபோட்டானும் E = 1240 ÷ λ = {E} eV ஆற்றலைக் கொண்டுவருகிறது. எலக்ட்ரானை விடுவிக்க φ = {phi} eV செலவாகிறது; எனவே அது அதிகபட்சம் {ke} eV இயக்க ஆற்றலுடன் வெளியேறுகிறது.",
  "t1n":"{lam} nm ஒளியின் ஒவ்வொரு ஃபோட்டானும் {E} eV மட்டுமே கொண்டுவருகிறது; தேவையான {phi} eV ஐ விடக் குறைவு. ஒளி எவ்வளவு பிரகாசமாக இருந்தாலும் எலக்ட்ரான் வெளிவராது.",
  "t2":"பிரகாசமான ஒளி ஒவ்வொரு வினாடியும் அதிக ஃபோட்டான்களை அனுப்புகிறது, வலிமையான ஃபோட்டான்களை அல்ல. {I}% ஒளிர்வில் எலக்ட்ரான்களின் எண்ணிக்கை மாறுகிறது, அவற்றின் பெரும ஆற்றல் மாறுவதில்லை.",
  "t2n":"ஒளிர்வைக் கூட்டினால் {E} eV ஃபோட்டான்கள் மட்டுமே அதிகமாகும்; எனவே இன்னும் எலக்ட்ரான் வராது. குறைந்த அலைநீளம் ({l0} nm க்குக் கீழ்) மட்டுமே வேலை செய்யும்.",
  "t3":"கேளுங்கள்: மங்கலான ஊதா ஒளி எலக்ட்ரான்களை விடுவிக்கிறது, மிகப் பிரகாசமான சிவப்பு ஒளி ஏன் முடியவில்லை? (ஒரு ஃபோட்டான் தன் ஆற்றலை ஒரு எலக்ட்ரானுக்கே தருகிறது: முழுவதும் அல்லது ஒன்றுமில்லை.) இங்கே தொடக்க அலைநீளம் λ₀ = {l0} nm.",
  "t4.calc":"சூரிய கணிப்பான் உள் ஒளிமின் விளைவால் இயங்குகிறது: ஒளி சிலிக்கானுக்குள் எலக்ட்ரான்களை விடுவிக்கிறது (சுமார் 1.1 eV தேவை), அவை மின்னோட்டமாகப் பாய்கின்றன. அறையின் சாதாரண ஒளியே போதும்.",
  "t4.door":"தானியங்கி கதவுகளும் லிஃப்ட் கதவுகளும் கண்ணுக்குத் தெரியாத அகச்சிவப்புக் கற்றையை (சுமார் 880 nm) ஒளிமின்கலத்தின் மீது செலுத்துகின்றன. கற்றையை மறைத்தால் மின்னோட்டம் நின்று கதவு திறந்தே இருக்கும்.",
  "t4.meter":"ஒளிமானி ஒளிமின்னோட்டத்தை அளக்கிறது: அதிக ஒளி என்றால் ஒவ்வொரு வினாடியும் அதிக எலக்ட்ரான்கள், பெரிய மின்னோட்டம்; அதைக் கொண்டு கேமரா ஒளிப்பதிவு அளவை அமைக்கிறது.",
  "t4.night":"இரவுப் பார்வைக் குழாய் விண்மீன் ஒளியின் சில ஃபோட்டான்களை எலக்ட்ரான்களாக மாற்றி, ஆயிரக்கணக்கான மடங்கு பெருக்கி, ஒளிரும் திரையில் மோதச் செய்கிறது.",
  "q1":"பலகையில்: {lam} nm அலைநீள ஒளி {phi} eV வெளியேற்று ஆற்றல் கொண்ட பரப்பின் மீது விழுகிறது. ஃபோட்டான் ஆற்றலையும் எலக்ட்ரான்களின் பெரும இயக்க ஆற்றலையும் காண்க. (eV இல் E = 1240 ÷ nm இல் λ)",
  "a1n":"E < φ: எலக்ட்ரான்கள் உமிழப்படுவதில்லை",
  "q2":"ஒரு உலோகத்தின் வெளியேற்று ஆற்றல் {phi} eV. அதிலிருந்து எலக்ட்ரான்களை விடுவிக்கக்கூடிய ஒளியின் பெரும அலைநீளம் என்ன?",
  "q3":"{f} × 10¹⁴ Hz அதிர்வெண் கொண்ட ஒளி சோடியத்தின் (φ = 2.3 eV) மீது விழுகிறது. h = 4.14 × 10⁻¹⁵ eV·s எனக் கொண்டு எலக்ட்ரான்களின் பெரும இயக்க ஆற்றலைக் காண்க.",
  "q4":"ஒரு ஒளிமின்கலத்தின் எலக்ட்ரான்கள் {v} V எதிர் மின்னழுத்தத்தால் சரியாக நிறுத்தப்படுகின்றன. ஜூலில் அவற்றின் பெரும இயக்க ஆற்றல் என்ன? (1 eV = 1.6 × 10⁻¹⁹ J)",
  "c.metal":"உலோகம்","c.photon":"ஃபோட்டான்","c.none":"எலக்ட்ரான் இல்லை!","c.uv":"புற ஊதா","c.ir":"அகச்சிவப்பு","c.e":"எலக்ட்ரான்கள்",
  "t5":"வரலாறு: 1887 இல் ஹெர்ட்ஸ், தன் மின்பொறி இடைவெளியில் புற ஊதா ஒளி விழுந்தால் பொறிகள் எளிதாகத் தாவுவதைக் கண்டார். பின்னர் ஹால்வாக்ஸ், லெனார்டு ஆகியோர் புற ஊதா ஒளி துத்தநாகத் தகட்டிலிருந்து அல்லது வெற்றிடக் குழாயிலுள்ள உலோகத் தகட்டிலிருந்து எதிர் மின்னூட்டங்களை (எலக்ட்ரான்களை) வெளியேற்றுவதைக் காட்டினர்.",
  "t6":"லெனார்டின் கண்டறிதல்கள்: மின்னோட்டம் உடனே தொடங்குகிறது, தாமதம் இல்லை; ஒளிமின்னோட்டம் ஒளிர்வுடன் கூடுகிறது (இங்கு {I}%); ஆனால் நிறுத்து மின்னழுத்தம், இங்கு V₀ = {v} V, ஒளிர்வைச் சாராமல் அதிர்வெண்ணை மட்டுமே சார்ந்தது. பயன் தொடக்க அதிர்வெண் ν₀ = {f0} × 10¹⁴ Hz க்குக் கீழே மின்னோட்டமே இல்லை. அலைகளால் இதை விளக்க முடியவில்லை; ஃபோட்டான்கள் விளக்குகின்றன.",
  "t6n":"லெனார்டின் கண்டறிதல்கள்: பயன் தொடக்க அதிர்வெண் ν₀ = {f0} × 10¹⁴ Hz க்குக் கீழே ஒளி எவ்வளவு பிரகாசமாக இருந்தாலும் (இப்போது {I}%) எலக்ட்ரான் வெளிவருவதில்லை; இங்கு V₀ = {v} V க்குப் பொருளில்லை. அதற்கு மேல் மின்னோட்டம் உடனே தொடங்கி ஒளிர்வுடன் கூடுகிறது, ஆனால் நிறுத்து மின்னழுத்தம் அதிர்வெண்ணை மட்டுமே சார்ந்தது.",
  "q5":"{lam} nm ஒளி φ = {phi} eV உள்ள உலோகத்தின் மீது விழுகிறது. நிறுத்து மின்னழுத்தம் காண்க. பின் செறிவு {k} மடங்கு ஆக்கப்படுகிறது: நிறுத்து மின்னழுத்தத்துக்கும் ஒளிமின்னோட்டத்துக்கும் என்ன ஆகும்?",
  "s5":"பிரகாசமான ஒளி என்றால் அதே ஆற்றலுள்ள அதிக ஃபோட்டான்கள்: அதிக எலக்ட்ரான்கள் ({k} ×), ஆனால் ஒவ்வொன்றுக்கும் அதே பெரும இயக்க ஆற்றல்",
  "a5":"V₀ = {v} V (மாறாது); மின்னோட்டம் × {k}",
  "q6":"ஒரு உலோகத்தின் வெளியேற்று ஆற்றல் {phi} eV. அதன் பயன் தொடக்க அதிர்வெண்ணைக் காண்க."
 },
 kn:{
   "sw.k.uv":"ನೇರಳಾತೀತ (ಕಾಣಲಾಗದಷ್ಟು ನೇರಳೆ)","sw.k.ir":"ಅವಗೆಂಪು (ಕಾಣಲಾಗದಷ್ಟು ಕೆಂಪು)","sw.k.vis":"ಕಣ್ಣಿಗೆ ಕಾಣುವ","sw.q.calc":"ಒಂದು ಸೌರ ಕ್ಯಾಲ್ಕುಲೇಟರ್‌ನ ಕೋಶದ ಮೇಲೆ {I}% ಹೊಳಪಿನಲ್ಲಿ {lam} nm (nm, ನ್ಯಾನೋಮೀಟರ್: ಮೀಟರಿನ ನೂರು ಕೋಟಿಯ ಒಂದು ಭಾಗ; ತರಂಗದೂರ ಬಣ್ಣವನ್ನು ನಿರ್ಧರಿಸುತ್ತದೆ) {k} ಬೆಳಕು ಬೀಳುತ್ತದೆ.","sw.q.door":"ಅಂಗಡಿಯ ಬಾಗಿಲಿನ ಸಂವೇದಕದ ಮೇಲೆ {I}% ಹೊಳಪಿನಲ್ಲಿ {lam} nm (nm, ನ್ಯಾನೋಮೀಟರ್: ಮೀಟರಿನ ನೂರು ಕೋಟಿಯ ಒಂದು ಭಾಗ; ತರಂಗದೂರ ಬಣ್ಣವನ್ನು ನಿರ್ಧರಿಸುತ್ತದೆ) {k} ಕಿರಣ ಬೀಳುತ್ತದೆ.","sw.q.meter":"ಕ್ರೀಡಾಂಗಣದ ಬೆಳಕಿನ ಮೀಟರ್ ಮೇಲೆ {I}% ಹೊಳಪಿನಲ್ಲಿ {lam} nm (nm, ನ್ಯಾನೋಮೀಟರ್: ಮೀಟರಿನ ನೂರು ಕೋಟಿಯ ಒಂದು ಭಾಗ; ತರಂಗದೂರ ಬಣ್ಣವನ್ನು ನಿರ್ಧರಿಸುತ್ತದೆ) {k} ಬೆಳಕು ಬೀಳುತ್ತದೆ.","sw.q.night":"ರಾತ್ರಿ ದೃಷ್ಟಿ ಕೊಳವೆಯ ಮೇಲೆ {I}% ಹೊಳಪಿನಲ್ಲಿ {lam} nm (nm, ನ್ಯಾನೋಮೀಟರ್: ಮೀಟರಿನ ನೂರು ಕೋಟಿಯ ಒಂದು ಭಾಗ; ತರಂಗದೂರ ಬಣ್ಣವನ್ನು ನಿರ್ಧರಿಸುತ್ತದೆ) ಮಂದ {k} ಬೆಳಕು ಬೀಳುತ್ತದೆ.","sw.idea":"ಬೆಳಕು ಸಣ್ಣ ಪೊಟ್ಟಣಗಳಾಗಿ, <b>ಫೋಟಾನ್‌ಗಳಾಗಿ</b> ಬರುತ್ತದೆ. ಒಂದು ಫೋಟಾನ್ ತನ್ನ ಎಲ್ಲಾ ಶಕ್ತಿಯನ್ನು ಒಂದು ಎಲೆಕ್ಟ್ರಾನ್‌ಗೆ ಕೊಡುತ್ತದೆ, ಆದರೆ ಎಲೆಕ್ಟ್ರಾನ್ ಬಿಡಿಸಲು \"ನಿರ್ಗಮನ ಶುಲ್ಕ\" ಆದ ಕಾರ್ಯ ಫಲನ ಬೇಕು: {phi} eV (ಎಲೆಕ್ಟ್ರಾನ್ ವೋಲ್ಟ್: ಸಣ್ಣ ಶಕ್ತಿ ಏಕಮಾನಗಳು).","sw.E":"ಫೋಟಾನ್ ಶಕ್ತಿ = 1,240 ÷ {lam} {e} <b>{E} eV</b>. ಕಡಿಮೆ ತರಂಗದೂರ, ದೊಡ್ಡ ಪೊಟ್ಟಣ.","sw.emit":"{E} − {phi} {e} <b>{ke} eV</b> ಉಳಿಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಗರಿಷ್ಠ {ke} eV ಜೊತೆ, ಸುಮಾರು {v} km/s ವೇಗದಲ್ಲಿ ಹೊರಹಾರುತ್ತವೆ. ಹೊಳೆಯುವ ಬೆಳಕು <b>ಹೆಚ್ಚು</b> ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಬಿಡಿಸುತ್ತದೆ, ವೇಗದವನ್ನಲ್ಲ.","sw.none":"{E} eV ಎಂಬುದು {phi} eV ಶುಲ್ಕಕ್ಕಿಂತ <b>ಕಡಿಮೆ</b>, ಆದ್ದರಿಂದ ಬೆಳಕು ಎಷ್ಟೇ ಹೊಳೆದರೂ <b>ಯಾವ ಎಲೆಕ್ಟ್ರಾನ್ ಕೂಡ</b> ಹೊರಬರುವುದಿಲ್ಲ. 1,240 ÷ {phi} {e} {l0} nm ಗಿಂತ ಕಡಿಮೆ ತರಂಗದೂರದ ಬೆಳಕು ಮಾತ್ರ ಕೆಲಸ ಮಾಡುತ್ತದೆ.","sw.uv":"ನೇರಳಾತೀತ ಬೆಳಕು ಕಣ್ಣು ಮತ್ತು ಚರ್ಮಕ್ಕೆ ಹಾನಿ ಮಾಡುತ್ತದೆ: ನೇರಳಾತೀತ ದೀಪವನ್ನು ಎಂದೂ ನೋಡಬೇಡಿ.","sw.try1":"ಮಾಡಿ ನೋಡಿ: ತರಂಗದೂರವನ್ನು {l0} nm ಗಿಂತ ಉದ್ದ ಮಾಡಿ, \"ಎಲೆಕ್ಟ್ರಾನ್ ಇಲ್ಲ!\" ಕಾಣಿಸಿಕೊಳ್ಳುವುದನ್ನು ನೋಡಿ.","sw.try2":"ಮಾಡಿ ನೋಡಿ: ತರಂಗದೂರವನ್ನು {l0} nm ಗಿಂತ ಕಡಿಮೆ ಮಾಡಿ, ಲೋಹದಿಂದ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಹಾರುವುದನ್ನು ನೋಡಿ.",
  "name":"ದ್ಯುತಿವಿದ್ಯುತ್ ಪರಿಣಾಮ",
  "fsub":"ಫೋಟಾನ್ ಶಕ್ತಿ E = hf = hc ÷ λ (eV ಯಲ್ಲಿ E = 1240 ÷ nm ನಲ್ಲಿ λ); E > φ ಆದರೆ ಮಾತ್ರ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಹೊರಬರುತ್ತವೆ",
  "idea":"ಬೆಳಕು ಫೋಟಾನ್‌ಗಳೆಂಬ ಸಣ್ಣ ಪೊಟ್ಟಣಗಳಾಗಿ ಬರುತ್ತದೆ. ಒಂದು ಫೋಟಾನ್ ತನ್ನ ಪೂರ್ಣ ಶಕ್ತಿಯನ್ನು ಒಂದೇ ಎಲೆಕ್ಟ್ರಾನ್‌ಗೆ ಕೊಡುತ್ತದೆ. ಆ ಶಕ್ತಿ ಕಾರ್ಯ ಫಲನ φ ಗಿಂತ ಹೆಚ್ಚಿದ್ದರೆ ಎಲೆಕ್ಟ್ರಾನ್ ಹೊರಬರುತ್ತದೆ; ಉಳಿದ ಶಕ್ತಿ ಅದರ ಚಲನ ಶಕ್ತಿಯಾಗುತ್ತದೆ.",
  "p.lam":"ತರಂಗದೂರ λ","p.phi":"ಕಾರ್ಯ ಫಲನ φ","p.I":"ಪ್ರಕಾಶ",
  "ex.calc":"🧮 ತರಗತಿಯಲ್ಲಿ ಸೌರ ಕ್ಯಾಲ್ಕುಲೇಟರ್","ex.door":"🚪 ಅಂಗಡಿಯ ಸ್ವಯಂಚಾಲಿತ ಬಾಗಿಲು ಸೆನ್ಸರ್","ex.meter":"📷 ಕ್ರೀಡಾಂಗಣದಲ್ಲಿ ಬೆಳಕು ಮಾಪಕ","ex.night":"🌙 ಕಾಡಿನಲ್ಲಿ ರಾತ್ರಿ ದೃಷ್ಟಿ ನಳಿಕೆ",
  "v.E":"ಫೋಟಾನ್ ಶಕ್ತಿ","v.f":"ಆವೃತ್ತಿ","v.phi":"ಕಾರ್ಯ ಫಲನ","v.l0":"ಆರಂಭಿಕ ತರಂಗದೂರ λ₀","v.ke":"ಗರಿಷ್ಠ ಚಲನ ಶಕ್ತಿ","v.v0":"ನಿಲುಗಡೆ ವಿಭವ","v.spd":"ಅತಿ ವೇಗದ ಎಲೆಕ್ಟ್ರಾನ್ ವೇಗ","v.none":"ಇಲ್ಲ: E < φ",
  "t1":"{lam} nm ಬೆಳಕಿನ ಪ್ರತಿ ಫೋಟಾನ್ E = 1240 ÷ λ = {E} eV ಶಕ್ತಿ ತರುತ್ತದೆ. ಎಲೆಕ್ಟ್ರಾನ್ ಬಿಡಿಸಲು φ = {phi} eV ಬೇಕು, ಆದ್ದರಿಂದ ಅದು ಗರಿಷ್ಠ {ke} eV ಚಲನ ಶಕ್ತಿಯೊಂದಿಗೆ ಹೊರಬರುತ್ತದೆ.",
  "t1n":"{lam} nm ಬೆಳಕಿನ ಪ್ರತಿ ಫೋಟಾನ್ ಕೇವಲ {E} eV ತರುತ್ತದೆ, ಬೇಕಾದ {phi} eV ಗಿಂತ ಕಡಿಮೆ. ಬೆಳಕು ಎಷ್ಟೇ ಪ್ರಖರವಾಗಿದ್ದರೂ ಒಂದೂ ಎಲೆಕ್ಟ್ರಾನ್ ಹೊರಬರುವುದಿಲ್ಲ.",
  "t2":"ಪ್ರಖರ ಬೆಳಕು ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಹೆಚ್ಚು ಫೋಟಾನ್‌ಗಳನ್ನು ಕಳುಹಿಸುತ್ತದೆ, ಬಲಿಷ್ಠ ಫೋಟಾನ್‌ಗಳನ್ನಲ್ಲ. {I}% ಪ್ರಕಾಶದಲ್ಲಿ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳ ಸಂಖ್ಯೆ ಬದಲಾಗುತ್ತದೆ, ಅವುಗಳ ಗರಿಷ್ಠ ಶಕ್ತಿಯಲ್ಲ.",
  "t2n":"ಪ್ರಕಾಶ ಹೆಚ್ಚಿಸಿದರೆ {E} eV ಫೋಟಾನ್‌ಗಳೇ ಹೆಚ್ಚಾಗುತ್ತವೆ, ಆದ್ದರಿಂದ ಈಗಲೂ ಎಲೆಕ್ಟ್ರಾನ್ ಬರುವುದಿಲ್ಲ. ಕಡಿಮೆ ತರಂಗದೂರ ({l0} nm ಗಿಂತ ಕಡಿಮೆ) ಮಾತ್ರ ಕೆಲಸ ಮಾಡುತ್ತದೆ.",
  "t3":"ಕೇಳಿ: ಮಂದ ನೇರಳೆ ಬೆಳಕು ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಬಿಡಿಸುತ್ತದೆ, ಆದರೆ ಅತಿ ಪ್ರಖರ ಕೆಂಪು ಬೆಳಕು ಏಕೆ ಬಿಡಿಸಲಾರದು? (ಒಂದು ಫೋಟಾನ್ ತನ್ನ ಶಕ್ತಿಯನ್ನು ಒಂದೇ ಎಲೆಕ್ಟ್ರಾನ್‌ಗೆ ಕೊಡುತ್ತದೆ: ಎಲ್ಲವೂ ಅಥವಾ ಏನೂ ಇಲ್ಲ.) ಇಲ್ಲಿ ಆರಂಭಿಕ ತರಂಗದೂರ λ₀ = {l0} nm.",
  "t4.calc":"ಸೌರ ಕ್ಯಾಲ್ಕುಲೇಟರ್ ಆಂತರಿಕ ದ್ಯುತಿವಿದ್ಯುತ್ ಪರಿಣಾಮದಿಂದ ಕೆಲಸ ಮಾಡುತ್ತದೆ: ಬೆಳಕು ಸಿಲಿಕಾನ್ ಒಳಗೆ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಬಿಡಿಸುತ್ತದೆ (ಸುಮಾರು 1.1 eV ಬೇಕು), ಅವು ವಿದ್ಯುತ್ ಪ್ರವಾಹವಾಗಿ ಹರಿಯುತ್ತವೆ. ಕೋಣೆಯ ಸಾಮಾನ್ಯ ಬೆಳಕೇ ಸಾಕು.",
  "t4.door":"ಸ್ವಯಂಚಾಲಿತ ಬಾಗಿಲುಗಳು ಮತ್ತು ಲಿಫ್ಟ್ ಬಾಗಿಲುಗಳು ಕಾಣದ ಅವಗೆಂಪು ಕಿರಣವನ್ನು (ಸುಮಾರು 880 nm) ದ್ಯುತಿಕೋಶದ ಮೇಲೆ ಬೀರುತ್ತವೆ. ನೀವು ಕಿರಣವನ್ನು ತಡೆದರೆ ಪ್ರವಾಹ ನಿಂತು ಬಾಗಿಲು ತೆರೆದೇ ಇರುತ್ತದೆ.",
  "t4.meter":"ಬೆಳಕು ಮಾಪಕವು ದ್ಯುತಿಪ್ರವಾಹವನ್ನು ಅಳೆಯುತ್ತದೆ: ಹೆಚ್ಚು ಬೆಳಕು ಎಂದರೆ ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಹೆಚ್ಚು ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು, ದೊಡ್ಡ ಪ್ರವಾಹ; ಅದರಿಂದ ಕ್ಯಾಮೆರಾ ಸರಿಯಾದ ಬೆಳಕಿನ ಪ್ರಮಾಣವನ್ನು ಹೊಂದಿಸುತ್ತದೆ.",
  "t4.night":"ರಾತ್ರಿ ದೃಷ್ಟಿ ನಳಿಕೆ ನಕ್ಷತ್ರಗಳ ಬೆಳಕಿನ ಕೆಲವು ಫೋಟಾನ್‌ಗಳನ್ನು ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳಾಗಿ ಬದಲಿಸಿ, ಸಾವಿರಾರು ಪಟ್ಟು ಹೆಚ್ಚಿಸಿ, ಹೊಳೆಯುವ ತೆರೆಯ ಮೇಲೆ ಬೀಳಿಸುತ್ತದೆ.",
  "q1":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: {lam} nm ತರಂಗದೂರದ ಬೆಳಕು {phi} eV ಕಾರ್ಯ ಫಲನದ ಮೇಲ್ಮೈ ಮೇಲೆ ಬೀಳುತ್ತದೆ. ಫೋಟಾನ್ ಶಕ್ತಿ ಮತ್ತು ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳ ಗರಿಷ್ಠ ಚಲನ ಶಕ್ತಿಯನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ. (eV ಯಲ್ಲಿ E = 1240 ÷ nm ನಲ್ಲಿ λ)",
  "a1n":"E < φ: ಯಾವ ಎಲೆಕ್ಟ್ರಾನ್ ಕೂಡ ಉತ್ಸರ್ಜನೆಯಾಗುವುದಿಲ್ಲ",
  "q2":"ಒಂದು ಲೋಹದ ಕಾರ್ಯ ಫಲನ {phi} eV. ಅದರಿಂದ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಬಿಡಿಸಬಲ್ಲ ಬೆಳಕಿನ ಗರಿಷ್ಠ ತರಂಗದೂರ ಎಷ್ಟು?",
  "q3":"{f} × 10¹⁴ Hz ಆವೃತ್ತಿಯ ಬೆಳಕು ಸೋಡಿಯಂ (φ = 2.3 eV) ಮೇಲೆ ಬೀಳುತ್ತದೆ. h = 4.14 × 10⁻¹⁵ eV·s ಎಂದು ತೆಗೆದುಕೊಂಡು ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳ ಗರಿಷ್ಠ ಚಲನ ಶಕ್ತಿ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"ಒಂದು ದ್ಯುತಿಕೋಶದ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು {v} V ವಿರುದ್ಧ ವೋಲ್ಟೇಜ್‌ನಿಂದ ಸರಿಯಾಗಿ ನಿಲ್ಲುತ್ತವೆ. ಜೂಲ್‌ಗಳಲ್ಲಿ ಅವುಗಳ ಗರಿಷ್ಠ ಚಲನ ಶಕ್ತಿ ಎಷ್ಟು? (1 eV = 1.6 × 10⁻¹⁹ J)",
  "c.metal":"ಲೋಹ","c.photon":"ಫೋಟಾನ್","c.none":"ಎಲೆಕ್ಟ್ರಾನ್ ಇಲ್ಲ!","c.uv":"ನೇರಳಾತೀತ","c.ir":"ಅವಗೆಂಪು","c.e":"ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು",
  "t5":"ಇತಿಹಾಸ: 1887 ರಲ್ಲಿ ಹರ್ಟ್ಜ್ ತನ್ನ ಕಿಡಿ ಅಂತರದ ಮೇಲೆ ನೇರಳಾತೀತ ಬೆಳಕು ಬಿದ್ದರೆ ಕಿಡಿಗಳು ಸುಲಭವಾಗಿ ಹಾರುವುದನ್ನು ಗಮನಿಸಿದ. ನಂತರ ಹಾಲ್‌ವಾಕ್ಸ್ ಮತ್ತು ಲೆನಾರ್ಡ್ ನೇರಳಾತೀತ ಬೆಳಕು ಸತುವಿನ ಫಲಕದಿಂದ ಅಥವಾ ನಿರ್ವಾತ ನಳಿಕೆಯೊಳಗಿನ ಲೋಹದ ಫಲಕದಿಂದ ಋಣ ಆವೇಶಗಳನ್ನು (ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು) ಹೊರಹಾಕುತ್ತದೆ ಎಂದು ತೋರಿಸಿದರು.",
  "t6":"ಲೆನಾರ್ಡ್‌ನ ವೀಕ್ಷಣೆಗಳು: ಪ್ರವಾಹ ತಕ್ಷಣ ಆರಂಭವಾಗುತ್ತದೆ, ವಿಳಂಬವಿಲ್ಲ; ದ್ಯುತಿ ಪ್ರವಾಹ ಪ್ರಕಾಶದೊಂದಿಗೆ ಹೆಚ್ಚುತ್ತದೆ (ಇಲ್ಲಿ {I}%); ಆದರೆ ನಿಲುಗಡೆ ವಿಭವ, ಇಲ್ಲಿ V₀ = {v} V, ಪ್ರಕಾಶದ ಮೇಲಲ್ಲ, ಆವೃತ್ತಿಯ ಮೇಲೆ ಮಾತ್ರ ಅವಲಂಬಿತ. ಹೊಸ್ತಿಲು ಆವೃತ್ತಿ ν₀ = {f0} × 10¹⁴ Hz ಗಿಂತ ಕೆಳಗೆ ಪ್ರವಾಹವೇ ಇಲ್ಲ. ತರಂಗಗಳು ಇದನ್ನು ವಿವರಿಸಲಾಗಲಿಲ್ಲ; ಫೋಟಾನ್‌ಗಳು ವಿವರಿಸುತ್ತವೆ.",
  "t6n":"ಲೆನಾರ್ಡ್‌ನ ವೀಕ್ಷಣೆಗಳು: ಹೊಸ್ತಿಲು ಆವೃತ್ತಿ ν₀ = {f0} × 10¹⁴ Hz ಗಿಂತ ಕೆಳಗೆ ಬೆಳಕು ಎಷ್ಟೇ ಪ್ರಖರವಾಗಿದ್ದರೂ (ಈಗ {I}%) ಎಲೆಕ್ಟ್ರಾನ್ ಹೊರಬರುವುದಿಲ್ಲ; ಇಲ್ಲಿ V₀ = {v} V ಗೆ ಅರ್ಥವಿಲ್ಲ. ಅದರ ಮೇಲೆ ಪ್ರವಾಹ ತಕ್ಷಣ ಆರಂಭವಾಗಿ ಪ್ರಕಾಶದೊಂದಿಗೆ ಹೆಚ್ಚುತ್ತದೆ, ಆದರೆ ನಿಲುಗಡೆ ವಿಭವ ಆವೃತ್ತಿಯ ಮೇಲೆ ಮಾತ್ರ ಅವಲಂಬಿತ.",
  "q5":"{lam} nm ಬೆಳಕು φ = {phi} eV ಇರುವ ಲೋಹದ ಮೇಲೆ ಬೀಳುತ್ತದೆ. ನಿಲುಗಡೆ ವಿಭವ ಕಂಡುಹಿಡಿಯಿರಿ. ನಂತರ ತೀವ್ರತೆಯನ್ನು {k} ಪಟ್ಟು ಮಾಡಲಾಗಿದೆ: ನಿಲುಗಡೆ ವಿಭವ ಮತ್ತು ದ್ಯುತಿ ಪ್ರವಾಹಕ್ಕೆ ಏನಾಗುತ್ತದೆ?",
  "s5":"ಪ್ರಖರ ಬೆಳಕು ಎಂದರೆ ಅದೇ ಶಕ್ತಿಯ ಹೆಚ್ಚು ಫೋಟಾನ್‌ಗಳು: ಹೆಚ್ಚು ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ({k} ×), ಆದರೆ ಪ್ರತಿಯೊಂದಕ್ಕೂ ಅದೇ ಗರಿಷ್ಠ ಚಲನ ಶಕ್ತಿ",
  "a5":"V₀ = {v} V (ಬದಲಾಗದು); ಪ್ರವಾಹ × {k}",
  "q6":"ಒಂದು ಲೋಹದ ಕಾರ್ಯ ಫಲನ {phi} eV. ಅದರ ಹೊಸ್ತಿಲು ಆವೃತ್ತಿ ಕಂಡುಹಿಡಿಯಿರಿ."
 }
},
kw:{
  en:{law:["lenard","hallwachs","stopping potential","photoelectric","photo-electric","work function","threshold frequency","threshold wavelength","photon","photocell","stopping potential"],
    ex:{calc:["solar calculator","calculator","solar cell"],door:["automatic door","door sensor","lift door","elevator door","infrared beam"],meter:["light meter","exposure meter","lux meter"],night:["night vision","night-vision","image intensifier"]},
    param:{lam:["wavelength"],phi:["work"],I:["brightness"]},pb:["photoelectric","work function","photon","photocell"],
    uv:["ultraviolet","uv light"," uv "],violet:["violet"],blue:["blue"],green:["green"],yellow:["yellow"],red:[" red "],ir:["infrared","infra-red"," ir "],
    mcs:["caesium","cesium"],mna:["sodium"],mk:["potassium"],msi:["silicon"],mzn:["zinc"],mcu:["copper"]},
  es:{law:["lenard","potencial de frenado","fotoeléctrico","fotoelectrico","función de trabajo","función trabajo","frecuencia umbral","fotón","fotones","fotocélula"],
    ex:{calc:["calculadora","celda solar"],door:["puerta automática","sensor de puerta","puerta del ascensor"],meter:["fotómetro","exposímetro","medidor de luz"],night:["visión nocturna"]},
    param:{lam:["longitud de onda"],phi:["función de trabajo"],I:["brillo"]},pb:["fotoeléctrico","fotoelectrico","función de trabajo","fotón","fotocélula"],
    uv:["ultravioleta"],violet:["violeta"],blue:["azul"],green:["verde"],yellow:["amarill"],red:["rojo","roja"],ir:["infrarroj"],
    mcs:["cesio"],mna:["sodio"],mk:["potasio"],msi:["silicio"],mzn:["cinc","zinc"],mcu:["cobre"]},
  hi:{law:["लेनार्ड","निरोधी विभव","प्रकाश-विद्युत","प्रकाश विद्युत","प्रकाशविद्युत","कार्य फलन","देहली आवृत्ति","फोटॉन","फ़ोटॉन","फोटो सेल"],
    ex:{calc:["कैलकुलेटर","सौर सेल"],door:["स्वचालित दरवाज़","स्वचालित दरवाज","दरवाज़े का सेंसर","लिफ्ट का दरवाज़ा"],meter:["लाइट मीटर","प्रकाशमापी"],night:["नाइट विज़न","नाइट विजन","रात्रि-दृष्टि","रात्रि दृष्टि"]},
    param:{lam:["तरंगदैर्ध्य"],phi:["कार्य फलन"],I:["चमक"]},pb:["प्रकाश-विद्युत","प्रकाश विद्युत","प्रकाशविद्युत","कार्य फलन","फोटॉन","फ़ोटॉन"],
    uv:["पराबैंगनी"],violet:["बैंगनी"],blue:["नीला","नीले"],green:["हरा","हरे"],yellow:["पीला","पीले"],red:["लाल"],ir:["अवरक्त"],
    mcs:["सीज़ियम","सीजियम"],mna:["सोडियम"],mk:["पोटैशियम"],msi:["सिलिकॉन"],mzn:["जस्ता","जिंक"],mcu:["ताँबा","तांबा"]},
  te:{law:["లెనార్డ్","నిరోధక పొటెన్షియల్","కాంతి విద్యుత్","కాంతివిద్యుత్","పని ప్రమేయ","పనిప్రమేయ","ఆరంభ పౌనఃపున్య","ఫోటాన్","ఫోటో ఎలక్ట్రిక్"],
    ex:{calc:["కాలిక్యులేటర్","సౌర ఘట"],door:["స్వయంచాలక తలుపు","తలుపు సెన్సార్","లిఫ్ట్ తలుపు"],meter:["లైట్ మీటర్","కాంతి మాపక","కాంతిమాపక"],night:["నైట్ విజన్","రాత్రి దృష్టి"]},
    param:{lam:["తరంగదైర్ఘ్య"],phi:["పని ప్రమేయ"],I:["ప్రకాశ"]},pb:["కాంతి విద్యుత్","కాంతివిద్యుత్","పని ప్రమేయ","పనిప్రమేయ","ఫోటాన్"],
    uv:["అతినీలలోహిత"],violet:["ఊదా"],blue:["నీలి","నీలం"],green:["ఆకుపచ్చ"],yellow:["పసుపు"],red:["ఎరుపు","ఎర్ర"],ir:["పరారుణ"],
    mcs:["సీజియం"],mna:["సోడియం"],mk:["పొటాషియం"],msi:["సిలికాన్"],mzn:["జింక్","తుత్తునాగ"],mcu:["రాగి"]},
  ta:{law:["லெனார்டு","நிறுத்து மின்னழுத்த","ஒளிமின்","வெளியேற்று ஆற்றல்","பயன் தொடக்க அதிர்வெண்","ஃபோட்டான்","போட்டான்"],
    ex:{calc:["கணிப்பான்","சூரிய மின்கல"],door:["தானியங்கி கதவு","கதவு உணரி","லிஃப்ட் கதவு"],meter:["ஒளிமானி","லைட் மீட்டர்"],night:["இரவுப் பார்வை","இரவு பார்வை","நைட் விஷன்"]},
    param:{lam:["அலைநீள"],phi:["வெளியேற்று ஆற்றல்"],I:["ஒளிர்வு"]},pb:["ஒளிமின்","வெளியேற்று ஆற்றல்","ஃபோட்டான்"],
    uv:["புற ஊதா"],violet:["ஊதா ஒளி"],blue:["நீல"],green:["பச்சை"],yellow:["மஞ்சள்"],red:["சிவப்பு"],ir:["அகச்சிவப்பு"],
    mcs:["சீசியம்"],mna:["சோடியம்"],mk:["பொட்டாசியம்"],msi:["சிலிக்கான்"],mzn:["துத்தநாக"],mcu:["தாமிர","செம்பு"]},
  kn:{law:["ಲೆನಾರ್ಡ್","ನಿಲುಗಡೆ ವಿಭವ","ದ್ಯುತಿವಿದ್ಯುತ್","ದ್ಯುತಿ ವಿದ್ಯುತ್","ಕಾರ್ಯ ಫಲನ","ಆರಂಭಿಕ ಆವೃತ್ತಿ","ಫೋಟಾನ್"],
    ex:{calc:["ಕ್ಯಾಲ್ಕುಲೇಟರ್","ಸೌರ ಕೋಶ"],door:["ಸ್ವಯಂಚಾಲಿತ ಬಾಗಿಲು","ಬಾಗಿಲು ಸೆನ್ಸರ್","ಲಿಫ್ಟ್ ಬಾಗಿಲು"],meter:["ಲೈಟ್ ಮೀಟರ್","ಬೆಳಕು ಮಾಪಕ"],night:["ನೈಟ್ ವಿಷನ್","ರಾತ್ರಿ ದೃಷ್ಟಿ"]},
    param:{lam:["ತರಂಗದೂರ"],phi:["ಕಾರ್ಯ ಫಲನ"],I:["ಪ್ರಕಾಶ"]},pb:["ದ್ಯುತಿವಿದ್ಯುತ್","ದ್ಯುತಿ ವಿದ್ಯುತ್","ಕಾರ್ಯ ಫಲನ","ಫೋಟಾನ್"],
    uv:["ನೇರಳಾತೀತ"],violet:["ನೇರಳೆ"],blue:["ನೀಲಿ"],green:["ಹಸಿರು"],yellow:["ಹಳದಿ"],red:["ಕೆಂಪು"],ir:["ಅವಗೆಂಪು"],
    mcs:["ಸೀಸಿಯಂ"],mna:["ಸೋಡಿಯಂ"],mk:["ಪೊಟ್ಯಾಸಿಯಂ"],msi:["ಸಿಲಿಕಾನ್"],mzn:["ಸತು"],mcu:["ತಾಮ್ರ"]}
}
});
})(window.TB);
