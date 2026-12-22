// Ordered Pairs, Cartesian Product & Relations — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='cartesian', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
// the relation R ⊆ A × B (A = 1 … p, B = 1 … q); any unknown value → the whole product
const RELS=['A × B','a < b','a = b','a + b = 7','a | b'];
const relOf=p=>Math.max(0,RELS.indexOf(p.R));
const inR=(k,a,b)=>k===0?true:k===1?a<b:k===2?a===b:k===3?a+b===7:b%a===0;
const SUP='⁰¹²³⁴⁵⁶⁷⁸⁹', sup=n=>String(n).replace(/\d/g,d=>SUP[d]);
const set=a=>a.length?'｛'+a.join(', ')+'｝':'∅';   // roster form (fullwidth braces: plain ones are kept for {placeholders})
const pairs=(L,max)=>L.length?'｛'+(L.length>max?L.slice(0,max-1).map(([a,b])=>`(${a}, ${b})`).join(', ')+', …, '+`(${L[L.length-1][0]}, ${L[L.length-1][1]})`:L.map(([a,b])=>`(${a}, ${b})`).join(', '))+'｝':'∅';
const LOOK={outfit:{ia:'👕',ib:'👖',ca:'#42a5f5',cb:'#ab47bc'},dice:{ia:'🎲',ib:'🎲',ca:'#ef5350',cb:'#26a69a'},seats:{ia:'🎬',ib:'💺',ca:'#ffa726',cb:'#5c6bc0'},sweets:{ia:'👧',ib:'🍬',ca:'#ec407a',cb:'#66bb6a'}};
TB.topic({
id:ID, subj:'math', ord:76, short:"n(A × B) = n(A) × n(B)",
hint:[],
route:[{re:'\\bn\\s*\\(\\s*a\\s*x\\s*b\\s*\\)|\\ba\\s+x\\s+b\\b|ordered pairs?|cartesian product|\\ba\\s+divides\\s+b\\b|\\ba\\s*\\|\\s*b\\b|\\ba\\s*\\+\\s*b\\s*=\\s*7|\\ba\\s*<\\s*b\\b',kw:'cpw',s:12}],   // "A × B" (the prompt turns × into x), ordered pairs and Cartesian product words
formula:'A × B = ｛(a, b) : a ∈ A, b ∈ B｝ · R ⊆ A × B',
params:{ p:{l:'p.p',u:'',min:1,max:6,step:1}, q:{l:'p.q',u:'',min:1,max:6,step:1}, R:{l:'p.R',choice:RELS} },
examples:[
  {id:'outfit',set:{p:3,q:2,R:'A × B'}},
  {id:'dice',set:{p:6,q:6,R:'a + b = 7'}},
  {id:'seats',set:{p:5,q:4,R:'A × B'}},
  {id:'sweets',set:{p:3,q:6,R:'a | b'}}
],
calc(p){ const P=clamp(Math.round(+p.p||1),1,6), Q=clamp(Math.round(+p.q||1),1,6), k=relOf(p), all=[], R=[];
  for(let a=1;a<=P;a++) for(let b=1;b<=Q;b++){ all.push([a,b]); if(inR(k,a,b)) R.push([a,b]); }
  const dom=[...new Set(R.map(x=>x[0]))], rng=[...new Set(R.map(x=>x[1]))].sort((u,v)=>u-v), A=[...Array(P)].map((_,i)=>i+1), B=[...Array(Q)].map((_,i)=>i+1);
  return {P,Q,k,n:P*Q,all,R,nr:R.length,dom,rng,A,B,nrel:Math.pow(2,P*Q)}; },
vals(p,r,ex){ return [['A ('+exT(this,ex,'a')+')',set(r.A)],['B ('+exT(this,ex,'b')+')',set(r.B)],['n(A × B)',`${r.P} × ${r.Q} = ${r.n}`],
  ['R: '+RELS[r.k],pairs(r.R,6)],['n(R)',fmt(r.nr)],[tx('c.dom'),set(r.dom)],[tx('c.rng'),set(r.rng)],[tx('c.cod'),set(r.B)],[tx('v.nrel'),'2'+sup(r.n)+' = '+fmt(r.nrel)]]; },
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const P=r.P, Q=r.Q, out=[], S=(k,v)=>tx('sw.'+k,v), o=v=>v===1?'1':'N', rg=v=>v===1?S('rg1'):S('rgN',{v});
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const id=['outfit','dice','seats','sweets'].includes(ex.id)?ex.id:'outfit', v={P,Q,a:rg(P),b:rg(Q),n:r.n};
  out.push(S(id==='outfit'?'outfit'+o(P)+o(Q):id==='dice'?'dice':id==='seats'?'seats'+o(P)+o(Q):'sweets'+o(P),v));
  out.push(S('ordered'));
  out.push(S('count',v));
  if(r.k){ const rd=S('rd'+r.k); out.push(r.nr?S('rel'+o(r.nr),{rd,nr:r.nr,pr:pairs(r.R,6)}):S('relNone',{rd})); }
  out.push(S('try'+o(Q),v));
  return out; },
talk(p,r,ex){ const o={A:set(r.A),B:set(r.B),p:r.P,q:r.Q,n:r.n,R:pairs(r.R,8),rule:RELS[r.k],nr:r.nr,dom:set(r.dom),rng:set(r.rng),pw:'2'+sup(r.n),nrel:fmt(r.nrel)};
  return [tx('t1',o),tx('t2',o),tx(r.k?(r.nr?'t3':'t3e'):'t3all',o),tx('t4.'+ex.id,o),tx('t5',o)]; },
draw(c,W,H,p,r,t,ex){
  const LK=LOOK[ex.id]||LOOK.outfit, fin=t>=999, ph=fin?1:(t%8)/8, k=fin?1:clamp(ph/0.6,0,1);
  sky(c,W,H);
  // ---- arrow diagram: oval A (left) and oval B, an arrow for every pair in R (they appear one by one)
  const ax=100, bx=330, cy=300, oh=330, ya=i=>cy-oh/2+oh*(i+0.5)/r.P, yb=j=>cy-oh/2+oh*(j+0.5)/r.Q;
  [[ax,LK.ca,'A',exT(this,ex,'a'),LK.ia],[bx,LK.cb,'B',exT(this,ex,'b'),LK.ib]].forEach(([x,col,nm,w,ic])=>{
    c.fillStyle=col; c.globalAlpha=0.18; c.beginPath(); c.ellipse(x,cy,62,oh/2+24,0,0,7); c.fill(); c.globalAlpha=1; c.strokeStyle=col; c.lineWidth=3; c.stroke();
    label(c,nm+': '+w,x,cy-oh/2-50,col,15); c.font='26px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(ic,x,cy+oh/2+50); });
  const nShow=Math.round(r.nr*k);
  for(let i=0;i<nShow;i++){ const [a,b]=r.R[i]; arrow(c,ax+22,ya(a-1),bx-22,yb(b-1),i===nShow-1&&!fin?THEME.gold:THEME.vel,null,2.5); }
  c.font='800 20px '+CF; c.textAlign='center'; c.textBaseline='middle';
  r.A.forEach((a,i)=>{ c.fillStyle=r.dom.includes(a)?THEME.ink:THEME.muted; c.fillText(String(a),ax,ya(i)); });
  r.B.forEach((b,j)=>{ c.fillStyle=r.rng.includes(b)?THEME.ink:THEME.muted; c.fillText(String(b),bx,yb(j)); });
  // ---- lattice: every ordered pair of A × B as a dot; the pairs in R are gold; a cursor walks through A × B
  const gx=520, gy=470, gw=380, gh=300, sx=gw/(r.P+0.5), sy=gh/(r.Q+0.5), X=a=>gx+sx*a, Y=b=>gy-sy*b;
  c.fillStyle=THEME.panel; rr(c,gx-60,gy-gh-50,gw+90,gh+110,12); c.fill();
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gy-gh); c.lineTo(gx,gy); c.lineTo(gx+gw,gy); c.stroke();
  c.font='700 14px '+CF; c.fillStyle=THEME.muted; c.textAlign='center'; c.textBaseline='alphabetic'; r.A.forEach(a=>c.fillText(String(a),X(a),gy+20)); c.textAlign='right'; r.B.forEach(b=>c.fillText(String(b),gx-8,Y(b)+5));
  label(c,'A',gx+gw+12,gy,LK.ca,14); label(c,'B',gx,gy-gh-22,LK.cb,14);
  const cur=fin?-1:Math.floor((t%8)/8*r.n);
  r.all.forEach(([a,b],i)=>{ const hit=inR(r.k,a,b); c.fillStyle=hit?THEME.gold:THEME.muted; c.globalAlpha=hit?1:0.55; c.beginPath(); c.arc(X(a),Y(b),hit?8:5,0,7); c.fill(); c.globalAlpha=1;
    if(i===cur){ c.strokeStyle=THEME.ink; c.lineWidth=2.5; c.beginPath(); c.arc(X(a),Y(b),12,0,7); c.stroke(); label(c,`(${a}, ${b}) ${hit?'∈':'∉'} R`,clamp(X(a),gx+40,gx+gw-30),Y(b)-26<gy-gh-30?Y(b)+26:Y(b)-26,hit?THEME.gold:THEME.ink,14); } });
  readout(c,[`n(A × B) = ${r.P} × ${r.Q} = ${r.n}`,'R: '+RELS[r.k]+'  →  n(R) = '+r.nr,tx('c.dom')+' = '+set(r.dom),tx('c.rng')+' = '+set(r.rng)],W-372,10);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{A:set(r.A),B:set(r.B),rule:RELS[r.k]}),steps:[`n(A × B) = ${r.P} × ${r.Q} = ${r.n}`,'R = '+pairs(r.R,10),tx('s1c',{dom:set(r.dom),rng:set(r.rng)})],
    ans:`n(A × B) = ${r.n}, n(R) = ${r.nr}`};
  const p2=rint(2,5), q2v=rint(2,4), n2=p2*q2v;
  const q2={q:tx('q2',{p:p2,q:q2v}),steps:[`n(A × B) = n(B × A) = ${p2} × ${q2v} = ${n2}`,tx('s2b',{n:n2,pw:'2'+sup(n2),v:fmt(Math.pow(2,n2))})],ans:tx('a2',{n:n2,v:fmt(Math.pow(2,n2))})};
  const a3=rint(1,5), x3=rint(1,6), b3=rint(2,9), d3=rint(1,4), y3=b3+d3;
  const q3={q:tx('q3',{a:a3,b:b3,c:x3+a3,d:d3}),steps:[tx('s3a'),`x + ${a3} = ${x3+a3} → x = ${x3}`,`${b3} = y − ${d3} → y = ${y3}`],ans:`x = ${x3}, y = ${y3}`};
  const u=rint(1,4), v=u+rint(1,3), w=rint(5,7), A4=[u,v], B4=[w-1,w,w+1], L4=[]; A4.forEach(a=>B4.forEach(b=>L4.push([a,b])));
  const q4={q:tx('q4',{A:set(A4),B:set(B4)}),steps:[tx('s4a'),'A × B = '+pairs(L4,9)],ans:'n(A × B) = 6'};
  const m5=rint(2,4), e5=[m5,m5+2], f5=[rint(7,9),rint(10,12)], L5=[]; e5.forEach(a=>f5.forEach(b=>L5.push([a,b])));
  const q5={q:tx('q5',{L:pairs(L5,9)}),steps:[tx('s5a'),'A = '+set(e5)+',  B = '+set(f5)],ans:'A = '+set(e5)+', B = '+set(f5)};
  return [cur,q2,q3,pick([q4,q5])]; },
