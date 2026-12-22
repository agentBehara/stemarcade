// Lines of Symmetry & Rotational Symmetry — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='symmetry', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
// capital letters (block style used in school books): [lines of symmetry, order of rotational symmetry]
const LET={A:[1,1],B:[1,1],C:[1,1],D:[1,1],E:[1,1],K:[1,1],M:[1,1],T:[1,1],U:[1,1],V:[1,1],W:[1,1],Y:[1,1],H:[2,2],I:[2,2],X:[2,2],N:[0,2],S:[0,2],Z:[0,2],F:[0,1],G:[0,1],J:[0,1],L:[0,1],P:[0,1],R:[0,1]};
const ONE={'1✓':'A','1✗':'F','2✓':'H','2✗':'S'};        // the letter drawn for a setting (if one exists)
const COL={rangoli:['#e91e63','#ffc107','#00bcd4'],butterfly:['#ff9800','#7b1fa2','#ffeb3b'],letters:['#ffffff','#ffffff','#ffffff'],hubcap:['#cfd8dc','#90a4ae','#455a64']};
TB.topic({
id:ID, subj:'math', ord:63, short:"θ = 360° ÷ n",
hint:[],
// any "symmetry / symmetric" word (every language) belongs here, also when the prompt says rotation, hexagon or mirror
route:[{kw:'symw',s:10}],
formula:'θ = 360° ÷ n',
params:{ n:{l:'p.n',u:'',min:1,max:12,step:1}, m:{l:'p.m',choice:['✓','✗']} },
examples:[
  {id:'rangoli',set:{n:8,m:'✓'}},
  {id:'butterfly',set:{n:1,m:'✓'}},
  {id:'letters',set:{n:2,m:'✓'}},
  {id:'hubcap',set:{n:5,m:'✗'}}
],
calc(p){ const n=clamp(Math.round(+p.n||1),1,12), mir=p.m!=='✗';
  return {n,mir,L:mir?n:0,ang:360/n,rot:n>1,let1:ONE[n+(mir?'✓':'✗')]||'',same:Object.keys(LET).filter(k=>LET[k][0]===(mir?n:0)&&LET[k][1]===n).join(' ')}; },
vals(p,r,ex){ return [[tx('v.parts'),String(r.n)],[tx('v.mir'),tx(r.mir?'v.yes':'v.no')],[tx('v.L'),String(r.L)],[tx('v.order'),String(r.n)],[tx('v.ang'),fmt(r.ang,1)+'°'],
  [tx('v.let'),r.same||'—']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], n=r.n, A=fmt(r.ang,1), S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const id=['rangoli','butterfly','letters','hubcap'].includes(ex.id)?ex.id:'letters';
  out.push(S('intro.'+id+(n===1?'1':'N'),{n})+' '+S((n===1?'one':'each')+(r.mir?'Mir':'Hook')));
  out.push(S('kinds'));
  out.push(r.mir?S(r.L===1?'mir1':'mirN',{L:r.L}):S('hook0'));
  out.push(r.rot?S('rot',{n,e:360%n?'≈':'=',A}):S('norot'));
  if(r.same) out.push(S('letters',{l:r.same}));
  out.push(S(n===1?'try1':r.mir?'tryMir':'tryHook'));
  return out; },
talk(p,r,ex){ const o={n:r.n,L:r.L,A:fmt(r.ang,1)};
  return [tx(r.mir?'t1y':'t1n',o),tx(r.rot?'t2':'t2one',o),tx('t3',o),tx('t4.'+ex.id,o)]; },
draw(c,W,H,p,r,t,ex){
  const fin=t>=999, n=r.n, mir=r.mir, cx=290, cy=280, R=180, step=2*Math.PI/n, C=COL[ex.id]||COL.rangoli;
  sky(c,W,H);
  c.save();
  // the setting
  if(ex.id==='rangoli'){ c.fillStyle='#8d6e63'; c.fillRect(0,440,W,100); c.fillStyle='rgba(121,85,72,0.35)'; c.beginPath(); c.arc(cx,cy,R+40,0,7); c.fill(); }
  else if(ex.id==='butterfly'){ c.fillStyle='#558b2f'; c.fillRect(0,470,W,70); for(let i=0;i<9;i++){ c.fillStyle=['#f06292','#fff176','#ba68c8'][i%3]; c.beginPath(); c.arc(30+i*110,485,9,0,7); c.fill(); } }
  else if(ex.id==='letters'){ c.fillStyle='#8d6e63'; rr(c,cx-R-50,cy-R-50,2*R+100,2*R+100,10); c.fill(); c.fillStyle='#2e5d3a'; c.fillRect(cx-R-38,cy-R-38,2*R+76,2*R+76); }
  else { c.fillStyle='#455a64'; c.fillRect(0,470,W,70); c.fillStyle='#b71c1c'; c.beginPath(); c.arc(cx,cy,R+45,Math.PI,2*Math.PI); c.lineTo(cx+R+45,cy-20); c.fill(); }
  const single=ex.id==='letters'&&r.let1;
  // one unit of the design, pointing up from the centre
  const unit=(al)=>{ c.globalAlpha=al;
    if(ex.id==='rangoli'){ const r0=R*0.18, r1=R*0.95, w=clamp(R*Math.sin(Math.PI/Math.max(n,2))*0.75,14,R*0.42), h=mir?0:w*0.9;
      c.fillStyle=C[0]; c.beginPath(); c.moveTo(0,-r0); c.bezierCurveTo(w,-r0-20,w*0.9+h*0.4,-r1*0.75,h,-r1); c.bezierCurveTo(-w*0.9+h*0.6,-r1*0.75,-w,-r0-20,0,-r0); c.fill();
      c.fillStyle=C[1]; c.beginPath(); c.arc(h*0.5,-r1*0.62,Math.max(4,w*0.28),0,7); c.fill();
      c.fillStyle=C[2]; c.beginPath(); c.arc(0,-r0-8,5,0,7); c.fill(); }
    else if(ex.id==='butterfly'){ const k=n===1?1:clamp(1.1/Math.sqrt(n),0.32,0.75), oy=n===1?0:-R*0.58; c.save(); c.translate(0,oy); c.scale(k,k);
      const sR=mir?1:0.72; [[-1,1],[1,sR]].forEach(([sd,s])=>{ c.fillStyle=C[0]; c.beginPath(); c.ellipse(sd*R*0.36*s,-R*0.2,R*0.34*s,R*0.27*s,sd*0.5,0,7); c.fill();
        c.fillStyle=C[1]; c.beginPath(); c.ellipse(sd*R*0.26*s,R*0.22,R*0.2*s,R*0.18*s,-sd*0.4,0,7); c.fill(); });
      c.fillStyle=C[2]; c.beginPath(); c.arc(-R*0.4,-R*0.22,R*0.08,0,7); c.fill(); if(mir){ c.beginPath(); c.arc(R*0.4,-R*0.22,R*0.08,0,7); c.fill(); }
      c.fillStyle='#3e2723'; c.beginPath(); c.ellipse(0,0,R*0.06,R*0.42,0,0,7); c.fill();
      c.strokeStyle='#3e2723'; c.lineWidth=3; c.beginPath(); c.moveTo(0,-R*0.4); c.lineTo(-R*0.14,-R*0.62); c.moveTo(0,-R*0.4); c.lineTo(R*(mir?0.14:0.05),-R*(mir?0.62:0.66)); c.stroke(); c.restore(); }
    else if(ex.id==='letters'){ c.fillStyle=C[0]; c.textAlign='center'; c.textBaseline='middle';
      if(single){ c.font='900 300px '+CF; c.fillText(r.let1,0,10); }
      else { c.font='900 '+Math.round(clamp(260/Math.sqrt(n),60,170))+'px '+CF; c.fillText(mir?'A':'F',0,-R*0.55); } }
    else { const r0=R*0.22, r1=R*0.8, w0=clamp(R*0.5/n,8,R*0.16), w1=clamp(R*1.2/n,12,R*0.3), sw=mir?0:w1*1.6;
      c.fillStyle=C[1]; c.beginPath(); c.moveTo(-w0,-r0); c.quadraticCurveTo(-w0+sw*0.5,-(r0+r1)/2,-w1+sw,-r1); c.lineTo(w1+sw,-r1); c.quadraticCurveTo(w0+sw*0.5,-(r0+r1)/2,w0,-r0); c.closePath(); c.fill();
      c.fillStyle=C[2]; c.beginPath(); c.arc(0,-R*0.12,6,0,7); c.fill(); }
    c.globalAlpha=1; };
  const figure=(rot,al)=>{ if(single){ c.save(); c.translate(cx,cy); c.rotate(rot); unit(al); c.restore(); return; }
    for(let k=0;k<n;k++){ c.save(); c.translate(cx,cy); c.rotate(rot+k*step); unit(al); c.restore(); } };
  if(ex.id==='hubcap'){ c.fillStyle='#212121'; c.beginPath(); c.arc(cx,cy,R+30,0,7); c.fill(); c.fillStyle='#78909c'; c.beginPath(); c.arc(cx,cy,R*0.86,0,7); c.fill(); c.fillStyle='#263238'; c.beginPath(); c.arc(cx,cy,R*0.8,0,7); c.fill(); }
  figure(0,1);
  if(ex.id==='hubcap'){ c.fillStyle='#b0bec5'; c.beginPath(); c.arc(cx,cy,R*0.24,0,7); c.fill(); }
  if(ex.id==='rangoli'){ c.fillStyle=C[1]; c.beginPath(); c.arc(cx,cy,R*0.16,0,7); c.fill(); for(let k=0;k<n;k++){ const a=-Math.PI/2+(k+0.5)*step; c.fillStyle=C[2]; c.beginPath(); c.arc(cx+Math.cos(a)*R*0.98,cy+Math.sin(a)*R*0.98,6,0,7); c.fill(); } }
  // a tracing-paper copy turns by 360° ÷ n and lands on the design again
  const cyc=4, j=Math.floor(t/cyc), f=fin?1:clamp((t%cyc)/(cyc*0.55),0,1), e=f*f*(3-2*f), ang=fin?step:(j%n+e)*step, fits=fin?n:(j%n)+(f>=1?1:0);
  c.save(); c.globalAlpha=0.38; figure(ang,1); c.restore();
  c.strokeStyle=THEME.gold; c.lineWidth=4; c.beginPath(); c.arc(cx,cy,R+18,-Math.PI/2,-Math.PI/2+Math.max(0.01,fin?step:e*step+(j%n)*step)); c.stroke();
  // mirror lines (only when every part is mirror-symmetric)
  if(mir){ const shown=fin?n:Math.min(n,1+Math.floor(t/1.2)%(n+1));
    c.strokeStyle=THEME.force; c.lineWidth=3; c.setLineDash([12,8]);
    for(let k=0;k<shown;k++){ const a=-Math.PI/2+k*Math.PI/n, d=R+36; c.beginPath(); c.moveTo(cx-Math.cos(a)*d,cy-Math.sin(a)*d); c.lineTo(cx+Math.cos(a)*d,cy+Math.sin(a)*d); c.stroke(); }
    c.setLineDash([]); }
  else label(c,tx('c.nomir'),cx,cy+R+44,THEME.force,16);
  c.fillStyle=THEME.ink; c.beginPath(); c.arc(cx,cy,5,0,7); c.fill();
  // right panel: numbers, fit counter, letter table
  readout(c,[tx('c.L',{L:r.L}),tx('c.o',{n}),tx('c.a',{n,A:fmt(r.ang,1)})],590,40);
  for(let k=0;k<n;k++){ c.fillStyle=k<fits?THEME.good:'rgba(127,127,127,0.35)'; c.beginPath(); c.arc(612+k*26,186,10,0,7); c.fill(); }
  label(c,tx('c.fits',{k:fits,n}),600,222,THEME.good,16,'left');
  if(ex.id==='letters'){ label(c,tx('c.l1')+': A B C D E M T U V W Y',600,290,THEME.ink,15,'left'); label(c,tx('c.l2')+': H I X',600,325,THEME.ink,15,'left'); label(c,tx('c.o2')+': N S Z',600,360,THEME.ink,15,'left'); label(c,tx('c.l0')+': F G J L P R',600,395,THEME.ink,15,'left'); }
  else label(c,tx('ex.'+ex.id),600,300,THEME.gold,17,'left');
  c.restore();
},
problems(p,r,ex){
  const A=fmt(r.ang,1);
  const cur={from:true,q:tx(r.mir?'q1y':'q1n',{n:r.n}),steps:[tx(r.mir?'s1y':'s1n',{n:r.n}),tx('s1b',{n:r.n}),`360° ÷ ${r.n} = ${A}°`],ans:tx('a1',{L:r.L,n:r.n,A})};
  const k=pick([3,4,5,6,8,9,10,12]), q2={q:tx('q2',{k}),steps:[tx('s2a',{k}),`360° ÷ ${k} = ${fmt(360/k,1)}°`],ans:tx('a1',{L:k,n:k,A:fmt(360/k,1)})};
  const a3=pick([180,120,90,72,60,45,40,36,30]), q3={q:tx('q3',{a:a3}),steps:[tx('s3a'),`360° ÷ ${a3}° = ${360/a3}`],ans:String(360/a3)};
  const l=pick(Object.keys(LET)), q4={q:tx('q4',{l}),steps:[tx('s4a',{L:LET[l][0]}),tx('s4b',{o:LET[l][1]})],ans:tx('a4',{L:LET[l][0],o:LET[l][1]})};
  return [cur,q2,q3,q4]; },
parse(q,nums,setP,x){ const K=x.KW;
  const lm=x.ex&&x.ex.id==='letters'&&x.raw.match(/(?:^|[^A-Za-z])([A-Z])(?![A-Za-z])/); if(lm&&LET[lm[1]]){ const [L,o]=LET[lm[1]]; setP('n',o); setP('m',L?'✓':'✗',tx('und.let',{l:lm[1],L,o})); return; }
  let done=false; nums.forEach(nm=>{ if(done) return;
    if(nm.kind==='angle'&&nm.v>0){ nm.kind='used'; done=true; setP('n',Math.round(360/nm.v),tx('und.ang',{a:fmt(nm.v),n:Math.round(clamp(360/nm.v,1,12))})); }
    else if(!nm.kind&&nm.v>=1&&nm.v<=12){ nm.kind='used'; done=true; setP('n',Math.round(nm.v)); } });
  if(x.has(q,K.nomir)) setP('m','✗'); else if(x.has(q,K.yesmir)) setP('m','✓'); },
tests:[
  ["en","lines of symmetry in a rangoli with 8 petals","rangoli",{"n":8,"m":"✓"}],
  ["en","butterfly: line of symmetry","butterfly",{"n":1,"m":"✓"}],
  ["en","rotational symmetry of the letter S","letters",{"n":2,"m":"✗"}],
  ["en","symmetry of the capital letter H","letters",{"n":2,"m":"✓"}],
  ["en","wheel hubcap with 5 curved spokes: order of rotational symmetry","hubcap",{"n":5,"m":"✗"}],
  ["en","symmetry: a design fits onto itself after turning 60°, hubcap","hubcap",{"n":6}],
  ["es","simetría de un rangoli de 8 pétalos","rangoli",{"n":8,"m":"✓"}],
  ["es","simetría rotacional del tapacubos de 6 radios","hubcap",{"n":6,"m":"✗"}],
  ["hi","रंगोली की 6 पंखुड़ियाँ: सममित रेखाएँ","rangoli",{"n":6,"m":"✓"}],
  ["te","సీతాకోకచిలుక సౌష్ఠవ రేఖ","butterfly",{"n":1,"m":"✓"}],
  ["ta","சக்கர மூடி 5 ஆரங்கள்: சுழற்சி சமச்சீர்","hubcap",{"n":5,"m":"✗"}],
  ["kn","ರಂಗೋಲಿ 8 ದಳಗಳು: ಸಮಮಿತಿ ರೇಖೆಗಳು","rangoli",{"n":8,"m":"✓"}],
  ["kn","ಇಂಗ್ಲಿಷ್ ಅಕ್ಷರ X ನ ಸಮಮಿತಿ","letters",{"n":2,"m":"✓"}]
],
i18n:{
 en:{
   "sw.intro.rangoli1":"A rangoli (a floor pattern) is made of 1 part round a centre dot.","sw.intro.rangoliN":"A rangoli (a floor pattern) is made of {n} identical parts round a centre dot.","sw.intro.butterfly1":"A butterfly is one shape: body in the middle, a wing on each side.","sw.intro.butterflyN":"This butterfly pattern has {n} identical parts.","sw.intro.letters1":"Capital letters can be symmetric too. This shape has 1 part.","sw.intro.lettersN":"Capital letters can be symmetric too. This shape has {n} identical parts.","sw.intro.hubcap1":"A wheel hubcap has 1 part (spokes) round the middle.","sw.intro.hubcapN":"A wheel hubcap has {n} identical parts (spokes) round the middle.","sw.oneMir":"It is the same on both sides, like a leaf.","sw.oneHook":"It is hooked, like a pinwheel blade.","sw.eachMir":"Each part is the same on both sides, like a leaf.","sw.eachHook":"Each part is hooked, like a pinwheel blade.","sw.kinds":"Two kinds of symmetry: a <b>line of symmetry</b> is a fold line where both halves match like a mirror; <b>rotational symmetry</b> means you can turn the shape less than a full turn and it looks the same.","sw.mir1":"Mirror-shaped parts give <b>1 line</b> of symmetry.","sw.mirN":"Mirror-shaped parts give <b>{L} lines</b> of symmetry.","sw.hook0":"Hooked parts flip the wrong way in a mirror, so there are <b>0 lines</b> of symmetry.","sw.rot":"Turn it: it fits onto itself {n} times in one full turn (360°, degrees). The smallest turn is 360 ÷ {n} {e} <b>{A}°</b>, and the <b>order</b> is {n}.","sw.norot":"Only a full turn (360°) brings it back, so the order is 1: <b>no rotational symmetry</b>.","sw.letters":"Capital letters like this: {l}.","sw.try1":"Try it: raise the number of parts to 4. Now it also has turning symmetry.","sw.tryMir":"Try it: switch \"each part mirror-symmetric?\" to ✗. The fold lines vanish, but the turning stays.","sw.tryHook":"Try it: switch \"each part mirror-symmetric?\" to ✓. Fold lines appear, one for each part.",
  "name":"Lines of Symmetry & Rotational Symmetry",
  "fsub":"θ = smallest turn; n = order = how many times the shape fits onto itself in one full turn; a design of n identical mirror-symmetric parts has n lines of symmetry",
  "idea":"A line of symmetry folds a shape onto itself, like a mirror. Rotational symmetry means a turn of less than 360° makes the shape look the same.",
  "p.n":"identical parts n","p.m":"each part mirror-symmetric?",
  "ex.rangoli":"🌸 Rangoli design","ex.butterfly":"🦋 Butterfly","ex.letters":"🔤 Alphabet letters","ex.hubcap":"🛞 Wheel hubcap",
  "v.parts":"identical parts","v.mir":"mirror-symmetric parts","v.yes":"yes","v.no":"no (hooked)","v.L":"lines of symmetry","v.order":"order of rotation","v.ang":"smallest turn","v.let":"letters like this",
  "t1y":"Each of the {n} parts is mirror-symmetric, so there are {L} lines of symmetry: through the parts and between them.",
  "t1n":"The parts are hooked like a pinwheel, so no fold line works: 0 lines of symmetry, but the shape still turns onto itself.",
  "t2":"Turn a tracing of it: it fits {n} times in one full turn, so the order of rotational symmetry is {n} and the smallest turn is 360° ÷ {n} = {A}°.",
  "t2one":"Only a full 360° turn brings it back, so its order is 1: it has no rotational symmetry.",
  "t3":"Ask: can a shape have rotational symmetry but no line of symmetry? (Yes: a pinwheel, or the letter S.)",
  "t4.rangoli":"Real life: rangoli artists draw the same petal {n} times around a centre dot, which builds symmetry in.",
  "t4.butterfly":"Real life: most animals have one line of symmetry down the middle of the body (bilateral symmetry).",
  "t4.letters":"Ask: fold a paper letter along its line to test it, then turn it on a pin to test the order.",
  "t4.hubcap":"Real life: a wheel with {n} equal spokes balances well because the mass is spread evenly in every {A}° turn.",
  "q1y":"On the board: a design has {n} identical parts, each mirror-symmetric. Find its lines of symmetry, order of rotation and smallest turn.",
  "q1n":"On the board: a design has {n} identical hooked parts (like a pinwheel). Find its lines of symmetry, order of rotation and smallest turn.",
  "s1y":"Lines go through each part and between parts: {n} lines","s1n":"Hooked parts: no fold line works, 0 lines","s1b":"It fits {n} times in one full turn: order {n}",
  "a1":"{L} lines, order {n}, smallest turn {A}°",
  "q2":"How many lines of symmetry and what order of rotational symmetry does a regular polygon with {k} sides have?","s2a":"A regular polygon with {k} sides has {k} lines (through corners and through midpoints of sides)",
  "q3":"A shape fits onto itself after a turn of {a}°. What is its order of rotational symmetry?","s3a":"Order = 360° ÷ smallest turn",
  "q4":"How many lines of symmetry does the capital letter {l} have, and what is its order of rotational symmetry?","s4a":"Fold test: lines of symmetry = {L}","s4b":"Turn test: order of rotation = {o}","a4":"{L} lines, order {o}",
  "c.L":"lines of symmetry: {L}","c.o":"order of rotation: {n}","c.a":"smallest turn: 360° ÷ {n} = {A}°","c.fits":"fits {k} of {n} times","c.nomir":"no line of symmetry",
  "c.l1":"1 line","c.l2":"2 lines","c.o2":"0 lines, order 2","c.l0":"0 lines, order 1",
  "und.let":"letter {l}: {L} lines, order {o}","und.ang":"turn {a}° → order {n}"
 },
 es:{
   "sw.intro.rangoli1":"Un rangoli (un dibujo en el suelo) está hecho de 1 parte alrededor de un punto central.","sw.intro.rangoliN":"Un rangoli (un dibujo en el suelo) está hecho de {n} partes iguales alrededor de un punto central.","sw.intro.butterfly1":"Una mariposa es una sola figura: el cuerpo en el medio y un ala a cada lado.","sw.intro.butterflyN":"Este dibujo de mariposas tiene {n} partes iguales.","sw.intro.letters1":"Las letras mayúsculas también pueden ser simétricas. Esta figura tiene 1 parte.","sw.intro.lettersN":"Las letras mayúsculas también pueden ser simétricas. Esta figura tiene {n} partes iguales.","sw.intro.hubcap1":"Un tapacubos tiene 1 parte (rayos) alrededor del centro.","sw.intro.hubcapN":"Un tapacubos tiene {n} partes iguales (rayos) alrededor del centro.","sw.oneMir":"Es igual por los dos lados, como una hoja.","sw.oneHook":"Tiene forma de gancho, como el aspa de un molinillo.","sw.eachMir":"Cada parte es igual por los dos lados, como una hoja.","sw.eachHook":"Cada parte tiene forma de gancho, como el aspa de un molinillo.","sw.kinds":"Dos tipos de simetría: un <b>eje de simetría</b> es una línea de doblez donde las dos mitades coinciden como en un espejo; la <b>simetría rotacional</b> significa que puedes girar la figura menos de una vuelta completa y se ve igual.","sw.mir1":"Las partes simétricas dan <b>1 eje</b> de simetría.","sw.mirN":"Las partes simétricas dan <b>{L} ejes</b> de simetría.","sw.hook0":"Las partes en gancho se invierten mal en un espejo, así que hay <b>0 ejes</b> de simetría.","sw.rot":"Gírala: encaja sobre sí misma {n} veces en una vuelta completa (360°, grados). El giro más pequeño es 360 ÷ {n} {e} <b>{A}°</b>, y el <b>orden</b> es {n}.","sw.norot":"Solo una vuelta completa (360°) la deja igual, así que el orden es 1: <b>no tiene simetría rotacional</b>.","sw.letters":"Letras mayúsculas así: {l}.","sw.try1":"Pruébalo: sube el número de partes a 4. Ahora también tiene simetría de giro.","sw.tryMir":"Pruébalo: cambia \"¿cada parte es simétrica?\" a ✗. Los ejes desaparecen, pero el giro se mantiene.","sw.tryHook":"Pruébalo: cambia \"¿cada parte es simétrica?\" a ✓. Aparecen ejes, uno por cada parte.",
  "name":"Ejes de simetría y simetría rotacional",
  "fsub":"θ = giro mínimo; n = orden = cuántas veces la figura coincide consigo misma en una vuelta completa; un diseño de n partes iguales y simétricas tiene n ejes de simetría",
  "idea":"Un eje de simetría dobla la figura sobre sí misma, como un espejo. La simetría rotacional significa que un giro de menos de 360° deja la figura igual.",
  "p.n":"partes iguales n","p.m":"¿cada parte es simétrica?",
  "ex.rangoli":"🌸 Diseño de rangoli","ex.butterfly":"🦋 Mariposa","ex.letters":"🔤 Letras del alfabeto","ex.hubcap":"🛞 Tapacubos",
  "v.parts":"partes iguales","v.mir":"partes simétricas","v.yes":"sí","v.no":"no (en gancho)","v.L":"ejes de simetría","v.order":"orden de rotación","v.ang":"giro mínimo","v.let":"letras así",
  "t1y":"Cada una de las {n} partes es simétrica, así que hay {L} ejes de simetría: por las partes y entre ellas.",
  "t1n":"Las partes tienen forma de gancho, como un molinillo, así que ningún doblez sirve: 0 ejes, pero la figura sí coincide al girar.",
  "t2":"Gira un calco: coincide {n} veces en una vuelta completa, así que el orden de simetría rotacional es {n} y el giro mínimo es 360° ÷ {n} = {A}°.",
  "t2one":"Solo un giro completo de 360° la devuelve igual, así que su orden es 1: no tiene simetría rotacional.",
  "t3":"Pregunta: ¿puede una figura tener simetría rotacional sin ningún eje de simetría? (Sí: un molinillo o la letra S.)",
  "t4.rangoli":"En la vida real: quien dibuja un rangoli repite el mismo pétalo {n} veces alrededor de un punto central, y así crea la simetría.",
  "t4.butterfly":"En la vida real: la mayoría de los animales tiene un eje de simetría en el centro del cuerpo (simetría bilateral).",
  "t4.letters":"Pregunta: dobla una letra de papel por su eje para comprobarlo y luego gírala sobre un alfiler para hallar el orden.",
  "t4.hubcap":"En la vida real: una rueda con {n} radios iguales está bien equilibrada porque la masa se reparte igual en cada giro de {A}°.",
  "q1y":"En la pizarra: un diseño tiene {n} partes iguales, cada una simétrica. Halla sus ejes de simetría, el orden de rotación y el giro mínimo.",
  "q1n":"En la pizarra: un diseño tiene {n} partes iguales en forma de gancho (como un molinillo). Halla sus ejes de simetría, el orden de rotación y el giro mínimo.",
  "s1y":"Hay ejes por cada parte y entre las partes: {n} ejes","s1n":"Partes en gancho: ningún doblez sirve, 0 ejes","s1b":"Coincide {n} veces en una vuelta: orden {n}",
  "a1":"{L} ejes, orden {n}, giro mínimo {A}°",
  "q2":"¿Cuántos ejes de simetría y qué orden de simetría rotacional tiene un polígono regular de {k} lados?","s2a":"Un polígono regular de {k} lados tiene {k} ejes (por los vértices y por los puntos medios de los lados)",
  "q3":"Una figura coincide consigo misma tras un giro de {a}°. ¿Cuál es su orden de simetría rotacional?","s3a":"Orden = 360° ÷ giro mínimo",
  "q4":"¿Cuántos ejes de simetría tiene la letra mayúscula {l} y cuál es su orden de simetría rotacional?","s4a":"Prueba del doblez: ejes de simetría = {L}","s4b":"Prueba del giro: orden de rotación = {o}","a4":"{L} ejes, orden {o}",
  "c.L":"ejes de simetría: {L}","c.o":"orden de rotación: {n}","c.a":"giro mínimo: 360° ÷ {n} = {A}°","c.fits":"coincide {k} de {n} veces","c.nomir":"sin eje de simetría",
  "c.l1":"1 eje","c.l2":"2 ejes","c.o2":"0 ejes, orden 2","c.l0":"0 ejes, orden 1",
  "und.let":"letra {l}: {L} ejes, orden {o}","und.ang":"giro de {a}° → orden {n}"
 },
 hi:{
   "sw.intro.rangoli1":"एक रंगोली (फ़र्श पर बना डिज़ाइन) बीच के बिंदु के चारों ओर 1 भाग से बनी है।","sw.intro.rangoliN":"एक रंगोली (फ़र्श पर बना डिज़ाइन) बीच के बिंदु के चारों ओर {n} एक जैसे भागों से बनी है।","sw.intro.butterfly1":"तितली एक ही आकृति है: बीच में शरीर, दोनों ओर एक-एक पंख।","sw.intro.butterflyN":"तितली के इस पैटर्न में {n} एक जैसे भाग हैं।","sw.intro.letters1":"बड़े अक्षर भी सममित हो सकते हैं। इस आकृति में 1 भाग है।","sw.intro.lettersN":"बड़े अक्षर भी सममित हो सकते हैं। इस आकृति में {n} एक जैसे भाग हैं।","sw.intro.hubcap1":"पहिये के ढक्कन में बीच के चारों ओर 1 भाग (तीली) है।","sw.intro.hubcapN":"पहिये के ढक्कन में बीच के चारों ओर {n} एक जैसे भाग (तीलियाँ) हैं।","sw.oneMir":"यह दोनों ओर एक जैसा है, पत्ती की तरह।","sw.oneHook":"यह मुड़ा हुआ है, फिरकी की पंखुड़ी की तरह।","sw.eachMir":"हर भाग दोनों ओर एक जैसा है, पत्ती की तरह।","sw.eachHook":"हर भाग मुड़ा हुआ है, फिरकी की पंखुड़ी की तरह।","sw.kinds":"सममिति दो तरह की होती है: <b>सममित रेखा</b> वह मोड़ने की रेखा है जहाँ दोनों आधे दर्पण की तरह मिल जाते हैं; <b>घूर्णन सममिति</b> का मतलब है कि आकृति को पूरे चक्कर से कम घुमाने पर भी वह वैसी ही दिखती है।","sw.mir1":"सममित भागों से <b>1 सममित रेखा</b> बनती है।","sw.mirN":"सममित भागों से <b>{L} सममित रेखाएँ</b> बनती हैं।","sw.hook0":"मुड़े हुए भाग दर्पण में उलटी ओर मुड़ जाते हैं, इसलिए <b>0 सममित रेखाएँ</b> हैं।","sw.rot":"इसे घुमाइए: एक पूरे चक्कर (360°, डिग्री) में यह {n} बार खुद पर बैठता है। सबसे छोटा घुमाव 360 ÷ {n} {e} <b>{A}°</b> है, और <b>कोटि</b> {n} है।","sw.norot":"केवल पूरा चक्कर (360°) ही इसे वापस वैसा बनाता है, इसलिए कोटि 1 है: <b>कोई घूर्णन सममिति नहीं</b>।","sw.letters":"ऐसे बड़े अक्षर: {l}।","sw.try1":"करके देखिए: भागों की संख्या 4 कीजिए। अब इसमें घूर्णन सममिति भी है।","sw.tryMir":"करके देखिए: \"क्या हर भाग सममित है?\" को ✗ कीजिए। मोड़ की रेखाएँ गायब हो जाती हैं, पर घूर्णन बना रहता है।","sw.tryHook":"करके देखिए: \"क्या हर भाग सममित है?\" को ✓ कीजिए। मोड़ की रेखाएँ दिखती हैं, हर भाग के लिए एक।",
  "name":"सममित रेखाएँ और घूर्णन सममिति",
  "fsub":"θ = सबसे छोटा घूर्णन; n = कोटि = एक पूरे चक्कर में आकृति कितनी बार स्वयं पर ठीक बैठती है; n एक जैसे सममित भागों वाले डिज़ाइन में n सममित रेखाएँ होती हैं",
  "idea":"सममित रेखा आकृति को दर्पण की तरह मोड़कर स्वयं पर बिठा देती है। घूर्णन सममिति का अर्थ है कि 360° से कम घुमाने पर भी आकृति वैसी ही दिखती है।",
  "p.n":"एक जैसे भाग n","p.m":"क्या हर भाग सममित है?",
  "ex.rangoli":"🌸 रंगोली","ex.butterfly":"🦋 तितली","ex.letters":"🔤 वर्णमाला के अक्षर","ex.hubcap":"🛞 पहिये का ढक्कन",
  "v.parts":"एक जैसे भाग","v.mir":"सममित भाग","v.yes":"हाँ","v.no":"नहीं (मुड़े हुए)","v.L":"सममित रेखाएँ","v.order":"घूर्णन की कोटि","v.ang":"सबसे छोटा घूर्णन","v.let":"ऐसे अक्षर",
  "t1y":"{n} भागों में से हर भाग सममित है, इसलिए {L} सममित रेखाएँ हैं: भागों के बीच से और भागों के बीच की जगह से।",
  "t1n":"भाग फिरकी की तरह मुड़े हुए हैं, इसलिए कोई मोड़ रेखा काम नहीं करती: 0 सममित रेखाएँ, फिर भी घुमाने पर आकृति स्वयं पर बैठती है।",
  "t2":"इसका अनुरेख घुमाइए: एक पूरे चक्कर में यह {n} बार ठीक बैठता है, इसलिए घूर्णन सममिति की कोटि {n} है और सबसे छोटा घूर्णन 360° ÷ {n} = {A}° है।",
  "t2one":"केवल पूरा 360° घुमाने पर ही यह वैसा दिखता है, इसलिए कोटि 1 है: इसमें घूर्णन सममिति नहीं है।",
  "t3":"पूछिए: क्या किसी आकृति में घूर्णन सममिति हो सकती है पर कोई सममित रेखा न हो? (हाँ: फिरकी, या अक्षर S।)",
  "t4.rangoli":"वास्तविक जीवन: रंगोली बनाने वाले एक ही पंखुड़ी को बीच के बिंदु के चारों ओर {n} बार बनाते हैं, जिससे सममिति बनती है।",
  "t4.butterfly":"वास्तविक जीवन: अधिकतर जीवों के शरीर के बीच में एक सममित रेखा होती है (द्विपार्श्व सममिति)।",
  "t4.letters":"पूछिए: कागज़ के अक्षर को उसकी रेखा पर मोड़कर जाँचिए, फिर पिन पर घुमाकर कोटि जाँचिए।",
  "t4.hubcap":"वास्तविक जीवन: {n} बराबर तीलियों वाला पहिया संतुलित रहता है, क्योंकि हर {A}° घूर्णन में द्रव्यमान बराबर बँटा होता है।",
  "q1y":"बोर्ड पर: एक डिज़ाइन में {n} एक जैसे भाग हैं, हर भाग सममित है। सममित रेखाएँ, घूर्णन की कोटि और सबसे छोटा घूर्णन ज्ञात कीजिए।",
  "q1n":"बोर्ड पर: एक डिज़ाइन में {n} एक जैसे मुड़े हुए भाग हैं (फिरकी की तरह)। सममित रेखाएँ, घूर्णन की कोटि और सबसे छोटा घूर्णन ज्ञात कीजिए।",
  "s1y":"रेखाएँ हर भाग से और भागों के बीच से जाती हैं: {n} रेखाएँ","s1n":"मुड़े हुए भाग: कोई मोड़ रेखा काम नहीं करती, 0 रेखाएँ","s1b":"एक पूरे चक्कर में {n} बार ठीक बैठती है: कोटि {n}",
  "a1":"{L} रेखाएँ, कोटि {n}, सबसे छोटा घूर्णन {A}°",
  "q2":"{k} भुजाओं वाले समबहुभुज में कितनी सममित रेखाएँ होती हैं और घूर्णन सममिति की कोटि क्या है?","s2a":"{k} भुजाओं वाले समबहुभुज में {k} रेखाएँ होती हैं (शीर्षों से और भुजाओं के मध्य-बिंदुओं से)",
  "q3":"एक आकृति {a}° घुमाने पर स्वयं पर ठीक बैठती है। उसकी घूर्णन सममिति की कोटि क्या है?","s3a":"कोटि = 360° ÷ सबसे छोटा घूर्णन",
  "q4":"बड़े अक्षर {l} में कितनी सममित रेखाएँ हैं, और उसकी घूर्णन सममिति की कोटि क्या है?","s4a":"मोड़ परीक्षण: सममित रेखाएँ = {L}","s4b":"घूर्णन परीक्षण: कोटि = {o}","a4":"{L} रेखाएँ, कोटि {o}",
  "c.L":"सममित रेखाएँ: {L}","c.o":"घूर्णन की कोटि: {n}","c.a":"सबसे छोटा घूर्णन: 360° ÷ {n} = {A}°","c.fits":"{n} में से {k} बार ठीक बैठी","c.nomir":"कोई सममित रेखा नहीं",
  "c.l1":"1 रेखा","c.l2":"2 रेखाएँ","c.o2":"0 रेखा, कोटि 2","c.l0":"0 रेखा, कोटि 1",
  "und.let":"अक्षर {l}: {L} रेखाएँ, कोटि {o}","und.ang":"घूर्णन {a}° → कोटि {n}"
 },
 te:{
   "sw.intro.rangoli1":"ఒక ముగ్గు (నేలపై వేసే నమూనా) మధ్య చుక్క చుట్టూ 1 భాగంతో తయారైంది.","sw.intro.rangoliN":"ఒక ముగ్గు (నేలపై వేసే నమూనా) మధ్య చుక్క చుట్టూ {n} ఒకేలాంటి భాగాలతో తయారైంది.","sw.intro.butterfly1":"సీతాకోకచిలుక ఒకే ఆకారం: మధ్యలో శరీరం, రెండు వైపులా ఒక్కో రెక్క.","sw.intro.butterflyN":"ఈ సీతాకోకచిలుక నమూనాలో {n} ఒకేలాంటి భాగాలు ఉన్నాయి.","sw.intro.letters1":"పెద్ద అక్షరాలు కూడా సౌష్ఠవంగా ఉండవచ్చు. ఈ ఆకారంలో 1 భాగం ఉంది.","sw.intro.lettersN":"పెద్ద అక్షరాలు కూడా సౌష్ఠవంగా ఉండవచ్చు. ఈ ఆకారంలో {n} ఒకేలాంటి భాగాలు ఉన్నాయి.","sw.intro.hubcap1":"చక్రం మూతకు మధ్య చుట్టూ 1 భాగం (ఆకు) ఉంది.","sw.intro.hubcapN":"చక్రం మూతకు మధ్య చుట్టూ {n} ఒకేలాంటి భాగాలు (ఆకులు) ఉన్నాయి.","sw.oneMir":"అది రెండు వైపులా ఒకేలా ఉంటుంది, ఆకులాగా.","sw.oneHook":"అది వంకరగా ఉంటుంది, గాలిమర రెక్కలాగా.","sw.eachMir":"ప్రతి భాగం రెండు వైపులా ఒకేలా ఉంటుంది, ఆకులాగా.","sw.eachHook":"ప్రతి భాగం వంకరగా ఉంటుంది, గాలిమర రెక్కలాగా.","sw.kinds":"సౌష్ఠవం రెండు రకాలు: <b>సౌష్ఠవ రేఖ</b> అంటే రెండు సగాలు అద్దంలోలా సరిపోయే మడత రేఖ; <b>భ్రమణ సౌష్ఠవం</b> అంటే ఆకారాన్ని పూర్తి భ్రమణం కంటే తక్కువ తిప్పినా అదే విధంగా కనిపించడం.","sw.mir1":"సౌష్ఠవ భాగాలు <b>1 సౌష్ఠవ రేఖ</b> ఇస్తాయి.","sw.mirN":"సౌష్ఠవ భాగాలు <b>{L} సౌష్ఠవ రేఖలు</b> ఇస్తాయి.","sw.hook0":"వంకర భాగాలు అద్దంలో తప్పు వైపుకు తిరుగుతాయి, కాబట్టి <b>0 సౌష్ఠవ రేఖలు</b>.","sw.rot":"దాన్ని తిప్పండి: ఒక పూర్తి భ్రమణంలో (360°, డిగ్రీలు) అది {n} సార్లు తనపై తాను సరిపోతుంది. అతి చిన్న భ్రమణం 360 ÷ {n} {e} <b>{A}°</b>, <b>క్రమం</b> {n}.","sw.norot":"పూర్తి భ్రమణం (360°) మాత్రమే దాన్ని మళ్ళీ అలాగే తెస్తుంది, కాబట్టి క్రమం 1: <b>భ్రమణ సౌష్ఠవం లేదు</b>.","sw.letters":"ఇలాంటి పెద్ద అక్షరాలు: {l}.","sw.try1":"ప్రయత్నించండి: భాగాల సంఖ్యను 4 కి పెంచండి. ఇప్పుడు దానికి భ్రమణ సౌష్ఠవం కూడా ఉంటుంది.","sw.tryMir":"ప్రయత్నించండి: \"ప్రతి భాగం సౌష్ఠవమా?\" ను ✗ కి మార్చండి. మడత రేఖలు మాయమవుతాయి, కానీ భ్రమణం అలాగే ఉంటుంది.","sw.tryHook":"ప్రయత్నించండి: \"ప్రతి భాగం సౌష్ఠవమా?\" ను ✓ కి మార్చండి. ప్రతి భాగానికి ఒకటి చొప్పున మడత రేఖలు కనిపిస్తాయి.",
  "name":"సౌష్ఠవ రేఖలు, భ్రమణ సౌష్ఠవం",
  "fsub":"θ = అతి చిన్న భ్రమణం; n = క్రమం = ఒక పూర్తి భ్రమణంలో పటం తనపై తాను ఎన్నిసార్లు సరిపోతుందో; n ఒకేలాంటి సౌష్ఠవ భాగాలు ఉన్న డిజైన్‌కు n సౌష్ఠవ రేఖలు",
  "idea":"సౌష్ఠవ రేఖ పటాన్ని అద్దంలా మడిచి తనపై తాను సరిపోయేలా చేస్తుంది. భ్రమణ సౌష్ఠవం అంటే 360° కంటే తక్కువ తిప్పినా పటం అలాగే కనిపించడం.",
  "p.n":"ఒకేలాంటి భాగాలు n","p.m":"ప్రతి భాగం సౌష్ఠవమా?",
  "ex.rangoli":"🌸 ముగ్గు","ex.butterfly":"🦋 సీతాకోకచిలుక","ex.letters":"🔤 అక్షరమాల అక్షరాలు","ex.hubcap":"🛞 చక్రం మూత",
  "v.parts":"ఒకేలాంటి భాగాలు","v.mir":"సౌష్ఠవ భాగాలు","v.yes":"అవును","v.no":"కాదు (వంకర)","v.L":"సౌష్ఠవ రేఖలు","v.order":"భ్రమణ క్రమం","v.ang":"అతి చిన్న భ్రమణం","v.let":"ఇలాంటి అక్షరాలు",
  "t1y":"{n} భాగాలలో ప్రతిదీ సౌష్ఠవంగా ఉంది, కాబట్టి {L} సౌష్ఠవ రేఖలు: భాగాల గుండా, భాగాల మధ్య నుండి.",
  "t1n":"భాగాలు గాలిమర రెక్కల్లా వంకరగా ఉన్నాయి, కాబట్టి ఏ మడత రేఖా పనిచేయదు: 0 సౌష్ఠవ రేఖలు, అయినా తిప్పితే పటం తనపై సరిపోతుంది.",
  "t2":"దాని నకలును తిప్పండి: ఒక పూర్తి భ్రమణంలో {n} సార్లు సరిపోతుంది, కాబట్టి భ్రమణ సౌష్ఠవ క్రమం {n}, అతి చిన్న భ్రమణం 360° ÷ {n} = {A}°.",
  "t2one":"పూర్తి 360° తిప్పితేనే అలాగే కనిపిస్తుంది, కాబట్టి క్రమం 1: దీనికి భ్రమణ సౌష్ఠవం లేదు.",
  "t3":"అడగండి: ఒక పటానికి సౌష్ఠవ రేఖ లేకుండా భ్రమణ సౌష్ఠవం ఉండగలదా? (ఉంటుంది: గాలిమర, లేదా S అక్షరం.)",
  "t4.rangoli":"నిజ జీవితంలో: ముగ్గు వేసేవారు ఒకే రేకను మధ్య చుక్క చుట్టూ {n} సార్లు గీస్తారు, అందుకే సౌష్ఠవం వస్తుంది.",
  "t4.butterfly":"నిజ జీవితంలో: చాలా జీవుల శరీరం మధ్యలో ఒక సౌష్ఠవ రేఖ ఉంటుంది (ద్విపార్శ్వ సౌష్ఠవం).",
  "t4.letters":"అడగండి: కాగితపు అక్షరాన్ని దాని రేఖపై మడిచి పరీక్షించండి, తర్వాత గుండుసూదిపై తిప్పి క్రమం కనుగొనండి.",
  "t4.hubcap":"నిజ జీవితంలో: {n} సమాన ఆకులున్న చక్రం బాగా సమతుల్యంగా ఉంటుంది, ఎందుకంటే ప్రతి {A}° భ్రమణంలో ద్రవ్యరాశి సమానంగా పంచబడి ఉంటుంది.",
  "q1y":"బోర్డుపై: ఒక డిజైన్‌లో {n} ఒకేలాంటి భాగాలు ఉన్నాయి, ప్రతిదీ సౌష్ఠవం. సౌష్ఠవ రేఖలు, భ్రమణ క్రమం, అతి చిన్న భ్రమణం కనుగొనండి.",
  "q1n":"బోర్డుపై: ఒక డిజైన్‌లో {n} ఒకేలాంటి వంకర భాగాలు ఉన్నాయి (గాలిమరలా). సౌష్ఠవ రేఖలు, భ్రమణ క్రమం, అతి చిన్న భ్రమణం కనుగొనండి.",
  "s1y":"రేఖలు ప్రతి భాగం గుండా, భాగాల మధ్య నుండి వెళ్తాయి: {n} రేఖలు","s1n":"వంకర భాగాలు: ఏ మడత రేఖా పనిచేయదు, 0 రేఖలు","s1b":"ఒక పూర్తి భ్రమణంలో {n} సార్లు సరిపోతుంది: క్రమం {n}",
  "a1":"{L} రేఖలు, క్రమం {n}, అతి చిన్న భ్రమణం {A}°",
  "q2":"{k} భుజాల క్రమ బహుభుజికి ఎన్ని సౌష్ఠవ రేఖలు, భ్రమణ సౌష్ఠవ క్రమం ఎంత?","s2a":"{k} భుజాల క్రమ బహుభుజికి {k} రేఖలు (శీర్షాల గుండా, భుజాల మధ్య బిందువుల గుండా)",
  "q3":"ఒక పటం {a}° తిప్పితే తనపై సరిపోతుంది. దాని భ్రమణ సౌష్ఠవ క్రమం ఎంత?","s3a":"క్రమం = 360° ÷ అతి చిన్న భ్రమణం",
  "q4":"పెద్ద అక్షరం {l} కు ఎన్ని సౌష్ఠవ రేఖలు, దాని భ్రమణ సౌష్ఠవ క్రమం ఎంత?","s4a":"మడత పరీక్ష: సౌష్ఠవ రేఖలు = {L}","s4b":"భ్రమణ పరీక్ష: క్రమం = {o}","a4":"{L} రేఖలు, క్రమం {o}",
  "c.L":"సౌష్ఠవ రేఖలు: {L}","c.o":"భ్రమణ క్రమం: {n}","c.a":"అతి చిన్న భ్రమణం: 360° ÷ {n} = {A}°","c.fits":"{n} లో {k} సార్లు సరిపోయింది","c.nomir":"సౌష్ఠవ రేఖ లేదు",
  "c.l1":"1 రేఖ","c.l2":"2 రేఖలు","c.o2":"0 రేఖలు, క్రమం 2","c.l0":"0 రేఖలు, క్రమం 1",
  "und.let":"అక్షరం {l}: {L} రేఖలు, క్రమం {o}","und.ang":"భ్రమణం {a}° → క్రమం {n}"
 },
 ta:{
   "sw.intro.rangoli1":"ஒரு கோலம் (தரையில் போடும் வடிவம்) நடுப் புள்ளியைச் சுற்றி 1 பாகத்தால் ஆனது.","sw.intro.rangoliN":"ஒரு கோலம் (தரையில் போடும் வடிவம்) நடுப் புள்ளியைச் சுற்றி {n} ஒரே மாதிரி பாகங்களால் ஆனது.","sw.intro.butterfly1":"வண்ணத்துப்பூச்சி ஒரே வடிவம்: நடுவில் உடல், இரு பக்கமும் ஒவ்வொரு இறக்கை.","sw.intro.butterflyN":"இந்த வண்ணத்துப்பூச்சி வடிவமைப்பில் {n} ஒரே மாதிரி பாகங்கள் உள்ளன.","sw.intro.letters1":"பெரிய எழுத்துகளும் சமச்சீராக இருக்கலாம். இந்த வடிவத்தில் 1 பாகம் உள்ளது.","sw.intro.lettersN":"பெரிய எழுத்துகளும் சமச்சீராக இருக்கலாம். இந்த வடிவத்தில் {n} ஒரே மாதிரி பாகங்கள் உள்ளன.","sw.intro.hubcap1":"சக்கர மூடியில் நடுவைச் சுற்றி 1 பாகம் (ஆரம்) உள்ளது.","sw.intro.hubcapN":"சக்கர மூடியில் நடுவைச் சுற்றி {n} ஒரே மாதிரி பாகங்கள் (ஆரங்கள்) உள்ளன.","sw.oneMir":"அது இரு பக்கமும் ஒரே மாதிரி, இலை போல.","sw.oneHook":"அது வளைந்த கொக்கி வடிவம், காற்றாடி இறகு போல.","sw.eachMir":"ஒவ்வொரு பாகமும் இரு பக்கமும் ஒரே மாதிரி, இலை போல.","sw.eachHook":"ஒவ்வொரு பாகமும் வளைந்த கொக்கி வடிவம், காற்றாடி இறகு போல.","sw.kinds":"சமச்சீர் இரண்டு வகை: <b>சமச்சீர் கோடு</b> என்பது இரு பாதிகளும் கண்ணாடி போலப் பொருந்தும் மடிப்புக் கோடு; <b>சுழற்சி சமச்சீர்</b> என்றால் வடிவத்தை முழுச் சுற்றை விடக் குறைவாகச் சுழற்றினாலும் அது அப்படியே தெரியும்.","sw.mir1":"சமச்சீர் பாகங்கள் <b>1 சமச்சீர் கோடு</b> தருகின்றன.","sw.mirN":"சமச்சீர் பாகங்கள் <b>{L} சமச்சீர் கோடுகள்</b> தருகின்றன.","sw.hook0":"கொக்கி வடிவப் பாகங்கள் கண்ணாடியில் தவறான பக்கம் திரும்புகின்றன, எனவே <b>0 சமச்சீர் கோடுகள்</b>.","sw.rot":"அதைச் சுழற்றுங்கள்: ஒரு முழுச் சுற்றில் (360°, பாகைகள்) அது {n} முறை தன்மேல் பொருந்துகிறது. மிகச் சிறிய சுழற்சி 360 ÷ {n} {e} <b>{A}°</b>, <b>வரிசை</b> {n}.","sw.norot":"முழுச் சுற்று (360°) மட்டுமே அதை மீண்டும் அப்படியே கொண்டுவருகிறது, எனவே வரிசை 1: <b>சுழற்சி சமச்சீர் இல்லை</b>.","sw.letters":"இதுபோன்ற பெரிய எழுத்துகள்: {l}.","sw.try1":"முயன்று பாருங்கள்: பாகங்களின் எண்ணிக்கையை 4 ஆக உயர்த்துங்கள். இப்போது அதற்குச் சுழற்சி சமச்சீரும் உண்டு.","sw.tryMir":"முயன்று பாருங்கள்: \"ஒவ்வொரு பாகமும் சமச்சீரா?\" என்பதை ✗ ஆக மாற்றுங்கள். மடிப்புக் கோடுகள் மறைகின்றன, ஆனால் சுழற்சி அப்படியே இருக்கிறது.","sw.tryHook":"முயன்று பாருங்கள்: \"ஒவ்வொரு பாகமும் சமச்சீரா?\" என்பதை ✓ ஆக மாற்றுங்கள். ஒவ்வொரு பாகத்துக்கும் ஒன்றாக மடிப்புக் கோடுகள் தோன்றுகின்றன.",
  "name":"சமச்சீர் கோடுகளும் சுழற்சி சமச்சீரும்",
  "fsub":"θ = மிகச் சிறிய சுழற்சி; n = வரிசை = ஒரு முழுச் சுற்றில் வடிவம் தன்மீது எத்தனை முறை பொருந்துகிறது; n ஒரே மாதிரி சமச்சீர் பாகங்கள் உள்ள வடிவமைப்புக்கு n சமச்சீர் கோடுகள்",
  "idea":"சமச்சீர் கோடு வடிவத்தைக் கண்ணாடி போல மடித்துத் தன்மீதே பொருத்துகிறது. சுழற்சி சமச்சீர் என்றால் 360°-க்குக் குறைவாகச் சுழற்றினாலும் வடிவம் அப்படியே தெரியும்.",
  "p.n":"ஒரே மாதிரி பாகங்கள் n","p.m":"ஒவ்வொரு பாகமும் சமச்சீரா?",
  "ex.rangoli":"🌸 கோலம்","ex.butterfly":"🦋 வண்ணத்துப்பூச்சி","ex.letters":"🔤 எழுத்துகள்","ex.hubcap":"🛞 சக்கர மூடி",
  "v.parts":"ஒரே மாதிரி பாகங்கள்","v.mir":"சமச்சீர் பாகங்கள்","v.yes":"ஆம்","v.no":"இல்லை (வளைந்தவை)","v.L":"சமச்சீர் கோடுகள்","v.order":"சுழற்சி வரிசை","v.ang":"மிகச் சிறிய சுழற்சி","v.let":"இதுபோன்ற எழுத்துகள்",
  "t1y":"{n} பாகங்களில் ஒவ்வொன்றும் சமச்சீரானது, எனவே {L} சமச்சீர் கோடுகள்: பாகங்கள் வழியாகவும் அவற்றின் இடையிலும்.",
  "t1n":"பாகங்கள் காற்றாடி போல வளைந்துள்ளன, எனவே எந்த மடிப்புக் கோடும் வேலை செய்யாது: 0 சமச்சீர் கோடுகள், ஆனாலும் சுழற்றினால் வடிவம் தன்மீது பொருந்தும்.",
  "t2":"அதன் நகலைச் சுழற்றுக: ஒரு முழுச் சுற்றில் {n} முறை பொருந்துகிறது, எனவே சுழற்சி சமச்சீர் வரிசை {n}, மிகச் சிறிய சுழற்சி 360° ÷ {n} = {A}°.",
  "t2one":"முழு 360° சுழற்றினால் மட்டுமே அப்படியே தெரியும், எனவே வரிசை 1: இதற்குச் சுழற்சி சமச்சீர் இல்லை.",
  "t3":"கேளுங்கள்: சமச்சீர் கோடு இல்லாமல் ஒரு வடிவத்திற்குச் சுழற்சி சமச்சீர் இருக்க முடியுமா? (முடியும்: காற்றாடி, அல்லது S எழுத்து.)",
  "t4.rangoli":"நிஜ வாழ்வில்: கோலம் போடுபவர்கள் ஒரே இதழை நடுப் புள்ளியைச் சுற்றி {n} முறை வரைகிறார்கள்; அதனால் சமச்சீர் உருவாகிறது.",
  "t4.butterfly":"நிஜ வாழ்வில்: பெரும்பாலான உயிரினங்களின் உடல் நடுவில் ஒரு சமச்சீர் கோடு உண்டு (இருபக்கச் சமச்சீர்).",
  "t4.letters":"கேளுங்கள்: காகித எழுத்தை அதன் கோட்டில் மடித்துச் சோதிக்கவும், பிறகு குண்டூசியில் சுழற்றி வரிசையைக் காணவும்.",
  "t4.hubcap":"நிஜ வாழ்வில்: {n} சம ஆரக்கால்கள் உள்ள சக்கரம் நன்கு சமநிலையில் இருக்கும்; ஒவ்வொரு {A}° சுழற்சியிலும் நிறை சமமாகப் பரவியுள்ளது.",
  "q1y":"பலகையில்: ஒரு வடிவமைப்பில் {n} ஒரே மாதிரி பாகங்கள், ஒவ்வொன்றும் சமச்சீரானது. சமச்சீர் கோடுகள், சுழற்சி வரிசை, மிகச் சிறிய சுழற்சி காண்க.",
  "q1n":"பலகையில்: ஒரு வடிவமைப்பில் {n} ஒரே மாதிரி வளைந்த பாகங்கள் (காற்றாடி போல). சமச்சீர் கோடுகள், சுழற்சி வரிசை, மிகச் சிறிய சுழற்சி காண்க.",
  "s1y":"கோடுகள் ஒவ்வொரு பாகம் வழியாகவும் பாகங்களின் இடையிலும் செல்கின்றன: {n} கோடுகள்","s1n":"வளைந்த பாகங்கள்: எந்த மடிப்புக் கோடும் வேலை செய்யாது, 0 கோடுகள்","s1b":"ஒரு முழுச் சுற்றில் {n} முறை பொருந்துகிறது: வரிசை {n}",
  "a1":"{L} கோடுகள், வரிசை {n}, மிகச் சிறிய சுழற்சி {A}°",
  "q2":"{k} பக்கங்கள் உள்ள ஒழுங்கு பலகோணத்திற்கு எத்தனை சமச்சீர் கோடுகள், சுழற்சி சமச்சீர் வரிசை என்ன?","s2a":"{k} பக்க ஒழுங்கு பலகோணத்திற்கு {k} கோடுகள் (முனைகள் வழியாகவும் பக்கங்களின் நடுப்புள்ளிகள் வழியாகவும்)",
  "q3":"ஒரு வடிவம் {a}° சுழற்றியதும் தன்மீது பொருந்துகிறது. அதன் சுழற்சி சமச்சீர் வரிசை என்ன?","s3a":"வரிசை = 360° ÷ மிகச் சிறிய சுழற்சி",
  "q4":"பெரிய எழுத்து {l}-க்கு எத்தனை சமச்சீர் கோடுகள், அதன் சுழற்சி சமச்சீர் வரிசை என்ன?","s4a":"மடிப்புச் சோதனை: சமச்சீர் கோடுகள் = {L}","s4b":"சுழற்சிச் சோதனை: வரிசை = {o}","a4":"{L} கோடுகள், வரிசை {o}",
  "c.L":"சமச்சீர் கோடுகள்: {L}","c.o":"சுழற்சி வரிசை: {n}","c.a":"மிகச் சிறிய சுழற்சி: 360° ÷ {n} = {A}°","c.fits":"{n}-இல் {k} முறை பொருந்தியது","c.nomir":"சமச்சீர் கோடு இல்லை",
  "c.l1":"1 கோடு","c.l2":"2 கோடுகள்","c.o2":"0 கோடு, வரிசை 2","c.l0":"0 கோடு, வரிசை 1",
  "und.let":"எழுத்து {l}: {L} கோடுகள், வரிசை {o}","und.ang":"சுழற்சி {a}° → வரிசை {n}"
 },
 kn:{
   "sw.intro.rangoli1":"ಒಂದು ರಂಗೋಲಿ (ನೆಲದ ಮೇಲಿನ ವಿನ್ಯಾಸ) ಮಧ್ಯದ ಚುಕ್ಕೆಯ ಸುತ್ತ 1 ಭಾಗದಿಂದ ಮಾಡಲ್ಪಟ್ಟಿದೆ.","sw.intro.rangoliN":"ಒಂದು ರಂಗೋಲಿ (ನೆಲದ ಮೇಲಿನ ವಿನ್ಯಾಸ) ಮಧ್ಯದ ಚುಕ್ಕೆಯ ಸುತ್ತ {n} ಒಂದೇ ರೀತಿಯ ಭಾಗಗಳಿಂದ ಮಾಡಲ್ಪಟ್ಟಿದೆ.","sw.intro.butterfly1":"ಚಿಟ್ಟೆ ಒಂದೇ ಆಕೃತಿ: ಮಧ್ಯದಲ್ಲಿ ದೇಹ, ಎರಡೂ ಬದಿಗೆ ಒಂದೊಂದು ರೆಕ್ಕೆ.","sw.intro.butterflyN":"ಈ ಚಿಟ್ಟೆ ವಿನ್ಯಾಸದಲ್ಲಿ {n} ಒಂದೇ ರೀತಿಯ ಭಾಗಗಳಿವೆ.","sw.intro.letters1":"ದೊಡ್ಡ ಅಕ್ಷರಗಳೂ ಸಮಮಿತವಾಗಿರಬಹುದು. ಈ ಆಕೃತಿಯಲ್ಲಿ 1 ಭಾಗವಿದೆ.","sw.intro.lettersN":"ದೊಡ್ಡ ಅಕ್ಷರಗಳೂ ಸಮಮಿತವಾಗಿರಬಹುದು. ಈ ಆಕೃತಿಯಲ್ಲಿ {n} ಒಂದೇ ರೀತಿಯ ಭಾಗಗಳಿವೆ.","sw.intro.hubcap1":"ಚಕ್ರದ ಮುಚ್ಚಳದಲ್ಲಿ ಮಧ್ಯದ ಸುತ್ತ 1 ಭಾಗ (ಕಡ್ಡಿ) ಇದೆ.","sw.intro.hubcapN":"ಚಕ್ರದ ಮುಚ್ಚಳದಲ್ಲಿ ಮಧ್ಯದ ಸುತ್ತ {n} ಒಂದೇ ರೀತಿಯ ಭಾಗಗಳು (ಕಡ್ಡಿಗಳು) ಇವೆ.","sw.oneMir":"ಅದು ಎರಡೂ ಬದಿಗಳಲ್ಲಿ ಒಂದೇ ರೀತಿ ಇದೆ, ಎಲೆಯಂತೆ.","sw.oneHook":"ಅದು ಕೊಕ್ಕೆಯಂತೆ ಬಾಗಿದೆ, ಗಾಳಿಚಕ್ರದ ರೆಕ್ಕೆಯಂತೆ.","sw.eachMir":"ಪ್ರತಿ ಭಾಗವೂ ಎರಡೂ ಬದಿಗಳಲ್ಲಿ ಒಂದೇ ರೀತಿ ಇದೆ, ಎಲೆಯಂತೆ.","sw.eachHook":"ಪ್ರತಿ ಭಾಗವೂ ಕೊಕ್ಕೆಯಂತೆ ಬಾಗಿದೆ, ಗಾಳಿಚಕ್ರದ ರೆಕ್ಕೆಯಂತೆ.","sw.kinds":"ಸಮಮಿತಿ ಎರಡು ಬಗೆ: <b>ಸಮಮಿತಿ ರೇಖೆ</b> ಎಂದರೆ ಎರಡೂ ಅರ್ಧಗಳು ಕನ್ನಡಿಯಂತೆ ಹೊಂದುವ ಮಡಿಕೆಯ ರೇಖೆ; <b>ಭ್ರಮಣ ಸಮಮಿತಿ</b> ಎಂದರೆ ಆಕೃತಿಯನ್ನು ಪೂರ್ಣ ಸುತ್ತಿಗಿಂತ ಕಡಿಮೆ ತಿರುಗಿಸಿದರೂ ಅದು ಹಾಗೆಯೇ ಕಾಣುವುದು.","sw.mir1":"ಸಮಮಿತ ಭಾಗಗಳು <b>1 ಸಮಮಿತಿ ರೇಖೆ</b> ಕೊಡುತ್ತವೆ.","sw.mirN":"ಸಮಮಿತ ಭಾಗಗಳು <b>{L} ಸಮಮಿತಿ ರೇಖೆಗಳನ್ನು</b> ಕೊಡುತ್ತವೆ.","sw.hook0":"ಕೊಕ್ಕೆಯಂತಹ ಭಾಗಗಳು ಕನ್ನಡಿಯಲ್ಲಿ ತಪ್ಪು ಕಡೆಗೆ ತಿರುಗುತ್ತವೆ, ಆದ್ದರಿಂದ <b>0 ಸಮಮಿತಿ ರೇಖೆಗಳು</b>.","sw.rot":"ಅದನ್ನು ತಿರುಗಿಸಿ: ಒಂದು ಪೂರ್ಣ ಸುತ್ತಿನಲ್ಲಿ (360°, ಡಿಗ್ರಿ) ಅದು {n} ಬಾರಿ ತನ್ನ ಮೇಲೆ ತಾನೇ ಹೊಂದುತ್ತದೆ. ಅತಿ ಚಿಕ್ಕ ತಿರುವು 360 ÷ {n} {e} <b>{A}°</b>, <b>ಕ್ರಮ</b> {n}.","sw.norot":"ಪೂರ್ಣ ಸುತ್ತು (360°) ಮಾತ್ರ ಅದನ್ನು ಮತ್ತೆ ಹಾಗೆಯೇ ತರುತ್ತದೆ, ಆದ್ದರಿಂದ ಕ್ರಮ 1: <b>ಭ್ರಮಣ ಸಮಮಿತಿ ಇಲ್ಲ</b>.","sw.letters":"ಇಂತಹ ದೊಡ್ಡ ಅಕ್ಷರಗಳು: {l}.","sw.try1":"ಪ್ರಯತ್ನಿಸಿ: ಭಾಗಗಳ ಸಂಖ್ಯೆಯನ್ನು 4 ಕ್ಕೆ ಏರಿಸಿ. ಈಗ ಅದಕ್ಕೆ ಭ್ರಮಣ ಸಮಮಿತಿಯೂ ಇದೆ.","sw.tryMir":"ಪ್ರಯತ್ನಿಸಿ: \"ಪ್ರತಿ ಭಾಗ ಸಮಮಿತವೇ?\" ಅನ್ನು ✗ ಗೆ ಬದಲಿಸಿ. ಮಡಿಕೆಯ ರೇಖೆಗಳು ಮಾಯವಾಗುತ್ತವೆ, ಆದರೆ ತಿರುವು ಉಳಿಯುತ್ತದೆ.","sw.tryHook":"ಪ್ರಯತ್ನಿಸಿ: \"ಪ್ರತಿ ಭಾಗ ಸಮಮಿತವೇ?\" ಅನ್ನು ✓ ಗೆ ಬದಲಿಸಿ. ಪ್ರತಿ ಭಾಗಕ್ಕೆ ಒಂದರಂತೆ ಮಡಿಕೆಯ ರೇಖೆಗಳು ಕಾಣಿಸುತ್ತವೆ.",
  "name":"ಸಮಮಿತಿ ರೇಖೆಗಳು ಮತ್ತು ಭ್ರಮಣ ಸಮಮಿತಿ",
  "fsub":"θ = ಅತಿ ಚಿಕ್ಕ ತಿರುವು; n = ಕ್ರಮ = ಒಂದು ಪೂರ್ಣ ಸುತ್ತಿನಲ್ಲಿ ಆಕೃತಿ ತನ್ನ ಮೇಲೆ ಎಷ್ಟು ಬಾರಿ ಹೊಂದುತ್ತದೆ; n ಒಂದೇ ರೀತಿಯ ಸಮಮಿತ ಭಾಗಗಳ ವಿನ್ಯಾಸಕ್ಕೆ n ಸಮಮಿತಿ ರೇಖೆಗಳು",
  "idea":"ಸಮಮಿತಿ ರೇಖೆ ಆಕೃತಿಯನ್ನು ಕನ್ನಡಿಯಂತೆ ಮಡಚಿ ತನ್ನ ಮೇಲೆಯೇ ಹೊಂದಿಸುತ್ತದೆ. ಭ್ರಮಣ ಸಮಮಿತಿ ಎಂದರೆ 360° ಗಿಂತ ಕಡಿಮೆ ತಿರುಗಿಸಿದರೂ ಆಕೃತಿ ಹಾಗೆಯೇ ಕಾಣುವುದು.",
  "p.n":"ಒಂದೇ ರೀತಿಯ ಭಾಗಗಳು n","p.m":"ಪ್ರತಿ ಭಾಗ ಸಮಮಿತವೇ?",
  "ex.rangoli":"🌸 ರಂಗೋಲಿ","ex.butterfly":"🦋 ಚಿಟ್ಟೆ","ex.letters":"🔤 ವರ್ಣಮಾಲೆಯ ಅಕ್ಷರಗಳು","ex.hubcap":"🛞 ಚಕ್ರದ ಮುಚ್ಚಳ",
  "v.parts":"ಒಂದೇ ರೀತಿಯ ಭಾಗಗಳು","v.mir":"ಸಮಮಿತ ಭಾಗಗಳು","v.yes":"ಹೌದು","v.no":"ಇಲ್ಲ (ಬಾಗಿದವು)","v.L":"ಸಮಮಿತಿ ರೇಖೆಗಳು","v.order":"ಭ್ರಮಣದ ಕ್ರಮ","v.ang":"ಅತಿ ಚಿಕ್ಕ ತಿರುವು","v.let":"ಇಂತಹ ಅಕ್ಷರಗಳು",
  "t1y":"{n} ಭಾಗಗಳಲ್ಲಿ ಪ್ರತಿಯೊಂದೂ ಸಮಮಿತವಾಗಿದೆ, ಆದ್ದರಿಂದ {L} ಸಮಮಿತಿ ರೇಖೆಗಳು: ಭಾಗಗಳ ಮೂಲಕ ಮತ್ತು ಅವುಗಳ ನಡುವೆ.",
  "t1n":"ಭಾಗಗಳು ಗಿರಗಿಟ್ಲೆಯಂತೆ ಬಾಗಿವೆ, ಆದ್ದರಿಂದ ಯಾವ ಮಡಿಕೆ ರೇಖೆಯೂ ಕೆಲಸ ಮಾಡದು: 0 ಸಮಮಿತಿ ರೇಖೆಗಳು, ಆದರೂ ತಿರುಗಿಸಿದರೆ ಆಕೃತಿ ತನ್ನ ಮೇಲೆ ಹೊಂದುತ್ತದೆ.",
  "t2":"ಅದರ ನಕಲನ್ನು ತಿರುಗಿಸಿ: ಒಂದು ಪೂರ್ಣ ಸುತ್ತಿನಲ್ಲಿ {n} ಬಾರಿ ಹೊಂದುತ್ತದೆ, ಆದ್ದರಿಂದ ಭ್ರಮಣ ಸಮಮಿತಿಯ ಕ್ರಮ {n}, ಅತಿ ಚಿಕ್ಕ ತಿರುವು 360° ÷ {n} = {A}°.",
  "t2one":"ಪೂರ್ಣ 360° ತಿರುಗಿಸಿದಾಗ ಮಾತ್ರ ಹಾಗೆಯೇ ಕಾಣುತ್ತದೆ, ಆದ್ದರಿಂದ ಕ್ರಮ 1: ಇದಕ್ಕೆ ಭ್ರಮಣ ಸಮಮಿತಿ ಇಲ್ಲ.",
  "t3":"ಕೇಳಿ: ಸಮಮಿತಿ ರೇಖೆ ಇಲ್ಲದೆ ಒಂದು ಆಕೃತಿಗೆ ಭ್ರಮಣ ಸಮಮಿತಿ ಇರಬಹುದೇ? (ಹೌದು: ಗಿರಗಿಟ್ಲೆ, ಅಥವಾ S ಅಕ್ಷರ.)",
  "t4.rangoli":"ನಿಜ ಜೀವನದಲ್ಲಿ: ರಂಗೋಲಿ ಹಾಕುವವರು ಒಂದೇ ದಳವನ್ನು ಮಧ್ಯದ ಚುಕ್ಕೆಯ ಸುತ್ತ {n} ಬಾರಿ ಬಿಡಿಸುತ್ತಾರೆ; ಹೀಗೆ ಸಮಮಿತಿ ಬರುತ್ತದೆ.",
  "t4.butterfly":"ನಿಜ ಜೀವನದಲ್ಲಿ: ಹೆಚ್ಚಿನ ಪ್ರಾಣಿಗಳ ದೇಹದ ಮಧ್ಯದಲ್ಲಿ ಒಂದು ಸಮಮಿತಿ ರೇಖೆ ಇರುತ್ತದೆ (ದ್ವಿಪಾರ್ಶ್ವ ಸಮಮಿತಿ).",
  "t4.letters":"ಕೇಳಿ: ಕಾಗದದ ಅಕ್ಷರವನ್ನು ಅದರ ರೇಖೆಯಲ್ಲಿ ಮಡಚಿ ಪರೀಕ್ಷಿಸಿ, ನಂತರ ಗುಂಡುಸೂಜಿಯ ಮೇಲೆ ತಿರುಗಿಸಿ ಕ್ರಮ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "t4.hubcap":"ನಿಜ ಜೀವನದಲ್ಲಿ: {n} ಸಮ ಕಡ್ಡಿಗಳ ಚಕ್ರ ಚೆನ್ನಾಗಿ ಸಮತೋಲನದಲ್ಲಿರುತ್ತದೆ, ಏಕೆಂದರೆ ಪ್ರತಿ {A}° ತಿರುವಿನಲ್ಲೂ ರಾಶಿ ಸಮವಾಗಿ ಹಂಚಿರುತ್ತದೆ.",
  "q1y":"ಫಲಕದಲ್ಲಿ: ಒಂದು ವಿನ್ಯಾಸದಲ್ಲಿ {n} ಒಂದೇ ರೀತಿಯ ಭಾಗಗಳಿವೆ, ಪ್ರತಿಯೊಂದೂ ಸಮಮಿತ. ಸಮಮಿತಿ ರೇಖೆಗಳು, ಭ್ರಮಣದ ಕ್ರಮ ಮತ್ತು ಅತಿ ಚಿಕ್ಕ ತಿರುವು ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1n":"ಫಲಕದಲ್ಲಿ: ಒಂದು ವಿನ್ಯಾಸದಲ್ಲಿ {n} ಒಂದೇ ರೀತಿಯ ಬಾಗಿದ ಭಾಗಗಳಿವೆ (ಗಿರಗಿಟ್ಲೆಯಂತೆ). ಸಮಮಿತಿ ರೇಖೆಗಳು, ಭ್ರಮಣದ ಕ್ರಮ ಮತ್ತು ಅತಿ ಚಿಕ್ಕ ತಿರುವು ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s1y":"ರೇಖೆಗಳು ಪ್ರತಿ ಭಾಗದ ಮೂಲಕ ಮತ್ತು ಭಾಗಗಳ ನಡುವೆ ಹೋಗುತ್ತವೆ: {n} ರೇಖೆಗಳು","s1n":"ಬಾಗಿದ ಭಾಗಗಳು: ಯಾವ ಮಡಿಕೆ ರೇಖೆಯೂ ಕೆಲಸ ಮಾಡದು, 0 ರೇಖೆಗಳು","s1b":"ಒಂದು ಪೂರ್ಣ ಸುತ್ತಿನಲ್ಲಿ {n} ಬಾರಿ ಹೊಂದುತ್ತದೆ: ಕ್ರಮ {n}",
  "a1":"{L} ರೇಖೆಗಳು, ಕ್ರಮ {n}, ಅತಿ ಚಿಕ್ಕ ತಿರುವು {A}°",
  "q2":"{k} ಬಾಹುಗಳ ಸಮಬಹುಭುಜಾಕೃತಿಗೆ ಎಷ್ಟು ಸಮಮಿತಿ ರೇಖೆಗಳಿವೆ ಮತ್ತು ಭ್ರಮಣ ಸಮಮಿತಿಯ ಕ್ರಮ ಎಷ್ಟು?","s2a":"{k} ಬಾಹುಗಳ ಸಮಬಹುಭುಜಾಕೃತಿಗೆ {k} ರೇಖೆಗಳು (ಶೃಂಗಗಳ ಮೂಲಕ ಮತ್ತು ಬಾಹುಗಳ ಮಧ್ಯಬಿಂದುಗಳ ಮೂಲಕ)",
  "q3":"ಒಂದು ಆಕೃತಿ {a}° ತಿರುಗಿಸಿದಾಗ ತನ್ನ ಮೇಲೆ ಹೊಂದುತ್ತದೆ. ಅದರ ಭ್ರಮಣ ಸಮಮಿತಿಯ ಕ್ರಮ ಎಷ್ಟು?","s3a":"ಕ್ರಮ = 360° ÷ ಅತಿ ಚಿಕ್ಕ ತಿರುವು",
  "q4":"ದೊಡ್ಡ ಅಕ್ಷರ {l} ಗೆ ಎಷ್ಟು ಸಮಮಿತಿ ರೇಖೆಗಳಿವೆ, ಮತ್ತು ಅದರ ಭ್ರಮಣ ಸಮಮಿತಿಯ ಕ್ರಮ ಎಷ್ಟು?","s4a":"ಮಡಿಕೆ ಪರೀಕ್ಷೆ: ಸಮಮಿತಿ ರೇಖೆಗಳು = {L}","s4b":"ತಿರುವು ಪರೀಕ್ಷೆ: ಕ್ರಮ = {o}","a4":"{L} ರೇಖೆಗಳು, ಕ್ರಮ {o}",
  "c.L":"ಸಮಮಿತಿ ರೇಖೆಗಳು: {L}","c.o":"ಭ್ರಮಣದ ಕ್ರಮ: {n}","c.a":"ಅತಿ ಚಿಕ್ಕ ತಿರುವು: 360° ÷ {n} = {A}°","c.fits":"{n} ರಲ್ಲಿ {k} ಬಾರಿ ಹೊಂದಿತು","c.nomir":"ಸಮಮಿತಿ ರೇಖೆ ಇಲ್ಲ",
  "c.l1":"1 ರೇಖೆ","c.l2":"2 ರೇಖೆಗಳು","c.o2":"0 ರೇಖೆ, ಕ್ರಮ 2","c.l0":"0 ರೇಖೆ, ಕ್ರಮ 1",
  "und.let":"ಅಕ್ಷರ {l}: {L} ರೇಖೆಗಳು, ಕ್ರಮ {o}","und.ang":"ತಿರುವು {a}° → ಕ್ರಮ {n}"
 }
},
kw:{
  en:{law:["symmetry","symmetric","line of symmetry","lines of symmetry","rotational symmetry","order of rotation","mirror line"],
    ex:{rangoli:["rangoli","kolam","petal","mandala"],butterfly:["butterfly","insect","wings"],letters:["letter","alphabet","capital"],hubcap:["hubcap","hub cap","spokes","wheel cover","alloy wheel"]},
    symw:["symmetr","mirror line"],
    nomir:["no line","no lines","zero lines","0 lines","pinwheel","curved","hooked","swirl"],yesmir:["straight spokes","mirror image"]},
  es:{law:["simetría","simétric","eje de simetría","ejes de simetría","simetría rotacional","orden de rotación"],
    ex:{rangoli:["rangoli","pétalo","mandala"],butterfly:["mariposa","alas"],letters:["letra","alfabeto","mayúscula"],hubcap:["tapacubos","radios","llanta"]},
    symw:["simetr"],
    nomir:["sin eje","sin ejes","molinillo","curvos","curvado"],yesmir:["radios rectos"]},
  hi:{law:["सममिति","सममित","घूर्णन सममिति","सममित रेखा"],
    ex:{rangoli:["रंगोली","पंखुड़ी"],butterfly:["तितली","पंख"],letters:["अक्षर","वर्णमाला"],hubcap:["पहिये का ढक्कन","तीलियाँ","तीली","हबकैप"]},
    symw:["सममित"],
    nomir:["कोई सममित रेखा नहीं","फिरकी","मुड़ी"],yesmir:["सीधी तीली"]},
  te:{law:["సౌష్ఠవ","సమరూపత","భ్రమణ సౌష్ఠవ"],
    ex:{rangoli:["ముగ్గు","రంగోలి","రేక"],butterfly:["సీతాకోకచిలుక","రెక్క"],letters:["అక్షరం","అక్షరమాల"],hubcap:["చక్రం మూత","ఆకులు","హబ్‌క్యాప్"]},
    symw:["సౌష్ఠవ","సమరూపత"],
    nomir:["సౌష్ఠవ రేఖ లేదు","గాలిమర","వంకర"],yesmir:["తిన్నని ఆకులు"]},
  ta:{law:["சமச்சீர்","சுழற்சி சமச்சீர்","சமச்சீர் கோடு"],
    ex:{rangoli:["கோலம்","ரங்கோலி","இதழ்"],butterfly:["வண்ணத்துப்பூச்சி","பட்டாம்பூச்சி","இறக்கை"],letters:["எழுத்து","அகரவரிசை"],hubcap:["சக்கர மூடி","ஆரக்கால்","ஆரங்கள்"]},
    symw:["சமச்சீர்"],
    nomir:["சமச்சீர் கோடு இல்லை","காற்றாடி","வளைந்த"],yesmir:["நேரான ஆரக்கால்"]},
  kn:{law:["ಸಮಮಿತಿ","ಸಮಮಿತ","ಭ್ರಮಣ ಸಮಮಿತಿ"],
    ex:{rangoli:["ರಂಗೋಲಿ","ದಳ"],butterfly:["ಚಿಟ್ಟೆ","ರೆಕ್ಕೆ"],letters:["ಅಕ್ಷರ","ವರ್ಣಮಾಲೆ"],hubcap:["ಚಕ್ರದ ಮುಚ್ಚಳ","ಕಡ್ಡಿಗಳು","ಹಬ್‌ಕ್ಯಾಪ್"]},
    symw:["ಸಮಮಿತ"],
    nomir:["ಸಮಮಿತಿ ರೇಖೆ ಇಲ್ಲ","ಗಿರಗಿಟ್ಲೆ","ಬಾಗಿದ"],yesmir:["ನೇರ ಕಡ್ಡಿ"]}
}
});
})(window.TB);
