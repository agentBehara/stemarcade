// Special Series (Σn, Σn², Σn³) and the AM–GM Inequality — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points,
// problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='series', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const SER=['Σk','Σk²','Σk³','AM–GM'];
const mi=v=>Math.max(0,SER.indexOf(v));   // any unknown choice → Σk
const num=(v,d,lo,hi)=>clamp(isFinite(+v)&&v!==''&&v!=null?+v:d,lo,hi);
const LOOK={cans:{c:['#e53935','#fbc02d','#43a047','#1e88e5','#8e24aa']},tiles:{c:['#d7ccc8','#a1887f']},blocks:{c:['#ef5350','#ffa726','#ffee58','#66bb6a','#42a5f5','#ab47bc']},field:{c:['#7cb342']}};
const has=(q,l)=>(l||[]).some(w=>q.includes(w));
TB.topic({
id:ID, subj:'math', ord:104, short:"Σk = n(n + 1)/2",
hint:[],
// special-series and AM–GM words (any language) beat Arithmetic Progressions' "cans/stack", Squares' "tiles" and Geometric Progressions' "geometric"
route:[{re:'σ\\s*[kn]|∑|\\b1\\s*[²³]\\s*\\+\\s*2\\s*[²³]|\\b1\\s*\\+\\s*2\\s*\\+\\s*3\\s*\\+|n\\s*\\(\\s*n\\s*\\+\\s*1\\s*\\)',kw:'sw',s:16}],
formula:'Σk = n(n + 1)/2 · Σk² = n(n + 1)(2n + 1)/6 · Σk³ = [n(n + 1)/2]² · (a + b)/2 ≥ √(ab)',
params:{ s:{l:'p.s',choice:SER}, n:{l:'p.n',u:'',min:1,max:30,step:1}, a:{l:'p.a',u:'',min:0.5,max:100,step:0.5}, b:{l:'p.b',u:'',min:0.5,max:100,step:0.5} },
examples:[
  {id:'cans',set:{s:SER[0],n:6,a:4,b:16}},
  {id:'tiles',set:{s:SER[1],n:5,a:4,b:16}},
  {id:'blocks',set:{s:SER[2],n:4,a:4,b:16}},
  {id:'field',set:{s:SER[3],n:5,a:4,b:16}}
],
calc(p){ const n=Math.round(num(p.n,5,1,30)), a=num(p.a,4,0.5,100), b=num(p.b,16,0.5,100);
  const S1=n*(n+1)/2, S2=n*(n+1)*(2*n+1)/6, S3=S1*S1, am=(a+b)/2, gm=Math.sqrt(a*b);
  return {m:mi(p.s),n,a,b,S1,S2,S3,am,gm}; },
vals(p,r,ex){ const N=[tx('p.n'),fmt(r.n)];
  if(r.m===0) return [N,['1 + 2 + … + n',fmt(r.S1)],['n(n + 1)/2',`${r.n} × ${r.n+1} ÷ 2`]];
  if(r.m===1) return [N,['1² + 2² + … + n²',fmt(r.S2)],['n(n + 1)(2n + 1)/6',`${r.n} × ${r.n+1} × ${2*r.n+1} ÷ 6`],[tx('v.small'),fmt(r.n*r.n)]];
  if(r.m===2) return [N,['1 + 2 + … + n',fmt(r.S1)],['1³ + 2³ + … + n³',fmt(r.S3)],['(1 + 2 + … + n)²',fmt(r.S1)+'² = '+fmt(r.S3)]];
  return [['a, b',fmt(r.a)+', '+fmt(r.b)],[tx('v.am'),fmt(r.am)],[tx('v.gm'),fmt(r.gm)],['AM − GM',fmt(r.am-r.gm)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const n=r.n, m=n+1, k=2*n+1, out=[], S=(k,v)=>tx('sw.'+k,v), ch=x=>n<=4?[...Array(n)].map((_,i)=>x(i+1)).join(' + '):`${x(1)} + ${x(2)} + … + ${x(n)}`;
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  if(r.m===3){ const w={a:fmt(r.a),b:fmt(r.b),am:fmt(r.am),gm:fmt(r.gm),ab:fmt(r.a*r.b),f4:fmt(4*r.gm),f2:fmt(2*(r.a+r.b))}, same=r.am-r.gm<1e-9;
    out.push(S('farm',w));
    out.push(S('amgm'));
    out.push(S('amCalc',w)+' '+S(same?'amEq':'amBig'));
    out.push(S(same?'sq':'less',w));
    out.push(S('tryAm')); return out; }
  out.push(S({cans:'cans',tiles:'tiles',blocks:'blocks',field:'field'}[ex.id],{n})+' '+S('slow'));
  const w={n,m,k,S1:fmt(r.S1),S2:fmt(r.S2),S3:fmt(r.S3),nn:n*n};
  if(r.m===0){ out.push(S(n>1?'pairs':'oneRow',w));
    out.push(S('sum1',Object.assign({ch:ch(i=>i)},w))); }
  else if(r.m===1){ out.push(S('sq1'));
    out.push(S('sum2',Object.assign({ch:ch(i=>i+'²')},w))+(ex.id==='tiles'&&n>1?' '+S('more',w):'')); }
  else { out.push(S('cube1'));
    out.push(S('sum3',Object.assign({ch:ch(i=>i+'³')},w))); }
  out.push(S(['tryN','trySq','tryCube'][r.m]));
  return out; },
talk(p,r,ex){ const o={n:r.n,m:r.n+1,k:2*r.n+1,S:fmt([r.S1,r.S2,r.S3,0][r.m]),T:fmt(r.S1),q:fmt(r.n*r.n),a:fmt(r.a),b:fmt(r.b),am:fmt(r.am),gm:fmt(r.gm),pg:fmt(4*r.gm),pr:fmt(2*(r.a+r.b))};
  return [tx('t1.'+r.m,o),tx('t2.'+r.m,o),tx('t3.'+r.m,o),tx('t4.'+r.m,o)]; },
draw(c,W,H,p,r,t,ex){
  const fin=t>=999, tt=fin?0:t, id=LOOK[ex.id]?ex.id:'cans', n=r.n;
  if(id==='field') sky(c,W,H,THEME.sky2,THEME.sky); else sky(c,W,H);
  c.save();
  const L=x=>c.fillStyle=x;
  if(r.m===0){   // rows of n, n − 1, … 1 cans (a triangular number)
    const d=Math.min(46,480/n,400/n), base=490, rs=fin?n:clamp(Math.ceil(n*((tt%7)/4)),1,n), col=LOOK[id].c||LOOK.cans.c;
    L('rgba(141,110,99,0.85)'); c.fillRect(30,base,520,12);
    let cnt=0;
    for(let i=0;i<rs;i++){ const k=n-i, x0=290-k*d/2, y=base-(i+1)*d; cnt+=k; L(col[i%col.length]);
      for(let j=0;j<k;j++){ rr(c,x0+j*d+d*0.07,y+d*0.04,d*0.86,d*0.94,Math.min(6,d*0.18)); c.fill(); }
      if(d>=14){ L('rgba(255,255,255,0.35)'); for(let j=0;j<k;j++) c.fillRect(x0+j*d+d*0.07,y+d*0.3,d*0.86,d*0.22); L(col[i%col.length]); } }
    label(c,'n = '+n,290,base+34,THEME.gold,15);
    label(c,'1 + 2 + … = '+fmt(cnt)+' '+tx('c.cans'),290,Math.max(70,base-rs*d-26),THEME.ink,16);
    readout(c,['Σk = 1 + 2 + … + '+n,'= n(n + 1)/2','= '+n+' × '+(n+1)+' ÷ 2','= '+fmt(r.S1)],590,80);
  } else if(r.m===1){   // all k × k squares on an n × n floor
    const G=400, x0=90, y0=80, u=G/n, col=id==='tiles'?LOOK.tiles.c:['rgba(120,144,156,0.35)','rgba(120,144,156,0.18)'];
    for(let i=0;i<n;i++) for(let j=0;j<n;j++){ L(col[(i+j)%2]); c.fillRect(x0+i*u,y0+j*u,u,u); }
    c.strokeStyle=THEME.grid.replace('0.06','0.3'); c.lineWidth=1; c.beginPath(); for(let i=0;i<=n;i++){ c.moveTo(x0+i*u,y0); c.lineTo(x0+i*u,y0+G); c.moveTo(x0,y0+i*u); c.lineTo(x0+G,y0+i*u); } c.stroke();
    const k=fin?n:1+Math.floor(tt/1.6)%n, f=n-k+1, np=f*f, at=fin?0:Math.floor(tt*4)%np, ix=at%f, iy=Math.floor(at/f);
    c.strokeStyle=THEME.force; c.lineWidth=4; c.strokeRect(x0+ix*u+2,y0+iy*u+2,k*u-4,k*u-4);
    label(c,k+' × '+k+': ('+n+' − '+k+' + 1)² = '+fmt(np),290,y0+G+30,THEME.force,15);
    const lines=['Σk² = 1² + 2² + … + '+n+'²']; for(let j=1;j<=Math.min(n,3);j++) lines.push(j+' × '+j+': '+fmt((n-j+1)*(n-j+1))); if(n>4) lines.push('…'); if(n>3) lines.push(n+' × '+n+': 1');
    lines.push('= '+n+' × '+(n+1)+' × '+(2*n+1)+' ÷ 6 = '+fmt(r.S2)); readout(c,lines,590,80);
    label(c,fmt(r.S2)+' '+tx('c.sq'),760,lines.length*24+130,THEME.gold,16);
  } else if(r.m===2){   // a square of side Tₙ cut into L-shaped strips of k³ unit squares
    const G=400, x0=90, y0=80, T=r.S1, u=G/T, kk=fin?n:1+Math.floor(tt/0.9)%n, col=LOOK.blocks.c;
    c.strokeStyle=THEME.muted; c.lineWidth=2; c.strokeRect(x0,y0,G,G);
    for(let k=1;k<=kk;k++){ const a=(k-1)*k/2*u, b=k*(k+1)/2*u; L(col[(k-1)%col.length]); c.globalAlpha=0.8;
      c.fillRect(x0+a,y0,b-a,b); c.fillRect(x0,y0+a,a,b-a); c.globalAlpha=1;
      c.strokeStyle=THEME.ink; c.lineWidth=1.5; c.beginPath(); c.moveTo(x0+b,y0); c.lineTo(x0+b,y0+b); c.lineTo(x0,y0+b); c.stroke();
      if(k*u>=30){ c.font='800 '+Math.round(clamp(k*u*0.35,11,22))+'px '+CF; c.textAlign='center'; c.textBaseline='middle'; L('#1e2240'); c.fillText(k+'³',x0+(a+b)/2,y0+(a+b)/2); } }
    if(T<=60){ c.strokeStyle='rgba(30,34,64,0.18)'; c.lineWidth=1; c.beginPath(); for(let i=1;i<T;i++){ c.moveTo(x0+i*u,y0); c.lineTo(x0+i*u,y0+G); c.moveTo(x0,y0+i*u); c.lineTo(x0+G,y0+i*u); } c.stroke(); }
    label(c,'1 + 2 + … + '+n+' = '+fmt(T),x0+G/2,y0-22,THEME.gold,15);
    label(c,'1³ + … + '+kk+'³ = '+fmt(Math.pow(kk*(kk+1)/2,2))+' '+tx('c.blocks'),x0+G/2,y0+G+30,THEME.ink,15);
    readout(c,['Σk³ = 1³ + 2³ + … + '+n+'³','= (1 + 2 + … + '+n+')²','= '+fmt(T)+'² = '+fmt(r.S3)],590,80);
  } else {   // semicircle on a + b: radius = AM, half-chord at the joint = GM
    const sc=460/(r.a+r.b), x0=70, by=440, R=230, ox=x0+R, dx=x0+r.a*sc, h=r.gm*sc, sw=fin?Math.PI:Math.min(Math.PI,((tt%7)/2.2)*Math.PI);
    L(id==='field'?'rgba(124,179,66,0.35)':'rgba(120,144,156,0.2)'); c.fillRect(30,by,530,60);
    c.strokeStyle=THEME.muted; c.lineWidth=3; c.beginPath(); c.arc(ox,by,R,Math.PI,Math.PI+sw); c.stroke();
    c.lineWidth=6; c.strokeStyle=THEME.fric; c.beginPath(); c.moveTo(x0,by); c.lineTo(dx,by); c.stroke(); c.strokeStyle=THEME.good; c.beginPath(); c.moveTo(dx,by); c.lineTo(x0+2*R,by); c.stroke();
    const g=fin?1:clamp(((tt%7)-2.2)/1.5,0,1);
    c.lineWidth=4; c.strokeStyle=THEME.gold; c.beginPath(); c.moveTo(ox,by); c.lineTo(ox,by-R*g); c.stroke();
    c.strokeStyle=THEME.vel; c.beginPath(); c.moveTo(dx,by); c.lineTo(dx,by-h*g); c.stroke();
    label(c,'a = '+fmt(r.a),clamp((x0+dx)/2,60,520),by+24,THEME.fric,14); label(c,'b = '+fmt(r.b),clamp((dx+x0+2*R)/2,80,540),by+50,THEME.good,14);
    label(c,'AM = '+fmt(r.am),ox+(dx>ox?-70:70),by-R-18,THEME.gold,15); label(c,'GM = '+fmt(r.gm),dx+(dx>ox?70:-70),by-h*g/2,THEME.vel,15);
    readout(c,['AM = (a + b)/2 = '+fmt(r.am),'GM = √(ab) = '+fmt(r.gm),'AM − GM = '+fmt(r.am-r.gm)+(r.am-r.gm<1e-9?'  (a = b)':'  > 0')],590,70);
    const s2=Math.min(150/Math.max(r.a,r.b,r.gm),150/Math.max(r.a,r.b)), rw=r.a*s2, rh=r.b*s2, sq=r.gm*s2, yb=470;
    L(id==='field'?'rgba(124,179,66,0.55)':'rgba(66,165,245,0.4)'); c.fillRect(610,yb-rh,rw,rh); c.fillRect(780,yb-sq,sq,sq);
    c.strokeStyle=THEME.ink; c.lineWidth=2; c.strokeRect(610,yb-rh,rw,rh); c.strokeRect(780,yb-sq,sq,sq);
    label(c,tx('c.rect')+' '+fmt(2*(r.a+r.b)),680,yb+24,THEME.fric,13); label(c,tx('c.square')+' '+fmt(4*r.gm),860,yb+50,THEME.vel,13);
    label(c,tx('c.same'),775,yb-170,THEME.muted,13);
  }
  label(c,exName(this,ex),300,30,THEME.ink,16);
  c.restore();
},
problems(p,r,ex){
  const o={n:r.n,a:fmt(r.a),b:fmt(r.b)}; let cur;
  if(r.m===0) cur={steps:['Σk = n(n + 1)/2',`= ${r.n} × ${r.n+1} ÷ 2 = ${fmt(r.S1)}`],ans:fmt(r.S1)};
  else if(r.m===1) cur={steps:['Σk² = n(n + 1)(2n + 1)/6',`= ${r.n} × ${r.n+1} × ${2*r.n+1} ÷ 6 = ${fmt(r.S2)}`],ans:fmt(r.S2)};
  else if(r.m===2) cur={steps:[`1 + 2 + … + ${r.n} = ${fmt(r.S1)}`,`Σk³ = [n(n + 1)/2]² = ${fmt(r.S1)}² = ${fmt(r.S3)}`],ans:fmt(r.S3)};
  else cur={steps:[`AM = (${fmt(r.a)} + ${fmt(r.b)}) ÷ 2 = ${fmt(r.am)}`,`GM = √(${fmt(r.a)} × ${fmt(r.b)}) = ${fmt(r.gm)}`,`AM − GM = ${fmt(r.am-r.gm)} ≥ 0`],ans:`AM = ${fmt(r.am)}, GM = ${fmt(r.gm)}`};
  cur.from=true; cur.q=tx('q1.'+r.m,o);
  const n2=rint(4,12), S2=n2*(n2+1)*(2*n2+1)/6;
  const q2={q:tx('q2',{n:n2}),steps:[tx('s2a',{n:n2}),`Σk² = ${n2} × ${n2+1} × ${2*n2+1} ÷ 6 = ${S2}`],ans:String(S2)};
  const n3=rint(5,20), A3=n3*(n3+1)*(2*n3+1)/6, B3=n3*(n3+1)/2;
  const q3={q:tx('q3',{n:n3,m:n3+1}),steps:[tx('s3a'),`Σk² = ${A3},  Σk = ${B3}`,`${A3} + ${B3} = ${A3+B3}  (= n(n + 1)(n + 2)/3)`],ans:String(A3+B3)};
  const [a4,b4]=pick([[4,16],[1,9],[2,8],[9,25],[8,18],[4,36],[3,27],[2,18],[16,64],[5,45]]), A=(a4+b4)/2, G=Math.sqrt(a4*b4), d=(b4-a4)/2;
  const q4={q:tx('q4',{A,G}),steps:[tx('s4a',{A,G,s:a4+b4,p:a4*b4}),`x² − ${a4+b4}x + ${a4*b4} = 0  ⇒  x = ${A} ± √(${A*A} − ${G*G}) = ${A} ± ${d}`],ans:`${a4}, ${b4}`};
  return [cur,q2,q3,q4]; },
// the series comes from the words (squares, cubes, AM/GM); "5 × 5", "first 20", "1 + 2 + … + 20" → n; "AM of 4 and 16" → a, b
pickEx(x){ const K=this.KW||{}, q=x.q, E=this.examples;
  if(has(q,K.mg)) return E[3]; if(/[³]/.test(q)||has(q,K.cu)) return E[2]; if(/[²]/.test(q)||has(q,K.sq)) return E[1]; if(has(q,K.na)) return E[0]; return null; },
parse(q,nums,setP,x){ const m=mi(x.p.s), raw=x.raw.toLowerCase();
  if(m===3){ const f=nums.filter(n=>n.kind!=='used'); if(f[0]){ setP('a',f[0].v); f[0].kind='used'; } if(f[1]){ setP('b',f[1].v); f[1].kind='used'; } return; }
  const g=raw.match(/(\d+)\s*[×x*]\s*(\d+)/); let n=null;
  if(g) n=Math.max(+g[1],+g[2]); else { const v=nums.map(k=>k.v).filter(v=>v>=1&&v<=1000&&Math.round(v)===v); if(v.length) n=Math.max(...v); }
  if(n!=null){ setP('n',n); nums.forEach(k=>{ if(k.v>=1&&Math.round(k.v)===k.v) k.kind='used'; }); } },
tests:[
  ["en","cans stacked in a pyramid in a shop: 1 can on top, 8 rows, how many cans?","cans",{"s":"Σk","n":8}],
  ["en","how many squares of all sizes are there on a 5 × 5 tiled floor?","tiles",{"s":"Σk²","n":5}],
  ["en","toy blocks: sum of cubes 1³ + 2³ + … + 6³","blocks",{"s":"Σk³","n":6}],
  ["en","fencing a field 4 m by 16 m: arithmetic mean and geometric mean of the sides, AM–GM","field",{"s":"AM–GM","a":4,"b":16}],
  ["en","sum of the squares of the first 10 natural numbers","tiles",{"s":"Σk²","n":10}],
  ["en","sum of the first 20 natural numbers","cans",{"s":"Σk","n":20}],
  ["es","suma de los cuadrados de los primeros 12 números naturales","tiles",{"s":"Σk²","n":12}],
  ["es","media aritmética y media geométrica de 9 y 25","field",{"s":"AM–GM","a":9,"b":25}],
  ["hi","पहली 20 प्राकृत संख्याओं का योग","cans",{"s":"Σk","n":20}],
  ["hi","4 और 16 का समांतर माध्य और गुणोत्तर माध्य","field",{"s":"AM–GM","a":4,"b":16}],
  ["te","మొదటి 8 సహజ సంఖ్యల ఘనాల మొత్తం","blocks",{"s":"Σk³","n":8}],
  ["ta","8 × 8 ஓடுகள் பதித்த தரையில் எத்தனை சதுரங்கள் உள்ளன","tiles",{"s":"Σk²","n":8}],
  ["kn","ಮೊದಲ 15 ಸ್ವಾಭಾವಿಕ ಸಂಖ್ಯೆಗಳ ವರ್ಗಗಳ ಮೊತ್ತ","tiles",{"s":"Σk²","n":15}]
],
i18n:{
 en:{
   "sw.farm":"A farmer fences a rectangle field {a} m by {b} m. A square field with the same area would have side √({a} × {b}).","sw.amgm":"For two positive numbers, the <b>average</b> (AM, add and halve) is never less than the <b>geometric mean</b> (GM, multiply and take the square root). They are equal only when the numbers are equal.","sw.amCalc":"AM = ({a} + {b}) ÷ 2 = <b>{am}</b>; GM = √({ab}) = <b>{gm}</b>.","sw.amEq":"Equal, because a = b.","sw.amBig":"AM is bigger.","sw.sq":"The field is already a square: {f4} m of fence.","sw.less":"So the square needs less fence: {f4} m instead of {f2} m.","sw.tryAm":"Try it: make a and b equal and watch AM and GM become the same.","sw.cans":"Cans are stacked in rows of 1, 2, 3 … up to {n}.","sw.tiles":"A floor is a grid {n} by {n} tiles. How many squares of every size can you find?","sw.blocks":"Toy block towers: 1 block, then 2 × 2 × 2, then 3 × 3 × 3 … up to {n} × {n} × {n}.","sw.field":"We add up a special list of {n} numbers.","sw.slow":"Adding them one by one is slow, so we use a shortcut formula.","sw.pairs":"Write 1 + 2 + … + {n} forwards and backwards: each of the {n} pairs adds up to {m}. That is twice the sum.","sw.oneRow":"With just one row there is nothing to add, but the shortcut still works.","sw.sum1":"{ch} = {n} × {m} ÷ 2 = <b>{S1}</b>.","sw.sq1":"Sum of squares (a number times itself): there is a shortcut, n × (n + 1) × (2n + 1) ÷ 6.","sw.sum2":"{ch} = {n} × {m} × {k} ÷ 6 = <b>{S2}</b>.","sw.more":"That is far more than the {nn} small tiles.","sw.cube1":"Sum of cubes: amazingly, it equals (1 + 2 + … + n) squared.","sw.sum3":"1 + 2 + … + {n} = {S1}, so {ch} = {S1} × {S1} = <b>{S3}</b>.","sw.tryN":"Try it: add one to n and check that the total grows by exactly the new number.","sw.trySq":"Try it: add one to n and check that the total grows by exactly the new square.","sw.tryCube":"Try it: add one to n and check that the total grows by exactly the new cube.",
  "name":"Sequences: AM–GM Inequality & Special Series (Σn, Σn², Σn³)",
  "fsub":"sums of the first n natural numbers, of their squares and of their cubes; for positive a and b the arithmetic mean is never less than the geometric mean",
  "idea":"Adding 1 + 2 + … + n, the squares or the cubes one by one is slow: each sum has a short formula. And for two positive numbers the AM (a + b)/2 is always at least the GM √(ab); they are equal only when a = b.",
  "p.s":"series","p.n":"number of terms n","p.a":"number a","p.b":"number b",
  "ex.cans":"🥫 Cans stacked in a shop","ex.tiles":"🔲 Squares on a tiled floor","ex.blocks":"🧊 Cube towers of toy blocks","ex.field":"🌾 Fencing a field: AM vs GM",
  "v.small":"small squares n²","v.am":"arithmetic mean (AM)","v.gm":"geometric mean (GM)",
  "t1.0":"Rows of 1, 2, 3 … {n}: 1 + 2 + … + {n} = {n} × {m} ÷ 2 = {S}.",
  "t2.0":"Why: write the sum forwards and backwards. Each of the {n} pairs adds to {m}, so twice the sum is {n} × {m}.",
  "t3.0":"Ask: a shopkeeper has {S} cans. How many rows make a full pyramid? (n(n + 1)/2 = {S} gives n = {n}.)",
  "t4.0":"1, 3, 6, 10, 15 … are the triangular numbers: cans, bowling pins and snooker balls are racked in these shapes.",
  "t1.1":"1² + 2² + … + {n}² = {n} × {m} × {k} ÷ 6 = {S}.",
  "t2.1":"Why: on an {n} × {n} grid there are {n}² squares of size 1, ({n} − 1)² of size 2 … and just 1 of size {n}. Their total is Σk².",
  "t3.1":"Ask: how many squares of every size are on the {n} × {n} floor? (Not just {q}: there are {S}.)",
  "t4.1":"Puzzle books ask the same question: an 8 × 8 chessboard has 204 squares, not 64.",
  "t1.2":"1³ + 2³ + … + {n}³ = {S}, the same as {T}², where {T} = 1 + 2 + … + {n}.",
  "t2.2":"Why: the big square of side {T} splits into L-shaped strips, and strip k holds exactly k³ unit squares.",
  "t3.2":"Ask: towers of 1, 8, 27 … toy blocks, up to {n}³. How many blocks in all? ({S}, which is {T}².)",
  "t4.2":"The sum of the first n cubes is always a perfect square: the square of the n-th triangular number.",
  "t1.3":"a = {a}, b = {b}: AM = ({a} + {b}) ÷ 2 = {am} and GM = √({a} × {b}) = {gm}.",
  "t2.3":"Why: in the semicircle on a + b, the radius is the AM and the half-chord at the joint is the GM. A half-chord is never longer than the radius, so AM ≥ GM.",
  "t3.3":"Ask: a plot is {a} m × {b} m. A square plot with the same area has side {gm} m. Which needs less fence? (The square: {pg} m, not {pr} m.)",
  "t4.3":"For a fixed perimeter the square has the largest area. AM ≥ GM is a quick tool for such best-shape questions.",
  "q1.0":"On the board: find 1 + 2 + 3 + … + {n}.",
  "q1.1":"On the board: find 1² + 2² + 3² + … + {n}².",
  "q1.2":"On the board: find 1³ + 2³ + … + {n}³ and check that it equals (1 + 2 + … + {n})².",
  "q1.3":"On the board: find the AM and the GM of {a} and {b}, and check that AM ≥ GM.",
  "q2":"A square floor has {n} × {n} tiles. How many squares of all sizes can you find on it?",
  "s2a":"A k × k square fits in ({n} − k + 1)² places, so the count is {n}² + ({n} − 1)² + … + 1².",
  "q3":"Find the sum 1·2 + 2·3 + 3·4 + … + {n}·{m}.",
  "s3a":"Each term is k(k + 1) = k² + k, so the sum is Σk² + Σk.",
  "q4":"The AM of two positive numbers is {A} and their GM is {G}. Find the numbers.",
  "s4a":"a + b = 2 × {A} = {s} and ab = {G}² = {p}, so a and b are the roots of x² − (a + b)x + ab = 0.",
  "c.cans":"cans","c.sq":"squares","c.blocks":"blocks","c.rect":"rectangle, fence","c.square":"square, fence","c.same":"same area"
 },
 es:{
   "sw.farm":"Un agricultor cerca un campo rectangular de {a} m por {b} m. Un campo cuadrado con la misma área tendría lado √({a} × {b}).","sw.amgm":"Para dos números positivos, la <b>media</b> (MA, sumar y dividir entre dos) nunca es menor que la <b>media geométrica</b> (MG, multiplicar y sacar la raíz cuadrada). Solo son iguales cuando los números son iguales.","sw.amCalc":"MA = ({a} + {b}) ÷ 2 = <b>{am}</b>; MG = √({ab}) = <b>{gm}</b>.","sw.amEq":"Iguales, porque a = b.","sw.amBig":"MA es mayor.","sw.sq":"El campo ya es un cuadrado: {f4} m de valla.","sw.less":"Así que el cuadrado necesita menos valla: {f4} m en lugar de {f2} m.","sw.tryAm":"Pruébalo: haz a y b iguales y mira cómo MA y MG se vuelven iguales.","sw.cans":"Se apilan latas en filas de 1, 2, 3 … hasta {n}.","sw.tiles":"Un suelo es una cuadrícula de {n} por {n} baldosas. ¿Cuántos cuadrados de todos los tamaños puedes encontrar?","sw.blocks":"Torres de bloques de juguete: 1 bloque, luego 2 × 2 × 2, luego 3 × 3 × 3 … hasta {n} × {n} × {n}.","sw.field":"Sumamos una lista especial de {n} números.","sw.slow":"Sumarlos uno a uno es lento, así que usamos una fórmula atajo.","sw.pairs":"Escribe 1 + 2 + … + {n} hacia delante y hacia atrás: cada uno de los {n} pares suma {m}. Eso es el doble de la suma.","sw.oneRow":"Con una sola fila no hay nada que sumar, pero el atajo sigue funcionando.","sw.sum1":"{ch} = {n} × {m} ÷ 2 = <b>{S1}</b>.","sw.sq1":"Suma de cuadrados (un número por sí mismo): hay un atajo, n × (n + 1) × (2n + 1) ÷ 6.","sw.sum2":"{ch} = {n} × {m} × {k} ÷ 6 = <b>{S2}</b>.","sw.more":"Eso es mucho más que las {nn} baldosas pequeñas.","sw.cube1":"Suma de cubos: sorprendentemente, es igual a (1 + 2 + … + n) al cuadrado.","sw.sum3":"1 + 2 + … + {n} = {S1}, así que {ch} = {S1} × {S1} = <b>{S3}</b>.","sw.tryN":"Pruébalo: suma uno a n y comprueba que el total crece exactamente en el nuevo número.","sw.trySq":"Pruébalo: suma uno a n y comprueba que el total crece exactamente en el nuevo cuadrado.","sw.tryCube":"Pruébalo: suma uno a n y comprueba que el total crece exactamente en el nuevo cubo.",
  "name":"Sucesiones: desigualdad MA–MG y series especiales (Σn, Σn², Σn³)",
  "fsub":"sumas de los n primeros números naturales, de sus cuadrados y de sus cubos; para a y b positivos la media aritmética nunca es menor que la geométrica",
  "idea":"Sumar 1 + 2 + … + n, los cuadrados o los cubos uno a uno es lento: cada suma tiene una fórmula corta. Y para dos números positivos la media aritmética (a + b)/2 es siempre al menos la geométrica √(ab); son iguales solo si a = b.",
  "p.s":"serie","p.n":"número de términos n","p.a":"número a","p.b":"número b",
  "ex.cans":"🥫 Latas apiladas en una tienda","ex.tiles":"🔲 Cuadrados en un suelo de baldosas","ex.blocks":"🧊 Torres cúbicas de bloques","ex.field":"🌾 Cercar un campo: MA y MG",
  "v.small":"cuadrados pequeños n²","v.am":"media aritmética (AM)","v.gm":"media geométrica (GM)",
  "t1.0":"Filas de 1, 2, 3 … {n}: 1 + 2 + … + {n} = {n} × {m} ÷ 2 = {S}.",
  "t2.0":"Por qué: escribe la suma de ida y de vuelta. Cada uno de los {n} pares suma {m}, así que el doble de la suma es {n} × {m}.",
  "t3.0":"Pregunta: un tendero tiene {S} latas. ¿Cuántas filas forman una pirámide completa? (n(n + 1)/2 = {S} da n = {n}.)",
  "t4.0":"1, 3, 6, 10, 15 … son los números triangulares: latas, bolos y bolas de billar se colocan con estas formas.",
  "t1.1":"1² + 2² + … + {n}² = {n} × {m} × {k} ÷ 6 = {S}.",
  "t2.1":"Por qué: en una cuadrícula de {n} × {n} hay {n}² cuadrados de lado 1, ({n} − 1)² de lado 2 … y solo 1 de lado {n}. Su total es Σk².",
  "t3.1":"Pregunta: ¿cuántos cuadrados de todos los tamaños hay en el suelo de {n} × {n}? (No solo {q}: hay {S}.)",
  "t4.1":"Los libros de acertijos hacen la misma pregunta: un tablero de ajedrez de 8 × 8 tiene 204 cuadrados, no 64.",
  "t1.2":"1³ + 2³ + … + {n}³ = {S}, lo mismo que {T}², donde {T} = 1 + 2 + … + {n}.",
  "t2.2":"Por qué: el cuadrado grande de lado {T} se divide en tiras en forma de L, y la tira k tiene exactamente k³ cuadraditos.",
  "t3.2":"Pregunta: torres de 1, 8, 27 … bloques, hasta {n}³. ¿Cuántos bloques hay en total? ({S}, que es {T}².)",
  "t4.2":"La suma de los n primeros cubos es siempre un cuadrado perfecto: el cuadrado del n-ésimo número triangular.",
  "t1.3":"a = {a}, b = {b}: MA = ({a} + {b}) ÷ 2 = {am} y MG = √({a} × {b}) = {gm}.",
  "t2.3":"Por qué: en la semicircunferencia sobre a + b, el radio es la MA y la semicuerda en la unión es la MG. Una semicuerda nunca supera al radio, así que MA ≥ MG.",
  "t3.3":"Pregunta: un terreno mide {a} m × {b} m. Un terreno cuadrado con la misma área tiene lado {gm} m. ¿Cuál necesita menos cerca? (El cuadrado: {pg} m, no {pr} m.)",
  "t4.3":"Con un perímetro fijo, el cuadrado tiene el área mayor. MA ≥ MG es una herramienta rápida para buscar la mejor forma.",
  "q1.0":"En la pizarra: halla 1 + 2 + 3 + … + {n}.",
  "q1.1":"En la pizarra: halla 1² + 2² + 3² + … + {n}².",
  "q1.2":"En la pizarra: halla 1³ + 2³ + … + {n}³ y comprueba que es igual a (1 + 2 + … + {n})².",
  "q1.3":"En la pizarra: halla la media aritmética y la geométrica de {a} y {b}, y comprueba que MA ≥ MG.",
  "q2":"Un suelo cuadrado tiene {n} × {n} baldosas. ¿Cuántos cuadrados de todos los tamaños hay en él?",
  "s2a":"Un cuadrado de k × k cabe en ({n} − k + 1)² lugares, así que el total es {n}² + ({n} − 1)² + … + 1².",
  "q3":"Halla la suma 1·2 + 2·3 + 3·4 + … + {n}·{m}.",
  "s3a":"Cada término es k(k + 1) = k² + k, así que la suma es Σk² + Σk.",
  "q4":"La media aritmética de dos números positivos es {A} y su media geométrica es {G}. Halla los números.",
  "s4a":"a + b = 2 × {A} = {s} y ab = {G}² = {p}, así que a y b son las raíces de x² − (a + b)x + ab = 0.",
  "c.cans":"latas","c.sq":"cuadrados","c.blocks":"bloques","c.rect":"rectángulo, cerca","c.square":"cuadrado, cerca","c.same":"misma área"
 },
 hi:{
   "sw.farm":"एक किसान {a} m × {b} m के आयताकार खेत की बाड़ लगाता है। उतने ही क्षेत्रफल वाले वर्गाकार खेत की भुजा √({a} × {b}) होगी।","sw.amgm":"दो धनात्मक संख्याओं के लिए <b>समांतर माध्य</b> (AM, जोड़ो और आधा करो) कभी <b>गुणोत्तर माध्य</b> (GM, गुणा करो और वर्गमूल लो) से कम नहीं होता। वे तभी बराबर होते हैं जब संख्याएँ बराबर हों।","sw.amCalc":"AM = ({a} + {b}) ÷ 2 = <b>{am}</b>; GM = √({ab}) = <b>{gm}</b>।","sw.amEq":"बराबर, क्योंकि a = b।","sw.amBig":"AM बड़ा है।","sw.sq":"खेत पहले से वर्ग है: {f4} m बाड़।","sw.less":"तो वर्ग को कम बाड़ चाहिए: {f2} m की जगह {f4} m।","sw.tryAm":"करके देखो: a और b बराबर करो और AM और GM को एक जैसा होता देखो।","sw.cans":"डिब्बे 1, 2, 3 … से {n} तक की पंक्तियों में रखे हैं।","sw.tiles":"एक फ़र्श {n} × {n} टाइलों का जाल है। हर आकार के कितने वर्ग ढूँढ सकते हो?","sw.blocks":"खिलौना ब्लॉक मीनारें: 1 ब्लॉक, फिर 2 × 2 × 2, फिर 3 × 3 × 3 … {n} × {n} × {n} तक।","sw.field":"हम {n} संख्याओं की एक खास सूची जोड़ते हैं।","sw.slow":"उन्हें एक-एक करके जोड़ना धीमा है, इसलिए हम छोटा सूत्र इस्तेमाल करते हैं।","sw.pairs":"1 + 2 + … + {n} को आगे से और पीछे से लिखो: {n} जोड़ों में से हर एक का योग {m} है। यह योग का दोगुना है।","sw.oneRow":"केवल एक पंक्ति में जोड़ने को कुछ नहीं, फिर भी छोटा सूत्र काम करता है।","sw.sum1":"{ch} = {n} × {m} ÷ 2 = <b>{S1}</b>।","sw.sq1":"वर्गों का योग (संख्या गुणा वही संख्या): एक छोटा सूत्र है, n × (n + 1) × (2n + 1) ÷ 6।","sw.sum2":"{ch} = {n} × {m} × {k} ÷ 6 = <b>{S2}</b>।","sw.more":"यह {nn} छोटी टाइलों से कहीं ज़्यादा है।","sw.cube1":"घनों का योग: कमाल है, यह (1 + 2 + … + n) के वर्ग के बराबर है।","sw.sum3":"1 + 2 + … + {n} = {S1}, तो {ch} = {S1} × {S1} = <b>{S3}</b>।","sw.tryN":"करके देखो: n में एक जोड़ो और जाँचो कि कुल ठीक नए संख्या जितना बढ़ता है।","sw.trySq":"करके देखो: n में एक जोड़ो और जाँचो कि कुल ठीक नए वर्ग जितना बढ़ता है।","sw.tryCube":"करके देखो: n में एक जोड़ो और जाँचो कि कुल ठीक नए घन जितना बढ़ता है।",
  "name":"अनुक्रम: AM–GM असमिका और विशेष श्रेणियाँ (Σn, Σn², Σn³)",
  "fsub":"पहली n प्राकृत संख्याओं, उनके वर्गों और उनके घनों का योग; धनात्मक a और b के लिए समांतर माध्य कभी गुणोत्तर माध्य से कम नहीं होता",
  "idea":"1 + 2 + … + n, वर्गों या घनों को एक-एक करके जोड़ना धीमा है: हर योग का एक छोटा सूत्र है। और दो धनात्मक संख्याओं का AM (a + b)/2 हमेशा GM √(ab) से कम नहीं होता; ये केवल a = b पर बराबर होते हैं।",
  "p.s":"श्रेणी","p.n":"पदों की संख्या n","p.a":"संख्या a","p.b":"संख्या b",
  "ex.cans":"🥫 दुकान में रखे डिब्बे","ex.tiles":"🔲 टाइल वाले फ़र्श पर वर्ग","ex.blocks":"🧊 खिलौना गुटकों की घन मीनारें","ex.field":"🌾 खेत की बाड़: AM और GM",
  "v.small":"छोटे वर्ग n²","v.am":"समांतर माध्य (AM)","v.gm":"गुणोत्तर माध्य (GM)",
  "t1.0":"1, 2, 3 … {n} की पंक्तियाँ: 1 + 2 + … + {n} = {n} × {m} ÷ 2 = {S}।",
  "t2.0":"क्यों: योग को आगे से और पीछे से लिखिए। {n} जोड़ों में से हर जोड़ा {m} बनाता है, इसलिए योग का दोगुना {n} × {m} है।",
  "t3.0":"पूछिए: दुकानदार के पास {S} डिब्बे हैं। पूरा पिरामिड कितनी पंक्तियों में बनेगा? (n(n + 1)/2 = {S} से n = {n}।)",
  "t4.0":"1, 3, 6, 10, 15 … त्रिभुजीय संख्याएँ हैं: डिब्बे, बॉलिंग पिन और स्नूकर की गेंदें इन्हीं आकारों में सजती हैं।",
  "t1.1":"1² + 2² + … + {n}² = {n} × {m} × {k} ÷ 6 = {S}।",
  "t2.1":"क्यों: {n} × {n} जाल में भुजा 1 के {n}² वर्ग, भुजा 2 के ({n} − 1)² वर्ग … और भुजा {n} का केवल 1 वर्ग है। इनका योग Σk² है।",
  "t3.1":"पूछिए: {n} × {n} फ़र्श पर हर आकार के कितने वर्ग हैं? (केवल {q} नहीं: {S} हैं।)",
  "t4.1":"पहेली की किताबें यही पूछती हैं: 8 × 8 शतरंज की बिसात पर 64 नहीं, 204 वर्ग हैं।",
  "t1.2":"1³ + 2³ + … + {n}³ = {S}, जो {T}² के बराबर है, जहाँ {T} = 1 + 2 + … + {n}।",
  "t2.2":"क्यों: भुजा {T} का बड़ा वर्ग L आकार की पट्टियों में बँटता है, और पट्टी k में ठीक k³ इकाई वर्ग हैं।",
  "t3.2":"पूछिए: 1, 8, 27 … गुटकों की मीनारें, {n}³ तक। कुल कितने गुटके? ({S}, जो {T}² है।)",
  "t4.2":"पहले n घनों का योग हमेशा पूर्ण वर्ग होता है: n-वीं त्रिभुजीय संख्या का वर्ग।",
  "t1.3":"a = {a}, b = {b}: AM = ({a} + {b}) ÷ 2 = {am} और GM = √({a} × {b}) = {gm}।",
  "t2.3":"क्यों: a + b पर बने अर्धवृत्त में त्रिज्या AM है और जोड़ पर अर्धजीवा GM है। अर्धजीवा कभी त्रिज्या से लंबी नहीं होती, इसलिए AM ≥ GM।",
  "t3.3":"पूछिए: एक खेत {a} m × {b} m है। उतने ही क्षेत्रफल के वर्गाकार खेत की भुजा {gm} m है। किसे कम बाड़ चाहिए? (वर्ग को: {pr} m नहीं, {pg} m।)",
  "t4.3":"निश्चित परिमाप में वर्ग का क्षेत्रफल सबसे अधिक होता है। सबसे अच्छे आकार के प्रश्नों में AM ≥ GM एक तेज़ औज़ार है।",
  "q1.0":"बोर्ड पर: 1 + 2 + 3 + … + {n} ज्ञात कीजिए।",
  "q1.1":"बोर्ड पर: 1² + 2² + 3² + … + {n}² ज्ञात कीजिए।",
  "q1.2":"बोर्ड पर: 1³ + 2³ + … + {n}³ ज्ञात कीजिए और जाँचिए कि यह (1 + 2 + … + {n})² के बराबर है।",
  "q1.3":"बोर्ड पर: {a} और {b} का AM और GM ज्ञात कीजिए, और जाँचिए कि AM ≥ GM।",
  "q2":"एक वर्गाकार फ़र्श पर {n} × {n} टाइलें हैं। उस पर हर आकार के कुल कितने वर्ग हैं?",
  "s2a":"k × k का वर्ग ({n} − k + 1)² स्थानों पर आता है, इसलिए गिनती {n}² + ({n} − 1)² + … + 1² है।",
  "q3":"योग ज्ञात कीजिए: 1·2 + 2·3 + 3·4 + … + {n}·{m}।",
  "s3a":"हर पद k(k + 1) = k² + k है, इसलिए योग Σk² + Σk है।",
  "q4":"दो धनात्मक संख्याओं का AM {A} और GM {G} है। संख्याएँ ज्ञात कीजिए।",
  "s4a":"a + b = 2 × {A} = {s} और ab = {G}² = {p}, इसलिए a और b समीकरण x² − (a + b)x + ab = 0 के मूल हैं।",
  "c.cans":"डिब्बे","c.sq":"वर्ग","c.blocks":"गुटके","c.rect":"आयत, बाड़","c.square":"वर्ग, बाड़","c.same":"समान क्षेत्रफल"
 },
 te:{
   "sw.farm":"ఒక రైతు {a} m × {b} m దీర్ఘచతురస్ర పొలానికి కంచె వేస్తాడు. అదే వైశాల్యం గల చతురస్ర పొలం భుజం √({a} × {b}) అవుతుంది.","sw.amgm":"రెండు ధన సంఖ్యలకు <b>అంకగణిత మధ్యమం</b> (AM, కలిపి సగం చేయి) ఎప్పుడూ <b>గుణోత్తర మధ్యమం</b> (GM, గుణించి వర్గమూలం తీసుకో) కంటే తక్కువ కాదు. సంఖ్యలు సమానమైనప్పుడే అవి సమానం.","sw.amCalc":"AM = ({a} + {b}) ÷ 2 = <b>{am}</b>; GM = √({ab}) = <b>{gm}</b>.","sw.amEq":"సమానం, ఎందుకంటే a = b.","sw.amBig":"AM పెద్దది.","sw.sq":"పొలం ఇప్పటికే చతురస్రం: {f4} m కంచె.","sw.less":"కాబట్టి చతురస్రానికి తక్కువ కంచె చాలు: {f2} m బదులు {f4} m.","sw.tryAm":"ప్రయత్నించు: a, b లను సమానం చేయి, AM, GM ఒకటే కావడం చూడు.","sw.cans":"డబ్బాలు 1, 2, 3 … నుంచి {n} వరకు వరుసల్లో పేర్చారు.","sw.tiles":"ఒక నేల {n} × {n} పలకల గ్రిడ్. అన్ని పరిమాణాల చతురస్రాలు ఎన్ని కనుగొనగలవు?","sw.blocks":"బొమ్మ దిమ్మెల గోపురాలు: 1 దిమ్మె, తర్వాత 2 × 2 × 2, తర్వాత 3 × 3 × 3 … {n} × {n} × {n} వరకు.","sw.field":"మనం {n} సంఖ్యల ప్రత్యేక జాబితాను కలుపుతాం.","sw.slow":"వాటిని ఒక్కొక్కటిగా కలపడం నెమ్మది, కాబట్టి మనం ఒక దగ్గరి దారి సూత్రం వాడతాం.","sw.pairs":"1 + 2 + … + {n} ను ముందు నుంచి, వెనుక నుంచి రాయి: {n} జతల్లో ప్రతిదాని మొత్తం {m}. అది మొత్తానికి రెట్టింపు.","sw.oneRow":"ఒకే వరుస ఉంటే కలపడానికి ఏమీ లేదు, అయినా దగ్గరి దారి పనిచేస్తుంది.","sw.sum1":"{ch} = {n} × {m} ÷ 2 = <b>{S1}</b>.","sw.sq1":"వర్గాల మొత్తం (సంఖ్యను అదే సంఖ్యతో గుణించడం): దగ్గరి దారి ఉంది, n × (n + 1) × (2n + 1) ÷ 6.","sw.sum2":"{ch} = {n} × {m} × {k} ÷ 6 = <b>{S2}</b>.","sw.more":"ఇది {nn} చిన్న పలకల కంటే చాలా ఎక్కువ.","sw.cube1":"ఘనాల మొత్తం: ఆశ్చర్యంగా, ఇది (1 + 2 + … + n) వర్గానికి సమానం.","sw.sum3":"1 + 2 + … + {n} = {S1}, కాబట్టి {ch} = {S1} × {S1} = <b>{S3}</b>.","sw.tryN":"ప్రయత్నించు: n కి ఒకటి కలిపి, మొత్తం సరిగ్గా కొత్త సంఖ్య అంత పెరుగుతుందని సరిచూడు.","sw.trySq":"ప్రయత్నించు: n కి ఒకటి కలిపి, మొత్తం సరిగ్గా కొత్త వర్గం అంత పెరుగుతుందని సరిచూడు.","sw.tryCube":"ప్రయత్నించు: n కి ఒకటి కలిపి, మొత్తం సరిగ్గా కొత్త ఘనం అంత పెరుగుతుందని సరిచూడు.",
  "name":"శ్రేఢులు: AM–GM అసమానత, ప్రత్యేక శ్రేణులు (Σn, Σn², Σn³)",
  "fsub":"మొదటి n సహజ సంఖ్యల, వాటి వర్గాల, వాటి ఘనాల మొత్తాలు; ధన a, b లకు అంకమధ్యమం ఎప్పుడూ గుణమధ్యమం కంటే తక్కువ కాదు",
  "idea":"1 + 2 + … + n ని, వర్గాలను లేదా ఘనాలను ఒక్కొక్కటిగా కలపడం నెమ్మది: ప్రతి మొత్తానికి చిన్న సూత్రం ఉంది. రెండు ధన సంఖ్యల AM (a + b)/2 ఎప్పుడూ GM √(ab) కంటే తక్కువ కాదు; a = b అయితేనే అవి సమానం.",
  "p.s":"శ్రేణి","p.n":"పదాల సంఖ్య n","p.a":"సంఖ్య a","p.b":"సంఖ్య b",
  "ex.cans":"🥫 దుకాణంలో పేర్చిన డబ్బాలు","ex.tiles":"🔲 టైల్స్ నేలపై చతురస్రాలు","ex.blocks":"🧊 బొమ్మ దిమ్మల ఘన గోపురాలు","ex.field":"🌾 పొలానికి కంచె: AM, GM",
  "v.small":"చిన్న చతురస్రాలు n²","v.am":"అంకమధ్యమం (AM)","v.gm":"గుణమధ్యమం (GM)",
  "t1.0":"1, 2, 3 … {n} వరుసలు: 1 + 2 + … + {n} = {n} × {m} ÷ 2 = {S}.",
  "t2.0":"ఎందుకు: మొత్తాన్ని ముందు నుండి, వెనుక నుండి రాయండి. {n} జతలలో ప్రతి జత {m} అవుతుంది, కాబట్టి మొత్తానికి రెట్టింపు {n} × {m}.",
  "t3.0":"అడగండి: దుకాణదారుని వద్ద {S} డబ్బాలు ఉన్నాయి. పూర్తి పిరమిడ్‌కు ఎన్ని వరుసలు? (n(n + 1)/2 = {S} నుండి n = {n}.)",
  "t4.0":"1, 3, 6, 10, 15 … త్రిభుజ సంఖ్యలు: డబ్బాలు, బౌలింగ్ పిన్నులు, స్నూకర్ బంతులు ఈ ఆకారాల్లో అమరుస్తారు.",
  "t1.1":"1² + 2² + … + {n}² = {n} × {m} × {k} ÷ 6 = {S}.",
  "t2.1":"ఎందుకు: {n} × {n} జాలంలో భుజం 1 చతురస్రాలు {n}², భుజం 2 చతురస్రాలు ({n} − 1)² … భుజం {n} ది ఒక్కటే. వీటి మొత్తం Σk².",
  "t3.1":"అడగండి: {n} × {n} నేలపై అన్ని పరిమాణాల చతురస్రాలు ఎన్ని? ({q} మాత్రమే కాదు: {S} ఉన్నాయి.)",
  "t4.1":"పజిల్ పుస్తకాలు ఇదే అడుగుతాయి: 8 × 8 చదరంగం బల్లపై 64 కాదు, 204 చతురస్రాలు ఉన్నాయి.",
  "t1.2":"1³ + 2³ + … + {n}³ = {S}, ఇది {T}² కి సమానం, ఇక్కడ {T} = 1 + 2 + … + {n}.",
  "t2.2":"ఎందుకు: భుజం {T} ఉన్న పెద్ద చతురస్రం L ఆకార పట్టీలుగా విడిపోతుంది, పట్టీ k లో సరిగ్గా k³ ప్రమాణ చతురస్రాలు ఉంటాయి.",
  "t3.2":"అడగండి: 1, 8, 27 … దిమ్మల గోపురాలు, {n}³ వరకు. మొత్తం ఎన్ని దిమ్మలు? ({S}, అంటే {T}².)",
  "t4.2":"మొదటి n ఘనాల మొత్తం ఎప్పుడూ పూర్ణ వర్గమే: n-వ త్రిభుజ సంఖ్య వర్గం.",
  "t1.3":"a = {a}, b = {b}: AM = ({a} + {b}) ÷ 2 = {am}, GM = √({a} × {b}) = {gm}.",
  "t2.3":"ఎందుకు: a + b పై అర్ధవృత్తంలో వ్యాసార్ధం AM, కలిసే చోట అర్ధజ్యా GM. అర్ధజ్యా ఎప్పుడూ వ్యాసార్ధం కంటే పొడవు కాదు, కాబట్టి AM ≥ GM.",
  "t3.3":"అడగండి: ఒక పొలం {a} m × {b} m. అదే వైశాల్యం ఉన్న చతురస్ర పొలం భుజం {gm} m. దేనికి తక్కువ కంచె కావాలి? (చతురస్రానికి: {pr} m కాదు, {pg} m.)",
  "t4.3":"స్థిర చుట్టుకొలతలో చతురస్రానికే గరిష్ఠ వైశాల్యం. ఉత్తమ ఆకారం ప్రశ్నలకు AM ≥ GM వేగవంతమైన సాధనం.",
  "q1.0":"బోర్డుపై: 1 + 2 + 3 + … + {n} కనుగొనండి.",
  "q1.1":"బోర్డుపై: 1² + 2² + 3² + … + {n}² కనుగొనండి.",
  "q1.2":"బోర్డుపై: 1³ + 2³ + … + {n}³ కనుగొని, అది (1 + 2 + … + {n})² కి సమానమని సరిచూడండి.",
  "q1.3":"బోర్డుపై: {a}, {b} ల AM, GM కనుగొని, AM ≥ GM అని సరిచూడండి.",
  "q2":"ఒక చతురస్ర నేలపై {n} × {n} టైల్స్ ఉన్నాయి. దానిపై అన్ని పరిమాణాల చతురస్రాలు ఎన్ని?",
  "s2a":"k × k చతురస్రం ({n} − k + 1)² చోట్ల సరిపోతుంది, కాబట్టి లెక్క {n}² + ({n} − 1)² + … + 1².",
  "q3":"మొత్తం కనుగొనండి: 1·2 + 2·3 + 3·4 + … + {n}·{m}.",
  "s3a":"ప్రతి పదం k(k + 1) = k² + k, కాబట్టి మొత్తం Σk² + Σk.",
  "q4":"రెండు ధన సంఖ్యల AM {A}, GM {G}. ఆ సంఖ్యలను కనుగొనండి.",
  "s4a":"a + b = 2 × {A} = {s}, ab = {G}² = {p}, కాబట్టి a, b లు x² − (a + b)x + ab = 0 కి మూలాలు.",
  "c.cans":"డబ్బాలు","c.sq":"చతురస్రాలు","c.blocks":"దిమ్మలు","c.rect":"దీర్ఘచతురస్రం, కంచె","c.square":"చతురస్రం, కంచె","c.same":"సమాన వైశాల్యం"
 },
 ta:{
   "sw.farm":"ஒரு விவசாயி {a} m × {b} m செவ்வக வயலுக்கு வேலி போடுகிறார். அதே பரப்புள்ள சதுர வயலின் பக்கம் √({a} × {b}) ஆகும்.","sw.amgm":"இரண்டு நேர்ம எண்களுக்கு <b>கூட்டுச் சராசரி</b> (AM, கூட்டிப் பாதியாக்கு) ஒருபோதும் <b>பெருக்கல் சராசரியை</b> (GM, பெருக்கி வர்க்கமூலம் எடு) விடக் குறைவாக இருக்காது. எண்கள் சமமாக இருக்கும்போது மட்டுமே அவை சமம்.","sw.amCalc":"AM = ({a} + {b}) ÷ 2 = <b>{am}</b>; GM = √({ab}) = <b>{gm}</b>.","sw.amEq":"சமம், ஏனெனில் a = b.","sw.amBig":"AM பெரியது.","sw.sq":"வயல் ஏற்கனவே சதுரம்: {f4} m வேலி.","sw.less":"எனவே சதுரத்துக்குக் குறைவான வேலி போதும்: {f2} m க்குப் பதில் {f4} m.","sw.tryAm":"செய்து பார்: a, b ஐச் சமமாக்கி, AM உம் GM உம் ஒன்றாவதைப் பார்.","sw.cans":"டப்பாக்கள் 1, 2, 3 … முதல் {n} வரை வரிசைகளில் அடுக்கப்பட்டுள்ளன.","sw.tiles":"ஒரு தரை {n} × {n} ஓடுகளின் கட்டம். எல்லா அளவிலும் எத்தனை சதுரங்களைக் காண முடியும்?","sw.blocks":"பொம்மைக் கட்டைக் கோபுரங்கள்: 1 கட்டை, பிறகு 2 × 2 × 2, பிறகு 3 × 3 × 3 … {n} × {n} × {n} வரை.","sw.field":"நாம் {n} எண்களின் ஒரு சிறப்புப் பட்டியலைக் கூட்டுகிறோம்.","sw.slow":"அவற்றை ஒவ்வொன்றாகக் கூட்டுவது மெதுவானது, எனவே ஒரு குறுக்கு வழிச் சூத்திரத்தைப் பயன்படுத்துகிறோம்.","sw.pairs":"1 + 2 + … + {n} ஐ முன்னிருந்தும் பின்னிருந்தும் எழுது: {n} இணைகளில் ஒவ்வொன்றின் கூட்டுத்தொகையும் {m}. அது கூட்டுத்தொகையின் இரு மடங்கு.","sw.oneRow":"ஒரே வரிசை என்றால் கூட்ட எதுவும் இல்லை, ஆனாலும் குறுக்கு வழி வேலை செய்கிறது.","sw.sum1":"{ch} = {n} × {m} ÷ 2 = <b>{S1}</b>.","sw.sq1":"வர்க்கங்களின் கூட்டுத்தொகை (ஓர் எண்ணை அதனாலேயே பெருக்குதல்): குறுக்கு வழி உண்டு, n × (n + 1) × (2n + 1) ÷ 6.","sw.sum2":"{ch} = {n} × {m} × {k} ÷ 6 = <b>{S2}</b>.","sw.more":"இது {nn} சிறிய ஓடுகளை விட மிக அதிகம்.","sw.cube1":"கனங்களின் கூட்டுத்தொகை: வியப்பாக, இது (1 + 2 + … + n) இன் வர்க்கத்துக்குச் சமம்.","sw.sum3":"1 + 2 + … + {n} = {S1}, எனவே {ch} = {S1} × {S1} = <b>{S3}</b>.","sw.tryN":"செய்து பார்: n உடன் ஒன்று கூட்டி, மொத்தம் சரியாகப் புதிய எண் அளவு வளர்வதைச் சரிபார்.","sw.trySq":"செய்து பார்: n உடன் ஒன்று கூட்டி, மொத்தம் சரியாகப் புதிய வர்க்கம் அளவு வளர்வதைச் சரிபார்.","sw.tryCube":"செய்து பார்: n உடன் ஒன்று கூட்டி, மொத்தம் சரியாகப் புதிய கனம் அளவு வளர்வதைச் சரிபார்.",
  "name":"தொடர்வரிசைகள்: AM–GM சமனின்மை, சிறப்புத் தொடர்கள் (Σn, Σn², Σn³)",
  "fsub":"முதல் n இயல் எண்கள், அவற்றின் வர்க்கங்கள், கனங்களின் கூடுதல்; மிகை a, b-க்கு கூட்டுச் சராசரி ஒருபோதும் பெருக்கல் சராசரியை விடக் குறைவல்ல",
  "idea":"1 + 2 + … + n, வர்க்கங்கள், கனங்களை ஒவ்வொன்றாகக் கூட்டுவது மெதுவானது: ஒவ்வொரு கூடுதலுக்கும் சிறிய சூத்திரம் உண்டு. இரு மிகை எண்களின் AM (a + b)/2 எப்போதும் GM √(ab)-ஐ விடக் குறைவல்ல; a = b எனில் மட்டுமே சமம்.",
  "p.s":"தொடர்","p.n":"உறுப்புகளின் எண்ணிக்கை n","p.a":"எண் a","p.b":"எண் b",
  "ex.cans":"🥫 கடையில் அடுக்கிய டப்பாக்கள்","ex.tiles":"🔲 ஓடு பதித்த தரையில் சதுரங்கள்","ex.blocks":"🧊 பொம்மைக் கட்டைகளின் கனக் கோபுரங்கள்","ex.field":"🌾 வயலுக்கு வேலி: AM, GM",
  "v.small":"சிறு சதுரங்கள் n²","v.am":"கூட்டுச் சராசரி (AM)","v.gm":"பெருக்கல் சராசரி (GM)",
  "t1.0":"1, 2, 3 … {n} வரிசைகள்: 1 + 2 + … + {n} = {n} × {m} ÷ 2 = {S}.",
  "t2.0":"ஏன்: கூடுதலை முன்னிருந்தும் பின்னிருந்தும் எழுதுங்கள். {n} இணைகளில் ஒவ்வொன்றும் {m} ஆகிறது, எனவே கூடுதலின் இருமடங்கு {n} × {m}.",
  "t3.0":"கேளுங்கள்: கடைக்காரரிடம் {S} டப்பாக்கள் உள்ளன. முழு பிரமிடுக்கு எத்தனை வரிசைகள்? (n(n + 1)/2 = {S} எனில் n = {n}.)",
  "t4.0":"1, 3, 6, 10, 15 … முக்கோண எண்கள்: டப்பாக்கள், பந்துவீச்சு ஊசிகள், ஸ்னூக்கர் பந்துகள் இந்த வடிவில் அடுக்கப்படுகின்றன.",
  "t1.1":"1² + 2² + … + {n}² = {n} × {m} × {k} ÷ 6 = {S}.",
  "t2.1":"ஏன்: {n} × {n} கட்டத்தில் பக்கம் 1 உள்ள சதுரங்கள் {n}², பக்கம் 2 உள்ளவை ({n} − 1)² … பக்கம் {n} உள்ளது ஒன்றே. இவற்றின் கூடுதல் Σk².",
  "t3.1":"கேளுங்கள்: {n} × {n} தரையில் எல்லா அளவுச் சதுரங்களும் எத்தனை? ({q} மட்டுமல்ல: {S} உள்ளன.)",
  "t4.1":"புதிர் நூல்களும் இதையே கேட்கின்றன: 8 × 8 சதுரங்கப் பலகையில் 64 அல்ல, 204 சதுரங்கள் உள்ளன.",
  "t1.2":"1³ + 2³ + … + {n}³ = {S}, இது {T}²-க்குச் சமம், இங்கு {T} = 1 + 2 + … + {n}.",
  "t2.2":"ஏன்: பக்கம் {T} உள்ள பெரிய சதுரம் L வடிவப் பட்டைகளாகப் பிரிகிறது, பட்டை k-இல் சரியாக k³ அலகுச் சதுரங்கள் உள்ளன.",
  "t3.2":"கேளுங்கள்: 1, 8, 27 … கட்டைகளின் கோபுரங்கள், {n}³ வரை. மொத்தம் எத்தனை கட்டைகள்? ({S}, அதாவது {T}².)",
  "t4.2":"முதல் n கனங்களின் கூடுதல் எப்போதும் ஒரு முழு வர்க்கம்: n-ஆவது முக்கோண எண்ணின் வர்க்கம்.",
  "t1.3":"a = {a}, b = {b}: AM = ({a} + {b}) ÷ 2 = {am}, GM = √({a} × {b}) = {gm}.",
  "t2.3":"ஏன்: a + b மீதான அரைவட்டத்தில் ஆரம் AM, இணைப்பில் உள்ள அரை நாண் GM. அரை நாண் ஒருபோதும் ஆரத்தை விட நீளமல்ல, எனவே AM ≥ GM.",
  "t3.3":"கேளுங்கள்: ஒரு மனை {a} m × {b} m. அதே பரப்புள்ள சதுர மனையின் பக்கம் {gm} m. எதற்குக் குறைந்த வேலி தேவை? (சதுரத்திற்கு: {pr} m அல்ல, {pg} m.)",
  "t4.3":"நிலையான சுற்றளவில் சதுரத்திற்கே அதிகப் பரப்பு. சிறந்த வடிவக் கேள்விகளுக்கு AM ≥ GM ஒரு விரைவான கருவி.",
  "q1.0":"பலகையில்: 1 + 2 + 3 + … + {n} காண்க.",
  "q1.1":"பலகையில்: 1² + 2² + 3² + … + {n}² காண்க.",
  "q1.2":"பலகையில்: 1³ + 2³ + … + {n}³ கண்டு, அது (1 + 2 + … + {n})²-க்குச் சமம் எனச் சரிபார்க்க.",
  "q1.3":"பலகையில்: {a}, {b}-இன் AM, GM கண்டு, AM ≥ GM எனச் சரிபார்க்க.",
  "q2":"ஒரு சதுரத் தரையில் {n} × {n} ஓடுகள் உள்ளன. அதில் எல்லா அளவுச் சதுரங்களும் எத்தனை?",
  "s2a":"k × k சதுரம் ({n} − k + 1)² இடங்களில் பொருந்தும், எனவே எண்ணிக்கை {n}² + ({n} − 1)² + … + 1².",
  "q3":"கூடுதல் காண்க: 1·2 + 2·3 + 3·4 + … + {n}·{m}.",
  "s3a":"ஒவ்வொரு உறுப்பும் k(k + 1) = k² + k, எனவே கூடுதல் Σk² + Σk.",
  "q4":"இரு மிகை எண்களின் AM {A}, GM {G}. அந்த எண்களைக் காண்க.",
  "s4a":"a + b = 2 × {A} = {s}, ab = {G}² = {p}, எனவே a, b என்பவை x² − (a + b)x + ab = 0-இன் மூலங்கள்.",
  "c.cans":"டப்பாக்கள்","c.sq":"சதுரங்கள்","c.blocks":"கட்டைகள்","c.rect":"செவ்வகம், வேலி","c.square":"சதுரம், வேலி","c.same":"சம பரப்பு"
 },
 kn:{
   "sw.farm":"ಒಬ್ಬ ರೈತ {a} m × {b} m ಆಯತಾಕಾರದ ಹೊಲಕ್ಕೆ ಬೇಲಿ ಹಾಕುತ್ತಾನೆ. ಅದೇ ವಿಸ್ತೀರ್ಣದ ಚೌಕ ಹೊಲದ ಬಾಹು √({a} × {b}) ಆಗುತ್ತದೆ.","sw.amgm":"ಎರಡು ಧನ ಸಂಖ್ಯೆಗಳಿಗೆ <b>ಸಮಾಂತರ ಮಾಧ್ಯ</b> (AM, ಕೂಡಿಸಿ ಅರ್ಧ ಮಾಡು) ಎಂದಿಗೂ <b>ಗುಣೋತ್ತರ ಮಾಧ್ಯ</b> (GM, ಗುಣಿಸಿ ವರ್ಗಮೂಲ ತೆಗೆ) ಕ್ಕಿಂತ ಕಡಿಮೆ ಇರುವುದಿಲ್ಲ. ಸಂಖ್ಯೆಗಳು ಸಮವಾದಾಗ ಮಾತ್ರ ಅವು ಸಮ.","sw.amCalc":"AM = ({a} + {b}) ÷ 2 = <b>{am}</b>; GM = √({ab}) = <b>{gm}</b>.","sw.amEq":"ಸಮ, ಏಕೆಂದರೆ a = b.","sw.amBig":"AM ದೊಡ್ಡದು.","sw.sq":"ಹೊಲ ಈಗಾಗಲೇ ಚೌಕ: {f4} m ಬೇಲಿ.","sw.less":"ಆದ್ದರಿಂದ ಚೌಕಕ್ಕೆ ಕಡಿಮೆ ಬೇಲಿ ಸಾಕು: {f2} m ಬದಲು {f4} m.","sw.tryAm":"ಮಾಡಿ ನೋಡು: a ಮತ್ತು b ಸಮ ಮಾಡು, AM ಮತ್ತು GM ಒಂದೇ ಆಗುವುದನ್ನು ನೋಡು.","sw.cans":"ಡಬ್ಬಿಗಳನ್ನು 1, 2, 3 … ರಿಂದ {n} ವರೆಗಿನ ಸಾಲುಗಳಲ್ಲಿ ಜೋಡಿಸಲಾಗಿದೆ.","sw.tiles":"ಒಂದು ನೆಲ {n} × {n} ಹೆಂಚುಗಳ ಜಾಲ. ಎಲ್ಲ ಗಾತ್ರದ ಎಷ್ಟು ಚೌಕಗಳನ್ನು ಕಂಡುಹಿಡಿಯಬಲ್ಲೆ?","sw.blocks":"ಆಟಿಕೆ ಬ್ಲಾಕ್ ಗೋಪುರಗಳು: 1 ಬ್ಲಾಕ್, ನಂತರ 2 × 2 × 2, ನಂತರ 3 × 3 × 3 … {n} × {n} × {n} ವರೆಗೆ.","sw.field":"ನಾವು {n} ಸಂಖ್ಯೆಗಳ ಒಂದು ವಿಶೇಷ ಪಟ್ಟಿಯನ್ನು ಕೂಡಿಸುತ್ತೇವೆ.","sw.slow":"ಅವನ್ನು ಒಂದೊಂದಾಗಿ ಕೂಡಿಸುವುದು ನಿಧಾನ, ಆದ್ದರಿಂದ ನಾವು ಒಂದು ಸುಲಭ ಸೂತ್ರ ಬಳಸುತ್ತೇವೆ.","sw.pairs":"1 + 2 + … + {n} ಅನ್ನು ಮುಂದಿನಿಂದ ಮತ್ತು ಹಿಂದಿನಿಂದ ಬರೆ: {n} ಜೋಡಿಗಳಲ್ಲಿ ಪ್ರತಿಯೊಂದರ ಮೊತ್ತ {m}. ಅದು ಮೊತ್ತದ ಎರಡು ಪಟ್ಟು.","sw.oneRow":"ಒಂದೇ ಸಾಲು ಇದ್ದರೆ ಕೂಡಿಸಲು ಏನೂ ಇಲ್ಲ, ಆದರೂ ಸುಲಭ ಸೂತ್ರ ಕೆಲಸ ಮಾಡುತ್ತದೆ.","sw.sum1":"{ch} = {n} × {m} ÷ 2 = <b>{S1}</b>.","sw.sq1":"ವರ್ಗಗಳ ಮೊತ್ತ (ಸಂಖ್ಯೆಯನ್ನು ಅದೇ ಸಂಖ್ಯೆಯಿಂದ ಗುಣಿಸುವುದು): ಸುಲಭ ಸೂತ್ರ ಇದೆ, n × (n + 1) × (2n + 1) ÷ 6.","sw.sum2":"{ch} = {n} × {m} × {k} ÷ 6 = <b>{S2}</b>.","sw.more":"ಇದು {nn} ಚಿಕ್ಕ ಹೆಂಚುಗಳಿಗಿಂತ ಬಹಳ ಹೆಚ್ಚು.","sw.cube1":"ಘನಗಳ ಮೊತ್ತ: ಅಚ್ಚರಿಯಾಗಿ, ಇದು (1 + 2 + … + n) ರ ವರ್ಗಕ್ಕೆ ಸಮ.","sw.sum3":"1 + 2 + … + {n} = {S1}, ಆದ್ದರಿಂದ {ch} = {S1} × {S1} = <b>{S3}</b>.","sw.tryN":"ಮಾಡಿ ನೋಡು: n ಗೆ ಒಂದು ಕೂಡಿಸಿ, ಒಟ್ಟು ನಿಖರವಾಗಿ ಹೊಸ ಸಂಖ್ಯೆಯಷ್ಟು ಬೆಳೆಯುವುದನ್ನು ಪರಿಶೀಲಿಸು.","sw.trySq":"ಮಾಡಿ ನೋಡು: n ಗೆ ಒಂದು ಕೂಡಿಸಿ, ಒಟ್ಟು ನಿಖರವಾಗಿ ಹೊಸ ವರ್ಗದಷ್ಟು ಬೆಳೆಯುವುದನ್ನು ಪರಿಶೀಲಿಸು.","sw.tryCube":"ಮಾಡಿ ನೋಡು: n ಗೆ ಒಂದು ಕೂಡಿಸಿ, ಒಟ್ಟು ನಿಖರವಾಗಿ ಹೊಸ ಘನದಷ್ಟು ಬೆಳೆಯುವುದನ್ನು ಪರಿಶೀಲಿಸು.",
  "name":"ಅನುಕ್ರಮಗಳು: AM–GM ಅಸಮತೆ ಮತ್ತು ವಿಶೇಷ ಶ್ರೇಣಿಗಳು (Σn, Σn², Σn³)",
  "fsub":"ಮೊದಲ n ಸ್ವಾಭಾವಿಕ ಸಂಖ್ಯೆಗಳ, ಅವುಗಳ ವರ್ಗಗಳ ಮತ್ತು ಘನಗಳ ಮೊತ್ತ; ಧನ a, b ಗೆ ಸಮಾಂತರ ಮಧ್ಯಕ ಎಂದಿಗೂ ಗುಣೋತ್ತರ ಮಧ್ಯಕಕ್ಕಿಂತ ಕಡಿಮೆ ಇಲ್ಲ",
  "idea":"1 + 2 + … + n, ವರ್ಗಗಳು ಅಥವಾ ಘನಗಳನ್ನು ಒಂದೊಂದಾಗಿ ಕೂಡಿಸುವುದು ನಿಧಾನ: ಪ್ರತಿ ಮೊತ್ತಕ್ಕೂ ಚಿಕ್ಕ ಸೂತ್ರವಿದೆ. ಎರಡು ಧನ ಸಂಖ್ಯೆಗಳ AM (a + b)/2 ಯಾವಾಗಲೂ GM √(ab) ಗಿಂತ ಕಡಿಮೆ ಇಲ್ಲ; a = b ಆದಾಗ ಮಾತ್ರ ಸಮ.",
  "p.s":"ಶ್ರೇಣಿ","p.n":"ಪದಗಳ ಸಂಖ್ಯೆ n","p.a":"ಸಂಖ್ಯೆ a","p.b":"ಸಂಖ್ಯೆ b",
  "ex.cans":"🥫 ಅಂಗಡಿಯಲ್ಲಿ ಜೋಡಿಸಿದ ಡಬ್ಬಿಗಳು","ex.tiles":"🔲 ಹಾಸುಗಲ್ಲಿನ ನೆಲದಲ್ಲಿ ಚೌಕಗಳು","ex.blocks":"🧊 ಆಟಿಕೆ ಬ್ಲಾಕ್‌ಗಳ ಘನ ಗೋಪುರಗಳು","ex.field":"🌾 ಹೊಲಕ್ಕೆ ಬೇಲಿ: AM, GM",
  "v.small":"ಸಣ್ಣ ಚೌಕಗಳು n²","v.am":"ಸಮಾಂತರ ಮಧ್ಯಕ (AM)","v.gm":"ಗುಣೋತ್ತರ ಮಧ್ಯಕ (GM)",
  "t1.0":"1, 2, 3 … {n} ಸಾಲುಗಳು: 1 + 2 + … + {n} = {n} × {m} ÷ 2 = {S}.",
  "t2.0":"ಏಕೆ: ಮೊತ್ತವನ್ನು ಮುಂದಿನಿಂದ ಮತ್ತು ಹಿಂದಿನಿಂದ ಬರೆಯಿರಿ. {n} ಜೋಡಿಗಳಲ್ಲಿ ಪ್ರತಿಯೊಂದೂ {m} ಆಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಮೊತ್ತದ ಎರಡರಷ್ಟು {n} × {m}.",
  "t3.0":"ಕೇಳಿ: ಅಂಗಡಿಯವನ ಬಳಿ {S} ಡಬ್ಬಿಗಳಿವೆ. ಪೂರ್ಣ ಪಿರಮಿಡ್‌ಗೆ ಎಷ್ಟು ಸಾಲುಗಳು? (n(n + 1)/2 = {S} ಆದರೆ n = {n}.)",
  "t4.0":"1, 3, 6, 10, 15 … ತ್ರಿಕೋನ ಸಂಖ್ಯೆಗಳು: ಡಬ್ಬಿಗಳು, ಬೌಲಿಂಗ್ ಪಿನ್‌ಗಳು, ಸ್ನೂಕರ್ ಚೆಂಡುಗಳನ್ನು ಈ ಆಕಾರಗಳಲ್ಲಿ ಜೋಡಿಸುತ್ತಾರೆ.",
  "t1.1":"1² + 2² + … + {n}² = {n} × {m} × {k} ÷ 6 = {S}.",
  "t2.1":"ಏಕೆ: {n} × {n} ಜಾಲದಲ್ಲಿ ಬಾಹು 1 ರ ಚೌಕಗಳು {n}², ಬಾಹು 2 ರವು ({n} − 1)² … ಬಾಹು {n} ರದು ಒಂದೇ. ಇವುಗಳ ಮೊತ್ತ Σk².",
  "t3.1":"ಕೇಳಿ: {n} × {n} ನೆಲದಲ್ಲಿ ಎಲ್ಲ ಗಾತ್ರದ ಚೌಕಗಳು ಎಷ್ಟು? ({q} ಮಾತ್ರವಲ್ಲ: {S} ಇವೆ.)",
  "t4.1":"ಒಗಟಿನ ಪುಸ್ತಕಗಳೂ ಇದನ್ನೇ ಕೇಳುತ್ತವೆ: 8 × 8 ಚದುರಂಗ ಫಲಕದಲ್ಲಿ 64 ಅಲ್ಲ, 204 ಚೌಕಗಳಿವೆ.",
  "t1.2":"1³ + 2³ + … + {n}³ = {S}, ಇದು {T}² ಗೆ ಸಮ, ಇಲ್ಲಿ {T} = 1 + 2 + … + {n}.",
  "t2.2":"ಏಕೆ: ಬಾಹು {T} ಇರುವ ದೊಡ್ಡ ಚೌಕ L ಆಕಾರದ ಪಟ್ಟಿಗಳಾಗಿ ಒಡೆಯುತ್ತದೆ, ಪಟ್ಟಿ k ಯಲ್ಲಿ ಸರಿಯಾಗಿ k³ ಏಕಮಾನ ಚೌಕಗಳಿವೆ.",
  "t3.2":"ಕೇಳಿ: 1, 8, 27 … ಬ್ಲಾಕ್‌ಗಳ ಗೋಪುರಗಳು, {n}³ ವರೆಗೆ. ಒಟ್ಟು ಎಷ್ಟು ಬ್ಲಾಕ್‌ಗಳು? ({S}, ಅಂದರೆ {T}².)",
  "t4.2":"ಮೊದಲ n ಘನಗಳ ಮೊತ್ತ ಯಾವಾಗಲೂ ಪೂರ್ಣ ವರ್ಗ: n-ನೇ ತ್ರಿಕೋನ ಸಂಖ್ಯೆಯ ವರ್ಗ.",
  "t1.3":"a = {a}, b = {b}: AM = ({a} + {b}) ÷ 2 = {am}, GM = √({a} × {b}) = {gm}.",
  "t2.3":"ಏಕೆ: a + b ಮೇಲಿನ ಅರ್ಧವೃತ್ತದಲ್ಲಿ ತ್ರಿಜ್ಯ AM, ಸೇರುವ ಬಿಂದುವಿನಲ್ಲಿ ಅರ್ಧ ಜ್ಯಾ GM. ಅರ್ಧ ಜ್ಯಾ ಎಂದಿಗೂ ತ್ರಿಜ್ಯಕ್ಕಿಂತ ಉದ್ದವಿಲ್ಲ, ಆದ್ದರಿಂದ AM ≥ GM.",
  "t3.3":"ಕೇಳಿ: ಒಂದು ನಿವೇಶನ {a} m × {b} m. ಅದೇ ವಿಸ್ತೀರ್ಣದ ಚೌಕ ನಿವೇಶನದ ಬಾಹು {gm} m. ಯಾವುದಕ್ಕೆ ಕಡಿಮೆ ಬೇಲಿ ಬೇಕು? (ಚೌಕಕ್ಕೆ: {pr} m ಅಲ್ಲ, {pg} m.)",
  "t4.3":"ಸ್ಥಿರ ಸುತ್ತಳತೆಯಲ್ಲಿ ಚೌಕಕ್ಕೇ ಗರಿಷ್ಠ ವಿಸ್ತೀರ್ಣ. ಉತ್ತಮ ಆಕಾರದ ಪ್ರಶ್ನೆಗಳಿಗೆ AM ≥ GM ವೇಗದ ಸಾಧನ.",
  "q1.0":"ಫಲಕದಲ್ಲಿ: 1 + 2 + 3 + … + {n} ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.1":"ಫಲಕದಲ್ಲಿ: 1² + 2² + 3² + … + {n}² ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.2":"ಫಲಕದಲ್ಲಿ: 1³ + 2³ + … + {n}³ ಕಂಡುಹಿಡಿದು, ಅದು (1 + 2 + … + {n})² ಗೆ ಸಮ ಎಂದು ಪರಿಶೀಲಿಸಿ.",
  "q1.3":"ಫಲಕದಲ್ಲಿ: {a} ಮತ್ತು {b} ಯ AM, GM ಕಂಡುಹಿಡಿದು, AM ≥ GM ಎಂದು ಪರಿಶೀಲಿಸಿ.",
  "q2":"ಒಂದು ಚೌಕ ನೆಲದಲ್ಲಿ {n} × {n} ಹಾಸುಗಲ್ಲುಗಳಿವೆ. ಅದರಲ್ಲಿ ಎಲ್ಲ ಗಾತ್ರದ ಚೌಕಗಳು ಎಷ್ಟು?",
  "s2a":"k × k ಚೌಕ ({n} − k + 1)² ಸ್ಥಳಗಳಲ್ಲಿ ಹೊಂದುತ್ತದೆ, ಆದ್ದರಿಂದ ಎಣಿಕೆ {n}² + ({n} − 1)² + … + 1².",
  "q3":"ಮೊತ್ತ ಕಂಡುಹಿಡಿಯಿರಿ: 1·2 + 2·3 + 3·4 + … + {n}·{m}.",
  "s3a":"ಪ್ರತಿ ಪದ k(k + 1) = k² + k, ಆದ್ದರಿಂದ ಮೊತ್ತ Σk² + Σk.",
  "q4":"ಎರಡು ಧನ ಸಂಖ್ಯೆಗಳ AM {A}, GM {G}. ಆ ಸಂಖ್ಯೆಗಳನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s4a":"a + b = 2 × {A} = {s}, ab = {G}² = {p}, ಆದ್ದರಿಂದ a, b ಗಳು x² − (a + b)x + ab = 0 ರ ಮೂಲಗಳು.",
  "c.cans":"ಡಬ್ಬಿಗಳು","c.sq":"ಚೌಕಗಳು","c.blocks":"ಬ್ಲಾಕ್‌ಗಳು","c.rect":"ಆಯತ, ಬೇಲಿ","c.square":"ಚೌಕ, ಬೇಲಿ","c.same":"ಸಮ ವಿಸ್ತೀರ್ಣ"
 }
},
kw:{
  en:{law:["natural numbers","sum of squares","sum of the squares","sum of cubes","sum of the cubes","special series","triangular number","am-gm","am–gm","am and gm","geometric mean","arithmetic mean and"],
    ex:{cans:["cans","pyramid of","tins"],tiles:["tiled floor","floor tiles","squares of all sizes"],blocks:["toy blocks","cube towers","blocks"],field:["fencing a field","fence","plot"]},
    param:{n:["terms"]},
    sw:["natural numbers","sum of squares","sum of the squares","sum of cubes","sum of the cubes","special series","triangular number","am-gm","am–gm","am and gm","am ≥ gm","geometric mean","squares of all sizes","how many squares","pyramid of cans","cans in a pyramid","cans stacked in a pyramid"],
    mg:["am-gm","am–gm","am ≥ gm","arithmetic mean","geometric mean"," am "," gm ","fence","field"],cu:["cube","cubes"],sq:["square"],na:["natural numbers","triangular","1 + 2 + 3"]},
  es:{law:["números naturales","suma de los cuadrados","suma de cuadrados","suma de los cubos","suma de cubos","número triangular","media geométrica","media aritmética y"],
    ex:{cans:["latas","pirámide de"],tiles:["suelo de baldosas","baldosas"],blocks:["bloques de juguete","torres","bloques"],field:["cercar un campo","cerca","terreno"]},
    param:{n:["términos"]},
    sw:["números naturales","suma de los cuadrados","suma de cuadrados","suma de los cubos","suma de cubos","número triangular","media geométrica","cuadrados de todos los tamaños","ma–mg","ma-mg"],
    mg:["media aritmética","media geométrica","ma–mg","ma-mg","cerca","campo"],cu:["cubo"],sq:["cuadrad"],na:["números naturales","triangular"]},
  hi:{law:["प्राकृत संख्याओं","वर्गों का योग","घनों का योग","त्रिभुजीय संख्या","गुणोत्तर माध्य","समांतर माध्य और"],
    ex:{cans:["डिब्बे","डिब्बों"],tiles:["टाइल"],blocks:["गुटक"],field:["बाड़","खेत"]},
    param:{n:["पदों"]},
    sw:["प्राकृत संख्याओं","वर्गों का योग","घनों का योग","त्रिभुजीय संख्या","गुणोत्तर माध्य","कितने वर्ग"],
    mg:["समांतर माध्य","गुणोत्तर माध्य","बाड़","खेत"],cu:["घन"],sq:["वर्ग"],na:["प्राकृत","त्रिभुजीय"]},
  te:{law:["సహజ సంఖ్యల","వర్గాల మొత్తం","ఘనాల మొత్తం","త్రిభుజ సంఖ్య","గుణమధ్యమ","అంకమధ్యమ"],
    ex:{cans:["డబ్బాలు","డబ్బాల"],tiles:["టైల్స్"],blocks:["దిమ్మల","దిమ్మలు"],field:["కంచె","పొలం"]},
    param:{n:["పదాల"]},
    sw:["సహజ సంఖ్యల","వర్గాల మొత్తం","ఘనాల మొత్తం","త్రిభుజ సంఖ్య","గుణమధ్యమ","ఎన్ని చతురస్రాలు"],
    mg:["అంకమధ్యమ","గుణమధ్యమ","కంచె","పొలం"],cu:["ఘన"],sq:["వర్గ","చతురస్ర"],na:["సహజ","త్రిభుజ"]},
  ta:{law:["இயல் எண்களின்","வர்க்கங்களின் கூடுதல்","கனங்களின் கூடுதல்","முக்கோண எண்","பெருக்கல் சராசரி","கூட்டுச் சராசரி"],
    ex:{cans:["டப்பாக்கள்","டப்பா"],tiles:["ஓடுகள் பதித்த","ஓடு"],blocks:["பொம்மைக் கட்டை","கட்டைகள்"],field:["வேலி","வயல்"]},
    param:{n:["உறுப்புகளின்"]},
    sw:["இயல் எண்களின்","வர்க்கங்களின் கூடுதல்","கனங்களின் கூடுதல்","முக்கோண எண்","பெருக்கல் சராசரி","எத்தனை சதுரங்கள்"],
    mg:["கூட்டுச் சராசரி","பெருக்கல் சராசரி","வேலி","வயல்"],cu:["கனங்க","கனக்"],sq:["வர்க்க","சதுரங்கள்"],na:["இயல் எண்","முக்கோண எண்"]},
  kn:{law:["ಸ್ವಾಭಾವಿಕ ಸಂಖ್ಯೆಗಳ","ವರ್ಗಗಳ ಮೊತ್ತ","ಘನಗಳ ಮೊತ್ತ","ತ್ರಿಕೋನ ಸಂಖ್ಯೆ","ಗುಣೋತ್ತರ ಮಧ್ಯಕ","ಸಮಾಂತರ ಮಧ್ಯಕ"],
    ex:{cans:["ಡಬ್ಬಿಗಳು","ಡಬ್ಬಿ"],tiles:["ಹಾಸುಗಲ್ಲು"],blocks:["ಆಟಿಕೆ ಬ್ಲಾಕ್","ಬ್ಲಾಕ್‌ಗಳ"],field:["ಬೇಲಿ","ಹೊಲ"]},
    param:{n:["ಪದಗಳ"]},
    sw:["ಸ್ವಾಭಾವಿಕ ಸಂಖ್ಯೆಗಳ","ವರ್ಗಗಳ ಮೊತ್ತ","ಘನಗಳ ಮೊತ್ತ","ತ್ರಿಕೋನ ಸಂಖ್ಯೆ","ಗುಣೋತ್ತರ ಮಧ್ಯಕ","ಎಷ್ಟು ಚೌಕಗಳು"],
    mg:["ಸಮಾಂತರ ಮಧ್ಯಕ","ಗುಣೋತ್ತರ ಮಧ್ಯಕ","ಬೇಲಿ","ಹೊಲ"],cu:["ಘನ"],sq:["ವರ್ಗ","ಚೌಕ"],na:["ಸ್ವಾಭಾವಿಕ","ತ್ರಿಕೋನ ಸಂಖ್ಯೆ"]}
}
});
})(window.TB);
