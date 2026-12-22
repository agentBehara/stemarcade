// Algebraic Fractions: Simplify, Add, Subtract, Multiply, Divide and Solve — STEM Arcade Teacher Board topic (GCSE Higher, Scottish N5, MYP 4-5).
// One file = one topic: scene, numbers, talk points, problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick,rint}=TB;
const ID='algfrac', tx=TB.tr(ID);
const M=['(x + p)(x + q) ÷ (x + p)(x + r)','a ÷ (x + p) + b ÷ (x + q)','a ÷ (x + p) − b ÷ (x + q)','(x + p) ÷ (x + q) × (x + r) ÷ (x + p)','a ÷ (x + p) ÷ b ÷ (x + p)(x + q)','a ÷ (x + p) = b ÷ (x + q)','a ÷ (x + p) + b ÷ (x + q) = 1'], md=v=>Math.max(0,M.indexOf(v));
const DO=['s','o','o','s','s','x','x'];
const lin=p=>p===0?'x':'x '+(p<0?'− ':'+ ')+Math.abs(p);
const fac=p=>p===0?'x':'('+lin(p)+')';
const sg=v=>(v<0?'− ':'+ ')+fmt(Math.abs(v));
const times=(a,p)=>(a===1?'':String(a))+fac(p);
const pstr=C=>{ const n=C.length-1; let o=''; C.forEach((c0,i)=>{ const pw=n-i; if(Math.abs(c0)<1e-12) return; const m=Math.abs(c0), v=pw===0?'':pw===1?'x':'x²', num=(m===1&&pw)?'':fmt(m,4);
  o+=o?(c0<0?' − ':' + ')+num+v:(c0<0?'−':'')+num+v; }); return o||'0'; };
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
// one-line form of a step: fractions as (top) ÷ (bottom)
const outer=s=>{ let d=0; for(let i=0;i<s.length;i++){ const ch=s[i]; if(ch==='(') d++; else if(ch===')') d--; else if(d===0&&(s.substr(i,3)===' + '||s.substr(i,3)===' − ')) return true; } return false; };
const par=s=>outer(s)?'('+s+')':s;
const pj=P=>P.map(x=>typeof x==='string'?x:x.t).join('');
const line=items=>items.map(it=>typeof it==='string'?it:par(pj(it.n))+' ÷ '+par(pj(it.d))).join(' ');
TB.topic({
id:ID, subj:'math', ord:182, short:"a ÷ (x + p) + b ÷ (x + q)",
hint:[],
route:[{kw:'afw',s:70}],
formula:'a/(x + p) + b/(x + q) = (a(x + q) + b(x + p)) ÷ ((x + p)(x + q))',
params:{ a:{l:'p.a',u:'',min:1,max:60,step:1}, b:{l:'p.b',u:'',min:1,max:60,step:1}, p:{l:'p.p',u:'',min:-9,max:9,step:1}, q:{l:'p.q',u:'',min:-9,max:9,step:1}, r:{l:'p.r',u:'',min:-9,max:9,step:1}, m:{l:'p.m',choice:M} },
examples:[
  {id:'plots',set:{a:1,b:1,p:2,q:3,r:5,m:M[0]},ic:'🌱'},
  {id:'trip',set:{a:12,b:12,p:0,q:2,r:1,m:M[1]},ic:'🚲'},
  {id:'share',set:{a:60,b:60,p:0,q:2,r:1,m:M[2]},ic:'🍕'},
  {id:'gears',set:{a:1,b:1,p:3,q:1,r:5,m:M[3]},ic:'⚙️'},
  {id:'exam',set:{a:6,b:3,p:2,q:-1,r:1,m:M[4]},ic:'📝'},
  {id:'boat',set:{a:12,b:8,p:2,q:-2,r:1,m:M[5]},ic:'🚤'},
  {id:'run',set:{a:3,b:12,p:0,q:4,r:1,m:M[6]},ic:'🏃'}
],
calc(p){ const k=md(p.m), a=Math.round(p.a), b=Math.round(p.b), P=Math.round(p.p), Q=Math.round(p.q), R=Math.round(p.r), r={k,a,b,p:P,q:Q,r:R,sols:[]};
  const F=(n,d)=>({n,d}), K=t=>({t,k:1});
  if(k===0){ r.L=[[F([pstr([1,P+Q,P*Q])],[pstr([1,P+R,P*R])])],['=',F([K(fac(P)),fac(Q)],[K(fac(P)),fac(R)])],['=',Q===R?'1':F([lin(Q)],[lin(R)])]];
    r.res=Q===R?'1':par(lin(Q))+' ÷ '+par(lin(R)); r.X=[-P,-R]; r.f=fac(P); r.org=x=>(x+P)*(x+Q)/((x+P)*(x+R)); r.sim=x=>(x+Q)/(x+R); }
  else if(k===1||k===2){ const s=k===1?1:-1, op=k===1?'+':'−';
    if(P===Q){ r.L=[[F([String(a)],[lin(P)]),op,F([String(b)],[lin(Q)])],['=',F([a+' '+op+' '+b],[lin(P)])],['=',F([fmt(a+s*b)],[lin(P)])]]; r.res=fmt(a+s*b)+' ÷ '+par(lin(P)); }
    else { const n=pstr([0,a+s*b,a*Q+s*b*P]); r.L=[[F([String(a)],[lin(P)]),op,F([String(b)],[lin(Q)])],['=',F([times(a,Q)+' '+op+' '+times(b,P)],[fac(P)+fac(Q)])],['=',F([n],[fac(P)+fac(Q)])]]; r.res=par(n)+' ÷ '+fac(P)+fac(Q); }
    r.X=[-P,-Q]; r.f=fac(P)+fac(Q); r.org=x=>a/(x+P)+s*b/(x+Q); r.sim=r.org; }
  else if(k===3){ r.L=[[F([lin(P)],[lin(Q)]),'×',F([lin(R)],[lin(P)])],['=',F([K(fac(P)),fac(R)],[fac(Q),K(fac(P))])],['=',R===Q?'1':F([lin(R)],[lin(Q)])]];
    r.res=R===Q?'1':par(lin(R))+' ÷ '+par(lin(Q)); r.X=[-P,-Q]; r.f=fac(P); r.org=x=>(x+P)/(x+Q)*((x+R)/(x+P)); r.sim=x=>(x+R)/(x+Q); }
  else if(k===4){ const g=gcd(a,b), A=a/g, B=b/g, top=(A===1?'':String(A))+fac(Q);
    r.L=[[F([String(a)],[lin(P)]),'÷',F([String(b)],[fac(P)+fac(Q)])],['=',F([String(a),K(fac(P)),fac(Q)],[K(fac(P)),' × '+b])],['=',B===1?(A===1?lin(Q):top):F([top],[String(B)])]];
    r.res=B===1?(A===1?lin(Q):top):top+' ÷ '+B; r.X=[-P,-Q]; r.f=fac(P); r.org=x=>(a/(x+P))/(b/((x+P)*(x+Q))); r.sim=x=>a*(x+Q)/b; }
  else if(k===5){ const c1=a-b, c0=b*P-a*Q; r.eq=times(a,Q)+' = '+times(b,P); r.L=[[F([String(a)],[lin(P)]),'=',F([String(b)],[lin(Q)])],['⇒',r.eq],['⇒',(c1===0?'0x':pstr([0,c1,0]))+' = '+fmt(c0)]];
    if(c1!==0){ const x0=c0/c1; r.sols=[x0]; r.L[2].push('⇒','x = '+fmt(x0,3)); } else r.none=true;
    r.X=[-P,-Q]; r.lhs=x=>a/(x+P); r.rhs=x=>b/(x+Q); r.res=r.sols.length?'x = '+fmt(r.sols[0],3):'—'; }
  else { const Bq=P+Q-a-b, Cq=P*Q-a*Q-b*P, D=Bq*Bq-4*Cq; r.eq=times(a,Q)+' + '+times(b,P)+' = '+fac(P)+fac(Q); r.quad=pstr([1,Bq,Cq])+' = 0';
    r.L=[[F([String(a)],[lin(P)]),'+',F([String(b)],[lin(Q)]),'= 1'],['⇒',r.eq],['⇒',r.quad]];
    if(D>=0){ const s0=Math.sqrt(D); [(-Bq+s0)/2,(-Bq-s0)/2].forEach(x=>{ if(!r.sols.some(y=>Math.abs(y-x)<1e-9)) r.sols.push(x); }); }
    r.rej=r.sols.filter(x=>Math.abs(x+P)<1e-9||Math.abs(x+Q)<1e-9); r.sols=r.sols.filter(x=>!r.rej.includes(x)).sort((u,v)=>v-u);
    r.L[2].push('⇒',r.sols.length?'x = '+r.sols.map(x=>fmt(x,3)).join(', '):'∅'); r.none=!r.sols.length;
    r.X=[-P,-Q]; r.lhs=x=>a/(x+P)+b/(x+Q); r.rhs=()=>1; r.res=r.sols.length?'x = '+r.sols.map(x=>fmt(x,3)).join(', '):'—'; }
  r.X=[...new Set(r.X)].sort((u,v)=>u-v); r.E=line(r.L[0]);
  const cand=[1,2,3,4,5,6,7,-3,8].filter(x=>!r.X.includes(x)); r.cand=cand;
  return r; },
chk(r,x){ return r.k<5?[r.org(x),r.sim(x)]:[r.lhs(x),r.rhs(x)]; },
vals(p,r,ex){ const xs=r.X.map(v=>fmt(v)).join(', '), x=r.cand[0], c=this.chk(r,x);
  if(r.k<5) return [[tx('v.expr'),r.E],[tx('v.res'),r.res],[tx('v.excl'),xs],[tx('v.chk',{x}),fmt(c[0],4)+' = '+fmt(c[1],4)]];
  return [[tx('v.eq'),r.E],[tx('v.clear'),r.k===5?r.eq:r.quad],[tx('v.sol'),r.none?tx('c.none'):r.res],[tx('v.excl'),xs]]; },
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const ML=items=>items.map(it=>typeof it==='string'?it:par(pj(it.n))+' ÷ '+(/\)\(|×|^\w\(|^\d+\w/.test(pj(it.d))?'('+pj(it.d)+')':par(pj(it.d)))).join(' '), out=[], k=r.k, X=r.X.map(v=>fmt(v)), S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); formulas are filled in with {placeholders}.
  const xl=X.length>1?S('or',{a:X.slice(0,-1).join(', '),b:X[X.length-1]}):X[0], never=S('never',{xl});
  const st=['plots','trip','share','gears','exam','boat','run'].includes(ex.id)?S(ex.id):'';
  out.push(st+' '+S('shows',{e:k===4?r.L[0].map(it=>typeof it==='string'?it:'('+ML([it])+')').join(' '):ML(r.L[0])}));
  out.push(S('r'+k));
  if(k<5){ const x=r.cand[0], c=this.chk(r,x);
    out.push(S('work',{w1:ML(r.L[1]),w2:ML(r.L[2]),a:ML(r.L[2]).replace(/^= /,'')}));
    out.push(S('check',{x,c:fmt(c[0],3)})+' '+never);
    out.push(S(k===0?'try0':'try1')); }
  else { out.push(r.k===5?S('clear5',{eq:r.eq,s:ML(r.L[2].slice(0,2)).replace(/^⇒ /,'')}):S('clear6',{q:r.quad}));
    const rej=r.rej&&r.rej.length?r.rej.map(v=>fmt(v,3)).join(', '):'';
    out.push(r.none?(k===5?S(r.b*r.p-r.a*r.q===0?'every':'nosol'):(rej?S('noAnsRej',{rej}):S('noAns')))
      :S('so',{res:r.res})+(rej?' '+S('rej',{rej}):'')+' '+never+(ex.id==='run'&&r.sols.some(v=>v<0)?' '+S('speed'):''));
    out.push(S('tryS')); }
  return out.map(t=>t.replace(/(^|[^\w])-(?=\d)/g,'$1−')); },
talk(p,r,ex){ const k=r.k, x=r.cand[0], c=this.chk(r,x), o={f:r.f,R:r.res,X:r.X.map(v=>fmt(v)).join(', '),x,L:fmt(c[0],4),E:k===5?r.eq:r.quad,s:r.sols.map(v=>fmt(v,3)).join(', ')||'—',D:r.f,b:r.b};
  const t1=(k===5||k===6)&&r.none?'t1.'+k+'n':'t1.'+k;
  return [tx(t1,o),tx('t2.'+k,o),tx('t3.'+k,o),tx('t4.'+ex.id),tx('t5',o)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); c.save(); const fin=t>=999, k=r.k, ph=fin?1:(t%9)/9, shown=fin?3:Math.min(3,1+Math.floor(ph*6)), cancelOn=fin||ph>0.45;
  label(c,(ex.ic||'')+' '+tx('m'+k),24,30,THEME.gold,19,'left');
  // --- the algebra, one step per line ---
  const pw=(P,sz)=>{ c.font='800 '+sz+'px '+CF; return P.reduce((w,x)=>w+c.measureText(typeof x==='string'?x:x.t).width,0); };
  const iw=(it,sz)=>{ c.font='800 '+sz+'px '+CF; return typeof it==='string'?c.measureText(it).width:Math.max(pw(it.n,sz),pw(it.d,sz))+14; };
  const parts=(P,x,y,sz,col)=>{ let cx=x; P.forEach(q=>{ const s=typeof q==='string'?q:q.t; c.font='800 '+sz+'px '+CF; c.fillStyle=col; c.textAlign='left'; c.textBaseline='middle'; c.fillText(s,cx,y); const w=c.measureText(s).width;
      if(typeof q!=='string'&&q.k&&cancelOn){ c.strokeStyle=THEME.force; c.lineWidth=3; c.beginPath(); c.moveTo(cx-2,y+sz*0.45); c.lineTo(cx+w+2,y-sz*0.45); c.stroke(); } cx+=w; }); };
  const lineW=(items,sz)=>items.reduce((w,it)=>w+iw(it,sz)+12,0);
  const drawLine=(items,x,y,sz,col)=>{ let cx=x; items.forEach(it=>{ const w=iw(it,sz);
      if(typeof it==='string'){ c.font='800 '+sz+'px '+CF; c.fillStyle=col; c.textAlign='left'; c.textBaseline='middle'; c.fillText(it,cx,y); }
      else { const wn=pw(it.n,sz), wd=pw(it.d,sz); parts(it.n,cx+(w-wn)/2,y-sz*0.72,sz,col); c.strokeStyle=col; c.lineWidth=2.5; c.beginPath(); c.moveTo(cx,y); c.lineTo(cx+w,y); c.stroke(); parts(it.d,cx+(w-wd)/2,y+sz*0.78,sz,col); }
      cx+=w+12; }); };
  const cols=[THEME.ink,THEME.vel,THEME.good];
  for(let i=0;i<shown;i++){ const items=r.L[i], sz0=26, w=lineW(items,sz0), sz=Math.max(13,Math.min(sz0,sz0*560/Math.max(w,1))); drawLine(items,40,110+i*92,sz,cols[i]); }
  if(r.X.length) label(c,'x ≠ '+r.X.map(v=>fmt(v)).join(', '),300,368,THEME.force,16);
  // --- the graph ---
  const gx0=630, gx1=930, gy0=190, gy1=500, XL=-10, XR=Math.max(10,...r.sols.map(v=>Math.ceil(v+3))), YC=8, PX=x=>gx0+(x-XL)/(XR-XL)*(gx1-gx0), PY=y=>(gy0+gy1)/2-clamp(y,-YC*1.5,YC*1.5)/YC*(gy1-gy0)/2;
  c.fillStyle=THEME.panel; rr(c,gx0-8,gy0-8,gx1-gx0+16,gy1-gy0+16,10); c.fill();
  c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(gx0,PY(0)); c.lineTo(gx1,PY(0)); c.moveTo(PX(0),gy0); c.lineTo(PX(0),gy1); c.stroke();
  const plot=(f,col,w,dash)=>{ c.save(); c.beginPath(); c.rect(gx0,gy0,gx1-gx0,gy1-gy0); c.clip(); c.strokeStyle=col; c.lineWidth=w; c.setLineDash(dash||[]); c.beginPath(); let pen=false, prev=null;
    for(let i=0;i<=360;i++){ const x=XL+(XR-XL)*i/360, y=f(x), cross=r.X.some(v=>prev!=null&&(prev-v)*(x-v)<=0); if(!isFinite(y)||Math.abs(y)>YC*3||cross){ pen=false; prev=x; continue; } pen?c.lineTo(PX(x),PY(y)):c.moveTo(PX(x),PY(y)); pen=true; prev=x; }
    c.stroke(); c.restore(); };
  c.setLineDash([4,5]); c.strokeStyle=THEME.force; c.lineWidth=1.5; r.X.forEach(v=>{ if(v>=XL&&v<=XR){ c.beginPath(); c.moveTo(PX(v),gy0); c.lineTo(PX(v),gy1); c.stroke(); } }); c.setLineDash([]);
  if(k<5){ plot(r.org,THEME.vel,4); plot(r.sim,THEME.gold,2,[7,6]);
    r.X.forEach(v=>{ const y=r.sim(v); if(isFinite(y)&&Math.abs(y)<YC&&v>=XL&&v<=XR){ c.fillStyle=THEME.sky; c.strokeStyle=THEME.ink; c.lineWidth=2.5; c.beginPath(); c.arc(PX(v),PY(y),6,0,7); c.fill(); c.stroke(); } }); }
  else { plot(r.lhs,THEME.vel,4); plot(r.rhs,THEME.fric,3);
    r.sols.forEach(x=>{ const y=r.rhs(x); if(x>=XL&&x<=XR&&Math.abs(y)<YC){ c.fillStyle=THEME.gold; c.beginPath(); c.arc(PX(x),PY(y),7,0,7); c.fill(); label(c,'x = '+fmt(x,2),PX(x),PY(y)-22,THEME.gold,13); } }); }
  // a tracer checks that both sides agree
  const xs=r.cand, xt=xs[fin?0:Math.floor(t/1.5)%xs.length], cv=this.chk(r,xt);
  if(xt>=XL&&xt<=XR&&isFinite(cv[0])&&Math.abs(cv[0])<YC){ c.fillStyle=THEME.force; c.beginPath(); c.arc(PX(xt),PY(cv[0]),7,0,7); c.fill(); }
  const same=Math.abs(cv[0]-cv[1])<1e-9;
  readout(c,['x = '+xt,(k<5?'= ':'L = ')+fmt(cv[0],4),(k<5?'→ ':'R = ')+fmt(cv[1],4)+(k<5?(same?'  ✔':''):(same?'  =':'  ≠'))],W-330,40);
  if(ex.id==='plots'&&k===0){ // two plots sharing a side (x + p)
    const s=10, w1=clamp(xt+r.p,0.5,11)*s, h1=clamp(xt+r.q,0.5,11)*s, h2=clamp(xt+r.r,0.5,11)*s, bx=40, by=520;
    c.fillStyle='rgba(61,220,151,0.5)'; c.fillRect(bx,by-h1,w1,h1); c.fillStyle='rgba(255,179,71,0.5)'; c.fillRect(bx+w1+30,by-h2,w1,h2);
    c.strokeStyle=THEME.ink; c.lineWidth=2; c.strokeRect(bx,by-h1,w1,h1); c.strokeRect(bx+w1+30,by-h2,w1,h2); }
  c.restore(); },
problems(p,r,ex){ const k=r.k, st=[];
  if(k===0) st.push(tx('s.fac'),line(r.L[1]),tx('s.can',{f:r.f}));
  else if(k===1||k===2) st.push(tx('s.cd',{D:r.f}),line(r.L[1]),'= '+r.res);
  else if(k===3) st.push(line(r.L[1]),tx('s.can',{f:r.f}));
  else if(k===4) st.push(tx('s.flip'),line(r.L[1]),'= '+r.res);
  else if(k===5) st.push(tx('s.cross'),r.eq,r.none?tx('c.none'):r.res);
  else st.push(tx('s.cross'),r.eq,r.quad);
  const cur={from:true,q:tx('b.'+DO[k],{E:r.E}),steps:st,ans:(k<5?r.res:(r.none?tx('c.none'):r.res))+(k<5?'  (x ≠ '+r.X.map(v=>fmt(v)).join(', ')+')':'')};
  // simplify (x + p)(x + q) ÷ (x² − p²)
  const p2=pick([1,2,3,4,5]), q2=pick([1,2,3,4,6].filter(v=>v!==p2&&v!==-p2)), E2=par(pstr([1,p2+q2,p2*q2]))+' ÷ '+par(pstr([1,0,-p2*p2]));
  const q2o={q:tx('q.s',{E:E2}),steps:[tx('s.fac'),fac(p2)+fac(q2)+' ÷ '+fac(p2)+fac(-p2),tx('s.can',{f:fac(p2)})],ans:par(lin(q2))+' ÷ '+par(lin(-p2))};
  // add two fractions
  const a3=pick([1,2,3,5]), b3=pick([1,2,4]), p3=pick([1,2,3]), q3=pick([-1,-2,4,5].filter(v=>v!==p3)), n3=pstr([0,a3+b3,a3*q3+b3*p3]);
  const q3o={q:tx('q.o',{E:a3+' ÷ '+par(lin(p3))+' + '+b3+' ÷ '+par(lin(q3))}),steps:[tx('s.cd',{D:fac(p3)+fac(q3)}),'('+times(a3,q3)+' + '+times(b3,p3)+') ÷ '+fac(p3)+fac(q3)],ans:par(n3)+' ÷ '+fac(p3)+fac(q3)};
  // solve a/(x + p) = b/(x + q) with a whole-number answer
  const [x4,p4,q4,m4]=pick([[2,1,4,1],[3,-1,2,2],[4,2,-1,1],[5,1,3,1],[6,-2,2,1],[1,3,5,2]]), a4=m4*(x4+p4), b4=m4*(x4+q4);
  const q4o={q:tx('q.x',{E:a4+' ÷ '+par(lin(p4))+' = '+b4+' ÷ '+par(lin(q4))}),steps:[tx('s.cross'),times(a4,q4)+' = '+times(b4,p4),`${a4-b4}x = ${b4*p4-a4*q4}`],ans:'x = '+x4};
  // multiply and cancel: (x² − k²) ÷ (x + j) × (x + j) ÷ (x − k)
  const k5=pick([2,3,4,5]), j5=pick([1,6,7]);
  const q5o={q:tx('q.s',{E:par(pstr([1,0,-k5*k5]))+' ÷ '+par(lin(j5))+' × '+par(lin(j5))+' ÷ '+par(lin(-k5))}),steps:[tx('s.fac'),fac(k5)+fac(-k5)+fac(j5)+' ÷ '+fac(j5)+fac(-k5),tx('s.can',{f:fac(j5)+', '+fac(-k5)})],ans:lin(k5)};
  // Higher: a/x + b/(x + q) = 1
  const [a6,b6,q6,x6,y6]=pick([[2,3,2,4,-1],[1,4,3,3,-1],[3,4,2,6,-1],[2,4,4,4,-2],[1,6,6,3,-2],[4,3,3,6,-2]]);
  const q6o={q:tx('q.x',{E:a6+' ÷ x + '+b6+' ÷ '+par(lin(q6))+' = 1'}),steps:[tx('s.cross'),times(a6,q6)+' + '+b6+'x = x'+fac(q6),pstr([1,q6-a6-b6,-a6*q6])+' = 0'],ans:'x = '+x6+', x = '+y6};
  return [cur,q2o,q3o,q4o,q5o,q6o]; },
parse(q,nums,setP,x){ const low=x.raw.toLowerCase().replace(/−/g,'-').replace(/\s+/g,''), used=v=>nums.forEach(n=>{ if(Math.abs(n.v)===Math.abs(v)) n.kind='used'; });
  const S=(k,v)=>{ setP(k,v,tx('p.'+k)+' = '+v); used(v); }, sgn=(s,v)=>s==='-'?-(+v):+v;
  let m;
  // simplify: (x+p)(x+q)/((x+p)(x+r))
  if((m=low.match(/\(x([+-])(\d+)\)\(x([+-])(\d+)\)\/\(?\(x([+-])(\d+)\)\(x([+-])(\d+)\)\)?/))){ setP('m',M[0],tx('m0')); S('p',sgn(m[1],m[2])); S('q',sgn(m[3],m[4])); S('r',sgn(m[7],m[8])); return; }
  // a/(x+p) op b/(x+q) [= ...]
  if((m=low.match(/(\d+)\/(?:x|\(x([+-])(\d+)\))([+\-=])(\d+)\/(?:x|\(x([+-])(\d+)\))(=1)?/))){ const op=m[4], k=m[8]?6:op==='='?5:op==='+'?1:2;
    setP('m',M[k],tx('m'+k)); S('a',+m[1]); S('b',+m[5]); S('p',m[3]?sgn(m[2],m[3]):0); S('q',m[7]?sgn(m[6],m[7]):0); return; }
  // (x+p)/(x+q) * (x+r)/(x+p)
  if((m=low.match(/\(x([+-])(\d+)\)\/\(x([+-])(\d+)\)[x×*]\(x([+-])(\d+)\)\/\(x([+-])(\d+)\)/))){ setP('m',M[3],tx('m3')); S('p',sgn(m[1],m[2])); S('q',sgn(m[3],m[4])); S('r',sgn(m[5],m[6])); return; }
  // a/(x+p) ÷ b/((x+p)(x+q))
  if((m=low.match(/(\d+)\/\(x([+-])(\d+)\)[÷:]\(?(\d+)\/\(\(x([+-])(\d+)\)\(x([+-])(\d+)\)\)\)?/))){ setP('m',M[4],tx('m4')); S('a',+m[1]); S('b',+m[4]); S('p',sgn(m[2],m[3])); S('q',sgn(m[7],m[8])); } },
tests:[
  ["en","algebraic fractions: simplify (x+2)(x+3)/((x+2)(x+5)), the ratio of two garden plots","plots",{"p":2,"q":3,"r":5,"m":M[0]}],
  ["en","algebraic fractions: add 12/x + 12/(x+2) for the time to cycle there and back","trip",{"a":12,"b":12,"p":0,"q":2,"m":M[1]}],
  ["en","algebraic fractions: subtract 60/x - 60/(x+2), sharing a bill between friends","share",{"a":60,"b":60,"p":0,"q":2,"m":M[2]}],
  ["en","algebraic fractions: multiply (x+3)/(x+1) × (x+5)/(x+3), gear ratios","gears",{"p":3,"q":1,"r":5,"m":M[3]}],
  ["en","algebraic fractions exam question: divide 6/(x+2) ÷ 3/((x+2)(x-1))","exam",{"a":6,"b":3,"p":2,"q":-1,"m":M[4]}],
  ["en","solve the algebraic fraction equation 12/(x+2) = 8/(x-2) for a boat going with the current","boat",{"a":12,"b":8,"p":2,"q":-2,"m":M[5]}],
  ["en","solve algebraic fractions 3/x + 12/(x+4) = 1: run and cycle in one hour","run",{"a":3,"b":12,"p":0,"q":4,"m":M[6]}],
  ["es","fracciones algebraicas: simplifica (x+1)(x+4)/((x+1)(x+6)), dos parcelas","plots",{"p":1,"q":4,"r":6}],
  ["es","fracciones algebraicas: suma 10/x + 10/(x+5), ir y volver en bicicleta","trip",{"a":10,"b":10,"p":0,"q":5}],
  ["hi","बीजीय भिन्न: नाव धारा के साथ, हल करें 15/(x+3) = 9/(x-3)","boat",{"a":15,"b":9,"p":3,"q":-3}],
  ["hi","बीजीय भिन्न: बिल बाँटना 48/x - 48/(x+4)","share",{"a":48,"b":48,"p":0,"q":4}],
  ["te","బీజీయ భిన్నాలు: గేర్ నిష్పత్తులు (x+2)/(x+1) × (x+4)/(x+2) గుణించండి","gears",{"p":2,"q":1,"r":4}],
  ["te","బీజీయ భిన్నాలు: పరిగెత్తి సైకిల్ తొక్కడం 2/x + 3/(x+2) = 1","run",{"a":2,"b":3,"p":0,"q":2}],
  ["ta","இயற்கணிதப் பின்னங்கள்: தேர்வுக் கேள்வி 8/(x+1) ÷ 4/((x+1)(x+3))","exam",{"a":8,"b":4,"p":1,"q":3}],
  ["ta","இயற்கணிதப் பின்னங்கள்: மிதிவண்டிப் பயணம் 6/x + 6/(x+3) கூட்டுக","trip",{"a":6,"b":6,"p":0,"q":3}],
  ["kn","ಬೀಜೀಯ ಭಿನ್ನರಾಶಿಗಳು: ಎರಡು ತೋಟದ ಜಾಗಗಳು (x+3)(x+2)/((x+3)(x+7)) ಸರಳಗೊಳಿಸಿ","plots",{"p":3,"q":2,"r":7}],
  ["kn","ಬೀಜೀಯ ಭಿನ್ನರಾಶಿಗಳು: ದೋಣಿ ಪ್ರವಾಹದೊಂದಿಗೆ 10/(x+1) = 6/(x-1)","boat",{"a":10,"b":6,"p":1,"q":-1}]
],
i18n:{
 en:{
  "sw.plots":"Two garden plots share the same width, so we compare their areas with a fraction.","sw.trip":"A cycle trip there and back: time = distance ÷ speed, so each part is a fraction.","sw.share":"A bill shared among friends: each pays the bill ÷ the number of people.","sw.gears":"Gear ratios multiply together, and gears that appear twice cancel.","sw.exam":"A classic exam question with algebraic fractions.","sw.boat":"A boat goes with and against the current: time = distance ÷ speed for each part.","sw.run":"A training plan: run part of the way and cycle the rest in one hour.","sw.shows":"The board shows: <b>{e}</b>.","sw.r0":"An <b>algebraic fraction</b> has letters in it, like 3 ÷ (x + 2). To simplify, find a <b>factor</b> (a bracket that multiplies) on both top and bottom, and cancel it.","sw.r1":"To add, give both fractions the same bottom (a <b>common denominator</b>), just like 1/2 + 1/3 = 3/6 + 2/6 = 5/6.","sw.r2":"To subtract, give both fractions the same bottom (a <b>common denominator</b>), just like 1/2 − 1/3 = 3/6 − 2/6 = 1/6.","sw.r3":"To multiply, multiply the tops and the bottoms. A <b>factor</b> (a bracket that multiplies) on both top and bottom cancels.","sw.r4":"To divide, flip the second fraction upside down and <b>multiply</b>, just like 3 ÷ ½ = 3 × 2.","sw.r5":"To solve, multiply both sides by every bottom. The fractions <b>disappear</b>, leaving an ordinary equation.","sw.r6":"To solve, multiply every term (the 1 too) by every bottom. The fractions <b>disappear</b>, leaving an equation with x².","sw.work":"Working: {w1} {w2}. So the answer is <b>{a}</b>.","sw.check":"Check at x = {x}: the question and the answer both give {c}.","sw.or":"{a} or {b}","sw.never":"x can never be {xl}, because a bottom would be 0.","sw.try0":"Try it: set q equal to r. Everything cancels and the answer is 1.","sw.try1":"Try it: change p and q. The common bottom changes with them.","sw.clear5":"Clear the fractions: {eq}, so {s}.","sw.clear6":"Clear the fractions: {q}.","sw.every":"The x terms cancel and both sides match: <b>every allowed x</b> works.","sw.nosol":"The x terms cancel, and 0 times x can never equal that number: <b>no solution</b>.","sw.noAns":"This has no allowed answer.","sw.noAnsRej":"This has no allowed answer: {rej} would make a bottom 0, so it is thrown out.","sw.so":"So <b>{res}</b>.","sw.rej":"({rej} is thrown out: it makes a bottom 0.)","sw.speed":"A speed must be positive, so only the positive answer makes sense.","sw.tryS":"Try it: put the answer back into the fractions. Both sides come out equal.",
  "name":"Algebraic Fractions: Simplify, Add, Multiply, Divide and Solve",
  "fsub":"factorise and cancel common factors; add with a common denominator; divide by multiplying by the reciprocal; a denominator can never be 0",
  "idea":"An algebraic fraction has letters in the top or the bottom, like 3 ÷ (x + 2). The rules are the same as for number fractions. To simplify, factorise and cancel common factors (never single terms). To add or subtract, use a common denominator. To multiply, multiply tops and bottoms; to divide, multiply by the reciprocal. To solve an equation, multiply both sides by every denominator. Any value that makes a denominator 0 is not allowed.",
  "p.a":"numerator a","p.b":"numerator b","p.p":"number p","p.q":"number q","p.r":"number r","p.m":"task",
  "m0":"Simplify by cancelling","m1":"Add","m2":"Subtract","m3":"Multiply","m4":"Divide","m5":"Solve: fraction = fraction","m6":"Solve: sum = 1 (Higher)",
  "ex.plots":"🌱 Ratio of two garden plots","ex.trip":"🚲 Cycling there and back","ex.share":"🍕 Sharing a bill","ex.gears":"⚙️ Gear ratios","ex.exam":"📝 Exam question: divide","ex.boat":"🚤 Boat going with the current","ex.run":"🏃 Run and cycle in one hour",
  "v.expr":"expression","v.res":"simplest form","v.excl":"x cannot be","v.chk":"check at x = {x}","v.eq":"equation","v.clear":"after clearing fractions","v.sol":"solution",
  "c.none":"no solution",
  "t1.0":"Top and bottom share the factor {f}. Cancel it to get {R}. This is true for every x except {X}.",
  "t2.0":"Cancel factors, never terms: in (x + 3) ÷ (x + 5) you cannot cross out the x's, because x + 3 is one factor.",
  "t3.0":"Ask: why is x still not allowed to be {X} after the factor has gone?",
  "t1.1":"Use the common denominator {f}: the sum is {R}.",
  "t2.1":"It works like 1/2 + 1/3 = 5/6: multiply each top by the other bottom, then add the tops over the common bottom.",
  "t3.1":"Ask: at x = {x}, do the question and the answer give the same number? (Both give {L}.)",
  "t1.2":"Use the common denominator {f}: the difference is {R}.",
  "t2.2":"Put brackets round the second top before you subtract: the minus sign changes the sign of every term in it.",
  "t3.2":"Ask: at x = {x}, do the question and the answer give the same number? (Both give {L}.)",
  "t1.3":"Multiply tops and bottoms; the factor {f} is on the top and on the bottom, so it cancels, leaving {R}.",
  "t2.3":"Factorise first, cancel across the two fractions, then multiply what is left: less work and fewer mistakes.",
  "t3.3":"Ask: which values of x are not allowed here ({X}), and why does a cancelled factor still count?",
  "t1.4":"To divide, turn the second fraction upside down and multiply. The factor {f} cancels and the answer is {R}.",
  "t2.4":"Dividing by a fraction is the same as multiplying by its reciprocal, just like 3 ÷ ½ = 3 × 2.",
  "t3.4":"Ask: the answer has no fraction, so why can x still not be {X}?",
  "t1.5":"Multiply both sides by both denominators: {E}. That gives {s}.",
  "t1.5n":"Multiply both sides by both denominators: {E}. The x terms cancel, so there is no single solution.",
  "t2.5":"Cross-multiplying clears the fractions; then solve the straight-line equation as usual.",
  "t3.5":"Ask: put the answer back into both fractions. Are they equal?",
  "t1.6":"Multiply every term (the 1 as well) by both denominators. A quadratic appears: {E}, so {s}.",
  "t1.6n":"Multiply every term (the 1 as well) by both denominators. The quadratic {E} has no allowed real solution.",
  "t2.6":"Solve the quadratic by factorising or with the formula, then reject any value that makes a denominator 0.",
  "t3.6":"Ask: in a speed problem, which solution makes sense? Speeds must be positive.",
  "t4.plots":"Two plots share the same width (x + p), so the ratio of their areas is just the ratio of their lengths.",
  "t4.trip":"Time = distance ÷ speed. Going at x km/h and coming back at a different speed gives a sum of two fractions.",
  "t4.share":"A bill of a shared among x friends is a ÷ x each; if more friends join, the difference per person is a subtraction of fractions.",
  "t4.gears":"In a gearbox the overall ratio is the product of the ratios of each gear pair, and shared gears cancel.",
  "t4.exam":"A classic exam step: dividing algebraic fractions, cancelling, and stating the values x cannot take.",
  "t4.boat":"With the current a boat goes at (x + c) km/h, against it at (x − c) km/h; equal times give an equation with fractions.",
  "t4.run":"Training plans add up times: distance ÷ speed for each part must equal the total time.",
  "t5":"Always write the excluded values: here x ≠ {X}, because a denominator can never be 0.",
  "b.s":"On the board: simplify {E}","b.o":"On the board: write {E} as a single fraction","b.x":"On the board: solve {E}",
  "q.s":"Simplify fully: {E}","q.o":"Write as a single fraction: {E}","q.x":"Solve: {E}",
  "s.fac":"factorise the top and the bottom","s.can":"cancel the common factor {f}","s.cd":"common denominator {D}","s.flip":"turn the second fraction upside down and multiply","s.cross":"multiply both sides by every denominator"
 },
 es:{
  "sw.plots":"Dos parcelas del huerto tienen el mismo ancho, así que comparamos sus áreas con una fracción.","sw.trip":"Un viaje en bici de ida y vuelta: tiempo = distancia ÷ velocidad, así que cada parte es una fracción.","sw.share":"Una cuenta repartida entre amigos: cada uno paga la cuenta ÷ el número de personas.","sw.gears":"Las relaciones de engranajes se multiplican, y los engranajes que aparecen dos veces se cancelan.","sw.exam":"Una pregunta clásica de examen con fracciones algebraicas.","sw.boat":"Una lancha va a favor y en contra de la corriente: tiempo = distancia ÷ velocidad en cada parte.","sw.run":"Un plan de entrenamiento: correr parte del camino y hacer el resto en bici en una hora.","sw.shows":"La pizarra muestra: <b>{e}</b>.","sw.r0":"Una <b>fracción algebraica</b> tiene letras, como 3 ÷ (x + 2). Para simplificar, busca un <b>factor</b> (un paréntesis que multiplica) que esté arriba y abajo, y cancélalo.","sw.r1":"Para sumar, da a las dos fracciones el mismo número de abajo (un <b>denominador común</b>), igual que 1/2 + 1/3 = 3/6 + 2/6 = 5/6.","sw.r2":"Para restar, da a las dos fracciones el mismo número de abajo (un <b>denominador común</b>), igual que 1/2 − 1/3 = 3/6 − 2/6 = 1/6.","sw.r3":"Para multiplicar, multiplica los de arriba entre sí y los de abajo entre sí. Un <b>factor</b> (un paréntesis que multiplica) que esté arriba y abajo se cancela.","sw.r4":"Para dividir, da la vuelta a la segunda fracción y <b>multiplica</b>, igual que 3 ÷ ½ = 3 × 2.","sw.r5":"Para resolver, multiplica los dos lados por cada denominador. Las fracciones <b>desaparecen</b> y queda una ecuación normal.","sw.r6":"Para resolver, multiplica cada término (también el 1) por cada denominador. Las fracciones <b>desaparecen</b> y queda una ecuación con x².","sw.work":"Desarrollo: {w1} {w2}. Así que el resultado es <b>{a}</b>.","sw.check":"Comprueba con x = {x}: la pregunta y el resultado dan los dos {c}.","sw.or":"{a} o {b}","sw.never":"x nunca puede ser {xl}, porque un denominador valdría 0.","sw.try0":"Pruébalo: pon q igual a r. Todo se cancela y el resultado es 1.","sw.try1":"Pruébalo: cambia p y q. El denominador común cambia con ellos.","sw.clear5":"Quita las fracciones: {eq}, así que {s}.","sw.clear6":"Quita las fracciones: {q}.","sw.every":"Los términos con x se cancelan y los dos lados coinciden: <b>sirve cualquier x permitido</b>.","sw.nosol":"Los términos con x se cancelan, y 0 por x nunca puede dar ese número: <b>no hay solución</b>.","sw.noAns":"No tiene ninguna respuesta permitida.","sw.noAnsRej":"No tiene ninguna respuesta permitida: {rej} haría 0 un denominador, así que se descarta.","sw.so":"Así que <b>{res}</b>.","sw.rej":"({rej} se descarta: hace 0 un denominador.)","sw.speed":"Una velocidad tiene que ser positiva, así que solo tiene sentido la respuesta positiva.","sw.tryS":"Pruébalo: vuelve a poner la respuesta en las fracciones. Los dos lados salen iguales.",
  "name":"Fracciones algebraicas: simplificar, sumar, multiplicar, dividir y resolver",
  "fsub":"factoriza y cancela factores comunes; suma con un denominador común; divide multiplicando por el inverso; un denominador nunca puede ser 0",
  "idea":"Una fracción algebraica tiene letras arriba o abajo, como 3 ÷ (x + 2). Las reglas son las mismas que con fracciones numéricas. Para simplificar, factoriza y cancela factores comunes (nunca términos sueltos). Para sumar o restar, usa un denominador común. Para multiplicar, multiplica numeradores y denominadores; para dividir, multiplica por el inverso. Para resolver una ecuación, multiplica ambos lados por cada denominador. Ningún valor que anule un denominador está permitido.",
  "p.a":"numerador a","p.b":"numerador b","p.p":"número p","p.q":"número q","p.r":"número r","p.m":"tarea",
  "m0":"Simplificar cancelando","m1":"Sumar","m2":"Restar","m3":"Multiplicar","m4":"Dividir","m5":"Resolver: fracción = fracción","m6":"Resolver: suma = 1 (nivel alto)",
  "ex.plots":"🌱 Razón entre dos parcelas","ex.trip":"🚲 Ir y volver en bicicleta","ex.share":"🍕 Repartir una cuenta","ex.gears":"⚙️ Razones de engranajes","ex.exam":"📝 Pregunta de examen: dividir","ex.boat":"🚤 Barca a favor de la corriente","ex.run":"🏃 Correr y pedalear en una hora",
  "v.expr":"expresión","v.res":"forma más simple","v.excl":"x no puede ser","v.chk":"comprobación en x = {x}","v.eq":"ecuación","v.clear":"tras quitar denominadores","v.sol":"solución",
  "c.none":"sin solución",
  "t1.0":"Numerador y denominador comparten el factor {f}. Al cancelarlo queda {R}. Vale para todo x salvo {X}.",
  "t2.0":"Se cancelan factores, nunca términos: en (x + 3) ÷ (x + 5) no puedes tachar las x, porque x + 3 es un solo factor.",
  "t3.0":"Pregunta: ¿por qué x sigue sin poder valer {X} aunque el factor ya no esté?",
  "t1.1":"Usa el denominador común {f}: la suma es {R}.",
  "t2.1":"Funciona como 1/2 + 1/3 = 5/6: multiplica cada numerador por el otro denominador y suma sobre el denominador común.",
  "t3.1":"Pregunta: en x = {x}, ¿dan el mismo número la pregunta y la respuesta? (Las dos dan {L}.)",
  "t1.2":"Usa el denominador común {f}: la diferencia es {R}.",
  "t2.2":"Pon paréntesis al segundo numerador antes de restar: el signo menos cambia el signo de todos sus términos.",
  "t3.2":"Pregunta: en x = {x}, ¿dan el mismo número la pregunta y la respuesta? (Las dos dan {L}.)",
  "t1.3":"Multiplica numeradores y denominadores; el factor {f} está arriba y abajo, así que se cancela y queda {R}.",
  "t2.3":"Factoriza primero, cancela entre las dos fracciones y multiplica lo que queda: menos trabajo y menos errores.",
  "t3.3":"Pregunta: ¿qué valores de x no se permiten aquí ({X}) y por qué cuenta todavía un factor cancelado?",
  "t1.4":"Para dividir, da la vuelta a la segunda fracción y multiplica. El factor {f} se cancela y el resultado es {R}.",
  "t2.4":"Dividir por una fracción es multiplicar por su inversa, igual que 3 ÷ ½ = 3 × 2.",
  "t3.4":"Pregunta: el resultado no tiene fracción, ¿por qué x sigue sin poder ser {X}?",
  "t1.5":"Multiplica ambos lados por los dos denominadores: {E}. Así se obtiene {s}.",
  "t1.5n":"Multiplica ambos lados por los dos denominadores: {E}. Los términos en x se anulan, así que no hay una única solución.",
  "t2.5":"Multiplicar en cruz quita los denominadores; luego se resuelve la ecuación lineal como siempre.",
  "t3.5":"Pregunta: sustituye la respuesta en las dos fracciones. ¿Son iguales?",
  "t1.6":"Multiplica cada término (también el 1) por los dos denominadores. Aparece una cuadrática: {E}, así que {s}.",
  "t1.6n":"Multiplica cada término (también el 1) por los dos denominadores. La cuadrática {E} no tiene solución real permitida.",
  "t2.6":"Resuelve la cuadrática factorizando o con la fórmula y descarta cualquier valor que anule un denominador.",
  "t3.6":"Pregunta: en un problema de velocidades, ¿qué solución tiene sentido? Las velocidades deben ser positivas.",
  "t4.plots":"Las dos parcelas tienen el mismo ancho (x + p), así que la razón de sus áreas es la razón de sus largos.",
  "t4.trip":"Tiempo = distancia ÷ velocidad. Ir a x km/h y volver a otra velocidad da una suma de dos fracciones.",
  "t4.share":"Una cuenta a repartida entre x amigos es a ÷ x cada uno; si llegan más amigos, la diferencia por persona es una resta de fracciones.",
  "t4.gears":"En una caja de cambios la razón total es el producto de las razones de cada par de engranajes, y los compartidos se cancelan.",
  "t4.exam":"Un paso típico de examen: dividir fracciones algebraicas, cancelar y decir qué valores no puede tomar x.",
  "t4.boat":"A favor de la corriente una barca va a (x + c) km/h y en contra a (x − c) km/h; tiempos iguales dan una ecuación con fracciones.",
  "t4.run":"Los planes de entrenamiento suman tiempos: distancia ÷ velocidad de cada parte debe dar el tiempo total.",
  "t5":"Escribe siempre los valores excluidos: aquí x ≠ {X}, porque un denominador nunca puede ser 0.",
  "b.s":"En la pizarra: simplifica {E}","b.o":"En la pizarra: escribe {E} como una sola fracción","b.x":"En la pizarra: resuelve {E}",
  "q.s":"Simplifica del todo: {E}","q.o":"Escribe como una sola fracción: {E}","q.x":"Resuelve: {E}",
  "s.fac":"factoriza numerador y denominador","s.can":"cancela el factor común {f}","s.cd":"denominador común {D}","s.flip":"da la vuelta a la segunda fracción y multiplica","s.cross":"multiplica ambos lados por cada denominador"
 },
 hi:{
  "sw.plots":"बगीचे की दो क्यारियों की चौड़ाई एक जैसी है, इसलिए हम उनके क्षेत्रफलों की तुलना एक भिन्न से करते हैं।","sw.trip":"साइकिल से जाना और लौटना: समय = दूरी ÷ चाल, इसलिए हर हिस्सा एक भिन्न है।","sw.share":"दोस्तों में बँटा बिल: हर व्यक्ति बिल ÷ लोगों की संख्या देता है।","sw.gears":"गियर अनुपात आपस में गुणा होते हैं, और जो गियर दो बार आते हैं वे कट जाते हैं।","sw.exam":"बीजीय भिन्नों वाला परीक्षा का एक जाना-माना प्रश्न।","sw.boat":"नाव धारा के साथ और धारा के विरुद्ध चलती है: हर हिस्से में समय = दूरी ÷ चाल।","sw.run":"प्रशिक्षण योजना: एक घंटे में कुछ रास्ता दौड़ें और बाकी साइकिल चलाएँ।","sw.shows":"बोर्ड पर है: <b>{e}</b>।","sw.r0":"<b>बीजीय भिन्न</b> में अक्षर होते हैं, जैसे 3 ÷ (x + 2)। सरल करने के लिए अंश और हर दोनों में एक ही <b>गुणनखंड</b> (गुणा करने वाला कोष्ठक) ढूँढें और उसे काट दें।","sw.r1":"जोड़ने के लिए दोनों भिन्नों का हर एक जैसा बनाएँ (<b>उभयनिष्ठ हर</b>), ठीक वैसे ही जैसे 1/2 + 1/3 = 3/6 + 2/6 = 5/6।","sw.r2":"घटाने के लिए दोनों भिन्नों का हर एक जैसा बनाएँ (<b>उभयनिष्ठ हर</b>), ठीक वैसे ही जैसे 1/2 − 1/3 = 3/6 − 2/6 = 1/6।","sw.r3":"गुणा करने के लिए अंशों को आपस में और हरों को आपस में गुणा करें। जो <b>गुणनखंड</b> (गुणा करने वाला कोष्ठक) अंश और हर दोनों में हो, वह कट जाता है।","sw.r4":"भाग देने के लिए दूसरी भिन्न को उलट दें और <b>गुणा</b> करें, ठीक वैसे ही जैसे 3 ÷ ½ = 3 × 2।","sw.r5":"हल करने के लिए दोनों पक्षों को हर एक हर से गुणा करें। भिन्न <b>गायब</b> हो जाते हैं और एक साधारण समीकरण बचता है।","sw.r6":"हल करने के लिए हर पद (1 को भी) हर एक हर से गुणा करें। भिन्न <b>गायब</b> हो जाते हैं और x² वाला समीकरण बचता है।","sw.work":"हल: {w1} {w2}। इसलिए उत्तर <b>{a}</b> है।","sw.check":"x = {x} लेकर जाँचें: प्रश्न और उत्तर दोनों से {c} मिलता है।","sw.or":"{a} या {b}","sw.never":"x कभी {xl} नहीं हो सकता, क्योंकि तब कोई हर 0 हो जाएगा।","sw.try0":"करके देखें: q को r के बराबर करें। सब कुछ कट जाता है और उत्तर 1 आता है।","sw.try1":"करके देखें: p और q बदलें। उनके साथ उभयनिष्ठ हर भी बदलता है।","sw.clear5":"भिन्न हटाएँ: {eq}, इसलिए {s}।","sw.clear6":"भिन्न हटाएँ: {q}।","sw.every":"x वाले पद कट जाते हैं और दोनों पक्ष बराबर रहते हैं: <b>हर मान्य x</b> सही है।","sw.nosol":"x वाले पद कट जाते हैं, और 0 गुणा x कभी उस संख्या के बराबर नहीं हो सकता: <b>कोई हल नहीं</b>।","sw.noAns":"इसका कोई मान्य उत्तर नहीं है।","sw.noAnsRej":"इसका कोई मान्य उत्तर नहीं है: {rej} से कोई हर 0 हो जाएगा, इसलिए उसे छोड़ दिया जाता है।","sw.so":"इसलिए <b>{res}</b>।","sw.rej":"({rej} छोड़ दिया जाता है: उससे कोई हर 0 हो जाता है।)","sw.speed":"चाल धनात्मक ही होनी चाहिए, इसलिए केवल धनात्मक उत्तर का ही अर्थ बनता है।","sw.tryS":"करके देखें: उत्तर को वापस भिन्नों में रखें। दोनों पक्ष बराबर आते हैं।",
  "name":"बीजीय भिन्न: सरल करना, जोड़ना, गुणा, भाग और हल करना",
  "fsub":"गुणनखंड करें और उभयनिष्ठ गुणनखंड काटें; उभयनिष्ठ हर से जोड़ें; व्युत्क्रम से गुणा करके भाग दें; हर कभी 0 नहीं हो सकता",
  "idea":"बीजीय भिन्न के अंश या हर में अक्षर होते हैं, जैसे 3 ÷ (x + 2)। नियम संख्या भिन्नों जैसे ही हैं। सरल करने के लिए गुणनखंड करें और उभयनिष्ठ गुणनखंड काटें (अकेले पद कभी नहीं)। जोड़ने या घटाने के लिए उभयनिष्ठ हर लें। गुणा में अंश-अंश और हर-हर गुणा करें; भाग में व्युत्क्रम से गुणा करें। समीकरण हल करने के लिए दोनों पक्षों को हर एक हर से गुणा करें। जो मान किसी हर को 0 बना दे, वह मान्य नहीं है।",
  "p.a":"अंश a","p.b":"अंश b","p.p":"संख्या p","p.q":"संख्या q","p.r":"संख्या r","p.m":"कार्य",
  "m0":"काटकर सरल करना","m1":"जोड़ना","m2":"घटाना","m3":"गुणा","m4":"भाग","m5":"हल करें: भिन्न = भिन्न","m6":"हल करें: योग = 1 (उच्च स्तर)",
  "ex.plots":"🌱 दो बगीचे के भूखंडों का अनुपात","ex.trip":"🚲 साइकिल से जाना और लौटना","ex.share":"🍕 बिल बाँटना","ex.gears":"⚙️ गियर अनुपात","ex.exam":"📝 परीक्षा प्रश्न: भाग","ex.boat":"🚤 धारा के साथ नाव","ex.run":"🏃 एक घंटे में दौड़ और साइकिल",
  "v.expr":"व्यंजक","v.res":"सरलतम रूप","v.excl":"x यह नहीं हो सकता","v.chk":"x = {x} पर जाँच","v.eq":"समीकरण","v.clear":"भिन्न हटाने के बाद","v.sol":"हल",
  "c.none":"कोई हल नहीं",
  "t1.0":"अंश और हर में गुणनखंड {f} उभयनिष्ठ है। इसे काटने पर {R} मिलता है। यह {X} को छोड़कर हर x के लिए सही है।",
  "t2.0":"गुणनखंड काटें, पद कभी नहीं: (x + 3) ÷ (x + 5) में x को नहीं काट सकते, क्योंकि x + 3 एक ही गुणनखंड है।",
  "t3.0":"पूछें: गुणनखंड हटने के बाद भी x का मान {X} क्यों नहीं हो सकता?",
  "t1.1":"उभयनिष्ठ हर {f} लें: योग {R} है।",
  "t2.1":"यह 1/2 + 1/3 = 5/6 जैसा है: हर अंश को दूसरे हर से गुणा करें, फिर उभयनिष्ठ हर पर अंश जोड़ें।",
  "t3.1":"पूछें: x = {x} पर क्या प्रश्न और उत्तर एक ही संख्या देते हैं? (दोनों {L} देते हैं।)",
  "t1.2":"उभयनिष्ठ हर {f} लें: अंतर {R} है।",
  "t2.2":"घटाने से पहले दूसरे अंश पर कोष्ठक लगाएँ: ऋण चिह्न उसके हर पद का चिह्न बदल देता है।",
  "t3.2":"पूछें: x = {x} पर क्या प्रश्न और उत्तर एक ही संख्या देते हैं? (दोनों {L} देते हैं।)",
  "t1.3":"अंश-अंश और हर-हर गुणा करें; गुणनखंड {f} ऊपर और नीचे दोनों में है, इसलिए कट जाता है और {R} बचता है।",
  "t2.3":"पहले गुणनखंड करें, दोनों भिन्नों में काटें, फिर बचे हिस्से का गुणा करें: कम काम और कम गलतियाँ।",
  "t3.3":"पूछें: यहाँ x के कौन-से मान मान्य नहीं हैं ({X}), और कटा हुआ गुणनखंड फिर भी क्यों गिना जाता है?",
  "t1.4":"भाग देने के लिए दूसरी भिन्न को उलटें और गुणा करें। गुणनखंड {f} कट जाता है और उत्तर {R} है।",
  "t2.4":"किसी भिन्न से भाग देना उसके व्युत्क्रम से गुणा करने जैसा है, जैसे 3 ÷ ½ = 3 × 2।",
  "t3.4":"पूछें: उत्तर में भिन्न नहीं है, फिर भी x का मान {X} क्यों नहीं हो सकता?",
  "t1.5":"दोनों पक्षों को दोनों हरों से गुणा करें: {E}। इससे {s} मिलता है।",
  "t1.5n":"दोनों पक्षों को दोनों हरों से गुणा करें: {E}। x वाले पद कट जाते हैं, इसलिए कोई एक हल नहीं है।",
  "t2.5":"वज्र-गुणन से भिन्न हट जाते हैं; फिर रैखिक समीकरण सामान्य तरह से हल करें।",
  "t3.5":"पूछें: उत्तर को दोनों भिन्नों में वापस रखें। क्या वे बराबर हैं?",
  "t1.6":"हर पद (1 को भी) दोनों हरों से गुणा करें। एक द्विघात समीकरण बनता है: {E}, इसलिए {s}।",
  "t1.6n":"हर पद (1 को भी) दोनों हरों से गुणा करें। द्विघात समीकरण {E} का कोई मान्य वास्तविक हल नहीं है।",
  "t2.6":"द्विघात को गुणनखंड या सूत्र से हल करें, फिर वह मान अस्वीकार करें जो किसी हर को 0 बनाए।",
  "t3.6":"पूछें: चाल वाले प्रश्न में कौन-सा हल सार्थक है? चाल धनात्मक होनी चाहिए।",
  "t4.plots":"दोनों भूखंडों की चौड़ाई (x + p) समान है, इसलिए उनके क्षेत्रफलों का अनुपात लंबाइयों का अनुपात ही है।",
  "t4.trip":"समय = दूरी ÷ चाल। x km/h से जाकर दूसरी चाल से लौटने पर दो भिन्नों का योग बनता है।",
  "t4.share":"a का बिल x दोस्तों में बँटे तो हर एक का a ÷ x; और दोस्त जुड़ें तो प्रति व्यक्ति अंतर भिन्नों का घटाव है।",
  "t4.gears":"गियरबॉक्स में कुल अनुपात हर गियर जोड़ी के अनुपातों का गुणनफल है, और साझे गियर कट जाते हैं।",
  "t4.exam":"परीक्षा का एक सामान्य चरण: बीजीय भिन्नों का भाग, काटना और x के अमान्य मान बताना।",
  "t4.boat":"धारा के साथ नाव (x + c) km/h से और विरुद्ध (x − c) km/h से चलती है; बराबर समय से भिन्नों वाला समीकरण बनता है।",
  "t4.run":"प्रशिक्षण योजना में समय जुड़ते हैं: हर भाग का दूरी ÷ चाल मिलाकर कुल समय के बराबर हो।",
  "t5":"अमान्य मान हमेशा लिखें: यहाँ x ≠ {X}, क्योंकि हर कभी 0 नहीं हो सकता।",
  "b.s":"बोर्ड पर: {E} को सरल करें","b.o":"बोर्ड पर: {E} को एक भिन्न के रूप में लिखें","b.x":"बोर्ड पर: {E} हल करें",
  "q.s":"पूर्णतः सरल करें: {E}","q.o":"एक भिन्न के रूप में लिखें: {E}","q.x":"हल करें: {E}",
  "s.fac":"अंश और हर के गुणनखंड करें","s.can":"उभयनिष्ठ गुणनखंड {f} काटें","s.cd":"उभयनिष्ठ हर {D}","s.flip":"दूसरी भिन्न उलटकर गुणा करें","s.cross":"दोनों पक्षों को हर एक हर से गुणा करें"
 },
 te:{
  "sw.plots":"తోటలోని రెండు మడుల వెడల్పు ఒకటే, కాబట్టి వాటి వైశాల్యాలను ఒక భిన్నంతో పోలుస్తాం.","sw.trip":"సైకిల్‌పై వెళ్ళి తిరిగి రావడం: కాలం = దూరం ÷ వేగం, కాబట్టి ప్రతి భాగం ఒక భిన్నం.","sw.share":"స్నేహితులు పంచుకున్న బిల్లు: ప్రతి ఒక్కరూ బిల్లు ÷ వ్యక్తుల సంఖ్య చెల్లిస్తారు.","sw.gears":"గేర్ నిష్పత్తులు ఒకదానితో ఒకటి గుణించబడతాయి, రెండుసార్లు వచ్చే గేర్లు కొట్టివేయబడతాయి.","sw.exam":"బీజీయ భిన్నాలతో పరీక్షలో తరచూ వచ్చే ప్రశ్న.","sw.boat":"పడవ ప్రవాహం దిశలో, ప్రవాహానికి ఎదురుగా వెళ్తుంది: ప్రతి భాగానికి కాలం = దూరం ÷ వేగం.","sw.run":"శిక్షణ ప్రణాళిక: ఒక గంటలో కొంత దూరం పరిగెత్తి, మిగతాది సైకిల్ తొక్కండి.","sw.shows":"బోర్డు మీద ఉన్నది: <b>{e}</b>.","sw.r0":"<b>బీజీయ భిన్నం</b>లో అక్షరాలు ఉంటాయి, ఉదా. 3 ÷ (x + 2). సూక్ష్మీకరించడానికి లవం, హారం రెండింటిలో ఉన్న ఒకే <b>కారణాంకం</b> (గుణించే బ్రాకెట్) కనుగొని కొట్టివేయండి.","sw.r1":"కూడటానికి రెండు భిన్నాలకూ ఒకే హారం ఇవ్వండి (<b>ఉమ్మడి హారం</b>), 1/2 + 1/3 = 3/6 + 2/6 = 5/6 లాగే.","sw.r2":"తీసివేయడానికి రెండు భిన్నాలకూ ఒకే హారం ఇవ్వండి (<b>ఉమ్మడి హారం</b>), 1/2 − 1/3 = 3/6 − 2/6 = 1/6 లాగే.","sw.r3":"గుణించడానికి లవాలను లవాలతో, హారాలను హారాలతో గుణించండి. లవం, హారం రెండింటిలో ఉన్న <b>కారణాంకం</b> (గుణించే బ్రాకెట్) కొట్టివేయబడుతుంది.","sw.r4":"భాగించడానికి రెండో భిన్నాన్ని తలకిందులు చేసి <b>గుణించండి</b>, 3 ÷ ½ = 3 × 2 లాగే.","sw.r5":"సాధించడానికి రెండు వైపులా ప్రతి హారంతో గుణించండి. భిన్నాలు <b>మాయమవుతాయి</b>, మామూలు సమీకరణం మిగులుతుంది.","sw.r6":"సాధించడానికి ప్రతి పదాన్ని (1 ని కూడా) ప్రతి హారంతో గుణించండి. భిన్నాలు <b>మాయమవుతాయి</b>, x² ఉన్న సమీకరణం మిగులుతుంది.","sw.work":"సాధన: {w1} {w2}. కాబట్టి జవాబు <b>{a}</b>.","sw.check":"x = {x} అయినప్పుడు సరిచూడండి: ప్రశ్న, జవాబు రెండూ {c} ఇస్తాయి.","sw.or":"{a} లేదా {b}","sw.never":"x ఎప్పుడూ {xl} కాకూడదు, ఎందుకంటే అప్పుడు ఒక హారం 0 అవుతుంది.","sw.try0":"ప్రయత్నించండి: q ని r కి సమానం చేయండి. అంతా కొట్టివేయబడి జవాబు 1 వస్తుంది.","sw.try1":"ప్రయత్నించండి: p, q మార్చండి. వాటితో పాటు ఉమ్మడి హారం కూడా మారుతుంది.","sw.clear5":"భిన్నాలను తొలగించండి: {eq}, కాబట్టి {s}.","sw.clear6":"భిన్నాలను తొలగించండి: {q}.","sw.every":"x పదాలు కొట్టివేయబడి రెండు వైపులా సమానమవుతాయి: <b>అనుమతించిన ప్రతి x</b> సరిపోతుంది.","sw.nosol":"x పదాలు కొట్టివేయబడతాయి, 0 సార్లు x ఎప్పుడూ ఆ సంఖ్యకు సమానం కాదు: <b>సాధన లేదు</b>.","sw.noAns":"దీనికి అనుమతించిన జవాబు లేదు.","sw.noAnsRej":"దీనికి అనుమతించిన జవాబు లేదు: {rej} ఒక హారాన్ని 0 చేస్తుంది, కాబట్టి దాన్ని వదిలేస్తాం.","sw.so":"కాబట్టి <b>{res}</b>.","sw.rej":"({rej} అనుమతించబడదు: అది ఒక హారాన్ని 0 చేస్తుంది.)","sw.speed":"వేగం ధనాత్మకంగానే ఉండాలి, కాబట్టి ధనాత్మక జవాబుకే అర్థం ఉంది.","sw.tryS":"ప్రయత్నించండి: జవాబును మళ్ళీ భిన్నాల్లో పెట్టండి. రెండు వైపులా సమానంగా వస్తాయి.",
  "name":"బీజీయ భిన్నాలు: సూక్ష్మీకరణ, కూడిక, గుణకారం, భాగహారం, సాధన",
  "fsub":"కారణాంకాలుగా విడదీసి ఉమ్మడి కారణాంకాలు కొట్టివేయండి; ఉమ్మడి హారంతో కలపండి; వ్యుత్క్రమంతో గుణించి భాగించండి; హారం ఎప్పుడూ 0 కాకూడదు",
  "idea":"బీజీయ భిన్నంలో లవం లేదా హారంలో అక్షరాలు ఉంటాయి, ఉదా. 3 ÷ (x + 2). నియమాలు సంఖ్యా భిన్నాలవే. సూక్ష్మీకరించడానికి కారణాంకాలుగా విడదీసి ఉమ్మడి కారణాంకాలు కొట్టివేయండి (ఒంటరి పదాలు ఎప్పుడూ కాదు). కూడిక, తీసివేతకు ఉమ్మడి హారం వాడండి. గుణకారంలో లవాలను, హారాలను గుణించండి; భాగహారంలో వ్యుత్క్రమంతో గుణించండి. సమీకరణం సాధించడానికి రెండు వైపులా ప్రతి హారంతో గుణించండి. ఏ హారాన్నైనా 0 చేసే విలువ అనుమతించబడదు.",
  "p.a":"లవం a","p.b":"లవం b","p.p":"సంఖ్య p","p.q":"సంఖ్య q","p.r":"సంఖ్య r","p.m":"పని",
  "m0":"కొట్టివేసి సూక్ష్మీకరణ","m1":"కూడిక","m2":"తీసివేత","m3":"గుణకారం","m4":"భాగహారం","m5":"సాధించండి: భిన్నం = భిన్నం","m6":"సాధించండి: మొత్తం = 1 (ఉన్నత స్థాయి)",
  "ex.plots":"🌱 రెండు తోట స్థలాల నిష్పత్తి","ex.trip":"🚲 సైకిల్‌పై వెళ్లి తిరిగి రావడం","ex.share":"🍕 బిల్లు పంచుకోవడం","ex.gears":"⚙️ గేర్ నిష్పత్తులు","ex.exam":"📝 పరీక్ష ప్రశ్న: భాగహారం","ex.boat":"🚤 ప్రవాహంతో పడవ","ex.run":"🏃 ఒక గంటలో పరుగు, సైకిల్",
  "v.expr":"సమాసం","v.res":"సూక్ష్మ రూపం","v.excl":"x ఇది కాకూడదు","v.chk":"x = {x} వద్ద సరిచూపు","v.eq":"సమీకరణం","v.clear":"భిన్నాలు తొలగించిన తర్వాత","v.sol":"సాధన",
  "c.none":"సాధన లేదు",
  "t1.0":"లవం, హారం రెండింటిలో కారణాంకం {f} ఉంది. దాన్ని కొట్టివేస్తే {R} వస్తుంది. ఇది {X} తప్ప ప్రతి x కి సత్యం.",
  "t2.0":"కారణాంకాలు కొట్టివేయండి, పదాలు ఎప్పుడూ కాదు: (x + 3) ÷ (x + 5) లో x లను కొట్టివేయలేం, ఎందుకంటే x + 3 ఒకే కారణాంకం.",
  "t3.0":"అడగండి: కారణాంకం పోయిన తర్వాత కూడా x విలువ {X} ఎందుకు కాకూడదు?",
  "t1.1":"ఉమ్మడి హారం {f} వాడండి: మొత్తం {R}.",
  "t2.1":"ఇది 1/2 + 1/3 = 5/6 లాంటిదే: ప్రతి లవాన్ని మరో హారంతో గుణించి, ఉమ్మడి హారంపై లవాలను కలపండి.",
  "t3.1":"అడగండి: x = {x} వద్ద ప్రశ్న, జవాబు ఒకే సంఖ్య ఇస్తాయా? (రెండూ {L} ఇస్తాయి.)",
  "t1.2":"ఉమ్మడి హారం {f} వాడండి: భేదం {R}.",
  "t2.2":"తీసివేసే ముందు రెండో లవానికి కుండలీకరణాలు పెట్టండి: రుణ గుర్తు దానిలోని ప్రతి పదం గుర్తును మారుస్తుంది.",
  "t3.2":"అడగండి: x = {x} వద్ద ప్రశ్న, జవాబు ఒకే సంఖ్య ఇస్తాయా? (రెండూ {L} ఇస్తాయి.)",
  "t1.3":"లవాలను, హారాలను గుణించండి; కారణాంకం {f} పైనా కిందా ఉంది, కాబట్టి కొట్టివేయబడి {R} మిగులుతుంది.",
  "t2.3":"ముందు కారణాంకాలుగా విడదీసి, రెండు భిన్నాల మధ్య కొట్టివేసి, మిగిలినది గుణించండి: తక్కువ పని, తక్కువ తప్పులు.",
  "t3.3":"అడగండి: ఇక్కడ x కి ఏ విలువలు అనుమతి లేదు ({X}), కొట్టివేసిన కారణాంకం ఇంకా ఎందుకు లెక్కలోకి వస్తుంది?",
  "t1.4":"భాగించడానికి రెండో భిన్నాన్ని తలకిందులు చేసి గుణించండి. కారణాంకం {f} కొట్టివేయబడి జవాబు {R}.",
  "t2.4":"ఒక భిన్నంతో భాగించడం అంటే దాని వ్యుత్క్రమంతో గుణించడమే, 3 ÷ ½ = 3 × 2 లాగా.",
  "t3.4":"అడగండి: జవాబులో భిన్నం లేదు, అయినా x విలువ {X} ఎందుకు కాకూడదు?",
  "t1.5":"రెండు వైపులా రెండు హారాలతో గుణించండి: {E}. దీనితో {s} వస్తుంది.",
  "t1.5n":"రెండు వైపులా రెండు హారాలతో గుణించండి: {E}. x పదాలు రద్దవుతాయి, కాబట్టి ఒకే సాధన లేదు.",
  "t2.5":"అడ్డ గుణకారం భిన్నాలను తొలగిస్తుంది; తర్వాత రేఖీయ సమీకరణాన్ని మామూలుగా సాధించండి.",
  "t3.5":"అడగండి: జవాబును రెండు భిన్నాల్లో ప్రతిక్షేపించండి. అవి సమానమా?",
  "t1.6":"ప్రతి పదాన్ని (1 ని కూడా) రెండు హారాలతో గుణించండి. వర్గ సమీకరణం వస్తుంది: {E}, కాబట్టి {s}.",
  "t1.6n":"ప్రతి పదాన్ని (1 ని కూడా) రెండు హారాలతో గుణించండి. వర్గ సమీకరణం {E} కి అనుమతించిన వాస్తవ సాధన లేదు.",
  "t2.6":"వర్గ సమీకరణాన్ని కారణాంకాలతో లేదా సూత్రంతో సాధించి, ఏ హారాన్నైనా 0 చేసే విలువను తిరస్కరించండి.",
  "t3.6":"అడగండి: వేగం ప్రశ్నలో ఏ సాధన అర్థవంతం? వేగాలు ధనాత్మకంగా ఉండాలి.",
  "t4.plots":"రెండు స్థలాల వెడల్పు (x + p) ఒకటే, కాబట్టి వాటి వైశాల్యాల నిష్పత్తి పొడవుల నిష్పత్తే.",
  "t4.trip":"కాలం = దూరం ÷ వేగం. x km/h తో వెళ్లి వేరే వేగంతో తిరిగి వస్తే రెండు భిన్నాల మొత్తం వస్తుంది.",
  "t4.share":"a బిల్లును x మంది స్నేహితులు పంచుకుంటే ఒక్కొక్కరికి a ÷ x; ఇంకా స్నేహితులు చేరితే ఒక్కొక్కరి భేదం భిన్నాల తీసివేత.",
  "t4.gears":"గేర్‌బాక్స్‌లో మొత్తం నిష్పత్తి ప్రతి గేర్ జత నిష్పత్తుల లబ్ధం, పంచుకున్న గేర్లు కొట్టివేయబడతాయి.",
  "t4.exam":"పరీక్షలో సాధారణ దశ: బీజీయ భిన్నాల భాగహారం, కొట్టివేయడం, x తీసుకోలేని విలువలు చెప్పడం.",
  "t4.boat":"ప్రవాహంతో పడవ (x + c) km/h, ఎదురుగా (x − c) km/h వేగంతో వెళ్తుంది; సమాన కాలాల వల్ల భిన్నాల సమీకరణం వస్తుంది.",
  "t4.run":"శిక్షణ ప్రణాళికలు కాలాలను కలుపుతాయి: ప్రతి భాగం దూరం ÷ వేగం కలిపితే మొత్తం కాలం రావాలి.",
  "t5":"అనుమతి లేని విలువలు ఎప్పుడూ రాయండి: ఇక్కడ x ≠ {X}, ఎందుకంటే హారం ఎప్పుడూ 0 కాకూడదు.",
  "b.s":"బోర్డుపై: {E} ని సూక్ష్మీకరించండి","b.o":"బోర్డుపై: {E} ని ఒకే భిన్నంగా రాయండి","b.x":"బోర్డుపై: {E} సాధించండి",
  "q.s":"పూర్తిగా సూక్ష్మీకరించండి: {E}","q.o":"ఒకే భిన్నంగా రాయండి: {E}","q.x":"సాధించండి: {E}",
  "s.fac":"లవం, హారాలను కారణాంకాలుగా విడదీయండి","s.can":"ఉమ్మడి కారణాంకం {f} కొట్టివేయండి","s.cd":"ఉమ్మడి హారం {D}","s.flip":"రెండో భిన్నాన్ని తలకిందులు చేసి గుణించండి","s.cross":"రెండు వైపులా ప్రతి హారంతో గుణించండి"
 },
 ta:{
  "sw.plots":"தோட்டத்தின் இரண்டு பாத்திகளின் அகலம் ஒன்றே, எனவே அவற்றின் பரப்புகளை ஒரு பின்னத்தால் ஒப்பிடுகிறோம்.","sw.trip":"மிதிவண்டியில் போய்த் திரும்பும் பயணம்: நேரம் = தொலைவு ÷ வேகம், எனவே ஒவ்வொரு பகுதியும் ஒரு பின்னம்.","sw.share":"நண்பர்கள் பகிரும் கட்டணம்: ஒவ்வொருவரும் கட்டணம் ÷ நபர்களின் எண்ணிக்கை செலுத்துகிறார்கள்.","sw.gears":"பல்சக்கர விகிதங்கள் ஒன்றோடொன்று பெருக்கப்படுகின்றன, இருமுறை வரும் பல்சக்கரங்கள் நீங்கிவிடுகின்றன.","sw.exam":"இயற்கணிதப் பின்னங்கள் கொண்ட வழக்கமான தேர்வுக் கேள்வி.","sw.boat":"படகு நீரோட்டத்தின் திசையிலும் எதிர்த்திசையிலும் செல்கிறது: ஒவ்வொரு பகுதிக்கும் நேரம் = தொலைவு ÷ வேகம்.","sw.run":"பயிற்சித் திட்டம்: ஒரு மணி நேரத்தில் சிறிது தூரம் ஓடி, மீதியை மிதிவண்டியில் செல்லுங்கள்.","sw.shows":"பலகையில் இருப்பது: <b>{e}</b>.","sw.r0":"<b>இயற்கணிதப் பின்னத்தில்</b> எழுத்துகள் இருக்கும், எ.கா. 3 ÷ (x + 2). சுருக்க, தொகுதியிலும் பகுதியிலும் உள்ள ஒரே <b>காரணியை</b> (பெருக்கும் அடைப்பு) கண்டுபிடித்து நீக்குக.","sw.r1":"கூட்ட, இரு பின்னங்களுக்கும் ஒரே பகுதியைக் கொடுங்கள் (<b>பொதுப் பகுதி</b>), 1/2 + 1/3 = 3/6 + 2/6 = 5/6 போலவே.","sw.r2":"கழிக்க, இரு பின்னங்களுக்கும் ஒரே பகுதியைக் கொடுங்கள் (<b>பொதுப் பகுதி</b>), 1/2 − 1/3 = 3/6 − 2/6 = 1/6 போலவே.","sw.r3":"பெருக்க, தொகுதிகளை ஒன்றோடொன்றும் பகுதிகளை ஒன்றோடொன்றும் பெருக்குக. தொகுதியிலும் பகுதியிலும் உள்ள <b>காரணி</b> (பெருக்கும் அடைப்பு) நீங்கிவிடும்.","sw.r4":"வகுக்க, இரண்டாம் பின்னத்தைத் தலைகீழாக்கிப் <b>பெருக்குக</b>, 3 ÷ ½ = 3 × 2 போலவே.","sw.r5":"தீர்க்க, இருபுறமும் ஒவ்வொரு பகுதியாலும் பெருக்குக. பின்னங்கள் <b>மறைந்து</b>, சாதாரணச் சமன்பாடு மிஞ்சும்.","sw.r6":"தீர்க்க, ஒவ்வொரு உறுப்பையும் (1 ஐயும்) ஒவ்வொரு பகுதியாலும் பெருக்குக. பின்னங்கள் <b>மறைந்து</b>, x² உள்ள சமன்பாடு மிஞ்சும்.","sw.work":"செய்முறை: {w1} {w2}. எனவே விடை <b>{a}</b>.","sw.check":"x = {x} எனக் கொண்டு சரிபாருங்கள்: கேள்வியும் விடையும் இரண்டும் {c} தருகின்றன.","sw.or":"{a} அல்லது {b}","sw.never":"x ஒருபோதும் {xl} ஆக இருக்கக்கூடாது, ஏனெனில் அப்போது ஒரு பகுதி 0 ஆகிவிடும்.","sw.try0":"முயன்று பாருங்கள்: q ஐ r க்குச் சமமாக்குங்கள். எல்லாம் நீங்கி விடை 1 வரும்.","sw.try1":"முயன்று பாருங்கள்: p, q ஐ மாற்றுங்கள். அவற்றுடன் பொதுப் பகுதியும் மாறும்.","sw.clear5":"பின்னங்களை நீக்குக: {eq}, எனவே {s}.","sw.clear6":"பின்னங்களை நீக்குக: {q}.","sw.every":"x உறுப்புகள் நீங்கி இருபுறமும் சமமாகின்றன: <b>அனுமதிக்கப்பட்ட எந்த x உம்</b> பொருந்தும்.","sw.nosol":"x உறுப்புகள் நீங்குகின்றன, 0 பெருக்கல் x ஒருபோதும் அந்த எண்ணுக்குச் சமமாகாது: <b>தீர்வு இல்லை</b>.","sw.noAns":"இதற்கு அனுமதிக்கப்பட்ட விடை இல்லை.","sw.noAnsRej":"இதற்கு அனுமதிக்கப்பட்ட விடை இல்லை: {rej} ஒரு பகுதியை 0 ஆக்கும், எனவே அது நீக்கப்படுகிறது.","sw.so":"எனவே <b>{res}</b>.","sw.rej":"({rej} நீக்கப்படுகிறது: அது ஒரு பகுதியை 0 ஆக்குகிறது.)","sw.speed":"வேகம் நேர்மமாகவே இருக்க வேண்டும், எனவே நேர்ம விடைக்கு மட்டுமே பொருள் உண்டு.","sw.tryS":"முயன்று பாருங்கள்: விடையை மீண்டும் பின்னங்களில் வையுங்கள். இருபுறமும் சமமாக வரும்.",
  "name":"இயற்கணிதப் பின்னங்கள்: சுருக்குதல், கூட்டல், பெருக்கல், வகுத்தல், தீர்த்தல்",
  "fsub":"காரணிப்படுத்திப் பொதுக் காரணிகளை நீக்குக; பொதுப் பகுதியுடன் கூட்டுக; தலைகீழியால் பெருக்கி வகுக்க; பகுதி ஒருபோதும் 0 ஆகக்கூடாது",
  "idea":"இயற்கணிதப் பின்னத்தின் தொகுதியில் அல்லது பகுதியில் எழுத்துகள் இருக்கும், எ.கா. 3 ÷ (x + 2). விதிகள் எண் பின்னங்களுக்கானவையே. சுருக்க, காரணிப்படுத்திப் பொதுக் காரணிகளை நீக்குக (தனி உறுப்புகளை ஒருபோதும் அல்ல). கூட்ட அல்லது கழிக்கப் பொதுப் பகுதியைப் பயன்படுத்துக. பெருக்க, தொகுதிகளையும் பகுதிகளையும் பெருக்குக; வகுக்க, தலைகீழியால் பெருக்குக. சமன்பாட்டைத் தீர்க்க இருபுறமும் ஒவ்வொரு பகுதியாலும் பெருக்குக. எந்தப் பகுதியையும் 0 ஆக்கும் மதிப்பு அனுமதிக்கப்படாது.",
  "p.a":"தொகுதி a","p.b":"தொகுதி b","p.p":"எண் p","p.q":"எண் q","p.r":"எண் r","p.m":"பணி",
  "m0":"நீக்கிச் சுருக்குதல்","m1":"கூட்டல்","m2":"கழித்தல்","m3":"பெருக்கல்","m4":"வகுத்தல்","m5":"தீர்க்க: பின்னம் = பின்னம்","m6":"தீர்க்க: கூடுதல் = 1 (உயர் நிலை)",
  "ex.plots":"🌱 இரு தோட்ட மனைகளின் விகிதம்","ex.trip":"🚲 மிதிவண்டியில் சென்று திரும்புதல்","ex.share":"🍕 கட்டணத்தைப் பகிர்தல்","ex.gears":"⚙️ பல்சக்கர விகிதங்கள்","ex.exam":"📝 தேர்வுக் கேள்வி: வகுத்தல்","ex.boat":"🚤 நீரோட்டத்துடன் படகு","ex.run":"🏃 ஒரு மணி நேரத்தில் ஓட்டமும் மிதிவண்டியும்",
  "v.expr":"கோவை","v.res":"எளிய வடிவம்","v.excl":"x இதுவாக இருக்கக்கூடாது","v.chk":"x = {x} இல் சரிபார்ப்பு","v.eq":"சமன்பாடு","v.clear":"பின்னங்களை நீக்கிய பின்","v.sol":"தீர்வு",
  "c.none":"தீர்வு இல்லை",
  "t1.0":"தொகுதியும் பகுதியும் காரணி {f} ஐப் பகிர்கின்றன. அதை நீக்கினால் {R} கிடைக்கும். இது {X} தவிர எல்லா x க்கும் உண்மை.",
  "t2.0":"காரணிகளை நீக்குக, உறுப்புகளை ஒருபோதும் அல்ல: (x + 3) ÷ (x + 5) இல் x களை அடிக்க முடியாது, ஏனெனில் x + 3 ஒரே காரணி.",
  "t3.0":"கேளுங்கள்: காரணி போன பிறகும் x இன் மதிப்பு {X} ஆக ஏன் இருக்கக்கூடாது?",
  "t1.1":"பொதுப் பகுதி {f} ஐப் பயன்படுத்துக: கூடுதல் {R}.",
  "t2.1":"இது 1/2 + 1/3 = 5/6 போன்றதே: ஒவ்வொரு தொகுதியையும் மற்ற பகுதியால் பெருக்கி, பொதுப் பகுதியின் மேல் தொகுதிகளைக் கூட்டுக.",
  "t3.1":"கேளுங்கள்: x = {x} இல் கேள்வியும் விடையும் ஒரே எண்ணைத் தருகின்றனவா? (இரண்டும் {L} தருகின்றன.)",
  "t1.2":"பொதுப் பகுதி {f} ஐப் பயன்படுத்துக: வேறுபாடு {R}.",
  "t2.2":"கழிக்கும் முன் இரண்டாம் தொகுதிக்கு அடைப்புக்குறி இடுக: கழித்தல் குறி அதிலுள்ள ஒவ்வொரு உறுப்பின் குறியையும் மாற்றும்.",
  "t3.2":"கேளுங்கள்: x = {x} இல் கேள்வியும் விடையும் ஒரே எண்ணைத் தருகின்றனவா? (இரண்டும் {L} தருகின்றன.)",
  "t1.3":"தொகுதிகளையும் பகுதிகளையும் பெருக்குக; காரணி {f} மேலும் கீழும் உள்ளதால் நீங்கி {R} மிஞ்சுகிறது.",
  "t2.3":"முதலில் காரணிப்படுத்தி, இரு பின்னங்களுக்கும் இடையே நீக்கி, மீதியைப் பெருக்குக: குறைந்த வேலை, குறைந்த பிழைகள்.",
  "t3.3":"கேளுங்கள்: இங்கே x இன் எந்த மதிப்புகள் அனுமதிக்கப்படாது ({X}), நீக்கிய காரணி ஏன் இன்னும் கணக்கில் வருகிறது?",
  "t1.4":"வகுக்க, இரண்டாம் பின்னத்தைத் தலைகீழாக்கிப் பெருக்குக. காரணி {f} நீங்கி விடை {R}.",
  "t2.4":"ஒரு பின்னத்தால் வகுப்பது அதன் தலைகீழியால் பெருக்குவதே, 3 ÷ ½ = 3 × 2 போல.",
  "t3.4":"கேளுங்கள்: விடையில் பின்னம் இல்லை, இருந்தும் x இன் மதிப்பு {X} ஆக ஏன் இருக்கக்கூடாது?",
  "t1.5":"இருபுறமும் இரு பகுதிகளாலும் பெருக்குக: {E}. இதனால் {s} கிடைக்கும்.",
  "t1.5n":"இருபுறமும் இரு பகுதிகளாலும் பெருக்குக: {E}. x உறுப்புகள் நீங்குவதால் ஒரே தீர்வு இல்லை.",
  "t2.5":"குறுக்குப் பெருக்கல் பின்னங்களை நீக்குகிறது; பின் நேரியல் சமன்பாட்டை வழக்கம்போல் தீர்க்க.",
  "t3.5":"கேளுங்கள்: விடையை இரு பின்னங்களிலும் பிரதியிடுக. அவை சமமா?",
  "t1.6":"ஒவ்வொரு உறுப்பையும் (1 ஐயும்) இரு பகுதிகளாலும் பெருக்குக. இருபடிச் சமன்பாடு தோன்றும்: {E}, எனவே {s}.",
  "t1.6n":"ஒவ்வொரு உறுப்பையும் (1 ஐயும்) இரு பகுதிகளாலும் பெருக்குக. இருபடிச் சமன்பாடு {E} க்கு அனுமதிக்கப்பட்ட மெய்த் தீர்வு இல்லை.",
  "t2.6":"இருபடியைக் காரணிப்படுத்தி அல்லது சூத்திரத்தால் தீர்த்து, எந்தப் பகுதியையும் 0 ஆக்கும் மதிப்பை நிராகரிக்க.",
  "t3.6":"கேளுங்கள்: வேகக் கணக்கில் எந்தத் தீர்வு பொருளுள்ளது? வேகங்கள் நேர்மறையாக இருக்க வேண்டும்.",
  "t4.plots":"இரு மனைகளுக்கும் அகலம் (x + p) ஒன்றே, எனவே அவற்றின் பரப்புகளின் விகிதம் நீளங்களின் விகிதமே.",
  "t4.trip":"நேரம் = தூரம் ÷ வேகம். x km/h இல் சென்று வேறு வேகத்தில் திரும்பினால் இரு பின்னங்களின் கூடுதல் வரும்.",
  "t4.share":"a கட்டணத்தை x நண்பர்கள் பகிர்ந்தால் ஒவ்வொருவருக்கும் a ÷ x; மேலும் நண்பர்கள் சேர்ந்தால் ஒருவருக்கான வேறுபாடு பின்னங்களின் கழித்தல்.",
  "t4.gears":"பல்சக்கரப் பெட்டியில் மொத்த விகிதம் ஒவ்வொரு பல்சக்கர இணையின் விகிதங்களின் பெருக்கற்பலன், பகிர்ந்த பல்சக்கரங்கள் நீங்கும்.",
  "t4.exam":"தேர்வில் வழக்கமான படி: இயற்கணிதப் பின்னங்களை வகுத்தல், நீக்குதல், x எடுக்க முடியாத மதிப்புகளைக் கூறுதல்.",
  "t4.boat":"நீரோட்டத்துடன் படகு (x + c) km/h, எதிராக (x − c) km/h இல் செல்கிறது; சம நேரங்கள் பின்னச் சமன்பாட்டைத் தருகின்றன.",
  "t4.run":"பயிற்சித் திட்டங்கள் நேரங்களைக் கூட்டுகின்றன: ஒவ்வொரு பகுதியின் தூரம் ÷ வேகம் கூடி மொத்த நேரம் ஆக வேண்டும்.",
  "t5":"அனுமதிக்கப்படாத மதிப்புகளை எப்போதும் எழுதுக: இங்கே x ≠ {X}, ஏனெனில் பகுதி ஒருபோதும் 0 ஆகக்கூடாது.",
  "b.s":"பலகையில்: {E} ஐச் சுருக்குக","b.o":"பலகையில்: {E} ஐ ஒரே பின்னமாக எழுதுக","b.x":"பலகையில்: {E} ஐத் தீர்க்க",
  "q.s":"முழுமையாகச் சுருக்குக: {E}","q.o":"ஒரே பின்னமாக எழுதுக: {E}","q.x":"தீர்க்க: {E}",
  "s.fac":"தொகுதியையும் பகுதியையும் காரணிப்படுத்துக","s.can":"பொதுக் காரணி {f} ஐ நீக்குக","s.cd":"பொதுப் பகுதி {D}","s.flip":"இரண்டாம் பின்னத்தைத் தலைகீழாக்கிப் பெருக்குக","s.cross":"இருபுறமும் ஒவ்வொரு பகுதியாலும் பெருக்குக"
 },
 kn:{
  "sw.plots":"ತೋಟದ ಎರಡು ಮಡಿಗಳ ಅಗಲ ಒಂದೇ, ಆದ್ದರಿಂದ ಅವುಗಳ ವಿಸ್ತೀರ್ಣಗಳನ್ನು ಒಂದು ಭಿನ್ನರಾಶಿಯಿಂದ ಹೋಲಿಸುತ್ತೇವೆ.","sw.trip":"ಸೈಕಲ್‌ನಲ್ಲಿ ಹೋಗಿ ಬರುವ ಪ್ರಯಾಣ: ಕಾಲ = ದೂರ ÷ ವೇಗ, ಆದ್ದರಿಂದ ಪ್ರತಿ ಭಾಗವೂ ಒಂದು ಭಿನ್ನರಾಶಿ.","sw.share":"ಸ್ನೇಹಿತರು ಹಂಚಿಕೊಳ್ಳುವ ಬಿಲ್: ಪ್ರತಿಯೊಬ್ಬರೂ ಬಿಲ್ ÷ ಜನರ ಸಂಖ್ಯೆ ಕೊಡುತ್ತಾರೆ.","sw.gears":"ಗೇರ್ ಅನುಪಾತಗಳು ಒಂದಕ್ಕೊಂದು ಗುಣಿಸಲ್ಪಡುತ್ತವೆ, ಎರಡು ಬಾರಿ ಬರುವ ಗೇರ್‌ಗಳು ತೆಗೆದುಹೋಗುತ್ತವೆ.","sw.exam":"ಬೀಜೀಯ ಭಿನ್ನರಾಶಿಗಳಿರುವ ಪರೀಕ್ಷೆಯ ಒಂದು ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆ.","sw.boat":"ದೋಣಿ ಪ್ರವಾಹದ ದಿಕ್ಕಿನಲ್ಲೂ ಎದುರಾಗಿಯೂ ಹೋಗುತ್ತದೆ: ಪ್ರತಿ ಭಾಗಕ್ಕೂ ಕಾಲ = ದೂರ ÷ ವೇಗ.","sw.run":"ತರಬೇತಿ ಯೋಜನೆ: ಒಂದು ಗಂಟೆಯಲ್ಲಿ ಸ್ವಲ್ಪ ದೂರ ಓಡಿ, ಉಳಿದದ್ದನ್ನು ಸೈಕಲ್‌ನಲ್ಲಿ ಹೋಗಿ.","sw.shows":"ಫಲಕದಲ್ಲಿ ಇರುವುದು: <b>{e}</b>.","sw.r0":"<b>ಬೀಜೀಯ ಭಿನ್ನರಾಶಿ</b>ಯಲ್ಲಿ ಅಕ್ಷರಗಳಿರುತ್ತವೆ, ಉದಾ. 3 ÷ (x + 2). ಸರಳಗೊಳಿಸಲು ಅಂಶ ಮತ್ತು ಛೇದ ಎರಡರಲ್ಲೂ ಇರುವ ಒಂದೇ <b>ಅಪವರ್ತನ</b>ವನ್ನು (ಗುಣಿಸುವ ಆವರಣ) ಹುಡುಕಿ ತೆಗೆಯಿರಿ.","sw.r1":"ಕೂಡಲು ಎರಡೂ ಭಿನ್ನರಾಶಿಗಳಿಗೆ ಒಂದೇ ಛೇದ ಕೊಡಿ (<b>ಸಾಮಾನ್ಯ ಛೇದ</b>), 1/2 + 1/3 = 3/6 + 2/6 = 5/6 ರಂತೆಯೇ.","sw.r2":"ಕಳೆಯಲು ಎರಡೂ ಭಿನ್ನರಾಶಿಗಳಿಗೆ ಒಂದೇ ಛೇದ ಕೊಡಿ (<b>ಸಾಮಾನ್ಯ ಛೇದ</b>), 1/2 − 1/3 = 3/6 − 2/6 = 1/6 ರಂತೆಯೇ.","sw.r3":"ಗುಣಿಸಲು ಅಂಶಗಳನ್ನು ಅಂಶಗಳೊಂದಿಗೆ, ಛೇದಗಳನ್ನು ಛೇದಗಳೊಂದಿಗೆ ಗುಣಿಸಿ. ಅಂಶ ಮತ್ತು ಛೇದ ಎರಡರಲ್ಲೂ ಇರುವ <b>ಅಪವರ್ತನ</b> (ಗುಣಿಸುವ ಆವರಣ) ತೆಗೆದುಹೋಗುತ್ತದೆ.","sw.r4":"ಭಾಗಿಸಲು ಎರಡನೇ ಭಿನ್ನರಾಶಿಯನ್ನು ತಲೆಕೆಳಗು ಮಾಡಿ <b>ಗುಣಿಸಿ</b>, 3 ÷ ½ = 3 × 2 ರಂತೆಯೇ.","sw.r5":"ಬಿಡಿಸಲು ಎರಡೂ ಬದಿಯನ್ನು ಪ್ರತಿ ಛೇದದಿಂದ ಗುಣಿಸಿ. ಭಿನ್ನರಾಶಿಗಳು <b>ಮಾಯವಾಗುತ್ತವೆ</b>, ಸಾಮಾನ್ಯ ಸಮೀಕರಣ ಉಳಿಯುತ್ತದೆ.","sw.r6":"ಬಿಡಿಸಲು ಪ್ರತಿ ಪದವನ್ನು (1 ನ್ನೂ) ಪ್ರತಿ ಛೇದದಿಂದ ಗುಣಿಸಿ. ಭಿನ್ನರಾಶಿಗಳು <b>ಮಾಯವಾಗುತ್ತವೆ</b>, x² ಇರುವ ಸಮೀಕರಣ ಉಳಿಯುತ್ತದೆ.","sw.work":"ಬಿಡಿಸುವಿಕೆ: {w1} {w2}. ಆದ್ದರಿಂದ ಉತ್ತರ <b>{a}</b>.","sw.check":"x = {x} ಆದಾಗ ಪರಿಶೀಲಿಸಿ: ಪ್ರಶ್ನೆ ಮತ್ತು ಉತ್ತರ ಎರಡೂ {c} ಕೊಡುತ್ತವೆ.","sw.or":"{a} ಅಥವಾ {b}","sw.never":"x ಎಂದಿಗೂ {xl} ಆಗಬಾರದು, ಏಕೆಂದರೆ ಆಗ ಒಂದು ಛೇದ 0 ಆಗುತ್ತದೆ.","sw.try0":"ಪ್ರಯತ್ನಿಸಿ: q ಅನ್ನು r ಗೆ ಸಮ ಮಾಡಿ. ಎಲ್ಲವೂ ತೆಗೆದುಹೋಗಿ ಉತ್ತರ 1 ಬರುತ್ತದೆ.","sw.try1":"ಪ್ರಯತ್ನಿಸಿ: p ಮತ್ತು q ಬದಲಿಸಿ. ಅವುಗಳೊಂದಿಗೆ ಸಾಮಾನ್ಯ ಛೇದವೂ ಬದಲಾಗುತ್ತದೆ.","sw.clear5":"ಭಿನ್ನರಾಶಿಗಳನ್ನು ತೆಗೆಯಿರಿ: {eq}, ಆದ್ದರಿಂದ {s}.","sw.clear6":"ಭಿನ್ನರಾಶಿಗಳನ್ನು ತೆಗೆಯಿರಿ: {q}.","sw.every":"x ಪದಗಳು ತೆಗೆದುಹೋಗಿ ಎರಡೂ ಬದಿ ಸಮವಾಗುತ್ತವೆ: <b>ಅನುಮತಿಸಿದ ಯಾವುದೇ x</b> ಸರಿಹೊಂದುತ್ತದೆ.","sw.nosol":"x ಪದಗಳು ತೆಗೆದುಹೋಗುತ್ತವೆ, ಮತ್ತು 0 ಗುಣಿಸು x ಎಂದಿಗೂ ಆ ಸಂಖ್ಯೆಗೆ ಸಮವಾಗುವುದಿಲ್ಲ: <b>ಪರಿಹಾರ ಇಲ್ಲ</b>.","sw.noAns":"ಇದಕ್ಕೆ ಅನುಮತಿಸಿದ ಉತ್ತರ ಇಲ್ಲ.","sw.noAnsRej":"ಇದಕ್ಕೆ ಅನುಮತಿಸಿದ ಉತ್ತರ ಇಲ್ಲ: {rej} ಒಂದು ಛೇದವನ್ನು 0 ಮಾಡುತ್ತದೆ, ಆದ್ದರಿಂದ ಅದನ್ನು ಬಿಡಲಾಗುತ್ತದೆ.","sw.so":"ಆದ್ದರಿಂದ <b>{res}</b>.","sw.rej":"({rej} ಸ್ವೀಕಾರಾರ್ಹವಲ್ಲ: ಅದು ಒಂದು ಛೇದವನ್ನು 0 ಮಾಡುತ್ತದೆ.)","sw.speed":"ವೇಗ ಧನಾತ್ಮಕವಾಗಿಯೇ ಇರಬೇಕು, ಆದ್ದರಿಂದ ಧನಾತ್ಮಕ ಉತ್ತರಕ್ಕೆ ಮಾತ್ರ ಅರ್ಥವಿದೆ.","sw.tryS":"ಪ್ರಯತ್ನಿಸಿ: ಉತ್ತರವನ್ನು ಮತ್ತೆ ಭಿನ್ನರಾಶಿಗಳಲ್ಲಿ ಇಡಿ. ಎರಡೂ ಬದಿ ಸಮವಾಗಿ ಬರುತ್ತವೆ.",
  "name":"ಬೀಜೀಯ ಭಿನ್ನರಾಶಿಗಳು: ಸರಳೀಕರಣ, ಕೂಡುವಿಕೆ, ಗುಣಾಕಾರ, ಭಾಗಾಕಾರ, ಬಿಡಿಸುವಿಕೆ",
  "fsub":"ಅಪವರ್ತನಗೊಳಿಸಿ ಸಾಮಾನ್ಯ ಅಪವರ್ತನಗಳನ್ನು ತೆಗೆಯಿರಿ; ಸಾಮಾನ್ಯ ಛೇದದಿಂದ ಕೂಡಿಸಿ; ವ್ಯುತ್ಕ್ರಮದಿಂದ ಗುಣಿಸಿ ಭಾಗಿಸಿ; ಛೇದ ಎಂದಿಗೂ 0 ಆಗಬಾರದು",
  "idea":"ಬೀಜೀಯ ಭಿನ್ನರಾಶಿಯ ಅಂಶ ಅಥವಾ ಛೇದದಲ್ಲಿ ಅಕ್ಷರಗಳಿರುತ್ತವೆ, ಉದಾ. 3 ÷ (x + 2). ನಿಯಮಗಳು ಸಂಖ್ಯಾ ಭಿನ್ನರಾಶಿಗಳದ್ದೇ. ಸರಳಗೊಳಿಸಲು ಅಪವರ್ತನಗೊಳಿಸಿ ಸಾಮಾನ್ಯ ಅಪವರ್ತನಗಳನ್ನು ತೆಗೆಯಿರಿ (ಒಂಟಿ ಪದಗಳನ್ನು ಎಂದಿಗೂ ಅಲ್ಲ). ಕೂಡಲು ಅಥವಾ ಕಳೆಯಲು ಸಾಮಾನ್ಯ ಛೇದ ಬಳಸಿ. ಗುಣಿಸಲು ಅಂಶಗಳನ್ನೂ ಛೇದಗಳನ್ನೂ ಗುಣಿಸಿ; ಭಾಗಿಸಲು ವ್ಯುತ್ಕ್ರಮದಿಂದ ಗುಣಿಸಿ. ಸಮೀಕರಣ ಬಿಡಿಸಲು ಎರಡೂ ಬದಿಯನ್ನು ಪ್ರತಿ ಛೇದದಿಂದ ಗುಣಿಸಿ. ಯಾವುದೇ ಛೇದವನ್ನು 0 ಮಾಡುವ ಬೆಲೆಗೆ ಅನುಮತಿ ಇಲ್ಲ.",
  "p.a":"ಅಂಶ a","p.b":"ಅಂಶ b","p.p":"ಸಂಖ್ಯೆ p","p.q":"ಸಂಖ್ಯೆ q","p.r":"ಸಂಖ್ಯೆ r","p.m":"ಕಾರ್ಯ",
  "m0":"ತೆಗೆದು ಸರಳೀಕರಣ","m1":"ಕೂಡುವಿಕೆ","m2":"ಕಳೆಯುವಿಕೆ","m3":"ಗುಣಾಕಾರ","m4":"ಭಾಗಾಕಾರ","m5":"ಬಿಡಿಸಿ: ಭಿನ್ನರಾಶಿ = ಭಿನ್ನರಾಶಿ","m6":"ಬಿಡಿಸಿ: ಮೊತ್ತ = 1 (ಉನ್ನತ ಮಟ್ಟ)",
  "ex.plots":"🌱 ಎರಡು ತೋಟದ ಜಾಗಗಳ ಅನುಪಾತ","ex.trip":"🚲 ಸೈಕಲ್‌ನಲ್ಲಿ ಹೋಗಿ ಬರುವುದು","ex.share":"🍕 ಬಿಲ್ ಹಂಚಿಕೊಳ್ಳುವುದು","ex.gears":"⚙️ ಗೇರ್ ಅನುಪಾತಗಳು","ex.exam":"📝 ಪರೀಕ್ಷಾ ಪ್ರಶ್ನೆ: ಭಾಗಾಕಾರ","ex.boat":"🚤 ಪ್ರವಾಹದೊಂದಿಗೆ ದೋಣಿ","ex.run":"🏃 ಒಂದು ಗಂಟೆಯಲ್ಲಿ ಓಟ ಮತ್ತು ಸೈಕಲ್",
  "v.expr":"ಸಮಾಸ","v.res":"ಸರಳ ರೂಪ","v.excl":"x ಇದಾಗಬಾರದು","v.chk":"x = {x} ನಲ್ಲಿ ಪರಿಶೀಲನೆ","v.eq":"ಸಮೀಕರಣ","v.clear":"ಭಿನ್ನರಾಶಿ ತೆಗೆದ ನಂತರ","v.sol":"ಪರಿಹಾರ",
  "c.none":"ಪರಿಹಾರ ಇಲ್ಲ",
  "t1.0":"ಅಂಶ ಮತ್ತು ಛೇದ ಎರಡರಲ್ಲೂ ಅಪವರ್ತನ {f} ಇದೆ. ಅದನ್ನು ತೆಗೆದರೆ {R} ಸಿಗುತ್ತದೆ. ಇದು {X} ಹೊರತುಪಡಿಸಿ ಪ್ರತಿ x ಗೆ ಸತ್ಯ.",
  "t2.0":"ಅಪವರ್ತನಗಳನ್ನು ತೆಗೆಯಿರಿ, ಪದಗಳನ್ನು ಎಂದಿಗೂ ಅಲ್ಲ: (x + 3) ÷ (x + 5) ನಲ್ಲಿ x ಗಳನ್ನು ಹೊಡೆಯಲಾಗದು, ಏಕೆಂದರೆ x + 3 ಒಂದೇ ಅಪವರ್ತನ.",
  "t3.0":"ಕೇಳಿ: ಅಪವರ್ತನ ಹೋದ ಮೇಲೂ x ನ ಬೆಲೆ {X} ಏಕೆ ಆಗಬಾರದು?",
  "t1.1":"ಸಾಮಾನ್ಯ ಛೇದ {f} ಬಳಸಿ: ಮೊತ್ತ {R}.",
  "t2.1":"ಇದು 1/2 + 1/3 = 5/6 ನಂತೆಯೇ: ಪ್ರತಿ ಅಂಶವನ್ನು ಇನ್ನೊಂದು ಛೇದದಿಂದ ಗುಣಿಸಿ, ಸಾಮಾನ್ಯ ಛೇದದ ಮೇಲೆ ಅಂಶಗಳನ್ನು ಕೂಡಿಸಿ.",
  "t3.1":"ಕೇಳಿ: x = {x} ನಲ್ಲಿ ಪ್ರಶ್ನೆ ಮತ್ತು ಉತ್ತರ ಒಂದೇ ಸಂಖ್ಯೆ ಕೊಡುತ್ತವೆಯೇ? (ಎರಡೂ {L} ಕೊಡುತ್ತವೆ.)",
  "t1.2":"ಸಾಮಾನ್ಯ ಛೇದ {f} ಬಳಸಿ: ವ್ಯತ್ಯಾಸ {R}.",
  "t2.2":"ಕಳೆಯುವ ಮೊದಲು ಎರಡನೇ ಅಂಶಕ್ಕೆ ಆವರಣ ಹಾಕಿ: ಋಣ ಚಿಹ್ನೆ ಅದರ ಪ್ರತಿ ಪದದ ಚಿಹ್ನೆ ಬದಲಿಸುತ್ತದೆ.",
  "t3.2":"ಕೇಳಿ: x = {x} ನಲ್ಲಿ ಪ್ರಶ್ನೆ ಮತ್ತು ಉತ್ತರ ಒಂದೇ ಸಂಖ್ಯೆ ಕೊಡುತ್ತವೆಯೇ? (ಎರಡೂ {L} ಕೊಡುತ್ತವೆ.)",
  "t1.3":"ಅಂಶಗಳನ್ನೂ ಛೇದಗಳನ್ನೂ ಗುಣಿಸಿ; ಅಪವರ್ತನ {f} ಮೇಲೂ ಕೆಳಗೂ ಇರುವುದರಿಂದ ತೆಗೆದುಹೋಗಿ {R} ಉಳಿಯುತ್ತದೆ.",
  "t2.3":"ಮೊದಲು ಅಪವರ್ತನಗೊಳಿಸಿ, ಎರಡು ಭಿನ್ನರಾಶಿಗಳ ನಡುವೆ ತೆಗೆದು, ಉಳಿದದ್ದನ್ನು ಗುಣಿಸಿ: ಕಡಿಮೆ ಕೆಲಸ, ಕಡಿಮೆ ತಪ್ಪು.",
  "t3.3":"ಕೇಳಿ: ಇಲ್ಲಿ x ನ ಯಾವ ಬೆಲೆಗಳಿಗೆ ಅನುಮತಿ ಇಲ್ಲ ({X}), ತೆಗೆದ ಅಪವರ್ತನ ಇನ್ನೂ ಏಕೆ ಲೆಕ್ಕಕ್ಕೆ ಬರುತ್ತದೆ?",
  "t1.4":"ಭಾಗಿಸಲು ಎರಡನೇ ಭಿನ್ನರಾಶಿಯನ್ನು ತಲೆಕೆಳಗು ಮಾಡಿ ಗುಣಿಸಿ. ಅಪವರ್ತನ {f} ತೆಗೆದುಹೋಗಿ ಉತ್ತರ {R}.",
  "t2.4":"ಭಿನ್ನರಾಶಿಯಿಂದ ಭಾಗಿಸುವುದು ಅದರ ವ್ಯುತ್ಕ್ರಮದಿಂದ ಗುಣಿಸಿದಂತೆಯೇ, 3 ÷ ½ = 3 × 2 ನಂತೆ.",
  "t3.4":"ಕೇಳಿ: ಉತ್ತರದಲ್ಲಿ ಭಿನ್ನರಾಶಿ ಇಲ್ಲ, ಆದರೂ x ನ ಬೆಲೆ {X} ಏಕೆ ಆಗಬಾರದು?",
  "t1.5":"ಎರಡೂ ಬದಿಯನ್ನು ಎರಡೂ ಛೇದಗಳಿಂದ ಗುಣಿಸಿ: {E}. ಇದರಿಂದ {s} ಸಿಗುತ್ತದೆ.",
  "t1.5n":"ಎರಡೂ ಬದಿಯನ್ನು ಎರಡೂ ಛೇದಗಳಿಂದ ಗುಣಿಸಿ: {E}. x ಪದಗಳು ರದ್ದಾಗುತ್ತವೆ, ಆದ್ದರಿಂದ ಒಂದೇ ಪರಿಹಾರ ಇಲ್ಲ.",
  "t2.5":"ಅಡ್ಡ ಗುಣಾಕಾರ ಭಿನ್ನರಾಶಿಗಳನ್ನು ತೆಗೆಯುತ್ತದೆ; ನಂತರ ರೇಖೀಯ ಸಮೀಕರಣವನ್ನು ಎಂದಿನಂತೆ ಬಿಡಿಸಿ.",
  "t3.5":"ಕೇಳಿ: ಉತ್ತರವನ್ನು ಎರಡೂ ಭಿನ್ನರಾಶಿಗಳಲ್ಲಿ ಆದೇಶಿಸಿ. ಅವು ಸಮವೇ?",
  "t1.6":"ಪ್ರತಿ ಪದವನ್ನು (1 ನ್ನೂ) ಎರಡೂ ಛೇದಗಳಿಂದ ಗುಣಿಸಿ. ವರ್ಗ ಸಮೀಕರಣ ಬರುತ್ತದೆ: {E}, ಆದ್ದರಿಂದ {s}.",
  "t1.6n":"ಪ್ರತಿ ಪದವನ್ನು (1 ನ್ನೂ) ಎರಡೂ ಛೇದಗಳಿಂದ ಗುಣಿಸಿ. ವರ್ಗ ಸಮೀಕರಣ {E} ಗೆ ಅನುಮತಿಸಿದ ವಾಸ್ತವ ಪರಿಹಾರ ಇಲ್ಲ.",
  "t2.6":"ವರ್ಗ ಸಮೀಕರಣವನ್ನು ಅಪವರ್ತನದಿಂದ ಅಥವಾ ಸೂತ್ರದಿಂದ ಬಿಡಿಸಿ, ಯಾವುದೇ ಛೇದವನ್ನು 0 ಮಾಡುವ ಬೆಲೆಯನ್ನು ತಿರಸ್ಕರಿಸಿ.",
  "t3.6":"ಕೇಳಿ: ವೇಗದ ಸಮಸ್ಯೆಯಲ್ಲಿ ಯಾವ ಪರಿಹಾರ ಅರ್ಥಪೂರ್ಣ? ವೇಗಗಳು ಧನಾತ್ಮಕವಾಗಿರಬೇಕು.",
  "t4.plots":"ಎರಡೂ ಜಾಗಗಳ ಅಗಲ (x + p) ಒಂದೇ, ಆದ್ದರಿಂದ ಅವುಗಳ ವಿಸ್ತೀರ್ಣಗಳ ಅನುಪಾತ ಉದ್ದಗಳ ಅನುಪಾತವೇ.",
  "t4.trip":"ಕಾಲ = ದೂರ ÷ ವೇಗ. x km/h ನಲ್ಲಿ ಹೋಗಿ ಬೇರೆ ವೇಗದಲ್ಲಿ ಬಂದರೆ ಎರಡು ಭಿನ್ನರಾಶಿಗಳ ಮೊತ್ತ ಸಿಗುತ್ತದೆ.",
  "t4.share":"a ಬಿಲ್ ಅನ್ನು x ಸ್ನೇಹಿತರು ಹಂಚಿದರೆ ಪ್ರತಿಯೊಬ್ಬರಿಗೆ a ÷ x; ಇನ್ನಷ್ಟು ಸ್ನೇಹಿತರು ಸೇರಿದರೆ ಪ್ರತಿ ವ್ಯಕ್ತಿಯ ವ್ಯತ್ಯಾಸ ಭಿನ್ನರಾಶಿಗಳ ವ್ಯವಕಲನ.",
  "t4.gears":"ಗೇರ್‌ಬಾಕ್ಸ್‌ನಲ್ಲಿ ಒಟ್ಟು ಅನುಪಾತ ಪ್ರತಿ ಗೇರ್ ಜೋಡಿಯ ಅನುಪಾತಗಳ ಗುಣಲಬ್ಧ, ಹಂಚಿಕೊಂಡ ಗೇರ್‌ಗಳು ತೆಗೆದುಹೋಗುತ್ತವೆ.",
  "t4.exam":"ಪರೀಕ್ಷೆಯ ಸಾಮಾನ್ಯ ಹಂತ: ಬೀಜೀಯ ಭಿನ್ನರಾಶಿಗಳ ಭಾಗಾಕಾರ, ತೆಗೆಯುವಿಕೆ ಮತ್ತು x ತೆಗೆದುಕೊಳ್ಳಲಾಗದ ಬೆಲೆಗಳನ್ನು ಹೇಳುವುದು.",
  "t4.boat":"ಪ್ರವಾಹದೊಂದಿಗೆ ದೋಣಿ (x + c) km/h, ವಿರುದ್ಧ (x − c) km/h ವೇಗದಲ್ಲಿ ಸಾಗುತ್ತದೆ; ಸಮ ಕಾಲಗಳಿಂದ ಭಿನ್ನರಾಶಿ ಸಮೀಕರಣ ಬರುತ್ತದೆ.",
  "t4.run":"ತರಬೇತಿ ಯೋಜನೆಗಳು ಕಾಲಗಳನ್ನು ಕೂಡಿಸುತ್ತವೆ: ಪ್ರತಿ ಭಾಗದ ದೂರ ÷ ವೇಗ ಕೂಡಿ ಒಟ್ಟು ಕಾಲ ಆಗಬೇಕು.",
  "t5":"ಅನುಮತಿ ಇಲ್ಲದ ಬೆಲೆಗಳನ್ನು ಯಾವಾಗಲೂ ಬರೆಯಿರಿ: ಇಲ್ಲಿ x ≠ {X}, ಏಕೆಂದರೆ ಛೇದ ಎಂದಿಗೂ 0 ಆಗಬಾರದು.",
  "b.s":"ಫಲಕದಲ್ಲಿ: {E} ಸರಳಗೊಳಿಸಿ","b.o":"ಫಲಕದಲ್ಲಿ: {E} ಅನ್ನು ಒಂದೇ ಭಿನ್ನರಾಶಿಯಾಗಿ ಬರೆಯಿರಿ","b.x":"ಫಲಕದಲ್ಲಿ: {E} ಬಿಡಿಸಿ",
  "q.s":"ಪೂರ್ಣವಾಗಿ ಸರಳಗೊಳಿಸಿ: {E}","q.o":"ಒಂದೇ ಭಿನ್ನರಾಶಿಯಾಗಿ ಬರೆಯಿರಿ: {E}","q.x":"ಬಿಡಿಸಿ: {E}",
  "s.fac":"ಅಂಶ ಮತ್ತು ಛೇದವನ್ನು ಅಪವರ್ತನಗೊಳಿಸಿ","s.can":"ಸಾಮಾನ್ಯ ಅಪವರ್ತನ {f} ತೆಗೆಯಿರಿ","s.cd":"ಸಾಮಾನ್ಯ ಛೇದ {D}","s.flip":"ಎರಡನೇ ಭಿನ್ನರಾಶಿಯನ್ನು ತಲೆಕೆಳಗು ಮಾಡಿ ಗುಣಿಸಿ","s.cross":"ಎರಡೂ ಬದಿಯನ್ನು ಪ್ರತಿ ಛೇದದಿಂದ ಗುಣಿಸಿ"
 }
},
kw:{
  en:{law:["algebraic fraction","algebraic fractions","single algebraic fraction"],
    ex:{plots:["garden plots","two plots"],trip:["cycle there and back","there and back"],share:["sharing a bill","bill between"],gears:["gear ratio"],exam:["exam question"],boat:["with the current","boat going"],run:["run and cycle"]},
    afw:["algebraic fraction"]},
  es:{law:["fracción algebraica","fracciones algebraicas"],
    ex:{plots:["parcelas"],trip:["ir y volver"],share:["repartir una cuenta"],gears:["engranajes"],exam:["pregunta de examen"],boat:["a favor de la corriente"],run:["correr y pedalear"]},
    afw:["fracción algebraica","fracciones algebraicas"]},
  hi:{law:["बीजीय भिन्न"],
    ex:{plots:["भूखंड"],trip:["साइकिल से जाना","जाना और लौटना"],share:["बिल बाँटना"],gears:["गियर अनुपात"],exam:["परीक्षा प्रश्न"],boat:["धारा के साथ"],run:["दौड़ और साइकिल"]},
    afw:["बीजीय भिन्न"]},
  te:{law:["బీజీయ భిన్న"],
    ex:{plots:["తోట స్థల"],trip:["వెళ్లి తిరిగి","సైకిల్‌పై"],share:["బిల్లు పంచు"],gears:["గేర్ నిష్పత్తు"],exam:["పరీక్ష ప్రశ్న"],boat:["ప్రవాహంతో"],run:["పరిగెత్తి"]},
    afw:["బీజీయ భిన్న"]},
  ta:{law:["இயற்கணிதப் பின்ன"],
    ex:{plots:["தோட்ட மனை"],trip:["மிதிவண்டிப் பயண","சென்று திரும்பு"],share:["கட்டணத்தைப் பகிர்"],gears:["பல்சக்கர விகித"],exam:["தேர்வுக் கேள்வி"],boat:["நீரோட்டத்துடன்"],run:["ஓட்டமும்"]},
    afw:["இயற்கணிதப் பின்ன"]},
  kn:{law:["ಬೀಜೀಯ ಭಿನ್ನರಾಶಿ"],
    ex:{plots:["ತೋಟದ ಜಾಗ"],trip:["ಹೋಗಿ ಬರುವ","ಸೈಕಲ್‌ನಲ್ಲಿ"],share:["ಬಿಲ್ ಹಂಚ"],gears:["ಗೇರ್ ಅನುಪಾತ"],exam:["ಪರೀಕ್ಷಾ ಪ್ರಶ್ನೆ"],boat:["ಪ್ರವಾಹದೊಂದಿಗೆ"],run:["ಓಟ ಮತ್ತು ಸೈಕಲ್"]},
    afw:["ಬೀಜೀಯ ಭಿನ್ನರಾಶಿ"]}
}
});
})(window.TB);
