// LCM & HCF — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='lcmhcf', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const CA='#42a5f5', CB='#ef5350';
const primes=n=>{ const f=[]; for(let p=2;p*p<=n;p++) while(n%p===0){ f.push(p); n/=p; } if(n>1) f.push(n); return f; };
const SUP='⁰¹²³⁴⁵⁶⁷⁸⁹', sup=k=>String(k).split('').map(d=>SUP[d]).join('');
const pw=f=>{ if(!f.length) return '1'; const m=new Map(); f.forEach(p=>m.set(p,(m.get(p)||0)+1)); return [...m].map(([p,k])=>k>1?p+sup(k):String(p)).join(' × '); };
const gcd=(a,b)=>{ while(b){ const t=a%b; a=b; b=t; } return a; };
TB.topic({
id:ID, subj:'math', ord:43, short:"HCF × LCM = a × b",
hint:[],
// lcm / hcf / gcd / "together again" / "largest square tile": this topic (bells, tiles, boxes alone belong to others)
route:[{kw:'lhw',s:10}],
formula:'HCF × LCM = a × b',
params:{ a:{l:'p.a',u:'',min:2,max:500,step:1}, b:{l:'p.b',u:'',min:2,max:500,step:1} },
examples:[
  {id:'bells',set:{a:6,b:8},f:'L',ic:'🔔'},
  {id:'sweets',set:{a:36,b:48},f:'H',ic:'🍬'},
  {id:'lights',set:{a:40,b:60},f:'L',ic:'🚦'},
  {id:'tiles',set:{a:240,b:180},f:'H',ic:'🟫'}
],
calc(p){ const a=Math.round(p.a), b=Math.round(p.b), fa=primes(a), fb=primes(b), com=[], ob=fb.slice(), oa=[];
  fa.forEach(x=>{ const i=ob.indexOf(x); if(i>=0){ com.push(x); ob.splice(i,1); } else oa.push(x); });
  const H=gcd(a,b), L=a/H*b; return {a,b,fa,fb,com,oa,ob,H,L,all:[...com,...oa,...ob].sort((x,y)=>x-y),pa:a*b}; },
vals(p,r,ex){ const u=exT(this,ex,'u'); return [['a',fmt(r.a)+' '+u],['b',fmt(r.b)+' '+u],[tx('v.fa'),pw(r.fa)],[tx('v.fb'),pw(r.fb)],[tx('v.com'),pw(r.com)],[tx('v.H'),fmt(r.H)],[tx('v.L'),fmt(r.L)],[tx('v.chk'),fmt(r.H*r.L)+' = '+fmt(r.pa)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], f=fmt, a=r.a, b=r.b, H=r.H, L=r.L, id=ex.id, S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const ka=L/a, kb=L/b, na=a/H, nb=b/H, pl=(n,w)=>S(n===1?w+'1':w+'N',{n:f(n)}), hasP=/[²³⁴⁵⁶⁷⁸⁹]/.test(pw(r.fa)+pw(r.fb));
  out.push(S('ex.'+id,{a,b}));
  out.push(S(hasP?'primesP':'primes',{a,b,fa:pw(r.fa),fb:pw(r.fb)}));
  out.push(r.com.length?S(r.com.length>1?'hcfList':'hcf',{c:pw(r.com),H:f(H)}):S('hcf1'));
  out.push(S('lcm',{all:pw(r.all),L:f(L)}));
  out.push(id==='bells'?S('soBells',{L:f(L),ka:pl(ka,'time'),kb:pl(kb,'time')}):id==='lights'?S('soLights',{L:f(L)}):id==='sweets'?S('soSweets',{H:f(H),na:pl(na,'box'),nb:pl(nb,'box')}):S(H===1?'soTilesTiny':'soTiles',{H:f(H),na:pl(na,'tile'),nb:pl(nb,'tile')}));
  out.push(S(a===b?'tryEq':'try'));
  return out; },
talk(p,r,ex){ const u=exT(this,ex,'u'), o={a:r.a,b:r.b,fa:pw(r.fa),fb:pw(r.fb),c:pw(r.com),all:pw(r.all),H:r.H,L:r.L,u,na:r.a/r.H,nb:r.b/r.H,ka:r.L/r.a,kb:r.L/r.b};
  return [tx('t1',o),tx('t2',o),tx('t3',o),tx('t4.'+ex.id,o),tx('t5',{a:r.a,b:r.b,H:r.H,na:r.a/r.H,nb:r.b/r.H,s:r.a+r.b})]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H,THEME.sky,THEME.sky);
  const fin=t>=999, lv=Math.max(r.fa.length,r.fb.length), ph=fin?1:(t%9)/9, grow=fin?99:Math.floor(ph*(lv+3)), venn=fin?1:clamp((ph-0.55)/0.25,0,1);
  c.save();
  // factor trees (ladder style): root at the top, a prime peels off to the left at each level
  const h=Math.min(38,250/Math.max(lv,1)), tree=(n,f,x0,col)=>{ let x=x0, y=78, rest=n; c.font='800 17px '+CF; c.textAlign='center'; c.textBaseline='middle';
    label(c,String(n),x,y,col,19);
    f.forEach((pr,i)=>{ if(i>=grow||i>=f.length-1) return; const nx=x+20, ny=y+h; rest/=pr;
      c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(x,y+10); c.lineTo(x-28,ny-10); c.moveTo(x,y+10); c.lineTo(nx,ny-10); c.stroke();
      c.fillStyle=col; c.beginPath(); c.arc(x-28,ny,13,0,7); c.fill(); c.fillStyle='#fff'; c.fillText(String(pr),x-28,ny);
      if(i===f.length-2){ c.fillStyle=col; c.beginPath(); c.arc(nx,ny,13,0,7); c.fill(); c.fillStyle='#fff'; c.fillText(String(rest),nx,ny); }
      else { c.fillStyle=THEME.ink; c.fillText(String(rest),nx,ny); }
      x=nx; y=ny; }); };
  tree(r.a,r.fa,90,CA); tree(r.b,r.fb,300,CB);
  label(c,'a = '+pw(r.fa),40,350,CA,16,'left'); label(c,'b = '+pw(r.fb),260,350,CB,16,'left');
  // Venn of prime factors
  const A={x:645,y:300}, B={x:785,y:300}, R=110;
  c.globalAlpha=0.16; c.fillStyle=CA; c.beginPath(); c.arc(A.x,A.y,R,0,7); c.fill(); c.fillStyle=CB; c.beginPath(); c.arc(B.x,B.y,R,0,7); c.fill(); c.globalAlpha=1;
  c.lineWidth=3; c.strokeStyle=CA; c.beginPath(); c.arc(A.x,A.y,R,0,7); c.stroke(); c.strokeStyle=CB; c.beginPath(); c.arc(B.x,B.y,R,0,7); c.stroke();
  const put=(list,cx,col)=>{ const n=Math.round(list.length*venn), cols=n>5?2:1, rows=Math.ceil(n/cols); c.font='800 18px '+CF; c.fillStyle=col; c.textAlign='center'; c.textBaseline='middle';
    for(let i=0;i<n;i++){ const cl=i%cols, rw=Math.floor(i/cols); c.fillText(String(list[i]),cx+(cl-(cols-1)/2)*30,A.y+(rw-(rows-1)/2)*24); } };
  put(r.oa,A.x-55,CA); put(r.com,(A.x+B.x)/2,THEME.gold); put(r.ob,B.x+55,CB);
  label(c,'a',A.x-70,A.y-R-16,CA,16); label(c,'b',B.x+70,B.y-R-16,CB,16);
  const fH=ex.f==='H', glow=fin?1:0.6+0.4*Math.sin(t*4);
  readout(c,[tx('c.hcf',{f:pw(r.com),v:fmt(r.H)}),tx('c.lcm',{f:pw(r.all),v:fmt(r.L)}),`${fmt(r.H)} × ${fmt(r.L)} = ${fmt(r.a)} × ${fmt(r.b)} = ${fmt(r.pa)}`,`${fmt(r.a)} + ${fmt(r.b)} = ${fmt(r.H)} × (${fmt(r.a/r.H)} + ${fmt(r.b/r.H)})`],560,24);
  c.save(); c.globalAlpha=glow; label(c,ex.ic+' '+tx(fH?'c.ansH':'c.ansL',{v:fmt(fH?r.H:r.L),u:exT(this,ex,'u')}),715,450,THEME.gold,18); c.restore();
  // the example picture (bottom left)
  const X0=30, X1=470, y0=395;
  if(ex.id==='bells'||ex.id==='lights'){ const Lm=r.L, sx=(X1-X0)/Lm, tau=fin?Lm:(t%9)/9*Lm*1.1;
    c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(X0,y0+60); c.lineTo(X1,y0+60); c.stroke();
    [[r.a,CA,-1],[r.b,CB,1]].forEach(([s,col,sd])=>{ c.strokeStyle=col; c.lineWidth=2; c.beginPath(); for(let k=0,m=0;k<=Lm+1e-9&&m<200;k+=s,m++){ const x=X0+k*sx; c.moveTo(x,y0+60); c.lineTo(x,y0+60+sd*16); } c.stroke(); });
    c.fillStyle=THEME.gold; c.beginPath(); c.arc(X1,y0+60,8,0,7); c.fill();
    const x=X0+Math.min(tau,Lm)*sx; c.fillStyle=THEME.force; c.beginPath(); c.moveTo(x,y0+40); c.lineTo(x-7,y0+28); c.lineTo(x+7,y0+28); c.closePath(); c.fill();
    const ringA=Math.abs(tau%r.a)<r.a*0.12||tau>=Lm, ringB=Math.abs(tau%r.b)<r.b*0.12||tau>=Lm;
    label(c,ex.ic,X0+40,y0+8,ringA?CA:THEME.muted,ringA?26:20); label(c,ex.ic,X0+110,y0+8,ringB?CB:THEME.muted,ringB?26:20);
    c.fillStyle=THEME.muted; c.font='700 14px '+CF; c.textAlign='center'; c.textBaseline='top'; c.fillText('0',X0,y0+84); c.fillText(fmt(Lm)+' '+exT(this,ex,'u'),X1-30,y0+84); }
  else if(ex.id==='sweets'){ const na=r.a/r.H, nb=r.b/r.H, n=na+nb, show=Math.min(n,30), bw=Math.min(40,(X1-X0)/Math.min(show,15)-6);
    for(let i=0;i<show;i++){ const row=Math.floor(i/15), col=i%15, x=X0+col*(bw+6), y=y0+row*58, k=fin?1:clamp(ph*3-i/show,0,1);
      c.globalAlpha=0.35+0.65*k; c.fillStyle=i<na?CA:CB; rr(c,x,y,bw,44,6); c.fill(); c.globalAlpha=1; c.fillStyle='#fff'; c.font='800 13px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(r.H),x+bw/2,y+22); }
    if(n>30) label(c,'… '+fmt(n),X1-30,y0+120,THEME.ink,15); }
  else { const sc=Math.min((X1-X0)/r.a,100/r.b), w=r.a*sc, hh=r.b*sc, nx=r.a/r.H, ny=r.b/r.H;
    c.fillStyle='#bcaaa4'; c.fillRect(X0,y0,w,hh); const k=fin?1:clamp(ph*1.6,0,1);
    if(nx*ny<=400){ for(let i=0;i<nx;i++) for(let j=0;j<ny;j++){ if((i*ny+j)/(nx*ny)>k) continue; c.fillStyle=(i+j)%2?'#8d6e63':'#a1887f'; c.fillRect(X0+i*r.H*sc+1,y0+j*r.H*sc+1,r.H*sc-2,r.H*sc-2); } }
    c.strokeStyle=THEME.ink; c.lineWidth=2; c.strokeRect(X0,y0,w,hh);
    label(c,fmt(r.a)+' '+exT(this,ex,'u'),X0+w/2,y0+hh+15,CA,14); label(c,fmt(r.b)+' '+exT(this,ex,'u'),Math.min(X0+w+40,X1),y0+hh/2,CB,14); }
  c.restore();
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{a:r.a,b:r.b}),steps:[`${r.a} = ${pw(r.fa)},  ${r.b} = ${pw(r.fb)}`,tx('s1b',{f:pw(r.com),H:r.H}),tx('s1c',{f:pw(r.all),L:r.L})],ans:tx('a1',{H:r.H,L:r.L})};
  const P2=pick([[12,18],[15,20],[8,12],[10,15],[6,9],[20,30],[16,24]]), L2=P2[0]*P2[1]/gcd(P2[0],P2[1]);
  const q2={q:tx('q2',{x:P2[0],y:P2[1]}),steps:[`${P2[0]} = ${pw(primes(P2[0]))},  ${P2[1]} = ${pw(primes(P2[1]))}`,tx('s2b',{L:L2})],ans:tx('a2',{L:L2})};
  const P3=pick([[24,36],[45,60],[48,72],[30,42],[56,84],[36,90]]), H3=gcd(P3[0],P3[1]);
  const q3={q:tx('q3',{x:P3[0],y:P3[1]}),steps:[`${P3[0]} = ${pw(primes(P3[0]))},  ${P3[1]} = ${pw(primes(P3[1]))}`,tx('s3b',{H:H3})],ans:H3+' m'};
  const h4=pick([4,6,8,12]), mn=pick([[2,3],[3,5],[2,5],[4,5],[3,4],[5,7]]), pr=h4*h4*mn[0]*mn[1], L4=h4*mn[0]*mn[1];
  const q4={q:tx('q4',{h:h4,p:pr}),steps:[tx('s4a'),`${pr} ÷ ${h4} = ${L4}`],ans:tx('a4',{L:L4})};
  // the distributive property: factor a sum with the HCF, 36 + 8 = 4 × (9 + 2)
  const h5=pick([3,4,5,6,7,8,9,12]); let m5=rint(2,9), n5=rint(2,9); while(gcd(m5,n5)!==1||m5===n5){ m5=rint(2,9); n5=rint(2,9); }
  const A5=h5*m5, B5=h5*n5;
  const q5={q:tx('q5',{e:`${A5} + ${B5}`}),steps:[tx('s5a',{a:A5,b:B5,h:h5}),`${A5} + ${B5} = ${h5} × ${m5} + ${h5} × ${n5} = ${h5} × (${m5} + ${n5})`,`${h5} × ${m5+n5} = ${A5+B5}  ✓`],ans:`${h5} × (${m5} + ${n5})`};
  return [cur,q2,q3,q4,q5]; },
parse(q,nums,setP,x){ const ns=nums.filter(n=>n.kind!=='used'&&n.v>=2&&n.v===Math.round(n.v));
  if(ns[0]){ setP('a',ns[0].v); ns[0].kind='used'; } if(ns[1]){ setP('b',ns[1].v); ns[1].kind='used'; } },
tests:[
  ["en","two bells ring every 6 min and 8 min: when do they ring together again?","bells",{"a":6,"b":8}],
  ["en","pack 36 laddoos and 48 barfis into equal boxes: largest number per box","sweets",{"a":36,"b":48}],
  ["en","traffic lights change every 40 s and 60 s: when do they change together again?","lights",{"a":40,"b":60}],
  ["en","largest square tile for a floor 240 cm by 180 cm","tiles",{"a":240,"b":180}],
  ["en","hcf and lcm of 12 and 18","tiles",{"a":12,"b":18}],
  ["es","dos campanas suenan cada 6 y 8 minutos: ¿cuándo suenan juntas otra vez?","bells",{"a":6,"b":8}],
  ["es","m.c.d. de 36 dulces y 48 dulces en cajas iguales","sweets",{"a":36,"b":48}],
  ["hi","दो घंटियाँ हर 6 और 8 मिनट पर बजती हैं, फिर एक साथ कब बजेंगी?","bells",{"a":6,"b":8}],
  ["hi","240 cm × 180 cm फ़र्श के लिए सबसे बड़ी वर्गाकार टाइल: म.स.प.","tiles",{"a":240,"b":180}],
  ["te","36 లడ్డూలు, 48 బర్ఫీలను సమాన పెట్టెల్లో సర్దాలి: గ.సా.భా.","sweets",{"a":36,"b":48}],
  ["ta","போக்குவரத்து விளக்குகள் 40 s, 60 s இடைவெளியில் மாறுகின்றன: மீ.சி.ம.","lights",{"a":40,"b":60}],
  ["kn","240 cm × 180 cm ನೆಲಕ್ಕೆ ಅತಿ ದೊಡ್ಡ ಚೌಕ ಟೈಲ್: ಮ.ಸಾ.ಅ.","tiles",{"a":240,"b":180}],
  ["kn","ಎರಡು ಗಂಟೆಗಳು 6 ಮತ್ತು 8 ನಿಮಿಷಕ್ಕೊಮ್ಮೆ ಬಾರಿಸುತ್ತವೆ: ಲ.ಸಾ.ಅ.","bells",{"a":6,"b":8}]
],
i18n:{
 en:{
  "t5":"The HCF also factors a sum (distributive property): {a} + {b} = {H} × {na} + {H} × {nb} = {H} × ({na} + {nb}) = {s}.",
  "q5":"Use the HCF and the distributive property to write {e} as a product: HCF × (sum of two whole numbers with no common factor).",
  "s5a":"HCF of {a} and {b} = {h}",
  "short":"HCF × LCM = a × b","name":"LCM & HCF",
  "fsub":"HCF = the common prime factors multiplied; LCM = every prime factor, taken the most times it appears",
  "idea":"Break both numbers into primes. What they share gives the highest common factor; everything together gives the lowest common multiple.",
  "p.a":"number a","p.b":"number b",
  "ex.bells":"🔔 Two bells ringing together","ex.sweets":"🍬 Packing sweets in equal boxes","ex.lights":"🚦 Traffic lights in step","ex.tiles":"🟫 Largest square floor tile",
  "bells.u":"min","sweets.u":"sweets","lights.u":"s","tiles.u":"cm",
  "v.fa":"a in primes","v.fb":"b in primes","v.com":"shared primes","v.H":"HCF","v.L":"LCM","v.chk":"HCF × LCM = a × b",
  "t1":"Primes: {a} = {fa} and {b} = {fb}. They share {c}.",
  "t2":"HCF = {c} = {H}: the biggest number that divides both. LCM = {all} = {L}: the smallest number both divide into.",
  "t3":"Check: {H} × {L} = {a} × {b}. Ask: why must the LCM always be a multiple of the HCF?",
  "t4.bells":"The bells ring together again after {L} {u}: the first bell has rung {ka} times and the second {kb} times.",
  "t4.sweets":"Boxes of {H}: {na} boxes of the first sweet and {nb} of the second, with nothing left over.",
  "t4.lights":"The lights change together every {L} {u}. Ask: how many times in one hour?",
  "t4.tiles":"Tiles of {H} {u} fit exactly: {na} along one side and {nb} along the other, with no cutting.",
  "q1":"On the board: find the HCF and the LCM of {a} and {b}.",
  "s1b":"HCF = shared primes = {f} = {H}","s1c":"LCM = all primes, most times each appears = {f} = {L}","a1":"HCF = {H}, LCM = {L}",
  "q2":"Two buses leave a depot together, one every {x} minutes and one every {y} minutes. After how many minutes do they leave together again?",
  "s2b":"LCM = {L}","a2":"after {L} minutes",
  "q3":"Ropes of {x} m and {y} m are cut into equal pieces, as long as possible, with nothing wasted. How long is each piece?",
  "s3b":"HCF = {H}",
  "q4":"The HCF of two numbers is {h} and their product is {p}. Find their LCM.",
  "s4a":"HCF × LCM = product of the two numbers","a4":"LCM = {L}",
  "c.hcf":"HCF = {f} = {v}","c.lcm":"LCM = {f} = {v}","c.ansH":"largest equal part: {v} {u}","c.ansL":"together again after {v} {u}",
  "sw.ex.bells":"Two bells ring every {a} and every {b} minutes. They ring together now. When again?",
  "sw.ex.sweets":"Pack {a} toffees and {b} chocolates into equal boxes, one kind per box, none left over. How big can a box be?",
  "sw.ex.lights":"Two traffic lights change every {a} and every {b} seconds. When do they change together again?",
  "sw.ex.tiles":"A floor is {a} cm by {b} cm. What is the biggest square tile that fits with no cutting?",
  "sw.primes":"Break each number into <b>primes</b> (numbers only 1 and itself divide: 2, 3, 5, 7…): {a} = {fa}, {b} = {fb}.",
  "sw.primesP":"Break each number into <b>primes</b> (numbers only 1 and itself divide: 2, 3, 5, 7…): {a} = {fa}, {b} = {fb}. (2³ means 2 × 2 × 2.)",
  "sw.hcf":"<b>HCF</b> (highest common factor, the biggest number dividing both): multiply the shared primes = <b>{H}</b>.",
  "sw.hcfList":"<b>HCF</b> (highest common factor, the biggest number dividing both): multiply the shared primes, {c} = <b>{H}</b>.",
  "sw.hcf1":"They share no primes, so the <b>HCF</b> (highest common factor) is <b>1</b>.",
  "sw.lcm":"<b>LCM</b> (lowest common multiple, the smallest number both go into): every prime, as often as it appears in either: {all} = <b>{L}</b>.",
  "sw.time1":"{n} time",
  "sw.timeN":"{n} times",
  "sw.box1":"{n} box",
  "sw.boxN":"{n} boxes",
  "sw.tile1":"{n} tile",
  "sw.tileN":"{n} tiles",
  "sw.soBells":"So: together after <b>{L} minutes</b> (bell 1 rings {ka}, bell 2 rings {kb}).",
  "sw.soLights":"So: together every <b>{L} seconds</b>.",
  "sw.soSweets":"So: boxes of <b>{H}</b>, making {na} of toffees and {nb} of chocolates.",
  "sw.soTiles":"So: <b>{H} cm</b> tiles, {na} by {nb}.",
  "sw.soTilesTiny":"So: <b>{H} cm</b> tiles, {na} by {nb}. (Tiny tiles: the sides share no factor.)",
  "sw.tryEq":"Try it: the numbers are equal, so HCF = LCM. Move one slider to split them.",
  "sw.try":"Try it: make one number a multiple of the other (like 6 and 12). The HCF becomes the small one, the LCM the big one."
 },
 es:{
  "t5":"El m.c.d. también factoriza una suma (propiedad distributiva): {a} + {b} = {H} × {na} + {H} × {nb} = {H} × ({na} + {nb}) = {s}.",
  "q5":"Usa el m.c.d. y la propiedad distributiva para escribir {e} como producto: m.c.d. × (suma de dos números sin factor común).",
  "s5a":"m.c.d. de {a} y {b} = {h}",
  "short":"m.c.d. × m.c.m. = a × b","name":"m.c.m. y m.c.d.",
  "fsub":"m.c.d. = los factores primos comunes multiplicados; m.c.m. = todos los factores primos, cada uno las veces que más aparece",
  "idea":"Descompón ambos números en primos. Lo que comparten da el máximo común divisor; todo junto da el mínimo común múltiplo.",
  "p.a":"número a","p.b":"número b",
  "ex.bells":"🔔 Dos campanas que suenan juntas","ex.sweets":"🍬 Dulces en cajas iguales","ex.lights":"🚦 Semáforos sincronizados","ex.tiles":"🟫 Baldosa cuadrada más grande",
  "bells.u":"min","sweets.u":"dulces","lights.u":"s","tiles.u":"cm",
  "v.fa":"a en primos","v.fb":"b en primos","v.com":"primos comunes","v.H":"m.c.d.","v.L":"m.c.m.","v.chk":"m.c.d. × m.c.m. = a × b",
  "t1":"Primos: {a} = {fa} y {b} = {fb}. Comparten {c}.",
  "t2":"m.c.d. = {c} = {H}: el mayor número que divide a los dos. m.c.m. = {all} = {L}: el menor número que ambos dividen.",
  "t3":"Comprueba: {H} × {L} = {a} × {b}. Pregunta: ¿por qué el m.c.m. siempre es múltiplo del m.c.d.?",
  "t4.bells":"Las campanas vuelven a sonar juntas a los {L} {u}: la primera ha sonado {ka} veces y la segunda {kb}.",
  "t4.sweets":"Cajas de {H}: {na} cajas del primer dulce y {nb} del segundo, sin que sobre nada.",
  "t4.lights":"Los semáforos cambian a la vez cada {L} {u}. Pregunta: ¿cuántas veces en una hora?",
  "t4.tiles":"Baldosas de {H} {u} encajan justas: {na} en un lado y {nb} en el otro, sin cortar ninguna.",
  "q1":"En la pizarra: halla el m.c.d. y el m.c.m. de {a} y {b}.",
  "s1b":"m.c.d. = primos comunes = {f} = {H}","s1c":"m.c.m. = todos los primos, cada uno las veces que más aparece = {f} = {L}","a1":"m.c.d. = {H}, m.c.m. = {L}",
  "q2":"Dos autobuses salen juntos de la terminal, uno cada {x} minutos y otro cada {y} minutos. ¿Después de cuántos minutos vuelven a salir juntos?",
  "s2b":"m.c.m. = {L}","a2":"a los {L} minutos",
  "q3":"Dos cuerdas de {x} m y {y} m se cortan en trozos iguales lo más largos posible, sin desperdiciar nada. ¿Cuánto mide cada trozo?",
  "s3b":"m.c.d. = {H}",
  "q4":"El m.c.d. de dos números es {h} y su producto es {p}. Halla su m.c.m.",
  "s4a":"m.c.d. × m.c.m. = producto de los dos números","a4":"m.c.m. = {L}",
  "c.hcf":"m.c.d. = {f} = {v}","c.lcm":"m.c.m. = {f} = {v}","c.ansH":"mayor parte igual: {v} {u}","c.ansL":"juntos otra vez a los {v} {u}",
  "sw.ex.bells":"Dos campanas suenan cada {a} y cada {b} minutos. Ahora suenan juntas. ¿Cuándo vuelven a sonar juntas?",
  "sw.ex.sweets":"Mete {a} caramelos y {b} chocolates en cajas iguales, un solo tipo por caja, sin que sobre nada. ¿Qué tamaño puede tener una caja?",
  "sw.ex.lights":"Dos semáforos cambian cada {a} y cada {b} segundos. ¿Cuándo vuelven a cambiar juntos?",
  "sw.ex.tiles":"Un suelo mide {a} cm por {b} cm. ¿Cuál es la baldosa cuadrada más grande que cabe sin cortar ninguna?",
  "sw.primes":"Descompón cada número en <b>primos</b> (números que solo se dividen entre 1 y entre sí mismos: 2, 3, 5, 7…): {a} = {fa}, {b} = {fb}.",
  "sw.primesP":"Descompón cada número en <b>primos</b> (números que solo se dividen entre 1 y entre sí mismos: 2, 3, 5, 7…): {a} = {fa}, {b} = {fb}. (2³ significa 2 × 2 × 2.)",
  "sw.hcf":"<b>m.c.d.</b> (máximo común divisor, el mayor número que divide a los dos): multiplica los primos compartidos = <b>{H}</b>.",
  "sw.hcfList":"<b>m.c.d.</b> (máximo común divisor, el mayor número que divide a los dos): multiplica los primos compartidos, {c} = <b>{H}</b>.",
  "sw.hcf1":"No comparten ningún primo, así que el <b>m.c.d.</b> (máximo común divisor) es <b>1</b>.",
  "sw.lcm":"<b>m.c.m.</b> (mínimo común múltiplo, el menor número en el que caben los dos): cada primo, tantas veces como aparezca en cualquiera de ellos: {all} = <b>{L}</b>.",
  "sw.time1":"{n} vez",
  "sw.timeN":"{n} veces",
  "sw.box1":"{n} caja",
  "sw.boxN":"{n} cajas",
  "sw.tile1":"{n} baldosa",
  "sw.tileN":"{n} baldosas",
  "sw.soBells":"Entonces: juntas después de <b>{L} minutos</b> (la campana 1 suena {ka} y la campana 2 suena {kb}).",
  "sw.soLights":"Entonces: juntos cada <b>{L} segundos</b>.",
  "sw.soSweets":"Entonces: cajas de <b>{H}</b>, que dan {na} de caramelos y {nb} de chocolates.",
  "sw.soTiles":"Entonces: baldosas de <b>{H} cm</b>, {na} por {nb}.",
  "sw.soTilesTiny":"Entonces: baldosas de <b>{H} cm</b>, {na} por {nb}. (Baldosas diminutas: los lados no comparten ningún factor.)",
  "sw.tryEq":"Pruébalo: los números son iguales, así que m.c.d. = m.c.m. Mueve un control para separarlos.",
  "sw.try":"Pruébalo: haz que un número sea múltiplo del otro (como 6 y 12). El m.c.d. pasa a ser el pequeño y el m.c.m. el grande."
 },
 hi:{
  "t5":"म.स.प. योग का गुणनखंड भी करता है (वितरण गुण): {a} + {b} = {H} × {na} + {H} × {nb} = {H} × ({na} + {nb}) = {s}।",
  "q5":"म.स.प. और वितरण गुण से {e} को गुणनफल के रूप में लिखिए: म.स.प. × (बिना उभयनिष्ठ गुणनखंड वाली दो पूर्ण संख्याओं का योग)।",
  "s5a":"{a} और {b} का म.स.प. = {h}",
  "short":"म.स.प. × ल.स.प. = a × b","name":"ल.स.प. और म.स.प.",
  "fsub":"म.स.प. = साझा अभाज्य गुणनखंडों का गुणनफल; ल.स.प. = हर अभाज्य गुणनखंड, जितनी अधिकतम बार वह आता है",
  "idea":"दोनों संख्याओं को अभाज्य गुणनखंडों में तोड़िए। जो साझा है वह महत्तम समापवर्तक देता है; सब मिलकर लघुत्तम समापवर्त्य देते हैं।",
  "p.a":"संख्या a","p.b":"संख्या b",
  "ex.bells":"🔔 दो घंटियाँ एक साथ","ex.sweets":"🍬 मिठाई बराबर डिब्बों में","ex.lights":"🚦 एक साथ बदलती ट्रैफ़िक लाइटें","ex.tiles":"🟫 सबसे बड़ी वर्गाकार टाइल",
  "bells.u":"मिनट","sweets.u":"मिठाइयाँ","lights.u":"s","tiles.u":"cm",
  "v.fa":"a के अभाज्य गुणनखंड","v.fb":"b के अभाज्य गुणनखंड","v.com":"साझा अभाज्य","v.H":"म.स.प.","v.L":"ल.स.प.","v.chk":"म.स.प. × ल.स.प. = a × b",
  "t1":"अभाज्य गुणनखंड: {a} = {fa} और {b} = {fb}। साझा हैं {c}।",
  "t2":"म.स.प. = {c} = {H}: दोनों को विभाजित करने वाली सबसे बड़ी संख्या। ल.स.प. = {all} = {L}: वह सबसे छोटी संख्या जिसे दोनों विभाजित करते हैं।",
  "t3":"जाँच: {H} × {L} = {a} × {b}। पूछिए: ल.स.प. हमेशा म.स.प. का गुणज क्यों होता है?",
  "t4.bells":"घंटियाँ {L} {u} बाद फिर एक साथ बजती हैं: पहली {ka} बार और दूसरी {kb} बार बज चुकी होती है।",
  "t4.sweets":"{H} के डिब्बे: पहली मिठाई के {na} डिब्बे और दूसरी के {nb}, कुछ भी नहीं बचता।",
  "t4.lights":"लाइटें हर {L} {u} पर एक साथ बदलती हैं। पूछिए: एक घंटे में कितनी बार?",
  "t4.tiles":"{H} {u} की टाइलें ठीक बैठती हैं: एक ओर {na} और दूसरी ओर {nb}, कोई काटनी नहीं पड़ती।",
  "q1":"बोर्ड पर: {a} और {b} का म.स.प. और ल.स.प. ज्ञात कीजिए।",
  "s1b":"म.स.प. = साझा अभाज्य = {f} = {H}","s1c":"ल.स.प. = सभी अभाज्य, हर एक अधिकतम बार = {f} = {L}","a1":"म.स.प. = {H}, ल.स.प. = {L}",
  "q2":"दो बसें डिपो से एक साथ चलती हैं, एक हर {x} मिनट पर और दूसरी हर {y} मिनट पर। कितने मिनट बाद वे फिर एक साथ चलेंगी?",
  "s2b":"ल.स.प. = {L}","a2":"{L} मिनट बाद",
  "q3":"{x} m और {y} m की रस्सियों को बिना बर्बादी के बराबर और सबसे लंबे टुकड़ों में काटना है। हर टुकड़ा कितना लंबा होगा?",
  "s3b":"म.स.प. = {H}",
  "q4":"दो संख्याओं का म.स.प. {h} और गुणनफल {p} है। उनका ल.स.प. ज्ञात कीजिए।",
  "s4a":"म.स.प. × ल.स.प. = दोनों संख्याओं का गुणनफल","a4":"ल.स.प. = {L}",
  "c.hcf":"म.स.प. = {f} = {v}","c.lcm":"ल.स.प. = {f} = {v}","c.ansH":"सबसे बड़ा बराबर भाग: {v} {u}","c.ansL":"{v} {u} बाद फिर एक साथ",
  "sw.ex.bells":"दो घंटियाँ हर {a} और हर {b} मिनट पर बजती हैं। अभी वे एक साथ बजती हैं। फिर एक साथ कब बजेंगी?",
  "sw.ex.sweets":"{a} टॉफ़ियाँ और {b} चॉकलेट बराबर डिब्बों में भरिए, हर डिब्बे में एक ही तरह की, कुछ भी न बचे। एक डिब्बा कितना बड़ा हो सकता है?",
  "sw.ex.lights":"दो ट्रैफ़िक लाइटें हर {a} और हर {b} सेकंड पर बदलती हैं। वे फिर एक साथ कब बदलेंगी?",
  "sw.ex.tiles":"एक फ़र्श {a} cm × {b} cm का है। बिना काटे ठीक बैठने वाली सबसे बड़ी वर्गाकार टाइल कौन-सी है?",
  "sw.primes":"हर संख्या को <b>अभाज्य संख्याओं</b> में तोड़िए (वे संख्याएँ जिन्हें सिर्फ़ 1 और वे खुद विभाजित करती हैं: 2, 3, 5, 7…): {a} = {fa}, {b} = {fb}।",
  "sw.primesP":"हर संख्या को <b>अभाज्य संख्याओं</b> में तोड़िए (वे संख्याएँ जिन्हें सिर्फ़ 1 और वे खुद विभाजित करती हैं: 2, 3, 5, 7…): {a} = {fa}, {b} = {fb}। (2³ का अर्थ है 2 × 2 × 2।)",
  "sw.hcf":"<b>म.स.प.</b> (महत्तम समापवर्तक, दोनों को विभाजित करने वाली सबसे बड़ी संख्या): साझा अभाज्य संख्याओं को गुणा कीजिए = <b>{H}</b>।",
  "sw.hcfList":"<b>म.स.प.</b> (महत्तम समापवर्तक, दोनों को विभाजित करने वाली सबसे बड़ी संख्या): साझा अभाज्य संख्याओं को गुणा कीजिए, {c} = <b>{H}</b>।",
  "sw.hcf1":"इनमें कोई अभाज्य संख्या साझा नहीं है, इसलिए <b>म.स.प.</b> (महत्तम समापवर्तक) <b>1</b> है।",
  "sw.lcm":"<b>ल.स.प.</b> (लघुत्तम समापवर्त्य, वह सबसे छोटी संख्या जिसमें दोनों पूरे-पूरे जाते हैं): हर अभाज्य संख्या, उतनी बार जितनी किसी एक में सबसे ज़्यादा आती है: {all} = <b>{L}</b>।",
  "sw.time1":"{n} बार",
  "sw.timeN":"{n} बार",
  "sw.box1":"{n} डिब्बा",
  "sw.boxN":"{n} डिब्बे",
  "sw.tile1":"{n} टाइल",
  "sw.tileN":"{n} टाइलें",
  "sw.soBells":"तो: <b>{L} मिनट</b> बाद फिर एक साथ (घंटी 1 {ka} बजती है, घंटी 2 {kb} बजती है)।",
  "sw.soLights":"तो: हर <b>{L} सेकंड</b> पर एक साथ।",
  "sw.soSweets":"तो: <b>{H}</b> वाले डिब्बे; टॉफ़ियों के {na} और चॉकलेटों के {nb} बनते हैं।",
  "sw.soTiles":"तो: <b>{H} cm</b> की टाइलें, एक ओर {na} और दूसरी ओर {nb}।",
  "sw.soTilesTiny":"तो: <b>{H} cm</b> की टाइलें, एक ओर {na} और दूसरी ओर {nb}। (बहुत छोटी टाइलें: भुजाओं में कोई साझा गुणनखंड नहीं है।)",
  "sw.tryEq":"करके देखिए: दोनों संख्याएँ बराबर हैं, इसलिए म.स.प. = ल.स.प.। उन्हें अलग करने के लिए एक स्लाइडर खिसकाइए।",
  "sw.try":"करके देखिए: एक संख्या को दूसरी का गुणज बनाइए (जैसे 6 और 12)। तब म.स.प. छोटी संख्या बन जाता है और ल.स.प. बड़ी।"
 },
 te:{
  "t5":"గ.సా.భా. ఒక మొత్తాన్ని కూడా కారణాంకాలుగా విడదీస్తుంది (విభాగ న్యాయం): {a} + {b} = {H} × {na} + {H} × {nb} = {H} × ({na} + {nb}) = {s}.",
  "q5":"గ.సా.భా., విభాగ న్యాయం ఉపయోగించి {e} ను లబ్ధంగా రాయండి: గ.సా.భా. × (ఉమ్మడి కారణాంకం లేని రెండు పూర్ణసంఖ్యల మొత్తం).",
  "s5a":"{a}, {b} ల గ.సా.భా. = {h}",
  "short":"గ.సా.భా. × క.సా.గు. = a × b","name":"క.సా.గు., గ.సా.భా.",
  "fsub":"గ.సా.భా. = ఉమ్మడి ప్రధాన కారణాంకాల లబ్ధం; క.సా.గు. = ప్రతి ప్రధాన కారణాంకం, అది ఎక్కువసార్లు వచ్చినన్ని సార్లు",
  "idea":"రెండు సంఖ్యలనూ ప్రధాన కారణాంకాలుగా విడగొట్టండి. ఉమ్మడివి గరిష్ఠ సామాన్య భాజకాన్ని ఇస్తాయి; అన్నీ కలిపి కనిష్ఠ సామాన్య గుణిజాన్ని ఇస్తాయి.",
  "p.a":"సంఖ్య a","p.b":"సంఖ్య b",
  "ex.bells":"🔔 కలిసి మోగే రెండు గంటలు","ex.sweets":"🍬 సమాన పెట్టెల్లో స్వీట్లు","ex.lights":"🚦 కలిసి మారే ట్రాఫిక్ దీపాలు","ex.tiles":"🟫 అతి పెద్ద చతురస్ర టైల్",
  "bells.u":"నిమిషాలు","sweets.u":"స్వీట్లు","lights.u":"s","tiles.u":"cm",
  "v.fa":"a ప్రధాన కారణాంకాలు","v.fb":"b ప్రధాన కారణాంకాలు","v.com":"ఉమ్మడి ప్రధానాలు","v.H":"గ.సా.భా.","v.L":"క.సా.గు.","v.chk":"గ.సా.భా. × క.సా.గు. = a × b",
  "t1":"ప్రధాన కారణాంకాలు: {a} = {fa}, {b} = {fb}. ఉమ్మడివి {c}.",
  "t2":"గ.సా.భా. = {c} = {H}: రెండింటినీ భాగించే అతి పెద్ద సంఖ్య. క.సా.గు. = {all} = {L}: రెండూ భాగించే అతి చిన్న సంఖ్య.",
  "t3":"సరిచూడండి: {H} × {L} = {a} × {b}. అడగండి: క.సా.గు. ఎప్పుడూ గ.సా.భా.కు గుణిజం ఎందుకు?",
  "t4.bells":"గంటలు {L} {u} తర్వాత మళ్లీ కలిసి మోగుతాయి: మొదటిది {ka} సార్లు, రెండోది {kb} సార్లు మోగి ఉంటాయి.",
  "t4.sweets":"{H} చొప్పున పెట్టెలు: మొదటి స్వీటుకు {na} పెట్టెలు, రెండోదానికి {nb}, ఏమీ మిగలదు.",
  "t4.lights":"దీపాలు ప్రతి {L} {u}కు కలిసి మారతాయి. అడగండి: ఒక గంటలో ఎన్ని సార్లు?",
  "t4.tiles":"{H} {u} టైల్స్ సరిగ్గా సరిపోతాయి: ఒక వైపు {na}, మరో వైపు {nb}, ఏదీ కోయనక్కర్లేదు.",
  "q1":"బోర్డుపై: {a}, {b} ల గ.సా.భా., క.సా.గు. కనుగొనండి.",
  "s1b":"గ.సా.భా. = ఉమ్మడి ప్రధానాలు = {f} = {H}","s1c":"క.సా.గు. = అన్ని ప్రధానాలు, ఒక్కొక్కటి ఎక్కువసార్లు = {f} = {L}","a1":"గ.సా.భా. = {H}, క.సా.గు. = {L}",
  "q2":"రెండు బస్సులు డిపో నుండి కలిసి బయలుదేరతాయి, ఒకటి ప్రతి {x} నిమిషాలకు, మరొకటి ప్రతి {y} నిమిషాలకు. ఎన్ని నిమిషాల తర్వాత మళ్లీ కలిసి బయలుదేరతాయి?",
  "s2b":"క.సా.గు. = {L}","a2":"{L} నిమిషాల తర్వాత",
  "q3":"{x} m, {y} m తాళ్లను వృథా లేకుండా సమానమైన, వీలైనంత పొడవైన ముక్కలుగా కోయాలి. ఒక్కో ముక్క పొడవు ఎంత?",
  "s3b":"గ.సా.భా. = {H}",
  "q4":"రెండు సంఖ్యల గ.సా.భా. {h}, వాటి లబ్ధం {p}. వాటి క.సా.గు. కనుగొనండి.",
  "s4a":"గ.సా.భా. × క.సా.గు. = రెండు సంఖ్యల లబ్ధం","a4":"క.సా.గు. = {L}",
  "c.hcf":"గ.సా.భా. = {f} = {v}","c.lcm":"క.సా.గు. = {f} = {v}","c.ansH":"అతి పెద్ద సమాన భాగం: {v} {u}","c.ansL":"{v} {u} తర్వాత మళ్లీ కలిసి",
  "sw.ex.bells":"రెండు గంటలు ప్రతి {a} నిమిషాలకు, ప్రతి {b} నిమిషాలకు మోగుతాయి. ఇప్పుడు అవి కలిసి మోగుతున్నాయి. మళ్ళీ ఎప్పుడు కలిసి మోగుతాయి?",
  "sw.ex.sweets":"{a} టాఫీలు, {b} చాక్లెట్లను సమాన పెట్టెల్లో సర్దండి; ఒక్కో పెట్టెలో ఒకే రకం, ఏదీ మిగలకూడదు. ఒక పెట్టె ఎంత పెద్దది కావచ్చు?",
  "sw.ex.lights":"రెండు ట్రాఫిక్ దీపాలు ప్రతి {a} సెకన్లకు, ప్రతి {b} సెకన్లకు మారుతాయి. మళ్ళీ ఎప్పుడు కలిసి మారుతాయి?",
  "sw.ex.tiles":"ఒక నేల కొలతలు {a} cm × {b} cm. ఏదీ కోయకుండా సరిపోయే అతి పెద్ద చతురస్ర టైల్ ఏది?",
  "sw.primes":"ప్రతి సంఖ్యనూ <b>ప్రధాన సంఖ్యలుగా</b> విడగొట్టండి (1 తో, తమతో మాత్రమే భాగించబడే సంఖ్యలు: 2, 3, 5, 7…): {a} = {fa}, {b} = {fb}.",
  "sw.primesP":"ప్రతి సంఖ్యనూ <b>ప్రధాన సంఖ్యలుగా</b> విడగొట్టండి (1 తో, తమతో మాత్రమే భాగించబడే సంఖ్యలు: 2, 3, 5, 7…): {a} = {fa}, {b} = {fb}. (2³ అంటే 2 × 2 × 2.)",
  "sw.hcf":"<b>గ.సా.భా.</b> (గరిష్ఠ సామాన్య భాజకం, రెండింటినీ భాగించే అతి పెద్ద సంఖ్య): ఉమ్మడి ప్రధాన సంఖ్యలను గుణించండి = <b>{H}</b>.",
  "sw.hcfList":"<b>గ.సా.భా.</b> (గరిష్ఠ సామాన్య భాజకం, రెండింటినీ భాగించే అతి పెద్ద సంఖ్య): ఉమ్మడి ప్రధాన సంఖ్యలను గుణించండి, {c} = <b>{H}</b>.",
  "sw.hcf1":"వీటికి ఉమ్మడి ప్రధాన సంఖ్యలు లేవు, కాబట్టి <b>గ.సా.భా.</b> (గరిష్ఠ సామాన్య భాజకం) <b>1</b>.",
  "sw.lcm":"<b>క.సా.గు.</b> (కనిష్ఠ సామాన్య గుణిజం, రెండూ సరిగ్గా భాగించే అతి చిన్న సంఖ్య): ప్రతి ప్రధాన సంఖ్యనూ, ఏ సంఖ్యలో ఎక్కువసార్లు వస్తే అన్నిసార్లు తీసుకోండి: {all} = <b>{L}</b>.",
  "sw.time1":"{n} సారి",
  "sw.timeN":"{n} సార్లు",
  "sw.box1":"{n} పెట్టె",
  "sw.boxN":"{n} పెట్టెలు",
  "sw.tile1":"{n} టైల్",
  "sw.tileN":"{n} టైల్స్",
  "sw.soBells":"కాబట్టి: <b>{L} నిమిషాల</b> తర్వాత మళ్ళీ కలిసి మోగుతాయి (గంట 1 {ka} మోగుతుంది, గంట 2 {kb} మోగుతుంది).",
  "sw.soLights":"కాబట్టి: ప్రతి <b>{L} సెకన్లకు</b> కలిసి మారుతాయి.",
  "sw.soSweets":"కాబట్టి: ఒక్కో పెట్టెలో <b>{H}</b>; టాఫీలకు {na}, చాక్లెట్లకు {nb}.",
  "sw.soTiles":"కాబట్టి: <b>{H} cm</b> టైల్స్; ఒక వైపు {na}, మరో వైపు {nb}.",
  "sw.soTilesTiny":"కాబట్టి: <b>{H} cm</b> టైల్స్; ఒక వైపు {na}, మరో వైపు {nb}. (చాలా చిన్న టైల్స్: భుజాలకు ఉమ్మడి కారణాంకం లేదు.)",
  "sw.tryEq":"ప్రయత్నించండి: రెండు సంఖ్యలూ సమానం, కాబట్టి గ.సా.భా. = క.సా.గు. వాటిని వేరు చేయడానికి ఒక స్లైడర్‌ను కదిలించండి.",
  "sw.try":"ప్రయత్నించండి: ఒక సంఖ్యను మరో సంఖ్యకు గుణిజంగా చేయండి (6, 12 లాగా). అప్పుడు గ.సా.భా. చిన్న సంఖ్య అవుతుంది, క.సా.గు. పెద్ద సంఖ్య అవుతుంది."
 },
 ta:{
  "t5":"மீ.பெ.கா. ஒரு கூட்டலையும் காரணிப்படுத்தும் (பங்கீட்டுப் பண்பு): {a} + {b} = {H} × {na} + {H} × {nb} = {H} × ({na} + {nb}) = {s}.",
  "q5":"மீ.பெ.கா. மற்றும் பங்கீட்டுப் பண்பைப் பயன்படுத்தி {e} ஐப் பெருக்கற்பலனாக எழுதுக: மீ.பெ.கா. × (பொதுக் காரணி இல்லாத இரண்டு முழு எண்களின் கூடுதல்).",
  "s5a":"{a}, {b} இன் மீ.பெ.கா. = {h}",
  "short":"மீ.பெ.கா. × மீ.சி.ம. = a × b","name":"மீ.சி.ம., மீ.பெ.கா.",
  "fsub":"மீ.பெ.கா. = பொதுப் பகா காரணிகளின் பெருக்கல்; மீ.சி.ம. = ஒவ்வொரு பகா காரணியும், அது அதிகபட்சம் வரும் தடவைகள்",
  "idea":"இரு எண்களையும் பகா காரணிகளாகப் பிரிக்கவும். பொதுவானவை மீப்பெரு பொதுக் காரணியைத் தரும்; அனைத்தும் சேர்ந்து மீச்சிறு பொது மடங்கைத் தரும்.",
  "p.a":"எண் a","p.b":"எண் b",
  "ex.bells":"🔔 ஒன்றாக ஒலிக்கும் இரு மணிகள்","ex.sweets":"🍬 சம பெட்டிகளில் இனிப்புகள்","ex.lights":"🚦 ஒன்றாக மாறும் போக்குவரத்து விளக்குகள்","ex.tiles":"🟫 மிகப் பெரிய சதுர ஓடு",
  "bells.u":"நிமிடம்","sweets.u":"இனிப்புகள்","lights.u":"s","tiles.u":"cm",
  "v.fa":"a-யின் பகா காரணிகள்","v.fb":"b-யின் பகா காரணிகள்","v.com":"பொதுப் பகா எண்கள்","v.H":"மீ.பெ.கா.","v.L":"மீ.சி.ம.","v.chk":"மீ.பெ.கா. × மீ.சி.ம. = a × b",
  "t1":"பகா காரணிகள்: {a} = {fa}, {b} = {fb}. பொதுவானவை {c}.",
  "t2":"மீ.பெ.கா. = {c} = {H}: இரண்டையும் வகுக்கும் மிகப் பெரிய எண். மீ.சி.ம. = {all} = {L}: இரண்டும் வகுக்கும் மிகச் சிறிய எண்.",
  "t3":"சரிபார்: {H} × {L} = {a} × {b}. கேளுங்கள்: மீ.சி.ம. எப்போதும் மீ.பெ.கா.-வின் மடங்காக ஏன் இருக்கிறது?",
  "t4.bells":"மணிகள் {L} {u} கழித்து மீண்டும் ஒன்றாக ஒலிக்கின்றன: முதல் மணி {ka} முறை, இரண்டாவது {kb} முறை ஒலித்திருக்கும்.",
  "t4.sweets":"{H} கொண்ட பெட்டிகள்: முதல் இனிப்புக்கு {na} பெட்டிகள், இரண்டாவதற்கு {nb}, எதுவும் மீதமில்லை.",
  "t4.lights":"விளக்குகள் ஒவ்வொரு {L} {u}-க்கும் ஒன்றாக மாறுகின்றன. கேளுங்கள்: ஒரு மணி நேரத்தில் எத்தனை முறை?",
  "t4.tiles":"{H} {u} ஓடுகள் சரியாகப் பொருந்தும்: ஒரு பக்கம் {na}, மறு பக்கம் {nb}, எதையும் வெட்ட வேண்டாம்.",
  "q1":"பலகையில்: {a}, {b}-யின் மீ.பெ.கா., மீ.சி.ம. காண்க.",
  "s1b":"மீ.பெ.கா. = பொதுப் பகா எண்கள் = {f} = {H}","s1c":"மீ.சி.ம. = எல்லாப் பகா எண்களும், ஒவ்வொன்றும் அதிகபட்சத் தடவை = {f} = {L}","a1":"மீ.பெ.கா. = {H}, மீ.சி.ம. = {L}",
  "q2":"இரண்டு பேருந்துகள் பணிமனையிலிருந்து ஒன்றாகப் புறப்படுகின்றன; ஒன்று ஒவ்வொரு {x} நிமிடத்திற்கும், மற்றொன்று ஒவ்வொரு {y} நிமிடத்திற்கும். எத்தனை நிமிடம் கழித்து மீண்டும் ஒன்றாகப் புறப்படும்?",
  "s2b":"மீ.சி.ம. = {L}","a2":"{L} நிமிடம் கழித்து",
  "q3":"{x} m, {y} m கயிறுகளை வீணாக்காமல் சமமான, முடிந்தவரை நீளமான துண்டுகளாக வெட்ட வேண்டும். ஒவ்வொரு துண்டின் நீளம் என்ன?",
  "s3b":"மீ.பெ.கா. = {H}",
  "q4":"இரு எண்களின் மீ.பெ.கா. {h}, அவற்றின் பெருக்கல் {p}. அவற்றின் மீ.சி.ம. காண்க.",
  "s4a":"மீ.பெ.கா. × மீ.சி.ம. = இரு எண்களின் பெருக்கல்","a4":"மீ.சி.ம. = {L}",
  "c.hcf":"மீ.பெ.கா. = {f} = {v}","c.lcm":"மீ.சி.ம. = {f} = {v}","c.ansH":"மிகப் பெரிய சம பாகம்: {v} {u}","c.ansL":"{v} {u} கழித்து மீண்டும் ஒன்றாக",
  "sw.ex.bells":"இரண்டு மணிகள் ஒவ்வொரு {a} நிமிடத்துக்கும், ஒவ்வொரு {b} நிமிடத்துக்கும் ஒலிக்கின்றன. இப்போது அவை ஒன்றாக ஒலிக்கின்றன. மீண்டும் எப்போது ஒன்றாக ஒலிக்கும்?",
  "sw.ex.sweets":"{a} டாஃபிகளையும் {b} சாக்லேட்டுகளையும் சம பெட்டிகளில் அடையுங்கள்; ஒரு பெட்டியில் ஒரே வகை, எதுவும் மீதமிருக்கக் கூடாது. ஒரு பெட்டி எவ்வளவு பெரியதாக இருக்கலாம்?",
  "sw.ex.lights":"இரண்டு போக்குவரத்து விளக்குகள் ஒவ்வொரு {a} விநாடிக்கும், ஒவ்வொரு {b} விநாடிக்கும் மாறுகின்றன. மீண்டும் எப்போது ஒன்றாக மாறும்?",
  "sw.ex.tiles":"ஒரு தரையின் அளவு {a} cm × {b} cm. வெட்டாமல் பொருந்தும் மிகப் பெரிய சதுர ஓடு எது?",
  "sw.primes":"ஒவ்வொரு எண்ணையும் <b>பகா எண்களாகப்</b> பிரியுங்கள் (1 ஆலும் தன்னாலும் மட்டுமே வகுபடும் எண்கள்: 2, 3, 5, 7…): {a} = {fa}, {b} = {fb}.",
  "sw.primesP":"ஒவ்வொரு எண்ணையும் <b>பகா எண்களாகப்</b> பிரியுங்கள் (1 ஆலும் தன்னாலும் மட்டுமே வகுபடும் எண்கள்: 2, 3, 5, 7…): {a} = {fa}, {b} = {fb}. (2³ என்றால் 2 × 2 × 2.)",
  "sw.hcf":"<b>மீ.பெ.கா.</b> (மீப்பெரு பொதுக் காரணி, இரண்டையும் வகுக்கும் மிகப் பெரிய எண்): பொதுவான பகா எண்களைப் பெருக்குங்கள் = <b>{H}</b>.",
  "sw.hcfList":"<b>மீ.பெ.கா.</b> (மீப்பெரு பொதுக் காரணி, இரண்டையும் வகுக்கும் மிகப் பெரிய எண்): பொதுவான பகா எண்களைப் பெருக்குங்கள், {c} = <b>{H}</b>.",
  "sw.hcf1":"இவற்றுக்குப் பொதுவான பகா எண் இல்லை, எனவே <b>மீ.பெ.கா.</b> (மீப்பெரு பொதுக் காரணி) <b>1</b>.",
  "sw.lcm":"<b>மீ.சி.ம.</b> (மீச்சிறு பொது மடங்கு, இரண்டும் சரியாக வகுக்கும் மிகச் சிறிய எண்): ஒவ்வொரு பகா எண்ணையும், எந்த எண்ணில் அதிக முறை வருகிறதோ அத்தனை முறை எடுங்கள்: {all} = <b>{L}</b>.",
  "sw.time1":"{n} முறை",
  "sw.timeN":"{n} முறை",
  "sw.box1":"{n} பெட்டி",
  "sw.boxN":"{n} பெட்டிகள்",
  "sw.tile1":"{n} ஓடு",
  "sw.tileN":"{n} ஓடுகள்",
  "sw.soBells":"எனவே: <b>{L} நிமிடம்</b> கழித்து மீண்டும் ஒன்றாக ஒலிக்கும் (மணி 1 {ka} ஒலிக்கும், மணி 2 {kb} ஒலிக்கும்).",
  "sw.soLights":"எனவே: ஒவ்வொரு <b>{L} விநாடிக்கும்</b> ஒன்றாக மாறும்.",
  "sw.soSweets":"எனவே: ஒரு பெட்டியில் <b>{H}</b>; டாஃபிகளுக்கு {na}, சாக்லேட்டுகளுக்கு {nb}.",
  "sw.soTiles":"எனவே: <b>{H} cm</b> ஓடுகள்; ஒரு பக்கம் {na}, மறு பக்கம் {nb}.",
  "sw.soTilesTiny":"எனவே: <b>{H} cm</b> ஓடுகள்; ஒரு பக்கம் {na}, மறு பக்கம் {nb}. (மிகச் சிறிய ஓடுகள்: பக்கங்களுக்குப் பொதுக் காரணி இல்லை.)",
  "sw.tryEq":"முயன்று பாருங்கள்: இரு எண்களும் சமம், எனவே மீ.பெ.கா. = மீ.சி.ம. அவற்றைப் பிரிக்க ஒரு நகர்த்தியை நகர்த்துங்கள்.",
  "sw.try":"முயன்று பாருங்கள்: ஓர் எண்ணை மற்றதன் மடங்காக்குங்கள் (6, 12 போல). அப்போது மீ.பெ.கா. சிறிய எண்ணாகவும், மீ.சி.ம. பெரிய எண்ணாகவும் ஆகும்."
 },
 kn:{
  "t5":"ಮ.ಸಾ.ಅ. ಒಂದು ಮೊತ್ತವನ್ನೂ ಅಪವರ್ತಿಸುತ್ತದೆ (ವಿತರಣಾ ಗುಣ): {a} + {b} = {H} × {na} + {H} × {nb} = {H} × ({na} + {nb}) = {s}.",
  "q5":"ಮ.ಸಾ.ಅ. ಮತ್ತು ವಿತರಣಾ ಗುಣ ಬಳಸಿ {e} ಅನ್ನು ಗುಣಲಬ್ಧವಾಗಿ ಬರೆಯಿರಿ: ಮ.ಸಾ.ಅ. × (ಸಾಮಾನ್ಯ ಅಪವರ್ತನವಿಲ್ಲದ ಎರಡು ಪೂರ್ಣ ಸಂಖ್ಯೆಗಳ ಮೊತ್ತ).",
  "s5a":"{a} ಮತ್ತು {b} ರ ಮ.ಸಾ.ಅ. = {h}",
  "short":"ಮ.ಸಾ.ಅ. × ಲ.ಸಾ.ಅ. = a × b","name":"ಲ.ಸಾ.ಅ. ಮತ್ತು ಮ.ಸಾ.ಅ.",
  "fsub":"ಮ.ಸಾ.ಅ. = ಸಾಮಾನ್ಯ ಅವಿಭಾಜ್ಯ ಅಪವರ್ತನಗಳ ಗುಣಲಬ್ಧ; ಲ.ಸಾ.ಅ. = ಪ್ರತಿ ಅವಿಭಾಜ್ಯ ಅಪವರ್ತನ, ಅದು ಅತಿ ಹೆಚ್ಚು ಬಾರಿ ಬರುವಷ್ಟು",
  "idea":"ಎರಡೂ ಸಂಖ್ಯೆಗಳನ್ನು ಅವಿಭಾಜ್ಯ ಅಪವರ್ತನಗಳಾಗಿ ಒಡೆಯಿರಿ. ಸಾಮಾನ್ಯವಾದವು ಮಹತ್ತಮ ಸಾಮಾನ್ಯ ಅಪವರ್ತನ ಕೊಡುತ್ತವೆ; ಎಲ್ಲವೂ ಸೇರಿ ಲಘುತಮ ಸಾಮಾನ್ಯ ಅಪವರ್ತ್ಯ ಕೊಡುತ್ತವೆ.",
  "p.a":"ಸಂಖ್ಯೆ a","p.b":"ಸಂಖ್ಯೆ b",
  "ex.bells":"🔔 ಒಟ್ಟಿಗೆ ಬಾರಿಸುವ ಎರಡು ಗಂಟೆಗಳು","ex.sweets":"🍬 ಸಮ ಪೆಟ್ಟಿಗೆಗಳಲ್ಲಿ ಸಿಹಿ","ex.lights":"🚦 ಒಟ್ಟಿಗೆ ಬದಲಾಗುವ ಸಂಚಾರ ದೀಪಗಳು","ex.tiles":"🟫 ಅತಿ ದೊಡ್ಡ ಚೌಕ ಟೈಲ್",
  "bells.u":"ನಿಮಿಷ","sweets.u":"ಸಿಹಿಗಳು","lights.u":"s","tiles.u":"cm",
  "v.fa":"a ಯ ಅವಿಭಾಜ್ಯ ಅಪವರ್ತನಗಳು","v.fb":"b ಯ ಅವಿಭಾಜ್ಯ ಅಪವರ್ತನಗಳು","v.com":"ಸಾಮಾನ್ಯ ಅವಿಭಾಜ್ಯಗಳು","v.H":"ಮ.ಸಾ.ಅ.","v.L":"ಲ.ಸಾ.ಅ.","v.chk":"ಮ.ಸಾ.ಅ. × ಲ.ಸಾ.ಅ. = a × b",
  "t1":"ಅವಿಭಾಜ್ಯ ಅಪವರ್ತನಗಳು: {a} = {fa}, {b} = {fb}. ಸಾಮಾನ್ಯವಾದವು {c}.",
  "t2":"ಮ.ಸಾ.ಅ. = {c} = {H}: ಎರಡನ್ನೂ ಭಾಗಿಸುವ ಅತಿ ದೊಡ್ಡ ಸಂಖ್ಯೆ. ಲ.ಸಾ.ಅ. = {all} = {L}: ಎರಡೂ ಭಾಗಿಸುವ ಅತಿ ಚಿಕ್ಕ ಸಂಖ್ಯೆ.",
  "t3":"ಪರಿಶೀಲಿಸಿ: {H} × {L} = {a} × {b}. ಕೇಳಿ: ಲ.ಸಾ.ಅ. ಯಾವಾಗಲೂ ಮ.ಸಾ.ಅ.ದ ಅಪವರ್ತ್ಯ ಏಕೆ?",
  "t4.bells":"ಗಂಟೆಗಳು {L} {u} ನಂತರ ಮತ್ತೆ ಒಟ್ಟಿಗೆ ಬಾರಿಸುತ್ತವೆ: ಮೊದಲನೆಯದು {ka} ಬಾರಿ, ಎರಡನೆಯದು {kb} ಬಾರಿ ಬಾರಿಸಿರುತ್ತವೆ.",
  "t4.sweets":"{H} ರ ಪೆಟ್ಟಿಗೆಗಳು: ಮೊದಲ ಸಿಹಿಗೆ {na} ಪೆಟ್ಟಿಗೆ, ಎರಡನೆಯದಕ್ಕೆ {nb}, ಏನೂ ಉಳಿಯುವುದಿಲ್ಲ.",
  "t4.lights":"ದೀಪಗಳು ಪ್ರತಿ {L} {u} ಗೆ ಒಟ್ಟಿಗೆ ಬದಲಾಗುತ್ತವೆ. ಕೇಳಿ: ಒಂದು ಗಂಟೆಯಲ್ಲಿ ಎಷ್ಟು ಬಾರಿ?",
  "t4.tiles":"{H} {u} ಟೈಲ್‌ಗಳು ನಿಖರವಾಗಿ ಹೊಂದುತ್ತವೆ: ಒಂದು ಬದಿಗೆ {na}, ಇನ್ನೊಂದಕ್ಕೆ {nb}, ಯಾವುದನ್ನೂ ಕತ್ತರಿಸಬೇಕಿಲ್ಲ.",
  "q1":"ಫಲಕದಲ್ಲಿ: {a} ಮತ್ತು {b} ಯ ಮ.ಸಾ.ಅ. ಮತ್ತು ಲ.ಸಾ.ಅ. ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s1b":"ಮ.ಸಾ.ಅ. = ಸಾಮಾನ್ಯ ಅವಿಭಾಜ್ಯಗಳು = {f} = {H}","s1c":"ಲ.ಸಾ.ಅ. = ಎಲ್ಲಾ ಅವಿಭಾಜ್ಯಗಳು, ಪ್ರತಿಯೊಂದೂ ಅತಿ ಹೆಚ್ಚು ಬಾರಿ = {f} = {L}","a1":"ಮ.ಸಾ.ಅ. = {H}, ಲ.ಸಾ.ಅ. = {L}",
  "q2":"ಎರಡು ಬಸ್‌ಗಳು ಡಿಪೋದಿಂದ ಒಟ್ಟಿಗೆ ಹೊರಡುತ್ತವೆ, ಒಂದು ಪ್ರತಿ {x} ನಿಮಿಷಕ್ಕೆ, ಇನ್ನೊಂದು ಪ್ರತಿ {y} ನಿಮಿಷಕ್ಕೆ. ಎಷ್ಟು ನಿಮಿಷಗಳ ನಂತರ ಮತ್ತೆ ಒಟ್ಟಿಗೆ ಹೊರಡುತ್ತವೆ?",
  "s2b":"ಲ.ಸಾ.ಅ. = {L}","a2":"{L} ನಿಮಿಷಗಳ ನಂತರ",
  "q3":"{x} m ಮತ್ತು {y} m ಹಗ್ಗಗಳನ್ನು ವ್ಯರ್ಥವಿಲ್ಲದೆ ಸಮಾನ, ಸಾಧ್ಯವಾದಷ್ಟು ಉದ್ದದ ತುಂಡುಗಳಾಗಿ ಕತ್ತರಿಸಬೇಕು. ಪ್ರತಿ ತುಂಡಿನ ಉದ್ದ ಎಷ್ಟು?",
  "s3b":"ಮ.ಸಾ.ಅ. = {H}",
  "q4":"ಎರಡು ಸಂಖ್ಯೆಗಳ ಮ.ಸಾ.ಅ. {h}, ಅವುಗಳ ಗುಣಲಬ್ಧ {p}. ಅವುಗಳ ಲ.ಸಾ.ಅ. ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s4a":"ಮ.ಸಾ.ಅ. × ಲ.ಸಾ.ಅ. = ಎರಡು ಸಂಖ್ಯೆಗಳ ಗುಣಲಬ್ಧ","a4":"ಲ.ಸಾ.ಅ. = {L}",
  "c.hcf":"ಮ.ಸಾ.ಅ. = {f} = {v}","c.lcm":"ಲ.ಸಾ.ಅ. = {f} = {v}","c.ansH":"ಅತಿ ದೊಡ್ಡ ಸಮ ಭಾಗ: {v} {u}","c.ansL":"{v} {u} ನಂತರ ಮತ್ತೆ ಒಟ್ಟಿಗೆ",
  "sw.ex.bells":"ಎರಡು ಗಂಟೆಗಳು ಪ್ರತಿ {a} ನಿಮಿಷಕ್ಕೆ ಮತ್ತು ಪ್ರತಿ {b} ನಿಮಿಷಕ್ಕೆ ಬಾರಿಸುತ್ತವೆ. ಈಗ ಅವು ಒಟ್ಟಿಗೆ ಬಾರಿಸುತ್ತಿವೆ. ಮತ್ತೆ ಯಾವಾಗ ಒಟ್ಟಿಗೆ ಬಾರಿಸುತ್ತವೆ?",
  "sw.ex.sweets":"{a} ಟಾಫಿಗಳು ಮತ್ತು {b} ಚಾಕಲೇಟುಗಳನ್ನು ಸಮ ಪೆಟ್ಟಿಗೆಗಳಲ್ಲಿ ತುಂಬಿ; ಪ್ರತಿ ಪೆಟ್ಟಿಗೆಯಲ್ಲಿ ಒಂದೇ ಬಗೆ, ಏನೂ ಉಳಿಯಬಾರದು. ಒಂದು ಪೆಟ್ಟಿಗೆ ಎಷ್ಟು ದೊಡ್ಡದಿರಬಹುದು?",
  "sw.ex.lights":"ಎರಡು ಸಂಚಾರ ದೀಪಗಳು ಪ್ರತಿ {a} ಸೆಕೆಂಡಿಗೆ ಮತ್ತು ಪ್ರತಿ {b} ಸೆಕೆಂಡಿಗೆ ಬದಲಾಗುತ್ತವೆ. ಮತ್ತೆ ಯಾವಾಗ ಒಟ್ಟಿಗೆ ಬದಲಾಗುತ್ತವೆ?",
  "sw.ex.tiles":"ಒಂದು ನೆಲದ ಅಳತೆ {a} cm × {b} cm. ಕತ್ತರಿಸದೆ ಹೊಂದುವ ಅತಿ ದೊಡ್ಡ ಚೌಕ ಟೈಲ್ ಯಾವುದು?",
  "sw.primes":"ಪ್ರತಿ ಸಂಖ್ಯೆಯನ್ನು <b>ಅವಿಭಾಜ್ಯ ಸಂಖ್ಯೆಗಳಾಗಿ</b> ಒಡೆಯಿರಿ (1 ಮತ್ತು ತಮ್ಮಿಂದ ಮಾತ್ರ ಭಾಗವಾಗುವ ಸಂಖ್ಯೆಗಳು: 2, 3, 5, 7…): {a} = {fa}, {b} = {fb}.",
  "sw.primesP":"ಪ್ರತಿ ಸಂಖ್ಯೆಯನ್ನು <b>ಅವಿಭಾಜ್ಯ ಸಂಖ್ಯೆಗಳಾಗಿ</b> ಒಡೆಯಿರಿ (1 ಮತ್ತು ತಮ್ಮಿಂದ ಮಾತ್ರ ಭಾಗವಾಗುವ ಸಂಖ್ಯೆಗಳು: 2, 3, 5, 7…): {a} = {fa}, {b} = {fb}. (2³ ಎಂದರೆ 2 × 2 × 2.)",
  "sw.hcf":"<b>ಮ.ಸಾ.ಅ.</b> (ಮಹತ್ತಮ ಸಾಮಾನ್ಯ ಅಪವರ್ತನ, ಎರಡನ್ನೂ ಭಾಗಿಸುವ ಅತಿ ದೊಡ್ಡ ಸಂಖ್ಯೆ): ಸಾಮಾನ್ಯ ಅವಿಭಾಜ್ಯ ಸಂಖ್ಯೆಗಳನ್ನು ಗುಣಿಸಿ = <b>{H}</b>.",
  "sw.hcfList":"<b>ಮ.ಸಾ.ಅ.</b> (ಮಹತ್ತಮ ಸಾಮಾನ್ಯ ಅಪವರ್ತನ, ಎರಡನ್ನೂ ಭಾಗಿಸುವ ಅತಿ ದೊಡ್ಡ ಸಂಖ್ಯೆ): ಸಾಮಾನ್ಯ ಅವಿಭಾಜ್ಯ ಸಂಖ್ಯೆಗಳನ್ನು ಗುಣಿಸಿ, {c} = <b>{H}</b>.",
  "sw.hcf1":"ಇವುಗಳಿಗೆ ಸಾಮಾನ್ಯ ಅವಿಭಾಜ್ಯ ಸಂಖ್ಯೆ ಇಲ್ಲ, ಆದ್ದರಿಂದ <b>ಮ.ಸಾ.ಅ.</b> (ಮಹತ್ತಮ ಸಾಮಾನ್ಯ ಅಪವರ್ತನ) <b>1</b>.",
  "sw.lcm":"<b>ಲ.ಸಾ.ಅ.</b> (ಲಘುತಮ ಸಾಮಾನ್ಯ ಅಪವರ್ತ್ಯ, ಎರಡೂ ಸರಿಯಾಗಿ ಭಾಗಿಸುವ ಅತಿ ಚಿಕ್ಕ ಸಂಖ್ಯೆ): ಪ್ರತಿ ಅವಿಭಾಜ್ಯ ಸಂಖ್ಯೆಯನ್ನು, ಯಾವ ಸಂಖ್ಯೆಯಲ್ಲಿ ಹೆಚ್ಚು ಬಾರಿ ಬರುತ್ತದೋ ಅಷ್ಟು ಬಾರಿ ತೆಗೆದುಕೊಳ್ಳಿ: {all} = <b>{L}</b>.",
  "sw.time1":"{n} ಬಾರಿ",
  "sw.timeN":"{n} ಬಾರಿ",
  "sw.box1":"{n} ಪೆಟ್ಟಿಗೆ",
  "sw.boxN":"{n} ಪೆಟ್ಟಿಗೆಗಳು",
  "sw.tile1":"{n} ಟೈಲ್",
  "sw.tileN":"{n} ಟೈಲ್‌ಗಳು",
  "sw.soBells":"ಆದ್ದರಿಂದ: <b>{L} ನಿಮಿಷಗಳ</b> ನಂತರ ಮತ್ತೆ ಒಟ್ಟಿಗೆ ಬಾರಿಸುತ್ತವೆ (ಗಂಟೆ 1 {ka} ಬಾರಿಸುತ್ತದೆ, ಗಂಟೆ 2 {kb} ಬಾರಿಸುತ್ತದೆ).",
  "sw.soLights":"ಆದ್ದರಿಂದ: ಪ್ರತಿ <b>{L} ಸೆಕೆಂಡಿಗೆ</b> ಒಟ್ಟಿಗೆ ಬದಲಾಗುತ್ತವೆ.",
  "sw.soSweets":"ಆದ್ದರಿಂದ: ಪ್ರತಿ ಪೆಟ್ಟಿಗೆಯಲ್ಲಿ <b>{H}</b>; ಟಾಫಿಗಳಿಗೆ {na}, ಚಾಕಲೇಟುಗಳಿಗೆ {nb}.",
  "sw.soTiles":"ಆದ್ದರಿಂದ: <b>{H} cm</b> ಟೈಲ್‌ಗಳು; ಒಂದು ಬದಿಗೆ {na}, ಇನ್ನೊಂದು ಬದಿಗೆ {nb}.",
  "sw.soTilesTiny":"ಆದ್ದರಿಂದ: <b>{H} cm</b> ಟೈಲ್‌ಗಳು; ಒಂದು ಬದಿಗೆ {na}, ಇನ್ನೊಂದು ಬದಿಗೆ {nb}. (ತುಂಬಾ ಚಿಕ್ಕ ಟೈಲ್‌ಗಳು: ಬಾಹುಗಳಿಗೆ ಸಾಮಾನ್ಯ ಅಪವರ್ತನ ಇಲ್ಲ.)",
  "sw.tryEq":"ಪ್ರಯತ್ನಿಸಿ: ಎರಡೂ ಸಂಖ್ಯೆಗಳು ಸಮ, ಆದ್ದರಿಂದ ಮ.ಸಾ.ಅ. = ಲ.ಸಾ.ಅ. ಅವನ್ನು ಬೇರ್ಪಡಿಸಲು ಒಂದು ಸ್ಲೈಡರ್ ಸರಿಸಿ.",
  "sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಒಂದು ಸಂಖ್ಯೆಯನ್ನು ಇನ್ನೊಂದರ ಅಪವರ್ತ್ಯವಾಗಿಸಿ (6 ಮತ್ತು 12 ರಂತೆ). ಆಗ ಮ.ಸಾ.ಅ. ಚಿಕ್ಕ ಸಂಖ್ಯೆ, ಲ.ಸಾ.ಅ. ದೊಡ್ಡ ಸಂಖ್ಯೆ ಆಗುತ್ತದೆ."
 }
},
// words a teacher may type: law = the topic, ex.<id> = each example; lhw = route boost (lcm/hcf words in every language)
kw:{
  en:{law:["lcm","hcf","gcd","gcf","l.c.m","h.c.f","highest common factor","lowest common multiple","least common multiple","greatest common divisor","greatest common factor","prime factor","factor tree"],
    ex:{bells:["bells","ring together","bell rings"],sweets:["sweets","laddoo","barfi","equal boxes","packets"],lights:["traffic light","signals"],tiles:["square tile","largest tile","biggest tile"]},
    param:{a:["first"],b:["second"]},
    lhw:["lcm","hcf","gcd","gcf","l.c.m","h.c.f","highest common factor","lowest common multiple","least common multiple","greatest common","together again","largest square tile","equal boxes","factor tree"]},
  es:{law:["m.c.m","m.c.d","mínimo común múltiplo","máximo común divisor","factores primos","árbol de factores"],
    ex:{bells:["campana"],sweets:["dulces","caramelos","cajas iguales"],lights:["semáforo"],tiles:["baldosa","losa"]},
    param:{a:["primer"],b:["segundo"]},
    lhw:["m.c.m","m.c.d","mínimo común múltiplo","máximo común divisor","juntas otra vez","juntos otra vez","de nuevo juntas","cajas iguales"]},
  hi:{law:["ल.स.प","म.स.प","लघुत्तम समापवर्त्य","महत्तम समापवर्तक","अभाज्य गुणनखंड","गुणनखंड वृक्ष"],
    ex:{bells:["घंटियाँ","घंटी"],sweets:["मिठाई","लड्डू","बर्फी","डिब्बे"],lights:["ट्रैफ़िक लाइट","ट्रैफिक लाइट","सिग्नल"],tiles:["टाइल"]},
    param:{a:["पहली संख्या"],b:["दूसरी संख्या"]},
    lhw:["ल.स.प","म.स.प","लघुत्तम समापवर्त्य","महत्तम समापवर्तक","फिर एक साथ","बराबर डिब्बों"]},
  te:{law:["క.సా.గు","గ.సా.భా","కనిష్ఠ సామాన్య గుణిజ","గరిష్ఠ సామాన్య భాజక","ప్రధాన కారణాంక"],
    ex:{bells:["గంటలు","గంట మోగ"],sweets:["లడ్డూ","బర్ఫీ","స్వీట్లు","పెట్టెల్లో"],lights:["ట్రాఫిక్ దీపా","ట్రాఫిక్ లైట్","సిగ్నల్"],tiles:["టైల్"]},
    param:{a:["మొదటి సంఖ్య"],b:["రెండో సంఖ్య"]},
    lhw:["క.సా.గు","గ.సా.భా","కనిష్ఠ సామాన్య గుణిజ","గరిష్ఠ సామాన్య భాజక","మళ్లీ కలిసి","సమాన పెట్టె"]},
  ta:{law:["மீ.சி.ம","மீ.பெ.கா","மீச்சிறு பொது மடங்கு","மீப்பெரு பொதுக் காரணி","பகா காரணி"],
    ex:{bells:["மணிகள்","மணி ஒலி"],sweets:["இனிப்பு","லட்டு","பெட்டிகள்"],lights:["போக்குவரத்து விளக்கு","சிக்னல்"],tiles:["ஓடு","டைல்"]},
    param:{a:["முதல் எண்"],b:["இரண்டாம் எண்"]},
    lhw:["மீ.சி.ம","மீ.பெ.கா","மீச்சிறு பொது மடங்கு","மீப்பெரு பொதுக் காரணி","மீண்டும் ஒன்றாக","சம பெட்டி"]},
  kn:{law:["ಲ.ಸಾ.ಅ","ಮ.ಸಾ.ಅ","ಲಘುತಮ ಸಾಮಾನ್ಯ ಅಪವರ್ತ್ಯ","ಮಹತ್ತಮ ಸಾಮಾನ್ಯ ಅಪವರ್ತನ","ಅವಿಭಾಜ್ಯ ಅಪವರ್ತನ"],
    ex:{bells:["ಗಂಟೆಗಳು","ಬಾರಿಸು"],sweets:["ಸಿಹಿ","ಲಡ್ಡು","ಬರ್ಫಿ","ಪೆಟ್ಟಿಗೆ"],lights:["ಸಂಚಾರ ದೀಪ","ಟ್ರಾಫಿಕ್ ಲೈಟ್","ಸಿಗ್ನಲ್"],tiles:["ಟೈಲ್"]},
    param:{a:["ಮೊದಲ ಸಂಖ್ಯೆ"],b:["ಎರಡನೇ ಸಂಖ್ಯೆ"]},
    lhw:["ಲ.ಸಾ.ಅ","ಮ.ಸಾ.ಅ","ಲಘುತಮ ಸಾಮಾನ್ಯ ಅಪವರ್ತ್ಯ","ಮಹತ್ತಮ ಸಾಮಾನ್ಯ ಅಪವರ್ತನ","ಮತ್ತೆ ಒಟ್ಟಿಗೆ","ಸಮ ಪೆಟ್ಟಿಗೆ"]}
}
});
})(window.TB);
