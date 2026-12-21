// Binomial Expansion & Pascal's Triangle — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='binomial', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const sup=s=>String(s).replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
const C=(n,k)=>{ if(k<0||k>n) return 0; let r=1; for(let i=1;i<=k;i++) r=r*(n-k+i)/i; return Math.round(r); };
const F=n=>{ let r=1; for(let i=2;i<=n;i++) r*=i; return r; };
const pw=(v,e)=>e===0?'':e===1?v:v+sup(e);
const term=(c,n,j,a,b)=>{ const s=pw(a,n-j)+pw(b,j); return (c===1&&s?'':String(c))+s; };   // 6a²b²
const expand=(n,a,b,max)=>{ const t=[]; for(let j=0;j<=n;j++) t.push(term(C(n,j),n,j,a,b)); return t.length>max?t.slice(0,max-1).join(' + ')+' + … + '+t[t.length-1]:t.join(' + '); };
const sub=s=>String(s).replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[d]);
const Tn=(n,k,a,b)=>'T'+sub(k+1)+' = '+term(C(n,k),n,k,a,b);   // T₃ = 6a²b²
const mids=n=>n%2===0?[n/2]:[(n-1)/2,(n+1)/2];
const unrank=(n,k,m)=>{ const o=[]; for(let i=0;i<n&&k>0;i++){ const c=C(n-i-1,k-1); if(m<c){ o.push(i); k--; } else m-=c; } return o; };
TB.topic({
id:ID, subj:'math', ord:35, short:"(a + b)ⁿ = Σ C(n, k) aⁿ⁻ᵏbᵏ",
hint:[],
// "Pascal / binomial / (a + b)⁵": the triangle and the expansion (counting itself is the pnc topic, chance the prob topic)
route:[{re:'\\(\\s*[a-z]\\s*\\+\\s*[a-z]\\s*\\)|\\(\\s*[a-z]\\s*\\+\\s*[a-z0-9]+\\s*\\)\\s*(\\^\\s*|\\*\\*\\s*)?([3-9]|1[0-2]|[³⁴⁵⁶⁷⁸⁹])',kw:'binw',s:12}],
formula:'C(n, k) = n! ÷ (k! (n − k)!)',
params:{ n:{l:'p.n',u:'',min:1,max:12,step:1}, k:{l:'p.k',u:'',min:0,max:12,step:1} },
examples:[
  {id:'coins',set:{n:4,k:2}},
  {id:'grid',set:{n:6,k:3}},
  {id:'area',set:{n:2,k:1}},
  {id:'team',set:{n:10,k:4}}
],
calc(p){ const n=clamp(Math.round(p.n),1,12), k=clamp(Math.round(p.k),0,n), row=[]; for(let j=0;j<=n;j++) row.push(C(n,j)); const c=C(n,k), s=Math.pow(2,n);
  return {n,k,m:n-k,row,c,s,P:c/s}; },
vals(p,r,ex){ const o=[[tx('p.n'),String(r.n)],[tx('p.k'),String(r.k)],[tx('v.row'),r.row.join(', ')],['C('+r.n+', '+r.k+')',fmt(r.c)],[tx('v.sum')+' = 2ⁿ',fmt(r.s)]];
  if(ex.id==='coins') o.push([tx('v.P'),fmt(r.c)+' ÷ '+fmt(r.s)+' = '+fmt(r.P,4)]); else if(ex.id==='area') o.push(['(a + b)'+sup(r.n),expand(r.n,'a','b',7)]);
  return o; },
simple(p,r,ex){ const n=r.n, k=r.k, m=r.m, c=fmt(r.c), s=fmt(r.s), pl=(v,a,b)=>v+' '+(v===1?a:b), out=[];
  out.push({coins:`We toss a coin ${pl(n,'time','times')} and ask: how many ways can we get exactly ${pl(k,'head','heads')}?`,grid:`On a street grid we walk ${pl(k,'block','blocks')} east and ${pl(m,'block','blocks')} north. How many shortest routes are there?`,
    area:`We multiply out (a + b) ${n===1?'once':`${n} times`}, written (a + b)${sup(n)}. How many copies of the piece with ${pl(k,'b','b\'s')} do we get?`,team:`A coach picks ${pl(k,'player','players')} out of ${n}. How many different teams can there be?`}[ex.id]);
  out.push(`<b>Pascal's triangle</b> answers this. Each number is the sum of the two numbers just above it. Row ${n} is: ${r.row.join(', ')}.`);
  out.push(`Count from 0 along row ${n}: place number ${k} is <b>${c}</b>. That is "${n} choose ${k}": ${c} ${r.c===1?'way':'ways'} to pick ${k} out of ${n}.`);
  out.push(ex.id==='coins'?`All results together: ${n===1?'2':`2 × 2 × … (${n} times)`} = ${s}. So the chance is ${c} ÷ ${s} = <b>${fmt(r.P,4)}</b>.`
    :ex.id==='grid'?`Each route is ${pl(n,'move','moves')}, and we only choose which ${k} of them go east, so there ${r.c===1?'is <b>1 route</b>':`are <b>${c} routes</b>`}.`
    :ex.id==='area'?`So the term is <b>${term(r.c,n,k,'a','b')}</b>. The whole row adds to ${s}.`
    :`Choosing the ${pl(m,'player','players')} who sit out gives the same number: ${c}.`);
  out.push(`Try it: change k and watch the highlighted number move along the row of the triangle.`);
  return out; },
talk(p,r,ex){ const o={n:r.n,k:r.k,m:r.m,c:fmt(r.c),s:fmt(r.s),P:fmt(r.P,4),row:r.row.join(', '),k1:r.k+1};
  o.t=r.n+1; o.e='(a + b)'+sup(r.n); o.mt=mids(r.n).map(j=>Tn(r.n,j,'a','b')).join(', '); o.gt=Tn(r.n,r.k,'a','b');
  return [tx('t1',o),tx('t2',o),tx('t3.'+ex.id,o),tx('t4',o),tx(r.n%2?'t5o':'t5e',o),tx('t6',o)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H);
  const n=r.n, k=r.k, ph=t>=999?1:(t%9)/9, rows=t>=999?n:Math.min(n,Math.floor(ph/0.4*(n+1)));
  c.save();
  // Pascal's triangle, row by row
  const ax=280, ay=62, dx=Math.min(64,500/(n+1.5)), dy=Math.min(50,330/(n+1)), fs=Math.round(clamp(dx*0.4,11,20));
  c.textAlign='center'; c.textBaseline='middle';
  for(let i=0;i<=rows;i++){ const yy=ay+i*dy;
    if(i===n){ c.fillStyle='rgba(255,201,77,0.22)'; rr(c,ax-(i/2)*dx-dx*0.6,yy-dy*0.45,(i+1.2)*dx,dy*0.9,8); c.fill(); }
    for(let j=0;j<=i;j++){ const xx=ax+(j-i/2)*dx, hot=i===n&&j===k, par=i===n-1&&(j===k||j===k-1)&&rows>=n;
      if(hot||par){ c.fillStyle=hot?THEME.force:THEME.vel; c.beginPath(); c.arc(xx,yy,Math.max(fs*0.95,dx*0.42),0,7); c.fill(); }
      c.font=`800 ${fs}px ${CF}`; c.fillStyle=hot||par?'#ffffff':i===n?THEME.ink:THEME.muted; c.fillText(String(C(i,j)),xx,yy); } }
  if(rows>=n&&n>=1){ const yy=ay+n*dy, xx=ax+(k-n/2)*dx; c.strokeStyle=THEME.vel; c.lineWidth=2;
    if(k>0){ c.beginPath(); c.moveTo(xx-dx/2+4,yy-dy+8); c.lineTo(xx-4,yy-10); c.stroke(); } if(k<n){ c.beginPath(); c.moveTo(xx+dx/2-4,yy-dy+8); c.lineTo(xx+4,yy-10); c.stroke(); } }
  label(c,tx('c.row',{n})+': '+tx('v.sum')+' = '+fmt(r.s),ax,Math.min(ay+n*dy+40,450),THEME.gold,15);
  label(c,'(a + b)'+sup(n)+' = '+expand(n,'a','b',6),ax,500,THEME.ink,14);
  // the example (right)
  const X0=575, X1=935;
  if(ex.id==='coins'){ const sp=Math.min(30,(X1-X0)/n), rad=Math.min(13,sp*0.45);
    for(let i=0;i<n;i++){ const cx=X0+sp*(i+0.5), heads=i<k, sx=t>=999?1:Math.abs(Math.cos(t*2+i*0.7)); c.fillStyle=heads?'#f9a825':'#b0bec5';
      c.beginPath(); c.ellipse(cx,200,rad*Math.max(0.15,sx),rad,0,0,7); c.fill(); if(heads&&sx>0.5){ c.fillStyle='#fff3c4'; c.beginPath(); c.arc(cx,200,rad*0.35,0,7); c.fill(); } }
    const bw=(X1-X0)/(n+1), mx=Math.max(...r.row);
    for(let j=0;j<=n;j++){ const h=r.row[j]/mx*190*(t>=999?1:clamp(ph*2,0.2,1)); c.fillStyle=j===k?THEME.force:THEME.vel; c.fillRect(X0+j*bw+2,470-h,bw-4,h);
      if(bw>13){ c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.fillText(String(j),X0+(j+0.5)*bw,484); } }
    label(c,tx('c.dist'),(X0+X1)/2,250,THEME.ink,14); label(c,'P = '+fmt(r.c)+'/'+fmt(r.s),X0+(k+0.5)*bw,Math.max(470-190-14,262),THEME.force,14); }
  else if(ex.id==='grid'){ const m=r.m, s=Math.min(44,(X1-X0-20)/Math.max(k,1),260/Math.max(m,1)), gx=X0+10, gy=470;
    c.strokeStyle=THEME.grid.replace('0.06','0.35'); c.lineWidth=2;
    for(let i=0;i<=k;i++){ c.beginPath(); c.moveTo(gx+i*s,gy); c.lineTo(gx+i*s,gy-m*s); c.stroke(); } for(let j=0;j<=m;j++){ c.beginPath(); c.moveTo(gx,gy-j*s); c.lineTo(gx+k*s,gy-j*s); c.stroke(); }
    const way=Math.floor((t>=999?0:t)/3)%Math.max(1,r.c), pick=new Set(unrank(n,k,way)), pts=[[gx,gy]]; let ux=gx, uy=gy;
    for(let i=0;i<n;i++){ if(pick.has(i)) ux+=s; else uy-=s; pts.push([ux,uy]); }
    c.strokeStyle=THEME.force; c.lineWidth=4; c.beginPath(); pts.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])); c.stroke();
    const u=t>=999?n:((t%3)/3)*n, e=Math.min(n-1,Math.floor(u)), f=u-e, A=pts[e], B=pts[e+1]; c.fillStyle=THEME.gold; c.beginPath(); c.arc(A[0]+(B[0]-A[0])*f,A[1]+(B[1]-A[1])*f,8,0,7); c.fill();
    c.fillStyle=THEME.good; c.beginPath(); c.arc(gx+k*s,gy-m*s,9,0,7); c.fill();
    label(c,tx('c.r',{k})+' · '+tx('c.u',{m}),(X0+X1)/2,500,THEME.ink,14); label(c,tx('c.paths',{c:fmt(r.c)}),(X0+X1)/2,180,THEME.force,16); }
  else if(ex.id==='area'){ if(n===2){ const S=260, a=S*0.6, b=S-a, ox=X0+50, oy=200, g=t>=999?0:Math.max(0,1-ph*2)*30;
      const box=(x,y,w,h,col,tx_)=>{ c.fillStyle=col; c.fillRect(x,y,w,h); c.strokeStyle=THEME.ink; c.lineWidth=2; c.strokeRect(x,y,w,h); c.fillStyle='#10163a'; c.font='800 18px '+CF; c.fillText(tx_,x+w/2,y+h/2); };
      box(ox-g,oy-g,a,a,'#64b5f6','a²'); box(ox+a+g,oy-g,b,a,'#f48fb1','ab'); box(ox-g,oy+a+g,a,b,'#f48fb1','ab'); box(ox+a+g,oy+a+g,b,b,'#ffd54f','b²');
      label(c,'a',ox+a/2,oy-24-g,THEME.ink,15); label(c,'b',ox+a+b/2,oy-24-g,THEME.ink,15); label(c,'(a + b)² = a² + 2ab + b²',(X0+X1)/2,500,THEME.gold,15); }
    else { const tot=r.s, wsum=X1-X0; let xx=X0;
      for(let j=0;j<=n;j++){ const w=r.row[j]/tot*wsum, hh=60+(t>=999?0:8*Math.sin(t*2+j)); c.fillStyle=j===k?THEME.force:j%2?'#64b5f6':'#ffd54f'; c.fillRect(xx,330-hh/2,Math.max(1,w-1),hh);
        if(w>22){ c.fillStyle='#10163a'; c.font='800 13px '+CF; c.fillText(String(r.row[j]),xx+w/2,330); } xx+=w; }
      label(c,term(r.c,n,k,'a','b'),X0+(r.row.slice(0,k).reduce((a,b)=>a+b,0)+r.c/2)/tot*wsum,270,THEME.force,15); label(c,tx('c.coef'),(X0+X1)/2,410,THEME.ink,14); } }
  else { const per=Math.min(6,n), sel=new Set(unrank(n,k,Math.floor((t>=999?0:t)/1.5)%Math.max(1,r.c)));
    for(let i=0;i<n;i++){ const col=i%per, rw=Math.floor(i/per), px=X0+30+col*(X1-X0-50)/Math.max(per-1,1), py=330+rw*130; person(c,px,py,0.8,sel.has(i)?THEME.gold:THEME.muted); }
    label(c,tx('c.ways',{c:fmt(r.c)}),(X0+X1)/2,195,THEME.force,16); label(c,'C('+n+', '+k+') = '+fmt(r.c),(X0+X1)/2,500,THEME.gold,15); }
  const R=['C(n, k) = n! ÷ (k! (n − k)!)',`C(${n}, ${k}) = ${fmt(r.c)}`,`C(n, k) = C(n − 1, k − 1) + C(n − 1, k)`,'Tₖ₊₁ = C(n, k) aⁿ⁻ᵏ bᵏ',tx('c.mid')+': '+mids(n).map(j=>'T'+sub(j+1)).join(', ')];
  readout(c,R,W-372,20);
  c.restore();
},
problems(p,r,ex){
  const n=r.n,k=r.k;
  const cur={from:true,q:tx('q1',{n,k}),steps:['C(n, k) = n! ÷ (k! × (n − k)!)',`C(${n}, ${k}) = ${fmt(F(n))} ÷ (${fmt(F(k))} × ${fmt(F(n-k))}) = ${fmt(r.c)}`,`2${sup(n)} = ${fmt(r.s)}`],ans:`C(${n}, ${k}) = ${fmt(r.c)}, ${tx('v.sum')} = ${fmt(r.s)}`};
  const n2=rint(4,8), k2=rint(2,n2-1), c2=C(n2,k2);
  const q2={q:tx('q2',{n:n2,k:k2}),steps:[tx('s2a',{n:n2,k:k2}),`C(${n2}, ${k2}) = ${fmt(F(n2))} ÷ (${fmt(F(k2))} × ${fmt(F(n2-k2))}) = ${c2}`],ans:`${c2}`};
  const n3=pick([3,4,5,6]), k3=rint(1,n3-1), c3=C(n3,k3), s3=Math.pow(2,n3);
  const q3={q:tx('q3',{n:n3,k:k3}),steps:['P = C(n, k) ÷ 2ⁿ',`P = ${c3} ÷ ${s3} = ${fmt(c3/s3,4)}`],ans:`${c3}/${s3} ≈ ${fmt(c3/s3,4)}`};
  const m4=pick([3,4]), b4=pick([1,2,3]), co=[]; for(let j=0;j<=m4;j++) co.push(C(m4,j)*Math.pow(b4,j));
  const ex4=co.map((v,j)=>(v===1&&j<m4?'':String(v))+pw('x',m4-j)).join(' + ');
  const q4={q:tx('q4',{b:b4,m:m4}),steps:[tx('s4a',{m:m4,row:Array.from({length:m4+1},(_,j)=>C(m4,j)).join(', ')}),Array.from({length:m4+1},(_,j)=>`${C(m4,j)}·${pw('x',m4-j)||'1'}·${b4}${sup(j)}`).join(' + ')],ans:`(x + ${b4})${sup(m4)} = ${ex4}`};
  const n5=pick([4,6,8]), b5=pick([1,2,3]), h5=n5/2, c5=C(n5,h5)*Math.pow(b5,h5);
  const q5={q:tx('q5',{e:`(x + ${b5})${sup(n5)}`}),steps:[tx('s5a',{t:n5+1,m:h5+1}),`T${sub(h5+1)} = C(${n5}, ${h5}) · x${sup(h5)} · ${b5}${sup(h5)} = ${C(n5,h5)} × ${Math.pow(b5,h5)} · x${sup(h5)}`],ans:`T${sub(h5+1)} = ${c5}x${sup(h5)}`};
  const n6=pick([5,6,7]), k6=rint(1,3), b6=pick([2,3]), c6=C(n6,k6)*Math.pow(b6,k6);
  const q6={q:tx('q6',{T:'T'+sub(k6+1),e:`(x + ${b6})${sup(n6)}`}),steps:['Tₖ₊₁ = C(n, k) xⁿ⁻ᵏ bᵏ,  k = '+k6,`T${sub(k6+1)} = C(${n6}, ${k6}) · x${sup(n6-k6)} · ${b6}${sup(k6)} = ${C(n6,k6)} × ${Math.pow(b6,k6)} · x${sup(n6-k6)}`],ans:`T${sub(k6+1)} = ${c6}x${sup(n6-k6)}`};
  return [cur,q2,q3,pick([q4,q5,q6])]; },
