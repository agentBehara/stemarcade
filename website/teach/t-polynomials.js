// Polynomials: Degree, Zeros, Operations & the Remainder Theorem — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers,
// talk points, problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='polynomials', tx=TB.tr(ID);
const GAT=function(p,r,ex){ return [tx('g1')]; }, GAP=function(p,r,ex){ const rr=pick([1,2,3,-1,-2]), k=pick([1,2,3]), b=-rr, sx=rr<0?'+ '+(-rr):'− '+rr;
  return [{q:tx('qf',{f:`(x ${sx})(x² + ${k*k})`}),steps:[tx('sf1'),`x ${sx} = 0 → x = ${rr}; x² = −${k*k} → x = ±${k}i`],ans:`x = ${rr}, ${k}i, −${k}i`}]; };
const DEG={candle:1,fountain:2,coaster:3,box:3,divide:3};
const SUP=['','','²','³','⁴'];
const f2=v=>(v<-1e-9?'−':'')+fmt(Math.abs(v)<1e-9?0:Math.abs(v),2);
// polynomial text from coefficients (highest power first), variable x
function ptxt(cs,vr){ vr=vr||'x'; const n=cs.length-1; let s=''; cs.forEach((a,i)=>{ const pw=n-i; if(Math.abs(a)<1e-9) return; const neg=a<0, m=Math.abs(a);
  const coef=(Math.abs(m-1)<1e-9&&pw>0)?'':f2(m); const term=coef+(pw>0?vr+SUP[pw]:'');
  s+=s?(neg?' − ':' + ')+term:(neg?'−':'')+term; }); return s||'0'; }
