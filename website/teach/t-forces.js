// Forces: Push, Pull and Their Effects — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='forces', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
// each example: contact (true) or non-contact force, and the main effect it shows: speed, direction, shape
const KIND={cart:[1,'spd'],football:[1,'dir'],clay:[1,'shp'],magnet:[0,'spd'],comb:[0,'spd'],apple:[0,'spd']};
const ORDER=['cart','football','clay','magnet','comb','apple'], ICON={cart:'🛒',football:'⚽',clay:'🏺',magnet:'🧲',comb:'🎈',apple:'🍎'};
const ease=u=>u*u*(3-2*u);
TB.topic({
id:ID, subj:'phy', ord:0.6, short:"→ F ←",
hint:[],
route:[{kw:'fb', s:10}],   // push/pull, contact / non-contact and effect-of-force words beat Newton's second law (F = ma)
formula:'a = F ÷ m',
params:{ F:{l:'p.F',u:'N',min:0.1,max:500,step:0.1,kind:'force'}, m:{l:'p.m',u:'kg',min:0.01,max:100,step:0.01,kind:'mass'} },
examples:[
  {id:'cart',set:{F:30,m:20}},
  {id:'football',set:{F:60,m:0.45}},
  {id:'clay',set:{F:20,m:0.5}},
  {id:'magnet',set:{F:0.5,m:0.05}},
  {id:'comb',set:{F:0.1,m:0.01}},
  {id:'apple',set:{F:2,m:0.2}}
],
calc(p){ const a=p.F/Math.max(p.m,1e-6); return {a,v1:a,v2:2*a,W:p.m*9.8}; },
vals(p,r,ex){ const k=KIND[ex.id]||KIND.cart;
  return [[tx('v.kind'),tx(k[0]?'w.con':'w.non')],[tx('v.eff'),tx('e.'+k[1]+'.'+ex.id)],[tx('p.F'),fmt(p.F)+' N'],[tx('v.a'),fmt(r.a)+' m/s²'],[tx('v.v1'),fmt(r.v1)+' m/s']].concat(ex.id==='apple'?[[tx('v.W'),fmt(r.W)+' N']]:[]); },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const F=fmt(p.F), m=fmt(p.m), a=fmt(r.a), k=KIND[ex.id]||KIND.cart, out=[], S=(k,v)=>tx('sw.'+k,v), v={F,m,a,W:fmt(r.W)};
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  if(['cart','football','clay','magnet','comb','apple'].includes(ex.id)) out.push(S(ex.id,v));
  out.push(S(k[0]?'ideaC':'ideaN'));
  out.push(S('acc',v));
  out.push(S(ex.id==='clay'?'clay2':ex.id==='football'?'football2':ex.id==='apple'?'apple2':'heavy',v));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const k=KIND[ex.id]||KIND.cart, o={F:fmt(p.F),m:fmt(p.m),a:fmt(r.a),v:fmt(r.v1),W:fmt(r.W)};
  return [tx('t1',o),tx('t2.'+ex.id,o),tx(k[0]?'t3c':'t3n'),tx('t4'),tx('t5.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, k=KIND[id]||KIND.cart, done=t>=999, u=done?1:ease(clamp((t%6)/3.5,0,1)), ink=THEME.ink, gy=400;
  const aL=clamp(40+50*Math.log10(1+p.F),45,190);   // arrow length grows with the force (log scale, so 0.1 N and 500 N both fit)
  sky(c,W,H);
  c.fillStyle=id==='apple'?'#7cb342':id==='football'?'#43a047':'#a1887f'; c.fillRect(0,gy,640,H-gy);
  if(id==='cart'){   // push changes speed: the cart moves further each second
    const x=90+clamp(r.a,0.05,6)/6*260*u+60*u; c.fillStyle='#90a4ae'; c.fillRect(0,gy,640,6);
    person(c,x-70,gy,1.2,'#5c6bc0','push');
    c.strokeStyle='#607d8b'; c.lineWidth=4; c.strokeRect(x-40,gy-90,110,56); c.beginPath(); c.moveTo(x-40,gy-90); c.lineTo(x-58,gy-104); c.stroke();
    c.fillStyle='#ffb74d'; rr(c,x-30,gy-84,40,40,4); c.fill(); c.fillStyle='#81c784'; rr(c,x+14,gy-80,46,36,4); c.fill();
    c.fillStyle='#37474f'; [x-28,x+58].forEach(wx=>{ c.beginPath(); c.arc(wx,gy-14,12,0,7); c.fill(); });
    arrow(c,x-44,gy-62,x-44+aL,gy-62,THEME.force,'F',6);
  } else if(id==='football'){   // a kick turns a moving ball: direction changes
    const bx0=80, by0=gy-30, mx=300, ang=-clamp(Math.atan(r.a/40),0.15,1.2), q=done?1:(t%6)/6, inn=clamp(q*2,0,1), out=clamp(q*2-1,0,1);
    c.strokeStyle='#e8f5e9'; c.lineWidth=3; c.setLineDash([8,8]); c.beginPath(); c.moveTo(bx0,by0); c.lineTo(mx,by0); c.lineTo(mx+300*Math.cos(ang),by0+300*Math.sin(ang)); c.stroke(); c.setLineDash([]);
    const bx=q<0.5?bx0+(mx-bx0)*inn:mx+300*Math.cos(ang)*out, by=q<0.5?by0:by0+300*Math.sin(ang)*out;
    person(c,mx+10,gy+4,1.2,'#e53935'); c.save(); c.font='34px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('⚽',bx,by); c.restore();
    arrow(c,mx+20,by0+16,mx+20+aL*Math.cos(ang-0.6),by0+16+aL*Math.sin(ang-0.6),THEME.force,'F',6);
    label(c,tx('c.before'),180,by0+40,THEME.muted,13); label(c,tx('c.after'),mx+170,by0-120,THEME.muted,13);
  } else if(id==='clay'){   // pressing changes shape: the ball of dough flattens more for a bigger force
    const sq=clamp(Math.log10(1+p.F)/2.7,0.05,0.85)*u, w=90*(1+sq*1.2), h=90*(1-sq*0.75);
    c.fillStyle='#8d6e63'; rr(c,100,gy-20,420,22,6); c.fill();
    c.fillStyle='#ffe0b2'; c.beginPath(); c.ellipse(310,gy-20-h/2,w/2,h/2,0,0,7); c.fill(); c.strokeStyle='#d7a86e'; c.lineWidth=2; c.stroke();
    c.fillStyle='#bcaaa4'; rr(c,310-60,gy-20-h-34,120,30,10); c.fill(); c.fillStyle='#795548'; c.fillRect(306,gy-20-h-120,8,88);
    arrow(c,360,gy-20-h-140,360,gy-20-h-140+Math.min(aL,110),THEME.force,'F',6);
    label(c,tx('c.flat',{h:fmt(100-sq/0.85*65,0)}),460,gy-150,THEME.gold,13);
  } else if(id==='magnet'){   // pull without touching: the toy car rolls towards the magnet
    const gap=230-150*u*clamp(Math.log10(1+r.a*10)/2,0.2,1);
    c.fillStyle='#e53935'; rr(c,470,gy-80,70,60,6); c.fill(); c.fillStyle='#1e88e5'; rr(c,540,gy-80,70,60,6); c.fill();
    c.save(); c.font='800 18px '+CF; c.fillStyle='#fff'; c.textAlign='center'; c.textBaseline='middle'; c.fillText('N',505,gy-50); c.fillText('S',575,gy-50); c.restore();
    const cx=470-gap; c.fillStyle='#78909c'; rr(c,cx-90,gy-60,80,34,6); c.fill(); c.fillStyle='#455a64'; c.fillRect(cx-14,gy-50,14,10); c.fillStyle='#212121'; [cx-74,cx-26].forEach(wx=>{ c.beginPath(); c.arc(wx,gy-20,10,0,7); c.fill(); });
    c.strokeStyle='rgba(57,208,255,0.55)'; c.setLineDash([5,6]); c.lineWidth=2; for(let j=0;j<3;j++){ c.beginPath(); c.arc(470,gy-50,30+j*26+((done?0:t*20)%26),Math.PI*0.75,Math.PI*1.25); c.stroke(); } c.setLineDash([]);
    arrow(c,cx-2,gy-75,cx-2+Math.min(aL,gap-10),gy-75,THEME.force,'F',5);
    label(c,tx('c.gap'),cx+gap/2,gy-120,THEME.vel,13);
  } else if(id==='comb'){   // a rubbed balloon lifts bits of paper without touching
    const bx=320, by=150+12*(done?0:Math.sin(t*1.3));
    c.fillStyle='#ec407a'; c.beginPath(); c.ellipse(bx,by,58,70,0,0,7); c.fill(); c.strokeStyle='#ad1457'; c.lineWidth=2; c.beginPath(); c.moveTo(bx,by+70); c.lineTo(bx-6,by+130); c.stroke();
    c.save(); c.font='800 15px '+CF; c.fillStyle='#fff'; c.textAlign='center'; c.textBaseline='middle'; for(let j=0;j<6;j++) c.fillText('−',bx-30+(j%3)*30,by+20+Math.floor(j/3)*22); c.restore();
    const lift=clamp(Math.log10(1+r.a)/1.3,0.1,1)*u;
    for(let j=0;j<7;j++){ const px=250+j*24, py=gy-12-lift*(gy-by-110)*(0.6+0.4*((j*37)%10)/10); c.save(); c.translate(px,py); c.rotate(j*0.7+(done?0:t*0.6*lift)); c.fillStyle='#fffde7'; c.fillRect(-7,-5,14,10); c.restore(); }
    arrow(c,470,gy-40,470,gy-40-Math.min(aL,150),THEME.force,'F',5); label(c,tx('c.paper'),470,gy+20,THEME.muted,13);
  } else {   // the Earth pulls the apple down: gravity, a non-contact force
    c.fillStyle='#6d4c41'; c.fillRect(140,120,34,gy-120); c.fillStyle='#2e7d32'; c.beginPath(); c.arc(157,110,95,0,7); c.fill(); c.beginPath(); c.arc(240,140,60,0,7); c.fill();
    const fall=done?1:clamp(((t%6)/2.2)**2,0,1), ay=170+(gy-190)*fall; c.save(); c.font='34px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('🍎',280,ay); c.restore();
    arrow(c,330,ay,330,ay+Math.min(aL,140),THEME.force,'F',5); label(c,tx('c.earth'),420,gy+40,THEME.muted,13);
  }
  // sorter: contact or non-contact; the current example lit up
  c.fillStyle=THEME.panel; rr(c,660,20,280,300,14); c.fill();
  label(c,tx('w.con'),730,44,THEME.good,13); label(c,tx('w.non'),870,44,THEME.vel,13);
  c.save(); c.font='30px '+CF; c.textAlign='center'; c.textBaseline='middle';
  ORDER.forEach((e,j)=>{ const kk=KIND[e], col=kk[0]?730:870, row=Math.floor(ORDER.filter((o,i)=>i<j&&KIND[o][0]===kk[0]).length); const y=100+row*70;
    if(e===id){ c.fillStyle=kk[0]?'rgba(61,220,151,0.3)':'rgba(57,208,255,0.3)'; c.beginPath(); c.arc(col,y,30,0,7); c.fill(); }
    c.globalAlpha=e===id?1:0.45; c.fillText(ICON[e],col,y); c.globalAlpha=1; }); c.restore();
  label(c,tx('e.'+k[1]+'.'+id),800,350,THEME.gold,14);
  readout(c,['a = F ÷ m = '+fmt(p.F)+' ÷ '+fmt(p.m),'= '+fmt(r.a)+' m/s²',tx('c.v1')+' '+fmt(r.v1)+' m/s'],660,385);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{F:fmt(p.F),m:fmt(p.m),o:tx('o.'+ex.id)}),steps:[`a = F ÷ m = ${fmt(p.F)} ÷ ${fmt(p.m)} = ${fmt(r.a)} m/s²`,`v = a × t = ${fmt(r.a)} × 2 = ${fmt(r.v2)} m/s`],ans:`a = ${fmt(r.a)} m/s² · v = ${fmt(r.v2)} m/s`};
  const i2=pick([1,2,3,4,5,6]), c2=[0,1,0,0,1,0,1][i2];
  const q2={q:tx('q2',{x:tx('it'+i2)}),steps:[tx('s2a'),tx(c2?'s2c':'s2n')],ans:tx(c2?'w.con':'w.non')};
  const a3=pick([200,250,300,350]), b3=pick([220,280,320,400].filter(v=>v!==a3)), n3=Math.abs(a3-b3);
  const q3={q:tx('q3',{a:a3,b:b3}),steps:[tx('s3a'),`${Math.max(a3,b3)} − ${Math.min(a3,b3)} = ${n3} N`],ans:tx(b3>a3?'a3r':'a3l',{n:n3})};
  const F4=pick([10,20,30]), m4=pick([2,5]), k4=pick([2,3,4]);
  const q4={q:tx('q4',{F:F4,m:m4,m2:m4*k4}),steps:[`a₁ = ${F4} ÷ ${m4} = ${fmt(F4/m4)} m/s²`,`a₂ = ${F4} ÷ ${m4*k4} = ${fmt(F4/(m4*k4))} m/s²`],ans:tx('a4',{m:m4,k:k4})};
  const m5=pick([0.5,2,5,40]);
  const q5={q:tx('q5',{m:m5}),steps:['W = m × g',`W = ${m5} × 9.8`],ans:`W = ${fmt(m5*9.8)} N`};
  return [cur,q2,q3,q4,q5];
},
parse(q,nums,setP,x){
  const fs=x.byKind('force'), ms=x.byKind('mass');
  if(fs[0]) setP('F',fs[0].v*fs[0].f); if(ms[0]) setP('m',ms[0].v*ms[0].f);
},
tests:[
  ["en","pushing a shopping cart of 20 kg with a 30 N push: effect of force","cart",{"F":30,"m":20}],
  ["en","kicking a moving football 0.45 kg with 60 N changes its direction","football",{"F":60,"m":0.45}],
  ["en","squeezing a ball of clay with 20 N changes its shape","clay",{"F":20}],
  ["en","a magnet pulls a 0.05 kg toy car with 0.5 N: a non-contact force","magnet",{"F":0.5,"m":0.05}],
  ["en","a rubbed balloon picks up bits of paper: electrostatic non-contact force","comb",{}],
  ["en","an apple of 0.2 kg falls from the tree: gravity is a non-contact force","apple",{"m":0.2}],
  ["es","empujar un carrito de compras de 20 kg con 30 N: efecto de una fuerza","cart",{"F":30,"m":20}],
  ["es","un imán atrae un carrito de juguete sin tocarlo: fuerza sin contacto","magnet",{}],
  ["hi","20 किलो की ट्रॉली को 30 N से धकेलना: बल का प्रभाव","cart",{"F":30,"m":20}],
  ["hi","गुब्बारे को रगड़कर कागज़ के टुकड़े उठाना: स्थिर विद्युत बल, असंपर्क बल","comb",{}],
  ["te","బంకమట్టి ముద్దను 20 N తో నొక్కితే ఆకారం మారుతుంది: బల ప్రభావం","clay",{"F":20}],
  ["te","చెట్టు నుండి 0.2 కిలోల ఆపిల్ పడుతుంది: గురుత్వ బలం స్పర్శరహిత బలం","apple",{"m":0.2}],
  ["ta","நகரும் கால்பந்தை 60 N விசையால் உதைத்தால் திசை மாறும்: விசையின் விளைவு","football",{"F":60}],
  ["ta","காந்தம் பொம்மைக் காரைத் தொடாமல் இழுக்கிறது: தொடா விசை","magnet",{}],
  ["kn","20 ಕಿಲೋ ಟ್ರಾಲಿಯನ್ನು 30 N ನಿಂದ ತಳ್ಳುವುದು: ಬಲದ ಪರಿಣಾಮ","cart",{"F":30,"m":20}],
  ["kn","ಮರದಿಂದ 0.2 ಕಿಲೋ ಸೇಬು ಬೀಳುತ್ತದೆ: ಗುರುತ್ವ ಸಂಪರ್ಕರಹಿತ ಬಲ","apple",{"m":0.2}],
  ["en","pushes and pulls: pushing a shopping cart of 20 kg with 30 N","cart",{"F":30,"m":20}],
  ["es","empujes y tirones: empujar un carrito de compras de 20 kg con 30 N","cart",{"F":30,"m":20}],
  ["hi","धक्का और खिंचाव: 20 kg की ट्रॉली को 30 N से धकेलना","cart",{"F":30,"m":20}],
  ["te","నెట్టడం మరియు లాగడం: 20 kg ట్రాలీని 30 N తో నెట్టడం","cart",{"F":30,"m":20}],
  ["ta","தள்ளுதல் மற்றும் இழுத்தல்: 20 kg தள்ளுவண்டியை 30 N விசையால் தள்ளுதல்","cart",{"F":30,"m":20}],
  ["kn","ತಳ್ಳುವಿಕೆ ಮತ್ತು ಎಳೆಯುವಿಕೆ: 20 kg ಟ್ರಾಲಿಯನ್ನು 30 N ಬಲದಿಂದ ತಳ್ಳುವುದು","cart",{"F":30,"m":20}]
],
i18n:{
 en:{
  "sw.cart":"You push a {m} kg shopping cart (kg, kilograms: how much stuff it has) with a force of {F} N (newtons: how hard you push).","sw.football":"A foot kicks a moving {m} kg football with a force of {F} N (newtons: how hard you push).","sw.clay":"Your hands press a {m} kg lump of clay with a force of {F} N (newtons: how hard you push).","sw.magnet":"A magnet pulls a {m} kg toy car with a force of {F} N (newtons: how hard it pulls), without touching it.","sw.comb":"A rubbed balloon pulls a tiny {m} kg bit of paper with a force of {F} N (newtons: how hard it pulls), without touching it.","sw.apple":"The Earth pulls a {m} kg apple down with a force of {F} N (newtons: how hard it pulls), without touching it.","sw.ideaC":"A <b>force</b> is a push or a pull. It can change speed, direction or shape. This is a <b>contact</b> force: the two things touch.","sw.ideaN":"A <b>force</b> is a push or a pull. It can change speed, direction or shape. This is a <b>non-contact</b> force: it works across a gap.","sw.acc":"Speed change each second = force ÷ mass: {F} ÷ {m} = <b>{a} m/s²</b>. So it gets {a} m/s (metres per second) faster each second while the force acts.","sw.clay2":"But the clay is held on the table, so the push mostly <b>changes its shape</b>: it gets flatter and wider.","sw.football2":"The kick also <b>changes the ball's direction</b>. A force can change speed, direction, or both.","sw.apple2":"The apple's weight is mass × 9.8 = {m} × 9.8 = {W} N. A heavier thing needs a bigger force to speed it up the same.","sw.heavy":"A heavier thing changes less: the same force on double the mass gives half the speed change.","sw.try":"Try it: make the mass slider bigger and watch \"speed gained in 1 s\" in the panel on the right get smaller.",
  "name":"Forces: Push, Pull and Their Effects",
  "fsub":"a force is a push or a pull · F = force (N) · m = mass (kg) · a = how fast the speed changes (m/s²)",
  "idea":"A force is a push or a pull. It can start or stop motion, change speed or direction, or change the shape of an object. Contact forces need touching; magnetic, electrostatic and gravitational forces act from a distance.",
  "p.F":"force F","p.m":"mass m",
  "ex.cart":"🛒 Pushing a shopping cart","ex.football":"⚽ Kicking a moving football","ex.clay":"🏺 Pressing clay or dough","ex.magnet":"🧲 Magnet pulls a toy car","ex.comb":"🎈 Rubbed balloon lifts paper","ex.apple":"🍎 Apple falling from a tree",
  "o.cart":"shopping cart","o.football":"football","o.clay":"lump of clay","o.magnet":"toy car","o.comb":"bit of paper","o.apple":"apple",
  "v.kind":"kind of force","v.eff":"effect seen","v.a":"change of speed each second a","v.v1":"speed gained in 1 s","v.W":"weight of the apple m × 9.8",
  "w.con":"contact force","w.non":"non-contact force",
  "e.spd.cart":"changes speed","e.dir.football":"changes direction","e.shp.clay":"changes shape","e.spd.magnet":"starts motion","e.spd.comb":"lifts paper","e.spd.apple":"speeds up the fall",
  "t1":"A force of {F} N on {m} kg gives a = F ÷ m = {a} m/s²: every second the speed changes by {v} m/s. The same force on a smaller mass changes its motion more.",
  "t2.cart":"The push sets the cart moving and makes it go faster; a pull from behind would slow it down. Push harder and it speeds up faster.",
  "t2.football":"The kick changes the direction of the moving ball. A force can change speed, direction, or both.",
  "t2.clay":"Pressing changes the shape of the clay: it gets flatter and wider. Squeezing a sponge, stretching a rubber band and kneading dough also change shape.",
  "t2.magnet":"The magnet pulls the iron in the toy car without touching it: magnetic force is a non-contact force.",
  "t2.comb":"A balloon or comb rubbed on dry hair gets an electric charge and pulls bits of paper without touching them: an electrostatic force.",
  "t2.apple":"The Earth pulls the apple down without touching it: gravity. Its weight is m × 9.8 = {W} N.",
  "t3c":"Contact forces act only when objects touch: muscular force (push, pull, kick), friction, the push of a surface, the pull of a rope.",
  "t3n":"Non-contact forces act from a distance: magnetic force, electrostatic force and gravitational force (gravity).",
  "t4":"Forces have a size (in newtons, N) and a direction, so we draw them as arrows. Equal and opposite forces are balanced: no change in motion. Unbalanced forces change the motion.",
  "t5.cart":"Ask: why is a full cart harder to start and to stop than an empty one?",
  "t5.football":"Ask: in cricket or football, how does a player change the ball's direction? What does the bat or foot push on?",
  "t5.clay":"Ask: which of these keep their new shape after the force is removed: clay, a spring, a rubber band, a dough ball?",
  "t5.magnet":"Ask: does the magnet still pull through a sheet of paper or a thin plank of wood?",
  "t5.comb":"Ask: why does a comb stop picking up paper after a while, or on a damp, rainy day?",
  "t5.apple":"Ask: the Moon is also pulled by the Earth. Why doesn't it fall on us? (It is moving sideways very fast.)",
  "q1":"On the board: a force of {F} N acts on a {m} kg {o} that starts at rest. Find its acceleration and its speed after 2 s.",
  "q2":"Is this a contact or a non-contact force: {x}?","s2a":"Contact forces need touching; non-contact forces act from a distance.","s2c":"The objects touch","s2n":"Nothing touches: it acts from a distance",
  "it1":"kicking a ball","it2":"a magnet attracting an iron nail","it3":"a charged comb attracting paper","it4":"pulling a bucket with a rope","it5":"the Earth pulling a falling leaf","it6":"brakes slowing a bicycle",
  "q3":"In a tug of war one team pulls left with {a} N and the other pulls right with {b} N. What is the net force?","s3a":"Opposite forces: subtract the smaller from the larger","a3r":"{n} N to the right","a3l":"{n} N to the left",
  "q4":"The same {F} N push acts on a {m} kg box and on a {m2} kg box. Which speeds up more, and how many times more?","a4":"the {m} kg box, {k} times more",
  "q5":"An object has a mass of {m} kg. What is its weight on Earth (g = 9.8 N/kg)?",
  "c.before":"before","c.after":"after the kick","c.flat":"height now {h} %","c.gap":"no touching","c.paper":"bits of paper","c.earth":"Earth pulls down","c.v1":"speed gained in 1 s:"
 },
 es:{
  "sw.cart":"Empujas un carrito de compras de {m} kg (kg, kilogramos: cuánta materia tiene) con una fuerza de {F} N (newtons: cuánta fuerza haces).","sw.football":"Un pie patea un balón en movimiento de {m} kg con una fuerza de {F} N (newtons: cuánta fuerza haces).","sw.clay":"Tus manos aprietan un trozo de arcilla de {m} kg con una fuerza de {F} N (newtons: cuánta fuerza haces).","sw.magnet":"Un imán atrae un carrito de juguete de {m} kg con una fuerza de {F} N (newtons: cuánta fuerza hace), sin tocarlo.","sw.comb":"Un globo frotado atrae un trocito de papel de {m} kg con una fuerza de {F} N (newtons: cuánta fuerza hace), sin tocarlo.","sw.apple":"La Tierra tira hacia abajo de una manzana de {m} kg con una fuerza de {F} N (newtons: cuánta fuerza hace), sin tocarla.","sw.ideaC":"Una <b>fuerza</b> es un empuje o un tirón. Puede cambiar la rapidez, la dirección o la forma. Esta es una fuerza de <b>contacto</b>: las dos cosas se tocan.","sw.ideaN":"Una <b>fuerza</b> es un empuje o un tirón. Puede cambiar la rapidez, la dirección o la forma. Esta es una fuerza <b>sin contacto</b>: actúa a distancia.","sw.acc":"Cambio de rapidez cada segundo = fuerza ÷ masa: {F} ÷ {m} = <b>{a} m/s²</b>. Así que va {a} m/s (metros por segundo) más rápido cada segundo mientras actúa la fuerza.","sw.clay2":"Pero la arcilla está sujeta sobre la mesa, así que el empuje sobre todo <b>cambia su forma</b>: se vuelve más plana y más ancha.","sw.football2":"La patada también <b>cambia la dirección del balón</b>. Una fuerza puede cambiar la rapidez, la dirección o las dos.","sw.apple2":"El peso de la manzana es masa × 9,8 = {m} × 9,8 = {W} N. Una cosa más pesada necesita una fuerza mayor para acelerar lo mismo.","sw.heavy":"Una cosa más pesada cambia menos: la misma fuerza sobre el doble de masa da la mitad de cambio de rapidez.","sw.try":"Pruébalo: haz más grande el control de la masa y mira cómo la \"rapidez ganada en 1 s\" del panel de la derecha se hace más pequeña.",
  "name":"Fuerzas: empujar, tirar y sus efectos",
  "fsub":"una fuerza es un empuje o un tirón · F = fuerza (N) · m = masa (kg) · a = cuánto cambia la rapidez cada segundo (m/s²)",
  "idea":"Una fuerza es un empuje o un tirón. Puede iniciar o detener un movimiento, cambiar la rapidez o la dirección, o cambiar la forma de un objeto. Las fuerzas de contacto necesitan tocar; las magnéticas, electrostáticas y gravitatorias actúan a distancia.",
  "p.F":"fuerza F","p.m":"masa m",
  "ex.cart":"🛒 Empujar un carrito de compras","ex.football":"⚽ Patear un balón en movimiento","ex.clay":"🏺 Apretar arcilla o masa","ex.magnet":"🧲 Un imán atrae un carrito","ex.comb":"🎈 Globo frotado levanta papel","ex.apple":"🍎 Manzana que cae del árbol",
  "o.cart":"carrito de compras","o.football":"balón","o.clay":"bola de arcilla","o.magnet":"carrito de juguete","o.comb":"trocito de papel","o.apple":"manzana",
  "v.kind":"tipo de fuerza","v.eff":"efecto observado","v.a":"cambio de rapidez por segundo a","v.v1":"rapidez ganada en 1 s","v.W":"peso de la manzana m × 9.8",
  "w.con":"fuerza de contacto","w.non":"fuerza sin contacto",
  "e.spd.cart":"cambia la rapidez","e.dir.football":"cambia la dirección","e.shp.clay":"cambia la forma","e.spd.magnet":"inicia el movimiento","e.spd.comb":"levanta el papel","e.spd.apple":"acelera la caída",
  "t1":"Una fuerza de {F} N sobre {m} kg da a = F ÷ m = {a} m/s²: cada segundo la rapidez cambia {v} m/s. La misma fuerza sobre una masa menor cambia más su movimiento.",
  "t2.cart":"El empuje pone el carrito en marcha y lo hace ir más rápido; un tirón desde delante lo frenaría. Empuja más fuerte y acelera más.",
  "t2.football":"La patada cambia la dirección del balón en movimiento. Una fuerza puede cambiar la rapidez, la dirección o ambas.",
  "t2.clay":"Al apretar cambia la forma de la arcilla: queda más plana y ancha. Apretar una esponja, estirar una goma o amasar también cambian la forma.",
  "t2.magnet":"El imán atrae el hierro del carrito sin tocarlo: la fuerza magnética es una fuerza sin contacto.",
  "t2.comb":"Un globo o un peine frotado en el pelo seco se carga y atrae trocitos de papel sin tocarlos: es una fuerza electrostática.",
  "t2.apple":"La Tierra atrae la manzana hacia abajo sin tocarla: la gravedad. Su peso es m × 9.8 = {W} N.",
  "t3c":"Las fuerzas de contacto solo actúan cuando los objetos se tocan: fuerza muscular (empujar, tirar, patear), rozamiento, el empuje de una superficie, el tirón de una cuerda.",
  "t3n":"Las fuerzas sin contacto actúan a distancia: fuerza magnética, fuerza electrostática y fuerza gravitatoria (gravedad).",
  "t4":"Las fuerzas tienen tamaño (en newtons, N) y dirección, por eso se dibujan como flechas. Fuerzas iguales y opuestas están equilibradas: el movimiento no cambia. Las fuerzas no equilibradas cambian el movimiento.",
  "t5.cart":"Pregunta: ¿por qué cuesta más arrancar y frenar un carrito lleno que uno vacío?",
  "t5.football":"Pregunta: en el críquet o el fútbol, ¿cómo cambia un jugador la dirección de la pelota? ¿Qué empuja el bate o el pie?",
  "t5.clay":"Pregunta: ¿cuáles mantienen su nueva forma al quitar la fuerza: arcilla, un resorte, una goma, una bola de masa?",
  "t5.magnet":"Pregunta: ¿el imán sigue atrayendo a través de una hoja de papel o una tabla delgada?",
  "t5.comb":"Pregunta: ¿por qué un peine deja de levantar papel después de un rato, o en un día húmedo?",
  "t5.apple":"Pregunta: la Tierra también atrae a la Luna. ¿Por qué no nos cae encima? (Se mueve de lado muy rápido.)",
  "q1":"En la pizarra: una fuerza de {F} N actúa sobre un {o} de {m} kg que parte del reposo. Halla su aceleración y su rapidez a los 2 s.",
  "q2":"¿Es una fuerza de contacto o sin contacto: {x}?","s2a":"Las de contacto necesitan tocar; las sin contacto actúan a distancia.","s2c":"Los objetos se tocan","s2n":"Nada se toca: actúa a distancia",
  "it1":"patear un balón","it2":"un imán que atrae un clavo","it3":"un peine cargado que atrae papel","it4":"tirar de un cubo con una cuerda","it5":"la Tierra que atrae una hoja que cae","it6":"los frenos que paran una bici",
  "q3":"En una competencia de tirar la cuerda, un equipo tira a la izquierda con {a} N y el otro a la derecha con {b} N. ¿Cuál es la fuerza neta?","s3a":"Fuerzas opuestas: resta la menor de la mayor","a3r":"{n} N hacia la derecha","a3l":"{n} N hacia la izquierda",
  "q4":"El mismo empuje de {F} N actúa sobre una caja de {m} kg y otra de {m2} kg. ¿Cuál acelera más y cuántas veces más?","a4":"la de {m} kg, {k} veces más",
  "q5":"Un objeto tiene una masa de {m} kg. ¿Cuál es su peso en la Tierra (g = 9.8 N/kg)?",
  "c.before":"antes","c.after":"tras la patada","c.flat":"altura ahora {h} %","c.gap":"sin tocar","c.paper":"trocitos de papel","c.earth":"la Tierra atrae","c.v1":"rapidez ganada en 1 s:"
 },
 hi:{
  "sw.cart":"आप {m} kg की ट्रॉली (kg, किलोग्राम: उसमें कितना पदार्थ है) को {F} N (न्यूटन: आप कितनी ज़ोर से धकेलते हैं) के बल से धकेलते हैं।","sw.football":"एक पैर {m} kg की चलती फ़ुटबॉल को {F} N (न्यूटन: कितनी ज़ोर से धकेला) के बल से किक मारता है।","sw.clay":"आपके हाथ {m} kg मिट्टी के गोले को {F} N (न्यूटन: आप कितनी ज़ोर से दबाते हैं) के बल से दबाते हैं।","sw.magnet":"एक चुंबक {m} kg की खिलौना गाड़ी को {F} N (न्यूटन: वह कितनी ज़ोर से खींचता है) के बल से खींचता है, बिना छुए।","sw.comb":"एक रगड़ा हुआ गुब्बारा {m} kg के कागज़ के छोटे टुकड़े को {F} N (न्यूटन: वह कितनी ज़ोर से खींचता है) के बल से खींचता है, बिना छुए।","sw.apple":"पृथ्वी {m} kg के सेब को {F} N (न्यूटन: वह कितनी ज़ोर से खींचती है) के बल से नीचे खींचती है, बिना छुए।","sw.ideaC":"<b>बल</b> एक धक्का या खिंचाव है। यह चाल, दिशा या आकार बदल सकता है। यह एक <b>संपर्क</b> बल है: दोनों चीज़ें एक-दूसरे को छूती हैं।","sw.ideaN":"<b>बल</b> एक धक्का या खिंचाव है। यह चाल, दिशा या आकार बदल सकता है। यह एक <b>असंपर्क</b> बल है: यह बीच की दूरी के पार काम करता है।","sw.acc":"हर सेकंड चाल में बदलाव = बल ÷ द्रव्यमान: {F} ÷ {m} = <b>{a} m/s²</b>। यानी जब तक बल लगता है, यह हर सेकंड {a} m/s (मीटर प्रति सेकंड) तेज़ होती जाती है।","sw.clay2":"पर मिट्टी मेज़ पर टिकी है, इसलिए धक्का ज़्यादातर उसका <b>आकार बदलता है</b>: वह चपटी और चौड़ी हो जाती है।","sw.football2":"किक गेंद की <b>दिशा भी बदलती है</b>। बल चाल, दिशा या दोनों बदल सकता है।","sw.apple2":"सेब का भार = द्रव्यमान × 9.8 = {m} × 9.8 = {W} N। भारी चीज़ को उतना ही तेज़ करने के लिए ज़्यादा बल चाहिए।","sw.heavy":"भारी चीज़ कम बदलती है: दोगुने द्रव्यमान पर वही बल लगाने से चाल में आधा बदलाव होता है।","sw.try":"करके देखिए: द्रव्यमान का स्लाइडर बड़ा कीजिए और दाईं ओर के पैनल में \"1 s में बढ़ी चाल\" को छोटा होते देखिए।",
  "name":"बल: धक्का, खिंचाव और उनके प्रभाव",
  "fsub":"बल एक धक्का या खिंचाव है · F = बल (N) · m = द्रव्यमान (kg) · a = हर सेकंड चाल में बदलाव (m/s²)",
  "idea":"बल एक धक्का या खिंचाव है। यह गति शुरू या बंद कर सकता है, चाल या दिशा बदल सकता है, या वस्तु का आकार बदल सकता है। संपर्क बलों के लिए छूना ज़रूरी है; चुंबकीय, स्थिर विद्युत और गुरुत्वीय बल दूर से काम करते हैं।",
  "p.F":"बल F","p.m":"द्रव्यमान m",
  "ex.cart":"🛒 ट्रॉली को धकेलना","ex.football":"⚽ चलती फ़ुटबॉल को किक मारना","ex.clay":"🏺 मिट्टी या आटा दबाना","ex.magnet":"🧲 चुंबक खिलौना गाड़ी खींचता है","ex.comb":"🎈 रगड़ा गुब्बारा कागज़ उठाता है","ex.apple":"🍎 पेड़ से गिरता सेब",
  "o.cart":"ट्रॉली","o.football":"फ़ुटबॉल","o.clay":"मिट्टी का गोला","o.magnet":"खिलौना गाड़ी","o.comb":"कागज़ का टुकड़ा","o.apple":"सेब",
  "v.kind":"बल का प्रकार","v.eff":"दिखा प्रभाव","v.a":"हर सेकंड चाल में बदलाव a","v.v1":"1 s में बढ़ी चाल","v.W":"सेब का भार m × 9.8",
  "w.con":"संपर्क बल","w.non":"असंपर्क बल",
  "e.spd.cart":"चाल बदलता है","e.dir.football":"दिशा बदलता है","e.shp.clay":"आकार बदलता है","e.spd.magnet":"गति शुरू करता है","e.spd.comb":"कागज़ उठाता है","e.spd.apple":"गिरना तेज़ करता है",
  "t1":"{m} kg पर {F} N बल से a = F ÷ m = {a} m/s² मिलता है: हर सेकंड चाल {v} m/s बदलती है। वही बल कम द्रव्यमान की गति अधिक बदलता है।",
  "t2.cart":"धक्का ट्रॉली को चलाता है और तेज़ करता है; आगे से खिंचाव उसे धीमा करेगा। ज़ोर से धकेलिए तो वह तेज़ी से चाल पकड़ती है।",
  "t2.football":"किक चलती गेंद की दिशा बदल देती है। बल चाल, दिशा या दोनों बदल सकता है।",
  "t2.clay":"दबाने से मिट्टी का आकार बदलता है: वह चपटी और चौड़ी हो जाती है। स्पंज दबाना, रबर बैंड खींचना और आटा गूँधना भी आकार बदलते हैं।",
  "t2.magnet":"चुंबक बिना छुए खिलौना गाड़ी के लोहे को खींचता है: चुंबकीय बल एक असंपर्क बल है।",
  "t2.comb":"सूखे बालों पर रगड़ा गुब्बारा या कंघी आवेशित हो जाता है और बिना छुए कागज़ के टुकड़े खींचता है: यह स्थिर विद्युत बल है।",
  "t2.apple":"पृथ्वी बिना छुए सेब को नीचे खींचती है: गुरुत्व बल। उसका भार m × 9.8 = {W} N है।",
  "t3c":"संपर्क बल तभी काम करते हैं जब वस्तुएँ छूती हैं: पेशीय बल (धक्का, खिंचाव, किक), घर्षण, सतह का धक्का, रस्सी का खिंचाव।",
  "t3n":"असंपर्क बल दूर से काम करते हैं: चुंबकीय बल, स्थिर विद्युत बल और गुरुत्वीय बल (गुरुत्व)।",
  "t4":"बल का परिमाण (न्यूटन, N में) और दिशा होती है, इसलिए हम उसे तीर से दिखाते हैं। बराबर और विपरीत बल संतुलित होते हैं: गति नहीं बदलती। असंतुलित बल गति बदलते हैं।",
  "t5.cart":"पूछिए: भरी ट्रॉली को चलाना और रोकना खाली ट्रॉली से कठिन क्यों है?",
  "t5.football":"पूछिए: क्रिकेट या फ़ुटबॉल में खिलाड़ी गेंद की दिशा कैसे बदलता है? बल्ला या पैर किस पर धक्का लगाता है?",
  "t5.clay":"पूछिए: बल हटाने पर इनमें से कौन नया आकार बनाए रखता है: मिट्टी, स्प्रिंग, रबर बैंड, आटे की लोई?",
  "t5.magnet":"पूछिए: क्या चुंबक कागज़ की शीट या पतले तख्ते के पार से भी खींचता है?",
  "t5.comb":"पूछिए: कंघी कुछ देर बाद, या नम बरसाती दिन में, कागज़ उठाना क्यों बंद कर देती है?",
  "t5.apple":"पूछिए: पृथ्वी चंद्रमा को भी खींचती है। तो वह हम पर क्यों नहीं गिरता? (वह बहुत तेज़ी से बगल की ओर चल रहा है।)",
  "q1":"बोर्ड पर: विराम से शुरू होने वाली {m} kg की {o} पर {F} N बल लगता है। उसका त्वरण और 2 s बाद की चाल निकालिए।",
  "q2":"यह संपर्क बल है या असंपर्क बल: {x}?","s2a":"संपर्क बल के लिए छूना ज़रूरी है; असंपर्क बल दूर से काम करते हैं।","s2c":"वस्तुएँ छू रही हैं","s2n":"कुछ नहीं छूता: बल दूर से काम करता है",
  "it1":"गेंद को किक मारना","it2":"चुंबक का लोहे की कील को खींचना","it3":"आवेशित कंघी का कागज़ खींचना","it4":"रस्सी से बाल्टी खींचना","it5":"पृथ्वी का गिरती पत्ती को खींचना","it6":"ब्रेक से साइकिल धीमी होना",
  "q3":"रस्साकशी में एक टीम {a} N से बाईं ओर और दूसरी {b} N से दाईं ओर खींचती है। परिणामी बल कितना है?","s3a":"विपरीत बल: बड़े में से छोटा घटाइए","a3r":"{n} N दाईं ओर","a3l":"{n} N बाईं ओर",
  "q4":"{F} N का एक जैसा धक्का {m} kg और {m2} kg के डिब्बों पर लगता है। किसकी चाल अधिक बढ़ेगी, और कितने गुना?","a4":"{m} kg वाले की, {k} गुना अधिक",
  "q5":"एक वस्तु का द्रव्यमान {m} kg है। पृथ्वी पर उसका भार कितना है (g = 9.8 N/kg)?",
  "c.before":"पहले","c.after":"किक के बाद","c.flat":"अब ऊँचाई {h} %","c.gap":"बिना छुए","c.paper":"कागज़ के टुकड़े","c.earth":"पृथ्वी नीचे खींचती","c.v1":"1 s में बढ़ी चाल:"
 },
 te:{
  "sw.cart":"మీరు {m} kg షాపింగ్ ట్రాలీని (kg, కిలోగ్రాములు: దానిలో ఎంత పదార్థం ఉంది) {F} N (న్యూటన్లు: మీరు ఎంత గట్టిగా నెడతారు) బలంతో నెడతారు.","sw.football":"ఒక కాలు కదులుతున్న {m} kg ఫుట్‌బాల్‌ను {F} N (న్యూటన్లు: ఎంత గట్టిగా నెట్టింది) బలంతో తంతుంది.","sw.clay":"మీ చేతులు {m} kg బంకమట్టి ముద్దను {F} N (న్యూటన్లు: మీరు ఎంత గట్టిగా నొక్కుతారు) బలంతో నొక్కుతాయి.","sw.magnet":"ఒక అయస్కాంతం {m} kg బొమ్మ కారును {F} N (న్యూటన్లు: అది ఎంత గట్టిగా లాగుతుంది) బలంతో, తాకకుండానే లాగుతుంది.","sw.comb":"రుద్దిన బుడగ {m} kg చిన్న కాగితం ముక్కను {F} N (న్యూటన్లు: అది ఎంత గట్టిగా లాగుతుంది) బలంతో, తాకకుండానే లాగుతుంది.","sw.apple":"భూమి {m} kg ఆపిల్‌ను {F} N (న్యూటన్లు: అది ఎంత గట్టిగా లాగుతుంది) బలంతో, తాకకుండానే కిందికి లాగుతుంది.","sw.ideaC":"<b>బలం</b> అంటే ఒక తోపుడు లేదా లాగుడు. అది వడిని, దిశను లేదా ఆకారాన్ని మార్చగలదు. ఇది <b>స్పర్శ</b> బలం: రెండు వస్తువులు ఒకదాన్నొకటి తాకుతాయి.","sw.ideaN":"<b>బలం</b> అంటే ఒక తోపుడు లేదా లాగుడు. అది వడిని, దిశను లేదా ఆకారాన్ని మార్చగలదు. ఇది <b>స్పర్శరహిత</b> బలం: మధ్యలో ఖాళీ ఉన్నా పనిచేస్తుంది.","sw.acc":"ప్రతి సెకను వడిలో మార్పు = బలం ÷ ద్రవ్యరాశి: {F} ÷ {m} = <b>{a} m/s²</b>. అంటే బలం పనిచేస్తున్నంత సేపు అది ప్రతి సెకనుకు {a} m/s (సెకనుకు మీటర్లు) వడి పెరుగుతుంది.","sw.clay2":"కానీ బంకమట్టి బల్ల మీద ఆగి ఉంది, కాబట్టి తోపుడు ఎక్కువగా దాని <b>ఆకారాన్ని మారుస్తుంది</b>: అది చదునుగా, వెడల్పుగా అవుతుంది.","sw.football2":"తన్నడం బంతి <b>దిశను కూడా మారుస్తుంది</b>. బలం వడిని, దిశను లేదా రెండింటినీ మార్చగలదు.","sw.apple2":"ఆపిల్ బరువు = ద్రవ్యరాశి × 9.8 = {m} × 9.8 = {W} N. బరువైన వస్తువును అంతే వేగంగా చేయడానికి ఎక్కువ బలం కావాలి.","sw.heavy":"బరువైన వస్తువు తక్కువగా మారుతుంది: రెట్టింపు ద్రవ్యరాశిపై అదే బలం వడిలో సగం మార్పు మాత్రమే ఇస్తుంది.","sw.try":"ప్రయత్నించండి: ద్రవ్యరాశి స్లైడర్‌ను పెంచి, కుడివైపు ప్యానెల్‌లో \"1 s లో పెరిగిన వడి\" తగ్గడం చూడండి.",
  "name":"బలాలు: నెట్టడం, లాగడం, వాటి ప్రభావాలు",
  "fsub":"బలం అంటే నెట్టడం లేదా లాగడం · F = బలం (N) · m = ద్రవ్యరాశి (kg) · a = ప్రతి సెకనుకు వడిలో మార్పు (m/s²)",
  "idea":"బలం అంటే నెట్టడం లేదా లాగడం. అది చలనాన్ని మొదలుపెట్టగలదు లేదా ఆపగలదు, వడిని లేదా దిశను మార్చగలదు, లేదా వస్తువు ఆకారాన్ని మార్చగలదు. స్పర్శ బలాలకు తాకడం అవసరం; అయస్కాంత, స్థిర విద్యుత్, గురుత్వ బలాలు దూరం నుండే పనిచేస్తాయి.",
  "p.F":"బలం F","p.m":"ద్రవ్యరాశి m",
  "ex.cart":"🛒 షాపింగ్ ట్రాలీని నెట్టడం","ex.football":"⚽ కదిలే ఫుట్‌బాల్‌ను తన్నడం","ex.clay":"🏺 బంకమట్టి లేదా పిండిని నొక్కడం","ex.magnet":"🧲 అయస్కాంతం బొమ్మ కారును లాగుతుంది","ex.comb":"🎈 రుద్దిన బుడగ కాగితం లేపుతుంది","ex.apple":"🍎 చెట్టు నుండి పడే ఆపిల్",
  "o.cart":"షాపింగ్ ట్రాలీ","o.football":"ఫుట్‌బాల్","o.clay":"బంకమట్టి ముద్ద","o.magnet":"బొమ్మ కారు","o.comb":"కాగితం ముక్క","o.apple":"ఆపిల్",
  "v.kind":"బల రకం","v.eff":"కనిపించిన ప్రభావం","v.a":"ప్రతి సెకను వడిలో మార్పు a","v.v1":"1 s లో పెరిగిన వడి","v.W":"ఆపిల్ బరువు m × 9.8",
  "w.con":"స్పర్శ బలం","w.non":"స్పర్శరహిత బలం",
  "e.spd.cart":"వడి మారుతుంది","e.dir.football":"దిశ మారుతుంది","e.shp.clay":"ఆకారం మారుతుంది","e.spd.magnet":"చలనం మొదలవుతుంది","e.spd.comb":"కాగితం లేస్తుంది","e.spd.apple":"పతనం వేగవంతం",
  "t1":"{m} kg పై {F} N బలం a = F ÷ m = {a} m/s² ఇస్తుంది: ప్రతి సెకను వడి {v} m/s మారుతుంది. అదే బలం తక్కువ ద్రవ్యరాశి చలనాన్ని ఎక్కువగా మారుస్తుంది.",
  "t2.cart":"నెట్టడం ట్రాలీని కదిలిస్తుంది, వేగంగా వెళ్ళేలా చేస్తుంది; ముందు నుండి లాగితే అది నెమ్మదిస్తుంది. గట్టిగా నెడితే త్వరగా వడి పెరుగుతుంది.",
  "t2.football":"తన్నడం కదిలే బంతి దిశను మారుస్తుంది. బలం వడిని, దిశను లేదా రెండింటినీ మార్చగలదు.",
  "t2.clay":"నొక్కితే బంకమట్టి ఆకారం మారుతుంది: అది చదునుగా, వెడల్పుగా అవుతుంది. స్పాంజిని నొక్కడం, రబ్బరు బ్యాండును సాగదీయడం, పిండి పిసకడం కూడా ఆకారాన్ని మారుస్తాయి.",
  "t2.magnet":"అయస్కాంతం తాకకుండానే బొమ్మ కారులోని ఇనుమును లాగుతుంది: అయస్కాంత బలం స్పర్శరహిత బలం.",
  "t2.comb":"పొడి జుట్టుపై రుద్దిన బుడగ లేదా దువ్వెన ఆవేశం పొంది, తాకకుండానే కాగితం ముక్కలను లాగుతుంది: ఇది స్థిర విద్యుత్ బలం.",
  "t2.apple":"భూమి తాకకుండానే ఆపిల్‌ను కిందికి లాగుతుంది: గురుత్వ బలం. దాని బరువు m × 9.8 = {W} N.",
  "t3c":"వస్తువులు తాకినప్పుడే స్పర్శ బలాలు పనిచేస్తాయి: కండర బలం (నెట్టడం, లాగడం, తన్నడం), ఘర్షణ, ఉపరితలం నెట్టడం, తాడు లాగడం.",
  "t3n":"స్పర్శరహిత బలాలు దూరం నుండే పనిచేస్తాయి: అయస్కాంత బలం, స్థిర విద్యుత్ బలం, గురుత్వాకర్షణ బలం.",
  "t4":"బలానికి పరిమాణం (న్యూటన్లలో, N) మరియు దిశ ఉంటాయి, అందుకే దాన్ని బాణంతో చూపిస్తాం. సమాన, వ్యతిరేక బలాలు సంతులితం: చలనం మారదు. అసంతులిత బలాలు చలనాన్ని మారుస్తాయి.",
  "t5.cart":"అడగండి: ఖాళీ ట్రాలీ కంటే నిండిన ట్రాలీని కదిలించడం, ఆపడం ఎందుకు కష్టం?",
  "t5.football":"అడగండి: క్రికెట్ లేదా ఫుట్‌బాల్‌లో ఆటగాడు బంతి దిశను ఎలా మారుస్తాడు? బ్యాటు లేదా కాలు దేనిని నెడుతుంది?",
  "t5.clay":"అడగండి: బలం తీసేశాక వీటిలో ఏవి కొత్త ఆకారాన్నే ఉంచుకుంటాయి: బంకమట్టి, స్ప్రింగ్, రబ్బరు బ్యాండు, పిండి ముద్ద?",
  "t5.magnet":"అడగండి: కాగితం లేదా పలుచని చెక్క అడ్డున్నా అయస్కాంతం లాగుతుందా?",
  "t5.comb":"అడగండి: కొంతసేపటి తర్వాత, లేదా తేమ ఉన్న వర్షపు రోజున దువ్వెన కాగితం ఎందుకు లేపదు?",
  "t5.apple":"అడగండి: భూమి చంద్రుడినీ లాగుతుంది. మరి అతను మనపై ఎందుకు పడడు? (అతను పక్కకు చాలా వేగంగా కదులుతున్నాడు.)",
  "q1":"బోర్డుపై: నిశ్చలంగా ఉన్న {m} kg {o} పై {F} N బలం పనిచేస్తుంది. దాని త్వరణం, 2 s తర్వాత వడి కనుక్కోండి.",
  "q2":"ఇది స్పర్శ బలమా, స్పర్శరహిత బలమా: {x}?","s2a":"స్పర్శ బలాలకు తాకడం అవసరం; స్పర్శరహిత బలాలు దూరం నుండి పనిచేస్తాయి.","s2c":"వస్తువులు తాకుతున్నాయి","s2n":"ఏదీ తాకదు: దూరం నుండి పనిచేస్తుంది",
  "it1":"బంతిని తన్నడం","it2":"అయస్కాంతం ఇనుప మేకును లాగడం","it3":"ఆవేశిత దువ్వెన కాగితాన్ని లాగడం","it4":"తాడుతో బకెట్ లాగడం","it5":"భూమి రాలే ఆకును లాగడం","it6":"బ్రేకులు సైకిల్‌ను నెమ్మదించడం",
  "q3":"తాడు లాగుడు ఆటలో ఒక జట్టు ఎడమకు {a} N తో, మరో జట్టు కుడికి {b} N తో లాగుతుంది. ఫలిత బలం ఎంత?","s3a":"వ్యతిరేక బలాలు: పెద్దదాని నుండి చిన్నది తీసివేయండి","a3r":"కుడి వైపు {n} N","a3l":"ఎడమ వైపు {n} N",
  "q4":"ఒకే {F} N నెట్టుడు {m} kg పెట్టె మీద, {m2} kg పెట్టె మీద పనిచేస్తుంది. ఏది ఎక్కువ వడి పుంజుకుంటుంది, ఎన్ని రెట్లు?","a4":"{m} kg పెట్టె, {k} రెట్లు ఎక్కువ",
  "q5":"ఒక వస్తువు ద్రవ్యరాశి {m} kg. భూమిపై దాని బరువు ఎంత (g = 9.8 N/kg)?",
  "c.before":"ముందు","c.after":"తన్నిన తర్వాత","c.flat":"ఇప్పుడు ఎత్తు {h} %","c.gap":"తాకకుండా","c.paper":"కాగితం ముక్కలు","c.earth":"భూమి కిందికి లాగుతుంది","c.v1":"1 s లో పెరిగిన వడి:"
 },
 ta:{
  "sw.cart":"நீங்கள் {m} kg தள்ளுவண்டியை (kg, கிலோகிராம்: அதில் எவ்வளவு பொருள் உள்ளது) {F} N (நியூட்டன்: எவ்வளவு வலுவாகத் தள்ளுகிறீர்கள்) விசையுடன் தள்ளுகிறீர்கள்.","sw.football":"ஒரு கால் நகரும் {m} kg கால்பந்தை {F} N (நியூட்டன்: எவ்வளவு வலுவாகத் தள்ளியது) விசையுடன் உதைக்கிறது.","sw.clay":"உங்கள் கைகள் {m} kg களிமண் உருண்டையை {F} N (நியூட்டன்: எவ்வளவு வலுவாக அழுத்துகிறீர்கள்) விசையுடன் அழுத்துகின்றன.","sw.magnet":"ஒரு காந்தம் {m} kg பொம்மைக் காரை {F} N (நியூட்டன்: அது எவ்வளவு வலுவாக இழுக்கிறது) விசையுடன், தொடாமலேயே இழுக்கிறது.","sw.comb":"தேய்த்த பலூன் {m} kg சிறிய காகிதத் துண்டை {F} N (நியூட்டன்: அது எவ்வளவு வலுவாக இழுக்கிறது) விசையுடன், தொடாமலேயே இழுக்கிறது.","sw.apple":"பூமி {m} kg ஆப்பிளை {F} N (நியூட்டன்: அது எவ்வளவு வலுவாக இழுக்கிறது) விசையுடன், தொடாமலேயே கீழே இழுக்கிறது.","sw.ideaC":"<b>விசை</b> என்பது ஒரு தள்ளுதல் அல்லது இழுத்தல். அது வேகத்தை, திசையை அல்லது வடிவத்தை மாற்றலாம். இது ஒரு <b>தொடு</b> விசை: இரண்டு பொருள்களும் ஒன்றையொன்று தொடுகின்றன.","sw.ideaN":"<b>விசை</b> என்பது ஒரு தள்ளுதல் அல்லது இழுத்தல். அது வேகத்தை, திசையை அல்லது வடிவத்தை மாற்றலாம். இது ஒரு <b>தொடா</b> விசை: இடைவெளி இருந்தாலும் செயல்படுகிறது.","sw.acc":"ஒவ்வொரு விநாடியும் வேக மாற்றம் = விசை ÷ நிறை: {F} ÷ {m} = <b>{a} m/s²</b>. அதாவது விசை செயல்படும் வரை அது ஒவ்வொரு விநாடியும் {a} m/s (விநாடிக்கு மீட்டர்) வேகம் கூடுகிறது.","sw.clay2":"ஆனால் களிமண் மேசையில் நிற்கிறது, எனவே தள்ளுதல் பெரும்பாலும் அதன் <b>வடிவத்தை மாற்றுகிறது</b>: அது தட்டையாகவும் அகலமாகவும் ஆகிறது.","sw.football2":"உதை பந்தின் <b>திசையையும் மாற்றுகிறது</b>. விசை வேகத்தை, திசையை அல்லது இரண்டையும் மாற்றலாம்.","sw.apple2":"ஆப்பிளின் எடை = நிறை × 9.8 = {m} × 9.8 = {W} N. கனமான பொருளை அதே அளவு வேகப்படுத்த அதிக விசை தேவை.","sw.heavy":"கனமான பொருள் குறைவாக மாறுகிறது: இரு மடங்கு நிறையின் மீது அதே விசை பாதி வேக மாற்றத்தையே தருகிறது.","sw.try":"முயன்று பாருங்கள்: நிறை நகர்த்தியைப் பெரிதாக்கி, வலப்புறப் பலகையில் \"1 s இல் கூடிய வேகம்\" குறைவதைப் பாருங்கள்.",
  "name":"விசைகள்: தள்ளுதல், இழுத்தல், அவற்றின் விளைவுகள்",
  "fsub":"விசை என்பது தள்ளுதல் அல்லது இழுத்தல் · F = விசை (N) · m = நிறை (kg) · a = ஒவ்வொரு விநாடியும் வேக மாற்றம் (m/s²)",
  "idea":"விசை என்பது தள்ளுதல் அல்லது இழுத்தல். அது இயக்கத்தைத் தொடங்கவோ நிறுத்தவோ, வேகத்தை அல்லது திசையை மாற்றவோ, பொருளின் வடிவத்தை மாற்றவோ செய்யும். தொடு விசைகளுக்குத் தொடுதல் தேவை; காந்த, நிலைமின், ஈர்ப்பு விசைகள் தொலைவிலிருந்தே செயல்படுகின்றன.",
  "p.F":"விசை F","p.m":"நிறை m",
  "ex.cart":"🛒 தள்ளுவண்டியைத் தள்ளுதல்","ex.football":"⚽ நகரும் கால்பந்தை உதைத்தல்","ex.clay":"🏺 களிமண் அல்லது மாவை அழுத்துதல்","ex.magnet":"🧲 காந்தம் பொம்மைக் காரை இழுக்கிறது","ex.comb":"🎈 தேய்த்த பலூன் காகிதத்தைத் தூக்குகிறது","ex.apple":"🍎 மரத்திலிருந்து விழும் ஆப்பிள்",
  "o.cart":"தள்ளுவண்டி","o.football":"கால்பந்து","o.clay":"களிமண் உருண்டை","o.magnet":"பொம்மைக் கார்","o.comb":"காகிதத் துண்டு","o.apple":"ஆப்பிள்",
  "v.kind":"விசையின் வகை","v.eff":"காணும் விளைவு","v.a":"ஒவ்வொரு விநாடியும் வேக மாற்றம் a","v.v1":"1 s இல் கூடிய வேகம்","v.W":"ஆப்பிளின் எடை m × 9.8",
  "w.con":"தொடு விசை","w.non":"தொடா விசை",
  "e.spd.cart":"வேகம் மாறுகிறது","e.dir.football":"திசை மாறுகிறது","e.shp.clay":"வடிவம் மாறுகிறது","e.spd.magnet":"இயக்கம் தொடங்குகிறது","e.spd.comb":"காகிதம் எழுகிறது","e.spd.apple":"விழுதல் வேகமாகிறது",
  "t1":"{m} kg மீது {F} N விசை a = F ÷ m = {a} m/s² தருகிறது: ஒவ்வொரு விநாடியும் வேகம் {v} m/s மாறுகிறது. அதே விசை குறைந்த நிறையின் இயக்கத்தை அதிகம் மாற்றும்.",
  "t2.cart":"தள்ளுதல் வண்டியை நகர்த்தி வேகமாக்குகிறது; முன்னிருந்து இழுத்தால் அது மெதுவாகும். பலமாகத் தள்ளினால் விரைவாக வேகம் கூடும்.",
  "t2.football":"உதை நகரும் பந்தின் திசையை மாற்றுகிறது. விசை வேகத்தையோ திசையையோ இரண்டையுமோ மாற்றும்.",
  "t2.clay":"அழுத்தினால் களிமண்ணின் வடிவம் மாறுகிறது: அது தட்டையாகவும் அகலமாகவும் ஆகிறது. கடற்பஞ்சை அழுத்துதல், ரப்பர் வளையத்தை இழுத்தல், மாவு பிசைதல் ஆகியவையும் வடிவத்தை மாற்றும்.",
  "t2.magnet":"காந்தம் தொடாமலே பொம்மைக் காரில் உள்ள இரும்பை இழுக்கிறது: காந்த விசை ஒரு தொடா விசை.",
  "t2.comb":"உலர்ந்த முடியில் தேய்த்த பலூன் அல்லது சீப்பு மின்னூட்டம் பெற்று, தொடாமலே காகிதத் துண்டுகளை இழுக்கிறது: இது நிலைமின் விசை.",
  "t2.apple":"புவி தொடாமலே ஆப்பிளைக் கீழே இழுக்கிறது: ஈர்ப்பு விசை. அதன் எடை m × 9.8 = {W} N.",
  "t3c":"பொருள்கள் தொடும்போது மட்டுமே தொடு விசைகள் செயல்படும்: தசை விசை (தள்ளுதல், இழுத்தல், உதைத்தல்), உராய்வு, பரப்பின் தள்ளுதல், கயிற்றின் இழுப்பு.",
  "t3n":"தொடா விசைகள் தொலைவிலிருந்தே செயல்படும்: காந்த விசை, நிலைமின் விசை, ஈர்ப்பு விசை.",
  "t4":"விசைக்கு அளவும் (நியூட்டனில், N) திசையும் உண்டு, எனவே அதை அம்புக்குறியால் வரைகிறோம். சமமான எதிர் விசைகள் சமநிலையானவை: இயக்கம் மாறாது. சமநிலையற்ற விசைகள் இயக்கத்தை மாற்றும்.",
  "t5.cart":"கேளுங்கள்: காலி வண்டியை விட நிறைந்த வண்டியைத் தொடங்குவதும் நிறுத்துவதும் ஏன் கடினம்?",
  "t5.football":"கேளுங்கள்: கிரிக்கெட் அல்லது கால்பந்தில் வீரர் பந்தின் திசையை எப்படி மாற்றுகிறார்? மட்டை அல்லது கால் எதைத் தள்ளுகிறது?",
  "t5.clay":"கேளுங்கள்: விசையை நீக்கிய பின் இவற்றில் எவை புதிய வடிவத்தையே வைத்திருக்கும்: களிமண், சுருள்வில், ரப்பர் வளையம், மாவு உருண்டை?",
  "t5.magnet":"கேளுங்கள்: காகிதத் தாள் அல்லது மெல்லிய மரப்பலகை வழியாகவும் காந்தம் இழுக்குமா?",
  "t5.comb":"கேளுங்கள்: சிறிது நேரம் கழித்து, அல்லது ஈரமான மழை நாளில், சீப்பு ஏன் காகிதத்தைத் தூக்குவதில்லை?",
  "t5.apple":"கேளுங்கள்: புவி நிலவையும் இழுக்கிறது. அது ஏன் நம் மீது விழுவதில்லை? (அது பக்கவாட்டில் மிக வேகமாக நகர்கிறது.)",
  "q1":"பலகையில்: ஓய்விலிருந்து தொடங்கும் {m} kg {o} மீது {F} N விசை செயல்படுகிறது. அதன் முடுக்கத்தையும் 2 s க்குப் பிந்தைய வேகத்தையும் காண்க.",
  "q2":"இது தொடு விசையா, தொடா விசையா: {x}?","s2a":"தொடு விசைகளுக்குத் தொடுதல் தேவை; தொடா விசைகள் தொலைவிலிருந்து செயல்படும்.","s2c":"பொருள்கள் தொடுகின்றன","s2n":"எதுவும் தொடுவதில்லை: தொலைவிலிருந்து செயல்படுகிறது",
  "it1":"பந்தை உதைத்தல்","it2":"காந்தம் இரும்பு ஆணியை ஈர்த்தல்","it3":"மின்னூட்டம் பெற்ற சீப்பு காகிதத்தை ஈர்த்தல்","it4":"கயிற்றால் வாளியை இழுத்தல்","it5":"விழும் இலையைப் புவி இழுத்தல்","it6":"தடை மிதிவண்டியை மெதுவாக்குதல்",
  "q3":"கயிறு இழுக்கும் போட்டியில் ஓர் அணி இடப்பக்கம் {a} N, மற்றோர் அணி வலப்பக்கம் {b} N விசையுடன் இழுக்கிறது. தொகுபயன் விசை என்ன?","s3a":"எதிர் விசைகள்: பெரியதிலிருந்து சிறியதைக் கழிக்கவும்","a3r":"வலப்பக்கம் {n} N","a3l":"இடப்பக்கம் {n} N",
  "q4":"ஒரே {F} N தள்ளுதல் {m} kg பெட்டி மீதும் {m2} kg பெட்டி மீதும் செயல்படுகிறது. எது அதிக வேகம் பெறும், எத்தனை மடங்கு?","a4":"{m} kg பெட்டி, {k} மடங்கு அதிகம்",
  "q5":"ஒரு பொருளின் நிறை {m} kg. புவியில் அதன் எடை என்ன (g = 9.8 N/kg)?",
  "c.before":"முன்பு","c.after":"உதைத்த பின்","c.flat":"இப்போது உயரம் {h} %","c.gap":"தொடாமல்","c.paper":"காகிதத் துண்டுகள்","c.earth":"புவி கீழே இழுக்கிறது","c.v1":"1 s இல் கூடிய வேகம்:"
 },
 kn:{
  "sw.cart":"ನೀವು {m} kg ಶಾಪಿಂಗ್ ಟ್ರಾಲಿಯನ್ನು (kg, ಕಿಲೋಗ್ರಾಂ: ಅದರಲ್ಲಿ ಎಷ್ಟು ದ್ರವ್ಯ ಇದೆ) {F} N (ನ್ಯೂಟನ್: ನೀವು ಎಷ್ಟು ಬಲವಾಗಿ ತಳ್ಳುತ್ತೀರಿ) ಬಲದಿಂದ ತಳ್ಳುತ್ತೀರಿ.","sw.football":"ಒಂದು ಕಾಲು ಚಲಿಸುವ {m} kg ಫುಟ್‌ಬಾಲ್ ಅನ್ನು {F} N (ನ್ಯೂಟನ್: ಎಷ್ಟು ಬಲವಾಗಿ ತಳ್ಳಿತು) ಬಲದಿಂದ ಒದೆಯುತ್ತದೆ.","sw.clay":"ನಿಮ್ಮ ಕೈಗಳು {m} kg ಜೇಡಿಮಣ್ಣಿನ ಉಂಡೆಯನ್ನು {F} N (ನ್ಯೂಟನ್: ನೀವು ಎಷ್ಟು ಬಲವಾಗಿ ಒತ್ತುತ್ತೀರಿ) ಬಲದಿಂದ ಒತ್ತುತ್ತವೆ.","sw.magnet":"ಒಂದು ಕಾಂತ {m} kg ಆಟಿಕೆ ಕಾರನ್ನು {F} N (ನ್ಯೂಟನ್: ಅದು ಎಷ್ಟು ಬಲವಾಗಿ ಎಳೆಯುತ್ತದೆ) ಬಲದಿಂದ, ಮುಟ್ಟದೆಯೇ ಎಳೆಯುತ್ತದೆ.","sw.comb":"ಉಜ್ಜಿದ ಬಲೂನು {m} kg ಸಣ್ಣ ಕಾಗದದ ತುಂಡನ್ನು {F} N (ನ್ಯೂಟನ್: ಅದು ಎಷ್ಟು ಬಲವಾಗಿ ಎಳೆಯುತ್ತದೆ) ಬಲದಿಂದ, ಮುಟ್ಟದೆಯೇ ಎಳೆಯುತ್ತದೆ.","sw.apple":"ಭೂಮಿ {m} kg ಸೇಬನ್ನು {F} N (ನ್ಯೂಟನ್: ಅದು ಎಷ್ಟು ಬಲವಾಗಿ ಎಳೆಯುತ್ತದೆ) ಬಲದಿಂದ, ಮುಟ್ಟದೆಯೇ ಕೆಳಕ್ಕೆ ಎಳೆಯುತ್ತದೆ.","sw.ideaC":"<b>ಬಲ</b> ಎಂದರೆ ತಳ್ಳುವಿಕೆ ಅಥವಾ ಎಳೆತ. ಅದು ಜವ, ದಿಕ್ಕು ಅಥವಾ ಆಕಾರವನ್ನು ಬದಲಿಸಬಹುದು. ಇದು <b>ಸಂಪರ್ಕ</b> ಬಲ: ಎರಡು ವಸ್ತುಗಳು ಒಂದನ್ನೊಂದು ಮುಟ್ಟುತ್ತವೆ.","sw.ideaN":"<b>ಬಲ</b> ಎಂದರೆ ತಳ್ಳುವಿಕೆ ಅಥವಾ ಎಳೆತ. ಅದು ಜವ, ದಿಕ್ಕು ಅಥವಾ ಆಕಾರವನ್ನು ಬದಲಿಸಬಹುದು. ಇದು <b>ಸಂಪರ್ಕರಹಿತ</b> ಬಲ: ನಡುವೆ ಅಂತರವಿದ್ದರೂ ಕೆಲಸ ಮಾಡುತ್ತದೆ.","sw.acc":"ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಜವದ ಬದಲಾವಣೆ = ಬಲ ÷ ದ್ರವ್ಯರಾಶಿ: {F} ÷ {m} = <b>{a} m/s²</b>. ಅಂದರೆ ಬಲ ಕೆಲಸ ಮಾಡುವವರೆಗೆ ಅದು ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ {a} m/s (ಸೆಕೆಂಡಿಗೆ ಮೀಟರ್) ಜವ ಹೆಚ್ಚುತ್ತದೆ.","sw.clay2":"ಆದರೆ ಜೇಡಿಮಣ್ಣು ಮೇಜಿನ ಮೇಲೆ ನಿಂತಿದೆ, ಆದ್ದರಿಂದ ತಳ್ಳುವಿಕೆ ಹೆಚ್ಚಾಗಿ ಅದರ <b>ಆಕಾರವನ್ನು ಬದಲಿಸುತ್ತದೆ</b>: ಅದು ಚಪ್ಪಟೆಯಾಗಿ ಅಗಲವಾಗುತ್ತದೆ.","sw.football2":"ಒದೆತ ಚೆಂಡಿನ <b>ದಿಕ್ಕನ್ನೂ ಬದಲಿಸುತ್ತದೆ</b>. ಬಲ ಜವ, ದಿಕ್ಕು ಅಥವಾ ಎರಡನ್ನೂ ಬದಲಿಸಬಹುದು.","sw.apple2":"ಸೇಬಿನ ತೂಕ = ದ್ರವ್ಯರಾಶಿ × 9.8 = {m} × 9.8 = {W} N. ಭಾರವಾದ ವಸ್ತುವನ್ನು ಅಷ್ಟೇ ವೇಗಗೊಳಿಸಲು ಹೆಚ್ಚು ಬಲ ಬೇಕು.","sw.heavy":"ಭಾರವಾದ ವಸ್ತು ಕಡಿಮೆ ಬದಲಾಗುತ್ತದೆ: ಎರಡರಷ್ಟು ದ್ರವ್ಯರಾಶಿಯ ಮೇಲೆ ಅದೇ ಬಲ ಜವದಲ್ಲಿ ಅರ್ಧ ಬದಲಾವಣೆ ಮಾತ್ರ ನೀಡುತ್ತದೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ದ್ರವ್ಯರಾಶಿ ಸ್ಲೈಡರ್ ಅನ್ನು ಹೆಚ್ಚಿಸಿ, ಬಲಗಡೆಯ ಫಲಕದಲ್ಲಿ \"1 s ನಲ್ಲಿ ಹೆಚ್ಚಿದ ಜವ\" ಕಡಿಮೆಯಾಗುವುದನ್ನು ನೋಡಿ.",
  "name":"ಬಲಗಳು: ತಳ್ಳುವಿಕೆ, ಎಳೆತ ಮತ್ತು ಅವುಗಳ ಪರಿಣಾಮಗಳು",
  "fsub":"ಬಲ ಎಂದರೆ ತಳ್ಳುವಿಕೆ ಅಥವಾ ಎಳೆತ · F = ಬಲ (N) · m = ರಾಶಿ (kg) · a = ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಜವದ ಬದಲಾವಣೆ (m/s²)",
  "idea":"ಬಲ ಎಂದರೆ ತಳ್ಳುವಿಕೆ ಅಥವಾ ಎಳೆತ. ಅದು ಚಲನೆಯನ್ನು ಆರಂಭಿಸಬಹುದು ಅಥವಾ ನಿಲ್ಲಿಸಬಹುದು, ಜವ ಅಥವಾ ದಿಕ್ಕನ್ನು ಬದಲಿಸಬಹುದು, ಅಥವಾ ವಸ್ತುವಿನ ಆಕಾರ ಬದಲಿಸಬಹುದು. ಸಂಪರ್ಕ ಬಲಗಳಿಗೆ ಮುಟ್ಟುವುದು ಬೇಕು; ಕಾಂತೀಯ, ಸ್ಥಾಯೀ ವಿದ್ಯುತ್ ಮತ್ತು ಗುರುತ್ವ ಬಲಗಳು ದೂರದಿಂದಲೇ ವರ್ತಿಸುತ್ತವೆ.",
  "p.F":"ಬಲ F","p.m":"ರಾಶಿ m",
  "ex.cart":"🛒 ಶಾಪಿಂಗ್ ಟ್ರಾಲಿ ತಳ್ಳುವುದು","ex.football":"⚽ ಚಲಿಸುವ ಫುಟ್‌ಬಾಲ್ ಒದೆಯುವುದು","ex.clay":"🏺 ಜೇಡಿಮಣ್ಣು ಅಥವಾ ಹಿಟ್ಟು ಒತ್ತುವುದು","ex.magnet":"🧲 ಕಾಂತ ಆಟಿಕೆ ಕಾರನ್ನು ಎಳೆಯುತ್ತದೆ","ex.comb":"🎈 ಉಜ್ಜಿದ ಬಲೂನು ಕಾಗದ ಎತ್ತುತ್ತದೆ","ex.apple":"🍎 ಮರದಿಂದ ಬೀಳುವ ಸೇಬು",
  "o.cart":"ಶಾಪಿಂಗ್ ಟ್ರಾಲಿ","o.football":"ಫುಟ್‌ಬಾಲ್","o.clay":"ಜೇಡಿಮಣ್ಣಿನ ಉಂಡೆ","o.magnet":"ಆಟಿಕೆ ಕಾರು","o.comb":"ಕಾಗದದ ತುಂಡು","o.apple":"ಸೇಬು",
  "v.kind":"ಬಲದ ಬಗೆ","v.eff":"ಕಂಡ ಪರಿಣಾಮ","v.a":"ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಜವದ ಬದಲಾವಣೆ a","v.v1":"1 s ನಲ್ಲಿ ಹೆಚ್ಚಿದ ಜವ","v.W":"ಸೇಬಿನ ತೂಕ m × 9.8",
  "w.con":"ಸಂಪರ್ಕ ಬಲ","w.non":"ಸಂಪರ್ಕರಹಿತ ಬಲ",
  "e.spd.cart":"ಜವ ಬದಲಾಗುತ್ತದೆ","e.dir.football":"ದಿಕ್ಕು ಬದಲಾಗುತ್ತದೆ","e.shp.clay":"ಆಕಾರ ಬದಲಾಗುತ್ತದೆ","e.spd.magnet":"ಚಲನೆ ಆರಂಭ","e.spd.comb":"ಕಾಗದ ಏಳುತ್ತದೆ","e.spd.apple":"ಬೀಳುವಿಕೆ ವೇಗ",
  "t1":"{m} kg ಮೇಲೆ {F} N ಬಲ a = F ÷ m = {a} m/s² ನೀಡುತ್ತದೆ: ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಜವ {v} m/s ಬದಲಾಗುತ್ತದೆ. ಅದೇ ಬಲ ಕಡಿಮೆ ರಾಶಿಯ ಚಲನೆಯನ್ನು ಹೆಚ್ಚು ಬದಲಿಸುತ್ತದೆ.",
  "t2.cart":"ತಳ್ಳುವಿಕೆ ಟ್ರಾಲಿಯನ್ನು ಚಲಿಸುವಂತೆ ಮಾಡಿ ವೇಗ ಹೆಚ್ಚಿಸುತ್ತದೆ; ಮುಂದಿನಿಂದ ಎಳೆದರೆ ಅದು ನಿಧಾನವಾಗುತ್ತದೆ. ಜೋರಾಗಿ ತಳ್ಳಿದರೆ ಬೇಗ ಜವ ಹೆಚ್ಚುತ್ತದೆ.",
  "t2.football":"ಒದೆತ ಚಲಿಸುವ ಚೆಂಡಿನ ದಿಕ್ಕನ್ನು ಬದಲಿಸುತ್ತದೆ. ಬಲ ಜವ, ದಿಕ್ಕು ಅಥವಾ ಎರಡನ್ನೂ ಬದಲಿಸಬಹುದು.",
  "t2.clay":"ಒತ್ತಿದಾಗ ಜೇಡಿಮಣ್ಣಿನ ಆಕಾರ ಬದಲಾಗುತ್ತದೆ: ಅದು ಚಪ್ಪಟೆಯಾಗಿ, ಅಗಲವಾಗುತ್ತದೆ. ಸ್ಪಂಜು ಒತ್ತುವುದು, ರಬ್ಬರ್ ಬ್ಯಾಂಡ್ ಎಳೆಯುವುದು, ಹಿಟ್ಟು ನಾದುವುದು ಕೂಡ ಆಕಾರ ಬದಲಿಸುತ್ತವೆ.",
  "t2.magnet":"ಕಾಂತ ಮುಟ್ಟದೆಯೇ ಆಟಿಕೆ ಕಾರಿನ ಕಬ್ಬಿಣವನ್ನು ಎಳೆಯುತ್ತದೆ: ಕಾಂತೀಯ ಬಲ ಸಂಪರ್ಕರಹಿತ ಬಲ.",
  "t2.comb":"ಒಣ ಕೂದಲಿಗೆ ಉಜ್ಜಿದ ಬಲೂನು ಅಥವಾ ಬಾಚಣಿಗೆ ಆವೇಶ ಪಡೆದು, ಮುಟ್ಟದೆಯೇ ಕಾಗದದ ತುಂಡುಗಳನ್ನು ಎಳೆಯುತ್ತದೆ: ಇದು ಸ್ಥಾಯೀ ವಿದ್ಯುತ್ ಬಲ.",
  "t2.apple":"ಭೂಮಿ ಮುಟ್ಟದೆಯೇ ಸೇಬನ್ನು ಕೆಳಗೆ ಎಳೆಯುತ್ತದೆ: ಗುರುತ್ವ ಬಲ. ಅದರ ತೂಕ m × 9.8 = {W} N.",
  "t3c":"ವಸ್ತುಗಳು ಮುಟ್ಟಿದಾಗ ಮಾತ್ರ ಸಂಪರ್ಕ ಬಲಗಳು ವರ್ತಿಸುತ್ತವೆ: ಸ್ನಾಯು ಬಲ (ತಳ್ಳು, ಎಳೆ, ಒದೆ), ಘರ್ಷಣೆ, ಮೇಲ್ಮೈಯ ತಳ್ಳುವಿಕೆ, ಹಗ್ಗದ ಎಳೆತ.",
  "t3n":"ಸಂಪರ್ಕರಹಿತ ಬಲಗಳು ದೂರದಿಂದಲೇ ವರ್ತಿಸುತ್ತವೆ: ಕಾಂತೀಯ ಬಲ, ಸ್ಥಾಯೀ ವಿದ್ಯುತ್ ಬಲ ಮತ್ತು ಗುರುತ್ವಾಕರ್ಷಣ ಬಲ.",
  "t4":"ಬಲಕ್ಕೆ ಪರಿಮಾಣ (ನ್ಯೂಟನ್‌ಗಳಲ್ಲಿ, N) ಮತ್ತು ದಿಕ್ಕು ಇವೆ, ಅದಕ್ಕೇ ಬಾಣದಿಂದ ತೋರಿಸುತ್ತೇವೆ. ಸಮಾನ ಮತ್ತು ವಿರುದ್ಧ ಬಲಗಳು ಸಂತುಲಿತ: ಚಲನೆ ಬದಲಾಗದು. ಅಸಂತುಲಿತ ಬಲಗಳು ಚಲನೆಯನ್ನು ಬದಲಿಸುತ್ತವೆ.",
  "t5.cart":"ಕೇಳಿ: ಖಾಲಿ ಟ್ರಾಲಿಗಿಂತ ತುಂಬಿದ ಟ್ರಾಲಿಯನ್ನು ಚಲಿಸಲು ಮತ್ತು ನಿಲ್ಲಿಸಲು ಏಕೆ ಕಷ್ಟ?",
  "t5.football":"ಕೇಳಿ: ಕ್ರಿಕೆಟ್ ಅಥವಾ ಫುಟ್‌ಬಾಲ್‌ನಲ್ಲಿ ಆಟಗಾರ ಚೆಂಡಿನ ದಿಕ್ಕನ್ನು ಹೇಗೆ ಬದಲಿಸುತ್ತಾನೆ? ಬ್ಯಾಟ್ ಅಥವಾ ಕಾಲು ಯಾವುದನ್ನು ತಳ್ಳುತ್ತದೆ?",
  "t5.clay":"ಕೇಳಿ: ಬಲ ತೆಗೆದ ನಂತರ ಇವುಗಳಲ್ಲಿ ಯಾವುವು ಹೊಸ ಆಕಾರವನ್ನೇ ಉಳಿಸಿಕೊಳ್ಳುತ್ತವೆ: ಜೇಡಿಮಣ್ಣು, ಸ್ಪ್ರಿಂಗ್, ರಬ್ಬರ್ ಬ್ಯಾಂಡ್, ಹಿಟ್ಟಿನ ಉಂಡೆ?",
  "t5.magnet":"ಕೇಳಿ: ಕಾಗದದ ಹಾಳೆ ಅಥವಾ ತೆಳು ಮರದ ಹಲಗೆಯ ಮೂಲಕವೂ ಕಾಂತ ಎಳೆಯುತ್ತದೆಯೇ?",
  "t5.comb":"ಕೇಳಿ: ಸ್ವಲ್ಪ ಹೊತ್ತಿನ ನಂತರ, ಅಥವಾ ತೇವದ ಮಳೆಯ ದಿನ, ಬಾಚಣಿಗೆ ಕಾಗದ ಎತ್ತುವುದನ್ನು ಏಕೆ ನಿಲ್ಲಿಸುತ್ತದೆ?",
  "t5.apple":"ಕೇಳಿ: ಭೂಮಿ ಚಂದ್ರನನ್ನೂ ಎಳೆಯುತ್ತದೆ. ಹಾಗಾದರೆ ಅವನು ನಮ್ಮ ಮೇಲೆ ಏಕೆ ಬೀಳುವುದಿಲ್ಲ? (ಅವನು ಪಕ್ಕಕ್ಕೆ ಬಹಳ ವೇಗವಾಗಿ ಚಲಿಸುತ್ತಿದ್ದಾನೆ.)",
  "q1":"ಫಲಕದಲ್ಲಿ: ವಿರಾಮದಿಂದ ಆರಂಭವಾಗುವ {m} kg {o} ಮೇಲೆ {F} N ಬಲ ವರ್ತಿಸುತ್ತದೆ. ಅದರ ವೇಗೋತ್ಕರ್ಷ ಮತ್ತು 2 s ನಂತರದ ಜವ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"ಇದು ಸಂಪರ್ಕ ಬಲವೇ, ಸಂಪರ್ಕರಹಿತ ಬಲವೇ: {x}?","s2a":"ಸಂಪರ್ಕ ಬಲಗಳಿಗೆ ಮುಟ್ಟುವುದು ಬೇಕು; ಸಂಪರ್ಕರಹಿತ ಬಲಗಳು ದೂರದಿಂದ ವರ್ತಿಸುತ್ತವೆ.","s2c":"ವಸ್ತುಗಳು ಮುಟ್ಟುತ್ತಿವೆ","s2n":"ಯಾವುದೂ ಮುಟ್ಟುವುದಿಲ್ಲ: ದೂರದಿಂದ ವರ್ತಿಸುತ್ತದೆ",
  "it1":"ಚೆಂಡನ್ನು ಒದೆಯುವುದು","it2":"ಕಾಂತ ಕಬ್ಬಿಣದ ಮೊಳೆಯನ್ನು ಆಕರ್ಷಿಸುವುದು","it3":"ಆವೇಶಿತ ಬಾಚಣಿಗೆ ಕಾಗದವನ್ನು ಆಕರ್ಷಿಸುವುದು","it4":"ಹಗ್ಗದಿಂದ ಬಕೆಟ್ ಎಳೆಯುವುದು","it5":"ಬೀಳುವ ಎಲೆಯನ್ನು ಭೂಮಿ ಎಳೆಯುವುದು","it6":"ಬ್ರೇಕ್ ಸೈಕಲನ್ನು ನಿಧಾನಗೊಳಿಸುವುದು",
  "q3":"ಹಗ್ಗ ಜಗ್ಗಾಟದಲ್ಲಿ ಒಂದು ತಂಡ ಎಡಕ್ಕೆ {a} N, ಇನ್ನೊಂದು ಬಲಕ್ಕೆ {b} N ನಿಂದ ಎಳೆಯುತ್ತದೆ. ಫಲಿತ ಬಲ ಎಷ್ಟು?","s3a":"ವಿರುದ್ಧ ಬಲಗಳು: ದೊಡ್ಡದರಿಂದ ಚಿಕ್ಕದನ್ನು ಕಳೆಯಿರಿ","a3r":"ಬಲಕ್ಕೆ {n} N","a3l":"ಎಡಕ್ಕೆ {n} N",
  "q4":"ಒಂದೇ {F} N ತಳ್ಳುವಿಕೆ {m} kg ಪೆಟ್ಟಿಗೆ ಮತ್ತು {m2} kg ಪೆಟ್ಟಿಗೆಯ ಮೇಲೆ ವರ್ತಿಸುತ್ತದೆ. ಯಾವುದು ಹೆಚ್ಚು ಜವ ಪಡೆಯುತ್ತದೆ, ಎಷ್ಟು ಪಟ್ಟು?","a4":"{m} kg ಪೆಟ್ಟಿಗೆ, {k} ಪಟ್ಟು ಹೆಚ್ಚು",
  "q5":"ಒಂದು ವಸ್ತುವಿನ ರಾಶಿ {m} kg. ಭೂಮಿಯ ಮೇಲೆ ಅದರ ತೂಕ ಎಷ್ಟು (g = 9.8 N/kg)?",
  "c.before":"ಮೊದಲು","c.after":"ಒದೆದ ನಂತರ","c.flat":"ಈಗ ಎತ್ತರ {h} %","c.gap":"ಮುಟ್ಟದೆ","c.paper":"ಕಾಗದದ ತುಂಡುಗಳು","c.earth":"ಭೂಮಿ ಕೆಳಗೆ ಎಳೆಯುತ್ತದೆ","c.v1":"1 s ನಲ್ಲಿ ಹೆಚ್ಚಿದ ಜವ:"
 }
},
kw:{
  en:{law:["pushes and pulls","pushes or pulls","push & pull","pushing and pulling","push or pull","push and pull","non-contact","effect of force","effects of force","balanced forces","unbalanced forces","muscular force","magnetic force","gravitational force"],
    ex:{cart:["shopping cart","trolley","cart"],football:["football","kick","soccer"],clay:["clay","dough","squeez","press"],magnet:["magnet","toy car"],comb:["balloon","comb","bits of paper","electrostatic"],apple:["apple","falls from the tree","gravity"]},
    param:{F:["force"],m:["mass"]},
    fb:["pushes and pulls","pushes or pulls","push & pull","pushing and pulling","push or pull","push and pull","non-contact","effect of force","effects of force","changes its shape","changes its direction","muscular force"]},
  es:{law:["empujes y tirones","empujar y tirar","empujar y jalar","empujones y jalones","empujar y halar","empujar o tirar","empuje o tirón","sin contacto","efecto de una fuerza","efectos de la fuerza","fuerzas equilibradas","fuerza muscular","fuerza magnética"],
    ex:{cart:["carrito de compras","carrito"],football:["patear","balón","fútbol"],clay:["arcilla","plastilina","apretar"],magnet:["imán","carrito de juguete"],comb:["globo","peine","trocitos de papel"],apple:["manzana","gravedad"]},
    param:{F:["fuerza"],m:["masa"]},
    fb:["empujes y tirones","empujar y tirar","empujar y jalar","empujones y jalones","empujar y halar","empujar o tirar","sin contacto","efecto de una fuerza","efectos de la fuerza"]},
  hi:{law:["धक्का और खिंचाव","धक्का और खींच","धकेलना और खींचना","धक्का या खिंचाव","असंपर्क बल","बल का प्रभाव","बल के प्रभाव","संतुलित बल","असंतुलित बल","पेशीय बल","स्थिर विद्युत बल","चुंबकीय बल","गुरुत्व बल"],
    ex:{cart:["ट्रॉली","धकेल"],football:["फ़ुटबॉल","फुटबॉल","किक"],clay:["मिट्टी","आटा","दबा"],magnet:["चुंबक","खिलौना गाड़ी"],comb:["गुब्बार","कंघी","कागज़ के टुकड़े"],apple:["सेब","गुरुत्व"]},
    param:{F:["बल"],m:["द्रव्यमान"]},
    fb:["धक्का और खिंचाव","धक्का और खींच","धकेलना और खींचना","धक्का या खिंचाव","असंपर्क बल","बल का प्रभाव","स्थिर विद्युत बल"]},
  te:{law:["నెట్టడం మరియు లాగడం","తోపుడు మరియు లాగుడు","నెట్టడం, లాగడం","తోయడం మరియు లాగడం","నెట్టడం లేదా లాగడం","స్పర్శరహిత బలం","బల ప్రభావం","బలం ప్రభావాలు","సంతులిత బలాలు","అసంతులిత బలాలు","కండర బలం","స్థిర విద్యుత్ బలం","అయస్కాంత బలం","గురుత్వ బలం"],
    ex:{cart:["ట్రాలీ","నెట్ట"],football:["ఫుట్‌బాల్","ఫుట్ బాల్","తన్న"],clay:["బంకమట్టి","పిండి","నొక్క"],magnet:["అయస్కాంత","బొమ్మ కారు"],comb:["బుడగ","దువ్వెన","కాగితం ముక్కలు"],apple:["ఆపిల్","గురుత్వ"]},
    param:{F:["బలం"],m:["ద్రవ్యరాశి"]},
    fb:["నెట్టడం మరియు లాగడం","తోపుడు మరియు లాగుడు","నెట్టడం, లాగడం","తోయడం మరియు లాగడం","స్పర్శరహిత బలం","బల ప్రభావం","స్థిర విద్యుత్ బలం"]},
  ta:{law:["தள்ளுதல் மற்றும் இழுத்தல்","தள்ளுதலும் இழுத்தலும்","தள்ளுதல் அல்லது இழுத்தல்","தொடா விசை","விசையின் விளைவு","விசையின் விளைவுகள்","சமநிலை விசைகள்","சமநிலையற்ற விசைகள்","தசை விசை","நிலைமின் விசை","காந்த விசை"],
    ex:{cart:["தள்ளுவண்டி","தள்ளு"],football:["கால்பந்","உதை"],clay:["களிமண்","மாவு","அழுத்து"],magnet:["காந்தம்","பொம்மைக் கார்"],comb:["பலூன்","சீப்பு","காகிதத் துண்டு"],apple:["ஆப்பிள்","ஈர்ப்பு"]},
    param:{F:["விசை"],m:["நிறை"]},
    fb:["தள்ளுதல் மற்றும் இழுத்தல்","தள்ளுதலும் இழுத்தலும்","தொடா விசை","விசையின் விளைவு","நிலைமின் விசை"]},
  kn:{law:["ತಳ್ಳುವಿಕೆ ಮತ್ತು ಎಳೆಯುವಿಕೆ","ತಳ್ಳುವುದು ಮತ್ತು ಎಳೆಯುವುದು","ತಳ್ಳುವಿಕೆ ಮತ್ತು ಎಳೆತ","ತಳ್ಳುವಿಕೆ ಅಥವಾ ಎಳೆತ","ಸಂಪರ್ಕರಹಿತ ಬಲ","ಬಲದ ಪರಿಣಾಮ","ಬಲದ ಪರಿಣಾಮಗಳು","ಸಂತುಲಿತ ಬಲ","ಅಸಂತುಲಿತ ಬಲ","ಸ್ನಾಯು ಬಲ","ಸ್ಥಾಯೀ ವಿದ್ಯುತ್ ಬಲ","ಕಾಂತೀಯ ಬಲ","ಗುರುತ್ವ ಬಲ"],
    ex:{cart:["ಟ್ರಾಲಿ","ತಳ್ಳು"],football:["ಫುಟ್‌ಬಾಲ್","ಫುಟ್ ಬಾಲ್","ಒದೆ"],clay:["ಜೇಡಿಮಣ್ಣ","ಹಿಟ್ಟು","ಒತ್ತು"],magnet:["ಕಾಂತ","ಆಟಿಕೆ ಕಾರು"],comb:["ಬಲೂನ","ಬಾಚಣಿಗೆ","ಕಾಗದದ ತುಂಡು"],apple:["ಸೇಬು","ಗುರುತ್ವ"]},
    param:{F:["ಬಲ"],m:["ರಾಶಿ"]},
    fb:["ತಳ್ಳುವಿಕೆ ಮತ್ತು ಎಳೆಯುವಿಕೆ","ತಳ್ಳುವುದು ಮತ್ತು ಎಳೆಯುವುದು","ತಳ್ಳುವಿಕೆ ಮತ್ತು ಎಳೆತ","ಸಂಪರ್ಕರಹಿತ ಬಲ","ಬಲದ ಪರಿಣಾಮ","ಸ್ಥಾಯೀ ವಿದ್ಯುತ್ ಬಲ"]}
}
});
})(window.TB);