parse(q,nums,setP,x){ const K=x.KW, low=x.raw.toLowerCase(); let n=null,k=null,right=null,up=null; const free=[];
  const cr=low.match(/(\d+)\s*c\s*(\d+)\b|c\s*\(\s*(\d+)\s*,\s*(\d+)\s*\)/); if(cr){ n=+(cr[1]||cr[3]); k=+(cr[2]||cr[4]); nums.forEach(m=>m.kind='used'); }
  const pw=low.match(/\)\s*(?:\^|\*\*)\s*(\d+)/)||low.match(/\)\s*([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/);
  if(pw&&n==null){ n=+pw[1].replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(d)); const at=low.indexOf(pw[1],pw.index); nums.forEach(m=>{ if(m.at===at) m.kind='used'; }); }
  nums.forEach(m=>{ if(m.kind==='used') return; const aft=low.slice(m.at).replace(/^-?\d+(?:\.\d+)?/,'').trimStart().slice(0,16), bef=low.slice(Math.max(0,m.at-14),m.at);
    if(x.has(aft,K.rw)){ right=m.v; m.kind='used'; } else if(x.has(aft,K.uw)){ up=m.v; m.kind='used'; }
    else if(x.has(aft,K.ka)||x.has(bef,K.kb)){ if(k==null){ k=m.v; m.kind='used'; } }
    else if(x.has(aft,K.na)||x.has(bef,K.nb)){ if(n==null){ n=m.v; m.kind='used'; } }
    else if(!m.kind) free.push(m); });
  if(right!=null||up!=null){ k=right||0; n=(right||0)+(up||0); }
  if(n==null&&k==null&&free.length>=2){ const a=free[0].v,b=free[1].v; n=Math.max(a,b); k=Math.min(a,b); free[0].kind=free[1].kind='used'; }
  else if(free.length){ if(n==null){ n=free[0].v; free[0].kind='used'; } else if(k==null){ k=free[0].v; free[0].kind='used'; } }
  if(n!=null) setP('n',n); if(k!=null) setP('k',k); },
