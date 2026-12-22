// Trigonometry: Heights & Distances — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt
// parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='trig', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
// the three sides from the angle and the one known side: h = height (opposite), d = distance (adjacent), l = slant side (hypotenuse)
const sides=(p,ex)=>{ const a=p.th*RAD, s=Math.sin(a), c=Math.cos(a), t=Math.tan(a);
  if(ex.know==='adj') return {d:p.s,h:p.s*t,l:p.s/c,s,c,t};
  if(ex.know==='hyp') return {l:p.s,h:p.s*s,d:p.s*c,s,c,t};
  return {h:p.s,l:p.s/s,d:p.s/t,s,c,t}; };
const TANS={30:'1/√3 ≈ 0.577',45:'1',60:'√3 ≈ 1.732'};
TB.topic({
id:ID, subj:'math', ord:6, short:"tan θ = h ÷ d",
hint:["angle","length"],
formula:'tan θ = h ÷ d',
params:{ th:{l:'p.th',u:'°',min:5,max:85,step:1,kind:'angle'}, s:{l:'p.s',u:'m',min:0.5,max:200,step:0.5,kind:'length'} },
examples:[
  {id:'tree',set:{th:60,s:5},know:'adj'},
  {id:'ladder',set:{th:60,s:6},know:'hyp'},
  {id:'kite',set:{th:55,s:80},know:'hyp'},
  {id:'ramp',set:{th:15,s:1.2},know:'opp'}
],
calc(p){ const a=p.th*RAD; return {sin:Math.sin(a),cos:Math.cos(a),tan:Math.tan(a)}; },
vals(p,r,ex){ const S=sides(p,ex), g=' ('+tx('v.given')+')', k=ex.know;
  return [['θ',fmt(p.th)+'°'],['sin θ',fmt(S.s,3)],['cos θ',fmt(S.c,3)],['tan θ',fmt(S.t,3)],
    [exT(this,ex,'lh')+' h'+(k==='opp'?g:''),fmt(S.h)+' m'],[exT(this,ex,'ld')+' d'+(k==='adj'?g:''),fmt(S.d)+' m'],[exT(this,ex,'ll')+' l'+(k==='hyp'?g:''),fmt(S.l)+' m']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], S=sides(p,ex), k=ex.know, th=fmt(p.th), N=v=>+String(fmt(v)).replace(/,/g,''), N3=v=>+fmt(v,3), Q=(x,res)=>Math.abs(x-N(res))<1e-9*Math.max(1,Math.abs(x))?'=':'≈', T=(key,v)=>tx('sw.'+key,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const h=fmt(S.h), d=fmt(S.d), l=fmt(S.l), sn=fmt(S.s,3), cs=fmt(S.c,3), tn=fmt(S.t,3);
  out.push(T('q.'+ex.id,{d,l,h,th}));
  out.push(T('idea'));
  if(k==='adj') out.push(T('adj',{th,tn,d,e:Q(N(S.d)*N3(S.t),S.h),h}));
  else if(k==='hyp') out.push(T('hyp',{th,sn,cs,l,e1:Q(N(S.l)*N3(S.s),S.h),h,e2:Q(N(S.l)*N3(S.c),S.d),d}));
  else out.push(T('opp',{th,sn,h,e:Q(N(S.h)/N3(S.s),S.l),l,d}));
  out.push(T('check',{h,d,L:fmt(S.l*S.l),l}));
  out.push(T('try.'+ex.id));
  return out; },
talk(p,r,ex){ const S=sides(p,ex), v={th:fmt(p.th),h:fmt(S.h),d:fmt(S.d),l:fmt(S.l),sin:fmt(S.s,3),tan:fmt(S.t,3)};
  return [tx('t1.'+ex.know,v),tx('t2',{h2:fmt(S.h*S.h),d2:fmt(S.d*S.d),l2:fmt(S.l*S.l)}),tx('t3.'+ex.id,{th:fmt(p.th),d:fmt(S.d),l5:fmt(S.h/Math.sin(5*RAD))}),tx('t4'),tx('t5'),tx('t6',{th:fmt(p.th),sin:fmt(S.s,3),cos:fmt(S.c,3),tan:fmt(S.t,3)})]; },
draw(c,W,H,p,r,t,ex){
  const S=sides(p,ex), ph=t>=999?1:(t%8)/8, k=clamp((ph-0.15)/0.4,0,1), done=k>=1, kn=ex.know;
  const dir=ex.id==='tree'?-1:1, gy=455, sc=Math.min(470/S.d,320/S.h), D=S.d*sc, Hh=S.h*sc, mid=330;
  const A=[mid-dir*D/2,gy], B=[mid+dir*D/2,gy], C=[B[0],gy-Hh];
  // sky and ground
  if(ex.id==='kite'||ex.id==='tree') sky(c,W,H); else sky(c,W,H,THEME.sky,THEME.sky);
  c.fillStyle=ex.id==='ramp'?'#8d8d8d':'#6aa84f'; c.fillRect(0,gy,W,H-gy);
  c.save();
  const ang=Math.atan2(C[1]-A[1],C[0]-A[0]), ux=Math.cos(ang), uy=Math.sin(ang), L=Math.hypot(C[0]-A[0],C[1]-A[1]);
  if(ex.id==='tree'){
    c.fillStyle='rgba(0,0,0,0.35)'; c.fillRect(Math.min(A[0],B[0]),gy+2,D,10);                                   // shadow on the ground
    c.fillStyle='#7b4a22'; c.fillRect(B[0]-Math.max(3,Hh*0.04),C[1]+Hh*0.25,2*Math.max(3,Hh*0.04),Hh*0.75);        // trunk
    c.fillStyle='#2e8b3e'; c.beginPath(); c.arc(B[0],C[1]+Hh*0.2,Math.max(8,Math.min(Hh*0.25,90)),0,7); c.fill();
    const sx=clamp(C[0]+ux*90,30,600), sy=clamp(C[1]+uy*90,30,430);                                              // the sun, further along the ray
    c.fillStyle='#ffd23f'; c.beginPath(); c.arc(sx,sy,22,0,7); c.fill();
    c.strokeStyle='rgba(255,210,63,0.8)'; c.lineWidth=2; c.setLineDash([8,8]); c.lineDashOffset=-t*40; c.beginPath(); c.moveTo(sx,sy); c.lineTo(A[0],A[1]); c.stroke(); c.setLineDash([]); c.lineDashOffset=0;
  } else if(ex.id==='ladder'){
    c.fillStyle='#b5651d'; c.fillRect(B[0],Math.max(C[1]-50,20),36,gy-Math.max(C[1]-50,20));
    c.strokeStyle='#e0c068'; c.lineWidth=7; c.beginPath(); c.moveTo(...A); c.lineTo(...C); c.stroke();
    const f=(t*0.12)%1; person(c,A[0]+(C[0]-A[0])*f,A[1]+(C[1]-A[1])*f,0.45,'#ffd166');
  } else if(ex.id==='kite'){
    const wob=Math.sin(t*2)*3; person(c,A[0]-18,A[1],0.55,'#ffd166');
    c.save(); c.translate(C[0]+wob,C[1]); c.rotate(0.3); c.fillStyle='#e53935'; c.beginPath(); c.moveTo(0,-26); c.lineTo(18,0); c.lineTo(0,30); c.lineTo(-18,0); c.closePath(); c.fill(); c.restore();
    c.strokeStyle='#ffb347'; c.beginPath(); c.moveTo(C[0]+wob,C[1]+30); for(let i=1;i<6;i++) c.lineTo(C[0]+wob+Math.sin(t*3+i)*8,C[1]+30+i*12); c.stroke();
  } else {
    c.fillStyle='#9e9e9e'; c.fillRect(B[0],C[1],170,Hh); c.fillStyle='#616161'; c.fillRect(B[0]+30,C[1]-Math.min(60,Hh*0.6),110,Math.min(60,Hh*0.6)); // building + dock door
    c.fillStyle='#bdbdbd'; c.beginPath(); c.moveTo(...A); c.lineTo(...B); c.lineTo(...C); c.closePath(); c.fill();
    const f=(t*0.15)%1, bx=A[0]+(C[0]-A[0])*f, by=A[1]+(C[1]-A[1])*f; c.save(); c.translate(bx,by); c.rotate(ang); c.fillStyle='#c8873a'; c.fillRect(-14,-22,28,22); c.restore();
  }
  // the right triangle
  c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(...A); c.lineTo(...B); c.lineTo(...C); c.closePath(); c.stroke();
  const q=Math.min(16,D/3,Hh/3); c.lineWidth=2; c.strokeRect(dir>0?B[0]-q:B[0],B[1]-q,q,q);
  const a0=dir>0?0:-Math.PI; c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); c.arc(A[0],A[1],46,Math.min(a0,ang),Math.max(a0,ang)); c.stroke();
  if(p.th<30) label(c,'θ = '+fmt(p.th)+'°',A[0]-dir*6,gy+30,THEME.gold,17,dir>0?'right':'left'); else label(c,'θ = '+fmt(p.th)+'°',A[0]+dir*80,A[1]-22,THEME.gold,17);
  const show=(key,v)=>kn===key||done?fmt(v)+' m':'?';
  label(c,'d = '+show('adj',S.d),(A[0]+B[0])/2,gy+30,kn==='adj'?THEME.vel:THEME.force);
  label(c,exT(this,ex,'ld'),(A[0]+B[0])/2,gy+60,THEME.muted,14);
  label(c,'h = '+show('opp',S.h),B[0]+dir*16,(B[1]+C[1])/2,kn==='opp'?THEME.vel:THEME.force,17,dir>0?'left':'right');
  const mx=(A[0]+C[0])/2, my=(A[1]+C[1])/2, vx=mx-B[0], vy=my-B[1], vl=Math.hypot(vx,vy)||1;
  label(c,'l = '+show('hyp',S.l),mx+vx/vl*30,my+vy/vl*30,kn==='hyp'?THEME.vel:THEME.force);
  const R=kn==='adj'?['tan θ = h ÷ d',`h = d × tan θ = ${fmt(S.d)} × ${fmt(S.t,3)}`,`h = ${done?fmt(S.h)+' m':'…'}`]
    :kn==='hyp'?['sin θ = h ÷ l',`h = l × sin θ = ${done?fmt(S.h)+' m':'…'}`,`d = l × cos θ = ${done?fmt(S.d)+' m':'…'}`]
    :['sin θ = h ÷ l',`l = h ÷ sin θ = ${done?fmt(S.l)+' m':'…'}`,`d = h ÷ tan θ = ${done?fmt(S.d)+' m':'…'}`];
  readout(c,R,W-320,24);
  readout(c,['θ:  0°   30°   45°   60°   90°','sin:  0   ½   1/√2   √3/2   1','cos:  1   √3/2   1/√2   ½   0','tan:  0   1/√3   1   √3   —'],W-330,404);
  c.restore();
},
problems(p,r,ex){ const S=sides(p,ex), th=fmt(p.th); let cur;
  if(ex.know==='adj') cur={from:true,q:tx('q1.tree',{d:fmt(S.d),th}),steps:['tan θ = h ÷ d → h = d × tan θ',`h = ${fmt(S.d)} × tan ${th}° = ${fmt(S.d)} × ${fmt(S.t,3)} = ${fmt(S.h)} m`],ans:`h = ${fmt(S.h)} m`};
  else if(ex.know==='hyp') cur={from:true,q:tx('q1.'+ex.id,{l:fmt(S.l),th}),steps:['sin θ = h ÷ l → h = l × sin θ',`h = ${fmt(S.l)} × ${fmt(S.s,3)} = ${fmt(S.h)} m`,`d = l × cos θ = ${fmt(S.l)} × ${fmt(S.c,3)} = ${fmt(S.d)} m`],ans:`h = ${fmt(S.h)} m, d = ${fmt(S.d)} m`};
  else cur={from:true,q:tx('q1.ramp',{h:fmt(S.h),th}),steps:['sin θ = h ÷ l → l = h ÷ sin θ',`l = ${fmt(S.h)} ÷ ${fmt(S.s,3)} = ${fmt(S.l)} m`,`d = h ÷ tan θ = ${fmt(S.h)} ÷ ${fmt(S.t,3)} = ${fmt(S.d)} m`],ans:`l = ${fmt(S.l)} m, d = ${fmt(S.d)} m`};
  const a2=pick([30,45,60]), d2=pick([10,20,30]), h2=d2*Math.tan(a2*RAD);
  const q2={q:tx('q2',{d:d2,th:a2}),steps:['tan θ = h ÷ d → h = d × tan θ',`h = ${d2} × ${TANS[a2]} ≈ ${fmt(h2)} m`],ans:`h ≈ ${fmt(h2)} m`};
  const a3=pick([30,45,60]), h3=pick([20,30,50]), d3=h3/Math.tan(a3*RAD);
  const q3={q:tx('q3',{h:h3,th:a3}),steps:[tx('s3a'),`d = h ÷ tan θ = ${h3} ÷ ${TANS[a3]} ≈ ${fmt(d3)} m`],ans:`d ≈ ${fmt(d3)} m`};
  const h4=pick([3,5,8,10]), d4=pick([4,6,8,12]), a4=Math.atan(h4/d4)/RAD;
  const q4={q:tx('q4',{h:h4,d:d4}),steps:['tan θ = h ÷ d',`tan θ = ${h4} ÷ ${d4} = ${fmt(h4/d4,3)}`,`θ = tan⁻¹(${fmt(h4/d4,3)}) ≈ ${fmt(a4,1)}°`],ans:`θ ≈ ${fmt(a4,1)}°`};
  const E5=pick([['sin 30° + cos 60°','½ + ½','1'],['sin² 45° + cos² 45°','½ + ½','1'],['tan 45° × sin 60°','1 × √3/2','√3/2 ≈ 0.866'],['2 sin 30° cos 30°','2 × ½ × √3/2','√3/2 ≈ 0.866'],['tan² 60° − 1','3 − 1','2'],['cos 0° + sin 90°','1 + 1','2']]);
  const q5={q:tx('q5',{e:E5[0]}),steps:[tx('s5'),E5[0]+' = '+E5[1]],ans:E5[2]};
  const k6=pick([2,3,5,10]);
  const q6={q:tx('q6',{k:k6}),steps:[tx('s6'),'sin θ = (k·h) ÷ (k·l) = h ÷ l'],ans:tx('a6')};
  return [cur,q2,q3,q4,q5,q6]; },
parse(q,nums,setP,x){ const ex=x.ex;
  const an=x.byKind('angle'); if(an[0]){ setP('th',an[0].v); }
  const ls=x.byKind('length'); if(ls[0]){ const v=ls[0].v*ls[0].f; const nm=ex.know==='adj'?'ld':ex.know==='hyp'?'ll':'lh'; setP('s',v,exT(this,ex,nm)+' = '+fmt(v)+' m'); } },
// prompts that must route here: [language, prompt, example id, expected slider values] (run in order by teachtopic.js)
tests:[
  ["en","a tree casts a 5 m shadow when the sun is 60° high","tree",{"th":60,"s":5}],
  ["en","6 m ladder leaning on a wall at 70° to the ground","ladder",{"th":70,"s":6}],
  ["en","kite string 80 m long at 55° to the ground","kite",{"th":55,"s":80}],
  ["en","loading ramp from a building: rise 1.2 m at 15°","ramp",{"th":15,"s":1.2}],
  ["es","árbol con sombra de 8 m y el sol a 45°","tree",{"th":45,"s":8}],
  ["hi","6 मीटर की सीढ़ी दीवार से टिकी, ज़मीन से 65° का कोण","ladder",{"th":65,"s":6}],
  ["te","చెట్టు నీడ 5 మీటర్లు, సూర్యుని ఊర్ధ్వ కోణం 60 డిగ్రీలు","tree",{"th":60,"s":5}],
  ["ta","பட்ட நூல் 80 மீட்டர், தரையுடன் 55° கோணம்","kite",{"th":55,"s":80}],
  ["kn","ಕಟ್ಟಡದಿಂದ ಇಳಿಜಾರು: ಎತ್ತರ 1.5 ಮೀಟರ್, ಕೋನ 12°","ramp",{"th":12,"s":1.5}]
],
// every string, by language; keys are written without the "trig." prefix
i18n:{
 en:{
   "sw.q.tree":"A tree casts a shadow {d} m long on flat ground. The sun is {th}° (degrees) up from flat ground: the angle of elevation. How tall is the tree?","sw.q.ladder":"A ladder {l} m long leans on a wall, making {th}° (degrees) with the ground. How high does it reach?","sw.q.kite":"A kite flies on a string {l} m long, at {th}° (degrees) to the ground. How high is the kite?","sw.q.ramp":"A ramp must climb {h} m and slopes at {th}° (degrees) from the ground. How long is the ramp?","sw.idea":"Ground, height and slant make a <b>right-angled triangle</b>. All such triangles with the same angle are scaled copies, so their sides keep the same <b>ratios</b>. A calculator gives them: tan = height ÷ ground, sin = height ÷ slant, cos = ground ÷ slant.","sw.adj":"At {th}°, tan = {tn}. Height = ground × tan: {d} × {tn} {e} <b>{h} m</b>.","sw.hyp":"At {th}°, sin = {sn} and cos = {cs}. Height = slant × sin: {l} × {sn} {e1} <b>{h} m</b>. Ground = {l} × {cs} {e2} {d} m.","sw.opp":"At {th}°, sin = {sn}. Slant = height ÷ sin: {h} ÷ {sn} {e} <b>{l} m</b>. Along the ground it runs {d} m.","sw.check":"Check (² means times itself): {h}² + {d}² ≈ {L} ≈ {l}², as the right-triangle rule says. ✓","sw.try.tree":"Try it: raise the angle (the sun climbs) and watch the tree's pink height grow for the same blue shadow.","sw.try.ladder":"Try it: make the angle steeper and watch the pink height grow while the foot moves closer to the wall.","sw.try.kite":"Try it: let out more string (known length) and watch the pink height grow in step.","sw.try.ramp":"Try it: lower the angle toward 5° (a safe wheelchair slope) and watch the pink ramp length grow.",
  "name":"Trigonometry: Heights & Distances",
  "fsub":"h = height (opposite side), d = distance (adjacent side), l = slant side;  sin θ = h ÷ l,  cos θ = d ÷ l",
  "idea":"Measure one length and one angle, and the trigonometric ratios give the lengths you cannot reach.",
  "p.th":"θ: angle of elevation","p.s":"known length",
  "ex.tree":"🌳 Tree height from its shadow","ex.ladder":"🪜 Ladder angle","ex.kite":"🪁 Kite string","ex.ramp":"🏭 Ramp from a building",
  "tree.lh":"tree height","tree.ld":"shadow","tree.ll":"sun ray",
  "ladder.lh":"height up the wall","ladder.ld":"foot from the wall","ladder.ll":"ladder",
  "kite.lh":"kite height","kite.ld":"distance along the ground","kite.ll":"string",
  "ramp.lh":"rise (floor height)","ramp.ld":"run along the ground","ramp.ll":"ramp length",
  "v.given":"given",
  "t1.adj":"Given d = {d} m and θ = {th}°: tan θ = h ÷ d, so h = d × tan θ = {d} × {tan} = {h} m.",
  "t1.hyp":"Given l = {l} m and θ = {th}°: sin θ = h ÷ l, so h = l × sin θ = {l} × {sin} = {h} m; and d = l × cos θ = {d} m.",
  "t1.opp":"Given h = {h} m and θ = {th}°: sin θ = h ÷ l, so l = h ÷ sin θ = {h} ÷ {sin} = {l} m; and d = h ÷ tan θ = {d} m.",
  "t2":"Check with Pythagoras: h² + d² = {h2} + {d2} = {l2} = l².",
  "t3.tree":"Ask: as the sun climbs higher (bigger θ), does the shadow grow or shrink? (It shrinks: d = h ÷ tan θ.)",
  "t3.ladder":"Ask: safety guides suggest about 75°. At {th}° the foot is {d} m out: too flat, too steep or about right?",
  "t3.kite":"Ask: let out more string at the same {th}°: how does the height change? (In proportion: h = l × sin θ.)",
  "t3.ramp":"Ask: wheelchair ramps are kept to about 5°. How long would this ramp be at 5°? ({l5} m)",
  "t4":"The angle of elevation is measured up from the horizontal at the observer's eye; looking down gives the angle of depression. Surveyors measure it with a clinometer.",
  "q1.tree":"On the board: a tree casts a shadow {d} m long when the sun is {th}° above the horizon. How tall is the tree?",
  "q1.ladder":"On the board: a {l} m ladder leans against a wall at {th}° to the ground. How high up the wall does it reach, and how far out is its foot?",
  "q1.kite":"On the board: a kite string {l} m long makes {th}° with the ground. How high is the kite above the hand?",
  "q1.ramp":"On the board: a ramp must rise {h} m at an angle of {th}°. How long is the ramp, and how far out does it reach?",
  "q2":"From a point {d} m from the foot of a tower, the angle of elevation of its top is {th}°. Find the height of the tower.",
  "q3":"From the top of a lighthouse {h} m high, a boat is seen at an angle of depression of {th}°. How far is the boat from the lighthouse?",
  "s3a":"The angle of depression from the top equals the angle of elevation from the boat (alternate angles).",
  "q4":"A pole {h} m tall casts a shadow {d} m long. Find the angle of elevation of the sun.",
  "t5":"Learn the standard angles from the table: sin 0°, 30°, 45°, 60°, 90° = 0, ½, 1/√2, √3/2, 1; cos runs the other way; tan = sin ÷ cos (tan 90° is not defined).",
  "t6":"Every right triangle with an angle of {th}° is a scaled copy of this one (AA similarity), so its sides always have the same ratios: sin {th}° = {sin}, cos {th}° = {cos}, tan {th}° = {tan}.",
  "q5":"Without a calculator, find {e}.",
  "s5":"Use the table of standard angles",
  "q6":"A right triangle is enlarged {k} times. Does sin θ change?",
  "s6":"Every side is multiplied by the same number k",
  "a6":"No: the ratio stays the same (similar triangles)"
 },
 es:{
   "sw.q.tree":"Un árbol da una sombra de {d} m sobre suelo plano. El sol está {th}° (grados) por encima del suelo: el ángulo de elevación. ¿Qué altura tiene el árbol?","sw.q.ladder":"Una escalera de {l} m se apoya en una pared y forma {th}° (grados) con el suelo. ¿Hasta qué altura llega?","sw.q.kite":"Una cometa vuela con un hilo de {l} m, a {th}° (grados) del suelo. ¿A qué altura está la cometa?","sw.q.ramp":"Una rampa debe subir {h} m y tiene una inclinación de {th}° (grados) desde el suelo. ¿Cuánto mide la rampa?","sw.idea":"El suelo, la altura y el lado inclinado forman un <b>triángulo rectángulo</b>. Todos los triángulos así con el mismo ángulo son copias a escala, así que sus lados mantienen las mismas <b>razones</b>. Una calculadora las da: tan = altura ÷ suelo, sin = altura ÷ inclinado, cos = suelo ÷ inclinado.","sw.adj":"A {th}°, tan = {tn}. Altura = suelo × tan: {d} × {tn} {e} <b>{h} m</b>.","sw.hyp":"A {th}°, sin = {sn} y cos = {cs}. Altura = inclinado × sin: {l} × {sn} {e1} <b>{h} m</b>. Suelo = {l} × {cs} {e2} {d} m.","sw.opp":"A {th}°, sin = {sn}. Inclinado = altura ÷ sin: {h} ÷ {sn} {e} <b>{l} m</b>. Por el suelo avanza {d} m.","sw.check":"Comprueba (² significa multiplicado por sí mismo): {h}² + {d}² ≈ {L} ≈ {l}², como dice la regla del triángulo rectángulo. ✓","sw.try.tree":"Pruébalo: sube el ángulo (el sol sube) y mira cómo crece la altura rosa del árbol con la misma sombra azul.","sw.try.ladder":"Pruébalo: haz el ángulo más empinado y mira cómo crece la altura rosa mientras el pie se acerca a la pared.","sw.try.kite":"Pruébalo: suelta más hilo (largo conocido) y mira cómo la altura rosa crece al mismo ritmo.","sw.try.ramp":"Pruébalo: baja el ángulo hacia 5° (una pendiente segura para silla de ruedas) y mira cómo crece el largo rosa de la rampa.",
  "name":"Trigonometría: alturas y distancias",
  "fsub":"h = altura (cateto opuesto), d = distancia (cateto adyacente), l = lado inclinado (hipotenusa);  sin θ = h ÷ l,  cos θ = d ÷ l",
  "idea":"Mide una longitud y un ángulo: las razones trigonométricas dan las longitudes que no puedes alcanzar.",
  "p.th":"θ: ángulo de elevación","p.s":"longitud conocida",
  "ex.tree":"🌳 Altura de un árbol por su sombra","ex.ladder":"🪜 Ángulo de una escalera","ex.kite":"🪁 Hilo de una cometa","ex.ramp":"🏭 Rampa desde un edificio",
  "tree.lh":"altura del árbol","tree.ld":"sombra","tree.ll":"rayo de sol",
  "ladder.lh":"altura en la pared","ladder.ld":"pie desde la pared","ladder.ll":"escalera",
  "kite.lh":"altura de la cometa","kite.ld":"distancia en el suelo","kite.ll":"hilo",
  "ramp.lh":"altura (del piso)","ramp.ld":"avance en el suelo","ramp.ll":"largo de la rampa",
  "v.given":"dato",
  "t1.adj":"Datos d = {d} m y θ = {th}°: tan θ = h ÷ d, así que h = d × tan θ = {d} × {tan} = {h} m.",
  "t1.hyp":"Datos l = {l} m y θ = {th}°: sin θ = h ÷ l, así que h = l × sin θ = {l} × {sin} = {h} m; y d = l × cos θ = {d} m.",
  "t1.opp":"Datos h = {h} m y θ = {th}°: sin θ = h ÷ l, así que l = h ÷ sin θ = {h} ÷ {sin} = {l} m; y d = h ÷ tan θ = {d} m.",
  "t2":"Comprueba con Pitágoras: h² + d² = {h2} + {d2} = {l2} = l².",
  "t3.tree":"Pregunta: cuando el sol sube (θ mayor), ¿la sombra crece o se acorta? (Se acorta: d = h ÷ tan θ.)",
  "t3.ladder":"Pregunta: las guías de seguridad sugieren unos 75°. A {th}° el pie está a {d} m: ¿muy inclinada, muy parada o bien?",
  "t3.kite":"Pregunta: si sueltas más hilo con el mismo ángulo de {th}°, ¿cómo cambia la altura? (En proporción: h = l × sin θ.)",
  "t3.ramp":"Pregunta: las rampas para sillas de ruedas no pasan de unos 5°. ¿Qué largo tendría esta rampa a 5°? ({l5} m)",
  "t4":"El ángulo de elevación se mide hacia arriba desde la horizontal, en el ojo del observador; mirando hacia abajo se forma el ángulo de depresión. Los topógrafos lo miden con un clinómetro.",
  "q1.tree":"En la pizarra: un árbol proyecta una sombra de {d} m cuando el sol está a {th}° sobre el horizonte. ¿Qué altura tiene el árbol?",
  "q1.ladder":"En la pizarra: una escalera de {l} m se apoya en una pared formando {th}° con el suelo. ¿Qué altura alcanza en la pared y a qué distancia está su pie?",
  "q1.kite":"En la pizarra: el hilo de una cometa mide {l} m y forma {th}° con el suelo. ¿A qué altura sobre la mano está la cometa?",
  "q1.ramp":"En la pizarra: una rampa debe subir {h} m con un ángulo de {th}°. ¿Qué largo tiene la rampa y cuánto avanza sobre el suelo?",
  "q2":"Desde un punto a {d} m del pie de una torre, el ángulo de elevación de su punta es {th}°. Halla la altura de la torre.",
  "q3":"Desde lo alto de un faro de {h} m se ve un bote con un ángulo de depresión de {th}°. ¿A qué distancia del faro está el bote?",
  "s3a":"El ángulo de depresión desde arriba es igual al ángulo de elevación desde el bote (ángulos alternos).",
  "q4":"Un poste de {h} m proyecta una sombra de {d} m. Halla el ángulo de elevación del sol.",
  "t5":"Aprende los ángulos notables de la tabla: sen 0°, 30°, 45°, 60°, 90° = 0, ½, 1/√2, √3/2, 1; el coseno va al revés; tan = sen ÷ cos (tan 90° no está definida).",
  "t6":"Todo triángulo rectángulo con un ángulo de {th}° es una copia a escala de este (semejanza AA), así que sus lados guardan las mismas razones: sin {th}° = {sin}, cos {th}° = {cos}, tan {th}° = {tan}.",
  "q5":"Sin calculadora, halla {e}.",
  "s5":"Usa la tabla de ángulos notables",
  "q6":"Un triángulo rectángulo se amplía {k} veces. ¿Cambia sin θ?",
  "s6":"Cada lado se multiplica por el mismo número k",
  "a6":"No: la razón se mantiene (triángulos semejantes)"
 },
 hi:{
   "sw.q.tree":"समतल ज़मीन पर एक पेड़ की छाया {d} m लंबी है। सूरज समतल ज़मीन से {th}° (डिग्री) ऊपर है: यह उन्नयन कोण है। पेड़ कितना ऊँचा है?","sw.q.ladder":"{l} m लंबी एक सीढ़ी दीवार से टिकी है और ज़मीन से {th}° (डिग्री) का कोण बनाती है। वह कितनी ऊँचाई तक पहुँचती है?","sw.q.kite":"एक पतंग {l} m लंबी डोर पर, ज़मीन से {th}° (डिग्री) पर उड़ रही है। पतंग कितनी ऊँची है?","sw.q.ramp":"एक रैंप को {h} m चढ़ना है और वह ज़मीन से {th}° (डिग्री) पर ढलान में है। रैंप कितना लंबा है?","sw.idea":"ज़मीन, ऊँचाई और तिरछी भुजा मिलकर एक <b>समकोण त्रिभुज</b> बनाती हैं। एक ही कोण वाले ऐसे सभी त्रिभुज एक-दूसरे की बड़ी-छोटी नकल हैं, इसलिए उनकी भुजाओं के <b>अनुपात</b> वही रहते हैं। कैलकुलेटर ये देता है: tan = ऊँचाई ÷ ज़मीन, sin = ऊँचाई ÷ तिरछी, cos = ज़मीन ÷ तिरछी।","sw.adj":"{th}° पर tan = {tn}। ऊँचाई = ज़मीन × tan: {d} × {tn} {e} <b>{h} m</b>।","sw.hyp":"{th}° पर sin = {sn} और cos = {cs}। ऊँचाई = तिरछी × sin: {l} × {sn} {e1} <b>{h} m</b>। ज़मीन = {l} × {cs} {e2} {d} m।","sw.opp":"{th}° पर sin = {sn}। तिरछी = ऊँचाई ÷ sin: {h} ÷ {sn} {e} <b>{l} m</b>। ज़मीन पर यह {d} m तक जाता है।","sw.check":"जाँच (² का मतलब है उसी से गुणा): {h}² + {d}² ≈ {L} ≈ {l}², जैसा समकोण त्रिभुज का नियम कहता है। ✓","sw.try.tree":"करके देखिए: कोण बढ़ाइए (सूरज ऊपर चढ़ता है) और उसी नीली छाया के लिए पेड़ की गुलाबी ऊँचाई बढ़ते देखिए।","sw.try.ladder":"करके देखिए: कोण को और खड़ा कीजिए और देखिए कि गुलाबी ऊँचाई बढ़ती है जबकि पाँव दीवार के पास आता है।","sw.try.kite":"करके देखिए: और डोर छोड़िए (ज्ञात लंबाई) और गुलाबी ऊँचाई को साथ-साथ बढ़ते देखिए।","sw.try.ramp":"करके देखिए: कोण को 5° (व्हीलचेयर के लिए सुरक्षित ढलान) की ओर घटाइए और रैंप की गुलाबी लंबाई बढ़ते देखिए।",
  "name":"त्रिकोणमिति: ऊँचाई और दूरी",
  "fsub":"h = ऊँचाई (लंब), d = दूरी (आधार), l = तिरछी भुजा (कर्ण);  sin θ = h ÷ l,  cos θ = d ÷ l",
  "idea":"एक लंबाई और एक कोण मापिए: त्रिकोणमितीय अनुपात वे लंबाइयाँ बता देते हैं जहाँ आप पहुँच नहीं सकते।",
  "p.th":"θ: उन्नयन कोण","p.s":"ज्ञात लंबाई",
  "ex.tree":"🌳 छाया से पेड़ की ऊँचाई","ex.ladder":"🪜 सीढ़ी का कोण","ex.kite":"🪁 पतंग की डोर","ex.ramp":"🏭 इमारत से रैंप",
  "tree.lh":"पेड़ की ऊँचाई","tree.ld":"छाया","tree.ll":"सूर्य की किरण",
  "ladder.lh":"दीवार पर ऊँचाई","ladder.ld":"दीवार से पाँव की दूरी","ladder.ll":"सीढ़ी",
  "kite.lh":"पतंग की ऊँचाई","kite.ld":"ज़मीन पर दूरी","kite.ll":"डोर",
  "ramp.lh":"ऊँचाई (फ़र्श तक)","ramp.ld":"ज़मीन पर फैलाव","ramp.ll":"रैंप की लंबाई",
  "v.given":"दिया है",
  "t1.adj":"d = {d} m और θ = {th}° दिए हैं: tan θ = h ÷ d, इसलिए h = d × tan θ = {d} × {tan} = {h} m।",
  "t1.hyp":"l = {l} m और θ = {th}° दिए हैं: sin θ = h ÷ l, इसलिए h = l × sin θ = {l} × {sin} = {h} m; और d = l × cos θ = {d} m।",
  "t1.opp":"h = {h} m और θ = {th}° दिए हैं: sin θ = h ÷ l, इसलिए l = h ÷ sin θ = {h} ÷ {sin} = {l} m; और d = h ÷ tan θ = {d} m।",
  "t2":"पाइथागोरस से जाँचिए: h² + d² = {h2} + {d2} = {l2} = l²।",
  "t3.tree":"पूछिए: सूर्य जितना ऊपर चढ़ता है (θ बढ़ता है), छाया बढ़ती है या घटती है? (घटती है: d = h ÷ tan θ।)",
  "t3.ladder":"पूछिए: सुरक्षा निर्देश लगभग 75° का सुझाव देते हैं। {th}° पर पाँव {d} m दूर है: क्या यह बहुत तिरछी है, बहुत खड़ी है या ठीक है?",
  "t3.kite":"पूछिए: उसी {th}° पर और डोर छोड़ें तो ऊँचाई कैसे बदलेगी? (अनुपात में: h = l × sin θ।)",
  "t3.ramp":"पूछिए: व्हीलचेयर रैंप लगभग 5° तक ही रखे जाते हैं। 5° पर यह रैंप कितना लंबा होगा? ({l5} m)",
  "t4":"उन्नयन कोण प्रेक्षक की आँख पर क्षैतिज रेखा से ऊपर की ओर मापा जाता है; नीचे देखने पर अवनमन कोण बनता है। सर्वेक्षक इसे क्लाइनोमीटर से मापते हैं।",
  "q1.tree":"बोर्ड पर: जब सूर्य क्षितिज से {th}° ऊपर है, तब एक पेड़ की छाया {d} m लंबी है। पेड़ कितना ऊँचा है?",
  "q1.ladder":"बोर्ड पर: {l} m लंबी सीढ़ी ज़मीन से {th}° का कोण बनाते हुए दीवार से टिकी है। वह दीवार पर कितनी ऊँचाई तक पहुँचती है और उसका पाँव दीवार से कितनी दूर है?",
  "q1.kite":"बोर्ड पर: {l} m लंबी पतंग की डोर ज़मीन से {th}° का कोण बनाती है। पतंग हाथ से कितनी ऊँचाई पर है?",
  "q1.ramp":"बोर्ड पर: एक रैंप को {th}° के कोण पर {h} m ऊपर उठना है। रैंप कितना लंबा होगा और ज़मीन पर कितनी दूर तक फैलेगा?",
  "q2":"एक मीनार के पाद से {d} m दूर एक बिंदु से मीनार के शिखर का उन्नयन कोण {th}° है। मीनार की ऊँचाई ज्ञात कीजिए।",
  "q3":"{h} m ऊँचे प्रकाशस्तंभ के शिखर से एक नाव {th}° के अवनमन कोण पर दिखाई देती है। नाव प्रकाशस्तंभ से कितनी दूर है?",
  "s3a":"शिखर से अवनमन कोण = नाव से उन्नयन कोण (एकांतर कोण)।",
  "q4":"{h} m ऊँचे खंभे की छाया {d} m लंबी है। सूर्य का उन्नयन कोण ज्ञात कीजिए।",
  "t5":"मानक कोणों की सारणी याद कीजिए: sin 0°, 30°, 45°, 60°, 90° = 0, ½, 1/√2, √3/2, 1; cos उल्टे क्रम में; tan = sin ÷ cos (tan 90° परिभाषित नहीं)।",
  "t6":"{th}° कोण वाला हर समकोण त्रिभुज इसकी बड़ी-छोटी प्रति है (A⁠A समरूपता), इसलिए भुजाओं के अनुपात वही रहते हैं: sin {th}° = {sin}, cos {th}° = {cos}, tan {th}° = {tan}।",
  "q5":"कैलकुलेटर के बिना {e} ज्ञात कीजिए।",
  "s5":"मानक कोणों की सारणी का उपयोग कीजिए",
  "q6":"एक समकोण त्रिभुज को {k} गुना बड़ा किया जाता है। क्या sin θ बदलता है?",
  "s6":"हर भुजा उसी संख्या k से गुणा होती है",
  "a6":"नहीं: अनुपात वही रहता है (समरूप त्रिभुज)"
 },
 te:{
   "sw.q.tree":"చదునైన నేలపై ఒక చెట్టు నీడ పొడవు {d} m. సూర్యుడు చదునైన నేల నుంచి {th}° (డిగ్రీలు) పైన ఉన్నాడు: ఇదే ఉన్నత కోణం. చెట్టు ఎత్తు ఎంత?","sw.q.ladder":"పొడవు {l} m ఉన్న నిచ్చెన గోడకు ఆనుకొని, నేలతో {th}° (డిగ్రీలు) కోణం చేస్తోంది. అది ఎంత ఎత్తు వరకు చేరుతుంది?","sw.q.kite":"ఒక గాలిపటం పొడవు {l} m ఉన్న దారంతో, నేలకు {th}° (డిగ్రీలు) కోణంలో ఎగురుతోంది. గాలిపటం ఎంత ఎత్తులో ఉంది?","sw.q.ramp":"ఒక ర్యాంప్ {h} m ఎక్కాలి, అది నేల నుంచి {th}° (డిగ్రీలు) వాలులో ఉంది. ర్యాంప్ పొడవు ఎంత?","sw.idea":"నేల, ఎత్తు, వాలు భుజం కలిసి ఒక <b>లంబకోణ త్రిభుజం</b> అవుతాయి. ఒకే కోణం ఉన్న అలాంటి త్రిభుజాలన్నీ ఒకదానికొకటి స్కేలు నకళ్ళు, కాబట్టి వాటి భుజాల <b>నిష్పత్తులు</b> అలాగే ఉంటాయి. కాలిక్యులేటర్ వాటిని ఇస్తుంది: tan = ఎత్తు ÷ నేల, sin = ఎత్తు ÷ వాలు, cos = నేల ÷ వాలు.","sw.adj":"{th}° వద్ద tan = {tn}. ఎత్తు = నేల × tan: {d} × {tn} {e} <b>{h} m</b>.","sw.hyp":"{th}° వద్ద sin = {sn}, cos = {cs}. ఎత్తు = వాలు × sin: {l} × {sn} {e1} <b>{h} m</b>. నేల = {l} × {cs} {e2} {d} m.","sw.opp":"{th}° వద్ద sin = {sn}. వాలు = ఎత్తు ÷ sin: {h} ÷ {sn} {e} <b>{l} m</b>. నేల మీద అది {d} m వరకు వెళ్తుంది.","sw.check":"సరిచూడండి (² అంటే దానితోనే గుణించడం): {h}² + {d}² ≈ {L} ≈ {l}², లంబకోణ త్రిభుజ నియమం చెప్పినట్టే. ✓","sw.try.tree":"ప్రయత్నించండి: కోణాన్ని పెంచండి (సూర్యుడు పైకి వెళ్తాడు), అదే నీలి నీడకు చెట్టు గులాబీ ఎత్తు పెరగడం చూడండి.","sw.try.ladder":"ప్రయత్నించండి: కోణాన్ని ఇంకా నిటారుగా చేయండి; అడుగు గోడకు దగ్గరవుతుంటే గులాబీ ఎత్తు పెరగడం చూడండి.","sw.try.kite":"ప్రయత్నించండి: ఇంకా దారం వదలండి (తెలిసిన పొడవు), గులాబీ ఎత్తు దానితో పాటే పెరగడం చూడండి.","sw.try.ramp":"ప్రయత్నించండి: కోణాన్ని 5° (వీల్‌చైర్‌కు సురక్షితమైన వాలు) వైపు తగ్గించి, ర్యాంప్ గులాబీ పొడవు పెరగడం చూడండి.",
  "name":"త్రికోణమితి: ఎత్తులు, దూరాలు",
  "fsub":"h = ఎత్తు (ఎదుటి భుజం), d = దూరం (ఆసన్న భుజం), l = వాలు భుజం (కర్ణం);  sin θ = h ÷ l,  cos θ = d ÷ l",
  "idea":"ఒక పొడవు, ఒక కోణం కొలిస్తే చాలు: మనం చేరలేని పొడవులను త్రికోణమితి నిష్పత్తులు చెబుతాయి.",
  "p.th":"θ: ఊర్ధ్వ కోణం","p.s":"తెలిసిన పొడవు",
  "ex.tree":"🌳 నీడ నుండి చెట్టు ఎత్తు","ex.ladder":"🪜 నిచ్చెన కోణం","ex.kite":"🪁 గాలిపటం దారం","ex.ramp":"🏭 భవనం నుండి ర్యాంప్",
  "tree.lh":"చెట్టు ఎత్తు","tree.ld":"నీడ","tree.ll":"సూర్యకిరణం",
  "ladder.lh":"గోడపై ఎత్తు","ladder.ld":"గోడ నుండి అడుగు దూరం","ladder.ll":"నిచ్చెన",
  "kite.lh":"గాలిపటం ఎత్తు","kite.ld":"నేలపై దూరం","kite.ll":"దారం",
  "ramp.lh":"ఎత్తు (నేల వరకు)","ramp.ld":"నేలపై దూరం","ramp.ll":"ర్యాంప్ పొడవు",
  "v.given":"ఇచ్చినది",
  "t1.adj":"d = {d} m, θ = {th}° ఇచ్చారు: tan θ = h ÷ d, కాబట్టి h = d × tan θ = {d} × {tan} = {h} m.",
  "t1.hyp":"l = {l} m, θ = {th}° ఇచ్చారు: sin θ = h ÷ l, కాబట్టి h = l × sin θ = {l} × {sin} = {h} m; d = l × cos θ = {d} m.",
  "t1.opp":"h = {h} m, θ = {th}° ఇచ్చారు: sin θ = h ÷ l, కాబట్టి l = h ÷ sin θ = {h} ÷ {sin} = {l} m; d = h ÷ tan θ = {d} m.",
  "t2":"పైథాగరస్‌తో సరిచూడండి: h² + d² = {h2} + {d2} = {l2} = l².",
  "t3.tree":"అడగండి: సూర్యుడు పైకి వెళ్ళే కొద్దీ (θ పెరిగితే) నీడ పెరుగుతుందా, తగ్గుతుందా? (తగ్గుతుంది: d = h ÷ tan θ.)",
  "t3.ladder":"అడగండి: భద్రతా సూచనలు సుమారు 75° చెబుతాయి. {th}° వద్ద అడుగు {d} m దూరం: ఇది మరీ వాలుగా ఉందా, మరీ నిటారుగా ఉందా, సరిగ్గా ఉందా?",
  "t3.kite":"అడగండి: అదే {th}° వద్ద ఇంకా దారం వదిలితే ఎత్తు ఎలా మారుతుంది? (అనుపాతంలో: h = l × sin θ.)",
  "t3.ramp":"అడగండి: వీల్‌చైర్ ర్యాంప్‌లను సుమారు 5° లోపే ఉంచుతారు. 5° వద్ద ఈ ర్యాంప్ ఎంత పొడవు ఉండాలి? ({l5} m)",
  "t4":"ఊర్ధ్వ కోణాన్ని పరిశీలకుని కంటి వద్ద క్షితిజ సమాంతర రేఖ నుండి పైకి కొలుస్తారు; కిందకు చూస్తే అది నిమ్న కోణం. సర్వేయర్లు దీన్ని క్లైనోమీటర్‌తో కొలుస్తారు.",
  "q1.tree":"బోర్డుపై: సూర్యుడు క్షితిజానికి {th}° పైన ఉన్నప్పుడు ఒక చెట్టు నీడ {d} m. చెట్టు ఎత్తు ఎంత?",
  "q1.ladder":"బోర్డుపై: {l} m నిచ్చెన నేలతో {th}° కోణం చేస్తూ గోడకు ఆని ఉంది. అది గోడపై ఎంత ఎత్తుకు చేరుతుంది, దాని అడుగు గోడ నుండి ఎంత దూరం?",
  "q1.kite":"బోర్డుపై: {l} m పొడవైన గాలిపటం దారం నేలతో {th}° కోణం చేస్తోంది. గాలిపటం చేతి నుండి ఎంత ఎత్తులో ఉంది?",
  "q1.ramp":"బోర్డుపై: ఒక ర్యాంప్ {th}° కోణంలో {h} m పైకి ఎక్కాలి. ర్యాంప్ పొడవు ఎంత, అది నేలపై ఎంత దూరం విస్తరిస్తుంది?",
  "q2":"ఒక గోపురం పాదం నుండి {d} m దూరంలోని బిందువు నుండి దాని శిఖరం ఊర్ధ్వ కోణం {th}°. గోపురం ఎత్తు కనుగొనండి.",
  "q3":"{h} m ఎత్తైన లైట్‌హౌస్ శిఖరం నుండి ఒక పడవ {th}° నిమ్న కోణంలో కనిపిస్తోంది. పడవ లైట్‌హౌస్ నుండి ఎంత దూరంలో ఉంది?",
  "s3a":"శిఖరం నుండి నిమ్న కోణం = పడవ నుండి ఊర్ధ్వ కోణం (ఏకాంతర కోణాలు).",
  "q4":"{h} m ఎత్తైన స్తంభం నీడ {d} m. సూర్యుని ఊర్ధ్వ కోణం కనుగొనండి.",
  "t5":"ప్రామాణిక కోణాల పట్టిక నేర్చుకోండి: sin 0°, 30°, 45°, 60°, 90° = 0, ½, 1/√2, √3/2, 1; cos వ్యతిరేక క్రమంలో; tan = sin ÷ cos (tan 90° నిర్వచించబడలేదు).",
  "t6":"{th}° కోణం ఉన్న ప్రతి లంబకోణ త్రిభుజం దీని పెద్ద-చిన్న ప్రతి (కో.కో సరూపత), కాబట్టి భుజాల నిష్పత్తులు అవే: sin {th}° = {sin}, cos {th}° = {cos}, tan {th}° = {tan}.",
  "q5":"కాలిక్యులేటర్ లేకుండా {e} కనుక్కోండి.",
  "s5":"ప్రామాణిక కోణాల పట్టిక వాడండి",
  "q6":"ఒక లంబకోణ త్రిభుజాన్ని {k} రెట్లు పెద్దది చేశారు. sin θ మారుతుందా?",
  "s6":"ప్రతి భుజం ఒకే సంఖ్య k తో గుణించబడుతుంది",
  "a6":"మారదు: నిష్పత్తి అదే (సరూప త్రిభుజాలు)"
 },
 ta:{
   "sw.q.tree":"சமதளத் தரையில் ஒரு மரத்தின் நிழல் {d} m நீளம். சூரியன் சமதளத் தரையிலிருந்து {th}° (பாகைகள்) மேலே உள்ளது: இதுவே ஏற்றக் கோணம். மரம் எவ்வளவு உயரம்?","sw.q.ladder":"{l} m நீளமுள்ள ஏணி சுவரில் சாய்ந்து, தரையுடன் {th}° (பாகைகள்) கோணம் அமைக்கிறது. அது எவ்வளவு உயரம் வரை எட்டுகிறது?","sw.q.kite":"ஒரு பட்டம் {l} m நீள நூலில், தரைக்கு {th}° (பாகைகள்) கோணத்தில் பறக்கிறது. பட்டம் எவ்வளவு உயரத்தில் உள்ளது?","sw.q.ramp":"ஒரு சாய்தளம் {h} m ஏற வேண்டும், அது தரையிலிருந்து {th}° (பாகைகள்) சாய்வில் உள்ளது. சாய்தளம் எவ்வளவு நீளம்?","sw.idea":"தரை, உயரம், சாய்ந்த பக்கம் மூன்றும் சேர்ந்து ஒரு <b>செங்கோண முக்கோணம்</b> ஆகின்றன. ஒரே கோணமுள்ள அத்தகைய முக்கோணங்கள் எல்லாம் ஒன்றுக்கொன்று அளவு மாற்றிய நகல்கள், எனவே அவற்றின் பக்கங்களின் <b>விகிதங்கள்</b> மாறாது. கணிப்பான் அவற்றைத் தரும்: tan = உயரம் ÷ தரை, sin = உயரம் ÷ சாய்வு, cos = தரை ÷ சாய்வு.","sw.adj":"{th}° இல் tan = {tn}. உயரம் = தரை × tan: {d} × {tn} {e} <b>{h} m</b>.","sw.hyp":"{th}° இல் sin = {sn}, cos = {cs}. உயரம் = சாய்வு × sin: {l} × {sn} {e1} <b>{h} m</b>. தரை = {l} × {cs} {e2} {d} m.","sw.opp":"{th}° இல் sin = {sn}. சாய்வு = உயரம் ÷ sin: {h} ÷ {sn} {e} <b>{l} m</b>. தரையில் அது {d} m வரை செல்கிறது.","sw.check":"சரிபார்ப்பு (² என்றால் அதனாலேயே பெருக்குதல்): {h}² + {d}² ≈ {L} ≈ {l}², செங்கோண முக்கோண விதி சொல்வது போலவே. ✓","sw.try.tree":"முயன்று பாருங்கள்: கோணத்தை உயர்த்துங்கள் (சூரியன் மேலே ஏறுகிறது), அதே நீல நிழலுக்கு மரத்தின் இளஞ்சிவப்பு உயரம் வளர்வதைப் பாருங்கள்.","sw.try.ladder":"முயன்று பாருங்கள்: கோணத்தைச் செங்குத்தாக்குங்கள்; அடி சுவருக்கு அருகில் வரும்போது இளஞ்சிவப்பு உயரம் வளர்வதைப் பாருங்கள்.","sw.try.kite":"முயன்று பாருங்கள்: மேலும் நூலை விடுங்கள் (தெரிந்த நீளம்), இளஞ்சிவப்பு உயரம் அதனுடனே வளர்வதைப் பாருங்கள்.","sw.try.ramp":"முயன்று பாருங்கள்: கோணத்தை 5° (சக்கர நாற்காலிக்குப் பாதுகாப்பான சாய்வு) நோக்கிக் குறைத்து, சாய்தளத்தின் இளஞ்சிவப்பு நீளம் வளர்வதைப் பாருங்கள்.",
  "name":"முக்கோணவியல்: உயரங்களும் தூரங்களும்",
  "fsub":"h = உயரம் (எதிர்ப்பக்கம்), d = தூரம் (அடுத்துள்ள பக்கம்), l = சாய்வுப் பக்கம் (கர்ணம்);  sin θ = h ÷ l,  cos θ = d ÷ l",
  "idea":"ஒரு நீளத்தையும் ஒரு கோணத்தையும் அளந்தால் போதும்: எட்ட முடியாத நீளங்களை முக்கோணவியல் விகிதங்கள் தரும்.",
  "p.th":"θ: ஏற்றக்கோணம்","p.s":"தெரிந்த நீளம்",
  "ex.tree":"🌳 நிழலிலிருந்து மரத்தின் உயரம்","ex.ladder":"🪜 ஏணியின் கோணம்","ex.kite":"🪁 பட்ட நூல்","ex.ramp":"🏭 கட்டடத்திலிருந்து சாய்தளம்",
  "tree.lh":"மரத்தின் உயரம்","tree.ld":"நிழல்","tree.ll":"சூரியக் கதிர்",
  "ladder.lh":"சுவரில் உயரம்","ladder.ld":"சுவரிலிருந்து அடித் தூரம்","ladder.ll":"ஏணி",
  "kite.lh":"பட்டத்தின் உயரம்","kite.ld":"தரையில் தூரம்","kite.ll":"நூல்",
  "ramp.lh":"உயரம் (தளம் வரை)","ramp.ld":"தரையில் நீளம்","ramp.ll":"சாய்தள நீளம்",
  "v.given":"கொடுக்கப்பட்டது",
  "t1.adj":"d = {d} m, θ = {th}° கொடுக்கப்பட்டுள்ளன: tan θ = h ÷ d, எனவே h = d × tan θ = {d} × {tan} = {h} m.",
  "t1.hyp":"l = {l} m, θ = {th}° கொடுக்கப்பட்டுள்ளன: sin θ = h ÷ l, எனவே h = l × sin θ = {l} × {sin} = {h} m; d = l × cos θ = {d} m.",
  "t1.opp":"h = {h} m, θ = {th}° கொடுக்கப்பட்டுள்ளன: sin θ = h ÷ l, எனவே l = h ÷ sin θ = {h} ÷ {sin} = {l} m; d = h ÷ tan θ = {d} m.",
  "t2":"பித்தாகரஸ் மூலம் சரிபாருங்கள்: h² + d² = {h2} + {d2} = {l2} = l².",
  "t3.tree":"கேளுங்கள்: சூரியன் மேலே ஏற ஏற (θ கூட) நிழல் நீளுமா, குறையுமா? (குறையும்: d = h ÷ tan θ.)",
  "t3.ladder":"கேளுங்கள்: பாதுகாப்பு வழிகாட்டிகள் சுமார் 75° பரிந்துரைக்கின்றன. {th}°-இல் அடி {d} m தொலைவில்: இது மிகச் சாய்வா, மிக நேரா, சரியா?",
  "t3.kite":"கேளுங்கள்: அதே {th}°-இல் இன்னும் நூல் விட்டால் உயரம் எப்படி மாறும்? (விகிதப்படி: h = l × sin θ.)",
  "t3.ramp":"கேளுங்கள்: சக்கர நாற்காலிச் சாய்தளங்கள் சுமார் 5°-க்குள் வைக்கப்படுகின்றன. 5°-இல் இந்தச் சாய்தளம் எவ்வளவு நீளம்? ({l5} m)",
  "t4":"ஏற்றக்கோணம் பார்ப்பவரின் கண்ணிலிருந்து கிடைமட்டக் கோட்டிலிருந்து மேல்நோக்கி அளக்கப்படுகிறது; கீழே பார்த்தால் அது இறக்கக்கோணம். நில அளவையாளர்கள் இதைச் சாய்வுமானியால் அளக்கின்றனர்.",
  "q1.tree":"பலகையில்: சூரியன் அடிவானத்திலிருந்து {th}° உயரத்தில் இருக்கும்போது ஒரு மரத்தின் நிழல் {d} m. மரம் எவ்வளவு உயரம்?",
  "q1.ladder":"பலகையில்: {l} m ஏணி தரையுடன் {th}° கோணத்தில் சுவரில் சாய்ந்துள்ளது. அது சுவரில் எவ்வளவு உயரம் எட்டும், அதன் அடி சுவரிலிருந்து எவ்வளவு தூரம்?",
  "q1.kite":"பலகையில்: {l} m நீளப் பட்ட நூல் தரையுடன் {th}° கோணம் அமைக்கிறது. பட்டம் கையிலிருந்து எவ்வளவு உயரத்தில் உள்ளது?",
  "q1.ramp":"பலகையில்: ஒரு சாய்தளம் {th}° கோணத்தில் {h} m உயர வேண்டும். சாய்தளம் எவ்வளவு நீளம், தரையில் எவ்வளவு தூரம் நீளும்?",
  "q2":"ஒரு கோபுரத்தின் அடியிலிருந்து {d} m தூரத்தில் உள்ள புள்ளியிலிருந்து அதன் உச்சியின் ஏற்றக்கோணம் {th}°. கோபுரத்தின் உயரம் காண்க.",
  "q3":"{h} m உயரமுள்ள கலங்கரை விளக்கத்தின் உச்சியிலிருந்து ஒரு படகு {th}° இறக்கக்கோணத்தில் தெரிகிறது. படகு கலங்கரை விளக்கத்திலிருந்து எவ்வளவு தூரத்தில் உள்ளது?",
  "s3a":"உச்சியிலிருந்து இறக்கக்கோணம் = படகிலிருந்து ஏற்றக்கோணம் (ஒன்றுவிட்ட கோணங்கள்).",
  "q4":"{h} m உயரக் கம்பத்தின் நிழல் {d} m. சூரியனின் ஏற்றக்கோணம் காண்க.",
  "t5":"திட்டக் கோணங்களின் அட்டவணையைக் கற்க: sin 0°, 30°, 45°, 60°, 90° = 0, ½, 1/√2, √3/2, 1; cos எதிர் வரிசையில்; tan = sin ÷ cos (tan 90° வரையறுக்கப்படவில்லை).",
  "t6":"{th}° கோணம் உள்ள ஒவ்வொரு செங்கோண முக்கோணமும் இதன் அளவு மாற்றிய நகல் (கோ.கோ வடிவொப்பு), எனவே பக்க விகிதங்கள் அதே: sin {th}° = {sin}, cos {th}° = {cos}, tan {th}° = {tan}.",
  "q5":"கணிப்பான் இல்லாமல் {e} காண்க.",
  "s5":"திட்டக் கோணங்களின் அட்டவணையைப் பயன்படுத்துக",
  "q6":"ஒரு செங்கோண முக்கோணம் {k} மடங்கு பெரிதாக்கப்படுகிறது. sin θ மாறுமா?",
  "s6":"ஒவ்வொரு பக்கமும் அதே எண் k ஆல் பெருக்கப்படும்",
  "a6":"மாறாது: விகிதம் அதே (வடிவொத்த முக்கோணங்கள்)"
 },
 kn:{
   "sw.q.tree":"ಸಮತಟ್ಟಾದ ನೆಲದ ಮೇಲೆ ಒಂದು ಮರದ ನೆರಳು {d} m ಉದ್ದ. ಸೂರ್ಯ ಸಮತಟ್ಟಾದ ನೆಲದಿಂದ {th}° (ಡಿಗ್ರಿ) ಮೇಲಿದ್ದಾನೆ: ಇದೇ ಉನ್ನತ ಕೋನ. ಮರ ಎಷ್ಟು ಎತ್ತರ?","sw.q.ladder":"{l} m ಉದ್ದದ ಏಣಿ ಗೋಡೆಗೆ ಒರಗಿ, ನೆಲದೊಂದಿಗೆ {th}° (ಡಿಗ್ರಿ) ಕೋನ ಮಾಡುತ್ತದೆ. ಅದು ಎಷ್ಟು ಎತ್ತರ ತಲುಪುತ್ತದೆ?","sw.q.kite":"ಒಂದು ಗಾಳಿಪಟ {l} m ಉದ್ದದ ದಾರದಲ್ಲಿ, ನೆಲಕ್ಕೆ {th}° (ಡಿಗ್ರಿ) ಕೋನದಲ್ಲಿ ಹಾರುತ್ತಿದೆ. ಗಾಳಿಪಟ ಎಷ್ಟು ಎತ್ತರದಲ್ಲಿದೆ?","sw.q.ramp":"ಒಂದು ಇಳಿಜಾರು ದಾರಿ {h} m ಏರಬೇಕು, ಅದು ನೆಲದಿಂದ {th}° (ಡಿಗ್ರಿ) ಇಳಿಜಾರಿನಲ್ಲಿದೆ. ಇಳಿಜಾರು ಎಷ್ಟು ಉದ್ದ?","sw.idea":"ನೆಲ, ಎತ್ತರ ಮತ್ತು ಓರೆ ಬಾಹು ಸೇರಿ ಒಂದು <b>ಲಂಬಕೋನ ತ್ರಿಭುಜ</b> ಆಗುತ್ತವೆ. ಒಂದೇ ಕೋನವಿರುವ ಅಂತಹ ಎಲ್ಲ ತ್ರಿಭುಜಗಳು ಒಂದಕ್ಕೊಂದು ಪ್ರಮಾಣ ನಕಲುಗಳು, ಆದ್ದರಿಂದ ಅವುಗಳ ಬಾಹುಗಳ <b>ಅನುಪಾತಗಳು</b> ಬದಲಾಗುವುದಿಲ್ಲ. ಕ್ಯಾಲ್ಕುಲೇಟರ್ ಅವನ್ನು ಕೊಡುತ್ತದೆ: tan = ಎತ್ತರ ÷ ನೆಲ, sin = ಎತ್ತರ ÷ ಓರೆ, cos = ನೆಲ ÷ ಓರೆ.","sw.adj":"{th}° ನಲ್ಲಿ tan = {tn}. ಎತ್ತರ = ನೆಲ × tan: {d} × {tn} {e} <b>{h} m</b>.","sw.hyp":"{th}° ನಲ್ಲಿ sin = {sn}, cos = {cs}. ಎತ್ತರ = ಓರೆ × sin: {l} × {sn} {e1} <b>{h} m</b>. ನೆಲ = {l} × {cs} {e2} {d} m.","sw.opp":"{th}° ನಲ್ಲಿ sin = {sn}. ಓರೆ = ಎತ್ತರ ÷ sin: {h} ÷ {sn} {e} <b>{l} m</b>. ನೆಲದ ಮೇಲೆ ಅದು {d} m ಸಾಗುತ್ತದೆ.","sw.check":"ಪರಿಶೀಲನೆ (² ಎಂದರೆ ಅದರಿಂದಲೇ ಗುಣಿಸುವುದು): {h}² + {d}² ≈ {L} ≈ {l}², ಲಂಬಕೋನ ತ್ರಿಭುಜದ ನಿಯಮ ಹೇಳುವಂತೆಯೇ. ✓","sw.try.tree":"ಪ್ರಯತ್ನಿಸಿ: ಕೋನ ಹೆಚ್ಚಿಸಿ (ಸೂರ್ಯ ಮೇಲೇರುತ್ತಾನೆ), ಅದೇ ನೀಲಿ ನೆರಳಿಗೆ ಮರದ ಗುಲಾಬಿ ಎತ್ತರ ಬೆಳೆಯುವುದನ್ನು ನೋಡಿ.","sw.try.ladder":"ಪ್ರಯತ್ನಿಸಿ: ಕೋನವನ್ನು ಇನ್ನಷ್ಟು ನೆಟ್ಟಗೆ ಮಾಡಿ; ಬುಡ ಗೋಡೆಗೆ ಹತ್ತಿರವಾಗುತ್ತಿದ್ದಂತೆ ಗುಲಾಬಿ ಎತ್ತರ ಬೆಳೆಯುವುದನ್ನು ನೋಡಿ.","sw.try.kite":"ಪ್ರಯತ್ನಿಸಿ: ಇನ್ನಷ್ಟು ದಾರ ಬಿಡಿ (ಗೊತ್ತಿರುವ ಉದ್ದ), ಗುಲಾಬಿ ಎತ್ತರ ಅದರ ಜೊತೆಗೇ ಬೆಳೆಯುವುದನ್ನು ನೋಡಿ.","sw.try.ramp":"ಪ್ರಯತ್ನಿಸಿ: ಕೋನವನ್ನು 5° (ಗಾಲಿಕುರ್ಚಿಗೆ ಸುರಕ್ಷಿತ ಇಳಿಜಾರು) ಕಡೆಗೆ ಇಳಿಸಿ, ಇಳಿಜಾರಿನ ಗುಲಾಬಿ ಉದ್ದ ಬೆಳೆಯುವುದನ್ನು ನೋಡಿ.",
  "name":"ತ್ರಿಕೋನಮಿತಿ: ಎತ್ತರಗಳು ಮತ್ತು ದೂರಗಳು",
  "fsub":"h = ಎತ್ತರ (ಅಭಿಮುಖ ಬಾಹು), d = ದೂರ (ಪಾರ್ಶ್ವ ಬಾಹು), l = ಓರೆ ಬಾಹು (ವಿಕರ್ಣ);  sin θ = h ÷ l,  cos θ = d ÷ l",
  "idea":"ಒಂದು ಉದ್ದ ಮತ್ತು ಒಂದು ಕೋನವನ್ನು ಅಳೆದರೆ ಸಾಕು: ತಲುಪಲಾಗದ ಉದ್ದಗಳನ್ನು ತ್ರಿಕೋನಮಿತಿ ಅನುಪಾತಗಳು ನೀಡುತ್ತವೆ.",
  "p.th":"θ: ಉನ್ನತ ಕೋನ","p.s":"ತಿಳಿದ ಉದ್ದ",
  "ex.tree":"🌳 ನೆರಳಿನಿಂದ ಮರದ ಎತ್ತರ","ex.ladder":"🪜 ಏಣಿಯ ಕೋನ","ex.kite":"🪁 ಗಾಳಿಪಟದ ದಾರ","ex.ramp":"🏭 ಕಟ್ಟಡದಿಂದ ಇಳಿಜಾರು ದಾರಿ",
  "tree.lh":"ಮರದ ಎತ್ತರ","tree.ld":"ನೆರಳು","tree.ll":"ಸೂರ್ಯನ ಕಿರಣ",
  "ladder.lh":"ಗೋಡೆಯ ಮೇಲಿನ ಎತ್ತರ","ladder.ld":"ಗೋಡೆಯಿಂದ ಬುಡದ ದೂರ","ladder.ll":"ಏಣಿ",
  "kite.lh":"ಗಾಳಿಪಟದ ಎತ್ತರ","kite.ld":"ನೆಲದ ಮೇಲಿನ ದೂರ","kite.ll":"ದಾರ",
  "ramp.lh":"ಎತ್ತರ (ನೆಲಹಾಸಿನವರೆಗೆ)","ramp.ld":"ನೆಲದ ಮೇಲಿನ ದೂರ","ramp.ll":"ಇಳಿಜಾರಿನ ಉದ್ದ",
  "v.given":"ಕೊಟ್ಟಿದೆ",
  "t1.adj":"d = {d} m ಮತ್ತು θ = {th}° ಕೊಟ್ಟಿದೆ: tan θ = h ÷ d, ಆದ್ದರಿಂದ h = d × tan θ = {d} × {tan} = {h} m.",
  "t1.hyp":"l = {l} m ಮತ್ತು θ = {th}° ಕೊಟ್ಟಿದೆ: sin θ = h ÷ l, ಆದ್ದರಿಂದ h = l × sin θ = {l} × {sin} = {h} m; d = l × cos θ = {d} m.",
  "t1.opp":"h = {h} m ಮತ್ತು θ = {th}° ಕೊಟ್ಟಿದೆ: sin θ = h ÷ l, ಆದ್ದರಿಂದ l = h ÷ sin θ = {h} ÷ {sin} = {l} m; d = h ÷ tan θ = {d} m.",
  "t2":"ಪೈಥಾಗೊರಸ್ ಮೂಲಕ ಪರಿಶೀಲಿಸಿ: h² + d² = {h2} + {d2} = {l2} = l².",
  "t3.tree":"ಕೇಳಿ: ಸೂರ್ಯ ಮೇಲೇರಿದಂತೆ (θ ಹೆಚ್ಚಿದಂತೆ) ನೆರಳು ಉದ್ದವಾಗುತ್ತದೆಯೇ, ಗಿಡ್ಡವಾಗುತ್ತದೆಯೇ? (ಗಿಡ್ಡವಾಗುತ್ತದೆ: d = h ÷ tan θ.)",
  "t3.ladder":"ಕೇಳಿ: ಸುರಕ್ಷತಾ ಸೂಚನೆಗಳು ಸುಮಾರು 75° ಸೂಚಿಸುತ್ತವೆ. {th}° ನಲ್ಲಿ ಬುಡ {d} m ದೂರ: ಇದು ತುಂಬಾ ಓರೆಯೇ, ತುಂಬಾ ನೇರವೇ, ಸರಿಯೇ?",
  "t3.kite":"ಕೇಳಿ: ಅದೇ {th}° ನಲ್ಲಿ ಇನ್ನಷ್ಟು ದಾರ ಬಿಟ್ಟರೆ ಎತ್ತರ ಹೇಗೆ ಬದಲಾಗುತ್ತದೆ? (ಅನುಪಾತದಲ್ಲಿ: h = l × sin θ.)",
  "t3.ramp":"ಕೇಳಿ: ಗಾಲಿಕುರ್ಚಿ ಇಳಿಜಾರುಗಳನ್ನು ಸುಮಾರು 5° ಒಳಗೆ ಇಡುತ್ತಾರೆ. 5° ನಲ್ಲಿ ಈ ಇಳಿಜಾರು ಎಷ್ಟು ಉದ್ದವಿರಬೇಕು? ({l5} m)",
  "t4":"ಉನ್ನತ ಕೋನವನ್ನು ವೀಕ್ಷಕನ ಕಣ್ಣಿನ ಬಳಿ ಸಮತಲ ರೇಖೆಯಿಂದ ಮೇಲಕ್ಕೆ ಅಳೆಯುತ್ತಾರೆ; ಕೆಳಗೆ ನೋಡಿದರೆ ಅದು ಅವನತ ಕೋನ. ಸರ್ವೇಯರ್‌ಗಳು ಇದನ್ನು ಕ್ಲೈನೋಮೀಟರ್‌ನಿಂದ ಅಳೆಯುತ್ತಾರೆ.",
  "q1.tree":"ಫಲಕದಲ್ಲಿ: ಸೂರ್ಯ ದಿಗಂತದಿಂದ {th}° ಮೇಲಿರುವಾಗ ಒಂದು ಮರದ ನೆರಳು {d} m. ಮರ ಎಷ್ಟು ಎತ್ತರ?",
  "q1.ladder":"ಫಲಕದಲ್ಲಿ: {l} m ಏಣಿ ನೆಲದೊಂದಿಗೆ {th}° ಕೋನದಲ್ಲಿ ಗೋಡೆಗೆ ಒರಗಿದೆ. ಅದು ಗೋಡೆಯ ಮೇಲೆ ಎಷ್ಟು ಎತ್ತರ ತಲುಪುತ್ತದೆ, ಅದರ ಬುಡ ಗೋಡೆಯಿಂದ ಎಷ್ಟು ದೂರ?",
  "q1.kite":"ಫಲಕದಲ್ಲಿ: {l} m ಉದ್ದದ ಗಾಳಿಪಟದ ದಾರ ನೆಲದೊಂದಿಗೆ {th}° ಕೋನ ಮಾಡುತ್ತದೆ. ಗಾಳಿಪಟ ಕೈಯಿಂದ ಎಷ್ಟು ಎತ್ತರದಲ್ಲಿದೆ?",
  "q1.ramp":"ಫಲಕದಲ್ಲಿ: ಒಂದು ಇಳಿಜಾರು {th}° ಕೋನದಲ್ಲಿ {h} m ಏರಬೇಕು. ಇಳಿಜಾರು ಎಷ್ಟು ಉದ್ದ, ನೆಲದ ಮೇಲೆ ಎಷ್ಟು ದೂರ ಚಾಚುತ್ತದೆ?",
  "q2":"ಒಂದು ಗೋಪುರದ ಪಾದದಿಂದ {d} m ದೂರದ ಬಿಂದುವಿನಿಂದ ಅದರ ತುದಿಯ ಉನ್ನತ ಕೋನ {th}°. ಗೋಪುರದ ಎತ್ತರ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"{h} m ಎತ್ತರದ ದೀಪಸ್ತಂಭದ ತುದಿಯಿಂದ ಒಂದು ದೋಣಿ {th}° ಅವನತ ಕೋನದಲ್ಲಿ ಕಾಣುತ್ತದೆ. ದೋಣಿ ದೀಪಸ್ತಂಭದಿಂದ ಎಷ್ಟು ದೂರದಲ್ಲಿದೆ?",
  "s3a":"ತುದಿಯಿಂದ ಅವನತ ಕೋನ = ದೋಣಿಯಿಂದ ಉನ್ನತ ಕೋನ (ಪರ್ಯಾಯ ಕೋನಗಳು).",
  "q4":"{h} m ಎತ್ತರದ ಕಂಬದ ನೆರಳು {d} m. ಸೂರ್ಯನ ಉನ್ನತ ಕೋನ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "t5":"ಆದರ್ಶ ಕೋನಗಳ ಕೋಷ್ಟಕ ಕಲಿಯಿರಿ: sin 0°, 30°, 45°, 60°, 90° = 0, ½, 1/√2, √3/2, 1; cos ವಿರುದ್ಧ ಕ್ರಮದಲ್ಲಿ; tan = sin ÷ cos (tan 90° ವ್ಯಾಖ್ಯಾನಿಸಿಲ್ಲ).",
  "t6":"{th}° ಕೋನವಿರುವ ಪ್ರತಿ ಲಂಬಕೋನ ತ್ರಿಭುಜವೂ ಇದರ ಅಳತೆ ಬದಲಿಸಿದ ಪ್ರತಿ (ಕೋ.ಕೋ ಸಮರೂಪತೆ), ಆದ್ದರಿಂದ ಬಾಹುಗಳ ಅನುಪಾತಗಳು ಅವೇ: sin {th}° = {sin}, cos {th}° = {cos}, tan {th}° = {tan}.",
  "q5":"ಕ್ಯಾಲ್ಕುಲೇಟರ್ ಇಲ್ಲದೆ {e} ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s5":"ಆದರ್ಶ ಕೋನಗಳ ಕೋಷ್ಟಕ ಬಳಸಿ",
  "q6":"ಒಂದು ಲಂಬಕೋನ ತ್ರಿಭುಜವನ್ನು {k} ಪಟ್ಟು ದೊಡ್ಡದು ಮಾಡಲಾಗಿದೆ. sin θ ಬದಲಾಗುತ್ತದೆಯೇ?",
  "s6":"ಪ್ರತಿ ಬಾಹುವನ್ನೂ ಅದೇ ಸಂಖ್ಯೆ k ಯಿಂದ ಗುಣಿಸಲಾಗುತ್ತದೆ",
  "a6":"ಇಲ್ಲ: ಅನುಪಾತ ಅದೇ (ಸಮರೂಪ ತ್ರಿಭುಜಗಳು)"
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example, param = "double the …" words, other groups are read by parse()
kw:{
  en:{law:["trigonometry","angle of elevation","angle of depression","elevation","heights and distances","height and distance"," tan "," sin "," cos ","tangent","to the ground","with the ground","angle of"],
    ex:{tree:["tree","shadow","sun ","pole","tower"],ladder:["ladder","lean","wall"],kite:["kite","string"],ramp:["ramp","loading","building","dock"]},
    param:{s:["length","distance"]}},
  es:{law:["trigonometría","ángulo de elevación","ángulo de depresión","elevación","alturas y distancias"," tan ","con el suelo"],
    ex:{tree:["árbol","sombra","sol ","poste","torre"],ladder:["escalera","apoyada","pared"],kite:["cometa","papalote","hilo"],ramp:["rampa","carga","edificio","andén"]},
    param:{s:["longitud","distancia"]}},
  hi:{law:["त्रिकोणमिति","उन्नयन कोण","अवनमन कोण","ऊँचाई और दूरी","ऊंचाई और दूरी"],
    ex:{tree:["पेड़","पेड","छाया","परछाई","सूर्य","खंभ","मीनार"],ladder:["सीढ़ी","सीढी","दीवार","टिकी"],kite:["पतंग","डोर"],ramp:["रैंप","इमारत","भवन","लोडिंग"]},
    param:{s:["लंबाई","दूरी"]}},
  te:{law:["త్రికోణమితి","ఊర్ధ్వ కోణం","నిమ్న కోణం","ఎత్తులు దూరాలు"],
    ex:{tree:["చెట్టు","నీడ","సూర్యు","స్తంభం","గోపురం"],ladder:["నిచ్చెన","గోడ","ఆనించి"],kite:["గాలిపటం","దారం"],ramp:["ర్యాంప్","భవనం","లోడింగ్"]},
    param:{s:["పొడవు","దూరం"]}},
  ta:{law:["திரிகோணமிதி","முக்கோணவியல்","ஏற்றக்கோணம்","இறக்கக்கோணம்","உயரங்களும் தூரங்களும்"],
    ex:{tree:["மரம்","மரத்தின்","நிழல்","சூரிய","கம்பம்","கோபுர"],ladder:["ஏணி","சுவர்"],kite:["பட்டம்","பட்ட நூல்","நூல்"],ramp:["சாய்தளம்","கட்டட","ஏற்றுதளம்"]},
    param:{s:["நீளம்","தூரம்"]}},
  kn:{law:["ತ್ರಿಕೋನಮಿತಿ","ಉನ್ನತ ಕೋನ","ಅವನತ ಕೋನ","ಎತ್ತರಗಳು ಮತ್ತು ದೂರಗಳು"],
    ex:{tree:["ಮರ","ನೆರಳು","ಸೂರ್ಯ","ಕಂಬ","ಗೋಪುರ"],ladder:["ಏಣಿ","ಗೋಡೆ","ಒರಗಿ"],kite:["ಗಾಳಿಪಟ","ದಾರ"],ramp:["ಇಳಿಜಾರು","ಕಟ್ಟಡ","ರ್ಯಾಂಪ್"]},
    param:{s:["ಉದ್ದ","ದೂರ"]}}
}
});
})(window.TB);
