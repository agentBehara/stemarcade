// Prime Numbers & Divisibility — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='primes', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const SUP='⁰¹²³⁴⁵⁶⁷⁸⁹', sup=k=>String(k).split('').map(d=>SUP[d]).join('');
const factor=n=>{ const f=[]; for(let p=2;p*p<=n;p++) while(n%p===0){ f.push(p); n/=p; } if(n>1) f.push(n); return f; };
const pw=f=>{ const m=new Map(); f.forEach(p=>m.set(p,(m.get(p)||0)+1)); return [...m].map(([p,k])=>k>1?p+sup(k):String(p)).join(' × '); };
const divs=n=>{ const lo=[], hi=[]; for(let i=1;i*i<=n;i++) if(n%i===0){ lo.push(i); if(i*i!==n) hi.unshift(n/i); } return lo.concat(hi); };
const dsum=n=>String(n).split('').reduce((a,d)=>a+(+d),0);
const TESTS=[2,3,4,5,8,9,10,11];
const gcd=(a,b)=>{ while(b){ const t=a%b; a=b; b=t; } return a; };
const PCOL=['#ef5350','#42a5f5','#66bb6a','#ffa726','#ab47bc','#26c6da','#ec407a','#8d6e63','#d4e157','#78909c','#5c6bc0','#ffca28','#26a69a','#bdbdbd'];
TB.topic({
id:ID, subj:'math', ord:53, short:"2, 3, 5, 7, 11, 13 …",
hint:[],
// prime / composite / divisibility / sieve / locker words (any language) point here; "prime factor" alone stays with LCM & HCF
route:[{kw:'pw',s:12}],
formula:'n prime ⇔ factors = {1, n};  test p ≤ √n',
params:{ n:{l:'p.n',u:'',min:2,max:9999,step:1}, N:{l:'p.N',u:'',min:10,max:200,step:1} },
examples:[
  {id:'lockers',set:{n:36,N:100},col:'#1e88e5'},
  {id:'grouping',set:{n:24,N:60},col:'#43a047'},
  {id:'sieve',set:{n:97,N:100},col:'#ef6c00'},
  {id:'codes',set:{n:3233,N:150},col:'#8e24aa'},
  {id:'cartons',set:{n:7128,N:100},col:'#6d4c41'}
],
calc(p){ const n=clamp(Math.round(+p.n||2),2,9999), N=clamp(Math.round(+p.N||100),10,200);
  const spf=new Array(N+1).fill(0); for(let i=2;i<=N;i++) if(!spf[i]) for(let j=i;j<=N;j+=i) if(!spf[j]) spf[j]=i;
  const ps=[]; for(let i=2;i<=N;i++) if(spf[i]===i) ps.push(i);
  const f=factor(n), d=divs(n), sq=Math.sqrt(n), small=ps.filter(x=>x*x<=N), pairs=d.filter(x=>x*x<=n).map(x=>[x,n/x]);
  return {n,N,spf,ps,pi:ps.length,small,f,d,k:d.length,isP:d.length===2,sq,ds:dsum(n),pairs,open:Math.floor(Math.sqrt(N)),sqOpen:d.length%2===1}; },
vals(p,r,ex){ return [[tx('v.n'),fmt(r.n)+' → '+tx(r.isP?'c.prime':'c.comp')],[tx('v.f'),pw(r.f)],[tx('v.k'),fmt(r.k)],[tx('v.d'),r.d.slice(0,10).join(', ')+(r.k>10?' …':'')],['√n',fmt(r.sq,1)],[tx('v.pi',{N:r.N}),fmt(r.pi)],[tx('v.open'),fmt(r.open)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], f=fmt, n=r.n, id=ex.id, ds=r.d.slice(0,10).map(f).join(', ')+(r.k>10?', …':''), S=(k,v)=>tx('sw.'+k,v);
  const v={N:r.N,n:f(n),k:r.k,ds,sq:f(r.sq,1),pw:pw(r.f),open:r.open,pi:r.pi,dsum:r.ds,g:r.pairs.length,pairs:r.pairs.map(q=>q[0]+' × '+q[1]).join(', ')};
  out.push(S(['lockers','grouping','sieve','codes','cartons'].includes(id)?id:'cartons',v));
  out.push(S('idea'));
  out.push(S(r.k===1?'has1':'hasK',v)+' '+(r.isP?S('prime',v):S('comp',v)+(/[²³⁴⁵⁶⁷⁸⁹]/.test(pw(r.f))?' '+S('raised'):'')));
  if(id==='lockers') out.push(S(r.k%2?'lockOpen':'lockClosed',v));
  else if(id==='grouping') out.push(r.isP?S('gPrime',v):S(r.pairs.length===1?'gWay1':'gWays',v));
  else if(id==='sieve') out.push(S('sieveStep',v));
  else if(id==='codes') out.push(r.f.length===2?S('code2'):S('codeWeak',v));
  else { const t=[2,3,4,5,8,9].filter(d=>n%d===0); out.push(t.length?S('tests',Object.assign({t:t.join(', ')},v)):S('testsNone',v)); }
  out.push(id==='sieve'?S('trySieve'):S('try'));
  return out; },
talk(p,r,ex){ const o={n:r.n,k:r.k,d:r.d.slice(0,12).join(', ')+(r.k>12?' …':''),f:pw(r.f),s:fmt(r.sq,1),N:r.N,pi:r.pi,o:r.open,g:r.pairs.length};
  Object.assign(o,{n1:r.n+1,alt:String(r.n).split('').reverse().map((d,i)=>(i?(i%2?' − ':' + '):'')+d).join(''),l2:r.n%100,l3:r.n%1000});
  if(ex.id==='cartons') return [tx('t1',o),tx('t2.dv',o),tx('t3.dv',o),tx('t4.cartons',o),tx('t5',o),tx('t6',o)];
  return [tx('t1',o),tx(r.isP?'t2.p':'t2.c',o),tx('t3',o),tx('t4.'+ex.id,o),tx('t5',o),tx('t6',o)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H,THEME.sky,THEME.sky);
  const fin=t>=999, ph=fin?1:(t%9)/9, ns=r.small.length, stage=fin?99:Math.floor(ph*(ns+1.6));
  // the sieve of Eratosthenes, 1 … N
  const cols=r.N<=100?10:20, rows=Math.ceil(r.N/cols), cs=Math.min(440/cols,500/rows), gx=20, gy=24;
  c.save(); c.textAlign='center'; c.textBaseline='middle'; c.font='700 '+Math.round(cs*0.42)+'px '+CF;
  for(let k=1;k<=r.N;k++){ const i=(k-1)%cols, j=Math.floor((k-1)/cols), x=gx+i*cs, y=gy+j*cs, sp=r.spf[k], si=r.small.indexOf(sp), isP=sp===k;
    const crossed=k>1&&!isP&&si>=0&&si<stage, circled=isP&&(stage>=ns||(r.small.indexOf(k)>=0&&r.small.indexOf(k)<stage));
    c.fillStyle=circled?(PCOL[Math.min(r.ps.indexOf(k),PCOL.length-1)]||THEME.good):THEME.panel; c.globalAlpha=crossed?0.35:1; c.fillRect(x+1,y+1,cs-2,cs-2);
    c.fillStyle=circled?'#fff':THEME.ink; c.fillText(String(k),x+cs/2,y+cs/2+1);
    if(crossed){ c.strokeStyle=PCOL[si%PCOL.length]; c.lineWidth=2; c.beginPath(); c.moveTo(x+3,y+cs-3); c.lineTo(x+cs-3,y+3); c.stroke(); }
    c.globalAlpha=1;
    if(k===r.n){ c.strokeStyle=THEME.gold; c.lineWidth=3; c.strokeRect(x+1,y+1,cs-2,cs-2); } }
  c.restore();
  const cur=r.small[Math.min(stage,ns-1)];
  label(c,stage<ns?tx('c.mult',{p:cur}):tx('c.left',{N:r.N,pi:r.pi}),gx+cols*cs/2,Math.min(gy+rows*cs+22,525),stage<ns?PCOL[stage%PCOL.length]:THEME.good,16);
  // the number n: verdict, factors, divisibility tests
  readout(c,[exName(this,ex),'n = '+fmt(r.n)+'  →  '+tx(r.isP?'c.prime':'c.comp')],490,12);
  const X=490;
  label(c,fmt(r.n)+' = '+(r.isP?fmt(r.n):pw(r.f)),X,104,r.isP?THEME.good:THEME.force,20,'left');
  label(c,tx('c.fac',{k:r.k})+': '+r.d.slice(0,10).join(', ')+(r.k>10?' …':''),X,144,THEME.ink,15,'left');
  label(c,'√'+fmt(r.n)+' ≈ '+fmt(r.sq,1)+'   Σ = '+r.ds,X,180,THEME.muted,15,'left');
  TESTS.forEach((d,i)=>{ const ok=r.n%d===0, x=X+30+(i%4)*112, y=222+Math.floor(i/4)*38, on=fin||Math.floor(ph*12)%8>=i;
    c.save(); c.globalAlpha=on?1:0.45; label(c,'÷'+d+' '+(ok?'✔':'✘'),x+20,y,ok?THEME.good:THEME.force,16); c.restore(); });
  // the example picture (bottom right)
  const yb=330; c.save();
  if(ex.id==='lockers'){ const m=Math.min(r.N,24), w=436/m;
    for(let k=1;k<=m;k++){ const x=X+(k-1)*w, op=Math.round(Math.sqrt(k))**2===k, sw=op?(fin?1:0.5+0.5*Math.sin(t*2+k)):0;
      c.fillStyle='#455a64'; c.fillRect(x+1,yb,w-3,96); if(op){ c.fillStyle='#263238'; c.fillRect(x+3,yb+3,w-7,90); }
      c.fillStyle=op?'#90caf9':'#78909c'; c.fillRect(x+1,yb,(w-3)*(1-0.7*sw),96);
      c.fillStyle=THEME.ink; c.font='700 11px '+CF; c.textAlign='center'; c.textBaseline='top'; c.fillText(String(k),x+w/2,yb+100); }
    label(c,'🚪 '+tx('c.open',{o:r.open,N:r.N}),X+220,yb+150,THEME.gold,17); }
  else if(ex.id==='grouping'){ const i=fin?r.pairs.length-1:Math.floor(t/1.5)%r.pairs.length, pr=r.pairs[i]||[1,r.n], a=pr[0], b=pr[1];
    if(b<=60&&r.n<=600){ const sx=Math.min(18,430/b), sy=Math.min(18,140/a), rad=Math.max(2,Math.min(sx,sy)*0.38); c.fillStyle='#43a047';
      for(let y=0;y<a;y++) for(let x=0;x<b;x++){ c.beginPath(); c.arc(X+10+x*sx,yb+10+y*sy,rad,0,7); c.fill(); } }
    label(c,'👥 '+fmt(a)+' × '+fmt(b)+' = '+fmt(r.n)+'   ('+tx('c.ways',{g:r.pairs.length})+')',X+220,yb+180,THEME.gold,17); }
  else if(ex.id==='sieve'){ label(c,'π('+r.N+') = '+r.pi,X+110,yb+40,THEME.good,22); label(c,r.ps.slice(0,14).join(', ')+(r.pi>14?' …':''),X+220,yb+90,THEME.ink,15);
    c.font='34px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('🧮',X+330+(fin?0:8*Math.sin(t*3)),yb+40); }
  else { const big=r.pairs[r.pairs.length-1], wig=fin?0:Math.sin(t*5)*4; c.font='40px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('🔒',X+40+wig,yb+50);
    label(c,r.isP?tx('c.nosplit',{n:r.n}):fmt(big[0])+' × '+fmt(big[1])+' = '+fmt(r.n),X+250,yb+50,THEME.gold,20);
    label(c,tx('c.easy'),X+220,yb+110,THEME.muted,15); }
  c.restore();
},
problems(p,r,ex){
  const s=Math.floor(r.sq), sp=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97].filter(x=>x<=Math.max(s,2));
  const cur={from:true,q:tx('q1',{n:r.n}),steps:[tx('s1a',{n:r.n,s:fmt(r.sq,1),l:sp.join(', ')}),r.isP?tx('s1p',{n:r.n,s:s}):tx('s1c',{n:r.n,p:r.f[0],f:pw(r.f)})],ans:tx(r.isP?'a1p':'a1c',{n:r.n})};
  const n2=pick([12,18,20,24,28,29,30,31,36,37,40,42,45,48]), d2=divs(n2), P2=d2.filter(x=>x*x<=n2).map(x=>x+' × '+n2/x);
  const q2={q:tx('q2',{n:n2}),steps:[P2.join(',  '),tx('s2b',{k:d2.length})],ans:d2.join(', ')+' → '+tx(d2.length===2?'c.prime':'c.comp')};
  const n3=pick([4563,2718,7425,1236,5832,9117,3405,8124,6351,2994]), s3=dsum(n3);
  const q3={q:tx('q3',{n:n3}),steps:[String(n3).split('').join(' + ')+' = '+s3,`${s3} ÷ 3 ${s3%3?'✘':'✔'},  ${s3} ÷ 9 ${s3%9?'✘':'✔'}`],ans:`÷3 ${n3%3?'✘':'✔'},  ÷9 ${n3%9?'✘':'✔'}`};
  const N4=pick([50,80,100,150,200,300,500]), o4=Math.floor(Math.sqrt(N4));
  const q4={q:tx('q4',{N:N4}),steps:[tx('s4a'),tx('s4b',{q:o4,qq:o4*o4,N:N4})],ans:tx('a4',{o:o4})};
  const CP=pick([[8,15,1],[9,28,1],[12,35,1],[14,21,7],[16,27,1],[18,24,6],[25,36,1],[20,45,5],[21,22,1],[15,26,1]]);
  const q5={q:tx('q5',{a:CP[0],b:CP[1]}),steps:[CP[0]+' = '+pw(factor(CP[0]))+',  '+CP[1]+' = '+pw(factor(CP[1])),tx('s5b',{h:CP[2]})],ans:tx(CP[2]===1?'a5y':'a5n',{h:CP[2]})};
  const B=pick([[1,0],[0,1]]), base=rint(101,899)*(B[0]?8:11), alt=String(base).split('').reverse().reduce((s2,d,i)=>s2+(i%2?-1:1)*d,0);
  const q6=B[0]?{q:tx('q6.8',{n:base}),steps:[tx('s6.8',{l:String(base%1000).padStart(3,'0')}),(base%1000)+' ÷ 8 = '+(base%1000)/8],ans:tx('a6y',{n:base,d:8})}
    :{q:tx('q6.11',{n:base}),steps:[tx('s6.11'),String(alt)+' ÷ 11 = '+fmt(alt/11)],ans:tx('a6y',{n:base,d:11})};
  return [cur,q2,q3,q4,q5,q6]; },
// "61 × 53" → n = 3233; "up to 120" (or the locker example) → N; otherwise the first number is n
parse(q,nums,setP,x){ const m=q.match(/(\d+)\s*x\s*(\d+)/);
  if(m){ const a=+m[1], b=+m[2]; setP('n',a*b,'n = '+a+' × '+b+' = '+fmt(a*b)); nums.forEach(n=>{ if(n.v===a||n.v===b||n.v===a*b) n.kind='used'; }); return; }
  const ns=nums.filter(n=>n.kind!=='used'&&n.v>=1&&n.v===Math.round(n.v)), up=x.has(q,x.KW.upto||[])||x.ex.id==='lockers';
  if(up&&ns[0]){ setP('N',ns[0].v); ns[0].kind='used'; if(ns[1]&&ns[1].v!==ns[0].v&&ns[1].v>=2){ setP('n',ns[1].v); ns[1].kind='used'; } else if(ns[1]) ns[1].kind='used'; }
  else if(ns[0]){ setP('n',ns[0].v); ns.forEach(n=>{ if(n.v===ns[0].v) n.kind='used'; }); } },
tests:[
  ["en","100 lockers and 100 students: which lockers stay open?","lockers",{"N":100}],
  ["en","can 37 students be put into equal groups? is 37 a prime number?","grouping",{"n":37}],
  ["en","sieve of Eratosthenes up to 120","sieve",{"N":120}],
  ["en","secret codes: why is 61 × 53 = 3233 hard to split back into primes?","codes",{"n":3233}],
  ["en","is 91 a prime number or composite? check divisibility","codes",{"n":91}],
  ["es","criba de Eratóstenes hasta 150","sieve",{"N":150}],
  ["es","¿es 97 un número primo? grupos iguales de 97 estudiantes","grouping",{"n":97}],
  ["hi","100 लॉकर और 100 विद्यार्थी: अंत में कितने लॉकर खुले रहेंगे?","lockers",{"N":100}],
  ["hi","क्या 97 एक अभाज्य संख्या है? 97 विद्यार्थियों के बराबर समूह","grouping",{"n":97}],
  ["te","ఎరటోస్తనీస్ జల్లెడ: 100 వరకు ప్రధాన సంఖ్యలు","sieve",{"N":100}],
  ["ta","ரகசியக் குறியீடு: 61 × 53 = 3233, பகா எண் காரணிகள்","codes",{"n":3233}],
  ["kn","36 ವಿದ್ಯಾರ್ಥಿಗಳನ್ನು ಸಮ ಗುಂಪುಗಳಾಗಿ ಮಾಡಿ: 36 ಅವಿಭಾಜ್ಯ ಸಂಖ್ಯೆಯೇ?","grouping",{"n":36}],
  ["en", "divisibility test: can 7128 cartons be packed in 8s, 9s or 11s?", "cartons", {"n": 7128}],
  ["es", "criterios de divisibilidad: ¿7128 cajas entre 8, 9 u 11?", "cartons", {"n": 7128}],
  ["hi", "विभाज्यता की जाँच: 5148 डिब्बे 8, 9 या 11 में", "cartons", {"n": 5148}],
  ["te", "భాజనీయత పరీక్ష: 7128 అట్టపెట్టెలు 8, 9, 11", "cartons", {"n": 7128}],
  ["ta", "வகுபடுந்தன்மை சோதனை: 3168 அட்டைப்பெட்டிகள்", "cartons", {"n": 3168}],
  ["kn", "ಭಾಜ್ಯತೆಯ ಪರೀಕ್ಷೆ: 7128 ರಟ್ಟಿನ ಪೆಟ್ಟಿಗೆಗಳು", "cartons", {"n": 7128}]
],
i18n:{
 en:{
  "sw.lockers":"{N} closed lockers. Student 1 switches every locker, student 2 every 2nd, student 3 every 3rd… up to student {N}. Which stay open? Look at locker {n}.","sw.grouping":"A teacher wants to stand {n} students in equal rows. How many ways can she do it?","sw.sieve":"We want every prime up to {N}, and to check whether {n} is prime.","sw.codes":"Secret codes on the internet multiply two big primes. Here the code number is {n}: can we split it back?","sw.cartons":"A factory has {n} items to pack. Which box sizes fit exactly, with none left over?","sw.idea":"A <b>prime</b> is a whole number with exactly <b>two factors</b> (numbers that divide it exactly): 1 and itself, like 2, 3, 5, 7. Others are <b>composite</b>.","sw.has1":"{n} has {k} factor: {ds}.","sw.hasK":"{n} has {k} factors: {ds}.","sw.prime":"Only 1 and {n}, so it is <b>prime</b>. We only had to try dividing up to about {sq} (the number that times itself makes {n}).","sw.comp":"So it is <b>composite</b>: {n} = {pw} in primes.","sw.raised":"(A small raised number means times itself: 2³ = 2 × 2 × 2.)","sw.lockOpen":"Locker {n} gets switched once per factor: {k} times, so it ends <b>open</b> (an odd count). Only perfect squares (like 1, 4, 9) have an odd count, so <b>{open}</b> lockers stay open.","sw.lockClosed":"Locker {n} gets switched once per factor: {k} times, so it ends <b>closed</b> (an even count). Only perfect squares (like 1, 4, 9) have an odd count, so <b>{open}</b> lockers stay open.","sw.gPrime":"A prime number of students can only make <b>one long line</b> (1 × {n}).","sw.gWay1":"Each factor pair is a rectangle: {pairs}. That is <b>{g} way</b>.","sw.gWays":"Each factor pair is a rectangle: {pairs}. That is <b>{g} ways</b>.","sw.sieveStep":"The <b>sieve</b>: cross out every multiple of 2, then of 3, 5, 7… What is never crossed out is prime. Up to {N} there are <b>{pi} primes</b>.","sw.code2":"Multiplying two primes is quick; finding them again from the answer is slow, and with huge primes it takes computers years.","sw.codeWeak":"For a real code the number must be two primes multiplied. {n} is not, so it would make a weak code.","sw.tests":"Quick tests: last digit for 2 and 5; digit sum {dsum} for 3 and 9; last two digits for 4; last three for 8. Here boxes of <b>{t}</b> fit exactly.","sw.testsNone":"Quick tests: last digit for 2 and 5; digit sum {dsum} for 3 and 9; last two digits for 4; last three for 8. Here boxes of <b>none of 2, 3, 4, 5, 8, 9</b> fit exactly.","sw.trySieve":"Try it: raise \"sieve up to N\". More numbers get crossed out, and new primes appear further apart.","sw.try":"Try it: set n to a prime like 97, then to 96. Watch how many factors appear.",
  "name":"Prime Numbers & Divisibility",
  "fsub":"a prime has exactly two factors, 1 and itself; to test n, try dividing only by primes up to √n",
  "idea":"Every whole number above 1 is either prime or a product of primes. The sieve of Eratosthenes crosses out the multiples of 2, 3, 5, 7 …; whatever is never crossed out is prime.",
  "p.n":"number n","p.N":"sieve up to N",
  "ex.lockers":"🚪 Locker puzzle","ex.grouping":"👥 Grouping students","ex.sieve":"🧮 Sieve of Eratosthenes","ex.codes":"🔐 Codes and encryption",
  "v.n":"n","v.f":"prime factors","v.k":"number of factors","v.d":"factors","v.pi":"primes up to {N}","v.open":"open lockers (perfect squares)",
  "t1":"{n} has {k} factors: {d}.",
  "t2.p":"Only 1 and {n} divide it, so {n} is prime. We only had to test the primes up to √{n} ≈ {s}.",
  "t2.c":"{n} = {f}, so it is composite. In every factor pair one number is at most √{n} ≈ {s}.",
  "t3":"Up to {N} there are {pi} primes. Ask: why is 2 the only even prime, and why is 1 not prime?",
  "t4.lockers":"{N} lockers, {N} students: locker k is switched once for each factor of k. Only perfect squares have an odd number of factors, so {o} lockers stay open.",
  "t4.grouping":"{n} students can stand in {g} different rectangles (factor pairs). A prime number of students can only make one long line.",
  "t4.sieve":"Eratosthenes, a Greek scholar, used this sieve over 2000 years ago; computers still use the same idea to list primes quickly.",
  "t4.codes":"Online security multiplies two huge primes: multiplying is easy, but splitting the product back into its primes takes far too long.",
  "q1":"On the board: is {n} prime? Show your test.",
  "s1a":"√{n} ≈ {s}: try the primes {l}","s1p":"none of them divides {n}","s1c":"{p} divides {n}: {n} = {f}",
  "a1p":"{n} is prime","a1c":"{n} is composite",
  "q2":"List all the factors of {n}. Is it prime or composite?","s2b":"{k} factors",
  "q3":"Is {n} divisible by 3? By 9? Use the digit sum.",
  "q4":"A school corridor has {N} closed lockers. Student 1 opens every locker, student 2 changes every 2nd locker, student 3 every 3rd … up to student {N}. How many lockers are open at the end?",
  "s4a":"Locker k is changed once for every factor of k.","s4b":"Only perfect squares have an odd number of factors: 1, 4, 9 … {qq} ({q}² ≤ {N})","a4":"{o} lockers",
  "c.prime":"prime","c.comp":"composite","c.mult":"crossing out multiples of {p}","c.left":"left: {pi} primes up to {N}","c.fac":"{k} factors",
  "c.open":"{o} open (perfect squares up to {N})","c.ways":"{g} ways","c.nosplit":"{n} is prime: no split","c.easy":"multiply: easy · split: hard",
  "ex.cartons":"📦 Packing cartons (divisibility tests)",
  "t2.dv":"Tests: 2, 5, 10 look at the last digit; 4 at the last two digits ({l2}); 8 at the last three ({l3}); 3 and 9 at the digit sum; 11 at the alternating sum {alt}.",
  "t3.dv":"Ask: why does the test for 4 look only at the last two digits? (100 is a multiple of 4, so the hundreds never matter.)",
  "t4.cartons":"Factory packing: if the count passes the test for 8, the cartons fill boxes of 8 with none left over.",
  "t5":"Fundamental Theorem of Arithmetic: every whole number above 1 is a product of primes in exactly one way, apart from order: {n} = {f}.",
  "t6":"{n} and {n1} are co-prime: their HCF is 1, because two consecutive numbers share no factor above 1.",
  "q5":"Are {a} and {b} co-prime?",
  "s5b":"their HCF is {h}",
  "a5y":"yes: HCF = 1",
  "a5n":"no: HCF = {h}",
  "q6.8":"Is {n} divisible by 8?",
  "s6.8":"look at the last three digits: {l}",
  "q6.11":"Is {n} divisible by 11?",
  "s6.11":"alternating sum of the digits, from the right",
  "a6y":"yes: {n} is divisible by {d}"
 },
 es:{
  "sw.lockers":"{N} casilleros cerrados. El estudiante 1 cambia todos los casilleros, el estudiante 2 uno de cada 2, el estudiante 3 uno de cada 3… hasta el estudiante {N}. ¿Cuáles quedan abiertos? Mira el casillero {n}.","sw.grouping":"Una maestra quiere colocar a {n} estudiantes en filas iguales. ¿De cuántas maneras puede hacerlo?","sw.sieve":"Queremos todos los primos hasta {N} y comprobar si {n} es primo.","sw.codes":"Los códigos secretos de internet multiplican dos primos grandes. Aquí el número del código es {n}: ¿podemos separarlo otra vez?","sw.cartons":"Una fábrica tiene {n} objetos para empaquetar. ¿Qué tamaños de caja encajan justo, sin que sobre ninguno?","sw.idea":"Un <b>primo</b> es un número entero con exactamente <b>dos divisores</b> (números que lo dividen exactamente): 1 y él mismo, como 2, 3, 5, 7. Los demás son <b>compuestos</b>.","sw.has1":"{n} tiene {k} divisor: {ds}.","sw.hasK":"{n} tiene {k} divisores: {ds}.","sw.prime":"Solo 1 y {n}, así que es <b>primo</b>. Solo tuvimos que probar a dividir hasta cerca de {sq} (el número que multiplicado por sí mismo da {n}).","sw.comp":"Así que es <b>compuesto</b>: {n} = {pw} en primos.","sw.raised":"(Un número pequeño arriba significa multiplicar por sí mismo: 2³ = 2 × 2 × 2.)","sw.lockOpen":"El casillero {n} cambia una vez por cada divisor: {k} veces, así que termina <b>abierto</b> (un número impar). Solo los cuadrados perfectos (como 1, 4, 9) tienen un número impar, así que quedan abiertos <b>{open}</b> casilleros.","sw.lockClosed":"El casillero {n} cambia una vez por cada divisor: {k} veces, así que termina <b>cerrado</b> (un número par). Solo los cuadrados perfectos (como 1, 4, 9) tienen un número impar, así que quedan abiertos <b>{open}</b> casilleros.","sw.gPrime":"Un número primo de estudiantes solo puede formar <b>una fila larga</b> (1 × {n}).","sw.gWay1":"Cada par de divisores es un rectángulo: {pairs}. Eso es <b>{g} manera</b>.","sw.gWays":"Cada par de divisores es un rectángulo: {pairs}. Eso son <b>{g} maneras</b>.","sw.sieveStep":"La <b>criba</b>: tacha todos los múltiplos de 2, luego de 3, 5, 7… Lo que nunca se tacha es primo. Hasta {N} hay <b>{pi} primos</b>.","sw.code2":"Multiplicar dos primos es rápido; volver a encontrarlos a partir del resultado es lento, y con primos enormes las computadoras tardan años.","sw.codeWeak":"Para un código de verdad, el número debe ser el producto de dos primos. {n} no lo es, así que daría un código débil.","sw.tests":"Pruebas rápidas: la última cifra para 2 y 5; la suma de cifras {dsum} para 3 y 9; las dos últimas cifras para 4; las tres últimas para 8. Aquí encajan justo las cajas de <b>{t}</b>.","sw.testsNone":"Pruebas rápidas: la última cifra para 2 y 5; la suma de cifras {dsum} para 3 y 9; las dos últimas cifras para 4; las tres últimas para 8. Aquí <b>ninguna caja de 2, 3, 4, 5, 8, 9</b> encaja justo.","sw.trySieve":"Pruébalo: sube \"criba hasta N\". Se tachan más números y los primos nuevos aparecen más separados.","sw.try":"Pruébalo: pon n en un primo como 97 y luego en 96. Mira cuántos divisores aparecen.",
  "name":"Números primos y divisibilidad",
  "fsub":"un primo tiene exactamente dos divisores, 1 y él mismo; para probar n, divide solo entre los primos hasta √n",
  "idea":"Todo número entero mayor que 1 es primo o un producto de primos. La criba de Eratóstenes tacha los múltiplos de 2, 3, 5, 7 …; lo que nunca se tacha es primo.",
  "p.n":"número n","p.N":"criba hasta N",
  "ex.lockers":"🚪 Acertijo de los casilleros","ex.grouping":"👥 Agrupar estudiantes","ex.sieve":"🧮 Criba de Eratóstenes","ex.codes":"🔐 Códigos y cifrado",
  "v.n":"n","v.f":"factores primos","v.k":"número de divisores","v.d":"divisores","v.pi":"primos hasta {N}","v.open":"casilleros abiertos (cuadrados perfectos)",
  "t1":"{n} tiene {k} divisores: {d}.",
  "t2.p":"Solo 1 y {n} lo dividen, así que {n} es primo. Bastó probar los primos hasta √{n} ≈ {s}.",
  "t2.c":"{n} = {f}, así que es compuesto. En cada par de divisores uno es como mucho √{n} ≈ {s}.",
  "t3":"Hasta {N} hay {pi} primos. Pregunta: ¿por qué 2 es el único primo par y por qué 1 no es primo?",
  "t4.lockers":"{N} casilleros, {N} estudiantes: el casillero k cambia una vez por cada divisor de k. Solo los cuadrados perfectos tienen un número impar de divisores, así que quedan {o} abiertos.",
  "t4.grouping":"{n} estudiantes pueden formar {g} rectángulos distintos (pares de divisores). Un número primo de estudiantes solo forma una fila larga.",
  "t4.sieve":"Eratóstenes, un sabio griego, usó esta criba hace más de 2000 años; las computadoras aún usan la misma idea para listar primos rápido.",
  "t4.codes":"La seguridad en internet multiplica dos primos enormes: multiplicar es fácil, pero separar el producto en sus primos lleva demasiado tiempo.",
  "q1":"En la pizarra: ¿es {n} primo? Muestra tu prueba.",
  "s1a":"√{n} ≈ {s}: prueba los primos {l}","s1p":"ninguno divide a {n}","s1c":"{p} divide a {n}: {n} = {f}",
  "a1p":"{n} es primo","a1c":"{n} es compuesto",
  "q2":"Escribe todos los divisores de {n}. ¿Es primo o compuesto?","s2b":"{k} divisores",
  "q3":"¿Es {n} divisible entre 3? ¿Y entre 9? Usa la suma de las cifras.",
  "q4":"Un pasillo escolar tiene {N} casilleros cerrados. El estudiante 1 abre todos, el 2 cambia uno de cada 2, el 3 uno de cada 3 … hasta el estudiante {N}. ¿Cuántos quedan abiertos al final?",
  "s4a":"El casillero k cambia una vez por cada divisor de k.","s4b":"Solo los cuadrados perfectos tienen un número impar de divisores: 1, 4, 9 … {qq} ({q}² ≤ {N})","a4":"{o} casilleros",
  "c.prime":"primo","c.comp":"compuesto","c.mult":"tachando múltiplos de {p}","c.left":"quedan {pi} primos hasta {N}","c.fac":"{k} divisores",
  "c.open":"{o} abiertos (cuadrados hasta {N})","c.ways":"{g} formas","c.nosplit":"{n} es primo: no se separa","c.easy":"multiplicar: fácil · separar: difícil",
  "ex.cartons":"📦 Empaquetar cajas (criterios de divisibilidad)",
  "t2.dv":"Criterios: 2, 5 y 10 miran la última cifra; 4, las dos últimas ({l2}); 8, las tres últimas ({l3}); 3 y 9, la suma de cifras; 11, la suma alterna {alt}.",
  "t3.dv":"Pregunta: ¿por qué el criterio del 4 mira solo las dos últimas cifras? (100 es múltiplo de 4, así que las centenas nunca importan.)",
  "t4.cartons":"Empaquetado en fábrica: si la cantidad pasa el criterio del 8, las cajas llenan paquetes de 8 sin que sobre ninguna.",
  "t5":"Teorema fundamental de la aritmética: todo número entero mayor que 1 es producto de primos de una sola manera, salvo el orden: {n} = {f}.",
  "t6":"{n} y {n1} son coprimos: su m.c.d. es 1, porque dos números consecutivos no comparten ningún factor mayor que 1.",
  "q5":"¿Son coprimos {a} y {b}?",
  "s5b":"su m.c.d. es {h}",
  "a5y":"sí: m.c.d. = 1",
  "a5n":"no: m.c.d. = {h}",
  "q6.8":"¿Es {n} divisible entre 8?",
  "s6.8":"mira las tres últimas cifras: {l}",
  "q6.11":"¿Es {n} divisible entre 11?",
  "s6.11":"suma alterna de las cifras, desde la derecha",
  "a6y":"sí: {n} es divisible entre {d}"
 },
 hi:{
  "sw.lockers":"{N} बंद लॉकर हैं। विद्यार्थी 1 हर लॉकर बदलता है, विद्यार्थी 2 हर दूसरा, विद्यार्थी 3 हर तीसरा… विद्यार्थी {N} तक। कौन-से खुले रहते हैं? लॉकर {n} को देखिए।","sw.grouping":"एक शिक्षिका {n} विद्यार्थियों को बराबर पंक्तियों में खड़ा करना चाहती हैं। वे यह कितने तरीकों से कर सकती हैं?","sw.sieve":"हमें {N} तक की सभी अभाज्य संख्याएँ चाहिए, और यह जाँचना है कि {n} अभाज्य है या नहीं।","sw.codes":"इंटरनेट के गुप्त कोड दो बड़ी अभाज्य संख्याओं का गुणा करते हैं। यहाँ कोड की संख्या {n} है: क्या हम इसे वापस तोड़ सकते हैं?","sw.cartons":"एक कारखाने में पैक करने के लिए {n} चीज़ें हैं। किस आकार के डिब्बे ठीक-ठीक भरते हैं, बिना कुछ बचे?","sw.idea":"<b>अभाज्य</b> संख्या वह पूर्ण संख्या है जिसके ठीक <b>दो गुणनखंड</b> (वे संख्याएँ जो उसे पूरा-पूरा बाँटती हैं) होते हैं: 1 और वह स्वयं, जैसे 2, 3, 5, 7। बाकी <b>भाज्य</b> संख्याएँ हैं।","sw.has1":"{n} का {k} गुणनखंड है: {ds}।","sw.hasK":"{n} के {k} गुणनखंड हैं: {ds}।","sw.prime":"केवल 1 और {n}, इसलिए यह <b>अभाज्य</b> है। हमें बस लगभग {sq} तक भाग देकर देखना पड़ा (वह संख्या जिसे खुद से गुणा करने पर {n} बनता है)।","sw.comp":"इसलिए यह <b>भाज्य</b> है: अभाज्य संख्याओं में {n} = {pw}।","sw.raised":"(ऊपर छोटी लिखी संख्या का मतलब है खुद से गुणा: 2³ = 2 × 2 × 2।)","sw.lockOpen":"लॉकर {n} हर गुणनखंड पर एक बार बदलता है: {k} बार, इसलिए अंत में <b>खुला</b> रहता है (विषम गिनती)। केवल पूर्ण वर्गों (जैसे 1, 4, 9) की गिनती विषम होती है, इसलिए <b>{open}</b> लॉकर खुले रहते हैं।","sw.lockClosed":"लॉकर {n} हर गुणनखंड पर एक बार बदलता है: {k} बार, इसलिए अंत में <b>बंद</b> रहता है (सम गिनती)। केवल पूर्ण वर्गों (जैसे 1, 4, 9) की गिनती विषम होती है, इसलिए <b>{open}</b> लॉकर खुले रहते हैं।","sw.gPrime":"अभाज्य संख्या जितने विद्यार्थी केवल <b>एक लंबी पंक्ति</b> बना सकते हैं (1 × {n})।","sw.gWay1":"हर गुणनखंड जोड़ी एक आयत है: {pairs}। यानी <b>{g} तरीका</b>।","sw.gWays":"हर गुणनखंड जोड़ी एक आयत है: {pairs}। यानी <b>{g} तरीके</b>।","sw.sieveStep":"<b>छलनी</b>: 2 के सभी गुणज काटिए, फिर 3, 5, 7… के। जो कभी नहीं कटता वह अभाज्य है। {N} तक <b>{pi} अभाज्य संख्याएँ</b> हैं।","sw.code2":"दो अभाज्य संख्याओं का गुणा जल्दी होता है; उत्तर से उन्हें फिर से ढूँढना धीमा है, और बहुत बड़ी अभाज्य संख्याओं में कंप्यूटरों को बरसों लगते हैं।","sw.codeWeak":"असली कोड के लिए संख्या दो अभाज्य संख्याओं का गुणनफल होनी चाहिए। {n} ऐसी नहीं है, इसलिए इससे कमज़ोर कोड बनेगा।","sw.tests":"जल्दी जाँच: 2 और 5 के लिए आखिरी अंक; 3 और 9 के लिए अंकों का योग {dsum}; 4 के लिए आखिरी दो अंक; 8 के लिए आखिरी तीन। यहाँ <b>{t}</b> वाले डिब्बे ठीक-ठीक भरते हैं।","sw.testsNone":"जल्दी जाँच: 2 और 5 के लिए आखिरी अंक; 3 और 9 के लिए अंकों का योग {dsum}; 4 के लिए आखिरी दो अंक; 8 के लिए आखिरी तीन। यहाँ 2, 3, 4, 5, 8, 9 में से <b>कोई भी डिब्बा</b> ठीक-ठीक नहीं भरता।","sw.trySieve":"करके देखिए: \"छलनी N तक\" बढ़ाइए। ज़्यादा संख्याएँ कटती हैं, और नई अभाज्य संख्याएँ और दूर-दूर मिलती हैं।","sw.try":"करके देखिए: n को 97 जैसी अभाज्य संख्या पर रखिए, फिर 96 पर। देखिए कितने गुणनखंड आते हैं।",
  "name":"अभाज्य संख्याएँ और विभाज्यता",
  "fsub":"अभाज्य संख्या के ठीक दो गुणनखंड होते हैं, 1 और वह स्वयं; n जाँचने के लिए केवल √n तक की अभाज्य संख्याओं से भाग दीजिए",
  "idea":"1 से बड़ी हर पूर्ण संख्या या तो अभाज्य है या अभाज्य संख्याओं का गुणनफल। इरैटोस्थनीज़ की छलनी 2, 3, 5, 7 … के गुणज काटती है; जो कभी नहीं कटता वह अभाज्य है।",
  "p.n":"संख्या n","p.N":"छलनी N तक",
  "ex.lockers":"🚪 लॉकर पहेली","ex.grouping":"👥 विद्यार्थियों के समूह","ex.sieve":"🧮 इरैटोस्थनीज़ की छलनी","ex.codes":"🔐 कोड और कूटलेखन",
  "v.n":"n","v.f":"अभाज्य गुणनखंड","v.k":"गुणनखंडों की संख्या","v.d":"गुणनखंड","v.pi":"{N} तक अभाज्य","v.open":"खुले लॉकर (पूर्ण वर्ग)",
  "t1":"{n} के {k} गुणनखंड हैं: {d}।",
  "t2.p":"केवल 1 और {n} ही इसे विभाजित करते हैं, इसलिए {n} अभाज्य है। हमें केवल √{n} ≈ {s} तक की अभाज्य संख्याएँ जाँचनी पड़ीं।",
  "t2.c":"{n} = {f}, इसलिए यह भाज्य है। हर गुणनखंड जोड़ी में एक संख्या अधिकतम √{n} ≈ {s} होती है।",
  "t3":"{N} तक {pi} अभाज्य संख्याएँ हैं। पूछिए: 2 ही एकमात्र सम अभाज्य क्यों है, और 1 अभाज्य क्यों नहीं?",
  "t4.lockers":"{N} लॉकर, {N} विद्यार्थी: लॉकर k अपने हर गुणनखंड पर एक बार बदलता है। केवल पूर्ण वर्गों के गुणनखंड विषम संख्या में होते हैं, इसलिए {o} लॉकर खुले रहते हैं।",
  "t4.grouping":"{n} विद्यार्थी {g} अलग आयतों (गुणनखंड जोड़ियों) में खड़े हो सकते हैं। अभाज्य संख्या में विद्यार्थी केवल एक लंबी पंक्ति बना सकते हैं।",
  "t4.sieve":"यूनानी विद्वान इरैटोस्थनीज़ ने 2000 से अधिक वर्ष पहले यह छलनी बनाई; कंप्यूटर आज भी यही तरीका अभाज्य संख्याएँ जल्दी निकालने में लगाते हैं।",
  "t4.codes":"इंटरनेट सुरक्षा दो बहुत बड़ी अभाज्य संख्याओं का गुणा करती है: गुणा आसान है, पर गुणनफल को वापस अभाज्यों में तोड़ने में बहुत अधिक समय लगता है।",
  "q1":"बोर्ड पर: क्या {n} अभाज्य है? अपनी जाँच दिखाइए।",
  "s1a":"√{n} ≈ {s}: अभाज्य संख्याएँ {l} आज़माइए","s1p":"इनमें से कोई {n} को विभाजित नहीं करती","s1c":"{p} से {n} विभाजित होता है: {n} = {f}",
  "a1p":"{n} अभाज्य है","a1c":"{n} भाज्य है",
  "q2":"{n} के सभी गुणनखंड लिखिए। यह अभाज्य है या भाज्य?","s2b":"{k} गुणनखंड",
  "q3":"क्या {n} संख्या 3 से विभाज्य है? 9 से? अंकों का योग लगाइए।",
  "q4":"स्कूल के गलियारे में {N} बंद लॉकर हैं। विद्यार्थी 1 हर लॉकर खोलता है, विद्यार्थी 2 हर दूसरा बदलता है, विद्यार्थी 3 हर तीसरा … विद्यार्थी {N} तक। अंत में कितने लॉकर खुले रहेंगे?",
  "s4a":"लॉकर k अपने हर गुणनखंड पर एक बार बदलता है।","s4b":"केवल पूर्ण वर्गों के गुणनखंड विषम संख्या में होते हैं: 1, 4, 9 … {qq} ({q}² ≤ {N})","a4":"{o} लॉकर",
  "c.prime":"अभाज्य","c.comp":"भाज्य","c.mult":"{p} के गुणज कट रहे हैं","c.left":"{N} तक {pi} अभाज्य बचे","c.fac":"{k} गुणनखंड",
  "c.open":"{o} खुले ({N} तक पूर्ण वर्ग)","c.ways":"{g} तरीके","c.nosplit":"{n} अभाज्य है: टूटता नहीं","c.easy":"गुणा: आसान · तोड़ना: कठिन",
  "ex.cartons":"📦 डिब्बे पैक करना (विभाज्यता की जाँच)",
  "t2.dv":"जाँच: 2, 5, 10 के लिए अंतिम अंक; 4 के लिए अंतिम दो अंक ({l2}); 8 के लिए अंतिम तीन ({l3}); 3 और 9 के लिए अंकों का योग; 11 के लिए एकांतर योग {alt}।",
  "t3.dv":"पूछिए: 4 की जाँच केवल अंतिम दो अंक क्यों देखती है? (100, 4 का गुणज है, इसलिए सैकड़े कभी फ़र्क नहीं डालते।)",
  "t4.cartons":"कारखाने में पैकिंग: गिनती 8 की जाँच में खरी उतरे तो डिब्बे 8-8 के पैकेट में बिना बचे भर जाते हैं।",
  "t5":"अंकगणित की आधारभूत प्रमेय: 1 से बड़ी हर पूर्ण संख्या, क्रम छोड़कर, केवल एक तरह से अभाज्य संख्याओं का गुणनफल है: {n} = {f}।",
  "t6":"{n} और {n1} सह-अभाज्य हैं: उनका म.स.प. 1 है, क्योंकि दो क्रमागत संख्याओं में 1 से बड़ा कोई साझा गुणनखंड नहीं।",
  "q5":"क्या {a} और {b} सह-अभाज्य हैं?",
  "s5b":"उनका म.स.प. {h} है",
  "a5y":"हाँ: म.स.प. = 1",
  "a5n":"नहीं: म.स.प. = {h}",
  "q6.8":"क्या {n}, 8 से विभाज्य है?",
  "s6.8":"अंतिम तीन अंक देखिए: {l}",
  "q6.11":"क्या {n}, 11 से विभाज्य है?",
  "s6.11":"दाएँ से अंकों का एकांतर योग",
  "a6y":"हाँ: {n}, {d} से विभाज्य है"
 },
 te:{
  "sw.lockers":"మూసి ఉన్న లాకర్లు: {N}. విద్యార్థి 1 ప్రతి లాకర్‌ను మారుస్తాడు, విద్యార్థి 2 ప్రతి 2వ దాన్ని, విద్యార్థి 3 ప్రతి 3వ దాన్ని… చివరి విద్యార్థి సంఖ్య {N}. ఏవి తెరిచి ఉంటాయి? లాకర్ సంఖ్య {n} చూడండి.","sw.grouping":"ఒక ఉపాధ్యాయురాలు {n} మంది విద్యార్థులను సమాన వరుసల్లో నిలబెట్టాలనుకుంటోంది. ఎన్ని రకాలుగా చేయగలదు?","sw.sieve":"{N} వరకు ఉన్న అన్ని ప్రధాన సంఖ్యలు కావాలి, ఇంకా {n} ప్రధాన సంఖ్యా కాదా అని చూడాలి.","sw.codes":"ఇంటర్నెట్ రహస్య కోడ్‌లు రెండు పెద్ద ప్రధాన సంఖ్యలను గుణిస్తాయి. ఇక్కడ కోడ్ సంఖ్య {n}: దాన్ని తిరిగి విడదీయగలమా?","sw.cartons":"ఒక కర్మాగారంలో ప్యాక్ చేయాల్సిన వస్తువులు: {n}. ఏ సైజు పెట్టెలు ఒక్కటీ మిగలకుండా సరిగ్గా సరిపోతాయి?","sw.idea":"<b>ప్రధాన సంఖ్య</b> అంటే సరిగ్గా <b>రెండు కారణాంకాలు</b> (దాన్ని పూర్తిగా భాగించే సంఖ్యలు) ఉన్న పూర్ణ సంఖ్య: 1, అదే సంఖ్య; ఉదాహరణకు 2, 3, 5, 7. మిగతావి <b>సంయుక్త సంఖ్యలు</b>.","sw.has1":"{n} యొక్క కారణాంకాల సంఖ్య {k}: {ds}.","sw.hasK":"{n} యొక్క కారణాంకాల సంఖ్య {k}: {ds}.","sw.prime":"1, {n} మాత్రమే, కాబట్టి ఇది <b>ప్రధాన సంఖ్య</b>. సుమారు {sq} వరకు మాత్రమే భాగించి చూడాల్సి వచ్చింది (తనతో తానే గుణిస్తే {n} అయ్యే సంఖ్య అది).","sw.comp":"కాబట్టి ఇది <b>సంయుక్త సంఖ్య</b>: ప్రధాన సంఖ్యలలో {n} = {pw}.","sw.raised":"(పైన చిన్నగా రాసిన సంఖ్య అంటే తనతో తానే గుణించడం: 2³ = 2 × 2 × 2.)","sw.lockOpen":"లాకర్ {n} ప్రతి కారణాంకానికి ఒకసారి మారుతుంది: మొత్తం {k} సార్లు, కాబట్టి చివరికి <b>తెరిచి</b> ఉంటుంది (బేసి లెక్క). పూర్ణ వర్గాలకు (1, 4, 9 లాంటివి) మాత్రమే బేసి లెక్క, కాబట్టి తెరిచి ఉండే లాకర్లు: <b>{open}</b>.","sw.lockClosed":"లాకర్ {n} ప్రతి కారణాంకానికి ఒకసారి మారుతుంది: మొత్తం {k} సార్లు, కాబట్టి చివరికి <b>మూసి</b> ఉంటుంది (సరి లెక్క). పూర్ణ వర్గాలకు (1, 4, 9 లాంటివి) మాత్రమే బేసి లెక్క, కాబట్టి తెరిచి ఉండే లాకర్లు: <b>{open}</b>.","sw.gPrime":"విద్యార్థుల సంఖ్య ప్రధాన సంఖ్య అయితే <b>ఒకే పొడవాటి వరుస</b> మాత్రమే కుదురుతుంది (1 × {n}).","sw.gWay1":"ప్రతి కారణాంకాల జత ఒక దీర్ఘచతురస్రం: {pairs}. అంటే <b>{g} రకం</b>.","sw.gWays":"ప్రతి కారణాంకాల జత ఒక దీర్ఘచతురస్రం: {pairs}. అంటే <b>{g} రకాలు</b>.","sw.sieveStep":"<b>జల్లెడ</b>: 2 యొక్క ప్రతి గుణిజాన్ని కొట్టివేయండి, తర్వాత 3, 5, 7… వాటివి. ఎప్పటికీ కొట్టివేయబడనిది ప్రధాన సంఖ్య. {N} వరకు ఉన్న ప్రధాన సంఖ్యలు: <b>{pi}</b>.","sw.code2":"రెండు ప్రధాన సంఖ్యలను గుణించడం త్వరగా అవుతుంది; జవాబు నుంచి వాటిని తిరిగి కనుక్కోవడం నెమ్మదిగా అవుతుంది, చాలా పెద్ద ప్రధాన సంఖ్యలైతే కంప్యూటర్లకు ఏళ్లు పడుతుంది.","sw.codeWeak":"నిజమైన కోడ్‌కు ఆ సంఖ్య రెండు ప్రధాన సంఖ్యల లబ్ధం కావాలి. {n} అలా కాదు, కాబట్టి అది బలహీనమైన కోడ్ అవుతుంది.","sw.tests":"త్వరిత పరీక్షలు: 2, 5 కోసం చివరి అంకె; 3, 9 కోసం అంకెల మొత్తం {dsum}; 4 కోసం చివరి రెండు అంకెలు; 8 కోసం చివరి మూడు. ఇక్కడ సరిగ్గా సరిపోయే పెట్టెల సైజులు: <b>{t}</b>.","sw.testsNone":"త్వరిత పరీక్షలు: 2, 5 కోసం చివరి అంకె; 3, 9 కోసం అంకెల మొత్తం {dsum}; 4 కోసం చివరి రెండు అంకెలు; 8 కోసం చివరి మూడు. ఇక్కడ 2, 3, 4, 5, 8, 9 లో <b>ఏ పెట్టె కూడా</b> సరిగ్గా సరిపోదు.","sw.trySieve":"ప్రయత్నించండి: \"జల్లెడ N వరకు\" ను పెంచండి. ఇంకా ఎక్కువ సంఖ్యలు కొట్టివేయబడతాయి, కొత్త ప్రధాన సంఖ్యలు ఇంకా దూరం దూరంగా వస్తాయి.","sw.try":"ప్రయత్నించండి: n ను 97 లాంటి ప్రధాన సంఖ్యకు, తర్వాత 96 కు మార్చండి. ఎన్ని కారణాంకాలు వస్తాయో చూడండి.",
  "name":"ప్రధాన సంఖ్యలు, భాజనీయత",
  "fsub":"ప్రధాన సంఖ్యకు సరిగ్గా రెండు కారణాంకాలు, 1 మరియు అదే; n ను పరీక్షించడానికి √n వరకు ఉన్న ప్రధాన సంఖ్యలతో మాత్రమే భాగించండి",
  "idea":"1 కంటే పెద్ద ప్రతి పూర్ణ సంఖ్య ప్రధాన సంఖ్య లేదా ప్రధాన సంఖ్యల లబ్ధం. ఎరటోస్తనీస్ జల్లెడ 2, 3, 5, 7 … గుణిజాలను కొట్టివేస్తుంది; ఎప్పటికీ కొట్టివేయబడనిది ప్రధాన సంఖ్య.",
  "p.n":"సంఖ్య n","p.N":"జల్లెడ N వరకు",
  "ex.lockers":"🚪 లాకర్ పజిల్","ex.grouping":"👥 విద్యార్థుల గుంపులు","ex.sieve":"🧮 ఎరటోస్తనీస్ జల్లెడ","ex.codes":"🔐 కోడ్‌లు, గూఢలిపి",
  "v.n":"n","v.f":"ప్రధాన కారణాంకాలు","v.k":"కారణాంకాల సంఖ్య","v.d":"కారణాంకాలు","v.pi":"{N} వరకు ప్రధాన సంఖ్యలు","v.open":"తెరిచిన లాకర్లు (పూర్ణ వర్గాలు)",
  "t1":"{n} కు {k} కారణాంకాలు: {d}.",
  "t2.p":"1, {n} మాత్రమే దీన్ని భాగిస్తాయి, కాబట్టి {n} ప్రధాన సంఖ్య. √{n} ≈ {s} వరకు ఉన్న ప్రధాన సంఖ్యలను మాత్రమే పరీక్షించాం.",
  "t2.c":"{n} = {f}, కాబట్టి ఇది సంయుక్త సంఖ్య. ప్రతి కారణాంకాల జతలో ఒకటి గరిష్ఠంగా √{n} ≈ {s}.",
  "t3":"{N} వరకు {pi} ప్రధాన సంఖ్యలు ఉన్నాయి. అడగండి: 2 ఒక్కటే సరి ప్రధాన సంఖ్య ఎందుకు, 1 ప్రధాన సంఖ్య ఎందుకు కాదు?",
  "t4.lockers":"{N} లాకర్లు, {N} విద్యార్థులు: లాకర్ k దాని ప్రతి కారణాంకానికి ఒకసారి మారుతుంది. పూర్ణ వర్గాలకు మాత్రమే బేసి సంఖ్యలో కారణాంకాలు, కాబట్టి {o} లాకర్లు తెరిచి ఉంటాయి.",
  "t4.grouping":"{n} మంది విద్యార్థులు {g} వేర్వేరు దీర్ఘచతురస్రాలుగా (కారణాంకాల జతలు) నిలబడవచ్చు. ప్రధాన సంఖ్యలో విద్యార్థులు ఒకే పొడవైన వరుసగా మాత్రమే నిలబడగలరు.",
  "t4.sieve":"గ్రీకు పండితుడు ఎరటోస్తనీస్ 2000 సంవత్సరాలకు పైగా క్రితం ఈ జల్లెడ వాడాడు; కంప్యూటర్లు ఇప్పటికీ ఇదే ఆలోచనతో ప్రధాన సంఖ్యలను త్వరగా జాబితా చేస్తాయి.",
  "t4.codes":"ఇంటర్నెట్ భద్రత రెండు చాలా పెద్ద ప్రధాన సంఖ్యలను గుణిస్తుంది: గుణించడం సులభం, కానీ లబ్ధాన్ని తిరిగి ప్రధాన సంఖ్యలుగా విడగొట్టడానికి చాలా ఎక్కువ సమయం పడుతుంది.",
  "q1":"బోర్డుపై: {n} ప్రధాన సంఖ్యా? మీ పరీక్ష చూపండి.",
  "s1a":"√{n} ≈ {s}: ప్రధాన సంఖ్యలు {l} ప్రయత్నించండి","s1p":"వీటిలో ఏదీ {n} ను భాగించదు","s1c":"{p} తో {n} భాగించబడుతుంది: {n} = {f}",
  "a1p":"{n} ప్రధాన సంఖ్య","a1c":"{n} సంయుక్త సంఖ్య",
  "q2":"{n} యొక్క అన్ని కారణాంకాలు రాయండి. ఇది ప్రధాన సంఖ్యా లేక సంయుక్త సంఖ్యా?","s2b":"{k} కారణాంకాలు",
  "q3":"{n} ను 3 నిశ్శేషంగా భాగిస్తుందా? 9? అంకెల మొత్తం వాడండి.",
  "q4":"బడి వరండాలో {N} మూసిన లాకర్లు ఉన్నాయి. విద్యార్థి 1 అన్నీ తెరుస్తాడు, విద్యార్థి 2 ప్రతి 2వది మారుస్తాడు, విద్యార్థి 3 ప్రతి 3వది … విద్యార్థి {N} వరకు. చివరికి ఎన్ని లాకర్లు తెరిచి ఉంటాయి?",
  "s4a":"లాకర్ k దాని ప్రతి కారణాంకానికి ఒకసారి మారుతుంది.","s4b":"పూర్ణ వర్గాలకు మాత్రమే బేసి సంఖ్యలో కారణాంకాలు: 1, 4, 9 … {qq} ({q}² ≤ {N})","a4":"{o} లాకర్లు",
  "c.prime":"ప్రధాన సంఖ్య","c.comp":"సంయుక్త సంఖ్య","c.mult":"{p} గుణిజాలు కొట్టివేత","c.left":"{N} వరకు {pi} ప్రధాన సంఖ్యలు మిగిలాయి","c.fac":"{k} కారణాంకాలు",
  "c.open":"{o} తెరిచి ఉన్నాయి ({N} వరకు పూర్ణ వర్గాలు)","c.ways":"{g} విధాలు","c.nosplit":"{n} ప్రధాన సంఖ్య: విడిపోదు","c.easy":"గుణించడం: సులభం · విడగొట్టడం: కష్టం",
  "ex.cartons":"📦 అట్టపెట్టెల ప్యాకింగ్ (భాజనీయత పరీక్షలు)",
  "t2.dv":"పరీక్షలు: 2, 5, 10 కి చివరి అంకె; 4 కి చివరి రెండు అంకెలు ({l2}); 8 కి చివరి మూడు ({l3}); 3, 9 కి అంకెల మొత్తం; 11 కి ఏకాంతర మొత్తం {alt}.",
  "t3.dv":"అడగండి: 4 పరీక్ష చివరి రెండు అంకెలనే ఎందుకు చూస్తుంది? (100, 4 గుణిజం, కాబట్టి వందలు ఎప్పుడూ ప్రభావం చూపవు.)",
  "t4.cartons":"కర్మాగారంలో ప్యాకింగ్: లెక్క 8 పరీక్షలో నెగ్గితే పెట్టెలు 8 చొప్పున మిగలకుండా నిండుతాయి.",
  "t5":"అంకగణిత ప్రాథమిక సిద్ధాంతం: 1 కంటే పెద్ద ప్రతి పూర్ణ సంఖ్య, క్రమం తప్ప, ఒకే విధంగా ప్రధాన సంఖ్యల లబ్ధం: {n} = {f}.",
  "t6":"{n}, {n1} పరస్పర ప్రధానాలు: వాటి గ.సా.భా. 1, ఎందుకంటే రెండు వరుస సంఖ్యలకు 1 కంటే పెద్ద ఉమ్మడి కారణాంకం లేదు.",
  "q5":"{a}, {b} పరస్పర ప్రధానాలా?",
  "s5b":"వాటి గ.సా.భా. {h}",
  "a5y":"అవును: గ.సా.భా. = 1",
  "a5n":"కాదు: గ.సా.భా. = {h}",
  "q6.8":"{n} ని 8 భాగిస్తుందా?",
  "s6.8":"చివరి మూడు అంకెలు చూడండి: {l}",
  "q6.11":"{n} ని 11 భాగిస్తుందా?",
  "s6.11":"కుడి నుంచి అంకెల ఏకాంతర మొత్తం",
  "a6y":"అవును: {n} ని {d} భాగిస్తుంది"
 },
 ta:{
  "sw.lockers":"மூடிய லாக்கர்கள்: {N}. மாணவர் 1 ஒவ்வொரு லாக்கரையும் மாற்றுகிறார், மாணவர் 2 ஒவ்வொரு 2-வதையும், மாணவர் 3 ஒவ்வொரு 3-வதையும்… கடைசி மாணவரின் எண் {N}. எவை திறந்திருக்கும்? லாக்கர் எண் {n}: அதைப் பாருங்கள்.","sw.grouping":"ஓர் ஆசிரியை {n} மாணவர்களைச் சம வரிசைகளில் நிறுத்த விரும்புகிறார். எத்தனை வழிகளில் செய்யலாம்?","sw.sieve":"{N} வரையுள்ள எல்லாப் பகா எண்களும் வேண்டும்; {n} பகா எண்ணா என்றும் பார்க்க வேண்டும்.","sw.codes":"இணையத்தின் ரகசியக் குறியீடுகள் இரண்டு பெரிய பகா எண்களைப் பெருக்குகின்றன. இங்கே குறியீட்டு எண் {n}: அதைத் திரும்பப் பிரிக்க முடியுமா?","sw.cartons":"ஒரு தொழிற்சாலையில் அடைக்க வேண்டிய பொருள்கள்: {n}. எந்த அளவுப் பெட்டிகள் ஒன்றும் மீதமின்றிச் சரியாகப் பொருந்தும்?","sw.idea":"<b>பகா எண்</b> என்பது சரியாக <b>இரண்டு காரணிகள்</b> (அதை மீதமின்றி வகுக்கும் எண்கள்) கொண்ட முழு எண்: 1-உம் அதே எண்ணும்; எடுத்துக்காட்டு 2, 3, 5, 7. மற்றவை <b>பகு எண்கள்</b>.","sw.has1":"{n} என்ற எண்ணின் காரணிகள் {k}: {ds}.","sw.hasK":"{n} என்ற எண்ணின் காரணிகள் {k}: {ds}.","sw.prime":"இரண்டு காரணிகள் மட்டுமே: 1, {n}. எனவே இது <b>பகா எண்</b>. சுமார் {sq} வரை மட்டுமே வகுத்துப் பார்க்க வேண்டியிருந்தது (தன்னைத் தானே பெருக்கினால் {n} வரும் எண் அது).","sw.comp":"எனவே இது <b>பகு எண்</b>: பகா எண்களில் {n} = {pw}.","sw.raised":"(மேலே சிறிதாக எழுதிய எண் என்றால் தன்னைத் தானே பெருக்குவது: 2³ = 2 × 2 × 2.)","sw.lockOpen":"லாக்கர் எண் {n} ஒவ்வொரு காரணிக்கும் ஒருமுறை மாறுகிறது: மொத்தம் {k} முறை, எனவே இறுதியில் <b>திறந்து</b> இருக்கும் (ஒற்றை எண்ணிக்கை). முழு வர்க்கங்களுக்கு (1, 4, 9 போன்றவை) மட்டுமே ஒற்றை எண்ணிக்கை, எனவே திறந்திருக்கும் லாக்கர்கள்: <b>{open}</b>.","sw.lockClosed":"லாக்கர் எண் {n} ஒவ்வொரு காரணிக்கும் ஒருமுறை மாறுகிறது: மொத்தம் {k} முறை, எனவே இறுதியில் <b>மூடி</b> இருக்கும் (இரட்டை எண்ணிக்கை). முழு வர்க்கங்களுக்கு (1, 4, 9 போன்றவை) மட்டுமே ஒற்றை எண்ணிக்கை, எனவே திறந்திருக்கும் லாக்கர்கள்: <b>{open}</b>.","sw.gPrime":"மாணவர்களின் எண்ணிக்கை பகா எண் என்றால் <b>ஒரே நீண்ட வரிசை</b> மட்டுமே முடியும் (1 × {n}).","sw.gWay1":"ஒவ்வொரு காரணி ஜோடியும் ஒரு செவ்வகம்: {pairs}. அதாவது <b>{g} வழி</b>.","sw.gWays":"ஒவ்வொரு காரணி ஜோடியும் ஒரு செவ்வகம்: {pairs}. அதாவது <b>{g} வழிகள்</b>.","sw.sieveStep":"<b>சல்லடை</b>: 2-இன் ஒவ்வொரு மடங்கையும் அடியுங்கள், பிறகு 3, 5, 7… இன் மடங்குகளை. ஒருபோதும் அடிக்கப்படாதது பகா எண். {N} வரையுள்ள பகா எண்கள்: <b>{pi}</b>.","sw.code2":"இரண்டு பகா எண்களைப் பெருக்குவது விரைவானது; விடையிலிருந்து அவற்றைத் திரும்பக் கண்டுபிடிப்பது மெதுவானது, மிகப் பெரிய பகா எண்கள் என்றால் கணினிகளுக்குப் பல ஆண்டுகள் ஆகும்.","sw.codeWeak":"உண்மையான குறியீட்டுக்கு அந்த எண் இரண்டு பகா எண்களின் பெருக்கலாக இருக்க வேண்டும். {n} அப்படி இல்லை, எனவே அது பலவீனமான குறியீடாக இருக்கும்.","sw.tests":"விரைவுச் சோதனைகள்: 2, 5 க்குக் கடைசி இலக்கம்; 3, 9 க்கு இலக்கங்களின் கூடுதல் {dsum}; 4 க்குக் கடைசி இரண்டு இலக்கங்கள்; 8 க்குக் கடைசி மூன்று. இங்கே சரியாகப் பொருந்தும் பெட்டி அளவுகள்: <b>{t}</b>.","sw.testsNone":"விரைவுச் சோதனைகள்: 2, 5 க்குக் கடைசி இலக்கம்; 3, 9 க்கு இலக்கங்களின் கூடுதல் {dsum}; 4 க்குக் கடைசி இரண்டு இலக்கங்கள்; 8 க்குக் கடைசி மூன்று. இங்கே 2, 3, 4, 5, 8, 9 இல் <b>எந்தப் பெட்டியும்</b> சரியாகப் பொருந்தாது.","sw.trySieve":"முயன்று பாருங்கள்: \"சல்லடை N வரை\" ஐக் கூட்டுங்கள். மேலும் பல எண்கள் அடிக்கப்படும், புதிய பகா எண்கள் இன்னும் இடைவெளி விட்டுத் தோன்றும்.","sw.try":"முயன்று பாருங்கள்: n ஐ 97 போன்ற பகா எண்ணாக, பிறகு 96 ஆக மாற்றுங்கள். எத்தனை காரணிகள் வருகின்றன எனப் பாருங்கள்.",
  "name":"பகா எண்களும் வகுபடும் தன்மையும்",
  "fsub":"பகா எண்ணுக்கு சரியாக இரண்டு காரணிகள், 1 மற்றும் அதே எண்; n-ஐச் சோதிக்க √n வரையுள்ள பகா எண்களால் மட்டும் வகுக்கவும்",
  "idea":"1-ஐ விடப் பெரிய ஒவ்வொரு முழு எண்ணும் பகா எண் அல்லது பகா எண்களின் பெருக்கல். எரட்டோஸ்தனிஸ் சல்லடை 2, 3, 5, 7 … இன் மடங்குகளை அடிக்கிறது; ஒருபோதும் அடிக்கப்படாதது பகா எண்.",
  "p.n":"எண் n","p.N":"சல்லடை N வரை",
  "ex.lockers":"🚪 லாக்கர் புதிர்","ex.grouping":"👥 மாணவர் குழுக்கள்","ex.sieve":"🧮 எரட்டோஸ்தனிஸ் சல்லடை","ex.codes":"🔐 குறியீடுகளும் மறையாக்கமும்",
  "v.n":"n","v.f":"பகா காரணிகள்","v.k":"காரணிகளின் எண்ணிக்கை","v.d":"காரணிகள்","v.pi":"{N} வரை பகா எண்கள்","v.open":"திறந்த லாக்கர்கள் (முழு வர்க்கங்கள்)",
  "t1":"{n}-க்கு {k} காரணிகள்: {d}.",
  "t2.p":"1, {n} மட்டுமே இதை வகுக்கும், எனவே {n} பகா எண். √{n} ≈ {s} வரையுள்ள பகா எண்களை மட்டும் சோதித்தோம்.",
  "t2.c":"{n} = {f}, எனவே இது பகு எண். ஒவ்வொரு காரணி ஜோடியிலும் ஓர் எண் அதிகபட்சம் √{n} ≈ {s}.",
  "t3":"{N} வரை {pi} பகா எண்கள் உள்ளன. கேளுங்கள்: 2 மட்டும் ஏன் ஒரே இரட்டைப் பகா எண்? 1 ஏன் பகா எண் அல்ல?",
  "t4.lockers":"{N} லாக்கர்கள், {N} மாணவர்கள்: லாக்கர் k அதன் ஒவ்வொரு காரணிக்கும் ஒருமுறை மாறும். முழு வர்க்கங்களுக்கு மட்டுமே ஒற்றை எண்ணிக்கையில் காரணிகள், எனவே {o} லாக்கர்கள் திறந்திருக்கும்.",
  "t4.grouping":"{n} மாணவர்கள் {g} வெவ்வேறு செவ்வகங்களாக (காரணி ஜோடிகள்) நிற்கலாம். பகா எண்ணிக்கையில் மாணவர்கள் ஒரே நீண்ட வரிசையாக மட்டுமே நிற்க முடியும்.",
  "t4.sieve":"கிரேக்க அறிஞர் எரட்டோஸ்தனிஸ் 2000 ஆண்டுகளுக்கு முன்பே இந்தச் சல்லடையைப் பயன்படுத்தினார்; கணினிகள் இன்றும் இதே முறையில் பகா எண்களை விரைவாகப் பட்டியலிடுகின்றன.",
  "t4.codes":"இணையப் பாதுகாப்பு இரண்டு மிகப் பெரிய பகா எண்களைப் பெருக்குகிறது: பெருக்குவது எளிது, ஆனால் பெருக்கலை மீண்டும் பகா எண்களாகப் பிரிக்க மிக நீண்ட நேரம் ஆகும்.",
  "q1":"பலகையில்: {n} பகா எண்ணா? உங்கள் சோதனையைக் காட்டுக.",
  "s1a":"√{n} ≈ {s}: பகா எண்கள் {l} முயலவும்","s1p":"இவற்றில் எதுவும் {n}-ஐ வகுக்காது","s1c":"{p} ஆல் {n} வகுபடும்: {n} = {f}",
  "a1p":"{n} பகா எண்","a1c":"{n} பகு எண்",
  "q2":"{n}-இன் எல்லாக் காரணிகளையும் எழுதுக. இது பகா எண்ணா, பகு எண்ணா?","s2b":"{k} காரணிகள்",
  "q3":"{n} என்பது 3 ஆல் வகுபடுமா? 9 ஆல்? இலக்கங்களின் கூடுதலைப் பயன்படுத்துக.",
  "q4":"பள்ளித் தாழ்வாரத்தில் {N} மூடிய லாக்கர்கள் உள்ளன. மாணவர் 1 எல்லாவற்றையும் திறக்கிறார், மாணவர் 2 ஒவ்வொரு 2வதையும் மாற்றுகிறார், மாணவர் 3 ஒவ்வொரு 3வதையும் … மாணவர் {N} வரை. இறுதியில் எத்தனை லாக்கர்கள் திறந்திருக்கும்?",
  "s4a":"லாக்கர் k அதன் ஒவ்வொரு காரணிக்கும் ஒருமுறை மாறும்.","s4b":"முழு வர்க்கங்களுக்கு மட்டுமே ஒற்றை எண்ணிக்கையில் காரணிகள்: 1, 4, 9 … {qq} ({q}² ≤ {N})","a4":"{o} லாக்கர்கள்",
  "c.prime":"பகா எண்","c.comp":"பகு எண்","c.mult":"{p}-இன் மடங்குகள் அடிக்கப்படுகின்றன","c.left":"{N} வரை {pi} பகா எண்கள் மீதம்","c.fac":"{k} காரணிகள்",
  "c.open":"{o} திறந்தவை ({N} வரை முழு வர்க்கங்கள்)","c.ways":"{g} வழிகள்","c.nosplit":"{n} பகா எண்: பிரியாது","c.easy":"பெருக்கல்: எளிது · பிரித்தல்: கடினம்",
  "ex.cartons":"📦 அட்டைப்பெட்டி அடுக்குதல் (வகுபடுந்தன்மைச் சோதனைகள்)",
  "t2.dv":"சோதனைகள்: 2, 5, 10 க்குக் கடைசி இலக்கம்; 4 க்குக் கடைசி இரு இலக்கங்கள் ({l2}); 8 க்குக் கடைசி மூன்று ({l3}); 3, 9 க்கு இலக்கக் கூடுதல்; 11 க்கு மாற்றுக் கூடுதல் {alt}.",
  "t3.dv":"கேளுங்கள்: 4-இன் சோதனை ஏன் கடைசி இரு இலக்கங்களை மட்டும் பார்க்கிறது? (100, 4-இன் மடங்கு; எனவே நூறுகள் பாதிக்காது.)",
  "t4.cartons":"தொழிற்சாலை அடுக்கல்: எண்ணிக்கை 8-இன் சோதனையில் தேறினால் பெட்டிகள் 8 வீதம் மீதமின்றி நிரம்பும்.",
  "t5":"எண்கணித அடிப்படைத் தேற்றம்: 1-ஐவிடப் பெரிய ஒவ்வொரு முழு எண்ணும், வரிசை தவிர, ஒரே வழியில் பகா எண்களின் பெருக்கற்பலன்: {n} = {f}.",
  "t6":"{n}, {n1} சார்பகா எண்கள்: அவற்றின் மீ.பெ.கா. 1, ஏனெனில் அடுத்தடுத்த இரு எண்களுக்கு 1-ஐவிடப் பெரிய பொதுக் காரணி இல்லை.",
  "q5":"{a}, {b} சார்பகா எண்களா?",
  "s5b":"அவற்றின் மீ.பெ.கா. {h}",
  "a5y":"ஆம்: மீ.பெ.கா. = 1",
  "a5n":"இல்லை: மீ.பெ.கா. = {h}",
  "q6.8":"{n}, 8-ஆல் வகுபடுமா?",
  "s6.8":"கடைசி மூன்று இலக்கங்களைப் பாருங்கள்: {l}",
  "q6.11":"{n}, 11-ஆல் வகுபடுமா?",
  "s6.11":"வலமிருந்து இலக்கங்களின் மாற்றுக் கூடுதல்",
  "a6y":"ஆம்: {n}, {d}-ஆல் வகுபடும்"
 },
 kn:{
  "sw.lockers":"ಮುಚ್ಚಿದ ಲಾಕರ್‌ಗಳು: {N}. ವಿದ್ಯಾರ್ಥಿ 1 ಪ್ರತಿ ಲಾಕರನ್ನು ಬದಲಿಸುತ್ತಾನೆ, ವಿದ್ಯಾರ್ಥಿ 2 ಪ್ರತಿ 2ನೆಯದನ್ನು, ವಿದ್ಯಾರ್ಥಿ 3 ಪ್ರತಿ 3ನೆಯದನ್ನು… ಕೊನೆಯ ವಿದ್ಯಾರ್ಥಿಯ ಸಂಖ್ಯೆ {N}. ಯಾವುವು ತೆರೆದಿರುತ್ತವೆ? ಲಾಕರ್ ಸಂಖ್ಯೆ {n} ನೋಡಿ.","sw.grouping":"ಒಬ್ಬ ಶಿಕ್ಷಕಿ {n} ವಿದ್ಯಾರ್ಥಿಗಳನ್ನು ಸಮ ಸಾಲುಗಳಲ್ಲಿ ನಿಲ್ಲಿಸಲು ಬಯಸುತ್ತಾರೆ. ಎಷ್ಟು ರೀತಿಗಳಲ್ಲಿ ಮಾಡಬಹುದು?","sw.sieve":"{N} ವರೆಗಿನ ಎಲ್ಲಾ ಅವಿಭಾಜ್ಯಗಳು ಬೇಕು, ಮತ್ತು {n} ಅವಿಭಾಜ್ಯವೇ ಎಂದು ಪರೀಕ್ಷಿಸಬೇಕು.","sw.codes":"ಇಂಟರ್ನೆಟ್‌ನ ರಹಸ್ಯ ಕೋಡ್‌ಗಳು ಎರಡು ದೊಡ್ಡ ಅವಿಭಾಜ್ಯಗಳನ್ನು ಗುಣಿಸುತ್ತವೆ. ಇಲ್ಲಿ ಕೋಡ್ ಸಂಖ್ಯೆ {n}: ಅದನ್ನು ಮತ್ತೆ ಬಿಡಿಸಬಹುದೇ?","sw.cartons":"ಒಂದು ಕಾರ್ಖಾನೆಯಲ್ಲಿ ಪ್ಯಾಕ್ ಮಾಡಬೇಕಾದ ವಸ್ತುಗಳು: {n}. ಯಾವ ಗಾತ್ರದ ಪೆಟ್ಟಿಗೆಗಳು ಒಂದೂ ಉಳಿಯದಂತೆ ಸರಿಯಾಗಿ ಹೊಂದುತ್ತವೆ?","sw.idea":"<b>ಅವಿಭಾಜ್ಯ</b> ಸಂಖ್ಯೆ ಎಂದರೆ ಸರಿಯಾಗಿ <b>ಎರಡು ಅಪವರ್ತನಗಳು</b> (ಅದನ್ನು ಶೇಷವಿಲ್ಲದೆ ಭಾಗಿಸುವ ಸಂಖ್ಯೆಗಳು) ಇರುವ ಪೂರ್ಣ ಸಂಖ್ಯೆ: 1 ಮತ್ತು ಅದೇ ಸಂಖ್ಯೆ; ಉದಾಹರಣೆಗೆ 2, 3, 5, 7. ಉಳಿದವು <b>ಸಂಯುಕ್ತ</b> ಸಂಖ್ಯೆಗಳು.","sw.has1":"{n} ಎಂಬ ಸಂಖ್ಯೆಯ ಅಪವರ್ತನಗಳು {k}: {ds}.","sw.hasK":"{n} ಎಂಬ ಸಂಖ್ಯೆಯ ಅಪವರ್ತನಗಳು {k}: {ds}.","sw.prime":"1 ಮತ್ತು {n} ಮಾತ್ರ, ಆದ್ದರಿಂದ ಇದು <b>ಅವಿಭಾಜ್ಯ</b>. ಸುಮಾರು {sq} ವರೆಗೆ ಮಾತ್ರ ಭಾಗಿಸಿ ನೋಡಬೇಕಾಯಿತು (ತನ್ನಿಂದ ತಾನೇ ಗುಣಿಸಿದರೆ {n} ಆಗುವ ಸಂಖ್ಯೆ ಅದು).","sw.comp":"ಆದ್ದರಿಂದ ಇದು <b>ಸಂಯುಕ್ತ</b> ಸಂಖ್ಯೆ: ಅವಿಭಾಜ್ಯಗಳಲ್ಲಿ {n} = {pw}.","sw.raised":"(ಮೇಲೆ ಚಿಕ್ಕದಾಗಿ ಬರೆದ ಸಂಖ್ಯೆ ಎಂದರೆ ತನ್ನಿಂದ ತಾನೇ ಗುಣಿಸುವುದು: 2³ = 2 × 2 × 2.)","sw.lockOpen":"ಲಾಕರ್ ಸಂಖ್ಯೆ {n} ಪ್ರತಿ ಅಪವರ್ತನಕ್ಕೆ ಒಮ್ಮೆ ಬದಲಾಗುತ್ತದೆ: ಒಟ್ಟು {k} ಬಾರಿ, ಆದ್ದರಿಂದ ಕೊನೆಗೆ <b>ತೆರೆದಿರುತ್ತದೆ</b> (ಬೆಸ ಎಣಿಕೆ). ಪೂರ್ಣ ವರ್ಗಗಳಿಗೆ (1, 4, 9 ಹಾಗೆ) ಮಾತ್ರ ಬೆಸ ಎಣಿಕೆ, ಆದ್ದರಿಂದ ತೆರೆದಿರುವ ಲಾಕರ್‌ಗಳು: <b>{open}</b>.","sw.lockClosed":"ಲಾಕರ್ ಸಂಖ್ಯೆ {n} ಪ್ರತಿ ಅಪವರ್ತನಕ್ಕೆ ಒಮ್ಮೆ ಬದಲಾಗುತ್ತದೆ: ಒಟ್ಟು {k} ಬಾರಿ, ಆದ್ದರಿಂದ ಕೊನೆಗೆ <b>ಮುಚ್ಚಿರುತ್ತದೆ</b> (ಸಮ ಎಣಿಕೆ). ಪೂರ್ಣ ವರ್ಗಗಳಿಗೆ (1, 4, 9 ಹಾಗೆ) ಮಾತ್ರ ಬೆಸ ಎಣಿಕೆ, ಆದ್ದರಿಂದ ತೆರೆದಿರುವ ಲಾಕರ್‌ಗಳು: <b>{open}</b>.","sw.gPrime":"ವಿದ್ಯಾರ್ಥಿಗಳ ಸಂಖ್ಯೆ ಅವಿಭಾಜ್ಯವಾದರೆ <b>ಒಂದೇ ಉದ್ದನೆಯ ಸಾಲು</b> ಮಾತ್ರ ಸಾಧ್ಯ (1 × {n}).","sw.gWay1":"ಪ್ರತಿ ಅಪವರ್ತನ ಜೋಡಿ ಒಂದು ಆಯತ: {pairs}. ಅಂದರೆ <b>{g} ರೀತಿ</b>.","sw.gWays":"ಪ್ರತಿ ಅಪವರ್ತನ ಜೋಡಿ ಒಂದು ಆಯತ: {pairs}. ಅಂದರೆ <b>{g} ರೀತಿಗಳು</b>.","sw.sieveStep":"<b>ಜರಡಿ</b>: 2 ರ ಪ್ರತಿ ಅಪವರ್ತ್ಯವನ್ನು ಹೊಡೆದುಹಾಕಿ, ನಂತರ 3, 5, 7… ರವು. ಎಂದಿಗೂ ಹೊಡೆಯಲ್ಪಡದ್ದು ಅವಿಭಾಜ್ಯ. {N} ವರೆಗಿನ ಅವಿಭಾಜ್ಯಗಳು: <b>{pi}</b>.","sw.code2":"ಎರಡು ಅವಿಭಾಜ್ಯಗಳನ್ನು ಗುಣಿಸುವುದು ಬೇಗ; ಉತ್ತರದಿಂದ ಅವುಗಳನ್ನು ಮತ್ತೆ ಕಂಡುಹಿಡಿಯುವುದು ನಿಧಾನ, ತುಂಬಾ ದೊಡ್ಡ ಅವಿಭಾಜ್ಯಗಳಾದರೆ ಕಂಪ್ಯೂಟರ್‌ಗಳಿಗೆ ವರ್ಷಗಳೇ ಬೇಕು.","sw.codeWeak":"ನಿಜವಾದ ಕೋಡ್‌ಗೆ ಆ ಸಂಖ್ಯೆ ಎರಡು ಅವಿಭಾಜ್ಯಗಳ ಗುಣಲಬ್ಧವಾಗಿರಬೇಕು. {n} ಹಾಗಿಲ್ಲ, ಆದ್ದರಿಂದ ಅದು ದುರ್ಬಲ ಕೋಡ್ ಆಗುತ್ತದೆ.","sw.tests":"ತ್ವರಿತ ಪರೀಕ್ಷೆಗಳು: 2, 5 ಕ್ಕೆ ಕೊನೆಯ ಅಂಕಿ; 3, 9 ಕ್ಕೆ ಅಂಕಿಗಳ ಮೊತ್ತ {dsum}; 4 ಕ್ಕೆ ಕೊನೆಯ ಎರಡು ಅಂಕಿಗಳು; 8 ಕ್ಕೆ ಕೊನೆಯ ಮೂರು. ಇಲ್ಲಿ ಸರಿಯಾಗಿ ಹೊಂದುವ ಪೆಟ್ಟಿಗೆ ಗಾತ್ರಗಳು: <b>{t}</b>.","sw.testsNone":"ತ್ವರಿತ ಪರೀಕ್ಷೆಗಳು: 2, 5 ಕ್ಕೆ ಕೊನೆಯ ಅಂಕಿ; 3, 9 ಕ್ಕೆ ಅಂಕಿಗಳ ಮೊತ್ತ {dsum}; 4 ಕ್ಕೆ ಕೊನೆಯ ಎರಡು ಅಂಕಿಗಳು; 8 ಕ್ಕೆ ಕೊನೆಯ ಮೂರು. ಇಲ್ಲಿ 2, 3, 4, 5, 8, 9 ರಲ್ಲಿ <b>ಯಾವ ಪೆಟ್ಟಿಗೆಯೂ</b> ಸರಿಯಾಗಿ ಹೊಂದುವುದಿಲ್ಲ.","sw.trySieve":"ಪ್ರಯತ್ನಿಸಿ: \"ಜರಡಿ N ವರೆಗೆ\" ಅನ್ನು ಹೆಚ್ಚಿಸಿ. ಇನ್ನಷ್ಟು ಸಂಖ್ಯೆಗಳು ಹೊಡೆದುಹಾಕಲ್ಪಡುತ್ತವೆ, ಹೊಸ ಅವಿಭಾಜ್ಯಗಳು ಇನ್ನೂ ದೂರ ದೂರ ಕಾಣುತ್ತವೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: n ಅನ್ನು 97 ರಂತಹ ಅವಿಭಾಜ್ಯಕ್ಕೆ, ನಂತರ 96 ಕ್ಕೆ ಬದಲಿಸಿ. ಎಷ್ಟು ಅಪವರ್ತನಗಳು ಬರುತ್ತವೆ ಎಂದು ನೋಡಿ.",
  "name":"ಅವಿಭಾಜ್ಯ ಸಂಖ್ಯೆಗಳು ಮತ್ತು ಭಾಜ್ಯತೆ",
  "fsub":"ಅವಿಭಾಜ್ಯ ಸಂಖ್ಯೆಗೆ ನಿಖರವಾಗಿ ಎರಡು ಅಪವರ್ತನಗಳು, 1 ಮತ್ತು ಅದೇ ಸಂಖ್ಯೆ; n ಪರೀಕ್ಷಿಸಲು √n ವರೆಗಿನ ಅವಿಭಾಜ್ಯಗಳಿಂದ ಮಾತ್ರ ಭಾಗಿಸಿ",
  "idea":"1 ಕ್ಕಿಂತ ದೊಡ್ಡ ಪ್ರತಿ ಪೂರ್ಣ ಸಂಖ್ಯೆ ಅವಿಭಾಜ್ಯ ಅಥವಾ ಅವಿಭಾಜ್ಯಗಳ ಗುಣಲಬ್ಧ. ಎರಟೋಸ್ತನೀಸ್ ಜರಡಿ 2, 3, 5, 7 … ರ ಅಪವರ್ತ್ಯಗಳನ್ನು ಹೊಡೆದುಹಾಕುತ್ತದೆ; ಎಂದಿಗೂ ಹೊಡೆಯಲ್ಪಡದ್ದು ಅವಿಭಾಜ್ಯ.",
  "p.n":"ಸಂಖ್ಯೆ n","p.N":"ಜರಡಿ N ವರೆಗೆ",
  "ex.lockers":"🚪 ಲಾಕರ್ ಒಗಟು","ex.grouping":"👥 ವಿದ್ಯಾರ್ಥಿಗಳ ಗುಂಪುಗಳು","ex.sieve":"🧮 ಎರಟೋಸ್ತನೀಸ್ ಜರಡಿ","ex.codes":"🔐 ಕೋಡ್‌ಗಳು ಮತ್ತು ಗೂಢಲಿಪಿ",
  "v.n":"n","v.f":"ಅವಿಭಾಜ್ಯ ಅಪವರ್ತನಗಳು","v.k":"ಅಪವರ್ತನಗಳ ಸಂಖ್ಯೆ","v.d":"ಅಪವರ್ತನಗಳು","v.pi":"{N} ವರೆಗಿನ ಅವಿಭಾಜ್ಯಗಳು","v.open":"ತೆರೆದ ಲಾಕರ್‌ಗಳು (ಪೂರ್ಣ ವರ್ಗಗಳು)",
  "t1":"{n} ಗೆ {k} ಅಪವರ್ತನಗಳು: {d}.",
  "t2.p":"1 ಮತ್ತು {n} ಮಾತ್ರ ಇದನ್ನು ಭಾಗಿಸುತ್ತವೆ, ಆದ್ದರಿಂದ {n} ಅವಿಭಾಜ್ಯ. √{n} ≈ {s} ವರೆಗಿನ ಅವಿಭಾಜ್ಯಗಳನ್ನು ಮಾತ್ರ ಪರೀಕ್ಷಿಸಿದೆವು.",
  "t2.c":"{n} = {f}, ಆದ್ದರಿಂದ ಇದು ಸಂಯುಕ್ತ ಸಂಖ್ಯೆ. ಪ್ರತಿ ಅಪವರ್ತನ ಜೋಡಿಯಲ್ಲಿ ಒಂದು ಸಂಖ್ಯೆ ಗರಿಷ್ಠ √{n} ≈ {s}.",
  "t3":"{N} ವರೆಗೆ {pi} ಅವಿಭಾಜ್ಯಗಳಿವೆ. ಕೇಳಿ: 2 ಮಾತ್ರ ಏಕೈಕ ಸಮ ಅವಿಭಾಜ್ಯ ಏಕೆ, 1 ಅವಿಭಾಜ್ಯ ಏಕಲ್ಲ?",
  "t4.lockers":"{N} ಲಾಕರ್‌ಗಳು, {N} ವಿದ್ಯಾರ್ಥಿಗಳು: ಲಾಕರ್ k ತನ್ನ ಪ್ರತಿ ಅಪವರ್ತನಕ್ಕೆ ಒಮ್ಮೆ ಬದಲಾಗುತ್ತದೆ. ಪೂರ್ಣ ವರ್ಗಗಳಿಗೆ ಮಾತ್ರ ಬೆಸ ಸಂಖ್ಯೆಯ ಅಪವರ್ತನಗಳು, ಆದ್ದರಿಂದ {o} ಲಾಕರ್‌ಗಳು ತೆರೆದಿರುತ್ತವೆ.",
  "t4.grouping":"{n} ವಿದ್ಯಾರ್ಥಿಗಳು {g} ಬೇರೆ ಆಯತಗಳಾಗಿ (ಅಪವರ್ತನ ಜೋಡಿಗಳು) ನಿಲ್ಲಬಹುದು. ಅವಿಭಾಜ್ಯ ಸಂಖ್ಯೆಯ ವಿದ್ಯಾರ್ಥಿಗಳು ಒಂದೇ ಉದ್ದದ ಸಾಲಾಗಿ ಮಾತ್ರ ನಿಲ್ಲಬಹುದು.",
  "t4.sieve":"ಗ್ರೀಕ್ ವಿದ್ವಾಂಸ ಎರಟೋಸ್ತನೀಸ್ 2000 ವರ್ಷಗಳ ಹಿಂದೆಯೇ ಈ ಜರಡಿ ಬಳಸಿದ; ಕಂಪ್ಯೂಟರ್‌ಗಳು ಇಂದಿಗೂ ಇದೇ ಉಪಾಯದಿಂದ ಅವಿಭಾಜ್ಯಗಳನ್ನು ಬೇಗ ಪಟ್ಟಿ ಮಾಡುತ್ತವೆ.",
  "t4.codes":"ಅಂತರ್ಜಾಲ ಭದ್ರತೆ ಎರಡು ಬಹಳ ದೊಡ್ಡ ಅವಿಭಾಜ್ಯಗಳನ್ನು ಗುಣಿಸುತ್ತದೆ: ಗುಣಿಸುವುದು ಸುಲಭ, ಆದರೆ ಗುಣಲಬ್ಧವನ್ನು ಮತ್ತೆ ಅವಿಭಾಜ್ಯಗಳಾಗಿ ಒಡೆಯಲು ಬಹಳ ದೀರ್ಘ ಸಮಯ ಬೇಕು.",
  "q1":"ಫಲಕದಲ್ಲಿ: {n} ಅವಿಭಾಜ್ಯವೇ? ನಿಮ್ಮ ಪರೀಕ್ಷೆ ತೋರಿಸಿ.",
  "s1a":"√{n} ≈ {s}: ಅವಿಭಾಜ್ಯಗಳು {l} ಪ್ರಯತ್ನಿಸಿ","s1p":"ಇವುಗಳಲ್ಲಿ ಯಾವುದೂ {n} ಅನ್ನು ಭಾಗಿಸುವುದಿಲ್ಲ","s1c":"{p} ಇಂದ {n} ಭಾಗವಾಗುತ್ತದೆ: {n} = {f}",
  "a1p":"{n} ಅವಿಭಾಜ್ಯ","a1c":"{n} ಸಂಯುಕ್ತ ಸಂಖ್ಯೆ",
  "q2":"{n} ರ ಎಲ್ಲಾ ಅಪವರ್ತನಗಳನ್ನು ಬರೆಯಿರಿ. ಇದು ಅವಿಭಾಜ್ಯವೇ ಅಥವಾ ಸಂಯುಕ್ತವೇ?","s2b":"{k} ಅಪವರ್ತನಗಳು",
  "q3":"{n} ಅನ್ನು 3 ಭಾಗಿಸುತ್ತದೆಯೇ? 9? ಅಂಕಿಗಳ ಮೊತ್ತ ಬಳಸಿ.",
  "q4":"ಶಾಲೆಯ ಕಾರಿಡಾರ್‌ನಲ್ಲಿ {N} ಮುಚ್ಚಿದ ಲಾಕರ್‌ಗಳಿವೆ. ವಿದ್ಯಾರ್ಥಿ 1 ಎಲ್ಲವನ್ನೂ ತೆರೆಯುತ್ತಾನೆ, ವಿದ್ಯಾರ್ಥಿ 2 ಪ್ರತಿ 2ನೆಯದನ್ನು ಬದಲಿಸುತ್ತಾನೆ, ವಿದ್ಯಾರ್ಥಿ 3 ಪ್ರತಿ 3ನೆಯದನ್ನು … ವಿದ್ಯಾರ್ಥಿ {N} ವರೆಗೆ. ಕೊನೆಗೆ ಎಷ್ಟು ಲಾಕರ್‌ಗಳು ತೆರೆದಿರುತ್ತವೆ?",
  "s4a":"ಲಾಕರ್ k ತನ್ನ ಪ್ರತಿ ಅಪವರ್ತನಕ್ಕೆ ಒಮ್ಮೆ ಬದಲಾಗುತ್ತದೆ.","s4b":"ಪೂರ್ಣ ವರ್ಗಗಳಿಗೆ ಮಾತ್ರ ಬೆಸ ಸಂಖ್ಯೆಯ ಅಪವರ್ತನಗಳು: 1, 4, 9 … {qq} ({q}² ≤ {N})","a4":"{o} ಲಾಕರ್‌ಗಳು",
  "c.prime":"ಅವಿಭಾಜ್ಯ","c.comp":"ಸಂಯುಕ್ತ","c.mult":"{p} ರ ಅಪವರ್ತ್ಯಗಳನ್ನು ಹೊಡೆಯುತ್ತಿದೆ","c.left":"{N} ವರೆಗೆ {pi} ಅವಿಭಾಜ್ಯಗಳು ಉಳಿದವು","c.fac":"{k} ಅಪವರ್ತನಗಳು",
  "c.open":"{o} ತೆರೆದಿವೆ ({N} ವರೆಗಿನ ಪೂರ್ಣ ವರ್ಗಗಳು)","c.ways":"{g} ರೀತಿಗಳು","c.nosplit":"{n} ಅವಿಭಾಜ್ಯ: ಒಡೆಯದು","c.easy":"ಗುಣಿಸುವುದು: ಸುಲಭ · ಒಡೆಯುವುದು: ಕಷ್ಟ",
  "ex.cartons":"📦 ರಟ್ಟಿನ ಪೆಟ್ಟಿಗೆ ಪ್ಯಾಕಿಂಗ್ (ಭಾಜ್ಯತೆಯ ಪರೀಕ್ಷೆಗಳು)",
  "t2.dv":"ಪರೀಕ್ಷೆಗಳು: 2, 5, 10 ಕ್ಕೆ ಕೊನೆಯ ಅಂಕಿ; 4 ಕ್ಕೆ ಕೊನೆಯ ಎರಡು ಅಂಕಿಗಳು ({l2}); 8 ಕ್ಕೆ ಕೊನೆಯ ಮೂರು ({l3}); 3, 9 ಕ್ಕೆ ಅಂಕಿಗಳ ಮೊತ್ತ; 11 ಕ್ಕೆ ಪರ್ಯಾಯ ಮೊತ್ತ {alt}.",
  "t3.dv":"ಕೇಳಿ: 4 ರ ಪರೀಕ್ಷೆ ಕೊನೆಯ ಎರಡು ಅಂಕಿಗಳನ್ನೇ ಏಕೆ ನೋಡುತ್ತದೆ? (100, 4 ರ ಅಪವರ್ತ್ಯ, ಆದ್ದರಿಂದ ನೂರುಗಳು ಪ್ರಭಾವ ಬೀರುವುದಿಲ್ಲ.)",
  "t4.cartons":"ಕಾರ್ಖಾನೆಯ ಪ್ಯಾಕಿಂಗ್: ಎಣಿಕೆ 8 ರ ಪರೀಕ್ಷೆಯಲ್ಲಿ ತೇರ್ಗಡೆಯಾದರೆ ಪೆಟ್ಟಿಗೆಗಳು 8 ರಂತೆ ಉಳಿಯದೆ ತುಂಬುತ್ತವೆ.",
  "t5":"ಅಂಕಗಣಿತದ ಮೂಲಭೂತ ಪ್ರಮೇಯ: 1 ಕ್ಕಿಂತ ದೊಡ್ಡ ಪ್ರತಿ ಪೂರ್ಣ ಸಂಖ್ಯೆ, ಕ್ರಮ ಬಿಟ್ಟು, ಒಂದೇ ರೀತಿಯಲ್ಲಿ ಅವಿಭಾಜ್ಯಗಳ ಗುಣಲಬ್ಧ: {n} = {f}.",
  "t6":"{n} ಮತ್ತು {n1} ಸಾಪೇಕ್ಷ ಅವಿಭಾಜ್ಯಗಳು: ಅವುಗಳ ಮ.ಸಾ.ಅ. 1, ಏಕೆಂದರೆ ಎರಡು ಕ್ರಮಾಗತ ಸಂಖ್ಯೆಗಳಿಗೆ 1 ಕ್ಕಿಂತ ದೊಡ್ಡ ಸಾಮಾನ್ಯ ಅಪವರ್ತನವಿಲ್ಲ.",
  "q5":"{a} ಮತ್ತು {b} ಸಾಪೇಕ್ಷ ಅವಿಭಾಜ್ಯಗಳೇ?",
  "s5b":"ಅವುಗಳ ಮ.ಸಾ.ಅ. {h}",
  "a5y":"ಹೌದು: ಮ.ಸಾ.ಅ. = 1",
  "a5n":"ಇಲ್ಲ: ಮ.ಸಾ.ಅ. = {h}",
  "q6.8":"{n} ಅನ್ನು 8 ಭಾಗಿಸುತ್ತದೆಯೇ?",
  "s6.8":"ಕೊನೆಯ ಮೂರು ಅಂಕಿಗಳನ್ನು ನೋಡಿ: {l}",
  "q6.11":"{n} ಅನ್ನು 11 ಭಾಗಿಸುತ್ತದೆಯೇ?",
  "s6.11":"ಬಲದಿಂದ ಅಂಕಿಗಳ ಪರ್ಯಾಯ ಮೊತ್ತ",
  "a6y":"ಹೌದು: {n} ಅನ್ನು {d} ಭಾಗಿಸುತ್ತದೆ"
 }
},
// words a teacher may type: law = the topic, ex.<id> = each example; pw = route boost; upto = "sieve up to N"
kw:{
  en:{law:["prime number","prime numbers","primes","composite","divisible","divisibility","sieve","eratosthenes"],
    ex:{lockers:["locker","lockers"],grouping:["equal groups","grouping","groups of","rows of"],sieve:["sieve","eratosthenes","hundred square"],codes:["code","codes","encryption","password","cipher"],cartons:["divisibility test", "divisibility rule", "divisible by 8", "divisible by 11", "cartons"]},
    param:{n:["number"]},
    pw:["prime number","primes","is prime","composite number","divisible by","divisibility","sieve","eratosthenes","locker","co-prime","coprime","divisibility test","divisible by 11","fundamental theorem of arithmetic"],upto:["up to","upto","below","under "]},
  es:{law:["número primo","números primos","primos","compuesto","divisible","divisibilidad","criba","eratóstenes"],
    ex:{lockers:["casillero","taquilla"],grouping:["grupos iguales","agrupar","filas de"],sieve:["criba","eratóstenes"],codes:["código","cifrado","contraseña"],cartons:["criterios de divisibilidad", "divisible entre 8", "divisible entre 11", "cajas"]},
    param:{n:["número"]},
    pw:["número primo","números primos","es primo","divisibilidad","divisible entre","criba","eratóstenes","casillero","coprimos","primos entre sí","criterios de divisibilidad"],upto:["hasta","menores que"]},
  hi:{law:["अभाज्य संख्या","भाज्य संख्या","विभाज्यता","विभाज्य","इरैटोस्थनीज़","छलनी"],
    ex:{lockers:["लॉकर"],grouping:["बराबर समूह","समूहों","टोलियों"],sieve:["छलनी","इरैटोस्थनीज़","इरैटोस्थनीज"],codes:["कोड","गुप्त","पासवर्ड","कूटलेखन"],cartons:["विभाज्यता की जाँच", "विभाज्यता के नियम", "डिब्बे"]},
    param:{n:["संख्या"]},
    pw:["अभाज्य संख्या","विभाज्यता","से विभाज्य","छलनी","लॉकर","सह-अभाज्य","विभाज्यता की जाँच","अंकगणित की आधारभूत प्रमेय"],upto:["तक"]},
  te:{law:["ప్రధాన సంఖ్య","సంయుక్త సంఖ్య","భాజనీయత","నిశ్శేషంగా భాగ","ఎరటోస్తనీస్","జల్లెడ"],
    ex:{lockers:["లాకర్"],grouping:["సమాన గుంపు","గుంపులు","జట్లు"],sieve:["జల్లెడ","ఎరటోస్తనీస్"],codes:["కోడ్","రహస్య","పాస్‌వర్డ్","గూఢలిపి"],cartons:["భాజనీయత పరీక్ష", "భాజనీయత నియమ", "అట్టపెట్టె"]},
    param:{n:["సంఖ్య"]},
    pw:["ప్రధాన సంఖ్య","సంయుక్త సంఖ్య","భాజనీయత","జల్లెడ","లాకర్","పరస్పర ప్రధాన","భాజనీయత పరీక్ష","అంకగణిత ప్రాథమిక సిద్ధాంత"],upto:["వరకు"]},
  ta:{law:["பகா எண்","பகு எண்","வகுபடும் தன்மை","வகுபடுமா","எரட்டோஸ்தனிஸ்","சல்லடை"],
    ex:{lockers:["லாக்கர்"],grouping:["சம குழு","குழுக்கள்","அணிகள்"],sieve:["சல்லடை","எரட்டோஸ்தனிஸ்"],codes:["குறியீடு","ரகசிய","கடவுச்சொல்","மறையாக்க"],cartons:["வகுபடுந்தன்மை சோதனை", "வகுபடுந்தன்மை விதி", "அட்டைப்பெட்டி"]},
    param:{n:["எண்"]},
    pw:["பகா எண்","பகு எண்","வகுபடும்","சல்லடை","லாக்கர்","சார்பகா எண்","வகுபடுந்தன்மை சோதனை","எண்கணித அடிப்படைத் தேற்ற"],upto:["வரை"]},
  kn:{law:["ಅವಿಭಾಜ್ಯ ಸಂಖ್ಯೆ","ಸಂಯುಕ್ತ ಸಂಖ್ಯೆ","ಭಾಜ್ಯತೆ","ಭಾಗವಾಗುತ್ತದೆಯೇ","ಎರಟೋಸ್ತನೀಸ್","ಜರಡಿ"],
    ex:{lockers:["ಲಾಕರ್"],grouping:["ಸಮ ಗುಂಪು","ಗುಂಪುಗಳು","ತಂಡಗಳು"],sieve:["ಜರಡಿ","ಎರಟೋಸ್ತನೀಸ್"],codes:["ಕೋಡ್","ರಹಸ್ಯ","ಪಾಸ್‌ವರ್ಡ್","ಗೂಢಲಿಪಿ"],cartons:["ಭಾಜ್ಯತೆಯ ಪರೀಕ್ಷೆ", "ಭಾಜ್ಯತೆಯ ನಿಯಮ", "ರಟ್ಟಿನ ಪೆಟ್ಟಿಗೆ"]},
    param:{n:["ಸಂಖ್ಯೆ"]},
    pw:["ಅವಿಭಾಜ್ಯ ಸಂಖ್ಯೆ","ಸಂಯುಕ್ತ ಸಂಖ್ಯೆ","ಭಾಜ್ಯತೆ","ಜರಡಿ","ಲಾಕರ್","ಸಾಪೇಕ್ಷ ಅವಿಭಾಜ್ಯ","ಭಾಜ್ಯತೆಯ ಪರೀಕ್ಷೆ","ಅಂಕಗಣಿತದ ಮೂಲಭೂತ ಪ್ರಮೇಯ"],upto:["ವರೆಗೆ"]}
}
});
})(window.TB);