tests:[
  ["en","Pascal's triangle: toss a coin 4 times, chance of exactly 2 heads","coins",{"n":4,"k":2}],
  ["en","binomial: 10 players, choose a team of 4","team",{"n":10,"k":4}],
  ["en","binomial paths on a grid: 3 blocks east and 3 blocks north","grid",{"n":6,"k":3}],
  ["en","expand (a + b)^2 with an area model","area",{"n":2,"k":1}],
  ["en","binomial expansion of (x + y)^5","area",{"n":5}],
  ["es","triángulo de Pascal: lanzar una moneda 6 veces, exactamente 3 caras","coins",{"n":6,"k":3}],
  ["hi","पास्कल त्रिभुज: सिक्का 5 बार उछालें, ठीक 2 चित","coins",{"n":5,"k":2}],
  ["te","పాస్కల్ త్రిభుజం: 8 మంది ఆటగాళ్ల నుంచి 3 మందిని జట్టుకు ఎంచుకోండి","team",{"n":8,"k":3}],
  ["ta","பாஸ்கல் முக்கோணம்: (a + b)² பரப்பு மாதிரி","area",{"n":2}],
  ["kn","ದ್ವಿಪದ ವಿಸ್ತರಣೆ: ಜಾಲದಲ್ಲಿ 4 ಬಲಕ್ಕೆ ಮತ್ತು 2 ಮೇಲಕ್ಕೆ ದಾರಿಗಳು","grid",{"n":6,"k":4}]
],
i18n:{
 en:{
  "t5e":"Middle term: {e} has n + 1 = {t} terms. n is even, so there is one middle term: {mt}.",
  "t5o":"Middle terms: {e} has n + 1 = {t} terms. n is odd, so there are two middle terms: {mt}.",
  "t6":"General term: Tₖ₊₁ = C(n, k) aⁿ⁻ᵏ bᵏ. On the board: {gt}.",
  "c.mid":"middle term",
  "q5":"Find the middle term in the expansion of {e}.",
  "s5a":"There are {t} terms, so the middle one is term number {m}.",
  "q6":"Find {T} in the expansion of {e}.",
  "name":"Binomial Expansion & Pascal's Triangle",
  "fsub":"row n of Pascal's triangle gives the coefficients of (a + b)ⁿ; each number is the sum of the two above it; the row adds up to 2ⁿ",
  "idea":"C(n, k) counts the ways to pick k things out of n. Lined up in rows they make Pascal's triangle, and the same numbers are the coefficients when (a + b)ⁿ is multiplied out.",
  "p.n":"n: power / number of tries","p.k":"k: term / number picked",
  "ex.coins":"🪙 Tossing coins","ex.grid":"🗺️ Routes on a street grid","ex.area":"🟦 (a + b)² area model","ex.team":"🏏 Picking a team",
  "v.row":"row n","v.sum":"row sum","v.P":"chance of exactly k",
  "t1":"Row {n} of Pascal's triangle: {row}. Each number is the sum of the two numbers above it.",
  "t2":"C({n}, {k}) = {c}: the number of ways to pick {k} out of {n}. The whole row adds up to 2ⁿ = {s}.",
  "t3.coins":"Chance of exactly {k} heads in {n} tosses = {c} ÷ {s} = {P}. The middle of the row is the most likely result.",
  "t3.grid":"To go {k} blocks east and {m} blocks north there are {c} shortest routes: pick which {k} of the {n} moves go east.",
  "t3.area":"(a + b)ⁿ: term number {k1} is C({n}, {k}) × a to the power {m} × b to the power {k}. The coefficients are row {n} of the triangle.",
  "t3.team":"Picking {k} players out of {n}: {c} different teams. Picking the {m} who sit out gives the same number.",
  "t4":"Ask: why is every row symmetric? C({n}, {k}) = C({n}, {m}): choosing what to take is the same as choosing what to leave.",
  "q1":"On the board: n = {n}, k = {k}. Find C(n, k) and the sum of row n of Pascal's triangle.",
  "q2":"Find the coefficient of x to the power {k} in the expansion of (1 + x) to the power {n}.",
  "q3":"A coin is tossed {n} times. Find the probability of getting exactly {k} heads.",
  "q4":"Expand (x + {b}) to the power {m} using Pascal's triangle.",
  "s2a":"The term with x to the power {k} is C({n}, {k}) × x to the power {k}",
  "s4a":"Row {m} of the triangle: {row}",
  "c.row":"row {n}","c.dist":"chance of k heads","c.r":"{k} east","c.u":"{m} north","c.paths":"{c} shortest routes","c.coef":"blocks = coefficients","c.ways":"{c} possible teams"
 },
 es:{
  "t5e":"Término central: {e} tiene n + 1 = {t} términos. n es par, así que hay un solo término central: {mt}.",
  "t5o":"Términos centrales: {e} tiene n + 1 = {t} términos. n es impar, así que hay dos términos centrales: {mt}.",
  "t6":"Término general: Tₖ₊₁ = C(n, k) aⁿ⁻ᵏ bᵏ. En la pizarra: {gt}.",
  "c.mid":"término central",
  "q5":"Halla el término central del desarrollo de {e}.",
  "s5a":"Hay {t} términos, así que el central es el término número {m}.",
  "q6":"Halla {T} en el desarrollo de {e}.",
  "name":"Binomio de Newton y triángulo de Pascal",
  "fsub":"la fila n del triángulo de Pascal da los coeficientes de (a + b)ⁿ; cada número es la suma de los dos de arriba; la fila suma 2ⁿ",
  "idea":"C(n, k) cuenta las formas de elegir k cosas entre n. Ordenados en filas forman el triángulo de Pascal, y esos mismos números son los coeficientes al desarrollar (a + b)ⁿ.",
  "p.n":"n: potencia / número de intentos","p.k":"k: término / número elegido",
  "ex.coins":"🪙 Lanzar monedas","ex.grid":"🗺️ Rutas en una cuadrícula de calles","ex.area":"🟦 Modelo de área de (a + b)²","ex.team":"🏏 Elegir un equipo",
  "v.row":"fila n","v.sum":"suma de la fila","v.P":"probabilidad de exactamente k",
  "t1":"Fila {n} del triángulo de Pascal: {row}. Cada número es la suma de los dos números de arriba.",
  "t2":"C({n}, {k}) = {c}: las formas de elegir {k} entre {n}. Toda la fila suma 2ⁿ = {s}.",
  "t3.coins":"Probabilidad de exactamente {k} caras en {n} lanzamientos = {c} ÷ {s} = {P}. El centro de la fila es el resultado más probable.",
  "t3.grid":"Para ir {k} calles al este y {m} al norte hay {c} rutas más cortas: elige cuáles {k} de los {n} movimientos van al este.",
  "t3.area":"(a + b)ⁿ: el término número {k1} es C({n}, {k}) × a elevado a {m} × b elevado a {k}. Los coeficientes son la fila {n} del triángulo.",
  "t3.team":"Elegir {k} jugadores entre {n}: {c} equipos distintos. Elegir a los {m} que se quedan fuera da el mismo número.",
  "t4":"Pregunta: ¿por qué cada fila es simétrica? C({n}, {k}) = C({n}, {m}): elegir lo que tomas es lo mismo que elegir lo que dejas.",
  "q1":"En la pizarra: n = {n}, k = {k}. Halla C(n, k) y la suma de la fila n del triángulo de Pascal.",
  "q2":"Halla el coeficiente de x elevado a {k} en el desarrollo de (1 + x) elevado a {n}.",
  "q3":"Se lanza una moneda {n} veces. Halla la probabilidad de obtener exactamente {k} caras.",
  "q4":"Desarrolla (x + {b}) elevado a {m} con el triángulo de Pascal.",
  "s2a":"El término con x elevado a {k} es C({n}, {k}) × x elevado a {k}",
  "s4a":"Fila {m} del triángulo: {row}",
  "c.row":"fila {n}","c.dist":"probabilidad de k caras","c.r":"{k} al este","c.u":"{m} al norte","c.paths":"{c} rutas más cortas","c.coef":"bloques = coeficientes","c.ways":"{c} equipos posibles"
 },
 hi:{
  "t5e":"मध्य पद: {e} में n + 1 = {t} पद हैं। n सम है, इसलिए एक ही मध्य पद है: {mt}।",
  "t5o":"मध्य पद: {e} में n + 1 = {t} पद हैं। n विषम है, इसलिए दो मध्य पद हैं: {mt}।",
  "t6":"व्यापक पद: Tₖ₊₁ = C(n, k) aⁿ⁻ᵏ bᵏ। बोर्ड पर: {gt}।",
  "c.mid":"मध्य पद",
  "q5":"{e} के प्रसार में मध्य पद ज्ञात कीजिए।",
  "s5a":"कुल {t} पद हैं, इसलिए मध्य पद {m}वाँ पद है।",
  "q6":"{e} के प्रसार में {T} ज्ञात कीजिए।",
  "name":"द्विपद प्रसार और पास्कल त्रिभुज",
  "fsub":"पास्कल त्रिभुज की पंक्ति n से (a + b)ⁿ के गुणांक मिलते हैं; हर संख्या ऊपर की दो संख्याओं का योग है; पंक्ति का योग 2ⁿ है",
  "idea":"C(n, k) बताता है कि n में से k चीज़ें कितने तरीकों से चुनी जा सकती हैं। इन्हें पंक्तियों में रखने पर पास्कल त्रिभुज बनता है, और यही संख्याएँ (a + b)ⁿ के प्रसार के गुणांक हैं।",
  "p.n":"n: घात / प्रयासों की संख्या","p.k":"k: पद / चुनी गई संख्या",
  "ex.coins":"🪙 सिक्के उछालना","ex.grid":"🗺️ गलियों के जाल में रास्ते","ex.area":"🟦 (a + b)² का क्षेत्रफल मॉडल","ex.team":"🏏 टीम चुनना",
  "v.row":"पंक्ति n","v.sum":"पंक्ति का योग","v.P":"ठीक k की प्रायिकता",
  "t1":"पास्कल त्रिभुज की पंक्ति {n}: {row}। हर संख्या ऊपर की दो संख्याओं का योग है।",
  "t2":"C({n}, {k}) = {c}: {n} में से {k} चुनने के तरीके। पूरी पंक्ति का योग 2ⁿ = {s} है।",
  "t3.coins":"{n} बार उछालने पर ठीक {k} चित की प्रायिकता = {c} ÷ {s} = {P}। पंक्ति का बीच वाला परिणाम सबसे संभावित है।",
  "t3.grid":"{k} गली पूर्व और {m} गली उत्तर जाने के {c} सबसे छोटे रास्ते हैं: {n} कदमों में से कौन-से {k} पूर्व की ओर हों, यह चुनिए।",
  "t3.area":"(a + b)ⁿ: पद संख्या {k1} = C({n}, {k}) × a की घात {m} × b की घात {k}। गुणांक त्रिभुज की पंक्ति {n} हैं।",
  "t3.team":"{n} खिलाड़ियों में से {k} चुनना: {c} अलग टीमें। बाहर बैठने वाले {m} चुनने पर भी यही संख्या आती है।",
  "t4":"पूछिए: हर पंक्ति सममित क्यों है? C({n}, {k}) = C({n}, {m}): क्या लेना है चुनना, क्या छोड़ना है चुनने के बराबर है।",
  "q1":"बोर्ड पर: n = {n}, k = {k}। C(n, k) और पास्कल त्रिभुज की पंक्ति n का योग ज्ञात कीजिए।",
  "q2":"(1 + x) की घात {n} के प्रसार में x की घात {k} का गुणांक ज्ञात कीजिए।",
  "q3":"एक सिक्का {n} बार उछाला जाता है। ठीक {k} चित आने की प्रायिकता ज्ञात कीजिए।",
  "q4":"पास्कल त्रिभुज से (x + {b}) की घात {m} का प्रसार कीजिए।",
  "s2a":"x की घात {k} वाला पद = C({n}, {k}) × x की घात {k}",
  "s4a":"त्रिभुज की पंक्ति {m}: {row}",
  "c.row":"पंक्ति {n}","c.dist":"k चित की प्रायिकता","c.r":"{k} पूर्व","c.u":"{m} उत्तर","c.paths":"{c} सबसे छोटे रास्ते","c.coef":"खंड = गुणांक","c.ways":"{c} संभव टीमें"
 },
 te:{
  "t5e":"మధ్య పదం: {e} లో n + 1 = {t} పదాలు. n సరి సంఖ్య, కాబట్టి ఒకే మధ్య పదం: {mt}.",
  "t5o":"మధ్య పదాలు: {e} లో n + 1 = {t} పదాలు. n బేసి సంఖ్య, కాబట్టి రెండు మధ్య పదాలు: {mt}.",
  "t6":"సాధారణ పదం: Tₖ₊₁ = C(n, k) aⁿ⁻ᵏ bᵏ. బోర్డుపై: {gt}.",
  "c.mid":"మధ్య పదం",
  "q5":"{e} విస్తరణలో మధ్య పదం కనుగొనండి.",
  "s5a":"మొత్తం {t} పదాలు, కాబట్టి మధ్య పదం {m}వ పదం.",
  "q6":"{e} విస్తరణలో {T} కనుగొనండి.",
  "name":"ద్విపద విస్తరణ, పాస్కల్ త్రిభుజం",
  "fsub":"పాస్కల్ త్రిభుజంలో వరుస n నుంచి (a + b)ⁿ గుణకాలు వస్తాయి; ప్రతి సంఖ్య పైనున్న రెండు సంఖ్యల మొత్తం; వరుస మొత్తం 2ⁿ",
  "idea":"C(n, k) అంటే n వస్తువుల నుంచి k ఎన్ని విధాలుగా ఎంచుకోవచ్చో. వీటిని వరుసలుగా రాస్తే పాస్కల్ త్రిభుజం వస్తుంది; ఇవే సంఖ్యలు (a + b)ⁿ విస్తరణలో గుణకాలు.",
  "p.n":"n: ఘాతం / ప్రయత్నాల సంఖ్య","p.k":"k: పదం / ఎంచుకున్న సంఖ్య",
  "ex.coins":"🪙 నాణేలు ఎగరేయడం","ex.grid":"🗺️ వీధుల జాలంలో దారులు","ex.area":"🟦 (a + b)² వైశాల్య నమూనా","ex.team":"🏏 జట్టు ఎంపిక",
  "v.row":"వరుస n","v.sum":"వరుస మొత్తం","v.P":"సరిగ్గా k సంభావ్యత",
  "t1":"పాస్కల్ త్రిభుజంలో వరుస {n}: {row}. ప్రతి సంఖ్య పైనున్న రెండు సంఖ్యల మొత్తం.",
  "t2":"C({n}, {k}) = {c}: {n} నుంచి {k} ఎంచుకునే విధానాలు. మొత్తం వరుస కలిపితే 2ⁿ = {s}.",
  "t3.coins":"{n} సార్లు ఎగరేస్తే సరిగ్గా {k} బొమ్మలు వచ్చే సంభావ్యత = {c} ÷ {s} = {P}. వరుస మధ్య ఫలితమే ఎక్కువగా వస్తుంది.",
  "t3.grid":"తూర్పుకు {k} వీధులు, ఉత్తరానికి {m} వీధులు వెళ్లడానికి {c} అతి చిన్న దారులు: {n} అడుగుల్లో ఏ {k} తూర్పుకో ఎంచుకోండి.",
  "t3.area":"(a + b)ⁿ: పదం సంఖ్య {k1} = C({n}, {k}) × a ఘాతం {m} × b ఘాతం {k}. గుణకాలు త్రిభుజంలో వరుస {n}.",
  "t3.team":"{n} ఆటగాళ్ల నుంచి {k} మందిని ఎంచుకుంటే {c} వేర్వేరు జట్లు. బయట కూర్చునే {m} మందిని ఎంచుకున్నా అదే సంఖ్య.",
  "t4":"అడగండి: ప్రతి వరుస ఎందుకు సౌష్ఠవంగా ఉంటుంది? C({n}, {k}) = C({n}, {m}): ఏది తీసుకోవాలో ఎంచుకోవడం, ఏది వదలాలో ఎంచుకోవడం ఒక్కటే.",
  "q1":"బోర్డుపై: n = {n}, k = {k}. C(n, k), పాస్కల్ త్రిభుజంలో వరుస n మొత్తం కనుగొనండి.",
  "q2":"(1 + x) ఘాతం {n} విస్తరణలో x ఘాతం {k} గుణకం కనుగొనండి.",
  "q3":"ఒక నాణేన్ని {n} సార్లు ఎగరేశారు. సరిగ్గా {k} బొమ్మలు వచ్చే సంభావ్యత కనుగొనండి.",
  "q4":"పాస్కల్ త్రిభుజంతో (x + {b}) ఘాతం {m} ను విస్తరించండి.",
  "s2a":"x ఘాతం {k} ఉన్న పదం = C({n}, {k}) × x ఘాతం {k}",
  "s4a":"త్రిభుజంలో వరుస {m}: {row}",
  "c.row":"వరుస {n}","c.dist":"k బొమ్మల సంభావ్యత","c.r":"{k} తూర్పు","c.u":"{m} ఉత్తరం","c.paths":"{c} చిన్న దారులు","c.coef":"దిమ్మెలు = గుణకాలు","c.ways":"{c} సాధ్యమైన జట్లు"
 },
 ta:{
  "t5e":"நடு உறுப்பு: {e} இல் n + 1 = {t} உறுப்புகள். n இரட்டை எண், எனவே ஒரே நடு உறுப்பு: {mt}.",
  "t5o":"நடு உறுப்புகள்: {e} இல் n + 1 = {t} உறுப்புகள். n ஒற்றை எண், எனவே இரண்டு நடு உறுப்புகள்: {mt}.",
  "t6":"பொது உறுப்பு: Tₖ₊₁ = C(n, k) aⁿ⁻ᵏ bᵏ. பலகையில்: {gt}.",
  "c.mid":"நடு உறுப்பு",
  "q5":"{e} இன் விரிவில் நடு உறுப்பைக் காண்க.",
  "s5a":"மொத்தம் {t} உறுப்புகள், எனவே நடு உறுப்பு {m}-ஆவது உறுப்பு.",
  "q6":"{e} இன் விரிவில் {T} காண்க.",
  "name":"ஈருறுப்பு விரிவும் பாஸ்கல் முக்கோணமும்",
  "fsub":"பாஸ்கல் முக்கோணத்தின் வரிசை n, (a + b)ⁿ-இன் கெழுக்களைத் தரும்; ஒவ்வோர் எண்ணும் மேலே உள்ள இரண்டு எண்களின் கூடுதல்; வரிசையின் கூடுதல் 2ⁿ",
  "idea":"C(n, k) என்பது n பொருள்களிலிருந்து k-ஐத் தேர்ந்தெடுக்கும் வழிகளின் எண்ணிக்கை. இவற்றை வரிசைகளாக அடுக்கினால் பாஸ்கல் முக்கோணம் கிடைக்கும்; இதே எண்கள் (a + b)ⁿ விரிவின் கெழுக்கள்.",
  "p.n":"n: அடுக்கு / முயற்சிகளின் எண்ணிக்கை","p.k":"k: உறுப்பு / தேர்ந்தெடுத்த எண்ணிக்கை",
  "ex.coins":"🪙 நாணயம் சுண்டுதல்","ex.grid":"🗺️ தெருக் கட்டத்தில் வழிகள்","ex.area":"🟦 (a + b)² பரப்பு மாதிரி","ex.team":"🏏 அணியைத் தேர்ந்தெடுத்தல்",
  "v.row":"வரிசை n","v.sum":"வரிசைக் கூடுதல்","v.P":"சரியாக k-இன் நிகழ்தகவு",
  "t1":"பாஸ்கல் முக்கோணத்தின் வரிசை {n}: {row}. ஒவ்வோர் எண்ணும் மேலே உள்ள இரண்டு எண்களின் கூடுதல்.",
  "t2":"C({n}, {k}) = {c}: {n}-இலிருந்து {k}-ஐத் தேர்ந்தெடுக்கும் வழிகள். முழு வரிசையின் கூடுதல் 2ⁿ = {s}.",
  "t3.coins":"{n} முறை சுண்டினால் சரியாக {k} தலைகள் விழும் நிகழ்தகவு = {c} ÷ {s} = {P}. வரிசையின் நடுவில் உள்ள முடிவே அதிக வாய்ப்புடையது.",
  "t3.grid":"கிழக்கே {k} தெருக்கள், வடக்கே {m} தெருக்கள் செல்ல {c} மிகக் குறுகிய வழிகள்: {n} நகர்வுகளில் எந்த {k} கிழக்கே எனத் தேர்ந்தெடுக்கவும்.",
  "t3.area":"(a + b)ⁿ: உறுப்பு எண் {k1} = C({n}, {k}) × a-இன் அடுக்கு {m} × b-இன் அடுக்கு {k}. கெழுக்கள் முக்கோணத்தின் வரிசை {n}.",
  "t3.team":"{n} வீரர்களில் {k} பேரைத் தேர்ந்தெடுத்தால் {c} வெவ்வேறு அணிகள். வெளியே இருக்கும் {m} பேரைத் தேர்ந்தெடுத்தாலும் அதே எண்ணிக்கை.",
  "t4":"கேளுங்கள்: ஒவ்வொரு வரிசையும் ஏன் சமச்சீராக உள்ளது? C({n}, {k}) = C({n}, {m}): எதை எடுப்பது எனத் தேர்வதும் எதை விடுவது எனத் தேர்வதும் ஒன்றே.",
  "q1":"பலகையில்: n = {n}, k = {k}. C(n, k)-ஐயும் பாஸ்கல் முக்கோணத்தின் வரிசை n-இன் கூடுதலையும் காண்க.",
  "q2":"(1 + x)-இன் அடுக்கு {n} விரிவில் x-இன் அடுக்கு {k} உடைய உறுப்பின் கெழுவைக் காண்க.",
  "q3":"ஒரு நாணயம் {n} முறை சுண்டப்படுகிறது. சரியாக {k} தலைகள் விழும் நிகழ்தகவைக் காண்க.",
  "q4":"பாஸ்கல் முக்கோணம் மூலம் (x + {b})-இன் அடுக்கு {m}-ஐ விரிவாக்குக.",
  "s2a":"x-இன் அடுக்கு {k} உடைய உறுப்பு = C({n}, {k}) × x-இன் அடுக்கு {k}",
  "s4a":"முக்கோணத்தின் வரிசை {m}: {row}",
  "c.row":"வரிசை {n}","c.dist":"k தலைகளின் நிகழ்தகவு","c.r":"{k} கிழக்கு","c.u":"{m} வடக்கு","c.paths":"{c} குறுகிய வழிகள்","c.coef":"கட்டைகள் = கெழுக்கள்","c.ways":"{c} இயலும் அணிகள்"
 },
 kn:{
  "t5e":"ಮಧ್ಯ ಪದ: {e} ನಲ್ಲಿ n + 1 = {t} ಪದಗಳಿವೆ. n ಸಮ ಸಂಖ್ಯೆ, ಆದ್ದರಿಂದ ಒಂದೇ ಮಧ್ಯ ಪದ: {mt}.",
  "t5o":"ಮಧ್ಯ ಪದಗಳು: {e} ನಲ್ಲಿ n + 1 = {t} ಪದಗಳಿವೆ. n ಬೆಸ ಸಂಖ್ಯೆ, ಆದ್ದರಿಂದ ಎರಡು ಮಧ್ಯ ಪದಗಳು: {mt}.",
  "t6":"ಸಾಮಾನ್ಯ ಪದ: Tₖ₊₁ = C(n, k) aⁿ⁻ᵏ bᵏ. ಫಲಕದಲ್ಲಿ: {gt}.",
  "c.mid":"ಮಧ್ಯ ಪದ",
  "q5":"{e} ಯ ವಿಸ್ತರಣೆಯಲ್ಲಿ ಮಧ್ಯ ಪದವನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s5a":"ಒಟ್ಟು {t} ಪದಗಳು, ಆದ್ದರಿಂದ ಮಧ್ಯ ಪದ {m}ನೇ ಪದ.",
  "q6":"{e} ಯ ವಿಸ್ತರಣೆಯಲ್ಲಿ {T} ಕಂಡುಹಿಡಿಯಿರಿ.",
  "name":"ದ್ವಿಪದ ವಿಸ್ತರಣೆ ಮತ್ತು ಪ್ಯಾಸ್ಕಲ್ ತ್ರಿಭುಜ",
  "fsub":"ಪ್ಯಾಸ್ಕಲ್ ತ್ರಿಭುಜದ ಸಾಲು n, (a + b)ⁿ ನ ಸಹಗುಣಕಗಳನ್ನು ಕೊಡುತ್ತದೆ; ಪ್ರತಿ ಸಂಖ್ಯೆ ಮೇಲಿನ ಎರಡು ಸಂಖ್ಯೆಗಳ ಮೊತ್ತ; ಸಾಲಿನ ಮೊತ್ತ 2ⁿ",
  "idea":"C(n, k) ಎಂದರೆ n ವಸ್ತುಗಳಿಂದ k ಅನ್ನು ಆರಿಸುವ ವಿಧಾನಗಳ ಸಂಖ್ಯೆ. ಇವನ್ನು ಸಾಲುಗಳಲ್ಲಿ ಜೋಡಿಸಿದರೆ ಪ್ಯಾಸ್ಕಲ್ ತ್ರಿಭುಜ; ಇದೇ ಸಂಖ್ಯೆಗಳು (a + b)ⁿ ವಿಸ್ತರಣೆಯ ಸಹಗುಣಕಗಳು.",
  "p.n":"n: ಘಾತ / ಪ್ರಯತ್ನಗಳ ಸಂಖ್ಯೆ","p.k":"k: ಪದ / ಆರಿಸಿದ ಸಂಖ್ಯೆ",
  "ex.coins":"🪙 ನಾಣ್ಯ ಚಿಮ್ಮುವುದು","ex.grid":"🗺️ ಬೀದಿ ಜಾಲದಲ್ಲಿ ದಾರಿಗಳು","ex.area":"🟦 (a + b)² ವಿಸ್ತೀರ್ಣ ಮಾದರಿ","ex.team":"🏏 ತಂಡ ಆಯ್ಕೆ",
  "v.row":"ಸಾಲು n","v.sum":"ಸಾಲಿನ ಮೊತ್ತ","v.P":"ನಿಖರವಾಗಿ k ನ ಸಂಭವನೀಯತೆ",
  "t1":"ಪ್ಯಾಸ್ಕಲ್ ತ್ರಿಭುಜದ ಸಾಲು {n}: {row}. ಪ್ರತಿ ಸಂಖ್ಯೆ ಮೇಲಿನ ಎರಡು ಸಂಖ್ಯೆಗಳ ಮೊತ್ತ.",
  "t2":"C({n}, {k}) = {c}: {n} ರಿಂದ {k} ಆರಿಸುವ ವಿಧಾನಗಳು. ಇಡೀ ಸಾಲಿನ ಮೊತ್ತ 2ⁿ = {s}.",
  "t3.coins":"{n} ಬಾರಿ ಚಿಮ್ಮಿದಾಗ ನಿಖರವಾಗಿ {k} ತಲೆಗಳ ಸಂಭವನೀಯತೆ = {c} ÷ {s} = {P}. ಸಾಲಿನ ಮಧ್ಯದ ಫಲಿತಾಂಶವೇ ಹೆಚ್ಚು ಸಾಧ್ಯ.",
  "t3.grid":"ಪೂರ್ವಕ್ಕೆ {k} ಬೀದಿ, ಉತ್ತರಕ್ಕೆ {m} ಬೀದಿ ಹೋಗಲು {c} ಅತಿ ಚಿಕ್ಕ ದಾರಿಗಳು: {n} ಹೆಜ್ಜೆಗಳಲ್ಲಿ ಯಾವ {k} ಪೂರ್ವಕ್ಕೆ ಎಂದು ಆರಿಸಿ.",
  "t3.area":"(a + b)ⁿ: ಪದ ಸಂಖ್ಯೆ {k1} = C({n}, {k}) × a ನ ಘಾತ {m} × b ನ ಘಾತ {k}. ಸಹಗುಣಕಗಳು ತ್ರಿಭುಜದ ಸಾಲು {n}.",
  "t3.team":"{n} ಆಟಗಾರರಿಂದ {k} ಜನರನ್ನು ಆರಿಸಿದರೆ {c} ಬೇರೆ ಬೇರೆ ತಂಡಗಳು. ಹೊರಗೆ ಕೂರುವ {m} ಜನರನ್ನು ಆರಿಸಿದರೂ ಅದೇ ಸಂಖ್ಯೆ.",
  "t4":"ಕೇಳಿ: ಪ್ರತಿ ಸಾಲು ಏಕೆ ಸಮಮಿತೀಯ? C({n}, {k}) = C({n}, {m}): ಏನು ತೆಗೆದುಕೊಳ್ಳಬೇಕು ಎಂದು ಆರಿಸುವುದು, ಏನು ಬಿಡಬೇಕು ಎಂದು ಆರಿಸುವುದು ಒಂದೇ.",
  "q1":"ಫಲಕದಲ್ಲಿ: n = {n}, k = {k}. C(n, k) ಮತ್ತು ಪ್ಯಾಸ್ಕಲ್ ತ್ರಿಭುಜದ ಸಾಲು n ನ ಮೊತ್ತ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"(1 + x) ನ ಘಾತ {n} ವಿಸ್ತರಣೆಯಲ್ಲಿ x ನ ಘಾತ {k} ಇರುವ ಪದದ ಸಹಗುಣಕ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"ಒಂದು ನಾಣ್ಯವನ್ನು {n} ಬಾರಿ ಚಿಮ್ಮಲಾಗಿದೆ. ನಿಖರವಾಗಿ {k} ತಲೆಗಳು ಬರುವ ಸಂಭವನೀಯತೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"ಪ್ಯಾಸ್ಕಲ್ ತ್ರಿಭುಜದಿಂದ (x + {b}) ನ ಘಾತ {m} ಅನ್ನು ವಿಸ್ತರಿಸಿ.",
  "s2a":"x ನ ಘಾತ {k} ಇರುವ ಪದ = C({n}, {k}) × x ನ ಘಾತ {k}",
  "s4a":"ತ್ರಿಭುಜದ ಸಾಲು {m}: {row}",
  "c.row":"ಸಾಲು {n}","c.dist":"k ತಲೆಗಳ ಸಂಭವನೀಯತೆ","c.r":"{k} ಪೂರ್ವ","c.u":"{m} ಉತ್ತರ","c.paths":"{c} ಚಿಕ್ಕ ದಾರಿಗಳು","c.coef":"ತುಂಡುಗಳು = ಸಹಗುಣಕಗಳು","c.ways":"{c} ಸಾಧ್ಯ ತಂಡಗಳು"
 }
},
// words a teacher may type: law = the topic, ex.<id> = each example; binw = route boost; the other groups are read by parse()
kw:{
  en:{law:["pascal's triangle","pascal triangle","binomial"],
    ex:{coins:["coin","toss","heads"],grid:["grid","blocks east","shortest route","paths on"],area:["area model","(a + b)²","(a+b)²","(a + b)^2","(a+b)^2"],team:["team","players"]},
    param:{n:["power"]},
    binw:["pascal's triangle","pascal triangle","binomial"],
    na:["toss","time","coin","flip","player","people","student","member","children","step"],nb:["row ","power ","to the "],ka:["head","chosen","selected","picked","tail"],kb:["exactly","team of","choose","pick ","select","term "],
    rw:["east","right","across"],uw:["north","up"]},
  es:{law:["triángulo de pascal","binomio","binomial"],
    ex:{coins:["moneda"],grid:["cuadrícula","calles al este","rutas"],area:["modelo de área","(a + b)²"],team:["equipo","jugadores"]},
    binw:["triángulo de pascal","binomio"],
    na:["veces","lanzamiento","moneda","jugador","persona","alumno"],nb:["fila ","potencia "],ka:["cara","elegido"],kb:["exactamente","equipo de","elegir","elige"],
    rw:["este","derecha"],uw:["norte","arriba"]},
  hi:{law:["पास्कल त्रिभुज","द्विपद"],
    ex:{coins:["सिक्का","सिक्के","चित"],grid:["गलियों","रास्ते","जाल"],area:["क्षेत्रफल मॉडल"],team:["टीम","खिलाड़ी"]},
    binw:["पास्कल त्रिभुज","द्विपद"],
    na:["बार","सिक्के","खिलाड़ी","लोग","विद्यार्थी"],nb:["पंक्ति","घात"],ka:["चित","चुने"],kb:["ठीक","चुनें"],
    rw:["दाएँ","दाईं","पूर्व"],uw:["ऊपर","उत्तर"]},
  te:{law:["పాస్కల్ త్రిభుజ","ద్విపద"],
    ex:{coins:["నాణెం","నాణే","బొమ్మ"],grid:["వీధుల","దారులు","జాలం"],area:["వైశాల్య నమూనా"],team:["జట్టు","ఆటగాళ్ల"]},
    binw:["పాస్కల్ త్రిభుజ","ద్విపద"],
    na:["సార్లు","నాణే","మంది ఆట","ఆటగాళ్ల","విద్యార్థు"],nb:["వరుస","ఘాతం"],ka:["బొమ్మ","మందిని"],kb:["సరిగ్గా"],
    rw:["కుడి","తూర్పు"],uw:["పైకి","ఉత్తర"]},
  ta:{law:["பாஸ்கல் முக்கோண","ஈருறுப்பு"],
    ex:{coins:["நாணய","தலைகள்"],grid:["தெருக் கட்ட","வழிகள்"],area:["பரப்பு மாதிரி"],team:["அணி","வீரர்"]},
    binw:["பாஸ்கல் முக்கோண","ஈருறுப்பு"],
    na:["முறை","நாணய","வீரர்","மாணவர்"],nb:["வரிசை","அடுக்கு"],ka:["தலை","பேரை"],kb:["சரியாக"],
    rw:["வலது","கிழக்கு"],uw:["மேலே","வடக்கு"]},
  kn:{law:["ಪ್ಯಾಸ್ಕಲ್ ತ್ರಿಭುಜ","ದ್ವಿಪದ"],
    ex:{coins:["ನಾಣ್ಯ","ತಲೆಗಳ"],grid:["ಜಾಲದಲ್ಲಿ","ದಾರಿಗಳು","ಬೀದಿ"],area:["ವಿಸ್ತೀರ್ಣ ಮಾದರಿ"],team:["ತಂಡ","ಆಟಗಾರ"]},
    binw:["ಪ್ಯಾಸ್ಕಲ್ ತ್ರಿಭುಜ","ದ್ವಿಪದ"],
    na:["ಬಾರಿ","ನಾಣ್ಯ","ಆಟಗಾರ","ವಿದ್ಯಾರ್ಥಿ"],nb:["ಸಾಲು","ಘಾತ"],ka:["ತಲೆ","ಜನರನ್ನು"],kb:["ನಿಖರವಾಗಿ"],
    rw:["ಬಲಕ್ಕೆ","ಪೂರ್ವ"],uw:["ಮೇಲಕ್ಕೆ","ಉತ್ತರ"]}
}
});
})(window.TB);
