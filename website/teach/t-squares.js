// Squares, Square Roots & Cubes — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='squares', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const U=s=>s?' '+s:'';
// prime factors and the smallest multiplier that makes n a perfect square (k=2) or cube (k=3)
const PF=n=>{ const f=[]; let m=Math.max(1,Math.round(n)); for(let d=2;d*d<=m;d++) while(m%d===0){ f.push(d); m/=d; } if(m>1) f.push(m); return f; };
const MUL=(n,k)=>{ const c={}; PF(n).forEach(d=>c[d]=(c[d]||0)+1); let m=1; Object.keys(c).forEach(d=>{ const r=c[d]%k; if(r) m*=Math.pow(+d,k-r); }); return m; };
TB.topic({
id:ID, subj:'math', ord:54, short:"n² · √n² = n · n³",
hint:[],
// square root / cube root / perfect square / squared / cubed / square garden (any language): this topic, not area, volume or surds
route:[{kw:'sqw',s:14}],
formula:'n² = n × n ;  √(n²) = n ;  n³ = n × n × n ;  ∛(n³) = n',
params:{ s:{l:'p.s',u:'',min:1,max:100,step:0.1} },
examples:[
  {id:'garden',set:{s:12},col:'#43a047',sq:true},
  {id:'tiles',set:{s:15},col:'#ef6c00',sq:true},
  {id:'box',set:{s:8},col:'#a1887f',sq:false},
  {id:'pattern',set:{s:6},col:'#1e88e5',sq:true}
],
calc(p){ const s=clamp(+p.s||1,1,100), A=s*s, V=A*s, n=Math.round(s), int=Math.abs(s-n)<1e-9, lo=Math.floor(s), hi=Math.ceil(s);
  return {s,A,V,int,n,lo,hi,lo2:lo*lo,hi2:hi*hi,odd:2*n-1,P:4*s}; },
vals(p,r,ex){ const u=exT(this,ex,'u'), u2=exT(this,ex,'u2'), u3=exT(this,ex,'u3');
  return [[tx('v.s'),fmt(r.s)+U(u)],[tx('v.A'),fmt(r.A)+U(u2)],[tx('v.V'),fmt(r.V)+U(u3)],['√'+fmt(r.A),fmt(r.s)],['∛'+fmt(r.V),fmt(r.s)],[tx('v.ps'),tx(r.int?'c.yes':'c.no')]]; },
simple(p,r,ex){ const out=[], f=fmt, N=v=>+String(fmt(v)).replace(/,/g,''), eq=(x,res)=>Math.abs(x-N(res))<1e-9*Math.max(1,Math.abs(x))?'=':'≈', s=f(r.s), ns=N(r.s);
  if(ex.id==='garden') out.push(`A square garden has sides ${s} m (metres) long.`);
  else if(ex.id==='tiles') out.push(`A square floor is ${s} tiles long on each side.`);
  else if(ex.id==='box') out.push(`A cube-shaped box has every edge ${s} cm (centimetres) long.`);
  else out.push(`Dots are set out in a square: ${s} dots along each side.`);
  if(ex.id==='box'){
    out.push('<b>Cubing</b> a number means multiplying three copies of it together: it counts the little 1 cm cubes that fill the box. The <b>cube root</b> goes back from that count to the edge.');
    out.push(`${s} × ${s} × ${s} ${eq(ns*ns*ns,r.V)} <b>${f(r.V)} cm³</b> (cubic centimetres: little cubes 1 cm on each side).`);
    out.push(`Going back: the cube root of ${f(r.V)} is ${eq(ns*ns*ns,r.V)==='='?'':'about '}${s}, because ${s} × ${s} × ${s} gives it back.`);
    out.push(`If the edge doubles to ${f(2*r.s)} cm, the box holds 2 × 2 × 2 = 8 times as much: ${f(8*r.V)} cm³.`); }
  else { const u2=ex.id==='garden'?' m² (square metres: squares 1 m on each side)':' '+exT(this,ex,'u2');
    out.push('<b>Squaring</b> a number means multiplying it by itself: it counts the little squares inside a square. The <b>square root</b> goes backwards, from that count to the side.');
    out.push(`${s} × ${s} ${eq(ns*ns,r.A)} <b>${f(r.A)}${u2}</b>. Going back: the square root of ${f(r.A)} is ${eq(ns*ns,r.A)==='='?'':'about '}${s}.`);
    out.push(r.int?`${f(r.A)} is a <b>perfect square</b>: a whole number times itself.`+(ex.id==='pattern'&&r.odd>1?` It is also 1 + 3 + 5 + … + ${r.odd}: each new L-shaped layer adds the next odd number.`:'')
      :`${f(r.A)} is <b>not a perfect square</b> (a whole number times itself): it lies between ${r.lo2} (${r.lo} × ${r.lo}) and ${r.hi2} (${r.hi} × ${r.hi}).`);
    if(ex.id==='garden') out.push(`To fence it you need the side: 4 × ${s} ${eq(4*ns,r.P)} ${f(r.P)} m of fence.`);
    if(ex.id==='tiles') out.push(`Doubling the side to ${f(2*r.s)} needs 4 times the tiles (${f(4*r.A)}), not twice as many.`); }
  out.push(`Try it: move the side slider and watch the gold number grow much faster than the side.`);
  return out; },
talk(p,r,ex){ const o={s:fmt(r.s),A:fmt(r.A),V:fmt(r.V),u:exT(this,ex,'u'),u2:exT(this,ex,'u2'),u3:exT(this,ex,'u3'),o:r.odd,lo:r.lo,hi:r.hi,lo2:r.lo2,hi2:r.hi2,P:fmt(r.P),s2:fmt(2*r.s),A4:fmt(4*r.A),V8:fmt(8*r.V)};
  const N=Math.max(2,Math.round(r.s*r.s)), mm=MUL(N,2);
  return [tx('t1',o),tx('t2',o),tx(r.int?'t3.i':'t3.f',o),tx('t4.'+ex.id,o),tx('t5',{n:N,f:PF(N).join(' × '),m:mm,q:N*mm,r:fmt(Math.sqrt(N*mm))})]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H,THEME.sky,THEME.sky);
  const u=exT(this,ex,'u'), u2=exT(this,ex,'u2'), u3=exT(this,ex,'u3'), fin=t>=999, ph=fin?1:(t%8)/8, g=fin?1:clamp(ph/0.7,0,1);
  readout(c,[exName(this,ex),`${fmt(r.s)}² = ${fmt(r.A)}   ·   √${fmt(r.A)} = ${fmt(r.s)}`,`${fmt(r.s)}³ = ${fmt(r.V)}   ·   ∛${fmt(r.V)} = ${fmt(r.s)}`],20,12);
  // the square: side s, filled row by row (or by L-shaped odd layers in the pattern example)
  const X=70, Y=150, S=290, k=r.int&&r.n<=30?r.n:Math.min(Math.ceil(r.s),30), cell=S/r.s, grid=r.int&&r.n<=30;
  c.save();
  c.fillStyle=ex.id==='garden'?'#2e7d32':THEME.panel; c.fillRect(X,Y,S,S);
  if(ex.id==='pattern'&&grid){ const layers=fin?r.n:Math.max(1,Math.ceil(g*r.n));
    for(let i=0;i<r.n;i++) for(let j=0;j<r.n;j++){ const L=Math.max(i,j); if(L>=layers) continue; c.fillStyle=L%2?'#64b5f6':'#1e88e5'; c.beginPath(); c.arc(X+(i+0.5)*cell,Y+S-(j+0.5)*cell,Math.max(1.5,cell*0.36),0,7); c.fill(); } }
  else { const rows=Math.ceil(g*r.s*1000)/1000, hFill=Math.min(rows,r.s)*cell;
    c.fillStyle=ex.id==='garden'?'#66bb6a':ex.col; c.globalAlpha=ex.id==='tiles'?0.85:0.7; c.fillRect(X,Y+S-hFill,S,hFill); c.globalAlpha=1;
    if(ex.id==='tiles'&&grid){ for(let i=0;i<r.n;i++) for(let j=0;j<r.n;j++){ if((j+1)*cell>hFill+0.5) continue; if((i+j)%2){ c.fillStyle='#ffe0b2'; c.fillRect(X+i*cell,Y+S-(j+1)*cell,cell,cell); } } }
    if(ex.id==='garden'){ c.font=Math.round(Math.max(10,Math.min(26,cell*0.8)))+'px '+CF; c.textAlign='center'; c.textBaseline='middle'; const m=Math.min(k,8); for(let i=0;i<m;i++) c.fillText('🌼',X+S*(i+0.5)/m,Y+S-hFill*0.5+((i%2)?12:-12)); } }
  if(k<=30){ c.strokeStyle=ex.id==='garden'?'#a5d6a7':THEME.grid; c.lineWidth=1; c.beginPath(); for(let i=1;i<k;i++){ const q=Math.min(i*S/k,S); c.moveTo(X+q,Y); c.lineTo(X+q,Y+S); c.moveTo(X,Y+q); c.lineTo(X+S,Y+q); } c.stroke(); }
  c.strokeStyle=ex.sq?THEME.gold:THEME.ink; c.lineWidth=ex.id==='garden'?6:3; c.strokeRect(X,Y,S,S);
  c.restore();
  label(c,fmt(r.s)+U(u),X+S/2,Y+S+20,THEME.ink,16); label(c,fmt(r.s)+U(u),X-30,Y+S/2,THEME.ink,15);
  label(c,fmt(r.s)+'² = '+fmt(r.A)+U(u2),X+S/2,Y+S+56,ex.sq?THEME.gold:THEME.ink,19);
  // the cube: side s, growing layer by layer
  const e=180, cx=560, cy=430, dx=e*0.5, dy=-e*0.36, lay=r.int&&r.n<=12?r.n:10, hh=e*(fin?1:Math.max(1/lay,Math.ceil(g*lay)/lay));
  const face=(pts,col)=>{ c.fillStyle=col; c.beginPath(); pts.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])); c.closePath(); c.fill(); c.stroke(); };
  const base=ex.id==='box'?'#a1887f':THEME.vel;
  c.save(); c.strokeStyle=THEME.ink; c.lineWidth=2;
  // ghost of the full cube
  c.setLineDash([6,6]); c.strokeRect(cx,cy-e,e,e); c.beginPath(); c.moveTo(cx,cy-e); c.lineTo(cx+dx,cy-e+dy); c.lineTo(cx+e+dx,cy-e+dy); c.lineTo(cx+e,cy-e); c.moveTo(cx+e+dx,cy-e+dy); c.lineTo(cx+e+dx,cy+dy); c.lineTo(cx+e,cy); c.stroke(); c.setLineDash([]);
  face([[cx,cy],[cx+e,cy],[cx+e,cy-hh],[cx,cy-hh]],base);
  face([[cx+e,cy],[cx+e+dx,cy+dy],[cx+e+dx,cy+dy-hh],[cx+e,cy-hh]],ex.id==='box'?'#8d6e63':THEME.path);
  face([[cx,cy-hh],[cx+e,cy-hh],[cx+e+dx,cy-hh+dy],[cx+dx,cy-hh+dy]],ex.id==='box'?'#bcaaa4':THEME.sky2);
  c.globalAlpha=0.5; c.beginPath(); for(let i=1;i<lay;i++){ const q=i*e/lay; c.moveTo(cx+q,cy); c.lineTo(cx+q,cy-hh); if(q<hh){ c.moveTo(cx,cy-q); c.lineTo(cx+e,cy-q); } c.moveTo(cx+q+dx*0,cy-hh); c.lineTo(cx+q+dx,cy-hh+dy); } c.stroke(); c.globalAlpha=1;
  if(ex.id==='box'){ c.strokeStyle='#5d4037'; c.lineWidth=5; c.beginPath(); c.moveTo(cx+e/2,cy-hh); c.lineTo(cx+e/2+dx,cy-hh+dy); c.stroke(); }
  c.restore();
  label(c,fmt(r.s)+U(u),cx+e/2,cy+20,THEME.ink,16);
  label(c,fmt(r.s)+'³ = '+fmt(r.V)+U(u3),cx+e/2+dx/2,cy+56,ex.sq?THEME.ink:THEME.gold,19);
  if(r.int&&r.n<=30) label(c,'1 + 3 + 5 + … + '+r.odd+' = '+fmt(r.A),X+S/2,Y-22,THEME.muted,15);
  else label(c,r.lo2+' < '+fmt(r.A)+' < '+r.hi2,X+S/2,Y-22,THEME.muted,15);
},
problems(p,r,ex){
  const s=fmt(r.s);
  const cur={from:true,q:tx('q1',{s}),steps:[`${s}² = ${s} × ${s} = ${fmt(r.A)}`,`${s}³ = ${s} × ${s} × ${s} = ${fmt(r.V)}`,`√${fmt(r.A)} = ${s}`],ans:`${s}² = ${fmt(r.A)},  ${s}³ = ${fmt(r.V)}`};
  const s2=pick([8,9,10,11,12,13,14,15,16,18,20,25]);
  const q2={q:tx('q2',{A:s2*s2}),steps:[`√${s2*s2} = ${s2}`,tx('s2b',{s:s2,P:4*s2})],ans:tx('a2',{s:s2,P:4*s2})};
  const s3=pick([3,4,5,6,7,9,10,11,12]);
  const q3={q:tx('q3',{V:s3**3}),steps:[tx('s3a',{V:s3**3}),`${s3} × ${s3} × ${s3} = ${s3**3}`],ans:s3+' cm'};
  const n4=pick([20,30,40,50,60,70,80,90,110,130,150,200,300]), a4=Math.floor(Math.sqrt(n4));
  const q4={q:tx('q4',{n:n4}),steps:[`${a4}² = ${a4*a4},  ${a4+1}² = ${(a4+1)*(a4+1)}`,`${a4*a4} < ${n4} < ${(a4+1)*(a4+1)}`],ans:`${a4} < √${n4} < ${a4+1}`};
  const n5=pick([12,18,20,28,45,50,72,75,98,108]), f5=PF(n5), m5=MUL(n5,2);
  const q5={q:tx('q5',{n:n5}),steps:[n5+' = '+f5.join(' × '),tx('s5',{m:m5}),n5+' × '+m5+' = '+(n5*m5)+' = '+Math.round(Math.sqrt(n5*m5))+'²'],ans:String(m5)};
  const n6=pick([24,40,54,72,108,135,250]), f6=PF(n6), m6=MUL(n6,3);
  const q6={q:tx('q6',{n:n6}),steps:[n6+' = '+f6.join(' × '),tx('s6',{m:m6}),n6+' × '+m6+' = '+(n6*m6)+' = '+Math.round(Math.cbrt(n6*m6))+'³'],ans:String(m6)};
  return [cur,q2,q3,q4,q5,q6]; },
