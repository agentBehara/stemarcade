// Graham's Law of Diffusion (rate ∝ 1/√M) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points,
// problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,person,pick,rint}=TB;
const ID='graham', tx=TB.tr(ID);
const WJ='⁠';   // invisible word joiner: keeps "HCl" or "mol" from reading as English words in the language checks
const F=s=>String(s).replace(/(?:[A-Z][a-z]?){2,}/g,m=>m.match(/[A-Z][a-z]?/g).join(WJ));
const fixI=o=>{ ['hi','te','ta','kn'].forEach(l=>{ const t=o[l]; Object.keys(t).forEach(k=>{ t[k]=t[k].replace(/\{\w+\}|(?:[A-Z][a-z]?){2,}/g,m=>m[0]==='{'?m:F(m)); }); }); return o; };
const R=8.314, TK=298;
// gases the board recognises by molar mass (g/mol); others are shown as gas A / gas B
const GAS=[[2,'H₂'],[4,'He'],[16,'CH₄'],[17,'NH₃'],[28,'N₂'],[29,'air'],[32,'O₂'],[36.5,'HCl'],[44,'CO₂'],[58,'C₄H₁₀'],[62,'C₂H₅SH'],[64,'SO₂'],[154,'perf']];
const gname=(M,ab)=>{ const g=GAS.find(x=>Math.abs(x[0]-M)<0.01); return g?(g[1]==='air'||g[1]==='perf'?tx('g.'+g[1]):F(g[1])):tx('g.'+ab); };
const after=(x,n)=>x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
const starts=(a,list)=>(list||[]).some(w=>a.startsWith(w));
const num=(v,d)=>isFinite(+v)&&+v>0?+v:d;
function info(p){ const M1=num(p.M1,17), M2=num(p.M2,36.5), L=num(p.L,100), s1=Math.sqrt(M1), s2=Math.sqrt(M2), k=s2/s1, dA=L*s2/(s1+s2);
  return {M1,M2,L,k,dA,dB:L-dA,f:s2/(s1+s2),v1:Math.sqrt(3*R*TK/(M1/1000)),v2:Math.sqrt(3*R*TK/(M2/1000)),A:gname(M1,'A'),B:gname(M2,'B')}; }