const factor=(k,zs)=>(Math.abs(k-1)<1e-9?'':Math.abs(k+1)<1e-9?'−':k<0?'−'+f2(-k):f2(k))+zs.map(z=>Math.abs(z)<1e-9?'x':'(x '+(z<0?'+ ':'− ')+f2(Math.abs(z))+')').join('');
const evalp=(cs,x)=>cs.reduce((s,a)=>s*x+a,0);
TB.topic({
id:ID, subj:'math', ord:133, short:"p(x) = aₙxⁿ + … + a₁x + a₀",
hint:[],
formula:'p(x) = k(x − α)(x − β)(x − γ)',
params:{ k:{l:'p.k',u:'',min:-4,max:4,step:0.25}, z1:{l:'p.z1',u:'',min:-12,max:12,step:0.5}, z2:{l:'p.z2',u:'',min:-12,max:12,step:0.5}, z3:{l:'p.z3',u:'',min:-12,max:12,step:0.5}, a:{l:'p.a',u:'',min:-6,max:6,step:0.5} },
examples:[
  {id:'candle',set:{k:-1.5,z1:8,z2:0,z3:0,a:2}},
  {id:'fountain',set:{k:-1,z1:-2,z2:3,z3:0,a:1}},
  {id:'coaster',set:{k:0.5,z1:-3,z2:-1,z3:2,a:1}},
  {id:'box',set:{k:4,z1:0,z2:6,z3:10,a:2}},
  {id:'divide',set:{k:1,z1:-2,z2:1,z3:3,a:2}}
],
calc(p){ return {k:+p.k||0,z:[+p.z1||0,+p.z2||0,+p.z3||0],a:+p.a||0}; },
poly(p,ex){ const r=this.calc(p), n=DEG[ex.id]||3, zs=r.z.slice(0,n), k=r.k;
  let cs=[k]; zs.forEach(z=>{ const nx=cs.concat([0]); for(let i=1;i<nx.length;i++) nx[i]-=z*cs[i-1]; cs=nx; });
  // synthetic division by (x − a)
  const q=[]; let acc=0; cs.forEach((c,i)=>{ acc=acc*r.a+c; if(i<cs.length-1) q.push(acc); }); const rem=acc;
  const e1=zs.reduce((s,z)=>s+z,0), e2=n===3?zs[0]*zs[1]+zs[1]*zs[2]+zs[0]*zs[2]:n===2?zs[0]*zs[1]:0, e3=zs.reduce((s,z)=>s*z,1);
  const uniq=[...new Set(zs.map(z=>+z.toFixed(6)))];
  return {n,k,zs,cs,q,rem,pa:evalp(cs,r.a),a:r.a,e1,e2,e3,uniq,txt:ptxt(cs,ex.id==='candle'?'t':'x'),fac:factor(k,zs)}; },
vals(p,r0,ex){ const P=this.poly(p,ex), rows=[['p(x)',P.txt],[tx('v.deg'),String(Math.abs(P.k)<1e-9?'—':P.n)],[tx('v.zeros'),P.zs.map(f2).join(', ')]];
  if(P.n===2) rows.push(['α + β, αβ',f2(P.e1)+', '+f2(P.e2)]);
  if(P.n===3&&ex.id!=='box') rows.push(['α + β + γ, αβγ',f2(P.e1)+', '+f2(P.e3)]);
  if(ex.id==='divide') rows.push(['p('+f2(P.a)+')',f2(P.pa)],[tx('v.quot'),ptxt(P.q)]);
  if(ex.id==='box'){ const x=P.zs.length?Math.min(...P.zs.filter(z=>z>0),6)/3:1; rows.push(['V('+f2(x)+')',f2(evalp(P.cs,x))+' cm³']); }
  return rows; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const S=(k,v)=>tx('sw.'+k,v), out=[], P=this.poly(p,ex), id=ex.id, zs=P.zs.map(f2), zl=zs.length>1?S('and',{a:zs.slice(0,-1).join(', '),b:zs[zs.length-1]}):zs[0], dz=P.uniq.length;
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and formulas are filled in with {placeholders}.
  const vr=id==='candle'?'t':'x', fx=id==='candle'?'h(t)':id==='box'?'V(x)':'p(x)';
  out.push(id==='box'?S('ex_box',{f:P.fac}):S('ex_'+(['candle','fountain','coaster','divide'].includes(id)?id:'divide'),{t:P.txt,a:f2(P.a)}));
  out.push(S('idea',{v:vr}));
  if(Math.abs(P.k)<1e-9){ out.push(S('k0',{fx,v:vr})); out.push(S('k0Try')); return out; }
  if(id==='candle'){ out.push(S(P.k>0?'linUp':'lin',{k:f2(P.k)}));
    out.push(S(P.zs[0]>0?'czPos':P.zs[0]<0?'czNeg':'cz0',{z:zs[0]}));
    out.push(S('candleTry')); return out; }
  if(id==='fountain'){ out.push(S(dz===1?'fz1':'fz2',{f:P.fac,zl})+(P.k>0?' '+S('fUp'):''));
    out.push(S('fSum',{s:f2(P.e1),p:f2(P.e2)}));
    out.push(S('fTry')); return out; }
  if(id==='coaster'){ out.push(S(dz>=3?'cf3':dz===1?'cfRep1':'cfRepN',{f:P.fac,zl,d:dz}));
    out.push(S(P.k>0?'ckUp':'ckDown',{k:f2(P.k)}));
    out.push(S('cTry')); return out; }
  if(id==='box'){ const x=P.zs.length?Math.min(...P.zs.filter(z=>z>0),6)/3:1, V=evalp(P.cs,x);
    out.push(S('bDeg',{zl}));
    out.push(S(V<0?'bVneg':'bV',{x:f2(x),V:f2(V)}));
    out.push(S('bTry')); return out; }
  out.push(S('rem',{a:f2(P.a),pa:f2(P.pa)}));
  out.push(S('quot',{q:ptxt(P.q)})+' '+S(Math.abs(P.pa)<1e-9?'fac':'nofac',{a:f2(P.a)}));
  out.push(S('dTry'));
  return out; },
talk(p,r,ex){ return this.talkB(p,r,ex).concat(GAT.call(this,p,r,ex)); },
talkB(p,r0,ex){ const P=this.poly(p,ex), o={p:P.txt,f:P.fac,n:P.n,z:P.zs.map(f2).join(', '),s:f2(P.e1),pr:f2(P.e2),t:f2(P.e3),a:f2(P.a),r:f2(P.pa),q:ptxt(P.q),k:f2(P.k),
    b:f2(P.cs[1]||0),c:f2(P.cs[2]||0),A:f2(P.cs[0]),u:P.uniq.length,z1:f2(P.zs[0])};
  const end=tx(P.k>0?'t.endup':P.k<0?'t.enddown':'t.zero',o);
  if(ex.id==='candle') return [tx('t1.candle',o),tx('t2.terms'),tx('t3.candle',o),tx('t4.count',o)];
  if(ex.id==='fountain') return [tx('t1.fountain',o),tx('t2.sumprod',o),tx('t3.fountain'),tx('t4.count',o),end];
  if(ex.id==='coaster') return [tx('t1.coaster',o),tx('t4.count',o),end,tx('t2.terms'),tx('t3.coaster')];
  if(ex.id==='box') return [tx('t1.box',o),tx('t2.box'),tx('t3.box'),tx('t2.terms')];
  return [tx('t1.divide',o),tx('t2.divide',o),tx('t3.divide'),tx('t4.divide')]; },
draw(c,W,H,p,r0,t,ex){
  const P=this.poly(p,ex), fin=t>=999, ph=fin?1:(t%8)/8, k=fin?1:clamp(ph/0.6,0,1);
  sky(c,W,H);
  const pts=P.zs.concat(ex.id==='divide'?[P.a]:[]); let x0=Math.min(-1,...pts)-2, x1=Math.max(1,...pts)+2; if(ex.id==='box'){ x0=-1; x1=Math.max(8,...pts)+1; }
  const N=120; let ys=[]; for(let i=0;i<=N;i++){ const x=x0+(x1-x0)*i/N; ys.push(evalp(P.cs,x)); }
  let y0=Math.min(0,...ys), y1=Math.max(0,...ys); if(y1-y0<1e-6){ y0-=1; y1+=1; } const pad=(y1-y0)*0.08; y0-=pad; y1+=pad;
  const gx=60, gy=60, gw=560, gh=420, X=x=>gx+(x-x0)/(x1-x0)*gw, Y=y=>gy+gh-(y-y0)/(y1-y0)*gh;
  // object hint
  if(ex.id==='candle'){ const h=clamp(evalp(P.cs,fin?0:(t%8)),0,1e9); c.fillStyle='#fff3e0'; const hh=clamp(h/Math.max(evalp(P.cs,0),1e-6),0,1)*140; c.fillRect(W-150,470-hh,40,hh); c.fillStyle='#ffb300'; c.beginPath(); c.ellipse(W-130,462-hh,8,16,0,0,7); c.fill(); }
  if(ex.id==='coaster'){ c.fillStyle='#e53935'; }
  c.strokeStyle=THEME.grid; c.lineWidth=1; for(let i=Math.ceil(x0);i<=x1;i++){ c.beginPath(); c.moveTo(X(i),gy); c.lineTo(X(i),gy+gh); c.stroke(); }
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx,Y(0)); c.lineTo(gx+gw,Y(0)); c.moveTo(X(0),gy); c.lineTo(X(0),gy+gh); c.stroke();
  c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='center'; const st=Math.max(1,Math.round((x1-x0)/12)); for(let i=Math.ceil(x0/st)*st;i<=x1;i+=st) c.fillText(String(i),X(i),Math.min(Y(0)+16,gy+gh+14));
  // the curve, drawn left to right
  const col=ex.id==='fountain'?'#4fc3f7':ex.id==='coaster'?'#ef5350':ex.id==='box'?'#a1887f':THEME.gold;
  c.save(); c.beginPath(); c.rect(gx,gy,gw,gh); c.clip(); c.strokeStyle=col; c.lineWidth=4; c.beginPath(); const last=Math.round(N*k);
  for(let i=0;i<=last;i++){ const x=x0+(x1-x0)*i/N, y=ys[i]; i?c.lineTo(X(x),Y(y)):c.moveTo(X(x),Y(y)); } c.stroke();
  if(ex.id==='coaster'&&!fin){ const i=Math.round(N*((t*0.12)%1)); c.fillStyle='#ffd54f'; c.fillRect(X(x0+(x1-x0)*i/N)-10,Y(ys[i])-16,20,12); }
  if(ex.id==='box'){ c.fillStyle=THEME.good; c.globalAlpha=0.15; const zp=P.zs.filter(z=>z>0); const xm=zp.length?Math.min(...zp):0; c.fillRect(X(0),gy,X(xm)-X(0),gh); c.globalAlpha=1; }
  c.restore();
  // zeros
  P.zs.forEach((z,i)=>{ if(k<1&&!fin) return; c.fillStyle=THEME.gold; c.beginPath(); c.arc(X(z),Y(0),7,0,7); c.fill(); label(c,f2(z),X(z),Y(0)+(i%2?28:-26),THEME.gold,14); });
  if(ex.id==='divide'){ const ya=P.pa; c.setLineDash([6,5]); c.strokeStyle=THEME.force; c.lineWidth=2; c.beginPath(); c.moveTo(X(P.a),Y(0)); c.lineTo(X(P.a),Y(ya)); c.stroke(); c.setLineDash([]);
    c.fillStyle=THEME.force; c.beginPath(); c.arc(X(P.a),Y(ya),7,0,7); c.fill(); label(c,'p('+f2(P.a)+') = '+f2(ya),X(P.a),clamp(Y(ya)-24,20,520),THEME.force,15); }
  // end behaviour arrows
  if(P.n>=2&&Math.abs(P.k)>1e-9){ const up=P.k>0; arrow(c,gx+gw-30,up?gy+60:gy+gh-60,gx+gw-10,up?gy+20:gy+gh-20,THEME.vel); const lu=P.n%2===0?up:!up; arrow(c,gx+30,lu?gy+60:gy+gh-60,gx+10,lu?gy+20:gy+gh-20,THEME.vel); }
  const lines=['p(x) = '+P.txt,'= '+P.fac,tx('c.deg',{n:P.n})+', '+tx('c.zeros',{u:P.uniq.length})];
  if(ex.id==='divide') lines.push('p(x) = (x '+(P.a<0?'+ ':'− ')+f2(Math.abs(P.a))+')('+ptxt(P.q)+') '+(P.rem<-1e-9?'− ':'+ ')+f2(Math.abs(P.rem)));
  if(P.n===2) lines.push('α + β = −b ÷ a = '+f2(P.e1),'αβ = c ÷ a = '+f2(P.e2));
  readout(c,lines,W-330,24); },
problems(p,r,ex){ return this.problemsB(p,r,ex).concat(GAP.call(this,p,r,ex)); },
problemsB(p,r0,ex){ const P=this.poly(p,ex); let cur;
  if(ex.id==='candle') cur={from:true,q:tx('q1.candle',{p:P.txt}),steps:[P.txt+' = 0',`t = ${f2(P.zs[0])}`],ans:tx('a1.candle',{z:f2(P.zs[0])})};
  else if(ex.id==='fountain') cur={from:true,q:tx('q1.fountain',{p:P.txt}),steps:['α + β = −b ÷ a, αβ = c ÷ a',`α + β = ${f2(-(P.cs[1]||0))} ÷ ${f2(P.cs[0])} = ${f2(P.e1)}`,`αβ = ${f2(P.cs[2]||0)} ÷ ${f2(P.cs[0])} = ${f2(P.e2)}`],ans:`${f2(P.e1)}, ${f2(P.e2)}`};
  else if(ex.id==='box') cur={from:true,q:tx('q1.box',{f:P.fac}),steps:[tx('s.mult'),P.fac+' = '+P.txt],ans:P.txt};
  else if(ex.id==='divide') cur={from:true,q:tx('q1.divide',{p:P.txt,a:f2(P.a)}),steps:[tx('s.rem'),`p(${f2(P.a)}) = ${f2(P.pa)}`,tx('s.quot',{q:ptxt(P.q)})],ans:tx('a.rem',{r:f2(P.rem)})};
  else cur={from:true,q:tx('q1.coaster',{f:P.fac}),steps:[tx('s.zero'),P.zs.map(z=>'x = '+f2(z)).join(', ')],ans:P.zs.map(f2).join(', ')};
  const D=pick([[5,0,-2,7],[3,4,0,-1],[-2,0,0,9]]); const pt=ptxt(D), dg=D.findIndex(v=>v!==0), nterms=D.filter(v=>v!==0).length;
  const q2={q:tx('q2',{p:pt}),steps:[tx('s2a'),tx('s2b',{t:nterms})],ans:tx('a2',{d:3-dg,t:nterms})};
  const R=pick([[2,3],[1,5],[-2,4],[3,-4],[-1,-6]]); const S=R[0]+R[1], Pr=R[0]*R[1], qp=ptxt([1,-S,Pr]);
  const q3={q:tx('q3',{p:qp}),steps:['α + β = −b ÷ a, αβ = c ÷ a',`α + β = ${S}, αβ = ${Pr}`,tx('s3c',{a:R[0],b:R[1]})],ans:`${S}, ${Pr}`};
  const a4=pick([1,2,3,-1,-2]), b4=pick([-2,3,4,-5]), c4=pick([1,-3,6]), cs4=[1,0,b4,c4], p4=ptxt(cs4);
  const q4={q:tx('q4',{p:p4,a:a4}),steps:[tx('s.rem'),`p(${a4}) = ${a4}³ ${b4<0?'−':'+'} ${Math.abs(b4)}(${a4}) ${c4<0?'−':'+'} ${Math.abs(c4)} = ${evalp(cs4,a4)}`],ans:tx('a.rem',{r:evalp(cs4,a4)})};
  const F=pick([[2,-1,-6],[1,-3,2],[3,1,-4],[2,5,-3]]); const r5=pick([1,2,-1,-2]), v5=evalp([1,F[1],F[2]],r5);
  const q5={q:tx('q5',{p:ptxt([1,F[1],F[2]]),r:r5}),steps:[tx('s5a',{r:r5}),`p(${r5}) = ${v5}`],ans:tx(v5===0?'a5y':'a5n')};
  const a6=pick([2,3,-1]), b6=pick([1,2,4]), c6=pick([3,5,-2]); const m6=[1,-b6+a6,c6-a6*b6,a6*c6];
  const q6={q:tx('q6',{f:`(x ${a6<0?'−':'+'} ${Math.abs(a6)})(${ptxt([1,-b6,c6])})`}),steps:[tx('s.mult'),ptxt(m6)],ans:ptxt(m6)};
  const a7=pick([2,3,4,5]);
  const q7={q:tx('q7',{p:`(x² − ${a7*a7}) ÷ (x − ${a7})`}),steps:[`x² − ${a7*a7} = (x − ${a7})(x + ${a7})`,tx('s7')],ans:`x + ${a7}`};
  return [cur,q2,q3,q4,q5,q6,q7]; },
parse(q,nums,setP,x){ const ex=x.ex, n=DEG[ex.id]||3;
  const dv=q.match(/x\s*([-−+])\s*(\d+(?:\.\d+)?)/); let used=null;
  if(dv&&x.has(q,x.KW.divw||[])){ const v=+dv[2]*(dv[1]==='+'?-1:1); setP('a',v,'x − a: a = '+f2(v)); used=+dv[2]; }
  const bare=nums.filter(n0=>!n0.kind||n0.kind==='length'); bare.forEach(n0=>{ if(!n0.kind) n0.kind='used'; }); let vs=bare.map(n0=>n0.v).filter(v=>Math.abs(v)!==used);
  if(ex.id==='box'&&vs.length>=2){ setP('k',4); setP('z1',0); setP('z2',Math.min(vs[0],vs[1])/2); setP('z3',Math.max(vs[0],vs[1])/2); return; }
  if(ex.id==='divide'&&used!=null) return;
  vs.slice(0,n).forEach((v,i)=>setP('z'+(i+1),v)); },
tests:[
  ["en","linear polynomial: a candle burns out after 8 hours, zero of the polynomial","candle",{"z1":8}],
  ["en","quadratic polynomial with zeros -2 and 3: fountain jet, sum and product of zeroes","fountain",{"z1":-2,"z2":3}],
  ["en","cubic polynomial roller coaster with zeros -3, -1 and 2","coaster",{"z1":-3,"z2":-1,"z3":2}],
  ["en","open box from a 12 cm by 20 cm sheet: volume polynomial","box",{"z2":6,"z3":10}],
  ["en","remainder theorem: divide the polynomial by x - 2","divide",{"a":2}],
  ["es","polinomio con ceros -2 y 3: chorro de una fuente","fountain",{"z1":-2,"z2":3}],
  ["es","teorema del resto: dividir el polinomio entre x - 2","divide",{"a":2}],
  ["hi","बहुपद के शून्यक -3, -1 और 2: रोलर कोस्टर","coaster",{"z1":-3,"z2":-1,"z3":2}],
  ["hi","शेषफल प्रमेय: बहुपद को x - 2 से भाग दीजिए","divide",{"a":2}],
  ["te","బహుపది శూన్యాలు -2, 3: ఫౌంటెన్ నీటి ధార","fountain",{"z1":-2,"z2":3}],
  ["ta","நேரியல் பல்லுறுப்புக்கோவையின் பூச்சியம்: 8 மணி நேரத்தில் மெழுகுவர்த்தி தீரும்","candle",{"z1":8}],
  ["kn","ಬಹುಪದಿ: 12 cm, 20 cm ಹಾಳೆಯಿಂದ ತೆರೆದ ಪೆಟ್ಟಿಗೆ","box",{"z2":6,"z3":10}]
],
i18n:{
 en:{
   "sw.and":"{a} and {b}","sw.ex_candle":"A candle burns down steadily. Its height after t hours is h(t) = {t}.","sw.ex_fountain":"A fountain jet's height is p(x) = {t}, where x is how far along the ground the water has gone.","sw.ex_coaster":"A roller-coaster track's height above the ground line is p(x) = {t}.","sw.ex_box":"Cut squares of side x cm from the corners of a card sheet and fold up a box. Its volume is V(x) = {f} cm³ (cubic centimetres).","sw.ex_divide":"Divide p(x) = {t} by (x − {a}).","sw.idea":"A <b>polynomial</b> adds up terms like 3{v}² or −5. Its <b>degree</b> is the highest power. Its <b>zeros</b> are the values that make it 0: where the graph meets the axis.","sw.k0":"With k = 0 every term is 0, so {fx} = 0 for every {v}: the graph lies flat on the axis.","sw.k0Try":"Try it: move k away from 0. The curve comes back.","sw.lin":"Degree 1: a straight line. Each hour the height changes by {k}.","sw.linUp":"Degree 1: a straight line. Each hour the height changes by {k} (going up, which a burning candle cannot do).","sw.czPos":"It is 0 at t = <b>{z} hours</b>: the candle is used up then.","sw.czNeg":"It is 0 at t = <b>{z} hours</b>: a time before we started, so this candle was already gone.","sw.cz0":"It is 0 at t = <b>{z} hours</b>: right at the start.","sw.candleTry":"Try it: make k steeper (more negative). The candle burns out sooner.","sw.fz1":"Factor form: {f}. It is 0 when x = {zl} (the same point twice: the curve only touches the ground).","sw.fz2":"Factor form: {f}. It is 0 when x = {zl}: the water leaves the ground at one and lands at the other.","sw.fUp":"(With k above 0 the curve opens upward, which a real jet cannot do.)","sw.fSum":"Check without solving: the zeros add up to {s} and multiply to {p}.","sw.fTry":"Try it: move the two zeros apart. The jet gets wider and taller.","sw.cf3":"Factor form: {f}. The track is at the ground line where x = {zl}. Degree 3 means at most 3 such points.","sw.cfRep1":"Factor form: {f}. The track is at the ground line where x = {zl}. Degree 3 means at most 3 such points; here only 1 different one, because some repeat.","sw.cfRepN":"Factor form: {f}. The track is at the ground line where x = {zl}. Degree 3 means at most 3 such points; here only {d} different ones, because some repeat.","sw.ckUp":"k = {k} is above 0, so the right end of the track heads <b>up</b>.","sw.ckDown":"k = {k} is below 0, so the right end of the track heads <b>down</b>.","sw.cTry":"Try it: make two zeros equal. The track just touches the ground line there instead of crossing it.","sw.bDeg":"Multiplying three parts that each contain x once gives degree 1 + 1 + 1 = <b>3</b>. V is 0 when x = {zl}: no box at those sizes.","sw.bV":"For x = {x} cm: V = <b>{V} cm³</b>. Only sizes that give a volume above 0 make a real box.","sw.bVneg":"For x = {x} cm: V = <b>{V} cm³</b>. (Below 0: this x is not a real box.) Only sizes that give a volume above 0 make a real box.","sw.bTry":"Try it: move a zero. The shaded strip of sizes that make sense changes.","sw.rem":"The <b>remainder theorem</b>: the remainder is just p({a}). Put x = {a} into p(x): remainder = <b>{pa}</b>.","sw.quot":"The answer part (quotient) is {q}.","sw.fac":"Remainder 0, so (x − {a}) is a <b>factor</b> of p(x).","sw.nofac":"The remainder is not 0, so (x − {a}) is not a factor.","sw.dTry":"Try it: set a to one of the zeros. The remainder becomes 0.",
  "g1":"Fundamental Theorem of Algebra: a polynomial of degree n has exactly n complex zeros, counting repeats. Real zeros show where the graph meets the x-axis; the others come in conjugate pairs a ± bi, so a cubic always crosses the axis at least once.","qf":"Find all three zeros, real and complex, of p(x) = {f}.","sf1":"Degree 3 → exactly 3 complex zeros (Fundamental Theorem of Algebra); set each factor to 0",
  "name":"Polynomials: Degree, Zeros & Remainder Theorem",
  "fsub":"degree n → at most n zeros · ax² + bx + c: α + β = −b/a, αβ = c/a · p(x) ÷ (x − a) leaves remainder p(a)",
  "idea":"A polynomial is a sum of terms axⁿ with whole-number powers; its zeros are where its graph meets the x-axis, and there are never more of them than its degree.",
  "p.k":"leading coefficient k","p.z1":"zero α","p.z2":"zero β","p.z3":"zero γ","p.a":"divide by x − a",
  "ex.candle":"🕯️ Candle burning down: linear","ex.fountain":"⛲ Fountain jet: quadratic","ex.coaster":"🎢 Roller-coaster track: cubic","ex.box":"📦 Box from a sheet: multiplying","ex.divide":"✏️ Divide by (x − a): remainder theorem",
  "v.deg":"degree","v.zeros":"zeros","v.quot":"quotient",
  "t1.candle":"Height of the candle: h(t) = {p}. Degree 1 (linear): exactly one zero, t = {z1} hours, when the candle is used up.",
  "t2.terms":"Terms are pieces like 3x² or −5; the degree is the highest power. 7 is a constant (degree 0); √x and 1/x are not polynomials.",
  "t3.candle":"The coefficient of t ({k}) is how fast the candle shrinks each hour: the slope of the straight line.",
  "t4.count":"Degree {n}, so at most {n} zeros; here the graph meets the x-axis at {u} point(s): {z}.",
  "t1.fountain":"Height of the jet: p(x) = {p} = {f}. The water leaves the ground at one zero and lands at the other.",
  "t2.sumprod":"For ax² + bx + c: sum of zeros = −b/a = {s}, product = c/a = {pr}. You can check them without solving!",
  "t3.fountain":"Ask: if the zeros are 2 and 5, what quadratic has them? (k(x − 2)(x − 5) = k(x² − 7x + 10).)",
  "t.endup":"End behaviour: k = {k} > 0, so the right end of the graph goes up.","t.enddown":"End behaviour: k = {k} < 0, so the right end of the graph goes down.","t.zero":"k = 0 gives the zero polynomial: every x is a zero.",
  "t1.coaster":"Track height p(x) = {p} = {f}. A cubic has 3 zeros at most: here {z}.",
  "t3.coaster":"For a cubic ax³ + bx² + cx + d: α + β + γ = −b/a, αβ + βγ + γα = c/a, αβγ = −d/a.",
  "t1.box":"Cut squares of side x from the corners and fold: V(x) = {f} = {p}. Multiplying three degree-1 factors gives degree 3.",
  "t2.box":"Adding, subtracting or multiplying polynomials always gives a polynomial (closure), like whole numbers. Degrees add when you multiply.",
  "t3.box":"Ask: which values of x make sense for the box? (Between the first two zeros: the shaded strip.)",
  "t1.divide":"Divide p(x) = {p} by (x − {a}): quotient {q}, remainder p({a}) = {r}.",
  "t2.divide":"Remainder theorem: dividing p(x) by x − a leaves remainder p(a). If p(a) = 0, then x − a is a factor (factor theorem).",
  "t3.divide":"Long division of polynomials works like long division of numbers: divide the leading terms, multiply, subtract, bring down.",
  "t4.divide":"Rational expressions simplify by cancelling common factors: (x² − 9) ÷ (x − 3) = x + 3 (for x ≠ 3).",
  "q1.candle":"On the board: h(t) = {p}. When does the candle burn out?","a1.candle":"t = {z} hours",
  "q1.fountain":"On the board: p(x) = {p}. Find the sum and the product of its zeros.",
  "q1.box":"On the board: expand V(x) = {f}.","s.mult":"Multiply each term of one bracket by each term of the other, then collect like terms",
  "q1.divide":"On the board: find the remainder when {p} is divided by x − {a}.","s.rem":"Remainder theorem: remainder = p(a)","s.quot":"Quotient: {q}","a.rem":"remainder {r}",
  "q1.coaster":"On the board: find the zeros of p(x) = {f}.","s.zero":"A product is zero when one factor is zero",
  "q2":"Find the degree and the number of terms of {p}.","s2a":"The degree is the highest power of x","s2b":"Count the terms: {t}","a2":"degree {d}, {t} terms",
  "q3":"Find the sum and product of the zeros of {p}, then the zeros.","s3c":"Two numbers with that sum and product: {a} and {b}",
  "q4":"Find the remainder when {p} is divided by x − {a}.",
  "q5":"Is x − {r} a factor of {p}?","s5a":"Factor theorem: check whether p({r}) = 0","a5y":"Yes: p(a) = 0","a5n":"No: p(a) ≠ 0",
  "q6":"Multiply {f}.",
  "q7":"Simplify {p}.","s7":"Cancel the common factor (for x ≠ a)",
  "c.deg":"degree {n}","c.zeros":"{u} zero(s)"
 },
 es:{
   "sw.and":"{a} y {b}","sw.ex_candle":"Una vela se consume a ritmo constante. Su altura después de t horas es h(t) = {t}.","sw.ex_fountain":"La altura del chorro de una fuente es p(x) = {t}, donde x es cuánto ha avanzado el agua sobre el suelo.","sw.ex_coaster":"La altura de la vía de una montaña rusa sobre la línea del suelo es p(x) = {t}.","sw.ex_box":"Corta cuadrados de lado x cm en las esquinas de una cartulina y dobla una caja. Su volumen es V(x) = {f} cm³ (centímetros cúbicos).","sw.ex_divide":"Divide p(x) = {t} entre (x − {a}).","sw.idea":"Un <b>polinomio</b> suma términos como 3{v}² o −5. Su <b>grado</b> es la potencia más alta. Sus <b>ceros</b> son los valores que lo hacen 0: donde la gráfica toca el eje.","sw.k0":"Con k = 0 todos los términos son 0, así que {fx} = 0 para cualquier {v}: la gráfica queda plana sobre el eje.","sw.k0Try":"Pruébalo: aleja k de 0. La curva vuelve a aparecer.","sw.lin":"Grado 1: una línea recta. Cada hora la altura cambia en {k}.","sw.linUp":"Grado 1: una línea recta. Cada hora la altura cambia en {k} (subiendo, algo que una vela encendida no puede hacer).","sw.czPos":"Vale 0 en t = <b>{z} horas</b>: entonces la vela se ha gastado.","sw.czNeg":"Vale 0 en t = <b>{z} horas</b>: un momento antes de empezar, así que esta vela ya se había gastado.","sw.cz0":"Vale 0 en t = <b>{z} horas</b>: justo al principio.","sw.candleTry":"Pruébalo: haz k más empinado (más negativo). La vela se acaba antes.","sw.fz1":"Forma factorizada: {f}. Vale 0 cuando x = {zl} (el mismo punto dos veces: la curva solo toca el suelo).","sw.fz2":"Forma factorizada: {f}. Vale 0 cuando x = {zl}: el agua sale del suelo en uno y cae en el otro.","sw.fUp":"(Con k mayor que 0 la curva se abre hacia arriba, algo que un chorro real no puede hacer.)","sw.fSum":"Comprueba sin resolver: los ceros suman {s} y su producto es {p}.","sw.fTry":"Pruébalo: separa los dos ceros. El chorro se hace más ancho y más alto.","sw.cf3":"Forma factorizada: {f}. La vía está en la línea del suelo donde x = {zl}. Grado 3 significa como mucho 3 puntos así.","sw.cfRep1":"Forma factorizada: {f}. La vía está en la línea del suelo donde x = {zl}. Grado 3 significa como mucho 3 puntos así; aquí solo 1 distinto, porque algunos se repiten.","sw.cfRepN":"Forma factorizada: {f}. La vía está en la línea del suelo donde x = {zl}. Grado 3 significa como mucho 3 puntos así; aquí solo {d} distintos, porque algunos se repiten.","sw.ckUp":"k = {k} es mayor que 0, así que el extremo derecho de la vía va hacia <b>arriba</b>.","sw.ckDown":"k = {k} es menor que 0, así que el extremo derecho de la vía va hacia <b>abajo</b>.","sw.cTry":"Pruébalo: haz iguales dos ceros. Allí la vía solo toca la línea del suelo en vez de cruzarla.","sw.bDeg":"Multiplicar tres partes que contienen x una vez cada una da grado 1 + 1 + 1 = <b>3</b>. V vale 0 cuando x = {zl}: con esas medidas no hay caja.","sw.bV":"Para x = {x} cm: V = <b>{V} cm³</b>. Solo las medidas que dan un volumen mayor que 0 forman una caja de verdad.","sw.bVneg":"Para x = {x} cm: V = <b>{V} cm³</b>. (Menor que 0: este x no es una caja de verdad.) Solo las medidas que dan un volumen mayor que 0 forman una caja de verdad.","sw.bTry":"Pruébalo: mueve un cero. Cambia la franja sombreada de medidas que tienen sentido.","sw.rem":"El <b>teorema del resto</b>: el resto es simplemente p({a}). Pon x = {a} en p(x): resto = <b>{pa}</b>.","sw.quot":"La parte de la respuesta (cociente) es {q}.","sw.fac":"Resto 0, así que (x − {a}) es un <b>factor</b> de p(x).","sw.nofac":"El resto no es 0, así que (x − {a}) no es un factor.","sw.dTry":"Pruébalo: pon a igual a uno de los ceros. El resto se vuelve 0.",
  "g1":"Teorema fundamental del álgebra: un polinomio de grado n tiene exactamente n ceros complejos, contando repeticiones. Los ceros reales muestran dónde la gráfica toca el eje x; los demás van en pares conjugados a ± bi, por eso una cúbica siempre corta el eje al menos una vez.","qf":"Halla los tres ceros, reales y complejos, de p(x) = {f}.","sf1":"Grado 3 → exactamente 3 ceros complejos (teorema fundamental del álgebra); iguala cada factor a 0",
  "name":"Polinomios: grado, ceros y teorema del resto",
  "fsub":"grado n → como mucho n ceros · ax² + bx + c: α + β = −b/a, αβ = c/a · p(x) ÷ (x − a) deja resto p(a)",
  "idea":"Un polinomio es una suma de términos axⁿ con potencias naturales; sus ceros son los puntos donde la gráfica corta el eje x, y nunca hay más que su grado.",
  "p.k":"coeficiente principal k","p.z1":"cero α","p.z2":"cero β","p.z3":"cero γ","p.a":"dividir entre x − a",
  "ex.candle":"🕯️ Vela que se consume: lineal","ex.fountain":"⛲ Chorro de una fuente: cuadrático","ex.coaster":"🎢 Montaña rusa: cúbico","ex.box":"📦 Caja de una lámina: multiplicar","ex.divide":"✏️ Dividir entre (x − a): teorema del resto",
  "v.deg":"grado","v.zeros":"ceros","v.quot":"cociente",
  "t1.candle":"Altura de la vela: h(t) = {p}. Grado 1 (lineal): un solo cero, t = {z1} horas, cuando la vela se acaba.",
  "t2.terms":"Los términos son piezas como 3x² o −5; el grado es la mayor potencia. 7 es una constante (grado 0); √x y 1/x no son polinomios.",
  "t3.candle":"El coeficiente de t ({k}) dice cuánto baja la vela cada hora: es la pendiente de la recta.",
  "t4.count":"Grado {n}, así que como mucho {n} ceros; aquí la gráfica toca el eje x en {u} punto(s): {z}.",
  "t1.fountain":"Altura del chorro: p(x) = {p} = {f}. El agua sale del suelo en un cero y cae en el otro.",
  "t2.sumprod":"Para ax² + bx + c: suma de ceros = −b/a = {s}, producto = c/a = {pr}. ¡Se comprueban sin resolver!",
  "t3.fountain":"Pregunta: si los ceros son 2 y 5, ¿qué polinomio cuadrático los tiene? (k(x − 2)(x − 5) = k(x² − 7x + 10).)",
  "t.endup":"Comportamiento final: k = {k} > 0, así que el extremo derecho de la gráfica sube.","t.enddown":"Comportamiento final: k = {k} < 0, así que el extremo derecho de la gráfica baja.","t.zero":"k = 0 da el polinomio nulo: todo x es un cero.",
  "t1.coaster":"Altura de la vía p(x) = {p} = {f}. Un cúbico tiene como mucho 3 ceros: aquí {z}.",
  "t3.coaster":"Para un cúbico ax³ + bx² + cx + d: α + β + γ = −b/a, αβ + βγ + γα = c/a, αβγ = −d/a.",
  "t1.box":"Corta cuadrados de lado x en las esquinas y dobla: V(x) = {f} = {p}. Multiplicar tres factores de grado 1 da grado 3.",
  "t2.box":"Sumar, restar o multiplicar polinomios siempre da un polinomio (cerradura), como con los enteros. Al multiplicar, los grados se suman.",
  "t3.box":"Pregunta: ¿qué valores de x tienen sentido para la caja? (Entre los dos primeros ceros: la franja sombreada.)",
  "t1.divide":"Divide p(x) = {p} entre (x − {a}): cociente {q}, resto p({a}) = {r}.",
  "t2.divide":"Teorema del resto: al dividir p(x) entre x − a el resto es p(a). Si p(a) = 0, x − a es un factor (teorema del factor).",
  "t3.divide":"La división larga de polinomios funciona como la de números: divide los términos principales, multiplica, resta y baja.",
  "t4.divide":"Las expresiones racionales se simplifican cancelando factores comunes: (x² − 9) ÷ (x − 3) = x + 3 (para x ≠ 3).",
  "q1.candle":"En la pizarra: h(t) = {p}. ¿Cuándo se acaba la vela?","a1.candle":"t = {z} horas",
  "q1.fountain":"En la pizarra: p(x) = {p}. Halla la suma y el producto de sus ceros.",
  "q1.box":"En la pizarra: desarrolla V(x) = {f}.","s.mult":"Multiplica cada término de un paréntesis por cada término del otro y agrupa términos semejantes",
  "q1.divide":"En la pizarra: halla el resto al dividir {p} entre x − {a}.","s.rem":"Teorema del resto: resto = p(a)","s.quot":"Cociente: {q}","a.rem":"resto {r}",
  "q1.coaster":"En la pizarra: halla los ceros de p(x) = {f}.","s.zero":"Un producto es cero cuando un factor es cero",
  "q2":"Halla el grado y el número de términos de {p}.","s2a":"El grado es la mayor potencia de x","s2b":"Cuenta los términos: {t}","a2":"grado {d}, {t} términos",
  "q3":"Halla la suma y el producto de los ceros de {p} y luego los ceros.","s3c":"Dos números con esa suma y ese producto: {a} y {b}",
  "q4":"Halla el resto al dividir {p} entre x − {a}.",
  "q5":"¿Es x − {r} un factor de {p}?","s5a":"Teorema del factor: comprueba si p({r}) = 0","a5y":"Sí: p(a) = 0","a5n":"No: p(a) ≠ 0",
  "q6":"Multiplica {f}.",
  "q7":"Simplifica {p}.","s7":"Cancela el factor común (para x ≠ a)",
  "c.deg":"grado {n}","c.zeros":"{u} cero(s)"
 },
 hi:{
   "sw.and":"{a} और {b}","sw.ex_candle":"एक मोमबत्ती एक-सी दर से जलती है। t घंटे बाद उसकी ऊँचाई h(t) = {t} है।","sw.ex_fountain":"फव्वारे की धार की ऊँचाई p(x) = {t} है, जहाँ x बताता है कि पानी ज़मीन के साथ कितनी दूर गया।","sw.ex_coaster":"रोलर कोस्टर पटरी की ज़मीनी रेखा से ऊँचाई p(x) = {t} है।","sw.ex_box":"कार्ड शीट के कोनों से x cm भुजा के वर्ग काटो और मोड़कर डिब्बा बनाओ। उसका आयतन V(x) = {f} cm³ (घन सेंटीमीटर) है।","sw.ex_divide":"p(x) = {t} को (x − {a}) से भाग दो।","sw.idea":"<b>बहुपद</b> 3{v}² या −5 जैसे पदों को जोड़ता है। इसकी <b>घात</b> सबसे बड़ी घात है। इसके <b>शून्यक</b> वे मान हैं जो इसे 0 बनाते हैं: जहाँ आलेख अक्ष से मिलता है।","sw.k0":"k = 0 पर हर पद 0 है, इसलिए हर {v} के लिए {fx} = 0: आलेख अक्ष पर सपाट पड़ा है।","sw.k0Try":"करके देखो: k को 0 से दूर ले जाओ। वक्र लौट आता है।","sw.lin":"घात 1: एक सीधी रेखा। हर घंटे ऊँचाई {k} बदलती है।","sw.linUp":"घात 1: एक सीधी रेखा। हर घंटे ऊँचाई {k} बदलती है (ऊपर जाते हुए, जो जलती मोमबत्ती नहीं कर सकती)।","sw.czPos":"t = <b>{z} घंटे</b> पर यह 0 है: तब मोमबत्ती ख़त्म हो जाती है।","sw.czNeg":"t = <b>{z} घंटे</b> पर यह 0 है: यह हमारे शुरू करने से पहले का समय है, इसलिए यह मोमबत्ती पहले ही ख़त्म थी।","sw.cz0":"t = <b>{z} घंटे</b> पर यह 0 है: ठीक शुरुआत में।","sw.candleTry":"करके देखो: k को और खड़ा (और ऋणात्मक) करो। मोमबत्ती जल्दी ख़त्म होती है।","sw.fz1":"गुणनखंड रूप: {f}। यह 0 है जब x = {zl} (एक ही बिंदु दो बार: वक्र ज़मीन को बस छूता है)।","sw.fz2":"गुणनखंड रूप: {f}। यह 0 है जब x = {zl}: पानी एक पर ज़मीन छोड़ता है और दूसरे पर गिरता है।","sw.fUp":"(k के 0 से ऊपर होने पर वक्र ऊपर की ओर खुलता है, जो असली धार नहीं कर सकती।)","sw.fSum":"हल किए बिना जाँचो: शून्यकों का योग {s} और गुणनफल {p} है।","sw.fTry":"करके देखो: दोनों शून्यकों को दूर करो। धार चौड़ी और ऊँची होती है।","sw.cf3":"गुणनखंड रूप: {f}। पटरी ज़मीनी रेखा पर वहाँ है जहाँ x = {zl}। घात 3 का अर्थ है ऐसे अधिक से अधिक 3 बिंदु।","sw.cfRep1":"गुणनखंड रूप: {f}। पटरी ज़मीनी रेखा पर वहाँ है जहाँ x = {zl}। घात 3 का अर्थ है ऐसे अधिक से अधिक 3 बिंदु; यहाँ केवल 1 अलग, क्योंकि कुछ दोहराए गए हैं।","sw.cfRepN":"गुणनखंड रूप: {f}। पटरी ज़मीनी रेखा पर वहाँ है जहाँ x = {zl}। घात 3 का अर्थ है ऐसे अधिक से अधिक 3 बिंदु; यहाँ केवल {d} अलग, क्योंकि कुछ दोहराए गए हैं।","sw.ckUp":"k = {k} 0 से ऊपर है, इसलिए पटरी का दायाँ सिरा <b>ऊपर</b> जाता है।","sw.ckDown":"k = {k} 0 से नीचे है, इसलिए पटरी का दायाँ सिरा <b>नीचे</b> जाता है।","sw.cTry":"करके देखो: दो शून्यक बराबर करो। वहाँ पटरी ज़मीनी रेखा को काटने के बजाय बस छूती है।","sw.bDeg":"तीन भाग, जिनमें हर एक में x एक बार है, गुणा करने पर घात 1 + 1 + 1 = <b>3</b> मिलती है। x = {zl} पर V = 0: उन मापों पर कोई डिब्बा नहीं।","sw.bV":"x = {x} cm के लिए: V = <b>{V} cm³</b>। केवल वे माप जिनसे आयतन 0 से ऊपर हो, असली डिब्बा बनाते हैं।","sw.bVneg":"x = {x} cm के लिए: V = <b>{V} cm³</b>। (0 से नीचे: यह x असली डिब्बा नहीं है।) केवल वे माप जिनसे आयतन 0 से ऊपर हो, असली डिब्बा बनाते हैं।","sw.bTry":"करके देखो: कोई शून्यक खिसकाओ। सार्थक मापों की छायांकित पट्टी बदलती है।","sw.rem":"<b>शेषफल प्रमेय</b>: शेषफल बस p({a}) है। p(x) में x = {a} रखो: शेषफल = <b>{pa}</b>।","sw.quot":"उत्तर का भाग (भागफल) {q} है।","sw.fac":"शेषफल 0, इसलिए (x − {a}), p(x) का <b>गुणनखंड</b> है।","sw.nofac":"शेषफल 0 नहीं है, इसलिए (x − {a}) गुणनखंड नहीं है।","sw.dTry":"करके देखो: a को किसी शून्यक के बराबर रखो। शेषफल 0 हो जाता है।",
  "g1":"बीजगणित का मूलभूत प्रमेय: घात n के बहुपद के ठीक n सम्मिश्र शून्यक होते हैं (दोहराव गिनकर)। वास्तविक शून्यक वहाँ हैं जहाँ ग्राफ़ x-अक्ष से मिलता है; बाकी संयुग्मी युग्मों a ± bi में आते हैं, इसलिए त्रिघात ग्राफ़ अक्ष को कम से कम एक बार काटता है।","qf":"p(x) = {f} के तीनों शून्यक, वास्तविक और सम्मिश्र, ज्ञात कीजिए।","sf1":"घात 3 → ठीक 3 सम्मिश्र शून्यक (बीजगणित का मूलभूत प्रमेय); हर गुणनखंड को 0 रखें",
  "name":"बहुपद: घात, शून्यक और शेषफल प्रमेय",
  "fsub":"घात n → अधिकतम n शून्यक · ax² + bx + c: α + β = −b/a, αβ = c/a · p(x) ÷ (x − a) का शेषफल p(a)",
  "idea":"बहुपद axⁿ जैसे पदों का योग है जिनमें घात पूर्ण संख्याएँ हैं; उसके शून्यक वे बिंदु हैं जहाँ ग्राफ़ x-अक्ष से मिलता है, और वे कभी घात से अधिक नहीं होते।",
  "p.k":"अग्रग गुणांक k","p.z1":"शून्यक α","p.z2":"शून्यक β","p.z3":"शून्यक γ","p.a":"x − a से भाग",
  "ex.candle":"🕯️ जलती मोमबत्ती: रैखिक","ex.fountain":"⛲ फव्वारे की धार: द्विघात","ex.coaster":"🎢 रोलर कोस्टर पटरी: त्रिघात","ex.box":"📦 चादर से डिब्बा: गुणा","ex.divide":"✏️ (x − a) से भाग: शेषफल प्रमेय",
  "v.deg":"घात","v.zeros":"शून्यक","v.quot":"भागफल",
  "t1.candle":"मोमबत्ती की ऊँचाई: h(t) = {p}। घात 1 (रैखिक): ठीक एक शून्यक, t = {z1} घंटे, जब मोमबत्ती खत्म होती है।",
  "t2.terms":"पद 3x² या −5 जैसे टुकड़े हैं; घात सबसे बड़ी घात है। 7 अचर है (घात 0); √x और 1/x बहुपद नहीं हैं।",
  "t3.candle":"t का गुणांक ({k}) बताता है कि मोमबत्ती हर घंटे कितनी घटती है: सरल रेखा की ढाल।",
  "t4.count":"घात {n}, इसलिए अधिकतम {n} शून्यक; यहाँ ग्राफ़ x-अक्ष से {u} बिंदु पर मिलता है: {z}।",
  "t1.fountain":"धार की ऊँचाई: p(x) = {p} = {f}। पानी एक शून्यक पर ज़मीन से निकलता है और दूसरे पर गिरता है।",
  "t2.sumprod":"ax² + bx + c के लिए: शून्यकों का योग = −b/a = {s}, गुणनफल = c/a = {pr}। हल किए बिना जाँच सकते हैं!",
  "t3.fountain":"पूछिए: यदि शून्यक 2 और 5 हों, तो कौन-सा द्विघात बहुपद? (k(x − 2)(x − 5) = k(x² − 7x + 10)।)",
  "t.endup":"अंतिम व्यवहार: k = {k} > 0, इसलिए ग्राफ़ का दायाँ सिरा ऊपर जाता है।","t.enddown":"अंतिम व्यवहार: k = {k} < 0, इसलिए ग्राफ़ का दायाँ सिरा नीचे जाता है।","t.zero":"k = 0 से शून्य बहुपद मिलता है: हर x शून्यक है।",
  "t1.coaster":"पटरी की ऊँचाई p(x) = {p} = {f}। त्रिघात बहुपद के अधिकतम 3 शून्यक: यहाँ {z}।",
  "t3.coaster":"त्रिघात ax³ + bx² + cx + d के लिए: α + β + γ = −b/a, αβ + βγ + γα = c/a, αβγ = −d/a।",
  "t1.box":"कोनों से x भुजा के वर्ग काटकर मोड़िए: V(x) = {f} = {p}। घात 1 के तीन गुणनखंडों का गुणा घात 3 देता है।",
  "t2.box":"बहुपदों को जोड़ने, घटाने या गुणा करने से हमेशा बहुपद मिलता है (संवरक गुण), पूर्णांकों की तरह। गुणा करने पर घातें जुड़ती हैं।",
  "t3.box":"पूछिए: डिब्बे के लिए x के कौन-से मान सार्थक हैं? (पहले दो शून्यकों के बीच: छायांकित पट्टी।)",
  "t1.divide":"p(x) = {p} को (x − {a}) से भाग दीजिए: भागफल {q}, शेषफल p({a}) = {r}।",
  "t2.divide":"शेषफल प्रमेय: p(x) को x − a से भाग देने पर शेषफल p(a) होता है। यदि p(a) = 0 तो x − a एक गुणनखंड है (गुणनखंड प्रमेय)।",
  "t3.divide":"बहुपदों का लंबा भाग संख्याओं के लंबे भाग जैसा है: अग्रग पदों को भाग दीजिए, गुणा कीजिए, घटाइए, नीचे लाइए।",
  "t4.divide":"परिमेय व्यंजक उभयनिष्ठ गुणनखंड काटकर सरल होते हैं: (x² − 9) ÷ (x − 3) = x + 3 (x ≠ 3 के लिए)।",
  "q1.candle":"बोर्ड पर: h(t) = {p}। मोमबत्ती कब खत्म होगी?","a1.candle":"t = {z} घंटे",
  "q1.fountain":"बोर्ड पर: p(x) = {p}। उसके शून्यकों का योग और गुणनफल ज्ञात कीजिए।",
  "q1.box":"बोर्ड पर: V(x) = {f} का प्रसार कीजिए।","s.mult":"एक कोष्ठक के हर पद को दूसरे के हर पद से गुणा कीजिए, फिर समान पद मिलाइए",
  "q1.divide":"बोर्ड पर: {p} को x − {a} से भाग देने पर शेषफल ज्ञात कीजिए।","s.rem":"शेषफल प्रमेय: शेषफल = p(a)","s.quot":"भागफल: {q}","a.rem":"शेषफल {r}",
  "q1.coaster":"बोर्ड पर: p(x) = {f} के शून्यक ज्ञात कीजिए।","s.zero":"गुणनफल शून्य तब होता है जब कोई गुणनखंड शून्य हो",
  "q2":"{p} की घात और पदों की संख्या ज्ञात कीजिए।","s2a":"घात x की सबसे बड़ी घात है","s2b":"पद गिनिए: {t}","a2":"घात {d}, {t} पद",
  "q3":"{p} के शून्यकों का योग और गुणनफल, फिर शून्यक ज्ञात कीजिए।","s3c":"ऐसी दो संख्याएँ जिनका योग और गुणनफल यही हो: {a} और {b}",
  "q4":"{p} को x − {a} से भाग देने पर शेषफल ज्ञात कीजिए।",
  "q5":"क्या x − {r}, {p} का गुणनखंड है?","s5a":"गुणनखंड प्रमेय: जाँचिए कि p({r}) = 0 है या नहीं","a5y":"हाँ: p(a) = 0","a5n":"नहीं: p(a) ≠ 0",
  "q6":"गुणा कीजिए: {f}।",
  "q7":"सरल कीजिए: {p}।","s7":"उभयनिष्ठ गुणनखंड काटिए (x ≠ a के लिए)",
  "c.deg":"घात {n}","c.zeros":"{u} शून्यक"
 },
 te:{
   "sw.and":"{a}, {b}","sw.ex_candle":"ఒక కొవ్వొత్తి స్థిరంగా కరుగుతుంది. t గంటల తర్వాత దాని ఎత్తు h(t) = {t}.","sw.ex_fountain":"ఫౌంటెన్ ధార ఎత్తు p(x) = {t}, ఇక్కడ x అంటే నీరు నేల వెంట ఎంత దూరం వెళ్లిందో.","sw.ex_coaster":"నేల రేఖ నుంచి రోలర్ కోస్టర్ పట్టా ఎత్తు p(x) = {t}.","sw.ex_box":"కార్డు షీటు మూలల నుంచి x cm భుజం గల చతురస్రాలు కోసి, మడిచి పెట్టె చేయి. దాని ఘనపరిమాణం V(x) = {f} cm³ (ఘన సెంటీమీటర్లు).","sw.ex_divide":"p(x) = {t} ని (x − {a}) తో భాగించు.","sw.idea":"<b>బహుపది</b> 3{v}² లేదా −5 వంటి పదాలను కలుపుతుంది. దాని <b>పరిమాణం</b> అత్యధిక ఘాతం. దాని <b>శూన్యాలు</b> దాన్ని 0 చేసే విలువలు: గ్రాఫ్ అక్షాన్ని కలిసే చోట్లు.","sw.k0":"k = 0 అయితే ప్రతి పదం 0, కాబట్టి ప్రతి {v} కి {fx} = 0: గ్రాఫ్ అక్షంపై చదునుగా ఉంటుంది.","sw.k0Try":"ప్రయత్నించు: k ని 0 నుంచి దూరం జరుపు. వక్రం తిరిగి వస్తుంది.","sw.lin":"పరిమాణం 1: ఒక సరళ రేఖ. ప్రతి గంటకు ఎత్తు {k} మారుతుంది.","sw.linUp":"పరిమాణం 1: ఒక సరళ రేఖ. ప్రతి గంటకు ఎత్తు {k} మారుతుంది (పైకి పెరుగుతూ, కాలే కొవ్వొత్తి అలా చేయలేదు).","sw.czPos":"t = <b>{z} గంటలు</b> వద్ద ఇది 0: అప్పుడు కొవ్వొత్తి అయిపోతుంది.","sw.czNeg":"t = <b>{z} గంటలు</b> వద్ద ఇది 0: మనం మొదలుపెట్టక ముందటి సమయం, కాబట్టి ఈ కొవ్వొత్తి అప్పటికే అయిపోయింది.","sw.cz0":"t = <b>{z} గంటలు</b> వద్ద ఇది 0: సరిగ్గా మొదట్లోనే.","sw.candleTry":"ప్రయత్నించు: k ని మరింత నిటారుగా (మరింత రుణాత్మకంగా) చేయి. కొవ్వొత్తి త్వరగా అయిపోతుంది.","sw.fz1":"కారణాంక రూపం: {f}. x = {zl} అయినప్పుడు ఇది 0 (ఒకే బిందువు రెండుసార్లు: వక్రం నేలను కేవలం తాకుతుంది).","sw.fz2":"కారణాంక రూపం: {f}. x = {zl} అయినప్పుడు ఇది 0: నీరు ఒకదాని వద్ద నేలను వదిలి, మరొకదాని వద్ద పడుతుంది.","sw.fUp":"(k 0 కంటే ఎక్కువైతే వక్రం పైకి తెరుచుకుంటుంది, నిజమైన ధార అలా చేయలేదు.)","sw.fSum":"సాధించకుండానే సరిచూడు: శూన్యాల మొత్తం {s}, లబ్ధం {p}.","sw.fTry":"ప్రయత్నించు: రెండు శూన్యాలను దూరం జరుపు. ధార వెడల్పుగా, ఎత్తుగా అవుతుంది.","sw.cf3":"కారణాంక రూపం: {f}. x = {zl} వద్ద పట్టా నేల రేఖపై ఉంటుంది. పరిమాణం 3 అంటే అలాంటి బిందువులు గరిష్ఠంగా 3.","sw.cfRep1":"కారణాంక రూపం: {f}. x = {zl} వద్ద పట్టా నేల రేఖపై ఉంటుంది. పరిమాణం 3 అంటే అలాంటి బిందువులు గరిష్ఠంగా 3; ఇక్కడ వేర్వేరువి 1 మాత్రమే, ఎందుకంటే కొన్ని పునరావృతమయ్యాయి.","sw.cfRepN":"కారణాంక రూపం: {f}. x = {zl} వద్ద పట్టా నేల రేఖపై ఉంటుంది. పరిమాణం 3 అంటే అలాంటి బిందువులు గరిష్ఠంగా 3; ఇక్కడ వేర్వేరువి {d} మాత్రమే, ఎందుకంటే కొన్ని పునరావృతమయ్యాయి.","sw.ckUp":"k = {k} 0 కంటే ఎక్కువ, కాబట్టి పట్టా కుడి చివర <b>పైకి</b> వెళ్తుంది.","sw.ckDown":"k = {k} 0 కంటే తక్కువ, కాబట్టి పట్టా కుడి చివర <b>కిందికి</b> వెళ్తుంది.","sw.cTry":"ప్రయత్నించు: రెండు శూన్యాలను సమానం చేయి. అక్కడ పట్టా నేల రేఖను దాటకుండా కేవలం తాకుతుంది.","sw.bDeg":"ఒక్కొక్కదానిలో x ఒకసారి ఉన్న మూడు భాగాలను గుణిస్తే పరిమాణం 1 + 1 + 1 = <b>3</b>. x = {zl} అయినప్పుడు V = 0: ఆ కొలతల వద్ద పెట్టె ఉండదు.","sw.bV":"x = {x} cm కి: V = <b>{V} cm³</b>. ఘనపరిమాణం 0 కంటే ఎక్కువ ఇచ్చే కొలతలు మాత్రమే నిజమైన పెట్టెను చేస్తాయి.","sw.bVneg":"x = {x} cm కి: V = <b>{V} cm³</b>. (0 కంటే తక్కువ: ఈ x నిజమైన పెట్టె కాదు.) ఘనపరిమాణం 0 కంటే ఎక్కువ ఇచ్చే కొలతలు మాత్రమే నిజమైన పెట్టెను చేస్తాయి.","sw.bTry":"ప్రయత్నించు: ఒక శూన్యాన్ని కదిలించు. అర్థవంతమైన కొలతల నీడ పట్టీ మారుతుంది.","sw.rem":"<b>శేష సిద్ధాంతం</b>: శేషం కేవలం p({a}). p(x) లో x = {a} ప్రతిక్షేపించు: శేషం = <b>{pa}</b>.","sw.quot":"జవాబు భాగం (భాగఫలం) {q}.","sw.fac":"శేషం 0, కాబట్టి (x − {a}), p(x) కి <b>కారణాంకం</b>.","sw.nofac":"శేషం 0 కాదు, కాబట్టి (x − {a}) కారణాంకం కాదు.","sw.dTry":"ప్రయత్నించు: a ని ఒక శూన్యానికి సమానం చేయి. శేషం 0 అవుతుంది.",
  "g1":"బీజగణిత మౌలిక సిద్ధాంతం: n తరగతి బహుపదికి పునరావృతాలతో కలిపి సరిగ్గా n సంకీర్ణ శూన్యాలు ఉంటాయి. వాస్తవ శూన్యాలు గ్రాఫ్ x-అక్షాన్ని కలిసే చోట్లు; మిగిలినవి సంయుగ్మ జంటలు a ± bi గా వస్తాయి, కాబట్టి ఘన బహుపది గ్రాఫ్ కనీసం ఒకసారి అక్షాన్ని దాటుతుంది.","qf":"p(x) = {f} యొక్క మూడు శూన్యాలు, వాస్తవ మరియు సంకీర్ణ, కనుగొనండి.","sf1":"తరగతి 3 → సరిగ్గా 3 సంకీర్ణ శూన్యాలు (బీజగణిత మౌలిక సిద్ధాంతం); ప్రతి కారణాంకాన్ని 0 చేయండి",
  "name":"బహుపదులు: పరిమాణం, శూన్యాలు, శేష సిద్ధాంతం",
  "fsub":"పరిమాణం n → గరిష్ఠంగా n శూన్యాలు · ax² + bx + c: α + β = −b/a, αβ = c/a · p(x) ÷ (x − a) శేషం p(a)",
  "idea":"బహుపది అంటే పూర్ణ సంఖ్య ఘాతాలతో axⁿ వంటి పదాల మొత్తం; దాని శూన్యాలు గ్రాఫ్ x-అక్షాన్ని తాకే చోట్లు, అవి ఎప్పుడూ పరిమాణం కంటే ఎక్కువ ఉండవు.",
  "p.k":"ప్రధాన గుణకం k","p.z1":"శూన్యం α","p.z2":"శూన్యం β","p.z3":"శూన్యం γ","p.a":"x − a తో భాగహారం",
  "ex.candle":"🕯️ కరిగే కొవ్వొత్తి: రేఖీయ","ex.fountain":"⛲ ఫౌంటెన్ ధార: వర్గ","ex.coaster":"🎢 రోలర్ కోస్టర్ పట్టా: ఘన","ex.box":"📦 రేకుతో పెట్టె: గుణకారం","ex.divide":"✏️ (x − a) తో భాగహారం: శేష సిద్ధాంతం",
  "v.deg":"పరిమాణం","v.zeros":"శూన్యాలు","v.quot":"భాగఫలం",
  "t1.candle":"కొవ్వొత్తి ఎత్తు: h(t) = {p}. పరిమాణం 1 (రేఖీయ): సరిగ్గా ఒక శూన్యం, t = {z1} గంటలు, కొవ్వొత్తి అయిపోయే సమయం.",
  "t2.terms":"పదాలు 3x² లేదా −5 వంటి ముక్కలు; పరిమాణం అత్యధిక ఘాతం. 7 స్థిరాంకం (పరిమాణం 0); √x, 1/x బహుపదులు కావు.",
  "t3.candle":"t గుణకం ({k}) కొవ్వొత్తి ప్రతి గంటకు ఎంత తరుగుతుందో చెబుతుంది: సరళరేఖ వాలు.",
  "t4.count":"పరిమాణం {n}, కాబట్టి గరిష్ఠంగా {n} శూన్యాలు; ఇక్కడ గ్రాఫ్ x-అక్షాన్ని {u} బిందువుల వద్ద తాకుతుంది: {z}.",
  "t1.fountain":"ధార ఎత్తు: p(x) = {p} = {f}. నీరు ఒక శూన్యం వద్ద నేల నుండి బయలుదేరి మరో శూన్యం వద్ద పడుతుంది.",
  "t2.sumprod":"ax² + bx + c కి: శూన్యాల మొత్తం = −b/a = {s}, లబ్ధం = c/a = {pr}. సాధించకుండానే సరిచూడవచ్చు!",
  "t3.fountain":"అడగండి: శూన్యాలు 2, 5 అయితే ఏ వర్గ బహుపది? (k(x − 2)(x − 5) = k(x² − 7x + 10).)",
  "t.endup":"అంత్య ప్రవర్తన: k = {k} > 0, కాబట్టి గ్రాఫ్ కుడి చివర పైకి వెళ్తుంది.","t.enddown":"అంత్య ప్రవర్తన: k = {k} < 0, కాబట్టి గ్రాఫ్ కుడి చివర కిందికి వెళ్తుంది.","t.zero":"k = 0 అయితే శూన్య బహుపది: ప్రతి x శూన్యమే.",
  "t1.coaster":"పట్టా ఎత్తు p(x) = {p} = {f}. ఘన బహుపదికి గరిష్ఠంగా 3 శూన్యాలు: ఇక్కడ {z}.",
  "t3.coaster":"ఘన బహుపది ax³ + bx² + cx + d కి: α + β + γ = −b/a, αβ + βγ + γα = c/a, αβγ = −d/a.",
  "t1.box":"మూలల నుండి x భుజం గల చతురస్రాలు కత్తిరించి మడవండి: V(x) = {f} = {p}. పరిమాణం 1 గల మూడు కారణాంకాల లబ్ధం పరిమాణం 3.",
  "t2.box":"బహుపదులను కూడినా, తీసివేసినా, గుణించినా ఎప్పుడూ బహుపదే వస్తుంది (సంవృత ధర్మం), పూర్ణాంకాల లాగే. గుణిస్తే పరిమాణాలు కూడుకుంటాయి.",
  "t3.box":"అడగండి: పెట్టెకు x యొక్క ఏ విలువలు అర్థవంతం? (మొదటి రెండు శూన్యాల మధ్య: నీడ ఉన్న పట్టీ.)",
  "t1.divide":"p(x) = {p} ను (x − {a}) తో భాగించండి: భాగఫలం {q}, శేషం p({a}) = {r}.",
  "t2.divide":"శేష సిద్ధాంతం: p(x) ను x − a తో భాగిస్తే శేషం p(a). p(a) = 0 అయితే x − a ఒక కారణాంకం (కారణాంక సిద్ధాంతం).",
  "t3.divide":"బహుపదుల దీర్ఘ భాగహారం సంఖ్యల దీర్ఘ భాగహారం లాంటిదే: ప్రధాన పదాలను భాగించు, గుణించు, తీసివేయి, కిందికి దించు.",
  "t4.divide":"అకరణీయ సమాసాలు ఉమ్మడి కారణాంకాలను కొట్టివేసి సూక్ష్మీకరిస్తారు: (x² − 9) ÷ (x − 3) = x + 3 (x ≠ 3 కి).",
  "q1.candle":"బోర్డుపై: h(t) = {p}. కొవ్వొత్తి ఎప్పుడు అయిపోతుంది?","a1.candle":"t = {z} గంటలు",
  "q1.fountain":"బోర్డుపై: p(x) = {p}. దాని శూన్యాల మొత్తం, లబ్ధం కనుక్కోండి.",
  "q1.box":"బోర్డుపై: V(x) = {f} ను విస్తరించండి.","s.mult":"ఒక కుండలీకరణంలోని ప్రతి పదాన్ని మరో దానిలోని ప్రతి పదంతో గుణించి, సజాతి పదాలను కలపండి",
  "q1.divide":"బోర్డుపై: {p} ను x − {a} తో భాగిస్తే శేషం కనుక్కోండి.","s.rem":"శేష సిద్ధాంతం: శేషం = p(a)","s.quot":"భాగఫలం: {q}","a.rem":"శేషం {r}",
  "q1.coaster":"బోర్డుపై: p(x) = {f} శూన్యాలు కనుక్కోండి.","s.zero":"ఏదో ఒక కారణాంకం సున్నా అయితే లబ్ధం సున్నా",
  "q2":"{p} పరిమాణం, పదాల సంఖ్య కనుక్కోండి.","s2a":"పరిమాణం x యొక్క అత్యధిక ఘాతం","s2b":"పదాలను లెక్కించండి: {t}","a2":"పరిమాణం {d}, {t} పదాలు",
  "q3":"{p} శూన్యాల మొత్తం, లబ్ధం, తర్వాత శూన్యాలు కనుక్కోండి.","s3c":"ఆ మొత్తం, లబ్ధం గల రెండు సంఖ్యలు: {a}, {b}",
  "q4":"{p} ను x − {a} తో భాగిస్తే శేషం కనుక్కోండి.",
  "q5":"x − {r}, {p} కి కారణాంకమా?","s5a":"కారణాంక సిద్ధాంతం: p({r}) = 0 అవుతుందో చూడండి","a5y":"అవును: p(a) = 0","a5n":"కాదు: p(a) ≠ 0",
  "q6":"గుణించండి: {f}.",
  "q7":"సూక్ష్మీకరించండి: {p}.","s7":"ఉమ్మడి కారణాంకాన్ని కొట్టివేయండి (x ≠ a కి)",
  "c.deg":"పరిమాణం {n}","c.zeros":"{u} శూన్యాలు"
 },
 ta:{
   "sw.and":"{a}, {b}","sw.ex_candle":"ஒரு மெழுகுவர்த்தி சீராக எரிந்து குறைகிறது. t மணி நேரத்துக்குப் பின் அதன் உயரம் h(t) = {t}.","sw.ex_fountain":"நீரூற்றுத் தாரையின் உயரம் p(x) = {t}, இங்கே x என்பது நீர் தரையின் வழியே எவ்வளவு தொலைவு சென்றது என்பது.","sw.ex_coaster":"தரைக் கோட்டிலிருந்து ரோலர் கோஸ்டர் தண்டவாளத்தின் உயரம் p(x) = {t}.","sw.ex_box":"அட்டைத் தாளின் மூலைகளிலிருந்து x cm பக்கமுள்ள சதுரங்களை வெட்டி, மடித்து ஒரு பெட்டி செய். அதன் கனஅளவு V(x) = {f} cm³ (கன சென்டிமீட்டர்).","sw.ex_divide":"p(x) = {t} ஐ (x − {a}) ஆல் வகு.","sw.idea":"<b>பல்லுறுப்புக்கோவை</b> 3{v}² அல்லது −5 போன்ற உறுப்புகளைக் கூட்டுகிறது. அதன் <b>படி</b> மிக உயர்ந்த அடுக்கு. அதன் <b>பூச்சியங்கள்</b> அதை 0 ஆக்கும் மதிப்புகள்: வரைபடம் அச்சைச் சந்திக்கும் இடங்கள்.","sw.k0":"k = 0 எனில் ஒவ்வொரு உறுப்பும் 0, எனவே ஒவ்வொரு {v} க்கும் {fx} = 0: வரைபடம் அச்சின் மேல் தட்டையாகக் கிடக்கிறது.","sw.k0Try":"செய்து பார்: k ஐ 0 இலிருந்து விலக்கு. வளைவரை திரும்ப வருகிறது.","sw.lin":"படி 1: ஒரு நேர்கோடு. ஒவ்வொரு மணி நேரமும் உயரம் {k} மாறுகிறது.","sw.linUp":"படி 1: ஒரு நேர்கோடு. ஒவ்வொரு மணி நேரமும் உயரம் {k} மாறுகிறது (மேலே ஏறுகிறது, எரியும் மெழுகுவர்த்தியால் அது முடியாது).","sw.czPos":"t = <b>{z} மணி</b> இல் இது 0: அப்போது மெழுகுவர்த்தி தீர்ந்துவிடுகிறது.","sw.czNeg":"t = <b>{z} மணி</b> இல் இது 0: நாம் தொடங்குவதற்கு முந்தைய நேரம், எனவே இந்த மெழுகுவர்த்தி ஏற்கெனவே தீர்ந்துவிட்டது.","sw.cz0":"t = <b>{z} மணி</b> இல் இது 0: சரியாகத் தொடக்கத்திலேயே.","sw.candleTry":"செய்து பார்: k ஐ மேலும் செங்குத்தாக்கு (மேலும் எதிர்மமாக்கு). மெழுகுவர்த்தி சீக்கிரம் தீர்கிறது.","sw.fz1":"காரணி வடிவம்: {f}. x = {zl} ஆகும்போது இது 0 (ஒரே புள்ளி இருமுறை: வளைவரை தரையை வெறுமனே தொடுகிறது).","sw.fz2":"காரணி வடிவம்: {f}. x = {zl} ஆகும்போது இது 0: நீர் ஒன்றில் தரையை விட்டு எழுந்து மற்றொன்றில் விழுகிறது.","sw.fUp":"(k 0 க்கு மேல் இருந்தால் வளைவரை மேல்நோக்கித் திறக்கிறது, உண்மையான தாரையால் அது முடியாது.)","sw.fSum":"தீர்க்காமலே சரிபார்: பூச்சியங்களின் கூட்டுத்தொகை {s}, பெருக்கற்பலன் {p}.","sw.fTry":"செய்து பார்: இரண்டு பூச்சியங்களையும் விலக்கு. தாரை அகலமாகவும் உயரமாகவும் ஆகிறது.","sw.cf3":"காரணி வடிவம்: {f}. x = {zl} இல் தண்டவாளம் தரைக் கோட்டில் உள்ளது. படி 3 என்றால் அத்தகைய புள்ளிகள் அதிகபட்சம் 3.","sw.cfRep1":"காரணி வடிவம்: {f}. x = {zl} இல் தண்டவாளம் தரைக் கோட்டில் உள்ளது. படி 3 என்றால் அத்தகைய புள்ளிகள் அதிகபட்சம் 3; இங்கே வெவ்வேறானவை 1 மட்டுமே, ஏனெனில் சில திரும்ப வருகின்றன.","sw.cfRepN":"காரணி வடிவம்: {f}. x = {zl} இல் தண்டவாளம் தரைக் கோட்டில் உள்ளது. படி 3 என்றால் அத்தகைய புள்ளிகள் அதிகபட்சம் 3; இங்கே வெவ்வேறானவை {d} மட்டுமே, ஏனெனில் சில திரும்ப வருகின்றன.","sw.ckUp":"k = {k} 0 க்கு மேல், எனவே தண்டவாளத்தின் வலது முனை <b>மேலே</b> செல்கிறது.","sw.ckDown":"k = {k} 0 க்குக் கீழ், எனவே தண்டவாளத்தின் வலது முனை <b>கீழே</b> செல்கிறது.","sw.cTry":"செய்து பார்: இரண்டு பூச்சியங்களைச் சமமாக்கு. அங்கே தண்டவாளம் தரைக் கோட்டைக் கடக்காமல் வெறுமனே தொடுகிறது.","sw.bDeg":"ஒவ்வொன்றிலும் x ஒருமுறை உள்ள மூன்று பகுதிகளைப் பெருக்கினால் படி 1 + 1 + 1 = <b>3</b>. x = {zl} ஆகும்போது V = 0: அந்த அளவுகளில் பெட்டி இல்லை.","sw.bV":"x = {x} cm க்கு: V = <b>{V} cm³</b>. கனஅளவை 0 க்கு மேல் தரும் அளவுகள் மட்டுமே உண்மையான பெட்டியை உருவாக்கும்.","sw.bVneg":"x = {x} cm க்கு: V = <b>{V} cm³</b>. (0 க்குக் கீழ்: இந்த x உண்மையான பெட்டி அல்ல.) கனஅளவை 0 க்கு மேல் தரும் அளவுகள் மட்டுமே உண்மையான பெட்டியை உருவாக்கும்.","sw.bTry":"செய்து பார்: ஒரு பூச்சியத்தை நகர்த்து. பொருளுள்ள அளவுகளின் நிழலிட்ட பட்டை மாறுகிறது.","sw.rem":"<b>மீதித் தேற்றம்</b>: மீதி என்பது வெறும் p({a}). p(x) இல் x = {a} பிரதியிடு: மீதி = <b>{pa}</b>.","sw.quot":"விடைப் பகுதி (ஈவு) {q}.","sw.fac":"மீதி 0, எனவே (x − {a}) என்பது p(x) இன் <b>காரணி</b>.","sw.nofac":"மீதி 0 அல்ல, எனவே (x − {a}) காரணி அல்ல.","sw.dTry":"செய்து பார்: a ஐ ஒரு பூச்சியத்துக்குச் சமமாக்கு. மீதி 0 ஆகிறது.",
  "g1":"இயற்கணித அடிப்படைத் தேற்றம்: படி n கொண்ட பல்லுறுப்புக்கோவைக்கு மீள்வுகளையும் சேர்த்துச் சரியாக n கலப்பெண் பூச்சியங்கள் உண்டு. மெய்ப் பூச்சியங்கள் வரைபடம் x-அச்சைச் சந்திக்கும் இடங்கள்; மற்றவை இணையிணைச் சோடிகள் a ± bi ஆக வருகின்றன; எனவே முப்படி வரைபடம் அச்சைக் குறைந்தது ஒருமுறை கடக்கும்.","qf":"p(x) = {f} இன் மூன்று பூச்சியங்களையும், மெய் மற்றும் கலப்பெண், காண்க.","sf1":"படி 3 → சரியாக 3 கலப்பெண் பூச்சியங்கள் (இயற்கணித அடிப்படைத் தேற்றம்); ஒவ்வொரு காரணியையும் 0 ஆக்குக",
  "name":"பல்லுறுப்புக்கோவைகள்: படி, பூச்சியங்கள், மீதித் தேற்றம்",
  "fsub":"படி n → அதிகபட்சம் n பூச்சியங்கள் · ax² + bx + c: α + β = −b/a, αβ = c/a · p(x) ÷ (x − a) மீதி p(a)",
  "idea":"பல்லுறுப்புக்கோவை என்பது முழு எண் அடுக்குகளுடன் axⁿ போன்ற உறுப்புகளின் கூட்டல்; அதன் பூச்சியங்கள் வரைபடம் x-அச்சைச் சந்திக்கும் இடங்கள், அவை படியை விட அதிகம் இருக்காது.",
  "p.k":"முதன்மைக் கெழு k","p.z1":"பூச்சியம் α","p.z2":"பூச்சியம் β","p.z3":"பூச்சியம் γ","p.a":"x − a ஆல் வகுத்தல்",
  "ex.candle":"🕯️ எரியும் மெழுகுவர்த்தி: நேரியல்","ex.fountain":"⛲ நீரூற்றுத் தாரை: இருபடி","ex.coaster":"🎢 ரோலர் கோஸ்டர் தண்டவாளம்: முப்படி","ex.box":"📦 தகட்டிலிருந்து பெட்டி: பெருக்கல்","ex.divide":"✏️ (x − a) ஆல் வகுத்தல்: மீதித் தேற்றம்",
  "v.deg":"படி","v.zeros":"பூச்சியங்கள்","v.quot":"ஈவு",
  "t1.candle":"மெழுகுவர்த்தியின் உயரம்: h(t) = {p}. படி 1 (நேரியல்): சரியாக ஒரு பூச்சியம், t = {z1} மணி, மெழுகுவர்த்தி தீரும் நேரம்.",
  "t2.terms":"உறுப்புகள் 3x² அல்லது −5 போன்ற துண்டுகள்; படி என்பது மிகப்பெரிய அடுக்கு. 7 ஒரு மாறிலி (படி 0); √x, 1/x பல்லுறுப்புக்கோவைகள் அல்ல.",
  "t3.candle":"t இன் கெழு ({k}) மெழுகுவர்த்தி ஒவ்வொரு மணிக்கும் எவ்வளவு குறைகிறது என்கிறது: நேர்கோட்டின் சாய்வு.",
  "t4.count":"படி {n}, எனவே அதிகபட்சம் {n} பூச்சியங்கள்; இங்கே வரைபடம் x-அச்சை {u} புள்ளிகளில் சந்திக்கிறது: {z}.",
  "t1.fountain":"தாரையின் உயரம்: p(x) = {p} = {f}. நீர் ஒரு பூச்சியத்தில் தரையிலிருந்து எழுந்து மற்றொன்றில் விழும்.",
  "t2.sumprod":"ax² + bx + c க்கு: பூச்சியங்களின் கூடுதல் = −b/a = {s}, பெருக்கல் = c/a = {pr}. தீர்க்காமலேயே சரிபார்க்கலாம்!",
  "t3.fountain":"கேளுங்கள்: பூச்சியங்கள் 2, 5 எனில் எந்த இருபடிக் கோவை? (k(x − 2)(x − 5) = k(x² − 7x + 10).)",
  "t.endup":"முடிவு நடத்தை: k = {k} > 0, எனவே வரைபடத்தின் வலது முனை மேலே செல்லும்.","t.enddown":"முடிவு நடத்தை: k = {k} < 0, எனவே வரைபடத்தின் வலது முனை கீழே செல்லும்.","t.zero":"k = 0 எனில் பூச்சியப் பல்லுறுப்புக்கோவை: ஒவ்வொரு x உம் பூச்சியம்.",
  "t1.coaster":"தண்டவாள உயரம் p(x) = {p} = {f}. முப்படிக் கோவைக்கு அதிகபட்சம் 3 பூச்சியங்கள்: இங்கே {z}.",
  "t3.coaster":"முப்படி ax³ + bx² + cx + d க்கு: α + β + γ = −b/a, αβ + βγ + γα = c/a, αβγ = −d/a.",
  "t1.box":"மூலைகளிலிருந்து x பக்கமுள்ள சதுரங்களை வெட்டி மடியுங்கள்: V(x) = {f} = {p}. படி 1 உள்ள மூன்று காரணிகளின் பெருக்கல் படி 3.",
  "t2.box":"பல்லுறுப்புக்கோவைகளைக் கூட்டினாலும் கழித்தாலும் பெருக்கினாலும் எப்போதும் பல்லுறுப்புக்கோவையே (அடைவுப் பண்பு), முழுக்களைப் போல. பெருக்கும்போது படிகள் கூடும்.",
  "t3.box":"கேளுங்கள்: பெட்டிக்கு x இன் எந்த மதிப்புகள் பொருள்படும்? (முதல் இரண்டு பூச்சியங்களுக்கு இடையே: நிழலிட்ட பட்டை.)",
  "t1.divide":"p(x) = {p} ஐ (x − {a}) ஆல் வகுக்க: ஈவு {q}, மீதி p({a}) = {r}.",
  "t2.divide":"மீதித் தேற்றம்: p(x) ஐ x − a ஆல் வகுத்தால் மீதி p(a). p(a) = 0 எனில் x − a ஒரு காரணி (காரணித் தேற்றம்).",
  "t3.divide":"பல்லுறுப்புக்கோவைகளின் நீள் வகுத்தல் எண்களின் நீள் வகுத்தல் போன்றதே: முதன்மை உறுப்புகளை வகு, பெருக்கு, கழி, கீழே இறக்கு.",
  "t4.divide":"விகிதமுறு கோவைகள் பொதுக் காரணிகளை நீக்கிச் சுருக்கப்படும்: (x² − 9) ÷ (x − 3) = x + 3 (x ≠ 3 க்கு).",
  "q1.candle":"பலகையில்: h(t) = {p}. மெழுகுவர்த்தி எப்போது தீரும்?","a1.candle":"t = {z} மணி",
  "q1.fountain":"பலகையில்: p(x) = {p}. அதன் பூச்சியங்களின் கூடுதல், பெருக்கல் காண்க.",
  "q1.box":"பலகையில்: V(x) = {f} ஐ விரித்தெழுதுக.","s.mult":"ஓர் அடைப்பின் ஒவ்வொரு உறுப்பையும் மற்றொன்றின் ஒவ்வொரு உறுப்பாலும் பெருக்கி, ஒத்த உறுப்புகளைச் சேர்க்க",
  "q1.divide":"பலகையில்: {p} ஐ x − {a} ஆல் வகுக்கும்போது மீதி காண்க.","s.rem":"மீதித் தேற்றம்: மீதி = p(a)","s.quot":"ஈவு: {q}","a.rem":"மீதி {r}",
  "q1.coaster":"பலகையில்: p(x) = {f} இன் பூச்சியங்களைக் காண்க.","s.zero":"ஏதேனும் ஒரு காரணி பூச்சியமானால் பெருக்கல் பூச்சியம்",
  "q2":"{p} இன் படியையும் உறுப்புகளின் எண்ணிக்கையையும் காண்க.","s2a":"படி என்பது x இன் மிகப்பெரிய அடுக்கு","s2b":"உறுப்புகளை எண்ணுக: {t}","a2":"படி {d}, {t} உறுப்புகள்",
  "q3":"{p} இன் பூச்சியங்களின் கூடுதல், பெருக்கல், பிறகு பூச்சியங்களைக் காண்க.","s3c":"அந்தக் கூடுதலும் பெருக்கலும் உள்ள இரண்டு எண்கள்: {a}, {b}",
  "q4":"{p} ஐ x − {a} ஆல் வகுக்கும்போது மீதி காண்க.",
  "q5":"x − {r} என்பது {p} இன் காரணியா?","s5a":"காரணித் தேற்றம்: p({r}) = 0 ஆ எனச் சரிபார்க்க","a5y":"ஆம்: p(a) = 0","a5n":"இல்லை: p(a) ≠ 0",
  "q6":"பெருக்குக: {f}.",
  "q7":"சுருக்குக: {p}.","s7":"பொதுக் காரணியை நீக்குக (x ≠ a க்கு)",
  "c.deg":"படி {n}","c.zeros":"{u} பூச்சியங்கள்"
 },
 kn:{
   "sw.and":"{a} ಮತ್ತು {b}","sw.ex_candle":"ಒಂದು ಮೇಣದಬತ್ತಿ ಸ್ಥಿರವಾಗಿ ಉರಿದು ಕರಗುತ್ತದೆ. t ಗಂಟೆಗಳ ನಂತರ ಅದರ ಎತ್ತರ h(t) = {t}.","sw.ex_fountain":"ಕಾರಂಜಿಯ ಧಾರೆಯ ಎತ್ತರ p(x) = {t}, ಇಲ್ಲಿ x ಎಂದರೆ ನೀರು ನೆಲದ ಉದ್ದಕ್ಕೂ ಎಷ್ಟು ದೂರ ಹೋಗಿದೆ ಎಂಬುದು.","sw.ex_coaster":"ನೆಲದ ರೇಖೆಯಿಂದ ರೋಲರ್ ಕೋಸ್ಟರ್ ಹಳಿಯ ಎತ್ತರ p(x) = {t}.","sw.ex_box":"ಕಾರ್ಡ್ ಹಾಳೆಯ ಮೂಲೆಗಳಿಂದ x cm ಬಾಹುವಿನ ಚೌಕಗಳನ್ನು ಕತ್ತರಿಸಿ, ಮಡಚಿ ಪೆಟ್ಟಿಗೆ ಮಾಡು. ಅದರ ಘನಫಲ V(x) = {f} cm³ (ಘನ ಸೆಂಟಿಮೀಟರ್).","sw.ex_divide":"p(x) = {t} ಅನ್ನು (x − {a}) ಇಂದ ಭಾಗಿಸು.","sw.idea":"<b>ಬಹುಪದಿ</b> 3{v}² ಅಥವಾ −5 ನಂತಹ ಪದಗಳನ್ನು ಕೂಡಿಸುತ್ತದೆ. ಅದರ <b>ಡಿಗ್ರಿ</b> ಅತಿ ದೊಡ್ಡ ಘಾತ. ಅದರ <b>ಶೂನ್ಯತೆಗಳು</b> ಅದನ್ನು 0 ಮಾಡುವ ಮೌಲ್ಯಗಳು: ನಕ್ಷೆ ಅಕ್ಷವನ್ನು ಸೇರುವ ಕಡೆ.","sw.k0":"k = 0 ಆದಾಗ ಪ್ರತಿ ಪದವೂ 0, ಆದ್ದರಿಂದ ಪ್ರತಿ {v} ಗೆ {fx} = 0: ನಕ್ಷೆ ಅಕ್ಷದ ಮೇಲೆ ಚಪ್ಪಟೆಯಾಗಿ ಮಲಗಿದೆ.","sw.k0Try":"ಮಾಡಿ ನೋಡು: k ಅನ್ನು 0 ಯಿಂದ ದೂರ ಸರಿಸು. ವಕ್ರ ಮರಳಿ ಬರುತ್ತದೆ.","sw.lin":"ಡಿಗ್ರಿ 1: ಒಂದು ಸರಳ ರೇಖೆ. ಪ್ರತಿ ಗಂಟೆಗೆ ಎತ್ತರ {k} ಬದಲಾಗುತ್ತದೆ.","sw.linUp":"ಡಿಗ್ರಿ 1: ಒಂದು ಸರಳ ರೇಖೆ. ಪ್ರತಿ ಗಂಟೆಗೆ ಎತ್ತರ {k} ಬದಲಾಗುತ್ತದೆ (ಮೇಲಕ್ಕೆ ಏರುತ್ತಾ, ಉರಿಯುವ ಮೇಣದಬತ್ತಿ ಹಾಗೆ ಮಾಡಲಾರದು).","sw.czPos":"t = <b>{z} ಗಂಟೆ</b> ಯಲ್ಲಿ ಇದು 0: ಆಗ ಮೇಣದಬತ್ತಿ ಮುಗಿದುಹೋಗುತ್ತದೆ.","sw.czNeg":"t = <b>{z} ಗಂಟೆ</b> ಯಲ್ಲಿ ಇದು 0: ನಾವು ಆರಂಭಿಸುವ ಮೊದಲಿನ ಸಮಯ, ಆದ್ದರಿಂದ ಈ ಮೇಣದಬತ್ತಿ ಆಗಲೇ ಮುಗಿದಿತ್ತು.","sw.cz0":"t = <b>{z} ಗಂಟೆ</b> ಯಲ್ಲಿ ಇದು 0: ಸರಿಯಾಗಿ ಆರಂಭದಲ್ಲೇ.","sw.candleTry":"ಮಾಡಿ ನೋಡು: k ಅನ್ನು ಇನ್ನಷ್ಟು ಕಡಿದಾಗಿಸು (ಇನ್ನಷ್ಟು ಋಣ). ಮೇಣದಬತ್ತಿ ಬೇಗ ಮುಗಿಯುತ್ತದೆ.","sw.fz1":"ಅಪವರ್ತನ ರೂಪ: {f}. x = {zl} ಆದಾಗ ಇದು 0 (ಒಂದೇ ಬಿಂದು ಎರಡು ಬಾರಿ: ವಕ್ರ ನೆಲವನ್ನು ಕೇವಲ ಮುಟ್ಟುತ್ತದೆ).","sw.fz2":"ಅಪವರ್ತನ ರೂಪ: {f}. x = {zl} ಆದಾಗ ಇದು 0: ನೀರು ಒಂದರಲ್ಲಿ ನೆಲ ಬಿಟ್ಟು ಇನ್ನೊಂದರಲ್ಲಿ ಬೀಳುತ್ತದೆ.","sw.fUp":"(k 0 ಕ್ಕಿಂತ ಹೆಚ್ಚಿದ್ದರೆ ವಕ್ರ ಮೇಲ್ಮುಖವಾಗಿ ತೆರೆಯುತ್ತದೆ, ನಿಜವಾದ ಧಾರೆ ಹಾಗೆ ಮಾಡಲಾರದು.)","sw.fSum":"ಬಿಡಿಸದೆಯೇ ಪರಿಶೀಲಿಸು: ಶೂನ್ಯತೆಗಳ ಮೊತ್ತ {s}, ಗುಣಲಬ್ಧ {p}.","sw.fTry":"ಮಾಡಿ ನೋಡು: ಎರಡು ಶೂನ್ಯತೆಗಳನ್ನು ದೂರ ಸರಿಸು. ಧಾರೆ ಅಗಲವಾಗಿ, ಎತ್ತರವಾಗಿ ಆಗುತ್ತದೆ.","sw.cf3":"ಅಪವರ್ತನ ರೂಪ: {f}. x = {zl} ಯಲ್ಲಿ ಹಳಿ ನೆಲದ ರೇಖೆಯ ಮೇಲಿದೆ. ಡಿಗ್ರಿ 3 ಎಂದರೆ ಅಂತಹ ಬಿಂದುಗಳು ಹೆಚ್ಚೆಂದರೆ 3.","sw.cfRep1":"ಅಪವರ್ತನ ರೂಪ: {f}. x = {zl} ಯಲ್ಲಿ ಹಳಿ ನೆಲದ ರೇಖೆಯ ಮೇಲಿದೆ. ಡಿಗ್ರಿ 3 ಎಂದರೆ ಅಂತಹ ಬಿಂದುಗಳು ಹೆಚ್ಚೆಂದರೆ 3; ಇಲ್ಲಿ ಬೇರೆ ಬೇರೆಯವು 1 ಮಾತ್ರ, ಏಕೆಂದರೆ ಕೆಲವು ಪುನರಾವರ್ತನೆಯಾಗಿವೆ.","sw.cfRepN":"ಅಪವರ್ತನ ರೂಪ: {f}. x = {zl} ಯಲ್ಲಿ ಹಳಿ ನೆಲದ ರೇಖೆಯ ಮೇಲಿದೆ. ಡಿಗ್ರಿ 3 ಎಂದರೆ ಅಂತಹ ಬಿಂದುಗಳು ಹೆಚ್ಚೆಂದರೆ 3; ಇಲ್ಲಿ ಬೇರೆ ಬೇರೆಯವು {d} ಮಾತ್ರ, ಏಕೆಂದರೆ ಕೆಲವು ಪುನರಾವರ್ತನೆಯಾಗಿವೆ.","sw.ckUp":"k = {k} 0 ಕ್ಕಿಂತ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಹಳಿಯ ಬಲ ತುದಿ <b>ಮೇಲಕ್ಕೆ</b> ಹೋಗುತ್ತದೆ.","sw.ckDown":"k = {k} 0 ಕ್ಕಿಂತ ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಹಳಿಯ ಬಲ ತುದಿ <b>ಕೆಳಕ್ಕೆ</b> ಹೋಗುತ್ತದೆ.","sw.cTry":"ಮಾಡಿ ನೋಡು: ಎರಡು ಶೂನ್ಯತೆಗಳನ್ನು ಸಮ ಮಾಡು. ಅಲ್ಲಿ ಹಳಿ ನೆಲದ ರೇಖೆಯನ್ನು ದಾಟದೆ ಕೇವಲ ಮುಟ್ಟುತ್ತದೆ.","sw.bDeg":"ಪ್ರತಿಯೊಂದರಲ್ಲೂ x ಒಮ್ಮೆ ಇರುವ ಮೂರು ಭಾಗಗಳನ್ನು ಗುಣಿಸಿದರೆ ಡಿಗ್ರಿ 1 + 1 + 1 = <b>3</b>. x = {zl} ಆದಾಗ V = 0: ಆ ಅಳತೆಗಳಲ್ಲಿ ಪೆಟ್ಟಿಗೆ ಇಲ್ಲ.","sw.bV":"x = {x} cm ಗೆ: V = <b>{V} cm³</b>. ಘನಫಲವನ್ನು 0 ಕ್ಕಿಂತ ಹೆಚ್ಚು ಕೊಡುವ ಅಳತೆಗಳು ಮಾತ್ರ ನಿಜವಾದ ಪೆಟ್ಟಿಗೆ ಮಾಡುತ್ತವೆ.","sw.bVneg":"x = {x} cm ಗೆ: V = <b>{V} cm³</b>. (0 ಕ್ಕಿಂತ ಕಡಿಮೆ: ಈ x ನಿಜವಾದ ಪೆಟ್ಟಿಗೆ ಅಲ್ಲ.) ಘನಫಲವನ್ನು 0 ಕ್ಕಿಂತ ಹೆಚ್ಚು ಕೊಡುವ ಅಳತೆಗಳು ಮಾತ್ರ ನಿಜವಾದ ಪೆಟ್ಟಿಗೆ ಮಾಡುತ್ತವೆ.","sw.bTry":"ಮಾಡಿ ನೋಡು: ಒಂದು ಶೂನ್ಯತೆಯನ್ನು ಸರಿಸು. ಅರ್ಥಪೂರ್ಣ ಅಳತೆಗಳ ನೆರಳಿನ ಪಟ್ಟಿ ಬದಲಾಗುತ್ತದೆ.","sw.rem":"<b>ಶೇಷ ಪ್ರಮೇಯ</b>: ಶೇಷ ಕೇವಲ p({a}). p(x) ನಲ್ಲಿ x = {a} ಆದೇಶಿಸು: ಶೇಷ = <b>{pa}</b>.","sw.quot":"ಉತ್ತರದ ಭಾಗ (ಭಾಗಲಬ್ಧ) {q}.","sw.fac":"ಶೇಷ 0, ಆದ್ದರಿಂದ (x − {a}) ಎಂಬುದು p(x) ನ <b>ಅಪವರ್ತನ</b>.","sw.nofac":"ಶೇಷ 0 ಅಲ್ಲ, ಆದ್ದರಿಂದ (x − {a}) ಅಪವರ್ತನ ಅಲ್ಲ.","sw.dTry":"ಮಾಡಿ ನೋಡು: a ಅನ್ನು ಒಂದು ಶೂನ್ಯತೆಗೆ ಸಮ ಮಾಡು. ಶೇಷ 0 ಆಗುತ್ತದೆ.",
  "g1":"ಬೀಜಗಣಿತದ ಮೂಲಭೂತ ಪ್ರಮೇಯ: n ಘಾತದ ಬಹುಪದಕ್ಕೆ ಪುನರಾವರ್ತನೆ ಸೇರಿ ಸರಿಯಾಗಿ n ಸಂಕೀರ್ಣ ಶೂನ್ಯಗಳಿವೆ. ವಾಸ್ತವ ಶೂನ್ಯಗಳು ನಕ್ಷೆ x-ಅಕ್ಷವನ್ನು ಸಂಧಿಸುವ ಸ್ಥಳಗಳು; ಉಳಿದವು ಸಂಯುಗ್ಮ ಜೋಡಿಗಳು a ± bi ಆಗಿ ಬರುತ್ತವೆ, ಆದ್ದರಿಂದ ಘನ ಬಹುಪದ ನಕ್ಷೆ ಕನಿಷ್ಠ ಒಮ್ಮೆ ಅಕ್ಷವನ್ನು ದಾಟುತ್ತದೆ.","qf":"p(x) = {f} ನ ಮೂರೂ ಶೂನ್ಯಗಳನ್ನು, ವಾಸ್ತವ ಮತ್ತು ಸಂಕೀರ್ಣ, ಕಂಡುಹಿಡಿಯಿರಿ.","sf1":"ಘಾತ 3 → ಸರಿಯಾಗಿ 3 ಸಂಕೀರ್ಣ ಶೂನ್ಯಗಳು (ಬೀಜಗಣಿತದ ಮೂಲಭೂತ ಪ್ರಮೇಯ); ಪ್ರತಿ ಅಪವರ್ತನವನ್ನು 0 ಮಾಡಿ",
  "name":"ಬಹುಪದಿಗಳು: ಡಿಗ್ರಿ, ಶೂನ್ಯತೆಗಳು, ಶೇಷ ಪ್ರಮೇಯ",
  "fsub":"ಡಿಗ್ರಿ n → ಗರಿಷ್ಠ n ಶೂನ್ಯತೆಗಳು · ax² + bx + c: α + β = −b/a, αβ = c/a · p(x) ÷ (x − a) ಶೇಷ p(a)",
  "idea":"ಬಹುಪದಿ ಎಂದರೆ ಪೂರ್ಣಾಂಕ ಘಾತಗಳ axⁿ ನಂತಹ ಪದಗಳ ಮೊತ್ತ; ಅದರ ಶೂನ್ಯತೆಗಳು ನಕ್ಷೆ x-ಅಕ್ಷವನ್ನು ಸಂಧಿಸುವ ಬಿಂದುಗಳು, ಅವು ಎಂದಿಗೂ ಡಿಗ್ರಿಗಿಂತ ಹೆಚ್ಚಿಲ್ಲ.",
  "p.k":"ಮುಖ್ಯ ಸಹಗುಣಕ k","p.z1":"ಶೂನ್ಯತೆ α","p.z2":"ಶೂನ್ಯತೆ β","p.z3":"ಶೂನ್ಯತೆ γ","p.a":"x − a ಇಂದ ಭಾಗಾಕಾರ",
  "ex.candle":"🕯️ ಉರಿಯುವ ಮೇಣದಬತ್ತಿ: ರೇಖೀಯ","ex.fountain":"⛲ ಕಾರಂಜಿಯ ಧಾರೆ: ವರ್ಗ","ex.coaster":"🎢 ರೋಲರ್ ಕೋಸ್ಟರ್ ಹಳಿ: ಘನ","ex.box":"📦 ಹಾಳೆಯಿಂದ ಪೆಟ್ಟಿಗೆ: ಗುಣಾಕಾರ","ex.divide":"✏️ (x − a) ಇಂದ ಭಾಗಾಕಾರ: ಶೇಷ ಪ್ರಮೇಯ",
  "v.deg":"ಡಿಗ್ರಿ","v.zeros":"ಶೂನ್ಯತೆಗಳು","v.quot":"ಭಾಗಲಬ್ಧ",
  "t1.candle":"ಮೇಣದಬತ್ತಿಯ ಎತ್ತರ: h(t) = {p}. ಡಿಗ್ರಿ 1 (ರೇಖೀಯ): ನಿಖರವಾಗಿ ಒಂದು ಶೂನ್ಯತೆ, t = {z1} ಗಂಟೆ, ಮೇಣದಬತ್ತಿ ಮುಗಿಯುವಾಗ.",
  "t2.terms":"ಪದಗಳು 3x² ಅಥವಾ −5 ನಂತಹ ತುಣುಕುಗಳು; ಡಿಗ್ರಿ ಅತಿ ದೊಡ್ಡ ಘಾತ. 7 ಸ್ಥಿರಾಂಕ (ಡಿಗ್ರಿ 0); √x ಮತ್ತು 1/x ಬಹುಪದಿಗಳಲ್ಲ.",
  "t3.candle":"t ಯ ಸಹಗುಣಕ ({k}) ಮೇಣದಬತ್ತಿ ಪ್ರತಿ ಗಂಟೆಗೆ ಎಷ್ಟು ಕರಗುತ್ತದೆ ಎಂದು ಹೇಳುತ್ತದೆ: ಸರಳರೇಖೆಯ ಇಳಿಜಾರು.",
  "t4.count":"ಡಿಗ್ರಿ {n}, ಆದ್ದರಿಂದ ಗರಿಷ್ಠ {n} ಶೂನ್ಯತೆಗಳು; ಇಲ್ಲಿ ನಕ್ಷೆ x-ಅಕ್ಷವನ್ನು {u} ಬಿಂದುಗಳಲ್ಲಿ ಸಂಧಿಸುತ್ತದೆ: {z}.",
  "t1.fountain":"ಧಾರೆಯ ಎತ್ತರ: p(x) = {p} = {f}. ನೀರು ಒಂದು ಶೂನ್ಯತೆಯಲ್ಲಿ ನೆಲದಿಂದ ಹೊರಟು ಇನ್ನೊಂದರಲ್ಲಿ ಬೀಳುತ್ತದೆ.",
  "t2.sumprod":"ax² + bx + c ಗೆ: ಶೂನ್ಯತೆಗಳ ಮೊತ್ತ = −b/a = {s}, ಗುಣಲಬ್ಧ = c/a = {pr}. ಬಿಡಿಸದೆಯೇ ಪರಿಶೀಲಿಸಬಹುದು!",
  "t3.fountain":"ಕೇಳಿ: ಶೂನ್ಯತೆಗಳು 2 ಮತ್ತು 5 ಆದರೆ ಯಾವ ವರ್ಗ ಬಹುಪದಿ? (k(x − 2)(x − 5) = k(x² − 7x + 10).)",
  "t.endup":"ಅಂತಿಮ ವರ್ತನೆ: k = {k} > 0, ಆದ್ದರಿಂದ ನಕ್ಷೆಯ ಬಲ ತುದಿ ಮೇಲೆ ಹೋಗುತ್ತದೆ.","t.enddown":"ಅಂತಿಮ ವರ್ತನೆ: k = {k} < 0, ಆದ್ದರಿಂದ ನಕ್ಷೆಯ ಬಲ ತುದಿ ಕೆಳಗೆ ಹೋಗುತ್ತದೆ.","t.zero":"k = 0 ಆದರೆ ಶೂನ್ಯ ಬಹುಪದಿ: ಪ್ರತಿ x ಶೂನ್ಯತೆ.",
  "t1.coaster":"ಹಳಿಯ ಎತ್ತರ p(x) = {p} = {f}. ಘನ ಬಹುಪದಿಗೆ ಗರಿಷ್ಠ 3 ಶೂನ್ಯತೆಗಳು: ಇಲ್ಲಿ {z}.",
  "t3.coaster":"ಘನ ax³ + bx² + cx + d ಗೆ: α + β + γ = −b/a, αβ + βγ + γα = c/a, αβγ = −d/a.",
  "t1.box":"ಮೂಲೆಗಳಿಂದ x ಬಾಹುವಿನ ಚೌಕಗಳನ್ನು ಕತ್ತರಿಸಿ ಮಡಚಿ: V(x) = {f} = {p}. ಡಿಗ್ರಿ 1 ರ ಮೂರು ಅಪವರ್ತನಗಳ ಗುಣಾಕಾರ ಡಿಗ್ರಿ 3.",
  "t2.box":"ಬಹುಪದಿಗಳನ್ನು ಕೂಡಿಸಿದರೂ, ಕಳೆದರೂ, ಗುಣಿಸಿದರೂ ಯಾವಾಗಲೂ ಬಹುಪದಿಯೇ ಸಿಗುತ್ತದೆ (ಸಂವೃತ ಗುಣ), ಪೂರ್ಣಾಂಕಗಳಂತೆ. ಗುಣಿಸಿದಾಗ ಡಿಗ್ರಿಗಳು ಕೂಡುತ್ತವೆ.",
  "t3.box":"ಕೇಳಿ: ಪೆಟ್ಟಿಗೆಗೆ x ನ ಯಾವ ಬೆಲೆಗಳು ಅರ್ಥಪೂರ್ಣ? (ಮೊದಲ ಎರಡು ಶೂನ್ಯತೆಗಳ ನಡುವೆ: ನೆರಳಿನ ಪಟ್ಟಿ.)",
  "t1.divide":"p(x) = {p} ಅನ್ನು (x − {a}) ಇಂದ ಭಾಗಿಸಿ: ಭಾಗಲಬ್ಧ {q}, ಶೇಷ p({a}) = {r}.",
  "t2.divide":"ಶೇಷ ಪ್ರಮೇಯ: p(x) ಅನ್ನು x − a ಇಂದ ಭಾಗಿಸಿದರೆ ಶೇಷ p(a). p(a) = 0 ಆದರೆ x − a ಒಂದು ಅಪವರ್ತನ (ಅಪವರ್ತನ ಪ್ರಮೇಯ).",
  "t3.divide":"ಬಹುಪದಿಗಳ ದೀರ್ಘ ಭಾಗಾಕಾರ ಸಂಖ್ಯೆಗಳ ದೀರ್ಘ ಭಾಗಾಕಾರದಂತೆಯೇ: ಮುಖ್ಯ ಪದಗಳನ್ನು ಭಾಗಿಸಿ, ಗುಣಿಸಿ, ಕಳೆಯಿರಿ, ಕೆಳಗಿಳಿಸಿ.",
  "t4.divide":"ಭಾಗಲಬ್ಧ ಅಭಿವ್ಯಕ್ತಿಗಳನ್ನು ಸಾಮಾನ್ಯ ಅಪವರ್ತನಗಳನ್ನು ತೆಗೆದು ಸುಲಭಗೊಳಿಸುತ್ತಾರೆ: (x² − 9) ÷ (x − 3) = x + 3 (x ≠ 3 ಗೆ).",
  "q1.candle":"ಫಲಕದಲ್ಲಿ: h(t) = {p}. ಮೇಣದಬತ್ತಿ ಯಾವಾಗ ಮುಗಿಯುತ್ತದೆ?","a1.candle":"t = {z} ಗಂಟೆ",
  "q1.fountain":"ಫಲಕದಲ್ಲಿ: p(x) = {p}. ಅದರ ಶೂನ್ಯತೆಗಳ ಮೊತ್ತ ಮತ್ತು ಗುಣಲಬ್ಧ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.box":"ಫಲಕದಲ್ಲಿ: V(x) = {f} ಅನ್ನು ವಿಸ್ತರಿಸಿ.","s.mult":"ಒಂದು ಆವರಣದ ಪ್ರತಿ ಪದವನ್ನು ಇನ್ನೊಂದರ ಪ್ರತಿ ಪದದಿಂದ ಗುಣಿಸಿ, ಸಜಾತೀಯ ಪದಗಳನ್ನು ಸೇರಿಸಿ",
  "q1.divide":"ಫಲಕದಲ್ಲಿ: {p} ಅನ್ನು x − {a} ಇಂದ ಭಾಗಿಸಿದಾಗ ಶೇಷ ಕಂಡುಹಿಡಿಯಿರಿ.","s.rem":"ಶೇಷ ಪ್ರಮೇಯ: ಶೇಷ = p(a)","s.quot":"ಭಾಗಲಬ್ಧ: {q}","a.rem":"ಶೇಷ {r}",
  "q1.coaster":"ಫಲಕದಲ್ಲಿ: p(x) = {f} ನ ಶೂನ್ಯತೆಗಳನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.","s.zero":"ಯಾವುದಾದರೂ ಒಂದು ಅಪವರ್ತನ ಸೊನ್ನೆಯಾದರೆ ಗುಣಲಬ್ಧ ಸೊನ್ನೆ",
  "q2":"{p} ನ ಡಿಗ್ರಿ ಮತ್ತು ಪದಗಳ ಸಂಖ್ಯೆ ಕಂಡುಹಿಡಿಯಿರಿ.","s2a":"ಡಿಗ್ರಿ x ನ ಅತಿ ದೊಡ್ಡ ಘಾತ","s2b":"ಪದಗಳನ್ನು ಎಣಿಸಿ: {t}","a2":"ಡಿಗ್ರಿ {d}, {t} ಪದಗಳು",
  "q3":"{p} ನ ಶೂನ್ಯತೆಗಳ ಮೊತ್ತ, ಗುಣಲಬ್ಧ, ನಂತರ ಶೂನ್ಯತೆಗಳನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.","s3c":"ಆ ಮೊತ್ತ ಮತ್ತು ಗುಣಲಬ್ಧದ ಎರಡು ಸಂಖ್ಯೆಗಳು: {a} ಮತ್ತು {b}",
  "q4":"{p} ಅನ್ನು x − {a} ಇಂದ ಭಾಗಿಸಿದಾಗ ಶೇಷ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q5":"x − {r} ಎಂಬುದು {p} ನ ಅಪವರ್ತನವೇ?","s5a":"ಅಪವರ್ತನ ಪ್ರಮೇಯ: p({r}) = 0 ಆಗುತ್ತದೆಯೇ ನೋಡಿ","a5y":"ಹೌದು: p(a) = 0","a5n":"ಇಲ್ಲ: p(a) ≠ 0",
  "q6":"ಗುಣಿಸಿ: {f}.",
  "q7":"ಸುಲಭಗೊಳಿಸಿ: {p}.","s7":"ಸಾಮಾನ್ಯ ಅಪವರ್ತನವನ್ನು ತೆಗೆಯಿರಿ (x ≠ a ಗೆ)",
  "c.deg":"ಡಿಗ್ರಿ {n}","c.zeros":"{u} ಶೂನ್ಯತೆಗಳು"
 }
},
kw:{
  en:{law:["polynomial","zeros of","zeroes","degree of","remainder theorem","factor theorem","cubic","long division"],
    ex:{candle:["candle","linear polynomial","burns"],fountain:["fountain","jet","sum and product","quadratic polynomial"],coaster:["roller coaster","coaster","cubic"],box:["box from","open box","sheet","volume polynomial","multiply polynomials"],divide:["remainder","divide","divided by","factor theorem","long division","synthetic"]},
    param:{k:["coefficient"]},divw:["divide","divided","remainder","factor","÷"]},
  es:{law:["polinomio","ceros","grado","teorema del resto","teorema del factor","cúbico","división larga"],
    ex:{candle:["vela","polinomio lineal"],fountain:["fuente","chorro","suma y producto"],coaster:["montaña rusa","cúbico"],box:["caja","lámina","multiplicar polinomios"],divide:["resto","dividir","entre x","teorema del factor"]},
    param:{k:["coeficiente"]},divw:["dividir","divide","resto","factor","entre"]},
  hi:{law:["बहुपद","शून्यक","घात","शेषफल प्रमेय","गुणनखंड प्रमेय","त्रिघात"],
    ex:{candle:["मोमबत्ती","रैखिक बहुपद"],fountain:["फव्वारा","फव्वारे","योग और गुणनफल"],coaster:["रोलर कोस्टर","त्रिघात"],box:["डिब्बा","चादर","गुणा"],divide:["शेषफल","भाग","गुणनखंड प्रमेय"]},
    param:{k:["गुणांक"]},divw:["भाग","शेषफल","गुणनखंड"]},
  te:{law:["బహుపది","శూన్యాలు","పరిమాణం","శేష సిద్ధాంత","కారణాంక సిద్ధాంత","ఘన బహుపది"],
    ex:{candle:["కొవ్వొత్తి","రేఖీయ బహుపది"],fountain:["ఫౌంటెన్","ధార","మొత్తం, లబ్ధం"],coaster:["రోలర్ కోస్టర్","ఘన"],box:["పెట్టె","రేకు","గుణకారం"],divide:["శేషం","భాగించ","కారణాంక సిద్ధాంత"]},
    param:{k:["గుణకం"]},divw:["భాగించ","శేష","కారణాంక"]},
  ta:{law:["பல்லுறுப்புக்கோவை","பூச்சிய","மீதித் தேற்ற","காரணித் தேற்ற","முப்படி"],
    ex:{candle:["மெழுகுவர்த்தி","நேரியல்"],fountain:["நீரூற்று","தாரை","கூடுதல், பெருக்கல்"],coaster:["ரோலர் கோஸ்டர்","முப்படி"],box:["பெட்டி","தகடு","பெருக்கல்"],divide:["மீதி","வகு","காரணித் தேற்ற"]},
    param:{k:["கெழு"]},divw:["வகு","மீதி","காரணி"]},
  kn:{law:["ಬಹುಪದಿ","ಶೂನ್ಯತೆ","ಶೇಷ ಪ್ರಮೇಯ","ಅಪವರ್ತನ ಪ್ರಮೇಯ","ಘನ ಬಹುಪದಿ"],
    ex:{candle:["ಮೇಣದಬತ್ತಿ","ರೇಖೀಯ ಬಹುಪದಿ"],fountain:["ಕಾರಂಜಿ","ಧಾರೆ","ಮೊತ್ತ ಮತ್ತು ಗುಣಲಬ್ಧ"],coaster:["ರೋಲರ್ ಕೋಸ್ಟರ್","ಘನ"],box:["ಪೆಟ್ಟಿಗೆ","ಹಾಳೆ","ಗುಣಾಕಾರ"],divide:["ಶೇಷ","ಭಾಗಿಸ","ಅಪವರ್ತನ ಪ್ರಮೇಯ"]},
    param:{k:["ಸಹಗುಣಕ"]},divw:["ಭಾಗಿಸ","ಶೇಷ","ಅಪವರ್ತನ"]}
}
});
})(window.TB);