// one number: a side (default), an area or square to take the root of, or a volume / cube to take the cube root of
parse(q,nums,setP,x){ const ns=nums.filter(n=>n.kind!=='used'&&n.v>0); if(!ns.length) return; const n0=ns[0], v=n0.v, K=x.KW;
  ns.forEach(n=>{ if(n.v===v) n.kind='used'; });
  const after=x.raw.slice(n0.at,n0.at+16).toLowerCase(), sqU=/²|\^\s*2|sq|वर्ग मी|చ\.మీ|சதுர|ಚ\.ಮೀ/.test(after), cuU=/³|\^\s*3|cubic|घन से|ఘన సెం|கன செ|ಘನ ಸೆಂ/.test(after);
  const side=x.has(q,K.side||[]), cr=x.has(q,K.cr||[])||cuU||(!side&&x.has(q,K.vol||[])), sr=!cr&&(x.has(q,K.sr||[])||sqU||(!side&&x.has(q,K.area||[])));
  if(cr){ const s=Math.cbrt(v); setP('s',s,'∛'+fmt(v)+' = '+fmt(s)); }
  else if(sr){ const s=Math.sqrt(v); setP('s',s,'√'+fmt(v)+' = '+fmt(s)); }
  else setP('s',v,tx('v.s')+' = '+fmt(v)); },