parse(q,nums,setP,x){ const K=x.KW, raw=x.raw.replace(/−/g,'-').toLowerCase();
  let k=-1; if(x.has(q,K.rdiv)||/a\s*\|\s*b/.test(raw)) k=4; else if(x.has(q,K.rsum)||/a\s*\+\s*b\s*=\s*7/.test(raw)) k=3; else if(x.has(q,K.rlt)||/a\s*<\s*b/.test(raw)) k=1; else if(x.has(q,K.req)||/a\s*=\s*b/.test(raw)) k=2; else if(x.has(q,K.rall)) k=0;
  if(k>=0) setP('R',RELS[k]);
  if(k===3) nums.forEach(n=>{ if(n.v===7) n.kind='used'; });
  const na=raw.match(/n\s*\(\s*a\s*\)\s*=\s*(\d+)/), nb=raw.match(/n\s*\(\s*b\s*\)\s*=\s*(\d+)/);
  if(na){ setP('p',+na[1]); nums.forEach(n=>{ if(n.v===+na[1]&&!n.kind){ n.kind='used'; } }); }
  if(nb){ setP('q',+nb[1]); nums.forEach(n=>{ if(n.v===+nb[1]&&!n.kind){ n.kind='used'; } }); }
  if(!na&&!nb){ const free=nums.filter(n=>!n.kind&&n.v>=1&&n.v===Math.round(n.v)); if(free[0]){ setP('p',free[0].v); free[0].kind='used'; } if(free[1]){ setP('q',free[1].v); free[1].kind='used'; } } },
