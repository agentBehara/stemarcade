// Polygons: Interior & Exterior Angles — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='polygons', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const FILL={honey:'#f6b93b',football:'#fafafa',tiles:'#78909c',stop:'#d32f2f',tangram:'#7e57c2'};
TB.topic({
id:ID, subj:'math', ord:33, short:"(n − 2) × 180°",
hint:[],
// "polygon / hexagon / n sides / honeycomb": a many-sided shape (not the triangle angle-sum topic or parallel-line angles)
route:[{re:'\\d+\\s*(sides|sided|-sided|lados|भुजा|భుజాల|பக்க|ಬಾಹು)|\\bn\\s*-?\\s*gon\\b',kw:'polyw',s:8}],
formula:'S = (n − 2) × 180°',
params:{ n:{l:'p.n',u:'',min:3,max:20,step:1} },
examples:[
  {id:'honey',set:{n:6}},
  {id:'football',set:{n:5}},
  {id:'tiles',set:{n:4}},
  {id:'stop',set:{n:8}},
  {id:'tangram',set:{n:3}}
],
calc(p){ const n=clamp(Math.round(p.n),3,20), S=(n-2)*180, I=S/n, E=360/n, k=360/I, tile=Math.abs(k-Math.round(k))<1e-9;
  return {n,S,I,E,d:n*(n-3)/2,d1:n-3,tri:n-2,k,tile,gap:360-Math.floor(k+1e-9)*I}; },
vals(p,r,ex){ return [[tx('p.n'),String(r.n)],[tx('v.tri'),String(r.tri)],[tx('v.S'),fmt(r.S)+'°'],[tx('v.I'),fmt(r.I,2)+'°'],[tx('v.E'),fmt(r.E,2)+'°'],[tx('v.d'),String(r.d)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], f=v=>fmt(v,2), n=r.n, N=v=>+fmt(v,2), S=(k,v)=>tx('sw.'+k,v), name=[3,4,5,6,7,8,9,10,12].includes(n)?S('n'+n):S('nN',{n});
  const v={name,n,tri:r.tri,S:fmt(r.S),I:f(r.I),E:f(r.E),k:fmt(r.k,2),eq:Math.abs(r.S/n-N(r.I))<1e-9?'=':'≈',eq2:Math.abs(360/n-N(r.E))<1e-9?'=':'≈'};
  out.push(S(['honey','football','tiles','stop','tangram'].includes(ex.id)?ex.id:'tangram')+' '+S('shape',v));
  out.push((n===3?S('one'):S('diag',v))+' '+S('t180'));
  out.push(S('sum',v));
  out.push(S('ext',v));
  out.push(r.tile?S('tile',v):S('gap',v));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const o={n:r.n,d1:r.d1,k:r.tri,S:fmt(r.S),I:fmt(r.I,2),E:fmt(r.E,2),q:fmt(r.k,2)};
  return [tx('t1',o),tx('t2',o),tx(r.tile?'t3y':'t3n',o),tx('t4.'+ex.id,o)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H);
  const n=r.n, cx=250, cy=285, R=160, ph=t>=999?1:(t%8)/8, shown=clamp(Math.floor(ph/0.75*r.tri)+1,1,r.tri);
  c.save();
  // background of the example
  if(ex.id==='honey'){ c.strokeStyle='rgba(246,185,59,0.35)'; c.lineWidth=2; const s=26, hw=s*Math.sqrt(3);
    for(let j=0;j<8;j++) for(let i=0;i<4;i++){ const hx=40+i*hw+(j%2?hw/2:0), hy=40+j*s*1.5; c.beginPath(); for(let v=0;v<6;v++){ const a=(30+60*v)*RAD; c.lineTo(hx+s*Math.cos(a),hy+s*Math.sin(a)); } c.closePath(); c.stroke(); } }
  else if(ex.id==='football'){ c.fillStyle='#43a047'; c.fillRect(0,470,W,70); c.fillStyle='rgba(255,255,255,0.12)'; for(let i=0;i<W;i+=120) c.fillRect(i,470,60,70); }
  else if(ex.id==='tiles'){ for(let i=0;i<W/40;i++){ c.fillStyle=i%2?'#cfd8dc':'#eceff1'; c.fillRect(i*40,480,40,30); c.fillStyle=i%2?'#eceff1':'#cfd8dc'; c.fillRect(i*40,510,40,30); } }
  else if(ex.id==='tangram'){ // the 7 tangram pieces make a square; triangles, squares and hexagons tile the floor
    const T0=[40,40], S=150, q=(a,b)=>[T0[0]+a*S,T0[1]+b*S], P=[[[0,0],[1,0],[0.5,0.5],'#ef5350'],[[0,0],[0.5,0.5],[0,1],'#42a5f5'],[[1,0],[1,0.5],[0.75,0.25],'#66bb6a'],[[0.75,0.25],[1,0.5],[0.75,0.75],[0.5,0.5],'#ffa726'],
      [[0.5,0.5],[0.75,0.75],[0.25,0.75],'#ab47bc'],[[0,1],[0.25,0.75],[0.75,0.75],[0.5,1],'#26c6da'],[[1,0.5],[1,1],[0.5,1],'#ffca28']];
    c.globalAlpha=0.55; P.forEach(pc=>{ const col=pc[pc.length-1]; c.fillStyle=col; c.beginPath(); pc.slice(0,-1).forEach((v,i)=>{ const z=q(v[0],v[1]); i?c.lineTo(z[0],z[1]):c.moveTo(z[0],z[1]); }); c.closePath(); c.fill(); c.strokeStyle='#fff'; c.lineWidth=2; c.stroke(); }); c.globalAlpha=1;
    c.fillStyle='rgba(126,87,194,0.25)'; for(let i=0;i<10;i++){ const x=420+i*24, up=i%2===0; c.beginPath(); c.moveTo(x,up?505:480); c.lineTo(x+24,up?505:480); c.lineTo(x+12,up?480:505); c.closePath(); c.fill(); c.stroke(); } }
  else { c.fillStyle='#616161'; c.fillRect(0,480,W,60); c.fillStyle='#fdd835'; for(let i=0;i<W;i+=90) c.fillRect(i+((t*40)%90),506,50,6); c.fillStyle='#9e9e9e'; c.fillRect(cx-7,cy,14,480-cy); }
  // the polygon
  const V=[]; for(let i=0;i<n;i++){ const a=Math.PI/2+Math.PI/n+i*2*Math.PI/n; V.push([cx+R*Math.cos(a),cy+R*Math.sin(a)]); }
  const path=()=>{ c.beginPath(); V.forEach((v,i)=>i?c.lineTo(v[0],v[1]):c.moveTo(v[0],v[1])); c.closePath(); };
  path(); c.fillStyle=FILL[ex.id]; c.fill();
  if(ex.id==='stop'){ c.save(); c.translate(cx,cy); c.scale(0.9,0.9); c.translate(-cx,-cy); path(); c.strokeStyle='#ffffff'; c.lineWidth=6; c.stroke(); c.restore(); }
  // triangles from one corner, filling in one by one
  for(let i=1;i<=shown;i++){ c.beginPath(); c.moveTo(V[0][0],V[0][1]); c.lineTo(V[i][0],V[i][1]); c.lineTo(V[i+1][0],V[i+1][1]); c.closePath();
    c.fillStyle=i%2?'rgba(57,208,255,0.38)':'rgba(255,95,168,0.38)'; c.fill(); c.strokeStyle=THEME.ink; c.lineWidth=1.5; c.setLineDash([6,5]); c.stroke(); c.setLineDash([]); }
  path(); c.strokeStyle=THEME.ink; c.lineWidth=3; c.stroke();
  // interior and exterior angle at the bottom-right corner
  const A=V[n-1], P=V[n-2], B=V[0], dir=(f,to)=>Math.atan2(to[1]-f[1],to[0]-f[0]);
  const arcTo=(x,y,rad,a1,a2,col)=>{ let d=a2-a1; while(d>Math.PI) d-=2*Math.PI; while(d<=-Math.PI) d+=2*Math.PI; c.beginPath(); c.moveTo(x,y); c.arc(x,y,rad,a1,a1+d,d<0); c.closePath(); c.fillStyle=col; c.fill(); c.strokeStyle=THEME.ink; c.lineWidth=2; c.stroke(); };
  const aIn1=dir(A,B), aIn2=dir(A,P), aExt=dir(P,A);
  c.globalAlpha=0.75; arcTo(A[0],A[1],30,aIn1,aIn2,THEME.vel); arcTo(A[0],A[1],38,aExt,aIn1,THEME.force); c.globalAlpha=1;
  c.strokeStyle=THEME.force; c.lineWidth=2; c.setLineDash([7,6]); c.beginPath(); c.moveTo(A[0],A[1]); c.lineTo(A[0]+80*Math.cos(aExt),A[1]+80*Math.sin(aExt)); c.stroke(); c.setLineDash([]);
  const bis=Math.atan2(cy-A[1],cx-A[0]);
  label(c,tx('c.int')+' '+fmt(r.I,1)+'°',A[0]+70*Math.cos(bis),A[1]+70*Math.sin(bis)-8,THEME.vel,15);
  label(c,tx('c.ext')+' '+fmt(r.E,1)+'°',Math.min(A[0]+60,560),Math.min(A[1]+42,520),THEME.force,15);
  // a walker going round the edges: it turns by the exterior angle at each corner
  const u=t>=999?0:(t*0.12%1)*n, e=Math.floor(u), f=u-e, a0=V[e%n], a1=V[(e+1)%n], wx=a0[0]+(a1[0]-a0[0])*f, wy=a0[1]+(a1[1]-a0[1])*f, wa=dir(a0,a1);
  c.fillStyle=THEME.vel; c.beginPath(); c.moveTo(wx+14*Math.cos(wa),wy+14*Math.sin(wa)); c.lineTo(wx+9*Math.cos(wa+2.4),wy+9*Math.sin(wa+2.4)); c.lineTo(wx+9*Math.cos(wa-2.4),wy+9*Math.sin(wa-2.4)); c.closePath(); c.fill();
  label(c,'n = '+n,cx,cy-R-22,THEME.ink,18);
  label(c,tx('c.tri',{k:shown}),cx-70,cy+R+(ex.id==='stop'?-40:26),THEME.vel,15);
  // angle-sum builder: one 180° block per triangle
  const bx=560, bw=370, by=455, sw=bw/r.tri;
  for(let i=0;i<r.tri;i++){ c.fillStyle=i<shown?(i%2?'rgba(255,95,168,0.8)':'rgba(57,208,255,0.8)'):THEME.grid; c.fillRect(bx+i*sw+1,by,sw-2,28); }
  c.strokeStyle=THEME.ink; c.lineWidth=2; c.strokeRect(bx,by,bw,28);
  label(c,`${shown} × 180° = ${fmt(shown*180)}°`,bx+bw/2,by-20,THEME.ink,16);
  // tiling test: copies of the interior angle around one point
  const fx=760, fy=300, fr=62, m=Math.floor(r.k+1e-9), shownW=t>=999?m:Math.min(m,Math.floor((t%8)/8*(m+2))+1);
  for(let i=0;i<shownW;i++){ c.beginPath(); c.moveTo(fx,fy); c.arc(fx,fy,fr,-Math.PI/2+i*r.I*RAD,-Math.PI/2+(i+1)*r.I*RAD); c.closePath(); c.fillStyle=FILL[ex.id]; c.fill(); c.strokeStyle=THEME.ink; c.lineWidth=1.5; c.stroke(); }
  if(!r.tile&&shownW===m){ c.beginPath(); c.moveTo(fx,fy); c.arc(fx,fy,fr,-Math.PI/2+m*r.I*RAD,1.5*Math.PI); c.closePath(); c.fillStyle='rgba(255,60,60,0.35)'; c.fill(); }
  label(c,r.tile?tx('c.nogap'):tx('c.gap',{g:fmt(r.gap,1)}),fx,fy+fr+22,r.tile?THEME.good:THEME.force,15);
  readout(c,[`S = (${n} − 2) × 180° = ${fmt(r.S)}°`,`I = ${fmt(r.S)}° ÷ ${n} = ${fmt(r.I,2)}°`,`E = 360° ÷ ${n} = ${fmt(r.E,2)}°`,'I + E = 180°'],W-330,24);
  c.restore();
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{n:r.n}),steps:[`S = (${r.n} − 2) × 180° = ${fmt(r.S)}°`,`I = ${fmt(r.S)}° ÷ ${r.n} = ${fmt(r.I,2)}°`,`E = 360° ÷ ${r.n} = ${fmt(r.E,2)}°`],ans:`S = ${fmt(r.S)}°, I = ${fmt(r.I,2)}°, E = ${fmt(r.E,2)}°`};
  const n2=pick([5,7,9,10,11,12,15]);
  const q2={q:tx('q2',{n:n2}),steps:['S = (n − 2) × 180°',`S = (${n2} − 2) × 180° = ${(n2-2)*180}°`],ans:`S = ${(n2-2)*180}°`};
  const e3=pick([20,24,30,36,40,45,60,72]);
  const q3={q:tx('q3',{e:e3}),steps:[tx('s3a'),`n = 360° ÷ ${e3}° = ${360/e3}`],ans:`n = ${360/e3}`};
  const i4=pick([108,120,135,140,144,150,156,160]), e4=180-i4;
  const q4={q:tx('q4',{i:i4}),steps:[tx('s4a',{i:i4,e:e4}),`n = 360° ÷ ${e4}° = ${360/e4}`],ans:`n = ${360/e4}`};
  const n5=pick([3,4,5,6,8,10,12]), I5=(n5-2)*180/n5, k5=360/I5, ok5=Math.abs(k5-Math.round(k5))<1e-9;
  const q5={q:tx('q5',{n:n5}),steps:[tx('s5a',{n:n5,I:fmt(I5,1)}),'360° ÷ '+fmt(I5,1)+'° = '+fmt(k5,2)],ans:tx(ok5?'a5y':'a5n',{k:fmt(k5,2)})};
  return [cur,q2,q3,q4,q5]; },
parse(q,nums,setP,x){ const K=x.KW, low=x.raw.toLowerCase();
  const near=n=>low.slice(Math.max(0,n.at-40),n.at+30);
  let done=false; const setN=(v,txt)=>{ if(done||!isFinite(v)) return; done=true; setP('n',Math.round(v),txt); };
  nums.forEach(n=>{ if(done) return; const w=near(n);
    if(n.kind==='angle'){ n.kind='used';
      if(x.has(w,K.extw)) setN(360/n.v,tx('und.e',{e:fmt(n.v),n:fmt(360/n.v)}));
      else if(x.has(w,K.sumw)||n.v>=180) setN(n.v/180+2,tx('und.s',{s:fmt(n.v),n:fmt(n.v/180+2)}));
      else if(n.v<180) setN(360/(180-n.v),tx('und.i',{i:fmt(n.v),n:fmt(360/(180-n.v))})); return; }
    if(!n.kind&&x.has(low.slice(n.at,n.at+16),K.sidew)){ n.kind='used'; setN(n.v); } });
  if(!done) for(const [k,v] of [['g12',12],['g10',10],['g9',9],['g8',8],['g7',7],['g6',6],['g5',5],['g4',4],['g3',3]]) if(x.has(q,K[k])){ setN(v); break; } },
tests:[
  ["en","polygon angles of a honeycomb cell","honey",{"n":6}],
  ["en","interior angles of a regular pentagon panel on a football","football",{"n":5}],
  ["en","each exterior angle of a regular polygon is 30°, how many sides? honeycomb","honey",{"n":12}],
  ["en","stop sign octagon: sum of interior angles","stop",{"n":8}],
  ["en","floor tiles: regular polygon with interior angle 90°","tiles",{"n":4}],
  ["es","ángulos interiores de un hexágono del panal de abejas","honey",{"n":6}],
  ["es","señal de stop: polígono de 8 lados, suma de ángulos interiores","stop",{"n":8}],
  ["hi","मधुमक्खी के छत्ते का षट्भुज: बहुभुज के अंतः कोण","honey",{"n":6}],
  ["hi","फ़र्श की टाइल: समबहुभुज का बाह्य कोण 90°","tiles",{"n":4}],
  ["te","బహుభుజి: ఫుట్‌బాల్ పంచభుజి ఫలకం అంతర కోణాలు","football",{"n":5}],
  ["te","బహుభుజి బాహ్య కోణం 45°, ఎన్ని భుజాలు? స్టాప్ బోర్డు","stop",{"n":8}],
  ["ta","பலகோணம்: தேன்கூட்டு அறுகோணத்தின் உட்கோணங்கள்","honey",{"n":6}],
  ["ta","தரை ஓடு: ஒழுங்கு பலகோணத்தின் உட்கோணம் 90°","tiles",{"n":4}],
  ["kn","ಬಹುಭುಜಾಕೃತಿ: ಸ್ಟಾಪ್ ಫಲಕದ ಅಷ್ಟಭುಜದ ಒಳಕೋನಗಳ ಮೊತ್ತ","stop",{"n":8}],
  ["kn","ಫುಟ್‌ಬಾಲ್ ಪಂಚಭುಜ ಫಲಕ: ಬಹುಭುಜಾಕೃತಿಯ ಒಳಕೋನ","football",{"n":5}],
  ["en", "tangram and tessellation: do equilateral triangles with 3 sides tile a floor?", "tangram", {"n": 3}],
  ["es", "tangram y teselado: polígono de 3 lados", "tangram", {"n": 3}],
  ["hi", "टैनग्राम: 3 भुजा वाला बहुभुज", "tangram", {"n": 3}],
  ["te", "టాంగ్రామ్: 3 భుజాల బహుభుజి", "tangram", {"n": 3}],
  ["ta", "டாங்கிராம்: 3 பக்கப் பலகோணம்", "tangram", {"n": 3}],
  ["kn", "ಟ್ಯಾಂಗ್ರಾಮ್: 3 ಬಾಹುಗಳ ಬಹುಭುಜ", "tangram", {"n": 3}]
],
i18n:{
 en:{
  "sw.n3":"triangle","sw.n4":"square","sw.n5":"pentagon","sw.n6":"hexagon","sw.n7":"heptagon","sw.n8":"octagon","sw.n9":"nonagon","sw.n10":"decagon","sw.n12":"dodecagon","sw.nN":"{n}-sided shape","sw.honey":"Bees build honeycomb cells.","sw.football":"A football is stitched from panels.","sw.tiles":"Floor tiles must fit with no gaps.","sw.stop":"A stop sign has a shape drivers know at a glance.","sw.tangram":"Tangram puzzles use flat pieces.","sw.shape":"Here the shape is a <b>regular {name}</b>: {n} equal sides and {n} equal corners.","sw.one":"It is already <b>1 triangle</b> (no diagonals needed).","sw.diag":"Draw lines from one corner to the others (diagonals): they cut the shape into <b>{tri} triangles</b>.","sw.t180":"Each triangle's angles add to 180° (degrees; a half turn).","sw.sum":"All the inside angles together: {tri} × 180 = <b>{S}°</b>. Shared equally by {n} corners: {S} ÷ {n} {eq} <b>{I}°</b> each.","sw.ext":"Walking round the edge you turn a full 360° in total, so each outside turn (exterior angle) is 360 ÷ {n} {eq2} {E}°. Inside + outside at a corner = 180°.","sw.tile":"360 ÷ {I} = {k}, a whole number, so copies fit round a point with <b>no gap</b>: they can tile a floor.","sw.gap":"360 ÷ {I} ≈ {k}, not a whole number, so copies leave a <b>gap</b> and cannot tile a floor alone.","sw.try":"Try it: change the number of sides and watch the triangles and the corner angle change; try 3, 4 and 6 for tiling.",
  "name":"Polygons: Interior & Exterior Angles",
  "fsub":"n = number of sides; each interior angle of a regular polygon = (n − 2) × 180° ÷ n; exterior angles always add up to 360°",
  "idea":"Diagonals from one corner cut any polygon into n − 2 triangles, and each triangle holds 180°. Walking round the edge you turn a full 360°, one exterior angle at each corner.",
  "p.n":"n: number of sides",
  "ex.honey":"🐝 Honeycomb cells","ex.football":"⚽ Football panels","ex.tiles":"🏠 Floor tiles","ex.stop":"🛑 Stop sign",
  "v.tri":"triangles from one corner","v.S":"sum of interior angles","v.I":"each interior angle","v.E":"each exterior angle","v.d":"diagonals",
  "t1":"{n} sides: from one corner you can draw {d1} diagonals, cutting the shape into {k} triangles. {k} × 180° = {S}°.",
  "t2":"In a regular polygon all angles are equal: each interior angle = {S}° ÷ {n} = {I}°, each exterior angle = 360° ÷ {n} = {E}°. Together they make 180°.",
  "t3y":"360° ÷ {I}° = {q}, a whole number, so copies of this shape fit round a point with no gap: it can tile a floor.",
  "t3n":"360° ÷ {I}° = {q}, not a whole number, so copies leave a gap. Only regular triangles, squares and hexagons tile a floor on their own.",
  "t4.honey":"Ask: why do bees build hexagons? They fit with no gaps and enclose the most honey for the least wax. Each corner is {I}° here.",
  "t4.football":"A classic football has 12 pentagons and 20 hexagons. At each corner 108° + 120° + 120° = 348°, less than 360°, so the panels curve into a ball.",
  "t4.tiles":"Ask: why are most floor tiles squares? Four corners of {I}° would have to meet at each point. Try octagon tiles: what shape fills the gaps?",
  "t4.stop":"A stop sign is a regular octagon, so drivers know it even from behind or in fog. Each corner is {I}°, each exterior angle {E}°.",
  "q1":"On the board: a regular polygon with {n} sides. Find the sum of its interior angles, each interior angle and each exterior angle.",
  "q2":"Find the sum of the interior angles of a polygon with {n} sides.",
  "q3":"Each exterior angle of a regular polygon is {e}°. How many sides does it have?",
  "q4":"Each interior angle of a regular polygon is {i}°. How many sides does it have?",
  "s3a":"Exterior angles add up to 360°, so n = 360° ÷ exterior angle",
  "s4a":"Exterior angle = 180° − {i}° = {e}°",
  "und.e":"exterior angle {e}° → n = {n}","und.i":"interior angle {i}° → n = {n}","und.s":"angle sum {s}° → n = {n}",
  "c.int":"interior","c.ext":"exterior","c.tri":"{k} triangles","c.gap":"gap {g}°","c.nogap":"no gap: tiles",
  "ex.tangram":"🧩 Tangram and tilings",
  "t4.tangram":"Tangram: 7 pieces (5 triangles, a square and a parallelogram) fit into one square. Of the regular polygons, only triangles, squares and hexagons tile a floor with no gaps.",
  "q5":"Can regular {n}-gons tile a floor with no gaps?",
  "s5a":"each interior angle of a regular {n}-gon is {I}°; the angles round a point must make 360°",
  "a5y":"yes: exactly {k} meet at a point",
  "a5n":"no: {k} is not a whole number"
 },
 es:{
  "sw.n3":"triángulo regular","sw.n4":"cuadrado","sw.n5":"pentágono regular","sw.n6":"hexágono regular","sw.n7":"heptágono regular","sw.n8":"octógono regular","sw.n9":"eneágono regular","sw.n10":"decágono regular","sw.n12":"dodecágono regular","sw.nN":"polígono regular de {n} lados","sw.honey":"Las abejas construyen las celdas del panal.","sw.football":"Un balón se cose con paneles.","sw.tiles":"Las baldosas del suelo deben encajar sin huecos.","sw.stop":"La señal de stop tiene una forma que los conductores reconocen de un vistazo.","sw.tangram":"Los rompecabezas de tangram usan piezas planas.","sw.shape":"Aquí la figura es un <b>{name}</b>: {n} lados iguales y {n} vértices iguales.","sw.one":"Ya es <b>1 triángulo</b> (no hacen falta diagonales).","sw.diag":"Traza líneas desde un vértice hasta los demás (diagonales): cortan la figura en <b>{tri} triángulos</b>.","sw.t180":"Los ángulos de cada triángulo suman 180° (grados; media vuelta).","sw.sum":"Todos los ángulos interiores juntos: {tri} × 180 = <b>{S}°</b>. Repartidos por igual entre {n} vértices: {S} ÷ {n} {eq} <b>{I}°</b> cada uno.","sw.ext":"Al recorrer el borde giras 360° en total, así que cada giro de fuera (ángulo exterior) es 360 ÷ {n} {eq2} {E}°. Interior + exterior en un vértice = 180°.","sw.tile":"360 ÷ {I} = {k}, un número entero, así que las copias encajan alrededor de un punto <b>sin huecos</b>: pueden cubrir un suelo.","sw.gap":"360 ÷ {I} ≈ {k}, no es un número entero, así que las copias dejan un <b>hueco</b> y no pueden cubrir un suelo solas.","sw.try":"Pruébalo: cambia el número de lados y mira cómo cambian los triángulos y el ángulo de cada vértice; prueba 3, 4 y 6 para cubrir un suelo.",
  "name":"Polígonos: ángulos interiores y exteriores",
  "fsub":"n = número de lados; cada ángulo interior de un polígono regular = (n − 2) × 180° ÷ n; los ángulos exteriores siempre suman 360°",
  "idea":"Las diagonales desde un vértice dividen cualquier polígono en n − 2 triángulos, y cada triángulo suma 180°. Al recorrer el borde giras 360° en total, un ángulo exterior en cada vértice.",
  "p.n":"n: número de lados",
  "ex.honey":"🐝 Celdas de un panal","ex.football":"⚽ Paneles de un balón","ex.tiles":"🏠 Baldosas del suelo","ex.stop":"🛑 Señal de stop",
  "v.tri":"triángulos desde un vértice","v.S":"suma de ángulos interiores","v.I":"cada ángulo interior","v.E":"cada ángulo exterior","v.d":"diagonales",
  "t1":"{n} lados: desde un vértice salen {d1} diagonales que cortan la figura en {k} triángulos. {k} × 180° = {S}°.",
  "t2":"En un polígono regular todos los ángulos son iguales: cada interior = {S}° ÷ {n} = {I}°, cada exterior = 360° ÷ {n} = {E}°. Juntos suman 180°.",
  "t3y":"360° ÷ {I}° = {q}, un número entero: las copias de esta figura encajan alrededor de un punto sin huecos y pueden cubrir un suelo.",
  "t3n":"360° ÷ {I}° = {q}, no es entero: las copias dejan un hueco. Solo triángulos, cuadrados y hexágonos regulares cubren un suelo por sí solos.",
  "t4.honey":"Pregunta: ¿por qué las abejas hacen hexágonos? Encajan sin huecos y guardan más miel con menos cera. Aquí cada vértice mide {I}°.",
  "t4.football":"Un balón clásico tiene 12 pentágonos y 20 hexágonos. En cada vértice 108° + 120° + 120° = 348°, menos de 360°, y los paneles se curvan en una esfera.",
  "t4.tiles":"Pregunta: ¿por qué casi todas las baldosas son cuadradas? En cada punto deben juntarse vértices de {I}°. Con baldosas octogonales, ¿qué figura llena los huecos?",
  "t4.stop":"La señal de stop es un octógono regular: se reconoce incluso de espaldas o con niebla. Cada vértice mide {I}° y cada ángulo exterior {E}°.",
  "q1":"En la pizarra: un polígono regular de {n} lados. Halla la suma de sus ángulos interiores, cada ángulo interior y cada ángulo exterior.",
  "q2":"Halla la suma de los ángulos interiores de un polígono de {n} lados.",
  "q3":"Cada ángulo exterior de un polígono regular mide {e}°. ¿Cuántos lados tiene?",
  "q4":"Cada ángulo interior de un polígono regular mide {i}°. ¿Cuántos lados tiene?",
  "s3a":"Los ángulos exteriores suman 360°, así que n = 360° ÷ ángulo exterior",
  "s4a":"Ángulo exterior = 180° − {i}° = {e}°",
  "und.e":"ángulo exterior {e}° → n = {n}","und.i":"ángulo interior {i}° → n = {n}","und.s":"suma de ángulos {s}° → n = {n}",
  "c.int":"interior","c.ext":"exterior","c.tri":"{k} triángulos","c.gap":"hueco {g}°","c.nogap":"sin hueco: encaja",
  "ex.tangram":"🧩 Tangram y teselados",
  "t4.tangram":"Tangram: 7 piezas (5 triángulos, un cuadrado y un paralelogramo) forman un cuadrado. De los polígonos regulares, solo triángulos, cuadrados y hexágonos cubren un suelo sin huecos.",
  "q5":"¿Pueden polígonos regulares de {n} lados cubrir un suelo sin huecos?",
  "s5a":"cada ángulo interior de un polígono regular de {n} lados mide {I}°; alrededor de un punto deben sumar 360°",
  "a5y":"sí: se juntan exactamente {k} en un punto",
  "a5n":"no: {k} no es un número entero"
 },
 hi:{
  "sw.n3":"समबाहु त्रिभुज","sw.n4":"वर्ग","sw.n5":"सम पंचभुज","sw.n6":"सम षट्भुज","sw.n7":"सम सप्तभुज","sw.n8":"सम अष्टभुज","sw.n9":"सम नवभुज","sw.n10":"सम दशभुज","sw.n12":"सम द्वादशभुज","sw.nN":"{n} भुजाओं वाला सम बहुभुज","sw.honey":"मधुमक्खियाँ छत्ते के खाने बनाती हैं।","sw.football":"फ़ुटबॉल टुकड़ों को सिलकर बनती है।","sw.tiles":"फ़र्श की टाइलें बिना खाली जगह के जुड़नी चाहिए।","sw.stop":"रुकने के संकेत (स्टॉप) का आकार चालक एक नज़र में पहचान लेते हैं।","sw.tangram":"टैनग्राम पहेलियों में चपटे टुकड़े होते हैं।","sw.shape":"यहाँ आकृति एक <b>{name}</b> है: {n} बराबर भुजाएँ और {n} बराबर कोने।","sw.one":"यह पहले से ही <b>1 त्रिभुज</b> है (विकर्णों की ज़रूरत नहीं)।","sw.diag":"एक कोने से बाकी कोनों तक रेखाएँ खींचिए (विकर्ण): वे आकृति को <b>{tri} त्रिभुजों</b> में काट देती हैं।","sw.t180":"हर त्रिभुज के कोणों का योग 180° (डिग्री; आधा चक्कर) होता है।","sw.sum":"सभी अंतः कोण मिलाकर: {tri} × 180 = <b>{S}°</b>। {n} कोनों में बराबर बाँटने पर: {S} ÷ {n} {eq} <b>{I}°</b> हर एक।","sw.ext":"किनारे के साथ पूरा चक्कर लगाने पर आप कुल 360° मुड़ते हैं, इसलिए हर बाहरी मोड़ (बाह्य कोण) 360 ÷ {n} {eq2} {E}° है। एक कोने पर अंदर + बाहर = 180°।","sw.tile":"360 ÷ {I} = {k}, एक पूर्ण संख्या, इसलिए प्रतियाँ एक बिंदु के चारों ओर <b>बिना खाली जगह</b> के फिट होती हैं: वे फ़र्श ढक सकती हैं।","sw.gap":"360 ÷ {I} ≈ {k}, पूर्ण संख्या नहीं, इसलिए प्रतियों के बीच <b>खाली जगह</b> बचती है और वे अकेले फ़र्श नहीं ढक सकतीं।","sw.try":"करके देखिए: भुजाओं की संख्या बदलिए और त्रिभुजों तथा कोने के कोण को बदलते देखिए; फ़र्श ढकने के लिए 3, 4 और 6 आज़माइए।",
  "name":"बहुभुज: अंतः और बाह्य कोण",
  "fsub":"n = भुजाओं की संख्या; समबहुभुज का प्रत्येक अंतः कोण = (n − 2) × 180° ÷ n; बाह्य कोणों का योग सदा 360° होता है",
  "idea":"एक शीर्ष से खींचे गए विकर्ण किसी भी बहुभुज को n − 2 त्रिभुजों में बाँटते हैं, और हर त्रिभुज में 180° होते हैं। किनारे के साथ पूरा चक्कर लगाने पर आप कुल 360° मुड़ते हैं, हर शीर्ष पर एक बाह्य कोण।",
  "p.n":"n: भुजाओं की संख्या",
  "ex.honey":"🐝 मधुमक्खी के छत्ते के खाने","ex.football":"⚽ फ़ुटबॉल के टुकड़े","ex.tiles":"🏠 फ़र्श की टाइलें","ex.stop":"🛑 रुकने का संकेत (स्टॉप)",
  "v.tri":"एक शीर्ष से त्रिभुज","v.S":"अंतः कोणों का योग","v.I":"प्रत्येक अंतः कोण","v.E":"प्रत्येक बाह्य कोण","v.d":"विकर्ण",
  "t1":"{n} भुजाएँ: एक शीर्ष से {d1} विकर्ण खिंचते हैं, जो आकृति को {k} त्रिभुजों में बाँटते हैं। {k} × 180° = {S}°।",
  "t2":"समबहुभुज में सभी कोण बराबर होते हैं: प्रत्येक अंतः कोण = {S}° ÷ {n} = {I}°, प्रत्येक बाह्य कोण = 360° ÷ {n} = {E}°। दोनों मिलकर 180° बनाते हैं।",
  "t3y":"360° ÷ {I}° = {q}, एक पूर्ण संख्या, इसलिए इस आकृति की प्रतियाँ एक बिंदु के चारों ओर बिना खाली जगह के बैठती हैं: इससे फ़र्श ढका जा सकता है।",
  "t3n":"360° ÷ {I}° = {q}, पूर्ण संख्या नहीं, इसलिए प्रतियों के बीच खाली जगह बचती है। केवल सम त्रिभुज, वर्ग और षट्भुज अकेले फ़र्श ढक सकते हैं।",
  "t4.honey":"पूछिए: मधुमक्खियाँ षट्भुज क्यों बनाती हैं? वे बिना खाली जगह के जुड़ते हैं और कम मोम में अधिक शहद रखते हैं। यहाँ हर शीर्ष {I}° है।",
  "t4.football":"पारंपरिक फ़ुटबॉल में 12 पंचभुज और 20 षट्भुज होते हैं। हर शीर्ष पर 108° + 120° + 120° = 348°, जो 360° से कम है, इसलिए टुकड़े मुड़कर गेंद बनाते हैं।",
  "t4.tiles":"पूछिए: अधिकतर टाइलें वर्गाकार क्यों होती हैं? हर बिंदु पर {I}° के शीर्ष मिलने चाहिए। अष्टभुज टाइलों के बीच की खाली जगह किस आकृति से भरेगी?",
  "t4.stop":"रुकने का संकेत एक सम अष्टभुज है, इसलिए चालक उसे पीछे से या कोहरे में भी पहचान लेते हैं। हर शीर्ष {I}° और हर बाह्य कोण {E}° है।",
  "q1":"बोर्ड पर: {n} भुजाओं वाला एक समबहुभुज। इसके अंतः कोणों का योग, प्रत्येक अंतः कोण और प्रत्येक बाह्य कोण ज्ञात कीजिए।",
  "q2":"{n} भुजाओं वाले बहुभुज के अंतः कोणों का योग ज्ञात कीजिए।",
  "q3":"एक समबहुभुज का प्रत्येक बाह्य कोण {e}° है। उसकी कितनी भुजाएँ हैं?",
  "q4":"एक समबहुभुज का प्रत्येक अंतः कोण {i}° है। उसकी कितनी भुजाएँ हैं?",
  "s3a":"बाह्य कोणों का योग 360° है, इसलिए n = 360° ÷ बाह्य कोण",
  "s4a":"बाह्य कोण = 180° − {i}° = {e}°",
  "und.e":"बाह्य कोण {e}° → n = {n}","und.i":"अंतः कोण {i}° → n = {n}","und.s":"कोणों का योग {s}° → n = {n}",
  "c.int":"अंतः","c.ext":"बाह्य","c.tri":"{k} त्रिभुज","c.gap":"खाली {g}°","c.nogap":"कोई खाली जगह नहीं",
  "ex.tangram":"🧩 टैनग्राम और खपरैल-जड़ाई",
  "t4.tangram":"टैनग्राम: 7 टुकड़े (5 त्रिभुज, एक वर्ग और एक समांतर चतुर्भुज) मिलकर एक वर्ग बनाते हैं। सम बहुभुजों में केवल त्रिभुज, वर्ग और षट्भुज ही फ़र्श को बिना खाली जगह ढकते हैं।",
  "q5":"क्या {n} भुजाओं वाले सम बहुभुज फ़र्श को बिना खाली जगह ढक सकते हैं?",
  "s5a":"{n} भुजाओं वाले सम बहुभुज का हर अंतः कोण {I}° है; एक बिंदु के चारों ओर कोणों का योग 360° होना चाहिए",
  "a5y":"हाँ: एक बिंदु पर ठीक {k} मिलते हैं",
  "a5n":"नहीं: {k} पूर्ण संख्या नहीं है"
 },
 te:{
  "sw.n3":"సమబాహు త్రిభుజం","sw.n4":"చతురస్రం","sw.n5":"క్రమ పంచభుజి","sw.n6":"క్రమ షడ్భుజి","sw.n7":"క్రమ సప్తభుజి","sw.n8":"క్రమ అష్టభుజి","sw.n9":"క్రమ నవభుజి","sw.n10":"క్రమ దశభుజి","sw.n12":"క్రమ ద్వాదశభుజి","sw.nN":"{n} భుజాల క్రమ బహుభుజి","sw.honey":"తేనెటీగలు తేనెతుట్టె గదులను కడతాయి.","sw.football":"ఫుట్‌బాల్‌ను ఫలకాలతో కుడతారు.","sw.tiles":"నేల టైల్స్ ఖాళీ లేకుండా అతుక్కోవాలి.","sw.stop":"స్టాప్ బోర్డు ఆకారాన్ని డ్రైవర్లు ఒక్క చూపులో గుర్తిస్తారు.","sw.tangram":"టాంగ్రామ్ పజిల్స్‌లో చదునైన ముక్కలు ఉంటాయి.","sw.shape":"ఇక్కడ ఆకారం ఒక <b>{name}</b>: {n} సమాన భుజాలు, {n} సమాన మూలలు.","sw.one":"ఇది ఇప్పటికే <b>1 త్రిభుజం</b> (కర్ణాలు అవసరం లేదు).","sw.diag":"ఒక మూల నుంచి మిగతా మూలలకు గీతలు గీయండి (కర్ణాలు): అవి ఆకారాన్ని ముక్కలుగా కోస్తాయి. త్రిభుజాల సంఖ్య: <b>{tri}</b>.","sw.t180":"ప్రతి త్రిభుజంలోని కోణాల మొత్తం 180° (డిగ్రీలు; సగం చుట్టు).","sw.sum":"అన్ని అంతర కోణాలు కలిపి: {tri} × 180 = <b>{S}°</b>. మూలల సంఖ్య {n}, అన్నిటికీ సమానంగా పంచితే: {S} ÷ {n} {eq} <b>{I}°</b> ఒక్కోటి.","sw.ext":"అంచు వెంట ఒక చుట్టు తిరిగితే మొత్తం 360° తిరుగుతారు, కాబట్టి ప్రతి బయటి మలుపు (బాహ్య కోణం) 360 ÷ {n} {eq2} {E}°. ఒక మూల దగ్గర లోపలి + బయటి = 180°.","sw.tile":"360 ÷ {I} = {k}, ఇది పూర్ణ సంఖ్య, కాబట్టి నకళ్లు ఒక బిందువు చుట్టూ <b>ఖాళీ లేకుండా</b> అమరుతాయి: అవి నేలను పరచగలవు.","sw.gap":"360 ÷ {I} ≈ {k}, ఇది పూర్ణ సంఖ్య కాదు, కాబట్టి నకళ్ల మధ్య <b>ఖాళీ</b> మిగులుతుంది; అవి ఒంటరిగా నేలను పరచలేవు.","sw.try":"ప్రయత్నించండి: భుజాల సంఖ్యను మార్చి త్రిభుజాలు, మూల కోణం మారడం చూడండి; నేల పరచడానికి 3, 4, 6 ప్రయత్నించండి.",
  "name":"బహుభుజులు: అంతర, బాహ్య కోణాలు",
  "fsub":"n = భుజాల సంఖ్య; క్రమ బహుభుజి ప్రతి అంతర కోణం = (n − 2) × 180° ÷ n; బాహ్య కోణాల మొత్తం ఎప్పుడూ 360°",
  "idea":"ఒక శీర్షం నుంచి గీసిన కర్ణాలు ఏ బహుభుజినైనా n − 2 త్రిభుజాలుగా విభజిస్తాయి; ప్రతి త్రిభుజంలో 180°. అంచు వెంట ఒక చుట్టు తిరిగితే మొత్తం 360° తిరుగుతారు, ప్రతి శీర్షం దగ్గర ఒక బాహ్య కోణం.",
  "p.n":"n: భుజాల సంఖ్య",
  "ex.honey":"🐝 తేనెతుట్టె గదులు","ex.football":"⚽ ఫుట్‌బాల్ ఫలకాలు","ex.tiles":"🏠 నేల టైల్స్","ex.stop":"🛑 స్టాప్ బోర్డు",
  "v.tri":"ఒక శీర్షం నుంచి త్రిభుజాలు","v.S":"అంతర కోణాల మొత్తం","v.I":"ప్రతి అంతర కోణం","v.E":"ప్రతి బాహ్య కోణం","v.d":"కర్ణాలు",
  "t1":"{n} భుజాలు: ఒక శీర్షం నుంచి {d1} కర్ణాలు గీయవచ్చు, అవి పటాన్ని {k} త్రిభుజాలుగా చేస్తాయి. {k} × 180° = {S}°.",
  "t2":"క్రమ బహుభుజిలో అన్ని కోణాలు సమానం: ప్రతి అంతర కోణం = {S}° ÷ {n} = {I}°, ప్రతి బాహ్య కోణం = 360° ÷ {n} = {E}°. రెండూ కలిపి 180°.",
  "t3y":"360° ÷ {I}° = {q}, పూర్ణ సంఖ్య, కాబట్టి ఈ ఆకారపు నకళ్లు ఒక బిందువు చుట్టూ ఖాళీ లేకుండా అమరుతాయి: నేలను పరచవచ్చు.",
  "t3n":"360° ÷ {I}° = {q}, పూర్ణ సంఖ్య కాదు, కాబట్టి నకళ్ల మధ్య ఖాళీ మిగులుతుంది. క్రమ త్రిభుజాలు, చతురస్రాలు, షడ్భుజులు మాత్రమే ఒంటరిగా నేలను పరుస్తాయి.",
  "t4.honey":"అడగండి: తేనెటీగలు షడ్భుజులే ఎందుకు కడతాయి? అవి ఖాళీ లేకుండా అతుక్కుంటాయి, తక్కువ మైనంతో ఎక్కువ తేనె పడతాయి. ఇక్కడ ప్రతి శీర్షం {I}°.",
  "t4.football":"సాంప్రదాయ ఫుట్‌బాల్‌లో 12 పంచభుజులు, 20 షడ్భుజులు ఉంటాయి. ప్రతి శీర్షం దగ్గర 108° + 120° + 120° = 348°, 360° కంటే తక్కువ, కాబట్టి ఫలకాలు వంగి బంతి అవుతాయి.",
  "t4.tiles":"అడగండి: చాలా టైల్స్ చతురస్రాకారంలో ఎందుకు ఉంటాయి? ప్రతి బిందువు దగ్గర {I}° శీర్షాలు కలవాలి. అష్టభుజి టైల్స్ మధ్య ఖాళీని ఏ ఆకారం నింపుతుంది?",
  "t4.stop":"స్టాప్ బోర్డు ఒక క్రమ అష్టభుజి, కాబట్టి వెనుక నుంచి లేదా పొగమంచులో కూడా డ్రైవర్లు గుర్తిస్తారు. ప్రతి శీర్షం {I}°, ప్రతి బాహ్య కోణం {E}°.",
  "q1":"బోర్డుపై: {n} భుజాల క్రమ బహుభుజి. దాని అంతర కోణాల మొత్తం, ప్రతి అంతర కోణం, ప్రతి బాహ్య కోణం కనుగొనండి.",
  "q2":"{n} భుజాల బహుభుజి అంతర కోణాల మొత్తం కనుగొనండి.",
  "q3":"ఒక క్రమ బహుభుజి ప్రతి బాహ్య కోణం {e}°. దానికి ఎన్ని భుజాలు?",
  "q4":"ఒక క్రమ బహుభుజి ప్రతి అంతర కోణం {i}°. దానికి ఎన్ని భుజాలు?",
  "s3a":"బాహ్య కోణాల మొత్తం 360°, కాబట్టి n = 360° ÷ బాహ్య కోణం",
  "s4a":"బాహ్య కోణం = 180° − {i}° = {e}°",
  "und.e":"బాహ్య కోణం {e}° → n = {n}","und.i":"అంతర కోణం {i}° → n = {n}","und.s":"కోణాల మొత్తం {s}° → n = {n}",
  "c.int":"అంతర","c.ext":"బాహ్య","c.tri":"{k} త్రిభుజాలు","c.gap":"ఖాళీ {g}°","c.nogap":"ఖాళీ లేదు",
  "ex.tangram":"🧩 టాంగ్రామ్, టైలింగ్",
  "t4.tangram":"టాంగ్రామ్: 7 ముక్కలు (5 త్రిభుజాలు, ఒక చతురస్రం, ఒక సమాంతర చతుర్భుజం) కలిసి ఒక చతురస్రం అవుతాయి. క్రమ బహుభుజుల్లో త్రిభుజాలు, చతురస్రాలు, షడ్భుజులు మాత్రమే ఖాళీ లేకుండా నేలను కప్పుతాయి.",
  "q5":"{n} భుజాల క్రమ బహుభుజులు ఖాళీ లేకుండా నేలను కప్పగలవా?",
  "s5a":"{n} భుజాల క్రమ బహుభుజి ప్రతి అంతర కోణం {I}°; ఒక బిందువు చుట్టూ కోణాల మొత్తం 360° కావాలి",
  "a5y":"అవును: ఒక బిందువు వద్ద సరిగ్గా {k} కలుస్తాయి",
  "a5n":"కాదు: {k} పూర్ణ సంఖ్య కాదు"
 },
 ta:{
  "sw.n3":"சமபக்க முக்கோணம்","sw.n4":"சதுரம்","sw.n5":"ஒழுங்கு ஐங்கோணம்","sw.n6":"ஒழுங்கு அறுகோணம்","sw.n7":"ஒழுங்கு எழுகோணம்","sw.n8":"ஒழுங்கு எண்கோணம்","sw.n9":"ஒழுங்கு நவகோணம்","sw.n10":"ஒழுங்கு பதின்கோணம்","sw.n12":"ஒழுங்கு பன்னிருகோணம்","sw.nN":"{n} பக்க ஒழுங்கு பலகோணம்","sw.honey":"தேனீக்கள் தேன்கூட்டு அறைகளைக் கட்டுகின்றன.","sw.football":"கால்பந்து துண்டுகளைத் தைத்து உருவாக்கப்படுகிறது.","sw.tiles":"தரை ஓடுகள் இடைவெளி இன்றிப் பொருந்த வேண்டும்.","sw.stop":"நிறுத்தக் குறியின் வடிவத்தை ஓட்டுநர்கள் ஒரே பார்வையில் அறிவார்கள்.","sw.tangram":"டாங்கிராம் புதிர்களில் தட்டையான துண்டுகள் உள்ளன.","sw.shape":"இங்கே வடிவம் ஒரு <b>{name}</b>: {n} சம பக்கங்கள், {n} சம மூலைகள்.","sw.one":"இது ஏற்கெனவே <b>1 முக்கோணம்</b> (மூலைவிட்டங்கள் தேவையில்லை).","sw.diag":"ஒரு மூலையிலிருந்து மற்ற மூலைகளுக்குக் கோடுகள் வரையுங்கள் (மூலைவிட்டங்கள்): அவை வடிவத்தைத் துண்டுகளாக வெட்டுகின்றன. முக்கோணங்களின் எண்ணிக்கை: <b>{tri}</b>.","sw.t180":"ஒவ்வொரு முக்கோணத்தின் கோணங்களின் கூடுதல் 180° (பாகைகள்; அரைச் சுற்று).","sw.sum":"எல்லா உட்கோணங்களும் சேர்ந்து: {tri} × 180 = <b>{S}°</b>. மூலைகள் {n}; சமமாகப் பகிர்ந்தால்: {S} ÷ {n} {eq} <b>{I}°</b> ஒவ்வொன்றும்.","sw.ext":"விளிம்பைச் சுற்றி நடந்தால் மொத்தம் 360° திரும்புவீர்கள், எனவே ஒவ்வொரு வெளித் திருப்பமும் (வெளிக்கோணம்) 360 ÷ {n} {eq2} {E}°. ஒரு மூலையில் உள் + வெளி = 180°.","sw.tile":"360 ÷ {I} = {k}, இது முழு எண், எனவே நகல்கள் ஒரு புள்ளியைச் சுற்றி <b>இடைவெளி இன்றி</b> பொருந்துகின்றன: அவற்றால் தரையை மூட முடியும்.","sw.gap":"360 ÷ {I} ≈ {k}, இது முழு எண் அல்ல, எனவே நகல்களுக்கு இடையே <b>இடைவெளி</b> விழுகிறது; அவை தனியாகத் தரையை மூட முடியாது.","sw.try":"முயன்று பாருங்கள்: பக்கங்களின் எண்ணிக்கையை மாற்றி, முக்கோணங்களும் மூலைக் கோணமும் மாறுவதைப் பாருங்கள்; தரை மூட 3, 4, 6 முயலுங்கள்.",
  "name":"பலகோணங்கள்: உட்கோணங்களும் வெளிக்கோணங்களும்",
  "fsub":"n = பக்கங்களின் எண்ணிக்கை; ஒழுங்கு பலகோணத்தின் ஒவ்வொரு உட்கோணமும் = (n − 2) × 180° ÷ n; வெளிக்கோணங்களின் கூடுதல் எப்போதும் 360°",
  "idea":"ஒரு முனையிலிருந்து வரையும் மூலைவிட்டங்கள் எந்தப் பலகோணத்தையும் n − 2 முக்கோணங்களாகப் பிரிக்கின்றன; ஒவ்வொரு முக்கோணத்திலும் 180°. விளிம்பைச் சுற்றி நடந்தால் மொத்தம் 360° திரும்புவீர்கள், ஒவ்வொரு முனையிலும் ஒரு வெளிக்கோணம்.",
  "p.n":"n: பக்கங்களின் எண்ணிக்கை",
  "ex.honey":"🐝 தேன்கூட்டு அறைகள்","ex.football":"⚽ கால்பந்துத் துண்டுகள்","ex.tiles":"🏠 தரை ஓடுகள்","ex.stop":"🛑 நிறுத்தக் குறி",
  "v.tri":"ஒரு முனையிலிருந்து முக்கோணங்கள்","v.S":"உட்கோணங்களின் கூடுதல்","v.I":"ஒவ்வொரு உட்கோணம்","v.E":"ஒவ்வொரு வெளிக்கோணம்","v.d":"மூலைவிட்டங்கள்",
  "t1":"{n} பக்கங்கள்: ஒரு முனையிலிருந்து {d1} மூலைவிட்டங்கள் வரையலாம்; அவை வடிவத்தை {k} முக்கோணங்களாக வெட்டுகின்றன. {k} × 180° = {S}°.",
  "t2":"ஒழுங்கு பலகோணத்தில் எல்லாக் கோணங்களும் சமம்: ஒவ்வொரு உட்கோணம் = {S}° ÷ {n} = {I}°, ஒவ்வொரு வெளிக்கோணம் = 360° ÷ {n} = {E}°. இரண்டும் சேர்ந்து 180°.",
  "t3y":"360° ÷ {I}° = {q}, முழு எண்; எனவே இந்த வடிவத்தின் நகல்கள் ஒரு புள்ளியைச் சுற்றி இடைவெளி இன்றிப் பொருந்தும்: தரையை மூடலாம்.",
  "t3n":"360° ÷ {I}° = {q}, முழு எண் அல்ல; எனவே நகல்களுக்கு இடையே இடைவெளி இருக்கும். ஒழுங்கு முக்கோணம், சதுரம், அறுகோணம் மட்டுமே தனியாகத் தரையை மூடும்.",
  "t4.honey":"கேளுங்கள்: தேனீக்கள் ஏன் அறுகோணங்களைக் கட்டுகின்றன? அவை இடைவெளி இன்றிப் பொருந்தும், குறைந்த மெழுகில் அதிகத் தேனை வைக்கும். இங்கு ஒவ்வொரு முனையும் {I}°.",
  "t4.football":"பாரம்பரியக் கால்பந்தில் 12 ஐங்கோணங்களும் 20 அறுகோணங்களும் உள்ளன. ஒவ்வொரு முனையிலும் 108° + 120° + 120° = 348°, 360°-ஐ விடக் குறைவு; எனவே துண்டுகள் வளைந்து பந்தாகின்றன.",
  "t4.tiles":"கேளுங்கள்: பெரும்பாலான ஓடுகள் ஏன் சதுரமாக உள்ளன? ஒவ்வொரு புள்ளியிலும் {I}° முனைகள் சந்திக்க வேண்டும். எண்கோண ஓடுகளின் இடைவெளியை எந்த வடிவம் நிரப்பும்?",
  "t4.stop":"நிறுத்தக் குறி ஒரு ஒழுங்கு எண்கோணம்; பின்புறமிருந்தோ பனியிலோ கூட ஓட்டுநர்கள் அதை அறிவார்கள். ஒவ்வொரு முனையும் {I}°, ஒவ்வொரு வெளிக்கோணமும் {E}°.",
  "q1":"பலகையில்: {n} பக்கங்கள் கொண்ட ஒழுங்கு பலகோணம். அதன் உட்கோணங்களின் கூடுதல், ஒவ்வொரு உட்கோணம், ஒவ்வொரு வெளிக்கோணம் காண்க.",
  "q2":"{n} பக்கங்கள் கொண்ட பலகோணத்தின் உட்கோணங்களின் கூடுதல் காண்க.",
  "q3":"ஓர் ஒழுங்கு பலகோணத்தின் ஒவ்வொரு வெளிக்கோணமும் {e}°. அதற்கு எத்தனை பக்கங்கள்?",
  "q4":"ஓர் ஒழுங்கு பலகோணத்தின் ஒவ்வொரு உட்கோணமும் {i}°. அதற்கு எத்தனை பக்கங்கள்?",
  "s3a":"வெளிக்கோணங்களின் கூடுதல் 360°, எனவே n = 360° ÷ வெளிக்கோணம்",
  "s4a":"வெளிக்கோணம் = 180° − {i}° = {e}°",
  "und.e":"வெளிக்கோணம் {e}° → n = {n}","und.i":"உட்கோணம் {i}° → n = {n}","und.s":"கோணக் கூடுதல் {s}° → n = {n}",
  "c.int":"உட்கோணம்","c.ext":"வெளிக்கோணம்","c.tri":"{k} முக்கோணங்கள்","c.gap":"இடைவெளி {g}°","c.nogap":"இடைவெளி இல்லை",
  "ex.tangram":"🧩 டாங்கிராமும் ஓடு பதித்தலும்",
  "t4.tangram":"டாங்கிராம்: 7 துண்டுகள் (5 முக்கோணங்கள், ஒரு சதுரம், ஓர் இணைகரம்) சேர்ந்து ஒரு சதுரம் ஆகின்றன. ஒழுங்குப் பலகோணங்களில் முக்கோணம், சதுரம், அறுங்கோணம் மட்டுமே இடைவெளியின்றித் தரையை மூடும்.",
  "q5":"{n} பக்க ஒழுங்குப் பலகோணங்கள் இடைவெளியின்றித் தரையை மூட முடியுமா?",
  "s5a":"{n} பக்க ஒழுங்குப் பலகோணத்தின் ஒவ்வொரு உட்கோணமும் {I}°; ஒரு புள்ளியைச் சுற்றிக் கோணங்களின் கூடுதல் 360° ஆக வேண்டும்",
  "a5y":"ஆம்: ஒரு புள்ளியில் சரியாக {k} சந்திக்கும்",
  "a5n":"இல்லை: {k} முழு எண் அல்ல"
 },
 kn:{
  "sw.n3":"ಸಮಬಾಹು ತ್ರಿಭುಜ","sw.n4":"ಚೌಕ","sw.n5":"ನಿಯಮಿತ ಪಂಚಭುಜ","sw.n6":"ನಿಯಮಿತ ಷಡ್ಭುಜ","sw.n7":"ನಿಯಮಿತ ಸಪ್ತಭುಜ","sw.n8":"ನಿಯಮಿತ ಅಷ್ಟಭುಜ","sw.n9":"ನಿಯಮಿತ ನವಭುಜ","sw.n10":"ನಿಯಮಿತ ದಶಭುಜ","sw.n12":"ನಿಯಮಿತ ದ್ವಾದಶಭುಜ","sw.nN":"{n} ಬಾಹುಗಳ ನಿಯಮಿತ ಬಹುಭುಜಾಕೃತಿ","sw.honey":"ಜೇನುನೊಣಗಳು ಜೇನುಗೂಡಿನ ಕೋಣೆಗಳನ್ನು ಕಟ್ಟುತ್ತವೆ.","sw.football":"ಫುಟ್‌ಬಾಲ್ ಅನ್ನು ತುಂಡುಗಳನ್ನು ಹೊಲಿದು ಮಾಡುತ್ತಾರೆ.","sw.tiles":"ನೆಲದ ಟೈಲ್ಸ್ ಖಾಲಿ ಇಲ್ಲದೆ ಹೊಂದಿಕೊಳ್ಳಬೇಕು.","sw.stop":"ಸ್ಟಾಪ್ ಫಲಕದ ಆಕಾರವನ್ನು ಚಾಲಕರು ಒಂದೇ ನೋಟದಲ್ಲಿ ಗುರುತಿಸುತ್ತಾರೆ.","sw.tangram":"ಟ್ಯಾಂಗ್ರಾಮ್ ಒಗಟುಗಳಲ್ಲಿ ಚಪ್ಪಟೆ ತುಂಡುಗಳಿರುತ್ತವೆ.","sw.shape":"ಇಲ್ಲಿ ಆಕೃತಿ ಒಂದು <b>{name}</b>: {n} ಸಮ ಬಾಹುಗಳು, {n} ಸಮ ಮೂಲೆಗಳು.","sw.one":"ಇದು ಈಗಾಗಲೇ <b>1 ತ್ರಿಭುಜ</b> (ಕರ್ಣಗಳ ಅಗತ್ಯವಿಲ್ಲ).","sw.diag":"ಒಂದು ಮೂಲೆಯಿಂದ ಉಳಿದ ಮೂಲೆಗಳಿಗೆ ರೇಖೆಗಳನ್ನು ಎಳೆಯಿರಿ (ಕರ್ಣಗಳು): ಅವು ಆಕೃತಿಯನ್ನು ತುಂಡುಗಳಾಗಿ ಕತ್ತರಿಸುತ್ತವೆ. ತ್ರಿಭುಜಗಳ ಸಂಖ್ಯೆ: <b>{tri}</b>.","sw.t180":"ಪ್ರತಿ ತ್ರಿಭುಜದ ಕೋನಗಳ ಮೊತ್ತ 180° (ಡಿಗ್ರಿ; ಅರ್ಧ ಸುತ್ತು).","sw.sum":"ಎಲ್ಲಾ ಒಳಕೋನಗಳು ಸೇರಿ: {tri} × 180 = <b>{S}°</b>. ಮೂಲೆಗಳು {n}; ಸಮವಾಗಿ ಹಂಚಿದರೆ: {S} ÷ {n} {eq} <b>{I}°</b> ಪ್ರತಿಯೊಂದೂ.","sw.ext":"ಅಂಚಿನುದ್ದಕ್ಕೂ ಒಂದು ಸುತ್ತು ನಡೆದರೆ ಒಟ್ಟು 360° ತಿರುಗುತ್ತೀರಿ, ಆದ್ದರಿಂದ ಪ್ರತಿ ಹೊರಗಿನ ತಿರುವು (ಬಾಹ್ಯ ಕೋನ) 360 ÷ {n} {eq2} {E}°. ಒಂದು ಮೂಲೆಯಲ್ಲಿ ಒಳಗಿನದು + ಹೊರಗಿನದು = 180°.","sw.tile":"360 ÷ {I} = {k}, ಇದು ಪೂರ್ಣ ಸಂಖ್ಯೆ, ಆದ್ದರಿಂದ ಪ್ರತಿಗಳು ಒಂದು ಬಿಂದುವಿನ ಸುತ್ತ <b>ಖಾಲಿ ಇಲ್ಲದೆ</b> ಹೊಂದಿಕೊಳ್ಳುತ್ತವೆ: ಅವು ನೆಲವನ್ನು ಹಾಸಬಲ್ಲವು.","sw.gap":"360 ÷ {I} ≈ {k}, ಇದು ಪೂರ್ಣ ಸಂಖ್ಯೆಯಲ್ಲ, ಆದ್ದರಿಂದ ಪ್ರತಿಗಳ ನಡುವೆ <b>ಖಾಲಿ</b> ಉಳಿಯುತ್ತದೆ; ಅವು ಒಂಟಿಯಾಗಿ ನೆಲವನ್ನು ಹಾಸಲಾರವು.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಬಾಹುಗಳ ಸಂಖ್ಯೆಯನ್ನು ಬದಲಿಸಿ, ತ್ರಿಭುಜಗಳು ಮತ್ತು ಮೂಲೆಯ ಕೋನ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ; ನೆಲ ಹಾಸಲು 3, 4, 6 ಪ್ರಯತ್ನಿಸಿ.",
  "name":"ಬಹುಭುಜಾಕೃತಿಗಳು: ಒಳ ಮತ್ತು ಬಾಹ್ಯ ಕೋನಗಳು",
  "fsub":"n = ಬಾಹುಗಳ ಸಂಖ್ಯೆ; ನಿಯಮಿತ ಬಹುಭುಜಾಕೃತಿಯ ಪ್ರತಿ ಒಳಕೋನ = (n − 2) × 180° ÷ n; ಬಾಹ್ಯ ಕೋನಗಳ ಮೊತ್ತ ಯಾವಾಗಲೂ 360°",
  "idea":"ಒಂದು ಶೃಂಗದಿಂದ ಎಳೆದ ಕರ್ಣಗಳು ಯಾವುದೇ ಬಹುಭುಜಾಕೃತಿಯನ್ನು n − 2 ತ್ರಿಭುಜಗಳಾಗಿ ವಿಭಜಿಸುತ್ತವೆ; ಪ್ರತಿ ತ್ರಿಭುಜದಲ್ಲಿ 180°. ಅಂಚಿನುದ್ದಕ್ಕೂ ಒಂದು ಸುತ್ತು ನಡೆದರೆ ಒಟ್ಟು 360° ತಿರುಗುತ್ತೀರಿ, ಪ್ರತಿ ಶೃಂಗದಲ್ಲಿ ಒಂದು ಬಾಹ್ಯ ಕೋನ.",
  "p.n":"n: ಬಾಹುಗಳ ಸಂಖ್ಯೆ",
  "ex.honey":"🐝 ಜೇನುಗೂಡಿನ ಕೋಣೆಗಳು","ex.football":"⚽ ಫುಟ್‌ಬಾಲ್ ತುಂಡುಗಳು","ex.tiles":"🏠 ನೆಲದ ಟೈಲ್ಸ್","ex.stop":"🛑 ಸ್ಟಾಪ್ ಫಲಕ",
  "v.tri":"ಒಂದು ಶೃಂಗದಿಂದ ತ್ರಿಭುಜಗಳು","v.S":"ಒಳಕೋನಗಳ ಮೊತ್ತ","v.I":"ಪ್ರತಿ ಒಳಕೋನ","v.E":"ಪ್ರತಿ ಬಾಹ್ಯ ಕೋನ","v.d":"ಕರ್ಣಗಳು",
  "t1":"{n} ಬಾಹುಗಳು: ಒಂದು ಶೃಂಗದಿಂದ {d1} ಕರ್ಣಗಳನ್ನು ಎಳೆಯಬಹುದು; ಅವು ಆಕೃತಿಯನ್ನು {k} ತ್ರಿಭುಜಗಳಾಗಿ ಕತ್ತರಿಸುತ್ತವೆ. {k} × 180° = {S}°.",
  "t2":"ನಿಯಮಿತ ಬಹುಭುಜಾಕೃತಿಯಲ್ಲಿ ಎಲ್ಲಾ ಕೋನಗಳು ಸಮ: ಪ್ರತಿ ಒಳಕೋನ = {S}° ÷ {n} = {I}°, ಪ್ರತಿ ಬಾಹ್ಯ ಕೋನ = 360° ÷ {n} = {E}°. ಎರಡೂ ಸೇರಿ 180°.",
  "t3y":"360° ÷ {I}° = {q}, ಪೂರ್ಣ ಸಂಖ್ಯೆ; ಆದ್ದರಿಂದ ಈ ಆಕೃತಿಯ ಪ್ರತಿಗಳು ಒಂದು ಬಿಂದುವಿನ ಸುತ್ತ ಖಾಲಿ ಇಲ್ಲದೆ ಹೊಂದುತ್ತವೆ: ನೆಲ ಹಾಸಬಹುದು.",
  "t3n":"360° ÷ {I}° = {q}, ಪೂರ್ಣ ಸಂಖ್ಯೆಯಲ್ಲ; ಆದ್ದರಿಂದ ಪ್ರತಿಗಳ ನಡುವೆ ಖಾಲಿ ಉಳಿಯುತ್ತದೆ. ನಿಯಮಿತ ತ್ರಿಭುಜ, ಚೌಕ, ಷಡ್ಭುಜ ಮಾತ್ರ ಒಂಟಿಯಾಗಿ ನೆಲ ಹಾಸಬಲ್ಲವು.",
  "t4.honey":"ಕೇಳಿ: ಜೇನುನೊಣಗಳು ಷಡ್ಭುಜಗಳನ್ನೇ ಏಕೆ ಕಟ್ಟುತ್ತವೆ? ಅವು ಖಾಲಿ ಇಲ್ಲದೆ ಜೋಡಿಸುತ್ತವೆ, ಕಡಿಮೆ ಮೇಣದಲ್ಲಿ ಹೆಚ್ಚು ಜೇನು ಹಿಡಿಯುತ್ತವೆ. ಇಲ್ಲಿ ಪ್ರತಿ ಶೃಂಗ {I}°.",
  "t4.football":"ಸಾಂಪ್ರದಾಯಿಕ ಫುಟ್‌ಬಾಲ್‌ನಲ್ಲಿ 12 ಪಂಚಭುಜಗಳು ಮತ್ತು 20 ಷಡ್ಭುಜಗಳಿವೆ. ಪ್ರತಿ ಶೃಂಗದಲ್ಲಿ 108° + 120° + 120° = 348°, 360° ಕ್ಕಿಂತ ಕಡಿಮೆ; ಆದ್ದರಿಂದ ತುಂಡುಗಳು ಬಾಗಿ ಚೆಂಡಾಗುತ್ತವೆ.",
  "t4.tiles":"ಕೇಳಿ: ಹೆಚ್ಚಿನ ಟೈಲ್ಸ್ ಚೌಕಾಕಾರವೇಕೆ? ಪ್ರತಿ ಬಿಂದುವಿನಲ್ಲಿ {I}° ಶೃಂಗಗಳು ಸೇರಬೇಕು. ಅಷ್ಟಭುಜ ಟೈಲ್ಸ್ ನಡುವಿನ ಖಾಲಿಯನ್ನು ಯಾವ ಆಕೃತಿ ತುಂಬುತ್ತದೆ?",
  "t4.stop":"ಸ್ಟಾಪ್ ಫಲಕ ಒಂದು ನಿಯಮಿತ ಅಷ್ಟಭುಜ; ಹಿಂದಿನಿಂದ ಅಥವಾ ಮಂಜಿನಲ್ಲೂ ಚಾಲಕರು ಅದನ್ನು ಗುರುತಿಸುತ್ತಾರೆ. ಪ್ರತಿ ಶೃಂಗ {I}°, ಪ್ರತಿ ಬಾಹ್ಯ ಕೋನ {E}°.",
  "q1":"ಫಲಕದಲ್ಲಿ: {n} ಬಾಹುಗಳ ನಿಯಮಿತ ಬಹುಭುಜಾಕೃತಿ. ಅದರ ಒಳಕೋನಗಳ ಮೊತ್ತ, ಪ್ರತಿ ಒಳಕೋನ ಮತ್ತು ಪ್ರತಿ ಬಾಹ್ಯ ಕೋನ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"{n} ಬಾಹುಗಳ ಬಹುಭುಜಾಕೃತಿಯ ಒಳಕೋನಗಳ ಮೊತ್ತ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"ಒಂದು ನಿಯಮಿತ ಬಹುಭುಜಾಕೃತಿಯ ಪ್ರತಿ ಬಾಹ್ಯ ಕೋನ {e}°. ಅದಕ್ಕೆ ಎಷ್ಟು ಬಾಹುಗಳಿವೆ?",
  "q4":"ಒಂದು ನಿಯಮಿತ ಬಹುಭುಜಾಕೃತಿಯ ಪ್ರತಿ ಒಳಕೋನ {i}°. ಅದಕ್ಕೆ ಎಷ್ಟು ಬಾಹುಗಳಿವೆ?",
  "s3a":"ಬಾಹ್ಯ ಕೋನಗಳ ಮೊತ್ತ 360°, ಆದ್ದರಿಂದ n = 360° ÷ ಬಾಹ್ಯ ಕೋನ",
  "s4a":"ಬಾಹ್ಯ ಕೋನ = 180° − {i}° = {e}°",
  "und.e":"ಬಾಹ್ಯ ಕೋನ {e}° → n = {n}","und.i":"ಒಳಕೋನ {i}° → n = {n}","und.s":"ಕೋನಗಳ ಮೊತ್ತ {s}° → n = {n}",
  "c.int":"ಒಳಕೋನ","c.ext":"ಬಾಹ್ಯ","c.tri":"{k} ತ್ರಿಭುಜಗಳು","c.gap":"ಖಾಲಿ {g}°","c.nogap":"ಖಾಲಿ ಇಲ್ಲ",
  "ex.tangram":"🧩 ಟ್ಯಾಂಗ್ರಾಮ್ ಮತ್ತು ಹಾಸುಗಲ್ಲು ವಿನ್ಯಾಸ",
  "t4.tangram":"ಟ್ಯಾಂಗ್ರಾಮ್: 7 ತುಂಡುಗಳು (5 ತ್ರಿಭುಜಗಳು, ಒಂದು ಚೌಕ, ಒಂದು ಸಮಾಂತರ ಚತುರ್ಭುಜ) ಸೇರಿ ಒಂದು ಚೌಕವಾಗುತ್ತವೆ. ನಿಯಮಿತ ಬಹುಭುಜಗಳಲ್ಲಿ ತ್ರಿಭುಜ, ಚೌಕ, ಷಡ್ಭುಜ ಮಾತ್ರ ಖಾಲಿ ಇಲ್ಲದೆ ನೆಲವನ್ನು ಮುಚ್ಚುತ್ತವೆ.",
  "q5":"{n} ಬಾಹುಗಳ ನಿಯಮಿತ ಬಹುಭುಜಗಳು ಖಾಲಿ ಇಲ್ಲದೆ ನೆಲವನ್ನು ಮುಚ್ಚಬಲ್ಲವೇ?",
  "s5a":"{n} ಬಾಹುಗಳ ನಿಯಮಿತ ಬಹುಭುಜದ ಪ್ರತಿ ಒಳಕೋನ {I}°; ಒಂದು ಬಿಂದುವಿನ ಸುತ್ತ ಕೋನಗಳ ಮೊತ್ತ 360° ಆಗಬೇಕು",
  "a5y":"ಹೌದು: ಒಂದು ಬಿಂದುವಿನಲ್ಲಿ ಸರಿಯಾಗಿ {k} ಸೇರುತ್ತವೆ",
  "a5n":"ಇಲ್ಲ: {k} ಪೂರ್ಣ ಸಂಖ್ಯೆಯಲ್ಲ"
 }
},
// words a teacher may type: law = the topic, ex.<id> = each example; polyw = route boost; the other groups are read by parse()
kw:{
  en:{law:["polygon","interior angle","exterior angle","hexagon","pentagon","octagon"],
    ex:{honey:["honeycomb","honey","bee"],football:["football","soccer ball","panel"],tiles:["floor tile","tiles","tiling"],stop:["stop sign","traffic sign"],tangram:["tangram", "tessellation"]},
    param:{n:["sides"]},
    polyw:["polygon","hexagon","pentagon","octagon","heptagon","nonagon","decagon","dodecagon","how many sides","number of sides","honeycomb","stop sign","tangram","tessellation"],
    extw:["exterior","outside"],sumw:["sum","total"],sidew:["sides","sided","-gon"],
    g3:["triangle"],g4:["square","rectangle"],g5:["pentagon"],g6:["hexagon"],g7:["heptagon"],g8:["octagon"],g9:["nonagon"],g10:["decagon"],g12:["dodecagon"]},
  es:{law:["polígono","poligono","ángulo interior","ángulos interiores","ángulo exterior","ángulos exteriores"],
    ex:{honey:["panal","abeja","miel"],football:["balón","balon","fútbol"],tiles:["baldosa","azulejo","suelo"],stop:["señal de stop","señal de alto","stop"],tangram:["tangram", "teselado"]},
    param:{n:["lados"]},
    polyw:["polígono","poligono","hexágono","pentágono","octógono","octágono","decágono","cuántos lados","panal","señal de stop","tangram","teselado"],
    extw:["exterior"],sumw:["suma","total"],sidew:["lados"],
    g3:["triángulo"],g4:["cuadrado"],g5:["pentágono"],g6:["hexágono"],g7:["heptágono"],g8:["octógono","octágono","octogonal"],g9:["eneágono"],g10:["decágono"],g12:["dodecágono"]},
  hi:{law:["बहुभुज","अंतः कोण","अन्तः कोण","बाह्य कोण","षट्भुज","अष्टभुज","पंचभुज"],
    ex:{honey:["मधुमक्खी","छत्ते","शहद"],football:["फ़ुटबॉल","फुटबॉल"],tiles:["टाइल","फ़र्श","फर्श"],stop:["स्टॉप","रुकने का संकेत"],tangram:["टैनग्राम", "खपरैल-जड़ाई"]},
    param:{n:["भुजा"]},
    polyw:["बहुभुज","षट्भुज","अष्टभुज","पंचभुज","कितनी भुजा","छत्ते","टैनग्राम"],
    extw:["बाह्य"],sumw:["योग"],sidew:["भुजा"],
    g3:["त्रिभुज"],g4:["वर्ग","चतुर्भुज"],g5:["पंचभुज"],g6:["षट्भुज"],g7:["सप्तभुज"],g8:["अष्टभुज"],g9:["नवभुज"],g10:["दशभुज"],g12:["द्वादशभुज"]},
  te:{law:["బహుభుజి","బహుభుజు","అంతర కోణ","బాహ్య కోణ","షడ్భుజి","అష్టభుజి","పంచభుజి"],
    ex:{honey:["తేనెతుట్టె","తేనెటీగ","తేనె"],football:["ఫుట్‌బాల్","ఫుట్బాల్"],tiles:["టైల్","నేల"],stop:["స్టాప్"],tangram:["టాంగ్రామ్", "టైలింగ్"]},
    param:{n:["భుజాల"]},
    polyw:["బహుభుజి","బహుభుజు","షడ్భుజి","అష్టభుజి","పంచభుజి","ఎన్ని భుజాలు","తేనెతుట్టె","టాంగ్రామ్"],
    extw:["బాహ్య"],sumw:["మొత్తం"],sidew:["భుజాల","భుజాలు"],
    g3:["త్రిభుజ"],g4:["చతురస్ర"],g5:["పంచభుజి"],g6:["షడ్భుజి"],g7:["సప్తభుజి"],g8:["అష్టభుజి"],g9:["నవభుజి"],g10:["దశభుజి"],g12:["ద్వాదశభుజి"]},
  ta:{law:["பலகோண","உட்கோண","வெளிக்கோண","அறுகோண","எண்கோண","ஐங்கோண"],
    ex:{honey:["தேன்கூ","தேனீ"],football:["கால்பந்து"],tiles:["ஓடு","தரை"],stop:["நிறுத்தக் குறி","ஸ்டாப்"],tangram:["டாங்கிராம்", "ஓடு பதித்தல்"]},
    param:{n:["பக்கங்க"]},
    polyw:["பலகோண","அறுகோண","எண்கோண","ஐங்கோண","எத்தனை பக்கங்கள்","தேன்கூ","டாங்கிராம்"],
    extw:["வெளிக்கோண"],sumw:["கூடுதல்","மொத்த"],sidew:["பக்க"],
    g3:["முக்கோண"],g4:["சதுர"],g5:["ஐங்கோண"],g6:["அறுகோண"],g7:["எழுகோண"],g8:["எண்கோண"],g9:["நவகோண"],g10:["பதின்கோண"],g12:["பன்னிருகோண"]},
  kn:{law:["ಬಹುಭುಜಾಕೃತಿ","ಒಳಕೋನ","ಬಾಹ್ಯ ಕೋನ","ಷಡ್ಭುಜ","ಅಷ್ಟಭುಜ","ಪಂಚಭುಜ"],
    ex:{honey:["ಜೇನುಗೂಡು","ಜೇನುಗೂಡಿನ","ಜೇನುನೊಣ"],football:["ಫುಟ್‌ಬಾಲ್","ಫುಟ್ಬಾಲ್"],tiles:["ಟೈಲ್","ನೆಲ"],stop:["ಸ್ಟಾಪ್"],tangram:["ಟ್ಯಾಂಗ್ರಾಮ್", "ಹಾಸುಗಲ್ಲು ವಿನ್ಯಾಸ"]},
    param:{n:["ಬಾಹು"]},
    polyw:["ಬಹುಭುಜಾಕೃತಿ","ಷಡ್ಭುಜ","ಅಷ್ಟಭುಜ","ಪಂಚಭುಜ","ಎಷ್ಟು ಬಾಹು","ಜೇನುಗೂಡ","ಟ್ಯಾಂಗ್ರಾಮ್"],
    extw:["ಬಾಹ್ಯ"],sumw:["ಮೊತ್ತ"],sidew:["ಬಾಹು"],
    g3:["ತ್ರಿಭುಜ"],g4:["ಚೌಕ","ಚತುರ್ಭುಜ"],g5:["ಪಂಚಭುಜ"],g6:["ಷಡ್ಭುಜ"],g7:["ಸಪ್ತಭುಜ"],g8:["ಅಷ್ಟಭುಜ"],g9:["ನವಭುಜ"],g10:["ದಶಭುಜ"],g12:["ದ್ವಾದಶಭುಜ"]}
}
});
})(window.TB);