tests:[
  ["en","a square garden has an area of 144 m²: find the side using the square root","garden",{"s":12}],
  ["en","tile counting: a square floor 15 × 15 tiles, how many tiles? perfect square","tiles",{"s":15}],
  ["en","cube box with side 8 cm: volume as a cube number, 8 cubed","box",{"s":8}],
  ["en","perfect squares in a dot pattern with 6 rows of 6 dots","pattern",{"s":6}],
  ["en","cube root of 1728","pattern",{"s":12}],
  ["es","jardín cuadrado de 169 m² de área: halla el lado con la raíz cuadrada","garden",{"s":13}],
  ["es","raíz cúbica de 512: caja cúbica","box",{"s":8}],
  ["hi","वर्गाकार बगीचे का क्षेत्रफल 144 वर्ग मीटर है, वर्गमूल से भुजा ज्ञात कीजिए","garden",{"s":12}],
  ["hi","घनाकार डिब्बे की भुजा 8 cm, घन संख्या","box",{"s":8}],
  ["te","చతురస్రాకార తోట వైశాల్యం 144 చ.మీ, వర్గమూలంతో భుజం కనుగొనండి","garden",{"s":12}],
  ["ta","கனசதுரப் பெட்டியின் கனஅளவு 512 cm³, கனமூலம்","box",{"s":8}],
  ["kn","ಪೂರ್ಣ ವರ್ಗ: 15 × 15 ಟೈಲ್‌ಗಳ ಚೌಕ ನೆಲ","tiles",{"s":15}]
],
i18n:{
 en:{
  "name":"Squares, Square Roots & Cubes",
  "fsub":"the square root undoes squaring; the cube root undoes cubing",
  "idea":"A square number counts the unit squares in a square: side × side. A cube number counts the unit cubes in a cube: side × side × side. The square root goes back from the area to the side.",
  "p.s":"side n",
  "ex.garden":"🌼 Square garden: side from area","ex.tiles":"🟧 Counting floor tiles","ex.box":"📦 Cube box volume","ex.pattern":"🔵 Perfect squares in a pattern",
  "garden.u":"m","garden.u2":"m²","garden.u3":"m³","tiles.u":"tiles","tiles.u2":"tiles","tiles.u3":"cubes","box.u":"cm","box.u2":"cm²","box.u3":"cm³","pattern.u":"dots","pattern.u2":"dots","pattern.u3":"cubes",
  "v.s":"side n","v.A":"square n²","v.V":"cube n³","v.ps":"n² a perfect square?",
  "t1":"A square of side {s} {u} covers {s} × {s} = {A} {u2}.",
  "t2":"Going back: √{A} = {s}, because {s} × {s} = {A}. A cube of side {s} holds {s} × {s} × {s} = {V} {u3}.",
  "t3.i":"Ask: why is {A} = 1 + 3 + 5 + … + {o}? (Each new L-shaped layer adds the next odd number.)",
  "t3.f":"{A} is not a perfect square: it lies between {lo2} = {lo}² and {hi2} = {hi}². Ask: which is it closer to?",
  "t4.garden":"To fence a square garden you need its side, so take the square root of the area: fencing = 4 × {s} = {P} {u}.",
  "t4.tiles":"Doubling the side of a square floor to {s2} needs four times the tiles: {A4}, not twice as many.",
  "t4.box":"Doubling the edge of a cube box to {s2} makes it hold 8 times as much: {V8} {u3}.",
  "t4.pattern":"Square numbers 1, 4, 9, 16 … appear in dot patterns, chessboards and square seating plans.",
  "q1":"On the board: side {s}. Find {s}² and {s}³, and check the square root.",
  "q2":"A square garden has an area of {A} m². How long is each side, and how much fencing goes around it?","s2b":"fencing = 4 × {s} = {P} m","a2":"side {s} m, fencing {P} m",
  "q3":"A cube-shaped box holds {V} cm³. How long is each edge?","s3a":"find the number whose cube is {V}",
  "q4":"Between which two whole numbers does √{n} lie?",
  "c.yes":"yes","c.no":"no",
  "t5":"Prime factors: {n} = {f}. A perfect square needs every prime in pairs, so multiply by {m}: {n} × {m} = {q} = {r}².",
  "q5":"Find the smallest number by which {n} must be multiplied to get a perfect square.",
  "s5":"Pair up equal primes; the unpaired ones multiply to {m}",
  "q6":"Find the smallest number by which {n} must be multiplied to get a perfect cube.",
  "s6":"Group equal primes in threes; complete each group: multiply by {m}"
 },
 es:{
  "name":"Cuadrados, raíces cuadradas y cubos",
  "fsub":"la raíz cuadrada deshace el cuadrado; la raíz cúbica deshace el cubo",
  "idea":"Un número cuadrado cuenta los cuadraditos de un cuadrado: lado × lado. Un número cúbico cuenta los cubitos de un cubo: lado × lado × lado. La raíz cuadrada vuelve del área al lado.",
  "p.s":"lado n",
  "ex.garden":"🌼 Jardín cuadrado: lado a partir del área","ex.tiles":"🟧 Contar baldosas del piso","ex.box":"📦 Volumen de una caja cúbica","ex.pattern":"🔵 Cuadrados perfectos en un patrón",
  "garden.u":"m","garden.u2":"m²","garden.u3":"m³","tiles.u":"baldosas","tiles.u2":"baldosas","tiles.u3":"cubos","box.u":"cm","box.u2":"cm²","box.u3":"cm³","pattern.u":"puntos","pattern.u2":"puntos","pattern.u3":"cubos",
  "v.s":"lado n","v.A":"cuadrado n²","v.V":"cubo n³","v.ps":"¿n² es cuadrado perfecto?",
  "t1":"Un cuadrado de lado {s} {u} cubre {s} × {s} = {A} {u2}.",
  "t2":"De vuelta: √{A} = {s}, porque {s} × {s} = {A}. Un cubo de lado {s} contiene {s} × {s} × {s} = {V} {u3}.",
  "t3.i":"Pregunta: ¿por qué {A} = 1 + 3 + 5 + … + {o}? (Cada nueva capa en forma de L suma el siguiente impar.)",
  "t3.f":"{A} no es cuadrado perfecto: está entre {lo2} = {lo}² y {hi2} = {hi}². Pregunta: ¿a cuál está más cerca?",
  "t4.garden":"Para cercar un jardín cuadrado necesitas el lado, así que sacas la raíz cuadrada del área: cerca = 4 × {s} = {P} {u}.",
  "t4.tiles":"Duplicar el lado del piso a {s2} necesita cuatro veces las baldosas: {A4}, no el doble.",
  "t4.box":"Duplicar la arista de la caja cúbica a {s2} hace que quepa 8 veces más: {V8} {u3}.",
  "t4.pattern":"Los números cuadrados 1, 4, 9, 16 … aparecen en patrones de puntos, tableros de ajedrez y filas de asientos cuadradas.",
  "q1":"En la pizarra: lado {s}. Halla {s}² y {s}³ y comprueba la raíz cuadrada.",
  "q2":"Un jardín cuadrado tiene {A} m² de área. ¿Cuánto mide cada lado y cuánta cerca lleva alrededor?","s2b":"cerca = 4 × {s} = {P} m","a2":"lado {s} m, cerca {P} m",
  "q3":"Una caja cúbica contiene {V} cm³. ¿Cuánto mide cada arista?","s3a":"busca el número cuyo cubo es {V}",
  "q4":"¿Entre qué dos números enteros está √{n}?",
  "c.yes":"sí","c.no":"no",
  "t5":"Factores primos: {n} = {f}. Un cuadrado perfecto necesita cada primo en parejas, así que multiplica por {m}: {n} × {m} = {q} = {r}².",
  "q5":"Halla el menor número por el que hay que multiplicar {n} para obtener un cuadrado perfecto.",
  "s5":"Empareja los primos iguales; los que quedan solos dan {m}",
  "q6":"Halla el menor número por el que hay que multiplicar {n} para obtener un cubo perfecto.",
  "s6":"Agrupa los primos iguales de tres en tres; completa cada grupo: multiplica por {m}"
 },
 hi:{
  "name":"वर्ग, वर्गमूल और घन",
  "fsub":"वर्गमूल वर्ग को उलट देता है; घनमूल घन को उलट देता है",
  "idea":"वर्ग संख्या एक वर्ग में इकाई वर्ग गिनती है: भुजा × भुजा। घन संख्या एक घन में इकाई घन गिनती है: भुजा × भुजा × भुजा। वर्गमूल क्षेत्रफल से वापस भुजा तक ले जाता है।",
  "p.s":"भुजा n",
  "ex.garden":"🌼 वर्गाकार बगीचा: क्षेत्रफल से भुजा","ex.tiles":"🟧 फ़र्श की टाइलें गिनना","ex.box":"📦 घनाकार डिब्बे का आयतन","ex.pattern":"🔵 पैटर्न में पूर्ण वर्ग",
  "garden.u":"m","garden.u2":"m²","garden.u3":"m³","tiles.u":"टाइलें","tiles.u2":"टाइलें","tiles.u3":"घन","box.u":"cm","box.u2":"cm²","box.u3":"cm³","pattern.u":"बिंदु","pattern.u2":"बिंदु","pattern.u3":"घन",
  "v.s":"भुजा n","v.A":"वर्ग n²","v.V":"घन n³","v.ps":"n² पूर्ण वर्ग?",
  "t1":"{s} {u} भुजा वाला वर्ग {s} × {s} = {A} {u2} घेरता है।",
  "t2":"वापस: √{A} = {s}, क्योंकि {s} × {s} = {A}। {s} भुजा वाले घन में {s} × {s} × {s} = {V} {u3} आते हैं।",
  "t3.i":"पूछिए: {A} = 1 + 3 + 5 + … + {o} क्यों? (हर नई L जैसी परत अगली विषम संख्या जोड़ती है।)",
  "t3.f":"{A} पूर्ण वर्ग नहीं है: यह {lo2} = {lo}² और {hi2} = {hi}² के बीच है। पूछिए: यह किसके अधिक निकट है?",
  "t4.garden":"वर्गाकार बगीचे पर बाड़ लगाने के लिए भुजा चाहिए, इसलिए क्षेत्रफल का वर्गमूल लीजिए: बाड़ = 4 × {s} = {P} {u}।",
  "t4.tiles":"फ़र्श की भुजा दोगुनी ({s2}) करने पर चार गुनी टाइलें लगती हैं: {A4}, दोगुनी नहीं।",
  "t4.box":"घनाकार डिब्बे का किनारा दोगुना ({s2}) करने पर उसमें 8 गुना आता है: {V8} {u3}।",
  "t4.pattern":"वर्ग संख्याएँ 1, 4, 9, 16 … बिंदु पैटर्न, शतरंज की बिसात और वर्गाकार बैठक व्यवस्था में दिखती हैं।",
  "q1":"बोर्ड पर: भुजा {s}। {s}² और {s}³ ज्ञात कीजिए, और वर्गमूल की जाँच कीजिए।",
  "q2":"एक वर्गाकार बगीचे का क्षेत्रफल {A} m² है। हर भुजा कितनी लंबी है, और चारों ओर कितनी बाड़ लगेगी?","s2b":"बाड़ = 4 × {s} = {P} m","a2":"भुजा {s} m, बाड़ {P} m",
  "q3":"एक घनाकार डिब्बे का आयतन {V} cm³ है। हर किनारा कितना लंबा है?","s3a":"वह संख्या ढूँढिए जिसका घन {V} है",
  "q4":"√{n} किन दो पूर्ण संख्याओं के बीच है?",
  "c.yes":"हाँ","c.no":"नहीं",
  "t5":"अभाज्य गुणनखंड: {n} = {f}। पूर्ण वर्ग में हर अभाज्य जोड़ों में होना चाहिए, इसलिए {m} से गुणा कीजिए: {n} × {m} = {q} = {r}²।",
  "q5":"वह सबसे छोटी संख्या ज्ञात कीजिए जिससे {n} को गुणा करने पर पूर्ण वर्ग मिले।",
  "s5":"बराबर अभाज्यों के जोड़े बनाइए; अकेले बचे अभाज्यों का गुणनफल {m}",
  "q6":"वह सबसे छोटी संख्या ज्ञात कीजिए जिससे {n} को गुणा करने पर पूर्ण घन मिले।",
  "s6":"बराबर अभाज्यों के तीन-तीन के समूह बनाइए; हर समूह पूरा कीजिए: {m} से गुणा"
 },
 te:{
  "name":"వర్గాలు, వర్గమూలాలు, ఘనాలు",
  "fsub":"వర్గమూలం వర్గాన్ని తిప్పి వేస్తుంది; ఘనమూలం ఘనాన్ని తిప్పి వేస్తుంది",
  "idea":"వర్గ సంఖ్య ఒక చతురస్రంలోని యూనిట్ చతురస్రాలను లెక్కిస్తుంది: భుజం × భుజం. ఘన సంఖ్య ఒక ఘనంలోని యూనిట్ ఘనాలను లెక్కిస్తుంది: భుజం × భుజం × భుజం. వర్గమూలం వైశాల్యం నుండి తిరిగి భుజానికి తీసుకువెళ్తుంది.",
  "p.s":"భుజం n",
  "ex.garden":"🌼 చతురస్రాకార తోట: వైశాల్యం నుండి భుజం","ex.tiles":"🟧 నేల టైల్స్ లెక్కించడం","ex.box":"📦 ఘనాకార పెట్టె ఘనపరిమాణం","ex.pattern":"🔵 అమరికలో పూర్ణ వర్గాలు",
  "garden.u":"m","garden.u2":"m²","garden.u3":"m³","tiles.u":"టైల్స్","tiles.u2":"టైల్స్","tiles.u3":"ఘనాలు","box.u":"cm","box.u2":"cm²","box.u3":"cm³","pattern.u":"చుక్కలు","pattern.u2":"చుక్కలు","pattern.u3":"ఘనాలు",
  "v.s":"భుజం n","v.A":"వర్గం n²","v.V":"ఘనం n³","v.ps":"n² పూర్ణ వర్గమా?",
  "t1":"{s} {u} భుజం గల చతురస్రం {s} × {s} = {A} {u2} ఆక్రమిస్తుంది.",
  "t2":"తిరిగి: √{A} = {s}, ఎందుకంటే {s} × {s} = {A}. {s} భుజం గల ఘనంలో {s} × {s} × {s} = {V} {u3} పడతాయి.",
  "t3.i":"అడగండి: {A} = 1 + 3 + 5 + … + {o} ఎందుకు? (ప్రతి కొత్త L ఆకార పొర తర్వాతి బేసి సంఖ్యను కలుపుతుంది.)",
  "t3.f":"{A} పూర్ణ వర్గం కాదు: ఇది {lo2} = {lo}², {hi2} = {hi}² ల మధ్య ఉంది. అడగండి: దేనికి దగ్గర?",
  "t4.garden":"చతురస్రాకార తోటకు కంచె వేయాలంటే భుజం కావాలి, కాబట్టి వైశాల్యం యొక్క వర్గమూలం తీసుకోండి: కంచె = 4 × {s} = {P} {u}.",
  "t4.tiles":"నేల భుజాన్ని రెట్టింపు ({s2}) చేస్తే నాలుగు రెట్లు టైల్స్ కావాలి: {A4}, రెట్టింపు కాదు.",
  "t4.box":"ఘనాకార పెట్టె అంచును రెట్టింపు ({s2}) చేస్తే 8 రెట్లు పడుతుంది: {V8} {u3}.",
  "t4.pattern":"వర్గ సంఖ్యలు 1, 4, 9, 16 … చుక్కల అమరికలు, చదరంగం బల్ల, చతురస్రాకార కూర్చునే వరుసల్లో కనిపిస్తాయి.",
  "q1":"బోర్డుపై: భుజం {s}. {s}², {s}³ కనుగొని, వర్గమూలాన్ని సరిచూడండి.",
  "q2":"ఒక చతురస్రాకార తోట వైశాల్యం {A} m². ప్రతి భుజం పొడవు ఎంత, చుట్టూ ఎంత కంచె కావాలి?","s2b":"కంచె = 4 × {s} = {P} m","a2":"భుజం {s} m, కంచె {P} m",
  "q3":"ఒక ఘనాకార పెట్టె ఘనపరిమాణం {V} cm³. ప్రతి అంచు పొడవు ఎంత?","s3a":"ఏ సంఖ్య ఘనం {V} అవుతుందో కనుగొనండి",
  "q4":"√{n} ఏ రెండు పూర్ణ సంఖ్యల మధ్య ఉంటుంది?",
  "c.yes":"అవును","c.no":"కాదు",
  "t5":"ప్రధాన కారణాంకాలు: {n} = {f}. పూర్ణ వర్గంలో ప్రతి ప్రధాన సంఖ్య జతలుగా ఉండాలి, కాబట్టి {m} తో గుణించండి: {n} × {m} = {q} = {r}².",
  "q5":"{n} ను ఏ కనిష్ఠ సంఖ్యతో గుణిస్తే పూర్ణ వర్గం వస్తుంది?",
  "s5":"సమాన ప్రధాన సంఖ్యలను జతచేయండి; జత లేనివాటి లబ్ధం {m}",
  "q6":"{n} ను ఏ కనిష్ఠ సంఖ్యతో గుణిస్తే పూర్ణ ఘనం వస్తుంది?",
  "s6":"సమాన ప్రధాన సంఖ్యలను మూడేసిగా గుంపు చేయండి; ప్రతి గుంపు పూర్తి చేయండి: {m} తో గుణించండి"
 },
 ta:{
  "name":"வர்க்கங்கள், வர்க்கமூலங்கள், கனங்கள்",
  "fsub":"வர்க்கமூலம் வர்க்கத்தை மாற்றுகிறது; கனமூலம் கனத்தை மாற்றுகிறது",
  "idea":"வர்க்க எண் ஒரு சதுரத்தில் உள்ள அலகுச் சதுரங்களை எண்ணுகிறது: பக்கம் × பக்கம். கன எண் ஒரு கனசதுரத்தில் உள்ள அலகுக் கனங்களை எண்ணுகிறது: பக்கம் × பக்கம் × பக்கம். வர்க்கமூலம் பரப்பிலிருந்து பக்கத்துக்குத் திரும்புகிறது.",
  "p.s":"பக்கம் n",
  "ex.garden":"🌼 சதுரத் தோட்டம்: பரப்பிலிருந்து பக்கம்","ex.tiles":"🟧 தரை ஓடுகளை எண்ணுதல்","ex.box":"📦 கனசதுரப் பெட்டியின் கனஅளவு","ex.pattern":"🔵 அமைப்பில் முழு வர்க்கங்கள்",
  "garden.u":"m","garden.u2":"m²","garden.u3":"m³","tiles.u":"ஓடுகள்","tiles.u2":"ஓடுகள்","tiles.u3":"கனங்கள்","box.u":"cm","box.u2":"cm²","box.u3":"cm³","pattern.u":"புள்ளிகள்","pattern.u2":"புள்ளிகள்","pattern.u3":"கனங்கள்",
  "v.s":"பக்கம் n","v.A":"வர்க்கம் n²","v.V":"கனம் n³","v.ps":"n² முழு வர்க்கமா?",
  "t1":"{s} {u} பக்கமுள்ள சதுரம் {s} × {s} = {A} {u2} இடத்தை அடைக்கிறது.",
  "t2":"திரும்ப: √{A} = {s}, ஏனெனில் {s} × {s} = {A}. {s} பக்கமுள்ள கனசதுரத்தில் {s} × {s} × {s} = {V} {u3} அடங்கும்.",
  "t3.i":"கேளுங்கள்: {A} = 1 + 3 + 5 + … + {o} ஏன்? (ஒவ்வொரு புதிய L வடிவ அடுக்கும் அடுத்த ஒற்றை எண்ணைச் சேர்க்கிறது.)",
  "t3.f":"{A} முழு வர்க்கம் அல்ல: இது {lo2} = {lo}², {hi2} = {hi}² இடையே உள்ளது. கேளுங்கள்: எதற்கு அருகில்?",
  "t4.garden":"சதுரத் தோட்டத்துக்கு வேலி போட பக்கம் தேவை, எனவே பரப்பின் வர்க்கமூலம் எடுக்கவும்: வேலி = 4 × {s} = {P} {u}.",
  "t4.tiles":"தரையின் பக்கத்தை இருமடங்கு ({s2}) ஆக்கினால் நான்கு மடங்கு ஓடுகள் தேவை: {A4}, இருமடங்கு அல்ல.",
  "t4.box":"கனசதுரப் பெட்டியின் விளிம்பை இருமடங்கு ({s2}) ஆக்கினால் 8 மடங்கு அடங்கும்: {V8} {u3}.",
  "t4.pattern":"வர்க்க எண்கள் 1, 4, 9, 16 … புள்ளி அமைப்புகள், சதுரங்கப் பலகை, சதுர இருக்கை அமைப்புகளில் தோன்றும்.",
  "q1":"பலகையில்: பக்கம் {s}. {s}², {s}³ காண்க, வர்க்கமூலத்தைச் சரிபார்க்க.",
  "q2":"ஒரு சதுரத் தோட்டத்தின் பரப்பு {A} m². ஒவ்வொரு பக்கமும் எவ்வளவு நீளம், சுற்றிலும் எவ்வளவு வேலி தேவை?","s2b":"வேலி = 4 × {s} = {P} m","a2":"பக்கம் {s} m, வேலி {P} m",
  "q3":"ஒரு கனசதுரப் பெட்டியின் கனஅளவு {V} cm³. ஒவ்வொரு விளிம்பும் எவ்வளவு நீளம்?","s3a":"எந்த எண்ணின் கனம் {V} எனக் காண்க",
  "q4":"√{n} எந்த இரண்டு முழு எண்களுக்கு இடையே உள்ளது?",
  "c.yes":"ஆம்","c.no":"இல்லை",
  "t5":"பகாக் காரணிகள்: {n} = {f}. முழு வர்க்கத்தில் ஒவ்வொரு பகா எண்ணும் சோடிகளாக இருக்க வேண்டும், எனவே {m} ஆல் பெருக்குக: {n} × {m} = {q} = {r}².",
  "q5":"{n} ஐ எந்தச் சிறிய எண்ணால் பெருக்கினால் முழு வர்க்கம் கிடைக்கும்?",
  "s5":"சம பகா எண்களைச் சோடி சேர்க்க; சோடியில்லாதவற்றின் பெருக்கல் {m}",
  "q6":"{n} ஐ எந்தச் சிறிய எண்ணால் பெருக்கினால் முழுக் கனம் கிடைக்கும்?",
  "s6":"சம பகா எண்களை மூன்று மூன்றாகக் குழுவாக்கி ஒவ்வொரு குழுவையும் நிறைவு செய்க: {m} ஆல் பெருக்குக"
 },
 kn:{
  "name":"ವರ್ಗಗಳು, ವರ್ಗಮೂಲಗಳು ಮತ್ತು ಘನಗಳು",
  "fsub":"ವರ್ಗಮೂಲ ವರ್ಗವನ್ನು ಹಿಂತಿರುಗಿಸುತ್ತದೆ; ಘನಮೂಲ ಘನವನ್ನು ಹಿಂತಿರುಗಿಸುತ್ತದೆ",
  "idea":"ವರ್ಗ ಸಂಖ್ಯೆ ಒಂದು ಚೌಕದಲ್ಲಿರುವ ಏಕಮಾನ ಚೌಕಗಳನ್ನು ಎಣಿಸುತ್ತದೆ: ಬಾಹು × ಬಾಹು. ಘನ ಸಂಖ್ಯೆ ಒಂದು ಘನದಲ್ಲಿರುವ ಏಕಮಾನ ಘನಗಳನ್ನು ಎಣಿಸುತ್ತದೆ: ಬಾಹು × ಬಾಹು × ಬಾಹು. ವರ್ಗಮೂಲ ವಿಸ್ತೀರ್ಣದಿಂದ ಮತ್ತೆ ಬಾಹುವಿಗೆ ಕರೆದೊಯ್ಯುತ್ತದೆ.",
  "p.s":"ಬಾಹು n",
  "ex.garden":"🌼 ಚೌಕಾಕಾರದ ತೋಟ: ವಿಸ್ತೀರ್ಣದಿಂದ ಬಾಹು","ex.tiles":"🟧 ನೆಲದ ಟೈಲ್‌ಗಳನ್ನು ಎಣಿಸುವುದು","ex.box":"📦 ಘನಾಕಾರದ ಪೆಟ್ಟಿಗೆಯ ಘನಫಲ","ex.pattern":"🔵 ವಿನ್ಯಾಸದಲ್ಲಿ ಪೂರ್ಣ ವರ್ಗಗಳು",
  "garden.u":"m","garden.u2":"m²","garden.u3":"m³","tiles.u":"ಟೈಲ್‌ಗಳು","tiles.u2":"ಟೈಲ್‌ಗಳು","tiles.u3":"ಘನಗಳು","box.u":"cm","box.u2":"cm²","box.u3":"cm³","pattern.u":"ಚುಕ್ಕೆಗಳು","pattern.u2":"ಚುಕ್ಕೆಗಳು","pattern.u3":"ಘನಗಳು",
  "v.s":"ಬಾಹು n","v.A":"ವರ್ಗ n²","v.V":"ಘನ n³","v.ps":"n² ಪೂರ್ಣ ವರ್ಗವೇ?",
  "t1":"{s} {u} ಬಾಹುವಿನ ಚೌಕ {s} × {s} = {A} {u2} ಆವರಿಸುತ್ತದೆ.",
  "t2":"ಹಿಂತಿರುಗಿ: √{A} = {s}, ಏಕೆಂದರೆ {s} × {s} = {A}. {s} ಬಾಹುವಿನ ಘನದಲ್ಲಿ {s} × {s} × {s} = {V} {u3} ಹಿಡಿಯುತ್ತದೆ.",
  "t3.i":"ಕೇಳಿ: {A} = 1 + 3 + 5 + … + {o} ಏಕೆ? (ಪ್ರತಿ ಹೊಸ L ಆಕಾರದ ಪದರ ಮುಂದಿನ ಬೆಸ ಸಂಖ್ಯೆಯನ್ನು ಸೇರಿಸುತ್ತದೆ.)",
  "t3.f":"{A} ಪೂರ್ಣ ವರ್ಗವಲ್ಲ: ಇದು {lo2} = {lo}² ಮತ್ತು {hi2} = {hi}² ನಡುವೆ ಇದೆ. ಕೇಳಿ: ಯಾವುದಕ್ಕೆ ಹತ್ತಿರ?",
  "t4.garden":"ಚೌಕಾಕಾರದ ತೋಟಕ್ಕೆ ಬೇಲಿ ಹಾಕಲು ಬಾಹು ಬೇಕು, ಆದ್ದರಿಂದ ವಿಸ್ತೀರ್ಣದ ವರ್ಗಮೂಲ ತೆಗೆದುಕೊಳ್ಳಿ: ಬೇಲಿ = 4 × {s} = {P} {u}.",
  "t4.tiles":"ನೆಲದ ಬಾಹುವನ್ನು ಎರಡರಷ್ಟು ({s2}) ಮಾಡಿದರೆ ನಾಲ್ಕರಷ್ಟು ಟೈಲ್‌ಗಳು ಬೇಕು: {A4}, ಎರಡರಷ್ಟಲ್ಲ.",
  "t4.box":"ಘನಾಕಾರದ ಪೆಟ್ಟಿಗೆಯ ಅಂಚನ್ನು ಎರಡರಷ್ಟು ({s2}) ಮಾಡಿದರೆ 8 ಪಟ್ಟು ಹಿಡಿಯುತ್ತದೆ: {V8} {u3}.",
  "t4.pattern":"ವರ್ಗ ಸಂಖ್ಯೆಗಳು 1, 4, 9, 16 … ಚುಕ್ಕೆ ವಿನ್ಯಾಸಗಳು, ಚದುರಂಗದ ಹಲಗೆ ಮತ್ತು ಚೌಕಾಕಾರದ ಆಸನ ವ್ಯವಸ್ಥೆಗಳಲ್ಲಿ ಕಾಣುತ್ತವೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: ಬಾಹು {s}. {s}² ಮತ್ತು {s}³ ಕಂಡುಹಿಡಿಯಿರಿ, ವರ್ಗಮೂಲ ಪರಿಶೀಲಿಸಿ.",
  "q2":"ಒಂದು ಚೌಕಾಕಾರದ ತೋಟದ ವಿಸ್ತೀರ್ಣ {A} m². ಪ್ರತಿ ಬಾಹು ಎಷ್ಟು ಉದ್ದ, ಸುತ್ತಲೂ ಎಷ್ಟು ಬೇಲಿ ಬೇಕು?","s2b":"ಬೇಲಿ = 4 × {s} = {P} m","a2":"ಬಾಹು {s} m, ಬೇಲಿ {P} m",
  "q3":"ಒಂದು ಘನಾಕಾರದ ಪೆಟ್ಟಿಗೆಯ ಘನಫಲ {V} cm³. ಪ್ರತಿ ಅಂಚು ಎಷ್ಟು ಉದ್ದ?","s3a":"ಯಾವ ಸಂಖ್ಯೆಯ ಘನ {V} ಎಂದು ಕಂಡುಹಿಡಿಯಿರಿ",
  "q4":"√{n} ಯಾವ ಎರಡು ಪೂರ್ಣ ಸಂಖ್ಯೆಗಳ ನಡುವೆ ಇದೆ?",
  "c.yes":"ಹೌದು","c.no":"ಇಲ್ಲ",
  "t5":"ಅವಿಭಾಜ್ಯ ಅಪವರ್ತನಗಳು: {n} = {f}. ಪೂರ್ಣ ವರ್ಗದಲ್ಲಿ ಪ್ರತಿ ಅವಿಭಾಜ್ಯವೂ ಜೊತೆಯಾಗಿರಬೇಕು, ಆದ್ದರಿಂದ {m} ಇಂದ ಗುಣಿಸಿ: {n} × {m} = {q} = {r}².",
  "q5":"{n} ಅನ್ನು ಯಾವ ಕನಿಷ್ಠ ಸಂಖ್ಯೆಯಿಂದ ಗುಣಿಸಿದರೆ ಪೂರ್ಣ ವರ್ಗ ಸಿಗುತ್ತದೆ?",
  "s5":"ಸಮ ಅವಿಭಾಜ್ಯಗಳನ್ನು ಜೊತೆ ಮಾಡಿ; ಜೊತೆಯಿಲ್ಲದವುಗಳ ಗುಣಲಬ್ಧ {m}",
  "q6":"{n} ಅನ್ನು ಯಾವ ಕನಿಷ್ಠ ಸಂಖ್ಯೆಯಿಂದ ಗುಣಿಸಿದರೆ ಪೂರ್ಣ ಘನ ಸಿಗುತ್ತದೆ?",
  "s6":"ಸಮ ಅವಿಭಾಜ್ಯಗಳನ್ನು ಮೂರರ ಗುಂಪು ಮಾಡಿ; ಪ್ರತಿ ಗುಂಪನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ: {m} ಇಂದ ಗುಣಿಸಿ"
 }
},
// words a teacher may type: law = the topic, ex.<id> = each example; sqw = route boost; side/area/vol/sr/cr = how to read the number
kw:{
  en:{law:["square root","cube root","perfect square","square number","cube number","squared","cubed","squares and cubes"],
    ex:{garden:["square garden","garden","lawn"],tiles:["tiles","tile counting","chessboard"],box:["cube box","cube-shaped","dice"],pattern:["dot pattern","pattern","dots"]},
    param:{s:["side"]},
    sqw:["square root","cube root","perfect square","square number","cube number","squared","cubed","square garden","cube box","cube-shaped"],
    side:["side","edge"],area:["area","m²","sq m"],vol:["volume","cm³","holds"],sr:["square root","√"],cr:["cube root","∛"]},
  es:{law:["raíz cuadrada","raíz cúbica","cuadrado perfecto","número cuadrado","número cúbico","al cuadrado","al cubo"],
    ex:{garden:["jardín cuadrado","jardín","césped"],tiles:["baldosas","tablero de ajedrez"],box:["caja cúbica","dado"],pattern:["patrón de puntos","patrón","puntos"]},
    param:{s:["lado"]},
    sqw:["raíz cuadrada","raíz cúbica","cuadrado perfecto","número cuadrado","al cuadrado","al cubo","jardín cuadrado","caja cúbica"],
    side:["lado","arista"],area:["área","m²"],vol:["volumen","cm³","contiene"],sr:["raíz cuadrada","√"],cr:["raíz cúbica","∛"]},
  hi:{law:["वर्गमूल","घनमूल","पूर्ण वर्ग","वर्ग संख्या","घन संख्या"],
    ex:{garden:["वर्गाकार बगीचे","बगीचा","लॉन"],tiles:["टाइलें","टाइलों","शतरंज"],box:["घनाकार डिब्बे","घनाकार डिब्बा","पासा"],pattern:["बिंदु पैटर्न","पैटर्न","बिंदुओं"]},
    param:{s:["भुजा"]},
    sqw:["वर्गमूल","घनमूल","पूर्ण वर्ग","वर्ग संख्या","घन संख्या","वर्गाकार बगीचे","घनाकार डिब्बे"],
    side:["भुजा","किनारा"],area:["क्षेत्रफल","वर्ग मीटर"],vol:["आयतन","cm³"],sr:["वर्गमूल","√"],cr:["घनमूल","∛"]},
  te:{law:["వర్గమూలం","ఘనమూలం","పూర్ణ వర్గ","వర్గ సంఖ్య","ఘన సంఖ్య"],
    ex:{garden:["చతురస్రాకార తోట","తోట"],tiles:["టైల్స్","చదరంగం"],box:["ఘనాకార పెట్టె","పాచిక"],pattern:["చుక్కల అమరిక","అమరిక","చుక్కలు"]},
    param:{s:["భుజం"]},
    sqw:["వర్గమూల","ఘనమూల","పూర్ణ వర్గ","వర్గ సంఖ్య","ఘన సంఖ్య","చతురస్రాకార తోట","ఘనాకార పెట్టె"],
    side:["భుజం","అంచు"],area:["వైశాల్యం","చ.మీ"],vol:["ఘనపరిమాణం","cm³"],sr:["వర్గమూల","√"],cr:["ఘనమూల","∛"]},
  ta:{law:["வர்க்கமூலம்","கனமூலம்","முழு வர்க்க","வர்க்க எண்","கன எண்"],
    ex:{garden:["சதுரத் தோட்ட","தோட்டம்"],tiles:["ஓடுகள்","சதுரங்க"],box:["கனசதுரப் பெட்டி","பகடை"],pattern:["புள்ளி அமைப்பு","அமைப்பு","புள்ளிகள்"]},
    param:{s:["பக்கம்"]},
    sqw:["வர்க்கமூல","கனமூல","முழு வர்க்க","வர்க்க எண்","கன எண்","சதுரத் தோட்ட","கனசதுரப் பெட்டி"],
    side:["பக்கம்","விளிம்பு"],area:["பரப்பு","சதுர மீட்டர்"],vol:["கனஅளவு","cm³"],sr:["வர்க்கமூல","√"],cr:["கனமூல","∛"]},
  kn:{law:["ವರ್ಗಮೂಲ","ಘನಮೂಲ","ಪೂರ್ಣ ವರ್ಗ","ವರ್ಗ ಸಂಖ್ಯೆ","ಘನ ಸಂಖ್ಯೆ"],
    ex:{garden:["ಚೌಕಾಕಾರದ ತೋಟ","ತೋಟ"],tiles:["ಟೈಲ್","ಚದುರಂಗ"],box:["ಘನಾಕಾರದ ಪೆಟ್ಟಿಗೆ","ದಾಳ"],pattern:["ಚುಕ್ಕೆ ವಿನ್ಯಾಸ","ವಿನ್ಯಾಸ","ಚುಕ್ಕೆಗಳು"]},
    param:{s:["ಬಾಹು"]},
    sqw:["ವರ್ಗಮೂಲ","ಘನಮೂಲ","ಪೂರ್ಣ ವರ್ಗ","ವರ್ಗ ಸಂಖ್ಯೆ","ಘನ ಸಂಖ್ಯೆ","ಚೌಕಾಕಾರದ ತೋಟ","ಘನಾಕಾರದ ಪೆಟ್ಟಿಗೆ"],
    side:["ಬಾಹು","ಅಂಚು"],area:["ವಿಸ್ತೀರ್ಣ","ಚ.ಮೀ"],vol:["ಘನಫಲ","cm³"],sr:["ವರ್ಗಮೂಲ","√"],cr:["ಘನಮೂಲ","∛"]}
}
});
})(window.TB);