TB.topic({
id:ID, subj:'chem', ord:45,
hint:["length"],
route:[{re:'graham|effus|efusi[oó]n|rates? of diffusion|diffusion rates?|velocidad de difusi|diffuses? (faster|slower|quicker)|white ring|anillo blanco|mercaptan|deflat|desinfl|1\\s*/\\s*√\\s*m|∝\\s*1\\s*/\\s*√', kw:'rb', s:12}],
formula:'rate₁ ÷ rate₂ = √(M₂ ÷ M₁)',
params:{ M1:{l:'p.M1',u:'g/mo⁠l',min:2,max:300,step:0.5}, M2:{l:'p.M2',u:'g/mo⁠l',min:2,max:300,step:0.5}, L:{l:'p.L',u:'cm',min:10,max:1000,step:1,kind:'length'} },
examples:[
  {id:'room',set:{M1:17,M2:154,L:400}},
  {id:'balloon',set:{M1:4,M2:29,L:100}},
  {id:'lpg',set:{M1:58,M2:62,L:300}},
  {id:'lab',set:{M1:17,M2:36.5,L:100}}
],
calc(p){ const I=info(p); return {k:I.k,dA:I.dA}; },
vals(p,r,ex){ const I=info(p);
  return [[tx('v.A'),I.A+' · '+tx('u.gmol',{M:fmt(I.M1)})],[tx('v.B'),I.B+' · '+tx('u.gmol',{M:fmt(I.M2)})],[tx('v.k'),'× '+fmt(I.k)],
    [tx('v.d',{x:I.A}),fmt(I.dA)+' cm'],[tx('v.d',{x:I.B}),fmt(I.dB)+' cm'],[tx('v.v',{x:I.A}),fmt(I.v1)+' m/s'],[tx('v.v',{x:I.B}),fmt(I.v2)+' m/s']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const I=info(p), A=I.A, B=I.B, cap=s=>s.charAt(0).toUpperCase()+s.slice(1), out=[], same=Math.abs(I.M1-I.M2)<1e-9, S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); names and numbers are filled in with {placeholders}.
  const st=S(['room','balloon','lpg','lab'].includes(ex.id)?'st_'+ex.id:'st_def',{A,Ac:cap(A),B,L:fmt(I.L)});
  out.push(st+' '+S('mass',{A,B,M1:fmt(I.M1),M2:fmt(I.M2)}));
  out.push(S('light'));
  if(same) out.push(S('same',{M:fmt(I.M1),d:fmt(I.dA)}));
  else { out.push(S(I.k>=1?'fast':'slow',{M1:fmt(I.M1),M2:fmt(I.M2),k:fmt(I.k),ik:fmt(1/I.k),A,B}));
    out.push(S('meet',{dA:fmt(I.dA),dB:fmt(I.dB),A})+(ex.id==='lab'&&I.M1===17&&I.M2===36.5?' '+S('ring'):'')); }
  if(ex.id==='lab') out.push(S('safeLab'));
  if(ex.id==='lpg') out.push(S('safeLpg'));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const I=info(p);
  return [tx(I.k>=1?'t1':'t1s',{A:I.A,B:I.B,M1:fmt(I.M1),M2:fmt(I.M2),k:fmt(I.k),q:fmt(1/I.k)}),tx('t2',{L:fmt(I.L),d:fmt(I.dA),A:I.A}),tx('t3.'+ex.id),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H);
  const I=info(p), fin=t>=999, u=fin?1:clamp((t%7)/5,0,1);
  label(c,tx('c.title',{k:fmt(I.k)}),480,24,THEME.gold,19);
  // the tube
  const x0=70, x1=890, ty=150, th=70, tw=x1-x0, xm=x0+tw*I.f;
  c.fillStyle=THEME.panel; rr(c,x0-10,ty-10,tw+20,th+20,20); c.fill();
  c.strokeStyle=THEME.muted; c.lineWidth=3; rr(c,x0,ty,tw,th,16); c.stroke();
  const fa=x0+(xm-x0)*u, fb=x1-(x1-xm)*u;
  for(let j=0;j<26;j++){ const s=((j*0.618)%1);
    const ax=x0+8+s*(fa-x0-8), ay=ty+10+((j*37)%50)+3*Math.sin(t*5+j);
    c.fillStyle=THEME.vel; c.beginPath(); c.arc(ax,ay,5,0,7); c.fill();
    const bx=x1-8-s*(x1-8-fb), by=ty+10+((j*53)%50)+3*Math.cos(t*5+j);
    c.fillStyle=THEME.force; c.beginPath(); c.arc(bx,by,6,0,7); c.fill(); }
  if(u>=1){ c.fillStyle=ex.id==='lab'?'rgba(255,255,255,0.95)':'rgba(255,201,77,0.6)'; rr(c,xm-10,ty+2,20,th-4,8); c.fill(); }
  label(c,I.A,x0+40,ty-28,THEME.vel,16); label(c,I.B,x1-40,ty-28,THEME.force,16);
  // where they meet, measured from each end
  const sy=ty+th+40; c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(x0,sy); c.lineTo(x1,sy); c.moveTo(x0,sy-8); c.lineTo(x0,sy+8); c.moveTo(x1,sy-8); c.lineTo(x1,sy+8); c.stroke();
  c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); c.moveTo(xm,ty+th+4); c.lineTo(xm,sy+10); c.stroke();
  label(c,fmt(I.dA)+' cm',(x0+xm)/2,sy+20,THEME.vel,15); label(c,fmt(I.dB)+' cm',(xm+x1)/2,sy+20,THEME.force,15);
  label(c,tx(ex.id==='lab'?'c.ring':'c.meet'),xm,ty+th/2,THEME.ink,14);
  // average speeds of the molecules (same 1/√M rule)
  const by0=360, vmax=Math.max(I.v1,I.v2,1); c.fillStyle=THEME.panel; rr(c,20,by0-14,600,170,12); c.fill();
  label(c,tx('c.speed'),320,by0+4,THEME.muted,14);
  [[I.A,I.v1,THEME.vel],[I.B,I.v2,THEME.force]].forEach(([nm,v,col],i)=>{ const y=by0+30+i*56, w=380*v/vmax*(fin?1:clamp((t%7)/1.5,0.2,1));
    c.fillStyle=col; rr(c,140,y,Math.max(4,w),34,8); c.fill(); label(c,nm,80,y+17,col,15); label(c,fmt(v)+' m/s',140+Math.max(4,w)+50,y+17,THEME.ink,14); });
  // the example's setting
  const ox=640, oy=346, cx=ox+150; c.fillStyle=THEME.panel; rr(c,ox,oy,300,184,14); c.fill();
  if(ex.id==='balloon'){ const s=fin?0.75:1-0.25*((t%7)/7); c.fillStyle='#ef5350'; c.beginPath(); c.ellipse(cx,oy+80,46*s,56*s,0,0,7); c.fill(); c.strokeStyle='#9e9e9e'; c.lineWidth=2; c.beginPath(); c.moveTo(cx,oy+80+56*s); c.lineTo(cx+6,oy+176); c.stroke();
    c.fillStyle=THEME.vel; for(let j=0;j<5;j++){ const a=t*1.5+j*1.25, d=50*s+((t*30+j*12)%40); c.beginPath(); c.arc(cx+d*Math.cos(a),oy+80+d*Math.sin(a),3,0,7); c.fill(); } }
  else if(ex.id==='lpg'){ c.fillStyle='#e53935'; rr(c,cx-90,oy+70,60,100,14); c.fill(); c.fillStyle='#9e9e9e'; c.fillRect(cx-70,oy+56,20,16);
    c.fillStyle='#455a64'; c.fillRect(cx+10,oy+130,110,14); c.fillStyle='#78909c'; c.fillRect(cx+30,oy+122,30,8); c.fillRect(cx+80,oy+122,30,8);
    c.strokeStyle='rgba(255,183,77,0.8)'; c.lineWidth=3; for(let j=0;j<3;j++){ const v=((t*0.5)+j/3)%1; c.globalAlpha=1-v; c.beginPath(); for(let s=0;s<=16;s++){ const x=cx-60+v*120+s*3, y=oy+60-s*2+5*Math.sin(s*0.7+t*3); s?c.lineTo(x,y):c.moveTo(x,y); } c.stroke(); } c.globalAlpha=1; }
  else if(ex.id==='lab'){ c.strokeStyle=THEME.ink; c.lineWidth=3; rr(c,cx-120,oy+80,240,30,12); c.stroke(); c.fillStyle='#eceff1'; c.fillRect(cx-122,oy+82,16,26); c.fillRect(cx+106,oy+82,16,26);
    const m=cx-120+240*I.f; c.fillStyle='rgba(255,255,255,'+(fin?0.95:0.3+0.6*u)+')'; c.fillRect(m-6,oy+82,12,26);
    c.fillStyle='#90a4ae'; c.fillRect(cx-140,oy+110,8,60); c.fillRect(cx+132,oy+110,8,60); }
  else { c.fillStyle='#ce93d8'; rr(c,cx-110,oy+90,40,70,10); c.fill(); c.fillStyle='#eceff1'; c.fillRect(cx-98,oy+76,16,16);
    c.fillStyle='#4fc3f7'; rr(c,cx+70,oy+80,44,80,10); c.fill(); c.fillStyle='#eceff1'; c.fillRect(cx+84,oy+66,16,16);
    person(c,cx,oy+172,0.9,THEME.ink); }
  label(c,tx('ex.'+(['room','balloon','lpg','lab'].includes(ex.id)?ex.id:'lab')).replace(/^\S+\s/,''),cx,oy+20,THEME.ink,13);
},
problems(p,r,ex){
  const I=info(p);
  const cur={from:true,q:tx('q1',{A:I.A,B:I.B,M1:fmt(I.M1),M2:fmt(I.M2),L:fmt(I.L)}),steps:[`√(${fmt(I.M2)} ÷ ${fmt(I.M1)}) = ${fmt(I.k)}`,
    `d = ${fmt(I.L)} × √${fmt(I.M2)} ÷ (√${fmt(I.M1)} + √${fmt(I.M2)}) = ${fmt(I.dA)} cm`],ans:tx('a1',{k:fmt(I.k),d:fmt(I.dA),A:I.A})};
  const P2=pick([[2,32,'H₂','O₂'],[4,16,'He','CH₄'],[16,64,'CH₄','SO₂'],[2,16,'H₂','CH₄'],[4,32,'He','O₂'],[32,64,'O₂','SO₂']]);
  const q2={q:tx('q2',{a:P2[2],b:P2[3],Ma:P2[0],Mb:P2[1]}),steps:[tx('s2a'),`√(${P2[1]} ÷ ${P2[0]}) = √${fmt(P2[1]/P2[0])} = ${fmt(Math.sqrt(P2[1]/P2[0]))}`],ans:tx('a2',{a:P2[2],k:fmt(Math.sqrt(P2[1]/P2[0]))})};
  const x3=pick([0.25,1.5,2,3]), M3=32*x3*x3;
  const q3={q:tx('q3',{x:x3}),steps:[tx('s3a'),`M = 32 × ${x3}² = ${fmt(M3)}`],ans:tx('u.gmol',{M:fmt(M3)})};
  const L4=pick([50,80,100,120,150]), d4=L4*Math.sqrt(36.5)/(Math.sqrt(17)+Math.sqrt(36.5));
  const q4={q:tx('q4',{L:L4}),steps:[`√(36.5 ÷ 17) = ${fmt(Math.sqrt(36.5/17))}`,`d = ${L4} × ${fmt(Math.sqrt(36.5),3)} ÷ (${fmt(Math.sqrt(17),3)} + ${fmt(Math.sqrt(36.5),3)}) = ${fmt(d4)} cm`],ans:tx('a4',{d:fmt(d4)})};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){ const KW=x.KW; let nM=0;
  nums.forEach(n=>{ const pre=x.raw.slice(Math.max(0,n.at-1),n.at), a=after(x,n);
    if(/[A-Za-z]/.test(pre)){ n.kind='used'; return; }   // a subscript inside a formula such as NH3
    if(/^g\s*\/\s*mol/.test(a)||starts(a,KW.gmol)){ setP(nM?'M2':'M1',n.v); nM++; n.kind='used'; }
    else if(/^cm\b/.test(a)||starts(a,KW.cm)){ setP('L',n.v); n.kind='used'; }
    else if(n.kind==='length') setP('L',n.v*n.f*100); }); },
tests:[
  ["en","Graham's law: ammonia 17 g/mol vs perfume 154 g/mol across a 400 cm room","room",{"M1":17,"M2":154,"L":400}],
  ["en","helium balloon deflating: helium 4 g/mol leaks faster than air 29 g/mol","balloon",{"M1":4,"M2":29}],
  ["en","LPG leak smell: butane 58 g/mol and the mercaptan odorant 62 g/mol, kitchen 3 m wide","lpg",{"M1":58,"M2":62,"L":300}],
  ["en","ammonia and HCl white ring in a 100 cm glass tube","lab",{"M1":17,"M2":36.5,"L":100}],
  ["es","ley de Graham: amoníaco y HCl, anillo blanco en un tubo de 80 cm","lab",{"L":80}],
  ["es","globo de helio que se desinfla: helio 4 g/mol frente al aire 29 g/mol","balloon",{"M1":4,"M2":29}],
  ["hi","ग्राहम का विसरण नियम: हीलियम गुब्बारा पिचकता है, 4 ग्राम/मोल","balloon",{"M1":4}],
  ["te","గ్రాహం నియమం: అమ్మోనియా, HCl తెల్లని వలయం, 100 సెం.మీ గొట్టం","lab",{"L":100}],
  ["ta","கிரஹாம் விதி: எல்பிஜி கசிவின் மணம், 58 கிராம்/மோல்","lpg",{"M1":58}],
  ["kn","ಗ್ರಹಾಂ ನಿಯಮ: ಅಮೋನಿಯಾ ಮತ್ತು ಸುಗಂಧ ದ್ರವ್ಯದ ವಾಸನೆ ಕೋಣೆಯಲ್ಲಿ ಹರಡುವುದು","room",{"M1":17,"M2":154}]
],
i18n:fixI({
 en:{
   "sw.st_room":"{Ac} is opened at one side of a room and {B} at the other, {L} cm away. Which smell travels faster?","sw.st_balloon":"Why does a helium balloon go flat faster than an air balloon? We race {A} against {B} along a {L} cm tube.","sw.st_lpg":"A smelly gas is added to cooking gas so you notice a leak. We race {A} against {B} across {L} cm.","sw.st_lab":"In a teacher demo, {A} starts at one end of a {L} cm glass tube and {B} at the other end.","sw.st_def":"{Ac} and {B} start from the two ends of a {L} cm tube.","sw.mass":"Masses: {A} {M1} g/mol, {B} {M2} g/mol (grams per mole: how heavy its particles are).","sw.light":"<b>Lighter</b> gas particles fly faster, so a light gas spreads (diffuses) faster. To compare two gases, divide their masses and take the square root.","sw.same":"Both weigh {M} g/mol, so they spread at the <b>same speed</b> and meet exactly in the middle, {d} cm from each end.","sw.fast":"Square root of ({M2} ÷ {M1}) = <b>{k}</b>, so {A} spreads {k} times as fast as {B}.","sw.slow":"Square root of ({M2} ÷ {M1}) = <b>{k}</b>, less than 1: {A} is slower, and {B} spreads {ik} times as fast.","sw.meet":"They meet <b>{dA} cm</b> from the {A} end ({dB} cm from the other end), closer to the slower gas.","sw.ring":"A white ring of a new solid forms there.","sw.safeLab":"Safety: teacher demo in a fume cupboard only.","sw.safeLpg":"Safety: if you smell gas, touch no switches or flames, open windows and tell an adult.","sw.try":"Try it: make gas A heavier (first slider) and watch the gold meeting line move toward the A end.",
  "short":"rate ∝ 1/√M","name":"Graham's Law of Diffusion",
  "fsub":"at the same temperature and pressure, a gas spreads at a rate inversely proportional to the square root of its molar mass: light gases win the race",
  "idea":"Gas molecules at the same temperature have the same average kinetic energy, ½mv². A lighter molecule must therefore move faster, so it diffuses and escapes through small holes (effuses) faster. Rate ∝ 1/√M: hydrogen (2) spreads 4× as fast as oxygen (32).",
  "p.M1":"molar mass of gas A","p.M2":"molar mass of gas B","p.L":"distance (tube or room)",
  "ex.room":"🏠 Ammonia vs perfume smell in a room","ex.balloon":"🎈 Helium balloon going flat","ex.lpg":"🔥 Smell of an LPG leak in the kitchen","ex.lab":"🧪 Ammonia–HCl white ring (school lab)",
  "g.A":"gas A","g.B":"gas B","g.air":"air","g.perf":"perfume",
  "u.gmol":"{M} g/mol",
  "v.A":"gas A","v.B":"gas B","v.k":"rate of A ÷ rate of B","v.d":"meeting point from the {x} end","v.v":"average speed of {x}",
  "t1":"{A} (M = {M1}) spreads {k}× as fast as {B} (M = {M2}): rate ∝ 1/√M.",
  "t1s":"{A} (M = {M1}) spreads only {k}× as fast as {B} (M = {M2}); {B} is {q}× faster.",
  "t2":"Released at both ends of {L} cm, they meet {d} cm from the {A} end, nearer the heavier gas.",
  "t3.room":"Ask: a bottle of cleaning liquid with ammonia and a perfume are opened together across the room. Which smell reaches you first, and why?",
  "t3.balloon":"Ask: why does a helium balloon go flat in a day while an air balloon lasts a week? (Light helium atoms slip through the rubber about 2.7× faster.)",
  "t3.lpg":"Ask: LPG has no smell, so a smelly mercaptan is added. Why does a molar mass close to butane's help? (The smell spreads at almost the same speed as the gas.)",
  "t3.lab":"Ask: why does the white ring of ammonium chloride form nearer the HCl end? (HCl is heavier, so it travels more slowly.)",
  "t4.room":"Smells reach you by diffusion helped by air currents; light molecules still arrive first.",
  "t4.balloon":"Helium is also used to find leaks in pipes and tanks: it escapes through holes too small for air.",
  "t4.lpg":"If you smell gas: close the regulator, open doors and windows, do not touch electric switches or flames, and call the gas agency from outside.",
  "t4.lab":"This is a teacher demonstration in a fume cupboard with stoppered tube ends; ammonia and HCl are never handled at home.",
  "q1":"On the board: {A} (M = {M1} g/mol) and {B} (M = {M2} g/mol) start from the two ends of a {L} cm tube. How many times as fast does {A} spread, and where do they meet?",
  "a1":"× {k}; they meet {d} cm from the {A} end",
  "q2":"How many times as fast does {a} (M = {Ma}) diffuse as {b} (M = {Mb})?",
  "s2a":"rate₁ ÷ rate₂ = √(M₂ ÷ M₁)",
  "a2":"{a} is {k}× as fast",
  "q3":"An unknown gas takes {x} times as long as oxygen (M = 32 g/mol) to leak out of the same hole. What is its molar mass?",
  "s3a":"time ∝ √M, so M = 32 × (time ratio)².",
  "q4":"In a {L} cm tube, cotton soaked in ammonia (M = 17) is placed at one end and HCl (M = 36.5) at the other. How far from the ammonia end does the white ring form?",
  "a4":"{d} cm from the ammonia end",
  "c.title":"rate ∝ 1/√M · lighter gas × {k}","c.meet":"they meet","c.ring":"white ring","c.speed":"average molecular speed at 25 °C"
 },
 es:{
   "sw.st_room":"{Ac} se abre en un lado de una habitación y {B} en el otro, a {L} cm. ¿Qué olor viaja más rápido?","sw.st_balloon":"¿Por qué un globo de helio se desinfla antes que uno de aire? Hacemos una carrera de {A} contra {B} por un tubo de {L} cm.","sw.st_lpg":"Al gas de cocina se le añade un gas que huele para que notes una fuga. Hacemos una carrera de {A} contra {B} a lo largo de {L} cm.","sw.st_lab":"En una demostración del profesor, {A} sale de un extremo de un tubo de vidrio de {L} cm y {B} del otro extremo.","sw.st_def":"{Ac} y {B} salen de los dos extremos de un tubo de {L} cm.","sw.mass":"Masas: {A} {M1} g/mol, {B} {M2} g/mol (gramos por mol: lo que pesan sus partículas).","sw.light":"Las partículas de gas <b>más ligeras</b> vuelan más rápido, así que un gas ligero se reparte (se difunde) más rápido. Para comparar dos gases, divide sus masas y saca la raíz cuadrada.","sw.same":"Los dos pesan {M} g/mol, así que se reparten a la <b>misma velocidad</b> y se encuentran justo en el medio, a {d} cm de cada extremo.","sw.fast":"Raíz cuadrada de ({M2} ÷ {M1}) = <b>{k}</b>, así que {A} se reparte {k} veces más rápido que {B}.","sw.slow":"Raíz cuadrada de ({M2} ÷ {M1}) = <b>{k}</b>, menos de 1: {A} es más lento, y {B} se reparte {ik} veces más rápido.","sw.meet":"Se encuentran a <b>{dA} cm</b> del extremo de {A} (a {dB} cm del otro extremo), más cerca del gas más lento.","sw.ring":"Allí se forma un anillo blanco de un sólido nuevo.","sw.safeLab":"Seguridad: solo como demostración del profesor en una campana de gases.","sw.safeLpg":"Seguridad: si hueles gas, no toques interruptores ni llamas, abre las ventanas y avisa a un adulto.","sw.try":"Pruébalo: haz más pesado el gas A (primer deslizador) y mira cómo la línea dorada de encuentro se mueve hacia el extremo A.",
  "short":"velocidad ∝ 1/√M","name":"Ley de Graham de la difusión",
  "fsub":"a igual temperatura y presión, un gas se difunde con una velocidad inversamente proporcional a la raíz cuadrada de su masa molar: los gases ligeros ganan",
  "idea":"Las moléculas de gas a la misma temperatura tienen la misma energía cinética media, ½mv². Por eso una molécula más ligera se mueve más rápido, se difunde y escapa por agujeros pequeños (efusión) más deprisa. Velocidad ∝ 1/√M: el hidrógeno (2) se difunde 4 veces más rápido que el oxígeno (32).",
  "p.M1":"masa molar del gas A","p.M2":"masa molar del gas B","p.L":"distancia (tubo o sala)",
  "ex.room":"🏠 Olor a amoníaco frente a perfume en una sala","ex.balloon":"🎈 Globo de helio que se desinfla","ex.lpg":"🔥 Olor de una fuga de gas en la cocina","ex.lab":"🧪 Anillo blanco amoníaco–HCl (laboratorio escolar)",
  "g.A":"gas A","g.B":"gas B","g.air":"aire","g.perf":"perfume",
  "u.gmol":"M = {M} g/mol",
  "v.A":"gas A","v.B":"gas B","v.k":"velocidad de A ÷ velocidad de B","v.d":"encuentro desde el extremo de {x}","v.v":"velocidad media de {x}",
  "t1":"El {A} (M = {M1}) se difunde {k} veces más rápido que el {B} (M = {M2}): velocidad ∝ 1/√M.",
  "t1s":"El {A} (M = {M1}) se difunde solo {k} veces lo que el {B} (M = {M2}); el {B} es {q} veces más rápido.",
  "t2":"Si salen de los dos extremos de {L} cm, se encuentran a {d} cm del extremo de {A}, más cerca del gas pesado.",
  "t3.room":"Pregunta: se abren a la vez, en lados opuestos de la sala, un limpiador con amoníaco y un perfume. ¿Qué olor llega primero y por qué?",
  "t3.balloon":"Pregunta: ¿por qué un globo de helio se desinfla en un día y uno de aire dura una semana? (Los átomos ligeros de helio atraviesan el látex unas 2.7 veces más rápido.)",
  "t3.lpg":"Pregunta: el gas butano no huele, así que se le añade un mercaptano con olor. ¿Por qué ayuda que su masa molar sea parecida? (El olor viaja casi a la misma velocidad que el gas.)",
  "t3.lab":"Pregunta: ¿por qué el anillo blanco de cloruro de amonio se forma más cerca del extremo del HCl? (El HCl es más pesado y avanza más despacio.)",
  "t4.room":"Los olores llegan por difusión ayudada por las corrientes de aire; aun así las moléculas ligeras llegan antes.",
  "t4.balloon":"El helio también sirve para buscar fugas en tuberías y tanques: escapa por agujeros demasiado pequeños para el aire.",
  "t4.lpg":"Si huele a gas: cierra la llave, abre puertas y ventanas, no toques interruptores ni llamas y llama a la compañía de gas desde fuera.",
  "t4.lab":"Es una demostración del profesor en una campana de gases con los extremos del tubo tapados; el amoníaco y el HCl nunca se manipulan en casa.",
  "q1":"En la pizarra: {A} (M = {M1} g/mol) y {B} (M = {M2} g/mol) salen de los extremos de un tubo de {L} cm. ¿Cuántas veces más rápido va {A} y dónde se encuentran?",
  "a1":"{k} veces; se encuentran a {d} cm del extremo de {A}",
  "q2":"¿Cuántas veces más rápido se difunde el {a} (M = {Ma}) que el {b} (M = {Mb})?",
  "s2a":"velocidad₁ ÷ velocidad₂ = √(M₂ ÷ M₁)",
  "a2":"el {a} va {k} veces más rápido",
  "q3":"Un gas desconocido tarda {x} veces lo que el oxígeno (M = 32 g/mol) en escapar por el mismo agujero. ¿Cuál es su masa molar?",
  "s3a":"tiempo ∝ √M, así que M = 32 × (razón de tiempos)².",
  "q4":"En un tubo de {L} cm se pone algodón con amoníaco (M = 17) en un extremo y HCl (M = 36.5) en el otro. ¿A qué distancia del extremo del amoníaco se forma el anillo blanco?",
  "a4":"a {d} cm del extremo del amoníaco",
  "c.title":"velocidad ∝ 1/√M · gas ligero × {k}","c.meet":"se encuentran","c.ring":"anillo blanco","c.speed":"velocidad media de las moléculas a 25 °C"
 },
 hi:{
   "sw.st_room":"कमरे के एक ओर {Ac} खोला जाता है और दूसरी ओर {B}, {L} cm दूर। कौन-सी गंध तेज़ी से फैलती है?","sw.st_balloon":"हीलियम का गुब्बारा हवा के गुब्बारे से जल्दी क्यों पिचकता है? हम {L} cm की नली में {A} और {B} की दौड़ कराते हैं।","sw.st_lpg":"रसोई गैस में एक गंध वाली गैस मिलाई जाती है ताकि रिसाव का पता चले। हम {L} cm की दूरी पर {A} और {B} की दौड़ कराते हैं।","sw.st_lab":"शिक्षक के प्रदर्शन में {A} {L} cm की काँच की नली के एक सिरे से और {B} दूसरे सिरे से चलती है।","sw.st_def":"{Ac} और {B} {L} cm की नली के दोनों सिरों से चलती हैं।","sw.mass":"द्रव्यमान: {A} {M1} g/mol, {B} {M2} g/mol (ग्राम प्रति मोल: इसके कण कितने भारी हैं)।","sw.light":"<b>हल्के</b> गैस कण तेज़ उड़ते हैं, इसलिए हल्की गैस तेज़ी से फैलती (विसरित होती) है। दो गैसों की तुलना के लिए उनके द्रव्यमानों का भाग करके वर्गमूल लो।","sw.same":"दोनों {M} g/mol के हैं, इसलिए वे <b>एक ही चाल</b> से फैलती हैं और ठीक बीच में मिलती हैं, हर सिरे से {d} cm पर।","sw.fast":"({M2} ÷ {M1}) का वर्गमूल = <b>{k}</b>, इसलिए {A}, {B} से {k} गुना तेज़ फैलती है।","sw.slow":"({M2} ÷ {M1}) का वर्गमूल = <b>{k}</b>, 1 से कम: {A} धीमी है, और {B} {ik} गुना तेज़ फैलती है।","sw.meet":"वे {A} वाले सिरे से <b>{dA} cm</b> पर मिलती हैं (दूसरे सिरे से {dB} cm), धीमी गैस के ज़्यादा पास।","sw.ring":"वहाँ एक नए ठोस का सफ़ेद छल्ला बनता है।","sw.safeLab":"सुरक्षा: केवल धूम-कक्ष में शिक्षक का प्रदर्शन।","sw.safeLpg":"सुरक्षा: अगर गैस की गंध आए, तो कोई स्विच या लौ मत छुओ, खिड़कियाँ खोलो और किसी बड़े को बताओ।","sw.try":"करके देखो: गैस A को भारी करो (पहला स्लाइडर) और सुनहरी मिलन रेखा को A वाले सिरे की ओर खिसकते देखो।",
  "short":"दर ∝ 1/√M","name":"ग्राहम का विसरण नियम",
  "fsub":"समान ताप और दाब पर किसी गैस के विसरण की दर उसके मोलर द्रव्यमान के वर्गमूल के व्युत्क्रमानुपाती होती है: हल्की गैस दौड़ जीतती है",
  "idea":"समान ताप पर गैस के अणुओं की औसत गतिज ऊर्जा, ½mv², बराबर होती है। इसलिए हल्का अणु तेज़ चलता है और तेज़ी से विसरित होता है तथा छोटे छिद्रों से निकलता (निःसरण) है। दर ∝ 1/√M: हाइड्रोजन (2) ऑक्सीजन (32) से 4 गुना तेज़ फैलती है।",
  "p.M1":"गैस A का मोलर द्रव्यमान","p.M2":"गैस B का मोलर द्रव्यमान","p.L":"दूरी (नली या कमरा)",
  "ex.room":"🏠 कमरे में अमोनिया और इत्र की गंध","ex.balloon":"🎈 हीलियम गुब्बारे का पिचकना","ex.lpg":"🔥 रसोई में एलपीजी रिसाव की गंध","ex.lab":"🧪 अमोनिया–HCl सफ़ेद वलय (विद्यालय प्रयोगशाला)",
  "g.A":"गैस A","g.B":"गैस B","g.air":"वायु","g.perf":"इत्र",
  "u.gmol":"{M} ग्राम/मोल",
  "v.A":"गैस A","v.B":"गैस B","v.k":"A की दर ÷ B की दर","v.d":"{x} वाले सिरे से मिलन बिंदु","v.v":"{x} की औसत चाल",
  "t1":"{A} (M = {M1}), {B} (M = {M2}) से {k} गुना तेज़ फैलती है: दर ∝ 1/√M।",
  "t1s":"{A} (M = {M1}) की दर {B} (M = {M2}) की केवल {k} गुना है; {B} {q} गुना तेज़ है।",
  "t2":"{L} cm की नली के दोनों सिरों से छोड़ने पर वे {A} वाले सिरे से {d} cm पर मिलती हैं, भारी गैस के पास।",
  "t3.room":"पूछें: कमरे के आमने-सामने अमोनिया वाला सफ़ाई द्रव और इत्र एक साथ खोले गए। पहले कौन-सी गंध पहुँचेगी, और क्यों?",
  "t3.balloon":"पूछें: हीलियम गुब्बारा एक दिन में पिचक जाता है, पर हवा वाला एक सप्ताह चलता है, क्यों? (हल्के हीलियम परमाणु रबर से लगभग 2.7 गुना तेज़ निकलते हैं।)",
  "t3.lpg":"पूछें: एलपीजी गंधहीन है, इसलिए उसमें गंध वाला मरकैप्टन मिलाते हैं। इसका मोलर द्रव्यमान ब्यूटेन के पास होना क्यों अच्छा है? (गंध लगभग गैस जितनी ही तेज़ी से फैलती है।)",
  "t3.lab":"पूछें: अमोनियम क्लोराइड का सफ़ेद वलय HCl वाले सिरे के पास क्यों बनता है? (HCl भारी है, इसलिए धीरे चलती है।)",
  "t4.room":"गंध विसरण और हवा की धाराओं से पहुँचती है; फिर भी हल्के अणु पहले पहुँचते हैं।",
  "t4.balloon":"हीलियम से पाइपों और टंकियों के रिसाव भी खोजे जाते हैं: यह हवा के लिए बहुत छोटे छिद्रों से भी निकल जाती है।",
  "t4.lpg":"गैस की गंध आए तो: रेगुलेटर बंद करें, दरवाज़े-खिड़कियाँ खोलें, बिजली के स्विच या आग न छुएँ, और बाहर जाकर गैस एजेंसी को फ़ोन करें।",
  "t4.lab":"यह शिक्षक का प्रदर्शन है, धूम कक्ष में, नली के सिरे बंद करके; अमोनिया और HCl घर में कभी नहीं छुए जाते।",
  "q1":"बोर्ड पर: {A} (M = {M1} ग्राम/मोल) और {B} (M = {M2} ग्राम/मोल) {L} cm की नली के दोनों सिरों से चलती हैं। {A} कितने गुना तेज़ फैलती है, और वे कहाँ मिलती हैं?",
  "a1":"{k} गुना; वे {A} वाले सिरे से {d} cm पर मिलती हैं",
  "q2":"{a} (M = {Ma}), {b} (M = {Mb}) से कितने गुना तेज़ विसरित होती है?",
  "s2a":"दर₁ ÷ दर₂ = √(M₂ ÷ M₁)",
  "a2":"{a} {k} गुना तेज़",
  "q3":"एक अज्ञात गैस उसी छिद्र से निकलने में ऑक्सीजन (M = 32 ग्राम/मोल) से {x} गुना समय लेती है। उसका मोलर द्रव्यमान कितना है?",
  "s3a":"समय ∝ √M, इसलिए M = 32 × (समयों का अनुपात)²।",
  "q4":"{L} cm की नली के एक सिरे पर अमोनिया (M = 17) में भीगी रुई और दूसरे पर HCl (M = 36.5) है। सफ़ेद वलय अमोनिया वाले सिरे से कितनी दूरी पर बनेगा?",
  "a4":"अमोनिया वाले सिरे से {d} cm",
  "c.title":"दर ∝ 1/√M · हल्की गैस × {k}","c.meet":"यहाँ मिलती हैं","c.ring":"सफ़ेद वलय","c.speed":"25 °C पर अणुओं की औसत चाल"
 },
 te:{
   "sw.st_room":"గదికి ఒక వైపు దీన్ని తెరుస్తారు: {Ac}; మరో వైపు దీన్ని: {B}; దూరం {L} cm. ఏ వాసన వేగంగా వ్యాపిస్తుంది?","sw.st_balloon":"హీలియం బుడగ గాలి బుడగ కంటే త్వరగా ఎందుకు చప్పబడుతుంది? {L} cm గొట్టంలో {A}, {B} మధ్య పోటీ పెడతాం.","sw.st_lpg":"లీక్ తెలియడానికి వంట గ్యాస్‌లో వాసన గల వాయువు కలుపుతారు. {L} cm దూరంలో {A}, {B} మధ్య పోటీ పెడతాం.","sw.st_lab":"ఉపాధ్యాయుల ప్రదర్శనలో, {L} cm గాజు గొట్టం ఒక చివర నుంచి {A}, మరో చివర నుంచి {B} బయలుదేరతాయి.","sw.st_def":"{L} cm గొట్టం రెండు చివరల నుంచి {Ac}, {B} బయలుదేరతాయి.","sw.mass":"ద్రవ్యరాశులు: {A} {M1} g/mol, {B} {M2} g/mol (మోల్‌కు గ్రాములు: దాని కణాలు ఎంత బరువు).","sw.light":"<b>తేలికైన</b> వాయు కణాలు వేగంగా ఎగురుతాయి, కాబట్టి తేలికైన వాయువు వేగంగా వ్యాపిస్తుంది. రెండు వాయువులను పోల్చడానికి, వాటి ద్రవ్యరాశులను భాగించి వర్గమూలం తీసుకో.","sw.same":"రెండింటి బరువు {M} g/mol, కాబట్టి అవి <b>ఒకే వేగంతో</b> వ్యాపించి సరిగ్గా మధ్యలో కలుస్తాయి, ప్రతి చివర నుంచి {d} cm.","sw.fast":"({M2} ÷ {M1}) వర్గమూలం = <b>{k}</b>, కాబట్టి {A} వ్యాపించే వేగం {B} కంటే {k} రెట్లు.","sw.slow":"({M2} ÷ {M1}) వర్గమూలం = <b>{k}</b>, 1 కంటే తక్కువ: {A} నెమ్మది, {B} వ్యాపించే వేగం {ik} రెట్లు.","sw.meet":"అవి కలిసేది {A} చివర నుంచి <b>{dA} cm</b> వద్ద (మరో చివర నుంచి {dB} cm), నెమ్మదైన వాయువుకు దగ్గరగా.","sw.ring":"అక్కడ కొత్త ఘనపదార్థపు తెల్లని ఉంగరం ఏర్పడుతుంది.","sw.safeLab":"భద్రత: పొగ గూడులో ఉపాధ్యాయుల ప్రదర్శన మాత్రమే.","sw.safeLpg":"భద్రత: గ్యాస్ వాసన వస్తే, ఏ స్విచ్‌నూ మంటనూ తాకవద్దు, కిటికీలు తెరిచి పెద్దవాళ్లకు చెప్పు.","sw.try":"ప్రయత్నించు: వాయువు A ను బరువు చేసి (మొదటి స్లైడర్), బంగారు రంగు కలిసే గీత A చివర వైపు జరగడం చూడు.",
  "short":"రేటు ∝ 1/√M","name":"గ్రాహం వ్యాపన నియమం",
  "fsub":"ఒకే ఉష్ణోగ్రత, పీడనం వద్ద వాయువు వ్యాపన రేటు దాని మోలార్ ద్రవ్యరాశి వర్గమూలానికి విలోమానుపాతంలో ఉంటుంది: తేలికైన వాయువు పందెం గెలుస్తుంది",
  "idea":"ఒకే ఉష్ణోగ్రత వద్ద వాయు అణువుల సగటు గతిజ శక్తి, ½mv², సమానం. కాబట్టి తేలికైన అణువు వేగంగా కదులుతుంది, వేగంగా వ్యాపనం చెందుతుంది, చిన్న రంధ్రాల నుంచి వేగంగా బయటపడుతుంది (నిస్సరణ). రేటు ∝ 1/√M: హైడ్రోజన్ (2) ఆక్సిజన్ (32) కంటే 4 రెట్లు వేగంగా వ్యాపిస్తుంది.",
  "p.M1":"వాయువు A మోలార్ ద్రవ్యరాశి","p.M2":"వాయువు B మోలార్ ద్రవ్యరాశి","p.L":"దూరం (గొట్టం లేదా గది)",
  "ex.room":"🏠 గదిలో అమ్మోనియా, సెంటు వాసన","ex.balloon":"🎈 హీలియం బెలూన్ ముడుచుకుపోవడం","ex.lpg":"🔥 వంటింట్లో ఎల్‌పీజీ లీకేజీ వాసన","ex.lab":"🧪 అమ్మోనియా–HCl తెల్లని వలయం (పాఠశాల ప్రయోగశాల)",
  "g.A":"వాయువు A","g.B":"వాయువు B","g.air":"గాలి","g.perf":"సెంటు",
  "u.gmol":"{M} గ్రా/మోల్",
  "v.A":"వాయువు A","v.B":"వాయువు B","v.k":"A రేటు ÷ B రేటు","v.d":"{x} చివర నుంచి కలిసే స్థానం","v.v":"{x} సగటు వేగం",
  "t1":"{A} (M = {M1}), {B} (M = {M2}) కంటే {k} రెట్లు వేగంగా వ్యాపిస్తుంది: రేటు ∝ 1/√M.",
  "t1s":"{A} (M = {M1}) రేటు {B} (M = {M2}) రేటులో {k} రెట్లు మాత్రమే; {B} {q} రెట్లు వేగం.",
  "t2":"{L} cm గొట్టం రెండు చివరల నుంచి విడిచితే అవి {A} చివర నుంచి {d} cm వద్ద, బరువైన వాయువుకు దగ్గరగా కలుస్తాయి.",
  "t3.room":"అడగండి: గదికి ఎదురెదురుగా అమ్మోనియా ఉన్న శుభ్రపరిచే ద్రవం, సెంటు ఒకేసారి తెరిచారు. ఏ వాసన ముందు చేరుతుంది, ఎందుకు?",
  "t3.balloon":"అడగండి: హీలియం బెలూన్ ఒక్క రోజులో ముడుచుకుపోతుంది, గాలి బెలూన్ వారం ఉంటుంది, ఎందుకు? (తేలికైన హీలియం పరమాణువులు రబ్బరు గుండా సుమారు 2.7 రెట్లు వేగంగా బయటపడతాయి.)",
  "t3.lpg":"అడగండి: ఎల్‌పీజీకి వాసన లేదు, కాబట్టి వాసన గల మెర్కాప్టన్ కలుపుతారు. దాని మోలార్ ద్రవ్యరాశి బ్యూటేన్‌కు దగ్గరగా ఉండటం ఎందుకు మంచిది? (వాసన దాదాపు వాయువు వేగంతోనే వ్యాపిస్తుంది.)",
  "t3.lab":"అడగండి: అమ్మోనియం క్లోరైడ్ తెల్లని వలయం HCl చివరకు దగ్గరగా ఎందుకు ఏర్పడుతుంది? (HCl బరువైనది, నెమ్మదిగా కదులుతుంది.)",
  "t4.room":"వాసనలు వ్యాపనం, గాలి ప్రవాహాల వల్ల చేరతాయి; అయినా తేలికైన అణువులు ముందు చేరతాయి.",
  "t4.balloon":"పైపులు, ట్యాంకుల్లో లీకేజీలు కనుగొనడానికి కూడా హీలియం వాడతారు: గాలికి చాలా చిన్నవైన రంధ్రాల నుంచి కూడా అది బయటపడుతుంది.",
  "t4.lpg":"గ్యాస్ వాసన వస్తే: రెగ్యులేటర్ ఆపండి, తలుపులు, కిటికీలు తెరవండి, విద్యుత్ స్విచ్‌లు, మంటలు తాకవద్దు, బయటికి వెళ్లి గ్యాస్ ఏజెన్సీకి ఫోన్ చేయండి.",
  "t4.lab":"ఇది ఉపాధ్యాయుని ప్రదర్శన, ధూమ గదిలో, గొట్టం చివరలు మూసి చేస్తారు; అమ్మోనియా, HCl ఇంట్లో ఎప్పుడూ వాడరు.",
  "q1":"బోర్డుపై: {A} (M = {M1} గ్రా/మోల్), {B} (M = {M2} గ్రా/మోల్) {L} cm గొట్టం రెండు చివరల నుంచి బయలుదేరతాయి. {A} ఎన్ని రెట్లు వేగంగా వ్యాపిస్తుంది, అవి ఎక్కడ కలుస్తాయి?",
  "a1":"{k} రెట్లు; అవి {A} చివర నుంచి {d} cm వద్ద కలుస్తాయి",
  "q2":"{a} (M = {Ma}), {b} (M = {Mb}) కంటే ఎన్ని రెట్లు వేగంగా వ్యాపిస్తుంది?",
  "s2a":"రేటు₁ ÷ రేటు₂ = √(M₂ ÷ M₁)",
  "a2":"{a} {k} రెట్లు వేగం",
  "q3":"ఒక తెలియని వాయువు అదే రంధ్రం నుంచి బయటపడటానికి ఆక్సిజన్ (M = 32 గ్రా/మోల్) కంటే {x} రెట్లు సమయం తీసుకుంటుంది. దాని మోలార్ ద్రవ్యరాశి ఎంత?",
  "s3a":"సమయం ∝ √M, కాబట్టి M = 32 × (సమయాల నిష్పత్తి)².",
  "q4":"{L} cm గొట్టం ఒక చివర అమ్మోనియా (M = 17) లో ముంచిన దూది, మరో చివర HCl (M = 36.5) ఉన్నాయి. తెల్లని వలయం అమ్మోనియా చివర నుంచి ఎంత దూరంలో ఏర్పడుతుంది?",
  "a4":"అమ్మోనియా చివర నుంచి {d} cm",
  "c.title":"రేటు ∝ 1/√M · తేలిక వాయువు × {k}","c.meet":"ఇక్కడ కలుస్తాయి","c.ring":"తెల్లని వలయం","c.speed":"25 °C వద్ద అణువుల సగటు వేగం"
 },
 ta:{
   "sw.st_room":"அறையின் ஒரு பக்கம் திறக்கப்படுவது: {Ac}; மறுபக்கம்: {B}; தொலைவு {L} cm. எந்த மணம் வேகமாகப் பரவும்?","sw.st_balloon":"ஹீலியம் பலூன் காற்று பலூனைவிட ஏன் விரைவில் சுருங்குகிறது? {L} cm குழாயில் {A}, {B} இடையே போட்டி வைக்கிறோம்.","sw.st_lpg":"கசிவைக் கவனிக்க சமையல் வாயுவில் மணமுள்ள வாயு சேர்க்கப்படுகிறது. {L} cm தொலைவில் {A}, {B} இடையே போட்டி வைக்கிறோம்.","sw.st_lab":"ஆசிரியர் செய்துகாட்டலில், {L} cm கண்ணாடிக் குழாயின் ஒரு முனையிலிருந்து {A}, மறுமுனையிலிருந்து {B} புறப்படுகின்றன.","sw.st_def":"{L} cm குழாயின் இரு முனைகளிலிருந்தும் {Ac}, {B} புறப்படுகின்றன.","sw.mass":"நிறைகள்: {A} {M1} g/mol, {B} {M2} g/mol (மோலுக்கு கிராம்: அதன் துகள்கள் எவ்வளவு கனம்).","sw.light":"<b>இலேசான</b> வாயுத் துகள்கள் வேகமாகப் பறக்கின்றன, எனவே இலேசான வாயு வேகமாகப் பரவுகிறது (விரவுகிறது). இரு வாயுக்களை ஒப்பிட, அவற்றின் நிறைகளை வகுத்து வர்க்கமூலம் எடு.","sw.same":"இரண்டின் எடையும் {M} g/mol, எனவே அவை <b>ஒரே வேகத்தில்</b> பரவி சரியாக நடுவில் சந்திக்கின்றன, ஒவ்வொரு முனையிலிருந்தும் {d} cm.","sw.fast":"({M2} ÷ {M1}) இன் வர்க்கமூலம் = <b>{k}</b>, எனவே {A} பரவும் வேகம் {B}-ஐப் போல் {k} மடங்கு.","sw.slow":"({M2} ÷ {M1}) இன் வர்க்கமூலம் = <b>{k}</b>, 1-ஐவிடக் குறைவு: {A} மெதுவானது, {B} பரவும் வேகம் {ik} மடங்கு.","sw.meet":"அவை சந்திப்பது {A} முனையிலிருந்து <b>{dA} cm</b> தொலைவில் (மறுமுனையிலிருந்து {dB} cm), மெதுவான வாயுவுக்கு அருகில்.","sw.ring":"அங்கே ஒரு புதிய திண்மத்தின் வெள்ளை வளையம் உருவாகிறது.","sw.safeLab":"பாதுகாப்பு: புகைக் கூண்டில் ஆசிரியர் செய்துகாட்டல் மட்டுமே.","sw.safeLpg":"பாதுகாப்பு: வாயு மணம் வந்தால், எந்த சுவிட்சையும் தீயையும் தொடாதே, சன்னல்களைத் திற, பெரியவரிடம் சொல்.","sw.try":"முயன்று பார்: வாயு A-ஐக் கனமாக்கி (முதல் நழுவி), தங்க நிறச் சந்திப்புக் கோடு A முனையை நோக்கி நகர்வதைப் பார்.",
  "short":"வீதம் ∝ 1/√M","name":"கிரஹாமின் விரவல் விதி",
  "fsub":"ஒரே வெப்பநிலை, அழுத்தத்தில் ஒரு வாயுவின் விரவல் வீதம் அதன் மோலார் நிறையின் வர்க்கமூலத்துக்கு எதிர்விகிதத்தில் இருக்கும்: இலேசான வாயு போட்டியில் வெல்கிறது",
  "idea":"ஒரே வெப்பநிலையில் வாயு மூலக்கூறுகளின் சராசரி இயக்க ஆற்றல், ½mv², சமம். எனவே இலேசான மூலக்கூறு வேகமாக நகர்ந்து, வேகமாக விரவுகிறது, சிறு துளைகள் வழியே வேகமாக வெளியேறுகிறது (வெளிப்பரவல்). வீதம் ∝ 1/√M: ஹைட்ரஜன் (2) ஆக்சிஜனை (32) விட 4 மடங்கு வேகமாகப் பரவுகிறது.",
  "p.M1":"வாயு A இன் மோலார் நிறை","p.M2":"வாயு B இன் மோலார் நிறை","p.L":"தொலைவு (குழாய் அல்லது அறை)",
  "ex.room":"🏠 அறையில் அம்மோனியா, வாசனைத் திரவிய மணம்","ex.balloon":"🎈 ஹீலியம் பலூன் சுருங்குதல்","ex.lpg":"🔥 சமையலறையில் எல்பிஜி கசிவின் மணம்","ex.lab":"🧪 அம்மோனியா–HCl வெள்ளை வளையம் (பள்ளி ஆய்வகம்)",
  "g.A":"வாயு A","g.B":"வாயு B","g.air":"காற்று","g.perf":"வாசனைத் திரவியம்",
  "u.gmol":"{M} கிராம்/மோல்",
  "v.A":"வாயு A","v.B":"வாயு B","v.k":"A வீதம் ÷ B வீதம்","v.d":"{x} முனையிலிருந்து சந்திப்பு","v.v":"{x} இன் சராசரி வேகம்",
  "t1":"{A} (M = {M1}), {B} (M = {M2}) ஐ விட {k} மடங்கு வேகமாகப் பரவுகிறது: வீதம் ∝ 1/√M.",
  "t1s":"{A} (M = {M1}) இன் வீதம் {B} (M = {M2}) இன் வீதத்தில் {k} மடங்கு மட்டுமே; {B} {q} மடங்கு வேகம்.",
  "t2":"{L} cm குழாயின் இரு முனைகளிலிருந்து விட்டால் அவை {A} முனையிலிருந்து {d} cm இல், கனமான வாயுவுக்கு அருகில் சந்திக்கின்றன.",
  "t3.room":"கேளுங்கள்: அறையின் எதிரெதிர் பக்கங்களில் அம்மோனியா உள்ள சுத்தம் செய்யும் திரவமும் வாசனைத் திரவியமும் ஒரே நேரத்தில் திறக்கப்படுகின்றன. எந்த மணம் முதலில் வரும், ஏன்?",
  "t3.balloon":"கேளுங்கள்: ஹீலியம் பலூன் ஒரே நாளில் சுருங்குகிறது, காற்று பலூன் ஒரு வாரம் இருக்கிறது, ஏன்? (இலேசான ஹீலியம் அணுக்கள் ரப்பர் வழியே சுமார் 2.7 மடங்கு வேகமாக வெளியேறுகின்றன.)",
  "t3.lpg":"கேளுங்கள்: எல்பிஜிக்கு மணம் இல்லை, எனவே மணமுள்ள மெர்காப்டன் சேர்க்கிறார்கள். அதன் மோலார் நிறை பியூட்டேனுக்கு அருகில் இருப்பது ஏன் நல்லது? (மணம் ஏறக்குறைய வாயுவின் வேகத்திலேயே பரவுகிறது.)",
  "t3.lab":"கேளுங்கள்: அம்மோனியம் குளோரைடு வெள்ளை வளையம் HCl முனைக்கு அருகில் ஏன் உருவாகிறது? (HCl கனமானது, மெதுவாக நகர்கிறது.)",
  "t4.room":"மணங்கள் விரவலாலும் காற்றோட்டத்தாலும் வருகின்றன; இருந்தும் இலேசான மூலக்கூறுகள் முதலில் வருகின்றன.",
  "t4.balloon":"குழாய்கள், தொட்டிகளில் கசிவைக் கண்டறியவும் ஹீலியம் பயன்படுகிறது: காற்றுக்கு மிகச் சிறிய துளைகள் வழியேயும் அது வெளியேறும்.",
  "t4.lpg":"வாயு மணம் வந்தால்: ரெகுலேட்டரை மூடுங்கள், கதவு, சன்னல்களைத் திறங்கள், மின் சுவிட்சுகளையும் தீயையும் தொடாதீர்கள், வெளியே சென்று எரிவாயு நிறுவனத்தை அழையுங்கள்.",
  "t4.lab":"இது ஆசிரியரின் செய்முறை விளக்கம், புகைக் கூண்டில், குழாய் முனைகளை அடைத்துச் செய்யப்படுகிறது; அம்மோனியாவும் HCl உம் வீட்டில் ஒருபோதும் கையாளப்படுவதில்லை.",
  "q1":"பலகையில்: {A} (M = {M1} கிராம்/மோல்), {B} (M = {M2} கிராம்/மோல்) {L} cm குழாயின் இரு முனைகளிலிருந்து புறப்படுகின்றன. {A} எத்தனை மடங்கு வேகமாகப் பரவும், அவை எங்கே சந்திக்கும்?",
  "a1":"{k} மடங்கு; {A} முனையிலிருந்து {d} cm இல் சந்திக்கின்றன",
  "q2":"{a} (M = {Ma}), {b} (M = {Mb}) ஐ விட எத்தனை மடங்கு வேகமாக விரவுகிறது?",
  "s2a":"வீதம்₁ ÷ வீதம்₂ = √(M₂ ÷ M₁)",
  "a2":"{a} {k} மடங்கு வேகம்",
  "q3":"ஒரு தெரியாத வாயு அதே துளை வழியே வெளியேற ஆக்சிஜனை (M = 32 கிராம்/மோல்) விட {x} மடங்கு நேரம் எடுக்கிறது. அதன் மோலார் நிறை என்ன?",
  "s3a":"நேரம் ∝ √M, எனவே M = 32 × (நேர விகிதம்)².",
  "q4":"{L} cm குழாயின் ஒரு முனையில் அம்மோனியாவில் (M = 17) நனைத்த பஞ்சும் மறுமுனையில் HCl (M = 36.5) உம் உள்ளன. வெள்ளை வளையம் அம்மோனியா முனையிலிருந்து எவ்வளவு தொலைவில் உருவாகும்?",
  "a4":"அம்மோனியா முனையிலிருந்து {d} cm",
  "c.title":"வீதம் ∝ 1/√M · இலேசான வாயு × {k}","c.meet":"இங்கே சந்திப்பு","c.ring":"வெள்ளை வளையம்","c.speed":"25 °C இல் மூலக்கூறுகளின் சராசரி வேகம்"
 },
 kn:{
   "sw.st_room":"ಕೋಣೆಯ ಒಂದು ಬದಿಯಲ್ಲಿ ತೆರೆಯುವುದು: {Ac}; ಇನ್ನೊಂದು ಬದಿಯಲ್ಲಿ: {B}; ದೂರ {L} cm. ಯಾವ ವಾಸನೆ ವೇಗವಾಗಿ ಹರಡುತ್ತದೆ?","sw.st_balloon":"ಹೀಲಿಯಂ ಬಲೂನು ಗಾಳಿ ಬಲೂನಿಗಿಂತ ಬೇಗ ಏಕೆ ಚಪ್ಪಟೆಯಾಗುತ್ತದೆ? {L} cm ಕೊಳವೆಯಲ್ಲಿ {A} ಮತ್ತು {B} ನಡುವೆ ಓಟ ನಡೆಸುತ್ತೇವೆ.","sw.st_lpg":"ಸೋರಿಕೆ ತಿಳಿಯಲು ಅಡುಗೆ ಅನಿಲಕ್ಕೆ ವಾಸನೆಯ ಅನಿಲ ಸೇರಿಸುತ್ತಾರೆ. {L} cm ದೂರದಲ್ಲಿ {A} ಮತ್ತು {B} ನಡುವೆ ಓಟ ನಡೆಸುತ್ತೇವೆ.","sw.st_lab":"ಶಿಕ್ಷಕರ ಪ್ರದರ್ಶನದಲ್ಲಿ, {L} cm ಗಾಜಿನ ಕೊಳವೆಯ ಒಂದು ತುದಿಯಿಂದ {A}, ಇನ್ನೊಂದು ತುದಿಯಿಂದ {B} ಹೊರಡುತ್ತವೆ.","sw.st_def":"{L} cm ಕೊಳವೆಯ ಎರಡು ತುದಿಗಳಿಂದ {Ac} ಮತ್ತು {B} ಹೊರಡುತ್ತವೆ.","sw.mass":"ರಾಶಿಗಳು: {A} {M1} g/mol, {B} {M2} g/mol (ಪ್ರತಿ ಮೋಲ್‌ಗೆ ಗ್ರಾಂ: ಅದರ ಕಣಗಳು ಎಷ್ಟು ಭಾರ).","sw.light":"<b>ಹಗುರವಾದ</b> ಅನಿಲ ಕಣಗಳು ವೇಗವಾಗಿ ಹಾರುತ್ತವೆ, ಆದ್ದರಿಂದ ಹಗುರ ಅನಿಲ ವೇಗವಾಗಿ ಹರಡುತ್ತದೆ (ವಿಸರಿಸುತ್ತದೆ). ಎರಡು ಅನಿಲಗಳನ್ನು ಹೋಲಿಸಲು, ಅವುಗಳ ರಾಶಿಗಳನ್ನು ಭಾಗಿಸಿ ವರ್ಗಮೂಲ ತೆಗೆ.","sw.same":"ಎರಡರ ತೂಕವೂ {M} g/mol, ಆದ್ದರಿಂದ ಅವು <b>ಒಂದೇ ವೇಗದಲ್ಲಿ</b> ಹರಡಿ ಸರಿಯಾಗಿ ಮಧ್ಯದಲ್ಲಿ ಸೇರುತ್ತವೆ, ಪ್ರತಿ ತುದಿಯಿಂದ {d} cm.","sw.fast":"({M2} ÷ {M1}) ರ ವರ್ಗಮೂಲ = <b>{k}</b>, ಆದ್ದರಿಂದ {A} ಹರಡುವ ವೇಗ {B} ಗಿಂತ {k} ಪಟ್ಟು.","sw.slow":"({M2} ÷ {M1}) ರ ವರ್ಗಮೂಲ = <b>{k}</b>, 1 ಕ್ಕಿಂತ ಕಡಿಮೆ: {A} ನಿಧಾನ, {B} ಹರಡುವ ವೇಗ {ik} ಪಟ್ಟು.","sw.meet":"ಅವು ಸೇರುವುದು {A} ತುದಿಯಿಂದ <b>{dA} cm</b> ದೂರದಲ್ಲಿ (ಇನ್ನೊಂದು ತುದಿಯಿಂದ {dB} cm), ನಿಧಾನ ಅನಿಲಕ್ಕೆ ಹತ್ತಿರ.","sw.ring":"ಅಲ್ಲಿ ಹೊಸ ಘನವಸ್ತುವಿನ ಬಿಳಿ ಉಂಗುರ ಉಂಟಾಗುತ್ತದೆ.","sw.safeLab":"ಸುರಕ್ಷತೆ: ಹೊಗೆ ಕಪಾಟಿನಲ್ಲಿ ಶಿಕ್ಷಕರ ಪ್ರದರ್ಶನ ಮಾತ್ರ.","sw.safeLpg":"ಸುರಕ್ಷತೆ: ಅನಿಲದ ವಾಸನೆ ಬಂದರೆ, ಯಾವ ಸ್ವಿಚ್ ಅಥವಾ ಜ್ವಾಲೆಯನ್ನೂ ಮುಟ್ಟಬೇಡ, ಕಿಟಕಿಗಳನ್ನು ತೆರೆ ಮತ್ತು ದೊಡ್ಡವರಿಗೆ ಹೇಳು.","sw.try":"ಪ್ರಯತ್ನಿಸು: ಅನಿಲ A ಅನ್ನು ಭಾರ ಮಾಡಿ (ಮೊದಲ ಸ್ಲೈಡರ್), ಚಿನ್ನದ ಬಣ್ಣದ ಸೇರುವ ರೇಖೆ A ತುದಿಯತ್ತ ಸರಿಯುವುದನ್ನು ನೋಡು.",
  "short":"ದರ ∝ 1/√M","name":"ಗ್ರಹಾಂನ ವಿಸರಣ ನಿಯಮ",
  "fsub":"ಒಂದೇ ತಾಪ ಮತ್ತು ಒತ್ತಡದಲ್ಲಿ ಅನಿಲದ ವಿಸರಣ ದರ ಅದರ ಮೋಲಾರ್ ರಾಶಿಯ ವರ್ಗಮೂಲಕ್ಕೆ ವಿಲೋಮಾನುಪಾತದಲ್ಲಿರುತ್ತದೆ: ಹಗುರ ಅನಿಲ ಓಟ ಗೆಲ್ಲುತ್ತದೆ",
  "idea":"ಒಂದೇ ತಾಪದಲ್ಲಿ ಅನಿಲ ಅಣುಗಳ ಸರಾಸರಿ ಚಲನ ಶಕ್ತಿ, ½mv², ಸಮ. ಆದ್ದರಿಂದ ಹಗುರ ಅಣು ವೇಗವಾಗಿ ಚಲಿಸಿ, ವೇಗವಾಗಿ ವಿಸರಣೆಯಾಗುತ್ತದೆ, ಸಣ್ಣ ರಂಧ್ರಗಳಿಂದ ವೇಗವಾಗಿ ಹೊರಹೋಗುತ್ತದೆ (ನಿಸ್ಸರಣ). ದರ ∝ 1/√M: ಹೈಡ್ರೋಜನ್ (2) ಆಮ್ಲಜನಕಕ್ಕಿಂತ (32) 4 ಪಟ್ಟು ವೇಗವಾಗಿ ಹರಡುತ್ತದೆ.",
  "p.M1":"ಅನಿಲ A ಮೋಲಾರ್ ರಾಶಿ","p.M2":"ಅನಿಲ B ಮೋಲಾರ್ ರಾಶಿ","p.L":"ದೂರ (ಕೊಳವೆ ಅಥವಾ ಕೋಣೆ)",
  "ex.room":"🏠 ಕೋಣೆಯಲ್ಲಿ ಅಮೋನಿಯಾ ಮತ್ತು ಸುಗಂಧ ದ್ರವ್ಯದ ವಾಸನೆ","ex.balloon":"🎈 ಹೀಲಿಯಂ ಬಲೂನ್ ಕುಗ್ಗುವುದು","ex.lpg":"🔥 ಅಡುಗೆ ಮನೆಯಲ್ಲಿ ಎಲ್‌ಪಿಜಿ ಸೋರಿಕೆಯ ವಾಸನೆ","ex.lab":"🧪 ಅಮೋನಿಯಾ–HCl ಬಿಳಿ ಉಂಗುರ (ಶಾಲಾ ಪ್ರಯೋಗಾಲಯ)",
  "g.A":"ಅನಿಲ A","g.B":"ಅನಿಲ B","g.air":"ಗಾಳಿ","g.perf":"ಸುಗಂಧ ದ್ರವ್ಯ",
  "u.gmol":"{M} ಗ್ರಾಂ/ಮೋಲ್",
  "v.A":"ಅನಿಲ A","v.B":"ಅನಿಲ B","v.k":"A ದರ ÷ B ದರ","v.d":"{x} ತುದಿಯಿಂದ ಸಂಧಿಸುವ ಸ್ಥಳ","v.v":"{x} ಸರಾಸರಿ ವೇಗ",
  "t1":"{A} (M = {M1}), {B} (M = {M2}) ಗಿಂತ {k} ಪಟ್ಟು ವೇಗವಾಗಿ ಹರಡುತ್ತದೆ: ದರ ∝ 1/√M.",
  "t1s":"{A} (M = {M1}) ದರ {B} (M = {M2}) ದರದ ಕೇವಲ {k} ಪಟ್ಟು; {B} {q} ಪಟ್ಟು ವೇಗ.",
  "t2":"{L} cm ಕೊಳವೆಯ ಎರಡು ತುದಿಗಳಿಂದ ಬಿಟ್ಟರೆ ಅವು {A} ತುದಿಯಿಂದ {d} cm ನಲ್ಲಿ, ಭಾರದ ಅನಿಲದ ಹತ್ತಿರ ಸಂಧಿಸುತ್ತವೆ.",
  "t3.room":"ಕೇಳಿ: ಕೋಣೆಯ ಎದುರುಬದುರು ಬದಿಗಳಲ್ಲಿ ಅಮೋನಿಯಾ ಇರುವ ಶುಚಿಗೊಳಿಸುವ ದ್ರವ ಮತ್ತು ಸುಗಂಧ ದ್ರವ್ಯವನ್ನು ಒಟ್ಟಿಗೆ ತೆರೆದರು. ಯಾವ ವಾಸನೆ ಮೊದಲು ತಲುಪುತ್ತದೆ, ಏಕೆ?",
  "t3.balloon":"ಕೇಳಿ: ಹೀಲಿಯಂ ಬಲೂನ್ ಒಂದೇ ದಿನದಲ್ಲಿ ಕುಗ್ಗುತ್ತದೆ, ಗಾಳಿ ಬಲೂನ್ ಒಂದು ವಾರ ಇರುತ್ತದೆ, ಏಕೆ? (ಹಗುರ ಹೀಲಿಯಂ ಪರಮಾಣುಗಳು ರಬ್ಬರ್ ಮೂಲಕ ಸುಮಾರು 2.7 ಪಟ್ಟು ವೇಗವಾಗಿ ಹೊರಹೋಗುತ್ತವೆ.)",
  "t3.lpg":"ಕೇಳಿ: ಎಲ್‌ಪಿಜಿಗೆ ವಾಸನೆ ಇಲ್ಲ, ಆದ್ದರಿಂದ ವಾಸನೆಯ ಮರ್ಕ್ಯಾಪ್ಟನ್ ಸೇರಿಸುತ್ತಾರೆ. ಅದರ ಮೋಲಾರ್ ರಾಶಿ ಬ್ಯೂಟೇನ್‌ಗೆ ಹತ್ತಿರ ಇರುವುದು ಏಕೆ ಒಳ್ಳೆಯದು? (ವಾಸನೆ ಬಹುತೇಕ ಅನಿಲದ ವೇಗದಲ್ಲೇ ಹರಡುತ್ತದೆ.)",
  "t3.lab":"ಕೇಳಿ: ಅಮೋನಿಯಂ ಕ್ಲೋರೈಡ್ ಬಿಳಿ ಉಂಗುರ HCl ತುದಿಯ ಹತ್ತಿರ ಏಕೆ ಆಗುತ್ತದೆ? (HCl ಭಾರ, ನಿಧಾನವಾಗಿ ಚಲಿಸುತ್ತದೆ.)",
  "t4.room":"ವಾಸನೆಗಳು ವಿಸರಣ ಮತ್ತು ಗಾಳಿಯ ಹರಿವಿನಿಂದ ತಲುಪುತ್ತವೆ; ಆದರೂ ಹಗುರ ಅಣುಗಳು ಮೊದಲು ತಲುಪುತ್ತವೆ.",
  "t4.balloon":"ಕೊಳವೆ ಮತ್ತು ಟ್ಯಾಂಕ್‌ಗಳ ಸೋರಿಕೆ ಹುಡುಕಲು ಹೀಲಿಯಂ ಬಳಸುತ್ತಾರೆ: ಗಾಳಿಗೆ ತುಂಬಾ ಚಿಕ್ಕ ರಂಧ್ರಗಳಿಂದಲೂ ಅದು ಹೊರಹೋಗುತ್ತದೆ.",
  "t4.lpg":"ಅನಿಲದ ವಾಸನೆ ಬಂದರೆ: ರೆಗ್ಯುಲೇಟರ್ ಮುಚ್ಚಿ, ಬಾಗಿಲು ಕಿಟಕಿ ತೆರೆಯಿರಿ, ವಿದ್ಯುತ್ ಸ್ವಿಚ್ ಅಥವಾ ಬೆಂಕಿ ಮುಟ್ಟಬೇಡಿ, ಹೊರಗೆ ಹೋಗಿ ಅನಿಲ ಏಜೆನ್ಸಿಗೆ ಕರೆ ಮಾಡಿ.",
  "t4.lab":"ಇದು ಶಿಕ್ಷಕರ ಪ್ರಾತ್ಯಕ್ಷಿಕೆ, ಹೊಗೆ ಕಪಾಟಿನಲ್ಲಿ, ಕೊಳವೆಯ ತುದಿಗಳನ್ನು ಮುಚ್ಚಿ ಮಾಡುತ್ತಾರೆ; ಅಮೋನಿಯಾ ಮತ್ತು HCl ಮನೆಯಲ್ಲಿ ಎಂದೂ ಬಳಸುವುದಿಲ್ಲ.",
  "q1":"ಫಲಕದಲ್ಲಿ: {A} (M = {M1} ಗ್ರಾಂ/ಮೋಲ್) ಮತ್ತು {B} (M = {M2} ಗ್ರಾಂ/ಮೋಲ್) {L} cm ಕೊಳವೆಯ ಎರಡು ತುದಿಗಳಿಂದ ಹೊರಡುತ್ತವೆ. {A} ಎಷ್ಟು ಪಟ್ಟು ವೇಗವಾಗಿ ಹರಡುತ್ತದೆ, ಅವು ಎಲ್ಲಿ ಸಂಧಿಸುತ್ತವೆ?",
  "a1":"{k} ಪಟ್ಟು; {A} ತುದಿಯಿಂದ {d} cm ನಲ್ಲಿ ಸಂಧಿಸುತ್ತವೆ",
  "q2":"{a} (M = {Ma}), {b} (M = {Mb}) ಗಿಂತ ಎಷ್ಟು ಪಟ್ಟು ವೇಗವಾಗಿ ವಿಸರಣೆಯಾಗುತ್ತದೆ?",
  "s2a":"ದರ₁ ÷ ದರ₂ = √(M₂ ÷ M₁)",
  "a2":"{a} {k} ಪಟ್ಟು ವೇಗ",
  "q3":"ಒಂದು ಗೊತ್ತಿಲ್ಲದ ಅನಿಲ ಅದೇ ರಂಧ್ರದಿಂದ ಹೊರಹೋಗಲು ಆಮ್ಲಜನಕಕ್ಕಿಂತ (M = 32 ಗ್ರಾಂ/ಮೋಲ್) {x} ಪಟ್ಟು ಸಮಯ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ. ಅದರ ಮೋಲಾರ್ ರಾಶಿ ಎಷ್ಟು?",
  "s3a":"ಸಮಯ ∝ √M, ಆದ್ದರಿಂದ M = 32 × (ಸಮಯಗಳ ಅನುಪಾತ)².",
  "q4":"{L} cm ಕೊಳವೆಯ ಒಂದು ತುದಿಯಲ್ಲಿ ಅಮೋನಿಯಾದಲ್ಲಿ (M = 17) ನೆನೆಸಿದ ಹತ್ತಿ, ಇನ್ನೊಂದರಲ್ಲಿ HCl (M = 36.5) ಇದೆ. ಬಿಳಿ ಉಂಗುರ ಅಮೋನಿಯಾ ತುದಿಯಿಂದ ಎಷ್ಟು ದೂರದಲ್ಲಿ ಆಗುತ್ತದೆ?",
  "a4":"ಅಮೋನಿಯಾ ತುದಿಯಿಂದ {d} cm",
  "c.title":"ದರ ∝ 1/√M · ಹಗುರ ಅನಿಲ × {k}","c.meet":"ಇಲ್ಲಿ ಸಂಧಿಸುತ್ತವೆ","c.ring":"ಬಿಳಿ ಉಂಗುರ","c.speed":"25 °C ನಲ್ಲಿ ಅಣುಗಳ ಸರಾಸರಿ ವೇಗ"
 }
}),
kw:{
  en:{law:["graham","rate of diffusion","diffusion rate","effusion","effuse","1/√m","rate of effusion","lighter gas diffuses"],
    ex:{room:["perfume and ammonia","ammonia and perfume","which smell","cleaning liquid","smells spreading"],balloon:["helium balloon","deflating","goes flat","balloon shrinks"],lpg:["lpg leak","gas leak","mercaptan","odorant","leak smell"],lab:["white ring","ammonium chloride ring","hcl","cotton wool","glass tube"]},
    param:{M1:["molar mass"],L:["length","distance","tube"]},
    gmol:["g/mol","grams per mole"],cm:["cm","centimet"],rb:[]},
  es:{law:["ley de graham","graham","velocidad de difusión","efusión","difusión de gases"],
    ex:{room:["perfume y amoníaco","amoníaco y perfume","qué olor","limpiador","olores"],balloon:["globo de helio","desinfla","se desinfla"],lpg:["fuga de gas","mercaptano","olor a gas","fuga de butano"],lab:["anillo blanco","cloruro de amonio","hcl","algodón","tubo de vidrio"]},
    param:{M1:["masa molar"],L:["longitud","distancia","tubo"]},
    gmol:["g/mol","gramos por mol"],cm:["cm","centímetro"],rb:[]},
  hi:{law:["ग्राहम","विसरण की दर","विसरण दर","निःसरण","विसरण नियम"],
    ex:{room:["इत्र","सुगंध","अमोनिया की गंध","गंध फैल"],balloon:["हीलियम","गुब्बारा","गुब्बारे","पिचक"],lpg:["एलपीजी रिसाव","गैस रिसाव","रिसाव की गंध","मरकैप्टन"],lab:["सफ़ेद वलय","सफेद वलय","अमोनियम क्लोराइड","रुई"]},
    param:{M1:["मोलर द्रव्यमान"],L:["दूरी","लंबाई","नली"]},
    gmol:["ग्राम/मोल","ग्राम प्रति मोल"],cm:["सेमी","सेंटीमीटर"],rb:["ग्राहम","विसरण की दर","विसरण दर","निःसरण"]},
  te:{law:["గ్రాహం","వ్యాపన రేటు","విసరణ రేటు","నిస్సరణ","వ్యాపన నియమం"],
    ex:{room:["సెంటు","సువాసన","అమ్మోనియా వాసన","వాసన వ్యాపి"],balloon:["హీలియం","బెలూన్","బుడగ"],lpg:["ఎల్‌పీజీ లీక","గ్యాస్ లీక","లీకేజీ","మెర్కాప్టన్"],lab:["తెల్లని వలయం","అమ్మోనియం క్లోరైడ్","దూది","గొట్టం"]},
    param:{M1:["మోలార్ ద్రవ్యరాశి"],L:["దూరం","పొడవు","గొట్టం"]},
    gmol:["గ్రా/మోల్","గ్రాములు/మోల్"],cm:["సెం.మీ","సెంటీమీటర్"],rb:["గ్రాహం","వ్యాపన రేటు","విసరణ రేటు","నిస్సరణ","తెల్లని వలయం"]},
  ta:{law:["கிரஹாம்","விரவல் வீதம்","பரவல் வீதம்","வெளிப்பரவல்","விரவல் விதி"],
    ex:{room:["வாசனைத் திரவிய","நறுமண","அம்மோனியா மண","மணம் பரவ"],balloon:["ஹீலியம்","பலூன்"],lpg:["எல்பிஜி கசிவ","எரிவாயுக் கசிவ","கசிவின் மணம்","மெர்காப்டன்"],lab:["வெள்ளை வளைய","அம்மோனியம் குளோரைடு","பஞ்சு","கண்ணாடிக் குழாய்"]},
    param:{M1:["மோலார் நிறை"],L:["தொலைவு","நீளம்","குழாய்"]},
    gmol:["கிராம்/மோல்","கிராம் / மோல்"],cm:["செ.மீ","சென்டிமீட்டர்"],rb:["கிரஹாம்","விரவல் வீதம்","பரவல் வீதம்","வெளிப்பரவல்"]},
  kn:{law:["ಗ್ರಹಾಂ","ವಿಸರಣ ದರ","ವಿಸರಣೆಯ ದರ","ನಿಸ್ಸರಣ","ವಿಸರಣ ನಿಯಮ"],
    ex:{room:["ಸುಗಂಧ ದ್ರವ್ಯ","ಅಮೋನಿಯಾ ವಾಸನೆ","ವಾಸನೆ ಕೋಣೆ","ಕೋಣೆಯಲ್ಲಿ ಹರಡು"],balloon:["ಹೀಲಿಯಂ","ಬಲೂನ್"],lpg:["ಎಲ್‌ಪಿಜಿ ಸೋರಿಕೆ","ಅನಿಲ ಸೋರಿಕೆ","ಮರ್ಕ್ಯಾಪ್ಟನ್"],lab:["ಬಿಳಿ ಉಂಗುರ","ಅಮೋನಿಯಂ ಕ್ಲೋರೈಡ್","ಹತ್ತಿ","ಗಾಜಿನ ಕೊಳವೆ"]},
    param:{M1:["ಮೋಲಾರ್ ರಾಶಿ"],L:["ದೂರ","ಉದ್ದ","ಕೊಳವೆ"]},
    gmol:["ಗ್ರಾಂ/ಮೋಲ್","ಗ್ರಾಂ ಪ್ರತಿ ಮೋಲ್"],cm:["ಸೆಂ.ಮೀ","ಸೆಂಟಿಮೀಟರ್"],rb:["ಗ್ರಹಾಂ","ವಿಸರಣ ದರ","ವಿಸರಣೆಯ ದರ","ನಿಸ್ಸರಣ"]}
}
});
})(window.TB);
