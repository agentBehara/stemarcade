// Factorising Quadratics & Polynomials — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt
// parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='factorise', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const sg=(v,first)=>first?(v<0?'−':''):(v<0?' − ':' + ');
// a·x² + b·x + c as text, skipping zero terms
const poly=(a,b,c)=>{ const t=[]; [[a,'x²'],[b,'x'],[c,'']].forEach(([k,v])=>{ if(!k) return; const A=Math.abs(k); t.push(sg(k,!t.length)+(v&&A===1?'':fmt(A))+v); }); return t.join('')||'0'; };
const fac=(m,p)=>(m===1?'':fmt(m))+'x'+(p?sg(p)+fmt(Math.abs(p)):'');
const C={x2:'#42a5f5',x:'#66bb6a',u:'#ffca28',neg:'#ef5350'};
TB.topic({
id:ID, subj:'math', ord:22, short:"ax² + bx + c = (mx + p)(x + q)",
hint:[],
// "factorise / factors / area model / split the middle term": writing a quadratic as a product, not solving it (quadratic)
route:[{kw:'fcw',s:10}],
formula:'mx² + (mq + p)x + pq = (mx + p)(x + q)',
params:{ m:{l:'p.m',u:'',min:1,max:4,step:1}, p:{l:'p.p',u:'',min:-12,max:12,step:1}, q:{l:'p.q',u:'',min:-12,max:12,step:1} },
examples:[
  {id:'garden',set:{m:1,p:3,q:2}},
  {id:'tiles',set:{m:1,p:4,q:4}},
  {id:'box',set:{m:2,p:1,q:3}},
  {id:'puzzle',set:{m:1,p:-5,q:3}}
],
calc(p){ const m=Math.round(p.m), P=Math.round(p.p), Q=Math.round(p.q), a=m, b=m*Q+P, c=P*Q;
  return {m,P,Q,a,b,c,ac:a*c,u:m*Q,v:P,e:poly(a,b,c),f1:fac(m,P),f2:fac(1,Q),r1:-P/m,r2:-Q,A10:(10*m+P)*(10+Q)}; },
vals(p,r,ex){ return [[tx('v.e'),r.e],[tx('v.f'),`(${r.f1})(${r.f2})`],['a × c',`${fmt(r.a)} × ${fmt(r.c)} = ${fmt(r.ac)}`],[tx('v.pair'),`${fmt(r.u)}, ${fmt(r.v)}`],[tx('v.roots'),`x = ${fmt(r.r1)}, x = ${fmt(r.r2)}`]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], f=v=>String(fmt(v)).replace(/-/g,'−'), br=v=>v<0?'('+f(v)+')':f(v), F1=r.f1.replace(/-/g,'−'), F2=r.f2.replace(/-/g,'−'), E=r.e.replace(/-/g,'−'), nx=Math.abs(r.u)+Math.abs(r.v), nu=Math.abs(r.c), S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  out.push(S('ex.'+ex.id,{f1:F1,f2:F2}));
  out.push(S('idea'));
  const mv={f1:F1,f2:F2,e:E,sq:S(r.m>1?'sqN':'sq1',{n:r.m}),st:S(nx===1?'st1':'stN',{n:nx}),ys:S(nu===1?'ys1':'ysN',{n:nu})};
  out.push(S(r.c<0||r.P<0||r.Q<0?'multRed':'mult',mv));
  out.push(S('back',{a:f(r.a),c:br(r.c),ac:f(r.ac),b:f(r.b),u:f(r.u),v:f(r.v)}));
  out.push(ex.id==='garden'?S(r.A10<=0?'gardenBad':'garden',{w:br(10*r.m+r.P),h:br(10+r.Q),A:f(r.A10)}):
    ex.id==='tiles'?(r.m===1&&r.P===r.Q?S('tilesSq',{f2:F2}):S('tilesRect')):
    ex.id==='box'?S('box',{f1:F1,f2:F2}):S('puzzle',{r1:f(r.r1),r2:f(r.r2)}));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const o={f1:r.f1,f2:r.f2,e:r.e,ac:fmt(r.ac),b:fmt(r.b),u:fmt(r.u),v:fmt(r.v),m:r.m,nx:Math.abs(r.u)+Math.abs(r.v),nu:Math.abs(r.c),r1:fmt(r.r1),r2:fmt(r.r2),A:fmt(r.A10)};
  return [tx('t1',o),tx('t2',o),tx('t3',o),tx('t4.'+ex.id,o)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H);
  const m=r.m, P=r.P, Q=r.Q, aP=Math.abs(P), aQ=Math.abs(Q), u=Math.min(34,220/Math.max(aP,aQ,1)), X=Math.min(200,(480-aP*u)/m,350-aQ*u);
  const ox=110, oy=120, st=t>=999?9:Math.floor((t%9)/1.4);
  c.save();
  const tile=(x,y,w,h,col,txt,neg)=>{ c.fillStyle=neg?C.neg:col; c.globalAlpha=0.9; c.fillRect(x+1,y+1,w-2,h-2); c.globalAlpha=1; c.strokeStyle='rgba(0,0,0,0.35)'; c.lineWidth=1; c.strokeRect(x+1,y+1,w-2,h-2);
    if(txt&&w>16&&h>16){ c.fillStyle='#10203a'; c.font='800 '+Math.min(20,Math.min(w,h)*0.6)+'px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText((neg?'−':'')+txt,x+w/2,y+h/2); } };
  // x² tiles (top-left), x strips, unit squares
  if(st>=0) for(let i=0;i<m;i++) tile(ox+i*X,oy,X,X,C.x2,'x²');
  if(st>=1){ for(let j=0;j<aP;j++) tile(ox+m*X+j*u,oy,u,X,C.x,'x',P<0);
    for(let i=0;i<m;i++) for(let k=0;k<aQ;k++) tile(ox+i*X,oy+X+k*u,X,u,C.x,'x',Q<0); }
  if(st>=2) for(let j=0;j<aP;j++) for(let k=0;k<aQ;k++) tile(ox+m*X+j*u,oy+X+k*u,u,u,C.u,'1',P*Q<0);
  const Wt=m*X+aP*u, Ht=X+aQ*u;
  // the sides of the rectangle are the factors
  c.strokeStyle=THEME.ink; c.lineWidth=3; c.strokeRect(ox,oy,Wt,Ht);
  arrow(c,ox,oy-22,ox+Wt,oy-22,THEME.vel,null,2); arrow(c,ox+Wt,oy-22,ox,oy-22,THEME.vel,null,2);
  arrow(c,ox-22,oy,ox-22,oy+Ht,THEME.vel,null,2); arrow(c,ox-22,oy+Ht,ox-22,oy,THEME.vel,null,2);
  label(c,r.f1,ox+Wt/2,oy-46,THEME.vel,18); label(c,r.f2,ox-30,oy+Ht/2,THEME.vel,18,'right');
  if(st>=3||t>=999) label(c,'= '+r.e,ox+Wt/2,Math.min(oy+Ht+34,515),THEME.gold,20);
  // legend
  [[C.x2,'x²'],[C.x,'x'],[C.u,'1'],[C.neg,'−']].forEach(([col,s],i)=>{ const lx=630+i*78, ly=500; c.fillStyle=col; c.fillRect(lx,ly-10,20,20); c.fillStyle=THEME.ink; c.font='800 16px '+CF; c.textAlign='left'; c.textBaseline='middle'; c.fillText(s,lx+26,ly); });
  const g1=(m===1?'':fmt(m))+'x', L=[`(${r.f1})(${r.f2})`,`= ${poly(r.a,0,0)}${r.u?sg(r.u)+(Math.abs(r.u)===1?'':fmt(Math.abs(r.u)))+'x':''}${r.v?sg(r.v)+(Math.abs(r.v)===1?'':fmt(Math.abs(r.v)))+'x':''}${r.c?sg(r.c)+fmt(Math.abs(r.c)):''}`,`= ${r.e}`,
    `a × c = ${fmt(r.ac)}:  ${fmt(r.u)} × ${fmt(r.v)} = ${fmt(r.ac)}`,`${fmt(r.u)} + ${fmt(r.v)} = ${fmt(r.b)}`];
  readout(c,L,620,40);
  c.restore();
},
problems(p,r,ex){
  const split=(m,P,Q)=>{ const a=m,u=m*Q,v=P,c=P*Q; return `${poly(a,0,0)}${u?sg(u)+(Math.abs(u)===1?'':fmt(Math.abs(u)))+'x':''}${v?sg(v)+(Math.abs(v)===1?'':fmt(Math.abs(v)))+'x':''}${c?sg(c)+fmt(Math.abs(c)):''}`; };
  const grp=(m,P,Q)=>`${m===1?'':fmt(m)}x(${fac(1,Q)})${sg(P)}${fmt(Math.abs(P))}(${fac(1,Q)})`;
  const cur={from:true,q:tx('q1',{e:r.e}),steps:[tx('s1a',{ac:fmt(r.ac),b:fmt(r.b),u:fmt(r.u),v:fmt(r.v)}),`${r.e} = ${split(r.m,r.P,r.Q)}`,`= ${grp(r.m,r.P,r.Q)} = (${r.f1})(${r.f2})`],ans:`(${r.f1})(${r.f2})`};
  const p2=pick([1,2,3,4,5]), q2=pick([2,3,6,7]), e2=poly(1,p2+q2,p2*q2);
  const q2o={q:tx('q2',{e:e2}),steps:[tx('s2a',{c:p2*q2,b:p2+q2,u:p2,v:q2}),`${e2} = (${fac(1,p2)})(${fac(1,q2)})`],ans:`(${fac(1,p2)})(${fac(1,q2)})`};
  const p3=pick([2,4,5,7,9]), q3=-pick([3,6,8]), e3=poly(1,p3+q3,p3*q3);
  const q3o={q:tx('q2',{e:e3}),steps:[tx('s2a',{c:p3*q3,b:p3+q3,u:p3,v:q3}),`${e3} = (${fac(1,p3)})(${fac(1,q3)})`],ans:`(${fac(1,p3)})(${fac(1,q3)})`};
  const m4=pick([2,3]), p4=pick([1,5,7]), q4=pick([1,2,4,6]), e4=poly(m4,m4*q4+p4,p4*q4);
  const q4o={q:tx('q4',{e:e4,f:fac(m4,p4)}),steps:[tx('s1a',{ac:fmt(m4*p4*q4),b:fmt(m4*q4+p4),u:fmt(m4*q4),v:fmt(p4)}),`${e4} = ${split(m4,p4,q4)} = ${grp(m4,p4,q4)}`,`= (${fac(m4,p4)})(${fac(1,q4)})`],ans:`${fac(1,q4)} m`};
  return [cur,q2o,q3o,q4o]; },
parse(q,nums,setP,x){
  const s=x.raw.replace(/[−–]/g,'-').replace(/²/g,'^2').replace(/\s+/g,'').toLowerCase();
  nums.forEach(n=>n.kind='used');
  const fm=s.match(/\((\d*)x([+-]\d+)?\)\((\d*)x([+-]\d+)?\)/);
  if(fm){ let m1=+(fm[1]||1), p1=+(fm[2]||0), m2=+(fm[3]||1), p2=+(fm[4]||0); if(m2!==1&&m1===1){ [m1,m2]=[m2,m1]; [p1,p2]=[p2,p1]; }
    if(m2===1&&m1<=4){ setP('m',m1); setP('p',p1); setP('q',p2); return; } }
  const pm=s.match(/([+-]?\d*)x\^2(?:([+-]\d*)x)?([+-]\d+)?(?![\dx])/);
  if(!pm) return;
  const num=(v,d)=>v==null||v===''?d:v==='+'?1:v==='-'?-1:+v;
  const a=num(pm[1],1), b=pm[2]==null?0:num(pm[2],1), c0=num(pm[3],0), e=poly(a,b,c0);
  if(a>=1&&a<=4) for(let Q=-12;Q<=12;Q++){ const P=b-a*Q; if(P*Q===c0&&Math.abs(P)<=12){ setP('m',a); setP('p',P); setP('q',Q,tx('und.f',{e,f:`(${fac(a,P)})(${fac(1,Q)})`})); return; } }
  setP('m',clamp(a,1,4),tx('und.no',{e})); },
tests:[
  ["en","factorise the garden area x² + 5x + 6","garden",{"m":1,"p":3,"q":2}],
  ["en","algebra tiles: factorise x^2 + 8x + 16 into a square tile layout","tiles",{"m":1,"p":4,"q":4}],
  ["en","box design: factorise 2x² + 7x + 3","box",{"m":2,"p":1,"q":3}],
  ["en","rectangle puzzle: factorise x² − 2x − 15","puzzle",{"m":1,"p":3,"q":-5}],
  ["en","area model for (x + 6)(x - 2)","puzzle",{"m":1,"p":6,"q":-2}],
  ["es","factoriza el área del jardín x² + 5x + 6","garden",{"m":1,"p":3,"q":2}],
  ["es","diseño de una caja: factoriza 2x² + 7x + 3","box",{"m":2,"p":1,"q":3}],
  ["hi","बगीचे का क्षेत्रफल x² + 5x + 6 के गुणनखंड कीजिए","garden",{"m":1,"p":3,"q":2}],
  ["hi","आयत पहेली: x² − 2x − 15 के गुणनखंड","puzzle",{"m":1,"p":3,"q":-5}],
  ["te","టైల్స్ అమరిక: x² + 8x + 16 ను కారణాంకాలుగా విభజించండి","tiles",{"m":1,"p":4,"q":4}],
  ["te","పెట్టె రూపకల్పన: 2x² + 7x + 3 కారణాంకాలు","box",{"m":2,"p":1,"q":3}],
  ["ta","தோட்டப் பரப்பு x² + 5x + 6 ஐக் காரணிப்படுத்துக","garden",{"m":1,"p":3,"q":2}],
  ["ta","செவ்வகப் புதிர்: x² − 2x − 15 காரணிகள்","puzzle",{"m":1,"p":3,"q":-5}],
  ["kn","ಪೆಟ್ಟಿಗೆ ವಿನ್ಯಾಸ: 2x² + 7x + 3 ಅಪವರ್ತನಗೊಳಿಸಿ","box",{"m":2,"p":1,"q":3}],
  ["kn","ಟೈಲ್ಸ್ ವಿನ್ಯಾಸ: x² + 8x + 16 ರ ಅಪವರ್ತನಗಳು","tiles",{"m":1,"p":4,"q":4}]
],
i18n:{
 en:{
  "name":"Factorising Quadratics",
  "fsub":"to factorise ax² + bx + c, find two numbers whose product is a × c and whose sum is b, split the middle term, then group",
  "idea":"Factorising undoes expanding: it writes an expression as a product. In the area model the tiles make a rectangle, and its two sides are the factors.",
  "p.m":"m: x-coefficient in the 1st factor","p.p":"p: number in the 1st factor","p.q":"q: number in the 2nd factor",
  "ex.garden":"🌱 Garden area with extra strips","ex.tiles":"🧱 Square tile layout","ex.box":"📦 Box design","ex.puzzle":"🧩 Rectangle puzzle",
  "v.e":"expression","v.f":"factors","v.pair":"the two numbers","v.roots":"factor = 0 when",
  "t1":"Expand: ({f1})({f2}) = {e}.",
  "t2":"Factorise {e}: find two numbers with product a × c = {ac} and sum b = {b}. They are {u} and {v}.",
  "t3":"Area model: {m} big squares x², {nx} strips x and {nu} small unit squares fill a rectangle; its sides are the factors.",
  "t4.garden":"Ask: if x = 10 m, what is the garden's area? Use the factors: {A} m².",
  "t4.tiles":"Ask: when are the two factors the same? Then the tiles form a square: a perfect square like (x + 4)².",
  "t4.box":"Real life: designers factorise an area formula to read off the side lengths: here {f1} by {f2}.",
  "t4.puzzle":"Ask: which x makes the area 0? Each factor can be 0: x = {r1} or x = {r2}.",
  "q1":"On the board: factorise {e}.",
  "s1a":"a × c = {ac}. Two numbers with product {ac} and sum {b}: {u} and {v}.",
  "q2":"Factorise {e}.",
  "s2a":"Two numbers with product {c} and sum {b}: {u} and {v}.",
  "q4":"A rectangle has area {e} m². One side is ({f}) m. Find the other side.",
  "und.f":"{e} = {f}","und.no":"{e} does not split into (mx + p)(x + q) with whole numbers on this board",
  "sw.ex.garden":"A square garden x m on each side gets extra strips, so it becomes a rectangle. Its sides are ({f1}) and ({f2}). (x² means x times x.)",
  "sw.ex.tiles":"Square floor tiles are laid out in a rectangle with sides that depend on x. Its sides are ({f1}) and ({f2}). (x² means x times x.)",
  "sw.ex.box":"A box designer needs a rectangle whose area depends on a length x. Its sides are ({f1}) and ({f2}). (x² means x times x.)",
  "sw.ex.puzzle":"A rectangle puzzle: its area is a rule in x, but what are its sides? Its sides are ({f1}) and ({f2}). (x² means x times x.)",
  "sw.idea":"<b>Factorising</b> undoes multiplying out: it writes the area rule as two brackets (the sides) multiplied.",
  "sw.sq1":"{n} big blue square",
  "sw.sqN":"{n} big blue squares",
  "sw.st1":"{n} green strip",
  "sw.stN":"{n} green strips",
  "sw.ys1":"{n} small yellow square",
  "sw.ysN":"{n} small yellow squares",
  "sw.mult":"Multiply out: ({f1}) × ({f2}) = <b>{e}</b>. On the board that is {sq} (x²), {st} (x) and {ys}.",
  "sw.multRed":"Multiply out: ({f1}) × ({f2}) = <b>{e}</b>. On the board that is {sq} (x²), {st} (x) and {ys}; red pieces count as minus.",
  "sw.back":"Going back: find two numbers that multiply to {a} × {c} = {ac} and add to {b}. They are <b>{u}</b> and <b>{v}</b>.",
  "sw.garden":"If x = 10 m, the area is {w} × {h} = {A} m².",
  "sw.gardenBad":"If x = 10 m, the area is {w} × {h} = {A} m². Zero or less: impossible for a real garden.",
  "sw.tilesSq":"Both brackets are the same, so the tiles make a perfect <b>square</b>: ({f2}) times itself.",
  "sw.tilesRect":"The two brackets differ, so the tiles make a rectangle, not a square.",
  "sw.box":"So the designer reads off the sides: {f1} by {f2}.",
  "sw.puzzle":"The area is 0 when a bracket is 0: x = {r1} or x = {r2}.",
  "sw.try":"Try it: change q and watch the green strips and yellow squares rearrange into a new rectangle."
 },
 es:{
  "name":"Factorización de cuadráticas",
  "fsub":"para factorizar ax² + bx + c, busca dos números cuyo producto sea a × c y cuya suma sea b, separa el término del medio y agrupa",
  "idea":"Factorizar deshace el desarrollo: escribe una expresión como producto. En el modelo de área las fichas forman un rectángulo y sus dos lados son los factores.",
  "p.m":"m: coeficiente de x en el 1.er factor","p.p":"p: número del 1.er factor","p.q":"q: número del 2.º factor",
  "ex.garden":"🌱 Área de un jardín con franjas extra","ex.tiles":"🧱 Baldosas en un cuadrado","ex.box":"📦 Diseño de una caja","ex.puzzle":"🧩 Rompecabezas del rectángulo",
  "v.e":"expresión","v.f":"factores","v.pair":"los dos números","v.roots":"un factor = 0 si",
  "t1":"Desarrolla: ({f1})({f2}) = {e}.",
  "t2":"Factoriza {e}: busca dos números con producto a × c = {ac} y suma b = {b}. Son {u} y {v}.",
  "t3":"Modelo de área: {m} cuadrados grandes x², {nx} tiras x y {nu} cuadraditos unidad llenan un rectángulo; sus lados son los factores.",
  "t4.garden":"Pregunta: si x = 10 m, ¿cuál es el área del jardín? Usa los factores: {A} m².",
  "t4.tiles":"Pregunta: ¿cuándo son iguales los dos factores? Entonces las fichas forman un cuadrado: un cuadrado perfecto como (x + 4)².",
  "t4.box":"En la vida real: los diseñadores factorizan una fórmula de área para leer los lados: aquí {f1} por {f2}.",
  "t4.puzzle":"Pregunta: ¿qué x hace que el área sea 0? Cada factor puede ser 0: x = {r1} o x = {r2}.",
  "q1":"En la pizarra: factoriza {e}.",
  "s1a":"a × c = {ac}. Dos números con producto {ac} y suma {b}: {u} y {v}.",
  "q2":"Factoriza {e}.",
  "s2a":"Dos números con producto {c} y suma {b}: {u} y {v}.",
  "q4":"Un rectángulo tiene un área de {e} m². Un lado mide ({f}) m. Halla el otro lado.",
  "und.f":"{e} = {f}","und.no":"{e} no se puede escribir como (mx + p)(x + q) con números enteros en esta pizarra",
  "sw.ex.garden":"Un jardín cuadrado de x m de lado recibe franjas extra, así que se convierte en un rectángulo. Sus lados son ({f1}) y ({f2}). (x² significa x por x.)",
  "sw.ex.tiles":"Unas baldosas cuadradas se colocan en un rectángulo cuyos lados dependen de x. Sus lados son ({f1}) y ({f2}). (x² significa x por x.)",
  "sw.ex.box":"Un diseñador de cajas necesita un rectángulo cuya área depende de una longitud x. Sus lados son ({f1}) y ({f2}). (x² significa x por x.)",
  "sw.ex.puzzle":"Un rompecabezas del rectángulo: su área es una regla con x, pero ¿cuáles son sus lados? Sus lados son ({f1}) y ({f2}). (x² significa x por x.)",
  "sw.idea":"<b>Factorizar</b> deshace la multiplicación: escribe la regla del área como dos paréntesis (los lados) multiplicados.",
  "sw.sq1":"{n} cuadrado azul grande",
  "sw.sqN":"{n} cuadrados azules grandes",
  "sw.st1":"{n} tira verde",
  "sw.stN":"{n} tiras verdes",
  "sw.ys1":"{n} cuadradito amarillo",
  "sw.ysN":"{n} cuadraditos amarillos",
  "sw.mult":"Multiplica: ({f1}) × ({f2}) = <b>{e}</b>. En la pizarra son {sq} (x²), {st} (x) y {ys}.",
  "sw.multRed":"Multiplica: ({f1}) × ({f2}) = <b>{e}</b>. En la pizarra son {sq} (x²), {st} (x) y {ys}; las piezas rojas cuentan como menos.",
  "sw.back":"Al revés: busca dos números que multiplicados den {a} × {c} = {ac} y sumados den {b}. Son <b>{u}</b> y <b>{v}</b>.",
  "sw.garden":"Si x = 10 m, el área es {w} × {h} = {A} m².",
  "sw.gardenBad":"Si x = 10 m, el área es {w} × {h} = {A} m². Cero o menos: imposible para un jardín de verdad.",
  "sw.tilesSq":"Los dos paréntesis son iguales, así que las baldosas forman un <b>cuadrado</b> perfecto: ({f2}) por sí mismo.",
  "sw.tilesRect":"Los dos paréntesis son distintos, así que las baldosas forman un rectángulo, no un cuadrado.",
  "sw.box":"Así el diseñador lee los lados: {f1} por {f2}.",
  "sw.puzzle":"El área es 0 cuando un paréntesis vale 0: x = {r1} o x = {r2}.",
  "sw.try":"Pruébalo: cambia q y mira cómo las tiras verdes y los cuadraditos amarillos se reordenan en un nuevo rectángulo."
 },
 hi:{
  "name":"द्विघात व्यंजकों के गुणनखंड",
  "fsub":"ax² + bx + c के गुणनखंड के लिए ऐसी दो संख्याएँ खोजिए जिनका गुणनफल a × c और योग b हो, बीच वाले पद को तोड़िए, फिर समूह बनाइए",
  "idea":"गुणनखंड करना प्रसार का उल्टा है: व्यंजक को गुणनफल के रूप में लिखना। क्षेत्रफल मॉडल में टाइलें एक आयत बनाती हैं और उसकी दोनों भुजाएँ ही गुणनखंड हैं।",
  "p.m":"m: पहले गुणनखंड में x का गुणांक","p.p":"p: पहले गुणनखंड की संख्या","p.q":"q: दूसरे गुणनखंड की संख्या",
  "ex.garden":"🌱 अतिरिक्त पट्टियों वाला बगीचा","ex.tiles":"🧱 वर्गाकार टाइल बिछावट","ex.box":"📦 डिब्बे का डिज़ाइन","ex.puzzle":"🧩 आयत पहेली",
  "v.e":"व्यंजक","v.f":"गुणनखंड","v.pair":"दो संख्याएँ","v.roots":"गुणनखंड = 0 जब",
  "t1":"प्रसार: ({f1})({f2}) = {e}।",
  "t2":"{e} के गुणनखंड: ऐसी दो संख्याएँ जिनका गुणनफल a × c = {ac} और योग b = {b} हो। वे {u} और {v} हैं।",
  "t3":"क्षेत्रफल मॉडल: {m} बड़े वर्ग x², {nx} पट्टियाँ x और {nu} छोटे इकाई वर्ग मिलकर एक आयत बनाते हैं; उसकी भुजाएँ ही गुणनखंड हैं।",
  "t4.garden":"पूछिए: x = 10 m हो तो बगीचे का क्षेत्रफल कितना है? गुणनखंडों से: {A} m²।",
  "t4.tiles":"पूछिए: दोनों गुणनखंड कब बराबर होते हैं? तब टाइलें वर्ग बनाती हैं: (x + 4)² जैसा पूर्ण वर्ग।",
  "t4.box":"वास्तविक जीवन: डिज़ाइनर क्षेत्रफल के सूत्र के गुणनखंड करके भुजाएँ पढ़ लेते हैं: यहाँ {f1} गुणा {f2}।",
  "t4.puzzle":"पूछिए: किस x पर क्षेत्रफल 0 होगा? हर गुणनखंड 0 हो सकता है: x = {r1} या x = {r2}।",
  "q1":"बोर्ड पर: {e} के गुणनखंड कीजिए।",
  "s1a":"a × c = {ac}। ऐसी दो संख्याएँ जिनका गुणनफल {ac} और योग {b} है: {u} और {v}।",
  "q2":"{e} के गुणनखंड कीजिए।",
  "s2a":"ऐसी दो संख्याएँ जिनका गुणनफल {c} और योग {b} है: {u} और {v}।",
  "q4":"एक आयत का क्षेत्रफल {e} m² है। एक भुजा ({f}) m है। दूसरी भुजा ज्ञात कीजिए।",
  "und.f":"{e} = {f}","und.no":"इस बोर्ड पर {e} को पूर्ण संख्याओं वाले (mx + p)(x + q) में नहीं तोड़ा जा सकता",
  "sw.ex.garden":"x m भुजा वाले एक वर्गाकार बगीचे में अतिरिक्त पट्टियाँ जुड़ती हैं, इसलिए वह आयत बन जाता है। उसकी भुजाएँ ({f1}) और ({f2}) हैं। (x² का अर्थ है x गुणा x।)",
  "sw.ex.tiles":"वर्गाकार फ़र्श की टाइलें एक आयत में बिछाई जाती हैं, जिसकी भुजाएँ x पर निर्भर हैं। उसकी भुजाएँ ({f1}) और ({f2}) हैं। (x² का अर्थ है x गुणा x।)",
  "sw.ex.box":"डिब्बा बनाने वाले को ऐसा आयत चाहिए जिसका क्षेत्रफल एक लंबाई x पर निर्भर हो। उसकी भुजाएँ ({f1}) और ({f2}) हैं। (x² का अर्थ है x गुणा x।)",
  "sw.ex.puzzle":"आयत की पहेली: उसका क्षेत्रफल x का एक नियम है, पर उसकी भुजाएँ क्या हैं? उसकी भुजाएँ ({f1}) और ({f2}) हैं। (x² का अर्थ है x गुणा x।)",
  "sw.idea":"<b>गुणनखंड</b> करना गुणा को उल्टा करता है: यह क्षेत्रफल के नियम को दो कोष्ठकों (भुजाओं) के गुणा के रूप में लिखता है।",
  "sw.sq1":"{n} बड़ा नीला वर्ग",
  "sw.sqN":"{n} बड़े नीले वर्ग",
  "sw.st1":"{n} हरी पट्टी",
  "sw.stN":"{n} हरी पट्टियाँ",
  "sw.ys1":"{n} छोटा पीला वर्ग",
  "sw.ysN":"{n} छोटे पीले वर्ग",
  "sw.mult":"गुणा करके खोलिए: ({f1}) × ({f2}) = <b>{e}</b>। बोर्ड पर यह {sq} (x²), {st} (x) और {ys} है।",
  "sw.multRed":"गुणा करके खोलिए: ({f1}) × ({f2}) = <b>{e}</b>। बोर्ड पर यह {sq} (x²), {st} (x) और {ys} है; लाल टुकड़े घटाने (ऋण) वाले गिने जाते हैं।",
  "sw.back":"उल्टा चलिए: ऐसी दो संख्याएँ ढूँढिए जिनका गुणनफल {a} × {c} = {ac} हो और योग {b} हो। वे <b>{u}</b> और <b>{v}</b> हैं।",
  "sw.garden":"अगर x = 10 m, तो क्षेत्रफल {w} × {h} = {A} m² है।",
  "sw.gardenBad":"अगर x = 10 m, तो क्षेत्रफल {w} × {h} = {A} m² है। शून्य या उससे कम: असली बगीचे के लिए असंभव।",
  "sw.tilesSq":"दोनों कोष्ठक एक जैसे हैं, इसलिए टाइलें एक पूर्ण <b>वर्ग</b> बनाती हैं: ({f2}) गुणा खुद ({f2})।",
  "sw.tilesRect":"दोनों कोष्ठक अलग हैं, इसलिए टाइलें आयत बनाती हैं, वर्ग नहीं।",
  "sw.box":"तो डिज़ाइनर भुजाएँ पढ़ लेता है: {f1} और {f2}।",
  "sw.puzzle":"जब कोई कोष्ठक 0 हो, तब क्षेत्रफल 0 होता है: x = {r1} या x = {r2}।",
  "sw.try":"करके देखिए: q बदलिए और देखिए कि हरी पट्टियाँ और पीले वर्ग कैसे एक नए आयत में सज जाते हैं।"
 },
 te:{
  "name":"వర్గ సమాసాల కారణాంకాలు",
  "fsub":"ax² + bx + c కారణాంకాల కోసం లబ్ధం a × c, మొత్తం b అయ్యే రెండు సంఖ్యలను కనుగొని, మధ్య పదాన్ని విడదీసి, సమూహాలుగా చేయండి",
  "idea":"కారణాంకాలుగా విభజించడం విస్తరణకు వ్యతిరేకం: సమాసాన్ని లబ్ధంగా రాయడం. వైశాల్య నమూనాలో పలకలు ఒక దీర్ఘచతురస్రం ఏర్పరుస్తాయి; దాని రెండు భుజాలే కారణాంకాలు.",
  "p.m":"m: 1వ కారణాంకంలో x గుణకం","p.p":"p: 1వ కారణాంకంలోని సంఖ్య","p.q":"q: 2వ కారణాంకంలోని సంఖ్య",
  "ex.garden":"🌱 అదనపు పట్టీలతో తోట వైశాల్యం","ex.tiles":"🧱 చతురస్ర పలకల అమరిక","ex.box":"📦 పెట్టె రూపకల్పన","ex.puzzle":"🧩 దీర్ఘచతురస్ర పజిల్",
  "v.e":"సమాసం","v.f":"కారణాంకాలు","v.pair":"రెండు సంఖ్యలు","v.roots":"కారణాంకం = 0 అయ్యేది",
  "t1":"విస్తరణ: ({f1})({f2}) = {e}.",
  "t2":"{e} కారణాంకాలు: లబ్ధం a × c = {ac}, మొత్తం b = {b} అయ్యే రెండు సంఖ్యలు. అవి {u}, {v}.",
  "t3":"వైశాల్య నమూనా: {m} పెద్ద చతురస్రాలు x², {nx} పట్టీలు x, {nu} చిన్న ఏకాంక చతురస్రాలు ఒక దీర్ఘచతురస్రాన్ని నింపుతాయి; దాని భుజాలే కారణాంకాలు.",
  "t4.garden":"అడగండి: x = 10 m అయితే తోట వైశాల్యం ఎంత? కారణాంకాలతో: {A} m².",
  "t4.tiles":"అడగండి: రెండు కారణాంకాలు ఎప్పుడు సమానం? అప్పుడు పలకలు చతురస్రం అవుతాయి: (x + 4)² వంటి పూర్ణ వర్గం.",
  "t4.box":"నిజ జీవితంలో: రూపకర్తలు వైశాల్య సూత్రాన్ని కారణాంకాలుగా విభజించి భుజాలను చదువుతారు: ఇక్కడ {f1}, {f2}.",
  "t4.puzzle":"అడగండి: ఏ x వద్ద వైశాల్యం 0? ప్రతి కారణాంకం 0 కావచ్చు: x = {r1} లేదా x = {r2}.",
  "q1":"బోర్డుపై: {e} ను కారణాంకాలుగా విభజించండి.",
  "s1a":"a × c = {ac}. లబ్ధం {ac}, మొత్తం {b} అయ్యే రెండు సంఖ్యలు: {u}, {v}.",
  "q2":"{e} ను కారణాంకాలుగా విభజించండి.",
  "s2a":"లబ్ధం {c}, మొత్తం {b} అయ్యే రెండు సంఖ్యలు: {u}, {v}.",
  "q4":"ఒక దీర్ఘచతురస్ర వైశాల్యం {e} m². ఒక భుజం ({f}) m. రెండో భుజం కనుగొనండి.",
  "und.f":"{e} = {f}","und.no":"ఈ బోర్డుపై {e} ను పూర్ణసంఖ్యలతో (mx + p)(x + q) గా విభజించలేం",
  "sw.ex.garden":"ప్రతి భుజం x m ఉన్న ఒక చతురస్రాకార తోటకు అదనపు పట్టీలు కలుస్తాయి, కాబట్టి అది దీర్ఘచతురస్రం అవుతుంది. దాని భుజాలు ({f1}), ({f2}). (x² అంటే x గుణించు x.)",
  "sw.ex.tiles":"చతురస్రాకార నేల పలకలను ఒక దీర్ఘచతురస్రంగా పరుస్తారు; దాని భుజాలు x మీద ఆధారపడతాయి. దాని భుజాలు ({f1}), ({f2}). (x² అంటే x గుణించు x.)",
  "sw.ex.box":"పెట్టె రూపకర్తకు ఒక దీర్ఘచతురస్రం కావాలి; దాని వైశాల్యం ఒక పొడవు x మీద ఆధారపడుతుంది. దాని భుజాలు ({f1}), ({f2}). (x² అంటే x గుణించు x.)",
  "sw.ex.puzzle":"దీర్ఘచతురస్ర పజిల్: దాని వైశాల్యం x తో ఒక నియమం, కానీ దాని భుజాలు ఏమిటి? దాని భుజాలు ({f1}), ({f2}). (x² అంటే x గుణించు x.)",
  "sw.idea":"<b>కారణాంకాలుగా విభజించడం</b> గుణకారాన్ని వెనక్కి తిప్పుతుంది: వైశాల్య నియమాన్ని రెండు బ్రాకెట్ల (భుజాల) గుణకారంగా రాస్తుంది.",
  "sw.sq1":"{n} పెద్ద నీలి చతురస్రం",
  "sw.sqN":"{n} పెద్ద నీలి చతురస్రాలు",
  "sw.st1":"{n} ఆకుపచ్చ పట్టీ",
  "sw.stN":"{n} ఆకుపచ్చ పట్టీలు",
  "sw.ys1":"{n} చిన్న పసుపు చతురస్రం",
  "sw.ysN":"{n} చిన్న పసుపు చతురస్రాలు",
  "sw.mult":"గుణించి విస్తరించండి: ({f1}) × ({f2}) = <b>{e}</b>. బోర్డుపై ఇవి: {sq} (x²), {st} (x), {ys}.",
  "sw.multRed":"గుణించి విస్తరించండి: ({f1}) × ({f2}) = <b>{e}</b>. బోర్డుపై ఇవి: {sq} (x²), {st} (x), {ys}. ఎరుపు ముక్కలు తీసివేతగా (రుణంగా) లెక్కిస్తారు.",
  "sw.back":"వెనక్కి వెళ్తే: గుణిస్తే {a} × {c} = {ac}, కలిపితే {b} వచ్చే రెండు సంఖ్యలు వెతకండి. అవి <b>{u}</b>, <b>{v}</b>.",
  "sw.garden":"x = 10 m అయితే, వైశాల్యం {w} × {h} = {A} m².",
  "sw.gardenBad":"x = 10 m అయితే, వైశాల్యం {w} × {h} = {A} m². సున్నా లేదా అంతకంటే తక్కువ: నిజమైన తోటకు అసాధ్యం.",
  "sw.tilesSq":"రెండు బ్రాకెట్లూ ఒకటే, కాబట్టి పలకలు పూర్ణ <b>చతురస్రం</b> ఏర్పరుస్తాయి: ({f2}) × ({f2}).",
  "sw.tilesRect":"రెండు బ్రాకెట్లూ వేరు వేరు, కాబట్టి పలకలు చతురస్రం కాదు, దీర్ఘచతురస్రం ఏర్పరుస్తాయి.",
  "sw.box":"కాబట్టి రూపకర్త భుజాలను నేరుగా చదువుతారు: ఒక భుజం {f1}, మరో భుజం {f2}.",
  "sw.puzzle":"ఏదైనా ఒక బ్రాకెట్ 0 అయినప్పుడు వైశాల్యం 0: x = {r1} లేదా x = {r2}.",
  "sw.try":"ప్రయత్నించండి: q మార్చి, ఆకుపచ్చ పట్టీలు, పసుపు చతురస్రాలు కొత్త దీర్ఘచతురస్రంగా ఎలా సర్దుకుంటాయో చూడండి."
 },
 ta:{
  "name":"இருபடிக் கோவைகளைக் காரணிப்படுத்தல்",
  "fsub":"ax² + bx + c-ஐக் காரணிப்படுத்த, பெருக்கற்பலன் a × c ஆகவும் கூடுதல் b ஆகவும் உள்ள இரு எண்களைக் கண்டு, நடு உறுப்பைப் பிரித்து, குழுவாக்குக",
  "idea":"காரணிப்படுத்தல் விரிவாக்கத்தின் எதிர்: ஒரு கோவையைப் பெருக்கற்பலனாக எழுதுவது. பரப்பு மாதிரியில் ஓடுகள் ஒரு செவ்வகம் அமைக்கின்றன; அதன் இரு பக்கங்களே காரணிகள்.",
  "p.m":"m: 1-ஆம் காரணியில் x-இன் கெழு","p.p":"p: 1-ஆம் காரணியின் எண்","p.q":"q: 2-ஆம் காரணியின் எண்",
  "ex.garden":"🌱 கூடுதல் பட்டைகளுடன் தோட்டப் பரப்பு","ex.tiles":"🧱 சதுர ஓடு அமைப்பு","ex.box":"📦 பெட்டி வடிவமைப்பு","ex.puzzle":"🧩 செவ்வகப் புதிர்",
  "v.e":"கோவை","v.f":"காரணிகள்","v.pair":"இரு எண்கள்","v.roots":"காரணி = 0 ஆகும்போது",
  "t1":"விரிவாக்கம்: ({f1})({f2}) = {e}.",
  "t2":"{e}-ஐக் காரணிப்படுத்த: பெருக்கற்பலன் a × c = {ac}, கூடுதல் b = {b} உள்ள இரு எண்கள். அவை {u}, {v}.",
  "t3":"பரப்பு மாதிரி: {m} பெரிய சதுரங்கள் x², {nx} பட்டைகள் x, {nu} சிறிய அலகுச் சதுரங்கள் ஒரு செவ்வகத்தை நிரப்புகின்றன; அதன் பக்கங்களே காரணிகள்.",
  "t4.garden":"கேளுங்கள்: x = 10 m எனில் தோட்டத்தின் பரப்பு என்ன? காரணிகளால்: {A} m².",
  "t4.tiles":"கேளுங்கள்: இரு காரணிகளும் எப்போது சமம்? அப்போது ஓடுகள் சதுரம் அமைக்கும்: (x + 4)² போன்ற முழு வர்க்கம்.",
  "t4.box":"நிஜ வாழ்வில்: வடிவமைப்பாளர்கள் பரப்புச் சூத்திரத்தைக் காரணிப்படுத்திப் பக்க நீளங்களை அறிகிறார்கள்: இங்கே {f1}, {f2}.",
  "t4.puzzle":"கேளுங்கள்: எந்த x-இல் பரப்பு 0? ஒவ்வொரு காரணியும் 0 ஆகலாம்: x = {r1} அல்லது x = {r2}.",
  "q1":"பலகையில்: {e}-ஐக் காரணிப்படுத்துக.",
  "s1a":"a × c = {ac}. பெருக்கற்பலன் {ac}, கூடுதல் {b} உள்ள இரு எண்கள்: {u}, {v}.",
  "q2":"{e}-ஐக் காரணிப்படுத்துக.",
  "s2a":"பெருக்கற்பலன் {c}, கூடுதல் {b} உள்ள இரு எண்கள்: {u}, {v}.",
  "q4":"ஒரு செவ்வகத்தின் பரப்பு {e} m². ஒரு பக்கம் ({f}) m. மற்றொரு பக்கத்தைக் காண்க.",
  "und.f":"{e} = {f}","und.no":"இந்தப் பலகையில் {e}-ஐ முழு எண்களுடன் (mx + p)(x + q) ஆகப் பிரிக்க முடியாது",
  "sw.ex.garden":"ஒவ்வொரு பக்கமும் x m உள்ள ஒரு சதுரத் தோட்டத்தில் கூடுதல் பட்டைகள் சேர்கின்றன, எனவே அது செவ்வகமாகிறது. அதன் பக்கங்கள் ({f1}), ({f2}). (x² என்றால் x பெருக்கல் x.)",
  "sw.ex.tiles":"சதுரத் தரை ஓடுகள் ஒரு செவ்வகமாகப் பதிக்கப்படுகின்றன; அதன் பக்கங்கள் x-ஐப் பொறுத்தவை. அதன் பக்கங்கள் ({f1}), ({f2}). (x² என்றால் x பெருக்கல் x.)",
  "sw.ex.box":"பெட்டி வடிவமைப்பாளருக்கு ஒரு செவ்வகம் தேவை; அதன் பரப்பு ஒரு நீளம் x-ஐப் பொறுத்தது. அதன் பக்கங்கள் ({f1}), ({f2}). (x² என்றால் x பெருக்கல் x.)",
  "sw.ex.puzzle":"செவ்வகப் புதிர்: அதன் பரப்பு x உள்ள ஒரு விதி, ஆனால் அதன் பக்கங்கள் என்ன? அதன் பக்கங்கள் ({f1}), ({f2}). (x² என்றால் x பெருக்கல் x.)",
  "sw.idea":"<b>காரணிப்படுத்தல்</b> பெருக்கலைத் திருப்பிச் செய்கிறது: பரப்பு விதியை இரண்டு அடைப்புக்குறிகளின் (பக்கங்களின்) பெருக்கலாக எழுதுகிறது.",
  "sw.sq1":"{n} பெரிய நீலச் சதுரம்",
  "sw.sqN":"{n} பெரிய நீலச் சதுரங்கள்",
  "sw.st1":"{n} பச்சைப் பட்டை",
  "sw.stN":"{n} பச்சைப் பட்டைகள்",
  "sw.ys1":"{n} சிறிய மஞ்சள் சதுரம்",
  "sw.ysN":"{n} சிறிய மஞ்சள் சதுரங்கள்",
  "sw.mult":"பெருக்கி விரியுங்கள்: ({f1}) × ({f2}) = <b>{e}</b>. பலகையில் இவை: {sq} (x²), {st} (x), {ys}.",
  "sw.multRed":"பெருக்கி விரியுங்கள்: ({f1}) × ({f2}) = <b>{e}</b>. பலகையில் இவை: {sq} (x²), {st} (x), {ys}. சிவப்புத் துண்டுகள் கழித்தலாக (குறையாக) எண்ணப்படும்.",
  "sw.back":"திரும்பிச் செல்ல: பெருக்கினால் {a} × {c} = {ac}, கூட்டினால் {b} வரும் இரண்டு எண்களைக் கண்டுபிடியுங்கள். அவை <b>{u}</b>, <b>{v}</b>.",
  "sw.garden":"x = 10 m எனில், பரப்பு {w} × {h} = {A} m².",
  "sw.gardenBad":"x = 10 m எனில், பரப்பு {w} × {h} = {A} m². பூஜ்ஜியம் அல்லது அதைவிடக் குறைவு: உண்மையான தோட்டத்துக்கு இயலாது.",
  "sw.tilesSq":"இரண்டு அடைப்புக்குறிகளும் ஒன்றே, எனவே ஓடுகள் ஒரு முழு <b>சதுரம்</b> அமைக்கின்றன: ({f2}) × ({f2}).",
  "sw.tilesRect":"இரண்டு அடைப்புக்குறிகளும் வேறுவேறு, எனவே ஓடுகள் சதுரம் அல்ல, செவ்வகம் அமைக்கின்றன.",
  "sw.box":"எனவே வடிவமைப்பாளர் பக்கங்களை நேரடியாகப் படிக்கிறார்: ஒரு பக்கம் {f1}, மற்றொரு பக்கம் {f2}.",
  "sw.puzzle":"ஏதாவது ஓர் அடைப்புக்குறி 0 ஆகும்போது பரப்பு 0: x = {r1} அல்லது x = {r2}.",
  "sw.try":"முயன்று பாருங்கள்: q-ஐ மாற்றி, பச்சைப் பட்டைகளும் மஞ்சள் சதுரங்களும் புதிய செவ்வகமாக எப்படி அடுக்கப்படுகின்றன என்று பாருங்கள்."
 },
 kn:{
  "name":"ವರ್ಗ ಸಮೀಕರಣದ ಅಪವರ್ತನ",
  "fsub":"ax² + bx + c ಅನ್ನು ಅಪವರ್ತಿಸಲು, ಗುಣಲಬ್ಧ a × c ಮತ್ತು ಮೊತ್ತ b ಆಗುವ ಎರಡು ಸಂಖ್ಯೆಗಳನ್ನು ಹುಡುಕಿ, ಮಧ್ಯದ ಪದವನ್ನು ಒಡೆದು, ಗುಂಪು ಮಾಡಿ",
  "idea":"ಅಪವರ್ತನ ವಿಸ್ತರಣೆಯ ವಿರುದ್ಧ: ಒಂದು ಬೀಜೋಕ್ತಿಯನ್ನು ಗುಣಲಬ್ಧವಾಗಿ ಬರೆಯುವುದು. ವಿಸ್ತೀರ್ಣ ಮಾದರಿಯಲ್ಲಿ ಹೆಂಚುಗಳು ಒಂದು ಆಯತ ರಚಿಸುತ್ತವೆ; ಅದರ ಎರಡು ಬಾಹುಗಳೇ ಅಪವರ್ತನಗಳು.",
  "p.m":"m: 1ನೇ ಅಪವರ್ತನದಲ್ಲಿ x ನ ಸಹಗುಣಕ","p.p":"p: 1ನೇ ಅಪವರ್ತನದ ಸಂಖ್ಯೆ","p.q":"q: 2ನೇ ಅಪವರ್ತನದ ಸಂಖ್ಯೆ",
  "ex.garden":"🌱 ಹೆಚ್ಚುವರಿ ಪಟ್ಟಿಗಳಿರುವ ತೋಟದ ವಿಸ್ತೀರ್ಣ","ex.tiles":"🧱 ಚೌಕಾಕಾರದ ಹೆಂಚಿನ ವಿನ್ಯಾಸ","ex.box":"📦 ಪೆಟ್ಟಿಗೆ ವಿನ್ಯಾಸ","ex.puzzle":"🧩 ಆಯತದ ಒಗಟು",
  "v.e":"ಬೀಜೋಕ್ತಿ","v.f":"ಅಪವರ್ತನಗಳು","v.pair":"ಎರಡು ಸಂಖ್ಯೆಗಳು","v.roots":"ಅಪವರ್ತನ = 0 ಆಗುವುದು",
  "t1":"ವಿಸ್ತರಣೆ: ({f1})({f2}) = {e}.",
  "t2":"{e} ಅಪವರ್ತನ: ಗುಣಲಬ್ಧ a × c = {ac}, ಮೊತ್ತ b = {b} ಆಗುವ ಎರಡು ಸಂಖ್ಯೆಗಳು. ಅವು {u} ಮತ್ತು {v}.",
  "t3":"ವಿಸ್ತೀರ್ಣ ಮಾದರಿ: {m} ದೊಡ್ಡ ಚೌಕಗಳು x², {nx} ಪಟ್ಟಿಗಳು x ಮತ್ತು {nu} ಸಣ್ಣ ಏಕಮಾನ ಚೌಕಗಳು ಒಂದು ಆಯತವನ್ನು ತುಂಬುತ್ತವೆ; ಅದರ ಬಾಹುಗಳೇ ಅಪವರ್ತನಗಳು.",
  "t4.garden":"ಕೇಳಿ: x = 10 m ಆದರೆ ತೋಟದ ವಿಸ್ತೀರ್ಣ ಎಷ್ಟು? ಅಪವರ್ತನಗಳಿಂದ: {A} m².",
  "t4.tiles":"ಕೇಳಿ: ಎರಡು ಅಪವರ್ತನಗಳು ಯಾವಾಗ ಸಮ? ಆಗ ಹೆಂಚುಗಳು ಚೌಕವಾಗುತ್ತವೆ: (x + 4)² ನಂತಹ ಪೂರ್ಣ ವರ್ಗ.",
  "t4.box":"ನಿಜ ಜೀವನದಲ್ಲಿ: ವಿನ್ಯಾಸಕಾರರು ವಿಸ್ತೀರ್ಣದ ಸೂತ್ರವನ್ನು ಅಪವರ್ತಿಸಿ ಬಾಹುಗಳನ್ನು ಓದುತ್ತಾರೆ: ಇಲ್ಲಿ {f1}, {f2}.",
  "t4.puzzle":"ಕೇಳಿ: ಯಾವ x ಗೆ ವಿಸ್ತೀರ್ಣ 0? ಪ್ರತಿ ಅಪವರ್ತನವೂ 0 ಆಗಬಹುದು: x = {r1} ಅಥವಾ x = {r2}.",
  "q1":"ಫಲಕದಲ್ಲಿ: {e} ಅನ್ನು ಅಪವರ್ತಿಸಿ.",
  "s1a":"a × c = {ac}. ಗುಣಲಬ್ಧ {ac}, ಮೊತ್ತ {b} ಆಗುವ ಎರಡು ಸಂಖ್ಯೆಗಳು: {u} ಮತ್ತು {v}.",
  "q2":"{e} ಅನ್ನು ಅಪವರ್ತಿಸಿ.",
  "s2a":"ಗುಣಲಬ್ಧ {c}, ಮೊತ್ತ {b} ಆಗುವ ಎರಡು ಸಂಖ್ಯೆಗಳು: {u} ಮತ್ತು {v}.",
  "q4":"ಒಂದು ಆಯತದ ವಿಸ್ತೀರ್ಣ {e} m². ಒಂದು ಬಾಹು ({f}) m. ಇನ್ನೊಂದು ಬಾಹು ಕಂಡುಹಿಡಿಯಿರಿ.",
  "und.f":"{e} = {f}","und.no":"ಈ ಫಲಕದಲ್ಲಿ {e} ಅನ್ನು ಪೂರ್ಣಾಂಕಗಳಿಂದ (mx + p)(x + q) ಆಗಿ ಒಡೆಯಲಾಗುವುದಿಲ್ಲ",
  "sw.ex.garden":"ಪ್ರತಿ ಬಾಹು x m ಇರುವ ಒಂದು ಚೌಕಾಕಾರದ ತೋಟಕ್ಕೆ ಹೆಚ್ಚುವರಿ ಪಟ್ಟಿಗಳು ಸೇರುತ್ತವೆ, ಆದ್ದರಿಂದ ಅದು ಆಯತವಾಗುತ್ತದೆ. ಅದರ ಬಾಹುಗಳು ({f1}) ಮತ್ತು ({f2}). (x² ಎಂದರೆ x ಗುಣಿಸು x.)",
  "sw.ex.tiles":"ಚೌಕಾಕಾರದ ನೆಲದ ಹೆಂಚುಗಳನ್ನು ಒಂದು ಆಯತವಾಗಿ ಹಾಸಲಾಗುತ್ತದೆ; ಅದರ ಬಾಹುಗಳು x ಮೇಲೆ ಅವಲಂಬಿತ. ಅದರ ಬಾಹುಗಳು ({f1}) ಮತ್ತು ({f2}). (x² ಎಂದರೆ x ಗುಣಿಸು x.)",
  "sw.ex.box":"ಪೆಟ್ಟಿಗೆ ವಿನ್ಯಾಸಕರಿಗೆ ಒಂದು ಆಯತ ಬೇಕು; ಅದರ ವಿಸ್ತೀರ್ಣ ಒಂದು ಉದ್ದ x ಮೇಲೆ ಅವಲಂಬಿತ. ಅದರ ಬಾಹುಗಳು ({f1}) ಮತ್ತು ({f2}). (x² ಎಂದರೆ x ಗುಣಿಸು x.)",
  "sw.ex.puzzle":"ಆಯತದ ಒಗಟು: ಅದರ ವಿಸ್ತೀರ್ಣ x ಇರುವ ಒಂದು ನಿಯಮ, ಆದರೆ ಅದರ ಬಾಹುಗಳು ಯಾವುವು? ಅದರ ಬಾಹುಗಳು ({f1}) ಮತ್ತು ({f2}). (x² ಎಂದರೆ x ಗುಣಿಸು x.)",
  "sw.idea":"<b>ಅಪವರ್ತನ</b> ಗುಣಾಕಾರವನ್ನು ಹಿಂತಿರುಗಿಸುತ್ತದೆ: ವಿಸ್ತೀರ್ಣದ ನಿಯಮವನ್ನು ಎರಡು ಆವರಣಗಳ (ಬಾಹುಗಳ) ಗುಣಾಕಾರವಾಗಿ ಬರೆಯುತ್ತದೆ.",
  "sw.sq1":"{n} ದೊಡ್ಡ ನೀಲಿ ಚೌಕ",
  "sw.sqN":"{n} ದೊಡ್ಡ ನೀಲಿ ಚೌಕಗಳು",
  "sw.st1":"{n} ಹಸಿರು ಪಟ್ಟಿ",
  "sw.stN":"{n} ಹಸಿರು ಪಟ್ಟಿಗಳು",
  "sw.ys1":"{n} ಸಣ್ಣ ಹಳದಿ ಚೌಕ",
  "sw.ysN":"{n} ಸಣ್ಣ ಹಳದಿ ಚೌಕಗಳು",
  "sw.mult":"ಗುಣಿಸಿ ವಿಸ್ತರಿಸಿ: ({f1}) × ({f2}) = <b>{e}</b>. ಫಲಕದಲ್ಲಿ ಇವು: {sq} (x²), {st} (x), {ys}.",
  "sw.multRed":"ಗುಣಿಸಿ ವಿಸ್ತರಿಸಿ: ({f1}) × ({f2}) = <b>{e}</b>. ಫಲಕದಲ್ಲಿ ಇವು: {sq} (x²), {st} (x), {ys}. ಕೆಂಪು ತುಂಡುಗಳನ್ನು ಕಳೆಯುವಿಕೆ (ಋಣ) ಎಂದು ಎಣಿಸಲಾಗುತ್ತದೆ.",
  "sw.back":"ಹಿಂದಕ್ಕೆ ಹೋಗಲು: ಗುಣಿಸಿದರೆ {a} × {c} = {ac}, ಕೂಡಿಸಿದರೆ {b} ಬರುವ ಎರಡು ಸಂಖ್ಯೆಗಳನ್ನು ಹುಡುಕಿ. ಅವು <b>{u}</b> ಮತ್ತು <b>{v}</b>.",
  "sw.garden":"x = 10 m ಆದರೆ, ವಿಸ್ತೀರ್ಣ {w} × {h} = {A} m².",
  "sw.gardenBad":"x = 10 m ಆದರೆ, ವಿಸ್ತೀರ್ಣ {w} × {h} = {A} m². ಸೊನ್ನೆ ಅಥವಾ ಅದಕ್ಕಿಂತ ಕಡಿಮೆ: ನಿಜವಾದ ತೋಟಕ್ಕೆ ಅಸಾಧ್ಯ.",
  "sw.tilesSq":"ಎರಡೂ ಆವರಣಗಳು ಒಂದೇ, ಆದ್ದರಿಂದ ಹೆಂಚುಗಳು ಪೂರ್ಣ <b>ಚೌಕ</b> ರಚಿಸುತ್ತವೆ: ({f2}) × ({f2}).",
  "sw.tilesRect":"ಎರಡು ಆವರಣಗಳು ಬೇರೆ ಬೇರೆ, ಆದ್ದರಿಂದ ಹೆಂಚುಗಳು ಚೌಕವಲ್ಲ, ಆಯತ ರಚಿಸುತ್ತವೆ.",
  "sw.box":"ಆದ್ದರಿಂದ ವಿನ್ಯಾಸಕರು ಬಾಹುಗಳನ್ನು ನೇರವಾಗಿ ಓದುತ್ತಾರೆ: ಒಂದು ಬಾಹು {f1}, ಇನ್ನೊಂದು ಬಾಹು {f2}.",
  "sw.puzzle":"ಯಾವುದಾದರೂ ಒಂದು ಆವರಣ 0 ಆದಾಗ ವಿಸ್ತೀರ್ಣ 0: x = {r1} ಅಥವಾ x = {r2}.",
  "sw.try":"ಪ್ರಯತ್ನಿಸಿ: q ಬದಲಿಸಿ, ಹಸಿರು ಪಟ್ಟಿಗಳು ಮತ್ತು ಹಳದಿ ಚೌಕಗಳು ಹೊಸ ಆಯತವಾಗಿ ಹೇಗೆ ಜೋಡಣೆಯಾಗುತ್ತವೆ ಎಂದು ನೋಡಿ."
 }
},
// words a teacher may type: law = the topic, ex.<id> = each example; fcw = route boost (factorising, not solving)
kw:{
  en:{law:["factorise","factorize","factorising","factorizing","factors of","area model","algebra tiles","split the middle"],
    ex:{garden:["garden","lawn","path"],tiles:["tiles","tile layout","algebra tiles"],box:["box","carton","packaging"],puzzle:["puzzle","rectangle puzzle"]},
    param:{p:["number"]},
    fcw:["factoris","factoriz","factors of","factor the","area model","algebra tiles","split the middle","middle term"]},
  es:{law:["factoriza","factorizar","factorización","factores de","modelo de área"],
    ex:{garden:["jardín","césped"],tiles:["baldosas","fichas"],box:["caja","envase"],puzzle:["rompecabezas","acertijo"]},
    param:{p:["número"]},
    fcw:["factoriza","factorizar","factorización","factores de","modelo de área"]},
  hi:{law:["गुणनखंड","गुणनखण्ड","क्षेत्रफल मॉडल"],
    ex:{garden:["बगीचे","बगीचा"],tiles:["टाइल"],box:["डिब्बे","डिब्बा"],puzzle:["पहेली"]},
    param:{p:["संख्या"]},
    fcw:["गुणनखंड","गुणनखण्ड"]},
  te:{law:["కారణాంక","కారణాంకాలు"],
    ex:{garden:["తోట"],tiles:["టైల్స్","పలకల"],box:["పెట్టె"],puzzle:["పజిల్"]},
    param:{p:["సంఖ్య"]},
    fcw:["కారణాంక"]},
  ta:{law:["காரணிப்படுத்","காரணிகள்","காரணி"],
    ex:{garden:["தோட்ட"],tiles:["ஓடு","டைல்ஸ்"],box:["பெட்டி"],puzzle:["புதிர்"]},
    param:{p:["எண்"]},
    fcw:["காரணிப்படுத்","காரணிகள்"]},
  kn:{law:["ಅಪವರ್ತನ","ಅಪವರ್ತಿಸಿ"],
    ex:{garden:["ತೋಟ"],tiles:["ಟೈಲ್ಸ್","ಹೆಂಚು"],box:["ಪೆಟ್ಟಿಗೆ"],puzzle:["ಒಗಟು"]},
    param:{p:["ಸಂಖ್ಯೆ"]},
    fcw:["ಅಪವರ್ತನ","ಅಪವರ್ತಿಸಿ"]}
}
});
})(window.TB);
