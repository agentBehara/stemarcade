// Recursion (base case, call stack, factorial, Fibonacci, Towers of Hanoi, fractal tree) — STEM Arcade Teacher Board topic.
// One file = one topic: scene, numbers, talk points, problems, prompt parsing and every string in 6 languages. Brief: /home/claude/t/TEACH_TOPIC_BRIEF.md.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick,rint}=TB;
const ID='recursion', tx=TB.tr(ID);
const txt=(c,s,x,y,col,size,al,mw)=>{ c.fillStyle=col; c.font='800 '+size+'px '+CF; c.textAlign=al||'center'; c.textBaseline='middle'; c.fillText(s,x,y,mw); };
const COL=['#ff8a65','#4fc3f7','#aed581','#ffd54f','#ba68c8','#4db6ac','#f06292','#90a4ae'];
const fact=n=>{ let f=1; for(let i=2;i<=n;i++) f*=i; return f; };
const fib=n=>{ let a=0,b=1; for(let i=0;i<n;i++){ const t=a+b; a=b; b=t; } return a; };
const hmoves=m=>{ const out=[]; const go=(k,a,b,c)=>{ if(k===0) return; go(k-1,a,c,b); out.push([a,b]); go(k-1,c,b,a); }; go(m,0,2,1); return out; };
const HM={}; for(let m=1;m<=6;m++) HM[m]=hmoves(m);
TB.topic({
id:ID, subj:'math', ord:127, short:'f(n) = n × f(n − 1), f(0) = 1',
hint:[],
route:[{re:'recursion|recursive|base case|call stack|fractal tree|recursividad|recursi[oó]n|recursivo|caso base|पुनरावर्त|आधार स्थिति|పునరావృత|ప్రాథమిక సందర్భం|தன்னழைப்பு|சுழல்நிலை|அடிப்படை நிலை|ಪುನರಾವರ್ತನ|ಮೂಲ ಸ್ಥಿತಿ',s:16}],
formula:'f(n) = n × f(n − 1), f(0) = 1  ·  moves(n) = 2ⁿ − 1',
params:{ n:{l:'p.n',u:'',min:1,max:20,step:1} },
examples:[
  {id:'fact',set:{n:5}},
  {id:'fib',set:{n:6}},
  {id:'hanoi',set:{n:3}},
  {id:'tree',set:{n:6}}
],
calc(p){ const n=Math.round(clamp(+p.n||1,1,20)); return {n,f:fact(n),fb:fib(n),calls:2*fib(n+1)-1,moves:Math.pow(2,n)-1,br:Math.pow(2,n)-1}; },
vals(p,r,ex){ const id=ex.id;
  if(id==='fact') return [['n',fmt(r.n)],['n!',fmt(r.f)],[tx('v.calls'),fmt(r.n+1)],[tx('v.depth'),fmt(r.n+1)]];
  if(id==='fib') return [['n',fmt(r.n)],['F(n)',fmt(r.fb)],[tx('v.calls'),fmt(r.calls)],[tx('v.loop'),fmt(r.n)]];
  if(id==='hanoi') return [[tx('v.disks'),fmt(r.n)],[tx('v.moves'),fmt(r.moves)],[tx('v.time'),fmt(r.moves)+' s']];
  return [[tx('v.depth'),fmt(r.n)],[tx('v.branches'),fmt(r.br)],[tx('v.tips'),fmt(Math.pow(2,r.n-1))]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const id=ex.id, n=r.n, out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const v={n,n1:n-1,n2:n-2,list:n<=4?[...Array(n)].map((_,i)=>n-i).join(' × '):`${n} × ${n-1} × … × 1`,f:fmt(r.f),fb:fmt(r.fb),calls:fmt(r.calls),moves:fmt(r.moves),br:fmt(r.br),top:fmt(Math.pow(2,n-1))};
  out.push(S({fact:'fact',fib:'fib',hanoi:n===1?'hanoi1':'hanoi',tree:n===1?'tree1':'tree'}[id],v));
  out.push(S('idea'));
  out.push(S(id==='fact'?'fact2':id==='fib'&&n<=2?'fibBase':id==='fib'?'fib2':id==='hanoi'&&n===1?'hanoiBase':id==='hanoi'?'hanoi2':r.br===1?'tree2one':'tree2',v));
  out.push(S(id==='fact'?'endJump':'endDouble'));
  return out; },
talk(p,r,ex){ const id=ex.id, v={n:fmt(r.n),f:fmt(r.f),c:fmt(r.calls),b:fmt(r.fb),m:fmt(r.moves),k:fmt(r.br),n1:fmt(r.n+1),t:fmt(Math.pow(2,r.n-1))};
  return [tx('t1.'+id,v),tx('t2'),tx('t3.'+id,v),tx('t4'),tx('t5')]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, done=t>=999, ink=THEME.ink;
  sky(c,W,H);
  label(c,tx('ex.'+id),300,26,THEME.gold,17);
  let line=1;
  if(id==='fact'){
    const n=r.n, show=Math.min(n,8), cyc=2*(n+1)+3, ph=done?cyc:Math.floor(t*1.6)%cyc;
    const up=Math.min(ph,n+1), ret=Math.max(0,ph-(n+1));
    const frames=Math.max(0,up-ret);
    for(let i=0;i<Math.min(frames,show+1);i++){ const k=n-i, y=470-i*44, isTop=i===frames-1;
      c.fillStyle=isTop?THEME.gold:COL[i%8]; rr(c,90,y-34,320,38,8); c.fill();
      txt(c,(k>n-show||k===0?'':'… ')+'f('+k+')'+(k===0?' = 1  '+tx('c.base'):' = '+k+' × f('+(k-1)+')'),250,y-15,'#1e2240',15,'center',310); }
    if(frames>show+1) txt(c,'⋮ '+fmt(frames-show-1),250,470-(show+1)*44+10,THEME.muted,14);
    if(ret>0) label(c,tx('c.ret',{v:fmt(fact(Math.min(ret-1,n)))}),250,90,THEME.good,15);
    txt(c,tx('c.stack'),450,470,THEME.muted,13,'left',150);
    line=ph<=n?2:3;
  } else if(id==='fib'){
    const m=Math.min(r.n,5), ph=done?99:Math.floor(t*3)%40; let cnt=0;
    const node=(k,x,y,span,d)=>{ cnt++; const me=cnt; if(k>=2&&d<5){ c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(x,y); c.lineTo(x-span,y+70); c.moveTo(x,y); c.lineTo(x+span,y+70); c.stroke(); node(k-1,x-span,y+70,span/2,d+1); node(k-2,x+span,y+70,span/2,d+1); }
      const on=me<=ph; c.fillStyle=on?(k<2?THEME.good:THEME.gold):THEME.panel; c.beginPath(); c.arc(x,y,16,0,7); c.fill(); txt(c,'F'+k,x,y,on?'#1e2240':ink,12); };
    node(m,300,90,140,0);
    if(r.n>5) txt(c,tx('c.more',{c:fmt(r.calls)}),300,490,THEME.muted,13,'center',540);
    line=ph<cnt?2:3;
  } else if(id==='hanoi'){
    const m=Math.min(r.n,6), mv=HM[m], k=done?mv.length:Math.floor(t*1.5)%(mv.length+3), st=[[],[],[]];
    for(let d=m;d>=1;d--) st[0].push(d); for(let i=0;i<Math.min(k,mv.length);i++){ const [a,b]=mv[i]; st[b].push(st[a].pop()); }
    [110,300,490].forEach((x,i)=>{ c.fillStyle=THEME.muted; c.fillRect(x-4,230,8,250); c.fillRect(x-80,478,160,8); txt(c,['A','B','C'][i],x,505,THEME.muted,14);
      st[i].forEach((d,j)=>{ const w=30+d*20; c.fillStyle=COL[d%8]; rr(c,x-w/2,456-j*26,w,22,8); c.fill(); }); });
    label(c,tx('c.move',{k:fmt(Math.min(k,mv.length)),m:fmt(mv.length)}),300,110,THEME.gold,16);
    if(r.n>6) txt(c,tx('c.big',{m:fmt(r.moves)}),300,150,THEME.muted,13,'center',540);
    line=2+(k%2);
  } else {
    const d=r.n, grow=done?d:Math.min(d,1+Math.floor(t*1.2)%(d+2));
    const br=(x,y,a,len,k)=>{ if(k>grow||k>10) return; const x2=x+len*Math.cos(a), y2=y-len*Math.sin(a); c.strokeStyle=k===grow?THEME.good:'#8d6e63'; c.lineWidth=Math.max(1,9-k); c.beginPath(); c.moveTo(x,y); c.lineTo(x2,y2); c.stroke(); br(x2,y2,a+0.45,len*0.72,k+1); br(x2,y2,a-0.45,len*0.72,k+1); };
    br(300,500,Math.PI/2,110,1);
    label(c,tx('c.level',{k:fmt(grow)}),300,60,THEME.gold,15);
    line=grow<d?3:2;
  }
  c.fillStyle=THEME.panel; rr(c,612,70,334,230,12); c.fill();
  txt(c,tx('c.code'),626,88,THEME.muted,13,'left',300);
  for(let i=1;i<=3;i++){ const on=i===line; if(on){ c.fillStyle='rgba(255,201,77,0.25)'; c.fillRect(616,102+(i-1)*62,326,58); }
    txt(c,tx('k.'+id+i),632,131+(i-1)*62,on?THEME.gold:ink,14,'left',304); }
  const L=id==='fact'?['n! = '+fmt(r.f),tx('c.calls',{c:fmt(r.n+1)})]:id==='fib'?['F('+r.n+') = '+fmt(r.fb),tx('c.calls',{c:fmt(r.calls)}),tx('c.loopn',{n:fmt(r.n)})]
    :id==='hanoi'?['2ⁿ − 1 = '+fmt(r.moves),tx('c.calls',{c:fmt(r.moves)})]:['2ⁿ − 1 = '+fmt(r.br),tx('c.branches',{k:fmt(r.br)})];
  readout(c,L,612,320);
  txt(c,tx('c.rule'),779,470,THEME.good,14,'center',330);
},
problems(p,r,ex){
  const id=ex.id; let cur;
  if(id==='fact') cur={from:true,q:tx('q1.fact',{n:fmt(r.n)}),steps:[`f(${r.n}) = ${r.n} × f(${r.n-1}) = … = ${Array.from({length:Math.min(r.n,8)},(_,i)=>r.n-i).join(' × ')}${r.n>8?' × …':''} × f(0)`,tx('s.base')],ans:fmt(r.n)+'! = '+fmt(r.f)};
  else if(id==='fib') cur={from:true,q:tx('q1.fib',{n:fmt(r.n)}),steps:['F(n) = F(n − 1) + F(n − 2),  F(0) = 0, F(1) = 1',tx('s.calls',{c:fmt(r.calls)})],ans:tx('a.fib',{b:fmt(r.fb),c:fmt(r.calls)})};
  else if(id==='hanoi') cur={from:true,q:tx('q1.hanoi',{n:fmt(r.n)}),steps:['M(n) = 2 × M(n − 1) + 1,  M(1) = 1',`2^${r.n} − 1 = ${fmt(r.moves)}`],ans:tx('a.moves',{m:fmt(r.moves)})};
  else cur={from:true,q:tx('q1.tree',{n:fmt(r.n)}),steps:['b(n) = 1 + 2 × b(n − 1),  b(1) = 1',`2^${r.n} − 1 = ${fmt(r.br)}`],ans:tx('a.br',{k:fmt(r.br)})};
  const k2=pick([3,4,5,6]);
  const q2={q:tx('q2',{n:k2}),steps:[Array.from({length:k2+1},(_,i)=>'f('+(k2-i)+')').join(' → '),tx('s2',{n:k2,f:fmt(fact(k2))})],ans:tx('a2',{c:k2+1,f:fmt(fact(k2))})};
  const n3=pick([4,5,7,10]);
  const q3={q:tx('q1.hanoi',{n:n3}),steps:['M(n) = 2 × M(n − 1) + 1',`2^${n3} − 1 = ${Math.pow(2,n3)-1}`],ans:tx('a.moves',{m:Math.pow(2,n3)-1})};
  const n4=pick([5,6,8,10]);
  const q4={q:tx('q4',{n:n4}),steps:[tx('s4a',{c:2*fib(n4+1)-1}),tx('s4b',{n:n4})],ans:tx('a4',{c:2*fib(n4+1)-1,n:n4})};
  const q5={q:tx('q5'),steps:[tx('s5a'),tx('s5b')],ans:tx('a5')};
  const n6=pick([5,10,20,50]);
  const q6={q:tx('q6',{n:n6}),steps:['S(n) = n + S(n − 1),  S(0) = 0',`${n6} × ${n6+1} ÷ 2 = ${n6*(n6+1)/2}`],ans:'S('+n6+') = '+(n6*(n6+1)/2)};
  return [cur,q2,q3,q4,q5,q6];
},
parse(q,nums,setP,x){ const b=nums.filter(n=>!n.kind); if(b.length){ setP('n',b[0].v); b[0].kind='used'; } },
tests:[
  ["en","recursion: factorial of 5 with a call stack and base case","fact",{"n":5}],
  ["en","recursive Fibonacci F(6): count the calls, recursion vs loop","fib",{"n":6}],
  ["en","Towers of Hanoi with 3 disks, recursive solution","hanoi",{"n":3}],
  ["en","recursive fractal tree with 6 levels","tree",{"n":6}],
  ["es","recursividad: factorial de 4, caso base","fact",{"n":4}],
  ["es","recursividad: torres de Hanoi con 5 discos","hanoi",{"n":5}],
  ["hi","पुनरावर्तन: 5 का क्रमगुणित, आधार स्थिति","fact",{"n":5}],
  ["hi","पुनरावर्तन: हनोई की मीनार, 4 चकतियाँ","hanoi",{"n":4}],
  ["te","పునరావృతం: ఫిబొనాకి 6, పిలుపులు లెక్కించు","fib",{"n":6}],
  ["te","పునరావృత ఫ్రాక్టల్ చెట్టు, 5 స్థాయిలు","tree",{"n":5}],
  ["ta","தன்னழைப்பு: 5 இன் தொடர்பெருக்கம்","fact",{"n":5}],
  ["ta","தன்னழைப்பு: ஹனோய் கோபுரம், 3 வட்டுகள்","hanoi",{"n":3}],
  ["kn","ಪುನರಾವರ್ತನ: ಫಿಬೊನಾಚಿ 7","fib",{"n":7}],
  ["kn","ಪುನರಾವರ್ತನ ಫ್ರ್ಯಾಕ್ಟಲ್ ಮರ, 6 ಮಟ್ಟ","tree",{"n":6}]
],
i18n:{
 en:{
   "sw.fact":"We want {n}! (\"{n} factorial\"): {list}.","sw.fib":"Rabbit numbers (Fibonacci): each number is the two before it added: 1, 1, 2, 3, 5, 8… We want number {n}.","sw.hanoi1":"Towers of Hanoi: move {n} disk to another peg, one at a time, never putting a big disk on a smaller one.","sw.hanoi":"Towers of Hanoi: move {n} disks to another peg, one at a time, never putting a big disk on a smaller one.","sw.tree1":"A tree grows: each branch splits into two smaller branches, {n} level deep.","sw.tree":"A tree grows: each branch splits into two smaller branches, {n} levels deep.","sw.idea":"<b>Recursion</b> means solving a problem by using a <b>smaller copy</b> of the same problem, until you reach a tiny case you can answer at once (the <b>base case</b>).","sw.fact2":"{n}! = {n} × {n1}!, and so on down to 0! = 1. Then the answers multiply back up: {n}! = <b>{f}</b>.","sw.fibBase":"F({n}) is a base case: it is just <b>1</b>.","sw.fib2":"F({n}) = F({n1}) + F({n2}) gives <b>{fb}</b>. But it re-works the same numbers again and again: {calls} calls, where a simple loop needs only {n} steps.","sw.hanoiBase":"With 1 disk, just move it: <b>1 move</b>. That is the base case.","sw.hanoi2":"Move the top {n1} out of the way, move the biggest, then put the {n1} back on top. Each extra disk doubles the work: 2 multiplied by itself {n} times, minus 1 = <b>{moves} moves</b>.","sw.tree2one":"Level 1 has 1 branch, then 2, 4, 8… Total: <b>{br} branch</b>, with {top} at the top level.","sw.tree2":"Level 1 has 1 branch, then 2, 4, 8… Total: <b>{br} branches</b>, with {top} at the top level.","sw.endJump":"Without a base case it would never stop. Try it: add 1 to n and watch the answer jump.","sw.endDouble":"Without a base case it would never stop. Try it: add 1 to n and watch the answer roughly double.",
  "name":"Recursion: Functions that Call Themselves",
  "fsub":"a recursive definition has a base case that stops and a recursive case that calls itself on a smaller problem; each call waits on the call stack",
  "idea":"A recursive function solves a problem by calling itself on a smaller version of the same problem, until it reaches a base case it can answer directly. The calls pile up on the call stack and then return one by one. Without a base case the calls never stop.",
  "p.n":"n (size of the problem)",
  "ex.fact":"🔢 Factorial and the call stack","ex.fib":"🐇 Fibonacci call tree","ex.hanoi":"🗼 Towers of Hanoi","ex.tree":"🌳 Fractal tree in nature",
  "v.calls":"calls made","v.depth":"stack depth","v.loop":"loop steps","v.disks":"disks","v.moves":"moves","v.time":"at 1 move per second","v.branches":"branches","v.tips":"tips at the top level",
  "c.base":"(base case)","c.ret":"returning: {v}","c.stack":"call stack","c.more":"full tree: {c} calls","c.move":"move {k} of {m}","c.big":"all disks: {m} moves","c.level":"level {k}","c.code":"step-through code",
  "c.calls":"calls: {c}","c.loopn":"a loop needs only {n} steps","c.branches":"branches: {k}","c.rule":"base case + smaller problem",
  "k.fact1":"f(n):","k.fact2":"  if n = 0: return 1   (base case)","k.fact3":"  return n × f(n − 1)",
  "k.fib1":"F(n): if n < 2: return n","k.fib2":"  return F(n − 1) + F(n − 2)","k.fib3":"  same calls repeat many times",
  "k.hanoi1":"move(n, A → C):","k.hanoi2":"  move(n − 1, A → B); big disk A → C","k.hanoi3":"  move(n − 1, B → C)",
  "k.tree1":"branch(length, level):","k.tree2":"  if level = n: stop   (base case)","k.tree3":"  draw; branch left and right, 0.7 × length",
  "t1.fact":"f({n}) calls f({n} − 1), and so on down to f(0) = 1: {n1} frames on the stack. Then the answers multiply on the way back: {n}! = {f}.",
  "t1.fib":"Recursive F({n}) = {b} makes {c} calls, because F(n − 2) is worked out again inside F(n − 1). A loop needs only {n} steps.",
  "t1.hanoi":"To move {n} disks: move {n} − 1 out of the way, move the biggest, move the {n} − 1 back on top. That gives 2ⁿ − 1 = {m} moves.",
  "t1.tree":"Each branch grows two smaller branches, which do the same, down to level {n}: {k} branches in all, {t} tips at the top.",
  "t2":"Every recursion needs a base case and a step that makes the problem smaller. Each call waits on the call stack until the smaller call returns.",
  "t3.fact":"Ask: what happens with no base case? (The calls never end; the stack runs out of memory: a stack overflow.)",
  "t3.fib":"Ask: why is the loop faster here? Saving answers already found (memoisation) makes recursion fast too.",
  "t3.hanoi":"Ask: one more disk doubles the moves. 20 disks at one move a second takes about 12 days!",
  "t3.tree":"Ask: where do you see this pattern? Ferns, river deltas, lungs and lightning all branch again and again.",
  "t4":"Recursion vs iteration: any recursion can be written as a loop. Recursion is clearer for self-similar problems (trees, folders, fractals); loops use less memory.",
  "t5":"Real uses: searching folders inside folders, drawing fractals, sorting (merge sort), and solving puzzles by trying smaller cases.",
  "q1.fact":"On the board: trace f({n}) where f(n) = n × f(n − 1) and f(0) = 1.","s.base":"the base case f(0) = 1 stops the calls; multiply back up",
  "q1.fib":"On the board: how many calls does recursive F({n}) make, and what is F({n})?","s.calls":"calls(n) = calls(n − 1) + calls(n − 2) + 1 = {c}","a.fib":"F = {b}, {c} calls",
  "q1.hanoi":"How many moves does it take to solve the Towers of Hanoi with {n} disks?","a.moves":"{m} moves",
  "q1.tree":"On the board: a fractal tree with {n} levels; each branch splits into 2. How many branches in all?","a.br":"{k} branches",
  "q2":"How many calls are on the call stack at the deepest point when computing f({n}) = {n}!?","s2":"then they return: {n}! = {f}","a2":"{c} calls; result {f}",
  "q4":"Recursive F({n}) makes how many calls? How many steps does a loop need?","s4a":"recursive calls = {c}","s4b":"a loop adds pairs: {n} steps","a4":"{c} calls vs {n} loop steps",
  "q5":"A function f(n) returns n × f(n − 1) but has no base case. What happens when you run f(3)?","s5a":"f(3) → f(2) → f(1) → f(0) → f(−1) → …","s5b":"nothing stops the calls; each waits on the stack","a5":"it never ends: stack overflow error",
  "q6":"S(n) = n + S(n − 1) with S(0) = 0. Find S({n})."
 },
 es:{
   "sw.fact":"Queremos {n}! (\"{n} factorial\"): {list}.","sw.fib":"Números de los conejos (Fibonacci): cada número es la suma de los dos anteriores: 1, 1, 2, 3, 5, 8… Queremos el número {n}.","sw.hanoi1":"Torres de Hanói: mueve {n} disco a otra varilla, de uno en uno, sin poner nunca un disco grande sobre uno más pequeño.","sw.hanoi":"Torres de Hanói: mueve {n} discos a otra varilla, de uno en uno, sin poner nunca un disco grande sobre uno más pequeño.","sw.tree1":"Un árbol crece: cada rama se divide en dos ramas más pequeñas, con {n} nivel de profundidad.","sw.tree":"Un árbol crece: cada rama se divide en dos ramas más pequeñas, con {n} niveles de profundidad.","sw.idea":"La <b>recursividad</b> consiste en resolver un problema usando una <b>copia más pequeña</b> del mismo problema, hasta llegar a un caso diminuto que puedes responder enseguida (el <b>caso base</b>).","sw.fact2":"{n}! = {n} × {n1}!, y así hasta 0! = 1. Luego las respuestas se multiplican de vuelta hacia arriba: {n}! = <b>{f}</b>.","sw.fibBase":"F({n}) es un caso base: vale simplemente <b>1</b>.","sw.fib2":"F({n}) = F({n1}) + F({n2}) da <b>{fb}</b>. Pero vuelve a calcular los mismos números una y otra vez: {calls} llamadas, cuando un bucle simple solo necesita {n} pasos.","sw.hanoiBase":"Con 1 disco, solo muévelo: <b>1 movimiento</b>. Ese es el caso base.","sw.hanoi2":"Aparta los {n1} de arriba, mueve el más grande y vuelve a poner los {n1} encima. Cada disco extra duplica el trabajo: 2 multiplicado por sí mismo {n} veces, menos 1 = <b>{moves} movimientos</b>.","sw.tree2one":"El nivel 1 tiene 1 rama, luego 2, 4, 8… Total: <b>{br} rama</b>, con {top} en el nivel de arriba.","sw.tree2":"El nivel 1 tiene 1 rama, luego 2, 4, 8… Total: <b>{br} ramas</b>, con {top} en el nivel de arriba.","sw.endJump":"Sin caso base nunca se detendría. Pruébalo: suma 1 a n y mira cómo salta la respuesta.","sw.endDouble":"Sin caso base nunca se detendría. Pruébalo: suma 1 a n y mira cómo la respuesta casi se duplica.",
  "name":"Recursividad: funciones que se llaman a sí mismas",
  "fsub":"una definición recursiva tiene un caso base que se detiene y un caso recursivo que se llama sobre un problema más pequeño; cada llamada espera en la pila de llamadas",
  "idea":"Una función recursiva resuelve un problema llamándose a sí misma sobre una versión más pequeña del mismo problema, hasta llegar a un caso base que responde directamente. Las llamadas se apilan en la pila de llamadas y luego vuelven una a una. Sin caso base las llamadas no paran nunca.",
  "p.n":"n (tamaño del problema)",
  "ex.fact":"🔢 Factorial y la pila de llamadas","ex.fib":"🐇 Árbol de llamadas de Fibonacci","ex.hanoi":"🗼 Torres de Hanoi","ex.tree":"🌳 Árbol fractal en la naturaleza",
  "v.calls":"llamadas hechas","v.depth":"profundidad de la pila","v.loop":"pasos del bucle","v.disks":"discos","v.moves":"movimientos","v.time":"a 1 movimiento por segundo","v.branches":"ramas","v.tips":"puntas en el último nivel",
  "c.base":"(caso base)","c.ret":"volviendo: {v}","c.stack":"pila de llamadas","c.more":"árbol completo: {c} llamadas","c.move":"movimiento {k} de {m}","c.big":"todos los discos: {m} movimientos","c.level":"nivel {k}","c.code":"código paso a paso",
  "c.calls":"llamadas: {c}","c.loopn":"un bucle necesita solo {n} pasos","c.branches":"ramas: {k}","c.rule":"caso base + problema menor",
  "k.fact1":"f(n):","k.fact2":"  si n = 0: devolver 1   (caso base)","k.fact3":"  devolver n × f(n − 1)",
  "k.fib1":"F(n): si n < 2: devolver n","k.fib2":"  devolver F(n − 1) + F(n − 2)","k.fib3":"  las mismas llamadas se repiten",
  "k.hanoi1":"mover(n, A → C):","k.hanoi2":"  mover(n − 1, A → B); disco grande A → C","k.hanoi3":"  mover(n − 1, B → C)",
  "k.tree1":"rama(largo, nivel):","k.tree2":"  si nivel = n: parar   (caso base)","k.tree3":"  dibujar; rama izquierda y derecha, 0.7 × largo",
  "t1.fact":"f({n}) llama a f({n} − 1), y así hasta f(0) = 1: {n1} marcos en la pila. Luego las respuestas se multiplican al volver: {n}! = {f}.",
  "t1.fib":"F({n}) recursivo = {b} hace {c} llamadas, porque F(n − 2) se vuelve a calcular dentro de F(n − 1). Un bucle necesita solo {n} pasos.",
  "t1.hanoi":"Para mover {n} discos: aparta {n} − 1, mueve el más grande y vuelve a poner los {n} − 1 encima. Son 2ⁿ − 1 = {m} movimientos.",
  "t1.tree":"Cada rama produce dos ramas más pequeñas que hacen lo mismo, hasta el nivel {n}: {k} ramas en total, {t} puntas arriba.",
  "t2":"Toda recursión necesita un caso base y un paso que achique el problema. Cada llamada espera en la pila hasta que vuelve la llamada menor.",
  "t3.fact":"Pregunta: ¿qué pasa sin caso base? (Las llamadas no acaban; la pila se queda sin memoria: desbordamiento de pila.)",
  "t3.fib":"Pregunta: ¿por qué aquí el bucle es más rápido? Guardar respuestas ya halladas (memorización) hace rápida también la recursividad.",
  "t3.hanoi":"Pregunta: un disco más duplica los movimientos. ¡20 discos a un movimiento por segundo tardan unos 12 días!",
  "t3.tree":"Pregunta: ¿dónde ves este patrón? Helechos, deltas de ríos, pulmones y rayos se ramifican una y otra vez.",
  "t4":"Recursividad frente a iteración: toda recursión puede escribirse como bucle. La recursividad es más clara para problemas autosemejantes (árboles, carpetas, fractales); los bucles usan menos memoria.",
  "t5":"Usos reales: buscar carpetas dentro de carpetas, dibujar fractales, ordenar (ordenamiento por mezcla) y resolver acertijos probando casos más pequeños.",
  "q1.fact":"En la pizarra: sigue f({n}) donde f(n) = n × f(n − 1) y f(0) = 1.","s.base":"el caso base f(0) = 1 detiene las llamadas; se multiplica al volver",
  "q1.fib":"En la pizarra: ¿cuántas llamadas hace F({n}) recursivo y cuánto vale F({n})?","s.calls":"llamadas(n) = llamadas(n − 1) + llamadas(n − 2) + 1 = {c}","a.fib":"F = {b}, {c} llamadas",
  "q1.hanoi":"¿Cuántos movimientos hacen falta para resolver las Torres de Hanoi con {n} discos?","a.moves":"{m} movimientos",
  "q1.tree":"En la pizarra: un árbol fractal de {n} niveles; cada rama se divide en 2. ¿Cuántas ramas hay en total?","a.br":"{k} ramas",
  "q2":"¿Cuántas llamadas hay en la pila en el punto más profundo al calcular f({n}) = {n}!?","s2":"luego vuelven: {n}! = {f}","a2":"{c} llamadas; resultado {f}",
  "q4":"¿Cuántas llamadas hace F({n}) recursivo? ¿Cuántos pasos necesita un bucle?","s4a":"llamadas recursivas = {c}","s4b":"un bucle suma pares: {n} pasos","a4":"{c} llamadas frente a {n} pasos de bucle",
  "q5":"Una función f(n) devuelve n × f(n − 1) pero no tiene caso base. ¿Qué pasa al ejecutar f(3)?","s5a":"f(3) → f(2) → f(1) → f(0) → f(−1) → …","s5b":"nada detiene las llamadas; cada una espera en la pila","a5":"no termina nunca: error de desbordamiento de pila",
  "q6":"S(n) = n + S(n − 1) con S(0) = 0. Halla S({n})."
 },
 hi:{
   "sw.fact":"हमें {n}! (\"{n} क्रमगुणित\") चाहिए: {list}।","sw.fib":"खरगोश संख्याएँ (फ़िबोनाची): हर संख्या अपने से पहले की दो संख्याओं का योग है: 1, 1, 2, 3, 5, 8… हमें संख्या {n} चाहिए।","sw.hanoi1":"हनोई की मीनारें: {n} चकती को दूसरी खूँटी पर ले जाओ, एक बार में एक, बड़ी चकती को कभी छोटी पर मत रखो।","sw.hanoi":"हनोई की मीनारें: {n} चकतियों को दूसरी खूँटी पर ले जाओ, एक बार में एक, बड़ी चकती को कभी छोटी पर मत रखो।","sw.tree1":"एक पेड़ बढ़ता है: हर शाखा दो छोटी शाखाओं में बँटती है, {n} स्तर गहरा।","sw.tree":"एक पेड़ बढ़ता है: हर शाखा दो छोटी शाखाओं में बँटती है, {n} स्तर गहरा।","sw.idea":"<b>पुनरावर्तन</b> का मतलब है किसी समस्या को उसी समस्या की <b>छोटी प्रति</b> से हल करना, जब तक तुम ऐसी नन्ही स्थिति तक न पहुँचो जिसका उत्तर तुरंत दे सको (<b>आधार स्थिति</b>)।","sw.fact2":"{n}! = {n} × {n1}!, और ऐसे ही नीचे 0! = 1 तक। फिर उत्तर वापस ऊपर गुणा होते हैं: {n}! = <b>{f}</b>।","sw.fibBase":"F({n}) आधार स्थिति है: यह बस <b>1</b> है।","sw.fib2":"F({n}) = F({n1}) + F({n2}) से <b>{fb}</b> मिलता है। पर यह वही संख्याएँ बार-बार दोबारा निकालता है: {calls} बुलावे, जबकि एक सरल लूप को बस {n} कदम चाहिए।","sw.hanoiBase":"1 चकती हो तो बस उसे हिला दो: <b>1 चाल</b>। यही आधार स्थिति है।","sw.hanoi2":"ऊपर की {n1} चकतियाँ रास्ते से हटाओ, सबसे बड़ी हिलाओ, फिर {n1} को वापस ऊपर रखो। हर अतिरिक्त चकती काम दोगुना करती है: 2 को खुद से {n} बार गुणा, घटा 1 = <b>{moves} चालें</b>।","sw.tree2one":"स्तर 1 पर 1 शाखा, फिर 2, 4, 8… कुल: <b>{br} शाखा</b>, सबसे ऊपरी स्तर पर {top}।","sw.tree2":"स्तर 1 पर 1 शाखा, फिर 2, 4, 8… कुल: <b>{br} शाखाएँ</b>, सबसे ऊपरी स्तर पर {top}।","sw.endJump":"आधार स्थिति के बिना यह कभी नहीं रुकेगा। करके देखो: n में 1 जोड़ो और उत्तर को उछलता देखो।","sw.endDouble":"आधार स्थिति के बिना यह कभी नहीं रुकेगा। करके देखो: n में 1 जोड़ो और उत्तर को लगभग दोगुना होता देखो।",
  "name":"पुनरावर्तन: स्वयं को बुलाने वाले फलन",
  "fsub":"पुनरावर्ती परिभाषा में एक आधार स्थिति होती है जो रोकती है और एक पुनरावर्ती चरण जो छोटी समस्या पर स्वयं को बुलाता है; हर बुलावा कॉल स्टैक पर प्रतीक्षा करता है",
  "idea":"पुनरावर्ती फलन किसी समस्या को उसी समस्या के छोटे रूप पर स्वयं को बुलाकर हल करता है, जब तक वह आधार स्थिति तक न पहुँचे जिसका उत्तर सीधे पता है। बुलावे कॉल स्टैक पर जमा होते हैं, फिर एक-एक कर लौटते हैं। आधार स्थिति के बिना बुलावे कभी नहीं रुकते।",
  "p.n":"n (समस्या का आकार)",
  "ex.fact":"🔢 क्रमगुणित और कॉल स्टैक","ex.fib":"🐇 फ़िबोनाची बुलावा वृक्ष","ex.hanoi":"🗼 हनोई की मीनार","ex.tree":"🌳 प्रकृति में भग्नाकार पेड़",
  "v.calls":"किए गए बुलावे","v.depth":"स्टैक की गहराई","v.loop":"लूप के चरण","v.disks":"चकतियाँ","v.moves":"चालें","v.time":"1 चाल प्रति सेकंड पर","v.branches":"शाखाएँ","v.tips":"ऊपरी स्तर के सिरे",
  "c.base":"(आधार स्थिति)","c.ret":"लौटते हुए: {v}","c.stack":"कॉल स्टैक","c.more":"पूरा वृक्ष: {c} बुलावे","c.move":"चाल {k} / {m}","c.big":"सभी चकतियाँ: {m} चालें","c.level":"स्तर {k}","c.code":"चरण-दर-चरण कोड",
  "c.calls":"बुलावे: {c}","c.loopn":"लूप को केवल {n} चरण चाहिए","c.branches":"शाखाएँ: {k}","c.rule":"आधार स्थिति + छोटी समस्या",
  "k.fact1":"f(n):","k.fact2":"  यदि n = 0: 1 लौटाओ   (आधार स्थिति)","k.fact3":"  n × f(n − 1) लौटाओ",
  "k.fib1":"F(n): यदि n < 2: n लौटाओ","k.fib2":"  F(n − 1) + F(n − 2) लौटाओ","k.fib3":"  वही बुलावे बार-बार दोहराते हैं",
  "k.hanoi1":"चलाओ(n, A → C):","k.hanoi2":"  चलाओ(n − 1, A → B); बड़ी चकती A → C","k.hanoi3":"  चलाओ(n − 1, B → C)",
  "k.tree1":"शाखा(लंबाई, स्तर):","k.tree2":"  यदि स्तर = n: रुको   (आधार स्थिति)","k.tree3":"  बनाओ; बाएँ और दाएँ शाखा, 0.7 × लंबाई",
  "t1.fact":"f({n}) f({n} − 1) को बुलाता है, और इसी तरह f(0) = 1 तक: स्टैक पर {n1} फ़्रेम। फिर लौटते हुए उत्तर गुणा होते हैं: {n}! = {f}।",
  "t1.fib":"पुनरावर्ती F({n}) = {b} कुल {c} बुलावे करता है, क्योंकि F(n − 2) फिर से F(n − 1) के भीतर निकाला जाता है। लूप को केवल {n} चरण चाहिए।",
  "t1.hanoi":"{n} चकतियाँ खिसकाने के लिए: {n} − 1 को रास्ते से हटाओ, सबसे बड़ी खिसकाओ, {n} − 1 को फिर ऊपर रखो। कुल 2ⁿ − 1 = {m} चालें।",
  "t1.tree":"हर शाखा से दो छोटी शाखाएँ निकलती हैं जो यही करती हैं, स्तर {n} तक: कुल {k} शाखाएँ, ऊपर {t} सिरे।",
  "t2":"हर पुनरावर्तन को एक आधार स्थिति और समस्या छोटी करने वाला चरण चाहिए। हर बुलावा स्टैक पर तब तक रुकता है जब तक छोटा बुलावा न लौटे।",
  "t3.fact":"पूछो: आधार स्थिति न हो तो क्या होगा? (बुलावे कभी ख़त्म नहीं होंगे; स्टैक की स्मृति भर जाएगी: स्टैक ओवरफ़्लो।)",
  "t3.fib":"पूछो: यहाँ लूप तेज़ क्यों है? पहले मिले उत्तर सहेजने से पुनरावर्तन भी तेज़ हो जाता है।",
  "t3.hanoi":"पूछो: एक चकती बढ़ाने पर चालें दोगुनी होती हैं। 1 चाल प्रति सेकंड पर 20 चकतियों में लगभग 12 दिन!",
  "t3.tree":"पूछो: यह पैटर्न कहाँ दिखता है? फ़र्न, नदी डेल्टा, फेफड़े और बिजली बार-बार शाखाएँ बनाते हैं।",
  "t4":"पुनरावर्तन बनाम पुनरावृत्ति: हर पुनरावर्तन को लूप में लिखा जा सकता है। स्व-समान समस्याओं (वृक्ष, फ़ोल्डर, भग्नाकार) में पुनरावर्तन स्पष्ट है; लूप कम स्मृति लेते हैं।",
  "t5":"असली उपयोग: फ़ोल्डरों के भीतर फ़ोल्डर खोजना, भग्नाकार बनाना, क्रम देना (मर्ज सॉर्ट), और छोटी स्थितियाँ आज़माकर पहेलियाँ हल करना।",
  "q1.fact":"बोर्ड पर: f({n}) का अनुरेखण करो जहाँ f(n) = n × f(n − 1) और f(0) = 1।","s.base":"आधार स्थिति f(0) = 1 बुलावे रोकती है; लौटते हुए गुणा करो",
  "q1.fib":"बोर्ड पर: पुनरावर्ती F({n}) कितने बुलावे करता है, और F({n}) क्या है?","s.calls":"बुलावे(n) = बुलावे(n − 1) + बुलावे(n − 2) + 1 = {c}","a.fib":"F = {b}, {c} बुलावे",
  "q1.hanoi":"{n} चकतियों वाली हनोई की मीनार हल करने में कितनी चालें लगती हैं?","a.moves":"{m} चालें",
  "q1.tree":"बोर्ड पर: {n} स्तरों वाला भग्नाकार पेड़; हर शाखा 2 में बँटती है। कुल कितनी शाखाएँ?","a.br":"{k} शाखाएँ",
  "q2":"f({n}) = {n}! निकालते समय सबसे गहरे बिंदु पर स्टैक पर कितने बुलावे होते हैं?","s2":"फिर वे लौटते हैं: {n}! = {f}","a2":"{c} बुलावे; परिणाम {f}",
  "q4":"पुनरावर्ती F({n}) कितने बुलावे करता है? लूप को कितने चरण चाहिए?","s4a":"पुनरावर्ती बुलावे = {c}","s4b":"लूप जोड़े जोड़ता है: {n} चरण","a4":"{c} बुलावे बनाम लूप के {n} चरण",
  "q5":"फलन f(n), n × f(n − 1) लौटाता है पर आधार स्थिति नहीं है। f(3) चलाने पर क्या होगा?","s5a":"f(3) → f(2) → f(1) → f(0) → f(−1) → …","s5b":"बुलावों को कुछ नहीं रोकता; हर एक स्टैक पर रुकता है","a5":"कभी ख़त्म नहीं होता: स्टैक ओवरफ़्लो त्रुटि",
  "q6":"S(n) = n + S(n − 1), S(0) = 0। S({n}) ज्ञात करो।"
 },
 te:{
   "sw.fact":"మనకు {n}! (\"{n} క్రమగుణితం\") కావాలి: {list}.","sw.fib":"కుందేలు సంఖ్యలు (ఫిబొనాచి): ప్రతి సంఖ్య దానికి ముందున్న రెండింటి మొత్తం: 1, 1, 2, 3, 5, 8… మనకు సంఖ్య {n} కావాలి.","sw.hanoi1":"హనోయ్ గోపురాలు: {n} పళ్లెం మరో కొయ్యకు జరుపు, ఒకసారి ఒకటి, పెద్ద పళ్లేన్ని ఎప్పుడూ చిన్నదానిపై పెట్టకు.","sw.hanoi":"హనోయ్ గోపురాలు: {n} పళ్లేలను మరో కొయ్యకు జరుపు, ఒకసారి ఒకటి, పెద్ద పళ్లేన్ని ఎప్పుడూ చిన్నదానిపై పెట్టకు.","sw.tree1":"ఒక చెట్టు పెరుగుతుంది: ప్రతి కొమ్మ రెండు చిన్న కొమ్మలుగా చీలుతుంది, {n} స్థాయి లోతు.","sw.tree":"ఒక చెట్టు పెరుగుతుంది: ప్రతి కొమ్మ రెండు చిన్న కొమ్మలుగా చీలుతుంది, {n} స్థాయిల లోతు.","sw.idea":"<b>పునరావృతం</b> అంటే అదే సమస్య యొక్క <b>చిన్న ప్రతిని</b> వాడి సమస్యను పరిష్కరించడం, వెంటనే జవాబు చెప్పగల చిన్న సందర్భం (<b>ప్రాథమిక సందర్భం</b>) వచ్చేవరకు.","sw.fact2":"{n}! = {n} × {n1}!, ఇలా కిందికి 0! = 1 వరకు. తర్వాత జవాబులు తిరిగి పైకి గుణించబడతాయి: {n}! = <b>{f}</b>.","sw.fibBase":"F({n}) ప్రాథమిక సందర్భం: అది కేవలం <b>1</b>.","sw.fib2":"F({n}) = F({n1}) + F({n2}) తో <b>{fb}</b> వస్తుంది. కానీ అది అవే సంఖ్యలను మళ్లీ మళ్లీ లెక్కిస్తుంది: {calls} పిలుపులు, సాధారణ లూప్‌కు {n} మెట్లు చాలు.","sw.hanoiBase":"1 పళ్లెం ఉంటే దాన్ని జరిపితే చాలు: <b>1 కదలిక</b>. అదే ప్రాథమిక సందర్భం.","sw.hanoi2":"పైనున్న {n1} పళ్లేలను పక్కకు జరుపు, అతి పెద్దదాన్ని జరుపు, తర్వాత ఆ {n1} ని మళ్లీ పైన పెట్టు. ప్రతి అదనపు పళ్లెం పనిని రెట్టింపు చేస్తుంది: 2 ని తనతో తానే {n} సార్లు గుణించి, 1 తీసివేస్తే = <b>{moves} కదలికలు</b>.","sw.tree2one":"స్థాయి 1 లో 1 కొమ్మ, తర్వాత 2, 4, 8… మొత్తం: <b>{br} కొమ్మ</b>, పై స్థాయిలో {top}.","sw.tree2":"స్థాయి 1 లో 1 కొమ్మ, తర్వాత 2, 4, 8… మొత్తం: <b>{br} కొమ్మలు</b>, పై స్థాయిలో {top}.","sw.endJump":"ప్రాథమిక సందర్భం లేకపోతే అది ఎప్పటికీ ఆగదు. ప్రయత్నించు: n కి 1 కలుపు, జవాబు ఎగరడం చూడు.","sw.endDouble":"ప్రాథమిక సందర్భం లేకపోతే అది ఎప్పటికీ ఆగదు. ప్రయత్నించు: n కి 1 కలుపు, జవాబు దాదాపు రెట్టింపు కావడం చూడు.",
  "name":"పునరావృతం: తమను తామే పిలిచే ప్రమేయాలు",
  "fsub":"పునరావృత నిర్వచనంలో ఆపే ప్రాథమిక సందర్భం, చిన్న సమస్యపై తనను తానే పిలిచే పునరావృత దశ ఉంటాయి; ప్రతి పిలుపు కాల్ స్టాక్‌పై వేచి ఉంటుంది",
  "idea":"పునరావృత ప్రమేయం ఒక సమస్యను అదే సమస్య చిన్న రూపంపై తనను తానే పిలిచి పరిష్కరిస్తుంది, నేరుగా జవాబు తెలిసిన ప్రాథమిక సందర్భం వచ్చేవరకు. పిలుపులు కాల్ స్టాక్‌పై పేరుకుని తర్వాత ఒక్కొక్కటిగా తిరిగి వస్తాయి. ప్రాథమిక సందర్భం లేకపోతే పిలుపులు ఆగవు.",
  "p.n":"n (సమస్య పరిమాణం)",
  "ex.fact":"🔢 క్రమగుణితం, కాల్ స్టాక్","ex.fib":"🐇 ఫిబొనాకి పిలుపుల వృక్షం","ex.hanoi":"🗼 హనోయ్ గోపురాలు","ex.tree":"🌳 ప్రకృతిలో ఫ్రాక్టల్ చెట్టు",
  "v.calls":"చేసిన పిలుపులు","v.depth":"స్టాక్ లోతు","v.loop":"లూప్ దశలు","v.disks":"పళ్లేలు","v.moves":"కదలికలు","v.time":"సెకనుకు 1 కదలికతో","v.branches":"కొమ్మలు","v.tips":"పై స్థాయి కొనలు",
  "c.base":"(ప్రాథమిక సందర్భం)","c.ret":"తిరిగి వస్తూ: {v}","c.stack":"కాల్ స్టాక్","c.more":"పూర్తి వృక్షం: {c} పిలుపులు","c.move":"కదలిక {k} / {m}","c.big":"అన్ని పళ్లేలు: {m} కదలికలు","c.level":"స్థాయి {k}","c.code":"దశలవారీ కోడ్",
  "c.calls":"పిలుపులు: {c}","c.loopn":"లూప్‌కు {n} దశలే చాలు","c.branches":"కొమ్మలు: {k}","c.rule":"ప్రాథమిక సందర్భం + చిన్న సమస్య",
  "k.fact1":"f(n):","k.fact2":"  n = 0 అయితే: 1 ఇవ్వు   (ప్రాథమిక సందర్భం)","k.fact3":"  n × f(n − 1) ఇవ్వు",
  "k.fib1":"F(n): n < 2 అయితే: n ఇవ్వు","k.fib2":"  F(n − 1) + F(n − 2) ఇవ్వు","k.fib3":"  అవే పిలుపులు మళ్లీ మళ్లీ",
  "k.hanoi1":"కదుపు(n, A → C):","k.hanoi2":"  కదుపు(n − 1, A → B); పెద్ద పళ్లెం A → C","k.hanoi3":"  కదుపు(n − 1, B → C)",
  "k.tree1":"కొమ్మ(పొడవు, స్థాయి):","k.tree2":"  స్థాయి = n అయితే: ఆపు   (ప్రాథమిక సందర్భం)","k.tree3":"  గీయి; ఎడమ, కుడి కొమ్మ, 0.7 × పొడవు",
  "t1.fact":"f({n}) f({n} − 1) ని పిలుస్తుంది, అలా f(0) = 1 వరకు: స్టాక్‌పై {n1} చట్రాలు. తర్వాత తిరిగి వచ్చేటప్పుడు జవాబులు గుణించబడతాయి: {n}! = {f}.",
  "t1.fib":"పునరావృత F({n}) = {b} మొత్తం {c} పిలుపులు చేస్తుంది, ఎందుకంటే F(n − 2) మళ్లీ F(n − 1) లోపల లెక్కించబడుతుంది. లూప్‌కు {n} దశలే చాలు.",
  "t1.hanoi":"{n} పళ్లేలు కదపడానికి: {n} − 1 ని పక్కకు జరుపు, పెద్దదాన్ని కదుపు, {n} − 1 ని మళ్లీ పైన పెట్టు. మొత్తం 2ⁿ − 1 = {m} కదలికలు.",
  "t1.tree":"ప్రతి కొమ్మ రెండు చిన్న కొమ్మలను పెంచుతుంది, అవీ అలాగే, స్థాయి {n} వరకు: మొత్తం {k} కొమ్మలు, పైన {t} కొనలు.",
  "t2":"ప్రతి పునరావృతానికి ప్రాథమిక సందర్భం, సమస్యను చిన్నది చేసే దశ కావాలి. చిన్న పిలుపు తిరిగి వచ్చేవరకు ప్రతి పిలుపు స్టాక్‌పై వేచి ఉంటుంది.",
  "t3.fact":"అడుగు: ప్రాథమిక సందర్భం లేకపోతే ఏమవుతుంది? (పిలుపులు ఆగవు; స్టాక్ జ్ఞాపకశక్తి నిండిపోతుంది: స్టాక్ ఓవర్‌ఫ్లో.)",
  "t3.fib":"అడుగు: ఇక్కడ లూప్ ఎందుకు వేగం? ముందే కనుగొన్న జవాబులు దాచుకుంటే పునరావృతమూ వేగమవుతుంది.",
  "t3.hanoi":"అడుగు: ఒక పళ్లెం పెరిగితే కదలికలు రెట్టింపు. సెకనుకు ఒక కదలికతో 20 పళ్లేలకు సుమారు 12 రోజులు!",
  "t3.tree":"అడుగు: ఈ నమూనా ఎక్కడ కనిపిస్తుంది? ఫెర్న్‌లు, నదీ డెల్టాలు, ఊపిరితిత్తులు, మెరుపులు మళ్లీ మళ్లీ కొమ్మలుగా విడిపోతాయి.",
  "t4":"పునరావృతం vs పునరుక్తి: ప్రతి పునరావృతాన్నీ లూప్‌గా రాయవచ్చు. స్వసదృశ సమస్యలకు (వృక్షాలు, ఫోల్డర్లు, ఫ్రాక్టల్స్) పునరావృతం స్పష్టం; లూప్‌లు తక్కువ జ్ఞాపకశక్తి వాడతాయి.",
  "t5":"నిజ వాడకాలు: ఫోల్డర్ల లోపల ఫోల్డర్లు వెతకడం, ఫ్రాక్టల్స్ గీయడం, క్రమబద్ధీకరణ (విలీన క్రమం), చిన్న సందర్భాలు ప్రయత్నించి పజిళ్లు పరిష్కరించడం.",
  "q1.fact":"బోర్డుపై: f(n) = n × f(n − 1), f(0) = 1 అయితే f({n}) ను అనుసరించు.","s.base":"ప్రాథమిక సందర్భం f(0) = 1 పిలుపులను ఆపుతుంది; తిరిగి వస్తూ గుణించు",
  "q1.fib":"బోర్డుపై: పునరావృత F({n}) ఎన్ని పిలుపులు చేస్తుంది, F({n}) ఎంత?","s.calls":"పిలుపులు(n) = పిలుపులు(n − 1) + పిలుపులు(n − 2) + 1 = {c}","a.fib":"F = {b}, {c} పిలుపులు",
  "q1.hanoi":"{n} పళ్లేల హనోయ్ గోపురాలు పరిష్కరించడానికి ఎన్ని కదలికలు?","a.moves":"{m} కదలికలు",
  "q1.tree":"బోర్డుపై: {n} స్థాయిల ఫ్రాక్టల్ చెట్టు; ప్రతి కొమ్మ 2 గా చీలుతుంది. మొత్తం ఎన్ని కొమ్మలు?","a.br":"{k} కొమ్మలు",
  "q2":"f({n}) = {n}! లెక్కించేటప్పుడు అత్యంత లోతైన చోట స్టాక్‌పై ఎన్ని పిలుపులు ఉంటాయి?","s2":"తర్వాత అవి తిరిగి వస్తాయి: {n}! = {f}","a2":"{c} పిలుపులు; ఫలితం {f}",
  "q4":"పునరావృత F({n}) ఎన్ని పిలుపులు చేస్తుంది? లూప్‌కు ఎన్ని దశలు?","s4a":"పునరావృత పిలుపులు = {c}","s4b":"లూప్ జతలను కలుపుతుంది: {n} దశలు","a4":"{c} పిలుపులు vs లూప్ {n} దశలు",
  "q5":"ప్రమేయం f(n), n × f(n − 1) ఇస్తుంది కానీ ప్రాథమిక సందర్భం లేదు. f(3) నడిపితే ఏమవుతుంది?","s5a":"f(3) → f(2) → f(1) → f(0) → f(−1) → …","s5b":"పిలుపులను ఏదీ ఆపదు; ప్రతిదీ స్టాక్‌పై వేచి ఉంటుంది","a5":"ఎప్పటికీ ముగియదు: స్టాక్ ఓవర్‌ఫ్లో దోషం",
  "q6":"S(n) = n + S(n − 1), S(0) = 0. S({n}) కనుగొను."
 },
 ta:{
   "sw.fact":"நமக்கு {n}! (\"{n} தொடர்பெருக்கம்\") வேண்டும்: {list}.","sw.fib":"முயல் எண்கள் (ஃபிபொனாச்சி): ஒவ்வொரு எண்ணும் அதற்கு முந்தைய இரண்டின் கூட்டுத்தொகை: 1, 1, 2, 3, 5, 8… நமக்கு எண் {n} வேண்டும்.","sw.hanoi1":"ஹனாய் கோபுரங்கள்: {n} வட்டை வேறு கம்பிக்கு நகர்த்து, ஒரு முறைக்கு ஒன்று, பெரிய வட்டைச் சிறியதன் மேல் ஒருபோதும் வைக்காதே.","sw.hanoi":"ஹனாய் கோபுரங்கள்: {n} வட்டுகளை வேறு கம்பிக்கு நகர்த்து, ஒரு முறைக்கு ஒன்று, பெரிய வட்டைச் சிறியதன் மேல் ஒருபோதும் வைக்காதே.","sw.tree1":"ஒரு மரம் வளர்கிறது: ஒவ்வொரு கிளையும் இரண்டு சிறிய கிளைகளாகப் பிரிகிறது, {n} நிலை ஆழம்.","sw.tree":"ஒரு மரம் வளர்கிறது: ஒவ்வொரு கிளையும் இரண்டு சிறிய கிளைகளாகப் பிரிகிறது, {n} நிலைகள் ஆழம்.","sw.idea":"<b>தன்னழைப்பு</b> என்றால் அதே சிக்கலின் <b>சிறிய நகலைப்</b> பயன்படுத்திச் சிக்கலைத் தீர்ப்பது, உடனே பதில் சொல்லக்கூடிய சிறு நிலை (<b>அடிப்படை நிலை</b>) வரும் வரை.","sw.fact2":"{n}! = {n} × {n1}!, இப்படியே கீழே 0! = 1 வரை. பிறகு பதில்கள் மீண்டும் மேலே பெருக்கப்படுகின்றன: {n}! = <b>{f}</b>.","sw.fibBase":"F({n}) ஓர் அடிப்படை நிலை: அது வெறும் <b>1</b>.","sw.fib2":"F({n}) = F({n1}) + F({n2}) மூலம் <b>{fb}</b> கிடைக்கிறது. ஆனால் அது அதே எண்களை மீண்டும் மீண்டும் கணக்கிடுகிறது: {calls} அழைப்புகள், எளிய சுழற்சிக்கு {n} படிகளே போதும்.","sw.hanoiBase":"1 வட்டு என்றால் அதை நகர்த்தினால் போதும்: <b>1 நகர்வு</b>. அதுவே அடிப்படை நிலை.","sw.hanoi2":"மேலே உள்ள {n1} வட்டுகளை ஒதுக்கி வை, மிகப் பெரியதை நகர்த்து, பிறகு அந்த {n1} வட்டுகளை மீண்டும் மேலே வை. ஒவ்வொரு கூடுதல் வட்டும் வேலையை இரு மடங்காக்குகிறது: 2 ஐ அதனாலேயே {n} முறை பெருக்கி, 1 கழித்தால் = <b>{moves} நகர்வுகள்</b>.","sw.tree2one":"நிலை 1 இல் 1 கிளை, பிறகு 2, 4, 8… மொத்தம்: <b>{br} கிளை</b>, மேல் நிலையில் {top}.","sw.tree2":"நிலை 1 இல் 1 கிளை, பிறகு 2, 4, 8… மொத்தம்: <b>{br} கிளைகள்</b>, மேல் நிலையில் {top}.","sw.endJump":"அடிப்படை நிலை இல்லாவிட்டால் அது ஒருபோதும் நிற்காது. செய்து பார்: n உடன் 1 கூட்டி, பதில் தாவுவதைப் பார்.","sw.endDouble":"அடிப்படை நிலை இல்லாவிட்டால் அது ஒருபோதும் நிற்காது. செய்து பார்: n உடன் 1 கூட்டி, பதில் ஏறக்குறைய இரு மடங்காவதைப் பார்.",
  "name":"தன்னழைப்பு: தன்னைத்தானே அழைக்கும் சார்புகள்",
  "fsub":"தன்னழைப்பு வரையறையில் நிறுத்தும் அடிப்படை நிலையும், சிறிய சிக்கலில் தன்னையே அழைக்கும் படியும் உண்டு; ஒவ்வோர் அழைப்பும் அழைப்பு அடுக்கில் காத்திருக்கும்",
  "idea":"தன்னழைப்புச் சார்பு ஒரு சிக்கலை அதே சிக்கலின் சிறிய வடிவில் தன்னையே அழைத்துத் தீர்க்கிறது; நேரடியாகப் பதில் தெரிந்த அடிப்படை நிலை வரும் வரை. அழைப்புகள் அழைப்பு அடுக்கில் குவிந்து பின் ஒவ்வொன்றாகத் திரும்பும். அடிப்படை நிலை இல்லையேல் அழைப்புகள் நிற்காது.",
  "p.n":"n (சிக்கலின் அளவு)",
  "ex.fact":"🔢 தொடர்பெருக்கமும் அழைப்பு அடுக்கும்","ex.fib":"🐇 ஃபிபனாச்சி அழைப்பு மரம்","ex.hanoi":"🗼 ஹனோய் கோபுரங்கள்","ex.tree":"🌳 இயற்கையில் பகுவல் மரம்",
  "v.calls":"செய்த அழைப்புகள்","v.depth":"அடுக்கின் ஆழம்","v.loop":"சுழற்சிப் படிகள்","v.disks":"வட்டுகள்","v.moves":"நகர்வுகள்","v.time":"வினாடிக்கு 1 நகர்வில்","v.branches":"கிளைகள்","v.tips":"மேல்நிலை முனைகள்",
  "c.base":"(அடிப்படை நிலை)","c.ret":"திரும்புகிறது: {v}","c.stack":"அழைப்பு அடுக்கு","c.more":"முழு மரம்: {c} அழைப்புகள்","c.move":"நகர்வு {k} / {m}","c.big":"எல்லா வட்டுகளும்: {m} நகர்வுகள்","c.level":"நிலை {k}","c.code":"படிப்படியான குறிமுறை",
  "c.calls":"அழைப்புகள்: {c}","c.loopn":"சுழற்சிக்கு {n} படிகளே போதும்","c.branches":"கிளைகள்: {k}","c.rule":"அடிப்படை நிலை + சிறிய சிக்கல்",
  "k.fact1":"f(n):","k.fact2":"  n = 0 எனில்: 1 திருப்பு   (அடிப்படை நிலை)","k.fact3":"  n × f(n − 1) திருப்பு",
  "k.fib1":"F(n): n < 2 எனில்: n திருப்பு","k.fib2":"  F(n − 1) + F(n − 2) திருப்பு","k.fib3":"  அதே அழைப்புகள் பலமுறை வரும்",
  "k.hanoi1":"நகர்த்து(n, A → C):","k.hanoi2":"  நகர்த்து(n − 1, A → B); பெரிய வட்டு A → C","k.hanoi3":"  நகர்த்து(n − 1, B → C)",
  "k.tree1":"கிளை(நீளம், நிலை):","k.tree2":"  நிலை = n எனில்: நிறுத்து   (அடிப்படை நிலை)","k.tree3":"  வரை; இடம், வலம் கிளை, 0.7 × நீளம்",
  "t1.fact":"f({n}) f({n} − 1) ஐ அழைக்கிறது, இப்படி f(0) = 1 வரை: அடுக்கில் {n1} சட்டங்கள். பின் திரும்பும்போது விடைகள் பெருக்கப்படும்: {n}! = {f}.",
  "t1.fib":"தன்னழைப்பு F({n}) = {b} மொத்தம் {c} அழைப்புகள் செய்கிறது, ஏனெனில் F(n − 2) மீண்டும் F(n − 1) இன் உள்ளே கணக்கிடப்படுகிறது. சுழற்சிக்கு {n} படிகளே போதும்.",
  "t1.hanoi":"{n} வட்டுகளை நகர்த்த: {n} − 1 ஐ ஒதுக்கு, பெரியதை நகர்த்து, {n} − 1 ஐ மீண்டும் மேலே வை. மொத்தம் 2ⁿ − 1 = {m} நகர்வுகள்.",
  "t1.tree":"ஒவ்வொரு கிளையும் இரண்டு சிறிய கிளைகளை வளர்க்கிறது, அவையும் அப்படியே, நிலை {n} வரை: மொத்தம் {k} கிளைகள், மேலே {t} முனைகள்.",
  "t2":"ஒவ்வொரு தன்னழைப்புக்கும் அடிப்படை நிலையும் சிக்கலைச் சிறிதாக்கும் படியும் வேண்டும். சிறிய அழைப்பு திரும்பும் வரை ஒவ்வோர் அழைப்பும் அடுக்கில் காத்திருக்கும்.",
  "t3.fact":"கேள்: அடிப்படை நிலை இல்லையேல் என்ன ஆகும்? (அழைப்புகள் முடியாது; அடுக்கின் நினைவகம் தீரும்: அடுக்கு வழிதல்.)",
  "t3.fib":"கேள்: இங்கே சுழற்சி ஏன் வேகம்? ஏற்கெனவே கண்ட விடைகளைச் சேமித்தால் தன்னழைப்பும் வேகமாகும்.",
  "t3.hanoi":"கேள்: ஒரு வட்டு கூடினால் நகர்வுகள் இருமடங்கு. வினாடிக்கு ஒரு நகர்வில் 20 வட்டுகளுக்குச் சுமார் 12 நாட்கள்!",
  "t3.tree":"கேள்: இந்த அமைப்பை எங்கே காண்கிறாய்? பெரணிகள், ஆற்றுக் கழிமுகங்கள், நுரையீரல், மின்னல் மீண்டும் மீண்டும் கிளைக்கின்றன.",
  "t4":"தன்னழைப்பு எதிர் மீள்செய்கை: எந்தத் தன்னழைப்பையும் சுழற்சியாக எழுதலாம். தன்னொத்த சிக்கல்களுக்கு (மரங்கள், கோப்புறைகள், பகுவல்கள்) தன்னழைப்பு தெளிவு; சுழற்சிகள் குறைவான நினைவகம் எடுக்கும்.",
  "t5":"உண்மைப் பயன்கள்: கோப்புறைகளுக்குள் கோப்புறைகளைத் தேடுதல், பகுவல் வரைதல், வரிசைப்படுத்தல் (ஒன்றிணைப்பு வரிசை), சிறிய நிலைகளை முயன்று புதிர்களைத் தீர்த்தல்.",
  "q1.fact":"பலகையில்: f(n) = n × f(n − 1), f(0) = 1 எனில் f({n}) ஐப் பின்தொடர்.","s.base":"அடிப்படை நிலை f(0) = 1 அழைப்புகளை நிறுத்தும்; திரும்பும்போது பெருக்கு",
  "q1.fib":"பலகையில்: தன்னழைப்பு F({n}) எத்தனை அழைப்புகள் செய்யும், F({n}) என்ன?","s.calls":"அழைப்புகள்(n) = அழைப்புகள்(n − 1) + அழைப்புகள்(n − 2) + 1 = {c}","a.fib":"F = {b}, {c} அழைப்புகள்",
  "q1.hanoi":"{n} வட்டுகள் கொண்ட ஹனோய் கோபுரங்களைத் தீர்க்க எத்தனை நகர்வுகள்?","a.moves":"{m} நகர்வுகள்",
  "q1.tree":"பலகையில்: {n} நிலைகள் கொண்ட பகுவல் மரம்; ஒவ்வொரு கிளையும் 2 ஆகப் பிரியும். மொத்தம் எத்தனை கிளைகள்?","a.br":"{k} கிளைகள்",
  "q2":"f({n}) = {n}! கணக்கிடும்போது ஆழமான இடத்தில் அடுக்கில் எத்தனை அழைப்புகள்?","s2":"பின் அவை திரும்பும்: {n}! = {f}","a2":"{c} அழைப்புகள்; விடை {f}",
  "q4":"தன்னழைப்பு F({n}) எத்தனை அழைப்புகள் செய்யும்? சுழற்சிக்கு எத்தனை படிகள்?","s4a":"தன்னழைப்பு அழைப்புகள் = {c}","s4b":"சுழற்சி இணைகளைக் கூட்டும்: {n} படிகள்","a4":"{c} அழைப்புகள் எதிர் சுழற்சி {n} படிகள்",
  "q5":"f(n) என்ற சார்பு n × f(n − 1) திருப்புகிறது, ஆனால் அடிப்படை நிலை இல்லை. f(3) ஐ இயக்கினால் என்ன ஆகும்?","s5a":"f(3) → f(2) → f(1) → f(0) → f(−1) → …","s5b":"அழைப்புகளை எதுவும் நிறுத்தாது; ஒவ்வொன்றும் அடுக்கில் காத்திருக்கும்","a5":"முடியவே முடியாது: அடுக்கு வழிதல் பிழை",
  "q6":"S(n) = n + S(n − 1), S(0) = 0. S({n}) காண்க."
 },
 kn:{
   "sw.fact":"ನಮಗೆ {n}! (\"{n} ಅಪವರ್ತ್ಯ\") ಬೇಕು: {list}.","sw.fib":"ಮೊಲದ ಸಂಖ್ಯೆಗಳು (ಫಿಬೊನಾಚಿ): ಪ್ರತಿ ಸಂಖ್ಯೆ ಅದರ ಹಿಂದಿನ ಎರಡರ ಮೊತ್ತ: 1, 1, 2, 3, 5, 8… ನಮಗೆ ಸಂಖ್ಯೆ {n} ಬೇಕು.","sw.hanoi1":"ಹನೋಯ್ ಗೋಪುರಗಳು: {n} ತಟ್ಟೆಯನ್ನು ಇನ್ನೊಂದು ಗೂಟಕ್ಕೆ ಸರಿಸು, ಒಮ್ಮೆಗೆ ಒಂದು, ದೊಡ್ಡ ತಟ್ಟೆಯನ್ನು ಎಂದಿಗೂ ಚಿಕ್ಕದರ ಮೇಲೆ ಇಡಬೇಡ.","sw.hanoi":"ಹನೋಯ್ ಗೋಪುರಗಳು: {n} ತಟ್ಟೆಗಳನ್ನು ಇನ್ನೊಂದು ಗೂಟಕ್ಕೆ ಸರಿಸು, ಒಮ್ಮೆಗೆ ಒಂದು, ದೊಡ್ಡ ತಟ್ಟೆಯನ್ನು ಎಂದಿಗೂ ಚಿಕ್ಕದರ ಮೇಲೆ ಇಡಬೇಡ.","sw.tree1":"ಒಂದು ಮರ ಬೆಳೆಯುತ್ತದೆ: ಪ್ರತಿ ಕೊಂಬೆ ಎರಡು ಚಿಕ್ಕ ಕೊಂಬೆಗಳಾಗಿ ಒಡೆಯುತ್ತದೆ, {n} ಹಂತ ಆಳ.","sw.tree":"ಒಂದು ಮರ ಬೆಳೆಯುತ್ತದೆ: ಪ್ರತಿ ಕೊಂಬೆ ಎರಡು ಚಿಕ್ಕ ಕೊಂಬೆಗಳಾಗಿ ಒಡೆಯುತ್ತದೆ, {n} ಹಂತಗಳ ಆಳ.","sw.idea":"<b>ಪುನರಾವರ್ತನ</b> ಎಂದರೆ ಅದೇ ಸಮಸ್ಯೆಯ <b>ಚಿಕ್ಕ ಪ್ರತಿಯನ್ನು</b> ಬಳಸಿ ಸಮಸ್ಯೆ ಬಿಡಿಸುವುದು, ತಕ್ಷಣ ಉತ್ತರಿಸಬಹುದಾದ ಚಿಕ್ಕ ಪ್ರಕರಣ (<b>ಮೂಲ ಸ್ಥಿತಿ</b>) ಬರುವವರೆಗೆ.","sw.fact2":"{n}! = {n} × {n1}!, ಹೀಗೆಯೇ ಕೆಳಗೆ 0! = 1 ರವರೆಗೆ. ನಂತರ ಉತ್ತರಗಳು ಮತ್ತೆ ಮೇಲಕ್ಕೆ ಗುಣಿಸಲ್ಪಡುತ್ತವೆ: {n}! = <b>{f}</b>.","sw.fibBase":"F({n}) ಮೂಲ ಸ್ಥಿತಿ: ಅದು ಕೇವಲ <b>1</b>.","sw.fib2":"F({n}) = F({n1}) + F({n2}) ಯಿಂದ <b>{fb}</b> ಸಿಗುತ್ತದೆ. ಆದರೆ ಅದು ಅವೇ ಸಂಖ್ಯೆಗಳನ್ನು ಮತ್ತೆ ಮತ್ತೆ ಲೆಕ್ಕಿಸುತ್ತದೆ: {calls} ಕರೆಗಳು, ಸರಳ ಲೂಪ್‌ಗೆ {n} ಹಂತಗಳು ಸಾಕು.","sw.hanoiBase":"1 ತಟ್ಟೆ ಇದ್ದರೆ ಅದನ್ನು ಸರಿಸಿದರೆ ಸಾಕು: <b>1 ಚಲನೆ</b>. ಅದೇ ಮೂಲ ಸ್ಥಿತಿ.","sw.hanoi2":"ಮೇಲಿನ {n1} ತಟ್ಟೆಗಳನ್ನು ಬದಿಗೆ ಸರಿಸು, ಅತಿ ದೊಡ್ಡದನ್ನು ಸರಿಸು, ನಂತರ ಆ {n1} ತಟ್ಟೆಗಳನ್ನು ಮತ್ತೆ ಮೇಲೆ ಇಡು. ಪ್ರತಿ ಹೆಚ್ಚುವರಿ ತಟ್ಟೆ ಕೆಲಸವನ್ನು ಎರಡು ಪಟ್ಟು ಮಾಡುತ್ತದೆ: 2 ಅನ್ನು ತನ್ನಿಂದಲೇ {n} ಸಲ ಗುಣಿಸಿ, 1 ಕಳೆದರೆ = <b>{moves} ಚಲನೆಗಳು</b>.","sw.tree2one":"ಹಂತ 1 ರಲ್ಲಿ 1 ಕೊಂಬೆ, ನಂತರ 2, 4, 8… ಒಟ್ಟು: <b>{br} ಕೊಂಬೆ</b>, ಮೇಲಿನ ಹಂತದಲ್ಲಿ {top}.","sw.tree2":"ಹಂತ 1 ರಲ್ಲಿ 1 ಕೊಂಬೆ, ನಂತರ 2, 4, 8… ಒಟ್ಟು: <b>{br} ಕೊಂಬೆಗಳು</b>, ಮೇಲಿನ ಹಂತದಲ್ಲಿ {top}.","sw.endJump":"ಮೂಲ ಸ್ಥಿತಿ ಇಲ್ಲದಿದ್ದರೆ ಅದು ಎಂದಿಗೂ ನಿಲ್ಲುವುದಿಲ್ಲ. ಮಾಡಿ ನೋಡು: n ಗೆ 1 ಕೂಡಿಸು, ಉತ್ತರ ಜಿಗಿಯುವುದನ್ನು ನೋಡು.","sw.endDouble":"ಮೂಲ ಸ್ಥಿತಿ ಇಲ್ಲದಿದ್ದರೆ ಅದು ಎಂದಿಗೂ ನಿಲ್ಲುವುದಿಲ್ಲ. ಮಾಡಿ ನೋಡು: n ಗೆ 1 ಕೂಡಿಸು, ಉತ್ತರ ಬಹುತೇಕ ಎರಡು ಪಟ್ಟಾಗುವುದನ್ನು ನೋಡು.",
  "name":"ಪುನರಾವರ್ತನ: ತಮ್ಮನ್ನೇ ಕರೆಯುವ ಫಲನಗಳು",
  "fsub":"ಪುನರಾವರ್ತಿತ ವ್ಯಾಖ್ಯೆಯಲ್ಲಿ ನಿಲ್ಲಿಸುವ ಮೂಲ ಸ್ಥಿತಿ ಮತ್ತು ಚಿಕ್ಕ ಸಮಸ್ಯೆಯ ಮೇಲೆ ತನ್ನನ್ನೇ ಕರೆಯುವ ಹಂತ ಇರುತ್ತವೆ; ಪ್ರತಿ ಕರೆ ಕರೆ ಸ್ಟ್ಯಾಕ್‌ನಲ್ಲಿ ಕಾಯುತ್ತದೆ",
  "idea":"ಪುನರಾವರ್ತಿತ ಫಲನ ಒಂದು ಸಮಸ್ಯೆಯನ್ನು ಅದೇ ಸಮಸ್ಯೆಯ ಚಿಕ್ಕ ರೂಪದ ಮೇಲೆ ತನ್ನನ್ನೇ ಕರೆದು ಬಿಡಿಸುತ್ತದೆ, ನೇರವಾಗಿ ಉತ್ತರ ತಿಳಿದ ಮೂಲ ಸ್ಥಿತಿ ಬರುವವರೆಗೆ. ಕರೆಗಳು ಕರೆ ಸ್ಟ್ಯಾಕ್‌ನಲ್ಲಿ ಪೇರಿಸಿಕೊಂಡು ನಂತರ ಒಂದೊಂದಾಗಿ ಹಿಂದಿರುಗುತ್ತವೆ. ಮೂಲ ಸ್ಥಿತಿ ಇಲ್ಲದಿದ್ದರೆ ಕರೆಗಳು ನಿಲ್ಲುವುದಿಲ್ಲ.",
  "p.n":"n (ಸಮಸ್ಯೆಯ ಗಾತ್ರ)",
  "ex.fact":"🔢 ಕ್ರಮಗುಣಿತ ಮತ್ತು ಕರೆ ಸ್ಟ್ಯಾಕ್","ex.fib":"🐇 ಫಿಬೊನಾಚಿ ಕರೆ ವೃಕ್ಷ","ex.hanoi":"🗼 ಹನೋಯ್ ಗೋಪುರಗಳು","ex.tree":"🌳 ಪ್ರಕೃತಿಯಲ್ಲಿ ಫ್ರ್ಯಾಕ್ಟಲ್ ಮರ",
  "v.calls":"ಮಾಡಿದ ಕರೆಗಳು","v.depth":"ಸ್ಟ್ಯಾಕ್ ಆಳ","v.loop":"ಲೂಪ್ ಹಂತಗಳು","v.disks":"ತಟ್ಟೆಗಳು","v.moves":"ಚಲನೆಗಳು","v.time":"ಸೆಕೆಂಡಿಗೆ 1 ಚಲನೆಯಲ್ಲಿ","v.branches":"ಕೊಂಬೆಗಳು","v.tips":"ಮೇಲಿನ ಮಟ್ಟದ ತುದಿಗಳು",
  "c.base":"(ಮೂಲ ಸ್ಥಿತಿ)","c.ret":"ಹಿಂದಿರುಗುತ್ತಾ: {v}","c.stack":"ಕರೆ ಸ್ಟ್ಯಾಕ್","c.more":"ಪೂರ್ಣ ವೃಕ್ಷ: {c} ಕರೆಗಳು","c.move":"ಚಲನೆ {k} / {m}","c.big":"ಎಲ್ಲ ತಟ್ಟೆಗಳು: {m} ಚಲನೆಗಳು","c.level":"ಮಟ್ಟ {k}","c.code":"ಹಂತ ಹಂತದ ಕೋಡ್",
  "c.calls":"ಕರೆಗಳು: {c}","c.loopn":"ಲೂಪ್‌ಗೆ {n} ಹಂತ ಸಾಕು","c.branches":"ಕೊಂಬೆಗಳು: {k}","c.rule":"ಮೂಲ ಸ್ಥಿತಿ + ಚಿಕ್ಕ ಸಮಸ್ಯೆ",
  "k.fact1":"f(n):","k.fact2":"  n = 0 ಆದರೆ: 1 ಹಿಂದಿರುಗಿಸು   (ಮೂಲ ಸ್ಥಿತಿ)","k.fact3":"  n × f(n − 1) ಹಿಂದಿರುಗಿಸು",
  "k.fib1":"F(n): n < 2 ಆದರೆ: n ಹಿಂದಿರುಗಿಸು","k.fib2":"  F(n − 1) + F(n − 2) ಹಿಂದಿರುಗಿಸು","k.fib3":"  ಅದೇ ಕರೆಗಳು ಮತ್ತೆ ಮತ್ತೆ",
  "k.hanoi1":"ಸರಿಸು(n, A → C):","k.hanoi2":"  ಸರಿಸು(n − 1, A → B); ದೊಡ್ಡ ತಟ್ಟೆ A → C","k.hanoi3":"  ಸರಿಸು(n − 1, B → C)",
  "k.tree1":"ಕೊಂಬೆ(ಉದ್ದ, ಮಟ್ಟ):","k.tree2":"  ಮಟ್ಟ = n ಆದರೆ: ನಿಲ್ಲಿಸು   (ಮೂಲ ಸ್ಥಿತಿ)","k.tree3":"  ಬಿಡಿಸು; ಎಡ, ಬಲ ಕೊಂಬೆ, 0.7 × ಉದ್ದ",
  "t1.fact":"f({n}) f({n} − 1) ಅನ್ನು ಕರೆಯುತ್ತದೆ, ಹೀಗೆ f(0) = 1 ವರೆಗೆ: ಸ್ಟ್ಯಾಕ್‌ನಲ್ಲಿ {n1} ಚೌಕಟ್ಟುಗಳು. ನಂತರ ಹಿಂದಿರುಗುವಾಗ ಉತ್ತರಗಳು ಗುಣಿಸುತ್ತವೆ: {n}! = {f}.",
  "t1.fib":"ಪುನರಾವರ್ತಿತ F({n}) = {b} ಒಟ್ಟು {c} ಕರೆ ಮಾಡುತ್ತದೆ, ಏಕೆಂದರೆ F(n − 2) ಮತ್ತೆ F(n − 1) ಒಳಗೆ ಲೆಕ್ಕವಾಗುತ್ತದೆ. ಲೂಪ್‌ಗೆ {n} ಹಂತ ಸಾಕು.",
  "t1.hanoi":"{n} ತಟ್ಟೆ ಸರಿಸಲು: {n} − 1 ಅನ್ನು ಪಕ್ಕಕ್ಕೆ ಸರಿಸು, ದೊಡ್ಡದನ್ನು ಸರಿಸು, {n} − 1 ಅನ್ನು ಮತ್ತೆ ಮೇಲೆ ಇಡು. ಒಟ್ಟು 2ⁿ − 1 = {m} ಚಲನೆಗಳು.",
  "t1.tree":"ಪ್ರತಿ ಕೊಂಬೆ ಎರಡು ಚಿಕ್ಕ ಕೊಂಬೆ ಬೆಳೆಸುತ್ತದೆ, ಅವೂ ಹಾಗೆಯೇ, ಮಟ್ಟ {n} ವರೆಗೆ: ಒಟ್ಟು {k} ಕೊಂಬೆಗಳು, ಮೇಲೆ {t} ತುದಿಗಳು.",
  "t2":"ಪ್ರತಿ ಪುನರಾವರ್ತನಕ್ಕೆ ಮೂಲ ಸ್ಥಿತಿ ಮತ್ತು ಸಮಸ್ಯೆಯನ್ನು ಚಿಕ್ಕದಾಗಿಸುವ ಹಂತ ಬೇಕು. ಚಿಕ್ಕ ಕರೆ ಹಿಂದಿರುಗುವವರೆಗೆ ಪ್ರತಿ ಕರೆ ಸ್ಟ್ಯಾಕ್‌ನಲ್ಲಿ ಕಾಯುತ್ತದೆ.",
  "t3.fact":"ಕೇಳು: ಮೂಲ ಸ್ಥಿತಿ ಇಲ್ಲದಿದ್ದರೆ ಏನಾಗುತ್ತದೆ? (ಕರೆಗಳು ಮುಗಿಯುವುದಿಲ್ಲ; ಸ್ಟ್ಯಾಕ್ ಸ್ಮರಣೆ ತುಂಬುತ್ತದೆ: ಸ್ಟ್ಯಾಕ್ ಉಕ್ಕುವಿಕೆ.)",
  "t3.fib":"ಕೇಳು: ಇಲ್ಲಿ ಲೂಪ್ ಏಕೆ ವೇಗ? ಮೊದಲೇ ಸಿಕ್ಕ ಉತ್ತರಗಳನ್ನು ಉಳಿಸಿದರೆ ಪುನರಾವರ್ತನವೂ ವೇಗವಾಗುತ್ತದೆ.",
  "t3.hanoi":"ಕೇಳು: ಒಂದು ತಟ್ಟೆ ಹೆಚ್ಚಿದರೆ ಚಲನೆಗಳು ಇಮ್ಮಡಿ. ಸೆಕೆಂಡಿಗೆ ಒಂದು ಚಲನೆಯಲ್ಲಿ 20 ತಟ್ಟೆಗಳಿಗೆ ಸುಮಾರು 12 ದಿನ!",
  "t3.tree":"ಕೇಳು: ಈ ಮಾದರಿ ಎಲ್ಲಿ ಕಾಣುತ್ತದೆ? ಜರೀಗಿಡ, ನದಿ ಮುಖಜ, ಶ್ವಾಸಕೋಶ, ಮಿಂಚು ಮತ್ತೆ ಮತ್ತೆ ಕವಲೊಡೆಯುತ್ತವೆ.",
  "t4":"ಪುನರಾವರ್ತನ ಮತ್ತು ಪುನರುಕ್ತಿ: ಯಾವುದೇ ಪುನರಾವರ್ತನವನ್ನು ಲೂಪ್ ಆಗಿ ಬರೆಯಬಹುದು. ಸ್ವಸದೃಶ ಸಮಸ್ಯೆಗಳಿಗೆ (ವೃಕ್ಷ, ಫೋಲ್ಡರ್, ಫ್ರ್ಯಾಕ್ಟಲ್) ಪುನರಾವರ್ತನ ಸ್ಪಷ್ಟ; ಲೂಪ್‌ಗಳು ಕಡಿಮೆ ಸ್ಮರಣೆ ಬಳಸುತ್ತವೆ.",
  "t5":"ನಿಜ ಬಳಕೆ: ಫೋಲ್ಡರ್ ಒಳಗಿನ ಫೋಲ್ಡರ್ ಹುಡುಕುವುದು, ಫ್ರ್ಯಾಕ್ಟಲ್ ಬಿಡಿಸುವುದು, ವಿಂಗಡಣೆ (ವಿಲೀನ ವಿಂಗಡಣೆ), ಚಿಕ್ಕ ಸಂದರ್ಭ ಪ್ರಯತ್ನಿಸಿ ಒಗಟು ಬಿಡಿಸುವುದು.",
  "q1.fact":"ಫಲಕದಲ್ಲಿ: f(n) = n × f(n − 1), f(0) = 1 ಆದರೆ f({n}) ಅನುಸರಿಸು.","s.base":"ಮೂಲ ಸ್ಥಿತಿ f(0) = 1 ಕರೆಗಳನ್ನು ನಿಲ್ಲಿಸುತ್ತದೆ; ಹಿಂದಿರುಗುತ್ತಾ ಗುಣಿಸು",
  "q1.fib":"ಫಲಕದಲ್ಲಿ: ಪುನರಾವರ್ತಿತ F({n}) ಎಷ್ಟು ಕರೆ ಮಾಡುತ್ತದೆ, F({n}) ಎಷ್ಟು?","s.calls":"ಕರೆಗಳು(n) = ಕರೆಗಳು(n − 1) + ಕರೆಗಳು(n − 2) + 1 = {c}","a.fib":"F = {b}, {c} ಕರೆಗಳು",
  "q1.hanoi":"{n} ತಟ್ಟೆಗಳ ಹನೋಯ್ ಗೋಪುರ ಬಿಡಿಸಲು ಎಷ್ಟು ಚಲನೆಗಳು?","a.moves":"{m} ಚಲನೆಗಳು",
  "q1.tree":"ಫಲಕದಲ್ಲಿ: {n} ಮಟ್ಟಗಳ ಫ್ರ್ಯಾಕ್ಟಲ್ ಮರ; ಪ್ರತಿ ಕೊಂಬೆ 2 ಆಗಿ ಒಡೆಯುತ್ತದೆ. ಒಟ್ಟು ಎಷ್ಟು ಕೊಂಬೆಗಳು?","a.br":"{k} ಕೊಂಬೆಗಳು",
  "q2":"f({n}) = {n}! ಲೆಕ್ಕಿಸುವಾಗ ಅತ್ಯಂತ ಆಳದ ಬಿಂದುವಿನಲ್ಲಿ ಸ್ಟ್ಯಾಕ್‌ನಲ್ಲಿ ಎಷ್ಟು ಕರೆಗಳು?","s2":"ನಂತರ ಅವು ಹಿಂದಿರುಗುತ್ತವೆ: {n}! = {f}","a2":"{c} ಕರೆಗಳು; ಫಲಿತಾಂಶ {f}",
  "q4":"ಪುನರಾವರ್ತಿತ F({n}) ಎಷ್ಟು ಕರೆ ಮಾಡುತ್ತದೆ? ಲೂಪ್‌ಗೆ ಎಷ್ಟು ಹಂತ?","s4a":"ಪುನರಾವರ್ತಿತ ಕರೆಗಳು = {c}","s4b":"ಲೂಪ್ ಜೋಡಿಗಳನ್ನು ಕೂಡುತ್ತದೆ: {n} ಹಂತ","a4":"{c} ಕರೆಗಳು ವಿರುದ್ಧ ಲೂಪ್ {n} ಹಂತ",
  "q5":"f(n) ಫಲನ n × f(n − 1) ಹಿಂದಿರುಗಿಸುತ್ತದೆ ಆದರೆ ಮೂಲ ಸ್ಥಿತಿ ಇಲ್ಲ. f(3) ನಡೆಸಿದರೆ ಏನಾಗುತ್ತದೆ?","s5a":"f(3) → f(2) → f(1) → f(0) → f(−1) → …","s5b":"ಕರೆಗಳನ್ನು ಯಾವುದೂ ನಿಲ್ಲಿಸುವುದಿಲ್ಲ; ಪ್ರತಿಯೊಂದೂ ಸ್ಟ್ಯಾಕ್‌ನಲ್ಲಿ ಕಾಯುತ್ತದೆ","a5":"ಎಂದಿಗೂ ಮುಗಿಯದು: ಸ್ಟ್ಯಾಕ್ ಉಕ್ಕುವಿಕೆ ದೋಷ",
  "q6":"S(n) = n + S(n − 1), S(0) = 0. S({n}) ಕಂಡುಹಿಡಿ."
 }
},
kw:{
  en:{law:["recursion","recursive","base case","call stack","fractal tree"],
    ex:{fact:["factorial"],fib:["fibonacci"],hanoi:["hanoi","disks"],tree:["fractal tree","fractal","levels"]},param:{n:["size"]}},
  es:{law:["recursividad","recursión","recursivo","caso base","pila de llamadas"],ex:{fact:["factorial"],fib:["fibonacci"],hanoi:["hanoi","discos"],tree:["árbol fractal","fractal"]},param:{n:["tamaño"]}},
  hi:{law:["पुनरावर्तन","पुनरावर्ती","आधार स्थिति","कॉल स्टैक"],ex:{fact:["क्रमगुणित"],fib:["फ़िबोनाची","फिबोनाची"],hanoi:["हनोई","चकतियाँ"],tree:["भग्नाकार","फ्रैक्टल"]},param:{n:["आकार"]}},
  te:{law:["పునరావృత","ప్రాథమిక సందర్భం","కాల్ స్టాక్"],ex:{fact:["క్రమగుణిత"],fib:["ఫిబొనాకి"],hanoi:["హనోయ్","పళ్లేలు"],tree:["ఫ్రాక్టల్"]},param:{n:["పరిమాణం"]}},
  ta:{law:["தன்னழைப்பு","அடிப்படை நிலை","அழைப்பு அடுக்கு"],ex:{fact:["தொடர்பெருக்கம்"],fib:["ஃபிபனாச்சி"],hanoi:["ஹனோய்","வட்டுகள்"],tree:["பகுவல் மரம்","பகுவல்"]},param:{n:["அளவு"]}},
  kn:{law:["ಪುನರಾವರ್ತನ","ಮೂಲ ಸ್ಥಿತಿ","ಕರೆ ಸ್ಟ್ಯಾಕ್"],ex:{fact:["ಕ್ರಮಗುಣಿತ"],fib:["ಫಿಬೊನಾಚಿ"],hanoi:["ಹನೋಯ್","ತಟ್ಟೆಗಳು"],tree:["ಫ್ರ್ಯಾಕ್ಟಲ್ ಮರ","ಫ್ರ್ಯಾಕ್ಟಲ್"]},param:{n:["ಗಾತ್ರ"]}}
}
});
})(window.TB);