// prompts that must route here: [language, prompt, example id, expected slider values] (run in order by teachtopic.js)
tests:[
  ["en","cartesian product: 3 shirts and 2 trousers, how many outfits?","outfit",{"p":3,"q":2,"R":"A × B"}],
  ["en","two dice as ordered pairs, relation a + b = 7","dice",{"p":6,"q":6,"R":"a + b = 7"}],
  ["en","cinema seats: 5 rows and 4 seats in each row as ordered pairs","seats",{"p":5,"q":4,"R":"A × B"}],
  ["en","relation a divides b: 3 children share 6 sweets equally","sweets",{"p":3,"q":6,"R":"a | b"}],
  ["en","n(A) = 4 and n(B) = 3: the relation a < b on A × B","sweets",{"p":4,"q":3,"R":"a < b"}],
  ["es","producto cartesiano: 4 camisas y 3 pantalones","outfit",{"p":4,"q":3}],
  ["es","dos dados: pares ordenados con suma 7","dice",{"p":6,"q":6,"R":"a + b = 7"}],
  ["hi","कार्तीय गुणन: 3 कमीज़ और 2 पतलून, कितनी पोशाकें?","outfit",{"p":3,"q":2}],
  ["hi","सिनेमा हॉल में 5 पंक्तियाँ, हर पंक्ति में 4 सीटें: क्रमित युग्म","seats",{"p":5,"q":4}],
  ["te","రెండు పాచికలు: మొత్తం 7 అయ్యే క్రమ యుగ్మాలు","dice",{"p":6,"q":6,"R":"a + b = 7"}],
  ["te","3 పిల్లలు 6 మిఠాయిలను సమానంగా పంచుకునే సంబంధం","sweets",{"p":3,"q":6,"R":"a | b"}],
  ["ta","கார்டீசியன் பெருக்கல்: 3 சட்டைகள், 2 கால்சட்டைகள்","outfit",{"p":3,"q":2}],
  ["ta","திரையரங்கில் 5 வரிசைகள், ஒவ்வொன்றிலும் 4 இருக்கைகள்: வரிசைச் சோடிகள்","seats",{"p":5,"q":4}],
  ["kn","ಎರಡು ದಾಳಗಳು: ಮೊತ್ತ 7 ಆಗುವ ಕ್ರಮಿತ ಜೋಡಿಗಳು","dice",{"p":6,"q":6,"R":"a + b = 7"}],
  ["kn","3 ಮಕ್ಕಳು, 6 ಸಿಹಿತಿಂಡಿಗಳು: ಸಮವಾಗಿ ಹಂಚುವ ಸಂಬಂಧದ ಕ್ರಮಿತ ಜೋಡಿಗಳು","sweets",{"p":3,"q":6,"R":"a | b"}]
],
// every string, by language; keys are written without the "cartesian." prefix
i18n:{
 en:{
  "sw.outfit11":"You have {P} shirt and {Q} pair of trousers. An outfit is one shirt with one pair of trousers.","sw.outfit1N":"You have {P} shirt and {Q} pairs of trousers. An outfit is one shirt with one pair of trousers.","sw.outfitN1":"You have {P} shirts and {Q} pair of trousers. An outfit is one shirt with one pair of trousers.","sw.outfitNN":"You have {P} shirts and {Q} pairs of trousers. An outfit is one shirt with one pair of trousers.","sw.seats11":"A small cinema has {P} row with {Q} seat in each row. A seat is named (row, seat number).","sw.seats1N":"A small cinema has {P} row with {Q} seats in each row. A seat is named (row, seat number).","sw.seatsN1":"A small cinema has {P} rows with {Q} seat in each row. A seat is named (row, seat number).","sw.seatsNN":"A small cinema has {P} rows with {Q} seats in each row. A seat is named (row, seat number).","sw.sweets1":"We share sweets: {P} child (groups of {a}) and bags of {b} sweets.","sw.sweetsN":"We share sweets: {P} children (groups of {a}) and bags of {b} sweets.","sw.rel1":"A <b>relation</b> keeps only some pairs by a rule. Rule: {rd}. That keeps <b>{nr} pair</b>: {pr}.","sw.relN":"A <b>relation</b> keeps only some pairs by a rule. Rule: {rd}. That keeps <b>{nr} pairs</b>: {pr}.","sw.rg1":"only 1","sw.rgN":"1 to {v}","sw.dice":"We roll two dice: the first can show {a}, the second {b} (pretend the dice are smaller if fewer).","sw.ordered":"An <b>ordered pair</b> (first, second) is like a seat ticket: (2, 3) and (3, 2) are different. Making every possible pair is called the <b>Cartesian product</b>.","sw.count":"Count the pairs: every first choice ({P}) goes with every second choice ({Q}): {P} × {Q} = <b>{n} pairs</b>.","sw.relNone":"A <b>relation</b> keeps only some pairs by a rule. Rule: {rd}. No pair passes, so the relation is empty.","sw.rd1":"the first is smaller than the second","sw.rd2":"both numbers are the same","sw.rd3":"the two numbers add up to 7","sw.rd4":"the sweets share out equally among the children (the first number divides the second exactly)","sw.try1":"Try it: change n(A) by one and watch a whole column of {Q} dot appear or vanish on the grid.","sw.tryN":"Try it: change n(A) by one and watch a whole column of {Q} dots appear or vanish on the grid.",
  "name":"Ordered Pairs, Cartesian Product & Relations",
  "fsub":"A × B is the set of all ordered pairs (a, b) with a in A and b in B; a relation R from A to B is any subset of A × B",
  "idea":"Pair every element of A with every element of B and you get p × q ordered pairs. Order matters: (a, b) is not (b, a). Pick some of the pairs by a rule and you have a relation.",
  "p.p":"n(A) = p","p.q":"n(B) = q","p.R":"relation R",
  "ex.outfit":"👕 Shirts and trousers: outfits","ex.dice":"🎲 Two dice","ex.seats":"🎬 Cinema seats (row, seat)","ex.sweets":"🍬 Sharing sweets equally",
  "outfit.a":"shirts","outfit.b":"trousers","dice.a":"first die","dice.b":"second die","seats.a":"rows","seats.b":"seat numbers","sweets.a":"children","sweets.b":"sweets",
  "v.nrel":"relations from A to B",
  "t1":"A = {A} and B = {B}. A × B is the set of all ordered pairs (a, b) with a from A and b from B: n(A × B) = {p} × {q} = {n}.",
  "t2":"Order matters: (1, 2) ≠ (2, 1). Two ordered pairs are equal only when their first elements are equal and their second elements are equal. B × A also has {n} pairs, but A × B ≠ B × A unless A = B.",
  "t3":"A relation from A to B is any subset of A × B. With the rule {rule}: R = {R}, n(R) = {nr}. Domain (first elements) = {dom}, range (second elements) = {rng}, codomain = B.",
  "t3e":"A relation from A to B is any subset of A × B. With the rule {rule} no pair of A × B qualifies, so R = ∅, the empty relation.",
  "t3all":"Here R is the whole of A × B: every element of A is related to every element of B. Domain = {dom}, range = {rng}, codomain = B.",
  "t4.outfit":"Each outfit is an ordered pair (shirt, trousers): {n} outfits. Ask: how many new outfits does one more shirt give? ({q})",
  "t4.dice":"Two dice give the {n} ordered pairs of A × B; (2, 5) and (5, 2) are different throws. Ask: which total has the most pairs?",
  "t4.seats":"A seat is named by the ordered pair (row, seat number): (2, 3) and (3, 2) are different seats. {p} rows × {q} seats = {n} seats.",
  "t4.sweets":"(a, b) is in R when b sweets can be shared equally among a children. Ask: which number of sweets can be shared equally among 1, 2 and 3 children?",
  "t5":"Each of the {n} pairs is either in a relation or not, so there are {pw} = {nrel} different relations from A to B.",
  "q1":"On the board: A = {A}, B = {B} and R = ｛(a, b) ∈ A × B : {rule}｝. Find n(A × B), write R in roster form and give its domain and range.",
  "s1c":"Domain = {dom}, range = {rng}",
  "q2":"n(A) = {p} and n(B) = {q}. Find n(A × B), n(B × A) and the number of relations from A to B.",
  "s2b":"Number of relations = 2 to the power {n} = {pw} = {v}","a2":"{n}, {n} and {v} relations",
  "q3":"(x + {a}, {b}) = ({c}, y − {d}). Find x and y.",
  "s3a":"Equal ordered pairs: first elements equal and second elements equal",
  "q4":"A = {A} and B = {B}. Write A × B in roster form.",
  "s4a":"Pair each element of A with each element of B, keeping A first",
  "q5":"A × B = {L}. Find A and B.",
  "s5a":"A = the first elements, B = the second elements",
  "c.dom":"domain","c.rng":"range","c.cod":"codomain"
 },
 es:{
  "sw.outfit11":"Tienes {P} camisa y {Q} pantalón. Un conjunto es una camisa con un pantalón.","sw.outfit1N":"Tienes {P} camisa y {Q} pantalones. Un conjunto es una camisa con un pantalón.","sw.outfitN1":"Tienes {P} camisas y {Q} pantalón. Un conjunto es una camisa con un pantalón.","sw.outfitNN":"Tienes {P} camisas y {Q} pantalones. Un conjunto es una camisa con un pantalón.","sw.seats11":"Un cine pequeño tiene {P} fila con {Q} asiento en cada fila. Un asiento se nombra (fila, número de asiento).","sw.seats1N":"Un cine pequeño tiene {P} fila con {Q} asientos en cada fila. Un asiento se nombra (fila, número de asiento).","sw.seatsN1":"Un cine pequeño tiene {P} filas con {Q} asiento en cada fila. Un asiento se nombra (fila, número de asiento).","sw.seatsNN":"Un cine pequeño tiene {P} filas con {Q} asientos en cada fila. Un asiento se nombra (fila, número de asiento).","sw.sweets1":"Repartimos caramelos: {P} niño (grupos de {a}) y bolsas de {b} caramelos.","sw.sweetsN":"Repartimos caramelos: {P} niños (grupos de {a}) y bolsas de {b} caramelos.","sw.rel1":"Una <b>relación</b> se queda solo con algunos pares según una regla. Regla: {rd}. Quedan <b>{nr} par</b>: {pr}.","sw.relN":"Una <b>relación</b> se queda solo con algunos pares según una regla. Regla: {rd}. Quedan <b>{nr} pares</b>: {pr}.","sw.rg1":"solo 1","sw.rgN":"1 a {v}","sw.dice":"Lanzamos dos dados: el primero puede salir {a} y el segundo {b} (imagina dados más pequeños si son menos).","sw.ordered":"Un <b>par ordenado</b> (primero, segundo) es como una entrada con asiento: (2, 3) y (3, 2) son distintos. Formar todos los pares posibles se llama <b>producto cartesiano</b>.","sw.count":"Cuenta los pares: cada primera opción ({P}) va con cada segunda opción ({Q}): {P} × {Q} = <b>{n} pares</b>.","sw.relNone":"Una <b>relación</b> se queda solo con algunos pares según una regla. Regla: {rd}. Ningún par la cumple, así que la relación está vacía.","sw.rd1":"el primero es menor que el segundo","sw.rd2":"los dos números son iguales","sw.rd3":"los dos números suman 7","sw.rd4":"los caramelos se reparten por igual entre los niños (el primer número divide exactamente al segundo)","sw.try1":"Pruébalo: cambia n(A) en uno y mira cómo aparece o desaparece en la cuadrícula una columna entera de {Q} punto.","sw.tryN":"Pruébalo: cambia n(A) en uno y mira cómo aparece o desaparece en la cuadrícula una columna entera de {Q} puntos.",
  "name":"Pares ordenados, producto cartesiano y relaciones",
  "fsub":"A × B es el conjunto de todos los pares ordenados (a, b) con a en A y b en B; una relación R de A en B es cualquier subconjunto de A × B",
  "idea":"Empareja cada elemento de A con cada elemento de B y obtienes p × q pares ordenados. El orden importa: (a, b) no es (b, a). Si eliges algunos pares con una regla, tienes una relación.",
  "p.p":"n(A) = p","p.q":"n(B) = q","p.R":"relación R",
  "ex.outfit":"👕 Camisas y pantalones: conjuntos","ex.dice":"🎲 Dos dados","ex.seats":"🎬 Butacas de cine (fila, asiento)","ex.sweets":"🍬 Repartir caramelos por igual",
  "outfit.a":"camisas","outfit.b":"pantalones","dice.a":"primer dado","dice.b":"segundo dado","seats.a":"filas","seats.b":"números de asiento","sweets.a":"niños","sweets.b":"caramelos",
  "v.nrel":"relaciones de A en B",
  "t1":"A = {A} y B = {B}. A × B es el conjunto de todos los pares ordenados (a, b) con a de A y b de B: n(A × B) = {p} × {q} = {n}.",
  "t2":"El orden importa: (1, 2) ≠ (2, 1). Dos pares ordenados son iguales solo si coinciden los primeros elementos y también los segundos. B × A también tiene {n} pares, pero A × B ≠ B × A salvo que A = B.",
  "t3":"Una relación de A en B es cualquier subconjunto de A × B. Con la regla {rule}: R = {R}, n(R) = {nr}. Dominio (primeros elementos) = {dom}, recorrido (segundos elementos) = {rng}, codominio = B.",
  "t3e":"Una relación de A en B es cualquier subconjunto de A × B. Con la regla {rule} ningún par de A × B cumple, así que R = ∅, la relación vacía.",
  "t3all":"Aquí R es todo A × B: cada elemento de A está relacionado con cada elemento de B. Dominio = {dom}, recorrido = {rng}, codominio = B.",
  "t4.outfit":"Cada conjunto es un par ordenado (camisa, pantalón): {n} conjuntos. Pregunta: ¿cuántos conjuntos nuevos da una camisa más? ({q})",
  "t4.dice":"Dos dados dan los {n} pares ordenados de A × B; (2, 5) y (5, 2) son tiradas distintas. Pregunta: ¿qué suma tiene más pares?",
  "t4.seats":"Una butaca se nombra con el par ordenado (fila, número de asiento): (2, 3) y (3, 2) son butacas distintas. {p} filas × {q} asientos = {n} butacas.",
  "t4.sweets":"(a, b) está en R cuando b caramelos se pueden repartir por igual entre a niños. Pregunta: ¿qué cantidad de caramelos se reparte por igual entre 1, 2 y 3 niños?",
  "t5":"Cada uno de los {n} pares está o no está en una relación, así que hay {pw} = {nrel} relaciones distintas de A en B.",
  "q1":"En la pizarra: A = {A}, B = {B} y R = ｛(a, b) ∈ A × B : {rule}｝. Halla n(A × B), escribe R en forma de lista y da su dominio y su recorrido.",
  "s1c":"Dominio = {dom}, recorrido = {rng}",
  "q2":"n(A) = {p} y n(B) = {q}. Halla n(A × B), n(B × A) y el número de relaciones de A en B.",
  "s2b":"Número de relaciones = 2 elevado a {n} = {pw} = {v}","a2":"{n}, {n} y {v} relaciones",
  "q3":"(x + {a}, {b}) = ({c}, y − {d}). Halla x e y.",
  "s3a":"Pares ordenados iguales: primeros elementos iguales y segundos elementos iguales",
  "q4":"A = {A} y B = {B}. Escribe A × B en forma de lista.",
  "s4a":"Empareja cada elemento de A con cada elemento de B, con A primero",
  "q5":"A × B = {L}. Halla A y B.",
  "s5a":"A = los primeros elementos, B = los segundos elementos",
  "c.dom":"dominio","c.rng":"recorrido","c.cod":"codominio"
 },
 hi:{
  "sw.outfit11":"आपके पास कमीज़ें: {P}, पतलूनें: {Q}। एक पोशाक का मतलब एक कमीज़ और एक पतलून।","sw.outfit1N":"आपके पास कमीज़ें: {P}, पतलूनें: {Q}। एक पोशाक का मतलब एक कमीज़ और एक पतलून।","sw.outfitN1":"आपके पास कमीज़ें: {P}, पतलूनें: {Q}। एक पोशाक का मतलब एक कमीज़ और एक पतलून।","sw.outfitNN":"आपके पास कमीज़ें: {P}, पतलूनें: {Q}। एक पोशाक का मतलब एक कमीज़ और एक पतलून।","sw.seats11":"एक छोटे सिनेमाघर में पंक्तियाँ: {P}, हर पंक्ति में सीटें: {Q}। सीट का नाम (पंक्ति, सीट संख्या) होता है।","sw.seats1N":"एक छोटे सिनेमाघर में पंक्तियाँ: {P}, हर पंक्ति में सीटें: {Q}। सीट का नाम (पंक्ति, सीट संख्या) होता है।","sw.seatsN1":"एक छोटे सिनेमाघर में पंक्तियाँ: {P}, हर पंक्ति में सीटें: {Q}। सीट का नाम (पंक्ति, सीट संख्या) होता है।","sw.seatsNN":"एक छोटे सिनेमाघर में पंक्तियाँ: {P}, हर पंक्ति में सीटें: {Q}। सीट का नाम (पंक्ति, सीट संख्या) होता है।","sw.sweets1":"हम मिठाइयाँ बाँटते हैं: बच्चे {P} ({a} के समूह) और {b} मिठाइयों के थैले।","sw.sweetsN":"हम मिठाइयाँ बाँटते हैं: बच्चे {P} ({a} के समूह) और {b} मिठाइयों के थैले।","sw.rel1":"<b>संबंध</b> किसी नियम से केवल कुछ युग्म रखता है। नियम: {rd}। इससे <b>{nr} युग्म</b> बचते हैं: {pr}।","sw.relN":"<b>संबंध</b> किसी नियम से केवल कुछ युग्म रखता है। नियम: {rd}। इससे <b>{nr} युग्म</b> बचते हैं: {pr}।","sw.rg1":"केवल 1","sw.rgN":"1 से {v}","sw.dice":"हम दो पासे फेंकते हैं: पहले पर {a} आ सकता है, दूसरे पर {b} (कम हों तो मान लें कि पासे छोटे हैं)।","sw.ordered":"<b>क्रमित युग्म</b> (पहला, दूसरा) सीट के टिकट जैसा है: (2, 3) और (3, 2) अलग हैं। हर संभव युग्म बनाना <b>कार्तीय गुणन</b> कहलाता है।","sw.count":"युग्म गिनें: हर पहला विकल्प ({P}) हर दूसरे विकल्प ({Q}) के साथ जाता है: {P} × {Q} = <b>{n} युग्म</b>।","sw.relNone":"<b>संबंध</b> किसी नियम से केवल कुछ युग्म रखता है। नियम: {rd}। कोई युग्म नियम पर खरा नहीं उतरता, इसलिए संबंध रिक्त है।","sw.rd1":"पहला दूसरे से छोटा है","sw.rd2":"दोनों संख्याएँ बराबर हैं","sw.rd3":"दोनों संख्याओं का योग 7 है","sw.rd4":"मिठाइयाँ बच्चों में बराबर बँटती हैं (पहली संख्या दूसरी को पूरा-पूरा भाग देती है)","sw.try1":"करके देखें: n(A) को एक बदलें और ग्रिड पर {Q} बिंदुओं का पूरा स्तंभ आते या जाते देखें।","sw.tryN":"करके देखें: n(A) को एक बदलें और ग्रिड पर {Q} बिंदुओं का पूरा स्तंभ आते या जाते देखें।",
  "name":"क्रमित युग्म, कार्तीय गुणन और संबंध",
  "fsub":"A × B उन सभी क्रमित युग्मों (a, b) का समुच्चय है जिनमें a, A से और b, B से है; A से B में संबंध R, A × B का कोई भी उपसमुच्चय है",
  "idea":"A के हर अवयव को B के हर अवयव से जोड़िए: p × q क्रमित युग्म मिलते हैं। क्रम मायने रखता है: (a, b) और (b, a) अलग हैं। किसी नियम से कुछ युग्म चुनिए तो संबंध बनता है।",
  "p.p":"n(A) = p","p.q":"n(B) = q","p.R":"संबंध R",
  "ex.outfit":"👕 कमीज़ और पतलून: पोशाकें","ex.dice":"🎲 दो पासे","ex.seats":"🎬 सिनेमा की सीटें (पंक्ति, सीट)","ex.sweets":"🍬 मिठाइयाँ बराबर बाँटना",
  "outfit.a":"कमीज़ें","outfit.b":"पतलून","dice.a":"पहला पासा","dice.b":"दूसरा पासा","seats.a":"पंक्तियाँ","seats.b":"सीट संख्या","sweets.a":"बच्चे","sweets.b":"मिठाइयाँ",
  "v.nrel":"A से B में संबंध",
  "t1":"A = {A} और B = {B}। A × B उन सभी क्रमित युग्मों (a, b) का समुच्चय है जिनमें a, A से और b, B से है: n(A × B) = {p} × {q} = {n}।",
  "t2":"क्रम मायने रखता है: (1, 2) ≠ (2, 1)। दो क्रमित युग्म तभी बराबर हैं जब उनके पहले अवयव बराबर हों और दूसरे अवयव भी बराबर हों। B × A में भी {n} युग्म हैं, पर A = B न हो तो A × B ≠ B × A।",
  "t3":"A से B में संबंध, A × B का कोई भी उपसमुच्चय है। नियम {rule} से: R = {R}, n(R) = {nr}। प्रांत (पहले अवयव) = {dom}, परिसर (दूसरे अवयव) = {rng}, सहप्रांत = B।",
  "t3e":"A से B में संबंध, A × B का कोई भी उपसमुच्चय है। नियम {rule} को A × B का कोई युग्म पूरा नहीं करता, इसलिए R = ∅, रिक्त संबंध।",
  "t3all":"यहाँ R पूरा A × B है: A का हर अवयव B के हर अवयव से संबंधित है। प्रांत = {dom}, परिसर = {rng}, सहप्रांत = B।",
  "t4.outfit":"हर पोशाक एक क्रमित युग्म (कमीज़, पतलून) है: {n} पोशाकें। पूछिए: एक और कमीज़ से कितनी नई पोशाकें बनेंगी? ({q})",
  "t4.dice":"दो पासे A × B के {n} क्रमित युग्म देते हैं; (2, 5) और (5, 2) अलग फेंक हैं। पूछिए: किस योग के सबसे अधिक युग्म हैं?",
  "t4.seats":"सीट का नाम क्रमित युग्म (पंक्ति, सीट संख्या) है: (2, 3) और (3, 2) अलग सीटें हैं। {p} पंक्तियाँ × {q} सीटें = {n} सीटें।",
  "t4.sweets":"(a, b), R में है जब b मिठाइयाँ a बच्चों में बराबर बँट सकें। पूछिए: कितनी मिठाइयाँ 1, 2 और 3 बच्चों में बराबर बँटती हैं?",
  "t5":"{n} युग्मों में से हर एक किसी संबंध में है या नहीं, इसलिए A से B में {pw} = {nrel} अलग संबंध हैं।",
  "q1":"बोर्ड पर: A = {A}, B = {B} और R = ｛(a, b) ∈ A × B : {rule}｝। n(A × B) ज्ञात कीजिए, R को सूची रूप में लिखिए और उसका प्रांत और परिसर बताइए।",
  "s1c":"प्रांत = {dom}, परिसर = {rng}",
  "q2":"n(A) = {p} और n(B) = {q}। n(A × B), n(B × A) और A से B में संबंधों की संख्या ज्ञात कीजिए।",
  "s2b":"संबंधों की संख्या = 2 की घात {n} = {pw} = {v}","a2":"{n}, {n} और {v} संबंध",
  "q3":"(x + {a}, {b}) = ({c}, y − {d})। x और y ज्ञात कीजिए।",
  "s3a":"बराबर क्रमित युग्म: पहले अवयव बराबर और दूसरे अवयव बराबर",
  "q4":"A = {A} और B = {B}। A × B को सूची रूप में लिखिए।",
  "s4a":"A के हर अवयव को B के हर अवयव से जोड़िए, A को पहले रखते हुए",
  "q5":"A × B = {L}। A और B ज्ञात कीजिए।",
  "s5a":"A = पहले अवयव, B = दूसरे अवयव",
  "c.dom":"प्रांत","c.rng":"परिसर","c.cod":"सहप्रांत"
 },
 te:{
  "sw.outfit11":"మీ దగ్గర చొక్కాలు: {P}, ప్యాంట్లు: {Q}. ఒక దుస్తుల జత అంటే ఒక చొక్కా, ఒక ప్యాంటు.","sw.outfit1N":"మీ దగ్గర చొక్కాలు: {P}, ప్యాంట్లు: {Q}. ఒక దుస్తుల జత అంటే ఒక చొక్కా, ఒక ప్యాంటు.","sw.outfitN1":"మీ దగ్గర చొక్కాలు: {P}, ప్యాంట్లు: {Q}. ఒక దుస్తుల జత అంటే ఒక చొక్కా, ఒక ప్యాంటు.","sw.outfitNN":"మీ దగ్గర చొక్కాలు: {P}, ప్యాంట్లు: {Q}. ఒక దుస్తుల జత అంటే ఒక చొక్కా, ఒక ప్యాంటు.","sw.seats11":"ఒక చిన్న సినిమా హాలులో వరుసలు: {P}, ప్రతి వరుసలో సీట్లు: {Q}. సీటు పేరు (వరుస, సీటు సంఖ్య).","sw.seats1N":"ఒక చిన్న సినిమా హాలులో వరుసలు: {P}, ప్రతి వరుసలో సీట్లు: {Q}. సీటు పేరు (వరుస, సీటు సంఖ్య).","sw.seatsN1":"ఒక చిన్న సినిమా హాలులో వరుసలు: {P}, ప్రతి వరుసలో సీట్లు: {Q}. సీటు పేరు (వరుస, సీటు సంఖ్య).","sw.seatsNN":"ఒక చిన్న సినిమా హాలులో వరుసలు: {P}, ప్రతి వరుసలో సీట్లు: {Q}. సీటు పేరు (వరుస, సీటు సంఖ్య).","sw.sweets1":"మనం మిఠాయిలు పంచుతాం: పిల్లలు {P} ({a} మంది గుంపులు), {b} మిఠాయిల సంచులు.","sw.sweetsN":"మనం మిఠాయిలు పంచుతాం: పిల్లలు {P} ({a} మంది గుంపులు), {b} మిఠాయిల సంచులు.","sw.rel1":"<b>సంబంధం</b> ఒక నియమం ప్రకారం కొన్ని యుగ్మాలను మాత్రమే ఉంచుతుంది. నియమం: {rd}. మిగిలే యుగ్మాలు: <b>{nr}</b>: {pr}.","sw.relN":"<b>సంబంధం</b> ఒక నియమం ప్రకారం కొన్ని యుగ్మాలను మాత్రమే ఉంచుతుంది. నియమం: {rd}. మిగిలే యుగ్మాలు: <b>{nr}</b>: {pr}.","sw.rg1":"1 మాత్రమే","sw.rgN":"1 నుంచి {v}","sw.dice":"మనం రెండు పాచికలు వేస్తాం: మొదటిది చూపగలది {a}, రెండోది {b} (తక్కువైతే పాచికలు చిన్నవని ఊహించుకోండి).","sw.ordered":"<b>క్రమ యుగ్మం</b> (మొదటిది, రెండోది) సీటు టికెట్ లాంటిది: (2, 3), (3, 2) వేరు. సాధ్యమైన అన్ని యుగ్మాలను తయారు చేయడాన్ని <b>కార్తీజియన్ లబ్ధం</b> అంటారు.","sw.count":"యుగ్మాలను లెక్కించండి: ప్రతి మొదటి ఎంపిక ({P}) ప్రతి రెండో ఎంపిక ({Q}) తో జతకడుతుంది: {P} × {Q} = <b>{n} యుగ్మాలు</b>.","sw.relNone":"<b>సంబంధం</b> ఒక నియమం ప్రకారం కొన్ని యుగ్మాలను మాత్రమే ఉంచుతుంది. నియమం: {rd}. ఏ యుగ్మమూ నెగ్గదు, కాబట్టి సంబంధం శూన్యం.","sw.rd1":"మొదటిది రెండోదాని కంటే చిన్నది","sw.rd2":"రెండు సంఖ్యలూ సమానం","sw.rd3":"రెండు సంఖ్యల మొత్తం 7","sw.rd4":"మిఠాయిలు పిల్లలకు సమానంగా పంచబడతాయి (మొదటి సంఖ్య రెండోదాన్ని నిశ్శేషంగా భాగిస్తుంది)","sw.try1":"ప్రయత్నించండి: n(A) ని ఒకటి మార్చి, గ్రిడ్‌పై {Q} చుక్కల మొత్తం నిలువు వరుస వచ్చి పోవడం చూడండి.","sw.tryN":"ప్రయత్నించండి: n(A) ని ఒకటి మార్చి, గ్రిడ్‌పై {Q} చుక్కల మొత్తం నిలువు వరుస వచ్చి పోవడం చూడండి.",
  "name":"క్రమ యుగ్మాలు, కార్తీజియన్ లబ్ధం, సంబంధాలు",
  "fsub":"A × B అంటే a ∈ A, b ∈ B అయ్యే అన్ని క్రమ యుగ్మాలు (a, b) సమితి; A నుంచి B కి సంబంధం R అంటే A × B యొక్క ఏదైనా ఉపసమితి",
  "idea":"A లోని ప్రతి మూలకాన్ని B లోని ప్రతి మూలకంతో జతచేస్తే p × q క్రమ యుగ్మాలు వస్తాయి. క్రమం ముఖ్యం: (a, b), (b, a) వేరు. ఒక నియమంతో కొన్ని యుగ్మాలను ఎంచుకుంటే సంబంధం వస్తుంది.",
  "p.p":"n(A) = p","p.q":"n(B) = q","p.R":"సంబంధం R",
  "ex.outfit":"👕 చొక్కాలు, ప్యాంట్లు: దుస్తుల జతలు","ex.dice":"🎲 రెండు పాచికలు","ex.seats":"🎬 సినిమా సీట్లు (వరుస, సీటు)","ex.sweets":"🍬 మిఠాయిలను సమానంగా పంచడం",
  "outfit.a":"చొక్కాలు","outfit.b":"ప్యాంట్లు","dice.a":"మొదటి పాచిక","dice.b":"రెండవ పాచిక","seats.a":"వరుసలు","seats.b":"సీటు సంఖ్యలు","sweets.a":"పిల్లలు","sweets.b":"మిఠాయిలు",
  "v.nrel":"A నుంచి B కి సంబంధాలు",
  "t1":"A = {A}, B = {B}. A × B అంటే a ∈ A, b ∈ B అయ్యే అన్ని క్రమ యుగ్మాలు (a, b): n(A × B) = {p} × {q} = {n}.",
  "t2":"క్రమం ముఖ్యం: (1, 2) ≠ (2, 1). రెండు క్రమ యుగ్మాల మొదటి మూలకాలు సమానమై, రెండవ మూలకాలు కూడా సమానమైతేనే అవి సమానం. B × A లో కూడా {n} యుగ్మాలు, కానీ A = B కాకపోతే A × B ≠ B × A.",
  "t3":"A నుంచి B కి సంబంధం అంటే A × B యొక్క ఏదైనా ఉపసమితి. నియమం {rule} తో: R = {R}, n(R) = {nr}. ప్రదేశం (మొదటి మూలకాలు) = {dom}, వ్యాప్తి (రెండవ మూలకాలు) = {rng}, సహప్రదేశం = B.",
  "t3e":"A నుంచి B కి సంబంధం అంటే A × B యొక్క ఏదైనా ఉపసమితి. నియమం {rule} ని A × B లో ఏ యుగ్మమూ తృప్తిపరచదు, కాబట్టి R = ∅, శూన్య సంబంధం.",
  "t3all":"ఇక్కడ R అంటే మొత్తం A × B: A లోని ప్రతి మూలకం B లోని ప్రతి మూలకంతో సంబంధం కలిగి ఉంది. ప్రదేశం = {dom}, వ్యాప్తి = {rng}, సహప్రదేశం = B.",
  "t4.outfit":"ప్రతి దుస్తుల జత ఒక క్రమ యుగ్మం (చొక్కా, ప్యాంటు): {n} జతలు. అడగండి: ఇంకో చొక్కా వస్తే ఎన్ని కొత్త జతలు? ({q})",
  "t4.dice":"రెండు పాచికలు A × B లోని {n} క్రమ యుగ్మాలను ఇస్తాయి; (2, 5), (5, 2) వేర్వేరు విసురులు. అడగండి: ఏ మొత్తానికి ఎక్కువ యుగ్మాలు ఉన్నాయి?",
  "t4.seats":"సీటును క్రమ యుగ్మం (వరుస, సీటు సంఖ్య) తో పిలుస్తారు: (2, 3), (3, 2) వేర్వేరు సీట్లు. {p} వరుసలు × {q} సీట్లు = {n} సీట్లు.",
  "t4.sweets":"b మిఠాయిలను a మంది పిల్లలకు సమానంగా పంచగలిగితే (a, b) ∈ R. అడగండి: ఎన్ని మిఠాయిలను 1, 2, 3 మంది పిల్లలకు సమానంగా పంచవచ్చు?",
  "t5":"{n} యుగ్మాలలో ప్రతిదీ సంబంధంలో ఉంటుంది లేదా ఉండదు, కాబట్టి A నుంచి B కి {pw} = {nrel} వేర్వేరు సంబంధాలు.",
  "q1":"బోర్డుపై: A = {A}, B = {B}, R = ｛(a, b) ∈ A × B : {rule}｝. n(A × B) కనుగొని, R ను జాబితా రూపంలో రాసి, దాని ప్రదేశం, వ్యాప్తి చెప్పండి.",
  "s1c":"ప్రదేశం = {dom}, వ్యాప్తి = {rng}",
  "q2":"n(A) = {p}, n(B) = {q}. n(A × B), n(B × A), A నుంచి B కి సంబంధాల సంఖ్య కనుగొనండి.",
  "s2b":"సంబంధాల సంఖ్య = 2 ఘాతం {n} = {pw} = {v}","a2":"{n}, {n}, {v} సంబంధాలు",
  "q3":"(x + {a}, {b}) = ({c}, y − {d}). x, y కనుగొనండి.",
  "s3a":"సమాన క్రమ యుగ్మాలు: మొదటి మూలకాలు సమానం, రెండవ మూలకాలు సమానం",
  "q4":"A = {A}, B = {B}. A × B ని జాబితా రూపంలో రాయండి.",
  "s4a":"A లోని ప్రతి మూలకాన్ని B లోని ప్రతి మూలకంతో జతచేయండి, A ని ముందు ఉంచి",
  "q5":"A × B = {L}. A, B కనుగొనండి.",
  "s5a":"A = మొదటి మూలకాలు, B = రెండవ మూలకాలు",
  "c.dom":"ప్రదేశం","c.rng":"వ్యాప్తి","c.cod":"సహప్రదేశం"
 },
 ta:{
  "sw.outfit11":"உங்களிடம் சட்டைகள்: {P}, கால்சட்டைகள்: {Q}. ஓர் உடை என்பது ஒரு சட்டையும் ஒரு கால்சட்டையும்.","sw.outfit1N":"உங்களிடம் சட்டைகள்: {P}, கால்சட்டைகள்: {Q}. ஓர் உடை என்பது ஒரு சட்டையும் ஒரு கால்சட்டையும்.","sw.outfitN1":"உங்களிடம் சட்டைகள்: {P}, கால்சட்டைகள்: {Q}. ஓர் உடை என்பது ஒரு சட்டையும் ஒரு கால்சட்டையும்.","sw.outfitNN":"உங்களிடம் சட்டைகள்: {P}, கால்சட்டைகள்: {Q}. ஓர் உடை என்பது ஒரு சட்டையும் ஒரு கால்சட்டையும்.","sw.seats11":"ஒரு சிறிய திரையரங்கில் வரிசைகள்: {P}, ஒவ்வொரு வரிசையிலும் இருக்கைகள்: {Q}. இருக்கையின் பெயர் (வரிசை, இருக்கை எண்).","sw.seats1N":"ஒரு சிறிய திரையரங்கில் வரிசைகள்: {P}, ஒவ்வொரு வரிசையிலும் இருக்கைகள்: {Q}. இருக்கையின் பெயர் (வரிசை, இருக்கை எண்).","sw.seatsN1":"ஒரு சிறிய திரையரங்கில் வரிசைகள்: {P}, ஒவ்வொரு வரிசையிலும் இருக்கைகள்: {Q}. இருக்கையின் பெயர் (வரிசை, இருக்கை எண்).","sw.seatsNN":"ஒரு சிறிய திரையரங்கில் வரிசைகள்: {P}, ஒவ்வொரு வரிசையிலும் இருக்கைகள்: {Q}. இருக்கையின் பெயர் (வரிசை, இருக்கை எண்).","sw.sweets1":"இனிப்புகளைப் பகிர்கிறோம்: குழந்தைகள் {P} ({a} பேர் கொண்ட குழுக்கள்), {b} இனிப்புகள் கொண்ட பைகள்.","sw.sweetsN":"இனிப்புகளைப் பகிர்கிறோம்: குழந்தைகள் {P} ({a} பேர் கொண்ட குழுக்கள்), {b} இனிப்புகள் கொண்ட பைகள்.","sw.rel1":"<b>உறவு</b> ஒரு விதிப்படி சில சோடிகளை மட்டுமே வைக்கிறது. விதி: {rd}. மீதமாகும் சோடிகள்: <b>{nr}</b>: {pr}.","sw.relN":"<b>உறவு</b> ஒரு விதிப்படி சில சோடிகளை மட்டுமே வைக்கிறது. விதி: {rd}. மீதமாகும் சோடிகள்: <b>{nr}</b>: {pr}.","sw.rg1":"1 மட்டும்","sw.rgN":"1 முதல் {v} வரை","sw.dice":"இரண்டு பகடைகளை உருட்டுகிறோம்: முதலாவது காட்டக்கூடியது {a}, இரண்டாவது {b} (குறைவு என்றால் பகடைகள் சிறியவை எனக் கொள்ளுங்கள்).","sw.ordered":"<b>வரிசைச் சோடி</b> (முதல், இரண்டாம்) இருக்கைச் சீட்டு போன்றது: (2, 3), (3, 2) வேறு. எல்லாச் சோடிகளையும் உருவாக்குவது <b>கார்டீசியன் பெருக்கல்</b> எனப்படும்.","sw.count":"சோடிகளை எண்ணுங்கள்: ஒவ்வொரு முதல் தேர்வும் ({P}) ஒவ்வொரு இரண்டாம் தேர்வுடனும் ({Q}) சேர்கிறது: {P} × {Q} = <b>{n} சோடிகள்</b>.","sw.relNone":"<b>உறவு</b> ஒரு விதிப்படி சில சோடிகளை மட்டுமே வைக்கிறது. விதி: {rd}. எந்தச் சோடியும் தேறவில்லை, எனவே உறவு வெற்று.","sw.rd1":"முதலாவது இரண்டாவதை விடச் சிறியது","sw.rd2":"இரு எண்களும் சமம்","sw.rd3":"இரு எண்களின் கூடுதல் 7","sw.rd4":"இனிப்புகள் குழந்தைகளுக்குச் சமமாகப் பகிரப்படுகின்றன (முதல் எண் இரண்டாவதை மீதியின்றி வகுக்கிறது)","sw.try1":"முயன்று பாருங்கள்: n(A) ஐ ஒன்று மாற்றி, கட்டத்தில் {Q} புள்ளிகளின் முழு நெடுவரிசை தோன்றுவதையோ மறைவதையோ பாருங்கள்.","sw.tryN":"முயன்று பாருங்கள்: n(A) ஐ ஒன்று மாற்றி, கட்டத்தில் {Q} புள்ளிகளின் முழு நெடுவரிசை தோன்றுவதையோ மறைவதையோ பாருங்கள்.",
  "name":"வரிசைச் சோடிகள், கார்டீசியன் பெருக்கல், உறவுகள்",
  "fsub":"A × B என்பது a ∈ A, b ∈ B ஆகும் எல்லா வரிசைச் சோடிகள் (a, b) இன் கணம்; A இலிருந்து B க்கு உறவு R என்பது A × B இன் ஏதேனும் ஓர் உட்கணம்",
  "idea":"A இன் ஒவ்வொரு உறுப்பையும் B இன் ஒவ்வொரு உறுப்புடனும் இணைத்தால் p × q வரிசைச் சோடிகள் கிடைக்கும். வரிசை முக்கியம்: (a, b), (b, a) வேறு. ஒரு விதியால் சில சோடிகளைத் தேர்ந்தால் உறவு கிடைக்கும்.",
  "p.p":"n(A) = p","p.q":"n(B) = q","p.R":"உறவு R",
  "ex.outfit":"👕 சட்டைகள், கால்சட்டைகள்: உடைத் தொகுப்புகள்","ex.dice":"🎲 இரண்டு பகடைகள்","ex.seats":"🎬 திரையரங்க இருக்கைகள் (வரிசை, இருக்கை)","ex.sweets":"🍬 இனிப்புகளைச் சமமாகப் பகிர்தல்",
  "outfit.a":"சட்டைகள்","outfit.b":"கால்சட்டைகள்","dice.a":"முதல் பகடை","dice.b":"இரண்டாம் பகடை","seats.a":"வரிசைகள்","seats.b":"இருக்கை எண்கள்","sweets.a":"குழந்தைகள்","sweets.b":"இனிப்புகள்",
  "v.nrel":"A இலிருந்து B க்கு உறவுகள்",
  "t1":"A = {A}, B = {B}. A × B என்பது a ∈ A, b ∈ B ஆகும் எல்லா வரிசைச் சோடிகள் (a, b): n(A × B) = {p} × {q} = {n}.",
  "t2":"வரிசை முக்கியம்: (1, 2) ≠ (2, 1). இரு வரிசைச் சோடிகளின் முதல் உறுப்புகளும் இரண்டாம் உறுப்புகளும் சமமானால் மட்டுமே அவை சமம். B × A இலும் {n} சோடிகள், ஆனால் A = B அல்லாவிட்டால் A × B ≠ B × A.",
  "t3":"A இலிருந்து B க்கு உறவு என்பது A × B இன் ஏதேனும் ஓர் உட்கணம். விதி {rule} உடன்: R = {R}, n(R) = {nr}. சார்பகம் (முதல் உறுப்புகள்) = {dom}, வீச்சகம் (இரண்டாம் உறுப்புகள்) = {rng}, துணைச் சார்பகம் = B.",
  "t3e":"A இலிருந்து B க்கு உறவு என்பது A × B இன் ஏதேனும் ஓர் உட்கணம். விதி {rule} ஐ A × B இன் எந்தச் சோடியும் நிறைவு செய்யவில்லை, எனவே R = ∅, வெற்று உறவு.",
  "t3all":"இங்கே R என்பது முழு A × B: A இன் ஒவ்வொரு உறுப்பும் B இன் ஒவ்வொரு உறுப்புடனும் தொடர்புடையது. சார்பகம் = {dom}, வீச்சகம் = {rng}, துணைச் சார்பகம் = B.",
  "t4.outfit":"ஒவ்வொரு உடைத் தொகுப்பும் ஒரு வரிசைச் சோடி (சட்டை, கால்சட்டை): {n} தொகுப்புகள். கேளுங்கள்: இன்னொரு சட்டை சேர்ந்தால் எத்தனை புதிய தொகுப்புகள்? ({q})",
  "t4.dice":"இரண்டு பகடைகள் A × B இன் {n} வரிசைச் சோடிகளைத் தருகின்றன; (2, 5), (5, 2) வெவ்வேறு வீச்சுகள். கேளுங்கள்: எந்தக் கூட்டுத்தொகைக்கு அதிகச் சோடிகள்?",
  "t4.seats":"இருக்கை ஒரு வரிசைச் சோடி (வரிசை, இருக்கை எண்) ஆல் அழைக்கப்படுகிறது: (2, 3), (3, 2) வெவ்வேறு இருக்கைகள். {p} வரிசைகள் × {q} இருக்கைகள் = {n} இருக்கைகள்.",
  "t4.sweets":"b இனிப்புகளை a குழந்தைகளுக்குச் சமமாகப் பகிர முடிந்தால் (a, b) ∈ R. கேளுங்கள்: எத்தனை இனிப்புகளை 1, 2, 3 குழந்தைகளுக்குச் சமமாகப் பகிரலாம்?",
  "t5":"{n} சோடிகளில் ஒவ்வொன்றும் ஓர் உறவில் இருக்கும் அல்லது இருக்காது, எனவே A இலிருந்து B க்கு {pw} = {nrel} வெவ்வேறு உறவுகள்.",
  "q1":"பலகையில்: A = {A}, B = {B}, R = ｛(a, b) ∈ A × B : {rule}｝. n(A × B) காண்க, R ஐப் பட்டியல் முறையில் எழுதி அதன் சார்பகம், வீச்சகம் தருக.",
  "s1c":"சார்பகம் = {dom}, வீச்சகம் = {rng}",
  "q2":"n(A) = {p}, n(B) = {q}. n(A × B), n(B × A), A இலிருந்து B க்கு உறவுகளின் எண்ணிக்கை காண்க.",
  "s2b":"உறவுகளின் எண்ணிக்கை = 2 இன் அடுக்கு {n} = {pw} = {v}","a2":"{n}, {n}, {v} உறவுகள்",
  "q3":"(x + {a}, {b}) = ({c}, y − {d}). x, y காண்க.",
  "s3a":"சம வரிசைச் சோடிகள்: முதல் உறுப்புகள் சமம், இரண்டாம் உறுப்புகள் சமம்",
  "q4":"A = {A}, B = {B}. A × B ஐப் பட்டியல் முறையில் எழுதுக.",
  "s4a":"A இன் ஒவ்வொரு உறுப்பையும் B இன் ஒவ்வொரு உறுப்புடனும் இணைக்கவும், A முதலில்",
  "q5":"A × B = {L}. A, B காண்க.",
  "s5a":"A = முதல் உறுப்புகள், B = இரண்டாம் உறுப்புகள்",
  "c.dom":"சார்பகம்","c.rng":"வீச்சகம்","c.cod":"துணைச் சார்பகம்"
 },
 kn:{
  "sw.outfit11":"ನಿಮ್ಮ ಬಳಿ ಅಂಗಿಗಳು: {P}, ಪ್ಯಾಂಟುಗಳು: {Q}. ಒಂದು ಉಡುಪು ಎಂದರೆ ಒಂದು ಅಂಗಿ ಮತ್ತು ಒಂದು ಪ್ಯಾಂಟು.","sw.outfit1N":"ನಿಮ್ಮ ಬಳಿ ಅಂಗಿಗಳು: {P}, ಪ್ಯಾಂಟುಗಳು: {Q}. ಒಂದು ಉಡುಪು ಎಂದರೆ ಒಂದು ಅಂಗಿ ಮತ್ತು ಒಂದು ಪ್ಯಾಂಟು.","sw.outfitN1":"ನಿಮ್ಮ ಬಳಿ ಅಂಗಿಗಳು: {P}, ಪ್ಯಾಂಟುಗಳು: {Q}. ಒಂದು ಉಡುಪು ಎಂದರೆ ಒಂದು ಅಂಗಿ ಮತ್ತು ಒಂದು ಪ್ಯಾಂಟು.","sw.outfitNN":"ನಿಮ್ಮ ಬಳಿ ಅಂಗಿಗಳು: {P}, ಪ್ಯಾಂಟುಗಳು: {Q}. ಒಂದು ಉಡುಪು ಎಂದರೆ ಒಂದು ಅಂಗಿ ಮತ್ತು ಒಂದು ಪ್ಯಾಂಟು.","sw.seats11":"ಒಂದು ಸಣ್ಣ ಚಿತ್ರಮಂದಿರದಲ್ಲಿ ಸಾಲುಗಳು: {P}, ಪ್ರತಿ ಸಾಲಿನಲ್ಲಿ ಆಸನಗಳು: {Q}. ಆಸನದ ಹೆಸರು (ಸಾಲು, ಆಸನ ಸಂಖ್ಯೆ).","sw.seats1N":"ಒಂದು ಸಣ್ಣ ಚಿತ್ರಮಂದಿರದಲ್ಲಿ ಸಾಲುಗಳು: {P}, ಪ್ರತಿ ಸಾಲಿನಲ್ಲಿ ಆಸನಗಳು: {Q}. ಆಸನದ ಹೆಸರು (ಸಾಲು, ಆಸನ ಸಂಖ್ಯೆ).","sw.seatsN1":"ಒಂದು ಸಣ್ಣ ಚಿತ್ರಮಂದಿರದಲ್ಲಿ ಸಾಲುಗಳು: {P}, ಪ್ರತಿ ಸಾಲಿನಲ್ಲಿ ಆಸನಗಳು: {Q}. ಆಸನದ ಹೆಸರು (ಸಾಲು, ಆಸನ ಸಂಖ್ಯೆ).","sw.seatsNN":"ಒಂದು ಸಣ್ಣ ಚಿತ್ರಮಂದಿರದಲ್ಲಿ ಸಾಲುಗಳು: {P}, ಪ್ರತಿ ಸಾಲಿನಲ್ಲಿ ಆಸನಗಳು: {Q}. ಆಸನದ ಹೆಸರು (ಸಾಲು, ಆಸನ ಸಂಖ್ಯೆ).","sw.sweets1":"ನಾವು ಸಿಹಿ ಹಂಚುತ್ತೇವೆ: ಮಕ್ಕಳು {P} ({a} ಜನರ ಗುಂಪುಗಳು) ಮತ್ತು {b} ಸಿಹಿಗಳ ಚೀಲಗಳು.","sw.sweetsN":"ನಾವು ಸಿಹಿ ಹಂಚುತ್ತೇವೆ: ಮಕ್ಕಳು {P} ({a} ಜನರ ಗುಂಪುಗಳು) ಮತ್ತು {b} ಸಿಹಿಗಳ ಚೀಲಗಳು.","sw.rel1":"<b>ಸಂಬಂಧ</b> ಒಂದು ನಿಯಮದ ಪ್ರಕಾರ ಕೆಲವು ಜೋಡಿಗಳನ್ನು ಮಾತ್ರ ಉಳಿಸುತ್ತದೆ. ನಿಯಮ: {rd}. ಉಳಿಯುವ ಜೋಡಿಗಳು: <b>{nr}</b>: {pr}.","sw.relN":"<b>ಸಂಬಂಧ</b> ಒಂದು ನಿಯಮದ ಪ್ರಕಾರ ಕೆಲವು ಜೋಡಿಗಳನ್ನು ಮಾತ್ರ ಉಳಿಸುತ್ತದೆ. ನಿಯಮ: {rd}. ಉಳಿಯುವ ಜೋಡಿಗಳು: <b>{nr}</b>: {pr}.","sw.rg1":"1 ಮಾತ್ರ","sw.rgN":"1 ರಿಂದ {v}","sw.dice":"ನಾವು ಎರಡು ದಾಳಗಳನ್ನು ಉರುಳಿಸುತ್ತೇವೆ: ಮೊದಲನೆಯದು ತೋರಿಸಬಹುದಾದದ್ದು {a}, ಎರಡನೆಯದು {b} (ಕಡಿಮೆಯಿದ್ದರೆ ದಾಳಗಳು ಚಿಕ್ಕವು ಎಂದು ಭಾವಿಸಿ).","sw.ordered":"<b>ಕ್ರಮಿತ ಜೋಡಿ</b> (ಮೊದಲನೆಯದು, ಎರಡನೆಯದು) ಆಸನದ ಟಿಕೆಟ್‌ನಂತೆ: (2, 3) ಮತ್ತು (3, 2) ಬೇರೆ. ಸಾಧ್ಯವಿರುವ ಎಲ್ಲ ಜೋಡಿಗಳನ್ನು ಮಾಡುವುದನ್ನು <b>ಕಾರ್ಟೀಸಿಯನ್ ಗುಣಲಬ್ಧ</b> ಎನ್ನುತ್ತಾರೆ.","sw.count":"ಜೋಡಿಗಳನ್ನು ಎಣಿಸಿ: ಪ್ರತಿ ಮೊದಲ ಆಯ್ಕೆ ({P}) ಪ್ರತಿ ಎರಡನೇ ಆಯ್ಕೆಯೊಂದಿಗೆ ({Q}) ಹೋಗುತ್ತದೆ: {P} × {Q} = <b>{n} ಜೋಡಿಗಳು</b>.","sw.relNone":"<b>ಸಂಬಂಧ</b> ಒಂದು ನಿಯಮದ ಪ್ರಕಾರ ಕೆಲವು ಜೋಡಿಗಳನ್ನು ಮಾತ್ರ ಉಳಿಸುತ್ತದೆ. ನಿಯಮ: {rd}. ಯಾವ ಜೋಡಿಯೂ ಉತ್ತೀರ್ಣವಾಗುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಸಂಬಂಧ ಖಾಲಿ.","sw.rd1":"ಮೊದಲನೆಯದು ಎರಡನೆಯದಕ್ಕಿಂತ ಚಿಕ್ಕದು","sw.rd2":"ಎರಡೂ ಸಂಖ್ಯೆಗಳು ಸಮ","sw.rd3":"ಎರಡು ಸಂಖ್ಯೆಗಳ ಮೊತ್ತ 7","sw.rd4":"ಸಿಹಿಗಳು ಮಕ್ಕಳಲ್ಲಿ ಸಮವಾಗಿ ಹಂಚುತ್ತವೆ (ಮೊದಲ ಸಂಖ್ಯೆ ಎರಡನೆಯದನ್ನು ನಿಖರವಾಗಿ ಭಾಗಿಸುತ್ತದೆ)","sw.try1":"ಪ್ರಯತ್ನಿಸಿ: n(A) ಅನ್ನು ಒಂದು ಬದಲಿಸಿ, ಗ್ರಿಡ್‌ನಲ್ಲಿ {Q} ಚುಕ್ಕೆಗಳ ಇಡೀ ಕಾಲಂ ಬರುವುದನ್ನು ಅಥವಾ ಮಾಯವಾಗುವುದನ್ನು ನೋಡಿ.","sw.tryN":"ಪ್ರಯತ್ನಿಸಿ: n(A) ಅನ್ನು ಒಂದು ಬದಲಿಸಿ, ಗ್ರಿಡ್‌ನಲ್ಲಿ {Q} ಚುಕ್ಕೆಗಳ ಇಡೀ ಕಾಲಂ ಬರುವುದನ್ನು ಅಥವಾ ಮಾಯವಾಗುವುದನ್ನು ನೋಡಿ.",
  "name":"ಕ್ರಮಿತ ಜೋಡಿಗಳು, ಕಾರ್ಟೀಸಿಯನ್ ಗುಣಲಬ್ಧ ಮತ್ತು ಸಂಬಂಧಗಳು",
  "fsub":"A × B ಎಂದರೆ a ∈ A, b ∈ B ಆಗಿರುವ ಎಲ್ಲಾ ಕ್ರಮಿತ ಜೋಡಿಗಳು (a, b) ಗಣ; A ಯಿಂದ B ಗೆ ಸಂಬಂಧ R ಎಂದರೆ A × B ಯ ಯಾವುದೇ ಉಪಗಣ",
  "idea":"A ಯ ಪ್ರತಿಯೊಂದು ಅಂಶವನ್ನು B ಯ ಪ್ರತಿಯೊಂದು ಅಂಶದೊಂದಿಗೆ ಜೋಡಿಸಿದರೆ p × q ಕ್ರಮಿತ ಜೋಡಿಗಳು ಸಿಗುತ್ತವೆ. ಕ್ರಮ ಮುಖ್ಯ: (a, b) ಮತ್ತು (b, a) ಬೇರೆ. ಒಂದು ನಿಯಮದಿಂದ ಕೆಲವು ಜೋಡಿಗಳನ್ನು ಆರಿಸಿದರೆ ಸಂಬಂಧ ಸಿಗುತ್ತದೆ.",
  "p.p":"n(A) = p","p.q":"n(B) = q","p.R":"ಸಂಬಂಧ R",
  "ex.outfit":"👕 ಅಂಗಿ ಮತ್ತು ಪ್ಯಾಂಟ್: ಉಡುಪು ಜೋಡಿಗಳು","ex.dice":"🎲 ಎರಡು ದಾಳಗಳು","ex.seats":"🎬 ಸಿನಿಮಾ ಆಸನಗಳು (ಸಾಲು, ಆಸನ)","ex.sweets":"🍬 ಸಿಹಿಯನ್ನು ಸಮವಾಗಿ ಹಂಚುವುದು",
  "outfit.a":"ಅಂಗಿಗಳು","outfit.b":"ಪ್ಯಾಂಟ್‌ಗಳು","dice.a":"ಮೊದಲ ದಾಳ","dice.b":"ಎರಡನೇ ದಾಳ","seats.a":"ಸಾಲುಗಳು","seats.b":"ಆಸನ ಸಂಖ್ಯೆಗಳು","sweets.a":"ಮಕ್ಕಳು","sweets.b":"ಸಿಹಿತಿಂಡಿಗಳು",
  "v.nrel":"A ಯಿಂದ B ಗೆ ಸಂಬಂಧಗಳು",
  "t1":"A = {A} ಮತ್ತು B = {B}. A × B ಎಂದರೆ a ∈ A, b ∈ B ಆಗಿರುವ ಎಲ್ಲಾ ಕ್ರಮಿತ ಜೋಡಿಗಳು (a, b): n(A × B) = {p} × {q} = {n}.",
  "t2":"ಕ್ರಮ ಮುಖ್ಯ: (1, 2) ≠ (2, 1). ಎರಡು ಕ್ರಮಿತ ಜೋಡಿಗಳ ಮೊದಲ ಅಂಶಗಳು ಸಮವಾಗಿದ್ದು ಎರಡನೇ ಅಂಶಗಳೂ ಸಮವಾಗಿದ್ದರೆ ಮಾತ್ರ ಅವು ಸಮ. B × A ಯಲ್ಲೂ {n} ಜೋಡಿಗಳಿವೆ, ಆದರೆ A = B ಅಲ್ಲದಿದ್ದರೆ A × B ≠ B × A.",
  "t3":"A ಯಿಂದ B ಗೆ ಸಂಬಂಧ ಎಂದರೆ A × B ಯ ಯಾವುದೇ ಉಪಗಣ. ನಿಯಮ {rule} ನಿಂದ: R = {R}, n(R) = {nr}. ಪ್ರದೇಶ (ಮೊದಲ ಅಂಶಗಳು) = {dom}, ವ್ಯಾಪ್ತಿ (ಎರಡನೇ ಅಂಶಗಳು) = {rng}, ಸಹಪ್ರದೇಶ = B.",
  "t3e":"A ಯಿಂದ B ಗೆ ಸಂಬಂಧ ಎಂದರೆ A × B ಯ ಯಾವುದೇ ಉಪಗಣ. ನಿಯಮ {rule} ಅನ್ನು A × B ಯ ಯಾವ ಜೋಡಿಯೂ ಪೂರೈಸುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ R = ∅, ಶೂನ್ಯ ಸಂಬಂಧ.",
  "t3all":"ಇಲ್ಲಿ R ಇಡೀ A × B: A ಯ ಪ್ರತಿಯೊಂದು ಅಂಶವೂ B ಯ ಪ್ರತಿಯೊಂದು ಅಂಶಕ್ಕೆ ಸಂಬಂಧಿಸಿದೆ. ಪ್ರದೇಶ = {dom}, ವ್ಯಾಪ್ತಿ = {rng}, ಸಹಪ್ರದೇಶ = B.",
  "t4.outfit":"ಪ್ರತಿ ಉಡುಪು ಒಂದು ಕ್ರಮಿತ ಜೋಡಿ (ಅಂಗಿ, ಪ್ಯಾಂಟ್): {n} ಉಡುಪುಗಳು. ಕೇಳಿ: ಇನ್ನೊಂದು ಅಂಗಿ ಸೇರಿದರೆ ಎಷ್ಟು ಹೊಸ ಉಡುಪುಗಳು? ({q})",
  "t4.dice":"ಎರಡು ದಾಳಗಳು A × B ಯ {n} ಕ್ರಮಿತ ಜೋಡಿಗಳನ್ನು ಕೊಡುತ್ತವೆ; (2, 5) ಮತ್ತು (5, 2) ಬೇರೆ ಎಸೆತಗಳು. ಕೇಳಿ: ಯಾವ ಮೊತ್ತಕ್ಕೆ ಹೆಚ್ಚು ಜೋಡಿಗಳಿವೆ?",
  "t4.seats":"ಆಸನವನ್ನು ಕ್ರಮಿತ ಜೋಡಿ (ಸಾಲು, ಆಸನ ಸಂಖ್ಯೆ) ಯಿಂದ ಹೆಸರಿಸುತ್ತಾರೆ: (2, 3) ಮತ್ತು (3, 2) ಬೇರೆ ಆಸನಗಳು. {p} ಸಾಲುಗಳು × {q} ಆಸನಗಳು = {n} ಆಸನಗಳು.",
  "t4.sweets":"b ಸಿಹಿತಿಂಡಿಗಳನ್ನು a ಮಕ್ಕಳಿಗೆ ಸಮವಾಗಿ ಹಂಚಲು ಸಾಧ್ಯವಾದರೆ (a, b) ∈ R. ಕೇಳಿ: ಎಷ್ಟು ಸಿಹಿತಿಂಡಿಗಳನ್ನು 1, 2 ಮತ್ತು 3 ಮಕ್ಕಳಿಗೆ ಸಮವಾಗಿ ಹಂಚಬಹುದು?",
  "t5":"{n} ಜೋಡಿಗಳಲ್ಲಿ ಪ್ರತಿಯೊಂದೂ ಸಂಬಂಧದಲ್ಲಿ ಇರುತ್ತದೆ ಅಥವಾ ಇರುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ A ಯಿಂದ B ಗೆ {pw} = {nrel} ಬೇರೆ ಬೇರೆ ಸಂಬಂಧಗಳು.",
  "q1":"ಫಲಕದಲ್ಲಿ: A = {A}, B = {B} ಮತ್ತು R = ｛(a, b) ∈ A × B : {rule}｝. n(A × B) ಕಂಡುಹಿಡಿದು, R ಅನ್ನು ಪಟ್ಟಿ ರೂಪದಲ್ಲಿ ಬರೆದು ಅದರ ಪ್ರದೇಶ ಮತ್ತು ವ್ಯಾಪ್ತಿ ತಿಳಿಸಿ.",
  "s1c":"ಪ್ರದೇಶ = {dom}, ವ್ಯಾಪ್ತಿ = {rng}",
  "q2":"n(A) = {p} ಮತ್ತು n(B) = {q}. n(A × B), n(B × A) ಮತ್ತು A ಯಿಂದ B ಗೆ ಸಂಬಂಧಗಳ ಸಂಖ್ಯೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s2b":"ಸಂಬಂಧಗಳ ಸಂಖ್ಯೆ = 2 ರ ಘಾತ {n} = {pw} = {v}","a2":"{n}, {n} ಮತ್ತು {v} ಸಂಬಂಧಗಳು",
  "q3":"(x + {a}, {b}) = ({c}, y − {d}). x ಮತ್ತು y ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s3a":"ಸಮ ಕ್ರಮಿತ ಜೋಡಿಗಳು: ಮೊದಲ ಅಂಶಗಳು ಸಮ ಮತ್ತು ಎರಡನೇ ಅಂಶಗಳು ಸಮ",
  "q4":"A = {A} ಮತ್ತು B = {B}. A × B ಅನ್ನು ಪಟ್ಟಿ ರೂಪದಲ್ಲಿ ಬರೆಯಿರಿ.",
  "s4a":"A ಯ ಪ್ರತಿಯೊಂದು ಅಂಶವನ್ನು B ಯ ಪ್ರತಿಯೊಂದು ಅಂಶದೊಂದಿಗೆ ಜೋಡಿಸಿ, A ಮೊದಲು",
  "q5":"A × B = {L}. A ಮತ್ತು B ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s5a":"A = ಮೊದಲ ಅಂಶಗಳು, B = ಎರಡನೇ ಅಂಶಗಳು",
  "c.dom":"ಪ್ರದೇಶ","c.rng":"ವ್ಯಾಪ್ತಿ","c.cod":"ಸಹಪ್ರದೇಶ"
 }
},
// words a teacher may type: law = the topic, ex.<id> = each example; cpw = route boost; rdiv/rsum/rlt/req/rall pick the relation in parse()
kw:{
  en:{law:["cartesian product","ordered pair","relation from a to b","number of relations","n(a x b)"],
    ex:{outfit:["shirt","trouser","outfit"],dice:["dice","die "],seats:["cinema","seat","theatre"],sweets:["sweet","candies","share equally","children"]},
    param:{p:["first set"],q:["second set"]},
    cpw:["cartesian product","ordered pair","relation from a to b"],
    rdiv:["divides","is a factor of","share equally","shared equally"],rsum:["sum","add up to","total of 7"],rlt:["less than"],req:["equal pairs","same number"],rall:["cartesian product","all pairs","all ordered pairs","outfits"]},
  es:{law:["producto cartesiano","par ordenado","pares ordenados","relación de a en b"],
    ex:{outfit:["camisa","pantal"],dice:["dados","dado "],seats:["cine","butaca","asiento"],sweets:["caramelo","reparten","repartir"]},
    param:{p:["primer conjunto"],q:["segundo conjunto"]},
    cpw:["cartesiano","par ordenado","pares ordenados"],
    rdiv:["divide a","por igual"],rsum:["suma"],rlt:["menor que"],req:["iguales"],rall:["producto cartesiano","todos los pares"]},
  hi:{law:["कार्तीय गुणन","क्रमित युग्म","संबंधों की संख्या"],
    ex:{outfit:["कमीज़","कमीज","पतलून","पोशाक"],dice:["पासे","पासा"],seats:["सिनेमा","सीट"],sweets:["मिठाई","बराबर बाँट"]},
    param:{p:["पहला समुच्चय"],q:["दूसरा समुच्चय"]},
    cpw:["कार्तीय","क्रमित युग्म"],
    rdiv:["बराबर बाँट","भाग देता"],rsum:["योग"],rlt:["से कम","से छोटा"],req:["बराबर संख्या"],rall:["कार्तीय गुणन","सभी युग्म"]},
  te:{law:["కార్తీజియన్ లబ్ధ","క్రమ యుగ్మ","సంబంధాల సంఖ్య"],
    ex:{outfit:["చొక్కా","ప్యాంటు","ప్యాంట్ల"],dice:["పాచిక"],seats:["సినిమా","సీటు","సీట్లు"],sweets:["మిఠాయి","సమానంగా పంచ"]},
    param:{p:["మొదటి సమితి"],q:["రెండవ సమితి"]},
    cpw:["కార్తీజియన్","క్రమ యుగ్మ"],
    rdiv:["సమానంగా పంచ","భాగిస్తుంది"],rsum:["మొత్తం 7","మొత్తం"],rlt:["కంటే తక్కువ","కంటే చిన్న"],req:["సమాన సంఖ్య"],rall:["కార్తీజియన్ లబ్ధ","అన్ని యుగ్మాలు"]},
  ta:{law:["கார்டீசியன் பெருக்கல்","வரிசைச் சோடி","உறவுகளின் எண்ணிக்கை"],
    ex:{outfit:["சட்டை","கால்சட்டை"],dice:["பகடை"],seats:["திரையரங்","இருக்கை"],sweets:["இனிப்பு","சமமாகப் பகிர"]},
    param:{p:["முதல் கணம்"],q:["இரண்டாம் கணம்"]},
    cpw:["கார்டீசியன்","வரிசைச் சோடி"],
    rdiv:["சமமாகப் பகிர","வகுக்கும்"],rsum:["கூட்டுத்தொகை"],rlt:["விடக் குறைவு","விடச் சிறிய"],req:["சம எண்"],rall:["கார்டீசியன் பெருக்கல்","எல்லாச் சோடி"]},
  kn:{law:["ಕಾರ್ಟೀಸಿಯನ್ ಗುಣಲಬ್ಧ","ಕ್ರಮಿತ ಜೋಡಿ","ಸಂಬಂಧಗಳ ಸಂಖ್ಯೆ"],
    ex:{outfit:["ಅಂಗಿ","ಪ್ಯಾಂಟ್"],dice:["ದಾಳ"],seats:["ಸಿನಿಮಾ","ಆಸನ"],sweets:["ಸಿಹಿ","ಸಮವಾಗಿ ಹಂಚ"]},
    param:{p:["ಮೊದಲ ಗಣ"],q:["ಎರಡನೇ ಗಣ"]},
    cpw:["ಕಾರ್ಟೀಸಿಯನ್","ಕ್ರಮಿತ ಜೋಡಿ"],
    rdiv:["ಸಮವಾಗಿ ಹಂಚ","ಭಾಗಿಸುತ್ತದೆ"],rsum:["ಮೊತ್ತ"],rlt:["ಕ್ಕಿಂತ ಕಡಿಮೆ","ಕ್ಕಿಂತ ಚಿಕ್ಕ"],req:["ಸಮಾನ ಸಂಖ್ಯೆ"],rall:["ಕಾರ್ಟೀಸಿಯನ್ ಗುಣಲಬ್ಧ","ಎಲ್ಲಾ ಜೋಡಿ"]}
}
});
})(window.TB);
