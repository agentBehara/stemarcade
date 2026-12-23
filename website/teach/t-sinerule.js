// Sine & Cosine Rules — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='sinerule', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const GAT=function(p,r,ex){ return [tx('g1')]; }, GAP=function(p,r,ex){ const [b,A,a]=pick([[10,30,8],[12,30,10],[20,45,16],[15,60,14]]), h=b*Math.sin(A*Math.PI/180), sB=h/a;
  return [{q:tx('qp',{b,A,a}),steps:[`h = b sin A = ${b} × sin ${A}° = ${fmt(h,3)}`,`h = a sin B → sin B = ${fmt(h,3)} ÷ ${a} = ${fmt(sB,3)}`,tx('sp1')],ans:`h = ${fmt(h,3)} · B = ${fmt(Math.asin(Math.min(1,sB))*180/Math.PI,1)}°`}]; };
// q3 sets: three sides and the angle opposite the middle one (cosine rule gives a clean angle)
const COS3=[[5,7,8,60],[3,7,5,120],[7,13,8,120],[8,13,15,60],[3,7,8,60]];
TB.topic({
id:ID, subj:'math', ord:82, short:"a ÷ sin A = b ÷ sin B",
hint:["angle","length"],
route:[{re:'sine rule|cosine rule|law of sines|law of cosines|sine law|cosine law|ley de(l)? (los )?(senos?|cosenos?)|teorema del (seno|coseno)|regla del (seno|coseno)',kw:'srw',s:14}],   // rule names (any language) beat Heron's and Triangles' words
formula:'a² = b² + c² − 2bc cos A',
params:{ b:{l:'p.b',u:'m',min:1,max:5000,step:1,kind:'length'}, c:{l:'p.c',u:'m',min:1,max:5000,step:1,kind:'length'}, A:{l:'p.A',u:'°',min:5,max:170,step:1,kind:'angle'} },
examples:[
  {id:'lake',set:{b:150,c:120,A:70}},
  {id:'ships',set:{b:4000,c:3000,A:50}},
  {id:'plot',set:{b:55,c:40,A:75}},
  {id:'cricket',set:{b:40,c:50,A:80}}
],
calc(p){ const A=p.A*RAD, a=Math.sqrt(Math.max(0,p.b*p.b+p.c*p.c-2*p.b*p.c*Math.cos(A)));
  const B=Math.acos(clamp((a*a+p.c*p.c-p.b*p.b)/(2*a*p.c||1),-1,1))/RAD, C=180-p.A-B, k=a/Math.sin(A);
  return {a,B,C,k,area:0.5*p.b*p.c*Math.sin(A),cosA:Math.cos(A),sinA:Math.sin(A),sinB:Math.sin(B*RAD)}; },
vals(p,r,ex){ return [[exT(this,ex,'lb')+' b',fmt(p.b)+' m'],[exT(this,ex,'lc')+' c',fmt(p.c)+' m'],[tx('v.A')+' A',fmt(p.A)+'°'],
  [exT(this,ex,'la')+' a',fmt(r.a)+' m'],[tx('v.B')+' B',fmt(r.B,1)+'°'],[tx('v.C')+' C',fmt(r.C,1)+'°'],['a ÷ sin A',fmt(r.k)+' m'],[tx('v.area'),fmt(r.area)+' m²']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], b=fmt(p.b), c=fmt(p.c), A=fmt(p.A), a=fmt(r.a), id=ex.id, q=v=>Math.abs(v*10-Math.round(v*10))<1e-9?'=':'≈', S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  out.push(S(['lake','ships','plot','cricket'].includes(id)?'ex_'+id:'ex_other',{b,c,A}));
  out.push(S('idea'));
  const cs=fmt(r.cosA,3), a2=r.a*r.a, sum=+A+ +fmt(r.B,1).replace(/,/g,'')+ +fmt(r.C,1).replace(/,/g,'');
  out.push(S(r.cosA<0?'sqNeg':'sq',{b2:fmt(p.b*p.b),c2:fmt(p.c*p.c),bc:fmt(2*p.b*p.c),cs:cs.replace('-','(−')+(r.cosA<0?')':''),a2:fmt(a2)})+' '+S(q(r.a)==='='?'root':'rootAbout',{a}));
  out.push(S('sine',{B:fmt(r.B,1),C:fmt(r.C,1),A,eq:Math.abs(sum-180)<1e-9?'=':'≈'}));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return this.talkB(p,r,ex).concat(GAT.call(this,p,r,ex)); },
talkB(p,r,ex){ const v={a:fmt(r.a),b:fmt(p.b),c:fmt(p.c),A:fmt(p.A),B:fmt(r.B,1),C:fmt(r.C,1),k:fmt(r.k),la:exT(this,ex,'la')};
  return [tx('t1',v),tx('t2',v),tx('t3.'+ex.id,v),tx('t4',{s:fmt(p.b+p.c),a:fmt(r.a)})]; },
draw(c,W,H,p,r,t,ex){
  const ph=t>=999?1:(t%8)/8, k=clamp((ph-0.1)/0.45,0,1), id=ex.id, Ar=p.A*RAD;
  // triangle in metres: A at the origin, B along the base, C at angle A; fitted into the free area
  const pts=[[0,0],[p.c,0],[p.b*Math.cos(Ar),p.b*Math.sin(Ar)]];
  const xs=pts.map(q=>q[0]), minx=Math.min(...xs), maxx=Math.max(...xs), maxy=Math.max(1e-9,pts[2][1]);
  const sc=Math.min(470/(maxx-minx||1),260/maxy), ox=50+(470-(maxx-minx)*sc)/2-minx*sc, oy=430;
  const P=pts.map(q=>[ox+q[0]*sc,oy-q[1]*sc]), [PA,PB,PC]=P;
  // scene
  if(id==='ships'){ sky(c,W,H,'#0d47a1','#1565c0'); c.strokeStyle='rgba(255,255,255,0.25)'; c.lineWidth=2;
    for(let i=0;i<7;i++){ const y=80+i*65; c.beginPath(); for(let x=0;x<=W;x+=20) c.lineTo(x,y+5*Math.sin(x/40+t*2+i)); c.stroke(); } }
  else if(id==='lake'){ sky(c,W,H); c.fillStyle='#7cb342'; c.fillRect(0,120,W,H-120); }
  else if(id==='plot'){ sky(c,W,H,THEME.sky,THEME.sky); c.fillStyle='#a1887f'; c.fillRect(0,0,W,H); }
  else { sky(c,W,H,'#2e7d32','#388e3c'); c.strokeStyle='rgba(255,255,255,0.5)'; c.lineWidth=3; c.beginPath(); c.ellipse(330,270,320,250,0,0,7); c.stroke(); }
  c.save();
  if(id==='lake'){ const mx=(PB[0]+PC[0])/2, my=(PB[1]+PC[1])/2, L=Math.hypot(PB[0]-PC[0],PB[1]-PC[1]);
    c.fillStyle='#4fc3f7'; c.beginPath(); c.ellipse(mx,my,Math.max(20,L/2+10),Math.max(16,Math.min(70,L/4)),Math.atan2(PC[1]-PB[1],PC[0]-PB[0]),0,7); c.fill();
    c.strokeStyle='rgba(255,255,255,0.6)'; c.lineWidth=2; for(let i=0;i<3;i++){ const f=((t*0.3+i/3)%1)*30; c.beginPath(); c.arc(mx,my,f+4,0,7); c.stroke(); } }
  if(id==='plot'){ c.fillStyle='#8bc34a'; c.beginPath(); c.moveTo(...PA); c.lineTo(...PB); c.lineTo(...PC); c.closePath(); c.fill();
    c.fillStyle='#5d4037'; for(let i=0;i<=8;i++){ const f=i/8; c.fillRect(PB[0]+(PC[0]-PB[0])*f-3,PB[1]+(PC[1]-PB[1])*f-10,6,14); } }
  if(id==='cricket'){ c.fillStyle='#d7ccc8'; c.save(); c.translate(PA[0],PA[1]); c.rotate(-0.3); c.fillRect(-10,-30,20,60); c.restore(); }
  // side a is surveyed (drawn) as the animation runs
  c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(...PB); c.lineTo(...PA); c.lineTo(...PC); c.stroke();
  c.strokeStyle=THEME.gold; c.lineWidth=4; c.setLineDash([12,8]); c.beginPath(); c.moveTo(...PB); c.lineTo(PB[0]+(PC[0]-PB[0])*k,PB[1]+(PC[1]-PB[1])*k); c.stroke(); c.setLineDash([]);
  // angle arc at A
  c.strokeStyle=THEME.vel; c.lineWidth=3; c.beginPath(); c.arc(PA[0],PA[1],38,-Ar,0); c.stroke();
  // corner objects
  if(id==='ships'){ c.fillStyle='#ffd54f'; c.fillRect(PA[0]-26,PA[1]-6,52,20);
    [PB,PC].forEach((q,i)=>{ const bob=Math.sin(t*2+i)*3; c.fillStyle=i?'#e53935':'#fafafa'; c.beginPath(); c.moveTo(q[0]-18,q[1]+bob); c.lineTo(q[0]+18,q[1]+bob); c.lineTo(q[0]+12,q[1]+10+bob); c.lineTo(q[0]-12,q[1]+10+bob); c.closePath(); c.fill(); c.fillRect(q[0]-2,q[1]-16+bob,4,16); }); }
  else if(id==='cricket'){ [PB,PC].forEach(q=>person(c,q[0],q[1]+10,0.45,'#fafafa')); person(c,PA[0]+8,PA[1]+14,0.45,'#ffd54f');
    const f=(t*0.35)%1, bx=PB[0]+(PC[0]-PB[0])*f, by=PB[1]+(PC[1]-PB[1])*f-30*Math.sin(Math.PI*f); c.fillStyle='#c62828'; c.beginPath(); c.arc(bx,by,6,0,7); c.fill(); }
  else if(id==='lake'){ person(c,PA[0],PA[1]+10,0.5,'#ffd166'); c.fillStyle='#795548'; [PB,PC].forEach(q=>{ c.fillRect(q[0]-3,q[1]-20,6,22); c.fillStyle='#e53935'; c.fillRect(q[0]+3,q[1]-20,12,8); c.fillStyle='#795548'; }); }
  else { c.fillStyle='#fdd835'; P.forEach(q=>{ c.beginPath(); c.arc(q[0],q[1],6,0,7); c.fill(); }); }
  // labels
  c.fillStyle=THEME.ink; P.forEach(q=>{ c.beginPath(); c.arc(q[0],q[1],5,0,7); c.fill(); });
  label(c,'A',PA[0]-22,PA[1]+18,THEME.vel,16); label(c,'B',PB[0]+20,PB[1]+18,THEME.ink,16); label(c,'C',PC[0],PC[1]-24,THEME.ink,16);
  label(c,'A = '+fmt(p.A)+'°',PA[0]+70,PA[1]-16,THEME.vel,15,'left');
  label(c,'c = '+fmt(p.c)+' m',(PA[0]+PB[0])/2,PA[1]+40,THEME.ink,16);
  const mb=[(PA[0]+PC[0])/2,(PA[1]+PC[1])/2]; label(c,'b = '+fmt(p.b)+' m',mb[0]-14,mb[1]-6,THEME.ink,16,'right');
  const ma=[(PB[0]+PC[0])/2,(PB[1]+PC[1])/2]; label(c,'a = '+(k>=1?fmt(r.a)+' m':'?'),ma[0]+16,ma[1]-10,THEME.gold,18,'left');
  label(c,exT(this,ex,'la'),ma[0]+16,ma[1]+18,THEME.muted,14,'left');
  label(c,'B ≈ '+fmt(r.B,1)+'°',PB[0]+20,PB[1]-22,THEME.muted,14,'left'); label(c,'C ≈ '+fmt(r.C,1)+'°',PC[0]+20,PC[1]+4,THEME.muted,14,'left');
  readout(c,['a² = b² + c² − 2bc cos A',`a² = ${fmt(p.b*p.b)} + ${fmt(p.c*p.c)} − ${fmt(2*p.b*p.c)} × ${fmt(r.cosA,3)}`,`a = ${k>=1?fmt(r.a)+' m':'…'}`,
    `sin B = b sin A ÷ a = ${k>=1?fmt(r.sinB,3):'…'}`,`a ÷ sin A = ${fmt(r.k)} m`],W-400,20);
  c.restore();
},
problems(p,r,ex){ return this.problemsB(p,r,ex).concat(GAP.call(this,p,r,ex)); },
problemsB(p,r,ex){
  const cur={from:true,q:tx('q1',{b:fmt(p.b),c:fmt(p.c),A:fmt(p.A),la:exT(this,ex,'la')}),
    steps:['a² = b² + c² − 2bc cos A',`a² = ${fmt(p.b)}² + ${fmt(p.c)}² − 2 × ${fmt(p.b)} × ${fmt(p.c)} × ${fmt(r.cosA,3)} = ${fmt(r.a*r.a)}`,`a = ${fmt(r.a)} m`,
      `sin B = b sin A ÷ a = ${fmt(p.b)} × ${fmt(r.sinA,3)} ÷ ${fmt(r.a)} → B ≈ ${fmt(r.B,1)}°`],ans:`a = ${fmt(r.a)} m, B ≈ ${fmt(r.B,1)}°`};
  const A2=pick([30,45,60]), B2=pick([50,70,80]), a2=pick([10,20,30]), b2=a2*Math.sin(B2*RAD)/Math.sin(A2*RAD);
  const q2={q:tx('q2',{A:A2,B:B2,a:a2}),steps:['a ÷ sin A = b ÷ sin B  →  b = a sin B ÷ sin A',`b = ${a2} × ${fmt(Math.sin(B2*RAD),3)} ÷ ${fmt(Math.sin(A2*RAD),3)} = ${fmt(b2)} m`],ans:`b ≈ ${fmt(b2)} m`};
  const [x3,y3,z3,ang]=pick(COS3), m3=pick([1,2,3]), X=x3*m3, Y=y3*m3, Z=z3*m3;
  const q3={q:tx('q3',{x:X,y:Y,z:Z}),steps:[tx('s3a'),`cos θ = (${X}² + ${Z}² − ${Y}²) ÷ (2 × ${X} × ${Z}) = ${X*X+Z*Z-Y*Y} ÷ ${2*X*Z} = ${fmt((X*X+Z*Z-Y*Y)/(2*X*Z),3)}`,`θ = ${ang}°`],ans:`θ = ${ang}°`};
  const s1=pick([6,8,10,12]), s2=pick([5,9,14]), C4=pick([30,90,150]), ar=0.5*s1*s2*Math.sin(C4*RAD);
  const q4={q:tx('q4',{a:s1,b:s2,C:C4}),steps:['area = ½ ab sin C'.replace('area',tx('v.area')),`= ½ × ${s1} × ${s2} × sin ${C4}° = ½ × ${s1*s2} × ${fmt(Math.sin(C4*RAD),3)}`,`= ${fmt(ar)} m²`],ans:`${fmt(ar)} m²`};
  return [cur,q2,q3,q4]; },
parse(q,nums,setP,x){ const ex=x.ex, raw=x.raw.toLowerCase();
  const an=x.byKind('angle'); if(an[0]) setP('A',an[0].v,tx('v.A')+' A = '+fmt(an[0].v)+'°');
  // lengths in metres, or kilometres ("3 km", "3 కి.మీ") → metres
  const L=[]; nums.forEach(n=>{ if(n.kind==='length'){ L.push(n.v*n.f); } else if(!n.kind&&(n.u==='km'||/^\s*(km|kilomet|kilómet)/.test(raw.slice(n.at+String(n.v).length)))){ L.push(n.v*1000); n.kind='used'; } });
  if(L[0]!=null) setP('b',L[0],exT(this,ex,'lb')+' b = '+fmt(L[0])+' m'); if(L[1]!=null) setP('c',L[1],exT(this,ex,'lc')+' c = '+fmt(L[1])+' m'); },
// prompts that must route here: [language, prompt, example id, expected slider values] (run in order by teachtopic.js)
tests:[
  ["en","surveying a lake: from point A the ends are 150 m and 120 m away with 70° between them, cosine rule","lake",{"b":150,"c":120,"A":70}],
  ["en","two ships leave a harbour, 4 km and 3 km apart from port at 50°: law of cosines","ships",{"b":4000,"c":3000,"A":50}],
  ["en","triangular land plot with sides 55 m and 40 m, included angle 75°, sine rule","plot",{"b":55,"c":40,"A":75}],
  ["en","cricket field: two fielders 40 m and 50 m from the batter, 80° apart, cosine rule","cricket",{"b":40,"c":50,"A":80}],
  ["es","dos barcos salen del puerto: 5 km y 3 km con 60° entre ellos, ley de cosenos","ships",{"b":5000,"c":3000,"A":60}],
  ["hi","झील की चौड़ाई: बिंदु से 150 मीटर और 120 मीटर, बीच का कोण 70°, कोज्या नियम","lake",{"b":150,"c":120,"A":70}],
  ["te","క్రికెట్ మైదానం: ఇద్దరు ఫీల్డర్లు 40 మీటర్లు, 50 మీటర్లు, మధ్య కోణం 80°, కొసైన్ సూత్రం","cricket",{"b":40,"c":50,"A":80}],
  ["ta","நிலம்: பக்கங்கள் 55 மீட்டர், 40 மீட்டர், இடைக்கோணம் 75°, சைன் விதி","plot",{"b":55,"c":40,"A":75}],
  ["kn","ಎರಡು ಹಡಗುಗಳು ಬಂದರಿನಿಂದ 4 ಕಿ.ಮೀ ಮತ್ತು 3 ಕಿ.ಮೀ, ಕೋನ 50°, ಕೊಸೈನ್ ನಿಯಮ","ships",{"b":4000,"c":3000,"A":50}]
],
i18n:{
 en:{
   "sw.ex_lake":"A surveyor stands on dry land. One end of a lake is {b} m (metres) away, the other end {c} m, and the angle between them is {A}° (degrees). How wide is the lake?","sw.ex_ships":"Two ships leave a harbour. One is {b} m (metres) away, the other {c} m, and their courses are {A}° (degrees) apart. How far apart are they?","sw.ex_plot":"Two fences of a triangular plot are {b} m (metres) and {c} m long, meeting at {A}° (degrees). How long is the third fence?","sw.ex_cricket":"From the batter, one fielder is {b} m (metres) away and the other {c} m, {A}° (degrees) apart. How long is the throw between the fielders?","sw.ex_other":"Two sides are {b} m and {c} m with {A}° between them.","sw.idea":"The <b>cosine rule</b> gives the third side of <b>any</b> triangle from two sides and the angle between them. It is Pythagoras plus a correction using cos (a number your calculator gives for the angle).","sw.sq":"Third side squared: {b2} + {c2} − {bc} × {cs} ≈ {a2}.","sw.sqNeg":"Third side squared: {b2} + {c2} − {bc} × {cs} ≈ {a2} (cos is below 0 for a wide angle, so this adds).","sw.root":"Its square root (the number that times itself gives it): <b>{a} m</b>.","sw.rootAbout":"Its square root (the number that times itself gives it): about <b>{a} m</b>.","sw.sine":"Then the <b>sine rule</b> finds the other angles: B ≈ {B}° and C ≈ {C}°. Check: {A} + {B} + {C} {eq} 180°.","sw.try":"Try it: widen angle A. The third side gets longer; at 90° the rule becomes plain Pythagoras.",
  "g1":"Why the laws hold: drop the altitude h from C to AB. In the two right triangles h = b sin A and h = a sin B, so a ÷ sin A = b ÷ sin B (the sine rule). Using Pythagoras in the same triangles, a² = (c − b cos A)² + (b sin A)² = b² + c² − 2bc cos A (the cosine rule).","qp":"In triangle, b = {b}, A = {A}° and a = {a}. Drop the altitude h from C. Find h, then use h = a sin B to find angle B (acute).","sp1":"Both expressions are the same h, which is exactly the proof of a ÷ sin A = b ÷ sin B",
  "name":"Sine & Cosine Rules","fsub":"any triangle: a ÷ sin A = b ÷ sin B = c ÷ sin C (sine rule); a² = b² + c² − 2bc cos A (cosine rule)",
  "idea":"Know two sides and the angle between them, and the cosine rule gives the third side; the sine rule then gives the other angles. No right angle needed.",
  "p.b":"side b (A to C)","p.c":"side c (A to B)","p.A":"angle A",
  "ex.lake":"🏞️ Width of a lake","ex.ships":"🚢 Two ships from a harbour","ex.plot":"🌾 Triangular land plot","ex.cricket":"🏏 Fielders on a cricket ground",
  "lake.lb":"to one end","lake.lc":"to the other end","lake.la":"width of the lake",
  "ships.lb":"ship 1 from port","ships.lc":"ship 2 from port","ships.la":"distance between the ships",
  "plot.lb":"first fence","plot.lc":"second fence","plot.la":"third fence",
  "cricket.lb":"batter to fielder 1","cricket.lc":"batter to fielder 2","cricket.la":"throw between the fielders",
  "v.A":"angle at A","v.B":"angle at B","v.C":"angle at C","v.area":"area",
  "t1":"Two sides b = {b} m and c = {c} m with A = {A}° between them: the cosine rule gives the {la}, a = {a} m.",
  "t2":"Then the sine rule: a ÷ sin A = {k} m for every side, so B ≈ {B}° and C ≈ {C}°. The three angles still add up to 180°.",
  "t3.lake":"Ask: the surveyor never crosses the water. Which two lengths and which angle did she measure on dry land?",
  "t3.ships":"Ask: if the angle between the courses were 90°, which rule would be enough? (Pythagoras: the cosine rule with cos 90° = 0.)",
  "t3.plot":"Ask: how much fencing does the whole plot need? (b + c + a.) And its area is ½ bc sin A.",
  "t3.cricket":"Ask: the fielder at B throws to C: {a} m. Would a wider angle at the batter make the throw longer or shorter?",
  "t4":"Check: any side is shorter than the other two together. Here a = {a} m < b + c = {s} m. Surveyors, pilots and navigators use these rules every day.",
  "q1":"On the board: b = {b} m, c = {c} m and angle A = {A}°. Find the {la} (side a) and the angle B.",
  "q2":"In a triangle, A = {A}°, B = {B}° and a = {a} m. Use the sine rule to find b.",
  "q3":"A triangle has sides {x} m, {y} m and {z} m. Find the angle θ opposite the {y} m side.",
  "s3a":"Cosine rule for an angle: cos θ = (sum of the squares of the sides next to θ − square of the opposite side) ÷ (2 × product of the sides next to θ).",
  "q4":"Two sides of a triangular garden are {a} m and {b} m, with an angle of {C}° between them. Find its area."
 },
 es:{
   "sw.ex_lake":"Una topógrafa está en tierra firme. Un extremo del lago está a {b} m (metros), el otro a {c} m, y el ángulo entre ellos es de {A}° (grados). ¿Qué anchura tiene el lago?","sw.ex_ships":"Dos barcos salen de un puerto. Uno está a {b} m (metros), el otro a {c} m, y sus rumbos forman {A}° (grados). ¿A qué distancia están entre sí?","sw.ex_plot":"Dos cercas de un terreno triangular miden {b} m (metros) y {c} m y se juntan formando {A}° (grados). ¿Cuánto mide la tercera cerca?","sw.ex_cricket":"Desde el bateador, un jugador de campo está a {b} m (metros) y el otro a {c} m, separados {A}° (grados). ¿Qué longitud tiene el lanzamiento entre ellos?","sw.ex_other":"Dos lados miden {b} m y {c} m con {A}° entre ellos.","sw.idea":"La <b>ley de cosenos</b> da el tercer lado de <b>cualquier</b> triángulo a partir de dos lados y el ángulo entre ellos. Es Pitágoras más una corrección con cos (un número que tu calculadora da para el ángulo).","sw.sq":"Tercer lado al cuadrado: {b2} + {c2} − {bc} × {cs} ≈ {a2}.","sw.sqNeg":"Tercer lado al cuadrado: {b2} + {c2} − {bc} × {cs} ≈ {a2} (cos es menor que 0 para un ángulo abierto, así que esto suma).","sw.root":"Su raíz cuadrada (el número que multiplicado por sí mismo lo da): <b>{a} m</b>.","sw.rootAbout":"Su raíz cuadrada (el número que multiplicado por sí mismo lo da): unos <b>{a} m</b>.","sw.sine":"Después la <b>ley de senos</b> halla los otros ángulos: B ≈ {B}° y C ≈ {C}°. Comprueba: {A} + {B} + {C} {eq} 180°.","sw.try":"Pruébalo: abre el ángulo A. El tercer lado se alarga; a 90° la ley se convierte en Pitágoras sin más.",
  "g1":"Por qué se cumplen las leyes: traza la altura h desde C hasta AB. En los dos triángulos rectángulos h = b sen A y h = a sen B, así que a ÷ sen A = b ÷ sen B (ley de senos). Con Pitágoras en esos triángulos, a² = (c − b cos A)² + (b sen A)² = b² + c² − 2bc cos A (ley de cosenos).","qp":"En el triángulo, b = {b}, A = {A}° y a = {a}. Traza la altura h desde C. Halla h y luego usa h = a sen B para hallar el ángulo B (agudo).","sp1":"Ambas expresiones son la misma h: esa es la demostración de a ÷ sen A = b ÷ sen B",
  "name":"Ley de senos y ley de cosenos","fsub":"cualquier triángulo: a ÷ sin A = b ÷ sin B = c ÷ sin C (ley de senos); a² = b² + c² − 2bc cos A (ley de cosenos)",
  "idea":"Si conoces dos lados y el ángulo entre ellos, la ley de cosenos da el tercer lado; después la ley de senos da los otros ángulos. No hace falta un ángulo recto.",
  "p.b":"lado b (de A a C)","p.c":"lado c (de A a B)","p.A":"ángulo A",
  "ex.lake":"🏞️ Ancho de un lago","ex.ships":"🚢 Dos barcos desde un puerto","ex.plot":"🌾 Terreno triangular","ex.cricket":"🏏 Jugadores en un campo de críquet",
  "lake.lb":"a un extremo","lake.lc":"al otro extremo","lake.la":"ancho del lago",
  "ships.lb":"barco 1 desde el puerto","ships.lc":"barco 2 desde el puerto","ships.la":"distancia entre los barcos",
  "plot.lb":"primera cerca","plot.lc":"segunda cerca","plot.la":"tercera cerca",
  "cricket.lb":"bateador al jugador 1","cricket.lc":"bateador al jugador 2","cricket.la":"lanzamiento entre los jugadores",
  "v.A":"ángulo en A","v.B":"ángulo en B","v.C":"ángulo en C","v.area":"área",
  "t1":"Dos lados b = {b} m y c = {c} m con A = {A}° entre ellos: la ley de cosenos da el {la}, a = {a} m.",
  "t2":"Luego la ley de senos: a ÷ sin A = {k} m para cada lado, así que B ≈ {B}° y C ≈ {C}°. Los tres ángulos siguen sumando 180°.",
  "t3.lake":"Pregunta: la topógrafa nunca cruza el agua. ¿Qué dos longitudes y qué ángulo midió en tierra firme?",
  "t3.ships":"Pregunta: si el ángulo entre los rumbos fuera 90°, ¿qué regla bastaría? (Pitágoras: la ley de cosenos con cos 90° = 0.)",
  "t3.plot":"Pregunta: ¿cuánta cerca necesita todo el terreno? (b + c + a.) Y su área es ½ bc sin A.",
  "t3.cricket":"Pregunta: el jugador en B lanza a C: {a} m. ¿Un ángulo más abierto en el bateador haría el lanzamiento más largo o más corto?",
  "t4":"Comprueba: cada lado es menor que la suma de los otros dos. Aquí a = {a} m < b + c = {s} m. Topógrafos, pilotos y navegantes usan estas leyes a diario.",
  "q1":"En la pizarra: b = {b} m, c = {c} m y el ángulo A = {A}°. Halla el {la} (lado a) y el ángulo B.",
  "q2":"En un triángulo, A = {A}°, B = {B}° y a = {a} m. Usa la ley de senos para hallar b.",
  "q3":"Un triángulo tiene lados de {x} m, {y} m y {z} m. Halla el ángulo θ opuesto al lado de {y} m.",
  "s3a":"Ley de cosenos para un ángulo: cos θ = (suma de los cuadrados de los lados junto a θ − cuadrado del lado opuesto) ÷ (2 × producto de los lados junto a θ).",
  "q4":"Dos lados de un jardín triangular miden {a} m y {b} m, con un ángulo de {C}° entre ellos. Halla su área."
 },
 hi:{
   "sw.ex_lake":"एक सर्वेक्षक सूखी ज़मीन पर खड़ी है। झील का एक सिरा {b} m (मीटर) दूर है, दूसरा {c} m, और उनके बीच का कोण {A}° (डिग्री) है। झील कितनी चौड़ी है?","sw.ex_ships":"दो जहाज़ बंदरगाह से निकलते हैं। एक {b} m (मीटर) दूर है, दूसरा {c} m, और उनके मार्गों के बीच {A}° (डिग्री) का कोण है। वे एक-दूसरे से कितनी दूर हैं?","sw.ex_plot":"त्रिभुजाकार भूखंड की दो बाड़ें {b} m (मीटर) और {c} m लंबी हैं, जो {A}° (डिग्री) पर मिलती हैं। तीसरी बाड़ कितनी लंबी है?","sw.ex_cricket":"बल्लेबाज़ से एक क्षेत्ररक्षक {b} m (मीटर) दूर है और दूसरा {c} m, उनके बीच {A}° (डिग्री)। क्षेत्ररक्षकों के बीच थ्रो कितना लंबा है?","sw.ex_other":"दो भुजाएँ {b} m और {c} m हैं, उनके बीच {A}°।","sw.idea":"<b>कोज्या नियम</b> दो भुजाओं और उनके बीच के कोण से <b>किसी भी</b> त्रिभुज की तीसरी भुजा देता है। यह पाइथागोरस है, साथ में cos (कैलकुलेटर कोण के लिए जो संख्या देता है) से एक सुधार।","sw.sq":"तीसरी भुजा का वर्ग: {b2} + {c2} − {bc} × {cs} ≈ {a2}।","sw.sqNeg":"तीसरी भुजा का वर्ग: {b2} + {c2} − {bc} × {cs} ≈ {a2} (चौड़े कोण के लिए cos 0 से नीचे है, इसलिए यह जुड़ता है)।","sw.root":"उसका वर्गमूल (वह संख्या जिसे उसी से गुणा करने पर यह मिले): <b>{a} m</b>।","sw.rootAbout":"उसका वर्गमूल (वह संख्या जिसे उसी से गुणा करने पर यह मिले): लगभग <b>{a} m</b>।","sw.sine":"फिर <b>ज्या नियम</b> बाकी कोण निकालता है: B ≈ {B}° और C ≈ {C}°। जाँच: {A} + {B} + {C} {eq} 180°।","sw.try":"करके देखो: कोण A चौड़ा करो। तीसरी भुजा लंबी होती है; 90° पर नियम सीधा पाइथागोरस बन जाता है।",
  "g1":"नियम क्यों सही हैं: C से AB पर शीर्षलंब h डालें। दोनों समकोण त्रिभुजों में h = b sin A और h = a sin B, अतः a ÷ sin A = b ÷ sin B (ज्या नियम)। उन्हीं त्रिभुजों में पाइथागोरस से a² = (c − b cos A)² + (b sin A)² = b² + c² − 2bc cos A (कोज्या नियम)।","qp":"त्रिभुज में b = {b}, A = {A}° और a = {a}। C से शीर्षलंब h डालिए। h ज्ञात कीजिए, फिर h = a sin B से कोण B (न्यून) ज्ञात कीजिए।","sp1":"दोनों व्यंजक वही h हैं: यही a ÷ sin A = b ÷ sin B की उपपत्ति है",
  "name":"ज्या और कोज्या नियम","fsub":"किसी भी त्रिभुज में: a ÷ sin A = b ÷ sin B = c ÷ sin C (ज्या नियम); a² = b² + c² − 2bc cos A (कोज्या नियम)",
  "idea":"दो भुजाएँ और उनके बीच का कोण ज्ञात हो तो कोज्या नियम तीसरी भुजा देता है; फिर ज्या नियम बाकी कोण देता है। समकोण की ज़रूरत नहीं।",
  "p.b":"भुजा b (A से C)","p.c":"भुजा c (A से B)","p.A":"कोण A",
  "ex.lake":"🏞️ झील की चौड़ाई","ex.ships":"🚢 बंदरगाह से दो जहाज़","ex.plot":"🌾 त्रिभुजाकार भूखंड","ex.cricket":"🏏 क्रिकेट मैदान पर क्षेत्ररक्षक",
  "lake.lb":"एक सिरे तक","lake.lc":"दूसरे सिरे तक","lake.la":"झील की चौड़ाई",
  "ships.lb":"बंदरगाह से जहाज़ 1","ships.lc":"बंदरगाह से जहाज़ 2","ships.la":"जहाज़ों के बीच की दूरी",
  "plot.lb":"पहली बाड़","plot.lc":"दूसरी बाड़","plot.la":"तीसरी बाड़",
  "cricket.lb":"बल्लेबाज़ से क्षेत्ररक्षक 1","cricket.lc":"बल्लेबाज़ से क्षेत्ररक्षक 2","cricket.la":"क्षेत्ररक्षकों के बीच थ्रो",
  "v.A":"A पर कोण","v.B":"B पर कोण","v.C":"C पर कोण","v.area":"क्षेत्रफल",
  "t1":"दो भुजाएँ b = {b} m और c = {c} m, उनके बीच A = {A}°: कोज्या नियम से {la}, a = {a} m।",
  "t2":"फिर ज्या नियम: हर भुजा के लिए a ÷ sin A = {k} m, अतः B ≈ {B}° और C ≈ {C}°। तीनों कोणों का योग अब भी 180° है।",
  "t3.lake":"पूछिए: सर्वेक्षक पानी पार नहीं करती। उसने सूखी ज़मीन पर कौन-सी दो लंबाइयाँ और कौन-सा कोण मापा?",
  "t3.ships":"पूछिए: यदि मार्गों के बीच का कोण 90° होता तो कौन-सा नियम काफ़ी होता? (पाइथागोरस: cos 90° = 0 के साथ कोज्या नियम।)",
  "t3.plot":"पूछिए: पूरे भूखंड के लिए कितनी बाड़ चाहिए? (b + c + a।) और इसका क्षेत्रफल ½ bc sin A है।",
  "t3.cricket":"पूछिए: B वाला क्षेत्ररक्षक C की ओर फेंकता है: {a} m। बल्लेबाज़ पर कोण बड़ा हो तो थ्रो लंबा होगा या छोटा?",
  "t4":"जाँचिए: हर भुजा बाकी दो के योग से छोटी होती है। यहाँ a = {a} m < b + c = {s} m। सर्वेक्षक, पायलट और नाविक रोज़ इन नियमों का प्रयोग करते हैं।",
  "q1":"बोर्ड पर: b = {b} m, c = {c} m और कोण A = {A}°। {la} (भुजा a) और कोण B ज्ञात कीजिए।",
  "q2":"एक त्रिभुज में A = {A}°, B = {B}° और a = {a} m। ज्या नियम से b ज्ञात कीजिए।",
  "q3":"एक त्रिभुज की भुजाएँ {x} m, {y} m और {z} m हैं। {y} m भुजा के सामने का कोण θ ज्ञात कीजिए।",
  "s3a":"कोण के लिए कोज्या नियम: cos θ = (θ के पास वाली भुजाओं के वर्गों का योग − सामने वाली भुजा का वर्ग) ÷ (2 × पास वाली भुजाओं का गुणनफल)।",
  "q4":"एक त्रिभुजाकार बगीचे की दो भुजाएँ {a} m और {b} m हैं और उनके बीच {C}° का कोण है। उसका क्षेत्रफल ज्ञात कीजिए।"
 },
 te:{
   "sw.ex_lake":"ఒక సర్వేయర్ పొడి నేలపై నిలబడింది. సరస్సు ఒక చివర {b} m (మీటర్లు) దూరంలో, మరో చివర {c} m దూరంలో ఉన్నాయి, వాటి మధ్య కోణం {A}° (డిగ్రీలు). సరస్సు వెడల్పు ఎంత?","sw.ex_ships":"రెండు ఓడలు రేవు నుంచి బయలుదేరాయి. ఒకటి {b} m (మీటర్లు) దూరంలో, మరొకటి {c} m దూరంలో ఉన్నాయి, వాటి మార్గాల మధ్య కోణం {A}° (డిగ్రీలు). అవి ఒకదానికొకటి ఎంత దూరం?","sw.ex_plot":"త్రిభుజాకార స్థలం రెండు కంచెలు {b} m (మీటర్లు), {c} m పొడవు, అవి {A}° (డిగ్రీలు) వద్ద కలుస్తాయి. మూడో కంచె పొడవు ఎంత?","sw.ex_cricket":"బ్యాటర్ నుంచి ఒక ఫీల్డర్ {b} m (మీటర్లు) దూరంలో, మరొకరు {c} m దూరంలో, వారి మధ్య {A}° (డిగ్రీలు). ఫీల్డర్ల మధ్య త్రో ఎంత పొడవు?","sw.ex_other":"రెండు భుజాలు {b} m, {c} m, వాటి మధ్య {A}°.","sw.idea":"<b>కొసైన్ సూత్రం</b> రెండు భుజాలు, వాటి మధ్య కోణం నుంచి <b>ఏ</b> త్రిభుజానికైనా మూడో భుజాన్ని ఇస్తుంది. ఇది పైథాగరస్‌కు cos (కాలిక్యులేటర్ కోణానికి ఇచ్చే సంఖ్య) తో ఒక సవరణ కలిపినది.","sw.sq":"మూడో భుజం వర్గం: {b2} + {c2} − {bc} × {cs} ≈ {a2}.","sw.sqNeg":"మూడో భుజం వర్గం: {b2} + {c2} − {bc} × {cs} ≈ {a2} (వెడల్పైన కోణానికి cos 0 కంటే తక్కువ, కాబట్టి ఇది కలుస్తుంది).","sw.root":"దాని వర్గమూలం (తనతో తాను గుణిస్తే దీన్ని ఇచ్చే సంఖ్య): <b>{a} m</b>.","sw.rootAbout":"దాని వర్గమూలం (తనతో తాను గుణిస్తే దీన్ని ఇచ్చే సంఖ్య): సుమారు <b>{a} m</b>.","sw.sine":"తర్వాత <b>సైన్ సూత్రం</b> మిగతా కోణాలను కనుగొంటుంది: B ≈ {B}°, C ≈ {C}°. సరిచూడు: {A} + {B} + {C} {eq} 180°.","sw.try":"ప్రయత్నించు: కోణం A ను వెడల్పు చేయి. మూడో భుజం పొడవవుతుంది; 90° వద్ద సూత్రం మామూలు పైథాగరస్ అవుతుంది.",
  "g1":"నియమాలు ఎందుకు నిజం: C నుంచి AB పైకి లంబం h గీయండి. రెండు లంబకోణ త్రిభుజాలలో h = b sin A, h = a sin B, కాబట్టి a ÷ sin A = b ÷ sin B (సైన్ నియమం). అవే త్రిభుజాలలో పైథాగరస్ వాడితే a² = (c − b cos A)² + (b sin A)² = b² + c² − 2bc cos A (కొసైన్ నియమం).","qp":"త్రిభుజం లో b = {b}, A = {A}°, a = {a}. C నుంచి లంబం h గీయండి. h కనుగొని, h = a sin B తో కోణం B (అల్ప) కనుగొనండి.","sp1":"రెండు సమాసాలూ అదే h: ఇదే a ÷ sin A = b ÷ sin B కి నిరూపణ",
  "name":"సైన్, కొసైన్ సూత్రాలు","fsub":"ఏ త్రిభుజంలోనైనా: a ÷ sin A = b ÷ sin B = c ÷ sin C (సైన్ సూత్రం); a² = b² + c² − 2bc cos A (కొసైన్ సూత్రం)",
  "idea":"రెండు భుజాలు, వాటి మధ్య కోణం తెలిస్తే కొసైన్ సూత్రం మూడో భుజాన్ని ఇస్తుంది; తర్వాత సైన్ సూత్రం మిగతా కోణాలను ఇస్తుంది. లంబకోణం అవసరం లేదు.",
  "p.b":"భుజం b (A నుండి C)","p.c":"భుజం c (A నుండి B)","p.A":"కోణం A",
  "ex.lake":"🏞️ చెరువు వెడల్పు","ex.ships":"🚢 రేవు నుండి రెండు ఓడలు","ex.plot":"🌾 త్రిభుజాకార స్థలం","ex.cricket":"🏏 క్రికెట్ మైదానంలో ఫీల్డర్లు",
  "lake.lb":"ఒక చివరకు","lake.lc":"మరో చివరకు","lake.la":"చెరువు వెడల్పు",
  "ships.lb":"రేవు నుండి ఓడ 1","ships.lc":"రేవు నుండి ఓడ 2","ships.la":"ఓడల మధ్య దూరం",
  "plot.lb":"మొదటి కంచె","plot.lc":"రెండో కంచె","plot.la":"మూడో కంచె",
  "cricket.lb":"బ్యాటర్ నుండి ఫీల్డర్ 1","cricket.lc":"బ్యాటర్ నుండి ఫీల్డర్ 2","cricket.la":"ఫీల్డర్ల మధ్య త్రో",
  "v.A":"A వద్ద కోణం","v.B":"B వద్ద కోణం","v.C":"C వద్ద కోణం","v.area":"వైశాల్యం",
  "t1":"రెండు భుజాలు b = {b} m, c = {c} m, వాటి మధ్య A = {A}°: కొసైన్ సూత్రం {la} ఇస్తుంది, a = {a} m.",
  "t2":"తర్వాత సైన్ సూత్రం: ప్రతి భుజానికీ a ÷ sin A = {k} m, కాబట్టి B ≈ {B}°, C ≈ {C}°. మూడు కోణాల మొత్తం ఇంకా 180°.",
  "t3.lake":"అడగండి: సర్వేయర్ నీటిని దాటదు. ఆమె పొడి నేలపై ఏ రెండు పొడవులు, ఏ కోణం కొలిచింది?",
  "t3.ships":"అడగండి: మార్గాల మధ్య కోణం 90° అయితే ఏ సూత్రం సరిపోతుంది? (పైథాగరస్: cos 90° = 0 తో కొసైన్ సూత్రం.)",
  "t3.plot":"అడగండి: మొత్తం స్థలానికి ఎంత కంచె కావాలి? (b + c + a.) దాని వైశాల్యం ½ bc sin A.",
  "t3.cricket":"అడగండి: B వద్ద ఫీల్డర్ C కి విసురుతాడు: {a} m. బ్యాటర్ వద్ద కోణం పెద్దదైతే త్రో పొడవు పెరుగుతుందా, తగ్గుతుందా?",
  "t4":"సరిచూడండి: ఏ భుజమైనా మిగతా రెండింటి మొత్తం కంటే చిన్నది. ఇక్కడ a = {a} m < b + c = {s} m. సర్వేయర్లు, పైలట్లు, నావికులు రోజూ ఈ సూత్రాలు వాడతారు.",
  "q1":"బోర్డుపై: b = {b} m, c = {c} m, కోణం A = {A}°. {la} (భుజం a), కోణం B కనుగొనండి.",
  "q2":"ఒక త్రిభుజంలో A = {A}°, B = {B}°, a = {a} m. సైన్ సూత్రంతో b కనుగొనండి.",
  "q3":"ఒక త్రిభుజం భుజాలు {x} m, {y} m, {z} m. {y} m భుజానికి ఎదురుగా ఉన్న కోణం θ కనుగొనండి.",
  "s3a":"కోణం కోసం కొసైన్ సూత్రం: cos θ = (θ పక్కన ఉన్న భుజాల వర్గాల మొత్తం − ఎదుటి భుజం వర్గం) ÷ (2 × పక్క భుజాల లబ్ధం).",
  "q4":"ఒక త్రిభుజాకార తోట రెండు భుజాలు {a} m, {b} m, వాటి మధ్య కోణం {C}°. దాని వైశాల్యం కనుగొనండి."
 },
 ta:{
   "sw.ex_lake":"ஓர் அளவையாளர் உலர்ந்த நிலத்தில் நிற்கிறார். ஏரியின் ஒரு முனை {b} m (மீட்டர்) தொலைவில், மறு முனை {c} m, அவற்றுக்கு இடையிலான கோணம் {A}° (பாகை). ஏரி எவ்வளவு அகலம்?","sw.ex_ships":"இரண்டு கப்பல்கள் துறைமுகத்திலிருந்து புறப்படுகின்றன. ஒன்று {b} m (மீட்டர்) தொலைவில், மற்றொன்று {c} m, அவற்றின் பாதைகளுக்கு இடையே {A}° (பாகை). அவை ஒன்றுக்கொன்று எவ்வளவு தொலைவு?","sw.ex_plot":"முக்கோண மனையின் இரண்டு வேலிகள் {b} m (மீட்டர்), {c} m நீளம், அவை {A}° (பாகை) இல் சந்திக்கின்றன. மூன்றாவது வேலியின் நீளம் என்ன?","sw.ex_cricket":"மட்டையாளரிடமிருந்து ஒரு களத்தடுப்பாளர் {b} m (மீட்டர்) தொலைவில், மற்றவர் {c} m, இடையே {A}° (பாகை). களத்தடுப்பாளர்களுக்கு இடையிலான எறிதல் எவ்வளவு நீளம்?","sw.ex_other":"இரண்டு பக்கங்கள் {b} m, {c} m, இடையே {A}°.","sw.idea":"<b>கோசைன் விதி</b> இரண்டு பக்கங்களிலிருந்தும் அவற்றுக்கு இடையிலான கோணத்திலிருந்தும் <b>எந்த</b> முக்கோணத்துக்கும் மூன்றாவது பக்கத்தைத் தருகிறது. இது பித்தாகரஸுடன் cos (கணிப்பான் கோணத்துக்குத் தரும் எண்) கொண்ட ஒரு திருத்தம்.","sw.sq":"மூன்றாவது பக்கத்தின் வர்க்கம்: {b2} + {c2} − {bc} × {cs} ≈ {a2}.","sw.sqNeg":"மூன்றாவது பக்கத்தின் வர்க்கம்: {b2} + {c2} − {bc} × {cs} ≈ {a2} (அகன்ற கோணத்துக்கு cos 0 க்குக் கீழ், எனவே இது கூடுகிறது).","sw.root":"அதன் வர்க்கமூலம் (தன்னைத் தானே பெருக்கினால் இதைத் தரும் எண்): <b>{a} m</b>.","sw.rootAbout":"அதன் வர்க்கமூலம் (தன்னைத் தானே பெருக்கினால் இதைத் தரும் எண்): சுமார் <b>{a} m</b>.","sw.sine":"பின்னர் <b>சைன் விதி</b> மற்ற கோணங்களைக் காண்கிறது: B ≈ {B}°, C ≈ {C}°. சரிபார்: {A} + {B} + {C} {eq} 180°.","sw.try":"செய்து பார்: கோணம் A ஐ அகலமாக்கு. மூன்றாவது பக்கம் நீள்கிறது; 90° இல் விதி வெறும் பித்தாகரஸ் ஆகிறது.",
  "g1":"விதிகள் ஏன் உண்மை: C இலிருந்து AB க்குக் குத்துயரம் h வரையவும். இரண்டு செங்கோண முக்கோணங்களில் h = b sin A, h = a sin B; எனவே a ÷ sin A = b ÷ sin B (சைன் விதி). அதே முக்கோணங்களில் பித்தாகரஸ் மூலம் a² = (c − b cos A)² + (b sin A)² = b² + c² − 2bc cos A (கொசைன் விதி).","qp":"முக்கோணம் இல் b = {b}, A = {A}°, a = {a}. C இலிருந்து குத்துயரம் h வரையவும். h ஐக் கண்டு, h = a sin B மூலம் கோணம் B (குறுங்கோணம்) காண்க.","sp1":"இரண்டு கோவைகளும் அதே h: இதுவே a ÷ sin A = b ÷ sin B இன் நிறுவல்",
  "name":"சைன், கோசைன் விதிகள்","fsub":"எந்த முக்கோணத்திலும்: a ÷ sin A = b ÷ sin B = c ÷ sin C (சைன் விதி); a² = b² + c² − 2bc cos A (கோசைன் விதி)",
  "idea":"இரு பக்கங்களும் அவற்றுக்கு இடையிலான கோணமும் தெரிந்தால் கோசைன் விதி மூன்றாம் பக்கத்தைத் தரும்; பின் சைன் விதி மற்ற கோணங்களைத் தரும். செங்கோணம் தேவையில்லை.",
  "p.b":"பக்கம் b (A முதல் C)","p.c":"பக்கம் c (A முதல் B)","p.A":"கோணம் A",
  "ex.lake":"🏞️ ஏரியின் அகலம்","ex.ships":"🚢 துறைமுகத்திலிருந்து இரு கப்பல்கள்","ex.plot":"🌾 முக்கோண நிலம்","ex.cricket":"🏏 கிரிக்கெட் மைதானத்தில் களத்தடுப்பாளர்கள்",
  "lake.lb":"ஒரு முனைக்கு","lake.lc":"மறு முனைக்கு","lake.la":"ஏரியின் அகலம்",
  "ships.lb":"துறைமுகத்திலிருந்து கப்பல் 1","ships.lc":"துறைமுகத்திலிருந்து கப்பல் 2","ships.la":"கப்பல்களுக்கு இடையே தூரம்",
  "plot.lb":"முதல் வேலி","plot.lc":"இரண்டாம் வேலி","plot.la":"மூன்றாம் வேலி",
  "cricket.lb":"மட்டையாளர் முதல் களத்தடுப்பாளர் 1","cricket.lc":"மட்டையாளர் முதல் களத்தடுப்பாளர் 2","cricket.la":"களத்தடுப்பாளர்களுக்கு இடையே எறிதல்",
  "v.A":"A-இல் கோணம்","v.B":"B-இல் கோணம்","v.C":"C-இல் கோணம்","v.area":"பரப்பு",
  "t1":"இரு பக்கங்கள் b = {b} m, c = {c} m, இடையே A = {A}°: கோசைன் விதி {la} தருகிறது, a = {a} m.",
  "t2":"பின் சைன் விதி: ஒவ்வொரு பக்கத்துக்கும் a ÷ sin A = {k} m, எனவே B ≈ {B}°, C ≈ {C}°. மூன்று கோணங்களின் கூடுதல் இன்னும் 180°.",
  "t3.lake":"கேளுங்கள்: அளவையாளர் நீரைக் கடப்பதில்லை. அவர் உலர்ந்த நிலத்தில் எந்த இரு நீளங்களையும் எந்தக் கோணத்தையும் அளந்தார்?",
  "t3.ships":"கேளுங்கள்: பாதைகளுக்கு இடையிலான கோணம் 90° ஆக இருந்தால் எந்த விதி போதும்? (பித்தாகரஸ்: cos 90° = 0 உடன் கோசைன் விதி.)",
  "t3.plot":"கேளுங்கள்: முழு நிலத்துக்கும் எவ்வளவு வேலி தேவை? (b + c + a.) அதன் பரப்பு ½ bc sin A.",
  "t3.cricket":"கேளுங்கள்: B-இல் உள்ள களத்தடுப்பாளர் C-க்கு எறிகிறார்: {a} m. மட்டையாளரிடம் கோணம் பெரிதானால் எறிதல் நீளுமா, குறையுமா?",
  "t4":"சரிபாருங்கள்: எந்தப் பக்கமும் மற்ற இரண்டின் கூடுதலைவிடச் சிறியது. இங்கே a = {a} m < b + c = {s} m. அளவையாளர், விமானிகள், கடலோடிகள் தினமும் இந்த விதிகளைப் பயன்படுத்துகின்றனர்.",
  "q1":"பலகையில்: b = {b} m, c = {c} m, கோணம் A = {A}°. {la} (பக்கம் a), கோணம் B காண்க.",
  "q2":"ஒரு முக்கோணத்தில் A = {A}°, B = {B}°, a = {a} m. சைன் விதியால் b காண்க.",
  "q3":"ஒரு முக்கோணத்தின் பக்கங்கள் {x} m, {y} m, {z} m. {y} m பக்கத்துக்கு எதிரான கோணம் θ காண்க.",
  "s3a":"கோணத்துக்கான கோசைன் விதி: cos θ = (θ-க்கு அருகிலுள்ள பக்கங்களின் வர்க்கக் கூடுதல் − எதிர்ப் பக்கத்தின் வர்க்கம்) ÷ (2 × அருகிலுள்ள பக்கங்களின் பெருக்கம்).",
  "q4":"ஒரு முக்கோணத் தோட்டத்தின் இரு பக்கங்கள் {a} m, {b} m; அவற்றுக்கு இடையே {C}° கோணம். அதன் பரப்பு காண்க."
 },
 kn:{
   "sw.ex_lake":"ಒಬ್ಬ ಸರ್ವೇಯರ್ ಒಣ ನೆಲದ ಮೇಲೆ ನಿಂತಿದ್ದಾಳೆ. ಕೆರೆಯ ಒಂದು ತುದಿ {b} m (ಮೀಟರ್) ದೂರ, ಇನ್ನೊಂದು ತುದಿ {c} m, ಅವುಗಳ ನಡುವಿನ ಕೋನ {A}° (ಡಿಗ್ರಿ). ಕೆರೆ ಎಷ್ಟು ಅಗಲ?","sw.ex_ships":"ಎರಡು ಹಡಗುಗಳು ಬಂದರಿನಿಂದ ಹೊರಡುತ್ತವೆ. ಒಂದು {b} m (ಮೀಟರ್) ದೂರ, ಇನ್ನೊಂದು {c} m, ಅವುಗಳ ಮಾರ್ಗಗಳ ನಡುವೆ {A}° (ಡಿಗ್ರಿ). ಅವು ಪರಸ್ಪರ ಎಷ್ಟು ದೂರ?","sw.ex_plot":"ತ್ರಿಕೋನಾಕಾರದ ನಿವೇಶನದ ಎರಡು ಬೇಲಿಗಳು {b} m (ಮೀಟರ್) ಮತ್ತು {c} m ಉದ್ದ, ಅವು {A}° (ಡಿಗ್ರಿ) ಯಲ್ಲಿ ಸೇರುತ್ತವೆ. ಮೂರನೇ ಬೇಲಿ ಎಷ್ಟು ಉದ್ದ?","sw.ex_cricket":"ಬ್ಯಾಟರ್‌ನಿಂದ ಒಬ್ಬ ಫೀಲ್ಡರ್ {b} m (ಮೀಟರ್) ದೂರ, ಇನ್ನೊಬ್ಬ {c} m, ನಡುವೆ {A}° (ಡಿಗ್ರಿ). ಫೀಲ್ಡರ್‌ಗಳ ನಡುವಿನ ಎಸೆತ ಎಷ್ಟು ಉದ್ದ?","sw.ex_other":"ಎರಡು ಬಾಹುಗಳು {b} m ಮತ್ತು {c} m, ನಡುವೆ {A}°.","sw.idea":"<b>ಕೊಸೈನ್ ನಿಯಮ</b> ಎರಡು ಬಾಹುಗಳು ಮತ್ತು ಅವುಗಳ ನಡುವಿನ ಕೋನದಿಂದ <b>ಯಾವುದೇ</b> ತ್ರಿಕೋನದ ಮೂರನೇ ಬಾಹುವನ್ನು ಕೊಡುತ್ತದೆ. ಇದು ಪೈಥಾಗೊರಸ್ ಜೊತೆಗೆ cos (ಕ್ಯಾಲ್ಕುಲೇಟರ್ ಕೋನಕ್ಕೆ ಕೊಡುವ ಸಂಖ್ಯೆ) ಬಳಸುವ ತಿದ್ದುಪಡಿ.","sw.sq":"ಮೂರನೇ ಬಾಹುವಿನ ವರ್ಗ: {b2} + {c2} − {bc} × {cs} ≈ {a2}.","sw.sqNeg":"ಮೂರನೇ ಬಾಹುವಿನ ವರ್ಗ: {b2} + {c2} − {bc} × {cs} ≈ {a2} (ಅಗಲ ಕೋನಕ್ಕೆ cos 0 ಕ್ಕಿಂತ ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಇದು ಕೂಡುತ್ತದೆ).","sw.root":"ಅದರ ವರ್ಗಮೂಲ (ತನ್ನನ್ನು ತಾನೇ ಗುಣಿಸಿದರೆ ಇದನ್ನು ಕೊಡುವ ಸಂಖ್ಯೆ): <b>{a} m</b>.","sw.rootAbout":"ಅದರ ವರ್ಗಮೂಲ (ತನ್ನನ್ನು ತಾನೇ ಗುಣಿಸಿದರೆ ಇದನ್ನು ಕೊಡುವ ಸಂಖ್ಯೆ): ಸುಮಾರು <b>{a} m</b>.","sw.sine":"ನಂತರ <b>ಸೈನ್ ನಿಯಮ</b> ಉಳಿದ ಕೋನಗಳನ್ನು ಕಂಡುಹಿಡಿಯುತ್ತದೆ: B ≈ {B}° ಮತ್ತು C ≈ {C}°. ಪರಿಶೀಲಿಸು: {A} + {B} + {C} {eq} 180°.","sw.try":"ಮಾಡಿ ನೋಡು: ಕೋನ A ಅಗಲಗೊಳಿಸು. ಮೂರನೇ ಬಾಹು ಉದ್ದವಾಗುತ್ತದೆ; 90° ಯಲ್ಲಿ ನಿಯಮ ಸರಳ ಪೈಥಾಗೊರಸ್ ಆಗುತ್ತದೆ.",
  "g1":"ನಿಯಮಗಳು ಏಕೆ ಸರಿ: C ಯಿಂದ AB ಗೆ ಲಂಬ h ಎಳೆಯಿರಿ. ಎರಡು ಲಂಬಕೋನ ತ್ರಿಭುಜಗಳಲ್ಲಿ h = b sin A ಮತ್ತು h = a sin B, ಆದ್ದರಿಂದ a ÷ sin A = b ÷ sin B (ಸೈನ್ ನಿಯಮ). ಅದೇ ತ್ರಿಭುಜಗಳಲ್ಲಿ ಪೈಥಾಗರಸ್‌ನಿಂದ a² = (c − b cos A)² + (b sin A)² = b² + c² − 2bc cos A (ಕೊಸೈನ್ ನಿಯಮ).","qp":"ತ್ರಿಭುಜ ಯಲ್ಲಿ b = {b}, A = {A}° ಮತ್ತು a = {a}. C ಯಿಂದ ಲಂಬ h ಎಳೆಯಿರಿ. h ಕಂಡುಹಿಡಿದು, h = a sin B ಬಳಸಿ ಕೋನ B (ಲಘು) ಕಂಡುಹಿಡಿಯಿರಿ.","sp1":"ಎರಡೂ ಅಭಿವ್ಯಕ್ತಿಗಳು ಅದೇ h: ಇದೇ a ÷ sin A = b ÷ sin B ಯ ಸಾಧನೆ",
  "name":"ಸೈನ್ ಮತ್ತು ಕೊಸೈನ್ ನಿಯಮಗಳು","fsub":"ಯಾವುದೇ ತ್ರಿಕೋನದಲ್ಲಿ: a ÷ sin A = b ÷ sin B = c ÷ sin C (ಸೈನ್ ನಿಯಮ); a² = b² + c² − 2bc cos A (ಕೊಸೈನ್ ನಿಯಮ)",
  "idea":"ಎರಡು ಬಾಹುಗಳು ಮತ್ತು ಅವುಗಳ ನಡುವಿನ ಕೋನ ತಿಳಿದರೆ ಕೊಸೈನ್ ನಿಯಮ ಮೂರನೇ ಬಾಹುವನ್ನು ನೀಡುತ್ತದೆ; ನಂತರ ಸೈನ್ ನಿಯಮ ಉಳಿದ ಕೋನಗಳನ್ನು ನೀಡುತ್ತದೆ. ಲಂಬಕೋನ ಬೇಕಿಲ್ಲ.",
  "p.b":"ಬಾಹು b (A ಯಿಂದ C)","p.c":"ಬಾಹು c (A ಯಿಂದ B)","p.A":"ಕೋನ A",
  "ex.lake":"🏞️ ಕೆರೆಯ ಅಗಲ","ex.ships":"🚢 ಬಂದರಿನಿಂದ ಎರಡು ಹಡಗುಗಳು","ex.plot":"🌾 ತ್ರಿಕೋನಾಕಾರದ ಜಮೀನು","ex.cricket":"🏏 ಕ್ರಿಕೆಟ್ ಮೈದಾನದಲ್ಲಿ ಕ್ಷೇತ್ರರಕ್ಷಕರು",
  "lake.lb":"ಒಂದು ತುದಿಗೆ","lake.lc":"ಇನ್ನೊಂದು ತುದಿಗೆ","lake.la":"ಕೆರೆಯ ಅಗಲ",
  "ships.lb":"ಬಂದರಿನಿಂದ ಹಡಗು 1","ships.lc":"ಬಂದರಿನಿಂದ ಹಡಗು 2","ships.la":"ಹಡಗುಗಳ ನಡುವಿನ ದೂರ",
  "plot.lb":"ಮೊದಲ ಬೇಲಿ","plot.lc":"ಎರಡನೇ ಬೇಲಿ","plot.la":"ಮೂರನೇ ಬೇಲಿ",
  "cricket.lb":"ಬ್ಯಾಟರ್‌ನಿಂದ ಕ್ಷೇತ್ರರಕ್ಷಕ 1","cricket.lc":"ಬ್ಯಾಟರ್‌ನಿಂದ ಕ್ಷೇತ್ರರಕ್ಷಕ 2","cricket.la":"ಕ್ಷೇತ್ರರಕ್ಷಕರ ನಡುವಿನ ಎಸೆತ",
  "v.A":"A ಯಲ್ಲಿ ಕೋನ","v.B":"B ಯಲ್ಲಿ ಕೋನ","v.C":"C ಯಲ್ಲಿ ಕೋನ","v.area":"ವಿಸ್ತೀರ್ಣ",
  "t1":"ಎರಡು ಬಾಹುಗಳು b = {b} m, c = {c} m, ನಡುವೆ A = {A}°: ಕೊಸೈನ್ ನಿಯಮ {la} ನೀಡುತ್ತದೆ, a = {a} m.",
  "t2":"ನಂತರ ಸೈನ್ ನಿಯಮ: ಪ್ರತಿ ಬಾಹುವಿಗೂ a ÷ sin A = {k} m, ಆದ್ದರಿಂದ B ≈ {B}°, C ≈ {C}°. ಮೂರು ಕೋನಗಳ ಮೊತ್ತ ಈಗಲೂ 180°.",
  "t3.lake":"ಕೇಳಿ: ಸರ್ವೇಯರ್ ನೀರನ್ನು ದಾಟುವುದಿಲ್ಲ. ಆಕೆ ಒಣ ನೆಲದ ಮೇಲೆ ಯಾವ ಎರಡು ಉದ್ದಗಳು ಮತ್ತು ಯಾವ ಕೋನವನ್ನು ಅಳೆದಳು?",
  "t3.ships":"ಕೇಳಿ: ಮಾರ್ಗಗಳ ನಡುವಿನ ಕೋನ 90° ಆಗಿದ್ದರೆ ಯಾವ ನಿಯಮ ಸಾಕು? (ಪೈಥಾಗೊರಸ್: cos 90° = 0 ಜೊತೆ ಕೊಸೈನ್ ನಿಯಮ.)",
  "t3.plot":"ಕೇಳಿ: ಇಡೀ ಜಮೀನಿಗೆ ಎಷ್ಟು ಬೇಲಿ ಬೇಕು? (b + c + a.) ಅದರ ವಿಸ್ತೀರ್ಣ ½ bc sin A.",
  "t3.cricket":"ಕೇಳಿ: B ಯಲ್ಲಿರುವ ಕ್ಷೇತ್ರರಕ್ಷಕ C ಗೆ ಎಸೆಯುತ್ತಾನೆ: {a} m. ಬ್ಯಾಟರ್ ಬಳಿ ಕೋನ ದೊಡ್ಡದಾದರೆ ಎಸೆತ ಉದ್ದವಾಗುತ್ತದೆಯೇ, ಗಿಡ್ಡವಾಗುತ್ತದೆಯೇ?",
  "t4":"ಪರಿಶೀಲಿಸಿ: ಯಾವುದೇ ಬಾಹು ಉಳಿದ ಎರಡರ ಮೊತ್ತಕ್ಕಿಂತ ಚಿಕ್ಕದು. ಇಲ್ಲಿ a = {a} m < b + c = {s} m. ಸರ್ವೇಯರ್‌ಗಳು, ಪೈಲಟ್‌ಗಳು, ನಾವಿಕರು ಪ್ರತಿದಿನ ಈ ನಿಯಮಗಳನ್ನು ಬಳಸುತ್ತಾರೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: b = {b} m, c = {c} m, ಕೋನ A = {A}°. {la} (ಬಾಹು a) ಮತ್ತು ಕೋನ B ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"ಒಂದು ತ್ರಿಕೋನದಲ್ಲಿ A = {A}°, B = {B}°, a = {a} m. ಸೈನ್ ನಿಯಮದಿಂದ b ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"ಒಂದು ತ್ರಿಕೋನದ ಬಾಹುಗಳು {x} m, {y} m, {z} m. {y} m ಬಾಹುವಿನ ಎದುರಿನ ಕೋನ θ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s3a":"ಕೋನಕ್ಕಾಗಿ ಕೊಸೈನ್ ನಿಯಮ: cos θ = (θ ಪಕ್ಕದ ಬಾಹುಗಳ ವರ್ಗಗಳ ಮೊತ್ತ − ಎದುರಿನ ಬಾಹುವಿನ ವರ್ಗ) ÷ (2 × ಪಕ್ಕದ ಬಾಹುಗಳ ಗುಣಲಬ್ಧ).",
  "q4":"ಒಂದು ತ್ರಿಕೋನಾಕಾರದ ತೋಟದ ಎರಡು ಬಾಹುಗಳು {a} m ಮತ್ತು {b} m, ಅವುಗಳ ನಡುವೆ {C}° ಕೋನ. ಅದರ ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯಿರಿ."
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example, param = "double the …" words, srw = route-boost words
kw:{
  en:{law:["sine rule","cosine rule","law of sines","law of cosines","included angle","non-right","oblique triangle"],
    ex:{lake:["lake","pond","surveyor","surveying"],ships:["ship","harbour","harbor","port","navigat"],plot:["land plot","plot","fence"],cricket:["cricket","fielder","batter"]},
    param:{b:["side"],A:["angle"]},
    srw:["included angle","non-right triangle","oblique triangle"]},
  es:{law:["ley de senos","ley de cosenos","ley del seno","ley del coseno","teorema del seno","teorema del coseno","ángulo comprendido"],
    ex:{lake:["lago","laguna","topógraf"],ships:["barco","puerto","naveg"],plot:["terreno","parcela","cerca"],cricket:["críquet","cricket","fildeador","bateador"]},
    param:{b:["lado"],A:["ángulo"]},
    srw:["ley de senos","ley de cosenos","ley del seno","ley del coseno","teorema del seno","teorema del coseno","ángulo comprendido"]},
  hi:{law:["ज्या नियम","कोज्या नियम","साइन नियम","कोसाइन नियम"],
    ex:{lake:["झील","तालाब","सर्वेक्षण"],ships:["जहाज़","जहाज","बंदरगाह"],plot:["भूखंड","बाड़","ज़मीन"],cricket:["क्रिकेट","क्षेत्ररक्षक","बल्लेबाज़"]},
    param:{b:["भुजा"],A:["कोण"]},
    srw:["ज्या नियम","कोज्या नियम","साइन नियम","कोसाइन नियम"]},
  te:{law:["సైన్ సూత్రం","కొసైన్ సూత్రం","సైన్ నియమం","కొసైన్ నియమం"],
    ex:{lake:["చెరువు","సరస్సు","సర్వే"],ships:["ఓడ","రేవు","నౌక"],plot:["స్థలం","కంచె"],cricket:["క్రికెట్","ఫీల్డర్","బ్యాటర్"]},
    param:{b:["భుజం"],A:["కోణం"]},
    srw:["సైన్ సూత్రం","కొసైన్ సూత్రం","సైన్ నియమం","కొసైన్ నియమం"]},
  ta:{law:["சைன் விதி","கோசைன் விதி","இடைக்கோணம்"],
    ex:{lake:["ஏரி","குளம்","அளவை"],ships:["கப்பல்","துறைமுக"],plot:["நிலம்","வேலி"],cricket:["கிரிக்கெட்","களத்தடுப்பாளர்","மட்டையாளர்"]},
    param:{b:["பக்கம்"],A:["கோணம்"]},
    srw:["சைன் விதி","கோசைன் விதி","இடைக்கோணம்"]},
  kn:{law:["ಸೈನ್ ನಿಯಮ","ಕೊಸೈನ್ ನಿಯಮ"],
    ex:{lake:["ಕೆರೆ","ಸರೋವರ","ಸರ್ವೇ"],ships:["ಹಡಗು","ಬಂದರು","ಬಂದರಿನ"],plot:["ಜಮೀನು","ಬೇಲಿ","ನಿವೇಶನ"],cricket:["ಕ್ರಿಕೆಟ್","ಕ್ಷೇತ್ರರಕ್ಷಕ","ಬ್ಯಾಟರ್"]},
    param:{b:["ಬಾಹು"],A:["ಕೋನ"]},
    srw:["ಸೈನ್ ನಿಯಮ","ಕೊಸೈನ್ ನಿಯಮ"]}
}
});
})(window.TB);
